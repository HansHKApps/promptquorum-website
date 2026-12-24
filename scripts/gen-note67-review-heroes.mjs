#!/usr/bin/env node
// Hero generator for note67-review (all 9 locales): title + 3 highlights + facts from apps/note67.ts.
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ["Note67 Review: Local Meeting Notes", ["Whisper on your computer", "Summaries via Ollama", "Free, open source"], ["Platform", "Price", "License", "Version"], ["Mac · Windows", "Free", "AGPL-3.0"], "PromptQuorum Guide"],
 de: ["Note67 Test: Lokale Meeting-Notizen", ["Whisper auf dem Rechner", "Zusammenfassung via Ollama", "Gratis, Open Source"], ["Plattform", "Preis", "Lizenz", "Version"], ["Mac · Windows", "Kostenlos", "AGPL-3.0"], "PromptQuorum Guide"],
 es: ["Note67: notas de reuniones en local", ["Whisper en tu equipo", "Resúmenes con Ollama", "Gratis, código abierto"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Mac · Windows", "Gratis", "AGPL-3.0"], "PromptQuorum Guide"],
 fr: ["Note67 : notes de réunion en local", ["Whisper sur votre ordinateur", "Résumés via Ollama", "Gratuit, open source"], ["Plateforme", "Prix", "Licence", "Version"], ["Mac · Windows", "Gratuit", "AGPL-3.0"], "PromptQuorum Guide"],
 ja: ["Note67：ローカル会議ノート", ["Whisperで文字起こし", "要約はOllama", "無料のオープンソース"], ["対応環境", "料金", "ライセンス", "バージョン"], ["Mac · Windows", "無料", "AGPL-3.0"], "PromptQuorum Guide"],
 zh: ["Note67：本地会议笔记", ["Whisper 本机转写", "用 Ollama 总结", "免费开源"], ["平台", "价格", "许可证", "版本"], ["Mac · Windows", "免费", "AGPL-3.0"], "PromptQuorum Guide"],
 pt: ["Note67: notas de reunião locais", ["Whisper no seu PC", "Resumos com Ollama", "Grátis, código aberto"], ["Plataforma", "Preço", "Licença", "Versão"], ["Mac · Windows", "Grátis", "AGPL-3.0"], "PromptQuorum Guide"],
 ar: ["Note67: ملاحظات اجتماعات محلية", ["Whisper على حاسوبك", "ملخصات عبر Ollama", "مجاني ومفتوح المصدر"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Mac · Windows", "مجاني", "AGPL-3.0"], "PromptQuorum Guide"],
 ko: ["Note67: 로컬 회의 노트", ["Whisper로 내 컴퓨터에서 전사", "요약은 Ollama", "무료 오픈소스"], ["플랫폼", "가격", "라이선스", "버전"], ["Mac · Windows", "무료", "AGPL-3.0"], "PromptQuorum Guide"],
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
        { label: labels[3], value: '0.1.31', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `note67-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `note67-review-hero-${lang}.png`)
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
