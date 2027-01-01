// Local AI App Directory — RapidRAW (layer: GPU RAW photo editor and library with local AI tools)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against getrapidraw.com (home, download, docs, privacy-policy 2026-09-20, terms 2026-10-06), the
// CyberTimon/RapidRAW repository (AGPL-3.0; homepage field = getrapidraw.com; README links the site), release v1.7.4 and issue 521.
// Price: free; optional RapidRAW Cloud subscription $14/month (vendor-billed USD).
// HQ CH: privacy policy + terms name Switzerland (developer in Lucerne; Cloud operator Latent GmbH, Kriens; Swiss law). No impressum page.
// Last upstream update: commit on main 2026-12-24 (release v1.7.4: 2026-12-17) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rapidraw',
  name: 'RapidRAW',
  categories: ['editing-upscaling', 'photo-libraries'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // built-in AI local; optional paid Cloud uploads a crop + mask to outside AI providers
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: ['ComfyUI'],
  engine: 'both', // built-in local models; optional ComfyUI server or RapidRAW Cloud
  license: 'AGPL-3.0',
  price: 'freemium', // editor and local AI free; optional Cloud $14/month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // docs: 16 GB or more recommended (not a minimum), dedicated GPU recommended
  stars: 11691,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'getrapidraw.com',
  storeLinks: {
    web: 'https://getrapidraw.com',
    github: 'https://github.com/CyberTimon/RapidRAW',
  },
  installEffort: 'installer',
  installEvidence: 'getrapidraw.com/download and release v1.7.4 assets: Windows x64/arm64 .exe, macOS dmg (Apple Silicon and Intel), Linux AppImage/deb/rpm, Android apk; builds not code-signed/notarized per release notes; checked 2026-12-25 (files not downloaded)',
  hqCountry: 'CH',
  hqCountrySource: 'https://getrapidraw.com/privacy-policy',
  tagline: {
    en: 'Free GPU RAW editor and photo library with local AI masks, denoise and object removal; optional paid cloud for generative edits',
    de: 'Kostenloser GPU-RAW-Editor mit Fotobibliothek, lokalen KI-Masken, Entrauschen und Objektentfernung; optionale bezahlte Cloud',
    fr: 'Éditeur RAW gratuit sur GPU avec photothèque, masques IA locaux, débruitage et suppression d’objets ; cloud payant facultatif',
    es: 'Editor RAW gratuito en GPU con biblioteca, máscaras de IA locales, reducción de ruido y borrado de objetos; nube de pago opcional',
    pt: 'Editor RAW gratuito na GPU com biblioteca, máscaras de IA locais, redução de ruído e remoção de objetos; nuvem paga opcional',
    ja: '写真ライブラリとローカルAIマスク、ノイズ除去、オブジェクト除去を備えた無料のGPU対応RAWエディター（有料クラウドは任意）',
    zh: '免费的 GPU RAW 编辑器与照片库，带本地 AI 蒙版、降噪和对象移除；生成式编辑可选付费云服务',
    ar: 'محرر RAW مجاني على البطاقة الرسومية بمكتبة صور وأقنعة ذكية محلية وإزالة تشويش وحذف عناصر، مع سحابة مدفوعة اختيارية',
    ko: '로컬 AI 마스크·노이즈 제거·객체 제거와 사진 라이브러리를 갖춘 무료 GPU RAW 편집기, 유료 클라우드는 선택',
  },
  reviewSlug: 'rapidraw-review',
  pqReview: { date: '2027-01-01', version: '1.7.5', versionSourceUrl: 'https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5' },
  // Photo-editing segment from the README and docs, read 2026-12-25 (missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, objectRemoval: true, batch: true },
  verdict: 'Best for photographers who want a free RAW editor and library with AI masks that run locally and can accept unsigned builds and fast release cycles.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-27',
  lastUpstreamUpdateSource: 'https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5',
}
