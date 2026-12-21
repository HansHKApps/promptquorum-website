#!/usr/bin/env node
// Hero generator for pr-agent-review (all 9 locales): title + 3 highlights + facts from apps/pr-agent.ts.
// Needs the dev server: npx next dev --webpack --port 3473  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3473'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ['PR-Agent Review: AI Pull Request Reviewer', ['Reviews pull requests','Ollama or cloud models','Open source, MIT'], ['Runs as','Price','License','Version'], ['Docker · CLI · CI','Free','MIT'], 'PromptQuorum Guide'],
 de: ['PR-Agent Test: KI-Reviews für Pull Requests', ['Prüft Pull Requests','Ollama oder Cloud-Modell','Open Source, MIT'], ['Betrieb','Preis','Lizenz','Version'], ['Docker · CLI · CI','Kostenlos','MIT'], 'PromptQuorum Guide'],
 es: ['PR-Agent: revisión de pull requests con IA', ['Revisa pull requests','Ollama o modelo en la nube','Código abierto, MIT'], ['Uso','Precio','Licencia','Versión'], ['Docker · CLI · CI','Gratis','MIT'], 'PromptQuorum Guide'],
 fr: ['PR-Agent : relecture IA des pull requests', ['Relit les pull requests','Ollama ou modèle cloud','Open source, MIT'], ['Modes','Prix','Licence','Version'], ['Docker · CLI · CI','Gratuit','MIT'], 'PromptQuorum Guide'],
 ja: ['PR-Agent：AIプルリクエストレビュー', ['プルリクをレビュー','Ollamaかクラウドモデル','オープンソース（MIT）'], ['実行形態','料金','ライセンス','バージョン'], ['Docker · CLI · CI','無料','MIT'], 'PromptQuorum Guide'],
 zh: ['PR-Agent：AI 拉取请求评审', ['评审拉取请求','Ollama 或云端模型','开源，MIT'], ['运行方式','价格','许可证','版本'], ['Docker · CLI · CI','免费','MIT'], 'PromptQuorum Guide'],
 pt: ['PR-Agent: revisão de pull requests com IA', ['Revisa pull requests','Ollama ou modelo em nuvem','Código aberto, MIT'], ['Uso','Preço','Licença','Versão'], ['Docker · CLI · CI','Grátis','MIT'], 'PromptQuorum Guide'],
 ar: ['PR-Agent: مراجعة طلبات السحب بالذكاء', ['يراجع طلبات السحب','Ollama أو نموذج سحابي','مفتوح المصدر، MIT'], ['التشغيل','السعر','الترخيص','الإصدار'], ['Docker · CLI · CI','مجاني','MIT'], 'PromptQuorum Guide'],
 ko: ['PR-Agent: AI 풀 리퀘스트 리뷰', ['풀 리퀘스트 검토','Ollama 또는 클라우드 모델','오픈소스, MIT'], ['실행 방식','가격','라이선스','버전'], ['Docker · CLI · CI','무료','MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.51.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `pr-agent-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pr-agent-review-hero-${lang}.png`)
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
