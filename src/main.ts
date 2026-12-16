import '@fontsource/cinzel-decorative/latin-400.css';
import '@fontsource/cinzel-decorative/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@fontsource/im-fell-english/latin-400.css';
import './style.css';
import { MusicBox } from './audio';
import { assertCast, CHARACTER_BY_ID, CHARACTERS } from './data/cast';
import { REGION_BY_ID, REGIONS } from './data/regions';
import type { Character, TaleFile, Trend } from './data/types';
import {
  askPrompts,
  dispatchLink,
  gossipLine,
  isKept,
  narrate,
  neighbors,
  replyLine,
  toggleKept,
  weaveTale,
} from './lore';
import { project, StoryMap } from './map';
import { briefExcerpt, composeDispatch, formatCount, hashString, isQuotable, quietLine } from './speech';
import { SPRITES } from './sprites';
import { ageLabel, freshness, loadTales, regionVolume, trendBucket, uniqueTrends } from './trends';

declare global {
  interface Window {
    __xtaleHits?: { id: string; name: string; x: number; y: number }[];
  }
}

assertCast();
for (const character of CHARACTERS) {
  if (!SPRITES[character.id]) throw new Error(`Missing sprite for ${character.id}`);
}

interface Dispatch {
  key: string;
  at: number;
  characterId: string;
  text: string;
  trendName: string;
  url: string;
  count: number | null;
  excerpt?: string;
  excerptUrl?: string;
}

interface PointerTrack {
  x: number;
  y: number;
  startX: number;
  startY: number;
  pointerType: string;
  panning: boolean;
  cardWasOpen: boolean;
}

const canvas = must(document.querySelector<HTMLCanvasElement>('#map'), 'map');
const figures = must(document.querySelector<HTMLElement>('#figures'), 'figures');
const statusEl = must(document.querySelector<HTMLElement>('#status'), 'status');
const banner = must(document.querySelector<HTMLElement>('#sample-banner'), 'banner');
const chronicle = must(document.querySelector<HTMLElement>('#chronicle'), 'chronicle');
const chronicleList = must(document.querySelector<HTMLElement>('#chronicle-list'), 'chronicle list');
const castList = must(document.querySelector<HTMLElement>('#cast-list'), 'cast list');
const card = must(document.querySelector<HTMLElement>('#card'), 'card');
const about = must(document.querySelector<HTMLElement>('#about'), 'about');
const filterRegion = must(document.querySelector<HTMLSelectElement>('#filter-region'), 'region filter');
const filterCharacter = must(document.querySelector<HTMLSelectElement>('#filter-character'), 'character filter');
const filterSearch = must(document.querySelector<HTMLInputElement>('#filter-search'), 'search');
const filterKept = must(document.querySelector<HTMLInputElement>('#filter-kept'), 'kept filter');
const story = must(document.querySelector<HTMLElement>('#story'), 'story');
const loader = must(document.querySelector<HTMLElement>('#loader'), 'loader');

const atlas = new StoryMap(canvas);
const music = new MusicBox();
const pointers = new Map<number, PointerTrack>();
let pinch: { distance: number; scale: number } | null = null;
let tales: TaleFile | null = null;
let cycle = 0;
let focusOn = false;
let focusCursor = 0;
let revealed = false;
const logbook: Dispatch[] = [];
let panelTab: 'chronicle' | 'cast' = 'chronicle';

function must<T>(value: T | null | undefined, name: string): T {
  if (value == null) throw new Error(`Missing ${name}`);
  return value;
}

function motionReduced(): boolean {
  if (document.body.dataset.motion === 'reduce') return true;
  if (document.body.dataset.motion === 'full') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function signalOf(character: Character): string {
  return REGION_BY_ID.get(character.regionId)?.signal ?? character.regionId;
}

function regionName(character: Character): string {
  return REGION_BY_ID.get(character.regionId)?.name ?? character.regionId;
}

function trendsFor(character: Character): Trend[] {
  if (!tales) return [];
  const bucket = trendBucket(tales, signalOf(character));
  return uniqueTrends(bucket?.trends);
}

function volumeOf(character: Character): number {
  if (!tales) return 0;
  return regionVolume(tales, signalOf(character));
}

function speakerLimit(): number {
  return atlas.viewW < 800 ? 3 : 6;
}

function chooseSpeakers(): Character[] {
  const available = CHARACTERS.filter((character) => trendsFor(character).length > 0);
  if (!available.length) return [];
  const chosen: Character[] = [];
  const continents = ['Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'];
  for (const continent of continents) {
    const pool = available
      .filter((character) => REGION_BY_ID.get(character.regionId)?.continent === continent)
      .sort((a, b) => volumeOf(b) - volumeOf(a) || a.id.localeCompare(b.id));
    if (!pool.length) continue;
    chosen.push(pool[(cycle + chosen.length) % pool.length]);
    if (chosen.length >= speakerLimit()) return chosen;
  }
  const ranked = [...available].sort((a, b) => volumeOf(b) - volumeOf(a) || a.id.localeCompare(b.id));
  const hottest = volumeOf(ranked[0]);
  for (const character of ranked) {
    if (chosen.length >= speakerLimit()) break;
    if (chosen.includes(character)) continue;
    const sameRegion = chosen.filter((item) => item.regionId === character.regionId).length;
    const hot = hottest > 0 && volumeOf(character) >= hottest * 0.55;
    if (sameRegion >= (hot ? 2 : 1)) continue;
    chosen.push(character);
  }
  return chosen.slice(0, speakerLimit());
}

function lineFor(character: Character, trend: Trend, slot: number): { text: string; excerpt?: string; excerptUrl?: string } {
  const stamp = tales?.generated_at ?? 'seed';
  const salt = hashString(`${character.id}|${trend.name}|${stamp}|${slot}`);
  const sample = trend.samples?.find((item) => item.text && item.url && isQuotable(item.text));
  const excerpt = sample ? briefExcerpt(sample.text) : '';
  const quoted = excerpt.length >= 8 ? excerpt : undefined;
  return {
    text: composeDispatch(character, trend, salt, quoted),
    excerpt: quoted,
    excerptUrl: quoted ? sample?.url : undefined,
  };
}

function countLabel(count: number | null): string {
  if (count == null) return 'post count unlisted';
  return `${formatCount(count)} posts`;
}

function fillQuoted(node: HTMLElement, text: string, excerpt?: string, excerptUrl?: string): void {
  node.replaceChildren();
  if (!excerpt || !excerptUrl) {
    node.textContent = text;
    return;
  }
  const at = text.indexOf(excerpt);
  if (at < 0) {
    node.textContent = text;
    return;
  }
  const link = document.createElement('a');
  link.href = excerptUrl;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = excerpt;
  node.append(document.createTextNode(text.slice(0, at)), link, document.createTextNode(text.slice(at + excerpt.length)));
}

function activeDispatches(): Dispatch[] {
  const speakers = chooseSpeakers();
  const hottest = Math.max(1, ...speakers.map(volumeOf));
  return speakers.map((character, index) => {
    const trends = trendsFor(character);
    const hot = volumeOf(character) >= hottest * 0.55;
    const speed = hot ? cycle : Math.floor(cycle / 2);
    const trend = trends[(speed + index) % trends.length];
    const spoken = lineFor(character, trend, speed + index);
    return {
      key: `${character.id}|${trend.name}|${tales?.generated_at ?? ''}`,
      at: Date.now(),
      characterId: character.id,
      text: spoken.text,
      trendName: trend.name,
      url: trend.url,
      count: trend.tweet_count,
      excerpt: spoken.excerpt,
      excerptUrl: spoken.excerptUrl,
    };
  });
}

function remember(items: Dispatch[]): void {
  for (const item of items) {
    if (logbook.some((entry) => entry.key === item.key)) continue;
    logbook.unshift(item);
  }
  if (logbook.length > 80) logbook.length = 80;
}

function buildFigures(): void {
  figures.replaceChildren();
  for (const character of CHARACTERS) {
    const wrap = document.createElement('div');
    wrap.className = 'figure';
    wrap.dataset.id = character.id;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sprite-btn';
    button.classList.toggle('is-kept', isKept(character.id));
    button.dataset.id = character.id;
    button.setAttribute('aria-label', `${character.name}, ${regionName(character)}`);
    button.innerHTML = SPRITES[character.id] ?? '';
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      openCard(character.id);
    });
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.dataset.look = character.look;
    bubble.hidden = true;
    bubble.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) return;
      event.stopPropagation();
      openCard(character.id);
    });
    wrap.append(button, bubble);
    figures.append(wrap);
  }
}

function typeLine(scroll: HTMLElement, text: HTMLElement, item: Dispatch): void {
  scroll.classList.add('is-typing');
  const full = item.text;
  let index = 0;
  const step = (): void => {
    if (!scroll.isConnected) return;
    index = Math.min(full.length, index + 3);
    text.textContent = full.slice(0, index);
    if (index < full.length) window.setTimeout(step, 18);
    else {
      scroll.classList.remove('is-typing');
      fillQuoted(text, item.text, item.excerpt, item.excerptUrl);
    }
  };
  step();
}

function paintBubbles(items: Dispatch[]): void {
  const speaking = new Set(items.map((item) => item.characterId));
  for (const character of CHARACTERS) {
    const node = figures.querySelector<HTMLElement>(`.figure[data-id="${character.id}"] .bubble`);
    if (!node) continue;
    const item = items.find((entry) => entry.characterId === character.id);
    if (!item || !speaking.has(character.id)) {
      node.hidden = true;
      node.replaceChildren();
      delete node.dataset.line;
      continue;
    }
    node.hidden = false;
    if (node.dataset.line === item.text) continue;
    node.dataset.line = item.text;
    const who = document.createElement('p');
    who.className = 'who';
    who.textContent = `${character.voice.glyph} ${character.name}`;
    const text = document.createElement('p');
    const meta = document.createElement('p');
    meta.className = 'meta';
    const link = document.createElement('a');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = item.trendName;
    meta.append(link, document.createTextNode(` · ${countLabel(item.count)}`));
    const scroll = document.createElement('div');
    scroll.className = 'scroll';
    scroll.append(who, text, meta);
    const kin = neighbors(character);
    if (kin.length && hashString(item.key) % 4 === 0) {
      const other = kin[hashString(item.key + 'kin') % kin.length];
      const aside = document.createElement('p');
      aside.className = 'narrator';
      aside.textContent = gossipLine(character, other, { name: item.trendName, tweet_count: item.count, url: item.url }, hashString(item.key));
      scroll.append(aside);
    }
    node.replaceChildren(scroll);
    const reduce = motionReduced();
    if (reduce) fillQuoted(text, item.text, item.excerpt, item.excerptUrl);
    else typeLine(scroll, text, item);
  }
}

function layoutFigures(): void {
  const raw = CHARACTERS.map((character) => {
    const [x, y] = project(character.lat, character.lon);
    const [sx, sy] = atlas.mapToScreen(x, y);
    return { character, sx, sy };
  });
  const placed = raw.map((item) => ({ ...item }));
  for (let n = 0; n < 12; n += 1) {
    for (let i = 0; i < placed.length; i += 1) {
      for (let j = i + 1; j < placed.length; j += 1) {
        let dx = placed[j].sx - placed[i].sx;
        let dy = placed[j].sy - placed[i].sy;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist >= 58) continue;
        const push = (58 - dist) / 2;
        dx /= dist;
        dy /= dist;
        placed[i].sx -= dx * push;
        placed[i].sy -= dy * push;
        placed[j].sx += dx * push;
        placed[j].sy += dy * push;
      }
    }
  }
  for (let i = 0; i < placed.length; i += 1) {
    placed[i].sx = Math.max(raw[i].sx - 96, Math.min(raw[i].sx + 96, placed[i].sx));
    placed[i].sy = Math.max(raw[i].sy - 96, Math.min(raw[i].sy + 96, placed[i].sy));
  }
  const hits: { id: string; name: string; x: number; y: number }[] = [];
  placed.forEach((item, index) => {
    const node = figures.children[index] as HTMLElement;
    node.style.transform = `translate(${item.sx}px, ${item.sy}px)`;
    const button = node.querySelector<HTMLElement>('.sprite-btn');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const map = canvas.getBoundingClientRect();
    hits.push({
      id: item.character.id,
      name: item.character.name,
      x: rect.left + rect.width / 2 - map.left,
      y: rect.top + rect.height / 2 - map.top,
    });
  });
  window.__xtaleHits = hits;
  resolveBubbles();
}

function intersects(a: DOMRect, b: DOMRect): boolean {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function resolveBubbles(): void {
  const nodes = [...figures.querySelectorAll<HTMLElement>('.bubble')].filter((node) => !node.hidden);
  const buttons = [...figures.querySelectorAll<HTMLElement>('.sprite-btn')];
  for (const node of nodes) node.classList.remove('flip', 'below', 'tuck');
  for (let i = 0; i < nodes.length; i += 1) {
    const owner = nodes[i].parentElement?.querySelector('.sprite-btn');
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const rect = nodes[i].getBoundingClientRect();
      let hit = rect.top < 78 || rect.bottom > atlas.viewH - 64;
      for (const button of buttons) {
        if (button === owner) continue;
        if (intersects(rect, button.getBoundingClientRect())) hit = true;
      }
      for (let j = 0; j < i && !hit; j += 1) {
        if (!nodes[j].classList.contains('tuck') && intersects(rect, nodes[j].getBoundingClientRect())) hit = true;
      }
      if (!hit) break;
      nodes[i].classList.remove('flip', 'below');
      if (attempt === 0) nodes[i].classList.add('flip');
      else if (attempt === 1) nodes[i].classList.add('below');
      else if (attempt === 2) nodes[i].classList.add('flip', 'below');
      else nodes[i].classList.add('tuck');
    }
  }
}

function renderFeed(): void {
  const region = filterRegion.value;
  const who = filterCharacter.value;
  const query = filterSearch.value.trim().toLowerCase();
  chronicleList.replaceChildren();
  const rows = logbook.filter((entry) => {
    const character = CHARACTER_BY_ID.get(entry.characterId);
    if (!character) return false;
    if (region && character.regionId !== region) return false;
    if (who && character.id !== who) return false;
    if (filterKept.checked && !isKept(character.id)) return false;
    if (!query) return true;
    const blob = `${character.name} ${regionName(character)} ${entry.text} ${entry.trendName}`.toLowerCase();
    return blob.includes(query);
  });
  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'The chronicle is quiet. The correspondents are listening.';
    chronicleList.append(empty);
    return;
  }
  for (const entry of rows) {
    const character = CHARACTER_BY_ID.get(entry.characterId);
    if (!character) continue;
    const block = document.createElement('article');
    block.className = 'dispatch';
    const title = document.createElement('b');
    title.textContent = `${character.voice.glyph} ${character.name} · ${regionName(character)}`;
    const note = document.createElement('p');
    note.className = 'narrator';
    note.textContent = narrate(character, entry.trendName, hashString(entry.key));
    const text = document.createElement('p');
    fillQuoted(text, entry.text, entry.excerpt, entry.excerptUrl);
    const meta = document.createElement('p');
    meta.className = 'meta';
    const link = document.createElement('a');
    link.href = entry.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = entry.trendName;
    meta.append(link, document.createTextNode(` · ${countLabel(entry.count)}`));
    block.append(title, note, text, meta);
    chronicleList.append(block);
  }
  window.requestAnimationFrame(() => refreshScrollFade(chronicle));
}

function renderCast(): void {
  const region = filterRegion.value;
  const query = filterSearch.value.trim().toLowerCase();
  castList.replaceChildren();
  for (const character of CHARACTERS) {
    if (region && character.regionId !== region) continue;
    if (filterKept.checked && !isKept(character.id)) continue;
    const blob = `${character.name} ${character.culture} ${regionName(character)}`.toLowerCase();
    if (query && !blob.includes(query) && filterCharacter.value !== character.id) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'row';
    button.classList.toggle('is-kept', isKept(character.id));
    button.dataset.cast = character.id;
    button.innerHTML = `${SPRITES[character.id]}<b></b><span></span>`;
    const title = button.querySelector('b');
    const meta = button.querySelector('span');
    if (title) title.textContent = character.name;
    if (meta) meta.textContent = regionName(character);
    button.addEventListener('click', () => openCard(character.id));
    castList.append(button);
  }
  window.requestAnimationFrame(() => refreshScrollFade(chronicle));
}

function fillFilters(): void {
  filterRegion.replaceChildren();
  const allRegions = document.createElement('option');
  allRegions.value = '';
  allRegions.textContent = 'All regions';
  filterRegion.append(allRegions);
  for (const region of REGIONS) {
    const option = document.createElement('option');
    option.value = region.id;
    option.textContent = `${region.name}`;
    filterRegion.append(option);
  }
  refillCharacters();
}

function refillCharacters(): void {
  const current = filterCharacter.value;
  filterCharacter.replaceChildren();
  const all = document.createElement('option');
  all.value = '';
  all.textContent = 'All correspondents';
  filterCharacter.append(all);
  for (const character of CHARACTERS) {
    if (filterRegion.value && character.regionId !== filterRegion.value) continue;
    const option = document.createElement('option');
    option.value = character.id;
    option.textContent = character.name;
    filterCharacter.append(option);
  }
  if ([...filterCharacter.options].some((option) => option.value === current)) filterCharacter.value = current;
}

function showTab(tab: 'chronicle' | 'cast'): void {
  panelTab = tab;
  chronicle.hidden = false;
  document.querySelector('#tab-chronicle')?.setAttribute('aria-selected', String(tab === 'chronicle'));
  document.querySelector('#tab-cast')?.setAttribute('aria-selected', String(tab === 'cast'));
  chronicleList.hidden = tab !== 'chronicle';
  castList.hidden = tab !== 'cast';
  const title = document.querySelector('#chronicle-title');
  if (title) title.textContent = tab === 'cast' ? 'Cast' : 'Chronicle';
  document.querySelector('#btn-chronicle')?.setAttribute('aria-pressed', 'true');
  document.querySelector('#btn-cast')?.setAttribute('aria-pressed', String(tab === 'cast'));
  if (tab === 'cast') renderCast();
  else renderFeed();
  window.requestAnimationFrame(() => refreshScrollFade(chronicle));
}

function openChronicle(tab: 'chronicle' | 'cast' = panelTab): void {
  showTab(tab);
}

function closeChronicle(): void {
  chronicle.hidden = true;
  document.querySelector('#btn-chronicle')?.setAttribute('aria-pressed', 'false');
  document.querySelector('#btn-cast')?.setAttribute('aria-pressed', 'false');
}

function openCard(id: string): void {
  const character = CHARACTER_BY_ID.get(id);
  if (!character) return;
  const culture = must(document.querySelector<HTMLElement>('#card-culture'), 'culture');
  const name = must(document.querySelector<HTMLElement>('#card-name'), 'name');
  const talesEl = must(document.querySelector<HTMLElement>('#card-tales'), 'tales');
  const summary = must(document.querySelector<HTMLElement>('#card-summary'), 'summary');
  const manner = must(document.querySelector<HTMLElement>('#card-manner'), 'manner');
  const care = must(document.querySelector<HTMLElement>('#card-care'), 'care');
  const portrait = must(document.querySelector<HTMLElement>('#card-portrait'), 'portrait');
  const dispatch = must(document.querySelector<HTMLElement>('#card-dispatch'), 'dispatch');
  const place = regionName(character);
  culture.textContent = character.culture.toLowerCase().includes(place.toLowerCase())
    ? character.culture
    : `${character.culture} · ${place}`;
  name.textContent = character.name;
  talesEl.textContent = character.tales;
  const letter = character.summary.slice(0, 1);
  const rest = character.summary.slice(1);
  summary.replaceChildren();
  const drop = document.createElement('span');
  drop.className = 'drop';
  drop.textContent = letter;
  summary.append(drop, document.createTextNode(rest));
  manner.textContent = `${character.voice.glyph} ${character.voice.manner}`;
  care.hidden = !character.care;
  care.textContent = character.care ?? '';
  portrait.innerHTML = SPRITES[character.id] ?? '';
  dispatch.replaceChildren();
  const trends = trendsFor(character);
  const talk = must(document.querySelector<HTMLElement>('#card-talk'), 'talk');
  const reply = must(document.querySelector<HTMLElement>('#card-reply'), 'reply');
  talk.replaceChildren();
  reply.textContent = '';
  card.dataset.trend = trends[0]?.name ?? '';
  const keep = document.querySelector<HTMLButtonElement>('#card-keep');
  if (keep) {
    const kept = isKept(id);
    keep.textContent = kept ? 'Kept' : 'Keep this tale';
    keep.setAttribute('aria-pressed', String(kept));
  }
  if (trends[0]) {
    askPrompts(character).forEach((ask, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = ask.prompt;
      button.addEventListener('click', () => {
        reply.textContent = replyLine(character, trends[0], index);
      });
      talk.append(button);
    });
  }
  if (!trends.length) {
    const p = document.createElement('p');
    p.textContent = quietLine(character, regionName(character), hashString(character.id));
    dispatch.append(p);
  } else {
    trends.forEach((trend, index) => {
      const spoken = lineFor(character, trend, index + 3);
      const block = document.createElement('article');
      block.className = 'dispatch';
      const text = document.createElement('p');
      fillQuoted(text, spoken.text, spoken.excerpt, spoken.excerptUrl);
      const meta = document.createElement('p');
      meta.className = 'meta';
      const link = document.createElement('a');
      link.href = trend.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = trend.name;
      meta.append(link, document.createTextNode(` · ${countLabel(trend.tweet_count)}`));
      block.append(text, meta);
      dispatch.append(block);
    });
  }
  card.hidden = false;
  card.dataset.character = id;
  const body = document.querySelector<HTMLElement>('#card-body');
  if (body) {
    body.scrollTop = 0;
    body.focus();
  }
  window.requestAnimationFrame(() => refreshScrollFade(card));
}

function closeCard(): void {
  card.hidden = true;
  delete card.dataset.character;
}

function refreshKeptMarks(): void {
  for (const character of CHARACTERS) {
    figures.querySelector<HTMLElement>(`.sprite-btn[data-id="${character.id}"]`)?.classList.toggle('is-kept', isKept(character.id));
  }
}

function openStory(): void {
  const body = must(document.querySelector<HTMLElement>('#story-body'), 'story body');
  const parts = logbook.slice(0, 6).flatMap((entry) => {
    const character = CHARACTER_BY_ID.get(entry.characterId);
    if (!character) return [];
    return [{ character, trend: { name: entry.trendName, tweet_count: entry.count, url: entry.url }, line: entry.text }];
  });
  const tale = weaveTale(parts, hashString(tales?.generated_at ?? 'seed'));
  body.replaceChildren();
  for (const paragraph of tale) {
    const p = document.createElement('p');
    p.textContent = paragraph;
    body.append(p);
  }
  story.dataset.returnCard = card.hidden ? '' : '1';
  card.hidden = true;
  story.hidden = false;
  body.scrollTop = 0;
  body.focus();
  window.requestAnimationFrame(() => refreshScrollFade(story));
}

function closeStory(): void {
  story.hidden = true;
  if (story.dataset.returnCard === '1') card.hidden = false;
  story.dataset.returnCard = '';
}

function openAbout(): void {
  about.hidden = false;
  const counts = document.querySelector('#about-counts');
  if (counts) {
    counts.textContent = `${CHARACTERS.length} correspondents stand in ${REGIONS.length} regions, on every inhabited continent.`;
  }
  document.querySelector('#btn-about')?.setAttribute('aria-pressed', 'true');
  window.requestAnimationFrame(() => refreshScrollFade(about));
}

function closeAbout(): void {
  about.hidden = true;
  document.querySelector('#btn-about')?.setAttribute('aria-pressed', 'false');
}

function focusCharacter(id: string, zoom = true): void {
  const character = CHARACTER_BY_ID.get(id);
  if (!character) return;
  const [x, y] = project(character.lat, character.lon);
  atlas.camera.cx = x;
  atlas.camera.cy = y;
  if (zoom) atlas.camera.s = Math.max(atlas.camera.s, Math.min(8, (Math.min(atlas.viewW, atlas.viewH) / 180)));
  atlas.clamp();
  for (const node of figures.querySelectorAll<HTMLElement>('.figure')) {
    node.classList.toggle('is-focus', node.dataset.id === id);
  }
}

function setStatus(mode: 'LIVE' | 'SNAPSHOT', age: string): void {
  statusEl.textContent = `${mode} · updated ${age}`;
  statusEl.classList.toggle('live', mode === 'LIVE');
  document.body.dataset.mode = mode;
}

function applyTales(data: TaleFile): void {
  tales = data;
  const fresh = freshness(data);
  setStatus(fresh.mode, ageLabel(fresh.ageMs));
  const source = (data.source ?? '').toLowerCase();
  const sample = source.includes('sample') || source.includes('seed');
  banner.hidden = !sample;
  if (data.label) banner.textContent = data.label;
  document.body.dataset.source = data.source ?? '';
  speak();
}

function speak(): void {
  const items = activeDispatches();
  remember(items);
  paintBubbles(items);
  if (!chronicle.hidden && panelTab === 'chronicle') renderFeed();
  if (focusOn && items.length) {
    focusCursor = (focusCursor + 1) % items.length;
    focusCharacter(items[focusCursor].characterId, !motionReduced());
  }
}

async function refresh(): Promise<void> {
  try {
    applyTales(await loadTales());
  } catch {
    if (tales) setStatus('SNAPSHOT', ageLabel(freshness(tales).ageMs));
    else setStatus('SNAPSHOT', 'unavailable');
  }
}

function localPoint(event: { clientX: number; clientY: number }): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function dragThreshold(pointerType: string): number {
  return pointerType === 'touch' ? 8 : 5;
}

canvas.addEventListener('pointerdown', (event) => {
  if (event.target !== canvas) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const point = localPoint(event);
  pointers.set(event.pointerId, {
    x: point.x,
    y: point.y,
    startX: point.x,
    startY: point.y,
    pointerType: event.pointerType,
    panning: false,
    cardWasOpen: !card.hidden,
  });
  if (pointers.size === 2) {
    const tracks = [...pointers.values()];
    pinch = {
      distance: Math.max(1, Math.hypot(tracks[0].x - tracks[1].x, tracks[0].y - tracks[1].y)),
      scale: atlas.camera.s,
    };
  }
});

window.addEventListener('pointermove', (event) => {
  const track = pointers.get(event.pointerId);
  if (!track) return;
  const point = localPoint(event);
  const dx = point.x - track.x;
  const dy = point.y - track.y;
  track.x = point.x;
  track.y = point.y;
  if (pointers.size >= 2 && pinch) {
    const tracks = [...pointers.values()];
    const distance = Math.hypot(tracks[0].x - tracks[1].x, tracks[0].y - tracks[1].y);
    atlas.camera.s = pinch.scale * (distance / pinch.distance);
    atlas.clamp();
    focusOn = false;
    return;
  }
  const travel = Math.hypot(point.x - track.startX, point.y - track.startY);
  if (!track.panning && travel >= dragThreshold(track.pointerType)) {
    track.panning = true;
    canvas.classList.add('dragging');
    focusOn = false;
    document.querySelector('#btn-focus')?.setAttribute('aria-pressed', 'false');
    if (!canvas.hasPointerCapture(event.pointerId)) canvas.setPointerCapture(event.pointerId);
  }
  if (!track.panning) return;
  atlas.camera.cx -= dx / atlas.camera.s;
  atlas.camera.cy -= dy / atlas.camera.s;
  atlas.clamp();
});

function endPointer(event: PointerEvent): void {
  const track = pointers.get(event.pointerId);
  pointers.delete(event.pointerId);
  if (pointers.size < 2) pinch = null;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  if (pointers.size === 0) canvas.classList.remove('dragging');
  if (!track || track.panning || event.type !== 'pointerup') return;
  if (event.target !== canvas) return;
  if (track.cardWasOpen) closeCard();
}

window.addEventListener('pointerup', endPointer);
window.addEventListener('pointercancel', endPointer);

function panelScroller(panel: HTMLElement): HTMLElement | null {
  return panel.querySelector<HTMLElement>('.panel-scroll:not([hidden])');
}

function refreshScrollFade(panel: HTMLElement): void {
  const scroller = panelScroller(panel);
  if (!scroller) {
    panel.classList.remove('has-more');
    return;
  }
  const more = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight > 12;
  panel.classList.toggle('has-more', more);
}

function bindPanelScroll(panel: HTMLElement): void {
  panel.addEventListener('wheel', (event) => {
    event.stopPropagation();
    const scroller = panelScroller(panel);
    if (!scroller) return;
    if (event.target instanceof Node && scroller.contains(event.target)) return;
    scroller.scrollTop += event.deltaY;
    event.preventDefault();
  }, { passive: false });
  panel.addEventListener('touchmove', (event) => {
    event.stopPropagation();
  }, { passive: true });
  panel.addEventListener('pointerdown', (event) => {
    event.stopPropagation();
  });
  panel.addEventListener('scroll', (event) => {
    const scroller = event.target;
    if (scroller instanceof HTMLElement && scroller.classList.contains('panel-scroll')) refreshScrollFade(panel);
  }, true);
}

function scrollPanelByKey(scroller: HTMLElement, key: string): boolean {
  const page = Math.max(80, Math.round(scroller.clientHeight * 0.85));
  if (key === 'ArrowDown') scroller.scrollTop += 56;
  else if (key === 'ArrowUp') scroller.scrollTop -= 56;
  else if (key === 'PageDown') scroller.scrollTop += page;
  else if (key === 'PageUp') scroller.scrollTop -= page;
  else if (key === 'Home') scroller.scrollTop = 0;
  else if (key === 'End') scroller.scrollTop = scroller.scrollHeight;
  else return false;
  return true;
}

bindPanelScroll(card);
bindPanelScroll(chronicle);
bindPanelScroll(about);
bindPanelScroll(story);

canvas.addEventListener('wheel', (event) => {
  if (event.target !== canvas) return;
  if (event.composedPath().some((node) => node instanceof Element && node.classList.contains('panel'))) return;
  event.preventDefault();
  const point = localPoint(event);
  atlas.zoomAt(point.x, point.y, event.deltaY < 0 ? 1.12 : 1 / 1.12);
}, { passive: false });

document.querySelector('#btn-fit')?.addEventListener('click', () => atlas.fit());
document.querySelector('#btn-zoom-in')?.addEventListener('click', () => atlas.zoomAt(atlas.viewW / 2, atlas.viewH / 2, 1.25));
document.querySelector('#btn-zoom-out')?.addEventListener('click', () => atlas.zoomAt(atlas.viewW / 2, atlas.viewH / 2, 1 / 1.25));
document.querySelector('#btn-chronicle')?.addEventListener('click', () => {
  if (!chronicle.hidden && panelTab === 'chronicle') closeChronicle();
  else openChronicle('chronicle');
});
document.querySelector('#btn-cast')?.addEventListener('click', () => {
  if (!chronicle.hidden && panelTab === 'cast') closeChronicle();
  else openChronicle('cast');
});
document.querySelector('#tab-chronicle')?.addEventListener('click', () => showTab('chronicle'));
document.querySelector('#tab-cast')?.addEventListener('click', () => showTab('cast'));
document.querySelector('#chronicle-close')?.addEventListener('click', closeChronicle);
document.querySelector('#card-close')?.addEventListener('click', closeCard);
document.querySelector('#card-keep')?.addEventListener('click', () => {
  const id = card.dataset.character;
  if (!id) return;
  const kept = toggleKept(id);
  const keep = document.querySelector<HTMLButtonElement>('#card-keep');
  if (keep) {
    keep.textContent = kept ? 'Kept' : 'Keep this tale';
    keep.setAttribute('aria-pressed', String(kept));
  }
  refreshKeptMarks();
  renderCast();
});
document.querySelector('#card-share')?.addEventListener('click', async (event) => {
  const id = card.dataset.character;
  if (!id) return;
  const link = dispatchLink(id, card.dataset.trend || 'quiet');
  const hash = new URL(link).hash;
  history.replaceState(null, '', hash);
  const button = event.currentTarget as HTMLButtonElement;
  try {
    await navigator.clipboard.writeText(link);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Link ready';
  }
  window.setTimeout(() => {
    button.textContent = 'Share';
  }, 1600);
});
document.querySelector('#card-story')?.addEventListener('click', openStory);
document.querySelector('#story-close')?.addEventListener('click', closeStory);
document.querySelector('#card-focus')?.addEventListener('click', () => {
  const id = card.dataset.character;
  if (!id) return;
  closeCard();
  closeChronicle();
  focusCharacter(id, true);
});
document.querySelector('#btn-about')?.addEventListener('click', () => (about.hidden ? openAbout() : closeAbout()));
document.querySelector('#about-close')?.addEventListener('click', closeAbout);
document.querySelector('#btn-focus')?.addEventListener('click', (event) => {
  focusOn = !focusOn;
  (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(focusOn));
  if (focusOn) speak();
});
document.querySelector('#btn-music')?.addEventListener('click', (event) => {
  const on = music.toggle();
  (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(on));
  (event.currentTarget as HTMLButtonElement).textContent = on ? 'Music on' : 'Music';
});
document.querySelector('#btn-motion')?.addEventListener('click', (event) => {
  const reduce = !motionReduced();
  document.body.dataset.motion = reduce ? 'reduce' : 'full';
  (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(reduce));
  (event.currentTarget as HTMLButtonElement).textContent = reduce ? 'Still' : 'Motion';
});
filterRegion.addEventListener('change', () => {
  refillCharacters();
  renderFeed();
  renderCast();
});
filterCharacter.addEventListener('change', () => {
  renderFeed();
  renderCast();
});
filterSearch.addEventListener('input', () => {
  renderFeed();
  renderCast();
});
filterKept.addEventListener('change', () => {
  renderFeed();
  renderCast();
});

window.addEventListener('keydown', (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) return;
  if (target instanceof Element) {
    const panel = target.closest<HTMLElement>('.panel');
    const scroller = panel ? panelScroller(panel) : null;
    if (scroller && scrollPanelByKey(scroller, event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }
  const step = 48 / atlas.camera.s;
  if (event.key === 'ArrowLeft') atlas.camera.cx -= step;
  else if (event.key === 'ArrowRight') atlas.camera.cx += step;
  else if (event.key === 'ArrowUp') atlas.camera.cy -= step;
  else if (event.key === 'ArrowDown') atlas.camera.cy += step;
  else if (event.key === '+' || event.key === '=') atlas.zoomAt(atlas.viewW / 2, atlas.viewH / 2, 1.2);
  else if (event.key === '-' || event.key === '_') atlas.zoomAt(atlas.viewW / 2, atlas.viewH / 2, 1 / 1.2);
  else if (event.key === '0') atlas.fit();
  else if (event.key === 'Escape') {
    if (!story.hidden) closeStory();
    else {
      closeCard();
      closeChronicle();
      closeAbout();
      focusOn = false;
    }
  } else if (event.key === 'k' || event.key === 'K') {
    const id = card.dataset.character;
    if (id && !card.hidden) document.querySelector<HTMLButtonElement>('#card-keep')?.click();
  } else if (event.key === 'c' || event.key === 'C') {
    if (!chronicle.hidden && panelTab === 'chronicle') closeChronicle();
    else openChronicle('chronicle');
  } else if (event.key === 'g' || event.key === 'G') {
    if (!chronicle.hidden && panelTab === 'cast') closeChronicle();
    else openChronicle('cast');
  } else if (event.key === 'f' || event.key === 'F') {
    focusOn = !focusOn;
    document.querySelector('#btn-focus')?.setAttribute('aria-pressed', String(focusOn));
  } else if (event.key === 'm' || event.key === 'M') {
    const on = music.toggle();
    document.querySelector('#btn-music')?.setAttribute('aria-pressed', String(on));
  } else if (event.key === 'a' || event.key === 'A') {
    if (about.hidden) openAbout();
    else closeAbout();
  } else if (event.key === 'n' || event.key === 'N') {
    document.body.dataset.motion = motionReduced() ? 'full' : 'reduce';
  } else return;
  if (event.key.startsWith('Arrow')) {
    event.preventDefault();
    atlas.clamp();
    focusOn = false;
  }
});

window.addEventListener('resize', () => {
  atlas.resize();
  atlas.clamp();
});

function frame(now: number): void {
  atlas.render(now, new Date(), motionReduced());
  layoutFigures();
  canvas.dataset.cx = atlas.camera.cx.toFixed(2);
  canvas.dataset.cy = atlas.camera.cy.toFixed(2);
  canvas.dataset.cs = atlas.camera.s.toFixed(4);
  document.body.dataset.characters = String(CHARACTERS.length);
  document.body.dataset.regions = String(REGIONS.length);
  requestAnimationFrame(frame);
}

function reveal(): void {
  if (revealed) return;
  revealed = true;
  const reduced = motionReduced();
  if (reduced) {
    loader.hidden = true;
    document.body.dataset.ready = '1';
    return;
  }
  loader.classList.add('is-open');
  window.setTimeout(() => {
    loader.hidden = true;
    document.body.dataset.ready = '1';
  }, 1000);
}

function applyHash(): void {
  const hash = location.hash.replace(/^#/, '');
  if (hash === 'chronicle') openChronicle('chronicle');
  else if (hash === 'cast') openChronicle('cast');
  else if (hash === 'about') openAbout();
  else if (hash.startsWith('tale/')) openCard(decodeURIComponent(hash.slice(5)));
  else if (hash.startsWith('dispatch/')) {
    const parts = hash.split('/');
    const id = decodeURIComponent(parts[1] ?? '');
    if (id) openCard(id);
  }
  else if (hash.startsWith('place/')) {
    const region = REGION_BY_ID.get(decodeURIComponent(hash.slice(6)));
    const character = CHARACTERS.find((item) => item.regionId === region?.id);
    if (character) focusCharacter(character.id, true);
  }
}

fillFilters();
buildFigures();
atlas.resize();
atlas.fit();
const counts = document.querySelector('#about-counts');
if (counts) counts.textContent = `${CHARACTERS.length} correspondents stand in ${REGIONS.length} regions, on every inhabited continent.`;
void refresh().finally(() => {
  applyHash();
  reveal();
});
window.setInterval(() => {
  cycle += 1;
  speak();
}, 8000);
window.setInterval(() => void refresh(), 180_000);
requestAnimationFrame(frame);
