// Renders title-only 1200x675 heroes for the Alibaba vs Tencent GPU page (2026-12-23 refresh).
// The old heroes carried July 2026 prices and an unsupported Qwen attribution, so they are replaced.
// Titles are the pricing and qwen-performance section titles of the article, copied here.
// Usage: node scripts/gen-alibaba-tencent-gpu-title-heroes.mjs   (ONLY=zh:pricing renders a single hero; the zh pricing title breaks before 阿里云)
import path from 'node:path'
import { chromium } from 'playwright'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const IMG = 'alibaba-cloud-vs-tencent-cloud-gpu-ai-2026'
const TITLES = {
 "en": {
  "pricing": "GPU Pricing Comparison: Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "Qwen Inference Performance by Provider"
 },
 "es": {
  "pricing": "Comparativa de precios de GPU: Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "Rendimiento de inferencia Qwen por proveedor"
 },
 "ar": {
  "pricing": "مقارنة أسعار GPU: Alibaba Cloud وTencent Cloud TI وAutoDL",
  "qwen": "أداء استدلال Qwen حسب المزوّد"
 },
 "pt": {
  "pricing": "Comparativo de preços de GPU: Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "Desempenho de inferência Qwen por provedor"
 },
 "de": {
  "pricing": "GPU-Preisvergleich: Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "Qwen-Inferenz-Performance je Anbieter"
 },
 "fr": {
  "pricing": "Comparatif des prix GPU : Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "Performance d'inférence Qwen par fournisseur"
 },
 "ja": {
  "pricing": "GPU料金比較：Alibaba Cloud・テンセントクラウドTI・AutoDL",
  "qwen": "プロバイダー別Qwen推論性能"
 },
 "zh": {
  "pricing": "GPU价格对比：阿里云、腾讯云TI、AutoDL",
  "qwen": "各服务商Qwen推理性能对比"
 },
 "ko": {
  "pricing": "GPU 가격 비교: Alibaba Cloud, Tencent Cloud TI, AutoDL",
  "qwen": "공급자별 Qwen 추론 성능"
 }
}
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'pt', 'ar', 'zh', 'ko']
const HEROES = [['pricing', 'pricing'], ['qwen', 'qwen-performance']]
const FONTS = {
  ja: '"Hiragino Sans", "Hiragino Kaku Gothic ProN"',
  zh: '"PingFang SC", "Hiragino Sans GB"',
  ko: '"Apple SD Gothic Neo"',
  ar: '"SF Arabic", "Geeza Pro"',
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const html = (lang, title) => `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:675px;overflow:hidden;background:#674ea7;color:#fff;font-family:${FONTS[lang] ? FONTS[lang] + ', ' : ''}"Helvetica Neue",Arial,sans-serif;word-break:${lang === 'ko' || (lang === 'zh' && title.includes(' Ollama ')) ? 'keep-all' : lang === 'ja' ? 'auto-phrase' : 'normal'}}
main{height:100%;display:flex;flex-direction:column;justify-content:center;padding:60px 80px}
h1{font-size:68px;font-weight:700;line-height:1.3;text-wrap:balance}
footer{position:absolute;bottom:36px;inset-inline-end:80px;font-size:22px;color:#ece8f6}
</style></head><body><main><h1>${esc(title).replace('价格对比：阿里云', '价格对比：<br>阿里云')}</h1></main><footer dir="ltr">promptquorum.com</footer></body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
const problems = []
for (const [key, name] of HEROES) {
  for (const lang of LANGS) {
    if (process.env.ONLY && process.env.ONLY !== lang + ':' + key) continue
    const title = TITLES[lang][key]
    await page.setContent(html(lang, title), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    const fits = await page.evaluate(() => {
      const r = document.querySelector('h1').getBoundingClientRect()
      return r.top >= 40 && r.bottom <= 590 && r.left >= 0 && r.right <= 1200
    })
    if (!fits) problems.push(lang + ' ' + key + ': title does not fit')
    await sharp(await page.screenshot()).webp({ lossless: true, effort: 6 }).toFile(path.join(ROOT, 'public/images/' + IMG + '-' + name + '-hero-' + lang + '.webp'))
  }
}
await browser.close()
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log('Rendered ' + HEROES.length * LANGS.length + ' heroes.')
