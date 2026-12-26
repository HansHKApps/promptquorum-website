// Local AI App Directory — Bloks (layer: free app, source-available FSL-1.1-MIT, local-first desktop app that runs a
// team of AI agents on the user's own computer; each agent uses an engine the user already has: a Claude Code /
// Codex / Gemini CLI / Grok subscription, a provider API key, OpenRouter, or a model on the user's own machine via
// Ollama or another OpenAI-compatible host)
// Added 2026-12-24 at the owner's request (list entry "Bloks, bloks.dev, 100-499 GitHub stars"). Identity check done
// first: bloks.dev links to github.com/hamedgitty/bloks, whose homepage field is https://bloks.dev and whose README
// badge links back to bloks.dev, so site and repo are the same app; the unrelated parcadei/bloks (a Rust "context
// card" generator) and the AI Bloks/LLMWare company are NOT this app. No maker outreach; independent PromptQuorum
// entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-24:
// - bloks.dev (home: "A team of AI agents that lives on your machine", "Free and open source", engines list incl.
//   "Run it on your machine: Ollama runs right here, with nothing to sign in to. Or add any OpenAI-compatible host:
//   LiteLLM, vLLM or a proxy of your own"); bloks.dev/pricing (Bloks $0; optional paid plans Bloks Cloud, Team, AI,
//   hosting bundles — maker's pricing page, not typed into the review); bloks.dev/privacy (last updated 2026-10-28:
//   conversations, keys, memory and working files stay on the user's computer; messages go to the providers the user
//   configures; Bloks AI requests pass through the maker's gateway, request counts kept, contents not; website uses
//   GA4 since 2026-10-27, apps send no analytics; no company name/address/governing law stated; contacts
//   privacy@bloks.dev, security@bloks.dev); bloks.dev/terms (governing law = "the law of the operator's place of
//   establishment", no country, entity or court named; "© 2026 Bloks");
// - github.com/hamedgitty/bloks (README: Install, Engines and keys table, Privacy, Security, Plans; LICENSE =
//   Functional Source License 1.1, MIT Future License, "Copyright 2026 Hamed Rahimi"; LICENSING.md plain-English
//   summary: free for any use except selling Bloks or something substantially like it, each version converts to MIT
//   two years after release; SECURITY.md trust model; GitHub licence API shows "Other/NOASSERTION" because FSL is not
//   an SPDX-detected licence in the API, the LICENSE file and README badge agree on FSL-1.1-MIT);
// - api.github.com/repos/hamedgitty/bloks: stargazers_count 364, forks 52, open issues 18, created 2026-08-20,
//   pushed_at 2026-12-17T14:13:46Z, not archived; owner account hamedgitty = type User, created 2026-03-19, name
//   "Hamed Rahimi", profile location "toronto" (a GitHub profile field, not a policy page, so NOT used for the flag);
// - github.com/hamedgitty/bloks/releases/tag/v3.3.0 (published 2026-12-16T19:51:34Z; 22 assets: Bloks-3.3.0.dmg
//   [macOS universal], Bloks-3.3.0-x64.exe / -arm64.exe / Bloks-3.3.0.exe [Windows], Bloks-3.3.0-x86_64.AppImage /
//   -arm64.AppImage / .deb [Linux], bloks-server-3.3.0.tar.gz [self-hosted server]). README: macOS build is
//   signed and notarized; Windows and Linux builds are unsigned (SmartScreen warns on first run on Windows);
// - iPhone app (apps.apple.com/app/bloks-ai-agents/id6804453451, price 0 USD) and Android app
//   (play.google.com/store/apps/details?id=dev.bloks.app): per the README "Nothing runs on the phone: it is a window
//   onto the agents on your computer", so they are companions, not on-device apps; platforms below therefore list the
//   desktop systems only and the companions go in storeLinks.
// Notes:
// - locality 'hybrid': the app, its agents' files, memory and conversations live on the user's computer (maker: "no
//   backend that holds your data"), but each agent's model is whatever engine the user picks — cloud subscriptions
//   and API keys for most listed engines, or a local model through Ollama / a self-run OpenAI-compatible host. The
//   maker's pages do not call Bloks "local AI"; they say "lives on your machine", "local-first" and "your own machine"
//   for Ollama, so the label is hybrid.
// - engine 'external': Bloks ships no model weights; "Bloks AI" is the maker's own optional managed model service.
// - price 'freemium': the desktop app is free with no account or card (bloks.dev/pricing "Every feature, nothing held
//   back"); optional paid plans add phone/remote reach, team members, a managed model and hosting.
// - license FSL-1.1-MIT is source-available with a two-year delay to MIT; the maker's site calls it "Free and open
//   source"; the review states the maker's wording and the licence's own restriction (no selling Bloks or something
//   substantially like it) instead of calling it plain open source in our voice.
// - hardware: variesByModel — Bloks itself states no RAM/VRAM floor; the load depends on the engine/model chosen.
// - installEffort 'installer': v3.3.0 release ships .dmg (macOS), .exe (Windows), .AppImage/.deb (Linux).
// - hqCountry/hqCountrySource intentionally UNSET: privacy policy and terms were read; neither names a company,
//   address or country (terms: "the operator's place of establishment"). Only a GitHub profile field says "toronto";
//   not a policy page, so no flag. Listed in the run report.
// Last upstream update: 2026-12-17 (last push on the default branch; newest release v3.3.0 on 2026-12-16) → NOT stale
// (7 days before this 2026-12-24 check).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bloks',
  name: 'Bloks',
  categories: ['agent-frameworks', 'multi-agent-orchestration', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // app + data on the user's computer; models come from the engine the user picks (cloud subscription/key, or Ollama / own OpenAI-compatible host)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'Grok CLI', 'Cursor', 'Cline', 'OpenCode', 'Ollama', 'vLLM', 'LiteLLM', 'OpenRouter'],
  engine: 'external',
  license: 'FSL-1.1-MIT', // LICENSE file + README badge; converts to MIT two years after each release (LICENSING.md), checked 2026-12-24
  price: 'freemium', // bloks.dev/pricing: app free with no account; optional paid plans (Cloud, Team, AI, hosting), checked 2026-12-24
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no floor stated by the maker; depends on the chosen engine/model
  stars: 364, // github.com/hamedgitty/bloks, GitHub API 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'bloks.dev',
  storeLinks: {
    web: 'https://bloks.dev',
    github: 'https://github.com/hamedgitty/bloks',
    appStore: 'https://apps.apple.com/app/bloks-ai-agents/id6804453451',
    googlePlay: 'https://play.google.com/store/apps/details?id=dev.bloks.app',
  },
  installEffort: 'installer',
  installEvidence: 'github.com/hamedgitty/bloks/releases/tag/v3.3.0, checked 2026-12-24: assets include Bloks-3.3.0.dmg (macOS, universal), Bloks-3.3.0-x64.exe and -arm64.exe (Windows) and Bloks-3.3.0-x86_64.AppImage / -arm64.AppImage / .deb (Linux), plus bloks-server-3.3.0.tar.gz for a self-run server. README: macOS build signed and notarized, Windows and Linux builds unsigned.',
  tagline: {
    en: 'Free desktop app (FSL-1.1-MIT, source on GitHub) that runs a team of AI agents on your own computer for macOS, Windows and Linux; each agent uses the engine you choose, such as a Claude Code, Codex or Gemini subscription, an API key or a local model through Ollama',
    de: 'Kostenlose Desktop-App (FSL-1.1-MIT, Quellcode auf GitHub), die ein Team von KI-Agenten auf Ihrem eigenen Computer ausführt, für macOS, Windows und Linux; jeder Agent nutzt die gewählte Engine, etwa ein Claude-Code-, Codex- oder Gemini-Abo, einen API-Schlüssel oder ein lokales Modell über Ollama',
    fr: 'Application de bureau gratuite (FSL-1.1-MIT, code source sur GitHub) qui exécute une équipe d\'agents IA sur votre propre ordinateur, pour macOS, Windows et Linux ; chaque agent utilise le moteur choisi, par exemple un abonnement Claude Code, Codex ou Gemini, une clé API ou un modèle local via Ollama',
    ja: '無料のデスクトップアプリ（FSL-1.1-MIT、ソースはGitHubで公開）。macOS・Windows・Linux上の自分のパソコンでAIエージェントのチームを動かし、各エージェントはClaude Code・Codex・Geminiのサブスクリプション、APIキー、Ollama経由のローカルモデルなど選んだエンジンを使用',
    zh: '免费桌面应用（FSL-1.1-MIT，源码在 GitHub），支持 macOS、Windows 和 Linux，在你自己的电脑上运行一支 AI 智能体团队；每个智能体使用你选择的引擎，例如 Claude Code、Codex 或 Gemini 订阅、API 密钥，或通过 Ollama 使用的本地模型',
    es: 'Aplicación de escritorio gratuita (FSL-1.1-MIT, código fuente en GitHub) que ejecuta un equipo de agentes de IA en tu propio ordenador, para macOS, Windows y Linux; cada agente usa el motor que elijas, como una suscripción a Claude Code, Codex o Gemini, una clave de API o un modelo local mediante Ollama',
    pt: 'Aplicativo de desktop gratuito (FSL-1.1-MIT, código-fonte no GitHub) que executa uma equipe de agentes de IA no seu próprio computador, para macOS, Windows e Linux; cada agente usa o mecanismo que você escolher, como uma assinatura do Claude Code, Codex ou Gemini, uma chave de API ou um modelo local via Ollama',
    ar: 'تطبيق سطح مكتب مجاني (FSL-1.1-MIT، والشيفرة المصدرية على GitHub) يشغّل فريقاً من وكلاء الذكاء الاصطناعي على حاسوبك الخاص لأنظمة macOS وWindows وLinux؛ يستخدم كل وكيل المحرك الذي تختاره، مثل اشتراك Claude Code أو Codex أو Gemini أو مفتاح API أو نموذجاً محلياً عبر Ollama',
    ko: '무료 데스크톱 앱(FSL-1.1-MIT, 소스는 GitHub 공개)으로, macOS·Windows·Linux의 내 컴퓨터에서 AI 에이전트 팀을 실행합니다. 각 에이전트는 Claude Code·Codex·Gemini 구독, API 키, Ollama를 통한 로컬 모델 등 선택한 엔진을 사용합니다',
  },
  reviewSlug: 'bloks-review',
  // Comparison attributes (agent-frameworks segment): verified against the README "Engines and keys" table (Ollama,
  // OpenAI-compatible hosts, "This model can use tools"), the README memory/MCP sections and bloks.dev on 2026-12-24;
  // a missing key means not stated there, never false.
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, mcp: true, toolCalling: true, desktopApp: true, approvals: true },
  mcpSupport: true, // README: Bloks is an MCP server for other AI apps, and MCP servers can be attached to an agent
  pqReview: {
    date: '2026-12-24',
    version: '3.3.0',
    versionSourceUrl: 'https://github.com/hamedgitty/bloks/releases',
  },
  verdict: 'Best for someone who already pays for Claude Code, Codex or Gemini (or runs Ollama) and wants one free desktop app to organise several agents as contacts and group-chat rooms, with schedules, watchers and phone approvals, while the maker says conversations and files stay on their own computer — weaker fit for anyone who wants a single self-contained local model, who needs a named company and jurisdiction behind the product, or who wants plain MIT or Apache terms from day one (FSL-1.1-MIT restricts selling Bloks or something substantially like it and turns into MIT two years after each release).',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-17', // last push on the default branch (newest release v3.3.0 is 2026-12-16), GitHub API 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/hamedgitty/bloks',
}
