// Local AI App Directory — YouCoded (layer: personal assistants / open-source "everything app" with a local-model option)
// Added 2026-12-25 in the app intake. Facts from youcoded.ai (robots.txt allows all except /site/), the GitHub repo (README, CHANGELOG, PRIVACY, TERMS,
// docs/engine-dependencies.md, curated-models.json) and the v1.3.6 release page, read 2026-12-25; no hands-on testing.
// hybrid: the assistant runs on Claude (through the Claude Code CLI) or ChatGPT on the user's own plan, on OpenRouter or API keys, or on a bundled llama.cpp engine with
// downloaded open models; local models do not run on Android (1.3.5 changelog, known issue).
// hqCountry US: privacy policy and terms name Destin's Adventures, LLC, Arizona, United States; governing law State of Arizona. No separate imprint page exists.
// Last upstream update: 2026-12-25 = newest substantive commit on the default branch (master); latest release v1.3.6 of 2026-12-14.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'youcoded',
  name: 'YouCoded',
  categories: ['personal-assistants'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'android'], // iPhone app is a TestFlight beta, not listed here
  worksWith: ['Claude Code', 'OpenRouter'],
  engine: 'both', // bundled llama.cpp engine for local models, or external cloud providers
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // depends on the local model chosen; the app shows a fit badge per model; no minimum is published
  stars: 15, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'youcoded.ai',
  storeLinks: { web: 'https://youcoded.ai', github: 'https://github.com/itsdestin/youcoded' },
  installEffort: 'installer',
  installOn: ['win', 'mac', 'linux', 'android'],
  installEvidence: 'Checked 2026-12-25: the v1.3.6 release ships YouCoded-Installer-1.3.6.exe, two macOS .dmg files (arm64 and x64), an .AppImage, .deb, .rpm and .pacman package and YouCoded-1.3.6.apk; youcoded.ai links the downloads.',
  hqCountry: 'US',
  hqCountrySource: 'https://youcoded.ai/privacy.html',
  tagline: {
    en: 'Free open-source AI assistant app for desktop and Android that runs on your own Claude or ChatGPT plan, other providers or a local model',
    de: 'Kostenlose Open-Source-KI-Assistenten-App für Desktop und Android, die mit Ihrem eigenen Claude- oder ChatGPT-Tarif, anderen Anbietern oder einem lokalen Modell läuft',
    fr: 'Application d\'assistant IA gratuite et open source pour ordinateur et Android, qui fonctionne avec votre propre abonnement Claude ou ChatGPT, d\'autres fournisseurs ou un modèle local',
    ja: '自分のClaudeまたはChatGPTのプラン、他のプロバイダー、ローカルモデルで動かせる、デスクトップとAndroid向けの無料オープンソースAIアシスタントアプリ',
    zh: '免费开源的桌面与 Android AI 助手应用，可使用你自己的 Claude 或 ChatGPT 套餐、其他服务商或本地模型',
    es: 'Aplicación de asistente de IA gratuita y de código abierto para escritorio y Android, que funciona con tu propio plan de Claude o ChatGPT, otros proveedores o un modelo local',
    pt: 'Aplicativo de assistente de IA gratuito e de código aberto para desktop e Android, que funciona com seu próprio plano do Claude ou do ChatGPT, outros provedores ou um modelo local',
    ar: 'تطبيق مساعد ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب وAndroid، يعمل بخطتك الخاصة في Claude أو ChatGPT أو بمزوّدين آخرين أو بنموذج محلي',
    ko: '본인의 Claude 또는 ChatGPT 요금제, 다른 제공업체, 로컬 모델로 쓸 수 있는 데스크톱·Android용 무료 오픈소스 AI 어시스턴트 앱',
  },
  compare: { localLlm: true, toolUse: true, },
  reviewSlug: 'youcoded-review',
  pqReview: { date: '2026-12-25', version: '1.3.6', versionSourceUrl: 'https://github.com/itsdestin/youcoded/releases/tag/v1.3.6' },
  // No compare block: YouCoded is not named in a segment of compare-schema.ts.
  verdict: 'Best for desktop users who want one open-source assistant app that can use their own Claude or ChatGPT plan, other providers or a downloaded local model; limited by local models not running on Android, a one-person project, an unsigned-installer warning on Windows and privacy, safety and sign-in claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest substantive commit on master, read 2026-12-25 (release v1.3.6 is from 2026-12-14)
  lastUpstreamUpdateSource: 'https://github.com/itsdestin/youcoded/commits/master',
}
