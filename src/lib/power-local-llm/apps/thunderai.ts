// Local AI App Directory — ThunderAI (layer: email assistant, Thunderbird add-on, hybrid)
// Added 2026-12-24 from the owner's request (the owner's list entry is only a pointer, not a source). NOT hands-on tested.
// Facts read from primary sources on 2026-12-24: github.com/micz/ThunderAI (README, LICENSE = GPL-3.0, PRIVACY.md, CHANGELOG.md, manifest.json, releases API),
// micz.it/thunderbird-addon-thunderai (home, /privacy, /permissions, /guides/ollama and its /de /es /fr /ja versions), addons.thunderbird.net API (listing "thunderai", 5.3.0, public, requires_payment false).
// Local vs cloud (maker statements, attributed in the review): README "You can connect it to a cloud provider (ChatGPT, OpenAI, Google Gemini, Claude) or keep everything local with Ollama or an OpenAI-compatible server";
// Ollama setup guide "With a local installation your emails never leave your computer"; privacy page: Ollama "usually on your own computer. How that server handles the data depends on how it is set up"; OpenAI-compatible: "the server you configured".
// -> hybrid (the maker offers both; the user's choice decides). It has no model of its own (engine external).
// Price/licence: free, GPL-3.0 (LICENSE file starts "GNU GENERAL PUBLIC LICENSE Version 3"; README badge GPLv3; ATN listing GPL v3.0); donation optional (PayPal link on the maker's page).
// HQ: NOT set. Maker "Mic" (m@micz.it), GitHub profile location "Europe"; privacy policy, micz.it/privacy and the add-on privacy page name no operator, address, country or governing law -> left unset (owner rule: no flag when not clear).
// Last upstream update: latest release v5.3.0 on 2026-11-28 (GitHub releases, manifest 5.3.0); last commit on the default branch main 2026-12-19 (PRIVACY.md added); dev branch has merges up to 2026-12-24 -> 2026-12-19 recorded, NOT stale.
// Re-read 2027-01-01: release v5.3.1 and last commit on main 2026-12-28 (GitHub API); Thunderbird Add-ons listing still showed 5.3.0.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'thunderai',
  name: 'ThunderAI',
  categories: ['writing-email', 'summarizers'],
  interfaces: ['plugin'],
  locality: 'hybrid', // per the maker: cloud providers (ChatGPT, OpenAI, Gemini, Claude) or local with Ollama / an OpenAI-compatible server; the user picks
  platforms: ['mac', 'win', 'linux'], // add-on for Thunderbird 140.0 or later (manifest, README); the ATN file is platform "all"
  worksWith: ['Thunderbird', 'Ollama', 'LM Studio', 'OpenAI-compatible servers', 'ChatGPT', 'OpenAI API', 'Google Gemini', 'Claude API'],
  engine: 'external', // no model of its own; it sends prompts to the provider or server the user configures
  license: 'GPL-3.0',
  price: 'free', // free add-on (ATN requires_payment false); optional donation; API providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // depends on the model served by the user's Ollama/OpenAI-compatible server (the Ollama guide says only "performance depends on your hardware")
  stars: 386, // GitHub API 2026-12-24; never typed into the review
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs'],
  url: 'micz.it/thunderbird-addon-thunderai',
  storeLinks: {
    web: 'https://micz.it/thunderbird-addon-thunderai/',
    github: 'https://github.com/micz/ThunderAI',
  },
  installEffort: 'installer',
  installEvidence: 'github.com/micz/ThunderAI README checked 2026-12-24: "Install ThunderAI from the Thunderbird Add-on site, or download the last release from the release page" (thunderai-v5.3.0.xpi asset); addons.thunderbird.net listing "thunderai" public, version 5.3.0, free; a Setup Wizard runs on first start; Ollama or an OpenAI-compatible server has to be installed separately for the local option',
  tagline: {
    en: 'Thunderbird add-on that uses ChatGPT, Gemini, Claude or Ollama to reply to, summarize, translate, tag and classify email; local with Ollama or an OpenAI-compatible server, per the maker; free, GPL-3.0',
    de: 'Thunderbird-Add-on, das ChatGPT, Gemini, Claude oder Ollama nutzt, um E-Mails zu beantworten, zusammenzufassen, zu übersetzen, zu taggen und zu klassifizieren; laut Entwickler lokal mit Ollama oder einem OpenAI-kompatiblen Server; kostenlos, GPL-3.0',
    fr: 'Module complémentaire Thunderbird qui utilise ChatGPT, Gemini, Claude ou Ollama pour répondre aux e-mails, les résumer, les traduire, les étiqueter et les classer ; selon le développeur, en local avec Ollama ou un serveur compatible OpenAI ; gratuit, GPL-3.0',
    ja: 'ChatGPT・Gemini・Claude・Ollamaを使ってメールの返信・要約・翻訳・タグ付け・分類を行うThunderbirdアドオンです。開発者によると、OllamaまたはOpenAI互換サーバーでローカル利用も可能です。無料、GPL-3.0',
    zh: 'Thunderbird 附加组件，使用 ChatGPT、Gemini、Claude 或 Ollama 回复、总结、翻译、打标签和分类邮件；据开发者称，可搭配 Ollama 或兼容 OpenAI 的服务器在本地使用；免费，GPL-3.0',
    es: 'Complemento de Thunderbird que usa ChatGPT, Gemini, Claude u Ollama para responder, resumir, traducir, etiquetar y clasificar correos; según el desarrollador, puede ser local con Ollama o un servidor compatible con OpenAI; gratis, GPL-3.0',
    pt: 'Complemento do Thunderbird que usa ChatGPT, Gemini, Claude ou Ollama para responder, resumir, traduzir, etiquetar e classificar e-mails; segundo o desenvolvedor, pode ser local com Ollama ou um servidor compatível com OpenAI; grátis, GPL-3.0',
    ar: 'إضافة لـ Thunderbird تستخدم ChatGPT أو Gemini أو Claude أو Ollama للرد على البريد وتلخيصه وترجمته ووسمه وتصنيفه؛ ووفق المطوّر يمكن تشغيلها محليًا مع Ollama أو خادم متوافق مع OpenAI؛ مجانية، GPL-3.0',
    ko: 'ChatGPT, Gemini, Claude 또는 Ollama로 이메일 답장·요약·번역·태그 지정·분류를 하는 Thunderbird 부가 기능으로, 개발자에 따르면 Ollama 또는 OpenAI 호환 서버로 로컬 사용도 가능합니다. 무료, GPL-3.0',
  },
  reviewSlug: 'thunderai-review',
  pqReview: {
    date: '2027-01-01',
    version: '5.3.1',
    versionSourceUrl: 'https://github.com/micz/ThunderAI/releases/tag/v5.3.1',
  },
  verdict: 'Best for Thunderbird users who want AI help with email and are willing to pick a provider: a local Ollama or OpenAI-compatible server if you want mail to stay on your own machine, according to the maker, or a cloud provider if you do not; limited by the fact that the add-on has no model of its own, that cloud options send email content to that provider, and that behaviour is not hands-on tested by PromptQuorum.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { emailTools: true, summarize: true, ollama: true, customEndpoint: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-28', // release v5.3.1 and last commit on main, GitHub API read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/micz/ThunderAI/commits/main',
}
