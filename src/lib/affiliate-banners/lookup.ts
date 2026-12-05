import { promoMidArticleIndex } from '@/lib/promo/config'
import { AFF_BANNER_CONTROLS, AFF_BANNER_GROUPS } from './assignment'
import { AFF_BANNERS_ON, AFF_BANNER_OPT_OUT, AFF_BANNER_PHASE } from './config'
import { getBannerOffer } from './offers'
import { AFF_BANNER_PAGE_OFFERS } from './page-offers'
import { AFF_BANNER_ROLLOUT, AFF_ROLLOUT_SECOND_MIN_WORDS, AFF_ROLLOUT_STAGE1 } from './rollout'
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

export type TestGroup = 'pilot' | 'rollout' | 'internal'

export interface BannerPlan {
  group: string
  cell: BannerCell
  placement: BannerPlacement
  phase: number
  offers: BannerOffer[]
  /** pilot = the 72 treated pages; rollout = every other live affiliate page; internal = internal banner (no shop). */
  testGroup: TestGroup
  /** 'top' = first banner; 'second' = AP3 banner on long pages. */
  bannerSlot: 'top' | 'second'
  /** Banners on this page (1 or 2). */
  bannerCount: 1 | 2
  /** Set for an internal banner: the Ask Hans category key whose internal page it opens. */
  internalCategory?: string
}

/** All banner plans of a page (top banner first, optional second banner), or []: flag off, control page, opted out, or no entry. */
export function bannerPlansFor(pathname: string): BannerPlan[] {
  if (!AFF_BANNERS_ON) return []
  const group = bannerGroupKey(pathname)
  if (AFF_BANNER_OPT_OUT.has(group) || AFF_BANNER_CONTROLS.includes(group)) return []
  const entry = AFF_BANNER_GROUPS[group]
  if (entry) {
    const ids = AFF_BANNER_PAGE_OFFERS[group] ?? []
    const offers = ids.map((id) => getBannerOffer(id)).filter((o): o is BannerOffer => !!o)
    const need = entry.cell.startsWith('B') ? 2 : 1
    if (offers.length < need) return []
    return [{ group, cell: entry.cell, placement: placementFor(group, AFF_BANNER_PHASE), phase: AFF_BANNER_PHASE, offers: offers.slice(0, need), testGroup: 'pilot', bannerSlot: 'top', bannerCount: 1 }]
  }
  const r = AFF_BANNER_ROLLOUT[group]
  if (!r || (AFF_ROLLOUT_STAGE1 && !AFF_ROLLOUT_STAGE1.includes(group))) return []
  const internal = r.offers[0]?.startsWith('internal:') ? r.offers[0].slice('internal:'.length) : undefined
  if (internal) {
    return [{ group, cell: 'A1', placement: 'AP1', phase: AFF_BANNER_PHASE, offers: [], testGroup: 'internal', bannerSlot: 'top', bannerCount: 1, internalCategory: internal }]
  }
  const offers = r.offers.map((id) => getBannerOffer(id)).filter((o): o is BannerOffer => !!o)
  if (offers.length === 0) return []
  const cell: BannerCell = offers.length >= 2 ? 'B1' : 'A1'
  const more = r.more && r.words >= AFF_ROLLOUT_SECOND_MIN_WORDS ? getBannerOffer(r.more) : undefined
  const count = more ? 2 : 1
  const plans: BannerPlan[] = [{ group, cell, placement: 'AP1', phase: AFF_BANNER_PHASE, offers: offers.slice(0, 2), testGroup: 'rollout', bannerSlot: 'top', bannerCount: count }]
  if (more) plans.push({ group, cell: 'A1', placement: 'AP3', phase: AFF_BANNER_PHASE, offers: [more], testGroup: 'rollout', bannerSlot: 'second', bannerCount: 2 })
  return plans
}

/** The first (top) banner plan of a page, or null. */
export function bannerPlanFor(pathname: string): BannerPlan | null {
  return bannerPlansFor(pathname)[0] ?? null
}

/** AP2 position (after the section at this index): ~40% of the body like the promo P2; pages with fewer than 3 sections get it after the first section. */
export function bannerMidIndex(sectionCount: number): number | null {
  if (sectionCount < 1) return null
  return promoMidArticleIndex(sectionCount) ?? Math.max(0, sectionCount - 2)
}
