// Local AI App Directory — HyperWhisper (open-source dictation app for Mac, Windows and Linux with offline Whisper and Parakeet models and optional cloud routes; hybrid)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-26: hyperwhisper.com (home /en, /en/open-source, /en/download, /en/credits, /en/legal/privacy-policy (last updated 2026-11-24), /en/legal/terms-of-service (last updated 2026-10-06), /en/legal/refund-policy, docs system-requirements, models, data-privacy, going-open-source; robots.txt allows all), GitHub API ray-amjad/hyperwhisper-app (Apache-2.0).
// Local/cloud (maker statements, attributed in the review): local models keep audio on the device; own API keys send audio straight to the provider; HyperWhisper Cloud routes audio through the maker's edge servers to a speech provider; crash diagnostics go to Sentry by default.
// Prices: free and open source; optional HyperWhisper Cloud credits US$1 per 1,000, top-ups from $5, 6% non-refundable processing fee, credits expire after 12 months (terms of service, credits page, 2026-12-26).
// HQ: privacy policy, terms and refund policy name Ray Amjad LTD (Company Number 14506459), United Kingdom, as provider and data controller; no imprint page exists -> GB.
// Last upstream update: 2026-12-14 (macOS 2.53.0 GitHub release; Windows 1.16.0 2026-12-06; Linux 1.15.0 2026-10-22) -> NOT stale (3-month rule).
// Compare block left out: the speech-to-text segment of the voice-audio comparison does not list HyperWhisper by name.
// Open point: terms of service (2026-10-06) still grant a limited personal license and forbid reverse engineering while the site and repository state Apache-2.0.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hyperwhisper',
  name: 'HyperWhisper',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // offline Whisper/Parakeet (and optional Gemma 4 cleanup) per the maker; BYOK cloud providers and HyperWhisper Cloud credits are optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Gemma', 'Ollama', 'LM Studio', 'MCP'],
  engine: 'builtin', // ships local models downloaded inside the app (Whisper, Parakeet, Gemma 4 via a bundled llama.cpp server)
  license: 'Apache-2.0',
  price: 'free', // free and open source; optional paid Cloud credits (US$1 per 1,000, 6% fee) and own API keys
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // home page recommends 8 GB RAM; no minimum on the system requirements page
  stars: 72,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hyperwhisper.com',
  storeLinks: {
    web: 'https://www.hyperwhisper.com/en',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-26: hyperwhisper.com/en/download offers macOS 14.6+ (download or brew install --cask hyperwhisper) and Windows 10/11 installers; Linux .deb for Ubuntu 22.04+/Debian 12+ via its own install guide; first run downloads a local model',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.hyperwhisper.com/en/legal/privacy-policy',
  tagline: {
    en: 'Free open-source dictation app for Mac, Windows and Linux that transcribes offline with local Whisper and Parakeet models; optional cloud routes with your own keys or paid credits',
    de: 'Kostenlose Open-Source-Diktier-App für Mac, Windows und Linux, die offline mit lokalen Whisper- und Parakeet-Modellen transkribiert; optionale Cloud-Routen mit eigenen Schlüsseln oder bezahltem Guthaben',
    fr: 'Appli de dictée open source gratuite pour Mac, Windows et Linux qui transcrit hors ligne avec des modèles locaux Whisper et Parakeet ; voies cloud facultatives avec vos clés ou des crédits payants',
    es: 'App de dictado de código abierto y gratuita para Mac, Windows y Linux que transcribe sin conexión con modelos locales Whisper y Parakeet; rutas en la nube opcionales con tus claves o créditos de pago',
    pt: 'App de ditado de código aberto e gratuito para Mac, Windows e Linux que transcreve offline com modelos locais Whisper e Parakeet; rotas na nuvem opcionais com suas chaves ou créditos pagos',
    ja: 'Mac、Windows、Linux向けの無料オープンソース音声入力アプリ。ローカルのWhisperとParakeetモデルでオフライン文字起こし。自分のキーや有料クレジットによる任意のクラウド経路あり',
    zh: '适用于 Mac、Windows 和 Linux 的免费开源听写应用，用本地 Whisper 和 Parakeet 模型离线转写；可选用自己的密钥或付费积分走云端路线',
    ar: 'تطبيق إملاء مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux ينسخ دون اتصال بنماذج Whisper وParakeet المحلية؛ مع مسارات سحابية اختيارية بمفاتيحك أو بأرصدة مدفوعة',
    ko: 'Mac, Windows, Linux용 무료 오픈소스 받아쓰기 앱. 로컬 Whisper와 Parakeet 모델로 오프라인 전사하며 자신의 키나 유료 크레딧으로 쓰는 선택형 클라우드 경로 제공',
  },
  compare: { languages: 101, realtime: true, cpuUsable: true, apiServer: true, },
  reviewSlug: 'hyperwhisper-review',
  pqReview: { date: '2026-12-25', version: '2.53.0', versionSourceUrl: 'https://github.com/ray-amjad/hyperwhisper-app/releases' },
  verdict: 'Best for people who want free open-source offline dictation on Mac, Windows or Linux; optional cloud credits add a 6% fee and expire after 12 months, desktop crash reports are on by default, and the terms of service wording does not match the Apache-2.0 statement.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/ray-amjad/hyperwhisper-app/releases',
}
