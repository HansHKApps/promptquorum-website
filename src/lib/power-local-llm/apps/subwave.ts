// Local AI App Directory — SUB/WAVE (layer: self-hosted personal internet radio station: one shared Icecast stream from your own music library, with an AI DJ whose language model and voice you choose, local or cloud)
// Added 2026-12-23 from the owner's request (wave-2 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: subwave-review.
// Facts read 2026-12-23 from getsubwave.com (home, /download, /privacy, /terms, /setup, /manual), github.com/perminder-klair/subwave (README, LICENSE line, releases; default branch develop),
// github.com/getsubwave/subwave-desktop and github.com/getsubwave/app (releases), the App Store listing id6778786696 and the GitHub API (MIT, 1,763 stars, not archived, latest release v1.39.0 on 2026-12-22, last push 2026-12-22).
// locality 'hybrid': the station (stream, library, queue, local speech engines Piper and Kokoro, analyzer) runs on your own host and the language model can be Ollama or any OpenAI-compatible server (README, site "Local by default"),
//   but Anthropic, OpenAI, Google, DeepSeek, OpenRouter and ElevenLabs/OpenAI speech are supported choices and the optional paid SUB/WAVE DJ Brain and SUB/WAVE Hosted run on the maker's servers (README). Stated plainly in the review.
// installEffort 'installer' on macOS: getsubwave.com/download says the desktop app "can install a whole station on this computer. On a Mac it brings everything it needs; on Linux it uses the computer's Docker";
//   desktop builds on Releases (v0.17.1: .dmg, Windows setup .exe, .deb, .rpm, .AppImage). Other hosts: CLI one-liner `curl -fsSL https://cli.getsubwave.com | sh` or docker compose (README). Only macOS counted for installOn.
// HQ: NO flag. The privacy policy (updated 2026-10-30) and terms (updated 2026-06-19) name no operating company, address or governing country ("us at getsubwave.com"); the README and App Store show an individual maker
//   (Perminder Singh Klair) without a country. Not clear -> hqCountry left unset, listed in the report.
// Last upstream update: 2026-12-22 (server release v1.39.0 and last commit; desktop v0.17.1 and iOS/Android app releases the same week) -> NOT stale (3-month rule, 1 day).
// Re-read 2027-01-01: server v1.41.0 and desktop app v0.20.0, both 2026-12-29 (GitHub releases, getsubwave.com/download) -> not stale; older dates above are history.
// mcpSupport true: README "MCP server. External agents (Claude Desktop, Cursor, etc.) can request songs and drive the DJ" (mcp-subwave).
// No compare block: category music-audio has no comparison segment.
// Review states the maker's music-licensing disclaimer (README, terms): the software grants no rights to the music broadcast.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'subwave',
  name: 'SUB/WAVE',
  categories: ['music-audio'],
  interfaces: ['web', 'desktop', 'mobile', 'cli'], // browser player and admin console, desktop player/Studio, iOS and Android players, `subwave` CLI
  locality: 'hybrid', // station and local speech engines on your host; LLM and speech can be local (Ollama, Piper, Kokoro) or cloud; optional hosted DJ Brain and Hosted station (README)
  platforms: ['linux', 'selfhosted', 'mac', 'win', 'ios', 'android', 'web'], // server: Docker on a Linux host (README); desktop player macOS/Windows/Linux; iOS and Android players; browser player
  worksWith: ['Navidrome', 'Jellyfin', 'Plex', 'Ollama', 'Icecast', 'Liquidsoap', 'Home Assistant', 'Last.fm', 'ListenBrainz', 'MCP'], // README
  engine: 'external', // the DJ's language model comes from a provider or server you choose; Piper and Kokoro speech engines run in-process
  license: 'MIT', // GitHub API + README
  price: 'freemium', // MIT server free; desktop Studio free for 7 days then a one-time licence; optional paid DJ Brain and Hosted (README, /download)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // no minimum stated; optional tts-heavy sidecar adds about 5-6 GB of PyTorch (README); LLM sizing depends on the model you pick
  stars: 1763, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['audio', 'agent', 'serve'],
  url: 'getsubwave.com',
  storeLinks: {
    web: 'https://www.getsubwave.com',
    github: 'https://github.com/perminder-klair/subwave',
    appStore: 'https://apps.apple.com/app/sub-wave/id6778786696',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.getsubwave.app',
  },
  mcpSupport: true,
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'getsubwave.com/download checked 2026-12-23: desktop app v0.17.1 (macOS .dmg, Windows .exe/.zip, Linux .deb/.rpm/.AppImage/.tar.gz); "The app can install a whole station on this computer. On a Mac it brings everything it needs; on Linux it uses the computer\'s Docker". README: `curl -fsSL https://cli.getsubwave.com | sh` plus `subwave setup`, or docker compose, for a single Linux host; iOS and Android listener apps in the stores.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, mobileApp: true },
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/perminder-klair/subwave/releases/tag/v1.41.0',
  pqReview: { date: '2027-01-01', version: '1.41.0', versionSourceUrl: 'https://github.com/perminder-klair/subwave/releases/tag/v1.41.0' },
  tagline: {
    en: 'MIT-licensed personal internet radio: one shared stream from your own music library, with an AI DJ that picks tracks and talks between them, using the language model and voice you choose',
    de: 'Persönliches Internetradio unter MIT-Lizenz: ein gemeinsamer Stream aus der eigenen Musikbibliothek, mit einem KI-DJ, der Titel auswählt und dazwischen spricht, mit frei wählbarem Sprachmodell und Stimme',
    fr: 'Radio internet personnelle sous licence MIT : un flux partagé tiré de votre propre bibliothèque musicale, avec un DJ IA qui choisit les titres et parle entre eux, avec le modèle de langage et la voix de votre choix',
    ja: '自分の音楽ライブラリから1本の共有ストリームを流す、MITライセンスの個人用インターネットラジオ。曲を選んで合間に話すAI DJは、言語モデルと音声を自分で選べます',
    zh: 'MIT 许可的个人网络电台：从自己的音乐库推送一条共享流，AI DJ 负责选曲并在曲间说话，语言模型和声音可自选',
    es: 'Radio por internet personal con licencia MIT: una emisión compartida desde tu propia biblioteca musical, con un DJ de IA que elige canciones y habla entre ellas, con el modelo de lenguaje y la voz que elijas',
    pt: 'Rádio pessoal na internet com licença MIT: uma transmissão compartilhada da sua própria biblioteca de músicas, com um DJ de IA que escolhe faixas e fala entre elas, com o modelo de linguagem e a voz que você escolher',
    ar: 'راديو إنترنت شخصي بترخيص MIT: بث مشترك من مكتبتك الموسيقية، مع DJ بالذكاء الاصطناعي يختار المقاطع ويتحدث بينها، بنموذج اللغة والصوت اللذين تختارهما',
    ko: '내 음악 라이브러리에서 하나의 공유 스트림을 내보내는 MIT 라이선스 개인 인터넷 라디오. 곡을 고르고 곡 사이에 말하는 AI DJ는 언어 모델과 음성을 직접 고를 수 있음',
  },
  reviewSlug: 'subwave-review',
  lastVerifiedDate: '2027-01-01',
}
