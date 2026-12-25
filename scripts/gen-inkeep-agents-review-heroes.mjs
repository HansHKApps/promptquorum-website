#!/usr/bin/env node
// Hero generator for inkeep-agents-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/inkeep-agents.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'inkeep-agents-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Visual and TypeScript agent builder", "Self-host with Docker", "License limits agent builders"], "price": "Price", "priceV": "Free (self-hosted)", "lic": "License", "licV": "Elastic 2.0 + terms", "plat": "Platforms", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Agent-Builder visuell und in TypeScript", "Selbst hosten mit Docker", "Lizenz begrenzt Agent-Builder"], "price": "Preis", "priceV": "Gratis (selbst gehostet)", "lic": "Lizenz", "licV": "Elastic 2.0 + Zusatz", "plat": "Plattformen", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Agents en visuel et TypeScript", "Auto-hébergement avec Docker", "La licence limite la revente"], "price": "Prix", "priceV": "Gratuit (auto-hébergé)", "lic": "Licence", "licV": "Elastic 2.0 + clauses", "plat": "Plateformes", "platV": "Mac · Windows · Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Agentes en visual y TypeScript", "Autoalojado con Docker", "La licencia pone límites"], "price": "Precio", "priceV": "Gratis (autoalojado)", "lic": "Licencia", "licV": "Elastic 2.0 + términos", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Agentes no visual e em TypeScript", "Hospedagem própria com Docker", "A licença impõe limites"], "price": "Preço", "priceV": "Grátis (própria)", "lic": "Licença", "licV": "Elastic 2.0 + termos", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["画面とTypeScriptで作成", "Dockerで自前ホスト", "ライセンスに制限あり"], "price": "価格", "priceV": "無料（自前ホスト）", "lic": "ライセンス", "licV": "Elastic 2.0＋追加条項", "plat": "対応OS", "platV": "Mac · Windows · Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["可视化与 TypeScript 构建", "用 Docker 自托管", "许可证有限制"], "price": "价格", "priceV": "免费（自托管）", "lic": "许可证", "licV": "Elastic 2.0＋补充条款", "plat": "支持平台", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["بناء وكلاء مرئياً وبالشيفرة", "استضافة ذاتية عبر Docker", "الترخيص يفرض قيوداً"], "price": "السعر", "priceV": "مجاني (ذاتي)", "lic": "الترخيص", "licV": "Elastic 2.0 مع شروط", "plat": "المنصات", "platV": "Mac · Windows · Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["화면과 TypeScript로 제작", "Docker로 직접 호스팅", "라이선스 제한 있음"], "price": "가격", "priceV": "무료(직접 호스팅)", "lic": "라이선스", "licV": "Elastic 2.0 + 약관", "plat": "플랫폼", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 가이드"},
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
