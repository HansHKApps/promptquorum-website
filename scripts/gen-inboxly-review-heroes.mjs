#!/usr/bin/env node
// Hero generator for inboxly-review (all 9 locales): title + 3 highlights + facts from apps/inboxly.ts.
// Needs the dev server: npx next dev --webpack --port 3489  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3489'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": ["Inboxly Review:|Mac Mail, Local AI", ["Mac beta, Apple silicon", "All accounts, one inbox", "AI on the Mac, per maker"], ["Platform", "Price", "License", "Version"], ["Mac", "15-day trial", "Proprietary"], "PromptQuorum Guide"],
 "de": ["Inboxly im Test:|Mac-Mail, lokale KI", ["Mac-Beta, Apple Silicon", "Alle Konten, ein Postfach", "KI lokal laut Hersteller"], ["Plattform", "Preis", "Lizenz", "Version"], ["Mac", "15 Tage Test", "Proprietär"], "PromptQuorum Guide"],
 "es": ["Reseña de Inboxly:|Correo Mac, IA local", ["Beta para Mac, Apple silicon", "Todas las cuentas, una bandeja", "IA local, según el creador"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Mac", "Prueba 15 días", "Propietaria"], "PromptQuorum Guide"],
 "fr": ["Test d\u2019Inboxly :|Mail Mac, IA locale", ["Bêta Mac, Apple silicon", "Tous les comptes, une boîte", "IA locale selon l\u2019éditeur"], ["Plateforme", "Prix", "Licence", "Version"], ["Mac", "Essai 15 jours", "Propriétaire"], "PromptQuorum Guide"],
 "ja": ["Inboxly レビュー：|MacメールのローカルAI", ["Mac向けベータ版", "全アカウントを1つの受信箱に", "メーカー説明：AIはMac上"], ["対応", "料金", "ライセンス", "バージョン"], ["Mac", "15日間試用", "プロプライエタリ"], "PromptQuorum Guide"],
 "zh": ["Inboxly 评测：|Mac 邮件与本地 AI", ["Mac 测试版", "多账户合一收件箱", "据称 AI 在 Mac 上运行"], ["平台", "价格", "许可证", "版本"], ["Mac", "试用 15 天", "专有"], "PromptQuorum Guide"],
 "pt": ["Análise do Inboxly:|E-mail Mac, IA local", ["Beta para Mac, Apple silicon", "Todas as contas, uma caixa", "IA local, diz o desenvolvedor"], ["Plataforma", "Preço", "Licença", "Versão"], ["Mac", "Teste de 15 dias", "Proprietária"], "PromptQuorum Guide"],
 "ar": ["مراجعة Inboxly:|بريد Mac محلي", ["نسخة تجريبية لـ Mac", "كل الحسابات في صندوق واحد", "الذكاء على الـ Mac بحسب المطوّر"], ["المنصة", "السعر", "الرخصة", "الإصدار"], ["Mac", "تجربة 15 يومًا", "مملوكة"], "PromptQuorum Guide"],
 "ko": ["Inboxly 리뷰:|Mac 메일과 로컬 AI", ["Mac용 베타 앱", "모든 계정을 한 받은편지함에", "개발사 설명: 로컬 AI"], ["플랫폼", "가격", "라이선스", "버전"], ["Mac", "15일 체험", "독점"], "PromptQuorum Guide"]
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
        { label: labels[3], value: "0.1.0-beta.15", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `inboxly-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `inboxly-review-hero-${lang}.png`)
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
