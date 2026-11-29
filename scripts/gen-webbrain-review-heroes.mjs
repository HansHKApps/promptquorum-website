#!/usr/bin/env node
// Hero generator for webbrain-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/webbrain.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3454  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3454'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "WebBrain Review: Browser Agent With Local Model Option", "highlights": ["Open-source browser agent", "Hosted model is the default", "Local via Ollama or llama.cpp"], "facts": [{"label": "Platform", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "Price", "value": "Free + paid model", "tone": "emerald"}, {"label": "License", "value": "GPL-3.0+", "tone": "slate"}, {"label": "Version", "value": "49.2.0", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "WebBrain Review: Browser-Agent, auch mit lokaler KI", "highlights": ["Quelloffener Browser-Agent", "Standard: gehostetes Modell", "Lokal mit Ollama oder llama.cpp"], "facts": [{"label": "Plattform", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "Preis", "value": "Gratis + Bezahlmodell", "tone": "emerald"}, {"label": "Lizenz", "value": "GPL-3.0+", "tone": "slate"}, {"label": "Version", "value": "49.2.0", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Avis WebBrain : agent de navigateur et IA locale", "highlights": ["Agent de navigateur open source", "Modèle hébergé par défaut", "Local avec Ollama ou llama.cpp"], "facts": [{"label": "Plateforme", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "Prix", "value": "Gratuit + modèle payant", "tone": "emerald"}, {"label": "Licence", "value": "GPL-3.0+", "tone": "slate"}, {"label": "Version", "value": "49.2.0", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de WebBrain: agente web con opción de IA local", "highlights": ["Agente de navegador abierto", "Modelo alojado por defecto", "Local con Ollama o llama.cpp"], "facts": [{"label": "Plataforma", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "Precio", "value": "Gratis + modelo de pago", "tone": "emerald"}, {"label": "Licencia", "value": "GPL-3.0+", "tone": "slate"}, {"label": "Versión", "value": "49.2.0", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do WebBrain: agente web com opção de IA local", "highlights": ["Agente de navegador aberto", "Modelo hospedado é o padrão", "Local com Ollama ou llama.cpp"], "facts": [{"label": "Plataforma", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "Preço", "value": "Grátis + modelo pago", "tone": "emerald"}, {"label": "Licença", "value": "GPL-3.0+", "tone": "slate"}, {"label": "Versão", "value": "49.2.0", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "WebBrainレビュー：ローカルAI対応ブラウザエージェント", "highlights": ["オープンソース", "初期はホスト型モデル", "Ollamaでローカル利用可"], "facts": [{"label": "対応", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "価格", "value": "無料＋有料モデル", "tone": "emerald"}, {"label": "ライセンス", "value": "GPL-3.0+", "tone": "slate"}, {"label": "バージョン", "value": "49.2.0", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "WebBrain评测：支持本地模型的浏览器智能体", "highlights": ["开源浏览器智能体", "默认使用托管模型", "可接Ollama本地运行"], "facts": [{"label": "平台", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "价格", "value": "免费＋付费模型", "tone": "emerald"}, {"label": "许可证", "value": "GPL-3.0+", "tone": "slate"}, {"label": "版本", "value": "49.2.0", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ar: {"title": "مراجعة WebBrain: وكيل متصفح مع خيار النموذج المحلي", "highlights": ["وكيل متصفح مفتوح المصدر", "النموذج المستضاف هو الافتراضي", "محليًا عبر Ollama أو llama.cpp"], "facts": [{"label": "المنصة", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "السعر", "value": "مجاني + نموذج مدفوع", "tone": "emerald"}, {"label": "الترخيص", "value": "GPL-3.0+", "tone": "slate"}, {"label": "الإصدار", "value": "49.2.0", "tone": "amber"}], "footer": "دليل PromptQuorum"},
  ko: {"title": "WebBrain 리뷰: 로컬 모델 선택형 브라우저 에이전트", "highlights": ["오픈소스 브라우저 에이전트", "기본값은 호스팅 모델", "Ollama로 로컬 사용 가능"], "facts": [{"label": "플랫폼", "value": "Chrome · Firefox · Edge", "tone": "slate"}, {"label": "가격", "value": "무료 + 유료 모델", "tone": "emerald"}, {"label": "라이선스", "value": "GPL-3.0+", "tone": "slate"}, {"label": "버전", "value": "49.2.0", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `webbrain-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `webbrain-review-hero-${lang}.png`)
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
