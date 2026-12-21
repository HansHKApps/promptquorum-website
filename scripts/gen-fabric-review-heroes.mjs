#!/usr/bin/env node
// Hero generator for fabric-review (all 9 locales): title + 3 highlights + facts from apps/fabric.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Fabric Review: AI Prompt Patterns in Your Terminal",
  [
   "Reusable prompt patterns",
   "Ollama and LM Studio support",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Fabric Test: KI-Prompt-Muster direkt im Terminal",
  [
   "Wiederverwendbare Prompt-Muster",
   "Ollama und LM Studio",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test Fabric : des modèles de prompts au terminal",
  [
   "Prompts réutilisables",
   "Compatible Ollama et LM Studio",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Análisis de Fabric: prompts de IA en tu terminal",
  [
   "Prompts reutilizables",
   "Funciona con Ollama y LM Studio",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · macOS · Linux",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Fabric: prompts de IA no seu terminal",
  [
   "Prompts reutilizáveis",
   "Funciona com Ollama e LM Studio",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · macOS · Linux",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Fabricレビュー：ターミナルで使えるAIプロンプト集",
  [
   "再利用できるプロンプト",
   "OllamaとLM Studio対応",
   "オープンソース（MIT）"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · macOS · Linux",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Fabric 评测：在终端里复用 AI 提示词的开源命令行工具",
  [
   "可复用的提示词模式",
   "支持 Ollama 和 LM Studio",
   "开源，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · macOS · Linux",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Fabric: أنماط أوامر ذكاء اصطناعي جاهزة للطرفية",
  [
   "أوامر قابلة لإعادة الاستخدام",
   "يدعم النماذج المحلية",
   "مفتوح المصدر، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Windows · macOS · Linux",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Fabric 리뷰: 터미널용 AI 프롬프트 패턴 도구",
  [
   "재사용 가능한 프롬프트",
   "Ollama·LM Studio 지원",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · macOS · Linux",
   "무료",
   "MIT"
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
        { label: labels[3], value: '1.4.622', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `fabric-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `fabric-review-hero-${lang}.png`)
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
