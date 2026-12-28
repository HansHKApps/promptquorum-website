// Shared server-side rendering helpers for the Smart Home cluster.
// The EN and locale-prefixed app routes (/de/, /fr/, /ja/, /zh/, /es/, /pt/, /ar/, /ko/) all
// call into here so the metadata + JSON-LD + page JSX logic lives in exactly one place.
//
// Mirrors the architecture of src/lib/power-local-llm/page-helpers.tsx:
//   - path-based locales (NOT ?lang=) via metadata-helpers.ts
//   - noindex contract driven by published.ts (index/follow once a slug is added there)
//   - auto-generated TechArticle + BreadcrumbList + FAQPage + HowTo + ItemList schema
//   - Coming-Soon fallback for any future slug without authored content
//
// LAUNCHED (all phases complete): all 30 articles are live across all 9 languages —
// see published.ts. The Coming-Soon renderer below stays as a safety net for any new
// slug added to the registry before its content lands.

import { TopLinksProvider } from '@/components/TopLinks'
import { getTopLinks } from '@/lib/top-links'
import { ogLocale } from '@/lib/i18n/constants'
import { stripInlineMarkdown } from '@/components/hub-template/emphasis'
import { authorPerson, normalizeAuthor } from '@/lib/author'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppLink as Link } from '@/components/AppLink'
import { truncateTitle } from '@/lib/utils'
import { SmartHomePostClient } from '@/components/SmartHomePostClient'
import { smartHomeContent } from './content'
import { SmartHomeHubTemplate, usesSmartHomeHubTemplate, withComputedGuideCount } from './hub-template'
import { buildVideoObjects } from '@/lib/videos/registry'
import { SMART_HOME_SLUG_TO_KEY } from './slugs'
import { isNewArticle, isUpdatedArticle } from '@/lib/article-freshness'

const NEW_LABEL: Record<string, string> = { en: 'NEW', de: 'NEU', fr: 'NOUVEAU', ja: '新着', zh: '新', es: 'NUEVO', pt: 'NOVO', ar: 'جديد', ko: '새글' }
const UPDATED_LABEL: Record<string, string> = { en: 'UPDATED', de: 'AKTUALISIERT', fr: 'MIS À JOUR', ja: '更新', zh: '已更新', es: 'ACTUALIZADO', pt: 'ATUALIZADO', ar: 'محدث', ko: '업데이트' }
import { SMART_HOME_CATEGORIES } from './categories'
import { smartHomeAlternates, smartHomeHubPath, smartHomeArticlePath } from './metadata-helpers'
import { isSmartHomeArticlePublished, isSmartHomeHubPublished } from './published'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { narrowArticleData } from '@/lib/narrowArticleData'

const BASE = 'https://www.promptquorum.com'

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

const HUB_LABEL = 'Smart Home'

const SLUG_ACRONYMS: Record<string, string> = {
  ai: 'AI',
  llm: 'LLM',
  llms: 'LLMs',
  gdpr: 'GDPR',
  pc: 'PC',
  tts: 'TTS',
  stt: 'STT',
  nvr: 'NVR',
  x10: 'X10',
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
    bodyArticle: 'This Smart Home guide is being prepared. Explore the English version of the Smart Home hub in the meantime.',
    bodyHub: 'The Smart Home hub will be available in this language soon. Explore the English version below.',
    back: '← View English version',
  },
  de: {
    badge: 'Bald verfügbar',
    bodyArticle: 'Dieser Smart-Home-Leitfaden wird vorbereitet. Erkunden Sie in der Zwischenzeit die englische Version des Smart-Home-Hubs.',
    bodyHub: 'Der Smart-Home-Hub ist bald in dieser Sprache verfügbar. Sehen Sie sich unten die englische Version an.',
    back: '← Englische Version ansehen',
  },
  fr: {
    badge: 'Bientôt disponible',
    bodyArticle: 'Ce guide Smart Home est en cours de préparation. Explorez la version anglaise du hub Smart Home en attendant.',
    bodyHub: 'Le hub Smart Home sera bientôt disponible dans cette langue. Consultez la version anglaise ci-dessous.',
    back: '← Voir la version anglaise',
  },
  ja: {
    badge: '近日公開',
    bodyArticle: 'このスマートホームガイドは準備中です。その間、スマートホームハブの英語版をご覧ください。',
    bodyHub: 'スマートホームハブはまもなくこの言語でご利用いただけます。以下の英語版をご覧ください。',
    back: '← 英語版を表示',
  },
  zh: {
    badge: '即将推出',
    bodyArticle: '本智能家居指南正在准备中。请同时浏览智能家居中心的英文版。',
    bodyHub: '智能家居中心即将推出此语言版本。请查看以下的英文版。',
    back: '← 查看英文版',
  },
  es: {
    badge: 'Próximamente',
    bodyArticle: 'Esta guía de Smart Home está en preparación. Explora la versión en inglés del centro Smart Home mientras tanto.',
    bodyHub: 'El centro Smart Home estará disponible en este idioma pronto. Consulta la versión en inglés a continuación.',
    back: '← Ver versión en inglés',
  },
  pt: {
    badge: 'Em breve',
    bodyArticle: 'Este guia de Smart Home está em preparação. Explore a versão em inglês do hub Smart Home enquanto isso.',
    bodyHub: 'O hub Smart Home estará disponível neste idioma em breve. Confira a versão em inglês abaixo.',
    back: '← Ver versão em inglês',
  },
  ar: {
    badge: 'قريباً',
    bodyArticle: 'يجري إعداد دليل المنزل الذكي هذا. استكشف النسخة الإنجليزية من مركز المنزل الذكي في هذه الأثناء.',
    bodyHub: 'سيتوفر مركز المنزل الذكي بهذه اللغة قريباً. استكشف النسخة الإنجليزية أدناه.',
    back: '← عرض النسخة الإنجليزية',
  },
  ko: {
    badge: '출시 예정',
    bodyArticle: '이 Smart Home 가이드를 준비 중입니다. 그동안 영어 버전 Smart Home 허브를 탐색하십시오.',
    bodyHub: 'Smart Home 허브가 곧 이 언어로 제공될 예정입니다. 아래에서 영어 버전을 확인하십시오.',
    back: '← 영어 버전 보기',
  },
}

// ─── ARTICLE PAGE ───────────────────────────────────────────────────────────

export function getArticleStaticParams() {
  return Object.keys(SMART_HOME_SLUG_TO_KEY).map((slug) => ({ slug }))
}

export async function buildArticleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const key = SMART_HOME_SLUG_TO_KEY[slug]
  if (!key) return notFound()

  const articleData = smartHomeContent[key]
  const article = articleData?.[lang] ?? articleData?.['en']

  const fallbackTitle = slugToTitle(slug)
  const baseTitle = (article as any)?.seoTitle ?? article?.title ?? fallbackTitle
  const desc =
    (article as any)?.metaDescription ??
    article?.intro ??
    'A guide in the Smart Home cluster from PromptQuorum.'

  const isPublished = isSmartHomeArticlePublished(slug, lang)

  return {
    title: truncateTitle(baseTitle.length <= 45 ? `${baseTitle} | PromptQuorum` : baseTitle),
    description: desc,
    alternates: smartHomeAlternates(lang, slug),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title: article?.title ?? fallbackTitle,
      description: desc,
      url: `${BASE}${smartHomeArticlePath(lang, slug)}`,
      type: 'article',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
      images: [
        {
          url: (article as any)?.heroImage
            ? `${BASE}${(article as any).heroImage}`
            : `${BASE}/api/og/${slug}?lang=${lang}`,
          width: 1200,
          height: 675,
          alt: article?.title ?? fallbackTitle,
        },
      ],
      publishedTime: article?.publishDate,
      modifiedTime: (article as any)?.dateModified ?? article?.publishDate,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@promptquorum',
      title: article?.title ?? fallbackTitle,
      description: (article as any)?.twitterDescription ?? desc,
      images: [`${BASE}/api/og/${slug}?lang=${lang}`],
    },
    ...(isPublished
      ? {}
      : {
          other: {
            // Belt-and-braces noindex for crawlers that ignore the metadata API.
            'robots-cluster': 'noindex, follow',
          },
        }),
  } satisfies Metadata
}

export async function buildArticlePageElement(slug: string, lang: Lang) {
  const key = SMART_HOME_SLUG_TO_KEY[slug]
  if (!key) notFound()

  const articleData = smartHomeContent[key]
  const enArticle = articleData?.['en']
  const hasEnContent = !!enArticle && Object.keys(enArticle.sections ?? {}).length > 0

  // Coming-soon when: slug exists in registry, but no EN content yet.
  if (!hasEnContent) {
    return renderComingSoon({ slug, lang, kind: 'article' })
  }

  const langArticle = articleData?.[lang]
  const hasLangContent = !!langArticle && Object.keys(langArticle.sections ?? {}).length > 0

  if (!hasLangContent && lang !== 'en') {
    // Render coming-soon for non-EN locales until translations land. EN is guaranteed above.
    return renderComingSoon({ slug, lang, kind: 'article' })
  }

  const article = (langArticle ?? enArticle)!
  const canonicalUrl = `${BASE}${smartHomeArticlePath(lang, slug)}`

  // ─── Schemas (TechArticle + Breadcrumb + FAQ + HowTo + ItemList) ──
  const articleSchemaBase = (article as any).schema || {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.intro,
    datePublished: article.publishDate,
    dateModified: (article as any).dateModified ?? article.publishDate,
    url: canonicalUrl,
    author: authorPerson(),
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum',
      url: 'https://www.promptquorum.com',
      logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' },
    },
    isPartOf: {
      '@type': 'WebPage',
      name: 'Smart Home Guide',
      url: `${BASE}${smartHomeHubPath(lang)}`,
    },
  }
  const articleSchema = normalizeAuthor(articleSchemaBase)
  Object.assign(articleSchema, (article as any).schemaExtras)

  if ((article as any).heroImage) {
    ;(articleSchema as any).image = {
      '@type': 'ImageObject',
      url: `${BASE}${(article as any).heroImage}`,
      width: 1200,
      height: 675,
    }
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: lang,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_LABEL[lang], item: BASE },
      { '@type': 'ListItem', position: 2, name: HUB_LABEL, item: `${BASE}${smartHomeHubPath(lang)}` },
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
            const name =
              typeof step !== 'string'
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

  const mdUrlRe = /\[.*?\]\((https?:\/\/[^)]+)\)/
  const itemListSchemas = Object.values(article.sections)
    .filter((s) => s.rows && s.rows.length > 0 && s.columns && s.columns.length > 0)
    // Column headers are localized (e.g. 'Link' in EN is 'Lien'/'Enlace'/'リンク' elsewhere), so detect
    // the link column by content (markdown URL pattern) rather than by matching the English header text.
    .map((s) => {
      const columns = s.columns!
      const linkCol = columns.find((col) => s.rows!.some((r) => mdUrlRe.test(r[col] ?? '')))
      if (!linkCol) return null
      return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: s.title ?? article.title,
        itemListElement: s.rows!.map((row, i) => {
          const urlMatch = (row[linkCol] ?? '').match(mdUrlRe)
          // The item-name column is 'Device'/'Tool' in EN; other locales translate the header,
          // so fall back to the conventional 2nd column (Category, Device, Link, Why) or the 1st.
          const nameVal = row['Device'] ?? row['Tool'] ?? row['Model'] ?? row[columns[1]] ?? row[columns[0]] ?? ''
          return {
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Thing',
              name: nameVal.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim(),
              ...(urlMatch && { url: urlMatch[1] }),
              description: row['Description'] ?? '',
            },
          }
        }),
      }
    })
    .filter((s): s is NonNullable<typeof s> => s !== null)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {buildVideoObjects(slug).map((v) => (
        <script key={`video-${v.embedUrl}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(v) }} />
      ))}
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {howToSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      )}
      {itemListSchemas.map((schema, i) => (
        <script key={`itemlist-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <TopLinksProvider items={getTopLinks('smart-home', slug, lang)}><SmartHomePostClient slug={slug} lang={lang} {...narrowArticleData(articleData, lang)} /></TopLinksProvider>
    </>
  )
}

// ─── HUB PAGE ──────────────────────────────────────────────────────────────

// Per-locale hub title + meta description. Each locale is written for its own searchers
// (GSC review 2026-12-23: too little query data per locale, so data-free review; ja/ko keep
// their local examples SwitchBot / SmartThings, every locale names its own camera rules).
const HUB_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Home Assistant Local AI: Private Smart Home Guides (2026)',
    description: 'Run Home Assistant with a local LLM, local voice and Matter on your own hardware: setup guides, mini PC picks and the camera privacy rules that apply.',
  },
  de: {
    title: 'Lokales Smart Home: Home Assistant mit lokaler KI (2026)',
    description: 'Home Assistant mit lokalem LLM, lokaler Sprachsteuerung und Matter auf eigener Hardware: Anleitungen, Mini-PC-Auswahl und Kamera-Regeln nach DSGVO.',
  },
  fr: {
    title: 'Maison connectée locale : Home Assistant et IA locale',
    description: 'Home Assistant, LLM local, voix locale et Matter sur votre matériel : guides pas à pas, choix de mini PC et règles de la CNIL pour les caméras à domicile.',
  },
  es: {
    title: 'Hogar inteligente local: Home Assistant e IA local (2026)',
    description: 'Home Assistant con LLM local, voz local y Matter en tu propio hardware: guías paso a paso, mini PCs y lo que dice la AEPD sobre las cámaras en casa.',
  },
  pt: {
    title: 'Casa inteligente local: Home Assistant e IA local (2026)',
    description: 'Home Assistant com LLM local, voz local e Matter no seu próprio hardware: guias passo a passo, mini PCs e o que a LGPD diz sobre câmeras em casa.',
  },
  ja: {
    title: 'ローカルAIスマートホーム：Home Assistant',
    description: 'Home Assistant、ローカルLLM、ローカル音声、Matterを自宅の機器で動かすガイド集。ミニPCの選び方、SwitchBot連携、防犯カメラと個人情報保護法の注意点も解説します。',
  },
  zh: {
    title: '本地智能家居：Home Assistant+本地大模型',
    description: '在自己的硬件上运行Home Assistant、本地大模型、本地语音和Matter：分步指南、迷你主机选购，以及《个人信息保护法》对家用摄像头的要求。',
  },
  ko: {
    title: '로컬 스마트홈 홈 자동화: Home Assistant 가이드',
    description: 'Home Assistant, 로컬 LLM, 로컬 음성, Matter를 내 하드웨어에서 구동합니다. 미니 PC 선택, SmartThings 연동, CCTV와 개인정보 보호법 주의점까지.',
  },
  ar: {
    title: 'منزل ذكي محلي مع Home Assistant وذكاء اصطناعي محلي',
    description: 'شغّل Home Assistant مع نموذج لغوي محلي وصوت محلي وMatter على أجهزتك: أدلة خطوة بخطوة، واختيار الحاسوب المصغّر، وما يقوله القانون عن كاميرات المنزل.',
  },
}

export async function buildHubMetadata(lang: Lang): Promise<Metadata> {
  const meta = HUB_META[lang] ?? HUB_META.en
  const title = meta.title
  const desc = meta.description

  const isPublished = isSmartHomeHubPublished(lang)

  return {
    title: truncateTitle(title),
    description: desc,
    alternates: smartHomeAlternates(lang),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title,
      description: desc,
      url: `${BASE}${smartHomeHubPath(lang)}`,
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
      images: [{ url: `${BASE}/images/smart-home-hub-overview-hero-${lang}.webp`, width: 1200, height: 675, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@promptquorum',
      title,
      description: desc,
    },
    ...(isPublished
      ? {}
      : { other: { 'robots-cluster': 'noindex, follow' } }),
  } satisfies Metadata
}

// Per-category visual + copy. Mirrors HUB_THEMES in power-local-llm/page-helpers.tsx:
// colored badge → question H2 → 2-col card grid. Colors match THEME_COLORS in
// SmartHomePostClient.tsx so article badges match the hub category badge.
const HUB_THEMES: Array<{ id: string; badge: string; description: string; colorBadge: string; colorDot: string; slugs: string[] }> =
  SMART_HOME_CATEGORIES.map((cat) => {
    const palette: Record<string, { colorBadge: string; colorDot: string }> = {
      foundations:          { colorBadge: 'bg-slate-50 text-slate-700 border-slate-200',     colorDot: 'bg-slate-400' },
      'local-first':        { colorBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200', colorDot: 'bg-emerald-400' },
      'local-ai':           { colorBadge: 'bg-violet-50 text-violet-700 border-violet-200',   colorDot: 'bg-violet-400' },
      'decision-comparison': { colorBadge: 'bg-amber-50 text-amber-700 border-amber-200',     colorDot: 'bg-amber-400' },
      'energy-solar-integration':   { colorBadge: 'bg-sky-50 text-sky-700 border-sky-200',    colorDot: 'bg-sky-400' },
      'protocols-regulation-2027':  { colorBadge: 'bg-rose-50 text-rose-700 border-rose-200', colorDot: 'bg-rose-400' },
      'advanced-local-ai':          { colorBadge: 'bg-teal-50 text-teal-700 border-teal-200', colorDot: 'bg-teal-400' },
      'affiliate-buyers-guides':    { colorBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200', colorDot: 'bg-indigo-400' },
    }
    return {
      id: cat.id,
      badge: cat.titleEn,
      description: cat.descriptionEn,
      ...palette[cat.id],
      slugs: cat.articleSlugs,
    }
  })

interface HubBenefit { label: string; detail: string }

interface HubCopy {
  title: string
  intro: string
  intro2: string
  benefits: HubBenefit[]
}

const HUB_COPY: Partial<Record<Lang, HubCopy>> = {
  en: {
    title: 'Run Your Smart Home on a Local LLM, Not the Cloud',
    intro: 'A local smart home runs on your own hardware, so automations keep working offline and far less data goes to vendor clouds. These 25 guides cover Home Assistant, Matter and Thread, local voice (Whisper, Piper, Wyoming) and a local LLM through Ollama.',
    intro2: 'Cloud-dependent smart home platforms route your voice recordings, camera footage, and daily routines through a manufacturer\'s servers — and stop working the moment that company changes its terms, raises prices, or shuts down the service. A local-first setup keeps that data on hardware you control and keeps automations running even without an internet connection.',
    benefits: [
      { label: 'Privacy', detail: 'Voice commands, camera feeds and routines are processed on your own network instead of a manufacturer\'s server, for every device you run locally.' },
      { label: 'No subscriptions', detail: 'One-time hardware cost. No monthly fees for automations, voice control, or camera storage.' },
      { label: 'Works offline', detail: 'Automations keep running during an internet outage, because the logic runs on your own hardware.' },
      { label: 'You own it', detail: 'Automations that run locally keep working even if a vendor discontinues its app or cloud service.' },
    ],
  },
  de: {
    title: 'Steuern Sie Ihr Smart Home mit einem lokalen LLM, nicht in der Cloud',
    intro: 'Ein lokales Smart Home läuft auf Ihrer eigenen Hardware: Automatisierungen funktionieren offline, und deutlich weniger Daten gehen an Hersteller-Clouds. Diese 25 Guides behandeln Home Assistant, Matter und Thread, lokale Sprachsteuerung (Whisper, Piper, Wyoming) und ein lokales LLM mit Ollama.',
    intro2: 'Cloud-abhängige Smart-Home-Plattformen leiten Ihre Sprachaufnahmen, Kamerabilder und täglichen Routinen über die Server eines Herstellers — und funktionieren nicht mehr, sobald dieses Unternehmen die Bedingungen ändert, die Preise erhöht oder den Dienst einstellt. Ein lokales Setup behält diese Daten auf Hardware, die Sie selbst kontrollieren, und hält Automatisierungen auch ohne Internetverbindung am Laufen.',
    benefits: [
      { label: 'Privatsphäre', detail: 'Sprachbefehle, Kamerabilder und Automatisierungen werden in Ihrem eigenen Netzwerk verarbeitet statt auf dem Server eines Herstellers – bei allen Geräten, die Sie lokal betreiben.' },
      { label: 'Keine Abos', detail: 'Einmalige Hardwarekosten. Keine monatlichen Gebühren für Automatisierungen, Sprachsteuerung oder Kameraspeicher.' },
      { label: 'Funktioniert offline', detail: 'Automatisierungen laufen auch bei einem Internetausfall weiter, da die Logik auf Ihrer eigenen Hardware läuft.' },
      { label: 'Es gehört Ihnen', detail: 'Lokal laufende Automatisierungen funktionieren weiter, auch wenn ein Hersteller seine App oder seinen Cloud-Dienst einstellt.' },
    ],
  },
  fr: {
    title: 'Pilotez votre maison connectée avec un LLM local, sans cloud',
    intro: 'Une maison connectée locale fonctionne sur votre propre matériel : les automatisations tournent hors ligne et bien moins de données partent vers le cloud des fabricants. Ces 25 guides couvrent Home Assistant, Matter et Thread, la voix locale (Whisper, Piper, Wyoming) et un LLM local avec Ollama.',
    intro2: 'Les plateformes domotiques dépendantes du cloud font transiter vos enregistrements vocaux, vos images de caméra et vos habitudes quotidiennes par les serveurs d\'un fabricant — et cessent de fonctionner dès que cette entreprise change ses conditions, augmente ses prix ou arrête le service. Une installation locale garde ces données sur du matériel que vous contrôlez et continue de faire tourner les automatisations même sans connexion Internet.',
    benefits: [
      { label: 'Confidentialité', detail: 'Les commandes vocales, les images des caméras et les automatisations sont traitées sur votre réseau plutôt que sur le serveur d\'un fabricant, pour tous les appareils gérés en local.' },
      { label: 'Sans abonnement', detail: 'Coût matériel unique. Aucun frais mensuel pour les automatisations, la commande vocale ou le stockage des caméras.' },
      { label: 'Fonctionne hors ligne', detail: 'Les automatisations continuent de fonctionner pendant une panne Internet, car la logique tourne sur votre propre matériel.' },
      { label: 'Vous en êtes propriétaire', detail: 'Les automatisations locales continuent de fonctionner même si un fabricant arrête son application ou son service cloud.' },
    ],
  },
  ja: {
    title: 'クラウドではなくローカルLLMでスマートホームを動かす',
    intro: 'ローカルファーストのスマートホームは、自分のハードウェアで動作します。オフラインでも自動化が動き、メーカーのクラウドに送るデータを大きく減らせます。この25本のガイドで、Home Assistant、MatterとThread、ローカル音声（Whisper、Piper、Wyoming）、そしてOllamaで動くLLMをすべてカバーします。',
    intro2: 'クラウド依存型のスマートホームプラットフォームは、音声録音・カメラ映像・毎日の生活パターンをメーカーのサーバーへ送信します。そのため、そのメーカーが規約を変更したり、価格を引き上げたり、サービスを終了したりした瞬間に使えなくなります。ローカルファーストの構成なら、そのデータを自分が管理するハードウェアに留め、インターネット接続がなくても自動化を動かし続けられます。',
    benefits: [
      { label: 'プライバシー', detail: 'ローカルで動かす機器では、音声コマンド、カメラ映像、自動化ルーチンをメーカーのサーバーではなく自宅のネットワーク内で処理します。' },
      { label: 'サブスクリプション不要', detail: 'ハードウェア費用は一度だけ。自動化、音声操作、カメラ映像の保存に月額料金はかかりません。' },
      { label: 'オフラインでも動作', detail: 'ロジックが自分のハードウェア上で動くため、インターネット障害時も自動化が継続します。' },
      { label: '所有権はあなたに', detail: 'ローカルで動く自動化は、メーカーがアプリやクラウドサービスを終了しても動き続けます。' },
    ],
  },
  zh: {
    title: '用本地大模型驱动智能家居，告别云端',
    intro: '本地优先的智能家居运行在您自己的硬件上：断网时自动化照常运行，发往厂商云端的数据也大幅减少。这25篇指南覆盖完整技术栈——Home Assistant、Matter与Thread、本地语音助手（Whisper、Piper、Wyoming），以及由Ollama驱动的本地大模型。',
    intro2: '依赖云端的智能家居平台会将您的语音录音、摄像头画面和日常习惯发送到厂商服务器——一旦该公司更改条款、上调价格或关闭服务，一切便随之失效。本地优先的方案则把这些数据留在您自己掌控的硬件上，即使没有互联网连接，自动化也能持续运行。',
    benefits: [
      { label: '隐私保护', detail: '对于本地运行的设备，语音指令、摄像头画面和自动化流程在您自己的网络中处理，而不是在厂商服务器上。' },
      { label: '无需订阅', detail: '一次性硬件投入。自动化、语音控制和摄像头存储均无月费。' },
      { label: '离线可用', detail: '由于运行逻辑就在您自己的硬件上，断网时自动化仍可继续运行。' },
      { label: '完全归您所有', detail: '本地运行的自动化即使在厂商停止其应用或云服务后也能继续工作。' },
    ],
  },
  es: {
    title: 'Controla tu hogar inteligente con un LLM local, no en la nube',
    intro: 'Un hogar inteligente local funciona en tu propio hardware: las automatizaciones siguen activas sin conexión y salen muchos menos datos hacia la nube de los fabricantes. Estas 25 guías cubren Home Assistant, Matter y Thread, voz local (Whisper, Piper, Wyoming) y un LLM local con Ollama.',
    intro2: 'Las plataformas de hogar inteligente dependientes de la nube envían tus grabaciones de voz, imágenes de cámaras y rutinas diarias a los servidores de un fabricante, y dejan de funcionar en el momento en que esa empresa cambia sus condiciones, sube los precios o cierra el servicio. Una configuración local mantiene esos datos en hardware que tú controlas y sigue ejecutando automatizaciones incluso sin conexión a internet.',
    benefits: [
      { label: 'Privacidad', detail: 'Los comandos de voz, las imágenes de las cámaras y las automatizaciones se procesan en tu red y no en el servidor de un fabricante, en todos los dispositivos que gestionas en local.' },
      { label: 'Sin suscripciones', detail: 'Coste de hardware único. Sin cuotas mensuales por automatizaciones, control por voz o almacenamiento de cámaras.' },
      { label: 'Funciona sin conexión', detail: 'Las automatizaciones siguen funcionando durante un corte de internet, porque la lógica corre en tu propio hardware.' },
      { label: 'Es tuyo', detail: 'Las automatizaciones locales siguen funcionando aunque un fabricante cierre su app o su servicio en la nube.' },
    ],
  },
  pt: {
    title: 'Execute sua casa inteligente em um LLM local, não na nuvem',
    intro: 'Uma casa inteligente local funciona no seu próprio hardware: as automações continuam rodando offline e muito menos dados vão para a nuvem dos fabricantes. Estes 25 guias cobrem Home Assistant, Matter e Thread, voz local (Whisper, Piper, Wyoming) e um LLM local com Ollama.',
    intro2: 'As plataformas de casa inteligente dependentes da nuvem enviam suas gravações de voz, imagens de câmeras e rotinas diárias para os servidores de um fabricante — e param de funcionar assim que essa empresa muda os termos, aumenta os preços ou encerra o serviço. Uma configuração local mantém esses dados em hardware que você controla e continua executando automações mesmo sem conexão à internet.',
    benefits: [
      { label: 'Privacidade', detail: 'Comandos de voz, imagens de câmeras e automações são processados na sua rede, e não no servidor de um fabricante, em todos os dispositivos que você roda localmente.' },
      { label: 'Sem assinaturas', detail: 'Custo único de hardware. Sem mensalidades para automações, controle por voz ou armazenamento de câmeras.' },
      { label: 'Funciona offline', detail: 'As automações continuam funcionando durante uma queda de internet, porque a lógica roda no seu próprio hardware.' },
      { label: 'Você é o dono', detail: 'Automações locais continuam funcionando mesmo que um fabricante encerre o app ou o serviço na nuvem.' },
    ],
  },
  ar: {
    title: 'شغِّل منزلك الذكي بنموذج لغوي محلي بدلاً من السحابة',
    intro: 'المنزل الذكي المحلي يعمل على أجهزتك الخاصة: تستمر الأتمتة دون اتصال، وتقلّ كثيرًا البيانات المرسلة إلى سحابات الشركات المصنّعة. هذه الـ25 دليلاً تغطي المنظومة الكاملة — Home Assistant وMatter وThread والصوت المحلي (Whisper وPiper وWyoming) ونموذج Ollama اللغوي كعقل منزلك.',
    intro2: 'منصات المنزل الذكي المعتمدة على السحابة ترسل تسجيلاتك الصوتية ولقطات الكاميرا وروتينك اليومي إلى خوادم الشركة المصنّعة — وتتوقف عن العمل بمجرد أن تغيّر تلك الشركة شروطها أو ترفع أسعارها أو توقف الخدمة. أما الإعداد المحلي فيُبقي هذه البيانات على أجهزة تتحكم بها أنت، ويُواصل تشغيل الأتمتة حتى بدون اتصال بالإنترنت.',
    benefits: [
      { label: 'الخصوصية', detail: 'تُعالَج الأوامر الصوتية ولقطات الكاميرا والأتمتة داخل شبكتك بدلاً من خوادم الشركة المصنّعة، لكل جهاز تشغّله محليًا.' },
      { label: 'بلا اشتراكات', detail: 'تكلفة أجهزة لمرة واحدة فقط. بلا رسوم شهرية للأتمتة أو التحكم الصوتي أو تخزين الكاميرا.' },
      { label: 'يعمل دون اتصال', detail: 'تستمر الأتمتة في العمل أثناء انقطاع الإنترنت لأن المنطق يعمل على أجهزتك الخاصة.' },
      { label: 'أنت المالك', detail: 'تواصل الأتمتة المحلية العمل حتى إذا أوقفت الشركة المصنّعة تطبيقها أو خدمتها السحابية.' },
    ],
  },
  ko: {
    title: '클라우드 없이 로컬 LLM으로 스마트홈 구동하기',
    intro: '로컬 퍼스트 스마트홈은 자신의 하드웨어에서 실행됩니다. 인터넷이 끊겨도 자동화가 동작하고, 제조사 클라우드로 보내는 데이터가 크게 줄어듭니다. 이 25개 가이드는 Home Assistant, Matter와 Thread, 로컬 음성(Whisper, Piper, Wyoming), 그리고 Ollama 기반 LLM을 아우르는 전체 스택을 다룹니다.',
    intro2: '클라우드 의존형 스마트홈 플랫폼은 음성 녹음, 카메라 영상, 일상 루틴을 제조사 서버로 전송합니다. 그 회사가 약관을 바꾸거나 가격을 올리거나 서비스를 종료하는 순간 작동이 멈춥니다. 로컬 퍼스트 구성은 이러한 데이터를 사용자가 직접 통제하는 하드웨어에 보관하며, 인터넷 연결이 없어도 자동화를 계속 실행합니다.',
    benefits: [
      { label: '개인정보 보호', detail: '로컬로 운영하는 기기의 음성 명령, 카메라 영상, 자동화 루틴은 제조사 서버가 아니라 사용자의 네트워크 안에서 처리됩니다.' },
      { label: '구독료 없음', detail: '하드웨어 비용은 한 번만 지불합니다. 자동화, 음성 제어, 카메라 저장에 월 이용료가 없습니다.' },
      { label: '오프라인에서도 작동', detail: '로직이 자신의 하드웨어에서 실행되므로 인터넷 장애 중에도 자동화가 계속 작동합니다.' },
      { label: '완전한 소유권', detail: '로컬에서 실행되는 자동화는 제조사가 앱이나 클라우드 서비스를 종료해도 계속 작동합니다.' },
    ],
  },
}

const CATEGORY_COPY: Partial<Record<Lang, Record<string, { badge: string; description: string }>>> = {
  en: {
    foundations:          { badge: 'Smart Home Foundations',         description: 'High-volume entry guides: what a smart home is, the ecosystems, the protocols, and the privacy risks that make local control matter.' },
    'local-first':        { badge: 'Local-First Smart Home',         description: 'The core moat: everything runs on your hardware. Home Assistant, Matter local control, GDPR-friendly setups, and migrating off the cloud.' },
    'local-ai':           { badge: 'Local AI & LLMs in the Smart Home', description: 'The intersection: run your smart home on a local LLM. Ollama + Home Assistant, fully local voice assistants, AI automations, and private AI cameras.' },
    'decision-comparison':{ badge: 'Decision & Comparison',          description: 'Buyer-intent comparison pages: Home Assistant vs Alexa vs Google, best mini PCs for HA + local AI, local vs cloud voice, and zero-subscription builds.' },
  },
  de: {
    foundations:          { badge: 'Smart-Home-Grundlagen',          description: 'Einsteiger-Guides mit hohem Traffic: Was ist ein Smart Home, Ökosysteme, Protokolle und Datenschutzrisiken, die lokale Steuerung wichtig machen.' },
    'local-first':        { badge: 'Lokales Smart Home',             description: 'Der Kern: Alles läuft auf Ihrer Hardware. Home Assistant, Matter-Lokalsteuerung, datenschutzfreundliche Setups und die Migration aus der Cloud.' },
    'local-ai':           { badge: 'Lokale KI & LLMs im Smart Home', description: 'Die Schnittmenge: Smart Home mit lokalem LLM steuern. Ollama + Home Assistant, vollständig lokale Sprachassistenten, KI-Automatisierungen und private KI-Kameras.' },
    'decision-comparison':{ badge: 'Entscheidung & Vergleich',       description: 'Kaufentscheidungs-Seiten: Home Assistant vs Alexa vs Google, beste Mini-PCs für HA + KI, lokale vs. Cloud-Stimme und abo-freie Setups.' },
  },
  fr: {
    foundations:          { badge: 'Fondamentaux de la maison connectée', description: 'Guides d\'entrée à fort trafic : qu\'est-ce qu\'une maison connectée, les écosystèmes, les protocoles et les risques de confidentialité qui justifient le contrôle local.' },
    'local-first':        { badge: 'Maison connectée locale',         description: 'Le cœur du sujet : tout tourne sur votre matériel. Home Assistant, contrôle local Matter, configurations pensées pour le RGPD et migration hors du cloud.' },
    'local-ai':           { badge: 'IA locale & LLMs dans la maison connectée', description: 'L\'intersection : piloter sa maison avec un LLM local. Ollama + Home Assistant, assistants vocaux entièrement locaux, automatisations IA et caméras privées.' },
    'decision-comparison':{ badge: 'Décision & Comparaison',          description: 'Pages d\'intention d\'achat : Home Assistant vs Alexa vs Google, meilleurs mini-PC pour HA + IA locale, voix locale vs cloud, configurations sans abonnement.' },
  },
  ja: {
    foundations:          { badge: 'スマートホームの基礎',              description: '高トラフィックの入門ガイド：スマートホームとは何か、エコシステム、プロトコル、そしてローカル制御を重要にするプライバシーリスク。' },
    'local-first':        { badge: 'ローカルファーストのスマートホーム', description: 'コアとなるアドバンテージ：すべてが自分のハードウェアで動作。Home Assistant、Matterのローカル制御、GDPRに配慮したセットアップ、クラウドからの移行。' },
    'local-ai':           { badge: 'スマートホームにおけるローカルAIとLLM', description: '交差点：ローカルLLMでスマートホームを制御。Ollama + Home Assistant、完全ローカルの音声アシスタント、AI自動化、プライベートAIカメラ。' },
    'decision-comparison':{ badge: '比較と選択',                       description: '購入意向比較ページ：Home Assistant vs Alexa vs Google、HA + ローカルAI向け最適ミニPC、ローカルvsクラウド音声、サブスクリプション不要のビルド。' },
  },
  zh: {
    foundations:          { badge: '智能家居基础',                     description: '高流量入门指南：智能家居是什么、生态系统、协议，以及使本地控制变得重要的隐私风险。' },
    'local-first':        { badge: '本地优先智能家居',                  description: '核心优势：一切都在您的硬件上运行。Home Assistant、Matter本地控制、兼顾GDPR的设置，以及从云端迁移。' },
    'local-ai':           { badge: '智能家居中的本地AI与大模型',         description: '交汇点：用本地大模型控制智能家居。Ollama + Home Assistant、完全本地化语音助手、AI自动化和私人AI摄像头。' },
    'decision-comparison':{ badge: '决策与比较',                       description: '购买意向对比页：Home Assistant vs Alexa vs Google、HA + 本地AI最佳迷你PC、本地vs云端语音、零订阅构建。' },
  },
  es: {
    foundations:          { badge: 'Fundamentos del hogar inteligente', description: 'Guías de entrada de alto volumen: qué es un hogar inteligente, los ecosistemas, los protocolos y los riesgos de privacidad que hacen importante el control local.' },
    'local-first':        { badge: 'Hogar inteligente local',          description: 'El núcleo: todo funciona en tu hardware. Home Assistant, control local con Matter, configuraciones pensadas para el RGPD y migración desde la nube.' },
    'local-ai':           { badge: 'IA local y LLMs en el hogar inteligente', description: 'La intersección: controla tu hogar con un LLM local. Ollama + Home Assistant, asistentes de voz totalmente locales, automatizaciones de IA y cámaras de IA privadas.' },
    'decision-comparison':{ badge: 'Decisión y Comparación',           description: 'Páginas de comparación para compradores: Home Assistant vs Alexa vs Google, mejores mini PCs para HA + IA local, voz local vs nube y builds sin suscripción.' },
  },
  pt: {
    foundations:          { badge: 'Fundamentos da casa inteligente',  description: 'Guias de entrada de alto volume: o que é uma casa inteligente, os ecossistemas, os protocolos e os riscos de privacidade que tornam o controle local importante.' },
    'local-first':        { badge: 'Casa inteligente local',           description: 'O núcleo: tudo roda no seu hardware. Home Assistant, controle local com Matter, configurações pensadas para a LGPD e migração da nuvem.' },
    'local-ai':           { badge: 'IA local e LLMs na casa inteligente', description: 'A interseção: controle sua casa com um LLM local. Ollama + Home Assistant, assistentes de voz totalmente locais, automações de IA e câmeras de IA privadas.' },
    'decision-comparison':{ badge: 'Decisão e Comparação',             description: 'Páginas de comparação para compradores: Home Assistant vs Alexa vs Google, melhores mini PCs para HA + IA local, voz local vs nuvem e builds sem assinatura.' },
  },
  ar: {
    foundations:          { badge: 'أساسيات المنزل الذكي',            description: 'أدلة المبتدئين عالية الزيارات: ما هو المنزل الذكي، الأنظمة البيئية، البروتوكولات، ومخاطر الخصوصية التي تجعل التحكم المحلي ضرورياً.' },
    'local-first':        { badge: 'المنزل الذكي المحلي',              description: 'الجوهر: كل شيء يعمل على أجهزتك. Home Assistant وتحكم Matter المحلي وإعدادات تراعي GDPR والهجرة من السحابة.' },
    'local-ai':           { badge: 'الذكاء الاصطناعي المحلي ونماذج اللغة في المنزل الذكي', description: 'نقطة التقاطع: التحكم في منزلك بنموذج لغوي محلي. Ollama مع Home Assistant ومساعدات صوتية محلية بالكامل وأتمتة بالذكاء الاصطناعي وكاميرات خاصة.' },
    'decision-comparison':{ badge: 'مقارنة واتخاذ القرار',             description: 'صفحات مقارنة الشراء: Home Assistant مقابل Alexa مقابل Google وأفضل الحواسيب المصغرة لـ HA والذكاء الاصطناعي المحلي والصوت المحلي مقابل السحابة وإعدادات بلا اشتراك.' },
  },
  ko: {
    foundations:          { badge: '스마트홈 기초',                     description: '고트래픽 입문 가이드: 스마트홈이란 무엇인가, 생태계, 프로토콜, 그리고 로컬 제어를 중요하게 만드는 개인 정보 위험.' },
    'local-first':        { badge: '로컬 퍼스트 스마트홈',              description: '핵심: 모든 것이 내 하드웨어에서 실행됩니다. Home Assistant, Matter 로컬 제어, GDPR 친화적 설정, 클라우드에서 마이그레이션.' },
    'local-ai':           { badge: '스마트홈의 로컬 AI & LLM',          description: '교차점: 로컬 LLM으로 스마트홈 제어하기. Ollama + Home Assistant, 완전 로컬 음성 어시스턴트, AI 자동화, 프라이빗 AI 카메라.' },
    'decision-comparison':{ badge: '비교 및 선택',                      description: '구매 의도 비교 페이지: Home Assistant vs Alexa vs Google, HA + 로컬 AI 최적 미니 PC, 로컬 vs 클라우드 음성, 구독 없는 빌드.' },
  },
}

interface HubFaqEntry { q: string; a: string }

const HUB_FAQ: Partial<Record<Lang, HubFaqEntry[]>> = {
  en: [
    { q: 'What is a local-first smart home?', a: 'A local-first smart home runs its automation logic, voice processing, and device control entirely on hardware you own — typically a mini PC or NAS running Home Assistant — instead of routing commands through a manufacturer\'s cloud server.' },
    { q: 'Do I need to know how to code to set one up?', a: 'No. Home Assistant\'s setup wizard and Home Assistant Operating System installer handle most of the configuration through a web interface. Coding only becomes useful for advanced custom automations.' },
    { q: 'What hardware do I need to run a local smart home with AI?', a: 'A mini PC with at least 8 GB of RAM handles Home Assistant and basic automations. Running a local LLM for AI-driven automations needs 16 GB or more RAM and, ideally, a discrete GPU or an Apple Silicon Mac for acceptable response times.' },
    { q: 'Does GDPR apply to my own smart home?', a: 'Often not for purely private use: GDPR Art. 2(2)(c) excludes processing by an individual in the course of a purely personal or household activity. Local processing keeps voice and camera data off vendor servers for the features that run on your own hardware, but it does not make a setup compliant by itself. A camera that records the street or a neighbour\'s property generally falls outside that exemption (CJEU, Ryneš, C-212/13). This is general information, not legal advice.' },
    { q: 'Can I keep using Alexa or Google Assistant alongside a local setup?', a: 'Yes. Home Assistant integrates with most existing smart speakers and can bridge cloud devices into a hybrid setup while you migrate privacy-sensitive automations to the local-first stack.' },
    { q: 'Can my doorbell or security camera film the street or my neighbours?', a: 'Rules differ by country. In the EU, the CJEU held in Ryneš (C-212/13) that a camera recording part of a public space is not a purely household activity, so GDPR duties such as a legal basis, signage and retention limits can apply. In the UK, the ICO says people whose fixed camera or smart doorbell captures images or audio beyond their property boundary should tell people they are recording. In the US, recording conversations is regulated state by state, and some states require the consent of everyone recorded, which matters for cameras with microphones. Point cameras at your own property, mask public areas and check your local law; this is not legal advice.' },
  ],
  de: [
    { q: 'Was ist ein lokales Smart Home?', a: 'Ein lokales Smart Home führt seine Automatisierungslogik, Sprachverarbeitung und Gerätesteuerung vollständig auf Hardware aus, die Ihnen gehört — meist ein Mini-PC oder NAS mit Home Assistant — statt Befehle über den Cloud-Server eines Herstellers zu leiten.' },
    { q: 'Muss ich programmieren können, um es einzurichten?', a: 'Nein. Der Einrichtungsassistent von Home Assistant und der Home Assistant Operating System-Installer übernehmen die meiste Konfiguration über eine Weboberfläche. Programmierkenntnisse sind nur für fortgeschrittene, individuelle Automatisierungen hilfreich.' },
    { q: 'Welche Hardware brauche ich für ein lokales Smart Home mit KI?', a: 'Ein Mini-PC mit mindestens 8 GB RAM reicht für Home Assistant und einfache Automatisierungen. Für ein lokales LLM bei KI-gesteuerten Automatisierungen sind 16 GB RAM oder mehr nötig, idealerweise mit dedizierter GPU oder einem Apple-Silicon-Mac für akzeptable Antwortzeiten.' },
    { q: 'Gilt die DSGVO für mein eigenes Smart Home?', a: 'Bei rein privater Nutzung oft nicht: Art. 2 Abs. 2 lit. c DSGVO nimmt die Verarbeitung durch natürliche Personen zur Ausübung ausschließlich persönlicher oder familiärer Tätigkeiten aus. Lokale Verarbeitung hält Sprach- und Kameradaten bei den Funktionen, die auf Ihrer eigenen Hardware laufen, von Herstellerservern fern, macht ein Setup aber nicht von selbst rechtskonform. Eine Kamera, die Straße oder Nachbargrundstück erfasst, fällt in der Regel nicht unter diese Ausnahme (EuGH, Ryneš, C-212/13). Allgemeine Information, keine Rechtsberatung.' },
    { q: 'Kann ich Alexa oder Google Assistant weiterhin parallel nutzen?', a: 'Ja. Home Assistant lässt sich mit den meisten vorhandenen Smart Speakern verbinden und kann Cloud-Geräte in ein hybrides Setup einbinden, während Sie datenschutzsensible Automatisierungen schrittweise in den lokalen Stack verlagern.' },
    { q: 'Darf meine Türklingel- oder Überwachungskamera Gehweg oder Nachbarn filmen?', a: 'In der Regel nicht ohne Weiteres. Die Datenschutzkonferenz (DSK) zählt in ihrer Orientierungshilfe zur Videoüberwachung (Stand 17. Juli 2020) auch Privatpersonen zu den nicht-öffentlichen Stellen; erfasst eine Kamera öffentlichen Raum oder das Nachbargrundstück, greifen DSGVO-Pflichten wie Rechtsgrundlage, Hinweisschild und Speicherbegrenzung. Strafrechtlich relevant sind § 201a StGB (unbefugte Bildaufnahmen von Personen in ihrer Wohnung oder in einem vor Blicken besonders geschützten Raum) und § 201 StGB (Aufnahme des nichtöffentlich gesprochenen Wortes, wichtig bei Kameras mit Mikrofon). Wer Aufnahmen von Personen verbreitet oder öffentlich zeigt, braucht nach § 22 KUG grundsätzlich deren Einwilligung. Richten Sie Kameras auf das eigene Grundstück, maskieren Sie öffentliche Bereiche und lassen Sie Einzelfälle anwaltlich prüfen; dies ist keine Rechtsberatung.' },
  ],
  fr: [
    { q: 'Qu\'est-ce qu\'une maison connectée locale ?', a: 'Une maison connectée locale exécute sa logique d\'automatisation, le traitement vocal et le contrôle des appareils entièrement sur du matériel que vous possédez — généralement un mini PC ou un NAS avec Home Assistant — au lieu de faire transiter les commandes par le serveur cloud d\'un fabricant.' },
    { q: 'Faut-il savoir coder pour la mettre en place ?', a: 'Non. L\'assistant de configuration de Home Assistant et l\'installateur Home Assistant Operating System gèrent la majeure partie de la configuration via une interface web. Le code n\'est utile que pour des automatisations avancées et personnalisées.' },
    { q: 'Quel matériel faut-il pour une maison connectée locale avec IA ?', a: 'Un mini PC avec au moins 8 Go de RAM suffit pour Home Assistant et les automatisations de base. Faire tourner un LLM local pour des automatisations pilotées par IA demande 16 Go de RAM ou plus, idéalement avec un GPU dédié ou un Mac Apple Silicon pour des temps de réponse acceptables.' },
    { q: 'Le RGPD s\'applique-t-il à ma propre maison connectée ?', a: 'Souvent non pour un usage purement privé : l\'article 2, paragraphe 2, point c) du RGPD exclut les traitements effectués par une personne physique dans le cadre d\'une activité strictement personnelle ou domestique. Le traitement local évite d\'envoyer la voix et les images aux serveurs du fabricant pour les fonctions qui tournent sur votre matériel, mais il ne rend pas une installation conforme à lui seul. Une caméra qui filme la rue ou le terrain d\'un voisin sort en général de cette exception (CJUE, Ryneš, C-212/13). Information générale, pas un conseil juridique.' },
    { q: 'Puis-je continuer à utiliser Alexa ou Google Assistant en parallèle ?', a: 'Oui. Home Assistant s\'intègre avec la plupart des enceintes connectées existantes et peut relier des appareils cloud dans une configuration hybride, le temps de migrer les automatisations sensibles vers la pile locale.' },
    { q: 'Ma caméra ou ma sonnette connectée peut-elle filmer la rue ou mes voisins ?', a: 'Selon la CNIL, un particulier ne peut filmer que l\'intérieur de sa propriété (maison, jardin, allée privée) et ne doit pas filmer la voie publique, même pour surveiller sa voiture garée devant chez lui ; il doit respecter la vie privée de ses voisins, de ses visiteurs et des passants. Si une aide à domicile ou une nounou travaille chez vous, elle doit être informée de la présence des caméras, qui ne doivent pas la filmer en permanence. La CNIL renvoie aussi à l\'article 9 du Code civil et à l\'article 226-1 du Code pénal, qui sanctionne le fait de capter sans son consentement l\'image d\'une personne se trouvant dans un lieu privé. Ceci n\'est pas un conseil juridique ; en cas de doute, consultez un avocat ou la CNIL.' },
  ],
  ja: [
    { q: 'ローカルファーストのスマートホームとは何ですか?', a: 'ローカルファーストのスマートホームは、自動化ロジック・音声処理・デバイス制御のすべてを、自分で所有するハードウェア（多くはHome Assistantを動かすミニPCやNAS）上で実行し、メーカーのクラウドサーバーを経由しません。' },
    { q: '設定にプログラミングの知識は必要ですか?', a: 'いいえ。Home Assistantのセットアップウィザードと Home Assistant Operating System インストーラーが、Webインターフェース上でほとんどの設定を行います。プログラミングが役立つのは、高度なカスタム自動化を作成する場合のみです。' },
    { q: 'AIを使ったローカルスマートホームにはどのようなハードウェアが必要ですか?', a: 'Home Assistantと基本的な自動化には、8GB以上のRAMを搭載したミニPCで十分です。AI駆動の自動化のためにローカルLLMを動かすには16GB以上のRAMが必要で、許容できる応答速度のためには専用GPUまたはApple SiliconのMacが望ましいです。' },
    { q: '自宅のスマートホームに個人情報保護法は適用されますか?', a: '個人情報保護法の義務の多くは、個人情報データベース等を事業に使う「個人情報取扱事業者」が対象です。家庭内で私的に使う場合は、通常この義務の対象外とされます。一方、クラウド型の機器を提供するメーカーは事業者として同法の対象となり、個人情報保護委員会（PPC）が監督します。ローカル処理なら、自分の機器で動く機能について音声や映像をメーカーのサーバーに送らずに済みますが、それだけで法的な問題がなくなるわけではありません。一般的な情報であり、法的助言ではありません。' },
    { q: 'ローカル環境と並行してAlexaやGoogleアシスタントを使い続けられますか?', a: 'はい。Home Assistantはほとんどの既存スマートスピーカーと統合でき、プライバシーに配慮した自動化をローカルファーストのスタックへ移行する間、クラウドデバイスをハイブリッド構成に組み込むことができます。SwitchBot製品は、Home AssistantのSwitchBot連携を使うとBluetooth経由でローカルに操作でき、SwitchBotハブやSwitchBotクラウドを経由しません（初期設定でクラウドにサインインする場合があります）。' },
    { q: '防犯カメラやドアホンで道路や隣家を撮影してもよいですか?', a: '個人情報保護法とは別に、隣家や通行人を継続的に撮影すると、民法上のプライバシー権や肖像権の侵害として、撤去や損害賠償を求められるおそれがあります。判断は撮影範囲、目的、受忍限度などによって個別に決まります。カメラは自宅の敷地に向け、プライバシーマスクで隣家の窓や道路を隠し、録画中であることを表示すると安心です。個人情報保護委員会のQ&Aも、事業者が防犯カメラを使う場合に作動中であることの掲示が望ましいとしています。一般的な情報であり、法的助言ではありません。迷う場合は弁護士や自治体の相談窓口に確認してください。' },
  ],
  zh: [
    { q: '什么是本地优先智能家居?', a: '本地优先智能家居将自动化逻辑、语音处理和设备控制完全运行在您自己拥有的硬件上——通常是运行Home Assistant的迷你主机或NAS——而不是通过厂商的云服务器转发指令。' },
    { q: '搭建它需要会编程吗?', a: '不需要。Home Assistant的设置向导和Home Assistant Operating System安装程序通过网页界面完成大部分配置。只有在制作高级自定义自动化时，编程才会派上用场。' },
    { q: '运行带AI功能的本地智能家居需要什么硬件?', a: '至少8GB内存的迷你主机即可运行Home Assistant和基础自动化。若要为AI驱动的自动化运行本地大模型，则需要16GB以上内存，并最好配备独立显卡或Apple Silicon Mac以获得可接受的响应速度。' },
    { q: '《个人信息保护法》适用于我自己的智能家居吗?', a: '纯个人或家庭用途通常不适用：《个人信息保护法》第七十二条将自然人因个人或家庭事务处理个人信息的情形排除在适用范围之外。但提供云端设备的厂商仍须遵守该法，并接受国家网信部门的监管。本地处理可让在您自己硬件上运行的功能不必把语音和画面发送到厂商服务器，但这本身并不等于合规。以上为一般信息，不构成法律意见。' },
    { q: '使用本地方案的同时还能继续使用Alexa或Google Assistant吗?', a: '可以。Home Assistant可与大多数现有智能音箱集成，并能将云端设备接入混合方案，方便您在迁移隐私敏感型自动化到本地优先技术栈的过程中平稳过渡。' },
    { q: '家里的摄像头可以拍到楼道、街道或邻居家吗?', a: '《个人信息保护法》第二十六条规定，在公共场所安装图像采集或个人身份识别设备，须以维护公共安全所必需为前提，遵守国家规定并设置显著提示标识。家用摄像头拍到楼道、街道或邻居门口时，可能超出家庭事务的范围；《民法典》第一千零三十二条和第一千零三十三条还保护隐私权，禁止以拍摄、窥视等方式侵扰他人的私密空间。请把摄像头对准自家区域，并用隐私遮挡屏蔽公共区域。以上为一般信息，不构成法律意见；具体情况请咨询律师。' },
  ],
  es: [
    { q: '¿Qué es un hogar inteligente local?', a: 'Un hogar inteligente local ejecuta toda su lógica de automatización, procesamiento de voz y control de dispositivos en hardware que tú posees —normalmente un mini PC o un NAS con Home Assistant— en lugar de enviar los comandos a través del servidor en la nube de un fabricante.' },
    { q: '¿Necesito saber programar para configurarlo?', a: 'No. El asistente de configuración de Home Assistant y el instalador de Home Assistant Operating System gestionan la mayor parte de la configuración desde una interfaz web. Programar solo resulta útil para automatizaciones avanzadas y personalizadas.' },
    { q: '¿Qué hardware necesito para un hogar inteligente local con IA?', a: 'Un mini PC con al menos 8 GB de RAM es suficiente para Home Assistant y automatizaciones básicas. Ejecutar un LLM local para automatizaciones impulsadas por IA requiere 16 GB de RAM o más, idealmente con una GPU dedicada o un Mac con Apple Silicon para tiempos de respuesta aceptables.' },
    { q: '¿Se aplica el RGPD a mi propio hogar inteligente?', a: 'A menudo no, si el uso es puramente privado: el artículo 2.2.c) del RGPD excluye el tratamiento que hace una persona física en el ejercicio de actividades exclusivamente personales o domésticas. El procesamiento local evita enviar la voz y las imágenes a los servidores del fabricante en las funciones que corren en tu propio hardware, pero no hace que una instalación cumpla la norma por sí solo. Una cámara que graba la calle o la propiedad de un vecino suele quedar fuera de esa excepción (TJUE, Ryneš, C-212/13). Información general, no asesoramiento jurídico.' },
    { q: '¿Puedo seguir usando Alexa o Google Assistant junto con una configuración local?', a: 'Sí. Home Assistant se integra con la mayoría de los altavoces inteligentes existentes y puede conectar dispositivos en la nube dentro de una configuración híbrida mientras migras las automatizaciones sensibles a la privacidad hacia la pila local.' },
    { q: '¿Puede mi cámara o mi timbre con vídeo grabar la calle o a mis vecinos?', a: 'En España, la AEPD considera ámbito doméstico la cámara de una persona física que solo capta el interior de su propio domicilio. Si la cámara capta la vía pública, la entrada de un vecino o zonas comunes, se aplican el RGPD y la LOPDGDD, y la captación de la calle debe limitarse a lo imprescindible; la AEPD ha abierto procedimientos sancionadores por cámaras de viviendas particulares orientadas a la calle. En Latinoamérica rigen leyes propias, como la LFPDPPP en México, la Ley 25.326 en Argentina o la Ley 1581 en Colombia. Orienta las cámaras hacia tu propiedad, usa máscaras de privacidad y consulta la guía de videovigilancia de la AEPD o a un abogado; esto no es asesoramiento jurídico.' },
  ],
  pt: [
    { q: 'O que é uma casa inteligente local?', a: 'Uma casa inteligente local executa toda a lógica de automação, processamento de voz e controle de dispositivos em hardware que você possui — geralmente um mini PC ou NAS rodando Home Assistant — em vez de enviar comandos pelo servidor na nuvem de um fabricante.' },
    { q: 'Preciso saber programar para configurar?', a: 'Não. O assistente de configuração do Home Assistant e o instalador do Home Assistant Operating System cuidam da maior parte da configuração por uma interface web. Programar só é útil para automações avançadas e personalizadas.' },
    { q: 'Que hardware preciso para uma casa inteligente local com IA?', a: 'Um mini PC com pelo menos 8 GB de RAM já roda o Home Assistant e automações básicas. Rodar um LLM local para automações com IA exige 16 GB de RAM ou mais, idealmente com GPU dedicada ou um Mac com Apple Silicon para tempos de resposta aceitáveis.' },
    { q: 'A LGPD se aplica à minha própria casa inteligente?', a: 'Em geral não, se o uso for só pessoal: o art. 4º, I, da LGPD (Lei 13.709/2018) exclui o tratamento feito por uma pessoa física com finalidade apenas particular e sem fins econômicos. O processamento local evita enviar voz e imagens aos servidores do fabricante nas funções que rodam no seu hardware, mas não garante conformidade por si só; o fabricante de um dispositivo em nuvem continua sujeito à LGPD e à fiscalização da ANPD. Informação geral, não é aconselhamento jurídico.' },
    { q: 'Posso continuar usando Alexa ou Google Assistant junto com uma configuração local?', a: 'Sim. O Home Assistant se integra à maioria dos smart speakers já existentes e pode conectar dispositivos na nuvem em uma configuração híbrida enquanto você migra automações sensíveis para a pilha local.' },
    { q: 'Minha câmera ou campainha com vídeo pode filmar a rua ou os vizinhos?', a: 'A exceção da LGPD vale só para fins particulares. No Brasil, a intimidade e a vida privada são invioláveis pela Constituição (art. 5º, X) e pelo Código Civil (art. 21), e o uso da imagem de alguém sem autorização pode gerar indenização (Código Civil, art. 20). Uma câmera voltada para a casa do vizinho pode levar a uma ação judicial, e publicar gravações de terceiros nas redes sociais aumenta o risco. Aponte as câmeras para o seu imóvel, use máscaras de privacidade e, em caso de dúvida, consulte um advogado; isto não é aconselhamento jurídico.' },
  ],
  ar: [
    { q: 'ما هو المنزل الذكي المحلي؟', a: 'المنزل الذكي المحلي يُشغّل منطق الأتمتة ومعالجة الصوت والتحكم بالأجهزة بالكامل على أجهزة تملكها أنت — عادةً حاسوب مصغر أو جهاز NAS يعمل عليه Home Assistant — بدلاً من توجيه الأوامر عبر خادم سحابي تابع لشركة مصنّعة.' },
    { q: 'هل أحتاج إلى معرفة البرمجة لإعداده؟', a: 'لا. يتولى معالج الإعداد في Home Assistant وأداة تثبيت Home Assistant Operating System معظم عملية الإعداد عبر واجهة ويب. البرمجة مفيدة فقط عند إنشاء أتمتة مخصصة ومتقدمة.' },
    { q: 'ما الأجهزة التي أحتاجها لتشغيل منزل ذكي محلي بالذكاء الاصطناعي؟', a: 'حاسوب مصغر بذاكرة عشوائية لا تقل عن 8 جيجابايت يكفي لتشغيل Home Assistant والأتمتة الأساسية. أما تشغيل نموذج لغوي محلي للأتمتة المعتمدة على الذكاء الاصطناعي فيتطلب 16 جيجابايت من الذاكرة أو أكثر، ويُفضّل مع بطاقة رسومات مخصصة أو جهاز Mac بمعالج Apple Silicon للحصول على زمن استجابة مقبول.' },
    { q: 'هل ينطبق نظام حماية البيانات الشخصية على منزلي الذكي؟', a: 'في الغالب لا عند الاستخدام الشخصي البحت: يستثني [نظام حماية البيانات الشخصية السعودي](https://www.uqn.gov.sa/details?p=18347) (PDPL) في مادته الثانية معالجة الفرد للبيانات لأغراض شخصية أو عائلية ما دام لم ينشرها أو يفصح عنها للغير، وتشرف على تطبيقه الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا). أما الشركات المصنّعة التي تقدّم أجهزة سحابية فتبقى خاضعة لقوانين حماية البيانات، ومنها في الإمارات [المرسوم بقانون اتحادي رقم 45 لسنة 2021](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws). المعالجة المحلية تُبقي الصوت والصور بعيدًا عن خوادم الشركة للميزات التي تعمل على أجهزتك، لكنها لا تعني الامتثال تلقائيًا. هذه معلومات عامة وليست استشارة قانونية.' },
    { q: 'هل يمكنني الاستمرار في استخدام Alexa أو Google Assistant مع إعداد محلي؟', a: 'نعم. يتكامل Home Assistant مع معظم مكبرات الصوت الذكية الحالية، ويمكنه ربط الأجهزة السحابية ضمن إعداد هجين أثناء نقلك للأتمتة الحساسة من ناحية الخصوصية إلى المنظومة المحلية.' },
    { q: 'هل يمكن لكاميرا المراقبة أو جرس الباب المزوّد بكاميرا تصوير الشارع أو الجيران؟', a: 'تختلف القواعد من بلد إلى آخر. في الإمارات، تجرّم المادة 44 من المرسوم بقانون اتحادي رقم 34 لسنة 2021 بشأن مكافحة الشائعات والجرائم الإلكترونية التقاط صور الآخرين أو تسجيلها دون رضاهم بقصد الاعتداء على خصوصيتهم، وتنص على عقوبتي الحبس والغرامة أو إحداهما. وفي السعودية يسقط استثناء الاستخدام العائلي في نظام حماية البيانات الشخصية إذا نُشرت البيانات أو أُفصح عنها لأشخاص خارج الدائرة العائلية، كما يجرّم نظام مكافحة الجرائم المعلوماتية المساس بالحياة الخاصة عبر إساءة استخدام الهواتف المزوّدة بكاميرا أو ما في حكمها. وجّه الكاميرات نحو ممتلكاتك، واحجب الأماكن العامة ومنازل الجيران، ولا تنشر التسجيلات. هذه معلومات عامة وليست استشارة قانونية؛ استشر محاميًا مرخّصًا في بلدك.' },
  ],
  ko: [
    { q: '로컬 퍼스트 스마트홈이란 무엇입니까?', a: '로컬 퍼스트 스마트홈은 자동화 로직, 음성 처리, 기기 제어를 제조사의 클라우드 서버를 거치지 않고 사용자가 직접 소유한 하드웨어— 대개 Home Assistant를 실행하는 미니 PC나 NAS —에서 전적으로 실행합니다.' },
    { q: '설정하려면 코딩을 알아야 합니까?', a: '아닙니다. Home Assistant의 설정 마법사와 Home Assistant Operating System 설치 프로그램이 웹 인터페이스를 통해 대부분의 구성을 처리합니다. 코딩은 고급 맞춤 자동화를 만들 때만 유용합니다.' },
    { q: 'AI를 활용한 로컬 스마트홈을 구동하려면 어떤 하드웨어가 필요합니까?', a: '최소 8GB RAM을 갖춘 미니 PC로 Home Assistant와 기본 자동화를 실행할 수 있습니다. AI 기반 자동화를 위해 로컬 LLM을 구동하려면 16GB 이상의 RAM이 필요하며, 적절한 응답 속도를 위해서는 별도의 GPU나 Apple Silicon Mac을 갖추는 것이 이상적입니다.' },
    { q: '내 집의 스마트홈에도 개인정보 보호법이 적용됩니까?', a: '[개인정보 보호법](https://www.law.go.kr/법령/개인정보보호법)의 의무는 주로 업무를 목적으로 개인정보를 처리하는 개인정보처리자에게 적용되므로, 가정에서 순수하게 사적으로 쓰는 경우에는 대부분의 의무가 적용되지 않는 것으로 해석됩니다. 반면 클라우드 기반 기기를 제공하는 제조사는 이 법의 적용을 받으며 개인정보보호위원회(PIPC)가 감독합니다. 로컬 처리를 하면 자신의 하드웨어에서 실행되는 기능에 대해 음성이나 영상을 제조사 서버로 보내지 않아도 되지만, 그것만으로 법적 문제가 모두 해소되지는 않습니다. 일반적인 정보이며 법률 자문이 아닙니다.' },
    { q: '로컬 구성과 함께 Alexa나 Google Assistant를 계속 사용할 수 있습니까?', a: '예. Home Assistant는 기존 스마트 스피커 대부분과 연동되며, 개인정보에 민감한 자동화를 로컬 퍼스트 스택으로 이전하는 동안 클라우드 기기를 하이브리드 구성으로 연결할 수 있습니다. Samsung SmartThings 기기는 Home Assistant의 SmartThings 통합으로 연결할 수 있지만, 이 통합은 Samsung 계정과 클라우드를 거치므로 로컬 전용이 아닙니다. Matter나 Zigbee를 지원하는 기기는 Home Assistant에 직접 연결하면 로컬로 제어할 수 있습니다.' },
    { q: '현관 카메라나 CCTV로 복도·골목·이웃집을 찍어도 됩니까?', a: '[개인정보 보호법 제25조](https://www.law.go.kr/법령/개인정보보호법/제25조)는 "누구든지" 법에서 정한 예외(범죄 예방, 시설 안전 등)가 아니면 공개된 장소에 고정형 영상정보처리기기를 설치·운영하지 못하도록 하고 안내판 설치 의무를 두고 있어, 개인에게도 적용될 수 있습니다. 아파트 복도나 골목을 비추는 카메라는 이 조항에 해당할 수 있습니다. 같은 조 제5항은 이러한 카메라에서 녹음 기능을 사용할 수 없다고 정하고 있습니다. 또한 [통신비밀보호법 제3조](https://www.law.go.kr/법령/통신비밀보호법/제3조)는 공개되지 않은 타인 간의 대화를 녹음하거나 청취하는 것을 금지하므로, 마이크가 달린 카메라는 녹음 기능을 끄는 것이 안전합니다. 카메라는 자기 집 안이나 전용 공간을 향하게 하고 공용 공간은 가리십시오. 일반적인 정보이며 법률 자문이 아닙니다. 구체적인 경우는 변호사나 개인정보보호위원회 상담 창구에 확인하십시오.' },
  ],
}

const HUB_FAQ_HEADING: Partial<Record<Lang, string>> = {
  en: 'Frequently Asked Questions',
  de: 'Häufig gestellte Fragen',
  fr: 'Questions fréquentes',
  ja: 'よくある質問',
  zh: '常见问题',
  es: 'Preguntas frecuentes',
  pt: 'Perguntas frequentes',
  ar: 'الأسئلة الشائعة',
  ko: '자주 묻는 질문',
}

const HUB_PRESENTATION_URL = '/presentations/smart-home-local-first-overview-static.html'

const HUB_PRESENTATION_DESCRIPTION: Partial<Record<Lang, string>> = {
  en: 'The slide deck below covers: why local-first beats cloud smart homes (privacy, cost, offline reliability), the Home Assistant + Ollama architecture that runs automations without an internet connection, the local voice stack (Whisper, Piper, Wyoming), and a hardware buying matrix for mini PCs that handle both Home Assistant and a local LLM. Download the PDF as a local smart home planning reference.',
  de: 'Das Foliendeck behandelt: warum lokale Smart Homes der Cloud überlegen sind (Privatsphäre, Kosten, Offline-Zuverlässigkeit), die Home-Assistant-plus-Ollama-Architektur, die Automatisierungen ohne Internetverbindung ausführt, den lokalen Sprach-Stack (Whisper, Piper, Wyoming) sowie eine Hardware-Kaufmatrix für Mini-PCs, die sowohl Home Assistant als auch ein lokales LLM betreiben. PDF als Planungsreferenz für das lokale Smart Home herunterladen.',
  fr: 'Le diaporama ci-dessous couvre : pourquoi le local l\'emporte sur le cloud pour la maison connectée (confidentialité, coût, fiabilité hors ligne), l\'architecture Home Assistant + Ollama qui exécute les automatisations sans connexion Internet, la pile vocale locale (Whisper, Piper, Wyoming), et une matrice d\'achat de mini PC capables de faire tourner à la fois Home Assistant et un LLM local. Téléchargez le PDF comme référence de planification pour votre maison connectée locale.',
  ja: '以下のスライドデッキは次をカバーします：クラウドよりローカルファーストのスマートホームが優れている理由（プライバシー、コスト、オフラインでの信頼性）、インターネット接続なしで自動化を実行するHome Assistant + Ollamaアーキテクチャ、ローカル音声スタック（Whisper、Piper、Wyoming）、そしてHome AssistantとローカルLLMの両方を動かせるミニPCの購入比較表です。PDFをローカルスマートホーム計画のリファレンスとしてダウンロードしてください。',
  zh: '以下幻灯片涵盖：为什么本地优先胜过云端智能家居（隐私、成本、离线可靠性）、无需联网即可运行自动化的Home Assistant + Ollama架构、本地语音技术栈（Whisper、Piper、Wyoming），以及适合同时运行Home Assistant和本地大模型的迷你主机购买对比表。下载PDF作为本地智能家居规划参考。',
  es: 'El deck de diapositivas a continuación cubre: por qué lo local supera a la nube en el hogar inteligente (privacidad, coste, fiabilidad sin conexión), la arquitectura Home Assistant + Ollama que ejecuta automatizaciones sin conexión a internet, la pila de voz local (Whisper, Piper, Wyoming) y una matriz de compra de mini PCs capaces de ejecutar tanto Home Assistant como un LLM local. Descarga el PDF como referencia de planificación para tu hogar inteligente local.',
  pt: 'O conjunto de slides abaixo aborda: por que o local supera a nuvem na casa inteligente (privacidade, custo, confiabilidade offline), a arquitetura Home Assistant + Ollama que executa automações sem conexão à internet, a pilha de voz local (Whisper, Piper, Wyoming) e uma matriz de compra de mini PCs capazes de rodar tanto o Home Assistant quanto um LLM local. Baixe o PDF como referência de planejamento para sua casa inteligente local.',
  ar: 'يغطي عرض الشرائح أدناه: لماذا يتفوق الإعداد المحلي على السحابة في المنزل الذكي (الخصوصية والتكلفة والموثوقية دون اتصال)، بنية Home Assistant مع Ollama التي تُشغّل الأتمتة دون اتصال بالإنترنت، منظومة الصوت المحلية (Whisper وPiper وWyoming)، ومصفوفة شراء للحواسيب المصغّرة القادرة على تشغيل Home Assistant ونموذج لغوي محلي معاً. حمّل ملف PDF كمرجع لتخطيط منزلك الذكي المحلي.',
  ko: '아래 슬라이드 덱은 다음을 다룹니다: 로컬 퍼스트가 클라우드 스마트홈보다 나은 이유(개인정보 보호, 비용, 오프라인 안정성), 인터넷 연결 없이 자동화를 실행하는 Home Assistant + Ollama 아키텍처, 로컬 음성 스택(Whisper, Piper, Wyoming), 그리고 Home Assistant와 로컬 LLM을 함께 구동할 수 있는 미니 PC 구매 비교표. 로컬 스마트홈 계획 참고 자료로 PDF를 다운로드하세요.',
}

const HUB_RELATED_LABEL: Partial<Record<Lang, string>> = {
  en: 'Related guides',
  de: 'Weitere Guides',
  fr: 'Guides associés',
  ja: '関連ガイド',
  zh: '相关指南',
  es: 'Guías relacionadas',
  pt: 'Guias relacionados',
  ar: 'أدلة ذات صلة',
  ko: '관련 가이드',
}

const HUB_RELATED_LINKS: Partial<Record<Lang, { label: string; path: string }[]>> = {
  en: [
    { label: 'Local LLMs', path: '/local-llms' },
    { label: 'Power Local LLM', path: '/power-local-llm' },
    { label: 'Compare Models', path: '/pq-apps#compare-tools' },
  ],
  de: [
    { label: 'Lokale LLMs', path: '/de/local-llms' },
    { label: 'Power Local LLM', path: '/de/power-local-llm' },
    { label: 'Modelle vergleichen', path: '/de/pq-apps#compare-tools' },
  ],
  fr: [
    { label: 'LLMs locaux', path: '/fr/local-llms' },
    { label: 'Power Local LLM', path: '/fr/power-local-llm' },
    { label: 'Comparer les modèles', path: '/fr/pq-apps#compare-tools' },
  ],
  ja: [
    { label: 'ローカルLLM', path: '/ja/local-llms' },
    { label: 'Power Local LLM', path: '/ja/power-local-llm' },
    { label: 'モデルを比較', path: '/ja/pq-apps#compare-tools' },
  ],
  zh: [
    { label: '本地大模型', path: '/zh/local-llms' },
    { label: 'Power Local LLM', path: '/zh/power-local-llm' },
    { label: '比较模型', path: '/zh/pq-apps#compare-tools' },
  ],
  es: [
    { label: 'LLMs locales', path: '/es/local-llms' },
    { label: 'Power Local LLM', path: '/es/power-local-llm' },
    { label: 'Comparar modelos', path: '/es/pq-apps#compare-tools' },
  ],
  pt: [
    { label: 'LLMs locais', path: '/pt/local-llms' },
    { label: 'Power Local LLM', path: '/pt/power-local-llm' },
    { label: 'Comparar modelos', path: '/pt/pq-apps#compare-tools' },
  ],
  ar: [
    { label: 'نماذج اللغة المحلية', path: '/ar/local-llms' },
    { label: 'Power Local LLM', path: '/ar/power-local-llm' },
    { label: 'مقارنة النماذج', path: '/ar/pq-apps#compare-tools' },
  ],
  ko: [
    { label: '로컬 LLM', path: '/ko/local-llms' },
    { label: 'Power Local LLM', path: '/ko/power-local-llm' },
    { label: '모델 비교', path: '/ko/pq-apps#compare-tools' },
  ],
}

const HUB_REVIEWED_LABEL: Partial<Record<Lang, string>> = {
  en: 'Content last reviewed:',
  de: 'Inhalt zuletzt geprüft:',
  fr: 'Contenu vérifié pour la dernière fois:',
  ja: 'コンテンツの最終確認日:',
  zh: '内容最后审核于:',
  es: 'Contenido revisado por última vez:',
  pt: 'Conteúdo revisado pela última vez em:',
  ar: 'آخر مراجعة للمحتوى:',
  ko: '콘텐츠 최종 검토일:',
}

// Most recent dateModified across all 25 smart-home articles (EN block, always present).
// Used as the hub's "content last reviewed" date — the hub itself has no article body to date.
function latestSmartHomeDateModified(): string | undefined {
  const dates = Object.values(smartHomeContent)
    .map((article) => (article?.en as any)?.dateModified ?? article?.en?.publishDate)
    .filter((d): d is string => !!d)
  return dates.sort().at(-1)
}

function renderHub(lang: Lang) {
  const copy = HUB_COPY[lang] ?? HUB_COPY['en']!
  const hubTitle = copy.title
  const hubIntro = copy.intro
  const reviewedDate = latestSmartHomeDateModified()
  const faq = HUB_FAQ[lang] ?? HUB_FAQ['en']!
  const relatedLinks = HUB_RELATED_LINKS[lang] ?? HUB_RELATED_LINKS['en']!

  // Languages listed in SMART_HOME_HUB_TEMPLATE_LANGS (hub-template.tsx) get the shared hub template.
  // Same data, same JSON-LD (buildHubPageElement); only the page body differs.
  if (usesSmartHomeHubTemplate(lang)) {
    return (
      <SmartHomeHubTemplate
        lang={lang}
        copy={copy}
        categoryCopy={CATEGORY_COPY[lang]}
        faq={faq}
        faqHeading={HUB_FAQ_HEADING[lang] ?? HUB_FAQ_HEADING['en']!}
        relatedLinks={relatedLinks}
        reviewedDate={reviewedDate}
        reviewedLabel={HUB_REVIEWED_LABEL[lang] ?? HUB_REVIEWED_LABEL['en']!}
        homeLabel={HOME_LABEL[lang] ?? HOME_LABEL['en']!}
        presentationDescription={HUB_PRESENTATION_DESCRIPTION[lang] ?? HUB_PRESENTATION_DESCRIPTION['en']!}
        presentationUrl={HUB_PRESENTATION_URL}
        fallbackTitle={slugToTitle}
      />
    )
  }

  return (
    <div className="min-h-screen bg-surface pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full bg-primary/10 text-primary mb-6">
          Smart Home
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-text-primary mb-5">{hubTitle}</h1>
        <p className="text-text-secondary leading-relaxed max-w-3xl mb-4">{hubIntro}</p>
        <p className="text-text-secondary leading-relaxed max-w-3xl mb-6">{copy.intro2}</p>
        {reviewedDate && (
          <time
            dateTime={reviewedDate}
            className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-300 text-indigo-800 px-2.5 py-0.5 rounded-full text-xs font-semibold mb-10"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {HUB_REVIEWED_LABEL[lang] ?? HUB_REVIEWED_LABEL['en']} {formatDisplayDate(reviewedDate, lang as any)}
          </time>
        )}

        <img
          src={`/images/smart-home-hub-overview-hero-${lang}.webp`}
          alt={hubTitle}
          width={1200}
          height={675}
          className="w-full h-auto rounded-2xl border border-primary/10 mb-10"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {copy.benefits.map((benefit) => (
            <div key={benefit.label} className="border border-primary/15 bg-card rounded-xl px-5 py-4">
              <div className="text-sm font-bold text-primary mb-1">{benefit.label}</div>
              <div className="text-sm text-text-secondary leading-relaxed">{benefit.detail}</div>
            </div>
          ))}
        </div>

        <section className="mb-14">
          <p className="text-text-secondary leading-relaxed max-w-3xl mb-4">
            {HUB_PRESENTATION_DESCRIPTION[lang] ?? HUB_PRESENTATION_DESCRIPTION['en']}
          </p>
          <iframe
            src={`${HUB_PRESENTATION_URL}?lang=${lang}`}
            title="Local-First Smart Home Overview"
            className="w-full aspect-video rounded-xl border border-primary/15"
            loading="lazy"
          />
        </section>

        <div className="space-y-14 mb-14">
          {HUB_THEMES.map((theme) => (
            <section key={theme.id}>
              <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border mb-3 ${theme.colorBadge}`}>
                {CATEGORY_COPY[lang]?.[theme.id]?.badge ?? theme.badge}
              </span>
              <p className="text-text-secondary leading-relaxed max-w-3xl mb-6">
                {CATEGORY_COPY[lang]?.[theme.id]?.description ?? theme.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {theme.slugs.map((slug) => {
                  const key = SMART_HOME_SLUG_TO_KEY[slug]
                  const articleData = key ? smartHomeContent[key] : undefined
                  const enArticle = articleData?.['en']
                  const article = articleData?.[lang] ?? enArticle
                  const showNew = isNewArticle(enArticle?.publishDate)
                  const showUpdated = !showNew && isUpdatedArticle(enArticle?.publishDate, (enArticle as any)?.dateModified)
                  return (
                    <div key={slug} className={`relative rounded-xl ${showNew ? 'ring-2 ring-emerald-400/60 shadow-[0_0_12px_rgba(52,211,153,0.25)]' : showUpdated ? 'ring-2 ring-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.25)]' : ''}`}>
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
                        href={smartHomeArticlePath(lang, slug)}
                        className={`group flex items-start gap-3 bg-card rounded-xl px-5 py-4 transition-colors ${showNew ? 'border-2 border-emerald-400 hover:border-emerald-500' : showUpdated ? 'border-2 border-amber-400 hover:border-amber-500' : 'border border-primary/15 hover:border-primary/40'}`}
                      >
                        <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${theme.colorDot}`} />
                        <div>
                          <div className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                            {article?.title ?? slugToTitle(slug)}
                          </div>
                          {article?.intro && (
                            <p className="text-xs text-text-secondary leading-relaxed mt-1 line-clamp-2">{article.intro}</p>
                          )}
                        </div>
                      </Link>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-text-primary mb-6">{HUB_FAQ_HEADING[lang] ?? HUB_FAQ_HEADING['en']}</h2>
          <div className="space-y-6">
            {faq.map((entry) => (
              <div key={entry.q}>
                <div className="font-semibold text-text-primary mb-1">{entry.q}</div>
                <p className="text-text-secondary leading-relaxed">{entry.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary mb-4">
            {HUB_RELATED_LABEL[lang] ?? HUB_RELATED_LABEL['en']}
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="px-4 py-2 border border-primary/15 bg-card rounded-lg text-sm font-medium text-text-primary hover:border-primary/40 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export async function buildHubPageElement(lang: Lang) {
  const canonicalUrl = `${BASE}${smartHomeHubPath(lang)}`
  const faq = HUB_FAQ[lang] ?? HUB_FAQ['en']!

  const collectionPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: HUB_COPY[lang]?.title ?? HUB_COPY['en']!.title,
    description: usesSmartHomeHubTemplate(lang)
      ? withComputedGuideCount(lang, (HUB_COPY[lang] ?? HUB_COPY['en']!).intro)
      : (HUB_COPY[lang] ?? HUB_COPY['en']!).intro,
    url: canonicalUrl,
    inLanguage: lang,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: lang,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_LABEL[lang], item: BASE },
      { '@type': 'ListItem', position: 2, name: HUB_LABEL, item: canonicalUrl },
    ],
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: HUB_COPY[lang]?.title ?? HUB_COPY['en']!.title,
    itemListElement: HUB_THEMES.flatMap((theme) => theme.slugs).map((slug, i) => {
      const key = SMART_HOME_SLUG_TO_KEY[slug]
      const articleData = key ? smartHomeContent[key] : undefined
      const article = articleData?.[lang] ?? articleData?.['en']
      return {
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE}${smartHomeArticlePath(lang, slug)}`,
        name: article?.title ?? slugToTitle(slug),
      }
    }),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: stripInlineMarkdown(entry.a) },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {renderHub(lang)}
    </>
  )
}

// ─── COMING SOON RENDERER ─────────────────────────────────────────────────

function renderComingSoon({ slug, lang, kind }: { slug?: string; lang: Lang; kind: 'article' | 'hub' }) {
  const copy = (COMING_SOON_COPY[lang] ?? COMING_SOON_COPY['en'])!
  const title = slug ? slugToTitle(slug) : HUB_LABEL
  const enHref = slug ? smartHomeArticlePath('en', slug) : smartHomeHubPath('en')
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
