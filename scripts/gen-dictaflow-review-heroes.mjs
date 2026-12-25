#!/usr/bin/env node
// Hero generator for dictaflow-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/dictaflow.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'dictaflow-review'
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
   "Hold a key and dictate",
   "Cloud transcription by default",
   "Desktop offline needs Pro"
  ],
  "price": "Price",
  "priceV": "Free; Pro $9/mo",
  "lic": "Licence",
  "licV": "Proprietary",
  "plat": "Platforms",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "hl": [
   "Taste halten und diktieren",
   "Standardmäßig Cloud-Transkription",
   "Offline am Desktop nur Pro"
  ],
  "price": "Preis",
  "priceV": "Gratis; Pro 9 $/Monat",
  "lic": "Lizenz",
  "licV": "Proprietär",
  "plat": "Plattformen",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "hl": [
   "Maintenez une touche et dictez",
   "Transcription cloud par défaut",
   "Hors ligne sur PC : Pro"
  ],
  "price": "Prix",
  "priceV": "Gratuit ; Pro 9 $/mois",
  "lic": "Licence",
  "licV": "Propriétaire",
  "plat": "Plateformes",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "hl": [
   "Mantén una tecla y dicta",
   "Transcripción en la nube",
   "Sin conexión requiere Pro"
  ],
  "price": "Precio",
  "priceV": "Gratis; Pro 9 $/mes",
  "lic": "Licencia",
  "licV": "Propietaria",
  "plat": "Plataformas",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "hl": [
   "Segure uma tecla e dite",
   "Transcrição na nuvem por padrão",
   "Offline no PC exige Pro"
  ],
  "price": "Preço",
  "priceV": "Grátis; Pro US$ 9/mês",
  "lic": "Licença",
  "licV": "Proprietária",
  "plat": "Plataformas",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "hl": [
   "キーを押して音声入力",
   "標準はクラウド文字起こし",
   "PCのオフラインはPro"
  ],
  "price": "価格",
  "priceV": "無料／Pro $9/月",
  "lic": "ライセンス",
  "licV": "プロプライエタリ",
  "plat": "対応OS",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "hl": [
   "按住按键即可听写",
   "默认云端转写",
   "电脑离线需 Pro"
  ],
  "price": "价格",
  "priceV": "免费版；Pro $9/月",
  "lic": "许可证",
  "licV": "专有软件",
  "plat": "支持平台",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "hl": [
   "اضغط مفتاحًا وأملِ",
   "نسخ سحابي افتراضيًا",
   "دون اتصال يتطلب Pro"
  ],
  "price": "السعر",
  "priceV": "مجاني؛ Pro $9 شهريًا",
  "lic": "الرخصة",
  "licV": "مملوكة",
  "plat": "المنصات",
  "platV": "Windows, Mac, iOS, Android",
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "hl": [
   "키를 누르고 받아쓰기",
   "기본은 클라우드 전사",
   "PC 오프라인은 Pro"
  ],
  "price": "가격",
  "priceV": "무료, Pro $9/월",
  "lic": "라이선스",
  "licV": "독점",
  "plat": "플랫폼",
  "platV": "Windows, Mac, iOS, Android",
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
