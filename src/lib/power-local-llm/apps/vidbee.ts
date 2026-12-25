// Local AI App Directory — VidBee (layer: media downloader with local speech-to-text and AI prompts)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against vidbee.org (download, docs/transcribe, docs/ai-prompts, pricing, privacy 2026-09-05, terms, about),
// the nexmoe/VidBee repository (MIT; homepage field = vidbee.org; README links the site), release v2.6.1 and source at that tag.
// Price: desktop free; optional VidBee Cloud from $5/month (vendor-billed USD). No HQ flag: privacy policy/terms name no country.
// Last upstream update: commit on main 2026-12-14 (release v2.6.1: 2026-12-13; a v2.7.0 tag has no published release) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vidbee',
  name: 'VidBee',
  categories: ['speech-to-text', 'subtitles-dubbing', 'summarizers'],
  interfaces: ['desktop'],
  locality: 'hybrid', // ASR local; AI prompts go to the chosen provider (local or cloud); optional VidBee Cloud
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'both', // bundled local ASR models; AI prompts via Ollama/LM Studio or cloud APIs
  license: 'MIT',
  price: 'freemium', // desktop free; VidBee Cloud paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 11364,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vidbee.org',
  storeLinks: {
    web: 'https://vidbee.org',
    github: 'https://github.com/nexmoe/VidBee',
  },
  installEffort: 'installer',
  installEvidence: 'vidbee.org/download and release v2.6.1 assets: Windows setup/portable .exe and Microsoft Store, macOS dmg (arm64/x64), Linux AppImage/deb; checked 2026-12-25 (files not downloaded)',
  tagline: {
    en: 'Free desktop downloader with local speech-to-text, speaker labels and AI prompts via Ollama, LM Studio or cloud providers',
    de: 'Kostenloser Desktop-Downloader mit lokaler Spracherkennung, Sprechermarkierung und KI-Prompts über Ollama, LM Studio oder Cloud-Anbieter',
    fr: 'Téléchargeur de bureau gratuit avec transcription locale, locuteurs identifiés et requêtes IA via Ollama, LM Studio ou le cloud',
    es: 'Descargador de escritorio gratis con voz a texto local, separación de hablantes y consultas de IA con Ollama, LM Studio o la nube',
    pt: 'Baixador de desktop gratuito com fala para texto local, falantes identificados e pedidos de IA via Ollama, LM Studio ou nuvem',
    ja: 'ローカル文字起こし、話者の区別、OllamaやLM Studio（またはクラウド）でのAI処理を備えた無料ダウンローダー',
    zh: '免费桌面下载工具，带本地语音转写、说话人区分，以及经 Ollama、LM Studio 或云服务的 AI 提示',
    ar: 'منزّل مجاني لسطح المكتب بتفريغ صوتي محلي وتمييز للمتحدثين وطلبات ذكاء عبر Ollama أو LM Studio أو السحابة',
    ko: '로컬 음성 인식, 화자 구분, Ollama·LM Studio 또는 클라우드 AI 프롬프트를 갖춘 무료 데스크톱 다운로더',
  },
  reviewSlug: 'vidbee-review',
  pqReview: { date: '2026-12-25', version: '2.6.1', versionSourceUrl: 'https://github.com/nexmoe/VidBee/releases/tag/v2.6.1' },
  // Speech-to-text segment from vidbee.org/docs/transcribe, read 2026-12-25 (missing key = not stated, never false).
  compare: { languages: 100, speakerLabels: true },
  verdict: 'Best for people who want to download media and transcribe it locally with speaker labels; check the analytics setting and choose a local AI provider for sensitive text.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/nexmoe/VidBee/commits/main',
}
