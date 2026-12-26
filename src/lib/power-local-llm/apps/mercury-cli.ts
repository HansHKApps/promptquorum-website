// Local AI App Directory — Mercury CLI by Waleed Al Qusous (layer: open-source terminal coding agent; 85 model providers plus a built-in llama.cpp engine and local servers; macOS, Linux, Windows).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: mercury-cli-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: mercury-cli.ai (home page, docs: local models, providers and sign-in, permission modes, quickstart, install and update, llms.txt),
// github.com/Whq02/MercuryCLI (README, LICENSE.md, NOTICE, TRADEMARKS, SECURITY, CONTRIBUTING, GitHub API, releases v1.1.10 to v1.1.7), npm registry (mercury-tech-cli 1.1.10).
// Notes:
// - Licence: Apache-2.0 (LICENSE.md, GitHub API); SDKs same licence; Mercury name and logos under TRADEMARKS.md. Website FAQ: free, no subscription, no Mercury account.
// - Locality 'hybrid': default use is bring-your-own provider credentials (85 providers); a built-in llama.cpp server on 127.0.0.1 and Ollama/LM Studio/vLLM/llama.cpp servers give a fully local path (docs/local-models). engine 'both'.
// - No explicit "no telemetry" statement found; the README only says install scripts count requests by source and UTC day without IP, user-agent or cookie. Not claimed in the review.
// - HQ: UNSET. Single developer ("Waleed Al Qusous, trading as Mercury CLI"); README, NOTICE, TRADEMARKS, SECURITY and CONTRIBUTING name no country, address or governing law; the website has no privacy, terms or imprint page (404). Ask Hans.
// - Repository created 2026-09-04 (young project), one author, issues accepted but not pull requests; only the latest release is supported.
// - Compare (terminal-coding-agents / coding-assistants segment): localLlm, ollama, agentMode and mcp stated in README/docs; vscode, jetbrains, autocomplete not stated -> left unset.
// Last upstream update: 2026-12-17 (release v1.1.10; newest commit on main 2026-12-17) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mercury-cli',
  name: 'Mercury CLI',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenAI', 'Anthropic', 'MCP', 'VS Code'],
  engine: 'both', // built-in llama.cpp engine plus external model servers and cloud providers
  license: 'Apache-2.0', // LICENSE.md and GitHub API, read 2026-12-22
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // the agent itself has no published floor; the local engine depends on the model chosen (docs/local-models)
  stars: 93, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'mercury-cli.ai',
  storeLinks: {
    github: 'https://github.com/Whq02/MercuryCLI',
    web: 'https://mercury-cli.ai',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Website and docs (read 2026-12-22): `curl -fsSL https://mercury-cli.ai/install | sh` on macOS and Linux, `irm https://mercury-cli.ai/install.ps1 | iex` on Windows, or npm install -g mercury-tech-cli, bun, Homebrew (macOS/Linux x64) or mise; then run `mercury` in a project folder. A local model needs a download confirmed in the model picker.',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: latest release 2.0.1 2026-12-23, last push 2026-12-23, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/Whq02/MercuryCLI/releases',
  pqReview: { date: '2026-12-22', version: '1.1.10', versionSourceUrl: 'https://github.com/Whq02/MercuryCLI/releases/tag/v1.1.10' },
  tagline: {
    en: 'Free Apache-2.0 open-source terminal coding agent for macOS, Linux and Windows: 85 model providers with your own sign-in, or local models through a built-in llama.cpp engine, Ollama, LM Studio or vLLM; MCP support, no Mercury account',
    de: 'Kostenloser Open-Source-Coding-Agent fürs Terminal unter Apache-2.0 für macOS, Linux und Windows: 85 Modellanbieter mit eigener Anmeldung oder lokale Modelle über eine eingebaute llama.cpp-Engine, Ollama, LM Studio oder vLLM; MCP-Unterstützung, kein Mercury-Konto',
    fr: 'Agent de code open source gratuit sous Apache-2.0 pour le terminal (macOS, Linux, Windows) : 85 fournisseurs de modèles avec votre propre connexion, ou modèles locaux via un moteur llama.cpp intégré, Ollama, LM Studio ou vLLM ; compatible MCP, sans compte Mercury',
    ja: 'macOS、Linux、Windows向けの無料のApache-2.0オープンソースのターミナル用コーディングエージェント。自分のサインインで85のモデルプロバイダー、または内蔵llama.cppエンジン、Ollama、LM Studio、vLLMのローカルモデルを利用。MCP対応、Mercuryのアカウント不要',
    zh: '面向 macOS、Linux 和 Windows 的免费 Apache-2.0 开源终端编程智能体：用自己的登录使用 85 个模型提供商，或通过内置 llama.cpp 引擎、Ollama、LM Studio、vLLM 使用本地模型；支持 MCP，无需 Mercury 账号',
    es: 'Agente de programación de código abierto gratuito (Apache-2.0) para la terminal en macOS, Linux y Windows: 85 proveedores de modelos con tu propio inicio de sesión, o modelos locales con un motor llama.cpp integrado, Ollama, LM Studio o vLLM; compatible con MCP, sin cuenta de Mercury',
    pt: 'Agente de programação open source gratuito (Apache-2.0) para o terminal em macOS, Linux e Windows: 85 provedores de modelos com seu próprio login, ou modelos locais com motor llama.cpp integrado, Ollama, LM Studio ou vLLM; suporte a MCP, sem conta do Mercury',
    ar: 'وكيل برمجة مفتوح المصدر ومجاني برخصة Apache-2.0 للطرفية على macOS وLinux وWindows: 85 مزوّد نماذج بتسجيل دخولك، أو نماذج محلية عبر محرك llama.cpp مدمج أو Ollama أو LM Studio أو vLLM؛ يدعم MCP ولا يحتاج حساب Mercury',
    ko: 'macOS, Linux, Windows용 무료 Apache-2.0 오픈소스 터미널 코딩 에이전트로, 내 로그인으로 85개 모델 제공업체를 쓰거나 내장 llama.cpp 엔진, Ollama, LM Studio, vLLM의 로컬 모델을 씁니다. MCP 지원, Mercury 계정 불필요',
  },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true }, // README and docs; missing key = not stated, never false
  mcpSupport: true, // README: /mcp client support and Mercury as an MCP server; not tested
  reviewSlug: 'mercury-cli-review',
  lastVerifiedDate: '2026-12-22',
}
