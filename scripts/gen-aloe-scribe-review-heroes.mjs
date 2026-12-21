#!/usr/bin/env node
// Hero generator for aloe-scribe-review (all 9 locales): title + 3 highlights + facts from apps/aloe-scribe.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ["Aloe Scribe Review: Local Meeting Notetaker", ["No bot in the call", "Transcribes on your computer", "10 meetings free"], ["Platform", "Price", "License", "Version"], ["Mac · Windows", "$29.99", "Closed source"], "PromptQuorum Guide"],
 de: ["Aloe Scribe Test: Lokale Meeting-Notizen", ["Kein Bot im Anruf", "Transkription auf dem Rechner", "10 Meetings gratis"], ["Plattform", "Preis", "Lizenz", "Version"], ["Mac · Windows", "29,99 $", "Proprietär"], "PromptQuorum Guide"],
 es: ["Aloe Scribe: notas de reuniones en local", ["Sin bot en la llamada", "Transcribe en tu equipo", "10 reuniones gratis"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Mac · Windows", "29,99 $", "Cerrado"], "PromptQuorum Guide"],
 fr: ["Aloe Scribe : notes de réunion en local", ["Aucun bot dans l’appel", "Transcrit sur votre ordinateur", "10 réunions gratuites"], ["Plateforme", "Prix", "Licence", "Version"], ["Mac · Windows", "29,99 $", "Code fermé"], "PromptQuorum Guide"],
 ja: ["Aloe Scribe：ローカル会議ノート", ["通話にボットなし", "自分のPCで文字起こし", "会議10回まで無料"], ["対応環境", "料金", "ライセンス", "バージョン"], ["Mac · Windows", "29.99ドル", "非公開"], "PromptQuorum Guide"],
 zh: ["Aloe Scribe：本地会议笔记", ["通话中无机器人", "在自己电脑上转写", "前10场免费"], ["平台", "价格", "许可证", "版本"], ["Mac · Windows", "29.99美元", "闭源"], "PromptQuorum Guide"],
 pt: ["Aloe Scribe: notas de reunião locais", ["Sem bot na chamada", "Transcreve no seu PC", "10 reuniões grátis"], ["Plataforma", "Preço", "Licença", "Versão"], ["Mac · Windows", "US$ 29,99", "Fechado"], "PromptQuorum Guide"],
 ar: ["Aloe Scribe: ملاحظات اجتماعات محلية", ["لا روبوت في المكالمة", "النسخ على حاسوبك", "10 اجتماعات مجانًا"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Mac · Windows", "29.99 دولارًا", "مغلق المصدر"], "PromptQuorum Guide"],
 ko: ["Aloe Scribe: 로컬 회의 노트", ["통화에 봇 없음", "내 컴퓨터에서 전사", "회의 10건 무료"], ["플랫폼", "가격", "라이선스", "버전"], ["Mac · Windows", "29.99달러", "비공개"], "PromptQuorum Guide"],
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
        { label: labels[3], value: '1.4.9', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `aloe-scribe-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `aloe-scribe-review-hero-${lang}.png`)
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
