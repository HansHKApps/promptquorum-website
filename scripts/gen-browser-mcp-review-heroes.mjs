#!/usr/bin/env node
// Hero generator for browser-mcp-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/browser-mcp.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'browser-mcp-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["AI agents in your Chrome", "Docs: agents can overwrite files", "Free and open source"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Chrome, Edge, Brave", "footer": "PromptQuorum Guide"},
  de: {"hl": ["KI-Agenten in Ihrem Chrome", "Laut Doku: Dateien überschreibbar", "Kostenlos und quelloffen"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Chrome, Edge, Brave", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Des agents IA dans votre Chrome", "Sa doc : fichiers écrasables", "Gratuit et open source"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Chrome, Edge, Brave", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Agentes de IA en tu Chrome", "Su doc: puede sobrescribir archivos", "Gratis y de código abierto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Chrome, Edge, Brave", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Agentes de IA no seu Chrome", "Doc: arquivos podem ser sobrescritos", "Grátis e de código aberto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Chrome, Edge, Brave", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["自分のChromeをAIが操作", "公式文書：上書き可能", "無料のオープンソース"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応ブラウザ", "platV": "Chrome, Edge, Brave", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["AI 代理操作你的 Chrome", "文档称可覆盖文件", "免费且开源"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持浏览器", "platV": "Chrome, Edge, Brave", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["وكلاء ذكاء اصطناعي في متصفحك", "بحسب التوثيق يمكن استبدال الملفات", "مجاني ومفتوح المصدر"], "price": "السعر", "priceV": "مجاني", "lic": "الترخيص", "licV": "Apache-2.0", "plat": "المتصفحات", "platV": "Chrome, Edge, Brave", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["내 Chrome을 AI가 조작", "문서: 덮어쓰기 가능", "무료 오픈소스"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "브라우저", "platV": "Chrome, Edge, Brave", "footer": "PromptQuorum 가이드"},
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
