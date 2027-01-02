#!/usr/bin/env node
// Hero generator for ai-agent-vision-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3411'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "AI Agent Vision: Search Videos Locally",
  [
   "Find actions and objects",
   "Local vision model",
   "Free edition"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows 10 / 11",
   "Free; paid Pro",
   "Proprietary"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "AI Agent Vision: Videos lokal durchsuchen",
  [
   "Handlungen und Objekte",
   "Lokales Bildmodell",
   "Gratisversion"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows 10 / 11",
   "Gratis; Pro kostet",
   "Proprietär"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "AI Agent Vision: busca en vídeos",
  [
   "Acciones y objetos",
   "Modelo de visión local",
   "Edición gratuita"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows 10 / 11",
   "Gratis; Pro de pago",
   "Propietaria"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "AI Agent Vision : fouillez vos vidéos",
  [
   "Actions et objets",
   "Modèle de vision local",
   "Version gratuite"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows 10 / 11",
   "Gratuit ; Pro payant",
   "Propriétaire"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "AI Agent Vision：ローカル動画検索",
  [
   "動作と物体を検索",
   "ローカル画像モデル",
   "無料版あり"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows 10 / 11",
   "無料版・Pro有料",
   "プロプライエタリ"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "AI Agent Vision: busca em vídeos",
  [
   "Ações e objetos",
   "Modelo de visão local",
   "Edição gratuita"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows 10 / 11",
   "Grátis; Pro pago",
   "Proprietária"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏AI Agent Vision: بحث محلي في الفيديو",
  [
   "أفعال وأشياء",
   "نموذج رؤية محلي",
   "نسخة مجانية"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Windows 10 / 11",
   "مجاني؛ Pro مدفوعة",
   "مغلق المصدر"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "AI Agent Vision：本地视频搜索",
  [
   "查找动作与物体",
   "本地视觉模型",
   "提供免费版"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows 10 / 11",
   "免费版；Pro 付费",
   "专有软件"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "AI Agent Vision: 로컬 영상 검색",
  [
   "동작과 사물 찾기",
   "로컬 비전 모델",
   "무료 버전"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows 10 / 11",
   "무료, Pro 유료",
   "독점"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '1.0.6' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/ai-agent-vision-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
