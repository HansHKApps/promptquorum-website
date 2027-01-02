// Local AI App Directory — ZINC (zolotukhin/zinc), single-binary local LLM engine.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: README, release v0.7.0, docs (getting-started, hardware-requirements, api), src/server/http.zig at v0.7.0.
// HQ: maintainer's own GitHub profile (Stepan Zolotukhin) says Seattle, US.
// Last upstream update: release 0.7.0 (2026-12-27), commits 2026-12-28 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zinc',
  name: 'ZINC',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web'],
  locality: 'local',
  platforms: ['linux', 'mac'],
  worksWith: ['GGUF', 'OpenAI-compatible clients', 'ROCm', 'Vulkan', 'Metal'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: 16, cpuOnly: false, variesByModel: true },
  stars: 580,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['chat', 'build'],
  url: 'zolotukhin.ai/zinc',
  storeLinks: {
    web: 'https://zolotukhin.ai/zinc/',
    github: 'https://github.com/zolotukhin/zinc',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README: download install.sh from release v0.7.0, then ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh; release archives are Linux x86_64 only; checked 2027-01-02 (not run)',
  exposesApi: true,
  tagline: {
    en: 'One Zig binary with CLI, OpenAI-compatible API and browser chat for local models on AMD Radeon',
    de: 'Ein Zig-Programm mit CLI, OpenAI-kompatibler API und Browser-Chat für lokale Modelle auf AMD Radeon',
    fr: 'Un binaire Zig avec CLI, API compatible OpenAI et chat web pour modèles locaux sur AMD Radeon',
    es: 'Un binario Zig con CLI, API compatible con OpenAI y chat web para modelos locales en AMD Radeon',
    pt: 'Um binário Zig com CLI, API compatível com OpenAI e chat web para modelos locais em AMD Radeon',
    ja: 'CLI、OpenAI互換API、ブラウザチャットを1本にまとめたZig製エンジン。AMD Radeon向け',
    zh: '一个 Zig 程序集成命令行、OpenAI 兼容 API 和网页聊天，在 AMD Radeon 上运行本地模型',
    ar: 'ملف Zig واحد بأوامر وواجهة متوافقة مع OpenAI ومحادثة ويب لنماذج محلية على AMD Radeon',
    ko: 'CLI, OpenAI 호환 API, 브라우저 채팅을 담은 Zig 바이너리. AMD Radeon용 로컬 모델',
  },
  reviewSlug: 'zinc-review',
  pqReview: { date: '2027-01-02', version: '0.7.0', versionSourceUrl: 'https://github.com/zolotukhin/zinc/releases/tag/v0.7.0' },
  compare: { openaiApi: true, amdGpu: true, appleSilicon: true },
  verdict: 'Best for Linux users with a supported AMD Radeon card; the server listens on all network interfaces, so firewall its port.',
  smallestLlm: { basis: 'smallest-named', model: 'Qwen 3.5 9B', paramSize: '9B', downloadSize: '5.7 GB', memoryNeed: '7 GiB', sourceUrl: 'https://zolotukhin.ai/zinc/docs/hardware-requirements/', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://github.com/zolotukhin/zinc/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://github.com/zolotukhin',
}
