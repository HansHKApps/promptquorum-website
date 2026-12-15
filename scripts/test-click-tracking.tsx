// Click-tracking tests (order 2026-12-06): picture-button vs text format, per-page composite properties, has_tag split,
// ONE event per banner click via /go (no double event), and the test-click flag. No network, no browser.
// Run: npm run test:click-tracking   (npx -y tsx@4.21.0 scripts/test-click-tracking.tsx)
import assert from 'node:assert/strict'

let failed = 0
const t = (name: string, fn: () => void) => {
  try { fn(); console.log(`PASS ${name}`) } catch (e) { failed++; console.log(`FAIL ${name}\n  ${e instanceof Error ? e.message : e}`) }
}

function stub(pathname: string, search = '') {
  const calls: { name: string; data: Record<string, any> }[] = []
  const store = new Map<string, string>()
  ;(globalThis as any).window = {
    location: { pathname, search, href: `https://www.promptquorum.com${pathname}${search}`, hostname: 'www.promptquorum.com' },
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
    matchMedia: () => ({ matches: false }),
    umami: { track: (name: string, data: Record<string, any>) => calls.push({ name, data }) },
  }
  ;(globalThis as any).document = { title: '' }
  return { calls }
}

async function main() {
  const { trackAffiliateClick } = await import('../src/lib/tracking/affiliate')
  const { trackAffBanner } = await import('../src/lib/tracking/affiliate-banner')
  const { trackAskHansLink } = await import('../src/lib/tracking/askhans-links')
  const base = { productName: 'RunPod', productCategory: 'cloud-gpu', lang: 'de' }

  t('picture-button click: button_format picture, page_format and page_tag (untagged) carry the page path', () => {
    const s = stub('/de/power-local-llm/runpod-review')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io/de', format: 'picture' })
    assert.equal(s.calls.length, 1)
    const d = s.calls[0].data
    assert.equal(s.calls[0].name, 'affiliate_click')
    assert.equal(d.button_format, 'picture')
    assert.equal(d.page_format, '/de/power-local-llm/runpod-review|picture')
    assert.equal(d.page_tag, '/de/power-local-llm/runpod-review|notag')
    assert.equal(d.has_tag, false)
    assert.equal(d.placement, 'inline') // unchanged key
  })

  t('text link click: button_format text; a link with a partner code is has_tag true and page_tag tag', () => {
    const s = stub('/power-local-llm/x')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io/?ref=abc', format: 'text' })
    const d = s.calls[0].data
    assert.equal(d.button_format, 'text')
    assert.equal(d.has_tag, true)
    assert.equal(d.page_tag, '/power-local-llm/x|tag')
  })

  t('in-text button test props: arm, group and wording on the SAME affiliate_click event; button_format picture-small / picture-text', () => {
    const s = stub('/de/power-local-llm/runpod-review')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io/de', format: 'picture-small', arm: 'S2', wording: 'Preise ansehen' })
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io/de', format: 'picture-text', arm: 'W1', wording: 'Preis prüfen' })
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io/de', format: 'text', arm: 'T0', wording: '' })
    const [a, b, c] = s.calls.map((x) => x.data)
    assert.equal(s.calls.length, 3)
    assert.deepEqual([a.button_format, a.inline_arm, a.inline_group, a.inline_wording], ['picture-small', 'S2', 'S', 'Preise ansehen'])
    assert.deepEqual([b.button_format, b.inline_arm, b.inline_group, b.inline_wording], ['picture-text', 'W1', 'W', 'Preis prüfen'])
    assert.deepEqual([c.button_format, c.inline_arm, c.inline_group, c.inline_wording], ['text', 'T0', 'T0', ''])
    assert.equal(a.page_format, '/de/power-local-llm/runpod-review|picture-small') // composite value keeps working
    assert.equal(a.placement, 'inline') // existing keys unchanged
  })

  t('page outside the test reports inline_arm none', () => {
    const s = stub('/power-local-llm/x')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io' })
    assert.equal(s.calls[0].data.inline_arm, 'none')
    assert.equal(s.calls[0].data.inline_group, 'none')
  })

  t('format absent (old callers) counts as text', () => {
    const s = stub('/power-local-llm/x')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io' })
    assert.equal(s.calls[0].data.button_format, 'text')
  })

  t('internal and /go links never fire affiliate_click (banner click = ONE event, no double)', () => {
    const s = stub('/power-local-llm/x')
    trackAffiliateClick({ ...base, url: '/go/cloud-gpu?lang=en&page=%2Fx&src=banner' })
    trackAffiliateClick({ ...base, url: '/local-llms/best-mini-pcs-local-llm' })
    assert.equal(s.calls.length, 0)
  })

  const ctx: any = { bannerId: 'b1', cell: 'A1', format: 'single', merchantCount: 1, placement: 'AP1', phase: 2, category: 'cloud-gpu' }
  const click: any = { vendor: 'RunPod', url: 'https://www.runpod.io', slot: 1, market: 'global', productKey: 'k', priceShown: false }

  t('one banner click = exactly one event (aff_banner_click)', () => {
    const s = stub('/power-local-llm/x')
    trackAffBanner('aff_banner_click', ctx, click)
    assert.deepEqual(s.calls.map((c) => c.name), ['aff_banner_click'])
  })

  t('is_test is ABSENT by default on all three click events', () => {
    const s = stub('/power-local-llm/x')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io' })
    trackAffBanner('aff_banner_click', ctx, click)
    trackAskHansLink({ source: 'picture', category: 'c', linkId: 'l', lang: 'en', url: 'https://example.com' })
    assert.equal(s.calls.length, 3)
    for (const c of s.calls) assert.ok(!('is_test' in c.data), c.name + ' must not carry is_test')
  })

  t('?pqtest=1 sets is_test true on all three events and stays on later pages; ?pqtest=0 clears it', () => {
    const s = stub('/power-local-llm/x', '?pqtest=1')
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io' })
    ;(globalThis as any).window.location.search = '' // next page, no parameter: the flag is remembered
    trackAffBanner('aff_banner_click', ctx, click)
    trackAskHansLink({ source: 'link_card', category: 'c', linkId: 'l', lang: 'en', url: 'https://example.com' })
    assert.equal(s.calls.length, 3)
    for (const c of s.calls) assert.equal(c.data.is_test, true, c.name)
    ;(globalThis as any).window.location.search = '?pqtest=0'
    trackAffiliateClick({ ...base, url: 'https://www.runpod.io' })
    assert.ok(!('is_test' in s.calls[3].data))
  })

  if (failed) { console.log(`\n${failed} FAILED`); process.exit(1) }
  console.log('\nAll click-tracking tests passed')
}
main()
