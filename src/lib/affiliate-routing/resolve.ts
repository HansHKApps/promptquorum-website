import { ROUTING_DATA } from './data.generated'
import type { FallbackRow, GlobalRow, MatrixRow, Resolved, RouteStep, RoutingData, RoutingLang } from './types'

export class RoutingError extends Error {}

/** Language of each country, used by same_language_only fallbacks (ASSUMPTION: the page language must be the fallback country's language). */
export const COUNTRY_LANG: Record<string, RoutingLang> = {
  US: 'en', CA: 'en', GB: 'en', DE: 'de', AT: 'de', CH: 'de', LI: 'de', FR: 'fr', BE: 'fr', LU: 'fr', ES: 'es', MX: 'es', PT: 'pt', BR: 'pt',
  JP: 'ja', KR: 'ko', CN: 'zh', AE: 'ar', SA: 'ar', EG: 'ar',
  AR: 'es', CL: 'es', CO: 'es', PE: 'es', UY: 'es', PY: 'es', BO: 'es', EC: 'es', VE: 'es',
}
/** Existing behaviour: the page language decides the market (src/lib/affiliate-banners/markets.ts). zh and ar have no country market. */
export const LANG_COUNTRY: Record<string, string | null> = { en: 'US', de: 'DE', fr: 'FR', ja: 'JP', ko: 'KR', es: 'ES', pt: 'BR', zh: null, ar: null }

/** Country code or null. null, '', 'ZZ', 'T1' (Tor), 'XX' and anything that is not two letters count as unknown. */
export function normaliseCountry(c: string | null | undefined): string | null {
  const v = (c ?? '').trim().toUpperCase()
  return /^[A-Z]{2}$/.test(v) && v !== 'ZZ' && v !== 'T1' && v !== 'XX' ? v : null
}

function rowFor(d: RoutingData, offer: string, country: string, lang: string): MatrixRow | undefined {
  const rows = d.matrix.filter((r) => r.offer === offer && r.country === country)
  return rows.find((r) => r.lang === lang) ?? rows.find((r) => r.lang === null)
}

/** Build the final URL: {q} = the offer's search term, {tag} = the partner tag. Without a tag the tag parameter is removed entirely. */
export function buildUrl(tpl: string, query: string, tag: string | null): { url: string; hasTag: boolean } {
  let u = tpl.replace('{q}', encodeURIComponent(query))
  const hasSlot = u.includes('{tag}')
  if (tag && hasSlot) u = u.replace('{tag}', encodeURIComponent(tag))
  else u = u.replace(/[?&]tag=\{tag\}/, (m) => (m.startsWith('?') ? '?' : '')).replace('?&', '?').replace(/[?&]$/, '')
  return { url: u, hasTag: Boolean(tag && hasSlot) }
}

function make(d: RoutingData, offer: string, query: string | null, row: { merchant: string; tpl: string; provider: string; tag: string | null }, step: RouteStep, country: string | null): Resolved {
  const { url, hasTag } = buildUrl(row.tpl, query ?? d.query[offer] ?? '', row.tag)
  let host = url
  try { host = new URL(url).hostname.replace(/^www\./, '') } catch { /* keep raw */ }
  return { destination: url, step, hasTag, program: hasTag ? row.provider || 'none' : 'none', merchant: row.merchant, host, country: country ?? 'unknown' }
}

/**
 * Chain: own row -> related markets (fallback chain, same_language_only respected) -> language default -> global row. Never empty.
 * Interpretation (tested): the language default is used only when the country is UNKNOWN; a known country with no row and no
 * fallback goes to the global provider (Hans rule 3: markets we are not active in use global providers).
 */
export function resolveDestination(offerKey: string, countryCode: string | null, pageLang: string, data: RoutingData = ROUTING_DATA, query: string | null = null): Resolved {
  const country = normaliseCountry(countryCode)
  const lang = pageLang in LANG_COUNTRY ? pageLang : 'en'
  if (country) {
    const own = rowFor(data, offerKey, country, lang)
    if (own) return make(data, offerKey, query, own, 'own', country)
    const chain: FallbackRow[] = data.fallback.filter((f) => f.country === country).sort((a, b) => a.position - b.position)
    for (const f of chain) {
      if (f.sameLanguageOnly && COUNTRY_LANG[f.fallback] !== lang) continue
      const r = rowFor(data, offerKey, f.fallback, lang)
      if (r) return make(data, offerKey, query, r, 'related', country)
    }
  } else {
    const lc = LANG_COUNTRY[lang]
    const r = lc ? rowFor(data, offerKey, lc, lang) : rowFor(data, offerKey, 'ZZ', lang)
    if (r) return make(data, offerKey, query, r, 'language', null)
  }
  const zz = data.matrix.find((r) => r.offer === offerKey && r.country === 'ZZ' && r.lang === lang)
  if (zz) return make(data, offerKey, query, zz, 'global', country)
  const g: GlobalRow | undefined = data.global.find((r) => r.offer === offerKey)
  if (!g) throw new RoutingError(`no global row for offer "${offerKey}"`)
  return make(data, offerKey, query, g, 'global', country)
}

/** Validation used by tests and the sheet: every offer has exactly one global row. */
export function validateRouting(data: RoutingData = ROUTING_DATA): string[] {
  return data.offers.filter((o) => data.global.filter((g) => g.offer === o).length !== 1).map((o) => `missing or duplicate global row: ${o}`)
}
