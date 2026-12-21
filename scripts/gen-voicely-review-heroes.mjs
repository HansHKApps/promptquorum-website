#!/usr/bin/env node
// Hero generator for voicely-review (all 9 locales): title + 3 highlights + facts from apps/voicely.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ["Voicely Review: Dictation With a Local Mode", ["Cloud by default", "Local mode in Pro", "Mac and Windows"], ["Platform", "Price", "License", "Version"], ["Mac · Windows", "Free / €12", "Closed source"], "PromptQuorum Guide"],
 de: ["Voicely Test: Diktat mit lokalem Modus", ["Standard: Cloud", "Lokaler Modus in Pro", "Mac und Windows"], ["Plattform", "Preis", "Lizenz", "Version"], ["Mac · Windows", "Gratis / 12 €", "Proprietär"], "PromptQuorum Guide"],
 es: ["Voicely: dictado con modo local", ["Nube por defecto", "Modo local en Pro", "Mac y Windows"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Mac · Windows", "Gratis / 12 €", "Cerrado"], "PromptQuorum Guide"],
 fr: ["Voicely : dictée avec mode local", ["Cloud par défaut", "Mode local en Pro", "Mac et Windows"], ["Plateforme", "Prix", "Licence", "Version"], ["Mac · Windows", "Gratuit / 12 €", "Code fermé"], "PromptQuorum Guide"],
 ja: ["Voicely：ローカルモード付き音声入力", ["標準はクラウド", "ローカル処理はPro", "MacとWindows"], ["対応環境", "料金", "ライセンス", "バージョン"], ["Mac · Windows", "無料 / 12ユーロ", "非公開"], "PromptQuorum Guide"],
 zh: ["Voicely：带本地模式的听写", ["默认云端处理", "本地模式需 Pro", "Mac 和 Windows"], ["平台", "价格", "许可证", "版本"], ["Mac · Windows", "免费 / 12欧元", "闭源"], "PromptQuorum Guide"],
 pt: ["Voicely: ditado com modo local", ["Nuvem por padrão", "Modo local no Pro", "Mac e Windows"], ["Plataforma", "Preço", "Licença", "Versão"], ["Mac · Windows", "Grátis / 12 €", "Fechado"], "PromptQuorum Guide"],
 ar: ["Voicely: إملاء مع وضع محلي", ["سحابي افتراضيًا", "الوضع المحلي في Pro", "Mac وWindows"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Mac · Windows", "مجاني / 12 يورو", "مغلق المصدر"], "PromptQuorum Guide"],
 ko: ["Voicely: 로컬 모드 받아쓰기", ["기본은 클라우드", "로컬 모드는 Pro", "Mac·Windows"], ["플랫폼", "가격", "라이선스", "버전"], ["Mac · Windows", "무료 / 12유로", "비공개"], "PromptQuorum Guide"],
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
        { label: labels[3], value: '0.5.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `voicely-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `voicely-review-hero-${lang}.png`)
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
