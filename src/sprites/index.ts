import { asiaSprites } from './asia';
import { europeSprites } from './europe';
import { worldSprites } from './world';

export const SPRITES: Record<string, string> = {
  ...europeSprites,
  ...asiaSprites,
  ...worldSprites,
};
