import { promoMidArticleIndex } from '@/lib/promo/config'
import { AFF_BANNER_CONTROLS, AFF_BANNER_GROUPS } from './assignment'
import { AFF_BANNERS_ON, AFF_BANNER_OPT_OUT, AFF_BANNER_PHASE } from './config'
import { AFF_EXTRA_BANNERS, type ExtraBanner } from './extra'
import { getBannerOffer } from './offers'
import { AFF_BANNER_PAGE_OFFERS } from './page-offers'
import { AFF_BANNER_ROLLOUT, AFF_ROLLOUT_SECOND_MIN_WORDS, AFF_ROLLOUT_STAGE1 } from './rollout'
import { textArmFor } from './text-test'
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
  /** 'top' = first banner; 'second' = every further banner (AP2 ~40%, AP3 end, AP4 ~70%). */
  bannerSlot: 'top' | 'second'
  /** Banners on this page (1 to 3). */
  bannerCount: 1 | 2 | 3
  /** Extra banner on a long page (extra.ts): own offer, picture and search term. */
  extra?: ExtraBanner
  /** Set for an internal banner: the Ask Hans category key whose internal page it opens. */
  internalCategory?: string
}

/** Locale URLs that carry no shop banner or side panel although the other locales do. zh VPN page (owner 2026-12-12): the page says
 *  unapproved VPN use breaks mainland China rules, so it shows no VPN advertising there. */
const NO_BANNER_URLS: ReadonlySet<string> = new Set(['/zh/prompt-bites/best-vpn-downloading-ai-models'])

/** All banner plans of a page (top banner first, optional second banner), or []: flag off, control page, opted out, or no entry. */
function basePlansFor(pathname: string): BannerPlan[] {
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

/** All banner plans of a page: the base plans plus, on long pages listed in extra.ts, the ~40% (AP2) and ~70% (AP4) banners. The old
 *  end-of-article banner (AP3) is replaced by them on those pages. */
export function bannerPlansFor(pathname: string): BannerPlan[] {
  if (NO_BANNER_URLS.has(pathname.split('?')[0].split('#')[0].replace(/\/+$/, ''))) return []
  const plans = basePlansFor(pathname)
  // Text/position test (docs/affiliate-banner-text-position-test.md): arm P1 moves the top banner from the intro slot to the ~40% slot.
  if (plans[0] && plans[0].bannerSlot === 'top' && plans[0].testGroup !== 'internal' && textArmFor(plans[0].group) === 'P1' && !AFF_EXTRA_BANNERS[plans[0].group]) {
    plans[0] = { ...plans[0], placement: 'AP2' }
  }
  const top = plans[0]
  const ex = top ? AFF_EXTRA_BANNERS[top.group] : undefined
  if (!top || !ex || top.testGroup === 'internal') return plans
  const count = (ex.late ? 3 : 2) as 2 | 3
  const mk = (e: ExtraBanner, placement: BannerPlacement): BannerPlan | null => {
    const offer = getBannerOffer(e.offer)
    return offer ? { group: top.group, cell: 'A1', placement, phase: top.phase, offers: [offer], testGroup: top.testGroup, bannerSlot: 'second', bannerCount: count, extra: e } : null
  }
  const out: BannerPlan[] = [{ ...top, bannerCount: count }]
  const mid = mk(ex.mid, 'AP2'); if (mid) out.push(mid)
  if (ex.late) { const late = mk(ex.late, 'AP4'); if (late) out.push(late) }
  return out
}

/** Index of the section after which a banner at `fraction` of the text goes (text weight = serialized section length; the boundary nearest to
 *  the target), so the spot follows the real scroll length, not the section count. At least `minIndex`; null when the page has no sections. */
export function bannerIndexAt(sections: readonly unknown[], fraction: number, minIndex = 0): number | null {
  if (sections.length === 0) return null
  const w = sections.map((s) => JSON.stringify(s)?.length ?? 0)
  const total = w.reduce((a, b) => a + b, 0)
  let cum = 0
  const target = total * fraction
  for (let i = 0; i < w.length; i++) {
    const before = cum
    cum += w[i]
    if (cum >= target) {
      // nearest section boundary to the target (the end of section i or of section i-1), not always the first one past it
      const pick = i > 0 && target - before < cum - target ? i - 1 : i
      return Math.min(Math.max(pick, minIndex), sections.length - 1)
    }
  }
  return sections.length - 1
}
