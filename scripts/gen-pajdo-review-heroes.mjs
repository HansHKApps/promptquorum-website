#!/usr/bin/env node
// Hero generator for pajdo-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/pajdo.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3727'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'pajdo-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Answers on iPhone, per its maker', 'Reads your Apple Health data', 'Free tier, no account'], price: 'Price', priceV: 'Free + Pro', lic: 'Source', licV: 'Closed source', plat: 'Platforms', platV: 'iPhone, Apple Watch', footer: 'PromptQuorum Guide' },
  de: { hl: ['Antworten laut Entwickler auf dem iPhone', 'Liest deine Apple-Health-Daten', 'Gratis-Version, kein Konto'], price: 'Preis', priceV: 'Gratis + Pro', lic: 'Quellcode', licV: 'Closed Source', plat: 'Plattformen', platV: 'iPhone, Apple Watch', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ["Réponses sur l'iPhone, selon son développeur", 'Lit vos données Apple Santé', 'Version gratuite, sans compte'], price: 'Prix', priceV: 'Gratuit + Pro', lic: 'Code source', licV: 'Fermé', plat: 'Plateformes', platV: 'iPhone, Apple Watch', footer: 'Guide PromptQuorum' },
  es: { hl: ['Respuestas en el iPhone, según su desarrollador', 'Lee tus datos de Apple Health', 'Versión gratis, sin cuenta'], price: 'Precio', priceV: 'Gratis + Pro', lic: 'Código', licV: 'Cerrado', plat: 'Plataformas', platV: 'iPhone, Apple Watch', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['開発者によれば回答は端末上で', 'Apple Healthのデータを読む', '無料プラン、アカウント不要'], price: '価格', priceV: '無料＋Pro', lic: 'ソース', licV: 'クローズド', plat: '対応プラットフォーム', platV: 'iPhone・Apple Watch', footer: 'PromptQuorumガイド' },
  zh: { hl: ['据开发者称在 iPhone 上回答', '读取你的 Apple Health 数据', '免费版，无需账号'], price: '价格', priceV: '免费 + Pro', lic: '源代码', licV: '闭源', plat: '支持平台', platV: 'iPhone、Apple Watch', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Respostas no iPhone, segundo o desenvolvedor', 'Lê seus dados do Apple Health', 'Versão grátis, sem conta'], price: 'Preço', priceV: 'Grátis + Pro', lic: 'Código', licV: 'Fechado', plat: 'Plataformas', platV: 'iPhone, Apple Watch', footer: 'Guia PromptQuorum' },
  ar: { hl: ['إجابات على iPhone وفق مطوّره', 'يقرأ بيانات Apple Health', 'نسخة مجانية دون حساب'], price: 'السعر', priceV: 'مجاني + Pro', lic: 'الشيفرة', licV: 'مغلقة المصدر', plat: 'المنصات', platV: 'iPhone وApple Watch', footer: 'دليل PromptQuorum' },
  ko: { hl: ['개발자에 따르면 iPhone에서 답변', 'Apple Health 데이터를 읽음', '무료 버전, 계정 불필요'], price: '가격', priceV: '무료 + Pro', lic: '소스', licV: '비공개', plat: '플랫폼', platV: 'iPhone·Apple Watch', footer: 'PromptQuorum 가이드' },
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
