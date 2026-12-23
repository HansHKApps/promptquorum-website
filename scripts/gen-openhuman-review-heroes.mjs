#!/usr/bin/env node
// Hero generator for openhuman-review (all 9 locales). Sparse poster: localized article title + 3 hand-written highlights.
// Usage: HERO_BASE=http://localhost:3907 [LANGS=fr,zh,ar] node scripts/gen-openhuman-review-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3907'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'openhuman-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const HL = {
  en: ['Desktop AI agent with built-in memory', 'Local models via Ollama, LM Studio, MLX', 'Early beta, GPL-3.0'],
  de: ['Desktop-KI-Agent mit eingebautem Gedächtnis', 'Lokale Modelle via Ollama, LM Studio, MLX', 'Frühe Beta, GPL-3.0'],
  fr: ['Agent IA de bureau avec mémoire intégrée', 'Modèles locaux via Ollama, LM Studio, MLX', 'Bêta précoce, GPL-3.0'],
  es: ['Agente de IA de escritorio con memoria', 'Modelos locales con Ollama, LM Studio, MLX', 'Beta temprana, GPL-3.0'],
  ja: ['メモリ内蔵のデスクトップAIエージェント', 'Ollama・LM Studio・MLXのローカルモデル', '初期ベータ、GPL-3.0'],
  zh: ['内置记忆的桌面 AI 智能体', '支持 Ollama 本地模型', '早期测试版，GPL-3.0'],
  pt: ['Agente de IA de desktop com memória', 'Modelos locais via Ollama, LM Studio, MLX', 'Beta inicial, GPL-3.0'],
  ar: ['وكيل ذكاء اصطناعي بذاكرة مدمجة', 'نماذج محلية عبر Ollama', 'نسخة تجريبية مبكرة، GPL-3.0'],
  ko: ['메모리 내장 데스크톱 AI 에이전트', 'Ollama, LM Studio, MLX 로컬 모델', '초기 베타, GPL-3.0'],
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(HL)) {
  if (only && !only.includes(lang)) continue
  const spec = { lang, title: stripMd(article[lang].title), highlights: HL[lang] }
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
