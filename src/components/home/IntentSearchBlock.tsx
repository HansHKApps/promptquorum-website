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

const ICON_PROPS = { viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, className: 'shrink-0' } as const

/** Small line icon per intent: app grid, open book, balance scale. */
function IntentIcon({ intent }: { intent: Intent }) {
  if (intent === 'find-app') return <svg {...ICON_PROPS}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
  if (intent === 'learn') return <svg {...ICON_PROPS}><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z" /><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z" /></svg>
  return <svg {...ICON_PROPS}><path d="M12 3v18" /><path d="M5 7h14" /><path d="M5 7l-3 7a3.5 3.5 0 0 0 6 0z" /><path d="M19 7l-3 7a3.5 3.5 0 0 0 6 0z" /></svg>
}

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
            aria-pressed={intent === i.key}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 ${
              intent === i.key
                ? 'border-transparent bg-gradient-to-r from-[#1a0b3d] via-[#3b1d8f] to-[#7c3aed] text-white ring-2 ring-white shadow-[0_6px_16px_-4px_rgba(103,80,164,0.7),0_0_12px_rgba(192,132,252,0.45)]'
                : 'border-hub-violet-edge bg-white text-hub-violet-ink hover:border-hub-violet hover:shadow-[0_6px_14px_-6px_rgba(103,80,164,0.6)]'
            }`}
          >
            <IntentIcon intent={i.key} />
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
        <button
          type="submit"
          className="group relative isolate inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-[10px] bg-[#1a0b3d] px-4 py-2 text-sm font-extrabold text-white ring-2 ring-white shadow-[0_8px_18px_-6px_var(--hub-violet)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_var(--hub-violet),0_0_16px_2px_rgba(192,132,252,0.55)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat opacity-90 transition-transform duration-500 group-hover:scale-110 rtl:-scale-x-100 rtl:group-hover:-scale-x-110 rtl:group-hover:scale-y-110"
            style={{ backgroundImage: 'url(/images/home-cta/directory.webp)' }}
          />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a0b3d]/95 via-[#1a0b3d]/80 to-[#1a0b3d]/30 rtl:bg-gradient-to-l" />
          <HomeIcon name="search" size={15} className="shrink-0 text-white" />
          <span className="[text-shadow:0_1px_6px_rgba(10,0,40,0.8)]">{t('searchButton', lang)}</span>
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
