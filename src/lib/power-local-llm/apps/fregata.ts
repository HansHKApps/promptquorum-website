// Local AI App Directory — Fregata by 3rd Bit Labs LLC (layer: proprietary native macOS NVR built on the open-source Frigate engine, object detection on the Apple Neural Engine)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: fregata-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-26: fregata.app (home, /terms last updated 2026-05-27, /privacy last updated 2026-12-18; robots.txt allows all), docs.fregata.app (system requirements, privacy and telemetry,
// recordings and retention, Fregata vs Frigate, updates and renewals), github.com/3rdBitLabs/Fregata (GitHub API: release v0.18.4.0 published 2026-12-14, open issues), releases.fregata.app (Fregata-0.18.4.0.dmg, 484 MB, Last-Modified 2026-12-14).
// Price: $10 one-time, 12 months of updates, renewal $10, 30-day free trial, 14-day refund (website, terms). Vendor-billed USD.
// Local/cloud: streams, recordings and detection stay on the Mac (privacy policy); license heartbeat about every 6 hours (cannot be disabled while activated), opt-out telemetry, daily update-manifest fetch. Label local.
// HQ: the terms (3rd Bit Labs LLC) are governed by New Mexico, U.S.A. law -> US flag; no impressum or address found.
// compare: left out on purpose: segment cameras-smart-home lists its tools by name and does not include fregata.
// Last upstream update: 2026-12-14 (release v0.18.4.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fregata',
  name: 'Fregata',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['desktop', 'web'], // menu-bar app that serves the Frigate web interface
  locality: 'local', // detection and recording on the Mac per the maker; license heartbeat, opt-out telemetry and update checks go to the maker
  platforms: ['mac'], // macOS 14+, Apple Silicon only
  worksWith: ['Frigate', 'Home Assistant', 'Apple Home', 'MQTT', 'go2rtc', 'Tailscale'],
  engine: 'builtin', // ships the Frigate core, a Core ML detector and a bundled YOLOv9-tiny model
  license: 'Proprietary macOS port of open-source Frigate',
  price: 'paid', // $10 one-time with 12 months of updates; 30-day free trial
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // Apple Silicon required; about 2 GB disk; no RAM figure published
  stars: null, // proprietary app
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'fregata.app',
  storeLinks: {
    web: 'https://fregata.app/',
    github: 'https://github.com/3rdBitLabs/Fregata',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the official docs describe opening the downloaded .dmg and dragging Fregata.app to Applications (signed and notarized); the GitHub release v0.18.4.0 (2026-12-14) links Fregata-0.18.4.0.dmg for macOS 14+ on Apple Silicon.',
  hqCountry: 'US',
  hqCountrySource: 'https://fregata.app/terms', // terms of 3rd Bit Labs LLC governed by New Mexico, U.S.A. law
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0',
  pqReview: { date: '2026-12-26', version: '0.18.4.0', versionSourceUrl: 'https://github.com/3rdBitLabs/Fregata/releases/tag/v0.18.4.0' },
  tagline: {
    en: 'Proprietary native Mac camera recorder built on Frigate that, according to the maker, runs object detection on the Apple Neural Engine; $10 one-time with 12 months of updates',
    de: 'Proprietärer nativer Mac-Kamerarekorder auf Basis von Frigate, der laut Hersteller die Objekterkennung auf der Apple Neural Engine ausführt; einmalig 10 $ mit 12 Monaten Updates',
    fr: 'Enregistreur de caméras propriétaire et natif pour Mac, basé sur Frigate, qui exécute selon l’éditeur la détection d’objets sur l’Apple Neural Engine ; 10 $ une fois avec 12 mois de mises à jour',
    ja: '開発元によると物体検出をApple Neural Engineで実行する、Frigateベースの独自仕様のネイティブMac用カメラレコーダー。買い切り10ドル、12か月分の更新付き',
    zh: '基于 Frigate 的专有原生 Mac 摄像头录像软件，据开发方称在 Apple Neural Engine 上运行目标检测；一次性 $10，含 12 个月更新',
    es: 'Grabador de cámaras nativo y propietario para Mac basado en Frigate que, según el fabricante, ejecuta la detección de objetos en el Apple Neural Engine; 10 $ únicos con 12 meses de actualizaciones',
    pt: 'Gravador de câmeras nativo e proprietário para Mac baseado no Frigate que, segundo o fabricante, executa a detecção de objetos no Apple Neural Engine; US$ 10 únicos com 12 meses de atualizações',
    ar: 'مسجّل كاميرات أصلي ومملوك لنظام ماك مبني على Frigate ينفّذ بحسب المطوّر كشف الأجسام على Apple Neural Engine؛ 10 دولارات لمرة واحدة مع 12 شهرًا من التحديثات',
    ko: '개발사에 따르면 객체 감지를 Apple Neural Engine에서 실행하는 Frigate 기반의 독점 네이티브 Mac 카메라 레코더로, 10달러 일회성에 12개월 업데이트가 포함됩니다',
  },
  reviewSlug: 'fregata-review',
  verdict: 'Best for Apple Silicon Mac owners who want a native local camera recorder with Neural Engine detection and a one-time price; limited by a license heartbeat that cannot be disabled, 12 months of updates, no Intel support, and speed and privacy claims PromptQuorum did not test.',
  compare: { objectDetection: true, recording: true, homeAssistant: true, homeKit: true },
  lastVerifiedDate: '2026-12-26',
}
