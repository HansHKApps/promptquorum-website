#!/usr/bin/env node
// Hero generator for silverbullet-review (all 9 locales): title + 3 highlights + facts from apps/silverbullet.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "SilverBullet Review:|Markdown Notes, Local Search",
  [
   "Markdown files you control",
   "Optional local semantic search",
   "Server MIT, Desktop free"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Freemium",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "SilverBullet im Test:|Markdown, lokale Suche",
  [
   "Markdown-Dateien in Ihrer Hand",
   "Lokale semantische Suche optional",
   "Server MIT, Desktop gratis"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Freemium",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de SilverBullet:|Markdown y búsqueda local",
  [
   "Archivos Markdown bajo tu control",
   "Búsqueda semántica local opcional",
   "Servidor MIT, Desktop gratis"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win, macOS, Linux",
   "Freemium",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de SilverBullet :|Markdown, recherche locale",
  [
   "Fichiers Markdown sous contrôle",
   "Recherche sémantique locale en option",
   "Serveur MIT, Desktop gratuit"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Freemium",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "SilverBulletレビュー：|Markdownとローカル検索",
  [
   "自分で管理するMarkdown",
   "ローカルのセマンティック検索は任意",
   "サーバーはMIT、Desktopは無料"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Win・Mac・Linux",
   "フリーミアム",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "SilverBullet 评测：|Markdown 与本地搜索",
  [
   "Markdown 文件由你掌控",
   "可选本地语义搜索",
   "服务器 MIT，桌面端免费"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win、macOS、Linux",
   "免费增值",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do SilverBullet:|Markdown e busca local",
  [
   "Arquivos Markdown sob seu controle",
   "Busca semântica local opcional",
   "Servidor MIT, Desktop grátis"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win, macOS, Linux",
   "Freemium",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة SilverBullet:|Markdown وبحث محلي",
  [
   "ملفات Markdown تحت سيطرتك",
   "بحث دلالي محلي اختياري",
   "الخادم MIT وسطح المكتب مجاني"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ويندوز وماك ولينكس",
   "فريميوم",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "SilverBullet 리뷰:|Markdown과 로컬 검색",
  [
   "내가 관리하는 Markdown 파일",
   "선택형 로컬 시맨틱 검색",
   "서버 MIT, 데스크톱 무료"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win·Mac·Linux",
   "프리미엄",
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
        { label: labels[3], value: "3.0.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `silverbullet-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `silverbullet-review-hero-${lang}.png`)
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
