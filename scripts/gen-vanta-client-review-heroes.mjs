#!/usr/bin/env node
// Hero generator for vanta-client-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/vanta-client.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3472  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3472'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
 "en": {
  "title": "Vanta Review: Local AI and Self-Hosted Chat for iPhone and iPad",
  "highlights": [
   "Your own server",
   "Offline GGUF and MLX",
   "Paid once, no account"
  ],
  "facts": [
   {
    "label": "Platform",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Price",
    "value": "$5.99 once",
    "tone": "emerald"
   },
   {
    "label": "License",
    "value": "Closed source",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "title": "Vanta Rezension: Lokale KI und eigener Server auf iPhone und iPad",
  "highlights": [
   "Eigener Server",
   "GGUF und MLX offline",
   "Einmalkauf, kein Konto"
  ],
  "facts": [
   {
    "label": "Plattform",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Preis",
    "value": "6,99 € einmalig",
    "tone": "emerald"
   },
   {
    "label": "Lizenz",
    "value": "Geschlossen",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "title": "Test de Vanta : IA locale et serveur personnel sur iPhone et iPad",
  "highlights": [
   "Votre propre serveur",
   "GGUF et MLX hors ligne",
   "Achat unique, sans compte"
  ],
  "facts": [
   {
    "label": "Plateforme",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Prix",
    "value": "6,99 € une fois",
    "tone": "emerald"
   },
   {
    "label": "Licence",
    "value": "Code fermé",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "title": "Reseña de Vanta: IA local y servidor propio en iPhone y iPad",
  "highlights": [
   "Tu propio servidor",
   "GGUF y MLX sin conexión",
   "Pago único, sin cuenta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Precio",
    "value": "6,99 € una vez",
    "tone": "emerald"
   },
   {
    "label": "Licencia",
    "value": "Código cerrado",
    "tone": "slate"
   },
   {
    "label": "Versión",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "title": "Análise do Vanta: IA local e servidor próprio no iPhone e iPad",
  "highlights": [
   "Seu próprio servidor",
   "GGUF e MLX offline",
   "Compra única, sem conta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Preço",
    "value": "R$ 19,90 uma vez",
    "tone": "emerald"
   },
   {
    "label": "Licença",
    "value": "Código fechado",
    "tone": "slate"
   },
   {
    "label": "Versão",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "title": "Vantaレビュー：iPhone・iPadのローカルAIと自宅サーバー接続",
  "highlights": [
   "自分のサーバーに接続",
   "GGUF・MLXをオフラインで",
   "買い切り、アカウント不要"
  ],
  "facts": [
   {
    "label": "対応",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "価格",
    "value": "¥1,000 買い切り",
    "tone": "emerald"
   },
   {
    "label": "ライセンス",
    "value": "クローズド",
    "tone": "slate"
   },
   {
    "label": "バージョン",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "title": "Vanta评测：iPhone和iPad上的本地AI与自建服务器聊天",
  "highlights": [
   "连接自建服务器",
   "离线运行GGUF和MLX",
   "一次买断，无需账号"
  ],
  "facts": [
   {
    "label": "平台",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "价格",
    "value": "¥38.00 买断",
    "tone": "emerald"
   },
   {
    "label": "许可证",
    "value": "闭源",
    "tone": "slate"
   },
   {
    "label": "版本",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "title": "مراجعة Vanta: ذكاء اصطناعي محلي وخادمك الخاص على iPhone وiPad",
  "highlights": [
   "خادمك الخاص",
   "GGUF وMLX دون اتصال",
   "شراء لمرة واحدة، بلا حساب"
  ],
  "facts": [
   {
    "label": "المنصة",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "السعر",
    "value": "24.99 ريال لمرة واحدة",
    "tone": "emerald"
   },
   {
    "label": "الترخيص",
    "value": "مغلق المصدر",
    "tone": "slate"
   },
   {
    "label": "الإصدار",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "title": "Vanta 리뷰: iPhone·iPad의 로컬 AI와 자체 서버 채팅",
  "highlights": [
   "내 서버에 연결",
   "오프라인 GGUF·MLX",
   "한 번 구매, 계정 불필요"
  ],
  "facts": [
   {
    "label": "플랫폼",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "가격",
    "value": "₩9,900 일회성",
    "tone": "emerald"
   },
   {
    "label": "라이선스",
    "value": "비공개 소스",
    "tone": "slate"
   },
   {
    "label": "버전",
    "value": "3.1.3",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum 가이드"
 }
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `vanta-client-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `vanta-client-review-hero-${lang}.png`)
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
