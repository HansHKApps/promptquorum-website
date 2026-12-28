// Shared server-side rendering helpers for the Balcony Solar cluster.
// The EN and locale-prefixed app routes (/de/, /es/, /fr/, /ja/, /zh/, /pt/, /ar/, /ko/) all call
// into here so the metadata + JSON-LD + page JSX logic lives in exactly one place.
//
// Mirrors the architecture of src/lib/smart-home/page-helpers.tsx:
//   - path-based locales (NOT ?lang=) via metadata-helpers.ts
//   - noindex contract driven by published.ts (every page noindex until launch)
//   - auto-generated TechArticle + BreadcrumbList + FAQPage + HowTo + ItemList schema
//   - Coming-Soon fallback for any slug without authored content
//
// SCAFFOLD STATE (Phase 1): articles-barrel.ts is empty, so every article route renders
// Coming Soon and the hub renders the category grid with placeholder links. Content lands
// in a later phase; translations + the noindex flip happen after that.

import { TopLinksProvider } from '@/components/TopLinks'
import { getTopLinks } from '@/lib/top-links'
import { ogLocale } from '@/lib/i18n/constants'
import { stripInlineMarkdown } from '@/components/hub-template/emphasis'
import { authorPerson, normalizeAuthor } from '@/lib/author'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppLink as Link } from '@/components/AppLink'
import { truncateTitle } from '@/lib/utils'
import { BalconySolarPostClient } from '@/components/BalconySolarPostClient'
import { balconySolarContent } from './content'
import { BALCONY_SOLAR_SLUG_TO_KEY } from './slugs'
import { BALCONY_SOLAR_CATEGORIES } from './categories'
import { balconySolarAlternates, balconySolarHubPath, balconySolarArticlePath } from './metadata-helpers'
import { isBalconySolarArticlePublished, isBalconySolarHubPublished } from './published'
import { isNewArticle, isUpdatedArticle } from '@/lib/article-freshness'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { narrowArticleData } from '@/lib/narrowArticleData'
import { BalconySolarHubTemplate, usesBalconySolarHubTemplate, withComputedGuideCount } from './hub-template'

const BASE = 'https://www.promptquorum.com'

type Lang = 'en' | 'de' | 'fr' | 'ja' | 'zh' | 'es' | 'pt' | 'ar' | 'ko'

const NEW_LABEL: Record<string, string> = { en: 'NEW', de: 'NEU', fr: 'NOUVEAU', ja: '新着', zh: '新', es: 'NUEVO', pt: 'NOVO', ar: 'جديد', ko: '새글' }
const UPDATED_LABEL: Record<string, string> = { en: 'UPDATED', de: 'AKTUALISIERT', fr: 'MIS À JOUR', ja: '更新', zh: '已更新', es: 'ACTUALIZADO', pt: 'ATUALIZADO', ar: 'محدث', ko: '업데이트' }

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

const HUB_LABEL = 'Balcony Solar'

const SLUG_ACRONYMS: Record<string, string> = {
  ai: 'AI',
  llm: 'LLM',
  llms: 'LLMs',
  gdpr: 'GDPR',
  pc: 'PC',
  us: 'US',
  eu: 'EU',
  mena: 'MENA',
  latam: 'LatAm',
  ul: 'UL',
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
    bodyArticle: 'This Balcony Solar guide is being prepared. Explore the English version of the Balcony Solar hub in the meantime.',
    bodyHub: 'The Balcony Solar hub will be available in this language soon. Explore the English version below.',
    back: '← View English version',
  },
  de: {
    badge: 'Bald verfügbar',
    bodyArticle: 'Dieser Balcony-Solar-Leitfaden wird vorbereitet. Erkunden Sie in der Zwischenzeit die englische Version des Balcony-Solar-Hubs.',
    bodyHub: 'Der Balcony-Solar-Hub ist bald in dieser Sprache verfügbar. Sehen Sie sich unten die englische Version an.',
    back: '← Englische Version ansehen',
  },
  fr: {
    badge: 'Bientôt disponible',
    bodyArticle: 'Ce guide Balcony Solar est en cours de préparation. Explorez la version anglaise du hub Balcony Solar en attendant.',
    bodyHub: 'Le hub Balcony Solar sera bientôt disponible dans cette langue. Consultez la version anglaise ci-dessous.',
    back: '← Voir la version anglaise',
  },
  ja: {
    badge: '近日公開',
    bodyArticle: 'このBalcony Solarガイドは準備中です。その間、Balcony Solarハブの英語版をご覧ください。',
    bodyHub: 'Balcony Solarハブはまもなくこの言語でご利用いただけます。以下の英語版をご覧ください。',
    back: '← 英語版を表示',
  },
  zh: {
    badge: '即将推出',
    bodyArticle: '本阳台光伏指南正在准备中。请同时浏览阳台光伏中心的英文版。',
    bodyHub: '阳台光伏中心即将推出此语言版本。请查看以下的英文版。',
    back: '← 查看英文版',
  },
  es: {
    badge: 'Próximamente',
    bodyArticle: 'Esta guía de Balcony Solar está en preparación. Explora la versión en inglés del centro Balcony Solar mientras tanto.',
    bodyHub: 'El centro Balcony Solar estará disponible en este idioma pronto. Consulta la versión en inglés a continuación.',
    back: '← Ver versión en inglés',
  },
  pt: {
    badge: 'Em breve',
    bodyArticle: 'Este guia de Balcony Solar está em preparação. Explore a versão em inglês do hub Balcony Solar enquanto isso.',
    bodyHub: 'O hub Balcony Solar estará disponível neste idioma em breve. Confira a versão em inglês abaixo.',
    back: '← Ver versão em inglês',
  },
  ar: {
    badge: 'قريباً',
    bodyArticle: 'يجري إعداد دليل Balcony Solar هذا. استكشف النسخة الإنجليزية من مركز Balcony Solar في هذه الأثناء.',
    bodyHub: 'سيتوفر مركز Balcony Solar بهذه اللغة قريباً. استكشف النسخة الإنجليزية أدناه.',
    back: '← عرض النسخة الإنجليزية',
  },
  ko: {
    badge: '출시 예정',
    bodyArticle: '이 Balcony Solar 가이드를 준비 중입니다. 그동안 영어 버전 Balcony Solar 허브를 탐색하십시오.',
    bodyHub: 'Balcony Solar 허브가 곧 이 언어로 제공될 예정입니다. 아래에서 영어 버전을 확인하십시오.',
    back: '← 영어 버전 보기',
  },
}

// ─── ARTICLE PAGE ───────────────────────────────────────────────────────────

export function getArticleStaticParams() {
  return Object.keys(BALCONY_SOLAR_SLUG_TO_KEY).map((slug) => ({ slug }))
}

export async function buildArticleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const key = BALCONY_SOLAR_SLUG_TO_KEY[slug]
  if (!key) return notFound()

  const articleData = balconySolarContent[key]
  const article = articleData?.[lang] ?? articleData?.['en']

  const fallbackTitle = slugToTitle(slug)
  const baseTitle = (article as any)?.seoTitle ?? article?.title ?? fallbackTitle
  const desc =
    (article as any)?.metaDescription ??
    article?.intro ??
    'A guide in the Balcony Solar cluster from PromptQuorum.'

  const isPublished = isBalconySolarArticlePublished(slug, lang)

  return {
    title: truncateTitle(baseTitle.length <= 45 ? `${baseTitle} | PromptQuorum` : baseTitle),
    description: desc,
    alternates: balconySolarAlternates(lang, slug),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title: article?.title ?? fallbackTitle,
      description: desc,
      url: `${BASE}${balconySolarArticlePath(lang, slug)}`,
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
  const key = BALCONY_SOLAR_SLUG_TO_KEY[slug]
  if (!key) notFound()

  const articleData = balconySolarContent[key]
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
  const canonicalUrl = `${BASE}${balconySolarArticlePath(lang, slug)}`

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
      name: 'Balcony Solar Guide',
      url: `${BASE}${balconySolarHubPath(lang)}`,
    },
  }
  const articleSchema = normalizeAuthor(articleSchemaBase)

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
      { '@type': 'ListItem', position: 2, name: HUB_LABEL, item: `${BASE}${balconySolarHubPath(lang)}` },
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
            acceptedAnswer: { '@type': 'Answer', text: stripInlineMarkdown(f.a) },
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
            '@type': 'Thing',
            name: (row['Device'] ?? row['Tool'] ?? '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim(),
            ...(urlMatch && { url: urlMatch[1] }),
            description: row['Description'] ?? '',
          },
        }
      }),
    }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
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
      <TopLinksProvider items={getTopLinks('balcony-solar', slug, lang)}><BalconySolarPostClient slug={slug} lang={lang} {...narrowArticleData(articleData, lang)} /></TopLinksProvider>
    </>
  )
}

// ─── HUB PAGE ──────────────────────────────────────────────────────────────

const HUB_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Plug-In Solar (Balcony Solar): Kits, Rules, No-Cloud (2026)',
    description: 'Plug-in solar (balcony solar): kits and batteries, legality by US state and country, installation, registration and running it without the cloud.',
  },
  de: {
    title: 'Balkonkraftwerk 2026: Regeln, Sets und Betrieb ohne Cloud',
    description: 'Balkonkraftwerk in Deutschland: 800 W Wechselrichter, Eintrag im Marktstammdatenregister, Schuko nach DIN VDE V 0126-95, Sets und Betrieb ohne Cloud.',
  },
  fr: {
    title: 'Panneau solaire de balcon : acheter un kit et le déclarer',
    description: 'Acheter un panneau solaire de balcon en ligne : prix des kits, déclaration à Enedis (CACSI), question de la prise NF C 15-100 et suivi local sans cloud.',
  },
  es: {
    title: 'Kits solares de balcón 2026: normas, precios, uso sin nube',
    description: 'Kits solares de balcón: qué dice la normativa en España (RD 244/2019) y en México, seguridad eléctrica, precios y monitorización local sin la nube.',
  },
  pt: {
    title: 'Energia solar de varanda 2026: kits, regras, uso sem nuvem',
    description: 'Kit solar de varanda: o que vale no Brasil (Lei 14.300 e ANEEL), regime de Portugal até 800 W, segurança elétrica e monitoramento local sem nuvem.',
  },
  ja: {
    title: 'ベランダ太陽光：日本の現状・キット・クラウド不要の監視',
    description: 'ベランダ太陽光（プラグイン式）の日本での扱いを解説。東京都の調査ではコンセント接続は認められておらず、電力会社と電気工事士への相談が前提です。海外のルールやHome Assistantでの監視も。',
  },
  zh: {
    title: '阳台光伏：套件、各国法规与无云端监控（2026）',
    description: '阳台光伏（即插即用光伏）指南：中国团体标准T/GEA 001-2026与并网要求、各国规定、套件选择，以及用Home Assistant在本地监控、不依赖厂商云端。',
  },
  ko: {
    title: '베란다 태양광: 보조금, 규정, 키트, 클라우드 없는 모니터링',
    description: '베란다 태양광(미니 태양광) 가이드: 정부·지자체 보조금, 아파트 관리주체 동의, 해외 규정, 키트 선택, Home Assistant로 클라우드 없이 모니터링하는 방법.',
  },
  ar: {
    title: 'الطاقة الشمسية للشرفة: قواعد الخليج والأطقم دون سحابة',
    description: 'دليل الطاقة الشمسية للشرفة: لا قاعدة خاصة بالأجهزة القابلة للتوصيل في الإمارات أو السعودية، فاطلب موافقة شركة الكهرباء أولاً. الأطقم والسلامة.',
  },
}

export async function buildHubMetadata(lang: Lang): Promise<Metadata> {
  const meta = HUB_META[lang] ?? HUB_META.en
  const title = meta.title
  const desc = meta.description

  const isPublished = isBalconySolarHubPublished(lang)

  return {
    title: truncateTitle(title),
    description: desc,
    alternates: balconySolarAlternates(lang),
    robots: isPublished
      ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 }
      : { index: false, follow: true },
    openGraph: {
      title,
      description: desc,
      url: `${BASE}${balconySolarHubPath(lang)}`,
      type: 'website',
      siteName: 'PromptQuorum',
      ...ogLocale(lang),
      images: [{ url: `${BASE}/images/balcony-solar-hub-overview-hero-${lang}.webp`, width: 1200, height: 675, alt: title }],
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

// Per-category visual + copy. Mirrors HUB_THEMES in smart-home/page-helpers.tsx:
// colored badge → question H2 → 2-col card grid. Colors match THEME_COLORS in
// BalconySolarPostClient.tsx so article badges match the hub category badge.
const HUB_THEMES: Array<{ id: string; badge: string; description: string; colorBadge: string; colorDot: string; slugs: string[] }> =
  BALCONY_SOLAR_CATEGORIES.map((cat) => {
    const palette: Record<string, { colorBadge: string; colorDot: string }> = {
      'hub-money':      { colorBadge: 'bg-slate-50 text-slate-700 border-slate-200',     colorDot: 'bg-slate-400' },
      'decision-howto': { colorBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200', colorDot: 'bg-emerald-400' },
      'legislation':    { colorBadge: 'bg-violet-50 text-violet-700 border-violet-200',   colorDot: 'bg-violet-400' },
      'long-tail':      { colorBadge: 'bg-amber-50 text-amber-700 border-amber-200',     colorDot: 'bg-amber-400' },
      'trends-2027':    { colorBadge: 'bg-sky-50 text-sky-700 border-sky-200',           colorDot: 'bg-sky-400' },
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
    title: 'Plug-In Solar (Balcony Solar): Kits, Rules, and No-Cloud Setups',
    intro: 'Plug-in solar (balcony solar, Balkonkraftwerk) generates your own power from a railing, wall or garden panel without roof work. These 33 guides cover kits, batteries, micro-inverters, the rules in each country, registration and monitoring through Home Assistant instead of a vendor cloud.',
    intro2: 'Most balcony solar brands push you toward their own app and cloud dashboard — Hoymiles, Deye, APsystems, EcoFlow, Anker, and Zendure typically route your production data through a vendor server by default. A local setup reads that same data directly from the inverter or battery and keeps it on hardware you own, so monitoring keeps working even if the manufacturer\'s app disappears.',
    benefits: [
      { label: 'No Roof Work', detail: 'Mount it on a railing, a wall or in the garden with **no roof work**. Rules on plugging into an outlet differ: Germany allows a standard plug within limits, Japan does not, so check your country first.' },
      { label: 'Payback Depends on Your Rates', detail: 'A basic 600–800W kit typically costs a few hundred dollars or euros; how fast it pays back depends on local electricity prices and how much of the output you use yourself.' },
      { label: 'No Vendor Cloud', detail: 'Home Assistant reads most major inverters and batteries directly over Modbus, MQTT, or a local API — production data stays on your own network.' },
      { label: 'Increasingly Legal', detail: 'Germany (registration only, up to 800 W), Portugal (no registration up to 800 W without grid export) and France (a declaration to Enedis) have clear routes; at least 10 US states have signed dedicated laws since 2025.' },
    ],
  },
  de: {
    title: 'Balkonkraftwerke: Sets, Regeln und Setups ohne Cloud',
    intro: 'Ein Balkonkraftwerk erzeugt eigenen Strom am Balkongeländer, an der Wand oder im Garten, ohne Dacharbeiten; in Deutschland genügt bis 800 W ein Eintrag im Marktstammdatenregister. Diese 33 Anleitungen behandeln Sets, Speicher, Mikrowechselrichter, die Regeln je Land und den Betrieb mit Home Assistant ohne Hersteller-Cloud.',
    intro2: 'Die meisten Hersteller von Balkonkraftwerken drängen zur eigenen App und Cloud-Anbindung — Hoymiles, Deye, APsystems, EcoFlow, Anker und Zendure leiten Erzeugungsdaten standardmäßig über einen Hersteller-Server. **Ein lokales Setup liest dieselben Daten direkt vom Wechselrichter oder Speicher aus und behält sie auf eigener Hardware** — die Überwachung funktioniert also auch dann noch, **wenn die Hersteller-App verschwindet**.',
    benefits: [
      { label: 'Keine Dacharbeiten', detail: 'Ein Balkonkraftwerk kommt an Geländer, Wand oder in den Garten, **ohne Dacharbeiten**. In Deutschland genügt ein Eintrag im **Marktstammdatenregister**; ältere Leitungen sollten Sie trotzdem von einer Elektrofachkraft prüfen lassen.' },
      { label: 'Amortisation hängt vom Strompreis ab', detail: 'Komplette Sets mit zwei 500-W-Modulen kosten laut [PC-WELT](https://www.pcwelt.de/article/2812349/balkonkraftwerk-mit-oder-ohne-speicher-realistische-analyse.html) ohne Halterung **etwa 450–600 €**, Aktionsangebote ab rund 290 €. Wie schnell sich das rechnet, hängt von Ihrem Strompreis und Eigenverbrauch ab.' },
      { label: 'Keine Hersteller-Cloud', detail: 'Home Assistant liest die meisten gängigen Wechselrichter und Speicher direkt über Modbus, MQTT oder eine lokale API aus — **die Erzeugungsdaten bleiben im eigenen Netzwerk**.' },
      { label: 'Klar geregelt in Deutschland', detail: '**Deutschland**: bis 800 W Wechselrichterleistung mit einem Eintrag im Marktstammdatenregister (§ 8 EEG, seit dem Solarpaket I). Portugal und Frankreich haben ebenfalls einfache Wege; in den USA haben **mindestens 10 Bundesstaaten** eigene Gesetze unterzeichnet.' },
    ],
  },
  fr: {
    title: 'Panneau solaire de balcon : kits, règles et suivi sans cloud',
    intro: 'Un panneau solaire de balcon produit votre électricité depuis une rambarde, un mur ou un jardin, sans travaux de toiture, et se déclare à Enedis. Ces 33 guides couvrent l\'achat d\'un kit, les batteries, les règles par pays et le suivi avec Home Assistant sans cloud du fabricant.',
    intro2: 'La plupart des marques de solaire de balcon poussent vers leur propre application et tableau de bord cloud — Hoymiles, Deye, APsystems, EcoFlow, Anker et Zendure font par défaut transiter les données de production par un serveur du fabricant. Une installation locale lit ces mêmes données directement depuis l\'onduleur ou la batterie et les garde sur du matériel que vous possédez, afin que le suivi continue de fonctionner même si l\'application du fabricant disparaît.',
    benefits: [
      { label: 'Sans travaux de toiture', detail: 'Un kit se pose sur une rambarde, un mur ou au jardin, **sans travaux de toiture**. En France, il faut le déclarer à Enedis, et la NF C 15-100 révisée pose la question du branchement sur une prise classique : demandez l\'avis d\'un électricien.' },
      { label: 'Une rentabilité à calculer', detail: 'Selon [Selectra](https://selectra.info/energie/solaire/balcon), un kit de 400 W coûte environ **300 à 400 €** et un kit de 800 W environ **600 à 800 €** (prix relevés en ligne au 26 novembre 2025). La durée d\'amortissement dépend du prix de l\'électricité et de votre autoconsommation.' },
      { label: 'Sans cloud propriétaire', detail: 'Home Assistant lit directement la plupart des onduleurs et batteries via Modbus, MQTT ou une API locale — les données de production restent sur votre propre réseau.' },
      { label: 'Un cadre qui se précise', detail: '**En France**, un kit doit être déclaré à Enedis par la convention d\'autoconsommation sans injection (CACSI), même s\'il n\'injecte rien. L\'Allemagne et le Portugal ont des régimes simplifiés ; aux États-Unis, **au moins 10 États** ont adopté une loi dédiée.' },
    ],
  },
  ja: {
    title: 'ベランダ太陽光：キット、ルール、クラウド不要のセットアップ',
    intro: 'ベランダ太陽光（プラグイン式、Balkonkraftwerk）は、手すりや壁、庭のパネルで自家発電する仕組みです。この33本のガイドで、キット・蓄電池・マイクロインバーター、日本と各国のルール、Home Assistantによるクラウド不要の監視を解説します。',
    intro2: 'バルコニーソーラーの多くのブランドは自社アプリとクラウドダッシュボードへの依存を前提としています——Hoymiles、Deye、APsystems、EcoFlow、Anker、Zendureの多くの製品は、発電データをメーカーのサーバー経由で送る仕様がデフォルトです。ローカル構成なら同じデータをインバーターやバッテリーから直接読み取り、自分が所有するハードウェア上に保持できるため、メーカーのアプリが提供終了になってもモニタリングは動き続けます。',
    benefits: [
      { label: '日本では事前相談が必要', detail: '欧州の多くの国ではコンセントにつなぐだけで使えますが、東京都の調査によれば、日本ではコンセントへの単純な差し込みは認められていません。家庭の配線につなぐ前に、電力会社と電気工事士に相談してください。' },
      { label: '回収期間は国によって違う', detail: '[Selectra Japan](https://selectra.jp/energy/news/plugin-solar-overseas-boom-saving)は日本の家庭用電気料金を約31円/kWhとし、800Wキットの節約額を年間約12,000円、回収には7年以上と試算しています。電気料金が高い欧州より回収は長くなります。' },
      { label: 'ベンダークラウド不要', detail: 'Home Assistantは主要なインバーターやバッテリーの多くをModbus・MQTT・ローカルAPI経由で直接読み取れるため、発電データは自分のネットワーク内に留まります。' },
      { label: '国ごとにルールが違う', detail: '**日本**には専用の法律がありません。ドイツは800Wまで登録のみ、ポルトガルは800Wまで系統へ送電しなければ登録不要、米国では少なくとも10州が専用法を制定しています。' },
    ],
  },
  zh: {
    title: '阳台光伏：套件、法规与无云端方案',
    intro: '阳台光伏（即插即用光伏，Balkonkraftwerk）可在栏杆、墙面或庭院中自行发电，无需屋顶施工。这33篇指南介绍套件、电池与微型逆变器、各地规定，以及如何用Home Assistant在本地监控、不依赖厂商云端。',
    intro2: '大多数阳台光伏品牌都会引导用户使用自家App和云端仪表盘——Hoymiles、Deye、APsystems、EcoFlow、Anker和Zendure通常默认把发电数据经由厂商服务器传输。本地化方案则直接从逆变器或电池读取相同数据，并保存在您自己拥有的硬件上，即使厂商App下线，监控仍能持续运行。',
    benefits: [
      { label: '无需屋顶施工', detail: '在欧洲多个国家，即插即用套件无需屋顶施工，通常也无需电工。我们未找到中国针对阳台光伏的国家专项规定，接入家庭线路或电网前请先咨询当地电网企业和电工。' },
      { label: '回本取决于电价', detail: '一套基础的600–800W套件通常只需几百美元；回本时间取决于当地电价和自用比例。' },
      { label: '无厂商云端', detail: 'Home Assistant可通过Modbus、MQTT或本地API直接读取大多数主流逆变器和电池——发电数据留在您自己的网络内。' },
      { label: '各国规定不同', detail: '**中国**：2026年5月21日发布了首个阳台光伏团体标准T/GEA 001-2026，属于团体标准，并非国家法规。德国800W以内只需登记，葡萄牙800W以内且不向电网送电可免登记，美国至少有10个州已签署专门法律。' },
    ],
  },
  es: {
    title: 'Kits solares de balcón: normas y montajes sin nube',
    intro: 'Un kit solar de balcón genera tu propia electricidad desde una barandilla, una pared o el jardín, sin obras en el tejado. Estas 33 guías cubren kits, baterías y microinversores, la normativa en España y otros países, y la monitorización con Home Assistant sin la nube del fabricante.',
    intro2: 'La mayoría de las marcas de energía solar de balcón te empujan hacia su propia app y panel en la nube — Hoymiles, Deye, APsystems, EcoFlow, Anker y Zendure enrutan por defecto tus datos de producción a través de un servidor del fabricante. Una configuración local lee esos mismos datos directamente desde el inversor o la batería y los mantiene en hardware que tú controlas, de modo que la monitorización sigue funcionando incluso si la app del fabricante desaparece.',
    benefits: [
      { label: 'Sin obras en el tejado', detail: 'Se monta en una barandilla, una pared o el jardín, **sin obras en el tejado**. En España la situación de los kits pequeños no está resuelta: consulta a un instalador eléctrico autorizado antes de conectarlo.' },
      { label: 'Amortización según tu tarifa', detail: 'Un kit básico de 600–800 W suele costar unos pocos cientos de euros; la amortización depende del precio de la electricidad y de cuánto autoconsumas. Los precios en tu país pueden variar según impuestos locales.' },
      { label: 'Sin nube del fabricante', detail: 'Home Assistant lee la mayoría de inversores y baterías principales directamente vía Modbus, MQTT o una API local — los datos de producción se quedan en tu propia red.' },
      { label: 'Normas en evolución', detail: '**En España** el autoconsumo se rige por el RD 244/2019, pero las fuentes se contradicen sobre si existe una vía simplificada para kits de balcón. Alemania y Portugal tienen regímenes simplificados, y al menos 10 estados de EE. UU. han aprobado leyes propias.' },
    ],
  },
  pt: {
    title: 'Energia solar de varanda: kits, regras e configurações sem nuvem',
    intro: 'Um kit solar de varanda gera sua própria energia na grade, na parede ou no jardim, sem obra no telhado. Estes 33 guias cobrem kits, baterias e microinversores, as regras no Brasil e em outros países e o monitoramento com o Home Assistant sem a nuvem do fabricante.',
    intro2: 'A maioria das marcas de energia solar de varanda empurra você para o próprio aplicativo e painel na nuvem — Hoymiles, Deye, APsystems, EcoFlow, Anker e Zendure roteiam por padrão seus dados de produção por um servidor do fabricante. Uma configuração local lê esses mesmos dados diretamente do inversor ou da bateria e os mantém em hardware que você controla, para que o monitoramento continue funcionando mesmo se o aplicativo do fabricante deixar de existir.',
    benefits: [
      { label: 'Sem obra no telhado', detail: 'Vai na grade, na parede ou no jardim, **sem obra no telhado**. No Brasil não há regra específica para kits de tomada: fale com a distribuidora e com um eletricista antes de ligar.' },
      { label: 'Retorno conforme a tarifa', detail: 'Um kit básico de 600–800 W custa algumas centenas de dólares no exterior; o retorno depende da tarifa de energia e do autoconsumo. Os preços no Brasil podem variar bastante devido a impostos de importação.' },
      { label: 'Sem nuvem do fabricante', detail: 'O Home Assistant lê a maioria dos principais inversores e baterias diretamente via Modbus, MQTT ou uma API local — os dados de produção ficam na sua própria rede.' },
      { label: 'Regras em evolução', detail: '**No Brasil**, a Lei 14.300/2022 e as regras da ANEEL tratam da micro e minigeração distribuída, mas não há regra específica para kits de tomada. **Portugal** dispensa registro para sistemas de até 800 W sem injeção na rede; nos EUA, pelo menos 10 estados têm leis próprias.' },
    ],
  },
  ar: {
    title: 'الطاقة الشمسية للشرفة: الأطقم والقواعد والإعدادات بلا سحابة',
    intro: 'يولّد طقم الطاقة الشمسية للشرفة (Balkonkraftwerk) الكهرباء من درابزين أو جدار أو حديقة دون أعمال في السطح. تغطي هذه الأدلة الـ33 الأطقم والبطاريات والمحولات الدقيقة، والقواعد في كل بلد، والمراقبة عبر Home Assistant بدلاً من سحابة الشركة المصنعة.',
    intro2: 'تدفعك معظم علامات الطاقة الشمسية للشرفة نحو تطبيقها ولوحة التحكم السحابية الخاصة بها — فشركات Hoymiles وDeye وAPsystems وEcoFlow وAnker وZendure تُوجّه عادةً بيانات الإنتاج افتراضيًا عبر خادم الشركة المصنعة. أما الإعداد المحلي فيقرأ نفس البيانات مباشرة من العاكس أو البطارية ويحتفظ بها على أجهزة تملكها أنت، بحيث تستمر المراقبة في العمل حتى لو اختفى تطبيق الشركة المصنعة.',
    benefits: [
      { label: 'دون أعمال في السطح', detail: 'يُركّب الطقم على درابزين أو جدار أو في الحديقة **دون أعمال في السطح**. لا توجد في الإمارات أو السعودية قاعدة خاصة بالأجهزة القابلة للتوصيل، لذا احصل على موافقة شركة الكهرباء قبل ربط أي نظام بالشبكة.' },
      { label: 'العائد حسب سعر الكهرباء', detail: 'يكلف الطقم الأساسي بقدرة 600–800 واط عادةً بضع مئات من الدولارات، وتعتمد مدة استرداد التكلفة على أسعار الكهرباء المحلية ونسبة الاستهلاك الذاتي.' },
      { label: 'دون سحابة الشركة المصنعة', detail: 'يقرأ Home Assistant معظم العواكس والبطاريات الرئيسية مباشرة عبر Modbus أو MQTT أو واجهة برمجية محلية — تبقى بيانات الإنتاج داخل شبكتك الخاصة.' },
      { label: 'قواعد تختلف حسب البلد', detail: '**في الإمارات** يلزم الحصول على موافقة شركة الكهرباء قبل ربط أي نظام بالشبكة، **وفي السعودية** تبدأ لائحة الاستهلاك الذاتي من 1 كيلوواط فلا تتناول الأجهزة الأصغر. لدى ألمانيا والبرتغال أنظمة مبسطة، ووقّعت 10 ولايات أمريكية على الأقل قوانين خاصة.' },
    ],
  },
  ko: {
    title: '베란다 태양광: 키트, 규정, 클라우드 없는 구성',
    intro: '베란다 태양광(플러그인 태양광, Balkonkraftwerk)은 난간, 벽, 정원에 단 패널로 직접 전기를 만들며 지붕 공사가 필요 없습니다. 이 33개 가이드는 키트, 배터리, 마이크로인버터, 한국과 각국의 규정, Home Assistant로 클라우드 없이 모니터링하는 방법을 다룹니다.',
    intro2: '대부분의 발코니 태양광 브랜드는 자사 앱과 클라우드 대시보드 사용을 유도합니다 — Hoymiles, Deye, APsystems, EcoFlow, Anker, Zendure는 대체로 기본적으로 발전 데이터를 제조사 서버를 통해 전송합니다. 로컬 구성은 동일한 데이터를 인버터나 배터리에서 직접 읽어 사용자가 소유한 하드웨어에 보관하므로, 제조사 앱이 사라지더라도 모니터링은 계속 작동합니다.',
    benefits: [
      { label: '지붕 공사 불필요', detail: '난간이나 벽, 정원에 달면 되고 **지붕 공사가 필요 없습니다**. 아파트에서는 난간이나 외벽에 돌출되는 설치 전에 관리주체의 동의를 받아야 합니다.' },
      { label: '보조금으로 부담 감소', detail: '전주시의 2026년 사업 보도에 따르면 500W급 설치비는 100만 원이며, 국비·지방비 80% 지원을 받으면 자부담은 20만 원입니다([더팩트](https://news.tf.co.kr/read/ogmeta/2369755.htm)). 회수 기간은 전기 요금과 자가소비 비율에 따라 달라집니다.' },
      { label: '제조사 클라우드 불필요', detail: 'Home Assistant는 Modbus, MQTT 또는 로컬 API를 통해 대부분의 주요 인버터와 배터리를 직접 읽을 수 있어 발전 데이터가 자체 네트워크 안에 머무릅니다.' },
      { label: '정부가 보급을 추진', detail: '**한국**은 베란다 태양광 보급을 추진합니다. 2026년 5월 19일 재생에너지 기본계획은 2035년까지 공동주택 200만 가구를 목표로 합니다. 독일은 800W까지 등록만으로 가능하고, 미국은 최소 10개 주가 전용 법률에 서명했습니다.' },
    ],
  },
}

const CATEGORY_COPY: Partial<Record<Lang, Record<string, { badge: string; description: string }>>> = {
  en: {
    'hub-money':      { badge: 'Start Here',        description: 'The basics and the main buying guides: what balcony solar is, the best kits, batteries, and micro-inverters, and running it all without the cloud.' },
    'decision-howto': { badge: 'Decision & How-To',              description: 'Practical guides: balcony vs rooftop, installation, registration, sizing and payback, and mounting.' },
    'legislation':    { badge: 'Rules by Country',                description: 'Per-country legal status: the global tracker plus dedicated pages for the US, Germany, Spain/LatAm, Portugal/Brazil, and the Gulf/MENA region.' },
    'long-tail':      { badge: 'Buying Help & Troubleshooting', description: 'Brand comparisons, whether you need a battery, whether the payback adds up, and fixes when your system stops producing.' },
    'trends-2027':    { badge: '2027 Trends', description: 'What changes in 2027: EU battery/wattage standards, B2B housing-association adoption, the end of net metering in the Netherlands, and country-by-country status reports for Japan, China, Brazil, Greece, and the Gulf/MENA gap.' },
  },
  de: {
    'hub-money':      { badge: 'Hier starten',          description: 'Die Grundlagen und die wichtigsten Kaufberatungen: was ein Balkonkraftwerk ist, die besten Sets, Speicher und Mikrowechselrichter, und **der Betrieb ohne Cloud**.' },
    'decision-howto': { badge: 'Entscheidung & Anleitung',        description: 'Praxis-Ratgeber: Balkon vs. Dach, Installation, Anmeldung, Dimensionierung und Amortisation, Montage.' },
    'legislation':    { badge: 'Rechtslage nach Land',             description: 'Rechtlicher Status je Land: der globale Tracker sowie eigene Seiten für **die USA, Deutschland, Spanien/LatAm, Portugal/Brasilien und die Golfregion/MENA**.' },
    'long-tail':      { badge: 'Kaufberatung & Fehlerbehebung',   description: 'Markenvergleiche, ob Sie einen Speicher benötigen, ob sich die Amortisation lohnt, und **Lösungen, wenn die Anlage nichts mehr liefert**.' },
    'trends-2027':    { badge: 'Trends 2027', description: 'Was sich 2027 ändert: EU-Speicher-/Leistungsstandards, B2B-Adoption durch Wohnungsgenossenschaften, **das Ende des Net-Metering in den Niederlanden** sowie länderspezifische Statusberichte für Japan, China, Brasilien, Griechenland und die Golfregion/MENA-Lücke.' },
  },
  fr: {
    'hub-money':      { badge: 'Commencer ici', description: 'Les bases et les principaux guides d\'achat : qu\'est-ce que le solaire de balcon, les meilleurs kits, batteries et micro-onduleurs, et le pilotage sans cloud.' },
    'decision-howto': { badge: 'Décision et guides pratiques',       description: 'Guides pratiques : balcon vs toiture, installation, enregistrement, dimensionnement et rentabilité, fixation.' },
    'legislation':    { badge: 'Réglementation par pays',            description: 'Statut légal par pays : le tracker mondial ainsi que des pages dédiées aux États-Unis, à l\'Allemagne, à l\'Espagne/LatAm, au Portugal/Brésil et au Golfe/MENA.' },
    'long-tail':      { badge: 'Aide à l\'achat et dépannage',        description: 'Comparatifs de marques, faut-il une batterie, la rentabilité en vaut-elle la peine, et que faire si le système ne produit plus.' },
    'trends-2027':    { badge: 'Tendances 2027', description: 'Ce qui change en 2027 : normes UE batterie/puissance, adoption B2B par les copropriétés/bailleurs, la fin du net metering aux Pays-Bas, et des rapports de statut pays par pays pour le Japon, la Chine, le Brésil, la Grèce et le vide du Golfe/MENA.' },
  },
  ja: {
    'hub-money':      { badge: 'まずはここから',              description: '基本と主要な購入ガイド：バルコニーソーラーとは何か、最良のキット・バッテリー・マイクロインバーター、そしてクラウドなしでの運用。' },
    'decision-howto': { badge: '意思決定とハウツー',                   description: '実践ガイド：バルコニーvs屋根、設置、登録、サイジングと投資回収、取り付け。' },
    'legislation':    { badge: '国別法規制',                          description: '国ごとの法的状況：グローバルトラッカーに加え、米国、ドイツ、スペイン/ラテンアメリカ、ポルトガル/ブラジル、湾岸/MENA地域の専用ページ。' },
    'long-tail':      { badge: '購入ガイドとトラブルシューティング',        description: 'ブランド比較、バッテリーは必要か、投資回収は見合うか、発電が止まったときの対処法。' },
    'trends-2027':    { badge: '2027年のトレンド', description: '2027年に変わること：EUのバッテリー・出力標準、住宅組合によるB2B導入、オランダでのネットメータリング終了、そして日本・中国・ブラジル・ギリシャおよび湾岸/MENAのギャップに関する国別ステータスレポート。' },
  },
  zh: {
    'hub-money':      { badge: '从这里开始',                    description: '基础知识与主要选购指南：什么是阳台光伏、最佳套件/电池/微型逆变器，以及如何在无云端条件下运行。' },
    'decision-howto': { badge: '决策与操作指南',                       description: '实用指南：阳台vs屋顶、安装、注册、选型与回本周期、安装方式。' },
    'legislation':    { badge: '各国法规',                       description: '各国法律状态：全球追踪页，以及美国、德国、西班牙/拉美、葡萄牙/巴西、海湾/中东北非地区的专属页面。' },
    'long-tail':      { badge: '选购建议与故障排查',                       description: '品牌对比、是否需要电池、回本是否划算，以及系统不发电时的排查方法。' },
    'trends-2027':    { badge: '2027年趋势', description: '2027年将发生的变化：欧盟电池/功率标准、住房协会的B2B采纳、荷兰净计量制度的终结，以及日本、中国、巴西、希腊和海湾/中东北非空白市场的国别状态报告。' },
  },
  es: {
    'hub-money':      { badge: 'Empieza aquí', description: 'Los fundamentos y las principales guías de compra: qué es el solar de balcón, los mejores kits, baterías y microinversores, y su funcionamiento sin nube.' },
    'decision-howto': { badge: 'Decisión y guías prácticas',           description: 'Guías prácticas: balcón vs tejado, instalación, registro, dimensionamiento y amortización, montaje.' },
    'legislation':    { badge: 'Legislación por país',                 description: 'Estado legal por país: el rastreador global además de páginas dedicadas a EE. UU., Alemania, España/LatAm, Portugal/Brasil y el Golfo/MENA.' },
    'long-tail':      { badge: 'Guía de compra y solución de problemas',   description: 'Comparativas de marcas, si necesitas batería, si compensa la inversión, y qué hacer cuando el sistema deja de producir.' },
    'trends-2027':    { badge: 'Tendencias 2027', description: 'Lo que cambia en 2027: estándares de batería/potencia en la UE, adopción B2B por asociaciones de vivienda, el fin del net metering en los Países Bajos, e informes de estado por país para Japón, China, Brasil, Grecia y el vacío del Golfo/MENA.' },
  },
  pt: {
    'hub-money':      { badge: 'Comece aqui', description: 'Os fundamentos e os principais guias de compra: o que é o solar de varanda, os melhores kits, baterias e microinversores, e o funcionamento sem nuvem.' },
    'decision-howto': { badge: 'Decisão e guias práticos',            description: 'Guias práticos: varanda vs telhado, instalação, registro, dimensionamento e retorno, montagem.' },
    'legislation':    { badge: 'Legislação por país',                  description: 'Estado legal por país: o rastreador global além de páginas dedicadas aos EUA, Alemanha, Espanha/LatAm, Portugal/Brasil e Golfo/MENA.' },
    'long-tail':      { badge: 'Guia de compra e solução de problemas',      description: 'Comparações de marcas, se você precisa de bateria, se o retorno compensa, e o que fazer quando o sistema deixa de produzir.' },
    'trends-2027':    { badge: 'Tendências 2027', description: 'O que muda em 2027: padrões de bateria/potência da UE, adoção B2B por associações habitacionais, o fim do net metering na Holanda, e relatórios de status por país para Japão, China, Brasil, Grécia e a lacuna do Golfo/MENA.' },
  },
  ar: {
    'hub-money':      { badge: 'ابدأ من هنا',       description: 'الأساسيات وأهم أدلة الشراء: ما هي الطاقة الشمسية للشرفة، وأفضل الأطقم والبطاريات والمحولات الدقيقة، وتشغيلها دون سحابة.' },
    'decision-howto': { badge: 'القرار والإرشادات العملية',            description: 'أدلة عملية: الشرفة مقابل السطح، التركيب، التسجيل، تحديد الحجم والعائد، التثبيت.' },
    'legislation':    { badge: 'الوضع القانوني حسب الدولة',            description: 'الوضع القانوني حسب الدولة: المتتبع العالمي بالإضافة إلى صفحات مخصصة للولايات المتحدة وألمانيا وإسبانيا/أمريكا اللاتينية والبرتغال/البرازيل والخليج/منطقة الشرق الأوسط وشمال أفريقيا.' },
    'long-tail':      { badge: 'دليل الشراء واستكشاف الأخطاء',            description: 'مقارنات العلامات التجارية، وهل تحتاج إلى بطارية، وهل يستحق العائد، وحلول عندما يتوقف النظام عن الإنتاج.' },
    'trends-2027':    { badge: 'اتجاهات 2027', description: 'ما سيتغير في 2027: معايير البطارية/الطاقة في الاتحاد الأوروبي، تبني B2B من قبل جمعيات الإسكان، نهاية نظام صافي القياس في هولندا، وتقارير الحالة حسب الدولة لليابان والصين والبرازيل واليونان وفجوة الخليج/الشرق الأوسط وشمال أفريقيا.' },
  },
  ko: {
    'hub-money':      { badge: '여기서 시작하기', description: '기본 사항과 주요 구매 가이드: 발코니 태양광이란 무엇인지, 최고의 키트·배터리·마이크로인버터, 그리고 클라우드 없이 운영하는 방법.' },
    'decision-howto': { badge: '결정 및 방법 가이드', description: '실용 가이드: 발코니 vs 지붕, 설치, 등록, 사이징과 투자 회수, 마운팅.' },
    'legislation':    { badge: '국가별 법규', description: '국가별 법적 상태: 글로벌 트래커와 미국·독일·스페인/라틴아메리카·포르투갈/브라질·걸프/MENA 지역 전용 페이지.' },
    'long-tail':      { badge: '구매 가이드 및 문제 해결', description: '브랜드 비교, 배터리가 필요한지, 투자 회수가 타당한지, 시스템이 발전을 멈췄을 때의 해결 방법.' },
    'trends-2027':    { badge: '2027년 트렌드', description: '2027년에 바뀌는 것: EU 배터리/출력 표준, 주택 조합의 B2B 도입, 네덜란드의 넷미터링 종료, 그리고 일본·중국·브라질·그리스 및 걸프/MENA 공백에 대한 국가별 현황 보고서.' },
  },
}

interface HubFaqEntry { q: string; a: string; bullets?: string[] }

const HUB_FAQ: Partial<Record<Lang, HubFaqEntry[]>> = {
  en: [
    { q: 'Is plug-in solar the same as balcony solar?', a: 'Mostly yes. Plug-in solar is the broader term, common in US news coverage and in the UK: a small solar system that connects to your home wiring through a plug or dedicated connector. Balcony solar and Balkonkraftwerk name the same kind of system, which can also sit on a wall, patio or in a garden.' },
    { q: 'What is balcony solar (Balkonkraftwerk)?', a: 'A plug-in solar system — usually one or two panels feeding a small micro-inverter — that connects directly to a household outlet or dedicated connector, generating power for self-consumption without a rooftop installation or an electrician in most markets.' },
    { q: 'Do I need a permit to install balcony solar?', a: 'It depends on the country. Germany needs only a Marktstammdatenregister entry for up to 800 W of inverter output; France requires a declaration to the grid operator Enedis; Portugal exempts systems up to 800 W that feed nothing into the grid; at least 10 US states have signed plug-in solar laws. Japan has no plug-in rule, and a Tokyo government survey says plugging into a household outlet is not permitted. Rules change often, so check with your grid operator. This is general information, not legal advice.' },
    { q: 'How much does a balcony solar kit cost, and what\'s the payback time?', a: 'Typical kits run from a few hundred to around a thousand dollars or euros depending on panel count, inverter brand and whether a battery is included. Published German guides put payback at roughly 3–9 years, depending on local electricity prices, location and how much of the output you self-consume.' },
    { q: 'Can I monitor my balcony solar system without the manufacturer\'s cloud app?', a: 'Yes, for most major brands — Hoymiles, Deye, APsystems, EcoFlow, Anker, and Zendure inverters and batteries can be read locally via Modbus, MQTT, or a local API and pulled into Home Assistant, keeping your production data off the vendor\'s servers.' },
    { q: 'Is balcony solar legal where I live?', a: 'Check the country-by-country guide in this cluster. In short: simplified routes in Germany and Portugal, a declaration duty in France, an unresolved situation in Spain, state-by-state rules in the US, and no dedicated plug-in rule in Japan, Brazil, the UAE or Saudi Arabia, where you should ask your utility before connecting anything. This is general information, not legal advice.' },
    { q: 'Is it safe to plug a balcony solar kit into a normal outlet?', a: 'Only if your country\'s rules and your wiring allow it. In Germany, DIN VDE V 0126-95 (in force since 1 December 2025) allows a standard Schuko plug for up to 960 Wp of modules; the French government says the revised NF C 15-100 bans connecting a generator to a standard socket; Japan does not allow outlet connection. Use one dedicated outlet, never a power strip or extension reel, and have an electrician check older wiring. This is general information, not legal or electrical advice.' },
  ],
  de: [
    { q: 'Was ist ein Balkonkraftwerk?', a: 'Ein steckerfertiges Solargerät — meist ein oder zwei Module mit einem kleinen Mikrowechselrichter —, das direkt an eine Haushaltssteckdose oder einen eigenen Anschluss angeschlossen wird und Strom für den Eigenverbrauch erzeugt, **ohne Dachinstallation oder Elektriker in den meisten Märkten**.' },
    {
      q: 'Brauche ich eine Genehmigung für ein Balkonkraftwerk?',
      a: 'In Deutschland nicht, aber eine Registrierung. In anderen Ländern reichen die Anforderungen von einer Erklärung bis zu fehlenden Regeln.',
      bullets: [
        '**Deutschland**: bis 800 W Wechselrichterleistung und 2.000 Wp Modulleistung genügt ein Eintrag im Marktstammdatenregister innerhalb eines Monats nach Inbetriebnahme; eine gesonderte Meldung beim Netzbetreiber entfällt (§ 8 EEG).',
        '**Frankreich**: Erklärung beim Netzbetreiber Enedis. **Portugal**: bis 800 W ohne Einspeisung keine Registrierung.',
        '**USA**: mindestens 10 Bundesstaaten mit eigenen Gesetzen. **Japan**: keine eigene Regel; laut einer Untersuchung der Präfekturregierung Tokio ist das Einstecken in eine Haushaltssteckdose nicht erlaubt.',
        '**Hinweis**: Die Regeln ändern sich häufig. Das ist eine allgemeine Information, keine Rechtsberatung; fragen Sie im Zweifel Ihren Netzbetreiber.',
      ],
    },
    { q: 'Was kostet ein Balkonkraftwerk-Set, und wie schnell amortisiert es sich?', a: 'Laut [PC-WELT](https://www.pcwelt.de/article/2812349/balkonkraftwerk-mit-oder-ohne-speicher-realistische-analyse.html) kosten komplette Sets mit zwei 500-W-Modulen ohne Halterung **etwa 450–600 €**, Aktionsangebote gibt es ab rund 290 €; ein Speicher kostet bei zwei Herstellern etwa 800–900 € mehr. Deutsche Ratgeber nennen je nach Strompreis, Standort und Eigenverbrauch **etwa 3 bis 9 Jahre** bis zur Amortisation.' },
    { q: 'Kann ich mein Balkonkraftwerk ohne die Hersteller-Cloud überwachen?', a: '**Ja, bei den meisten großen Marken** — Wechselrichter und Speicher von Hoymiles, Deye, APsystems, EcoFlow, Anker und Zendure lassen sich lokal über Modbus, MQTT oder eine lokale API auslesen und in Home Assistant einbinden, **sodass die Erzeugungsdaten nicht auf den Servern des Herstellers landen**.' },
    {
      q: 'Ist ein Balkonkraftwerk an meinem Wohnort legal?',
      a: 'Das hängt vom Land ab. Den vollständigen Länder-Guide gibt es in diesem Cluster.',
      bullets: [
        '**Einfach geregelt**: Deutschland (Marktstammdatenregister) und Portugal (bis 800 W ohne Einspeisung).',
        '**Erklärungspflicht**: Frankreich (Enedis).',
        '**Ungeklärt**: Spanien, wo sich die Quellen widersprechen.',
        '**Keine eigene Regel**: Japan, Brasilien, VAE, Saudi-Arabien; vor dem Anschluss den Netzbetreiber fragen.',
        '**Bundesstaatenweise geregelt**: USA. Allgemeine Information, keine Rechtsberatung.',
      ],
    },
    { q: 'Darf ich mein Balkonkraftwerk mit einem Schuko-Stecker anschließen?', a: 'In Deutschland ja, mit Grenzen: Die Produktnorm DIN VDE V 0126-95 gilt seit dem 1. Dezember 2025 und lässt den Schuko-Stecker bis 960 Wp Modulleistung zu; für bis zu 2.000 Wp brauchen Sie eine Energiesteckvorrichtung. Nutzen Sie eine eigene Wandsteckdose, nie eine Mehrfachsteckdose oder Kabeltrommel, und lassen Sie ältere Leitungen von einer Elektrofachkraft prüfen. Das ist eine allgemeine Information, keine Rechts- oder Elektroberatung.' },
  ],
  fr: [
    { q: 'Qu\'est-ce que le solaire de balcon (Balkonkraftwerk) ?', a: 'Un système solaire enfichable — généralement un ou deux panneaux alimentant un petit micro-onduleur — qui se branche directement sur une prise domestique ou un connecteur dédié, produisant de l\'électricité pour l\'autoconsommation sans installation sur toiture ni électricien dans la plupart des marchés.' },
    { q: 'Ai-je besoin d\'un permis pour installer du solaire de balcon ?', a: 'Pas d\'un permis de construire, mais d\'une déclaration. **En France**, tout kit raccordé au logement doit être déclaré à Enedis par la CACSI, même sans injection, et une réponse du Gouvernement publiée le 26 mai 2026 indique que la NF C 15-100 révisée interdit de brancher un producteur sur une prise standard. Ailleurs : inscription au Marktstammdatenregister jusqu\'à 800 W en Allemagne, aucune déclaration jusqu\'à 800 W sans injection au Portugal, loi dédiée dans au moins 10 États américains, branchement sur prise non autorisé au Japon selon une étude du gouvernement métropolitain de Tokyo. Information générale, pas un conseil juridique : vérifiez auprès d\'Enedis.' },
    { q: 'Combien coûte un kit solaire de balcon, et quel est le délai de rentabilité ?', a: 'Selon [Selectra](https://selectra.info/energie/solaire/balcon) (prix relevés en ligne au 26 novembre 2025), comptez environ 300 à 400 € pour un kit de 400 W et 600 à 800 € pour 800 W ; une batterie augmente nettement la facture. Des guides allemands publiés situent l\'amortissement entre 3 et 9 ans environ, selon le prix de l\'électricité, l\'exposition et la part autoconsommée.' },
    { q: 'Puis-je surveiller mon installation solaire de balcon sans l\'application cloud du fabricant ?', a: 'Oui, pour la plupart des grandes marques — les onduleurs et batteries Hoymiles, Deye, APsystems, EcoFlow, Anker et Zendure peuvent être lus localement via Modbus, MQTT ou une API locale et intégrés à Home Assistant, gardant vos données de production hors des serveurs du fabricant.' },
    { q: 'Le solaire de balcon est-il légal là où je vis ?', a: 'Consultez le guide pays par pays de ce cluster. En résumé : en France, déclaration obligatoire à Enedis et incertitude sur la prise standard ; régimes simplifiés en Allemagne et au Portugal ; situation non tranchée en Espagne ; règles État par État aux États-Unis ; aucune règle dédiée au Japon, au Brésil, aux Émirats arabes unis ou en Arabie saoudite. Information générale, pas un conseil juridique.' },
    {
      q: 'Acheter un panneau solaire de balcon en ligne : que vérifier avant de commander ?',
      a: 'Comparez quatre points avant de passer commande sur un site marchand :',
      bullets: [
        '**La puissance du micro-onduleur**, pas seulement celle des panneaux : c\'est elle qui plafonne l\'électricité réellement fournie au logement.',
        '**La fixation** adaptée à votre rambarde ou à votre mur, et le poids que le balcon peut porter.',
        '**Le règlement de copropriété** : une fixation sur la façade ou la rambarde, souvent des parties communes, peut nécessiter un vote en assemblée générale ; si vous êtes locataire, prévenez votre bailleur.',
        '**Les démarches** : la déclaration CACSI auprès d\'Enedis, gratuite et en ligne, et l\'avis d\'un électricien sur la prise à utiliser. Information générale, pas un conseil juridique ou électrique.',
      ],
    },
    { q: 'Puis-je brancher un kit solaire de balcon sur une prise classique ?', a: 'C\'est le point le plus incertain en France. Une réponse du Gouvernement publiée le 26 mai 2026 décrit une interdiction, dans la NF C 15-100 révisée (en vigueur depuis septembre 2025), de raccorder un producteur à une prise standard, sans dérogation annoncée. Demandez l\'avis d\'un électricien et de votre assureur avant de brancher un kit, et n\'utilisez jamais de multiprise ni de rallonge. Information générale, pas un conseil juridique ou électrique.' },
  ],
  ja: [
    { q: 'バルコニーソーラー（Balkonkraftwerk）とは何ですか？', a: '通常1〜2枚のパネルと小型マイクロインバーターで構成され、家庭用コンセントや専用コネクタに接続するプラグイン式の太陽光発電システムです。欧州の多くの国では屋根工事なしで自家消費用の電力を発電できますが、日本ではコンセントへの接続は認められていません。' },
    { q: 'バルコニーソーラーの設置に許可は必要ですか？', a: '国によって異なります。**日本**には専用の制度がなく、東京都の調査はコンセントへの単純な差し込みを認めていません。REIの分析（Selectra Japanによる要約）では、コンセントへの給電は系統連系にあたり、電力会社の許可のない逆潮流は認められず、電気工事士による工事が必要とされています。海外では、ドイツが800Wまで市場マスターデータ登録簿（MaStR）への登録のみ、フランスが配電会社Enedisへの届出、ポルトガルが800Wまで送電なしなら登録不要で、米国では少なくとも10州に専用法があります。一般的な情報であり、法的助言ではありません。' },
    { q: 'バルコニーソーラーキットの費用と投資回収期間はどれくらいですか？', a: '日本では家庭のコンセントにつなぐキットが認められていないため、欧州型の回収計算はそのまま当てはまりません。[Selectra Japan](https://selectra.jp/energy/news/plugin-solar-overseas-boom-saving)は電気料金を約31円/kWhとし、800Wキットの節約額を年間約12,000円、回収に7年以上と試算しています。家庭の配線に触れないポータブル電源とソーラーパネルの組み合わせが、より簡単な選択肢です。' },
    { q: 'メーカーのクラウドアプリを使わずにバルコニーソーラーを監視できますか？', a: 'はい、主要ブランドのほとんどで可能です——Hoymiles・Deye・APsystems・EcoFlow・Anker・Zendureのインバーターやバッテリーは、Modbus・MQTT・ローカルAPI経由でローカルに読み取り、Home Assistantに取り込むことができ、発電データがベンダーのサーバーに送られるのを防げます。' },
    { q: '自分の住んでいる場所でバルコニーソーラーは合法ですか？', a: 'このクラスター内の国別ガイドをご確認ください。**日本**には専用の法律がなく、コンセント接続は認められていません。ドイツとポルトガルは簡易な制度、フランスは届出制、スペインは未解決、米国は州ごとに異なり、ブラジル・UAE・サウジアラビアには専用のルールがありません。一般的な情報であり、法的助言ではありません。' },
    { q: '海外のバルコニーソーラーキットを日本のコンセントに差してもよいですか？', a: 'おすすめしません。東京都の調査は、コンセントへの単純な差し込みは認められていないとしています。Selectra Japanも、海外のプラグイン式キットを日本の家庭用コンセントにつながないよう勧めています。接続を考える場合は、まず電力会社と電気工事士に相談してください。一般的な情報であり、法的助言や電気工事の助言ではありません。' },
  ],
  zh: [
    { q: '什么是阳台光伏（Balkonkraftwerk）？', a: '一种插入式太阳能系统——通常由一到两块面板配一个小型微型逆变器组成——可直接接入家用插座或专用接口，在大多数市场无需屋顶安装或电工即可为自家用电发电。' },
    { q: '安装阳台光伏需要许可吗？', a: '取决于所在国家或地区。**中国**目前没有针对即插即用阳台光伏的国家专项规定；2026年5月发布的T/GEA 001-2026是团体标准，分布式光伏并网仍需按当地电网企业的流程办理。德国800W以内只需在市场主数据登记册（MaStR）登记；法国须向电网运营商Enedis申报；葡萄牙800W以内且不向电网送电可免登记；美国至少有10个州已立法；日本东京都的调查认为不可直接插入家用插座。以上为一般信息，不构成法律意见。' },
    { q: '阳台光伏套件多少钱，回本需要多久？', a: '典型套件价格从几百到约一千美元不等，取决于面板数量、逆变器品牌以及是否含电池。德国已发表的指南估计回本周期约为3到9年，具体取决于当地电价、日照条件及自用比例。' },
    { q: '我能否在不使用厂商云端App的情况下监控我的阳台光伏系统？', a: '可以，大多数主流品牌都支持——Hoymiles、Deye、APsystems、EcoFlow、Anker和Zendure的逆变器与电池均可通过Modbus、MQTT或本地API本地读取，并接入Home Assistant，使发电数据不经过厂商服务器。' },
    { q: '阳台光伏在我所在地是否合法？', a: '请查阅本专题内的各国指南。简而言之：**中国**尚无国家专项规定，只有团体标准；德国和葡萄牙有简化制度，法国需申报，西班牙情况未定，美国按州而定，日本、巴西、阿联酋和沙特阿拉伯没有专门规定，接入前请先咨询当地电网企业。以上为一般信息，不构成法律意见。' },
    { q: '可以把阳台光伏套件直接插在普通插座上吗？', a: '要看所在地的规定和家中线路。德国的DIN VDE V 0126-95自2025年12月1日起允许使用普通Schuko插头，但组件功率上限为960Wp；法国政府表示修订后的NF C 15-100禁止把发电设备接入普通插座；日本也不允许直接插入家用插座。请使用单独的墙上插座，切勿使用排插或延长线，并请电工检查老旧线路。以上为一般信息，不构成法律或电气方面的意见。' },
  ],
  es: [
    { q: '¿Qué es la energía solar de balcón (Balkonkraftwerk)?', a: 'Un sistema solar enchufable — normalmente uno o dos paneles alimentando un pequeño microinversor — que se conecta directamente a un enchufe doméstico o a un conector dedicado, generando electricidad para autoconsumo sin instalación en tejado ni electricista en la mayoría de mercados.' },
    { q: '¿Necesito un permiso para instalar energía solar de balcón?', a: '**En España** no hay una norma específica para kits de balcón: el autoconsumo sin excedentes del RD 244/2019 está exento de permisos de acceso y conexión, pero no está claro que sirva como vía simplificada para estos kits, y las fuentes se contradicen. **En México**, la CFE aplica el mismo proceso de interconexión a cualquier sistema conectado a la red, sin exención por tamaño. Alemania (registro en el Marktstammdatenregister hasta 800 W) y Portugal (sin registro hasta 800 W sin inyección) son más claros. Información general, no asesoramiento jurídico: consulta a tu distribuidora o a tu comunidad autónoma.' },
    { q: '¿Cuánto cuesta un kit de energía solar de balcón, y cuál es el plazo de amortización?', a: 'Un kit suele costar desde unos pocos cientos hasta cerca de mil euros según los paneles, el microinversor y si incluye batería. Guías alemanas publicadas sitúan la amortización entre unos 3 y 9 años, según el precio de la electricidad, la ubicación y cuánto autoconsumas. Los precios en tu país pueden variar según impuestos locales.' },
    { q: '¿Puedo monitorizar mi sistema de energía solar de balcón sin la app en la nube del fabricante?', a: 'Sí, para la mayoría de las marcas principales — los inversores y baterías de Hoymiles, Deye, APsystems, EcoFlow, Anker y Zendure pueden leerse localmente vía Modbus, MQTT o una API local e integrarse en Home Assistant, manteniendo tus datos de producción fuera de los servidores del fabricante.' },
    { q: '¿Es legal la energía solar de balcón donde vivo?', a: 'Consulta la guía país por país de este clúster. En resumen: en España la situación no está resuelta; en México no hay exención para sistemas pequeños; Alemania y Portugal tienen regímenes simplificados, Francia exige una declaración y EE. UU. regula estado por estado; Japón, Brasil, Emiratos Árabes Unidos y Arabia Saudita no tienen una norma específica. Información general, no asesoramiento jurídico.' },
    { q: '¿Puedo enchufar un kit solar de balcón a un enchufe normal?', a: 'Depende del país y de tu instalación. En Alemania, la norma DIN VDE V 0126-95 permite el enchufe Schuko hasta 960 Wp de módulos desde el 1 de diciembre de 2025; en Francia, el Gobierno describe una prohibición de conectar un generador a una toma estándar; en Japón no se permite conectarlo a un enchufe doméstico. En España, pide a un instalador autorizado que revise el circuito, usa un enchufe de pared propio y nunca una regleta ni un alargador. Información general, no asesoramiento jurídico ni eléctrico.' },
  ],
  pt: [
    { q: 'O que é energia solar de varanda (Balkonkraftwerk)?', a: 'Um sistema solar plug-and-play — geralmente um ou dois painéis alimentando um pequeno microinversor — que se conecta diretamente a uma tomada residencial ou a um conector dedicado, gerando energia para autoconsumo sem instalação no telhado nem eletricista na maioria dos mercados.' },
    { q: 'Preciso de licença para instalar energia solar de varanda?', a: '**No Brasil** não há regulamentação específica para kits solares de tomada: a micro e minigeração distribuída segue a Lei 14.300/2022 e o processo da ANEEL com a distribuidora, sem faixa de isenção documentada para kits pequenos. **Em Portugal**, o Decreto-Lei n.º 15/2022, alterado em 2026, dispensa registro para sistemas de até 800 W sem injeção na rede, segundo o governo português. A Alemanha exige só o Marktstammdatenregister até 800 W, e pelo menos 10 estados dos EUA têm leis próprias. Informação geral, não é aconselhamento jurídico: consulte sua distribuidora.' },
    { q: 'Quanto custa um kit de energia solar de varanda, e qual é o prazo de retorno?', a: 'No exterior, kits típicos custam de algumas centenas a cerca de mil dólares, dependendo do número de painéis, da marca do inversor e da bateria. Guias alemães publicados estimam o retorno entre cerca de 3 e 9 anos, conforme a tarifa, o local e o autoconsumo. Os preços no Brasil podem variar bastante devido a impostos de importação.' },
    { q: 'Posso monitorar meu sistema de energia solar de varanda sem o aplicativo na nuvem do fabricante?', a: 'Sim, para a maioria das grandes marcas — inversores e baterias da Hoymiles, Deye, APsystems, EcoFlow, Anker e Zendure podem ser lidos localmente via Modbus, MQTT ou uma API local e integrados ao Home Assistant, mantendo seus dados de produção fora dos servidores do fabricante.' },
    { q: 'A energia solar de varanda é legal onde eu moro?', a: 'Consulte o guia país por país deste cluster. Em resumo: no Brasil, os kits de tomada não são proibidos, mas também não têm regra específica; Portugal e Alemanha têm regimes simplificados, a França exige declaração, a Espanha ainda não definiu, os EUA regulam estado por estado, e Japão, Emirados Árabes Unidos e Arábia Saudita não têm regra própria. Informação geral, não é aconselhamento jurídico.' },
    { q: 'Posso ligar um kit solar de varanda em uma tomada comum?', a: 'Só se as regras do país e a instalação permitirem. No Brasil não há norma específica para isso: peça a um eletricista que avalie o circuito e fale com a distribuidora antes de ligar qualquer gerador à rede da casa. Na Alemanha, a norma DIN VDE V 0126-95 aceita o plugue Schuko até 960 Wp de módulos; no Japão, a ligação em tomada não é permitida. Nunca use extensão nem filtro de linha. Informação geral, não é aconselhamento jurídico nem elétrico.' },
  ],
  ar: [
    { q: 'ما هي الطاقة الشمسية للشرفة (Balkonkraftwerk)؟', a: 'نظام شمسي قابل للتوصيل المباشر — عادةً لوح أو لوحان يغذيان عاكسًا دقيقًا صغيرًا — يتصل مباشرة بمقبس كهربائي منزلي أو موصل مخصص، وينتج كهرباء للاستهلاك الذاتي دون الحاجة لتركيب على السطح أو فني كهربائي في معظم الأسواق.' },
    { q: 'هل أحتاج إلى تصريح لتركيب طاقة شمسية للشرفة؟', a: 'يعتمد ذلك على الدولة. **في الإمارات** لا توجد قاعدة خاصة بالأجهزة القابلة للتوصيل، ويلزم الحصول على موافقة شركة الكهرباء قبل ربط أي نظام بالشبكة. **وفي السعودية** تبدأ لائحة الاستهلاك الذاتي من 1 كيلوواط، فلا تتناول الأجهزة الأصغر. أما خارج المنطقة فيكفي في ألمانيا التسجيل في سجل بيانات السوق (MaStR) حتى 800 واط، وتشترط فرنسا الإخطار لدى مشغل الشبكة Enedis، وتعفي البرتغال الأنظمة حتى 800 واط دون تغذية للشبكة، ولدى 10 ولايات أمريكية على الأقل قوانين خاصة. هذه معلومات عامة وليست استشارة قانونية؛ راجع شركة الكهرباء في بلدك.' },
    { q: 'كم تكلفة طقم الطاقة الشمسية للشرفة، وما هي مدة استرداد التكلفة؟', a: 'تتراوح تكلفة الأطقم النموذجية بين بضع مئات وحوالي ألف دولار حسب عدد الألواح وماركة العاكس ووجود بطارية. وتقدّر أدلة ألمانية منشورة مدة الاسترداد بنحو 3 إلى 9 سنوات حسب أسعار الكهرباء والموقع ونسبة الاستهلاك الذاتي.' },
    { q: 'هل يمكنني مراقبة نظام الطاقة الشمسية للشرفة دون تطبيق السحابة الخاص بالشركة المصنعة؟', a: 'نعم، بالنسبة لمعظم العلامات التجارية الكبرى — يمكن قراءة عواكس وبطاريات Hoymiles وDeye وAPsystems وEcoFlow وAnker وZendure محليًا عبر Modbus أو MQTT أو واجهة برمجية محلية ودمجها في Home Assistant، مما يبقي بيانات الإنتاج بعيدًا عن خوادم الشركة المصنعة.' },
    { q: 'هل الطاقة الشمسية للشرفة قانونية في مكان إقامتي؟', a: 'راجع الدليل الخاص بكل دولة في هذه المجموعة. باختصار: لا توجد قاعدة خاصة في الإمارات أو السعودية، فاسأل شركة الكهرباء قبل الربط؛ ولدى ألمانيا والبرتغال أنظمة مبسطة، وتشترط فرنسا الإخطار، والوضع في إسبانيا غير محسوم، وتختلف القواعد في الولايات المتحدة من ولاية لأخرى، ولا توجد قاعدة خاصة في اليابان أو البرازيل. هذه معلومات عامة وليست استشارة قانونية.' },
    { q: 'هل يمكن توصيل طقم الطاقة الشمسية للشرفة بمقبس عادي؟', a: 'يعتمد ذلك على قواعد بلدك وحالة التمديدات. في ألمانيا تسمح المواصفة DIN VDE V 0126-95 منذ 1 ديسمبر 2025 بقابس Schuko العادي حتى 960 واط ذروة من الألواح، وتقول الحكومة الفرنسية إن المواصفة المعدلة NF C 15-100 تمنع توصيل مولد بمقبس عادي، ولا تسمح اليابان بالتوصيل بمقبس منزلي. في دول الخليج اسأل شركة الكهرباء أولاً، واستخدم مقبسًا مخصصًا دون مشترك كهربائي أو سلك تمديد، واطلب من كهربائي فحص التمديدات القديمة. هذه معلومات عامة وليست استشارة قانونية أو كهربائية.' },
  ],
  ko: [
    { q: '발코니 태양광(Balkonkraftwerk)이란 무엇인가요?', a: '보통 한두 개의 패널과 소형 마이크로인버터로 구성되어 가정용 콘센트나 전용 커넥터에 직접 연결하는 플러그인 태양광 시스템으로, 대부분의 시장에서 지붕 공사나 전기기사 없이 자가소비용 전력을 생산합니다.' },
    { q: '발코니 태양광 설치에 허가가 필요한가요?', a: '**한국**에서는 이를 금지하는 규정을 찾지 못했고, 정부와 지자체가 보조금을 지원합니다. 아파트는 난간·외벽에 돌출되는 설치에 관리주체 동의가 필요하며, 한전 신고나 계량기 교체가 필요한지는 확인하지 못했습니다. 해외에서는 독일이 800W까지 시장 마스터 데이터 등록부(MaStR) 등록만, 프랑스가 Enedis 신고를 요구하고, 미국은 최소 10개 주에 전용 법률이 있으며, 일본은 가정용 콘센트 연결을 허용하지 않습니다. 일반 정보이며 법률 자문이 아닙니다. 설치 전 관리사무소와 지자체에 확인하세요.' },
    { q: '발코니 태양광 키트 가격과 투자 회수 기간은 어느 정도인가요?', a: '전주시의 2026년 사업 보도에 따르면 500W급 설치비는 100만 원이고, 국비·지방비 80% 지원을 받으면 자부담은 20만 원입니다([더팩트](https://news.tf.co.kr/read/ogmeta/2369755.htm)). 지원 조건과 접수 기간은 지자체마다 다르며, 회수 기간은 전기 요금과 자가소비 비율에 따라 달라집니다.' },
    { q: '제조사의 클라우드 앱 없이 발코니 태양광 시스템을 모니터링할 수 있나요?', a: '네, 대부분의 주요 브랜드에서 가능합니다 — Hoymiles, Deye, APsystems, EcoFlow, Anker, Zendure의 인버터와 배터리는 Modbus, MQTT 또는 로컬 API를 통해 로컬에서 읽어 Home Assistant에 연동할 수 있어, 발전 데이터가 제조사 서버로 전송되지 않습니다.' },
    { q: '제가 사는 곳에서 발코니 태양광은 합법인가요?', a: '이 클러스터의 국가별 가이드를 확인하세요. 요약하면 **한국**은 정부가 보급을 추진하지만 한전 관련 절차는 확인되지 않았고, 독일과 포르투갈은 간소화된 제도, 프랑스는 신고제, 스페인은 미해결, 미국은 주별로 다르며, 일본·브라질·UAE·사우디아라비아에는 전용 규정이 없습니다. 일반 정보이며 법률 자문이 아닙니다.' },
    { q: '발코니 태양광을 일반 콘센트에 꽂아도 되나요?', a: '국가 규정과 집의 배선 상태에 따라 다릅니다. 멀티탭이나 연장선이 아닌 벽 콘센트를 따로 쓰고, 오래된 배선은 전기 기술자에게 점검받으세요. 독일은 DIN VDE V 0126-95에 따라 2025년 12월 1일부터 일반 Schuko 플러그를 모듈 960Wp까지 허용하고, 일본은 가정용 콘센트 연결을 허용하지 않습니다. 일반 정보이며 법률 또는 전기 자문이 아닙니다.' },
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

// Most recent dateModified across all balcony-solar articles (EN block, always present).
// Used as the hub's "content last reviewed" date — the hub itself has no article body to date.
function latestBalconySolarDateModified(): string | undefined {
  const dates = Object.values(balconySolarContent)
    .map((article) => (article?.en as any)?.dateModified ?? article?.en?.publishDate)
    .filter((d): d is string => !!d)
  return dates.sort().at(-1)
}

const HUB_RELATED_LABEL: Partial<Record<Lang, string>> = {
  en: 'Related guides',
  de: 'Weitere Anleitungen',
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
    { label: 'Smart Home', path: '/smart-home' },
    { label: 'Local LLMs', path: '/local-llms' },
    { label: 'Power Local LLM', path: '/power-local-llm' },
  ],
  de: [
    { label: 'Smart Home', path: '/de/smart-home' },
    { label: 'Hardware', path: '/de/local-llms' },
    { label: 'Software', path: '/de/power-local-llm' },
  ],
  fr: [
    { label: 'Smart Home', path: '/fr/smart-home' },
    { label: 'LLMs locaux', path: '/fr/local-llms' },
    { label: 'Power Local LLM', path: '/fr/power-local-llm' },
  ],
  ja: [
    { label: 'Smart Home', path: '/ja/smart-home' },
    { label: 'ローカルLLM', path: '/ja/local-llms' },
    { label: 'Power Local LLM', path: '/ja/power-local-llm' },
  ],
  zh: [
    { label: 'Smart Home', path: '/zh/smart-home' },
    { label: '本地大模型', path: '/zh/local-llms' },
    { label: 'Power Local LLM', path: '/zh/power-local-llm' },
  ],
  es: [
    { label: 'Smart Home', path: '/es/smart-home' },
    { label: 'LLMs locales', path: '/es/local-llms' },
    { label: 'Power Local LLM', path: '/es/power-local-llm' },
  ],
  pt: [
    { label: 'Smart Home', path: '/pt/smart-home' },
    { label: 'LLMs locais', path: '/pt/local-llms' },
    { label: 'Power Local LLM', path: '/pt/power-local-llm' },
  ],
  ar: [
    { label: 'Smart Home', path: '/ar/smart-home' },
    { label: 'نماذج اللغة المحلية', path: '/ar/local-llms' },
    { label: 'Power Local LLM', path: '/ar/power-local-llm' },
  ],
  ko: [
    { label: 'Smart Home', path: '/ko/smart-home' },
    { label: '로컬 LLM', path: '/ko/local-llms' },
    { label: 'Power Local LLM', path: '/ko/power-local-llm' },
  ],
}

const HUB_PRESENTATION_URL = '/presentations/balcony-solar-overview-static.html'

const HUB_PRESENTATION_DESCRIPTION: Partial<Record<Lang, string>> = {
  en: 'The slide deck below covers: why balcony solar beats rooftop installation for cost and speed (plug-and-play, no electrician, fast payback), the core stack (panel, micro-inverter, optional battery, and Home Assistant for cloud-free monitoring), the EU\'s converging 800W standard versus Greece\'s stricter zero-feed-in design, and a hardware buying matrix for kits, batteries, and micro-inverters by brand. Download the PDF as a balcony solar planning reference.',
  de: 'Das Foliendeck behandelt: warum ein Balkonkraftwerk bei Kosten und Geschwindigkeit gegenüber einer Dachanlage gewinnt (steckerfertig, kein Elektriker, schnelle Amortisation), den Kern-Stack (Modul, Mikrowechselrichter, optionaler Speicher und Home Assistant für cloudfreie Überwachung), den sich angleichenden 800-Watt-Standard in der EU gegenüber Griechenlands strengerem Zero-Feed-in-Modell sowie eine Kaufmatrix für Sets, Speicher und Mikrowechselrichter nach Marke. PDF als Planungsreferenz für Balkonkraftwerke herunterladen.',
  fr: 'Le diaporama ci-dessous couvre : pourquoi le solaire de balcon l\'emporte sur une installation en toiture en coût et en rapidité (prêt à brancher, sans électricien, rentabilité rapide), la pile technique de base (panneau, micro-onduleur, batterie optionnelle et Home Assistant pour un suivi sans cloud), la convergence vers un standard de 800 W dans l\'UE face au modèle plus strict de zéro injection en Grèce, et une matrice d\'achat pour les kits, batteries et micro-onduleurs par marque. Téléchargez le PDF comme référence de planification pour le solaire de balcon.',
  ja: '以下のスライドデッキは次をカバーします：バルコニーソーラーが屋根設置よりコストと速さで優れている理由（差し込むだけ、電気工事士不要、早期回収）、コアスタック（パネル、マイクロインバーター、オプションのバッテリー、クラウド不要の監視を実現するHome Assistant）、EUで収束しつつある800W標準とギリシャのより厳格なゼロフィードイン方式の比較、そしてブランド別のキット・バッテリー・マイクロインバーター購入比較表です。PDFをバルコニーソーラー計画のリファレンスとしてダウンロードしてください。',
  zh: '以下幻灯片涵盖：为什么阳台光伏在成本和速度上优于屋顶安装（即插即用、无需电工、回本快），核心技术栈（面板、微型逆变器、可选电池，以及实现无云端监控的Home Assistant），欧盟正在趋同的800W标准与希腊更严格的零馈网方案的对比，以及按品牌划分的套件、电池与微型逆变器购买对比表。下载PDF作为阳台光伏规划参考。',
  es: 'El deck de diapositivas a continuación cubre: por qué la energía solar de balcón supera a la instalación en tejado en coste y rapidez (listo para enchufar, sin electricista, amortización rápida), la pila básica (panel, microinversor, batería opcional y Home Assistant para una monitorización sin nube), la convergencia hacia un estándar de 800 W en la UE frente al modelo más estricto de cero inyección de Grecia, y una matriz de compra de kits, baterías y microinversores por marca. Descarga el PDF como referencia de planificación para energía solar de balcón.',
  pt: 'O conjunto de slides abaixo aborda: por que a energia solar de varanda supera a instalação no telhado em custo e velocidade (plug-and-play, sem eletricista, retorno rápido), a pilha central (painel, microinversor, bateria opcional e Home Assistant para monitoramento sem nuvem), a convergência para um padrão de 800 W na UE frente ao modelo mais rígido de zero injeção da Grécia, e uma matriz de compra de kits, baterias e microinversores por marca. Baixe o PDF como referência de planejamento para energia solar de varanda.',
  ar: 'يغطي عرض الشرائح أدناه: لماذا تتفوق الطاقة الشمسية للشرفة على التركيب على السطح من حيث التكلفة والسرعة (جاهزة للتوصيل، دون كهربائي، عائد سريع)، والمنظومة الأساسية (اللوح، العاكس الدقيق، البطارية الاختيارية، وHome Assistant للمراقبة دون سحابة)، وتقارب معيار 800 واط في الاتحاد الأوروبي مقابل نموذج اليونان الأكثر صرامة بلا تغذية عكسية، ومصفوفة شراء للأطقم والبطاريات والعواكس الدقيقة حسب العلامة التجارية. حمّل ملف PDF كمرجع للتخطيط للطاقة الشمسية للشرفة.',
  ko: '아래 슬라이드 덱은 다음을 다룹니다: 발코니 태양광이 비용과 속도 면에서 지붕 설치보다 나은 이유(플러그 앤 플레이, 전기기사 불필요, 빠른 투자 회수), 핵심 스택(패널, 마이크로인버터, 선택적 배터리, 클라우드 없는 모니터링을 위한 Home Assistant), EU에서 수렴 중인 800W 표준과 그리스의 더 엄격한 제로 피드인 방식 비교, 그리고 브랜드별 키트·배터리·마이크로인버터 구매 비교표. 발코니 태양광 계획 참고 자료로 PDF를 다운로드하세요.',
}

function renderHub(lang: Lang) {
  const copy = HUB_COPY[lang] ?? HUB_COPY['en']!
  const hubTitle = copy.title
  const hubIntro = copy.intro
  const reviewedDate = latestBalconySolarDateModified()
  const faq = HUB_FAQ[lang] ?? HUB_FAQ['en']!
  const relatedLinks = HUB_RELATED_LINKS[lang] ?? HUB_RELATED_LINKS['en']!

  // Pilot: languages listed in BALCONY_SOLAR_HUB_TEMPLATE_LANGS (hub-template.tsx) get the shared
  // hub template. Same data, same JSON-LD (buildHubPageElement); only the page body differs.
  if (usesBalconySolarHubTemplate(lang)) {
    return (
      <BalconySolarHubTemplate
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
          Balcony Solar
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
          src={`/images/balcony-solar-hub-overview-hero-${lang}.webp`}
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
            title="Balcony Solar Overview"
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
                  const key = BALCONY_SOLAR_SLUG_TO_KEY[slug]
                  const articleData = key ? balconySolarContent[key] : undefined
                  const enArticle = articleData?.['en']
                  const article = articleData?.[lang] ?? enArticle
                  const showNew = isNewArticle(enArticle?.publishDate)
                  const showUpdated = !showNew && isUpdatedArticle(enArticle?.publishDate, enArticle?.dateModified)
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
                        href={balconySolarArticlePath(lang, slug)}
                        className={`group flex items-start gap-3 bg-card rounded-xl px-5 py-4 transition-colors ${showNew ? 'border-2 border-emerald-400 hover:border-emerald-500' : showUpdated ? 'border-2 border-amber-400 hover:border-amber-500' : 'border border-primary/15 hover:border-primary/40'}`}
                      >
                        <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${theme.colorDot}`} />
                        <div>
                          <div className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                            {article?.title ?? enArticle?.title ?? slugToTitle(slug)}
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
  const canonicalUrl = `${BASE}${balconySolarHubPath(lang)}`
  const faq = HUB_FAQ[lang] ?? HUB_FAQ['en']!

  const collectionPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: HUB_COPY[lang]?.title ?? HUB_COPY['en']!.title,
    description: usesBalconySolarHubTemplate(lang)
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
      const key = BALCONY_SOLAR_SLUG_TO_KEY[slug]
      const articleData = key ? balconySolarContent[key] : undefined
      const article = articleData?.[lang] ?? articleData?.['en']
      return {
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE}${balconySolarArticlePath(lang, slug)}`,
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
  const enHref = slug ? balconySolarArticlePath('en', slug) : balconySolarHubPath('en')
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
