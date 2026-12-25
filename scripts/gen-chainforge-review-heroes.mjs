#!/usr/bin/env node
// Hero generator for chainforge-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/chainforge.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'chainforge-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Compare prompts and models", "Flows can run Python", "No login, per its notes"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "MIT", "plat": "Platforms", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Prompts und Modelle vergleichen", "Flows können Python ausführen", "Ohne Login, laut Projekt"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "MIT", "plat": "Plattformen", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Comparer prompts et modèles", "Les flux exécutent Python", "Sans connexion, selon le projet"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "MIT", "plat": "Plateformes", "platV": "Mac · Windows · Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Compara prompts y modelos", "Los flujos ejecutan Python", "Sin login, según el proyecto"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "MIT", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Compare prompts e modelos", "Fluxos executam Python", "Sem login, segundo o projeto"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "MIT", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["プロンプトとモデルを比較", "フローがPythonを実行", "公式：ログインなし"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "MIT", "plat": "対応OS", "platV": "Mac · Windows · Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["比较提示词和模型", "流程可运行Python", "项目称无登录机制"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "MIT", "plat": "支持平台", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["قارن البرومبتات والنماذج", "التدفقات تشغّل Python", "بلا تسجيل دخول وفق المشروع"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "MIT", "plat": "المنصات", "platV": "Mac · Windows · Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["프롬프트와 모델 비교", "플로우가 Python 실행", "프로젝트: 로그인 없음"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "MIT", "plat": "플랫폼", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 가이드"},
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
