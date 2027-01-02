// Small heroes (1200x675 WebP q80) for destbreso-cv-generator-review, all 9 locales. No dev server needed.
import path from 'node:path'
import { chromium } from 'playwright'
import sharp from 'sharp'

const H = {
  en: ["CV Generator: One Record, a CV for Every Job", ["One career record", "Ollama in your own copy", "Free, MIT"]],
  de: ["CV Generator: Ein Werdegang, ein Lebenslauf je Stelle", ["Ein Stammdatensatz", "Ollama in eigener Kopie", "Kostenlos, MIT"]],
  fr: ["CV Generator : un parcours, un CV par poste", ["Une fiche unique", "Ollama dans votre copie", "Gratuit, MIT"]],
  es: ["CV Generator: una trayectoria, un currículum por puesto", ["Un solo registro", "Ollama en tu propia copia", "Gratis, MIT"]],
  pt: ["CV Generator: um histórico, um currículo por vaga", ["Um só registro", "Ollama na sua cópia", "Grátis, MIT"]],
  ja: ["CV Generator：一つの経歴、求人ごとの履歴書", ["経歴データは一つ", "自分の環境ならOllama", "無料、MIT"]],
  zh: ["CV Generator：一份经历，每个职位一份简历", ["一份经历记录", "自行运行可用 Ollama", "免费，MIT"]],
  ar: ["CV Generator: سجل واحد وسيرة لكل وظيفة", ["سجل مهني واحد", "Ollama في نسختك الخاصة", "مجاني، MIT"]],
  ko: ["CV Generator: 기록 하나, 직무마다 이력서", ["경력 기록 하나", "직접 실행하면 Ollama", "무료, MIT"]],
}
const FONTS = { ja: '"Hiragino Sans",', zh: '"PingFang SC",', ko: '"Apple SD Gothic Neo",', ar: '"SF Arabic","Geeza Pro",' }
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
for (const [lang, [title, points]] of Object.entries(H)) {
  await page.setContent(`<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:675px;overflow:hidden;color:#fff;background:linear-gradient(135deg,#1f0a4d,#4b1d8c 45%,#b325d6);font-family:${FONTS[lang] || ''}"Helvetica Neue",Arial,sans-serif;word-break:${lang === 'ko' ? 'keep-all' : 'normal'}}
main{padding:90px 75px}
h1{font-size:64px;line-height:1.25;text-wrap:balance;margin-bottom:46px}
li{list-style:none;font-size:40px;font-weight:700;line-height:1.75;display:flex;gap:24px;align-items:center}
li b{width:52px;height:52px;border-radius:50%;background:#fbbf24;color:#2a1065;display:grid;place-items:center;font-size:28px}
footer{position:absolute;bottom:52px;inset-inline:75px;display:flex;justify-content:space-between;font-size:28px;font-weight:700}
footer span:last-child{color:#fde68a}
</style><main><h1>${title}</h1><ul>${points.map((p, i) => `<li><b>${i + 1}</b><span>${p}</span></li>`).join('')}</ul></main><footer dir="ltr"><span>PromptQuorum</span><span>promptquorum.com</span></footer></html>`)
  await page.evaluate(() => document.fonts.ready)
  const bottom = await page.evaluate(() => document.querySelector('ul').getBoundingClientRect().bottom)
  if (bottom > 600) throw new Error(`${lang}: does not fit`)
  const info = await sharp(await page.screenshot()).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/destbreso-cv-generator-review-hero-${lang}.webp`))
  console.log(lang, Math.round(info.size / 1024), 'KB')
}
await browser.close()
