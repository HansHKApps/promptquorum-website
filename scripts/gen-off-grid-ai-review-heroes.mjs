#!/usr/bin/env node
// Hero generator for off-grid-ai-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/off-grid-ai.ts and the review text.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3455'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'off-grid-ai-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
// The article file imports starsFor/localAiApps for star counts; hero titles do not need them, so stub the requires.
const stubRequire = (id) => (id.includes('app-facts') ? { starsFor: () => () => '' } : {})
new Function('module', 'exports', 'require', js)(mod, mod.exports, stubRequire)
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const PLAT = 'iOS · Android · Mac · Win · Linux'
const L = {
  en: { hl: ['Free local AI, no account', 'Five platforms, desktop included', 'Pro: $119 lifetime or $7.99/mo'], price: 'Price', priceV: 'Free core', lic: 'License', licV: 'MIT / AGPL-3.0', plat: 'Platforms', footer: 'PromptQuorum Guide' },
  de: { hl: ['Kostenlose lokale KI, ohne Konto', 'Fünf Plattformen inklusive Desktop', 'Pro: 119 $ einmalig oder 7,99 $/Monat'], price: 'Preis', priceV: 'Kostenloser Kern', lic: 'Lizenz', licV: 'MIT / AGPL-3.0', plat: 'Plattformen', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['IA locale gratuite, sans compte', 'Cinq plateformes, bureau inclus', 'Pro : 119 $ à vie ou 7,99 $/mois'], price: 'Prix', priceV: 'Cœur gratuit', lic: 'Licence', licV: 'MIT / AGPL-3.0', plat: 'Plateformes', footer: 'Guide PromptQuorum' },
  es: { hl: ['IA local gratis, sin cuenta', 'Cinco plataformas con escritorio', 'Pro: 119 USD o 7,99 USD/mes'], price: 'Precio', priceV: 'Núcleo gratis', lic: 'Licencia', licV: 'MIT / AGPL-3.0', plat: 'Plataformas', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['アカウント不要の無料ローカルAI', '5つのOSとデスクトップ版に対応', 'Pro $119買い切り/月$7.99'], price: '価格', priceV: 'コアは無料', lic: 'ライセンス', licV: 'MIT / AGPL-3.0', plat: '対応プラットフォーム', footer: 'PromptQuorumガイド' },
  zh: { hl: ['免费本地AI，无需账号', '五大平台，含桌面版', 'Pro：$119买断或$7.99/月'], price: '价格', priceV: '核心免费', lic: '许可证', licV: 'MIT / AGPL-3.0', plat: '支持平台', footer: 'PromptQuorum 指南' },
  pt: { hl: ['IA local grátis, sem conta', 'Cinco plataformas com desktop', 'Pro: US$ 119 ou US$ 7,99/mês'], price: 'Preço', priceV: 'Núcleo grátis', lic: 'Licença', licV: 'MIT / AGPL-3.0', plat: 'Plataformas', footer: 'Guia PromptQuorum' },
  ar: { hl: ['ذكاء اصطناعي محلي مجاني دون حساب', 'خمس منصات مع سطح المكتب', 'Pro: 119 دولارًا أو 7.99 شهريًا'], price: 'السعر', priceV: 'نواة مجانية', lic: 'الترخيص', licV: 'MIT / AGPL-3.0', plat: 'المنصات', footer: 'دليل PromptQuorum' },
  ko: { hl: ['무료 로컬 AI, 계정 불필요', '5개 플랫폼, 데스크톱 포함', 'Pro $119 평생·월 $7.99'], price: '가격', priceV: '코어 무료', lic: '라이선스', licV: 'MIT / AGPL-3.0', plat: '플랫폼', footer: 'PromptQuorum 가이드' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    // Satori mis-shapes Arabic 'و' glued to a Latin word; space it out on the poster only.
    title: lang === 'ar' ? stripMd(article[lang].title).replace(/و(?=[A-Za-z])/g, 'و ') : stripMd(article[lang].title),
    highlights: t.hl,
    facts: [
      { label: t.price, value: t.priceV },
      { label: t.lic, value: t.licV },
      { label: t.plat, value: PLAT },
    ],
    footer: t.footer,
  }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const png = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
    fs.writeFileSync(png, buf)
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.webp`))
    fs.unlinkSync(png)
    console.log(`OK ${lang}`)
    generated++
  } catch (e) {
    console.error(`FAIL ${lang}: ${e.message}`)
    failures.push(lang)
  }
}
console.log(`Generated ${generated}, failed ${failures.length}`)
if (failures.length) process.exitCode = 1
