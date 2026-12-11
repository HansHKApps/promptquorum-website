// Checks the banner text/position test data: every arm line renders for every locale and category, no template leftovers, arm counts balanced.
import { createJiti } from 'jiti'
const jiti = createJiti(import.meta.url)
const { bannerLine } = await jiti.import('../src/lib/affiliate-banners/text-test.ts')
const { BANNER_TEXT_TEST_ARMS: A } = await jiti.import('../src/lib/affiliate-banners/text-test-arms.generated.ts')
const locales = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const cats = ['gpu', 'cloud-gpu', 'mini-pc', 'mac', 'laptop', 'software', 'dev-tools', 'enterprise', 'solar', 'router-hub', 'thermostat', 'vpn', 'nas', 'memory', 'monitor', 'hosting', 'courses', 'sbc']
let bad = 0
for (const arm of ['T1', 'T2', 'T3', 'T4']) for (const l of locales) for (const c of cats) {
  const t = bannerLine(arm, c, l, 'Amazon')
  if (!t || /[{}]/.test(t) || /\b(best|cheap|lowest)\b/i.test(t) || (arm !== 'T1' && t.includes('Amazon'))) { bad++; console.log('BAD', arm, l, c, t) }
}
if (bannerLine('C', 'gpu', 'en', 'X') !== null || bannerLine('P1', 'gpu', 'en', 'X') !== null) { bad++; console.log('BAD control/position arms must show no text') }
const counts = {}; for (const v of Object.values(A)) counts[v] = (counts[v] || 0) + 1
console.log('arms', counts, 'sample T4 de/ja:', bannerLine('T4', 'gpu', 'de', ''), '|', bannerLine('T1', 'mac', 'ja', 'Amazon'))
if (Math.max(...Object.values(counts)) - Math.min(...Object.values(counts)) > 3) { bad++; console.log('BAD arm balance') }
console.log(bad ? 'FAILED' : 'banner text test OK'); process.exit(bad ? 1 : 0)
