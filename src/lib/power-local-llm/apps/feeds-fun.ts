// Local AI App Directory — Feeds Fun (layer: self-hosted news reader with LLM tagging, Notes & knowledge)
// Added 2026-12-24 per the owner's list of open-source apps with 100-499 stars (the list is a pointer only; every fact below was read from primary sources on 2026-12-24).
// Primary sources: feeds.fun (the hosted site; its terms, privacy policy, imprint and "How we use AI" pages are rendered by the site's own JavaScript at /terms, /privacy, /impressum, /how-we-use-ai),
// feeds.fun/blog (monthly recaps), github.com/Tiendil/feeds.fun (README, LICENSE, CHANGELOG.md, docs/examples/single-user, docs/examples/third-party-models, GitHub API),
// pypi.org/project/ffun, hub.docker.com/r/tiendil/feeds-fun-backend.
// Maker: Aliaksei Yaletski ("Tiendil"), an individual developer; the imprint on feeds.fun names Hamburg, Germany, and the terms are governed by German law with Hamburg courts.
// Licence: the LICENSE file in the repository is the BSD 3-Clause text (the GitHub API reports "Other / NOASSERTION" only because the file ends with a pointer to ATTRIBUTION.md).
// Latest tagged release: release-1.29.4 (2026-10-22; the repository has tags and PyPI/Docker Hub packages but no GitHub "Releases" entries). The default branch (main) received commits on 2026-12-23 (GitHub API),
// which is the date used below; the maker's November 2026 recap says no release was made that month.
// LLM use: per the README and the "How we use AI" page the hosted site tags entries with models from OpenAI and Google using API keys the user enters; the self-hosted example config uses the OpenAI model "gpt-4o-mini-2024-07-18";
// the maker's third-party-models example points Feeds Fun at an OpenAI-compatible server (LM Studio with mistralai/ministral-3-3b) on the same machine.
// Not tested hands-on by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'feeds-fun',
  name: 'Feeds Fun',
  categories: ['notes-integrations'],
  interfaces: ['web'], // browser UI served by the maker's hosted site or by your own Docker deployment; the repo lists no native app
  locality: 'hybrid', // the maker's README: "Self-hosted, if it is your way"; tagging goes to OpenAI or Google models by default using your own API key, or to a local OpenAI-compatible server you point it at (maker's LM Studio example)
  platforms: ['web', 'selfhosted'], // hosted site feeds.fun plus the documented Docker Compose deployment (images tiendil/feeds-fun-backend and tiendil/feeds-fun-frontend-data on Docker Hub), checked 2026-12-24
  worksWith: ['OpenAI API', 'Google Gemini API', 'LM Studio', 'PostgreSQL'],
  engine: 'external', // no model is bundled; tags come from the provider or server you configure
  license: 'BSD-3-Clause', // LICENSE file in github.com/Tiendil/feeds.fun, read 2026-12-24
  price: 'free', // README: the hosted site "is free" and self-hosting is free; LLM tagging uses your own OpenAI or Gemini key, billed by that provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // the docs give no memory figure; a local model's needs depend on the model you load
  stars: 403, // github.com/Tiendil/feeds.fun, GitHub API 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs'],
  url: 'feeds.fun',
  storeLinks: {
    web: 'https://feeds.fun',
    github: 'https://github.com/Tiendil/feeds.fun',
  },
  installEffort: 'hosted',
  installEvidence: 'feeds.fun: open the hosted site, sign in and enter your own OpenAI or Gemini API key for tag generation (README: "Just do not forget to set up your OpenAI or Gemini API key"); the self-hosted path is separate: git clone, then docker compose up -d in docs/examples/single-user (PostgreSQL, API, workers and a Caddy front end), per the README and that example, checked 2026-12-24; no installer or binary on GitHub, only tags',
  tagline: {
    en: 'Open-source news reader that tags feed entries with an LLM and scores them with your own rules, on a hosted site or self-hosted with Docker',
    de: 'Open-Source-Newsreader, der Feed-Einträge mit einem LLM verschlagwortet und nach Ihren eigenen Regeln bewertet, als gehostete Seite oder selbst gehostet mit Docker',
    fr: "Lecteur d'actualités open source qui étiquette les entrées de flux avec un LLM et les note selon vos propres règles, sur un site hébergé ou en auto-hébergement avec Docker",
    ja: 'フィードの記事をLLMでタグ付けし、独自のルールでスコアを付けるオープンソースのニュースリーダー。ホスト型サイトでもDockerでのセルフホストでも利用可能',
    zh: '开源新闻阅读器，用大语言模型为订阅条目打标签，并按你自己的规则打分，可使用托管网站或用 Docker 自托管',
    es: 'Lector de noticias de código abierto que etiqueta las entradas de los feeds con un LLM y las puntúa con tus propias reglas, en un sitio alojado o autoalojado con Docker',
    pt: 'Leitor de notícias de código aberto que marca as entradas dos feeds com um LLM e as pontua com suas próprias regras, em um site hospedado ou auto-hospedado com Docker',
    ar: 'قارئ أخبار مفتوح المصدر يضع وسومًا على مدخلات الخلاصات باستخدام نموذج لغوي كبير ويقيّمها وفق قواعدك الخاصة، عبر موقع مستضاف أو باستضافة ذاتية بواسطة Docker',
    ko: 'LLM으로 피드 항목에 태그를 붙이고 사용자가 정한 규칙으로 점수를 매기는 오픈소스 뉴스 리더로, 호스팅 사이트 또는 Docker 셀프호스팅으로 사용할 수 있습니다',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://feeds.fun/impressum', // imprint names a Hamburg, Germany address for the maker; terms (https://feeds.fun/terms) are governed by German law with Hamburg courts; read 2026-12-24
  reviewSlug: 'feeds-fun-review',
  // Comparison attributes: verified against the maker's README and third-party-models example on 2026-12-24; a missing key = not stated there, never false.
  compare: { localLlm: true },
  pqReview: {
    date: '2026-12-24',
    version: '1.29.4',
    versionSourceUrl: 'https://github.com/Tiendil/feeds.fun/blob/main/CHANGELOG.md',
  },
  verdict: 'Best for people who follow many feeds and want LLM tags plus their own scoring rules, on the maker\'s hosted site or their own Docker server; limited by default tagging through OpenAI or Google models with your own API key, a local-model route the maker documents with an OpenAI-compatible server, and tag quality PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: latest commit on main 2026-12-23T18:51:41Z; latest tag release-1.29.4 (2026-10-22), which is also the newest PyPI and Docker Hub version
  lastUpstreamUpdateSource: 'https://github.com/Tiendil/feeds.fun',
}
