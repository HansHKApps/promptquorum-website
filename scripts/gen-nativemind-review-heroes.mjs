#!/usr/bin/env node
// Hero generator for nativemind-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/nativemind.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3486  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3486'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "NativeMind Review: Local AI Browser Extension", "highlights": ["Open-source Chrome and Firefox add-on", "Local models through Ollama", "No update since March 2026"], "facts": [{"label": "Platform", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "Price", "value": "Free", "tone": "emerald"}, {"label": "License", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "1.12.4", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "NativeMind Review: Lokale KI im Browser", "highlights": ["Quelloffene Chrome- und Firefox-Erweiterung", "Lokale Modelle über Ollama", "Kein Update seit März 2026"], "facts": [{"label": "Plattform", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "Preis", "value": "Gratis", "tone": "emerald"}, {"label": "Lizenz", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "1.12.4", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Avis NativeMind : IA locale du navigateur", "highlights": ["Extension open source Chrome et Firefox", "Modèles locaux via Ollama", "Aucune mise à jour depuis mars 2026"], "facts": [{"label": "Plateforme", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "Prix", "value": "Gratuit", "tone": "emerald"}, {"label": "Licence", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Version", "value": "1.12.4", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de NativeMind: IA local en el navegador", "highlights": ["Extensión abierta para Chrome y Firefox", "Modelos locales con Ollama", "Sin actualizaciones desde marzo de 2026"], "facts": [{"label": "Plataforma", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "Precio", "value": "Gratis", "tone": "emerald"}, {"label": "Licencia", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Versión", "value": "1.12.4", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do NativeMind: IA local no navegador", "highlights": ["Extensão aberta para Chrome e Firefox", "Modelos locais com Ollama", "Sem atualização desde março de 2026"], "facts": [{"label": "Plataforma", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "Preço", "value": "Grátis", "tone": "emerald"}, {"label": "Licença", "value": "AGPL-3.0", "tone": "slate"}, {"label": "Versão", "value": "1.12.4", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "NativeMindレビュー：ブラウザのローカルAI", "highlights": ["オープンソース拡張機能", "Ollamaでローカル実行", "2026年3月以降更新なし"], "facts": [{"label": "対応", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "価格", "value": "無料", "tone": "emerald"}, {"label": "ライセンス", "value": "AGPL-3.0", "tone": "slate"}, {"label": "バージョン", "value": "1.12.4", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "NativeMind评测：浏览器本地AI", "highlights": ["开源浏览器扩展", "通过Ollama本地运行", "2026年3月起无更新"], "facts": [{"label": "平台", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "价格", "value": "免费", "tone": "emerald"}, {"label": "许可证", "value": "AGPL-3.0", "tone": "slate"}, {"label": "版本", "value": "1.12.4", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ar: {"title": "مراجعة NativeMind: ذكاء محلي في المتصفح", "highlights": ["إضافة مفتوحة المصدر", "نماذج محلية عبر Ollama", "لا تحديث منذ مارس 2026"], "facts": [{"label": "المنصة", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "السعر", "value": "مجاني", "tone": "emerald"}, {"label": "الترخيص", "value": "AGPL-3.0", "tone": "slate"}, {"label": "الإصدار", "value": "1.12.4", "tone": "amber"}], "footer": "دليل PromptQuorum"},
  ko: {"title": "NativeMind 리뷰: 브라우저 로컬 AI", "highlights": ["오픈소스 확장 프로그램", "Ollama로 로컬 실행", "3월 이후 업데이트 없음"], "facts": [{"label": "플랫폼", "value": "Chrome · Firefox", "tone": "slate"}, {"label": "가격", "value": "무료", "tone": "emerald"}, {"label": "라이선스", "value": "AGPL-3.0", "tone": "slate"}, {"label": "버전", "value": "1.12.4", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `nativemind-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `nativemind-review-hero-${lang}.png`)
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
