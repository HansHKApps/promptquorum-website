#!/usr/bin/env node
// Hero generator for onetrainer-review (all 9 locales): title + 3 highlights + facts from apps/onetrainer.ts.
// Needs the dev server: npx next dev --webpack --port 3474  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3474'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ['OneTrainer Review: Train Image LoRAs Locally', ['LoRA, fine-tune, embeddings','Runs on your own GPU','Open source, AGPL-3.0'], ['Platform','Price','License'], ['Windows · Linux · macOS','Free','AGPL-3.0'], 'PromptQuorum Guide'],
 de: ['OneTrainer Test: Bild-LoRAs lokal trainieren', ['LoRA, Fine-Tuning, Embeddings','Läuft auf der eigenen GPU','Open Source, AGPL-3.0'], ['Plattform','Preis','Lizenz'], ['Windows · Linux · macOS','Kostenlos','AGPL-3.0'], 'PromptQuorum Guide'],
 es: ['OneTrainer: entrena LoRA de imagen en local', ['LoRA, ajuste fino, embeddings','Funciona en tu propia GPU','Código abierto, AGPL-3.0'], ['Plataforma','Precio','Licencia'], ['Windows · Linux · macOS','Gratis','AGPL-3.0'], 'PromptQuorum Guide'],
 fr: ['OneTrainer : LoRA d’images en local', ['LoRA, fine-tuning, embeddings','Sur votre propre GPU','Open source, AGPL-3.0'], ['Plateforme','Prix','Licence'], ['Windows · Linux · macOS','Gratuit','AGPL-3.0'], 'PromptQuorum Guide'],
 ja: ['OneTrainer：画像LoRAをローカル学習', ['LoRAと追加学習','自分のGPUで動作','オープンソース'], ['対応環境','料金','ライセンス'], ['Windows · Linux · macOS','無料','AGPL-3.0'], 'PromptQuorum Guide'],
 zh: ['OneTrainer：本地训练图像 LoRA', ['LoRA、微调与嵌入','使用自己的 GPU','开源，AGPL-3.0'], ['平台','价格','许可证'], ['Windows · Linux · macOS','免费','AGPL-3.0'], 'PromptQuorum Guide'],
 pt: ['OneTrainer: treine LoRA de imagem localmente', ['LoRA, fine-tuning, embeddings','Roda na sua própria GPU','Código aberto, AGPL-3.0'], ['Plataforma','Preço','Licença'], ['Windows · Linux · macOS','Grátis','AGPL-3.0'], 'PromptQuorum Guide'],
 ar: ['OneTrainer: تدريب LoRA للصور محليا', ['LoRA وضبط دقيق وتضمينات','يعمل على بطاقتك الرسومية','مفتوح المصدر، AGPL-3.0'], ['المنصة','السعر','الترخيص'], ['Windows · Linux · macOS','مجاني','AGPL-3.0'], 'PromptQuorum Guide'],
 ko: ['OneTrainer: 이미지 LoRA 로컬 학습', ['LoRA, 파인튜닝, 임베딩','내 GPU에서 실행','오픈소스, AGPL-3.0'], ['플랫폼','가격','라이선스'], ['Windows · Linux · macOS','무료','AGPL-3.0'], 'PromptQuorum Guide'],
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
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `onetrainer-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `onetrainer-review-hero-${lang}.png`)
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
