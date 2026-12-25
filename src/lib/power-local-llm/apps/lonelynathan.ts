// Local AI App Directory — LonelyNathan (layer: desktop shell for n8n + Ollama)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against lonelynathan.app (Linux download button, "v0.0.0", Requires Docker, Apache-2.0, "Made by Konstantin Komelin"),
// github.com/kkomelin/n8n-ollama-desktop (README, docs/development.md, docs/telemetry.md, docs/host-llm-servers.md, docs/models.md, package.json 0.13.0, LICENSE Apache-2.0),
// GitHub releases v0.13.0 (2026-12-11) and v0.12.0 (2026-04-15) with asset names, and n8n LICENSE.md (Sustainable Use License for the bundled n8n).
// No privacy policy or impressum found on the site or repo: HQ not stated, no flag. Stars read from the repo page 2026-12-25 (6).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lonelynathan',
  name: 'LonelyNathan',
  categories: ['workflow-node-builders'],
  interfaces: ['desktop'],
  locality: 'local', // README: workflows and data stay on the machine; n8n and Ollama run in Docker containers on it; internet only for image pulls and model downloads
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['n8n', 'Ollama', 'Docker', 'LM Studio', 'llama.cpp'],
  engine: 'both', // bundled Ollama container, or a host LM Studio / llama.cpp server / Ollama
  license: 'Apache-2.0', // the app; the bundled n8n image has its own Sustainable Use License
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // GPU auto-detect (NVIDIA, AMD) with CPU inference as a choice; Docker required
  stars: 6, // GitHub repo page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'lonelynathan.app',
  storeLinks: {
    github: 'https://github.com/kkomelin/n8n-ollama-desktop',
    web: 'https://lonelynathan.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v0.13.0 (2026-12-11) lists LonelyNathan-0.13.0-arm64.dmg, LonelyNathan.Setup.0.13.0.exe, an AppImage and lonelynathan_0.13.0_amd64.deb; the website button shows only Linux; Docker must be installed first (README, site "Requires Docker")',
  tagline: {
    en: 'Free desktop app that runs n8n workflows and Ollama together in Docker; the website lists only Linux, the releases also cover macOS and Windows',
    de: 'Kostenlose Desktop-App, die n8n-Workflows und Ollama gemeinsam in Docker startet; die Website nennt nur Linux, die Releases auch macOS und Windows',
    fr: 'Appli de bureau gratuite qui lance des flux n8n et Ollama ensemble dans Docker ; le site ne cite que Linux, les versions couvrent aussi macOS et Windows',
    ja: 'n8nのワークフローとOllamaをDockerでまとめて動かす無料デスクトップアプリ。サイトはLinuxのみの表示だが、リリースにはmacOSとWindowsもある',
    zh: '免费桌面应用，在 Docker 中同时运行 n8n 工作流和 Ollama；官网只列 Linux，发布页另有 macOS 和 Windows',
    es: 'App de escritorio gratuita que ejecuta flujos de n8n y Ollama juntos en Docker; la web lista solo Linux, las versiones cubren también macOS y Windows',
    pt: 'App de desktop gratuito que executa fluxos do n8n e o Ollama juntos no Docker; o site lista só Linux, as versões cobrem também macOS e Windows',
    ar: 'تطبيق سطح مكتب مجاني يشغّل مسارات n8n مع Ollama معاً داخل Docker؛ يذكر الموقع Linux فقط بينما تغطي الإصدارات macOS وWindows أيضاً',
    ko: 'n8n 워크플로와 Ollama를 Docker로 함께 실행하는 무료 데스크톱 앱. 웹사이트는 Linux만 표시하지만 릴리스에는 macOS와 Windows도 있음',
  },
  reviewSlug: 'lonelynathan-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.13.0',
    versionSourceUrl: 'https://github.com/kkomelin/n8n-ollama-desktop/releases',
  },
  // Comparison attributes (workflow-builders segment) from the README and docs read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, dockerDeploy: true },
  verdict: 'Best for people who already have Docker and want n8n workflows with a small local Ollama model in one desktop window; limited by the separate Docker install, a website that lists only Linux and v0.0.0, a single named maintainer and the separate licence of the bundled n8n.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-11', // GitHub release v0.13.0, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/kkomelin/n8n-ollama-desktop/releases',
}
