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
