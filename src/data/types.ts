export type Continent = 'Europe' | 'Asia' | 'Africa' | 'North America' | 'South America' | 'Oceania';

export type TrendKind =
  | 'sport'
  | 'music'
  | 'politics'
  | 'tech'
  | 'weather'
  | 'celebrity'
  | 'holiday'
  | 'numbers'
  | 'general';

export const TREND_KINDS: TrendKind[] = [
  'sport',
  'music',
  'politics',
  'tech',
  'weather',
  'celebrity',
  'holiday',
  'numbers',
  'general',
];

export interface Region {
  id: string;
  name: string;
  continent: Continent;
  signal: string;
}

export interface Voice {
  glyph: string;
  manner: string;
  openers: string[];
  frames: Record<TrendKind, string[]>;
  reactions: string[];
  signoffs: string[];
  quote: string;
}

export interface Character {
  id: string;
  name: string;
  tales: string;
  culture: string;
  regionId: string;
  summary: string;
  care?: string;
  lat: number;
  lon: number;
  look: string;
  voice: Voice;
}

export interface TrendSample {
  id?: string;
  text: string;
  url: string;
  lang?: string | null;
  like_count?: number | null;
}

export interface Trend {
  name: string;
  tweet_count: number | null;
  url: string;
  samples?: TrendSample[];
}

export interface TrendRegion {
  woeid: number;
  name: string;
  lang?: string;
  country_code?: string;
  trends: Trend[];
  error?: string;
}

export interface TaleFile {
  generated_at: string;
  source?: string;
  label?: string;
  regions: Record<string, TrendRegion>;
}
