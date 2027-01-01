// Local AI App Directory — Hollama by Fernando Maclen (chat UI for Ollama / OpenAI-compatible servers, MIT). Added 2026-12-25.
// Facts read 2026-12-25 from hollama.fernando.is (robots.txt allows the homepage only), github.com/fmaclen/hollama
// (README, SELF_HOSTING.md, releases, issues #147 and #278). No hands-on testing.
// Release 0.39.0 published 2026-11-20 -> NOT stale.
// HQ unset: no privacy policy, impressum or company page names a country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hollama',
  name: 'Hollama',
  categories: ['general-chat-clients'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web'],
  worksWith: ['Ollama', 'llama.cpp', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1214,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'hollama.fernando.is',
  storeLinks: { web: 'https://hollama.fernando.is', github: 'https://github.com/fmaclen/hollama' },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release 0.39.0 assets: mac-arm64.dmg, mac-x64.dmg, win-x64.exe, linux-x64.tar.gz; Docker image documented in SELF_HOSTING.md; checked 2026-12-25',
  tagline: {
    en: 'Small open-source chat interface for Ollama and OpenAI-compatible servers, in the browser, as a desktop app or in Docker',
    de: 'Kleine quelloffene Chat-Oberfläche für Ollama und OpenAI-kompatible Server: im Browser, als Desktop-App oder in Docker',
    fr: 'Petite interface de discussion open source pour Ollama et les serveurs compatibles OpenAI : navigateur, application de bureau ou Docker',
    ja: 'OllamaとOpenAI互換サーバー向けの小さなオープンソースのチャット画面。ブラウザ、デスクトップアプリ、Dockerで利用可能',
    zh: '面向 Ollama 和 OpenAI 兼容服务的小型开源聊天界面，可在浏览器、桌面应用或 Docker 中使用',
    es: 'Pequeña interfaz de chat de código abierto para Ollama y servidores compatibles con OpenAI: navegador, app de escritorio o Docker',
    pt: 'Pequena interface de chat de código aberto para Ollama e servidores compatíveis com OpenAI: navegador, app de desktop ou Docker',
    ar: 'واجهة محادثة صغيرة مفتوحة المصدر لخوادم Ollama والمتوافقة مع OpenAI، في المتصفح أو كتطبيق مكتبي أو عبر Docker',
    ko: 'Ollama와 OpenAI 호환 서버용 작은 오픈소스 채팅 화면. 브라우저, 데스크톱 앱, Docker로 사용',
  },
  reviewSlug: 'hollama-review',
  pqReview: { date: '2026-12-25', version: '0.39.0', versionSourceUrl: 'https://github.com/fmaclen/hollama/releases' },
  compare: { ollama: true, customEndpoint: true, dockerDeploy: true },
  verdict: 'Best for people who already run Ollama or an OpenAI-compatible server and want a light chat window; the hosted web version needs OLLAMA_ORIGINS, models run on your server and document retrieval is an open request.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-07', // GitHub API read 2027-01-01: last push 2026-12-07, latest release 0.39.0 on 2026-11-20; stale warning off
  lastUpstreamUpdateSource: 'https://github.com/fmaclen/hollama',
}
