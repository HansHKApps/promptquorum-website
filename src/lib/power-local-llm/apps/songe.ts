// Local AI App Directory — Songe by Sous Labs (layer: CLI proxy + training engine that fine-tunes a local model from agent conversations)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against souslabs.ai/songe (robots.txt allows all) and github.com/sous-labs/songe (README, docs/FAQ.md, docs/HARDWARE.md,
// ROADMAP.md, pyproject.toml, commits on main) and pypi.org/project/songe (0.1.0a17 uploaded 2026-12-01). GitHub has tags but no releases.
// HQ: no privacy-policy, terms, imprint or contact page on souslabs.ai (all 404; footer "Sous Labs, Inc." names no country) -> no flag (not clear).
// Last upstream update: commit on main 2026-12-25 ("Quick Dream: filter harness XML wrappers...") -> NOT stale (3-month rule).
// Compare block: none. The fine-tuning segment in compare-schema.ts does not list Songe by name.
// No iOS/Android build, so no platform-roundup entry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'songe',
  name: 'Songe',
  categories: ['fine-tuning-lora', 'agent-memory'],
  interfaces: ['cli', 'web'], // CLI plus a dashboard opened in the browser (songe open)
  locality: 'local', // proxy and training run on the user's machine; optional Frontier distillation (off by default) uses a cloud model
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['LM Studio', 'Ollama', 'llama.cpp', 'mlx-lm', 'vLLM', 'opencode', 'pi'],
  engine: 'external', // sits in front of the user's own model server
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // training needs Apple silicon, NVIDIA or AMD GPU; no GPU = proxy and record only
  stars: 1365,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'souslabs.ai/songe',
  storeLinks: {
    web: 'https://souslabs.ai/songe',
    github: 'https://github.com/sous-labs/songe',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: souslabs.ai/songe and the README give brew install sous-labs/tap/songe (macOS) or uv tool install songe / pipx install songe (Python 3.11 or later), then songe init; a model server and an agent must already be set up',
  tagline: {
    en: 'Free Apache-2.0 proxy that records agent conversations and fine-tunes a LoRA adapter for your local model while the agent is idle (alpha)',
    de: 'Kostenloser Apache-2.0-Proxy, der Agenten-Gespräche aufzeichnet und im Leerlauf einen LoRA-Adapter für Ihr lokales Modell feintunt (Alpha)',
    fr: "Proxy gratuit Apache-2.0 qui enregistre les conversations de l’agent et affine un adaptateur LoRA pour votre modèle local au repos (alpha)",
    ja: 'エージェントの会話を記録し、待機中にローカルモデル用のLoRAアダプターを微調整する、Apache-2.0の無料プロキシ（アルファ版）',
    zh: '免费的 Apache-2.0 代理，记录代理对话并在空闲时为本地模型微调 LoRA 适配器（Alpha 版）',
    es: 'Proxy gratuito Apache-2.0 que registra las conversaciones del agente y ajusta un adaptador LoRA para tu modelo local en reposo (alfa)',
    pt: 'Proxy gratuito Apache-2.0 que registra as conversas do agente e ajusta um adaptador LoRA para o seu modelo local em repouso (alfa)',
    ar: 'وسيط مجاني بترخيص Apache-2.0 يسجّل محادثات الوكيل ويضبط محوّل LoRA لنموذجك المحلي أثناء خمول الوكيل (ألفا)',
    ko: '에이전트 대화를 기록하고 유휴 시간에 로컬 모델용 LoRA 어댑터를 미세 조정하는 Apache-2.0 무료 프록시(알파)',
  },
  reviewSlug: 'songe-review',
  pqReview: { date: '2026-12-25', version: '0.1.0a17', versionSourceUrl: 'https://pypi.org/project/songe/0.1.0a17/' },
  verdict: 'Best for developers running opencode, pi or another OpenAI-compatible agent on a local model with an Apple silicon or NVIDIA machine who want to experiment with learning from their own corrections; limited by alpha status, hours-long Deep Dreams, a measured table where the check refused five of six full runs, and default recording of conversations.',
  compare: { loraQlora: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commit on main 2026-12-25T11:38Z; latest PyPI upload 2026-12-01
  lastUpstreamUpdateSource: 'https://github.com/sous-labs/songe/commits/main',
}
