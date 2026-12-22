#!/usr/bin/env node
// Hero generator for kangaroo-review (all 9 locales): title + 3 highlights + facts from apps/kangaroo.ts.
// Needs the dev server: npx next dev --webpack --port 3484  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3484'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Kangaroo Review:|SQL Client",
  [
   "8 database engines",
   "Text to SQL and AI chat",
   "Closed source, paid"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Paid",
   "Proprietary"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Kangaroo im Test:|SQL-Client",
  [
   "8 Datenbanksysteme",
   "Text-to-SQL und KI-Chat",
   "Nicht quelloffen, kostenpflichtig"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Kostenpflichtig",
   "Proprietär"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Kangaroo:|cliente SQL con IA",
  [
   "8 motores de bases de datos",
   "Text-to-SQL y chat de IA",
   "Código cerrado, de pago"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · macOS · Linux",
   "De pago",
   "Propietaria"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Kangaroo :|client SQL avec IA",
  [
   "8 moteurs de bases de données",
   "Text-to-SQL et chat IA",
   "Code fermé, payant"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Payant",
   "Propriétaire"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "KangarooレビューAI SQL",
  [
   "8種のDBエンジンに対応",
   "text-to-SQLとAIチャット",
   "クローズドソース、有料"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows・macOS・Linux",
   "有料",
   "プロプライエタリ"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Kangaroo 评测：AI SQL 客户端",
  [
   "支持八种数据库",
   "text-to-SQL 与 AI 对话",
   "闭源，付费"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · macOS · Linux",
   "付费",
   "专有"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Kangaroo:|cliente SQL com IA",
  [
   "8 mecanismos de banco",
   "Text-to-SQL e chat de IA",
   "Código fechado, pago"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · macOS · Linux",
   "Pago",
   "Proprietária"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Kangaroo: عميل SQL",
  [
   "ثمانية محركات قواعد بيانات",
   "text-to-SQL ودردشة ذكاء",
   "مغلق المصدر، مدفوع"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Windows · macOS · Linux",
   "مدفوع",
   "مملوك"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Kangaroo 리뷰: AI SQL 클라이언트",
  [
   "DB 엔진 8종 지원",
   "text-to-SQL과 AI 채팅",
   "비공개 소스, 유료"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows·macOS·Linux",
   "유료",
   "독점"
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
        { label: labels[3], value: '9.9.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `kangaroo-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kangaroo-review-hero-${lang}.png`)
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
