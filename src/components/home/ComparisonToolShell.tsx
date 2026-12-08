'use client'

import { useState } from 'react'
import { AppLink as Link } from '@/components/AppLink'
import type { Language } from '@/lib/blog/blogContent'
import { CATEGORY_GROUPS, CATEGORY_GROUP_LABEL } from '@/lib/power-local-llm/apps/categories'
import type { CategoryCompareData } from '@/lib/power-local-llm/compare-data'
import { groupLabel } from '@/lib/power-local-llm/compare-i18n'
import { ExpandableCompareTable } from '@/components/ExpandableCompareTable'
import { HomeIcon } from './HomeIcon'
import { SURFACE_CLASS } from './homeSurface'
import { t } from './home-i18n'

// Static class strings per category (Tailwind can't see dynamically built names); colors are --cat-* variables.
const CHIP_CLASS: Record<string, { idle: string; active: string }> = {
  'run-serve': { idle: 'border-cat-run-serve-edge bg-cat-run-serve-tint', active: 'border-cat-run-serve bg-cat-run-serve' },
  'chat-assistants': { idle: 'border-cat-chat-assistants-edge bg-cat-chat-assistants-tint', active: 'border-cat-chat-assistants bg-cat-chat-assistants' },
  'code-development': { idle: 'border-cat-code-development-edge bg-cat-code-development-tint', active: 'border-cat-code-development bg-cat-code-development' },
  'knowledge-retrieval': { idle: 'border-cat-knowledge-retrieval-edge bg-cat-knowledge-retrieval-tint', active: 'border-cat-knowledge-retrieval bg-cat-knowledge-retrieval' },
  'voice-audio': { idle: 'border-cat-voice-audio-edge bg-cat-voice-audio-tint', active: 'border-cat-voice-audio bg-cat-voice-audio' },
  'images-video': { idle: 'border-cat-images-video-edge bg-cat-images-video-tint', active: 'border-cat-images-video bg-cat-images-video' },
  'train-operate': { idle: 'border-cat-train-operate-edge bg-cat-train-operate-tint', active: 'border-cat-train-operate bg-cat-train-operate' },
  'industry-domain': { idle: 'border-cat-industry-domain-edge bg-cat-industry-domain-tint', active: 'border-cat-industry-domain bg-cat-industry-domain' },
  'agents-automation': { idle: 'border-cat-agents-automation-edge bg-cat-agents-automation-tint', active: 'border-cat-agents-automation bg-cat-agents-automation' },
  'documents-research': { idle: 'border-cat-documents-research-edge bg-cat-documents-research-tint', active: 'border-cat-documents-research bg-cat-documents-research' },
  'photos-cameras-home': { idle: 'border-cat-photos-cameras-home-edge bg-cat-photos-cameras-home-tint', active: 'border-cat-photos-cameras-home bg-cat-photos-cameras-home' },
  'llmops-security': { idle: 'border-cat-llmops-security-edge bg-cat-llmops-security-tint', active: 'border-cat-llmops-security bg-cat-llmops-security' },
  'hardware-edge': { idle: 'border-cat-hardware-edge-edge bg-cat-hardware-edge-tint', active: 'border-cat-hardware-edge bg-cat-hardware-edge' },
  'at-the-edge': { idle: 'border-cat-at-the-edge-edge bg-cat-at-the-edge-tint', active: 'border-cat-at-the-edge bg-cat-at-the-edge' },
}

/** Idle pill look: white pill, edge in the category colour, plus a small glowing dot in that colour (taken from CHIP_CLASS). */
function chipParts(key: string): { border: string; dot: string } {
  const c = CHIP_CLASS[key]
  return {
    border: c.idle.split(' ').find((x) => x.startsWith('border-')) ?? 'border-hub-violet-edge',
    dot: c.active.split(' ').find((x) => x.startsWith('bg-')) ?? 'bg-hub-violet',
  }
}

/**
 * Pick a category, pick up to three tools, compare them side by side. The data comes from the tool
 * records (built on the server, see compare-data.ts) — the same source as the category articles —
 * so the tool and the article can never disagree. Categories with no comparison data yet show a
 * "coming soon" note instead of a table.
 *
 * Category group labels + shell chrome are localized via home-i18n; the comparison data itself
 * (segment/column labels, tool names) is a single pilot category (voice-audio) sourced from
 * compare-schema.ts, which is English-only for now — same scope decision as Trending's page
 * titles staying in English (raw, not per-locale content).
 */
export function ComparisonToolShell({ groups, lang = 'en' }: { groups: CategoryCompareData[]; lang?: Language }) {
  const [category, setCategory] = useState<string | null>(null)
  const [segmentIdx, setSegmentIdx] = useState(0)
  const [selected, setSelected] = useState<string[]>([])

  const localePrefix = lang === 'en' ? '' : `/${lang}`
  const data = groups.find((g) => g.group === category)
  const segment = data?.segments[segmentIdx]

  function pickCategory(key: string) {
    setCategory(key)
    setSegmentIdx(0)
    setSelected([])
  }

  function toggleTool(slug: string) {
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]))
  }

  const rows = segment ? segment.rows.filter((r) => selected.includes(r.slug)) : []

  return (
    <div className={`rounded-xl border ${SURFACE_CLASS.action} p-6 h-full`}>
      <h2 className="text-[22px] font-bold tracking-tight text-text-primary mb-1 flex items-center gap-2">
        <HomeIcon name="compare" size={20} className="text-hub-violet" />
        {t('compareHeading', lang)}
      </h2>
      <p className="text-sm text-text-secondary mb-4">{t('compareSubheading', lang)}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {CATEGORY_GROUPS.map((group) => (
          <button
            key={group.key}
            type="button"
            onClick={() => pickCategory(group.key)}
            aria-pressed={category === group.key}
            className={`inline-flex items-center rounded-full border px-3.5 py-2 text-xs font-bold transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 ${
              category === group.key
                ? 'border-transparent bg-gradient-to-r from-[#1a0b3d] via-[#3b1d8f] to-[#7c3aed] text-white ring-2 ring-white shadow-[0_6px_16px_-4px_rgba(103,80,164,0.7),0_0_12px_rgba(192,132,252,0.45)]'
                : `${chipParts(group.key).border} bg-white text-text-primary hover:border-hub-violet hover:shadow-[0_6px_14px_-6px_rgba(103,80,164,0.6)]`
            }`}
          >
            {category !== group.key && (
              <span aria-hidden="true" className={`me-1.5 h-2 w-2 shrink-0 rounded-full ${chipParts(group.key).dot} shadow-[0_0_8px_1px_rgba(192,132,252,0.55)]`} />
            )}
            {groupLabel(group.key, lang)}
          </button>
        ))}
      </div>

      {!category && (
        <div className="rounded-lg border border-dashed border-border bg-surface/50 p-8 text-center">
          <p className="text-sm text-text-muted">{t('compareNoCategoryPicked', lang)}</p>
        </div>
      )}

      {category && !data && (
        <div className="rounded-lg border border-dashed border-border bg-surface/50 p-8 text-center">
          <p className="text-sm text-text-muted">
            {t('compareCategoryPickedTemplate', lang, {
              category: groupLabel(category as keyof typeof CATEGORY_GROUP_LABEL, lang),
            })}
          </p>
        </div>
      )}

      {data && segment && (
        <div>
          {data.segments.length > 1 && (
            <div role="tablist" className="mb-3 flex flex-wrap gap-2">
              {data.segments.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={i === segmentIdx}
                  onClick={() => {
                    setSegmentIdx(i)
                    setSelected([])
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 ${
                    i === segmentIdx
                      ? 'border-transparent bg-gradient-to-r from-[#1a0b3d] via-[#3b1d8f] to-[#7c3aed] text-white ring-2 ring-white shadow-[0_6px_16px_-4px_rgba(103,80,164,0.7),0_0_12px_rgba(192,132,252,0.45)]'
                      : 'border-hub-violet-edge bg-white text-hub-violet-ink hover:border-hub-violet'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}

          <fieldset className="mb-4">
            <legend className="mb-2 text-xs font-bold uppercase tracking-widest text-text-secondary">
              {data.ui.chooseTools.replace('{n}', String(selected.length))}
            </legend>
            <div className="flex flex-wrap gap-2">
              {segment.rows.map((r) => {
                const on = selected.includes(r.slug)
                return (
                  <label
                    key={r.slug}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-hub-violet ${
                      on
                        ? 'border-transparent bg-gradient-to-r from-[#3b1d8f] to-[#7c3aed] font-bold text-white shadow-[0_6px_14px_-4px_rgba(103,80,164,0.7)]'
                        : 'border-hub-violet-edge bg-white font-semibold text-text-secondary hover:border-hub-violet'
                    }`}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleTool(r.slug)} />
                    {r.name}
                  </label>
                )
              })}
            </div>
          </fieldset>

          {rows.length >= 2 ? (
            <>
              <ExpandableCompareTable
                columns={segment.columns}
                rows={rows}
                lang={lang}
                localePrefix={localePrefix}
                ui={data.ui}
                title={`${data.label} — ${segment.label}`}
              />
              <p className="mt-3 text-sm text-text-secondary">
                {data.ui.readFullReviews}{' '}
                {rows.map((r, i) => (
                  <span key={r.slug}>
                    {i > 0 && ' · '}
                    {r.reviewPath ? (
                      <Link href={`${localePrefix}${r.reviewPath}`} className="font-semibold text-primary hover:underline">
                        {r.name}
                      </Link>
                    ) : (
                      r.name
                    )}
                  </span>
                ))}
              </p>
            </>
          ) : (
            <div className="rounded-lg border border-dashed border-border bg-surface/50 p-6 text-center">
              <p className="text-sm text-text-muted">{data.ui.selectAtLeastTwo}</p>
            </div>
          )}

          {data.articleSlug && (
            <p className="mt-3 text-sm">
              <Link href={`${localePrefix}/power-local-llm/${data.articleSlug}`} className="font-bold text-primary hover:underline">
                {data.ui.readFullComparison.replace('{label}', data.label)} →
              </Link>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
