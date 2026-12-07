#!/usr/bin/env node
// Hero generator for chocky-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/chocky.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3464  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3464'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
 "en": {
  "title": "Chocky Review: Offline Local AI Assistant for iPhone and Mac",
  "highlights": [
   "Model built into the download",
   "Answers offline at install",
   "$0.99 once, no account"
  ],
  "facts": [
   {
    "label": "Platform",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "Price",
    "value": "$0.99 once",
    "tone": "emerald"
   },
   {
    "label": "License",
    "value": "Closed source",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum Guide"
 },
 "de": {
  "title": "Chocky Rezension: Offline-Assistent mit lokaler KI für iPhone und Mac",
  "highlights": [
   "Modell im Download",
   "Offline ab Installation",
   "0,99 $ einmalig, kein Konto"
  ],
  "facts": [
   {
    "label": "Plattform",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "Preis",
    "value": "0,99 $ einmalig",
    "tone": "emerald"
   },
   {
    "label": "Lizenz",
    "value": "Geschlossen",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum-Leitfaden"
 },
 "fr": {
  "title": "Test de Chocky : assistant hors ligne à IA locale pour iPhone et Mac",
  "highlights": [
   "Modèle dans le téléchargement",
   "Répond hors ligne dès l’installation",
   "0,99 $ une fois, sans compte"
  ],
  "facts": [
   {
    "label": "Plateforme",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "Prix",
    "value": "0,99 $ une fois",
    "tone": "emerald"
   },
   {
    "label": "Licence",
    "value": "Code fermé",
    "tone": "slate"
   },
   {
    "label": "Version",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "Guide PromptQuorum"
 },
 "es": {
  "title": "Reseña de Chocky: asistente de IA local sin conexión para iPhone y Mac",
  "highlights": [
   "Modelo en la descarga",
   "Responde sin conexión al instalar",
   "0,99 $ una vez, sin cuenta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "Precio",
    "value": "0,99 $ una vez",
    "tone": "emerald"
   },
   {
    "label": "Licencia",
    "value": "Código cerrado",
    "tone": "slate"
   },
   {
    "label": "Versión",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "Guía de PromptQuorum"
 },
 "pt": {
  "title": "Análise do Chocky: assistente de IA local offline para iPhone e Mac",
  "highlights": [
   "Modelo dentro do download",
   "Responde offline ao instalar",
   "US$ 0,99 uma vez, sem conta"
  ],
  "facts": [
   {
    "label": "Plataforma",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "Preço",
    "value": "US$ 0,99 uma vez",
    "tone": "emerald"
   },
   {
    "label": "Licença",
    "value": "Código fechado",
    "tone": "slate"
   },
   {
    "label": "Versão",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "Guia PromptQuorum"
 },
 "ja": {
  "title": "Chockyレビュー：オフライン対応のローカルAIアシスタント",
  "highlights": [
   "モデルをダウンロードに内蔵",
   "インストール直後からオフライン",
   "0.99ドル買い切り、アカウント不要"
  ],
  "facts": [
   {
    "label": "対応",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "価格",
    "value": "0.99ドル買い切り",
    "tone": "emerald"
   },
   {
    "label": "ライセンス",
    "value": "クローズド",
    "tone": "slate"
   },
   {
    "label": "バージョン",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorumガイド"
 },
 "zh": {
  "title": "Chocky评测：iPhone和Mac上内置本地AI模型的离线助手",
  "highlights": [
   "模型内置于下载包",
   "安装后即可离线回答",
   "0.99美元买断，无需账号"
  ],
  "facts": [
   {
    "label": "平台",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "价格",
    "value": "0.99美元买断",
    "tone": "emerald"
   },
   {
    "label": "许可证",
    "value": "闭源",
    "tone": "slate"
   },
   {
    "label": "版本",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "PromptQuorum 指南"
 },
 "ar": {
  "title": "مراجعة Chocky: مساعد ذكاء اصطناعي محلي على iPhone و Mac",
  "highlights": [
   "النموذج مدمج في التنزيل",
   "يجيب دون اتصال بعد التثبيت",
   "0.99 دولار لمرة واحدة، بلا حساب"
  ],
  "facts": [
   {
    "label": "المنصة",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "السعر",
    "value": "0.99 دولار لمرة واحدة",
    "tone": "emerald"
   },
   {
    "label": "الترخيص",
    "value": "مغلق المصدر",
    "tone": "slate"
   },
   {
    "label": "الإصدار",
    "value": "1.2",
    "tone": "amber"
   }
  ],
  "footer": "دليل PromptQuorum"
 },
 "ko": {
  "title": "Chocky 리뷰: iPhone과 Mac용 오프라인 로컬 AI 어시스턴트",
  "highlights": [
   "모델이 다운로드에 내장",
   "설치 직후 오프라인 답변",
   "0.99달러 일회성, 계정 불필요"
  ],
  "facts": [
   {
    "label": "플랫폼",
    "value": "iPhone, iPad, Mac",
    "tone": "slate"
   },
   {
    "label": "가격",
    "value": "0.99달러 일회성",
    "tone": "emerald"
   },
   {
    "label": "라이선스",
    "value": "비공개 소스",
    "tone": "slate"
   },
   {
    "label": "버전",
    "value": "1.2",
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
    const webpPath = path.join(IMAGES_DIR, `chocky-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `chocky-review-hero-${lang}.png`)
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
