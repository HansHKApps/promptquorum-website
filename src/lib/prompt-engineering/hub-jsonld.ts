// JSON-LD for the /prompt-engineering hub, one builder for all 9 locale routes.
// FAQPage is built from HUB_FAQ_DATA, the same list the hub renders, so the schema never lists a question the
// page does not show. Counts are computed from themes.ts instead of being hard-coded.
import { translations } from '@/translations'
import { toOutputLocale, type Lang } from '@/lib/i18n/constants'
import { HUB_TEMPLATE_COPY as LOCAL_LLMS_HUB_COPY } from '@/lib/local-llms/hub-template-copy'
import { HUB_FAQ_DATA } from './hub-content'
import { PE_HUB_TEMPLATE_COPY } from './hub-template-copy'
import { themes } from './themes'

const SITE = 'https://www.promptquorum.com'

function hubSlugs(): string[] {
  const all = themes.flatMap((theme) => theme.articleKeys ?? theme.subSections?.flatMap((sub) => sub.articleKeys) ?? [])
  return [...new Set(all)]
}

export function buildPeHubJsonLd(lang: Lang, titlesMap: Record<string, string>): Record<string, unknown>[] {
  const t = translations[lang] ?? translations.en
  const prefix = lang === 'en' ? '' : `/${lang}`
  const url = `${SITE}${prefix}/prompt-engineering`
  const inLanguage = toOutputLocale(lang)
  const name = t.promptEngineeringHubTitle
  const description = t.promptEngineeringHubDescription
  const slugs = hubSlugs()
  const faqs = HUB_FAQ_DATA[lang] ?? HUB_FAQ_DATA.en
  const pill = PE_HUB_TEMPLATE_COPY[lang]?.pill ?? PE_HUB_TEMPLATE_COPY.en?.pill ?? 'Prompt Engineering'
  const home = LOCAL_LLMS_HUB_COPY[lang]?.home ?? LOCAL_LLMS_HUB_COPY.en?.home ?? 'Home'

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name,
      url,
      inLanguage,
      description,
      isPartOf: { '@type': 'WebSite', url: SITE },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.hub-hero-desc'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name,
      url,
      inLanguage,
      description,
      numberOfItems: slugs.length,
      isPartOf: { '@type': 'WebSite', url: SITE },
      about: { '@type': 'Thing', name: 'Prompt Engineering' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      inLanguage,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: home, item: `${SITE}${prefix}` },
        { '@type': 'ListItem', position: 2, name: pill, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name,
      inLanguage,
      numberOfItems: slugs.length,
      itemListElement: slugs.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${url}/${slug}`,
        name: titlesMap[slug] ?? slug,
      })),
    },
  ]
}
