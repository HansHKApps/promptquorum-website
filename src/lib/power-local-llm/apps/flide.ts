// Local AI App Directory — Flide (layer: inference engine for decision models)
// Added 2026-12-25 in the app-intake batch (b20). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts read 2026-12-25 from: flide.org, docs.flide.org (quick start, install page), github.com/OmniJev/Flide (README, LICENSE Apache-2.0,
// release v0.2.6 published 2026-12-23, open issues), pypi.org/project/flide (0.2.6 uploaded 2026-12-24). Free; no prices.
// Quick start: server listens on all interfaces at port 8000 (--host 127.0.0.1 keeps it local); no authentication documented on the pages read.
// No privacy policy or impressum found on the site, so no hqCountry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'flide',
  name: 'Flide',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  exposesApi: true, // serves the /v1/systemone API (docs.flide.org); an OpenAI-compatible endpoint was not found
  locality: 'local',
  platforms: ['linux', 'mac', 'win'], // Linux, AMD Instinct / Ascend on Linux, Apple silicon (MLX); 'win' = Windows through WSL2 with an NVIDIA GPU, per docs.flide.org/install
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0', // LICENSE file in the repository and README License section, read 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // no general VRAM figure on the install page; Mac path tested on an M3 MacBook Air with 16 GB
  stars: 635, // GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'flide.org',
  storeLinks: {
    web: 'https://flide.org',
    github: 'https://github.com/OmniJev/Flide',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README Quick start lists `uv pip install flide` and `docker pull omnijev/flide`; the GitHub release v0.2.6 ships one Python wheel and no installer; PyPI shows 0.2.6',
  tagline: {
    en: 'Inference engine for decision models that answers typed questions about a text from one read, on NVIDIA, AMD, Ascend and Apple silicon',
    de: 'Inferenz-Engine für Entscheidungsmodelle, die typisierte Fragen zu einem Text nach einmaligem Lesen beantwortet, auf NVIDIA, AMD, Ascend und Apple Silicon',
    fr: 'Moteur d’inférence pour modèles de décision qui répond à des questions typées sur un texte après une seule lecture, sur NVIDIA, AMD, Ascend et Apple Silicon',
    ja: 'テキストを一度読んで型付きの質問に答える決定モデル向け推論エンジン。NVIDIA、AMD、Ascend、Apple Siliconに対応',
    zh: '面向决策模型的推理引擎，读取文本一次即可回答类型化问题，支持 NVIDIA、AMD、Ascend 和 Apple Silicon',
    es: 'Motor de inferencia para modelos de decisión que responde preguntas tipificadas sobre un texto tras una sola lectura, en NVIDIA, AMD, Ascend y Apple Silicon',
    pt: 'Motor de inferência para modelos de decisão que responde a perguntas tipadas sobre um texto após uma única leitura, em NVIDIA, AMD, Ascend e Apple Silicon',
    ar: 'محرك استدلال لنماذج القرار يجيب عن أسئلة محددة النوع حول نص بعد قراءة واحدة، على NVIDIA وAMD وAscend وApple Silicon',
    ko: '텍스트를 한 번 읽고 유형별 질문에 답하는 의사결정 모델용 추론 엔진으로 NVIDIA, AMD, Ascend, Apple Silicon을 지원',
  },
  reviewSlug: 'flide-review',
  pqReview: { date: '2026-12-25', version: '0.2.6', versionSourceUrl: 'https://github.com/OmniJev/Flide/releases/tag/v0.2.6' },
  // Comparison attributes from the install page and README, 2026-12-25; a missing key = not stated there, never false.
  // openaiApi is not set: only /v1/systemone is documented. cpuInference is not set: not stated.
  compare: { nvidiaGpu: true, appleSilicon: true, amdGpu: true, distributed: true }, // distributed: README news says tensor parallel needs less memory per GPU
  verdict: 'Best for developers with a supported GPU who want to serve decision models and run the server behind a local host setting or firewall; limited by a default that listens on all network interfaces with no documented authentication, a project that is two months old, a reported Tesla T4 startup failure in 0.2.4 and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub release v0.2.6 published 2026-12-23T22:01Z, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/OmniJev/Flide/releases/tag/v0.2.6',
}
