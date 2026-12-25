#!/usr/bin/env node
// Hero generator for compunity-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/compunity.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'compunity-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
 "en": {
  "hl": [
   "Ask questions about local files",
   "Answers cite their sources",
   "Windows installer not signed yet"
  ],
  "price": "Price",
  "priceV": "Free; Pro €23.80/mo",
  "lic": "Licence",
  "licV": "Not stated",
  "plat": "Platforms",
  "platV": "Windows, macOS, Linux",
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "hl": [
   "Fragen an lokale Dateien",
   "Antworten mit Quellenangabe",
   "Windows-Installer noch unsigniert"
  ],
  "price": "Preis",
  "priceV": "Gratis; Pro 23,80 €/Monat",
  "lic": "Lizenz",
  "licV": "Nicht angegeben",
  "plat": "Plattformen",
  "platV": "Windows, macOS, Linux",
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "hl": [
   "Interrogez vos fichiers locaux",
   "Des réponses avec sources",
   "Installateur Windows non signé"
  ],
  "price": "Prix",
  "priceV": "Gratuit ; Pro 23,80 €/mois",
  "lic": "Licence",
  "licV": "Non précisée",
  "plat": "Plateformes",
  "platV": "Windows, macOS, Linux",
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "hl": [
   "Pregunta a tus archivos",
   "Respuestas con fuentes citadas",
   "Instalador de Windows sin firmar"
  ],
  "price": "Precio",
  "priceV": "Gratis; Pro 23,80 €/mes",
  "lic": "Licencia",
  "licV": "No indicada",
  "plat": "Plataformas",
  "platV": "Windows, macOS, Linux",
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "hl": [
   "Pergunte aos seus arquivos",
   "Respostas com fontes citadas",
   "Instalador do Windows sem assinatura"
  ],
  "price": "Preço",
  "priceV": "Grátis; Pro €23,80/mês",
  "lic": "Licença",
  "licV": "Não informada",
  "plat": "Plataformas",
  "platV": "Windows, macOS, Linux",
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "hl": [
   "ローカルのファイルに質問",
   "回答に出典を表示",
   "Windows版は未署名"
  ],
  "price": "価格",
  "priceV": "無料／Pro €23.80/月",
  "lic": "ライセンス",
  "licV": "記載なし",
  "plat": "対応OS",
  "platV": "Windows, macOS, Linux",
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "hl": [
   "向本地文件提问",
   "回答附带来源",
   "Windows 安装包尚未签名"
  ],
  "price": "价格",
  "priceV": "免费版；Pro €23.80/月",
  "lic": "许可证",
  "licV": "未说明",
  "plat": "支持平台",
  "platV": "Windows, macOS, Linux",
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "hl": [
   "اسأل ملفاتك المحلية",
   "إجابات مع ذكر المصادر",
   "مثبّت Windows غير موقّع بعد"
  ],
  "price": "السعر",
  "priceV": "مجاني؛ Pro €23.80 شهريًا",
  "lic": "الرخصة",
  "licV": "غير مذكورة",
  "plat": "المنصات",
  "platV": "Windows, macOS, Linux",
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "hl": [
   "내 파일에 질문하기",
   "답변에 출처 표시",
   "Windows 설치 파일 미서명"
  ],
  "price": "가격",
  "priceV": "무료, Pro €23.80/월",
  "lic": "라이선스",
  "licV": "명시 없음",
  "plat": "플랫폼",
  "platV": "Windows, macOS, Linux",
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
