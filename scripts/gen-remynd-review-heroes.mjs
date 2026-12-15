#!/usr/bin/env node
// Hero generator for remynd-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platform) taken from src/lib/power-local-llm/apps/remynd.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3455'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'remynd-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Remembers your screen and calls', 'Index stays on your computer', 'Free plan, closed source'], price: 'Price', priceV: 'Free plan', lic: 'License', licV: 'Proprietary', plat: 'Platforms', platV: 'Mac, Windows', footer: 'PromptQuorum Guide' },
  de: { hl: ['Merkt sich Bildschirm und Anrufe', 'Index bleibt auf Ihrem Computer', 'Gratis-Tarif, Closed Source'], price: 'Preis', priceV: 'Gratis-Tarif', lic: 'Lizenz', licV: 'Proprietär', plat: 'Plattformen', platV: 'Mac, Windows', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Mémorise écran et appels', 'Index sur votre ordinateur', 'Offre gratuite, code fermé'], price: 'Prix', priceV: 'Offre gratuite', lic: 'Licence', licV: 'Propriétaire', plat: 'Plateformes', platV: 'Mac, Windows', footer: 'Guide PromptQuorum' },
  es: { hl: ['Recuerda pantalla y llamadas', 'Índice en tu propio equipo', 'Plan gratis, código cerrado'], price: 'Precio', priceV: 'Plan gratis', lic: 'Licencia', licV: 'Propietaria', plat: 'Plataformas', platV: 'Mac, Windows', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['画面と通話を記憶', '索引は手元のPCに保存', '無料プランあり'], price: '価格', priceV: '無料プランあり', lic: 'ライセンス', licV: 'プロプライエタリ', plat: '対応プラットフォーム', platV: 'Mac、Windows', footer: 'PromptQuorumガイド' },
  zh: { hl: ['记住屏幕和通话', '索引留在你的电脑上', '有免费方案，闭源'], price: '价格', priceV: '有免费方案', lic: '许可证', licV: '专有', plat: '支持平台', platV: 'Mac、Windows', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Lembra tela e chamadas', 'Índice no seu computador', 'Plano grátis, código fechado'], price: 'Preço', priceV: 'Plano grátis', lic: 'Licença', licV: 'Proprietária', plat: 'Plataformas', platV: 'Mac, Windows', footer: 'Guia PromptQuorum' },
  ar: { hl: ['يتذكر شاشتك ومكالماتك', 'الفهرس يبقى على حاسوبك', 'خطة مجانية، مغلق المصدر'], price: 'السعر', priceV: 'خطة مجانية', lic: 'الترخيص', licV: 'مملوك', plat: 'المنصات', platV: 'Mac وWindows', footer: 'دليل PromptQuorum' },
  ko: { hl: ['화면과 통화를 기억', '색인은 내 컴퓨터에 보관', '무료 요금제, 비공개 소스'], price: '가격', priceV: '무료 요금제', lic: '라이선스', licV: '독점', plat: '플랫폼', platV: 'Mac, Windows', footer: 'PromptQuorum 가이드' },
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
