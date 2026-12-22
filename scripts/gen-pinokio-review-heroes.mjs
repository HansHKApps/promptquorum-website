#!/usr/bin/env node
// Hero generator for pinokio-review (all 9 locales): title + 3 highlights + facts from apps/pinokio.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Pinokio Review: One-Click AI App Launcher",
  [
   "Installs apps from Git scripts",
   "Runs no model itself",
   "Scripts run any command"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Pinokio Test: Ein-Klick-Launcher für KI-Apps",
  [
   "Installiert Apps per Git-Skript",
   "Bringt kein eigenes Modell mit",
   "Skripte führen beliebige Befehle aus"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Pinokio: lanzador de apps de IA en un clic",
  [
   "Instala apps con scripts de Git",
   "No ejecuta ningún modelo",
   "Los scripts ejecutan cualquier comando"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · macOS · Linux",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Pinokio : lanceur d’applis d’IA en un clic",
  [
   "Installe des applis via scripts Git",
   "N’exécute aucun modèle",
   "Les scripts lancent toute commande"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Pinokioレビュー：AIランチャー",
  [
   "Gitスクリプトでアプリを導入",
   "モデル自体は実行しない",
   "スクリプトは任意コマンドを実行"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows・macOS・Linux",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Pinokio 评测：AI 应用一键启动器",
  [
   "用 Git 脚本安装应用",
   "自身不运行模型",
   "脚本可执行任意命令"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · macOS · Linux",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Pinokio: lançador de apps de IA em um clique",
  [
   "Instala apps com scripts Git",
   "Não executa nenhum modelo",
   "Scripts executam qualquer comando"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · macOS · Linux",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Pinokio: مُشغِّل تطبيقات الذكاء الاصطناعي",
  [
   "يثبّت التطبيقات بسكربتات Git",
   "لا يشغّل نموذجًا بنفسه",
   "السكربتات تنفّذ أي أمر"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Windows · macOS · Linux",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Pinokio 리뷰: AI 앱 원클릭 런처",
  [
   "Git 스크립트로 앱 설치",
   "자체 모델은 실행 안 함",
   "스크립트는 어떤 명령도 실행"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · macOS · Linux",
   "무료",
   "MIT"
  ],
  "PromptQuorum Guide"
 ]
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
        { label: labels[3], value: '8.4.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `pinokio-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pinokio-review-hero-${lang}.png`)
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
