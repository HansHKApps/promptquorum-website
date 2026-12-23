#!/usr/bin/env node
// One-off hero image generator for the Firecrawl review article (all 9 locales).
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3939'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'firecrawl-review'

const SPECS = {
  en: {
    title: 'Firecrawl Review: Web Data API for LLMs',
    highlights: ['AGPL-3.0 open-source code', 'Free tier: 1,000 credits', 'Hosted, Docker or local binary'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'Free tier' }, { value: 'Docker' }],
    footer: 'PromptQuorum Review',
  },
  de: {
    title: 'Firecrawl Rezension: Web-Daten-API für LLMs',
    highlights: ['Quellcode unter AGPL-3.0', 'Gratis-Plan: 1.000 Credits', 'Gehostet, Docker oder lokal'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'Gratis-Plan' }, { value: 'Docker' }],
    footer: 'PromptQuorum Rezension',
  },
  fr: {
    title: 'Avis sur Firecrawl : API de données web pour LLM',
    highlights: ['Code AGPL-3.0', 'Offre gratuite : 1 000 crédits', 'Hébergé, Docker ou local'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'Offre gratuite' }, { value: 'Docker' }],
    footer: 'Avis PromptQuorum',
  },
  es: {
    title: 'Reseña de Firecrawl: API de datos web para LLM',
    highlights: ['Código AGPL-3.0', 'Plan gratis: 1.000 créditos', 'Alojado, Docker o local'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'Plan gratis' }, { value: 'Docker' }],
    footer: 'Reseña de PromptQuorum',
  },
  pt: {
    title: 'Resenha do Firecrawl: API de dados da web para LLMs',
    highlights: ['Código AGPL-3.0', 'Plano grátis: 1.000 créditos', 'Hospedado, Docker ou local'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'Plano grátis' }, { value: 'Docker' }],
    footer: 'Resenha PromptQuorum',
  },
  ja: {
    title: 'Firecrawlレビュー：LLM向けWebデータAPI',
    highlights: ['AGPL-3.0のコード', '無料枠は月1,000クレジット', 'Dockerでも動かせる'],
    facts: [{ value: 'AGPL-3.0' }, { value: '無料枠あり' }, { value: 'Docker' }],
    footer: 'PromptQuorumレビュー',
  },
  zh: {
    title: 'Firecrawl点评：面向LLM的网页数据API',
    highlights: ['AGPL-3.0开源代码', '免费版每月1,000积分', '可用Docker自托管'],
    facts: [{ value: 'AGPL-3.0' }, { value: '有免费版' }, { value: 'Docker' }],
    footer: 'PromptQuorum 点评',
  },
  ar: {
    title: 'مراجعة Firecrawl — بيانات الإنترنت لـ LLM',
    highlights: ['ترخيص AGPL-3.0', 'خطة مجانية 1,000 رصيد', 'استضافة ذاتية عبر Docker'],
    facts: [{ value: 'AGPL-3.0' }, { value: 'مجاني' }, { value: 'Docker' }],
    footer: 'مراجعة PromptQuorum',
  },
  ko: {
    title: 'Firecrawl 리뷰: LLM용 웹 데이터 API',
    highlights: ['AGPL-3.0 코드', '무료 월 1,000 크레딧', 'Docker 셀프호스팅'],
    facts: [{ value: 'AGPL-3.0' }, { value: '무료 플랜' }, { value: 'Docker' }],
    footer: 'PromptQuorum 리뷰',
  },
}

async function generateOne(lang, spec) {
  const webpPath = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.webp`)
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lang,
      title: spec.title,
      highlights: spec.highlights,
      facts: spec.facts,
      footer: spec.footer,
    }),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`HTTP ${res.status}: ${text}`)
  }
  const buf = Buffer.from(await res.arrayBuffer())
  const pngPath = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
  fs.writeFileSync(pngPath, buf)
  await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
  fs.unlinkSync(pngPath)
  console.log(`  OK ${SLUG}-hero-${lang}.webp (${fs.statSync(webpPath).size} bytes)`)
}

async function main() {
  const failures = []
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.HERO_LANGS && !process.env.HERO_LANGS.split(',').includes(lang)) continue
    try {
      await generateOne(lang, spec)
    } catch (err) {
      console.error(`  FAIL ${lang}: ${err.message}`)
      failures.push({ lang, error: err.message })
    }
  }
  if (failures.length) {
    console.log('Failures:', failures)
    process.exitCode = 1
  } else {
    console.log('All 9 hero images generated.')
  }
}

main()
