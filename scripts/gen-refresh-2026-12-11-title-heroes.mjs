// Renders title-only 1200x675 heroes in all 9 locales.
// Titles are read from the article file, so a title fix only needs a re-run.
// Heroes replaced in the 2026-12-11 refresh (old ones contradicted the page).
// Usage: node scripts/gen-refresh-2026-12-11-title-heroes.mjs [slug ...]
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { chromium } from 'playwright'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const ALL = [
  ['ollama-command-guide', 'ollama-command-guide-overview-hero', 'local-llms'],
  ['desktop-vs-webui-local-llm', 'desktop-vs-webui-local-llm-overview-hero', 'local-llms'],
  ['best-ai-text-to-speech-for-content-creators', 'best-ai-text-to-speech-for-content-creators-overview-hero', 'prompt-bites'],
  ['rtx-4060-vs-rtx-3060-12gb', 'rtx-4060-vs-rtx-3060-12gb-overview-hero', 'prompt-bites'],
  ['sglang-vs-vllm-local-serving', 'sglang-vs-vllm-local-serving-overview-hero', 'prompt-bites'],
  ['local-llm-raspberry-pi-5', 'local-llm-raspberry-pi-5-overview-hero', 'prompt-bites'],
  ['best-egpu-ollama-macbook', 'best-egpu-ollama-macbook-overview-hero', 'prompt-bites'],
  ['best-budget-ai-laptop-under-1000', 'best-budget-ai-laptop-under-1000-overview-hero', 'prompt-bites'],
  ['best-local-llm-obsidian-integration', 'best-local-llm-obsidian-integration-overview-hero', 'prompt-bites'],
  ['best-smart-thermostats-local-ai-2027', 'best-smart-thermostats-local-ai-2027-overview-hero', 'smart-home'],
  ['best-windows-laptop-local-llm-under-1500', 'best-windows-laptop-local-llm-under-1500-overview-hero', 'prompt-bites'],
  ['best-vpn-for-ai-development-china-2026', 'best-vpn-for-ai-development-china-2026-overview-hero', 'prompt-bites'],
  ['best-vpn-downloading-ai-models', 'best-vpn-downloading-ai-models-overview-hero', 'prompt-bites'],
  // 2026-12-18 refresh: old hero carried an unsupported Groq speed claim.
  ['best-open-source-alternatives-to-chatgpt-plus', 'best-open-source-alternatives-to-chatgpt-plus-overview-hero', 'prompt-bites'],
  // 2026-12-18 refresh: old heroes showed wrong mlx-lm input formats and invalid flags.
  ['convert-ollama-model-to-mlx', 'convert-ollama-model-to-mlx-overview-hero', 'prompt-bites'],
]
// Optional slugs as arguments limit the run.
const PAGES = process.argv.length > 2 ? ALL.filter(([s]) => process.argv.includes(s)) : ALL
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'pt', 'ar', 'zh', 'ko']
const FONTS = {
  ja: '"Hiragino Sans", "Hiragino Kaku Gothic ProN"',
  zh: '"PingFang SC", "Hiragino Sans GB"',
  ko: '"Apple SD Gothic Neo"',
  ar: '"SF Arabic", "Geeza Pro"',
}

function readTitles(slug, cluster = 'local-llms') {
  const file = `src/lib/${cluster}/articles/${slug}.ts`
  const sf = ts.createSourceFile(file, fs.readFileSync(path.join(ROOT, file), 'utf8'), ts.ScriptTarget.Latest, true)
  const titles = {}
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && LANGS.includes(node.name.getText(sf)) && ts.isObjectLiteralExpression(node.initializer)) {
      const t = node.initializer.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(sf) === 'title')
      if (t && ts.isStringLiteralLike(t.initializer)) titles[node.name.getText(sf)] ??= t.initializer.text
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return titles
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const html = (lang, title) => `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:675px;overflow:hidden;background:#674ea7;color:#fff;font-family:${FONTS[lang] ? FONTS[lang] + ', ' : ''}"Helvetica Neue",Arial,sans-serif;word-break:${lang === 'ko' || (lang === 'zh' && title.includes(' Ollama ')) ? 'keep-all' : lang === 'ja' ? 'auto-phrase' : 'normal'}}
main{height:100%;display:flex;flex-direction:column;justify-content:center;padding:60px 80px}
h1{font-size:68px;font-weight:700;line-height:1.3;text-wrap:balance}
footer{position:absolute;bottom:36px;inset-inline-end:80px;font-size:22px;color:#ece8f6}
</style></head><body><main><h1>${esc(title)}</h1></main><footer dir="ltr">promptquorum.com</footer></body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
const problems = []
for (const [slug, image, cluster] of PAGES) {
  const titles = readTitles(slug, cluster)
  for (const lang of LANGS) {
    if (!titles[lang]) { problems.push(`${lang}: no title`); continue }
    await page.setContent(html(lang, titles[lang]), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    const fits = await page.evaluate(() => {
      const r = document.querySelector('h1').getBoundingClientRect()
      return r.top >= 40 && r.bottom <= 590 && r.left >= 0 && r.right <= 1200
    })
    if (!fits) problems.push(`${lang}: title does not fit`)
    await sharp(await page.screenshot()).webp({ lossless: true, effort: 6 }).toFile(path.join(ROOT, `public/images/${image}-${lang}.webp`))
  }
}
await browser.close()
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log(`Rendered ${PAGES.length * LANGS.length} heroes.`)
