#!/usr/bin/env node
// Hero generator for 1panel-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/1panel.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = '1panel-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Ollama from your browser", "AI Gateway: Enterprise only", "Free open-source edition"], "price": "Price", "priceV": "Free / paid", "lic": "License", "licV": "GPL-3.0", "plat": "Platforms", "platV": "Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Ollama direkt im Browser", "AI Gateway: nur Enterprise", "Kostenlose Open-Source-Edition"], "price": "Preis", "priceV": "Gratis / kostenpflichtig", "lic": "Lizenz", "licV": "GPL-3.0", "plat": "Plattformen", "platV": "Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Ollama depuis le navigateur", "AI Gateway : Enterprise seulement", "Édition open source gratuite"], "price": "Prix", "priceV": "Gratuit / payant", "lic": "Licence", "licV": "GPL-3.0", "plat": "Plateformes", "platV": "Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Ollama desde el navegador", "AI Gateway: solo Enterprise", "Edición abierta gratuita"], "price": "Precio", "priceV": "Gratis / de pago", "lic": "Licencia", "licV": "GPL-3.0", "plat": "Plataformas", "platV": "Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Ollama pelo navegador", "AI Gateway: só Enterprise", "Edição aberta gratuita"], "price": "Preço", "priceV": "Grátis / pago", "lic": "Licença", "licV": "GPL-3.0", "plat": "Plataformas", "platV": "Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["ブラウザからOllama", "AI GatewayはEnterprise版", "無料のオープンソース版"], "price": "価格", "priceV": "無料／有料", "lic": "ライセンス", "licV": "GPL-3.0", "plat": "対応OS", "platV": "Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["浏览器里管理 Ollama", "AI 网关仅限企业版", "开源版免费"], "price": "价格", "priceV": "免费／付费", "lic": "许可证", "licV": "GPL-3.0", "plat": "支持平台", "platV": "Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["Ollama من المتصفح", "AI Gateway في Enterprise فقط", "إصدار مفتوح المصدر مجاني"], "price": "السعر", "priceV": "مجاني / مدفوع", "lic": "الرخصة", "licV": "GPL-3.0", "plat": "المنصات", "platV": "Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["브라우저에서 Ollama 관리", "AI Gateway는 Enterprise", "무료 오픈 소스판"], "price": "가격", "priceV": "무료/유료", "lic": "라이선스", "licV": "GPL-3.0", "plat": "플랫폼", "platV": "Linux", "footer": "PromptQuorum 가이드"},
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
