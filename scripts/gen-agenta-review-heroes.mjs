#!/usr/bin/env node
// Hero generator for agenta-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/agenta.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'agenta-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["No sandbox by default", "Self-host with Docker", "Works with Ollama"], "price": "Price", "priceV": "Free / paid", "lic": "License", "licV": "MIT", "plat": "Platforms", "platV": "Cloud, Docker", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Ab Werk ohne Sandbox", "Selbsthosten mit Docker", "Läuft mit Ollama"], "price": "Preis", "priceV": "Gratis / Abo", "lic": "Lizenz", "licV": "MIT", "plat": "Plattformen", "platV": "Cloud, Docker", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Sans bac à sable par défaut", "Auto-hébergement Docker", "Compatible avec Ollama"], "price": "Prix", "priceV": "Gratuit / payant", "lic": "Licence", "licV": "MIT", "plat": "Plateformes", "platV": "Cloud, Docker", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Sin sandbox por defecto", "Autoalojable con Docker", "Funciona con Ollama"], "price": "Precio", "priceV": "Gratis / de pago", "lic": "Licencia", "licV": "MIT", "plat": "Plataformas", "platV": "Cloud, Docker", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Sem sandbox por padrão", "Hospede com Docker", "Funciona com Ollama"], "price": "Preço", "priceV": "Grátis / pago", "lic": "Licença", "licV": "MIT", "plat": "Plataformas", "platV": "Cloud, Docker", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["初期はサンドボックスなし", "Dockerで自前運用", "Ollamaに対応"], "price": "価格", "priceV": "無料／有料", "lic": "ライセンス", "licV": "MIT", "plat": "対応プラットフォーム", "platV": "Cloud, Docker", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["默认没有沙箱", "可用 Docker 自建", "支持 Ollama"], "price": "价格", "priceV": "免费/付费", "lic": "许可证", "licV": "MIT", "plat": "支持平台", "platV": "Cloud, Docker", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["دون عزل افتراضياً", "استضافة عبر Docker", "يعمل مع Ollama"], "price": "السعر", "priceV": "مجاني/مدفوع", "lic": "الترخيص", "licV": "MIT", "plat": "المنصات", "platV": "Cloud, Docker", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["기본은 샌드박스 없음", "Docker 자체 호스팅", "Ollama 지원"], "price": "가격", "priceV": "무료/유료", "lic": "라이선스", "licV": "MIT", "plat": "플랫폼", "platV": "Cloud, Docker", "footer": "PromptQuorum 가이드"},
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
