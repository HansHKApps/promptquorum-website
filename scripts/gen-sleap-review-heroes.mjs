#!/usr/bin/env node
// Hero generator for sleap-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/sleap.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'sleap-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Pose tracking for animal video", "Usage data on by default", "Free, open source"], "price": "Price", "priceV": "Free", "lic": "Licence", "licV": "Clear BSD", "plat": "Platforms", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Pose-Tracking für Tiervideos", "Nutzungsdaten ab Werk an", "Kostenlos, Open Source"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Clear BSD", "plat": "Plattformen", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Suivi de posture animale en vidéo", "Données d’usage activées par défaut", "Gratuit, open source"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Clear BSD", "plat": "Plateformes", "platV": "Mac · Windows · Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Poses de animales en vídeo", "Datos de uso activados por defecto", "Gratis, código abierto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Clear BSD", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Poses de animais em vídeo", "Dados de uso ligados por padrão", "Grátis, código aberto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Clear BSD", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["動物映像の姿勢追跡", "利用データ送信は初期オン", "無料・オープンソース"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Clear BSD", "plat": "対応OS", "platV": "Mac · Windows · Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["动物视频姿态追踪", "默认发送使用数据", "免费开源"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Clear BSD", "plat": "支持平台", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["تتبّع وضعيات الحيوانات", "بيانات الاستخدام مفعّلة افتراضياً", "مجاني ومفتوح المصدر"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "Clear BSD", "plat": "المنصات", "platV": "Mac · Windows · Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["동물 영상 자세 추적", "사용 데이터 전송이 기본값", "무료 오픈소스"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Clear BSD", "plat": "플랫폼", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 가이드"},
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
