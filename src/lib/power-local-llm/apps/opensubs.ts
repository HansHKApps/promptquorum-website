// Local AI App Directory — OpenSubs (layer: free open-source subtitle generator that runs Whisper in the browser, as a desktop app, a browser extension and an iPhone/iPad app)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from opensubs.app (home, privacy, terms; robots.txt read first, no bar on Anthropic agents), github.com/open-subs/opensubs (README, docs/install.md, releases, issues, commits) and the App Store lookup for id6814209431.
// Local/cloud (maker statements, attributed in the review): speech recognition runs on the device (Whisper via transformers.js in the browser, built in on the desktop); only subtitle text leaves the device if a cloud translator is chosen, trimmed audio only if cloud transcription is chosen.
// Burning subtitles into a video in the web app takes a free sign-in and a connection (site FAQ). Credits "$5 for 1,000 credits" are vendor-billed USD for cloud translation.
// HQ: not clear. Privacy page and terms name no company, address or country; the App Store seller is an individual name. Flag left unset.
// Last upstream update: 2026-12-22 (last repository commit, read 2027-01-01); GitHub release v1.0.6 on 2026-10-27 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opensubs',
  name: 'OpenSubs',
  categories: ['speech-to-text', 'subtitles-dubbing'],
  interfaces: ['web', 'plugin', 'desktop', 'cli', 'mobile'],
  locality: 'local', // speech recognition on the device per the maker; cloud translation or cloud transcription are optional choices
  platforms: ['mac', 'win', 'linux', 'ios'],
  worksWith: ['Whisper'],
  engine: 'builtin',
  license: 'AGPL-3.0-or-later',
  price: 'free', // "$0 forever" for the subtitle generator; optional credits for cloud translation
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 199, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'opensubs.app',
  storeLinks: {
    web: 'https://opensubs.app',
    github: 'https://github.com/open-subs/opensubs',
    appStore: 'https://apps.apple.com/app/id6814209431',
  },
  installEffort: 'hosted',
  installEvidence: 'Checked 2026-12-25: opensubs.app runs the whole subtitle generator in a browser tab with nothing to install; the same page also lists browser-extension store listings, unsigned desktop installers (.dmg, .exe, .msi, .deb, .rpm, .AppImage on GitHub release v1.0.3), a Microsoft Store listing and an App Store listing',
  compare: { languages: 99, realtime: true, cpuUsable: true }, // install.md: large-v3-turbo "99 languages"; extension "live subtitles over whatever is playing"; site: "everything still works without" WebGPU
  tagline: {
    en: 'Free open-source subtitle generator that, per the maker, runs Whisper in your browser, on the desktop or on iPhone without uploading the video',
    de: 'Kostenloser Open-Source-Untertitelgenerator, der laut Hersteller Whisper im Browser, auf dem Desktop oder auf dem iPhone ausführt, ohne das Video hochzuladen',
    fr: 'Générateur de sous-titres libre et gratuit qui, selon l’éditeur, exécute Whisper dans le navigateur, sur ordinateur ou sur iPhone sans envoyer la vidéo',
    ja: 'メーカーによれば、動画をアップロードせずにブラウザ、デスクトップ、iPhoneでWhisperを実行する、無料のオープンソース字幕生成ツール',
    zh: '免费开源字幕生成器，据开发者称可在浏览器、桌面端或 iPhone 上运行 Whisper，无需上传视频',
    es: 'Generador de subtítulos gratuito y de código abierto que, según el fabricante, ejecuta Whisper en el navegador, el escritorio o el iPhone sin subir el vídeo',
    pt: 'Gerador de legendas gratuito e de código aberto que, segundo o fabricante, executa o Whisper no navegador, no desktop ou no iPhone sem enviar o vídeo',
    ar: 'مولّد ترجمات نصية مجاني ومفتوح المصدر يشغّل Whisper في المتصفح أو على سطح المكتب أو الآيفون دون رفع الفيديو، بحسب الشركة المطوّرة',
    ko: '개발사에 따르면 영상을 업로드하지 않고 브라우저, 데스크톱, iPhone에서 Whisper를 실행하는 무료 오픈소스 자막 생성 도구',
  },
  reviewSlug: 'opensubs-review',
  pqReview: { date: '2026-12-25', version: '1.0.6', versionSourceUrl: 'https://github.com/open-subs/opensubs/releases' },
  verdict: 'Best for people who want free, open-source subtitles for their own videos with speech recognition on the device, as the maker describes; limited by a free sign-in and connection for burning in the web app, unsigned GitHub desktop builds and no tested accuracy figures from PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/open-subs/opensubs/commits/main',
}
