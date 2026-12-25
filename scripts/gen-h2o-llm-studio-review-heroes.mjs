#!/usr/bin/env node
// Hero generator for h2o-llm-studio-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/h2o-llm-studio.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'h2o-llm-studio-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Needs 128 GB of RAM", "NVIDIA GPU required", "No-code LLM fine-tuning"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Linux, Windows (WSL2)", "footer": "PromptQuorum Guide"},
  de: {"hl": ["128 GB RAM laut Anleitung", "NVIDIA-GPU nötig", "Fine-Tuning ohne Code"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Linux, Windows (WSL2)", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["128 Go de RAM requis", "GPU NVIDIA obligatoire", "Affinage de LLM sans code"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Linux, Windows (WSL2)", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Pide 128 GB de RAM", "Requiere GPU NVIDIA", "Fine-tuning sin código"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Linux, Windows (WSL2)", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Pede 128 GB de RAM", "Exige GPU NVIDIA", "Fine-tuning sem código"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Linux, Windows (WSL2)", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["RAM 128GBが必要", "NVIDIA GPU必須", "コード不要の調整"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応プラットフォーム", "platV": "Linux, Windows (WSL2)", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["需要 128GB 内存", "需要 NVIDIA 显卡", "无代码模型微调"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持平台", "platV": "Linux, Windows (WSL2)", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["يتطلب 128 GB ذاكرة", "يتطلب بطاقة NVIDIA", "ضبط النماذج دون برمجة"], "price": "السعر", "priceV": "مجاني", "lic": "الترخيص", "licV": "Apache-2.0", "plat": "المنصات", "platV": "Linux, Windows (WSL2)", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["RAM 128GB 필요", "NVIDIA GPU 필수", "코드 없는 파인튜닝"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "플랫폼", "platV": "Linux, Windows (WSL2)", "footer": "PromptQuorum 가이드"},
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
