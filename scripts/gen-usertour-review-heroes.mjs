#!/usr/bin/env node
// Hero generator for usertour-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/usertour.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'usertour-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Product tours you can self-host", "Branding removal needs a license", "AI translation, your own provider"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "MIT core", "plat": "Platforms", "platV": "Docker", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Produkttouren selbst hosten", "Branding entfernen nur mit Lizenz", "KI-Übersetzung, eigener Anbieter"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "MIT-Kern", "plat": "Plattformen", "platV": "Docker", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Visites produit auto-hébergées", "Retirer la marque exige une licence", "Traduction IA, votre fournisseur"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Cœur MIT", "plat": "Plateformes", "platV": "Docker", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Recorridos autoalojados", "Quitar la marca exige licencia", "Traducción IA, tu proveedor"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Núcleo MIT", "plat": "Plataformas", "platV": "Docker", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Tours de produto na sua infra", "Remover a marca exige licença", "Tradução IA, seu provedor"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Núcleo MIT", "plat": "Plataformas", "platV": "Docker", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["製品ツアーを自社ホスト", "ロゴ削除には有償ライセンス", "AI翻訳は自前の接続先"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "MITコア", "plat": "対応環境", "platV": "Docker", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["可自托管的产品引导", "去除品牌标识需付费许可", "AI 翻译可自选服务商"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "MIT 核心", "plat": "支持平台", "platV": "Docker", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["جولات منتج تستضيفها بنفسك", "إزالة العلامة تتطلب رخصة", "ترجمة بمزوّدك الخاص"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "نواة MIT", "plat": "المنصات", "platV": "Docker", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["직접 호스팅하는 제품 투어", "브랜드 제거는 유료 라이선스", "AI 번역은 직접 고른 제공자"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "MIT 코어", "plat": "플랫폼", "platV": "Docker", "footer": "PromptQuorum 가이드"},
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
