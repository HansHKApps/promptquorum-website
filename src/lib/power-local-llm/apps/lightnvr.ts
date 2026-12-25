// Local AI App Directory — lightNVR (layer: self-hosted network video recorder)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from lightnvr.com (home, pricing, legal) and github.com/opensensor/lightNVR (README, docker-compose.yml, docs, releases).
// Price: self-hosted software GPL-3.0; separate paid cloud hosting and commercial licensing.
// HQ: US from lightnvr.com/legal (OpenSensor Engineering LLC, Maine law).
// Last upstream update: 2026-12-25 (release v0.52.0 and commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lightnvr',
  name: 'lightNVR',
  categories: ['security-cameras-nvr'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Home Assistant'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 316,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'lightnvr.com',
  storeLinks: {
    web: 'https://lightnvr.com',
    github: 'https://github.com/opensensor/lightNVR',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'github.com/opensensor/lightNVR README: Docker Compose quick start (docker compose up -d) with published ghcr.io images; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://lightnvr.com/legal',
  tagline: {
    en: 'Small open-source camera recorder for Linux; object detection is added with a model or a detector service',
    de: 'Schlanker Open-Source-Kamerarekorder für Linux; Objekterkennung kommt über Modell oder Dienst hinzu',
    fr: 'Enregistreur de caméras open source et léger pour Linux ; détection ajoutée par modèle ou service',
    ja: 'Linux向けの軽量なオープンソース録画ソフト。物体検出はモデルか検出サービスで追加',
    zh: '面向 Linux 的轻量开源摄像头录像软件;物体检测需另加模型或检测服务',
    es: 'Grabador de cámaras ligero y de código abierto para Linux; la detección se añade con modelo o servicio',
    pt: 'Gravador de câmeras leve e aberto para Linux; a detecção é adicionada com modelo ou serviço',
    ar: 'مسجل كاميرات خفيف مفتوح المصدر لنظام Linux؛ يضاف الكشف بنموذج أو خدمة',
    ko: 'Linux용 가벼운 오픈소스 카메라 녹화 소프트웨어. 객체 감지는 모델이나 서비스로 추가',
  },
  reviewSlug: 'lightnvr-review',
  pqReview: { date: '2026-12-25', version: '0.52.0', versionSourceUrl: 'https://github.com/opensensor/lightNVR/releases/tag/v0.52.0' },
  compare: { objectDetection: true, recording: true, homeAssistant: true },
  verdict: 'For people who want a lean recorder on modest Linux hardware and will set up object detection themselves.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/opensensor/lightNVR/releases/tag/v0.52.0',
}
