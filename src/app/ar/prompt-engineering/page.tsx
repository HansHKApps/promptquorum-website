import type { Metadata } from 'next'
import { translations } from '@/translations'
import { PromptEngineeringHub } from '@/components/PromptEngineeringHub'
import { PeHubTemplate, usesPeHubTemplate } from '@/lib/prompt-engineering/hub-template'
import { buildPEHubData } from '@/lib/prompt-engineering/hub-data'
import { buildPeHubJsonLd } from '@/lib/prompt-engineering/hub-jsonld'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, ogLocale } from '@/lib/i18n/constants'

export async function generateMetadata(): Promise<Metadata> {
  const lang = 'ar'
  const t = translations[lang]

  return {
    title: t.promptEngineeringHubTitle,
    description: t.promptEngineeringHubDescription,
    alternates: generateAlternates('/prompt-engineering', lang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: {
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubOgDescription ?? t.promptEngineeringHubDescription,
      images: [{ url: '/og-image.png', alt: 'PromptQuorum' }],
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

export default async function EsPromptEngineeringPage() {
  const hubData = buildPEHubData('ar')

  const jsonLd = buildPeHubJsonLd('ar', hubData.titlesMap)

  if (usesPeHubTemplate('ar'))
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PeHubTemplate lang="ar" {...hubData} />
      </>
    )

  return <PromptEngineeringHub initialLang="ar" {...hubData} />
}
