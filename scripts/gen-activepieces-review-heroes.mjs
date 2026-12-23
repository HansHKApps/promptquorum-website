#!/usr/bin/env node
// Hero generator for activepieces-review (all 9 locales): title + 3 highlights + facts from apps/activepieces.ts.
// Needs the dev server: npx next dev --webpack --port 3597  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3597'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": ["Activepieces Review: Self-Hosted AI Automation", ["Open-source Zapier alternative","AI agents and MCP server","MIT core, self-hosted"], ["Platform","Price","License","Version"], ["Docker · Cloud","Free to self-host","MIT core"], "PromptQuorum Guide"],
 "de": ["Activepieces Test: KI-Automatisierung selbst hosten", ["Open-Source-Alternative zu Zapier","KI-Agenten und MCP-Server","MIT-Kern, selbst gehostet"], ["Plattform","Preis","Lizenz","Version"], ["Docker · Cloud","Selbsthosting gratis","MIT-Kern"], "PromptQuorum Guide"],
 "es": ["Activepieces: automatización de IA autoalojada", ["Alternativa open source a Zapier","Agentes de IA y servidor MCP","Núcleo MIT, autoalojada"], ["Plataforma","Precio","Licencia","Versión"], ["Docker · Cloud","Autoalojado gratis","Núcleo MIT"], "PromptQuorum Guide"],
 "fr": ["Activepieces : automatisation IA auto-hébergée", ["Alternative open source à Zapier","Agents IA et serveur MCP","Noyau MIT, auto-hébergé"], ["Plateforme","Prix","Licence","Version"], ["Docker · Cloud","Auto-hébergement gratuit","Noyau MIT"], "PromptQuorum Guide"],
 "ja": ["Activepieces：セルフホストのAI自動化", ["Zapierのオープンソース代替","AIエージェントとMCPサーバー","MITコア、セルフホスト"], ["対応","料金","ライセンス","バージョン"], ["Docker · Cloud","自己ホスト無料","コアはMIT"], "PromptQuorum Guide"],
 "zh": ["Activepieces 评测：自托管 AI 自动化", ["Zapier 的开源替代","AI 智能体和 MCP 服务器","核心 MIT，自托管"], ["平台","价格","许可证","版本"], ["Docker · Cloud","自托管免费","核心 MIT"], "PromptQuorum Guide"],
 "pt": ["Activepieces: automação com IA auto-hospedada", ["Alternativa open source ao Zapier","Agentes de IA e servidor MCP","Núcleo MIT, auto-hospedado"], ["Plataforma","Preço","Licença","Versão"], ["Docker · Cloud","Auto-hospedagem grátis","Núcleo MIT"], "PromptQuorum Guide"],
 "ar": ["مراجعة Activepieces: أتمتة ذكاء اصطناعي ذاتية الاستضافة", ["بديل مفتوح المصدر لـ Zapier","وكلاء ذكاء اصطناعي وخادم MCP","نواة MIT، ذاتي الاستضافة"], ["المنصة","السعر","الرخصة","الإصدار"], ["Docker · Cloud","استضافة ذاتية مجانية","نواة MIT"], "PromptQuorum Guide"],
 "ko": ["Activepieces 리뷰: 직접 호스팅 AI 자동화", ["Zapier의 오픈소스 대안","AI 에이전트와 MCP 서버","MIT 코어, 직접 호스팅"], ["플랫폼","가격","라이선스","버전"], ["Docker · Cloud","자체 호스팅 무료","MIT 코어"], "PromptQuorum Guide"]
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
        { label: labels[3], value: '0.95.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `activepieces-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `activepieces-review-hero-${lang}.png`)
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
