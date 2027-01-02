// Everything Heisenberg does. Requests are signed with its private key; there is no password to copy or leak.
import { randomBytes, verify } from 'node:crypto'
import type { Pool } from 'pg'
import { ADMIN_PUBLIC_KEY } from './admin-key'
import { sha256 } from './submit'
import { TEXT_MAX, hasLink } from './validate'

const MAX_AGE_MS = 5 * 60_000

export function signedByOwner(timestamp: string | null, signature: string | null, body: string, now = Date.now(), publicKey = ADMIN_PUBLIC_KEY): boolean {
  if (!timestamp || !signature || !/^\d+$/.test(timestamp) || Math.abs(now - Number(timestamp)) > MAX_AGE_MS) return false
  try {
    return verify(null, Buffer.from(`${timestamp}.${body}`), publicKey, Buffer.from(signature, 'base64'))
  } catch {
    return false
  }
}

/** Everything the review screen shows, in one call. */
export async function overview(db: Pool) {
  const entries = await db.query(
    `SELECT id, app, kind, lang, detected_lang, name, works, answers, set_key, claims_maker, maker_verified, status,
       text_original, text_en, ai_pass, ai_reason, ai_explanation, ai_flags, review_requested, sent_to_maker_at, reply_to, writer_text, edited_at,
       created_at, published_at
     FROM feedback ORDER BY (status IN ('pending','unchecked','held')) DESC, cardinality(ai_flags) DESC, created_at DESC LIMIT 500`)
  const counts = await db.query('SELECT status, count(*)::int AS n FROM feedback GROUP BY status')
  const form = await db.query(
    `SELECT set_key, lang, count(*)::int AS opened, count(*) FILTER (WHERE started)::int AS started, count(*) FILTER (WHERE sent)::int AS sent
     FROM feedback_form_events WHERE created_at > now() - interval '28 days' GROUP BY set_key, lang ORDER BY opened DESC`)
  const quit = await db.query(
    `SELECT coalesce(last_field, 'nothing') AS field, count(*)::int AS n FROM feedback_form_events
     WHERE started AND NOT sent AND created_at > now() - interval '28 days' GROUP BY 1 ORDER BY n DESC`)
  const ratings = await db.query('SELECT stars, comment, created_at FROM feedback_ratings ORDER BY created_at DESC LIMIT 100')
  const reports = await db.query(
    `SELECT r.id, r.feedback_id, r.reason, r.created_at, f.app, f.text_en, f.text_original FROM feedback_reports r
     JOIN feedback f ON f.id = r.feedback_id WHERE NOT r.handled ORDER BY r.created_at`)
  const signals = await db.query('SELECT app, kind, count(*)::int AS n FROM feedback_signals GROUP BY app, kind ORDER BY n DESC LIMIT 200')
  const usage = await db.query('SELECT coalesce(sum(input_tokens),0)::int AS input, coalesce(sum(output_tokens),0)::int AS output FROM feedback')
  return { can_edit: true, entries: entries.rows, counts: counts.rows, form: form.rows, quit: quit.rows, ratings: ratings.rows, reports: reports.rows, signals: signals.rows, usage: usage.rows[0] }
}

const ID = /^[0-9a-f-]{36}$/

export async function setStatus(db: Pool, ids: string[], status: 'pending' | 'held' | 'rejected' | 'hidden'): Promise<string[]> {
  const { rows } = await db.query('UPDATE feedback SET status = $1 WHERE id = ANY($2::uuid[]) RETURNING app', [status, ids.filter((i) => ID.test(i))])
  return [...new Set(rows.map((r) => r.app as string))]
}

/** Publishes one entry that is waiting. Returns its app, or null when it is no longer waiting. */
export async function publishOne(db: Pool, id: string, translate: (text: string, lang: string) => Promise<Record<string, string>>): Promise<string | null> {
  if (!ID.test(id)) return null
  const { rows } = await db.query("SELECT app, text_original, coalesce(left(detected_lang, 2), lang) AS lang FROM feedback WHERE id = $1 AND status IN ('pending','unchecked')", [id])
  if (!rows[0]) return null
  const translations = await translate(rows[0].text_original, rows[0].lang)
  const done = await db.query("UPDATE feedback SET status = 'published', translations = $2, published_at = now() WHERE id = $1 AND status IN ('pending','unchecked')", [id, translations])
  return done.rowCount ? (rows[0].app as string) : null
}

/** A message the review screen shows as it is. */
export class EditRefused extends Error {}

/**
 * The owner corrects the text of one entry. Translates first and writes once, so a failed translation changes nothing.
 * The writer's own text is kept from before the first edit. Returns the app and whether the entry is public.
 */
export async function editEntry(
  db: Pool, id: string, text: string,
  translate: (text: string, lang: string, only?: readonly string[]) => Promise<Record<string, string>>,
): Promise<{ app: string; published: boolean }> {
  const next = text.trim()
  if (!next || next.length > TEXT_MAX) throw new EditRefused(`The text must have 1 to ${TEXT_MAX} characters.`)
  if (hasLink(next)) throw new EditRefused('Links are not allowed in the text.')
  if (!ID.test(id)) throw new EditRefused('This entry does not exist.')
  const { rows } = await db.query("SELECT app, status, text_original, coalesce(left(detected_lang, 2), lang) AS lang FROM feedback WHERE id = $1", [id])
  const row = rows[0]
  if (!row) throw new EditRefused('This entry does not exist.')
  const published = row.status === 'published'
  const english = row.lang === 'en'
  // A public entry needs every language again; a waiting one only the English copy (publishing translates the rest).
  const translations = published ? await translate(next, row.lang) : english ? {} : await translate(next, row.lang, ['en'])
  const textEn = english ? next : translations.en
  if (!textEn) throw new Error('translation missing: en')
  const done = await db.query(
    `UPDATE feedback SET writer_text = coalesce(writer_text, text_original), text_original = $2, text_en = $3,
       translations = CASE WHEN $4 THEN $5::jsonb ELSE translations END, edited_at = now()
     WHERE id = $1 AND status = $6 AND text_original = $7`,
    [id, next, textEn, published, JSON.stringify(translations), row.status, row.text_original])
  if (!done.rowCount) throw new EditRefused('The entry changed in the meantime. Reload and try again.')
  return { app: row.app as string, published }
}

export async function createMakerCode(db: Pool, app: string): Promise<string> {
  const code = randomBytes(12).toString('base64url')
  await db.query('UPDATE feedback_maker_codes SET active = false WHERE app = $1', [app])
  await db.query('INSERT INTO feedback_maker_codes (code_hash, app) VALUES ($1, $2)', [sha256(code), app])
  return code
}

export async function markSentToMaker(db: Pool, ids: string[]): Promise<void> {
  await db.query('UPDATE feedback SET sent_to_maker_at = now() WHERE id = ANY($1::uuid[])', [ids.filter((i) => ID.test(i))])
}

export async function handleReport(db: Pool, id: number): Promise<void> {
  await db.query('UPDATE feedback_reports SET handled = true WHERE id = $1', [id])
}

/** Retention promised in the privacy policy: unpublished entries 90 days, IP hashes 30 days. */
export async function cleanUp(db: Pool): Promise<void> {
  await db.query("DELETE FROM feedback WHERE status <> 'published' AND created_at < now() - interval '90 days'")
  await db.query("UPDATE feedback SET ip_hash = NULL WHERE ip_hash IS NOT NULL AND created_at < now() - interval '30 days'")
  await db.query("DELETE FROM feedback_form_events WHERE created_at < now() - interval '90 days'")
  await db.query('DELETE FROM feedback_ratings r WHERE NOT EXISTS (SELECT 1 FROM feedback f WHERE f.id = r.feedback_id)')
  await db.query('DELETE FROM feedback_reports r WHERE NOT EXISTS (SELECT 1 FROM feedback f WHERE f.id = r.feedback_id)')
}
