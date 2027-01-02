// Local AI App Directory — Plinth by SC117 (layer: run-serve — one-click local model runner and manager for Windows and Linux)
// Added 2026-12-25 in the 158-app intake (batch b20). No maker outreach: independent PromptQuorum entry, no founder badge.
// Facts verified 2026-12-25 against: plinth.sc117.org (site, Chinese by default, English at ?lang=en; downloads, requirements, limits),
// github.com/Scorp1o117/plinth (README, LICENSE = Apache-2.0, SECURITY.md, docs/install.md, docs/engines.md, docs/network-and-privacy.md), release v0.2.3 published 2026-12-25 (v0.2.0 2026-12-22).
// No privacy policy or impressum naming a country (the privacy notes are in the docs), so no HQ flag.
// Install tier: Windows setup .exe (no admin rights, not code-signed) and Linux .deb / AppImage; no macOS version.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'plinth',
  name: 'Plinth',
  categories: ['runtimes-managers', 'one-click-installers'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // README: OpenAI-compatible API at http://127.0.0.1:17870/v1 and an Anthropic-style endpoint for Claude Code — checked 2026-12-25
  locality: 'local',
  platforms: ['win', 'linux'], // Windows 10/11 x64, Linux x86_64 (glibc 2.39+); no macOS version
  worksWith: ['Cherry Studio', 'LobeHub', 'Open WebUI', 'Chatbox', 'Cline', 'Claude Code', 'llama.cpp', 'Strata'], // README / site: apps that connect to the local address; llama.cpp, Strata, PolyStrata and Basalt are the engines
  engine: 'external', // engines are downloaded on demand, never bundled (docs/engines.md)
  license: 'Apache-2.0', // LICENSE file; copyright 2026 SC117; engines carry their own licenses
  price: 'free', // free and open source; voluntary support via Ko-fi and Afdian
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // NVIDIA recommended; AMD, Intel and CPU-only can be tried; no minimum stated
  stars: 228, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat'],
  url: 'plinth.sc117.org',
  storeLinks: {
    github: 'https://github.com/Scorp1o117/plinth',
    web: 'https://plinth.sc117.org',
  },
  installEffort: 'installer',
  installOn: ['win', 'linux'],
  installEvidence: 'Checked 2026-12-25: release v0.2.3 lists a Windows setup .exe (no admin rights, not code-signed), a Linux .deb (sudo apt install ./file) and an AppImage; the site and README list the same downloads; engines are downloaded on demand after install.',
  tagline: {
    en: 'Free Windows and Linux app that checks whether a model fits your PC, downloads it and serves a local OpenAI- and Anthropic-compatible API; the installer is not code-signed',
    de: 'Kostenlose Windows- und Linux-App, die prüft, ob ein Modell auf Ihren PC passt, es herunterlädt und eine lokale API im OpenAI- und Anthropic-Format bereitstellt; der Installer ist nicht code-signiert',
    fr: 'Appli gratuite Windows et Linux qui vérifie si un modèle tient sur votre PC, le télécharge et expose une API locale compatible OpenAI et Anthropic ; l’installateur n’est pas signé',
    ja: 'モデルがPCに収まるかを確認してダウンロードし、OpenAI・Anthropic互換のローカルAPIを提供するWindows・Linux向け無料アプリ。インストーラーはコード署名なし',
    zh: '免费的 Windows 和 Linux 应用，判断模型能否在你的电脑上运行，下载后提供兼容 OpenAI 和 Anthropic 的本地 API；安装包没有代码签名',
    es: 'App gratuita para Windows y Linux que comprueba si un modelo cabe en tu PC, lo descarga y ofrece una API local compatible con OpenAI y Anthropic; el instalador no tiene firma de código',
    pt: 'App gratuito para Windows e Linux que verifica se um modelo cabe no seu PC, baixa e oferece uma API local compatível com OpenAI e Anthropic; o instalador não tem assinatura de código',
    ar: 'تطبيق مجاني لنظامي Windows وLinux يتحقق من أن النموذج يناسب جهازك وينزّله ويقدّم واجهة برمجة محلية متوافقة مع OpenAI وAnthropic؛ والمثبّت بلا توقيع برمجي',
    ko: '모델이 내 PC에 맞는지 확인하고 내려받아 OpenAI·Anthropic 호환 로컬 API를 제공하는 Windows·Linux용 무료 앱이며 설치 파일에는 코드 서명이 없습니다',
  },
  reviewSlug: 'plinth-review',
  // Comparison attributes (runtimes-managers segment), each from the README or site on 2026-12-25. Left unset on purpose (qualified claims): modelLibrary (Hugging Face search and import, no own catalog), headless (CLI shares settings with the desktop app, no separate server mode stated).
  compare: { openaiApi: true, desktopApp: true },
  pqReview: {
    date: '2027-01-01',
    version: '0.2.9',
    versionSourceUrl: 'https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9',
  },
  verdict: 'Best for Windows or Linux users with an NVIDIA card who want to check a model before a large download and connect several apps to one local address; limited by an unsigned Windows installer, no Mac version, Linux tested only in WSL2 and engines run on one graphics card.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // v0.2.9 release published 2027-01-01 (GitHub API, checked 2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/Scorp1o117/plinth/releases/tag/v0.2.9',
}
