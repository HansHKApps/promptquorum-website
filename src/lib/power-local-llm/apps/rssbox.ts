// Local AI App Directory — RSSBox by versun (layer: self-hosted RSS translator, filter and digest reader tool)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/versun/rssbox (README, README_EN, deploy/docker-compose.yml, core/models/agent.py,
// scripts/init.py, LICENSE GPL-3.0, security advisory GHSA-6g83-8v98-rq5v, issue #90) and rssbox.app (home, install, translator,
// guide and environment-variable docs). rssbox.app/privacy is a 404 and no impressum was found, so no HQ flag.
// Last upstream update: release 2026.12.11 published 2026-12-11 (later commits are on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rssbox',
  name: 'RSSBox',
  categories: ['translation', 'summarizers'],
  interfaces: ['web'], // Django web admin served by your own deployment; no native app
  locality: 'hybrid', // self-hosted; the engine you pick decides where article text goes (Ollama / self-hosted LibreTranslate or a hosted API)
  platforms: ['web', 'selfhosted'],
  worksWith: ['OpenAI API', 'DeepL', 'LibreTranslate', 'Ollama', 'Docker', 'Redis'],
  engine: 'external', // no model is bundled
  license: 'GPL 3.0',
  price: 'free', // self-hosted open source; hosted engines bill separately
  hardware: null, // no requirement stated
  stars: 686, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'rssbox.app',
  storeLinks: {
    web: 'https://rssbox.app',
    github: 'https://github.com/versun/rssbox',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'rssbox.app install docs: download deploy/docker-compose.yml (RSSBox plus Redis) and run docker-compose up -d; a Railway one-click deploy also exists; no installer assets on GitHub Releases; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted RSS tool that translates, filters and digests feeds; works with DeepL, LibreTranslate or an OpenAI-compatible model such as Ollama',
    de: 'Selbst gehostetes RSS-Tool, das Feeds übersetzt, filtert und zusammenfasst; mit DeepL, LibreTranslate oder einem OpenAI-kompatiblen Modell wie Ollama',
    fr: 'Outil RSS auto-hébergé qui traduit, filtre et résume des flux ; avec DeepL, LibreTranslate ou un modèle compatible OpenAI comme Ollama',
    es: 'Herramienta RSS autoalojada que traduce, filtra y resume fuentes; funciona con DeepL, LibreTranslate o un modelo compatible con OpenAI como Ollama',
    pt: 'Ferramenta RSS auto-hospedada que traduz, filtra e resume feeds; funciona com DeepL, LibreTranslate ou um modelo compatível com OpenAI, como o Ollama',
    ja: 'フィードを翻訳・絞り込み・要約するセルフホスト型RSSツール。DeepL、LibreTranslate、またはOllamaなどのOpenAI互換モデルに対応',
    zh: '可自托管的 RSS 工具，翻译、过滤并汇总订阅源；支持 DeepL、LibreTranslate 或 Ollama 等 OpenAI 兼容模型',
    ar: 'أداة RSS مستضافة ذاتيًا تترجم الخلاصات وتصفّيها وتلخّصها؛ تعمل مع DeepL أو LibreTranslate أو نموذج متوافق مع OpenAI مثل Ollama',
    ko: '피드를 번역·필터링·요약하는 셀프 호스팅 RSS 도구. DeepL, LibreTranslate 또는 Ollama 같은 OpenAI 호환 모델 지원',
  },
  reviewSlug: 'rssbox-review',
  pqReview: { date: '2026-12-25', version: '2026.12.11', versionSourceUrl: 'https://github.com/versun/rssbox/releases/tag/2026.12.11' },
  // Comparison attributes from the rssbox.app docs and README on 2026-12-25; a missing key = not stated, never false.
  compare: { localEngine: true }, // translator docs: LibreTranslate "can be self-deployed"
  verdict: 'Best for people who follow foreign-language feeds and can run a Docker stack; change the default admin password and pick a local engine if article text should stay on your own machines.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-11',
  lastUpstreamUpdateSource: 'https://github.com/versun/rssbox/releases/tag/2026.12.11',
}
