#!/usr/bin/env node
// Hero generator for kelivo-review (all 9 locales): title + 3 highlights + facts from apps/kelivo.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [label1..label4], [value1..value3], footer]
const L = {"en":["Kelivo Review: Chat Client",["iPhone, Android and desktop","Your own keys and endpoints","Free, open source (AGPL-3.0)"],["Platform","Price","License","Version"],["iPhone, Android, desktop","Free","AGPL-3.0"],"PromptQuorum Guide"],"de":["Kelivo Test: Chat-Client",["iPhone, Android und Desktop","Eigene Schlüssel und Endpunkte","Gratis, quelloffen (AGPL-3.0)"],["Plattform","Preis","Lizenz","Version"],["iPhone, Android, Desktop","Gratis","AGPL-3.0"],"PromptQuorum Guide"],"es":["Reseña de Kelivo",["iPhone, Android y escritorio","Tus claves y endpoints","Gratis, código abierto (AGPL-3.0)"],["Plataforma","Precio","Licencia","Versión"],["iPhone, Android, escritorio","Gratis","AGPL-3.0"],"PromptQuorum Guide"],"fr":["Test de Kelivo",["iPhone, Android et ordinateur","Vos clés et points d’accès","Gratuit, open source (AGPL-3.0)"],["Plateforme","Prix","Licence","Version"],["iPhone, Android, ordinateur","Gratuit","AGPL-3.0"],"PromptQuorum Guide"],"ja":["Kelivoレビュー",["iPhone・Android・PC対応","自分のAPIキーで利用","無料、AGPL-3.0"],["対応環境","料金","ライセンス","バージョン"],["iPhone・Android・PC","無料","AGPL-3.0"],"PromptQuorum Guide"],"zh":["Kelivo 评测：聊天客户端",["支持手机与桌面","使用自己的密钥和接口","免费开源，AGPL-3.0"],["平台","价格","许可","版本"],["iPhone、Android、桌面","免费","AGPL-3.0"],"PromptQuorum Guide"],"pt":["Análise do Kelivo",["iPhone, Android e desktop","Suas chaves e endpoints","Grátis, código aberto (AGPL-3.0)"],["Plataforma","Preço","Licença","Versão"],["iPhone, Android, desktop","Grátis","AGPL-3.0"],"PromptQuorum Guide"],"ar":["مراجعة تطبيق Kelivo",["للهاتف ولسطح المكتب","بمفاتيحك ونقاط نهايتك","مجاني، ترخيص AGPL-3.0"],["المنصة","السعر","الترخيص","الإصدار"],["هاتف وسطح مكتب","مجاني","AGPL-3.0"],"PromptQuorum Guide"],"ko":["Kelivo 리뷰: 채팅 클라이언트",["아이폰·안드로이드·데스크톱","내 API 키와 엔드포인트","무료, AGPL-3.0"],["플랫폼","가격","라이선스","버전"],["iPhone·Android·PC","무료","AGPL-3.0"],"PromptQuorum Guide"]}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const VERSION = "1.3.10"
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
    const webpPath = path.join(IMAGES_DIR, `kelivo-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kelivo-review-hero-${lang}.png`)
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
