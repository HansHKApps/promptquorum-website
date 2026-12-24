#!/usr/bin/env node
// Hero generator for recursechat-review (all 9 locales). Sparse poster: localized title + 3 neutral highlights + facts
// (price, license, platform) taken from src/lib/power-local-llm/apps/recursechat.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'recursechat-review'

const L = {
  en: { title: 'RecurseChat Review', hl: ['Mac chat app','No update for 7+ months','Cloud options need API keys'], price: 'Price', priceV: '$19.99 once', lic: 'License', licV: 'Closed source', plat: 'Platform', platV: 'Mac', footer: 'PromptQuorum Guide' },
  de: { title: 'RecurseChat Rezension', hl: ['Chat-App für den Mac','Seit 7+ Monaten kein Update','Cloud braucht API-Schlüssel'], price: 'Preis', priceV: '22,99 € einmalig', lic: 'Lizenz', licV: 'Nicht quelloffen', plat: 'Plattform', platV: 'Mac', footer: 'PromptQuorum-Leitfaden' },
  fr: { title: 'Test de RecurseChat', hl: ['Appli de chat pour Mac','Aucune mise à jour depuis 7+ mois','Cloud : clés d’API requises'], price: 'Prix', priceV: '22,99 € en achat unique', lic: 'Licence', licV: 'Code fermé', plat: 'Plateforme', platV: 'Mac', footer: 'Guide PromptQuorum' },
  es: { title: 'Reseña de RecurseChat', hl: ['App de chat para Mac','Sin actualizar hace 7+ meses','Nube: claves de API propias'], price: 'Precio', priceV: '22,99 € únicos', lic: 'Licencia', licV: 'Código cerrado', plat: 'Plataforma', platV: 'Mac', footer: 'Guía de PromptQuorum' },
  ja: { title: 'RecurseChatレビュー', hl: ['Mac用チャットアプリ','7か月以上更新なし','クラウドはAPIキーが必要'], price: '価格', priceV: '買い切り3,000円', lic: 'ライセンス', licV: 'クローズド', plat: '対応OS', platV: 'Mac', footer: 'PromptQuorumガイド' },
  zh: { title: 'RecurseChat 评测', hl: ['Mac 聊天应用','超过 7 个月未更新','云端需自备 API 密钥'], price: '价格', priceV: '一次性 $19.99', lic: '许可证', licV: '闭源', plat: '平台', platV: 'Mac', footer: 'PromptQuorum 指南' },
  pt: { title: 'Análise do RecurseChat', hl: ['App de chat para Mac','Sem atualização há 7+ meses','Nuvem exige chaves de API'], price: 'Preço', priceV: 'R$ 129,90 único', lic: 'Licença', licV: 'Código fechado', plat: 'Plataforma', platV: 'Mac', footer: 'Guia PromptQuorum' },
  ar: { title: 'مراجعة RecurseChat', hl: ['تطبيق دردشة لـ Mac','لا تحديث منذ 7+ أشهر','السحابة تحتاج مفاتيح API'], price: 'السعر', priceV: '19.99 دولارًا مرة واحدة', lic: 'الرخصة', licV: 'مغلق المصدر', plat: 'المنصة', platV: 'Mac', footer: 'دليل PromptQuorum' },
  ko: { title: 'RecurseChat 리뷰', hl: ['Mac용 채팅 앱','7개월 넘게 업데이트 없음','클라우드는 API 키 필요'], price: '가격', priceV: '일회성 ₩33,000', lic: '라이선스', licV: '비공개 소스', plat: '플랫폼', platV: 'Mac', footer: 'PromptQuorum 가이드' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: t.title,
    highlights: t.hl,
    facts: [
      { label: t.price, value: t.priceV },
      { label: t.lic, value: t.licV },
      { label: t.plat, value: t.platV },
    ],
    footer: t.footer,
  }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const png = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
    fs.writeFileSync(png, buf)
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.webp`))
    fs.unlinkSync(png)
    console.log(`OK ${lang}`)
    generated++
  } catch (e) {
    console.error(`FAIL ${lang}: ${e.message}`)
    failures.push(lang)
  }
}
console.log(`Generated ${generated}, failed ${failures.length}`)
if (failures.length) process.exitCode = 1
