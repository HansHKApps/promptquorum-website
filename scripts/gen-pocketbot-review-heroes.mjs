#!/usr/bin/env node
// Hero generator for pocketbot-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/pocketbot.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3464  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3464'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
 "en": {
  "title": "Pocketbot Review: Private AI Chat on iPhone and iPad",
  "highlights": [
   "Runs on the device",
   "Free tier, one-time Pro",
   "No account needed"
  ],
  "facts": [
   {
    "label": "Platform",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Price",
    "value": "Free + Pro",
    "tone": "emerald"
   },
   {
    "label": "License",
    "value": "Closed source",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "title": "Pocketbot Rezension: Private KI-Chat-App für iPhone und iPad",
  "highlights": [
   "Läuft auf dem Gerät",
   "Gratis, Pro einmalig",
   "Kein Konto nötig"
  ],
  "facts": [
   {
    "label": "Plattform",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Preis",
    "value": "Gratis + Pro",
    "tone": "emerald"
   },
   {
    "label": "Lizenz",
    "value": "Geschlossen",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "title": "Test de Pocketbot : chat IA privé sur iPhone et iPad",
  "highlights": [
   "Fonctionne sur l’appareil",
   "Gratuit, Pro unique",
   "Sans compte"
  ],
  "facts": [
   {
    "label": "Plateforme",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Prix",
    "value": "Gratuit + Pro",
    "tone": "emerald"
   },
   {
    "label": "Licence",
    "value": "Code fermé",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "title": "Reseña de Pocketbot: chat de IA privado en iPhone y iPad",
  "highlights": [
   "Se ejecuta en el dispositivo",
   "Gratis; Pro única",
   "Sin cuenta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Precio",
    "value": "Gratis + Pro",
    "tone": "emerald"
   },
   {
    "label": "Licencia",
    "value": "Código cerrado",
    "tone": "slate"
   },
   {
    "label": "Versión",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "title": "Análise do Pocketbot: chat de IA privado no iPhone e iPad",
  "highlights": [
   "Roda no aparelho",
   "Grátis; Pro única",
   "Sem conta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "Preço",
    "value": "Grátis + Pro",
    "tone": "emerald"
   },
   {
    "label": "Licença",
    "value": "Código fechado",
    "tone": "slate"
   },
   {
    "label": "Versão",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "title": "Pocketbotレビュー：iPhoneとiPadで使えるプライベートAIチャット",
  "highlights": [
   "端末上で動作",
   "無料版と買い切りPro",
   "アカウント不要"
  ],
  "facts": [
   {
    "label": "対応",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "価格",
    "value": "無料＋Pro",
    "tone": "emerald"
   },
   {
    "label": "ライセンス",
    "value": "クローズド",
    "tone": "slate"
   },
   {
    "label": "バージョン",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "title": "Pocketbot评测：iPhone和iPad上的私密AI聊天应用",
  "highlights": [
   "在设备上运行",
   "免费版，Pro一次买断",
   "无需账号"
  ],
  "facts": [
   {
    "label": "平台",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "价格",
    "value": "免费＋Pro",
    "tone": "emerald"
   },
   {
    "label": "许可证",
    "value": "闭源",
    "tone": "slate"
   },
   {
    "label": "版本",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "title": "مراجعة Pocketbot: دردشة ذكاء اصطناعي خاصة على iPhone و iPad",
  "highlights": [
   "يعمل على الجهاز",
   "مجاني، ثم Pro لمرة واحدة",
   "بلا حساب"
  ],
  "facts": [
   {
    "label": "المنصة",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "السعر",
    "value": "مجاني + Pro",
    "tone": "emerald"
   },
   {
    "label": "الترخيص",
    "value": "مغلق المصدر",
    "tone": "slate"
   },
   {
    "label": "الإصدار",
    "value": "1.1",
    "tone": "amber"
   }
  ],
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "title": "Pocketbot 리뷰: iPhone과 iPad용 비공개 AI 채팅",
  "highlights": [
   "기기에서 실행",
   "무료, Pro는 일회성",
   "계정 불필요"
  ],
  "facts": [
   {
    "label": "플랫폼",
    "value": "iPhone, iPad",
    "tone": "slate"
   },
   {
    "label": "가격",
    "value": "무료 + Pro",
    "tone": "emerald"
   },
   {
    "label": "라이선스",
    "value": "비공개 소스",
    "tone": "slate"
   },
   {
    "label": "버전",
    "value": "1.1",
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
    const webpPath = path.join(IMAGES_DIR, `pocketbot-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pocketbot-review-hero-${lang}.png`)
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
