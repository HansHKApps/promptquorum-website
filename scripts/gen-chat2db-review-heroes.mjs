#!/usr/bin/env node
// Hero generator for chat2db-review (all 9 locales): title + 3 highlights + facts from apps/chat2db.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Chat2DB Review: AI Database Client and SQL Workspace",
  [
   "40+ databases, one client",
   "SQL editor with AI help",
   "Bring your own AI model"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community free",
   "Source-available"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Chat2DB Test: KI-Datenbank-Client und SQL",
  [
   "Über 40 Datenbanken",
   "SQL-Editor mit KI-Hilfe",
   "Eigenes KI-Modell nutzen"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community kostenlos",
   "Quelloffen mit Auflagen"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Chat2DB: cliente de bases de datos con IA",
  [
   "Más de 40 bases de datos",
   "Editor SQL con ayuda de IA",
   "Trae tu propio modelo"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community gratis",
   "Código disponible"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Chat2DB : client de bases de données IA",
  [
   "Plus de 40 bases de données",
   "Éditeur SQL avec aide IA",
   "Votre propre modèle d’IA"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community gratuite",
   "Code source disponible"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Chat2DBレビュー：AI対応DBクライアント",
  [
   "40以上のDBに対応",
   "AI支援つきSQLエディター",
   "AIモデルは自分で接続"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS・Windows・Linux・Docker",
   "Community版は無料",
   "ソース公開型"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Chat2DB 评测：AI 数据库客户端",
  [
   "支持 40 多种数据库",
   "带 AI 辅助的 SQL 编辑器",
   "自带 AI 模型"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community 免费",
   "源码可用"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Chat2DB: cliente de bancos de dados com IA",
  [
   "Mais de 40 bancos de dados",
   "Editor SQL com ajuda de IA",
   "Traga seu próprio modelo"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community grátis",
   "Código disponível"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Chat2DB: عميل قواعد بيانات بالذكاء الاصطناعي",
  [
   "أكثر من 40 قاعدة بيانات",
   "محرر SQL بمساعدة الذكاء الاصطناعي",
   "اربط نموذجك الخاص"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community مجانية",
   "شيفرة متاحة"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Chat2DB 리뷰: AI 데이터베이스 클라이언트",
  [
   "40개 이상의 DB 지원",
   "AI 도움을 받는 SQL 편집기",
   "AI 모델은 직접 연결"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux · Docker",
   "Community 무료",
   "소스 공개형"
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
        { label: labels[3], value: '5.3.8', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `chat2db-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `chat2db-review-hero-${lang}.png`)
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
