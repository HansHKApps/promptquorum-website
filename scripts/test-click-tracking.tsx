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
  const base = { productName: 'Runpod', productCategory: 'cloud-gpu', lang: 'de' }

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
  const click: any = { vendor: 'Runpod', url: 'https://www.runpod.io', slot: 1, market: 'global', productKey: 'k', priceShown: false }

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

  // Render each in-text test arm for one device link and one non-device link, click it, check the props of the ONE event.
  const React = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { PathnameContext } = await import('next/dist/shared/lib/hooks-client-context.shared-runtime')
  const { AffiliateLink } = await import('../src/components/AffiliateLink')
  const { DeviceCard } = await import('../src/components/DeviceCard')
  const { PictureButtonsContext } = await import('../src/components/PictureButtonsContext')
  const { INLINE_BUTTON_TEST_ARMS } = await import('../src/lib/inline-button-test-arms.generated')
  const { isDeviceButtonPage, DEVICE_BUTTON_PAGES } = await import('../src/lib/device-links')
  const { pictureButtonFor } = await import('../src/lib/picture-buttons')

  // Calls the component inside a render (hooks work), then walks the returned elements to the <a>.
  const linkOf = (path: string, type: any, props: any): any => {
    let found: any
    const walk = (el: any) => {
      if (found || !el || typeof el !== 'object') return
      if (Array.isArray(el)) return el.forEach(walk)
      if (el.type === 'a') return void (found = el.props)
      if (el.type === DeviceCard) return walk(DeviceCard(el.props))
      walk(el.props?.children)
    }
    const Probe = () => { walk(type(props)); return null }
    renderToStaticMarkup(React.createElement(PathnameContext.Provider, { value: path },
      React.createElement(PictureButtonsContext.Provider, { value: true }, React.createElement(Probe))))
    return found
  }
  const press = (path: string, a: any) => {
    const s = stub(path)
    const dataset = Object.fromEntries(Object.entries(a).filter(([k]) => k.startsWith('data-')).map(([k, v]) => [k.slice(5), v]))
    a.onClick({ currentTarget: { dataset, classList: { contains: (c: string) => String(a.className).includes(c) } } })
    assert.equal(s.calls.length, 1)
    return s.calls[0].data
  }
  const pageFor = (arm: string, device: boolean) => Object.keys(INLINE_BUTTON_TEST_ARMS).find((p) => INLINE_BUTTON_TEST_ARMS[p] === arm && isDeviceButtonPage(p) === device)
  const product = { productName: 'Runpod', productCategory: 'cloud-gpu', url: 'https://www.runpod.io', lang: 'de', variant: 'button' as const }
  const deviceLink = { productName: 'Beelink SER8', productCategory: 'mini-pc', url: 'https://www.amazon.com/s?k=x', lang: 'de', variant: 'button' as const }
  const FORMAT: Record<string, string> = { P0: 'picture', T0: 'text', W: 'picture-text', S: 'picture-small' }
  assert.ok(pictureButtonFor('Runpod', product.url), 'the non-device sample needs a brand picture')

  for (const arm of ['P0', 'T0', 'W1', 'W2', 'W3', 'S1', 'S2', 'S3']) {
    const group = arm.replace(/\d$/, '') === 'P' ? 'P0' : arm === 'T0' ? 'T0' : arm === 'P0' ? 'P0' : arm[0]
    for (const device of [true, false]) {
      t(`${arm} ${device ? 'device card' : 'button'}: event props`, () => {
        const page = pageFor(arm, device)
        assert.ok(page, `no ${device ? 'device' : 'non-device'} page in arm ${arm}`)
        const a = linkOf(`/de${page}`, AffiliateLink, device ? deviceLink : product)
        if (device) {
          assert.match(a.href, /^\/go\/[a-z0-9-]+\?lang=de&page=/) // same link in every arm
          assert.equal(a.rel, 'nofollow sponsored noopener')
        } else assert.match(a.href, /runpod\.io/)
        const d = press(`/de${page}`, a)
        assert.deepEqual([d.inline_arm, d.inline_group, d.inline_round, d.element, d.shop_label, d.button_format],
          [arm, group, 'r1', device ? 'device-card' : 'button', 'off', FORMAT[group]])
        assert.equal(d.inline_wording !== '', group === 'W' || group === 'S')
        assert.equal(d.language, 'de')
        assert.equal(d.route_step, device ? 'device' : 'fixed')
        for (const k of ['destination_domain', 'product_category', 'product_name', 'price_range', 'source_page', 'partner', 'product', 'placement', 'page', 'has_tag', 'program', 'page_format', 'page_tag', 'locale', 'cluster', 'shop', 'shop_route_step', 'visitor_country'])
          assert.ok(k in d, `missing ${k}`)
        assert.equal(d.inline_combo.split('|').slice(0, 4).join('|'), `r1|/de${page}|${arm}|${d.element}`)
      })
    }
  }
  t('device card outside the test is the 21:9 card with inline_arm none and no inline_combo', () => {
    const path = DEVICE_BUTTON_PAGES.find((p) => !(p in INLINE_BUTTON_TEST_ARMS))!
    assert.ok(path)
    const a = linkOf(path, AffiliateLink, deviceLink)
    assert.equal(a.style.aspectRatio, '21 / 9')
    const d = press(path, a)
    assert.equal(d.inline_arm, 'none')
    assert.ok(!('inline_combo' in d))
  })

  if (failed) { console.log(`\n${failed} FAILED`); process.exit(1) }
  console.log('\nAll click-tracking tests passed')
}
main()
