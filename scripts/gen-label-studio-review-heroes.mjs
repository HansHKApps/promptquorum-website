#!/usr/bin/env node
// Hero generator for label-studio-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/label-studio.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'label-studio-review'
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
   "Local model servers blocked by default",
   "Change one setting first",
   "Free Community Edition"
  ],
  "price": "Price",
  "priceV": "Free",
  "lic": "License",
  "plat": "Platforms",
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "hl": [
   "Lokale Modellserver ab Werk blockiert",
   "Zuerst eine Einstellung ändern",
   "Kostenlose Community Edition"
  ],
  "price": "Preis",
  "priceV": "Gratis",
  "lic": "Lizenz",
  "plat": "Plattformen",
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "hl": [
   "Serveurs de modèles locaux bloqués",
   "Un réglage à changer d’abord",
   "Community Edition gratuite"
  ],
  "price": "Prix",
  "priceV": "Gratuit",
  "lic": "Licence",
  "plat": "Plateformes",
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "hl": [
   "Servidores de modelos locales bloqueados",
   "Primero cambia un ajuste",
   "Community Edition gratuita"
  ],
  "price": "Precio",
  "priceV": "Gratis",
  "lic": "Licencia",
  "plat": "Plataformas",
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "hl": [
   "Servidores de modelos locais bloqueados",
   "Mude um ajuste primeiro",
   "Community Edition gratuita"
  ],
  "price": "Preço",
  "priceV": "Grátis",
  "lic": "Licença",
  "plat": "Plataformas",
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "hl": [
   "ローカルモデルは初期状態で遮断",
   "まず設定を1つ変更",
   "無料のCommunity版"
  ],
  "price": "価格",
  "priceV": "無料",
  "lic": "ライセンス",
  "plat": "対応OS",
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "hl": [
   "本地模型默认被拦截",
   "先改一项设置",
   "免费社区版"
  ],
  "price": "价格",
  "priceV": "免费",
  "lic": "许可证",
  "plat": "支持平台",
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "hl": [
   "خوادم النماذج المحلية محجوبة",
   "غيّر إعدادًا واحدًا أولًا",
   "إصدار Community مجاني"
  ],
  "price": "السعر",
  "priceV": "مجاني",
  "lic": "الترخيص",
  "plat": "المنصات",
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "hl": [
   "로컬 모델 서버 기본 차단",
   "먼저 설정 하나 변경",
   "무료 Community Edition"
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
      { label: t.lic, value: 'Apache-2.0' },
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
