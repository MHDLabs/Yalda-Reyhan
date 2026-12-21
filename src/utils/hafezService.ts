import { HAFEZ_POOL, type HafezGhazal } from '../data/hafezPool';
import { pickNextGhazalIndex } from './yaldaLogic';

export interface FalDrawResult {
  ghazal: HafezGhazal;
  index: number;
  source: 'curated';
}

/**
 * Draws from the bundled, locally curated Hafez collection.
 * The feature remains available offline and does not depend on a remote API.
 */
export function drawJoyfulFal(currentIndex: number | null): FalDrawResult {
  const nextIndex = pickNextGhazalIndex(HAFEZ_POOL.length, currentIndex);
  return {
    ghazal: HAFEZ_POOL[nextIndex],
    index: nextIndex,
    source: 'curated',
  };
}
