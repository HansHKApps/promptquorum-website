#!/usr/bin/env node
// Hero generator for openadapt-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/openadapt.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'openadapt-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Record once, replay with checks", "Installers not publisher-signed", "Free MIT engine"], "price": "Price", "priceV": "Free / paid cloud", "lic": "License", "licV": "MIT", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Einmal aufzeichnen, geprüft wiederholen", "Installer ohne Herausgebersignatur", "Freie MIT-Engine"], "price": "Preis", "priceV": "Gratis / Cloud extra", "lic": "Lizenz", "licV": "MIT", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Enregistrer une fois, rejouer contrôlé", "Installateurs sans signature d’éditeur", "Moteur MIT gratuit"], "price": "Prix", "priceV": "Gratuit / cloud payant", "lic": "Licence", "licV": "MIT", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Graba una vez y repite con controles", "Instaladores sin firma de editor", "Motor MIT gratuito"], "price": "Precio", "priceV": "Gratis / nube de pago", "lic": "Licencia", "licV": "MIT", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Grave uma vez e repita com checagens", "Instaladores sem assinatura de editor", "Motor MIT gratuito"], "price": "Preço", "priceV": "Grátis / nuvem paga", "lic": "Licença", "licV": "MIT", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["一度記録して確認付き再実行", "発行元署名のない配布版", "MITの無料エンジン"], "price": "価格", "priceV": "無料／クラウド有料", "lic": "ライセンス", "licV": "MIT", "plat": "対応OS", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["录制一次，带校验重放", "安装包无发布者签名", "免费 MIT 引擎"], "price": "价格", "priceV": "免费／云端收费", "lic": "许可证", "licV": "MIT", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["سجّل مرة وأعد التنفيذ بتحقق", "مثبّتات بلا توقيع ناشر", "محرك مجاني برخصة MIT"], "price": "السعر", "priceV": "مجاني / سحابة مدفوعة", "lic": "الرخصة", "licV": "MIT", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["한 번 녹화, 확인하며 재실행", "게시자 서명 없는 설치 파일", "무료 MIT 엔진"], "price": "가격", "priceV": "무료 / 클라우드 유료", "lic": "라이선스", "licV": "MIT", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
