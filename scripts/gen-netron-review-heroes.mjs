#!/usr/bin/env node
// Hero generator for netron-review (all 9 locales): title + 3 highlights + facts from apps/netron.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["Netron Review",["Browser, desktop and pip","ONNX, PyTorch, Core ML, more","Free, open source (MIT)"],["Platform","Price","License","Version"],["Browser, desktop, Python","Free","MIT"],"PromptQuorum Guide"],"de":["Netron Test",["Browser, Desktop und pip","ONNX, PyTorch, Core ML, mehr","Gratis, quelloffen (MIT)"],["Plattform","Preis","Lizenz","Version"],["Browser, Desktop, Python","Gratis","MIT"],"PromptQuorum Guide"],"es":["Reseña de Netron",["Navegador, escritorio y pip","ONNX, PyTorch, Core ML y más","Gratis, código abierto (MIT)"],["Plataforma","Precio","Licencia","Versión"],["Navegador, escritorio, Python","Gratis","MIT"],"PromptQuorum Guide"],"fr":["Test de Netron",["Navigateur, bureau et pip","ONNX, PyTorch, Core ML, etc.","Gratuit, open source (MIT)"],["Plateforme","Prix","Licence","Version"],["Navigateur, bureau, Python","Gratuit","MIT"],"PromptQuorum Guide"],"ja":["Netronレビュー",["ブラウザ・PC・pip対応","ONNXやPyTorchなど","無料、MIT"],["対応環境","料金","ライセンス","バージョン"],["ブラウザ・PC・Python","無料","MIT"],"PromptQuorum Guide"],"zh":["Netron 评测",["浏览器、桌面和 pip","ONNX、PyTorch 等格式","免费开源，MIT"],["平台","价格","许可","版本"],["浏览器、桌面、Python","免费","MIT"],"PromptQuorum Guide"],"pt":["Análise do Netron",["Navegador, desktop e pip","ONNX, PyTorch, Core ML e mais","Grátis, código aberto (MIT)"],["Plataforma","Preço","Licença","Versão"],["Navegador, desktop, Python","Grátis","MIT"],"PromptQuorum Guide"],"ar":["مراجعة تطبيق Netron",["في المتصفح وعلى سطح المكتب","ملفات النماذج وليس تشغيلها","مجاني، ترخيص MIT"],["المنصة","السعر","الترخيص","الإصدار"],["متصفح وسطح مكتب وPython","مجاني","MIT"],"PromptQuorum Guide"],"ko":["Netron 리뷰",["브라우저·데스크톱·pip","ONNX, PyTorch 등 지원","무료, MIT"],["플랫폼","가격","라이선스","버전"],["브라우저·PC·Python","무료","MIT"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "9.4.1"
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
    const webpPath = path.join(IMAGES_DIR, `netron-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `netron-review-hero-${lang}.png`)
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
