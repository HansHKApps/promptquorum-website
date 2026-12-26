// Local AI App Directory — MinusPod (layer: self-hosted podcast and YouTube ad remover; local transcription, LLM local or hosted)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from minuspod.app (home, docs: installation, llm-providers, security-and-storage, limitations) and the GitHub
// repository ttlequals0/MinusPod (README, release v2.105.8 with MinusPod-2.105.8-arm64.dmg, open issues 1273/1274, MIT). No hands-on test.
// HQ: no privacy policy or imprint on the site (/privacy and /docs/privacy return 404) and no company named -> no flag.
// Last upstream update: 2026-12-23 (release v2.105.8) -> NOT stale.
// No compare block: music-audio is not part of any segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'minuspod',
  name: 'MinusPod',
  categories: ['music-audio'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // transcription runs locally (faster-whisper, Parakeet, MLX Whisper); the LLM can be a local Ollama model or a hosted API that receives transcript text
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Mac app (Apple silicon, macOS 14+); Docker on Linux, Windows (Docker Desktop) and macOS
  worksWith: ['Ollama', 'OpenRouter', 'Anthropic API', 'Pocket Casts', 'AntennaPod'],
  engine: 'both', // bundles the transcription runtime; the ad-detecting LLM is external (Ollama, hosted API or none)
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // docs: Docker host with 2 CPU cores and 8 GB RAM minimum; GPU optional, CPU image needs none
  stars: 650,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'serve'],
  url: 'minuspod.app',
  storeLinks: {
    web: 'https://minuspod.app',
    github: 'https://github.com/ttlequals0/MinusPod',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: GitHub release v2.105.8 ships MinusPod-2.105.8-arm64.dmg; the README Mac app steps need no Docker or terminal; Windows and Linux use Docker Compose',
  tagline: {
    en: 'Free self-hosted server that cuts ads from podcast and YouTube feeds; its ad detection needs an LLM, local or hosted',
    de: 'Kostenloser selbst gehosteter Server, der Werbung aus Podcast- und YouTube-Feeds schneidet; die Erkennung braucht ein LLM, lokal oder gehostet',
    fr: 'Serveur auto-hébergé gratuit qui coupe les pubs des flux de podcasts et YouTube ; la détection exige un LLM, local ou hébergé',
    ja: 'ポッドキャストとYouTubeのフィードから広告を切り取る無料のセルフホスト型サーバー。検出にはローカルまたはクラウドのLLMが必要',
    zh: '免费的自托管服务器，可剪掉播客和 YouTube 订阅源中的广告；广告检测需要本地或云端 LLM',
    es: 'Servidor autoalojado gratuito que corta anuncios de feeds de podcasts y YouTube; su detección necesita un LLM, local o alojado',
    pt: 'Servidor auto-hospedado gratuito que corta anúncios de feeds de podcasts e do YouTube; a detecção precisa de um LLM, local ou hospedado',
    ar: 'خادم مجاني ذاتي الاستضافة يقطع الإعلانات من خلاصات البودكاست وYouTube؛ ويحتاج اكتشافها إلى LLM محلي أو مستضاف',
    ko: '팟캐스트와 YouTube 피드에서 광고를 잘라 내는 무료 셀프 호스팅 서버. 광고 탐지에는 로컬 또는 클라우드 LLM이 필요',
  },
  reviewSlug: 'minuspod-review',
  pqReview: { date: '2026-12-25', version: '2.105.8', versionSourceUrl: 'https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8' },
  verdict: 'For people who want podcast ads cut before playback and will run the Mac app or Docker and connect an LLM; without an LLM a fresh install usually finds no ads, and a hosted LLM receives transcript text.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/ttlequals0/MinusPod/releases/tag/v2.105.8',
}
