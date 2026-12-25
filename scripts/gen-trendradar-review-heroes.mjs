#!/usr/bin/env node
// Hero generator for trendradar-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/trendradar.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'trendradar-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Trend and news digest', 'Cloud DeepSeek by default', 'Ollama is a setting away'], price: 'Price', priceV: 'Free', lic: 'License', plat: 'Platforms', footer: 'PromptQuorum Guide' },
  de: { hl: ['News-Überblick im Eigenbetrieb', 'Standard: DeepSeek-Cloud', 'Ollama per Einstellung'], price: 'Preis', priceV: 'Kostenlos', lic: 'Lizenz', plat: 'Plattformen', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Veille auto-hébergée', 'Par défaut : DeepSeek cloud', 'Ollama via un réglage'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', plat: 'Plateformes', footer: 'Guide PromptQuorum' },
  es: { hl: ['Resumen de noticias propio', 'Por defecto: DeepSeek en la nube', 'Ollama con un ajuste'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', plat: 'Plataformas', footer: 'Guía de PromptQuorum' },
  pt: { hl: ['Resumo de notícias próprio', 'Padrão: DeepSeek na nuvem', 'Ollama com um ajuste'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', plat: 'Plataformas', footer: 'Guia PromptQuorum' },
  ja: { hl: ['自前のニュース要約', '標準はクラウドのDeepSeek', 'Ollamaにも切替可'], price: '価格', priceV: '無料', lic: 'ライセンス', plat: '対応OS', footer: 'PromptQuorumガイド' },
  zh: { hl: ['自建热点摘要', '默认使用云端 DeepSeek', '可改用 Ollama'], price: '价格', priceV: '免费', lic: '许可证', plat: '支持平台', footer: 'PromptQuorum 指南' },
  ar: { hl: ['ملخص أخبار على خادمك', 'الافتراضي: DeepSeek السحابي', 'يمكن التحويل إلى Ollama'], price: 'السعر', priceV: 'مجاني', lic: 'الرخصة', plat: 'المنصات', footer: 'دليل PromptQuorum' },
  ko: { hl: ['직접 운영하는 뉴스 요약', '기본값은 클라우드 DeepSeek', 'Ollama로 전환 가능'], price: '가격', priceV: '무료', lic: '라이선스', plat: '플랫폼', footer: 'PromptQuorum 가이드' },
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
      { label: t.lic, value: 'GPL-3.0' },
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
