import { Fragment, type ReactNode } from 'react'

// Shared "stressed text" renderer: turns **word** markers into a semantically bold span.
// Source strings stay plain, translatable text with inline markers — this only changes how a
// qualifying passage paints. Rule (owner decision, balcony-solar DE pilot): apply markers only to
// a passage of two or more sentences, or a single sentence over ten words; short UI labels and
// nav microcopy are left alone. Used by HubTemplate and HubExplore, so it lives outside both to
// avoid a circular import between them.
//
// Also renders markdown links [label](https://…) (GEO Rule 44: sources in hub copy are clickable).
// External links open in a new tab; OutboundUtmTagger adds the source tag after hydration.
const LINK_RE = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g

function renderBold(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={`${keyPrefix}b${i}`} className="font-bold text-hub-indigo-ink">
        {part}
      </strong>
    ) : (
      <Fragment key={`${keyPrefix}t${i}`}>{part}</Fragment>
    ),
  )
}

export function renderEmphasis(text: string): ReactNode {
  if (!text.includes('**') && !text.includes('](')) return text
  const out: ReactNode[] = []
  let last = 0
  let n = 0
  for (const m of text.matchAll(LINK_RE)) {
    const start = m.index ?? 0
    if (start > last) out.push(...renderBold(text.slice(last, start), `s${n}`))
    const href = m[2]
    const external = /^https?:\/\//.test(href)
    out.push(
      <a
        key={`l${n}`}
        href={href}
        className="font-medium text-hub-indigo-ink underline underline-offset-2 hover:no-underline"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {renderBold(m[1], `l${n}`)}
      </a>,
    )
    last = start + m[0].length
    n++
  }
  if (last < text.length) out.push(...renderBold(text.slice(last), `s${n}`))
  return out
}

// Plain-text form for JSON-LD and meta: drops link syntax and bold markers, keeps the label text.
export function stripInlineMarkdown(text: string): string {
  return text.replace(LINK_RE, '$1').replace(/\*\*(.+?)\*\*/g, '$1')
}
