// Content rules for app feedback, one page for the 9 locale routes. Text: src/lib/app-feedback/legal.ts.
import type { Metadata } from 'next'
import { BackLink } from '@/components/BackLink'
import { LEGAL } from '@/lib/app-feedback/legal'
import { tr, type Lang } from '@/lib/app-feedback/labels'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, getLangDir, ogLocale, toOutputLocale } from '@/lib/i18n/constants'

export function rulesMetadata(lang: Lang): Metadata {
  const t = LEGAL[lang]
  const description = t.rules[0]
  return {
    title: `${t.rulesTitle} | PromptQuorum`,
    description,
    alternates: generateAlternates('/feedback/rules', lang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: { title: t.rulesTitle, description, images: [{ url: '/og-image.png', alt: 'PromptQuorum' }], type: 'website', siteName: 'PromptQuorum', ...ogLocale(lang) },
  }
}

export function RulesPage({ lang }: { lang: Lang }) {
  const t = LEGAL[lang]
  const prefix = lang === 'en' ? '' : `/${lang}`
  return (
    <div lang={toOutputLocale(lang)} dir={getLangDir(lang)} className="min-h-screen bg-white pt-28 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <BackLink lang={lang} />
        <h1 className="mb-8 text-3xl font-bold text-gray-900">{t.rulesTitle}</h1>
        <div className="space-y-4 text-sm leading-relaxed text-gray-700">
          {t.rules.map((p) => <p key={p}>{p}</p>)}
          <p>
            <a href={`${prefix}/privacy#app-feedback`} className="text-purple-700 underline underline-offset-2">{tr('privacy', lang)}</a>
            {' · '}
            <a href={`${prefix}/feedback`} className="text-purple-700 underline underline-offset-2">{tr('allFeedback', lang)}</a>
          </p>
        </div>
      </div>
    </div>
  )
}
