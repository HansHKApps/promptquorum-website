#!/usr/bin/env node
// One-off hero image generator for the Alpaca review article (all 9 locales).
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3789'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'alpaca-review'

const SPECS = {
  en: {
    title: 'Alpaca Review: GNOME Chat Client for Ollama',
    highlights: ['Free & open source', 'GPL-3.0, Flatpak on Flathub', 'Works with Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'Free' }, { value: 'Flatpak' }],
    footer: 'PromptQuorum Review',
  },
  de: {
    title: 'Alpaca Review: GNOME-Chat-Client für Ollama',
    highlights: ['Kostenlos & quelloffen', 'GPL-3.0, Flatpak auf Flathub', 'Arbeitet mit Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'Kostenlos' }, { value: 'Flatpak' }],
    footer: 'PromptQuorum Review',
  },
  fr: {
    title: 'Alpaca : client de chat GNOME pour Ollama',
    highlights: ['Gratuit et open source', 'GPL-3.0, Flatpak sur Flathub', 'Fonctionne avec Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'Gratuit' }, { value: 'Flatpak' }],
    footer: 'Avis PromptQuorum',
  },
  es: {
    title: 'Alpaca: cliente de chat GNOME para Ollama',
    highlights: ['Gratis y de código abierto', 'GPL-3.0, Flatpak en Flathub', 'Funciona con Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'Gratis' }, { value: 'Flatpak' }],
    footer: 'Reseña de PromptQuorum',
  },
  pt: {
    title: 'Alpaca: cliente de chat GNOME para o Ollama',
    highlights: ['Gratuito e código aberto', 'GPL-3.0, Flatpak no Flathub', 'Funciona com Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'Gratuito' }, { value: 'Flatpak' }],
    footer: 'Análise PromptQuorum',
  },
  ja: {
    title: 'Alpacaレビュー：Ollama向けGNOMEチャットアプリ',
    highlights: ['無料・オープンソース', 'GPL-3.0、Flatpak配布', 'Ollamaで使える'],
    facts: [{ value: 'GPL-3.0' }, { value: '無料' }, { value: 'Flatpak' }],
    footer: 'PromptQuorumレビュー',
  },
  zh: {
    title: 'Alpaca 评测：Ollama 聊天客户端',
    highlights: ['免费开源', 'GPL-3.0，Flatpak', '搭配 Ollama 使用'],
    facts: [{ value: 'GPL-3.0' }, { value: '免费' }, { value: 'Flatpak' }],
    footer: 'PromptQuorum 评测',
  },
  ar: {
    title: 'مراجعة Alpaca: عميل محادثة لـ Ollama',
    highlights: ['مجاني ومفتوح المصدر', 'ترخيص GPL-3.0', 'يعمل مع Ollama'],
    facts: [{ value: 'GPL-3.0' }, { value: 'مجاني' }],
    footer: 'مراجعة PromptQuorum',
  },
  ko: {
    title: 'Alpaca 리뷰: Ollama 채팅 앱',
    highlights: ['무료 오픈소스', 'GPL-3.0, Flatpak', 'Ollama와 함께 사용'],
    facts: [{ value: 'GPL-3.0' }, { value: '무료' }, { value: 'Flatpak' }],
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
