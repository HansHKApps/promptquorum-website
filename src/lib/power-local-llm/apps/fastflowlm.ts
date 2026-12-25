// Local AI App Directory — FastFlowLM (layer: local model runtime for AMD Ryzen AI NPUs)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against fastflowlm.com (home, docs/install_win, docs/install_lin, CLI and server instructions),
// github.com/ROCm/FastFlowLM (README, THIRD_PARTY_NOTICES.txt: MIT, copyright Advanced Micro Devices; release v1.0.17, commits, issue 567).
// Last upstream update: default-branch commits 2026-12-25, release v1.0.17 2026-12-21 -> NOT stale.
// HQ: the site has no own privacy policy or impressum (it links to AMD's, which was not read); left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fastflowlm',
  name: 'FastFlowLM',
  categories: ['runtimes-managers', 'inference-engines'],
  interfaces: ['cli'],
  exposesApi: true,
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false }, // Windows guide: 32 GB recommended, 16 GB can run some models; needs AMD NPU/iGPU
  stars: 2234, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat'],
  url: 'fastflowlm.com',
  storeLinks: {
    web: 'https://fastflowlm.com',
    github: 'https://github.com/ROCm/FastFlowLM',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.0.17 lists flm-setup.msi (Windows) and .deb packages (Linux); install guides checked 2026-12-25 (not downloaded, installed or run)',
  tagline: {
    en: 'MIT-licensed command-line runtime and local server that runs models on AMD Ryzen AI NPUs; NPU models need an XDNA2 chip',
    de: 'Kommandozeilen-Laufzeit und lokaler Server unter MIT-Lizenz für Modelle auf AMD-Ryzen-AI-NPUs; NPU-Modelle brauchen einen XDNA2-Chip',
    fr: 'Runtime en ligne de commande et serveur local sous licence MIT pour les NPU AMD Ryzen AI ; les modèles NPU exigent une puce XDNA2',
    ja: 'AMD Ryzen AIのNPUでモデルを実行するMITライセンスのCLIランタイム兼ローカルサーバー。NPUモデルにはXDNA2チップが必要',
    zh: 'MIT 许可的命令行运行时与本地服务器，在 AMD Ryzen AI 的 NPU 上运行模型；NPU 模型需要 XDNA2 芯片',
    es: 'Entorno de línea de comandos y servidor local con licencia MIT para NPU AMD Ryzen AI; los modelos NPU requieren un chip XDNA2',
    pt: 'Runtime de linha de comando e servidor local com licença MIT para NPUs AMD Ryzen AI; os modelos de NPU exigem um chip XDNA2',
    ar: 'أداة سطر أوامر وخادم محلي برخصة MIT لتشغيل النماذج على NPU في معالجات AMD Ryzen AI؛ ونماذج NPU تتطلب شريحة XDNA2',
    ko: 'AMD Ryzen AI NPU에서 모델을 실행하는 MIT 라이선스 CLI 런타임 겸 로컬 서버. NPU 모델에는 XDNA2 칩이 필요',
  },
  reviewSlug: 'fastflowlm-review',
  pqReview: { date: '2026-12-25', version: '1.0.17', versionSourceUrl: 'https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17' },
  // openaiApi: server documentation; modelLibrary: flm pull and the model list; headless: flm serve from the command line.
  compare: { openaiApi: true, modelLibrary: true, headless: true },
  verdict: 'Best for owners of an XDNA2 Ryzen AI PC who want a command-line runtime that uses the NPU; XDNA1 chips are not supported for NPU models and the server has no login. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/ROCm/FastFlowLM/commits/main',
}
