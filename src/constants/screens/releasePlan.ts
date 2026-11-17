import { SCREEN_CATALOG } from './screenCatalog';
import { REQUIREMENTS, RELEASE_IDS } from './requirements';
import type { Release, RequirementId } from './requirements';
import { listScreenCodes } from './screenGroups';
import type { ScreenCode } from './screenGroups';

// Daftar layar pada satu rilis menurut katalog. O(n)
export function screensInRelease(release: Release): readonly ScreenCode[] {
  return listScreenCodes().filter((code) => SCREEN_CATALOG[code].release === release);
}

// Daftar id kebutuhan pada satu rilis. O(n)
export function requirementIdsInRelease(release: Release): readonly RequirementId[] {
  return REQUIREMENTS.filter((item) => item.release === release).map((item) => item.id);
}

// Rencana rilis R1 sampai R6 berisi layar dan kebutuhan turunan dari katalog. O(r*n)
export const RELEASE_PLAN: Record<
  Release,
  { readonly screens: readonly ScreenCode[]; readonly requirements: readonly RequirementId[] }
> = Object.fromEntries(
  RELEASE_IDS.map((release) => [
    release,
    { screens: screensInRelease(release), requirements: requirementIdsInRelease(release) },
  ]),
) as Record<Release, { screens: readonly ScreenCode[]; requirements: readonly RequirementId[] }>;
