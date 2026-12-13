import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.BASE ?? 'http://localhost:3435'
const DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: ['Local vs Cloud AI Agents', ['Cloud: $4–4.50 per 1M', 'Local: no token fee', 'Break-even: 20–30M/month'], 'PromptQuorum Guide'],
  de: ['Lokale vs. Cloud-KI-Agenten', ['Cloud: 4–4,50 $ je 1M', 'Lokal: keine Token-Gebühr', 'Break-even: 20–30M/Monat'], 'PromptQuorum-Leitfaden'],
  fr: ['Agents IA locaux vs cloud', ['Cloud : 4–4,50 $ par 1M', 'Local : sans frais de token', 'Seuil : 20–30M par mois'], 'Guide PromptQuorum'],
  es: ['Agentes de IA local vs nube', ['Nube: $4–4,50 por 1M', 'Local: sin cuota por token', 'Equilibrio: 20–30M al mes'], 'Guía de PromptQuorum'],
  pt: ['Agentes de IA local vs nuvem', ['Nuvem: $4–4,50 por 1M', 'Local: sem taxa por token', 'Equilíbrio: 20–30M ao mês'], 'Guia PromptQuorum'],
  ja: ['ローカル vs クラウドAIエージェント', ['1M $4〜4.50', 'ローカルは課金なし', '分岐点 月2〜3千万'], 'PromptQuorumガイド'],
  zh: ['本地与云端AI代理对比', ['云端每百万$4–4.50', '本地无令牌费', '平衡点每月2–3千万'], 'PromptQuorum 指南'],
  ko: ['로컬 vs 클라우드 AI 에이전트', ['100만당 $4–4.50', '로컬은 토큰 요금 없음', '손익분기 월 2–3천만'], 'PromptQuorum 가이드'],
  ar: ['وكلاء الذكاء الاصطناعي: محلي أم سحابي', ['السحابة 4–4.50$ للمليون', 'المحلي دون رسوم للرموز', 'التعادل 20–30 مليون شهريًا'], 'دليل PromptQuorum'],
}

for (const [lang, [title, highlights, footer]] of Object.entries(SPECS)) {
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title, highlights, footer }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status}`)
  const out = path.join(DIR, `local-vs-cloud-agents-overview-hero-${lang}.webp`)
  await sharp(Buffer.from(await res.arrayBuffer())).webp({ quality: 82, effort: 6 }).toFile(out)
  console.log(out)
}
