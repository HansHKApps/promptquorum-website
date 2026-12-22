#!/usr/bin/env node
// Hero generator for colloqio-review (all 9 locales): title + 3 highlights + facts from apps/colloqio.ts.
// Needs the dev server: npx next dev --webpack --port 3487  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3487'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Colloqio Review: Offline AI Companion",
  [
   "Chat with memory",
   "Mood journal",
   "Free with in-app purchases"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "iPhone, iPad",
   "Free + IAP",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Colloqio Test: Offline-KI-Begleiter",
  [
   "Chat mit Gedächtnis",
   "Stimmungstagebuch",
   "Gratis mit In-App-Käufen"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "iPhone, iPad",
   "Gratis + IAP",
   "Nicht quelloffen"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Colloqio: IA sin conexión",
  [
   "Chat con memoria",
   "Diario de ánimo",
   "Gratis con compras integradas"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "iPhone, iPad",
   "Gratis + compras",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Colloqio : IA hors ligne",
  [
   "Chat avec mémoire",
   "Journal d’humeur",
   "Gratuit, achats intégrés"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "iPhone, iPad",
   "Gratuit + achats",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Colloqioレビュー",
  [
   "記憶付きチャット",
   "気分ジャーナル",
   "無料（アプリ内課金あり）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "iPhone・iPad",
   "無料＋課金",
   "非公開"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Colloqio 评测：离线 AI 陪伴",
  [
   "带记忆的聊天",
   "情绪日记",
   "免费，含应用内购买"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "iPhone、iPad",
   "免费＋内购",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Colloqio: IA offline",
  [
   "Chat com memória",
   "Diário de humor",
   "Grátis com compras no app"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "iPhone, iPad",
   "Grátis + compras",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Colloqio: رفيق دون اتصال",
  [
   "دردشة بذاكرة",
   "يوميات المزاج",
   "مجاني مع شراء داخل التطبيق"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "iPhone وiPad",
   "مجاني + شراء",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Colloqio 리뷰: 오프라인 AI 컴패니언",
  [
   "기억 있는 채팅",
   "기분 일기",
   "무료, 앱 내 구매"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "iPhone·iPad",
   "무료+앱 내 구매",
   "소스 비공개"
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
        { label: labels[3], value: "1.6", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `colloqio-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `colloqio-review-hero-${lang}.png`)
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
