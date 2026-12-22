#!/usr/bin/env node
// Hero generator for miosub-review (all 9 locales): title + 3 highlights + facts from apps/miosub.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "MioSub Review: AI Subtitle Editor",
  [
   "Translates via Gemini API",
   "Local Whisper optional",
   "No update since July"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Free",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "MioSub im Test: KI-Untertitel-Editor",
  [
   "Übersetzung über Gemini-API",
   "Whisper optional lokal",
   "Kein Update seit Juli"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Kostenlos",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "MioSub: editor de subtítulos con IA",
  [
   "Traduce con la API de Gemini",
   "Whisper local opcional",
   "Sin novedades desde julio"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win · Mac · Linux",
   "Gratis",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "MioSub : sous-titres par IA",
  [
   "Traduction via l’API Gemini",
   "Whisper local en option",
   "Aucune mise à jour depuis juillet"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Gratuit",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "MioSubレビュー：AI字幕",
  [
   "翻訳はGemini API",
   "Whisperはローカルも可",
   "7月以降更新なし"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Win・Mac・Linux",
   "無料",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "MioSub 评测：AI 字幕编辑器",
  [
   "用 Gemini API 翻译",
   "Whisper 可本地运行",
   "7 月后无更新"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win · Mac · Linux",
   "免费",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "MioSub: editor de legendas com IA",
  [
   "Traduz pela API do Gemini",
   "Whisper local opcional",
   "Sem atualização desde julho"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win · Mac · Linux",
   "Grátis",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة MioSub: محرر ترجمات ذكي",
  [
   "الترجمة عبر واجهة Gemini",
   "Whisper المحلي اختياري",
   "لا تحديث منذ يوليو"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Win · Mac · Linux",
   "مجاني",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "MioSub 리뷰: AI 자막 편집기",
  [
   "번역은 Gemini API",
   "Whisper 로컬 선택",
   "7월 이후 업데이트 없음"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win · Mac · Linux",
   "무료",
   "AGPL-3.0"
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
        { label: labels[3], value: '3.1.9', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `miosub-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `miosub-review-hero-${lang}.png`)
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
