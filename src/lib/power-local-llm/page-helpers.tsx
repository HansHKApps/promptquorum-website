// Shared server-side rendering helpers for the Power Local LLM cluster.
// Both the EN and locale-prefixed app routes (/de/, /fr/, /ja/, /zh/) call into here so
// the metadata + JSON-LD + page JSX logic lives in exactly one place.

import { FeedbackSection } from '@/components/app-feedback/FeedbackSection'
import { ListReports } from '@/components/app-feedback/ListReports'
import { getInboundLinks } from './inbound-links'
import { TopLinksProvider } from '@/components/TopLinks'
import { getTopLinks } from '@/lib/top-links'
import { buildVideoObjects } from '@/lib/videos/registry'
import { localeVideos, localeVideoObjects } from '@/lib/videos/locale-videos'
import { DIRECTORY_VIDEOS, videoObjects } from '@/data/site-videos'
import { CATEGORY_COMPARE_ARTICLE } from '@/lib/power-local-llm/apps/compare-schema'
import { authorPerson, normalizeAuthor } from '@/lib/author'
import type { CategoryGroupKey } from '@/lib/power-local-llm/apps/categories'
import { buildArticleCompareData, buildCategoryCompareData, buildListRoundupData, buildPlatformRoundupData, getCategoryLinksForReview } from '@/lib/power-local-llm/compare-data'
import { reviewPageProps } from '@/lib/power-local-llm/review-page-props'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { AppLink as Link } from '@/components/AppLink'
import { truncateTitle } from '@/lib/utils'
import { PowerLocalLLMPostClient } from '@/components/PowerLocalLLMPostClient'
import { loadPowerArticle } from './load-article'
import { loadPowerIndex, type PowerIndex } from './load-index'
import { POWER_LLM_SLUG_TO_KEY } from './slugs'
import { powerLLMAlternates, powerLLMHubPath, powerLLMArticlePath } from './metadata-helpers'
import { POWER_LLM_BRIEFS, type ArticleBrief } from './briefs'
import { isPowerLLMArticlePublished, isPowerLLMHubPublished } from './published'
import { isNewArticle, isUpdatedArticle } from '@/lib/article-freshness'
import { formatDisplayMonthYear } from '@/lib/formatDisplayDate'
import { PowerLocalLlmHubTemplate, usesPowerLocalLlmHubTemplate } from './hub-template'

const NEW_LABEL: Record<string, string> = { en: 'NEW', de: 'NEU', fr: 'NOUVEAU', ja: '新着', zh: '新', es: 'NUEVO', pt: 'NOVO', ar: 'جديد', ko: '새글' }
const UPDATED_LABEL: Record<string, string> = { en: 'UPDATED', de: 'AKTUALISIERT', fr: 'MIS À JOUR', ja: '更新', zh: '已更新', es: 'ACTUALIZADO', pt: 'ATUALIZADO', ar: 'محدث', ko: '업데이트' }
import { getPowerLLMGeoEntities } from '@/lib/geo-schema'
import { toOutputLocale, ogLocale } from '@/lib/i18n/constants'
import { narrowArticleData } from '@/lib/narrowArticleData'
import { DirectoryClient } from '@/components/local-ai-directory/DirectoryClient'
import { AllToolsIndex } from '@/components/local-ai-directory/AllToolsIndex'
import { resolveAll } from '@/components/local-ai-directory/directory-i18n'
import { localAiApps } from './apps-barrel'
import { TOTAL_CATEGORY_GROUP_COUNT } from './apps/categories'
import { buildLocalAiAppsItemListSchema } from './apps-schema'
import { isFounderStarActive, getFounderReviewDates } from '@/components/local-ai-directory/founderStar'

const SCHEMA_OS: Record<string, string> = { mac: 'macOS', win: 'Windows', linux: 'Linux', ios: 'iOS', android: 'Android', web: 'Web' }
const SPDX_LICENSES = new Set(['MIT', 'Apache-2.0', 'GPL-3.0', 'AGPL-3.0', 'BSD-3-Clause', 'MPL-2.0'])

/** SoftwareApplication node for the app a review article is about; every field comes from the ToolRecord, none invented. */
function buildReviewedAppSchema(app: (typeof localAiApps)[number], canonicalUrl: string, lang: Parameters<typeof toOutputLocale>[0]) {
  const sameAs = Object.values(app.storeLinks ?? {}).filter(Boolean)
  const officialUrl = app.storeLinks?.web ?? (app.url ? `https://${app.url}` : undefined)
  const mobileOnly = !!app.platforms?.length && app.platforms.every((p) => p === 'ios' || p === 'ipados' || p === 'watchos' || p === 'android')
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}#app`,
    name: app.name,
    inLanguage: toOutputLocale(lang),
    applicationCategory: mobileOnly ? 'MobileApplication' : 'UtilitiesApplication',
    ...(app.platforms?.length && { operatingSystem: app.platforms.map((p) => SCHEMA_OS[p]).join(', ') }),
    ...(app.pqReview?.version && { softwareVersion: app.pqReview.version }),
    ...(SPDX_LICENSES.has(app.license) && { license: `https://spdx.org/licenses/${app.license}.html` }),
    ...(app.price === 'free' && { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }),
    ...(officialUrl && { url: officialUrl }),
    ...(app.lastUpstreamUpdate && { dateModified: app.lastUpstreamUpdate }),
    ...(sameAs.length && { sameAs }),
  }
}

const BASE = 'https://www.promptquorum.com'

// Slug of the interactive Local AI App Directory (Phase 3 of
// /Users/hanskuepper/.claude/plans/see-the-directory-page-virtual-cocke.md,
// Decision 1: "replace in place"). Every special case below is guarded by
// this constant so no other power-local-llm article's rendering or JSON-LD
// changes.
const LOCAL_AI_DIRECTORY_SLUG = 'local-llm-software-directory'

// The 13 tool-listing sections in local-llm-software-directory-2026.ts whose
// table rendering is swapped for the interactive DirectoryClient hub. Every
// other section key in that article (tldr/key-takeaways, stacks, howCurrent,
// sources, faq, relatedReading) keeps rendering through the normal
// PowerLocalLLMPostClient/SectionBlock path.
const LOCAL_AI_DIRECTORY_TOOL_SECTION_KEYS = [
  'runtimes',
  'desktopApps',
  'webUis',
  'ideEditors',
  'terminalTools',
  'ragSystems',
  'agentFrameworks',
  'speechToText',
  'textToSpeech',
  'multimodalVision',
  'mobileEdge',
  'imageGeneration',
  'specialized',
]

type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

const HOME_LABEL: Partial<Record<Lang, string>> = {
  en: 'Home',
  de: 'Startseite',
  fr: 'Accueil',
  ja: 'ホーム',
  zh: '主页',
  es: 'Inicio',
  pt: 'Início',
  ar: 'الرئيسية',
  ko: '홈',
}

const SLUG_ACRONYMS: Record<string, string> = {
  llms: 'LLMs',
  llm: 'LLM',
  ai: 'AI',
  api: 'API',
  apis: 'APIs',
  gpu: 'GPU',
  cpu: 'CPU',
  vram: 'VRAM',
  ram: 'RAM',
  rag: 'RAG',
  mcp: 'MCP',
}

function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((w) => SLUG_ACRONYMS[w.toLowerCase()] ?? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

const COMING_SOON_COPY: Partial<Record<Lang, { badge: string; bodyArticle: string; bodyHub: string; back: string }>> = {
  en: {
    badge: 'Coming Soon',
    bodyArticle: 'This article is being prepared. Explore the English version of the Power Local LLM hub in the meantime.',
    bodyHub: 'The Power Local LLM hub will be available in this language soon. Explore the English version below.',
    back: '← View English version',
  },
  de: {
    badge: 'Bald verfügbar',
    bodyArticle: 'Dieser Artikel wird vorbereitet. Erkunden Sie in der Zwischenzeit die englische Version des Power Local LLM Hubs.',
    bodyHub: 'Der Power Local LLM Hub ist bald in dieser Sprache verfügbar. Sehen Sie sich unten die englische Version an.',
    back: '← Englische Version ansehen',
  },
  fr: {
    badge: 'Bientôt disponible',
    bodyArticle: 'Cet article est en cours de préparation. Explorez la version anglaise du Power Local LLM Hub en attendant.',
    bodyHub: 'Le Power Local LLM Hub sera bientôt disponible dans cette langue. Consultez la version anglaise ci-dessous.',
    back: '← Voir la version anglaise',
  },
  ja: {
    badge: '近日公開',
    bodyArticle: 'この記事は準備中です。その間、Power Local LLM ハブの英語版をご覧ください。',
    bodyHub: 'Power Local LLM ハブはまもなくこの言語でご利用いただけます。以下の英語版をご覧ください。',
    back: '← 英語版を表示',
  },
  zh: {
    badge: '即将推出',
    bodyArticle: '本文正在准备中。请同时浏览 Power Local LLM 中心的英文版。',
    bodyHub: 'Power Local LLM 中心即将推出此语言版本。请查看以下的英文版。',
    back: '← 查看英文版',
  },
  es: {
    badge: 'Próximamente',
    bodyArticle: 'Este artículo está en preparación. Explora la versión en inglés del centro Power Local LLM mientras tanto.',
    bodyHub: 'El centro Power Local LLM estará disponible en este idioma pronto. Consulta la versión en inglés a continuación.',
    back: '← Ver versión en inglés',
  },
  pt: {
    badge: 'Em breve', // VERIFY
    bodyArticle: 'Este artigo está em preparação. Explore a versão em inglês do hub Power Local LLM enquanto isso.', // VERIFY
    bodyHub: 'O hub Power Local LLM estará disponível neste idioma em breve. Confira a versão em inglês abaixo.', // VERIFY
    back: '← Ver versão em inglês', // VERIFY
  },
}

// ─── ARTICLE PAGE ───────────────────────────────────────────────────────────

export function getArticleStaticParams() {
  return Object.keys(POWER_LLM_SLUG_TO_KEY)
    .filter((slug) => slug !== LOCAL_AI_DIRECTORY_SLUG) // served at /directory
    .map((slug) => ({ slug }))
}

export async function buildArticleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const key = POWER_LLM_SLUG_TO_KEY[slug]
  if (!key) return notFound()

  const articleData = await loadPowerArticle(key)
  const hasEnContent = !!articleData?.['en'] && Object.keys(articleData['en']?.sections ?? {}).length > 0
  const article = articleData?.[lang] ?? articleData?.['en']

  const fallbackTitle = slugToTitle(slug)
  const baseTitle = (article as any)?.seoTitle ?? article?.title ?? fallbackTitle
  const desc =
    (article as any)?.metaDescription ??
    article?.intro ??
    'A guide in the Power Local LLM cluster from PromptQuorum.'

  const isPublished = isPowerLLMArticlePublished(slug, lang)

  return {
    title: truncateTitle(baseTitle.length <= 45 ? `${baseTitle} | PromptQuorum` : baseTitle),
    description: desc,
    alternates: powerLLMAlternates(lang, slug),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title: baseTitle,
      description: desc,
      url: `${BASE}${powerLLMArticlePath(lang, slug)}`,
      type: 'article',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
      images: [
        {
          url: (article as any).heroImage
            ? `${BASE}${(article as any).heroImage}`
            : `${BASE}/api/og/${slug}?lang=${lang}`,
          width: 1200,
          height: 675,
          alt: baseTitle,
        },
      ],
      publishedTime: article?.publishDate,
      modifiedTime: article?.dateModified ?? ((article as any)?.lastFactChecked as string | undefined)?.substring(0, 10) ?? article?.publishDate,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@promptquorum',
      title: baseTitle,
      description: (article as any)?.twitterDescription ?? desc,
      images: [`${BASE}/api/og/${slug}?lang=${lang}`],
    },
    ...(isPublished
      ? {}
      : {
          other: {
            // Hard-belt-and-braces noindex for crawlers that ignore the metadata API
            'robots-cluster': 'noindex, follow',
          },
        }),
  } satisfies Metadata
}

export async function buildArticlePageElement(slug: string, lang: Lang) {
  const key = POWER_LLM_SLUG_TO_KEY[slug]
  if (!key) notFound()

  const articleData = await loadPowerArticle(key)
  const enArticle = articleData?.['en']
  const hasEnContent = !!enArticle && Object.keys(enArticle.sections ?? {}).length > 0

  // Coming-soon when: slug exists in registry, but no EN content yet OR target lang has no translation.
  if (!hasEnContent) {
    const brief = POWER_LLM_BRIEFS[slug]
    if (lang === 'en' && brief) {
      const refs = brief.internalLinks.map((l) => l.ref)
      return renderArticleBrief({ slug, brief, refTitles: await loadRefTitles(refs) })
    }
    return renderComingSoon({ slug, lang, kind: 'article' })
  }

  const langArticle = articleData?.[lang]
  const hasLangContent = !!langArticle && Object.keys(langArticle.sections ?? {}).length > 0

  if (!hasLangContent) {
    // Render coming-soon for non-EN locales until translations land. EN is guaranteed above.
    if (lang !== 'en') {
      return renderComingSoon({ slug, lang, kind: 'article' })
    }
  }

  const article = (langArticle ?? enArticle)!
  const canonicalUrl = `${BASE}${powerLLMArticlePath(lang, slug)}`

  // ─── Schemas (Article + Breadcrumb + FAQ + HowTo) ──
  const llmEdLevel = (article as any).educationalLevel ?? (enArticle as any)?.educationalLevel
  const llmLevelMap: Record<string, string> = {
    Beginner: 'Beginner',
    Intermediate: 'Intermediate',
    Advanced: 'Expert',
    Technical: 'Expert',
  }
  const proficiencyLevel = llmEdLevel ? llmLevelMap[llmEdLevel] ?? llmEdLevel : undefined

  const articleSchemaBase = (article as any).schema || {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.intro,
    datePublished: article.publishDate,
    dateModified: (article as any).dateModified ?? ((article as any).lastFactChecked as string | undefined)?.substring(0, 10) ?? article.publishDate,
    inLanguage: toOutputLocale(lang),
    url: canonicalUrl,
    ...(proficiencyLevel && { proficiencyLevel }),
    author: authorPerson(),
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
      logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
    },
    isPartOf: slug === LOCAL_AI_DIRECTORY_SLUG
      ? { '@type': 'WebPage', name: 'PromptQuorum', url: BASE }
      : {
          '@type': 'WebPage',
          name: 'Power Local LLM Guide',
          url: `${BASE}${powerLLMHubPath(lang)}`,
        },
  }
  const articleSchema = normalizeAuthor(articleSchemaBase)

  // Ensure inLanguage is always set (covers pre-built article.schema with missing or EN block)
  if (!(articleSchema as any).inLanguage) {
    (articleSchema as any).inLanguage = toOutputLocale(lang)
  }

  // Prefer heroImage when available, fall back to OG API route
  if ((article as any).heroImage) {
    ;(articleSchema as any).image = {
      '@type': 'ImageObject',
      url: `${BASE}${(article as any).heroImage}`,
      width: 1200,
      height: 675,
    }
  }

  // Inject GEO Schema Matrix entities
  const geoAbout = getPowerLLMGeoEntities((article as any).theme ?? '', lang)
  if (geoAbout.length > 0) {
    (articleSchema as any).about = geoAbout
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: toOutputLocale(lang),
    itemListElement: slug === LOCAL_AI_DIRECTORY_SLUG
      ? [
          { '@type': 'ListItem', position: 1, name: HOME_LABEL[lang], item: BASE },
          { '@type': 'ListItem', position: 2, name: article.title ?? slugToTitle(slug), item: canonicalUrl },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: HOME_LABEL[lang], item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: `${BASE}${powerLLMHubPath(lang)}` },
          { '@type': 'ListItem', position: 3, name: article.title ?? slugToTitle(slug), item: canonicalUrl },
        ],
  }

  const faqEntries = Object.values(article.sections).flatMap((s) => s.faqs ?? [])
  const quickAnswerTopEntry = (article as any).quickAnswerTop?.[lang]
  const allFaqEntries = [
    ...(quickAnswerTopEntry ? [{ q: quickAnswerTopEntry.question, a: quickAnswerTopEntry.answer }] : []),
    ...faqEntries,
  ]
  const faqSchema =
    article.faqSchema ??
    (allFaqEntries.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: allFaqEntries.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null)

  const howToSection = Object.values(article.sections).find(
    (s) => s.numberedItems && s.numberedItems.length > 0
  )
  const howToSchema =
    article.howToSchema ??
    (howToSection
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: article.title,
          description: article.intro,
          step: howToSection.numberedItems!.map((step, i) => {
            const rawText = typeof step === 'string' ? step : `${step.title}: ${step.whyItMatters}`
            const cleanText = rawText.replace(/\*\*/g, '')
            const colonIdx = cleanText.indexOf(':')
            const name = typeof step !== 'string'
              ? step.title
              : colonIdx > 0 && colonIdx < 80
                ? cleanText.slice(0, colonIdx).trim()
                : cleanText.slice(0, 80).trim()
            return {
              '@type': 'HowToStep',
              position: i + 1,
              name,
              text: cleanText,
            }
          }),
        }
      : null)

  const isLocalAiDirectory = slug === LOCAL_AI_DIRECTORY_SLUG

  const mdUrlRe = /\[.*?\]\((https?:\/\/[^)]+)\)/
  const itemListSchemas = isLocalAiDirectory
    ? buildLocalAiAppsItemListSchema(localAiApps, lang)
    : Object.values(article.sections)
        .filter((s) => s.rows && s.rows.length > 0 && s.columns?.includes('Link'))
        .map((s) => ({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: s.title ?? article.title,
          itemListElement: s.rows!.map((row, i) => {
            const urlMatch = (row['Link'] ?? '').match(mdUrlRe)
            return {
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'SoftwareApplication',
                name: (row['Tool'] ?? '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim(),
                ...(urlMatch && { url: urlMatch[1] }),
                description: row['Description'] ?? '',
              },
            }
          }),
        }))

  // Local AI App Directory (Phase 3, plan Decision 1 "replace in place"):
  // swap only the 13 tool-listing sections for the interactive DirectoryClient
  // hub; everything else (LangLinksBar, header, intro, key-takeaways,
  // how-current, sources, faq, related-reading) still renders through the
  // normal PowerLocalLLMPostClient path, unchanged.
  //
  // `ui` (bundle-size fix, Item 3): resolved server-side here, once per
  // request, via directory-i18n.ts's resolveAll(lang) — DirectoryClient and
  // PowerLocalLLMPostClient (its founder-reviewed banner) both receive the
  // already-resolved, single-language dictionary as a prop instead of
  // importing the full 9-language DIR_UI object client-side.
  const ui = resolveAll(lang)
  const directorySlot = isLocalAiDirectory
    ? { sectionKeys: LOCAL_AI_DIRECTORY_TOOL_SECTION_KEYS, element: <><DirectoryClient apps={localAiApps} lang={lang} ui={ui} renderedAt={Date.now()} /><AllToolsIndex apps={localAiApps} lang={lang} /></>, toolCount: localAiApps.length }
    : undefined

  // Surface the same "founder-reviewed" fact-check credit shown on the tool's
  // directory tile/drawer (ToolCard.tsx/ToolDrawer.tsx) on its own dedicated
  // review article, found via the ToolRecord whose reviewSlug points back at
  // this article. Self-expires with the tile badge (FOUNDER_STAR_VALID_DAYS).
  const reviewedApp = localAiApps.find((a) => a.reviewSlug === slug)
  const founderReviewed =
    reviewedApp && isFounderStarActive(reviewedApp.founderReviewedDate)
      ? { appName: reviewedApp.name, date: reviewedApp.founderReviewedDate!, dates: getFounderReviewDates(reviewedApp) }
      : undefined

  // Entity rule (docs/PAGE_UPDATER.md Step 4.8-B): a review's subject is a SoftwareApplication built from its
  // ToolRecord, referenced from the article via about {@id}. No Review/reviewRating here: source-only reviews are untested.
  const listRows = buildListRoundupData(slug, lang)?.segments[0]?.rows
  const appSchema = reviewedApp ? buildReviewedAppSchema(reviewedApp, canonicalUrl, lang) : null
  if (appSchema) {
    const prevAbout = (articleSchema as any).about
    const rest = (Array.isArray(prevAbout) ? prevAbout : prevAbout ? [prevAbout] : []).filter(
      (n: any) => n?.['@id'] !== appSchema['@id'] && !(n?.['@type'] === 'Thing' && n?.name === reviewedApp!.name)
    )
    ;(articleSchema as any).about = [{ '@id': appSchema['@id'] }, ...rest]
  }

  // Category comparison article: hand its tool-record-derived table data to the client. Tool review:
  // hand it the category guide + sibling links. Both are undefined for every other article.
  const compareGroup = (Object.keys(CATEGORY_COMPARE_ARTICLE) as CategoryGroupKey[]).find((g) => CATEGORY_COMPARE_ARTICLE[g] === slug)
  const compareData = compareGroup ? buildCategoryCompareData(compareGroup, lang) : (buildArticleCompareData(slug, lang) ?? buildPlatformRoundupData(slug, lang) ?? buildListRoundupData(slug, lang))
  const categoryLinks = getCategoryLinksForReview(slug, lang) ?? undefined
  // Review pages only (untouched elsewhere): directory-funnel blocks + linked competitor tables.
  const reviewProps = await reviewPageProps('power-local-llm', slug, lang, narrowArticleData(articleData, lang))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {appSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {howToSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      )}
      {itemListSchemas.map((schema, i) => (
        <script key={`itemlist-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      {isLocalAiDirectory && !localeVideos('directory', lang).length && videoObjects(DIRECTORY_VIDEOS, 'the PromptQuorum Local AI App Directory').map((v) => (
        <script key={`dir-video-${v.contentUrl}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }} />
      ))}
      {localeVideoObjects(isLocalAiDirectory ? 'directory' : slug, lang).map((v) => (
        <script key={`locale-video-${v.contentUrl}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }} />
      ))}
      {buildVideoObjects(slug).map((v) => (
        <script key={`video-${v.embedUrl}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }} />
      ))}
      <TopLinksProvider items={getTopLinks('power-local-llm', slug, lang)}><PowerLocalLLMPostClient slug={slug} lang={lang} ui={ui} directorySlot={directorySlot} founderReviewed={founderReviewed} compareData={compareData} categoryLinks={categoryLinks} inboundLinks={getInboundLinks(slug, lang)} feedbackSlot={reviewedApp && process.env.APP_FEEDBACK_ENABLED === 'true' ? <FeedbackSection slug={reviewedApp.slug} name={reviewedApp.name} category={reviewedApp.categories[0]} lang={lang} /> : process.env.APP_FEEDBACK_ENABLED === 'true' && listRows ? <ListReports list={slug} apps={listRows.map((r) => r.slug)} lang={lang} /> : undefined} {...reviewProps} /></TopLinksProvider>
    </>
  )
}

// ─── HUB PAGE ──────────────────────────────────────────────────────────────

export async function buildHubMetadata(lang: Lang): Promise<Metadata> {
  const titleByLang: Partial<Record<Lang, string>> = {
    en: 'Local LLM Software Hub: Use Cases, Apps & Guides 2026',
    de: 'Lokale LLM-Software 2026: Apps, Guides und Verzeichnis',
    fr: 'Logiciels LLM locaux 2026 : applis, guides et annuaire',
    ja: 'ローカルLLMソフトウェアハブ2026：用途別おすすめアプリ',
    zh: '本地 LLM 软件 2026：按用途选应用、指南与工具目录',
    es: 'LLM local y privado 2026: software, apps y guías por uso',
    pt: 'LLM local 2026: software, apps e guias por caso de uso',
    ar: 'برمجيات LLM المحلية 2026: تطبيقات وأدلة حسب الاستخدام',
    ko: '로컬 LLM 활용 가이드 2026: 용도별 앱 추천과 도구',
  }
  const toolCount = localAiApps.length
  const descByLang: Partial<Record<Lang, string>> = {
    en: `Local LLM software by use case: coding, RAG, agents, mobile, voice and images. Setup guides, app reviews and a directory of ${toolCount} local AI tools.`,
    de: `Lokale LLM-Software nach Anwendungsfall: Coding, RAG, Agenten, Mobile und Sprache. Setup-Guides, App-Reviews, DSGVO-Hinweise und ${toolCount} Tools im Verzeichnis.`,
    fr: `Logiciels LLM locaux par cas d'usage : code, RAG, agents, mobile et voix. Guides d'installation, avis d'applis, repères RGPD et annuaire de ${toolCount} outils.`,
    ja: `コーディング、RAG、エージェント、スマホ、音声、画像などの用途別に、ローカルLLMのおすすめアプリ、導入ガイド、レビュー、${toolCount}件のツールディレクトリをまとめたハブです。`,
    zh: `按编程、RAG、智能体、手机、语音和图像等用途整理本地 LLM 软件：安装指南、应用评测、各地区数据合规要点，以及收录 ${toolCount} 款工具的目录。`,
    es: `Software de LLM local y privado por caso de uso: código, RAG, agentes, móvil y voz. Guías, reseñas de apps, RGPD y un directorio de ${toolCount} herramientas.`,
    pt: `Software de LLM local por caso de uso: código, RAG, agentes, celular e voz. Guias de instalação, análises de apps, LGPD e um diretório com ${toolCount} ferramentas.`,
    ar: `برمجيات LLM المحلية حسب حالة الاستخدام: البرمجة وRAG والوكلاء والهاتف والصوت والصور. أدلة إعداد ومراجعات تطبيقات ودليل يضم ${toolCount} أداة.`,
    ko: `코딩, RAG, 에이전트, 모바일, 음성, 이미지 등 용도별 로컬 LLM 활용법과 앱 추천, 설치 가이드, 리뷰, ${toolCount}개 도구 디렉터리를 한곳에 모았습니다.`,
  }

  const isPublished = isPowerLLMHubPublished(lang)

  return {
    title: truncateTitle((titleByLang[lang] ?? titleByLang["en"])!),
    description: (descByLang[lang] ?? descByLang["en"])!,
    alternates: powerLLMAlternates(lang),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title: titleByLang[lang],
      description: (descByLang[lang] ?? descByLang["en"])!,
      url: `${BASE}${powerLLMHubPath(lang)}`,
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
      images: [{ url: `${BASE}/images/power-local-llm-hub-overview-hero-${lang}.webp`, width: 1200, height: 675, alt: titleByLang[lang] ?? titleByLang['en']! }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@promptquorum',
      title: titleByLang[lang],
      description: (descByLang[lang] ?? descByLang["en"])!,
    },
  } satisfies Metadata
}

export async function buildHubPageElement(lang: Lang) {
  if (lang === 'en' || lang === 'de' || lang === 'fr' || lang === 'ja' || lang === 'zh' || lang === 'es' || lang === 'pt' || lang === 'ar' || lang === 'ko') {
    return renderLocalizedHub(lang as 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko')
  }
  return renderComingSoon({ lang, kind: 'hub' })
}

// ─── COMING SOON RENDERER ─────────────────────────────────────────────────

// ─── EDITORIAL BRIEF RENDERER ─────────────────────────────────────────────
// Renders the writing brief for an EN article slug that has been registered but
// not yet authored. Replaced by full article content as articles are written.

function isClusterSlug(ref: string): boolean {
  return !ref.startsWith('/') && ref in POWER_LLM_SLUG_TO_KEY
}

function refHref(ref: string): string {
  if (ref.startsWith('/')) return ref
  if (isClusterSlug(ref)) return powerLLMArticlePath('en', ref)
  return ref
}

async function loadRefTitles(refs: string[]): Promise<Record<string, string>> {
  const entries = await Promise.all(
    refs.filter(isClusterSlug).map(async (ref) => [ref, (await loadPowerArticle(ref))?.['en']?.title ?? slugToTitle(ref)] as const),
  )
  return Object.fromEntries(entries)
}

function renderArticleBrief({ slug, brief, refTitles }: { slug: string; brief: ArticleBrief; refTitles: Record<string, string> }) {
  const hubHref = powerLLMHubPath('en')
  const hasTable = !!brief.structure.headers && !!brief.structure.rows && brief.structure.rows.length > 0

  return (
    <div className="min-h-screen bg-surface pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        {/* Status banner — distinct from Coming Soon's primary-blue badge */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full bg-amber-50 border border-amber-200 text-amber-800">
            Editorial Brief
          </span>
          <p className="text-xs text-text-secondary mt-3">
            Internal writing scaffold. The full article publishes within 2 days.
          </p>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">{brief.title}</h1>

        <blockquote className="border-l-4 border-primary bg-primary/5 rounded-r-lg px-5 py-4 mb-10 text-text-secondary italic">
          {brief.meta}
        </blockquote>

        {/* Type / SERP / CTR — three short metadata rows */}
        <section className="border border-primary/15 bg-card rounded-xl p-5 mb-8 space-y-3">
          <div className="text-sm">
            <span className="font-semibold text-text-primary">Article type:</span>{' '}
            <span className="text-text-secondary">{brief.articleType}</span>
          </div>
          <div className="text-sm">
            <span className="font-semibold text-text-primary">SERP intent:</span>{' '}
            <span className="text-text-secondary">{brief.serpIntent}</span>
          </div>
          <div className="text-sm">
            <span className="font-semibold text-text-primary">CTR rule:</span>{' '}
            <span className="text-text-secondary">{brief.ctrRule}</span>
          </div>
        </section>

        {/* Writing brief */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-primary mb-3">Writing brief</h2>
          <div className="border-l-4 border-primary bg-primary/5 rounded-r-lg px-5 py-4">
            <p className="text-text-secondary leading-relaxed">{brief.writingBrief}</p>
          </div>
        </section>

        {/* Structure */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-primary mb-3">{brief.structure.label}</h2>

          {hasTable && (
            <div className="overflow-x-auto border border-primary/15 rounded-xl">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-primary/5">
                    {brief.structure.headers!.map((h, i) => (
                      <th
                        key={i}
                        className="text-left font-semibold text-text-primary border border-primary/15 px-3 py-2"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {brief.structure.rows!.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="border border-primary/15 px-3 py-2 text-text-secondary align-top"
                        >
                          {cell || <span className="text-text-secondary/40">—</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {brief.structure.notes && (
            <pre className="border border-primary/15 bg-card rounded-xl p-5 text-sm text-text-secondary whitespace-pre-wrap font-sans leading-relaxed">
              {brief.structure.notes}
            </pre>
          )}
        </section>

        {/* Internal links (cluster) */}
        {brief.internalLinks.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-text-primary mb-3">Internal links (cluster)</h2>
            <ul className="border border-primary/15 bg-card rounded-xl p-5 space-y-3">
              {brief.internalLinks.map((l, i) => (
                <li key={i} className="text-sm">
                  <Link
                    href={refHref(l.ref)}
                    className="font-medium text-primary hover:underline break-words"
                  >
                    {refTitles[l.ref] ?? l.ref}
                  </Link>
                  <span className="text-text-secondary"> — {l.reasoning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* External links (other site clusters) */}
        {brief.externalLinks.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-text-primary mb-3">External links (on-site)</h2>
            <ul className="border border-primary/15 bg-card rounded-xl p-5 space-y-3">
              {brief.externalLinks.map((l, i) => (
                <li key={i} className="text-sm">
                  <Link href={l.url} className="font-medium text-primary hover:underline break-words">
                    {l.url}
                  </Link>
                  <span className="text-text-secondary"> — {l.reasoning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ seeds */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-primary mb-3">FAQ topic seeds</h2>
          <ul className="border border-primary/15 bg-card rounded-xl p-5 space-y-2 list-disc list-inside marker:text-primary">
            {brief.faqSeeds.map((q, i) => (
              <li key={i} className="text-sm text-text-secondary">{q}</li>
            ))}
          </ul>
        </section>

        {/* Mobile angle */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-text-primary mb-3">Mobile angle</h2>
          <div className="border-l-4 border-primary bg-primary/5 rounded-r-lg px-5 py-4">
            <p className="text-sm text-text-secondary leading-relaxed">{brief.mobileAngle}</p>
          </div>
        </section>

        {/* Slug + back link */}
        <div className="border-t border-primary/15 pt-8 flex items-center justify-between gap-4 flex-wrap">
          <code className="text-xs text-text-secondary bg-primary/5 border border-primary/15 px-2 py-1 rounded">
            /power-local-llm/{slug}
          </code>
          <Link
            href={hubHref}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            ← Back to Power Local LLM hub
          </Link>
        </div>
      </div>
    </div>
  )
}

function renderComingSoon({ slug, lang, kind }: { slug?: string; lang: Lang; kind: 'article' | 'hub' }) {
  const copy = (COMING_SOON_COPY[lang] ?? COMING_SOON_COPY['en'])!
  const title = slug ? slugToTitle(slug) : 'Power Local LLM'
  const enHref = slug ? powerLLMArticlePath('en', slug) : powerLLMHubPath('en')
  const body = kind === 'article' ? copy.bodyArticle : copy.bodyHub
  return (
    <div className="min-h-screen bg-surface pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full bg-primary/10 text-primary mb-8">
          {copy.badge}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6">{title}</h1>
        <p className="text-text-secondary leading-relaxed mb-10 max-w-xl mx-auto">{body}</p>
        <Link
          href={enHref}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          {copy.back}
        </Link>
      </div>
    </div>
  )
}

// ─── ENGLISH HUB CONTENT ──────────────────────────────────────────────────

// Per-category visual + copy. Mirrors the pattern in /src/components/LocalLLMsHub.tsx
// (THEME_LABELS / THEME_DESCRIPTIONS / THEME_COLORS) so the three cluster hubs share
// the same shape: colored badge → question H2 → 2-col card grid.
const HUB_THEMES: Array<{
  id: string
  badge: string
  question: string
  description: string
  colorBadge: string
  colorDot: string
  slugs: string[]
}> = [
  {
    id: 'overview-reference',
    badge: 'Overview & Reference',
    question: 'Overview & Reference: Where Do You Start in the Local LLM Ecosystem?',
    description: 'A directory of every local-LLM tool worth knowing — runtimes, desktop apps, web UIs, coding assistants, RAG systems, agent frameworks, voice/multimodal, mobile, and productivity plugins. The "what exists" map before you commit to a stack.',
    colorBadge: 'bg-slate-50 text-slate-700 border-slate-200',
    colorDot: 'bg-slate-400',
    slugs: [
      'ragleap-core-review',
      'boki-review',
      'rechly-review',
      'ofintech-desk-review',
      'ai-agent-vision-review',
      'open-accountant-review',
      'swanlab-review',
      'dstack-review',
      'zinc-review',
      'siliconscope-review',
      'why-local-llm-refuses-harmless-requests',
      'fregata-review',
      'tonguetype-review',
      'nosia-review',
      'reply-better-ai-review',
      'reelsaw-review',
      'nurby-review',
      'ocak-review',
      'panelize-review',
      'papyrus-review',
      'zmninjang-review',
      'scanly-review',
      'kindi-review',
      'pmetal-review',
      'flyx-review',
      'flide-review',
      'llamactl-review',
      'project-maya-review',
      'openvino-model-server-review',
      'kronk-review',
      'gomodel-review',
      'apipark-review',
      'opennvr-review',
      'lightnvr-review',
      'camera-ui-review',
      'llamastash-review',
      'paddler-review',
      'clearcam-review',
      'paca-review',
      'zoo-code-review',
      'nanocoder-review',
      'roboflow-inference-review',
      'fastflowlm-review',
      'ctranslate2-review',
      'learnharness-review',
      'experiential-review',
      'tensorflow-serving-review',
      'triton-inference-server-review',
      'vllm-omni-review',
      'flashinfer-review',
      'lmcache-review',
      'vllm-semantic-router-review',
      'openvino-review',
      'opencompass-review',
      'nullclaw-review',
      'manifest-llm-gateway-review',
      'genkit-review',
      'geniex-review',
      'cog-review',
      'bifrost-review',
      'webllm-review',
      'sqlbot-review',
      'phoenix-review',
      'magnitude-review',
      'llama-swap-review',
      'garak-review',
      'tensorsharp-review',
      'orange-data-mining-review',
      'higress-review',
      'ramalama-review',
      'llm-d-review',
      'viseron-review',
      'zoneminder-review',
      'opik-review',
      'promptfoo-review',
      'mlflow-review',
      'hindsight-review',
      'new-api-review',
      'blue-iris-review',
      'next-wiki-review',
      'marbor-review',
      'aiursoft-ollama-gateway-review',
      'lunargate-review',
      'fed-biomed-review',
      'appfl-review',
      'inference-gateway-review',
      'llmkube-review',
      'olla-review',
      'local-llm-software-directory',
      'apple-mlx-vs-nvidia-cuda-local-llm',
      'deepseek-vs-qwen-local-comparison',
      'docker-model-runner-review',
      'llmfit-review',
      'llm-radar-review',
      'ai-tool-licenses-explained',
      'uncensored-llm-models',
      'exllamav2-explained',
      'llama-cpp-explained',
      'llamafile-explained',
      'localai-explained',
      'mlc-llm-explained',
      'mlx-lm-explained',
      'sglang-explained',
      'tensorrt-llm-explained',
      'vllm-explained',
      'rtx-3090-local-llm-buy-or-rent',
      'best-gpu-buying-guide-local-llm',
      'best-mac-for-local-ai',
      'local-ai-workstation-build-guide',
      'best-vpn-ai-privacy-local-llm',
      'best-nas-storage-local-ai-models',
      'best-ai-coding-tools-comparison',
      'best-monitors-ai-development',
      'best-laptop-for-local-llm',
      'best-ai-courses-certifications',
      'best-affiliate-tools-ai-developers',
      'cursor-vs-windsurf-vs-copilot-cline',
      'pinecone-vs-weaviate-vs-qdrant-vs-chroma',
      'deepseek-r1-vs-distills-explained',
      'deepseek-offline-china-self-hosted',
      'best-web-hosting',
      'asus-mini-pc-local-ai',
      'olares-one-local-ai-review',
      'local-llm-electricity-cost-balcony-solar',
      'enterprise-llm-inference-servers-vllm-tgi-nim',
      'lemonade-review',
      'enterprise-rag-vector-database-deployment-guide',
      'exo-review',
      'pooled-review',
      'askimo-review',
      'local-llm-run-serve-compared',
      'best-local-ai-one-click-installers',
      'best-local-llm-runtimes',
      'best-local-llm-gpu-monitoring-apps',
      'local-llm-routers-gateways-compared',
      'best-local-llm-routers-gateways',
      'best-local-inference-engines-for-windows',
      'best-local-inference-engines-for-mac',
      'best-local-inference-engines',
      'local-llm-train-operate-compared',
      'best-local-llm-observability-tools',
      'best-local-llm-evaluation-tools',
      'best-local-data-labeling-tools',
      'best-local-ai-fine-tuning-tools',
      'amd-gaia-review',
      'foundry-local-review',
      'ollama-review',
      'hyperlink-nexa-review',
      'litellm-review',
      'zed-review',
      'github-copilot-cli-review',
      'copilot-for-obsidian-review',
      'gpustack-review',
      'bmo-chatbot-review',
      'text-generator-review',
      'ypipe-review',
      'logseq-copilot-review',
      'joplin-ai-agent-review',
      'smart-connections-review',
      'langfuse-review',
      'omlx-review',
      'splash-review',
      'basalt-review',
      'mtplx-review',
      'weaviate-review',
      'openllm-review',
      'aiclient2api-review',
      'dynamo-review',
      'lmdeploy-review',
      'plano-review',
      'turbo-fieldfare-review',
      'clawrouter-review',
      'cc-switch-review',
      'kserve-review',
      'apfel-review',
      'shimmy-review',
      'lorax-review',
      'rapid-mlx-review',
      'farfalle-review',
      'lucebox-review',
      'vllm-mlx-review',
      'mlxcel-review',
      'mlx-serve-review',
      'ramen-review',
      'candle-vllm-review',
      'strata-review',
      'mlx-audio-review',
    ],
  },
  {
    id: 'easiest-desktop-apps',
    badge: 'Easiest Desktop Apps',
    question: 'Easiest Desktop Apps: Which Local AI App Should You Install First?',
    description: 'ChatGPT-like apps you download and run. No terminal required. Our recommended starting point for beginners. LM Studio, Jan, and GPT4All tested side-by-side for speed, UX, and privacy.',
    colorBadge: 'bg-blue-50 text-blue-700 border-blue-200',
    colorDot: 'bg-blue-400',
    slugs: [
      'ai-go-review',
      'radostllm-review',
      'metalmind-review',
      'inferencer-review',
      'mlx-studio-review',
      'tierlm-review',
      'quo-review',
      'joanium-review',
      'turbollm-review',
      'vortelio-review',
      'plinth-review',
      'zeraix-review',
      'hob-review',
      'dashai-review',
      'cove-review',
      'erudi-review',
      'hollama-review',
      'lm-studio-vs-jan-vs-gpt4all',
      'easiest-local-ai-app-windows-mac-linux',
      'best-local-llm-apps-mac',
      'local-llm-app-alternatives',
      'local-ai-app-non-technical-users',
      'best-local-ai-app-low-end-pc',
      'local-ai-app-with-built-in-rag',
      'qwen-local-deployment-complete-guide',
      'best-workstation-build-local-ai',
      'locally-uncensored-review',
      'arbiter-local-ai-chat-review',
      'aqbot-review',
      'atomic-chat-review',
      'bobe-review',
      'boltai-review',
      'typingmind-review',
      'recursechat-review',
      'chapper-review',
      'ekorbia-review',
      'enchanted-review',
      'gpt4all-review',
      'greencube-review',
      'hanoki-review',
      'jan-review',
      'deepchat-review',
      'witsy-review',
      'indie-ingenuity-compass-review',
      'nativ-review',
      'newelle-review',
      'iimagine-desktop-review',
      'jarvis-mac-review',
      'llama-app-review',
      'msty-review',
      'zero1llm-review',
      'open-felix-review',
      'openclient-review',
      'osaurus-ai-review',
      'outlier-review',
      'rapr-ai-review',
      'voxa-review',
      'locally-ai-review',
      'hilbertraum-review', 'nosignal-ai-review',
      'friedrichai-review',
      'spiritbox-ultimate-review',
      'arynwood-mcp-review',
      'local-llm-chat-assistants-compared',
      'best-local-ai-chatbot-platforms',
      'best-local-ai-roleplay-companion-apps-for-windows',
      'local-ai-personal-assistants-compared',
      'best-local-ai-chat-apps-offline',
      'best-local-ai-chat-apps-open-source',
      'best-local-ai-chat-apps-for-linux',
      'best-local-ai-personal-assistants-for-windows',
      'best-local-ai-personal-assistants-for-mac',
      'best-local-ai-personal-assistants-for-iphone',
      'best-local-ai-personal-assistants-for-android',
      'best-free-open-source-local-ai-apps',
      'best-local-ai-apps-for-raspberry-pi',
      'best-local-ai-apps-for-ipad',
      'best-local-ai-apps-for-linux',
      'best-local-ai-roleplay-companion-apps',
      'best-local-ai-apps-for-windows',
      'best-local-ai-chat-apps',
      'best-local-ai-personal-assistants',
      'lm-studio-review',
      'sidekick-review',
      'lastbrowser-review',
      'browseros-review',
      'brave-leo-review',
      'nativemind-review',
      'alpaca-review',
    ],
  },
  {
    id: 'rag-document-chat',
    badge: 'RAG & Document Chat',
    question: 'RAG & Document Chat: How Do You Talk to Your Own PDFs Locally?',
    description: 'Personal knowledge bases indexed and searched on your own device. AnythingLLM, PrivateGPT, and Open WebUI tested on real corpora. Embedding-model picks for legal, research, and technical content.',
    colorBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    colorDot: 'bg-emerald-400',
    slugs: [
      'elephas-review',
      'lilbee-review',
      'gno-review',
      'better-vault-review',
      'orbit-review',
      'sourceweft-review',
      'docling-studio-review',
      'knownote-review',
      'morphik-core-review',
      'mike-review',
      'bionic-gpt-review',
      'autorag-review',
      'vespa-review',
      'falkordb-review',
      'semantica-review',
      'ruoyi-ai-review',
      'paddleocr-review',
      'paperless-ngx-review',
      'xerj-review',
      'rag-assistant-for-zotero-review',
      'rapidocr-review',
      'papra-review',
      'qmd-review',
      'ocrmypdf-review',
      'zettabrain-rag-review',
      'qube-review',
      'paperwise-review',
      'doc-haus-review',
      'stella-review',
      'synaplan-review',
      'lollms-webui-review',
      'xberg-review',
      'anythingllm-vs-privategpt-vs-openwebui-rag',
      'local-rag-on-your-pdfs-step-by-step',
      'best-embedding-models-local-rag',
      'chat-with-1000-pdfs-locally',
      'local-rag-for-private-business-data',
      'best-rag-tools-for-business-documents',
      'maxkb-review',
      'haystack-deepset-rag-framework-review',
      'llamaindex-rag-framework-review',
      'privategpt-review',
      'quivr-self-hosted-knowledge-assistant-review',
      'ragflow-document-understanding-rag-review',
      'txtai-embedded-vector-database-review',
      'cocoindex-review',
      'anythingllm-review',
      'onyx-review',
      'vane-review',
      'gpt-researcher-review',
      'searxng-review',
      'best-ai-hr-software-enterprise',
      'best-ai-marketing-software-enterprise',
      'h2ogpt-review',
      'local-llm-knowledge-retrieval-compared',
      'best-local-rag-frameworks',
      'best-local-chat-with-documents-apps',
      'best-local-rag-frameworks-for-linux',
      'best-local-rag-frameworks-for-windows',
      'best-local-rag-frameworks-for-mac',
      'local-ai-search-apps-compared',
      'best-local-ai-deep-research-tools',
      'local-ai-notes-apps-compared',
      'best-local-ai-search-apps-open-source',
      'best-local-ai-search-apps-for-windows',
      'best-local-ai-search-apps-for-mac',
      'best-local-chat-with-documents-apps-for-windows',
      'best-local-chat-with-documents-apps-for-mac',
      'best-local-chat-with-documents-apps-for-android',
      'best-local-ai-search-apps',
      'local-pdf-parsers-compared',
      'best-local-ocr-apps-for-windows',
      'best-local-ocr-apps-for-mac',
      'best-local-ai-notes-apps-for-mac',
      'best-local-ocr-apps',
      'best-local-ai-notes-apps',
      'milvus-review',
      'langchain-chatchat-review',
      'qdrant-review',
      'cognee-review',
      'chroma-review',
      'longmemory-review',
      'return-editor-review',
      'surfsense-review',
      'open-notebook-review',
      'kotaemon-review',
      'papersgpt-review',
      'open-paper-review',
      'openrag-review',
      'marker-review',
      'docling-review',
      'opendataloader-pdf-review',
      'readanydoc-review',
      'mineru-review',
      'nutrient-review',
      'unstructured-review',
      'stirling-pdf-review',
      'snapotter-review',
      'wren-ai-review',
      'bambooai-review',
      'aipoch-open-science-review',
      'munder-difflin-review',
      'morphic-review',
    ],
  },
  {
    id: 'coding-assistants',
    badge: 'Coding Assistants',
    question: 'Coding Assistants: Can a Local LLM Really Replace GitHub Copilot?',
    description: 'Continue.dev, Cline, Aider, and Qwen3-Coder benchmarked against GitHub Copilot on real Next.js, Python, and Rust projects. Cost math, setup walkthroughs, and honest verdicts on quality gaps.',
    colorBadge: 'bg-purple-50 text-purple-700 border-purple-200',
    colorDot: 'bg-purple-400',
    slugs: [
      'agent-qa-review',
      'mcpjam-review',
      'fx-review',
      'okf-agent-memory-review',
      'fast-agent-review',
      'paritok-review',
      'local-studio-review',
      'inferpal-review',
      'dodaios-review',
      'draggy-review',
      'lucinate-review',
      'opencodex-review',
      'autohand-code-review',
      'jcode-review',
      'codex-cli-review',
      'archon-review',
      'marimo-review',
      'sourcebot-review',
      'codanna-review',
      'eca-review',
      'gptme-review',
      'openchamber-review',
      'kodus-review',
      'code-review-graph-review',
      'codewhale-review',
      'forge-orchestrator-review',
      'specstory-review',
      'lithe-review',
      'repomix-review',
      'replace-github-copilot-with-local-llm',
      'continue-dev-vs-cline-vs-aider-local',
      'best-local-coding-models',
      'local-coding-llm-without-internet',
      'local-llm-code-review-ci-cd',
      'best-local-llm-ide-plugins',
      'deepseek-vs-qwen-coding-local',
      'kilo-code-review',
      'opencode-review',
      'aichat-review',
      'aider-review',
      'terax-review',
      'pr-agent-review',
      'openqodex-review',
      'blackbox-ai-cli-review',
      'cline-review',
      'ecc-review',
      'codegpt-review',
      'continue-dev-review',
      'cursor-local-mode-review',
      'openhands-review',
      'pearai-review',
      'shell-gpt-review',
      'sourcegraph-cody-review',
      'tabby-review',
      'tgpt-review',
      'fabric-review',
      'twinny-review',
      'windsurf-review',
      'bodega-one-code-review',
      't3-code-review',
      'local-llm-code-development-compared',
      'best-local-ai-developer-tools',
      'best-local-ai-sdks',
      'best-local-ai-workflow-builders-open-source',
      'best-local-ai-workflow-builders-for-windows',
      'best-local-ai-workflow-builders-for-mac',
      'best-local-terminal-coding-agents-open-source',
      'best-local-terminal-coding-agents-for-windows',
      'best-local-terminal-coding-agents-for-mac',
      'local-ai-multi-agent-orchestration-compared',
      'best-local-multi-agent-orchestration-tools',
      'local-ai-agent-memory-compared',
      'best-local-ai-agent-memory-tools',
      'local-ai-terminal-coding-agents-compared',
      'local-ai-computer-use-agents-compared',
      'best-local-ai-code-assistants-open-source',
      'best-local-ai-code-assistants-for-windows',
      'best-local-ai-code-assistants-for-mac',
      'local-mcp-servers-compared',
      'local-ai-agents-compared',
      'best-local-ai-agent-sandboxes',
      'best-local-ai-agent-frameworks',
      'best-local-computer-use-agents-for-mac',
      'best-local-ai-agents-open-source',
      'best-local-ai-agents-for-windows',
      'best-local-ai-agents-for-mac',
      'best-local-mcp-servers-offline',
      'best-local-mcp-servers-for-linux',
      'best-local-mcp-servers-for-windows',
      'best-local-mcp-servers-for-mac',
      'best-local-ai-workflow-builders',
      'best-local-terminal-coding-agents',
      'best-local-ai-code-assistants',
      'best-local-computer-use-agents',
      'best-local-ai-agents',
      'best-local-mcp-servers',
      'claude-code-local-review',
      'little-coder-review',
      'libredb-studio-review',
      'dyad-review',
      'bolt-diy-review',
    ],
  },
  {
    id: 'local-ai-agents',
    badge: 'Local AI Agents & Tool Use',
    question: 'Local AI Agents & Tool Use: Which Workflows Actually Work Without the Cloud?',
    description: 'MCP, tool calling, autonomous agents — the 2026 frontier. Honest reports on what runs reliably (and what still fails). Replacing Zapier with self-hosted agents, plus patterns for EU data-protection requirements.',
    colorBadge: 'bg-orange-50 text-orange-700 border-orange-200',
    colorDot: 'bg-orange-400',
    slugs: [
      'respectaso-review',
      'harly-review',
      'baml-review',
      'agency-orchestrator-review',
      'versus-incident-review',
      'kagent-review',
      'darkmoon-review',
      'sandboxd-review',
      'archestra-review',
      'reef-review',
      'synapseorch-review',
      'opensre-review',
      'areno-review',
      'laminar-review',
      'agentfield-review',
      'wigolo-review',
      'penguinharness-review',
      'agent-safehouse-review',
      'resident-review',
      'verzeta-studio-review',
      'ownai-review',
      'grux-ai-review',
      'openskydive-review',
      'deskdive-review',
      'pibot-review',
      'alzeo-review',
      'lonelynathan-review',
      'kun-review',
      'tater-review',
      'ambersight-review',
      'joebro-review',
      'echobird-review',
      'neomind-review',
      'lumabrowser-review',
      'nekko-agent-review',
      'tale-review',
      'sillage-review',
      'openjet-review',
      'verdict-review',
      'loors-review',
      'kwant-review',
      'keystone-review',
      'openhack-review',
      'suparagent-review',
      'algernon-review',
      'hermes-router-review',
      'songe-review',
      'dreamshift-review',
      'nod-review',
      'librefang-review',
      'wenlan-review',
      'uteke-review',
      'thclaws-review',
      'taos-review',
      'superlocalmemory-review',
      'pinvou-agent-review',
      'pasteguard-review',
      'mindroom-review',
      'mika-review',
      'memorix-review',
      'hippo-memory-review',
      'helix-review',
      'gaia-review',
      'defthand-review',
      'cowork-os-review',
      'observer-ai-review',
      'abu-review',
      'dive-review',
      'nono-review',
      'openlit-review',
      'langwatch-review',
      'future-agi-review',
      'mercury-agent-review',
      'mcp-memory-service-review',
      'memmachine-review',
      'reme-review',
      'lean-ctx-review',
      'open-multi-agent-review',
      'everos-review',
      'quantdinger-review',
      'horizon-review',
      'openbot-review',
      'helicone-review',
      'kong-gateway-review',
      'discourse-ai-review',
      'skillspector-review',
      'ifixai-review',
      'pentagi-review',
      'strix-review',
      'orkas-review',
      'linger-review',
      'engram-review',
      'codeburn-review',
      'code-graph-rag-review',
      'openviking-review',
      'memu-review',
      'memos-review',
      'mem0-review',
      'mastra-review',
      'masscode-review',
      'hermes-desktop-review',
      'db-gpt-review',
      'cua-review',
      'crawl4ai-review',
      'codecompanion-nvim-review',
      'bisheng-review',
      'agno-review',
      'agentmemory-review',
      'cowagent-review',
      'astrbot-review',
      'agenticseek-review',
      'crush-review',
      'deerflow-review',
      'pi-coding-agent-review',
      'skyvern-review',
      'peekaboo-review',
      'openresearch-review',
      'ollaya-review',
      'mirobody-review',
      'aurora-sre-review',
      'devoxxgenie-review',
      'roborev-review',
      'ralph-tui-review',
      'holmesgpt-review',
      'toolhive-review',
      'mcphub-review',
      'agentgateway-review',
      'memanto-review',
      'basic-memory-review',
      'obot-review',
      'maxun-review',
      'windmill-review',
      'eigent-review',
      'graphify-review',
      'headroom-review',
      'tradingagents-review',
      'aionui-review',
      'prefy-review',
      'oh-my-pi-review',
      'opencodereview-review',
      'open-design-review',
      'daily-stock-analysis-review',
      'vibe-trading-review',
      'nanoclaw-review',
      'kestra-review',
      'ownpilot-review',
      'aiden-review',
      'usecomputer-review',
      'octipus-review',
      'torrix-review',
      'tandem-browser-review',
      'void-review',
      'remiai-review',
      'llm-fw-review',
      'nox-review',
      'personalclaw-review',
      'palace-review',
      'napari-chat-assistant-review',
      'captain-memo-review',
      'pathrule-review',
      'remembra-review',
      'llm-router-review',
      'open-assistant-review',
      'eidon-ai-review',
      'capka-review',
      'taskyon-review',
      'total-agent-memory-review',
      'nextcloud-assistant-review',
      'swarm-workspace-manager-review',
      'jenny-review',
      'claude-command-center-review',
      'my-virtual-office-review',
      'bankmcp-review',
      'tiledesk-review',
      'devo-review',
      'vigil-soc-review',
      'martinloop-review',
      'dagu-review',
      'avibe-review',
      'kibitz-review',
      'frontman-review',
      'hexabot-review',
      'inkeep-agents-review',
      'openadapt-review',
      'mindfs-review',
      'memmy-agent-review',
      'claude-real-video-review',
      'chainforge-review',
      'vibe-research-review',
      'openbitfun-review',
      'claude-devtools-review',
      'apache-maka-review',
      'claude-mem-review',
      'pi-desktop-review',
      'atlas-review',
      '1panel-review',
      'codeg-review',
      'cloud-cli-review',
      'browser-mcp-review',
      'local-ai-agents-with-mcp',
      'mcp-spec-changes-local-ai',
      'best-local-models-tool-calling',
      'autonomous-local-agents-actually-work',
      'replace-zapier-with-local-ai-agents',
      'local-ai-agents-business-workflows-eu-compliance',
      'local-ai-behind-firewall-offline',
      'n8n-review',
      'typebot-review',
      'opcode-review',
      'emdash-review',
      'sim-review',
      'atomic-agent-review',
      'aori-ai-personal-agent-review',
      'autogen-review',
      'babyagi-review-autonomous-agent',
      'crewai-review',
      'dify-ai-workflow-builder-review',
      'chattermate-review',
      'chatwoot-review',
      'cedesk-review',
      'fastgpt-review',
      'langbot-review',
      'flowise-ai-visual-workflow-builder-review',
      'langchain-review',
      'firecrawl-review',
      'langflow-visual-ai-orchestration-review',
      'langgraph-review',
      'letta-review',
      'open-interpreter-review',
      'openclaw-review',
      'openhuman-review',
      'semantic-kernel-review',
      'superagi-review',
      'leon-ai-review',
      'agent-zero-review',
      'myagents-review',
      'orca-review',
      'wake-review',
      'holaos-review',
      'penecho-review',
      'valo-review',
      'webbrain-review',
      'atomic-review',
      'taskweaver-review',
      'dspy-review',
      'camel-review',
      'gpt-engineer-review',
      'pydantic-ai-review',
      'microsoft-agent-framework-review',
      'autogpt-local-review',
      'goose-review',
      'coil-review',
      'kruvo-review',
      'atomic-bot-review',
      'librechat-review',
      'libre-webui-review',
      'obscurify-review',
      'hermes-agent-review',
      'msty-go-review',
      'brainsoup-review',
      'zeno-review',
      'multica-review',
      'openmausbot-review',
      'skales-review',
      'halo-review',
      'sentient-os-review',
      'turnstone-review',
      'local-by-base-compute-review',
      'rowboat-review',
      'locul-review',
      'metagpt-review',
      'nvidia-g-assist-review',
      'odysseus-review',
      'phoneclaw-review',
      'phone-harness-review',
      'nanobot-review',
      'picoclaw-review',
      'home-generative-agent-review',
      'tecadrisebot-review',
      'local-operator-review',
      'browser-use-review',
      'nanobrowser-review',
      'tabpilot-review',
      'pagegrok-review',
      'localmcp-review', 'caretaky-review', 'tabroost-review',
      'keeploop-review',
      'raycast-review',
      'enconvo-review',
      'kerlig-review',
      'self-hosted-ai-starter-kit-review',
      'local-deep-research-review',
      'open-science-desktop-review',
      'oleafly-review',
      'agentic-inbox-review',
      'dreamserver-review',
      'intentkit-review',
      'mission-control-review',
      'web-search-mcp-review',
      'snug-protocol-review',
      'localghost-review',
      'nekoni-review',
      'lexora-review',
      'kition-review',
      'openwork-review',
      'paperclip-review',
      'qwenpaw-review',
      'cindy-review',
      'lobsterai-review',
      'openagent-review',
      'moltis-review',
      'deeix-chat-review',
      'octop-review',
      'bitterbot-review',
      'zeroclaw-review',
      'olares-review',
      'agenvoy-review',
      'laya-review',
      'super-agent-party-review',
    ],
  },
  {
    id: 'creative-roleplay',
    badge: 'Creative & Roleplay',
    question: 'Creative & Roleplay: Which Local Models Write Like a Human?',
    description: 'Fiction, dialogue, worldbuilding, screenplays — model picks by VRAM tier. SillyTavern vs Agnai vs RisuAI for character work. The honest take on uncensored models for legitimate creative writing.',
    colorBadge: 'bg-rose-50 text-rose-700 border-rose-200',
    colorDot: 'bg-rose-400',
    slugs: [
      'voxta-review',
      'lettuceai-review',
      'pagekin-review',
      'front-porch-ai-review',
      'best-local-llm-creative-writing',
      'sillytavern-vs-agnai-vs-risuai-roleplay',
      'local-llm-prompts-for-fiction-writers',
      'uncensored-local-llm-creative-writing-ethics',
      'uncensored-ai-writing-cloud',
      'local-llm-screenwriting-and-novel-drafting',
      'koboldcpp-review',
      'metagpt-agnai-risuai-explained',
      'backyard-ai-review-local-roleplay',
      'agnai-review',
      'risuai-review', 'rakugo-review',
      'rin-chat-review',
      'synfu-review',
      'swerve-ai-review',
      'hiwaifu-review',
      'open-llm-vtuber-review',
      'asiden-review',
      'airi-review',
      'utsuwa-review',
    ],
  },
  {
    id: 'mobile-edge-llms',
    badge: 'Mobile & Edge LLMs',
    question: 'Mobile & Edge LLMs: Can You Run Real AI Offline on Your Phone?',
    description: 'iPhone, Android, iPad, Pixel — tested on real devices in 2026. Phi-4 Mini, Gemma 3 4B, SmolLM benchmarked for speed and quality. Voice assistants and Whisper-based offline pipelines.',
    colorBadge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    colorDot: 'bg-cyan-400',
    slugs: [
      'ygor-review',
      'ragondin-review',
      'l3m-review',
      'privacy-ai-review',
      'pastura-review',
      'mura-review',
      'nodal-review',
      'newton-review',
      'mortise-review',
      'mollama-review',
      'localmee-review',
      'lelau-review',
      'dontkeep-review',
      'cabin-ai-review',
      'askbotty-review',
      'aigoodbye-review',
      'm1k3-review',
      'lemolm-review',
      'offlinegpt-review',
      'rwkv-app-review',
      'pocket-tank-review',
      'litert-lm-review',
      'opengym-review',
      'cactus-review',
      'commonplace-review',
      'private-ai-models-review',
      'nobodywho-chat-review',
      'best-local-llm-apps-iphone',
      'best-local-llm-apps-android',
      'local-ai-on-iphone-guide',
      'local-ai-on-android-guide',
      'loci-ai-review-offline-local-ai',
      'run-ai-on-tablet-ipad-android',
      'mobile-llm-models-phi4-gemma-smollm',
      'voice-assistant-local-mobile-offline',
      'edge-ai-hardware-for-local-llms',
      'vla-models-robots-local-inference',
      'vlm-video-analytics-drones-edge',
      'on-device-ai-review',
      'runanywhere-review',
      'anythingllm-mobile-review',
      'chatty-mini-review',
      'layla-review',
      'llm-farm-review',
      'maid-review',
      'private-mind-review',
      'fullmoon-review',
      'memoryai-review',
      'laria-review',
      'chaterminal-review',
      'on-device-llm-review',
      'on-device-ai-translator-review',
      'llamatik-review',
      'castmates-review',
      'pajdo-review',
      'frankly-ai-review',
      'haplo-ai-review',
      'caelum-review',
      'lm-mini-review',
      'reins-review',
      'conduit-review',
      'phantasm-review',
      'compass-local-ai-review',
      'cloak-local-ai-review',
      'blorple-review',
      'ensu-review',
      'compactifai-app-review',
      'llm-hub-review',
      'lm-playground-review',
      'localmind-review',
      'localmindai-review',
      'kernelai-review',
      'tokforge-review',
      'local-ai-geetmark-review',
      'local-ai-mail-review',
      'pcai-photo-retouch-review',
      'honey-llm-review',
      'secret-ai-review',
      'llm-studio-go-review',
      'oscilla-review',
      'tina-review',
      'mlxhub-review',
      'local-ai-chat-pocket-review',
      'anyllm-review',
      'ollama-local-ai-review',
      'mlc-chat-review',
      'pocket-ai-review',
      'pocketpal-ai-review',
      'kai-9000-review',
      'private-llm-review',
      'rikkahub-review',
      'enclave-ai-review',
      'liquid-apollo-review',
      'noema-review',
      'ai-on-device-review',
      'google-ai-edge-gallery-review',
      'off-grid-ai-review',
      'chocky-review',
      'local-ai-huaxiaoman-review',
      'vanta-client-review',
      'paios-review',
      'toolneuron-review',
      'localai-apexcreator-review',
      'solair-ai-review',
      'oriveo-review',
      'ollitert-review',
      'lekh-ai-review',
      'colloqio-review',
      'swiftlm-review',
    ],
  },
  {
    id: 'productivity-tools',
    badge: 'Productivity & Knowledge Tools',
    question: 'Productivity Tools: How Do You Plug Local AI into Your Daily Workflow?',
    description: 'Obsidian, Logseq, Joplin integrations. Email/calendar automation. Replace Grammarly and Notion AI with local models. The full personal-knowledge-base stack for 10,000+ items.',
    colorBadge: 'bg-amber-50 text-amber-700 border-amber-200',
    colorDot: 'bg-amber-400',
    slugs: [
      'resuma-review',
      'applire-review',
      'destbreso-cv-generator-review',
      'applyjin-review',
      'escriptorium-review',
      'geti-review',
      'resume-matcher-review',
      'career-ops-review',
      'jadeai-review',
      'x-anylabeling-review',
      'ultrajournal-review',
      'local-ai-notes-review',
      'cogitae-review',
      'backglance-review',
      'toshllm-review',
      'screenmind-review',
      'uniquechat-review',
      'youcoded-review',
      'ratica-review',
      'janus-review',
      'click-n-translate-review',
      'ollama-client-review',
      'kaman-ai-translator-review',
      'synthadoc-review',
      'qtranslate-review',
      'pdfmathtranslate-next-review',
      'omni-review',
      'mibee-nvr-review',
      'kraken-review',
      'knovum-review',
      'dodari-review',
      'beetroot-review',
      'overtchat-review',
      'trex-review',
      'ohmyshot-review',
      'manga-image-translator-review',
      'dossier-review',
      'soup-review',
      'faiss-review',
      'megatron-lm-review',
      'colossalai-review',
      'deepspeed-review',
      'openmed-review',
      'ludwig-review',
      'litgpt-review',
      'digup-review',
      'axolotl-review',
      'kiss-translator-review',
      'easydict-review',
      'lunatranslator-review',
      'pdfmathtranslate-review',
      'oh-my-ppt-review',
      'ranuts-document-review',
      'lexicon-review',
      'grimoire-review',
      'nowen-note-review',
      'markra-review',
      'lumina-review',
      'translate-it-review',
      'pdf-craft-review',
      'snow-shot-review',
      'stranslate-review',
      'esearch-review',
      'read-frog-review',
      'koharu-review',
      'text-grab-review',
      'cotabby-review',
      'openmaic-review',
      'deeptutor-review',
      'omit-redact-review',
      'gptlocalhost-review',
      'chatz-review',
      'cellpose-review',
      'flymd-review',
      'pretype-review',
      'writeamp-review',
      'taskuary-review',
      'starcat-review',
      'orbi-review',
      'mattermost-agents-review',
      'sdmetrics-review',
      'seekerclaw-review',
      'lightning-pose-review',
      'ilastik-review',
      'rssbox-review',
      'sleap-review',
      'usertour-review',
      'agenta-review',
      'h2o-llm-studio-review',
      'trendradar-review',
      'fiftyone-review',
      'cvat-review',
      'label-studio-review',
      'local-llm-with-obsidian',
      'local-llm-with-logseq-and-joplin',
      'local-llm-personal-knowledge-base',
      'local-llm-email-and-calendar-automation',
      'replace-grammarly-notion-ai-with-local',
      'wechat-bot-local-llm-personal-assistant',
      'wechat-local-llm-integration',
      'khoj-ai-second-brain-review',
      'dayflow-review',
      'ai-notebook-review', 'vow-ask-your-files-review', 'compunity-review',
      'obsidian-logseq-ai-plugins',
      'second-me-review',
      'cognira-review',
      'unsloth-review',
      'llama-factory-review',
      'onetrainer-review',
      'siyuan-review',
      'logseq-review',
      'hillnote-review',
      'exprism-review',
      'solomd-review',
      'trilium-notes-review',
      'memex-review',
      'karakeep-review',
      'evershelf-review',
      'ai-file-sorter-review',
      'stratosort-review',
      'pixafind-review',
      'refto-review',
      'vostlinx-review',
      'linkwarden-review',
      'kuku-review',
      'feeds-fun-review',
      'blinko-review',
      'tolaria-review',
      'baserow-review',
      'nocodb-review',
      'surf-review',
      'translate-books-with-llms-review',
      'argos-translate-review',
      'immersive-translate-review',
      'chatwise-review',
      'libretranslate-review',
      'rikai-translate-review',
      'gamestringer-review',
      'lingarr-review',
      'linguister-review',
      'presenton-review',
      'genoffice-review',
      'onlyoffice-docs-review',
      'screenpipe-review',
      'remynd-review',
      'timesheetme-review',
      'dognugget-review',
      'reactive-resume-review',
      'labelme-review',
      'next-ai-draw-io-review',
      'inbox-zero-review',
      'thunderai-review',
      'inboxly-review',
      'pocketbot-review',
      'docspell-review',
      'taxhacker-review',
    ],
  },
  {
    id: 'voice-speech-multimodal',
    badge: 'Voice, Speech & Multimodal',
    question: 'Voice, Speech & Multimodal: How Do You Build a Fully Offline Voice and Vision Pipeline?',
    description: 'Local STT with whisper.cpp and faster-whisper. Local TTS with Piper, Coqui, and XTTS v2. Vision models (LLaVA, Llama 3.2 Vision) via Ollama. Full offline voice assistant builds and multimodal pipelines — no cloud microphone required.',
    colorBadge: 'bg-violet-50 text-violet-700 border-violet-200',
    colorDot: 'bg-violet-400',
    slugs: [
      'google-ai-edge-eloquent-review',
      'ostt-review',
      'huiyi-review',
      'local-transcriber-review',
      'kea-voice-review',
      'fully-local-transcribe-review',
      'vocaldi-review',
      'voiceflow-review',
      'braina-review',
      'oats-review',
      'vocatim-review',
      'viska-review',
      'thoth-ai-scribe-review',
      'scribekit-review',
      'private-transcriber-review',
      'basil-review',
      'ondia-review',
      'keysay-review',
      'clearminutes-review',
      'vocaphone-review',
      'voconly-review',
      'tuxtalk-review',
      'hyperwhisper-review',
      'typewhisper-review',
      'biscotti-review',
      'quobi-review',
      'hitoku-draft-review',
      'shiyin-review',
      'enviouswispr-review',
      'blitztext-review',
      'openwhisper-review',
      'diction-review',
      'captionshaper-review',
      'minuspod-review',
      'talat-review',
      'spokenly-review',
      'jestype-review',
      'plainsay-review',
      'nuxiva-review',
      'autodoc-review',
      'voltip-review',
      'arara-voice-review',
      'opensubs-review',
      'mirli-review',
      'heard-review',
      'cicada-review',
      'audioghost-ai-review',
      'sayit-review',
      'opentypeless-review',
      'voquill-review',
      'stenoai-review',
      'meeting-transcriber-review',
      'freestyle-review',
      'pandrator-review',
      'vocello-review',
      'mimvox-review',
      'wingman-ai-review',
      'isair-jarvis-review',
      'nomily-review',
      'vieneu-tts-review',
      'neuralnote-review',
      'waveprompt-review',
      'separatevocals-review',
      'vocal2midi-review',
      'autosubs-review',
      'openutau-review',
      'vexa-review',
      'openoats-review',
      'freeflow-review',
      'openless-review',
      'whispering-review',
      'opencreator-review',
      'yogurt-review',
      'hex-review',
      'funasr-review',
      'vidbee-review',
      'vocamac-review',
      'talkify-review',
      'openasr-review',
      'chordvox-review',
      'blurt-review',
      'neural-amp-modeler-review',
      'remiqora-review',
      'baocut-review',
      'tomoru-review',
      'transub-review',
      'whispaste-review',
      'mediachef-review',
      'delive-review',
      'audioscript-review',
      'muesli-review',
      'vocalinux-review',
      'hyprwhspr-review',
      'ebook2audiobook-review',
      'whisperx-review',
      'riffado-review',
      'dictus-desktop-review',
      'tts-webui-review',
      'whisperian-review',
      'whisper-mate-review',
      'voibe-review',
      'speechpulse-review',
      'speakup-review',
      'sonible-smarteq-review',
      'sonible-smartchain-review',
      'sonible-pure-unmask-review',
      'sonible-pure-level-review',
      'scrieb-review',
      'sandbook-review',
      'memo-ai-review',
      'hovor-review',
      'izotope-rx-review',
      'izotope-ozone-review',
      'izotope-neoverb-review',
      'izotope-nectar-review',
      'dictivo-review',
      'talk-dat-review',
      'holdspeak-review',
      'diariz-review',
      'audiobud-review',
      'voxkey-review',
      'transcribe-offline-review',
      'whisperstream-review',
      'writher-review',
      'audiototext-review',
      'local-whisper-stt-comparison',
      'local-vision-models-llava-ollama',
      'local-tts-voice-cloning-piper-coqui-xtts',
      'build-local-voice-assistant',
      'local-multimodal-pipeline-voice-vision-text',
      'dograh-review',
      'bark-tts-review',
      'murmur-review',
      'subwave-review',
      'subtitle-edit-review',
      'tero-subtitler-review',
      'home-assistant-assist-review',
      'llm-vision-review',
      'frigate-review',
      'frona-review',
      'docsgpt-review',
      'notely-voice-review',
      'voiceink-review',
      'superwhisper-review',
      'yap-dictation-review',
      'phorminx-review',
      'bloks-review',
      'vibe-transcribe-review',
      'transcribeit-review',
      'voxstudio-review',
      'open-wispr-review',
      'localtext2voice-review',
      'dictate-keyboard-review',
      'speakoflow-review',
      'futo-voice-input-review',
      'macparakeet-review',
      'dicta-actnow-review',
      'murmure-review',
      'voicetypr-review',
      'voxtmini-review',
      'smart-second-brain-review',
      'openchatcut-review',
      'miosub-review',
      'smartsub-review',
      'note-companion-review',
      'appflowy-review',
      'writeopia-review',
      'everywhere-review',
      'notegen-review',
      'airunner-review',
      'orcah-studio-review',
      'affine-review',
      'silverbullet-review',
      'docmost-review',
      'notediscovery-review',
      'pandawiki-review',
      'weknora-review',
      'nocobase-review',
      'budibase-review',
      'tooljet-review',
      'kady-review',
      'activepieces-review',
      'unstract-review',
      'pipeshub-review',
      'localsr-review',
      'mercury-cli-review',
      'localbrief-review',
      'vegaflow-review',
      'voik-review',
      'localdive-review',
      'media-search-review',
      'arden-review',
      'dux-review',
      'openflowkit-review',
      'kiln-review',
      'qownnotes-review',
      'grist-review',
      'netron-review',
      'pygpt-review',
      'kelivo-review',
      '5ire-review',
      'selene-review',
      'kangaroo-review',
      'codepilot-review',
      'row-bot-review',
      'chat2db-review',
      'pinokio-review',
      'scrypted-review',
      'openvoiceos-review',
      'best-local-tts-mac',
      'best-local-tts-nvidia-gpu',
      'best-local-tts-raspberry-pi',
      'best-tts-for-ollama',
      'chatterbox-vs-elevenlabs',
      'coqui-tts-review',
      'faster-whisper-review',
      'speechbrain-review',
      'voz-review',
      'idefics-review',
      'kokoro-vs-elevenlabs',
      'llava-review',
      'ollama-vision-models-review',
      'piper-tts-review',
      'piper-vs-chatterbox-tts',
      'piper-vs-kokoro-tts',
      'styletts-2-review',
      'whisper-cpp-review',
      'handy-review',
      'fluidvoice-review',
      'openwhispr-review',
      'voicebox-review',
      'fish-speech-review',
      'yovoice-review',
      'voicestudio-review',
      'audiosmith-review',
      'xtts-v2-review',
      'elevenlabs-vs-local-tts-piper-xtts',
      'voice-ai-writers-cloud-vs-local',
      'local-llm-voice-audio-compared',
      'best-local-ai-voice-agents',
      'best-local-ai-voice-assistants',
      'best-local-voice-cloning-apps-open-source',
      'best-local-voice-cloning-apps-for-windows',
      'best-local-voice-cloning-apps-for-mac',
      'best-local-ai-music-audio-apps-open-source',
      'best-local-ai-music-audio-apps-for-windows',
      'best-local-ai-music-audio-apps-for-mac',
      'best-local-text-to-speech-apps-open-source',
      'best-local-text-to-speech-apps-for-windows',
      'local-ai-meeting-notes-apps-compared',
      'local-ai-dictation-apps-compared',
      'local-ai-speech-to-text-apps-compared',
      'best-local-ai-meeting-notes-apps-open-source',
      'best-local-ai-meeting-notes-apps-for-windows',
      'best-local-ai-meeting-notes-apps-for-mac',
      'best-local-ai-meeting-notes-apps-for-iphone',
      'best-offline-dictation-apps-for-windows',
      'best-offline-dictation-apps-for-mac',
      'best-offline-dictation-apps-for-iphone',
      'best-offline-dictation-apps-for-android',
      'best-offline-speech-to-text-apps-for-windows',
      'best-offline-speech-to-text-apps-for-mac',
      'best-offline-speech-to-text-apps-for-iphone',
      'best-local-voice-cloning-apps',
      'best-local-ai-music-audio-apps',
      'best-local-text-to-speech-apps',
      'best-local-ai-meeting-notes-apps',
      'best-offline-dictation-apps',
      'best-offline-speech-to-text-apps',
      'macwhisper-review',
      'buzz-captions-review',
      'aquavoice-review',
      'meetily-review',
      'aloe-scribe-review',
      'openscribe-review',
      'note67-review',
      'voicely-review',
      'applio-review',
      'anarlog-review',
      'humla-review',
      'perfect-memory-review',
      'funclip-review',
      'openai-edge-tts-review',
      'parlor-review',
      'izwi-review',
      'parrot-review',
      'transcriptionsuite-review',
      'whisper-notes-review',
      'aiko-review',
      'rescript-review',
      'minutes-review',
      'doodlenote-review',
      'sokuji-review',
      'amical-review',
      'univocal-review',
      'sprich-review',
      'weesper-neon-flow-review',
      'dictaflow-review',
      'heynixi-review',
      'ghosty-notes-review',
      'prokoll-review',
      'akatheon-review',
      'weesper-transcribe-review',
      'whispy-review',
      'sablate-review',
      'meetini-review',
      'wafflenote-review',
      'thunai-edge-review',
      'loyal-ai-review',
      'lyonesse-review',
      'willow-inference-server-review',
      'ultimate-vocal-remover-review',
      'pyvideotrans-review',
      'videolingo-review',
    ],
  },
  {
    id: 'image-video-generation',
    badge: 'Image & Video Generation',
    question: 'Image & Video Generation: Which Local Models Create Visuals Offline?',
    description: 'Stable Diffusion, Flux, and ComfyUI running entirely on your own GPU — no cloud queue, no per-image cost, no content filters. Local image and video generation compared for speed, VRAM requirements, and output quality, including which open video models are actually usable in 2026.',
    colorBadge: 'bg-pink-50 text-pink-700 border-pink-200',
    colorDot: 'bg-pink-400',
    slugs: [
      'fastsurfer-review',
      'ai-playground-review',
      'sdnext-review',
      'ia-locale-facile-studio-review',
      'localpix-review',
      'conjure-review',
      'kokon-review',
      'mold-review',
      'mix-studio-review',
      'cutawan-review',
      'frameshift-review',
      'vapourkit-review',
      'phasyn-studio-review',
      'lumio-review',
      'waifu2x-extension-gui-review',
      'iv-studio-review',
      'superpicky-review',
      'localminidrama-review',
      'sdai-review',
      'nodetool-review',
      'lichtfeld-studio-review',
      'ltx-desktop-review',
      'arcreel-review',
      'kdenlive-review',
      'autoclip-review',
      'rapidraw-review',
      'darktable-review',
      'nextgenup-review',
      'rembrandt-review',
      'rollfilm-review',
      'calibraw-review',
      'local-lens-review',
      'pictopy-review',
      'the-anime-scripter-review',
      'openscreen-review',
      'rembg-review',
      'shotcut-review',
      'hyperframes-review',
      'concat-review',
      'moneyprinterturbo-review',
      'videoproc-converter-ai-review',
      'crisp-video-review',
      'radiant-photo-review',
      'photolife-review',
      'digikam-review',
      'avclabs-photo-enhancer-review',
      'local-ai-video-generation-vs-cloud',
      'local-ai-image-generation-vs-cloud',
      'automatic1111-review',
      'comfyui-review',
      'pixlstash-review',
      'photoprism-review',
      'photoview-review',
      'librephotos-review',
      'pictaria-server-review',
      'ente-photos-review',
      'immich-review',
      'photonix-review',
      'trailsnap-review',
      'meme-search-review',
      'facet-review',
      'home-gallery-review',
      'excire-foto-review',
      'mylio-photos-review',
      'acdsee-photo-studio-ultimate-review',
      'photomator-review',
      'luminar-neo-review',
      'aftershoot-review',
      'pixelmator-pro-review',
      'on1-photo-raw-review',
      'tonfotos-review',
      'controlnet-review',
      'draw-things-review',
      'genva-review',
      'fooocus-review',
      'invokeai-review',
      'modly-review',
      'krita-ai-diffusion-review',
      'open-generative-ai-review',
      'real-esrgan-ai-image-upscaler-review',
      'chainner-review',
      'topaz-photo-review',
      'topaz-video-review',
      'upscayl-review',
      'topaz-gigapixel-review',
      'unbagrnd-review',
      'alh-pro-review',
      'stable-diffusion-review',
      'stableswarmui-review',
      'animatediff-video-generation-guide',
      'local-llm-images-video-compared',
      'local-ai-subtitles-dubbing-compared',
      'best-local-subtitle-dubbing-apps-open-source',
      'best-local-subtitle-dubbing-apps-for-windows',
      'best-local-subtitle-dubbing-apps-for-mac',
      'best-local-video-generation-apps-for-windows',
      'local-ai-photo-libraries-compared',
      'best-local-ai-photo-libraries-for-windows',
      'best-local-photo-editing-upscaling-apps-for-windows',
      'best-local-photo-editing-upscaling-apps-for-mac',
      'best-local-image-generation-apps-for-mac',
      'best-local-ai-photo-libraries-for-mac',
      'best-local-video-generation-apps',
      'best-local-subtitle-dubbing-apps',
      'best-local-ai-photo-libraries',
      'best-local-photo-editing-upscaling-apps',
      'best-local-image-generation-apps',
      'local-ai-video-editing-compared',
      'best-local-ai-video-editing-apps-open-source',
      'best-local-ai-video-editing-apps-for-windows',
      'best-local-ai-video-editing-apps-for-mac',
      'best-local-ai-video-editing-apps',
      'local-ai-translation-apps-compared',
      'best-offline-translation-apps-open-source',
      'best-offline-translation-apps-for-windows',
      'best-offline-translation-apps-for-mac',
      'best-offline-translation-apps',
      'local-ai-browser-sidebars-compared',
      'best-local-ai-browser-assistants',
      'local-ai-chat-with-data-compared',
      'best-local-ai-chat-with-data-apps',
      'local-ai-writing-document-apps-compared',
      'best-local-ai-resume-builders',
      'best-local-ai-writing-apps-for-windows',
      'best-local-ai-writing-apps-for-mac',
      'best-local-ai-writing-apps',
      'local-ai-camera-smart-home-compared',
      'best-local-ai-smart-home-apps',
      'best-local-ai-security-camera-apps',
      'local-ai-photo-editing-upscaling-compared',
      'diffusionbee-review',
      'diffusionbear-review',
      'amuse-review',
      'stability-matrix-review',
      'davinci-resolve-studio-review',
      'guaardvark-review',
      'phosphene-review',
      'easy-diffusion-review',
      'stable-diffusion-forge-review',
      'short-video-factory-review',
      'radiant-canvas',
      'ai-cutoutwerk-review',
      'openmontage-review',
      'cozyclay-review',
      'fablecut-review',
      'openshorts-review',
    ],
  },
  {
    id: 'enterprise-compliance',
    badge: 'Enterprise & Compliance',
    question: 'Enterprise & Compliance: What Do Companies Need to Deploy Local AI Safely?',
    description: 'Identity and access controls for agentic AI, call-center and helpdesk deployments, and shadow AI governance by company size. Covers US state employment-law compliance, who owns the IP in AI-generated content, and how cloud GPU vendors compare for AI companies that still need scale beyond on-premise hardware.',
    colorBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    colorDot: 'bg-indigo-400',
    slugs: [
      'best-cloud-gpu-providers',
      'runpod-review',
      'vast-ai-review',
      'clore-ai-review',
      'novita-ai-review',
      'vultr-digitalocean-upcloud-gpu-cloud',
      'gpu-server-hosting-cudo-cherry-database-mart',
      'agentic-ai-security-identity-access',
      'best-local-llms-customer-support-call-centers-enterprise',
      'enterprise-chatbot-deployment-helpdesk-hr-bots',
      'shadow-ai-controls-by-company-size',
      'us-state-ai-employment-laws-compliance',
      'ai-generated-content-ip-risk',
      'digitalocean-vs-aws-cloud-for-ai-companies',
    ],
  },
]

// ─── LOCALIZED HUB CONTENT ────────────────────────────────────────────────

type HubFaq = { q: string; a: string }

// DE theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_DE: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: 'Übersicht & Referenz',
    question: 'Übersicht & Referenz: Wo starten Sie im lokalen LLM-Ökosystem?',
    description: 'Ein Verzeichnis aller lokalen LLM-Tools — Runtimes, Desktop-Apps, Web-UIs, Coding-Assistenten, RAG-Systeme, Agenten-Frameworks, Sprach- und Multimodal-Tools, Mobile und Produktivitäts-Plugins. Die „Was gibt es"-Karte, bevor Sie sich für einen Stack entscheiden.',
  },
  {
    badge: 'Einfachste Desktop-Apps',
    question: 'Einfachste Desktop-Apps: Welche lokale KI-App sollten Sie zuerst installieren?',
    description: 'ChatGPT-ähnliche Apps, die Sie herunterladen und direkt starten. Kein Terminal erforderlich. Unser empfohlener Einstieg für Einsteiger. LM Studio, Jan und GPT4All im direkten Vergleich für Geschwindigkeit, Benutzerfreundlichkeit und Datenschutz.',
  },
  {
    badge: 'RAG & Dokument-Chat',
    question: 'RAG & Dokument-Chat: Wie sprechen Sie lokal mit Ihren eigenen PDFs?',
    description: 'Persönliche Wissensdatenbanken, die auf Ihrem eigenen Gerät indexiert und durchsucht werden. AnythingLLM, PrivateGPT und Open WebUI an echten Korpora getestet. Embedding-Modell-Empfehlungen für rechtliche, wissenschaftliche und technische Inhalte.',
  },
  {
    badge: 'Coding-Assistenten',
    question: 'Coding-Assistenten: Kann ein lokales LLM wirklich GitHub Copilot ersetzen?',
    description: 'Continue.dev, Cline, Aider und Qwen3-Coder im Benchmark gegen GitHub Copilot an echten Next.js-, Python- und Rust-Projekten. Kostenrechnung, Setup-Anleitungen und ehrliche Einschätzungen zu Qualitätsunterschieden.',
  },
  {
    badge: 'Lokale KI-Agenten & Tool-Nutzung',
    question: 'Lokale KI-Agenten & Tool-Nutzung: Welche Workflows funktionieren wirklich ohne die Cloud?',
    description: 'MCP, Tool-Calling, autonome Agenten — die Grenze von 2026. Ehrliche Berichte darüber, was zuverlässig läuft (und was noch scheitert). Zapier durch selbst gehostete Agenten ersetzen, dazu Muster für Anforderungen des EU-Datenschutzrechts.',
  },
  {
    badge: 'Kreativ & Roleplay',
    question: 'Kreativ & Roleplay: Welche lokalen Modelle schreiben wie ein Mensch?',
    description: 'Fiktion, Dialoge, Weltenbau, Drehbücher — an über 50 kreativen Prompts getestet. SillyTavern vs. Agnai vs. RisuAI für Charakterarbeit. Die ehrliche Einschätzung zu unzensierten Modellen für legitimes kreatives Schreiben.',
  },
  {
    badge: 'Mobile & Edge LLMs',
    question: 'Mobile & Edge LLMs: Kann man auf dem Smartphone echte KI offline betreiben?',
    description: 'iPhone, Android, iPad, Pixel — an echten Geräten in 2026 getestet. Phi-4 Mini, Gemma 3 4B, SmolLM im Benchmark für Geschwindigkeit und Qualität. Sprachassistenten und Whisper-basierte Offline-Pipelines.',
  },
  {
    badge: 'Produktivität & Wissenswerkzeuge',
    question: 'Produktivität: Wie integrieren Sie lokale KI in Ihren Arbeitsalltag?',
    description: 'Obsidian-, Logseq- und Joplin-Integrationen. E-Mail- und Kalender-Automatisierung. Grammarly und Notion AI durch lokale Modelle ersetzen. Der vollständige Personal-Knowledge-Base-Stack für über 10.000 Einträge.',
  },
  {
    badge: 'Sprache, Spracheingabe & Multimodal',
    question: 'Sprache & Multimodal: Wie bauen Sie eine vollständig offline betriebene Sprach- und Vision-Pipeline?',
    description: 'Lokale Spracherkennung mit whisper.cpp und faster-whisper. Lokale Sprachsynthese mit Piper, Coqui und XTTS v2. Vision-Modelle (LLaVA, Llama 3.2 Vision) via Ollama. Vollständige Offline-Sprachassistenten und multimodale Pipelines — ohne Cloud-Mikrofon.',
  },
  {
    badge: 'Bild- & Videogenerierung',
    question: 'Bild- & Videogenerierung: Welche lokalen Modelle erstellen Visuals offline?',
    description: 'Stable Diffusion, Flux und ComfyUI, die vollständig auf der eigenen GPU laufen — keine Cloud-Warteschlange, keine Kosten pro Bild, keine Inhaltsfilter. Lokale Bild- und Videogenerierung im Vergleich zu Geschwindigkeit, VRAM-Anforderungen und Ausgabequalität, einschließlich welcher offenen Videomodelle 2026 tatsächlich nutzbar sind.',
  },
  {
    badge: 'Enterprise & Compliance',
    question: 'Enterprise & Compliance: Was brauchen Unternehmen für einen sicheren Einsatz lokaler KI?',
    description: 'Identitäts- und Zugriffskontrollen für agentenbasierte KI, Call-Center- und Helpdesk-Einsätze sowie Shadow-AI-Governance nach Unternehmensgröße. Behandelt die Einhaltung US-bundesstaatlicher Arbeitsrechtsvorgaben, die Frage, wem die Rechte an KI-generierten Inhalten gehören, und den Vergleich von Cloud-GPU-Anbietern für KI-Unternehmen, die über lokale Hardware hinaus skalieren müssen.',
  },
]

const HUB_THEME_TEXT_FR: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: 'Aperçu & Référence',
    question: 'Aperçu & Référence : Par Où Commencer dans l\'Écosystème des LLMs Locaux ?',
    description: 'Un annuaire de tous les outils LLM locaux — runtimes, applications de bureau, interfaces web, assistants de codage, systèmes RAG, frameworks d\'agents, outils vocaux/multimodaux, mobile et plugins de productivité. La carte « ce qui existe » avant de vous engager sur un stack.',
  },
  {
    badge: 'Applications de Bureau Les Plus Simples',
    question: 'Applications de Bureau Les Plus Simples : Quelle Application IA Locale Devriez-vous Installer en Premier ?',
    description: 'Applications de type ChatGPT que vous téléchargez et exécutez. Pas de terminal requis. Le point de départ que nous recommandons aux débutants. LM Studio, Jan et GPT4All testés côte à côte pour la vitesse, l\'UX et la confidentialité.',
  },
  {
    badge: 'RAG & Chat de Documents',
    question: 'RAG & Chat de Documents : Comment Parlez-vous Localement à Vos Propres PDFs ?',
    description: 'Bases de connaissances personnelles indexées et interrogées sur votre propre appareil. AnythingLLM, PrivateGPT et Open WebUI testés sur des corpus réels. Choix de modèles d\'embedding pour le contenu juridique, de recherche et technique.',
  },
  {
    badge: 'Assistants de Codage',
    question: 'Assistants de Codage : Un LLM Local Peut-il Vraiment Remplacer GitHub Copilot ?',
    description: 'Continue.dev, Cline, Aider et Qwen3-Coder benchmarkés contre GitHub Copilot sur de vrais projets Next.js, Python et Rust. Calculs de coûts, guides de configuration et évaluations honnêtes des écarts de qualité.',
  },
  {
    badge: 'Agents IA Locaux & Tool-Calling',
    question: 'Agents IA Locaux & Tool-Calling : Quels Workflows Fonctionnent Vraiment Sans le Cloud ?',
    description: 'MCP, tool-calling, agents autonomes — la frontière 2026. Rapports honnêtes sur ce qui fonctionne fiablement (et ce qui échoue encore). Remplacez Zapier par des agents auto-hébergés, avec des modèles adaptés aux exigences européennes de protection des données.',
  },
  {
    badge: 'Créatif & Roleplay',
    question: 'Créatif & Roleplay : Quels Modèles Locaux Écrivent Comme un Humain ?',
    description: 'Fiction, dialogues, worldbuilding, scénarios — testés sur 50+ prompts créatifs. SillyTavern vs Agnai vs RisuAI pour le travail de personnage. Avis honnête sur les modèles non censurés pour l\'écriture créative légitime.',
  },
  {
    badge: 'LLMs Mobiles & Edge',
    question: 'LLMs Mobiles & Edge : Pouvez-vous Vraiment Exécuter une IA Réelle Hors Ligne sur un Téléphone ?',
    description: 'iPhone, Android, iPad, Pixel — testés sur de vrais appareils en 2026. Phi-4 Mini, Gemma 3 4B, SmolLM benchmarkés pour la vitesse et la qualité. Assistants vocaux et pipelines hors ligne basés sur Whisper.',
  },
  {
    badge: 'Productivité & Outils de Connaissance',
    question: 'Productivité : Comment Intégrez-vous l\'IA Locale dans Votre Workflow Quotidien ?',
    description: 'Intégrations Obsidian, Logseq et Joplin. Automatisation des emails et des calendriers. Remplacez Grammarly et Notion AI par des modèles locaux. Stack complet de base de connaissances personnelle pour 10 000+ entrées.',
  },
  {
    badge: 'Voix, Parole & Multimodal',
    question: 'Voix & Multimodal : Comment Construire un Pipeline Complet de Parole et de Vision Hors Ligne ?',
    description: 'Reconnaissance vocale locale avec whisper.cpp et faster-whisper. Synthèse vocale locale avec Piper, Coqui et XTTS v2. Modèles de vision (LLaVA, Llama 3.2 Vision) via Ollama. Assistants vocaux hors ligne complets et pipelines multimodaux — pas de microphone cloud.',
  },
  {
    badge: 'Génération d\'Images & de Vidéos',
    question: 'Génération d\'Images & de Vidéos : Quels Modèles Locaux Créent des Visuels Hors Ligne ?',
    description: 'Stable Diffusion, Flux et ComfyUI fonctionnant entièrement sur votre propre GPU — pas de file d\'attente cloud, pas de coût par image, pas de filtres de contenu. Génération locale d\'images et de vidéos comparée en termes de vitesse, d\'exigences VRAM et de qualité de sortie, y compris quels modèles vidéo ouverts sont réellement utilisables en 2026.',
  },
  {
    badge: 'Entreprise & Conformité',
    question: 'Entreprise & Conformité : De Quoi les Entreprises Ont-elles Besoin pour Déployer l\'IA Locale en Toute Sécurité ?',
    description: 'Contrôles d\'identité et d\'accès pour l\'IA agentique, déploiements en centres d\'appels et helpdesk, et gouvernance du shadow AI selon la taille de l\'entreprise. Couvre la conformité aux lois du travail des États américains, la question de savoir qui détient les droits de propriété intellectuelle sur le contenu généré par IA, et une comparaison des fournisseurs de GPU cloud pour les entreprises d\'IA ayant besoin de scaler au-delà du matériel sur site.',
  },
]

// JA theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_JA: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: '概要 & リファレンス',
    question: '概要 & リファレンス：ローカルLLMエコシステムのどこから始めますか？',
    description: 'すべてのローカルLLMツールのディレクトリ — ランタイム、デスクトップアプリ、Web UI、コーディングアシスタント、RAGシステム、エージェントフレームワーク、音声/マルチモーダル、モバイル、生産性プラグイン。スタックにコミットする前の「何が存在するか」マップ。',
  },
  {
    badge: '最も簡単なデスクトップアプリ',
    question: '最も簡単なデスクトップアプリ：最初にインストールすべきローカルAIアプリはどれですか？',
    description: 'ChatGPT風アプリをダウンロードして実行。ターミナルは不要です。初心者におすすめの入口です。LM Studio、Jan、GPT4Allを速度、UX、プライバシーについて並べて比較。',
  },
  {
    badge: 'RAG & ドキュメントチャット',
    question: 'RAG & ドキュメントチャット：あなた独自のPDFをローカルでチャットするにはどうしますか？',
    description: '自分のデバイス上でインデックス化・検索する個人知識ベース。AnythingLLM、PrivateGPT、Open WebUIを実際のコーパスでテスト。法律、研究、技術コンテンツ向けの埋め込みモデルピック。',
  },
  {
    badge: 'コーディングアシスタント',
    question: 'コーディングアシスタント：ローカルLLMは本当にGitHub Copilotを置き換えることができるか？',
    description: 'Continue.dev、Cline、Aider、Qwen3-Coderを実際のNext.js、Python、RustプロジェクトでGitHub Copilotとベンチマーク。コスト計算、セットアップガイド、品質ギャップについての誠実な判定。',
  },
  {
    badge: 'ローカルAIエージェント & ツール呼び出し',
    question: 'ローカルAIエージェント & ツール呼び出し：クラウドなしで実際に機能するワークフローはどれですか？',
    description: 'MCP、ツール呼び出し、自律エージェント — 2026年のフロンティア。何が確実に実行され、何がまだ失敗しているかについての誠実なレポート。Zapierをセルフホスト型エージェントに置き換える方法と、EUのデータ保護要件に対応するためのパターン。',
  },
  {
    badge: 'クリエイティブ & ロールプレイ',
    question: 'クリエイティブ & ロールプレイ：どのローカルモデルが人間のように書きますか？',
    description: 'フィクション、対話、世界観構築、脚本 — 50以上のクリエイティブプロンプトでテスト。キャラクター作成用のSillyTavern vs Agnai vs RisuAI。正当なクリエイティブライティングのための検閲されていないモデルについての誠実な意見。',
  },
  {
    badge: 'モバイル & エッジLLM',
    question: 'モバイル & エッジLLM：スマートフォンで本当にオフラインAIを実行できますか？',
    description: 'iPhone、Android、iPad、Pixel — 2026年の実デバイスでテスト。Phi-4 Mini、Gemma 3 4B、SmolLMを速度と品質についてベンチマーク。音声アシスタントとWhisperベースのオフラインパイプライン。',
  },
  {
    badge: '生産性 & ナレッジツール',
    question: '生産性：ローカルAIを日々のワークフローにどのように組み込みますか？',
    description: 'Obsidian、Logseq、Joplin統合。メール/カレンダー自動化。Grammarly と Notion AI をローカルモデルで置き換える。10,000以上のアイテムに対応する完全なパーソナルナレッジベーススタック。',
  },
  {
    badge: '音声、スピーチ & マルチモーダル',
    question: '音声 & マルチモーダル：完全にオフラインの音声とビジョンパイプラインをどのように構築しますか？',
    description: 'whisper.cpp と faster-whisper によるローカル音声認識。Piper、Coqui、XTTS v2 によるローカル音声合成。LLaVA、Llama 3.2 Vision via Ollama などのビジョンモデル。完全なオフライン音声アシスタント構築とマルチモーダルパイプライン — クラウドマイクは不要。',
  },
  {
    badge: '画像・動画生成',
    question: '画像・動画生成：どのローカルモデルがオフラインでビジュアルを作成しますか？',
    description: 'Stable Diffusion、Flux、ComfyUIを自分のGPUだけで完全に実行 — クラウドの待ち行列なし、画像ごとのコストなし、コンテンツフィルターなし。速度、VRAM要件、出力品質についてローカル画像・動画生成を比較し、2026年に実際に使えるオープン動画モデルも紹介。',
  },
  {
    badge: 'エンタープライズ & コンプライアンス',
    question: 'エンタープライズ & コンプライアンス：企業が安全にローカルAIを導入するために必要なことは？',
    description: 'エージェント型AIのアイデンティティとアクセス制御、コールセンター/ヘルプデスク導入、企業規模別のシャドーAIガバナンスを扱います。米国州レベルの雇用法コンプライアンス、AI生成コンテンツの知的財産権の帰属、オンプレミスを超えてスケールが必要なAI企業向けクラウドGPUベンダーの比較も含みます。',
  },
]

// ZH theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_ZH: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: '概览 & 参考',
    question: '概览 & 参考：在本地LLM生态系统中从何处开始？',
    description: '所有值得了解的本地LLM工具目录 — 运行时、桌面应用、Web UI、编码助手、RAG系统、代理框架、语音/多模态、移动和生产力插件。确定堆栈之前的"存在什么"地图。',
  },
  {
    badge: '最简单的桌面应用',
    question: '最简单的桌面应用：您应该首先安装哪个本地AI应用？',
    description: '您下载并运行的ChatGPT风应用。无需终端。我们推荐给初学者的入门选择。LM Studio、Jan和GPT4All在速度、用户体验和隐私方面并排测试。',
  },
  {
    badge: 'RAG & 文档对话',
    question: 'RAG & 文档对话：您如何在本地与自己的PDF进行交谈？',
    description: '在你自己的设备上建立索引和检索的个人知识库。AnythingLLM、PrivateGPT和Open WebUI在真实语料库中测试。法律、研究和技术内容的嵌入模型选择。',
  },
  {
    badge: '编码助手',
    question: '编码助手：本地LLM真的能替代GitHub Copilot吗？',
    description: 'Continue.dev、Cline、Aider和Qwen3-Coder在真实Next.js、Python和Rust项目上与GitHub Copilot基准。成本计算、设置指南和对质量差距的诚实评价。',
  },
  {
    badge: '本地AI代理 & 工具调用',
    question: '本地AI代理 & 工具调用：哪些工作流在没有云的情况下真正有效？',
    description: 'MCP、工具调用、自主代理 — 2026年前沿。诚实报告什么可靠运行（什么仍然失败）。用自托管代理替代Zapier，以及应对欧盟数据保护要求的模式。',
  },
  {
    badge: '创意 & 角色扮演',
    question: '创意 & 角色扮演：哪些本地模型写得像人类？',
    description: '虚构、对话、世界构建、剧本 — 在50多个创意提示上测试。SillyTavern vs Agnai vs RisuAI用于角色创作。关于正当创意写作未审查模型的诚实看法。',
  },
  {
    badge: '移动 & 边缘LLM',
    question: '移动 & 边缘LLM：您能在手机上真正离线运行真正的AI吗？',
    description: 'iPhone、Android、iPad、Pixel — 在2026年真实设备上测试。Phi-4 Mini、Gemma 3 4B、SmolLM在速度和质量上的基准。语音助手和基于Whisper的离线管道。',
  },
  {
    badge: '生产力 & 知识工具',
    question: '生产力：您如何将本地AI集成到日常工作流程中？',
    description: 'Obsidian、Logseq、Joplin集成。电子邮件/日历自动化。用本地模型替代Grammarly和Notion AI。10,000+项目的完整个人知识库堆栈。',
  },
  {
    badge: '语音、语言 & 多模态',
    question: '语音 & 多模态：您如何构建完全离线的语音和视觉管道？',
    description: '使用whisper.cpp和faster-whisper的本地STT。使用Piper、Coqui和XTTS v2的本地TTS。LLaVA、Llama 3.2 Vision via Ollama等视觉模型。完整离线语音助手构建和多模态管道 — 无云麦克风。',
  },
  {
    badge: '图像与视频生成',
    question: '图像与视频生成：哪些本地模型可以离线创建视觉内容？',
    description: 'Stable Diffusion、Flux 和 ComfyUI 完全在您自己的 GPU 上运行 — 无需云端排队，无按图收费，无内容过滤。比较本地图像与视频生成在速度、显存需求和输出质量方面的差异，包括2026年哪些开源视频模型真正可用。',
  },
  {
    badge: '企业与合规',
    question: '企业与合规：企业安全部署本地AI需要什么？',
    description: '涵盖代理式AI的身份与访问控制、呼叫中心与服务台部署、按企业规模划分的影子AI治理。还涉及美国各州就业法合规、AI生成内容的知识产权归属，以及需要超越本地硬件规模扩展的AI企业在云GPU厂商之间的比较。',
  },
]

// ES theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_ES: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: 'Descripción General y Referencia',
    question: 'Descripción General y Referencia: ¿Por Dónde Empiezas en el Ecosistema de LLMs Locales?',
    description: 'Un directorio de todas las herramientas LLM locales que vale la pena conocer — runtimes, aplicaciones de escritorio, interfaces web, asistentes de código, sistemas RAG, frameworks de agentes, herramientas de voz/multimodal, móvil y plugins de productividad. El mapa de "qué existe" antes de comprometerse con un stack.',
  },
  {
    badge: 'Aplicaciones de Escritorio Más Fáciles',
    question: 'Aplicaciones de Escritorio Más Fáciles: ¿Cuál Debería Ser Tu Primera Aplicación de IA Local?',
    description: 'Aplicaciones tipo ChatGPT que descargas y ejecutas. Sin terminal requerido. El punto de partida que recomendamos para principiantes. LM Studio, Jan y GPT4All probadas lado a lado para velocidad, UX y privacidad.',
  },
  {
    badge: 'RAG y Chat de Documentos',
    question: 'RAG y Chat de Documentos: ¿Cómo Hablas Localmente con Tus Propios PDFs?',
    description: 'Bases de conocimiento personales que se indexan y consultan en tu propio dispositivo. AnythingLLM, PrivateGPT y Open WebUI probadas en corpus reales. Selecciones de modelos de embedding para contenido legal, investigativo y técnico.',
  },
  {
    badge: 'Asistentes de Código',
    question: 'Asistentes de Código: ¿Puede un LLM Local Realmente Reemplazar GitHub Copilot?',
    description: 'Continue.dev, Cline, Aider y Qwen3-Coder comparados con GitHub Copilot en proyectos reales de Next.js, Python y Rust. Matemática de costos, guías de configuración y veredictos honestos sobre brechas de calidad.',
  },
  {
    badge: 'Agentes de IA Locales y Tool-Calling',
    question: 'Agentes de IA Locales y Tool-Calling: ¿Qué Flujos de Trabajo Realmente Funcionan sin la Nube?',
    description: 'MCP, tool-calling, agentes autónomos — la frontera de 2026. Reportes honestos sobre qué se ejecuta confiablemente (y qué aún falla). Reemplaza Zapier con agentes autoalojados, además de patrones para los requisitos europeos de protección de datos.',
  },
  {
    badge: 'Creativo y Roleplay',
    question: 'Creativo y Roleplay: ¿Cuáles Modelos Locales Escriben como Humanos?',
    description: 'Ficción, diálogos, worldbuilding, guiones — probados en 50+ prompts creativos. SillyTavern vs Agnai vs RisuAI para trabajo de personajes. El veredicto honesto sobre modelos sin censura para escritura creativa legítima.',
  },
  {
    badge: 'LLMs Móviles y Edge',
    question: 'LLMs Móviles y Edge: ¿Puedes Realmente Ejecutar IA Real Offline en un Teléfono?',
    description: 'iPhone, Android, iPad, Pixel — probados en dispositivos reales en 2026. Phi-4 Mini, Gemma 3 4B, SmolLM comparados para velocidad y calidad. Asistentes de voz y pipelines offline basados en Whisper.',
  },
  {
    badge: 'Productividad y Herramientas de Conocimiento',
    question: 'Productividad: ¿Cómo Integras IA Local en Tu Flujo de Trabajo Diario?',
    description: 'Integraciones con Obsidian, Logseq y Joplin. Automatización de email y calendario. Reemplaza Grammarly y Notion AI con modelos locales. Stack completo de base de conocimiento personal para 10,000+ entradas.',
  },
  {
    badge: 'Voz, Habla y Multimodal',
    question: 'Voz y Multimodal: ¿Cómo Construyes un Pipeline Completo de Voz y Visión Offline?',
    description: 'STT local con whisper.cpp y faster-whisper. Síntesis de voz local con Piper, Coqui y XTTS v2. Modelos de visión (LLaVA, Llama 3.2 Vision) vía Ollama. Asistentes de voz completamente offline y pipelines multimodales — sin micrófono en la nube.',
  },
  {
    badge: 'Generación de Imágenes y Video',
    question: 'Generación de Imágenes y Video: ¿Qué Modelos Locales Crean Contenido Visual Offline?',
    description: 'Stable Diffusion, Flux y ComfyUI ejecutándose completamente en tu propia GPU — sin cola en la nube, sin costo por imagen, sin filtros de contenido. Generación local de imágenes y video comparada en velocidad, requisitos de VRAM y calidad de salida, incluyendo qué modelos de video abiertos son realmente utilizables en 2026.',
  },
  {
    badge: 'Empresa y Cumplimiento',
    question: 'Empresa y Cumplimiento: ¿Qué Necesitan las Empresas para Implementar IA Local de Forma Segura?',
    description: 'Controles de identidad y acceso para IA agéntica, implementaciones en centros de llamadas y helpdesk, y gobernanza de shadow AI según el tamaño de la empresa. Cubre el cumplimiento de las leyes laborales estatales de EE. UU., quién posee la propiedad intelectual del contenido generado por IA, y una comparación de proveedores de GPU en la nube para empresas de IA que necesitan escalar más allá del hardware local.',
  },
]

// PT theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_PT: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: 'Visão Geral e Referência',
    question: 'Visão Geral e Referência: Por Onde Começar no Ecossistema de LLMs Locais?',
    description: 'Um diretório de todas as ferramentas de LLM local que valem a pena conhecer — runtimes, apps de desktop, interfaces web, assistentes de código, sistemas RAG, frameworks de agentes, ferramentas de voz/multimodal, mobile e plugins de produtividade. O mapa do "o que existe" antes de você se comprometer com um stack.',
  },
  {
    badge: 'Apps de Desktop Mais Fáceis',
    question: 'Apps de Desktop Mais Fáceis: Qual App de IA Local Você Deve Instalar Primeiro?',
    description: 'Apps tipo ChatGPT que você baixa e roda. Sem terminal. O ponto de partida que recomendamos para iniciantes. LM Studio, Jan e GPT4All testados lado a lado em velocidade, UX e privacidade.',
  },
  {
    badge: 'RAG e Chat com Documentos',
    question: 'RAG e Chat com Documentos: Como Você Conversa Localmente com Seus Próprios PDFs?',
    description: 'Bases de conhecimento pessoais indexadas e consultadas no seu próprio dispositivo. AnythingLLM, PrivateGPT e Open WebUI testados em corpora reais. Escolhas de modelos de embedding para conteúdo jurídico, de pesquisa e técnico.',
  },
  {
    badge: 'Assistentes de Código',
    question: 'Assistentes de Código: Um LLM Local Pode Realmente Substituir o GitHub Copilot?',
    description: 'Continue.dev, Cline, Aider e Qwen3-Coder testados contra o GitHub Copilot em projetos reais de Next.js, Python e Rust. Cálculo de custos, guias de configuração e veredictos honestos sobre diferenças de qualidade.',
  },
  {
    badge: 'Agentes de IA Locais e Tool-Calling',
    question: 'Agentes de IA Locais e Tool-Calling: Quais Fluxos de Trabalho Realmente Funcionam sem a Nuvem?',
    description: 'MCP, tool-calling, agentes autônomos — a fronteira de 2026. Relatos honestos sobre o que roda de forma confiável (e o que ainda falha). Substituir o Zapier por agentes auto-hospedados, além de padrões para os requisitos europeus de proteção de dados.',
  },
  {
    badge: 'Criativo e Roleplay',
    question: 'Criativo e Roleplay: Quais Modelos Locais Escrevem Como um Humano?',
    description: 'Ficção, diálogos, worldbuilding, roteiros — testados em mais de 50 prompts criativos. SillyTavern vs Agnai vs RisuAI para trabalho de personagens. O veredicto honesto sobre modelos sem censura para escrita criativa legítima.',
  },
  {
    badge: 'LLMs Mobile e Edge',
    question: 'LLMs Mobile e Edge: Você Consegue Rodar IA de Verdade Offline no Seu Celular?',
    description: 'iPhone, Android, iPad, Pixel — testados em dispositivos reais em 2026. Phi-4 Mini, Gemma 3 4B, SmolLM testados em velocidade e qualidade. Assistentes de voz e pipelines offline baseados em Whisper.',
  },
  {
    badge: 'Produtividade e Ferramentas de Conhecimento',
    question: 'Produtividade: Como Você Integra IA Local ao Seu Fluxo de Trabalho Diário?',
    description: 'Integrações com Obsidian, Logseq e Joplin. Automação de e-mail e calendário. Substitua o Grammarly e o Notion AI por modelos locais. O stack completo de base de conhecimento pessoal para mais de 10.000 itens.',
  },
  {
    badge: 'Voz, Fala e Multimodal',
    question: 'Voz e Multimodal: Como Você Constrói um Pipeline Totalmente Offline de Voz e Visão?',
    description: 'STT local com whisper.cpp e faster-whisper. TTS local com Piper, Coqui e XTTS v2. Modelos de visão (LLaVA, Llama 3.2 Vision) via Ollama. Assistentes de voz totalmente offline e pipelines multimodais — sem microfone na nuvem.',
  },
  {
    badge: 'Geração de Imagens e Vídeos',
    question: 'Geração de Imagens e Vídeos: Quais Modelos Locais Criam Conteúdo Visual Offline?',
    description: 'Stable Diffusion, Flux e ComfyUI rodando totalmente na sua própria GPU — sem fila na nuvem, sem custo por imagem, sem filtros de conteúdo. Geração local de imagens e vídeos comparada em velocidade, requisitos de VRAM e qualidade de saída, incluindo quais modelos de vídeo abertos são realmente utilizáveis em 2026.',
  },
  {
    badge: 'Empresas e Conformidade',
    question: 'Empresas e Conformidade: O Que as Empresas Precisam para Implantar IA Local com Segurança?',
    description: 'Controles de identidade e acesso para IA agêntica, implantações em call centers e helpdesk, e governança de shadow AI por porte de empresa. Aborda a conformidade com as leis trabalhistas estaduais dos EUA, a quem pertence a propriedade intelectual de conteúdo gerado por IA, e uma comparação de provedores de GPU em nuvem para empresas de IA que precisam escalar além do hardware local.',
  },
]

// KO theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_KO: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: '개요 및 참고',
    question: '개요 및 참고: 로컬 LLM 생태계에서 어디서 시작할까요?',
    description: '알아둘 만한 모든 로컬 LLM 도구 목록 — 런타임, 데스크톱 앱, 웹 UI, 코딩 어시스턴트, RAG 시스템, 에이전트 프레임워크, 음성/멀티모달, 모바일, 생산성 플러그인. 스택을 결정하기 전에 "무엇이 있는지" 파악하는 지도.',
  },
  {
    badge: '가장 쉬운 데스크톱 앱',
    question: '가장 쉬운 데스크톱 앱: 어떤 로컬 AI 앱을 먼저 설치해야 할까요?',
    description: '다운로드하면 바로 실행되는 ChatGPT 스타일 앱. 터미널 불필요. 초보자에게 추천하는 시작점. LM Studio, Jan, GPT4All을 속도·UX·개인정보 보호 기준으로 비교 테스트.',
  },
  {
    badge: 'RAG 및 문서 채팅',
    question: 'RAG 및 문서 채팅: 내 PDF와 로컬에서 대화하는 방법은?',
    description: '내 기기에서 색인하고 검색하는 개인 지식 베이스. AnythingLLM, PrivateGPT, Open WebUI를 실제 문서로 테스트. 법률·연구·기술 콘텐츠에 맞는 임베딩 모델 추천.',
  },
  {
    badge: '코딩 어시스턴트',
    question: '코딩 어시스턴트: 로컬 LLM이 정말 GitHub Copilot을 대체할 수 있을까요?',
    description: 'Continue.dev, Cline, Aider, Qwen3-Coder를 실제 Next.js·Python·Rust 프로젝트에서 GitHub Copilot과 벤치마크 비교. 비용 계산, 설정 가이드, 품질 차이에 대한 솔직한 평가.',
  },
  {
    badge: '로컬 AI 에이전트 및 Tool-Calling',
    question: '로컬 AI 에이전트 및 Tool-Calling: 클라우드 없이 실제로 작동하는 워크플로는?',
    description: 'MCP, 도구 호출, 자율 에이전트 — 2026년의 최전선. 안정적으로 작동하는 것(과 여전히 실패하는 것)에 대한 솔직한 보고서. Zapier를 셀프호스팅 에이전트로 교체하는 방법과 EU 데이터 보호 요건에 대응하는 패턴.',
  },
  {
    badge: '창작 및 롤플레이',
    question: '창작 및 롤플레이: 어떤 로컬 모델이 사람처럼 글을 쓸까요?',
    description: '소설, 대화, 세계관 구축, 시나리오 — 50개 이상의 창작 프롬프트로 테스트. 캐릭터 작업을 위한 SillyTavern vs Agnai vs RisuAI. 합법적 창작 글쓰기를 위한 무검열 모델에 대한 솔직한 평가.',
  },
  {
    badge: '모바일 및 엣지 LLM',
    question: '모바일 및 엣지 LLM: 스마트폰에서 진짜 AI를 오프라인으로 실행할 수 있을까요?',
    description: 'iPhone, Android, iPad, Pixel — 2026년 실제 기기 테스트. Phi-4 Mini, Gemma 3 4B, SmolLM 속도 및 품질 벤치마크. 음성 어시스턴트와 Whisper 기반 오프라인 파이프라인.',
  },
  {
    badge: '생산성 및 지식 도구',
    question: '생산성 도구: 로컬 AI를 일상 워크플로에 어떻게 연결할까요?',
    description: 'Obsidian, Logseq, Joplin 통합. 이메일·캘린더 자동화. Grammarly와 Notion AI를 로컬 모델로 대체. 10,000개 이상 항목을 위한 완전한 개인 지식 베이스 스택.',
  },
  {
    badge: '음성, 음성 인식 및 멀티모달',
    question: '음성 및 멀티모달: 완전한 오프라인 음성·비전 파이프라인을 어떻게 구축할까요?',
    description: 'whisper.cpp와 faster-whisper로 로컬 STT. Piper, Coqui, XTTS v2로 로컬 TTS. Ollama를 통한 비전 모델(LLaVA, Llama 3.2 Vision). 완전한 오프라인 음성 어시스턴트와 멀티모달 파이프라인 — 클라우드 마이크 불필요.',
  },
  {
    badge: '이미지 및 영상 생성',
    question: '이미지 및 영상 생성: 어떤 로컬 모델이 오프라인으로 비주얼을 만들까요?',
    description: 'Stable Diffusion, Flux, ComfyUI를 자신의 GPU에서만 완전히 실행 — 클라우드 대기열 없음, 이미지당 비용 없음, 콘텐츠 필터 없음. 속도·VRAM 요구 사항·출력 품질 기준으로 로컬 이미지·영상 생성을 비교하고, 2026년 실제로 사용 가능한 오픈 영상 모델도 소개.',
  },
  {
    badge: '엔터프라이즈 및 컴플라이언스',
    question: '엔터프라이즈 및 컴플라이언스: 기업이 로컬 AI를 안전하게 도입하려면 무엇이 필요할까요?',
    description: '에이전트형 AI를 위한 신원 및 접근 제어, 콜센터·헬프데스크 배포, 기업 규모별 섀도우 AI 거버넌스를 다룹니다. 미국 주별 고용법 준수, AI 생성 콘텐츠의 지식재산권 귀속 문제, 온프레미스 하드웨어를 넘어 확장이 필요한 AI 기업을 위한 클라우드 GPU 공급업체 비교도 포함합니다.',
  },
]

// AR theme text — same index order as HUB_THEMES
const HUB_THEME_TEXT_AR: Array<{ badge: string; question: string; description: string }> = [
  {
    badge: 'نظرة عامة ومرجع',
    question: 'نظرة عامة ومرجع: من أين تبدأ في منظومة LLM المحلية؟',
    description: 'دليل شامل لكل أدوات LLM المحلية التي تستحق المعرفة — بيئات التشغيل، تطبيقات سطح المكتب، واجهات الويب، مساعدو البرمجة، أنظمة RAG، أطر الوكلاء، أدوات الصوت والوسائط المتعددة، المحمول، وإضافات الإنتاجية. خريطة "ما هو موجود" قبل أن تلتزم بمكدس معين.',
  },
  {
    badge: 'أسهل تطبيقات سطح المكتب',
    question: 'أسهل تطبيقات سطح المكتب: أيّ تطبيق ذكاء اصطناعي محلي يجب أن تثبّته أولاً؟',
    description: 'تطبيقات شبيهة بـ ChatGPT تنزّلها وتشغّلها مباشرة. لا يحتاج إلى واجهة أوامر. نقطة البداية التي نوصي بها للمبتدئين. اختبار LM Studio وJan وGPT4All جنباً إلى جنب من حيث السرعة وتجربة الاستخدام والخصوصية.',
  },
  {
    badge: 'RAG والدردشة مع المستندات',
    question: 'RAG والدردشة مع المستندات: كيف تتحدث مع ملفاتك المحلية؟',
    description: 'قواعد معرفة شخصية تُفهرَس ويُبحث فيها على جهازك أنت. اختبار AnythingLLM وPrivateGPT وOpen WebUI على مجموعات مستندات حقيقية. اختيارات نماذج التضمين للمحتوى القانوني والبحثي والتقني.',
  },
  {
    badge: 'مساعدو البرمجة',
    question: 'مساعدو البرمجة: هل يستطيع LLM محلي حقاً أن يحلّ محل GitHub Copilot؟',
    description: 'اختبار Continue.dev وCline وAider وQwen3-Coder في مواجهة GitHub Copilot على مشاريع حقيقية بـ Next.js وPython وRust. حسابات التكلفة، وإرشادات الإعداد، وأحكام صريحة حول فجوات الجودة.',
  },
  {
    badge: 'وكلاء الذكاء الاصطناعي المحلي واستدعاء الأدوات',
    question: 'وكلاء الذكاء الاصطناعي المحلي واستدعاء الأدوات: أيّ سير عمل يعمل فعلاً بدون السحابة؟',
    description: 'بروتوكول MCP، استدعاء الأدوات، الوكلاء المستقلون — الحدود الأمامية لعام 2026. تقارير صريحة عمّا يعمل بموثوقية (وما يستمر في الفشل). استبدال Zapier بوكلاء مستضافة ذاتياً، مع أنماط لتلبية متطلبات حماية البيانات الأوروبية.',
  },
  {
    badge: 'الإبداع والأدوار التمثيلية',
    question: 'الإبداع والأدوار التمثيلية: أيّ النماذج المحلية تكتب كالبشر؟',
    description: 'الخيال والحوار وبناء العوالم والسيناريوهات — اختبار على أكثر من 50 موجهاً إبداعياً. SillyTavern مقابل Agnai مقابل RisuAI لعمل الشخصيات. الرأي الصريح في النماذج غير المقيّدة للكتابة الإبداعية المشروعة.',
  },
  {
    badge: 'LLMs المحمول والحافة',
    question: 'LLMs المحمول والحافة: هل يمكنك تشغيل ذكاء اصطناعي حقيقي دون اتصال على هاتفك؟',
    description: 'iPhone وAndroid وiPad وPixel — اختبار على أجهزة حقيقية في 2026. قياس Phi-4 Mini وGemma 3 4B وSmolLM من حيث السرعة والجودة. المساعدون الصوتيون وخطوط أنابيب Whisper للعمل دون اتصال.',
  },
  {
    badge: 'أدوات الإنتاجية وإدارة المعرفة',
    question: 'أدوات الإنتاجية: كيف تدمج الذكاء الاصطناعي المحلي في سير عملك اليومي؟',
    description: 'تكاملات Obsidian وLogseq وJoplin. أتمتة البريد الإلكتروني والتقويم. استبدال Grammarly وNotion AI بنماذج محلية. مكدس قاعدة المعرفة الشخصية الكاملة لأكثر من 10,000 عنصر.',
  },
  {
    badge: 'الصوت والكلام والوسائط المتعددة',
    question: 'الصوت والوسائط المتعددة: كيف تبني خط أنابيب صوت ورؤية يعمل بالكامل دون اتصال؟',
    description: 'تحويل الكلام إلى نص محلياً عبر whisper.cpp وfaster-whisper. تحويل النص إلى كلام محلياً عبر Piper وCoqui وXTTS v2. نماذج الرؤية (LLaVA وLlama 3.2 Vision) عبر Ollama. مساعدون صوتيون كاملون دون اتصال وخطوط أنابيب متعددة الوسائط — بدون ميكروفون سحابي.',
  },
  {
    badge: 'توليد الصور والفيديو',
    question: 'توليد الصور والفيديو: أيّ النماذج المحلية تُنشئ محتوى بصرياً دون اتصال؟',
    description: 'تشغيل Stable Diffusion وFlux وComfyUI بالكامل على وحدة معالجة الرسومات الخاصة بك — بدون قائمة انتظار سحابية، بدون تكلفة لكل صورة، بدون فلاتر محتوى. مقارنة توليد الصور والفيديو المحلي من حيث السرعة ومتطلبات VRAM وجودة الإخراج، بما في ذلك أي نماذج فيديو مفتوحة قابلة للاستخدام فعلياً في 2026.',
  },
  {
    badge: 'المؤسسات والامتثال',
    question: 'المؤسسات والامتثال: ماذا تحتاج الشركات لنشر الذكاء الاصطناعي المحلي بأمان؟',
    description: 'ضوابط الهوية والوصول للذكاء الاصطناعي الوكيل، ونشر مراكز الاتصال ومكاتب الدعم، وحوكمة الذكاء الاصطناعي الخفي حسب حجم الشركة. يغطي الامتثال لقوانين التوظيف في الولايات الأمريكية، ومن يملك الملكية الفكرية للمحتوى المُنشأ بالذكاء الاصطناعي، ومقارنة بين مزودي وحدات معالجة الرسومات السحابية لشركات الذكاء الاصطناعي التي تحتاج إلى التوسع بما يتجاوز الأجهزة المحلية.',
  },
]

type HubHeroL10n = { h1: string; intro: string; introBold: string; keyTakeaways: string[] }

const HUB_HERO_L10N: Record<'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko', HubHeroL10n> = {
  en: {
    h1: 'Local LLM Software — Guides & Comparisons by Use Case',
    intro: 'This hub sorts local LLM software by use case: chat, documents (RAG), coding, agents, mobile, voice and images.',
    introBold: 'Each topic links its setup guides, comparisons and app reviews, and the directory lists every tool with its licence and a link.',
    keyTakeaways: [
      'Local LLM ecosystem in 2026 = chat tools, RAG systems, coding agents, creative apps, mobile inference, and tool-calling agents.',
      'Our recommended entry points: LM Studio (beginners), Ollama + Open WebUI (balance), Continue.dev (coders).',
      'The biggest 2026 shift: coding agents and IDE extensions that call a local model instead of a metered cloud API.',
      'Phones with 8 GB RAM or more run 3B–4B models such as Phi-4 Mini at usable speed; tablets and NPUs extend local AI to the edge.',
      'Privacy, cost arbitrage, and offline reliability are the three forces driving adoption.',
    ],
  },
  de: {
    h1: 'Lokale LLM-Software — Guides und Vergleiche nach Anwendungsfall',
    intro: 'Dieser Hub ordnet lokale LLM-Software nach Anwendungsfall: Chat, Dokumente (RAG), Coding, Agenten, Mobile, Sprache und Bilder.',
    introBold: 'Jedes Thema verlinkt Setup-Guides, Vergleiche und App-Reviews, und das Verzeichnis listet jedes Tool mit Lizenz und Link.',
    keyTakeaways: [
      'Das lokale LLM-Ökosystem 2026: Chat-Tools, RAG-Systeme, Coding-Agenten, kreative Apps, mobile Inferenz und Tool-Calling-Agenten.',
      'Unsere empfohlenen Einstiegspunkte: LM Studio (Einsteiger), Ollama + Open WebUI (ausgewogen), Continue.dev (Entwickler).',
      'Größter Wandel 2026: Coding-Agenten und IDE-Erweiterungen, die ein lokales Modell statt einer nach Verbrauch abgerechneten Cloud-API nutzen.',
      'Smartphones ab 8 GB RAM führen 3B–4B-Modelle wie Phi-4 Mini in brauchbarer Geschwindigkeit aus; Tablets und NPUs bringen lokale KI an den Rand des Netzes.',
      'Datenschutz, Kostenersparnis und Offline-Zuverlässigkeit sind die drei treibenden Kräfte der Verbreitung.',
    ],
  },
  fr: {
    h1: "Logiciels LLM Locaux — Guides et Comparatifs par Cas d'Usage",
    intro: 'Ce hub classe les logiciels LLM locaux par cas d\'usage : chat, documents (RAG), code, agents, mobile, voix et images.',
    introBold: 'Chaque sujet renvoie à ses guides d\'installation, comparatifs et avis d\'applications, et l\'annuaire liste chaque outil avec sa licence et un lien.',
    keyTakeaways: [
      'L\'écosystème des LLMs locaux en 2026 = outils de chat, systèmes RAG, agents de codage, applications créatives, inférence mobile et agents de tool-calling.',
      'Points d\'entrée recommandés : LM Studio (débutants), Ollama + Open WebUI (équilibre), Continue.dev (développeurs).',
      'Plus grand changement 2026 : des agents de code et des extensions d\'IDE qui appellent un modèle local au lieu d\'une API cloud facturée à l\'usage.',
      'Les téléphones de 8 Go de RAM ou plus exécutent des modèles 3B–4B comme Phi-4 Mini à une vitesse utilisable ; tablettes et NPU étendent l\'IA locale à l\'edge.',
      'Confidentialité, arbitrage des coûts et fiabilité hors ligne sont les trois forces motrices de l\'adoption.',
    ],
  },
  ja: {
    h1: 'ローカルLLMソフトウェア — 用途別ガイドと比較',
    intro: 'このハブでは、ローカルLLMソフトウェアをチャット、文書検索（RAG）、コーディング、エージェント、スマホ、音声、画像の用途別に整理しています。',
    introBold: '各トピックから導入ガイド、比較、アプリレビューに進め、ディレクトリでは全ツールをライセンスとリンク付きで一覧できます。',
    keyTakeaways: [
      '2026年のローカルLLMエコシステム = チャットツール、RAGシステム、コーディングエージェント、クリエイティブアプリ、モバイル推論、ツール呼び出しエージェント。',
      '推奨エントリーポイント: LM Studio（初心者向け）、Ollama + Open WebUI（バランス型）、Continue.dev（開発者向け）。',
      '2026年最大の変化: 従量課金のクラウドAPIの代わりにローカルモデルを呼び出すコーディングエージェントとIDE拡張機能。',
      'RAM 8 GB以上のスマートフォンなら、Phi-4 Miniなど3B～4Bのモデルが実用的な速度で動きます。タブレットやNPUでもローカルAIが使えます。',
      'プライバシー、コスト削減、オフラインでの信頼性が導入を後押しする3つの要因です。',
    ],
  },
  zh: {
    h1: '本地 LLM 软件 — 按用例分类的指南与对比',
    intro: '本中心按用途整理本地 LLM 软件：聊天、文档检索（RAG）、编程、智能体、手机、语音和图像。',
    introBold: '每个主题都链接到安装指南、对比和应用评测，目录列出每款工具及其许可证和链接。',
    keyTakeaways: [
      '2026年本地LLM生态 = 聊天工具、RAG系统、编码代理、创意应用、移动推理、工具调用代理。',
      '我们推荐的入门选择：LM Studio（初学者）、Ollama + Open WebUI（均衡）、Continue.dev（编码者）。',
      '2026年最大转变：编码智能体和IDE扩展改为调用本地模型，而不是按用量计费的云API。',
      '8 GB及以上内存的手机能以可用速度运行Phi-4 Mini等3B–4B模型；平板和NPU把本地AI扩展到边缘设备。',
      '隐私、成本优化和离线可靠性推动采用的三股力量。',
    ],
  },
  es: {
    h1: 'Software LLM Local y privado: guías y comparativas por caso de uso',
    intro: 'Este hub ordena el software de LLM local y privado por caso de uso: chat, documentos (RAG), código, agentes, móvil, voz e imágenes.',
    introBold: 'Cada tema enlaza guías de instalación, comparativas y reseñas de apps; el directorio lista cada herramienta con su licencia y enlace.',
    keyTakeaways: [
      'Ecosistema de LLM local en 2026 = herramientas de chat, sistemas RAG, agentes de código, aplicaciones creativas, inferencia móvil y agentes de tool-calling.',
      'Puntos de entrada que recomendamos: LM Studio (principiantes), Ollama + Open WebUI (equilibrado), Continue.dev (desarrolladores).',
      'El cambio más grande en 2026: agentes de código y extensiones de IDE que llaman a un modelo local en lugar de una API en la nube que se cobra por uso.',
      'Los teléfonos con 8 GB de RAM o más ejecutan modelos de 3B–4B como Phi-4 Mini a una velocidad útil; tabletas y NPU llevan la IA local al edge.',
      'Privacidad, arbitraje de costos y confiabilidad offline son las tres fuerzas impulsoras de la adopción.',
    ],
  },
  pt: {
    h1: 'Software LLM Local — Guias e Comparativos por Caso de Uso',
    intro: 'Este hub organiza o software de LLM local por caso de uso: chat, documentos (RAG), código, agentes, celular, voz e imagens.',
    introBold: 'Cada tema leva a guias de instalação, comparativos e análises de apps, e o diretório lista cada ferramenta com a licença e um link.',
    keyTakeaways: [
      'Ecossistema de LLM local em 2026 = ferramentas de chat, sistemas RAG, agentes de código, apps criativos, inferência em mobile e agentes de tool-calling.',
      'Pontos de entrada que recomendamos: LM Studio (iniciantes), Ollama + Open WebUI (equilíbrio), Continue.dev (programadores).',
      'A maior virada de 2026: agentes de código e extensões de IDE que chamam um modelo local em vez de uma API na nuvem cobrada por uso.',
      'Celulares com 8 GB de RAM ou mais rodam modelos de 3B–4B como o Phi-4 Mini em velocidade utilizável; tablets e NPUs levam a IA local ao edge.',
      'Privacidade, arbitragem de custos e confiabilidade offline são as três forças que impulsionam a adoção.',
    ],
  },
  ar: {
    h1: 'برمجيات LLM المحلية — أدلة ومقارنات حسب حالة الاستخدام',
    intro: 'يرتّب هذا المركز برمجيات LLM المحلية حسب حالة الاستخدام: الدردشة والمستندات (RAG) والبرمجة والوكلاء والهاتف والصوت والصور.',
    introBold: 'يقودك كل موضوع إلى أدلة الإعداد والمقارنات ومراجعات التطبيقات، ويعرض الدليل كل أداة مع ترخيصها ورابطها.',
    keyTakeaways: [
      'منظومة LLM المحلية في 2026 = أدوات الدردشة وأنظمة RAG ووكلاء البرمجة والتطبيقات الإبداعية والاستدلال على الهاتف المحمول ووكلاء استدعاء الأدوات.',
      'نقاط البداية التي نوصي بها: LM Studio (للمبتدئين)، Ollama + Open WebUI (التوازن)، Continue.dev (للمطورين).',
      'أكبر تحول في 2026: وكلاء البرمجة وإضافات بيئات التطوير التي تستدعي نموذجًا محليًا بدلًا من واجهة API سحابية تُحتسب حسب الاستخدام.',
      'تشغّل الهواتف بذاكرة 8 GB أو أكثر نماذج 3B–4B مثل Phi-4 Mini بسرعة عملية، وتوسّع الأجهزة اللوحية ووحدات NPU الذكاء الاصطناعي المحلي إلى الحافة.',
      'الخصوصية وتحسين التكاليف والموثوقية دون اتصال هي القوى الثلاث التي تدفع الاعتماد.',
    ],
  },
  ko: {
    h1: '로컬 LLM 소프트웨어 — 용도별 활용 가이드와 앱 추천',
    intro: '이 허브는 로컬 LLM 활용 사례별로 소프트웨어를 정리합니다: 채팅, 문서(RAG), 코딩, 에이전트, 모바일, 음성, 이미지.',
    introBold: '각 주제에서 설치 가이드, 비교, 앱 리뷰로 이어지며, 디렉터리에는 모든 도구가 라이선스와 링크와 함께 정리되어 있습니다.',
    keyTakeaways: [
      '2026년 로컬 LLM 생태계 = 채팅 도구, RAG 시스템, 코딩 에이전트, 크리에이티브 앱, 모바일 추론, 도구 호출 에이전트.',
      '추천 진입점: LM Studio(초보자), Ollama + Open WebUI(균형), Continue.dev(개발자).',
      '2026년 최대 변화: 사용량 과금 클라우드 API 대신 로컬 모델을 호출하는 코딩 에이전트와 IDE 확장 프로그램.',
      'RAM 8 GB 이상 스마트폰은 Phi-4 Mini 같은 3B~4B 모델을 쓸 만한 속도로 실행하며, 태블릿과 NPU로 로컬 AI가 엣지까지 확장됩니다.',
      '개인 정보 보호, 비용 절감, 오프라인 신뢰성이 채택을 이끄는 세 가지 힘.',
    ],
  },
}

type HubLabelsL10n = {
  faqHeading: string
  keyTakeawaysLabel: string
  lastUpdatedLabel: string
  directoryHeading: string
  directoryBody: string
  directoryCta: string
  relatedReadingHeading: string
  relatedReadingLinks: Array<{ href: string; label: string }>
}

const HUB_LABELS_L10N: Record<'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko', HubLabelsL10n> = {
  en: {
    faqHeading: 'Frequently Asked Questions',
    keyTakeawaysLabel: 'Key Takeaways',
    lastUpdatedLabel: 'Last updated:',
    directoryHeading: 'Browse the Full Software Directory',
    directoryBody: 'Every tool mentioned across these guides — plus dozens more — is catalogued with description, licence, and link in one place.',
    directoryCta: 'Open the {count}-tool directory →',
    relatedReadingHeading: 'Related Reading',
    relatedReadingLinks: [
      { href: '/local-llms/local-llm-hardware-guide', label: 'Local LLM Hardware Guide 2026' },
      { href: '/local-llms/best-local-llms', label: 'Best Local LLMs in 2026' },
      { href: '/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/prompt-engineering/rag-explained', label: 'RAG Explained' },
    ],
  },
  de: {
    faqHeading: 'Häufig gestellte Fragen',
    keyTakeawaysLabel: 'Wichtigste Erkenntnisse',
    lastUpdatedLabel: 'Zuletzt aktualisiert:',
    directoryHeading: 'Das vollständige Software-Verzeichnis durchsuchen',
    directoryBody: 'Jedes in diesen Guides erwähnte Tool — plus Dutzende weitere — ist an einem Ort mit Beschreibung, Lizenz und Link katalogisiert.',
    directoryCta: 'Zum Verzeichnis mit {count} Tools →',
    relatedReadingHeading: 'Weiterführende Literatur',
    relatedReadingLinks: [
      { href: '/de/local-llms/local-llm-hardware-guide', label: 'Lokale LLM-Hardware-Guide 2026' },
      { href: '/de/local-llms/best-local-llms', label: 'Die besten lokalen LLMs 2026' },
      { href: '/de/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs. Ollama vs. vLLM' },
      { href: '/de/prompt-engineering/rag-explained', label: 'RAG erklärt' },
    ],
  },
  fr: {
    faqHeading: 'Questions Fréquemment Posées',
    keyTakeawaysLabel: 'Points Clés',
    lastUpdatedLabel: 'Dernière mise à jour :',
    directoryHeading: 'Parcourir l\'Annuaire Complet des Logiciels',
    directoryBody: 'Chaque outil mentionné dans ces guides — et des dizaines d\'autres — est répertorié au même endroit avec description, licence et lien.',
    directoryCta: 'Voir l\'annuaire de {count} outils →',
    relatedReadingHeading: 'Lectures Complémentaires',
    relatedReadingLinks: [
      { href: '/fr/local-llms/local-llm-hardware-guide', label: 'Guide Matériel LLM Local 2026' },
      { href: '/fr/local-llms/best-local-llms', label: 'Meilleurs LLMs Locaux en 2026' },
      { href: '/fr/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/fr/prompt-engineering/rag-explained', label: 'RAG Expliqué' },
    ],
  },
  ja: {
    faqHeading: 'よくある質問',
    keyTakeawaysLabel: '重要ポイント',
    lastUpdatedLabel: '最終更新:',
    directoryHeading: '完全なソフトウェアディレクトリを見る',
    directoryBody: 'これらのガイドで紹介されているすべてのツール — さらに数十件 — を、説明・ライセンス・リンク付きで一箇所にまとめています。',
    directoryCta: '{count}件のツールのディレクトリを開く →',
    relatedReadingHeading: '関連リソース',
    relatedReadingLinks: [
      { href: '/ja/local-llms/local-llm-hardware-guide', label: 'ローカルLLMハードウェアガイド2026' },
      { href: '/ja/local-llms/best-local-llms', label: '2026年最高のローカルLLM' },
      { href: '/ja/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/ja/prompt-engineering/rag-explained', label: 'RAG解説' },
    ],
  },
  zh: {
    faqHeading: '常见问题',
    keyTakeawaysLabel: '关键要点',
    lastUpdatedLabel: '最后更新:',
    directoryHeading: '浏览完整软件目录',
    directoryBody: '这些指南中提到的每一款工具——以及数十款其他工具——都在同一处附有描述、许可证和链接。',
    directoryCta: '打开 {count} 款工具目录 →',
    relatedReadingHeading: '相关阅读',
    relatedReadingLinks: [
      { href: '/zh/local-llms/local-llm-hardware-guide', label: '本地LLM硬件指南2026' },
      { href: '/zh/local-llms/best-local-llms', label: '2026年最佳本地LLM' },
      { href: '/zh/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/zh/prompt-engineering/rag-explained', label: 'RAG详解' },
    ],
  },
  es: {
    faqHeading: 'Preguntas Frecuentes',
    keyTakeawaysLabel: 'Puntos Clave',
    lastUpdatedLabel: 'Última actualización:',
    directoryHeading: 'Explora el Directorio Completo de Software',
    directoryBody: 'Cada herramienta mencionada en estas guías — y docenas más — está catalogada en un solo lugar con descripción, licencia y enlace.',
    directoryCta: 'Abrir el directorio de {count} herramientas →',
    relatedReadingHeading: 'Lecturas Relacionadas',
    relatedReadingLinks: [
      { href: '/es/local-llms/local-llm-hardware-guide', label: 'Guía de Hardware para LLM Local 2026' },
      { href: '/es/local-llms/best-local-llms', label: 'Mejores LLMs Locales en 2026' },
      { href: '/es/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/es/prompt-engineering/rag-explained', label: 'RAG Explicado' },
    ],
  },
  pt: {
    faqHeading: 'Perguntas Frequentes',
    keyTakeawaysLabel: 'Pontos-Chave',
    lastUpdatedLabel: 'Última atualização:',
    directoryHeading: 'Explore o Diretório Completo de Software',
    directoryBody: 'Cada ferramenta mencionada nestes guias — e dezenas de outras — está catalogada em um só lugar com descrição, licença e link.',
    directoryCta: 'Abrir o diretório de {count} ferramentas →',
    relatedReadingHeading: 'Leituras Relacionadas',
    relatedReadingLinks: [
      { href: '/pt/local-llms/local-llm-hardware-guide', label: 'Guia de Hardware para LLM Local 2026' },
      { href: '/pt/local-llms/best-local-llms', label: 'Melhores LLMs Locais em 2026' },
      { href: '/pt/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/pt/prompt-engineering/rag-explained', label: 'RAG Explicado' },
    ],
  },
  ar: {
    faqHeading: 'الأسئلة الشائعة',
    keyTakeawaysLabel: 'النقاط الرئيسية',
    lastUpdatedLabel: 'آخر تحديث:',
    directoryHeading: 'تصفح دليل البرمجيات الكامل',
    directoryBody: 'كل أداة وردت في هذه الأدلة — وعشرات أخرى — مُصنّفة في مكان واحد مع الوصف والترخيص والرابط.',
    directoryCta: 'افتح دليل الـ {count} أداة ←',
    relatedReadingHeading: 'قراءات ذات صلة',
    relatedReadingLinks: [
      { href: '/ar/local-llms/local-llm-hardware-guide', label: 'دليل أجهزة LLM المحلي 2026' },
      { href: '/ar/local-llms/best-local-llms', label: 'أفضل نماذج LLM المحلية 2026' },
      { href: '/ar/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp مقابل Ollama مقابل vLLM' },
      { href: '/ar/prompt-engineering/rag-explained', label: 'شرح RAG' },
    ],
  },
  ko: {
    faqHeading: '자주 묻는 질문',
    keyTakeawaysLabel: '핵심 요점',
    lastUpdatedLabel: '최종 업데이트:',
    directoryHeading: '전체 소프트웨어 디렉터리 보기',
    directoryBody: '이 가이드들에서 언급된 모든 도구와 그 외 수십 개의 도구를 설명, 라이선스, 링크와 함께 한곳에 정리했습니다.',
    directoryCta: '{count}개 도구 디렉터리 열기 →',
    relatedReadingHeading: '관련 자료',
    relatedReadingLinks: [
      { href: '/ko/local-llms/local-llm-hardware-guide', label: '로컬 LLM 하드웨어 가이드 2026' },
      { href: '/ko/local-llms/best-local-llms', label: '2026년 최고의 로컬 LLM' },
      { href: '/ko/local-llms/llamacpp-vs-ollama-vs-vllm', label: 'llama.cpp vs Ollama vs vLLM' },
      { href: '/ko/prompt-engineering/rag-explained', label: 'RAG 설명' },
    ],
  },
}

const HUB_FAQS_L10N: Record<'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko', HubFaq[]> = {
  en: [
    { q: 'What is a local LLM and how is it different from ChatGPT?', a: 'A local LLM runs entirely on your own hardware (phone, laptop, desktop or server) without sending prompts to a cloud service. ChatGPT runs on OpenAI servers and sends your prompts there. Local LLMs keep prompts on your hardware, work offline once the model is downloaded, and have no per-token cost; ChatGPT is stronger on rare topics and needs no setup.' },
    { q: 'Do I need a powerful computer to run local LLMs?', a: 'No. 4 GB RAM and an integrated GPU is enough for small models like Phi-4 Mini or Gemma 3 4B. 16 GB RAM and a midrange GPU (RTX 3060 12 GB or M3 Pro) covers most everyday workflows. Heavy power users want 24+ GB VRAM.' },
    { q: 'Are local LLMs as good as ChatGPT or Claude?', a: 'For everyday tasks (chat, summaries, common code), open-weight models that fit a 16–24 GB GPU are a usable alternative for many people. For frontier reasoning and very rare knowledge, the largest cloud models still lead. If your data is private or sensitive, the trade-off often favors local.' },
    { q: 'Can I run local LLMs on my phone?', a: 'Yes. Apps such as LLM Farm and Private LLM run small models on recent iPhones and flagship Android phones. Our mobile guide picks Phi-4 Mini (3.8B, Q4_K_M) for phones with 8 GB RAM or more and lists about 13–18 tokens/sec on an iPhone 17 Pro; phones with 6 GB fit Qwen3 1.7B or SmolLM 2 1.7B. That is usable for chat, drafts and offline reference.' },
    { q: 'How much does it cost to run a local LLM?', a: 'After the hardware, the running cost is mostly electricity. Example: NVIDIA rates the RTX 5060 Ti at 180 W total graphics power, so two hours a day at full load is about 11 kWh a month for the GPU alone; multiply that by your own tariff. If you need a GPU, the RTX 5060 Ti 16 GB is the new-card pick in our budget GPU guide, listed in US offers from $617.99 to $849.99 in October and November 2026. For small models, a laptop you already own with 16 GB RAM costs nothing extra. Whether it pays off depends on how many paid cloud subscriptions or API calls the setup replaces.' },
    { q: 'Is my data really private when using local LLMs?', a: 'For the inference step, yes: with Ollama, LM Studio or Jan, prompts and documents are processed on your own machine and are not sent to a model provider. The model file is only weights on disk and does not send data by itself. Update checks, optional telemetry, plugins and any cloud model you connect are separate, so check each app\'s settings. Open-source apps such as Jan, GPT4All and Ollama let you inspect the code and the network traffic.' },
    { q: 'What is the easiest local LLM app for beginners?', a: 'LM Studio is the easiest start on most Windows PCs and Apple Silicon Macs: it installs like a normal desktop app, has a built-in model browser and needs no terminal. Jan is the open-source alternative (Apache 2.0) with a similar workflow. GPT4All has the plainest chat interface, but its last release was in February 2025. The LM Studio vs Jan vs GPT4All comparison covers the details.' },
    { q: 'Can local LLMs replace my coding assistant?', a: 'For many everyday tasks, yes. A common setup is Ollama with Qwen3-Coder 30B (about 19 GB) and the Continue extension in VS Code; on smaller cards, use Qwen2.5-Coder 7B. Your code is processed on your own machine during inference. Because GitHub Copilot Pro is inexpensive, privacy and offline use are usually stronger reasons to switch than cost.' },
    { q: 'Do local LLMs work offline completely?', a: 'Yes — once the model is downloaded, all inference is local. Useful for travel, restricted networks, secure environments, and anywhere internet is unreliable.' },
    { q: 'Can my existing apps and scripts use a local LLM?', a: 'In most cases, yes. Ollama serves an OpenAI-compatible API at localhost:11434/v1 and LM Studio at localhost:1234/v1, so tools and code written for the OpenAI API can often switch by changing the base URL and the model name. Check which endpoints your tool needs: Ollama documents chat completions, completions, embeddings and model listing, among others.' },
    { q: 'How do GDPR and the EU AI Act apply to a local LLM stack?', a: 'With local inference (for example Ollama or vLLM, with Jan, Open WebUI, Continue or AnythingLLM on top), prompts are not sent to an outside model provider. If no third party can access the data, the inference step needs no GDPR Article 28 processor agreement; your other GDPR duties (legal basis, security, records of processing) still apply. Under the EU AI Act, obligations depend on your role (provider or deployer) and on the risk class of the use, not on where the model runs. For hybrid setups, Mistral AI, a provider based in France, offers cloud models alongside open-weight ones. This is general information, not legal advice; consult counsel for your case.' },
    { q: 'Is there a directory of local LLM software?', a: 'Yes — the Local LLM Software Directory catalogues {count} tools across {catCount} categories (runtimes, desktop apps, RAG, coding, agents, mobile, and more) with description, licence, and link for each.' },
    { q: 'SillyTavern vs Open WebUI: which should I use?', a: 'They solve different problems. SillyTavern is a roleplay and character-chat frontend built for persona management and long-form fiction. Open WebUI is a general-purpose chat and RAG frontend built for document Q&A and everyday assistant use. Pick SillyTavern for creative writing and character work; pick Open WebUI for research, RAG, and daily chat.' },
    { q: 'Obsidian vs Ollama: what is the difference?', a: 'They are not competitors — Obsidian is a note-taking app, and Ollama is a local model runtime. Used together, Ollama runs the model locally while an Obsidian plugin sends your notes to it for summarization, Q&A, or writing assistance.' },
  ],
  de: [
    { q: 'Was ist ein lokales LLM und worin unterscheidet es sich von ChatGPT?', a: 'Ein lokales LLM läuft vollständig auf Ihrer eigenen Hardware (Smartphone, Laptop, Desktop oder Server), ohne Prompts an einen Cloud-Dienst zu senden. ChatGPT läuft auf OpenAI-Servern und überträgt Ihre Eingaben dorthin. Lokale LLMs halten Prompts auf Ihrer Hardware, funktionieren nach dem Download des Modells offline und verursachen keine Kosten pro Token; ChatGPT ist bei seltenen Themen stärker und erfordert keine Einrichtung.' },
    { q: 'Benötige ich einen leistungsstarken Computer für lokale LLMs?', a: 'Nein. 4 GB RAM und eine integrierte GPU reichen für kleine Modelle wie Phi-4 Mini oder Gemma 3 4B. 16 GB RAM und eine mittelklassige GPU (RTX 3060 12 GB oder M3 Pro) decken die meisten Alltagsworkflows ab. Power-User benötigen 24+ GB VRAM.' },
    { q: 'Sind lokale LLMs so gut wie ChatGPT oder Claude?', a: 'Für Alltagsaufgaben (Chat, Zusammenfassungen, gängiger Code) sind Open-Weight-Modelle, die auf eine GPU mit 16–24 GB passen, für viele Nutzer eine brauchbare Alternative. Bei Frontier-Reasoning und sehr seltenem Wissen liegen die größten Cloud-Modelle weiterhin vorn. Bei privaten oder sensiblen Daten spricht die Abwägung oft für lokal.' },
    { q: 'Kann ich lokale LLMs auf meinem Smartphone nutzen?', a: 'Ja. Apps wie LLM Farm und Private LLM führen kleine Modelle auf aktuellen iPhones und Android-Flaggschiffen aus. Unser Mobile-Guide empfiehlt Phi-4 Mini (3,8B, Q4_K_M) für Smartphones ab 8 GB RAM und nennt rund 13–18 Tokens/Sek. auf einem iPhone 17 Pro; auf Geräten mit 6 GB passen Qwen3 1.7B oder SmolLM 2 1.7B. Das reicht für Chat, Entwürfe und Offline-Nachschlagen.' },
    { q: 'Was kostet der Betrieb eines lokalen LLMs?', a: 'Nach der Hardware fallen vor allem Stromkosten an. Beispiel: NVIDIA gibt für die RTX 5060 Ti eine Leistungsaufnahme der Grafikkarte (Total Graphics Power) von 180 W an; zwei Stunden Volllast am Tag ergeben für die GPU allein rund 11 kWh im Monat. Multiplizieren Sie das mit Ihrem Stromtarif. Wenn Sie eine GPU brauchen: Die RTX 5060 Ti 16 GB ist die Neukarten-Empfehlung unseres Budget-GPU-Guides; im heise Preisvergleich (Daten von Geizhals) war die günstigste Karte, die GIGABYTE GeForce RTX 5060 Ti Eagle OC ICE 16G, am 23. Dezember 2026 ab 828,90 € gelistet. Für kleine Modelle reicht oft ein vorhandener Laptop mit 16 GB RAM ohne Zusatzkosten. Ob sich das rechnet, hängt davon ab, wie viele bezahlte Cloud-Abos oder API-Aufrufe der Aufbau ersetzt.' },
    { q: 'Sind meine Daten bei lokalen LLMs wirklich privat?', a: 'Für den Inferenzschritt ja: Mit Ollama, LM Studio oder Jan werden Prompts und Dokumente auf Ihrem eigenen Rechner verarbeitet und nicht an einen Modellanbieter gesendet. Die Modelldatei besteht nur aus Gewichten auf der Festplatte und sendet von sich aus keine Daten. Update-Prüfungen, optionale Telemetrie, Plugins und angebundene Cloud-Modelle sind davon getrennt; prüfen Sie daher die Einstellungen jeder App. Bei Open-Source-Apps wie Jan, GPT4All und Ollama können Sie Code und Netzwerkverkehr selbst prüfen.' },
    { q: 'Welche lokale LLM-App ist am einfachsten für Einsteiger?', a: 'LM Studio ist auf den meisten Windows-PCs und Macs mit Apple Silicon der einfachste Einstieg: Es installiert sich wie eine normale Desktop-App, hat einen eingebauten Modell-Browser und braucht kein Terminal. Jan ist die Open-Source-Alternative (Apache 2.0) mit ähnlichem Ablauf. GPT4All hat die schlichteste Chat-Oberfläche, die letzte Version erschien aber im Februar 2025. Details finden Sie im Vergleich LM Studio vs. Jan vs. GPT4All.' },
    { q: 'Können lokale LLMs meinen Coding-Assistenten ersetzen?', a: 'Für viele Alltagsaufgaben ja. Ein verbreiteter Aufbau ist Ollama mit Qwen3-Coder 30B (rund 19 GB) und der Continue-Erweiterung in VS Code; auf kleineren Karten nehmen Sie Qwen2.5-Coder 7B. Ihr Code wird bei der Inferenz auf Ihrem eigenen Rechner verarbeitet. Weil GitHub Copilot Pro günstig ist, sind Datenschutz und Offline-Nutzung meist stärkere Gründe für den Wechsel als die Kosten.' },
    { q: 'Funktionieren lokale LLMs vollständig offline?', a: 'Ja — sobald das Modell heruntergeladen ist, findet die gesamte Inferenz lokal statt. Nützlich für Reisen, eingeschränkte Netzwerke, sichere Umgebungen und überall dort, wo das Internet unzuverlässig ist.' },
    { q: 'Können meine vorhandenen Apps und Skripte ein lokales LLM nutzen?', a: 'In den meisten Fällen ja. Ollama stellt unter localhost:11434/v1 eine OpenAI-kompatible API bereit, LM Studio unter localhost:1234/v1. Tools und Code, die für die OpenAI-API geschrieben sind, lassen sich daher oft umstellen, indem Sie die Basis-URL und den Modellnamen ändern. Prüfen Sie, welche Endpunkte Ihr Tool braucht: Ollama dokumentiert unter anderem Chat Completions, Completions, Embeddings und die Modellliste.' },
    { q: 'Welcher lokale LLM-Stack eignet sich für Unternehmen in Deutschland?', a: 'Ein verbreiteter Aufbau ist Ollama oder vLLM auf eigener Hardware, kombiniert mit Jan oder Open WebUI (Oberfläche), Continue (Coding) und AnythingLLM (Dokument-RAG). Alle sind Open Source und lassen sich intern betreiben und prüfen. Für Härtung, Protokollierung und Zugriffskontrolle bietet der IT-Grundschutz des Bundesamts für Sicherheit in der Informationstechnik (BSI) einen anerkannten Rahmen. Die Pflichten aus der EU-KI-Verordnung hängen von Ihrer Rolle (Anbieter oder Betreiber) und der Risikoklasse der Anwendung ab, nicht vom Ort der Ausführung. Für hybride Setups bietet Mistral AI, ein Anbieter mit Sitz in Frankreich, neben Open-Weight-Modellen auch Cloud-Modelle an. Das ist eine allgemeine Information und keine Rechtsberatung.' },
    { q: 'Muss ich bei der Verwendung von lokalen LLMs die DSGVO beachten?', a: 'Ja. Die DSGVO gilt, sobald Sie personenbezogene Daten verarbeiten, auch auf eigener Hardware. Lokale Inferenz unterstützt die Datenminimierung (Art. 5) und den Datenschutz durch Technikgestaltung (Art. 25), weil Prompts im Inferenzschritt nicht an einen externen Modellanbieter gehen; sie erfüllt diese Pflichten aber nicht von selbst. Wenn kein Dritter auf die Daten zugreifen kann, ist für den Inferenzschritt kein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO nötig; Rechtsgrundlage, Sicherheit und das Verzeichnis der Verarbeitungstätigkeiten bleiben Ihre Aufgabe. Bei personenbezogenen Daten ist eine Prüfung durch Ihren Datenschutzbeauftragten ratsam. Das ist keine Rechtsberatung; lassen Sie Ihren Fall im Zweifel juristisch prüfen.' },
    { q: 'Sind lokale LLMs für den deutschen Mittelstand geeignet?', a: 'Ja, besonders für Unternehmen mit strengen Datenschutz- oder Vertraulichkeitsanforderungen: Prompts und Dokumente werden bei lokaler Inferenz auf eigener Hardware verarbeitet, und es fallen keine Kosten pro Token an. Ein typischer Stack für den Mittelstand: Ollama als Runtime, Jan oder Open WebUI als Oberfläche, AnythingLLM für Dokument-RAG und Continue für die Softwareentwicklung. Planen Sie Betrieb und Updates mit ein; das IT-Grundschutz-Kompendium des BSI (Bundesamt für Sicherheit in der Informationstechnik) bietet dafür einen Rahmen.' },
    { q: 'Gibt es ein Verzeichnis für lokale LLM-Software?', a: 'Ja — das Local LLM Software Directory katalogisiert {count} Tools in {catCount} Kategorien (Runtimes, Desktop-Apps, RAG, Coding, Agenten, Mobile und mehr) mit Beschreibung, Lizenz und Link für jedes.' },
    { q: 'SillyTavern vs. Open WebUI: Was sollten Sie verwenden?', a: 'Beide lösen unterschiedliche Probleme. SillyTavern ist ein Roleplay- und Charakter-Chat-Frontend für Persona-Verwaltung und Langform-Fiktion. Open WebUI ist ein allgemeines Chat- und RAG-Frontend für Dokumenten-Q&A und den täglichen Assistenten-Einsatz. Wählen Sie SillyTavern für kreatives Schreiben und Charakterarbeit; wählen Sie Open WebUI für Recherche, RAG und tägliches Chatten.' },
    { q: 'Obsidian vs. Ollama: Was ist der Unterschied?', a: 'Die beiden sind keine Konkurrenten — Obsidian ist eine Notiz-App, Ollama eine lokale Modell-Runtime. Zusammen verwendet, führt Ollama das Modell lokal aus, während ein Obsidian-Plugin Ihre Notizen zur Zusammenfassung, Beantwortung oder Schreibunterstützung dorthin sendet.' },
  ],
  fr: [
    { q: 'Qu\'est-ce qu\'un LLM local et en quoi est-ce différent de ChatGPT ?', a: 'Un LLM local s\'exécute entièrement sur votre matériel (téléphone, portable, ordinateur de bureau ou serveur), sans envoyer vos prompts à un service cloud. ChatGPT s\'exécute sur les serveurs d\'OpenAI et y envoie vos prompts. Les LLMs locaux gardent les prompts sur votre matériel, fonctionnent hors ligne une fois le modèle téléchargé et n\'ont aucun coût par token ; ChatGPT est meilleur sur les sujets rares et ne demande aucune configuration.' },
    { q: 'Ai-je besoin d\'un ordinateur puissant pour exécuter des LLMs locaux ?', a: 'Non. 4 Go de RAM et un GPU intégré suffisent pour les petits modèles comme Phi-4 Mini ou Gemma 3 4B. 16 Go de RAM et un GPU milieu de gamme (RTX 3060 12 Go ou M3 Pro) couvrent la plupart des workflows quotidiens. Les utilisateurs avancés veulent 24+ Go de VRAM.' },
    { q: 'Les LLMs locaux sont-ils aussi bons que ChatGPT ou Claude ?', a: 'Pour les tâches courantes (chat, résumé, code usuel), les modèles à poids ouverts qui tiennent sur un GPU de 16 à 24 Go sont une alternative utilisable pour beaucoup d\'utilisateurs. Pour le raisonnement de pointe et les connaissances très rares, les plus grands modèles cloud restent devant. Avec des données privées ou sensibles, l\'arbitrage penche souvent pour le local.' },
    { q: 'Puis-je exécuter des LLMs locaux sur mon téléphone ?', a: 'Oui. Des applications comme LLM Farm et Private LLM exécutent de petits modèles sur les iPhone récents et les smartphones Android haut de gamme. Notre guide mobile retient Phi-4 Mini (3,8B, Q4_K_M) pour les téléphones de 8 Go de RAM ou plus et indique environ 13 à 18 tokens/s sur un iPhone 17 Pro ; avec 6 Go, Qwen3 1.7B ou SmolLM 2 1.7B conviennent. C\'est suffisant pour le chat, les brouillons et la consultation hors ligne.' },
    { q: 'Combien coûte l\'exécution d\'un LLM local ?', a: 'Après le matériel, le coût courant est surtout l\'électricité. Exemple : NVIDIA indique 180 W de puissance graphique totale pour la RTX 5060 Ti ; deux heures par jour à pleine charge représentent environ 11 kWh par mois pour le GPU seul, à multiplier par votre tarif. Si vous avez besoin d\'un GPU, la RTX 5060 Ti 16 Go est le choix neuf de notre guide des GPU économiques ; en France, LDLC affichait la MSI RTX 5060 Ti 16G Ventus 2X OC Plus à 1 049,95 € le 23 décembre 2026. Pour les petits modèles, un portable que vous possédez déjà avec 16 Go de RAM ne coûte rien de plus. La rentabilité dépend du nombre d\'abonnements cloud ou d\'appels d\'API payants que la configuration remplace.' },
    { q: 'Mes données sont-elles vraiment privées quand j\'utilise des LLMs locaux ?', a: 'Pour l\'étape d\'inférence, oui : avec Ollama, LM Studio ou Jan, les prompts et les documents sont traités sur votre propre machine et ne sont pas envoyés à un fournisseur de modèles. Le fichier du modèle ne contient que des poids sur disque et n\'envoie aucune donnée de lui-même. Les vérifications de mise à jour, la télémétrie optionnelle, les plugins et les modèles cloud connectés sont à part : vérifiez les réglages de chaque application. Les applications open source comme Jan, GPT4All et Ollama permettent d\'examiner le code et le trafic réseau.' },
    { q: 'Quelle est l\'application LLM local la plus simple pour les débutants ?', a: 'LM Studio est le départ le plus simple sur la plupart des PC Windows et des Mac Apple Silicon : il s\'installe comme une application de bureau classique, intègre un navigateur de modèles et ne demande pas de terminal. Jan est l\'alternative open source (Apache 2.0) au fonctionnement proche. GPT4All a l\'interface de chat la plus sobre, mais sa dernière version date de février 2025. La comparaison LM Studio vs Jan vs GPT4All donne le détail.' },
    { q: 'Les LLMs locaux peuvent-ils remplacer mon assistant de codage ?', a: 'Pour beaucoup de tâches courantes, oui. Une configuration répandue associe Ollama, Qwen3-Coder 30B (environ 19 Go) et l\'extension Continue dans VS Code ; sur les cartes plus petites, prenez Qwen2.5-Coder 7B. Votre code est traité sur votre propre machine pendant l\'inférence. GitHub Copilot Pro étant peu coûteux, la confidentialité et l\'usage hors ligne sont en général de meilleures raisons de changer que le prix.' },
    { q: 'Les LLMs locaux fonctionnent-ils complètement hors ligne ?', a: 'Oui — une fois le modèle téléchargé, toute l\'inférence est locale. Utile pour les voyages, les réseaux restreints, les environnements sécurisés et partout où Internet n\'est pas fiable.' },
    { q: 'Mes applications et scripts existants peuvent-ils utiliser un LLM local ?', a: 'Dans la plupart des cas, oui. Ollama fournit une API compatible OpenAI sur localhost:11434/v1 et LM Studio sur localhost:1234/v1 : les outils et le code écrits pour l\'API OpenAI peuvent souvent basculer en changeant l\'URL de base et le nom du modèle. Vérifiez les endpoints dont votre outil a besoin : Ollama documente notamment les chat completions, les completions, les embeddings et la liste des modèles.' },
    { q: 'Que disent le RGPD et la CNIL sur une stack LLM locale ?', a: 'Avec une inférence locale (par exemple Ollama ou vLLM, avec Jan, Open WebUI, Continue ou AnythingLLM), les prompts ne sont pas envoyés à un fournisseur de modèles externe. Si aucun tiers ne peut accéder aux données, aucun contrat de sous-traitance au titre de l\'article 28 du RGPD n\'est nécessaire pour l\'étape d\'inférence ; vos autres obligations (base légale, sécurité, registre des traitements) restent applicables. La CNIL publie des recommandations pour développer et utiliser des systèmes d\'IA conformes au RGPD ; pour des données professionnelles sensibles (santé, finance, juridique), garder l\'inférence sur vos propres machines limite le nombre de destinataires des données. Les obligations du règlement européen sur l\'IA dépendent de votre rôle (fournisseur ou déployeur) et du niveau de risque de l\'usage. Information générale, pas un conseil juridique : consultez un juriste pour votre cas.' },
    { q: 'Existe-t-il un annuaire des logiciels LLM locaux ?', a: 'Oui — l\'Annuaire des Logiciels LLM Locaux répertorie {count} outils dans {catCount} catégories (runtimes, applications de bureau, RAG, codage, agents, mobile, et plus) avec description, licence et lien pour chacun.' },
    { q: 'SillyTavern vs Open WebUI : lequel choisir ?', a: 'Ils résolvent des problèmes différents. SillyTavern est un frontend de roleplay et de chat de personnages conçu pour la gestion de personas et la fiction longue. Open WebUI est un frontend de chat et RAG généraliste conçu pour les questions-réponses sur documents et l\'usage quotidien d\'assistant. Choisissez SillyTavern pour l\'écriture créative et le travail de personnage ; choisissez Open WebUI pour la recherche, le RAG et le chat quotidien.' },
    { q: 'Obsidian vs Ollama : quelle est la différence ?', a: 'Ce ne sont pas des concurrents — Obsidian est une application de prise de notes, et Ollama un runtime de modèle local. Utilisés ensemble, Ollama exécute le modèle localement pendant qu\'un plugin Obsidian lui envoie vos notes pour résumé, questions-réponses ou aide à l\'écriture.' },
  ],
  ja: [
    { q: 'ローカルLLMとは何か、ChatGPTとどう違うのか？', a: 'ローカルLLMは、スマートフォン、ノートPC、デスクトップ、サーバーなど自分のハードウェア上で完結して動き、プロンプトをクラウドサービスに送信しません。ChatGPTはOpenAIのサーバーで動き、プロンプトはそこに送られます。ローカルLLMはプロンプトを手元のハードウェアにとどめ、モデルをダウンロードした後はオフラインで動き、トークン単位の料金もかかりません。ChatGPTはまれな話題に強く、セットアップも不要です。' },
    { q: 'ローカルLLMを実行するには強力なコンピュータが必要か？', a: 'いいえ。4 GB RAMと統合GPUでPhi-4 MiniやGemma 3 4Bなどの小さなモデルで十分です。16 GB RAMとミッドレンジGPU（RTX 3060 12 GBまたはM3 Pro）は、ほとんどの日常的なワークフローをカバーしています。ハイエンドユーザーは24+ GB VRAMを望みます。' },
    { q: 'ローカルLLMはChatGPTやClaudeと同じくらい優れているか？', a: 'チャット、要約、一般的なコードといった日常的な作業では、16～24 GBのGPUに収まるオープンウェイトモデルが多くの人にとって実用的な選択肢です。最先端の推論や非常にまれな知識では、最大級のクラウドモデルが依然として上回ります。プライベートまたは機密性の高いデータを扱うなら、ローカルが有利になることが多いです。' },
    { q: 'スマートフォンでローカルLLMを実行できるか？', a: 'はい。LLM FarmやPrivate LLMなどのアプリは、最近のiPhoneやAndroidのフラッグシップ機で小型モデルを動かせます。当サイトのモバイルガイドは、RAM 8 GB以上のスマートフォンにはPhi-4 Mini（3.8B、Q4_K_M）を選び、iPhone 17 Proで毎秒約13～18トークンとしています。RAM 6 GBの機種にはQwen3 1.7BやSmolLM 2 1.7Bが収まります。チャット、下書き、オフラインでの調べものに使えます。' },
    { q: 'ローカルLLM実行コストはいくらか？', a: 'ハードウェアを用意した後のランニングコストは主に電気代です。例として、NVIDIAはRTX 5060 Tiの総グラフィックス電力を180 Wとしており、1日2時間フル負荷で動かすとGPUだけで月に約11 kWhです。これにご自身の電気料金の単価を掛けてください。GPUが必要な場合、当サイトの予算GPUガイドでは新品の選択はRTX 5060 Ti 16 GBです。日本では2026年12月23日時点の価格.comで、PNY GeForce RTX 5060 Ti 16GB Overclocked Dual Fanが¥143,800からでした。小型モデルなら、手持ちのRAM 16 GBのノートPCで追加費用はかかりません。元が取れるかどうかは、置き換えられる有料クラウドサービスやAPI利用の量によります。' },
    { q: 'ローカルLLM使用時、データは本当にプライベートか？', a: '推論の段階については、はい。Ollama、LM Studio、Janでは、プロンプトや文書は自分のマシン上で処理され、モデル提供事業者には送信されません。モデルファイルはディスク上の重みにすぎず、それ自体がデータを送信することはありません。アップデート確認、任意のテレメトリー、プラグイン、接続したクラウドモデルは別の話なので、各アプリの設定を確認してください。Jan、GPT4All、Ollamaなどのオープンソースアプリなら、コードと通信内容を自分で確認できます。' },
    { q: '初心者向けで最も簡単なローカルLLMアプリは？', a: 'ほとんどのWindows PCとApple Silicon搭載Macでは、LM Studioが最も始めやすい選択です。通常のデスクトップアプリとしてインストールでき、モデルブラウザを内蔵し、ターミナルは不要です。Janは同様の使い勝手のオープンソース（Apache 2.0）の代替です。GPT4Allは最もシンプルなチャット画面ですが、最後のリリースは2025年2月です。詳しくはLM Studio vs Jan vs GPT4All比較をご覧ください。' },
    { q: 'ローカルLLMはコーディングアシスタントを置き換えられるか？', a: '日常的な作業の多くでは、はい。よくある構成は、Ollama、Qwen3-Coder 30B（約19 GB）、VS CodeのContinue拡張機能の組み合わせです。小さめのGPUではQwen2.5-Coder 7Bを使います。推論の間、コードは自分のマシン上で処理されます。GitHub Copilot Proは安価なので、乗り換える理由はコストよりもプライバシーとオフライン利用であることが多いです。' },
    { q: 'ローカルLLMは完全にオフラインで動作するか？', a: 'はい。モデルがダウンロードされると、すべての推論はローカルです。旅行、制限されたネットワーク、セキュアな環境、インターネットが不安定な場所に有用です。' },
    { q: '既存のアプリやスクリプトからローカルLLMを使えますか？', a: 'ほとんどの場合、使えます。OllamaはOpenAI互換APIをlocalhost:11434/v1で、LM Studioはlocalhost:1234/v1で提供しています。OpenAI API向けに作られたツールやコードは、ベースURLとモデル名を変えるだけで切り替えられることが多いです。ツールが必要とするエンドポイントを確認してください。Ollamaはchat completions、completions、embeddings、モデル一覧などを文書化しています。' },
    { q: '日本企業がローカルLLMを使う場合、個人情報保護法やAI推進法との関係は？', a: 'OllamaやvLLMなどで推論を自社のハードウェア上で実行すれば、推論の段階でプロンプトを外部のモデル提供事業者に送信しません。個人情報保護法（APPI）第28条は、外国にある第三者へ個人データを提供する場合、原則として本人の同意か、同法と同等の措置を継続的に講じる体制の整備を求めていますが、ローカル推論ではこの提供は推論の段階では生じません。安全管理措置などその他の義務は引き続き適用されます。2025年に成立したAI推進法（人工知能関連技術の研究開発及び活用の推進に関する法律）には罰則がなく、総務省・経済産業省の「AI事業者ガイドライン」と併せて、事業者に自主的なリスク対応を求めています。一般的な情報であり、法的助言ではありません。具体的な判断は専門家にご相談ください。' },
    { q: 'ローカルLLMソフトウェアのディレクトリはありますか？', a: 'はい — ローカルLLMソフトウェアディレクトリは、ランタイム、デスクトップアプリ、RAG、コーディング、エージェント、モバイルなど{catCount}カテゴリにわたる{count}件のツールを、それぞれの説明・ライセンス・リンク付きでカタログ化しています。' },
    { q: 'SillyTavern と Open WebUI、どちらを使うべきですか？', a: '両者は異なる課題を解決します。SillyTavernはペルソナ管理と長編フィクション向けのロールプレイ・キャラクターチャットフロントエンドです。Open WebUIはドキュメントQ&Aと日常的なアシスタント用途向けの汎用チャット・RAGフロントエンドです。創作やキャラクター作業にはSillyTavernを、リサーチ・RAG・日常チャットにはOpen WebUIを選んでください。' },
    { q: 'Obsidian と Ollama の違いは何ですか？', a: 'この2つは競合関係ではありません — Obsidianはノートアプリ、Ollamaはローカルモデルランタイムです。組み合わせて使う場合、Ollamaがモデルをローカルで実行し、Obsidianのプラグインがノートを送信して要約・質問応答・執筆支援を行います。' },
  ],
  zh: [
    { q: '什么是本地LLM，它与ChatGPT有什么不同？', a: '本地LLM完全在您自己的硬件（手机、笔记本电脑、台式机或服务器）上运行，不会把提示词发送给云服务。ChatGPT在OpenAI的服务器上运行，您的提示词会发送到那里。本地LLM把提示词留在您的硬件上，下载模型后可离线工作，也没有按令牌计费；ChatGPT在冷门话题上更强，而且无需设置。' },
    { q: '运行本地LLM需要强大的计算机吗？', a: '不需要。4 GB RAM和集成GPU足以运行小型模型，如Phi-4 Mini或Gemma 3 4B。16 GB RAM和中档GPU（RTX 3060 12 GB或M3 Pro）覆盖大多数日常工作流。高级用户需要24+ GB VRAM。' },
    { q: '本地LLM与ChatGPT或Claude一样好吗？', a: '对于日常任务（聊天、摘要、常见代码），能装进16–24 GB显卡的开放权重模型对很多用户来说是可用的替代方案。在前沿推理和非常冷门的知识上，最大的云端模型仍然领先。如果您的数据是私密或敏感的，权衡结果通常更偏向本地。' },
    { q: '我能在手机上运行本地LLM吗？', a: '可以。LLM Farm和Private LLM等应用能在较新的iPhone和旗舰Android手机上运行小模型。我们的移动端指南为8 GB及以上内存的手机推荐Phi-4 Mini（3.8B，Q4_K_M），并给出iPhone 17 Pro上约每秒13–18个令牌的速度；6 GB内存的手机可运行Qwen3 1.7B或SmolLM 2 1.7B。这足以用于聊天、起草和离线查阅。' },
    { q: '运行本地LLM的成本是多少？', a: '硬件之外，运行成本主要是电费。举例来说，NVIDIA标注RTX 5060 Ti的总图形功耗为180 W，每天满载两小时，仅GPU每月约耗电11 kWh，再乘以您当地的电价即可。如果需要购买GPU，我们的预算GPU指南把RTX 5060 Ti 16 GB列为全新卡首选，2026年10月和11月美国报价在$617.99至$849.99之间。运行小模型时，您已有的16 GB内存笔记本电脑无需额外花费。是否划算，取决于这套配置能替代多少付费云订阅或API调用。' },
    { q: '使用本地LLM时，我的数据真的是私人的吗？', a: '就推理环节而言，是的：使用Ollama、LM Studio或Jan时，提示词和文档在您自己的机器上处理，不会发送给模型提供商。模型文件只是磁盘上的权重，本身不会发送数据。更新检查、可选遥测、插件以及您接入的云端模型是另外一回事，请检查每个应用的设置。Jan、GPT4All和Ollama等开源应用可以让您查看代码和网络流量。' },
    { q: '对初学者来说最简单的本地LLM应用是什么？', a: '在大多数Windows电脑和Apple Silicon Mac上，LM Studio是最容易上手的：像普通桌面应用一样安装，内置模型浏览器，不需要终端。Jan是工作方式相近的开源替代（Apache 2.0）。GPT4All的聊天界面最简洁，但最近一次发布是在2025年2月。详情请看LM Studio vs Jan vs GPT4All对比。' },
    { q: '本地LLM能否替代我的编码助手？', a: '对很多日常任务来说可以。常见配置是Ollama加Qwen3-Coder 30B（约19 GB）以及VS Code中的Continue扩展；显存较小的显卡可用Qwen2.5-Coder 7B。推理期间，您的代码在自己的机器上处理。由于GitHub Copilot Pro价格不高，隐私和离线使用通常比成本更值得作为切换理由。' },
    { q: '本地LLM能完全离线工作吗？', a: '可以。下载模型后，所有推理都在本地进行。适用于旅行、受限网络、安全环境以及任何互联网不可靠的地方。' },
    { q: '现有的应用和脚本能使用本地 LLM 吗？', a: '大多数情况下可以。Ollama 在 localhost:11434/v1 提供兼容 OpenAI 的 API，LM Studio 则在 localhost:1234/v1 提供。为 OpenAI API 编写的工具和代码，通常只需修改 base URL 和模型名称即可切换。请确认您的工具需要哪些端点：Ollama 的文档列出了 chat completions、completions、embeddings 和模型列表等。' },
    { q: '在中国使用本地 LLM 需要注意哪些法规？', a: '在自有硬件上运行推理（例如Ollama或vLLM，搭配Jan、Open WebUI、Continue或AnythingLLM），推理环节不会把提示词发送给外部模型提供商，也不会向境外提供提示词数据。《个人信息保护法》（PIPL）第38条规定，向境外提供个人信息须具备安全评估、个人信息保护认证或标准合同等条件之一。国家互联网信息办公室（CAC）的《生成式人工智能服务管理暂行办法》（2023年）要求面向公众提供生成式AI服务的提供者履行备案等义务；仅在内部使用的模型通常不属于面向公众的服务，但具体适用取决于使用场景。以上为一般信息，不构成法律意见，请咨询法律顾问。' },
    { q: '有本地LLM软件的目录吗？', a: '有 — 本地LLM软件目录收录了{catCount}个类别中的{count}款工具(运行时、桌面应用、RAG、编码、代理、移动端等),每款都附有描述、许可证和链接。' },
    { q: 'SillyTavern 与 Open WebUI:应该选哪个？', a: '两者解决的是不同的问题。SillyTavern 是为角色管理和长篇小说创作设计的角色扮演聊天前端。Open WebUI 是为文档问答和日常助手使用设计的通用聊天与RAG前端。创意写作和角色扮演选择 SillyTavern;研究、RAG和日常聊天选择 Open WebUI。' },
    { q: 'Obsidian 与 Ollama 有什么区别？', a: '两者不是竞品——Obsidian 是笔记应用,Ollama 是本地模型运行时。搭配使用时,Ollama 在本地运行模型,而 Obsidian 插件将笔记发送给它进行摘要、问答或写作辅助。' },
  ],
  es: [
    { q: '¿Qué es un LLM local y cómo difiere de ChatGPT?', a: 'Un LLM local se ejecuta por completo en tu propio hardware (teléfono, portátil, PC de escritorio o servidor) sin enviar prompts a ningún servicio en la nube. ChatGPT se ejecuta en servidores de OpenAI y envía tus prompts allí. Los LLMs locales mantienen los prompts en tu hardware, funcionan sin conexión una vez descargado el modelo y no tienen costo por token; ChatGPT rinde mejor en temas poco comunes y no requiere configuración.' },
    { q: '¿Necesito una computadora potente para ejecutar LLMs locales?', a: 'No. 4 GB de RAM e una GPU integrada es suficiente para modelos pequeños como Phi-4 Mini o Gemma 3 4B. 16 GB de RAM y una GPU de rango medio (RTX 3060 12 GB o M3 Pro) cubre la mayoría de flujos de trabajo diarios. Los usuarios avanzados quieren 24+ GB VRAM.' },
    { q: '¿Los LLMs locales son tan buenos como ChatGPT o Claude?', a: 'Para tareas diarias (chat, resúmenes, código común), los modelos de pesos abiertos que caben en una GPU de 16–24 GB son una alternativa útil para muchas personas. En razonamiento de frontera y conocimiento muy poco común, los modelos más grandes en la nube siguen por delante. Si tus datos son privados o sensibles, el balance suele favorecer lo local.' },
    { q: '¿Puedo ejecutar LLMs locales en mi teléfono?', a: 'Sí. Apps como LLM Farm y Private LLM ejecutan modelos pequeños en iPhone recientes y en móviles Android de gama alta. Nuestra guía móvil elige Phi-4 Mini (3.8B, Q4_K_M) para teléfonos con 8 GB de RAM o más e indica unos 13–18 tokens/seg en un iPhone 17 Pro; en equipos con 6 GB caben Qwen3 1.7B o SmolLM 2 1.7B. Sirve para chat, borradores y consulta sin conexión.' },
    { q: '¿Cuánto cuesta ejecutar un LLM local?', a: 'Después del hardware, el costo de uso es sobre todo electricidad. Ejemplo: NVIDIA indica 180 W de potencia gráfica total para la RTX 5060 Ti; dos horas al día a plena carga son unos 11 kWh al mes solo para la GPU; multiplícalo por tu tarifa. Si necesitas una GPU, la RTX 5060 Ti de 16 GB es la elección nueva de nuestra guía de GPU económicas; en España, PcComponentes la listaba desde 879,99 € (PNY Overclocked Dual Fan) el 23 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales. Para modelos pequeños, un portátil que ya tengas con 16 GB de RAM no cuesta nada extra. Que compense depende de cuántas suscripciones en la nube o llamadas de API de pago reemplace la configuración.' },
    { q: '¿Mis datos realmente son privados cuando uso LLMs locales?', a: 'En el paso de inferencia, sí: con Ollama, LM Studio o Jan, los prompts y documentos se procesan en tu propio equipo y no se envían a un proveedor de modelos. El archivo del modelo son solo pesos en disco y no envía datos por sí mismo. Las comprobaciones de actualizaciones, la telemetría opcional, los plugins y cualquier modelo en la nube que conectes son aparte, así que revisa la configuración de cada app. Las apps open source como Jan, GPT4All y Ollama te permiten revisar el código y el tráfico de red.' },
    { q: '¿Cuál es la aplicación LLM local más fácil para principiantes?', a: 'LM Studio es el inicio más sencillo en la mayoría de PC con Windows y Mac con Apple Silicon: se instala como una app de escritorio normal, trae un navegador de modelos integrado y no necesita terminal. Jan es la alternativa open source (Apache 2.0) con un flujo parecido. GPT4All tiene la interfaz de chat más simple, pero su última versión salió en febrero de 2025. La comparación LM Studio vs Jan vs GPT4All tiene los detalles.' },
    { q: '¿Pueden los LLMs locales reemplazar mi asistente de código?', a: 'Para muchas tareas diarias, sí. Una configuración habitual es Ollama con Qwen3-Coder 30B (unos 19 GB) y la extensión Continue en VS Code; en tarjetas más pequeñas, Qwen2.5-Coder 7B. Tu código se procesa en tu propio equipo durante la inferencia. Como GitHub Copilot Pro es barato, la privacidad y el uso sin conexión suelen ser mejores motivos para cambiar que el costo.' },
    { q: '¿Los LLMs locales funcionan completamente offline?', a: 'Sí — una vez que el modelo se descarga, toda la inferencia es local. Útil para viajes, redes restringidas, entornos seguros y cualquier lugar donde la conexión a internet sea poco fiable.' },
    { q: '¿Pueden mis apps y scripts actuales usar un LLM local?', a: 'En la mayoría de los casos, sí. Ollama ofrece una API compatible con OpenAI en localhost:11434/v1 y LM Studio en localhost:1234/v1, así que las herramientas y el código escritos para la API de OpenAI suelen poder cambiar modificando la URL base y el nombre del modelo. Revisa qué endpoints necesita tu herramienta: Ollama documenta, entre otros, chat completions, completions, embeddings y el listado de modelos.' },
    { q: '¿Qué exigen el RGPD y las leyes de Latinoamérica a un stack de LLM local?', a: 'Con inferencia local (por ejemplo Ollama o vLLM, con Jan, Open WebUI, Continue o AnythingLLM), los prompts no se envían a un proveedor de modelos externo. En España, la autoridad de control del RGPD es la Agencia Española de Protección de Datos (AEPD): si ningún tercero puede acceder a los datos, no hace falta un contrato de encargado del tratamiento conforme al artículo 28 del RGPD para el paso de inferencia, pero el resto de tus obligaciones (base jurídica, seguridad, registro de actividades) sigue vigente. En Latinoamérica rigen leyes propias, como la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México), la Ley 25.326 (Argentina) o la Ley 1581 de 2012 (Colombia). Es información general, no asesoramiento jurídico; consulta a un abogado para tu caso.' },
    { q: '¿Existe un directorio de software LLM local?', a: 'Sí — el Directorio de Software LLM Local cataloga {count} herramientas en {catCount} categorías (runtimes, aplicaciones de escritorio, RAG, código, agentes, móvil y más) con descripción, licencia y enlace para cada una.' },
    { q: 'SillyTavern vs Open WebUI: ¿cuál debería usar?', a: 'Resuelven problemas diferentes. SillyTavern es un frontend de roleplay y chat de personajes diseñado para gestión de personas y ficción extensa. Open WebUI es un frontend de chat y RAG de propósito general diseñado para preguntas sobre documentos y uso diario como asistente. Elige SillyTavern para escritura creativa y trabajo de personajes; elige Open WebUI para investigación, RAG y chat diario.' },
    { q: 'Obsidian vs Ollama: ¿cuál es la diferencia?', a: 'No son competidores — Obsidian es una aplicación de notas y Ollama es un runtime de modelo local. Usados juntos, Ollama ejecuta el modelo localmente mientras un plugin de Obsidian le envía tus notas para resumen, preguntas y respuestas, o asistencia de escritura.' },
  ],
  pt: [
    { q: 'O que é um LLM local e como ele difere do ChatGPT?', a: 'Um LLM local roda inteiramente no seu próprio hardware (celular, notebook, computador ou servidor), sem enviar prompts para nenhum serviço na nuvem. O ChatGPT roda nos servidores da OpenAI e envia seus prompts para lá. LLMs locais mantêm os prompts no seu hardware, funcionam offline depois que o modelo é baixado e não têm custo por token; o ChatGPT vai melhor em temas raros e não exige configuração.' },
    { q: 'Preciso de um computador potente para rodar LLMs locais?', a: 'Não. 4 GB de RAM e uma GPU integrada bastam para modelos pequenos como Phi-4 Mini ou Gemma 3 4B. 16 GB de RAM e uma GPU intermediária (RTX 3060 12 GB ou M3 Pro) cobrem a maioria dos fluxos de trabalho do dia a dia. Usuários avançados querem 24+ GB de VRAM.' },
    { q: 'LLMs locais são tão bons quanto ChatGPT ou Claude?', a: 'Para tarefas do dia a dia (chat, resumos, código comum), modelos de pesos abertos que cabem em uma GPU de 16–24 GB são uma alternativa útil para muita gente. Em raciocínio de fronteira e conhecimento muito raro, os maiores modelos na nuvem ainda lideram. Se os seus dados são privados ou sensíveis, o equilíbrio costuma favorecer o local.' },
    { q: 'Posso rodar LLMs locais no meu celular?', a: 'Sim. Apps como LLM Farm e Private LLM rodam modelos pequenos em iPhones recentes e em celulares Android topo de linha. O nosso guia mobile escolhe o Phi-4 Mini (3.8B, Q4_K_M) para celulares com 8 GB de RAM ou mais e indica cerca de 13–18 tokens/seg em um iPhone 17 Pro; aparelhos com 6 GB comportam o Qwen3 1.7B ou o SmolLM 2 1.7B. Dá para usar em chat, rascunhos e consulta offline.' },
    { q: 'Quanto custa rodar um LLM local?', a: 'Depois do hardware, o custo de uso é principalmente eletricidade. Exemplo: a NVIDIA informa 180 W de potência gráfica total para a RTX 5060 Ti; duas horas por dia em carga máxima dão cerca de 11 kWh por mês só para a GPU; multiplique pela sua tarifa. Se você precisa de uma GPU, a RTX 5060 Ti de 16 GB é a escolha nova do nosso guia de GPUs econômicas, anunciada nos EUA entre US$ 617,99 e US$ 849,99 em outubro e novembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação. Para modelos pequenos, um notebook que você já tem com 16 GB de RAM não custa nada a mais. Se compensa ou não depende de quantas assinaturas de nuvem ou chamadas de API pagas a configuração substitui.' },
    { q: 'Meus dados são realmente privados ao usar LLMs locais?', a: 'Na etapa de inferência, sim: com Ollama, LM Studio ou Jan, prompts e documentos são processados na sua própria máquina e não são enviados a um provedor de modelos. O arquivo do modelo são apenas pesos no disco e não envia dados por conta própria. Verificações de atualização, telemetria opcional, plugins e qualquer modelo na nuvem que você conectar são outra coisa, então confira as configurações de cada app. Apps open source como Jan, GPT4All e Ollama permitem verificar o código e o tráfego de rede.' },
    { q: 'Qual é o app de LLM local mais fácil para iniciantes?', a: 'O LM Studio é o começo mais fácil na maioria dos PCs com Windows e Macs com Apple Silicon: instala como um app de desktop comum, tem navegador de modelos embutido e não precisa de terminal. O Jan é a alternativa open source (Apache 2.0) com fluxo parecido. O GPT4All tem a interface de chat mais simples, mas a última versão saiu em fevereiro de 2025. A comparação LM Studio vs Jan vs GPT4All traz os detalhes.' },
    { q: 'LLMs locais podem substituir meu assistente de código?', a: 'Para muitas tarefas do dia a dia, sim. Uma configuração comum é o Ollama com o Qwen3-Coder 30B (cerca de 19 GB) e a extensão Continue no VS Code; em placas menores, use o Qwen2.5-Coder 7B. O seu código é processado na sua própria máquina durante a inferência. Como o GitHub Copilot Pro é barato, privacidade e uso offline costumam ser motivos mais fortes para trocar do que o custo.' },
    { q: 'LLMs locais funcionam totalmente offline?', a: 'Sim — uma vez que o modelo é baixado, toda a inferência é local. Útil para viagens, redes restritas, ambientes seguros e qualquer lugar onde a internet seja instável.' },
    { q: 'Meus apps e scripts atuais podem usar um LLM local?', a: 'Na maioria dos casos, sim. O Ollama oferece uma API compatível com a OpenAI em localhost:11434/v1 e o LM Studio em localhost:1234/v1, então ferramentas e código feitos para a API da OpenAI costumam mudar só trocando a URL base e o nome do modelo. Confira quais endpoints a sua ferramenta precisa: o Ollama documenta, entre outros, chat completions, completions, embeddings e a lista de modelos.' },
    { q: 'O que a LGPD exige de um stack de LLM local?', a: 'Com inferência local (por exemplo Ollama ou vLLM, com Jan, Open WebUI, Continue ou AnythingLLM), os prompts não são enviados a um provedor de modelos externo. A LGPD (Lei nº 13.709/2018) é fiscalizada pela ANPD. Se nenhum terceiro puder acessar os dados, a etapa de inferência não envolve um operador externo nem uma transferência internacional; as transferências internacionais são reguladas pelos artigos 33 a 36 da LGPD e pela Resolução CD/ANPD nº 19/2024, que prevê cláusulas-padrão contratuais. As demais obrigações (base legal, segurança, registro das operações de tratamento) continuam valendo. Isto é informação geral, não aconselhamento jurídico; consulte um advogado para o seu caso.' },
    { q: 'Existe um diretório de software LLM local?', a: 'Sim — o Diretório de Software LLM Local cataloga {count} ferramentas em {catCount} categorias (runtimes, apps de desktop, RAG, código, agentes, mobile e mais) com descrição, licença e link para cada uma.' },
    { q: 'SillyTavern vs Open WebUI: qual devo usar?', a: 'Eles resolvem problemas diferentes. O SillyTavern é um frontend de roleplay e chat de personagens feito para gestão de personas e ficção longa. O Open WebUI é um frontend de chat e RAG de propósito geral feito para perguntas sobre documentos e uso diário como assistente. Escolha o SillyTavern para escrita criativa e trabalho de personagens; escolha o Open WebUI para pesquisa, RAG e chat diário.' },
    { q: 'Obsidian vs Ollama: qual é a diferença?', a: 'Eles não são concorrentes — o Obsidian é um app de notas, e o Ollama é um runtime de modelo local. Usados juntos, o Ollama roda o modelo localmente enquanto um plugin do Obsidian envia suas notas para resumo, perguntas e respostas ou ajuda na escrita.' },
  ],
  ar: [
    { q: 'ما هو LLM المحلي وكيف يختلف عن ChatGPT؟', a: 'يعمل نموذج LLM المحلي بالكامل على أجهزتك الخاصة (هاتف أو حاسوب محمول أو مكتبي أو خادم) دون إرسال مطالباتك إلى أي خدمة سحابية. يعمل ChatGPT على خوادم OpenAI وتُرسَل مطالباتك إليها. تُبقي نماذج LLM المحلية المطالبات على أجهزتك، وتعمل دون اتصال بعد تنزيل النموذج، ولا تفرض تكلفة لكل رمز؛ أما ChatGPT فأقوى في الموضوعات النادرة ولا يحتاج إلى إعداد.' },
    { q: 'هل أحتاج إلى حاسوب قوي لتشغيل نماذج LLM المحلية؟', a: 'لا. 4 جيجابايت من ذاكرة الوصول العشوائي ووحدة معالجة رسومات مدمجة تكفي للنماذج الصغيرة مثل Phi-4 Mini أو Gemma 3 4B. 16 جيجابايت من الذاكرة ووحدة معالجة رسومات متوسطة (RTX 3060 12 GB أو M3 Pro) تغطي معظم سير العمل اليومية. يريد المستخدمون المتقدمون 24 جيجابايت VRAM أو أكثر.' },
    { q: 'هل نماذج LLM المحلية جيدة مثل ChatGPT أو Claude؟', a: 'للمهام اليومية (الدردشة والتلخيص والكود الشائع) تُعدّ النماذج مفتوحة الأوزان التي تتسع لها بطاقة رسومية بذاكرة 16–24 GB بديلًا عمليًا لكثير من المستخدمين. أما في الاستدلال المتقدم والمعرفة النادرة جدًا فلا تزال أكبر النماذج السحابية في المقدمة. وإذا كانت بياناتك خاصة أو حساسة فغالبًا ما يميل الميزان لصالح التشغيل المحلي.' },
    { q: 'هل يمكنني تشغيل نماذج LLM المحلية على هاتفي؟', a: 'نعم. تطبيقات مثل LLM Farm وPrivate LLM تشغّل نماذج صغيرة على هواتف iPhone الحديثة وهواتف Android الرائدة. يختار دليلنا للهواتف نموذج Phi-4 Mini (3.8B، Q4_K_M) للهواتف التي تملك 8 GB من الذاكرة أو أكثر، ويذكر نحو 13–18 رمزًا في الثانية على iPhone 17 Pro؛ أما الهواتف بذاكرة 6 GB فيناسبها Qwen3 1.7B أو SmolLM 2 1.7B. وهذا يكفي للدردشة والمسودات والمراجعة دون اتصال.' },
    { q: 'كم تكلفة تشغيل نموذج LLM محلي؟', a: 'بعد شراء الأجهزة، تكون تكلفة التشغيل في الغالب هي الكهرباء. مثال: تذكر NVIDIA أن القدرة الرسومية الإجمالية لبطاقة RTX 5060 Ti هي 180 W، فتشغيلها بحمل كامل ساعتين يوميًا يستهلك نحو 11 kWh شهريًا للبطاقة وحدها؛ اضربها في تعرفة الكهرباء لديك. إذا احتجت إلى بطاقة رسومية، فإن RTX 5060 Ti 16 GB هي اختيار البطاقات الجديدة في دليلنا للبطاقات الاقتصادية، وقد عُرضت في الولايات المتحدة بين 617.99 و849.99 دولارًا في أكتوبر ونوفمبر 2026. وتختلف الأسعار المحلية حسب السوق والرسوم الجمركية. أما للنماذج الصغيرة فيكفي حاسوب محمول تملكه بذاكرة 16 GB دون تكلفة إضافية. ويتوقف جدوى ذلك على عدد الاشتراكات السحابية أو استدعاءات API المدفوعة التي يحلّ محلها.' },
    { q: 'هل بياناتي خاصة فعلاً عند استخدام نماذج LLM المحلية؟', a: 'في خطوة الاستدلال نعم: مع Ollama أو LM Studio أو Jan تُعالَج المطالبات والمستندات على جهازك ولا تُرسَل إلى مزوّد نماذج. ملف النموذج مجرد أوزان على القرص ولا يرسل بيانات من تلقاء نفسه. أما التحقق من التحديثات والقياس عن بُعد الاختياري والإضافات وأي نموذج سحابي تربطه فأمور منفصلة، لذا راجع إعدادات كل تطبيق. وتتيح التطبيقات مفتوحة المصدر مثل Jan وGPT4All وOllama فحص الكود وحركة الشبكة بنفسك.' },
    { q: 'ما هو أسهل تطبيق LLM محلي للمبتدئين؟', a: 'يُعدّ LM Studio أسهل بداية على معظم أجهزة Windows وأجهزة Mac بمعالجات Apple Silicon: يُثبَّت كأي تطبيق سطح مكتب، ويضم متصفحًا مدمجًا للنماذج، ولا يحتاج إلى طرفية. وJan هو البديل مفتوح المصدر (Apache 2.0) بطريقة عمل مشابهة. أما GPT4All فواجهة الدردشة فيه هي الأبسط، لكن آخر إصدار له صدر في فبراير 2025. تجد التفاصيل في مقارنة LM Studio مقابل Jan مقابل GPT4All.' },
    { q: 'هل يمكن لنماذج LLM المحلية أن تحل محل مساعد البرمجة لديّ؟', a: 'في كثير من المهام اليومية نعم. من الإعدادات الشائعة Ollama مع Qwen3-Coder 30B (نحو 19 GB) وإضافة Continue في VS Code؛ وعلى البطاقات الأصغر استخدم Qwen2.5-Coder 7B. يُعالَج الكود على جهازك أثناء الاستدلال. ولأن GitHub Copilot Pro منخفض التكلفة، فإن الخصوصية والعمل دون اتصال يكونان عادةً سببين أقوى للتحول من التكلفة.' },
    { q: 'هل تعمل نماذج LLM المحلية دون اتصال بالكامل؟', a: 'نعم — بمجرد تنزيل النموذج، يتم كل الاستدلال محلياً. مفيد للسفر والشبكات المقيّدة والبيئات الآمنة وأي مكان يكون فيه الإنترنت غير موثوق.' },
    { q: 'هل يمكن لتطبيقاتي ونصوصي البرمجية الحالية استخدام LLM محلي؟', a: 'نعم في معظم الحالات. يوفّر Ollama واجهة API متوافقة مع OpenAI على localhost:11434/v1، ويوفّرها LM Studio على localhost:1234/v1، لذا يمكن غالبًا تحويل الأدوات والكود المكتوب لواجهة OpenAI بتغيير عنوان URL الأساسي واسم النموذج. تحقّق من نقاط النهاية التي تحتاجها أداتك: يوثّق Ollama من بينها chat completions وcompletions وembeddings وقائمة النماذج.' },
    { q: 'ما الأنظمة التي تنطبق على تشغيل LLM محلي في السعودية والإمارات؟', a: 'عند تشغيل الاستدلال على أجهزتك (مثل Ollama أو vLLM مع Jan أو Open WebUI أو Continue أو AnythingLLM) لا تُرسَل المطالبات إلى مزوّد نماذج خارجي في خطوة الاستدلال. في السعودية أصبح نظام حماية البيانات الشخصية (PDPL) نافذًا بالكامل منذ 14 سبتمبر 2024، وتنظّم الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA) نقل البيانات الشخصية إلى خارج المملكة بلائحة خاصة. وفي الإمارات يسري المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية. وتبقى الالتزامات الأخرى (الأساس النظامي والأمن والسجلات) سارية. هذه معلومات عامة وليست استشارة قانونية؛ استشر مختصًا قانونيًا لحالتك.' },
    { q: 'هل يوجد دليل لبرمجيات LLM المحلية؟', a: 'نعم — يُصنّف دليل برمجيات LLM المحلية {count} أداة ضمن {catCount} فئات (بيئات التشغيل، تطبيقات سطح المكتب، RAG، البرمجة، الوكلاء، الهاتف المحمول وغيرها) مع وصف وترخيص ورابط لكل أداة.' },
    { q: 'SillyTavern مقابل Open WebUI: أيهما يجب أن تستخدم؟', a: 'كل منهما يحل مشكلة مختلفة. SillyTavern واجهة لعب الأدوار والدردشة الشخصياتية، مصممة لإدارة الشخصيات والكتابة الطويلة. Open WebUI واجهة دردشة وRAG عامة، مصممة للإجابة عن أسئلة المستندات والاستخدام اليومي كمساعد. اختر SillyTavern للكتابة الإبداعية وعمل الشخصيات؛ واختر Open WebUI للبحث وRAG والدردشة اليومية.' },
    { q: 'Obsidian مقابل Ollama: ما الفرق؟', a: 'إنهما ليسا منافسين — Obsidian تطبيق لتدوين الملاحظات، وOllama بيئة تشغيل نماذج محلية. عند استخدامهما معاً، يشغّل Ollama النموذج محلياً بينما يرسل إضافة في Obsidian ملاحظاتك إليه للتلخيص أو الإجابة عن الأسئلة أو المساعدة في الكتابة.' },
  ],
  ko: [
    { q: '로컬 LLM이란 무엇이고 ChatGPT와 어떻게 다른가요?', a: '로컬 LLM은 스마트폰, 노트북, 데스크톱, 서버 등 자신의 하드웨어에서 완전히 실행되며 프롬프트를 클라우드 서비스로 보내지 않습니다. ChatGPT는 OpenAI 서버에서 실행되며 프롬프트가 그곳으로 전송됩니다. 로컬 LLM은 프롬프트를 자신의 하드웨어에 두고, 모델을 내려받은 뒤에는 오프라인에서 작동하며, 토큰당 비용이 없습니다. ChatGPT는 드문 주제에 더 강하고 별도 설정이 필요 없습니다.' },
    { q: '로컬 LLM을 실행하려면 강력한 컴퓨터가 필요한가요?', a: '아닙니다. Phi-4 Mini나 Gemma 3 4B 같은 소형 모델은 4GB RAM과 내장 GPU로 충분합니다. 16GB RAM과 중급 GPU(RTX 3060 12GB 또는 M3 Pro)는 대부분의 일상 워크플로를 커버합니다. 고급 사용자는 24GB 이상의 VRAM을 원합니다.' },
    { q: '로컬 LLM이 ChatGPT나 Claude만큼 좋은가요?', a: '채팅, 요약, 일반적인 코드 같은 일상 작업에서는 16~24 GB GPU에 들어가는 오픈 웨이트 모델이 많은 사용자에게 쓸 만한 대안입니다. 최첨단 추론과 매우 드문 지식에서는 가장 큰 클라우드 모델이 여전히 앞섭니다. 개인 정보나 민감한 데이터를 다룬다면 로컬이 유리한 경우가 많습니다.' },
    { q: '스마트폰에서 로컬 LLM을 실행할 수 있나요?', a: '네. LLM Farm, Private LLM 같은 앱은 최신 iPhone과 안드로이드 플래그십 기기에서 소형 모델을 실행합니다. 당사의 모바일 가이드는 RAM 8 GB 이상 스마트폰에 Phi-4 Mini(3.8B, Q4_K_M)를 권하며, iPhone 17 Pro에서 초당 약 13~18토큰으로 제시합니다. RAM 6 GB 기기에는 Qwen3 1.7B나 SmolLM 2 1.7B가 맞습니다. 채팅, 초안 작성, 오프라인 참고에 쓸 수 있습니다.' },
    { q: '로컬 LLM 실행 비용은 얼마인가요?', a: '하드웨어를 갖춘 뒤의 운영 비용은 주로 전기료입니다. 예를 들어 NVIDIA는 RTX 5060 Ti의 총 그래픽 전력을 180 W로 제시하므로, 하루 2시간 최대 부하로 쓰면 GPU만 월 약 11 kWh입니다. 여기에 사용 중인 전기 요금 단가를 곱하십시오. GPU가 필요하다면 당사의 가성비 GPU 가이드는 신품으로 RTX 5060 Ti 16 GB를 선택합니다. 국내에서는 2026년 12월 23일 다나와 검색 기준 최저가가 ₩1,213,160(COLORFUL RTX 5060 Ti GAMING DUO V2 16GB)이었습니다. 소형 모델이라면 이미 가진 RAM 16 GB 노트북으로 추가 비용 없이 시작할 수 있습니다. 비용을 회수할 수 있는지는 이 구성이 유료 클라우드 구독이나 API 호출을 얼마나 대체하느냐에 달려 있습니다.' },
    { q: '로컬 LLM을 사용할 때 데이터가 정말 비공개인가요?', a: '추론 단계에서는 그렇습니다. Ollama, LM Studio, Jan을 쓰면 프롬프트와 문서가 자신의 컴퓨터에서 처리되며 모델 제공업체로 전송되지 않습니다. 모델 파일은 디스크의 가중치일 뿐이며 스스로 데이터를 보내지 않습니다. 업데이트 확인, 선택적 텔레메트리, 플러그인, 연결한 클라우드 모델은 별개이므로 각 앱의 설정을 확인하십시오. Jan, GPT4All, Ollama 같은 오픈소스 앱은 코드와 네트워크 트래픽을 직접 확인할 수 있습니다.' },
    { q: '초보자에게 가장 쉬운 로컬 LLM 앱은 무엇인가요?', a: '대부분의 Windows PC와 Apple Silicon Mac에서는 LM Studio가 가장 쉬운 시작점입니다. 일반 데스크톱 앱처럼 설치되고, 모델 브라우저가 내장되어 있으며, 터미널이 필요 없습니다. Jan은 비슷한 방식의 오픈소스(Apache 2.0) 대안입니다. GPT4All은 채팅 화면이 가장 단순하지만 마지막 릴리스는 2025년 2월입니다. 자세한 내용은 LM Studio vs Jan vs GPT4All 비교를 참고하십시오.' },
    { q: '로컬 LLM이 코딩 어시스턴트를 대체할 수 있나요?', a: '많은 일상 작업에서는 가능합니다. 흔한 구성은 Ollama와 Qwen3-Coder 30B(약 19 GB), VS Code의 Continue 확장 프로그램 조합이며, 작은 그래픽카드에서는 Qwen2.5-Coder 7B를 씁니다. 추론하는 동안 코드는 자신의 컴퓨터에서 처리됩니다. GitHub Copilot Pro는 저렴하기 때문에 전환 이유로는 비용보다 개인정보 보호와 오프라인 사용이 더 큰 경우가 많습니다.' },
    { q: '로컬 LLM이 완전히 오프라인으로 작동하나요?', a: '네 — 모델을 다운로드하면 모든 추론이 로컬에서 이루어집니다. 여행, 제한된 네트워크, 보안 환경, 인터넷이 불안정한 모든 곳에서 유용합니다.' },
    { q: '기존 앱과 스크립트에서 로컬 LLM을 쓸 수 있나요?', a: '대부분의 경우 가능합니다. Ollama는 localhost:11434/v1에서, LM Studio는 localhost:1234/v1에서 OpenAI 호환 API를 제공하므로 OpenAI API용으로 작성된 도구와 코드는 base URL과 모델 이름만 바꿔 전환할 수 있는 경우가 많습니다. 도구에 필요한 엔드포인트를 확인하십시오. Ollama는 chat completions, completions, embeddings, 모델 목록 등을 문서화하고 있습니다.' },
    { q: '한국에서 로컬 LLM을 쓸 때 개인정보 보호법과 AI 기본법은 어떻게 적용되나요?', a: 'Ollama나 vLLM 같은 런타임으로 자체 하드웨어에서 추론하면 추론 단계에서 프롬프트가 외부 모델 제공업체로 전송되지 않습니다. 개인정보 보호법은 개인정보보호위원회가 소관하며, 제28조의8은 개인정보를 국외로 이전할 때 정보주체의 동의 등 법에 정한 요건을 갖추도록 요구합니다. 로컬 추론에서는 추론 단계의 국외 이전이 발생하지 않지만, 안전성 확보 조치 등 다른 의무는 그대로 적용됩니다. 2026년 1월 22일 시행된 「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」(AI 기본법)은 주로 AI 사업자를 대상으로 고영향 AI와 생성형 AI 결과물 표시 등의 의무를 정합니다. 이 내용은 일반 정보이며 법률 자문이 아닙니다. 구체적인 사안은 전문가와 상담하십시오.' },
    { q: '로컬 LLM 소프트웨어 디렉터리가 있나요?', a: '네 — 로컬 LLM 소프트웨어 디렉터리는 런타임, 데스크톱 앱, RAG, 코딩, 에이전트, 모바일 등 {catCount}개 카테고리에 걸쳐 {count}개 도구를 각각의 설명, 라이선스, 링크와 함께 정리해 두었습니다.' },
    { q: 'SillyTavern과 Open WebUI, 어느 것을 사용해야 하나요?', a: '둘은 서로 다른 문제를 해결합니다. SillyTavern은 페르소나 관리와 장편 픽션을 위한 롤플레이·캐릭터 채팅 프론트엔드입니다. Open WebUI는 문서 질의응답과 일상적인 어시스턴트 용도를 위한 범용 채팅·RAG 프론트엔드입니다. 창작과 캐릭터 작업에는 SillyTavern을, 리서치·RAG·일상 채팅에는 Open WebUI를 선택하세요.' },
    { q: 'Obsidian과 Ollama의 차이는 무엇인가요?', a: '둘은 경쟁 관계가 아닙니다 — Obsidian은 노트 앱이고, Ollama는 로컬 모델 런타임입니다. 함께 사용할 경우 Ollama가 모델을 로컬에서 실행하고, Obsidian 플러그인이 노트를 보내 요약, 질의응답, 글쓰기 지원을 받습니다.' },
  ],
}

function PowerArticleCard({ content: powerLLMContent, slug, dot, lang }: { content: PowerContent; slug: string; dot: string; lang: 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko' }) {
  const contentKey = POWER_LLM_SLUG_TO_KEY[slug] ?? slug
  const hasContent =
    !!powerLLMContent[contentKey]?.['en'] &&
    Object.keys(powerLLMContent[contentKey]?.['en']?.sections ?? {}).length > 0
  const brief = POWER_LLM_BRIEFS[slug]
  const linkable = hasContent || !!brief
  const title =
    powerLLMContent[contentKey]?.[lang]?.title ??
    powerLLMContent[contentKey]?.['en']?.title ??
    brief?.title ?? slugToTitle(slug)

  if (!linkable) {
    return (
      <div className="flex items-start gap-3 bg-card border border-primary/10 rounded-xl p-4 opacity-50 cursor-default select-none">
        <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2 bg-gray-300" />
        <span className="text-text-secondary text-sm font-medium leading-snug flex-1">
          {title}
          <span className="ml-2 text-xs font-normal opacity-60">· soon</span>
        </span>
      </div>
    )
  }

  const publishDate = powerLLMContent[contentKey]?.['en']?.publishDate
  const dateModified = powerLLMContent[contentKey]?.['en']?.dateModified
  const showNew = isNewArticle(publishDate)
  const showUpdated = !showNew && isUpdatedArticle(publishDate, dateModified)

  return (
    <div className={`relative h-full transition-all rounded-xl ${showNew ? 'ring-2 ring-emerald-400/60 shadow-[0_0_12px_rgba(52,211,153,0.25)]' : showUpdated ? 'ring-2 ring-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.25)]' : ''}`}>
      {showNew && (
        <span className="absolute top-0 right-3 -translate-y-1/2 text-[11px] font-bold uppercase tracking-widest text-white bg-emerald-500 border-2 border-emerald-300 shadow-md rounded px-2.5 py-0.5 z-10">
          {NEW_LABEL[lang] ?? NEW_LABEL['en']}
        </span>
      )}
      {showUpdated && (
        <span className="absolute top-0 right-3 -translate-y-1/2 text-[11px] font-bold uppercase tracking-widest text-white bg-amber-500 border-2 border-amber-300 shadow-md rounded px-2.5 py-0.5 z-10">
          {UPDATED_LABEL[lang] ?? UPDATED_LABEL['en']}
        </span>
      )}
      <Link
        href={powerLLMArticlePath(lang, slug)}
        className={`flex items-start gap-3 bg-card rounded-xl p-4 h-full transition-colors group ${showNew ? 'border-2 border-emerald-400 hover:border-emerald-500' : showUpdated ? 'border-2 border-amber-400 hover:border-amber-500' : 'border border-primary/15 hover:border-primary/50 hover:bg-primary/5'}`}
      >
        <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${dot}`} />
        <span className="text-text-primary text-sm font-medium leading-snug group-hover:text-primary transition-colors flex-1">
          {title}
        </span>
      </Link>
    </div>
  )
}

// Most recent dateModified across all published power-local-llm articles (EN block).
function latestPowerLLMDateModified(content: PowerContent): string {
  const dates = Object.values(content)
    .map((article) => (article?.en as any)?.dateModified ?? article?.en?.publishDate)
    .filter((d): d is string => !!d)
  return dates.sort().at(-1) ?? '2026-05-07'
}

type PowerContent = PowerIndex

async function renderLocalizedHub(lang: 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko') {
  const powerLLMContent = await loadPowerIndex()
  const lastUpdated = latestPowerLLMDateModified(powerLLMContent)
  const hero = HUB_HERO_L10N[lang]
  const faqs = HUB_FAQS_L10N[lang].map((f) => ({
    ...f,
    a: f.a
      .replace('{count}', String(localAiApps.length))
      .replace('{catCount}', String(TOTAL_CATEGORY_GROUP_COUNT)),
  }))
  const labels = HUB_LABELS_L10N[lang]

  const hubFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const hubBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: lang === 'pt' ? 'pt-BR' : lang,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_LABEL[lang], item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: `${BASE}${powerLLMHubPath(lang)}` },
    ],
  }

  // CollectionPage/ItemList — tells crawlers this hub indexes a curated set of software guides,
  // one entry per published article across every theme (de-duplicated; theme order preserved).
  const seenSlugs = new Set<string>()
  const publishedSlugs = HUB_THEMES.flatMap((theme) => theme.slugs).filter((slug) => {
    if (seenSlugs.has(slug) || !isPowerLLMArticlePublished(slug, lang)) return false
    seenSlugs.add(slug)
    return true
  })
  const hubCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hero.h1,
    description: hero.intro,
    inLanguage: lang === 'pt' ? 'pt-BR' : lang,
    url: `${BASE}${powerLLMHubPath(lang)}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: publishedSlugs.length,
      itemListElement: publishedSlugs.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE}${powerLLMArticlePath(lang, slug)}`,
        name: powerLLMContent[POWER_LLM_SLUG_TO_KEY[slug] ?? slug]?.[lang]?.title ?? powerLLMContent[POWER_LLM_SLUG_TO_KEY[slug] ?? slug]?.['en']?.title ?? slugToTitle(slug),
      })),
    },
  }

  // Languages listed in POWER_LOCAL_LLM_HUB_TEMPLATE_LANGS (hub-template.tsx) get the shared hub template.
  // Same data, same JSON-LD; only the page body differs. The original body below is the fallback.
  if (usesPowerLocalLlmHubTemplate(lang)) {
    const themeTextByLang = { de: HUB_THEME_TEXT_DE, fr: HUB_THEME_TEXT_FR, ja: HUB_THEME_TEXT_JA, zh: HUB_THEME_TEXT_ZH, es: HUB_THEME_TEXT_ES, pt: HUB_THEME_TEXT_PT, ko: HUB_THEME_TEXT_KO, ar: HUB_THEME_TEXT_AR } as const
    const localizedThemeText = lang === 'en' ? undefined : themeTextByLang[lang]
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubFaqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubBreadcrumbSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubCollectionSchema) }} />
        <PowerLocalLlmHubTemplate
          lang={lang}
          content={powerLLMContent}
          hero={hero}
          themes={HUB_THEMES.map((theme, idx) => {
            const text = localizedThemeText?.[idx] ?? theme
            return { id: theme.id, badge: text.badge, description: text.description, slugs: theme.slugs }
          })}
          faqs={faqs}
          faqHeading={labels.faqHeading}
          relatedReadingHeading={labels.relatedReadingHeading}
          relatedReadingLinks={labels.relatedReadingLinks}
          toolCount={localAiApps.length}
          lastUpdated={lastUpdated}
          lastUpdatedLabel={labels.lastUpdatedLabel}
          homeLabel={HOME_LABEL[lang] ?? HOME_LABEL['en']!}
          fallbackTitle={slugToTitle}
        />
      </>
    )
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubCollectionSchema) }} />

      <div className="min-h-screen bg-surface pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          {/* Hero */}
          <div className="py-16 border-b border-primary/20 mb-16">
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Power Local LLM</p>
            <p className="text-xs text-text-secondary mb-4">{labels.lastUpdatedLabel} <time dateTime={lastUpdated}>{formatDisplayMonthYear(lastUpdated, lang)}</time></p>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
              {hero.h1}
            </h1>
            <p className="article-intro text-lg text-text-secondary max-w-2xl leading-relaxed mb-10">
              {hero.intro} <strong>{hero.introBold}</strong>
            </p>

            {/* Static Hero Image for Discover */}
            <figure className="mb-10 rounded-xl overflow-hidden max-w-2xl">
              <Image
                src={`/images/power-local-llm-hub-overview-hero-${lang}.webp`}
                alt={hero.h1}
                width={1200}
                height={675}
                priority
                className="w-full"
              />
            </figure>

            {/* Key Takeaways */}
            <div className="key-takeaways mb-10 bg-primary/3 border border-primary/15 rounded-xl p-5">
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">{labels.keyTakeawaysLabel}</p>
              <ul className="space-y-2">
                {hero.keyTakeaways.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Directory callout — funnels traffic to the dedicated tool directory article
              instead of duplicating its table here (would compete with it for the same queries). */}
          <div className="mb-16 -mt-8 border border-primary/20 bg-primary/5 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div>
              <h2 className="text-lg font-bold text-text-primary mb-1">{labels.directoryHeading}</h2>
              <p className="text-sm text-text-secondary max-w-xl">{labels.directoryBody}</p>
            </div>
            <Link
              href={powerLLMArticlePath(lang, 'local-llm-software-directory')}
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              {labels.directoryCta.replace('{count}', String(localAiApps.length))}
            </Link>
          </div>

          {/* Recently Published — auto-surfaced articles with publishDate within 15 days */}
          {(() => {
            const RECENT_HEADING: Record<string, string> = {
              en: 'New This Month', de: 'Neu diesen Monat', fr: 'Nouveautés du mois', ja: '今月の新着', zh: '本月新増', es: 'Nuevo Este Mes', pt: 'Novo este mês', ar: 'جديد هذا الشهر', ko: '이번 달 신규',
            }
            const RECENT_SUB: Record<string, string> = {
              en: 'Just published — disappears from this spot after 14 days',
              de: 'Gerade veröffentlicht — verschwindet nach 14 Tagen',
              fr: 'Vient de paraître — disparaît de cet emplacement après 14 jours',
              ja: '公開されたばかり — 14日後にここから消えます',
              zh: '刚刚发布 — 14天后从此处消失',
              es: 'Recién publicado — desaparece de este lugar después de 14 días',
              pt: 'Recém publicado — desaparece deste local após 14 dias',
              ar: 'نُشر للتو — يختفي من هنا بعد 14 يومًا',
              ko: '방금 게시됨 — 14일 후 이 위치에서 사라집니다',
            }
            const recentSlugs = Object.entries(powerLLMContent)
              .filter(([slug, content]) => isNewArticle(content?.['en']?.publishDate) && isPowerLLMArticlePublished(slug, 'en'))
              .map(([slug]) => slug)
            if (recentSlugs.length === 0) return null
            return (
              <section className="mb-16 border-2 border-emerald-400/40 rounded-2xl p-6 bg-emerald-50/30">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-2xl font-bold text-emerald-800 tracking-tight">
                    {RECENT_HEADING[lang] ?? RECENT_HEADING['en']}
                  </h2>
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-emerald-500 border-2 border-emerald-300 shadow-sm rounded px-2.5 py-1">
                    {recentSlugs.length}
                  </span>
                </div>
                <p className="text-xs text-emerald-700/70 mb-5">{RECENT_SUB[lang] ?? RECENT_SUB['en']}</p>
                <div className="grid sm:grid-cols-2 gap-5">
                  {recentSlugs.map(slug => (
                    <PowerArticleCard key={slug} content={powerLLMContent} slug={slug} dot="bg-emerald-400" lang={lang} />
                  ))}
                </div>
              </section>
            )
          })()}

          {/* Themed sections — one per category */}
          {HUB_THEMES.map((theme, idx) => {
            const themeText = lang === 'de' ? HUB_THEME_TEXT_DE[idx] : lang === 'fr' ? HUB_THEME_TEXT_FR[idx] : lang === 'ja' ? HUB_THEME_TEXT_JA[idx] : lang === 'zh' ? HUB_THEME_TEXT_ZH[idx] : lang === 'es' ? HUB_THEME_TEXT_ES[idx] : lang === 'pt' ? HUB_THEME_TEXT_PT[idx] : lang === 'ko' ? HUB_THEME_TEXT_KO[idx] : lang === 'ar' ? HUB_THEME_TEXT_AR[idx] : theme
            return (
              <section key={theme.id} id={theme.id} className="mb-16">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${theme.colorBadge}`}>
                    {themeText.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-3">{themeText.question}</h2>
                <p className="text-text-secondary text-sm mb-6 max-w-2xl">{themeText.description}</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {theme.slugs.map((slug) => (
                    <PowerArticleCard key={slug} content={powerLLMContent} slug={slug} dot={theme.colorDot} lang={lang} />
                  ))}
                </div>
              </section>
            )
          })}

          {/* FAQ */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-text-primary mb-6">{labels.faqHeading}</h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details key={i} className="border border-primary/15 rounded-xl p-4 group bg-card">
                  <summary className="cursor-pointer font-semibold text-text-primary group-open:mb-3">{f.q}</summary>
                  <p className="text-text-secondary leading-relaxed text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related Reading */}
          <section className="border-t border-primary/15 pt-8">
            <h2 className="text-lg font-bold text-text-primary mb-4">{labels.relatedReadingHeading}</h2>
            <ul className="space-y-2 text-sm">
              {labels.relatedReadingLinks.map((link, i) => (
                <li key={i}><Link href={link.href} className="text-primary hover:underline">{link.label}</Link></li>
              ))}
            </ul>
          </section>

        </div>
      </div>
    </>
  )
}
