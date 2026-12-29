// Helpers for "best X" list pages (wave-1 list plan, 2026-12-26). A list's hand-written text (picks, advice) lives in the
// article file; every FACT about an app (price, platforms, licence, runs-where, last update, review link) is read here from the
// tool record at build time, so a list can never disagree with the app's review or tile.
import { localAiApps } from './apps-barrel'
import featureReviewIndex from '@/generated/feature-review-index.json'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { compareStrings } from './compare-i18n'
import { normalizeLicenseLabel } from './license-taxonomy'
import type { ToolRecord } from './apps/types'
import type { Language } from '@/lib/blog/blogContent'

export interface ListLabels {
  facts: string // "Facts from the app record"
  price: string
  platforms: string
  licence: string
  runs: string
  lastUpdate: string
  notDated: string
  readReview: string
  selfHosted: string
  quietWarning: string // contains {date}; shown when the app has had no update for more than 90 days
  colApp: string
  colBestFor: string
}

const REVIEW = featureReviewIndex as Record<string, { urlSlug: string; url: string }>
const OS: Record<string, string> = { mac: 'macOS', win: 'Windows', linux: 'Linux', ios: 'iOS', ipados: 'iPadOS', watchos: 'watchOS', android: 'Android', web: 'Web', rpi: 'Raspberry Pi' }
const QUIET_DAYS = 90

export function toolOf(slug: string): ToolRecord {
  const t = localAiApps.find((x) => x.slug === slug)
  if (!t) throw new Error(`list-kit: unknown tool slug "${slug}"`)
  return t
}

const prefix = (lang: Language) => (lang === 'en' ? '' : `/${lang}`)

/** Markdown link to the app's PromptQuorum review in the page language, or the plain name when it has no review. */
export function reviewLink(slug: string, lang: Language): string {
  const t = toolOf(slug)
  const r = REVIEW[slug]
  return r ? `[${t.name}](${prefix(lang)}${r.url})` : t.name
}

export function reviewHref(slug: string, lang: Language): string | null {
  const r = REVIEW[slug]
  return r ? `${prefix(lang)}${r.url}` : null
}

function platformList(t: ToolRecord, L: ListLabels): string {
  const p = (t.platforms ?? []).map((x) => (x === 'selfhosted' ? L.selfHosted : OS[x] ?? x))
  return p.length ? p.join(', ') : '–'
}

function priceWord(t: ToolRecord, lang: Language): string {
  const cs = compareStrings(lang)
  return t.price === 'free' ? cs.priceFree : t.price === 'freemium' ? cs.priceFreemium : t.price === 'paid' ? cs.pricePaid : cs.notStated
}

function runsWord(t: ToolRecord, lang: Language): string {
  const cs = compareStrings(lang)
  return t.locality === 'local' ? cs.localityLocal : t.locality === 'hybrid' ? cs.localityHybrid : cs.notStated
}

function licenceWord(t: ToolRecord, lang: Language): string {
  if (!t.license || t.license === 'TODO') return compareStrings(lang).notStated
  const label = normalizeLicenseLabel(t.license)
  if (label.length <= 40) return label
  // Long label: keep the part before the first comma. If that leaves a bracket half open, cut before the bracket instead
  // (e.g. "Open source (GPL-3.0 per package.json, BSD-3-Clause per LICENSE)" becomes "Open source …", never "Open source (GPL-3.0 per package.json …").
  const head = label.split(',')[0]!.trim()
  const open = head.indexOf('(')
  if (open > 0 && head.split('(').length > head.split(')').length) return `${head.slice(0, open).trim()} …`
  return head.length < label.length ? `${head} …` : head
}

function updateWord(t: ToolRecord, lang: Language, L: ListLabels): string {
  return t.lastUpstreamUpdate ? formatDisplayDate(t.lastUpstreamUpdate, lang) : L.notDated
}

/** True when the app's last upstream update is more than 90 days old (owner rule 2026-10-16: show a visible warning). */
export function isQuiet(t: ToolRecord, now: number = Date.now()): boolean {
  if (!t.lastUpstreamUpdate) return false
  const d = new Date(t.lastUpstreamUpdate).getTime()
  return !Number.isNaN(d) && (now - d) / 86_400_000 > QUIET_DAYS
}

/** One line of record facts for a pick, plus the quiet-project warning when it applies. */
export function factsLine(slug: string, lang: Language, L: ListLabels): string {
  const t = toolOf(slug)
  const parts = [
    `${L.price}: ${priceWord(t, lang)}`,
    `${L.runs}: ${runsWord(t, lang)}`,
    `${L.platforms}: ${platformList(t, L)}`,
    `${L.licence}: ${licenceWord(t, lang)}`,
    `${L.lastUpdate}: ${updateWord(t, lang, L)}`,
  ]
  const href = reviewHref(slug, lang)
  const warn = isQuiet(t) ? ` ⚠️ ${L.quietWarning.replace('{date}', updateWord(t, lang, L))}` : ''
  return `**${L.facts}:** ${parts.join(' · ')}.${warn}${href ? ` [${L.readReview}: ${t?.name ?? slug}](${href})` : ''}`
}

/** Rows for the picks table: app (linked), best for, price, platforms, licence, last update. */
export function pickRows(picks: Array<{ slug: string; bestFor: string }>, lang: Language, L: ListLabels): Array<Record<string, string>> {
  return picks.map((p) => {
    const t = toolOf(p.slug)
    return {
      [L.colApp]: reviewLink(p.slug, lang),
      [L.colBestFor]: p.bestFor,
      [L.price]: priceWord(t, lang),
      [L.platforms]: platformList(t, L),
      [L.licence]: licenceWord(t, lang),
      [L.lastUpdate]: updateWord(t, lang, L),
    }
  })
}

export const pickColumns = (L: ListLabels): string[] => [L.colApp, L.colBestFor, L.price, L.platforms, L.licence, L.lastUpdate]
