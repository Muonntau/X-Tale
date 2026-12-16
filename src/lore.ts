import { CHARACTERS } from './data/cast';
import { CRAFT, KIN } from './data/craft';
import type { Character, Trend } from './data/types';
import { briefExcerpt, countPhrase, hashString, isQuotable, pick } from './speech';

export function craftOf(id: string) {
  return CRAFT[id];
}

export function fillTrend(template: string, trend: Trend, extra: Record<string, string> = {}): string {
  let text = template.replaceAll('{trend}', trend.name).replaceAll('{count}', countPhrase(trend.tweet_count));
  for (const [key, value] of Object.entries(extra)) text = text.replaceAll(`{${key}}`, value);
  return text.replace(/\s{2,}/g, ' ').replace(/\s+([,.!?;:])/g, '$1').trim();
}

export function neighbors(character: Character): Character[] {
  const ids = new Set<string>(KIN[character.id] ?? []);
  for (const other of CHARACTERS) {
    if (other.regionId === character.regionId && other.id !== character.id) ids.add(other.id);
  }
  ids.delete(character.id);
  return [...ids].map((id) => CHARACTERS.find((item) => item.id === id)).filter((item): item is Character => Boolean(item));
}

export function gossipLine(speaker: Character, other: Character, trend: Trend, salt: number): string {
  const lines = CRAFT[speaker.id]?.gossip ?? [];
  if (!lines.length) return '';
  return fillTrend(pick(lines, salt), trend, { other: other.name, place: '' });
}

export function replyLine(character: Character, trend: Trend, askIndex: number): string {
  const asks = CRAFT[character.id]?.asks ?? [];
  if (!asks.length) return `${character.name} has nothing further. The tale stays as it was.`;
  const ask = asks[Math.abs(askIndex) % asks.length];
  return fillTrend(ask.reply, trend);
}

export function askPrompts(character: Character): { prompt: string; reply: string }[] {
  return CRAFT[character.id]?.asks ?? [];
}

const NARRATOR = [
  'The margin, in a smaller hand, notes that {name} has claimed the hour.',
  'Here the chronicle pauses. {name} will not be hurried, and neither will the ink.',
  'A clever book would skip this. This one does not. {name} is speaking.',
  'Turn the page gently. {name} has pinned {trend} to it with their own story.',
  'The narrator, who has read too many tales to trust a crowd, records {name} thus:',
];

export function narrate(character: Character, trendName: string, salt: number): string {
  return pick(NARRATOR, salt).replaceAll('{name}', character.name).replaceAll('{trend}', trendName);
}

export function weaveTale(
  parts: { character: Character; trend: Trend; line: string }[],
  salt: number,
): string[] {
  if (!parts.length) {
    return ['The book opened on a quiet day. The narrator refused to invent a plot, and closed it again, kindly.'];
  }
  const opener = pick(
    [
      'Once, on a day the world was loud and the ink was still wet, the correspondents arrived with only what the road had actually said.',
      'The storybook prefers a true noise to a pretty lie. It began with the names it was given, and with no others.',
      'Gather close. What follows uses the day’s real talk, and refuses to invent a plot around it.',
    ],
    salt,
  );
  const beats = parts.slice(0, 6).map((part, index) => {
    const bridge = pick(
      [
        `Then ${part.character.name} laid their own tale against “${part.trend.name}.”`,
        `Meanwhile ${part.character.name}, who never reports in a borrowed voice, took up “${part.trend.name}.”`,
        `The page turned toward ${part.character.name}, and the name on it was “${part.trend.name}.”`,
      ],
      salt + index,
    );
    const sentence = part.line.replace(/\s+/g, ' ').trim();
    return `${bridge} ${sentence}`;
  });
  const close = pick(
    [
      'And the book, having spent every true name it was given, stopped before it could invent another.',
      'So the day was bound, not improved. The narrator blew on the ink.',
      'No one in the tale became someone else. That was the moral, and it was enough.',
    ],
    salt >> 2,
  );
  return [opener, ...beats, close];
}

export function dispatchLink(characterId: string, trendName: string): string {
  const url = new URL(location.href);
  url.hash = `dispatch/${encodeURIComponent(characterId)}/${encodeURIComponent(trendName)}`;
  return url.toString();
}

const KEPT_KEY = 'xtale-kept';

export function readKept(): string[] {
  try {
    const raw = localStorage.getItem(KEPT_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleKept(id: string): boolean {
  const kept = new Set(readKept());
  if (kept.has(id)) kept.delete(id);
  else kept.add(id);
  localStorage.setItem(KEPT_KEY, JSON.stringify([...kept]));
  return kept.has(id);
}

export function isKept(id: string): boolean {
  return readKept().includes(id);
}

export function saltFor(characterId: string, trendName: string, stamp: string, slot: number): number {
  return hashString(`${characterId}|${trendName}|${stamp}|${slot}`);
}

export function excerptOf(trend: Trend): { text?: string; url?: string } {
  const sample = trend.samples?.find((item) => item.text && item.url && isQuotable(item.text));
  if (!sample) return {};
  const text = briefExcerpt(sample.text);
  if (text.length < 8) return {};
  return { text, url: sample.url };
}
