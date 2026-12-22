#!/usr/bin/env node
// Hero generator for 5ire-review (all 9 locales): title + 3 highlights + facts from apps/5ire.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["5ire Review: MCP Client",["MCP tools, local knowledge base","Cloud providers or Ollama","Free, modified Apache 2.0"],["Platform","Price","License","Version"],["Mac, Win, Linux","Free","Apache 2.0"],"PromptQuorum Guide"],"de":["5ire Test: MCP-Client",["MCP-Werkzeuge, lokale Wissensbasis","Cloud-Anbieter oder Ollama","Gratis, modifizierte Apache 2.0"],["Plattform","Preis","Lizenz","Version"],["Mac, Win, Linux","Gratis","Apache 2.0"],"PromptQuorum Guide"],"es":["Reseña de 5ire: cliente MCP",["Herramientas MCP, base local","Nube u Ollama","Gratis, Apache 2.0 modificada"],["Plataforma","Precio","Licencia","Versión"],["Mac, Win, Linux","Gratis","Apache 2.0"],"PromptQuorum Guide"],"fr":["Test de 5ire : client MCP",["Outils MCP, base locale","Cloud ou Ollama","Gratuit, Apache 2.0 modifiée"],["Plateforme","Prix","Licence","Version"],["Mac, Win, Linux","Gratuit","Apache 2.0"],"PromptQuorum Guide"],"ja":["5ireレビュー",["MCPとローカル知識ベース","クラウドかOllama","無料、改変Apache 2.0"],["対応環境","料金","ライセンス","バージョン"],["Mac・Win・Linux","無料","Apache 2.0"],"PromptQuorum Guide"],"zh":["5ire 评测：桌面 MCP 客户端",["MCP 工具与本地知识库","云端或 Ollama","免费，修改版 Apache 2.0"],["平台","价格","许可","版本"],["Mac、Win、Linux","免费","Apache 2.0"],"PromptQuorum Guide"],"pt":["Análise do 5ire: cliente MCP",["Ferramentas MCP, base local","Nuvem ou Ollama","Grátis, Apache 2.0 modificada"],["Plataforma","Preço","Licença","Versão"],["Mac, Win, Linux","Grátis","Apache 2.0"],"PromptQuorum Guide"],"ar":["مراجعة 5ire لسطح المكتب",["أدوات MCP وقاعدة معرفة محلية","سحابة أو Ollama","مجاني، Apache 2.0 معدّل"],["المنصة","السعر","الترخيص","الإصدار"],["Mac وWin وLinux","مجاني","Apache 2.0"],"PromptQuorum Guide"],"ko":["5ire 리뷰: MCP 클라이언트",["MCP 도구와 로컬 지식 베이스","클라우드 또는 Ollama","무료, 수정 Apache 2.0"],["플랫폼","가격","라이선스","버전"],["Mac·Win·Linux","무료","Apache 2.0"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "0.15.4"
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
    const webpPath = path.join(IMAGES_DIR, `5ire-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `5ire-review-hero-${lang}.png`)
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
