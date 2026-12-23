#!/usr/bin/env node
// Hero generator for the wave-3 mixed batch (zeroclaw-review, olares-review, onlyoffice-docs-review) (9 locales each): title + 3 highlights + facts.
// Usage: APP=zeroclaw|olares|onlyoffice-docs [ONLY=en] HERO_BASE=http://localhost:3481 node scripts/gen-wave3-mixed-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3481
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'zh', 'pt', 'ar', 'ko']
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'],
  de: ['Plattform', 'Preis', 'Lizenz', 'Version'],
  es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'],
  ja: ['対応', '料金', 'ライセンス', 'バージョン'],
  zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'],
  ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'],
  ko: ['플랫폼', '가격', '라이선스', '버전'],
}
const TONES = ['slate', 'emerald', 'slate', 'amber']

// per app: version, license, platform text, and per locale [title, [3 highlights], price value]
const APPS = {
  zeroclaw: {
    version: 'v0.9.1', license: 'MIT OR Apache-2.0', platform: 'macOS · Windows · Linux · Docker',
    L: {
      en: ['ZeroClaw Review: Rust AI Agent Runtime', ['One Rust binary', '30+ chat channels', 'Ollama and local models'], 'Free'],
      de: ['ZeroClaw Test: KI-Agent-Laufzeit in Rust', ['Eine Rust-Binärdatei', 'Über 30 Chat-Kanäle', 'Ollama und lokale Modelle'], 'Kostenlos'],
      es: ['ZeroClaw: agente de IA en Rust', ['Un solo binario en Rust', 'Más de 30 canales de chat', 'Ollama y modelos locales'], 'Gratis'],
      fr: ['ZeroClaw : agent d’IA en Rust', ['Un seul binaire Rust', 'Plus de 30 canaux de chat', 'Ollama et modèles locaux'], 'Gratuit'],
      ja: ['ZeroClaw：Rust製AIエージェント', ['Rust製の単一バイナリ', '30以上のチャット連携', 'Ollamaとローカルモデル'], '無料'],
      zh: ['ZeroClaw 评测：Rust AI 智能体', ['Rust 单一可执行文件', '30 多个聊天渠道', '支持 Ollama 本地模型'], '免费'],
      pt: ['ZeroClaw: agente de IA em Rust', ['Um só binário em Rust', 'Mais de 30 canais de chat', 'Ollama e modelos locais'], 'Grátis'],
      ar: ['مراجعة ZeroClaw: وكيل ذكاء بلغة Rust', ['ملف Rust تنفيذي واحد', 'أكثر من 30 قناة دردشة', 'Ollama ونماذج محلية'], 'مجاني'],
      ko: ['ZeroClaw 리뷰: Rust AI 에이전트', ['Rust 실행 파일 하나', '30개 이상의 채팅 채널', 'Ollama 로컬 모델'], '무료'],
    },
  },
}

const app = process.env.APP
if (!APPS[app]) { console.error('set APP=' + Object.keys(APPS).join('|')); process.exit(1) }
const A = APPS[app]

async function main() {
  let generated = 0
  for (const lang of LANGS) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const [title, highlights, price] = A.L[lang]
    const lb = LABELS[lang]
    const spec = {
      lang, title, highlights,
      facts: [
        { label: lb[0], value: A.platform, tone: TONES[0] },
        { label: lb[1], value: price, tone: TONES[1] },
        { label: lb[2], value: A.license, tone: TONES[2] },
        { label: lb[3], value: A.version, tone: TONES[3] },
      ],
      footer: 'PromptQuorum Guide',
    }
    const webpPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.png`)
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
