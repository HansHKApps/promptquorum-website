#!/usr/bin/env node
// Hero generator for lexora-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (license, platforms) taken from src/lib/power-local-llm/apps/lexora.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3909'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'lexora-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ starsFor: () => () => 'N' }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const TITLE_BREAK = { ja: 'Lexoraとは？オープンソースの\nデスクトップAIエージェントをレビュー', zh: 'Lexora 点评：\n开源桌面 AI 智能体', ko: 'Lexora 리뷰:\n오픈소스 데스크톱 AI 에이전트' }
const TITLE_OVERRIDE = { ar: (t) => t.replace(': ', ' \u2014 ') }

const FACT = { en: ['License', 'Platforms', 'PromptQuorum Guide'], de: ['Lizenz', 'Plattformen', 'PromptQuorum-Leitfaden'], fr: ['Licence', 'Plateformes', 'Guide PromptQuorum'], es: ['Licencia', 'Plataformas', 'Guía de PromptQuorum'], ja: ['ライセンス', '対応OS', 'PromptQuorumガイド'], zh: ['许可证', '支持平台', 'PromptQuorum 指南'], pt: ['Licença', 'Plataformas', 'Guia PromptQuorum'], ar: ['الترخيص', 'المنصات', 'دليل PromptQuorum'], ko: ['라이선스', '플랫폼', 'PromptQuorum 가이드'] }
const HL = {
  en: ['Source code under AGPL-3.0', 'Android app as remote client', 'Your own model or a local one'],
  de: ['Quellcode unter AGPL-3.0', 'Android-App als Fernsteuerung', 'Eigenes oder lokales Modell'],
  fr: ['Code source sous AGPL-3.0', 'Appli Android à distance', 'Votre modèle ou un modèle local'],
  es: ['Código fuente bajo AGPL-3.0', 'App Android como mando a distancia', 'Tu modelo o uno local'],
  ja: ['AGPL-3.0のソースコード', 'Androidはリモート操作用', '自分のモデルかローカル'],
  zh: ['源代码采用 AGPL-3.0', 'Android 远程客户端', '自选模型或本地模型'],
  pt: ['Código-fonte sob AGPL-3.0', 'App Android como controle remoto', 'Seu modelo ou um local'],
  ar: ['الشفرة بترخيص AGPL-3.0', 'تطبيق أندرويد للتحكم عن بعد', 'نماذجك أر نماذج محلية'.replace('أر', 'أو')],
  ko: ['AGPL-3.0 소스 코드', 'Android 원격 클라이언트', '자체 모델 또는 로컬 모델'],
}
const L = {}
for (const k of Object.keys(HL)) L[k] = { hl: HL[k], lic: FACT[k][0], licV: 'AGPL-3.0', plat: FACT[k][1], platV: 'Windows · macOS · Linux', footer: FACT[k][2] }

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: process.env['TITLE_' + lang.toUpperCase()] || TITLE_BREAK[lang] || (TITLE_OVERRIDE[lang] || ((t) => t))(stripMd(article[lang].title)),
    highlights: t.hl,
    facts: [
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
