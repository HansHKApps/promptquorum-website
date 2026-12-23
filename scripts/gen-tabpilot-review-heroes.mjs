#!/usr/bin/env node
// Hero generator for tabpilot-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/tabpilot.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'tabpilot-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Your coding agent drives Chrome', 'No built-in AI model', 'Per-site approvals, local log'], price: 'Price', priceV: 'Free', lic: 'License', licV: 'MIT', plat: 'Platforms', platV: 'Mac · Linux · Win', footer: 'PromptQuorum Guide' },
  de: { hl: ['Ihr Coding-Agent steuert Chrome', 'Kein eigenes KI-Modell', 'Freigaben pro Website, lokales Log'], price: 'Preis', priceV: 'Kostenlos', lic: 'Lizenz', licV: 'MIT', plat: 'Plattformen', platV: 'Mac · Linux · Win', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Votre agent de code pilote Chrome', 'Aucun modèle d’IA intégré', 'Autorisations par site, journal local'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', licV: 'MIT', plat: 'Plateformes', platV: 'Mac · Linux · Win', footer: 'Guide PromptQuorum' },
  es: { hl: ['Tu agente de código controla Chrome', 'Sin modelo de IA propio', 'Aprobaciones por sitio, registro local'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', licV: 'MIT', plat: 'Plataformas', platV: 'Mac · Linux · Win', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['エージェントがChromeを操作', 'AIモデルは内蔵しない', 'サイト単位の承認'], price: '価格', priceV: '無料', lic: 'ライセンス', licV: 'MIT', plat: '対応プラットフォーム', platV: 'Mac · Linux · Win', footer: 'PromptQuorumガイド' },
  zh: { hl: ['让编程智能体操控 Chrome', '不内置 AI 模型', '按网站授权，本地日志'], price: '价格', priceV: '免费', lic: '许可证', licV: 'MIT', plat: '支持平台', platV: 'Mac · Linux · Win', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Seu agente de código controla o Chrome', 'Sem modelo de IA próprio', 'Aprovação por site, log local'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', licV: 'MIT', plat: 'Plataformas', platV: 'Mac · Linux · Win', footer: 'Guia PromptQuorum' },
  ar: { hl: ['وكيل البرمجة يتحكم في Chrome', 'بلا نموذج ذكاء اصطناعي مدمج', 'موافقة لكل موقع وسجل محلي'], price: 'السعر', priceV: 'مجاني', lic: 'الترخيص', licV: 'MIT', plat: 'المنصات', platV: 'Mac · Linux · Win', footer: 'دليل PromptQuorum' },
  ko: { hl: ['코딩 에이전트가 Chrome 제어', 'AI 모델은 내장하지 않음', '사이트별 승인, 로컬 로그'], price: '가격', priceV: '무료', lic: '라이선스', licV: 'MIT', plat: '플랫폼', platV: 'Mac · Linux · Win', footer: 'PromptQuorum 가이드' },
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
