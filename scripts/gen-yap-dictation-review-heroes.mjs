#!/usr/bin/env node
// Hero generator for yap-dictation-review (all 9 locales): title + 3 highlights + facts from apps/yap-dictation.ts.
// Needs the dev server: npx next dev --webpack --port 3461  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Yap Review: Mac Dictation', ['Dictate into any Mac app', 'On-device speech, per maker', 'Free, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['macOS 26', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['Yap Test: Mac-Diktieren', ['In jede Mac-App diktieren', 'Laut Hersteller auf dem Gerät', 'Kostenlos, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['macOS 26', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de Yap: dictado en Mac', ['Dicta en cualquier app de Mac', 'En el dispositivo, según el creador', 'Gratis, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['macOS 26', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test de Yap : dictée sur Mac', ['Dictez dans toute appli Mac', 'Sur l’appareil, selon l’éditeur', 'Gratuit, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['macOS 26', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['Yapレビュー：Mac音声入力', ['どのMacアプリにも音声入力', '端末内処理（開発元説明）', '無料、MITライセンス'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['macOS 26', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['Yap 评测：Mac 听写', ['在任意 Mac 应用中听写', '设备端处理（据开发者）', '免费，MIT 许可'], ['平台', '价格', '许可', '版本'], ['macOS 26', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do Yap: ditado no Mac', ['Dite em qualquer app do Mac', 'No dispositivo, segundo o criador', 'Grátis, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['macOS 26', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة Yap: إملاء على Mac', ['أملِ في أي تطبيق على Mac', 'على الجهاز بحسب المطوّر', 'مجاني، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['macOS 26', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['Yap 리뷰: Mac 받아쓰기', ['어떤 Mac 앱에도 받아쓰기', '기기 내 처리(개발사 설명)', '무료, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['macOS 26', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.1.17', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `yap-dictation-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `yap-dictation-review-hero-${lang}.png`)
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
