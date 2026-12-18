import { Fragment, type ReactNode } from 'react'

// Renders `backtick` spans as <code>; everything else (markdown links included,
// even with backticks in their label) goes to `render`.
export function withCodeSpans(text: string, render: (part: string) => ReactNode): ReactNode {
  const pieces: { code: boolean; value: string }[] = []
  let plain = ''
  for (const seg of text.split(/(\[[^\]]*\]\([^)]*\)|`[^`\n]+`)/g)) {
    if (seg.length > 2 && seg.startsWith('`') && seg.endsWith('`')) {
      pieces.push({ code: false, value: plain }, { code: true, value: seg.slice(1, -1) })
      plain = ''
    } else {
      plain += seg
    }
  }
  pieces.push({ code: false, value: plain })
  return pieces.map((p, i) =>
    p.code ? (
      <code key={i} className="bg-gray-100 text-text-primary px-1 py-0.5 rounded text-sm font-mono break-all">
        {p.value}
      </code>
    ) : (
      <Fragment key={i}>{p.value ? render(p.value) : null}</Fragment>
    )
  )
}
