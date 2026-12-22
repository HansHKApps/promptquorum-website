#!/usr/bin/env node
// Hero generator for lekh-ai-review (all 9 locales): title + 3 highlights + facts from apps/lekh-ai.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Lekh AI Review: Offline AI on iPhone and iPad",
  [
   "Chat, vision and images",
   "Local API server",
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
  "Lekh AI Test: Offline-KI auf iPhone und iPad",
  [
   "Chat, Vision und Bilder",
   "Lokaler API-Server",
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
  "Reseña de Lekh AI: IA sin conexión en iPhone",
  [
   "Chat, visión e imágenes",
   "Servidor de API local",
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
  "Test de Lekh AI : IA hors ligne sur iPhone",
  [
   "Chat, vision et images",
   "Serveur d’API local",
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
  "Lekh AIレビュー",
  [
   "チャット・ビジョン・画像",
   "ローカルAPIサーバー",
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
  "Lekh AI 评测：iPhone 上的离线 AI",
  [
   "聊天、视觉与图像",
   "本地 API 服务器",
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
  "Análise do Lekh AI: IA offline no iPhone",
  [
   "Chat, visão e imagens",
   "Servidor de API local",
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
  "مراجعة Lekh AI: ذكاء دون اتصال",
  [
   "دردشة ورؤية وصور",
   "خادم API محلي",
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
  "Lekh AI 리뷰: iPhone 오프라인 AI",
  [
   "채팅·비전·이미지",
   "로컬 API 서버",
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
        { label: labels[3], value: "8.2", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `lekh-ai-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `lekh-ai-review-hero-${lang}.png`)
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
