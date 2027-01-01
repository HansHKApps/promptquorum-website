// The feedback page: every published entry, filterable. One server page for the 9 locale routes.
import type { Metadata } from 'next'
import { BackLink } from '@/components/BackLink'
import { appLink } from '@/lib/app-feedback/app-link'
import { fieldLabel, optionLabel, tr, type Lang } from '@/lib/app-feedback/labels'
import { getLatest } from '@/lib/app-feedback/published'
import { generateAlternates } from '@/lib/hreflang'
import { PATH_PREFIX_LANGS, getLangDir, ogLocale, toOutputLocale } from '@/lib/i18n/constants'
import { FeedbackEntry } from './FeedbackEntry'
import { HubFilters } from './HubFilters'

// An almost empty page is not offered to search engines.
const INDEX_FROM = 30

export async function hubMetadata(lang: Lang): Promise<Metadata> {
  const count = (await getLatest(INDEX_FROM)).length
  const title = tr('allFeedback', lang)
  const description = tr('disclosure', lang)
  return {
    title: `${title} | PromptQuorum`,
    description,
    alternates: generateAlternates('/feedback', lang, true, undefined, [...PATH_PREFIX_LANGS]),
    openGraph: { title, description, images: [{ url: '/og-image.png', alt: 'PromptQuorum' }], type: 'website', siteName: 'PromptQuorum', ...ogLocale(lang) },
    ...(count < INDEX_FROM ? { robots: { index: false, follow: true } } : {}),
  }
}

export async function HubPage({ lang }: { lang: Lang }) {
  const entries = await getLatest(500)
  const prefix = lang === 'en' ? '' : `/${lang}`
  const apps = [...new Set(entries.map((e) => e.app))].map((slug): [string, string] => [slug, appLink(slug, lang).name]).sort((a, b) => a[1].localeCompare(b[1]))
  const systems = [...new Set(entries.map((e) => e.answers.os).filter(Boolean))] as string[]
  return (
    <div lang={toOutputLocale(lang)} dir={getLangDir(lang)} className="min-h-screen bg-white pt-28 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <BackLink lang={lang} />
        <h1 className="mb-3 text-3xl font-bold text-gray-900">{tr('allFeedback', lang)}</h1>
        <p className="mb-6 text-sm text-text-secondary">{tr('disclosure', lang)}</p>
        {entries.length === 0 ? (
          <p className="text-sm text-text-primary">
            <a href={`${prefix}/directory`} className="text-purple-700 underline underline-offset-2">{tr('noneYet', lang)}</a>
          </p>
        ) : (
          <>
            <HubFilters filters={[
              { key: 'app', label: tr('app', lang), all: tr('all', lang), options: apps },
              { key: 'works', label: tr('works', lang), all: tr('all', lang), options: (['yes', 'problems', 'no'] as const).map((v): [string, string] => [v, tr(`w_${v}`, lang)]) },
              { key: 'os', label: fieldLabel('os', lang), all: tr('all', lang), options: systems.map((v): [string, string] => [v, optionLabel('os', v, lang)]) },
            ]} />
            <div className="space-y-5">
              {entries.map((e) => {
                const app = appLink(e.app, lang)
                return (
                  <div key={e.id} data-fb data-app={e.app} data-works={e.works ?? ''} data-os={e.answers.os ?? ''}>
                    <h2 className="mb-1 text-sm font-semibold"><a href={app.href} className="text-purple-700 hover:underline">{app.name}</a></h2>
                    <FeedbackEntry entry={e} lang={lang} />
                  </div>
                )
              })}
            </div>
          </>
        )}
        <p className="mt-8 text-sm"><a href={`${prefix}/feedback/rules`} className="text-purple-700 underline underline-offset-2">{tr('rules', lang)}</a></p>
      </div>
    </div>
  )
}
