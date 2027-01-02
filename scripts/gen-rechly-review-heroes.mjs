#!/usr/bin/env node
// Hero generator for rechly-review (all 9 locales). Needs the dev server (HERO_BASE overrides).
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3409'
// [title, highlights[3], [Platform, Price, License, Version labels], [platform, price, license values], footer]
const L = {
 "en": [
  "Rechly Desktop: Offline Invoicing",
  [
   "Records stay local",
   "E-invoice export",
   "Open source, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · macOS",
   "Free",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Rechly Desktop: Rechnungen offline",
  [
   "Daten bleiben lokal",
   "E-Rechnungs-Export",
   "Open Source, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · macOS",
   "Kostenlos",
   "AGPL-3.0"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "Rechly Desktop: facturas sin red",
  [
   "Datos en tu equipo",
   "Factura electrónica",
   "Código abierto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · macOS",
   "Gratis",
   "AGPL-3.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Rechly Desktop : factures hors ligne",
  [
   "Données en local",
   "Export d’e-facture",
   "Open source, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · macOS",
   "Gratuit",
   "AGPL-3.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "Rechly Desktop：オフライン請求書",
  [
   "データは手元に保存",
   "電子請求書を出力",
   "オープンソース・AGPL-3.0"
  ],
  [
   "対応環境",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · macOS",
   "無料",
   "AGPL-3.0"
  ],
  "PromptQuorumガイド"
 ],
 "pt": [
  "Rechly Desktop: faturas offline",
  [
   "Dados no computador",
   "Fatura eletrônica",
   "Código aberto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · macOS",
   "Grátis",
   "AGPL-3.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "‏Rechly Desktop: فواتير دون اتصال",
  [
   "بياناتك على جهازك",
   "تصدير الفاتورة الإلكترونية",
   "مفتوح المصدر AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Windows · macOS",
   "مجاني",
   "AGPL-3.0"
  ],
  "دليل PromptQuorum"
 ],
 "zh": [
  "Rechly Desktop：离线开票",
  [
   "数据留在本机",
   "导出电子发票",
   "开源 · AGPL-3.0"
  ],
  [
   "支持平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · macOS",
   "免费",
   "AGPL-3.0"
  ],
  "PromptQuorum 指南"
 ],
 "ko": [
  "Rechly Desktop: 오프라인 청구",
  [
   "데이터는 내 PC에",
   "전자 청구서 내보내기",
   "오픈소스 · AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · macOS",
   "무료",
   "AGPL-3.0"
  ],
  "PromptQuorum 가이드"
 ]
}

for (const [lang, [title, highlights, labels, values, footer]] of Object.entries(L)) {
  const facts = [0, 1, 2].map((i) => ({ label: labels[i], value: values[i] })).concat({ label: labels[3], value: '1.15.0' })
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675, { fit: 'inside' }).webp({ quality: 80, effort: 5 }).toFile(path.join(process.cwd(), `public/images/rechly-review-hero-${lang}.webp`))
  console.log('OK', lang)
}
