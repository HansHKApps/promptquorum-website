#!/usr/bin/env node
// Hero generator for the wave-5 no-code reviews (nocobase, budibase, tooljet; all 9 locales each): title + 3 highlights + facts.
// Usage: APP=nocobase node scripts/gen-wave5-nocode-review-heroes.mjs   (ONLY=de limits to one locale)
// Needs the dev server: npx next dev --webpack --port 3591  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3591'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'], de: ['Plattform', 'Preis', 'Lizenz', 'Version'], es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'], ja: ['対応', '料金', 'ライセンス', 'バージョン'], zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'], ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ko: ['플랫폼', '가격', '라이선스', '버전'],
}

// per app: version, platform value, then per locale [title, highlights[3], price value, license value]
const APPS = {
  nocobase: {
    version: '2.2.64', platform: 'Docker · nb CLI',
    l: {
      en: ['NocoBase Review: Self-Hosted No-Code', ['AI employees with permissions', 'Ollama local models listed', 'Free Community Edition'], 'Community free', 'Apache-2.0 + terms'],
      de: ['NocoBase Test: No-Code selbst hosten', ['KI-Mitarbeiter mit Berechtigungen', 'Lokale Ollama-Modelle genannt', 'Community-Edition gratis'], 'Community gratis', 'Apache-2.0 + Zusätze'],
      es: ['NocoBase: no-code autoalojado', ['Empleados de IA con permisos', 'Modelos locales de Ollama', 'Edición Community gratis'], 'Community gratis', 'Apache-2.0 + condiciones'],
      fr: ['NocoBase : no-code auto-hébergé', ['Employés IA avec permissions', 'Modèles locaux Ollama cités', 'Édition Community gratuite'], 'Community gratuite', 'Apache-2.0 + conditions'],
      ja: ['NocoBase：ノーコード基盤', ['権限付きAI従業員', 'Ollamaローカルモデル対応', 'セルフホスト可・無料版あり'], 'Community無料', 'Apache-2.0＋追加条件'],
      zh: ['NocoBase 评测：无代码平台', ['带权限的 AI 员工', '支持 Ollama 本地模型', 'Community 版免费'], 'Community 免费', 'Apache-2.0 加条款'],
      pt: ['NocoBase: no-code auto-hospedado', ['Funcionários de IA com permissões', 'Modelos locais do Ollama', 'Edição Community grátis'], 'Community grátis', 'Apache-2.0 + condições'],
      ar: ['مراجعة NocoBase: بلا كود مستضاف ذاتيًا', ['موظفو ذكاء اصطناعي بصلاحيات', 'نماذج Ollama المحلية مذكورة', 'إصدار Community مجاني'], 'Community مجاني', 'Apache-2.0 + شروط'],
      ko: ['NocoBase 리뷰: 셀프 호스팅 노코드', ['권한이 있는 AI 직원', 'Ollama 로컬 모델 지원', 'Community 에디션 무료'], 'Community 무료', 'Apache-2.0 + 추가 조건'],
    },
  },
  budibase: {
    version: '4.6.0', platform: 'Docker · Compose · K8s',
    l: {
      en: ['Budibase Review: Self-Hosted Apps and Agents', ['Agents with OpenAI-compatible models', 'Free Community plan', 'Self-host with one command'], 'Community free', 'GPL-3.0 overall'],
      de: ['Budibase Test: Apps und Agenten selbst hosten', ['Agenten mit OpenAI-kompatiblen Modellen', 'Community-Tarif kostenlos', 'Ein Befehl zum Selbst-Hosten'], 'Community gratis', 'GPL-3.0 gesamt'],
      es: ['Budibase: apps y agentes autoalojados', ['Agentes con modelos compatibles OpenAI', 'Plan Community gratis', 'Autoaloja con un solo comando'], 'Community gratis', 'GPL-3.0 en conjunto'],
      fr: ['Budibase : apps et agents auto-hébergés', ['Agents avec modèles compatibles OpenAI', 'Offre Community gratuite', 'Auto-hébergement en une commande'], 'Community gratuit', 'GPL-3.0 global'],
      ja: ['Budibase：社内アプリ基盤', ['OpenAI互換モデルに対応', 'Communityプランは無料', 'コマンド1つでセルフホスト'], 'Community無料', 'GPL-3.0（全体）'],
      zh: ['Budibase 评测：内部应用与智能体', ['支持 OpenAI 兼容模型', 'Community 套餐免费', '一条命令即可自托管'], 'Community 免费', '整体 GPL-3.0'],
      pt: ['Budibase: apps e agentes auto-hospedados', ['Agentes com modelos compatíveis OpenAI', 'Plano Community grátis', 'Auto-hospede com um comando'], 'Community grátis', 'GPL-3.0 no geral'],
      ar: ['مراجعة Budibase: تطبيقات ووكلاء', ['وكلاء مع نماذج متوافقة مع OpenAI', 'خطة Community مجانية', 'استضافة ذاتية بأمر واحد'], 'Community مجاني', 'GPL-3.0 إجمالًا'],
      ko: ['Budibase 리뷰: 셀프 호스팅 앱', ['OpenAI 호환 모델 지원', 'Community 요금제 무료', '명령 하나로 셀프 호스팅'], 'Community 무료', 'GPL-3.0(전체)'],
    },
  },
  tooljet: {
    version: '4.0.17-lts', platform: 'Docker · Compose · K8s',
    l: {
      en: ['ToolJet Review: Self-Hosted Builder, Cloud AI', ['AI app generation and MCP server', 'AI uses cloud model providers', 'Free Community Edition'], 'Community free', 'AGPL-3.0'],
      de: ['ToolJet Test: selbst gehostet, KI aus der Cloud', ['KI-App-Erzeugung und MCP-Server', 'KI nutzt Cloud-Modellanbieter', 'Community-Edition gratis'], 'Community gratis', 'AGPL-3.0'],
      es: ['ToolJet: autoalojado, IA en la nube', ['Generación de apps con IA y MCP', 'La IA usa modelos en la nube', 'Edición Community gratis'], 'Community gratis', 'AGPL-3.0'],
      fr: ['ToolJet : auto-hébergé, IA dans le cloud', ['Génération d’apps par IA et MCP', 'IA via modèles cloud', 'Édition Community gratuite'], 'Community gratuit', 'AGPL-3.0'],
      ja: ['ToolJet：社内ツール基盤', ['AIアプリ生成とMCPサーバー', 'AIはクラウドモデルを利用', 'Community版は無料'], 'Community無料', 'AGPL-3.0'],
      zh: ['ToolJet 评测：内部工具', ['AI 应用生成和 MCP 服务器', 'AI 使用云端模型提供方', '社区版免费'], '社区版免费', 'AGPL-3.0'],
      pt: ['ToolJet: auto-hospedado, IA na nuvem', ['Geração de apps por IA e MCP', 'IA usa modelos na nuvem', 'Edição Community grátis'], 'Community grátis', 'AGPL-3.0'],
      ar: ['مراجعة ToolJet: استضافة ذاتية', ['توليد تطبيقات بالذكاء الاصطناعي وMCP', 'الذكاء الاصطناعي عبر نماذج سحابية', 'إصدار Community مجاني'], 'Community مجاني', 'AGPL-3.0'],
      ko: ['ToolJet 리뷰: 셀프 호스팅 도구', ['AI 앱 생성과 MCP 서버', 'AI는 클라우드 모델 사용', 'Community 에디션 무료'], 'Community 무료', 'AGPL-3.0'],
    },
  },
}

const APP = process.env.APP
if (!APPS[APP]) { console.error('Set APP=' + Object.keys(APPS).join('|')); process.exit(1) }
const TONES = ['slate', 'emerald', 'slate', 'amber']
const cfg = APPS[APP]
const SPECS = Object.fromEntries(Object.entries(cfg.l).map(([lang, [title, highlights, price, license]]) => [lang, {
  title, highlights,
  facts: [
    { label: LABELS[lang][0], value: cfg.platform, tone: TONES[0] },
    { label: LABELS[lang][1], value: price, tone: TONES[1] },
    { label: LABELS[lang][2], value: license, tone: TONES[2] },
    { label: LABELS[lang][3], value: cfg.version, tone: TONES[3] },
  ],
  footer: 'PromptQuorum Guide',
}]))

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `${APP}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, ...spec }) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${APP}-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) { console.error(`FAILED ${lang}:`, e.message) }
  }
  console.log(`done: ${generated}`)
}
main()
