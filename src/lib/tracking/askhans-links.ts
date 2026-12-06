// Ask Hans link tracking (2026-12-04, owner order). One Umami event per click on a topic picture or a link card.
// Only a link whose URL carries the partner's own tag (isMonetisedUrl) has has_tag = true; picture links without a
// tag no longer go to a plain shop: they resolve to an internal PromptQuorum page (see pictureHrefFor).
// Reports count affiliate clicks with has_tag = true only; internal and untagged clicks are reported separately.
import { isMonetisedUrl, affiliateDestinationDomain } from '@/lib/tracking/affiliate'
import { testClickProps } from '@/lib/tracking/umami-events'
import { comboOf } from '@/lib/affiliate-routing/client'
import { LOCALE_MARKET } from '@/lib/affiliate-banners/markets'

export interface AskHansLinkEvent {
  source: 'picture' | 'link_card'
  category: string
  linkId: string
  lang: string
  url: string
  /** routing facts from /api/go-meta (visitor_country, route_step, ...). Only set for clicks that go through /go. */
  route?: Record<string, string | boolean>
}

/** Destination of a topic picture: the affiliate URL only when it carries a partner tag, else the internal page. */
export function pictureHrefFor(candidateUrl: string, internalUrl: string): { href: string; external: boolean } {
  return isMonetisedUrl(candidateUrl) ? { href: candidateUrl, external: true } : { href: internalUrl, external: false }
}

export function trackAskHansLink(e: AskHansLinkEvent): void {
  if (typeof window === 'undefined') return
  const external = /^https?:\/\//i.test(e.url)
  const hasTag = external && isMonetisedUrl(e.url)
  const base = {
    category: e.category,
    link_id: e.linkId,
    language: e.lang,
    market: (LOCALE_MARKET as Record<string, string>)[e.lang] ?? e.lang,
    destination_host: external ? affiliateDestinationDomain(e.url) : 'promptquorum.com',
    program: hasTag ? affiliateDestinationDomain(e.url) : 'none',
    has_tag: hasTag,
    source: e.source,
    route_step: 'fixed', // fixed link, not routed by country (routed clicks overwrite this below)
    // Routed clicks (picture via /go): the routing facts replace the plain link facts, so each click is still ONE event.
    ...(e.route ?? {}),
  }
  const props = { ...base, combo: comboOf(base), ...testClickProps() }
  try {
    window.umami?.track('askhans_link_click', props)
  } catch {
    /* tracking must never break navigation */
  }
}
