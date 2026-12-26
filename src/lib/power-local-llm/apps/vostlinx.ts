// Local AI App Directory — Vostlinx: Mac app (Apple silicon) that organizes files on a canvas, searches them in natural language and reads documents aloud, processed on the device (layer: file-organization, Utilities & Productivity)
// Added 2026-12-08. Facts verified 2026-12-08 against vostlinx.dekuan.org/en-us (home, /about, /privacy, /faq, /support), dekuan.org, applauncher.dev/apps/vostlinx and the GitHub releases page of vostlinx/vostlinx.github.io.
// Privacy policy (last updated 2026-11-30): file organization, semantic indexing, natural-language search, image analysis, speech recognition and read-aloud are processed on the device; no servers receive library contents.
// But the policy also says that, if a version offers third-party AI connections, an assistant can send AI Relay task text or document titles/types/reading status to that provider -> locality 'hybrid'. Models are downloaded on demand ("Prepare the required models").
// Model names, speech engine, voice-cloning engine and RAM/disk needs are NOT stated on any page. Download size 333 MB (v1.0.0-beta.6).
// Pre-release: every GitHub release is marked "Pre-release" (beta.1 2026-12-01 ... beta.6 2026-12-08). applauncher.dev says the full launch is Sunday 2026-12-20.
// Price: no figure on any page; "No subscription. No cloud fees." The download is free from GitHub Releases. License link = Apple standard EULA; no open-source licence stated.
// HQ: dekuan.org footer names "BEIJING DEKUAN TECHNOLOGY CO., LTD." (ICP filing) but the GitHub notes say "Signed by DeKuan, Inc."; no address or governing law on the privacy/FAQ/support/about pages -> hqCountry left unset (not clear).
// Not checked: app binary, network traffic, accuracy, speed. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vostlinx',
  name: 'Vostlinx',
  categories: ['file-organization', 'local-search', 'text-to-speech'],
  interfaces: ['desktop'],
  locality: 'hybrid', // privacy policy: analysis, search and read-aloud run on the device; optional third-party AI connections (AI Relay / MCP assistant) can send task text or document titles to a provider you enable
  platforms: ['mac'], // Apple silicon (ARM64) only, macOS 14 or later (GitHub notes); macOS 26 recommended (support page)
  worksWith: [], // no model names stated on any page; AI assistants via MCP are not named
  engine: 'builtin', // models are prepared/downloaded inside the app; third-party assistants connect over MCP
  license: 'Proprietary (closed source)', // no repository or licence text found; Apple standard EULA linked
  price: 'free', // no price listed; pre-release DMG is a free download; site says "No subscription. No cloud fees."
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple silicon required; no RAM or disk minimum stated
  stars: null, // no public source repository
  addedDate: '2026-12-08',
  status: 'listed',
  uses: ['docs', 'audio'],
  url: 'vostlinx.dekuan.org',
  storeLinks: {
    web: 'https://vostlinx.dekuan.org/en-us/',
  },
  installEffort: 'installer',
  installEvidence: 'vostlinx.dekuan.org/en-us checked 2026-12-08: Vostlinx-macOS-arm64.dmg (v1.0.0-beta.6, 333 MB) from GitHub Releases, signed and notarized per the release notes, no terminal step; marked Pre-release; models are prepared in the app afterwards',
  tagline: {
    en: 'Mac app that organizes files on a canvas, searches them in plain language and reads documents aloud, with analysis done on your own device',
    de: 'Mac-App, die Dateien auf einer Arbeitsfläche ordnet, in normaler Sprache durchsucht und Dokumente vorliest, wobei die Analyse auf dem eigenen Gerät läuft',
    fr: 'Application Mac qui organise les fichiers sur un canevas, les recherche en langage naturel et lit les documents à voix haute, avec une analyse faite sur votre appareil',
    ja: 'ファイルをキャンバス上で整理し、自然言語で検索し、文書を読み上げる、解析を自分のデバイス上で行うMacアプリ',
    zh: '在画布上整理文件、用自然语言搜索并朗读文档的 Mac 应用，分析在你自己的设备上完成',
    es: 'App para Mac que organiza archivos en un lienzo, los busca con lenguaje natural y lee documentos en voz alta, con el análisis hecho en tu propio dispositivo',
    pt: 'App para Mac que organiza arquivos em uma tela, busca em linguagem natural e lê documentos em voz alta, com a análise feita no seu próprio dispositivo',
    ar: 'تطبيق Mac ينظّم الملفات على لوحة ويبحث فيها بلغة طبيعية ويقرأ المستندات بصوت عالٍ، مع إجراء التحليل على جهازك',
    ko: '캔버스에서 파일을 정리하고 자연어로 검색하며 문서를 소리 내어 읽어 주는, 분석을 내 기기에서 처리하는 Mac 앱',
  },
  compare: { voiceCloning: true, privateDocs: true, },
  reviewSlug: 'vostlinx-review',
  pqReview: {
    date: '2026-12-08',
    version: '1.0.0-beta.6',
    versionSourceUrl: 'https://github.com/vostlinx/vostlinx.github.io/releases',
  },
  verdict: 'Best for Apple-silicon Mac users who want one workspace to organize, search and read files with AI documented to run on the device and who accept beta software; limited by closed source, no named models or hardware needs, unnamed optional third-party AI connections and an unclear legal entity.',
  lastVerifiedDate: '2026-12-08',
  lastUpstreamUpdate: '2026-12-08', // GitHub release v1.0.0-beta.6 "released this 08 Dec" (page shows no year; repo created Dec 2026)
  lastUpstreamUpdateSource: 'https://github.com/vostlinx/vostlinx.github.io/releases',
}
