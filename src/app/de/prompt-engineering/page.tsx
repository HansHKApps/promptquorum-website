import type { Metadata } from 'next'
import { translations } from '@/translations'
import { PromptEngineeringHub } from '@/components/PromptEngineeringHub'
import { PeHubTemplate, usesPeHubTemplate } from '@/lib/prompt-engineering/hub-template'
import { buildPEHubData } from '@/lib/prompt-engineering/hub-data'
import { buildPeHubJsonLd } from '@/lib/prompt-engineering/hub-jsonld'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, ogLocale } from '@/lib/i18n/constants'

export async function generateMetadata(): Promise<Metadata> {
  const lang = 'de'
  const t = translations[lang]

  return {
    title: t.promptEngineeringHubTitle,
    description: t.promptEngineeringHubDescription,
    alternates: generateAlternates('/prompt-engineering', lang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: {
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubOgDescription ?? t.promptEngineeringHubDescription,
      images: [{ url: '/images/prompt-engineering-hub-overview-hero-de.webp', width: 1200, height: 675, alt: t.promptEngineeringHubTitle }],
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
    },
    twitter: {
      card: 'summary_large_image',
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubTwitterDescription ?? t.promptEngineeringHubDescription,
    },
  }
}

export default async function DePromptEngineeringPage() {
  const hubData = buildPEHubData('de')

  const jsonLd = buildPeHubJsonLd('de', hubData.titlesMap)

  if (usesPeHubTemplate('de'))
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PeHubTemplate lang="de" {...hubData} />
      </>
    )

  return <PromptEngineeringHub initialLang="de" {...hubData} />
}
