// Ask Hans banner pilot switches. Same mechanics as the Academy banner pilot (src/lib/academy-banners); brief: owner, 2026-12-06 ("same project, Ask Hans, 50 pages first").

/**
 * Build-time switch. Renders only when NEXT_PUBLIC_ASK_HANS_BANNER_PILOT === 'true' AND Ask Hans itself is on in the browser
 * (NEXT_PUBLIC_ASK_HANS_ENABLED === 'true'), so a banner never promises a window that is not there.
 */
export const ASK_HANS_BANNER_PILOT_ON =
  process.env.NEXT_PUBLIC_ASK_HANS_BANNER_PILOT === 'true' && process.env.NEXT_PUBLIC_ASK_HANS_ENABLED === 'true'

/** view = at least this share visible for at least this long (same as the promo and affiliate pilots). */
export const ASK_HANS_BANNER_VIEW_THRESHOLD = 0.5
export const ASK_HANS_BANNER_VIEW_MIN_MS = 1000

/** Strip heights (px): viewport < 640 -> 320x50, 640-767 -> 468x60, >= 768 -> 728x90. Reserved in CSS, so nothing shifts. */
export const ASK_HANS_STRIP_HEIGHTS = { '320': 50, '468': 60, '728': 90 } as const

/** Side panels show only at this viewport width and only when the positioned page wrapper is at least this tall (px). */
export const ASK_HANS_PANEL_MIN_VIEWPORT = 1600
export const ASK_HANS_PANEL_MIN_WRAPPER_HEIGHT = 1400

export const ASK_HANS_BANNER_EVENTS = {
  view: 'ask_hans_banner_view',
  click: 'ask_hans_banner_click',
  open: 'ask_hans_banner_open',
} as const

/** `ask_hans_banner_<placement>`: the source string passed to the Ask Hans open event. */
export function askHansBannerSource(placement: string): string {
  return `ask_hans_banner_${placement}`
}
export const ASK_HANS_BANNER_SOURCE_RE = /^ask_hans_banner_(top|mid40|mid70|left|right)$/
