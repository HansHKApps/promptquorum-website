#!/usr/bin/env node
// Hero generator for pagegrok-review (9 locales). Needs a dev server: npx next dev --webpack --port 3471 (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const DIR = path.join(process.cwd(), 'public/images')
// [title, highlights[3], labels[4], values[2] (platform, price), license value, footer]
const L = {
  en: ['PageGrok Review: AI Page Summaries With a Local Model Option',['Summaries in a side panel','Cloud by default','Ollama or LM Studio optional'],['Platform','Price','License','Version'],['Chromium browsers','Free + paid'],'Not stated','PromptQuorum Guide'],
  de: ['PageGrok: KI-Seitenzusammenfassung mit lokaler Option',['Zusammenfassung in der Seitenleiste','Ab Werk Cloud','Ollama oder LM Studio möglich'],['Plattform','Preis','Lizenz','Version'],['Chromium-Browser','Gratis + bezahlt'],'Nicht angegeben','PromptQuorum-Leitfaden'],
  fr: ['PageGrok, notre avis : résumés IA avec option locale',['Résumés en panneau latéral','Cloud par défaut','Ollama ou LM Studio en option'],['Plateforme','Prix','Licence','Version'],['Navigateurs Chromium','Gratuit + payant'],'Non indiquée','Guide PromptQuorum'],
  ja: ['PageGrok レビュー：ローカルモデルも使えるAI要約',['サイドパネルで要約','初期設定はクラウド','OllamaやLM Studioに対応'],['プラットフォーム','価格','ライセンス','バージョン'],['Chromium系ブラウザ','無料＋有料'],'記載なし','PromptQuorumガイド'],
  zh: ['PageGrok 评测：支持本地模型的 AI 网页总结',['侧边栏总结网页','默认云端','可选 Ollama 或 LM Studio'],['平台','价格','许可证','版本'],['Chromium 浏览器','免费 + 付费'],'未说明','PromptQuorum 指南'],
  es: ['Reseña de PageGrok: resúmenes con IA y opción local',['Resúmenes en la barra lateral','Nube por defecto','Ollama o LM Studio opcional'],['Plataforma','Precio','Licencia','Versión'],['Navegadores Chromium','Gratis + de pago'],'No indicada','Guía de PromptQuorum'],
  pt: ['Análise do PageGrok: resumos com IA e opção local',['Resumos na barra lateral','Nuvem por padrão','Ollama ou LM Studio opcional'],['Plataforma','Preço','Licença','Versão'],['Navegadores Chromium','Grátis + pago'],'Não informada','Guia PromptQuorum'],
  ar: ['مراجعة PageGrok: تلخيص بالذكاء الاصطناعي مع خيار محلي',['ملخصات في شريط جانبي','سحابي افتراضياً','Ollama أو LM Studio اختيارياً'],['المنصة','السعر','الترخيص','الإصدار'],['متصفحات Chromium','مجاني + مدفوع'],'غير مذكور','دليل PromptQuorum'],
  ko: ['PageGrok 리뷰: 로컬 모델도 지원하는 AI 요약',['사이드 패널 요약','기본은 클라우드','Ollama·LM Studio 선택 가능'],['플랫폼','가격','라이선스','버전'],['Chromium 브라우저','무료 + 유료'],'명시 없음','PromptQuorum 가이드'],
}
const TONES = ['slate', 'emerald', 'slate', 'amber']
for (const [lang, [title, highlights, labels, values, license, footer]] of Object.entries(L)) {
  if (process.env.ONLY && process.env.ONLY !== lang) continue
  const facts = [values[0], values[1], license, '1.1.4'].map((value, i) => ({ label: labels[i], value, tone: TONES[i] }))
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, facts, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status}`)
  const out = path.join(DIR, `pagegrok-review-hero-${lang}.webp`)
  await sharp(Buffer.from(await res.arrayBuffer())).webp({ lossless: true, effort: 6 }).toFile(out)
  console.log(out)
}
