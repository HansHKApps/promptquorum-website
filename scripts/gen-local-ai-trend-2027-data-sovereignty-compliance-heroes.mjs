#!/usr/bin/env node
// Hero generator for local-ai-trend-2027-data-sovereignty-compliance (all 9 locales). Poster: article title + 3 short highlights.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3917'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'local-ai-trend-2027-data-sovereignty-compliance'
const SRC = path.join(process.cwd(), `src/lib/prompt-bites/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['High-risk AI rules: 2027 and 2028', 'Data Act: switching fees end 12 Jan 2027', 'Japan and Korea AI laws in force'], footer: 'PromptQuorum Prompt Bites' },
  de: { hl: ['Hochrisiko-KI-Regeln: 2027 und 2028', 'Data Act: Wechselentgelte enden 12.1.2027', 'KI-Gesetze in Japan und Korea'], footer: 'PromptQuorum Prompt Bites' },
  fr: { hl: ['Règles IA à haut risque : 2027, 2028', 'Data Act : fin des frais de changement 2027', 'Lois IA du Japon et de la Corée'], footer: 'PromptQuorum Prompt Bites' },
  es: { hl: ['Normas de IA de alto riesgo: 2027, 2028', 'Data Act: fin de cargos por cambio, 2027', 'Leyes de IA de Japón y Corea'], footer: 'PromptQuorum Prompt Bites' },
  pt: { hl: ['Regras de IA de alto risco: 2027, 2028', 'Data Act: fim das taxas de troca, 2027', 'Leis de IA do Japão e da Coreia'], footer: 'PromptQuorum Prompt Bites' },
  ja: { hl: ['高リスクAI規則:2027年と2028年', 'EUデータ法:乗換料金は2027年廃止', '日本と韓国のAI法は施行済み'], footer: 'PromptQuorum Prompt Bites' },
  zh: { hl: ['高风险AI规则:2027与2028年', '欧盟数据法:2027年取消云转换费', '日韩AI法已经施行'], footer: 'PromptQuorum Prompt Bites' },
  ar: { hl: ['قواعد المخاطر العالية في 2027 ثم 2028', 'قانون البيانات — نهاية رسوم الانتقال 2027', 'قانونا ذكاء اصطناعي في اليابان وكوريا'], title: 'اتجاهات الذكاء الاصطناعي المحلي 2027 — الجزء 9 من 10 — التقويم التنظيمي الذي يجب أن تراقبه فرق الذكاء الاصطناعي المحلي', footer: 'PromptQuorum Prompt Bites' },
  ko: { hl: ['고위험 AI 규칙: 2027·2028', '데이터법: 전환료 2027년 폐지', '일본·한국 AI법 시행 중'], footer: 'PromptQuorum Prompt Bites' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = { lang, title: t.title || stripMd(article[lang].title), highlights: t.hl, footer: t.footer }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const png = path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.png`)
    fs.writeFileSync(png, buf)
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.webp`))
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
