// One published entry. Server-rendered so search engines can read it.
import { optionLabel, tr, type Lang } from '@/lib/app-feedback/labels'
import type { PublishedEntry } from '@/lib/app-feedback/published'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { ReportButton } from './ReportButton'

const HARDWARE = ['os', 'chip', 'chipTier', 'memory', 'vram', 'model', 'imageModel', 'modelSize', 'quant', 'speed']

export function hardwareLine(entry: PublishedEntry, lang: Lang): string {
  return HARDWARE.filter((k) => entry.answers[k])
    .map((k) => {
      const v = optionLabel(k, entry.answers[k], lang)
      return k === 'memory' ? `${v} GB RAM` : k === 'vram' ? `${v} GB VRAM` : k === 'speed' ? `${v} tok/s` : v
    })
    .join(' · ')
}

export function FeedbackEntry({ entry, lang }: { entry: PublishedEntry; lang: Lang }) {
  const translated = entry.originalLang !== lang ? entry.translations[lang] : undefined
  const hardware = hardwareLine(entry, lang)
  const badge = entry.fromMaker ? tr('fromMaker', lang) : entry.kind === 'maker_message' ? tr('toMaker', lang) : entry.works ? tr(`w_${entry.works}`, lang) : ''
  return (
    <article id={`fb-${entry.id}`} className={`rounded-xl border p-4 ${entry.fromMaker ? 'border-primary bg-primary/5 ms-4' : 'border-primary/20'}`}>
      <p className="text-xs text-text-secondary">
        {badge && <strong className="text-text-primary">{badge} · </strong>}
        {entry.name && <span>{entry.name} · </span>}
        <time dateTime={entry.date}>{formatDisplayDate(entry.date, lang)}</time>
        {hardware && <span> · {hardware}</span>}
      </p>
      <p className="mt-2 whitespace-pre-line text-sm text-text-primary" dir="auto">{translated ?? entry.original}</p>
      {translated && (
        <details className="mt-2 text-xs text-text-secondary">
          <summary className="cursor-pointer">{tr('translated', lang)} {tr('original', lang)}</summary>
          <p className="mt-1 whitespace-pre-line" dir="auto" lang={entry.originalLang}>{entry.original}</p>
        </details>
      )}
      <ReportButton id={entry.id} lang={lang} />
    </article>
  )
}
