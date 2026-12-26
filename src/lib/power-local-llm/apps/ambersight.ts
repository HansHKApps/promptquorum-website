// Local AI App Directory — AmberSight, self-hosted camera recorder (Rust) with built-in local AI object detection; free for noncommercial use (PolyForm Noncommercial 1.0.0, source-available).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: ambersight.app (home, privacy page dated 2026-12-17; robots.txt allows all),
// github.com/HuskerMinion/AmberSight (README, install guide, PolyForm Noncommercial 1.0.0 LICENSE, release v0.13.22 published 2026-12-24).
// Privacy page and site name no company, address or country ("made by one developer") -> hqCountry unset.
// Phone and TV apps (App Store, Google Play, Amazon Appstore) are camera viewers for the server, not separate AI apps; platforms therefore list the server OSes only.
// Last upstream update: 2026-12-24 (release v0.13.22) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ambersight',
  name: 'AmberSight',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['web', 'mobile'],
  locality: 'local', // video, detection and database stay on the user's own server; optional alert, backup and cloud-folder copy services are opt-in
  platforms: ['win', 'mac', 'linux', 'selfhosted', 'rpi'], // server: Windows 10/11, macOS, Linux (.deb/.rpm/.tar.gz), Docker, Unraid, Raspberry Pi OS
  worksWith: ['Home Assistant'],
  engine: 'builtin', // YOLOX object detection runs inside the server (CPU or GPU)
  license: 'PolyForm Noncommercial 1.0.0 (source-available)',
  price: 'free', // free for noncommercial use; businesses need a separate license from the copyright holder
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false },
  stars: 80, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'ambersight.app',
  storeLinks: {
    web: 'https://ambersight.app',
    github: 'https://github.com/HuskerMinion/AmberSight',
    appStore: 'https://apps.apple.com/us/app/ambersight-camera-viewer/id6837731370',
    googlePlay: 'https://play.google.com/store/apps/details?id=app.ambersight.view',
  },
  installEffort: 'installer',
  installOn: ['win', 'linux'],
  installEvidence: 'Checked 2026-12-25: GitHub release v0.13.22 ships a Windows setup.exe (Windows service, firewall rule) and .deb/.rpm packages for Debian 13, Ubuntu 25.04 and Fedora 42 or newer; macOS and other Linux use a .tar.gz with ./ambersight setup; Docker image ghcr.io/huskerminion/ambersight; Intel Macs have no built-in AI per the README',
  tagline: {
    en: 'Self-hosted camera recorder with built-in local AI detection; free for noncommercial use only, source-available, Intel Macs need an AI server',
    de: 'Selbst gehosteter Kamerarekorder mit eingebauter lokaler KI-Erkennung; nur nichtkommerziell kostenlos, source-available, Intel-Macs brauchen einen KI-Server',
    fr: 'Enregistreur de caméras auto-hébergé avec détection par IA locale intégrée ; gratuit hors usage commercial, code disponible, les Mac Intel exigent un serveur d’IA',
    ja: 'ローカルAI検出を内蔵したセルフホスト型カメラ録画ソフト。非商用のみ無料でソース公開、Intel MacにはAIサーバーが必要',
    zh: '内置本地 AI 检测的自托管摄像头录像软件；仅限非商业免费，源码可见，Intel Mac 需要 AI 服务器',
    es: 'Grabador de cámaras autoalojado con detección de IA local integrada; gratis solo para uso no comercial, código disponible, los Mac Intel necesitan un servidor de IA',
    pt: 'Gravador de câmeras auto-hospedado com detecção por IA local integrada; gratuito só para uso não comercial, código disponível, Macs Intel precisam de um servidor de IA',
    ar: 'مسجّل كاميرات تستضيفه بنفسك مع كشف بالذكاء الاصطناعي المحلي مدمج؛ مجاني للاستخدام غير التجاري فقط ومتاح المصدر، وأجهزة Mac بمعالج Intel تحتاج خادم ذكاء اصطناعي',
    ko: '로컬 AI 감지를 내장한 자체 호스팅 카메라 녹화 프로그램. 비상업 용도만 무료이고 소스 공개, Intel Mac은 AI 서버 필요',
  },
  reviewSlug: 'ambersight-review',
  pqReview: { date: '2026-12-25', version: '0.13.22', versionSourceUrl: 'https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22' },
  mcpSupport: false,
  // No compare block: AmberSight is not named in a compare-schema.ts segment tools list.
  verdict: 'Best for home users who want a self-hosted camera recorder with built-in AI detection on their own hardware; limited by a noncommercial-only license, no built-in AI on Intel Macs, recent-distribution requirements on Linux, an open default install until a user account is added, an unnamed maker and detection and privacy statements PromptQuorum could not check.',
  compare: { objectDetection: true, recording: true, homeAssistant: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/HuskerMinion/AmberSight/releases/tag/v0.13.22',
}
