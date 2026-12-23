#!/usr/bin/env node
// Hero generator for best-balcony-solar-kits-2026 (all 9 locales). Sparse poster: localized page title + 3 short
// highlights taken from the page text (top pick, STREAM Ultra sold out, check state law). Replaces the old hero that
// carried stale prices and a superlative.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-best-balcony-solar-kits-heroes.mjs   (LANGS=en,de to limit)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'best-balcony-solar-kits-2026'
const SRC = path.join(process.cwd(), `src/lib/balcony-solar/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const HL = {
  en: ['Top pick: APsystems EZ1-LV-NA kit', 'STREAM Ultra: sold out, no restock date', "Check your state's law first"],
  de: ['Erste Wahl: APsystems EZ1-LV-NA-Kit', 'STREAM Ultra: ausverkauft, kein Termin', 'Zuerst das Recht Ihres Staates prüfen'],
  fr: ['Premier choix : kit APsystems EZ1-LV-NA', 'STREAM Ultra : rupture, pas de date', "Vérifiez d'abord la loi de votre État"],
  es: ['Primera opción: kit APsystems EZ1-LV-NA', 'STREAM Ultra: agotado, sin fecha', 'Revisa antes la ley de tu estado'],
  pt: ['Primeira opção: kit APsystems EZ1-LV-NA', 'STREAM Ultra: esgotado, sem data', 'Veja antes a lei do seu estado'],
  ja: ['第一候補:EZ1キット', 'STREAM Ultra:在庫切れ', 'まず州の法律を確認'],
  zh: ['首选:APsystems EZ1套装', 'STREAM Ultra:缺货', '先查所在州法规'],
  ar: ['طقم APsystems EZ1 هو الخيار الأول', 'نفد STREAM Ultra دون موعد لإعادة التوفير', 'تحقق أولًا من قانون ولايتك'],
  ko: ['1순위: EZ1 키트', 'STREAM Ultra: 품절', '먼저 주 법률 확인'],
}
// KO: forced line break so the headline does not split the word "플러그인" across lines
const TITLE_BREAK = { ko: (t) => t.replace(': ', ':\n') }
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
let generated = 0
for (const lang of Object.keys(HL)) {
  if (only && !only.includes(lang)) continue
  // AR: a colon in the title lands at the start of the RTL line, so the hero uses a dash instead
  const title = stripMd(article[lang].title)
  const spec = { lang, title: lang === 'ar' ? title.replace(/\s*:\s*/, ' — ') : TITLE_BREAK[lang] ? TITLE_BREAK[lang](title) : title, highlights: HL[lang] }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const png = path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.png`)
    fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.webp`))
    fs.unlinkSync(png)
    console.log(`OK ${lang}`)
    generated++
  } catch (e) {
    console.error(`FAILED ${lang}: ${e.message}`)
  }
}
console.log(`done: ${generated}`)
