#!/usr/bin/env node
// Hero posters for /power-local-llm/local-ai-image-generation-vs-cloud (2026-12-23 refresh).
// Old heroes carried the intro prose (truncated); the Arabic one rendered garbled.
// Needs the dev server: npx next dev --webpack --port 3762 (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3762'
const SLUG = 'local-ai-image-generation-vs-cloud'
const FOOTER = {
  en: 'Local AI Guide', de: 'Leitfaden Lokale KI', fr: 'Guide IA locale',
  es: 'Guía de IA local', pt: 'Guia de IA local', ja: 'ローカルAIガイド',
  zh: '本地AI指南', ar: 'دليل الذكاء الاصطناعي المحلي', ko: '로컬 AI 가이드',
}
const HERO = {
  en: { title: 'Local AI Images Are Free. Cloud AI Images Are Instant. Your GPU Decides.', highlights: ['Apache 2.0: Qwen-Image, FLUX schnell', 'FLUX dev: commercial limits', 'Cloud: Firefly, getimg.ai'] },
  de: { title: 'Lokale KI-Bilder sind kostenlos. Cloud-KI-Bilder sind sofort da. Ihre GPU entscheidet.', highlights: ['Apache 2.0: Qwen-Image, FLUX schnell', 'FLUX dev: kommerziell eingeschränkt', 'Cloud: Firefly, getimg.ai'] },
  fr: { title: 'Les images IA locales sont gratuites. Les images IA cloud sont instantanées. Votre GPU décide.', highlights: ['Apache 2.0 : Qwen-Image, FLUX schnell', 'FLUX dev : usage commercial limité', 'Cloud : Firefly, getimg.ai'] },
  es: { title: 'Las imágenes con IA local son gratis. Las de la nube son instantáneas. Tu GPU decide.', highlights: ['Apache 2.0: Qwen-Image, FLUX schnell', 'FLUX dev: límites comerciales', 'Nube: Firefly, getimg.ai'] },
  pt: { title: 'Imagens de IA Local São Gratuitas. Imagens de IA na Nuvem São Instantâneas. Sua GPU Decide.', highlights: ['Apache 2.0: Qwen-Image, FLUX schnell', 'FLUX dev: limites comerciais', 'Nuvem: Firefly, getimg.ai'] },
  ja: { title: 'ローカルAI画像生成は無料。クラウドAI画像は即時。決め手はGPUです。', highlights: ['Apache 2.0モデルあり', 'FLUX dev:商用制限', 'クラウド:Firefly'] },
  ko: { title: '로컬 AI 이미지는 무료입니다.\n클라우드 AI 이미지는 즉각적입니다.\n선택은 GPU가 결정합니다.', highlights: ['Apache 2.0 모델 있음', 'FLUX dev: 상업 제한', '클라우드: Firefly'] },
  zh: { title: '本地AI图像免费,云端AI图像即时,你的GPU决定选哪个', highlights: ['Apache 2.0模型', 'FLUX dev商用受限', '云端:Firefly'] },
  ar: { title: 'الصور بالذكاء الاصطناعي المحلي مجانية، والسحابي فورية، ومعالج الرسوميات (GPU) لديك هو من يقرر', highlights: ['نماذج مفتوحة بتراخيص متفاوتة', 'قيود تجارية في بعض الإصدارات', 'بدائل سحابية بلا إعداد'] },
}
const only = process.argv.slice(2).filter((a) => HERO[a])
let failed = 0
for (const lang of only.length ? only : Object.keys(HERO)) {
  try {
    const h = HERO[lang]
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, title: h.title, subtitle: '', highlights: h.highlights, footer: FOOTER[lang] }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const out = path.join('public/images', `${SLUG}-hero-${lang}.webp`)
    await sharp(Buffer.from(await res.arrayBuffer())).webp({ lossless: true, effort: 6 }).toFile(out)
    console.log('OK', out)
  } catch (e) { failed++; console.error(`FAIL ${lang}: ${e.message}`) }
}
if (failed) process.exitCode = 1
