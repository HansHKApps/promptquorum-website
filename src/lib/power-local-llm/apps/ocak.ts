// Local AI App Directory — Ocak (Rust LLM inference engine with own Vulkan kernels; Windows + Linux x86-64 only)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (nothing installed or run): ocak.mechres.dev (home incl. FAQ, robots.txt allows all agents),
// github.com/Mechres/ocak (README, docs/SERVER.md, LICENSE, releases). MIT.
// Note: site showed 0.17.0 while GitHub Releases lists v0.19.0 (2026-12-25). v0.19.0 notes: Windows, NVIDIA and Intel not tested by the maker.
// HQ: unset — no privacy, terms, about or imprint page on the site names a country.
// Last upstream update: GitHub release v0.19.0, 2026-12-25 -> not stale.
// No compare segment names Ocak, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ocak',
  name: 'Ocak',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: ['Claude Code', 'OpenCode', 'Open WebUI', 'Hugging Face'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 133, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'ocak.mechres.dev',
  storeLinks: {
    web: 'https://ocak.mechres.dev/',
    github: 'https://github.com/Mechres/ocak',
  },
  installEffort: 'one-command',
  installOn: ['win', 'linux'],
  installEvidence: 'Checked 2026-12-25: README one-line installers (`curl -fsSL …/install.sh | sh` on Linux, `irm …/install.ps1 | iex` on Windows) or x86_64 archives from GitHub Releases; needs a Vulkan 1.3 driver; no macOS or ARM64 build per the site FAQ; nothing downloaded or run',
  tagline: {
    en: 'Free Rust LLM engine and API server with its own Vulkan kernels for Windows and Linux x86-64, with OpenAI- and Anthropic-style endpoints and a built-in web page',
    de: 'Kostenlose Rust-LLM-Engine mit API-Server und eigenen Vulkan-Kernels für Windows und Linux auf x86-64, mit Endpunkten im OpenAI- und Anthropic-Stil und eingebauter Webseite',
    fr: 'Moteur LLM et serveur d’API gratuit en Rust avec noyaux Vulkan maison pour Windows et Linux x86-64, avec points d’accès de style OpenAI et Anthropic et page web intégrée',
    ja: '独自のVulkanカーネルを持つ無料のRust製LLMエンジン兼APIサーバー。x86-64のWindowsとLinux向けで、OpenAI風・Anthropic風のエンドポイントと内蔵Webページを備える',
    zh: '免费的 Rust LLM 引擎与 API 服务器，带自有 Vulkan 内核，面向 x86-64 的 Windows 和 Linux，提供 OpenAI 和 Anthropic 风格端点及内置网页',
    es: 'Motor LLM y servidor de API gratuito en Rust con núcleos Vulkan propios para Windows y Linux x86-64, con endpoints al estilo OpenAI y Anthropic y página web integrada',
    pt: 'Motor LLM e servidor de API gratuito em Rust com kernels Vulkan próprios para Windows e Linux x86-64, com endpoints no estilo OpenAI e Anthropic e página web integrada',
    ar: 'محرك LLM وخادم واجهات برمجية مجاني بلغة Rust بنوى Vulkan خاصة به لويندوز ولينكس على x86-64، مع نقاط وصول على نمط OpenAI وAnthropic وصفحة ويب مدمجة',
    ko: '자체 Vulkan 커널을 갖춘 무료 Rust LLM 엔진 겸 API 서버. x86-64 Windows와 Linux용이며 OpenAI·Anthropic 방식 엔드포인트와 내장 웹 페이지 제공',
  },
  compare: { openaiApi: true, nvidiaGpu: true, amdGpu: true, appleSilicon: false, cpuInference: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; false only where the sources say so; missing key = not stated
  reviewSlug: 'ocak-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.19.0',
    versionSourceUrl: 'https://github.com/Mechres/ocak/releases/tag/v0.19.0',
  },
  verdict: 'Best for Windows or Linux x86-64 users with a recent Vulkan 1.3 graphics card who want a Rust engine with its own GPU code; not for Mac or ARM, and the speed numbers are the maker’s own.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub release v0.19.0
  lastUpstreamUpdateSource: 'https://github.com/Mechres/ocak/releases',
}
