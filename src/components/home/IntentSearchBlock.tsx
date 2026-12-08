'use client'

import { useState } from 'react'
import { AppLink as Link } from '@/components/AppLink'
import type { Language } from '@/lib/blog/blogContent'
import { useSearch } from '@/components/search/useSearch'
import { HomeIcon } from './HomeIcon'
import { SURFACE_CLASS } from './homeSurface'
import { HomeCtaButton } from './HomeCtaButton'
import { t, type HomeUiKey } from './home-i18n'

type Intent = 'compare' | 'learn' | 'find-app'

const INTENTS: { key: Intent; labelKey: HomeUiKey; exampleKey: HomeUiKey }[] = [
  { key: 'find-app', labelKey: 'intentFindApp', exampleKey: 'exampleFindApp' },
  { key: 'learn', labelKey: 'intentLearn', exampleKey: 'exampleLearn' },
  { key: 'compare', labelKey: 'intentCompare', exampleKey: 'exampleCompare' },
]

export function IntentSearchBlock({ lang = 'en', appCount }: { lang?: Language; appCount: number }) {
  const [intent, setIntent] = useState<Intent>('find-app')
  const [query, setQuery] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const { search, loadIndex, isLoaded } = useSearch(lang)

  const rawResults = hasSearched && isLoaded ? search(query) : []

  // "Find an app" and "Learn" have a real structural marker to filter on.
  // "Compare tools" has none yet — no comparison-article content exists
  // (see ComparisonToolShell.tsx) — so it ships the selector per the site's
  // own fallback rule and runs flat search underneath.
  // TODO(compare-intent): wire to a contentType: 'comparison' filter once
  // category comparison articles exist.
  const filtered = rawResults.filter((r) => {
    if (intent === 'find-app') return r.item.hub === 'power-local-llm' && r.item.contentType === 'tool'
    if (intent === 'learn') return r.item.contentType === 'article'
    return true
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    void loadIndex()
    setHasSearched(true)
  }

  const activeExample = t(INTENTS.find((i) => i.key === intent)!.exampleKey, lang)

  return (
    <div className={`rounded-xl border ${SURFACE_CLASS.action} p-6 h-full flex flex-col`}>
      <h2 className="text-[22px] font-bold tracking-tight text-text-primary mb-1 flex items-center gap-2">
        <HomeIcon name="search" size={20} className="text-hub-violet" />
        {t('searchHeading', lang)}
      </h2>
      <p className="text-sm text-text-secondary mb-4">{t('searchSubheading', lang)}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {INTENTS.map((i) => (
          <button
            key={i.key}
            type="button"
            onClick={() => {
              setIntent(i.key)
              setHasSearched(false)
            }}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              intent === i.key
                ? 'border-hub-violet bg-hub-violet text-white'
                : 'border-hub-violet-edge bg-white text-hub-violet-ink hover:border-hub-violet'
            }`}
          >
            {t(i.labelKey, lang)}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => void loadIndex()}
          placeholder={t('searchPlaceholderTemplate', lang, { example: activeExample })}
          className="min-w-0 flex-1 rounded-[10px] border border-hub-violet-edge bg-white px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button type="submit" className="shrink-0 rounded-[10px] bg-hub-violet px-4 py-2 text-sm font-bold text-white">
          {t('searchButton', lang)}
        </button>
      </form>

      {hasSearched && (
        <ul className="mt-3 space-y-1.5">
          {filtered.length === 0 && <li className="text-sm text-text-muted">{t('noResults', lang)}</li>}
          {filtered.slice(0, 8).map((r) => (
            <li key={r.item.id}>
              <Link href={r.item.url} className="text-sm font-semibold text-text-primary hover:text-primary transition-colors">
                {r.item.title}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link href={lang === 'en' ? '/directory' : `/${lang}/directory`} className="group mt-6 block w-full lg:mt-auto">
        <HomeCtaButton art="directory" wide>
          <span className="block">
            <span className="block text-lg font-bold leading-snug">{t('directoryCtaTitle', lang)}</span>
            <span className="mt-1 block text-sm font-semibold opacity-90">
              {t('directoryCtaCount', lang, { count: appCount.toLocaleString(lang === 'pt' ? 'pt-BR' : lang) })}
            </span>
          </span>
        </HomeCtaButton>
      </Link>
    </div>
  )
}
