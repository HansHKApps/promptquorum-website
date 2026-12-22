// Local AI App Directory — Zero1LLM (layer: desktop — local chat app with web search, browser control and file/image tools)
// Added 2026-10-24 on the owner's request. Updated 2026-12-22 to 0.4.0 (Windows, Linux; Mac still 0.3.0) from zero1llm.ai and Google Play — no hands-on testing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zero1llm',
  name: 'Zero1LLM',
  categories: ['general-chat-clients'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local models by default; hosted models and own cloud keys on paid plans; web search and page reads go over the internet
  platforms: ['mac', 'win', 'linux', 'android'], // /download and Google Play, read 2026-12-22; iOS "coming soon"
  worksWith: ['llama.cpp', 'MLX', 'whisper.cpp', 'Hugging Face', 'OpenAI', 'Anthropic', 'Gemini', 'OpenRouter'],
  engine: 'builtin',
  license: 'Proprietary', // /terms section 3: personal, limited, non-transferable licence; bundled open-source components keep their own
  price: 'freemium', // Free $0; Pro $15/mo; Pro Max $65/mo; Teams $20/member/mo (min 3); Enterprise custom (/pricing, 2026-12-22)
  hqCountry: 'IN',
  hqCountrySource: 'https://www.zero1llm.ai/privacy',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // /download: 8 GB RAM minimum, 16 GB recommended; an NVIDIA or AMD GPU is optional — read 2026-10-24
  stars: null,
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['chat'],
  url: 'zero1llm.ai',
  storeLinks: {
    web: 'https://www.zero1llm.ai/download',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.zeronex.zeroonellm',
  },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'zero1llm.ai/download offers Zero1LLM_0.4.0_x64-setup.exe, Zero1LLM_0.3.0_aarch64.dmg and Zero1LLM_0.4.0_amd64.deb; /docs/install says Windows is code-signed and macOS signed and notarised; Android app on Google Play. checked 2026-12-22',
  tagline: {
    en: 'Local AI app with web search, file chat and per-site browser control, on Windows, Mac, Linux and Android',
    de: 'Lokale KI-App mit Websuche, Datei-Chat und Browsersteuerung pro Website für Windows, Mac, Linux und Android',
    fr: 'Application d’IA locale avec recherche web, chat sur fichiers et navigateur autorisé site par site, sur Windows, Mac, Linux et Android',
    ja: 'Web検索・ファイル対話・サイト単位のブラウザ操作を備えたローカルAIアプリ（Windows／Mac／Linux／Android）',
    zh: '支持网页搜索、文件对话和逐站浏览器授权的本地 AI 应用，适用于 Windows、Mac、Linux 和 Android',
    es: 'App de IA local con búsqueda web, chat con archivos y navegador con permiso por sitio, en Windows, Mac, Linux y Android',
    pt: 'App de IA local com busca na web, chat com arquivos e navegador com permissão por site, no Windows, Mac, Linux e Android',
    ar: 'تطبيق ذكاء اصطناعي محلي مع بحث الويب ومحادثة الملفات والتحكم بالمتصفح لكل موقع على Windows وMac وLinux وAndroid',
    ko: '웹 검색, 파일 대화, 사이트별 브라우저 제어를 갖춘 로컬 AI 앱 (Windows·Mac·Linux·Android)',
  },
  reviewSlug: 'zero1llm-review',
  // Comparison attributes (desktop chat apps), each read from zero1llm.ai on 2026-12-22; a missing key = not stated there, never false.
  compare: { builtInEngine: true, fileChat: true, voice: true }, // voice = offline voice typing (input only; no spoken output is mentioned)
  pqReview: {
    date: '2026-12-22',
    version: '0.4.0',
    versionSourceUrl: 'https://www.zero1llm.ai/download',
  },
  verdict: 'Best for Windows, Apple Silicon, Linux and Android users who want local models with web search, file chat and permissioned browser control in one app, and who accept a mandatory free account, a proprietary licence and no published release notes.',
  lastVerifiedDate: '2026-12-22',
  founderReviewedDate: '2026-12-21', // set on the owner's instruction after the founder's update request (Karthik R, Zeronex)
  lastUpstreamUpdate: '2026-12-22', // Windows/Linux 0.4.0 installer files dated 2026-12-22 on the download server (Last-Modified); Android listing 2026-12-16; Mac 0.3.0 dated 2026-12-01
  lastUpstreamUpdateSource: 'https://www.zero1llm.ai/download',
}
