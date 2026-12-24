#!/usr/bin/env node
// Hero generator for on1-photo-raw-review (all 9 locales): title + 3 highlights + facts from apps/on1-photo-raw.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['ON1 Photo RAW Review: AI RAW Editor', ['AI noise reduction and resizing', 'AI on your computer, optional cloud', 'Mac and Windows, one-time or yearly'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Windows', 'From $99.99', 'Proprietary'], 'PromptQuorum Guide'],
  de: ['ON1 Photo RAW Test: KI-RAW-Editor', ['KI-Rauschreduzierung und Größenänderung', 'KI auf dem Rechner, optionale Cloud', 'Mac und Windows, Einmalkauf oder Abo'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Windows', 'Ab 99,99 $', 'Proprietär'], 'PromptQuorum Guide'],
  es: ['Reseña de ON1 Photo RAW: editor RAW con IA', ['Reducción de ruido y escalado con IA', 'IA en tu equipo, nube opcional', 'Mac y Windows, compra única o anual'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Windows', 'Desde 99,99 $', 'Propietaria'], 'PromptQuorum Guide'],
  fr: ['Test d’ON1 Photo RAW : éditeur RAW à IA', ['Réduction du bruit et redimensionnement IA', 'IA sur votre ordinateur, cloud en option', 'Mac et Windows, achat unique ou annuel'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Windows', 'Dès 99,99 $', 'Propriétaire'], 'PromptQuorum Guide'],
  ja: ['ON1 Photo RAWレビュー', ['AIノイズ除去とリサイズ', 'AIはPC上で動作、クラウドは任意', 'Mac・Windows、買い切りか年額'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Mac、Windows', '99.99ドルから', '商用'], 'PromptQuorum Guide'],
  zh: ['ON1 Photo RAW 评测', ['AI 降噪与调整尺寸', 'AI 在电脑上运行，云端可选', 'Mac 和 Windows，一次性或按年'], ['平台', '价格', '许可', '版本'], ['Mac、Windows', '$99.99 起', '商业软件'], 'PromptQuorum Guide'],
  pt: ['Análise do ON1 Photo RAW: editor RAW com IA', ['Redução de ruído e redimensionamento IA', 'IA no computador, nuvem opcional', 'Mac e Windows, compra única ou anual'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Windows', 'De US$ 99,99', 'Proprietária'], 'PromptQuorum Guide'],
  ar: ['مراجعة ON1 Photo RAW', ['إزالة الضجيج وتغيير الحجم بالذكاء الاصطناعي', 'الذكاء الاصطناعي على حاسوبك، سحابة اختيارية', 'Mac وWindows، شراء لمرة واحدة أو سنوي'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Mac وWindows', 'من 99.99 دولارًا', 'تجاري'], 'PromptQuorum Guide'],
  ko: ['ON1 Photo RAW 리뷰', ['AI 노이즈 제거·크기 조정', 'AI는 내 PC에서, 클라우드는 선택', 'Mac·Windows, 일회성 또는 연간'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac, Windows', '$99.99부터', '상용'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '2027.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `on1-photo-raw-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `on1-photo-raw-review-hero-${lang}.png`)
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
