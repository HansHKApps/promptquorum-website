// Local AI App Directory — EchoBird (open-source project by edison7009 and contributors) (layer: desktop installer, account/model manager and local-model launcher for AI coding agents)
// Added 2026-12-25 in intake round b22 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/edison7009/EchoBird (README, NOTICE, AGENTS.md, GitHub API repo + release v6.5.8 + asset list + release history), echobird.ai (home, /docs/quick-start/,
// /docs/local-models/, /docs/smart-access/, /docs/accounts/, /docs/troubleshooting/, /docs/settings/, /docs/statistics/, /docs/support/).
// Notes:
// - License: NOTICE says desktop source v5.0.0-v6.4.9 remains MIT, v4.x and earlier AGPL-3.0-or-later, and "v6.4.9 was the last version with complete public desktop source".
//   README "Product Direction": access to existing product source restricted "temporarily"; AGENTS.md: desktop source lives in a private repo. No license statement for v6.5.x binaries found.
//   The tile license field therefore states the MIT source range and that later source is not public.
// - Price: none listed on the site, README or docs (sponsors listed in the README: 88API, HubCore, ChaseLux). 'free' is the closest enum value; the review says no price is listed.
// - locality 'hybrid': app and local-model service run on the user's machine; requests go to the account/provider source the user applies, or to the local model.
// - engine 'both': bundles a Local LLM manager (installs llama.cpp; vLLM/SGLang on Linux with NVIDIA/AMD GPU) and also routes to external accounts/APIs.
// - Install: installer packages (Windows .exe/.msi, macOS arm64/x64 .dmg, Linux x64/arm64 .deb/.rpm) plus one-line scripts at echobird.ai/install.ps1 and install.sh.
// - HQ country: NOT set. echobird.ai has no privacy policy, terms or imprint page (/privacy, /privacy.html, /terms, /license return 404, sitemap lists none). Left unset per the HQ rule.
// - Stars: GitHub API 3642 on 2026-12-25.
// - Version 6.5.8: latest GitHub release (published 2026-12-15, ten releases since 2026-11-23). Last upstream update 2026-12-15 → NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'echobird',
  name: 'EchoBird',
  categories: ['routers-gateways', 'one-click-installers'],
  interfaces: ['desktop'],
  exposesApi: true, // Smart Routes: local OpenAI-compatible and Anthropic-compatible endpoint (docs)
  locality: 'hybrid', // app and optional local model run on the user's machine; requests go to the account/provider source the user applies (docs)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex CLI', 'Aider', 'OpenCode', 'llama.cpp', 'vLLM', 'SGLang'], // docs: tools App Desktop can configure; Local LLM runtimes
  engine: 'both', // manages local runtimes and routes to external accounts/APIs
  license: 'MIT (source up to v6.4.9); later source not public', // NOTICE + README "Product Direction", 2026-12-25
  price: 'free', // no price listed anywhere; see header note
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs state no RAM/VRAM figures
  stars: 3642, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent', 'serve'],
  url: 'echobird.ai',
  storeLinks: {
    web: 'https://echobird.ai/',
    github: 'https://github.com/edison7009/EchoBird',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v6.5.8 lists EchoBird_6.5.8_Windows_x64-setup.exe and .msi, EchoBird_6.5.8_macOS_arm64.dmg and _x64.dmg, and EchoBird_6.5.8_Linux_x64 and _arm64 .deb and .rpm; echobird.ai also offers one-line install scripts (install.ps1, install.sh). Installers not run.',
  tagline: {
    en: 'Desktop app that installs and repairs AI coding agents, manages model and account sources, runs a local model through llama.cpp and offers one local routing endpoint; desktop source has not been fully public since v6.4.9.',
    de: 'Desktop-App, die KI-Coding-Agenten installiert und repariert, Modell- und Kontoquellen verwaltet, ein lokales Modell über llama.cpp ausführt und einen lokalen Routing-Endpunkt bietet; der Desktop-Quellcode ist seit v6.4.9 nicht mehr vollständig öffentlich.',
    fr: 'Application de bureau qui installe et répare des agents de programmation IA, gère des sources de modèles et de comptes, exécute un modèle local via llama.cpp et propose un point d\'accès de routage local ; le code de bureau n\'est plus entièrement public depuis la v6.4.9.',
    ja: 'AIコーディングエージェントのインストールと修復、モデルとアカウントの管理、llama.cppによるローカルモデルの実行、単一のローカルルーティングエンドポイントを備えたデスクトップアプリ。デスクトップのソースはv6.4.9以降、全体が公開されていません。',
    zh: '桌面应用，可安装和修复 AI 编程智能体、管理模型与账号来源、通过 llama.cpp 运行本地模型，并提供一个本地路由端点；桌面源码自 v6.4.9 起不再完整公开。',
    es: 'Aplicación de escritorio que instala y repara agentes de programación con IA, gestiona fuentes de modelos y cuentas, ejecuta un modelo local con llama.cpp y ofrece un endpoint de enrutamiento local; su código de escritorio no es totalmente público desde la v6.4.9.',
    pt: 'Aplicativo de desktop que instala e repara agentes de programação com IA, gerencia fontes de modelos e contas, executa um modelo local com llama.cpp e oferece um endpoint de roteamento local; o código de desktop não é totalmente público desde a v6.4.9.',
    ar: 'تطبيق سطح مكتب يثبّت وكلاء البرمجة بالذكاء الاصطناعي ويصلحهم، ويدير مصادر النماذج والحسابات، ويشغّل نموذجًا محليًا عبر llama.cpp، ويقدّم نقطة نهاية توجيه محلية واحدة؛ ولم يعد مصدر سطح المكتب عامًا بالكامل منذ v6.4.9.',
    ko: 'AI 코딩 에이전트를 설치·복구하고, 모델과 계정 소스를 관리하며, llama.cpp로 로컬 모델을 실행하고, 하나의 로컬 라우팅 엔드포인트를 제공하는 데스크톱 앱입니다. 데스크톱 소스는 v6.4.9 이후 전체가 공개되어 있지 않습니다.',
  },
  compare: { openaiApi: true, desktopApp: true, fallback: true, localModels: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'echobird-review',
  pqReview: {
    date: '2026-12-25',
    version: '6.5.8',
    versionSourceUrl: 'https://github.com/edison7009/EchoBird/releases/tag/v6.5.8',
  },
  verdict: 'Best for developers who want one desktop app to install and switch AI coding agents and can accept a desktop build without full public source: the NOTICE file says v6.4.9 was the last version with complete public desktop source, no license statement for v6.5.x or price was found, the docs do not describe what leaves the computer, no HQ country or privacy policy was found, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // GitHub API 2026-12-25: latest release v6.5.8 published 2026-12-15T02:18Z
  lastUpstreamUpdateSource: 'https://github.com/edison7009/EchoBird (latest release v6.5.8, 2026-12-15)',
}
