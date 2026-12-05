'use client'

import { AffiliateLink } from '@/components/AffiliateLink'

export interface GroupLink {
  url: string
  productName: string
  productCategory: string
  priceRange?: string
  label?: string
}

/** NordVPN / ExpressVPN / Surfshark get a full-width picture card with the brand name; every other link stays a button. */
const VPN_CARD_IMAGES: Record<string, string> = {
  nordvpn: '/images/aff-banner/vpn-nordvpn.webp',
  expressvpn: '/images/aff-banner/vpn-expressvpn.webp',
  surfshark: '/images/aff-banner/vpn-surfshark.webp',
}

/** 'Surfshark VPN' -> 'surfshark'. Undefined = no card for this link. */
function brandKey(l: GroupLink): string | undefined {
  if (l.productCategory !== 'vpn') return undefined
  const k = l.productName.trim().toLowerCase().replace(/\s+vpn$/, '')
  return VPN_CARD_IMAGES[k] ? k : undefined
}

const plain = (s: string) =>
  s.replace(/<[^>]*>/g, '').replace(/[*_`]/g, '').replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase()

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
    let pi = para.findIndex((t) => t.startsWith(key))
    let ii = pi < 0 ? item.findIndex((t) => t.startsWith(key)) : -1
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
export function AffiliateLinkGroup({ links, lang, cards = true }: { links: GroupLink[]; lang: string; cards?: boolean }) {
  const isCard = (l: GroupLink) => cards && !!brandKey(l)
  const buttons = links.filter((l) => !isCard(l))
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
      {cardLinks.map((link, i) => (
        <AffiliateCard key={i} link={link} lang={lang} />
      ))}
    </>
  )
}
