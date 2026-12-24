#!/usr/bin/env node
// Hero generator for localtext2voice-review (all 9 locales): title + 3 highlights + facts from apps/localtext2voice.ts.
// Needs the dev server: npx next dev --webpack --port 3667  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3667'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['LocalText2Voice Review: Local TTS', ['Text to audiobooks and podcasts', 'Local engines, optional cloud', 'Free, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['Windows', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['LocalText2Voice Test: Lokale Sprachsynthese', ['Text zu Hörbuch und Podcast', 'Lokale Engines, Cloud optional', 'Kostenlos, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de LocalText2Voice: voz local', ['Texto a audiolibros y pódcast', 'Motores locales, nube opcional', 'Gratis, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test de LocalText2Voice : voix locale', ['Du texte aux livres audio', 'Moteurs locaux, cloud en option', 'Gratuit, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['LocalText2Voiceレビュー：ローカル音声合成', ['文章をオーディオブックに', 'ローカル、クラウドは任意', '無料、MITライセンス'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Windows', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['LocalText2Voice 评测：本地语音合成', ['文本变有声书和播客', '本地引擎，云端可选', '免费，MIT 许可'], ['平台', '价格', '许可', '版本'], ['Windows', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do LocalText2Voice: voz local', ['Texto em audiolivros e podcasts', 'Motores locais, nuvem opcional', 'Grátis, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة LocalText2Voice: صوت محلي', ['من النص إلى كتب صوتية', 'محركات محلية، سحابة اختيارية', 'مجاني، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['ويندوز', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['LocalText2Voice 리뷰: 로컬 음성 합성', ['텍스트를 오디오북으로', '로컬 엔진, 클라우드 선택', '무료, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.0.2', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `localtext2voice-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `localtext2voice-review-hero-${lang}.png`)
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
