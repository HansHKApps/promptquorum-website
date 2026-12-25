'use client'

import { useEffect, useRef, useState } from 'react'
import { AppLink as Link } from '@/components/AppLink'
import type { Language } from '@/lib/blog/blogContent'
import { getLangDir } from '@/lib/i18n/constants'
import { CATEGORY_GROUPS, CATEGORY_GROUP_LABEL_I18N } from '@/lib/power-local-llm/apps/categories'
import { t } from './tools-i18n'

const OS_OPTIONS = [
  { key: '', label: '' },
  { key: 'mac', label: 'macOS' },
  { key: 'win', label: 'Windows' },
  { key: 'linux', label: 'Linux' },
  { key: 'ios', label: 'iOS' },
  { key: 'android', label: 'Android' },
  { key: 'web', label: 'Web' },
]

interface AppResult {
  slug: string
  name: string
  tagline: string
  price: string
  license: string
  platforms: string[] | null
  hardware: { ramGb: number | null; vramGb: number | null; cpuOnly: boolean | null; variesByModel?: boolean } | null
  hardwareFit: 'fits' | 'too-demanding' | 'unknown'
  article: { title: string; url: string } | null
  directoryUrl: string
  whyMatched?: string
}

function localizedPath(lang: Language, path: string): string {
  return lang === 'en' ? path : `/${lang}${path}`
}

const USE_CASES = [
  ['chat', 'wantChat'],
  ['code', 'wantCode'],
  ['agent', 'wantAgent'],
  ['docs', 'wantDocs'],
  ['image', 'wantImage'],
  ['audio', 'wantAudio'],
  ['phone', 'wantPhone'],
  ['build', 'wantBuild'],
  ['serve', 'wantServe'],
] as const

const PAGE_SIZES = [12, 24, 48]

interface Filters {
  os: string
  ramGb: string
  vramGb: string
  useCase: string
  category: string
  price: string
  sortBy: string
  activeOnly: boolean
  localOnly: boolean
  pageSize: number
}

const DEFAULTS: Filters = {
  os: '', ramGb: '', vramGb: '', useCase: '', category: '', price: '',
  sortBy: 'stars', activeOnly: true, localOnly: true, pageSize: 24,
}

// Shareable URL: only non-default values are written, so a bare /tools/what-can-i-run stays clean.
function toQuery(f: Filters, page: number): URLSearchParams {
  const q = new URLSearchParams()
  if (f.os) q.set('os', f.os)
  if (f.ramGb) q.set('ram', f.ramGb)
  if (f.vramGb) q.set('vram', f.vramGb)
  if (f.useCase) q.set('use', f.useCase)
  if (f.category) q.set('cat', f.category)
  if (f.price) q.set('price', f.price)
  if (f.sortBy !== DEFAULTS.sortBy) q.set('sort', f.sortBy)
  if (!f.activeOnly) q.set('active', '0')
  if (!f.localOnly) q.set('local', '0')
  if (f.pageSize !== DEFAULTS.pageSize) q.set('size', String(f.pageSize))
  if (page > 1) q.set('page', String(page))
  return q
}

function fromQuery(q: URLSearchParams): { filters: Filters; page: number; any: boolean } {
  const size = Number(q.get('size'))
  const page = Math.max(1, Math.floor(Number(q.get('page'))) || 1)
  const filters: Filters = {
    os: q.get('os') ?? '',
    ramGb: q.get('ram') ?? '',
    vramGb: q.get('vram') ?? '',
    useCase: USE_CASES.some(([k]) => k === q.get('use')) ? (q.get('use') as string) : '',
    category: CATEGORY_GROUPS.some((g) => g.key === q.get('cat')) ? (q.get('cat') as string) : '',
    price: ['free', 'freemium', 'paid'].includes(q.get('price') ?? '') ? (q.get('price') as string) : '',
    sortBy: ['stars', 'recent', 'easiest'].includes(q.get('sort') ?? '') ? (q.get('sort') as string) : DEFAULTS.sortBy,
    activeOnly: q.get('active') !== '0',
    localOnly: q.get('local') !== '0',
    pageSize: PAGE_SIZES.includes(size) ? size : DEFAULTS.pageSize,
  }
  return { filters, page, any: Array.from(q.keys()).length > 0 }
}

// Window of page numbers with ellipses: 1 … 4 5 [6] 7 8 … 27
function pageWindow(current: number, total: number): (number | '…')[] {
  const out: (number | '…')[] = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - current) <= 2) out.push(p)
    else if (out[out.length - 1] !== '…') out.push('…')
  }
  return out
}

const FIELD = 'w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary'
const LABEL = 'block text-sm font-medium text-text-secondary mb-1'

export function WhatCanIRunClient({ lang }: { lang: Language }) {
  const dir = getLangDir(lang)
  const [f, setF] = useState<Filters>(DEFAULTS)
  const [page, setPage] = useState(1)
  const [results, setResults] = useState<AppResult[] | null>(null)
  const [totalMatches, setTotalMatches] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const resultsTop = useRef<HTMLDivElement>(null)
  const requestId = useRef(0)

  async function search(next: Filters, nextPage: number, scroll = false) {
    const id = ++requestId.current
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (next.os) params.set('os', next.os)
      if (next.ramGb) params.set('ramGb', next.ramGb)
      if (next.vramGb) params.set('vramGb', next.vramGb)
      if (next.useCase) params.set('useCase', next.useCase)
      if (next.category) params.set('category', next.category)
      if (next.price) params.set('price', next.price)
      params.set('sortBy', next.sortBy)
      if (next.activeOnly) params.set('activeOnly', '1')
      if (next.localOnly) params.set('localOnly', '1')
      params.set('limit', String(next.pageSize))
      params.set('offset', String((nextPage - 1) * next.pageSize))
      const res = await fetch(`/api/tools/what-can-i-run?${params.toString()}`)
      if (!res.ok) throw new Error('search failed')
      const data = await res.json()
      if (id !== requestId.current) return // a newer search superseded this one
      setResults(data.results)
      setTotalMatches(typeof data.totalMatches === 'number' ? data.totalMatches : data.results.length)
      setPage(nextPage)
      const qs = toQuery(next, nextPage).toString()
      window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
      if (scroll) resultsTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch {
      if (id === requestId.current) setError('error')
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }

  // A shared link (?use=code&vram=24&page=2) restores the form and runs the search.
  useEffect(() => {
    const parsed = fromQuery(new URLSearchParams(window.location.search))
    if (!parsed.any) return
    // Restoring state from the URL is the one-time external sync this effect exists for.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setF(parsed.filters)
    void search(parsed.filters, parsed.page)
  }, [])

  // Dropdowns and checkboxes apply immediately; the number fields apply on submit (no request per keystroke).
  function change<K extends keyof Filters>(key: K, value: Filters[K]) {
    const next = { ...f, [key]: value }
    setF(next)
    if (results) void search(next, 1)
  }

  function reset() {
    setF(DEFAULTS)
    setResults(null)
    setTotalMatches(0)
    setPage(1)
    window.history.replaceState(null, '', window.location.pathname)
  }

  const totalPages = Math.max(1, Math.ceil(totalMatches / f.pageSize))
  const from = (page - 1) * f.pageSize + 1
  const to = Math.min(page * f.pageSize, totalMatches)
  const hasFilters = Boolean(f.os || f.ramGb || f.vramGb || f.useCase || f.category || f.price)

  return (
    <div dir={dir}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void search(f, 1)
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL}>{t('formUseCaseLabel', lang)}</label>
            <select value={f.useCase} onChange={(e) => change('useCase', e.target.value)} className={FIELD}>
              <option value="">{t('formUseCaseAny', lang)}</option>
              {USE_CASES.map(([key, label]) => (
                <option key={key} value={key}>{t(label, lang)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL}>{t('formCategoryLabel', lang)}</label>
            <select value={f.category} onChange={(e) => change('category', e.target.value)} className={FIELD}>
              <option value="">{t('formCategoryAny', lang)}</option>
              {CATEGORY_GROUPS.map((g) => (
                <option key={g.key} value={g.key}>{CATEGORY_GROUP_LABEL_I18N[g.key][lang] ?? CATEGORY_GROUP_LABEL_I18N[g.key].en}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className={LABEL}>{t('formOsLabel', lang)}</label>
            <select value={f.os} onChange={(e) => change('os', e.target.value)} className={FIELD}>
              {OS_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>{o.key ? o.label : t('formOsAny', lang)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL}>{t('formRamLabel', lang)}</label>
            <input type="number" min={1} value={f.ramGb} onChange={(e) => setF({ ...f, ramGb: e.target.value })} className={FIELD} />
          </div>
          <div>
            <label className={LABEL}>{t('formVramLabel', lang)}</label>
            <input type="number" min={1} value={f.vramGb} onChange={(e) => setF({ ...f, vramGb: e.target.value })} className={FIELD} />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {t('formSubmit', lang)}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL}>{t('formPriceLabel', lang)}</label>
            <select value={f.price} onChange={(e) => change('price', e.target.value)} className={FIELD}>
              <option value="">{t('formOsAny', lang)}</option>
              <option value="free">{t('priceFree', lang)}</option>
              <option value="freemium">{t('priceFreemium', lang)}</option>
              <option value="paid">{t('pricePaid', lang)}</option>
            </select>
          </div>
          <div>
            <label className={LABEL}>{t('formSortLabel', lang)}</label>
            <select value={f.sortBy} onChange={(e) => change('sortBy', e.target.value)} className={FIELD}>
              <option value="stars">{t('sortBest', lang)}</option>
              <option value="recent">{t('sortNewest', lang)}</option>
              <option value="easiest">{t('sortEasiest', lang)}</option>
            </select>
          </div>
          <div>
            <label className={LABEL}>{t('formPageSize', lang)}</label>
            <select value={f.pageSize} onChange={(e) => change('pageSize', Number(e.target.value))} className={FIELD}>
              {PAGE_SIZES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-secondary">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={f.activeOnly} onChange={(e) => change('activeOnly', e.target.checked)} />
            {t('formActiveOnly', lang)}
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={f.localOnly} onChange={(e) => change('localOnly', e.target.checked)} />
            {t('formLocalOnly', lang)}
          </label>
          <button type="button" onClick={reset} className="underline hover:no-underline">
            {t('formReset', lang)}
          </button>
        </div>
      </form>

      {error && <p className="mt-6 text-sm text-rose-600">{error}</p>}

      <div ref={resultsTop} className="scroll-mt-24" />
      {results && (
        <div className={`mt-8 ${loading ? 'opacity-60' : ''}`} aria-busy={loading}>
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            {hasFilters
              ? totalMatches > f.pageSize
                ? t('resultsRange', lang, { from, to, total: totalMatches })
                : t('resultsHeadingKnown', lang, { n: totalMatches })
              : totalMatches > f.pageSize
                ? t('resultsRange', lang, { from, to, total: totalMatches })
                : t('resultsHeadingUnfiltered', lang)}
          </h2>
          {results.length === 0 ? (
            <p className="text-sm text-text-secondary">{t('resultsEmpty', lang)}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((app) => (
                <div key={app.slug} className="p-4 rounded-xl border border-border bg-surface">
                  <h3 className="font-semibold text-text-primary">{app.name}</h3>
                  {app.tagline && <p className="text-sm text-text-secondary mt-1">{app.tagline}</p>}
                  <p className="text-xs text-text-secondary mt-2">
                    {app.price} · {app.license}
                    {app.platforms && app.platforms.length > 0 ? ` · ${app.platforms.join('/')}` : ''}
                  </p>
                  {app.hardwareFit === 'unknown' && !app.hardware?.variesByModel && (
                    <p className="text-xs text-text-secondary mt-1 italic">{t('hardwareUnresearched', lang)}</p>
                  )}
                  <div className="mt-3">
                    {app.article ? (
                      <a href={app.article.url} className="text-sm text-primary hover:text-primary/80 font-medium">
                        {t('readFullReview', lang)} →
                      </a>
                    ) : (
                      <a href={app.directoryUrl} className="text-sm text-primary hover:text-primary/80 font-medium">
                        {t('browseDirectory', lang)} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label={t('pageOf', lang, { page, pages: totalPages })}>
              <button
                type="button"
                disabled={loading || page <= 1}
                onClick={() => void search(f, page - 1, true)}
                className="px-3 py-1.5 rounded-lg border border-border text-sm disabled:opacity-40"
              >
                {dir === 'rtl' ? '→' : '←'} {t('pagePrev', lang)}
              </button>
              {pageWindow(page, totalPages).map((p, i) =>
                p === '…' ? (
                  <span key={`gap-${i}`} className="px-1 text-text-secondary">…</span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    disabled={loading}
                    aria-current={p === page ? 'page' : undefined}
                    onClick={() => void search(f, p, true)}
                    className={`min-w-9 px-3 py-1.5 rounded-lg border text-sm ${p === page ? 'bg-primary text-white border-primary' : 'border-border'}`}
                  >
                    {p}
                  </button>
                ),
              )}
              <button
                type="button"
                disabled={loading || page >= totalPages}
                onClick={() => void search(f, page + 1, true)}
                className="px-3 py-1.5 rounded-lg border border-border text-sm disabled:opacity-40"
              >
                {t('pageNext', lang)} {dir === 'rtl' ? '←' : '→'}
              </button>
              <p className="w-full text-center text-xs text-text-secondary">{t('pageOf', lang, { page, pages: totalPages })}</p>
            </nav>
          )}
        </div>
      )}

      <p className="mt-8 text-xs text-text-secondary">{t('disclaimerText', lang)}</p>
      <p className="mt-2 text-xs text-text-secondary">
        <Link href={localizedPath(lang, '/directory')} className="underline hover:no-underline">
          {t('browseDirectory', lang)}
        </Link>
      </p>
    </div>
  )
}
