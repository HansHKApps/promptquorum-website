#!/usr/bin/env node
// Hero generator for mindfs-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/mindfs.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'mindfs-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Coding agents in your browser", "End-to-end encryption off by default", "Free and open source"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "AGPL-3.0", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Coding-Agenten im Browser", "Ende-zu-Ende-Schutz ab Werk aus", "Gratis und quelloffen"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "AGPL-3.0", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Vos agents de code dans le navigateur", "Chiffrement de bout en bout désactivé", "Gratuit et open source"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "AGPL-3.0", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Agentes de código en el navegador", "Cifrado E2E desactivado por defecto", "Gratis y de código abierto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "AGPL-3.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Agentes de código no navegador", "Criptografia E2E desligada por padrão", "Grátis e de código aberto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "AGPL-3.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["ブラウザでコーディングAI", "E2E暗号化は初期オフ", "無料・オープンソース"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "AGPL-3.0", "plat": "対応OS", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["在浏览器里用编程代理", "端到端加密默认关闭", "免费开源"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "AGPL-3.0", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["وكلاء البرمجة في متصفحك", "تشفير E2E معطّل افتراضيًا", "مجاني ومفتوح المصدر"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "AGPL-3.0", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["브라우저에서 코딩 에이전트", "종단 간 암호화 기본 꺼짐", "무료 오픈 소스"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "AGPL-3.0", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
