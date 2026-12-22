#!/usr/bin/env node
// Hero generator for thunai-edge-review (all 9 locales): title + 3 highlights + facts from apps/thunai-edge.ts.
// Needs the dev server: npx next dev --webpack --port 3485  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3485'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Thunai Edge Review:|Calls Without a Bot",
  [
   "Records calls, no meeting bot",
   "Local, cloud or hybrid AI",
   "Free to install, Mac and Windows"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows",
   "Free install",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Thunai Edge im Test:|Anrufe ohne Bot",
  [
   "Aufzeichnung ohne Meeting-Bot",
   "Lokale, Cloud- oder Hybrid-KI",
   "Kostenlos installierbar, Mac und Windows"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows",
   "Kostenlos installierbar",
   "Closed Source"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Thunai Edge:|Llamadas sin bot",
  [
   "Graba sin bot de reuniones",
   "IA local, en la nube o híbrida",
   "Gratis de instalar, Mac y Windows"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Windows",
   "Instalación gratis",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Thunai Edge :|appels sans robot",
  [
   "Enregistre sans robot de réunion",
   "IA locale, cloud ou hybride",
   "Installation gratuite, Mac et Windows"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Windows",
   "Installation gratuite",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Thunai Edgeレビュー：|ボット不要の通話録音",
  [
   "ボットなしで通話録音",
   "ローカルもクラウドも選べる",
   "無料でインストール可能"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac、Windows",
   "無料インストール",
   "クローズドソース"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Thunai Edge 评测：|无需机器人录通话",
  [
   "无需机器人录制通话",
   "本地、云端或混合 AI",
   "可免费安装的桌面应用"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows",
   "免费安装",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Thunai Edge:|chamadas sem bot",
  [
   "Grava sem bot de reunião",
   "IA local, em nuvem ou híbrida",
   "Grátis de instalar, Mac e Windows"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Windows",
   "Instalação grátis",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Thunai Edge:|مكالمات بلا بوت",
  [
   "تسجيل بلا بوت اجتماعات",
   "ذكاء محلي أو سحابي أو هجين",
   "تثبيت مجاني، Mac وWindows"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows",
   "تثبيت مجاني",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Thunai Edge 리뷰:|봇 없는 통화 녹음",
  [
   "봇 없이 통화 녹음",
   "로컬·클라우드·하이브리드 AI",
   "무료로 설치 가능"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac, Windows",
   "무료 설치",
   "비공개 소스"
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
        { label: labels[3], value: "1.0.3", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `thunai-edge-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `thunai-edge-review-hero-${lang}.png`)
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
