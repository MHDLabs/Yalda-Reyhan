import { YALDA_CONFIG } from '../config/yaldaConfig';
import { HAFEZ_POOL, type HafezGhazal } from '../data/hafezPool';
import { pickNextGhazalIndex } from './yaldaLogic';

export interface FalDrawResult {
  ghazal: HafezGhazal;
  index: number;
  source: 'curated' | 'live';
}

interface RemoteGanjoorFalResponse {
  title?: string;
  plainText?: string;
}

function parseRemoteCouplets(plainText: string): { first: string; second: string }[] {
  const lines = plainText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const couplets: { first: string; second: string }[] = [];
  for (let i = 0; i + 1 < lines.length && couplets.length < 5; i += 2) {
    couplets.push({ first: lines[i], second: lines[i + 1] });
  }
  return couplets;
}

/**
 * Hybrid smart Hafez divination adapter:
 * - Primary: guaranteed joyful, uplifting local curated pool (zero downtime, zero CORS failure, zero gloomy odes).
 * - Optional: live API fetch with strict timeout when enabled in YALDA_CONFIG.
 */
export async function drawJoyfulFal(currentIndex: number | null): Promise<FalDrawResult> {
  if (YALDA_CONFIG.ENABLE_LIVE_HAFEZ_API) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), YALDA_CONFIG.LIVE_API_TIMEOUT_MS);
    try {
      const response = await fetch(YALDA_CONFIG.LIVE_HAFEZ_API_URL, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        const data = (await response.json()) as RemoteGanjoorFalResponse;
        const couplets = data.plainText ? parseRemoteCouplets(data.plainText) : [];
        const matched = HAFEZ_POOL.find(
          (item) => data.title && data.title.includes(String(item.number))
        );
        if (matched && couplets.length >= 3) {
          return {
            ghazal: { ...matched, couplets },
            index: HAFEZ_POOL.indexOf(matched),
            source: 'live',
          };
        }
      }
    } catch {
      // Gracefully fall back to curated joyful pool below
    } finally {
      clearTimeout(timeoutId);
    }
  }

  const nextIndex = pickNextGhazalIndex(HAFEZ_POOL.length, currentIndex);
  return {
    ghazal: HAFEZ_POOL[nextIndex],
    index: nextIndex,
    source: 'curated',
  };
}
