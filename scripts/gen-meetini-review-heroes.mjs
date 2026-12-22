#!/usr/bin/env node
// Hero generator for meetini-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts from src/lib/power-local-llm/apps/meetini.ts (platform, price tier, license). No version fact and no dollar prices on the poster (prices change; refreshed 2026-12-22).
// Needs the dev server: npx next dev --webpack --port 3731 and HERO_BASE=http://localhost:3731
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3458'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: { title: 'Meetini Review: Meeting and Interview Assistant for Mac', highlights: ['Apple Silicon Macs only', 'Free Notes plan, paid AI tiers', 'AI features use a cloud provider'],
    facts: [{ label: 'Platforms', value: 'Mac (Apple silicon)', tone: 'slate' }, { label: 'Price', value: 'Free plan', tone: 'emerald' }, { label: 'License', value: 'Proprietary', tone: 'slate' }], footer: 'PromptQuorum Guide' },
  de: { title: 'Meetini-Rezension: Meeting- und Interview-Assistent für den Mac', highlights: ['Nur Macs mit Apple Silicon', 'Gratis-Tarif, KI-Tarife bezahlt', 'KI-Funktionen nutzen die Cloud'],
    facts: [{ label: 'Plattformen', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: 'Preis', value: 'Gratis-Tarif', tone: 'emerald' }, { label: 'Lizenz', value: 'Proprietär', tone: 'slate' }], footer: 'PromptQuorum-Leitfaden' },
  fr: { title: 'Avis sur Meetini : assistant de réunions et d’entretiens pour Mac', highlights: ['Mac Apple Silicon uniquement', 'Offre gratuite, IA payante', 'Les fonctions d’IA passent par le cloud'],
    facts: [{ label: 'Plateformes', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: 'Prix', value: 'Offre gratuite', tone: 'emerald' }, { label: 'Licence', value: 'Propriétaire', tone: 'slate' }], footer: 'Guide PromptQuorum' },
  es: { title: 'Reseña de Meetini: asistente de reuniones y entrevistas para Mac', highlights: ['Solo Mac con Apple Silicon', 'Plan gratuito, IA de pago', 'Las funciones de IA usan la nube'],
    facts: [{ label: 'Plataformas', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: 'Precio', value: 'Plan gratuito', tone: 'emerald' }, { label: 'Licencia', value: 'Propietaria', tone: 'slate' }], footer: 'Guía de PromptQuorum' },
  ja: { title: 'Meetini レビュー：会議・面接支援アプリ', highlights: ['Apple Silicon搭載Macのみ', '無料のNotesプランあり', 'AI機能はクラウド処理'],
    facts: [{ label: '対応', value: 'Mac（Apple Silicon）', tone: 'slate' }, { label: '価格', value: '無料プランあり', tone: 'emerald' }, { label: 'ライセンス', value: 'プロプライエタリ', tone: 'slate' }], footer: 'PromptQuorumガイド' },
  zh: { title: 'Meetini 点评：会议面试助手', highlights: ['仅限 Apple Silicon Mac', 'Notes 有免费方案', 'AI 功能走云端服务商'],
    facts: [{ label: '平台', value: 'Mac（Apple Silicon）', tone: 'slate' }, { label: '价格', value: '含免费方案', tone: 'emerald' }, { label: '许可证', value: '专有', tone: 'slate' }], footer: 'PromptQuorum 指南' },
  pt: { title: 'Análise do Meetini: assistente de reuniões e entrevistas para Mac', highlights: ['Só Macs com Apple Silicon', 'Plano gratuito, IA paga', 'Recursos de IA usam a nuvem'],
    facts: [{ label: 'Plataformas', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: 'Preço', value: 'Plano gratuito', tone: 'emerald' }, { label: 'Licença', value: 'Proprietária', tone: 'slate' }], footer: 'Guia PromptQuorum' },
  ar: { title: 'مراجعة Meetini: مساعد اجتماعات ومقابلات لجهاز Mac', highlights: ['أجهزة Mac بمعالج Apple Silicon فقط', 'خطة Notes مجانية وميزات مدفوعة', 'ميزات الذكاء الاصطناعي سحابية'],
    facts: [{ label: 'المنصات', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: 'السعر', value: 'خطة مجانية', tone: 'emerald' }, { label: 'الترخيص', value: 'مملوك', tone: 'slate' }], footer: 'دليل PromptQuorum' },
  ko: { title: 'Meetini 리뷰: 회의·면접 어시스턴트', highlights: ['Apple Silicon Mac 전용', '무료 Notes 플랜 제공', 'AI 기능은 클라우드 사용'],
    facts: [{ label: '플랫폼', value: 'Mac (Apple Silicon)', tone: 'slate' }, { label: '가격', value: '무료 플랜 있음', tone: 'emerald' }, { label: '라이선스', value: '독점', tone: 'slate' }], footer: 'PromptQuorum 가이드' },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `meetini-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `meetini-review-hero-${lang}.png`)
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
