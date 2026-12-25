#!/usr/bin/env node
// Hero generator for codeg-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/codeg.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'codeg-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Many coding agents, one workspace", "No model included", "Free and open source"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Viele Coding-Agenten, ein Ort", "Kein Modell enthalten", "Gratis und Open Source"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Plusieurs agents de code réunis", "Aucun modèle inclus", "Gratuit et open source"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Varios agentes, un solo espacio", "Sin modelo incluido", "Gratis y de código abierto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Vários agentes, um só espaço", "Sem modelo incluído", "Grátis e de código aberto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["複数のエージェントを一括管理", "モデルは付属しない", "無料のオープンソース"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応環境", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["多个编程智能体，一个工作台", "不附带模型", "免费开源"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["وكلاء برمجة عدة في مساحة واحدة", "دون نموذج مدمج", "مجاني ومفتوح المصدر"], "price": "السعر", "priceV": "مجاني", "lic": "الترخيص", "licV": "Apache-2.0", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["여러 코딩 에이전트를 한곳에", "모델은 포함되지 않음", "무료 오픈소스"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
