// Academy banner pilot switches. Brief: Academy banner pilot, 2026-12-06. Method and events: docs/academy-banner-pilot.md.

/**
 * Off by default (build-time). Renders only when NEXT_PUBLIC_ACADEMY_BANNER_PILOT === 'true' AND the Academy promo gate is on
 * (ACADEMY_ENABLED -> NEXT_PUBLIC_ACADEMY_PROMO_ENABLED in next.config.ts). Academy SPEC 17.12 (launch gate): no marketing before the gate is passed,
 * so do not set the pilot flag in production until the owner confirms the gate.
 */
export const ACADEMY_BANNER_PILOT_ON =
  process.env.NEXT_PUBLIC_ACADEMY_BANNER_PILOT === 'true' && process.env.NEXT_PUBLIC_ACADEMY_PROMO_ENABLED === 'true'

/** 'open' = open the Academy window in place (like the Academy promo slot); 'link' = go to /academy (owner decision pending, default open). */
export const ACADEMY_BANNER_ACTION: 'open' | 'link' = 'open'

/** view = at least this share visible for at least this long (same as the promo and affiliate pilots). */
export const ACADEMY_BANNER_VIEW_THRESHOLD = 0.5
export const ACADEMY_BANNER_VIEW_MIN_MS = 1000

/** Strip heights (px): viewport < 640 -> 320x50, 640-767 -> 468x60, >= 768 -> 728x90. Reserved in CSS, so nothing shifts. */
export const ACADEMY_STRIP_HEIGHTS = { '320': 50, '468': 60, '728': 90 } as const

/** Side panels show only at this viewport width and only when the positioned page wrapper is at least this tall (px). */
export const ACADEMY_PANEL_MIN_VIEWPORT = 1600
export const ACADEMY_PANEL_MIN_WRAPPER_HEIGHT = 1400

export const ACADEMY_BANNER_EVENTS = {
  view: 'academy_banner_view',
  click: 'academy_banner_click',
  open: 'academy_banner_open',
} as const

/** `academy_banner_<placement>`: the source string passed to the Academy open event (and ?via= on the link action). */
export function academyBannerSource(placement: string): string {
  return `academy_banner_${placement}`
}
export const ACADEMY_BANNER_SOURCE_RE = /^academy_banner_(top|mid40|mid70|left|right)$/
