#!/usr/bin/env node
// Hero generator for boki-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "BOKI: Local AI Bookkeeping",
  [
   "AI writes drafts only",
   "Encrypted local database",
   "Read-only MCP server"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · source",
   "Free",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "BOKI: lokale KI-Buchhaltung",
  [
   "KI schreibt nur Entwürfe",
   "Verschlüsselte Datenbank",
   "Lesender MCP-Server"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · Quellcode",
   "Kostenlos",
   "AGPL-3.0"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "BOKI: contabilidad local con IA",
  [
   "La IA solo crea borradores",
   "Base local cifrada",
   "MCP de solo lectura"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · código",
   "Gratis",
   "AGPL-3.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "BOKI : comptabilité IA locale",
  [
   "L’IA rédige des brouillons",
   "Base locale chiffrée",
   "MCP en lecture seule"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · source",
   "Gratuit",
   "AGPL-3.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "BOKI：ローカルAI会計",
  [
   "AIは下書きのみ",
   "暗号化したローカルDB",
   "読み取り専用MCP"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · ソース",
   "無料",
   "AGPL-3.0"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "BOKI: contabilidade local com IA",
  [
   "A IA só cria rascunhos",
   "Banco local criptografado",
   "MCP somente leitura"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · código",
   "Grátis",
   "AGPL-3.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏BOKI: محاسبة محلية بالذكاء",
  [
   "الذكاء يكتب مسودات فقط",
   "قاعدة محلية مشفّرة",
   "خادم MCP للقراءة"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Windows · الشيفرة",
   "مجاني",
   "AGPL-3.0"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "BOKI：本地 AI 记账",
  [
   "AI 只写草稿",
   "本地数据库加密",
   "只读 MCP 服务"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · 源码",
   "免费",
   "AGPL-3.0"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "BOKI: 로컬 AI 회계",
  [
   "AI는 초안만 작성",
   "암호화된 로컬 DB",
   "읽기 전용 MCP"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · 소스",
   "무료",
   "AGPL-3.0"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '1.2.32' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/boki-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
