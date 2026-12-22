#!/usr/bin/env node
// Hero generator for turnstone-review (all 9 locales): title + 3 highlights + facts from apps/turnstone.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Turnstone Review: Agents on Your Own AI",
  [
   "Mac and Windows apps",
   "Ollama for local models",
   "Free with your own AI"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows",
   "Free",
   "Proprietary"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Turnstone Test: Agenten mit eigener KI",
  [
   "Apps für Mac und Windows",
   "Ollama für lokale Modelle",
   "Gratis mit eigener KI"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows",
   "Gratis",
   "Proprietär"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Turnstone: agentes con tu IA",
  [
   "Apps para Mac y Windows",
   "Ollama para modelos locales",
   "Gratis con tu propia IA"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Windows",
   "Gratis",
   "Propietaria"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Turnstone : agents avec votre IA",
  [
   "Applis Mac et Windows",
   "Ollama pour les modèles locaux",
   "Gratuit avec votre IA"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Windows",
   "Gratuit",
   "Propriétaire"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Turnstoneレビュー：自分のAIで動くエージェント",
  [
   "MacとWindowsのアプリ",
   "ローカルはOllamaで",
   "自分のAIがあれば無料"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac・Windows",
   "無料",
   "非公開"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Turnstone 评测：用自有 AI 的智能体",
  [
   "Mac 和 Windows 应用",
   "本地模型用 Ollama",
   "自有 AI 即可免费"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows",
   "免费",
   "专有"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Turnstone: agentes com sua IA",
  [
   "Apps para Mac e Windows",
   "Ollama para modelos locais",
   "Grátis com sua própria IA"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Windows",
   "Grátis",
   "Proprietária"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Turnstone: وكلاء بذكائك",
  [
   "تطبيق لسطح المكتب",
   "Ollama للنماذج المحلية",
   "مجاني مع ذكائك الخاص"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows",
   "مجاني",
   "مملوك"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Turnstone 리뷰: 내 AI로 돌리는 에이전트",
  [
   "Mac·Windows 앱",
   "로컬 모델은 Ollama로",
   "내 AI가 있으면 무료"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac·Windows",
   "무료",
   "독점"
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
        { label: labels[3], value: "0.92.7", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `turnstone-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `turnstone-review-hero-${lang}.png`)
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
