#!/usr/bin/env node
// Hero generator for writeopia-review (all 9 locales): title + 3 highlights + facts from apps/writeopia.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Writeopia Review: Open-Source Notes Editor",
  [
   "Desktop for macOS, Windows, Linux",
   "AI via local runner, per maker",
   "AGPL-3.0, free beta"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Desktop",
   "Free beta",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Writeopia Test: Open-Source-Notizeditor",
  [
   "Desktop für macOS, Windows, Linux",
   "KI über lokalen Runner, laut Hersteller",
   "AGPL-3.0, Gratis-Beta"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Desktop",
   "Gratis-Beta",
   "AGPL-3.0"
  ],
  "PromptQuorum Ratgeber"
 ],
 "es": [
  "Reseña de Writeopia: editor de notas abierto",
  [
   "Escritorio: macOS, Windows, Linux",
   "IA con ejecutor local, según el desarrollador",
   "AGPL-3.0, beta gratuita"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Escritorio",
   "Beta gratis",
   "AGPL-3.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Test de Writeopia : éditeur de notes ouvert",
  [
   "Bureau : macOS, Windows, Linux",
   "IA via lanceur local, selon l’éditeur",
   "AGPL-3.0, bêta gratuite"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Bureau",
   "Bêta gratuite",
   "AGPL-3.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "Writeopia レビュー：OSSノートエディタ",
  [
   "デスクトップ向け",
   "AIはローカル実行（開発元）",
   "AGPL-3.0、無料ベータ"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "デスクトップ",
   "無料ベータ",
   "AGPL-3.0"
  ],
  "PromptQuorum ガイド"
 ],
 "zh": [
  "Writeopia 评测：开源笔记编辑器",
  [
   "支持桌面端",
   "AI 本地运行（据开发者）",
   "AGPL-3.0，免费测试版"
  ],
  [
   "平台",
   "价格",
   "许可",
   "版本"
  ],
  [
   "桌面版",
   "免费测试版",
   "AGPL-3.0"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "Análise do Writeopia: editor de notas aberto",
  [
   "Desktop: macOS, Windows, Linux",
   "IA com executor local, segundo o desenvolvedor",
   "AGPL-3.0, beta grátis"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Desktop",
   "Beta grátis",
   "AGPL-3.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة Writeopia: محرّر ملاحظات مفتوح المصدر",
  [
   "ماك وويندوز ولينكس",
   "ذكاء محلي عبر مشغّل، بحسب المطوّر",
   "نسخة تجريبية مجانية، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "سطح المكتب",
   "تجريبي مجاني",
   "AGPL-3.0"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "Writeopia 리뷰: 오픈소스 노트앱",
  [
   "데스크톱 앱 지원",
   "로컬 AI(개발사 설명)",
   "AGPL-3.0, 무료 베타"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "데스크톱",
   "무료 베타",
   "AGPL-3.0"
  ],
  "PromptQuorum 가이드"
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
        { label: labels[3], value: 'alpha47', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `writeopia-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `writeopia-review-hero-${lang}.png`)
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
