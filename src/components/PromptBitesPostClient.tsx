'use client'

import { MoreLinks, TopLinks } from '@/components/TopLinks'
import { useState, useMemo, Fragment } from 'react'
import { usePathname } from 'next/navigation'
import { AuthorByline } from '@/components/AuthorByline'
import { ClusterBanner } from '@/components/ClusterBanner'
import Image from 'next/image'
import { AppLink as Link } from '@/components/AppLink'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { LangLinksBar } from '@/components/LangLinksBar'
import { CopyButton } from '@/components/CopyButton'
import { AffiliateLink } from '@/components/AffiliateLink'
import { DevicePlanContext, DevicePlaced, useDevicePlan } from '@/components/DeviceCard'
import { dedupeDeviceLinks, deviceOfLink, isDeviceButtonPage, planDeviceCards, visibleLinks } from '@/lib/device-links'
import { PictureButtonsContext } from '@/components/PictureButtonsContext'
import { AffiliateCard, AffiliateLinkGroup, placeCards } from '@/components/AffiliateLinkGroup'
import { affiliateDisclosureFor, hasMonetisedAffiliateLinks } from '@/lib/tracking/affiliate'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMSection } from '@/lib/local-llms/types'
import type { PromptBiteArticle } from '@/lib/prompt-bites/types'
import { renderHubTitle } from '@/components/article-skin/HubTitle'
import { resolveSkin, getSkinClasses, type ArticleSkin } from '@/components/article-skin/skin'
import { bannerIndexAt, bannerMidIndex } from '@/lib/affiliate-banners/lookup'
import { AffiliateBannerSlot } from '@/components/affiliate-banner/AffiliateBannerSlot'
import { AcademyBannerSlot, AcademyBannerPanels } from '@/components/academy-banner/AcademyBanner'
import { AskHansBannerSlot, AskHansBannerPanels } from '@/components/ask-hans-banner/AskHansBanner'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { videosFor } from '@/lib/videos/registry'
import { AffiliateSidePanels } from '@/components/affiliate-banner/AffiliateBanner'

interface Props {
  slug: string
  lang: Language
  articleData: Partial<Record<Language, PromptBiteArticle>>
  /** Locales this article exists in. Passed explicitly because `articleData` is
   *  narrowed to the rendered locale (see src/lib/narrowArticleData.ts). */
  availableLangs?: string[]
  // Resolved server-side: sibling-bite slug -> localized title. Avoids the
  // client needing the full promptBitesContent barrel just to render a few
  // "related bites" link labels.
  siblingTitles?: Record<string, string>
}

function promptBitesHubHref(lang: Language): string {
  return lang === 'en' ? '/prompt-bites' : `/${lang}/prompt-bites`
}

const BREADCRUMB_LABELS: Partial<Record<Language, Record<string, string>>> = {
  en: { home: 'Home', hub: 'Prompt Bites' },
  de: { home: 'Startseite', hub: 'Prompt-Häppchen' },
  fr: { home: 'Accueil', hub: 'Prompts en bref' },
  ja: { home: 'ホーム', hub: 'プロンプト早わかり' },
  zh: { home: '主页', hub: '提示词速答' },
  es: { home: 'Inicio', hub: 'Prompts en breve' },
  pt: { home: 'Início', hub: 'Prompts em resumo' },
  ar: { home: 'الرئيسية', hub: 'لقطات سريعة' },
  ko: { home: '홈', hub: '프롬프트 요점' },
}

const BACK_LABEL: Partial<Record<Language, string>> = {
  en: '← Back to Prompt Bites',
  de: '← Zurück zu Prompt-Häppchen',
  fr: '← Retour aux Prompts en bref',
  ja: '← プロンプト早わかり に戻る',
  zh: '← 返回 提示词速答',
  es: '← Volver a Prompts en breve',
  pt: '← Voltar para Prompts em resumo',
  ar: '← العودة إلى لقطات سريعة',
  ko: '← 프롬프트 요점으로 돌아가기',
}

const QUICK_ANSWER_LABEL: Partial<Record<Language, string>> = {
  en: 'Quick Answer',
  de: 'Schnelle Antwort',
  fr: 'Réponse rapide',
  ja: 'クイック回答',
  zh: '快速回答',
  es: 'Respuesta rápida',
  pt: 'Resposta rápida', // VERIFY
  ar: 'إجابة سريعة',
  ko: '빠른 답변',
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

const UPDATED_LABEL: Partial<Record<Language, string>> = {
  en: 'Updated:',
  de: 'Aktualisiert:',
  fr: 'Mis à jour :',
  ja: '更新:',
  zh: '更新于:',
  es: 'Actualizado:',
  pt: 'Atualizado:', // VERIFY
  ar: 'تحديث:',
  ko: '업데이트:',
}

const KEY_TAKEAWAYS_LABEL: Partial<Record<Language, string>> = {
  en: 'Key Takeaways',
  de: 'Wichtigste Erkenntnisse',
  fr: 'Points clés',
  ja: '重要なポイント',
  zh: '关键要点',
  es: 'Conclusiones clave',
  pt: 'Principais conclusões',
  ar: 'النقاط الرئيسية',
  ko: '핵심 요점',
}

const GO_DEEPER_HEADING: Partial<Record<Language, string>> = {
  en: 'Want the full breakdown?',
  de: 'Den vollständigen Überblick?',
  fr: 'Vous voulez les détails complets ?',
  ja: '詳しく読みたいですか？',
  zh: '想了解完整详情？',
  es: '¿Quieres el desglose completo?',
  pt: 'Quer a análise completa?', // VERIFY
  ar: 'هل تريد الشرح الكامل؟',
  ko: '전체 설명이 필요하십니까?',
}

const READ_FULL_GUIDE: Partial<Record<Language, string>> = {
  en: 'Read the complete guide →',
  de: 'Die vollständige Anleitung lesen →',
  fr: 'Lire le guide complet →',
  ja: 'コンプリートガイドを読む →',
  zh: '阅读完整指南 →',
  es: 'Leer la guía completa →',
  pt: 'Ler o guia completo →', // VERIFY
  ar: 'اقرأ الدليل الكامل →',
  ko: '전체 가이드 읽기 →',
}

const RELATED_BITES_LABEL: Partial<Record<Language, string>> = {
  en: 'Related Prompt Bites',
  de: 'Verwandte Prompt Bites',
  fr: 'Prompt Bites associés',
  ja: '関連する Prompt Bites',
  zh: '相关 Prompt Bites',
  es: 'Prompt Bites relacionados',
  pt: 'Prompt Bites relacionados', // VERIFY
  ar: 'لقطات سريعة ذات صلة',
  ko: '관련 프롬프트 요점',
}

const SNIPPET_ONE_SENTENCE: Partial<Record<Language, string>> = {
  en: '📍 In One Sentence',
  de: '📍 In einem Satz',
  fr: '📍 En une phrase',
  ja: '📍 一文で説明',
  zh: '📍 简单一句话',
  es: '📍 En una frase',
  pt: '📍 Em uma frase',
  ar: '📍 بجملة واحدة',
  ko: '📍 한 문장으로',
}

const SNIPPET_PLAIN_TERMS: Partial<Record<Language, string>> = {
  en: '💬 In Plain Terms',
  de: '💬 In einfachen Worten',
  fr: '💬 En termes simples',
  ja: '💬 簡潔に説明',
  zh: '💬 简单来说',
  es: '💬 En términos simples',
  pt: '💬 Em termos simples',
  ar: '💬 بعبارات بسيطة',
  ko: '💬 쉽게 설명하면',
}

const EDUCATIONAL_LEVEL: Record<string, Partial<Record<Language, string>>> = {
  Beginner:     { en: 'Beginner',     de: 'Einsteiger',      fr: 'Débutant',      ja: '初級', zh: '初级', es: 'Principiante', pt: 'Iniciante',     ar: 'مبتدئ',  ko: '초보자' }, // VERIFY
  Intermediate: { en: 'Intermediate', de: 'Fortgeschritten', fr: 'Intermédiaire', ja: '中級', zh: '中级', es: 'Intermedio',    pt: 'Intermediário', ar: 'متوسط',  ko: '기초 이해' }, // VERIFY
  Advanced:     { en: 'Advanced',     de: 'Fortgeschritten+',fr: 'Avancé',        ja: '上級', zh: '高级', es: 'Avanzado',      pt: 'Avançado',      ar: 'متقدم',  ko: '고급' }, // VERIFY
}

function GoDeeper({ parentArticle, siblingBites, siblingTitles, lang }: {
  parentArticle?: string
  siblingBites?: string[]
  siblingTitles?: Record<string, string>
  lang: Language
}) {
  if (!parentArticle && (!siblingBites || siblingBites.length === 0)) return null
  const langPrefix = lang !== 'en' ? `/${lang}` : ''
  return (
    <div className="mt-10 border-t border-primary/10 pt-8 space-y-6">
      {parentArticle && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            {GO_DEEPER_HEADING[lang]}
          </p>
          <Link
            href={parentArticle.startsWith(`/${lang}/`) ? parentArticle : `${langPrefix}${parentArticle}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            {READ_FULL_GUIDE[lang]}
          </Link>
        </div>
      )}
      {siblingBites && siblingBites.length > 0 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">
            {RELATED_BITES_LABEL[lang]}
          </p>
          <ul className="space-y-2">
            {siblingBites.map((slug) => {
              const title = siblingTitles?.[slug] ?? slug
              return (
                <li key={slug}>
                  <Link
                    href={`${langPrefix}/prompt-bites/${slug}`}
                    className="flex gap-2 text-sm text-text-secondary hover:text-primary transition-colors"
                  >
                    <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                    <span>{title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

// Internal links (starting with "/") need the current locale's path prefix —
// this article's own markdown never carries it (matching every other
// cluster's hand-authored content), and unlike the other 5 clusters'
// markdown renderers (see PowerLocalLLMPostClient.tsx's
// renderInlineLinksNoBold), this one had never applied it at all, so every
// internal link in a non-English prompt-bites page silently opened the
// English edition regardless of which locale page it appeared on (found
// 2026-09-13 auditing the same bug class in the directory's review links).
// External links (http/https) and same-page anchors (#...) are left as-is.
function localizeHref(url: string, lang: Language): string {
  if (lang === 'en' || !url.startsWith('/') || /^\/(de|fr|ja|zh|es|pt|ar|ko)([\/#?]|$)/.test(url)) return url
  if (url.includes('#')) {
    const [basePath, anchor] = url.split('#')
    return `/${lang}${basePath}#${anchor}`
  }
  return `/${lang}${url}`
}

function mdLinksToHtml(text: string, lang: Language): string {
  return text
    .replace(/`([^`\n]+)`/g, (_m, code: string) => `<code class="bg-gray-100 text-text-primary px-1 py-0.5 rounded text-sm font-mono break-all">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`)
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      (_match, label: string, url: string) => `<a href="${localizeHref(url, lang)}" class="text-primary hover:underline">${label}</a>`
    )
    .replace(
      /\*\*([^*]+)\*\*/g,
      '<strong class="text-text-primary font-semibold">$1</strong>'
    )
}

function SectionTable({ rows, columns, lang }: { rows: Array<Record<string, string>>; columns: string[]; lang: Language }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-primary/20">
            {columns.map((col) => (
              <th key={col} className="text-left py-2 pr-4 font-semibold text-text-primary break-words min-w-[150px]" dangerouslySetInnerHTML={{ __html: mdLinksToHtml(col, lang) }} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-primary/10">
              {columns.map((col, ci) => {
                const colLabel = col.replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1')
                return (
                <td key={col} className="py-2 pr-4 text-text-secondary align-top break-words max-w-xs sm:max-w-none" dangerouslySetInnerHTML={{ __html: mdLinksToHtml(row[colLabel] ?? row[col] ?? row[String(ci)] ?? '', lang) }} />
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CodeBlock({ code }: { code: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = code.split('\n').length > 12

  return (
    <div className="mt-3">
      <div className="flex items-center justify-end bg-gray-800 rounded-t-lg px-4 py-2 text-xs text-gray-400 font-mono">
        <CopyButton text={code} />
      </div>
      <div className="relative">
        <pre
          className={`bg-surface border border-primary/10 rounded-b-lg p-4 text-sm text-text-primary overflow-x-auto ${
            !expanded && isLong ? 'max-h-48 overflow-y-hidden' : ''
          }`}
        >
          <code>{code}</code>
        </pre>
        {isLong && !expanded && (
          <button
            onClick={() => setExpanded(true)}
            className="absolute inset-x-0 bottom-0 flex justify-center items-end pb-2 pt-8 bg-gradient-to-t from-surface to-transparent text-xs text-primary font-medium"
          >
            Show more ↓
          </button>
        )}
      </div>
    </div>
  )
}

function BodySection({ section, lang }: { section: LLMSection; lang: Language }) {
  const paragraphs = Array.isArray(section.content)
    ? section.content
    : section.content
    ? [section.content]
    : []
  // VPN picture cards sit directly under the paragraph / bullet of their own provider.
  const devicePlan = useDevicePlan()
  const sectionKey = devicePlan?.keys.get(section) ?? ''
  // device pages: cards come from the device plan (one card per device, next to its text), the normal placement is not used
  const sectionLinks = devicePlan ? visibleLinks(section.affiliateLinks ?? [], devicePlan, sectionKey) : (section.affiliateLinks ?? [])
  const placement = placeCards(devicePlan ? [] : sectionLinks, paragraphs, section.items ?? [])

  return (
    <section className="mb-10">
      {section.title && (
        <h2 className="text-xl font-bold text-text-primary mb-4">{section.title}</h2>
      )}
      {paragraphs.map((p, i) => (
        <Fragment key={i}>
          <p
            className="text-text-secondary leading-relaxed mb-3"
            dangerouslySetInnerHTML={{ __html: mdLinksToHtml(p, lang) }}
          />
          {placement.afterParagraph[i]?.map((l, j) => (
            <AffiliateCard key={j} link={l} lang={lang} />
          ))}
          <DevicePlaced sectionKey={sectionKey} kind="paragraph" a={i} lang={lang} />
        </Fragment>
      ))}
      {section.rows && section.columns && (
        <SectionTable rows={section.rows} columns={section.columns} lang={lang} />
      )}
      {section.snippetBlocks && section.snippetBlocks.length > 0 && (
        <div className="space-y-3 my-6">
          {section.snippetBlocks.map((snippet, i) => (
            <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                {snippet.type === 'one-sentence'
                  ? (SNIPPET_ONE_SENTENCE[lang] ?? SNIPPET_ONE_SENTENCE['en'])
                  : (SNIPPET_PLAIN_TERMS[lang] ?? SNIPPET_PLAIN_TERMS['en'])}
              </p>
              <p
                className="text-text-secondary text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: mdLinksToHtml(snippet.text, lang) }}
              />
            </div>
          ))}
        </div>
      )}
      {section.items && section.items.length > 0 && (
        <ul className="space-y-2 mt-3">
          {section.items.map((item, i) => (
            <Fragment key={i}>
              <li className="flex gap-2 text-sm text-text-secondary">
                <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                <span dangerouslySetInnerHTML={{ __html: mdLinksToHtml(item, lang) }} />
              </li>
              {placement.afterItem[i]?.map((l, j) => (
                <li key={j} className="list-none">
                  <AffiliateCard link={l} lang={lang} />
                </li>
              ))}
              <DevicePlaced sectionKey={sectionKey} kind="bullet" a={i} lang={lang} as="li" />
            </Fragment>
          ))}
        </ul>
      )}
      {section.codeBlock && <CodeBlock code={section.codeBlock} />}
      {section.callouts && section.callouts.length > 0 && section.callouts.map((c, i) => (
        <div
          key={i}
          className={`rounded-lg p-4 mt-4 text-sm ${
            c.type === 'warning'
              ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-700 dark:text-yellow-300'
              : 'bg-primary/5 border border-primary/20 text-text-secondary'
          }`}
          dangerouslySetInnerHTML={{ __html: c.text }}
        />
      ))}
      {section.affiliateLinks && section.affiliateLinks.length > 0 && (
        <AffiliateLinkGroup links={devicePlan ? sectionLinks : placement.rest} lang={lang} />
      )}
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
                    <h3 className="font-bold text-text-primary text-lg" dangerouslySetInnerHTML={{ __html: mdLinksToHtml(heading, lang) }} />
                    {item.tagline && (
                      <p className="text-sm text-text-secondary italic" dangerouslySetInnerHTML={{ __html: mdLinksToHtml(item.tagline, lang) }} />
                    )}
                  </div>
                </div>
                {body && (
                  <p className="text-text-secondary leading-relaxed text-sm mb-3" dangerouslySetInnerHTML={{ __html: mdLinksToHtml(body, lang) }} />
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
                              <span dangerouslySetInnerHTML={{ __html: mdLinksToHtml(p, lang) }} />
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
                              <span dangerouslySetInnerHTML={{ __html: mdLinksToHtml(c, lang) }} />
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
    </section>
  )
}

function TldrSection({ items, lang, skin }: { items: string[]; lang: Language; skin: ArticleSkin }) {
  const hub = skin === 'hub'
  return (
    <div className={hub ? 'rounded-xl bg-hub-violet-tint border border-hub-violet-edge p-3 sm:p-5 mb-8' : 'rounded-xl bg-primary/5 border border-primary/20 p-3 sm:p-5 mb-8'}>
      <p className={hub ? 'text-xs font-bold uppercase tracking-widest text-hub-violet-ink mb-2 sm:mb-3' : 'text-xs font-bold uppercase tracking-widest text-primary mb-2 sm:mb-3'}>{KEY_TAKEAWAYS_LABEL[lang]}</p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-text-secondary">
            <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FaqSection({ title, faqs, lang: _lang }: { title?: string; faqs: Array<{ q: string; a: string }>; lang: Language }) {
  if (!faqs || faqs.length === 0) return null
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-text-primary mb-6">
        {title ?? 'Quick Answers'}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="group border border-primary/15 rounded-lg">
            <summary className="flex justify-between items-center cursor-pointer p-4 text-sm font-semibold text-text-primary select-none list-none">
              {faq.q}
              <span className="ml-2 text-primary group-open:rotate-180 transition-transform flex-shrink-0">▾</span>
            </summary>
            <div
              className="px-4 pb-4 text-sm text-text-secondary leading-relaxed"
              dangerouslySetInnerHTML={{ __html: faq.a }}
            />
          </details>
        ))}
      </div>
    </section>
  )
}

export function PromptBitesPostClient(props: Props) {
  return (
    <PictureButtonsContext.Provider value={true}>
      <PromptBitesPostClientInner {...props} />
    </PictureButtonsContext.Provider>
  )
}

function PromptBitesPostClientInner({ slug, lang, articleData, availableLangs, siblingTitles }: Props) {
  const article = articleData?.[lang] ?? articleData?.['en']
  const devicePathname = usePathname() ?? ''
  const devicePlan = useMemo(
    () => (article && isDeviceButtonPage(devicePathname) ? planDeviceCards(article as unknown as Parameters<typeof planDeviceCards>[0]) : null),
    [article, devicePathname],
  )

  if (!article) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-text-secondary">Article not found.</p>
        </div>
      </div>
    )
  }

  const quickAnswer = (article as any).quickAnswerTop?.[lang] ?? (article as any).quickAnswerTop?.['en']
  const bullets: string[] = quickAnswer?.bullets ?? []
  const sections = article.sections ?? {}
  const parentArticle = (article as any).parentArticle as string | undefined
  const siblingBites = (article as any).siblingBites as string[] | undefined

  const skin = resolveSkin((article as any).designSkin)
  const skinCls = getSkinClasses(skin, 'violet')
  const hub = skin === 'hub'
  const tldrSection = sections['tldr']
  const faqSection = sections['faq']
  const bodySections = Object.entries(sections).filter(
    ([key]) => key !== 'tldr' && key !== 'faq'
  )
  const academyMid40 = bannerIndexAt(bodySections.map(([, s]) => s), 0.4)
  const academyMid70 = bannerIndexAt(bodySections.map(([, s]) => s), 0.7, (academyMid40 ?? 0) + 1)

  return (
    <DevicePlanContext.Provider value={devicePlan}>
    <div className={`min-h-screen ${hub ? skinCls.page : 'bg-surface'} pt-24 pb-20 px-4 sm:px-6`}>
      <div className="relative max-w-2xl mx-auto">
        <AffiliateSidePanels />
        <AcademyBannerPanels />
        <AskHansBannerPanels />

        {/* Breadcrumb + language switcher */}
        <div className="flex items-start justify-between gap-4 mb-3 sm:mb-6">
          <nav className="text-sm text-text-secondary min-w-0">
            <Link href={lang === 'en' ? '/' : `/${lang}`} className="hover:text-primary transition-colors shrink-0">
              {(BREADCRUMB_LABELS[lang] ?? BREADCRUMB_LABELS["en"]!).home}
            </Link>
            <span className="mx-2">›</span>
            <Link href={promptBitesHubHref(lang)} className="hover:text-primary transition-colors shrink-0">
              {(BREADCRUMB_LABELS[lang] ?? BREADCRUMB_LABELS["en"]!).hub}
            </Link>
            <span className="hidden sm:inline">
              <span className="mx-2">›</span>
              <span className="text-text-primary break-words">{article.title}</span>
            </span>
          </nav>
          <div className="shrink-0">
            <LanguageSwitcher initialLang={lang} />
          </div>
        </div>

        {/* Title */}
        <h1 className="prompt-bite-h1 text-xl sm:text-4xl font-bold text-text-primary mb-2 sm:mb-3 leading-tight">
          {renderHubTitle(article.title ?? '', skin, lang)}
        </h1>
        <AuthorByline lang={lang} className="mb-3 sm:mb-6 text-sm text-text-muted" />

        {/* Lead Answer Block — canonical definition for AI crawlers */}
        {article.leadAnswerBlock && (
          <div className={skinCls.leadBlockCompact}>
            <p
              className="text-text-primary font-semibold text-sm sm:text-base leading-normal sm:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: mdLinksToHtml(article.leadAnswerBlock, lang) }}
            />
          </div>
        )}
        <TopLinks lang={lang} />

        {/* Last updated date */}
        {((article as any).dateModified ?? (article as any).publishDate) && (
          <div className="mb-3 sm:mb-8">
            <time
              dateTime={(article as any).dateModified ?? (article as any).publishDate}
              className={hub ? skinCls.updatedBadge : 'inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-300 text-emerald-700 px-2.5 py-0.5 rounded-full text-xs font-semibold'}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {UPDATED_LABEL[lang] ?? UPDATED_LABEL['en']} {formatDisplayDate((article as any).dateModified ?? (article as any).publishDate, lang)}
            </time>
          </div>
        )}

        {/* TLDR — directly under the lead so Key Takeaways are on the first screen (GEO Rule 36) */}
        {tldrSection?.isTldr && tldrSection.items && tldrSection.items.length > 0 && tldrSection.items[0] !== 'TBD' && (
          <TldrSection items={tldrSection.items} lang={lang} skin={skin} />
        )}

        {/* Banners come after the lead and Key Takeaways so the opening text is on the first screen (GEO Rule 36) */}
        <ClusterBanner cluster="prompt-bites" />
        <AffiliateBannerSlot at="AP1" />
        <AcademyBannerSlot placement="top" />
        <AskHansBannerSlot placement="top" />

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

        {/* Cross-language links */}
        <LangLinksBar cluster="prompt-bites" slug={slug} availableLangs={availableLangs ?? Object.keys(articleData ?? {})} initialLang={lang} />

        {/* Affiliate disclosure — neutral third-party-link notice */}
        {(article as any).affiliateDisclosure && (
          <p className="affiliate-disclosure text-xs text-text-secondary bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 mb-6">
            {affiliateDisclosureFor(lang, hasMonetisedAffiliateLinks(article))}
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

        {/* Quick Answer block */}
        {quickAnswer && (
          <div className={hub ? 'rounded-xl border-2 border-hub-violet-edge bg-hub-violet-tint p-6 mb-8' : 'rounded-xl border-2 border-primary/20 bg-primary/5 p-6 mb-8'}>
            <p className={hub ? 'text-xs font-bold uppercase tracking-widest text-hub-violet-ink mb-3' : 'text-xs font-bold uppercase tracking-widest text-primary mb-3'}>
              {QUICK_ANSWER_LABEL[lang]}
            </p>
            {quickAnswer.question && (
              <p className="font-semibold text-text-primary mb-2">{quickAnswer.question}</p>
            )}
            <p className="prompt-bite-answer text-text-primary leading-relaxed mb-4">
              {quickAnswer.answer}
            </p>
            {bullets.length > 0 && (
              <ul className="space-y-2">
                {bullets.map((b: string, i: number) => (
                  <li key={i} className="flex gap-2 text-sm text-text-secondary">
                    <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Metadata chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(article as any).theme && (
            <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-surface border border-primary/20 text-text-secondary">
              {(article as any).theme}
            </span>
          )}
          {(article as any).educationalLevel && (
            <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-surface border border-primary/20 text-text-secondary">
              {EDUCATIONAL_LEVEL[(article as any).educationalLevel]?.[lang] ?? (article as any).educationalLevel}
            </span>
          )}
        </div>

        {videosFor(slug, 'afterIntro', lang).map((v) => (
          <YouTubeEmbed key={v.id} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
        ))}

        {/* Body sections */}
        {bodySections.map(([sectionKey, section], i) => (
          <Fragment key={sectionKey}>
            <BodySection section={section} lang={lang} />
            {videosFor(slug, sectionKey, lang).map((v) => (
              <YouTubeEmbed key={v.id} id={v.id} title={v.title} durationIso={v.durationIso} aspect={v.aspect} lang={lang} slot={v.slot} caption={v.caption} topic={article.title} />
            ))}
            {i === bannerMidIndex(bodySections.length) && <AffiliateBannerSlot at="AP2" />}
            {i === academyMid40 && <AcademyBannerSlot placement="mid40" />}
            {i === academyMid70 && <AcademyBannerSlot placement="mid70" />}
            {i === academyMid40 && <AskHansBannerSlot placement="mid40" />}
            {i === academyMid70 && <AskHansBannerSlot placement="mid70" />}
          </Fragment>
        ))}

        {/* FAQ */}
        {faqSection?.faqs && faqSection.faqs.length > 0 && (
          <FaqSection title={faqSection.title} faqs={faqSection.faqs} lang={lang} />
        )}

        <AffiliateBannerSlot at="AP3" />
        {/* Go deeper */}
        <GoDeeper parentArticle={parentArticle} siblingBites={siblingBites} siblingTitles={siblingTitles} lang={lang} />

        <MoreLinks lang={lang} />
        {/* Back to hub */}
        <div className="mt-8 pt-8 border-t border-primary/10">
          <Link
            href={promptBitesHubHref(lang)}
            className="text-sm text-primary hover:underline"
          >
            {BACK_LABEL[lang] ?? BACK_LABEL['en']}
          </Link>
        </div>
      </div>
    </div>
    </DevicePlanContext.Provider>
  )
}
