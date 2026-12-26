// Local AI App Directory — Nekko Agent (nekko-labs/nekko-agent), free MIT desktop app: local model server + AI agent. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: nekkoagent.com (home, privacy policy last updated 2026-12-10; robots.txt allows all crawlers), github.com/nekko-labs/nekko-agent
// (README, docs/signing.md, LICENSE = MIT, release v0.12.1016 of 2026-12-25 with NekkoAgent-Setup-0.12.1016-x64.exe, portable x64 exe, arm64 dmg/zip, AppImage, deb).
// Local: built-in Nekko engine/llama.cpp (default), connects Ollama, LM Studio, vLLM; online: OpenAI/Anthropic keys, OpenRouter, compatible endpoints, ChatGPT sign-in (optional,
// not the headline feature); Claude plans run through the user's own Claude Code. iOS/Android apps are a beta remote control that pairs with the computer (no local models on phone stated).
// Privacy policy: usage and crash reports on by default in setup, off switch. Signing: README says Windows unsigned, docs/signing.md says Authenticode live since v0.10.1011 (sources disagree).
// HQ: privacy policy names Nekko Labs LLC, Wyoming company, 30 North Gould Street, Suite N, Sheridan, WY 82801, United States -> US.
// Last upstream update: 2026-12-25 (release 0.12.1016) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nekko-agent',
  name: 'Nekko Agent',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid', // local models by default; optional online providers per chat
  platforms: ['mac', 'win', 'linux'], // macOS is Apple silicon only (README)
  worksWith: ['llama.cpp', 'Ollama', 'LM Studio', 'vLLM', 'Hugging Face'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 23, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'code', 'agent', 'serve'],
  url: 'nekkoagent.com',
  storeLinks: { web: 'https://nekkoagent.com/', github: 'https://github.com/nekko-labs/nekko-agent' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: release v0.12.1016 lists NekkoAgent-Setup-0.12.1016-x64.exe, a portable x64 exe, Apple-silicon .dmg and .zip, an x86_64 AppImage and an amd64 .deb.',
  hqCountry: 'US',
  hqCountrySource: 'https://nekkoagent.com/privacy',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016',
  pqReview: { date: '2026-12-25', version: '0.12.1016', versionSourceUrl: 'https://github.com/nekko-labs/nekko-agent/releases/latest' },
  tagline: {
    en: 'Free MIT desktop app with a local model server and an AI agent; usage and crash reports are on by default in setup',
    de: 'Kostenlose Desktop-App unter MIT-Lizenz mit lokalem Modellserver und KI-Agent; Nutzungs- und Absturzberichte sind im Setup standardmäßig an',
    fr: 'Appli de bureau gratuite sous licence MIT avec serveur de modèles local et agent d’IA ; rapports d’usage et de plantage activés par défaut',
    ja: 'ローカルモデルサーバーとAIエージェントを備えたMITライセンスの無料デスクトップアプリ。利用状況とクラッシュのレポートは初期設定でオン',
    zh: '内置本地模型服务器和 AI 智能体的 MIT 免费桌面应用；使用与崩溃报告在安装时默认开启',
    es: 'App de escritorio gratuita con licencia MIT, con servidor de modelos local y agente de IA; informes de uso y fallos activados por defecto',
    pt: 'App de desktop gratuito com licença MIT, com servidor de modelos local e agente de IA; relatórios de uso e falhas ativados por padrão',
    ar: 'تطبيق سطح مكتب مجاني برخصة MIT بخادم نماذج محلي ووكيل ذكاء اصطناعي؛ تقارير الاستخدام والأعطال مفعّلة افتراضيًا عند الإعداد',
    ko: '로컬 모델 서버와 AI 에이전트를 갖춘 MIT 라이선스 무료 데스크톱 앱. 사용 및 충돌 보고서가 설정 시 기본으로 켜져 있음',
  },
  compare: { desktopApp: true, modelLibrary: true, builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, },
  reviewSlug: 'nekko-agent-review',
  verdict: 'Best for people who want one free, open-source app that runs local models and also works as a coding and task agent with optional online providers; switch off usage and crash reports in setup if unwanted and check the Windows signature, as the project’s own documents disagree. PromptQuorum did not test speed or the connectors.',
  lastVerifiedDate: '2026-12-25',
}
