// Local AI App Directory — Agent Safehouse (layer: macOS sandbox script for local coding agents)
// Added 2027-01-01 (intake from the owner's candidate list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-01 from agent-safehouse.dev, the eugene1g/agent-safehouse repository (README, docs: overview, default
// assumptions, usage, getting started), GitHub releases and commits, and the sandbox-exec man page on macOS.
// No HQ flag: no privacy policy or imprint found (/privacy, /impressum, /about return 404).
// No compare block: the 'sandboxing' category has no compare segment.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agent-safehouse',
  name: 'Agent Safehouse',
  categories: ['sandboxing'],
  interfaces: ['cli'],
  locality: 'local', // the script and policy run on the Mac; the wrapped agent may call a cloud model
  platforms: ['mac'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Aider', 'Goose', 'Gemini CLI'],
  engine: 'external', // no AI model inside
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // no hardware requirement stated
  stars: 2213, // GitHub API 2027-01-01
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['build', 'code'],
  url: 'agent-safehouse.dev',
  storeLinks: {
    web: 'https://agent-safehouse.dev',
    github: 'https://github.com/eugene1g/agent-safehouse',
  },
  installEffort: 'one-command',
  installEvidence: 'README and agent-safehouse.dev on 2027-01-01: `brew install eugene1g/safehouse/agent-safehouse`, or download the single safehouse.sh asset of release v0.14.0 with curl.',
  tagline: {
    en: 'Free script that runs coding agents in a deny-first macOS sandbox, so they reach the project folder and little else of your files',
    de: 'Kostenloses Skript, das Coding-Agenten in einer macOS-Sandbox mit Standardverbot startet: Projektordner ja, der Rest Ihrer Dateien kaum',
    fr: 'Script gratuit qui lance les agents de code dans un bac à sable macOS fermé par défaut : le dossier du projet, peu d’autres fichiers',
    ja: 'コーディングエージェントを「原則拒否」のmacOSサンドボックスで動かす無料スクリプト。主にプロジェクトフォルダだけに届きます',
    zh: '免费脚本，让编程智能体在默认拒绝的 macOS 沙箱中运行，主要只能访问项目文件夹',
    es: 'Script gratuito que ejecuta agentes de programación en un sandbox de macOS que deniega por defecto: la carpeta del proyecto y poco más',
    pt: 'Script gratuito que roda agentes de código em um sandbox do macOS que nega por padrão: a pasta do projeto e pouco além disso',
    ar: 'سكربت مجاني يشغّل وكلاء البرمجة في بيئة معزولة على macOS تمنع كل شيء افتراضياً، فيصلون إلى مجلد المشروع وقليل غيره',
    ko: '코딩 에이전트를 기본 차단 방식의 macOS 샌드박스에서 실행하는 무료 스크립트로, 주로 프로젝트 폴더에만 접근합니다',
  },
  reviewSlug: 'agent-safehouse-review',
  pqReview: { date: '2027-01-01', version: '0.14.0', versionSourceUrl: 'https://github.com/eugene1g/agent-safehouse/releases/tag/v0.14.0' },
  verdict: 'Fits Mac users who run coding agents with permission prompts off and want file limits from a single script; network access stays open, it is not a VM boundary, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://agent-safehouse.dev/docs/overview', readDate: '2027-01-01' },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-25', // last substantive commit (new agent profile; 12-27 commits are tests and docs); release v0.14.0 12-05
  lastUpstreamUpdateSource: 'https://github.com/eugene1g/agent-safehouse/commits/main',
}
