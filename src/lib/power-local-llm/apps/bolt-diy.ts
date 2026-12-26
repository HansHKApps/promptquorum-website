// Local AI App Directory — bolt.diy (layer: prompt-to-web-app builder; web app and Electron desktop app)
// Added 2026-12-21 (not hands-on tested). Facts read 2026-12-21 from github.com/stackblitz-labs/bolt.diy (README, FAQ.md, PROJECT.md, electron-builder.yml,
// .github/workflows/electron.yml, provider sources, GitHub API, releases, issue #2097), webcontainers.io/enterprise and npm @webcontainer/api 1.6.4.
// hybrid: Ollama / LM Studio are supported providers, but the WebContainer runtime iframe defaults to https://stackblitz.com (@webcontainer/api), and cloud providers are enabled by default.
// License: MIT; the README points to separate commercial terms for the WebContainers API (webcontainers.io: needed for for-profit production use).
// HQ: unset. The project has no privacy policy, imprint or terms of its own (bolt.diy redirects to GitHub); StackBlitz's policy covers StackBlitz and Bolt.new, not this repo.
// Version: v1.0.3 is the latest GitHub release (2026-11-15). package.json on main says 1.0.4, which has no release and is not used.
// Last upstream update 2026-12-04 (GitHub pushed_at). Stale warning OFF. Maintenance mode: no new features planned (README; maintainer in issue #2097, 2026-10-08).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bolt-diy',
  name: 'bolt.diy',
  categories: ['prompt-to-app-builders'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // local model providers possible; in-browser runtime loads from stackblitz.com; cloud providers enabled by default
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Google Gemini', 'OpenRouter', 'Supabase', 'Vercel', 'Netlify'],
  engine: 'external', // no built-in inference
  license: 'MIT (WebContainers API: separate commercial terms)',
  price: 'free', // MIT; model providers bill you directly
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no figure stated
  stars: 20230, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['build', 'code'],
  url: 'stackblitz-labs.github.io/bolt.diy',
  storeLinks: { github: 'https://github.com/stackblitz-labs/bolt.diy', web: 'https://stackblitz-labs.github.io/bolt.diy/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-21: GitHub release v1.0.3 lists bolt-1.0.3-win-x64-setup.exe, Bolt.Local-1.0.3-arm64.dmg, bolt-1.0.3-linux-x86_64.AppImage and bolt-1.0.3-linux-amd64.deb. The release workflow builds macOS unsigned. From source: git clone, pnpm install, pnpm run dev (Node.js >= 22.12).',
  tagline: {
    en: 'Open-source AI builder that turns prompts into web apps, with cloud providers or local Ollama and LM Studio models',
    de: 'Quelloffener KI-Builder, der aus Prompts Web-Apps macht, mit Cloud-Anbietern oder lokalen Ollama- und LM-Studio-Modellen',
    fr: 'Créateur d\'apps par IA open source à partir de prompts, avec des fournisseurs cloud ou des modèles locaux Ollama et LM Studio',
    ja: 'プロンプトからWebアプリを作るオープンソースのAIビルダー。クラウドの提供元か、ローカルのOllama・LM Studioモデルを使えます',
    zh: '开源 AI 构建工具，根据提示词生成网页应用，可用云端提供商或本地 Ollama、LM Studio 模型',
    es: 'Creador con IA de código abierto que convierte prompts en apps web, con proveedores en la nube o modelos locales de Ollama y LM Studio',
    pt: 'Criador com IA de código aberto que transforma prompts em apps web, com provedores na nuvem ou modelos locais do Ollama e LM Studio',
    ar: 'أداة مفتوحة المصدر تحوّل الأوامر النصية إلى تطبيقات ويب، بمزوّدين سحابيين أو بنماذج Ollama وLM Studio المحلية',
    ko: '프롬프트를 웹 앱으로 만드는 오픈소스 AI 빌더. 클라우드 제공업체나 로컬 Ollama·LM Studio 모델을 사용합니다',
  },
  reviewSlug: 'bolt-diy-review',
  mcpSupport: true, // README: Model Context Protocol (MCP) tooling
  pqReview: {
    date: '2026-12-21',
    version: '1.0.3',
    versionSourceUrl: 'https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3',
  },
  verdict: 'Best for prototyping web apps from prompts with a free choice of model provider, including Ollama or LM Studio; limited by a runtime loaded from stackblitz.com, separate commercial terms for WebContainers, maintenance-only development, and by PromptQuorum not having tested generated-app quality.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, desktopApp: true, webUi: true, livePreview: true },
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-12-04', // GitHub API pushed_at 2026-12-04T22:45Z; latest release v1.0.3 2026-11-15
  lastUpstreamUpdateSource: 'https://github.com/stackblitz-labs/bolt.diy/commits/main (last push 2026-12-04; latest release v1.0.3, 2026-11-15)',
}
