// Local AI App Directory — Munder Difflin (layer: desktop workspace that runs a team of AI coding agents; local models optional)
// Added 2026-12-23 from the owner's request (wave 5, developer-tool end of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: munder-difflin-review.
// Name check: "Munder Difflin" is the desktop agent-office app at munderdiffl.in (repo github.com/HarnessMD/munder-difflin, formerly chaitanyagiri/munder-difflin, which redirects).
//   The name is a parody of the TV series "The Office"; the README says it is not affiliated with NBC's The Office or Dunder Mifflin. No other AI app of the same name was found.
// Facts read 2026-12-23 from munderdiffl.in (home, FAQ, contact), harnessmd.com (download, pricing, privacy policy effective 1 December 2026, terms), the GitHub repo and API
//   (HarnessMD/munder-difflin: MIT, 10725 stars, tag v0.6.0, last push 2026-12-22), README.md, TELEMETRY.md and the Releases page (installers v0.5.5, 2026-10-01).
// Editions: "Munder Difflin Classic" (this repo, MIT, source releases) and a paid Pro edition that is not open source (README, site). The free plan gives Pro features up to a monthly token allowance.
// locality 'hybrid': the app, agents, memory and tasks live as plain files on the user's computer; each agent runs a CLI engine that talks to its own provider (Claude Code, Codex, Gemini CLI, ...).
//   Local models (Ollama, LM Studio, vLLM) are set in Settings -> Agents & Models (README), e.g. OpenCode on Ollama. Some Pro/Max features use the vendor's cloud (privacy policy section 4).
// Telemetry/account: sources differ (README + TELEMETRY.md: source builds send nothing, opt-out; privacy policy: usage events required from 0.5.8; download page: no account for the solo path). The review states each, attributed.
// HQ: HarnessMD Inc., "a Delaware company"; terms section 16: "governed by the laws of the State of Delaware, United States" (harnessmd.com/terms); contact page: "Country: United States".
// Last upstream update: 2026-12-22 (version 0.6.5 published on the download page, GitHub push the same day) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'munder-difflin',
  name: 'Munder Difflin',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // app + agent files on your computer; models come from each engine's own provider, local models optional (README)
  platforms: ['mac', 'win', 'linux'], // download page: macOS (Apple silicon + Intel), Windows x64, Linux x86_64
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'OpenCode', 'Ollama', 'LM Studio', 'vLLM', 'MCP', 'Slack'], // README engines + local-model line + integrations
  engine: 'external', // no model of its own; runs the CLI agents you install and sign in to
  license: 'MIT (Classic edition; Pro edition is not open source)', // README, GitHub API spdx MIT; site: "Pro is not open source"
  price: 'freemium', // app free; free plan includes Pro features up to a monthly token allowance; Pro, Max, Teams are paid (harnessmd.com/pricing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published for the app; depends on the engines and any local model you connect
  stars: 10725, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'munderdiffl.in',
  storeLinks: { web: 'https://munderdiffl.in', github: 'https://github.com/HarnessMD/munder-difflin' },
  hqCountry: 'US',
  hqCountrySource: 'https://harnessmd.com/terms',
  installEffort: 'installer',
  installEvidence: 'harnessmd.com/download on 2026-12-23 offers version 0.6.5 (published 2026-12-22): macOS universal .dmg (357 MB), Windows x64 setup.exe (235 MB), Linux x86_64 .AppImage (290 MB). GitHub Releases v0.5.5 (2026-10-01) lists Munder-Difflin-0.5.5-mac-universal.dmg, -win-x64-setup.exe, -win-x64-portable.exe and -linux-x86_64.AppImage; the README says later releases ship as source code. At least one agent CLI (Claude Code, Codex, OpenCode, Antigravity) must be installed or installed through the in-app guide. Installers not run.',
  mcpSupport: true, // README: "MCP servers and skills. Add tools to an agent from the catalog or by hand."
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://harnessmd.com/download',
  pqReview: { date: '2026-12-23', version: '0.6.5', versionSourceUrl: 'https://harnessmd.com/download' },
  // compare (coding assistants segment): localLlm and ollama true <- README "local models (Ollama, LM Studio, vLLM) go in Settings -> Agents & Models" with OpenCode on Ollama as the example;
  // agentMode true <- every agent is a real CLI agent process working on tasks; mcp true <- README "MCP servers and skills". vscode, jetbrains, autocomplete omitted: not stated ("—", never "no").
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, desktopApp: true },
  tagline: {"en":"Desktop office that runs a team of AI coding agents from the CLIs you already use; local models optional via Ollama, LM Studio or vLLM","de":"Desktop-Büro, in dem ein Team aus KI-Coding-Agenten mit den schon genutzten CLI-Tools arbeitet; lokale Modelle optional über Ollama, LM Studio oder vLLM","fr":"Espace de travail de bureau où une équipe d’agents de code IA travaille avec les CLI que vous utilisez déjà ; modèles locaux en option via Ollama, LM Studio ou vLLM","ja":"すでに使っているCLIツールでAIコーディングエージェントのチームを動かすデスクトップのオフィス。Ollama・LM Studio・vLLM経由のローカルモデルも任意で利用可能","zh":"桌面端“办公室”，用你已在使用的命令行工具运行一支 AI 编程智能体团队；可选通过 Ollama、LM Studio 或 vLLM 接入本地模型","es":"Oficina de escritorio que pone a trabajar a un equipo de agentes de programación con IA a partir de las CLI que ya usas; modelos locales opcionales con Ollama, LM Studio o vLLM","pt":"Escritório de desktop que coloca uma equipe de agentes de programação com IA para trabalhar a partir das CLIs que você já usa; modelos locais opcionais com Ollama, LM Studio ou vLLM","ar":"مكتب على سطح المكتب يشغّل فريقًا من وكلاء البرمجة بالذكاء الاصطناعي عبر أدوات سطر الأوامر التي تستخدمها بالفعل، مع نماذج محلية اختيارية عبر Ollama أو LM Studio أو vLLM","ko":"이미 쓰던 CLI 도구로 AI 코딩 에이전트 팀을 움직이는 데스크톱 오피스, Ollama·LM Studio·vLLM을 통한 로컬 모델은 선택 사항"},
  reviewSlug: 'munder-difflin-review',
  lastVerifiedDate: '2026-12-23',
}
