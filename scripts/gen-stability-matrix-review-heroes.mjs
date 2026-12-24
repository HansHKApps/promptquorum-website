#!/usr/bin/env node
// Hero generator for stability-matrix-review (all 9 locales). Same poster style as chocky-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/stability-matrix.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Stability Matrix Review: Free Launcher for Local Stable Diffusion UIs', ['Free, AGPL-3.0 source', 'Installs ComfyUI, Automatic1111', 'Windows, macOS, Linux'], ['Platform', 'Price', 'License', 'Version'], ['Win, Mac, Linux', 'Free', 'AGPL-3.0'], 'PromptQuorum Guide'],
  de: ['Stability Matrix Rezension: Gratis-Launcher für lokales Stable Diffusion', ['Gratis, Quellcode AGPL-3.0', 'Installiert ComfyUI, Automatic1111', 'Windows, macOS, Linux'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Win, Mac, Linux', 'Gratis', 'AGPL-3.0'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Stability Matrix : lanceur gratuit pour Stable Diffusion local', ['Gratuit, code AGPL-3.0', 'Installe ComfyUI, Automatic1111', 'Windows, macOS, Linux'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Win, Mac, Linux', 'Gratuit', 'AGPL-3.0'], 'Guide PromptQuorum'],
  es: ['Reseña de Stability Matrix: lanzador gratuito de Stable Diffusion local', ['Gratis, código AGPL-3.0', 'Instala ComfyUI, Automatic1111', 'Windows, macOS, Linux'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Win, Mac, Linux', 'Gratis', 'AGPL-3.0'], 'Guía de PromptQuorum'],
  pt: ['Análise do Stability Matrix: lançador gratuito de Stable Diffusion local', ['Grátis, código AGPL-3.0', 'Instala ComfyUI, Automatic1111', 'Windows, macOS, Linux'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Win, Mac, Linux', 'Grátis', 'AGPL-3.0'], 'Guia PromptQuorum'],
  ja: ['Stability Matrixレビュー：ローカルSD用の無料ランチャー', ['無料・AGPL-3.0ソース', 'ComfyUIなどを導入', 'Windows・Mac・Linux'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Win・Mac・Linux', '無料', 'AGPL-3.0'], 'PromptQuorumガイド'],
  zh: ['Stability Matrix 评测：本地 Stable Diffusion 免费启动器', ['免费，AGPL-3.0 源码', '安装 ComfyUI 等界面', '支持 Windows、Mac、Linux'], ['平台', '价格', '许可证', '版本'], ['Win、Mac、Linux', '免费', 'AGPL-3.0'], 'PromptQuorum 指南'],
  ar: ['مراجعة Stability Matrix: مُشغِّل مجاني لـ Stable Diffusion المحلي', ['مجاني وبترخيص AGPL-3.0', 'يثبّت ComfyUI وواجهات أخرى', 'ويندوز وماك ولينكس'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['ويندوز وماك ولينكس', 'مجاني', 'AGPL-3.0'], 'دليل PromptQuorum'],
  ko: ['Stability Matrix 리뷰: 로컬 SD용 무료 런처', ['무료, AGPL-3.0 소스', 'ComfyUI 등 설치', 'Windows·Mac·Linux'], ['플랫폼', '가격', '라이선스', '버전'], ['Win·Mac·Linux', '무료', 'AGPL-3.0'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '2.17.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `stability-matrix-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `stability-matrix-review-hero-${lang}.png`)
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
