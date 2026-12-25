// Local AI App Directory — RamaLama (layer: container-based command-line model runner and server)
// Added 2026-12-25 (batch intake). No maker outreach — independent entry; no founder badge.
// Facts read 2026-12-25 from github.com/containers/ramalama at tag v0.26.0: README, docs/ramalama-serve.1.md,
// docs/MACOS_INSTALL.md, ramalama/config.py, MAINTAINERS.md, LICENSE (MIT), releases; official site ramalama.ai.
// HQ: no privacy policy or impressum found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ramalama',
  name: 'RamaLama',
  categories: ['runtimes-managers'],
  interfaces: ['cli'],
  locality: 'local', // models run on the own machine; model and image downloads come from registries
  platforms: ['mac', 'linux', 'win'], // README: Windows needs Docker or Podman Desktop with WSL2
  worksWith: null,
  engine: 'builtin', // fetches llama.cpp / vLLM images itself (MLX on macOS)
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: falls back to CPU when no GPU is found
  stars: 3145,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'build'],
  url: 'ramalama.ai',
  storeLinks: {
    web: 'https://ramalama.ai',
    github: 'https://github.com/containers/ramalama',
  },
  installEffort: 'one-command',
  installEvidence: 'README: macOS .pkg installer, "sudo dnf install ramalama" (Fedora), "pip install ramalama" or an install script; containers need Podman or Docker; read 2026-12-25',
  exposesApi: true,
  tagline: {
    en: 'Command-line tool that runs and serves local models inside containers matched to your GPU',
    de: 'Kommandozeilen-Werkzeug, das lokale Modelle in zur GPU passenden Containern ausführt und bereitstellt',
    fr: 'Outil en ligne de commande qui exécute et sert des modèles locaux dans des conteneurs adaptés au GPU',
    ja: 'GPUに合ったコンテナでローカルモデルを実行・配信するコマンドラインツール',
    zh: '在匹配 GPU 的容器中运行并提供本地模型服务的命令行工具',
    es: 'Herramienta de terminal que ejecuta y sirve modelos locales en contenedores adaptados a la GPU',
    pt: 'Ferramenta de terminal que roda e serve modelos locais em contêineres adequados à GPU',
    ar: 'أداة سطر أوامر تشغّل النماذج المحلية وتقدّمها داخل حاويات مناسبة لبطاقة الرسوميات',
    ko: 'GPU에 맞는 컨테이너에서 로컬 모델을 실행·서빙하는 명령줄 도구',
  },
  reviewSlug: 'ramalama-review',
  pqReview: { date: '2026-12-25', version: '0.26.0', versionSourceUrl: 'https://github.com/containers/ramalama/releases' },
  compare: { openaiApi: true, desktopApp: false, modelLibrary: true, headless: true },
  verdict: 'Best for people who already use Podman or Docker and want models run the same way as containers; limited by a command-line-only interface, model names without a publisher that default to Ollama unless a built-in alias matches, and no API key unless you set one.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-30', // newest commit on main; release v0.26.0 is 2026-11-04
  lastUpstreamUpdateSource: 'https://github.com/containers/ramalama/commits/main',
}
