#!/usr/bin/env node
// Hero generator for guaardvark-review (all 9 locales). Same poster style as chocky-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/guaardvark.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3461  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Guaardvark Review: Free Self-Hosted AI Studio on Your GPU', ['Free, MIT license', 'Chat, agents, video, images, voice', 'Linux, Windows 11, Mac'], ['Platform', 'Price', 'License', 'Version'], ['Linux, Win, Mac', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['Guaardvark Rezension: Gratis-KI-Studio auf Ihrer GPU', ['Gratis, MIT-Lizenz', 'Chat, Agenten, Video, Bilder, Sprache', 'Linux, Windows 11, Mac'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Linux, Win, Mac', 'Gratis', 'MIT'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Guaardvark : studio d’IA gratuit sur votre GPU', ['Gratuit, licence MIT', 'Chat, agents, vidéo, images, voix', 'Linux, Windows 11, Mac'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Linux, Win, Mac', 'Gratuit', 'MIT'], 'Guide PromptQuorum'],
  es: ['Reseña de Guaardvark: estudio de IA gratis en tu GPU', ['Gratis, licencia MIT', 'Chat, agentes, vídeo, imágenes, voz', 'Linux, Windows 11, Mac'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Linux, Win, Mac', 'Gratis', 'MIT'], 'Guía de PromptQuorum'],
  pt: ['Análise do Guaardvark: estúdio de IA grátis na sua GPU', ['Grátis, licença MIT', 'Chat, agentes, vídeo, imagens, voz', 'Linux, Windows 11, Mac'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Linux, Win, Mac', 'Grátis', 'MIT'], 'Guia PromptQuorum'],
  ja: ['Guaardvarkレビュー：自分のGPUで動く無料AIスタジオ', ['無料・MITライセンス', 'チャット・エージェント・動画・画像・音声', 'Linux・Windows 11・Mac'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Linux・Win・Mac', '無料', 'MIT'], 'PromptQuorumガイド'],
  zh: ['Guaardvark 评测：在你自己 GPU 上运行的免费 AI 工作室', ['免费，MIT 许可', '聊天、智能体、视频、图像、语音', 'Linux、Windows 11、Mac'], ['平台', '价格', '许可证', '版本'], ['Linux、Win、Mac', '免费', 'MIT'], 'PromptQuorum 指南'],
  ar: ['مراجعة Guaardvark: استوديو ذكاء اصطناعي مجاني على بطاقتك', ['مجاني وبترخيص MIT', 'دردشة ووكلاء وفيديو وصور وصوت', 'لينكس وويندوز 11 وماك'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['لينكس وويندوز وماك', 'مجاني', 'MIT'], 'دليل PromptQuorum'],
  ko: ['Guaardvark 리뷰: 내 GPU에서 쓰는 무료 AI 스튜디오', ['무료, MIT 라이선스', '채팅·에이전트·영상·이미지·음성', 'Linux·Windows 11·Mac'], ['플랫폼', '가격', '라이선스', '버전'], ['Linux·Win·Mac', '무료', 'MIT'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '3.11.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `guaardvark-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `guaardvark-review-hero-${lang}.png`)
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
