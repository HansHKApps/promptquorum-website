import { OFFER_TABLE } from './offer-table.generated'

/** Internal category page (localized path) that stands in for an offer when no tagged shop exists. Source: the Offer table. */
export function internalPageForOffer(offerId: string, locale: string): string {
  const row = OFFER_TABLE.find((r) => r.offer === offerId && r.key !== offerId) ?? OFFER_TABLE.find((r) => r.offer === offerId)
  const path = row?.page ?? '/'
  return locale === 'en' ? path : `/${locale}${path === '/' ? '' : path}`
}
