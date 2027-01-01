// TurboLLM Review (mohitsoni48/TurboLLM, solo maintainer) — slug turbollm-review
// Sources read 2026-12-25, no hands-on testing: turbollm.dev (home, download, docs getting-started/privacy/license; robots.txt allows all), github.com/mohitsoni48/TurboLLM (README, license file, GitHub API releases/commits).
// Release 1.16.7 published 2026-12-23. Free; no prices, so no currency localisation. No HQ country in any primary page (no flag). Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://turbollm.dev/",
    nugget: {
      angle: "one-command Claude Code on a local model",
      fact: "The README shows `turbollm launch claude`, described as the real Claude Code CLI on your local model.",
      sourceUrl: "https://github.com/mohitsoni48/TurboLLM#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "TurboLLM Review: Claude Code on a Local Model, One Command",
    seoTitle: "TurboLLM Review: Run Claude Code on a Local Model",
    intro: "[TurboLLM](https://turbollm.dev/) is a free local LLM app by a solo maintainer that runs models on Windows, macOS, Linux and Android, with a chat screen, a coding agent and an OpenAI- and Anthropic-compatible API. This review covers setup, hardware, data handling and alternatives.",
    metaDescription: "TurboLLM is a free local LLM app that picks engine settings for your GPU, and one command runs Claude Code on your local model. Setup and hardware.",
    twitterDescription: "TurboLLM review: free local LLM app with chat, a coding agent and a one-command Claude Code launch on a local model.",
    audience: "People who want a free local LLM runtime with a built-in chat and coding agent and want to know about licensing, signing and telemetry before installing.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm",
    targetKeywords: [
      "turbollm",
      "turbollm review",
      "turbollm local llm",
      "turbollm telemetry",
      "turbollm vs lm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**TurboLLM's standout is `turbollm launch claude`: per its [README](https://github.com/mohitsoni48/TurboLLM#readme), one command runs the Claude Code CLI on your local model, served through llama.cpp or another engine on your own GPU or CPU.** It is free and source-available, and its [privacy page](https://turbollm.dev/docs/privacy) says prompts and chats stay on your machine, while anonymous telemetry is on by default and can be switched off.",
    quickAnswerTop: {
      en: {
        question: "Does TurboLLM send my chats anywhere?",
        answer: "According to its [privacy page](https://turbollm.dev/docs/privacy), no: prompts, chats, files and keys stay on your machine, and there is no account or backend. Anonymous usage, benchmark and crash telemetry is on by default on desktop, can be switched off in Settings or with a flag, and the Android app is stated to ship with none. A practical reason to try it: per the README, `turbollm launch claude` runs Claude Code on your local model.",
        bullets: [
          "Free; source-available under the Functional Source License, which bars only shipping a competing product.",
          "Windows, macOS (Apple Silicon), Linux and Android; iOS is not supported.",
          "Latest release: 1.16.8, published on 26 December 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "What Is TurboLLM?",
        anchor: "what-is-turbollm"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up TurboLLM",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Features According to the Maker",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Permissions",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM is a free, source-available local LLM app by a solo maintainer that, per its site, runs models offline through llama.cpp and other engines tuned to your GPU."
          },
          {
            type: "plain-terms",
            text: "You run npx turbollm or an installer, and a local server with a browser UI opens. You pick a model, and the app chooses engine settings for your hardware."
          }
        ],
        items: [
          "Claude Code: `turbollm launch claude` runs it on a local model, per the README.",
          "Latest release: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), published on 26 December 2026.",
          "License: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), source-available; each release converts to Apache-2.0 two years after it ships, per the site.",
          "Data: per the maker, chats stay on your machine, and anonymous telemetry has an off switch in Settings."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested TurboLLM. This review rests on the website, repository, release pages and docs; speed claims are the maker’s own and unverified."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install TurboLLM",
        content: "**Check the signing warnings, the license and the telemetry setting before you install.**",
        items: [
          "The [download page](https://turbollm.dev/download) says none of the builds are signed: Windows shows a SmartScreen warning, and macOS reports the app as damaged until you run a Terminal command it gives.",
          "The privacy page says telemetry is on by default (usage, benchmarks and crash reports, never prompts, files or keys). You can switch it off in Settings under Privacy and telemetry or start with the `--no-telemetry` flag, per the [privacy page](https://turbollm.dev/docs/privacy).",
          "The license is [FSL-1.1-ALv2](https://turbollm.dev/docs/license), not an open-source license: you may not use it to ship a competing product, according to the site.",
          "The project is young and run by one person: the license page says the first public release shipped in June 2026. Android is early access, and iOS is not supported."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "What Is TurboLLM?",
        content: [
          "**TurboLLM is a local runtime and workspace: it detects your GPU, downloads a matching engine, loads a model you pick and offers chat, a coding agent, routines and an API.** It can run llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang or a community fork, according to the site.",
          "The site credits [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) as the author and calls him the solo maintainer. A runtime that can point Claude Code at a local model through its Anthropic-compatible API is a headline feature, per the site."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Run npx turbollm if you have Node.js 22 or newer, or download an installer; on Android, use the Play Store.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Terminal",
            "How to get it": "`npx turbollm` (Node.js 22+); see the [getting started docs](https://turbollm.dev/docs/getting-started) and the [npm package](https://www.npmjs.com/package/turbollm)"
          },
          {
            Option: "Windows x64",
            "How to get it": ".exe installer from the [download page](https://turbollm.dev/download); unsigned, per the site"
          },
          {
            Option: "macOS, Apple Silicon",
            "How to get it": ".dmg from the [download page](https://turbollm.dev/download); unsigned, per the site"
          },
          {
            Option: "Linux x86_64",
            "How to get it": "AppImage from the [download page](https://turbollm.dev/download)"
          },
          {
            Option: "Android 7.0+",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); early access, per the privacy page"
          },
          {
            Option: "Website",
            "How to get it": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Privacy and offline docs](https://turbollm.dev/docs/privacy)"
          },
          {
            Option: "Source code",
            "How to get it": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        note: "The site gives installer sizes of roughly 200 to 250 MB, before any model."
      },
      setup: {
        id: "setup",
        title: "How to Set Up TurboLLM",
        content: [
          "**With Node.js 22 or newer, `npx turbollm` is the shortest route.** The order follows the [getting-started docs](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "Check Node.js with `node --version`; it must be 22 or newer. Open a new terminal after installing Node.",
          "Run `npx turbollm`, or install it with `npm install -g turbollm` and run `turbollm`.",
          "To start without telemetry, add the flag: `npx turbollm --no-telemetry`.",
          "The app detects your GPU, downloads a matching engine and opens the browser at `http://127.0.0.1:6996`.",
          "Download a model from Hugging Face inside the app and load it.",
          "Optional: run `turbollm launch claude` to start Claude Code on that model."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: [
          "**A GPU is recommended but not required: TurboLLM sets up a CPU build as a fallback, per the [docs](https://turbollm.dev/docs/getting-started).**"
        ],
        items: [
          "Engines by hardware: CUDA for NVIDIA, ROCm for AMD, Metal for Apple, SYCL for Intel and Vulkan otherwise.",
          "Via npm: Windows and macOS on x64 and arm64, and Linux on x64 and arm64 (glibc 2.28 or newer, or musl). The macOS installer is for Apple Silicon.",
          "Android 7.0 or newer for the Play Store app, per the [download page](https://turbollm.dev/download); iOS is not supported.",
          "Memory depends on the model and quantization you load."
        ]
      },
      features: {
        id: "key-features",
        title: "Features According to the Maker",
        content: [
          "**Each point comes from the website and docs.**"
        ],
        items: [
          "**Engines.** Eight engine types, including community forks, with an engine provisioned for your GPU (CUDA, ROCm, Metal, SYCL, Vulkan or CPU).",
          "**Auto-tune.** Benchmarks on load, a VRAM-fit verdict before loading and measured tokens per second per model, per the site.",
          "**APIs.** OpenAI- and Anthropic-compatible endpoints on one port, API keys for LAN sharing and a command that points Claude Code at the local model.",
          "**Agents and routines.** A coding agent that works in a repository folder, editable agents, a skills library, an MCP servers list and scheduled routines that wait for your confirmation.",
          "**Browser UI on your network.** Phones and laptops on the same network can use the model on your GPU machine, per the site."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Beyond chat, the API and the launch commands are the main uses.**"
        ],
        items: [
          "Coding with Claude Code: `turbollm launch claude`.",
          "Other coding tools: the README names `opencode`, `kilo`, `openclaw` and `hermes` for the same `launch` command.",
          "Your own code: call the OpenAI- or Anthropic-compatible endpoint.",
          "Other devices: `turbollm --addr 0.0.0.0:6996` serves the interface to phones and laptops on your network. Only do this on a network you trust, and use API keys."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Most first-run problems have a documented fix in the [troubleshooting page](https://turbollm.dev/docs/troubleshooting).**"
        ],
        items: [
          "Running an old Node.js: versions below 22 are refused at startup.",
          "Loading a model too large for free GPU memory: pick a smaller quant, lower GPU offload or close other GPU apps.",
          "Installing with `--omit=optional`: the native core package for your system is then missing.",
          "Port already taken: start on another one, for example `turbollm --port 9000`.",
          "On Linux, forgetting `chmod +x` on the AppImage; some distributions also need libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Permissions",
        content: [
          "**According to the maker, there is no account and no backend, and prompts, chats, files and keys never leave your machine.** The [privacy page](https://turbollm.dev/docs/privacy) lists the network use: engine and model downloads you start, tool calls you approve, and telemetry, which is on by default at the level usage plus benchmarks plus crash reports.",
          "The same page says the Android app launches its daemon with telemetry disabled. It also says earlier beta and iOS sign-up details, and Contributor Programme applications, are stored separately and deleted on request."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[LM Studio](/power-local-llm/lm-studio-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Desktop app with a model catalog and a local server"
          },
          {
            App: "[Jan](/power-local-llm/jan-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0 (variant)",
            "Key difference": "Open-source desktop chat app with local and cloud models"
          },
          {
            App: "[Ollama](/power-local-llm/ollama-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line model runner with a local API"
          }
        ],
        note: "Check current license and platforms on each project’s own page; none of these was tested side by side."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is TurboLLM free?",
            a: "Yes, according to the site: free, with no account; the license restricts only shipping a competing product."
          },
          {
            q: "Is TurboLLM open source?",
            a: "It is source-available under FSL-1.1-ALv2, not an open-source license; per the license page, each release converts to Apache-2.0 two years after it ships."
          },
          {
            q: "Can I turn off telemetry?",
            a: "Yes: the privacy page says you can switch it off in Settings under Privacy and telemetry or start with the --no-telemetry flag."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "TurboLLM suits people who want a free local runtime with chat, a coding agent and an OpenAI- and Anthropic-compatible API in one app, and a quick way to point Claude Code at a local model.",
          "The reservations: telemetry is on by default, the speed claims are the maker’s own, the maker says none of the builds are signed, the license is source-available and the project is young and run by one person."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[TurboLLM website](https://turbollm.dev/) — features and downloads, read 25 December 2026.",
          "[Download page](https://turbollm.dev/download) — platforms, installers and signing notes, read 25 December 2026.",
          "[Privacy and offline docs](https://turbollm.dev/docs/privacy) — network use, telemetry and Android, read 25 December 2026.",
          "[License docs](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 summary, read 25 December 2026.",
          "[GitHub repository](https://github.com/mohitsoni48/TurboLLM) — code and README, read 25 December 2026.",
          "[Releases](https://github.com/mohitsoni48/TurboLLM/releases) — version 1.16.8, read 1 January 2027.",
          "[Getting started docs](https://turbollm.dev/docs/getting-started) — install and first run, read 25 December 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1 January 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app with a model catalog.",
          "[Jan Review](/power-local-llm/jan-review) — an open-source desktop chat app.",
          "[Ollama Review](/power-local-llm/ollama-review) — a command-line model runner.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "TurboLLM Review: Claude Code on a Local Model, One Command",
      description: "TurboLLM is a free local LLM app that picks engine settings for your GPU, and one command runs Claude Code on your local model. Setup and hardware.",
      url: "https://www.promptquorum.com/power-local-llm/turbollm-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "Thing",
          name: "TurboLLM"
        },
        {
          "@type": "Thing",
          name: "Local LLM runtime and chat app"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/turbollm-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "TurboLLM Review",
          item: "https://www.promptquorum.com/power-local-llm/turbollm-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "TurboLLM Review: Claude Code mit lokalem Modell per Befehl",
    seoTitle: "TurboLLM Review: Claude Code mit lokalem Modell",
    intro: "[TurboLLM](https://turbollm.dev/) ist eine kostenlose lokale LLM-App eines Einzelentwicklers, die Modelle unter Windows, macOS, Linux und Android ausführt, mit Chat, Coding-Agent und einer OpenAI- und Anthropic-kompatiblen API. Diese Rezension behandelt Einrichtung, Hardware, Datenverarbeitung und Alternativen.",
    metaDescription: "TurboLLM ist eine kostenlose lokale LLM-App mit passenden Engine-Einstellungen für Ihre GPU; ein Befehl startet Claude Code auf dem lokalen Modell.",
    twitterDescription: "TurboLLM: kostenlose lokale LLM-App mit Chat, Coding-Agent und Claude-Code-Start per Befehl auf einem lokalen Modell.",
    audience: "Alle, die eine kostenlose lokale LLM-Runtime mit Chat und Coding-Agent wollen und vor der Installation Lizenz, Signierung und Telemetrie kennen möchten.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm im check",
    targetKeywords: [
      "turbollm",
      "turbollm app",
      "turbollm lokale llm",
      "turbollm telemetrie",
      "turbollm vs lm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**Die Besonderheit von TurboLLM ist `turbollm launch claude`: Laut [README](https://github.com/mohitsoni48/TurboLLM#readme) startet ein Befehl die Claude-Code-CLI mit Ihrem lokalen Modell, ausgeführt über llama.cpp oder eine andere Engine auf Ihrer eigenen GPU oder CPU.** Die App ist kostenlos und der Quellcode einsehbar; laut [Datenschutzseite](https://turbollm.dev/docs/privacy) bleiben Prompts und Chats auf Ihrem Rechner, die anonyme Telemetrie ist aber standardmäßig an und lässt sich abschalten.",
    quickAnswerTop: {
      de: {
        question: "Sendet TurboLLM meine Chats irgendwohin?",
        answer: "Laut [Datenschutzseite](https://turbollm.dev/docs/privacy) nein: Prompts, Chats, Dateien und Schlüssel bleiben auf Ihrem Rechner, es gibt weder Account noch Backend. Anonyme Nutzungs-, Benchmark- und Absturz-Telemetrie ist auf dem Desktop standardmäßig an, lässt sich in den Einstellungen oder per Option abschalten, und die Android-App soll keine enthalten. Ein praktischer Grund, sie auszuprobieren: Laut README startet `turbollm launch claude` Claude Code mit Ihrem lokalen Modell.",
        bullets: [
          "Kostenlos; Quellcode einsehbar unter der Functional Source License, die nur den Vertrieb eines Konkurrenzprodukts untersagt.",
          "Windows, macOS (Apple Silicon), Linux und Android; iOS wird nicht unterstützt.",
          "Neueste Version: 1.16.8, veröffentlicht am 26. Dezember 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "Was ist TurboLLM?",
        anchor: "what-is-turbollm"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "TurboLLM einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Funktionen laut Hersteller",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Berechtigungen",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM ist eine kostenlose lokale LLM-App mit einsehbarem Quellcode eines Einzelentwicklers, die laut Website Modelle offline über llama.cpp und andere Engines ausführt, abgestimmt auf Ihre GPU."
          },
          {
            type: "plain-terms",
            text: "Sie starten npx turbollm oder einen Installer, und ein lokaler Server mit Browser-Oberfläche öffnet sich. Sie wählen ein Modell, und die App wählt Engine-Einstellungen für Ihre Hardware."
          }
        ],
        items: [
          "Claude Code: `turbollm launch claude` startet es laut README mit einem lokalen Modell.",
          "Neueste Version: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), erschienen am 26. Dezember 2026.",
          "Lizenz: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), Quellcode einsehbar; laut Website wird jede Version zwei Jahre nach Erscheinen zu Apache-2.0.",
          "Daten: Laut Hersteller bleiben Chats auf Ihrem Rechner, und die anonyme Telemetrie lässt sich in den Einstellungen abschalten."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat TurboLLM nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository, Release-Seiten und Doku; Tempoangaben stammen vom Hersteller und sind ungeprüft."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von TurboLLM",
        content: "**Prüfen Sie vor der Installation die Signierungs-Warnungen, die Lizenz und die Telemetrie-Einstellung.**",
        items: [
          "Laut [Download-Seite](https://turbollm.dev/download) ist keiner der Builds signiert: Windows zeigt eine SmartScreen-Warnung, und macOS meldet die App als beschädigt, bis Sie einen angegebenen Terminal-Befehl ausführen.",
          "Laut Datenschutzseite ist die Telemetrie standardmäßig an (Nutzung, Benchmarks und Absturzberichte, nie Prompts, Dateien oder Schlüssel). Sie lässt sich in den Einstellungen unter Datenschutz und Telemetrie oder mit der Option `--no-telemetry` abschalten, laut [Datenschutzseite](https://turbollm.dev/docs/privacy).",
          "Die Lizenz ist [FSL-1.1-ALv2](https://turbollm.dev/docs/license), keine Open-Source-Lizenz: Laut Website darf man sie nicht nutzen, um ein Konkurrenzprodukt zu vertreiben.",
          "Das Projekt ist jung und wird von einer Person betreut: Laut Lizenzseite erschien die erste öffentliche Version im Juni 2026. Android ist Early Access, iOS wird nicht unterstützt."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "Was ist TurboLLM?",
        content: [
          "**TurboLLM ist eine lokale Runtime mit Arbeitsbereich: Sie erkennt Ihre GPU, lädt eine passende Engine, lädt ein gewähltes Modell und bietet Chat, Coding-Agent, Routinen und eine API.** Laut Website kann sie llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang oder einen Community-Fork ausführen.",
          "Die Website nennt [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) als Autor und als alleinigen Maintainer. Laut Website ist es ein Kernpunkt, Claude Code über die Anthropic-kompatible API auf ein lokales Modell zeigen zu lassen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Führen Sie npx turbollm aus, wenn Sie Node.js 22 oder neuer haben, oder laden Sie einen Installer; unter Android nutzen Sie den Play Store.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Terminal",
            "So erhalten Sie es": "`npx turbollm` (Node.js 22+); siehe [Einstiegs-Doku](https://turbollm.dev/docs/getting-started) und [npm-Paket](https://www.npmjs.com/package/turbollm)"
          },
          {
            Option: "Windows x64",
            "So erhalten Sie es": ".exe-Installer von der [Download-Seite](https://turbollm.dev/download); laut Website unsigniert"
          },
          {
            Option: "macOS, Apple Silicon",
            "So erhalten Sie es": ".dmg von der [Download-Seite](https://turbollm.dev/download); laut Website unsigniert"
          },
          {
            Option: "Linux x86_64",
            "So erhalten Sie es": "AppImage von der [Download-Seite](https://turbollm.dev/download)"
          },
          {
            Option: "Android 7.0+",
            "So erhalten Sie es": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm); laut Datenschutzseite Early Access"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[Doku zu Datenschutz und Offline-Betrieb](https://turbollm.dev/docs/privacy)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        note: "Die Website nennt Installer-Größen von etwa 200 bis 250 MB, noch vor dem ersten Modell."
      },
      setup: {
        id: "setup",
        title: "TurboLLM einrichten",
        content: [
          "**Mit Node.js 22 oder neuer ist `npx turbollm` der kürzeste Weg.** Die Reihenfolge folgt der [Einstiegsdoku](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "Prüfen Sie Node.js mit `node --version`; nötig ist Version 22 oder neuer. Öffnen Sie nach der Node-Installation ein neues Terminal.",
          "Führen Sie `npx turbollm` aus oder installieren Sie mit `npm install -g turbollm` und starten `turbollm`.",
          "Für einen Start ohne Telemetrie ergänzen Sie die Option: `npx turbollm --no-telemetry`.",
          "Die App erkennt Ihre GPU, lädt eine passende Engine und öffnet den Browser unter `http://127.0.0.1:6996`.",
          "Laden Sie in der App ein Modell von Hugging Face herunter und starten Sie es.",
          "Optional: `turbollm launch claude` startet Claude Code mit diesem Modell."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: [
          "**Eine GPU ist empfohlen, aber nicht nötig: Laut [Doku](https://turbollm.dev/docs/getting-started) richtet TurboLLM ersatzweise einen CPU-Build ein.**"
        ],
        items: [
          "Engines je nach Hardware: CUDA für NVIDIA, ROCm für AMD, Metal für Apple, SYCL für Intel, sonst Vulkan.",
          "Per npm: Windows und macOS auf x64 und arm64, Linux auf x64 und arm64 (glibc 2.28 oder neuer oder musl). Der macOS-Installer ist für Apple Silicon.",
          "Für die App aus dem Play Store laut [Download-Seite](https://turbollm.dev/download) Android 7.0 oder neuer; iOS wird nicht unterstützt.",
          "Der Speicherbedarf hängt vom geladenen Modell und der Quantisierung ab."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Hersteller",
        content: [
          "**Jeder Punkt stammt aus Website und Doku.**"
        ],
        items: [
          "**Engines.** Acht Engine-Typen, darunter Community-Forks, mit einer für Ihre GPU bereitgestellten Engine (CUDA, ROCm, Metal, SYCL, Vulkan oder CPU).",
          "**Auto-Tune.** Benchmarks beim Laden, eine VRAM-Passung vor dem Laden und gemessene Token pro Sekunde je Modell, laut Website.",
          "**APIs.** OpenAI- und Anthropic-kompatible Endpunkte auf einem Port, API-Schlüssel für das Teilen im LAN und ein Befehl, der Claude Code auf das lokale Modell richtet.",
          "**Agenten und Routinen.** Ein Coding-Agent, der in einem Repository-Ordner arbeitet, bearbeitbare Agenten, eine Skills-Bibliothek, eine MCP-Server-Liste und geplante Routinen, die auf Ihre Bestätigung warten.",
          "**Browser-Oberfläche im Netzwerk.** Handys und Laptops im selben Netzwerk können laut Website das Modell auf Ihrem GPU-Rechner nutzen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Neben dem Chat sind die API und die Startbefehle die wichtigsten Einsätze.**"
        ],
        items: [
          "Programmieren mit Claude Code: `turbollm launch claude`.",
          "Andere Coding-Tools: Das README nennt für denselben `launch`-Befehl auch `opencode`, `kilo`, `openclaw` und `hermes`.",
          "Eigener Code: Rufen Sie den OpenAI- oder Anthropic-kompatiblen Endpunkt auf.",
          "Andere Geräte: `turbollm --addr 0.0.0.0:6996` stellt die Oberfläche für Handys und Laptops im Netzwerk bereit. Nutzen Sie das nur in vertrauenswürdigen Netzen und mit API-Schlüsseln."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Für die meisten Startprobleme nennt die [Fehlerbehebung](https://turbollm.dev/docs/troubleshooting) eine Lösung.**"
        ],
        items: [
          "Ein altes Node.js verwenden: Versionen unter 22 werden beim Start abgelehnt.",
          "Ein Modell laden, das nicht in den freien GPU-Speicher passt: kleinere Quantisierung wählen, GPU-Offload senken oder andere GPU-Programme schließen.",
          "Mit `--omit=optional` installieren: Dann fehlt das native Kernpaket für Ihr System.",
          "Der Port ist belegt: Starten Sie auf einem anderen, etwa `turbollm --port 9000`.",
          "Unter Linux `chmod +x` beim AppImage vergessen; manche Distributionen brauchen zusätzlich libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Berechtigungen",
        content: [
          "**Laut Hersteller gibt es keinen Account und kein Backend, und Prompts, Chats, Dateien und Schlüssel verlassen Ihren Rechner nie.** Die [Datenschutzseite](https://turbollm.dev/docs/privacy) listet die Netzwerknutzung: von Ihnen gestartete Engine- und Modell-Downloads, von Ihnen bestätigte Tool-Aufrufe und Telemetrie, die standardmäßig auf der Stufe Nutzung plus Benchmarks plus Absturzberichte an ist.",
          "Dieselbe Seite sagt, die Android-App starte ihren Daemon mit abgeschalteter Telemetrie. Sie nennt außerdem, dass Daten früherer Beta- und iOS-Anmeldungen sowie Bewerbungen für das Contributor-Programm getrennt gespeichert und auf Anfrage gelöscht werden."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Herstellers."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[LM Studio](/de/power-local-llm/lm-studio-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            Hauptunterschied: "Desktop-App mit Modellkatalog und lokalem Server"
          },
          {
            App: "[Jan](/de/power-local-llm/jan-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0 (Variante)",
            Hauptunterschied: "Open-Source-Chat-App für den Desktop mit lokalen und Cloud-Modellen"
          },
          {
            App: "[Ollama](/de/power-local-llm/ollama-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Kommandozeilen-Modell-Runner mit lokaler API"
          }
        ],
        note: "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keine davon wurde im direkten Vergleich getestet."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist TurboLLM kostenlos?",
            a: "Ja, laut Website: kostenlos und ohne Account; die Lizenz untersagt nur den Vertrieb eines Konkurrenzprodukts."
          },
          {
            q: "Ist TurboLLM Open Source?",
            a: "Der Quellcode ist unter FSL-1.1-ALv2 einsehbar, es ist keine Open-Source-Lizenz; laut Lizenzseite wird jede Version zwei Jahre nach Erscheinen zu Apache-2.0."
          },
          {
            q: "Kann ich die Telemetrie abschalten?",
            a: "Ja: Laut Datenschutzseite lässt sie sich in den Einstellungen unter Datenschutz und Telemetrie oder mit der Option --no-telemetry abschalten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "TurboLLM passt zu Nutzern, die eine kostenlose lokale Runtime mit Chat, Coding-Agent und OpenAI- und Anthropic-kompatibler API in einer App wollen und Claude Code schnell auf ein lokales Modell richten möchten.",
          "Die Vorbehalte: Die Telemetrie ist standardmäßig an, die Tempoangaben stammen vom Hersteller, laut Hersteller ist keiner der Builds signiert, der Quellcode ist nur einsehbar lizenziert, und das Projekt ist jung und wird von einer Person betreut."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[TurboLLM-Website](https://turbollm.dev/) — Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[Download-Seite](https://turbollm.dev/download) — Plattformen, Installer und Hinweise zur Signierung, gelesen am 25. Dezember 2026.",
          "[Doku zu Datenschutz und Offline-Betrieb](https://turbollm.dev/docs/privacy) — Netzwerknutzung, Telemetrie und Android, gelesen am 25. Dezember 2026.",
          "[Lizenz-Doku](https://turbollm.dev/docs/license) — Zusammenfassung zu FSL-1.1-ALv2, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/mohitsoni48/TurboLLM) — Code und README, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/mohitsoni48/TurboLLM/releases) — Version 1.16.8, gelesen am 1. Januar 2027.",
          "[Einstiegs-Doku](https://turbollm.dev/docs/getting-started) — Installation und erster Start, gelesen am 25. Dezember 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1. Januar 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[LM Studio Review](/de/power-local-llm/lm-studio-review) — eine Desktop-App mit Modellkatalog.",
          "[Jan Review](/de/power-local-llm/jan-review) — eine Open-Source-Chat-App für den Desktop.",
          "[Ollama Review](/de/power-local-llm/ollama-review) — ein Kommandozeilen-Modell-Runner.",
          "[Software-Verzeichnis für lokale LLMs](/de/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "Avis TurboLLM : Claude Code sur un modèle local en une commande",
    seoTitle: "Avis TurboLLM : Claude Code sur un modèle local",
    intro: "[TurboLLM](https://turbollm.dev/) est une appli LLM locale gratuite, développée par une seule personne, qui exécute des modèles sous Windows, macOS, Linux et Android, avec un chat, un agent de code et une API compatible OpenAI et Anthropic. Cet avis couvre l’installation, le matériel, les données et les alternatives.",
    metaDescription: "TurboLLM est une appli LLM locale gratuite qui règle le moteur selon votre GPU ; une commande lance Claude Code sur votre modèle local. Installation.",
    twitterDescription: "Avis TurboLLM : appli LLM locale gratuite avec chat, agent de code et lancement de Claude Code sur un modèle local en une commande.",
    audience: "Les personnes qui veulent un moteur LLM local gratuit avec chat et agent de code et veulent connaître licence, signature et télémétrie avant d’installer.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm avis",
    targetKeywords: [
      "turbollm",
      "turbollm avis",
      "turbollm llm local",
      "turbollm télémétrie",
      "turbollm vs lm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**L’atout de TurboLLM est `turbollm launch claude` : selon son [README](https://github.com/mohitsoni48/TurboLLM#readme), une commande lance Claude Code sur votre modèle local, servi par llama.cpp ou un autre moteur sur votre propre GPU ou CPU.** L’appli est gratuite et son code consultable ; sa [page de confidentialité](https://turbollm.dev/docs/privacy) indique que prompts et conversations restent sur votre machine, mais qu’une télémétrie anonyme, désactivable, est activée par défaut.",
    quickAnswerTop: {
      fr: {
        question: "TurboLLM envoie-t-il mes conversations quelque part ?",
        answer: "Selon sa [page de confidentialité](https://turbollm.dev/docs/privacy), non : prompts, conversations, fichiers et clés restent sur votre machine, sans compte ni backend. La télémétrie anonyme d’usage, de benchmark et de plantage est active par défaut sur ordinateur, désactivable dans les réglages ou par option, et l’appli Android est annoncée sans télémétrie. Une raison concrète de l’essayer : selon le README, `turbollm launch claude` lance Claude Code sur votre modèle local.",
        bullets: [
          "Gratuit ; code source consultable sous la Functional Source License, qui n’interdit que de distribuer un produit concurrent.",
          "Windows, macOS (Apple Silicon), Linux et Android ; iOS n’est pas pris en charge.",
          "Dernière version : 1.16.8, publiée le 26 décembre 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que TurboLLM ?",
        anchor: "what-is-turbollm"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer TurboLLM",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Fonctions selon l’éditeur",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et autorisations",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM est une appli LLM locale gratuite, à code source consultable, d’un mainteneur unique qui, selon son site, exécute des modèles hors ligne via llama.cpp et d’autres moteurs réglés pour votre GPU."
          },
          {
            type: "plain-terms",
            text: "Vous lancez npx turbollm ou un installateur, et un serveur local avec interface navigateur s’ouvre. Vous choisissez un modèle, et l’appli choisit les réglages du moteur pour votre matériel."
          }
        ],
        items: [
          "Claude Code : `turbollm launch claude` le lance sur un modèle local, selon le README.",
          "Dernière version : [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), publiée le 26 décembre 2026.",
          "Licence : [FSL-1.1-ALv2](https://turbollm.dev/docs/license), code consultable ; selon le site, chaque version passe sous Apache-2.0 deux ans après sa sortie.",
          "Données : selon l’auteur, les conversations restent sur votre machine, et la télémétrie anonyme se coupe dans les réglages."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé TurboLLM en conditions réelles. Cet avis s’appuie sur le site, le dépôt, les pages de versions et la documentation ; les affirmations de vitesse viennent de l’auteur et ne sont pas vérifiées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer TurboLLM",
        content: "**Vérifiez les avertissements de signature, la licence et le réglage de télémétrie avant d’installer.**",
        items: [
          "La [page de téléchargement](https://turbollm.dev/download) indique qu’aucun build n’est signé : Windows affiche un avertissement SmartScreen, et macOS signale l’appli comme endommagée jusqu’à ce que vous exécutiez une commande Terminal indiquée.",
          "Selon la page de confidentialité, la télémétrie est active par défaut (usage, benchmarks et rapports de plantage, jamais prompts, fichiers ni clés). On peut la désactiver dans les réglages, sous Confidentialité et télémétrie, ou lancer avec l’option `--no-telemetry`, selon la [page de confidentialité](https://turbollm.dev/docs/privacy).",
          "La licence est [FSL-1.1-ALv2](https://turbollm.dev/docs/license), et non une licence open source : selon le site, on ne peut pas l’utiliser pour distribuer un produit concurrent.",
          "Le projet est jeune et tenu par une seule personne : selon la page de licence, la première version publique date de juin 2026. Android est en accès anticipé, et iOS n’est pas pris en charge."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "Qu’est-ce que TurboLLM ?",
        content: [
          "**TurboLLM est un moteur local avec espace de travail : il détecte votre GPU, télécharge un moteur adapté, charge le modèle choisi et propose chat, agent de code, routines et une API.** Selon le site, il peut exécuter llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang ou un fork communautaire.",
          "Le site cite [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) comme auteur et mainteneur unique. Selon le site, pointer Claude Code vers un modèle local via l’API compatible Anthropic est une fonction phare."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**Lancez npx turbollm si vous avez Node.js 22 ou ultérieur, ou téléchargez un installateur ; sur Android, passez par le Play Store.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Terminal",
            "Comment l’obtenir": "`npx turbollm` (Node.js 22+) ; voir la [documentation de démarrage](https://turbollm.dev/docs/getting-started) et le [paquet npm](https://www.npmjs.com/package/turbollm)"
          },
          {
            Option: "Windows x64",
            "Comment l’obtenir": "Installateur .exe depuis la [page de téléchargement](https://turbollm.dev/download) ; non signé, selon le site"
          },
          {
            Option: "macOS, Apple Silicon",
            "Comment l’obtenir": ".dmg depuis la [page de téléchargement](https://turbollm.dev/download) ; non signé, selon le site"
          },
          {
            Option: "Linux x86_64",
            "Comment l’obtenir": "AppImage depuis la [page de téléchargement](https://turbollm.dev/download)"
          },
          {
            Option: "Android 7.0+",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=com.turbollm) ; accès anticipé, selon la page de confidentialité"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[turbollm.dev](https://turbollm.dev/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Documentation confidentialité et hors ligne](https://turbollm.dev/docs/privacy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[mohitsoni48/TurboLLM](https://github.com/mohitsoni48/TurboLLM), FSL-1.1-ALv2"
          }
        ],
        note: "Le site indique des installateurs d’environ 200 à 250 Mo, avant tout modèle."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer TurboLLM",
        content: [
          "**Avec Node.js 22 ou plus récent, `npx turbollm` est le chemin le plus court.** L’ordre suit la [documentation de démarrage](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "Vérifiez Node.js avec `node --version` ; il faut la version 22 ou plus. Ouvrez un nouveau terminal après son installation.",
          "Lancez `npx turbollm`, ou installez avec `npm install -g turbollm` puis lancez `turbollm`.",
          "Pour démarrer sans télémétrie, ajoutez l’option : `npx turbollm --no-telemetry`.",
          "L’appli détecte votre GPU, télécharge un moteur adapté et ouvre le navigateur sur `http://127.0.0.1:6996`.",
          "Téléchargez un modèle depuis Hugging Face dans l’appli et chargez-le.",
          "En option : `turbollm launch claude` démarre Claude Code sur ce modèle."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: [
          "**Un GPU est recommandé mais pas obligatoire : selon la [documentation](https://turbollm.dev/docs/getting-started), TurboLLM installe sinon une version CPU.**"
        ],
        items: [
          "Moteurs selon le matériel : CUDA pour NVIDIA, ROCm pour AMD, Metal pour Apple, SYCL pour Intel, Vulkan sinon.",
          "Via npm : Windows et macOS en x64 et arm64, Linux en x64 et arm64 (glibc 2.28 ou plus, ou musl). L’installateur macOS vise Apple Silicon.",
          "L’appli Play Store demande Android 7.0 ou plus, selon la [page de téléchargement](https://turbollm.dev/download) ; iOS n’est pas pris en charge.",
          "La mémoire nécessaire dépend du modèle et de la quantification chargés."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions selon l’éditeur",
        content: [
          "**Chaque point vient du site et de la documentation.**"
        ],
        items: [
          "**Moteurs.** Huit types de moteurs, dont des forks communautaires, avec un moteur préparé pour votre GPU (CUDA, ROCm, Metal, SYCL, Vulkan ou CPU).",
          "**Réglage automatique.** Benchmarks au chargement, un verdict d’ajustement à la VRAM avant le chargement et des jetons par seconde mesurés par modèle, selon le site.",
          "**API.** Points d’accès compatibles OpenAI et Anthropic sur un même port, clés d’API pour le partage en réseau local et une commande qui pointe Claude Code vers le modèle local.",
          "**Agents et routines.** Un agent de code qui travaille dans un dossier de dépôt, des agents modifiables, une bibliothèque de skills, une liste de serveurs MCP et des routines planifiées qui attendent votre confirmation.",
          "**Interface navigateur sur votre réseau.** Téléphones et portables du même réseau peuvent utiliser le modèle de votre machine GPU, selon le site."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Au-delà du chat, l’API et les commandes de lancement sont les usages principaux.**"
        ],
        items: [
          "Coder avec Claude Code : `turbollm launch claude`.",
          "Autres outils de code : le README cite aussi `opencode`, `kilo`, `openclaw` et `hermes` pour la même commande `launch`.",
          "Votre code : appelez le point d’accès compatible OpenAI ou Anthropic.",
          "Autres appareils : `turbollm --addr 0.0.0.0:6996` sert l’interface aux téléphones et portables du réseau. Réservez cela à un réseau de confiance, avec des clés d’API."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**La plupart des problèmes de démarrage ont une solution sur la [page de dépannage](https://turbollm.dev/docs/troubleshooting).**"
        ],
        items: [
          "Utiliser un Node.js ancien : en dessous de la version 22, le démarrage est refusé.",
          "Charger un modèle trop grand pour la mémoire GPU libre : prenez une quantification plus petite, réduisez l’offload GPU ou fermez d’autres applis GPU.",
          "Installer avec `--omit=optional` : le paquet natif de votre système manque alors.",
          "Port déjà pris : démarrez sur un autre, par exemple `turbollm --port 9000`.",
          "Sous Linux, oublier `chmod +x` sur l’AppImage ; certaines distributions exigent aussi libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et autorisations",
        content: [
          "**Selon l’éditeur, il n’y a ni compte ni backend, et prompts, conversations, fichiers et clés ne quittent jamais votre machine.** La [page de confidentialité](https://turbollm.dev/docs/privacy) liste les usages réseau : téléchargements de moteurs et de modèles que vous lancez, appels d’outils que vous approuvez et télémétrie, active par défaut au niveau usage plus benchmarks plus rapports de plantage.",
          "La même page indique que l’appli Android lance son démon avec la télémétrie désactivée. Elle précise aussi que les données des anciennes inscriptions bêta et iOS et les candidatures au programme de contributeurs sont stockées à part et supprimées sur demande."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s’agit des déclarations de l’auteur."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Appli de bureau avec catalogue de modèles et serveur local"
          },
          {
            Appli: "[Jan](/fr/power-local-llm/jan-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0 (variante)",
            "Différence principale": "Appli de chat open source avec modèles locaux et cloud"
          },
          {
            Appli: "[Ollama](/fr/power-local-llm/ollama-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lanceur de modèles en ligne de commande avec API locale"
          }
        ],
        note: "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucune de ces applis n’a été comparée côte à côte."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "TurboLLM est-il gratuit ?",
            a: "Oui, selon le site : gratuit, sans compte ; la licence n’interdit que de distribuer un produit concurrent."
          },
          {
            q: "TurboLLM est-il open source ?",
            a: "Il est à code source consultable sous FSL-1.1-ALv2, et non sous une licence open source ; selon la page de licence, chaque version passe sous Apache-2.0 deux ans après sa sortie."
          },
          {
            q: "Puis-je désactiver la télémétrie ?",
            a: "Oui : selon la page de confidentialité, on peut la désactiver dans les réglages, sous Confidentialité et télémétrie, ou lancer avec l’option --no-telemetry."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "TurboLLM convient à qui veut un moteur local gratuit réunissant chat, agent de code et API compatible OpenAI et Anthropic, et un moyen rapide de brancher Claude Code sur un modèle local.",
          "Les réserves : la télémétrie est activée par défaut, les chiffres de vitesse viennent de l’auteur, celui-ci indique qu’aucune version n’est signée, la licence rend seulement le code consultable et le projet, jeune, est tenu par une personne."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de TurboLLM](https://turbollm.dev/) — fonctions et téléchargements, lu le 25 décembre 2026.",
          "[Page de téléchargement](https://turbollm.dev/download) — plateformes, installateurs et notes de signature, lu le 25 décembre 2026.",
          "[Documentation confidentialité et hors ligne](https://turbollm.dev/docs/privacy) — usage du réseau, télémétrie et Android, lu le 25 décembre 2026.",
          "[Documentation de la licence](https://turbollm.dev/docs/license) — résumé de FSL-1.1-ALv2, lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/mohitsoni48/TurboLLM) — code et README, lu le 25 décembre 2026.",
          "[Versions](https://github.com/mohitsoni48/TurboLLM/releases) — version 1.16.8, lu le 1er janvier 2027.",
          "[Documentation de démarrage](https://turbollm.dev/docs/getting-started) — installation et premier lancement, lu le 25 décembre 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1er janvier 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[LM Studio Review](/fr/power-local-llm/lm-studio-review) — une appli de bureau avec catalogue de modèles.",
          "[Jan Review](/fr/power-local-llm/jan-review) — une appli de chat open source.",
          "[Ollama Review](/fr/power-local-llm/ollama-review) — un lanceur de modèles en ligne de commande.",
          "[Répertoire de logiciels LLM locaux](/fr/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "Reseña de TurboLLM: Claude Code con un modelo local en un comando",
    seoTitle: "TurboLLM, reseña: Claude Code con modelo local",
    intro: "[TurboLLM](https://turbollm.dev/) es una app gratuita de LLM local, mantenida por una sola persona, que ejecuta modelos en Windows, macOS, Linux y Android, con chat, agente de código y una API compatible con OpenAI y Anthropic. Esta reseña cubre instalación, hardware, datos y alternativas.",
    metaDescription: "TurboLLM es una app gratuita de LLM local que ajusta el motor a tu GPU; un comando ejecuta Claude Code con tu modelo local. Instalación y hardware.",
    twitterDescription: "Reseña de TurboLLM: app gratuita de LLM local con chat, agente de código y arranque de Claude Code con un modelo local en un comando.",
    audience: "Personas que quieren un motor de LLM local gratuito con chat y agente de código y quieren conocer licencia, firma y telemetría antes de instalar.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm opiniones",
    targetKeywords: [
      "turbollm",
      "turbollm opiniones",
      "turbollm llm local",
      "turbollm telemetría",
      "turbollm vs lm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**Lo que distingue a TurboLLM es `turbollm launch claude`: según su [README](https://github.com/mohitsoni48/TurboLLM#readme), un comando ejecuta Claude Code con tu modelo local, servido por llama.cpp u otro motor en tu propia GPU o CPU.** La app es gratuita y de código visible; su [página de privacidad](https://turbollm.dev/docs/privacy) dice que los prompts y chats se quedan en tu equipo, aunque la telemetría anónima está activada por defecto y se puede desactivar.",
    quickAnswerTop: {
      es: {
        question: "¿TurboLLM envía mis chats a algún sitio?",
        answer: "Según su [página de privacidad](https://turbollm.dev/docs/privacy), no: los prompts, chats, archivos y claves se quedan en tu equipo, sin cuenta ni backend. La telemetría anónima de uso, benchmarks y fallos viene activada en escritorio, se puede desactivar en los ajustes o con una opción, y la app de Android afirma no incluir ninguna. Un motivo práctico para probarla: según el README, `turbollm launch claude` ejecuta Claude Code con tu modelo local.",
        bullets: [
          "Gratis; código visible bajo la Functional Source License, que solo prohíbe distribuir un producto competidor.",
          "Windows, macOS (Apple Silicon), Linux y Android; iOS no es compatible.",
          "Última versión: 1.16.8, publicada el 26 de diciembre de 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es TurboLLM?",
        anchor: "what-is-turbollm"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar TurboLLM",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Funciones según el desarrollador",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y permisos",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM es una app de LLM local gratuita y de código visible de un único mantenedor que, según su sitio, ejecuta modelos sin conexión con llama.cpp y otros motores ajustados a tu GPU."
          },
          {
            type: "plain-terms",
            text: "Ejecutas npx turbollm o un instalador y se abre un servidor local con interfaz en el navegador. Eliges un modelo y la app elige los ajustes del motor para tu hardware."
          }
        ],
        items: [
          "Claude Code: `turbollm launch claude` lo ejecuta con un modelo local, según el README.",
          "Última versión: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), publicada el 26 de diciembre de 2026.",
          "Licencia: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), código visible; según el sitio, cada versión pasa a Apache-2.0 dos años después de publicarse.",
          "Datos: según el autor, los chats se quedan en tu equipo, y la telemetría anónima se apaga en los ajustes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado TurboLLM en la práctica. Esta reseña se basa en el sitio, el repositorio, las páginas de versiones y la documentación; las cifras de velocidad son del autor y no están verificadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar TurboLLM",
        content: "**Revisa las advertencias de firma, la licencia y el ajuste de telemetría antes de instalar.**",
        items: [
          "La [página de descarga](https://turbollm.dev/download) dice que ninguno de los builds está firmado: Windows muestra una advertencia de SmartScreen, y macOS indica que la app está dañada hasta que ejecutes un comando de Terminal que ella misma da.",
          "Según la página de privacidad, la telemetría viene activada (uso, benchmarks e informes de fallos, nunca prompts, archivos ni claves). Se puede desactivar en los ajustes, en Privacidad y telemetría, o iniciar con la opción `--no-telemetry`, según la [página de privacidad](https://turbollm.dev/docs/privacy).",
          "La licencia es [FSL-1.1-ALv2](https://turbollm.dev/docs/license), no una licencia de código abierto: según el sitio, no puedes usarla para distribuir un producto competidor.",
          "El proyecto es joven y lo lleva una sola persona: según la página de licencia, la primera versión pública salió en junio de 2026. Android está en acceso anticipado e iOS no es compatible."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "¿Qué es TurboLLM?",
        content: [
          "**TurboLLM es un motor local con espacio de trabajo: detecta tu GPU, descarga un motor adecuado, carga el modelo que elijas y ofrece chat, un agente de código, rutinas y una API.** Según el sitio, puede ejecutar llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang o un fork de la comunidad.",
          "El sitio cita a [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) como autor y único mantenedor. Según el sitio, apuntar Claude Code a un modelo local mediante la API compatible con Anthropic es una función destacada."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Ejecuta npx turbollm si tienes Node.js 22 o posterior, o descarga un instalador; en Android, usa Play Store.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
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
        note: "El sitio indica instaladores de unos 200 a 250 MB, sin contar ningún modelo."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar TurboLLM",
        content: [
          "**Con Node.js 22 o posterior, `npx turbollm` es el camino más corto.** El orden sigue la [documentación de inicio](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "Comprueba Node.js con `node --version`; se necesita la 22 o posterior. Abre una terminal nueva tras instalarlo.",
          "Ejecuta `npx turbollm`, o instala con `npm install -g turbollm` y ejecuta `turbollm`.",
          "Para arrancar sin telemetría, añade la opción: `npx turbollm --no-telemetry`.",
          "La app detecta tu GPU, descarga un motor adecuado y abre el navegador en `http://127.0.0.1:6996`.",
          "Descarga un modelo de Hugging Face desde la app y cárgalo.",
          "Opcional: `turbollm launch claude` inicia Claude Code con ese modelo."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: [
          "**Se recomienda una GPU, pero no es obligatoria: según la [documentación](https://turbollm.dev/docs/getting-started), TurboLLM instala una build de CPU como alternativa.**"
        ],
        items: [
          "Motores según el hardware: CUDA para NVIDIA, ROCm para AMD, Metal para Apple, SYCL para Intel y Vulkan en el resto.",
          "Con npm: Windows y macOS en x64 y arm64, y Linux en x64 y arm64 (glibc 2.28 o posterior, o musl). El instalador de macOS es para Apple Silicon.",
          "La app de Play Store requiere Android 7.0 o posterior, según la [página de descarga](https://turbollm.dev/download); iOS no es compatible.",
          "La memoria depende del modelo y la cuantización que cargues."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones según el desarrollador",
        content: [
          "**Cada punto procede del sitio y la documentación.**"
        ],
        items: [
          "**Motores.** Ocho tipos de motor, incluidos forks de la comunidad, con un motor preparado para tu GPU (CUDA, ROCm, Metal, SYCL, Vulkan o CPU).",
          "**Ajuste automático.** Benchmarks al cargar, un veredicto de ajuste a la VRAM antes de cargar y tokens por segundo medidos por modelo, según el sitio.",
          "**API.** Endpoints compatibles con OpenAI y Anthropic en un mismo puerto, claves de API para compartir en la red local y un comando que apunta Claude Code al modelo local.",
          "**Agentes y rutinas.** Un agente de código que trabaja en una carpeta de repositorio, agentes editables, una biblioteca de skills, una lista de servidores MCP y rutinas programadas que esperan tu confirmación.",
          "**Interfaz de navegador en tu red.** Móviles y portátiles de la misma red pueden usar el modelo de tu equipo con GPU, según el sitio."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Además del chat, la API y los comandos de arranque son los usos principales.**"
        ],
        items: [
          "Programar con Claude Code: `turbollm launch claude`.",
          "Otras herramientas de código: el README cita `opencode`, `kilo`, `openclaw` y `hermes` para el mismo comando `launch`.",
          "Tu propio código: llama al endpoint compatible con OpenAI o Anthropic.",
          "Otros dispositivos: `turbollm --addr 0.0.0.0:6996` sirve la interfaz a móviles y portátiles de tu red. Hazlo solo en una red de confianza y con claves de API."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**La mayoría de problemas de arranque tienen solución en la [página de resolución de problemas](https://turbollm.dev/docs/troubleshooting).**"
        ],
        items: [
          "Usar un Node.js antiguo: por debajo de la 22 no arranca.",
          "Cargar un modelo demasiado grande para la memoria libre de la GPU: elige una cuantización menor, reduce el offload o cierra otras apps que usen la GPU.",
          "Instalar con `--omit=optional`: falta entonces el paquete nativo de tu sistema.",
          "Puerto ocupado: arranca en otro, por ejemplo `turbollm --port 9000`.",
          "En Linux, olvidar `chmod +x` en el AppImage; algunas distribuciones también necesitan libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y permisos",
        content: [
          "**Según el desarrollador, no hay cuenta ni backend, y los prompts, chats, archivos y claves nunca salen de tu equipo.** La [página de privacidad](https://turbollm.dev/docs/privacy) enumera el uso de red: descargas de motores y modelos que inicias, llamadas a herramientas que apruebas y telemetría, activada por defecto en el nivel de uso más benchmarks más informes de fallos.",
          "La misma página dice que la app de Android inicia su daemon con la telemetría desactivada. También indica que los datos de antiguos registros de beta e iOS y las solicitudes al programa de colaboradores se guardan aparte y se borran a petición."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[LM Studio](/es/power-local-llm/lm-studio-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / propietario",
            "Diferencia clave": "App de escritorio con catálogo de modelos y servidor local"
          },
          {
            App: "[Jan](/es/power-local-llm/jan-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0 (variante)",
            "Diferencia clave": "App de chat de código abierto con modelos locales y en la nube"
          },
          {
            App: "[Ollama](/es/power-local-llm/ollama-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ejecutor de modelos por línea de comandos con API local"
          }
        ],
        note: "Comprueba la licencia y las plataformas en la página de cada proyecto; ninguna se probó en paralelo."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿TurboLLM es gratis?",
            a: "Sí, según el sitio: gratis y sin cuenta; la licencia solo prohíbe distribuir un producto competidor."
          },
          {
            q: "¿TurboLLM es de código abierto?",
            a: "Es de código visible bajo FSL-1.1-ALv2, no una licencia de código abierto; según la página de licencia, cada versión pasa a Apache-2.0 dos años después de salir."
          },
          {
            q: "¿Puedo desactivar la telemetría?",
            a: "Sí: según la página de privacidad, se desactiva en los ajustes, en Privacidad y telemetría, o iniciando con la opción --no-telemetry."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "TurboLLM encaja con quien quiere un motor local gratuito con chat, agente de código y API compatible con OpenAI y Anthropic en una sola app, y una forma rápida de conectar Claude Code a un modelo local.",
          "Las reservas: la telemetría viene activada, las cifras de velocidad son del autor, este indica que ninguna build está firmada, la licencia solo deja el código visible y el proyecto es joven y lo lleva una persona."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de TurboLLM](https://turbollm.dev/) — funciones y descargas, leído el 25 de diciembre de 2026.",
          "[Página de descarga](https://turbollm.dev/download) — plataformas, instaladores y notas de firma, leído el 25 de diciembre de 2026.",
          "[Documentación de privacidad y modo sin conexión](https://turbollm.dev/docs/privacy) — uso de red, telemetría y Android, leído el 25 de diciembre de 2026.",
          "[Documentación de la licencia](https://turbollm.dev/docs/license) — resumen de FSL-1.1-ALv2, leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/mohitsoni48/TurboLLM) — código y README, leído el 25 de diciembre de 2026.",
          "[Versiones](https://github.com/mohitsoni48/TurboLLM/releases) — versión 1.16.8, leído el 1 de enero de 2027.",
          "[Documentación de inicio](https://turbollm.dev/docs/getting-started) — instalación y primer arranque, leído el 25 de diciembre de 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1 de enero de 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LM Studio Review](/es/power-local-llm/lm-studio-review) — una app de escritorio con catálogo de modelos.",
          "[Jan Review](/es/power-local-llm/jan-review) — una app de chat de código abierto.",
          "[Ollama Review](/es/power-local-llm/ollama-review) — un ejecutor de modelos por línea de comandos.",
          "[Directorio de software de LLM locales](/es/directory)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "Análise do TurboLLM: Claude Code com modelo local em um comando",
    seoTitle: "TurboLLM, análise: Claude Code com modelo local",
    intro: "O [TurboLLM](https://turbollm.dev/) é um app gratuito de LLM local, mantido por uma única pessoa, que roda modelos no Windows, macOS, Linux e Android, com chat, agente de código e uma API compatível com OpenAI e Anthropic. Esta análise cobre instalação, hardware, dados e alternativas.",
    metaDescription: "O TurboLLM é um app gratuito de LLM local que ajusta o motor à sua GPU; um comando roda o Claude Code com seu modelo local. Instalação e hardware.",
    twitterDescription: "Análise do TurboLLM: app gratuito de LLM local com chat, agente de código e Claude Code em um modelo local com um comando.",
    audience: "Pessoas que querem um motor de LLM local gratuito com chat e agente de código e querem conhecer licença, assinatura e telemetria antes de instalar.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm análise",
    targetKeywords: [
      "turbollm",
      "turbollm análise",
      "turbollm llm local",
      "turbollm telemetria",
      "turbollm vs lm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**O diferencial do TurboLLM é `turbollm launch claude`: segundo o [README](https://github.com/mohitsoni48/TurboLLM#readme), um comando roda o Claude Code com seu modelo local, servido pelo llama.cpp ou outro motor na sua própria GPU ou CPU.** O app é gratuito e tem código disponível; a [página de privacidade](https://turbollm.dev/docs/privacy) diz que prompts e chats ficam na sua máquina, mas a telemetria anônima vem ativada e pode ser desligada.",
    quickAnswerTop: {
      pt: {
        question: "O TurboLLM envia meus chats para algum lugar?",
        answer: "Segundo a [página de privacidade](https://turbollm.dev/docs/privacy), não: prompts, chats, arquivos e chaves ficam na sua máquina, sem conta nem backend. A telemetria anônima de uso, benchmarks e falhas vem ativada no desktop, pode ser desligada nas configurações ou por opção, e o app de Android afirma não ter nenhuma. Um bom motivo para testar: segundo o README, `turbollm launch claude` roda o Claude Code com seu modelo local.",
        bullets: [
          "Gratuito; código visível sob a Functional Source License, que só proíbe distribuir um produto concorrente.",
          "Windows, macOS (Apple Silicon), Linux e Android; iOS não é suportado.",
          "Versão mais recente: 1.16.8, publicada em 26 de dezembro de 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "O que é o TurboLLM?",
        anchor: "what-is-turbollm"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o TurboLLM",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Recursos segundo o desenvolvedor",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e permissões",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O TurboLLM é um app de LLM local gratuito e de código visível de um único mantenedor que, segundo o site, executa modelos offline com llama.cpp e outros motores ajustados à sua GPU."
          },
          {
            type: "plain-terms",
            text: "Você executa npx turbollm ou um instalador e abre-se um servidor local com interface no navegador. Você escolhe um modelo, e o app escolhe as configurações do motor para o seu hardware."
          }
        ],
        items: [
          "Claude Code: `turbollm launch claude` o executa com um modelo local, segundo o README.",
          "Versão mais recente: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), publicada em 26 de dezembro de 2026.",
          "Licença: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), código disponível; segundo o site, cada versão passa a Apache-2.0 dois anos após o lançamento.",
          "Dados: segundo o autor, os chats ficam na sua máquina, e a telemetria anônima pode ser desligada nas configurações."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o TurboLLM na prática. Esta análise se baseia no site, no repositório, nas páginas de versões e na documentação; as afirmações de velocidade são do autor e não foram verificadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o TurboLLM",
        content: "**Confira os avisos de assinatura, a licença e a configuração de telemetria antes de instalar.**",
        items: [
          "A [página de download](https://turbollm.dev/download) diz que nenhum dos builds é assinado: o Windows mostra um aviso do SmartScreen, e o macOS informa que o app está danificado até você executar um comando do Terminal indicado.",
          "Segundo a página de privacidade, a telemetria vem ativada (uso, benchmarks e relatórios de falhas, nunca prompts, arquivos ou chaves). Ela pode ser desligada nas configurações, em Privacidade e telemetria, ou iniciando com a opção `--no-telemetry`, segundo a [página de privacidade](https://turbollm.dev/docs/privacy).",
          "A licença é [FSL-1.1-ALv2](https://turbollm.dev/docs/license), não uma licença de código aberto: segundo o site, não se pode usá-la para distribuir um produto concorrente.",
          "O projeto é jovem e mantido por uma pessoa: segundo a página de licença, a primeira versão pública saiu em junho de 2026. O Android está em acesso antecipado e o iOS não é suportado."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "O que é o TurboLLM?",
        content: [
          "**O TurboLLM é um motor local com área de trabalho: detecta sua GPU, baixa um motor adequado, carrega o modelo escolhido e oferece chat, um agente de código, rotinas e uma API.** Segundo o site, ele pode executar llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang ou um fork da comunidade.",
          "O site cita [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) como autor e único mantenedor. Segundo o site, apontar o Claude Code para um modelo local pela API compatível com a Anthropic é um recurso de destaque."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Execute npx turbollm se tiver Node.js 22 ou posterior, ou baixe um instalador; no Android, use a Play Store.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
        note: "O site informa instaladores de cerca de 200 a 250 MB, antes de qualquer modelo."
      },
      setup: {
        id: "setup",
        title: "Como configurar o TurboLLM",
        content: [
          "**Com Node.js 22 ou mais novo, `npx turbollm` é o caminho mais curto.** A ordem segue a [documentação inicial](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "Confira o Node.js com `node --version`; é preciso a versão 22 ou superior. Abra um terminal novo após instalar.",
          "Execute `npx turbollm`, ou instale com `npm install -g turbollm` e execute `turbollm`.",
          "Para iniciar sem telemetria, acrescente a opção: `npx turbollm --no-telemetry`.",
          "O app detecta sua GPU, baixa um motor adequado e abre o navegador em `http://127.0.0.1:6996`.",
          "Baixe um modelo do Hugging Face dentro do app e carregue-o.",
          "Opcional: `turbollm launch claude` inicia o Claude Code com esse modelo."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: [
          "**Uma GPU é recomendada, mas não obrigatória: segundo a [documentação](https://turbollm.dev/docs/getting-started), o TurboLLM instala uma build de CPU como alternativa.**"
        ],
        items: [
          "Motores por hardware: CUDA para NVIDIA, ROCm para AMD, Metal para Apple, SYCL para Intel e Vulkan nos demais.",
          "Via npm: Windows e macOS em x64 e arm64, e Linux em x64 e arm64 (glibc 2.28 ou mais novo, ou musl). O instalador do macOS é para Apple Silicon.",
          "O app da Play Store exige Android 7.0 ou mais novo, segundo a [página de download](https://turbollm.dev/download); iOS não é compatível.",
          "A memória necessária depende do modelo e da quantização carregados."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos segundo o desenvolvedor",
        content: [
          "**Cada ponto vem do site e da documentação.**"
        ],
        items: [
          "**Motores.** Oito tipos de motor, incluindo forks da comunidade, com um motor preparado para a sua GPU (CUDA, ROCm, Metal, SYCL, Vulkan ou CPU).",
          "**Ajuste automático.** Benchmarks ao carregar, um veredito de encaixe na VRAM antes de carregar e tokens por segundo medidos por modelo, segundo o site.",
          "**APIs.** Endpoints compatíveis com OpenAI e Anthropic em uma mesma porta, chaves de API para compartilhar na rede local e um comando que aponta o Claude Code para o modelo local.",
          "**Agentes e rotinas.** Um agente de código que trabalha numa pasta de repositório, agentes editáveis, uma biblioteca de skills, uma lista de servidores MCP e rotinas agendadas que esperam sua confirmação.",
          "**Interface de navegador na sua rede.** Celulares e notebooks na mesma rede podem usar o modelo da sua máquina com GPU, segundo o site."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Além do chat, a API e os comandos de inicialização são os principais usos.**"
        ],
        items: [
          "Programar com o Claude Code: `turbollm launch claude`.",
          "Outras ferramentas de código: o README cita `opencode`, `kilo`, `openclaw` e `hermes` para o mesmo comando `launch`.",
          "Seu próprio código: chame o endpoint compatível com OpenAI ou Anthropic.",
          "Outros aparelhos: `turbollm --addr 0.0.0.0:6996` serve a interface a celulares e notebooks da rede. Faça isso apenas em rede confiável e com chaves de API."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**A maioria dos problemas de início tem solução na [página de solução de problemas](https://turbollm.dev/docs/troubleshooting).**"
        ],
        items: [
          "Usar um Node.js antigo: abaixo da versão 22 ele não inicia.",
          "Carregar um modelo grande demais para a memória livre da GPU: escolha uma quantização menor, reduza o offload ou feche outros apps que usem a GPU.",
          "Instalar com `--omit=optional`: o pacote nativo do seu sistema fica faltando.",
          "Porta ocupada: inicie em outra, por exemplo `turbollm --port 9000`.",
          "No Linux, esquecer o `chmod +x` no AppImage; algumas distribuições também precisam de libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e permissões",
        content: [
          "**Segundo o desenvolvedor, não há conta nem backend, e prompts, chats, arquivos e chaves nunca saem da sua máquina.** A [página de privacidade](https://turbollm.dev/docs/privacy) lista o uso de rede: downloads de motores e modelos que você inicia, chamadas de ferramentas que você aprova e telemetria, ativada por padrão no nível de uso mais benchmarks mais relatórios de falhas.",
          "A mesma página diz que o app de Android inicia seu daemon com a telemetria desativada. Também diz que dados de antigos cadastros de beta e iOS e candidaturas ao programa de colaboradores ficam guardados à parte e são apagados mediante pedido."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / proprietário",
            "Diferença principal": "App de desktop com catálogo de modelos e servidor local"
          },
          {
            App: "[Jan](/pt/power-local-llm/jan-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0 (variante)",
            "Diferença principal": "App de chat de código aberto com modelos locais e na nuvem"
          },
          {
            App: "[Ollama](/pt/power-local-llm/ollama-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Executor de modelos por linha de comando com API local"
          }
        ],
        note: "Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O TurboLLM é gratuito?",
            a: "Sim, segundo o site: gratuito e sem conta; a licença só proíbe distribuir um produto concorrente."
          },
          {
            q: "O TurboLLM é de código aberto?",
            a: "É de código visível sob a FSL-1.1-ALv2, não uma licença de código aberto; segundo a página de licença, cada versão passa a Apache-2.0 dois anos depois de lançada."
          },
          {
            q: "Posso desligar a telemetria?",
            a: "Sim: segundo a página de privacidade, ela pode ser desligada nas configurações, em Privacidade e telemetria, ou iniciando com a opção --no-telemetry."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O TurboLLM serve para quem quer um motor local gratuito com chat, agente de código e API compatível com OpenAI e Anthropic em um só app, e um jeito rápido de ligar o Claude Code a um modelo local.",
          "As ressalvas: a telemetria vem ativada, os números de velocidade são do autor, ele informa que nenhuma build é assinada, a licença apenas deixa o código disponível e o projeto é novo e mantido por uma pessoa."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do TurboLLM](https://turbollm.dev/) — recursos e downloads, lido em 25 de dezembro de 2026.",
          "[Página de download](https://turbollm.dev/download) — plataformas, instaladores e notas de assinatura, lido em 25 de dezembro de 2026.",
          "[Documentação de privacidade e modo offline](https://turbollm.dev/docs/privacy) — uso de rede, telemetria e Android, lido em 25 de dezembro de 2026.",
          "[Documentação da licença](https://turbollm.dev/docs/license) — resumo da FSL-1.1-ALv2, lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/mohitsoni48/TurboLLM) — código e README, lido em 25 de dezembro de 2026.",
          "[Versões](https://github.com/mohitsoni48/TurboLLM/releases) — versão 1.16.8, lido em 1º de janeiro de 2027.",
          "[Documentação de início](https://turbollm.dev/docs/getting-started) — instalação e primeira execução, lido em 25 de dezembro de 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1º de janeiro de 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[LM Studio Review](/pt/power-local-llm/lm-studio-review) — um app de desktop com catálogo de modelos.",
          "[Jan Review](/pt/power-local-llm/jan-review) — um app de chat de código aberto.",
          "[Ollama Review](/pt/power-local-llm/ollama-review) — um executor de modelos por linha de comando.",
          "[Diretório de software de LLMs locais](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "TurboLLMレビュー：1コマンドでClaude Codeをローカルモデルで実行",
    seoTitle: "TurboLLMレビュー：Claude Codeをローカルで",
    intro: "[TurboLLM](https://turbollm.dev/)は、個人開発者による無料のローカルLLMアプリです。Windows、macOS、Linux、Androidでモデルを実行し、チャット画面、コーディングエージェント、OpenAI・Anthropic互換APIを備えます。このレビューでは導入、ハードウェア、データの扱い、代替候補を扱います。",
    metaDescription: "TurboLLMはGPUに合わせてエンジン設定を選ぶ無料のローカルLLMアプリ。1コマンドでClaude Codeをローカルモデルで動かせます。導入手順と必要な環境。",
    twitterDescription: "TurboLLMレビュー：チャット、コーディングエージェント、Claude Codeを1コマンドで起動できる無料のローカルLLMアプリ。",
    audience: "チャットとコーディングエージェント付きの無料ローカルLLM環境を探し、導入前にライセンス、署名、テレメトリを知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm レビュー",
    targetKeywords: [
      "turbollm",
      "turbollm レビュー",
      "turbollm ローカルLLM",
      "turbollm テレメトリ",
      "turbollm LM Studio 比較"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**TurboLLMの特長は `turbollm launch claude` です。[README](https://github.com/mohitsoni48/TurboLLM#readme)によると、1コマンドでClaude Codeを、llama.cppなどのエンジンが自分のGPUやCPUで動かすローカルモデルで実行できます。** 無料でソース公開されており、[プライバシーページ](https://turbollm.dev/docs/privacy)によるとプロンプトやチャットはマシンに残りますが、匿名テレメトリは初期状態でオンで、オフにできます。",
    quickAnswerTop: {
      ja: {
        question: "TurboLLMはチャットをどこかへ送りますか？",
        answer: "[プライバシーページ](https://turbollm.dev/docs/privacy)によると、送りません。プロンプト、チャット、ファイル、キーは手元のマシンに留まり、アカウントもバックエンドもありません。匿名の利用・ベンチマーク・クラッシュのテレメトリはデスクトップでは初期状態でオンで、設定またはオプションでオフにでき、Android版には含まれないとされています。試す理由として分かりやすいのは、READMEによると `turbollm launch claude` でClaude Codeをローカルモデルで実行できる点です。",
        bullets: [
          "無料。ソース公開で、Functional Source Licenseにより禁じられるのは競合製品としての配布のみです。",
          "Windows、macOS（Apple Silicon）、Linux、Android。iOSは非対応です。",
          "最新リリース：1.16.8（2026年12月26日公開）。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "TurboLLMを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "TurboLLMとは",
        anchor: "what-is-turbollm"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "TurboLLMの導入手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "開発元が示す機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れと権限",
        anchor: "privacy"
      },
      {
        label: "競合と代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLMは、公式サイトによると、GPUに合わせて調整したllama.cppなどのエンジンでモデルをオフラインで動かす、個人開発者の無料でソース公開のローカルLLMアプリです。"
          },
          {
            type: "plain-terms",
            text: "npx turbollmまたはインストーラーを実行すると、ブラウザUI付きのローカルサーバーが開きます。モデルを選ぶと、アプリがハードウェアに合うエンジン設定を選びます。"
          }
        ],
        items: [
          "Claude Code：READMEによると `turbollm launch claude` でローカルモデルを使って起動します。",
          "最新リリース：[1.16.8](https://github.com/mohitsoni48/TurboLLM/releases)（2026年12月26日公開）。",
          "ライセンス：[FSL-1.1-ALv2](https://turbollm.dev/docs/license)でソース公開。公式サイトによると、各リリースは公開の2年後にApache-2.0へ移行します。",
          "データ：開発元によるとチャットはマシンに残り、匿名テレメトリは設定でオフにできます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはTurboLLMを実機で試していません。本レビューは公式サイト、リポジトリ、リリースページ、ドキュメントに基づきます。速度に関する主張は開発元自身のもので未検証です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TurboLLMを導入する前に",
        content: "**インストール前に、署名に関する警告、ライセンス、テレメトリ設定を確認してください。**",
        items: [
          "[ダウンロードページ](https://turbollm.dev/download)によると、ビルドはいずれも署名されていません。WindowsはSmartScreenの警告を出し、macOSは案内されたTerminalコマンドを実行するまで「壊れている」と表示します。",
          "プライバシーページによると、テレメトリは初期状態でオンです（利用、ベンチマーク、クラッシュレポート。プロンプト、ファイル、キーは含まない）。[プライバシーページ](https://turbollm.dev/docs/privacy)によると、設定のプライバシーとテレメトリからオフにするか、`--no-telemetry`オプションで起動できます。",
          "ライセンスは[FSL-1.1-ALv2](https://turbollm.dev/docs/license)で、オープンソースライセンスではありません。公式サイトによると、競合製品の配布には使えません。",
          "プロジェクトは新しく、1人で運営されています。ライセンスページによると、最初の公開リリースは2026年6月です。Androidはアーリーアクセスで、iOSは非対応です。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-turbollm",
        title: "TurboLLMとは",
        content: [
          "**TurboLLMはローカル実行環境兼ワークスペースで、GPUを検出して合うエンジンをダウンロードし、選んだモデルを読み込み、チャット、コーディングエージェント、ルーチン、APIを提供します。** 公式サイトによると、llama.cpp、ik_llama.cpp、TurboQuant、KoboldCpp、llamafile、MLX、vLLM、SGLang、またはコミュニティのフォークを動かせます。",
          "公式サイトは[Mohit Soni](https://github.com/mohitsoni48/TurboLLM)を作者かつ単独のメンテナーとしています。公式サイトによると、Anthropic互換APIを通じてClaude Codeをローカルモデルに向けられることが目玉機能です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Node.js 22以降があればnpx turbollmを実行するか、インストーラーをダウンロードします。AndroidではPlayストアを使います。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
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
        note: "公式サイトによると、インストーラーは約200〜250 MBで、モデルは別です。"
      },
      setup: {
        id: "setup",
        title: "TurboLLMの導入手順",
        content: [
          "**Node.js 22以降があれば、`npx turbollm` が最短です。** 順序は[導入ドキュメント](https://turbollm.dev/docs/getting-started)に沿っています。"
        ],
        numberedItems: [
          "`node --version` でNode.jsを確認します。22以降が必要です。インストール後は新しいターミナルを開きます。",
          "`npx turbollm` を実行するか、`npm install -g turbollm` でインストールして `turbollm` を起動します。",
          "テレメトリなしで始めるには `npx turbollm --no-telemetry` とします。",
          "アプリがGPUを検出して対応エンジンを取得し、ブラウザで `http://127.0.0.1:6996` を開きます。",
          "アプリ内でHugging Faceからモデルをダウンロードして読み込みます。",
          "任意：`turbollm launch claude` でそのモデルを使ってClaude Codeを起動します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        content: [
          "**GPUは推奨ですが必須ではありません。[ドキュメント](https://turbollm.dev/docs/getting-started)によると、代わりにCPU版が用意されます。**"
        ],
        items: [
          "ハードウェア別のエンジン：NVIDIAはCUDA、AMDはROCm、AppleはMetal、IntelはSYCL、それ以外はVulkan。",
          "npm版はWindowsとmacOSのx64・arm64、Linuxのx64・arm64（glibc 2.28以降またはmusl）に対応します。macOSのインストーラーはApple Silicon向けです。",
          "[ダウンロードページ](https://turbollm.dev/download)によると、Playストア版はAndroid 7.0以降が必要です。iOSは非対応です。",
          "必要なメモリは、読み込むモデルと量子化によって変わります。"
        ]
      },
      features: {
        id: "key-features",
        title: "開発元が示す機能",
        content: [
          "**各項目は公式サイトとドキュメントの記載です。**"
        ],
        items: [
          "**エンジン。** コミュニティのフォークを含む8種類のエンジンに対応し、GPU（CUDA、ROCm、Metal、SYCL、Vulkan、CPU）に合うエンジンを用意します。",
          "**自動調整。** 公式サイトによると、読み込み時のベンチマーク、読み込み前のVRAM適合の判定、モデルごとに実測したトークン毎秒を表示します。",
          "**API。** 同じポートでOpenAI互換とAnthropic互換のエンドポイント、LAN共有用のAPIキー、Claude Codeをローカルモデルに向けるコマンドを備えます。",
          "**エージェントとルーチン。** リポジトリのフォルダで作業するコーディングエージェント、編集できるエージェント、スキルライブラリ、MCPサーバー一覧、確認を待つ定期実行ルーチン。",
          "**ネットワーク内のブラウザUI。** 公式サイトによると、同じネットワーク上のスマートフォンやノートPCからGPUマシンのモデルを使えます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**チャット以外では、APIと起動コマンドが主な使い道です。**"
        ],
        items: [
          "Claude Codeでコーディング：`turbollm launch claude`。",
          "ほかのコーディングツール：READMEは同じ `launch` コマンドに `opencode`、`kilo`、`openclaw`、`hermes` を挙げています。",
          "自作コード：OpenAIまたはAnthropic互換のエンドポイントを呼び出します。",
          "別の端末：`turbollm --addr 0.0.0.0:6996` でネットワーク内のスマートフォンやノートPCに画面を公開できます。信頼できるネットワークでのみ、APIキーを使って行ってください。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**起動時の問題の多くは[トラブルシューティング](https://turbollm.dev/docs/troubleshooting)に対処法があります。**"
        ],
        items: [
          "古いNode.jsを使う：22未満では起動しません。",
          "GPUの空きメモリに入らないモデルを読み込む：小さい量子化を選ぶ、GPUオフロードを下げる、他のGPUアプリを閉じます。",
          "`--omit=optional` でインストールする：お使いのシステム用のネイティブパッケージが欠けます。",
          "ポートが使用中：`turbollm --port 9000` のように別のポートで起動します。",
          "LinuxでAppImageに `chmod +x` を忘れる。ディストリビューションによってはlibfuse2も必要です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと権限",
        content: [
          "**開発元によると、アカウントもバックエンドもなく、プロンプト、チャット、ファイル、キーがマシンの外へ出ることはありません。** [プライバシーページ](https://turbollm.dev/docs/privacy)はネットワーク利用を列挙しています。ご自身が開始するエンジンとモデルのダウンロード、承認したツール呼び出し、そして初期状態で「利用＋ベンチマーク＋クラッシュレポート」の段階でオンのテレメトリです。",
          "同じページは、Android版がテレメトリを無効にしてデーモンを起動すると述べています。また、過去のベータ版やiOSの登録情報、コントリビュータープログラムの応募内容は別に保管され、依頼があれば削除されるとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明です。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "TurboLLMは無料ですか？",
            a: "はい。公式サイトによると、無料でアカウントも不要で、ライセンスが禁じるのは競合製品としての配布のみです。"
          },
          {
            q: "TurboLLMはオープンソースですか？",
            a: "FSL-1.1-ALv2でソースは公開されていますが、オープンソースライセンスではありません。ライセンスページによると、各リリースは公開の2年後にApache-2.0へ移行します。"
          },
          {
            q: "テレメトリはオフにできますか？",
            a: "はい。プライバシーページによると、設定のプライバシーとテレメトリからオフにするか、--no-telemetryオプションで起動できます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "TurboLLMは、チャット、コーディングエージェント、OpenAI・Anthropic互換APIを1つにまとめた無料のローカル実行環境がほしい人や、Claude Codeを手早くローカルモデルにつなぎたい人に向いています。",
          "留意点：テレメトリは初期状態でオン、速度の数値は開発元自身のもの、開発元によるとビルドは未署名、ライセンスはソース公開型、そして新しいプロジェクトで1人が運営しています。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[TurboLLM公式サイト](https://turbollm.dev/) — 機能とダウンロード, 2026年12月25日確認.",
          "[ダウンロードページ](https://turbollm.dev/download) — 対応プラットフォーム、インストーラー、署名に関する注記, 2026年12月25日確認.",
          "[プライバシーとオフライン動作のドキュメント](https://turbollm.dev/docs/privacy) — ネットワーク利用、テレメトリ、Android, 2026年12月25日確認.",
          "[ライセンスのドキュメント](https://turbollm.dev/docs/license) — FSL-1.1-ALv2の概要, 2026年12月25日確認.",
          "[GitHubリポジトリ](https://github.com/mohitsoni48/TurboLLM) — コードとREADME, 2026年12月25日確認.",
          "[リリース](https://github.com/mohitsoni48/TurboLLM/releases) — バージョン1.16.8, 2027年1月1日確認.",
          "[導入ドキュメント](https://turbollm.dev/docs/getting-started) — インストールと初回起動, 2026年12月25日確認.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 2027年1月1日.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 2027年1月1日."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LM Studio Review](/ja/power-local-llm/lm-studio-review) — モデルカタログ付きのデスクトップアプリ。",
          "[Jan Review](/ja/power-local-llm/jan-review) — オープンソースのチャットアプリ。",
          "[Ollama Review](/ja/power-local-llm/ollama-review) — コマンドラインのモデル実行ツール。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "TurboLLM 评测：一条命令让 Claude Code 使用本地模型",
    seoTitle: "TurboLLM 评测：本地模型跑 Claude Code",
    intro: "[TurboLLM](https://turbollm.dev/) 是一位独立开发者维护的免费本地 LLM 应用，可在 Windows、macOS、Linux 和 Android 上运行模型，带聊天界面、编程智能体以及兼容 OpenAI 和 Anthropic 的 API。本评测介绍安装、硬件、数据处理和同类工具。",
    metaDescription: "TurboLLM 是免费的本地 LLM 应用，按你的 GPU 选择引擎设置；一条命令即可让 Claude Code 使用本地模型。含安装步骤与硬件要求。",
    twitterDescription: "TurboLLM 评测：免费本地 LLM 应用，带聊天、编程智能体，一条命令让 Claude Code 使用本地模型。",
    audience: "想用带聊天和编程智能体的免费本地 LLM 环境，并希望在安装前了解许可证、签名和遥测的用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm 点评",
    targetKeywords: [
      "turbollm",
      "turbollm 点评",
      "turbollm 本地 LLM",
      "turbollm 遥测",
      "turbollm 对比 LM Studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**TurboLLM 的亮点是 `turbollm launch claude`：据其 [README](https://github.com/mohitsoni48/TurboLLM#readme)，一条命令即可让 Claude Code 使用本地模型，模型由 llama.cpp 等引擎在你自己的 GPU 或 CPU 上运行。** 它免费且源码可见；[隐私页面](https://turbollm.dev/docs/privacy)称提示词和聊天留在你的电脑上，但匿名遥测默认开启，可以关闭。",
    quickAnswerTop: {
      zh: {
        question: "TurboLLM 会把我的聊天发到别处吗？",
        answer: "据其[隐私页面](https://turbollm.dev/docs/privacy)，不会：提示词、聊天、文件和密钥都留在你的机器上，没有账号，也没有后端。匿名的使用、基准和崩溃遥测在桌面端默认开启，可在设置中或通过选项关闭，据称 Android 版不含遥测。值得一试的实际理由：据 README，`turbollm launch claude` 可让 Claude Code 使用本地模型。",
        bullets: [
          "免费；源码可见，采用 Functional Source License，仅禁止作为竞品发布。",
          "Windows、macOS（Apple 芯片）、Linux 和 Android；不支持 iOS。",
          "最新版本：1.16.8，发布于 2026年12月26日。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 TurboLLM 之前",
        anchor: "before-you-install"
      },
      {
        label: "TurboLLM 是什么？",
        anchor: "what-is-turbollm"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装并设置 TurboLLM",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "开发者列出的功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流与权限",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM 是个人开发者推出的免费源码可见本地 LLM 应用，据其官网，可通过 llama.cpp 等针对你的 GPU 调优的引擎离线运行模型。"
          },
          {
            type: "plain-terms",
            text: "运行 npx turbollm 或安装包，会打开带浏览器界面的本地服务器。你选择模型，应用为你的硬件选择引擎设置。"
          }
        ],
        items: [
          "Claude Code：据 README，`turbollm launch claude` 让它使用本地模型运行。",
          "最新版本：[1.16.8](https://github.com/mohitsoni48/TurboLLM/releases)，发布于 2026年12月26日。",
          "许可证：[FSL-1.1-ALv2](https://turbollm.dev/docs/license)，源码可见；官网称每个版本发布两年后转为 Apache-2.0。",
          "数据：开发者称聊天留在本机，匿名遥测可在设置中关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 TurboLLM 进行实测。本评测依据官网、仓库、发布页和文档；速度说法来自开发者本人，未经核实。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 TurboLLM 之前",
        content: "**安装前请先确认签名警告、许可证和遥测设置。**",
        items: [
          "[下载页面](https://turbollm.dev/download)称所有构建均未签名：Windows 会显示 SmartScreen 警告，macOS 会提示应用已损坏，需执行页面给出的终端命令。",
          "据隐私页面，遥测默认开启（使用情况、基准和崩溃报告，绝不含提示词、文件或密钥）。据[隐私页面](https://turbollm.dev/docs/privacy)，可在设置的“隐私与遥测”中关闭，或以 `--no-telemetry` 选项启动。",
          "许可证是 [FSL-1.1-ALv2](https://turbollm.dev/docs/license)，并非开源许可证：据官网，不得用它来发布竞争产品。",
          "项目较新，由一个人维护：据许可证页面，首个公开版本发布于 2026 年 6 月。Android 为抢先体验版，不支持 iOS。"
        ],
        note: "查阅日期：2027年1月1日。"
      },
      overview: {
        id: "what-is-turbollm",
        title: "TurboLLM 是什么？",
        content: [
          "**TurboLLM 是带工作区的本地运行环境：它检测你的 GPU，下载匹配的引擎，加载你选择的模型，并提供聊天、编程智能体、定时任务和 API。** 据官网，它可运行 llama.cpp、ik_llama.cpp、TurboQuant、KoboldCpp、llamafile、MLX、vLLM、SGLang 或社区分支。",
          "官网把 [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) 列为作者和唯一维护者。据官网，通过兼容 Anthropic 的 API 让 Claude Code 指向本地模型是其主打功能。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**有 Node.js 22 或更高版本时运行 npx turbollm，或下载安装包；在 Android 上使用 Play 商店。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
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
        note: "官网称安装包约 200 至 250 MB，不含任何模型。"
      },
      setup: {
        id: "setup",
        title: "如何安装并设置 TurboLLM",
        content: [
          "**安装了 Node.js 22 或更新版本时，`npx turbollm` 是最快的方式。** 顺序依据[入门文档](https://turbollm.dev/docs/getting-started)。"
        ],
        numberedItems: [
          "用 `node --version` 检查 Node.js，需要 22 或更高版本。安装 Node 后请打开新终端。",
          "运行 `npx turbollm`，或先执行 `npm install -g turbollm` 再运行 `turbollm`。",
          "如需从一开始关闭遥测，请加参数：`npx turbollm --no-telemetry`。",
          "应用会检测 GPU、下载匹配的引擎，并在浏览器中打开 `http://127.0.0.1:6996`。",
          "在应用内从 Hugging Face 下载模型并加载。",
          "可选：运行 `turbollm launch claude`，让 Claude Code 使用该模型。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: [
          "**推荐使用 GPU 但非必需：据[文档](https://turbollm.dev/docs/getting-started)，没有 GPU 时会安装 CPU 版本。**"
        ],
        items: [
          "按硬件选择引擎：NVIDIA 用 CUDA，AMD 用 ROCm，Apple 用 Metal，Intel 用 SYCL，其他用 Vulkan。",
          "npm 方式支持 Windows 和 macOS 的 x64 与 arm64，以及 Linux 的 x64 与 arm64（glibc 2.28 或更新，或 musl）。macOS 安装包面向 Apple 芯片。",
          "据[下载页面](https://turbollm.dev/download)，Play 商店版需要 Android 7.0 或更高版本；不支持 iOS。",
          "内存需求取决于加载的模型和量化方式。"
        ]
      },
      features: {
        id: "key-features",
        title: "开发者列出的功能",
        content: [
          "**以下各项均来自官网和文档。**"
        ],
        items: [
          "**引擎。** 支持八种引擎，包括社区分支，并为你的 GPU（CUDA、ROCm、Metal、SYCL、Vulkan 或 CPU）准备匹配的引擎。",
          "**自动调优。** 据官网，加载时跑基准，加载前给出显存适配结论，并显示每个模型实测的每秒词元数。",
          "**API。** 同一端口提供兼容 OpenAI 和 Anthropic 的端点、用于局域网共享的 API 密钥，以及一条把 Claude Code 指向本地模型的命令。",
          "**智能体与定时任务。** 在仓库文件夹中工作的编程智能体、可编辑的智能体、技能库、MCP 服务器列表，以及需你确认后才运行的定时任务。",
          "**局域网内的浏览器界面。** 据官网，同一网络中的手机和笔记本可以使用你 GPU 主机上的模型。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**除了聊天，API 和启动命令是主要用途。**"
        ],
        items: [
          "用 Claude Code 写代码：`turbollm launch claude`。",
          "其他编程工具：README 称同一 `launch` 命令还支持 `opencode`、`kilo`、`openclaw` 和 `hermes`。",
          "自己的代码：调用兼容 OpenAI 或 Anthropic 的端点。",
          "其他设备：`turbollm --addr 0.0.0.0:6996` 可向局域网内的手机和笔记本提供界面。请仅在可信网络中使用，并启用 API 密钥。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**多数启动问题在[故障排查页面](https://turbollm.dev/docs/troubleshooting)有解决方法。**"
        ],
        items: [
          "使用旧版 Node.js：低于 22 会拒绝启动。",
          "加载超出 GPU 可用显存的模型：换更小的量化、降低 GPU 卸载层数或关闭其他占用 GPU 的程序。",
          "用 `--omit=optional` 安装：会缺少适配你系统的原生核心包。",
          "端口被占用：换端口启动，例如 `turbollm --port 9000`。",
          "在 Linux 上忘记给 AppImage 执行 `chmod +x`；部分发行版还需要 libfuse2。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流与权限",
        content: [
          "**据开发者称，没有账号也没有后端，提示词、聊天、文件和密钥绝不离开你的机器。** [隐私页面](https://turbollm.dev/docs/privacy)列出了网络使用：你主动开始的引擎和模型下载、你批准的工具调用，以及默认在“使用情况加基准加崩溃报告”级别开启的遥测。",
          "同一页面称，Android 版以关闭遥测的方式启动其守护进程。页面还称，早期测试版和 iOS 登记信息以及贡献者计划的申请会单独保存，并可应要求删除。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说明。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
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
        note: "许可证和平台请以各项目自己的页面为准；这些应用均未做并排测试。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "TurboLLM 免费吗？",
            a: "免费，据官网：无需账号，许可证只禁止作为竞品发布。"
          },
          {
            q: "TurboLLM 是开源的吗？",
            a: "它是 FSL-1.1-ALv2 下的源码可见软件，并非开源许可证；据许可证页面，每个版本在发布两年后转为 Apache-2.0。"
          },
          {
            q: "可以关闭遥测吗？",
            a: "可以：据隐私页面，可在设置的“隐私与遥测”中关闭，或以 --no-telemetry 选项启动。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "TurboLLM 适合想要一个免费本地运行环境、把聊天、编程智能体和兼容 OpenAI 与 Anthropic 的 API 放在一起，并想快速让 Claude Code 使用本地模型的用户。",
          "保留意见：遥测默认开启，速度数据来自开发者本人，开发者称所有构建均未签名，许可证仅为源码可见，且项目尚新、由一人维护。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[TurboLLM 官网](https://turbollm.dev/) — 功能和下载, 2026年12月25日阅读.",
          "[下载页面](https://turbollm.dev/download) — 平台、安装包和签名说明, 2026年12月25日阅读.",
          "[隐私与离线文档](https://turbollm.dev/docs/privacy) — 网络使用、遥测和 Android, 2026年12月25日阅读.",
          "[许可证文档](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 概述, 2026年12月25日阅读.",
          "[GitHub 仓库](https://github.com/mohitsoni48/TurboLLM) — 代码和 README, 2026年12月25日阅读.",
          "[发布页面](https://github.com/mohitsoni48/TurboLLM/releases) — 版本 1.16.8, 2027年1月1日阅读.",
          "[入门文档](https://turbollm.dev/docs/getting-started) — 安装与首次运行, 2026年12月25日阅读.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 2027年1月1日.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 2027年1月1日."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LM Studio Review](/zh/power-local-llm/lm-studio-review) — 带模型目录的桌面应用。",
          "[Jan Review](/zh/power-local-llm/jan-review) — 开源桌面聊天应用。",
          "[Ollama Review](/zh/power-local-llm/ollama-review) — 命令行模型运行工具。",
          "[本地 LLM 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "مراجعة TurboLLM: Claude Code مع نموذج محلي بأمر واحد",
    seoTitle: "مراجعة TurboLLM: Claude Code بنموذج محلي",
    intro: "[TurboLLM](https://turbollm.dev/) تطبيق مجاني لتشغيل النماذج اللغوية محلياً يطوّره شخص واحد، ويعمل على Windows وmacOS وLinux وAndroid، بواجهة دردشة ووكيل برمجة وواجهة API متوافقة مع OpenAI وAnthropic. تغطي هذه المراجعة الإعداد والعتاد ومعالجة البيانات والبدائل.",
    metaDescription: "TurboLLM تطبيق مجاني لتشغيل النماذج محلياً يضبط المحرك حسب GPU لديك، وأمر واحد يشغّل Claude Code على نموذجك المحلي. التثبيت والعتاد.",
    twitterDescription: "مراجعة TurboLLM: تطبيق محلي مجاني بدردشة ووكيل برمجة وتشغيل Claude Code على نموذج محلي بأمر واحد.",
    audience: "من يريدون بيئة نماذج لغوية محلية مجانية بدردشة ووكيل برمجة ويريدون معرفة الترخيص والتوقيع والقياس عن بُعد قبل التثبيت.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة turbollm",
    targetKeywords: [
      "turbollm",
      "مراجعة turbollm",
      "turbollm نماذج محلية",
      "قياس عن بُعد turbollm",
      "turbollm مقابل LM Studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**ما يميّز TurboLLM هو الأمر `turbollm launch claude`: فحسب [README](https://github.com/mohitsoni48/TurboLLM#readme) يشغّل أمر واحد Claude Code على نموذجك المحلي الذي يقدّمه llama.cpp أو محرك آخر على GPU أو CPU لديك.** التطبيق مجاني ومصدره متاح للاطلاع، وتقول [صفحة الخصوصية](https://turbollm.dev/docs/privacy) إن الأوامر والمحادثات تبقى على جهازك، لكن القياس عن بُعد المجهول مفعّل افتراضياً ويمكن إيقافه.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل TurboLLM محادثاتي إلى مكان ما؟",
        answer: "بحسب [صفحة الخصوصية](https://turbollm.dev/docs/privacy) لا: تبقى الأوامر والمحادثات والملفات والمفاتيح على جهازك، ولا حساب ولا خادم خلفي. والقياس عن بُعد المجهول للاستخدام والأداء والأعطال مفعّل افتراضيًّا على سطح المكتب ويمكن إيقافه من الإعدادات أو بخيار، ويُذكر أن تطبيق Android لا يتضمنه. وسبب عملي لتجربته: فحسب README يشغّل `turbollm launch claude` أداة Claude Code على نموذجك المحلي.",
        bullets: [
          "مجاني؛ متاح المصدر بترخيص Functional Source License الذي يمنع فقط توزيع منتج منافس.",
          "Windows وmacOS (Apple Silicon) وLinux وAndroid؛ ولا يُدعم iOS.",
          "أحدث إصدار: 1.16.8 بتاريخ 26 ديسمبر 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت TurboLLM",
        anchor: "before-you-install"
      },
      {
        label: "ما هو TurboLLM؟",
        anchor: "what-is-turbollm"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد TurboLLM",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "الميزات بحسب المطوّر",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والأذونات",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "مقالات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM تطبيق نماذج لغوية محلي مجاني ومتاح المصدر من مطوّر منفرد يشغّل النماذج بحسب موقعه دون اتصال عبر llama.cpp ومحركات أخرى مضبوطة لوحدة GPU لديك."
          },
          {
            type: "plain-terms",
            text: "تشغّل npx turbollm أو مثبّتًا فيُفتح خادم محلي بواجهة في المتصفح. تختار نموذجًا ويختار التطبيق إعدادات المحرك لعتادك."
          }
        ],
        items: [
          "Claude Code: يشغّله `turbollm launch claude` على نموذج محلي حسب README.",
          "أحدث إصدار: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases) بتاريخ 26 ديسمبر 2026.",
          "الرخصة: [FSL-1.1-ALv2](https://turbollm.dev/docs/license)، المصدر متاح للاطلاع؛ وحسب الموقع يتحول كل إصدار إلى Apache-2.0 بعد عامين من صدوره.",
          "البيانات: حسب المطوّر تبقى المحادثات على جهازك، ويمكن إيقاف القياس المجهول من الإعدادات."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق TurboLLM عملياً. تستند هذه المراجعة إلى الموقع والمستودع وصفحات الإصدارات والتوثيق؛ أما ادعاءات السرعة فهي من المطوّر ولم يتم التحقق منها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت TurboLLM",
        content: "**تحقّق من تحذيرات التوقيع والترخيص وإعداد القياس عن بُعد قبل التثبيت.**",
        items: [
          "تقول [صفحة التنزيل](https://turbollm.dev/download) إن أيًّا من الإصدارات غير موقّع: يعرض Windows تحذير SmartScreen، ويفيد macOS بأن التطبيق تالف إلى أن تنفّذ أمر Terminal الذي تذكره الصفحة.",
          "بحسب صفحة الخصوصية القياس عن بُعد مفعّل افتراضيًّا (الاستخدام والاختبارات المرجعية وتقارير الأعطال، لا الأوامر ولا الملفات ولا المفاتيح أبدًا). ويمكن إيقافه من الإعدادات ضمن الخصوصية والقياس عن بُعد أو التشغيل بخيار `--no-telemetry` بحسب [صفحة الخصوصية](https://turbollm.dev/docs/privacy).",
          "الترخيص [FSL-1.1-ALv2](https://turbollm.dev/docs/license) وليس ترخيصًا مفتوح المصدر: بحسب الموقع لا يجوز استخدامه لتوزيع منتج منافس.",
          "المشروع حديث ويديره شخص واحد: بحسب صفحة الترخيص صدر أول إصدار علني في يونيو 2026. وAndroid في مرحلة الوصول المبكر، ولا يُدعم iOS."
        ],
        note: "تمت القراءة في 1 يناير 2027."
      },
      overview: {
        id: "what-is-turbollm",
        title: "ما هو TurboLLM؟",
        content: [
          "**TurboLLM بيئة تشغيل محلية بمساحة عمل: تكتشف وحدة GPU لديك وتنزّل محركًا مطابقًا وتحمّل النموذج الذي تختاره وتوفّر دردشة ووكيل برمجة ومهامّ مجدولة وواجهة برمجية.** وبحسب الموقع يمكنها تشغيل llama.cpp وik_llama.cpp وTurboQuant وKoboldCpp وllamafile وMLX وvLLM وSGLang أو فرع من المجتمع.",
          "يذكر الموقع [Mohit Soni](https://github.com/mohitsoni48/TurboLLM) مؤلفًا ومشرفًا وحيدًا. وبحسب الموقع فإن توجيه Claude Code إلى نموذج محلي عبر الواجهة المتوافقة مع Anthropic ميزة بارزة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**شغّل npx turbollm إن كان لديك Node.js 22 أو أحدث، أو نزّل مثبّتًا؛ وعلى Android استخدم متجر Play.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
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
        note: "يذكر الموقع أن حجم المثبّتات نحو 200 إلى 250 MB قبل أي نموذج."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد TurboLLM",
        content: [
          "**مع Node.js 22 أو أحدث يكون `npx turbollm` أقصر طريق.** ويتبع الترتيب [توثيق البدء](https://turbollm.dev/docs/getting-started)."
        ],
        numberedItems: [
          "تحقق من Node.js بالأمر `node --version`؛ يلزم الإصدار 22 أو أحدث. افتح طرفية جديدة بعد تثبيته.",
          "نفّذ `npx turbollm`، أو ثبّت بالأمر `npm install -g turbollm` ثم شغّل `turbollm`.",
          "للبدء من دون قياس عن بُعد أضف الخيار: `npx turbollm --no-telemetry`.",
          "يكتشف التطبيق GPU لديك وينزّل المحرك المناسب ويفتح المتصفح على `http://127.0.0.1:6996`.",
          "نزّل نموذجاً من Hugging Face داخل التطبيق وحمّله.",
          "اختياري: يشغّل `turbollm launch claude` أداة Claude Code على ذلك النموذج."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: [
          "**يُنصح بوجود GPU لكنه ليس شرطاً: فحسب [التوثيق](https://turbollm.dev/docs/getting-started) يثبّت TurboLLM نسخة CPU بديلة.**"
        ],
        items: [
          "المحركات حسب العتاد: CUDA لـ NVIDIA وROCm لـ AMD وMetal لـ Apple وSYCL لـ Intel وVulkan لغيرها.",
          "عبر npm: ‏Windows وmacOS على x64 وarm64، وLinux على x64 وarm64 ‏(glibc 2.28 أو أحدث، أو musl). ومثبّت macOS مخصص لـ Apple Silicon.",
          "يتطلب تطبيق Play Store نظام Android 7.0 أو أحدث حسب [صفحة التنزيل](https://turbollm.dev/download)؛ وiOS غير مدعوم.",
          "تتوقف الذاكرة المطلوبة على النموذج المحمّل ومستوى التكميم."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات بحسب المطوّر",
        content: [
          "**كل نقطة مأخوذة من الموقع والتوثيق.**"
        ],
        items: [
          "**المحركات.** ثمانية أنواع من المحركات بينها فروع المجتمع، مع محرك مجهّز لوحدة GPU لديك (CUDA أو ROCm أو Metal أو SYCL أو Vulkan أو المعالج).",
          "**الضبط التلقائي.** بحسب الموقع: اختبارات مرجعية عند التحميل وحكم على ملاءمة الذاكرة قبل التحميل وعدد رموز في الثانية مُقاس لكل نموذج.",
          "**الواجهات البرمجية.** نقاط وصول متوافقة مع OpenAI وAnthropic على منفذ واحد ومفاتيح API للمشاركة على الشبكة المحلية وأمر يوجّه Claude Code إلى النموذج المحلي.",
          "**الوكلاء والمهام المجدولة.** وكيل برمجة يعمل داخل مجلد مستودع ووكلاء قابلون للتعديل ومكتبة مهارات وقائمة خوادم MCP ومهام مجدولة تنتظر تأكيدك.",
          "**واجهة متصفح على شبكتك.** بحسب الموقع يمكن للهواتف والحواسيب المحمولة على الشبكة نفسها استخدام النموذج على جهاز GPU لديك."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**إلى جانب الدردشة، واجهة API وأوامر التشغيل هي أبرز الاستخدامات.**"
        ],
        items: [
          "البرمجة مع Claude Code: ‏`turbollm launch claude`.",
          "أدوات برمجة أخرى: يذكر README أيضاً `opencode` و`kilo` و`openclaw` و`hermes` لأمر `launch` نفسه.",
          "شيفرتك الخاصة: استدعِ نقطة الوصول المتوافقة مع OpenAI أو Anthropic.",
          "أجهزة أخرى: يقدّم `turbollm --addr 0.0.0.0:6996` الواجهة للهواتف والحواسيب في شبكتك. افعل ذلك في شبكة موثوقة فقط ومع مفاتيح API."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**لمعظم مشكلات التشغيل الأول حل في [صفحة استكشاف الأخطاء](https://turbollm.dev/docs/troubleshooting).**"
        ],
        items: [
          "استخدام Node.js قديم: الإصدارات الأقل من 22 تُرفض عند التشغيل.",
          "تحميل نموذج أكبر من ذاكرة GPU المتاحة: اختر تكميماً أصغر أو خفّض إزاحة GPU أو أغلق التطبيقات الأخرى التي تستخدمه.",
          "التثبيت مع `--omit=optional`: تغيب عندئذ الحزمة الأصلية الخاصة بنظامك.",
          "المنفذ مشغول: شغّل على منفذ آخر مثل `turbollm --port 9000`.",
          "في Linux نسيان `chmod +x` لملف AppImage؛ وبعض التوزيعات تحتاج أيضاً إلى libfuse2."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأذونات",
        content: [
          "**بحسب المطوّر لا حساب ولا خادم خلفي، ولا تغادر الأوامر والمحادثات والملفات والمفاتيح جهازك أبدًا.** تسرد [صفحة الخصوصية](https://turbollm.dev/docs/privacy) استخدام الشبكة: تنزيلات المحركات والنماذج التي تبدؤها واستدعاءات الأدوات التي توافق عليها والقياس عن بُعد المفعّل افتراضيًّا بمستوى الاستخدام مع الاختبارات المرجعية وتقارير الأعطال.",
          "وتقول الصفحة نفسها إن تطبيق Android يشغّل خدمته الخلفية والقياس عن بُعد معطّل. وتذكر أن بيانات تسجيلات beta وiOS السابقة وطلبات برنامج المساهمين تُحفظ على حدة وتُحذف عند الطلب."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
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
        note: "تحقق من الترخيص والمنصات في صفحة كل مشروع؛ ولم يُختبر أيٌّ منها جنبًا إلى جنب."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل TurboLLM مجاني؟",
            a: "نعم بحسب الموقع: مجاني وبلا حساب؛ ولا يمنع الترخيص سوى توزيع منتج منافس."
          },
          {
            q: "هل TurboLLM مفتوح المصدر؟",
            a: "هو متاح المصدر (source-available) بترخيص FSL-1.1-ALv2 وليس ترخيصًا مفتوح المصدر؛ وبحسب صفحة الترخيص يتحول كل إصدار إلى Apache-2.0 بعد سنتين من صدوره."
          },
          {
            q: "هل يمكنني إيقاف القياس عن بُعد؟",
            a: "نعم: بحسب صفحة الخصوصية يمكن إيقافه من الإعدادات ضمن الخصوصية والقياس عن بُعد أو التشغيل بخيار --no-telemetry."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب TurboLLM من يريد بيئة تشغيل محلية مجانية تجمع الدردشة ووكيل البرمجة وواجهة متوافقة مع OpenAI وAnthropic، وطريقة سريعة لربط Claude Code بنموذج محلي.",
          "التحفظات: القياس عن بُعد مفعّل افتراضياً، وأرقام السرعة من المطوّر، ويقول المطوّر إن أياً من الإصدارات غير موقّع، والرخصة تتيح الاطلاع على المصدر فقط، والمشروع حديث يديره شخص واحد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع TurboLLM](https://turbollm.dev/) — الميزات والتنزيلات, قُرئ في 25 ديسمبر 2026.",
          "[صفحة التنزيل](https://turbollm.dev/download) — المنصات والمثبّتات وملاحظات التوقيع, قُرئ في 25 ديسمبر 2026.",
          "[وثائق الخصوصية والعمل دون اتصال](https://turbollm.dev/docs/privacy) — استخدام الشبكة والقياس عن بُعد وAndroid, قُرئ في 25 ديسمبر 2026.",
          "[وثائق الترخيص](https://turbollm.dev/docs/license) — ملخص FSL-1.1-ALv2, قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/mohitsoni48/TurboLLM) — الشيفرة وREADME, قُرئ في 25 ديسمبر 2026.",
          "[الإصدارات](https://github.com/mohitsoni48/TurboLLM/releases) — الإصدار 1.16.8, قُرئ في 1 يناير 2027.",
          "[وثائق البدء](https://turbollm.dev/docs/getting-started) — التثبيت وأول تشغيل, قُرئ في 25 ديسمبر 2026.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 1 يناير 2027.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[LM Studio Review](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب بفهرس نماذج.",
          "[Jan Review](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر.",
          "[Ollama Review](/ar/power-local-llm/ollama-review) — مشغّل نماذج بسطر الأوامر.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Easiest Desktop Apps",
    title: "TurboLLM 리뷰: 명령 하나로 로컬 모델에서 Claude Code 실행",
    seoTitle: "TurboLLM 리뷰: 로컬 모델로 Claude Code",
    intro: "[TurboLLM](https://turbollm.dev/)은 1인 개발자가 만드는 무료 로컬 LLM 앱으로, Windows, macOS, Linux, Android에서 모델을 실행하며 채팅 화면, 코딩 에이전트, OpenAI·Anthropic 호환 API를 제공합니다. 이 리뷰는 설치, 하드웨어, 데이터 처리, 대안을 다룹니다.",
    metaDescription: "TurboLLM은 GPU에 맞춰 엔진 설정을 고르는 무료 로컬 LLM 앱입니다. 명령 하나로 로컬 모델에서 Claude Code를 실행합니다. 설치와 하드웨어.",
    twitterDescription: "TurboLLM 리뷰: 채팅, 코딩 에이전트, 명령 하나로 로컬 모델에서 Claude Code를 실행하는 무료 로컬 LLM 앱.",
    audience: "채팅과 코딩 에이전트를 갖춘 무료 로컬 LLM 환경을 찾고, 설치 전에 라이선스, 서명, 텔레메트리를 알고 싶은 분.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "turbollm 리뷰",
    targetKeywords: [
      "turbollm",
      "turbollm 리뷰",
      "turbollm 로컬 LLM",
      "turbollm 텔레메트리",
      "turbollm LM Studio 비교"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux",
      "Android"
    ],
    leadAnswerBlock: "**TurboLLM의 강점은 `turbollm launch claude`입니다. [README](https://github.com/mohitsoni48/TurboLLM#readme)에 따르면 명령 하나로 Claude Code를, llama.cpp 등의 엔진이 내 GPU나 CPU에서 돌리는 로컬 모델로 실행합니다.** 무료이며 소스가 공개돼 있고, [개인정보 페이지](https://turbollm.dev/docs/privacy)는 프롬프트와 채팅이 내 컴퓨터에 남는다고 밝히지만 익명 텔레메트리는 기본적으로 켜져 있으며 끌 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "TurboLLM은 채팅을 어딘가로 보내나요?",
        answer: "[개인정보 페이지](https://turbollm.dev/docs/privacy)에 따르면 보내지 않습니다. 프롬프트, 채팅, 파일, 키는 사용자의 기기에 남고 계정도 백엔드도 없습니다. 익명 사용·벤치마크·충돌 텔레메트리는 데스크톱에서 기본으로 켜져 있고 설정이나 옵션으로 끌 수 있으며, Android 앱에는 없다고 합니다. 써 볼 만한 실용적인 이유는, README에 따르면 `turbollm launch claude`로 Claude Code를 로컬 모델에서 실행할 수 있다는 점입니다.",
        bullets: [
          "무료. 소스 공개이며 Functional Source License는 경쟁 제품으로 배포하는 것만 금지합니다.",
          "Windows, macOS(Apple Silicon), Linux, Android. iOS는 지원하지 않습니다.",
          "최신 릴리스: 1.16.8 (2026년 12월 26일 공개)."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "TurboLLM 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "TurboLLM 소개",
        anchor: "what-is-turbollm"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "TurboLLM 설치 및 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "개발사가 밝힌 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 권한",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TurboLLM은 공식 사이트에 따르면 GPU에 맞춰 조정된 llama.cpp 등의 엔진으로 모델을 오프라인에서 실행하는, 1인 개발자의 무료 소스 공개 로컬 LLM 앱입니다."
          },
          {
            type: "plain-terms",
            text: "npx turbollm이나 설치 파일을 실행하면 브라우저 UI가 있는 로컬 서버가 열립니다. 모델을 고르면 앱이 하드웨어에 맞는 엔진 설정을 고릅니다."
          }
        ],
        items: [
          "Claude Code: README에 따르면 `turbollm launch claude`가 로컬 모델로 실행합니다.",
          "최신 릴리스: [1.16.8](https://github.com/mohitsoni48/TurboLLM/releases), 2026년 12월 26일 공개.",
          "라이선스: [FSL-1.1-ALv2](https://turbollm.dev/docs/license), 소스 공개형. 사이트에 따르면 각 릴리스는 출시 2년 뒤 Apache-2.0으로 전환됩니다.",
          "데이터: 개발자에 따르면 채팅은 내 컴퓨터에 남고, 익명 텔레메트리는 설정에서 끌 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 TurboLLM을 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 저장소, 릴리스 페이지, 문서를 바탕으로 하며, 속도에 관한 주장은 개발자의 것으로 검증되지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TurboLLM 설치 전에",
        content: "**설치 전에 서명 경고, 라이선스, 텔레메트리 설정을 확인하세요.**",
        items: [
          "[다운로드 페이지](https://turbollm.dev/download)에 따르면 빌드는 모두 서명이 없습니다. Windows는 SmartScreen 경고를 표시하고, macOS는 안내된 터미널 명령을 실행하기 전까지 앱이 손상되었다고 알립니다.",
          "개인정보 페이지에 따르면 텔레메트리는 기본으로 켜져 있습니다(사용, 벤치마크, 충돌 보고서이며 프롬프트, 파일, 키는 제외). [개인정보 페이지](https://turbollm.dev/docs/privacy)에 따르면 설정의 개인정보 및 텔레메트리에서 끄거나 `--no-telemetry` 옵션으로 실행할 수 있습니다.",
          "라이선스는 [FSL-1.1-ALv2](https://turbollm.dev/docs/license)이며 오픈소스 라이선스가 아닙니다. 공식 사이트에 따르면 경쟁 제품을 배포하는 데 쓸 수 없습니다.",
          "프로젝트는 새롭고 한 사람이 운영합니다. 라이선스 페이지에 따르면 첫 공개 릴리스는 2026년 6월입니다. Android는 얼리 액세스이고 iOS는 지원하지 않습니다."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is-turbollm",
        title: "TurboLLM 소개",
        content: [
          "**TurboLLM은 작업 공간을 갖춘 로컬 실행 환경으로, GPU를 감지해 맞는 엔진을 내려받고, 고른 모델을 불러오며, 채팅, 코딩 에이전트, 루틴, API를 제공합니다.** 공식 사이트에 따르면 llama.cpp, ik_llama.cpp, TurboQuant, KoboldCpp, llamafile, MLX, vLLM, SGLang 또는 커뮤니티 포크를 실행할 수 있습니다.",
          "공식 사이트는 [Mohit Soni](https://github.com/mohitsoni48/TurboLLM)를 작성자이자 단독 유지관리자로 밝힙니다. 공식 사이트에 따르면 Anthropic 호환 API로 Claude Code가 로컬 모델을 쓰게 하는 것이 대표 기능입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Node.js 22 이상이 있으면 npx turbollm을 실행하거나 설치 파일을 받고, Android에서는 Play 스토어를 사용합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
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
        note: "사이트에 따르면 설치 파일은 약 200~250MB이며 모델은 별도입니다."
      },
      setup: {
        id: "setup",
        title: "TurboLLM 설치 및 설정 방법",
        content: [
          "**Node.js 22 이상이 있으면 `npx turbollm`이 가장 빠른 방법입니다.** 순서는 [시작 문서](https://turbollm.dev/docs/getting-started)를 따릅니다."
        ],
        numberedItems: [
          "`node --version`으로 Node.js를 확인합니다. 22 이상이 필요합니다. 설치 후에는 새 터미널을 엽니다.",
          "`npx turbollm`을 실행하거나, `npm install -g turbollm`으로 설치한 뒤 `turbollm`을 실행합니다.",
          "처음부터 텔레메트리 없이 시작하려면 `npx turbollm --no-telemetry`를 사용합니다.",
          "앱이 GPU를 감지해 알맞은 엔진을 내려받고 브라우저에서 `http://127.0.0.1:6996`을 엽니다.",
          "앱 안에서 Hugging Face 모델을 내려받아 불러옵니다.",
          "선택: `turbollm launch claude`로 해당 모델을 사용하는 Claude Code를 시작합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: [
          "**GPU는 권장 사항이지만 필수는 아닙니다. [문서](https://turbollm.dev/docs/getting-started)에 따르면 대신 CPU 빌드가 준비됩니다.**"
        ],
        items: [
          "하드웨어별 엔진: NVIDIA는 CUDA, AMD는 ROCm, Apple은 Metal, Intel은 SYCL, 그 밖에는 Vulkan.",
          "npm 방식은 Windows와 macOS의 x64·arm64, Linux의 x64·arm64(glibc 2.28 이상 또는 musl)를 지원합니다. macOS 설치 파일은 Apple Silicon용입니다.",
          "[다운로드 페이지](https://turbollm.dev/download)에 따르면 Play 스토어 앱은 Android 7.0 이상이 필요하며, iOS는 지원하지 않습니다.",
          "필요한 메모리는 불러오는 모델과 양자화에 따라 달라집니다."
        ]
      },
      features: {
        id: "key-features",
        title: "개발사가 밝힌 기능",
        content: [
          "**각 항목은 웹사이트와 문서에서 가져왔습니다.**"
        ],
        items: [
          "**엔진.** 커뮤니티 포크를 포함한 여덟 가지 엔진을 지원하며 GPU(CUDA, ROCm, Metal, SYCL, Vulkan, CPU)에 맞는 엔진을 준비합니다.",
          "**자동 조정.** 공식 사이트에 따르면 로드 시 벤치마크, 로드 전 VRAM 적합 판정, 모델별로 실측한 초당 토큰 수를 보여 줍니다.",
          "**API.** 같은 포트에서 OpenAI 호환과 Anthropic 호환 엔드포인트, LAN 공유용 API 키, Claude Code를 로컬 모델로 향하게 하는 명령을 제공합니다.",
          "**에이전트와 루틴.** 저장소 폴더에서 작업하는 코딩 에이전트, 편집 가능한 에이전트, 스킬 라이브러리, MCP 서버 목록, 확인을 기다리는 예약 루틴.",
          "**네트워크 내 브라우저 UI.** 공식 사이트에 따르면 같은 네트워크의 휴대폰과 노트북에서 GPU 컴퓨터의 모델을 쓸 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**채팅 외에는 API와 실행 명령이 주된 용도입니다.**"
        ],
        items: [
          "Claude Code로 코딩: `turbollm launch claude`.",
          "다른 코딩 도구: README는 같은 `launch` 명령에 `opencode`, `kilo`, `openclaw`, `hermes`도 언급합니다.",
          "직접 만든 코드: OpenAI 또는 Anthropic 호환 엔드포인트를 호출합니다.",
          "다른 기기: `turbollm --addr 0.0.0.0:6996`으로 네트워크의 휴대폰과 노트북에 화면을 제공합니다. 신뢰할 수 있는 네트워크에서만, API 키와 함께 사용하십시오."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**첫 실행 문제 대부분은 [문제 해결 페이지](https://turbollm.dev/docs/troubleshooting)에 해결책이 있습니다.**"
        ],
        items: [
          "오래된 Node.js 사용: 22 미만은 시작할 때 거부됩니다.",
          "남은 GPU 메모리보다 큰 모델 불러오기: 더 작은 양자화를 고르거나 GPU 오프로드를 낮추거나 다른 GPU 앱을 닫습니다.",
          "`--omit=optional`로 설치하기: 시스템용 네이티브 핵심 패키지가 빠집니다.",
          "포트가 사용 중: `turbollm --port 9000`처럼 다른 포트로 시작합니다.",
          "Linux에서 AppImage에 `chmod +x`를 잊는 것. 일부 배포판은 libfuse2도 필요합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 권한",
        content: [
          "**개발자에 따르면 계정도 백엔드도 없으며 프롬프트, 채팅, 파일, 키는 기기를 떠나지 않습니다.** [개인정보 페이지](https://turbollm.dev/docs/privacy)는 네트워크 사용을 나열합니다. 사용자가 시작하는 엔진과 모델 다운로드, 승인한 도구 호출, 그리고 기본으로 켜진 텔레메트리(사용+벤치마크+충돌 보고서 수준)입니다.",
          "같은 페이지는 Android 앱이 텔레메트리를 끈 채 데몬을 실행한다고 밝힙니다. 또한 이전 베타와 iOS 가입 정보, 기여자 프로그램 지원서는 따로 저장되며 요청 시 삭제된다고 합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "라이선스와 플랫폼은 각 프로젝트의 공식 페이지에서 확인하세요. 나란히 비교 테스트하지는 않았습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "TurboLLM은 무료인가요?",
            a: "네. 공식 사이트에 따르면 무료이며 계정이 필요 없고, 라이선스는 경쟁 제품으로 배포하는 것만 금지합니다."
          },
          {
            q: "TurboLLM은 오픈소스인가요?",
            a: "FSL-1.1-ALv2로 소스가 공개되어 있지만 오픈소스 라이선스는 아닙니다. 라이선스 페이지에 따르면 각 릴리스는 출시 2년 후 Apache-2.0으로 전환됩니다."
          },
          {
            q: "텔레메트리를 끌 수 있나요?",
            a: "네. 개인정보 페이지에 따르면 설정의 개인정보 및 텔레메트리에서 끄거나 --no-telemetry 옵션으로 실행할 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "TurboLLM은 채팅, 코딩 에이전트, OpenAI·Anthropic 호환 API를 한데 모은 무료 로컬 실행 환경을 원하고, Claude Code를 로컬 모델에 빠르게 연결하고 싶은 사용자에게 맞습니다.",
          "유의할 점: 텔레메트리가 기본적으로 켜져 있고, 속도 수치는 개발자의 것이며, 개발자에 따르면 빌드는 서명되지 않았고, 라이선스는 소스 공개형이며, 프로젝트가 신생이고 한 사람이 운영합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[TurboLLM 웹사이트](https://turbollm.dev/) — 기능과 다운로드, 2026년 12월 25일 확인.",
          "[다운로드 페이지](https://turbollm.dev/download) — 플랫폼, 설치 파일, 서명 관련 안내, 2026년 12월 25일 확인.",
          "[개인정보 및 오프라인 문서](https://turbollm.dev/docs/privacy) — 네트워크 사용, 텔레메트리, Android, 2026년 12월 25일 확인.",
          "[라이선스 문서](https://turbollm.dev/docs/license) — FSL-1.1-ALv2 요약, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/mohitsoni48/TurboLLM) — 코드와 README, 2026년 12월 25일 확인.",
          "[릴리스](https://github.com/mohitsoni48/TurboLLM/releases) — 버전 1.16.8, 2027년 1월 1일 확인.",
          "[시작 문서](https://turbollm.dev/docs/getting-started) — 설치와 첫 실행, 2026년 12월 25일 확인.",
          "[Troubleshooting](https://turbollm.dev/docs/troubleshooting) — turbollm.dev, 2027년 1월 1일.",
          "[README](https://github.com/mohitsoni48/TurboLLM#readme) — github.com/mohitsoni48/TurboLLM, 2027년 1월 1일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LM Studio Review](/ko/power-local-llm/lm-studio-review) — 모델 카탈로그를 갖춘 데스크톱 앱.",
          "[Jan Review](/ko/power-local-llm/jan-review) — 오픈소스 채팅 앱.",
          "[Ollama Review](/ko/power-local-llm/ollama-review) — 명령줄 모델 실행기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
