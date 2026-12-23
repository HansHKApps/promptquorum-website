#!/usr/bin/env node
// Hero generator for taxhacker-review (all 9 locales): title + 3 highlights + facts from apps/taxhacker.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "TaxHacker: Self-Hosted Receipt AI",
  [
   "Reads receipts and invoice PDFs",
   "Cloud or local AI model",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Self-hosted",
   "Free to self-host",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "TaxHacker Test: Belege selbst auslesen",
  [
   "Liest Belege und Rechnungs-PDFs",
   "Cloud- oder lokales KI-Modell",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Selbst gehostet",
   "Selbsthosting kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "TaxHacker: recibos con IA en tu servidor",
  [
   "Lee recibos y facturas en PDF",
   "Modelo de IA en la nube o local",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Autoalojado",
   "Gratis para autoalojar",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "TaxHacker : reçus lus par IA chez vous",
  [
   "Lit reçus et factures PDF",
   "Modèle d’IA cloud ou local",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Auto-hébergé",
   "Gratuit à auto-héberger",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "TaxHacker：レシート読取AI",
  [
   "レシートと請求書PDFを読取",
   "クラウド／ローカルAI対応",
   "オープンソース、MIT"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker・セルフホスト",
   "セルフホストは無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "TaxHacker：自托管收据 AI",
  [
   "读取收据和发票 PDF",
   "云端或本地 AI 模型",
   "开源，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · 自托管",
   "自托管免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "TaxHacker: recibos com IA no seu servidor",
  [
   "Lê recibos e faturas em PDF",
   "Modelo de IA na nuvem ou local",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Auto-hospedado",
   "Grátis para auto-hospedar",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة TaxHacker: قراءة الإيصالات",
  [
   "يقرأ الإيصالات وفواتير PDF",
   "نموذج ذكاء اصطناعي سحابي أو محلي",
   "مفتوح المصدر، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · استضافة ذاتية",
   "الاستضافة الذاتية مجانية",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "TaxHacker: 영수증 AI 셀프 호스팅",
  [
   "영수증과 청구서 PDF 읽기",
   "클라우드·로컬 AI 모델 선택",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · 셀프 호스팅",
   "셀프 호스팅 무료",
   "MIT"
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
        { label: labels[3], value: '0.8.5', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `taxhacker-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `taxhacker-review-hero-${lang}.png`)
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
