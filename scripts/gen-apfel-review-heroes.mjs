#!/usr/bin/env node
// Hero generator for apfel-review (all 9 locales): title + 3 highlights + facts from apps/apfel.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "apfel Review: Mac AI in the Terminal",
  [
   "Apple’s on-device model",
   "CLI and local API server",
   "Free, MIT licence"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS 26+",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "apfel Test: Mac-KI im Terminal",
  [
   "Apples Modell auf dem Gerät",
   "CLI und lokaler API-Server",
   "Kostenlos, MIT-Lizenz"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS 26+",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de apfel: IA del Mac en la terminal",
  [
   "Modelo de Apple en el equipo",
   "CLI y servidor de API local",
   "Gratis, licencia MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS 26+",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’apfel : IA du Mac en terminal",
  [
   "Modèle d’Apple sur l’appareil",
   "CLI et serveur d’API local",
   "Gratuit, licence MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS 26+",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "apfelレビュー",
  [
   "Apple内蔵のAIモデル",
   "CLIとローカルAPIサーバー",
   "無料、MITライセンス"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS 26+",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "apfel 评测",
  [
   "Apple 设备端模型",
   "命令行与本地 API 服务器",
   "免费，MIT 许可"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS 26+",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do apfel: IA do Mac no terminal",
  [
   "Modelo da Apple no dispositivo",
   "CLI e servidor de API local",
   "Grátis, licença MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS 26+",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة apfel",
  [
   "نموذج Apple على جهازك",
   "أداة سطر أوامر وخادم محلي",
   "مجاني بترخيص MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS 26+",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "apfel 리뷰",
  [
   "Apple 내장 AI 모델",
   "명령줄과 로컬 API 서버",
   "무료, MIT 라이선스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS 26+",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "1.20.0", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `apfel-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `apfel-review-hero-${lang}.png`)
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
