#!/usr/bin/env node
// Hero generator for wafflenote-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/wafflenote.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3462  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3462'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: {"title": "Wafflenote Review: Bot-Free Meeting Notes, Local by Default", "highlights": ["Local by default", "Free plan, Pro adds cloud", "No bot in the call"], "facts": [{"label": "Platform", "value": "Windows, macOS", "tone": "slate"}, {"label": "Price", "value": "Free + Pro", "tone": "emerald"}, {"label": "License", "value": "Proprietary", "tone": "slate"}, {"label": "Version", "value": "1.1.15", "tone": "amber"}], "footer": "PromptQuorum Guide"},
  de: {"title": "Wafflenote Rezension: Meeting-Notizen ohne Bot, standardmäßig lokal", "highlights": ["Standardmäßig lokal", "Gratis, Pro mit Cloud", "Kein Bot im Gespräch"], "facts": [{"label": "Plattform", "value": "Windows, macOS", "tone": "slate"}, {"label": "Preis", "value": "Gratis + Pro", "tone": "emerald"}, {"label": "Lizenz", "value": "Proprietär", "tone": "slate"}, {"label": "Version", "value": "1.1.15", "tone": "amber"}], "footer": "PromptQuorum-Leitfaden"},
  fr: {"title": "Test de Wafflenote : notes de réunion sans robot, en local par défaut", "highlights": ["Local par défaut", "Gratuit, Pro ajoute le cloud", "Sans robot dans l’appel"], "facts": [{"label": "Plateforme", "value": "Windows, macOS", "tone": "slate"}, {"label": "Prix", "value": "Gratuit + Pro", "tone": "emerald"}, {"label": "Licence", "value": "Propriétaire", "tone": "slate"}, {"label": "Version", "value": "1.1.15", "tone": "amber"}], "footer": "Guide PromptQuorum"},
  es: {"title": "Reseña de Wafflenote: notas de reuniones sin bot, locales por defecto", "highlights": ["Local por defecto", "Gratis; Pro añade nube", "Sin bot en la llamada"], "facts": [{"label": "Plataforma", "value": "Windows, macOS", "tone": "slate"}, {"label": "Precio", "value": "Gratis + Pro", "tone": "emerald"}, {"label": "Licencia", "value": "Propietaria", "tone": "slate"}, {"label": "Versión", "value": "1.1.15", "tone": "amber"}], "footer": "Guía de PromptQuorum"},
  pt: {"title": "Análise do Wafflenote: notas de reuniões sem bot, locais por padrão", "highlights": ["Local por padrão", "Grátis; Pro traz nuvem", "Sem bot na chamada"], "facts": [{"label": "Plataforma", "value": "Windows, macOS", "tone": "slate"}, {"label": "Preço", "value": "Grátis + Pro", "tone": "emerald"}, {"label": "Licença", "value": "Proprietária", "tone": "slate"}, {"label": "Versão", "value": "1.1.15", "tone": "amber"}], "footer": "Guia PromptQuorum"},
  ja: {"title": "Wafflenoteレビュー：ボット不要の会議ノート、標準はローカル", "highlights": ["標準はローカル処理", "無料、Proはクラウド追加", "通話にボット不要"], "facts": [{"label": "対応", "value": "Windows, macOS", "tone": "slate"}, {"label": "価格", "value": "無料＋Pro", "tone": "emerald"}, {"label": "ライセンス", "value": "プロプライエタリ", "tone": "slate"}, {"label": "バージョン", "value": "1.1.15", "tone": "amber"}], "footer": "PromptQuorumガイド"},
  zh: {"title": "Wafflenote评测：无需机器人的会议笔记，默认本地处理", "highlights": ["默认本地处理", "免费版，Pro加云端", "通话中无机器人"], "facts": [{"label": "平台", "value": "Windows, macOS", "tone": "slate"}, {"label": "价格", "value": "免费＋Pro", "tone": "emerald"}, {"label": "许可证", "value": "专有", "tone": "slate"}, {"label": "版本", "value": "1.1.15", "tone": "amber"}], "footer": "PromptQuorum 指南"},
  ar: {"title": "مراجعة Wafflenote: ملاحظات اجتماعات بلا روبوت، محلية افتراضيًا", "highlights": ["محلي افتراضيًا", "مجاني، وPro تضيف السحابة", "بلا روبوت في المكالمة"], "facts": [{"label": "المنصة", "value": "Windows, macOS", "tone": "slate"}, {"label": "السعر", "value": "مجاني + Pro", "tone": "emerald"}, {"label": "الترخيص", "value": "مملوك", "tone": "slate"}, {"label": "الإصدار", "value": "1.1.15", "tone": "amber"}], "footer": "دليل PromptQuorum"},
  ko: {"title": "Wafflenote 리뷰: 봇 없는 회의 노트, 기본은 로컬 처리", "highlights": ["기본은 로컬 처리", "무료, Pro는 클라우드 추가", "통화에 봇 없음"], "facts": [{"label": "플랫폼", "value": "Windows, macOS", "tone": "slate"}, {"label": "가격", "value": "무료 + Pro", "tone": "emerald"}, {"label": "라이선스", "value": "독점", "tone": "slate"}, {"label": "버전", "value": "1.1.15", "tone": "amber"}], "footer": "PromptQuorum 가이드"},
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `wafflenote-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `wafflenote-review-hero-${lang}.png`)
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
