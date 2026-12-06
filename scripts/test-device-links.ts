// Device cards (order 2026-12-06): name fitting with the longest real names, and ONE card per device per page in all 9 languages.
// Run: npx -y tsx@4.21.0 scripts/test-device-links.ts   (also: npm run test:device-links)
import { fitDeviceName, TOPIC_ZONE_CQW, CHAR_EM, MIN_TOPIC_SIZE_CQW } from '../src/lib/device-name-fit'
import { DEVICES } from '../src/lib/affiliate-routing/devices'
import { deviceOfLink, planDeviceCards, dedupeDeviceLinks, visibleLinks, DEVICE_BUTTON_PAGES } from '../src/lib/device-links'
import { article as miniPc } from '../src/lib/smart-home/articles/best-mini-pc-home-assistant-local-ai'
import { article as homeDevices } from '../src/lib/smart-home/articles/best-smart-home-devices-2026'
import { article as workstation } from '../src/lib/power-local-llm/articles/best-workstation-build-local-ai-2026'

let failed = 0, total = 0
const check = (n: string, ok: boolean, d = '') => { total++; if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${n}${ok ? '' : ' — ' + d}`) }

// 1. name fit: every real device name, report the longest and the limit
const longest = [...DEVICES].sort((a, b) => b.name.length - a.name.length)
for (const d of longest.slice(0, 6)) { const f = fitDeviceName(d.name); console.log(`  ${d.name.length} chars "${d.name}" -> ${f.picture}, ${f.lines.join(' / ')}, ${f.sizeCqw}cqw`) }
check('every real device name fits (size >= 4.4 cqw, <= 2 lines)', DEVICES.every((d) => { const f = fitDeviceName(d.name); return f.lines.length <= 2 && f.sizeCqw >= 4.4 }))
check('short names use the topic picture, big', ['Beelink SER8', 'Aqara P1', 'Philips Hue', 'GEEKOM A9 Max'].every((n) => { const f = fitDeviceName(n); return f.picture === 'topic' && f.sizeCqw >= 8 }))
check('"Minisforum UM890 Pro" breaks into 2 lines on the topic picture', (() => { const f = fitDeviceName('Minisforum UM890 Pro'); return f.picture === 'topic' && f.lines.length === 2 })())
check('"ASUS ProArt X870E-Creator WiFi" and "Home Assistant Connect ZBT-2" use the neutral picture', ['ASUS ProArt X870E-Creator WiFi', 'Home Assistant Connect ZBT-2'].every((n) => fitDeviceName(n).picture === 'neutral'))
check('a device without a topic always uses the neutral picture', fitDeviceName('Aqara P1', false).picture === 'neutral')
const maxLine = Math.floor(TOPIC_ZONE_CQW / (MIN_TOPIC_SIZE_CQW * CHAR_EM))
console.log(`  limit: topic picture takes up to 2 lines of ${maxLine} characters (a name that cannot break into two lines of <= ${maxLine} goes to the neutral picture)`)

// 2. one card per device per page, in every language (all pages in DEVICE_BUTTON_PAGES)
async function pagesCheck() {
  for (const path of DEVICE_BUTTON_PAGES) {
    const [, cluster, slug] = path.split('/')
    const art: Record<string, any> = (await import(`../src/lib/${cluster}/articles/${slug}`).catch(() => import(`../src/lib/${cluster}/articles/${slug}-2026`))).article
    const label = slug
    let enDevs = 0
    for (const lang of ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']) {
      const a = art[lang]; if (!a) { check(`${label} ${lang}: block exists`, false); continue }
      const plan = planDeviceCards(a)
      const cards: Record<string, number> = {}
      const add = (k: string | undefined) => { if (k) cards[k] = (cards[k] ?? 0) + 1 }
      for (const sec of Object.values<any>(a.sections)) {
        for (const it of sec.rankedItems ?? []) { const heading = it.title ?? it.name ?? ''; dedupeDeviceLinks(it.affiliateLinks ?? [], heading, true).forEach((l: any) => add(deviceOfLink(l, heading)?.key)) }
        const key = [...plan.keys.entries()].find(([s]) => s === sec)?.[1] ?? ''
        visibleLinks(sec.affiliateLinks ?? [], plan, key).forEach((l: any) => add(deviceOfLink(l)?.key))
      }
      visibleLinks(a.affiliateLinks ?? [], plan, '').forEach((l: any) => add(deviceOfLink(l)?.key))
      for (const devs of Object.values(plan.slots)) devs.forEach((d) => add(d.key))
      const bad = Object.entries(cards).filter(([, n]) => n !== 1)
      const devs = Object.keys(cards).length
      if (lang === 'en') enDevs = devs
      check(`${label} ${lang}: ${devs} devices, each exactly one card`, bad.length === 0 && (devs > 0 || lang !== 'en'), JSON.stringify(bad))
      if (lang !== 'en' && devs !== enDevs) console.log(`  note: ${label} ${lang} has ${devs} cards, en has ${enDevs}`)
    }
  }
}
async function main() {
  await pagesCheck()
// 3. where the cards of the first page go (en)
const plan = planDeviceCards(miniPc.en as any)
console.log('  mini-pc home:', JSON.stringify(plan.home))
console.log('  smart-home-devices home:', JSON.stringify(planDeviceCards(homeDevices.en as any).home))
console.log('  workstation home:', JSON.stringify(planDeviceCards(workstation.en as any).home))
check('81 device pages listed', DEVICE_BUTTON_PAGES.length === 81)
console.log(`${total - failed}/${total} passed`)
process.exit(failed ? 1 : 0)
}
main()
