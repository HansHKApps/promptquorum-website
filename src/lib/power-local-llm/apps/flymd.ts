// Local AI App Directory — FlyMD (layer: Markdown editor with AI extensions)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/flyhunterl/flymd (README + README.en, LICENSE = GPL-3.0 notice, release v1.4.5 of
// 2026-11-30, commits, plugin sources ai-assistant / flymd-RAG / pdf2doc / ai-novel / mineru, src/extensions, src/core) and
// flymd.llingfei.com (home, docs, donate). Local model servers (Ollama, LM Studio) are not documented. The built-in "free" AI mode
// goes to a proxy on flymd.llingfei.com (SiliconFlow per the website). No privacy policy or impressum (404) -> no HQ country.
// Last upstream update: 2026-12-04 (commit 605ca76, Linux X11 start-up crash fix) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'flymd',
  name: 'FlyMD',
  categories: ['notes-integrations', 'writing-email'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // documents are local files; the default "free" AI mode, voice transcription and PDF parsing use online services
  platforms: ['win', 'mac', 'linux', 'android'], // Android is labelled beta; newest Android tag found is 0.1.6 (January 2026)
  worksWith: null,
  engine: 'external', // no model bundled; AI calls go to the project proxy or a user-configured OpenAI-compatible endpoint
  license: 'GPL-3.0',
  price: 'freemium', // editor free; PDF page quotas and AI novel balance are sold (pdf2doc / ai-novel plugin sources)
  hardware: null,
  stars: 905, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'flymd.llingfei.com',
  storeLinks: {
    web: 'https://flymd.llingfei.com/',
    github: 'https://github.com/flyhunterl/flymd',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.4.5 assets: flymd_1.4.5_x64-setup.exe, portable_x64.zip, universal.dmg, amd64.AppImage, amd64.deb; Android APK on android-v0.1.6; checked 2026-12-25 (files not downloaded)',
  tagline: {
    en: 'Open-source Markdown editor with AI extensions; its built-in free AI mode is an online service, not local AI',
    de: 'Quelloffener Markdown-Editor mit KI-Erweiterungen; der eingebaute Gratis-KI-Modus ist ein Onlinedienst, keine lokale KI',
    fr: "Éditeur Markdown open source avec extensions d'IA ; son mode IA gratuit intégré est un service en ligne, pas une IA locale",
    es: 'Editor de Markdown de código abierto con extensiones de IA; su modo de IA gratuito es un servicio en línea, no IA local',
    pt: 'Editor de Markdown de código aberto com extensões de IA; o modo de IA grátis embutido é um serviço online, não IA local',
    ja: 'AI拡張を備えたオープンソースのMarkdownエディタ。内蔵の無料AIモードはオンラインサービスで、ローカルAIではありません',
    zh: '带 AI 扩展的开源 Markdown 编辑器；内置免费 AI 模式是在线服务，并非本地 AI',
    ar: 'محرر Markdown مفتوح المصدر بإضافات ذكاء اصطناعي؛ وضعه المجاني المدمج خدمة عبر الإنترنت وليس ذكاءً اصطناعيًا محليًا',
    ko: 'AI 확장을 갖춘 오픈소스 Markdown 편집기. 내장 무료 AI 모드는 온라인 서비스이며 로컬 AI가 아닙니다',
  },
  reviewSlug: 'flymd-review',
  pqReview: { date: '2026-12-25', version: '1.4.5', versionSourceUrl: 'https://github.com/flyhunterl/flymd/releases/latest' },
  // Comparison attributes from the plugin sources and README on 2026-12-25; a missing key = not stated, never false.
  // localLlm is not set: no local model server is documented.
  compare: { noteApp: 'FlyMD (own app)', semanticSearch: true, chatNotes: true, customEndpoint: true }, // flymd-RAG extension (off by default, needs an embedding service) + AI assistant knowledge-base option
  verdict: 'Best for people who want a small open-source Markdown editor with many extensions and treat its AI as an online service; limited by undocumented local model support, no privacy policy for the project server and an unnotarised macOS build.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-04', // newest commit on main, GitHub API, read 2026-12-25 (latest release v1.4.5: 2026-11-30)
  lastUpstreamUpdateSource: 'https://github.com/flyhunterl/flymd/commits/main',
}
