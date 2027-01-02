// Published feedback for app pages, the homepage and the feedback page. Read from the database through the Next data
// cache; publishing refreshes it by tag, so nothing needs a deployment. A failed read throws, so a page is never
// cached without its feedback (the previous version stays up).
import { unstable_cache } from 'next/cache'
import { dbUrl, feedbackDb } from './db'

export interface PublishedEntry {
  id: string
  app: string
  date: string
  kind: 'feedback' | 'maker_message' | 'maker_reply'
  fromMaker: boolean
  replyTo: string | null
  name: string | null
  works: 'yes' | 'problems' | 'no' | null
  answers: Record<string, string>
  originalLang: string
  original: string
  translations: Record<string, string>
}

export const ALL_TAG = 'app-feedback'
export const feedbackTag = (app: string): string => `app-feedback:${app}`

const COLUMNS = `id, app, to_char(published_at, 'YYYY-MM-DD') AS date, kind, maker_verified AS "fromMaker", reply_to AS "replyTo",
  name, works, answers, coalesce(left(detected_lang, 2), lang) AS "originalLang", text_original AS original, translations`

async function query(where: string, params: unknown[], limit: number): Promise<PublishedEntry[]> {
  const db = await feedbackDb()
  const { rows } = await db.query(`SELECT ${COLUMNS} FROM feedback WHERE status = 'published' ${where} ORDER BY published_at DESC LIMIT ${limit}`, params)
  return rows
}

// While building, ask once which apps have feedback at all, instead of once for each of the 1,200 app pages.
let building: Promise<Set<string>> | null = null
async function appsWithFeedback(): Promise<Set<string>> {
  building ??= feedbackDb().then((db) => db.query("SELECT DISTINCT app FROM feedback WHERE status = 'published'")).then((r) => new Set(r.rows.map((x) => x.app as string)))
  return building
}

export async function getPublished(app: string): Promise<PublishedEntry[]> {
  if (!dbUrl()) return []
  return unstable_cache(async () => {
    if (process.env.NEXT_PHASE === 'phase-production-build' && !(await appsWithFeedback()).has(app)) return []
    return query('AND app = $1', [app], 200)
  }, ['app-feedback', app], { tags: [feedbackTag(app)], revalidate: false })()
}

export async function getLatest(limit: number): Promise<PublishedEntry[]> {
  if (!dbUrl()) return []
  return unstable_cache(() => query('', [], limit), ['app-feedback-latest', String(limit)], { tags: [ALL_TAG], revalidate: false })()
}

// Best-of lists quote an app only with 3 published entries from different senders, and count "runs" answers from 5.
const MIN_ENTRIES = 3
const MIN_RUNS = 5

export interface AppReport { app: string; runs: { yes: number; total: number } | null; quote: PublishedEntry | null }

export async function getReports(list: string, apps: string[]): Promise<AppReport[]> {
  if (!dbUrl() || apps.length === 0) return []
  return unstable_cache(async () => {
    const db = await feedbackDb()
    const quoted = await db.query(
      `SELECT app FROM feedback WHERE status = 'published' AND kind = 'feedback' AND app = ANY($1)
       GROUP BY app HAVING count(DISTINCT coalesce(ip_hash, id::text)) >= ${MIN_ENTRIES}`, [apps])
    const runs = await db.query(
      `SELECT app, count(*) FILTER (WHERE kind = 'runs_yes')::int AS yes, count(*)::int AS total FROM feedback_signals
       WHERE kind IN ('runs_yes','runs_no') AND app = ANY($1) GROUP BY app HAVING count(*) >= ${MIN_RUNS}`, [apps])
    const reports: AppReport[] = []
    for (const app of apps) {
      const count = runs.rows.find((r) => r.app === app)
      const quote = quoted.rows.some((r) => r.app === app) ? (await query("AND app = $1 AND kind = 'feedback'", [app], 1))[0] : null
      if (count || quote) reports.push({ app, runs: count ? { yes: count.yes, total: count.total } : null, quote: quote ?? null })
    }
    return reports
  }, ['app-feedback-list', list], { tags: [ALL_TAG], revalidate: false })()
}
