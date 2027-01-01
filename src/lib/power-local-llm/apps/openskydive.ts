// Local AI App Directory — openSkydive by ThinkFlow Lab (layer: desktop-control agent app / MCP server)
// Added 2026-12-25 (intake round 23). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against: thinkflowlab.ai/openskydive (robots.txt allows all agents; /privacy, /about and /impressum return 404),
// the ThinkFlowLab/openSkydive GitHub README, docs/privacy.md, docs/models.md, SECURITY.md, LICENSE (Apache-2.0) and release v0.3.2 (published 2026-12-25, assets and SHA256SUMS).
// Maker claims ("10x faster", click-test numbers, 93.5% OSWorld-Verified) are attributed in the review, never stated as fact.
// Re-checked 2027-01-01: release v0.4.0 (2026-12-31), README and docs.
// HQ: no address or country on the site, in docs/privacy.md or on the GitHub organisation -> no flag.
// Last upstream update: 2027-01-01 (push), release v0.4.0 of 2026-12-31 -> NOT stale (3-month rule).
// compare: left out on purpose; no comparison guide names openSkydive.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openskydive',
  name: 'openSkydive',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid', // agent, capture and input run locally; the model is Ollama or LM Studio on this computer, or a cloud provider you configure
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex', 'Cursor'], // README: Ollama and LM Studio providers, MCP server for coding agents
  engine: 'external', // no own inference engine; models come from Ollama, LM Studio or cloud providers
  license: 'Apache-2.0', // LICENSE in the repository, README badge
  price: 'free', // no paid plan; the user pays only the model provider, read 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 373, // GitHub API 2026-12-25 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'audio'],
  mcpSupport: true, // README: MCP server (run_task, task_status, stop, set_mode), off until enabled in Settings
  url: 'thinkflowlab.ai/openskydive',
  storeLinks: {
    web: 'https://thinkflowlab.ai/openskydive/',
    github: 'https://github.com/ThinkFlowLab/openSkydive',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.3.2 ships openSkydive-macOS.dmg, openSkydive-Windows-setup.exe and openSkydive-Linux.deb plus SHA256SUMS; the release notes say the Mac app has no Apple notarization and the Windows installer has no code signature',
  tagline: {
    en: 'Free open-source desktop agent that clicks and types in your apps from a spoken or typed task, with any model including local Ollama or LM Studio; alpha, installers unsigned',
    de: 'Kostenloser Open-Source-Desktop-Agent, der aus einer gesprochenen oder getippten Aufgabe in Ihren Apps klickt und tippt, mit jedem Modell, auch lokalem Ollama oder LM Studio; Alpha, Installer unsigniert',
    fr: 'Agent de bureau open source gratuit qui clique et tape dans vos applications à partir d’une tâche dictée ou saisie, avec tout modèle dont Ollama ou LM Studio en local ; alpha, installateurs non signés',
    ja: '音声や文字で伝えた作業をアプリ上でクリックと入力により実行する無料のオープンソースのデスクトップエージェント。ローカルのOllamaやLM Studioを含むあらゆるモデルに対応。アルファ版でインストーラーは未署名',
    zh: '免费开源的桌面智能体，根据语音或文字任务在应用中点击和输入，可搭配任何模型，包括本地 Ollama 或 LM Studio；alpha 版，安装包未签名',
    es: 'Agente de escritorio gratuito y de código abierto que hace clic y teclea en tus apps a partir de una tarea hablada o escrita, con cualquier modelo, incluidos Ollama o LM Studio locales; alfa, instaladores sin firmar',
    pt: 'Agente de desktop gratuito e de código aberto que clica e digita nos seus apps a partir de uma tarefa falada ou digitada, com qualquer modelo, inclusive Ollama ou LM Studio locais; alfa, instaladores sem assinatura',
    ar: 'وكيل مجاني ومفتوح المصدر لسطح المكتب ينقر ويكتب داخل تطبيقاتك من مهمة منطوقة أو مكتوبة، مع أي نموذج بما فيه Ollama أو LM Studio محليًا؛ نسخة ألفا ومثبّتات غير موقّعة',
    ko: '음성이나 글로 전달한 작업을 앱에서 클릭과 입력으로 수행하는 무료 오픈소스 데스크톱 에이전트로, 로컬 Ollama와 LM Studio를 포함한 모든 모델을 지원하며 알파 버전에 설치 파일은 서명이 없음',
  },
  compare: { localLlm: true, ollama: true },
  reviewSlug: 'openskydive-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.0',
    versionSourceUrl: 'https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0',
  },
  verdict: 'Best for people who want to try a desktop agent with a local Ollama model or their own cloud key and who accept an alpha project with unsigned installers; limited by plain-text logs of typed text, an ask-first check the maker says misses some steps, local models tested only with Ollama on one Mac, a repository created in December 2026 and speed claims that rest on the maker\'s own tests.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // last push 2027-01-01, latest release v0.4.0 of 2026-12-31, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/ThinkFlowLab/openSkydive',
}
