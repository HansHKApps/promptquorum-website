// Unit tests for country routing (src/lib/affiliate-routing). Run: npm run test:affiliate-routing
// Covers: own row, related market, same_language_only, language default, global, missing global row, never-empty sweep,
// tag handling, Ask Hans untagged rule, redirect safety, and that the offer search terms equal the banner catalog.
import { readFileSync } from 'node:fs'
import { ROUTING_DATA } from '../src/lib/affiliate-routing/data.generated'
import { buildUrl, resolveDestination, validateRouting, RoutingError } from '../src/lib/affiliate-routing/resolve'
import { decideRoute, safeInternalPath } from '../src/lib/affiliate-routing/route'
import { PAGE_QUERIES, pageQueryFor } from '../src/lib/affiliate-routing/page-queries'
import { AFF_BANNER_ROLLOUT, AFF_ROLLOUT_STAGE1 } from '../src/lib/affiliate-banners/rollout'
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
process.exit(failed ? 1 : 0)
