import { asiaCast } from './asia';
import { europeCast } from './europe';
import { REGIONS, REGION_BY_ID } from './regions';
import type { Character } from './types';
import { TREND_KINDS } from './types';
import { worldCast } from './world';

export const CHARACTERS: Character[] = [...europeCast, ...asiaCast, ...worldCast];

export const CHARACTER_BY_ID = new Map(CHARACTERS.map((character) => [character.id, character]));

const CONTINENTS = ['Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'] as const;

export function assertCast(): void {
  const ids = new Set<string>();
  for (const character of CHARACTERS) {
    if (ids.has(character.id)) throw new Error(`Duplicate character ${character.id}`);
    ids.add(character.id);
    if (!REGION_BY_ID.has(character.regionId)) throw new Error(`Unknown region for ${character.id}`);
    if (Math.abs(character.lat) > 85 || Math.abs(character.lon) > 180) throw new Error(`Bad coordinates for ${character.id}`);
    if (character.voice.openers.length < 3 || character.voice.signoffs.length < 2) {
      throw new Error(`Thin voice for ${character.id}`);
    }
    for (const kind of TREND_KINDS) {
      const frames = character.voice.frames[kind];
      if (!frames || frames.length < 2) throw new Error(`Missing ${kind} lines for ${character.id}`);
    }
  }
  if (CHARACTERS.length < 40) throw new Error(`Expected at least 40 characters, found ${CHARACTERS.length}`);
  if (REGIONS.length < 25) throw new Error(`Expected at least 25 regions, found ${REGIONS.length}`);
  const seen = new Set(REGIONS.map((region) => region.continent));
  for (const continent of CONTINENTS) {
    if (!seen.has(continent)) throw new Error(`Missing continent ${continent}`);
  }
}
