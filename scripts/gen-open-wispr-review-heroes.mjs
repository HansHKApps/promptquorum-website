#!/usr/bin/env node
// Hero generator for open-wispr-review (all 9 locales): title + 3 highlights + facts from apps/open-wispr.ts.
// Needs the dev server: npx next dev --webpack --port <port>  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['open-wispr Review: Mac Dictation', ['Push-to-talk dictation', 'Mac, Apple Silicon', 'Free, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['Mac', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['open-wispr Test: Mac-Diktat', ['Push-to-talk-Diktat', 'Mac, Apple Silicon', 'Kostenlos, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de open-wispr: dictado en Mac', ['Dictado pulsar para hablar', 'Mac, Apple Silicon', 'Gratis, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test d’open-wispr : dictée Mac', ['Dictée push-to-talk', 'Mac, Apple Silicon', 'Gratuit, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['open-wisprレビュー：Mac音声入力', ['プッシュトゥトーク入力', 'Mac、Apple Silicon', '無料、MITライセンス'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Mac', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['open-wispr 评测：Mac 听写', ['按键说话听写', 'Mac，Apple Silicon', '免费，MIT 许可'], ['平台', '价格', '许可', '版本'], ['Mac', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do open-wispr: ditado no Mac', ['Ditado apertar para falar', 'Mac, Apple Silicon', 'Grátis, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة open-wispr: إملاء على ماك', ['إملاء بالضغط والتحدث', 'ماك، Apple Silicon', 'مجاني، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['ماك', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['open-wispr 리뷰: Mac 받아쓰기', ['푸시투토크 받아쓰기', 'Mac, Apple Silicon', '무료, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.49.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `open-wispr-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `open-wispr-review-hero-${lang}.png`)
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
