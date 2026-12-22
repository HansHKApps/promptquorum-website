#!/usr/bin/env node
// Hero generator for openqodex-review (all 9 locales): title + 3 highlights + facts from apps/openqodex.ts.
// Needs the dev server: npx next dev --webpack --port 3750  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3750'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ['OpenQodex Review: AI Code Review Before You Push', ['Scanners plus AI reviewer','Claude Code or Codex','Open source, Apache 2.0'], ['Runs as','Price','License','Version'], ['CLI · GitHub Action','Free','Apache 2.0'], 'PromptQuorum Guide'],
 de: ['OpenQodex Test: KI-Code-Review vor dem Push', ['Scanner plus KI-Reviewer','Claude Code oder Codex','Open Source, Apache 2.0'], ['Betrieb','Preis','Lizenz','Version'], ['CLI · GitHub Action','Kostenlos','Apache 2.0'], 'PromptQuorum Guide'],
 es: ['OpenQodex: revisión de código con IA antes del push', ['Escáneres y revisor de IA','Claude Code o Codex','Código abierto, Apache 2.0'], ['Uso','Precio','Licencia','Versión'], ['CLI · GitHub Action','Gratis','Apache 2.0'], 'PromptQuorum Guide'],
 fr: ['OpenQodex : revue de code IA avant le push', ['Scanners et relecteur IA','Claude Code ou Codex','Open source, Apache 2.0'], ['Modes','Prix','Licence','Version'], ['CLI · GitHub Action','Gratuit','Apache 2.0'], 'PromptQuorum Guide'],
 ja: ['OpenQodex：プッシュ前のAIコードレビュー', ['スキャナーとAIレビュー','ClaudeかCodex','オープンソース'], ['実行形態','料金','ライセンス','バージョン'], ['CLI · Action','無料','Apache 2.0'], 'PromptQuorum Guide'],
 zh: ['OpenQodex：推送前 AI 代码评审', ['扫描器加 AI 评审','Claude 或 Codex','开源，Apache 2.0'], ['运行方式','价格','许可证','版本'], ['CLI · Action','免费','Apache 2.0'], 'PromptQuorum Guide'],
 pt: ['OpenQodex: revisão de código com IA antes do push', ['Scanners e revisor de IA','Claude Code ou Codex','Código aberto, Apache 2.0'], ['Uso','Preço','Licença','Versão'], ['CLI · GitHub Action','Grátis','Apache 2.0'], 'PromptQuorum Guide'],
 ar: ['OpenQodex: مراجعة الكود قبل الدفع', ['ماسحات ومراجع بالذكاء','Claude Code أو Codex','مفتوح المصدر، Apache 2.0'], ['التشغيل','السعر','الترخيص','الإصدار'], ['CLI · GitHub Action','مجاني','Apache 2.0'], 'PromptQuorum Guide'],
 ko: ['OpenQodex: 푸시 전 AI 코드 리뷰', ['스캐너와 AI 리뷰어','Claude 또는 Codex','오픈소스, Apache 2.0'], ['실행 방식','가격','라이선스','버전'], ['CLI · Action','무료','Apache 2.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.31.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `openqodex-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `openqodex-review-hero-${lang}.png`)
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
