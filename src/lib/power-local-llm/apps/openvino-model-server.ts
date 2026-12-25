// Local AI App Directory — OpenVINO Model Server (OpenVINO project, Intel; layer: inference server)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not installed or tested.
// Separate repository and product from the openvino tile (toolkit/runtime).
// Verified 2026-12-25: github.com/openvinotoolkit/model_server (README, releases, commits, docs/security_considerations.md, parameters.md,
// deploying_server_baremetal.md / _docker.md). Last upstream: 2026-12-21 (commit); release v2026.5.1 2026-12-09 -> not stale.
// HQ: Intel Terms of Use name Intel Corporation, Santa Clara, CA, USA.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openvino-model-server',
  name: 'OpenVINO Model Server',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'local',
  platforms: ['win', 'linux', 'selfhosted'],
  worksWith: ['Hugging Face', 'OpenAI API'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 984,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'docs.openvino.ai',
  storeLinks: { web: 'https://docs.openvino.ai/2026/model-server/ovms_what_is_openvino_model_server.html', github: 'https://github.com/openvinotoolkit/model_server' },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README: `docker run ... openvino/model_server:latest` (Linux); Windows and Linux binary archives on GitHub Releases need download and extraction; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.intel.com/content/www/us/en/legal/terms-of-use.html',
  tagline: {
    en: 'Apache-2.0 model server for Intel CPUs, GPUs and NPUs with OpenAI-style and KServe APIs; listens on all interfaces by default',
    de: 'Modellserver unter Apache-2.0 für Intel-CPUs, -GPUs und -NPUs mit OpenAI- und KServe-APIs; lauscht ab Werk auf allen Schnittstellen',
    fr: 'Serveur de modèles Apache-2.0 pour CPU, GPU et NPU Intel avec API de type OpenAI et KServe ; écoute toutes les interfaces par défaut',
    es: 'Servidor de modelos Apache-2.0 para CPU, GPU y NPU de Intel con API de estilo OpenAI y KServe; escucha en todas las interfaces',
    pt: 'Servidor de modelos Apache-2.0 para CPUs, GPUs e NPUs Intel com APIs no estilo OpenAI e KServe; escuta em todas as interfaces',
    ja: 'IntelのCPU・GPU・NPU向けApache-2.0モデルサーバー。OpenAI形式とKServeのAPIを提供し、初期設定は全インターフェースで待受',
    zh: '面向 Intel CPU、GPU、NPU 的 Apache-2.0 模型服务器，提供 OpenAI 风格和 KServe 接口，默认监听所有网络接口',
    ar: 'خادم نماذج برخصة Apache-2.0 لعتاد Intel بواجهات على نمط OpenAI وKServe، ويستمع افتراضياً على جميع الواجهات',
    ko: 'Intel CPU·GPU·NPU용 Apache-2.0 모델 서버. OpenAI 방식과 KServe API를 제공하며 기본값은 모든 인터페이스 수신',
  },
  reviewSlug: 'openvino-model-server-review',
  pqReview: { date: '2026-12-25', version: '2026.5.1', versionSourceUrl: 'https://github.com/openvinotoolkit/model_server/releases/tag/v2026.5.1' },
  compare: { openaiApi: true, cpuInference: true },
  verdict: 'Best for serving local models on Intel hardware behind an OpenAI-style API; listens on all interfaces without TLS by default and needs a key or proxy before shared use. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/openvinotoolkit/model_server/commits/main',
}
