#!/usr/bin/env node
// Hero generator for alh-pro-review (all 9 locales). Same poster style as upscayl-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/alh-pro.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['ALH Pro Review: Free Local AI Video Upscaler', ['Free, GPL-3.0 source', 'Video and image upscaling', 'Windows and Android'], ['Platform', 'Price', 'License', 'Version'], ['Windows, Android', 'Free', 'GPL-3.0'], 'PromptQuorum Guide'],
  de: ['ALH Pro Rezension: Gratis-Video-Upscaler für lokale KI', ['Gratis, Quellcode GPL-3.0', 'Video- und Bild-Upscaling', 'Windows und Android'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows, Android', 'Gratis', 'GPL-3.0'], 'PromptQuorum-Leitfaden'],
  fr: ['Test d’ALH Pro : upscaler vidéo gratuit pour IA locale', ['Gratuit, code GPL-3.0', 'Agrandit vidéo et images', 'Windows et Android'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows, Android', 'Gratuit', 'GPL-3.0'], 'Guide PromptQuorum'],
  es: ['Reseña de ALH Pro: escalador de vídeo gratis con IA local', ['Gratis, código GPL-3.0', 'Amplía vídeo e imágenes', 'Windows y Android'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows, Android', 'Gratis', 'GPL-3.0'], 'Guía de PromptQuorum'],
  pt: ['Análise do ALH Pro: upscaler de vídeo grátis com IA local', ['Grátis, código GPL-3.0', 'Amplia vídeo e imagens', 'Windows e Android'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows, Android', 'Grátis', 'GPL-3.0'], 'Guia PromptQuorum'],
  ja: ['ALH Proレビュー：ローカルAI用の無料動画アップスケーラー', ['無料・GPL-3.0ソース', '動画・画像を拡大', 'WindowsとAndroid'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Windows・Android', '無料', 'GPL-3.0'], 'PromptQuorumガイド'],
  zh: ['ALH Pro 评测：本地 AI 免费视频放大工具', ['免费，GPL-3.0 源码', '放大视频和图片', '支持 Windows、Android'], ['平台', '价格', '许可证', '版本'], ['Windows、Android', '免费', 'GPL-3.0'], 'PromptQuorum 指南'],
  ar: ['مراجعة ALH Pro: أداة فيديو مجانية للذكاء الاصطناعي المحلي', ['مجاني وبترخيص GPL-3.0', 'تكبير الفيديو والصور', 'ويندوز وأندرويد'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['ويندوز وأندرويد', 'مجاني', 'GPL-3.0'], 'دليل PromptQuorum'],
  ko: ['ALH Pro 리뷰: 로컬 AI용 무료 영상 업스케일러', ['무료, GPL-3.0 소스', '영상·이미지 확대', 'Windows·Android'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows·Android', '무료', 'GPL-3.0'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '1.5.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `alh-pro-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `alh-pro-review-hero-${lang}.png`)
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
