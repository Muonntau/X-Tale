import type { TrendKind, Voice } from './types';

export function voice(
  glyph: string,
  manner: string,
  openers: string[],
  reactions: string[],
  signoffs: string[],
  quote: string,
  frames: Record<TrendKind, [string, string]>,
): Voice {
  return { glyph, manner, openers, reactions, signoffs, quote, frames };
}
