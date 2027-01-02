#!/usr/bin/env node
// Hero generator for ragleap-core-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "RagLeap Core: AI That Asks First",
  [
   "Approval step for actions",
   "Self-hosted",
   "Ollama option"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "RagLeap Core: KI, die erst fragt",
  [
   "Freigabe vor Aktionen",
   "Selbst gehostet",
   "Ollama-Option"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "RagLeap Core: IA que pregunta",
  [
   "Aprobación de acciones",
   "Autoalojado",
   "Opción Ollama"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker",
   "Gratis",
   "MIT"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "RagLeap Core : l’IA qui demande",
  [
   "Validation des actions",
   "Auto-hébergé",
   "Option Ollama"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker",
   "Gratuit",
   "MIT"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "RagLeap Core：先に確認するAI",
  [
   "操作は承認制",
   "セルフホスト",
   "Ollama対応"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker",
   "無料",
   "MIT"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "RagLeap Core: IA que pergunta",
  [
   "Aprovação de ações",
   "Auto-hospedado",
   "Opção Ollama"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker",
   "Grátis",
   "MIT"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏RagLeap Core: ذكاء يسأل أولًا",
  [
   "موافقة على الإجراءات",
   "استضافة ذاتية",
   "خيار Ollama"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Docker",
   "مجاني",
   "MIT"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "RagLeap Core：先问再做的 AI",
  [
   "操作需批准",
   "自行托管",
   "支持 Ollama"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker",
   "免费",
   "MIT"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "RagLeap Core: 먼저 묻는 AI",
  [
   "작업 승인 단계",
   "셀프 호스팅",
   "Ollama 지원"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker",
   "무료",
   "MIT"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '0.14.13' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/ragleap-core-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
