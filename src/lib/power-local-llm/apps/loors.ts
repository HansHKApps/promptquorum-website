// Local AI App Directory — Loors by Ion Alfaro (layer: agents — AI agents and visual workflows on local GGUF models or cloud providers)
// Added 2026-12-25 in the 158-app intake (batch b20). No maker outreach: independent PromptQuorum entry, no founder badge.
// Facts verified 2026-12-25 against: loors.dev and loors.dev/docs (features, install lines, alpha status, unsigned builds, macOS untested, no security audit of the self-hosted server),
// github.com/IonAlfaro/loors (README, LICENSE = FSL-1.1-MIT, CHANGELOG, manual chapters 03, 06, 12, 16), release v0.3.2 published 2026-12-24 (v0.3.1 2026-12-24, v0.3.0 2026-12-22).
// No privacy policy or impressum found (only a short privacy note in the docs), so no HQ flag.
// Install tier: Windows has a setup .exe (unsigned); Linux and macOS have a one-line script. installOn lists win only because macOS is untested on real hardware per the docs.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'loors',
  name: 'Loors',
  categories: ['workflow-node-builders', 'terminal-coding-agents'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // README: `loors serve` HTTP API — checked 2026-12-25
  locality: 'hybrid', // local GGUF models on embedded llama.cpp plus cloud providers (OpenAI, Anthropic, Gemini, OpenRouter and others)
  platforms: ['linux', 'win', 'mac'], // Linux x86_64, Windows 10/11 x64, macOS Apple Silicon (untested on real hardware per the docs)
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic API', 'OpenRouter'],
  engine: 'builtin',
  license: 'FSL-1.1-MIT', // source-available; competing use barred; each version becomes MIT two years after release (LICENSE file)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // llama.cpp runs on CPU; CUDA/Vulkan/Metal faster; no figures stated
  stars: 239, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'build'],
  url: 'loors.dev',
  storeLinks: {
    github: 'https://github.com/IonAlfaro/loors',
    web: 'https://loors.dev',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: release v0.3.2 lists a Windows setup .exe (unsigned, per the docs); the site gives a one-line install script for Linux x86_64 and macOS Apple Silicon, but the docs say macOS is untested on real hardware and Linux needs bubblewrap, libsecret, python3, util-linux and FUSE.',
  tagline: {
    en: 'Alpha desktop app and command line for AI agents and visual workflows on local llama.cpp models or cloud providers; Windows and macOS builds are unsigned',
    de: 'Alpha-Desktop-App und Kommandozeile für KI-Agenten und visuelle Workflows mit lokalen llama.cpp-Modellen oder Cloud-Anbietern; Windows- und macOS-Builds sind unsigniert',
    fr: 'Application de bureau alpha et ligne de commande pour agents d’IA et workflows visuels sur modèles llama.cpp locaux ou fournisseurs cloud ; versions Windows et macOS non signées',
    ja: 'ローカルのllama.cppモデルやクラウドプロバイダーで動くAIエージェントとビジュアルワークフロー向けのアルファ版デスクトップアプリ兼コマンドライン。WindowsとmacOS版は署名なし',
    zh: '面向本地 llama.cpp 模型或云端服务商的 AI 智能体和可视化工作流的 Alpha 桌面应用和命令行；Windows 和 macOS 构建未签名',
    es: 'App de escritorio alfa y línea de comandos para agentes de IA y flujos visuales con modelos llama.cpp locales o proveedores en la nube; compilaciones de Windows y macOS sin firmar',
    pt: 'App de desktop alfa e linha de comando para agentes de IA e fluxos visuais com modelos llama.cpp locais ou provedores na nuvem; versões Windows e macOS sem assinatura',
    ar: 'تطبيق سطح مكتب ألفا وسطر أوامر لوكلاء الذكاء الاصطناعي وسير العمل المرئية على نماذج llama.cpp محلية أو مزوّدين سحابيين؛ نسختا Windows وmacOS غير موقّعتين',
    ko: '로컬 llama.cpp 모델이나 클라우드 제공업체에서 AI 에이전트와 시각적 워크플로를 실행하는 알파 데스크톱 앱 및 명령줄이며 Windows와 macOS 빌드는 서명이 없습니다',
  },
  reviewSlug: 'loors-review',
  // Comparison attributes (workflow-builders segment), each from the site, README or manual on 2026-12-25:
  // visualBuilder (Workflow Studio graph), localLlm (embedded llama.cpp), ollama (listed provider), dockerDeploy (docker/ + manual chapter 16),
  // apiServer (`loors serve`), mcp (Settings MCP Servers tab).
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.3.2',
    versionSourceUrl: 'https://github.com/IonAlfaro/loors/releases/tag/v0.3.2',
  },
  verdict: 'Best for developers who want to experiment with supervised coding agents and repeatable workflows on non-critical work and accept alpha software; limited by unsigned Windows and macOS builds, macOS untested on real hardware, a single maintainer and an unaudited self-hosted server.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // v0.3.2 release published 2026-12-24 (GitHub API)
  lastUpstreamUpdateSource: 'https://github.com/IonAlfaro/loors/releases/tag/v0.3.2',
}
