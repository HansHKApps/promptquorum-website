// Local AI App Directory — Jenny by flagDiZero (layer: Android personal AI agent; free GitHub APK with bring-your-own model)
// Added 2026-12-25 at the owner's request. No maker outreach; no founder badge. Not tested hands-on.
// Facts verified 2026-12-25 against: jenny.flagdizero.com (home, docs: install, introduction, local models, phone use, security model; /privacy/,
// /play/privacy/en/, /play/terms/), github.com/flagdizero/jenny-android-ai-agent (README, FORK_BOUNDARY.md, release v3.1.0 of 2026-12-18, commits), Google Play listing com.flagdizero.jenny.
// Note: the Google Play app "Jenny: AI Personal Assistant" is a separate subscription build that routes messages through the maker's server to a hosted model;
// this tile describes the free GitHub APK only, so Play is deliberately not in storeLinks. Fork of HKUDS/nanobot (FORK_BOUNDARY.md).
// Last upstream update: 2026-12-22 (commit on main) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'jenny',
  name: 'Jenny',
  categories: ['personal-assistants', 'computer-browser-agents'],
  interfaces: ['mobile'],
  locality: 'hybrid', // agent, memory and files on the phone; the model is a hosted API with your key, or your own Ollama / LM Studio server
  platforms: ['android'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenAI API', 'Anthropic API', 'OpenRouter', 'Telegram'],
  engine: 'external', // ships no model
  license: 'AGPL-3.0', // name, logo and mascot are excluded (TRADEMARK.md)
  price: 'free', // GitHub APK; hosted model usage is billed by the chosen provider. The separate Google Play build is a subscription.
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // no inference in the app; no RAM minimum published
  stars: 137,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'phone'],
  url: 'jenny.flagdizero.com',
  storeLinks: {
    web: 'https://jenny.flagdizero.com',
    github: 'https://github.com/flagdizero/jenny-android-ai-agent',
  },
  installEffort: 'installer',
  installEvidence: 'Release v3.1.0 assets jenny-3.1.0.apk and jenny-3.1.0-play.apk (signed APKs for sideloading, Android 8+); install docs on jenny.flagdizero.com; checked 2026-12-25',
  tagline: {
    en: 'Free, open-source AI agent for Android that keeps memory and files on the phone; use your own API key or your own model server',
    de: 'Kostenloser Open-Source-KI-Agent für Android: Gedächtnis und Dateien bleiben auf dem Telefon, mit eigenem API-Schlüssel oder eigenem Modellserver',
    fr: "Agent IA gratuit et open source pour Android : mémoire et fichiers restent sur le téléphone, avec votre clé API ou votre propre serveur de modèle",
    ja: '記憶とファイルを端末内に保つ、無料オープンソースのAndroid向けAIエージェント。自分のAPIキーか自前のモデルサーバーで使う',
    zh: '免费开源的 Android AI 智能体，记忆和文件保存在手机上；使用自己的 API 密钥或自己的模型服务器',
    es: 'Agente de IA gratuito y de código abierto para Android: memoria y archivos se quedan en el teléfono; usa tu clave de API o tu propio servidor de modelos',
    pt: 'Agente de IA gratuito e de código aberto para Android: memória e arquivos ficam no celular; use sua chave de API ou seu próprio servidor de modelos',
    ar: 'وكيل ذكاء اصطناعي مجاني مفتوح المصدر لنظام Android يُبقي الذاكرة والملفات على الهاتف، بمفتاح API خاص بك أو بخادم نماذج تملكه',
    ko: '기억과 파일을 휴대전화에 보관하는 무료 오픈소스 Android AI 에이전트. 내 API 키나 내 모델 서버를 사용',
  },
  reviewSlug: 'jenny-review',
  pqReview: { date: '2026-12-25', version: '3.1.0', versionSourceUrl: 'https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0' },
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true },
  verdict: 'Best for Android users who want a self-managed agent on a spare phone and can run or rent a model themselves; needs care because python_exec is not a sandbox, API keys are stored in plain text and the Google Play app of the same name works differently. PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // latest commit on main; release v3.1.0 on 2026-12-18
  lastUpstreamUpdateSource: 'https://github.com/flagdizero/jenny-android-ai-agent',
  hqCountry: 'IT',
  hqCountrySource: 'https://jenny.flagdizero.com/play/privacy/en/', // data controller Ludovico Ragno (flagDiZero), Rome, Italy
}
