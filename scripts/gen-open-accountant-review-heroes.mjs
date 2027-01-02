#!/usr/bin/env node
// Hero generator for open-accountant-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "Open Accountant: Local AI Bookkeeping",
  [
   "Imports bank statements",
   "Works with Ollama",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac · Linux · Windows",
   "Free CLI",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Open Accountant: Lokale KI-Buchhaltung",
  [
   "Importiert Kontoauszüge",
   "Läuft mit Ollama",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac · Linux · Windows",
   "CLI kostenlos",
   "MIT"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "Open Accountant: contabilidad local",
  [
   "Importa extractos bancarios",
   "Funciona con Ollama",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac · Linux · Windows",
   "CLI gratis",
   "MIT"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Open Accountant : compta IA locale",
  [
   "Importe les relevés bancaires",
   "Fonctionne avec Ollama",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac · Linux · Windows",
   "CLI gratuite",
   "MIT"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "Open Accountant：ローカルAI記帳",
  [
   "銀行明細を取り込み",
   "Ollamaに対応",
   "オープンソース・MIT"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac · Linux · Windows",
   "CLIは無料",
   "MIT"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "Open Accountant: contabilidade local",
  [
   "Importa extratos bancários",
   "Funciona com Ollama",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac · Linux · Windows",
   "CLI grátis",
   "MIT"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏Open Accountant: محاسبة محلية",
  [
   "يستورد كشوف البنك",
   "يعمل مع Ollama",
   "مفتوح المصدر برخصة MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Mac · Linux · Windows",
   "الأداة مجانية",
   "MIT"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "Open Accountant：本地 AI 记账",
  [
   "导入银行流水",
   "支持 Ollama",
   "开源 · MIT"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac · Linux · Windows",
   "CLI 免费",
   "MIT"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "Open Accountant: 로컬 AI 장부",
  [
   "은행 명세서 가져오기",
   "Ollama 지원",
   "오픈소스 · MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac · Linux · Windows",
   "CLI 무료",
   "MIT"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '0.11.1' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/open-accountant-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
