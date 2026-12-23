#!/usr/bin/env node
// Hero generator for synfu-review (all 9 locales): title + 3 highlights + facts from apps/synfu.ts.
// Needs the dev server: npx next dev --webpack --port 3777  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3777'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ["Synfu Review: Local Character Chat", ["Characters and roleplay", "Runs on your own GPU", "Adults only (18+)"], ["Platform", "Price", "License", "Version"], ["Windows", "Paid once", "Closed source"], "PromptQuorum Guide"],
 de: ["Synfu Test: Lokaler Charakter-Chat", ["Charaktere und Rollenspiel", "Läuft auf Ihrer GPU", "Nur für Erwachsene (18+)"], ["Plattform", "Preis", "Lizenz", "Version"], ["Windows", "Einmalzahlung", "Proprietär"], "PromptQuorum Guide"],
 es: ["Reseña de Synfu: chat local", ["Personajes y juego de rol", "Funciona en tu GPU", "Solo adultos (18+)"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Windows", "Pago único", "Cerrado"], "PromptQuorum Guide"],
 fr: ["Test Synfu : chat local", ["Personnages et jeu de rôle", "Tourne sur votre GPU", "Réservé aux adultes (18+)"], ["Plateforme", "Prix", "Licence", "Version"], ["Windows", "Paiement unique", "Code fermé"], "PromptQuorum Guide"],
 ja: ["Synfuレビュー：ローカルキャラチャット", ["キャラとロールプレイ", "自分のGPUで動作", "成人専用（18歳以上）"], ["対応環境", "料金", "ライセンス", "バージョン"], ["Windows", "買い切り", "非公開"], "PromptQuorum Guide"],
 zh: ["Synfu 评测：本地角色聊天", ["角色与角色扮演", "在自己的显卡上运行", "仅限成年人（18+）"], ["平台", "价格", "许可证", "版本"], ["Windows", "一次性付费", "闭源"], "PromptQuorum Guide"],
 pt: ["Análise do Synfu: chat local", ["Personagens e roleplay", "Roda na sua GPU", "Só para adultos (18+)"], ["Plataforma", "Preço", "Licença", "Versão"], ["Windows", "Pagamento único", "Fechado"], "PromptQuorum Guide"],
 ar: ["مراجعة Synfu: دردشة محلية", ["شخصيات ولعب أدوار", "يعمل على بطاقتك الرسومية", "للبالغين فقط (18+)"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Windows", "دفعة واحدة", "مغلق المصدر"], "PromptQuorum Guide"],
 ko: ["Synfu 리뷰: 로컬 캐릭터 채팅", ["캐릭터와 롤플레이", "내 GPU에서 실행", "성인 전용 (18+)"], ["플랫폼", "가격", "라이선스", "버전"], ["Windows", "일회성 결제", "비공개"], "PromptQuorum Guide"],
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
        { label: labels[3], value: '0.4.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `synfu-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `synfu-review-hero-${lang}.png`)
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
