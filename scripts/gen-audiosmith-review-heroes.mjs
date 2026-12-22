#!/usr/bin/env node
// Hero generator for audiosmith-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/audiosmith.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3486  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3486'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "AudioSmith Review: Local Voice Studio for Mac", "highlights": ["Open-source voice studio", "Speech, cloning, dubbing", "Apple silicon Macs only"], "facts": [{"label": "Platform", "value": "Mac", "tone": "slate"}, {"label": "Price", "value": "Free", "tone": "emerald"}, {"label": "License", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "0.5.4", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "AudioSmith Review: Lokales Sprachstudio für Mac", "highlights": ["Quelloffenes Sprachstudio", "Sprache, Klonen, Synchronisation", "Nur Macs mit Apple Silicon"], "facts": [{"label": "Plattform", "value": "Mac", "tone": "slate"}, {"label": "Preis", "value": "Gratis", "tone": "emerald"}, {"label": "Lizenz", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "0.5.4", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Avis AudioSmith : studio vocal local pour Mac", "highlights": ["Studio vocal open source", "Voix, clonage, doublage", "Mac Apple silicon seulement"], "facts": [{"label": "Plateforme", "value": "Mac", "tone": "slate"}, {"label": "Prix", "value": "Gratuit", "tone": "emerald"}, {"label": "Licence", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "0.5.4", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de AudioSmith: estudio de voz local para Mac", "highlights": ["Estudio de voz abierto", "Voz, clonación, doblaje", "Solo Mac con Apple silicon"], "facts": [{"label": "Plataforma", "value": "Mac", "tone": "slate"}, {"label": "Precio", "value": "Gratis", "tone": "emerald"}, {"label": "Licencia", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Versión", "value": "0.5.4", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do AudioSmith: estúdio de voz local para Mac", "highlights": ["Estúdio de voz aberto", "Voz, clonagem, dublagem", "Só Macs com Apple silicon"], "facts": [{"label": "Plataforma", "value": "Mac", "tone": "slate"}, {"label": "Preço", "value": "Grátis", "tone": "emerald"}, {"label": "Licença", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Versão", "value": "0.5.4", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "AudioSmith音声レビュー", "highlights": ["オープンソースの音声スタジオ", "音声合成・クローン・吹き替え", "Apple silicon専用"], "facts": [{"label": "対応", "value": "Mac", "tone": "slate"}, {"label": "価格", "value": "無料", "tone": "emerald"}, {"label": "ライセンス", "value": "AGPL-3.0", "tone": "slate"}, {"label": "バージョン", "value": "0.5.4", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "AudioSmith评测：语音工具", "highlights": ["开源语音工作室", "语音合成、克隆、配音", "仅限Apple silicon"], "facts": [{"label": "平台", "value": "Mac", "tone": "slate"}, {"label": "价格", "value": "免费", "tone": "emerald"}, {"label": "许可证", "value": "AGPL-3.0", "tone": "slate"}, {"label": "版本", "value": "0.5.4", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ar: {"title": "مراجعة AudioSmith: استوديو صوتي محلي لنظام Mac", "highlights": ["استوديو صوتي مفتوح المصدر", "كلام واستنساخ ودبلجة", "لأجهزة Apple silicon فقط"], "facts": [{"label": "المنصة", "value": "Mac", "tone": "slate"}, {"label": "السعر", "value": "مجاني", "tone": "emerald"}, {"label": "الترخيص", "value": "AGPL-3.0", "tone": "slate"}, {"label": "الإصدار", "value": "0.5.4", "tone": "amber"}], "footer": "دليل PromptQuorum"},
  ko: {"title": "AudioSmith 리뷰: 음성 스튜디오", "highlights": ["오픈소스 음성 스튜디오", "합성·복제·더빙", "Apple silicon 전용"], "facts": [{"label": "플랫폼", "value": "Mac", "tone": "slate"}, {"label": "가격", "value": "무료", "tone": "emerald"}, {"label": "라이선스", "value": "AGPL-3.0", "tone": "slate"}, {"label": "버전", "value": "0.5.4", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `audiosmith-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `audiosmith-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
