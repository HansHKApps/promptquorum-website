// Local AI App Directory — Vortelio (metiutek/Vortelio), open-source local AI platform (LLM, image, speech, video). Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: vortelio.netlify.app (home, pricing; robots.txt 404 = no restrictions), github.com/metiutek/Vortelio (README, SIGNING.md, CHANGELOG,
// docs/lan.md, LICENSE = Apache-2.0, release v0.4.11 of 2026-12-22 with plain executables for Windows/macOS/Linux + SHA256SUMS, no Setup installer).
// Website is stale vs repo: pricing page lists credit packs (EUR) and sign-in, footer says AGPL-3.0; README and CHANGELOG 0.4.11 say no paid tier, no account, account/plans removed.
// Windows binary unsigned (SIGNING.md), SignPath planned. PyPI version (6.1.0) does not match 0.4.11, so no PyPI claim.
// HQ: no privacy policy, imprint or company name found (README: independent developer in Italy) -> hqCountry left unset, owner to decide.
// Last upstream update: 2026-12-22 (release 0.4.11) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vortelio',
  name: 'Vortelio',
  categories: ['runtimes-managers', 'general-chat-clients'],
  interfaces: ['cli', 'desktop'],
  locality: 'hybrid', // local llama.cpp/diffusers models by default; optional cloud providers with the user's own keys
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp', 'GGUF', 'Stable Diffusion', 'FLUX', 'Whisper'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free', // README: no paid tier; website pricing page still lists credit packs (stale)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 24, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'image', 'audio', 'serve'],
  url: 'vortelio.netlify.app',
  storeLinks: { web: 'https://vortelio.netlify.app/', github: 'https://github.com/metiutek/Vortelio' },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: the README installs uv first and then runs uv tool install from the GitHub repository; release v0.4.11 lists plain executables for Windows, macOS and Linux plus SHA256SUMS.txt but no Setup installer, and SIGNING.md says the Windows binary is unsigned.',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/metiutek/Vortelio/releases/tag/v0.4.11',
  pqReview: { date: '2026-12-25', version: '0.4.11', versionSourceUrl: 'https://github.com/metiutek/Vortelio/releases' },
  tagline: {
    en: 'Open-source local AI program for LLMs, images and speech with an Ollama- and OpenAI-compatible API; the Windows binary is unsigned',
    de: 'Quelloffenes lokales KI-Programm für LLMs, Bilder und Sprache mit zu Ollama und OpenAI kompatibler API; die Windows-Datei ist unsigniert',
    fr: 'Programme d’IA locale open source pour LLM, images et voix avec API compatible Ollama et OpenAI ; le binaire Windows n’est pas signé',
    ja: 'LLM・画像・音声を動かすオープンソースのローカルAIで、OllamaとOpenAI互換のAPIを備える。Windows版は未署名',
    zh: '开源本地 AI 程序，可运行大模型、图像和语音，API 兼容 Ollama 和 OpenAI；Windows 版未签名',
    es: 'Programa de IA local de código abierto para LLM, imágenes y voz con API compatible con Ollama y OpenAI; el binario de Windows no está firmado',
    pt: 'Programa de IA local de código aberto para LLMs, imagens e voz com API compatível com Ollama e OpenAI; o binário do Windows não é assinado',
    ar: 'برنامج ذكاء اصطناعي محلي مفتوح المصدر لنماذج اللغة والصور والصوت بواجهة متوافقة مع Ollama وOpenAI؛ ملف ويندوز غير موقّع',
    ko: 'LLM, 이미지, 음성을 실행하는 오픈소스 로컬 AI 프로그램으로 Ollama와 OpenAI 호환 API 제공. Windows 파일은 미서명',
  },
  compare: { openaiApi: true, headless: true, builtInEngine: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'vortelio-review',
  verdict: 'Best for terminal-comfortable users who want one open-source program for language, image and speech models with an Ollama- and OpenAI-compatible API; expect an unsigned Windows file, a uv-based setup and a website that lags the repository. PromptQuorum did not test speed or quality.',
  lastVerifiedDate: '2026-12-25',
}
