// Local AI App Directory — OpenCompass (layer: LLM benchmark framework)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: GitHub README, docs/en, source (code_execution.py, setup.py, CI), release 0.5.5, commits.
// HQ: not stated in a privacy policy or impressum we could read, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opencompass',
  name: 'OpenCompass',
  categories: ['evaluation-benchmarking'],
  interfaces: ['cli', 'library'],
  locality: 'local', // runs on your own machine; API models and API judges are optional
  platforms: ['linux', 'win'], // CI runs on Linux and has one Windows build job; no supported list is published
  worksWith: ['Hugging Face', 'vLLM', 'LMDeploy', 'OpenAI API'],
  engine: 'external', // loads models through Hugging Face, vLLM or LMDeploy, or calls an API
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 7720, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'opencompass.org.cn',
  storeLinks: {
    web: 'https://opencompass.org.cn',
    github: 'https://github.com/open-compass/opencompass',
  },
  installEffort: 'one-command',
  installEvidence: 'Installation guide and README: pip install -U opencompass (Python 3.9 or later); checked 2026-12-25',
  tagline: {
    en: 'Apache-2.0 benchmark framework for local and API models; some code tests execute the model’s own code',
    de: 'Benchmark-Framework unter Apache-2.0 für lokale und API-Modelle; manche Code-Tests führen Modellcode aus',
    fr: 'Framework de benchmarks Apache-2.0 pour modèles locaux et API ; certains tests exécutent le code du modèle',
    es: 'Framework de benchmarks Apache-2.0 para modelos locales y por API; algunas pruebas ejecutan su código',
    pt: 'Framework de benchmarks Apache-2.0 para modelos locais e via API; alguns testes executam o código deles',
    ja: 'ローカルとAPIのモデル向けApache-2.0評価基盤。一部のコード評価はモデルの出力を実行します',
    zh: '面向本地与 API 模型的 Apache-2.0 评测框架；部分代码评测会运行模型写的代码',
    ar: 'إطار اختبارات برخصة Apache-2.0 للنماذج المحلية وعبر API؛ بعض اختبارات البرمجة تنفّذ شيفرة النموذج',
    ko: '로컬·API 모델용 Apache-2.0 벤치마크 프레임워크. 일부 코드 평가는 모델의 코드를 실행합니다',
  },
  reviewSlug: 'opencompass-review',
  pqReview: { version: '0.5.5', date: '2026-12-25', versionSourceUrl: 'https://github.com/open-compass/opencompass/releases/tag/0.5.5' },
  // Comparison attributes from the README and docs, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, evaluations: true },
  verdict: 'Best for developers and researchers who want repeatable benchmarks across many models; run code benchmarks isolated, because the model’s code is executed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/open-compass/opencompass/commits/main',
}
