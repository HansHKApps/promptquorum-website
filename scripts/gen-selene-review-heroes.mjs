#!/usr/bin/env node
// Hero generator for selene-review (all 9 locales): title + 3 highlights + facts from apps/selene.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["Selene Review: AI Agent App",["Ollama or cloud providers","MIT licence, macOS and Windows","README: no longer maintained"],["Platform","Price","License","Version"],["Mac, Windows","None listed","MIT"],"PromptQuorum Guide"],"de":["Selene Test: KI-Agenten-App",["Ollama oder Cloud-Anbieter","MIT-Lizenz, macOS und Windows","README: nicht mehr gepflegt"],["Plattform","Preis","Lizenz","Version"],["Mac, Windows","Nicht genannt","MIT"],"PromptQuorum Guide"],"es":["Reseña de Selene: agentes de IA",["Ollama o proveedores en la nube","Licencia MIT, macOS y Windows","README: ya no se mantiene"],["Plataforma","Precio","Licencia","Versión"],["Mac, Windows","No indicado","MIT"],"PromptQuorum Guide"],"fr":["Test de Selene : agents IA",["Ollama ou fournisseurs cloud","Licence MIT, macOS et Windows","README : plus maintenue"],["Plateforme","Prix","Licence","Version"],["Mac, Windows","Non indiqué","MIT"],"PromptQuorum Guide"],"ja":["Seleneレビュー",["Ollamaかクラウドを選択","MITライセンス、Mac・Windows","README：保守終了"],["対応環境","料金","ライセンス","バージョン"],["Mac・Windows","記載なし","MIT"],"PromptQuorum Guide"],"zh":["Selene 评测：AI 智能体应用",["Ollama 或云端服务商","MIT 许可，Mac 和 Windows","README：不再维护"],["平台","价格","许可","版本"],["Mac、Windows","未列出","MIT"],"PromptQuorum Guide"],"pt":["Análise do Selene: agentes de IA",["Ollama ou provedores na nuvem","Licença MIT, macOS e Windows","README: sem manutenção"],["Plataforma","Preço","Licença","Versão"],["Mac, Windows","Não listado","MIT"],"PromptQuorum Guide"],"ar":["مراجعة Selene: وكلاء الذكاء الاصطناعي",["Ollama أو مزوّدون سحابيون","ترخيص MIT، macOS وWindows","README: لم تعد تتم صيانته"],["المنصة","السعر","الترخيص","الإصدار"],["Mac وWindows","غير مذكور","MIT"],"PromptQuorum Guide"],"ko":["Selene 리뷰: AI 에이전트 앱",["Ollama 또는 클라우드 선택","MIT 라이선스, Mac·Windows","README: 유지보수 종료"],["플랫폼","가격","라이선스","버전"],["Mac·Windows","표기 없음","MIT"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "0.3.5"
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
    const webpPath = path.join(IMAGES_DIR, `selene-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `selene-review-hero-${lang}.png`)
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
