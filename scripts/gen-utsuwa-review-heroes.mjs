#!/usr/bin/env node
// Hero generator for utsuwa-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts strip
// (platforms, license, version) from src/lib/power-local-llm/apps/utsuwa.ts. No price claim on the poster.
// Needs the dev server: npx next dev --webpack --port <port>  (HERO_BASE overrides the base URL)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3400'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'utsuwa-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

// hl = 3 highlights, labels = [Platforms, License, Version], values = [platforms, license]
const L = {
  en: { hl: ['3D VRM avatar with voice and memory', 'Open source, AGPL-3.0', 'Bring your own model provider'], labels: ['Platforms', 'License', 'Version'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'PromptQuorum Guide' },
  de: { hl: ['3D-VRM-Avatar mit Stimme und Gedächtnis', 'Quelloffen, AGPL-3.0', 'Eigenen Modellanbieter anbinden'], labels: ['Plattformen', 'Lizenz', 'Version'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Avatar VRM 3D, voix et mémoire', 'Open source, AGPL-3.0', 'Branchez votre fournisseur de modèle'], labels: ['Plateformes', 'Licence', 'Version'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'Guide PromptQuorum' },
  es: { hl: ['Avatar VRM 3D con voz y memoria', 'Código abierto, AGPL-3.0', 'Conecta tu proveedor de modelo'], labels: ['Plataformas', 'Licencia', 'Versión'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'Guía de PromptQuorum' },
  pt: { hl: ['Avatar VRM 3D com voz e memória', 'Código aberto, AGPL-3.0', 'Conecte seu provedor de modelo'], labels: ['Plataformas', 'Licença', 'Versão'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'Guia PromptQuorum' },
  ja: { hl: ['3D VRMアバターと音声', 'オープンソース', '好きなモデルを接続'], labels: ['対応環境', 'ライセンス', 'バージョン'], values: ['Web/Win/Mac/Linux', 'AGPL-3.0'], footer: 'PromptQuorumガイド' },
  zh: { hl: ['3D VRM 形象与语音', '开源，AGPL-3.0', '自选模型服务商'], labels: ['平台', '许可证', '版本'], values: ['Web/Win/Mac/Linux', 'AGPL-3.0'], footer: 'PromptQuorum 指南' },
  ar: { hl: ['صورة VRM ثلاثية الأبعاد مع صوت وذاكرة', 'مفتوح المصدر AGPL-3.0', 'اربط مزوّد النموذج الذي تريده'], labels: ['المنصات', 'الترخيص', 'الإصدار'], values: ['Web وWin وMac وLinux', 'AGPL-3.0'], footer: 'دليل PromptQuorum' },
  ko: { hl: ['3D VRM 아바타와 음성', '오픈소스, AGPL-3.0', '원하는 모델 연결'], labels: ['플랫폼', '라이선스', '버전'], values: ['Web, Win, Mac, Linux', 'AGPL-3.0'], footer: 'PromptQuorum 가이드' },
}
const TONES = ['slate', 'emerald', 'amber']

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
      { label: t.labels[0], value: t.values[0], tone: TONES[0] },
      { label: t.labels[1], value: t.values[1], tone: TONES[1] },
      { label: t.labels[2], value: '0.24.0', tone: TONES[2] },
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
