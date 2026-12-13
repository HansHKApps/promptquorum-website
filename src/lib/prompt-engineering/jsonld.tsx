import { slugifyTermId } from '@/lib/sectionAnchor'
import { peContent, type PEArticle } from '@/lib/prompt-engineering/content'
import { authorPerson, normalizeAuthor } from '@/lib/author'
import { LEARNING_PATHS, TRENDING_TERMS_2026 } from '@/lib/prompt-engineering/learningPaths'
import { toOutputLocale } from '@/lib/i18n/constants'
import { getPEGeoEntities, type Language } from '@/lib/geo-schema'
import { buildImageObject } from '@/lib/imageObjectSchema'

// Validate and fix itemListSchema to ensure all ListItems have a 'name' property
function ensureItemListSchemaValid(schema: any): any {
  if (!schema || schema['@type'] !== 'ItemList' || !Array.isArray(schema.itemListElement)) {
    return schema
  }
  const fixed = { ...schema }
  fixed.itemListElement = schema.itemListElement.map((item: any) => {
    if (!item.name && item.item?.name) {
      return { ...item, name: item.item.name }
    }
    return item
  })
  return fixed
}

type PELang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

const BREADCRUMB_LABELS: Record<string, { home: string; hub: string }> = {
  en: { home: 'Home', hub: 'Prompt Engineering' },
  de: { home: 'Startseite', hub: 'Prompt Engineering' },
  fr: { home: 'Accueil', hub: 'Prompt Engineering' },
  ja: { home: 'ホーム', hub: 'プロンプトエンジニアリング' },
  zh: { home: '主页', hub: '提示词工程' },
  pt: { home: 'Início', hub: 'Prompt Engineering' },
  es: { home: 'Inicio', hub: 'Prompt Engineering' },
  ar: { home: 'الرئيسية', hub: 'Prompt Engineering' },
  ko: { home: '홈', hub: 'Prompt Engineering' },
}

/**
 * Builds every JSON-LD schema block for a prompt-engineering article, for any locale.
 * Shared by EN and all 8 non-EN locale routes so they stay in sync — this replaced
 * a state where only the EN route emitted schema and every locale copy emitted none.
 */
export function buildPEArticleSchemas(slug: string, key: string, lang: PELang) {
  const article = (peContent[key][lang] || peContent[key]['en'])!
  const peEnArticle = peContent[key]['en']
  const canonicalPath = `/prompt-engineering/${slug}`
  const langPrefix = lang === 'en' ? '' : `/${lang}`
  const canonicalUrl = `https://www.promptquorum.com${langPrefix}${canonicalPath}`

  const glossaryKeywords = slug === 'prompt-engineering-glossary'
    ? Object.values(article.sections).flatMap((section) => {
        if (!section.rows) return []
        return section.rows.map((row) => row[section.columns?.[0] ?? 'Term'] || row['Term'] || '')
      }).filter(Boolean)
    : []

  const peEdLevel = (article as PEArticle & { educationalLevel?: string }).educationalLevel
    ?? (peEnArticle as PEArticle & { educationalLevel?: string })?.educationalLevel
  const peLevelMap: Record<string, string> = { Beginner: 'Beginner', Intermediate: 'Intermediate', Advanced: 'Expert', Technical: 'Expert' }
  const peProficiencyLevel = peEdLevel ? (peLevelMap[peEdLevel] ?? peEdLevel) : undefined
  const peAboutTopics = ((article as any).aboutTopics ?? (peEnArticle as any)?.aboutTopics) as string[] | undefined
  // Locale-own field only — never fall back to peEnArticle.howToName. Falling back
  // cross-locale would emit the EN string as the HowTo schema `name` on a non-EN
  // page (a Zero-English-Rule violation in the schema layer). howToSectionData.title
  // and article.title below are the locale's own already-translated fields, so the
  // full fallback chain never surfaces English on a non-English page.
  const peHowToName = (article as any).howToName as string | undefined

  const articleSchemaBase: any = article.schema || {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.intro,
    datePublished: article.publishDate || '2026-03-01',
    dateModified: (article as any).dateModified ?? ((article as any).lastFactChecked as string | undefined)?.substring(0, 10) ?? article.publishDate,
    inLanguage: toOutputLocale(lang),
    url: canonicalUrl,
    ...(peProficiencyLevel && { proficiencyLevel: peProficiencyLevel }),
    ...(peAboutTopics?.length && { about: peAboutTopics.map((t: string) => ({ '@type': 'Thing', name: t })) }),
    author: authorPerson(),
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
      logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
    },
    ...(glossaryKeywords.length > 0 && { keywords: glossaryKeywords }),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
    isPartOf: {
      '@type': 'WebPage',
      name: 'Prompt Engineering Guide',
      url: `https://www.promptquorum.com${langPrefix}/prompt-engineering`,
    },
    ...(slug === 'prompt-engineering-glossary' && {
      hasPart: [
        { '@type': 'WebPageElement', name: 'Core Prompting Concepts', cssSelector: '#core-prompting' },
        { '@type': 'WebPageElement', name: 'Agents & Orchestration', cssSelector: '#agents-orchestration' },
        { '@type': 'WebPageElement', name: 'Safety & Alignment', cssSelector: '#safety-alignment' },
        { '@type': 'WebPageElement', name: 'Evals & Testing', cssSelector: '#evals-testing' },
        { '@type': 'WebPageElement', name: 'Advanced Techniques', cssSelector: '#advanced-techniques' },
        { '@type': 'WebPageElement', name: 'Metrics & Production', cssSelector: '#metrics-production' },
      ],
    }),
  }
  const articleSchema: any = normalizeAuthor(articleSchemaBase)

  if (!articleSchema.inLanguage) {
    articleSchema.inLanguage = toOutputLocale(lang)
  }

  const geoAbout = getPEGeoEntities(article.theme ?? '', lang as Language)
  if (geoAbout.length > 0) {
    articleSchema.about = [...(Array.isArray(articleSchema.about) ? articleSchema.about : []), ...geoAbout]
  }

  const sectionImageObjects = Object.values(article.sections)
    .filter((s): s is typeof s & { image: string } => !!(s as any).image)
    .map(s => buildImageObject((s as any).image, { caption: (s as any).imageCaption }))

  if (sectionImageObjects.length > 0 && !articleSchema.image) {
    articleSchema.image = sectionImageObjects[0].url
  }

  const bcLabel = BREADCRUMB_LABELS[lang] ?? BREADCRUMB_LABELS.en
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: toOutputLocale(lang),
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: bcLabel.home, item: 'https://www.promptquorum.com' },
      { '@type': 'ListItem', position: 2, name: bcLabel.hub, item: `https://www.promptquorum.com${langPrefix}/prompt-engineering` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  }

  const definedTermSetSchema = slug === 'prompt-engineering-glossary' ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTermSet',
        '@id': `${canonicalUrl}#termset`,
        name: article.title,
        description: article.intro,
        url: canonicalUrl,
        inLanguage: toOutputLocale(lang),
        datePublished: article.publishDate,
        dateModified: (article as any).dateModified ?? article.publishDate,
        author: authorPerson(),
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        definedTerm: [
          ...Object.values(article.sections).flatMap((section) => {
            if (!section.rows) return []
            const [nameCol = 'Term', defCol = 'What it means'] = section.columns ?? []
            return section.rows.map((row) => {
              return {
                '@type': 'DefinedTerm',
                name: row[nameCol] || row['Term'] || '',
                description: (row[defCol] || row['What it means'] || '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
                url: `${canonicalUrl}#${slugifyTermId(row['termEn'] || row[nameCol] || row['Term'] || '')}`,
                inDefinedTermSet: { '@id': `${canonicalUrl}#termset` },
              }
            })
          }),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: bcLabel.home, item: 'https://www.promptquorum.com' },
          { '@type': 'ListItem', position: 2, name: bcLabel.hub, item: `https://www.promptquorum.com${langPrefix}/prompt-engineering` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
    ],
  } : null

  const learningPathsSchema = slug === 'prompt-engineering-glossary'
    ? LEARNING_PATHS.map((path, i) => ({
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        '@id': `${canonicalUrl}#learning-path-${path.id}`,
        name: path.title,
        description: path.description,
        url: `${canonicalUrl}#learning-paths`,
        educationalLevel: path.level,
        learningResourceType: 'LearningPath',
        position: i + 1,
        hasPart: path.terms.map(term => ({
          '@type': 'DefinedTerm',
          name: term,
          url: `${canonicalUrl}#term-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
          inDefinedTermSet: canonicalUrl,
        })),
      }))
    : null

  const trendingSchema = slug === 'prompt-engineering-glossary'
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Most Important Prompt Engineering Terms in 2026',
        description: 'Top 10 prompt engineering terms ranked by industry adoption in 2026',
        url: `${canonicalUrl}#trending-2026`,
        numberOfItems: TRENDING_TERMS_2026.length,
        itemListElement: TRENDING_TERMS_2026.map(({ rank, term, reason }) => ({
          '@type': 'ListItem',
          position: rank,
          name: term,
          item: {
            '@type': 'DefinedTerm',
            name: term,
            description: reason,
            url: `${canonicalUrl}#term-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
            inDefinedTermSet: canonicalUrl,
          },
        })),
      }
    : null

  const faqSectionData = !article.faqSchema && Object.values(article.sections).find((s) => s.faqs && s.faqs.length > 0)
  const faqSchema = faqSectionData
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqSectionData.faqs!.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null

  const howToSectionData = article.sections['howToStart']
  const howToSchema = article.howToSchema
    ? null
    : howToSectionData?.numberedItems
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: peHowToName ?? howToSectionData.title ?? article.title,
          description: article.intro,
          step: howToSectionData.numberedItems.map((step, i) => {
            const stepStr = typeof step === 'string' ? step : step.title
            const cleanText = stepStr.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1').replace(/\[([^\]]+)\]/g, '$1').trim()
            const colonIdx = cleanText.indexOf(':')
            const stepName = colonIdx > 0 && colonIdx < 80 ? cleanText.slice(0, colonIdx).trim() : undefined
            return {
              '@type': 'HowToStep',
              position: i + 1,
              ...(stepName && { name: stepName }),
              text: cleanText,
            }
          }),
        }
      : null

  const educationalLevel = peEdLevel
  // Locale-own field only — never fall back to peEnArticle.audience. That would
  // emit the EN string as LearningResource.audience.audienceType on a non-EN
  // page. There's no section-level translated equivalent to fall back to here
  // (unlike howToName), so if the locale doesn't have its own audience, the
  // `audience &&` guard below omits the property entirely rather than emit English.
  const audience = (article as PEArticle & { audience?: string }).audience

  const learningResourceSchema = educationalLevel ? {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: article.title,
    description: article.intro,
    url: canonicalUrl,
    inLanguage: toOutputLocale(lang),
    educationalLevel,
    ...(audience && { audience: { '@type': 'Audience', audienceType: audience } }),
    learningResourceType: 'Article',
    ...(Array.isArray((article.schema as any)?.teaches) && { teaches: (article.schema as any).teaches }),
    ...(Array.isArray((article.schema as any)?.assesses) && { assesses: (article.schema as any).assesses }),
    datePublished: article.publishDate,
    author: authorPerson(),
    publisher: {
      '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com',
      logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
    },
  } : null

  // Locale-own field only — never fall back to peEnArticle.primaryTerm. That would
  // emit the EN string as DefinedTerm.name on a non-EN page. No section-level
  // translated equivalent exists here either; the `primaryTerm ?` ternary below
  // omits the whole definedTermSchema node rather than emit English.
  const primaryTerm = (article as PEArticle & { primaryTerm?: string }).primaryTerm

  const definedTermSchema = primaryTerm ? {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: primaryTerm,
    description: article.intro,
    url: canonicalUrl,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: 'PromptQuorum Prompt Engineering Glossary',
      url: 'https://www.promptquorum.com/prompt-engineering/prompt-engineering-glossary',
    },
  } : null

  const presentationSchema = article.gammaEmbedUrl ? {
    '@context': 'https://schema.org',
    '@type': 'PresentationDigitalDocument',
    name: article.title,
    description: article.intro,
    url: canonicalUrl,
    author: { '@type': 'Organization', name: 'PromptQuorum' },
    inLanguage: toOutputLocale(lang),
    encodingFormat: 'text/html',
    isPartOf: { '@type': 'WebPage', url: canonicalUrl },
  } : null

  return {
    article,
    articleSchema,
    breadcrumbSchema,
    presentationSchema,
    definedTermSetSchema,
    learningPathsSchema,
    trendingSchema,
    faqSchema,
    howToSchema,
    learningResourceSchema,
    definedTermSchema,
    sectionImageObjects,
    ensureItemListSchemaValid,
  }
}

/** Renders all <script type="application/ld+json"> tags for a prompt-engineering article, any locale. */
export function PEArticleJsonLd({ slug, articleKey, lang }: { slug: string; articleKey: string; lang: PELang }) {
  const {
    article, articleSchema, breadcrumbSchema, presentationSchema, definedTermSetSchema,
    learningPathsSchema, trendingSchema, faqSchema, howToSchema, learningResourceSchema,
    definedTermSchema, sectionImageObjects, ensureItemListSchemaValid: fixItemList,
  } = buildPEArticleSchemas(slug, articleKey, lang)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {presentationSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(presentationSchema) }} />}
      {definedTermSetSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }} />}
      {learningPathsSchema?.map((s, i) => <script key={`lp-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      {trendingSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trendingSchema) }} />}
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}
      {article.supplementalSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.supplementalSchema) }} />}
      {!faqSchema && article.faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.faqSchema) }} />}
      {article.tableSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.tableSchema) }} />}
      {article.recipesHowToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.recipesHowToSchema) }} />}
      {article.softwareSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.softwareSchema) }} />}
      {article.howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article.howToSchema) }} />}
      {article.itemListSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fixItemList(article.itemListSchema)) }} />}
      {learningResourceSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }} />}
      {definedTermSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }} />}
      {sectionImageObjects.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': sectionImageObjects }) }} />
      )}
    </>
  )
}
