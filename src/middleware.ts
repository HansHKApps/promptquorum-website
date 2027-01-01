import { NextRequest, NextResponse } from 'next/server'

function detectLangFromHeader(acceptLanguage: string, supported: string[]): string | null {
  return acceptLanguage
    .split(',')
    .map(p => { const [tag, q] = p.trim().split(';q='); return { lang: tag.split('-')[0].toLowerCase(), q: q ? parseFloat(q) : 1.0 } })
    .sort((a, b) => b.q - a.q)
    .map(p => p.lang)
    .find(l => supported.includes(l)) ?? null
}

const PATH_LOCALE_RE = new RegExp(`^/(de|fr|ja|zh|es|pt|ar|ko)(/|$)`)

export function middleware(request: NextRequest) {
  const url = request.nextUrl

  const VALID_NON_EN_LANGS = ['de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
  const langParam = url.searchParams.get('lang')
  const isApiRoute = url.pathname.startsWith('/api/')
  const isCronRoute = url.pathname.startsWith('/cron/')

  // First-party analytics proxy (Umami: /lib/s/script.js + /lib/s/api/send).
  // This path is rewritten to cloud.umami.is in next.config.ts to bypass ad blockers.
  // It must NEVER be touched by language redirects — a 302 on the /lib/s/api/send
  // event beacon sends it to /<lang>/lib/s/api/send (404) and the event is lost.
  // This lives under /lib/ so it is not covered by the isApiRoute guard. Bail out early.
  if (url.pathname.startsWith('/lib/')) {
    return NextResponse.next()
  }

  // 10-language pilot pages (src/lib/pilot/config.ts) are static pages with their own locale folders. Without this
  // bail-out Accept-Language detection would redirect /tr/... to /de/tr/... (404) and send zh-TW visitors to /zh/.
  if (/^\/(tr|ru|id|hi|vi|zh-tw|nl|it|pl|th)(\/|$)/.test(url.pathname)) {
    return NextResponse.next()
  }

  // Affiliate country routing (/go/<offer>?lang=xx): the ?lang= there is an input of the route, not a page language. Without this
  // bail-out the ?lang redirect would turn /go/mac?lang=de into /de/go/mac (404) and Accept-Language detection would redirect it too.
  if (url.pathname.startsWith('/go/')) {
    return NextResponse.next()
  }

  // /impressum is single-canonical — a German-law legal notice with no per-locale
  // translation and no /<locale>/impressum route built. Crawlers and the language
  // switcher's URL pattern still generate /<locale>/impressum by analogy with every
  // other page, which 404s. Redirect to the one real page instead of letting it 404.
  const IMPRESSUM_LOCALE_RE = /^\/(de|fr|ja|zh|es|pt|ar|ko)\/impressum\/?$/
  if (IMPRESSUM_LOCALE_RE.test(url.pathname) && !isApiRoute && !isCronRoute) {
    const target = url.clone()
    target.pathname = '/impressum'
    return NextResponse.redirect(target, 301)
  }

  // Stacked-locale guard — /pt/zh/local-llms/x → 301 → /zh/local-llms/x
  // Happens when a bot or stale bookmark stacks two locale prefixes.
  // Derived from VALID_NON_EN_LANGS so the alternation never drifts.
  const _langAlt = VALID_NON_EN_LANGS.join('|')
  const _doubleLangRe = new RegExp(`^/(${_langAlt})/(${_langAlt})(/.*)?$`)
  const doubleLangMatch = url.pathname.match(_doubleLangRe)
  if (doubleLangMatch && !isApiRoute && !isCronRoute) {
    const innerLang = doubleLangMatch[2]
    const rest = doubleLangMatch[3] ?? ''
    const target = new URL(`/${innerLang}${rest}`, url.origin)
    target.search = url.search
    return NextResponse.redirect(target, 301)
  }

  // FIX 0: PE framework slugs → /frameworks/ canonical URL
  // These articles declare /frameworks/X as canonical but are also indexed via /prompt-engineering/X
  // causing "Duplicate without user-selected canonical" in GSC. Redirect to canonical.
  const PE_FRAMEWORK_REDIRECTS: Record<string, string> = {
    '/prompt-engineering/trace-framework': '/frameworks/trace',
    '/prompt-engineering/craft-framework': '/frameworks/craft',
    '/prompt-engineering/risen-framework': '/frameworks/risen',
    '/prompt-engineering/rtf-framework': '/frameworks/rtf',
    '/prompt-engineering/co-star-framework': '/frameworks/co-star',
  }
  const frameworkRedirect = PE_FRAMEWORK_REDIRECTS[url.pathname]
  if (frameworkRedirect && !isApiRoute && !isCronRoute) {
    const redirectUrl = url.clone()
    redirectUrl.pathname = frameworkRedirect
    console.log(`[Middleware] 301 redirect (PE framework→canonical): ${url.toString()} -> ${redirectUrl.toString()}`)
    return NextResponse.redirect(redirectUrl, 301)
  }

  // COST FIX: an already-locale-prefixed page (/de/…, /fr/…, etc.) with no ?lang
  // override needs none of the work below. Locale is resolved from the literal
  // /<locale>/ route segment, and nothing server-side reads x-selected-lang
  // (root layout deliberately avoids headers() — see the June caching outage
  // note). The only thing the terminal block does for these requests is attach a
  // pq_lang Set-Cookie, which marks the response uncacheable and turns every
  // force-static localized hub/article view into a fresh function invocation.
  // The impressum, stacked-locale, and framework redirects above still run first,
  // so malformed locale-prefixed paths are normalised before we bail here.
  // Returning an untouched response lets the Edge CDN serve the cached static
  // HTML (cache-control: public, x-vercel-cache: HIT).
  if (PATH_LOCALE_RE.test(url.pathname) && langParam === null && !isApiRoute && !isCronRoute) {
    return NextResponse.next()
  }

  // LANG PARAM REDIRECT: convert any ?lang=XX URL to the canonical subdirectory form.
  // ?lang=en or unrecognised lang → strip param, stay at current path.
  // ?lang=jp normalised to ja (country-code alias).
  // Returns 308 (permanent, method-preserving).
  if (langParam !== null && !isApiRoute && !isCronRoute) {
    const LANG_ALIASES: Record<string, string> = { jp: 'ja' }
    const resolvedLang = LANG_ALIASES[langParam] ?? langParam
    const pathHasLangPrefix = PATH_LOCALE_RE.test(url.pathname)

    // Build remaining query string without the lang param
    const newParams = new URLSearchParams(url.search)
    newParams.delete('lang')
    const remainingQuery = newParams.toString()
    const querySuffix = remainingQuery ? `?${remainingQuery}` : ''

    let target: string
    if (pathHasLangPrefix) {
      // Path already locale-prefixed (e.g., /de/about?lang=de) — drop stale param, trust the path
      target = url.pathname + querySuffix
    } else if (VALID_NON_EN_LANGS.includes(resolvedLang)) {
      // Valid non-EN lang, unlocalized path — add the lang prefix
      const cleanPathname = url.pathname === '/' ? '' : url.pathname
      target = `/${resolvedLang}${cleanPathname}${querySuffix}`
    } else {
      // EN or unrecognized lang — strip the param, keep the path
      target = url.pathname + querySuffix
    }

    console.log(`[Middleware] 308 redirect (?lang=${langParam}→canonical): ${url.toString()} -> ${target}`)
    return NextResponse.redirect(new URL(target, url.origin), 308)
  }

  // Auto-detect browser language on first visit (no cookie, no explicit lang selection).
  const pqLangCookie = request.cookies.get('pq_lang')?.value
  const pathLocaleEarly = url.pathname.match(PATH_LOCALE_RE)?.[1]
  // Also exclude any root-level file (*.txt, *.xml, *.json, *.html, etc.) so that
  // bot verification requests (Bing IndexNow key, BingSiteAuth.xml, robots.txt, etc.)
  // are never redirected by the Accept-Language auto-detect logic.
  const isStaticAsset = url.pathname.startsWith('/_next/') || url.pathname === '/favicon.ico' || /\.\w{1,10}$/.test(url.pathname)
  if (!pathLocaleEarly && !langParam && !pqLangCookie && !isApiRoute && !isCronRoute && !isStaticAsset) {
    const acceptLang = request.headers.get('accept-language') || ''
    const detected = detectLangFromHeader(acceptLang, VALID_NON_EN_LANGS)
    if (detected) {
      const redirectUrl = url.clone()
      redirectUrl.pathname = url.pathname === '/' ? `/${detected}` : `/${detected}${url.pathname}`
      redirectUrl.searchParams.delete('lang')
      const res = NextResponse.redirect(redirectUrl, 302)
      res.cookies.set('pq_lang', detected, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
      console.log(`[Middleware] 302 redirect (Accept-Language auto-detect ${detected}): ${url.toString()} -> ${redirectUrl.toString()}`)
      return res
    }
  }

  // COST FIX: everything that reaches here is an unprefixed (English) page with no
  // ?lang override. Nothing server-side reads x-selected-lang / x-pathname / pq_lang
  // (root layout deliberately avoids headers()), so the old terminal block only
  // attached a Set-Cookie to every cookieless request — which marks the response
  // uncacheable and turned /, /about, /directory, etc. into per-request function
  // invocations. pq_lang is now written only where it carries information: on the
  // Accept-Language redirect above and by LanguageSwitcher on an explicit switch.
  // "No cookie" already means "English / no preference", so nothing is lost.
  return NextResponse.next()
}

// Run middleware on page routes only. Exclude Next internals, the /lib analytics
// proxy, API/cron routes, and any static file (anything ending in an extension:
// robots.txt, sitemap.xml, version.json, OG images, …). None need locale
// handling, and all were paying an Edge Middleware invocation per request.
export const config = {
  matcher: ['/((?!api/|cron/|go/|_next/|lib/|\\.well-known/|.*\\.[a-zA-Z0-9]+$).*)'],
}
