#!/usr/bin/env node
// Hero generator for ofintech-desk-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "OfinTech Desk: Sourced Finance Answers",
  [
   "Figures traced to source",
   "Works with Ollama",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · Mac · Linux",
   "Free to self-host",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "OfinTech Desk: Finanzen mit Quellen",
  [
   "Zahlen mit Herkunft",
   "Läuft mit Ollama",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · Mac · Linux",
   "Selbst betrieben gratis",
   "Apache-2.0"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "OfinTech Desk: cifras con origen",
  [
   "Cifras con su origen",
   "Funciona con Ollama",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · Mac · Linux",
   "Gratis autoalojado",
   "Apache-2.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "OfinTech Desk : chiffres sourcés",
  [
   "Chiffres reliés à leur source",
   "Fonctionne avec Ollama",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · Mac · Linux",
   "Gratuit chez vous",
   "Apache-2.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "OfinTech Desk：根拠のある財務AI",
  [
   "数字の出どころを表示",
   "Ollamaに対応",
   "オープンソース・Apache-2.0"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · Mac · Linux",
   "自己運用は無料",
   "Apache-2.0"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "OfinTech Desk: números com origem",
  [
   "Números com origem",
   "Funciona com Ollama",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · Mac · Linux",
   "Grátis auto-hospedado",
   "Apache-2.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏OfinTech Desk: أرقام موثقة المصدر",
  [
   "أرقام مع مصادرها",
   "يعمل مع Ollama",
   "مفتوح المصدر Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Windows · Mac · Linux",
   "مجاني ذاتيًا",
   "Apache-2.0"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "OfinTech Desk：有出处的财务 AI",
  [
   "数字可查出处",
   "支持 Ollama",
   "开源 · Apache-2.0"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · Mac · Linux",
   "自行托管免费",
   "Apache-2.0"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "OfinTech Desk: 출처 있는 재무 AI",
  [
   "숫자의 출처 표시",
   "Ollama 지원",
   "오픈소스 · Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · Mac · Linux",
   "직접 운영 무료",
   "Apache-2.0"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '1.7.0' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/ofintech-desk-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
