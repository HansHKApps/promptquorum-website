// Local AI App Directory — SiliconScope (layer: Apple Silicon system monitor with local LLM readouts)
// Added 2027-01-01 (intake from the owner's candidate list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-01 from siliconscope.calidalab.ai, the kennss/SiliconScope repository (README, docs/fleet.md, CHANGELOG,
// Benchmark.swift) and the GitHub release v5.0.0.
// No HQ flag: the product page has a privacy section that names no country; no imprint found. No AI model inside.
// platforms 'mac' only: the Linux and Windows parts are reporting agents and the Android app is a viewer (first test version).
// No compare block: the 'gpu-monitoring' category has no compare segment.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'siliconscope',
  name: 'SiliconScope',
  categories: ['gpu-monitoring'],
  interfaces: ['desktop'],
  locality: 'local', // connects to check for updates and to the machines you add
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp'],
  engine: 'external', // no AI model included
  license: 'MIT', // code; the name and icon are excluded
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // requires macOS 14+ on Apple Silicon
  stars: 1074, // GitHub API 2027-01-01
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['build'],
  url: 'siliconscope.calidalab.ai',
  storeLinks: {
    web: 'https://siliconscope.calidalab.ai',
    github: 'https://github.com/kennss/SiliconScope',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v5.0.0 on 2027-01-01 ships SiliconScope.dmg (README: signed and notarized by Apple); `brew install --cask siliconscope` also documented.',
  tagline: {
    en: 'Free Apple Silicon monitor that shows whether memory bandwidth, compute, heat or memory pressure limits your local model',
    de: 'Kostenloser Monitor für Apple Silicon: zeigt, ob Speicherbandbreite, Rechenleistung, Hitze oder Speicherdruck Ihr lokales Modell bremst',
    fr: 'Moniteur Apple Silicon gratuit qui montre si la bande passante mémoire, le calcul, la chaleur ou la mémoire freinent votre modèle local',
    ja: 'メモリ帯域・演算・熱・メモリ圧迫のどれがローカルモデルを抑えているかを示す、無料のApple Silicon用モニター',
    zh: '免费的 Apple Silicon 监控工具，显示限制本地模型的是内存带宽、算力、发热还是内存压力',
    es: 'Monitor gratuito para Apple Silicon que muestra si el ancho de banda de memoria, el cálculo, el calor o la memoria frenan tu modelo local',
    pt: 'Monitor gratuito para Apple Silicon que mostra se a banda de memória, o processamento, o calor ou a memória limitam seu modelo local',
    ar: 'أداة مراقبة مجانية لـ Apple Silicon تُظهر ما يحدّ من نموذجك المحلي: عرض نطاق الذاكرة أم الحوسبة أم الحرارة أم ضغط الذاكرة',
    ko: '메모리 대역폭, 연산, 발열, 메모리 압박 중 무엇이 로컬 모델을 제한하는지 보여 주는 무료 Apple Silicon 모니터',
  },
  reviewSlug: 'siliconscope-review',
  pqReview: { date: '2027-01-01', version: '5.0.0', versionSourceUrl: 'https://github.com/kennss/SiliconScope/releases/tag/v5.0.0' },
  verdict: 'Fits Apple Silicon users who run local models and want to see what limits speed and how much still fits; the full dashboard needs a Mac, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-applicable', externalServers: ['Ollama', 'LM Studio', 'llama.cpp'], sourceUrl: 'https://github.com/kennss/SiliconScope', readDate: '2027-01-01' },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01', // release v5.0.0, published 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/kennss/SiliconScope/releases/tag/v5.0.0',
}
