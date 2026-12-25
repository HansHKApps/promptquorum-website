#!/usr/bin/env node
// Hero generator for cvat-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/cvat.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'cvat-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
 "en": {
  "hl": [
   "No built-in SAM 2 when free",
   "Roles and review included",
   "Check out a release tag"
  ],
  "price": "Price",
  "priceV": "Free",
  "lic": "License",
  "plat": "Platforms",
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "hl": [
   "Gratis ohne integriertes SAM 2",
   "Rollen und Review inklusive",
   "Release-Tag auschecken"
  ],
  "price": "Preis",
  "priceV": "Gratis",
  "lic": "Lizenz",
  "plat": "Plattformen",
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "hl": [
   "Pas de SAM 2 intégré en gratuit",
   "Rôles et relecture inclus",
   "Partir d’un tag de version"
  ],
  "price": "Prix",
  "priceV": "Gratuit",
  "lic": "Licence",
  "plat": "Plateformes",
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "hl": [
   "Sin SAM 2 integrado gratis",
   "Roles y revisión incluidos",
   "Usa una etiqueta de versión"
  ],
  "price": "Precio",
  "priceV": "Gratis",
  "lic": "Licencia",
  "plat": "Plataformas",
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "hl": [
   "Sem SAM 2 integrado no grátis",
   "Funções e revisão incluídas",
   "Use uma tag de versão"
  ],
  "price": "Preço",
  "priceV": "Grátis",
  "lic": "Licença",
  "plat": "Plataformas",
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "hl": [
   "無料版にSAM 2なし",
   "ロールとレビューあり",
   "リリースタグから開始"
  ],
  "price": "価格",
  "priceV": "無料",
  "lic": "ライセンス",
  "plat": "対応OS",
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "hl": [
   "免费版无内置 SAM 2",
   "含角色与审核",
   "从发布标签开始"
  ],
  "price": "价格",
  "priceV": "免费",
  "lic": "许可证",
  "plat": "平台",
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "hl": [
   "لا SAM 2 مدمج مجانًا",
   "الأدوار والمراجعة متاحة",
   "ابدأ من وسم إصدار"
  ],
  "price": "السعر",
  "priceV": "مجاني",
  "lic": "الترخيص",
  "plat": "المنصات",
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "hl": [
   "무료판에 SAM 2 없음",
   "역할과 검토 포함",
   "릴리스 태그로 시작"
  ],
  "price": "가격",
  "priceV": "무료",
  "lic": "라이선스",
  "plat": "플랫폼",
  "footer": "PromptQuorum 가이드"
 }
}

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
      { label: t.lic, value: 'MIT' },
      { label: t.plat, value: 'Mac, Win, Linux' },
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
