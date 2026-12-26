// Local AI App Directory — HolaOS (layer: free desktop app + CLI on holaos.ai that runs open models through Ollama on the user's computer and has BenchClub grade the answers
// on public benchmarks; the GitHub project of the same name (holaboss-ai/holaOS) describes an Electron agentic workspace with apps, MCP, skills, shared local memory and
// Claude Code / Codex / built-in agents)
// Added 2026-12-23 from the owner's request (wave 5, developer tools). No maker outreach; no founder-review badge; NOT hands-on tested. Review: holaos-review.
// Facts read 2026-12-23 from holaos.ai (home), the GitHub README, LICENSE and API (holaboss-ai/holaOS: 11k stars, license NOASSERTION; holaboss-ai/holaOS-app: stable v0.2.5 published
// 2026-12-13, newest pre-release v0.3.0-beta.131 published 2026-12-23, no license shown), benchclub.ai/methodology. The three sources describe the project differently; the review says so.
// holaos.ai/docs/getting-started describes a different product (Holaboss, a platform for AI employees) and is not used for tile facts.
// locality 'hybrid': models run locally via Ollama, but BenchClub grades every answer on its servers (methodology page) and runs need a BenchClub sign-in; README also offers built-in hosted models behind an account.
// HQ: not clear — no privacy policy, terms or about page found on holaos.ai, benchclub.ai or holaboss.ai (all 404, checked 2026-12-23); only "© 2026 Holaboss" footer and admin@holaboss.ai in SECURITY.md -> no flag.
// Last upstream update: 2026-12-23 (pre-release v0.3.0-beta.131; stable v0.2.5 on 2026-12-13) -> NOT stale (3-month rule).
// installEffort 'installer': release v0.2.5 ships .dmg/.zip/.pkg (macOS), Setup .exe (Windows), Linux binaries, CLI binaries and install.sh; Homebrew cask named in the notes (checked 2026-12-23).
// compare (observability segment): evaluations <- benchmark runs graded by BenchClub; localLlm <- Ollama. Other keys omitted: not stated ("—", never "no").

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'holaos',
  name: 'HolaOS',
  categories: ['evaluation-benchmarking', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // release assets
  worksWith: ['Ollama', 'vLLM', 'Claude Code', 'Codex', 'MCP servers'], // holaos.ai, benchclub.ai/methodology, README
  engine: 'external', // no model inside; runs models served by Ollama (or built-in hosted models via an account, per the README)
  license: 'Modified Apache 2.0 (extra commercial and branding conditions)', // LICENSE file read 2026-12-23; GitHub reports NOASSERTION; holaOS-app shows none
  price: 'freemium', // holaos.ai "Free"; README: "free to start", plans for built-in hosted models, no prices found
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // holaos.ai example list: 8 GB (small models) to 22 GB (27B)
  stars: 11257, // GitHub API holaboss-ai/holaOS, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'holaos.ai',
  storeLinks: { web: 'https://www.holaos.ai', github: 'https://github.com/holaboss-ai/holaOS' },
  mcpSupport: true, // README: MCP servers can be plugged in
  installEffort: 'installer',
  installEvidence: 'github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5, checked 2026-12-23: assets include holaos-darwin-arm64.dmg, holaos-darwin-amd64.dmg and holaOS-mac-*.pkg (macOS), holaOS-Setup-x64.exe and holaOS-Setup-arm64.exe (Windows), holaos-linux-amd64 and -arm64 (Linux), holaos-cli-* binaries and install.sh; release notes name Homebrew packages.',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.3.0-beta.131',
  pqReview: { date: '2026-12-23', version: '0.2.5', versionSourceUrl: 'https://github.com/holaboss-ai/holaOS-app/releases/tag/v0.2.5' },
  compare: { evaluations: true, localLlm: true, mcp: true, ollama: true, desktopApp: true, cliTool: true },
  tagline: {
    en: 'Free desktop app and CLI that runs open models through Ollama on your computer and has BenchClub grade the answers on public benchmarks; the GitHub project of the same name describes a local-first agent workspace',
    de: 'Kostenlose Desktop-App mit CLI, die offene Modelle über Ollama auf Ihrem Rechner ausführt und die Antworten von BenchClub auf öffentlichen Benchmarks bewerten lässt; das gleichnamige GitHub-Projekt beschreibt einen lokal ausgerichteten Agenten-Arbeitsplatz',
    fr: 'Appli de bureau gratuite avec CLI qui exécute des modèles ouverts via Ollama sur votre ordinateur et fait noter les réponses par BenchClub sur des benchmarks publics ; le projet GitHub du même nom décrit un espace d’agents axé sur le local',
    ja: '無料のデスクトップアプリとCLI。Ollama経由でオープンモデルをパソコン上で動かし、回答を公開ベンチマークでBenchClubに採点させる。同名のGitHubプロジェクトはローカル重視のエージェントワークスペースを説明',
    zh: '免费桌面应用和命令行，通过 Ollama 在你的电脑上运行开放模型，并让 BenchClub 在公开基准上给回答打分；同名 GitHub 项目则描述一个以本地为主的智能体工作区',
    es: 'App de escritorio gratuita con CLI que ejecuta modelos abiertos con Ollama en tu equipo y hace que BenchClub califique las respuestas en benchmarks públicos; el proyecto de GitHub del mismo nombre describe un espacio de agentes orientado a lo local',
    pt: 'App de desktop gratuito com CLI que executa modelos abertos pelo Ollama no seu computador e faz o BenchClub avaliar as respostas em benchmarks públicos; o projeto do GitHub com o mesmo nome descreve um espaço de agentes voltado ao uso local',
    ar: 'تطبيق مكتبي مجاني بسطر أوامر يشغّل نماذج مفتوحة عبر Ollama على جهازك ويجعل BenchClub يقيّم الإجابات على معايير عامة؛ ويصف مشروع GitHub بالاسم نفسه مساحة عمل للوكلاء تركّز على العمل المحلي',
    ko: '무료 데스크톱 앱과 CLI. Ollama로 오픈 모델을 내 컴퓨터에서 실행하고 BenchClub가 공개 벤치마크로 답변을 채점함. 같은 이름의 GitHub 프로젝트는 로컬 중심 에이전트 워크스페이스를 설명',
  },
  reviewSlug: 'holaos-review',
  lastVerifiedDate: '2026-12-23',
}
