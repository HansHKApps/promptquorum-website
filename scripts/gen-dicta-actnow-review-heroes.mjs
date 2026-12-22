#!/usr/bin/env node
// Hero generator for dicta-actnow-review (all 9 locales): title + 3 highlights + facts from apps/dicta-actnow.ts.
// Needs the dev server: npx next dev --webpack --port 3488  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3488'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Dicta (ActNow) Review: Mac Meeting Notes', ['Meetings, files and links', 'Per developer: models on Mac', 'Paid once, 15-day trial'], ['Platform', 'Price', 'License', 'Version'], ['macOS 15+', 'One-time', 'Closed source'], 'PromptQuorum Guide'],
  de: ['Dicta (ActNow) Test: Meeting-Notizen', ['Meetings, Dateien und Links', 'Laut Entwickler: Modelle auf dem Mac', 'Einmal zahlen, 15 Tage Test'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['macOS 15+', 'Einmalig', 'Closed Source'], 'PromptQuorum Guide'],
  es: ['Reseña de Dicta (ActNow): notas en Mac', ['Reuniones, archivos y enlaces', 'Según el desarrollador: en el Mac', 'Pago único, 15 días de prueba'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['macOS 15+', 'Pago único', 'Código cerrado'], 'PromptQuorum Guide'],
  fr: ['Test de Dicta (ActNow) : notes sur Mac', ['Réunions, fichiers et liens', 'Selon le développeur : sur le Mac', 'Achat unique, 15 jours d’essai'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['macOS 15+', 'Achat unique', 'Code fermé'], 'PromptQuorum Guide'],
  pt: ['Análise do Dicta (ActNow): notas no Mac', ['Reuniões, arquivos e links', 'Segundo o desenvolvedor: no Mac', 'Pago uma vez, 15 dias de teste'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['macOS 15+', 'Pagamento único', 'Código fechado'], 'PromptQuorum Guide'],
  ja: ['Dicta レビュー：Mac議事録', ['会議・ファイル・リンク', '開発元いわく：Mac上で動作', '買い切り、15日試用'], ['対応', '料金', 'ライセンス', 'バージョン'], ['macOS 15以降', '買い切り', 'クローズドソース'], 'PromptQuorum Guide'],
  zh: ['Dicta 评测：Mac 会议纪要', ['会议、文件和链接', '开发者称：模型在 Mac 上运行', '一次性付费，试用15天'], ['平台', '价格', '许可证', '版本'], ['macOS 15+', '一次性', '闭源'], 'PromptQuorum Guide'],
  ar: ['مراجعة Dicta: اجتماعات ماك', ['اجتماعات وملفات وروابط', 'على ماك بحسب المطوّر', 'دفعة واحدة وتجربة 15 يومًا'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['macOS 15+', 'دفعة واحدة', 'مغلق المصدر'], 'PromptQuorum Guide'],
  ko: ['Dicta 리뷰: Mac 회의 노트', ['회의·파일·링크', '개발사 설명: Mac에서 실행', '일회성 결제, 15일 체험'], ['플랫폼', '가격', '라이선스', '버전'], ['macOS 15 이상', '일회성', '클로즈드 소스'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.1.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `dicta-actnow-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `dicta-actnow-review-hero-${lang}.png`)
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
