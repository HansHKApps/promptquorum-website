#!/usr/bin/env node
// Hero generator for grist-review (all 9 locales): title + 3 highlights + facts from apps/grist.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Grist Review: Relational Spreadsheet",
  [
   "Python formulas, SQLite files",
   "Hosted, Docker or desktop",
   "AI Assistant uses OpenAI"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Web · Desktop · Docker",
   "Free plan",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Grist im Test: Tabellenkalkulation",
  [
   "Python-Formeln, SQLite-Dateien",
   "Gehostet, Docker, Desktop",
   "KI-Assistent nutzt OpenAI"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Web · Desktop · Docker",
   "Gratis-Tarif",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Grist: hoja de cálculo relacional",
  [
   "Fórmulas Python, archivos SQLite",
   "Alojado, Docker o escritorio",
   "El asistente usa OpenAI"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Web · Escritorio · Docker",
   "Plan gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Grist : tableur relationnel",
  [
   "Formules Python, fichiers SQLite",
   "Hébergé, Docker ou bureau",
   "L’assistant IA utilise OpenAI"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Web · Bureau · Docker",
   "Offre gratuite",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Gristレビュー：リレーショナル表計算",
  [
   "Python数式とSQLiteファイル",
   "ホスト版・Docker・デスクトップ",
   "AIアシスタントはOpenAI"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Web・デスクトップ・Docker",
   "無料プランあり",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Grist 评测：关系型电子表格",
  [
   "Python 公式，SQLite 文件",
   "托管、Docker 或桌面",
   "AI 助手使用 OpenAI"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Web · 桌面 · Docker",
   "有免费方案",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Grist: planilha relacional",
  [
   "Fórmulas Python, arquivos SQLite",
   "Hospedado, Docker ou desktop",
   "O assistente usa a OpenAI"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Web · Desktop · Docker",
   "Plano grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Grist: جدول علائقي",
  [
   "صيغ Python وملفات SQLite",
   "مستضاف أو Docker أو سطح مكتب",
   "المساعد الذكي يستخدم OpenAI"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ويب · سطح مكتب · Docker",
   "خطة مجانية",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Grist 리뷰: 관계형 스프레드시트",
  [
   "Python 수식, SQLite 파일",
   "호스팅·Docker·데스크톱",
   "AI 어시스턴트는 OpenAI 사용"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "웹 · 데스크톱 · Docker",
   "무료 요금제",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ]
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
        { label: labels[3], value: '1.7.23', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `grist-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `grist-review-hero-${lang}.png`)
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
