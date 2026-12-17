#!/usr/bin/env node
// Hero generator for nosignal-ai-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/nosignal-ai.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3488  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3488'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
 "en": {
  "title": "NoSignal AI Review: Offline AI Chatbot on a USB Stick",
  "highlights": [
   "Offline local AI on a stick",
   "Windows, Mac, Linux",
   "US maps and manuals"
  ],
  "facts": [
   {
    "label": "Platform",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "Price",
    "value": "$29.99 · US only",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "Models",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "title": "NoSignal AI Test: Offline-KI-Chatbot auf einem USB-Stick",
  "highlights": [
   "Lokale KI offline vom Stick",
   "Windows, Mac, Linux",
   "US-Karten und Handbücher"
  ],
  "facts": [
   {
    "label": "Plattform",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "Preis",
    "value": "29,99 $ · nur USA",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "Modelle",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "title": "Test de NoSignal AI : un chatbot IA hors ligne sur clé USB",
  "highlights": [
   "IA locale hors ligne sur clé",
   "Windows, Mac, Linux",
   "Cartes et manuels américains"
  ],
  "facts": [
   {
    "label": "Plateforme",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "Prix",
    "value": "29,99 $ · États-Unis",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "Modèles",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "title": "NoSignal AI: chatbot de IA sin conexión en una memoria USB",
  "highlights": [
   "IA local sin conexión en USB",
   "Windows, Mac, Linux",
   "Mapas y manuales de EE. UU."
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "Precio",
    "value": "29,99 $ · solo EE. UU.",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "Modelos",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "Guía PromptQuorum"
 },
 "pt": {
  "title": "NoSignal AI: chatbot de IA offline em um pendrive",
  "highlights": [
   "IA local offline no pendrive",
   "Windows, Mac, Linux",
   "Mapas e manuais dos EUA"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "Preço",
    "value": "US$ 29,99 · só EUA",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "Modelos",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "title": "NoSignal AIレビュー：USBで動くオフラインAIチャット",
  "highlights": [
   "USBでオフラインのローカルAI",
   "Windows・Mac・Linux",
   "米国の地図と資料"
  ],
  "facts": [
   {
    "label": "対応環境",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "価格",
    "value": "$29.99 · 米国限定",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "モデル",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "title": "NoSignal AI 评测：装在 U 盘里的离线 AI 聊天机器人",
  "highlights": [
   "U盘里的离线本地AI",
   "Windows、Mac、Linux",
   "美国地图和手册"
  ],
  "facts": [
   {
    "label": "平台",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "价格",
    "value": "$29.99 · 仅限美国",
    "tone": "emerald"
   },
   {
    "label": "内存",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "模型",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "title": "مراجعة NoSignal AI: روبوت دردشة دون اتصال على فلاشة USB",
  "highlights": [
   "ذكاء اصطناعي محلي دون اتصال",
   "Windows وMac وLinux",
   "خرائط وأدلة أمريكية"
  ],
  "facts": [
   {
    "label": "المنصة",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "السعر",
    "value": "$29.99 · أمريكا فقط",
    "tone": "emerald"
   },
   {
    "label": "الذاكرة",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "النماذج",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "title": "NoSignal AI 리뷰: USB에 담긴 오프라인 AI 챗봇",
  "highlights": [
   "USB로 쓰는 오프라인 로컬 AI",
   "Windows, Mac, Linux",
   "미국 지도와 매뉴얼"
  ],
  "facts": [
   {
    "label": "플랫폼",
    "value": "Windows, Mac, Linux",
    "tone": "slate"
   },
   {
    "label": "가격",
    "value": "$29.99 · 미국 한정",
    "tone": "emerald"
   },
   {
    "label": "RAM",
    "value": "8 GB+",
    "tone": "amber"
   },
   {
    "label": "모델",
    "value": "Qwen3.5 4B / 9B",
    "tone": "slate"
   }
  ],
  "footer": "PromptQuorum 가이드"
 }
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `nosignal-ai-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `nosignal-ai-review-hero-${lang}.png`)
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
