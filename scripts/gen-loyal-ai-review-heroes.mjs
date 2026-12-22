#!/usr/bin/env node
// Hero generator for loyal-ai-review (all 9 locales): title + 3 highlights + facts from apps/loyal-ai.ts.
// Needs the dev server: npx next dev --webpack --port 3488  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3488'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Loyal (Underdog) Review:|Invite-Only Personal AI",
  [
   "Free, invite-only beta",
   "Maker says models run locally",
   "Mail, calendar, notes, dictation"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows beta",
   "Free, invite-only",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Loyal (Underdog) im Test:|KI nur auf Einladung",
  [
   "Kostenlos, Beta nur per Einladung",
   "Modelle laufen laut Hersteller lokal",
   "Mail, Kalender, Notizen, Diktat"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows-Beta",
   "Gratis, nur Einladung",
   "Closed Source"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Loyal (Underdog):|IA personal por invitación",
  [
   "Gratis, beta solo con invitación",
   "Modelos locales, según el desarrollador",
   "Correo, agenda, notas, dictado"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, beta Windows",
   "Gratis, invitación",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Loyal (Underdog) :|IA personnelle sur invitation",
  [
   "Gratuite, bêta sur invitation",
   "Modèles locaux, selon l’éditeur",
   "E-mails, agenda, notes, dictée"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, bêta Windows",
   "Gratuit, invitation",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Loyal（旧Underdog）レビュー：|招待制のパーソナルAI",
  [
   "無料・招待制ベータ",
   "メーカー曰くローカル動作",
   "メール・予定・メモ・音声入力"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac、Windowsベータ",
   "無料・招待制",
   "クローズドソース"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Loyal（原 Underdog）评测：|仅限受邀的个人 AI",
  [
   "免费，仅限受邀测试",
   "开发方称模型本地运行",
   "邮件、日历、纪要、语音"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows 测试版",
   "免费，需邀请",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Loyal (Underdog):|IA pessoal por convite",
  [
   "Grátis, beta só por convite",
   "Modelos locais, diz o desenvolvedor",
   "E-mail, agenda, notas, ditado"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, beta Windows",
   "Grátis, convite",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Loyal:|ذكاء شخصي بالدعوة",
  [
   "مجاني، نسخة تجريبية بالدعوة",
   "النماذج محلية بحسب المطوّر",
   "بريد وتقويم وملاحظات وإملاء"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows تجريبي",
   "مجاني، بالدعوة",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Loyal(구 Underdog) 리뷰:|초대제 개인 AI",
  [
   "무료 초대제 베타",
   "개발사 설명: 로컬 실행",
   "메일·캘린더·노트·받아쓰기"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac, Windows 베타",
   "무료, 초대제",
   "비공개 소스"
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
        { label: labels[3], value: "1.4.21", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `loyal-ai-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `loyal-ai-review-hero-${lang}.png`)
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
