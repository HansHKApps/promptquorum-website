#!/usr/bin/env node
// Hero generator for tecadrisebot-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/tecadrisebot.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3728'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'tecadrisebot-review'
const TITLES = {
  "en": "TecAdRiseBot Review: Free Windows Agent Desktop, Cursor or BYOK",
  "de": "TecAdRiseBot-Rezension: Kostenloser Windows-Agenten-Desktop mit Cursor oder eigenem Schlüssel",
  "fr": "Avis sur TecAdRiseBot : bureau d'agents gratuit pour Windows avec Cursor ou votre propre clé",
  "es": "Reseña de TecAdRiseBot: escritorio gratuito de agentes para Windows con Cursor o tu propia clave",
  "ja": "TecAdRiseBotレビュー：CursorかBYOKで使う無料Windowsエージェント",
  "zh": "TecAdRiseBot 评测：搭配 Cursor 或自带密钥的免费 Windows 智能体桌面应用",
  "pt": "Análise do TecAdRiseBot: desktop gratuito de agentes para Windows com Cursor ou sua própria chave",
  "ar": "مراجعة TecAdRiseBot: سطح مكتب مجاني لوكلاء Windows مع Cursor أو مفتاحك الخاص",
  "ko": "TecAdRiseBot 리뷰: 무료 Windows 앱, Cursor 또는 자체 키"
}
// Titles mirror the title field of each locale block in src/lib/power-local-llm/articles/tecadrisebot-review.ts.
const stripMd = (s) => s

const L = {
  en: { hl: ['Named agents with memory', 'Cursor SDK or your own key', 'Free, MIT, Windows only'], price: 'Price', priceV: 'Free', lic: 'License', licV: 'MIT', plat: 'Platforms', platV: 'Windows 10/11', footer: 'PromptQuorum Guide' },
  de: { hl: ['Benannte Agenten mit Gedächtnis', 'Cursor SDK oder eigener Schlüssel', 'Gratis, MIT, nur Windows'], price: 'Preis', priceV: 'Kostenlos', lic: 'Lizenz', licV: 'MIT', plat: 'Plattformen', platV: 'Windows 10/11', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Agents nommés avec mémoire', 'SDK Cursor ou votre clé', 'Gratuit, MIT, Windows seul'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', licV: 'MIT', plat: 'Plateformes', platV: 'Windows 10/11', footer: 'Guide PromptQuorum' },
  es: { hl: ['Agentes con nombre y memoria', 'SDK de Cursor o tu clave', 'Gratis, MIT, solo Windows'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', licV: 'MIT', plat: 'Plataformas', platV: 'Windows 10/11', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['メモリ付きの名前付きエージェント', 'Cursor SDKか自分のキー', '無料・MIT・Windowsのみ'], price: '価格', priceV: '無料', lic: 'ライセンス', licV: 'MIT', plat: '対応プラットフォーム', platV: 'Windows 10/11', footer: 'PromptQuorumガイド' },
  zh: { hl: ['带记忆的具名智能体', 'Cursor SDK 或自带密钥', '免费、MIT、仅 Windows'], price: '价格', priceV: '免费', lic: '许可证', licV: 'MIT', plat: '支持平台', platV: 'Windows 10/11', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Agentes nomeados com memória', 'SDK do Cursor ou sua chave', 'Grátis, MIT, só Windows'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', licV: 'MIT', plat: 'Plataformas', platV: 'Windows 10/11', footer: 'Guia PromptQuorum' },
  ar: { hl: ['وكلاء مسمّون بذاكرة', 'Cursor SDK أو مفتاحك الخاص', 'مجاني ومفتوح المصدر لنظام Windows فقط'], price: 'السعر', priceV: 'مجاني', lic: 'الترخيص', licV: 'MIT', plat: 'المنصات', platV: 'Windows 10/11', footer: 'دليل PromptQuorum' },
  ko: { hl: ['메모리가 있는 이름 붙은 에이전트', 'Cursor SDK 또는 자체 키', '무료, MIT, Windows 전용'], price: '가격', priceV: '무료', lic: '라이선스', licV: 'MIT', plat: '플랫폼', platV: 'Windows 10/11', footer: 'PromptQuorum 가이드' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: stripMd(TITLES[lang]),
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
