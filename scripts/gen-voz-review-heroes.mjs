#!/usr/bin/env node
// Hero generator for voz-review (all 9 locales): title + 3 highlights + facts from apps/voz.ts.
// Needs the dev server: npx next dev --webpack --port 3483  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3483'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Voz Review: On-Device Speech-to-Text SDK",
  [
   "25 European languages",
   "Word-level timestamps",
   "Swift, Kotlin, JavaScript"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Apple, Android, PC",
   "Free tier",
   "Source-available"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Voz Test: Spracherkennung auf dem Gerät",
  [
   "25 europäische Sprachen",
   "Zeitstempel pro Wort",
   "Swift, Kotlin, JavaScript"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Apple, Android, PC",
   "Gratisstufe",
   "Source-available"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Voz: voz a texto en el equipo",
  [
   "25 idiomas europeos",
   "Marcas de tiempo por palabra",
   "Swift, Kotlin, JavaScript"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Apple, Android, PC",
   "Nivel gratuito",
   "Código disponible"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Voz : reconnaissance vocale locale",
  [
   "25 langues européennes",
   "Horodatage des mots",
   "Swift, Kotlin, JavaScript"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Apple, Android, PC",
   "Niveau gratuit",
   "Source disponible"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Vozレビュー",
  [
   "ヨーロッパ系25言語",
   "単語タイムスタンプ",
   "Swift・Kotlin・JS"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Apple・Android・PC",
   "無料枠あり",
   "ソース公開型"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Voz 评测",
  [
   "25 种欧洲语言",
   "词级时间戳",
   "设备端运行"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Apple、Android、PC",
   "有免费额度",
   "源码可用"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Voz: voz para texto no dispositivo",
  [
   "25 idiomas europeus",
   "Marcas de tempo por palavra",
   "Swift, Kotlin, JavaScript"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Apple, Android, PC",
   "Nível gratuito",
   "Código disponível"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Voz",
  [
   "25 لغة أوروبية",
   "طوابع زمنية للكلمات",
   "حزمة SDK للمطوّرين"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Apple وAndroid وPC",
   "مستوى مجاني",
   "متاح المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Voz 리뷰",
  [
   "유럽 25개 언어",
   "단어 타임스탬프",
   "온디바이스 실행"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Apple, Android, PC",
   "무료 구간 있음",
   "소스 공개형"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "7.0.3", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `voz-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `voz-review-hero-${lang}.png`)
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
