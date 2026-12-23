#!/usr/bin/env node
// Hero generator for ultimate-vocal-remover-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/ultimate-vocal-remover.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3764'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'ultimate-vocal-remover-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Free, MIT-licensed code', 'Windows and Mac installers', 'Runs on your own PC'], price: 'Price', priceV: 'Free', lic: 'License', licV: 'MIT (code)', plat: 'Platforms', platV: 'Windows, Mac', footer: 'PromptQuorum Guide' },
  de: { hl: ['Kostenlos, Code unter MIT', 'Installer für Windows und Mac', 'Läuft auf Ihrem eigenen PC'], price: 'Preis', priceV: 'Kostenlos', lic: 'Lizenz', licV: 'MIT (Code)', plat: 'Plattformen', platV: 'Windows, Mac', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Gratuit, code sous licence MIT', 'Installeurs Windows et Mac', 'Tourne sur votre propre PC'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', licV: 'MIT (code)', plat: 'Plateformes', platV: 'Windows, Mac', footer: 'Guide PromptQuorum' },
  es: { hl: ['Gratis, código con licencia MIT', 'Instaladores para Windows y Mac', 'Se ejecuta en tu propio PC'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', licV: 'MIT (código)', plat: 'Plataformas', platV: 'Windows, Mac', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['コードはMITで無料', 'Windows版とMac版あり', '自分のPC上で動作'], price: '価格', priceV: '無料', lic: 'ライセンス', licV: 'MIT（コード）', plat: '対応プラットフォーム', platV: 'Windows、Mac', footer: 'PromptQuorumガイド' },
  zh: { hl: ['免费，代码采用 MIT 许可', 'Windows 与 Mac 安装包', '在自己的电脑上运行'], price: '价格', priceV: '免费', lic: '许可证', licV: 'MIT（代码）', plat: '支持平台', platV: 'Windows、Mac', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Grátis, código com licença MIT', 'Instaladores para Windows e Mac', 'Roda no seu próprio PC'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', licV: 'MIT (código)', plat: 'Plataformas', platV: 'Windows, Mac', footer: 'Guia PromptQuorum' },
  ar: { hl: ['مجاني، والشيفرة بترخيص MIT', 'مثبّتات لنظامي Windows و Mac', 'يعمل على جهازك الخاص'], price: 'السعر', priceV: 'مجاني', lic: 'الترخيص', licV: 'MIT (الشيفرة)', plat: 'المنصات', platV: 'Windows و Mac', footer: 'دليل PromptQuorum' },
  ko: { hl: ['무료, 코드는 MIT 라이선스', 'Windows·Mac 지원', '내 PC에서 직접 실행'], price: '가격', priceV: '무료', lic: '라이선스', licV: 'MIT (코드)', plat: '플랫폼', platV: 'Windows, Mac', footer: 'PromptQuorum 가이드' },
}

// Hero-only title overrides: the full article title wrapped mid-word (ja, ko) or rendered a stray space before the colon (ar).
const HERO_TITLE = { ja: 'UVR 6 レビュー', ko: 'Ultimate Vocal Remover 6 리뷰', ar: 'مراجعة Ultimate Vocal Remover 6' }

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: HERO_TITLE[lang] || stripMd(article[lang].title),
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
