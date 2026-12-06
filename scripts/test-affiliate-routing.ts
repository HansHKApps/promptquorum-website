// Unit tests for country routing (src/lib/affiliate-routing). Run: npm run test:affiliate-routing
// Covers: own row, related market, same_language_only, language default, global, missing global row, never-empty sweep,
// tag handling, Ask Hans untagged rule, redirect safety, and that the offer search terms equal the banner catalog.
import { readFileSync, existsSync } from 'node:fs'
import { ROUTING_DATA } from '../src/lib/affiliate-routing/data.generated'
import { buildUrl, resolveDestination, validateRouting, RoutingError } from '../src/lib/affiliate-routing/resolve'
import { decideRoute, safeInternalPath } from '../src/lib/affiliate-routing/route'
import { PAGE_QUERIES, pageQueryFor } from '../src/lib/affiliate-routing/page-queries'
import { AFF_BANNER_ROLLOUT, AFF_ROLLOUT_STAGE1 } from '../src/lib/affiliate-banners/rollout'
import { BANNER_IMAGES, PAGE_BANNER_IMAGES } from '../src/lib/affiliate-banners/images'
import { AFF_EXTRA_BANNERS, AFF_SIDE_PANEL_PAGES } from '../src/lib/affiliate-banners/extra'
import { bannerPlansFor, bannerIndexAt } from '../src/lib/affiliate-banners/lookup'
import { DEVICES, DEVICE_SHOPS, resolveDevice } from '../src/lib/affiliate-routing/devices'
import type { RoutingData } from '../src/lib/affiliate-routing/types'

let failed = 0, total = 0
const check = (name: string, ok: boolean, detail = '') => { total++; if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` — ${detail}`}`) }
const R = resolveDestination

// 1. AT with an AT row -> own
let r = R('mini-pc', 'AT', 'de')
check('AT with AT row: own, MediaMarkt Österreich', r.step === 'own' && r.merchant === 'MediaMarkt Österreich' && r.host === 'mediamarkt.at', JSON.stringify(r))
// 2. AT without a row -> DE (related)
r = R('gpu-24gb', 'AT', 'de')
check('AT without row -> DE (related)', r.step === 'related' && r.merchant === 'Mindfactory', JSON.stringify(r))
// 3. CH without row -> DE on a German AND on a French page (no French-Swiss special case)
for (const lang of ['de', 'fr']) { r = R('gpu-24gb', 'CH', lang); check(`CH without row -> DE on ${lang} page`, r.step === 'related' && r.merchant === 'Mindfactory', JSON.stringify(r)) }
r = R('mini-pc', 'CH', 'fr')
check('CH own row applies on a French page too', r.step === 'own' && r.host === 'mediamarkt.ch', JSON.stringify(r))
// 4. unknown country -> language default
for (const c of [null, '', 'ZZ', 'T1', 'XX', 'abc']) { r = R('mini-pc', c, 'de'); check(`unknown country (${JSON.stringify(c)}) on de page -> language default`, r.step === 'language' && r.merchant === 'Mindfactory' && r.country === 'unknown', JSON.stringify(r)) }
r = R('mini-pc', null, 'zh'); check('unknown country on zh page -> ZZ/zh row (AliExpress), step language', r.step === 'language' && r.merchant === 'AliExpress', JSON.stringify(r))
r = R('vpn', null, 'ar'); check('unknown country, offer without country rows -> global', r.step === 'global', JSON.stringify(r))
// 5. country with nothing -> global
r = R('mini-pc', 'NG', 'en'); check('NG (Africa, no row) -> global provider, not the language default', r.step === 'global' && r.merchant === 'Minisforum', JSON.stringify(r))
r = R('mini-pc', 'TW', 'zh'); check('TW on zh page -> global zh row (AliExpress)', r.step === 'global' && r.merchant === 'AliExpress', JSON.stringify(r))
// 6. same_language_only
r = R('mini-pc', 'CA', 'en'); check('CA on en page -> US (related)', r.step === 'related' && r.merchant === 'Newegg', JSON.stringify(r))
r = R('mini-pc', 'CA', 'fr'); check('CA on fr page: same_language_only blocks US -> global', r.step === 'global', JSON.stringify(r))
r = R('mini-pc', 'MX', 'es'); check('MX on es page -> ES (related)', r.step === 'related' && r.merchant === 'PcComponentes', JSON.stringify(r))
r = R('mini-pc', 'BE', 'fr'); check('BE on fr page -> FR (related)', r.step === 'related' && r.merchant === 'Cybertek', JSON.stringify(r))
r = R('mini-pc', 'LI', 'de'); check('LI -> CH row first (own row of CH)', r.step === 'related' && r.host === 'mediamarkt.ch', JSON.stringify(r))
r = R('gpu-24gb', 'LI', 'de'); check('LI -> CH has no gpu-24gb row -> DE', r.step === 'related' && r.merchant === 'Mindfactory', JSON.stringify(r))
// South America (Hans 2026-12-04): Spanish pages -> global (not Spain), Portuguese pages -> BR, other languages -> global
for (const c of ['AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC']) {
  r = R('mini-pc', c, 'es'); check(c + ' on es page -> global (not Spain)', r.step === 'global' && r.merchant !== 'PcComponentes', JSON.stringify(r))
  r = R('mini-pc', c, 'pt'); check(c + ' on pt page -> BR (related)', r.step === 'related' && r.merchant === 'KaBuM!', JSON.stringify(r))
}
r = R('mini-pc', 'CO', 'en'); check('CO on en page -> global', r.step === 'global', JSON.stringify(r))
// 7. missing global row -> error
const noGlobal: RoutingData = { ...ROUTING_DATA, global: ROUTING_DATA.global.filter((g) => g.offer !== 'vpn') }
let threw = false; try { R('vpn', 'NG', 'en', noGlobal) } catch (e) { threw = e instanceof RoutingError }
check('missing global row throws RoutingError', threw)
check('validateRouting: shipped data has no problem', validateRouting().length === 0, validateRouting().join('; '))
check('validateRouting: flags the missing row', validateRouting(noGlobal).length === 1)
const dup: RoutingData = { ...ROUTING_DATA, global: [...ROUTING_DATA.global, ROUTING_DATA.global[0]] }
check('validateRouting: flags a duplicate global row', validateRouting(dup).length === 1)
// 8. never empty, valid URL, no placeholder left, no tag today (sweep: every offer x every country in the data + unknown + NG x 9 languages)
const langs = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const countries = [...new Set([...ROUTING_DATA.matrix.map((m) => m.country), ...ROUTING_DATA.fallback.map((f) => f.country), 'NG', 'IN', 'AU', 'LU', 'MX', 'TW', null as unknown as string])]
let n = 0, bad = ''
for (const o of ROUTING_DATA.offers) for (const c of countries) for (const l of langs) {
  n++
  try { const x = R(o, c, l); new URL(x.destination); if (x.destination.includes('{') || x.hasTag || x.merchant === '') bad ||= `${o}/${c}/${l}: ${JSON.stringify(x)}` } catch (e) { bad ||= `${o}/${c}/${l}: ${(e as Error).message}` }
}
check(`sweep: ${n} lookups, none empty / invalid / tagged`, bad === '', bad)
// 9. tag handling (synthetic: no real tag exists)
check('buildUrl without tag removes the tag parameter', buildUrl('https://www.amazon.de/s?k={q}&tag={tag}', 'Mac mini', null).url === 'https://www.amazon.de/s?k=Mac%20mini' && !buildUrl('https://www.amazon.de/s?k={q}&tag={tag}', 'x', null).hasTag)
const t = buildUrl('https://www.amazon.de/s?k={q}&tag={tag}', 'Mac mini', 'pq-21'); check('buildUrl with tag keeps it, hasTag true', t.hasTag && t.url.endsWith('&tag=pq-21'))
check('template without {tag} slot is never has_tag even with a tag', !buildUrl('https://x.test/?k={q}', 'a', 'pq-21').hasTag)
const slot = ROUTING_DATA.matrix.find((m) => m.tpl.includes('{tag}'))!  // an Amazon row: the only rows with a {tag} slot today
const tagged: RoutingData = { ...ROUTING_DATA, matrix: ROUTING_DATA.matrix.map((m) => (m === slot ? { ...m, tag: 'pq-21' } : m)) }
r = R(slot.offer, slot.country, slot.lang ?? 'en', tagged); check('tagged row: hasTag true, program = provider, tag in URL', r.hasTag && r.program === slot.provider && r.destination.includes('tag=pq-21'), JSON.stringify(r))
r = R(slot.offer, slot.country, slot.lang ?? 'en'); check('same row without tag: hasTag false, program none, no tag parameter', !r.hasTag && r.program === 'none' && !r.destination.includes('tag='), JSON.stringify(r))
// 10. Ask Hans rule: untagged external never live unless the setting is on; banners keep external
let d = decideRoute({ offer: 'mac', country: 'DE', lang: 'de', src: 'picture', internal: '/askhans/x' }); check('picture, untagged -> internal page', d.kind === 'internal' && d.target === '/askhans/x' && d.reason === 'ask_hans_untagged_internal', JSON.stringify(d))
d = decideRoute({ offer: 'mac', country: 'DE', lang: 'de', src: 'link_card', internal: null }); check('link_card, untagged, no internal -> "/"', d.kind === 'internal' && d.target === '/')
d = decideRoute({ offer: 'mac', country: 'DE', lang: 'de', src: 'picture', internal: '/x', allowUntagged: true }); check('picture with routing_live_untagged_external=true -> external', d.kind === 'external')
d = decideRoute({ offer: 'mac', country: 'DE', lang: 'de', src: 'banner', internal: null }); check('banner, untagged -> country shop, no internal fallback (owner 2026-12-05, no contract)', d.kind === 'external' && !d.resolved.hasTag)
const dt = decideRoute({ offer: 'mac', country: 'DE', lang: 'de', src: 'picture', internal: '/x' }); check('default setting is false', dt.kind === 'internal')
const tp = decideRoute({ offer: slot.offer, country: slot.country, lang: slot.lang ?? 'en', src: 'picture', internal: '/x' }); check('untagged Amazon row in Ask Hans still internal', tp.kind === 'internal')
// 11. redirect safety
for (const bad of ['//evil.com', 'https://evil.com', '/\\evil.com', 'javascript:alert(1)', '/a\nb', '']) check(`safeInternalPath rejects ${JSON.stringify(bad)}`, safeInternalPath(bad) === null)
check('safeInternalPath accepts /askhans/x?y=1', safeInternalPath('/askhans/x?y=1') === '/askhans/x?y=1')
// 12. search terms equal the banner catalog (src/lib/affiliate-banners/offers.ts)
const src = readFileSync(new URL('../src/lib/affiliate-banners/offers.ts', import.meta.url), 'utf8')
let qOk = true, qd = ''
for (const o of ROUTING_DATA.offers) { const m = src.match(new RegExp(`'?${o}'?: \\{ category: '[a-z-]+', query: '([^']*)'`)); if (!m || m[1] !== ROUTING_DATA.query[o]) { qOk = false; qd += ` ${o}` } }
check('offer search terms equal offers.ts for all 20 offers (13 + 7 added 2026-12-05)', qOk && ROUTING_DATA.offers.length === 20, qd)
check('every row has a source URL or a plain official site (no invented rows)', ROUTING_DATA.matrix.every((m) => m.merchant && m.tpl.startsWith('https://')))
check('every matrix row is draft until Hans confirms (nothing confirmed yet)', ROUTING_DATA.matrix.every((m) => m.status === 'draft') && ROUTING_DATA.global.every((g) => g.status === 'draft'))

// 13. 10 sample lookups (printed, not asserted)
console.log('\noffer | country | page | step | destination')
for (const [o, c, l] of [['mini-pc', 'AT', 'de'], ['mini-pc', 'CH', 'fr'], ['gpu-24gb', 'AT', 'de'], ['laptop', 'DE', 'en'], ['mac', 'FR', 'fr'], ['gpu-budget', 'BR', 'pt'], ['solar-kit', 'AT', 'de'], ['mini-pc', 'JP', 'ja'], ['vpn', 'NG', 'en'], ['nas', null, 'zh']] as [string, string | null, string][]) {
  const x = R(o, c, l); console.log(`${o} | ${c ?? 'unknown'} | ${l} | ${x.step} | ${x.destination}`)
}
console.log(`\n${total - failed}/${total} passed`)
// 12. General rule (owner 2026-12-05): every click-out refers to what the page is about. Every page (rollout, active per stage, and all pilot pages) whose first offer goes to a shop SEARCH link needs its own search term.
import { AFF_BANNER_PAGE_OFFERS } from '../src/lib/affiliate-banners/page-offers'
const searchOffers = new Set(ROUTING_DATA.matrix.filter((r) => r.tpl.includes('{q}')).map((r) => r.offer))
const activeRollout = (AFF_ROLLOUT_STAGE1 ?? Object.keys(AFF_BANNER_ROLLOUT)).filter((g) => AFF_BANNER_ROLLOUT[g])
const firstOffer = (g: string): string => AFF_BANNER_ROLLOUT[g]?.offers[0] ?? AFF_BANNER_PAGE_OFFERS[g]?.[0] ?? ''
const missingQ = [...new Set([...activeRollout, ...Object.keys(AFF_BANNER_PAGE_OFFERS)])].filter((g) => searchOffers.has(firstOffer(g)) && !PAGE_QUERIES[g])
check(`every banner page with a shop-search offer has its own search term (missing: ${missingQ.join(', ') || 'none'})`, missingQ.length === 0)
check('locale prefix is ignored for the page term', pageQueryFor('/de/local-llms/multi-gpu-local-llms') === 'RTX 4090 24GB')
const dq = decideRoute({ offer: 'mini-pc', country: 'DE', lang: 'de', src: 'banner', internal: null, query: 'Strix Halo 128GB mini PC' })
check('page term replaces the offer default in the shop search link', dq.kind === 'external' && decodeURIComponent(dq.target).includes('Strix Halo 128GB mini PC'), dq.target)

// Extra banners on long pages (extra.ts): each one must refer to something the page names, have its own picture files, and route to its own term.
const enText = (page: string) => {
  const [, c, s] = page.split('/')
  const base = `src/lib/${c}/articles/${s}`
  const f = existsSync(`${base}.ts`) ? `${base}.ts` : `${base}-2026.ts`
  if (!existsSync(f)) return ''
  const t = readFileSync(f, 'utf8'), i = t.search(/\n  en: \{/), rest = t.slice(i + 5), j = rest.search(/\n  (de|es|fr|ja|pt|ar|zh|ko): \{/)
  return rest.slice(0, j > 0 ? j : undefined)
}
const extraProblems: string[] = []
for (const [page, ex] of Object.entries(AFF_EXTRA_BANNERS)) {
  const txt = enText(page)
  if (!txt) extraProblems.push(`${page}: article file not found`)
  for (const slot of ['mid', 'late'] as const) {
    const e = ex[slot]; if (!e) continue
    if (txt && !txt.includes(e.anchor)) extraProblems.push(`${page} ${slot}: anchor "${e.anchor}" not in the page text`)
    const searchOffer = ROUTING_DATA.matrix.some((r) => r.offer === e.offer && r.tpl.includes('{q}'))
    if (searchOffer && !e.query) extraProblems.push(`${page} ${slot}: shop-search offer without a term`)
    if (searchOffer && pageQueryFor(page, slot) !== e.query) extraProblems.push(`${page} ${slot}: /go would not use the term`)
    const base = e.src.replace('.webp', ''), v = e.v ?? ''
    for (const sz of ['320x50', '468x60', '728x90']) for (const m of ['', '@2x']) if (!existsSync(`public${base}-strip${v}-${sz}${m}.webp`)) extraProblems.push(`${page} ${slot}: missing picture ${base}-strip${v}-${sz}${m}.webp`)
  }
  // every banner on the page looks different: own picture file or composition variant, never the top banner's
  const top = bannerPlansFor(page)[0]
  const topImg = PAGE_BANNER_IMAGES[page] ?? BANNER_IMAGES[top.offers[0].id as keyof typeof BANNER_IMAGES]
  const topKey = topImg ? topImg.src + (PAGE_BANNER_IMAGES[page] ? '' : ['', '-b', '-c'][[...page].reduce((n, c) => n + c.charCodeAt(0), 0) % 3]) : ''
  const keys = [topKey, ...(['mid', 'late'] as const).map((k) => ex[k]).filter(Boolean).map((e) => e!.src + (e!.v ?? ''))]
  if (new Set(keys).size !== keys.length) extraProblems.push(`${page}: two banners share the same picture and composition`)
  const plans = bannerPlansFor(page)
  const want = ex.late ? 3 : 2
  if (plans.length !== want) extraProblems.push(`${page}: expected ${want} banner plans, got ${plans.length}`)
  if (plans.some((p) => p.placement === 'AP3')) extraProblems.push(`${page}: old end banner (AP3) still present`)
}
check(`extra banners (${Object.keys(AFF_EXTRA_BANNERS).length} pages): anchors in page text, pictures exist, own terms, plan counts (${extraProblems.join(' | ') || 'none'})`, extraProblems.length === 0)
{
  const PANEL_OFFER_PIC: Record<string, string> = { 'gpu-24gb': 'gpu', 'gpu-budget': 'gpu', 'mini-pc': 'mini-pc', mac: 'mac', 'memory-storage': 'memory-storage', nas: 'nas', laptop: 'laptop', 'solar-kit': 'solar-kit', vpn: 'vpn', monitor: 'monitor', 'cloud-gpu': 'cloud-gpu' }
  const sp = Object.entries(AFF_SIDE_PANEL_PAGES)
  const problems: string[] = []
  for (const [page] of sp) {
    for (const loc of ['', '/de', '/ar', '/ko']) {
      const plans = bannerPlansFor(loc + page)
      const offer = plans[0]?.offers[0]?.id
      if (!plans.length || plans[0].testGroup === 'internal') problems.push(`${page}: no banner plan`)
      else if (!offer || !PANEL_OFFER_PIC[offer]) problems.push(`${page}: offer ${offer} has no panel picture`)
      else for (const sfx of ['', '@2x']) if (!existsSync(`public/images/aff-banner/panel-${PANEL_OFFER_PIC[offer]}-160x600${sfx}.webp`)) problems.push(`${page}: panel picture missing`)
    }
  }
  const left = sp.filter(([, s]) => s === 'left').length
  check(`side panels: 60 pages, 30 left and 30 right, one side each, every page has a top banner with a panel picture (${problems.slice(0, 3).join(' | ') || 'none'})`, sp.length === 60 && left === 30 && sp.length - left === 30 && problems.length === 0 && AFF_SIDE_PANEL_PAGES['/local-llms/best-laptops-local-llm'] === 'left' && AFF_SIDE_PANEL_PAGES['/local-llms/best-amd-gpus-local-llm'] === 'right')
}
check('extra banner term is not used for the top banner and unknown slot falls back safely', pageQueryFor('/local-llms/local-llm-hardware-guide', 'late') === 'RTX 5060 Ti 16GB' && pageQueryFor('/local-llms/best-nas-storage-local-llm', 'late') === null)
check('banner index by text weight: 40% and 70% land on different sections', (() => { const s = [{ a: 'x'.repeat(100) }, { a: 'x'.repeat(100) }, { a: 'x'.repeat(100) }, { a: 'x'.repeat(100) }, { a: 'x'.repeat(100) }]; const a = bannerIndexAt(s, 0.4)!, b = bannerIndexAt(s, 0.7, a + 1)!; return b > a })())
// Device routing (order 2026-12-06)
{
  const keys = new Set(DEVICES.map((d) => d.key))
  check('devices: keys unique and never equal to a category offer key', keys.size === DEVICES.length && DEVICES.every((d) => !ROUTING_DATA.offers.includes(d.key)))
  check('devices: every device has a category offer that exists (a brand row is optional)', DEVICES.every((d) => ROUTING_DATA.offers.includes(d.offer)))
  check('device shop rows: only known devices, https URLs, source filled, no tag without contract kind', DEVICE_SHOPS.every((r) => keys.has(r.device) && r.url.startsWith('https://') && r.source && (r.kind === 'contract' || !r.tag)))
  for (const d of DEVICES) for (const [c, l] of [['US', 'en'], ['DE', 'de'], ['JP', 'ja'], [null, 'ar'], ['ZZ', 'zh']] as const) {
    const x = resolveDevice(d.key, c, l)
    const hasBrand = DEVICE_SHOPS.some((r) => r.device === d.key && r.kind === 'brand')
    check(`device ${d.key} ${c}/${l}: ${hasBrand ? 'brand site' : 'country shop (no brand row)'}`, x?.step === (hasBrand ? 'brand' : 'country-shop') && x.destination.startsWith('https://') && !x.hasTag, JSON.stringify(x))
  }
  { const de = resolveDevice('aqara-fp2', 'DE', 'en'), us = resolveDevice('aqara-fp2', 'US', 'de'), jp = resolveDevice('aqara-fp2', 'JP', 'en')
    check('region by visitor country, not page language: DE visitor on EN page gets /de/', !!de?.destination.includes('aqara.com/de/'), JSON.stringify(de))
    check('region by visitor country: US visitor on DE page gets /us/', !!us?.destination.includes('aqara.com/us/'), JSON.stringify(us))
    check('region by visitor country: JP visitor gets /jp/', !!jp?.destination.includes('aqara.com/jp/'), JSON.stringify(jp)) }
  { const de = resolveDevice('monitor-34-ultrawide', 'DE', 'en'), us = resolveDevice('monitor-34-ultrawide', 'US', 'de')
    check('search words follow the shop country: DE shop gets German words', !!de?.destination.includes(encodeURIComponent('34 Zoll Ultrawide Monitor').replace(/%20/g, '%20')) || decodeURIComponent(de?.destination ?? '').includes('34 Zoll Ultrawide Monitor'), JSON.stringify(de))
    check('search words follow the shop country: US shop keeps the English words', decodeURIComponent(us?.destination ?? '').includes('34 inch ultrawide monitor'), JSON.stringify(us)) }
  const noBrand = resolveDevice('beelink-ser8', 'DE', 'de', [])
  check('device without brand row: falls back to the country shop with the device name as search term', noBrand?.step === 'country-shop' && noBrand.resolved?.country === 'DE', JSON.stringify(noBrand))
  const am = resolveDevice('beelink-ser8', 'SA', 'ar', [])
  check('device fallback in SA: Amazon search carries the device name', !!am && am.destination.includes('amazon.sa') && decodeURIComponent(am.destination).includes('Beelink SER8'), JSON.stringify(am))
  const withContract = resolveDevice('beelink-ser8', 'DE', 'de', [...DEVICE_SHOPS, { device: 'beelink-ser8', kind: 'contract', country: 'DE', lang: null, url: 'https://shop.example/ser8?tag=x', tag: 'x', source: 'test' }])
  check('contract row with a tag wins over the brand site', withContract?.step === 'contract' && withContract.hasTag, JSON.stringify(withContract))
  const noTag = resolveDevice('beelink-ser8', 'DE', 'de', [{ device: 'beelink-ser8', kind: 'contract', country: 'DE', lang: null, url: 'https://shop.example/x', tag: null, source: 'test' }])
  check('contract row without a tag is ignored (brand/fallback)', noTag?.step === 'country-shop', JSON.stringify(noTag))
  check('unknown device key returns null', resolveDevice('nope', 'DE', 'de') === null)
}
process.exit(failed ? 1 : 0)
