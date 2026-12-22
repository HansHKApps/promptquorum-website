#!/usr/bin/env node
// Hero generator for everywhere-review (all 9 locales): title + 3 highlights + facts from apps/everywhere.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["Everywhere Review: Desktop AI Agent",["Reads active window on demand","Cloud or local Ollama","Windows, macOS, Linux"],["Platform","Price","License","Version"],["Win, Mac, Linux","Free","AGPL-3.0"],"PromptQuorum Guide"],"de":["Everywhere Test: Desktop-KI-Agent",["Liest aktives Fenster auf Abruf","Cloud oder lokales Ollama","Windows, macOS, Linux"],["Plattform","Preis","Lizenz","Version"],["Win, Mac, Linux","Gratis","AGPL-3.0"],"PromptQuorum Guide"],"es":["Reseña de Everywhere: agente de IA",["Lee la ventana activa","Nube u Ollama local","Windows, macOS, Linux"],["Plataforma","Precio","Licencia","Versión"],["Win, Mac, Linux","Gratis","AGPL-3.0"],"PromptQuorum Guide"],"fr":["Test d’Everywhere : agent IA de bureau",["Lit la fenêtre active","Cloud ou Ollama local","Windows, macOS, Linux"],["Plateforme","Prix","Licence","Version"],["Win, Mac, Linux","Gratuit","AGPL-3.0"],"PromptQuorum Guide"],"ja":["Everywhereレビュー",["アクティブな窓を読み取り","クラウドかローカルOllama","Windows・macOS・Linux"],["対応環境","料金","ライセンス","バージョン"],["Win・Mac・Linux","無料","AGPL-3.0"],"PromptQuorum Guide"],"zh":["Everywhere 评测：桌面 AI 智能体",["按需读取当前窗口","云端或本地 Ollama","三大桌面系统"],["平台","价格","许可","版本"],["Win、Mac、Linux","免费","AGPL-3.0"],"PromptQuorum Guide"],"pt":["Análise do Everywhere: agente de IA",["Lê a janela ativa","Nuvem ou Ollama local","Windows, macOS, Linux"],["Plataforma","Preço","Licença","Versão"],["Win, Mac, Linux","Grátis","AGPL-3.0"],"PromptQuorum Guide"],"ar":["مراجعة Everywhere لسطح المكتب",["يقرأ النافذة النشطة عند الطلب","سحابة أو Ollama محلي","ثلاثة أنظمة لسطح المكتب"],["المنصة","السعر","الترخيص","الإصدار"],["Win وMac وLinux","مجاني","AGPL-3.0"],"PromptQuorum Guide"],"ko":["Everywhere 리뷰: 데스크톱 AI",["활성 창을 필요할 때 읽음","클라우드 또는 로컬 Ollama","Windows·macOS·Linux"],["플랫폼","가격","라이선스","버전"],["Win·Mac·Linux","무료","AGPL-3.0"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "0.9.0"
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
        { label: labels[3], value: VERSION, tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `everywhere-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `everywhere-review-hero-${lang}.png`)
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
