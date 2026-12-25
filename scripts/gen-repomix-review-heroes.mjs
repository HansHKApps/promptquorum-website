#!/usr/bin/env node
// Hero generator for repomix-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/repomix.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'repomix-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Your codebase in one file", "Sandbox the MCP server", "Free and open source"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "MIT", "plat": "Platforms", "platV": "Mac, Win, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Codebasis in einer Datei", "MCP-Server mit Sandbox", "Kostenlos und quelloffen"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "MIT", "plat": "Plattformen", "platV": "Mac, Win, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Votre code en un fichier", "Activez le sandbox MCP", "Gratuit et open source"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "MIT", "plat": "Plateformes", "platV": "Mac, Win, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Tu código en un archivo", "Activa el sandbox de MCP", "Gratis y de código abierto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "MIT", "plat": "Plataformas", "platV": "Mac, Win, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Seu código em um arquivo", "Use o sandbox no MCP", "Grátis e de código aberto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "MIT", "plat": "Plataformas", "platV": "Mac, Win, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["コードを1ファイルに", "MCPはsandbox指定で", "無料のオープンソース"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "MIT", "plat": "対応OS", "platV": "Mac, Win, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["代码库打包成一个文件", "MCP 请开启沙箱", "免费开源"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "MIT", "plat": "支持平台", "platV": "Mac, Win, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["شيفرتك في ملف واحد", "فعّل sandbox في MCP", "مجانية ومفتوحة المصدر"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "MIT", "plat": "المنصات", "platV": "Mac, Win, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["코드베이스를 파일 하나로", "MCP는 샌드박스로", "무료 오픈 소스"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "MIT", "plat": "플랫폼", "platV": "Mac, Win, Linux", "footer": "PromptQuorum 가이드"},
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
