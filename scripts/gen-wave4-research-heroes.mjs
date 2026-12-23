#!/usr/bin/env node
// Hero generator for the wave-4 research reviews (aipoch-open-science, bambooai, wren-ai), all 9 locales.
// Needs the dev server: npx next dev --webpack --port 3641  (HERO_BASE overrides). Usage: APP=bambooai [ONLY=de] node scripts/gen-wave4-research-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3641'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'], de: ['Plattform', 'Preis', 'Lizenz', 'Version'], es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'], ja: ['対応', '料金', 'ライセンス', 'バージョン'], zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'], ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ko: ['플랫폼', '가격', '라이선스', '버전'],
}
const FOOTER = 'PromptQuorum Guide'
// per app: version, license, per-locale [title, [3 highlights], [platform value, price value]]
const APPS = {
  'aipoch-open-science': {
    version: '1.4.7', license: 'Apache-2.0',
    L: {
      en: ['AIPOCH Open-Science Review: Research Workbench', ['Agent runs Python and R', 'Local models via Ollama', 'Open source, Apache-2.0'], ['macOS · Windows · Linux', 'Free, open source']],
      de: ['AIPOCH Open-Science Test: Forschungs-App', ['Agent führt Python und R aus', 'Lokale Modelle via Ollama', 'Open Source, Apache-2.0'], ['macOS · Windows · Linux', 'Kostenlos, Open Source']],
      es: ['AIPOCH Open-Science: banco de investigación', ['El agente ejecuta Python y R', 'Modelos locales con Ollama', 'Código abierto, Apache-2.0'], ['macOS · Windows · Linux', 'Gratis, código abierto']],
      fr: ['AIPOCH Open-Science : atelier de recherche', ['L’agent exécute Python et R', 'Modèles locaux via Ollama', 'Open source, Apache-2.0'], ['macOS · Windows · Linux', 'Gratuit, open source']],
      ja: ['AIPOCH Open-Science：研究ワークベンチ', ['PythonとRを実行', 'Ollamaでローカルモデル', 'オープンソース（Apache-2.0）'], ['macOS · Windows · Linux', '無料・オープンソース']],
      zh: ['AIPOCH Open-Science 评测：科研工作台', ['智能体运行 Python 和 R', '可用 Ollama 本地模型', '开源，Apache-2.0'], ['macOS · Windows · Linux', '免费，开源']],
      pt: ['AIPOCH Open-Science: bancada de pesquisa', ['Agente executa Python e R', 'Modelos locais com Ollama', 'Código aberto, Apache-2.0'], ['macOS · Windows · Linux', 'Grátis, código aberto']],
      ar: ['مراجعة AIPOCH Open-Science: منصة بحث', ['وكيل ينفّذ شيفرة Python و R', 'نماذج محلية عبر Ollama', 'مفتوح المصدر، Apache-2.0'], ['macOS · Windows · Linux', 'مجاني، مفتوح المصدر']],
      ko: ['AIPOCH Open-Science 리뷰: 연구 도구', ['에이전트가 Python·R 실행', 'Ollama 로컬 모델 지원', '오픈소스, Apache-2.0'], ['macOS · Windows · Linux', '무료, 오픈소스']],
    },
  },
  bambooai: {
    version: '2.11.0', license: 'MIT',
    L: {
      en: ['BambooAI Review: Verifiable Data Analysis', ['Agent writes and replays Python', 'Local models: Ollama, vLLM', 'Open source, MIT'], ['pip · Docker · hosted', 'Free self-hosted']],
      de: ['BambooAI Test: überprüfbare Datenanalyse', ['Agent schreibt und wiederholt Python', 'Lokale Modelle: Ollama, vLLM', 'Open Source, MIT'], ['pip · Docker · gehostet', 'Selbst gehostet kostenlos']],
      es: ['BambooAI: análisis de datos verificable', ['El agente escribe y repite Python', 'Modelos locales: Ollama, vLLM', 'Código abierto, MIT'], ['pip · Docker · alojado', 'Gratis autoalojado']],
      fr: ['BambooAI : analyse de données vérifiable', ['L’agent écrit et rejoue Python', 'Modèles locaux : Ollama, vLLM', 'Open source, MIT'], ['pip · Docker · hébergé', 'Gratuit auto-hébergé']],
      ja: ['BambooAI：検証できるデータ分析', ['Pythonを書き再実行して検証', 'Ollama・vLLMのローカルモデル', 'オープンソース（MIT）'], ['pip · Docker · ホスト版', '無料（セルフホスト）']],
      zh: ['BambooAI 评测：可验证的数据分析', ['智能体编写并重放 Python', '本地模型：Ollama、vLLM', '开源，MIT'], ['pip · Docker · 托管版', '自托管免费']],
      pt: ['BambooAI: análise de dados verificável', ['Agente escreve e reexecuta Python', 'Modelos locais: Ollama, vLLM', 'Código aberto, MIT'], ['pip · Docker · hospedado', 'Grátis auto-hospedado']],
      ar: ['مراجعة BambooAI: تحليل بيانات قابل للتحقق', ['وكيل يكتب Python ويعيد تشغيله', 'نماذج محلية عبر Ollama و vLLM', 'مفتوح المصدر، MIT'], ['pip · Docker · مستضاف', 'مجاني ذاتي الاستضافة']],
      ko: ['BambooAI 리뷰: 검증 가능한 데이터 분석', ['에이전트가 Python 작성·재실행', '로컬 모델: Ollama, vLLM', '오픈소스, MIT'], ['pip · Docker · 호스팅', '자체 호스팅 무료']],
    },
  },
  'wren-ai': {
    version: '0.19.0', license: 'Apache-2.0',
    L: {
      en: ['Wren AI Review: Semantic Layer for Agents', ['Governed text-to-SQL, 22+ sources', 'MCP server, CLI, Python SDK', 'Open core, Apache-2.0'], ['Python CLI · self-hosted', 'Open core']],
      de: ['Wren AI Test: Semantik-Ebene für Agenten', ['Geregeltes Text-to-SQL, 22+ Quellen', 'MCP-Server, CLI, Python-SDK', 'Open Core, Apache-2.0'], ['Python-CLI · selbst gehostet', 'Open Core']],
      es: ['Wren AI: capa semántica para agentes', ['Text-to-SQL gobernado, 22+ fuentes', 'Servidor MCP, CLI, SDK de Python', 'Open core, Apache-2.0'], ['CLI de Python · autoalojado', 'Open core']],
      fr: ['Wren AI : couche sémantique pour agents', ['Text-to-SQL encadré, 22+ sources', 'Serveur MCP, CLI, SDK Python', 'Open core, Apache-2.0'], ['CLI Python · auto-hébergé', 'Open core']],
      ja: ['Wren AI：エージェント向け意味層', ['22以上のデータ源にtext-to-SQL', 'MCPサーバー・CLI・SDK', 'オープンコア（Apache-2.0）'], ['Python CLI · セルフホスト', 'オープンコア']],
      zh: ['Wren AI 评测：面向智能体的语义层', ['22+ 数据源的受控 text-to-SQL', 'MCP 服务器、CLI、Python SDK', '开放核心，Apache-2.0'], ['Python CLI · 自托管', '开放核心']],
      pt: ['Wren AI: camada semântica para agentes', ['Text-to-SQL governado, 22+ fontes', 'Servidor MCP, CLI, SDK Python', 'Open core, Apache-2.0'], ['CLI Python · auto-hospedado', 'Open core']],
      ar: ['مراجعة Wren AI: طبقة دلالية للوكلاء', ['Text-to-SQL منضبط، 22+ مصدرًا', 'خادم MCP وCLI وSDK لـ Python', 'نواة مفتوحة، Apache-2.0'], ['Python CLI · ذاتي الاستضافة', 'نواة مفتوحة']],
      ko: ['Wren AI 리뷰: 에이전트용 시맨틱 레이어', ['22개 이상 소스의 text-to-SQL', 'MCP 서버, CLI, Python SDK', '오픈 코어, Apache-2.0'], ['Python CLI · 자체 호스팅', '오픈 코어']],
    },
  },
}
const TONES = ['slate', 'emerald', 'slate', 'amber']
const slug = process.env.APP
const app = APPS[slug]
if (!app) { console.error('set APP=' + Object.keys(APPS).join('|')); process.exit(1) }

async function main() {
  let generated = 0
  for (const [lang, [title, highlights, [platform, price]]] of Object.entries(app.L)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const lab = LABELS[lang]
    const spec = { lang, title, highlights, facts: [
      { label: lab[0], value: platform, tone: TONES[0] }, { label: lab[1], value: price, tone: TONES[1] },
      { label: lab[2], value: app.license, tone: TONES[2] }, { label: lab[3], value: app.version, tone: TONES[3] }], footer: FOOTER }
    const webpPath = path.join(IMAGES_DIR, `${slug}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const pngPath = path.join(IMAGES_DIR, `${slug}-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, Buffer.from(await res.arrayBuffer()))
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log('  ' + webpPath); generated++
    } catch (e) { console.error(`FAILED ${lang}:`, e.message) }
  }
  console.log('done:', generated)
}
main()
