#!/usr/bin/env node
// Hero generator for writeamp-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "WriteAmp: Tab Autocomplete for Mac",
  [
   "Suggestions on your Mac",
   "$29 once",
   "Apple Intelligence option"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS 14+",
   "$29 once",
   "Paid key"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "WriteAmp: Tab-Vervollständigung",
  [
   "Vorschläge auf dem Mac",
   "Einmalig 29 USD",
   "Apple Intelligence wählbar"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS 14+",
   "29 USD",
   "Kostenpflichtig"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "WriteAmp: autocompletado con Tab",
  [
   "Sugerencias en tu Mac",
   "29 USD una vez",
   "Con Apple Intelligence"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS 14+",
   "29 USD",
   "De pago"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "WriteAmp : compléter avec Tab",
  [
   "Suggestions sur le Mac",
   "29 USD une fois",
   "Apple Intelligence au choix"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS 14+",
   "29 USD",
   "Payante"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "WriteAmp：Tabキー入力補完",
  [
   "Mac内で候補を生成",
   "買い切り29米ドル",
   "Apple Intelligence対応"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS 14+",
   "29米ドル",
   "有料"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "WriteAmp: autocompletar com Tab",
  [
   "Sugestões no seu Mac",
   "US$ 29 uma vez",
   "Com Apple Intelligence"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS 14+",
   "US$ 29",
   "Paga"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏WriteAmp: إكمال الكتابة بمفتاح Tab",
  [
   "اقتراحات على جهازك",
   "29 دولارًا مرة واحدة",
   "يدعم Apple Intelligence"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "macOS 14+",
   "29 دولارًا",
   "مدفوع"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "WriteAmp：Tab 键自动补全",
  [
   "在本机生成提示",
   "一次性 29 美元",
   "支持 Apple Intelligence"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS 14+",
   "29 美元",
   "付费"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "WriteAmp: Tab 자동 완성",
  [
   "Mac에서 제안 생성",
   "1회 29달러",
   "Apple Intelligence 지원"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS 14+",
   "29달러",
   "유료"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '1.19.0' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/writeamp-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
