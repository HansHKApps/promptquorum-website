#!/usr/bin/env node
// Regenerates the 9 hero posters for /prompt-engineering/prompt-version-control-workflows (2026-12-23 refresh).
// Sparse Discover poster: localized title + 3 short highlights taken from the article's own copy; no timing or
// "seconds" claims (the earlier heroes carried them and the refreshed text no longer does).
// AR avoids the letter waw in poster text and uses " — " instead of a colon (bidi rendering).
// Usage: HERO_BASE=http://localhost:3924 node scripts/gen-prompt-version-control-heroes.mjs [lang]
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3055'
const SPEC = {
  en: { title: 'Prompt Version Control', highlights: ['Version every prompt change', 'Review, test, then merge', 'Roll back to a known version'] },
  de: { title: 'Prompt-Versionskontrolle', highlights: ['Jede Prompt-Änderung versionieren', 'Prüfen, testen, dann mergen', 'Auf bekannte Version zurückrollen'] },
  fr: { title: 'Gestion des versions de prompts', highlights: ['Versionner chaque changement', 'Relire, tester, puis fusionner', 'Revenir à une version connue'] },
  es: { title: 'Control de versiones de prompts', highlights: ['Versiona cada cambio de prompt', 'Revisa, prueba y luego fusiona', 'Vuelve a una versión conocida'] },
  pt: { title: 'Controle de versão de prompts', highlights: ['Versione cada alteração', 'Revise, teste e depois faça merge', 'Volte a uma versão conhecida'] },
  ja: { title: 'プロンプトのバージョン管理', highlights: ['変更ごとにバージョン記録', 'レビュー→テスト→マージ', '既知の版へロールバック'] },
  zh: { title: 'Prompt 版本控制', highlights: ['每次变更都有版本', '评审、测试、再合并', '可回滚到已知版本'] },
  ko: { title: '프롬프트 버전 관리', highlights: ['모든 변경에 버전 부여', '검토, 테스트, 병합', '알려진 버전으로 롤백'] },
  ar: { title: 'ضبط إصدارات التعليمات', highlights: ['رقم إصدار لكل تغيير في التعليمات', 'سجل التغييرات يسهل التراجع', 'اختبارات انحدار قبل كل دمج'] },
}
const only = process.argv[2]
for (const [lang, spec] of Object.entries(SPEC)) {
  if (only && lang !== only) continue
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, title: spec.title, highlights: spec.highlights }) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const path = `public/images/prompt-version-control-overview-hero-${lang}.webp`
  await sharp(buf).webp({ lossless: true, effort: 6 }).toFile(path)
  console.log(path, buf.length)
}
