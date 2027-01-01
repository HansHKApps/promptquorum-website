// Local AI App Directory — camera.ui (layer: self-hosted camera recorder and smart home video platform)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from cameraui.com (home EN/DE, download, imprint, privacy, terms), docs.cameraui.com and github.com/cameraui/camera.ui.
// Price: live view and detection free; Pro (recording) shown as $39/year (EUR 39 on the German page), not yet on sale; preview recording free.
// HQ: DE from the imprint (S8 Labs UG, Salzgitter).
// Last upstream update: 2026-12-25 (commits on master); release server-v2.6.7 (2026-12-22) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'camera-ui',
  name: 'camera.ui',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'selfhosted'],
  worksWith: ['Home Assistant', 'Ollama'],
  engine: 'both',
  license: 'Mixed (MIT server and web UI, proprietary NVR and apps)',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 1187,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'cameraui.com',
  storeLinks: {
    web: 'https://cameraui.com',
    github: 'https://github.com/cameraui/camera.ui',
    appStore: 'https://apps.apple.com/app/id6763879474',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.cameraui.app',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'docs.cameraui.com/install/desktop: camera.ui .dmg, .exe, AppImage and .deb downloads that run server and viewer; Docker also documented; checked 2026-12-25',
  hqCountry: 'DE',
  hqCountrySource: 'https://cameraui.com/imprint',
  tagline: {
    en: 'Self-hosted camera system with local detection; live view is free, recording moves to a paid plan',
    de: 'Selbst gehostetes Kamerasystem mit lokaler Erkennung; Livebild frei, Aufnahme wird kostenpflichtig',
    fr: 'Système de caméras auto-hébergé à détection locale ; direct gratuit, enregistrement bientôt payant',
    ja: 'ローカル検出のある自己ホスト型カメラ管理。ライブ表示は無料、録画は有料プランへ',
    zh: '本地检测的自托管摄像头系统;实时画面免费,录像将转为付费',
    es: 'Sistema de cámaras autoalojado con detección local; directo gratis, grabación de pago más adelante',
    pt: 'Sistema de câmeras auto-hospedado com detecção local; ao vivo grátis, gravação passa a ser paga',
    ar: 'نظام كاميرات تستضيفه بنفسك بكشف محلي؛ العرض المباشر مجاني والتسجيل سيصبح مدفوعاً',
    ko: '로컬 감지가 있는 자체 호스팅 카메라 시스템. 실시간 보기는 무료, 녹화는 유료 전환',
  },
  reviewSlug: 'camera-ui-review',
  pqReview: { date: '2027-01-01', version: '2.6.11', versionSourceUrl: 'https://github.com/cameraui/camera.ui/releases/tag/server-v2.6.11' },
  compare: { objectDetection: true, recording: true, aiSummaries: true, localLlm: true, homeAssistant: true, homeKit: true },
  verdict: 'For people who want a local camera system with HomeKit or Home Assistant and accept that recording becomes a paid feature after the preview.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/cameraui/camera.ui/commits/master',
}
