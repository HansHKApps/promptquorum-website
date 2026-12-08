#!/usr/bin/env node
// Hero generator for vostlinx-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/vostlinx.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3467  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3467'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "Vostlinx Review: Mac File Organizer With On-Device AI", "highlights": ["On-device AI processing", "Free beta, no subscription", "Apple silicon Macs only"], "facts": [{"label": "Platform", "value": "Mac", "tone": "slate"}, {"label": "Price", "value": "Free beta", "tone": "emerald"}, {"label": "License", "value": "Proprietary", "tone": "slate"}, {"label": "Version", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "Vostlinx Rezension: Mac-Dateiorganizer mit KI auf dem Gerät", "highlights": ["KI-Verarbeitung auf dem Gerät", "Gratis-Beta, kein Abo", "Nur Macs mit Apple Silicon"], "facts": [{"label": "Plattform", "value": "Mac", "tone": "slate"}, {"label": "Preis", "value": "Gratis-Beta", "tone": "emerald"}, {"label": "Lizenz", "value": "Proprietär", "tone": "slate"}, {"label": "Version", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Test de Vostlinx : organisateur de fichiers Mac avec IA locale", "highlights": ["IA traitée sur l’appareil", "Bêta gratuite, sans abonnement", "Macs Apple silicon seulement"], "facts": [{"label": "Plateforme", "value": "Mac", "tone": "slate"}, {"label": "Prix", "value": "Bêta gratuite", "tone": "emerald"}, {"label": "Licence", "value": "Propriétaire", "tone": "slate"}, {"label": "Version", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de Vostlinx: archivos en Mac con IA en el dispositivo", "highlights": ["IA procesada en el dispositivo", "Beta gratis, sin suscripción", "Solo Mac con Apple silicon"], "facts": [{"label": "Plataforma", "value": "Mac", "tone": "slate"}, {"label": "Precio", "value": "Beta gratuita", "tone": "emerald"}, {"label": "Licencia", "value": "Propietaria", "tone": "slate"}, {"label": "Versión", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do Vostlinx: arquivos no Mac com IA no dispositivo", "highlights": ["IA processada no dispositivo", "Beta grátis, sem assinatura", "Só Macs com Apple silicon"], "facts": [{"label": "Plataforma", "value": "Mac", "tone": "slate"}, {"label": "Preço", "value": "Beta grátis", "tone": "emerald"}, {"label": "Licença", "value": "Proprietária", "tone": "slate"}, {"label": "Versão", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "Vostlinxレビュー：端末内AIのMacファイル整理", "highlights": ["AI処理は端末内", "無料ベータ、購読なし", "Apple silicon Mac専用"], "facts": [{"label": "対応", "value": "Mac", "tone": "slate"}, {"label": "価格", "value": "無料ベータ", "tone": "emerald"}, {"label": "ライセンス", "value": "プロプライエタリ", "tone": "slate"}, {"label": "バージョン", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "Vostlinx 评测：设备端 AI 的 Mac 文件整理应用", "highlights": ["AI 在设备上处理", "免费测试版，无订阅", "仅限 Apple 芯片 Mac"], "facts": [{"label": "平台", "value": "Mac", "tone": "slate"}, {"label": "价格", "value": "免费测试版", "tone": "emerald"}, {"label": "许可证", "value": "专有", "tone": "slate"}, {"label": "版本", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ko: {"title": "Vostlinx 리뷰: 기기 내 AI Mac 파일 정리", "highlights": ["AI는 기기에서 처리", "무료 베타, 구독 없음", "Apple silicon Mac 전용"], "facts": [{"label": "플랫폼", "value": "Mac", "tone": "slate"}, {"label": "가격", "value": "무료 베타", "tone": "emerald"}, {"label": "라이선스", "value": "독점", "tone": "slate"}, {"label": "버전", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
  ar: {"title": "مراجعة Vostlinx: ملفات Mac بذكاء اصطناعي على الجهاز", "highlights": ["الذكاء الاصطناعي على الجهاز", "تجريبي مجاني، بلا اشتراك", "Apple silicon فقط"], "facts": [{"label": "المنصة", "value": "Mac", "tone": "slate"}, {"label": "السعر", "value": "تجريبي مجاني", "tone": "emerald"}, {"label": "الترخيص", "value": "مملوك", "tone": "slate"}, {"label": "الإصدار", "value": "1.0.0-beta.6", "tone": "amber"}], "footer": "دليل PromptQuorum"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `vostlinx-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `vostlinx-review-hero-${lang}.png`)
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
