#!/usr/bin/env node
// Hero generator for pipeshub-review (all 9 locales): title + 3 highlights + facts from apps/pipeshub.ts.
// Needs the dev server: npx next dev --webpack --port 3581  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3581'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "PipesHub Review: Self-Hosted Enterprise Search",
  [
   "Answers with citations",
   "50+ business-app connectors",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Helm",
   "Free core, paid editions",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "PipesHub Test: Unternehmenssuche selbst hosten",
  [
   "Antworten mit Quellen",
   "50+ Business-Konnektoren",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Helm",
   "Kern gratis, Editionen kostenpflichtig",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "PipesHub: búsqueda empresarial autoalojada",
  [
   "Respuestas con citas",
   "50+ conectores de apps",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Helm",
   "Núcleo gratis, ediciones de pago",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "PipesHub : recherche d’entreprise auto-hébergée",
  [
   "Réponses avec citations",
   "50+ connecteurs métier",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Helm",
   "Cœur gratuit, éditions payantes",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "PipesHubレビュー：セルフホスト企業内検索",
  [
   "出典付きの回答",
   "50以上の業務アプリに接続",
   "オープンソース（Apache-2.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Helm",
   "コア無料、上位版は有料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "PipesHub 评测：企业搜索",
  [
   "带引用的回答",
   "50+ 业务应用连接器",
   "开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Helm",
   "核心免费，高级版付费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "PipesHub: busca corporativa auto-hospedada",
  [
   "Respostas com citações",
   "50+ conectores de apps",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Helm",
   "Núcleo grátis, edições pagas",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة PipesHub: بحث مؤسسي ذاتي الاستضافة",
  [
   "إجابات مع المصادر",
   "أكثر من 50 موصّلًا",
   "مفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Helm",
   "النواة مجانية والإصدارات مدفوعة",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "PipesHub 리뷰: 자체 호스팅 검색",
  [
   "출처가 있는 답변",
   "50개 이상 업무 앱 연결",
   "오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Helm",
   "코어 무료, 상위 에디션 유료",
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
        { label: labels[3], value: '1.3.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(lang)) continue
    const webpPath = path.join(IMAGES_DIR, `pipeshub-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pipeshub-review-hero-${lang}.png`)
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
