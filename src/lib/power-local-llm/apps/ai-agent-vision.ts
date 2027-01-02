// Local AI App Directory — AI Agent Vision (layer: semantic video search with a local vision model; Local Search)
// Added 2027-01-02 after a maker email from OXSIONSOFT. No founder-review badge; not hands-on tested. Review: ai-agent-vision-review.
// Facts read 2027-01-02 from oxsionsoft.com: ai-agent-vision.html, ai-agent-vision-docs.html, ai-agent-vision-benchmarks.html,
//   privacy-policy.html, terms.html, prices.html. Pro price shown as "Price unavailable".
// HQ: terms and privacy policy name an individual entrepreneur based in Russia.
// Last upstream update: installer AI-Agent-Vision-1.0.6-Setup.exe, HTTP Last-Modified 2026-12-30. No release notes published;
//   guide and benchmark page still say 1.0.5.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ai-agent-vision',
  name: 'AI Agent Vision',
  categories: ['local-search'],
  interfaces: ['desktop'],
  locality: 'local', // guide: videos, samples and queries are processed on the computer; internet for downloads, updates, license check
  platforms: ['win'],
  worksWith: ['GGUF', 'llama.cpp'],
  engine: 'bundled', // llama.cpp/CUDA engine and model downloaded by the app on first launch
  license: 'Proprietary',
  price: 'freemium',
  hardware: { ramGb: 16, vramGb: 6, cpuOnly: false, variesByModel: true },
  stars: null,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'oxsionsoft.com',
  storeLinks: { web: 'https://oxsionsoft.com/ai-agent-vision.html' },
  installEffort: 'installer',
  installEvidence: 'Official page read 2027-01-02: "Download for Windows" serves AI-Agent-Vision-1.0.6-Setup.exe (about 140 MB); the guide says the engine and model are downloaded on first launch.',
  hqCountry: 'RU',
  hqCountrySource: 'https://oxsionsoft.com/terms.html',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe',
  pqReview: { date: '2027-01-02', version: '1.0.6', versionSourceUrl: 'https://oxsionsoft.com/ai-agent-vision.html' },
  menuLanguages: { codes: ['en', 'ru'], sourceUrl: 'https://oxsionsoft.com/ai-agent-vision.html', readDate: '2027-01-02' },
  smallestLlm: { basis: 'smallest-named', model: 'ZwZ2 4B Q4', sourceUrl: 'https://oxsionsoft.com/ai-agent-vision-benchmarks.html', readDate: '2027-01-02' },
  compare: { localLlm: true, webSearch: false, privateDocs: true },
  tagline: {
    en: 'Windows app that searches your videos for objects, actions and events with a local vision model on an NVIDIA GPU',
    de: 'Windows-App, die Videos mit einem lokalen Bildmodell auf einer NVIDIA-Grafikkarte nach Objekten, Handlungen und Ereignissen durchsucht',
    fr: 'Application Windows qui cherche des objets, des actions et des événements dans vos vidéos avec un modèle de vision local sur GPU NVIDIA',
    ja: 'NVIDIA GPU上のローカル画像モデルで、動画内の物体・動作・出来事を探すWindowsアプリ',
    zh: '借助 NVIDIA 显卡上的本地视觉模型，在视频中查找物体、动作和事件的 Windows 应用',
    es: 'Aplicación de Windows que busca objetos, acciones y sucesos en tus vídeos con un modelo de visión local en una GPU NVIDIA',
    pt: 'Aplicativo Windows que procura objetos, ações e eventos nos seus vídeos com um modelo de visão local em GPU NVIDIA',
    ar: 'تطبيق لنظام Windows يبحث في مقاطع الفيديو عن الأشياء والأفعال والأحداث بنموذج رؤية محلي على معالج رسوميات NVIDIA',
    ko: 'NVIDIA GPU의 로컬 비전 모델로 영상 속 사물·동작·사건을 찾는 Windows 앱',
  },
  reviewSlug: 'ai-agent-vision-review',
  verdict: 'For Windows users with a 6 GB or larger NVIDIA card who want to search their own footage on the PC; closed source, license checks need internet, and the Pro price was not published.',
  lastVerifiedDate: '2027-01-02',
}
