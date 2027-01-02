// OpenJet Review (L-Forster/open-jet) — slug openjet-review
// Sources read 2026-12-25, no hands-on testing: openjet.dev (home incl. benchmark footnotes, FAQ; robots.txt read first, no AI-agent bar),
// github.com/L-Forster/open-jet (README, docs/getting-started.md, Releases v0.5.6 / v0.5.5, Issues), pypi.org/project/open-jet.
// No dollar prices in the text (rented-GPU hourly prices are set by the rental providers and are not quoted), so no currency localisation.
// No privacy policy or imprint found (openjet.dev/privacy is a 404) -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://www.openjet.dev/",
    nugget: {
      angle: "one local model server for several coding tools",
      fact: "Per the maker, openjet serve exposes a local model to Claude Code, Codex, OpenCode and OpenClaw, with openjet setup choosing the model for the hardware.",
      sourceUrl: "https://www.openjet.dev/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OpenJet Review: One Local Model Server for Claude Code and Codex",
    seoTitle: "OpenJet Review: Local Models for Claude Code, Codex",
    intro: "[OpenJet](https://www.openjet.dev/) is an AGPL-3.0 coding agent and local model server for the terminal and for Python projects. Version 0.5.6 was published on 25 November 2026. This review reflects the official site, the [repository](https://github.com/L-Forster/open-jet), its documentation and the PyPI listing.",
    metaDescription: "OpenJet review: one free local model server for Claude Code, Codex, OpenCode and OpenClaw. Setup steps, GPU and driver needs, cloud mode and limits.",
    twitterDescription: "OpenJet review: one free local model server for Claude Code, Codex, OpenCode and OpenClaw. Setup steps, GPU and driver needs, cloud mode and limits.",
    audience: "Developers with an NVIDIA GPU who want to know what OpenJet needs, what it costs, how it installs and which speed claims the sources leave unconfirmed.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet review",
    targetKeywords: [
      "openjet review",
      "open-jet",
      "openjet llama.cpp speed",
      "openjet claude code local",
      "local coding agent rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet sets up a local coding model and serves it to Claude Code, Codex, OpenCode and OpenClaw from one free, AGPL-3.0 server.** **The maker’s “2× faster than llama.cpp” figure is a single measurement by the maker on an RTX 3090 with the Linux engine; other hardware runs on llama.cpp.**",
    quickAnswerTop: {
      en: {
        question: "Can OpenJet serve a local model to Claude Code?",
        answer: "Yes, per the [official site](https://www.openjet.dev/): `openjet setup` picks a model for your hardware, `openjet serve` runs it and `openjet connect claude-code` prints the settings. The faster custom engines need Linux with an NVIDIA card.",
        bullets: [
          "Installs with pipx, then openjet setup picks a model for your hardware.",
          "Local inference and the terminal agent work offline after setup, per the maker.",
          "Open source under AGPL-3.0; no API subscription is needed for local models."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "What Is OpenJet?",
        anchor: "what-is-openjet"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up OpenJet",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Features in the Project's Documentation",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Cloud Mode",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "OpenJet is a free terminal coding agent that sets up a local model and can also serve it to Claude Code, Codex, OpenCode and OpenClaw."
          },
          {
            type: "plain-terms",
            text: "You install it with pipx, let openjet setup pick a model for your hardware, and then code with its own agent or point another tool at its local server."
          }
        ],
        items: [
          "Maintenance: version 0.5.6 was published on 25 November 2026 on GitHub and PyPI.",
          "License: AGPL-3.0 open source; local models need no API subscription, per the site.",
          "Engine: custom NVIDIA engines under Linux (24 GB for Qwen3.8-27B, 6 to 12 GB for Inkling 2 Mini); everything else runs through llama.cpp.",
          "Cloud option: the Slipstream mode sends content to a cloud model and needs a connection."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on project sources only. PromptQuorum has not installed, run or benchmarked OpenJet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenJet",
        content: "**The 2× speed headline holds for one model on one kind of machine, so check your hardware first.**",
        items: [
          "What the headline leaves out: per the [official site](https://www.openjet.dev/), the 121.2 versus 60.7 tokens per second result is one conversation on an RTX 3090 with a 106K-token context. OpenJet was measured on 17 November and llama.cpp on 29 October, and the file-review prompt differs slightly between the runs.",
          "Hardware limit: per the [README](https://github.com/L-Forster/open-jet), the Qwen3.8-27B engine needs Linux and 24 GB or more of NVIDIA memory, and a separate Inkling 2 Mini engine covers 6 to 12 GB cards; Apple silicon, Windows and CPU-only systems use llama.cpp.",
          "Be careful: per the README, results for smaller cards were simulated by capping the engine's memory, and its community benchmark table is empty. The Slipstream mode sends content to a cloud model, and the site's rented-GPU deploy links carry referral parameters.",
          "Known problem: one of the two open [issues](https://github.com/L-Forster/open-jet/issues) reports a tool-calling failure with the Q5_K_M variant of the Qwen3.8-27B engine (a user report, opened 9 November 2026).",
          "Alternatives: [OpenCode](/power-local-llm/opencode-review), [Aider](/power-local-llm/aider-review) or [Crush](/power-local-llm/crush-review) if you want a coding agent without a custom engine."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "What Is OpenJet?",
        content: [
          "**OpenJet is a Python package and command-line tool that sets up a local coding model, runs its own terminal coding agent and can serve the model to other coding tools.** The GitHub description calls it \"An offline coding agent for local models\"; the code is published as [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Per the site, `openjet setup` finds your GPU and downloads a model and OpenJet's prebuilt engine. `openjet serve` then exposes the model through the Anthropic Messages API for Claude Code, the OpenAI Responses API for Codex and Chat Completions for OpenCode and OpenClaw, and `openjet connect` prints the settings for each. `openjet project` bundles a model into your own app at build time and calls it through a Python SDK."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**OpenJet installs with one command from PyPI; the site lists no desktop installer.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Terminal agent",
            "How to get it": "`pipx install open-jet`, then `openjet setup` and `openjet`"
          },
          {
            Option: "Inside an app",
            "How to get it": "`pip install open-jet`, then `openjet project` in your project folder"
          },
          {
            Option: "Website",
            "How to get it": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            Option: "Documentation",
            "How to get it": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "No privacy policy found on the site"
          },
          {
            Option: "Source code",
            "How to get it": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "Version 0.5.6 was published on 25 November 2026 (PyPI and GitHub Releases). The README shows `pip install open-jet`; the site shows `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "Set Up OpenJet",
        content: [
          "**Install with pipx, let setup choose, then connect your tool.**"
        ],
        numberedItems: [
          "Run `pipx install open-jet`, or the one-line installer `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh` after reading the script.",
          "Run `openjet setup` to detect the GPU and download a model and engine.",
          "Run `openjet` for the built-in agent, or `openjet serve` to start the server.",
          "Run `openjet connect claude-code`, `codex`, `opencode` or `openclaw` and paste the settings."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The fast custom engines need Linux and an NVIDIA card; everything else uses llama.cpp.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Custom engine",
            "What the sources say": "Qwen3.8-27B: Linux, NVIDIA RTX 30/40/50, 24 GB VRAM or more. Driver: 580+ (CUDA 13.2) in the README, CUDA 12.8 on the website"
          },
          {
            Item: "Other hardware",
            "What the sources say": "Best model that fits, run through llama.cpp"
          },
          {
            Item: "Smaller cards",
            "What the sources say": "Inkling 2 Mini engine: 6 to 12 GB NVIDIA cards on Linux with 16 GB RAM or more"
          },
          {
            Item: "Python",
            "What the sources say": "3.10 or newer (PyPI)"
          },
          {
            Item: "Internet",
            "What the sources say": "Needed for setup downloads; offline afterwards, per the site"
          },
          {
            Item: "Benchmark context",
            "What the sources say": "98K and 106K tokens"
          }
        ],
        note: "The [install guide](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) says Windows builds of the engine are in progress; until they are released, Windows uses llama.cpp. The README and website state different driver versions, so install a current driver."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**24 GB NVIDIA, Linux:** Qwen3.8-27B on the OpenJet engine, Q4_K_M by default.",
          "**6 to 12 GB NVIDIA, Linux:** Inkling 2 Mini engine; the README says these card results were simulated by capping memory.",
          "**Other hardware:** GGUF models through llama.cpp, or an OpenAI-compatible server such as Ollama or LM Studio.",
          "**Context:** about 120K tokens by default, up to about 234K with `openjet setup --long-context`, per the [install guide](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Claude Code or Codex.** Keep the tool you know and point it at the local server.",
          "**Terminal agent.** Run `openjet` in a project folder and approve shell commands.",
          "**Own app.** Use `openjet project` to bundle a model and call it from Python."
        ]
      },
      features: {
        id: "key-features",
        title: "Features in the Project's Documentation",
        content: [
          "**Each point comes from the site or the documentation.**"
        ],
        items: [
          "**Own coding agent.** A terminal agent that runs shell commands with approval, per the getting-started guide; how approval works is not detailed there.",
          "**Local server.** `openjet serve` serves the model to Claude Code, Codex, OpenCode and OpenClaw.",
          "**Other models.** Runs other GGUF models through llama.cpp or connects to OpenAI-compatible servers such as Ollama and LM Studio; the engine's speed results apply only to its supported Qwen3.8-27B setup.",
          "**Slipstream.** A cloud model (Codex or OpenRouter, per the site) plans and reviews while the local model edits and tests; cloud-routed content leaves your machine.",
          "**Python SDK.** `openjet project` chooses and bundles a model at build time; the SDK never downloads a model at runtime."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Cloud Mode",
        content: [
          "**Local inference and the terminal agent work offline once the model and runtime are installed, per the site; setup itself downloads the engine and model.** Slipstream or any other cloud model sends content to the provider you pick, and the site says cloud-routed content leaves your machine.",
          "The [install guide](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) says `openjet setup` downloads a prebuilt engine bundle from the project’s GitHub releases. OpenJet also has anonymous telemetry that is opt-in: per the [telemetry document](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md) it is off by default, the app asks on first run, and with consent it sends install and session ids, hardware, model and performance data and tool names to the project’s collector, not prompt text or file paths. `/telemetry off` turns it off again. No privacy policy page was found on the site."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements; check network traffic and command approval yourself before using private code."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Old NVIDIA driver:** update it; if the engine cannot be installed, setup says why and uses llama.cpp.",
          "**Building from source:** compiling needs nvcc and about 22 GiB of RAM; the prebuilt bundle avoids that.",
          "**Q5_K_M variant:** a [user report](https://github.com/L-Forster/open-jet/issues/32) of 9 November 2026 describes failing tool calls."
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
            App: "[OpenCode](/power-local-llm/opencode-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Terminal and desktop coding agent under the MIT license"
          },
          {
            App: "[Aider](/power-local-llm/aider-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Terminal pair programmer with multi-file git-native diffs"
          },
          {
            App: "[Crush](/power-local-llm/crush-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / FSL-1.1-MIT",
            "Key difference": "Terminal coding agent for local or cloud models, source-available"
          }
        ],
        note: "Check current license and platforms on each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does OpenJet work with Claude Code?",
            a: "Per the site, yes: `openjet serve` exposes the Anthropic Messages API, and `openjet connect` prints the settings to paste into Claude Code."
          },
          {
            q: "Is OpenJet free?",
            a: "The software is open source under AGPL-3.0 and local models need no API subscription, per the site; you supply the hardware. Cloud models used through Slipstream may need a subscription or credits from your provider, and rented GPUs are billed by the rental provider."
          },
          {
            q: "Can I run it on a Mac or a Windows PC?",
            a: "Yes, through llama.cpp: the README sends Apple silicon, Windows and CPU-only systems there via `openjet setup`. The custom speed engines are for Linux with an NVIDIA card."
          },
          {
            q: "Who makes OpenJet?",
            a: "The repository is published under the GitHub account L-Forster; the site names no company, lists no contact address and links only Discord and GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenJet suits developers who want a local coding model, an agent and a server for other coding tools in one package, most of all on Linux with a 24 GB NVIDIA card. Its headline speed is the maker’s own single-GPU result, and elsewhere it falls back to llama.cpp, so check your hardware first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OpenJet website](https://www.openjet.dev/) — claims, hardware, benchmark footnotes and FAQ, read 1 January 2027.",
          "[OpenJet repository](https://github.com/L-Forster/open-jet) — README, license and install steps, read 1 January 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — install modes and approval, read 25 December 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 of 25 November 2026 and v0.5.5 notes, read 1 January 2027.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — version 0.5.6, Python 3.10 or newer, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenCode Review](/power-local-llm/opencode-review) — an MIT-licensed terminal coding agent.",
          "[Aider Review](/power-local-llm/aider-review) — a terminal pair programmer.",
          "[Crush Review](/power-local-llm/crush-review) — a terminal agent with a source-available license.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OpenJet Review: One Local Model Server for Claude Code and Codex",
      description: "OpenJet review: one free local model server for Claude Code, Codex, OpenCode and OpenClaw. Setup steps, GPU and driver needs, cloud mode and limits.",
      url: "https://www.promptquorum.com/power-local-llm/openjet-review",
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
          name: "OpenJet"
        },
        {
          "@type": "Thing",
          name: "Local AI coding agents"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openjet-review"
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
          name: "OpenJet Review",
          item: "https://www.promptquorum.com/power-local-llm/openjet-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "OpenJet Rezension: Ein lokaler Modellserver für Claude Code",
    seoTitle: "OpenJet Rezension: lokale Modelle für Claude Code",
    intro: "[OpenJet](https://www.openjet.dev/) ist ein Coding-Agent und lokaler Modellserver unter AGPL-3.0 für Terminal und Python-Projekte. Version 0.5.6 erschien am 25. November 2026. Diese Rezension stützt sich auf die offizielle Website, das [Repository](https://github.com/L-Forster/open-jet), die Dokumentation und den PyPI-Eintrag.",
    metaDescription: "OpenJet Rezension: ein freier lokaler Modellserver für Claude Code, Codex, OpenCode und OpenClaw. Einrichtung, GPU und Treiber, Cloud-Modus und Grenzen.",
    twitterDescription: "OpenJet Rezension: ein freier lokaler Modellserver für Claude Code, Codex, OpenCode und OpenClaw. Einrichtung, GPU und Treiber, Cloud-Modus und Grenzen.",
    audience: "Entwickler mit NVIDIA-Grafikkarte, die wissen wollen, was OpenJet braucht, was es kostet, wie es sich installiert und welche Tempoangaben die Quellen offenlassen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet erfahrungen",
    targetKeywords: [
      "openjet test",
      "open-jet",
      "openjet llama.cpp geschwindigkeit",
      "openjet claude code lokal",
      "lokaler coding agent rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet richtet ein lokales Coding-Modell ein und stellt es Claude Code, Codex, OpenCode und OpenClaw über einen freien Server unter AGPL-3.0 bereit.** **Der Wert „2× schneller als llama.cpp“ ist eine eigene Messung des Herstellers auf einer RTX 3090 mit der Linux-Engine; andere Hardware läuft über llama.cpp.**",
    quickAnswerTop: {
      de: {
        question: "Kann OpenJet Claude Code ein lokales Modell bereitstellen?",
        answer: "Ja, laut [offizieller Website](https://www.openjet.dev/): `openjet setup` wählt ein Modell für Ihre Hardware, `openjet serve` startet es und `openjet connect claude-code` zeigt die Einstellungen. Die schnelleren eigenen Engines brauchen Linux mit NVIDIA-Karte.",
        bullets: [
          "Installation per pipx; openjet setup wählt danach ein Modell für Ihre Hardware.",
          "Lokale Inferenz und der Terminal-Agent laufen nach dem Setup laut Hersteller offline.",
          "Open Source unter AGPL-3.0; für lokale Modelle ist kein API-Abo nötig."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "Was ist OpenJet?",
        anchor: "what-is-openjet"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "OpenJet einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützte lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen laut Projektdokumentation",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Cloud-Modus",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "OpenJet ist ein kostenloser Coding-Agent im Terminal, der ein lokales Modell einrichtet und es auch an Claude Code, Codex, OpenCode und OpenClaw ausliefern kann."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es per pipx, lassen openjet setup ein Modell für Ihre Hardware wählen und programmieren dann mit dem eigenen Agenten oder richten ein anderes Werkzeug auf den lokalen Server."
          }
        ],
        items: [
          "Wartung: Version 0.5.6 erschien am 25. November 2026 auf GitHub und PyPI.",
          "Lizenz: Open Source unter AGPL-3.0; für lokale Modelle ist laut Website kein API-Abo nötig.",
          "Engine: eigene NVIDIA-Engines unter Linux (24 GB für Qwen3.8-27B, 6 bis 12 GB für Inkling 2 Mini); alles andere läuft über llama.cpp.",
          "Cloud-Option: Der Slipstream-Modus schickt Inhalte an ein Cloud-Modell und braucht eine Verbindung."
        ],
        callouts: [
          {
            type: "note",
            text: "Nur auf Projektquellen gestützt. PromptQuorum hat OpenJet weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OpenJet",
        content: "**Die 2×-Schlagzeile gilt für ein Modell auf einer bestimmten Art Rechner; prüfen Sie daher zuerst Ihre Hardware.**",
        items: [
          "Was die Schlagzeile weglässt: Laut [offizieller Website](https://www.openjet.dev/) ist das Ergebnis 121,2 gegenüber 60,7 Token pro Sekunde eine einzelne Unterhaltung auf einer RTX 3090 mit 106K-Token-Kontext. OpenJet wurde am 17. November gemessen, llama.cpp am 29. Oktober, und der Prompt zur Dateiprüfung unterscheidet sich zwischen den Läufen leicht.",
          "Hardwaregrenze: Laut [README](https://github.com/L-Forster/open-jet) braucht die Qwen3.8-27B-Engine Linux und mindestens 24 GB NVIDIA-Speicher; eine eigene Inkling-2-Mini-Engine deckt Karten mit 6 bis 12 GB ab. Apple Silicon, Windows und reine CPU-Systeme nutzen llama.cpp.",
          "Vorsicht: Laut README wurden die Ergebnisse für kleinere Karten simuliert, indem der Speicher der Engine begrenzt wurde; die Tabelle mit Community-Benchmarks ist leer. Der Slipstream-Modus sendet Inhalte an ein Cloud-Modell, und die Deploy-Links der Website für gemietete GPUs enthalten Empfehlungsparameter.",
          "Bekanntes Problem: Eines der zwei offenen [Issues](https://github.com/L-Forster/open-jet/issues) meldet einen Fehler beim Werkzeugaufruf mit der Q5_K_M-Variante der Qwen3.8-27B-Engine (Nutzerbericht, eröffnet am 9. November 2026).",
          "Alternativen: [OpenCode](/de/power-local-llm/opencode-review), [Aider](/de/power-local-llm/aider-review) oder [Crush](/de/power-local-llm/crush-review), wenn Sie einen Coding-Agenten ohne eigene Engine wollen."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "Was ist OpenJet?",
        content: [
          "**OpenJet ist ein Python-Paket und Kommandozeilenwerkzeug, das ein lokales Coding-Modell einrichtet, einen eigenen Terminal-Coding-Agenten ausführt und das Modell anderen Coding-Werkzeugen bereitstellen kann.** Die GitHub-Beschreibung nennt es „An offline coding agent for local models“; der Code liegt unter [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Laut Website erkennt `openjet setup` Ihre GPU und lädt ein Modell sowie die vorgebaute Engine von OpenJet herunter. `openjet serve` stellt das Modell dann über die Anthropic Messages API für Claude Code, die OpenAI Responses API für Codex und Chat Completions für OpenCode und OpenClaw bereit; `openjet connect` zeigt die jeweiligen Einstellungen an. `openjet project` bindet ein Modell beim Build in Ihre eigene App ein und spricht es über ein Python-SDK an."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**OpenJet wird mit einem Befehl von PyPI installiert; die Website nennt keinen Desktop-Installer.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Terminal-Agent",
            Bezug: "`pipx install open-jet`, danach `openjet setup` und `openjet`"
          },
          {
            Option: "In einer App",
            Bezug: "`pip install open-jet`, danach `openjet project` im Projektordner"
          },
          {
            Option: "Website",
            Bezug: "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            Option: "Dokumentation",
            Bezug: "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "Auf der Website keine Datenschutzerklärung gefunden"
          },
          {
            Option: "Quellcode",
            Bezug: "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "Version 0.5.6 erschien am 25. November 2026 (PyPI und GitHub Releases). Die README zeigt `pip install open-jet`, die Website `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "OpenJet einrichten",
        content: [
          "**Mit pipx installieren, setup wählen lassen, Werkzeug verbinden.**"
        ],
        numberedItems: [
          "`pipx install open-jet` ausführen oder nach Prüfung des Skripts den Einzeiler `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`.",
          "`openjet setup` erkennt die GPU und lädt Modell und Engine.",
          "`openjet` startet den eigenen Agenten, `openjet serve` den Server.",
          "`openjet connect claude-code`, `codex`, `opencode` oder `openclaw` ausführen und Einstellungen einfügen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Die schnellen eigenen Engines brauchen Linux und eine NVIDIA-Karte; alles andere läuft über llama.cpp.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Eigene Engine",
            "Angaben der Quellen": "Qwen3.8-27B: Linux, NVIDIA RTX 30/40/50, ab 24 GB VRAM. Treiber: 580+ (CUDA 13.2) laut README, CUDA 12.8 laut Website"
          },
          {
            Punkt: "Andere Hardware",
            "Angaben der Quellen": "Bestes passendes Modell über llama.cpp"
          },
          {
            Punkt: "Kleinere Karten",
            "Angaben der Quellen": "Inkling-2-Mini-Engine: NVIDIA-Karten mit 6 bis 12 GB unter Linux mit mindestens 16 GB RAM"
          },
          {
            Punkt: "Python",
            "Angaben der Quellen": "3.10 oder neuer (PyPI)"
          },
          {
            Punkt: "Internet",
            "Angaben der Quellen": "Für Downloads beim Setup nötig; danach offline, laut Website"
          },
          {
            Punkt: "Kontext im Benchmark",
            "Angaben der Quellen": "98K und 106K Token"
          }
        ],
        note: "Laut [Installationsanleitung](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) sind Windows-Builds der Engine in Arbeit; bis dahin nutzt Windows llama.cpp. README und Website nennen unterschiedliche Treiberversionen, installieren Sie also einen aktuellen Treiber."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützte lokale Modelle",
        items: [
          "**24-GB-NVIDIA, Linux:** Qwen3.8-27B auf der OpenJet-Engine, standardmäßig Q4_K_M.",
          "**6 bis 12 GB NVIDIA, Linux:** Inkling-2-Mini-Engine; laut README wurden diese Werte durch Speicherbegrenzung simuliert.",
          "**Andere Hardware:** GGUF-Modelle über llama.cpp oder ein OpenAI-kompatibler Server wie Ollama oder LM Studio.",
          "**Kontext:** standardmäßig etwa 120K Token, mit `openjet setup --long-context` bis etwa 234K, laut [Installationsanleitung](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Claude Code oder Codex.** Das gewohnte Werkzeug behalten und auf den lokalen Server richten.",
          "**Terminal-Agent.** `openjet` im Projektordner starten und Shell-Befehle freigeben.",
          "**Eigene App.** Mit `openjet project` ein Modell bündeln und aus Python aufrufen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Projektdokumentation",
        content: [
          "**Jeder Punkt stammt von der Website oder aus der Dokumentation.**"
        ],
        items: [
          "**Eigener Coding-Agent.** Ein Terminal-Agent, der Shell-Befehle laut Einstiegsanleitung nur mit Freigabe ausführt; wie die Freigabe funktioniert, steht dort nicht.",
          "**Lokaler Server.** `openjet serve` stellt das Modell für Claude Code, Codex, OpenCode und OpenClaw bereit.",
          "**Andere Modelle.** Führt weitere GGUF-Modelle über llama.cpp aus oder verbindet sich mit OpenAI-kompatiblen Servern wie Ollama und LM Studio; die Tempoergebnisse der Engine gelten nur für das unterstützte Qwen3.8-27B-Setup.",
          "**Slipstream.** Ein Cloud-Modell (laut Website Codex oder OpenRouter) plant und prüft, während das lokale Modell bearbeitet und testet; über die Cloud geleitete Inhalte verlassen Ihren Rechner.",
          "**Python-SDK.** `openjet project` wählt beim Build ein Modell und bündelt es; das SDK lädt zur Laufzeit nie ein Modell herunter."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Cloud-Modus",
        content: [
          "**Lokale Inferenz und der Terminal-Agent laufen laut Website offline, sobald Modell und Laufzeit installiert sind; das Setup selbst lädt Engine und Modell herunter.** Slipstream oder ein anderes Cloud-Modell sendet Inhalte an den von Ihnen gewählten Anbieter, und laut Website verlassen über die Cloud geleitete Inhalte Ihren Rechner.",
          "Laut [Installationsanleitung](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) lädt `openjet setup` ein vorgebautes Engine-Paket aus den GitHub-Releases des Projekts. OpenJet hat außerdem eine anonyme Telemetrie zum Zustimmen: Laut [Telemetrie-Dokument](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md) ist sie standardmäßig aus, die App fragt beim ersten Start, und mit Zustimmung sendet sie Installations- und Sitzungskennung, Hardware-, Modell- und Leistungsdaten sowie Werkzeugnamen an den Sammelserver des Projekts, keinen Prompt-Text und keine Dateipfade. `/telemetry off` schaltet sie wieder aus. Eine Datenschutzerklärung wurde auf der Website nicht gefunden."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Herstellers; prüfen Sie Netzverkehr und Befehlsfreigabe selbst, bevor Sie privaten Code verwenden."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Alter NVIDIA-Treiber:** aktualisieren; lässt sich die Engine nicht installieren, nennt setup den Grund und nutzt llama.cpp.",
          "**Selbst kompilieren:** braucht nvcc und etwa 22 GiB RAM; das fertige Paket vermeidet das.",
          "**Q5_K_M-Variante:** Ein [Nutzerbericht](https://github.com/L-Forster/open-jet/issues/32) vom 9. November 2026 beschreibt fehlschlagende Tool-Aufrufe."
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
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Terminal- und Desktop-Coding-Agent unter MIT-Lizenz"
          },
          {
            App: "[Aider](/de/power-local-llm/aider-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Pair-Programmer im Terminal mit git-nativen Diffs über mehrere Dateien"
          },
          {
            App: "[Crush](/de/power-local-llm/crush-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / FSL-1.1-MIT",
            "Wichtigster Unterschied": "Terminal-Coding-Agent für lokale oder Cloud-Modelle, quelloffen einsehbar"
          }
        ],
        note: "Aktuelle Lizenz und Plattformen bitte auf der Seite des jeweiligen Projekts prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert OpenJet mit Claude Code?",
            a: "Laut Website ja: `openjet serve` stellt die Anthropic Messages API bereit, und `openjet connect` zeigt die Einstellungen für Claude Code."
          },
          {
            q: "Ist OpenJet kostenlos?",
            a: "Die Software ist Open Source unter AGPL-3.0, und lokale Modelle brauchen laut Website kein API-Abo; die Hardware stellen Sie. Cloud-Modelle über Slipstream können ein Abo oder Guthaben beim Anbieter erfordern, gemietete GPUs rechnet der Vermieter ab."
          },
          {
            q: "Läuft es auf einem Mac oder Windows-PC?",
            a: "Ja, über llama.cpp: Das README schickt Apple Silicon, Windows und reine CPU-Systeme mit `openjet setup` dorthin. Die eigenen schnellen Engines sind für Linux mit NVIDIA-Karte."
          },
          {
            q: "Wer steckt hinter OpenJet?",
            a: "Das Repository liegt unter dem GitHub-Konto L-Forster; die Website nennt keine Firma, keine Kontaktadresse und verlinkt nur Discord und GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenJet passt zu Entwicklern, die lokales Coding-Modell, Agent und Server für andere Coding-Werkzeuge in einem Paket wollen, vor allem unter Linux mit 24-GB-NVIDIA-Karte. Die Kopfzeilen-Geschwindigkeit ist ein eigenes Ergebnis des Herstellers auf einer GPU, sonst greift llama.cpp; prüfen Sie zuerst Ihre Hardware."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[OpenJet-Website](https://www.openjet.dev/) — Aussagen, Hardware, Benchmark-Fußnoten und FAQ, gelesen am 1. Januar 2027.",
          "[OpenJet-Repository](https://github.com/L-Forster/open-jet) — README, Lizenz und Installation, gelesen am 1. Januar 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — Installationsarten und Freigabe, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 vom 25. November 2026 und Notizen zu v0.5.5, gelesen am 1. Januar 2027.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — Version 0.5.6, Python 3.10 oder neuer, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenCode Review](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent unter MIT-Lizenz.",
          "[Aider Review](/de/power-local-llm/aider-review) — ein Pair-Programmer im Terminal.",
          "[Crush Review](/de/power-local-llm/crush-review) — ein Terminal-Agent mit quelloffen einsehbarer Lizenz.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis OpenJet : un serveur de modèle local pour Claude Code",
    seoTitle: "Avis OpenJet : modèles locaux pour Claude Code",
    intro: "[OpenJet](https://www.openjet.dev/) est un agent de code et un serveur de modèle local sous AGPL-3.0, pour le terminal et les projets Python. La version 0.5.6 a été publiée le 25 novembre 2026. Cet avis s’appuie sur le site officiel, le [dépôt](https://github.com/L-Forster/open-jet), sa documentation et la page PyPI.",
    metaDescription: "Avis OpenJet : un serveur de modèle local gratuit pour Claude Code, Codex, OpenCode et OpenClaw. Installation, GPU et pilote, mode cloud et limites.",
    twitterDescription: "Avis OpenJet : un serveur de modèle local gratuit pour Claude Code, Codex, OpenCode et OpenClaw. Installation, GPU et pilote, mode cloud et limites.",
    audience: "Développeurs avec une carte NVIDIA qui veulent savoir ce qu'exige OpenJet, son prix, son installation et les vitesses que les sources ne confirment pas.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet avis",
    targetKeywords: [
      "openjet avis",
      "open-jet",
      "openjet llama.cpp vitesse",
      "openjet claude code local",
      "agent de code local rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet installe un modèle de code local et le sert à Claude Code, Codex, OpenCode et OpenClaw depuis un seul serveur gratuit sous AGPL-3.0.** **Le chiffre « 2× plus rapide que llama.cpp » est une mesure de l’éditeur sur une RTX 3090 avec le moteur Linux ; le reste du matériel passe par llama.cpp.**",
    quickAnswerTop: {
      fr: {
        question: "OpenJet peut-il servir un modèle local à Claude Code ?",
        answer: "Oui, selon le [site officiel](https://www.openjet.dev/) : `openjet setup` choisit un modèle pour votre matériel, `openjet serve` le lance et `openjet connect claude-code` affiche les réglages. Les moteurs rapides maison demandent Linux et une carte NVIDIA.",
        bullets: [
          "Installation avec pipx, puis openjet setup choisit un modèle adapté à votre matériel.",
          "Inférence locale et agent de terminal fonctionnent hors ligne après l'installation, selon le créateur.",
          "Open source sous AGPL-3.0 ; aucun abonnement API n'est requis pour les modèles locaux."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’OpenJet ?",
        anchor: "what-is-openjet"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer OpenJet",
        anchor: "setup"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions décrites dans la documentation",
        anchor: "key-features"
      },
      {
        label: "Flux de données et mode cloud",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "OpenJet est un agent de code gratuit pour le terminal qui installe un modèle local et peut aussi le servir à Claude Code, Codex, OpenCode et OpenClaw."
          },
          {
            type: "plain-terms",
            text: "Vous l'installez avec pipx, openjet setup choisit un modèle pour votre matériel, puis vous codez avec son agent ou vous pointez un autre outil vers son serveur local."
          }
        ],
        items: [
          "Maintenance : la version 0.5.6 a été publiée le 25 novembre 2026 sur GitHub et PyPI.",
          "Licence : open source AGPL-3.0 ; les modèles locaux n'exigent aucun abonnement API, selon le site.",
          "Moteur : moteurs NVIDIA maison sous Linux (24 Go pour Qwen3.8-27B, 6 à 12 Go pour Inkling 2 Mini) ; tout le reste passe par llama.cpp.",
          "Option cloud : le mode Slipstream envoie du contenu à un modèle cloud et exige une connexion."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé uniquement sur les sources du projet. PromptQuorum n'a ni installé, ni exécuté, ni mesuré OpenJet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OpenJet",
        content: "**Le titre « 2× » vaut pour un modèle sur un type de machine précis : vérifiez d'abord votre matériel.**",
        items: [
          "Ce que le titre omet : selon le [site officiel](https://www.openjet.dev/), le résultat de 121,2 contre 60,7 jetons par seconde vient d'une seule conversation sur une RTX 3090 avec 106K jetons de contexte. OpenJet a été mesuré le 17 novembre, llama.cpp le 29 octobre, et le prompt de revue de fichier diffère légèrement entre les deux essais.",
          "Limite matérielle : selon le [README](https://github.com/L-Forster/open-jet), le moteur Qwen3.8-27B demande Linux et au moins 24 Go de mémoire NVIDIA, et un moteur Inkling 2 Mini couvre les cartes de 6 à 12 Go ; Apple silicon, Windows et les systèmes sans GPU utilisent llama.cpp.",
          "Prudence : selon le README, les résultats pour les petites cartes ont été simulés en plafonnant la mémoire du moteur, et son tableau de benchmarks communautaires est vide. Le mode Slipstream envoie du contenu à un modèle cloud, et les liens de déploiement du site pour GPU loués portent des paramètres de parrainage.",
          "Problème connu : l'une des deux [issues](https://github.com/L-Forster/open-jet/issues) ouvertes signale un échec d'appel d'outil avec la variante Q5_K_M du moteur Qwen3.8-27B (rapport d'utilisateur, ouvert le 9 novembre 2026).",
          "Alternatives : [OpenCode](/fr/power-local-llm/opencode-review), [Aider](/fr/power-local-llm/aider-review) ou [Crush](/fr/power-local-llm/crush-review) si vous voulez un agent de code sans moteur maison."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "Qu’est-ce qu’OpenJet ?",
        content: [
          "**OpenJet est un paquet Python et un outil en ligne de commande qui installe un modèle de code local, exécute son propre agent de code en terminal et peut servir le modèle à d'autres outils de code.** La description GitHub parle d'« An offline coding agent for local models » ; le code est publié sous [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Selon le site, `openjet setup` détecte votre GPU puis télécharge un modèle et le moteur précompilé d'OpenJet. `openjet serve` expose ensuite le modèle via l'API Anthropic Messages pour Claude Code, l'API OpenAI Responses pour Codex et Chat Completions pour OpenCode et OpenClaw ; `openjet connect` affiche les réglages de chacun. `openjet project` intègre un modèle à votre application lors du build et l'appelle via un SDK Python."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**OpenJet s'installe avec une commande depuis PyPI ; le site ne propose pas d'installateur de bureau.**"
        ],
        columns: [
          "Option",
          "Accès"
        ],
        rows: [
          {
            Option: "Agent de terminal",
            "Accès": "`pipx install open-jet`, puis `openjet setup` et `openjet`"
          },
          {
            Option: "Dans une application",
            "Accès": "`pip install open-jet`, puis `openjet project` dans le dossier du projet"
          },
          {
            Option: "Site web",
            "Accès": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            Option: "Documentation",
            "Accès": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            Option: "Politique de confidentialité",
            "Accès": "Aucune politique de confidentialité trouvée sur le site"
          },
          {
            Option: "Code source",
            "Accès": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "La version 0.5.6 a été publiée le 25 novembre 2026 (PyPI et GitHub Releases). Le README indique `pip install open-jet`, le site `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "Installer OpenJet",
        content: [
          "**Installez avec pipx, laissez setup choisir, puis reliez votre outil.**"
        ],
        numberedItems: [
          "Lancez `pipx install open-jet`, ou la commande `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh` après avoir lu le script.",
          "`openjet setup` détecte le GPU et télécharge modèle et moteur.",
          "`openjet` lance l’agent intégré, `openjet serve` le serveur.",
          "Exécutez `openjet connect claude-code`, `codex`, `opencode` ou `openclaw` et collez les réglages."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Les moteurs rapides maison demandent Linux et une carte NVIDIA ; tout le reste passe par llama.cpp.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Moteur maison",
            "Ce que disent les sources": "Qwen3.8-27B : Linux, NVIDIA RTX 30/40/50, 24 Go de VRAM ou plus. Pilote : 580+ (CUDA 13.2) dans le README, CUDA 12.8 sur le site"
          },
          {
            "Élément": "Autre matériel",
            "Ce que disent les sources": "Meilleur modèle possible via llama.cpp"
          },
          {
            "Élément": "Cartes plus petites",
            "Ce que disent les sources": "Moteur Inkling 2 Mini : cartes NVIDIA de 6 à 12 Go sous Linux avec 16 Go de RAM ou plus"
          },
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.10 ou plus récent (PyPI)"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Requis pour les téléchargements à l'installation ; hors ligne ensuite, selon le site"
          },
          {
            "Élément": "Contexte des benchmarks",
            "Ce que disent les sources": "98K et 106K jetons"
          }
        ],
        note: "Selon le [guide d’installation](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), les versions Windows du moteur sont en préparation ; d’ici là, Windows utilise llama.cpp. Le README et le site indiquent des pilotes différents : installez un pilote récent."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**NVIDIA 24 Go, Linux :** Qwen3.8-27B sur le moteur OpenJet, Q4_K_M par défaut.",
          "**NVIDIA 6 à 12 Go, Linux :** moteur Inkling 2 Mini ; selon le README, ces résultats ont été simulés en bridant la mémoire.",
          "**Autre matériel :** modèles GGUF via llama.cpp, ou serveur compatible OpenAI comme Ollama ou LM Studio.",
          "**Contexte :** environ 120K jetons par défaut, jusqu’à environ 234K avec `openjet setup --long-context`, selon le [guide d’installation](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Claude Code ou Codex.** Gardez votre outil et pointez-le vers le serveur local.",
          "**Agent en terminal.** Lancez `openjet` dans un projet et validez les commandes.",
          "**Votre application.** `openjet project` intègre un modèle, appelé depuis Python."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions décrites dans la documentation",
        content: [
          "**Chaque point vient du site ou de la documentation.**"
        ],
        items: [
          "**Agent de code intégré.** Un agent de terminal qui exécute des commandes shell avec approbation, selon le guide de démarrage ; le fonctionnement de l'approbation n'y est pas détaillé.",
          "**Serveur local.** `openjet serve` sert le modèle à Claude Code, Codex, OpenCode et OpenClaw.",
          "**Autres modèles.** Exécute d'autres modèles GGUF via llama.cpp ou se connecte à des serveurs compatibles OpenAI comme Ollama et LM Studio ; les résultats de vitesse du moteur ne valent que pour sa configuration Qwen3.8-27B.",
          "**Slipstream.** Un modèle cloud (Codex ou OpenRouter, selon le site) planifie et relit pendant que le modèle local édite et teste ; le contenu routé vers le cloud quitte votre machine.",
          "**SDK Python.** `openjet project` choisit et intègre un modèle au build ; le SDK ne télécharge jamais de modèle à l'exécution."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et mode cloud",
        content: [
          "**L'inférence locale et l'agent de terminal fonctionnent hors ligne une fois le modèle et l'environnement installés, selon le site ; l'installation elle-même télécharge le moteur et le modèle.** Slipstream ou tout autre modèle cloud envoie du contenu au fournisseur que vous choisissez, et le site indique que le contenu routé vers le cloud quitte votre machine.",
          "Selon le [guide d’installation](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), `openjet setup` télécharge un paquet moteur précompilé depuis les releases GitHub du projet. OpenJet propose aussi une télémétrie anonyme sur consentement : selon le [document sur la télémétrie](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md), elle est désactivée par défaut, l’application pose la question au premier lancement et, si vous acceptez, envoie des identifiants d’installation et de session, des données sur le matériel, le modèle et les performances et les noms des outils au collecteur du projet, sans texte des prompts ni chemins de fichiers. `/telemetry off` la désactive. Aucune politique de confidentialité n’a été trouvée sur le site."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l’éditeur ; vérifiez vous-même le trafic réseau et la validation des commandes avant d’utiliser du code privé."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Pilote NVIDIA ancien :** mettez-le à jour ; si le moteur ne s’installe pas, setup dit pourquoi et utilise llama.cpp.",
          "**Compilation depuis les sources :** elle demande nvcc et environ 22 Gio de RAM ; le paquet précompilé l’évite.",
          "**Variante Q5_K_M :** un [signalement d’utilisateur](https://github.com/L-Forster/open-jet/issues/32) du 9 novembre 2026 décrit des appels d’outils en échec."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Agent de code en terminal et sur bureau sous licence MIT"
          },
          {
            Application: "[Aider](/fr/power-local-llm/aider-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Binôme de programmation en terminal avec diffs git sur plusieurs fichiers"
          },
          {
            Application: "[Crush](/fr/power-local-llm/crush-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / FSL-1.1-MIT",
            "Différence principale": "Agent de code en terminal pour modèles locaux ou cloud, code source consultable"
          }
        ],
        note: "Vérifiez la licence et les plateformes sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "OpenJet fonctionne-t-il avec Claude Code ?",
            a: "Selon le site, oui : `openjet serve` expose l’API Anthropic Messages et `openjet connect` affiche les réglages pour Claude Code."
          },
          {
            q: "OpenJet est-il gratuit ?",
            a: "Le logiciel est open source sous AGPL-3.0 et les modèles locaux n'exigent aucun abonnement API, selon le site ; le matériel est à votre charge. Les modèles cloud utilisés via Slipstream peuvent exiger un abonnement ou des crédits chez votre fournisseur, et les GPU loués sont facturés par le loueur."
          },
          {
            q: "Fonctionne-t-il sur Mac ou sous Windows ?",
            a: "Oui, via llama.cpp : le README y envoie Apple silicon, Windows et les systèmes sans GPU avec `openjet setup`. Les moteurs rapides maison sont pour Linux avec carte NVIDIA."
          },
          {
            q: "Qui édite OpenJet ?",
            a: "Le dépôt est publié sous le compte GitHub L-Forster ; le site ne nomme aucune société, n'indique aucune adresse de contact et ne renvoie que vers Discord et GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenJet convient aux développeurs qui veulent un modèle de code local, un agent et un serveur pour d’autres outils en un seul paquet, surtout sous Linux avec une NVIDIA de 24 Go. La vitesse mise en avant est un résultat de l’éditeur sur un seul GPU ; ailleurs il se rabat sur llama.cpp, vérifiez donc d’abord votre matériel."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site OpenJet](https://www.openjet.dev/) — affirmations, matériel, notes de benchmark et FAQ, consultés le 1er janvier 2027.",
          "[Dépôt OpenJet](https://github.com/L-Forster/open-jet) — README, licence et installation, consultés le 1er janvier 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modes d'installation et approbation, consultés le 25 décembre 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 du 25 novembre 2026 et notes de la v0.5.5, consultées le 1er janvier 2027.",
          "[PyPI : open-jet](https://pypi.org/project/open-jet/) — version 0.5.6, Python 3.10 ou plus, consulté le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenCode Review](/fr/power-local-llm/opencode-review) — un agent de code en terminal sous licence MIT.",
          "[Aider Review](/fr/power-local-llm/aider-review) — un binôme de programmation en terminal.",
          "[Crush Review](/fr/power-local-llm/crush-review) — un agent de terminal à code source consultable.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de OpenJet: un servidor local para Claude Code y Codex",
    seoTitle: "Reseña de OpenJet: modelos locales para Claude Code",
    intro: "[OpenJet](https://www.openjet.dev/) es un agente de programación y servidor de modelos locales con licencia AGPL-3.0, para terminal y proyectos Python. La versión 0.5.6 se publicó el 25 de noviembre de 2026. Esta reseña se basa en la web oficial, el [repositorio](https://github.com/L-Forster/open-jet), su documentación y la ficha de PyPI.",
    metaDescription: "Reseña de OpenJet: un servidor local gratuito de modelos para Claude Code, Codex, OpenCode y OpenClaw. Instalación, GPU y controlador, nube y límites.",
    twitterDescription: "Reseña de OpenJet: un servidor local gratuito de modelos para Claude Code, Codex, OpenCode y OpenClaw. Instalación, GPU y controlador, nube y límites.",
    audience: "Desarrolladores con una GPU NVIDIA que quieren saber qué necesita OpenJet, cuánto cuesta, cómo se instala y qué cifras de velocidad las fuentes no confirman.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet reseña",
    targetKeywords: [
      "openjet reseña",
      "open-jet",
      "openjet llama.cpp velocidad",
      "openjet claude code local",
      "agente de programación local rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet prepara un modelo de programación local y lo sirve a Claude Code, Codex, OpenCode y OpenClaw desde un único servidor gratuito AGPL-3.0.** **La cifra «2× más rápido que llama.cpp» es una medición propia del fabricante en una RTX 3090 con el motor Linux; el resto del hardware usa llama.cpp.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede OpenJet servir un modelo local a Claude Code?",
        answer: "Sí, según la [web oficial](https://www.openjet.dev/): `openjet setup` elige un modelo para tu hardware, `openjet serve` lo arranca y `openjet connect claude-code` muestra los ajustes. Los motores propios rápidos necesitan Linux y tarjeta NVIDIA.",
        bullets: [
          "Se instala con pipx y luego openjet setup elige un modelo para tu hardware.",
          "La inferencia local y el agente de terminal funcionan sin conexión tras la configuración, según el autor.",
          "Código abierto con AGPL-3.0; los modelos locales no requieren suscripción a una API."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es OpenJet?",
        anchor: "what-is-openjet"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalar OpenJet",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones según la documentación",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y modo nube",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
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
            text: "OpenJet es un agente de programación gratuito para la terminal que configura un modelo local y también puede servirlo a Claude Code, Codex, OpenCode y OpenClaw."
          },
          {
            type: "plain-terms",
            text: "Lo instalas con pipx, dejas que openjet setup elija un modelo para tu hardware y luego programas con su agente o apuntas otra herramienta a su servidor local."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.5.6 se publicó el 25 de noviembre de 2026 en GitHub y PyPI.",
          "Licencia: código abierto AGPL-3.0; los modelos locales no requieren suscripción a una API, según el sitio.",
          "Motor: motores propios para NVIDIA en Linux (24 GB para Qwen3.8-27B, 6 a 12 GB para Inkling 2 Mini); todo lo demás usa llama.cpp.",
          "Opción en la nube: el modo Slipstream envía contenido a un modelo en la nube y necesita conexión."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado solo en fuentes del proyecto. PromptQuorum no ha instalado, ejecutado ni medido OpenJet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenJet",
        content: "**El titular del 2× vale para un modelo en un tipo concreto de equipo, así que revisa primero tu hardware.**",
        items: [
          "Lo que omite el titular: según el [sitio oficial](https://www.openjet.dev/), el resultado de 121,2 frente a 60,7 tokens por segundo es una sola conversación en una RTX 3090 con 106K tokens de contexto. OpenJet se midió el 17 de noviembre y llama.cpp el 29 de octubre, y el prompt de revisión de archivos difiere un poco entre ambas pruebas.",
          "Límite de hardware: según el [README](https://github.com/L-Forster/open-jet), el motor de Qwen3.8-27B necesita Linux y al menos 24 GB de memoria NVIDIA, y un motor Inkling 2 Mini cubre tarjetas de 6 a 12 GB; Apple silicon, Windows y equipos solo CPU usan llama.cpp.",
          "Cuidado: según el README, los resultados de tarjetas más pequeñas se simularon limitando la memoria del motor, y su tabla de benchmarks de la comunidad está vacía. El modo Slipstream envía contenido a un modelo en la nube, y los enlaces de despliegue del sitio para GPU alquiladas llevan parámetros de referido.",
          "Problema conocido: una de las dos [incidencias](https://github.com/L-Forster/open-jet/issues) abiertas informa de un fallo al llamar herramientas con la variante Q5_K_M del motor Qwen3.8-27B (informe de un usuario, abierto el 9 de noviembre de 2026).",
          "Alternativas: [OpenCode](/es/power-local-llm/opencode-review), [Aider](/es/power-local-llm/aider-review) o [Crush](/es/power-local-llm/crush-review) si quieres un agente de programación sin motor propio."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "¿Qué es OpenJet?",
        content: [
          "**OpenJet es un paquete de Python y una herramienta de línea de comandos que configura un modelo local de programación, ejecuta su propio agente de terminal y puede servir el modelo a otras herramientas de programación.** La descripción de GitHub lo llama «An offline coding agent for local models»; el código está en [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Según el sitio, `openjet setup` detecta tu GPU y descarga un modelo y el motor precompilado de OpenJet. Después `openjet serve` expone el modelo mediante la API Anthropic Messages para Claude Code, la API OpenAI Responses para Codex y Chat Completions para OpenCode y OpenClaw, y `openjet connect` muestra los ajustes de cada uno. `openjet project` incluye un modelo en tu propia aplicación al compilar y lo usa mediante un SDK de Python."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**OpenJet se instala con un comando desde PyPI; el sitio no lista ningún instalador de escritorio.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Agente de terminal",
            "Cómo obtenerlo": "`pipx install open-jet`, luego `openjet setup` y `openjet`"
          },
          {
            "Opción": "Dentro de una app",
            "Cómo obtenerlo": "`pip install open-jet`, luego `openjet project` en la carpeta del proyecto"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró política de privacidad en el sitio"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "La versión 0.5.6 se publicó el 25 de noviembre de 2026 (PyPI y GitHub Releases). El README muestra `pip install open-jet`; el sitio, `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "Instalar OpenJet",
        content: [
          "**Instala con pipx, deja que setup elija y conecta tu herramienta.**"
        ],
        numberedItems: [
          "Ejecuta `pipx install open-jet`, o la orden `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh` tras leer el script.",
          "`openjet setup` detecta la GPU y descarga modelo y motor.",
          "`openjet` abre el agente propio y `openjet serve` el servidor.",
          "Ejecuta `openjet connect claude-code`, `codex`, `opencode` u `openclaw` y pega los ajustes."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Los motores propios rápidos necesitan Linux y una tarjeta NVIDIA; todo lo demás usa llama.cpp.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Motor propio",
            "Lo que dicen las fuentes": "Qwen3.8-27B: Linux, NVIDIA RTX 30/40/50, 24 GB de VRAM o más. Controlador: 580+ (CUDA 13.2) en el README, CUDA 12.8 en la web"
          },
          {
            Elemento: "Otro hardware",
            "Lo que dicen las fuentes": "El mejor modelo que quepa, ejecutado con llama.cpp"
          },
          {
            Elemento: "Tarjetas más pequeñas",
            "Lo que dicen las fuentes": "Motor Inkling 2 Mini: tarjetas NVIDIA de 6 a 12 GB en Linux con 16 GB de RAM o más"
          },
          {
            Elemento: "Python",
            "Lo que dicen las fuentes": "3.10 o superior (PyPI)"
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Necesario para las descargas de la configuración; después sin conexión, según el sitio"
          },
          {
            Elemento: "Contexto en benchmarks",
            "Lo que dicen las fuentes": "98K y 106K tokens"
          }
        ],
        note: "Según la [guía de instalación](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), las versiones Windows del motor están en desarrollo; hasta entonces Windows usa llama.cpp. El README y la web indican controladores distintos: instala uno reciente."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        items: [
          "**NVIDIA de 24 GB, Linux:** Qwen3.8-27B en el motor OpenJet, Q4_K_M por defecto.",
          "**NVIDIA de 6 a 12 GB, Linux:** motor Inkling 2 Mini; según el README esos resultados se simularon limitando la memoria.",
          "**Otro hardware:** modelos GGUF con llama.cpp o un servidor compatible con OpenAI como Ollama o LM Studio.",
          "**Contexto:** unos 120K tokens por defecto y hasta unos 234K con `openjet setup --long-context`, según la [guía](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Claude Code o Codex.** Conserva tu herramienta y apúntala al servidor local.",
          "**Agente en terminal.** Ejecuta `openjet` en un proyecto y aprueba las órdenes.",
          "**Tu aplicación.** `openjet project` incluye un modelo y lo llamas desde Python."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones según la documentación",
        content: [
          "**Cada punto procede de la web o de la documentación.**"
        ],
        items: [
          "**Agente propio.** Un agente de terminal que ejecuta comandos de shell con aprobación, según la guía de inicio; allí no se detalla cómo funciona la aprobación.",
          "**Servidor local.** `openjet serve` sirve el modelo a Claude Code, Codex, OpenCode y OpenClaw.",
          "**Otros modelos.** Ejecuta otros modelos GGUF con llama.cpp o se conecta a servidores compatibles con OpenAI como Ollama y LM Studio; los resultados de velocidad del motor solo valen para su configuración Qwen3.8-27B.",
          "**Slipstream.** Un modelo en la nube (Codex u OpenRouter, según el sitio) planifica y revisa mientras el modelo local edita y prueba; el contenido enviado a la nube sale de tu equipo.",
          "**SDK de Python.** `openjet project` elige e incluye un modelo al compilar; el SDK nunca descarga un modelo en tiempo de ejecución."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y modo nube",
        content: [
          "**La inferencia local y el agente de terminal funcionan sin conexión una vez instalados el modelo y el entorno, según el sitio; la propia configuración descarga el motor y el modelo.** Slipstream u otro modelo en la nube envía contenido al proveedor que elijas, y el sitio dice que el contenido enviado a la nube sale de tu equipo.",
          "Según la [guía de instalación](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), `openjet setup` descarga un paquete del motor ya compilado desde las releases de GitHub del proyecto. OpenJet tiene además una telemetría anónima opcional: según el [documento de telemetría](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md), está desactivada por defecto, la aplicación pregunta en el primer arranque y, si aceptas, envía identificadores de instalación y sesión, datos de hardware, modelo y rendimiento y nombres de herramientas al recolector del proyecto, sin texto de los prompts ni rutas de archivos. `/telemetry off` la desactiva. No se encontró política de privacidad en el sitio."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del fabricante; revisa tú el tráfico de red y la aprobación de órdenes antes de usar código privado."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Controlador NVIDIA antiguo:** actualízalo; si el motor no se instala, setup explica por qué y usa llama.cpp.",
          "**Compilar desde el código:** requiere nvcc y unos 22 GiB de RAM; el paquete ya compilado lo evita.",
          "**Variante Q5_K_M:** un [informe de un usuario](https://github.com/L-Forster/open-jet/issues/32) del 9 de noviembre de 2026 describe llamadas a herramientas fallidas."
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
            App: "[OpenCode](/es/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Agente de código para terminal y escritorio con licencia MIT"
          },
          {
            App: "[Aider](/es/power-local-llm/aider-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Programador en pareja en terminal con diffs de git en varios archivos"
          },
          {
            App: "[Crush](/es/power-local-llm/crush-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / FSL-1.1-MIT",
            "Diferencia clave": "Agente de terminal para modelos locales o en la nube, con código visible"
          }
        ],
        note: "Comprueba la licencia y las plataformas en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona OpenJet con Claude Code?",
            a: "Según la web, sí: `openjet serve` ofrece la API Anthropic Messages y `openjet connect` muestra los ajustes para Claude Code."
          },
          {
            q: "¿OpenJet es gratis?",
            a: "El software es de código abierto con AGPL-3.0 y los modelos locales no requieren suscripción a una API, según el sitio; el hardware lo pones tú. Los modelos en la nube usados con Slipstream pueden requerir suscripción o créditos de tu proveedor, y las GPU alquiladas las factura quien las alquila."
          },
          {
            q: "¿Funciona en Mac o en un PC con Windows?",
            a: "Sí, mediante llama.cpp: el README envía allí a Apple silicon, Windows y equipos solo CPU con `openjet setup`. Los motores rápidos propios son para Linux con tarjeta NVIDIA."
          },
          {
            q: "¿Quién está detrás de OpenJet?",
            a: "El repositorio se publica con la cuenta de GitHub L-Forster; el sitio no nombra ninguna empresa, no da dirección de contacto y solo enlaza a Discord y GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenJet encaja con quien quiere modelo de programación local, agente y servidor para otras herramientas en un paquete, sobre todo en Linux con una NVIDIA de 24 GB. La velocidad destacada es un resultado propio del fabricante en una sola GPU y en otro hardware recurre a llama.cpp: revisa primero tu equipo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de OpenJet](https://www.openjet.dev/) — afirmaciones, hardware, notas de benchmark y FAQ, consultado el 1 de enero de 2027.",
          "[Repositorio de OpenJet](https://github.com/L-Forster/open-jet) — README, licencia e instalación, consultado el 1 de enero de 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modos de instalación y aprobación, consultado el 25 de diciembre de 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 del 25 de noviembre de 2026 y notas de la v0.5.5, consultadas el 1 de enero de 2027.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — versión 0.5.6, Python 3.10 o superior, consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenCode Review](/es/power-local-llm/opencode-review) — un agente de terminal con licencia MIT.",
          "[Aider Review](/es/power-local-llm/aider-review) — un programador en pareja para la terminal.",
          "[Crush Review](/es/power-local-llm/crush-review) — un agente de terminal con código visible.",
          "[Directorio de software LLM local](/es/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do OpenJet: um servidor local para Claude Code",
    seoTitle: "Análise do OpenJet: modelos locais para Claude Code",
    intro: "O [OpenJet](https://www.openjet.dev/) é um agente de programação e servidor de modelos locais sob AGPL-3.0, para terminal e projetos Python. A versão 0.5.6 saiu em 25 de novembro de 2026. Esta análise se baseia no site oficial, no [repositório](https://github.com/L-Forster/open-jet), na documentação e na página do PyPI.",
    metaDescription: "Análise do OpenJet: um servidor local gratuito de modelos para Claude Code, Codex, OpenCode e OpenClaw. Instalação, GPU e driver, nuvem e limites.",
    twitterDescription: "Análise do OpenJet: um servidor local gratuito de modelos para Claude Code, Codex, OpenCode e OpenClaw. Instalação, GPU e driver, nuvem e limites.",
    audience: "Desenvolvedores com placa NVIDIA que querem saber o que o OpenJet exige, quanto custa, como se instala e quais números de velocidade as fontes deixam sem confirmação.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet análise",
    targetKeywords: [
      "openjet análise",
      "open-jet",
      "openjet llama.cpp velocidade",
      "openjet claude code local",
      "agente de programação local rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**O OpenJet prepara um modelo local de programação e o serve ao Claude Code, Codex, OpenCode e OpenClaw a partir de um único servidor gratuito AGPL-3.0.** **O número “2× mais rápido que o llama.cpp” é medição do próprio fabricante em uma RTX 3090 com o motor para Linux; outro hardware usa o llama.cpp.**",
    quickAnswerTop: {
      pt: {
        question: "O OpenJet consegue servir um modelo local ao Claude Code?",
        answer: "Sim, segundo o [site oficial](https://www.openjet.dev/): `openjet setup` escolhe um modelo para seu hardware, `openjet serve` o executa e `openjet connect claude-code` mostra as configurações. Os motores próprios rápidos exigem Linux e placa NVIDIA.",
        bullets: [
          "Instala com pipx; depois o openjet setup escolhe um modelo para o seu hardware.",
          "A inferência local e o agente de terminal funcionam offline após a configuração, segundo o autor.",
          "Código aberto sob AGPL-3.0; modelos locais não exigem assinatura de API."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "O que é o OpenJet?",
        anchor: "what-is-openjet"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalar o OpenJet",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locais suportados",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos segundo a documentação",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e modo nuvem",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O OpenJet é um agente de programação gratuito para o terminal que configura um modelo local e também pode servi-lo ao Claude Code, Codex, OpenCode e OpenClaw."
          },
          {
            type: "plain-terms",
            text: "Você o instala com pipx, deixa o openjet setup escolher um modelo para o seu hardware e depois programa com o agente dele ou aponta outra ferramenta para o servidor local."
          }
        ],
        items: [
          "Manutenção: a versão 0.5.6 saiu em 25 de novembro de 2026 no GitHub e no PyPI.",
          "Licença: código aberto AGPL-3.0; modelos locais não exigem assinatura de API, segundo o site.",
          "Motor: motores próprios para NVIDIA no Linux (24 GB para Qwen3.8-27B, 6 a 12 GB para Inkling 2 Mini); o resto roda pelo llama.cpp.",
          "Opção em nuvem: o modo Slipstream envia conteúdo a um modelo na nuvem e exige conexão."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado apenas em fontes do projeto. O PromptQuorum não instalou, executou nem mediu o OpenJet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenJet",
        content: "**A manchete do 2× vale para um modelo em um tipo específico de máquina; confira primeiro o seu hardware.**",
        items: [
          "O que a manchete omite: segundo o [site oficial](https://www.openjet.dev/), o resultado de 121,2 contra 60,7 tokens por segundo é uma única conversa numa RTX 3090 com 106K tokens de contexto. O OpenJet foi medido em 17 de novembro e o llama.cpp em 29 de outubro, e o prompt de revisão de arquivos difere um pouco entre as execuções.",
          "Limite de hardware: segundo o [README](https://github.com/L-Forster/open-jet), o motor do Qwen3.8-27B exige Linux e ao menos 24 GB de memória NVIDIA, e um motor Inkling 2 Mini cobre placas de 6 a 12 GB; Apple silicon, Windows e sistemas só com CPU usam o llama.cpp.",
          "Cuidado: segundo o README, os resultados de placas menores foram simulados limitando a memória do motor, e a tabela de benchmarks da comunidade está vazia. O modo Slipstream envia conteúdo a um modelo na nuvem, e os links de implantação do site para GPUs alugadas trazem parâmetros de indicação.",
          "Problema conhecido: uma das duas [issues](https://github.com/L-Forster/open-jet/issues) abertas relata falha na chamada de ferramentas com a variante Q5_K_M do motor Qwen3.8-27B (relato de um usuário, aberto em 9 de novembro de 2026).",
          "Alternativas: [OpenCode](/pt/power-local-llm/opencode-review), [Aider](/pt/power-local-llm/aider-review) ou [Crush](/pt/power-local-llm/crush-review), se você quer um agente de programação sem motor próprio."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "O que é o OpenJet?",
        content: [
          "**O OpenJet é um pacote Python e uma ferramenta de linha de comando que configura um modelo local de programação, executa seu próprio agente de terminal e pode servir o modelo a outras ferramentas de programação.** A descrição no GitHub o chama de «An offline coding agent for local models»; o código está em [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Segundo o site, o `openjet setup` detecta sua GPU e baixa um modelo e o motor pré-compilado do OpenJet. Depois o `openjet serve` expõe o modelo pela API Anthropic Messages para o Claude Code, pela API OpenAI Responses para o Codex e por Chat Completions para o OpenCode e o OpenClaw; o `openjet connect` mostra as configurações de cada um. O `openjet project` embute um modelo no seu próprio app durante o build e o chama por um SDK Python."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O OpenJet se instala com um comando a partir do PyPI; o site não lista instalador para desktop.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Agente de terminal",
            "Como obter": "`pipx install open-jet`, depois `openjet setup` e `openjet`"
          },
          {
            "Opção": "Dentro de um app",
            "Como obter": "`pip install open-jet`, depois `openjet project` na pasta do projeto"
          },
          {
            "Opção": "Site",
            "Como obter": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma política de privacidade encontrada no site"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "A versão 0.5.6 foi publicada em 25 de novembro de 2026 (PyPI e GitHub Releases). O README mostra `pip install open-jet`; o site mostra `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "Instalar o OpenJet",
        content: [
          "**Instale com pipx, deixe o setup escolher e conecte sua ferramenta.**"
        ],
        numberedItems: [
          "Execute `pipx install open-jet` ou, após ler o script, `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`.",
          "`openjet setup` detecta a GPU e baixa modelo e motor.",
          "`openjet` abre o agente próprio e `openjet serve` o servidor.",
          "Rode `openjet connect claude-code`, `codex`, `opencode` ou `openclaw` e cole as configurações."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Os motores próprios rápidos exigem Linux e uma placa NVIDIA; o resto usa o llama.cpp.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Motor próprio",
            "O que dizem as fontes": "Qwen3.8-27B: Linux, NVIDIA RTX 30/40/50, 24 GB de VRAM ou mais. Driver: 580+ (CUDA 13.2) no README, CUDA 12.8 no site"
          },
          {
            Item: "Outro hardware",
            "O que dizem as fontes": "O melhor modelo que couber, executado pelo llama.cpp"
          },
          {
            Item: "Placas menores",
            "O que dizem as fontes": "Motor Inkling 2 Mini: placas NVIDIA de 6 a 12 GB no Linux com 16 GB de RAM ou mais"
          },
          {
            Item: "Python",
            "O que dizem as fontes": "3.10 ou superior (PyPI)"
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Necessária para os downloads da configuração; depois offline, segundo o site"
          },
          {
            Item: "Contexto nos benchmarks",
            "O que dizem as fontes": "98K e 106K tokens"
          }
        ],
        note: "Segundo o [guia de instalação](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), as versões Windows do motor estão em desenvolvimento; até lá o Windows usa o llama.cpp. README e site informam drivers diferentes: instale um driver atual."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais suportados",
        items: [
          "**NVIDIA de 24 GB, Linux:** Qwen3.8-27B no motor OpenJet, Q4_K_M por padrão.",
          "**NVIDIA de 6 a 12 GB, Linux:** motor Inkling 2 Mini; segundo o README esses resultados foram simulados limitando a memória.",
          "**Outro hardware:** modelos GGUF pelo llama.cpp ou um servidor compatível com OpenAI, como Ollama ou LM Studio.",
          "**Contexto:** cerca de 120K tokens por padrão e até cerca de 234K com `openjet setup --long-context`, segundo o [guia](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Claude Code ou Codex.** Mantenha a ferramenta e aponte-a para o servidor local.",
          "**Agente no terminal.** Rode `openjet` num projeto e aprove os comandos.",
          "**Seu app.** Use `openjet project` para embutir um modelo e chamá-lo do Python."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos segundo a documentação",
        content: [
          "**Cada ponto vem do site ou da documentação.**"
        ],
        items: [
          "**Agente próprio.** Um agente de terminal que executa comandos de shell com aprovação, segundo o guia inicial; como a aprovação funciona não é detalhado ali.",
          "**Servidor local.** O `openjet serve` serve o modelo ao Claude Code, Codex, OpenCode e OpenClaw.",
          "**Outros modelos.** Executa outros modelos GGUF pelo llama.cpp ou se conecta a servidores compatíveis com OpenAI, como Ollama e LM Studio; os resultados de velocidade do motor valem só para a configuração Qwen3.8-27B.",
          "**Slipstream.** Um modelo na nuvem (Codex ou OpenRouter, segundo o site) planeja e revisa enquanto o modelo local edita e testa; o conteúdo enviado à nuvem sai da sua máquina.",
          "**SDK Python.** O `openjet project` escolhe e embute um modelo no build; o SDK nunca baixa um modelo em tempo de execução."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e modo nuvem",
        content: [
          "**A inferência local e o agente de terminal funcionam offline depois que o modelo e o ambiente estão instalados, segundo o site; a própria configuração baixa o motor e o modelo.** O Slipstream ou outro modelo na nuvem envia conteúdo ao provedor que você escolher, e o site diz que o conteúdo enviado à nuvem sai da sua máquina.",
          "Segundo o [guia de instalação](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md), o `openjet setup` baixa um pacote de motor pré-compilado das releases do GitHub do projeto. O OpenJet também tem uma telemetria anônima opcional: segundo o [documento de telemetria](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md), ela vem desativada, o app pergunta na primeira execução e, se você aceitar, envia identificadores de instalação e sessão, dados de hardware, modelo e desempenho e nomes de ferramentas ao coletor do projeto, sem texto dos prompts nem caminhos de arquivos. `/telemetry off` desativa. Não foi encontrada política de privacidade no site."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do fabricante; verifique você mesmo o tráfego de rede e a aprovação de comandos antes de usar código privado."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Driver NVIDIA antigo:** atualize; se o motor não puder ser instalado, o setup diz o motivo e usa o llama.cpp.",
          "**Compilar do código:** exige nvcc e cerca de 22 GiB de RAM; o pacote pronto evita isso.",
          "**Variante Q5_K_M:** um [relato de usuário](https://github.com/L-Forster/open-jet/issues/32) de 9 de novembro de 2026 descreve chamadas de ferramenta com falha."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Agente de código para terminal e desktop sob licença MIT"
          },
          {
            App: "[Aider](/pt/power-local-llm/aider-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Programador em dupla no terminal com diffs do git em vários arquivos"
          },
          {
            App: "[Crush](/pt/power-local-llm/crush-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / FSL-1.1-MIT",
            "Principal diferença": "Agente de terminal para modelos locais ou na nuvem, com código visível"
          }
        ],
        note: "Confira a licença e as plataformas na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O OpenJet funciona com o Claude Code?",
            a: "Segundo o site, sim: `openjet serve` expõe a API Anthropic Messages e `openjet connect` mostra as configurações para o Claude Code."
          },
          {
            q: "O OpenJet é gratuito?",
            a: "O software é de código aberto sob AGPL-3.0 e modelos locais não exigem assinatura de API, segundo o site; o hardware é por sua conta. Modelos na nuvem usados pelo Slipstream podem exigir assinatura ou créditos do seu provedor, e GPUs alugadas são cobradas por quem aluga."
          },
          {
            q: "Roda em Mac ou em PC com Windows?",
            a: "Sim, pelo llama.cpp: o README manda Apple silicon, Windows e sistemas só com CPU para ele via `openjet setup`. Os motores rápidos próprios são para Linux com placa NVIDIA."
          },
          {
            q: "Quem faz o OpenJet?",
            a: "O repositório é publicado na conta do GitHub L-Forster; o site não cita empresa, não informa endereço de contato e só leva ao Discord e ao GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenJet serve a quem quer modelo local de programação, agente e servidor para outras ferramentas em um pacote, sobretudo no Linux com NVIDIA de 24 GB. A velocidade destacada é resultado do próprio fabricante em uma GPU; em outro hardware ele recorre ao llama.cpp, então confira primeiro o seu."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do OpenJet](https://www.openjet.dev/) — afirmações, hardware, notas de benchmark e FAQ, lido em 1º de janeiro de 2027.",
          "[Repositório do OpenJet](https://github.com/L-Forster/open-jet) — README, licença e instalação, lido em 1º de janeiro de 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modos de instalação e aprovação, lido em 25 de dezembro de 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 de 25 de novembro de 2026 e notas da v0.5.5, lidas em 1º de janeiro de 2027.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — versão 0.5.6, Python 3.10 ou superior, lido em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[OpenCode Review](/pt/power-local-llm/opencode-review) — um agente de terminal sob licença MIT.",
          "[Aider Review](/pt/power-local-llm/aider-review) — um programador em dupla para o terminal.",
          "[Crush Review](/pt/power-local-llm/crush-review) — um agente de terminal com código visível.",
          "[Diretório de software LLM local](/pt/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "OpenJetレビュー：Claude Code用ローカルAIサーバー",
    seoTitle: "OpenJetレビュー：Claude Code向けローカルモデル",
    intro: "[OpenJet](https://www.openjet.dev/)は、ターミナルとPythonプロジェクト向けのAGPL-3.0のコーディングエージェント兼ローカルモデルサーバーです。バージョン0.5.6は2026年11月25日に公開されました。本レビューは公式サイト、[リポジトリ](https://github.com/L-Forster/open-jet)、ドキュメント、PyPIに基づきます。",
    metaDescription: "OpenJetレビュー：Claude Code、Codex、OpenCode、OpenClawに使える無料のローカルモデルサーバー。導入手順、必要なGPUとドライバー、クラウドモードと制限を解説します。",
    twitterDescription: "OpenJetレビュー：Claude Code、Codex、OpenCode、OpenClawに使える無料のローカルモデルサーバー。導入手順、必要なGPUとドライバー、クラウドモードと制限を解説します。",
    audience: "NVIDIA GPUを持つ開発者で、OpenJetに必要な環境、費用、導入方法、そして出典で確認できない速度の主張を知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet レビュー",
    targetKeywords: [
      "openjet レビュー",
      "open-jet",
      "openjet llama.cpp 速度",
      "openjet claude code ローカル",
      "ローカル コーディングエージェント rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJetはローカルのコーディングモデルを用意し、1つの無料サーバー（AGPL-3.0）からClaude Code、Codex、OpenCode、OpenClawに提供します。****「llama.cppより2倍高速」はRTX 3090とLinux版エンジンでの開発元自身の測定で、他の環境はllama.cppで動きます。**",
    quickAnswerTop: {
      ja: {
        question: "OpenJetはClaude Codeにローカルモデルを提供できますか？",
        answer: "できます。[公式サイト](https://www.openjet.dev/)によると、`openjet setup`が環境に合うモデルを選び、`openjet serve`で起動し、`openjet connect claude-code`が設定を表示します。高速な専用エンジンにはLinuxとNVIDIAカードが必要です。",
        bullets: [
          "pipxで導入し、openjet setupがハードウェアに合うモデルを選びます。",
          "作者によると、セットアップ後はローカル推論とターミナルエージェントがオフラインで動きます。",
          "AGPL-3.0のオープンソースで、ローカルモデルにAPI契約は不要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "OpenJetを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "OpenJetとは",
        anchor: "what-is-openjet"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "OpenJetの導入",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "対応ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "利用例",
        anchor: "usage"
      },
      {
        label: "公式ドキュメントに記載の機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとクラウドモード",
        anchor: "privacy"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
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
            text: "OpenJetは、ローカルモデルを用意し、Claude Code、Codex、OpenCode、OpenClawにも提供できる無料のターミナル向けコーディングエージェントです。"
          },
          {
            type: "plain-terms",
            text: "pipxで導入し、openjet setupにハードウェアに合うモデルを選ばせます。その後は専用エージェントで開発するか、別のツールをローカルサーバーに向けます。"
          }
        ],
        items: [
          "保守状況：バージョン0.5.6は2026年11月25日にGitHubとPyPIで公開されました。",
          "ライセンス:AGPL-3.0のオープンソース。サイトによると、ローカルモデルにAPI契約は不要です。",
          "エンジン：Linux向けのNVIDIA専用エンジン（Qwen3.8-27Bは24GB、Inkling 2 Miniは6〜12GB）。それ以外はllama.cppで動きます。",
          "クラウド選択肢:Slipstreamモードはクラウドモデルに内容を送るため、接続が必要です。"
        ],
        callouts: [
          {
            type: "note",
            text: "プロジェクトの公開情報のみに基づきます。PromptQuorumはOpenJetをインストール、実行、計測していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenJetを導入する前に",
        content: "**「2倍」の見出しは特定のマシン上の1モデルでの値です。まず自分のハードウェアを確認してください。**",
        items: [
          "見出しが触れていない点:[公式サイト](https://www.openjet.dev/)によると、121.2対60.7トークン/秒はRTX 3090上の1会話(コンテキスト106Kトークン)の結果です。OpenJetは11月17日、llama.cppは10月29日に計測され、ファイル確認用プロンプトも両者でわずかに異なります。",
          "ハードウェアの制限：[README](https://github.com/L-Forster/open-jet)によると、Qwen3.8-27B用エンジンはLinuxとNVIDIAメモリ24GB以上が必要で、6〜12GB向けには別のInkling 2 Miniエンジンがあります。Apple silicon、Windows、CPUのみの環境はllama.cppを使います。",
          "注意点:READMEによると、小型カードの結果はエンジンのメモリを制限して再現したもので、コミュニティのベンチマーク表は空です。Slipstreamモードはクラウドモデルに内容を送り、サイトのレンタルGPU向けデプロイリンクには紹介パラメータが付いています。",
          "既知の問題:未解決の[Issue](https://github.com/L-Forster/open-jet/issues)2件のうち1件は、Qwen3.8-27BエンジンのQ5_K_M版でツール呼び出しが失敗するという報告です(ユーザー報告、2026年11月9日起票)。",
          "代替候補:専用エンジンのないコーディングエージェントなら、[OpenCode](/ja/power-local-llm/opencode-review)、[Aider](/ja/power-local-llm/aider-review)、[Crush](/ja/power-local-llm/crush-review)があります。"
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "OpenJetとは",
        content: [
          "**OpenJetは、ローカルのコーディングモデルを用意し、独自のターミナル用コーディングエージェントを動かし、そのモデルを他のコーディングツールに提供できるPythonパッケージ兼コマンドラインツールです。** GitHubの説明文は「An offline coding agent for local models」で、コードは[L-Forster/open-jet](https://github.com/L-Forster/open-jet)で公開されています。",
          "サイトによると、`openjet setup`はGPUを検出し、モデルとOpenJetのビルド済みエンジンをダウンロードします。続く`openjet serve`は、Claude Code向けにAnthropic Messages API、Codex向けにOpenAI Responses API、OpenCodeとOpenClaw向けにChat Completionsでモデルを公開し、`openjet connect`が各ツールの設定を表示します。`openjet project`はビルド時にモデルを自分のアプリへ同梱し、Python SDK経由で呼び出します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**OpenJetはPyPIから1つのコマンドで導入します。サイトにデスクトップ用インストーラーの記載はありません。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "ターミナルエージェント",
            "入手先": "`pipx install open-jet`の後に`openjet setup`と`openjet`"
          },
          {
            "項目": "アプリへの組み込み",
            "入手先": "`pip install open-jet`の後、プロジェクトフォルダで`openjet project`"
          },
          {
            "項目": "公式サイト",
            "入手先": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "項目": "ドキュメント",
            "入手先": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "サイト上にプライバシーポリシーは見つかりませんでした"
          },
          {
            "項目": "ソースコード",
            "入手先": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet)、AGPL-3.0"
          }
        ],
        note: "バージョン0.5.6は2026年11月25日に公開されました(PyPIとGitHub Releases)。READMEは`pip install open-jet`、サイトは`pipx install open-jet`と記載しています。"
      },
      setup: {
        id: "setup",
        title: "OpenJetの導入",
        content: [
          "**pipxで入れ、setupに選ばせてからツールを接続します。**"
        ],
        numberedItems: [
          "`pipx install open-jet`を実行するか、内容を確認してから`curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`を実行します。",
          "`openjet setup`がGPUを検出し、モデルとエンジンを取得します。",
          "内蔵エージェントは`openjet`、サーバーは`openjet serve`で起動します。",
          "`openjet connect claude-code`（`codex`、`opencode`、`openclaw`も可）の設定を貼り付けます。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**高速な専用エンジンにはLinuxとNVIDIAカードが必要で、それ以外はllama.cppを使います。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "専用エンジン",
            "出典の記載": "Qwen3.8-27B：Linux、NVIDIA RTX 30/40/50、VRAM 24GB以上。ドライバーはREADMEが580以上（CUDA 13.2）、公式サイトはCUDA 12.8"
          },
          {
            "項目": "その他のハードウェア",
            "出典の記載": "収まる最良のモデルをllama.cpp経由で実行"
          },
          {
            "項目": "小型カード",
            "出典の記載": "Inkling 2 Miniエンジン：Linux上の6〜12GBのNVIDIAカード、RAM 16GB以上"
          },
          {
            "項目": "Python",
            "出典の記載": "3.10以降(PyPI)"
          },
          {
            "項目": "インターネット",
            "出典の記載": "セットアップ時のダウンロードに必要。サイトによると、その後はオフライン可"
          },
          {
            "項目": "ベンチマークのコンテキスト",
            "出典の記載": "98Kおよび106Kトークン"
          }
        ],
        note: "[インストールガイド](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)によると、Windows版エンジンは開発中で、公開まではllama.cppを使います。READMEと公式サイトでドライバー版が異なるため、最新ドライバーを入れてください。"
      },
      localModels: {
        id: "local-models",
        title: "対応ローカルモデル",
        items: [
          "**24GB NVIDIA、Linux：**OpenJetエンジンでQwen3.8-27B（既定はQ4_K_M）。",
          "**6〜12GB NVIDIA、Linux：**Inkling 2 Miniエンジン。READMEによると、この結果はメモリ制限による模擬です。",
          "**その他：**llama.cppでのGGUFモデル、またはOllamaやLM StudioなどOpenAI互換サーバー。",
          "**コンテキスト：**[ガイド](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)によると既定で約120Kトークン、`openjet setup --long-context`で約234Kまで。"
        ]
      },
      usage: {
        id: "usage",
        title: "利用例",
        items: [
          "**Claude CodeやCodex。**使い慣れたツールのまま、ローカルサーバーに接続します。",
          "**ターミナルエージェント。**プロジェクトで`openjet`を起動し、コマンドを承認します。",
          "**自作アプリ。**`openjet project`でモデルを同梱し、Pythonから呼び出します。"
        ]
      },
      features: {
        id: "key-features",
        title: "公式ドキュメントに記載の機能",
        content: [
          "**各項目は公式サイトまたはドキュメントに基づきます。**"
        ],
        items: [
          "**独自のコーディングエージェント。** 導入ガイドによると、承認のうえでシェルコマンドを実行するターミナルエージェントです。承認の仕組みは詳しく書かれていません。",
          "**ローカルサーバー。** `openjet serve`がClaude Code、Codex、OpenCode、OpenClawにモデルを提供します。",
          "**他のモデル。** llama.cpp経由で他のGGUFモデルを実行でき、OllamaやLM StudioなどOpenAI互換サーバーにも接続できます。エンジンの速度結果は対応するQwen3.8-27B構成にのみ当てはまります。",
          "**Slipstream。** サイトによるとクラウドモデル(CodexまたはOpenRouter)が計画とレビューを行い、ローカルモデルが編集とテストを行います。クラウド経由の内容はお使いのマシンの外に出ます。",
          "**Python SDK。** `openjet project`はビルド時にモデルを選んで同梱し、SDKは実行時にモデルをダウンロードしません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとクラウドモード",
        content: [
          "**サイトによると、モデルと実行環境を導入した後は、ローカル推論とターミナルエージェントはオフラインで動きます。セットアップ自体はエンジンとモデルをダウンロードします。** Slipstreamやその他のクラウドモデルは、選んだプロバイダーに内容を送り、サイトはクラウド経由の内容がマシンの外に出ると述べています。",
          "[インストールガイド](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)によると、`openjet setup`はプロジェクトのGitHubリリースからビルド済みエンジンを取得します。OpenJetには同意制の匿名テレメトリーもあります。[テレメトリーの文書](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md)によると初期状態はオフで、初回起動時に確認があり、同意するとインストールとセッションのID、ハードウェア・モデル・性能のデータ、ツール名がプロジェクトの収集サーバーに送られます。プロンプト本文とファイルパスは送られません。`/telemetry off`で停止できます。サイトにプライバシーポリシーは見つかりませんでした。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上は開発元の説明です。非公開コードを使う前に、通信とコマンド承認の動作をご自身で確認してください。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**古いNVIDIAドライバー：**更新してください。エンジンを導入できない場合、setupは理由を示しllama.cppを使います。",
          "**ソースからのビルド：**nvccと約22GiBのRAMが必要です。ビルド済み版なら不要です。",
          "**Q5_K_M版：**2026年11月9日の[ユーザー報告](https://github.com/L-Forster/open-jet/issues/32)はツール呼び出しの失敗を挙げています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応OS",
          "価格/ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格/ライセンス": "フリーミアム/MIT",
            "主な違い": "MITライセンスのターミナル・デスクトップ型エージェント"
          },
          {
            "アプリ": "[Aider](/ja/power-local-llm/aider-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格/ライセンス": "無料/Apache 2.0",
            "主な違い": "複数ファイルのgit差分を扱うターミナル型ペアプログラマー"
          },
          {
            "アプリ": "[Crush](/ja/power-local-llm/crush-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格/ライセンス": "無料/FSL-1.1-MIT",
            "主な違い": "ローカルまたはクラウドのモデルに対応するターミナル型エージェント(ソース閲覧可)"
          }
        ],
        note: "最新のライセンスと対応環境は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OpenJetはClaude Codeと使えますか?",
            a: "公式サイトによると使えます。`openjet serve`がAnthropic Messages APIを提供し、`openjet connect`がClaude Code用の設定を表示します。"
          },
          {
            q: "OpenJetは無料ですか?",
            a: "ソフトウェアはAGPL-3.0のオープンソースで、サイトによるとローカルモデルにAPI契約は不要です。ハードウェアは各自で用意します。Slipstreamで使うクラウドモデルはプロバイダーの契約やクレジットが必要な場合があり、レンタルGPUは貸し手が課金します。"
          },
          {
            q: "MacやWindows PCで動きますか?",
            a: "llama.cpp経由で使えます。READMEはApple silicon、Windows、CPUのみの環境を`openjet setup`でそちらに案内します。専用の高速エンジンはLinuxとNVIDIAカード向けです。"
          },
          {
            q: "OpenJetは誰が作っていますか?",
            a: "リポジトリはGitHubアカウントL-Forsterの名前で公開されています。サイトには会社名も連絡先もなく、リンクはDiscordとGitHubのみです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "OpenJetは、ローカルのコーディングモデル、エージェント、他ツール向けサーバーをまとめて使いたい開発者、特にLinuxと24GBのNVIDIAカードを持つ人に向きます。前面の速度値は開発元による単一GPUの結果で、他の環境はllama.cppになるため、まず自分の環境を確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[OpenJet公式サイト](https://www.openjet.dev/) — 主張、ハードウェア、ベンチマークの注記、FAQ。2027年1月1日確認。",
          "[OpenJetリポジトリ](https://github.com/L-Forster/open-jet) — README、ライセンス、導入手順。2027年1月1日確認。",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 導入モードと承認。2026年12月25日確認。",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026年11月25日のv0.5.6とv0.5.5のノート。2027年1月1日確認。",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — バージョン0.5.6、Python 3.10以降。2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenCode Review](/ja/power-local-llm/opencode-review) — MITライセンスのターミナル型コーディングエージェント。",
          "[Aider Review](/ja/power-local-llm/aider-review) — ターミナル型ペアプログラマー。",
          "[Crush Review](/ja/power-local-llm/crush-review) — ソース閲覧可ライセンスのターミナル型エージェント。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "OpenJet评测：给Claude Code用的本地模型服务器",
    seoTitle: "OpenJet评测：为Claude Code提供本地模型",
    intro: "[OpenJet](https://www.openjet.dev/) 是采用 AGPL-3.0 许可的编程智能体兼本地模型服务器，面向终端和 Python 项目。0.5.6 版于 2026 年 11 月 25 日发布。本评测基于官网、[代码仓库](https://github.com/L-Forster/open-jet)、文档和 PyPI 页面。",
    metaDescription: "OpenJet评测：一个免费的本地模型服务器，供 Claude Code、Codex、OpenCode 和 OpenClaw 使用。介绍安装步骤、显卡与驱动要求、云模式和限制。",
    twitterDescription: "OpenJet评测：一个免费的本地模型服务器，供 Claude Code、Codex、OpenCode 和 OpenClaw 使用。介绍安装步骤、显卡与驱动要求、云模式和限制。",
    audience: "拥有 NVIDIA 显卡的开发者，想了解 OpenJet 的要求、费用、安装方式，以及哪些速度说法缺少来源佐证。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet 评测",
    targetKeywords: [
      "openjet 评测",
      "open-jet",
      "openjet llama.cpp 速度",
      "openjet claude code 本地",
      "本地编程智能体 rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet 会配置本地编程模型，并通过一个免费的 AGPL-3.0 服务器提供给 Claude Code、Codex、OpenCode 和 OpenClaw。****“比 llama.cpp 快 2 倍”是厂商自己在 RTX 3090 和 Linux 引擎上的测量；其他硬件使用 llama.cpp。**",
    quickAnswerTop: {
      zh: {
        question: "OpenJet 能给 Claude Code 提供本地模型吗？",
        answer: "可以。据[官网](https://www.openjet.dev/)介绍，`openjet setup` 按硬件挑选模型，`openjet serve` 启动服务，`openjet connect claude-code` 显示配置。更快的专用引擎需要 Linux 和 NVIDIA 显卡。",
        bullets: [
          "用 pipx 安装，随后 openjet setup 会为你的硬件挑选模型。",
          "据作者称，安装完成后本地推理和终端智能体可离线运行。",
          "开源许可 AGPL-3.0；使用本地模型无需 API 订阅。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 OpenJet 之前",
        anchor: "before-you-install"
      },
      {
        label: "OpenJet 是什么？",
        anchor: "what-is-openjet"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装 OpenJet",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "官方文档列出的功能",
        anchor: "key-features"
      },
      {
        label: "数据流与云模式",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
            text: "OpenJet 是一款免费的终端编程智能体，会配置本地模型，也可把它提供给 Claude Code、Codex、OpenCode 和 OpenClaw。"
          },
          {
            type: "plain-terms",
            text: "用 pipx 安装，让 openjet setup 为你的硬件挑选模型，然后使用它自带的智能体编程，或让其他工具连接它的本地服务器。"
          }
        ],
        items: [
          "维护情况：0.5.6 版于 2026 年 11 月 25 日在 GitHub 和 PyPI 发布。",
          "许可：AGPL-3.0 开源；据官网称，本地模型无需 API 订阅。",
          "引擎：Linux 下的 NVIDIA 专用引擎（Qwen3.8-27B 需 24 GB，Inkling 2 Mini 需 6 至 12 GB）；其余通过 llama.cpp 运行。",
          "云端选项：Slipstream 模式会把内容发送给云端模型，需要联网。"
        ],
        callouts: [
          {
            type: "note",
            text: "仅依据项目公开来源。PromptQuorum 未安装、运行或测量 OpenJet。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OpenJet 之前",
        content: "**“2 倍”的标题只适用于特定机器上的一个模型，请先检查你的硬件。**",
        items: [
          "标题没有说明的事：据[官方网站](https://www.openjet.dev/)，121.2 对 60.7 词元/秒的结果是在 RTX 3090 上的一次对话，上下文为 106K 词元。OpenJet 测于 11月17日，llama.cpp 测于 10月29日，两次运行的文件审阅提示词也略有不同。",
          "硬件限制：据 [README](https://github.com/L-Forster/open-jet)，Qwen3.8-27B 引擎需要 Linux 和 24 GB 以上 NVIDIA 显存，6 至 12 GB 显卡另有 Inkling 2 Mini 引擎；Apple 芯片、Windows 和纯 CPU 系统使用 llama.cpp。",
          "注意：据 README，较小显卡的结果是通过限制引擎显存模拟得出的，社区基准表为空。Slipstream 模式会把内容发送给云端模型，网站上租用 GPU 的部署链接带有推荐参数。",
          "已知问题：两个未解决的 [Issue](https://github.com/L-Forster/open-jet/issues) 之一报告，Qwen3.8-27B 引擎的 Q5_K_M 版本调用工具失败（用户报告，2026年11月9日提出）。",
          "替代方案：如果想要不带专用引擎的编程智能体，可看 [OpenCode](/zh/power-local-llm/opencode-review)、[Aider](/zh/power-local-llm/aider-review) 或 [Crush](/zh/power-local-llm/crush-review)。"
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "OpenJet 是什么？",
        content: [
          "**OpenJet 是一个 Python 包和命令行工具，它配置本地编程模型，运行自己的终端编程智能体，并可把模型提供给其他编程工具。** GitHub 简介称其为“An offline coding agent for local models”；代码发布在 [L-Forster/open-jet](https://github.com/L-Forster/open-jet)。",
          "据官网，`openjet setup` 会检测你的 GPU，并下载模型和 OpenJet 预编译的引擎。随后 `openjet serve` 通过 Anthropic Messages API 供 Claude Code 使用，通过 OpenAI Responses API 供 Codex 使用，通过 Chat Completions 供 OpenCode 和 OpenClaw 使用；`openjet connect` 会打印各工具的设置。`openjet project` 在构建时把模型打包进你自己的应用，并通过 Python SDK 调用。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**OpenJet 通过 PyPI 用一条命令安装；官网未列出桌面安装程序。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "终端智能体",
            "获取途径": "`pipx install open-jet`，然后运行 `openjet setup` 和 `openjet`"
          },
          {
            "项目": "集成到应用",
            "获取途径": "`pip install open-jet`，然后在项目文件夹运行 `openjet project`"
          },
          {
            "项目": "官方网站",
            "获取途径": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "项目": "文档",
            "获取途径": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "官网上未找到隐私政策"
          },
          {
            "项目": "源代码",
            "获取途径": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet)，AGPL-3.0"
          }
        ],
        note: "0.5.6 版于 2026年11月25日发布（PyPI 与 GitHub Releases）。README 写的是 `pip install open-jet`，官网写的是 `pipx install open-jet`。"
      },
      setup: {
        id: "setup",
        title: "安装 OpenJet",
        content: [
          "**用 pipx 安装，让 setup 挑选，再连接你的工具。**"
        ],
        numberedItems: [
          "运行 `pipx install open-jet`，或在阅读脚本后运行 `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`。",
          "`openjet setup` 检测显卡并下载模型和引擎。",
          "用 `openjet` 启动内置智能体，或用 `openjet serve` 启动服务器。",
          "运行 `openjet connect claude-code`（或 `codex`、`opencode`、`openclaw`）并粘贴设置。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**快速的专用引擎需要 Linux 和 NVIDIA 显卡；其他情况使用 llama.cpp。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "专用引擎",
            "来源的说法": "Qwen3.8-27B：Linux、NVIDIA RTX 30/40/50、24 GB 以上显存。驱动：README 称 580+（CUDA 13.2），官网称 CUDA 12.8"
          },
          {
            "项目": "其他硬件",
            "来源的说法": "通过 llama.cpp 运行能装下的最佳模型"
          },
          {
            "项目": "较小显卡",
            "来源的说法": "Inkling 2 Mini 引擎：Linux 下 6 至 12 GB 的 NVIDIA 显卡，内存 16 GB 以上"
          },
          {
            "项目": "Python",
            "来源的说法": "3.10 或更高（PyPI）"
          },
          {
            "项目": "网络",
            "来源的说法": "安装时下载需要联网；据官网，之后可离线"
          },
          {
            "项目": "基准测试上下文",
            "来源的说法": "98K 和 106K 词元"
          }
        ],
        note: "据[安装指南](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)，Windows 版引擎仍在开发中，发布前 Windows 使用 llama.cpp。README 与官网给出的驱动版本不同，请安装较新的驱动。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**24 GB NVIDIA，Linux：**OpenJet 引擎运行 Qwen3.8-27B，默认 Q4_K_M。",
          "**6 至 12 GB NVIDIA，Linux：**Inkling 2 Mini 引擎；README 称这些显卡结果是限制显存模拟的。",
          "**其他硬件：**通过 llama.cpp 运行 GGUF 模型，或连接 Ollama、LM Studio 等 OpenAI 兼容服务器。",
          "**上下文：**据[安装指南](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)，默认约 120K 令牌，`openjet setup --long-context` 可达约 234K。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**Claude Code 或 Codex。**继续用熟悉的工具，指向本地服务器。",
          "**终端智能体。**在项目中运行 `openjet` 并确认命令。",
          "**自己的应用。**用 `openjet project` 打包模型，从 Python 调用。"
        ]
      },
      features: {
        id: "key-features",
        title: "官方文档列出的功能",
        content: [
          "**以下各项均来自官网或文档。**"
        ],
        items: [
          "**自带编程智能体。** 据入门指南，这是一个经批准后才执行 shell 命令的终端智能体；批准机制在那里没有详细说明。",
          "**本地服务器。** `openjet serve` 把模型提供给 Claude Code、Codex、OpenCode 和 OpenClaw。",
          "**其他模型。** 可通过 llama.cpp 运行其他 GGUF 模型，或连接 Ollama、LM Studio 等兼容 OpenAI 的服务器；引擎的速度结果仅适用于其支持的 Qwen3.8-27B 配置。",
          "**Slipstream。** 据官网，云端模型（Codex 或 OpenRouter）负责规划和审查，本地模型负责编辑和测试；经云端转发的内容会离开你的机器。",
          "**Python SDK。** `openjet project` 在构建时选择并打包模型；SDK 在运行时从不下载模型。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流与云模式",
        content: [
          "**据官网，模型和运行环境装好后，本地推理和终端智能体可以离线运行；安装过程本身会下载引擎和模型。** Slipstream 或其他云端模型会把内容发给你选择的服务商，官网称经云端转发的内容会离开你的机器。",
          "据[安装指南](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)，`openjet setup` 从该项目的 GitHub 发布页下载预编译引擎包。OpenJet 还有需用户同意的匿名遥测：据[遥测说明](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md)，它默认关闭，应用在首次运行时询问；同意后会向项目的收集服务器发送安装与会话 ID、硬件、模型和性能数据以及工具名称，不发送提示词内容或文件路径。`/telemetry off` 可再次关闭。网站上未找到隐私政策页面。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为厂商说明；处理私有代码前，请自行检查网络流量和命令确认机制。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**NVIDIA 驱动过旧：**请更新；若引擎无法安装，setup 会说明原因并改用 llama.cpp。",
          "**从源码编译：**需要 nvcc 和约 22 GiB 内存，使用预编译包可避免。",
          "**Q5_K_M 版本：**2026 年 11 月 9 日的一份[用户报告](https://github.com/L-Forster/open-jet/issues/32)称工具调用失败。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac、Windows、Linux",
            "价格/许可证": "免费增值/MIT",
            "主要区别": "MIT 许可的终端与桌面编程智能体"
          },
          {
            "应用": "[Aider](/zh/power-local-llm/aider-review)",
            "平台": "Mac、Windows、Linux",
            "价格/许可证": "免费/Apache 2.0",
            "主要区别": "支持多文件 git 差异的终端结对编程工具"
          },
          {
            "应用": "[Crush](/zh/power-local-llm/crush-review)",
            "平台": "Mac、Windows、Linux",
            "价格/许可证": "免费/FSL-1.1-MIT",
            "主要区别": "面向本地或云端模型的终端智能体，源代码可查看"
          }
        ],
        note: "最新许可证与支持平台请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "OpenJet 能和 Claude Code 一起用吗？",
            a: "据官网介绍可以：`openjet serve` 提供 Anthropic Messages API，`openjet connect` 显示要粘贴到 Claude Code 的设置。"
          },
          {
            q: "OpenJet 免费吗？",
            a: "软件以 AGPL-3.0 开源，据官网本地模型无需 API 订阅；硬件需自备。通过 Slipstream 使用的云端模型可能需要服务商的订阅或额度，租用的 GPU 由出租方计费。"
          },
          {
            q: "能在 Mac 或 Windows 电脑上运行吗？",
            a: "可以，通过 llama.cpp：README 让 Apple 芯片、Windows 和纯 CPU 系统经 `openjet setup` 使用它。专用高速引擎面向带 NVIDIA 显卡的 Linux。"
          },
          {
            q: "OpenJet 是谁做的？",
            a: "代码仓库发布在 GitHub 账号 L-Forster 名下；官网没有公司名称，没有联系地址，只链接到 Discord 和 GitHub。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "OpenJet 适合希望把本地编程模型、智能体和供其他编程工具使用的服务器合在一起的开发者，尤其是使用 Linux 和 24 GB NVIDIA 显卡者。主打速度是厂商单 GPU 的自测结果，其他硬件会回退到 llama.cpp，请先核对硬件。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[OpenJet 官网](https://www.openjet.dev/) — 说法、硬件、基准脚注和常见问题，查阅于 2027年1月1日。",
          "[OpenJet 代码仓库](https://github.com/L-Forster/open-jet) — README、许可证和安装步骤，查阅于 2027年1月1日。",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 安装模式与批准，查阅于 2026年12月25日。",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026年11月25日的 v0.5.6 和 v0.5.5 说明，查阅于 2027年1月1日。",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — 0.5.6 版，Python 3.10 或更高，查阅于 2027年1月1日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenCode Review](/zh/power-local-llm/opencode-review) — MIT 许可的终端编程智能体。",
          "[Aider Review](/zh/power-local-llm/aider-review) — 终端结对编程工具。",
          "[Crush Review](/zh/power-local-llm/crush-review) — 源代码可查看许可的终端智能体。",
          "[本地大模型软件目录](/zh/directory)"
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة OpenJet: خادم نموذج محلي لأداة Claude Code",
    seoTitle: "مراجعة OpenJet: نماذج محلية لأداة Claude Code",
    intro: "[OpenJet](https://www.openjet.dev/) وكيل برمجة وخادم نماذج محلية برخصة AGPL-3.0 للطرفية ولمشاريع بايثون. صدر الإصدار 0.5.6 في 25 نوفمبر 2026. تستند المراجعة إلى الموقع الرسمي و[المستودع](https://github.com/L-Forster/open-jet) وتوثيقه وصفحة PyPI.",
    metaDescription: "مراجعة OpenJet: خادم نموذج محلي مجاني لأدوات Claude Code وCodex وOpenCode وOpenClaw. خطوات التثبيت ومتطلبات البطاقة والتعريف والوضع السحابي.",
    twitterDescription: "مراجعة OpenJet: خادم نموذج محلي مجاني لأدوات Claude Code وCodex وOpenCode وOpenClaw. خطوات التثبيت ومتطلبات البطاقة والتعريف والوضع السحابي.",
    audience: "مطورون يملكون بطاقة NVIDIA ويريدون معرفة ما يتطلبه OpenJet وتكلفته وطريقة تثبيته وأي ادعاءات سرعة لا تؤكدها المصادر.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة openjet",
    targetKeywords: [
      "مراجعة openjet",
      "open-jet",
      "سرعة openjet مقابل llama.cpp",
      "openjet مع claude code محليا",
      "وكيل برمجة محلي rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**يجهّز OpenJet نموذج برمجة محليًا ويقدّمه إلى Claude Code وCodex وOpenCode وOpenClaw من خادم واحد مجاني برخصة AGPL-3.0.** **أما رقم «أسرع مرتين من llama.cpp» فقياس المطور نفسه على RTX 3090 بمحرك لينكس؛ والعتاد الآخر يعمل عبر llama.cpp.**",
    quickAnswerTop: {
      ar: {
        question: "هل يقدّم OpenJet نموذجًا محليًا إلى Claude Code؟",
        answer: "نعم، بحسب [الموقع الرسمي](https://www.openjet.dev/): يختار `openjet setup` نموذجًا لعتادك، ويشغّله `openjet serve`، ويعرض `openjet connect claude-code` الإعدادات. والمحركات الخاصة الأسرع تتطلب لينكس وبطاقة NVIDIA.",
        bullets: [
          "يُثبَّت عبر pipx، ثم يختار openjet setup نموذجًا يناسب عتادك.",
          "يعمل الاستدلال المحلي ووكيل الطرفية دون اتصال بعد الإعداد، بحسب المطوّر.",
          "مفتوح المصدر برخصة AGPL-3.0؛ ولا يتطلب اشتراك API للنماذج المحلية."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت OpenJet",
        anchor: "before-you-install"
      },
      {
        label: "ما هو OpenJet؟",
        anchor: "what-is-openjet"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "تثبيت OpenJet",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "النماذج المحلية المدعومة",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات بحسب توثيق المشروع",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والوضع السحابي",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "OpenJet وكيل برمجة مجاني للطرفية يجهّز نموذجًا محليًا ويمكنه أيضًا تقديمه إلى Claude Code وCodex وOpenCode وOpenClaw."
          },
          {
            type: "plain-terms",
            text: "تثبّته عبر pipx، ثم يختار openjet setup نموذجًا يناسب عتادك، وبعدها تبرمج بوكيله أو توجّه أداة أخرى إلى خادمه المحلي."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 0.5.6 في 25 نوفمبر 2026 على GitHub وPyPI.",
          "الرخصة: مفتوح المصدر برخصة AGPL-3.0؛ ولا تتطلب النماذج المحلية اشتراك API بحسب الموقع.",
          "المحرك: محركات خاصة لبطاقات NVIDIA على لينكس (24 GB لنموذج Qwen3.8-27B، و6 إلى 12 GB لنموذج Inkling 2 Mini)؛ وما عدا ذلك يعمل عبر llama.cpp.",
          "الخيار السحابي: يرسل وضع Slipstream المحتوى إلى نموذج سحابي ويتطلب اتصالًا بالإنترنت."
        ],
        callouts: [
          {
            type: "note",
            text: "مبني على مصادر المشروع فقط. لم تثبّت PromptQuorum أداة OpenJet ولم تشغّلها ولم تقِس أداءها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenJet",
        content: "**عبارة المضاعفة مرتين تخص نموذجًا واحدًا على نوع محدد من الأجهزة، فتحقق من عتادك أولًا.**",
        items: [
          "ما تتركه العبارة: بحسب [الموقع الرسمي](https://www.openjet.dev/) فإن النتيجة 121.2 مقابل 60.7 رمزًا في الثانية هي محادثة واحدة على RTX 3090 بسياق 106K رمز. قيس OpenJet في 17 نوفمبر وllama.cpp في 29 أكتوبر، ويختلف نص طلب مراجعة الملفات قليلًا بين التشغيلين.",
          "حدود العتاد: بحسب [README](https://github.com/L-Forster/open-jet) يتطلب محرك Qwen3.8-27B نظام لينكس وذاكرة NVIDIA بسعة 24 GB فأكثر، ويغطي محرك Inkling 2 Mini البطاقات من 6 إلى 12 GB؛ أما Apple silicon وويندوز والأنظمة المعتمدة على المعالج فتستخدم llama.cpp.",
          "تنبيه: بحسب README جرت محاكاة نتائج البطاقات الأصغر بتقييد ذاكرة المحرك، وجدول قياسات المجتمع فارغ. يرسل وضع Slipstream المحتوى إلى نموذج سحابي، وتحمل روابط نشر وحدات GPU المستأجرة في الموقع معاملات إحالة.",
          "مشكلة معروفة: يبلّغ أحد [البلاغين](https://github.com/L-Forster/open-jet/issues) المفتوحين عن فشل استدعاء الأدوات مع نسخة Q5_K_M من محرك Qwen3.8-27B (بلاغ من مستخدم فُتح في 9 نوفمبر 2026).",
          "البدائل: [OpenCode](/ar/power-local-llm/opencode-review) أو [Aider](/ar/power-local-llm/aider-review) أو [Crush](/ar/power-local-llm/crush-review) إن أردت وكيل برمجة دون محرك خاص."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "ما هو OpenJet؟",
        content: [
          "**OpenJet حزمة Python وأداة سطر أوامر تجهّز نموذج برمجة محليًا وتشغّل وكيل برمجة خاصًا بها في الطرفية ويمكنها تقديم النموذج لأدوات برمجة أخرى.** يصفه وصف GitHub بأنه «An offline coding agent for local models»، ويُنشر الكود في [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "بحسب الموقع يكتشف `openjet setup` بطاقة GPU لديك وينزّل نموذجًا والمحرك الجاهز من OpenJet. ثم يتيح `openjet serve` النموذج عبر Anthropic Messages API لـ Claude Code وOpenAI Responses API لـ Codex وChat Completions لـ OpenCode وOpenClaw، ويطبع `openjet connect` إعدادات كل أداة. ويدمج `openjet project` نموذجًا في تطبيقك عند البناء ويستدعيه عبر Python SDK."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت OpenJet بأمر واحد من PyPI؛ ولا يذكر الموقع مثبّتًا لسطح المكتب.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "وكيل الطرفية",
            "طريقة الحصول": "`pipx install open-jet` ثم `openjet setup` و`openjet`"
          },
          {
            "الخيار": "داخل تطبيق",
            "طريقة الحصول": "`pip install open-jet` ثم `openjet project` في مجلد المشروع"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نعثر على سياسة خصوصية في الموقع"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet)، AGPL-3.0"
          }
        ],
        note: "صدر الإصدار 0.5.6 في 25 نوفمبر 2026 (PyPI وGitHub Releases). يعرض README الأمر `pip install open-jet` بينما يعرض الموقع `pipx install open-jet`."
      },
      setup: {
        id: "setup",
        title: "تثبيت OpenJet",
        content: [
          "**ثبّته عبر pipx ودع setup يختار ثم اربط أداتك.**"
        ],
        numberedItems: [
          "نفّذ `pipx install open-jet` أو، بعد قراءة السكربت، `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`.",
          "يكتشف `openjet setup` البطاقة وينزّل النموذج والمحرك.",
          "شغّل الوكيل المدمج بالأمر `openjet` أو الخادم بالأمر `openjet serve`.",
          "نفّذ `openjet connect claude-code` (أو `codex` أو `opencode` أو `openclaw`) والصق الإعدادات."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**المحركات الخاصة السريعة تتطلب لينكس وبطاقة NVIDIA، وما عدا ذلك يستخدم llama.cpp.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "المحرك الخاص",
            "ما تقوله المصادر": "Qwen3.8-27B: لينكس وNVIDIA RTX 30/40/50 وذاكرة 24 GB فأكثر. التعريف: 580 فأحدث (CUDA 13.2) في README، وCUDA 12.8 في الموقع"
          },
          {
            "البند": "عتاد آخر",
            "ما تقوله المصادر": "أفضل نموذج يناسبه عبر llama.cpp"
          },
          {
            "البند": "بطاقات أصغر",
            "ما تقوله المصادر": "محرك Inkling 2 Mini: بطاقات NVIDIA من 6 إلى 12 GB على لينكس مع ذاكرة RAM بسعة 16 GB فأكثر"
          },
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.10 أو أحدث (PyPI)"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب لتنزيلات الإعداد؛ ثم يعمل دون اتصال بحسب الموقع"
          },
          {
            "البند": "سياق القياسات",
            "ما تقوله المصادر": "98K و106K رمز"
          }
        ],
        note: "بحسب [دليل التثبيت](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) ما زالت إصدارات ويندوز من المحرك قيد الإعداد، وحتى صدورها يستخدم ويندوز llama.cpp. ويذكر README والموقع إصدارين مختلفين للتعريف، فثبّت تعريفًا حديثًا."
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية المدعومة",
        items: [
          "**NVIDIA بسعة 24 GB على لينكس:** نموذج Qwen3.8-27B على محرك OpenJet بصيغة Q4_K_M افتراضيًا.",
          "**NVIDIA من 6 إلى 12 GB على لينكس:** محرك Inkling 2 Mini؛ ويقول README إن نتائج هذه البطاقات محاكاة بتقييد الذاكرة.",
          "**عتاد آخر:** نماذج GGUF عبر llama.cpp أو خادم متوافق مع OpenAI مثل Ollama أو LM Studio.",
          "**السياق:** نحو 120K رمز افتراضيًا وحتى نحو 234K بالأمر `openjet setup --long-context` بحسب [الدليل](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**Claude Code أو Codex.** احتفظ بأداتك ووجّهها إلى الخادم المحلي.",
          "**وكيل الطرفية.** شغّل `openjet` داخل مشروع ووافق على الأوامر.",
          "**تطبيقك.** استخدم `openjet project` لتضمين نموذج واستدعائه من بايثون."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات بحسب توثيق المشروع",
        content: [
          "**كل نقطة مأخوذة من الموقع أو التوثيق.**"
        ],
        items: [
          "**وكيل برمجة خاص.** وكيل طرفية ينفّذ أوامر shell بعد الموافقة بحسب دليل البدء؛ ولا يشرح الدليل كيف تعمل الموافقة.",
          "**خادم محلي.** يقدّم `openjet serve` النموذج إلى Claude Code وCodex وOpenCode وOpenClaw.",
          "**نماذج أخرى.** يشغّل نماذج GGUF أخرى عبر llama.cpp أو يتصل بخوادم متوافقة مع OpenAI مثل Ollama وLM Studio؛ ونتائج سرعة المحرك تخص إعداد Qwen3.8-27B المدعوم فقط.",
          "**Slipstream.** نموذج سحابي (Codex أو OpenRouter بحسب الموقع) يخطط ويراجع بينما يحرّر النموذج المحلي ويختبر؛ والمحتوى الموجّه إلى السحابة يغادر جهازك.",
          "**Python SDK.** يختار `openjet project` نموذجًا ويدمجه عند البناء؛ ولا ينزّل الـ SDK أي نموذج أثناء التشغيل."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والوضع السحابي",
        content: [
          "**بحسب الموقع يعمل الاستدلال المحلي ووكيل الطرفية دون اتصال متى ثُبّت النموذج وبيئة التشغيل؛ أما الإعداد نفسه فينزّل المحرك والنموذج.** يرسل Slipstream أو أي نموذج سحابي آخر المحتوى إلى المزوّد الذي تختاره، ويقول الموقع إن المحتوى الموجّه إلى السحابة يغادر جهازك.",
          "بحسب [دليل التثبيت](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md) ينزّل `openjet setup` حزمة محرك مبنية مسبقًا من إصدارات المشروع على GitHub. ولدى OpenJet أيضًا قياس عن بعد مجهول الهوية بالموافقة: بحسب [وثيقة القياس عن بعد](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md) فهو متوقف افتراضيًا، ويسأل التطبيق عند أول تشغيل، وعند الموافقة يرسل معرّفات التثبيت والجلسة وبيانات العتاد والنموذج والأداء وأسماء الأدوات إلى خادم التجميع التابع للمشروع، دون نصوص الأوامر أو مسارات الملفات. ويوقفه الأمر `/telemetry off`. ولم نعثر على سياسة خصوصية في الموقع."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطور؛ فافحص حركة الشبكة وآلية الموافقة على الأوامر بنفسك قبل استخدام شيفرة خاصة."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تعريف NVIDIA قديم:** حدّثه؛ وإذا تعذّر تثبيت المحرك يوضّح setup السبب ويستخدم llama.cpp.",
          "**البناء من المصدر:** يحتاج nvcc ونحو 22 GiB من الذاكرة، والحزمة الجاهزة تغني عن ذلك.",
          "**صيغة Q5_K_M:** يصف [بلاغ مستخدم](https://github.com/L-Forster/open-jet/issues/32) بتاريخ 9 نوفمبر 2026 فشل استدعاء الأدوات."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر/الرخصة",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر/الرخصة": "مجاني مع خطط مدفوعة/MIT",
            "الفرق الرئيسي": "وكيل برمجة للطرفية وسطح المكتب برخصة MIT"
          },
          {
            "التطبيق": "[Aider](/ar/power-local-llm/aider-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر/الرخصة": "مجاني/Apache 2.0",
            "الفرق الرئيسي": "مبرمج مرافق في الطرفية بفروقات git عبر ملفات متعددة"
          },
          {
            "التطبيق": "[Crush](/ar/power-local-llm/crush-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر/الرخصة": "مجاني/FSL-1.1-MIT",
            "الفرق الرئيسي": "وكيل طرفية للنماذج المحلية أو السحابية، وشيفرته المصدرية متاحة للاطلاع"
          }
        ],
        note: "تحقق من الرخصة والمنصات الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل OpenJet مع Claude Code؟",
            a: "بحسب الموقع نعم: يوفّر `openjet serve` واجهة Anthropic Messages، ويعرض `openjet connect` الإعدادات التي تُلصق في Claude Code."
          },
          {
            q: "هل OpenJet مجاني؟",
            a: "البرنامج مفتوح المصدر برخصة AGPL-3.0 ولا تتطلب النماذج المحلية اشتراك API بحسب الموقع؛ والعتاد عليك. وقد تتطلب النماذج السحابية المستخدمة عبر Slipstream اشتراكًا أو رصيدًا لدى مزوّدك، وتُحاسب وحدات GPU المستأجرة من الجهة المؤجرة."
          },
          {
            q: "هل يعمل على Mac أو جهاز Windows؟",
            a: "نعم عبر llama.cpp: يوجّه README أجهزة Apple silicon وويندوز والأنظمة المعتمدة على المعالج إليه عبر `openjet setup`. والمحركات السريعة الخاصة للينكس مع بطاقة NVIDIA."
          },
          {
            q: "من يصنع OpenJet؟",
            a: "يُنشر المستودع تحت حساب GitHub باسم L-Forster؛ ولا يذكر الموقع شركة ولا عنوان تواصل، ولا يرتبط إلا بـ Discord وGitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب OpenJet المطورين الذين يريدون نموذج برمجة محليًا ووكيلًا وخادمًا لأدوات أخرى في حزمة واحدة، خصوصًا على لينكس مع بطاقة NVIDIA بسعة 24 GB. والسرعة المعلنة نتيجة المطور على بطاقة واحدة، وعلى غيرها يعتمد على llama.cpp، فتحقق من عتادك أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع OpenJet](https://www.openjet.dev/) — الادعاءات والعتاد وهوامش القياس والأسئلة الشائعة، قُرئ في 1 يناير 2027.",
          "[مستودع OpenJet](https://github.com/L-Forster/open-jet) — README والرخصة وخطوات التثبيت، قُرئ في 1 يناير 2027.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — أنماط التثبيت والموافقة، قُرئ في 25 ديسمبر 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — الإصدار v0.5.6 في 25 نوفمبر 2026 وملاحظات v0.5.5، قُرئت في 1 يناير 2027.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — الإصدار 0.5.6 وPython 3.10 أو أحدث، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[OpenCode Review](/ar/power-local-llm/opencode-review) — وكيل برمجة للطرفية برخصة MIT.",
          "[Aider Review](/ar/power-local-llm/aider-review) — مبرمج مرافق في الطرفية.",
          "[Crush Review](/ar/power-local-llm/crush-review) — وكيل طرفية برخصة تتيح الاطلاع على المصدر.",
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
    theme: "Local AI Agents & Tool Use",
    title: "OpenJet 리뷰: Claude Code용 로컬 모델 서버",
    seoTitle: "OpenJet 리뷰: Claude Code용 로컬 AI 모델 서버",
    intro: "[OpenJet](https://www.openjet.dev/)은 터미널과 Python 프로젝트용 AGPL-3.0 코딩 에이전트 겸 로컬 모델 서버입니다. 버전 0.5.6은 2026년 11월 25일 출시되었습니다. 이 리뷰는 공식 사이트, [저장소](https://github.com/L-Forster/open-jet), 문서, PyPI 페이지를 바탕으로 합니다.",
    metaDescription: "OpenJet 리뷰: Claude Code, Codex, OpenCode, OpenClaw에 쓰는 무료 로컬 모델 서버입니다. 설치 방법, GPU와 드라이버 요건, 클라우드 모드와 한계를 다룹니다.",
    twitterDescription: "OpenJet 리뷰: Claude Code, Codex, OpenCode, OpenClaw에 쓰는 무료 로컬 모델 서버입니다. 설치 방법, GPU와 드라이버 요건, 클라우드 모드와 한계를 다룹니다.",
    audience: "NVIDIA GPU를 가진 개발자로서 OpenJet에 필요한 환경, 비용, 설치 방법, 그리고 출처로 확인되지 않은 속도 주장을 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openjet 리뷰",
    targetKeywords: [
      "openjet 리뷰",
      "open-jet",
      "openjet llama.cpp 속도",
      "openjet claude code 로컬",
      "로컬 코딩 에이전트 rtx 3090",
      "openjet slipstream"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    leadAnswerBlock: "**OpenJet은 로컬 코딩 모델을 설정해 하나의 무료 AGPL-3.0 서버에서 Claude Code, Codex, OpenCode, OpenClaw에 제공합니다.** **\"llama.cpp보다 2배 빠름\"은 RTX 3090과 Linux 엔진에서 개발사가 직접 잰 값이며, 다른 하드웨어는 llama.cpp로 실행됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "OpenJet이 Claude Code에 로컬 모델을 제공할 수 있나요?",
        answer: "네. [공식 사이트](https://www.openjet.dev/)에 따르면 `openjet setup`이 하드웨어에 맞는 모델을 고르고, `openjet serve`가 실행하며, `openjet connect claude-code`가 설정을 보여 줍니다. 더 빠른 전용 엔진은 Linux와 NVIDIA 카드가 필요합니다.",
        bullets: [
          "pipx로 설치하면 openjet setup이 하드웨어에 맞는 모델을 고릅니다.",
          "제작자에 따르면 설정 후 로컬 추론과 터미널 에이전트는 오프라인으로 동작합니다.",
          "AGPL-3.0 오픈 소스이며, 로컬 모델에는 API 구독이 필요 없습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "OpenJet 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "OpenJet이란?",
        anchor: "what-is-openjet"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "OpenJet 설치",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "지원하는 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "공식 문서에 나온 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 클라우드 모드",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "OpenJet은 로컬 모델을 설정해 주고, 이를 Claude Code, Codex, OpenCode, OpenClaw에도 제공할 수 있는 무료 터미널 코딩 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "pipx로 설치하고 openjet setup이 하드웨어에 맞는 모델을 고르게 한 뒤, 자체 에이전트로 코딩하거나 다른 도구를 로컬 서버에 연결합니다."
          }
        ],
        items: [
          "유지 보수: 버전 0.5.6은 2026년 11월 25일 GitHub와 PyPI에 출시되었습니다.",
          "라이선스: AGPL-3.0 오픈 소스이며, 사이트에 따르면 로컬 모델에는 API 구독이 필요 없습니다.",
          "엔진: Linux용 NVIDIA 전용 엔진(Qwen3.8-27B는 24GB, Inkling 2 Mini는 6~12GB). 그 밖에는 llama.cpp로 실행됩니다.",
          "클라우드 옵션: Slipstream 모드는 클라우드 모델로 내용을 보내므로 연결이 필요합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트 공개 자료만 근거로 합니다. PromptQuorum은 OpenJet을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenJet 설치 전에",
        content: "**“2배”라는 제목은 특정 기기의 모델 하나에 해당하므로 먼저 하드웨어를 확인하십시오.**",
        items: [
          "제목이 말하지 않는 점: [공식 사이트](https://www.openjet.dev/)에 따르면 121.2 대 60.7 토큰/초는 RTX 3090에서 컨텍스트 106K 토큰으로 진행한 대화 한 번의 결과입니다. OpenJet은 11월 17일, llama.cpp는 10월 29일에 측정했으며 파일 검토 프롬프트도 두 실행에서 조금 다릅니다.",
          "하드웨어 한계: [README](https://github.com/L-Forster/open-jet)에 따르면 Qwen3.8-27B 엔진은 Linux와 24GB 이상의 NVIDIA 메모리가 필요하고, 6~12GB 카드는 별도의 Inkling 2 Mini 엔진이 맡습니다. Apple 실리콘, Windows, CPU 전용 시스템은 llama.cpp를 씁니다.",
          "주의: README에 따르면 더 작은 카드의 결과는 엔진 메모리를 제한해 모의로 얻은 것이며, 커뮤니티 벤치마크 표는 비어 있습니다. Slipstream 모드는 클라우드 모델로 내용을 보내고, 사이트의 GPU 대여 배포 링크에는 추천 파라미터가 붙어 있습니다.",
          "알려진 문제: 열려 있는 [이슈](https://github.com/L-Forster/open-jet/issues) 두 건 중 하나는 Qwen3.8-27B 엔진의 Q5_K_M 변형에서 도구 호출이 실패한다는 보고입니다(사용자 보고, 2026년 11월 9일 등록).",
          "대안: 전용 엔진 없이 쓰는 코딩 에이전트를 원한다면 [OpenCode](/ko/power-local-llm/opencode-review), [Aider](/ko/power-local-llm/aider-review), [Crush](/ko/power-local-llm/crush-review)가 있습니다."
        ]
      },
      overview: {
        id: "what-is-openjet",
        title: "OpenJet이란?",
        content: [
          "**OpenJet은 로컬 코딩 모델을 설정하고, 자체 터미널 코딩 에이전트를 실행하며, 그 모델을 다른 코딩 도구에 제공할 수 있는 Python 패키지이자 명령줄 도구입니다.** GitHub 설명은 “An offline coding agent for local models”이며, 코드는 [L-Forster/open-jet](https://github.com/L-Forster/open-jet)에 공개되어 있습니다.",
          "사이트에 따르면 `openjet setup`은 GPU를 찾아 모델과 OpenJet의 사전 빌드 엔진을 내려받습니다. 이어서 `openjet serve`가 Claude Code에는 Anthropic Messages API, Codex에는 OpenAI Responses API, OpenCode와 OpenClaw에는 Chat Completions로 모델을 제공하고, `openjet connect`가 각 도구의 설정을 출력합니다. `openjet project`는 빌드 때 모델을 자체 앱에 포함하고 Python SDK로 호출합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**OpenJet은 PyPI에서 명령 하나로 설치하며, 사이트에는 데스크톱 설치 프로그램이 나와 있지 않습니다.**"
        ],
        columns: [
          "항목",
          "방법"
        ],
        rows: [
          {
            "항목": "터미널 에이전트",
            "방법": "`pipx install open-jet` 다음에 `openjet setup`과 `openjet`"
          },
          {
            "항목": "앱 안에 포함",
            "방법": "`pip install open-jet` 다음에 프로젝트 폴더에서 `openjet project`"
          },
          {
            "항목": "웹사이트",
            "방법": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "항목": "문서",
            "방법": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "사이트에서 개인정보 처리방침을 찾지 못했습니다"
          },
          {
            "항목": "소스 코드",
            "방법": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        note: "0.5.6 버전은 2026년 11월 25일에 공개되었습니다(PyPI와 GitHub Releases). README는 `pip install open-jet`, 사이트는 `pipx install open-jet`를 안내합니다."
      },
      setup: {
        id: "setup",
        title: "OpenJet 설치",
        content: [
          "**pipx로 설치하고 setup이 고르게 한 뒤 도구를 연결합니다.**"
        ],
        numberedItems: [
          "`pipx install open-jet`을 실행하거나, 스크립트를 읽은 뒤 `curl -fsSL https://github.com/L-Forster/open-jet/releases/latest/download/install.sh | sh`를 실행합니다.",
          "`openjet setup`이 GPU를 감지해 모델과 엔진을 내려받습니다.",
          "내장 에이전트는 `openjet`, 서버는 `openjet serve`로 실행합니다.",
          "`openjet connect claude-code`(`codex`, `opencode`, `openclaw`)를 실행해 설정을 붙여 넣습니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**빠른 전용 엔진은 Linux와 NVIDIA 카드가 필요하며, 그 밖에는 llama.cpp를 씁니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "전용 엔진",
            "출처의 설명": "Qwen3.8-27B: Linux, NVIDIA RTX 30/40/50, VRAM 24GB 이상. 드라이버는 README 580+(CUDA 13.2), 웹사이트 CUDA 12.8"
          },
          {
            "항목": "그 밖의 하드웨어",
            "출처의 설명": "들어가는 가장 좋은 모델을 llama.cpp로 실행"
          },
          {
            "항목": "더 작은 카드",
            "출처의 설명": "Inkling 2 Mini 엔진: Linux의 6~12GB NVIDIA 카드, RAM 16GB 이상"
          },
          {
            "항목": "Python",
            "출처의 설명": "3.10 이상(PyPI)"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "설정 때 내려받기에 필요하며, 사이트에 따르면 이후에는 오프라인"
          },
          {
            "항목": "벤치마크 컨텍스트",
            "출처의 설명": "98K 및 106K 토큰"
          }
        ],
        note: "[설치 안내서](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)에 따르면 Windows용 엔진 빌드는 개발 중이며, 출시 전까지 Windows는 llama.cpp를 씁니다. README와 웹사이트의 드라이버 버전이 다르므로 최신 드라이버를 설치하세요."
      },
      localModels: {
        id: "local-models",
        title: "지원하는 로컬 모델",
        items: [
          "**24GB NVIDIA, Linux:** OpenJet 엔진의 Qwen3.8-27B, 기본 Q4_K_M.",
          "**6~12GB NVIDIA, Linux:** Inkling 2 Mini 엔진. README에 따르면 이 결과는 메모리를 제한해 모의한 것입니다.",
          "**기타 하드웨어:** llama.cpp의 GGUF 모델, 또는 Ollama나 LM Studio 같은 OpenAI 호환 서버.",
          "**컨텍스트:** [설치 안내서](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)에 따르면 기본 약 120K 토큰, `openjet setup --long-context`로 약 234K까지."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "**Claude Code나 Codex.** 쓰던 도구를 그대로 로컬 서버에 연결합니다.",
          "**터미널 에이전트.** 프로젝트에서 `openjet`을 실행하고 명령을 승인합니다.",
          "**내 앱.** `openjet project`로 모델을 묶어 Python에서 호출합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "공식 문서에 나온 기능",
        content: [
          "**각 항목은 웹사이트나 문서에서 가져왔습니다.**"
        ],
        items: [
          "**자체 코딩 에이전트.** 시작 가이드에 따르면 승인을 거쳐 셸 명령을 실행하는 터미널 에이전트이며, 승인 방식은 자세히 나와 있지 않습니다.",
          "**로컬 서버.** `openjet serve`가 Claude Code, Codex, OpenCode, OpenClaw에 모델을 제공합니다.",
          "**다른 모델.** llama.cpp로 다른 GGUF 모델을 실행하거나 Ollama, LM Studio 같은 OpenAI 호환 서버에 연결합니다. 엔진의 속도 결과는 지원하는 Qwen3.8-27B 구성에만 해당합니다.",
          "**Slipstream.** 사이트에 따르면 클라우드 모델(Codex 또는 OpenRouter)이 계획과 검토를 맡고 로컬 모델이 편집과 테스트를 맡으며, 클라우드로 보내진 내용은 기기를 떠납니다.",
          "**Python SDK.** `openjet project`가 빌드 때 모델을 골라 포함하며, SDK는 실행 중에 모델을 내려받지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 클라우드 모드",
        content: [
          "**사이트에 따르면 모델과 런타임을 설치한 뒤에는 로컬 추론과 터미널 에이전트가 오프라인으로 동작하며, 설정 과정 자체는 엔진과 모델을 내려받습니다.** Slipstream이나 다른 클라우드 모델은 선택한 제공업체로 내용을 보내며, 사이트는 클라우드로 보내진 내용이 기기를 떠난다고 밝힙니다.",
          "[설치 안내서](https://github.com/L-Forster/open-jet/blob/master/docs/installation.md)에 따르면 `openjet setup`은 프로젝트의 GitHub 릴리스에서 미리 빌드한 엔진 묶음을 내려받습니다. OpenJet에는 동의해야 켜지는 익명 텔레메트리도 있습니다. [텔레메트리 문서](https://github.com/L-Forster/open-jet/blob/master/docs/telemetry.md)에 따르면 기본은 꺼짐이고 첫 실행 때 앱이 묻습니다. 동의하면 설치·세션 ID, 하드웨어·모델·성능 데이터, 도구 이름이 프로젝트 수집 서버로 전송되며 프롬프트 내용과 파일 경로는 보내지 않습니다. `/telemetry off`로 다시 끕니다. 사이트에서 개인정보 처리방침은 찾지 못했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명입니다. 비공개 코드를 쓰기 전에 네트워크 트래픽과 명령 승인 방식을 직접 확인하세요."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**오래된 NVIDIA 드라이버:** 업데이트하세요. 엔진을 설치할 수 없으면 setup이 이유를 알리고 llama.cpp를 씁니다.",
          "**소스 빌드:** nvcc와 약 22GiB RAM이 필요합니다. 미리 빌드한 묶음을 쓰면 필요 없습니다.",
          "**Q5_K_M 버전:** 2026년 11월 9일의 [사용자 보고](https://github.com/L-Forster/open-jet/issues/32)는 도구 호출 실패를 설명합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격/라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "부분 유료/MIT",
            "주요 차이": "MIT 라이선스의 터미널·데스크톱 코딩 에이전트"
          },
          {
            "앱": "[Aider](/ko/power-local-llm/aider-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료/Apache 2.0",
            "주요 차이": "여러 파일의 git diff를 다루는 터미널 페어 프로그래머"
          },
          {
            "앱": "[Crush](/ko/power-local-llm/crush-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료/FSL-1.1-MIT",
            "주요 차이": "로컬 또는 클라우드 모델용 터미널 에이전트, 소스 열람 가능"
          }
        ],
        note: "최신 라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OpenJet은 Claude Code와 함께 쓸 수 있습니까?",
            a: "웹사이트에 따르면 가능합니다. `openjet serve`가 Anthropic Messages API를 제공하고 `openjet connect`가 Claude Code에 붙여 넣을 설정을 보여 줍니다."
          },
          {
            q: "OpenJet은 무료입니까?",
            a: "소프트웨어는 AGPL-3.0 오픈 소스이며 사이트에 따르면 로컬 모델에는 API 구독이 필요 없습니다. 하드웨어는 직접 준비해야 합니다. Slipstream으로 쓰는 클라우드 모델은 제공업체의 구독이나 크레딧이 필요할 수 있고, 대여 GPU는 대여 업체가 청구합니다."
          },
          {
            q: "Mac이나 Windows PC에서 실행됩니까?",
            a: "llama.cpp를 통해 가능합니다. README는 Apple 실리콘, Windows, CPU 전용 시스템을 `openjet setup`으로 그쪽에 연결합니다. 전용 고속 엔진은 NVIDIA 카드가 있는 Linux용입니다."
          },
          {
            q: "OpenJet은 누가 만듭니까?",
            a: "저장소는 GitHub 계정 L-Forster 아래 공개되어 있으며, 사이트에는 회사 이름도 연락처도 없고 Discord와 GitHub 링크만 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "OpenJet은 로컬 코딩 모델, 에이전트, 다른 코딩 도구용 서버를 한 번에 원하는 개발자, 특히 Linux와 24GB NVIDIA 카드 사용자에게 맞습니다. 내세우는 속도는 개발사의 단일 GPU 결과이고 다른 환경에서는 llama.cpp로 실행되므로 하드웨어부터 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OpenJet 웹사이트](https://www.openjet.dev/) — 주장, 하드웨어, 벤치마크 각주, FAQ, 2027년 1월 1일 확인.",
          "[OpenJet 저장소](https://github.com/L-Forster/open-jet) — README, 라이선스, 설치 방법, 2027년 1월 1일 확인.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 설치 방식과 승인, 2026년 12월 25일 확인.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026년 11월 25일의 v0.5.6과 v0.5.5 노트, 2027년 1월 1일 확인.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — 0.5.6 버전, Python 3.10 이상, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenCode Review](/ko/power-local-llm/opencode-review) — MIT 라이선스의 터미널 코딩 에이전트.",
          "[Aider Review](/ko/power-local-llm/aider-review) — 터미널 페어 프로그래머.",
          "[Crush Review](/ko/power-local-llm/crush-review) — 소스를 열람할 수 있는 라이선스의 터미널 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
