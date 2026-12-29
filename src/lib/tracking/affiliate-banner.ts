// Umami events for affiliate banners: aff_banner_view, aff_banner_click. Cookieless, anonymous, no free text.
// Banners do NOT fire `affiliate_click` (kept for in-text links so cannibalization stays measurable).
import { bannerRoutingOn } from '@/lib/affiliate-routing/config'
import { comboOf } from '@/lib/affiliate-routing/client'
import { affiliateDestinationDomain, isMonetisedUrl } from '@/lib/tracking/affiliate'
import { clusterFromPath, deviceKind, localeFromPath } from '@/lib/tracking/promo'
import { testClickProps } from '@/lib/tracking/umami-events'
import type { BannerCell, BannerCategory, BannerFormat, BannerPlacement, MerchantCount, Market } from '@/lib/affiliate-banners/types'

export type AffBannerEvent = 'aff_banner_view' | 'aff_banner_click'

export interface AffBannerContext {
  bannerId: string
  cell: BannerCell
  format: BannerFormat
  merchantCount: MerchantCount
  placement: BannerPlacement
  phase: number
  category: BannerCategory
  /** pilot | rollout | internal (order 2026-12-05). */
  testGroup?: string
  /** top | second */
  bannerSlot?: string
  /** banners on this page (1 or 2) */
  bannerCount?: number
  /** Text/position test arm of the page: C | T1 | T2 | T3 | T4 | P1, or 'none' for pages outside the test. */
  testArm?: string
  /** What the strip actually showed: the arm when text was rendered, else 'none'. Read-outs use this, not test_arm, for text arms. */
  textVariant?: string
  /** Image test arm: 'current' (neon strip) | 'v2' (new AI photo, full banner). */
  imageArm?: string
}

export interface AffBannerClick {
  vendor: string
  url: string
  /** 1-3: which merchant button was clicked. */
  slot: number
  market: Market
  productKey: string
  priceShown: boolean
  /** routing facts (visitor_country, route_step, has_tag, ...) when the click went through /go */
  route?: Record<string, string | boolean>
}

export function affBannerProps(ctx: AffBannerContext): Record<string, string | number | boolean> {
  const page = window.location.pathname
  return {
    banner_id: ctx.bannerId,
    cell: ctx.cell,
    format: ctx.format,
    merchant_count: ctx.merchantCount,
    placement: ctx.placement,
    phase: ctx.phase,
    category: ctx.category,
    test_group: ctx.testGroup ?? 'pilot',
    banner_slot: ctx.bannerSlot ?? 'top',
    banner_count: ctx.bannerCount ?? 1,
    test_arm: ctx.testArm ?? 'none',
    text_variant: ctx.textVariant ?? 'none',
    image_arm: ctx.imageArm ?? 'current',
    routing_on: bannerRoutingOn(),
    locale: localeFromPath(page),
    cluster: clusterFromPath(page),
    page,
    device: deviceKind(),
  }
}

/** Fires before navigation (links open in a new tab). Never throws and never blocks the visitor. */
export function trackAffBanner(event: AffBannerEvent, ctx: AffBannerContext, click?: AffBannerClick): void {
  try {
    const props = affBannerProps(ctx)
    if (event === 'aff_banner_view') {
      window.umami?.track(event, { cell: ctx.cell }) // views carry one property only; the URL is recorded by Umami
      return
    }
    Object.assign(props, testClickProps()) // is_test only for Hans's own browser (?pqtest=1); absent for everyone else
    if (click) {
      Object.assign(props, {
        vendor: click.vendor,
        vendor_domain: affiliateDestinationDomain(click.url),
        slot: click.slot,
        market: click.market,
        product_key: click.productKey,
        price_shown: click.priceShown,
        // Counting rule: only has_tag = true is an affiliate click. Fixed (not routed) buttons are route_step 'fixed'.
        has_tag: isMonetisedUrl(click.url),
        program: isMonetisedUrl(click.url) ? affiliateDestinationDomain(click.url) : 'none',
        route_step: 'fixed',
        ...(click.route ?? {}),
      })
      Object.assign(props, { combo: comboOf(props) })
    }
    window.umami?.track(event, props)
  } catch {
    // analytics must never block the visitor
  }
}
