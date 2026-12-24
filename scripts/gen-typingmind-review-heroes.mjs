#!/usr/bin/env node
// Hero generator for typingmind-review (all 9 locales): title + 3 highlights + facts from apps/typingmind.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["TypingMind Review: Chat Front End",["Your own API keys","Ollama and LM Studio documented","One-time license from $39"],["Platform","Price","License","Last update"],["Web, macOS","From $39","Proprietary"],"PromptQuorum Guide"],"de":["TypingMind Test: Chat-Oberfläche",["Eigene API-Schlüssel","Ollama und LM Studio dokumentiert","Einmal-Lizenz ab 39 $"],["Plattform","Preis","Lizenz","Letztes Update"],["Web, macOS","Ab 39 $","Proprietär"],"PromptQuorum Guide"],"es":["Reseña de TypingMind: interfaz de chat",["Tus propias claves de API","Ollama y LM Studio documentados","Licencia única desde 39 $"],["Plataforma","Precio","Licencia","Última act."],["Web, macOS","Desde 39 $","Propietaria"],"PromptQuorum Guide"],"fr":["Test de TypingMind : interface de chat",["Vos propres clés d’API","Ollama et LM Studio documentés","Licence unique dès 39 $"],["Plateforme","Prix","Licence","Dernière MAJ"],["Web, macOS","Dès 39 $","Propriétaire"],"PromptQuorum Guide"],"ja":["TypingMindレビュー",["自分のAPIキーで利用","OllamaとLM Studioを文書化","買い切り39ドルから"],["対応環境","料金","ライセンス","最終更新"],["Web・macOS","39ドルから","プロプライエタリ"],"PromptQuorum Guide"],"zh":["TypingMind 评测：聊天前端",["使用自有 API 密钥","文档记载 Ollama 与 LM Studio","一次性许可 $39 起"],["平台","价格","许可","最近更新"],["网页、macOS","$39 起","专有"],"PromptQuorum Guide"],"pt":["Análise do TypingMind: chat",["Suas próprias chaves de API","Ollama e LM Studio documentados","Licença única a partir de US$ 39"],["Plataforma","Preço","Licença","Última atual."],["Web, macOS","Desde US$ 39","Proprietária"],"PromptQuorum Guide"],"ar":["مراجعة TypingMind للمحادثة",["مفاتيح API الخاصة بك","ربط Ollama موثّق في الوثائق","ترخيص لمرة واحدة من 39 دولارًا"],["المنصة","السعر","الترخيص","آخر تحديث"],["ويب وmacOS","من 39 دولارًا","مملوك"],"PromptQuorum Guide"],"ko":["TypingMind 리뷰: 채팅 프런트엔드",["내 API 키로 사용","Ollama·LM Studio 문서화","일회성 라이선스 39달러부터"],["플랫폼","가격","라이선스","최근 업데이트"],["웹·macOS","39달러부터","독점"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "2026-12-22"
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
    const webpPath = path.join(IMAGES_DIR, `typingmind-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `typingmind-review-hero-${lang}.png`)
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
