import { promoMidArticleIndex } from '@/lib/promo/config'
import { AFF_BANNER_CONTROLS, AFF_BANNER_GROUPS } from './assignment'
import { AFF_BANNERS_ON, AFF_BANNER_OPT_OUT, AFF_BANNER_PHASE } from './config'
import { getBannerOffer } from './offers'
import { AFF_BANNER_PAGE_OFFERS } from './page-offers'
import type { BannerCell, BannerOffer, BannerPlacement } from './types'

const LOCALE_PREFIX = /^\/(?:de|fr|ja|zh|es|pt|ar|ko)(?=\/|$)/

/** English path of a URL path: locale prefix, query, hash and trailing slash removed. */
export function bannerGroupKey(pathname: string): string {
  return pathname.split('?')[0].split('#')[0].replace(LOCALE_PREFIX, '').replace(/\/+$/, '')
}

/** Phase 1 (the baseline): every treated group at AP2. Phase 2 (owner decision 2026-12-02): EVERY treated page at AP1, right after the intro; no
 *  rotation. The group argument is kept so a later phase can choose per page again. */
export function placementFor(_group: string, phase: number): BannerPlacement {
  return phase <= 1 ? 'AP2' : 'AP1'
}

export interface BannerPlan {
  group: string
  cell: BannerCell
  placement: BannerPlacement
  phase: number
  offers: BannerOffer[]
}

/** The banner plan of a page, or null: flag off, control page, opted out, or not in the pilot. */
export function bannerPlanFor(pathname: string): BannerPlan | null {
  if (!AFF_BANNERS_ON) return null
  const group = bannerGroupKey(pathname)
  const entry = AFF_BANNER_GROUPS[group]
  if (!entry || AFF_BANNER_OPT_OUT.has(group) || AFF_BANNER_CONTROLS.includes(group)) return null
  const ids = AFF_BANNER_PAGE_OFFERS[group] ?? []
  const offers = ids.map((id) => getBannerOffer(id)).filter((o): o is BannerOffer => !!o)
  const need = entry.cell.startsWith('B') ? 2 : 1
  if (offers.length < need) return null
  return { group, cell: entry.cell, placement: placementFor(group, AFF_BANNER_PHASE), phase: AFF_BANNER_PHASE, offers: offers.slice(0, need) }
}

/** AP2 position (after the section at this index): ~40% of the body like the promo P2; pages with fewer than 3 sections get it after the first section. */
export function bannerMidIndex(sectionCount: number): number | null {
  if (sectionCount < 1) return null
  return promoMidArticleIndex(sectionCount) ?? Math.max(0, sectionCount - 2)
}
