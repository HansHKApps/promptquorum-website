#!/usr/bin/env node
// Hero generator for cindy-review, openagent-review and moltis-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=cindy|openagent|moltis [ONLY=en] HERO_BASE=http://localhost:3461 node scripts/gen-wave2-agents-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3461
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'zh', 'pt', 'ar', 'ko']
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'],
  de: ['Plattform', 'Preis', 'Lizenz', 'Version'],
  es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'],
  ja: ['対応', '料金', 'ライセンス', 'バージョン'],
  zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'],
  ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'],
  ko: ['플랫폼', '가격', '라이선스', '버전'],
}
const TONES = ['slate', 'emerald', 'slate', 'amber']

// per app: version, license, platform text, and per locale [title, [3 highlights], price value]
const APPS = {
  cindy: {
    version: '0.1.200', license: 'Apache-2.0', platform: 'Windows · macOS · Linux',
    L: {
      en: ['Cindy Review: AI Agent for PC and Phone', ['Claude Code, Codex and Pi', 'Local models via Ollama (beta)', 'Continue from your phone'], 'Free client'],
      de: ['Cindy Test: KI-Agent für PC und Handy', ['Claude Code, Codex und Pi', 'Lokale Modelle via Ollama (Beta)', 'Weiter am Smartphone'], 'Client kostenlos'],
      es: ['Cindy: agente de IA para PC y móvil', ['Claude Code, Codex y Pi', 'Modelos locales con Ollama (beta)', 'Continúa desde el móvil'], 'Cliente gratis'],
      fr: ['Cindy : agent d’IA pour PC et mobile', ['Claude Code, Codex et Pi', 'Modèles locaux via Ollama (bêta)', 'Suite sur le téléphone'], 'Client gratuit'],
      ja: ['Cindyレビュー：PC用AI', ['Claude CodeとCodex', 'Ollamaでローカル実行', 'スマホから続行'], 'クライアント無料'],
      zh: ['Cindy 评测：AI 智能体', ['内置 Claude Code、Codex', '可接 Ollama 本地模型', '手机上继续任务'], '客户端免费'],
      pt: ['Cindy: agente de IA para PC e celular', ['Claude Code, Codex e Pi', 'Modelos locais via Ollama (beta)', 'Continue pelo celular'], 'Cliente grátis'],
      ar: ['مراجعة Cindy: وكيل ذكاء للحاسوب والهاتف', ['ثلاثة أطر وكلاء مدمجة', 'نماذج محلية عبر Ollama (تجريبي)', 'تابع العمل من هاتفك'], 'العميل مجاني'],
      ko: ['Cindy 리뷰: PC·휴대폰 AI 에이전트', ['Codex·Pi 하니스 내장', 'Ollama 로컬 모델(베타)', '휴대폰에서 이어가기'], '클라이언트 무료'],
    },
  },
  openagent: {
    version: '2.95.1', license: 'Apache-2.0', platform: 'Windows · macOS · Linux · Docker',
    L: {
      en: ['OpenAgent Review: Self-Hosted AI Assistant', ['Single binary, no installer', 'Ollama and 30+ providers', 'Browser use and MCP tools'], 'Free'],
      de: ['OpenAgent Test: Selbst gehosteter KI-Assistent', ['Eine Binärdatei, kein Installer', 'Ollama und 30+ Anbieter', 'Browser-Steuerung und MCP'], 'Kostenlos'],
      es: ['OpenAgent: asistente de IA autoalojado', ['Un solo binario, sin instalador', 'Ollama y más de 30 proveedores', 'Navegador y herramientas MCP'], 'Gratis'],
      fr: ['OpenAgent : assistant d’IA auto-hébergé', ['Un seul binaire, sans installeur', 'Ollama et plus de 30 fournisseurs', 'Navigateur et outils MCP'], 'Gratuit'],
      ja: ['OpenAgentレビュー：自己ホストAI', ['単一バイナリで起動', 'Ollamaと30以上のAPI', 'ブラウザ操作とMCP'], '無料'],
      zh: ['OpenAgent 评测：自托管 AI 助手', ['单个可执行文件', 'Ollama 等 30+ 提供商', '浏览器操作与 MCP'], '免费'],
      pt: ['OpenAgent: assistente de IA auto-hospedado', ['Um só binário, sem instalador', 'Ollama e mais de 30 provedores', 'Navegador e ferramentas MCP'], 'Grátis'],
      ar: ['مراجعة OpenAgent: مساعد ذكاء مستضاف ذاتياً', ['ملف تنفيذي واحد دون مثبّت', 'Ollama وأكثر من 30 مزوّداً', 'تحكم بالمتصفح وأدوات MCP'], 'مجاني'],
      ko: ['OpenAgent 리뷰: 자체 호스팅 AI 비서', ['실행 파일 하나로 시작', 'Ollama 등 30개 이상', '브라우저 조작과 MCP'], '무료'],
    },
  },
  moltis: {
    version: '20261023.01', license: 'MIT', platform: 'macOS · Linux · Windows · Docker',
    L: {
      en: ['Moltis Review: Personal AI Agent Server', ['One Rust binary', 'Ollama, LM Studio, local GGUF', 'Voice input and output'], 'Free'],
      de: ['Moltis Test: Persönlicher KI-Agent-Server', ['Eine Rust-Binärdatei', 'Ollama, LM Studio, lokales GGUF', 'Spracheingabe und -ausgabe'], 'Kostenlos'],
      es: ['Moltis: servidor de agente de IA personal', ['Un solo binario en Rust', 'Ollama, LM Studio y GGUF local', 'Entrada y salida de voz'], 'Gratis'],
      fr: ['Moltis : serveur d’agent d’IA personnel', ['Un seul binaire Rust', 'Ollama, LM Studio, GGUF local', 'Entrée et sortie vocales'], 'Gratuit'],
      ja: ['Moltisレビュー：個人用AIエージェント', ['Rust製の単一バイナリ', 'OllamaやLM Studio対応', '音声の入力と出力'], '無料'],
      zh: ['Moltis 评测：个人 AI 智能体服务器', ['Rust 单一可执行文件', '支持 Ollama、LM Studio', '语音输入与输出'], '免费'],
      pt: ['Moltis: servidor de agente de IA pessoal', ['Um só binário em Rust', 'Ollama, LM Studio e GGUF local', 'Entrada e saída de voz'], 'Grátis'],
      ar: ['مراجعة Moltis: خادم وكيل ذكاء شخصي', ['ملف Rust تنفيذي واحد', 'Ollama وLM Studio وGGUF محلي', 'إدخال وإخراج صوتي'], 'مجاني'],
      ko: ['Moltis 리뷰: 개인 AI 에이전트 서버', ['Rust 실행 파일 하나', 'Ollama·LM Studio 지원', '음성 입력과 출력'], '무료'],
    },
  },
}

const app = process.env.APP
if (!APPS[app]) { console.error('set APP=' + Object.keys(APPS).join('|')); process.exit(1) }
const A = APPS[app]

async function main() {
  let generated = 0
  for (const lang of LANGS) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const [title, highlights, price] = A.L[lang]
    const lb = LABELS[lang]
    const spec = {
      lang, title, highlights,
      facts: [
        { label: lb[0], value: A.platform, tone: TONES[0] },
        { label: lb[1], value: price, tone: TONES[1] },
        { label: lb[2], value: A.license, tone: TONES[2] },
        { label: lb[3], value: A.version, tone: TONES[3] },
      ],
      footer: 'PromptQuorum Guide',
    }
    const webpPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
