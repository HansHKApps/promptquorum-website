#!/usr/bin/env node
// Hero generator for row-bot-review (all 9 locales): title + 3 highlights + facts from apps/row-bot.ts.
// Needs the dev server: npx next dev --webpack --port 3484  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3484'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Row-Bot Review: Local AI Assistant",
  [
   "Memory, workflows, approvals",
   "Ollama or hosted models",
   "Open source, formerly Thoth"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Desktop · Docker · Web",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Row-Bot im Test: Lokaler KI-Assistent",
  [
   "Gedächtnis, Workflows, Freigaben",
   "Ollama oder Cloud-Modelle",
   "Quelloffen, früher Thoth"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Desktop · Docker · Web",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Row-Bot: asistente de IA local",
  [
   "Memoria, flujos y aprobaciones",
   "Ollama o modelos alojados",
   "Código abierto, antes Thoth"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Escritorio · Docker · Web",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Row-Bot : assistant IA local",
  [
   "Mémoire, workflows, validations",
   "Ollama ou modèles hébergés",
   "Open source, ex-Thoth"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Bureau · Docker · Web",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Row-Botレビュー",
  [
   "記憶・ワークフロー・承認",
   "Ollamaやホスト型に対応",
   "OSS、旧Thoth"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "デスクトップ・Docker・Web",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Row-Bot 评测：本地 AI 助手",
  [
   "记忆、工作流、审批",
   "支持 Ollama 或托管模型",
   "开源，原名 Thoth"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "桌面 · Docker · Web",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Row-Bot: assistente de IA local",
  [
   "Memória, fluxos e aprovações",
   "Ollama ou modelos hospedados",
   "Código aberto, antes Thoth"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Desktop · Docker · Web",
   "Gratuito",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Row-Bot: مساعد ذكاء محلي",
  [
   "ذاكرة وسير عمل وموافقات",
   "Ollama أو نماذج مستضافة",
   "مفتوح المصدر، سابقًا Thoth"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "سطح المكتب · Docker · ويب",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Row-Bot 리뷰: 로컬 AI",
  [
   "기억, 워크플로, 승인",
   "Ollama 또는 호스팅 모델",
   "오픈소스, 구 Thoth"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "데스크톱·Docker·웹",
   "무료",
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
        { label: labels[3], value: '5.5.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `row-bot-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `row-bot-review-hero-${lang}.png`)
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
