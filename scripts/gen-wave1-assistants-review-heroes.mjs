#!/usr/bin/env node
// Hero generator for brave-leo-review, qwenpaw-review and lobsterai-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=brave-leo|qwenpaw|lobsterai [ONLY=en] HERO_BASE=http://localhost:3611 node scripts/gen-wave1-assistants-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3611
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3611'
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
  'brave-leo': {
    version: '1.101.68', license: 'MPL-2.0', platform: 'Windows · macOS · Linux · iOS · Android',
    L: {
      en: ['Brave Leo Review: Browser AI Assistant', ['Summarizes pages and PDFs', 'Local model via Ollama', 'Desktop bring-your-own-model'], 'Free, Premium optional'],
      de: ['Brave Leo Test: KI-Assistent im Browser', ['Fasst Seiten und PDFs zusammen', 'Lokales Modell via Ollama', 'Eigenes Modell auf dem Desktop'], 'Gratis, Premium optional'],
      es: ['Brave Leo: asistente de IA del navegador', ['Resume páginas y PDF', 'Modelo local con Ollama', 'Modelo propio en escritorio'], 'Gratis, Premium opcional'],
      fr: ['Brave Leo : assistant IA du navigateur', ['Résume pages et PDF', 'Modèle local via Ollama', 'Modèle perso sur ordinateur'], 'Gratuit, Premium en option'],
      ja: ['Brave Leo：ブラウザAI', ['ページとPDFを要約', 'Ollamaでローカルモデル', 'デスクトップで自前モデル'], '無料、Premiumは任意'],
      zh: ['Brave Leo 评测：浏览器 AI', ['总结网页和 PDF', '可接 Ollama 本地模型', '桌面版支持自带模型'], '免费，Premium 可选'],
      pt: ['Brave Leo: assistente de IA no navegador', ['Resume páginas e PDFs', 'Modelo local via Ollama', 'Modelo próprio no desktop'], 'Grátis, Premium opcional'],
      ar: ['مراجعة Brave Leo: مساعد ذكاء داخل المتصفح', ['يلخّص الصفحات وملفات PDF', 'نموذج محلي عبر Ollama', 'نموذجك الخاص على سطح المكتب'], 'مجاني، Premium اختياري'],
      ko: ['Brave Leo 리뷰: 브라우저 AI', ['페이지와 PDF 요약', 'Ollama 로컬 모델 연결', '데스크톱에서 내 모델 사용'], '무료, Premium 선택'],
    },
  },
  qwenpaw: {
    version: '2.3.1', license: 'Apache-2.0', platform: 'Windows · macOS · Linux · Docker',
    L: {
      en: ['QwenPaw Review: Personal AI Agent', ['Memory across sessions', 'Local models via Ollama', 'Chat-app channels'], 'Free'],
      de: ['QwenPaw Test: Persönlicher KI-Agent', ['Gedächtnis über Sitzungen', 'Lokale Modelle via Ollama', 'Kanäle für Chat-Apps'], 'Kostenlos'],
      es: ['QwenPaw: agente de IA personal', ['Memoria entre sesiones', 'Modelos locales con Ollama', 'Canales de apps de chat'], 'Gratis'],
      fr: ['QwenPaw : agent d’IA personnel', ['Mémoire entre sessions', 'Modèles locaux via Ollama', 'Canaux de messagerie'], 'Gratuit'],
      ja: ['QwenPaw：個人用AI', ['セッションをまたぐ記憶', 'Ollamaでローカルモデル', 'チャットアプリ連携'], '無料'],
      zh: ['QwenPaw 评测：个人 AI', ['跨会话记忆', '可用 Ollama 本地模型', '支持聊天应用渠道'], '免费'],
      pt: ['QwenPaw: agente de IA pessoal', ['Memória entre sessões', 'Modelos locais via Ollama', 'Canais de apps de chat'], 'Grátis'],
      ar: ['مراجعة QwenPaw: وكيل ذكاء شخصي', ['ذاكرة عبر الجلسات', 'نماذج محلية عبر Ollama', 'قنوات تطبيقات الدردشة'], 'مجاني'],
      ko: ['QwenPaw 리뷰: 개인 AI 에이전트', ['세션을 넘는 기억', 'Ollama 로컬 모델', '채팅 앱 채널 연동'], '무료'],
    },
  },
  lobsterai: {
    version: '2026.12.22', license: 'MIT', platform: 'macOS · Windows',
    L: {
      en: ['LobsterAI Review: Desktop AI Agent', ['Edits Office files', 'Ollama and LM Studio', 'Answers in chat apps'], 'Free app, credits optional'],
      de: ['LobsterAI Test: Desktop-KI-Agent', ['Bearbeitet Office-Dateien', 'Ollama und LM Studio', 'Antwortet in Chat-Apps'], 'App gratis, Credits optional'],
      es: ['LobsterAI: agente de IA de escritorio', ['Edita archivos de Office', 'Ollama y LM Studio', 'Responde en apps de chat'], 'App gratis, créditos opcionales'],
      fr: ['LobsterAI : agent d’IA de bureau', ['Modifie les fichiers Office', 'Ollama et LM Studio', 'Répond dans les applis'], 'Appli gratuite, crédits en option'],
      ja: ['LobsterAIレビュー：PC用AI', ['Officeファイルを編集', 'OllamaとLM Studio対応', 'チャットアプリで応答'], 'アプリ無料、クレジット任意'],
      zh: ['LobsterAI 评测：桌面 AI 智能体', ['编辑 Office 文件', '可用本地模型', '在聊天应用中回复'], '应用免费，积分可选'],
      pt: ['LobsterAI: agente de IA de desktop', ['Edita arquivos do Office', 'Ollama e LM Studio', 'Responde em apps de chat'], 'App grátis, créditos opcionais'],
      ar: ['مراجعة LobsterAI: وكيل ذكاء لسطح المكتب', ['يحرر ملفات Office', 'يدعم النماذج المحلية', 'يرد في تطبيقات الدردشة'], 'التطبيق مجاني، رصيد اختياري'],
      ko: ['LobsterAI 리뷰: 데스크톱 AI', ['Office 파일 편집', 'Ollama·LM Studio 지원', '채팅 앱에서 응답'], '앱 무료, 크레딧 선택'],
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
