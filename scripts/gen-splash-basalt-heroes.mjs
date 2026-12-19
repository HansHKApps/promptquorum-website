#!/usr/bin/env node
// Hero generator for splash-review and basalt-review (all 9 locales): SLUG=<slug> node <this file>
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3432'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = process.env.SLUG
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const META = {
  en: ['Price','Free','License','Platforms','PromptQuorum Guide'],
  de: ['Preis','Kostenlos','Lizenz','Plattformen','PromptQuorum-Leitfaden'],
  fr: ['Prix','Gratuit','Licence','Plateformes','Guide PromptQuorum'],
  es: ['Precio','Gratis','Licencia','Plataformas','Guía de PromptQuorum'],
  ja: ['価格','無料','ライセンス','対応プラットフォーム','PromptQuorumガイド'],
  zh: ['价格','免费','许可证','支持平台','PromptQuorum 指南'],
  pt: ['Preço','Grátis','Licença','Plataformas','Guia PromptQuorum'],
  ar: ['السعر','مجاني','الترخيص','المنصات','دليل PromptQuorum'],
  ko: ['가격','무료','라이선스','플랫폼','PromptQuorum 가이드'],
}
const APP = { 'splash-review': ['Apache-2.0', 'Mac (M3+)'], 'basalt-review': ['MIT', 'Win · Linux'] }
const L = Object.fromEntries(Object.entries(META).map(([k, [price, priceV, lic, plat, footer]]) => [k, { hl: article[k].sections.tldr.items.slice(1, 4).map((x) => stripMd(x)), price, priceV, lic, licV: APP[SLUG][0], plat, platV: APP[SLUG][1], footer }]))

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: stripMd(article[lang].title),
    highlights: t.hl,
    facts: [
      { label: t.price, value: t.priceV },
      { label: t.lic, value: t.licV },
      { label: t.plat, value: t.platV },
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
