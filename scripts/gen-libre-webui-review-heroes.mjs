#!/usr/bin/env node
// Hero generator for libre-webui-review (all 9 locales): title + 3 highlights + facts from apps/libre-webui.ts.
// Needs the dev server: npx next dev --webpack --port 3641  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3641'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": ["Libre WebUI Review: Self-Hosted Chat Workspace", ["Web workspace for Ollama","Documents, tools, agent tasks","Apache 2.0, self-hosted"], ["Platform","Price","License","Version"], ["npx · Docker","Per maker: no charge","Apache 2.0"], "PromptQuorum Guide"],
 "de": ["Libre WebUI im Test: selbst gehostet", ["Web-Arbeitsbereich für Ollama","Dokumente, Tools, Agenten","Apache 2.0, selbst gehostet"], ["Plattform","Preis","Lizenz","Version"], ["npx · Docker","Laut Hersteller ohne Gebühr","Apache 2.0"], "PromptQuorum Guide"],
 "es": ["Libre WebUI: espacio autoalojado", ["Espacio web para Ollama","Documentos, herramientas, agentes","Apache 2.0, autoalojado"], ["Plataforma","Precio","Licencia","Versión"], ["npx · Docker","Sin coste según el fabricante","Apache 2.0"], "PromptQuorum Guide"],
 "fr": ["Libre WebUI : espace auto-hébergé", ["Espace web pour Ollama","Documents, outils, agents","Apache 2.0, auto-hébergé"], ["Plateforme","Prix","Licence","Version"], ["npx · Docker","Sans frais selon l’éditeur","Apache 2.0"], "PromptQuorum Guide"],
 "ja": ["Libre WebUI：セルフホスト型ワークスペース", ["Ollama向けWebワークスペース","文書・ツール・エージェント","Apache 2.0、セルフホスト"], ["対応","料金","ライセンス","バージョン"], ["npx · Docker","メーカーによると無償","Apache 2.0"], "PromptQuorum Guide"],
 "zh": ["Libre WebUI 评测：自托管工作区", ["面向 Ollama 的网页工作区","文档、工具、智能体","Apache 2.0，自托管"], ["平台","价格","许可证","版本"], ["npx · Docker","据开发方称不收费","Apache 2.0"], "PromptQuorum Guide"],
 "pt": ["Libre WebUI: espaço auto-hospedado", ["Espaço web para Ollama","Documentos, ferramentas, agentes","Apache 2.0, auto-hospedado"], ["Plataforma","Preço","Licença","Versão"], ["npx · Docker","Sem custo segundo o fabricante","Apache 2.0"], "PromptQuorum Guide"],
 "ar": ["مراجعة Libre WebUI: مساحة مستضافة ذاتيًا", ["مساحة ويب لـ Ollama","مستندات وأدوات ووكلاء","Apache 2.0، مستضاف ذاتيًا"], ["المنصة","السعر","الرخصة","الإصدار"], ["npx · Docker","بلا رسوم بحسب المطوّر","Apache 2.0"], "PromptQuorum Guide"],
 "ko": ["Libre WebUI 리뷰: 셀프 호스팅", ["Ollama용 웹 작업 공간","문서·도구·에이전트","Apache 2.0, 셀프 호스팅"], ["플랫폼","가격","라이선스","버전"], ["npx · Docker","개발사 설명: 무료","Apache 2.0"], "PromptQuorum Guide"]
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
        { label: labels[3], value: '0.47.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `libre-webui-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `libre-webui-review-hero-${lang}.png`)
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
