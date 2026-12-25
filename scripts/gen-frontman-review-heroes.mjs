#!/usr/bin/env node
// Hero generator for frontman-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/frontman.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'frontman-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}), authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Browser agent for web apps", "Localhost models are refused", "Free trial uses, then paid"], "price": "Price", "priceV": "Freemium", "lic": "License", "licV": "AGPL / Apache", "plat": "Platforms", "platV": "Web", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Browser-Agent für Web-Apps", "localhost-Modelle abgelehnt", "Erst gratis, dann bezahlt"], "price": "Preis", "priceV": "Freemium", "lic": "Lizenz", "licV": "AGPL / Apache", "plat": "Plattformen", "platV": "Web", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Agent navigateur pour le web", "Modèles localhost refusés", "Essais gratuits, puis payant"], "price": "Prix", "priceV": "Freemium", "lic": "Licence", "licV": "AGPL / Apache", "plat": "Plateformes", "platV": "Web", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Agente web en el navegador", "Rechaza modelos en localhost", "Usos gratis y luego de pago"], "price": "Precio", "priceV": "Freemium", "lic": "Licencia", "licV": "AGPL / Apache", "plat": "Plataformas", "platV": "Web", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Agente web no navegador", "Recusa modelos em localhost", "Usos grátis, depois pago"], "price": "Preço", "priceV": "Freemium", "lic": "Licença", "licV": "AGPL / Apache", "plat": "Plataformas", "platV": "Web", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["ブラウザーで動く編集AI", "localhostは接続不可", "無料5回、その後有料"], "price": "価格", "priceV": "フリーミアム", "lic": "ライセンス", "licV": "AGPL / Apache", "plat": "対応", "platV": "Web", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["浏览器中的网页编辑智能体", "拒绝 localhost 模型", "免费试用后付费"], "price": "价格", "priceV": "免费增值", "lic": "许可证", "licV": "AGPL / Apache", "plat": "平台", "platV": "Web", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["وكيل متصفح لتطبيقات الويب", "نماذج localhost مرفوضة", "استخدام مجاني ثم مدفوع"], "price": "السعر", "priceV": "مجاني جزئيًا", "lic": "الترخيص", "licV": "AGPL / Apache", "plat": "المنصات", "platV": "Web", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["브라우저에서 웹 수정", "localhost 모델 거부", "무료 5회 후 유료"], "price": "가격", "priceV": "부분 유료", "lic": "라이선스", "licV": "AGPL / Apache", "plat": "플랫폼", "platV": "Web", "footer": "PromptQuorum 가이드"},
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
