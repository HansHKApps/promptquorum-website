#!/usr/bin/env node
// Hero generator for affine-review (all 9 locales): title + 3 highlights + facts from apps/affine.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "AFFiNE Review: Local-First Docs and Whiteboards",
  [
   "Docs, canvas and databases",
   "Local-first workspace",
   "AI runs in the cloud"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux · Mobile",
   "Free local use",
   "MIT editor"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "AFFiNE Test: Dokumente und Whiteboards",
  [
   "Dokumente, Canvas, Datenbanken",
   "Local-First-Arbeitsbereich",
   "KI läuft in der Cloud"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux · Mobil",
   "Lokal kostenlos",
   "MIT-Editor"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "AFFiNE: documentos y pizarras local-first",
  [
   "Documentos, lienzo y bases",
   "Espacio local-first",
   "La IA corre en la nube"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux · móvil",
   "Local gratis",
   "Editor MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "AFFiNE : documents et tableaux blancs",
  [
   "Documents, canevas, bases",
   "Espace local-first",
   "IA dans le cloud"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux · mobile",
   "Local gratuit",
   "Éditeur MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "AFFiNEレビュー：文書とホワイトボード",
  [
   "文書・キャンバス・DB",
   "ローカルファースト",
   "AIはクラウド経由"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS・Windows・Linux・モバイル",
   "ローカルは無料",
   "エディタはMIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "AFFiNE 评测：文档与白板",
  [
   "文档、画布、数据库",
   "本地优先工作区",
   "AI 在云端运行"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux · 移动",
   "本地免费",
   "编辑器 MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "AFFiNE: documentos e quadros brancos",
  [
   "Documentos, tela e bancos",
   "Espaço local-first",
   "IA roda na nuvem"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux · celular",
   "Local grátis",
   "Editor MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة AFFiNE: مستندات ولوحات بيضاء",
  [
   "مستندات ولوحة وقواعد بيانات",
   "مساحة تبدأ من جهازك",
   "الذكاء الاصطناعي سحابي"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux · جوال",
   "المحلي مجاني",
   "محرر MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "AFFiNE 리뷰: 문서와 화이트보드",
  [
   "문서·캔버스·데이터베이스",
   "로컬 우선 워크스페이스",
   "AI는 클라우드에서"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux · 모바일",
   "로컬 무료",
   "편집기 MIT"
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
        { label: labels[3], value: '0.27.4', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `affine-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `affine-review-hero-${lang}.png`)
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
