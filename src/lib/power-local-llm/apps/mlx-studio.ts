// Local AI App Directory — MLX Studio (vMLX engine) by Eric Jinho Jang (layer: Mac desktop app with its own MLX inference engine and local API server)
// Added 2026-12-25 (intake round 23). Independent PromptQuorum entry; one entry for the desktop app MLX Studio and its open-source engine vMLX. No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: mlx.studio (home, /download/; robots.txt allows all agents; /privacy, /imprint, /about return 404), vmlx.net,
// the jjang-ai/vmlx GitHub repository (README, LICENSE Apache-2.0, SECURITY.md, docs/reference/configuration.md, docs/guides/server.md) and release v1.6.104 (published 2026-12-25, DMG and wheel assets).
// Maker benchmark claims (speed-ups against LM Studio, tokens per second on named Macs) are not repeated in the review; "signed and notarized" is attributed to the maker's download page.
// HQ: the site names Eric Jinho Jang (author) and the download page names ShieldStack LLC (Developer ID signer); no address or country in any primary source, no privacy or imprint page -> no flag.
// Last upstream update: v1.6.106 release 2026-12-26 (read 2027-01-01) -> NOT stale (3-month rule).
// compare: inference-engines segment (openaiApi, appleSilicon, distributed), values from the vMLX README and the download page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mlx-studio',
  name: 'MLX Studio',
  categories: ['general-chat-clients', 'inference-engines'],
  interfaces: ['desktop', 'cli'], // DMG desktop app plus the standalone `vmlx serve` command
  exposesApi: true, // OpenAI Chat, OpenAI Responses, Anthropic Messages and Ollama endpoints on one port
  locality: 'local', // inference runs on the Mac; remote OpenAI-compatible or Anthropic endpoints are optional
  platforms: ['mac'], // Apple Silicon only, Intel unsupported (download page)
  worksWith: ['Claude Code', 'Codex', 'Cursor'], // website: one-click setup for these tools
  engine: 'builtin', // bundles its own MLX-based vMLX engine
  license: 'Apache-2.0 with usage restriction (two named companies)', // LICENSE Apache-2.0; README and NOTICE bar two named companies (read 2027-01-01)
  price: 'free', // site: free, no subscription, no account, no paid tier
  hardware: { ramGb: 8, vramGb: null, cpuOnly: false, variesByModel: true }, // download page: 8 GB unified memory minimum, 16 GB recommended
  stars: 944, // GitHub API 2026-12-25 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'serve', 'code', 'image'],
  mcpSupport: true, // website: native MCP coding tools
  url: 'mlx.studio',
  storeLinks: {
    web: 'https://mlx.studio/',
    github: 'https://github.com/jjang-ai/vmlx',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: mlx.studio/download offers a Tahoe and a Sequoia DMG with SHA-256 values and says first launch sets up the engine; GitHub Releases v1.6.104 ships both DMGs plus a wheel; the engine also installs with `pip install vmlx`',
  tagline: {
    en: 'Free Mac app for local AI on Apple Silicon with the open-source vMLX engine, 20 built-in tools, image and video generation and a local API server',
    de: 'Kostenlose Mac-App für lokale KI auf Apple Silicon mit der quelloffenen Engine vMLX, 20 integrierten Werkzeugen, Bild- und Videogenerierung und lokalem API-Server',
    fr: 'App Mac gratuite d’IA locale sur Apple Silicon avec le moteur open source vMLX, 20 outils intégrés, génération d’images et de vidéos et serveur d’API local',
    ja: 'オープンソースのvMLXエンジンでApple Silicon上のローカルAIを動かす無料のMacアプリ。内蔵ツール20個、画像・動画生成、ローカルAPIサーバーを備える',
    zh: '免费的 Mac 应用，用开源 vMLX 引擎在 Apple Silicon 上运行本地 AI，内置 20 个工具、图像与视频生成和本地 API 服务器',
    es: 'App gratuita para Mac de IA local en Apple Silicon con el motor de código abierto vMLX, 20 herramientas integradas, generación de imágenes y vídeo y servidor de API local',
    pt: 'App gratuito para Mac de IA local no Apple Silicon com o motor de código aberto vMLX, 20 ferramentas integradas, geração de imagens e vídeo e servidor de API local',
    ar: 'تطبيق Mac مجاني للذكاء الاصطناعي المحلي على Apple Silicon بمحرك vMLX مفتوح المصدر و20 أداة مدمجة وتوليد الصور والفيديو وخادم API محلي',
    ko: '오픈소스 vMLX 엔진으로 Apple Silicon에서 로컬 AI를 실행하는 무료 Mac 앱으로, 내장 도구 20개, 이미지·영상 생성, 로컬 API 서버를 제공',
  },
  reviewSlug: 'mlx-studio-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.6.106',
    versionSourceUrl: 'https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106',
  },
  compare: { openaiApi: true, appleSilicon: true, distributed: true },
  verdict: 'Best for Apple Silicon Mac owners who want one free app for local chat, image generation and a local OpenAI-compatible API; limited by a standalone server that the documentation says listens on all network interfaces with no key by default, no privacy policy or stated country, and maker speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-26', // v1.6.106 release published 2026-12-26, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/jjang-ai/vmlx/releases/tag/v1.6.106',
}
