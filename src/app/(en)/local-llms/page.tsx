import type { Metadata } from 'next'
import { translations } from '@/translations'
import { LocalLLMsHub } from '@/components/LocalLLMsHub'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, type Lang, ogLocale } from '@/lib/i18n/constants'
import { truncateTitle } from '@/lib/utils'
import { generateLocalLlmsJsonLd } from '@/lib/local-llms/schema'
import { buildLLMHubData } from '@/lib/local-llms/hub-data'
import { LocalLlmsHubTemplate, usesLocalLlmsHubTemplate } from '@/lib/local-llms/hub-template'

export const dynamic = 'force-static'
export const revalidate = false // content only changes on deploy; no timed regeneration

export async function generateMetadata(): Promise<Metadata> {
  const selectedLang = 'en'
  const t = translations[selectedLang as keyof typeof translations]

  return {
    title: truncateTitle(t.localLlmsHubTitle),
    description: t.localLlmsHubDescription,
    alternates: generateAlternates('/local-llms', selectedLang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: {
      title: t.localLlmsHubTitle,
      description: t.localLlmsHubDescription,
      images: [{ url: '/images/local-llms-hub-overview-hero-en.webp', width: 1200, height: 675, alt: t.localLlmsHubTitle }],
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(selectedLang),
    },
    twitter: {
      card: 'summary_large_image',
      title: t.localLlmsHubTitle,
      description: selectedLang === 'en'
        ? 'Run local LLMs with Ollama or LM Studio: no per-token API fees, and your prompts are processed on your own machine. Model tier list by VRAM, 4GB to 48GB.'
        : t.localLlmsHubDescription,
    },
  }
}

interface PageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function LocalLLMsPage({ searchParams }: PageProps) {
  const sp = await searchParams
  const lang = (sp?.lang as string) || 'en'
  const validLangs = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
  const selectedLang = validLangs.includes(lang) ? lang : 'en'

  const langPrefix = selectedLang === 'en' ? '' : `/${selectedLang}`
  const canonicalUrl = `https://www.promptquorum.com${langPrefix}/local-llms`
  const jsonLd = generateLocalLlmsJsonLd(selectedLang as any, canonicalUrl, langPrefix)
  const hubData = await buildLLMHubData(selectedLang as any)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {usesLocalLlmsHubTemplate(selectedLang) ? (
        <LocalLlmsHubTemplate lang={selectedLang as Lang} {...hubData} />
      ) : (
        <LocalLLMsHub initialLang={selectedLang as any} {...hubData} />
      )}
    </>
  )
}
