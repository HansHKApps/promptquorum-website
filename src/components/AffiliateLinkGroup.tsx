'use client'

import { AffiliateLink } from '@/components/AffiliateLink'

interface GroupLink {
  url: string
  productName: string
  productCategory: string
  priceRange?: string
  label?: string
}

/** NordVPN / ExpressVPN / Surfshark get a picture card with the brand name; every other link stays a button. */
const VPN_CARD_IMAGES: Record<string, string> = {
  nordvpn: '/images/aff-banner/vpn-nordvpn.webp',
  expressvpn: '/images/aff-banner/vpn-expressvpn.webp',
  surfshark: '/images/aff-banner/vpn-surfshark.webp',
  'surfshark vpn': '/images/aff-banner/vpn-surfshark.webp',
}

const cardImageFor = (l: GroupLink): string | undefined =>
  l.productCategory === 'vpn' ? VPN_CARD_IMAGES[l.productName.trim().toLowerCase()] : undefined

export function AffiliateLinkGroup({ links, lang }: { links: GroupLink[]; lang: string }) {
  const cards = links.filter((l) => cardImageFor(l))
  const buttons = links.filter((l) => !cardImageFor(l))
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
      {cards.length > 0 && (
        <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cards.map((link, i) => (
            <AffiliateLink
              key={i}
              url={link.url}
              productName={link.productName}
              productCategory={link.productCategory}
              priceRange={link.priceRange}
              lang={lang}
              label={link.label}
              variant="card"
              image={cardImageFor(link)}
            />
          ))}
        </div>
      )}
    </>
  )
}
