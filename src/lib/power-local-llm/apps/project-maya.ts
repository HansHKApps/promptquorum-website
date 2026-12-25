// Local AI App Directory — Project Maya (layer: local inference engine)
// Added 2026-12-25 (app intake batch 19). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: github.com/mw00/project-maya (README, SECURITY.md, licence files, releases), mayaengine.dev. Not installed or tested.
// Latest release v1.2.41 (2026-12-25) -> NOT stale (3-month rule).
// HQ: the website has no privacy or imprint page (those URLs return the home page) -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'project-maya',
  name: 'Project Maya',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'local',
  platforms: ['linux', 'win', 'mac'],
  worksWith: ['OpenAI-compatible APIs', 'Anthropic API', 'MCP'],
  engine: 'builtin',
  license: 'MIT (two engines: Project Maya Attribution License 1.0)',
  price: 'free',
  hardware: { ramGb: 32, vramGb: 8, cpuOnly: null, variesByModel: true },
  stars: 4489,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat', 'build'],
  url: 'mayaengine.dev',
  storeLinks: {
    web: 'https://mayaengine.dev',
    github: 'https://github.com/mw00/project-maya',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README install is git clone followed by ./setup.sh (Linux/macOS) or START-MAYA.bat (Windows); the releases carry no installer asset; checked 2026-12-25',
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
  pqReview: { date: '2026-12-25', version: '1.2.41', versionSourceUrl: 'https://github.com/mw00/project-maya/releases' },
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true, distributed: true },
  verdict: 'Best for people comfortable in a terminal who want to try very large open models on a single machine with plenty of system RAM and fast storage; limited by slow generation on the largest models and by speed claims PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/mw00/project-maya/releases',
}
