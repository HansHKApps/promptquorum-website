#!/usr/bin/env node
// Hero generator for local-by-base-compute-review (all 9 locales): title + 3 highlights + facts from apps/local-by-base-compute.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Local by Base Compute Review: Agents on Your PC",
  [
   "Mac, Windows and Linux",
   "Models run on your computer",
   "No per-token fees"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Win, Linux",
   "No price listed",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Local by Base Compute Test: Agenten lokal",
  [
   "Mac, Windows und Linux",
   "Modelle laufen auf Ihrem Rechner",
   "Keine Token-Gebühren"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Win, Linux",
   "Kein Preis genannt",
   "Nicht quelloffen"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Local by Base Compute: agentes locales",
  [
   "Mac, Windows y Linux",
   "Modelos en tu equipo",
   "Sin tarifas por token"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Win, Linux",
   "Sin precio listado",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Local by Base Compute : agents locaux",
  [
   "Mac, Windows et Linux",
   "Modèles sur votre ordinateur",
   "Pas de frais par jeton"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Win, Linux",
   "Aucun prix indiqué",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Local by Base Computeレビュー",
  [
   "Mac・Windows・Linux",
   "モデルは自分のPCで実行",
   "トークン課金なし"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac・Win・Linux",
   "価格の記載なし",
   "非公開"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Local by Base Compute 评测",
  [
   "Mac、Windows 和 Linux",
   "模型在你的电脑上运行",
   "不按 token 收费"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Win、Linux",
   "未标价",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Local by Base Compute: agentes locais",
  [
   "Mac, Windows e Linux",
   "Modelos no seu computador",
   "Sem tarifa por token"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Win, Linux",
   "Sem preço listado",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Local by Base Compute",
  [
   "ثلاثة أنظمة لسطح المكتب",
   "النماذج على حاسوبك",
   "بلا رسوم لكل رمز"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows وLinux",
   "لا سعر مذكور",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Local by Base Compute 리뷰",
  [
   "Mac·Windows·Linux",
   "모델은 내 컴퓨터에서 실행",
   "토큰 요금 없음"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac·Win·Linux",
   "가격 미표기",
   "소스 비공개"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "0.2.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `local-by-base-compute-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `local-by-base-compute-review-hero-${lang}.png`)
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
