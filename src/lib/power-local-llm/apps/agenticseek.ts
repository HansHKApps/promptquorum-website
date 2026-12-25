// Local AI App Directory — AgenticSeek (Fosowl/agenticSeek), self-run browsing and coding agent. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: fosowl.github.io/agenticSeek.html, github.com/Fosowl/agenticSeek (README, config.ini,
// docker-compose.yml, LICENSE, commits). Website: http://agenticseek.tech (repo homepage field) redirects to fosowl.github.io/agenticSeek.html,
// which the README "Website" badge links; https://agenticseek.tech timed out, so the tile uses the GitHub Pages address.
// Last upstream update: code merges on 2026-12-20 (later commits are README only) -> NOT stale. No versioned releases.
// HQ: no company behind the project (README FAQ) and no privacy policy or imprint -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agenticseek',
  name: 'AgenticSeek',
  categories: ['autonomous-agents', 'computer-browser-agents'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // local models supported; cloud APIs optional, web tasks use the internet
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenAI API'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: 12, cpuOnly: false, variesByModel: true }, // README FAQ: 14B on 12 GB VRAM is the listed usable tier
  stars: 27766, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'fosowl.github.io/agenticSeek.html',
  storeLinks: { web: 'https://fosowl.github.io/agenticSeek.html', github: 'https://github.com/Fosowl/agenticSeek' },
  installEffort: 'terminal-setup',
  installEvidence: 'README, checked 2026-12-25: git clone, edit .env and config.ini, start Docker, `./start_services.sh full`; no installer.',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/Fosowl/agenticSeek/commits/main',
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true },
  tagline: {
    en: 'Self-run agent that browses the web and writes code with local models; the project advises 24 GB VRAM for most tasks',
    de: 'Selbst betriebener Agent für Web und Code mit lokalen Modellen; laut Projekt 24 GB VRAM für die meisten Aufgaben',
    fr: 'Agent autohébergé pour le web et le code avec modèles locaux ; 24 Go de VRAM conseillés pour la plupart des tâches',
    es: 'Agente propio que navega y programa con modelos locales; el proyecto aconseja 24 GB de VRAM para la mayoría de tareas',
    pt: 'Agente próprio que navega e programa com modelos locais; o projeto recomenda 24 GB de VRAM para a maioria das tarefas',
    ja: 'ローカルモデルでウェブ閲覧とコード作成を行う自己運用型エージェント。多くの作業に24GBのVRAMが目安',
    zh: '用本地模型浏览网页和编程的自运行智能体；项目建议多数任务使用 24GB 显存',
    ar: 'وكيل تشغّله بنفسك للتصفح والبرمجة بنماذج محلية؛ ينصح المشروع بـ 24 جيجابايت لأغلب المهام',
    ko: '로컬 모델로 웹 탐색과 코딩을 하는 자체 운영 에이전트. 프로젝트는 대부분의 작업에 24GB VRAM 권장',
  },
  reviewSlug: 'agenticseek-review',
  verdict: 'Best for people with a 24 GB class GPU who know Docker and want a self-run browsing and coding agent; an early side project without releases, not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
}
