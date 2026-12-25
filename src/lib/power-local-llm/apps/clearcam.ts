// Local AI App Directory — Clearcam (layer: self-hosted camera recorder with local AI detection and search)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from clearcam.org (home, FAQ, privacy page), github.com/roryclear/clearcam (README, LICENSE,
// clearcam.py, utils/helpers.py, mainview.html, release 0.2.8, commits) and the Apple App Store lookup for id6743237694.
// Price: software free (GPL-3.0); Premium (remote viewing, app notifications) shown as EUR 1.00 per month on clearcam.org.
// HQ: unset — no impressum, and the privacy page names no country.
// Last upstream update: 2026-12-23 (commits on main); latest tagged release 0.2.8 (2026-08-31) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'clearcam',
  name: 'Clearcam',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['web', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'linux', 'ios', 'android', 'selfhosted'], // Windows struck through in the README (ffmpeg fix needed)
  worksWith: [],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'freemium', // free software; paid Premium for remote viewing and app notifications
  hardware: null,
  stars: 3024,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'clearcam.org',
  storeLinks: {
    web: 'https://clearcam.org',
    github: 'https://github.com/roryclear/clearcam',
    appStore: 'https://apps.apple.com/gb/app/clearcam/id6743237694',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.rors.clearcam',
  },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: install Python 3.12+ and ffmpeg, pip install -r requirements.txt, run python3.12 clearcam.py, open localhost:8080; checked 2026-12-25',
  tagline: {
    en: 'Adds local object detection, event recording and search to RTSP security cameras, on your own computer',
    de: 'Ergänzt RTSP-Überwachungskameras um lokale Objekterkennung, Ereignisaufnahme und Suche auf dem eigenen Rechner',
    fr: 'Ajoute à des caméras RTSP la détection d’objets, l’enregistrement et la recherche en local, sur votre ordinateur',
    ja: 'RTSP防犯カメラに、手元のPCで動く物体検出・録画・検索を追加する',
    zh: '在自己的电脑上为 RTSP 监控摄像头增加本地目标检测、事件录像和搜索',
    es: 'Añade a cámaras RTSP detección de objetos, grabación de eventos y búsqueda en local, en tu ordenador',
    pt: 'Adiciona a câmeras RTSP detecção de objetos, gravação de eventos e busca local, no seu computador',
    ar: 'يضيف إلى كاميرات RTSP كشفاً محلياً للأجسام وتسجيل الأحداث والبحث على حاسوبك',
    ko: 'RTSP 보안 카메라에 내 컴퓨터에서 동작하는 객체 감지, 이벤트 녹화, 검색을 더합니다',
  },
  reviewSlug: 'clearcam-review',
  pqReview: { date: '2026-12-25', version: '0.2.8', versionSourceUrl: 'https://github.com/roryclear/clearcam/releases/tag/0.2.8' },
  compare: { objectDetection: true, recording: true, aiSummaries: true, localLlm: true },
  verdict: 'For Mac or Linux users who want local detection on RTSP cameras with little configuration; keep the web page off the internet, and expect to pay for remote viewing in the apps.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/roryclear/clearcam/commits/main',
}
