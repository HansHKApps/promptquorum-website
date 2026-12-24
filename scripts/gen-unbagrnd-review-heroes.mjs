#!/usr/bin/env node
// Hero generator for unbagrnd-review (all 9 locales): title + 3 highlights + facts from apps/unbagrnd.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": ["unbagrnd Review: Local AI Background Remover", ["Mac, Windows, Linux, Android", "Runs on your device, per maker", "MIT licence, free"], ["Platform", "Price", "License", "Version"], ["Desktop + Android", "Free", "MIT"], "PromptQuorum Guide"],
 "de": ["unbagrnd Test: Freisteller mit lokaler KI", ["Mac, Windows, Linux, Android", "Läuft auf dem Gerät, laut Hersteller", "MIT-Lizenz, gratis"], ["Plattform", "Preis", "Lizenz", "Version"], ["Desktop + Android", "Gratis", "MIT"], "PromptQuorum Ratgeber"],
 "es": ["Reseña de unbagrnd: quitafondos con IA local", ["Mac, Windows, Linux, Android", "En tu dispositivo, según el desarrollador", "Licencia MIT, gratis"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Escritorio + Android", "Gratis", "MIT"], "Guía de PromptQuorum"],
 "fr": ["Test d’unbagrnd : détourage avec IA locale", ["Mac, Windows, Linux, Android", "Sur l’appareil, selon l’éditeur", "Licence MIT, gratuit"], ["Plateforme", "Prix", "Licence", "Version"], ["Bureau + Android", "Gratuit", "MIT"], "Guide PromptQuorum"],
 "ja": ["unbagrndレビュー：ローカルAI背景除去", ["Mac・Win・Linux・Android", "端末内で動作（開発元）", "MITライセンス、無料"], ["対応環境", "料金", "ライセンス", "バージョン"], ["PC＋Android", "無料", "MIT"], "PromptQuorum ガイド"],
 "zh": ["unbagrnd 评测：本地 AI 抠图工具", ["支持桌面端和 Android", "在设备上运行（据开发者）", "MIT 许可，免费"], ["平台", "价格", "许可", "版本"], ["桌面 + Android", "免费", "MIT"], "PromptQuorum 指南"],
 "pt": ["Análise do unbagrnd: remoção de fundo local", ["Mac, Windows, Linux, Android", "No dispositivo, segundo o desenvolvedor", "Licença MIT, grátis"], ["Plataforma", "Preço", "Licença", "Versão"], ["Desktop + Android", "Grátis", "MIT"], "Guia PromptQuorum"],
 "ar": ["مراجعة unbagrnd: إزالة الخلفية بذكاء محلي", ["ماك وويندوز ولينكس وأندرويد", "على جهازك، بحسب المطوّر", "ترخيص MIT، مجاني"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["سطح المكتب + Android", "مجاني", "MIT"], "دليل PromptQuorum"],
 "ko": ["unbagrnd 리뷰: 로컬 AI 배경 제거", ["Mac·Windows·Linux·Android", "기기에서 실행(개발사)", "MIT 라이선스, 무료"], ["플랫폼", "가격", "라이선스", "버전"], ["PC + Android", "무료", "MIT"], "PromptQuorum 가이드"]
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
        { label: labels[3], value: '0.7.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `unbagrnd-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `unbagrnd-review-hero-${lang}.png`)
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
