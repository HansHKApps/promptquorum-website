// Local AI App Directory — AIPOCH Open-Science (layer: desktop research workbench with an agent, Python/R notebooks and provenance records; bring-your-own model, local presets).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 4). No maker outreach; no founder-review badge; not hands-on tested. Review: aipoch-open-science-review.
// Facts read 2026-12-23 from aipoch.com/open-science (home, /download, /privacy-policy, /terms-of-service), the GitHub repo and API (aipoch/open-science: Apache-2.0,
// latest release v1.4.7 published 2026-12-22 with .dmg/.exe/.AppImage/.deb assets, last commit 2026-12-23), the README, release notes v1.3.5 (local model presets for Ollama, LM Studio,
// llama.cpp, vLLM) and v1.4.7, docs/security.md and packages/providers/src/providers/local-connection.ts (preset base URLs). README data section: project data, settings and provenance are
// stored on the local computer; logs are local and not uploaded automatically; model requests, web searches and connectors send data to the services chosen.
// NAME COLLISION: different project from open-science-desktop (ai4s-research/open-science, openedscience.com, MIT). Not that app.
// The README contains a setup prompt addressed to AI agents (install MCP servers etc.); treated as page content and not followed.
// HQ: AIPOCH PTE. LTD. (terms of service and privacy policy); the terms say the Singapore Law governs the Arbitration Agreement and name the Singapore International Arbitration Centre -> SG.
// Stars: GitHub API 4146 on 2026-12-23. Hardware: no RAM/GPU requirement stated; the app has no built-in inference engine.
// Last upstream update: 2026-12-23 (last commit on the default branch; release v1.4.7 on 2026-12-22) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aipoch-open-science',
  name: 'AIPOCH Open-Science',
  categories: ['science-research', 'search-deep-research'],
  interfaces: ['desktop', 'cli', 'web'], // desktop installers; standalone CLI and local web UI via npm (README)
  locality: 'hybrid', // project data local; model requests go to the provider the user selects, or to a local Ollama / LM Studio / llama.cpp / vLLM endpoint
  platforms: ['mac', 'win', 'linux'], // README: macOS 12+ (Intel, Apple Silicon), Windows 10/11 x64, Linux x64 and ARM64
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'MCP', 'Zotero', 'PubMed', 'Python', 'R'],
  engine: 'external', // no built-in inference engine; models come from providers, gateways or local servers
  license: 'Apache-2.0', // LICENSE / GitHub API
  price: 'free', // website: Apache-2.0, no seat license; external models, services and compute may charge separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4146, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'docs', 'code'],
  url: 'aipoch.com/open-science',
  hqCountry: 'SG',
  hqCountrySource: 'https://aipoch.com/terms-of-service',
  storeLinks: { web: 'https://aipoch.com/open-science', github: 'https://github.com/aipoch/open-science' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.4.7 (2026-12-22) assets: aipoch-open-science-1.4.7-mac-arm64.dmg, -mac-x64.dmg, -win-x64-setup.exe, -linux-x86_64.AppImage, -linux-arm64.AppImage, .deb (amd64, arm64); README also lists Microsoft Store, WinGet and Homebrew cask. checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/aipoch/open-science',
  pqReview: { date: '2026-12-23', version: '1.4.7', versionSourceUrl: 'https://github.com/aipoch/open-science/releases/tag/v1.4.7' },
  mcpSupport: true, // README: connect your own agent through MCP (core, research, literature servers); app also uses MCP tools and connectors
  // compare (local-search segment): localLlm true <- v1.3.5 release notes "dedicated Ollama, LM Studio, llama.cpp, and vLLM presets with local model discovery";
  // webSearch true <- README data section "Web searches and remote connectors send their displayed parameters to external services".
  // privateDocs, citations omitted: not stated in the form the attribute asks for ("—", never "no").
  compare: { localLlm: true, webSearch: true, ollama: true, desktopApp: true },
  tagline: {"en":"Open-source desktop research workbench where an agent runs Python and R and records the evidence behind each result; local models are supported through Ollama, LM Studio, llama.cpp and vLLM","de":"Quelloffene Desktop-Forschungsumgebung, in der ein Agent Python und R ausführt und die Belege für jedes Ergebnis festhält; lokale Modelle über Ollama, LM Studio, llama.cpp und vLLM","fr":"Atelier de recherche de bureau open source où un agent exécute Python et R et consigne les preuves de chaque résultat ; modèles locaux via Ollama, LM Studio, llama.cpp et vLLM","ja":"エージェントがPythonとRを実行し、各結果の根拠を記録するオープンソースのデスクトップ研究ワークベンチ。Ollama、LM Studio、llama.cpp、vLLMのローカルモデルに対応","zh":"开源桌面科研工作台，智能体运行 Python 和 R 并记录每个结果背后的证据；支持通过 Ollama、LM Studio、llama.cpp 和 vLLM 使用本地模型","es":"Banco de trabajo de investigación de escritorio de código abierto en el que un agente ejecuta Python y R y registra la evidencia de cada resultado; admite modelos locales con Ollama, LM Studio, llama.cpp y vLLM","pt":"Bancada de pesquisa de desktop de código aberto em que um agente executa Python e R e registra as evidências de cada resultado; aceita modelos locais com Ollama, LM Studio, llama.cpp e vLLM","ar":"منصة بحث مكتبية مفتوحة المصدر ينفّذ فيها وكيل Python وR ويسجّل الأدلة وراء كل نتيجة؛ تدعم النماذج المحلية عبر Ollama وLM Studio وllama.cpp وvLLM","ko":"에이전트가 Python과 R을 실행하고 각 결과의 근거를 기록하는 오픈소스 데스크톱 연구 워크벤치로, Ollama·LM Studio·llama.cpp·vLLM의 로컬 모델을 지원합니다"},
  verdict: 'Best for researchers who want an agent that works in Python and R notebooks and leaves a traceable record, and who will pick (and pay for) their own model or run a local one; limited by an unstated hardware requirement, data that leaves the computer with cloud models and connectors, a powerful Full access mode, and benchmark scores that are AIPOCH\'s own and were not reproduced.',
  reviewSlug: 'aipoch-open-science-review',
  lastVerifiedDate: '2026-12-23',
}
