// Local AI App Directory — Alpaca (layer: desktop chat client for Ollama)
// Added 2026-11-18 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-11-18: jeffser.com/alpaca (project page: "A private AI client" — chat with local AI
// models pulled from Ollama; analyze PDFs/plain-text documents and images with vision-capable models;
// create custom models from an instruction prompt and picture; conversations saved in local SQLite3
// files; models have no direct internet access; works offline once models are downloaded; GPL-3.0,
// source public; Flathub download badge, no terminal command shown on the page itself; no privacy
// policy or imprint linked anywhere on the page — only location reference found is the informal
// footer line "Proudly created from Costa Rica", not a legal/company statement),
// github.com/Jeffser/Alpaca (README: "an Ollama client where you can manage and chat with multiple
// models", aimed at beginners; GPL-3.0 license confirmed via GitHub API; also supports OpenAI-compatible
// cloud APIs with the user's own key, naming Gemini and ChatGPT as examples; GTK4/Libadwaita/GNOME
// topics; ~1.7k stars/151 forks at time of check; main distribution channel is Flathub, with a wiki page
// covering packaging for other methods), flathub.org/apps/com.jeffser.Alpaca (listing: "A private AI
// client", version 9.2.5, Install/Manual Install options shown, no terminal command printed on the
// page, download size 714 MiB, "Free", disclaimer "not affiliated with Ollama", aarch64+x86_64, tags
// ai/ollama/llm/linux/flatpak), and the GitHub API for github.com/Jeffser/Alpaca (license GPL-3.0;
// pushed_at 2026-10-02T22:18:33Z; latest release tag 9.2.5 published 2026-08-03T14:09:48Z — the newer
// of the two, per the owner rule, is the 2026-10-02 push; checked 2026-11-18, 47 days before today →
// well under the 90-day "quiet" threshold, so the 3-month stale warning is OFF).
// Notes:
// - License: GPL-3.0, confirmed via the GitHub API license field (also stated on jeffser.com/alpaca and
//   on the Flathub listing's source-code link).
// - Maintainer: solo developer "Jeffser" (GitHub: Jeffser; Flathub developer name: Jeffry Samuel
//   Eduarte Rojas). No company name or registered address found anywhere checked.
// - No privacy policy or imprint page exists on jeffser.com/alpaca, the GitHub repo, or the Flathub
//   listing — hqCountry and hqCountrySource left unset per the owner rule (HQ is only set from a
//   privacy policy/imprint primary source, never from an informal "created from <place>" footer line).
// - locality 'hybrid': the app itself is a GTK4 desktop client, not an inference engine — it depends on
//   an Ollama (managed via the Flatpak extension, or external) or other OpenAI-compatible backend. A fully local setup (local Ollama
//   server, no cloud key) keeps everything on-device; the app also supports connecting a cloud API key
//   (e.g. Gemini, ChatGPT per the README), which is not local. Mirrors the 'hybrid' convention used for
//   other bring-your-own-backend clients that can point at either a local or remote model service.
// - engine 'both' (changed 2026-12-23, was 'external'): Alpaca itself is a client, but the Flatpak extension
//   "Ollama Instance" lets it run a managed Ollama; connecting to an external Ollama or an OpenAI-compatible
//   API also works. The hardware floor is the connected backend's, not Alpaca's own.
// - worksWith: ['Ollama', 'OpenAI API'] — Ollama is the primary, named backend (project description,
//   README, Flathub tags); the README also documents connecting any OpenAI-compatible cloud API with a
//   user-supplied key, naming Gemini and ChatGPT as examples, which is covered generically as 'OpenAI
//   API' per this directory's convention for a compatible-API field rather than a named integration.
// - Install: installer tier. Flathub is the documented primary distribution channel (jeffser.com/alpaca
//   "Download on Flathub" badge; github.com/Jeffser/Alpaca README "the main way to get Alpaca"); the
//   Flathub listing itself offers an in-browser "Install" button plus "Manual Install", which resolves
//   to the standard `flatpak install flathub com.jeffser.Alpaca` command — a one-click/app-store-style
//   install, not a terminal build. A wiki page (linked from the README) covers packaging for other
//   methods, but that is not the primary documented path. No Windows or macOS build was found on any
//   page checked — Alpaca is Linux-only (aarch64/x86_64 per the Flathub listing).
// Re-read 2026-12-23 (refresh): GitHub API (GPL-3.0, 1,677 stars, pushed_at 2026-10-02T22:18:33Z, latest
// release 9.2.5 of 2026-08-03, repo description now "Local and online AI hub"), Flathub appstream and
// summary data (9.2.5, aarch64 + x86_64, ~714 MiB download / ~2.1 GiB installed, 393,298 installs) and the
// docs at jeffser.com/alpaca (instances, tools, attachments, installation guide), README and SECURITY.md
// (only Flatpak officially supported; user data in an unencrypted SQLite3 file; no upload of user or
// usage data). New facts used to correct earlier notes: the Flatpak extension "Ollama Instance"
// (com.jeffser.Alpaca.Plugins.Ollama) adds a managed Ollama instance, so Alpaca can run Ollama itself
// and is no longer a pure client (engine 'both'); the official Flatpak bundles Whisper speech-to-text,
// Kokoro text-to-speech and a background remover (compare.voice true). Last upstream update 2026-10-02
// (push, newer than the 2026-08-03 release) = 82 days before 2026-12-23 → stale warning OFF; it crosses
// the 90-day line on 2027-01-01, so the next touch of this tile must re-read the repository.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'alpaca',
  name: 'Alpaca',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // GTK4 client for a separately-run backend: fully local with a local Ollama server, or a user-supplied cloud API key (not local)
  platforms: ['linux'],
  worksWith: ['Ollama', 'OpenAI API'], // Ollama is the named primary backend; README also documents any OpenAI-compatible cloud API with a user key (examples given: Gemini, ChatGPT)
  engine: 'both', // connects to an external Ollama / OpenAI-compatible API, or runs a managed Ollama through the Flatpak extension (docs, read 2026-12-23)
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // pure client — the hardware floor is entirely the connected Ollama/backend's, not Alpaca's own
  stars: 1677, // GitHub API, github.com/Jeffser/Alpaca, read 2026-12-23
  addedDate: '2026-11-18',
  status: 'listed',
  uses: ['chat', 'docs', 'image'],
  url: 'jeffser.com/alpaca',
  storeLinks: {
    web: 'https://jeffser.com/alpaca',
    github: 'https://github.com/Jeffser/Alpaca',
  },
  installEffort: 'installer',
  installOn: ['linux'],
  installEvidence: 'flathub.org/apps/com.jeffser.Alpaca, read 2026-11-18 and again 2026-12-23 (version 9.2.5, aarch64 and x86_64, 393,298 installs): Flathub listing with an in-browser Install button and a Manual Install option (no terminal command printed on the page itself, but the standard equivalent is `flatpak install flathub com.jeffser.Alpaca`); jeffser.com/alpaca and github.com/Jeffser/Alpaca both name Flathub as the main distribution channel. Available for aarch64 and x86_64. No Windows or macOS build found on any page read (jeffser.com, GitHub README, Flathub, 2026-12-23); SECURITY.md says only Flatpak is officially supported.',
  tagline: {
    en: 'Free, open-source (GPL-3.0) GNOME desktop chat client for Ollama and cloud APIs, installed as a Flatpak from Flathub',
    de: 'Kostenloser, quelloffener (GPL-3.0) GNOME-Desktop-Chat-Client für Ollama und Cloud-APIs, per Flatpak über Flathub installiert',
    fr: 'Client de chat de bureau GNOME gratuit et open source (GPL-3.0) pour Ollama et les API cloud, installé en Flatpak depuis Flathub',
    ja: 'OllamaとクラウドAPIに使える無料・オープンソース（GPL-3.0）のGNOMEデスクトップチャットクライアント。FlathubからFlatpakで導入',
    zh: '面向 Ollama 和云端 API 的免费开源（GPL-3.0）GNOME 桌面聊天客户端，通过 Flathub 以 Flatpak 安装',
    es: 'Cliente de chat de escritorio GNOME gratuito y de código abierto (GPL-3.0) para Ollama y APIs en la nube, instalado como Flatpak desde Flathub',
    pt: 'Cliente de chat de desktop GNOME gratuito e de código aberto (GPL-3.0) para o Ollama e APIs de nuvem, instalado como Flatpak pelo Flathub',
    ar: 'عميل محادثة مكتبي مجاني ومفتوح المصدر (GPL-3.0) لبيئة GNOME يعمل مع Ollama وواجهات API السحابية، ويُثبَّت بصيغة Flatpak من Flathub',
    ko: 'Ollama와 클라우드 API용 무료 오픈소스(GPL-3.0) GNOME 데스크톱 채팅 클라이언트로, Flathub에서 Flatpak으로 설치합니다',
  },
  // Comparison attributes (desktop-chat segment of chat-assistants), re-read 2026-12-23 from the docs at
  // jeffser.com/alpaca: builtInEngine true (managed Ollama instance via the Flatpak extension, see 'engine'
  // above); ollama and customEndpoint true; fileChat true (PDF, DOCX, PPTX, text attachments); voice true
  // (Whisper speech-to-text and Kokoro text-to-speech in the official Flatpak); mcp left unset — not
  // mentioned anywhere read.
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, fileChat: true, voice: true },
  reviewSlug: 'alpaca-review',
  pqReview: {
    date: '2026-12-23',
    version: '9.2.5',
    versionSourceUrl: 'https://flathub.org/apps/com.jeffser.Alpaca',
  },
  verdict: 'Best for Linux users who want a free, open-source (GPL-3.0), native GNOME chat client for Ollama (managed or external) or OpenAI-compatible cloud APIs; PromptQuorum found no Windows or macOS download on 23 December 2026, no stated company or HQ and no formal privacy policy, and did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-10-02', // GitHub API: repo pushed_at 2026-10-02T22:18:33Z, newer than latest release tag 9.2.5 (published 2026-08-03); read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/Jeffser/Alpaca',
}
