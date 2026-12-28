'use client'

// Smart Home article renderer.
// Forked from LocalLLMsPostClient for the path-based-locale cluster.
// Differences:
//   - `lang` is a REQUIRED prop (resolved server-side from the URL path); no useLang() call.
//   - Sibling links use path-based URLs (/de/smart-home/...) not query params.
//   - articleData is resolved server-side (page-helpers.tsx) and passed as a
//     required prop — this component never imports the smartHomeContent barrel.
//   - LanguageSwitcher omitted in this iteration; cluster ships noindex until launch.

import { MoreLinks, TopLinks } from '@/components/TopLinks'
import { useState, useRef, useEffect, useMemo, Fragment } from 'react'
import { ClusterBanner } from '@/components/ClusterBanner'
import { AppLink as Link } from '@/components/AppLink'
import Image from 'next/image'
import { whyItMattersLabel } from '@/lib/whyItMattersLabel'
import type { Language } from '@/lib/blog/blogContent'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import type { LLMSection, LLMArticle } from '@/lib/local-llms/types'
import { renderHubTitle } from '@/components/article-skin/HubTitle'
import { resolveSkin, getSkinClasses, getSkinThemeColors, type SkinClasses } from '@/components/article-skin/skin'
import { smartHomeHubPath, smartHomeArticlePath } from '@/lib/smart-home/metadata-helpers'
import { LangLinksBar } from '@/components/LangLinksBar'
import { LLMImageSelector } from '@/components/local-llms/LLMImageSelector'
import { AffiliateLink } from '@/components/AffiliateLink'
import { DevicePlanContext, DevicePlaced, useDevicePlan } from '@/components/DeviceCard'
import { dedupeDeviceLinks, deviceOfLink, isDeviceButtonPage, planDeviceCards, visibleLinks } from '@/lib/device-links'
import { usePathname } from 'next/navigation'
import { affiliateDisclosureFor, hasMonetisedAffiliateLinks, SPONSORED_LABEL } from '@/lib/tracking/affiliate'
import { VramCalculator } from '@/components/VramCalculator'
import { QuickAnswer } from '@/components/QuickAnswer'
import { parseContentBlocks } from '@/lib/parseContentBlocks'
import { slugifySectionId, slugifyAnchor } from '@/lib/sectionAnchor'
import { ImageLightbox } from '@/components/ImageLightbox'
import { CopyButton } from '@/components/CopyButton'
import { bannerIndexAt } from '@/lib/affiliate-banners/lookup'
import { AffiliateBannerSlot } from '@/components/affiliate-banner/AffiliateBannerSlot'
import { AffiliateSidePanels } from '@/components/affiliate-banner/AffiliateBanner'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { videosFor } from '@/lib/videos/registry'
import { getCalloutLabel } from '@/lib/calloutLabels'

interface Props {
  slug: string
  lang: Language
  articleData: Partial<Record<Language, LLMArticle>>
  /** Locales this article exists in. Passed explicitly because `articleData` is
   *  narrowed to the rendered locale (see src/lib/narrowArticleData.ts). */
  availableLangs?: string[]
}

// Section header translations
const PROS_CONS_LABELS: Partial<Record<Language, { pros: string; cons: string }>> = {
  en: { pros: 'Pros', cons: 'Cons' },
  de: { pros: 'Vorteile', cons: 'Nachteile' },
  fr: { pros: 'Avantages', cons: 'Inconvénients' },
  ja: { pros: '長所', cons: '短所' },
  zh: { pros: '优点', cons: '缺点' },
  es: { pros: 'Ventajas', cons: 'Desventajas' },
  pt: { pros: 'Vantagens', cons: 'Desvantagens' },
  ar: { pros: 'الإيجابيات', cons: 'السلبيات' },
  ko: { pros: '장점', cons: '단점' },
}

const SECTION_HEADER_LABELS: Partial<Record<Language, Record<string, string>>> = {
  en: { keyTakeaways: 'Key Takeaways', tableOfContents: 'Contents' },
  de: { keyTakeaways: 'Wichtigste Erkenntnisse', tableOfContents: 'Inhalt' },
  fr: { keyTakeaways: 'Points clés', tableOfContents: 'Sommaire' },
  ja: { keyTakeaways: '重要なポイント', tableOfContents: '目次' },
  zh: { keyTakeaways: '关键要点', tableOfContents: '目录' },
  es: { keyTakeaways: 'Conclusiones clave', tableOfContents: 'Contenido' },
  pt: { keyTakeaways: 'Principais conclusões', tableOfContents: 'Conteúdo' },
  ar: { keyTakeaways: 'النقاط الرئيسية', tableOfContents: 'المحتويات' },
  ko: { keyTakeaways: '핵심 요점', tableOfContents: '목차' },
}

// Post UI translations
const POST_UI: Record<string, Record<string, string>> = {
  decisionUseLocal: {
    en: 'Use a local LLM if:',
    de: 'Lokales LLM nutzen, wenn:',
    fr: 'Utilisez un LLM local si :',
    ja: 'ローカルLLMを使うべき場合：',
    zh: '以下情况使用本地LLM：',
    es: 'Usa un LLM local si:',
    pt: 'Use um LLM local se:',
    ar: 'استخدم LLM محليًا إذا:',
    ko: '다음의 경우 로컬 LLM을 사용하십시오:',
  },
  decisionUseCloud: {
    en: 'Use a cloud model if:',
    de: 'Cloud-Modell nutzen, wenn:',
    fr: 'Utilisez un modèle cloud si :',
    ja: 'クラウドモデルを使うべき場合：',
    zh: '以下情况使用云端模型：',
    es: 'Usa un modelo en la nube si:',
    pt: 'Use um modelo em nuvem se:',
    ar: 'استخدم نموذجًا سحابيًا إذا:',
    ko: '다음의 경우 클라우드 모델을 사용하십시오:',
  },
  decisionQuick: {
    en: 'Quick decision:',
    de: 'Schnelle Entscheidung:',
    fr: 'Décision rapide :',
    ja: 'クイック判断：',
    zh: '快速决策：',
    es: 'Decisión rápida:',
    pt: 'Decisão rápida:',
    ar: 'قرار سريع:',
    ko: '빠른 결정:',
  },
  byLine: {
    en: 'By [Hans Kuepper](/author/hans-kuepper) · Founder of PromptQuorum · Discovery engine for open-weight & open-source AI',
    de: 'Von [Hans Kuepper](/author/hans-kuepper) · Gründer von PromptQuorum · Entdeckungsplattform für Open-Weight- und Open-Source-KI',
    fr: 'Par [Hans Kuepper](/author/hans-kuepper) · Fondateur de PromptQuorum · Moteur de découverte de l\'IA open-weight et open source',
    ja: '[Hans Kuepper](/author/hans-kuepper) 著 · PromptQuorum創設者 · オープンウェイト／オープンソースAIの発見エンジン',
    zh: '[Hans Kuepper](/author/hans-kuepper) 作者 · PromptQuorum创始人 · 开放权重与开源AI发现引擎',
    es: 'Por [Hans Kuepper](/author/hans-kuepper) · Fundador de PromptQuorum · Motor de descubrimiento de IA de pesos abiertos y código abierto',
    pt: 'Por [Hans Kuepper](/author/hans-kuepper) · Fundador do PromptQuorum · Mecanismo de descoberta de IA de pesos abertos e código aberto',
    ar: 'بقلم [Hans Kuepper](/author/hans-kuepper) · مؤسس PromptQuorum · محرك اكتشاف للذكاء الاصطناعي مفتوح الأوزان ومفتوح المصدر',
    ko: '[Hans Kuepper](/author/hans-kuepper) 저 · PromptQuorum 창립자 · 오픈 웨이트·오픈소스 AI 디스커버리 엔진',
  },
  lastUpdated: {
    en: 'Last updated:',
    de: 'Aktualisiert:',
    fr: 'Dernière mise à jour:',
    ja: '最終更新:',
    zh: '最后更新:',
    es: 'Última actualización:',
    pt: 'Última atualização:',
    ar: 'آخر تحديث:',
    ko: '최종 업데이트:',
  },
  ctaText: {
    en: 'Compare your local LLM against 25+ cloud models simultaneously with PromptQuorum.',
    de: 'Vergleichen Sie Ihr lokales LLM gleichzeitig mit 25+ Cloud-Modellen in PromptQuorum.',
    fr: 'Comparez votre LLM local avec 25+ modèles cloud simultanément avec PromptQuorum.',
    ja: 'PromptQuorumで、ローカルLLMを25以上のクラウドモデルと同時に比較しましょう。',
    zh: '使用PromptQuorum将您的本地LLM与25+个云模型同时进行比较。',
    es: 'Compara tu LLM local con más de 25 modelos en la nube simultáneamente con PromptQuorum.',
    pt: 'Compare seu LLM local com mais de 25 modelos na nuvem simultaneamente com o PromptQuorum.',
    ar: 'قارن نموذج LLM المحلي الخاص بك مع أكثر من 25 نموذجًا سحابيًا في آن واحد باستخدام PromptQuorum.',
    ko: 'PromptQuorum으로 로컬 LLM을 25개 이상의 클라우드 모델과 동시에 비교하십시오.',
  },
  ctaButton: {
    en: 'Try PromptQuorum free →',
    de: 'PromptQuorum kostenlos testen →',
    fr: 'Essayer PromptQuorum gratuitement →',
    ja: 'PromptQuorumを無料で試す →',
    zh: '免费试用PromptQuorum →',
    es: 'Prueba PromptQuorum gratis →',
    pt: 'Experimente o PromptQuorum gratuitamente →',
    ar: 'جرّب PromptQuorum مجانًا ←',
    ko: 'PromptQuorum 무료 체험 →',
  },
  backLink: {
    en: '← Back to Smart Home',
    de: '← Zurück zu Smart Home',
    fr: '← Retour à Smart Home',
    ja: '← Smart Home に戻る',
    zh: '← 返回 Smart Home',
    es: '← Volver a Smart Home',
    pt: '← Voltar para Smart Home',
    ar: '← العودة إلى Smart Home',
    ko: '← Smart Home으로 돌아가기',
  },
  breadcrumbHome: {
    en: 'Home',
    de: 'Startseite',
    fr: 'Accueil',
    ja: 'ホーム',
    zh: '主页',
    es: 'Inicio',
    pt: 'Início',
    ar: 'الرئيسية',
    ko: '홈',
  },
  breadcrumbHub: {
    en: 'Smart Home',
    de: 'Smart Home',
    fr: 'Smart Home',
    ja: 'Smart Home',
    zh: 'Smart Home',
    es: 'Smart Home',
    pt: 'Smart Home',
    ar: 'Smart Home',
    ko: 'Smart Home',
  },
  snippetOneSentence: {
    en: '📍 In One Sentence',
    de: '📍 In einem Satz',
    fr: '📍 En une phrase',
    ja: '📍 一文で説明',
    zh: '📍 简单一句话',
    es: '📍 En una frase',
    pt: '📍 Em uma frase',
    ar: '📍 في جملة واحدة',
    ko: '📍 한 문장으로',
  },
  snippetPlainTerms: {
    en: '💬 In Plain Terms',
    de: '💬 In einfachen Worten',
    fr: '💬 En termes simples',
    ja: '💬 簡潔に説明',
    zh: '💬 简单来说',
    es: '💬 En términos simples',
    pt: '💬 Em termos simples',
    ar: '💬 بعبارات بسيطة',
    ko: '💬 쉽게 말하면',
  },
}

// Map language codes to their locale strings for date formatting
const LANGUAGE_TO_LOCALE: Record<string, string> = {
  en: 'en-US',
  de: 'de-DE',
  fr: 'fr-FR',
  ja: 'ja-JP',
  zh: 'zh-CN',
  es: 'es-ES',
  pt: 'pt-BR',
  ar: 'ar-SA',
  ko: 'ko-KR',
}

// Keys must match each article's `theme` string. Colors mirror the hub
// (HUB_THEMES in src/lib/smart-home/page-helpers.tsx) so the article
// badge matches the hub category badge for that cluster.
const THEME_COLORS: Record<string, { dot: string; badge: string }> = {
  // The four canonical Smart Home cluster themes — keys MUST stay in sync with
  // CANONICAL_THEMES in the Smart Home prebuild validator and with the hub badges
  // (HUB_THEMES in src/lib/smart-home/page-helpers.tsx).
  'Smart Home Foundations':            { dot: 'bg-slate-400',   badge: 'bg-slate-50 text-slate-700 border border-slate-200' },
  'Local-First Smart Home':            { dot: 'bg-emerald-400', badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  'Local AI & LLMs in the Smart Home': { dot: 'bg-violet-400',  badge: 'bg-violet-50 text-violet-700 border border-violet-200' },
  'Decision & Comparison':             { dot: 'bg-amber-400',   badge: 'bg-amber-50 text-amber-700 border border-amber-200' },
  'Energy & Solar Integration':        { dot: 'bg-sky-400',     badge: 'bg-sky-50 text-sky-700 border border-sky-200' },
  '2026 Protocols & Regulation':       { dot: 'bg-rose-400',    badge: 'bg-rose-50 text-rose-700 border border-rose-200' },
  'Advanced Local AI':                 { dot: 'bg-teal-400',    badge: 'bg-teal-50 text-teal-700 border border-teal-200' },
  "Buyer's Guides":                    { dot: 'bg-indigo-400',  badge: 'bg-indigo-50 text-indigo-700 border border-indigo-200' },
}

// Runtime safety net: rendered when an article slips through the prebuild
// validator with a non-canonical theme (e.g., a translation that translated
// the theme field). Without this, THEME_COLORS[badTheme] is undefined and
// `colors.badge` throws → HTTP 500. The validator in
// scripts/validate-translation-integrity.mjs is the primary defense; this
// keeps the page rendering with a neutral grey badge if anything bypasses it.
const FALLBACK_THEME_COLOR = {
  dot: 'bg-slate-400',
  badge: 'bg-slate-50 text-slate-700 border border-slate-200',
}

const PRESENTATION_UI: Partial<Record<Language, { heading: string; description: string; savePdf: string; fallbackDescription: string }>> = {
  en: {
    heading: 'Slide Deck',
    description: 'Browse the slides below or download as PDF for offline reference.',
    savePdf: 'Download Reference Card (PDF)',
    fallbackDescription: 'Interactive slide deck for this article.',
  },
  de: {
    heading: 'Präsentation',
    description: 'Folien unten ansehen oder als PDF herunterladen.',
    savePdf: 'Präsentation herunterladen (PDF)',
    fallbackDescription: 'Interaktive Folien für diesen Artikel.',
  },
  fr: {
    heading: 'Présentation',
    description: 'Parcourez les diapositives ci-dessous ou téléchargez en PDF.',
    savePdf: 'Télécharger la fiche de référence (PDF)',
    fallbackDescription: 'Diaporama interactif pour cet article.',
  },
  ja: {
    heading: 'スライドデッキ',
    description: '以下のスライドを閲覧するか、PDFとしてダウンロードしてください。',
    savePdf: 'リファレンスカードをダウンロード（PDF）',
    fallbackDescription: 'この記事のインタラクティブスライド。',
  },
  zh: {
    heading: '演示文稿',
    description: '浏览以下幻灯片或下载PDF以供离线参考。',
    savePdf: '下载参考卡（PDF）',
    fallbackDescription: '本文的交互式幻灯片。',
  },
  es: {
    heading: 'Presentación',
    description: 'Navega por las diapositivas o descárgalas en PDF para consultarlas sin conexión.',
    savePdf: 'Descargar tarjeta de referencia (PDF)',
    fallbackDescription: 'Presentación interactiva para este artículo.',
  },
  pt: {
    heading: 'Apresentação',
    description: 'Navegue pelos slides abaixo ou baixe em PDF para referência offline.',
    savePdf: 'Baixar cartão de referência (PDF)',
    fallbackDescription: 'Apresentação interativa para este artigo.',
  },
  ar: {
    heading: 'عرض الشرائح',
    description: 'تصفح الشرائح أدناه أو قم بتنزيلها بصيغة PDF للرجوع إليها دون اتصال.',
    savePdf: 'تنزيل البطاقة المرجعية (PDF)',
    fallbackDescription: 'عرض شرائح تفاعلي لهذا المقال.',
  },
  ko: {
    heading: '슬라이드 덱',
    description: '아래 슬라이드를 탐색하거나 오프라인 참조용으로 PDF를 다운로드하십시오.',
    savePdf: '참조 카드 다운로드(PDF)',
    fallbackDescription: '이 기사의 대화형 슬라이드 덱입니다.',
  },
}

// Render bare URLs. Bold is handled one level up in renderInlineLinks, before
// the markdown-link split, so a bold span can safely contain links.
function renderUrlsAndBold(text: string, keyOffset: number, slug = '') {
  const URL_PATTERN = /(https?:\/\/[^\s,;)\]"]+)/g
  const segments = text.split(URL_PATTERN)
  return (
    <span key={keyOffset}>
      {segments.map((seg, j) => {
        if (/(https?:\/\/[^\s,;)\]"]+)/.test(seg)) {
          return (
            <a
              key={j}
              href={seg}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline break-all"
            >
              {seg}
            </a>
          )
        }
        return seg
      })}
    </span>
  )
}

// Render inline link placeholders and markdown links [text](url)
// Injects ?lang= query parameter for internal links when lang is not 'en'
function renderInlineLinks(
  text: string,
  lang: Language = 'en',
  slug = ''
) {
  // Split on **bold** FIRST, before the markdown-link split below — a bold
  // span (e.g. a leadAnswerBlock) commonly wraps several [text](url) links,
  // and splitting on links first would break the ** pair across fragments.
  const boldSegments = text.split(/(\*\*[^*]+\*\*)/g)
  if (boldSegments.length > 1) {
    return boldSegments.map((seg, i) =>
      seg.startsWith('**') && seg.endsWith('**') && seg.length > 4
        ? (
          <strong key={i} className="text-text-primary font-semibold">
            {renderInlineLinksNoBold(seg.slice(2, -2), lang, slug)}
          </strong>
        )
        : <Fragment key={i}>{renderInlineLinksNoBold(seg, lang, slug)}</Fragment>
    )
  }
  return renderInlineLinksNoBold(text, lang, slug)
}

function renderInlineLinksNoBold(
  text: string,
  lang: Language = 'en',
  slug = ''
) {
  const parts = text.split(/(\[[^\]]+\]\([^\)]+\)|\[[^\]]+\])/g)
  return parts.map((part, i) => {
    // Handle markdown links: [text](url)
    const markdownMatch = part.match(/^\[([^\]]+)\]\(([^\)]+)\)$/)
    if (markdownMatch) {
      const [, label, url] = markdownMatch
      // External links: open in new tab with security attributes
      if (url.startsWith('http://') || url.startsWith('https://')) {
        return (
          <a
            key={i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            {label}
          </a>
        )
      }
      // Internal links: use Next.js Link with language path prefix
      let finalUrl = url
      if (lang !== 'en' && url.startsWith('/') && !url.startsWith('/author/') && !/^\/(de|fr|ja|zh|es|pt|ar|ko)([\/#?]|$)/.test(url)) {
        if (url.includes('#')) {
          const [basePath, anchor] = url.split('#')
          finalUrl = `/${lang}${basePath}#${anchor}`
        } else {
          finalUrl = `/${lang}${url}`
        }
      }
      return (
        <Link key={i} href={finalUrl} rel={finalUrl.startsWith('/author/') ? 'author' : undefined} className="text-primary font-medium hover:underline">
          {label}
        </Link>
      )
    }

    // Handle backtick code spans — render as <code>, no URL auto-linking inside
    if (part.includes('`')) {
      const codeParts = part.split(/(`[^`]+`)/g)
      return (
        <span key={i}>
          {codeParts.map((cp, j) => {
            if (cp.startsWith('`') && cp.endsWith('`') && cp.length > 2) {
              return (
                <code key={j} className="bg-gray-100 text-text-primary px-1 py-0.5 rounded text-sm font-mono break-all">
                  {cp.slice(1, -1)}
                </code>
              )
            }
            return renderUrlsAndBold(cp, j, slug)
          })}
        </span>
      )
    }

    // Handle bare URLs and **bold** markers (no backticks in this part)
    return renderUrlsAndBold(part, i, slug)
  })
}

function isMarkdownTable(lines: string[]): boolean {
  return lines.length >= 2 && lines[0].includes('|') && lines[1].includes('|') && lines[1].includes('-')
}

function renderMarkdownTable(lines: string[], renderLinks: (text: string) => React.ReactNode): React.JSX.Element {
  const rows = lines.filter(line => line.trim()).map(line =>
    line.split('|').map(cell => cell.trim()).filter(Boolean)
  ).filter(row => row.length > 0)

  if (rows.length < 2) return <></>

  const headers = rows[0]
  const dataRows = rows.slice(2)

  return (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            {headers.map((header, i) => (
              <th key={i} className="border border-gray-300 px-4 py-2 text-left font-semibold text-text-primary">
                {renderLinks(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dataRows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {row.map((cell, j) => (
                <td key={j} className="border border-gray-300 px-4 py-2 text-text-secondary">
                  {renderLinks(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface LightboxImage {
  src: string
  alt: string
  caption?: string
}

function SectionBlock({ section, colors, skinCls, id, lang, renderLinks }: { section: LLMSection; colors: { dot: string; badge: string }; skinCls: SkinClasses; id?: string; lang: Language; renderLinks: (text: string) => React.ReactNode }) {
  const devicePlan = useDevicePlan()
  const sectionKey = devicePlan?.keys.get(section) ?? ''
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const tableScrollRef = useRef<HTMLDivElement>(null)
  const [tableIsScrollable, setTableIsScrollable] = useState(false)

  useEffect(() => {
    const el = tableScrollRef.current
    if (!el) return
    const checkOverflow = () => setTableIsScrollable(el.scrollWidth > el.clientWidth + 1)
    checkOverflow()
    const observer = new ResizeObserver(checkOverflow)
    observer.observe(el)
    return () => observer.disconnect()
  }, [section.rows, section.columns])

  return (
    <div
      className={(section.highlight || section.sponsoredSlot) ? 'mt-8 sponsored-slot rounded-xl border border-primary/30 bg-primary/5 p-5' : (section.isTldr ? 'mt-2' : 'mt-8')}
      id={id}
    >
      {section.sponsoredSlot && (
        <p className="mb-3 inline-block text-[11px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/30 rounded-full px-2.5 py-1">
          {SPONSORED_LABEL[lang] ?? SPONSORED_LABEL['en']}
        </p>
      )}
      {section.title && !section.isTldr && (
        <h2 className={skinCls.h2}>
          {renderInlineLinks(section.title, lang)}
        </h2>
      )}

      {/* TL;DR block */}
      {section.isTldr && section.items && (
        <div className={`key-takeaways ${skinCls.tldrBoxCompact}`}>
          <p className={skinCls.tldrLabel}>{(SECTION_HEADER_LABELS[lang] ?? SECTION_HEADER_LABELS["en"]!).keyTakeaways}</p>
          <ul className="space-y-2">
            {section.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-text-secondary text-sm">
                <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 ${colors.dot}`} />
                <span>{renderInlineLinks(item, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Blockquote content */}
      {section.blockquote && (
        <blockquote className="border-l-4 border-primary/40 bg-primary/5 pl-5 py-3 my-6 text-text-secondary">
          <p className="italic leading-relaxed">{renderInlineLinks(section.blockquote, lang)}</p>
          {section.blockquoteSource && (
            <footer className="mt-2 text-xs font-semibold text-text-secondary not-italic opacity-75">
              — {renderInlineLinks(section.blockquoteSource, lang)}
            </footer>
          )}
        </blockquote>
      )}

      {/* Regular content paragraphs or markdown tables */}
      {section.content && !section.isTldr && (
        <div className="space-y-4">
          {(() => {
            const contentArray = Array.isArray(section.content) ? section.content : [section.content]
            if (isMarkdownTable(contentArray)) {
              return renderMarkdownTable(contentArray, renderLinks)
            }
            return parseContentBlocks(section.content).map((block, i) => {
              if (block.type === 'h3') return (
                <h3 key={i} className="text-base font-semibold text-text-primary mt-2">{block.text}</h3>
              )
              if (block.type === 'ul') return (
                <ul key={i} className="space-y-1.5 ml-1">
                  {block.items.map((item, j) => (
                    <Fragment key={j}>
                      <li className="flex gap-3 text-text-secondary">
                        <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 ${colors.dot}`} />
                        <span className="leading-relaxed">{renderLinks(item)}</span>
                      </li>
                      <DevicePlaced sectionKey={sectionKey} kind="list" a={i} b={j} lang={lang} as="li" />
                    </Fragment>
                  ))}
                </ul>
              )
              if (block.type === 'table') return renderMarkdownTable(block.lines, renderLinks)
              return (
                <Fragment key={i}>
                  <p className="text-text-secondary leading-relaxed">{renderLinks(block.text)}</p>
                  <DevicePlaced sectionKey={sectionKey} kind="paragraph" a={i} lang={lang} />
                </Fragment>
              )
            })
          })()}
        </div>
      )}

      {/* LLM Snippet Blocks — "In One Sentence" / "In Plain Terms" (Rule 12) */}
      {section.snippetBlocks && (
        <div className="space-y-3 my-6">
          {section.snippetBlocks.map((snippet, i) => (
            <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                {snippet.type === 'one-sentence' ? POST_UI.snippetOneSentence[lang] : POST_UI.snippetPlainTerms[lang]}
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                {renderInlineLinks(snippet.text, lang)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Prompt Examples — Bad → Good pairs (Rule 15) */}
      {section.promptExamples && (
        <div className="space-y-4 my-6">
          {section.promptExamples.map((example, i) => {
            const isBad = example.label.toLowerCase().includes('bad') || example.label.includes('❌')
            return (
              <div key={i} className={`border rounded-xl p-4 ${isBad ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
                <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${isBad ? 'text-red-600' : 'text-green-600'}`}>
                  {example.label}
                </p>
                <blockquote className={`text-sm leading-relaxed italic ${isBad ? 'text-red-900' : 'text-green-900'}`}>
                  &ldquo;{renderInlineLinks(example.text, lang)}&rdquo;
                </blockquote>
              </div>
            )
          })}
        </div>
      )}

      {/* Component rendering */}
      {section.component === 'VramCalculator' && (
        <div className="my-8">
          <VramCalculator />
        </div>
      )}

      {/* Decision block */}
      {section.decisionBlock && (
        <div className="mt-6 border border-primary/20 rounded-xl overflow-hidden">
          <h3 className="text-lg font-bold text-text-primary px-5 py-3 bg-primary/5 border-b border-primary/10">
            {section.decisionBlock.title}
          </h3>
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-primary/10">
            {/* Use local if */}
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-green-600 mb-2">{POST_UI.decisionUseLocal[lang] ?? POST_UI.decisionUseLocal['en']}</p>
              <ul className="space-y-1.5">
                {section.decisionBlock.localIf.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span className="flex-shrink-0 text-green-500 mt-0.5">•</span>
                    <span>{renderInlineLinks(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Use cloud if */}
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">{POST_UI.decisionUseCloud[lang] ?? POST_UI.decisionUseCloud['en']}</p>
              <ul className="space-y-1.5">
                {section.decisionBlock.cloudIf.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span className="flex-shrink-0 text-orange-500 mt-0.5">•</span>
                    <span>{renderInlineLinks(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Quick decision */}
            <div className="p-4 bg-primary/3">
              <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2">{POST_UI.decisionQuick[lang] ?? POST_UI.decisionQuick['en']}</p>
              <ul className="space-y-1.5">
                {section.decisionBlock.quick.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span className="flex-shrink-0 text-primary mt-0.5">→</span>
                    <span>{renderInlineLinks(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Bullet list — a standalone bold item (e.g. "**Pros**", "**Buy the X if:**") is a
          sub-heading for the items that follow, not a bullet point of its own. */}
      {!section.isTldr && section.items && (
        <div className="my-4">
          {(() => {
            const headingOnly = /^\*\*([^*]+)\*\*:?\s*$/
            const groups: { heading: string | null; items: string[]; idx: number[] }[] = []
            for (const [gi0, item] of section.items.entries()) {
              const match = item.match(headingOnly)
              if (match) {
                groups.push({ heading: match[1], items: [], idx: [] })
              } else if (groups.length > 0) {
                groups[groups.length - 1].items.push(item); groups[groups.length - 1].idx.push(gi0)
              } else {
                groups.push({ heading: null, items: [item], idx: [gi0] })
              }
            }
            return groups.map((group, gi) => (
              <div key={gi} className={gi > 0 ? 'mt-5' : undefined}>
                {group.heading && (
                  <p className="font-bold text-text-primary mb-2">{renderInlineLinks(group.heading, lang)}</p>
                )}
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <Fragment key={i}>
                      <li className="flex gap-3 text-text-secondary">
                        <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${colors.dot}`} />
                        <span className="leading-relaxed">{renderInlineLinks(item, lang)}</span>
                      </li>
                      <DevicePlaced sectionKey={sectionKey} kind="bullet" a={group.idx[i]} lang={lang} as="li" />
                    </Fragment>
                  ))}
                </ul>
              </div>
            ))
          })()}
        </div>
      )}

      {/* Numbered list */}
      {section.numberedItems && (
        <ol className="list-none space-y-4 my-4">
          {section.numberedItems.map((item, i) => {
            const isObject = item && typeof item === 'object' && 'title' in item
            const title = isObject ? (item as any).title : item
            const whyItMatters = isObject ? (item as any).whyItMatters : null
            return (
              <li key={i} className="flex gap-4 text-text-secondary">
                <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${colors.dot.replace('bg-', 'bg-').replace('-400', '-500')}`}>
                  {i + 1}
                </span>
                <div className="leading-relaxed pt-0.5">
                  <span className="font-semibold">{renderInlineLinks(title, lang)}</span>
                  {whyItMatters && (
                    <>
                      <br />
                      <span className="text-sm italic">{whyItMattersLabel(lang)} {renderInlineLinks(whyItMatters, lang)}</span>
                    </>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {/* Item-heading list — each row becomes its own card instead of a wide table column */}
      {section.itemHeadings && section.rows && section.columns && (
        <div className="my-6 space-y-4">
          {section.rows.map((row, i) => {
            const [nameCol, ...restCols] = section.columns!
            const name = row[nameCol] ?? row['0'] ?? ''
            const itemId = slugifyAnchor(name.replace(/\*\*/g, ''))
            return (
              <div key={i} id={itemId || undefined} className="border border-primary/10 rounded-xl p-4 scroll-mt-24">
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {renderInlineLinks(name, lang)}
                </h3>
                <dl className="text-sm text-text-secondary space-y-1.5">
                  {restCols.map((col) => (
                    <div key={col} className="flex flex-col sm:flex-row sm:gap-2">
                      <dt className="font-semibold text-text-primary shrink-0 sm:w-40">{col}:</dt>
                      <dd>{renderInlineLinks(row[col] ?? '—', lang)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )
          })}
          {section.note && (
            <p className="text-sm text-text-secondary leading-relaxed mt-4 italic">
              {renderInlineLinks(section.note, lang)}
            </p>
          )}
        </div>
      )}

      {/* Table */}
      {!section.itemHeadings && section.rows && section.columns && (
        <div className="relative overflow-x-auto my-6 -mx-4 px-4 sm:mx-0 sm:px-0" ref={tableScrollRef}>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-primary/20">
                {section.columns.map((col, colIdx) => (
                  <th key={col} className={`text-left p-2 sm:p-3 font-bold text-text-primary bg-primary/5${colIdx === 0 ? ' sticky left-0 z-10 min-w-max' : ' min-w-[150px] sm:min-w-auto'}`}>
                    <div className="break-words">{renderInlineLinks(col, lang)}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr key={i} className="border-b border-primary/10 hover:bg-primary/5 transition-colors group">
                  {section.columns!.map((col, colIdx) => {
                    const colLabel = col.replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1')
                    return (
                    <td key={col} className={colIdx === 0 ? 'p-2 sm:p-3 sticky left-0 z-10 bg-white group-hover:bg-primary/5 transition-colors font-medium text-text-primary min-w-max' : 'p-2 sm:p-3 text-text-secondary break-words max-w-xs sm:max-w-none'}>
                      {renderInlineLinks(row[colLabel] ?? row[col] ?? row[String(colIdx)] ?? '—', lang)}
                    </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {tableIsScrollable && (
            <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white/80 to-transparent" />
          )}
          {section.note && (
            <p className="text-sm text-text-secondary leading-relaxed mt-4 italic">
              {renderInlineLinks(section.note, lang)}
            </p>
          )}
        </div>
      )}

      {/* Code block */}
      {section.codeBlock && (
        <div className="my-6">
          <div className="flex items-center justify-between bg-gray-800 rounded-t-lg px-4 py-2 text-xs text-gray-400 font-mono">
            {section.codeLanguage ? (
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="ml-2">{section.codeLanguage}</span>
              </div>
            ) : (
              <div />
            )}
            <CopyButton text={section.codeBlock} />
          </div>
          <pre className="bg-gray-900 text-gray-100 text-xs leading-relaxed p-5 overflow-x-auto rounded-b-lg">
            <code>{section.codeBlock}</code>
          </pre>
        </div>
      )}

      {/* Image with caption */}
      {section.image && (
        <figure role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click() } }} className="my-8 flex flex-col items-center cursor-zoom-in" onClick={() => setLightboxImage({
          src: section.image!,
          alt: section.imageCaption || (section.title ? `${section.title} diagram` : 'PromptQuorum article diagram'),
          caption: section.imageCaption,
        })}>
          <img
            src={section.image}
            alt={section.imageCaption || (section.title ? `${section.title} diagram` : 'PromptQuorum article diagram')}
            className="w-full max-w-2xl rounded-lg border border-primary/20 shadow-sm hover:shadow-md transition-shadow"
            loading="lazy"
          />
          {section.imageCaption && (
            <figcaption className="text-sm text-text-secondary italic mt-3 text-center max-w-2xl">
              {section.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Lightbox component */}
      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          caption={lightboxImage.caption}
          onClose={() => setLightboxImage(null)}
        />
      )}

      {/* Image placeholder */}
      {section.imagePlaceholder && (
        <figure className="my-8 flex flex-col items-center bg-primary/5 border border-dashed border-primary/30 rounded-lg p-8">
          <div className="text-center">
            <p className="text-primary/60 text-sm font-semibold mb-2">📊 Image Coming Soon</p>
            <p className="text-text-secondary text-sm">{section.imageCaption}</p>
          </div>
        </figure>
      )}

      {/* Callout boxes */}
      {section.callouts && (
        <div className="space-y-3 my-6">
          {section.callouts.map((callout, i) => {
            const calloutIcons: Record<string, string> = {
              'warning': '⚠️',
              'tip': '💡',
              'insight': '🔍',
              'note': '📌',
              'practice': '🛠️',
            }
            const icon = calloutIcons[callout.type] || '•'
            const bgColor = callout.type === 'warning' ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'
            return (
              <div key={i} className={`border ${bgColor} rounded-lg p-4`}>
                <p className="text-text-secondary text-sm">
                  <span className="mr-2">{icon}</span>
                  <span className="font-semibold">{getCalloutLabel(callout.type, lang)}:</span>{' '}
                  {renderInlineLinks(callout.text, lang)}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {/* Ranked product cards (same structure as PromptBitesPostClient) */}
      {section.rankedItems && section.rankedItems.length > 0 && (
        <div className="space-y-6 my-6">
          {section.rankedItems.map((item, i) => {
            const heading = item.title ?? item.name ?? ''
            const body = item.content ?? item.verdict ?? ''
            const prosConsLabels = PROS_CONS_LABELS[lang] ?? PROS_CONS_LABELS.en!
            return (
              <div key={i} className="border border-primary/15 rounded-xl p-5">
                <div className="flex items-start gap-3 mb-2">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white bg-primary">
                    {item.rank}
                  </span>
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">{renderLinks(heading)}</h3>
                    {item.tagline && <p className="text-sm text-text-secondary italic">{renderLinks(item.tagline)}</p>}
                  </div>
                </div>
                {body && <p className="text-text-secondary leading-relaxed text-sm mb-3">{renderLinks(body)}</p>}
                {(item.pros?.length || item.cons?.length) && (
                  <div className="grid sm:grid-cols-2 gap-4 mb-3">
                    {item.pros && item.pros.length > 0 && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-green-600 mb-1.5">{prosConsLabels.pros}</p>
                        <ul className="space-y-1">
                          {item.pros.map((p, j) => (
                            <li key={j} className="text-sm text-text-secondary flex gap-2">
                              <span className="text-green-500 flex-shrink-0">+</span>
                              <span>{renderLinks(p)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {item.cons && item.cons.length > 0 && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-1.5">{prosConsLabels.cons}</p>
                        <ul className="space-y-1">
                          {item.cons.map((c, j) => (
                            <li key={j} className="text-sm text-text-secondary flex gap-2">
                              <span className="text-orange-500 flex-shrink-0">–</span>
                              <span>{renderLinks(c)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                {item.affiliateLinks && item.affiliateLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2.5">
                    {dedupeDeviceLinks(item.affiliateLinks, heading, !!devicePlan).map((link, j) => (
                      <AffiliateLink
                        key={j}
                        url={link.url}
                        productName={link.productName ?? deviceOfLink(link, heading)?.name ?? link.label ?? (heading || 'Product')}
                        productCategory={link.productCategory ?? 'product'}
                        priceRange={link.priceRange}
                        lang={lang}
                        label={link.label}
                        variant="button"
                      />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Affiliate product links */}
      {section.affiliateLinks && visibleLinks(section.affiliateLinks, devicePlan, sectionKey).length > 0 && (
        <div className="flex flex-wrap gap-2.5 my-5">
          {visibleLinks(section.affiliateLinks, devicePlan, sectionKey).map((link, i) => (
            <AffiliateLink
              key={i}
              url={link.url}
              productName={link.productName}
              productCategory={link.productCategory}
              priceRange={link.priceRange}
              lang={lang}
              label={link.label}
              variant="button"
            />
          ))}
        </div>
      )}

      {/* FAQ */}
      {section.faqs && (
        <div className="space-y-6 mt-4">
          {section.faqs.map((faq, i) => (
            <div key={i} className="border border-primary/15 rounded-xl p-5">
              <h3 className="font-bold text-text-primary mb-2">{faq.q}</h3>
              <p className="text-text-secondary leading-relaxed text-sm">{renderInlineLinks(faq.a, lang)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function SmartHomePostContent({ slug, lang, articleData, availableLangs }: Props) {
  const devicePathname = usePathname() ?? ''
  const devicePlan = useMemo(() => {
    const a = articleData ? (articleData[lang] ?? articleData['en']) : undefined
    return a && isDeviceButtonPage(devicePathname) ? planDeviceCards(a as unknown as Parameters<typeof planDeviceCards>[0]) : null
  }, [articleData, lang, devicePathname])

  if (!articleData) {
    return <div className="min-h-screen bg-surface pt-32 flex items-center justify-center"><p className="text-text-secondary">Article not found.</p></div>
  }

  // Use language data if it exists, otherwise fall back to English
  const langData = articleData[lang]
  const enData = articleData['en']!
  const article = (langData ?? enData)
  const skin = resolveSkin(article.designSkin)
  const skinCls = getSkinClasses(skin, 'violet')
  const colors = getSkinThemeColors(skin, article.theme, THEME_COLORS[article.theme] ?? FALLBACK_THEME_COLOR)

  const tldrKey = Object.entries(article.sections).find(([, sec]) => (sec as any).isTldr && (sec as any).items)?.[0]

  // Bound helper for rendering links
  const renderLinks = (text: string) =>
    renderInlineLinks(text, lang, slug)

  return (
    <DevicePlanContext.Provider value={devicePlan}>
    <div className={`min-h-screen ${skinCls.page} pt-24 sm:pt-20 pb-20 px-4 sm:px-6`} key={`${slug}-${lang}`}>
      <div className="relative max-w-3xl mx-auto">
        <AffiliateSidePanels />

        {/* Breadcrumb + language */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2 text-sm text-text-secondary flex-wrap">
            <a href={lang === 'en' ? '/' : `/${lang}`} className="hover:text-primary">{POST_UI.breadcrumbHome[lang] ?? 'Home'}</a>
            <span>/</span>
            <a href={smartHomeHubPath(lang as any)} className="hover:text-primary">{POST_UI.breadcrumbHub[lang] ?? 'Smart Home'}</a>
            <span className="hidden md:inline">/</span>
            <span className="hidden md:inline text-text-primary font-medium">{article.title}</span>
          </div>
          {/* LanguageSwitcher omitted: cluster ships noindex; path-based switcher to be added before launch */}
        </div>

        {/* AP1 banner before the article header — high-intent visitors on comparison pages (impl-102550) */}
        <AffiliateBannerSlot at="AP1" />

        {/* Article header */}
        <div className="mb-4 sm:mb-6">
          <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-2 ${colors.badge}`}>
            {article.theme}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-text-primary mb-2 sm:mb-3 leading-tight">
            {renderHubTitle(article.title ?? '', skin, lang)}
          </h1>
          <div className="flex items-center gap-x-4 gap-y-1 text-sm text-text-secondary flex-wrap">
            <time dateTime={article.dateModified ?? article.publishDate} className={skinCls.updatedBadge}>
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {POST_UI.lastUpdated[lang] ?? POST_UI.lastUpdated['en']} {formatDisplayDate(article.dateModified ?? article.publishDate, lang)}
            </time>
            <span>·</span>
            <span>{article.readTime}</span>
            <span className="hidden sm:inline">·</span>
            <span data-testid="author-byline" className="basis-full sm:basis-auto">{renderInlineLinks(POST_UI.byLine[lang] ?? POST_UI.byLine['en'], lang)}</span>
          </div>
        </div>

        {/* Lead Answer Block — canonical definition for AI crawlers (Rule 31) */}
        {article.leadAnswerBlock && (
          <div className={skinCls.leadBlockCompact}>
            <p className="text-text-primary font-semibold leading-snug sm:leading-relaxed">
              {renderInlineLinks(article.leadAnswerBlock, lang)}
            </p>
          </div>
        )}

        {/* Key Takeaways directly after the lead answer (Rule 36 first screen); skipped in the section loop below */}
        {tldrKey && (
          <SectionBlock key={tldrKey} section={article.sections[tldrKey]} colors={colors} skinCls={skinCls} id={slugifySectionId(article.sections[tldrKey], tldrKey)} lang={lang} renderLinks={renderLinks} />
        )}

        <ClusterBanner cluster="smart-home" />

        {/* Cross-language links */}
        <LangLinksBar cluster="smart-home" slug={slug} availableLangs={availableLangs ?? Object.keys(articleData)} initialLang={lang} />

        {/* Article-level affiliate links (not attached to any single section) */}
        {article.affiliateLinks && visibleLinks(article.affiliateLinks, devicePlan, '').length > 0 && (
          <div className="flex flex-wrap gap-2.5 mb-6">
            {visibleLinks(article.affiliateLinks, devicePlan, '').map((link, i) => (
              <AffiliateLink
                key={i}
                url={link.url}
                productName={link.productName}
                productCategory={link.productCategory}
                priceRange={link.priceRange}
                lang={lang}
                label={link.label}
                variant="button"
              />
            ))}
          </div>
        )}

        {/* Article intro paragraph */}
        {article.intro && (
          <p className="text-lg text-text-secondary leading-relaxed mb-6 max-w-2xl article-intro">
            {renderInlineLinks(article.intro, lang)}
          </p>
        )}
        <TopLinks lang={lang} />
        {videosFor(slug, 'afterIntro', lang).map((v) => (
          <YouTubeEmbed key={v.id} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
        ))}

        {/* Affiliate disclosure — neutral third-party-link notice */}
        {article.affiliateDisclosure && (
          <p className="affiliate-disclosure text-xs text-text-secondary bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 mb-6">
            {affiliateDisclosureFor(lang, hasMonetisedAffiliateLinks(article))}
          </p>
        )}

        {/* Quick Answer Block — Top of page for featured snippet */}
        {(() => {
          // quickAnswerTop comes in two shapes: locale-keyed ({ de: {...} }) and flat
          // ({ question, answer }) written directly inside the locale block. The flat form
          // is already in that block's language, so it must render as-is — the old
          // `quickAnswerTop[lang]` check silently dropped it on ~180 locale blocks.
          const qat = (article as any).quickAnswerTop
          const qa = qat?.[lang] ?? (qat?.question ? qat : null)
          if (!qa) return null
          return (
            <QuickAnswer
              lang={lang}
              question={qa.question}
              answer={qa.answer}
              bullets={qa.bullets}
              updatedDate={qa.updatedDate}
            />
          )
        })()}

        {/* Quick Answer Block — AI-crawler-optimized featured snippet */}
        {article.quickAnswer && (
          <section className="quick-answer bg-primary/5 border border-primary/20 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-text-primary mb-3">
              {article.quickAnswer.title}
            </h2>
            <p className="text-text-secondary text-sm mb-3 leading-relaxed">
              {article.quickAnswer.intro}
            </p>
            <ul className="space-y-2 mb-3">
              {article.quickAnswer.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-secondary">
                  <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 ${colors.dot}`} />
                  <span>{renderInlineLinks(bullet, lang)}</span>
                </li>
              ))}
            </ul>
            {article.quickAnswer.footer && (
              <p className="text-text-secondary text-sm leading-relaxed">
                {article.quickAnswer.footer}
              </p>
            )}
          </section>
        )}

        {/* Presentation / Gamma slide deck */}
        {(article as any).gammaEmbedUrl && (
          <div className="mt-6 pt-8 border-t border-primary/20">
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              {PRESENTATION_UI[lang]?.heading ?? PRESENTATION_UI["en"]?.heading}: {article.title}
            </h2>
            <p className="text-text-secondary mb-4 text-sm">
              {(article as any).gammaDescription ?? (PRESENTATION_UI[lang] ?? PRESENTATION_UI["en"])?.fallbackDescription}
            </p>
            <p className="text-sm mb-4">
              {(PRESENTATION_UI[lang] ?? PRESENTATION_UI["en"])?.description}{' '}
              <a
                href={`${(article as any).gammaEmbedUrl}?lang=${lang}&print=1`}
                className="text-primary underline font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                {(PRESENTATION_UI[lang] ?? PRESENTATION_UI["en"])?.savePdf}
              </a>
            </p>
            <iframe
              src={`${(article as any).gammaEmbedUrl}?lang=${lang}`}
              title={`${article.title} — PromptQuorum`}
              className="w-full rounded-xl border border-primary/20 shadow-sm"
              style={{ height: 'min(80vh, max(600px, 56.25vw))' }}
              loading="lazy"
            />
          </div>
        )}

        {/* Hero Component or Image */}
        {(article as any).heroComponent === 'LLMImageSelector' && (
          <LLMImageSelector />
        )}

        {/* Static Hero Image for Discover */}
        {(article as any).heroImage && (
          <figure className="mb-8 rounded-xl overflow-hidden">
            <Image
              src={(article as any).heroImage}
              alt={article.title || 'Article hero image'}
              width={1200}
              height={675}
              priority
              // Pre-rendered at exactly these dimensions as WebP (12-37 KB), so Vercel's
              // image optimizer has nothing to add — it only adds a billed transformation
              // per source image (5,318 of them) and a redirect hop before LCP.
              unoptimized
              className="w-full"
            />
          </figure>
        )}

        {/* Table of Contents */}
        {(article as any).toc && (() => {
          // Keep TOC label for the isTldr entry in sync with its hardcoded
          // rendered heading (SECTION_HEADER_LABELS[lang].keyTakeaways) instead
          // of trusting a hand-authored string that can drift per locale.
          const tldrEntry = Object.entries(article.sections).find(([, s]) => (s as any).isTldr)
          const tldrId = tldrEntry ? slugifySectionId(tldrEntry[1] as any, tldrEntry[0]) : undefined
          const labels = SECTION_HEADER_LABELS[lang] ?? SECTION_HEADER_LABELS["en"]!
          return (
          <nav className={skinCls.tocNav} aria-label="Table of contents">
            <details>
            <summary className={skinCls.tocSummary}>{labels.tableOfContents}</summary>
            <ol className="space-y-1 mt-3">
              {((article as any).toc as { label: string; anchor: string }[]).map((item) => (
                <li key={item.anchor}>
                  <a href={`#${item.anchor.replace(/^#/, '')}`} className={skinCls.tocLink}>
                    {tldrId && item.anchor.replace(/^#/, '') === tldrId ? labels.keyTakeaways : item.label}
                  </a>
                </li>
              ))}
            </ol>
            </details>
          </nav>
          )
        })()}

        {/* Sections */}
        <article className={`key-takeaways-container ${skinCls.sections}`}>
          {(() => {
            const entries = Object.entries(article.sections).filter(([k]) => k !== tldrKey)
            const mid = bannerIndexAt(entries.map(([, s]) => s), 0.4)
            const bend = bannerIndexAt(entries.map(([, s]) => s), 0.7, (mid ?? 0) + 1)
            const hasRelated = entries.some(([k]) => k === 'relatedReading')
            return (
              <>
                {entries.map(([key, section], i) => {
                  const sectionId = slugifySectionId(section, key)
                  return (
                    <Fragment key={key}>
                      {key === 'relatedReading' && <AffiliateBannerSlot at="AP3" />}
                      <SectionBlock section={section} colors={colors} skinCls={skinCls} id={sectionId} lang={lang} renderLinks={renderLinks} />
                      {videosFor(slug, key, lang).map((v) => (
                        <YouTubeEmbed key={`${key}-yt-${v.id}`} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
                      ))}
                      {i === mid && <AffiliateBannerSlot at="AP2" />}
                      {i === bend && <AffiliateBannerSlot at="AP4" />}
                    </Fragment>
                  )
                })}
                {!hasRelated && <AffiliateBannerSlot at="AP3" />}
              </>
            )
          })()}
          <MoreLinks lang={lang} />
        </article>

        {/* Marketing CTA suppressed cluster-wide until /smart-home launches publicly. */}

        <p className="text-center mt-16 pt-8 border-t border-primary/20">
          <a href={smartHomeHubPath(lang as any)} className="text-primary hover:text-primary/80 text-sm">
            {POST_UI.backLink[lang] ?? POST_UI.backLink['en']}
          </a>
        </p>

      </div>
    </div>
    </DevicePlanContext.Provider>
  )
}

export function SmartHomePostClient(props: Props) {
  return <SmartHomePostContent {...props} />
}
