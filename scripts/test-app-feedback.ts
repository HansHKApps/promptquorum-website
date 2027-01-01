// Offline test of the submit pipeline against a real Postgres with a stand-in checker (no AI calls, no cost).
// Usage: APP_FEEDBACK_TEST_DB=postgres://... npx -y tsx@4.21.0 scripts/test-app-feedback.ts
import assert from 'node:assert/strict'
import pg from 'pg'
import { generateKeyPairSync, sign } from 'node:crypto'
import { createMakerCode, overview, publishOne, setStatus, signedByOwner } from '../src/lib/app-feedback/admin'
import { SCHEMA_SQL } from '../src/lib/app-feedback/schema'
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
  const code = await createMakerCode(db, 'ollama')
  assert.ok(code.length >= 12)
  await db.end()
  console.log('app-feedback: review checks passed')
}
