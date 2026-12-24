import type { Metadata } from 'next'
import { authorPerson, authorRef } from '@/lib/author'
import { Suspense } from 'react'
import '@/fonts/site-fonts.css'
import '@/app/globals.css'
import { getLangDir, toOutputLocale } from '@/lib/i18n/constants'
import type { Lang } from '@/lib/i18n/constants'

// Fonts are self-hosted (src/fonts/, public/fonts/): never use next/font/google here, it downloads
// from Google during every build and breaks builds on a slow connection.
// These are the three Latin/Arabic files that are preloaded on every page.
const PRELOAD_FONTS = [
  '/fonts/plus-jakarta-sans-fba5a26ea33df6a3.woff2',
  '/fonts/jetbrains-mono-051742360c26797e.woff2',
  '/fonts/noto-sans-arabic-3fd1b3eda9c5392f.woff2',
]

// Noto Sans KR (--font-korean) moved to src/app/ko/layout.tsx: the loader call
// (and the CSS payload it generates — hundreds of @font-face rules, since the
// Hangul glyph set is bundled regardless of subset) is scoped to the /ko route
// instead of shipping in the shared global CSS bundle for all 9 locales. See
// src/app/ko/layout.tsx for the stylesheet import and the `.font-korean-scope`
// wrapper, and globals.css for the matching selector.

import Script from 'next/script'
import { preload } from 'react-dom'
import { Providers } from '@/components/Providers'
import { HeaderClient } from '@/components/HeaderClient'
import { Footer } from '@/components/Footer'
import { AiDiscussBar } from '@/components/AiDiscussBar'
import { CookieBanner } from '@/components/CookieBanner'
import { PageTracker } from '@/components/PageTracker'
import { ClarityRouteTracker } from '@/components/ClarityRouteTracker'
import { OutboundUtmTagger } from '@/components/OutboundUtmTagger'
import { AdblockCheck } from '@/components/AdblockCheck'
import { PromoLanding } from '@/components/promo/PromoLanding'
import { OneSignalInit } from '@/components/OneSignalInit'
import { ClarityLoader } from '@/components/ClarityLoader'
import { AcademyRoot } from '@/components/academy/AcademyRoot'
import { academyEnabled } from '@/lib/academy/config'
import { ConsentEnforcer } from '@/components/ConsentEnforcer'
import { PushPromptBanner } from '@/components/PushPromptBanner'
import { McpFloatingCta } from '@/components/McpFloatingCta'
import { AskHansRoot } from '@/components/askhans/AskHansRoot'
import { TableOfContentsButton } from '@/components/TableOfContentsButton'
import { GooglePreferredSourcesCard } from '@/components/GooglePreferredSourcesCard'
import { ConsentedAnalytics } from '@/components/ConsentedAnalytics'

// Shared by every root layout: src/app/(en)/layout.tsx and src/app/<locale>/layout.tsx.
// Each language folder is its own root layout, so <html lang/dir> is correct in the server HTML.
export const siteMetadata: Metadata = {
  title: 'PromptQuorum — One Prompt. 25+ AI Models. Consensus Scoring.',
  description: 'Run one prompt across ChatGPT, Claude, Gemini and 25+ AI models simultaneously. Compare responses, detect hallucinations, and get a Quorum consensus verdict. Free beta.',
  metadataBase: new URL('https://www.promptquorum.com'),
  authors: [{ name: 'Hans Kuepper' }],
  // Site-wide default. Cluster pages override via generateMetadata in
  // src/lib/power-local-llm/page-helpers.tsx (robots: { index: false, follow: true }).
  // Next.js metadata API merges page-level over root-level, so the cluster gets
  // noindex at both build time and runtime without any headers()/middleware coupling.
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  alternates: {
    canonical: 'https://www.promptquorum.com',
    languages: {
      'en': 'https://www.promptquorum.com',
      'de': 'https://www.promptquorum.com/de',
      'fr': 'https://www.promptquorum.com/fr',
      'ja': 'https://www.promptquorum.com/ja',
      'zh': 'https://www.promptquorum.com/zh',
      'es': 'https://www.promptquorum.com/es',
      'pt-BR': 'https://www.promptquorum.com/pt',
      'ar': 'https://www.promptquorum.com/ar',
      'ko': 'https://www.promptquorum.com/ko',
      'x-default': 'https://www.promptquorum.com',
    }
  },
  openGraph: {
    type: 'website',
    url: 'https://www.promptquorum.com',
    siteName: 'PromptQuorum',
    locale: 'en_US',
    title: 'PromptQuorum — One Prompt. 25+ AI Models. Consensus Scoring.',
    description: 'Run one prompt across ChatGPT, Claude, Gemini and 25+ AI models simultaneously. Compare responses, detect hallucinations, and get a Quorum consensus verdict. Free beta.',
    images: [{
      url: 'https://www.promptquorum.com/og-image.png',
      width: 1200,
      height: 675,
      alt: 'PromptQuorum — One Prompt. 25+ AI Models. Consensus Scoring.',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@promptquorum',
    title: 'PromptQuorum — One Prompt. 25+ AI Models. Consensus Scoring.',
    description: 'Run one prompt across ChatGPT, Claude, Gemini and 25+ AI models simultaneously. Compare responses, detect hallucinations, and get a Quorum consensus verdict. Free beta.',
    images: ['https://www.promptquorum.com/og-image.png'],
  },
  verification: {
    google: '-TF7YM-JRUaO75a8gkWVYPmn8HPunHyRp3WCOV2Ad64',
    other: {
      'msvalidate.01': 'DA29ABBBBCA5FD1766E2DFDD056089FF',
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
}

// Server-side <html lang/dir>: one root layout per language folder (no headers(), stays static).
// Verify with scripts/check-lang-dir-all-locales.mjs.
export function SiteRootLayout({
  lang,
  children,
}: {
  lang: Lang
  children: React.ReactNode
}) {
  // React's preload() emits each hint once; a <link rel="preload"> in <head> ended up twice in the page.
  for (const href of PRELOAD_FONTS) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  return (
    <html lang={toOutputLocale(lang)} dir={getLangDir(lang)} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#6750A4" />

        {/* Resource hints — warm up connections to the only cross-origin hosts
            the page uses, so their (deferred/lazy) requests resolve faster.
            PageSpeed flagged "no origins were preconnected". */}
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://cdn.onesignal.com" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />

        {/* MCP discovery — Model Context Protocol manifest for AI agents */}
        <link rel="mcp" href="/mcp.json" type="application/json" />
        {/* AI crawler discovery hints */}
        <link rel="alternate" type="text/plain" href="/llms.txt" />
        {/* RSS feed auto-discovery */}
        <link rel="alternate" type="application/rss+xml" title="PromptQuorum Blog" href="/feed.xml" />

        {/* Structured Data — @graph combining Organization, WebSite, SoftwareApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.promptquorum.com/#organization",
                  "name": "PromptQuorum",
                  "url": "https://www.promptquorum.com",
                  "foundingDate": "2025",
                  "logo": {
                    "@type": "ImageObject",
                    "@id": "https://www.promptquorum.com/#logo",
                    "url": "https://www.promptquorum.com/logo.svg",
                    "contentUrl": "https://www.promptquorum.com/logo.svg",
                    "caption": "PromptQuorum"
                  },
                  "image": { "@id": "https://www.promptquorum.com/#logo" },
                  "description": "PromptQuorum is a multi-model AI dispatch and consensus tool. Write structured prompts with 9 frameworks, optimize with any LLM, dispatch simultaneously to 25+ AI providers, and run consensus analysis. Use your own API keys or a local LLM. Prompts sent to a cloud AI provider are processed by that provider.",
                  "founder": authorRef(),
                  "sameAs": [
                    "https://github.com/HansHKApps",
                    "https://x.com/HansKuepperAPPs",
                    "https://www.linkedin.com/company/promptquorum",
                    "https://www.youtube.com/channel/UC5PL_1lU5pdV1d1EC1XeLhA",
                    "https://substack.com/@promptquorum",
                    "https://www.wikidata.org/wiki/Q142143164"
                  ]
                },
                authorPerson(),
                {
                  "@type": "WebSite",
                  "@id": "https://www.promptquorum.com/#website",
                  "name": "PromptQuorum",
                  "url": "https://www.promptquorum.com",
                  "description": "Dispatch one prompt to ChatGPT, Claude, Gemini and 25+ AI models simultaneously. Write structured prompts with 9 frameworks, run consensus analysis, detect hallucinations. Works with your own API keys or local LLMs.",
                  "publisher": { "@id": "https://www.promptquorum.com/#organization" },
                  "inLanguage": ["en", "de", "fr", "ja", "zh", "es", "pt", "ar", "ko"],
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://www.promptquorum.com/?q={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://www.promptquorum.com/#software",
                  "name": "PromptQuorum",
                  "alternateName": "Prompt Quorum",
                  "description": "Prompt optimization and prompt management software. Send one structured prompt simultaneously to GPT-4o, Claude, Gemini, Mistral, Llama, DeepSeek and 25+ AI models. Compare parallel responses and run consensus analysis: hallucination detection, contradiction scoring, best-answer extraction. 9 prompt engineering frameworks. Supports local LLMs (Ollama, LM Studio) for offline inference on your own hardware. Free — bring your own API key, no account required.",
                  "url": "https://www.promptquorum.com",
                  "downloadUrl": "https://www.promptquorum.com/download",
                  "applicationCategory": "AIApplication",
                  "operatingSystem": "Web, macOS, Windows",
                  "softwareVersion": "1.0",
                  "screenshot": {
                    "@type": "ImageObject",
                    "url": "https://www.promptquorum.com/og-image.png",
                    "width": 1200,
                    "height": 675
                  },
                  "featureList": [
                    "Simultaneous dispatch to 25+ AI models (GPT-4o, Claude, Gemini, Grok, Mistral, Llama, DeepSeek, and more)",
                    "Multi-model consensus scoring across all parallel responses",
                    "Hallucination detection by comparing claims across 5+ independent model responses",
                    "Contradiction detection and confidence scoring",
                    "9 prompt engineering frameworks: CO-STAR, CRAFT, RISEN, APE, SPECS, TRACE, RTF, Google Prompt, Single Prompt Line",
                    "AI-powered iterative prompt optimization with 8 one-click refinements and full version history",
                    "13 Quorum analysis types: Consensus Summary, Best Answer Selection, Atomic Facts Extraction, Overlap Mapping, and more",
                    "Local AI & LLM support — fully offline with Ollama, LM Studio, Jan AI, GPT4All",
                    "BYOM: API keys stored only in browser localStorage, never transmitted to PromptQuorum servers",
                    "Framework Wizard for automatic framework recommendation",
                    "Teaching Mode: explains every optimization change and which principles were applied",
                    "Export results in 6 formats: TXT, MD, JSON, CSV, HTML, PDF"
                  ],
                  "author": { "@id": "https://www.promptquorum.com/#organization" },
                  "creator": { "@id": "https://www.promptquorum.com/#organization" },
                  "publisher": { "@id": "https://www.promptquorum.com/#organization" },
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD",
                    "availability": "https://schema.org/PreOrder",
                    "description": "Free. Bring your own API key (BYOM) or connect a local LLM. No account required. Beta launch July 2026.",
                    "seller": { "@id": "https://www.promptquorum.com/#organization" }
                  }
                }
              ]
            })
          }}
        />

      </head>
      <body>
        <Providers>
          <div className="scroll-progress-bar" aria-hidden="true" />
          <HeaderClient />
          <PageTracker />
          <ClarityRouteTracker />
          <OutboundUtmTagger />
          <AdblockCheck />
          <PromoLanding />
          <OneSignalInit />
          <main id="main">{children}</main>
          <AiDiscussBar />
          <Suspense><Footer /></Suspense>
          <CookieBanner />
          <PushPromptBanner />
          <McpFloatingCta />
          {process.env.NEXT_PUBLIC_ASK_HANS_ENABLED === 'true' && <AskHansRoot />}
          {academyEnabled() && <AcademyRoot />}
          <TableOfContentsButton />
          <GooglePreferredSourcesCard />

          {/* Umami: cookieless and anonymous, proxied same-origin via /lib/s, so it is
              listed under "Necessary" in the cookie dialog and the privacy policy.
              Microsoft Clarity is injected by ClarityLoader only after the visitor allows
              "Analytics" (cookieless) or "Session recordings" (full mode). Nothing loads
              before consent (QA audit F2, owner decision 2026-11-19).
              GA4 removed. ConsentedAnalytics is a no-op stub kept for reversibility. */}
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
          <ConsentedAnalytics />
        </Providers>
      </body>
    </html>
  )
}
