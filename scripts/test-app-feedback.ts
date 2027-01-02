// Offline test of the submit pipeline against a real Postgres with a stand-in checker (no AI calls, no cost).
// Usage: APP_FEEDBACK_TEST_DB=postgres://... npx -y tsx@4.21.0 scripts/test-app-feedback.ts
import assert from 'node:assert/strict'
import pg from 'pg'
import { NextRequest } from 'next/server'
import { POST } from '../src/app/api/app-feedback/admin/route'
import { generateKeyPairSync, sign } from 'node:crypto'
import { createMakerCode, editEntry, overview, publishOne, setStatus, signedByOwner } from '../src/lib/app-feedback/admin'
import { SCHEMA_SQL } from '../src/lib/app-feedback/schema'
import { proposeCorrection } from '../src/lib/app-feedback/propose'
import type { CheckResult } from '../src/lib/app-feedback/check'
import type { Deps } from '../src/lib/app-feedback/submit'
import { SUB_SET, fieldsFor } from '../src/lib/app-feedback/forms'
import { submitFeedback } from '../src/lib/app-feedback/submit'
import { submitSchema, cleanAnswers, hasLink } from '../src/lib/app-feedback/validate'

async function main() {
const url = process.env.APP_FEEDBACK_TEST_DB
if (!url) throw new Error('set APP_FEEDBACK_TEST_DB to an empty throwaway database')
const db = new pg.Pool({ connectionString: url })
const schema = SCHEMA_SQL
await db.query(schema)
await db.query(schema) // safe to run twice

assert.equal(Object.keys(SUB_SET).length, 94)

// A correction that fails, hangs or changes nothing gives no proposal, and the written text is then submitted.
const written = 'Runs Qwen on my 16 GB Mac, first answer takes about ten secnds.'
const reply = (status: number, corrected: string) => async () => new Response(JSON.stringify({ corrected }), { status })
assert.equal(await proposeCorrection(written, async () => { throw new Error('offline') }), null)
assert.equal(await proposeCorrection(written, reply(502, 'x')), null)
assert.equal(await proposeCorrection(written, reply(429, 'x')), null)
assert.equal(await proposeCorrection(written, () => new Promise<Response>(() => {}), 50), null)
assert.equal(await proposeCorrection(written, reply(200, written)), null)
assert.equal(await proposeCorrection(written, reply(200, written.replace('secnds', 'seconds'))), written.replace('secnds', 'seconds'))
assert.ok(fieldsFor('chat').speed && !fieldsFor('translation').speed, 'tokens/sec only where it makes sense')
assert.deepEqual(cleanAnswers('translation', { from: 'de', speed: '5-15', os: 'macos', memory: '7', x: '1' }), { from: 'de', os: 'macos' })
assert.ok(hasLink('see www.example.com') && hasLink('try foo.io now') && !hasLink('It runs on my Mac, e.g. with 16 GB.'))

const base = { app: 'ollama', kind: 'feedback', lang: 'de', works: 'yes', accepted: true, elapsedMs: 20000,
  text: 'Runs Qwen on my 16 GB Mac, first answer takes about ten seconds.' }
assert.ok(submitSchema.safeParse(base).success)
assert.ok(!submitSchema.safeParse({ ...base, works: undefined }).success)
assert.ok(!submitSchema.safeParse({ ...base, accepted: false }).success)
assert.ok(!submitSchema.safeParse({ ...base, text: 'great app' }).success)

let calls = 0
const verdict = (pass: boolean) => async (): Promise<CheckResult> => { calls++; return { model: 'stub', inputTokens: 1, outputTokens: 1,
  verdict: { pass, reason: pass ? 'ok' : 'no_insight', explanation: 'x', detected_lang: 'en', text_en: 'x', flags: [] } } }
const deps = (check: Deps['check'], extra: Partial<Deps> = {}): Deps => ({ db, ipHash: 'h', check, app: { name: 'Ollama', tagline: 't', categories: ['inference-engines'], set: 'runtime' as const }, ...extra })
const input = (over: Record<string, unknown>) => submitSchema.parse({ ...base, ...over })
const row = async (id: string) => (await db.query('SELECT * FROM feedback WHERE id = $1', [id])).rows[0]

assert.equal((await submitFeedback(input({ website: 'spam' }), deps(verdict(true)))).result, 'rejected')
assert.equal((await submitFeedback(input({ elapsedMs: 100 }), deps(verdict(true)))).result, 'rejected')
assert.equal(calls, 0, 'bots cost nothing')

const ok = await submitFeedback(input({ answers: { speed: '5-15', junk: 'y' } }), deps(verdict(true)))
assert.equal(ok.result, 'pass')
const stored = await row(ok.id)
assert.equal(stored.status, 'pending')
assert.deepEqual(stored.answers, { speed: '5-15' })
assert.notEqual(stored.delete_token_hash, ok.deleteToken, 'token is stored hashed')

const dup = await submitFeedback(input({ text: base.text.toUpperCase() + '!!' }), deps(verdict(true)))
assert.deepEqual(dup, { result: 'rejected', reason: 'duplicate' })

const text = 'A different but long enough text that the checker will not accept here.'
const bad = await submitFeedback(input({ text }), deps(verdict(false)))
assert.equal(bad.result, 'fail')
assert.equal((await row(bad.id)).status, 'failed')
assert.equal((await submitFeedback(input({ text }), deps(verdict(true)))).result, 'pass', 'a failed text can be resent')

const down = await submitFeedback(input({ text: 'The service is down but this feedback must not get lost at all.' }), deps(async () => { throw new Error('down') }))
assert.equal(down.result, 'unchecked')
assert.equal((await row(down.id)).status, 'unchecked')

const before = calls
const capped = await submitFeedback(input({ text: 'Over the daily limit, so this one waits for a manual look instead.' }), deps(verdict(true), { dailyCap: 0 }))
assert.equal(capped.result, 'unchecked')
assert.equal(calls, before)

const own = 'The correction service failed here, and this text must still arrive unchanged.'
const proposed = await proposeCorrection(own, async () => { throw new Error('down') })
const kept = await submitFeedback(input({ text: proposed ?? own }), deps(verdict(true)))
assert.ok(kept.result === 'pass')
assert.equal((await row(kept.id)).text_original, own)

await db.end()
console.log('app-feedback: all checks passed')
}
main().then(reviewMain).catch((e) => { console.error(e); process.exit(1) })

// ---- review and publishing (Heisenberg side of the website) ----
async function reviewMain() {
  const db = new pg.Pool({ connectionString: process.env.APP_FEEDBACK_TEST_DB })
  await db.query('TRUNCATE feedback, feedback_maker_codes')
  const { publicKey, privateKey } = generateKeyPairSync('ed25519')
  const pem = publicKey.export({ type: 'spki', format: 'pem' }).toString()
  const now = Date.now(), body = '{"action":"overview"}'
  const sig = sign(null, Buffer.from(`${now}.${body}`), privateKey).toString('base64')
  assert.ok(signedByOwner(String(now), sig, body, now, pem))
  assert.ok(!signedByOwner(String(now), sig, body + ' ', now, pem), 'changed body')
  assert.ok(!signedByOwner(String(now), sig, body, now + 600_000, pem), 'too old')
  assert.ok(!signedByOwner(String(now), null, body, now, pem))
  assert.ok(!signedByOwner(String(now), sig, body, now), 'another key')

  const res = await submitFeedback(submitSchema.parse({ app: 'ollama', kind: 'feedback', lang: 'de', works: 'yes', accepted: true, elapsedMs: 9000, text: 'A concrete entry about speed on my sixteen gigabyte computer.' }),
    { db, ipHash: 'h', check: null, app: { name: 'Ollama', tagline: 't', categories: ['inference-engines'], set: 'runtime' } })
  assert.ok(res.result === 'unchecked')
  await assert.rejects(publishOne(db, res.id, async () => { throw new Error('no translation') }))
  assert.equal((await overview(db)).entries[0].status, 'unchecked', 'stays waiting when translation fails')
  assert.deepEqual(await setStatus(db, [res.id], 'held'), ['ollama'])
  assert.equal(await publishOne(db, res.id, async () => ({})), null, 'held is not published')
  await setStatus(db, [res.id], 'pending')
  assert.equal(await publishOne(db, res.id, async () => ({ de: 'x' })), 'ollama')
  assert.equal(await publishOne(db, res.id, async () => ({})), null, 'not twice')
  // Owner edit: the writer's own text is kept, translations are renewed, a failed translation changes nothing.
  const read = async () => (await db.query('SELECT * FROM feedback WHERE id = $1', [res.id])).rows[0]
  const first = (await read()).text_original as string
  const seen: string[] = []
  const translate = async (t: string, from: string) => { seen.push(from); return { en: `en:${t}`, fr: `fr:${t}` } }
  await assert.rejects(editEntry(db, res.id, 'Changed text.', async () => { throw new Error('no translation') }))
  await assert.rejects(editEntry(db, res.id, 'See www.example.com', translate), /Links/)
  await assert.rejects(editEntry(db, res.id, '   ', translate), /characters/)
  await assert.rejects(editEntry(db, res.id, 'x'.repeat(2001), translate), /characters/)
  assert.equal((await read()).text_original, first)
  assert.equal((await read()).writer_text, null)
  assert.deepEqual(await editEntry(db, res.id, 'First correction.', translate), { app: 'ollama', published: true })
  assert.equal((await read()).text_en, 'en:First correction.', 'written in German')
  await db.query("UPDATE feedback SET detected_lang = 'en' WHERE id = $1", [res.id])
  await editEntry(db, res.id, 'Second correction.', translate)
  const edited = await read()
  assert.equal(edited.writer_text, first, 'never overwritten')
  assert.equal(edited.text_original, 'Second correction.')
  assert.equal(edited.text_en, 'Second correction.', 'English needs no translation for the English copy')
  assert.equal(edited.translations.fr, 'fr:Second correction.')
  assert.ok(edited.edited_at)
  await db.query("UPDATE feedback SET detected_lang = 'de' WHERE id = $1", [res.id])
  await editEntry(db, res.id, 'Dritte Korrektur.', translate)
  assert.equal((await read()).text_en, 'en:Dritte Korrektur.')
  assert.equal(seen.at(-1), 'de')
  assert.equal((await overview(db)).can_edit, true)

  // The real route refuses an edit without a valid signature, before it touches the database.
  const unsigned = await POST(new NextRequest('http://localhost/api/app-feedback/admin', { method: 'POST', body: JSON.stringify({ action: 'edit', id: res.id, text: 'Unsigned.' }) }))
  assert.equal(unsigned.status, 401)
  assert.equal((await read()).text_original, 'Dritte Korrektur.')

  const code = await createMakerCode(db, 'ollama')
  assert.ok(code.length >= 12)
  await db.end()
  console.log('app-feedback: review checks passed')
}
