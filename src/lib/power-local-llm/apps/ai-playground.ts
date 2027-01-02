// Local AI App Directory — AI Playground by Intel (layer: desktop app for local chat, image and video generation)
// Added 2027-01-02 (app intake). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from github.com/intel/AI-Playground (README, releases, commits, i18n folder) and Intel's SEC filer record (HQ).
// Locality hybrid: optional Hybrid Cloud with the user's own keys. Intel's game.intel.com and privacy notice pages returned 403 to automated reading and were not used.
// HQ US: SEC filer record gives the business address in Santa Clara, California.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ai-playground',
  name: 'AI Playground',
  categories: ['image-generation', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['win', 'linux'],
  worksWith: ['llama.cpp', 'OpenVINO', 'ComfyUI', 'MCP', 'Telegram', 'Slack'],
  engine: 'builtin',
  license: 'MIT (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: false, variesByModel: true },
  stars: 1100,
  uses: ['image', 'chat', 'docs'],
  url: 'github.com/intel/AI-Playground',
  installEffort: 'installer',
  installEvidence: 'README on 2027-01-02 links AI-Playground-installer.exe and AI-Playground-installer.deb (Ubuntu 24+, Linux experimental).',
  hqCountry: 'US',
  hqCountrySource: 'https://data.sec.gov/submissions/CIK0000050863.json',
  mcpSupport: true,
  pqReview: { date: '2027-01-02', version: '3.3.1', versionSourceUrl: 'https://github.com/intel/AI-Playground/releases' },
  verdict: 'Fits Intel Core Ultra and Arc PC owners who want local chat and image tools in one installer; large downloads, beta software, and PromptQuorum has not tested it.',
  compare: { inpainting: true, videoGeneration: true },
  menuLanguages: { codes: ['en', 'de', 'es', 'id', 'it', 'ja', 'ko', 'pl', 'th', 'tr', 'vi', 'zh-CN', 'zh-TW'], andMore: true, sourceUrl: 'https://github.com/intel/AI-Playground/tree/main/WebUI/src/assets/i18n', readDate: '2027-01-02' },
  smallestLlm: { basis: 'smallest-named', model: 'TinyLlama 1.1B Chat', paramSize: '1.1B', sourceUrl: 'https://github.com/intel/AI-Playground', readDate: '2027-01-02' },
  tagline: {
    en: 'Intel’s free open-source app for local chat, image and video generation on Intel graphics',
    de: 'Intels kostenlose Open-Source-App für lokalen Chat sowie Bild- und Videoerzeugung auf Intel-Grafik',
    fr: 'Application libre et gratuite d’Intel pour le chat, l’image et la vidéo en local sur carte graphique Intel',
    es: 'App gratuita y de código abierto de Intel para chat, imagen y vídeo locales en gráficos Intel',
    pt: 'App gratuito e de código aberto da Intel para chat, imagem e vídeo locais em gráficos Intel',
    ja: 'Intelグラフィックスでチャット・画像・動画生成をローカル実行するIntelの無料オープンソースアプリ',
    zh: 'Intel推出的免费开源应用，在Intel显卡上本地聊天、生成图像和视频',
    ar: 'تطبيق Intel المجاني مفتوح المصدر للدردشة وتوليد الصور والفيديو محلياً على رسومات Intel',
    ko: 'Intel 그래픽에서 채팅·이미지·영상 생성을 로컬로 하는 Intel의 무료 오픈 소스 앱',
  },
  reviewSlug: 'ai-playground-review',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/intel/AI-Playground/releases',
  addedDate: '2027-01-02',
  status: 'listed',
}
