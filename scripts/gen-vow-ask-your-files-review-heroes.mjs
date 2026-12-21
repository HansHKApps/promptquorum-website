#!/usr/bin/env node
// Hero generator for vow-ask-your-files-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/vow-ask-your-files.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  "en": {
    "title": "Vow Ask Your Files Review: Local Document Search for Windows",
    "highlights": [
      "Cited passages from your files",
      "Search runs on your PC",
      "Free tier for Windows"
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "title": "Vow Ask Your Files im Test-Überblick: Lokale Dokumentsuche für Windows",
    "highlights": [
      "Zitate aus eigenen Dateien",
      "Suche läuft auf dem PC",
      "Gratisstufe für Windows"
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "fr": {
    "title": "Vow Ask Your Files : recherche locale de documents sous Windows",
    "highlights": [
      "Des passages cités de vos fichiers",
      "Recherche sur votre PC",
      "Offre gratuite sous Windows"
    ],
    "footer": "Guide PromptQuorum"
  },
  "es": {
    "title": "Reseña de Vow Ask Your Files: búsqueda local de documentos en Windows",
    "highlights": [
      "Citas de tus propios archivos",
      "La búsqueda corre en tu PC",
      "Plan gratis para Windows"
    ],
    "footer": "Guía de PromptQuorum"
  },
  "pt": {
    "title": "Análise do Vow Ask Your Files: busca local em documentos no Windows",
    "highlights": [
      "Trechos citados dos seus arquivos",
      "A busca roda no seu PC",
      "Plano grátis para Windows"
    ],
    "footer": "Guia PromptQuorum"
  },
  "ja": {
    "title": "Vow Ask Your Filesレビュー：Windows向けローカル文書検索",
    "highlights": [
      "ファイルから引用表示",
      "検索はPC上で実行",
      "Windows無料枠あり"
    ],
    "footer": "PromptQuorumガイド"
  },
  "zh": {
    "title": "Vow Ask Your Files评测：Windows本地文档搜索工具",
    "highlights": [
      "引用自己文件的原文",
      "搜索在本机运行",
      "Windows免费版"
    ],
    "footer": "PromptQuorum 指南"
  },
  "ar": {
    "title": "مراجعة Vow Ask Your Files: البحث المحلي في المستندات على Windows",
    "highlights": [
      "مقاطع مقتبسة من ملفاتك",
      "البحث على حاسوبك",
      "خطة مجانية على Windows"
    ],
    "footer": "دليل PromptQuorum"
  },
  "ko": {
    "title": "Vow Ask Your Files 리뷰: Windows용 로컬 문서 검색",
    "highlights": [
      "내 파일의 구절 인용",
      "검색은 PC에서 실행",
      "Windows 무료 버전"
    ],
    "footer": "PromptQuorum 가이드"
  }
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `vow-ask-your-files-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `vow-ask-your-files-review-hero-${lang}.png`)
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
