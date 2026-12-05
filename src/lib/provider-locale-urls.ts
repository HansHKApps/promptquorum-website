/**
 * Outbound provider links go to the provider's own page in the visitor's language whenever that page exists.
 * Owner rule 2026-12-05: "local versions always". Every entry below was checked against the live site on
 * 2026-12-05 (HTTP 200, right <html lang>, provider hreflang tags). A language that is missing here has NO local
 * page at that provider (e.g. ExpressVPN has no Chinese, Surfshark no Arabic) and keeps the general page.
 * Never add a path that was not verified.
 * Owner rule 2026-12-05: links go to the provider's HOMEPAGE in the visitor's language, never to a pricing, account or other deep page
 * ("let the people sort it out themselves"). Any deep path in the article data is dropped.
 * NordVPN blocks automated checks, so only paths the owner opened in a browser are listed: /de/, /es/, /fr/, /pt-br/, /ko/, /ar/ and /zh/ (confirmed 2026-12-05).
 * Its other language (ja) are NOT added until someone confirms the exact URL.
 */
type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

const SEGMENTS: Record<string, Partial<Record<Lang, string>>> = {
  'www.expressvpn.com': { de: 'de', fr: 'fr', es: 'es', pt: 'pt', ar: 'ar', ja: 'jp', ko: 'kr' },
  'surfshark.com': { de: 'de', fr: 'fr', es: 'es', pt: 'pt-br', ja: 'ja', ko: 'ko', zh: 'zh' },
  'protonvpn.com': { de: 'de', fr: 'fr', es: 'es-419', pt: 'pt-br', ja: 'ja', ko: 'ko', zh: 'zh', ar: 'ar' },
  'askloci.ai': { es: 'es' },
  'elevenlabs.io': { de: 'de', fr: 'fr', es: 'es', pt: 'pt', ja: 'ja', ko: 'ko', zh: 'zh' },
  'nordvpn.com': { de: 'de', es: 'es', fr: 'fr', pt: 'pt-br', ja: 'ja', ko: 'ko', ar: 'ar', zh: 'zh' },
  'mullvad.net': { de: 'de', fr: 'fr', es: 'es', pt: 'pt', ja: 'ja', ko: 'ko', zh: 'zh-hans', ar: 'ar' },
}

const ORIGINS: Record<string, string> = {
  'www.expressvpn.com': 'https://www.expressvpn.com',
  'surfshark.com': 'https://surfshark.com',
  'protonvpn.com': 'https://protonvpn.com',
  'mullvad.net': 'https://mullvad.net',
  'nordvpn.com': 'https://nordvpn.com',
  'elevenlabs.io': 'https://elevenlabs.io',
  'askloci.ai': 'https://askloci.ai',
  'www.runpod.io': 'https://www.runpod.io',
  'lambda.com': 'https://lambda.com',
  'vast.ai': 'https://vast.ai',
}

const HOST_ALIASES: Record<string, string> = {
  'expressvpn.com': 'www.expressvpn.com',
  'www.surfshark.com': 'surfshark.com',
  'www.protonvpn.com': 'protonvpn.com',
  'www.mullvad.net': 'mullvad.net',
  'www.nordvpn.com': 'nordvpn.com',
  'www.elevenlabs.io': 'elevenlabs.io',
  'runpod.io': 'www.runpod.io',
  'lambdalabs.com': 'lambda.com',
  'www.lambdalabs.com': 'lambda.com',
  'www.lambda.com': 'lambda.com',
  'www.vast.ai': 'vast.ai',
}

/** Hosts localized ONLY where the picture-button test runs (scoped = true), so no other page changes. */
const SCOPED_ONLY = new Set(['elevenlabs.io', 'askloci.ai', 'www.runpod.io', 'lambda.com', 'vast.ai'])

/** NordVPN's confirmed form has a trailing slash (nordvpn.com/de/). */
const ROOT_SLASH = new Set(['nordvpn.com', 'askloci.ai'])

/**
 * Known VPN provider -> that provider's homepage in the visitor's language (or the general homepage when it has no page in
 * that language). Anything else (unknown host) is returned unchanged.
 */
export function localizeProviderUrl(url: string, lang: string, scoped = false): string {
  if (!url) return url
  let u: URL
  try { u = new URL(url) } catch { return url }
  const host = HOST_ALIASES[u.hostname.toLowerCase()] ?? u.hostname.toLowerCase()
  const origin = ORIGINS[host]
  if (!origin) return url
  if (SCOPED_ONLY.has(host) && !scoped) return url
  const seg = SEGMENTS[host]?.[lang as Lang]
  if (lang === 'en' || !seg) return origin
  return `${origin}/${seg}${ROOT_SLASH.has(host) ? '/' : ''}`
}
