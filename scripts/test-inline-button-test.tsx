// Tests for the in-text button test: arm lookup, wording completeness and the text rules. No network, no browser.
// Run: npm run test:inline-button-test (npx -y tsx@4.21.0 scripts/test-inline-button-test.tsx)
import assert from 'node:assert/strict'
let failed = 0
const t = (name: string, fn: () => void) => { try { fn(); console.log(`PASS ${name}`) } catch (e) { failed++; console.log(`FAIL ${name}\n  ${e instanceof Error ? e.message : e}`) } }
async function main() {
  const m = await import('../src/lib/inline-button-test')
  const { INLINE_BUTTON_TEST_ARMS } = await import('../src/lib/inline-button-test-arms.generated')
  const some = Object.entries(INLINE_BUTTON_TEST_ARMS)
  t('lookup strips the locale prefix, trailing slash, query and hash', () => {
    const [path, arm] = some[0]
    for (const p of [path, `/de${path}`, `/ja${path}/`, `/ar${path}?x=1`, `/ko${path}#top`]) assert.equal(m.inlineButtonArmFor(p).arm, arm, p)
  })
  t('pages outside the test render as P0 and are marked not in test', () => {
    const r = m.inlineButtonArmFor('/power-local-llm/not-in-the-test')
    assert.deepEqual([r.arm, r.group, r.inTest], ['P0', 'P0', false])
  })
  t('groups map correctly', () => {
    for (const [p, arm] of some) assert.equal(m.inlineButtonArmFor(p).group, arm.startsWith('W') ? 'W' : arm.startsWith('S') ? 'S' : arm)
  })
  const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ar', 'ko']
  const ARMS = ['W1', 'W2', 'W3', 'S1', 'S2', 'S3'] as const
  t('wording exists for 6 arms x 9 locales, none identical to English outside en except by design', () => {
    for (const l of LANGS) for (const a of ARMS) { const w = m.inlineButtonWording(a, l); assert.ok(w && w.length > 1 && w.length <= 40, `${l}/${a}: ${w}`) }
    for (const l of LANGS.filter((x) => x !== 'en')) for (const a of ARMS) assert.notEqual(m.inlineButtonWording(a, l), m.inlineButtonWording(a, 'en'), `${l}/${a} is untranslated`)
  })
  t('P0 and T0 carry no wording', () => { assert.equal(m.inlineButtonWording('P0', 'en'), undefined); assert.equal(m.inlineButtonWording('T0', 'de'), undefined) })
  t('text rules: no digits, currency, or banned superlatives in any line (EN + locale equivalents)', () => {
    const banned = /(\d|[$€£¥]|\bbest\b|\bcheap|\blowest\b|\bonly\b|guarantee|günstig|beste|billig|meilleur|pas cher|mejor|barato|melhor|最安|最高|最佳|最低|أفضل|أرخص|최저|최고)/i
    for (const l of LANGS) for (const a of ARMS) { const w = m.inlineButtonWording(a, l)!; assert.ok(!banned.test(w), `${l}/${a}: ${w}`) }
  })
  if (failed) { console.log(`\n${failed} test(s) failed`); process.exit(1) }
  console.log('\nAll inline-button-test tests passed')
}
main()
