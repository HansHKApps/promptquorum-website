import type { Metadata } from 'next'
import { generateAlternates } from '@/lib/hreflang'
import { PILOT_LANGS, pilotUrl, type PilotLang } from './config'
import { loadPilotDoc } from './load'

export function pilotMetadata(lang: PilotLang, path: string): Metadata {
  const { meta } = loadPilotDoc(lang, path)
  const url = pilotUrl(lang, path)
  const title = meta.seoTitle || meta.title
  // The English share image: Satori renders Devanagari conjuncts and Thai tone marks wrongly.
  const image = `https://www.promptquorum.com/api/og/${path.split('/')[2]}?lang=en`
  return {
    title: title.length <= 45 ? `${title} | PromptQuorum` : title,
    description: meta.metaDescription,
    // generateAlternates(path) carries the core languages plus the pilot entries; canonical is this pilot URL.
    alternates: { canonical: url, languages: generateAlternates(path).languages },
    openGraph: {
      title, description: meta.metaDescription, url, type: 'article', siteName: 'PromptQuorum',
      locale: PILOT_LANGS[lang].ogLocale,
      images: [{ url: image, width: 1200, height: 675, alt: meta.title }],
      publishedTime: meta.publishDate, modifiedTime: meta.dateModified,
    },
    twitter: { card: 'summary_large_image', site: '@promptquorum', title, description: meta.metaDescription, images: [image] },
  }
}
