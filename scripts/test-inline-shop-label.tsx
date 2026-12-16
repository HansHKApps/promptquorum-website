// Shop-name label of the in-text button test: assignment lookup, the 9-locale forms, and that the shop name matches where the link leads.
// Run: npm run test:inline-shop-label
import assert from 'node:assert/strict'
let failed = 0
const t = (name: string, fn: () => void) => { try { fn(); console.log(`PASS ${name}`) } catch (e) { failed++; console.log(`FAIL ${name}\n  ${e instanceof Error ? e.message : e}`) } }
async function main() {
  const m = await import('../src/lib/inline-button-test')
  const { INLINE_SHOP_LABEL } = await import('../src/lib/inline-shop-label.generated')
  const { INLINE_BUTTON_TEST_ARMS } = await import('../src/lib/inline-button-test-arms.generated')
  const { DEVICES, resolveDevice } = await import('../src/lib/affiliate-routing/devices')
  const { deviceShopName, hostOf } = await import('../src/lib/inline-shop-name')
  const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ar', 'ko']
  t('only W and S pages carry a value; all locales of a page share it', () => {
    for (const [p, v] of Object.entries(INLINE_SHOP_LABEL)) {
      assert.match(INLINE_BUTTON_TEST_ARMS[p], /^[WS]/, p)
      for (const l of ['', '/de', '/ja', '/ar', '/ko']) assert.equal(m.shopLabelOn(`${l}${p}`), v === 'on', `${l}${p}`)
    }
    assert.equal(m.shopLabelOn('/power-local-llm/not-in-the-test'), false)
  })
  t('every W/S wording x 9 locales has a shop form that contains the shop; without a shop the normal wording', () => {
    for (const l of LANGS) for (const a of ['W1', 'W2', 'W3', 'S1', 'S2', 'S3'] as const) {
      assert.ok(m.inlineButtonShopWording(a, l, 'Amazon.de')!.includes('Amazon.de'), `${l}/${a}`)
      assert.equal(m.inlineButtonShopWording(a, l, null), m.inlineButtonWording(a, l))
    }
    assert.equal(m.inlineButtonShopWording('P0', 'en', 'Amazon.de'), undefined)
    assert.equal(m.inlineButtonShopWording('T0', 'en', 'Amazon.de'), undefined)
    assert.equal(m.inlineButtonShopWording('W1', 'en', 'Amazon.de'), 'Check price at Amazon.de')
  })
  t('shop name never names a shop the link does not lead to (every device x country x language)', () => {
    const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
    let n = 0
    for (const d of DEVICES) for (const c of ['US', 'DE', 'FR', 'JP', 'KR', 'CN', 'ES', 'BR', 'AE', 'GB', 'IN', null]) for (const l of LANGS) {
      const r = resolveDevice(d.key, c, l)!
      const name = deviceShopName(r)
      // a maker's own site shows the brand only when the host contains it, else the host
      if (!r.resolved) assert.ok(name === hostOf(r.destination) || flat(r.destination).includes(flat(name)), `${d.key}/${c}: ${name} -> ${r.destination}`)
      else assert.equal(name, r.resolved.merchant)
      assert.ok(name.length > 1); n++
    }
    assert.ok(n > 1000)
  })
  if (failed) { console.log(`\n${failed} test(s) failed`); process.exit(1) }
  console.log('\nAll shop-label tests passed')
}
main()
