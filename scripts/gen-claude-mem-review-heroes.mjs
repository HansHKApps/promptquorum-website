#!/usr/bin/env node
// Hero generator for claude-mem-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/claude-mem.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'claude-mem-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Memory for coding agents', 'Claude writes it by default', 'Ollama is a setting away'], price: 'Price', priceV: 'Free core', lic: 'License', plat: 'Platforms', footer: 'PromptQuorum Guide' },
  de: { hl: ['Gedächtnis für Coding-Agenten', 'Standard: Claude schreibt mit', 'Ollama per Einstellung'], price: 'Preis', priceV: 'Kern gratis', lic: 'Lizenz', plat: 'Plattformen', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Mémoire pour agents de code', 'Par défaut, Claude rédige', 'Ollama via un réglage'], price: 'Prix', priceV: 'Base gratuite', lic: 'Licence', plat: 'Plateformes', footer: 'Guide PromptQuorum' },
  es: { hl: ['Memoria para agentes de código', 'Por defecto escribe Claude', 'Ollama con un ajuste'], price: 'Precio', priceV: 'Base gratis', lic: 'Licencia', plat: 'Plataformas', footer: 'Guía de PromptQuorum' },
  pt: { hl: ['Memória para agentes de código', 'Por padrão, o Claude escreve', 'Ollama com um ajuste'], price: 'Preço', priceV: 'Base grátis', lic: 'Licença', plat: 'Plataformas', footer: 'Guia PromptQuorum' },
  ja: { hl: ['コーディング代理の記憶', '標準ではClaudeが記録', 'Ollamaにも切替可'], price: '価格', priceV: '本体無料', lic: 'ライセンス', plat: '対応OS', footer: 'PromptQuorumガイド' },
  zh: { hl: ['编程代理的记忆', '默认由 Claude 撰写', '可改用 Ollama'], price: '价格', priceV: '核心免费', lic: '许可证', plat: '支持平台', footer: 'PromptQuorum 指南' },
  ar: { hl: ['ذاكرة لوكلاء البرمجة', 'Claude يكتبها افتراضيًا', 'يمكن التحويل إلى Ollama'], price: 'السعر', priceV: 'الأساس مجاني', lic: 'الرخصة', plat: 'المنصات', footer: 'دليل PromptQuorum' },
  ko: { hl: ['코딩 에이전트용 기억', '기본 작성자는 Claude', 'Ollama로 전환 가능'], price: '가격', priceV: '본체 무료', lic: '라이선스', plat: '플랫폼', footer: 'PromptQuorum 가이드' },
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
      { label: t.lic, value: 'Apache-2.0' },
      { label: t.plat, value: 'Mac, Windows, Linux' },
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
