#!/usr/bin/env node
// Hero generator for kuku-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/kuku.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3611'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'kuku-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Markdown notes app for Mac', 'AI chat uses Google Gemini', 'Meeting Notes on-device, per the maker'], price: 'Price', priceV: 'Free + Pro', lic: 'License', licV: 'MIT', plat: 'Platforms', platV: 'macOS', footer: 'PromptQuorum Guide' },
  de: { hl: ['Markdown-Notizen für den Mac', 'KI-Chat nutzt Google Gemini', 'Besprechungen lokal, laut Entwickler'], price: 'Preis', priceV: 'Gratis + Pro', lic: 'Lizenz', licV: 'MIT', plat: 'Plattformen', platV: 'macOS', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Notes Markdown pour Mac', 'Chat IA via Google Gemini', 'Réunions sur l’appareil, selon l’éditeur'], price: 'Prix', priceV: 'Gratuit + Pro', lic: 'Licence', licV: 'MIT', plat: 'Plateformes', platV: 'macOS', footer: 'Guide PromptQuorum' },
  es: { hl: ['Notas Markdown para Mac', 'Chat de IA con Google Gemini', 'Reuniones locales, según el desarrollador'], price: 'Precio', priceV: 'Gratis + Pro', lic: 'Licencia', licV: 'MIT', plat: 'Plataformas', platV: 'macOS', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['Mac向けMarkdownノート', 'AIチャットはGemini', '会議ノートは端末内（開発元）'], price: '価格', priceV: '無料＋Pro', lic: 'ライセンス', licV: 'MIT', plat: '対応プラットフォーム', platV: 'macOS', footer: 'PromptQuorumガイド' },
  zh: { hl: ['Mac Markdown 笔记', 'AI 聊天用 Gemini', '会议笔记在设备上转录'], price: '价格', priceV: '免费 + Pro', lic: '许可证', licV: 'MIT', plat: '支持平台', platV: 'macOS', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Notas Markdown para Mac', 'Chat de IA com Google Gemini', 'Reuniões no aparelho, segundo o desenvolvedor'], price: 'Preço', priceV: 'Grátis + Pro', lic: 'Licença', licV: 'MIT', plat: 'Plataformas', platV: 'macOS', footer: 'Guia PromptQuorum' },
  ar: { hl: ['ملاحظات Markdown لنظام Mac', 'محادثة الذكاء الاصطناعي عبر Gemini', 'ملاحظات الاجتماعات على الجهاز'], price: 'السعر', priceV: 'مجاني + Pro', lic: 'الرخصة', licV: 'MIT', plat: 'المنصات', platV: 'macOS', footer: 'دليل PromptQuorum' },
  ko: { hl: ['Mac용 Markdown 노트', 'AI 채팅은 Gemini 사용', '회의 노트는 기기 내 처리'], price: '가격', priceV: '무료 + Pro', lic: '라이선스', licV: 'MIT', plat: '플랫폼', platV: 'macOS', footer: 'PromptQuorum 가이드' },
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
