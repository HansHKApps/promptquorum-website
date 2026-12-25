// Local AI App Directory — Koharu: local manga translation desktop app (layer: desktop translation + image editing)
// Added 2026-12-25. Facts verified 2026-12-25 against koharu.rs (home, /hardware, /models/providers, /privacy), the GitHub repo
// koharu-rs/koharu (README, licences, Releases, commits, issue #1961, sentry.rs and instrumentation-client.ts at tag 0.128.0).
// Release 0.128.0 published 2026-12-23; newest substantive commit 2026-12-25. No country stated. No hands-on testing by PromptQuorum.
// Note: maintainer states official builds send crash/error reports with window screenshots, with no opt-out (issue #1961).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'koharu',
  name: 'Koharu',
  categories: ['translation', 'editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local', // local llama.cpp translation by default; hosted providers optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT or Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // koharu.rs/hardware: supported GPU required
  stars: 7170, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'docs'],
  url: 'koharu.rs',
  storeLinks: {
    github: 'https://github.com/koharu-rs/koharu',
    web: 'https://koharu.rs',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases 0.128.0 (2026-12-23): .exe/.msi, .dmg, .deb/.rpm/.AppImage; `winget install --id mayocream.koharu`; `brew install --cask koharu`; checked 2026-12-25',
  tagline: {
    en: 'Open-source manga translator that runs OCR, cleanup and translation on your GPU; its maintainer says official builds send crash reports with screenshots',
    de: 'Quelloffener Manga-Übersetzer mit OCR, Bereinigung und Übersetzung auf der eigenen GPU; laut Maintainer senden offizielle Builds Absturzberichte mit Screenshots',
    fr: 'Traducteur de mangas open source avec OCR, nettoyage et traduction sur votre GPU ; selon le mainteneur, les versions officielles envoient des rapports avec captures',
    ja: '自分のGPUでOCR、文字消し、翻訳を行うオープンソース漫画翻訳ソフト。開発者によると公式版は画面画像付きのクラッシュ報告を送信',
    zh: '在本机 GPU 上完成 OCR、去字和翻译的开源漫画翻译软件；维护者称官方版本会发送带截图的崩溃报告',
    es: 'Traductor de manga de código abierto con OCR, limpieza y traducción en tu GPU; según el mantenedor, las versiones oficiales envían informes con capturas',
    pt: 'Tradutor de mangá de código aberto com OCR, limpeza e tradução na sua GPU; segundo o mantenedor, as versões oficiais enviam relatórios com capturas',
    ar: 'مترجم مانغا مفتوح المصدر يشغّل OCR والتنظيف والترجمة على معالج الرسوميات؛ ووفق مشرفه ترسل النسخ الرسمية تقارير أعطال مع لقطات',
    ko: '내 GPU에서 OCR, 지우기, 번역을 실행하는 오픈소스 만화 번역기. 관리자에 따르면 공식 빌드는 스크린샷이 담긴 충돌 보고를 전송',
  },
  compare: { localEngine: true, ollama: true }, // koharu.rs/models/providers, read 2026-12-25
  reviewSlug: 'koharu-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.128.0',
    versionSourceUrl: 'https://github.com/koharu-rs/koharu/releases/latest',
  },
  verdict: 'For GPU owners who want a local manga pipeline; by the maintainer’s own account official builds send crash and error reports with window screenshots and offer no opt-out.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest substantive commit (release 0.128.0 2026-12-23)
  lastUpstreamUpdateSource: 'https://github.com/koharu-rs/koharu/commits/main',
}
