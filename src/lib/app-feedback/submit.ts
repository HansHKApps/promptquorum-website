// Submit pipeline, independent of Next so it can be tested against any Postgres with a stand-in checker.
import { createHash, randomBytes } from 'node:crypto'
import type { Pool } from 'pg'
import type { AppContext, CheckResult } from './check'
import type { SetKey } from './forms'
import { MIN_FILL_MS, cleanAnswers, dupKey, hasLink, type Submission } from './validate'

export const DAILY_CHECK_CAP = 500

export interface Deps {
  db: Pool
  app: AppContext & { set: SetKey }
  ipHash: string
  check: ((answers: Record<string, string>, text: string) => Promise<CheckResult>) | null
  dailyCap?: number
  /** true when the request carried a valid maker link for this app */
  makerVerified?: boolean
}

export type Outcome =
  | { result: 'pass' | 'unchecked'; id: string; deleteToken: string }
  | { result: 'fail'; id: string; deleteToken: string; reason: string; explanation: string }
  | { result: 'rejected'; reason: 'link' | 'duplicate' | 'spam' }

export const sha256 = (s: string): string => createHash('sha256').update(s).digest('hex')

export async function submitFeedback(input: Submission, deps: Deps): Promise<Outcome> {
  // Bots: filled honeypot or impossibly fast. Nothing is stored and no AI call is made.
  if (input.website || input.elapsedMs < MIN_FILL_MS) return { result: 'rejected', reason: 'spam' }
  if (hasLink(input.text) || hasLink(input.name ?? '')) return { result: 'rejected', reason: 'link' }

  const dup = sha256(dupKey(input.app, input.text))
  // Only an entry that is waiting or public blocks a repeat, so a failed text can be sent again.
  const seen = await deps.db.query(
    "SELECT 1 FROM feedback WHERE dup_hash = $1 AND status IN ('pending','unchecked','held','published') LIMIT 1", [dup])
  if (seen.rowCount) return { result: 'rejected', reason: 'duplicate' }

  const answers = cleanAnswers(deps.app.set, input.answers)
  let check: CheckResult | null = null
  if (deps.check) {
    const used = await deps.db.query("SELECT count(*)::int AS n FROM feedback WHERE ai_model IS NOT NULL AND created_at > now() - interval '1 day'")
    if (used.rows[0].n < (deps.dailyCap ?? DAILY_CHECK_CAP)) {
      try {
        check = await deps.check(answers, input.text)
      } catch (err) {
        console.error('[app-feedback] check unavailable:', err instanceof Error ? err.message : err)
      }
    }
  }

  const v = check?.verdict
  const status = !v ? 'unchecked' : v.pass ? 'pending' : 'failed'
  const deleteToken = randomBytes(24).toString('base64url')
  const { rows } = await deps.db.query(
    `INSERT INTO feedback (app, kind, lang, text_original, name, works, answers, set_key, claims_maker, status,
       ai_pass, ai_reason, ai_explanation, ai_flags, ai_model, input_tokens, output_tokens, detected_lang, text_en,
       delete_token_hash, ip_hash, dup_hash, maker_verified, reply_to)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24) RETURNING id`,
    [input.app, deps.makerVerified && input.replyTo ? 'maker_reply' : input.kind, input.lang, input.text, input.name || null, input.works ?? null, answers, deps.app.set,
      input.claimsMaker, status, v?.pass ?? null, v?.reason ?? null, v?.explanation ?? null, v?.flags ?? [],
      check?.model ?? null, check?.inputTokens ?? null, check?.outputTokens ?? null, v?.detected_lang ?? null, v?.text_en ?? null,
      sha256(deleteToken), deps.ipHash, dup, !!deps.makerVerified, deps.makerVerified ? input.replyTo ?? null : null])
  const id = rows[0].id as string

  if (v && !v.pass) return { result: 'fail', id, deleteToken, reason: v.reason, explanation: v.explanation }
  return { result: v ? 'pass' : 'unchecked', id, deleteToken }
}
