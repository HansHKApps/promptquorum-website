'use client'

import { AffiliateLink } from '@/components/AffiliateLink'

export interface GroupLink {
  url: string
  productName: string
  productCategory: string
  priceRange?: string
  label?: string
}

/** Every VPN provider on these pages gets a full-width picture card with the brand name; any other link stays a button. */
const VPN_CARD_IMAGES: Record<string, string> = {
  nordvpn: '/images/aff-banner/vpn-nordvpn.webp',
  expressvpn: '/images/aff-banner/vpn-expressvpn.webp',
  surfshark: '/images/aff-banner/vpn-surfshark.webp',
  protonvpn: '/images/aff-banner/vpn-protonvpn.webp',
  mullvad: '/images/aff-banner/vpn-mullvad.webp',
}

/** 'Surfshark VPN' -> 'surfshark'. Undefined = no card for this link. */
function brandKey(l: GroupLink): string | undefined {
  if (l.productCategory !== 'vpn') return undefined
  const k = l.productName.trim().toLowerCase().replace(/\s+vpn$/, '')
  return VPN_CARD_IMAGES[k] ? k : undefined
}

const plain = (s: string) =>
  s.replace(/<[^>]*>/g, '').replace(/[*_`]/g, '').replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase()

const ALL_KEYS = Object.keys(VPN_CARD_IMAGES)

/** Among texts that start with the provider name, pick the one about that provider, not an intro that lists several providers. */
function bestStart(texts: string[], key: string): number {
  let best = -1
  let bestOthers = Infinity
  texts.forEach((t, i) => {
    if (!t.startsWith(key)) return
    const head = t.slice(key.length, 90)
    const others = ALL_KEYS.filter((k) => k !== key && head.includes(k)).length
    if (others < bestOthers) { best = i; bestOthers = others }
  })
  return best
}

export interface CardPlacement {
  /** Cards to show directly under paragraph i / list item i, where that provider is described. */
  afterParagraph: Record<number, GroupLink[]>
  afterItem: Record<number, GroupLink[]>
  /** Everything else: non-card links (buttons) and cards whose provider is not mentioned in the text. */
  rest: GroupLink[]
}

/**
 * One card per provider, placed under the paragraph / bullet that starts with the provider's name.
 * If no paragraph or bullet starts with it, the card goes under the provider's first mention.
 */
export function placeCards(links: GroupLink[], paragraphs: string[], items: string[]): CardPlacement {
  const out: CardPlacement = { afterParagraph: {}, afterItem: {}, rest: [] }
  const para = paragraphs.map(plain)
  const item = items.map(plain)
  for (const link of links) {
    const key = brandKey(link)
    if (!key) { out.rest.push(link); continue }
    let pi = bestStart(para, key)
    let ii = pi < 0 ? bestStart(item, key) : -1
    if (pi < 0 && ii < 0) pi = para.findIndex((t) => t.includes(key))
    if (pi < 0 && ii < 0) ii = item.findIndex((t) => t.includes(key))
    if (pi >= 0) (out.afterParagraph[pi] ??= []).push(link)
    else if (ii >= 0) (out.afterItem[ii] ??= []).push(link)
    else out.rest.push(link)
  }
  return out
}

export function AffiliateCard({ link, lang }: { link: GroupLink; lang: string }) {
  const key = brandKey(link)
  if (!key) return null
  return (
    <div className="my-4 w-full">
      <AffiliateLink
        url={link.url}
        productName={link.productName}
        productCategory={link.productCategory}
        priceRange={link.priceRange}
        lang={lang}
        label={link.label}
        variant="card"
        image={VPN_CARD_IMAGES[key]}
      />
    </div>
  )
}

/**
 * Links that are not placed next to a provider paragraph: buttons in a row, then cards one per row.
 * `cards={false}` keeps every link a button (roundup blocks that list several providers at once).
 */
export function AffiliateLinkGroup({ links, lang, ownSectionId }: { links: GroupLink[]; lang: string; ownSectionId?: string }) {
  // With ownSectionId (provider-per-section pages): the card goes only in the provider's own section; the same provider
  // mentioned in another section (editor's choice, where to buy) gets a plain text link instead of a second card or button.
  const isCard = (l: GroupLink) => {
    const k = brandKey(l)
    return !!k && (ownSectionId === undefined || k === ownSectionId)
  }
  const isInline = (l: GroupLink) => ownSectionId !== undefined && !!brandKey(l) && !isCard(l)
  const buttons = links.filter((l) => !isCard(l) && !isInline(l))
  const inlineLinks = links.filter(isInline)
  const cardLinks = links.filter(isCard)
  return (
    <>
      {buttons.length > 0 && (
        <div className="flex flex-wrap gap-2.5 my-5">
          {buttons.map((link, i) => (
            <AffiliateLink
              key={i}
              url={link.url}
              productName={link.productName}
              productCategory={link.productCategory}
              priceRange={link.priceRange}
              lang={lang}
              label={link.label}
              variant="button"
            />
          ))}
        </div>
      )}
      {inlineLinks.length > 0 && (
        <p className="my-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {inlineLinks.map((link, i) => (
            <AffiliateLink
              key={i}
              url={link.url}
              productName={link.productName}
              productCategory={link.productCategory}
              priceRange={link.priceRange}
              lang={lang}
              label={link.label}
              variant="inline"
            />
          ))}
        </p>
      )}
      {cardLinks.map((link, i) => (
        <AffiliateCard key={i} link={link} lang={lang} />
      ))}
    </>
  )
}
