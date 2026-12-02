// Blorple Review (formerly PocketLLM Lite): Local-First AI Chat App for Android
// Slug: blorple-review
// Companion to: pocketpal-ai-review, maid-review, local-llm-chat-assistants-compared
// Sources: www.blorple.app, github.com/blorpleapp/blorple (README, AUTHORS.md, SECURITY.md, docs/*) and GitHub release v1.0.61
// (published 2026-11-30), checked 2026-12-01 after corrections from the maintainer (Prashant C) — no hands-on testing. Conflicts: README and
// KNOWN_LIMITATIONS still say debug-signed; SECURITY.md and the v1.0.60 notes disagree on whether Android 7/8 needs a reinstall.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-en.webp',
    title: 'Blorple Review (formerly PocketLLM Lite): Local-First AI Chat App for Android',
    seoTitle: 'Blorple (formerly PocketLLM Lite): Android Local AI Review',
    intro:
      "Blorple is a free, MIT-licensed Android chat app that runs GGUF models on the phone or connects to your own Ollama or OpenAI-compatible server. It is created and maintained by Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug)); the code lives in the [blorpleapp GitHub organisation](https://github.com/blorpleapp/blorple) and the product has its own site at [www.blorple.app](https://www.blorple.app). This review is based on that site, GitHub release v1.0.61 and the repository documents, checked on 1 December 2026 after the maintainer sent PromptQuorum corrections; PromptQuorum has not installed or tested the app. Blorple was renamed from PocketLLM Lite on 2 December 2026; the maintainer says it is the same app, code and developer, and the old website and GitHub addresses redirect. The reviewed version is 1.0.61; version 1.0.63, released on 2 December 2026, is newer, was not reviewed and, according to the project, still shows the name PocketLLM Lite inside the app.",
    metaDescription:
      "Blorple review: free, MIT-licensed Android app that runs GGUF models on the phone or uses your Ollama server. Untested; sources checked.",
    twitterDescription:
      "Blorple review: a local-first Android chat app, on-device or via your own server. Free and MIT-licensed; what the sources confirm and what they do not.",
    audience:
      'Android users and tinkerers who want a local-first chat and document app and need to know what the project documents, what it admits is unverified and what it costs.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blorple review',
    targetKeywords: [
      'pocketllm lite review',
      'blorple android',
      'pocketllm lite android',
      'local ai chat app android',
      'offline llm app android',
      'android ollama client',
      'open source android llm app',
      'on-device llm android apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple (version 1.0.61, released on 30 November 2026) is a free, open-source Android chat app that runs models on the phone or on a server you control.** On-device inference runs GGUF models through llama.cpp, and since v1.0.60 the APKs are signed with a production key; the release notes say v1.0.61 was not tested on a physical phone.",
    quickAnswerTop: {
      en: {
        question: 'Does Blorple run AI models on the phone itself?',
        answer:
          "Per the project, yes: GGUF models run through llama.cpp in the arm64-v8a APK and in the x86_64 build used for emulators. The maintainer reports on-device speeds from one phone, a Pixel 10, measured before v1.0.61. The 32-bit armeabi-v7a build works only through a server such as Ollama.",
        bullets: [
          'Chat keeps history, branches, personas and per-chat system prompts.',
          'PDF, TXT, Markdown and CSV files can be searched by keyword, semantic or hybrid retrieval.',
          'Strict Offline Mode blocks the app\'s non-loopback traffic, and an audit log lists network destinations.',
          'A web edition runs in the browser against your own Ollama or OpenAI-compatible endpoint.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Blorple?', anchor: 'what-is-blorple' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Data Flow and Privacy', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple is an MIT-licensed Android app that chats with models running on the phone or on your own Ollama or OpenAI-compatible server.' },
  { type: 'plain-terms', text: 'You install an APK from GitHub, download a small model into the app or point it at a server at home, and then chat or ask questions about your own documents without an account.' },
],
        items: ["Maintenance: version 1.0.61 was released on 30 November 2026, so no stale-project warning applies.","Cost: free, with no account, and per the README no ads or analytics SDKs.","Runtimes: GGUF models on the phone through llama.cpp, an Ollama server or any OpenAI-compatible endpoint; older Cactus bundles still load.","Signing: since v1.0.60 the APKs are signed with a production key; releases up to v1.0.58 used a debug certificate.","Maker: Prashant C, who is named as creator and lead maintainer."],
        callouts: [
  { type: 'note', text: "This review is based on the project's website, GitHub release v1.0.61 and repository documents, checked on 1 December 2026, after corrections from the maintainer. PromptQuorum has not installed or tested the app, so speed, answer quality and stability are not assessed." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'What Is Blorple?',
        content: [
  "**Blorple is a local-first AI workspace for Android, built with Flutter, with a companion web edition.** The project describes it as an app where chats, documents, memories and models stay under the user's control; the GitHub repository was created on 9 December 2025, and the AUTHORS file names Prashant C as creator and lead maintainer.",
  "It separates the app from the inference backend and offers three routes: GGUF models on the phone through llama.cpp (via the llamadart package), an Ollama server on loopback or a trusted local network, and any configurable OpenAI-compatible endpoint.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
  '**Blorple is distributed as APK files on GitHub Releases, plus a browser edition; no store listing is linked and no iOS app is offered.**',
],
        columns: ['Option', 'How to get it'],
        rows: [
  { 'Option': 'Android, most phones', 'How to get it': "[arm64-v8a APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), about 161 MB, includes on-device inference" },
  { 'Option': 'Android, older or x86', 'How to get it': "[armeabi-v7a and x86_64 APKs](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61); the 32-bit armeabi-v7a build has no on-device inference, while x86_64 includes llama.cpp and is meant for emulators" },
  { 'Option': 'Web edition', 'How to get it': '[Open the web app](https://www.blorple.app/#/app); needs your own Ollama or OpenAI-compatible endpoint' },
  { 'Option': 'Website', 'How to get it': '[www.blorple.app](https://www.blorple.app)' },
  { 'Option': 'Source code', 'How to get it': '[GitHub repository](https://github.com/blorpleapp/blorple), MIT license' },
],
        note: "Version reviewed: 1.0.61, published on 30 November 2026 with a SHA256SUMS file; Android 7.0 (API 24) or newer is required. Since v1.0.60 the APKs are signed with a production key, certificate SHA-256 C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64, as published in [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). If you have a build up to v1.0.58 on Android 7 or 8, back up first: SECURITY.md says an uninstall is needed there, while the v1.0.60 release notes say it updates in place. The README and known-limitations file still carry older debug-signing wording. Installing needs permission for unknown sources. According to the README, a 0.6B to 1.7B model at Q4 is roughly a 0.4 to 1.2 GB download.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
  '**The steps follow the project\'s own five-minute quick start; PromptQuorum has not run them.**',
],
        numberedItems: [
  {
    title: 'Install the APK',
    whyItMatters: "Download the arm64-v8a file from the release page, compare it with SHA256SUMS.txt, check the signing certificate against SECURITY.md and install it.",
  },
  {
    title: 'Finish onboarding',
    whyItMatters: 'Choose your network permissions; update checks and online model browsing are optional.',
  },
  {
    title: 'Pick a runtime',
    whyItMatters: 'Download a small catalog model for on-device use, or enter the URL of an Ollama or OpenAI-compatible server in settings.',
  },
  {
    title: 'Chat or import documents',
    whyItMatters: 'Per the README, the selected model produces every answer, and the app says so when a prerequisite is missing instead of faking a reply.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
  '**Every item below comes from the README or the release notes; none has been independently tested.**',
],
        items: ["**Chat workspace.** Streaming chat with history, branches, tags, personas, prompts, skills and per-chat system prompts.","**Models.** A starter catalog of GGUF models ranked by device memory, Hugging Face search and import of local .gguf files.","**Web search.** Works without an API key through DuckDuckGo, Wikipedia and arXiv, or with your own providers such as Tavily, Brave, Exa or a self-hosted SearXNG server; the v1.0.60 notes say providers that need a key were tested only with simulated responses.","**Tools and reasoning.** Per v1.0.61, each message is checked first, tools are offered only when a message asks for them, and reasoning models think only on harder questions within a 512-token budget.","**Documents, voice and developer features.** PDF, TXT, Markdown and CSV search with source references, local memories, Whisper transcription, text-to-speech, Android OCR for Latin text, Prompt Lab, benchmarks and an OpenAI-compatible server bound to loopback by default."],
        note: "Version 1.0.61 was verified on an Android emulator with Qwen3 0.6B, not on a physical phone. The README lists interface options for English, Spanish, Hindi, Japanese, Korean and Chinese on core screens; other settings stay in English and the non-English text is marked unreviewed.",
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
  '**The README says chats, documents, indexes and memories stay in the app sandbox, on-device inference sends nothing out, and no ads, analytics or tracking SDKs are included.** A regression test in the repository is said to fail the build if such SDKs appear.',
  "Network use is meant to be explicit: model discovery and downloads, update checks, web search, page reading and remote runtimes you configure contact their displayed destinations. Strict Offline Mode blocks non-loopback traffic from the app, an audit log lists destinations, and backups use AES-256-GCM with a password-derived key. A prompt sent to an Ollama or OpenAI-compatible server leaves the phone for that server, and a web search query goes to the search provider used.",
],
        callouts: [
  { type: 'note', text: "Strict Offline is an application-level boundary, not a device firewall, and the security file warns that the optional in-app API server has no TLS or CORS allowlist, so it belongs on loopback or a trusted network. These are the project's own statements; PromptQuorum has not inspected network traffic." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
  '**Android users who already run Ollama** and want a phone client with document search and an audit log.',
  '**Tinkerers who want an MIT-licensed codebase** they can read, build with Flutter and adapt.',
  "**People curious about on-device models** who accept a sideloaded app with speed figures from only one phone.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: ["**On-device performance.** The only phone figures are the maintainer's own, from a Pixel 10 (Tensor G5, 12 GB), CPU only, on 26 November 2026: medians of about 15 to 28 tokens per second across five models of 360M to 1.7B parameters. No other phone has been measured.","**Current release.** The v1.0.61 notes report testing on an emulator only.","**Documentation lag.** The README and known-limitations file still describe debug-signed builds, and the README table names only Tavily for web search; this review follows the newer release notes and SECURITY.md.","**Older components.** The known-limitations file says the Cactus Flutter package, kept for older model bundles and Whisper transcription, was archived upstream as of July 2026.","**Privacy and quality.** The no-tracking claim, the audit log and backup encryption were not inspected, the signing certificate was not checked against a downloaded APK, and answer quality was not assessed."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
  { 'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)', 'Platforms': 'iOS, Android', 'Price / license': 'Free / MIT', 'Key difference': 'Lists App Store and Google Play versions' },
  { 'App': '[Maid](/power-local-llm/maid-review)', 'Platforms': 'Android, iOS', 'Price / license': 'Free / MIT', 'Key difference': 'Open-source Flutter app that also works with Ollama and OpenAI-compatible APIs' },
  { 'App': '[MLC Chat](/power-local-llm/mlc-chat-review)', 'Platforms': 'iOS, Android', 'Price / license': 'Free / Apache 2.0', 'Key difference': 'Cross-platform mobile runtime built on MLC LLM' },
],
        note: 'These are the nearest mobile chat reviews on PromptQuorum; confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
  {
    q: 'What does the web edition do?',
    a: 'It is a Next.js browser version that keeps its data in IndexedDB and talks to an Ollama or OpenAI-compatible endpoint you control; the README says it does not include the Android on-device runtime.',
  },
  {
    q: 'Which APK should I download?',
    a: "Use arm64-v8a for most phones from 2017 onward. x86_64 is meant for emulators and includes llama.cpp; the 32-bit armeabi-v7a build has no on-device inference.",
  },
  {
    q: 'Does it work without internet?',
    a: 'The project says on-device chat needs no network once a model is installed, and Strict Offline Mode can block the app\'s own non-loopback traffic; the first model download and web search do need a connection.',
  },
  {
    q: 'Is the app available in other languages?',
    a: "Partly. The README says the language picker covers English, Spanish, Hindi, Japanese, Korean and Chinese on core screens, other settings stay in English and the non-English text is unreviewed.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
  "Blorple is an actively updated, MIT-licensed way to put a documented local-first chat and document workspace on an Android phone, with a clear choice between GGUF models on the device and your own server. It now has a named maintainer and production-signed APKs. It is still distributed outside Google Play, its speed figures come from one phone and the maintainer's own tests, and v1.0.61 was checked only on an emulator. It suits Android users who are comfortable sideloading an APK and testing it themselves; anyone who needs a store-distributed app with performance verified on their own kind of phone should wait.",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: ["[Blorple website](https://www.blorple.app) — features, privacy policy, FAQ, benchmarks and changelog, checked 1 December 2026.","[Blorple v1.0.61 release](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — APK list and verification notes, published 30 November 2026.","[Blorple repository](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [device compatibility](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) and [known limitations](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md), checked 1 December 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
  '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
  '[Maid Review](/power-local-llm/maid-review) — an open-source Flutter app for local and remote models.',
  '[Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — the category comparison this review belongs to.',
  '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Blorple Review (formerly PocketLLM Lite): Local-First AI Chat App for Android',
      description:
        "Blorple review: a free, MIT-licensed Android chat app that runs GGUF models on the phone or uses your own Ollama or OpenAI-compatible server. Requirements, privacy and what the sources leave unconfirmed.",
      url: 'https://www.promptquorum.com/power-local-llm/blorple-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: "2026-12-02",
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Android users and developers evaluating a local-first AI chat app' },
      about: [
        { '@type': 'Thing', name: 'Blorple' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'Android' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/blorple-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Blorple Review', item: 'https://www.promptquorum.com/power-local-llm/blorple-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-de.webp',
    title: 'Blorple im Test (früher PocketLLM Lite): Lokale KI-Chat-App für Android',
    seoTitle: 'Blorple im Test (früher PocketLLM Lite): Lokale KI-Chat-App für Android',
    intro:
      "Blorple ist eine kostenlose Android-Chat-App unter MIT-Lizenz, die GGUF-Modelle auf dem Telefon ausführt oder sich mit Ihrem eigenen Ollama- oder OpenAI-kompatiblen Server verbindet. Entwickelt und gepflegt wird sie von Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug)); der Code liegt in der [GitHub-Organisation blorpleapp](https://github.com/blorpleapp/blorple), und die Website ist [www.blorple.app](https://www.blorple.app). Diese Rezension stützt sich auf die Website, die GitHub-Version v1.0.61 und die Dokumente im Repository, geprüft am 1. Dezember 2026, nachdem der Maintainer PromptQuorum Korrekturen geschickt hatte; PromptQuorum hat die App weder installiert noch getestet. Blorple hieß bis zum 2. Dezember 2026 PocketLLM Lite; laut Entwickler sind App, Code und Entwickler gleich geblieben, und die alten Website- und GitHub-Adressen leiten weiter. Geprüft wurde Version 1.0.61; die neuere Version 1.0.63 vom 2. Dezember 2026 wurde nicht geprüft und zeigt in der App laut Projekt noch den Namen PocketLLM Lite.",
    metaDescription:
      "Blorple im Test: kostenlose Android-App (MIT), die GGUF-Modelle auf dem Telefon ausführt oder Ihren Ollama-Server nutzt. Ungetestet.",
    twitterDescription:
      "Blorple im Test: lokale Android-Chat-App, auf dem Gerät oder über Ihren eigenen Server. Gratis, MIT-Lizenz; was die Quellen bestätigen und was nicht.",
    audience:
      'Android-Nutzer und Tüftler, die eine lokale Chat- und Dokument-App suchen und wissen müssen, was das Projekt dokumentiert, was es selbst als ungeprüft einräumt und was es kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blorple Test',
    targetKeywords: [
      'pocketllm lite test',
      'blorple android',
      'pocketllm lite android',
      'lokale ki chat app android',
      'offline llm app android',
      'ollama client android',
      'open source llm app android',
      'on-device llm android apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple (Version 1.0.61, veröffentlicht am 30. November 2026) ist eine kostenlose Open-Source-Chat-App für Android, die Modelle auf dem Telefon oder auf einem Server unter Ihrer Kontrolle ausführt.** Auf dem Gerät laufen GGUF-Modelle über llama.cpp, und seit v1.0.60 sind die APKs mit einem Produktionsschlüssel signiert; laut Versionshinweisen wurde v1.0.61 nicht auf einem echten Telefon getestet.",
    quickAnswerTop: {
      de: {
        question: 'Führt Blorple KI-Modelle auf dem Telefon selbst aus?',
        answer:
          "Laut Projekt ja: GGUF-Modelle laufen über llama.cpp in der APK für arm64-v8a und im x86_64-Build für Emulatoren. Der Maintainer nennt Geschwindigkeiten von nur einem Telefon, einem Pixel 10, gemessen vor v1.0.61. Der 32-Bit-Build armeabi-v7a funktioniert nur über einen Server wie Ollama.",
        bullets: [
          'Der Chat bietet Verlauf, Verzweigungen, Personas und Systemprompts pro Chat.',
          'PDF-, TXT-, Markdown- und CSV-Dateien lassen sich per Stichwort-, semantischer oder hybrider Suche durchsuchen.',
          'Der Strict-Offline-Modus blockiert den Netzwerkverkehr der App außerhalb von Loopback, ein Protokoll listet die Netzwerkziele.',
          'Eine Web-Edition läuft im Browser mit Ihrem eigenen Ollama- oder OpenAI-kompatiblen Endpunkt.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Blorple?', anchor: 'what-is-blorple' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenfluss und Datenschutz', anchor: 'privacy' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple ist eine Android-App unter MIT-Lizenz, die mit Modellen chattet, die auf dem Telefon oder auf Ihrem eigenen Ollama- oder OpenAI-kompatiblen Server laufen.' },
  { type: 'plain-terms', text: 'Sie installieren eine APK von GitHub, laden ein kleines Modell in die App oder verweisen auf einen Server zu Hause und chatten dann oder stellen Fragen zu Ihren eigenen Dokumenten, ohne Konto.' },
],
        items: ["Pflege: Version 1.0.61 erschien am 30. November 2026; ein Warnhinweis auf ein verwaistes Projekt entfällt.","Kosten: kostenlos, ohne Konto und laut README ohne Werbung oder Analyse-SDKs.","Laufzeiten: GGUF-Modelle auf dem Telefon über llama.cpp, ein Ollama-Server oder ein beliebiger OpenAI-kompatibler Endpunkt; ältere Cactus-Pakete laden weiterhin.","Signatur: Seit v1.0.60 sind die APKs mit einem Produktionsschlüssel signiert; Versionen bis v1.0.58 nutzten ein Debug-Zertifikat.","Hersteller: Prashant C, laut Projekt Urheber und leitender Maintainer."],
        callouts: [
  { type: 'note', text: "Diese Rezension stützt sich auf die Website des Projekts, die GitHub-Version v1.0.61 und Dokumente im Repository, geprüft am 1. Dezember 2026 nach Korrekturen des Maintainers. PromptQuorum hat die App weder installiert noch getestet; Geschwindigkeit, Antwortqualität und Stabilität sind daher nicht bewertet." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'Was ist Blorple?',
        content: [
  "**Blorple ist ein lokal ausgerichteter KI-Arbeitsbereich für Android, mit Flutter entwickelt und ergänzt durch eine Web-Edition.** Das Projekt beschreibt die App als Ort, an dem Chats, Dokumente, Erinnerungen und Modelle unter der Kontrolle der Nutzer bleiben; das GitHub-Repository wurde am 9. Dezember 2025 angelegt, und die Datei AUTHORS nennt Prashant C als Urheber und leitenden Maintainer.",
  "Die App trennt sich vom Inferenz-Backend und bietet drei Wege: GGUF-Modelle auf dem Telefon über llama.cpp (per Paket llamadart), einen Ollama-Server per Loopback oder in einem vertrauenswürdigen lokalen Netz sowie einen frei konfigurierbaren OpenAI-kompatiblen Endpunkt.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
  '**Blorple wird als APK-Datei über GitHub Releases verteilt, dazu gibt es eine Browser-Edition; ein Store-Eintrag ist nicht verlinkt, und eine iOS-App gibt es nicht.**',
],
        columns: ['Option', 'Bezug'],
        rows: [
  { 'Option': 'Android, die meisten Telefone', 'Bezug': "[APK für arm64-v8a](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), rund 161 MB, mit Inferenz auf dem Gerät" },
  { 'Option': 'Android, ältere Geräte oder x86', 'Bezug': "[APKs für armeabi-v7a und x86_64](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61); der 32-Bit-Build armeabi-v7a hat keine Inferenz auf dem Gerät, x86_64 enthält llama.cpp und ist für Emulatoren gedacht" },
  { 'Option': 'Web-Edition', 'Bezug': '[Web-App öffnen](https://www.blorple.app/#/app); braucht Ihren eigenen Ollama- oder OpenAI-kompatiblen Endpunkt' },
  { 'Option': 'Website', 'Bezug': '[www.blorple.app](https://www.blorple.app)' },
  { 'Option': 'Quellcode', 'Bezug': '[GitHub-Repository](https://github.com/blorpleapp/blorple), MIT-Lizenz' },
],
        note: "Geprüfte Version: 1.0.61, veröffentlicht am 30. November 2026 mit einer Datei SHA256SUMS; erforderlich ist Android 7.0 (API 24) oder neuer. Seit v1.0.60 sind die APKs mit einem Produktionsschlüssel signiert, Zertifikat-SHA-256 C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64, veröffentlicht in [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). Wer auf Android 7 oder 8 eine Version bis v1.0.58 nutzt, sollte zuerst sichern: Laut SECURITY.md ist dort eine Deinstallation nötig, laut den Versionshinweisen zu v1.0.60 gelingt das Update direkt. README und Datei zu bekannten Einschränkungen enthalten noch ältere Angaben zur Debug-Signatur. Die Installation verlangt die Erlaubnis für unbekannte Quellen. Laut README ist ein Modell mit 0,6 bis 1,7 Mrd. Parametern bei Q4 ein Download von etwa 0,4 bis 1,2 GB.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
  '**Die Schritte folgen dem Fünf-Minuten-Schnellstart des Projekts; PromptQuorum hat sie nicht ausgeführt.**',
],
        numberedItems: [
  {
    title: 'APK installieren',
    whyItMatters: "Laden Sie die Datei für arm64-v8a von der Release-Seite herunter, vergleichen Sie sie mit SHA256SUMS.txt, prüfen Sie das Signaturzertifikat anhand von SECURITY.md und installieren Sie sie.",
  },
  {
    title: 'Einrichtung abschließen',
    whyItMatters: 'Legen Sie Ihre Netzwerkberechtigungen fest; Update-Prüfungen und die Online-Modellsuche sind optional.',
  },
  {
    title: 'Laufzeit wählen',
    whyItMatters: 'Laden Sie ein kleines Katalogmodell für den Betrieb auf dem Gerät herunter oder tragen Sie in den Einstellungen die URL eines Ollama- oder OpenAI-kompatiblen Servers ein.',
  },
  {
    title: 'Chatten oder Dokumente importieren',
    whyItMatters: 'Laut README erzeugt das gewählte Modell jede Antwort, und die App weist darauf hin, wenn eine Voraussetzung fehlt, statt eine Antwort vorzutäuschen.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
  '**Jeder Punkt stammt aus der README oder den Versionshinweisen; keiner wurde unabhängig getestet.**',
],
        items: ["**Chat-Arbeitsbereich.** Streaming-Chat mit Verlauf, Verzweigungen, Tags, Personas, Prompts, Skills und Systemprompts pro Chat.","**Modelle.** Ein Startkatalog mit GGUF-Modellen, sortiert nach Gerätespeicher, Suche auf Hugging Face und Import lokaler .gguf-Dateien.","**Websuche.** Funktioniert ohne API-Schlüssel über DuckDuckGo, Wikipedia und arXiv oder mit eigenen Anbietern wie Tavily, Brave, Exa oder einem selbst betriebenen SearXNG-Server; laut den Hinweisen zu v1.0.60 wurden Anbieter mit Schlüsselpflicht nur mit simulierten Antworten getestet.","**Werkzeuge und Reasoning.** Laut v1.0.61 wird jede Nachricht zuerst geprüft, Werkzeuge werden nur angeboten, wenn eine Nachricht sie verlangt, und Reasoning-Modelle denken nur bei schwierigeren Fragen innerhalb eines Budgets von 512 Token nach.","**Dokumente, Sprache und Entwicklerfunktionen.** Suche in PDF, TXT, Markdown und CSV mit Quellenangaben, lokale Erinnerungen, Whisper-Transkription, Sprachausgabe, Android-OCR für lateinische Schrift, Prompt Lab, Benchmarks und ein OpenAI-kompatibler Server, standardmäßig nur an Loopback gebunden."],
        note: "Version 1.0.61 wurde auf einem Android-Emulator mit Qwen3 0.6B geprüft, nicht auf einem echten Telefon. Laut README gibt es für die wichtigsten Ansichten Englisch, Spanisch, Hindi, Japanisch, Koreanisch und Chinesisch; übrige Einstellungen bleiben englisch, und die nicht englischen Texte gelten als ungeprüft.",
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
  '**Laut README bleiben Chats, Dokumente, Indizes und Erinnerungen in der App-Sandbox, die Inferenz auf dem Gerät sendet nichts nach außen, und es sind keine Werbe-, Analyse- oder Tracking-SDKs enthalten.** Ein Regressionstest im Repository soll den Build scheitern lassen, falls solche SDKs auftauchen.',
  "Netzwerkzugriffe sollen ausdrücklich erfolgen: Modellsuche und Downloads, Update-Prüfungen, Websuche, das Lesen von Webseiten und von Ihnen konfigurierte entfernte Laufzeiten kontaktieren die angezeigten Ziele. Der Strict-Offline-Modus blockiert Datenverkehr der App außerhalb von Loopback, ein Protokoll listet die Ziele, und Backups nutzen AES-256-GCM mit einem aus dem Passwort abgeleiteten Schlüssel. Ein Prompt an einen Ollama- oder OpenAI-kompatiblen Server verlässt das Telefon in Richtung dieses Servers, eine Suchanfrage geht an den genutzten Suchanbieter.",
],
        callouts: [
  { type: 'note', text: "Strict Offline ist eine Grenze auf Anwendungsebene und keine Geräte-Firewall, und laut Sicherheitsdatei hat der optionale API-Server in der App weder TLS noch eine CORS-Freigabeliste; er gehört daher an Loopback oder in ein vertrauenswürdiges Netz. Das sind Aussagen des Projekts selbst; PromptQuorum hat den Netzwerkverkehr nicht untersucht." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
  '**Android-Nutzer, die bereits Ollama betreiben** und einen Client für das Telefon mit Dokumentensuche und Protokoll wollen.',
  '**Tüftler, die eine Codebasis unter MIT-Lizenz möchten**, die sie lesen, mit Flutter bauen und anpassen können.',
  "**Neugierige auf Modelle direkt auf dem Gerät**, die eine nachinstallierte App mit Geschwindigkeitswerten von nur einem Telefon in Kauf nehmen.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: ["**Leistung auf dem Gerät.** Die einzigen Telefonwerte stammen vom Maintainer selbst, von einem Pixel 10 (Tensor G5, 12 GB), nur CPU, am 26. November 2026: Mediane von etwa 15 bis 28 Token pro Sekunde bei fünf Modellen mit 360 Mio. bis 1,7 Mrd. Parametern. Kein anderes Telefon wurde gemessen.","**Aktuelle Version.** Die Hinweise zu v1.0.61 nennen nur Tests auf einem Emulator.","**Veraltete Dokumentation.** README und Datei zu bekannten Einschränkungen beschreiben noch debug-signierte Builds, und die README-Tabelle nennt für die Websuche nur Tavily; diese Rezension folgt den neueren Versionshinweisen und SECURITY.md.","**Ältere Komponenten.** Laut der Datei zu bekannten Einschränkungen ist das Cactus-Flutter-Paket, das für ältere Modellpakete und die Whisper-Transkription erhalten bleibt, seit Juli 2026 im Upstream archiviert.","**Datenschutz und Qualität.** Die Aussage zum fehlenden Tracking, das Protokoll und die Backup-Verschlüsselung wurden nicht geprüft, das Signaturzertifikat wurde nicht an einer heruntergeladenen APK kontrolliert, und die Antwortqualität wurde nicht bewertet."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
  { 'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)', 'Plattformen': 'iOS, Android', 'Preis / Lizenz': 'Gratis / MIT', 'Wichtigster Unterschied': 'Hat Versionen für App Store und Google Play' },
  { 'App': '[Maid](/de/power-local-llm/maid-review)', 'Plattformen': 'Android, iOS', 'Preis / Lizenz': 'Gratis / MIT', 'Wichtigster Unterschied': 'Quelloffene Flutter-App, die auch mit Ollama und OpenAI-kompatiblen APIs arbeitet' },
  { 'App': '[MLC Chat](/de/power-local-llm/mlc-chat-review)', 'Plattformen': 'iOS, Android', 'Preis / Lizenz': 'Gratis / Apache 2.0', 'Wichtigster Unterschied': 'Plattformübergreifende mobile Laufzeit auf Basis von MLC LLM' },
],
        note: 'Das sind die nächstliegenden Rezensionen zu mobilen Chat-Apps auf PromptQuorum; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
  {
    q: 'Was leistet die Web-Edition?',
    a: 'Sie ist eine Browser-Version auf Basis von Next.js, die ihre Daten in IndexedDB hält und mit einem Ollama- oder OpenAI-kompatiblen Endpunkt unter Ihrer Kontrolle spricht; laut README enthält sie die Android-Laufzeit für das Gerät nicht.',
  },
  {
    q: 'Welche APK sollte ich herunterladen?',
    a: "Für die meisten Telefone ab 2017 passt arm64-v8a. x86_64 ist für Emulatoren gedacht und enthält llama.cpp; der 32-Bit-Build armeabi-v7a hat keine Inferenz auf dem Gerät.",
  },
  {
    q: 'Funktioniert die App ohne Internet?',
    a: 'Laut Projekt braucht der Chat auf dem Gerät kein Netz, sobald ein Modell installiert ist, und der Strict-Offline-Modus kann den eigenen Datenverkehr der App außerhalb von Loopback blockieren; der erste Modell-Download und die Websuche benötigen eine Verbindung.',
  },
  {
    q: 'Gibt es die App in anderen Sprachen?',
    a: "Teilweise. Laut README deckt die Sprachauswahl Englisch, Spanisch, Hindi, Japanisch, Koreanisch und Chinesisch in den wichtigsten Ansichten ab; übrige Einstellungen bleiben englisch, und die nicht englischen Texte sind ungeprüft.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
  "Blorple ist ein aktiv gepflegter Weg unter MIT-Lizenz, einen dokumentierten, lokal ausgerichteten Chat- und Dokumentenarbeitsbereich auf ein Android-Telefon zu bringen, mit klarer Wahl zwischen GGUF-Modellen auf dem Gerät und Ihrem eigenen Server. Inzwischen gibt es einen namentlich genannten Maintainer und produktionssignierte APKs. Die App wird weiterhin außerhalb von Google Play verteilt, die Geschwindigkeitswerte stammen von einem Telefon aus eigenen Tests des Maintainers, und v1.0.61 wurde nur auf einem Emulator geprüft. Sie passt zu Android-Nutzern, die eine APK selbst installieren und testen; wer eine über einen Store verteilte App mit geprüfter Leistung auf dem eigenen Telefontyp braucht, sollte warten.",
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: ["[Website von Blorple](https://www.blorple.app) — Funktionen, Datenschutzerklärung, FAQ, Benchmarks und Änderungsprotokoll, geprüft am 1. Dezember 2026.","[Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — APK-Liste und Prüfvermerke, veröffentlicht am 30. November 2026.","[Repository von Blorple](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [Gerätekompatibilität](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) und [bekannte Einschränkungen](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md), geprüft am 1. Dezember 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
  '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client für iOS und Android mit Modellen auf dem Gerät.',
  '[Maid-Rezension](/de/power-local-llm/maid-review) — eine quelloffene Flutter-App für lokale und entfernte Modelle.',
  '[Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — der Kategorievergleich, zu dem diese Rezension gehört.',
  '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-es.webp',
    title: 'Reseña de Blorple (antes PocketLLM Lite): app de chat con IA local para Android',
    seoTitle: 'Blorple (antes PocketLLM Lite): reseña de IA local en Android',
    intro:
      "Blorple es una app de chat para Android, gratuita y con licencia MIT, que ejecuta modelos GGUF en el teléfono o se conecta a tu propio servidor Ollama o compatible con OpenAI. La crea y mantiene Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug)); el código está en la [organización blorpleapp de GitHub](https://github.com/blorpleapp/blorple) y el producto tiene su sitio en [www.blorple.app](https://www.blorple.app). Esta reseña se basa en ese sitio, la versión v1.0.61 de GitHub y los documentos del repositorio, revisados el 1 de diciembre de 2026 después de que el responsable enviara correcciones a PromptQuorum; PromptQuorum no ha instalado ni probado la app. Blorple se llamaba PocketLLM Lite hasta el 2 de diciembre de 2026; según el desarrollador, la app, el código y el desarrollador son los mismos, y las direcciones antiguas del sitio web y de GitHub redirigen. La versión revisada es la 1.0.61; la 1.0.63, del 2 de diciembre de 2026, es más reciente, no se ha revisado y, según el proyecto, dentro de la app aún muestra el nombre PocketLLM Lite.",
    metaDescription:
      "Reseña de Blorple: app Android gratis (MIT) que ejecuta modelos GGUF en el teléfono o usa tu servidor Ollama. Sin probar; fuentes revisadas.",
    twitterDescription:
      "Reseña de Blorple: chat local para Android, en el dispositivo o con tu servidor. Gratis y con licencia MIT; qué confirman las fuentes y qué no.",
    audience:
      'Usuarios de Android y aficionados que quieren una app de chat y documentos local y necesitan saber qué documenta el proyecto, qué admite que no está verificado y cuánto cuesta.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Blorple',
    targetKeywords: [
      'reseña pocketllm lite',
      'blorple android',
      'pocketllm lite android',
      'app de chat con ia local android',
      'app llm sin conexión android',
      'cliente ollama android',
      'app llm de código abierto android',
      'llm en el dispositivo apk android',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple (versión 1.0.61, publicada el 30 de noviembre de 2026) es una app de chat para Android, gratuita y de código abierto, que ejecuta modelos en el teléfono o en un servidor que tú controlas.** En el dispositivo ejecuta modelos GGUF con llama.cpp y, desde la v1.0.60, los APK se firman con una clave de producción; según las notas de la versión, la v1.0.61 no se probó en un teléfono físico.",
    quickAnswerTop: {
      es: {
        question: '¿Blorple ejecuta modelos de IA en el propio teléfono?',
        answer:
          "Según el proyecto, sí: los modelos GGUF funcionan con llama.cpp en el APK arm64-v8a y en la compilación x86_64 para emuladores. El responsable publica velocidades de un solo teléfono, un Pixel 10, medidas antes de la v1.0.61. La compilación de 32 bits armeabi-v7a solo funciona con un servidor como Ollama.",
        bullets: [
          'El chat guarda historial, ramas, personas e indicaciones de sistema por chat.',
          'Los archivos PDF, TXT, Markdown y CSV se pueden consultar con búsqueda por palabras clave, semántica o híbrida.',
          'El modo Strict Offline bloquea el tráfico de la app fuera de loopback y un registro de auditoría lista los destinos de red.',
          'Una edición web funciona en el navegador con tu propio endpoint de Ollama o compatible con OpenAI.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Blorple?', anchor: 'what-is-blorple' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Flujo de datos y privacidad', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple es una app de Android con licencia MIT que conversa con modelos que se ejecutan en el teléfono o en tu propio servidor Ollama o compatible con OpenAI.' },
  { type: 'plain-terms', text: 'Instalas una APK desde GitHub, descargas un modelo pequeño en la app o la apuntas a un servidor en casa, y después chateas o haces preguntas sobre tus propios documentos sin cuenta.' },
],
        items: ["Mantenimiento: la versión 1.0.61 se publicó el 30 de noviembre de 2026, así que no procede ningún aviso de proyecto abandonado.","Coste: gratis, sin cuenta y, según el README, sin publicidad ni SDK de analítica.","Motores: modelos GGUF en el teléfono con llama.cpp, un servidor Ollama o cualquier endpoint compatible con OpenAI; los paquetes Cactus antiguos siguen cargando.","Firma: desde la v1.0.60 los APK se firman con una clave de producción; las versiones hasta la v1.0.58 usaban un certificado de depuración.","Autoría: Prashant C figura como creador y responsable principal."],
        callouts: [
  { type: 'note', text: "Esta reseña se basa en el sitio del proyecto, la versión v1.0.61 de GitHub y documentos del repositorio, revisados el 1 de diciembre de 2026 tras las correcciones del responsable. PromptQuorum no ha instalado ni probado la app, así que no se evalúan velocidad, calidad de las respuestas ni estabilidad." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: '¿Qué es Blorple?',
        content: [
  "**Blorple es un espacio de trabajo de IA para Android centrado en lo local, creado con Flutter y acompañado de una edición web.** El proyecto la describe como una app en la que chats, documentos, memorias y modelos quedan bajo el control del usuario; el repositorio de GitHub se creó el 9 de diciembre de 2025 y el archivo AUTHORS nombra a Prashant C como creador y responsable principal.",
  "Separa la app del motor de inferencia y ofrece tres vías: modelos GGUF en el teléfono con llama.cpp (mediante el paquete llamadart), un servidor Ollama en loopback o en una red local de confianza y cualquier endpoint compatible con OpenAI que configures.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
  '**Blorple se distribuye como archivos APK en GitHub Releases, más una edición para el navegador; no se enlaza ninguna ficha de tienda y no hay app para iOS.**',
],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
  { 'Opción': 'Android, la mayoría de teléfonos', 'Cómo conseguirlo': "[APK arm64-v8a](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), unos 161 MB, con inferencia en el dispositivo" },
  { 'Opción': 'Android, antiguos o x86', 'Cómo conseguirlo': "[APK armeabi-v7a y x86_64](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61); la compilación de 32 bits armeabi-v7a no tiene inferencia en el dispositivo, mientras que x86_64 incluye llama.cpp y está pensada para emuladores" },
  { 'Opción': 'Edición web', 'Cómo conseguirlo': '[Abrir la app web](https://www.blorple.app/#/app); requiere tu propio endpoint de Ollama o compatible con OpenAI' },
  { 'Opción': 'Sitio web', 'Cómo conseguirlo': '[www.blorple.app](https://www.blorple.app)' },
  { 'Opción': 'Código fuente', 'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/blorpleapp/blorple), licencia MIT' },
],
        note: "Versión revisada: 1.0.61, publicada el 30 de noviembre de 2026 con un archivo SHA256SUMS; requiere Android 7.0 (API 24) o posterior. Desde la v1.0.60 los APK se firman con una clave de producción, SHA-256 del certificado C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64, publicado en [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). Si tienes una versión hasta la v1.0.58 en Android 7 u 8, haz antes una copia: SECURITY.md dice que hay que desinstalar, mientras que las notas de la v1.0.60 dicen que se actualiza sin hacerlo. El README y el archivo de limitaciones conocidas aún mencionan la firma de depuración. La instalación exige permitir orígenes desconocidos. Según el README, un modelo de 0,6 a 1,7 mil millones de parámetros en Q4 supone una descarga de unos 0,4 a 1,2 GB.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
  '**Los pasos siguen la guía de inicio de cinco minutos del propio proyecto; PromptQuorum no los ha ejecutado.**',
],
        numberedItems: [
  {
    title: 'Instala la APK',
    whyItMatters: "Descarga el archivo arm64-v8a de la página de la versión, compáralo con SHA256SUMS.txt, comprueba el certificado de firma con SECURITY.md e instálalo.",
  },
  {
    title: 'Completa la configuración inicial',
    whyItMatters: 'Elige tus permisos de red; las comprobaciones de actualizaciones y la búsqueda de modelos en línea son opcionales.',
  },
  {
    title: 'Elige el entorno',
    whyItMatters: 'Descarga un modelo pequeño del catálogo para usarlo en el dispositivo o introduce en los ajustes la URL de un servidor Ollama o compatible con OpenAI.',
  },
  {
    title: 'Chatea o importa documentos',
    whyItMatters: 'Según el README, el modelo seleccionado genera cada respuesta, y la app avisa cuando falta un requisito en lugar de simular una respuesta.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
  '**Cada punto procede del README o de las notas de la versión; ninguno se ha probado de forma independiente.**',
],
        items: ["**Espacio de chat.** Chat en streaming con historial, ramas, etiquetas, personas, prompts, habilidades y prompts de sistema por chat.","**Modelos.** Un catálogo inicial de modelos GGUF ordenados según la memoria del dispositivo, búsqueda en Hugging Face e importación de archivos .gguf locales.","**Búsqueda web.** Funciona sin clave de API con DuckDuckGo, Wikipedia y arXiv, o con tus propios proveedores como Tavily, Brave, Exa o un servidor SearXNG propio; según las notas de la v1.0.60, los proveedores con clave solo se probaron con respuestas simuladas.","**Herramientas y razonamiento.** Según la v1.0.61, cada mensaje se analiza primero, las herramientas solo se ofrecen cuando el mensaje las pide y los modelos de razonamiento piensan solo en preguntas difíciles, con un presupuesto de 512 tokens.","**Documentos, voz y funciones para desarrolladores.** Búsqueda en PDF, TXT, Markdown y CSV con referencias a las fuentes, memorias locales, transcripción con Whisper, texto a voz, OCR de Android para alfabeto latino, Prompt Lab, benchmarks y un servidor compatible con OpenAI limitado por defecto a loopback."],
        note: "La versión 1.0.61 se verificó en un emulador de Android con Qwen3 0.6B, no en un teléfono físico. El README indica inglés, español, hindi, japonés, coreano y chino en las pantallas principales; el resto de ajustes sigue en inglés y los textos no ingleses figuran como no revisados.",
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
  '**El README afirma que los chats, documentos, índices y memorias permanecen en el sandbox de la app, que la inferencia en el dispositivo no envía nada al exterior y que no incluye SDK de anuncios, analítica ni seguimiento.** Según se indica, una prueba de regresión del repositorio hace fallar la compilación si aparecen.',
  "El uso de la red pretende ser explícito: la búsqueda y descarga de modelos, las comprobaciones de actualizaciones, la búsqueda web, la lectura de páginas y los motores remotos que configures contactan con los destinos mostrados. El modo Strict Offline bloquea el tráfico de la app fuera de loopback, un registro lista los destinos y las copias usan AES-256-GCM con una clave derivada de la contraseña. Un prompt enviado a un servidor Ollama o compatible con OpenAI sale del teléfono hacia ese servidor, y una consulta de búsqueda va al proveedor utilizado.",
],
        callouts: [
  { type: 'note', text: "Strict Offline es un límite a nivel de aplicación, no un cortafuegos del dispositivo, y el archivo de seguridad advierte que el servidor de API opcional de la app no tiene TLS ni lista de permitidos CORS, por lo que debe quedar en loopback o en una red de confianza. Son afirmaciones del propio proyecto; PromptQuorum no ha inspeccionado el tráfico de red." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
  '**Usuarios de Android que ya usan Ollama** y quieren un cliente para el teléfono con búsqueda en documentos y registro de auditoría.',
  '**Aficionados que quieren una base de código con licencia MIT** que puedan leer, compilar con Flutter y adaptar.',
  "**Curiosos de los modelos en el dispositivo** que acepten una app instalada fuera de tiendas con cifras de velocidad de un solo teléfono.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: ["**Rendimiento en el dispositivo.** Las únicas cifras en un teléfono son del propio responsable, en un Pixel 10 (Tensor G5, 12 GB), solo CPU, el 26 de noviembre de 2026: medianas de unos 15 a 28 tokens por segundo en cinco modelos de 360 millones a 1,7 mil millones de parámetros. No se ha medido ningún otro teléfono.","**Versión actual.** Las notas de la v1.0.61 solo informan de pruebas en emulador.","**Documentación atrasada.** El README y el archivo de limitaciones conocidas aún describen compilaciones con firma de depuración, y la tabla del README solo cita Tavily para la búsqueda web; esta reseña sigue las notas más recientes y SECURITY.md.","**Componentes antiguos.** Según el archivo de limitaciones conocidas, el paquete Cactus Flutter, que se mantiene para paquetes de modelos antiguos y la transcripción con Whisper, está archivado en origen desde julio de 2026.","**Privacidad y calidad.** No se inspeccionaron la ausencia de rastreo, el registro ni el cifrado de las copias, no se comprobó el certificado de firma en un APK descargado y no se evaluó la calidad de las respuestas."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
  { 'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)', 'Plataformas': 'iOS, Android', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Tiene versiones en App Store y Google Play' },
  { 'App': '[Maid](/es/power-local-llm/maid-review)', 'Plataformas': 'Android, iOS', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'App de código abierto en Flutter que también funciona con Ollama y APIs compatibles con OpenAI' },
  { 'App': '[MLC Chat](/es/power-local-llm/mlc-chat-review)', 'Plataformas': 'iOS, Android', 'Precio / licencia': 'Gratis / Apache 2.0', 'Diferencia clave': 'Entorno móvil multiplataforma basado en MLC LLM' },
],
        note: 'Son las reseñas de chat móvil más cercanas en PromptQuorum; confirma el precio, la licencia y las plataformas actuales de cada app en su propia página.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
  {
    q: '¿Qué hace la edición web?',
    a: 'Es una versión de navegador basada en Next.js que guarda sus datos en IndexedDB y se comunica con un endpoint de Ollama o compatible con OpenAI que tú controlas; según el README, no incluye el entorno de Android para el dispositivo.',
  },
  {
    q: '¿Qué APK debo descargar?',
    a: "Usa arm64-v8a en la mayoría de teléfonos desde 2017. x86_64 está pensado para emuladores e incluye llama.cpp; la compilación de 32 bits armeabi-v7a no tiene inferencia en el dispositivo.",
  },
  {
    q: '¿Funciona sin internet?',
    a: 'Según el proyecto, el chat en el dispositivo no necesita red una vez instalado un modelo, y el modo Strict Offline puede bloquear el tráfico propio de la app fuera de loopback; la primera descarga de un modelo y la búsqueda web sí necesitan conexión.',
  },
  {
    q: '¿Está disponible en otros idiomas?',
    a: "En parte. Según el README, el selector de idioma cubre inglés, español, hindi, japonés, coreano y chino en las pantallas principales; el resto de ajustes sigue en inglés y los textos no ingleses no están revisados.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
  "Blorple es una forma activamente actualizada y con licencia MIT de llevar a un teléfono Android un espacio de chat y documentos documentado y centrado en lo local, con una elección clara entre modelos GGUF en el dispositivo y tu propio servidor. Ahora tiene un responsable con nombre y APK firmados en producción. Se sigue distribuyendo fuera de Google Play, sus cifras de velocidad proceden de un solo teléfono y de pruebas del responsable, y la v1.0.61 solo se comprobó en un emulador. Encaja con usuarios de Android dispuestos a instalar un APK y probarlo ellos mismos; quien necesite una app de tienda con rendimiento verificado en su tipo de teléfono debería esperar.",
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: ["[Sitio de Blorple](https://www.blorple.app) — funciones, política de privacidad, preguntas frecuentes, benchmarks y registro de cambios, revisado el 1 de diciembre de 2026.","[Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — lista de APK y notas de verificación, publicada el 30 de noviembre de 2026.","[Repositorio de Blorple](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [compatibilidad de dispositivos](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) y [limitaciones conocidas](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md), revisados el 1 de diciembre de 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
  '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto con modelos en el dispositivo para iOS y Android.',
  '[Reseña de Maid](/es/power-local-llm/maid-review) — una app de código abierto en Flutter para modelos locales y remotos.',
  '[Asistentes de chat comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — la comparativa de categoría a la que pertenece esta reseña.',
  '[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-fr.webp',
    title: 'Test de Blorple (anciennement PocketLLM Lite) : appli de chat IA locale pour Android',
    seoTitle: 'Blorple (anciennement PocketLLM Lite) : test IA locale Android',
    intro:
      "Blorple est une appli de chat Android gratuite sous licence MIT qui exécute des modèles GGUF sur le téléphone ou se connecte à votre propre serveur Ollama ou compatible OpenAI. Elle est créée et maintenue par Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug)) ; le code se trouve dans l’[organisation GitHub blorpleapp](https://github.com/blorpleapp/blorple) et le produit a son site, [www.blorple.app](https://www.blorple.app). Ce test s’appuie sur ce site, la version GitHub v1.0.61 et les documents du dépôt, vérifiés le 1er décembre 2026 après des corrections envoyées à PromptQuorum par le mainteneur ; PromptQuorum n’a ni installé ni testé l’appli. Blorple s’appelait PocketLLM Lite jusqu’au 2 décembre 2026 ; selon le développeur, l’appli, le code et le développeur sont les mêmes, et les anciennes adresses du site et de GitHub redirigent. La version examinée est la 1.0.61 ; la 1.0.63, publiée le 2 décembre 2026, est plus récente, n’a pas été examinée et affiche encore le nom PocketLLM Lite dans l’appli, d’après le projet.",
    metaDescription:
      "Test de Blorple : appli Android gratuite (MIT) qui exécute des modèles GGUF sur le téléphone ou utilise votre serveur Ollama. Non testée.",
    twitterDescription:
      "Test de Blorple : une appli de chat Android locale, sur l’appareil ou via votre serveur. Gratuite, sous licence MIT ; ce que les sources confirment ou non.",
    audience:
      'Utilisateurs Android et bricoleurs qui cherchent une appli de chat et de documents locale et veulent savoir ce que le projet documente, ce qu’il admet ne pas avoir vérifié et ce qu’il coûte.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Blorple',
    targetKeywords: [
      'test pocketllm lite',
      'blorple android',
      'pocketllm lite android',
      'appli chat ia locale android',
      'appli llm hors ligne android',
      'client ollama android',
      'appli llm open source android',
      'llm sur l’appareil apk android',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple (version 1.0.61, publiée le 30 novembre 2026) est une appli de chat Android gratuite et open source qui exécute des modèles sur le téléphone ou sur un serveur que vous contrôlez.** Sur l’appareil, les modèles GGUF tournent avec llama.cpp, et depuis la v1.0.60 les APK sont signés avec une clé de production ; selon les notes de version, la v1.0.61 n’a pas été testée sur un téléphone réel.",
    quickAnswerTop: {
      fr: {
        question: 'Blorple exécute-t-elle des modèles d’IA sur le téléphone lui-même ?',
        answer:
          "Selon le projet, oui : les modèles GGUF tournent avec llama.cpp dans l’APK arm64-v8a et dans la version x86_64 destinée aux émulateurs. Le mainteneur publie des vitesses mesurées sur un seul téléphone, un Pixel 10, avant la v1.0.61. La version 32 bits armeabi-v7a ne fonctionne qu’avec un serveur comme Ollama.",
        bullets: [
          'Le chat conserve l’historique, les branches, les personas et des prompts système par conversation.',
          'Les fichiers PDF, TXT, Markdown et CSV peuvent être interrogés par recherche par mots-clés, sémantique ou hybride.',
          'Le mode Strict Offline bloque le trafic de l’appli hors loopback, et un journal d’audit liste les destinations réseau.',
          'Une édition web fonctionne dans le navigateur avec votre propre point d’accès Ollama ou compatible OpenAI.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu’est-ce que Blorple ?', anchor: 'what-is-blorple' },
      { label: 'Où l’obtenir', anchor: 'get-it' },
      { label: 'Premiers pas', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Flux de données et confidentialité', anchor: 'privacy' },
      { label: 'À qui elle s’adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n’avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple est une appli Android sous licence MIT qui dialogue avec des modèles exécutés sur le téléphone ou sur votre propre serveur Ollama ou compatible OpenAI.' },
  { type: 'plain-terms', text: 'Vous installez un APK depuis GitHub, téléchargez un petit modèle dans l’appli ou la dirigez vers un serveur chez vous, puis vous discutez ou posez des questions sur vos propres documents, sans compte.' },
],
        items: ["Maintenance : la version 1.0.61 est parue le 30 novembre 2026 ; aucun avertissement de projet délaissé ne s’applique.","Coût : gratuit, sans compte et, selon le README, sans publicité ni SDK d’analyse.","Moteurs : modèles GGUF sur le téléphone avec llama.cpp, serveur Ollama ou tout point d’accès compatible OpenAI ; les anciens paquets Cactus se chargent toujours.","Signature : depuis la v1.0.60, les APK sont signés avec une clé de production ; les versions jusqu’à la v1.0.58 utilisaient un certificat de débogage.","Auteur : Prashant C, désigné comme créateur et mainteneur principal."],
        callouts: [
  { type: 'note', text: "Ce test s’appuie sur le site du projet, la version GitHub v1.0.61 et les documents du dépôt, vérifiés le 1er décembre 2026 après des corrections du mainteneur. PromptQuorum n’a ni installé ni testé l’appli : la vitesse, la qualité des réponses et la stabilité ne sont pas évaluées." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'Qu’est-ce que Blorple ?',
        content: [
  "**Blorple est un espace de travail d’IA axé sur le local pour Android, développé avec Flutter et accompagné d’une édition web.** Le projet la présente comme une appli où discussions, documents, souvenirs et modèles restent sous le contrôle de l’utilisateur ; le dépôt GitHub a été créé le 9 décembre 2025, et le fichier AUTHORS désigne Prashant C comme créateur et mainteneur principal.",
  "L’appli est séparée du moteur d’inférence et propose trois voies : des modèles GGUF sur le téléphone avec llama.cpp (via le paquet llamadart), un serveur Ollama en boucle locale ou sur un réseau local de confiance, et tout point d’accès compatible OpenAI configurable.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
  '**Blorple est distribuée sous forme de fichiers APK sur GitHub Releases, plus une édition pour navigateur ; aucune fiche de boutique n’est liée et il n’existe pas d’appli iOS.**',
],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
  { 'Option': 'Android, la plupart des téléphones', 'Comment l’obtenir': "[APK arm64-v8a](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), environ 161 Mo, avec inférence sur l’appareil" },
  { 'Option': 'Android, anciens ou x86', 'Comment l’obtenir': "[APK armeabi-v7a et x86_64](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) ; la version 32 bits armeabi-v7a n’a pas d’inférence sur l’appareil, tandis que x86_64 inclut llama.cpp et vise les émulateurs" },
  { 'Option': 'Édition web', 'Comment l’obtenir': '[Ouvrir l’appli web](https://www.blorple.app/#/app) ; nécessite votre propre point d’accès Ollama ou compatible OpenAI' },
  { 'Option': 'Site web', 'Comment l’obtenir': '[www.blorple.app](https://www.blorple.app)' },
  { 'Option': 'Code source', 'Comment l’obtenir': '[Dépôt GitHub](https://github.com/blorpleapp/blorple), licence MIT' },
],
        note: "Version examinée : 1.0.61, publiée le 30 novembre 2026 avec un fichier SHA256SUMS ; Android 7.0 (API 24) ou plus récent est requis. Depuis la v1.0.60, les APK sont signés avec une clé de production, SHA-256 du certificat C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64, publié dans [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). Avec une version jusqu’à la v1.0.58 sur Android 7 ou 8, sauvegardez d’abord : SECURITY.md indique qu’une désinstallation est nécessaire, alors que les notes de la v1.0.60 annoncent une mise à jour directe. Le README et le fichier des limites connues mentionnent encore la signature de débogage. L’installation exige l’autorisation des sources inconnues. Selon le README, un modèle de 0,6 à 1,7 milliard de paramètres en Q4 représente un téléchargement d’environ 0,4 à 1,2 Go.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
  '**Les étapes suivent le démarrage rapide de cinq minutes du projet ; PromptQuorum ne les a pas exécutées.**',
],
        numberedItems: [
  {
    title: 'Installer l’APK',
    whyItMatters: "Téléchargez le fichier arm64-v8a depuis la page de la version, comparez-le à SHA256SUMS.txt, vérifiez le certificat de signature avec SECURITY.md et installez-le.",
  },
  {
    title: 'Terminer la configuration initiale',
    whyItMatters: 'Choisissez vos autorisations réseau ; les vérifications de mises à jour et la recherche de modèles en ligne sont facultatives.',
  },
  {
    title: 'Choisir un moteur',
    whyItMatters: 'Téléchargez un petit modèle du catalogue pour un usage sur l’appareil, ou saisissez dans les réglages l’URL d’un serveur Ollama ou compatible OpenAI.',
  },
  {
    title: 'Discuter ou importer des documents',
    whyItMatters: 'Selon le README, le modèle sélectionné produit chaque réponse, et l’appli l’indique quand un prérequis manque au lieu de simuler une réponse.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
  '**Chaque point provient du README ou des notes de version ; aucun n’a été testé de façon indépendante.**',
],
        items: ["**Espace de discussion.** Chat en continu avec historique, branches, étiquettes, personas, prompts, compétences et prompts système par discussion.","**Modèles.** Un catalogue de départ de modèles GGUF classés selon la mémoire de l’appareil, la recherche sur Hugging Face et l’import de fichiers .gguf locaux.","**Recherche web.** Fonctionne sans clé d’API via DuckDuckGo, Wikipédia et arXiv, ou avec vos propres fournisseurs tels que Tavily, Brave, Exa ou un serveur SearXNG auto-hébergé ; selon les notes de la v1.0.60, les fournisseurs à clé n’ont été testés qu’avec des réponses simulées.","**Outils et raisonnement.** Selon la v1.0.61, chaque message est d’abord analysé, les outils ne sont proposés que si le message les demande, et les modèles de raisonnement ne réfléchissent que sur les questions difficiles, dans un budget de 512 jetons.","**Documents, voix et fonctions développeur.** Recherche dans les PDF, TXT, Markdown et CSV avec références aux sources, souvenirs locaux, transcription Whisper, synthèse vocale, OCR Android pour l’alphabet latin, Prompt Lab, benchmarks et serveur compatible OpenAI limité par défaut à la boucle locale."],
        note: "La version 1.0.61 a été vérifiée sur un émulateur Android avec Qwen3 0.6B, pas sur un téléphone réel. Le README annonce l’anglais, l’espagnol, l’hindi, le japonais, le coréen et le chinois sur les écrans principaux ; les autres réglages restent en anglais et les textes non anglais sont signalés comme non relus.",
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
  '**Le README indique que les conversations, documents, index et mémoires restent dans le bac à sable de l’appli, que l’inférence sur l’appareil n’envoie rien à l’extérieur et qu’aucun SDK publicitaire, d’analyse ou de suivi n’est inclus.** Un test de non-régression du dépôt ferait échouer la compilation si de tels SDK apparaissaient.',
  "L’usage du réseau se veut explicite : recherche et téléchargement de modèles, vérification des mises à jour, recherche web, lecture de pages et moteurs distants que vous configurez contactent les destinations affichées. Le mode Strict Offline bloque le trafic de l’appli hors boucle locale, un journal liste les destinations et les sauvegardes utilisent AES-256-GCM avec une clé dérivée du mot de passe. Un prompt envoyé à un serveur Ollama ou compatible OpenAI quitte le téléphone vers ce serveur, et une requête de recherche part vers le fournisseur utilisé.",
],
        callouts: [
  { type: 'note', text: "Strict Offline est une limite au niveau de l’application, pas un pare-feu de l’appareil, et le fichier de sécurité prévient que le serveur d’API intégré facultatif n’a ni TLS ni liste d’autorisation CORS : il doit rester en boucle locale ou sur un réseau de confiance. Ce sont les déclarations du projet ; PromptQuorum n’a pas inspecté le trafic réseau." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s’adresse',
        items: [
  '**Aux utilisateurs Android qui font déjà tourner Ollama** et veulent un client pour le téléphone avec recherche dans les documents et journal d’audit.',
  '**Aux bricoleurs qui veulent une base de code sous licence MIT** qu’ils peuvent lire, compiler avec Flutter et adapter.',
  "**Les curieux des modèles sur l’appareil** qui acceptent une appli installée hors boutique, avec des chiffres de vitesse issus d’un seul téléphone.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: ["**Performances sur l’appareil.** Les seuls chiffres sur téléphone sont ceux du mainteneur, sur un Pixel 10 (Tensor G5, 12 Go), processeur seul, le 26 novembre 2026 : des médianes d’environ 15 à 28 jetons par seconde sur cinq modèles de 360 millions à 1,7 milliard de paramètres. Aucun autre téléphone n’a été mesuré.","**Version actuelle.** Les notes de la v1.0.61 ne font état que de tests sur émulateur.","**Documentation en retard.** Le README et le fichier des limites connues décrivent encore des versions signées en débogage, et le tableau du README ne cite que Tavily pour la recherche web ; ce test suit les notes de version plus récentes et SECURITY.md.","**Composants anciens.** Selon le fichier des limites connues, le paquet Cactus Flutter, conservé pour les anciens paquets de modèles et la transcription Whisper, est archivé en amont depuis juillet 2026.","**Confidentialité et qualité.** L’absence de suivi, le journal et le chiffrement des sauvegardes n’ont pas été inspectés, le certificat de signature n’a pas été contrôlé sur un APK téléchargé et la qualité des réponses n’a pas été évaluée."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
  { 'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)', 'Plateformes': 'iOS, Android', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Propose des versions App Store et Google Play' },
  { 'Application': '[Maid](/fr/power-local-llm/maid-review)', 'Plateformes': 'Android, iOS', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Appli Flutter open source qui fonctionne aussi avec Ollama et les API compatibles OpenAI' },
  { 'Application': '[MLC Chat](/fr/power-local-llm/mlc-chat-review)', 'Plateformes': 'iOS, Android', 'Prix / licence': 'Gratuit / Apache 2.0', 'Différence clé': 'Environnement mobile multiplateforme fondé sur MLC LLM' },
],
        note: 'Ce sont les tests d’applis de chat mobiles les plus proches sur PromptQuorum ; vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre page.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
  {
    q: 'Que fait l’édition web ?',
    a: 'C’est une version pour navigateur basée sur Next.js, qui garde ses données dans IndexedDB et dialogue avec un point d’accès Ollama ou compatible OpenAI que vous contrôlez ; selon le README, elle n’inclut pas l’environnement Android sur l’appareil.',
  },
  {
    q: 'Quel APK télécharger ?',
    a: "Choisissez arm64-v8a pour la plupart des téléphones depuis 2017. x86_64 vise les émulateurs et inclut llama.cpp ; la version 32 bits armeabi-v7a n’a pas d’inférence sur l’appareil.",
  },
  {
    q: 'Fonctionne-t-elle sans internet ?',
    a: 'Selon le projet, le chat sur l’appareil n’a pas besoin de réseau une fois un modèle installé, et le mode Strict Offline peut bloquer le trafic propre de l’appli hors loopback ; le premier téléchargement de modèle et la recherche web exigent une connexion.',
  },
  {
    q: 'L’appli existe-t-elle dans d’autres langues ?',
    a: "En partie. Selon le README, le sélecteur de langue couvre l’anglais, l’espagnol, l’hindi, le japonais, le coréen et le chinois sur les écrans principaux ; les autres réglages restent en anglais et les textes non anglais ne sont pas relus.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
  "Blorple est une solution activement mise à jour, sous licence MIT, pour installer sur Android un espace de chat et de documents axé sur le local et documenté, avec un choix clair entre des modèles GGUF sur l’appareil et votre propre serveur. Le projet a désormais un mainteneur nommé et des APK signés en production. L’appli reste distribuée hors de Google Play, ses chiffres de vitesse viennent d’un seul téléphone et des tests du mainteneur, et la v1.0.61 n’a été vérifiée que sur émulateur. Elle convient aux utilisateurs Android prêts à installer un APK et à le tester eux-mêmes ; ceux qui veulent une appli de boutique aux performances vérifiées sur leur type de téléphone devraient attendre.",
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: ["[Site de Blorple](https://www.blorple.app) — fonctions, politique de confidentialité, FAQ, benchmarks et journal des versions, vérifié le 1er décembre 2026.","[Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — liste des APK et notes de vérification, publiée le 30 novembre 2026.","[Dépôt Blorple](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [compatibilité des appareils](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) et [limites connues](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md), vérifiés le 1er décembre 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
  '[Test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source avec modèles sur l’appareil pour iOS et Android.',
  '[Test de Maid](/fr/power-local-llm/maid-review) — une appli Flutter open source pour modèles locaux et distants.',
  '[Assistants de chat comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — la comparaison de catégorie à laquelle appartient ce test.',
  '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-ja.webp',
    title: 'Blorpleレビュー（旧PocketLLM Lite）：Android向けローカルAIチャットアプリ',
    seoTitle: 'Blorpleレビュー（旧PocketLLM Lite）：AndroidローカルAI',
    intro:
      "Blorpleは無料でMITライセンスのAndroid用チャットアプリです。GGUFモデルを端末上で実行するほか、自分のOllamaやOpenAI互換サーバーにも接続できます。作者兼メンテナーはPrashant C（[@Mr-Dark-debug](https://github.com/Mr-Dark-debug)）です。コードは[GitHubのblorpleapp組織](https://github.com/blorpleapp/blorple)にあり、公式サイトは[www.blorple.app](https://www.blorple.app)です。本レビューは、メンテナーからPromptQuorumに訂正が届いた後の2026年12月1日に確認した公式サイト、GitHubのv1.0.61、リポジトリの文書に基づきます。PromptQuorumはアプリのインストールもテストもしていません。Blorpleは2026年12月2日までPocketLLM Liteという名称でした。開発者によると、アプリ・コード・開発者は同じで、旧サイトと旧GitHubのアドレスは転送されます。確認したバージョンは1.0.61です。2026年12月2日公開の1.0.63はより新しく、未確認で、プロジェクトによればアプリ内の名称はまだPocketLLM Liteのままです。",
    metaDescription:
      "Blorpleレビュー：GGUFモデルを端末上で実行でき、自分のOllamaサーバーも使える無料のMITライセンスAndroidアプリ。実機未検証、公開情報を確認。",
    twitterDescription:
      "Blorpleレビュー：端末上でも自分のサーバーでも使えるAndroidのローカルAIチャット。無料・MIT。情報源で確認できる点とできない点を整理。",
    audience:
      'ローカル志向のチャット・文書アプリを探すAndroidユーザーや技術愛好家向けに、プロジェクトが文書化していること、未検証と認めていること、費用を整理します。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blorpleレビュー',
    targetKeywords: [
      'pocketllm lite レビュー',
      'blorple android',
      'pocketllm lite android',
      'ローカル ai チャット android',
      'オフライン llm アプリ android',
      'android ollama クライアント',
      'オープンソース llm アプリ android',
      'オンデバイス llm apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple（バージョン1.0.61、2026年11月30日公開）は、端末上または自分が管理するサーバー上でモデルを実行できる、無料のオープンソースAndroidチャットアプリです。** 端末上の推論はllama.cppでGGUFモデルを実行し、v1.0.60以降のAPKは本番用の鍵で署名されています。リリースノートによると、v1.0.61は実機ではテストされていません。",
    quickAnswerTop: {
      ja: {
        question: 'Blorpleは端末上でAIモデルを実行できますか。',
        answer:
          "プロジェクトによれば可能です。arm64-v8a版APKと、エミュレーター向けのx86_64版で、llama.cppを使ってGGUFモデルが動きます。速度の数値はメンテナーがv1.0.61より前にPixel 10の1台で測定したものだけです。32ビットのarmeabi-v7a版はOllamaなどのサーバー経由でのみ使えます。",
        bullets: [
          'チャットは履歴、分岐、ペルソナ、チャットごとのシステムプロンプトに対応。',
          'PDF、TXT、Markdown、CSVをキーワード・セマンティック・ハイブリッドで検索可能。',
          'Strict Offlineモードはアプリのループバック以外の通信を遮断し、監査ログが通信先を一覧表示。',
          'ブラウザ版は自分のOllamaまたはOpenAI互換エンドポイントに接続して動作。',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Blorpleとは', anchor: 'what-is-blorple' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'データの流れとプライバシー', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替ツール', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorpleは、端末上または自分のOllama・OpenAI互換サーバー上のモデルとチャットする、MITライセンスのAndroidアプリです。' },
  { type: 'plain-terms', text: 'GitHubからAPKを入れ、小さなモデルをアプリに取り込むか自宅のサーバーを指定すれば、アカウントなしでチャットや自分の文書への質問ができます。' },
],
        items: ["保守状況：バージョン1.0.61は2026年11月30日に公開されており、放置プロジェクトの警告は当たりません。","費用：無料でアカウント不要。READMEによると広告や解析用SDKはありません。","実行方式：llama.cppによる端末上のGGUFモデル、Ollamaサーバー、任意のOpenAI互換エンドポイント。従来のCactus形式も引き続き読み込めます。","署名：v1.0.60以降のAPKは本番用の鍵で署名。v1.0.58までのリリースはデバッグ証明書でした。","開発者：作者兼主任メンテナーはPrashant C氏です。"],
        callouts: [
  { type: 'note', text: "本レビューは、メンテナーからの訂正を受けて2026年12月1日に確認した公式サイト、GitHubのv1.0.61、リポジトリの文書に基づきます。PromptQuorumはインストールもテストもしていないため、速度、回答の質、安定性は評価していません。" },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'Blorpleとは',
        content: [
  "**BlorpleはFlutterで開発された、ローカル重視のAndroid向けAIワークスペースで、Web版もあります。** プロジェクトは、チャット、文書、メモリー、モデルを利用者の管理下に置くアプリと説明しています。GitHubリポジトリは2025年12月9日に作成され、AUTHORSファイルはPrashant C氏を作者兼主任メンテナーとしています。",
  "アプリと推論バックエンドは分離されており、3つの方法があります。llama.cpp（llamadartパッケージ経由）で端末上のGGUFモデルを動かす方法、ループバックまたは信頼できるLAN上のOllamaサーバー、設定可能な任意のOpenAI互換エンドポイントです。",
],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
  '**BlorpleはGitHub ReleasesのAPKファイルとブラウザ版で配布されています。ストアの掲載ページへのリンクはなく、iOSアプリもありません。**',
],
        columns: ['項目', '入手方法'],
        rows: [
  { '項目': 'Android（多くの端末）', '入手方法': "[arm64-v8a版APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)、約161 MB、端末上の推論に対応" },
  { '項目': 'Android（旧型・x86）', '入手方法': "[armeabi-v7a版とx86_64版APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)。32ビットのarmeabi-v7a版は端末上の推論に非対応で、x86_64版はllama.cppを含むエミュレーター向けです" },
  { '項目': 'Web版', '入手方法': '[Webアプリを開く](https://www.blorple.app/#/app)。自分のOllamaまたはOpenAI互換エンドポイントが必要' },
  { '項目': '公式サイト', '入手方法': '[www.blorple.app](https://www.blorple.app)' },
  { '項目': 'ソースコード', '入手方法': '[GitHubリポジトリ](https://github.com/blorpleapp/blorple)、MITライセンス' },
],
        note: "確認したバージョンは1.0.61で、2026年11月30日にSHA256SUMSファイルとともに公開されました。Android 7.0（API 24）以降が必要です。v1.0.60以降のAPKは本番用の鍵で署名され、証明書のSHA-256はC8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64で、[SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md)に掲載されています。Android 7または8でv1.0.58以前を使っている場合は、先にバックアップしてください。SECURITY.mdはアンインストールが必要としていますが、v1.0.60のリリースノートは上書き更新できるとしています。READMEと既知の制限の文書には、デバッグ署名の古い記述が残っています。インストールには提供元不明のアプリの許可が必要です。READMEによると、0.6B〜1.7BのQ4モデルのダウンロードは約0.4〜1.2 GBです。",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
  '**手順はプロジェクト自身の5分クイックスタートに沿っています。PromptQuorumは実行していません。**',
],
        numberedItems: [
  {
    title: 'APKをインストールする',
    whyItMatters: "リリースページからarm64-v8a版を入手し、SHA256SUMS.txtと照合し、署名証明書をSECURITY.mdで確認してからインストールします。",
  },
  {
    title: '初期設定を終える',
    whyItMatters: 'ネットワークの許可を選びます。更新確認とオンラインのモデル検索は任意です。',
  },
  {
    title: '実行環境を選ぶ',
    whyItMatters: '端末上で使う小さなカタログモデルをダウンロードするか、設定にOllamaまたはOpenAI互換サーバーのURLを入力します。',
  },
  {
    title: 'チャットまたは文書の取り込み',
    whyItMatters: 'READMEによれば、すべての回答は選択したモデルが生成し、前提が足りない場合は偽の返答をせずアプリがその旨を伝えます。',
  },
],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
  '**以下はすべてREADMEまたはリリースノートの記載で、独自には検証していません。**',
],
        items: ["**チャット機能。** 履歴、分岐、タグ、ペルソナ、プロンプト、スキル、チャットごとのシステムプロンプトに対応するストリーミングチャット。","**モデル。** 端末のメモリーに応じて並ぶGGUFモデルの初期カタログ、Hugging Face検索、ローカルの.ggufファイルの読み込み。","**Web検索。** DuckDuckGo、Wikipedia、arXivならAPIキー不要で使え、Tavily、Brave、Exa、自前のSearXNGサーバーなども利用できます。v1.0.60のノートによると、キーが必要なプロバイダーは模擬応答でのみテストされています。","**ツールと推論。** v1.0.61によると、各メッセージは最初に判定され、ツールはメッセージが求める場合にだけ提示されます。推論モデルは難しい質問でのみ、512トークンの上限内で思考します。","**文書・音声・開発者向け機能。** 出典付きのPDF・TXT・Markdown・CSV検索、ローカルメモリー、Whisper文字起こし、読み上げ、ラテン文字のAndroid OCR、Prompt Lab、ベンチマーク、初期設定でループバック限定のOpenAI互換サーバー。"],
        note: "バージョン1.0.61はQwen3 0.6Bを使ったAndroidエミュレーターで確認されたもので、実機では確認されていません。READMEによると、主要画面は英語、スペイン語、ヒンディー語、日本語、韓国語、中国語に対応し、その他の設定は英語のままで、英語以外の文面は未レビューとされています。",
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
  '**READMEによれば、チャット、文書、インデックス、メモリはアプリのサンドボックス内にあり、端末上の推論は外部に何も送らず、広告・分析・トラッキングのSDKは含まれません。** そうしたSDKが追加されるとビルドが失敗する回帰テストがリポジトリにあるとされています。',
  "通信は明示的に行う設計とされ、モデルの検索とダウンロード、更新確認、Web検索、ページの読み取り、設定したリモート実行先は、表示される宛先に接続します。Strict Offlineモードはループバック以外のアプリ通信を遮断し、監査ログに宛先が記録され、バックアップはパスワード由来の鍵によるAES-256-GCMを使います。OllamaやOpenAI互換サーバーに送るプロンプトは端末外のそのサーバーへ送られ、検索クエリは使用する検索プロバイダーに送られます。",
],
        callouts: [
  { type: 'note', text: "Strict Offlineはアプリレベルの境界であり、端末のファイアウォールではありません。また、セキュリティ文書は、任意で使えるアプリ内APIサーバーにTLSもCORS許可リストもないと注意しているため、ループバックか信頼できるネットワークで使うべきです。これらはプロジェクト自身の説明で、PromptQuorumは通信を調査していません。" },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
  '**すでにOllamaを使っているAndroidユーザー**で、文書検索と監査ログ付きのスマートフォン用クライアントがほしい人。',
  '**MITライセンスのコードベースがほしい技術愛好家**で、読んで、Flutterでビルドし、改造したい人。',
  "**端末上のモデルに関心がある人**で、ストア外から入れるアプリと、1台の端末だけの速度データを受け入れられる人。",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: ["**端末上の性能。** 実機の数値はメンテナー自身が2026年11月26日にPixel 10（Tensor G5、12 GB）でCPUのみを使って測ったものだけで、360M〜1.7Bの5モデルで中央値は毎秒約15〜28トークンです。ほかの端末は測定されていません。","**現行版。** v1.0.61のノートが報告するのはエミュレーターでのテストのみです。","**文書の更新遅れ。** READMEと既知の制限の文書には今もデバッグ署名の記述があり、READMEの表はWeb検索にTavilyしか挙げていません。本レビューはより新しいリリースノートとSECURITY.mdに従います。","**古い構成要素。** 既知の制限の文書によると、従来のモデル形式とWhisper文字起こしのために残るCactus Flutterパッケージは、2026年7月時点で上流がアーカイブされています。","**プライバシーと品質。** トラッキングがないという説明、監査ログ、バックアップの暗号化は調査しておらず、署名証明書はダウンロードしたAPKで照合していません。回答の質も評価していません。"],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
  { 'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)', '対応プラットフォーム': 'iOS、Android', '価格／ライセンス': '無料／MIT', '主な違い': 'App StoreとGoogle Play版がある' },
  { 'アプリ': '[Maid](/ja/power-local-llm/maid-review)', '対応プラットフォーム': 'Android、iOS', '価格／ライセンス': '無料／MIT', '主な違い': 'オープンソースのFlutterアプリで、OllamaやOpenAI互換APIにも対応' },
  { 'アプリ': '[MLC Chat](/ja/power-local-llm/mlc-chat-review)', '対応プラットフォーム': 'iOS、Android', '価格／ライセンス': '無料／Apache 2.0', '主な違い': 'MLC LLMをベースにしたクロスプラットフォームのモバイルランタイム' },
],
        note: 'PromptQuorumで最も近いモバイルチャットアプリのレビューです。価格、ライセンス、対応プラットフォームは各アプリのページで最新の情報を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
  {
    q: 'Web版では何ができますか。',
    a: 'Next.jsによるブラウザ版で、データはIndexedDBに保存され、自分で管理するOllamaまたはOpenAI互換エンドポイントと通信します。READMEによれば、Androidの端末上ランタイムは含まれません。',
  },
  {
    q: 'どのAPKをダウンロードすべきですか。',
    a: "2017年以降のほとんどの端末ではarm64-v8a版です。x86_64版はエミュレーター向けでllama.cppを含みます。32ビットのarmeabi-v7a版は端末上の推論に対応しません。",
  },
  {
    q: 'インターネットなしで使えますか。',
    a: 'プロジェクトによれば、モデルを導入した後の端末上チャットにネットワークは不要で、Strict Offlineモードでアプリ自身のループバック以外の通信を遮断できます。最初のモデルのダウンロードとWeb検索には接続が必要です。',
  },
  {
    q: 'ほかの言語に対応していますか。',
    a: "一部対応しています。READMEによると、言語選択は主要画面で英語、スペイン語、ヒンディー語、日本語、韓国語、中国語に対応し、その他の設定は英語のままで、英語以外の文面は未レビューです。",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
  "Blorpleは、文書化されたローカル重視のチャット兼文書ワークスペースをAndroid端末に導入できる、活発に更新中のMITライセンスの選択肢です。端末上のGGUFモデルか自分のサーバーかを明確に選べます。現在はメンテナー名が公開され、APKも本番用の鍵で署名されています。一方で配布は今もGoogle Play外で、速度の数値は1台の端末でのメンテナー自身のテストに限られ、v1.0.61はエミュレーターでしか確認されていません。APKを自分で入れて試せるAndroidユーザーに向いています。自分の機種に近い端末で性能が確認されたストア配布アプリが必要な人は、待つのがよいでしょう。",
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: ["[Blorple公式サイト](https://www.blorple.app) — 機能、プライバシーポリシー、FAQ、ベンチマーク、変更履歴。2026年12月1日確認。","[Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — APK一覧と検証メモ。2026年11月30日公開。","[Blorpleリポジトリ](https://github.com/blorpleapp/blorple) — README、[AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md)、[SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md)、[端末互換性](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md)、[既知の制限](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md)。2026年12月1日確認。"],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
  '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料のオープンソース端末上チャットクライアント。',
  '[Maidレビュー](/ja/power-local-llm/maid-review) — ローカルとリモートのモデルに対応するオープンソースのFlutterアプリ。',
  '[チャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — このレビューが属するカテゴリ比較。',
  '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-pt.webp',
    title: 'Análise do Blorple (antes PocketLLM Lite): app de chat com IA local para Android',
    seoTitle: 'Blorple (antes PocketLLM Lite): análise de IA local no Android',
    intro:
      "O Blorple é um app de chat para Android, gratuito e com licença MIT, que executa modelos GGUF no celular ou se conecta ao seu próprio servidor Ollama ou compatível com OpenAI. Ele é criado e mantido por Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug)); o código está na [organização blorpleapp no GitHub](https://github.com/blorpleapp/blorple) e o produto tem site próprio em [www.blorple.app](https://www.blorple.app). Esta análise se baseia no site, na versão v1.0.61 do GitHub e nos documentos do repositório, verificados em 1 de dezembro de 2026 depois que o mantenedor enviou correções ao PromptQuorum; o PromptQuorum não instalou nem testou o app. O Blorple se chamava PocketLLM Lite até 2 de dezembro de 2026; segundo o desenvolvedor, o app, o código e o desenvolvedor são os mesmos, e os endereços antigos do site e do GitHub redirecionam. A versão analisada é a 1.0.61; a 1.0.63, de 2 de dezembro de 2026, é mais recente, não foi analisada e, segundo o projeto, ainda mostra o nome PocketLLM Lite dentro do app.",
    metaDescription:
      "Análise do Blorple: app Android grátis (MIT) que executa modelos GGUF no celular ou usa seu servidor Ollama. Não testado; fontes checadas.",
    twitterDescription:
      "Análise do Blorple: chat local para Android, no aparelho ou pelo seu servidor. Grátis e com licença MIT; o que as fontes confirmam e o que não.",
    audience:
      'Usuários de Android e entusiastas que querem um app local de chat e documentos e precisam saber o que o projeto documenta, o que admite não ter verificado e quanto custa.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Blorple',
    targetKeywords: [
      'análise pocketllm lite',
      'blorple android',
      'pocketllm lite android',
      'app de chat com ia local android',
      'app llm offline android',
      'cliente ollama android',
      'app llm de código aberto android',
      'llm no aparelho apk android',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**O Blorple (versão 1.0.61, lançada em 30 de novembro de 2026) é um app de chat para Android, gratuito e de código aberto, que executa modelos no celular ou em um servidor sob seu controle.** No aparelho, ele roda modelos GGUF com llama.cpp e, desde a v1.0.60, os APKs são assinados com uma chave de produção; segundo as notas da versão, a v1.0.61 não foi testada em um celular físico.",
    quickAnswerTop: {
      pt: {
        question: 'O Blorple executa modelos de IA no próprio celular?',
        answer:
          "Segundo o projeto, sim: modelos GGUF rodam com llama.cpp no APK arm64-v8a e na compilação x86_64 voltada a emuladores. O mantenedor divulga velocidades de um único celular, um Pixel 10, medidas antes da v1.0.61. A compilação de 32 bits armeabi-v7a só funciona com um servidor como o Ollama.",
        bullets: [
          'O chat guarda histórico, ramificações, personas e prompts de sistema por conversa.',
          'Arquivos PDF, TXT, Markdown e CSV podem ser consultados por busca por palavras-chave, semântica ou híbrida.',
          'O modo Strict Offline bloqueia o tráfego do app fora do loopback, e um registro de auditoria lista os destinos de rede.',
          'Uma edição web roda no navegador com o seu próprio endpoint Ollama ou compatível com OpenAI.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Blorple?', anchor: 'what-is-blorple' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Fluxo de dados e privacidade', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'O Blorple é um app Android com licença MIT que conversa com modelos executados no celular ou no seu próprio servidor Ollama ou compatível com OpenAI.' },
  { type: 'plain-terms', text: 'Você instala um APK do GitHub, baixa um modelo pequeno no app ou o aponta para um servidor em casa e então conversa ou faz perguntas sobre os seus próprios documentos, sem conta.' },
],
        items: ["Manutenção: a versão 1.0.61 saiu em 30 de novembro de 2026, portanto não cabe aviso de projeto abandonado.","Custo: grátis, sem conta e, segundo o README, sem anúncios nem SDKs de análise.","Motores: modelos GGUF no celular com llama.cpp, um servidor Ollama ou qualquer endpoint compatível com OpenAI; pacotes Cactus antigos continuam carregando.","Assinatura: desde a v1.0.60 os APKs usam uma chave de produção; versões até a v1.0.58 usavam um certificado de depuração.","Autoria: Prashant C é apontado como criador e mantenedor principal."],
        callouts: [
  { type: 'note', text: "Esta análise se baseia no site do projeto, na versão v1.0.61 do GitHub e em documentos do repositório, verificados em 1 de dezembro de 2026 após correções do mantenedor. O PromptQuorum não instalou nem testou o app, então velocidade, qualidade das respostas e estabilidade não foram avaliadas." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'O que é o Blorple?',
        content: [
  "**O Blorple é um espaço de trabalho de IA para Android com foco local, feito em Flutter e acompanhado de uma edição web.** O projeto o descreve como um app em que conversas, documentos, memórias e modelos ficam sob controle do usuário; o repositório no GitHub foi criado em 9 de dezembro de 2025, e o arquivo AUTHORS aponta Prashant C como criador e mantenedor principal.",
  "Ele separa o app do motor de inferência e oferece três caminhos: modelos GGUF no celular com llama.cpp (pelo pacote llamadart), um servidor Ollama em loopback ou em uma rede local confiável e qualquer endpoint compatível com OpenAI configurável.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
  '**O Blorple é distribuído como arquivos APK no GitHub Releases, além de uma edição para navegador; nenhuma página de loja é indicada e não há app para iOS.**',
],
        columns: ['Opção', 'Onde obter'],
        rows: [
  { 'Opção': 'Android, a maioria dos celulares', 'Onde obter': "[APK arm64-v8a](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), cerca de 161 MB, com inferência no aparelho" },
  { 'Opção': 'Android, antigos ou x86', 'Onde obter': "[APKs armeabi-v7a e x86_64](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61); a compilação de 32 bits armeabi-v7a não tem inferência no aparelho, já a x86_64 inclui o llama.cpp e é voltada a emuladores" },
  { 'Opção': 'Edição web', 'Onde obter': '[Abrir o app web](https://www.blorple.app/#/app); exige o seu próprio endpoint Ollama ou compatível com OpenAI' },
  { 'Opção': 'Site', 'Onde obter': '[www.blorple.app](https://www.blorple.app)' },
  { 'Opção': 'Código-fonte', 'Onde obter': '[Repositório no GitHub](https://github.com/blorpleapp/blorple), licença MIT' },
],
        note: "Versão analisada: 1.0.61, publicada em 30 de novembro de 2026 com um arquivo SHA256SUMS; requer Android 7.0 (API 24) ou posterior. Desde a v1.0.60 os APKs são assinados com uma chave de produção, SHA-256 do certificado C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64, publicado no [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). Se você usa uma versão até a v1.0.58 no Android 7 ou 8, faça backup antes: o SECURITY.md diz que é preciso desinstalar, enquanto as notas da v1.0.60 dizem que a atualização é direta. O README e o arquivo de limitações conhecidas ainda citam a assinatura de depuração. A instalação exige permitir fontes desconhecidas. Segundo o README, um modelo de 0,6 a 1,7 bilhão de parâmetros em Q4 é um download de cerca de 0,4 a 1,2 GB.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
  '**Os passos seguem o início rápido de cinco minutos do próprio projeto; a PromptQuorum não os executou.**',
],
        numberedItems: [
  {
    title: 'Instale o APK',
    whyItMatters: "Baixe o arquivo arm64-v8a na página da versão, compare com o SHA256SUMS.txt, confira o certificado de assinatura com o SECURITY.md e instale.",
  },
  {
    title: 'Conclua a configuração inicial',
    whyItMatters: 'Escolha suas permissões de rede; as verificações de atualização e a busca de modelos on-line são opcionais.',
  },
  {
    title: 'Escolha o ambiente de execução',
    whyItMatters: 'Baixe um modelo pequeno do catálogo para uso no aparelho ou informe nas configurações a URL de um servidor Ollama ou compatível com OpenAI.',
  },
  {
    title: 'Converse ou importe documentos',
    whyItMatters: 'Segundo o README, o modelo selecionado produz cada resposta, e o app avisa quando falta um pré-requisito em vez de simular uma resposta.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
  '**Cada item abaixo vem do README ou das notas da versão; nenhum foi testado de forma independente.**',
],
        items: ["**Espaço de chat.** Chat em streaming com histórico, ramificações, tags, personas, prompts, habilidades e prompts de sistema por conversa.","**Modelos.** Um catálogo inicial de modelos GGUF ordenados pela memória do aparelho, busca no Hugging Face e importação de arquivos .gguf locais.","**Busca na web.** Funciona sem chave de API com DuckDuckGo, Wikipédia e arXiv, ou com seus próprios provedores, como Tavily, Brave, Exa ou um servidor SearXNG próprio; segundo as notas da v1.0.60, provedores que exigem chave só foram testados com respostas simuladas.","**Ferramentas e raciocínio.** Segundo a v1.0.61, cada mensagem é verificada antes, as ferramentas só são oferecidas quando a mensagem as pede e modelos de raciocínio pensam apenas em perguntas mais difíceis, com orçamento de 512 tokens.","**Documentos, voz e recursos para desenvolvedores.** Busca em PDF, TXT, Markdown e CSV com referências às fontes, memórias locais, transcrição com Whisper, conversão de texto em fala, OCR do Android para alfabeto latino, Prompt Lab, benchmarks e um servidor compatível com OpenAI limitado por padrão ao loopback."],
        note: "A versão 1.0.61 foi verificada em um emulador Android com Qwen3 0.6B, não em um celular físico. O README lista inglês, espanhol, híndi, japonês, coreano e chinês nas telas principais; as demais configurações continuam em inglês e os textos não ingleses são marcados como não revisados.",
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
  '**O README afirma que conversas, documentos, índices e memórias ficam na sandbox do app, que a inferência no aparelho não envia nada para fora e que não há SDKs de anúncios, análise ou rastreamento.** Segundo o projeto, um teste de regressão no repositório faz a compilação falhar se tais SDKs aparecerem.',
  "O uso de rede deve ser explícito: busca e download de modelos, checagem de atualizações, busca na web, leitura de páginas e motores remotos configurados por você contatam os destinos exibidos. O modo Strict Offline bloqueia o tráfego do app fora do loopback, um registro lista os destinos e os backups usam AES-256-GCM com chave derivada da senha. Um prompt enviado a um servidor Ollama ou compatível com OpenAI sai do celular para esse servidor, e uma consulta de busca vai para o provedor usado.",
],
        callouts: [
  { type: 'note', text: "O Strict Offline é um limite no nível do aplicativo, não um firewall do aparelho, e o arquivo de segurança avisa que o servidor de API opcional do app não tem TLS nem lista de permissões CORS, por isso deve ficar em loopback ou em rede confiável. São declarações do próprio projeto; o PromptQuorum não inspecionou o tráfego de rede." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
  '**Usuários de Android que já rodam Ollama** e querem um cliente para o celular com busca em documentos e registro de auditoria.',
  '**Entusiastas que querem uma base de código com licença MIT** que possam ler, compilar com Flutter e adaptar.',
  "**Curiosos sobre modelos no aparelho** que aceitem um app instalado fora de lojas, com números de velocidade de um único celular.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: ["**Desempenho no aparelho.** Os únicos números em celular são do próprio mantenedor, em um Pixel 10 (Tensor G5, 12 GB), só CPU, em 26 de novembro de 2026: medianas de cerca de 15 a 28 tokens por segundo em cinco modelos de 360 milhões a 1,7 bilhão de parâmetros. Nenhum outro celular foi medido.","**Versão atual.** As notas da v1.0.61 relatam testes apenas em emulador.","**Documentação atrasada.** O README e o arquivo de limitações conhecidas ainda descrevem compilações com assinatura de depuração, e a tabela do README cita só o Tavily para busca na web; esta análise segue as notas mais novas e o SECURITY.md.","**Componentes antigos.** Segundo o arquivo de limitações conhecidas, o pacote Cactus Flutter, mantido para pacotes de modelos antigos e a transcrição com Whisper, está arquivado na origem desde julho de 2026.","**Privacidade e qualidade.** A ausência de rastreamento, o registro e a criptografia dos backups não foram inspecionados, o certificado de assinatura não foi conferido em um APK baixado e a qualidade das respostas não foi avaliada."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
  { 'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)', 'Plataformas': 'iOS, Android', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Tem versões na App Store e no Google Play' },
  { 'App': '[Maid](/pt/power-local-llm/maid-review)', 'Plataformas': 'Android, iOS', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'App Flutter de código aberto que também funciona com Ollama e APIs compatíveis com OpenAI' },
  { 'App': '[MLC Chat](/pt/power-local-llm/mlc-chat-review)', 'Plataformas': 'iOS, Android', 'Preço / licença': 'Grátis / Apache 2.0', 'Diferença principal': 'Ambiente móvel multiplataforma baseado no MLC LLM' },
],
        note: 'São as análises de chat móvel mais próximas na PromptQuorum; confirme preço, licença e plataformas atuais de cada app na página dele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
  {
    q: 'O que a edição web faz?',
    a: 'É uma versão para navegador baseada em Next.js, que guarda os dados no IndexedDB e conversa com um endpoint Ollama ou compatível com OpenAI sob o seu controle; segundo o README, ela não inclui o ambiente de execução do Android no aparelho.',
  },
  {
    q: 'Qual APK devo baixar?',
    a: "Use arm64-v8a na maioria dos celulares a partir de 2017. A x86_64 é voltada a emuladores e inclui o llama.cpp; a compilação de 32 bits armeabi-v7a não tem inferência no aparelho.",
  },
  {
    q: 'Funciona sem internet?',
    a: 'Segundo o projeto, o chat no aparelho não precisa de rede depois que um modelo é instalado, e o modo Strict Offline pode bloquear o tráfego do próprio app fora do loopback; o primeiro download de modelo e a busca web precisam de conexão.',
  },
  {
    q: 'O app está disponível em outros idiomas?',
    a: "Em parte. Segundo o README, o seletor de idioma cobre inglês, espanhol, híndi, japonês, coreano e chinês nas telas principais; as demais configurações continuam em inglês e os textos não ingleses não foram revisados.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
  "O Blorple é uma forma ativamente atualizada e com licença MIT de levar ao Android um espaço de chat e documentos documentado e com foco local, com escolha clara entre modelos GGUF no aparelho e seu próprio servidor. Agora há um mantenedor identificado e APKs assinados para produção. Ele continua distribuído fora do Google Play, os números de velocidade vêm de um único celular e de testes do mantenedor, e a v1.0.61 só foi conferida em emulador. Serve para usuários de Android dispostos a instalar um APK e testar por conta própria; quem precisa de um app de loja com desempenho verificado no seu tipo de celular deve esperar.",
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: ["[Site do Blorple](https://www.blorple.app) — recursos, política de privacidade, perguntas frequentes, benchmarks e histórico de mudanças, verificado em 1 de dezembro de 2026.","[Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — lista de APKs e notas de verificação, publicada em 30 de novembro de 2026.","[Repositório do Blorple](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [compatibilidade de aparelhos](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) e [limitações conhecidas](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md), verificados em 1 de dezembro de 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
  '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto com modelos no aparelho para iOS e Android.',
  '[Análise do Maid](/pt/power-local-llm/maid-review) — um app Flutter de código aberto para modelos locais e remotos.',
  '[Assistentes de chat comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — a comparação de categoria a que esta análise pertence.',
  '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-ar.webp',
    title: 'مراجعة Blorple (سابقًا PocketLLM Lite): تطبيق دردشة بالذكاء الاصطناعي المحلي لـ Android',
    seoTitle: 'مراجعة Blorple (سابقًا PocketLLM Lite): دردشة AI محلية لـ Android',
    intro:
      "Blorple تطبيق دردشة لـ Android، مجاني وبرخصة MIT، يشغّل نماذج GGUF على الهاتف أو يتصل بخادم Ollama أو خادم متوافق مع OpenAI تملكه. يطوّره ويتولى صيانته Prashant C ([@Mr-Dark-debug](https://github.com/Mr-Dark-debug))، والشيفرة موجودة في [منظمة blorpleapp على GitHub](https://github.com/blorpleapp/blorple)، وللمنتج موقع خاص هو [www.blorple.app](https://www.blorple.app). تستند هذه المراجعة إلى ذلك الموقع وإصدار GitHub v1.0.61 ووثائق المستودع، وقد جرى التحقق منها في 1 ديسمبر 2026 بعد أن أرسل المشرف على المشروع تصحيحات إلى PromptQuorum؛ ولم تثبّت PromptQuorum التطبيق أو تختبره. كان Blorple يحمل اسم PocketLLM Lite حتى 2 ديسمبر 2026؛ ويقول المطوّر إن التطبيق والشيفرة والمطوّر هم أنفسهم، وإن عناوين الموقع وGitHub القديمة تعيد التوجيه. النسخة التي جرت مراجعتها هي 1.0.61؛ أما 1.0.63 الصادرة في 2 ديسمبر 2026 فهي أحدث ولم تُراجَع، ووفق المشروع ما زال الاسم PocketLLM Lite يظهر داخل التطبيق.",
    metaDescription:
      "مراجعة Blorple: تطبيق Android مجاني برخصة MIT يشغّل نماذج GGUF على الهاتف أو يستخدم خادم Ollama الخاص بك. لم يُختبر؛ المصادر مُراجَعة.",
    twitterDescription:
      "مراجعة Blorple: تطبيق دردشة محلي أولاً لـ Android، على الجهاز أو عبر خادمك. مجاني وبرخصة MIT؛ ما تؤكده المصادر وما لا تؤكده.",
    audience:
      'مستخدمو Android والمهتمون بالتجريب الذين يريدون تطبيق دردشة ومستندات محلي الطابع ويحتاجون إلى معرفة ما يوثّقه المشروع وما يقرّ بأنه لم يُتحقق منه وكم يكلّف.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Blorple',
    targetKeywords: [
      'مراجعة pocketllm lite',
      'blorple android',
      'pocketllm lite android',
      'تطبيق دردشة ذكاء اصطناعي محلي android',
      'تطبيق llm بدون إنترنت android',
      'عميل ollama لنظام android',
      'تطبيق llm مفتوح المصدر android',
      'llm على الجهاز apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple (الإصدار 1.0.61، الصادر في 30 نوفمبر 2026) تطبيق دردشة لـ Android مجاني ومفتوح المصدر يشغّل النماذج على الهاتف أو على خادم تتحكم به.** يعمل الاستدلال على الجهاز بنماذج GGUF عبر llama.cpp، ومنذ v1.0.60 تُوقَّع ملفات APK بمفتاح إنتاج؛ وتفيد ملاحظات الإصدار بأن v1.0.61 لم يُختبر على هاتف حقيقي.",
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل Blorple نماذج الذكاء الاصطناعي على الهاتف نفسه؟',
        answer:
          "بحسب المشروع، نعم: تعمل نماذج GGUF عبر llama.cpp في ملف APK لمعمارية arm64-v8a وفي نسخة x86_64 المخصصة للمحاكيات. وأرقام السرعة التي نشرها المشرف تخص هاتفًا واحدًا هو Pixel 10 وقيست قبل v1.0.61. أما نسخة armeabi-v7a ذات 32 بت فلا تعمل إلا عبر خادم مثل Ollama.",
        bullets: [
          'تحفظ الدردشة السجل والتفرعات والشخصيات وتعليمات النظام لكل محادثة.',
          'يمكن البحث في ملفات PDF وTXT وMarkdown وCSV بالكلمات المفتاحية أو دلاليًا أو بطريقة هجينة.',
          'يحظر وضع Strict Offline حركة مرور التطبيق خارج loopback، ويسرد سجل التدقيق وجهات الشبكة.',
          'تعمل نسخة ويب في المتصفح مع نقطة Ollama أو نقطة متوافقة مع OpenAI تملكها.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Blorple؟', anchor: 'what-is-blorple' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'تدفق البيانات والخصوصية', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple تطبيق Android بترخيص MIT يدردش مع نماذج تعمل على الهاتف أو على خادم Ollama أو خادم متوافق مع OpenAI تملكه.' },
  { type: 'plain-terms', text: 'تثبّت ملف APK من GitHub، وتنزّل نموذجًا صغيرًا إلى التطبيق أو توجّهه إلى خادم في منزلك، ثم تدردش أو تسأل عن مستنداتك دون حساب.' },
],
        items: ["الصيانة: صدر الإصدار 1.0.61 في 30 نوفمبر 2026، لذا لا ينطبق تحذير المشروع المهمل.","التكلفة: مجاني ودون حساب، ووفق ملف README لا إعلانات ولا حزم تحليلات.","طرق التشغيل: نماذج GGUF على الهاتف عبر llama.cpp، أو خادم Ollama، أو أي نقطة نهاية متوافقة مع OpenAI؛ ولا تزال حزم Cactus القديمة تُحمَّل.","التوقيع: منذ v1.0.60 تُوقَّع ملفات APK بمفتاح إنتاج؛ أما الإصدارات حتى v1.0.58 فاستخدمت شهادة تصحيح.","المطوّر: Prashant C، المذكور بوصفه منشئ المشروع والمشرف الرئيسي عليه."],
        callouts: [
  { type: 'note', text: "تستند هذه المراجعة إلى موقع المشروع وإصدار GitHub v1.0.61 ووثائق المستودع، وقد جرى التحقق منها في 1 ديسمبر 2026 بعد تصحيحات من المشرف. لم تثبّت PromptQuorum التطبيق أو تختبره، لذا لم تُقيَّم السرعة أو جودة الإجابات أو الاستقرار." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'ما هو Blorple؟',
        content: [
  "**Blorple مساحة عمل للذكاء الاصطناعي على Android تعطي الأولوية للتشغيل المحلي، مبنية بـ Flutter ومعها نسخة ويب.** يصفه المشروع بأنه تطبيق تبقى فيه المحادثات والمستندات والذكريات والنماذج تحت سيطرة المستخدم؛ وقد أُنشئ مستودع GitHub في 9 ديسمبر 2025، ويذكر ملف AUTHORS أن Prashant C هو منشئ المشروع والمشرف الرئيسي عليه.",
  "يفصل التطبيق عن محرك الاستدلال ويتيح ثلاث طرق: نماذج GGUF على الهاتف عبر llama.cpp (من خلال حزمة llamadart)، وخادم Ollama على الاسترجاع المحلي أو على شبكة محلية موثوقة، وأي نقطة نهاية متوافقة مع OpenAI يمكن إعدادها.",
],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
  '**يُوزَّع Blorple بوصفه ملفات APK على GitHub Releases مع نسخة للمتصفح؛ ولا يوجد رابط لصفحة متجر ولا تطبيق لنظام iOS.**',
],
        columns: ['الخيار', 'كيف تحصل عليه'],
        rows: [
  { 'الخيار': 'Android، معظم الهواتف', 'كيف تحصل عليه': "[ملف APK لمعمارية arm64-v8a](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)، نحو 161 MB، ويتضمن الاستدلال على الجهاز" },
  { 'الخيار': 'Android، الأقدم أو x86', 'كيف تحصل عليه': "[ملفا APK لمعماريتي armeabi-v7a وx86_64](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)؛ نسخة armeabi-v7a ذات 32 بت بلا استدلال على الجهاز، أما x86_64 فتتضمن llama.cpp وهي مخصصة للمحاكيات" },
  { 'الخيار': 'نسخة الويب', 'كيف تحصل عليه': '[افتح تطبيق الويب](https://www.blorple.app/#/app)؛ يتطلب نقطة Ollama أو نقطة متوافقة مع OpenAI تملكها' },
  { 'الخيار': 'الموقع', 'كيف تحصل عليه': '[www.blorple.app](https://www.blorple.app)' },
  { 'الخيار': 'الشيفرة المصدرية', 'كيف تحصل عليه': '[مستودع GitHub](https://github.com/blorpleapp/blorple)، ترخيص MIT' },
],
        note: "الإصدار المُراجَع: 1.0.61، نُشر في 30 نوفمبر 2026 مع ملف SHA256SUMS؛ ويتطلب Android 7.0 (API 24) أو أحدث. منذ v1.0.60 تُوقَّع ملفات APK بمفتاح إنتاج، وبصمة SHA-256 للشهادة هي C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64 كما وردت في [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md). إذا كنت تستخدم إصدارًا حتى v1.0.58 على Android 7 أو 8 فخذ نسخة احتياطية أولًا: يقول SECURITY.md إن إلغاء التثبيت لازم، بينما تقول ملاحظات v1.0.60 إن التحديث يتم مباشرة. ولا يزال ملف README وملف القيود المعروفة يتضمنان العبارات القديمة عن توقيع التصحيح. يتطلب التثبيت السماح بالمصادر غير المعروفة. ووفق README، فإن تنزيل نموذج من 0.6B إلى 1.7B بصيغة Q4 يبلغ نحو 0.4 إلى 1.2 GB.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
  '**تتبع الخطوات دليل البدء السريع الذي يقدّمه المشروع نفسه (خمس دقائق)؛ ولم تنفّذها PromptQuorum.**',
],
        numberedItems: [
  {
    title: 'ثبّت ملف APK',
    whyItMatters: "نزّل ملف arm64-v8a من صفحة الإصدار، وقارنه بملف SHA256SUMS.txt، وتحقق من شهادة التوقيع وفق SECURITY.md ثم ثبّته.",
  },
  {
    title: 'أكمل الإعداد الأولي',
    whyItMatters: 'اختر أذونات الشبكة؛ فالتحقق من التحديثات وتصفح النماذج عبر الإنترنت اختياريان.',
  },
  {
    title: 'اختر بيئة التشغيل',
    whyItMatters: 'نزّل نموذجًا صغيرًا من الفهرس للاستخدام على الجهاز، أو أدخل في الإعدادات عنوان خادم Ollama أو خادم متوافق مع OpenAI.',
  },
  {
    title: 'دردش أو استورد مستندات',
    whyItMatters: 'بحسب README يولّد النموذج المحدد كل إجابة، وينبّه التطبيق عند غياب أحد المتطلبات بدل اصطناع رد.',
  },
],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
  '**كل بند أدناه مأخوذ من README أو ملاحظات الإصدار، ولم يُختبر أي منها بصورة مستقلة.**',
],
        items: ["**مساحة الدردشة.** دردشة متدفقة مع السجل والتفرعات والوسوم والشخصيات والمطالبات والمهارات ومطالبات النظام لكل محادثة.","**النماذج.** فهرس أولي لنماذج GGUF مرتّب حسب ذاكرة الجهاز، وبحث في Hugging Face، واستيراد ملفات .gguf المحلية.","**البحث على الويب.** يعمل دون مفتاح API عبر DuckDuckGo وWikipedia وarXiv، أو مع مزوّدين تختارهم مثل Tavily أو Brave أو Exa أو خادم SearXNG تستضيفه بنفسك؛ وتفيد ملاحظات v1.0.60 بأن المزوّدين الذين يتطلبون مفتاحًا اختُبروا بردود محاكاة فقط.","**الأدوات والاستدلال المنطقي.** وفق v1.0.61، تُفحص كل رسالة أولًا، ولا تُعرض الأدوات إلا حين تطلبها الرسالة، ولا تفكر نماذج الاستدلال إلا في الأسئلة الأصعب ضمن حد 512 رمزًا.","**المستندات والصوت وميزات المطورين.** بحث في ملفات PDF وTXT وMarkdown وCSV مع الإشارة إلى المصادر، وذكريات محلية، ونسخ صوتي بـ Whisper، وتحويل النص إلى كلام، وOCR من Android للنص اللاتيني، وPrompt Lab، واختبارات أداء، وخادم متوافق مع OpenAI مقيّد افتراضيًا بالاسترجاع المحلي."],
        note: "جرى التحقق من الإصدار 1.0.61 على محاكي Android بنموذج Qwen3 0.6B، لا على هاتف حقيقي. ويذكر README أن الشاشات الأساسية تدعم الإنجليزية والإسبانية والهندية واليابانية والكورية والصينية، بينما تبقى بقية الإعدادات بالإنجليزية، وتُوصف النصوص غير الإنجليزية بأنها غير مُراجَعة.",
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
  '**يذكر README أن المحادثات والمستندات والفهارس والذكريات تبقى داخل صندوق عزل التطبيق، وأن الاستدلال على الجهاز لا يرسل شيئًا إلى الخارج، وأنه لا تتضمن حزم SDK للإعلانات أو التحليلات أو التتبع.** ويقال إن اختبار انحدار في المستودع يُفشل البناء إذا ظهرت مثل هذه الحزم.',
  "يُفترض أن يكون استخدام الشبكة صريحًا: فالبحث عن النماذج وتنزيلها وفحص التحديثات والبحث على الويب وقراءة الصفحات والمشغّلات البعيدة التي تُعدّها تتصل بالوجهات المعروضة. ويحجب وضع Strict Offline حركة التطبيق خارج الاسترجاع المحلي، ويعرض سجل التدقيق الوجهات، وتستخدم النسخ الاحتياطية AES-256-GCM بمفتاح مشتق من كلمة المرور. والمطالبة المرسلة إلى خادم Ollama أو خادم متوافق مع OpenAI تغادر الهاتف إلى ذلك الخادم، ويُرسل استعلام البحث إلى مزوّد البحث المستخدم.",
],
        callouts: [
  { type: 'note', text: "Strict Offline حدّ على مستوى التطبيق وليس جدارًا ناريًا للجهاز، وينبّه ملف الأمان إلى أن خادم API الاختياري داخل التطبيق بلا TLS ولا قائمة سماح CORS، لذا ينبغي إبقاؤه على الاسترجاع المحلي أو شبكة موثوقة. هذه أقوال المشروع نفسه، ولم تفحص PromptQuorum حركة الشبكة." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
  '**مستخدمو Android الذين يشغّلون Ollama أصلًا** ويريدون عميلًا للهاتف مع بحث في المستندات وسجل تدقيق.',
  '**المهتمون بالتجريب الذين يريدون شيفرة بترخيص MIT** يمكنهم قراءتها وبناءها بـ Flutter وتعديلها.',
  "**المهتمون بالنماذج على الجهاز** ممن يقبلون تطبيقًا مثبتًا من خارج المتاجر وأرقام سرعة من هاتف واحد فقط.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: ["**الأداء على الجهاز.** أرقام الهاتف الوحيدة هي قياسات المشرف نفسه على Pixel 10 (Tensor G5 و12 GB) بالمعالج المركزي فقط في 26 نوفمبر 2026: وسيط يتراوح بين نحو 15 و28 رمزًا في الثانية على خمسة نماذج من 360M إلى 1.7B معامل. ولم يُقَس أي هاتف آخر.","**الإصدار الحالي.** لا تذكر ملاحظات v1.0.61 سوى اختبارات على محاكي.","**تأخر الوثائق.** لا يزال README وملف القيود المعروفة يصفان نسخًا موقّعة بشهادة تصحيح، ولا يذكر جدول README للبحث على الويب سوى Tavily؛ وتتبع هذه المراجعة ملاحظات الإصدار الأحدث وملف SECURITY.md.","**مكونات قديمة.** وفق ملف القيود المعروفة، فإن حزمة Cactus Flutter المُبقاة لحزم النماذج القديمة وللنسخ الصوتي بـ Whisper مؤرشفة من مصدرها منذ يوليو 2026.","**الخصوصية والجودة.** لم يُفحص ادعاء عدم التتبع ولا سجل التدقيق ولا تشفير النسخ الاحتياطية، ولم تُطابق شهادة التوقيع مع ملف APK منزَّل، ولم تُقيَّم جودة الإجابات."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
  { 'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)', 'المنصات': 'iOS وAndroid', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': 'له إصدارات في App Store وGoogle Play' },
  { 'التطبيق': '[Maid](/ar/power-local-llm/maid-review)', 'المنصات': 'Android وiOS', 'السعر / الرخصة': 'مجاني / MIT', 'الفرق الأبرز': 'تطبيق Flutter مفتوح المصدر يعمل أيضًا مع Ollama وواجهات متوافقة مع OpenAI' },
  { 'التطبيق': '[MLC Chat](/ar/power-local-llm/mlc-chat-review)', 'المنصات': 'iOS وAndroid', 'السعر / الرخصة': 'مجاني / Apache 2.0', 'الفرق الأبرز': 'بيئة تشغيل للجوال متعددة المنصات مبنية على MLC LLM' },
],
        note: 'هذه أقرب مراجعات تطبيقات الدردشة للجوال على PromptQuorum؛ تحقق من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
  {
    q: 'ماذا تفعل نسخة الويب؟',
    a: 'هي نسخة متصفح مبنية على Next.js تحفظ بياناتها في IndexedDB وتتحدث مع نقطة Ollama أو نقطة متوافقة مع OpenAI تتحكم بها؛ وبحسب README لا تتضمن بيئة التشغيل الخاصة بـ Android على الجهاز.',
  },
  {
    q: 'أي ملف APK أنزّل؟',
    a: "استخدم arm64-v8a لمعظم الهواتف منذ 2017. أما x86_64 فمخصصة للمحاكيات وتتضمن llama.cpp، ونسخة armeabi-v7a ذات 32 بت بلا استدلال على الجهاز.",
  },
  {
    q: 'هل يعمل دون إنترنت؟',
    a: 'بحسب المشروع لا تحتاج الدردشة على الجهاز إلى شبكة بعد تثبيت نموذج، ويمكن لوضع Strict Offline حظر حركة التطبيق خارج loopback؛ أما أول تنزيل لنموذج والبحث على الويب فيحتاجان إلى اتصال.',
  },
  {
    q: 'هل التطبيق متاح بلغات أخرى؟',
    a: "جزئيًا. وفق README، يشمل اختيار اللغة الإنجليزية والإسبانية والهندية واليابانية والكورية والصينية في الشاشات الأساسية، وتبقى بقية الإعدادات بالإنجليزية، والنصوص غير الإنجليزية غير مُراجَعة.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
  "Blorple خيار يُحدَّث بنشاط وبرخصة MIT يضع على هاتف Android مساحة دردشة ومستندات موثّقة تعطي الأولوية للتشغيل المحلي، مع خيار واضح بين نماذج GGUF على الجهاز وخادمك الخاص. وبات له الآن مشرف معلن الاسم وملفات APK موقّعة بمفتاح إنتاج. لكنه لا يزال يُوزَّع خارج Google Play، وأرقام سرعته تأتي من اختبارات المشرف على هاتف واحد، ولم يُفحص v1.0.61 إلا على محاكي. وهو يناسب مستخدمي Android المستعدين لتثبيت ملف APK واختباره بأنفسهم؛ أما من يحتاج إلى تطبيق من متجر بأداء متحقق منه على نوع هاتفه فالأفضل أن ينتظر.",
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: ["[موقع Blorple](https://www.blorple.app) — الميزات وسياسة الخصوصية والأسئلة الشائعة واختبارات الأداء وسجل التغييرات، جرى التحقق في 1 ديسمبر 2026.","[إصدار Blorple v1.0.61](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — قائمة ملفات APK وملاحظات التحقق، نُشر في 30 نوفمبر 2026.","[مستودع Blorple](https://github.com/blorpleapp/blorple) — ملف README و[AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md) و[SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md) و[توافق الأجهزة](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md) و[القيود المعروفة](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md)، جرى التحقق في 1 ديسمبر 2026."],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
  '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر بنماذج على الجهاز لنظامي iOS وAndroid.',
  '[مراجعة Maid](/ar/power-local-llm/maid-review) — تطبيق Flutter مفتوح المصدر للنماذج المحلية والبعيدة.',
  '[مقارنة مساعدي الدردشة](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة الفئة التي تنتمي إليها هذه المراجعة.',
  '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-zh.webp',
    title: 'Blorple 评测（原 PocketLLM Lite）：Android 本地优先 AI 聊天应用',
    seoTitle: 'Blorple（原 PocketLLM Lite）评测：Android 本地AI聊天',
    intro:
      "Blorple 是一款免费、采用 MIT 许可的 Android 聊天应用，可在手机上运行 GGUF 模型，也可连接您自己的 Ollama 或兼容 OpenAI 的服务器。它由 Prashant C（[@Mr-Dark-debug](https://github.com/Mr-Dark-debug)）创建和维护；代码位于 [GitHub 上的 blorpleapp 组织](https://github.com/blorpleapp/blorple)，产品网站为 [www.blorple.app](https://www.blorple.app)。本评测依据该网站、GitHub v1.0.61 版本和仓库文档，在维护者向 PromptQuorum 发来更正后于 2026 年 12 月 1 日核对；PromptQuorum 未安装或测试该应用。Blorple 在 2026 年 12 月 2 日之前名为 PocketLLM Lite；开发者表示应用、代码和开发者均未改变，旧网站和旧 GitHub 地址会跳转。本文评测的版本是 1.0.61；2026 年 12 月 2 日发布的 1.0.63 更新，尚未评测，据项目称应用内仍显示 PocketLLM Lite 这一名称。",
    metaDescription:
      "Blorple 评测：免费、MIT 许可的 Android 应用，可在手机上运行 GGUF 模型，或使用您的 Ollama 服务器。未经实测，已核对公开资料。",
    twitterDescription:
      "Blorple 评测：本地优先的 Android 聊天应用，可在手机上运行或连接自有服务器。免费、MIT 许可；哪些信息有来源支持，哪些没有。",
    audience:
      '想要本地优先聊天与文档应用的 Android 用户和技术爱好者，需要了解项目记录了什么、承认哪些尚未验证，以及费用如何。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blorple 评测',
    targetKeywords: [
      'pocketllm lite 评测',
      'blorple android',
      'pocketllm lite android',
      '本地 ai 聊天应用 android',
      '离线 llm 应用 android',
      'android ollama 客户端',
      '开源 llm 应用 android',
      '设备端 llm apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple（1.0.61 版，2026 年 11 月 30 日发布）是一款免费开源的 Android 聊天应用，可在手机上或您掌控的服务器上运行模型。** 设备端推理通过 llama.cpp 运行 GGUF 模型，自 v1.0.60 起 APK 使用正式发布密钥签名；版本说明称 v1.0.61 未在实体手机上测试。",
    quickAnswerTop: {
      zh: {
        question: 'Blorple 能在手机本机运行 AI 模型吗？',
        answer:
          "据项目介绍，可以：arm64-v8a 版 APK 以及用于模拟器的 x86_64 版通过 llama.cpp 运行 GGUF 模型。维护者公布的速度数据仅来自一部手机（Pixel 10），且测于 v1.0.61 之前。32 位的 armeabi-v7a 版只能通过 Ollama 等服务器使用。",
        bullets: [
          '聊天支持历史记录、分支、人设和每个聊天独立的系统提示词。',
          'PDF、TXT、Markdown 和 CSV 可用关键词、语义或混合检索。',
          'Strict Offline 模式会阻止应用的非回环流量，审计日志列出网络目的地。',
          '网页版在浏览器中运行，连接你自己的 Ollama 或兼容 OpenAI 的端点。',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'Blorple 是什么？', anchor: 'what-is-blorple' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '来源已证实的功能', anchor: 'key-features' },
      { label: '数据流向与隐私', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们未能核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple 是采用 MIT 许可的 Android 应用，可与运行在手机上或你自己的 Ollama、兼容 OpenAI 的服务器上的模型聊天。' },
  { type: 'plain-terms', text: '你从 GitHub 安装 APK，把一个小模型下载进应用，或让它指向家中的服务器，然后无需账号即可聊天，或就自己的文档提问。' },
],
        items: ["维护：1.0.61 版于 2026 年 11 月 30 日发布，因此不适用项目停滞警告。","费用：免费，无需账号；据 README，不含广告或分析 SDK。","运行方式：通过 llama.cpp 在手机上运行 GGUF 模型、使用 Ollama 服务器或任意兼容 OpenAI 的端点；旧版 Cactus 模型包仍可加载。","签名：自 v1.0.60 起 APK 使用正式发布密钥签名；v1.0.58 及之前的版本使用调试证书。","开发者：Prashant C，项目列明其为创建者和主要维护者。"],
        callouts: [
  { type: 'note', text: "本评测依据项目网站、GitHub v1.0.61 版本和仓库文档，在维护者提出更正后于 2026 年 12 月 1 日核对。PromptQuorum 未安装或测试该应用，因此未评估速度、回答质量和稳定性。" },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'Blorple 是什么？',
        content: [
  "**Blorple 是一款以本地优先的 Android AI 工作区，使用 Flutter 开发，另有网页版。** 项目称该应用让聊天、文档、记忆和模型始终由用户掌控；GitHub 仓库创建于 2025 年 12 月 9 日，AUTHORS 文件列明 Prashant C 为创建者和主要维护者。",
  "它将应用与推理后端分离，提供三种方式：通过 llama.cpp（借助 llamadart 软件包）在手机上运行 GGUF 模型；使用本机回环或可信局域网中的 Ollama 服务器；以及任意可配置的兼容 OpenAI 的端点。",
],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
  '**Blorple 通过 GitHub Releases 分发 APK 文件，另有浏览器版；未链接任何应用商店页面，也没有 iOS 应用。**',
],
        columns: ['选项', '获取方式'],
        rows: [
  { '选项': 'Android，多数手机', '获取方式': "[arm64-v8a APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)，约 161 MB，支持设备端推理" },
  { '选项': 'Android，旧机型或 x86', '获取方式': "[armeabi-v7a 和 x86_64 APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61)；32 位 armeabi-v7a 版不支持设备端推理，x86_64 版包含 llama.cpp，面向模拟器" },
  { '选项': '网页版', '获取方式': '[打开网页应用](https://www.blorple.app/#/app)；需要你自己的 Ollama 或兼容 OpenAI 的端点' },
  { '选项': '官方网站', '获取方式': '[www.blorple.app](https://www.blorple.app)' },
  { '选项': '源代码', '获取方式': '[GitHub 仓库](https://github.com/blorpleapp/blorple)，MIT 许可' },
],
        note: "评测版本：1.0.61，2026 年 11 月 30 日发布并附 SHA256SUMS 文件；需要 Android 7.0（API 24）或更高版本。自 v1.0.60 起 APK 使用正式发布密钥签名，证书 SHA-256 为 C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64，公布于 [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md)。如果您在 Android 7 或 8 上使用 v1.0.58 及更早版本，请先备份：SECURITY.md 称需要卸载重装，而 v1.0.60 版本说明称可直接覆盖更新。README 和已知限制文件中仍保留调试签名的旧表述。安装需要允许未知来源。据 README，0.6B 至 1.7B 的 Q4 模型下载量约为 0.4 至 1.2 GB。",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
  '**以下步骤依据项目自己的五分钟快速入门；PromptQuorum 未实际运行。**',
],
        numberedItems: [
  {
    title: '安装 APK',
    whyItMatters: "从发布页面下载 arm64-v8a 文件，与 SHA256SUMS.txt 比对，按 SECURITY.md 核对签名证书后安装。",
  },
  {
    title: '完成首次引导',
    whyItMatters: '选择网络权限；更新检查和在线浏览模型都是可选的。',
  },
  {
    title: '选择运行方式',
    whyItMatters: '下载目录中的小模型供设备端使用，或在设置中填入 Ollama 或兼容 OpenAI 的服务器地址。',
  },
  {
    title: '聊天或导入文档',
    whyItMatters: '据 README，每条回答都由所选模型生成，缺少前提条件时应用会明确提示，而不是伪造回复。',
  },
],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
  '**以下每一项都来自 README 或发布说明，未经独立测试。**',
],
        items: ["**聊天工作区。** 流式聊天，支持历史记录、分支、标签、角色、提示词、技能和单独的系统提示词。","**模型。** 按设备内存排序的 GGUF 入门模型目录、Hugging Face 搜索，以及导入本地 .gguf 文件。","**网页搜索。** 通过 DuckDuckGo、Wikipedia 和 arXiv 无需 API 密钥即可使用，也可使用 Tavily、Brave、Exa 或自托管 SearXNG 等自选服务；v1.0.60 版本说明称，需要密钥的服务仅用模拟响应测试过。","**工具与推理。** 据 v1.0.61，每条消息会先经过判断，仅当消息需要时才提供工具，推理模型只在较难的问题上思考，且上限为 512 个 token。","**文档、语音与开发者功能。** 带来源引用的 PDF、TXT、Markdown、CSV 搜索，本地记忆，Whisper 转写，文字转语音，拉丁文字的 Android OCR，Prompt Lab，基准测试，以及默认仅绑定本机回环的兼容 OpenAI 服务器。"],
        note: "1.0.61 版仅在运行 Qwen3 0.6B 的 Android 模拟器上验证过，未在实体手机上验证。README 称主要界面支持英语、西班牙语、印地语、日语、韩语和中文；其他设置仍为英语，非英语文本标记为未经审校。",
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
  '**README 称，聊天、文档、索引和记忆都保存在应用沙盒内，设备端推理不向外发送任何内容，也不含广告、分析或追踪 SDK。** 据称仓库中有一项回归测试，一旦出现此类 SDK 就会让构建失败。',
  "联网行为按设计是显式的：模型搜索与下载、更新检查、网页搜索、网页读取以及您配置的远程运行端会连接界面显示的目标。Strict Offline 模式会阻止应用的非回环流量，审计日志列出目标地址，备份使用由密码派生密钥的 AES-256-GCM。发送给 Ollama 或兼容 OpenAI 服务器的提示词会离开手机到达该服务器，搜索请求会发送给所用的搜索服务商。",
],
        callouts: [
  { type: 'note', text: "Strict Offline 是应用层面的限制，并非设备防火墙；安全文件还提醒，可选的应用内 API 服务器没有 TLS 或 CORS 许可名单，因此应仅在本机回环或可信网络中使用。以上是项目自身的说法，PromptQuorum 未检查网络流量。" },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
  '**已经在运行 Ollama 的 Android 用户**，想要带文档检索和审计日志的手机客户端。',
  '**想要 MIT 许可代码库的技术爱好者**，可以阅读、用 Flutter 构建并改造。',
  "**对设备端模型感兴趣的人**，且能接受侧载应用、以及仅来自一部手机的速度数据。",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: ["**设备端性能。** 仅有的手机数据来自维护者本人于 2026 年 11 月 26 日在 Pixel 10（Tensor G5，12 GB）上仅用 CPU 的测量：五个 360M 至 1.7B 参数模型的中位数约为每秒 15 至 28 个 token。其他手机均未测量。","**当前版本。** v1.0.61 版本说明仅报告了模拟器测试。","**文档滞后。** README 和已知限制文件仍描述调试签名版本，README 表格中网页搜索也只提到 Tavily；本评测以较新的版本说明和 SECURITY.md 为准。","**旧组件。** 已知限制文件称，为旧模型包和 Whisper 转写保留的 Cactus Flutter 软件包，截至 2026 年 7 月已在上游归档。","**隐私与质量。** 未检查无跟踪声明、审计日志和备份加密，未用下载的 APK 核对签名证书，也未评估回答质量。"],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
  { '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)', '平台': 'iOS、Android', '价格 / 许可证': '免费 / MIT', '主要区别': '提供 App Store 和 Google Play 版本' },
  { '应用': '[Maid](/zh/power-local-llm/maid-review)', '平台': 'Android、iOS', '价格 / 许可证': '免费 / MIT', '主要区别': '开源 Flutter 应用，也支持 Ollama 和兼容 OpenAI 的 API' },
  { '应用': '[MLC Chat](/zh/power-local-llm/mlc-chat-review)', '平台': 'iOS、Android', '价格 / 许可证': '免费 / Apache 2.0', '主要区别': '基于 MLC LLM 的跨平台移动运行时' },
],
        note: '这些是 PromptQuorum 上最接近的移动聊天应用评测；请在各应用自己的页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
  {
    q: '网页版有什么用？',
    a: '它是基于 Next.js 的浏览器版本，数据保存在 IndexedDB，与你自己掌控的 Ollama 或兼容 OpenAI 的端点通信；据 README，它不含 Android 设备端运行时。',
  },
  {
    q: '应该下载哪个 APK？',
    a: "2017 年以后的大多数手机请选择 arm64-v8a。x86_64 版面向模拟器并包含 llama.cpp；32 位 armeabi-v7a 版不支持设备端推理。",
  },
  {
    q: '没有网络能用吗？',
    a: '据项目所述，安装模型后设备端聊天不需要网络，Strict Offline 模式可阻止应用自身的非回环流量；首次下载模型和网络搜索则需要联网。',
  },
  {
    q: '有其他语言版本吗？',
    a: "部分支持。据 README，语言选择器在主要界面支持英语、西班牙语、印地语、日语、韩语和中文；其他设置仍为英语，非英语文本未经审校。",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
  "Blorple 是一个持续积极更新、采用 MIT 许可的选择，可在 Android 手机上使用文档齐全、本地优先的聊天与文档工作区，并能在设备端 GGUF 模型与自有服务器之间清晰选择。现在它有署名的维护者，APK 也使用正式密钥签名。但它仍在 Google Play 之外分发，速度数据来自维护者在一部手机上的自测，v1.0.61 仅在模拟器上检查过。它适合愿意自行侧载并测试的 Android 用户；如果您需要经应用商店分发、且在同类手机上性能经过验证的应用，建议再等等。",
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: ["[Blorple 网站](https://www.blorple.app) — 功能、隐私政策、常见问题、基准测试和更新日志，2026 年 12 月 1 日核对。","[Blorple v1.0.61 版本](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — APK 列表和验证说明，2026 年 11 月 30 日发布。","[Blorple 仓库](https://github.com/blorpleapp/blorple) — README、[AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md)、[SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md)、[设备兼容性](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md)和[已知限制](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md)，2026 年 12 月 1 日核对。"],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
  '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费开源设备端聊天客户端。',
  '[Maid 评测](/zh/power-local-llm/maid-review) — 支持本地与远程模型的开源 Flutter 应用。',
  '[聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 本评测所属的类别对比。',
  '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: "2026-12-02",
    next_refresh_due: '2027-04-24',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/blorple-review-hero-ko.webp',
    title: 'Blorple 리뷰(이전 PocketLLM Lite): Android용 로컬 우선 AI 채팅 앱',
    seoTitle: 'Blorple 리뷰(이전 PocketLLM Lite): Android 로컬 AI 채팅',
    intro:
      "Blorple는 무료이며 MIT 라이선스인 Android 채팅 앱으로, GGUF 모델을 휴대폰에서 실행하거나 직접 운영하는 Ollama 또는 OpenAI 호환 서버에 연결합니다. Prashant C([@Mr-Dark-debug](https://github.com/Mr-Dark-debug))가 만들고 유지보수합니다. 코드는 [GitHub의 blorpleapp 조직](https://github.com/blorpleapp/blorple)에 있고 제품 사이트는 [www.blorple.app](https://www.blorple.app)입니다. 이 리뷰는 메인테이너가 PromptQuorum에 정정 사항을 보낸 뒤 2026년 12월 1일에 확인한 해당 사이트, GitHub v1.0.61 릴리스, 저장소 문서를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다. Blorple는 2026년 12월 2일까지 PocketLLM Lite라는 이름이었습니다. 개발자에 따르면 앱, 코드, 개발자는 그대로이며 이전 웹사이트와 GitHub 주소는 새 주소로 연결됩니다. 검토한 버전은 1.0.61입니다. 2026년 12월 2일에 나온 1.0.63은 더 최신이며 검토하지 않았고, 프로젝트에 따르면 앱 안에서는 아직 PocketLLM Lite라는 이름이 표시됩니다.",
    metaDescription:
      "Blorple 리뷰: GGUF 모델을 휴대폰에서 실행하거나 내 Ollama 서버를 쓰는 무료 MIT 라이선스 Android 앱. 직접 테스트하지 않았으며 공개 자료를 확인했습니다.",
    twitterDescription:
      "Blorple 리뷰: 기기에서 또는 내 서버로 쓰는 로컬 우선 Android 채팅 앱. 무료, MIT 라이선스. 자료로 확인되는 것과 아닌 것을 정리했습니다.",
    audience:
      '로컬 우선 채팅·문서 앱을 찾는 Android 사용자와 기술 애호가를 위해, 프로젝트가 문서화한 내용과 미검증으로 인정한 내용, 비용을 정리합니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blorple 리뷰',
    targetKeywords: [
      'pocketllm lite 리뷰',
      'blorple android',
      'pocketllm lite android',
      '로컬 ai 채팅 앱 android',
      '오프라인 llm 앱 android',
      'android ollama 클라이언트',
      '오픈소스 llm 앱 android',
      '온디바이스 llm apk',
    ],
    current_models_mentioned: ["Whisper","Qwen3","Gemma 3","Llama 3.2","SmolLM2"],
    current_hardware_mentioned: ['Android phone', 'arm64-v8a'],
    leadAnswerBlock:
      "**Blorple(버전 1.0.61, 2026년 11월 30일 출시)는 휴대폰이나 직접 관리하는 서버에서 모델을 실행하는 무료 오픈 소스 Android 채팅 앱입니다.** 기기 내 추론은 llama.cpp로 GGUF 모델을 실행하며, v1.0.60부터 APK는 프로덕션 키로 서명됩니다. 릴리스 노트에 따르면 v1.0.61은 실제 휴대폰에서 테스트되지 않았습니다.",
    quickAnswerTop: {
      ko: {
        question: 'Blorple는 AI 모델을 휴대폰에서 직접 실행합니까?',
        answer:
          "프로젝트에 따르면 가능합니다. arm64-v8a APK와 에뮬레이터용 x86_64 빌드에서 llama.cpp로 GGUF 모델이 실행됩니다. 메인테이너가 공개한 속도는 v1.0.61 이전에 Pixel 10 한 대에서 측정한 것뿐입니다. 32비트 armeabi-v7a 빌드는 Ollama 같은 서버를 통해서만 작동합니다.",
        bullets: [
          '채팅은 기록, 분기, 페르소나, 채팅별 시스템 프롬프트를 지원합니다.',
          'PDF, TXT, Markdown, CSV를 키워드·시맨틱·하이브리드 검색으로 찾을 수 있습니다.',
          'Strict Offline 모드는 앱의 루프백 외 트래픽을 차단하고, 감사 로그가 네트워크 대상을 나열합니다.',
          '웹 버전은 브라우저에서 직접 운영하는 Ollama 또는 OpenAI 호환 엔드포인트와 연결해 동작합니다.',
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Blorple란?', anchor: 'what-is-blorple' },
      { label: '입수 방법', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '출처로 확인된 기능', anchor: 'key-features' },
      { label: '데이터 흐름과 개인정보', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
  { type: 'one-sentence', text: 'Blorple는 휴대폰 또는 직접 운영하는 Ollama·OpenAI 호환 서버에서 실행되는 모델과 대화하는 MIT 라이선스 Android 앱입니다.' },
  { type: 'plain-terms', text: 'GitHub에서 APK를 설치하고 작은 모델을 앱에 내려받거나 집의 서버를 지정하면, 계정 없이 채팅하거나 자신의 문서에 대해 질문할 수 있습니다.' },
],
        items: ["유지보수: 버전 1.0.61이 2026년 11월 30일에 출시되어 방치 프로젝트 경고는 해당하지 않습니다.","비용: 무료이며 계정이 필요 없고, README에 따르면 광고나 분석 SDK가 없습니다.","실행 방식: llama.cpp를 통한 휴대폰 내 GGUF 모델, Ollama 서버 또는 임의의 OpenAI 호환 엔드포인트. 기존 Cactus 번들도 계속 불러옵니다.","서명: v1.0.60부터 APK는 프로덕션 키로 서명됩니다. v1.0.58까지의 릴리스는 디버그 인증서를 사용했습니다.","개발자: Prashant C가 제작자이자 수석 메인테이너로 명시되어 있습니다."],
        callouts: [
  { type: 'note', text: "이 리뷰는 메인테이너의 정정 후 2026년 12월 1일에 확인한 프로젝트 사이트, GitHub v1.0.61 릴리스, 저장소 문서를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았으므로 속도, 답변 품질, 안정성은 평가하지 않았습니다." },
],
      },
      overview: {
        id: 'what-is-blorple',
        title: 'Blorple란?',
        content: [
  "**Blorple는 Flutter로 만든 로컬 우선 Android AI 작업 공간이며 웹 에디션도 있습니다.** 프로젝트는 채팅, 문서, 메모리, 모델이 사용자의 통제 아래에 남는 앱이라고 설명합니다. GitHub 저장소는 2025년 12월 9일에 생성되었고, AUTHORS 파일은 Prashant C를 제작자이자 수석 메인테이너로 명시합니다.",
  "앱과 추론 백엔드를 분리해 세 가지 방식을 제공합니다. llama.cpp(llamadart 패키지)를 통한 휴대폰 내 GGUF 모델, 루프백 또는 신뢰할 수 있는 로컬 네트워크의 Ollama 서버, 설정 가능한 임의의 OpenAI 호환 엔드포인트입니다.",
],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
  '**Blorple는 GitHub Releases의 APK 파일과 브라우저 버전으로 배포됩니다. 스토어 페이지 링크는 없으며 iOS 앱도 없습니다.**',
],
        columns: ['옵션', '입수 방법'],
        rows: [
  { '옵션': 'Android, 대부분의 휴대폰', '입수 방법': "[arm64-v8a APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61), 약 161 MB, 기기 내 추론 포함" },
  { '옵션': 'Android, 구형 또는 x86', '입수 방법': "[armeabi-v7a 및 x86_64 APK](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61). 32비트 armeabi-v7a 빌드는 기기 내 추론이 없고, x86_64는 llama.cpp를 포함한 에뮬레이터용입니다" },
  { '옵션': '웹 버전', '입수 방법': '[웹 앱 열기](https://www.blorple.app/#/app). 직접 운영하는 Ollama 또는 OpenAI 호환 엔드포인트 필요' },
  { '옵션': '웹사이트', '입수 방법': '[www.blorple.app](https://www.blorple.app)' },
  { '옵션': '소스 코드', '입수 방법': '[GitHub 저장소](https://github.com/blorpleapp/blorple), MIT 라이선스' },
],
        note: "검토 버전: 1.0.61, SHA256SUMS 파일과 함께 2026년 11월 30일에 게시되었으며 Android 7.0(API 24) 이상이 필요합니다. v1.0.60부터 APK는 프로덕션 키로 서명되며, 인증서 SHA-256은 C8:E8:E1:21:98:BC:B2:A4:6D:DF:EA:C5:33:5F:C6:E3:34:22:D0:C0:E8:C4:1F:80:DE:1D:49:E3:F0:8F:80:64이고 [SECURITY.md](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md)에 공개되어 있습니다. Android 7 또는 8에서 v1.0.58 이하를 사용 중이라면 먼저 백업하세요. SECURITY.md는 앱 삭제가 필요하다고 하지만 v1.0.60 릴리스 노트는 그대로 업데이트된다고 합니다. README와 알려진 제한 사항 파일에는 디버그 서명에 관한 이전 표현이 남아 있습니다. 설치하려면 출처를 알 수 없는 앱 설치를 허용해야 합니다. README에 따르면 0.6B~1.7B Q4 모델의 다운로드 크기는 약 0.4~1.2 GB입니다.",
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
  '**아래 단계는 프로젝트 자체의 5분 빠른 시작을 따른 것이며 PromptQuorum이 실행해 보지는 않았습니다.**',
],
        numberedItems: [
  {
    title: 'APK 설치',
    whyItMatters: "릴리스 페이지에서 arm64-v8a 파일을 내려받아 SHA256SUMS.txt와 비교하고, SECURITY.md로 서명 인증서를 확인한 뒤 설치하세요.",
  },
  {
    title: '초기 설정 마치기',
    whyItMatters: '네트워크 권한을 선택합니다. 업데이트 확인과 온라인 모델 검색은 선택 사항입니다.',
  },
  {
    title: '실행 환경 선택',
    whyItMatters: '기기에서 쓸 작은 카탈로그 모델을 내려받거나, 설정에 Ollama 또는 OpenAI 호환 서버의 URL을 입력합니다.',
  },
  {
    title: '채팅 또는 문서 가져오기',
    whyItMatters: 'README에 따르면 모든 답변은 선택한 모델이 생성하며, 전제 조건이 없으면 앱이 가짜 응답을 만드는 대신 그 사실을 알려 줍니다.',
  },
],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
  '**아래 항목은 모두 README 또는 릴리스 노트에서 가져온 것이며 독립적으로 테스트하지 않았습니다.**',
],
        items: ["**채팅 작업 공간.** 기록, 분기, 태그, 페르소나, 프롬프트, 스킬, 채팅별 시스템 프롬프트를 지원하는 스트리밍 채팅.","**모델.** 기기 메모리에 따라 정렬되는 GGUF 시작 모델 카탈로그, Hugging Face 검색, 로컬 .gguf 파일 가져오기.","**웹 검색.** DuckDuckGo, Wikipedia, arXiv는 API 키 없이 작동하며 Tavily, Brave, Exa, 자체 호스팅 SearXNG 서버 등도 사용할 수 있습니다. v1.0.60 노트에 따르면 키가 필요한 제공업체는 모의 응답으로만 테스트되었습니다.","**도구와 추론.** v1.0.61에 따르면 각 메시지를 먼저 판별해 메시지가 요구할 때만 도구를 제공하며, 추론 모델은 어려운 질문에서만 512토큰 한도 안에서 사고합니다.","**문서, 음성, 개발자 기능.** 출처를 표시하는 PDF·TXT·Markdown·CSV 검색, 로컬 메모리, Whisper 전사, 텍스트 음성 변환, 라틴 문자용 Android OCR, Prompt Lab, 벤치마크, 기본적으로 루프백에만 바인딩되는 OpenAI 호환 서버."],
        note: "버전 1.0.61은 Qwen3 0.6B를 사용한 Android 에뮬레이터에서 검증되었으며 실제 휴대폰에서는 검증되지 않았습니다. README에 따르면 핵심 화면은 영어, 스페인어, 힌디어, 일본어, 한국어, 중국어를 지원하고, 나머지 설정은 영어이며 비영어 문구는 미검수로 표시됩니다.",
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
  '**README에 따르면 채팅, 문서, 색인, 메모리는 앱 샌드박스 안에 남고, 기기 내 추론은 아무것도 외부로 보내지 않으며, 광고·분석·추적 SDK는 포함되지 않습니다.** 그런 SDK가 나타나면 빌드가 실패하도록 하는 회귀 테스트가 저장소에 있다고 합니다.',
  "네트워크 사용은 명시적으로 이루어지도록 설계되었습니다. 모델 검색과 다운로드, 업데이트 확인, 웹 검색, 페이지 읽기, 사용자가 설정한 원격 런타임은 표시된 대상에 접속합니다. Strict Offline 모드는 앱의 루프백 외 트래픽을 차단하고, 감사 로그는 접속 대상을 보여 주며, 백업은 비밀번호에서 파생한 키로 AES-256-GCM을 사용합니다. Ollama나 OpenAI 호환 서버로 보낸 프롬프트는 휴대폰을 떠나 그 서버로 전송되고, 검색어는 사용하는 검색 제공업체로 전송됩니다.",
],
        callouts: [
  { type: 'note', text: "Strict Offline은 앱 수준의 경계이지 기기 방화벽이 아니며, 보안 파일은 선택 사항인 앱 내 API 서버에 TLS나 CORS 허용 목록이 없다고 경고하므로 루프백이나 신뢰할 수 있는 네트워크에서만 사용해야 합니다. 이는 프로젝트 측의 설명이며 PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다." },
],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
  '**이미 Ollama를 운영하는 Android 사용자**로서 문서 검색과 감사 로그가 있는 휴대폰용 클라이언트를 원하는 분.',
  '**MIT 라이선스 코드베이스를 원하는 기술 애호가**로서 읽고, Flutter로 빌드하고, 수정하려는 분.',
  "**기기 내 모델에 관심 있는 사람** 중 스토어 밖에서 설치하는 앱과 휴대폰 한 대의 속도 수치를 감수할 수 있는 사람.",
],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: ["**기기 내 성능.** 휴대폰 수치는 메인테이너가 2026년 11월 26일 Pixel 10(Tensor G5, 12 GB)에서 CPU만으로 직접 측정한 것뿐입니다. 3억 6천만~17억 파라미터 모델 5개의 중앙값은 초당 약 15~28토큰입니다. 다른 휴대폰은 측정되지 않았습니다.","**현재 버전.** v1.0.61 노트는 에뮬레이터 테스트만 보고합니다.","**문서 지연.** README와 알려진 제한 사항 파일은 아직 디버그 서명 빌드를 설명하고, README 표는 웹 검색으로 Tavily만 언급합니다. 이 리뷰는 더 최신인 릴리스 노트와 SECURITY.md를 따릅니다.","**오래된 구성 요소.** 알려진 제한 사항 파일에 따르면 기존 모델 번들과 Whisper 전사를 위해 유지되는 Cactus Flutter 패키지는 2026년 7월 기준 업스트림에서 보관 처리되었습니다.","**개인정보와 품질.** 추적이 없다는 주장, 감사 로그, 백업 암호화는 조사하지 않았고, 내려받은 APK로 서명 인증서를 확인하지 않았으며, 답변 품질도 평가하지 않았습니다."],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
  { '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)', '플랫폼': 'iOS, Android', '가격 / 라이선스': '무료 / MIT', '핵심 차이점': 'App Store와 Google Play 버전이 있음' },
  { '앱': '[Maid](/ko/power-local-llm/maid-review)', '플랫폼': 'Android, iOS', '가격 / 라이선스': '무료 / MIT', '핵심 차이점': 'Ollama와 OpenAI 호환 API도 지원하는 오픈소스 Flutter 앱' },
  { '앱': '[MLC Chat](/ko/power-local-llm/mlc-chat-review)', '플랫폼': 'iOS, Android', '가격 / 라이선스': '무료 / Apache 2.0', '핵심 차이점': 'MLC LLM 기반의 크로스플랫폼 모바일 런타임' },
],
        note: 'PromptQuorum에서 가장 가까운 모바일 채팅 앱 리뷰입니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
  {
    q: '웹 버전은 무엇을 합니까?',
    a: 'Next.js 기반 브라우저 버전으로, 데이터를 IndexedDB에 보관하고 직접 관리하는 Ollama 또는 OpenAI 호환 엔드포인트와 통신합니다. README에 따르면 Android 기기 내 런타임은 포함되지 않습니다.',
  },
  {
    q: '어떤 APK를 받아야 합니까?',
    a: "2017년 이후의 대부분 휴대폰에는 arm64-v8a를 사용하세요. x86_64는 llama.cpp를 포함한 에뮬레이터용이며, 32비트 armeabi-v7a 빌드는 기기 내 추론이 없습니다.",
  },
  {
    q: '인터넷 없이 작동합니까?',
    a: '프로젝트에 따르면 모델을 설치한 뒤에는 기기 내 채팅에 네트워크가 필요 없고, Strict Offline 모드로 앱 자체의 루프백 외 트래픽을 차단할 수 있습니다. 첫 모델 다운로드와 웹 검색에는 연결이 필요합니다.',
  },
  {
    q: '다른 언어로도 제공됩니까?',
    a: "일부 지원합니다. README에 따르면 언어 선택기는 핵심 화면에서 영어, 스페인어, 힌디어, 일본어, 한국어, 중국어를 지원하며, 나머지 설정은 영어이고 비영어 문구는 검수되지 않았습니다.",
  },
],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
  "Blorple는 문서화된 로컬 우선 채팅·문서 작업 공간을 Android 휴대폰에서 쓸 수 있는, 활발히 업데이트되는 MIT 라이선스 선택지이며 기기 내 GGUF 모델과 자체 서버 중 명확히 고를 수 있습니다. 이제 메인테이너 이름이 공개되었고 APK는 프로덕션 키로 서명됩니다. 다만 여전히 Google Play 밖에서 배포되고, 속도 수치는 메인테이너가 휴대폰 한 대에서 직접 테스트한 것이며, v1.0.61은 에뮬레이터에서만 확인되었습니다. APK를 직접 설치해 시험할 수 있는 Android 사용자에게 적합합니다. 자신과 같은 유형의 휴대폰에서 성능이 검증된 스토어 배포 앱이 필요하다면 기다리는 편이 좋습니다.",
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: ["[Blorple 웹사이트](https://www.blorple.app) — 기능, 개인정보처리방침, FAQ, 벤치마크, 변경 기록. 2026년 12월 1일 확인.","[Blorple v1.0.61 릴리스](https://github.com/blorpleapp/blorple/releases/tag/v1.0.61) — APK 목록과 검증 노트. 2026년 11월 30일 게시.","[Blorple 저장소](https://github.com/blorpleapp/blorple) — README, [AUTHORS](https://github.com/blorpleapp/blorple/blob/main/AUTHORS.md), [SECURITY](https://github.com/blorpleapp/blorple/blob/main/SECURITY.md), [기기 호환성](https://github.com/blorpleapp/blorple/blob/main/docs/DEVICE_COMPATIBILITY.md), [알려진 제한 사항](https://github.com/blorpleapp/blorple/blob/main/docs/KNOWN_LIMITATIONS.md). 2026년 12월 1일 확인."],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
  '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 기기 내 채팅 클라이언트.',
  '[Maid 리뷰](/ko/power-local-llm/maid-review) — 로컬과 원격 모델을 지원하는 오픈소스 Flutter 앱.',
  '[채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 이 리뷰가 속한 카테고리 비교.',
  '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
],
      },
    },
  },
}
