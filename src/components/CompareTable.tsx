import { AppLink as Link } from '@/components/AppLink'
import { AffiliateLink } from '@/components/AffiliateLink'
import { AFFILIATE_LINK_MARKER } from '@/lib/affiliate-links'
import type { CompareColumn, CompareRow, CompareTableUi } from '@/lib/power-local-llm/compare-data'

interface CompareTableProps {
  columns: CompareColumn[]
  rows: CompareRow[]
  lang: string
  ui: CompareTableUi
  /** Prepended to each review path, e.g. '/de' for non-English pages. */
  localePrefix?: string
  /** Category label used as the tracked product category on each site button. Omit for no buttons. */
  siteLinkCategory?: string
}

/**
 * Scroll cue for narrow screens: a soft shadow on the edge that still has hidden columns. Pure CSS
 * (cover gradients move with the content, shadow gradients stay put), so no script and no layout shift.
 */
const SCROLL_CUE_STYLE = {
  background: [
    'linear-gradient(to right, #fff 30%, rgba(255,255,255,0)) left center / 2rem 100% no-repeat local',
    'linear-gradient(to left, #fff 30%, rgba(255,255,255,0)) right center / 2rem 100% no-repeat local',
    'radial-gradient(farthest-side at 0 50%, rgba(15,23,42,0.28), rgba(15,23,42,0)) left center / 0.75rem 100% no-repeat scroll',
    'radial-gradient(farthest-side at 100% 50%, rgba(15,23,42,0.28), rgba(15,23,42,0)) right center / 0.75rem 100% no-repeat scroll #fff',
  ].join(', '),
} as const

/**
 * Side-by-side comparison table shared by the category articles and the homepage comparison tool.
 * "—" means "not stated in the project's own documentation", never "no".
 */
export function CompareTable({ columns, rows, lang, ui, localePrefix = '', siteLinkCategory }: CompareTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-white" style={SCROLL_CUE_STYLE}>
      <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="sticky left-0 bg-surface px-2 py-2 font-bold text-text-primary">
              {ui.tool}
            </th>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="px-2 py-2 font-bold text-text-primary">
                {c.label}
              </th>
            ))}
            <th scope="col" className="px-2 py-2 font-bold text-text-primary">
              {siteLinkCategory ? `${ui.review} · ${AFFILIATE_LINK_MARKER[lang] ?? AFFILIATE_LINK_MARKER.en}` : ui.review}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.slug} className="border-t border-border">
              <th scope="row" className="sticky left-0 bg-white px-2 py-2 font-semibold text-text-primary">
                {r.reviewPath ? (
                  <Link href={`${localePrefix}${r.reviewPath}`} className="text-primary hover:underline">
                    {r.name}
                  </Link>
                ) : (
                  r.name
                )}
                {r.update &&
                  (r.update.warn ? (
                    <span
                      className={`mt-1 block max-w-[16rem] rounded border px-1.5 py-0.5 text-[11px] font-bold leading-snug ${r.update.warn.dead ? 'border-gray-700 bg-gray-800 text-white' : 'border-hub-rose bg-hub-rose-tint text-hub-rose-ink'}`}
                    >
                      ⚠ {r.update.warn.badge}
                      <span className="block font-semibold">{r.update.text}</span>
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-[11px] font-normal text-text-muted">{r.update.text}</span>
                  ))}
              </th>
              {columns.map((c) => (
                <td key={c.key} className={`px-2 py-2 ${r.cells[c.key] === '—' ? 'text-text-muted' : 'text-text-secondary'}`}>
                  {r.cells[c.key] ?? '—'}
                </td>
              ))}
              <td className="px-2 py-2">
                <div className="flex max-w-[8.5rem] flex-col items-start gap-1.5 [&_a]:max-w-full [&_a]:[overflow-wrap:anywhere]">
                  {r.reviewPath ? (
                    <Link href={`${localePrefix}${r.reviewPath}`} className="whitespace-nowrap font-semibold text-primary hover:underline">
                      {ui.readReview} →
                    </Link>
                  ) : (
                    <span className="text-text-muted">—</span>
                  )}
                  {siteLinkCategory && r.siteUrl && (
                    <AffiliateLink url={r.siteUrl} productName={r.name} productCategory={siteLinkCategory} lang={lang} variant="button" showMarker={false} />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
