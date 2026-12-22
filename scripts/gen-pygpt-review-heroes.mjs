#!/usr/bin/env node
// Hero generator for pygpt-review (all 9 locales): title + 3 highlights + facts from apps/pygpt.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["PyGPT Review",["Windows, Linux and macOS","Your keys or local Ollama","Free, open source (MIT)"],["Platform","Price","License","Version"],["Windows, Linux, macOS","Free","MIT"],"PromptQuorum Guide"],"de":["PyGPT Test",["Windows, Linux und macOS","Eigene Schlüssel oder Ollama","Gratis, quelloffen (MIT)"],["Plattform","Preis","Lizenz","Version"],["Windows, Linux, macOS","Gratis","MIT"],"PromptQuorum Guide"],"es":["Reseña de PyGPT",["Windows, Linux y macOS","Tus claves u Ollama local","Gratis, código abierto (MIT)"],["Plataforma","Precio","Licencia","Versión"],["Windows, Linux, macOS","Gratis","MIT"],"PromptQuorum Guide"],"fr":["Test de PyGPT",["Windows, Linux et macOS","Vos clés ou Ollama local","Gratuit, open source (MIT)"],["Plateforme","Prix","Licence","Version"],["Windows, Linux, macOS","Gratuit","MIT"],"PromptQuorum Guide"],"ja":["PyGPTレビュー",["Windows・Linux・macOS","自分のキーかOllama","無料、MIT"],["対応環境","料金","ライセンス","バージョン"],["Windows・Linux・macOS","無料","MIT"],"PromptQuorum Guide"],"zh":["PyGPT 评测：桌面 AI",["支持三大桌面系统","自己的密钥或 Ollama","免费开源，MIT"],["平台","价格","许可","版本"],["Windows、Linux、macOS","免费","MIT"],"PromptQuorum Guide"],"pt":["Análise do PyGPT",["Windows, Linux e macOS","Suas chaves ou Ollama local","Grátis, código aberto (MIT)"],["Plataforma","Preço","Licença","Versão"],["Windows, Linux, macOS","Grátis","MIT"],"PromptQuorum Guide"],"ar":["مراجعة تطبيق PyGPT",["لأنظمة سطح المكتب الثلاثة","مفاتيحك أو Ollama المحلي","مجاني، ترخيص MIT"],["المنصة","السعر","الترخيص","الإصدار"],["Windows، Linux، macOS","مجاني","MIT"],"PromptQuorum Guide"],"ko":["PyGPT 리뷰: 데스크톱 AI",["Windows·Linux·macOS","내 키 또는 로컬 Ollama","무료, MIT"],["플랫폼","가격","라이선스","버전"],["Windows·Linux·macOS","무료","MIT"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "2.9.1"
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
    const webpPath = path.join(IMAGES_DIR, `pygpt-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pygpt-review-hero-${lang}.png`)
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
