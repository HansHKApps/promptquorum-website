// Local AI App Directory — Project Maya (layer: local inference engine)
// Added 2026-12-25 (app intake batch 19). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: github.com/mw00/project-maya (README, SECURITY.md, licence files, releases), mayaengine.dev. Not installed or tested.
// Latest release v1.2.41 (2026-12-25) -> NOT stale (3-month rule).
// 2027-01-01: re-read for v2.0.0 (published 2026-12-31, repo now mw00/MayaEngine): installers, no macOS build, Apache-2.0 engine + MIT app.
// 2027-01-01: v2.0.1 (published 2027-01-01) release notes read.
// HQ: the website has no privacy or imprint page (those URLs return the home page) -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'project-maya',
  name: 'Project Maya',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'local',
  platforms: ['linux', 'win'],
  worksWith: ['OpenAI-compatible APIs', 'Anthropic API', 'MCP'],
  engine: 'builtin',
  license: 'Apache-2.0 (engine) / MIT (app)',
  price: 'free',
  hardware: { ramGb: 32, vramGb: 8, cpuOnly: null, variesByModel: true },
  stars: 4627,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat', 'build'],
  url: 'mayaengine.dev',
  storeLinks: {
    web: 'https://mayaengine.dev',
    github: 'https://github.com/mw00/MayaEngine',
  },
  installEffort: 'installer',
  installEvidence: 'Release v2.0.1 carries maya-engine-2.0.1-linux-x86_64.sh and MayaEngine-Setup-2.0.1-win-x64.exe; checked 2027-01-01',
  tagline: {
    en: 'Local inference engine that says it runs very large open models by streaming weights between VRAM, system RAM and disk',
    de: 'Lokale Inferenz-Engine, die laut Projekt sehr große offene Modelle ausführt, indem sie Gewichte zwischen VRAM, Arbeitsspeicher und SSD verteilt',
    fr: 'Moteur d’inférence local qui dit exécuter de très grands modèles ouverts en répartissant les poids entre VRAM, mémoire vive et disque',
    ja: 'VRAM・メインメモリ・ディスク間で重みを流し、非常に大きなオープンモデルを動かすとするローカル推論エンジン',
    zh: '本地推理引擎，项目称可在显存、内存和磁盘之间流式调度权重，运行超大型开放模型',
    es: 'Motor de inferencia local que dice ejecutar modelos abiertos muy grandes repartiendo los pesos entre VRAM, RAM y disco',
    pt: 'Motor de inferência local que diz executar modelos abertos muito grandes distribuindo os pesos entre VRAM, RAM e disco',
    ar: 'محرّك استدلال محلي يقول المشروع إنه يشغّل نماذج مفتوحة ضخمة بتوزيع الأوزان بين VRAM وذاكرة النظام والقرص',
    ko: 'VRAM, 시스템 RAM, 디스크 사이에서 가중치를 스트리밍해 초대형 공개 모델을 실행한다는 로컬 추론 엔진',
  },
  reviewSlug: 'project-maya-review',
  pqReview: { date: '2027-01-01', version: '2.0.1', versionSourceUrl: 'https://github.com/mw00/MayaEngine/releases/tag/v2.0.1' },
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: false, amdGpu: true, cpuInference: true, distributed: true },
  verdict: 'Best for people with plenty of memory and fast NVMe storage who want to run very large open models on their own PC, with installers for Linux and Windows.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/mw00/MayaEngine/releases/tag/v2.0.1',
}
