#!/usr/bin/env node
// Hero generator for gamestringer-review (all 9 locales). Sparse poster: localized title + 3 hand-written
// highlights + facts (price, license, platforms) taken from src/lib/power-local-llm/apps/gamestringer.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3453'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'gamestringer-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
const stubRequire = () => ({ starsFor: () => () => '500+' })
new Function('module', 'exports', 'require', js)(mod, mod.exports, stubRequire)
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["AI game translation app", "Ollama, LM Studio or cloud AI", "Windows, macOS and Linux"], "price": "Price", "priceV": "Free per maker", "lic": "License", "licV": "Source-available", "plat": "Platforms", "platV": "Win / Mac / Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["KI-App für Spielübersetzung", "Ollama, LM Studio oder Cloud-KI", "Windows, macOS und Linux"], "price": "Preis", "priceV": "Gratis laut Entwickler", "lic": "Lizenz", "licV": "Source-available", "plat": "Plattformen", "platV": "Win / Mac / Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Appli IA de traduction de jeux", "Ollama, LM Studio ou IA cloud", "Windows, macOS et Linux"], "price": "Prix", "priceV": "Gratuit selon l'éditeur", "lic": "Licence", "licV": "Source-available", "plat": "Plateformes", "platV": "Win / Mac / Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["App de IA para traducir juegos", "Ollama, LM Studio o IA en la nube", "Windows, macOS y Linux"], "price": "Precio", "priceV": "Gratis según el autor", "lic": "Licencia", "licV": "Source-available", "plat": "Plataformas", "platV": "Win / Mac / Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["App de IA para traduzir jogos", "Ollama, LM Studio ou IA na nuvem", "Windows, macOS e Linux"], "price": "Preço", "priceV": "Grátis, diz o autor", "lic": "Licença", "licV": "Source-available", "plat": "Plataformas", "platV": "Win / Mac / Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["AIでゲームを翻訳するアプリ", "Ollama・LM Studio・クラウドAI", "Windows・macOS・Linux"], "price": "価格", "priceV": "開発者によると無料", "lic": "ライセンス", "licV": "ソース公開型", "plat": "対応", "platV": "Win / Mac / Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["AI游戏翻译应用", "Ollama、LM Studio或云端AI", "Windows、macOS和Linux"], "price": "价格", "priceV": "开发者称免费", "lic": "许可证", "licV": "源码可见", "plat": "平台", "platV": "Win / Mac / Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["تطبيق ذكاء اصطناعي لترجمة الألعاب", "Ollama أو LM Studio أو سحابة", "ويندوز وماك ولينكس"], "price": "السعر", "priceV": "مجاني حسب المطوّر", "lic": "الرخصة", "licV": "Source-available", "plat": "المنصات", "platV": "Win / Mac / Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["AI 게임 번역 앱", "Ollama, LM Studio 또는 클라우드 AI", "Windows, macOS, Linux"], "price": "가격", "priceV": "개발자 설명: 무료", "lic": "라이선스", "licV": "Source-available", "plat": "플랫폼", "platV": "Win / Mac / Linux", "footer": "PromptQuorum 가이드"},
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
