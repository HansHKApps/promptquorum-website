#!/usr/bin/env node
// Hero generator for sentient-os-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platform) taken from src/lib/power-local-llm/apps/sentient-os.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3455'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'sentient-os-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Reads your Mac on-device', 'You choose the heavier model', 'Open source, free'], price: 'Price', priceV: 'Free', lic: 'License', licV: 'AGPL-3.0', plat: 'Platforms', platV: 'macOS', footer: 'PromptQuorum Guide' },
  de: { hl: ['Liest Ihren Mac auf dem Gerät', 'Schwere Arbeit: Modell Ihrer Wahl', 'Quelloffen und kostenlos'], price: 'Preis', priceV: 'Gratis', lic: 'Lizenz', licV: 'AGPL-3.0', plat: 'Plattformen', platV: 'macOS', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Lecture sur l’appareil', 'Modèle lourd à votre choix', 'Open source, gratuit'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', licV: 'AGPL-3.0', plat: 'Plateformes', platV: 'macOS', footer: 'Guide PromptQuorum' },
  es: { hl: ['Lee tu Mac en el dispositivo', 'Tú eliges el modelo pesado', 'Código abierto y gratis'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', licV: 'AGPL-3.0', plat: 'Plataformas', platV: 'macOS', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['端末上でMacを読み取り', '重い処理のモデルは選択式', 'オープンソース・無料'], price: '価格', priceV: '無料', lic: 'ライセンス', licV: 'AGPL-3.0', plat: '対応プラットフォーム', platV: 'macOS', footer: 'PromptQuorumガイド' },
  zh: { hl: ['在设备上读取你的 Mac', '较重工作可自选模型', '开源，免费'], price: '价格', priceV: '免费', lic: '许可证', licV: 'AGPL-3.0', plat: '支持平台', platV: 'macOS', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Lê seu Mac no dispositivo', 'Você escolhe o modelo pesado', 'Código aberto e grátis'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', licV: 'AGPL-3.0', plat: 'Plataformas', platV: 'macOS', footer: 'Guia PromptQuorum' },
  ar: { hl: ['يقرأ جهاز Mac على الجهاز', 'تختار نموذج العمل الأثقل', 'مفتوح المصدر ومجاني'], price: 'السعر', priceV: 'مجاني', lic: 'الترخيص', licV: 'AGPL-3.0', plat: 'المنصات', platV: 'macOS', footer: 'دليل PromptQuorum' },
  ko: { hl: ['기기에서 Mac 내용 읽기', '무거운 작업은 모델 선택', '오픈소스, 무료'], price: '가격', priceV: '무료', lic: '라이선스', licV: 'AGPL-3.0', plat: '플랫폼', platV: 'macOS', footer: 'PromptQuorum 가이드' },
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
