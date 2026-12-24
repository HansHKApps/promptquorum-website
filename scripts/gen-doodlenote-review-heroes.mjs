#!/usr/bin/env node
// Hero generator for doodlenote-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights (<= 7 words;
// <= 16 characters for zh/ja/ko) + facts (price, license, platforms) from src/lib/power-local-llm/apps/doodlenote.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3434'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'doodlenote-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Meetings transcribed on-device', 'Notes from local model or your key', 'MIT licensed, no bot in the call'], price: 'Price', priceV: 'Local app free per maker', lic: 'License', licV: 'MIT', plat: 'Runs on', platV: 'Mac, Windows beta', footer: 'PromptQuorum Guide' },
  de: { hl: ['Meetings auf dem Gerät transkribiert', 'Notizen per lokalem Modell oder Schlüssel', 'MIT-Lizenz, kein Bot im Call'], price: 'Preis', priceV: 'Lokale App laut Hersteller kostenlos', lic: 'Lizenz', licV: 'MIT', plat: 'Läuft auf', platV: 'Mac, Windows-Beta', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Réunions transcrites sur l\'appareil', 'Notes par modèle local ou votre clé', 'Licence MIT, sans bot dans l\'appel'], price: 'Prix', priceV: 'App locale gratuite selon le fabricant', lic: 'Licence', licV: 'MIT', plat: 'Fonctionne sur', platV: 'Mac, Windows bêta', footer: 'Guide PromptQuorum' },
  es: { hl: ['Reuniones transcritas en el dispositivo', 'Notas con modelo local o tu clave', 'Licencia MIT, sin bot en la llamada'], price: 'Precio', priceV: 'App local gratis según el fabricante', lic: 'Licencia', licV: 'MIT', plat: 'Funciona en', platV: 'Mac, Windows beta', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['会議をデバイス上で文字起こし', 'ローカルモデルか自分のキー', 'MIT・通話にボットなし'], price: '価格', priceV: 'ローカル版は無料（メーカー）', lic: 'ライセンス', licV: 'MIT', plat: '動作環境', platV: 'Mac、Windowsベータ', footer: 'PromptQuorumガイド' },
  zh: { hl: ['会议在设备上转写', '本地模型或自备密钥', 'MIT，通话无机器人'], price: '价格', priceV: '本地版免费（厂商称）', lic: '许可证', licV: 'MIT', plat: '运行于', platV: 'Mac、Windows 测试版', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Reuniões transcritas no dispositivo', 'Notas com modelo local ou sua chave', 'Licença MIT, sem bot na chamada'], price: 'Preço', priceV: 'App local grátis segundo o fabricante', lic: 'Licença', licV: 'MIT', plat: 'Roda em', platV: 'Mac, Windows beta', footer: 'Guia PromptQuorum' },
  ar: { hl: ['نسخ الاجتماعات على الجهاز', 'نموذج محلي أو مفتاحك', 'رخصة MIT ودون روبوت'], price: 'السعر', priceV: 'التطبيق المحلي مجاني بحسب الشركة', lic: 'الترخيص', licV: 'MIT', plat: 'يعمل على', platV: 'Mac وWindows تجريبي', footer: 'دليل PromptQuorum' },
  ko: { hl: ['회의를 기기에서 전사', '로컬 모델 또는 내 키', 'MIT, 통화에 봇 없음'], price: '가격', priceV: '로컬 앱 무료(제조사)', lic: '라이선스', licV: 'MIT', plat: '실행 환경', platV: 'Mac, Windows 베타', footer: 'PromptQuorum 가이드' },
}

// Arabic poster title: shortened so the RTL wrap in /api/hero-image does not scramble the Latin names (same fix as minutes-review).
const AR_TITLE = 'مراجعة DoodleNote — محاضر اجتماعات محلية وإملاء Bark'

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: lang === 'ar' ? AR_TITLE : stripMd(article[lang].title),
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
