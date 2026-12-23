#!/usr/bin/env node
// Hero generator for best-affiliate-tools-ai-developers-2026 (all 9 locales). Sparse poster: localized title + 3 highlights.
// No rates are drawn into the image, so the pictures do not go stale when programme terms change.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3931'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'best-affiliate-tools-ai-developers-2026'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Terms read from provider pages', 'Cursor: no public program found', 'Compare duration, not only percent'], footer: 'PromptQuorum Guide' },
  de: { hl: ['Konditionen von Anbieterseiten gelesen', 'Cursor: kein Programm gefunden', 'Laufzeit vergleichen, nicht nur Prozent'], footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Conditions lues sur les pages officielles', 'Cursor : aucun programme trouvé', 'Comparer la durée, pas que le taux'], footer: 'Guide PromptQuorum' },
  es: { hl: ['Condiciones leídas en páginas oficiales', 'Cursor: ningún programa hallado', 'Compara duración, no solo porcentaje'], footer: 'Guía de PromptQuorum' },
  ja: { hl: ['各社ページの条件を読み取り', 'Cursor：公開プログラム未確認', '料率より期間も比べる'], footer: 'PromptQuorumガイド' },
  zh: { hl: ['读取各提供方页面条款', 'Cursor：未找到公开计划', '不只比百分比，也比期限'], footer: 'PromptQuorum 指南' },
  pt: { hl: ['Condições lidas nas páginas oficiais', 'Cursor: nenhum programa encontrado', 'Compare duração, não só porcentagem'], footer: 'Guia PromptQuorum' },
  ar: { hl: ['شروط قُرئت من صفحات الجهات', 'Cursor — لم يُعثر على برنامج علني', 'قارن المدة لا النسبة فقط'], footer: 'دليل PromptQuorum' },
  ko: { hl: ['업체 페이지 조건을 읽음', 'Cursor: 공개 프로그램 못 찾음', '비율보다 기간도 비교'], footer: 'PromptQuorum 가이드' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = { lang, title: lang === 'ar' ? stripMd(article[lang].title).replace(/:\s*/g, ' — ') : stripMd(article[lang].title), highlights: t.hl, facts: [], footer: t.footer }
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
