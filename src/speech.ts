import { CRAFT } from './data/craft';
import type { Character, Trend, TrendKind } from './data/types';
import { TREND_KINDS } from './data/types';

const DETECTORS: Array<[TrendKind, RegExp]> = [
  ['weather', /storm|hurricane|typhoon|thunder|lightning|cyclone|monsoon|tornado|blizzard|flood|tsunami|quake|weather|snow|rain|heatwave|drought|wildfire/i],
  ['sport', /lakers|nba|nfl|fifa|cricket|tennis|hockey|olympic|football|soccer|wrestling|cup|race|sports?|\bgoal\b|\bmatch\b|\bfc\b|champion|athlet|tournament/i],
  ['music', /song|music|concert|album|spotify|singer|\btour\b|melody|orchestra|symphony|karaoke|anthem/i],
  ['politics', /elect|vote|senate|parliament|president|minister|debate|ballot|politic|gobierno|protest|referendum|mayor|congress|election/i],
  ['tech', /\bai\b|robot|\bspace\b|nasa|quantum|cyber|software|\bgpt\b|iphone|rocket|satellite|computer|internet/i],
  ['holiday', /christmas|easter|\beid\b|diwali|hanukkah|halloween|nowruz|carnival|festival|new year|feast|lunar|thanksgiving|noël|navidad|natale/i],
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

/**
 * Obvious profanity and slurs. Accents are stripped before the test.
 * Political disagreement and ordinary names are left alone.
 */
const UNQUOTABLE = new RegExp(
  [
    String.raw`\bf+u+c+k+(?:ing|er|ers|ed)?\b`,
    String.raw`\bsh[i1]t+(?:ty|ting|ted)?\b`,
    String.raw`\bbullshit\b`,
    String.raw`\bb[i1]tch(?:es)?\b`,
    String.raw`\bassholes?\b`,
    String.raw`\bcunts?\b`,
    String.raw`\bdicks?\b`,
    String.raw`\bcocks?(?!tail|pit|roach|er|y|ies)\b`,
    String.raw`\bpuss(?:y|ies)\b`,
    String.raw`\bsluts?\b`,
    String.raw`\bwhores?\b`,
    String.raw`\btwats?\b`,
    String.raw`\bwankers?\b`,
    String.raw`\bmotherfuckers?\b`,
    String.raw`\bn[i1]gg(?:er|a)s?\b`,
    String.raw`\bfagg?(?:ot|ots)?\b`,
    String.raw`\bretards?\b`,
    String.raw`\bkikes?\b`,
    String.raw`\bspics?\b`,
    String.raw`\bchinks?\b`,
    String.raw`\btrann(?:y|ies)\b`,
    String.raw`\bdykes?\b`,
    String.raw`\bwetbacks?\b`,
    String.raw`\bputas?\b`,
    String.raw`\bputos?\b`,
    String.raw`\bmierdas?\b`,
    String.raw`\bjoder\b`,
    String.raw`\bcabr[oó]nes?\b`,
    String.raw`\bpendejo?s?\b`,
    String.raw`\bmaricon(?:es)?\b`,
    String.raw`\bvergas?\b`,
    String.raw`\bputain\b`,
    String.raw`\bmerde\b`,
    String.raw`\bconnards?\b`,
    String.raw`\bsalauds?\b`,
    String.raw`\bencules?\b`,
    String.raw`\bscheisse\b`,
    String.raw`\bfotze\b`,
    String.raw`\bhurensohn\b`,
    String.raw`\barschloch\b`,
    String.raw`\bcaralho\b`,
    String.raw`\bporra\b`,
  ].join('|'),
  'i',
);

const MASKED = /\bf+[*@]+u*[*@]*c+[*@]*k+\b|\bs+h+[*@]+[i1]*t+\b|\bf+\s+u+\s+c+\s+k+\b|\bs+\s+h+\s+[i1]+\s+t+\b/i;

export function isQuotable(text: string): boolean {
  const folded = text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/ß/g, 'ss')
    .toLowerCase();
  if (MASKED.test(folded)) return false;
  return !UNQUOTABLE.test(folded.replace(/[@*]+/g, ''));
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
  const schemes = CRAFT[character.id]?.schemes ?? [];
  const pool = schemes.length ? [...schemes, ...frames] : frames;
  const frame = fill(pick(pool, salt), trend);
  const opener = pick(voice.openers, salt);
  const reaction = pick(voice.reactions, salt >> 2);
  const signoff = pick(voice.signoffs, salt >> 4);
  const shape = salt % 6;
  let text = frame;
  if (shape === 0) text = `${frame} ${signoff}`;
  else if (shape === 1) text = `${frame} ${reaction}`;
  else if (shape === 2) text = `${opener} ${frame}`;
  else if (shape === 3) text = `${frame} ${reaction} ${signoff}`;
  else if (shape === 4) text = frame;
  else text = `${opener} ${frame} ${signoff}`;
  text = text.replace(/\s{2,}/g, ' ').trim();
  if (excerpt) {
    const quote = voice.quote.replaceAll('{excerpt}', excerpt);
    if (text.length + quote.length <= 520) text = `${text} ${quote}`;
  }
  if (text.length > 520) {
    text = `${text.slice(0, 517).replace(/\s+\S*$/, '')}…`;
  }
  return text;
}

export function quietLine(character: Character, regionName: string, salt: number): string {
  const custom = CRAFT[character.id]?.quiet ?? [];
  if (custom.length) {
    return custom[salt % custom.length].replaceAll('{place}', regionName);
  }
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
