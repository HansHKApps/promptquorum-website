// Local AI App Directory — TrendRadar by GitHub user sansan0 (layer: scheduled news / trend research)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/sansan0/TrendRadar (README, README-EN, config/config.yaml,
// docker/docker-compose.yml, docker/.env, tags, commits) and trendradar.sandev.cc (home, docs, FAQ).
// HQ: the project site has no privacy policy or impressum page (404) and the GitHub profile names no location -> no flag.
// Last upstream update: substantive commits 2026-12-18 (v6.13.0, MCP v5.0.0; repo publishes tags, no releases) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'trendradar',
  name: 'TrendRadar',
  categories: ['search-deep-research', 'mcp-servers-skills'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // runs self-hosted; default AI model and web search are the cloud DeepSeek API; Ollama possible for analysis/translation
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'DeepSeek', 'OpenAI API', 'Gemini', 'MCP clients'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // collector and filter call an external or local model; no inference of its own
  stars: 64773,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'trendradar.sandev.cc',
  storeLinks: {
    web: 'https://trendradar.sandev.cc/en/',
    github: 'https://github.com/sansan0/TrendRadar',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs quick start checked 2026-12-25: `git clone` + `docker compose up -d` in docker/, or uv (`uv sync`, `uv run python -m trendradar`), or GitHub Actions from the template; push channels are set in config files or env variables; no GitHub releases or desktop installer',
  mcpSupport: true,
  tagline: {
    en: 'Self-hosted monitor that collects trending lists, RSS and web searches and pushes a digest; its AI model defaults to cloud DeepSeek',
    de: 'Selbst gehosteter Wächter, der Trendlisten, RSS und Websuchen sammelt und zustellt; als KI-Modell ist DeepSeek aus der Cloud voreingestellt',
    fr: 'Veille auto-hébergée qui collecte tendances, flux RSS et recherches web et envoie une synthèse ; l’IA par défaut est DeepSeek dans le cloud',
    ja: 'トレンド、RSS、ウェブ検索を集めて要約を配信する自前運用の監視ツール。AIの標準はクラウドのDeepSeekです',
    zh: '自建热点监控工具：汇集热榜、RSS 和联网搜索并推送摘要；AI 模型默认使用云端 DeepSeek',
    es: 'Monitor autoalojado que reúne tendencias, RSS y búsquedas web y envía un resumen; el modelo de IA por defecto es DeepSeek en la nube',
    pt: 'Monitor auto-hospedado que reúne tendências, RSS e buscas na web e envia um resumo; o modelo de IA padrão é o DeepSeek na nuvem',
    ar: 'أداة مراقبة مستضافة ذاتيًا تجمع قوائم التداول وRSS وبحث الويب وترسل ملخصًا؛ ونموذجها الافتراضي DeepSeek السحابي',
    ko: '인기 목록, RSS, 웹 검색을 모아 요약을 보내는 셀프호스팅 모니터. 기본 AI 모델은 클라우드 DeepSeek입니다',
  },
  reviewSlug: 'trendradar-review',
  pqReview: {
    date: '2026-12-25',
    version: '6.13.0',
    versionSourceUrl: 'https://github.com/sansan0/TrendRadar/tags',
  },
  verdict: 'Best for people who want a recurring, self-hosted news digest and are comfortable editing YAML; limited by a default that points AI analysis and translation at a cloud model with Chinese output, hot lists that depend on a third-party API and web search that only works with DeepSeek; not tested by PromptQuorum.',
  // Comparison attributes: only values stated by the project; a missing key = not stated, never false.
  compare: { localLlm: true, webSearch: true, ollama: true, webUi: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // commits "update TrendRadar to v6.13.0, MCP to v5.0.0"
  lastUpstreamUpdateSource: 'https://github.com/sansan0/TrendRadar/commits/master',
}
