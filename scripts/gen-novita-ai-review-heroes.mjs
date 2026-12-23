#!/usr/bin/env node
// Hero generator for /power-local-llm/novita-ai-review: public/images/novita-ai-review-overview-hero-{lang}.webp
// Sparse poster: localized title + 3 neutral highlights (no claims, prices or ratings).
// Usage: HERO_BASE=http://localhost:3920 node scripts/gen-novita-ai-review-heroes.mjs [lang]
import fs from 'node:fs'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3920'
const OUT = process.env.HERO_OUT || 'public/images'
const L = ['en', 'de', 'fr', 'es', 'ja', 'zh', 'ko', 'pt', 'ar']
const mk = (arr) => Object.fromEntries(L.map((l, i) => [l, arr[i]]))
const slug = 'novita-ai-review'

// order: en de fr es ja zh ko pt ar
const title = mk(['Novita AI Review', 'Novita AI Rezension', 'Avis sur Novita AI', 'Reseña de Novita AI', 'Novita AIレビュー', 'Novita AI 点评', 'Novita AI 리뷰', 'Resenha da Novita AI', 'مراجعة Novita AI'])
const hl = [
  mk(['Model APIs', 'Modell-APIs', 'API de modèles', 'APIs de modelos', 'モデルAPI', '模型 API', '모델 API', 'APIs de modelos', 'API للنماذج']),
  mk(['Endpoints and sandboxes', 'Endpoints und Sandboxes', 'Endpoints et sandboxes', 'Endpoints y sandboxes', 'エンドポイントとサンドボックス', '端点与沙盒', '엔드포인트와 샌드박스', 'Endpoints e sandboxes', 'Endpoints / Sandbox']),
  mk(['Documentation-based review', 'Auf Basis der Doku', 'Basé sur la documentation', 'Basado en la documentación', 'ドキュメントに基づく', '基于官方文档', '문서 기반 리뷰', 'Baseado na documentação', 'قائم على المستندات']),
]

const only = process.argv[2]
for (const lang of L) {
  if (only && only !== lang) continue
  const body = { lang, title: title[lang], highlights: hl.map((h) => h[lang]) }
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!res.ok) throw new Error(`${slug}/${lang}: HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const out = `${OUT}/${slug}-overview-hero-${lang}.webp`
  await sharp(buf).webp({ lossless: true, effort: 6 }).toFile(out)
  console.log(`  ${out} (${fs.statSync(out).size} bytes)`)
}
console.log('done')
