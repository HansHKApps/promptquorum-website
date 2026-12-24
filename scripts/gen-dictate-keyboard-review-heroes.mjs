#!/usr/bin/env node
// Hero generator for dictate-keyboard-review (all 9 locales): title + 3 highlights + facts from apps/dictate-keyboard.ts (prices as shown on the Google Play listing of each locale country).
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Dictate Keyboard Review: Android Voice Typing', ['Open-source Android voice keyboard', 'On-device or your own provider', 'Paid app, Apache-2.0 source'], ['Platform', 'Price', 'License', 'Version'], ['Android', '$4.49', 'Apache-2.0'], 'PromptQuorum Guide'],
  de: ['Dictate Keyboard Test: Android-Spracheingabe', ['Open-Source-Sprachtastatur', 'Auf dem Gerät oder eigener Anbieter', 'Bezahlte App, Quellcode Apache-2.0'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Android', '4,79 €', 'Apache-2.0'], 'PromptQuorum Guide'],
  es: ['Reseña de Dictate Keyboard: dictado en Android', ['Teclado de voz de código abierto', 'En el dispositivo o proveedor propio', 'App de pago, código Apache-2.0'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Android', '4,79 €', 'Apache-2.0'], 'PromptQuorum Guide'],
  fr: ['Test de Dictate Keyboard : dictée Android', ['Clavier vocal open source', 'Sur l’appareil ou fournisseur perso', 'Appli payante, code Apache-2.0'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Android', '4,79 €', 'Apache-2.0'], 'PromptQuorum Guide'],
  ja: ['Dictate Keyboard 音声入力', ['オープンソースの音声キーボード', '端末上または自分のプロバイダー', '有料アプリ、Apache-2.0'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Android', '¥820', 'Apache-2.0'], 'PromptQuorum Guide'],
  zh: ['Dictate Keyboard 语音输入', ['开源 Android 语音键盘', '设备端或自选服务商', '付费应用，Apache-2.0'], ['平台', '价格', '许可', '版本'], ['Android', '$4.49', 'Apache-2.0'], 'PromptQuorum Guide'],
  pt: ['Análise do Dictate Keyboard: ditado no Android', ['Teclado de voz de código aberto', 'No aparelho ou provedor próprio', 'App pago, código Apache-2.0'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Android', 'R$ 14,99', 'Apache-2.0'], 'PromptQuorum Guide'],
  ar: ['مراجعة Dictate Keyboard: إدخال صوتي لأندرويد', ['لوحة مفاتيح صوتية مفتوحة المصدر', 'على الجهاز أو مزوّد خاص', 'تطبيق مدفوع، Apache-2.0'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Android', '4.49 دولار', 'Apache-2.0'], 'PromptQuorum Guide'],
  ko: ['Dictate Keyboard 음성 입력', ['오픈소스 음성 키보드', '기기 내 또는 자신의 제공업체', '유료 앱, Apache-2.0'], ['플랫폼', '가격', '라이선스', '버전'], ['Android', '₩7,500', 'Apache-2.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '6.5.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `dictate-keyboard-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `dictate-keyboard-review-hero-${lang}.png`)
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
