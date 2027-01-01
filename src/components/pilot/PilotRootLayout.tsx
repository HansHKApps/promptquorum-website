import type { Metadata } from 'next'
import Script from 'next/script'
import '@/fonts/site-fonts.css'
import '@/app/globals.css'
import { Logo } from '@/components/Logo'
import { CookieBanner } from '@/components/CookieBanner'
import { ClarityLoader } from '@/components/ClarityLoader'
import { ConsentEnforcer } from '@/components/ConsentEnforcer'
import { OutboundUtmTagger } from '@/components/OutboundUtmTagger'
import { CookieSettingsButton } from './CookieSettingsButton'
import { PilotLanguageSwitcher } from './PilotLanguageSwitcher'
import { PILOT_LANGS, type PilotLang } from '@/lib/pilot/config'
import { PILOT_COOKIE_COPY, PILOT_LABELS } from '@/lib/pilot/labels'

export const pilotRootMetadata: Metadata = {
  metadataBase: new URL('https://www.promptquorum.com'),
  authors: [{ name: 'Hans Kuepper' }],
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], apple: { url: '/apple-touch-icon.png', sizes: '180x180' } },
}

// Slim frame for pilot pages only: logo, language switcher, article, legal links. No navigation, search, related
// rails, promo slots, floating buttons or newsletter blocks. No headers()/cookies(): the pages stay static.
export function PilotRootLayout({ lang, children }: { lang: PilotLang; children: React.ReactNode }) {
  const t = PILOT_LABELS[lang]
  return (
    <html lang={PILOT_LANGS[lang].htmlLang} dir="ltr" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#6750A4" />
      </head>
      <body>
        <header className="border-b border-gray-200 bg-white">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
            <a href="/" className="flex items-center gap-2 font-semibold text-text-primary">
              <Logo size={28} />
              <span>PromptQuorum</span>
            </a>
            <PilotLanguageSwitcher lang={lang} label={t.languages} />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="border-t border-gray-200 bg-white px-4 sm:px-6 py-8 text-center text-xs text-text-muted space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="/privacy" hrefLang="en" className="hover:text-primary">{t.privacy}</a>
            <a href="/terms" hrefLang="en" className="hover:text-primary">{t.terms}</a>
            <a href="/impressum" className="hover:text-primary">{t.impressum}</a>
            <CookieSettingsButton label={t.cookieSettings} />
          </div>
          <div>© 2026 PromptQuorum. {t.rights}</div>
        </footer>
        <CookieBanner copy={PILOT_COOKIE_COPY[lang]} />
        <OutboundUtmTagger />
        <Script
          id="umami-script"
          strategy="afterInteractive"
          src="/lib/s/script.js"
          data-website-id="1a0d1160-11ea-4882-a110-90fd9e5ebb75"
          data-host-url="/lib/s"
          data-domains="www.promptquorum.com,promptquorum.com"
        />
        <ClarityLoader />
        <ConsentEnforcer />
      </body>
    </html>
  )
}
