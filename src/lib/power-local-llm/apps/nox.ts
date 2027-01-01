// Local AI App Directory — Nox by klarlabs-studio (layer: security scanner for AI application code)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/Nox-HQ/nox (README, docs/intelligence.md, release v1.74.0, open issue 1410, LICENSE via GitHub API),
// nox-hq.dev (home, get-started, enterprise, impressum, terms; /privacy returns the home page, so no privacy policy page was found).
// HQ: Impressum gives klarlabs-studio, Felix Geelhaar, Munich, Germany -> DE.
// Not in a compare segment: no 'code-review' or security segment exists in compare-schema.ts.
// Last upstream update: 2027-01-01 (repository change; release v1.77.0 2026-12-31, checked 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nox',
  name: 'Nox',
  categories: ['code-review'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs locally; default scan queries the maker's lookup service, --offline stops it
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'], // README: nox explain --base-url http://localhost:11434/v1; triage-agent plugin lists ollama
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // open-source use free; enterprise services on inquiry, no listed price
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 13,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'nox-hq.dev',
  storeLinks: {
    web: 'https://nox-hq.dev',
    github: 'https://github.com/Nox-HQ/nox',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README and get-started page: `brew install --cask felixgeelhaar/tap/nox` (macOS/Linux, re-read 2027-01-01); release v1.74.0 has tar.gz/zip binaries for darwin, linux, windows (no installer); checked 2026-12-25',
  hqCountry: 'DE',
  hqCountrySource: 'https://nox-hq.dev/impressum',
  mcpSupport: true, // README: `nox serve` MCP server on stdio
  tagline: {
    en: 'Open-source command-line scanner for code and AI app risks; a default scan sends the dependency list online, --offline stops it',
    de: 'Quelloffener Kommandozeilen-Scanner für Code- und KI-App-Risiken; der Standard-Scan sendet die Abhängigkeitsliste, --offline verhindert das',
    fr: 'Scanner open source en ligne de commande pour le code et les apps d\u2019IA ; le scan par défaut envoie les dépendances, --offline l\u2019empêche',
    es: 'Escáner de código abierto para código y apps de IA; el escaneo por defecto envía las dependencias y --offline lo evita',
    pt: 'Scanner de código aberto para código e apps de IA; a varredura padrão envia as dependências e --offline impede isso',
    ja: 'コードとAIアプリのリスクを調べるオープンソースのCLIスキャナー。標準では依存関係一覧を送信し、--offlineで停止',
    zh: '检查代码与 AI 应用风险的开源命令行扫描器；默认会发送依赖清单，--offline 可关闭',
    ar: 'أداة سطر أوامر مفتوحة المصدر لفحص الشيفرة ومخاطر تطبيقات الذكاء الاصطناعي؛ ترسل قائمة الاعتماديات افتراضياً ويوقف ذلك --offline',
    ko: '코드와 AI 앱 위험을 검사하는 오픈소스 CLI 스캐너. 기본 스캔은 의존성 목록을 보내며 --offline으로 차단',
  },
  reviewSlug: 'nox-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.74.0',
    versionSourceUrl: 'https://github.com/Nox-HQ/nox/releases/tag/v1.74.0',
  },
  verdict: 'Best for developers who want rule-based checks for classic and AI-app risks in a build pipeline; set the network behaviour first, because a default scan sends the dependency list to the maker\u2019s service; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, securityScan: true, ciPipeline: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // newest commit on main
  lastUpstreamUpdateSource: 'https://github.com/Nox-HQ/nox/commits/main',
}
