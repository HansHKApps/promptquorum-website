// Umami events of the Academy banner pilot. Cookieless, anonymous, no free text. Sent through sendWhenUmamiReady (a direct window.umami.track loses events fired on first paint).
// Distinct names from the Academy promo slot (academy_promo_*) so banner and slot results are never mixed.
import { clusterFromPath, deviceKind, localeFromPath } from '@/lib/tracking/promo'
import { sendWhenUmamiReady, testClickProps } from '@/lib/tracking/umami-events'
import { ACADEMY_BANNER_EVENTS, ACADEMY_BANNER_SOURCE_RE } from './config'
import { academyBannerEntryFor } from './lookup'
import type { AcademyBannerPlacement, AcademyBannerShape, AcademyBannerVariant } from './types'

export interface AcademyBannerContext {
  placement: AcademyBannerPlacement
  variant: AcademyBannerVariant
  shape: AcademyBannerShape
}

function baseProps(page: string) {
  return { cluster: clusterFromPath(page), locale: localeFromPath(page), page, device: deviceKind() }
}

export function trackAcademyBanner(kind: 'view' | 'click', ctx: AcademyBannerContext): void {
  try {
    const page = window.location.pathname
    // Views carry only the variant (the URL is recorded by Umami); clicks keep the full set.
    sendWhenUmamiReady(ACADEMY_BANNER_EVENTS[kind], kind === 'view' ? { variant: ctx.variant } : { placement: ctx.placement, variant: ctx.variant, shape: ctx.shape, ...baseProps(page), ...testClickProps() })
  } catch {
    // analytics must never block the visitor
  }
}

/** Called by AcademyRoot when the window was closed and a banner opened it. Variant comes from the page's pilot entry; shape is not known here. */
export function trackAcademyBannerOpen(source: string): void {
  try {
    const m = ACADEMY_BANNER_SOURCE_RE.exec(source)
    if (!m) return
    const page = window.location.pathname
    const entry = academyBannerEntryFor(page)
    sendWhenUmamiReady(ACADEMY_BANNER_EVENTS.open, { placement: m[1], variant: entry?.variant ?? 'unknown', ...baseProps(page), ...testClickProps() })
  } catch {
    // analytics must never block the visitor
  }
}

/** Shape of a strip for the current viewport (same breakpoints as the CSS). */
export function stripShape(): AcademyBannerShape {
  try {
    if (window.matchMedia('(min-width: 768px)').matches) return '728'
    if (window.matchMedia('(min-width: 640px)').matches) return '468'
  } catch {
    // fall through
  }
  return '320'
}
