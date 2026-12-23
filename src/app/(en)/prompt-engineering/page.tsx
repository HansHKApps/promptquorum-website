import type { Metadata } from 'next'
import { translations } from '@/translations'
import { PromptEngineeringHub } from '@/components/PromptEngineeringHub'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, ogLocale } from '@/lib/i18n/constants'
import { buildPEHubData } from '@/lib/prompt-engineering/hub-data'
import { PeHubTemplate, usesPeHubTemplate } from '@/lib/prompt-engineering/hub-template'
import { buildPeHubJsonLd } from '@/lib/prompt-engineering/hub-jsonld'
import type { Lang } from '@/lib/i18n/constants'
import type { Language } from '@/translations'
import { truncateTitle } from '@/lib/utils'

export const dynamic = 'force-static'
export const revalidate = false // content only changes on deploy; no timed regeneration

export async function generateMetadata(): Promise<Metadata> {
  const selectedLang = 'en'
  const t = translations[selectedLang as keyof typeof translations]

  return {
    title: truncateTitle(t.promptEngineeringHubTitle),
    description: t.promptEngineeringHubDescription,
    alternates: generateAlternates('/prompt-engineering', selectedLang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: {
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubOgDescription ?? t.promptEngineeringHubDescription,
      images: [{ url: '/images/prompt-engineering-hub-overview-hero-en.webp', width: 1200, height: 675, alt: t.promptEngineeringHubTitle }],
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(selectedLang),
    },
    twitter: {
      card: 'summary_large_image',
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubTwitterDescription ?? t.promptEngineeringHubDescription,
    },
  }
}

interface PageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function PromptEngineeringPage({ searchParams }: PageProps) {
  // Extract language from searchParams
  const sp = await searchParams
  const lang = (sp?.lang as string) || 'en'
  const validLangs = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
  const selectedLang = validLangs.includes(lang) ? lang : 'en'

  // Titles/levels/dates scoped to the resolved language (keeps full article content server-side)
  const hubData = buildPEHubData(selectedLang as Language)

  // WebPage, CollectionPage, BreadcrumbList, FAQPage (from the visible hub FAQ) and ItemList
  const jsonLdSchemas = buildPeHubJsonLd(selectedLang as Lang, hubData.titlesMap)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchemas),
        }}
      />
      {usesPeHubTemplate(selectedLang) ? (
        <PeHubTemplate lang={selectedLang as Lang} {...hubData} />
      ) : (
        <PromptEngineeringHub initialLang={selectedLang as Language} {...hubData} />
      )}
    </>
  )
}
