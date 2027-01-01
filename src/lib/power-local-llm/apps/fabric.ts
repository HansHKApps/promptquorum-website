// Local AI App Directory — Fabric (layer: cli; reusable prompt patterns)
// Added 2026-12-21 (not hands-on tested). Facts read 2026-12-21 from github.com/danielmiessler/Fabric (README, docs/rest-api.md, web/README.md, LICENSE, source of the
// ollama / lmstudio / openai provider plugins, GitHub API, release v1.4.622). hybrid: model requests stay local with Ollama or LM Studio; cloud providers, Jina scraping,
// web search and YouTube options go online. No dedicated product website (the repo homepage field points to an article by the author), so url = repo.
// HQ flag unset: no privacy policy, imprint or terms for the project names a country.
// Last upstream update 2026-12-29 (release v1.4.695 and pushed_at, read 2027-01-01). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fabric',
  name: 'Fabric',
  categories: ['terminal-chat-clients', 'general-chat-clients', 'prompt-tooling-evals'],
  interfaces: ['cli'], // the Svelte web app in web/ is a separate optional add-on
  exposesApi: true, // `fabric --serve` REST API; `--serveOllama` Ollama-compatible endpoints (README, docs/rest-api.md)
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic', 'Google Gemini', 'OpenRouter'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // Go CLI with no bundled inference engine; needs depend on the model server used
  stars: 44997, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['chat', 'build'],
  url: 'github.com/danielmiessler/Fabric',
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-21: README "One-Line Install" (curl | bash, PowerShell iwr | iex), `brew install fabric-ai`, `winget install danielmiessler.Fabric`. Release v1.4.622 assets are .tar.gz / .zip binaries only (no .dmg/.exe installer).',
  tagline: {
    en: "Open-source command-line tool that runs reusable AI prompt patterns on your text with Ollama, LM Studio or cloud models",
    de: "Quelloffenes Kommandozeilenwerkzeug, das wiederverwendbare KI-Prompt-Muster mit Ollama, LM Studio oder Cloud-Modellen auf Ihren Text anwendet",
    fr: "Outil libre en ligne de commande qui applique des prompts IA réutilisables à votre texte avec Ollama, LM Studio ou des modèles cloud",
    ja: "再利用できるAIプロンプトを、Ollama、LM Studio、クラウドのモデルでテキストに適用するオープンソースのコマンドラインツール",
    zh: "开源命令行工具，可用 Ollama、LM Studio 或云端模型对你的文本执行可复用的 AI 提示词模式",
    es: "Herramienta de terminal de código abierto que aplica prompts de IA reutilizables a tu texto con Ollama, LM Studio o modelos en la nube",
    pt: "Ferramenta de terminal de código aberto que aplica prompts de IA reutilizáveis ao seu texto com Ollama, LM Studio ou modelos na nuvem",
    ar: "أداة سطر أوامر مفتوحة المصدر تطبق أوامر ذكاء اصطناعي قابلة لإعادة الاستخدام على نصك مع Ollama أو LM Studio أو نماذج سحابية",
    ko: "Ollama, LM Studio 또는 클라우드 모델로 텍스트에 재사용 가능한 AI 프롬프트를 적용하는 오픈소스 명령줄 도구",
  },
  reviewSlug: 'fabric-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.4.695',
    versionSourceUrl: 'https://github.com/danielmiessler/Fabric/releases/tag/v1.4.695',
  },
  // Comparison (web & CLI chat segment), verified 2026-12-21: Docker images (README "Docker"), native Ollama plugin, configurable OpenAI-compatible API base URL.
  compare: { dockerDeploy: true, ollama: true, customEndpoint: true },
  verdict: 'Best for people who work in a terminal and want a reusable, extendable library of task prompts with their own choice of model; limited by command-line setup, no bundled model, online calls for scraping, search and YouTube input, and by PromptQuorum not having tested the output of its patterns.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-29', // release v1.4.695 and GitHub pushed_at
  lastUpstreamUpdateSource: 'https://github.com/danielmiessler/Fabric/releases/tag/v1.4.695',
}
