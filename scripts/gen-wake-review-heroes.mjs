#!/usr/bin/env node
// Hero generator for wake-review (all 9 locales): title + 3 highlights + facts from apps/wake.ts.
// Needs the dev server: npx next dev --webpack --port 3593  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3593'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Wake Review: Search Your Coding-Agent Sessions",
  [
   "Search Claude Code and Codex history",
   "Resume sessions in your terminal",
   "Open source, MIT, no AI model"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Free, open source",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Wake Test: Coding-Agent-Sitzungen durchsuchen",
  [
   "Claude-Code- und Codex-Verlauf suchen",
   "Sitzungen im Terminal fortsetzen",
   "Open Source, MIT, kein KI-Modell"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Kostenlos, Open Source",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Wake: busca tus sesiones de agentes de código",
  [
   "Busca historial de Claude Code y Codex",
   "Reanuda sesiones en la terminal",
   "Código abierto, MIT, sin modelo"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux",
   "Gratis, código abierto",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Wake : chercher vos sessions d’agents de code",
  [
   "Cherchez l’historique Claude Code, Codex",
   "Reprenez les sessions au terminal",
   "Open source, MIT, sans modèle d’IA"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuit, open source",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Wake：エージェント履歴をローカル検索",
  [
   "エージェント履歴を検索",
   "ターミナルでセッションを再開",
   "オープンソース、MIT、AIモデルなし"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS · Windows · Linux",
   "無料・オープンソース",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Wake 评测：搜索编程智能体会话",
  [
   "搜索智能体会话历史",
   "在终端恢复会话",
   "开源，MIT，不含 AI 模型"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux",
   "免费，开源",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Wake: busque sessões de agentes de código",
  [
   "Busque histórico do Claude Code, Codex",
   "Retome sessões no terminal",
   "Código aberto, MIT, sem modelo de IA"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux",
   "Grátis, código aberto",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Wake: بحث جلسات وكلاء البرمجة",
  [
   "ابحث في سجل جلسات وكلاء البرمجة",
   "استأنف الجلسات في الطرفية",
   "مفتوح المصدر وبلا نموذج ذكاء اصطناعي"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux",
   "مجاني، مفتوح المصدر",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Wake 리뷰: 코딩 에이전트 세션 검색",
  [
   "에이전트 세션 기록 검색",
   "터미널에서 세션 재개",
   "오픈소스, MIT, AI 모델 없음"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux",
   "무료, 오픈소스",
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
        { label: labels[3], value: '0.11.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `wake-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `wake-review-hero-${lang}.png`)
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
