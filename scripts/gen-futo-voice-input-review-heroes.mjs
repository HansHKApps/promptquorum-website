#!/usr/bin/env node
// Hero generator for futo-voice-input-review (all 9 locales): title + 3 highlights + facts from apps/futo-voice-input.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['FUTO Voice Input Review', ['Android speech-to-text', 'Offline, per the maker', 'Source-available licence'], ['Platform', 'Price', 'License', 'Version'], ['Android', 'Optional $7', 'Source First'], 'PromptQuorum Guide'],
  de: ['FUTO Voice Input im Test', ['Android-Spracheingabe', 'Offline laut Hersteller', 'Quellcode einsehbar'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Android', 'Optional 7 $', 'Source First'], 'PromptQuorum Guide'],
  es: ['Reseña de FUTO Voice Input', ['Voz a texto en Android', 'Sin conexión, según el fabricante', 'Código fuente disponible'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Android', 'Opcional 7 $', 'Source First'], 'PromptQuorum Guide'],
  fr: ['Test de FUTO Voice Input', ['Saisie vocale Android', 'Hors ligne selon l’éditeur', 'Code source consultable'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Android', 'Facultatif 7 $', 'Source First'], 'PromptQuorum Guide'],
  ja: ['FUTO Voice Inputレビュー', ['Android音声入力', '開発元によるとオフライン', 'ソース閲覧可能'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Android', '任意 7ドル', 'Source First'], 'PromptQuorum Guide'],
  zh: ['FUTO Voice Input 评测', ['Android 语音输入', '据开发方称离线运行', '源代码可查看'], ['平台', '价格', '许可', '版本'], ['Android', '可选 7 美元', 'Source First'], 'PromptQuorum Guide'],
  pt: ['Análise do FUTO Voice Input', ['Voz para texto no Android', 'Offline, segundo o fabricante', 'Código-fonte disponível'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Android', 'Opcional US$ 7', 'Source First'], 'PromptQuorum Guide'],
  ar: ['مراجعة FUTO Voice Input', ['إدخال صوتي لأندرويد', 'دون إنترنت بحسب المطوّر', 'الشيفرة متاحة للاطلاع'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Android', 'اختياري 7$', 'Source First'], 'PromptQuorum Guide'],
  ko: ['FUTO Voice Input 리뷰', ['Android 음성 입력', '개발사 설명: 오프라인', '소스 공개 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['Android', '선택 7달러', 'Source First'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: 'v2.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `futo-voice-input-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `futo-voice-input-review-hero-${lang}.png`)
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
