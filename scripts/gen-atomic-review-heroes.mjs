#!/usr/bin/env node
// Hero generator for atomic-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/atomic.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3455  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3455'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "Atomic Review: Knowledge Base With a Local AI Option", "highlights": ["Open-source knowledge base", "Cloud AI is the default", "Local option: Ollama"], "facts": [{"label": "Platform", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "Price", "value": "Free + paid cloud", "tone": "emerald"}, {"label": "License", "value": "MIT", "tone": "slate"}, {"label": "Version", "value": "1.46.0", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "Atomic Review: Wissensdatenbank, auch mit lokaler KI", "highlights": ["Quelloffene Wissensdatenbank", "Standard: Cloud-KI", "Lokale Option: Ollama"], "facts": [{"label": "Plattform", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "Preis", "value": "Gratis + Bezahl-Cloud", "tone": "emerald"}, {"label": "Lizenz", "value": "MIT", "tone": "slate"}, {"label": "Version", "value": "1.46.0", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Avis Atomic : base de connaissances et IA locale en option", "highlights": ["Base de connaissances ouverte", "IA cloud par défaut", "Option locale : Ollama"], "facts": [{"label": "Plateforme", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "Prix", "value": "Gratuit + cloud payant", "tone": "emerald"}, {"label": "Licence", "value": "MIT", "tone": "slate"}, {"label": "Version", "value": "1.46.0", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de Atomic: base de notas con opción de IA local", "highlights": ["Base de conocimiento abierta", "IA en la nube por defecto", "Opción local: Ollama"], "facts": [{"label": "Plataforma", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "Precio", "value": "Gratis + nube de pago", "tone": "emerald"}, {"label": "Licencia", "value": "MIT", "tone": "slate"}, {"label": "Versión", "value": "1.46.0", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do Atomic: base de notas com opção de IA local", "highlights": ["Base de conhecimento aberta", "IA na nuvem é o padrão", "Opção local: Ollama"], "facts": [{"label": "Plataforma", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "Preço", "value": "Grátis + nuvem paga", "tone": "emerald"}, {"label": "Licença", "value": "MIT", "tone": "slate"}, {"label": "Versão", "value": "1.46.0", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "Atomicレビュー：ローカルAIも選べるナレッジベース", "highlights": ["オープンソース", "初期設定はクラウドAI", "Ollamaでローカル利用可"], "facts": [{"label": "対応", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "価格", "value": "無料＋有料クラウド", "tone": "emerald"}, {"label": "ライセンス", "value": "MIT", "tone": "slate"}, {"label": "バージョン", "value": "1.46.0", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "Atomic评测：可选本地AI的开源自组织知识库笔记应用", "highlights": ["开源知识库", "默认使用云端AI", "可用Ollama本地运行"], "facts": [{"label": "平台", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "价格", "value": "免费＋付费云端", "tone": "emerald"}, {"label": "许可证", "value": "MIT", "tone": "slate"}, {"label": "版本", "value": "1.46.0", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ar: {"title": "مراجعة Atomic: قاعدة معرفة مع خيار ذكاء اصطناعي محلي", "highlights": ["قاعدة معرفة مفتوحة المصدر", "الافتراضي ذكاء اصطناعي سحابي", "يمكن التشغيل محليًا عبر Ollama"], "facts": [{"label": "المنصة", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "السعر", "value": "مجاني + سحابة مدفوعة", "tone": "emerald"}, {"label": "الترخيص", "value": "MIT", "tone": "slate"}, {"label": "الإصدار", "value": "1.46.0", "tone": "amber"}], "footer": "دليل PromptQuorum"},
  ko: {"title": "Atomic 리뷰: 로컬 AI를 선택할 수 있는 지식 베이스", "highlights": ["오픈소스 지식 베이스", "기본값은 클라우드 AI", "로컬 선택지: Ollama"], "facts": [{"label": "플랫폼", "value": "Mac · Win · Linux · iOS", "tone": "slate"}, {"label": "가격", "value": "무료 + 유료 클라우드", "tone": "emerald"}, {"label": "라이선스", "value": "MIT", "tone": "slate"}, {"label": "버전", "value": "1.46.0", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `atomic-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `atomic-review-hero-${lang}.png`)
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
