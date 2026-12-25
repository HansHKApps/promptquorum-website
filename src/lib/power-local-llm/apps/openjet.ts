// Local AI App Directory — OpenJet (L-Forster/open-jet), terminal coding agent + local model server. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: openjet.dev (home incl. benchmark footnotes, FAQ; robots.txt read first, no AI-agent bar),
// github.com/L-Forster/open-jet (About homepage field openjet.dev, README, docs/getting-started.md, Releases, Issues), pypi.org/project/open-jet.
// Last upstream update: release v0.5.6 on 2026-11-25 (GitHub Releases and PyPI), commits on master the same day -> NOT stale.
// Price: free; rented GPUs and cloud models used through Slipstream are billed by their providers.
// HQ: openjet.dev has no privacy policy or imprint (openjet.dev/privacy is a 404), the site names no company -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openjet',
  name: 'OpenJet',
  categories: ['terminal-coding-agents', 'code-assistants-ide-plugins'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // local by default; the optional Slipstream mode routes content to a cloud model
  platforms: ['linux', 'win', 'mac'], // custom engine: Linux + NVIDIA 24 GB; README routes Apple silicon, Windows and CPU-only to llama.cpp
  worksWith: ['llama.cpp', 'Ollama', 'LM Studio', 'Claude Code', 'Codex', 'OpenCode', 'OpenClaw'],
  engine: 'both', // ships its own CUDA engine and also runs llama.cpp or an external OpenAI-compatible server
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // custom engine needs 24 GB NVIDIA on Linux; other hardware gets the best model that fits via llama.cpp
  stars: 153, // github.com/L-Forster/open-jet, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent', 'serve'],
  url: 'www.openjet.dev',
  storeLinks: { web: 'https://www.openjet.dev/', github: 'https://github.com/L-Forster/open-jet' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: openjet.dev shows `pipx install open-jet`, then `openjet setup` and `openjet`; PyPI lists open-jet 0.5.6 (2026-11-25); no desktop installer is listed on the site.',
  lastUpstreamUpdate: '2026-11-25',
  lastUpstreamUpdateSource: 'https://github.com/L-Forster/open-jet/releases/tag/v0.5.6',
  pqReview: { date: '2026-12-25', version: '0.5.6', versionSourceUrl: 'https://github.com/L-Forster/open-jet/releases/tag/v0.5.6' },
  // Comparison attributes read from openjet.dev and the docs on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, agentMode: true },
  tagline: {
    en: 'Terminal coding agent that sets up a local model and serves it to Claude Code and Codex; custom engine needs a 24 GB NVIDIA card on Linux',
    de: 'Coding-Agent im Terminal, der ein lokales Modell einrichtet und es Claude Code und Codex bereitstellt; die eigene Engine braucht eine 24-GB-NVIDIA-Karte unter Linux',
    fr: 'Agent de code en terminal qui installe un modèle local et le sert à Claude Code et Codex ; le moteur maison exige une carte NVIDIA de 24 Go sous Linux',
    ja: 'ローカルモデルを用意してClaude CodeやCodexに提供するターミナル型コーディングエージェント。専用エンジンはLinuxと24GBのNVIDIAカードが必要',
    zh: '为终端配置本地模型并提供给 Claude Code 和 Codex 的编程智能体；专用引擎需要 Linux 和 24 GB NVIDIA 显卡',
    es: 'Agente de programación para terminal que configura un modelo local y lo sirve a Claude Code y Codex; su motor propio exige una NVIDIA de 24 GB en Linux',
    pt: 'Agente de programação para terminal que configura um modelo local e o serve ao Claude Code e ao Codex; o motor próprio exige uma NVIDIA de 24 GB no Linux',
    ar: 'وكيل برمجة للطرفية يجهّز نموذجًا محليًا ويقدّمه إلى Claude Code وCodex؛ ويتطلب محركه الخاص بطاقة NVIDIA بسعة 24 GB على Linux',
    ko: '로컬 모델을 설정해 Claude Code와 Codex에 제공하는 터미널 코딩 에이전트. 전용 엔진은 Linux의 24GB NVIDIA 카드가 필요',
  },
  verdict: 'Best for developers with a Linux machine and a 24 GB NVIDIA card who want a local coding model, an agent and a server for other coding tools in one package; limited by speed figures that are the maker\'s own single-GPU results, a fallback to llama.cpp on other hardware, an optional cloud mode and no privacy policy found.',
  lastVerifiedDate: '2026-12-25',
  reviewSlug: 'openjet-review',
}
