'use client'

// Power Local LLM article renderer.
// Forked from LocalLLMsPostClient for the path-based-locale cluster.
// Differences:
//   - `lang` is a REQUIRED prop (resolved server-side from the URL path); no useLang() call.
//   - Sibling links use path-based URLs (/de/power-local-llm/...) not query params.
//   - articleData is resolved server-side (page.tsx) and passed as a required prop —
//     this component never imports the powerLLMContent barrel.
//   - LanguageSwitcher omitted in this iteration; cluster ships noindex until launch.

import { MoreLinks, TopLinks } from '@/components/TopLinks'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { TrackedYouTubeIframe } from '@/components/TrackedYouTubeIframe'
import { whyItMattersLabel } from '@/lib/whyItMattersLabel'
import { videosFor } from '@/lib/videos/registry'
import { VideoBlock } from '@/components/VideoBlock'
import { LocaleVideos } from '@/components/LocaleVideos'
import { localeVideos } from '@/lib/videos/locale-videos'
import { DIRECTORY_VIDEOS } from '@/data/site-videos'
import { PilotPromoSlot } from '@/components/promo/PilotPromoSlot'
import { AdTestSlot } from '@/components/promo/AdTestSlot'
import { bannerIndexAt } from '@/lib/affiliate-banners/lookup'
import { AffiliateBannerSlot } from '@/components/affiliate-banner/AffiliateBannerSlot'
import { AcademyBannerSlot, AcademyBannerPanels } from '@/components/academy-banner/AcademyBanner'
import { AskHansBannerSlot, AskHansBannerPanels } from '@/components/ask-hans-banner/AskHansBanner'
import { AffiliateSidePanels } from '@/components/affiliate-banner/AffiliateBanner'
import { promoMidArticleIndex } from '@/lib/promo/config'
import { useState, useRef, useEffect, useMemo, Fragment } from 'react'
import { ClusterBanner } from '@/components/ClusterBanner'
import { AppLink as Link } from '@/components/AppLink'
import Image from 'next/image'
import type { Language } from '@/lib/blog/blogContent'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import type { LLMSection, LLMArticle } from '@/lib/local-llms/types'
import { powerLLMHubPath, powerLLMArticlePath } from '@/lib/power-local-llm/metadata-helpers'
import { LangLinksBar } from '@/components/LangLinksBar'
import { LLMImageSelector } from '@/components/local-llms/LLMImageSelector'
import { AffiliateLink } from '@/components/AffiliateLink'
import { DevicePlanContext, DevicePlaced, useDevicePlan } from '@/components/DeviceCard'
import { dedupeDeviceLinks, deviceOfLink, isDeviceButtonPage, planDeviceCards, visibleLinks } from '@/lib/device-links'
import { usePathname } from 'next/navigation'
import { AffiliateLinkGroup } from '@/components/AffiliateLinkGroup'
import { PictureButtonsContext } from '@/components/PictureButtonsContext'
import { affiliateDisclosureFor, hasMonetisedAffiliateLinks, SPONSORED_LABEL } from '@/lib/tracking/affiliate'
import { VramCalculator } from '@/components/VramCalculator'
import dynamic from 'next/dynamic'
import { RobotInferenceBudgetCalculator } from '@/components/RobotInferenceBudgetCalculator'
import { EdgeVideoBandwidthCalculator } from '@/components/EdgeVideoBandwidthCalculator'
import { ShadowAiExposureAssessment } from '@/components/ShadowAiExposureAssessment'
import { AgentBlastRadiusCalculator } from '@/components/AgentBlastRadiusCalculator'
import { IpRiskTriageMatrix } from '@/components/IpRiskTriageMatrix'
import { renderHubTitle } from '@/components/article-skin/HubTitle'
import { resolveSkin, getSkinClasses, getSkinThemeColors, type SkinClasses } from '@/components/article-skin/skin'
import { CategoryCompareTable } from '@/components/CategoryCompareTable'
import type { CategoryCompareData } from '@/lib/power-local-llm/compare-data'
import { StateAiLawApplicabilityChecker } from '@/components/StateAiLawApplicabilityChecker'
import { QuickAnswer } from '@/components/QuickAnswer'
import { DataDisclaimer } from '@/components/DataDisclaimer'
import { parseContentBlocks } from '@/lib/parseContentBlocks'
import { slugifySectionId, slugifyAnchor } from '@/lib/sectionAnchor'
import { ImageLightbox } from '@/components/ImageLightbox'
import { CopyButton } from '@/components/CopyButton'
import toolArticleIndex from '@/generated/tool-article-index.json'
import { getCalloutLabel } from '@/lib/calloutLabels'
import { StarIcon } from '@/components/local-ai-directory/icons'
import type { DirectoryLink } from '@/lib/power-local-llm/directory-link'
import { DirectoryBlock } from '@/components/local-ai-directory/DirectoryBlock'
import { AppLanguageFactsBox } from '@/components/local-ai-directory/AppLanguageFactsBox'
import type { AppLanguageFacts } from '@/lib/power-local-llm/app-language-facts'
import { DirectoryHero } from '@/components/local-ai-directory/DirectoryHero'
import { DirectoryPopupLoader } from '@/components/local-ai-directory/DirectoryPopupLoader'
import { ReaderPromptLoader } from '@/components/reader-prompt/ReaderPromptLoader'
import type { DirectoryFunnelData } from '@/lib/power-local-llm/directory-funnel'
import { t as directoryT, type DirUi } from '@/components/local-ai-directory/directory-ui-client'

// Lazy-loaded, client-only: EdgeHardwareSelector is a self-contained,
// below-the-fold interactive widget (its own Jetson/hardware-tier table
// data + a small UI dictionary, no props, no SEO-relevant text) that most
// visitors on the 27 routes sharing this file's chunk never open. `ssr:
// false` is safe here — nothing in it is crawler-relevant content that
// needs to exist in the initial server-rendered HTML.
const EdgeHardwareSelector = dynamic(
  () => import('@/components/EdgeHardwareSelector').then((mod) => mod.EdgeHardwareSelector),
  { ssr: false, loading: () => <div className="my-8 h-48 animate-pulse rounded-xl bg-gray-100" /> }
)

type ToolArticleEntry = { cluster: string; slug: string; title: string; url: string; dateModified: string | null; tier: 'about' | 'mentioned' }
type ToolArticleIndex = Record<string, { articles: ToolArticleEntry[]; totalCount: number; capped: boolean }>

interface Props {
  /** Links to newer reviews in the same category (server-resolved, see lib/power-local-llm/inbound-links.ts). */
  inboundLinks?: { heading: string; items: { href: string; label: string }[] }
  slug: string
  lang: Language
  articleData: Partial<Record<Language, LLMArticle>>
  /** Locales this article exists in. Passed explicitly because `articleData` is
   *  narrowed to the rendered locale (see src/lib/narrowArticleData.ts). */
  availableLangs?: string[]
  /**
   * Slug-specific escape hatch used ONLY by `local-llm-software-directory-2026`
   * (see page-helpers.tsx `buildArticlePageElement`) to swap the 13 tool-listing
   * sections for the interactive `DirectoryClient` hub while keeping every other
   * section (key-takeaways, how-current, sources, faq, related-reading) rendering
   * through the normal `SectionBlock` path below, unchanged. Undefined for every
   * other article, so this prop never alters any other article's output.
   */
  directorySlot?: { sectionKeys: string[]; element: React.ReactNode; toolCount: number }
  /**
   * Set when this article is a dedicated FeatureAppPost review whose subject
   * (matched via the ToolRecord's `reviewSlug`) has an active
   * `founderReviewedDate` — see page-helpers.tsx `buildArticlePageElement`.
   * Renders the same fact-check credit shown on the tool's directory tile/
   * drawer (ToolCard.tsx/ToolDrawer.tsx), self-expiring on the same schedule.
   */
  founderReviewed?: { appName: string; date: string; dates?: string[] }
  /** Maintenance warning for stale apps this article covers (owner rule 2026-10-16); built server-side by getStaleBanner(). */
  staleBanner?: { label: string; body: string }
  /** Languages and smallest LLM of the reviewed app; undefined when the tile has no data. */
  appLanguageFacts?: AppLanguageFacts
  /**
   * Resolved server-side via directory-i18n.ts's `resolveAll(lang)` (see
   * page-helpers.tsx) — only used for the `founderReviewed` banner's two
   * strings above. Keeps the full 9-language directory-i18n dictionary out
   * of this client bundle (shared across all power-local-llm/directory
   * routes) even though this file only ever needs two of its keys.
   */
  ui: DirUi
  /**
   * Set only on a category comparison article (see CATEGORY_COMPARE_ARTICLE in
   * apps/compare-schema.ts): the tool-record-derived comparison data rendered by any
   * section whose `component` is 'CategoryCompareTable'.
   */
  compareData?: CategoryCompareData
  /** App pages: published user feedback and the feedback box (server-rendered, see app-feedback/FeedbackSection). */
  feedbackSlot?: React.ReactNode
  /**
   * Set only on a tool's dedicated review: the category guide it belongs to plus a few
   * same-segment sibling reviews (page-helpers.tsx, via getCategoryLinksForReview).
   */
  categoryLinks?: {
    guides: { label: string; slug: string | null }[]
    siblings: { name: string; reviewPath: string }[]
    ui: { blockTitle: string; blockComparedIn: string; blockCategory: string; blockAlsoReviewed: string }
  }
  /**
   * Set only on a tool's dedicated review (page-helpers.tsx, via
   * buildDirectoryFunnel): the pre-resolved data for the two "Part of the Local
   * AI Directory" blocks (after Quick Answer, before Related Reading). Undefined
   * on every non-review article, which therefore renders no block.
   */
  directoryFunnel?: DirectoryFunnelData
  /** Short link to the directory on selected guides (see review-page-props.ts). */
  directoryLink?: DirectoryLink
}

// Section header translations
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

// Post UI translations
const POST_UI: Record<string, Record<string, string>> = {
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
  // "Articles about {tool} ({count})" — collapsible disclosure label above the
  // related-articles list in each directory item-heading card. {tool} and
  // {count} are replaced at render time.
  articlesAbout: {
    en: 'Articles about {tool} ({count})',
    de: 'Artikel über {tool} ({count})',
    fr: 'Articles sur {tool} ({count})',
    ja: '{tool}に関する記事（{count}件）',
    zh: '关于{tool}的文章（{count}篇）',
    es: 'Artículos sobre {tool} ({count})',
    pt: 'Artigos sobre {tool} ({count})',
    ar: 'مقالات حول {tool} ({count})',
    ko: '{tool} 관련 문서 ({count}개)',
  },
  articlesAboutUpdated: {
    en: 'Updated',
    de: 'Aktualisiert',
    fr: 'Mis à jour',
    ja: '更新日',
    zh: '更新于',
    es: 'Actualizado',
    pt: 'Atualizado',
    ar: 'محدَّث',
    ko: '업데이트',
  },
  articlesAboutMore: {
    en: '+{count} more not shown',
    de: '+{count} weitere nicht angezeigt',
    fr: '+{count} autres non affichés',
    ja: 'さらに{count}件（非表示）',
    zh: '另有{count}篇未显示',
    es: '+{count} más no mostrados',
    pt: '+{count} mais não exibidos',
    ar: '+{count} أخرى غير معروضة',
    ko: '표시되지 않은 {count}개 더보기',
  },
  // Tier-2-only summary label (no Tier-1 "about" matches for this tool) —
  // "Also mentioned in {tool} (N)". Used as the <summary> when there is
  // nothing substantive to head the disclosure with.
  articlesMentionedIn: {
    en: 'Also mentioned in {tool} ({count})',
    de: 'Auch erwähnt in {tool} ({count})',
    fr: 'Également mentionné dans {tool} ({count})',
    ja: '{tool}にも言及（{count}件）',
    zh: '也提及{tool}（{count}篇）',
    es: 'También mencionado en {tool} ({count})',
    pt: 'Também mencionado em {tool} ({count})',
    ar: 'مذكور أيضًا في {tool} ({count})',
    ko: '{tool}에도 언급됨 ({count}개)',
  },
  // Sub-header used inside the disclosure when Tier-1 ("about") matches are
  // also present, so the tool name isn't repeated a second time.
  articlesMentionedInHeader: {
    en: 'Also mentioned in:',
    de: 'Auch erwähnt in:',
    fr: 'Également mentionné dans :',
    ja: 'その他の言及:',
    zh: '其他提及：',
    es: 'También mencionado en:',
    pt: 'Também mencionado em:',
    ar: 'مذكور أيضًا في:',
    ko: '기타 언급:',
  },
  ctaText: {
    en: 'Run PromptQuorum with a local LLM, your own API keys, or both — you pick the backend.',
    de: 'Nutzen Sie PromptQuorum mit einem lokalen LLM, eigenen API-Schlüsseln oder beidem — Sie wählen das Backend.',
    fr: 'Utilisez PromptQuorum avec un LLM local, vos propres clés API, ou les deux — vous choisissez le backend.',
    ja: 'ローカルLLM、独自のAPIキー、またはその両方でPromptQuorumを使用できます — バックエンドはあなたが選択します。',
    zh: '使用本地LLM、您自己的API密钥或两者运行PromptQuorum — 您来决定使用哪个后端。',
    es: 'Usa PromptQuorum con un LLM local, tus propias claves de API o ambos — tú eliges el backend.',
    pt: 'Use o PromptQuorum com um LLM local, suas próprias chaves de API ou ambos — você escolhe o backend.',
    ar: 'استخدم PromptQuorum مع نموذج LLM محلي أو مفاتيح API الخاصة بك أو كليهما — أنت تختار الخادم الخلفي.',
    ko: '로컬 LLM, 직접 보유한 API 키 또는 둘 다로 PromptQuorum을 실행하십시오 — 백엔드를 직접 선택하십시오.',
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
    en: '← Back to Power Local LLM',
    de: '← Zurück zu Lokale LLMs Pro',
    fr: '← Retour aux LLM locaux avancés',
    ja: '← ローカルLLM活用 に戻る',
    zh: '← 返回 本地LLM进阶',
    es: '← Volver a LLM locales avanzados',
    pt: '← Voltar para LLMs locais avançados',
    ar: '← العودة إلى LLM المحلية المتقدمة',
    ko: '← 고급 로컬 LLM으로 돌아가기',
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
    en: 'Power Local LLM',
    de: 'Lokale LLMs Pro',
    fr: 'LLM locaux avancés',
    ja: 'ローカルLLM活用',
    zh: '本地LLM进阶',
    es: 'LLM locales avanzados',
    pt: 'LLMs locais avançados',
    ar: 'LLM المحلية المتقدمة',
    ko: '고급 로컬 LLM',
  },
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
  // Explains the "Stars" column in tool comparison tables — shown via an (i) tooltip
  // next to the column header. Star counts only exist for GitHub-hosted projects, so
  // the column is blank for tools without a public GitHub repo.
  githubStarsTooltip: {
    en: 'GitHub stars: how many GitHub users have bookmarked this repository — a rough popularity signal. Only available for tools hosted on GitHub.',
    de: 'GitHub-Sterne: wie viele GitHub-Nutzer dieses Repository favorisiert haben — ein grober Beliebtheitsindikator. Nur für Tools mit einem öffentlichen GitHub-Repository verfügbar.',
    fr: 'Étoiles GitHub : nombre d\'utilisateurs GitHub ayant mis ce dépôt en favori — un indicateur approximatif de popularité. Disponible uniquement pour les outils hébergés sur GitHub.',
    ja: 'GitHubスター：このリポジトリをブックマークしたGitHubユーザー数を示す、大まかな人気の指標です。GitHubで公開されているツールにのみ表示されます。',
    zh: 'GitHub 星标：收藏该仓库的 GitHub 用户数量，是一个大致的受欢迎程度指标。仅适用于托管在 GitHub 上的工具。',
    es: 'Estrellas de GitHub: cuántos usuarios de GitHub han marcado este repositorio como favorito — una señal aproximada de popularidad. Solo disponible para herramientas alojadas en GitHub.',
    pt: 'Estrelas do GitHub: quantos usuários do GitHub marcaram este repositório como favorito — um indicador aproximado de popularidade. Disponível apenas para ferramentas hospedadas no GitHub.',
    ar: 'نجوم GitHub: عدد مستخدمي GitHub الذين أضافوا هذا المستودع إلى المفضلة — مؤشر تقريبي على الشعبية. متاح فقط للأدوات المستضافة على GitHub.',
    ko: 'GitHub 스타: 이 저장소를 즐겨찾기한 GitHub 사용자 수 — 대략적인 인기 지표입니다. GitHub에서 호스팅되는 도구에만 표시됩니다.',
  },
}

// Column header labels (across all 9 locales) that mark the GitHub star-count
// column in tool comparison tables — used to attach the "what is a GitHub star"
// tooltip and to suppress the placeholder dash when a tool has no GitHub repo.
const STAR_COLUMN_LABELS = new Set([
  'Stars', 'Sterne', 'Étoiles', 'Estrellas', 'Estrelas', '星标', 'スター', 'النجوم', '스타',
])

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
// (HUB_THEMES in src/lib/power-local-llm/page-helpers.tsx) so the article
// badge matches the hub category badge for that cluster.
const THEME_COLORS: Record<string, { dot: string; badge: string }> = {
  // Cluster category themes (Cat 0–7) — match hub colors
  'Overview & Reference':           { dot: 'bg-slate-400',    badge: 'bg-slate-50 text-slate-700 border border-slate-200' },
  'Easiest Desktop Apps':           { dot: 'bg-blue-400',     badge: 'bg-blue-50 text-blue-700 border border-blue-200' },
  'RAG & Document Chat':            { dot: 'bg-emerald-400',  badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  'Coding Assistants':              { dot: 'bg-purple-400',   badge: 'bg-purple-50 text-purple-700 border border-purple-200' },
  'Local AI Agents & Tool Use':     { dot: 'bg-orange-400',   badge: 'bg-orange-50 text-orange-700 border border-orange-200' },
  'Creative & Roleplay':            { dot: 'bg-rose-400',     badge: 'bg-rose-50 text-rose-700 border border-rose-200' },
  'Mobile & Edge LLMs':             { dot: 'bg-cyan-400',     badge: 'bg-cyan-50 text-cyan-700 border border-cyan-200' },
  'Productivity & Knowledge Tools': { dot: 'bg-amber-400',    badge: 'bg-amber-50 text-amber-700 border border-amber-200' },
  'Voice, Speech & Multimodal':     { dot: 'bg-violet-400',   badge: 'bg-violet-50 text-violet-700 border border-violet-200' },
  'Image & Video Generation':       { dot: 'bg-pink-400',     badge: 'bg-pink-50 text-pink-700 border border-pink-200' },
  // Legacy themes retained for back-compat with any article still using them
  'Best Models':                    { dot: 'bg-emerald-400',  badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  'Hardware & Performance':         { dot: 'bg-orange-400',   badge: 'bg-orange-50 text-orange-700 border border-orange-200' },
  'Advanced Techniques':            { dot: 'bg-rose-400',     badge: 'bg-rose-50 text-rose-700 border border-rose-200' },
  'Enterprise':                     { dot: 'bg-amber-400',    badge: 'bg-amber-50 text-amber-700 border border-amber-200' },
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

// Links to vendors that gave PromptQuorum free access or other material
// benefits carry rel="sponsored nofollow" (see the page's disclosureNote).
const SPONSORED_HOSTS = ['aquavoice.com']
const externalRel = (url: string) =>
  SPONSORED_HOSTS.some((h) => url.includes(h))
    ? 'sponsored nofollow noopener noreferrer'
    : 'noopener noreferrer'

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
              rel={externalRel(seg)}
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
  // Split backtick code spans FIRST so brackets inside code (`pkg[extra]`)
  // are never cut by the markdown-link split below.
  const codeSegments = text.split(/(`[^`]+`)/g)
  return codeSegments.map((cs, ci) => {
    if (cs.startsWith('`') && cs.endsWith('`') && cs.length > 2) {
      return (
        <code key={ci} className="bg-gray-100 text-text-primary px-1 py-0.5 rounded text-sm font-mono break-all">
          {cs.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={ci}>{renderLinksOutsideCode(cs, lang, slug)}</Fragment>
  })
}

function renderLinksOutsideCode(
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
            rel={externalRel(url)}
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
              <th key={i} className="border border-gray-300 px-4 py-2 text-left font-semibold text-text-primary break-words min-w-[150px] sm:min-w-auto">
                {renderLinks(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dataRows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {row.map((cell, j) => (
                <td key={j} className="border border-gray-300 px-4 py-2 text-text-secondary break-words max-w-xs sm:max-w-none">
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

// Collapsible "Articles about {tool}" disclosure rendered below each
// software-directory item-heading card (see local-llm-software-directory-2026.ts).
// Data is generated at build time by scripts/generate-tool-article-index.mjs
// (src/generated/tool-article-index.json) — matched articles are always the
// EN edition (first-pass scope, see TASK-related-articles-block.md Step 5).
function RelatedArticlesDisclosure({ toolName, lang, pageSlug }: { toolName: string; lang: Language; pageSlug?: string }) {
  const entry = (toolArticleIndex as ToolArticleIndex)[toolName]
  if (!entry || entry.articles.length === 0) return null

  // A page must never list itself ("Return Editor Review" under PrivateGPT on the Return Editor
  // review). The index stores canonical, unprefixed URLs, so compare on the URL.
  const ownUrl = pageSlug ? `/power-local-llm/${pageSlug}` : null
  const articles = ownUrl ? entry.articles.filter((a) => a.url !== ownUrl) : entry.articles
  const hidden = entry.articles.length - articles.length
  if (articles.length === 0) return null

  const about = articles.filter((a) => a.tier === 'about')
  const mentioned = articles.filter((a) => a.tier === 'mentioned')
  const hasAbout = about.length > 0

  const summaryTemplate = hasAbout
    ? (POST_UI.articlesAbout[lang] ?? POST_UI.articlesAbout['en'])
    : (POST_UI.articlesMentionedIn[lang] ?? POST_UI.articlesMentionedIn['en'])
  const summaryCount = hasAbout ? about.length : mentioned.length
  const label = summaryTemplate.replace('{tool}', toolName).replace('{count}', String(summaryCount))

  const updatedLabel = POST_UI.articlesAboutUpdated[lang] ?? POST_UI.articlesAboutUpdated['en']
  const moreTemplate = POST_UI.articlesAboutMore[lang] ?? POST_UI.articlesAboutMore['en']
  const mentionedInHeader = POST_UI.articlesMentionedInHeader[lang] ?? POST_UI.articlesMentionedInHeader['en']

  // tool-article-index.json only ever emits an unprefixed English path (the
  // generator has no concept of locale), so every entry's `url` needs the
  // viewer's own locale prefix added here — otherwise "related articles"
  // always navigates to the English edition regardless of which locale this
  // page itself is rendering (reported 2026-09-13, same root cause as the
  // directory's ArticlesBlock.tsx and reviewLinks.ts).
  const localize = (url: string) => (lang === 'en' ? url : `/${lang}${url}`)

  const renderList = (articles: ToolArticleEntry[]) => (
    <ul className="mt-2 space-y-1.5 text-sm">
      {articles.map((a) => (
        <li key={`${a.cluster}/${a.slug}`} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
          <Link href={localize(a.url)} className="text-primary hover:underline">{a.title}</Link>
          {a.dateModified && (
            <span className="text-xs text-text-secondary shrink-0">
              {updatedLabel} {formatDisplayDate(a.dateModified, lang)}
            </span>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <details className="mt-3 group">
      <summary className="cursor-pointer text-sm font-semibold text-primary select-none">
        {label}
      </summary>
      {hasAbout && renderList(about)}
      {mentioned.length > 0 && (
        <>
          <p className={hasAbout ? 'mt-3 text-xs font-semibold text-text-secondary uppercase tracking-wide' : 'sr-only'}>
            {mentionedInHeader}
          </p>
          {renderList(mentioned)}
        </>
      )}
      {entry.capped && (
        <p className="mt-1.5 text-xs text-text-secondary italic">
          {moreTemplate.replace('{count}', String(entry.totalCount - hidden - articles.length))}
        </p>
      )}
    </details>
  )
}

function SectionBlock({ section, colors, skinCls, id, lang, renderLinks, compareData, pageSlug }: { section: LLMSection; colors: { dot: string; badge: string }; skinCls: SkinClasses; id?: string; lang: Language; renderLinks: (text: string) => React.ReactNode; compareData?: CategoryCompareData; pageSlug?: string }) {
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
      className={(section.highlight || section.sponsoredSlot) ? 'mt-8 sponsored-slot rounded-xl border border-primary/30 bg-primary/5 p-5' : section.isTldr ? 'mt-2' : 'mt-8'}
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
        <div className={skinCls.tldrBoxCompact}>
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

      {/* "From the Maker" — a founder/maintainer-supplied quote, given a distinct
          testimonial-card treatment (accent border, quote mark, visible attribution)
          instead of blending into plain body paragraphs like every other section.
          Previously this content and its `note` attribution rendered as generic text
          with no visual signal that it was first-person maker content, not PromptQuorum
          editorial. Detected by section id so it applies to every FeatureAppPost that
          has this section, not just one article. */}
      {section.id === 'from-the-maker' && section.content && (() => {
        const paragraphs = Array.isArray(section.content) ? section.content : [section.content]
        const [introPara, ...quoteParas] = paragraphs
        return (
          <div className="my-6 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-5 sm:p-6">
            {introPara && (
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                {renderLinks(introPara)}
              </p>
            )}
            {quoteParas.length > 0 && (
              <div className="relative pl-6 sm:pl-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 32"
                  className="absolute left-0 top-0 w-5 h-5 sm:w-6 sm:h-6 text-primary/40 fill-current"
                >
                  <path d="M10 8C5.5 8 2 11.6 2 16.2c0 4 2.9 6.8 6.4 6.8 2.9 0 5-2.1 5-4.8 0-2.5-1.8-4.4-4.2-4.4-.4 0-.8.1-1.1.2.3-2.6 2.6-4.7 5.4-5V6C13.5 6 10 6.4 10 8Zm16 0c-4.5 0-8 3.6-8 8.2 0 4 2.9 6.8 6.4 6.8 2.9 0 5-2.1 5-4.8 0-2.5-1.8-4.4-4.2-4.4-.4 0-.8.1-1.1.2.3-2.6 2.6-4.7 5.4-5V6C29.5 6 26 6.4 26 8Z" />
                </svg>
                <div className="space-y-4">
                  {quoteParas.map((para, i) => (
                    <p key={i} className="text-text-primary leading-relaxed italic">
                      {renderLinks(para)}
                    </p>
                  ))}
                </div>
              </div>
            )}
            {section.note && (
              <p className="mt-5 pl-6 sm:pl-8 text-sm font-bold text-primary not-italic">
                {renderInlineLinks(section.note, lang)}
              </p>
            )}
          </div>
        )
      })()}

      {/* Regular content paragraphs or markdown tables */}
      {section.content && !section.isTldr && section.id !== 'from-the-maker' && (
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
      {section.component === 'CategoryCompareTable' && compareData && <CategoryCompareTable data={compareData} lang={lang} />}
      {section.component === 'VramCalculator' && (
        <div className="my-8">
          <VramCalculator />
        </div>
      )}
      {section.component === 'ShadowAiExposureAssessment' && (
        <div className="my-8">
          <ShadowAiExposureAssessment />
        </div>
      )}
      {section.component === 'AgentBlastRadiusCalculator' && (
        <div className="my-8">
          <AgentBlastRadiusCalculator />
        </div>
      )}
      {section.component === 'IpRiskTriageMatrix' && (
        <div className="my-8">
          <IpRiskTriageMatrix />
        </div>
      )}
      {section.component === 'StateAiLawApplicabilityChecker' && (
        <div className="my-8">
          <StateAiLawApplicabilityChecker />
        </div>
      )}

      {section.component === 'EdgeHardwareSelector' && (
        <div className="my-8">
          <EdgeHardwareSelector />
        </div>
      )}

      {section.component === 'RobotInferenceBudgetCalculator' && (
        <div className="my-8">
          <RobotInferenceBudgetCalculator />
        </div>
      )}

      {section.component === 'EdgeVideoBandwidthCalculator' && (
        <div className="my-8">
          <EdgeVideoBandwidthCalculator />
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

      {/* Bullet list */}
      {!section.isTldr && section.items && (
        <ul className="space-y-3 my-4">
          {section.items.map((item, i) => (
            <Fragment key={i}>
              <li className="flex gap-3 text-text-secondary">
                <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${colors.dot}`} />
                <span className="leading-relaxed">{renderInlineLinks(item, lang)}</span>
              </li>
              <DevicePlaced sectionKey={sectionKey} kind="bullet" a={i} lang={lang} as="li" />
            </Fragment>
          ))}
        </ul>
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

      {/* Subsections — grouped title + content/list/steps/providers/details/table within one section */}
      {section.subsections && (
        <div className="space-y-6 my-4">
          {section.subsections.map((sub, i) => (
            <div key={i}>
              {sub.title && (
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {renderInlineLinks(sub.title, lang)}
                </h3>
              )}
              {(sub.content || sub.text) && (
                <p className="text-text-secondary leading-relaxed">
                  {renderInlineLinks(sub.content ?? sub.text ?? '', lang)}
                </p>
              )}
              {sub.list && (
                <ul className="space-y-1.5 mt-2">
                  {sub.list.map((item, j) => (
                    <li key={j} className="flex gap-3 text-text-secondary">
                      <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${colors.dot}`} />
                      <span className="leading-relaxed">{renderInlineLinks(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sub.steps && (
                <ol className="list-decimal ml-5 space-y-1.5 mt-2 text-text-secondary">
                  {sub.steps.map((step, j) => (
                    <li key={j} className="leading-relaxed">{renderInlineLinks(step, lang)}</li>
                  ))}
                </ol>
              )}
              {sub.providers && (
                <ul className="flex flex-wrap gap-2 mt-2">
                  {sub.providers.map((p, j) => (
                    <li key={j} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              {sub.details && (
                <dl className="text-sm text-text-secondary space-y-1.5 mt-2">
                  {Object.entries(sub.details).map(([k, v]) => (
                    <div key={k} className="flex flex-col sm:flex-row sm:gap-2">
                      <dt className="font-semibold text-text-primary shrink-0 sm:w-32">{k}:</dt>
                      <dd>{renderInlineLinks(v, lang)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {sub.columns && sub.rows && (
                <div className="overflow-x-auto mt-2">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b-2 border-primary/20">
                        {sub.columns.map((col) => (
                          <th key={col} className="text-left p-2 font-bold text-text-primary bg-primary/5">{renderInlineLinks(col, lang)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sub.rows.map((row, ri) => (
                        <tr key={ri} className="border-b border-primary/10">
                          {sub.columns!.map((col) => (
                            <td key={col} className="p-2 text-text-secondary">{renderInlineLinks(row[col] ?? '—', lang)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Item-heading list — each row gets its own H3 (e.g. per-tool directory entries) */}
      {section.itemHeadings && section.rows && section.columns && (
        <div className="my-6 space-y-4">
          {section.rows.map((row, i) => {
            const [nameCol, ...restCols] = section.columns!
            const name = row[nameCol] ?? row['0'] ?? ''
            // Plain text of the name: link markup (hand-authored or added by competitor-links.ts)
            // must not leak into the anchor id or the related-articles lookup.
            const plainName = name.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '')
            const itemId = slugifyAnchor(plainName)
            return (
              <div key={i} id={itemId || undefined} className="border border-primary/10 rounded-xl p-4 scroll-mt-24">
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {renderInlineLinks(name, lang)}
                </h3>
                <dl className="text-sm text-text-secondary space-y-1.5">
                  {restCols.map((col) => {
                    const isStarCol = STAR_COLUMN_LABELS.has(col)
                    if (isStarCol && !row[col]) return null
                    return (
                      <div key={col} className="flex flex-col sm:flex-row sm:gap-2">
                        <dt className="font-semibold text-text-primary shrink-0 sm:w-24">
                          {col}
                          {isStarCol && (
                            <span
                              className="ml-1 inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-text-secondary/40 text-[9px] font-normal text-text-secondary align-middle cursor-help"
                              title={(POST_UI.githubStarsTooltip?.[lang] ?? POST_UI.githubStarsTooltip?.en)!}
                            >
                              i
                            </span>
                          )}
                          :
                        </dt>
                        <dd>{renderInlineLinks(row[col] ?? '—', lang)}</dd>
                      </div>
                    )
                  })}
                </dl>
                <RelatedArticlesDisclosure toolName={plainName} lang={lang} pageSlug={pageSlug} />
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
        <div className="relative overflow-x-auto my-6" ref={tableScrollRef}>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-primary/20">
                {section.columns.map((col, colIdx) => {
                  const colLabel = col.replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1')
                  return (
                  <th key={col} className={`text-left p-2 sm:p-3 font-bold text-text-primary bg-primary/5${colIdx === 0 ? ' sticky left-0 z-10 min-w-max' : ' min-w-[150px] sm:min-w-auto'}`}>
                    <div className="break-words">{renderInlineLinks(col, lang)}</div>
                    {STAR_COLUMN_LABELS.has(colLabel) && (
                      <span
                        className="ml-1 inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-text-secondary/40 text-[9px] font-normal text-text-secondary align-middle cursor-help"
                        title={(POST_UI.githubStarsTooltip?.[lang] ?? POST_UI.githubStarsTooltip?.en)!}
                      >
                        i
                      </span>
                    )}
                  </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr key={i} className="border-b border-primary/10 hover:bg-primary/5 transition-colors group">
                  {section.columns!.map((col, colIdx) => {
                    const colLabel = col.replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1')
                    const value = row[colLabel] ?? row[col] ?? row[String(colIdx)]
                    if (!value && STAR_COLUMN_LABELS.has(colLabel)) {
                      return (
                        <td key={col} className="p-2 sm:p-3 text-text-secondary" />
                      )
                    }
                    return (
                      <td key={col} className={colIdx === 0 ? 'p-2 sm:p-3 sticky left-0 z-10 bg-white group-hover:bg-primary/5 transition-colors font-medium text-text-primary min-w-max' : 'p-2 sm:p-3 text-text-secondary break-words max-w-xs sm:max-w-none'}>
                        {renderInlineLinks(value ?? '—', lang)}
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

      {/* "Compare in directory" under a review's competitor/comparison table or list (competitor-links.ts) */}
      {section.directoryCompare && (
        <p className="my-3 text-sm">
          <Link
            href={section.directoryCompare.href}
            className="font-medium text-primary underline underline-offset-2 hover:no-underline"
            data-directory-compare
          >
            {section.directoryCompare.label}
            <span aria-hidden="true" className="ms-1 inline-block rtl:rotate-180">→</span>
          </Link>
        </p>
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

      {/* YouTube embed (opt-in via section.youtubeUrl; privacy-enhanced domain, lazy-loaded) */}
      {section.youtubeUrl && (
        <div className="my-8">
          <div className="relative w-full overflow-hidden rounded-lg shadow-md bg-black" style={{ paddingBottom: '56.25%' }}>
            <TrackedYouTubeIframe
              src={section.youtubeUrl.replace('youtube.com/watch?v=', 'youtube-nocookie.com/embed/').split('&')[0]}
              title={section.title ? `${section.title} (video)` : 'Video'}
              className="absolute top-0 left-0 w-full h-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      )}

      {/* Image with caption */}
      {section.image && (
        <figure role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click() } }} className="my-8 flex flex-col items-center cursor-zoom-in" onClick={() => setLightboxImage({
          src: section.image!,
          alt: section.imageAlt || section.imageCaption || (section.title ? `${section.title} diagram` : 'PromptQuorum article diagram'),
          caption: section.imageCaption,
        })}>
          <img
            src={section.image}
            alt={section.imageAlt || section.imageCaption || (section.title ? `${section.title} diagram` : 'PromptQuorum article diagram')}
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

      {/* Affiliate product links */}
      {section.affiliateLinks && visibleLinks(section.affiliateLinks, devicePlan, sectionKey).length > 0 && (
        <AffiliateLinkGroup links={visibleLinks(section.affiliateLinks, devicePlan, sectionKey)} lang={lang} ownSectionId={section.id} />
      )}

      {/* Ranked buying-guide items */}
      {section.rankedItems && section.rankedItems.length > 0 && (
        <div className="space-y-6 my-6">
          {section.rankedItems.map((item, i) => {
            const heading = item.title ?? item.name ?? ''
            const body = item.content ?? item.verdict ?? ''
            const prosConsLabels = PROS_CONS_LABELS[lang] ?? PROS_CONS_LABELS.en!
            return (
              <div key={i} className="border border-primary/15 rounded-xl p-5">
                <div className="flex items-start gap-3 mb-2">
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white ${colors.dot}`}>
                    {item.rank}
                  </span>
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">{renderInlineLinks(heading, lang)}</h3>
                    {item.tagline && (
                      <p className="text-sm text-text-secondary italic">{renderInlineLinks(item.tagline, lang)}</p>
                    )}
                  </div>
                </div>
                {body && (
                  <p className="text-text-secondary leading-relaxed text-sm mb-3">{renderInlineLinks(body, lang)}</p>
                )}
                {(item.pros?.length || item.cons?.length) && (
                  <div className="grid sm:grid-cols-2 gap-4 mb-3">
                    {item.pros && item.pros.length > 0 && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-green-600 mb-1.5">{prosConsLabels.pros}</p>
                        <ul className="space-y-1">
                          {item.pros.map((p, j) => (
                            <li key={j} className="text-sm text-text-secondary flex gap-2">
                              <span className="text-green-500 flex-shrink-0">+</span>
                              <span>{renderInlineLinks(p, lang)}</span>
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
                              <span>{renderInlineLinks(c, lang)}</span>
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

function PowerLocalLLMPostContent({ slug, lang, ui, articleData, availableLangs, directorySlot, founderReviewed, staleBanner, appLanguageFacts, compareData, categoryLinks, inboundLinks, directoryFunnel, directoryLink, feedbackSlot }: Props) {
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

  // Bound helper for rendering links
  const renderLinks = (text: string) =>
    renderInlineLinks(text, lang, slug)

  // Local AI App Directory page redesign (docs/local-ai/page-redesign-v2.md
  // §4 step 2): `directorySlot` is only ever passed for
  // local-llm-software-directory-2026 (see page-helpers.tsx), so its
  // presence is this page's identity check. Everything gated on
  // `isDirectoryPage` below is scoped to that one slug — no other
  // power-local-llm article's layout changes.
  const isDirectoryPage = !!directorySlot
  // The hero shows the short intro; the longer answer-first block (most non-EN locales) stays visible below it.
  const directoryLeadIsSeparate = isDirectoryPage && (article.leadAnswerBlock?.length ?? 0) > (article.intro?.length ?? 0) * 1.5

  // Rule 36 first screen: Key Takeaways render directly after the lead answer, so the loop below skips it.
  const tldrKey = isDirectoryPage ? undefined : Object.entries(article.sections).find(([, sec]) => (sec as any).isTldr && (sec as any).items)?.[0]

  const updatedBadge = (
    <time dateTime={article.dateModified ?? article.publishDate} className={isDirectoryPage ? 'inline-flex items-center gap-1.5 border px-2.5 py-0.5 rounded-full text-xs font-semibold bg-hub-new-tint border-hub-new-edge text-hub-new-ink' : skinCls.updatedBadge}>
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
      {POST_UI.lastUpdated[lang] ?? POST_UI.lastUpdated['en']} {formatDisplayDate(article.dateModified ?? article.publishDate, lang)}
    </time>
  )

  return (
    <DevicePlanContext.Provider value={devicePlan}>
    <div className={isDirectoryPage ? 'min-h-screen bg-white pb-20' : `min-h-screen ${skinCls.page} pt-24 sm:pt-20 pb-20 px-4 sm:px-6`} key={`${slug}-${lang}`}>
      {/* Directory page: hub-style hero in place of the plain article header (see DirectoryHero). */}
      {isDirectoryPage && directorySlot && (
        <DirectoryHero
          ui={ui}
          title={article.title ?? ''}
          lead={renderInlineLinks(article.intro ?? article.leadAnswerBlock ?? '', lang)}
          toolCount={directorySlot.toolCount}
          breadcrumb={
            <>
              <a href={lang === 'en' ? '/' : `/${lang}`} className="hover:underline">{POST_UI.breadcrumbHome[lang] ?? 'Home'}</a>
              <span aria-hidden="true"> &nbsp;/&nbsp; </span>
              <span aria-current="page">{ui.heroPill}</span>
            </>
          }
          meta={
            <>
              {updatedBadge}
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span data-testid="author-byline">{renderInlineLinks(POST_UI.byLine[lang] ?? POST_UI.byLine['en'], lang)}</span>
            </>
          }
        />
      )}
      <div className={isDirectoryPage ? 'relative max-w-3xl mx-auto px-4 sm:px-6 pt-10' : 'relative max-w-3xl mx-auto'}>
        <AffiliateSidePanels />
        <AcademyBannerPanels />
        <AskHansBannerPanels />
        <PilotPromoSlot at="P4" />

        {/* Breadcrumb + language */}
        {!isDirectoryPage && (
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2 text-sm text-text-secondary flex-wrap">
            <a href={lang === 'en' ? '/' : `/${lang}`} className="hover:text-primary">{POST_UI.breadcrumbHome[lang] ?? 'Home'}</a>
            <span>/</span>
            {!isDirectoryPage && (
              <>
                <a href={powerLLMHubPath(lang as any)} className="hover:text-primary">{POST_UI.breadcrumbHub[lang] ?? 'Power Local LLM'}</a>
                <span className="hidden md:inline">/</span>
              </>
            )}
            <span className="hidden md:inline text-text-primary font-medium">{article.title}</span>
          </div>
          {/* LanguageSwitcher omitted: cluster ships noindex; path-based switcher to be added before launch */}
        </div>
        )}

        {/* Article header (cluster banner moved below Key Takeaways: Rule 36 first screen) */}
        {!isDirectoryPage && (
        <div className="mb-4 sm:mb-6">
          <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-2 ${colors.badge}`}>
            {article.theme}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-text-primary mb-2 sm:mb-3 leading-tight">
            {renderHubTitle(article.title ?? '', skin, lang)}
          </h1>
          <div className="flex items-center gap-x-4 gap-y-1 text-sm text-text-secondary flex-wrap">
            <time dateTime={article.dateModified ?? article.publishDate} className={isDirectoryPage ? 'inline-flex items-center gap-1.5 border px-2.5 py-0.5 rounded-full text-xs font-semibold bg-hub-new-tint border-hub-new-edge text-hub-new-ink' : skinCls.updatedBadge}>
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
        )}

        <AffiliateBannerSlot at="AP1" />
        <AcademyBannerSlot placement="top" />
        <AskHansBannerSlot placement="top" />

        {/* Lead Answer Block — canonical definition for AI crawlers (Rule 31) */}
        {(!isDirectoryPage || directoryLeadIsSeparate) && article.leadAnswerBlock && (
          <div className={isDirectoryPage ? 'mb-8 rounded-2xl border border-hub-azure-edge bg-hub-azure-tint px-5 py-4' : skinCls.leadBlockCompact}>
            <p className={isDirectoryPage ? 'text-[15px] text-text-primary leading-relaxed' : 'text-[15px] sm:text-base text-text-primary font-semibold leading-snug sm:leading-relaxed'}>
              {renderInlineLinks(article.leadAnswerBlock, lang)}
            </p>
          </div>
        )}

        {/* Key Takeaways directly after the lead answer (Rule 36 first screen); skipped in the section loop below */}
        {tldrKey && (
          <SectionBlock key={tldrKey} section={article.sections[tldrKey]!} colors={colors} skinCls={skinCls} id={slugifySectionId(article.sections[tldrKey]!, tldrKey)} lang={lang} renderLinks={renderLinks} compareData={compareData} pageSlug={slug} />
        )}

        {!isDirectoryPage && <ClusterBanner cluster="power-local-llm" />}

        {/* Cross-language links */}
        <LangLinksBar cluster={isDirectoryPage ? 'directory' : 'power-local-llm'} slug={isDirectoryPage ? '' : slug} availableLangs={availableLangs ?? Object.keys(articleData)} initialLang={lang} />

        {/* Founder-reviewed fact-check credit — mirrors the badge/banner shown on
            this tool's directory tile/drawer (ToolCard.tsx/ToolDrawer.tsx),
            surfaced here too since this article IS that tool's dedicated review. */}
        {staleBanner && (
          <div role="alert" className="flex items-start gap-2 rounded-xl border-2 border-red-600 bg-red-50 p-4 mb-6">
            <p className="text-sm text-red-900">
              <span className="font-extrabold uppercase tracking-wide">{staleBanner.label}</span> {staleBanner.body}
            </p>
          </div>
        )}

        {founderReviewed && (
          <div className="flex items-start gap-2 rounded-xl border-2 border-amber-500 bg-amber-100 p-3 mb-6">
            <StarIcon className="h-4 w-4 mt-0.5 shrink-0 fill-amber-600 text-amber-600" />
            <p className="text-xs text-amber-900">
              <span className="font-extrabold uppercase tracking-wide">{directoryT('founderReviewedBannerLabel', ui)}</span>{' '}
              {directoryT('founderReviewedBannerBodyTemplate', ui, { name: founderReviewed.appName })}
              {founderReviewed.dates && founderReviewed.dates.length > 1 && (
                <>
                  {' '}
                  {directoryT('founderReviewedAgainTemplate', ui, {
                    count: founderReviewed.dates.length,
                    dates: founderReviewed.dates.map((d) => formatDisplayDate(d, lang)).join(', '),
                  })}
                </>
              )}
            </p>
          </div>
        )}

        {appLanguageFacts && <AppLanguageFactsBox facts={appLanguageFacts} />}

        {/* Two-way link to this tool's category comparison guide + sibling reviews (English pages only:
            the block's copy is not translated yet). */}
        {categoryLinks && (
          <aside className="mb-6 rounded-xl border border-tone-action-edge bg-tone-action p-4 text-sm">
            <p className="font-bold text-text-primary mb-1">{categoryLinks.ui.blockTitle}</p>
            <p className="text-text-secondary">
              {categoryLinks.guides.map((g, gi) => (
                <span key={g.label}>
                  {gi > 0 && ' · '}
                  {g.slug ? (
                    <>
                      {gi === 0 && <>{categoryLinks.ui.blockComparedIn}{' '}</>}
                      <Link href={`${lang === 'en' ? '' : `/${lang}`}/power-local-llm/${g.slug}`} className="font-semibold text-primary hover:underline">
                        {g.label}
                      </Link>
                    </>
                  ) : (
                    <>{categoryLinks.ui.blockCategory}: {g.label}</>
                  )}
                </span>
              ))}
              {'.'}
              {categoryLinks.siblings.length > 0 && (
                <>
                  {' '}
                  {categoryLinks.ui.blockAlsoReviewed}:{' '}
                  {categoryLinks.siblings.map((sib, i) => (
                    <span key={sib.reviewPath}>
                      {i > 0 && ', '}
                      <Link href={`${lang === 'en' ? '' : `/${lang}`}${sib.reviewPath}`} className="text-primary hover:underline">
                        {sib.name}
                      </Link>
                    </span>
                  ))}
                  .
                </>
              )}
            </p>
          </aside>
        )}

        {/* Article intro paragraph */}
        {!isDirectoryPage && article.intro && (
          <p className="text-lg text-text-secondary leading-relaxed mb-6 max-w-2xl article-intro">
            {renderInlineLinks(article.intro, lang)}
          </p>
        )}
        <TopLinks lang={lang} />
        {videosFor(slug, 'afterIntro', lang).map((v) => (
          <YouTubeEmbed key={v.id} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
        ))}

        <LocaleVideos videoKey={isDirectoryPage ? 'directory' : slug} lang={lang} />

        {isDirectoryPage && !localeVideos('directory', lang).length && <VideoBlock videos={DIRECTORY_VIDEOS} lang={lang} className="mb-10" />}

        {/* Local AI App Directory: the interactive hub renders full-bleed
            directly under the header/intro, ahead of every other content
            block — the audit's "directory is the page" fix (page-redesign-v2.md
            §1 items #1-#2). */}
        {isDirectoryPage && directorySlot && (
          <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen">
            {directorySlot.element}
          </div>
        )}

        {/* Affiliate disclosure — neutral third-party-link notice */}
        {article.affiliateDisclosure && (
          <p className={`affiliate-disclosure text-xs text-text-secondary px-4 py-2.5 mb-6 ${isDirectoryPage ? 'bg-hub-violet-tint border border-hub-violet-edge rounded-[14px]' : 'bg-gray-50 border border-gray-200 rounded-lg'}`}>
            {affiliateDisclosureFor(lang, hasMonetisedAffiliateLinks(article))}
          </p>
        )}

        {/* Page-specific material-connection disclosure (e.g. free product access) */}
        {typeof (article as any).disclosureNote === 'string' && (
          <p className="disclosure-note text-sm text-text-primary bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6">
            {renderInlineLinks((article as any).disclosureNote, lang)}
          </p>
        )}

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

        {directoryFunnel && <DirectoryBlock data={directoryFunnel} position="start" />}
        {directoryLink && (
          <p className="mb-6 text-sm">
            <Link href={directoryLink.href} className="font-medium text-primary underline underline-offset-2 hover:no-underline">
              {directoryLink.label}
            </Link>
          </p>
        )}
        {directoryFunnel && <DirectoryPopupLoader popup={directoryFunnel.popup} dir={directoryFunnel.dir} />}
        {directoryFunnel?.appSlug && <ReaderPromptLoader app={directoryFunnel.appSlug} lang={lang} dir={directoryFunnel.dir} />}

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

        {/* Presentation / Gamma slide deck — suppressed on the directory page:
            a 14-slide carousel above the fold was audit item #9. A single
            reference-card link renders near the FAQ instead (see below). */}
        {!isDirectoryPage && (article as any).gammaEmbedUrl && (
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

        {/* Table of Contents — dropped on the directory page: the Layer
            filter in the hub above replaces it (audit item #8), and its
            anchors pointed at tool-listing sections that no longer render
            as their own headings once DirectoryClient took over. */}
        {!isDirectoryPage && (article as any).toc && (() => {
          // The isTldr section's *heading* is never the article's authored title —
          // it's hardcoded to SECTION_HEADER_LABELS[lang].keyTakeaways below (so
          // "TL;DR"/"Summary"/etc. never actually renders). A hand-authored TOC
          // label for that entry drifts from that hardcoded heading (confirmed
          // 2026-09-25 on 7 of 8 non-EN atlarix-review locales). Override it here
          // instead of relying on every article to hand-type the matching string.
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
        <PilotPromoSlot at="P1" />
        <AdTestSlot at="P1" />
        <PilotPromoSlot at="P5" />
        <article className={`key-takeaways-container ${skinCls.sections}`}>
          {(() => {
            // Directory page reorder (page-redesign-v2.md §2): Quick answer
            // (already rendered above) → Real-world stacks → How the layers
            // fit (the old "Key Takeaways" tldr section, folded in here
            // instead of duplicating the Quick answer box near the top) →
            // How current → Sources → FAQ → Related reading. Every other
            // power-local-llm article keeps the article's own natural
            // section order.
            const DIRECTORY_SECTION_ORDER = ['stacks', 'tldr', 'howCurrent', 'sources', 'faq', 'relatedReading']
            const entries = Object.entries(article.sections)
            const orderedEntries = isDirectoryPage
              ? [...entries].sort((a, b) => {
                  const ia = DIRECTORY_SECTION_ORDER.indexOf(a[0])
                  const ib = DIRECTORY_SECTION_ORDER.indexOf(b[0])
                  if (ia === -1 && ib === -1) return 0
                  if (ia === -1) return 1
                  if (ib === -1) return -1
                  return ia - ib
                })
              : entries

            const visibleKeys = orderedEntries.map(([k]) => k).filter((k) => k !== tldrKey && !directorySlot?.sectionKeys.includes(k))
            const mid = promoMidArticleIndex(visibleKeys.length)
            const visibleSections = orderedEntries.filter(([k]) => k !== tldrKey && !directorySlot?.sectionKeys.includes(k)).map(([, s]) => s)
            const bmid = bannerIndexAt(visibleSections, 0.4)
            const bend = bannerIndexAt(visibleSections, 0.7, (bmid ?? 0) + 1)
            const hasRelated = visibleKeys.includes('relatedReading')

            const rendered = orderedEntries.map(([key, section]) => {
              if (key === tldrKey) return null
              const sectionId = slugifySectionId(section, key)
              if (directorySlot?.sectionKeys.includes(key)) {
                // The interactive hub already rendered once, full-bleed,
                // right under the header (see isDirectoryPage block above).
                // These 13 tool-listing section keys still exist in the
                // article data but must not render a second time here.
                return null
              }
              const sectionEl = (
                <SectionBlock key={key} section={section} colors={colors} skinCls={skinCls} id={sectionId} lang={lang} renderLinks={renderLinks} compareData={compareData} pageSlug={slug} />
              )
              if (directoryFunnel && key === 'relatedReading') {
                return (
                  <Fragment key={key}>
                    <DirectoryBlock data={directoryFunnel} position="end" />
                    {sectionEl}
                  </Fragment>
                )
              }
              return sectionEl
            })
            // Pilot slots: P2 after ~40% of the visible sections, P3 before the related-reading section.
            return (
              <>
                {rendered.flatMap((el, i) => {
                  const key = orderedEntries[i][0]
                  const vi = visibleKeys.indexOf(key)
                  return [
                    key === 'relatedReading' ? <PilotPromoSlot key={`${key}-p3`} at="P3" /> : null,
                    key === 'relatedReading' ? <AffiliateBannerSlot key={`${key}-ap3`} at="AP3" /> : null,
                    key === 'relatedReading' ? <AdTestSlot key={`${key}-t3`} at="P3" /> : null,
                    el,
                    ...videosFor(slug, key, lang).map((v) => (
                      <YouTubeEmbed key={`${key}-yt-${v.id}`} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
                    )),
                    vi !== -1 && vi === mid ? <PilotPromoSlot key={`${key}-p2`} at="P2" /> : null,
                    vi !== -1 && vi === bmid ? <AffiliateBannerSlot key={`${key}-ap2`} at="AP2" /> : null,
                    vi !== -1 && vi === bmid ? <AcademyBannerSlot key={`${key}-ac40`} placement="mid40" /> : null,
                    vi !== -1 && vi === bmid ? <AskHansBannerSlot key={`${key}-ah40`} placement="mid40" /> : null,
                    vi !== -1 && vi === bend ? <AffiliateBannerSlot key={`${key}-ap4`} at="AP4" /> : null,
                    vi !== -1 && vi === bend ? <AcademyBannerSlot key={`${key}-ac70`} placement="mid70" /> : null,
                    vi !== -1 && vi === bend ? <AskHansBannerSlot key={`${key}-ah70`} placement="mid70" /> : null,
                    vi !== -1 && vi === mid ? <AdTestSlot key={`${key}-t2`} at="P2" /> : null,
                  ]
                })}
                {!hasRelated && <PilotPromoSlot at="P3" />}
                {!hasRelated && <AffiliateBannerSlot at="AP3" />}
                {!hasRelated && <AdTestSlot at="P3" />}
                {/* Reviews without a related-reading section still get the end block (category link). */}
                {!hasRelated && directoryFunnel && <DirectoryBlock data={directoryFunnel} position="end" />}
              </>
            )
          })()}
          {inboundLinks && (
            <section className="mt-10" aria-labelledby="inbound-links-heading">
              <h2 id="inbound-links-heading" className="text-xl font-bold text-text-primary mb-3">{inboundLinks.heading}</h2>
              <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {inboundLinks.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false} className="underline hover:text-primary">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <MoreLinks lang={lang} />
        </article>

        {feedbackSlot}

        {/* Internal next-step cards: keeps readers on-site after the last
            section. Data is per-locale in the article's `nextSteps` field
            (hrefs already carry the locale prefix). */}
        {(() => {
          const ns = (article as any).nextSteps as
            | { title: string; items: { title: string; description: string; href: string }[] }
            | undefined
          if (!ns || !ns.items?.length) return null
          return (
            <section className="mt-12 next-steps" aria-labelledby="next-steps-heading">
              <h2 id="next-steps-heading" className="text-xl font-bold text-text-primary mb-4">{ns.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {ns.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group block rounded-xl border border-primary/20 bg-primary/5 p-5 transition hover:border-primary/50 hover:bg-primary/10"
                  >
                    <span className="block font-semibold text-primary group-hover:underline">
                      {item.title} <span aria-hidden="true" className="inline-block rtl:rotate-180">→</span>
                    </span>
                    <span className="mt-1 block text-sm text-text-secondary">{item.description}</span>
                  </Link>
                ))}
              </div>
            </section>
          )
        })()}

        {/* Slide deck / PDF reference card — replaces the above-the-fold
            carousel (audit item #9) with the single download link the
            prototype uses instead. */}
        {isDirectoryPage && (article as any).gammaEmbedUrl && (
          <p className="text-sm text-text-secondary mt-8">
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
        )}

        {/* Data disclaimer — moved here from inside DirectoryClient so it
            renders once, at the end of the page, instead of mid-directory
            (page-redesign-v2.md §2's final "data disclaimer" block). */}
        {isDirectoryPage && (
          <div className="mt-8">
            <DataDisclaimer lang={lang} />
          </div>
        )}

        {/* Marketing CTA suppressed cluster-wide until /power-local-llm launches publicly. */}

        <p className="text-center mt-16 pt-8 border-t border-primary/20">
          <a href={powerLLMHubPath(lang as any)} className={isDirectoryPage ? 'text-hub-violet-ink hover:underline text-sm font-semibold' : 'text-primary hover:text-primary/80 text-sm'}>
            {POST_UI.backLink[lang] ?? POST_UI.backLink['en']}
          </a>
        </p>

      </div>
    </div>
    </DevicePlanContext.Provider>
  )
}

export function PowerLocalLLMPostClient(props: Props) {
  return (
    <PictureButtonsContext.Provider value={true}>
      <PowerLocalLLMPostContent {...props} />
    </PictureButtonsContext.Provider>
  )
}
