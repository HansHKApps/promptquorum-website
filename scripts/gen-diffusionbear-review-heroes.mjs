#!/usr/bin/env node
// Hero generator for diffusionbear-review (all 9 locales). Same poster style as chocky-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/diffusionbear.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3468  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3468'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['DiffusionBear Review: Free Local Image Studio for Apple Silicon Macs', ['Free, MIT-licensed, runs on MLX', 'Offline after the model download', 'macOS 26.2+, 16 GB advised'], ['Platform', 'Price', 'License', 'Version'], ['Mac (Apple silicon)', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['DiffusionBear Rezension: Kostenloses lokales Bildstudio für Macs mit Apple Silicon', ['Gratis, MIT-Lizenz, läuft auf MLX', 'Offline nach dem Modell-Download', 'macOS 26.2+, 16 GB empfohlen'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac (Apple Silicon)', 'Gratis', 'MIT'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de DiffusionBear : studio d’images local gratuit pour Mac Apple Silicon', ['Gratuit, licence MIT, tourne sur MLX', 'Hors ligne après le téléchargement du modèle', 'macOS 26.2+, 16 Go conseillés'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac (Apple Silicon)', 'Gratuit', 'MIT'], 'Guide PromptQuorum'],
  es: ['Reseña de DiffusionBear: estudio de imágenes local y gratuito para Mac con Apple Silicon', ['Gratis, licencia MIT, funciona con MLX', 'Sin conexión tras descargar el modelo', 'macOS 26.2+, 16 GB recomendados'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac (Apple Silicon)', 'Gratis', 'MIT'], 'Guía de PromptQuorum'],
  pt: ['Análise do DiffusionBear: estúdio de imagens local e gratuito para Macs com Apple Silicon', ['Grátis, licença MIT, roda em MLX', 'Offline após baixar o modelo', 'macOS 26.2+, 16 GB recomendados'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac (Apple Silicon)', 'Grátis', 'MIT'], 'Guia PromptQuorum'],
  ja: ['DiffusionBearレビュー：Apple Silicon Mac向けの無料ローカル画像スタジオ', ['無料・MITライセンス・MLXで動作', 'モデルのダウンロード後はオフライン', 'macOS 26.2以降、16GB推奨'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac（Apple Silicon）', '無料', 'MIT'], 'PromptQuorumガイド'],
  zh: ['DiffusionBear 评测：面向 Apple Silicon Mac 的免费本地图像工作室', ['免费、MIT 许可、基于 MLX', '模型下载后可离线使用', '需 macOS 26.2+，建议 16 GB'], ['平台', '价格', '许可证', '版本'], ['Mac（Apple Silicon）', '免费', 'MIT'], 'PromptQuorum 指南'],
  ar: ['مراجعة DiffusionBear: استوديو صور محلي مجاني لأجهزة Mac بمعالج Apple Silicon', ['مجاني وبرخصة MIT ويعمل على MLX', 'دون اتصال بعد تنزيل النموذج', 'macOS 26.2+ وذاكرة 16 GB موصى بها'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac (Apple Silicon)', 'مجاني', 'MIT'], 'دليل PromptQuorum'],
  ko: ['DiffusionBear 리뷰: Apple 실리콘 Mac용 무료 로컬 이미지 스튜디오', ['무료, MIT 라이선스, MLX 기반', '모델 다운로드 후 오프라인 사용', 'macOS 26.2 이상, 16GB 권장'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac(Apple 실리콘)', '무료', 'MIT'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '0.5.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `diffusionbear-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `diffusionbear-review-hero-${lang}.png`)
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
