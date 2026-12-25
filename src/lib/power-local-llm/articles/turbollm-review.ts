// TurboLLM Review (mohitsoni48/TurboLLM, solo maintainer) — slug turbollm-review
// Sources read 2026-12-25, no hands-on testing: turbollm.dev (home, download, docs getting-started/privacy/license; robots.txt allows all), github.com/mohitsoni48/TurboLLM (README, license file, GitHub API releases/commits).
// Release 1.16.7 published 2026-12-23. Free; no prices, so no currency localisation. No HQ country in any primary page (no flag). Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://turbollm.dev/",
    "nugget": {
      "angle": "builds are unsigned and telemetry defaults to on",
      "fact": "The download page says none of the installers are signed, so Windows and macOS warn on first launch; the privacy page says anonymous usage, benchmark and crash telemetry defaults to on and can be switched off in Settings.",
      "sourceUrl": "https://turbollm.dev/download",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM Review: Unsigned Builds, Telemetry On by Default",
    "seoTitle": "TurboLLM Review: Unsigned Builds, Telemetry On by Default",
    "intro": "[TurboLLM](https://turbollm.dev/) is a free local LLM app by a solo maintainer that runs models on Windows, macOS, Linux and Android, with a chat screen, a coding agent and an OpenAI- and Anthropic-compatible API. This review is based on its website, [repository](https://github.com/mohitsoni48/TurboLLM) and docs, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "TurboLLM is a free, source-available local LLM app for Windows, Mac, Linux and Android. Per its site, builds are unsigned and telemetry is on by default.",
    "twitterDescription": "TurboLLM review: free local LLM app with chat, a coding agent and an OpenAI-compatible API. Per its site, installers are unsigned and telemetry defaults to on.",
    "audience": "People who want a free local LLM runtime with a built-in chat and coding agent and want to know about licensing, signing and telemetry before installing.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm",
    "targetKeywords": [
      "turbollm",
      "turbollm review",
      "turbollm local llm",
      "turbollm telemetry",
      "turbollm vs lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM is a free local LLM app: one command or installer starts a local server and browser UI that runs models on your own GPU or CPU through llama.cpp and other engines.** **According to its [download page](https://turbollm.dev/download), none of the installers are signed, and its [privacy page](https://turbollm.dev/docs/privacy) says anonymous telemetry is on by default and can be switched off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does TurboLLM send my chats anywhere?",
        "answer": "According to its [privacy page](https://turbollm.dev/docs/privacy), no: prompts, chats, files and keys stay on your machine, and there is no account or backend. Anonymous usage, benchmark and crash telemetry is on by default on desktop, can be switched off in Settings or with a flag, and the Android app is stated to ship with none.",
        "bullets": [
          "Free; source-available under the Functional Source License, which bars only shipping a competing product.",
          "Windows, macOS (Apple Silicon), Linux and Android; iOS is not supported.",
          "Latest release read: 1.16.7, published on 23 December 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TurboLLM?",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features According to the Maker",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM is a free, source-available local LLM app by a solo maintainer that, per its site, runs models offline through llama.cpp and other engines tuned to your GPU."
          },
          {
            "type": "plain-terms",
            "text": "You run npx turbollm or an installer, and a local server with a browser UI opens. You pick a model, and the app chooses engine settings for your hardware."
          }
        ],
        "items": [
          "Release [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) was published on 23 December 2026, so no stale-project warning applies.",
          "License: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), source-available; each release converts to Apache-2.0 two years after it ships, per the site.",
          "Install: the download page says none of the builds are signed, so Windows and macOS show warnings on first launch.",
          "Data: telemetry is on by default on desktop, per the privacy page, and can be switched off."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, repository and docs. PromptQuorum has not installed, run or benchmarked TurboLLM; speed claims are the maker’s own and unverified."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TurboLLM",
        "content": "**Check the signing warnings, the license and the telemetry setting before you install.**",
        "items": [
          "The [download page](https://turbollm.dev/download) says none of the builds are signed: Windows shows a SmartScreen warning, and macOS reports the app as damaged until you run a Terminal command it gives.",
          "The privacy page says telemetry is on by default (usage, benchmarks and crash reports, never prompts, files or keys). You can switch it off in Settings under Privacy and telemetry or start with the `--no-telemetry` flag, per the [privacy page](https://turbollm.dev/docs/privacy).",
          "The license is [FSL-1.1-ALv2](https://turbollm.dev/docs/license), not an open-source license: you may not use it to ship a competing product, according to the site.",
          "The project is young and run by one person: the license page says the first public release shipped in June 2026. Android is early access, and iOS is not supported."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "What Is TurboLLM?",
        "content": [
          "**TurboLLM is a local runtime and workspace: it detects your GPU, downloads a matching engine, loads a model you pick and offers chat, a coding agent, routines and an API.** It can run llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang or a community fork, according to the site.",
          "The site credits [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) as the author and calls him the solo maintainer. A runtime that can point Claude Code at a local model through its Anthropic-compatible API is a headline feature, per the site."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Run npx turbollm if you have Node.js 22 or newer, or download an installer; on Android, use the Play Store.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Terminal",
            "How to get it": "`npx turbollm` (Node.js 22+); see the [getting started docs](https://turbollm.dev/docs/getting-started) and the [npm package](https://www.npmjs.com/package/turbollm)"
          },
          {
            "Option": "Windows x64",
            "How to get it": ".exe installer from the [download page](https://turbollm.dev/download); unsigned, per the site"
          },
          {
            "Option": "macOS, Apple Silicon",
            "How to get it": ".dmg from the [download page](https://turbollm.dev/download); unsigned, per the site"
          },
          {
            "Option": "Linux x86_64",
            "How to get it": "AppImage from the [download page](https://turbollm.dev/download)"
          },
          {
            "Option": "Android 7.0+",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); early access, per the privacy page"
          },
          {
            "Option": "Website",
            "How to get it": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy and offline docs](https://turbollm.dev/docs/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "The site gives installer sizes of roughly 200 to 250 MB, before any model. PromptQuorum did not download or check the installers."
      },
      "features": {
        "id": "key-features",
        "title": "Features According to the Maker",
        "content": [
          "**Each point comes from the website and docs; none was tested.**"
        ],
        "items": [
          "**Engines.** Eight engine types, including community forks, with an engine provisioned for your GPU (CUDA, ROCm, Metal, SYCL, Vulkan or CPU).",
          "**Auto-tune.** Benchmarks on load, a VRAM-fit verdict before loading and measured tokens per second per model, per the site.",
          "**APIs.** OpenAI- and Anthropic-compatible endpoints on one port, API keys for LAN sharing and a command that points Claude Code at the local model.",
          "**Agents and routines.** A coding agent that works in a repository folder, editable agents, a skills library, an MCP servers list and scheduled routines that wait for your confirmation.",
          "**Browser UI on your network.** Phones and laptops on the same network can use the model on your GPU machine, per the site."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**According to the maker, there is no account and no backend, and prompts, chats, files and keys never leave your machine.** The [privacy page](https://turbollm.dev/docs/privacy) lists the network use: engine and model downloads you start, tool calls you approve, and telemetry, which is on by default at the level usage plus benchmarks plus crash reports.",
          "The same page says the Android app launches its daemon with telemetry disabled. It also says earlier beta and iOS sign-up details, and Contributor Programme applications, are stored separately and deleted on request."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum did not inspect the code or the network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed.** The site claims a speed-up over another runtime from its own July 2026 measurement on one GPU; PromptQuorum did not repeat it.",
          "**Privacy statements.** The no-content-leaves-your-machine claims were not checked against network traffic or the code.",
          "**Android and the coding agent.** Neither was installed or run."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Desktop app with a model catalog and a local server"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0 (variant)",
            "Key difference": "Open-source desktop chat app with local and cloud models"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line model runner with a local API"
          }
        ],
        "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is TurboLLM free?",
            "a": "Yes, according to the site: free, with no account; the license restricts only shipping a competing product."
          },
          {
            "q": "Is TurboLLM open source?",
            "a": "It is source-available under FSL-1.1-ALv2, not an open-source license; per the license page, each release converts to Apache-2.0 two years after it ships."
          },
          {
            "q": "Can I turn off telemetry?",
            "a": "Yes: the privacy page says you can switch it off in Settings under Privacy and telemetry or start with the --no-telemetry flag."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TurboLLM suits people who want a free local runtime with chat, a coding agent and an OpenAI- and Anthropic-compatible API in one app, and who accept unsigned installers, a source-available license and a young solo-maintained project.",
          "The reservations: PromptQuorum did not test it, telemetry is on by default, the speed claims are the maker’s own, and the maker says none of the builds are signed."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TurboLLM website](https://turbollm.dev/) — features and downloads, read 25 December 2026.",
          "[Download page](https://turbollm.dev/download) — platforms, installers and signing notes, read 25 December 2026.",
          "[Privacy and offline docs](https://turbollm.dev/docs/privacy) — network use, telemetry and Android, read 25 December 2026.",
          "[License docs](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 summary, read 25 December 2026.",
          "[GitHub repository](https://github.com/mohitsoni48/TurboLLM) — code and README, read 25 December 2026.",
          "[Releases](https://github.com/mohitsoni48/TurboLLM/releases) — version 1.16.7, read 25 December 2026.",
          "[Getting started docs](https://turbollm.dev/docs/getting-started) — install and first run, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app with a model catalog.",
          "[Jan Review](/power-local-llm/jan-review) — an open-source desktop chat app.",
          "[Ollama Review](/power-local-llm/ollama-review) — a command-line model runner.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TurboLLM Review: Unsigned Builds, Telemetry On by Default",
      "description": "TurboLLM is a free, source-available local LLM app for Windows, Mac, Linux and Android. Per its site, builds are unsigned and telemetry is on by default.",
      "url": "https://www.promptquorum.com/power-local-llm/turbollm-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "TurboLLM"
        },
        {
          "@type": "Thing",
          "name": "Local LLM runtime and chat app"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/turbollm-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "TurboLLM Review",
          "item": "https://www.promptquorum.com/power-local-llm/turbollm-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM im Check: Unsignierte Builds, Telemetrie an",
    "seoTitle": "TurboLLM im Check: Unsignierte Builds, Telemetrie an",
    "intro": "[TurboLLM](https://turbollm.dev/) ist eine kostenlose lokale LLM-App eines Einzelentwicklers, die Modelle unter Windows, macOS, Linux und Android ausführt, mit Chat, Coding-Agent und einer OpenAI- und Anthropic-kompatiblen API. Diese Übersicht stützt sich auf Website, [Repository](https://github.com/mohitsoni48/TurboLLM) und Doku, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "TurboLLM ist eine kostenlose lokale LLM-App mit einsehbarem Quellcode für Windows, Mac, Linux und Android. Laut Website unsigniert, Telemetrie an.",
    "twitterDescription": "TurboLLM: kostenlose lokale LLM-App mit Chat, Coding-Agent und OpenAI-kompatibler API. Laut Website sind die Installer unsigniert und die Telemetrie ist standardmäßig an.",
    "audience": "Alle, die eine kostenlose lokale LLM-Runtime mit Chat und Coding-Agent wollen und vor der Installation Lizenz, Signierung und Telemetrie kennen möchten.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm im check",
    "targetKeywords": [
      "turbollm",
      "turbollm app",
      "turbollm lokale llm",
      "turbollm telemetrie",
      "turbollm vs lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM ist eine kostenlose lokale LLM-App: Ein Befehl oder Installer startet einen lokalen Server mit Browser-Oberfläche, der Modelle über llama.cpp und andere Engines auf Ihrer GPU oder CPU ausführt.** **Laut [Download-Seite](https://turbollm.dev/download) ist keiner der Installer signiert, und die [Datenschutzseite](https://turbollm.dev/docs/privacy) sagt, anonyme Telemetrie sei standardmäßig an und abschaltbar.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet TurboLLM meine Chats irgendwohin?",
        "answer": "Laut [Datenschutzseite](https://turbollm.dev/docs/privacy) nein: Prompts, Chats, Dateien und Schlüssel bleiben auf Ihrem Rechner, es gibt weder Account noch Backend. Anonyme Nutzungs-, Benchmark- und Absturz-Telemetrie ist auf dem Desktop standardmäßig an, lässt sich in den Einstellungen oder per Option abschalten, und die Android-App soll keine enthalten.",
        "bullets": [
          "Kostenlos; Quellcode einsehbar unter der Functional Source License, die nur den Vertrieb eines Konkurrenzprodukts untersagt.",
          "Windows, macOS (Apple Silicon), Linux und Android; iOS wird nicht unterstützt.",
          "Zuletzt gelesene Version: 1.16.7, veröffentlicht am 23. Dezember 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TurboLLM?",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM ist eine kostenlose lokale LLM-App mit einsehbarem Quellcode eines Einzelentwicklers, die laut Website Modelle offline über llama.cpp und andere Engines ausführt, abgestimmt auf Ihre GPU."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten npx turbollm oder einen Installer, und ein lokaler Server mit Browser-Oberfläche öffnet sich. Sie wählen ein Modell, und die App wählt Engine-Einstellungen für Ihre Hardware."
          }
        ],
        "items": [
          "Die Version [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) erschien am 23. Dezember 2026; eine Warnung vor einem veralteten Projekt gilt daher nicht.",
          "Lizenz: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), Quellcode einsehbar; laut Website wird jede Version zwei Jahre nach Erscheinen zu Apache-2.0.",
          "Installation: Laut Download-Seite ist keiner der Builds signiert, daher warnen Windows und macOS beim ersten Start.",
          "Daten: Laut Datenschutzseite ist die Telemetrie auf dem Desktop standardmäßig an und lässt sich abschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basiert auf Website, Repository und Doku. PromptQuorum hat TurboLLM nicht installiert, ausgeführt oder gemessen; Tempoangaben stammen vom Hersteller und sind ungeprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von TurboLLM",
        "content": "**Prüfen Sie vor der Installation die Signierungs-Warnungen, die Lizenz und die Telemetrie-Einstellung.**",
        "items": [
          "Laut [Download-Seite](https://turbollm.dev/download) ist keiner der Builds signiert: Windows zeigt eine SmartScreen-Warnung, und macOS meldet die App als beschädigt, bis Sie einen angegebenen Terminal-Befehl ausführen.",
          "Laut Datenschutzseite ist die Telemetrie standardmäßig an (Nutzung, Benchmarks und Absturzberichte, nie Prompts, Dateien oder Schlüssel). Sie lässt sich in den Einstellungen unter Datenschutz und Telemetrie oder mit der Option `--no-telemetry` abschalten, laut [Datenschutzseite](https://turbollm.dev/docs/privacy).",
          "Die Lizenz ist [FSL-1.1-ALv2](https://turbollm.dev/docs/license), keine Open-Source-Lizenz: Laut Website darf man sie nicht nutzen, um ein Konkurrenzprodukt zu vertreiben.",
          "Das Projekt ist jung und wird von einer Person betreut: Laut Lizenzseite erschien die erste öffentliche Version im Juni 2026. Android ist Early Access, iOS wird nicht unterstützt."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "Was ist TurboLLM?",
        "content": [
          "**TurboLLM ist eine lokale Runtime mit Arbeitsbereich: Sie erkennt Ihre GPU, lädt eine passende Engine, lädt ein gewähltes Modell und bietet Chat, Coding-Agent, Routinen und eine API.** Laut Website kann sie llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang oder einen Community-Fork ausführen.",
          "Die Website nennt [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) als Autor und als alleinigen Maintainer. Laut Website ist es ein Kernpunkt, Claude Code über die Anthropic-kompatible API auf ein lokales Modell zeigen zu lassen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Führen Sie npx turbollm aus, wenn Sie Node.js 22 oder neuer haben, oder laden Sie einen Installer; unter Android nutzen Sie den Play Store.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Terminal",
            "So erhalten Sie es": "`npx turbollm` (Node.js 22+); siehe [Einstiegs-Doku](https://turbollm.dev/docs/getting-started) und [npm-Paket](https://www.npmjs.com/package/turbollm)"
          },
          {
            "Option": "Windows x64",
            "So erhalten Sie es": ".exe-Installer von der [Download-Seite](https://turbollm.dev/download); laut Website unsigniert"
          },
          {
            "Option": "macOS, Apple Silicon",
            "So erhalten Sie es": ".dmg von der [Download-Seite](https://turbollm.dev/download); laut Website unsigniert"
          },
          {
            "Option": "Linux x86_64",
            "So erhalten Sie es": "AppImage von der [Download-Seite](https://turbollm.dev/download)"
          },
          {
            "Option": "Android 7.0+",
            "So erhalten Sie es": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); laut Datenschutzseite Early Access"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[Doku zu Datenschutz und Offline-Betrieb](https://turbollm.dev/docs/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "Die Website nennt Installer-Größen von etwa 200 bis 250 MB, noch vor dem ersten Modell. PromptQuorum hat die Installer weder geladen noch geprüft."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Jeder Punkt stammt aus Website und Doku; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Engines.** Acht Engine-Typen, darunter Community-Forks, mit einer für Ihre GPU bereitgestellten Engine (CUDA, ROCm, Metal, SYCL, Vulkan oder CPU).",
          "**Auto-Tune.** Benchmarks beim Laden, eine VRAM-Passung vor dem Laden und gemessene Token pro Sekunde je Modell, laut Website.",
          "**APIs.** OpenAI- und Anthropic-kompatible Endpunkte auf einem Port, API-Schlüssel für das Teilen im LAN und ein Befehl, der Claude Code auf das lokale Modell richtet.",
          "**Agenten und Routinen.** Ein Coding-Agent, der in einem Repository-Ordner arbeitet, bearbeitbare Agenten, eine Skills-Bibliothek, eine MCP-Server-Liste und geplante Routinen, die auf Ihre Bestätigung warten.",
          "**Browser-Oberfläche im Netzwerk.** Handys und Laptops im selben Netzwerk können laut Website das Modell auf Ihrem GPU-Rechner nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Hersteller gibt es keinen Account und kein Backend, und Prompts, Chats, Dateien und Schlüssel verlassen Ihren Rechner nie.** Die [Datenschutzseite](https://turbollm.dev/docs/privacy) listet die Netzwerknutzung: von Ihnen gestartete Engine- und Modell-Downloads, von Ihnen bestätigte Tool-Aufrufe und Telemetrie, die standardmäßig auf der Stufe Nutzung plus Benchmarks plus Absturzberichte an ist.",
          "Dieselbe Seite sagt, die Android-App starte ihren Daemon mit abgeschalteter Telemetrie. Sie nennt außerdem, dass Daten früherer Beta- und iOS-Anmeldungen sowie Bewerbungen für das Contributor-Programm getrennt gespeichert und auf Anfrage gelöscht werden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo.** Die Website behauptet einen Geschwindigkeitsvorteil gegenüber einer anderen Runtime aus einer eigenen Messung vom Juli 2026 auf einer GPU; PromptQuorum hat sie nicht wiederholt.",
          "**Datenschutzangaben.** Die Aussagen, dass keine Inhalte den Rechner verlassen, wurden weder am Netzwerkverkehr noch am Code geprüft.",
          "**Android und Coding-Agent.** Beides wurde weder installiert noch ausgeführt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Hauptunterschied": "Desktop-App mit Modellkatalog und lokalem Server"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0 (Variante)",
            "Hauptunterschied": "Open-Source-Chat-App für den Desktop mit lokalen und Cloud-Modellen"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Kommandozeilen-Modell-Runner mit lokaler API"
          }
        ],
        "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keine davon wurde im direkten Vergleich getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist TurboLLM kostenlos?",
            "a": "Ja, laut Website: kostenlos und ohne Account; die Lizenz untersagt nur den Vertrieb eines Konkurrenzprodukts."
          },
          {
            "q": "Ist TurboLLM Open Source?",
            "a": "Der Quellcode ist unter FSL-1.1-ALv2 einsehbar, es ist keine Open-Source-Lizenz; laut Lizenzseite wird jede Version zwei Jahre nach Erscheinen zu Apache-2.0."
          },
          {
            "q": "Kann ich die Telemetrie abschalten?",
            "a": "Ja: Laut Datenschutzseite lässt sie sich in den Einstellungen unter Datenschutz und Telemetrie oder mit der Option --no-telemetry abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "TurboLLM passt zu Nutzern, die eine kostenlose lokale Runtime mit Chat, Coding-Agent und OpenAI- und Anthropic-kompatibler API in einer App wollen und unsignierte Installer, eine Lizenz mit einsehbarem Quellcode und ein junges, von einer Person betreutes Projekt akzeptieren.",
          "Die Vorbehalte: PromptQuorum hat die App nicht getestet, die Telemetrie ist standardmäßig an, die Tempoangaben stammen vom Hersteller, und laut Hersteller ist keiner der Builds signiert."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[TurboLLM-Website](https://turbollm.dev/) — Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[Download-Seite](https://turbollm.dev/download) — Plattformen, Installer und Hinweise zur Signierung, gelesen am 25. Dezember 2026.",
          "[Doku zu Datenschutz und Offline-Betrieb](https://turbollm.dev/docs/privacy) — Netzwerknutzung, Telemetrie und Android, gelesen am 25. Dezember 2026.",
          "[Lizenz-Doku](https://turbollm.dev/docs/license) — Zusammenfassung zu FSL-1.1-ALv2, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/mohitsoni48/TurboLLM) — Code und README, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/mohitsoni48/TurboLLM/releases) — Version 1.16.7, gelesen am 25. Dezember 2026.",
          "[Einstiegs-Doku](https://turbollm.dev/docs/getting-started) — Installation und erster Start, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LM Studio Review](/de/power-local-llm/lm-studio-review) — eine Desktop-App mit Modellkatalog.",
          "[Jan Review](/de/power-local-llm/jan-review) — eine Open-Source-Chat-App für den Desktop.",
          "[Ollama Review](/de/power-local-llm/ollama-review) — ein Kommandozeilen-Modell-Runner.",
          "[Software-Verzeichnis für lokale LLMs](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM : builds non signés, télémétrie active par défaut",
    "seoTitle": "TurboLLM : builds non signés, télémétrie active par défaut",
    "intro": "[TurboLLM](https://turbollm.dev/) est une appli LLM locale gratuite d’un mainteneur unique, qui exécute des modèles sous Windows, macOS, Linux et Android, avec chat, agent de code et API compatible OpenAI et Anthropic. Cette fiche repose sur le site, le [dépôt](https://github.com/mohitsoni48/TurboLLM) et la documentation, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "TurboLLM est une appli LLM locale gratuite, à code consultable, pour Windows, Mac, Linux et Android. Selon son site, non signé, télémétrie active.",
    "twitterDescription": "TurboLLM : appli LLM locale gratuite avec chat, agent de code et API compatible OpenAI. Selon son site, installateurs non signés et télémétrie active par défaut.",
    "audience": "Les personnes qui veulent un moteur LLM local gratuit avec chat et agent de code et veulent connaître licence, signature et télémétrie avant d’installer.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm avis",
    "targetKeywords": [
      "turbollm",
      "turbollm avis",
      "turbollm llm local",
      "turbollm télémétrie",
      "turbollm vs lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM est une appli LLM locale gratuite : une commande ou un installateur lance un serveur local avec interface dans le navigateur, qui exécute des modèles sur votre GPU ou CPU via llama.cpp et d’autres moteurs.** **Selon sa [page de téléchargement](https://turbollm.dev/download), aucun installateur n’est signé, et sa [page de confidentialité](https://turbollm.dev/docs/privacy) indique que la télémétrie anonyme est active par défaut et désactivable.**",
    "quickAnswerTop": {
      "fr": {
        "question": "TurboLLM envoie-t-il mes conversations quelque part ?",
        "answer": "Selon sa [page de confidentialité](https://turbollm.dev/docs/privacy), non : prompts, conversations, fichiers et clés restent sur votre machine, sans compte ni backend. La télémétrie anonyme d’usage, de benchmark et de plantage est active par défaut sur ordinateur, désactivable dans les réglages ou par option, et l’appli Android est annoncée sans télémétrie.",
        "bullets": [
          "Gratuit ; code source consultable sous la Functional Source License, qui n’interdit que de distribuer un produit concurrent.",
          "Windows, macOS (Apple Silicon), Linux et Android ; iOS n’est pas pris en charge.",
          "Dernière version lue : 1.16.7, publiée le 23 décembre 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TurboLLM ?",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions selon l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM est une appli LLM locale gratuite, à code source consultable, d’un mainteneur unique qui, selon son site, exécute des modèles hors ligne via llama.cpp et d’autres moteurs réglés pour votre GPU."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez npx turbollm ou un installateur, et un serveur local avec interface navigateur s’ouvre. Vous choisissez un modèle, et l’appli choisit les réglages du moteur pour votre matériel."
          }
        ],
        "items": [
          "La version [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) a été publiée le 23 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : [FSL-1.1-ALv2](https://turbollm.dev/docs/license), code consultable ; selon le site, chaque version passe sous Apache-2.0 deux ans après sa sortie.",
          "Installation : selon la page de téléchargement, aucun build n’est signé ; Windows et macOS avertissent donc au premier lancement.",
          "Données : selon la page de confidentialité, la télémétrie est active par défaut sur ordinateur et désactivable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, le dépôt et la documentation. PromptQuorum n’a ni installé, ni exécuté, ni mesuré TurboLLM ; les affirmations de vitesse viennent de l’éditeur et ne sont pas vérifiées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TurboLLM",
        "content": "**Vérifiez les avertissements de signature, la licence et le réglage de télémétrie avant d’installer.**",
        "items": [
          "La [page de téléchargement](https://turbollm.dev/download) indique qu’aucun build n’est signé : Windows affiche un avertissement SmartScreen, et macOS signale l’appli comme endommagée jusqu’à ce que vous exécutiez une commande Terminal indiquée.",
          "Selon la page de confidentialité, la télémétrie est active par défaut (usage, benchmarks et rapports de plantage, jamais prompts, fichiers ni clés). On peut la désactiver dans les réglages, sous Confidentialité et télémétrie, ou lancer avec l’option `--no-telemetry`, selon la [page de confidentialité](https://turbollm.dev/docs/privacy).",
          "La licence est [FSL-1.1-ALv2](https://turbollm.dev/docs/license), et non une licence open source : selon le site, on ne peut pas l’utiliser pour distribuer un produit concurrent.",
          "Le projet est jeune et tenu par une seule personne : selon la page de licence, la première version publique date de juin 2026. Android est en accès anticipé, et iOS n’est pas pris en charge."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "Qu’est-ce que TurboLLM ?",
        "content": [
          "**TurboLLM est un moteur local avec espace de travail : il détecte votre GPU, télécharge un moteur adapté, charge le modèle choisi et propose chat, agent de code, routines et une API.** Selon le site, il peut exécuter llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang ou un fork communautaire.",
          "Le site cite [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) comme auteur et mainteneur unique. Selon le site, pointer Claude Code vers un modèle local via l’API compatible Anthropic est une fonction phare."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Lancez npx turbollm si vous avez Node.js 22 ou ultérieur, ou téléchargez un installateur ; sur Android, passez par le Play Store.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Terminal",
            "Comment l’obtenir": "`npx turbollm` (Node.js 22+) ; voir la [documentation de démarrage](https://turbollm.dev/docs/getting-started) et le [paquet npm](https://www.npmjs.com/package/turbollm)"
          },
          {
            "Option": "Windows x64",
            "Comment l’obtenir": "Installateur .exe depuis la [page de téléchargement](https://turbollm.dev/download) ; non signé, selon le site"
          },
          {
            "Option": "macOS, Apple Silicon",
            "Comment l’obtenir": ".dmg depuis la [page de téléchargement](https://turbollm.dev/download) ; non signé, selon le site"
          },
          {
            "Option": "Linux x86_64",
            "Comment l’obtenir": "AppImage depuis la [page de téléchargement](https://turbollm.dev/download)"
          },
          {
            "Option": "Android 7.0+",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm) ; accès anticipé, selon la page de confidentialité"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Documentation confidentialité et hors ligne](https://turbollm.dev/docs/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "Le site indique des installateurs d’environ 200 à 250 Mo, avant tout modèle. PromptQuorum n’a ni téléchargé ni vérifié les installateurs."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon l’éditeur",
        "content": [
          "**Chaque point vient du site et de la documentation ; rien n’a été testé.**"
        ],
        "items": [
          "**Moteurs.** Huit types de moteurs, dont des forks communautaires, avec un moteur préparé pour votre GPU (CUDA, ROCm, Metal, SYCL, Vulkan ou CPU).",
          "**Réglage automatique.** Benchmarks au chargement, un verdict d’ajustement à la VRAM avant le chargement et des jetons par seconde mesurés par modèle, selon le site.",
          "**API.** Points d’accès compatibles OpenAI et Anthropic sur un même port, clés d’API pour le partage en réseau local et une commande qui pointe Claude Code vers le modèle local.",
          "**Agents et routines.** Un agent de code qui travaille dans un dossier de dépôt, des agents modifiables, une bibliothèque de skills, une liste de serveurs MCP et des routines planifiées qui attendent votre confirmation.",
          "**Interface navigateur sur votre réseau.** Téléphones et portables du même réseau peuvent utiliser le modèle de votre machine GPU, selon le site."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon l’éditeur, il n’y a ni compte ni backend, et prompts, conversations, fichiers et clés ne quittent jamais votre machine.** La [page de confidentialité](https://turbollm.dev/docs/privacy) liste les usages réseau : téléchargements de moteurs et de modèles que vous lancez, appels d’outils que vous approuvez et télémétrie, active par défaut au niveau usage plus benchmarks plus rapports de plantage.",
          "La même page indique que l’appli Android lance son démon avec la télémétrie désactivée. Elle précise aussi que les données des anciennes inscriptions bêta et iOS et les candidatures au programme de contributeurs sont stockées à part et supprimées sur demande."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse.** Le site affirme un gain de vitesse face à un autre moteur d’après sa propre mesure de juillet 2026 sur un GPU ; PromptQuorum ne l’a pas reproduite.",
          "**Déclarations de confidentialité.** Les affirmations selon lesquelles aucun contenu ne quitte la machine n’ont été vérifiées ni dans le trafic réseau ni dans le code.",
          "**Android et agent de code.** Aucun des deux n’a été installé ni exécuté."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Appli de bureau avec catalogue de modèles et serveur local"
          },
          {
            "Appli": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0 (variante)",
            "Différence principale": "Appli de chat open source avec modèles locaux et cloud"
          },
          {
            "Appli": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lanceur de modèles en ligne de commande avec API locale"
          }
        ],
        "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucune de ces applis n’a été comparée côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TurboLLM est-il gratuit ?",
            "a": "Oui, selon le site : gratuit, sans compte ; la licence n’interdit que de distribuer un produit concurrent."
          },
          {
            "q": "TurboLLM est-il open source ?",
            "a": "Il est à code source consultable sous FSL-1.1-ALv2, et non sous une licence open source ; selon la page de licence, chaque version passe sous Apache-2.0 deux ans après sa sortie."
          },
          {
            "q": "Puis-je désactiver la télémétrie ?",
            "a": "Oui : selon la page de confidentialité, on peut la désactiver dans les réglages, sous Confidentialité et télémétrie, ou lancer avec l’option --no-telemetry."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TurboLLM convient à ceux qui veulent un moteur local gratuit avec chat, agent de code et API compatible OpenAI et Anthropic dans une seule appli, et acceptent des installateurs non signés, une licence à code consultable et un projet jeune tenu par une seule personne.",
          "Les réserves : PromptQuorum ne l’a pas testé, la télémétrie est active par défaut, les affirmations de vitesse viennent de l’éditeur, et selon lui aucun build n’est signé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de TurboLLM](https://turbollm.dev/) — fonctions et téléchargements, lu le 25 décembre 2026.",
          "[Page de téléchargement](https://turbollm.dev/download) — plateformes, installateurs et notes de signature, lu le 25 décembre 2026.",
          "[Documentation confidentialité et hors ligne](https://turbollm.dev/docs/privacy) — usage du réseau, télémétrie et Android, lu le 25 décembre 2026.",
          "[Documentation de la licence](https://turbollm.dev/docs/license) — résumé de FSL-1.1-ALv2, lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/mohitsoni48/TurboLLM) — code et README, lu le 25 décembre 2026.",
          "[Versions](https://github.com/mohitsoni48/TurboLLM/releases) — version 1.16.7, lu le 25 décembre 2026.",
          "[Documentation de démarrage](https://turbollm.dev/docs/getting-started) — installation et premier lancement, lu le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LM Studio Review](/fr/power-local-llm/lm-studio-review) — une appli de bureau avec catalogue de modèles.",
          "[Jan Review](/fr/power-local-llm/jan-review) — une appli de chat open source.",
          "[Ollama Review](/fr/power-local-llm/ollama-review) — un lanceur de modèles en ligne de commande.",
          "[Répertoire de logiciels LLM locaux](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM: builds sin firmar y telemetría activada",
    "seoTitle": "TurboLLM: builds sin firmar y telemetría activada",
    "intro": "[TurboLLM](https://turbollm.dev/) es una app de LLM local gratuita de un único mantenedor que ejecuta modelos en Windows, macOS, Linux y Android, con chat, un agente de código y una API compatible con OpenAI y Anthropic. Esta reseña se basa en el sitio web, el [repositorio](https://github.com/mohitsoni48/TurboLLM) y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "TurboLLM es una app de LLM local gratuita, de código visible, para Windows, Mac, Linux y Android. Según su sitio, sin firmar y con telemetría activada.",
    "twitterDescription": "Reseña de TurboLLM: app de LLM local gratuita con chat, agente de código y API compatible con OpenAI. Según su sitio, instaladores sin firmar y telemetría activada por defecto.",
    "audience": "Personas que quieren un motor de LLM local gratuito con chat y agente de código y quieren conocer licencia, firma y telemetría antes de instalar.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm opiniones",
    "targetKeywords": [
      "turbollm",
      "turbollm opiniones",
      "turbollm llm local",
      "turbollm telemetría",
      "turbollm vs lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM es una app de LLM local gratuita: un comando o un instalador inicia un servidor local con interfaz en el navegador que ejecuta modelos en tu GPU o CPU mediante llama.cpp y otros motores.** **Según su [página de descarga](https://turbollm.dev/download), ninguno de los instaladores está firmado, y su [página de privacidad](https://turbollm.dev/docs/privacy) dice que la telemetría anónima viene activada y se puede desactivar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿TurboLLM envía mis chats a algún sitio?",
        "answer": "Según su [página de privacidad](https://turbollm.dev/docs/privacy), no: los prompts, chats, archivos y claves se quedan en tu equipo, sin cuenta ni backend. La telemetría anónima de uso, benchmarks y fallos viene activada en escritorio, se puede desactivar en los ajustes o con una opción, y la app de Android afirma no incluir ninguna.",
        "bullets": [
          "Gratis; código visible bajo la Functional Source License, que solo prohíbe distribuir un producto competidor.",
          "Windows, macOS (Apple Silicon), Linux y Android; iOS no es compatible.",
          "Última versión leída: 1.16.7, publicada el 23 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TurboLLM?",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones según el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM es una app de LLM local gratuita y de código visible de un único mantenedor que, según su sitio, ejecuta modelos sin conexión con llama.cpp y otros motores ajustados a tu GPU."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas npx turbollm o un instalador y se abre un servidor local con interfaz en el navegador. Eliges un modelo y la app elige los ajustes del motor para tu hardware."
          }
        ],
        "items": [
          "La versión [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) se publicó el 23 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), código visible; según el sitio, cada versión pasa a Apache-2.0 dos años después de salir.",
          "Instalación: según la página de descarga, ninguno de los builds está firmado, así que Windows y macOS avisan en el primer inicio.",
          "Datos: según la página de privacidad, la telemetría viene activada en escritorio y se puede desactivar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el repositorio y la documentación. PromptQuorum no ha instalado, ejecutado ni medido TurboLLM; las afirmaciones de velocidad son del desarrollador y no están verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TurboLLM",
        "content": "**Revisa las advertencias de firma, la licencia y el ajuste de telemetría antes de instalar.**",
        "items": [
          "La [página de descarga](https://turbollm.dev/download) dice que ninguno de los builds está firmado: Windows muestra una advertencia de SmartScreen, y macOS indica que la app está dañada hasta que ejecutes un comando de Terminal que ella misma da.",
          "Según la página de privacidad, la telemetría viene activada (uso, benchmarks e informes de fallos, nunca prompts, archivos ni claves). Se puede desactivar en los ajustes, en Privacidad y telemetría, o iniciar con la opción `--no-telemetry`, según la [página de privacidad](https://turbollm.dev/docs/privacy).",
          "La licencia es [FSL-1.1-ALv2](https://turbollm.dev/docs/license), no una licencia de código abierto: según el sitio, no puedes usarla para distribuir un producto competidor.",
          "El proyecto es joven y lo lleva una sola persona: según la página de licencia, la primera versión pública salió en junio de 2026. Android está en acceso anticipado e iOS no es compatible."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "¿Qué es TurboLLM?",
        "content": [
          "**TurboLLM es un motor local con espacio de trabajo: detecta tu GPU, descarga un motor adecuado, carga el modelo que elijas y ofrece chat, un agente de código, rutinas y una API.** Según el sitio, puede ejecutar llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang o un fork de la comunidad.",
          "El sitio cita a [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) como autor y único mantenedor. Según el sitio, apuntar Claude Code a un modelo local mediante la API compatible con Anthropic es una función destacada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Ejecuta npx turbollm si tienes Node.js 22 o posterior, o descarga un instalador; en Android, usa Play Store.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Terminal",
            "Cómo conseguirlo": "`npx turbollm` (Node.js 22+); consulta la [documentación de inicio](https://turbollm.dev/docs/getting-started) y el [paquete npm](https://www.npmjs.com/package/turbollm)"
          },
          {
            "Opción": "Windows x64",
            "Cómo conseguirlo": "Instalador .exe desde la [página de descarga](https://turbollm.dev/download); sin firmar, según el sitio"
          },
          {
            "Opción": "macOS, Apple Silicon",
            "Cómo conseguirlo": ".dmg desde la [página de descarga](https://turbollm.dev/download); sin firmar, según el sitio"
          },
          {
            "Opción": "Linux x86_64",
            "Cómo conseguirlo": "AppImage desde la [página de descarga](https://turbollm.dev/download)"
          },
          {
            "Opción": "Android 7.0+",
            "Cómo conseguirlo": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); acceso anticipado, según la página de privacidad"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Documentación de privacidad y modo sin conexión](https://turbollm.dev/docs/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "El sitio indica instaladores de unos 200 a 250 MB, antes de cualquier modelo. PromptQuorum no descargó ni comprobó los instaladores."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el desarrollador",
        "content": [
          "**Cada punto procede del sitio web y la documentación; nada se probó.**"
        ],
        "items": [
          "**Motores.** Ocho tipos de motor, incluidos forks de la comunidad, con un motor preparado para tu GPU (CUDA, ROCm, Metal, SYCL, Vulkan o CPU).",
          "**Ajuste automático.** Benchmarks al cargar, un veredicto de ajuste a la VRAM antes de cargar y tokens por segundo medidos por modelo, según el sitio.",
          "**API.** Endpoints compatibles con OpenAI y Anthropic en un mismo puerto, claves de API para compartir en la red local y un comando que apunta Claude Code al modelo local.",
          "**Agentes y rutinas.** Un agente de código que trabaja en una carpeta de repositorio, agentes editables, una biblioteca de skills, una lista de servidores MCP y rutinas programadas que esperan tu confirmación.",
          "**Interfaz de navegador en tu red.** Móviles y portátiles de la misma red pueden usar el modelo de tu equipo con GPU, según el sitio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el desarrollador, no hay cuenta ni backend, y los prompts, chats, archivos y claves nunca salen de tu equipo.** La [página de privacidad](https://turbollm.dev/docs/privacy) enumera el uso de red: descargas de motores y modelos que inicias, llamadas a herramientas que apruebas y telemetría, activada por defecto en el nivel de uso más benchmarks más informes de fallos.",
          "La misma página dice que la app de Android inicia su daemon con la telemetría desactivada. También indica que los datos de antiguos registros de beta e iOS y las solicitudes al programa de colaboradores se guardan aparte y se borran a petición."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no inspeccionó el código ni el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad.** El sitio afirma una mejora de velocidad frente a otro motor a partir de su propia medición de julio de 2026 en una GPU; PromptQuorum no la repitió.",
          "**Declaraciones de privacidad.** Las afirmaciones de que ningún contenido sale del equipo no se contrastaron con el tráfico de red ni con el código.",
          "**Android y el agente de código.** Ninguno de los dos se instaló ni se ejecutó."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / propietario",
            "Diferencia clave": "App de escritorio con catálogo de modelos y servidor local"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 (variante)",
            "Diferencia clave": "App de chat de código abierto con modelos locales y en la nube"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ejecutor de modelos por línea de comandos con API local"
          }
        ],
        "note": "Comprueba la licencia y las plataformas en la página de cada proyecto; ninguna se probó en paralelo."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TurboLLM es gratis?",
            "a": "Sí, según el sitio: gratis y sin cuenta; la licencia solo prohíbe distribuir un producto competidor."
          },
          {
            "q": "¿TurboLLM es de código abierto?",
            "a": "Es de código visible bajo FSL-1.1-ALv2, no una licencia de código abierto; según la página de licencia, cada versión pasa a Apache-2.0 dos años después de salir."
          },
          {
            "q": "¿Puedo desactivar la telemetría?",
            "a": "Sí: según la página de privacidad, se desactiva en los ajustes, en Privacidad y telemetría, o iniciando con la opción --no-telemetry."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "TurboLLM encaja con quienes quieren un motor local gratuito con chat, agente de código y API compatible con OpenAI y Anthropic en una sola app, y aceptan instaladores sin firmar, una licencia de código visible y un proyecto joven llevado por una persona.",
          "Las reservas: PromptQuorum no lo probó, la telemetría viene activada, las afirmaciones de velocidad son del desarrollador y, según este, ninguno de los builds está firmado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de TurboLLM](https://turbollm.dev/) — funciones y descargas, leído el 25 de diciembre de 2026.",
          "[Página de descarga](https://turbollm.dev/download) — plataformas, instaladores y notas de firma, leído el 25 de diciembre de 2026.",
          "[Documentación de privacidad y modo sin conexión](https://turbollm.dev/docs/privacy) — uso de red, telemetría y Android, leído el 25 de diciembre de 2026.",
          "[Documentación de la licencia](https://turbollm.dev/docs/license) — resumen de FSL-1.1-ALv2, leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/mohitsoni48/TurboLLM) — código y README, leído el 25 de diciembre de 2026.",
          "[Versiones](https://github.com/mohitsoni48/TurboLLM/releases) — versión 1.16.7, leído el 25 de diciembre de 2026.",
          "[Documentación de inicio](https://turbollm.dev/docs/getting-started) — instalación y primer arranque, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LM Studio Review](/es/power-local-llm/lm-studio-review) — una app de escritorio con catálogo de modelos.",
          "[Jan Review](/es/power-local-llm/jan-review) — una app de chat de código abierto.",
          "[Ollama Review](/es/power-local-llm/ollama-review) — un ejecutor de modelos por línea de comandos.",
          "[Directorio de software de LLM locales](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM: builds sem assinatura e telemetria ativa",
    "seoTitle": "TurboLLM: builds sem assinatura e telemetria ativa",
    "intro": "O [TurboLLM](https://turbollm.dev/) é um app de LLM local gratuito de um único mantenedor que executa modelos no Windows, macOS, Linux e Android, com chat, um agente de código e uma API compatível com OpenAI e Anthropic. Esta análise se baseia no site, no [repositório](https://github.com/mohitsoni48/TurboLLM) e na documentação, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem o testou.",
    "metaDescription": "O TurboLLM é um app de LLM local gratuito, de código visível, para Windows, Mac, Linux e Android. Segundo o site, sem assinatura e com telemetria ativada.",
    "twitterDescription": "TurboLLM: app de LLM local gratuito com chat, agente de código e API compatível com OpenAI. Segundo o site, instaladores sem assinatura e telemetria ativada por padrão.",
    "audience": "Pessoas que querem um motor de LLM local gratuito com chat e agente de código e querem conhecer licença, assinatura e telemetria antes de instalar.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm análise",
    "targetKeywords": [
      "turbollm",
      "turbollm análise",
      "turbollm llm local",
      "turbollm telemetria",
      "turbollm vs lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**O TurboLLM é um app de LLM local gratuito: um comando ou instalador inicia um servidor local com interface no navegador que executa modelos na sua GPU ou CPU via llama.cpp e outros motores.** **Segundo a [página de download](https://turbollm.dev/download), nenhum dos instaladores é assinado, e a [página de privacidade](https://turbollm.dev/docs/privacy) diz que a telemetria anônima vem ativada e pode ser desligada.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TurboLLM envia meus chats para algum lugar?",
        "answer": "Segundo a [página de privacidade](https://turbollm.dev/docs/privacy), não: prompts, chats, arquivos e chaves ficam na sua máquina, sem conta nem backend. A telemetria anônima de uso, benchmarks e falhas vem ativada no desktop, pode ser desligada nas configurações ou por opção, e o app de Android afirma não ter nenhuma.",
        "bullets": [
          "Gratuito; código visível sob a Functional Source License, que só proíbe distribuir um produto concorrente.",
          "Windows, macOS (Apple Silicon), Linux e Android; iOS não é suportado.",
          "Última versão lida: 1.16.7, publicada em 23 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TurboLLM?",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos segundo o desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O TurboLLM é um app de LLM local gratuito e de código visível de um único mantenedor que, segundo o site, executa modelos offline com llama.cpp e outros motores ajustados à sua GPU."
          },
          {
            "type": "plain-terms",
            "text": "Você executa npx turbollm ou um instalador e abre-se um servidor local com interface no navegador. Você escolhe um modelo, e o app escolhe as configurações do motor para o seu hardware."
          }
        ],
        "items": [
          "A versão [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) foi publicada em 23 de dezembro de 2026, portanto não se aplica aviso de projeto abandonado.",
          "Licença: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), código visível; segundo o site, cada versão passa a Apache-2.0 dois anos depois de lançada.",
          "Instalação: segundo a página de download, nenhum dos builds é assinado, então Windows e macOS avisam na primeira abertura.",
          "Dados: segundo a página de privacidade, a telemetria vem ativada no desktop e pode ser desligada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório e na documentação. O PromptQuorum não instalou, executou nem mediu o TurboLLM; as afirmações de velocidade são do desenvolvedor e não foram verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TurboLLM",
        "content": "**Confira os avisos de assinatura, a licença e a configuração de telemetria antes de instalar.**",
        "items": [
          "A [página de download](https://turbollm.dev/download) diz que nenhum dos builds é assinado: o Windows mostra um aviso do SmartScreen, e o macOS informa que o app está danificado até você executar um comando do Terminal indicado.",
          "Segundo a página de privacidade, a telemetria vem ativada (uso, benchmarks e relatórios de falhas, nunca prompts, arquivos ou chaves). Ela pode ser desligada nas configurações, em Privacidade e telemetria, ou iniciando com a opção `--no-telemetry`, segundo a [página de privacidade](https://turbollm.dev/docs/privacy).",
          "A licença é [FSL-1.1-ALv2](https://turbollm.dev/docs/license), não uma licença de código aberto: segundo o site, não se pode usá-la para distribuir um produto concorrente.",
          "O projeto é jovem e mantido por uma pessoa: segundo a página de licença, a primeira versão pública saiu em junho de 2026. O Android está em acesso antecipado e o iOS não é suportado."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "O que é o TurboLLM?",
        "content": [
          "**O TurboLLM é um motor local com área de trabalho: detecta sua GPU, baixa um motor adequado, carrega o modelo escolhido e oferece chat, um agente de código, rotinas e uma API.** Segundo o site, ele pode executar llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang ou um fork da comunidade.",
          "O site cita [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) como autor e único mantenedor. Segundo o site, apontar o Claude Code para um modelo local pela API compatível com a Anthropic é um recurso de destaque."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Execute npx turbollm se tiver Node.js 22 ou posterior, ou baixe um instalador; no Android, use a Play Store.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Terminal",
            "Como obter": "`npx turbollm` (Node.js 22+); veja a [documentação de início](https://turbollm.dev/docs/getting-started) e o [pacote npm](https://www.npmjs.com/package/turbollm)"
          },
          {
            "Opção": "Windows x64",
            "Como obter": "Instalador .exe da [página de download](https://turbollm.dev/download); sem assinatura, segundo o site"
          },
          {
            "Opção": "macOS, Apple Silicon",
            "Como obter": ".dmg da [página de download](https://turbollm.dev/download); sem assinatura, segundo o site"
          },
          {
            "Opção": "Linux x86_64",
            "Como obter": "AppImage da [página de download](https://turbollm.dev/download)"
          },
          {
            "Opção": "Android 7.0+",
            "Como obter": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); acesso antecipado, segundo a página de privacidade"
          },
          {
            "Opção": "Site",
            "Como obter": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Documentação de privacidade e modo offline](https://turbollm.dev/docs/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "O site informa instaladores de cerca de 200 a 250 MB, antes de qualquer modelo. O PromptQuorum não baixou nem verificou os instaladores."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo o desenvolvedor",
        "content": [
          "**Cada ponto vem do site e da documentação; nada foi testado.**"
        ],
        "items": [
          "**Motores.** Oito tipos de motor, incluindo forks da comunidade, com um motor preparado para a sua GPU (CUDA, ROCm, Metal, SYCL, Vulkan ou CPU).",
          "**Ajuste automático.** Benchmarks ao carregar, um veredito de encaixe na VRAM antes de carregar e tokens por segundo medidos por modelo, segundo o site.",
          "**APIs.** Endpoints compatíveis com OpenAI e Anthropic em uma mesma porta, chaves de API para compartilhar na rede local e um comando que aponta o Claude Code para o modelo local.",
          "**Agentes e rotinas.** Um agente de código que trabalha numa pasta de repositório, agentes editáveis, uma biblioteca de skills, uma lista de servidores MCP e rotinas agendadas que esperam sua confirmação.",
          "**Interface de navegador na sua rede.** Celulares e notebooks na mesma rede podem usar o modelo da sua máquina com GPU, segundo o site."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o desenvolvedor, não há conta nem backend, e prompts, chats, arquivos e chaves nunca saem da sua máquina.** A [página de privacidade](https://turbollm.dev/docs/privacy) lista o uso de rede: downloads de motores e modelos que você inicia, chamadas de ferramentas que você aprova e telemetria, ativada por padrão no nível de uso mais benchmarks mais relatórios de falhas.",
          "A mesma página diz que o app de Android inicia seu daemon com a telemetria desativada. Também diz que dados de antigos cadastros de beta e iOS e candidaturas ao programa de colaboradores ficam guardados à parte e são apagados mediante pedido."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o código nem o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade.** O site afirma um ganho de velocidade sobre outro motor com base em sua própria medição de julho de 2026 em uma GPU; o PromptQuorum não a repetiu.",
          "**Declarações de privacidade.** As afirmações de que nenhum conteúdo sai da máquina não foram conferidas no tráfego de rede nem no código.",
          "**Android e o agente de código.** Nenhum dos dois foi instalado nem executado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / proprietário",
            "Diferença principal": "App de desktop com catálogo de modelos e servidor local"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0 (variante)",
            "Diferença principal": "App de chat de código aberto com modelos locais e na nuvem"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Executor de modelos por linha de comando com API local"
          }
        ],
        "note": "Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TurboLLM é gratuito?",
            "a": "Sim, segundo o site: gratuito e sem conta; a licença só proíbe distribuir um produto concorrente."
          },
          {
            "q": "O TurboLLM é de código aberto?",
            "a": "É de código visível sob a FSL-1.1-ALv2, não uma licença de código aberto; segundo a página de licença, cada versão passa a Apache-2.0 dois anos depois de lançada."
          },
          {
            "q": "Posso desligar a telemetria?",
            "a": "Sim: segundo a página de privacidade, ela pode ser desligada nas configurações, em Privacidade e telemetria, ou iniciando com a opção --no-telemetry."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O TurboLLM serve para quem quer um motor local gratuito com chat, agente de código e API compatível com OpenAI e Anthropic em um só app, e aceita instaladores sem assinatura, uma licença de código visível e um projeto jovem mantido por uma pessoa.",
          "As ressalvas: o PromptQuorum não o testou, a telemetria vem ativada, as afirmações de velocidade são do desenvolvedor e, segundo ele, nenhum dos builds é assinado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do TurboLLM](https://turbollm.dev/) — recursos e downloads, lido em 25 de dezembro de 2026.",
          "[Página de download](https://turbollm.dev/download) — plataformas, instaladores e notas de assinatura, lido em 25 de dezembro de 2026.",
          "[Documentação de privacidade e modo offline](https://turbollm.dev/docs/privacy) — uso de rede, telemetria e Android, lido em 25 de dezembro de 2026.",
          "[Documentação da licença](https://turbollm.dev/docs/license) — resumo da FSL-1.1-ALv2, lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/mohitsoni48/TurboLLM) — código e README, lido em 25 de dezembro de 2026.",
          "[Versões](https://github.com/mohitsoni48/TurboLLM/releases) — versão 1.16.7, lido em 25 de dezembro de 2026.",
          "[Documentação de início](https://turbollm.dev/docs/getting-started) — instalação e primeira execução, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LM Studio Review](/pt/power-local-llm/lm-studio-review) — um app de desktop com catálogo de modelos.",
          "[Jan Review](/pt/power-local-llm/jan-review) — um app de chat de código aberto.",
          "[Ollama Review](/pt/power-local-llm/ollama-review) — um executor de modelos por linha de comando.",
          "[Diretório de software de LLMs locais](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM レビュー：未署名ビルドとテレメトリ",
    "seoTitle": "TurboLLM レビュー：未署名ビルドとテレメトリ",
    "intro": "[TurboLLM](https://turbollm.dev/)は、個人開発者による無料のローカルLLMアプリで、Windows、macOS、Linux、Android上でモデルを動かし、チャット、コーディングエージェント、OpenAI・Anthropic互換APIを備えます。このレビューは公式サイト、[リポジトリ](https://github.com/mohitsoni48/TurboLLM)、ドキュメントを2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "TurboLLMはWindows、macOS、Linux、Android向けの無料でソース公開のローカルLLMアプリです。公式サイトによると、インストーラーは未署名で、テレメトリは初期状態でオンです。",
    "twitterDescription": "TurboLLMレビュー：チャット、コーディングエージェント、OpenAI互換APIを備えた無料のローカルLLMアプリ。公式サイトによると、インストーラーは未署名でテレメトリは初期オンです。",
    "audience": "チャットとコーディングエージェント付きの無料ローカルLLM環境を探し、導入前にライセンス、署名、テレメトリを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm レビュー",
    "targetKeywords": [
      "turbollm",
      "turbollm レビュー",
      "turbollm ローカルLLM",
      "turbollm テレメトリ",
      "turbollm LM Studio 比較"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLMは無料のローカルLLMアプリで、コマンド1つまたはインストーラーでローカルサーバーとブラウザUIが起動し、llama.cppなどのエンジンでご自身のGPUまたはCPU上でモデルを動かします。** **[ダウンロードページ](https://turbollm.dev/download)によると、インストーラーはいずれも署名されておらず、[プライバシーページ](https://turbollm.dev/docs/privacy)によると、匿名のテレメトリは初期状態でオンで、オフにできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TurboLLMはチャットをどこかへ送りますか？",
        "answer": "[プライバシーページ](https://turbollm.dev/docs/privacy)によると、送りません。プロンプト、チャット、ファイル、キーは手元のマシンに留まり、アカウントもバックエンドもありません。匿名の利用・ベンチマーク・クラッシュのテレメトリはデスクトップでは初期状態でオンで、設定またはオプションでオフにでき、Android版には含まれないとされています。",
        "bullets": [
          "無料。ソース公開で、Functional Source Licenseにより禁じられるのは競合製品としての配布のみです。",
          "Windows、macOS（Apple Silicon）、Linux、Android。iOSは非対応です。",
          "確認した最新リリース：1.16.7（2026年12月23日公開）。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "TurboLLMを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TurboLLMとは",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "開発元が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLMは、公式サイトによると、GPUに合わせて調整したllama.cppなどのエンジンでモデルをオフラインで動かす、個人開発者の無料でソース公開のローカルLLMアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "npx turbollmまたはインストーラーを実行すると、ブラウザUI付きのローカルサーバーが開きます。モデルを選ぶと、アプリがハードウェアに合うエンジン設定を選びます。"
          }
        ],
        "items": [
          "リリース[1.16.7](https://github.com/mohitsoni48/TurboLLM/releases)は2026年12月23日に公開されたため、放置プロジェクトの警告は該当しません。",
          "ライセンス：[FSL-1.1-ALv2](https://turbollm.dev/docs/license)でソース公開。公式サイトによると、各リリースは公開の2年後にApache-2.0へ移行します。",
          "導入：ダウンロードページによると、ビルドはいずれも署名されておらず、初回起動時にWindowsとmacOSが警告を出します。",
          "データ：プライバシーページによると、デスクトップではテレメトリが初期状態でオンで、オフにできます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、ドキュメントに基づきます。PromptQuorumはTurboLLMのインストール、実行、計測をしておらず、速度に関する主張は開発元自身のもので未検証です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TurboLLMを導入する前に",
        "content": "**インストール前に、署名に関する警告、ライセンス、テレメトリ設定を確認してください。**",
        "items": [
          "[ダウンロードページ](https://turbollm.dev/download)によると、ビルドはいずれも署名されていません。WindowsはSmartScreenの警告を出し、macOSは案内されたTerminalコマンドを実行するまで「壊れている」と表示します。",
          "プライバシーページによると、テレメトリは初期状態でオンです（利用、ベンチマーク、クラッシュレポート。プロンプト、ファイル、キーは含まない）。[プライバシーページ](https://turbollm.dev/docs/privacy)によると、設定のプライバシーとテレメトリからオフにするか、`--no-telemetry`オプションで起動できます。",
          "ライセンスは[FSL-1.1-ALv2](https://turbollm.dev/docs/license)で、オープンソースライセンスではありません。公式サイトによると、競合製品の配布には使えません。",
          "プロジェクトは新しく、1人で運営されています。ライセンスページによると、最初の公開リリースは2026年6月です。Androidはアーリーアクセスで、iOSは非対応です。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはテストしていません。"
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "TurboLLMとは",
        "content": [
          "**TurboLLMはローカル実行環境兼ワークスペースで、GPUを検出して合うエンジンをダウンロードし、選んだモデルを読み込み、チャット、コーディングエージェント、ルーチン、APIを提供します。** 公式サイトによると、llama.cpp、ik_llama.cpp、TurboQuant、KoboldCpp、llamafile、MLX、vLLM、SGLang、またはコミュニティのフォークを動かせます。",
          "公式サイトは[Mohit Soni](https://github.com/mohitsoni48/TurboLLM)を作者かつ単独のメンテナーとしています。公式サイトによると、Anthropic互換APIを通じてClaude Codeをローカルモデルに向けられることが目玉機能です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Node.js 22以降があればnpx turbollmを実行するか、インストーラーをダウンロードします。AndroidではPlayストアを使います。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "ターミナル",
            "入手先": "`npx turbollm`（Node.js 22以降）。[導入ドキュメント](https://turbollm.dev/docs/getting-started)と[npmパッケージ](https://www.npmjs.com/package/turbollm)を参照"
          },
          {
            "項目": "Windows x64",
            "入手先": "[ダウンロードページ](https://turbollm.dev/download)の.exeインストーラー。公式サイトによると未署名"
          },
          {
            "項目": "macOS、Apple Silicon",
            "入手先": "[ダウンロードページ](https://turbollm.dev/download)の.dmg。公式サイトによると未署名"
          },
          {
            "項目": "Linux x86_64",
            "入手先": "[ダウンロードページ](https://turbollm.dev/download)のAppImage"
          },
          {
            "項目": "Android 7.0以降",
            "入手先": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm)。プライバシーページによるとアーリーアクセス"
          },
          {
            "項目": "公式サイト",
            "入手先": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[プライバシーとオフライン動作のドキュメント](https://turbollm.dev/docs/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM)、FSL-1.1-ALv2"
          }
        ],
        "note": "公式サイトによると、インストーラーは約200〜250 MBで、モデルは別です。PromptQuorumはインストーラーをダウンロードも確認もしていません。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が示す機能",
        "content": [
          "**各項目は公式サイトとドキュメントの記載で、テストはしていません。**"
        ],
        "items": [
          "**エンジン。** コミュニティのフォークを含む8種類のエンジンに対応し、GPU（CUDA、ROCm、Metal、SYCL、Vulkan、CPU）に合うエンジンを用意します。",
          "**自動調整。** 公式サイトによると、読み込み時のベンチマーク、読み込み前のVRAM適合の判定、モデルごとに実測したトークン毎秒を表示します。",
          "**API。** 同じポートでOpenAI互換とAnthropic互換のエンドポイント、LAN共有用のAPIキー、Claude Codeをローカルモデルに向けるコマンドを備えます。",
          "**エージェントとルーチン。** リポジトリのフォルダで作業するコーディングエージェント、編集できるエージェント、スキルライブラリ、MCPサーバー一覧、確認を待つ定期実行ルーチン。",
          "**ネットワーク内のブラウザUI。** 公式サイトによると、同じネットワーク上のスマートフォンやノートPCからGPUマシンのモデルを使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**開発元によると、アカウントもバックエンドもなく、プロンプト、チャット、ファイル、キーがマシンの外へ出ることはありません。** [プライバシーページ](https://turbollm.dev/docs/privacy)はネットワーク利用を列挙しています。ご自身が開始するエンジンとモデルのダウンロード、承認したツール呼び出し、そして初期状態で「利用＋ベンチマーク＋クラッシュレポート」の段階でオンのテレメトリです。",
          "同じページは、Android版がテレメトリを無効にしてデーモンを起動すると述べています。また、過去のベータ版やiOSの登録情報、コントリビュータープログラムの応募内容は別に保管され、依頼があれば削除されるとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。PromptQuorumはコードも通信も調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度。** 公式サイトは、1台のGPUでの2026年7月の自社計測に基づき、別のランタイムに対する速度向上を主張していますが、PromptQuorumは再現していません。",
          "**プライバシーの記載。** コンテンツがマシンの外へ出ないという記載を、ネットワーク通信やコードで確認していません。",
          "**Android版とコーディングエージェント。** どちらもインストールも実行もしていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / プロプライエタリ",
            "主な違い": "モデルカタログとローカルサーバーを備えたデスクトップアプリ"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / Apache-2.0（派生）",
            "主な違い": "ローカルとクラウドのモデルに対応するオープンソースのチャットアプリ"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ローカルAPIを備えたコマンドラインのモデル実行ツール"
          }
        ],
        "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TurboLLMは無料ですか？",
            "a": "はい。公式サイトによると、無料でアカウントも不要で、ライセンスが禁じるのは競合製品としての配布のみです。"
          },
          {
            "q": "TurboLLMはオープンソースですか？",
            "a": "FSL-1.1-ALv2でソースは公開されていますが、オープンソースライセンスではありません。ライセンスページによると、各リリースは公開の2年後にApache-2.0へ移行します。"
          },
          {
            "q": "テレメトリはオフにできますか？",
            "a": "はい。プライバシーページによると、設定のプライバシーとテレメトリからオフにするか、--no-telemetryオプションで起動できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "TurboLLMは、チャット、コーディングエージェント、OpenAI・Anthropic互換APIを1つのアプリで備えた無料のローカル環境を求め、未署名のインストーラー、ソース公開型ライセンス、1人で運営される新しいプロジェクトを受け入れられる方に向いています。",
          "留意点：PromptQuorumはテストしておらず、テレメトリは初期状態でオンで、速度の主張は開発元自身のもので、開発元によるとビルドはいずれも署名されていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[TurboLLM公式サイト](https://turbollm.dev/) — 機能とダウンロード, 2026年12月25日確認.",
          "[ダウンロードページ](https://turbollm.dev/download) — 対応プラットフォーム、インストーラー、署名に関する注記, 2026年12月25日確認.",
          "[プライバシーとオフライン動作のドキュメント](https://turbollm.dev/docs/privacy) — ネットワーク利用、テレメトリ、Android, 2026年12月25日確認.",
          "[ライセンスのドキュメント](https://turbollm.dev/docs/license) — FSL-1.1-ALv2の概要, 2026年12月25日確認.",
          "[GitHubリポジトリ](https://github.com/mohitsoni48/TurboLLM) — コードとREADME, 2026年12月25日確認.",
          "[リリース](https://github.com/mohitsoni48/TurboLLM/releases) — バージョン1.16.7, 2026年12月25日確認.",
          "[導入ドキュメント](https://turbollm.dev/docs/getting-started) — インストールと初回起動, 2026年12月25日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studio Review](/ja/power-local-llm/lm-studio-review) — モデルカタログ付きのデスクトップアプリ。",
          "[Jan Review](/ja/power-local-llm/jan-review) — オープンソースのチャットアプリ。",
          "[Ollama Review](/ja/power-local-llm/ollama-review) — コマンドラインのモデル実行ツール。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM 点评：未签名构建与默认开启的遥测",
    "seoTitle": "TurboLLM 点评：未签名构建与默认开启的遥测",
    "intro": "[TurboLLM](https://turbollm.dev/) 是个人开发者推出的免费本地 LLM 应用，可在 Windows、macOS、Linux 和 Android 上运行模型，带聊天、编程智能体以及兼容 OpenAI 和 Anthropic 的 API。本点评基于其官网、[代码仓库](https://github.com/mohitsoni48/TurboLLM)和文档（阅读于2026年12月25日）；PromptQuorum 未安装也未测试该应用。",
    "metaDescription": "TurboLLM 是适用于 Windows、macOS、Linux 和 Android 的免费源码可见本地 LLM 应用。据其官网，安装包未签名，遥测默认开启。",
    "twitterDescription": "TurboLLM 点评：带聊天、编程智能体和兼容 OpenAI 的 API 的免费本地 LLM 应用。据其官网，安装包未签名，遥测默认开启。",
    "audience": "想用带聊天和编程智能体的免费本地 LLM 环境，并希望在安装前了解许可证、签名和遥测的用户。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm 点评",
    "targetKeywords": [
      "turbollm",
      "turbollm 点评",
      "turbollm 本地 LLM",
      "turbollm 遥测",
      "turbollm 对比 LM Studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM 是一款免费的本地 LLM 应用：一条命令或一个安装包即可启动本地服务器和浏览器界面，通过 llama.cpp 等引擎在你自己的 GPU 或 CPU 上运行模型。** **据其[下载页面](https://turbollm.dev/download)，所有安装包均未签名；据其[隐私页面](https://turbollm.dev/docs/privacy)，匿名遥测默认开启，可以关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TurboLLM 会把我的聊天发到别处吗？",
        "answer": "据其[隐私页面](https://turbollm.dev/docs/privacy)，不会：提示词、聊天、文件和密钥都留在你的机器上，没有账号，也没有后端。匿名的使用、基准和崩溃遥测在桌面端默认开启，可在设置中或通过选项关闭，据称 Android 版不含遥测。",
        "bullets": [
          "免费；源码可见，采用 Functional Source License，仅禁止作为竞品发布。",
          "Windows、macOS（Apple 芯片）、Linux 和 Android；不支持 iOS。",
          "已阅读的最新版本：1.16.7，发布于 2026 年 12 月 23 日。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 TurboLLM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "TurboLLM 是什么？",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "开发者列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM 是个人开发者推出的免费源码可见本地 LLM 应用，据其官网，可通过 llama.cpp 等针对你的 GPU 调优的引擎离线运行模型。"
          },
          {
            "type": "plain-terms",
            "text": "运行 npx turbollm 或安装包，会打开带浏览器界面的本地服务器。你选择模型，应用为你的硬件选择引擎设置。"
          }
        ],
        "items": [
          "版本 [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) 发布于 2026 年 12 月 23 日，因此不适用项目停更警告。",
          "许可证：[FSL-1.1-ALv2](https://turbollm.dev/docs/license)，源码可见；据官网，每个版本在发布两年后转为 Apache-2.0。",
          "安装：据下载页面，所有构建均未签名，因此 Windows 和 macOS 首次启动时会发出警告。",
          "数据：据隐私页面，桌面端遥测默认开启，可以关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "基于官网、代码仓库和文档。PromptQuorum 未安装、运行或测评 TurboLLM；速度方面的说法出自开发者本人，未经验证。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TurboLLM 之前",
        "content": "**安装前请先确认签名警告、许可证和遥测设置。**",
        "items": [
          "[下载页面](https://turbollm.dev/download)称所有构建均未签名：Windows 会显示 SmartScreen 警告，macOS 会提示应用已损坏，需执行页面给出的终端命令。",
          "据隐私页面，遥测默认开启（使用情况、基准和崩溃报告，绝不含提示词、文件或密钥）。据[隐私页面](https://turbollm.dev/docs/privacy)，可在设置的“隐私与遥测”中关闭，或以 `--no-telemetry` 选项启动。",
          "许可证是 [FSL-1.1-ALv2](https://turbollm.dev/docs/license)，并非开源许可证：据官网，不得用它来发布竞争产品。",
          "项目较新，由一个人维护：据许可证页面，首个公开版本发布于 2026 年 6 月。Android 为抢先体验版，不支持 iOS。"
        ],
        "note": "阅读于2026年12月25日；PromptQuorum 未测试其中任何内容。"
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "TurboLLM 是什么？",
        "content": [
          "**TurboLLM 是带工作区的本地运行环境：它检测你的 GPU，下载匹配的引擎，加载你选择的模型，并提供聊天、编程智能体、定时任务和 API。** 据官网，它可运行 llama.cpp、ik_llama.cpp、TurboQuant、KoboldCpp、llamafile、MLX、vLLM、SGLang 或社区分支。",
          "官网把 [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) 列为作者和唯一维护者。据官网，通过兼容 Anthropic 的 API 让 Claude Code 指向本地模型是其主打功能。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**有 Node.js 22 或更高版本时运行 npx turbollm，或下载安装包；在 Android 上使用 Play 商店。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "终端",
            "获取方式": "`npx turbollm`（Node.js 22 及以上）；见[入门文档](https://turbollm.dev/docs/getting-started)和 [npm 包](https://www.npmjs.com/package/turbollm)"
          },
          {
            "选项": "Windows x64",
            "获取方式": "[下载页面](https://turbollm.dev/download)上的 .exe 安装包；据官网未签名"
          },
          {
            "选项": "macOS，Apple 芯片",
            "获取方式": "[下载页面](https://turbollm.dev/download)上的 .dmg；据官网未签名"
          },
          {
            "选项": "Linux x86_64",
            "获取方式": "[下载页面](https://turbollm.dev/download)上的 AppImage"
          },
          {
            "选项": "Android 7.0 及以上",
            "获取方式": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm)；据隐私页面为抢先体验"
          },
          {
            "选项": "官方网站",
            "获取方式": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[隐私与离线文档](https://turbollm.dev/docs/privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM)，FSL-1.1-ALv2"
          }
        ],
        "note": "据官网，安装包约 200 到 250 MB，尚不含任何模型。PromptQuorum 未下载也未检查安装包。"
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**每一项都来自官网和文档，均未测试。**"
        ],
        "items": [
          "**引擎。** 支持八种引擎，包括社区分支，并为你的 GPU（CUDA、ROCm、Metal、SYCL、Vulkan 或 CPU）准备匹配的引擎。",
          "**自动调优。** 据官网，加载时跑基准，加载前给出显存适配结论，并显示每个模型实测的每秒词元数。",
          "**API。** 同一端口提供兼容 OpenAI 和 Anthropic 的端点、用于局域网共享的 API 密钥，以及一条把 Claude Code 指向本地模型的命令。",
          "**智能体与定时任务。** 在仓库文件夹中工作的编程智能体、可编辑的智能体、技能库、MCP 服务器列表，以及需你确认后才运行的定时任务。",
          "**局域网内的浏览器界面。** 据官网，同一网络中的手机和笔记本可以使用你 GPU 主机上的模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据开发者称，没有账号也没有后端，提示词、聊天、文件和密钥绝不离开你的机器。** [隐私页面](https://turbollm.dev/docs/privacy)列出了网络使用：你主动开始的引擎和模型下载、你批准的工具调用，以及默认在“使用情况加基准加崩溃报告”级别开启的遥测。",
          "同一页面称，Android 版以关闭遥测的方式启动其守护进程。页面还称，早期测试版和 iOS 登记信息以及贡献者计划的申请会单独保存，并可应要求删除。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查代码或网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度。** 官网基于自己在一块 GPU 上 2026 年 7 月的测量，声称比另一款运行环境更快；PromptQuorum 未复现。",
          "**隐私说法。** 内容不离开机器的说法，未对照网络流量或代码核实。",
          "**Android 版与编程智能体。** 两者均未安装或运行。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "带模型目录和本地服务器的桌面应用"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / Apache-2.0（变体）",
            "主要区别": "支持本地和云端模型的开源桌面聊天应用"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带本地 API 的命令行模型运行工具"
          }
        ],
        "note": "许可证和平台请以各项目自己的页面为准；这些应用均未做并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TurboLLM 免费吗？",
            "a": "免费，据官网：无需账号，许可证只禁止作为竞品发布。"
          },
          {
            "q": "TurboLLM 是开源的吗？",
            "a": "它是 FSL-1.1-ALv2 下的源码可见软件，并非开源许可证；据许可证页面，每个版本在发布两年后转为 Apache-2.0。"
          },
          {
            "q": "可以关闭遥测吗？",
            "a": "可以：据隐私页面，可在设置的“隐私与遥测”中关闭，或以 --no-telemetry 选项启动。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "TurboLLM 适合想要一款把聊天、编程智能体和兼容 OpenAI 与 Anthropic 的 API 集于一身的免费本地运行环境，并接受未签名安装包、源码可见许可证以及由一个人维护的新项目的用户。",
          "需要保留的方面：PromptQuorum 未测试；遥测默认开启；速度说法出自开发者本人；据开发者称，所有构建均未签名。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TurboLLM 官网](https://turbollm.dev/) — 功能和下载, 2026年12月25日阅读.",
          "[下载页面](https://turbollm.dev/download) — 平台、安装包和签名说明, 2026年12月25日阅读.",
          "[隐私与离线文档](https://turbollm.dev/docs/privacy) — 网络使用、遥测和 Android, 2026年12月25日阅读.",
          "[许可证文档](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 概述, 2026年12月25日阅读.",
          "[GitHub 仓库](https://github.com/mohitsoni48/TurboLLM) — 代码和 README, 2026年12月25日阅读.",
          "[发布页面](https://github.com/mohitsoni48/TurboLLM/releases) — 版本 1.16.7, 2026年12月25日阅读.",
          "[入门文档](https://turbollm.dev/docs/getting-started) — 安装与首次运行, 2026年12月25日阅读."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LM Studio Review](/zh/power-local-llm/lm-studio-review) — 带模型目录的桌面应用。",
          "[Jan Review](/zh/power-local-llm/jan-review) — 开源桌面聊天应用。",
          "[Ollama Review](/zh/power-local-llm/ollama-review) — 命令行模型运行工具。",
          "[本地 LLM 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "مراجعة TurboLLM: إصدارات غير موقّعة وقياس عن بُعد",
    "seoTitle": "مراجعة TurboLLM: إصدارات غير موقّعة وقياس عن بُعد",
    "intro": "[TurboLLM](https://turbollm.dev/) تطبيق نماذج لغوية محلي مجاني من مطوّر منفرد يشغّل النماذج على Windows وmacOS وLinux وAndroid، مع دردشة ووكيل برمجة وواجهة برمجية متوافقة مع OpenAI وAnthropic. تستند هذه المراجعة إلى موقعه و[مستودعه](https://github.com/mohitsoni48/TurboLLM) ووثائقه كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "TurboLLM تطبيق نماذج محلي مجاني لأنظمة Windows وMac وLinux وAndroid. بحسب موقعه المثبّتات غير موقّعة والقياس عن بُعد مفعّل افتراضيًّا.",
    "twitterDescription": "مراجعة TurboLLM: تطبيق نماذج لغوية محلي مجاني بدردشة ووكيل برمجة وواجهة متوافقة مع OpenAI. بحسب موقعه المثبّتات غير موقّعة والقياس عن بُعد مفعّل افتراضيًّا.",
    "audience": "من يريدون بيئة نماذج لغوية محلية مجانية بدردشة ووكيل برمجة ويريدون معرفة الترخيص والتوقيع والقياس عن بُعد قبل التثبيت.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة turbollm",
    "targetKeywords": [
      "turbollm",
      "مراجعة turbollm",
      "turbollm نماذج محلية",
      "قياس عن بُعد turbollm",
      "turbollm مقابل LM Studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM تطبيق نماذج لغوية محلي مجاني: أمر واحد أو مثبّت يشغّل خادمًا محليًّا بواجهة في المتصفح يشغّل النماذج على وحدة GPU أو المعالج لديك عبر llama.cpp ومحركات أخرى.** **بحسب [صفحة التنزيل](https://turbollm.dev/download) لا يوجد مثبّت موقّع، وتقول [صفحة الخصوصية](https://turbollm.dev/docs/privacy) إن القياس عن بُعد المجهول مفعّل افتراضيًّا ويمكن إيقافه.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل TurboLLM محادثاتي إلى مكان ما؟",
        "answer": "بحسب [صفحة الخصوصية](https://turbollm.dev/docs/privacy) لا: تبقى الأوامر والمحادثات والملفات والمفاتيح على جهازك، ولا حساب ولا خادم خلفي. والقياس عن بُعد المجهول للاستخدام والأداء والأعطال مفعّل افتراضيًّا على سطح المكتب ويمكن إيقافه من الإعدادات أو بخيار، ويُذكر أن تطبيق Android لا يتضمنه.",
        "bullets": [
          "مجاني؛ متاح المصدر بترخيص Functional Source License الذي يمنع فقط توزيع منتج منافس.",
          "Windows وmacOS (Apple Silicon) وLinux وAndroid؛ ولا يُدعم iOS.",
          "آخر إصدار قُرئ: 1.16.7، نُشر في 23 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت TurboLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TurboLLM؟",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات بحسب المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "مقالات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM تطبيق نماذج لغوية محلي مجاني ومتاح المصدر من مطوّر منفرد يشغّل النماذج بحسب موقعه دون اتصال عبر llama.cpp ومحركات أخرى مضبوطة لوحدة GPU لديك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل npx turbollm أو مثبّتًا فيُفتح خادم محلي بواجهة في المتصفح. تختار نموذجًا ويختار التطبيق إعدادات المحرك لعتادك."
          }
        ],
        "items": [
          "نُشر الإصدار [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases) في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: [FSL-1.1-ALv2](https://turbollm.dev/docs/license)، متاح المصدر؛ وبحسب الموقع يتحول كل إصدار إلى Apache-2.0 بعد سنتين من صدوره.",
          "التثبيت: بحسب صفحة التنزيل لا يوجد إصدار موقّع، فيحذّر Windows وmacOS عند أول تشغيل.",
          "البيانات: بحسب صفحة الخصوصية القياس عن بُعد مفعّل افتراضيًّا على سطح المكتب ويمكن إيقافه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى الموقع والمستودع والوثائق. لم يثبّت PromptQuorum تطبيق TurboLLM ولم يشغّله ولم يقِس أداءه؛ وادعاءات السرعة من المطوّر نفسه وغير مُتحقَّق منها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TurboLLM",
        "content": "**تحقّق من تحذيرات التوقيع والترخيص وإعداد القياس عن بُعد قبل التثبيت.**",
        "items": [
          "تقول [صفحة التنزيل](https://turbollm.dev/download) إن أيًّا من الإصدارات غير موقّع: يعرض Windows تحذير SmartScreen، ويفيد macOS بأن التطبيق تالف إلى أن تنفّذ أمر Terminal الذي تذكره الصفحة.",
          "بحسب صفحة الخصوصية القياس عن بُعد مفعّل افتراضيًّا (الاستخدام والاختبارات المرجعية وتقارير الأعطال، لا الأوامر ولا الملفات ولا المفاتيح أبدًا). ويمكن إيقافه من الإعدادات ضمن الخصوصية والقياس عن بُعد أو التشغيل بخيار `--no-telemetry` بحسب [صفحة الخصوصية](https://turbollm.dev/docs/privacy).",
          "الترخيص [FSL-1.1-ALv2](https://turbollm.dev/docs/license) وليس ترخيصًا مفتوح المصدر: بحسب الموقع لا يجوز استخدامه لتوزيع منتج منافس.",
          "المشروع حديث ويديره شخص واحد: بحسب صفحة الترخيص صدر أول إصدار علني في يونيو 2026. وAndroid في مرحلة الوصول المبكر، ولا يُدعم iOS."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم يختبر PromptQuorum أيًّا من هذا."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "ما هو TurboLLM؟",
        "content": [
          "**TurboLLM بيئة تشغيل محلية بمساحة عمل: تكتشف وحدة GPU لديك وتنزّل محركًا مطابقًا وتحمّل النموذج الذي تختاره وتوفّر دردشة ووكيل برمجة ومهامّ مجدولة وواجهة برمجية.** وبحسب الموقع يمكنها تشغيل llama.cpp وik_llama.cpp وTurboQuant وKoboldCpp وllamafile وMLX وvLLM وSGLang أو فرع من المجتمع.",
          "يذكر الموقع [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) مؤلفًا ومشرفًا وحيدًا. وبحسب الموقع فإن توجيه Claude Code إلى نموذج محلي عبر الواجهة المتوافقة مع Anthropic ميزة بارزة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**شغّل npx turbollm إن كان لديك Node.js 22 أو أحدث، أو نزّل مثبّتًا؛ وعلى Android استخدم متجر Play.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الطرفية",
            "طريقة الحصول عليه": "`npx turbollm` (Node.js 22 فأحدث)؛ راجع [وثائق البدء](https://turbollm.dev/docs/getting-started) و[حزمة npm](https://www.npmjs.com/package/turbollm)"
          },
          {
            "الخيار": "Windows x64",
            "طريقة الحصول عليه": "مثبّت .exe من [صفحة التنزيل](https://turbollm.dev/download)؛ غير موقّع بحسب الموقع"
          },
          {
            "الخيار": "macOS، Apple Silicon",
            "طريقة الحصول عليه": "ملف .dmg من [صفحة التنزيل](https://turbollm.dev/download)؛ غير موقّع بحسب الموقع"
          },
          {
            "الخيار": "Linux x86_64",
            "طريقة الحصول عليه": "AppImage من [صفحة التنزيل](https://turbollm.dev/download)"
          },
          {
            "الخيار": "Android 7.0+",
            "طريقة الحصول عليه": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm)؛ وصول مبكر بحسب صفحة الخصوصية"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "طريقة الحصول عليه": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[وثائق الخصوصية والعمل دون اتصال](https://turbollm.dev/docs/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM)، FSL-1.1-ALv2"
          }
        ],
        "note": "يذكر الموقع أحجام مثبّتات تقارب 200 إلى 250 ميغابايت قبل أي نموذج. ولم ينزّل PromptQuorum المثبّتات ولم يفحصها."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب المطوّر",
        "content": [
          "**كل نقطة مأخوذة من الموقع والوثائق، ولم يُختبر أيٌّ منها.**"
        ],
        "items": [
          "**المحركات.** ثمانية أنواع من المحركات بينها فروع المجتمع، مع محرك مجهّز لوحدة GPU لديك (CUDA أو ROCm أو Metal أو SYCL أو Vulkan أو المعالج).",
          "**الضبط التلقائي.** بحسب الموقع: اختبارات مرجعية عند التحميل وحكم على ملاءمة الذاكرة قبل التحميل وعدد رموز في الثانية مُقاس لكل نموذج.",
          "**الواجهات البرمجية.** نقاط وصول متوافقة مع OpenAI وAnthropic على منفذ واحد ومفاتيح API للمشاركة على الشبكة المحلية وأمر يوجّه Claude Code إلى النموذج المحلي.",
          "**الوكلاء والمهام المجدولة.** وكيل برمجة يعمل داخل مجلد مستودع ووكلاء قابلون للتعديل ومكتبة مهارات وقائمة خوادم MCP ومهام مجدولة تنتظر تأكيدك.",
          "**واجهة متصفح على شبكتك.** بحسب الموقع يمكن للهواتف والحواسيب المحمولة على الشبكة نفسها استخدام النموذج على جهاز GPU لديك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**بحسب المطوّر لا حساب ولا خادم خلفي، ولا تغادر الأوامر والمحادثات والملفات والمفاتيح جهازك أبدًا.** تسرد [صفحة الخصوصية](https://turbollm.dev/docs/privacy) استخدام الشبكة: تنزيلات المحركات والنماذج التي تبدؤها واستدعاءات الأدوات التي توافق عليها والقياس عن بُعد المفعّل افتراضيًّا بمستوى الاستخدام مع الاختبارات المرجعية وتقارير الأعطال.",
          "وتقول الصفحة نفسها إن تطبيق Android يشغّل خدمته الخلفية والقياس عن بُعد معطّل. وتذكر أن بيانات تسجيلات beta وiOS السابقة وطلبات برنامج المساهمين تُحفظ على حدة وتُحذف عند الطلب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة.** يدّعي الموقع تفوقًا في السرعة على بيئة تشغيل أخرى استنادًا إلى قياس أجراه بنفسه في يوليو 2026 على وحدة GPU واحدة؛ ولم يكرره PromptQuorum.",
          "**تصريحات الخصوصية.** لم نتحقق من أن لا محتوى يغادر الجهاز عبر حركة الشبكة أو الشيفرة.",
          "**Android ووكيل البرمجة.** لم يُثبَّت أيٌّ منهما ولم يُشغَّل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق سطح مكتب بفهرس نماذج وخادم محلي"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0 (نسخة معدّلة)",
            "الفرق الرئيسي": "تطبيق دردشة مفتوح المصدر بنماذج محلية وسحابية"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مشغّل نماذج بسطر الأوامر بواجهة برمجية محلية"
          }
        ],
        "note": "تحقق من الترخيص والمنصات في صفحة كل مشروع؛ ولم يُختبر أيٌّ منها جنبًا إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل TurboLLM مجاني؟",
            "a": "نعم بحسب الموقع: مجاني وبلا حساب؛ ولا يمنع الترخيص سوى توزيع منتج منافس."
          },
          {
            "q": "هل TurboLLM مفتوح المصدر؟",
            "a": "هو متاح المصدر (source-available) بترخيص FSL-1.1-ALv2 وليس ترخيصًا مفتوح المصدر؛ وبحسب صفحة الترخيص يتحول كل إصدار إلى Apache-2.0 بعد سنتين من صدوره."
          },
          {
            "q": "هل يمكنني إيقاف القياس عن بُعد؟",
            "a": "نعم: بحسب صفحة الخصوصية يمكن إيقافه من الإعدادات ضمن الخصوصية والقياس عن بُعد أو التشغيل بخيار --no-telemetry."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب TurboLLM من يريدون بيئة محلية مجانية بدردشة ووكيل برمجة وواجهة متوافقة مع OpenAI وAnthropic في تطبيق واحد ويقبلون مثبّتات غير موقّعة وترخيصًا متاح المصدر ومشروعًا حديثًا يديره شخص واحد.",
          "التحفظات: لم يختبره PromptQuorum، والقياس عن بُعد مفعّل افتراضيًّا، وادعاءات السرعة من المطوّر نفسه، وبحسبه لا يوجد إصدار موقّع."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع TurboLLM](https://turbollm.dev/) — الميزات والتنزيلات, قُرئ في 25 ديسمبر 2026.",
          "[صفحة التنزيل](https://turbollm.dev/download) — المنصات والمثبّتات وملاحظات التوقيع, قُرئ في 25 ديسمبر 2026.",
          "[وثائق الخصوصية والعمل دون اتصال](https://turbollm.dev/docs/privacy) — استخدام الشبكة والقياس عن بُعد وAndroid, قُرئ في 25 ديسمبر 2026.",
          "[وثائق الترخيص](https://turbollm.dev/docs/license) — ملخص FSL-1.1-ALv2, قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/mohitsoni48/TurboLLM) — الشيفرة وREADME, قُرئ في 25 ديسمبر 2026.",
          "[الإصدارات](https://github.com/mohitsoni48/TurboLLM/releases) — الإصدار 1.16.7, قُرئ في 25 ديسمبر 2026.",
          "[وثائق البدء](https://turbollm.dev/docs/getting-started) — التثبيت وأول تشغيل, قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[LM Studio Review](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب بفهرس نماذج.",
          "[Jan Review](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر.",
          "[Ollama Review](/ar/power-local-llm/ollama-review) — مشغّل نماذج بسطر الأوامر.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "TurboLLM 리뷰: 서명 없는 빌드와 텔레메트리",
    "seoTitle": "TurboLLM 리뷰: 서명 없는 빌드와 텔레메트리",
    "intro": "[TurboLLM](https://turbollm.dev/)은 1인 개발자가 만든 무료 로컬 LLM 앱으로, Windows, macOS, Linux, Android에서 모델을 실행하며 채팅, 코딩 에이전트, OpenAI·Anthropic 호환 API를 갖췄습니다. 이 리뷰는 공식 웹사이트, [저장소](https://github.com/mohitsoni48/TurboLLM), 문서를 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "TurboLLM은 Windows, macOS, Linux, Android용 무료 소스 공개 로컬 LLM 앱입니다. 공식 사이트에 따르면 설치 파일은 서명이 없고 텔레메트리는 기본으로 켜져 있습니다.",
    "twitterDescription": "TurboLLM 리뷰: 채팅, 코딩 에이전트, OpenAI 호환 API를 갖춘 무료 로컬 LLM 앱. 공식 사이트에 따르면 설치 파일은 서명이 없고 텔레메트리는 기본으로 켜져 있습니다.",
    "audience": "채팅과 코딩 에이전트를 갖춘 무료 로컬 LLM 환경을 찾고, 설치 전에 라이선스, 서명, 텔레메트리를 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "turbollm 리뷰",
    "targetKeywords": [
      "turbollm",
      "turbollm 리뷰",
      "turbollm 로컬 LLM",
      "turbollm 텔레메트리",
      "turbollm LM Studio 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**TurboLLM은 무료 로컬 LLM 앱으로, 명령 하나나 설치 파일로 로컬 서버와 브라우저 UI가 열리고 llama.cpp 등의 엔진으로 본인의 GPU나 CPU에서 모델을 실행합니다.** **[다운로드 페이지](https://turbollm.dev/download)에 따르면 설치 파일은 모두 서명이 없고, [개인정보 페이지](https://turbollm.dev/docs/privacy)에 따르면 익명 텔레메트리는 기본으로 켜져 있으며 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TurboLLM은 채팅을 어딘가로 보내나요?",
        "answer": "[개인정보 페이지](https://turbollm.dev/docs/privacy)에 따르면 보내지 않습니다. 프롬프트, 채팅, 파일, 키는 사용자의 기기에 남고 계정도 백엔드도 없습니다. 익명 사용·벤치마크·충돌 텔레메트리는 데스크톱에서 기본으로 켜져 있고 설정이나 옵션으로 끌 수 있으며, Android 앱에는 없다고 합니다.",
        "bullets": [
          "무료. 소스 공개이며 Functional Source License는 경쟁 제품으로 배포하는 것만 금지합니다.",
          "Windows, macOS(Apple Silicon), Linux, Android. iOS는 지원하지 않습니다.",
          "확인한 최신 릴리스: 1.16.7(2026년 12월 23일 공개)."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "TurboLLM 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "TurboLLM 소개",
        "anchor": "what-is-turbollm"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TurboLLM은 공식 사이트에 따르면 GPU에 맞춰 조정된 llama.cpp 등의 엔진으로 모델을 오프라인에서 실행하는, 1인 개발자의 무료 소스 공개 로컬 LLM 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "npx turbollm이나 설치 파일을 실행하면 브라우저 UI가 있는 로컬 서버가 열립니다. 모델을 고르면 앱이 하드웨어에 맞는 엔진 설정을 고릅니다."
          }
        ],
        "items": [
          "릴리스 [1.16.7](https://github.com/mohitsoni48/TurboLLM/releases)은 2026년 12월 23일에 공개되어 방치된 프로젝트 경고는 해당하지 않습니다.",
          "라이선스: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), 소스 공개. 공식 사이트에 따르면 각 릴리스는 출시 2년 후 Apache-2.0으로 전환됩니다.",
          "설치: 다운로드 페이지에 따르면 빌드는 모두 서명이 없어 첫 실행 때 Windows와 macOS가 경고를 표시합니다.",
          "데이터: 개인정보 페이지에 따르면 데스크톱에서 텔레메트리가 기본으로 켜져 있으며 끌 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 웹사이트, 저장소, 문서에 기반합니다. PromptQuorum은 TurboLLM을 설치, 실행, 측정하지 않았으며 속도에 관한 주장은 개발자 본인의 것으로 검증되지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TurboLLM 설치 전에",
        "content": "**설치 전에 서명 경고, 라이선스, 텔레메트리 설정을 확인하세요.**",
        "items": [
          "[다운로드 페이지](https://turbollm.dev/download)에 따르면 빌드는 모두 서명이 없습니다. Windows는 SmartScreen 경고를 표시하고, macOS는 안내된 터미널 명령을 실행하기 전까지 앱이 손상되었다고 알립니다.",
          "개인정보 페이지에 따르면 텔레메트리는 기본으로 켜져 있습니다(사용, 벤치마크, 충돌 보고서이며 프롬프트, 파일, 키는 제외). [개인정보 페이지](https://turbollm.dev/docs/privacy)에 따르면 설정의 개인정보 및 텔레메트리에서 끄거나 `--no-telemetry` 옵션으로 실행할 수 있습니다.",
          "라이선스는 [FSL-1.1-ALv2](https://turbollm.dev/docs/license)이며 오픈소스 라이선스가 아닙니다. 공식 사이트에 따르면 경쟁 제품을 배포하는 데 쓸 수 없습니다.",
          "프로젝트는 새롭고 한 사람이 운영합니다. 라이선스 페이지에 따르면 첫 공개 릴리스는 2026년 6월입니다. Android는 얼리 액세스이고 iOS는 지원하지 않습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-turbollm",
        "title": "TurboLLM 소개",
        "content": [
          "**TurboLLM은 작업 공간을 갖춘 로컬 실행 환경으로, GPU를 감지해 맞는 엔진을 내려받고, 고른 모델을 불러오며, 채팅, 코딩 에이전트, 루틴, API를 제공합니다.** 공식 사이트에 따르면 llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang 또는 커뮤니티 포크를 실행할 수 있습니다.",
          "공식 사이트는 [Mohit Soni](https://github.com/mohitsoni48/TurboLLM)를 작성자이자 단독 유지관리자로 밝힙니다. 공식 사이트에 따르면 Anthropic 호환 API로 Claude Code가 로컬 모델을 쓰게 하는 것이 대표 기능입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Node.js 22 이상이 있으면 npx turbollm을 실행하거나 설치 파일을 받고, Android에서는 Play 스토어를 사용합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "터미널",
            "받는 방법": "`npx turbollm`(Node.js 22 이상). [시작 문서](https://turbollm.dev/docs/getting-started)와 [npm 패키지](https://www.npmjs.com/package/turbollm) 참고"
          },
          {
            "항목": "Windows x64",
            "받는 방법": "[다운로드 페이지](https://turbollm.dev/download)의 .exe 설치 파일. 공식 사이트에 따르면 서명 없음"
          },
          {
            "항목": "macOS, Apple Silicon",
            "받는 방법": "[다운로드 페이지](https://turbollm.dev/download)의 .dmg. 공식 사이트에 따르면 서명 없음"
          },
          {
            "항목": "Linux x86_64",
            "받는 방법": "[다운로드 페이지](https://turbollm.dev/download)의 AppImage"
          },
          {
            "항목": "Android 7.0 이상",
            "받는 방법": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm). 개인정보 페이지에 따르면 얼리 액세스"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[개인정보 및 오프라인 문서](https://turbollm.dev/docs/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        "note": "공식 사이트에 따르면 설치 파일은 약 200~250 MB이며 모델은 별도입니다. PromptQuorum은 설치 파일을 내려받거나 확인하지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**각 항목은 공식 웹사이트와 문서에서 가져온 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**엔진.** 커뮤니티 포크를 포함한 여덟 가지 엔진을 지원하며 GPU(CUDA, ROCm, Metal, SYCL, Vulkan, CPU)에 맞는 엔진을 준비합니다.",
          "**자동 조정.** 공식 사이트에 따르면 로드 시 벤치마크, 로드 전 VRAM 적합 판정, 모델별로 실측한 초당 토큰 수를 보여 줍니다.",
          "**API.** 같은 포트에서 OpenAI 호환과 Anthropic 호환 엔드포인트, LAN 공유용 API 키, Claude Code를 로컬 모델로 향하게 하는 명령을 제공합니다.",
          "**에이전트와 루틴.** 저장소 폴더에서 작업하는 코딩 에이전트, 편집 가능한 에이전트, 스킬 라이브러리, MCP 서버 목록, 확인을 기다리는 예약 루틴.",
          "**네트워크 내 브라우저 UI.** 공식 사이트에 따르면 같은 네트워크의 휴대폰과 노트북에서 GPU 컴퓨터의 모델을 쓸 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**개발자에 따르면 계정도 백엔드도 없으며 프롬프트, 채팅, 파일, 키는 기기를 떠나지 않습니다.** [개인정보 페이지](https://turbollm.dev/docs/privacy)는 네트워크 사용을 나열합니다. 사용자가 시작하는 엔진과 모델 다운로드, 승인한 도구 호출, 그리고 기본으로 켜진 텔레메트리(사용+벤치마크+충돌 보고서 수준)입니다.",
          "같은 페이지는 Android 앱이 텔레메트리를 끈 채 데몬을 실행한다고 밝힙니다. 또한 이전 베타와 iOS 가입 정보, 기여자 프로그램 지원서는 따로 저장되며 요청 시 삭제된다고 합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 코드와 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도.** 공식 사이트는 GPU 한 대에서 2026년 7월에 자체 측정한 결과로 다른 런타임보다 빠르다고 주장하지만, PromptQuorum은 재현하지 않았습니다.",
          "**개인정보 관련 설명.** 콘텐츠가 기기를 떠나지 않는다는 설명을 네트워크 트래픽이나 코드로 확인하지 않았습니다.",
          "**Android와 코딩 에이전트.** 둘 다 설치하거나 실행하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "주요 차이": "모델 카탈로그와 로컬 서버를 갖춘 데스크톱 앱"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0(변형)",
            "주요 차이": "로컬·클라우드 모델을 지원하는 오픈소스 채팅 앱"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 API를 갖춘 명령줄 모델 실행기"
          }
        ],
        "note": "라이선스와 플랫폼은 각 프로젝트의 공식 페이지에서 확인하세요. 나란히 비교 테스트하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TurboLLM은 무료인가요?",
            "a": "네. 공식 사이트에 따르면 무료이며 계정이 필요 없고, 라이선스는 경쟁 제품으로 배포하는 것만 금지합니다."
          },
          {
            "q": "TurboLLM은 오픈소스인가요?",
            "a": "FSL-1.1-ALv2로 소스가 공개되어 있지만 오픈소스 라이선스는 아닙니다. 라이선스 페이지에 따르면 각 릴리스는 출시 2년 후 Apache-2.0으로 전환됩니다."
          },
          {
            "q": "텔레메트리를 끌 수 있나요?",
            "a": "네. 개인정보 페이지에 따르면 설정의 개인정보 및 텔레메트리에서 끄거나 --no-telemetry 옵션으로 실행할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "TurboLLM은 채팅, 코딩 에이전트, OpenAI·Anthropic 호환 API를 한 앱에 갖춘 무료 로컬 환경을 원하고, 서명 없는 설치 파일, 소스 공개형 라이선스, 한 사람이 운영하는 새 프로젝트를 받아들이는 분에게 맞습니다.",
          "유의할 점: PromptQuorum은 테스트하지 않았고, 텔레메트리는 기본으로 켜져 있으며, 속도 주장은 개발자 본인의 것이고, 개발자에 따르면 빌드는 모두 서명이 없습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TurboLLM 웹사이트](https://turbollm.dev/) — 기능과 다운로드, 2026년 12월 25일 확인.",
          "[다운로드 페이지](https://turbollm.dev/download) — 플랫폼, 설치 파일, 서명 관련 안내, 2026년 12월 25일 확인.",
          "[개인정보 및 오프라인 문서](https://turbollm.dev/docs/privacy) — 네트워크 사용, 텔레메트리, Android, 2026년 12월 25일 확인.",
          "[라이선스 문서](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 요약, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/mohitsoni48/TurboLLM) — 코드와 README, 2026년 12월 25일 확인.",
          "[릴리스](https://github.com/mohitsoni48/TurboLLM/releases) — 버전 1.16.7, 2026년 12월 25일 확인.",
          "[시작 문서](https://turbollm.dev/docs/getting-started) — 설치와 첫 실행, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LM Studio Review](/ko/power-local-llm/lm-studio-review) — 모델 카탈로그를 갖춘 데스크톱 앱.",
          "[Jan Review](/ko/power-local-llm/jan-review) — 오픈소스 채팅 앱.",
          "[Ollama Review](/ko/power-local-llm/ollama-review) — 명령줄 모델 실행기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
