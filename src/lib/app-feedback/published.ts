// Published feedback for one app page. Pages read the snapshot written at approval time, never the database,
// so a database outage cannot remove published entries. Unset APP_FEEDBACK_SNAPSHOT_URL = nothing is shown.
export interface PublishedEntry {
  id: string
  date: string
  kind: 'feedback' | 'maker_message' | 'maker_reply'
  fromMaker: boolean
  name: string | null
  works: 'yes' | 'problems' | 'no' | null
  answers: Record<string, string>
  originalLang: string
  original: string
  translations: Record<string, string>
}

export const feedbackTag = (app: string): string => `app-feedback:${app}`

export async function getPublished(app: string): Promise<PublishedEntry[]> {
  const base = process.env.APP_FEEDBACK_SNAPSHOT_URL
  if (!base) return []
  const res = await fetch(`${base.replace(/\/$/, '')}/${app}.json`, { cache: 'force-cache', next: { tags: [feedbackTag(app)] } })
  if (res.status === 404) return [] // no feedback published for this app yet
  // Fail the render rather than cache a page without its feedback: the previous page stays up.
  if (!res.ok) throw new Error(`feedback snapshot ${app}: HTTP ${res.status}`)
  return (await res.json()) as PublishedEntry[]
}
