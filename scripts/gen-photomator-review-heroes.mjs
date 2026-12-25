#!/usr/bin/env node
// Hero generator for photomator-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/photomator.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'photomator-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['ML tools built on Core ML','Mac, iPhone, iPad, Vision Pro','One licence for all devices'], price: 'Price', priceV: 'Subscription or lifetime', lic: 'License', licV: 'Closed source', plat: 'Platform', platV: 'Apple devices', footer: 'PromptQuorum Guide' },
  de: { hl: ['ML-Werkzeuge auf Core-ML-Basis','Mac, iPhone, iPad, Vision Pro','Eine Lizenz für alle Geräte'], price: 'Preis', priceV: 'Abo oder Lifetime', lic: 'Lizenz', licV: 'Nicht quelloffen', plat: 'Plattform', platV: 'Apple-Geräte', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Outils ML basés sur Core ML','Mac, iPhone, iPad, Vision Pro','Une licence pour tout appareil'], price: 'Prix', priceV: 'Abonnement ou à vie', lic: 'Licence', licV: 'Code fermé', plat: 'Plateforme', platV: 'Appareils Apple', footer: 'Guide PromptQuorum' },
  es: { hl: ['Herramientas ML con Core ML','Mac, iPhone, iPad, Vision Pro','Una licencia para todo'], price: 'Precio', priceV: 'Suscripción o de por vida', lic: 'Licencia', licV: 'Código cerrado', plat: 'Plataforma', platV: 'Dispositivos Apple', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['MLツールはCore ML基盤','Mac・iPhone・iPad対応','1ライセンスで全デバイス'], price: '価格', priceV: '月額・年額・買い切り', lic: 'ライセンス', licV: 'クローズド', plat: '対応OS', platV: 'Apple製品', footer: 'PromptQuorumガイド' },
  zh: { hl: ['机器学习工具基于 Core ML','支持 Mac、iPhone、iPad','一个许可证用于所有设备'], price: '价格', priceV: '订阅或终身许可', lic: '许可证', licV: '闭源', plat: '平台', platV: 'Apple 设备', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Ferramentas de ML com Core ML','Mac, iPhone, iPad, Vision Pro','Uma licença para tudo'], price: 'Preço', priceV: 'Assinatura ou vitalícia', lic: 'Licença', licV: 'Código fechado', plat: 'Plataforma', platV: 'Dispositivos Apple', footer: 'Guia PromptQuorum' },
  ar: { hl: ['أدوات تعلم آلي على Core ML','Mac وiPhone وiPad','ترخيص واحد لكل الأجهزة'], price: 'السعر', priceV: 'اشتراك أو ترخيص دائم', lic: 'الرخصة', licV: 'مغلق المصدر', plat: 'المنصة', platV: 'أجهزة Apple', footer: 'دليل PromptQuorum' },
  ko: { hl: ['ML 도구는 Core ML 기반','Mac·iPhone·iPad 지원','라이선스 하나로 모든 기기'], price: '가격', priceV: '구독 또는 평생', lic: '라이선스', licV: '비공개 소스', plat: '플랫폼', platV: 'Apple 기기', footer: 'PromptQuorum 가이드' },
}

// CJK titles wrap mid-word at poster width, so zh/ja/ko use a one-line short title (the highlights carry the message).
const TITLE_OVERRIDE = { zh: 'Photomator 评测', ja: 'Photomatorレビュー', ko: 'Photomator 리뷰' }

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: TITLE_OVERRIDE[lang] || stripMd(article[lang].title),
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
