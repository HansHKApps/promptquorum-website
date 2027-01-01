// Local AI App Directory — Apache Maka (Incubating) (layer: autonomous agent workspace)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: maka.apache.org/en and /en/downloads/, github.com/apache/maka (README, SECURITY.md,
// platform/sandbox, source at tag v0.3.0-incubating = commit 05a8f90f, issue #8316), the v0.3.0-incubating release assets
// (published 2026-12-13; DMG + setup.exe checksums matched SHA256SUMS.txt) and privacy.apache.org.
// Signature check on the 0.3.0 convenience builds: macOS app is ad-hoc signed (no Developer ID), no stapled ticket, Gatekeeper
// (spctl) rejects it; the Windows setup.exe has an empty Authenticode certificate table. Files were inspected, the app was never run.
// 0.4.0 (published 2026-12-31) includes the Baka assistant and the channel plugins (Feishu, DingTalk, WeChat, Slack, Discord, Telegram).
// Signature check repeated on the 0.4.0 builds 2027-01-01: same result. The downloads page still listed 0.3.0 as the official release. iOS exists only as an unofficial nightly .ipa, so 'ios' is not listed as a platform.
// Last upstream update: 2027-01-01 = latest commit on main (desktop builds 0.4.0: 2026-12-31) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'apache-maka',
  name: 'Apache Maka',
  categories: ['autonomous-agents', 'computer-browser-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // runtime and state on the machine; inference goes to the provider the user picks (cloud) or a local server (Ollama, LM Studio, LocalAI)
  platforms: ['mac', 'win', 'linux'], // 0.4.0 assets: macOS arm64, Windows x64, Linux x64/arm64
  worksWith: ['Ollama', 'LM Studio', 'LocalAI', 'OpenAI', 'Anthropic', 'Google', 'OpenRouter', 'Claude Code', 'Codex'],
  mcpSupport: true,
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no floor published; depends on the model or provider
  stars: 6131, // github.com/apache/maka via the GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'chat'],
  url: 'maka.apache.org',
  storeLinks: {
    web: 'https://maka.apache.org/en/',
    github: 'https://github.com/apache/maka',
  },
  installEffort: 'installer',
  installEvidence: 'v0.4.0-incubating release assets: Maka-0.4.0-macos-arm64.dmg, Maka-0.4.0-windows-x64-setup.exe, Linux x64/arm64 .tar.gz with install.sh (convenience builds, not official ASF releases; macOS and Windows files carry no developer signature); checked 2027-01-01',
  hqCountry: 'US',
  hqCountrySource: 'https://privacy.apache.org/policies/privacy-policy-public.html', // controller: The Apache Software Foundation, Wilmington, DE, U.S.A.
  tagline: {
    en: 'Apache incubator agent workspace for desktop and terminal that runs on your machine and works with local or cloud models',
    de: 'Agenten-Arbeitsplatz aus dem Apache Incubator für Desktop und Terminal, der auf Ihrem Rechner läuft und lokale oder Cloud-Modelle nutzt',
    fr: "Espace de travail d'agents de l'Apache Incubator, bureau et terminal, qui tourne sur votre machine avec des modèles locaux ou cloud",
    es: 'Espacio de trabajo de agentes del Apache Incubator para escritorio y terminal que corre en tu equipo con modelos locales o en la nube',
    pt: 'Espaço de trabalho de agentes do Apache Incubator para desktop e terminal que roda na sua máquina com modelos locais ou na nuvem',
    ja: 'Apache Incubatorのエージェント作業環境。デスクトップとターミナルに対応し、手元のPCでローカルまたはクラウドのモデルを利用',
    zh: 'Apache 孵化器项目的智能体工作区，支持桌面与终端，在本机运行，可接本地或云端模型',
    ar: 'مساحة عمل للوكلاء ضمن حاضنة Apache لسطح المكتب والطرفية، تعمل على جهازك مع نماذج محلية أو سحابية',
    ko: 'Apache 인큐베이터의 에이전트 작업 공간. 데스크톱과 터미널을 지원하며 내 PC에서 로컬 또는 클라우드 모델과 함께 작동',
  },
  reviewSlug: 'apache-maka-review',
  pqReview: { date: '2027-01-01', version: '0.4.0', versionSourceUrl: 'https://github.com/apache/maka/releases/tag/v0.4.0-incubating' },
  // Comparison attributes from the README, platform/sandbox and the 0.3.0 source tree, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true },
  verdict: 'Best for developers who want an open-source agent workspace with OS sandboxing that can use Ollama or LM Studio; limited by incubator status, desktop builds without a developer signature.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01', // latest commit on main (GitHub, read 2027-01-01); latest release v0.4.0-incubating 2026-12-31
  lastUpstreamUpdateSource: 'https://github.com/apache/maka/commits/main',
}
