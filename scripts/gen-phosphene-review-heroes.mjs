#!/usr/bin/env node
// Hero generator for phosphene-review (all 9 locales). Same poster style as diffusionbear-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/phosphene.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3473  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3473'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ["Phosphene Review: Free Local AI Video Generator for Apple Silicon Macs",["Free and open source (MIT)","Video with sound, on your Mac","Apple Silicon, 16 GB or more"],["Platform","Price","License","Version"],["Mac (Apple Silicon)","Free + Pro","MIT"],"PromptQuorum Guide"],
  de: ["Phosphene Rezension: Kostenloser lokaler KI-Videogenerator für Macs mit Apple Silicon",["Kostenlos und Open Source (MIT)","Video mit Ton auf dem Mac","Apple Silicon, ab 16 GB"],["Plattform","Preis","Lizenz","Version"],["Mac (Apple Silicon)","Gratis + Pro","MIT"],"PromptQuorum-Leitfaden"],
  fr: ["Phosphene, notre avis : générateur de vidéo IA local et gratuit pour Mac Apple Silicon",["Gratuit et open source (MIT)","Vidéo avec son, sur votre Mac","Apple Silicon, 16 Go minimum"],["Plateforme","Prix","Licence","Version"],["Mac (Apple Silicon)","Gratuit + Pro","MIT"],"Guide PromptQuorum"],
  ja: ["Phosphene レビュー：Apple Silicon Mac向けの無料ローカルAI動画生成アプリ",["無料のオープンソース（MIT）","音声付き動画をMacで生成","Apple Silicon、16GB以上"],["プラットフォーム","価格","ライセンス","バージョン"],["Mac（Apple Silicon）","無料＋Pro","MIT"],"PromptQuorumガイド"],
  zh: ["Phosphene 评测：面向 Apple Silicon Mac 的免费本地 AI 视频生成器",["免费开源（MIT）","在 Mac 上生成有声视频","Apple Silicon，16 GB 起"],["平台","价格","许可证","版本"],["Mac（Apple Silicon）","免费 + Pro","MIT"],"PromptQuorum 指南"],
  es: ["Reseña de Phosphene: generador de vídeo con IA local y gratuito para Mac con Apple Silicon",["Gratis y de código abierto (MIT)","Vídeo con sonido en tu Mac","Apple Silicon, desde 16 GB"],["Plataforma","Precio","Licencia","Versión"],["Mac (Apple Silicon)","Gratis + Pro","MIT"],"Guía de PromptQuorum"],
  pt: ["Análise do Phosphene: gerador de vídeo com IA local e gratuito para Macs com Apple Silicon",["Grátis e de código aberto (MIT)","Vídeo com som no seu Mac","Apple Silicon, a partir de 16 GB"],["Plataforma","Preço","Licença","Versão"],["Mac (Apple Silicon)","Grátis + Pro","MIT"],"Guia PromptQuorum"],
  ar: ["مراجعة Phosphene: مولّد فيديو بالذكاء الاصطناعي محلي ومجاني لأجهزة Mac بمعالج Apple Silicon",["مجاني ومفتوح المصدر (MIT)","فيديو مع الصوت على جهازك","Apple Silicon وذاكرة 16 GB"],["المنصة","السعر","الترخيص","الإصدار"],["Mac (Apple Silicon)","مجاني + Pro","MIT"],"دليل PromptQuorum"],
  ko: ["Phosphene 리뷰: Apple Silicon Mac용 무료 로컬 AI 영상 생성기",["무료 오픈소스(MIT)","Mac에서 소리 있는 영상 생성","Apple Silicon, 16GB 이상"],["플랫폼","가격","라이선스","버전"],["Mac(Apple Silicon)","무료 + Pro","MIT"],"PromptQuorum 가이드"],
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title,
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: '5.2.5', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `phosphene-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `phosphene-review-hero-${lang}.png`)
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
