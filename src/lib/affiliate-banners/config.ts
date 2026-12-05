// Kill switch (owner decision 2026-11-08, "ship all"): banners are ON everywhere unless NEXT_PUBLIC_AFF_BANNERS === 'false'.
// To switch the pilot off: set NEXT_PUBLIC_AFF_BANNERS=false in Vercel (Production) and redeploy; or add groups to AFF_BANNER_OPT_OUT.
export const AFF_BANNERS_ON = process.env.NEXT_PUBLIC_AFF_BANNERS !== 'false'

/** Current pilot phase (brief 5.3): 1 = all treated groups at AP2, 2 = every treated group at AP1 (no rotation), 3+ = merchant tests. Bump to start the next phase. */
export const AFF_BANNER_PHASE = 2

/**
 * First FULL Berlin day of phase 2 (YYYY-MM-DD). Before it the phase 1 assignment applies (AFF_BANNER_GROUPS_PHASE1 / AFF_BANNER_CONTROLS_PHASE1, every
 * treated group at AP2); from it the phase 2 assignment (AFF_BANNER_GROUPS / AFF_BANNER_CONTROLS, every treated page at AP1). Used by the
 * reading side (Heisenberg OS 13.4, phases.ts, the report): it decides which list of groups a day's numbers belong to.
 * The SITE itself switches when this code is deployed, not at this date (the pages are static). So: deploy on the evening of the day BEFORE this date;
 * that deploy day is a transition day and is read as neither phase. Set this date in the same commit that ships phase 2.
 * Check: banner events carry a `phase` property; Heisenberg 13.4 warns when the phases seen in the events contradict this date.
 */
export const AFF_BANNER_PHASE2_START = '2026-12-03'

/** Page groups opted out (stop rule or manual pause). English paths. */
export const AFF_BANNER_OPT_OUT: ReadonlySet<string> = new Set<string>([])

/** Same view definition as the promo slots: at least 50% visible for at least 1 s. */
export const AFF_VIEW_THRESHOLD = 0.5
export const AFF_VIEW_MIN_MS = 1000

/** Reserved heights (px) [below 640px, 640px and up] so a banner never shifts the page. Longest text is DE/FR. Measured 2026-12-05 (phone compact layout) at 320, 360, 390, 768 and 1280px (all 60 groups in en/de/fr/es/ja/ar), plus about 2% (scripts/measure-affiliate-banner.mjs); phones narrower than ~360px can grow past the mobile value, like the promo slots. */
export const AFF_RESERVED_HEIGHT: Record<'single1' | 'single3' | 'compare1' | 'compare3', readonly [number, number]> = {
  single1: [330, 485],
  single3: [410, 610],
  compare1: [550, 640],
  compare3: [830, 770],
}
