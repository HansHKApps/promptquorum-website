#!/usr/bin/env node
// Hero generator for keeploop-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/keeploop.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3461  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Keeploop Review: A Mac App That Connects Your AI Apps to Mail, Messages and Notes', ['Mail, Calendar, Messages, Notes, Slack', 'Block, ask or allow rules', 'Free to read, Pro one-time'], ['Platform', 'Price', 'License', 'Version'], ['Mac', 'Free + Pro', 'Closed'], 'PromptQuorum Guide'],
  de: ['Keeploop-Rezension: Mac-App verbindet KI-Apps mit Mail, Nachrichten und Notizen', ['Mail, Kalender, Nachrichten, Notizen, Slack', 'Sperren, fragen oder erlauben', 'Lesen gratis, Pro einmalig'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac', 'Gratis + Pro', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Keeploop : une appli Mac qui relie vos applis d’IA à Mail, Messages et Notes', ['Mail, Calendrier, Messages, Notes, Slack', 'Bloquer, demander ou autoriser', 'Lecture gratuite, Pro unique'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac', 'Gratuit + Pro', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de Keeploop: una app de Mac que conecta tus apps de IA con Mail, Mensajes y Notas', ['Mail, Calendario, Mensajes, Notas, Slack', 'Bloquear, preguntar o permitir', 'Leer gratis, Pro único'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac', 'Gratis + Pro', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do Keeploop: app de Mac que conecta seus apps de IA a Mail, Mensagens e Notas', ['Mail, Calendário, Mensagens, Notas, Slack', 'Bloquear, perguntar ou permitir', 'Leitura grátis, Pro único'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac', 'Grátis + Pro', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['Keeploopレビュー：AIアプリとメール・メモをつなぐMacアプリ', ['メール・予定・メモ・Slack', 'ブロック・確認・許可', '閲覧無料、Proは買い切り'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac', '無料＋Pro', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['Keeploop 评测：把 AI 应用连接到邮件、信息和备忘录的 Mac 应用', ['邮件、日历、信息、备忘录', '阻止、询问或允许', '读取免费，Pro 一次性'], ['平台', '价格', '许可证', '版本'], ['Mac', '免费 + Pro', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة Keeploop: تطبيق Mac يربط تطبيقات الذكاء الاصطناعي بـ Mail والرسائل والملاحظات', ['المصادر: Mail والتقويم والرسائل والملاحظات', 'حظر أو سؤال أو سماح', 'القراءة مجانية ودفعة واحدة لخطة Pro'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac', 'مجاني + Pro', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['Keeploop 리뷰: AI 앱을 메일·메시지·메모에 연결하는 Mac 앱', ['메일·캘린더·메모·Slack', '차단·확인·허용 규칙', '읽기 무료, Pro 1회 구매'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac', '무료 + Pro', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '0.27.30', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `keeploop-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `keeploop-review-hero-${lang}.png`)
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
