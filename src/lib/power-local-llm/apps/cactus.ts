// Local AI App Directory — Cactus by Cactus Compute (layer: on-device inference library for small tool-calling, speech and vision models)
// Added 2026-12-25 from the owner's app list; independent PromptQuorum entry, no maker outreach, no founder badge.
// Facts verified 2026-12-25 against github.com/cactus-compute/cactus (README, llms.txt, LICENSE Apache-2.0), pypi.org/project/cactus-compute,
// huggingface.co/Cactus-Compute/cactus (platform table) and cactuscompute.com (home, device guide, Privacy Policy, Terms).
// Freshness: cactus-compute 4.4.1 on PyPI 2026-12-23; default-branch code commits the same day -> NOT stale.
// HQ: US — Privacy Policy and Terms (both 2026-09-21): "Cactus Compute, Inc., a Delaware corporation ... Dover, DE".
// Price: package free (Apache 2.0); hosted fine-tuning platform has paid monthly plans (Terms), amounts only on the billing page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cactus',
  name: 'Cactus',
  categories: ['inference-engines', 'sdks-libraries', 'fine-tuning-lora'],
  interfaces: ['library', 'cli'],
  locality: 'local', // README: inference runs locally; hosted fine-tuning and synthetic data generation are optional cloud paths
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Claude Code', 'Codex'], // README: Cactus skill plugin for both
  engine: 'library',
  license: 'Apache 2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 15635,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'audio', 'agent'],
  url: 'cactuscompute.com',
  storeLinks: {
    web: 'https://cactuscompute.com',
    github: 'https://github.com/cactus-compute/cactus',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README "Install": pip install -U cactus-compute (Python 3.9+); PyPI 4.4.1; native iOS/Android binaries are libraries for developers, not apps; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://cactuscompute.com/privacy',
  tagline: {
    en: 'Run tiny tool-calling, speech and vision models on your own device from Python',
    de: 'Winzige Modelle für Funktionsaufrufe, Sprache und Bilder per Python auf dem eigenen Gerät ausführen',
    fr: 'Exécutez en Python de très petits modèles d’outils, de voix et de vision sur votre appareil',
    ja: '関数呼び出し・音声・画像の超小型モデルをPythonから手元の端末で実行',
    zh: '用 Python 在自己的设备上运行超小型函数调用、语音和视觉模型',
    es: 'Ejecuta desde Python modelos diminutos de herramientas, voz y visión en tu dispositivo',
    pt: 'Rode em Python modelos minúsculos de ferramentas, voz e visão no seu aparelho',
    ar: 'شغّل عبر Python نماذج صغيرة جدًا للأدوات والكلام والرؤية على جهازك',
    ko: '도구 호출·음성·비전용 초소형 모델을 Python으로 내 기기에서 실행',
  },
  reviewSlug: 'cactus-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.4.1',
    versionSourceUrl: 'https://pypi.org/project/cactus-compute/',
  },
  // Verified 2026-12-25; OpenAI-compatible server exists only via the Mac-only MLX command, so it is not set here.
  compare: { appleSilicon: true, cpuInference: true },
  verdict: 'Best for developers who need a few reliable text or voice triggered actions on modest hardware; not a general chat runner, speech covers seven European languages and the image text reader reads Latin script only.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // cactus-compute 4.4.1 on PyPI
  lastUpstreamUpdateSource: 'https://pypi.org/project/cactus-compute/',
}
