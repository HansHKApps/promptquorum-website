// Umami events of the Ask Hans banner pilot. Cookieless, anonymous, no free text. Sent through sendWhenUmamiReady (a direct window.umami.track loses events fired on first paint).
// Distinct names from the Ask Hans promo slot (ask_hans_promo_*) so banner and slot results are never mixed.
import { clusterFromPath, deviceKind, localeFromPath } from '@/lib/tracking/promo'
import { sendWhenUmamiReady, testClickProps } from '@/lib/tracking/umami-events'
import { ASK_HANS_BANNER_EVENTS, ASK_HANS_BANNER_SOURCE_RE } from './config'
import { askHansBannerEntryFor } from './lookup'
import type { AskHansBannerPlacement, AskHansBannerShape, AskHansBannerVariant } from './types'

export interface AskHansBannerContext {
  placement: AskHansBannerPlacement
  variant: AskHansBannerVariant
  shape: AskHansBannerShape
}

function baseProps(page: string) {
  return { cluster: clusterFromPath(page), locale: localeFromPath(page), page, device: deviceKind() }
}

export function trackAskHansBanner(kind: 'view' | 'click', ctx: AskHansBannerContext): void {
  try {
    const page = window.location.pathname
    // Views carry only the variant (the URL is recorded by Umami); clicks keep the full set.
    sendWhenUmamiReady(ASK_HANS_BANNER_EVENTS[kind], kind === 'view' ? { variant: ctx.variant } : { placement: ctx.placement, variant: ctx.variant, shape: ctx.shape, ...baseProps(page), ...testClickProps() })
  } catch {
    // analytics must never block the visitor
  }
}

/** Called by AskHansRoot when the window was closed and a banner opened it. Variant comes from the page's pilot entry; shape is not known here. */
export function trackAskHansBannerOpen(source: string): void {
  try {
    const m = ASK_HANS_BANNER_SOURCE_RE.exec(source)
    if (!m) return
    const page = window.location.pathname
    const entry = askHansBannerEntryFor(page)
    sendWhenUmamiReady(ASK_HANS_BANNER_EVENTS.open, { placement: m[1], variant: entry?.variant ?? 'unknown', ...baseProps(page), ...testClickProps() })
  } catch {
    // analytics must never block the visitor
  }
}

/** Shape of a strip for the current viewport (same breakpoints as the CSS). */
export function stripShape(): AskHansBannerShape {
  try {
    if (window.matchMedia('(min-width: 768px)').matches) return '728'
    if (window.matchMedia('(min-width: 640px)').matches) return '468'
  } catch {
    // fall through
  }
  return '320'
}
