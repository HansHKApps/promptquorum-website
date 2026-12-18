#!/usr/bin/env node
// Hero generator for stable-diffusion-forge-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platform) taken from src/lib/power-local-llm/apps/stable-diffusion-forge.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3439'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'stable-diffusion-forge-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ starsFor: () => () => '' })) // only titles are read; the article imports nothing else at load time
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  "en": {
    "hl": [
      "Fork of the AUTOMATIC1111 WebUI",
      "Runs locally, free, open source",
      "No new code since July 2025"
    ],
    "price": "Price",
    "priceV": "Free",
    "lic": "License",
    "licV": "AGPL-3.0",
    "plat": "Platforms",
    "platV": "Windows, Linux, macOS",
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "hl": [
      "Fork der AUTOMATIC1111 WebUI",
      "Läuft lokal, kostenlos, Open Source",
      "Kein neuer Code seit Juli 2025"
    ],
    "price": "Preis",
    "priceV": "Kostenlos",
    "lic": "Lizenz",
    "licV": "AGPL-3.0",
    "plat": "Plattformen",
    "platV": "Windows, Linux, macOS",
    "footer": "PromptQuorum-Leitfaden"
  },
  "fr": {
    "hl": [
      "Un fork de AUTOMATIC1111 WebUI",
      "Local, gratuit et open source",
      "Aucun nouveau code depuis juillet 2025"
    ],
    "price": "Prix",
    "priceV": "Gratuit",
    "lic": "Licence",
    "licV": "AGPL-3.0",
    "plat": "Plateformes",
    "platV": "Windows, Linux, macOS",
    "footer": "Guide PromptQuorum"
  },
  "es": {
    "hl": [
      "Un fork de AUTOMATIC1111 WebUI",
      "Local, gratis y de código abierto",
      "Sin código nuevo desde julio de 2025"
    ],
    "price": "Precio",
    "priceV": "Gratis",
    "lic": "Licencia",
    "licV": "AGPL-3.0",
    "plat": "Plataformas",
    "platV": "Windows, Linux, macOS",
    "footer": "Guía de PromptQuorum"
  },
  "ja": {
    "hl": [
      "AUTOMATIC1111のフォーク",
      "ローカル動作・無料・OSS",
      "2025年7月以降コード更新なし"
    ],
    "price": "価格",
    "priceV": "無料",
    "lic": "ライセンス",
    "licV": "AGPL-3.0",
    "plat": "対応OS",
    "platV": "Windows, Linux, macOS",
    "footer": "PromptQuorumガイド"
  },
  "zh": {
    "hl": [
      "AUTOMATIC1111 分支版本",
      "本地运行，免费开源",
      "2025年7月后无代码更新"
    ],
    "price": "价格",
    "priceV": "免费",
    "lic": "许可证",
    "licV": "AGPL-3.0",
    "plat": "支持平台",
    "platV": "Windows, Linux, macOS",
    "footer": "PromptQuorum 指南"
  },
  "pt": {
    "hl": [
      "Um fork do AUTOMATIC1111 WebUI",
      "Roda localmente, grátis e open source",
      "Sem código novo desde julho de 2025"
    ],
    "price": "Preço",
    "priceV": "Grátis",
    "lic": "Licença",
    "licV": "AGPL-3.0",
    "plat": "Plataformas",
    "platV": "Windows, Linux, macOS",
    "footer": "Guia PromptQuorum"
  },
  "ar": {
    "hl": [
      "نسخة مشتقة من AUTOMATIC1111",
      "يعمل محليًا، مجاني ومفتوح المصدر",
      "لا شيفرة جديدة منذ يوليو 2025"
    ],
    "price": "السعر",
    "priceV": "مجاني",
    "lic": "الترخيص",
    "licV": "AGPL-3.0",
    "plat": "المنصات",
    "platV": "Windows, Linux, macOS",
    "footer": "دليل PromptQuorum"
  },
  "ko": {
    "hl": [
      "AUTOMATIC1111 포크",
      "로컬 실행, 무료 오픈소스",
      "2025년 7월 이후 코드 변경 없음"
    ],
    "price": "가격",
    "priceV": "무료",
    "lic": "라이선스",
    "licV": "AGPL-3.0",
    "plat": "플랫폼",
    "platV": "Windows, Linux, macOS",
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
