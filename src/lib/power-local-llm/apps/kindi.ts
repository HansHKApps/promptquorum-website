// Local AI App Directory — Kindi by Amir Husain (layer: run-serve — inference engine for older and low-cost GPUs)
// Added 2026-12-25 in the 158-app intake (batch b20). No maker outreach: independent PromptQuorum entry, no founder badge.
// Facts verified 2026-12-25 against: amirhusain.com/software/kindi (project page: install commands, "Free for personal and non-commercial use",
// "If a company uses Kindi for commercial purposes, it needs a license", "From $50 a year per system, checkout is not open yet"),
// github.com/ahtx/kindi (README requirements/limits/license, COMMERCIAL-LICENSE.md, docs/INSTALL.md, docs/WINDOWS.md, release v1.2.2 published 2026-12-25),
// amirhusain.com/privacy (website notice only; names no country, so no HQ flag).
// Install tier: Linux x86-64 and Windows PowerShell each have a one-line documented installer; the Mac path is a source setup, so installOn lists linux and win only.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kindi',
  name: 'Kindi',
  categories: ['inference-engines'],
  interfaces: ['cli'],
  exposesApi: true, // README + project page: OpenAI-compatible server on localhost:8093/v1 — checked 2026-12-25
  locality: 'local',
  platforms: ['linux', 'win', 'mac'], // Linux x86-64 (Docker), Windows 10/11 x86-64 (WSL2 installer or native NVIDIA package), macOS Apple Silicon CPU engine only
  worksWith: ['Open WebUI', 'LM Studio', 'Jan', 'OpenCode', 'Claude Code', 'Codex CLI'], // README: OpenAI-compatible clients; `kindi connect` writes settings for the agents
  engine: 'builtin',
  license: 'AGPL-3.0', // README + LICENSE; paid commercial license from the maker (COMMERCIAL-LICENSE.md); model files carry their own licenses
  price: 'freemium', // free for personal and non-commercial use; project page lists a commercial license from $50 a year per system, checkout not open
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: 2B needs 4 GB RAM, 27B about 14 GB free RAM; NVIDIA Kepler to RTX 50, some AMD, x86-64 CPU engine
  stars: 260, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat', 'code'],
  url: 'amirhusain.com/software/kindi',
  storeLinks: {
    github: 'https://github.com/ahtx/kindi',
    web: 'https://amirhusain.com/software/kindi/',
  },
  installEffort: 'one-command',
  installOn: ['linux', 'win'],
  installEvidence: 'Checked 2026-12-25: the project page and README give one install line each for Linux x86-64 with Docker (install.sh) and Windows PowerShell (install.ps1, sets up WSL2 and Docker); release v1.2.2 also ships kindi-1.2.2-windows-x64.zip; the Mac path is a CPU engine set up from a source clone, so it is not covered.',
  tagline: {
    en: 'Open-source inference engine for older and low-cost GPUs with a local OpenAI-compatible API; the project page and the repository word the commercial license differently',
    de: 'Open-Source-Inferenz-Engine für ältere und günstige GPUs mit lokaler OpenAI-kompatibler API; Projektseite und Repository formulieren die kommerzielle Lizenz unterschiedlich',
    fr: 'Moteur d’inférence open source pour GPU anciens et d’entrée de gamme avec API locale compatible OpenAI ; la page du projet et le dépôt décrivent différemment la licence commerciale',
    ja: '古い・低価格のGPU向けのオープンソース推論エンジン。ローカルのOpenAI互換APIを提供。商用ライセンスの説明はプロジェクトページとリポジトリで異なる',
    zh: '面向旧款和低价 GPU 的开源推理引擎，提供本地兼容 OpenAI 的 API；项目页面与仓库对商业许可证的表述不同',
    es: 'Motor de inferencia de código abierto para GPU antiguas y económicas con API local compatible con OpenAI; la página del proyecto y el repositorio describen distinto la licencia comercial',
    pt: 'Motor de inferência de código aberto para GPUs antigas e econômicas com API local compatível com a OpenAI; a página do projeto e o repositório descrevem a licença comercial de formas diferentes',
    ar: 'محرك استدلال مفتوح المصدر لوحدات GPU القديمة ومنخفضة التكلفة مع واجهة API محلية متوافقة مع OpenAI؛ وتصف صفحة المشروع والمستودع الترخيص التجاري بصيغتين مختلفتين',
    ko: '구형·저가 GPU를 위한 오픈소스 추론 엔진으로 로컬 OpenAI 호환 API를 제공하며, 상업용 라이선스 설명은 프로젝트 페이지와 저장소가 서로 다릅니다',
  },
  reviewSlug: 'kindi-review',
  // Comparison attributes (inference-engines segment), each from the README or project page on 2026-12-25. Left unset on purpose (qualified claims):
  // appleSilicon (CPU engine only, no Apple GPU engine), amdGpu (three named Radeon chips only), distributed (at most two GPUs per model).
  compare: { openaiApi: true, nvidiaGpu: true, cpuInference: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.2.2',
    versionSourceUrl: 'https://github.com/ahtx/kindi/releases/tag/v1.2.2',
  },
  verdict: 'Best for people with an older or low-cost NVIDIA or AMD graphics card who are comfortable in a terminal and use it personally; limited by license wording that differs between the project page and the repository, a CPU-only Mac path and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // v1.2.2 release published 2026-12-25 (GitHub API), commit "Kindi 1.2.2" the same day
  lastUpstreamUpdateSource: 'https://github.com/ahtx/kindi/releases/tag/v1.2.2',
}
