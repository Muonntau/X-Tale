import type { TaleFile } from './data/types';

export function freshness(data: TaleFile, now = Date.now()): { mode: 'LIVE' | 'SNAPSHOT'; ageMs: number } {
  const ageMs = now - Date.parse(data.generated_at);
  const source = (data.source ?? '').toLowerCase();
  const marked = source.includes('snapshot') || source.includes('sample') || source.includes('seed');
  const stale = !Number.isFinite(ageMs) || ageMs > 30 * 60 * 1000 || ageMs < 0;
  return { mode: marked || stale ? 'SNAPSHOT' : 'LIVE', ageMs: Number.isFinite(ageMs) ? Math.max(0, ageMs) : 0 };
}

export function ageLabel(ageMs: number): string {
  const min = Math.round(ageMs / 60000);
  if (min < 90) return `${min} min ago`;
  const hr = Math.max(1, Math.round(min / 60));
  return `${hr} hr ago`;
}

/** Seed files use south_korea; the atlas also says southKorea. */
export function trendBucket(data: TaleFile, signal: string) {
  const direct = data.regions[signal];
  if (direct) return direct;
  const snake = signal.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  return data.regions[snake];
}

export function regionVolume(data: TaleFile, signal: string): number {
  const bucket = trendBucket(data, signal);
  if (!bucket || !Array.isArray(bucket.trends)) return 0;
  const sum = bucket.trends.reduce((acc, trend) => acc + (typeof trend.tweet_count === 'number' ? trend.tweet_count : 0), 0);
  return sum + bucket.trends.length * 80;
}

export async function loadTales(): Promise<TaleFile> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/tales.json?t=${Date.now()}`);
  if (!response.ok) throw new Error(`tales.json ${response.status}`);
  const data = (await response.json()) as TaleFile;
  if (!data || typeof data.generated_at !== 'string' || !data.regions) {
    throw new Error('tales.json has an unexpected shape');
  }
  return data;
}
