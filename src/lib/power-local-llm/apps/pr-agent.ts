// Local AI App Directory — PR-Agent (layer: AI pull-request reviewer; CLI, GitHub Action, Docker, self-hosted webhooks)
// Added 2026-12-21 (not hands-on tested). Facts read 2026-12-21 from github.com/The-PR-Agent/pr-agent (README, SECURITY.md, LICENSE, configuration.toml,
// docs/docs: changing_a_model, installation, local_git_provider, plain_diff_mode, supported_platforms; GitHub API; Releases v0.51.0), PyPI and pr-agent.ai (redirects to docs.pr-agent.ai).
// Community-maintained legacy project of Qodo (donated by Qodo; README says a foundation donation is in progress). NOT the commercial Qodo product and not Qodo's free tier.
// hybrid: the default model in configuration.toml is an OpenAI cloud model; Ollama and vLLM are documented options via LiteLLM.
// HQ flag: unset (community project; no privacy policy or imprint page names a country).
// Last upstream update 2026-12-30 (last commit on main, re-read 2027-01-01; latest release v0.51.0 on 2026-11-30). Stale warning OFF.
// Platforms: the docs name no desktop OS list; only Linux (GitHub Action on ubuntu, Docker) and self-hosted servers are listed here.
// Comparison: 'code-review' has no comparison segment yet, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pr-agent',
  name: 'PR-Agent',
  categories: ['code-review'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'MIT', // LICENSE and GitHub API spdx_id
  price: 'free', // open source; the model provider you connect bills you
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // calls an external or separately run model; no hardware floor published
  stars: 17165, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['code'],
  url: 'pr-agent.ai',
  storeLinks: { github: 'https://github.com/The-PR-Agent/pr-agent', web: 'https://pr-agent.ai' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-21: README quick start `pip install "pr-agent[github]"` (PyPI 0.51.0, Python 3.12+), docs `docker run ... pragent/pr-agent:latest`; release v0.51.0 has no binary assets. A Git platform token and a model key or local model server must still be configured.',
  tagline: {
    en: 'Open-source AI reviewer for pull requests, maintained by a community; runs as a GitHub Action, CLI or self-hosted service with the model you choose, including Ollama',
    de: 'Quelloffener KI-Reviewer für Pull Requests, von einer Community gepflegt; läuft als GitHub Action, CLI oder selbst gehosteter Dienst mit dem Modell Ihrer Wahl, auch mit Ollama',
    fr: 'Relecteur IA libre pour les pull requests, maintenu par une communauté ; fonctionne en GitHub Action, en ligne de commande ou auto-hébergé avec le modèle de votre choix, Ollama compris',
    ja: 'コミュニティが保守するオープンソースのプルリクエスト向けAIレビューツール。GitHub Action、CLI、自前サーバーで動き、Ollamaを含むモデルを選べます',
    zh: '由社区维护的开源拉取请求 AI 评审工具，可作为 GitHub Action、命令行或自托管服务运行，模型自选，包括 Ollama',
    es: 'Revisor de pull requests con IA, de código abierto y mantenido por una comunidad; funciona como GitHub Action, CLI o servicio autoalojado con el modelo que elijas, incluido Ollama',
    pt: 'Revisor de pull requests com IA, de código aberto e mantido por uma comunidade; roda como GitHub Action, CLI ou serviço auto-hospedado com o modelo que você escolher, inclusive Ollama',
    ar: 'مراجع طلبات السحب بالذكاء الاصطناعي، مفتوح المصدر ويصونه مجتمع؛ يعمل كـ GitHub Action أو من سطر الأوامر أو كخدمة مستضافة ذاتيًا بالنموذج الذي تختاره، ومنه Ollama',
    ko: '커뮤니티가 관리하는 오픈소스 풀 리퀘스트 AI 리뷰 도구. GitHub Action, CLI, 자체 호스팅 서비스로 실행하며 Ollama를 비롯해 원하는 모델을 고를 수 있습니다',
  },
  reviewSlug: 'pr-agent-review',
  pqReview: {
    date: '2026-12-21',
    version: '0.51.0',
    versionSourceUrl: 'https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0',
  },
  verdict: 'Best for teams that want an automated first review on pull requests and are willing to configure a model and Git platform access themselves; limited by a default cloud model, by the documentation\'s own caution about older local models, and by PromptQuorum not having tested review quality.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, dockerDeploy: true, prReview: true, localDiffReview: true, ciPipeline: true },
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-12-30', // GitHub API pushed_at 2026-12-19T20:57Z; latest release v0.51.0 2026-11-30
  lastUpstreamUpdateSource: 'https://github.com/The-PR-Agent/pr-agent/commits/main (last push 2026-12-19; latest release v0.51.0, 2026-11-30)',
}
