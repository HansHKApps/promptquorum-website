#!/usr/bin/env node
// Hero generator for superwhisper-review (all 9 locales): title + 3 highlights + facts from apps/superwhisper.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Superwhisper Review: Dictation', ['Dictation on five platforms', 'Local models, cloud optional', 'Free plan, Pro from $8.49'], ['Platform', 'Price', 'License', 'Version'], ['5 platforms', 'Free + Pro', 'Proprietary'], 'PromptQuorum Guide'],
  de: ['Superwhisper Test: Diktat', ['Diktat auf fünf Plattformen', 'Lokale Modelle, Cloud optional', 'Gratis-Tarif, Pro ab 8,49 $'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['5 Plattformen', 'Gratis + Pro', 'Proprietär'], 'PromptQuorum Guide'],
  es: ['Reseña de Superwhisper: dictado', ['Dictado en cinco plataformas', 'Modelos locales, nube opcional', 'Plan gratis, Pro desde 8,49 $'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['5 plataformas', 'Gratis + Pro', 'Propietaria'], 'PromptQuorum Guide'],
  fr: ['Test de Superwhisper : dictée', ['Dictée sur cinq plateformes', 'Modèles locaux, cloud en option', 'Offre gratuite, Pro dès 8,49 $'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['5 plateformes', 'Gratuit + Pro', 'Propriétaire'], 'PromptQuorum Guide'],
  ja: ['Superwhisperレビュー', ['5つの環境で音声入力', 'ローカルとクラウド対応', '無料プランあり'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['5環境', '無料＋Pro', '商用'], 'PromptQuorum Guide'],
  zh: ['Superwhisper 评测', ['五个平台的语音输入', '本地与云端模型', '有免费方案'], ['平台', '价格', '许可', '版本'], ['5 个平台', '免费 + Pro', '商业软件'], 'PromptQuorum Guide'],
  pt: ['Análise do Superwhisper: ditado', ['Ditado em cinco plataformas', 'Modelos locais, nuvem opcional', 'Plano grátis, Pro de US$ 8,49'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['5 plataformas', 'Grátis + Pro', 'Proprietária'], 'PromptQuorum Guide'],
  ar: ['مراجعة Superwhisper: الإملاء', ['إملاء على خمس منصات', 'نماذج محلية وسحابة اختيارية', 'خطة مجانية وخطط مدفوعة'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['5 منصات', 'مجاني + Pro', 'تجاري'], 'PromptQuorum Guide'],
  ko: ['Superwhisper 리뷰: 받아쓰기', ['5개 환경에서 받아쓰기', '로컬·클라우드 모델', '무료 요금제 제공'], ['플랫폼', '가격', '라이선스', '버전'], ['5개 환경', '무료 + Pro', '상용'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.9.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `superwhisper-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `superwhisper-review-hero-${lang}.png`)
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
