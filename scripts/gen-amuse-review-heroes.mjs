#!/usr/bin/env node
// Hero generator for amuse-review (all 9 locales). Same poster style as chocky-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/amuse.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Amuse Review: Free Local AI Studio for Images, Video and Music on Windows', ['Free, Apache 2.0 source, no account', 'NVIDIA, AMD, Intel GPUs, Ryzen AI NPU', 'Windows 10/11, 8 GB VRAM and up'], ['Platform', 'Price', 'License', 'Version'], ['Windows', 'Free', 'Apache 2.0'], 'PromptQuorum Guide'],
  de: ['Amuse Rezension: Kostenloses lokales KI-Studio für Bilder, Video und Musik unter Windows', ['Gratis, Quellcode Apache 2.0, ohne Konto', 'NVIDIA-, AMD-, Intel-GPU, Ryzen-AI-NPU', 'Windows 10/11, ab 8 GB VRAM'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows', 'Gratis', 'Apache 2.0'], 'PromptQuorum-Leitfaden'],
  fr: ['Test d’Amuse : studio d’IA local gratuit pour images, vidéo et musique sous Windows', ['Gratuit, code Apache 2.0, sans compte', 'GPU NVIDIA, AMD, Intel, NPU Ryzen AI', 'Windows 10/11, dès 8 Go de VRAM'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows', 'Gratuit', 'Apache 2.0'], 'Guide PromptQuorum'],
  es: ['Reseña de Amuse: estudio de IA local y gratuito para imágenes, vídeo y música en Windows', ['Gratis, código Apache 2.0, sin cuenta', 'GPU NVIDIA, AMD, Intel y NPU Ryzen AI', 'Windows 10/11, desde 8 GB de VRAM'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows', 'Gratis', 'Apache 2.0'], 'Guía de PromptQuorum'],
  pt: ['Análise do Amuse: estúdio de IA local e gratuito para imagens, vídeo e música no Windows', ['Grátis, código Apache 2.0, sem conta', 'GPU NVIDIA, AMD, Intel e NPU Ryzen AI', 'Windows 10/11, a partir de 8 GB de VRAM'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows', 'Grátis', 'Apache 2.0'], 'Guia PromptQuorum'],
  ja: ['Amuseレビュー：Windowsで画像・動画・音楽を作れる無料のローカルAIスタジオ', ['無料・Apache 2.0ソース', 'NVIDIA・AMD・Intel対応', 'Windows 10/11専用'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Windows', '無料', 'Apache 2.0'], 'PromptQuorumガイド'],
  zh: ['Amuse 评测：Windows 上免费的本地 AI 图像、视频和音乐工作室', ['免费，Apache 2.0 源码', '支持 NVIDIA、AMD、Intel', '仅限 Windows 10/11'], ['平台', '价格', '许可证', '版本'], ['Windows', '免费', 'Apache 2.0'], 'PromptQuorum 指南'],
  ar: ['مراجعة Amuse: استوديو مجاني للذكاء الاصطناعي المحلي للصور والفيديو والموسيقى على ويندوز', ['مجاني وبرخصة Apache 2.0 دون حساب', 'يدعم NVIDIA و AMD و Intel', 'ويندوز 10/11 وذاكرة فيديو من 8 GB'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['ويندوز', 'مجاني', 'Apache 2.0'], 'دليل PromptQuorum'],
  ko: ['Amuse 리뷰: Windows에서 이미지·영상·음악을 만드는 무료 로컬 AI 스튜디오', ['무료, Apache 2.0 소스', 'NVIDIA·AMD·Intel 지원', 'Windows 10/11 전용'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows', '무료', 'Apache 2.0'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '4.4.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `amuse-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `amuse-review-hero-${lang}.png`)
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
