import type { Metadata } from 'next'
import { ogLocale } from '@/lib/i18n/constants'
import { translations } from '@/translations'
import { PromptEngineeringHub } from '@/components/PromptEngineeringHub'
import { PeHubTemplate, usesPeHubTemplate } from '@/lib/prompt-engineering/hub-template'
import { buildPEHubData } from '@/lib/prompt-engineering/hub-data'
import { buildPeHubJsonLd } from '@/lib/prompt-engineering/hub-jsonld'
import { generateAlternates } from '@/lib/hreflang'

export async function generateMetadata(): Promise<Metadata> {
  const lang = 'zh'
  const t = translations[lang]

  return {
    title: t.promptEngineeringHubTitle,
    description: t.promptEngineeringHubDescription,
    alternates: generateAlternates('/prompt-engineering', lang, true, undefined, ['zh']),
    openGraph: {
      title: t.promptEngineeringHubTitle,
      description: t.promptEngineeringHubOgDescription ?? t.promptEngineeringHubDescription,
      images: [{ url: '/images/prompt-engineering-hub-overview-hero-zh.webp', width: 1200, height: 675, alt: t.promptEngineeringHubTitle }],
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

export default async function ZhPromptEngineeringPage() {
  const hubData = buildPEHubData('zh')

  const jsonLd = buildPeHubJsonLd('zh', hubData.titlesMap)

  if (usesPeHubTemplate('zh'))
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PeHubTemplate lang="zh" {...hubData} />
      </>
    )

  return <PromptEngineeringHub initialLang="zh" {...hubData} />
}
