import type { Character, Trend, TrendKind } from './data/types';
import { TREND_KINDS } from './data/types';

const DETECTORS: Array<[TrendKind, RegExp]> = [
  ['weather', /storm|hurricane|typhoon|thunder|lightning|cyclone|monsoon|tornado|blizzard|flood|tsunami|quake|weather|snow|rain|heatwave|drought|wildfire/i],
  ['sport', /lakers|nba|nfl|fifa|cricket|tennis|hockey|olympic|football|soccer|wrestling|cup|race|sports?|\bgoal\b|\bmatch\b|\bfc\b|champion|athlet|tournament/i],
  ['music', /song|music|concert|album|spotify|singer|\btour\b|melody|orchestra|symphony|karaoke|anthem/i],
  ['politics', /elect|vote|senate|parliament|president|minister|debate|ballot|politic|gobierno|protest|referendum|mayor|congress|election/i],
  ['tech', /\bai\b|robot|\bspace\b|nasa|quantum|cyber|software|\bgpt\b|iphone|rocket|satellite|computer|internet/i],
  ['holiday', /christmas|easter|\beid\b|diwali|hanukkah|halloween|nowruz|carnival|festival|new year|feast|lunar/i],
  ['celebrity', /celebrity|famous|superstar|\bstar\b|actor|actress|red carpet/i],
];

export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function pick<T>(list: readonly T[], salt: number): T {
  return list[Math.abs(salt) % list.length];
}

export function detectKind(name: string): TrendKind {
  for (const [kind, pattern] of DETECTORS) {
    if (pattern.test(name)) return kind;
  }
  if (/#|\b\d{2,}\b/.test(name)) return 'numbers';
  return 'general';
}

export function formatCount(count: number | null): string {
  if (count == null) return '—';
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 10_000) return `${Math.round(count / 1000)}k`;
  return count.toLocaleString('en-US');
}

/** A short townsfolk quotation: no links, no trailing hashtag pile. */
export function briefExcerpt(raw: string, max = 88): string {
  const noUrl = raw.replace(/https?:\/\/\S+/g, ' ');
  const prose = (noUrl.split(/#{1,}/)[0] ?? noUrl).replace(/\s+/g, ' ').trim();
  const clean = prose.length >= 8 ? prose : noUrl.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const last = cut.lastIndexOf(' ');
  return `${(last > 40 ? cut.slice(0, last) : cut).trim()}…`;
}

export function countPhrase(count: number | null): string {
  if (count == null) return '';
  const label = formatCount(count);
  return `${label} posts carry it.`;
}

function fill(template: string, trend: Trend): string {
  return template
    .replaceAll('{trend}', trend.name)
    .replaceAll('{count}', countPhrase(trend.tweet_count))
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.!?;:])/g, '$1')
    .trim();
}

export function composeDispatch(
  character: Character,
  trend: Trend,
  salt: number,
  excerpt?: string,
): string {
  const kind = detectKind(trend.name);
  const voice = character.voice;
  const frames = voice.frames[kind]?.length ? voice.frames[kind] : voice.frames.general;
  const frame = fill(pick(frames, salt), trend);
  const opener = pick(voice.openers, salt >> 3);
  const reaction = pick(voice.reactions, salt >> 5);
  const signoff = pick(voice.signoffs, salt >> 7);
  const shape = salt % 4;
  let text = frame;
  if (shape === 0) text = `${opener} ${frame} ${signoff}`;
  else if (shape === 1) text = `${opener} ${frame} ${reaction}`;
  else if (shape === 2) text = `${frame} ${reaction} ${signoff}`;
  else text = `${opener} ${reaction} ${frame}`;
  text = text.replace(/\s{2,}/g, ' ').trim();
  if (excerpt) {
    const quote = voice.quote.replaceAll('{excerpt}', excerpt);
    text = `${text} ${quote}`;
  }
  if (text.length > 340) {
    text = `${text.slice(0, 337).replace(/\s+\S*$/, '')}…`;
  }
  return text;
}

export function quietLine(character: Character, regionName: string, salt: number): string {
  const opener = pick(character.voice.openers, salt);
  const signoff = pick(character.voice.signoffs, salt + 1);
  const lines = [
    `${opener} The road into ${regionName} is quiet, and I will not invent a rumor. ${signoff}`,
    `${opener} No true dispatch has reached me from ${regionName}. I am keeping the tale warm.`,
    `I have nothing I can swear to from ${regionName}. ${signoff}`,
  ];
  return lines[salt % lines.length];
}

export function assertVoices(characters: Character[]): void {
  for (const character of characters) {
    const voice = character.voice;
    if (voice.openers.length < 3 || voice.reactions.length < 3 || voice.signoffs.length < 2) {
      throw new Error(`Thin voice for ${character.id}`);
    }
    for (const kind of TREND_KINDS) {
      if (!voice.frames[kind] || voice.frames[kind].length < 2) {
        throw new Error(`Voice ${character.id} is missing ${kind}`);
      }
    }
  }
}
