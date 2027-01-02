// Active-reading rules of the review-page reader prompt, on a simulated clock.
import assert from 'node:assert/strict'
import { createReadingTracker } from '../src/lib/reader-prompt/activeReading'
import { READER_PROMPT_STRINGS } from '../src/lib/reader-prompt/strings'

const ON = { visible: true, focused: true, inArticle: true }
const VH = 800
type Tracker = ReturnType<typeof createReadingTracker>

/** Run seconds from..to-1; `act` may send input before each tick. Returns the active milliseconds. */
function run(t: Tracker, from: number, to: number, act: (t: Tracker, now: number, s: number) => void, state = ON): number {
  let ms = 0
  for (let s = from; s < to; s++) {
    act(t, s * 1000, s)
    ms = t.tick(s * 1000, state)
  }
  return ms
}
/** a reader: 200 px every 10 s */
const reading = (t: Tracker, now: number, s: number) => {
  if (s % 10 === 0) t.scroll(now, (s / 10) * 200, VH)
}
const idle = () => {}

assert.equal(run(createReadingTracker(), 0, 60, reading), 60_000, 'steady reading counts fully')
assert.equal(run(createReadingTracker(), 0, 60, idle), 0, 'a tab nobody touched never counts')
assert.equal(run(createReadingTracker(), 0, 120, (t, now, s) => s === 0 && t.input(now)), 20_000, 'pauses after 20 s without input')
assert.equal(run(createReadingTracker(), 0, 60, reading, { ...ON, visible: false }), 0, 'hidden tab')
assert.equal(run(createReadingTracker(), 0, 60, reading, { ...ON, focused: false }), 0, 'window without focus')
assert.equal(run(createReadingTracker(), 0, 60, reading, { ...ON, inArticle: false }), 0, 'article off screen')
assert.equal(run(createReadingTracker(), 0, 60, (t, now, s) => t.scroll(now, (s + 1) * 900, VH)), 0, 'scanning does not count')
assert.equal(run(createReadingTracker(), 0, 60, (t, now, s) => t.scroll(now, s * 100, VH)), 60_000, 'slow continuous scrolling counts')
{
  const t = createReadingTracker()
  run(t, 0, 10, reading)
  t.scroll(10_000, 5000, VH) // jump from the table of contents
  assert.equal(run(t, 10, 20, (tr, now) => tr.input(now)), 18_000, 'a jump costs 2 s, then counting resumes')
}
for (const lang of ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar']) {
  const s = READER_PROMPT_STRINGS[lang]
  assert.ok(s && Object.values(s).every(Boolean), `strings complete: ${lang}`)
}
console.log('reader prompt: all checks passed')
