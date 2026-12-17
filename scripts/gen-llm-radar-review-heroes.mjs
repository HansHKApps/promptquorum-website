#!/usr/bin/env node
// Hero generator for llm-radar-review (all 9 locales): title + 3 highlights + facts from apps/llm-radar.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ["LLM Radar Review: Which Local AI Apps Use Your Mac’s Memory", ["See loaded models per app", "Menu bar monitor for Mac", "Free monitoring, paid Pro"], ["Platform", "Price", "License", "Version"], ["Mac", "Free + Pro", "Proprietary"], "PromptQuorum Guide"],
  de: ["LLM Radar Test: Welche KI-Apps den Mac-Speicher belegen", ["Geladene Modelle je App", "Menüleisten-Monitor für Mac", "Monitoring gratis, Pro kostet"], ["Plattform", "Preis", "Lizenz", "Version"], ["Mac", "Gratis + Pro", "Proprietär"], "PromptQuorum-Leitfaden"],
  fr: ["LLM Radar : quelles apps IA occupent la mémoire du Mac", ["Modèles chargés par app", "Moniteur en barre des menus", "Suivi gratuit, Pro payant"], ["Plateforme", "Prix", "Licence", "Version"], ["Mac", "Gratuit + Pro", "Propriétaire"], "Guide PromptQuorum"],
  ja: ["LLM Radar レビュー：Macのメモリを使うAIアプリを確認", ["アプリ別に読み込み中モデル", "Macのメニューバー監視", "監視は無料、Proは有料"], ["プラットフォーム", "価格", "ライセンス", "バージョン"], ["Mac", "無料＋Pro", "非公開ソース"], "PromptQuorumガイド"],
  zh: ["LLM Radar 评测：哪些AI应用占用Mac内存", ["按应用查看已加载模型", "Mac菜单栏监控", "监控免费，Pro付费"], ["平台", "价格", "许可证", "版本"], ["Mac", "免费 + Pro", "专有"], "PromptQuorum 指南"],
  es: ["LLM Radar: qué apps de IA ocupan la memoria de tu Mac", ["Modelos cargados por app", "Monitor en la barra de menús", "Monitor gratis, Pro de pago"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Mac", "Gratis + Pro", "Propietaria"], "Guía de PromptQuorum"],
  pt: ["LLM Radar: quais apps de IA usam a memória do seu Mac", ["Modelos carregados por app", "Monitor na barra de menus", "Monitorar é grátis, Pro é pago"], ["Plataforma", "Preço", "Licença", "Versão"], ["Mac", "Grátis + Pro", "Proprietária"], "Guia PromptQuorum"],
  ar: ["LLM Radar: أي تطبيقات الذكاء الاصطناعي تشغل ذاكرة Mac", ["النماذج المحمّلة لكل تطبيق", "مراقب في شريط القوائم", "المراقبة مجانية وPro مدفوع"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Mac", "مجاني + Pro", "مملوك"], "دليل PromptQuorum"],
  ko: ["LLM Radar 리뷰: Mac 메모리를 쓰는 AI 앱 확인", ["앱별 올라간 모델 확인", "Mac 메뉴 막대 모니터", "모니터링 무료, Pro 유료"], ["플랫폼", "가격", "라이선스", "버전"], ["Mac", "무료 + Pro", "독점"], "PromptQuorum 가이드"],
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
        { label: labels[3], value: '1.0.14', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `llm-radar-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `llm-radar-review-hero-${lang}.png`)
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
