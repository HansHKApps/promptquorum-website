// Local AI App Directory — Magnitude (layer: run-serve — local inference engine + desktop app)
// Added 2026-12-25 (owner batch). No maker outreach, no founder badge, no hands-on testing.
// Read 2026-12-25: magnitude.dev (home, /download, /models, /benchmarks, llms.txt), docs.magnitude.dev (macOS, Windows, Linux, CLI only,
// Docker, hardware, network access, configuration, FAQ), README, releases and commits of github.com/magnitudedev/magnitude, issues 355/383/460.
// magnitude.dev/privacy and /terms return 404; no privacy policy or impressum found -> no HQ flag (site footer only names Magnitude AI Inc.).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'magnitude',
  name: 'Magnitude',
  categories: ['inference-engines', 'runtimes-managers'],
  interfaces: ['desktop', 'cli', 'web'],
  exposesApi: true, // OpenAI- and Anthropic-compatible API on :10100 (docs.magnitude.dev), read 2026-12-25
  locality: 'local', // maker: prompts, files and models stay on the machine; no connection needed once a model is downloaded
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Pi', 'OpenCode', 'Hermes Agent', 'OpenClaw', 'Codex CLI', 'Claude Code', 'Oh My Pi', 'Cline'],
  engine: 'builtin',
  license: 'Apache-2.0', // LICENSE / GitHub API, 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // FAQ: any supported GPU or only a CPU, no fixed minimum
  stars: 25157, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat', 'code'],
  url: 'magnitude.dev',
  storeLinks: {
    web: 'https://magnitude.dev/download',
    github: 'https://github.com/magnitudedev/magnitude',
  },
  installEffort: 'installer',
  installEvidence: 'magnitude.dev/download and README offer .dmg (Apple silicon, Intel), Windows .exe (x64, ARM64) and Linux .deb/.rpm/.pkg.tar.zst installers; release @magnitudedev/cli@0.3.52; checked 2026-12-25',
  tagline: {
    en: 'Free local inference engine and desktop app that spreads open models across GPU memory, RAM and SSD',
    de: 'Kostenlose lokale Inferenz-Engine mit Desktop-App, die offene Modelle auf Grafikspeicher, RAM und SSD verteilt',
    fr: 'Moteur d’inférence local gratuit, avec application, qui répartit les modèles ouverts entre mémoire graphique, RAM et SSD',
    ja: '公開モデルをGPUメモリ・RAM・SSDに分散して動かす、無料のローカル推論エンジン兼デスクトップアプリ',
    zh: '免费的本地推理引擎与桌面应用，把开放模型分布到显存、内存和 SSD 上运行',
    es: 'Motor de inferencia local gratuito con app de escritorio que reparte modelos abiertos entre memoria gráfica, RAM y SSD',
    pt: 'Motor de inferência local gratuito com app de desktop que distribui modelos abertos entre memória de vídeo, RAM e SSD',
    ar: 'محرك استدلال محلي مجاني مع تطبيق يوزّع النماذج المفتوحة بين ذاكرة الرسوميات وRAM وSSD',
    ko: '공개 모델을 그래픽 메모리, RAM, SSD에 나누어 실행하는 무료 로컬 추론 엔진 겸 데스크톱 앱',
  },
  reviewSlug: 'magnitude-review',
  // inference-engines segment, verified against the README and docs on 2026-12-25; distributed not stated in docs, so unset.
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.3.52',
    versionSourceUrl: 'https://github.com/magnitudedev/magnitude/releases',
  },
  verdict: 'Best for people who want open models larger than their graphics memory served locally to coding agents; limited by operating-system and GPU requirements, open user reports about speed and model loading, a 0.3.x version that changes quickly and no published privacy policy.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commit on main, read 2026-12-25 (latest release 0.3.52, 2026-12-24)
  lastUpstreamUpdateSource: 'https://github.com/magnitudedev/magnitude/commits/main',
}
