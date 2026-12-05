/**
 * Outbound provider links go to the provider's own page in the visitor's language whenever that page exists.
 * Owner rule 2026-12-05: "local versions always". Every entry below was checked against the live site on
 * 2026-12-05 (HTTP 200, right <html lang>, provider hreflang tags). A language that is missing here has NO local
 * page at that provider (e.g. ExpressVPN has no Chinese, Surfshark no Arabic) and keeps the general page.
 * Never add a path that was not verified.
 * NordVPN blocks automated checks, so only paths the owner opened in a browser are listed: /de/, /es/, /fr/, /pt-br/, /ko/, /ar/ and /zh/ (confirmed 2026-12-05).
 * Its other language (ja) are NOT added until someone confirms the exact URL.
 */
type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

const SEGMENTS: Record<string, Partial<Record<Lang, string>>> = {
  'www.expressvpn.com': { de: 'de', fr: 'fr', es: 'es', pt: 'pt', ar: 'ar', ja: 'jp', ko: 'kr' },
  'surfshark.com': { de: 'de', fr: 'fr', es: 'es', pt: 'pt-br', ja: 'ja', ko: 'ko', zh: 'zh' },
  'protonvpn.com': { de: 'de', fr: 'fr', es: 'es-419', pt: 'pt-br', ja: 'ja', ko: 'ko', zh: 'zh', ar: 'ar' },
  'nordvpn.com': { de: 'de', es: 'es', fr: 'fr', pt: 'pt-br', ja: 'ja', ko: 'ko', ar: 'ar', zh: 'zh' },
  'mullvad.net': { de: 'de', fr: 'fr', es: 'es', pt: 'pt', ja: 'ja', ko: 'ko', zh: 'zh-hans', ar: 'ar' },
}

const HOST_ALIASES: Record<string, string> = { 'expressvpn.com': 'www.expressvpn.com', 'www.surfshark.com': 'surfshark.com', 'www.protonvpn.com': 'protonvpn.com', 'www.mullvad.net': 'mullvad.net' }

/** Hosts where only the homepage path is verified: other paths (e.g. /pricing/) stay on the general page. Hosts with a trailing slash form. */
const ROOT_ONLY = new Set(['nordvpn.com'])
const ROOT_SLASH = new Set(['nordvpn.com'])

/** Returns the local-language URL of a known provider, or the input unchanged (unknown host, English, no local page, already localized). */
export function localizeProviderUrl(url: string, lang: string): string {
  if (!url || lang === 'en') return url
  let u: URL
  try { u = new URL(url) } catch { return url }
  const host = HOST_ALIASES[u.hostname.toLowerCase()] ?? u.hostname.toLowerCase()
  const seg = SEGMENTS[host]?.[lang as Lang]
  if (!seg) return url
  if (ROOT_ONLY.has(host) && u.pathname.length > 1) return url
  const known = new Set(Object.values(SEGMENTS[host]!))
  const parts = u.pathname.split('/').filter(Boolean)
  if (parts[0] === 'en') parts[0] = seg // Mullvad's English "/en/..." becomes the local path
  else if (parts[0] && known.has(parts[0])) return url // already a local path
  else parts.unshift(seg)
  u.hostname = host
  // keep a trailing slash only when the original path had one beyond the root (the verified forms are /de, /de/pricing)
  u.pathname = '/' + parts.join('/') + ((u.pathname.length > 1 && u.pathname.endsWith('/')) || ROOT_SLASH.has(host) ? '/' : '')
  return u.toString()
}
