#!/usr/bin/env node
// Hero generator for lithe-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/lithe.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'lithe-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Native IDE for coding agents", "Windows installer unsigned", "Local models via Codex or Pi"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Native IDE für Coding-Agenten", "Windows-Installer unsigniert", "Lokale KI über Codex oder Pi"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["IDE natif pour agents de code", "Installateur Windows non signé", "IA locale via Codex ou Pi"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["IDE nativo para agentes", "Instalador de Windows sin firma", "IA local vía Codex o Pi"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["IDE nativo para agentes", "Instalador Windows sem assinatura", "IA local via Codex ou Pi"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["エージェント向けネイティブIDE", "Windows版は署名なし", "ローカルAIはCodexかPi経由"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応環境", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["面向编程代理的原生 IDE", "Windows 安装包未签名", "本地 AI 经 Codex 或 Pi"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["بيئة تطوير أصلية لوكلاء البرمجة", "مثبّت Windows غير موقّع", "ذكاء محلي عبر Codex أو Pi"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "Apache-2.0", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["코딩 에이전트용 네이티브 IDE", "Windows 설치 파일 서명 없음", "Codex·Pi로 로컬 AI 연결"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
