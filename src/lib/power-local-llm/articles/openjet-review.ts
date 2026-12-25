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
    "originalSource": "https://www.openjet.dev/",
    "nugget": {
      "angle": "the 2× speed headline covers one setup",
      "fact": "OpenJet's 2× headline is the maker's own run on one RTX 3090 (OpenJet measured on 17 November, llama.cpp on 29 October), and the custom engine needs Linux and 24 GB of NVIDIA memory; other hardware runs on llama.cpp.",
      "sourceUrl": "https://www.openjet.dev/",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet Review: The 2× Speedup Needs a 24 GB NVIDIA GPU",
    "seoTitle": "OpenJet: The 2x Speedup Needs a 24 GB NVIDIA Card",
    "intro": "[OpenJet](https://www.openjet.dev/) is an AGPL-3.0 coding agent and local model server for the terminal and for Python projects. Version 0.5.6 was published on 25 November 2026. This review reflects the official site, the [repository](https://github.com/L-Forster/open-jet), its documentation and the PyPI listing, read on 25 December 2026; PromptQuorum has not installed or tested OpenJet.",
    "metaDescription": "OpenJet's 2x speedup over llama.cpp is the maker's own result on one RTX 3090 with a Linux engine. Hardware limits, cloud mode and alternatives.",
    "twitterDescription": "OpenJet review: the 2x speedup is a single-GPU result by the maker, and the custom engine needs Linux and 24 GB of NVIDIA memory.",
    "audience": "Developers with an NVIDIA GPU who want to know what OpenJet needs, what it costs, how it installs and which speed claims the sources leave unconfirmed.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet review",
    "targetKeywords": [
      "openjet review",
      "open-jet",
      "openjet llama.cpp speed",
      "openjet claude code local",
      "local coding agent rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet is a free, AGPL-3.0 local AI coding agent for the terminal that also serves local models to tools such as Claude Code and Codex.** **Its \"2× faster than llama.cpp\" headline is the maker's own measurement on one RTX 3090; the custom engine needs Linux and a 24 GB NVIDIA card, and other hardware runs on llama.cpp.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will OpenJet run fast on my computer?",
        "answer": "Only on specific hardware. Per the [official site](https://www.openjet.dev/), the custom engine needs Linux, an NVIDIA RTX 30, 40 or 50-series card with at least 24 GB of VRAM and a CUDA 12.8 driver; other machines get the best model that fits, run through llama.cpp.",
        "bullets": [
          "Installs with pipx, then openjet setup picks a model for your hardware.",
          "Local inference and the terminal agent work offline after setup, per the maker.",
          "Open source under AGPL-3.0; no API subscription is needed for local models."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenJet?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Features in the Project's Documentation",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Cloud Mode",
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
            "text": "OpenJet is a free terminal coding agent that sets up a local model and can also serve it to Claude Code, Codex, OpenCode and OpenClaw."
          },
          {
            "type": "plain-terms",
            "text": "You install it with pipx, let openjet setup pick a model for your hardware, and then code with its own agent or point another tool at its local server."
          }
        ],
        "items": [
          "Maintenance: version 0.5.6 was published on 25 November 2026 on GitHub and PyPI, so no stale-project warning applies.",
          "License: AGPL-3.0 open source; local models need no API subscription, per the site.",
          "Engine: a custom CUDA engine for one model on 24 GB NVIDIA cards under Linux; everything else runs through llama.cpp.",
          "Cloud option: the Slipstream mode sends content to a cloud model and needs a connection."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on project sources only. PromptQuorum has not installed, run or benchmarked OpenJet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenJet",
        "content": "**The 2× speed headline holds for one model on one kind of machine, so check your hardware first.**",
        "items": [
          "What the headline leaves out: per the [official site](https://www.openjet.dev/), the 121.2 versus 60.7 tokens per second result is one conversation on an RTX 3090 with a 106K-token context. OpenJet was measured on 17 November and llama.cpp on 29 October, and the file-review prompt differs slightly between the runs.",
          "Hardware limit: the custom engine needs Linux, an NVIDIA RTX 30, 40 or 50-series card with 24 GB or more and a CUDA 12.8 driver; the [README](https://github.com/L-Forster/open-jet) sends Apple silicon, Windows and CPU-only systems to llama.cpp.",
          "Be careful: per the README, results for smaller cards were simulated by capping the engine's memory, and its community benchmark table is empty. The Slipstream mode sends content to a cloud model, and the site's rented-GPU deploy links carry referral parameters.",
          "Known problem: one of the two open [issues](https://github.com/L-Forster/open-jet/issues) reports a tool-calling failure with the Q5_K_M variant of the Qwen3.8-27B engine (a user report, opened 9 November 2026).",
          "Alternatives: [OpenCode](/power-local-llm/opencode-review), [Aider](/power-local-llm/aider-review) or [Crush](/power-local-llm/crush-review) if you want a coding agent without a custom engine.",
          "What this page adds: the speed conditions, hardware limits and cloud-mode facts in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested OpenJet."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "What Is OpenJet?",
        "content": [
          "**OpenJet is a Python package and command-line tool that sets up a local coding model, runs its own terminal coding agent and can serve the model to other coding tools.** The GitHub description calls it \"An offline coding agent for local models\"; the code is published as [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Per the site, `openjet setup` finds your GPU and downloads a model and OpenJet's prebuilt engine. `openjet serve` then exposes the model through the Anthropic Messages API for Claude Code, the OpenAI Responses API for Codex and Chat Completions for OpenCode and OpenClaw, and `openjet connect` prints the settings for each. `openjet project` bundles a model into your own app at build time and calls it through a Python SDK."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**OpenJet installs with one command from PyPI; the site lists no desktop installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Terminal agent",
            "How to get it": "`pipx install open-jet`, then `openjet setup` and `openjet`"
          },
          {
            "Option": "Inside an app",
            "How to get it": "`pip install open-jet`, then `openjet project` in your project folder"
          },
          {
            "Option": "Website",
            "How to get it": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "No privacy policy found on the site"
          },
          {
            "Option": "Source code",
            "How to get it": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        "note": "Version 0.5.6 was published on 25 November 2026 (PyPI and GitHub Releases). The README shows `pip install open-jet`; the site shows `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The fast custom engine needs Linux and a large NVIDIA card; everything else uses llama.cpp.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Custom engine",
            "What the sources say": "Linux, NVIDIA RTX 30/40/50, 24 GB VRAM or more, CUDA 12.8 driver"
          },
          {
            "Item": "Other hardware",
            "What the sources say": "Best model that fits, run through llama.cpp"
          },
          {
            "Item": "Smaller cards",
            "What the sources say": "README lists a separate engine for 6 to 12 GB cards on Linux with 16 GB RAM or more"
          },
          {
            "Item": "Python",
            "What the sources say": "3.10 or newer (PyPI)"
          },
          {
            "Item": "Internet",
            "What the sources say": "Needed for setup downloads; offline afterwards, per the site"
          },
          {
            "Item": "Benchmark context",
            "What the sources say": "98K and 106K tokens"
          }
        ],
        "note": "The v0.5.5 release notes also mention engine bundles for Linux and Windows; the site and README list the 24 GB engine for Linux only, so Windows support for it is unverified."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Project's Documentation",
        "content": [
          "**Each point comes from the site or the documentation; none was tested.**"
        ],
        "items": [
          "**Own coding agent.** A terminal agent that runs shell commands with approval, per the getting-started guide; how approval works is not detailed there.",
          "**Local server.** `openjet serve` serves the model to Claude Code, Codex, OpenCode and OpenClaw.",
          "**Other models.** Runs other GGUF models through llama.cpp or connects to OpenAI-compatible servers such as Ollama and LM Studio; the engine's speed results apply only to its supported Qwen3.8-27B setup.",
          "**Slipstream.** A cloud model (Codex or OpenRouter, per the site) plans and reviews while the local model edits and tests; cloud-routed content leaves your machine.",
          "**Python SDK.** `openjet project` chooses and bundles a model at build time; the SDK never downloads a model at runtime."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Cloud Mode",
        "content": [
          "**Local inference and the terminal agent work offline once the model and runtime are installed, per the site; setup itself downloads the engine and model.** Slipstream or any other cloud model sends content to the provider you pick, and the site says cloud-routed content leaves your machine.",
          "Neither the README nor the getting-started guide describes telemetry or says where `openjet setup` downloads from, and no privacy policy page was found."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum did not inspect OpenJet's network traffic or its shell-command approval."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed.** The 121.2 and 60.7 tokens per second figures are the maker's; none was reproduced.",
          "**Coding quality.** It depends on the model; no tasks were run, and the output-fidelity tab on the site showed no figures.",
          "**Windows engine.** Release notes mention a Windows bundle; the 24 GB engine is listed for Linux elsewhere.",
          "**Telemetry and download source.** Not documented in the pages read.",
          "**Command approval.** The documentation says shell commands run with approval but gives no details.",
          "**Headquarters.** No privacy policy or imprint was found, so no country is given."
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
            "App": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Terminal and desktop coding agent under the MIT license"
          },
          {
            "App": "[Aider](/power-local-llm/aider-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Terminal pair programmer with multi-file git-native diffs"
          },
          {
            "App": "[Crush](/power-local-llm/crush-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / FSL-1.1-MIT",
            "Key difference": "Terminal coding agent for local or cloud models, source-available"
          }
        ],
        "note": "Check current license and platforms on each project's own page; none of these was tested against OpenJet."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does OpenJet work with Claude Code?",
            "a": "Per the site, yes: `openjet serve` exposes the Anthropic Messages API, and `openjet connect` prints the settings to paste into Claude Code. PromptQuorum did not test it."
          },
          {
            "q": "Is OpenJet free?",
            "a": "The software is open source under AGPL-3.0 and local models need no API subscription, per the site; you supply the hardware. Cloud models used through Slipstream may need a subscription or credits from your provider, and rented GPUs are billed by the rental provider."
          },
          {
            "q": "Can I run it on a Mac or a Windows PC?",
            "a": "The README sends Apple silicon, Windows and CPU-only systems to llama.cpp through `openjet setup`; the custom speed engine is listed for Linux with an NVIDIA card. Neither path was tested here."
          },
          {
            "q": "Who makes OpenJet?",
            "a": "The repository is published under the GitHub account L-Forster; the site names no company, lists no contact address and links only Discord and GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenJet suits developers with a Linux machine and a 24 GB NVIDIA card who want a local AI coding model, an agent and a server for other coding tools in one package. Its headline speed is the maker's own single-GPU result, and elsewhere it falls back to llama.cpp, so check your hardware and treat the figures as unverified. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenJet website](https://www.openjet.dev/) — claims, hardware, benchmark footnotes and FAQ, read 25 December 2026.",
          "[OpenJet repository](https://github.com/L-Forster/open-jet) — README, license and install steps, read 25 December 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — install modes and approval, read 25 December 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 of 25 November 2026 and v0.5.5 notes, read 25 December 2026.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — version 0.5.6, Python 3.10 or newer, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode Review](/power-local-llm/opencode-review) — an MIT-licensed terminal coding agent.",
          "[Aider Review](/power-local-llm/aider-review) — a terminal pair programmer.",
          "[Crush Review](/power-local-llm/crush-review) — a terminal agent with a source-available license.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenJet Review: The 2× Speedup Needs a 24 GB NVIDIA GPU",
      "description": "OpenJet's 2x speedup over llama.cpp is the maker's own result on one RTX 3090 with a Linux engine. Hardware limits, cloud mode and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/openjet-review",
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
          "name": "OpenJet"
        },
        {
          "@type": "Thing",
          "name": "Local AI coding agents"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openjet-review"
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
          "name": "OpenJet Review",
          "item": "https://www.promptquorum.com/power-local-llm/openjet-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet im Check: Das 2×-Tempo braucht eine 24-GB-NVIDIA-Karte",
    "seoTitle": "OpenJet: Das 2×-Tempo nur mit 24-GB-NVIDIA-Karte?",
    "intro": "[OpenJet](https://www.openjet.dev/) ist ein Coding-Agent und lokaler Modellserver unter AGPL-3.0 für das Terminal und für Python-Projekte. Version 0.5.6 erschien am 25. November 2026. Diese Übersicht stützt sich auf die offizielle Website, das [Repository](https://github.com/L-Forster/open-jet), die Dokumentation und den PyPI-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat OpenJet weder installiert noch getestet.",
    "metaDescription": "Das 2×-Tempo von OpenJet gegenüber llama.cpp ist ein Eigenmesswert auf einer RTX 3090 mit Linux-Engine. Hardwaregrenzen, Cloud-Modus, Alternativen.",
    "twitterDescription": "OpenJet im Check: Das 2×-Tempo stammt vom Hersteller auf einer einzigen GPU; die eigene Engine braucht Linux und 24 GB NVIDIA-Speicher.",
    "audience": "Entwickler mit NVIDIA-Grafikkarte, die wissen wollen, was OpenJet braucht, was es kostet, wie es sich installiert und welche Tempoangaben die Quellen offenlassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet erfahrungen",
    "targetKeywords": [
      "openjet test",
      "open-jet",
      "openjet llama.cpp geschwindigkeit",
      "openjet claude code lokal",
      "lokaler coding agent rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet ist ein kostenloser lokaler KI-Coding-Agent für das Terminal unter AGPL-3.0, der lokale Modelle auch für Werkzeuge wie Claude Code und Codex bereitstellt.** **Die Schlagzeile „2× schneller als llama.cpp“ ist eine Eigenmessung des Herstellers auf einer RTX 3090; die eigene Engine braucht Linux und eine NVIDIA-Karte mit 24 GB, andere Hardware läuft über llama.cpp.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft OpenJet auf meinem Rechner schnell?",
        "answer": "Nur auf bestimmter Hardware. Laut [offizieller Website](https://www.openjet.dev/) braucht die eigene Engine Linux, eine NVIDIA-Karte der RTX-Serien 30, 40 oder 50 mit mindestens 24 GB VRAM und einen CUDA-12.8-Treiber; andere Rechner erhalten das beste passende Modell über llama.cpp.",
        "bullets": [
          "Installation per pipx; openjet setup wählt danach ein Modell für Ihre Hardware.",
          "Lokale Inferenz und der Terminal-Agent laufen nach dem Setup laut Hersteller offline.",
          "Open Source unter AGPL-3.0; für lokale Modelle ist kein API-Abo nötig."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenJet?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Funktionen laut Projektdokumentation",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Cloud-Modus",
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
            "text": "OpenJet ist ein kostenloser Coding-Agent im Terminal, der ein lokales Modell einrichtet und es auch an Claude Code, Codex, OpenCode und OpenClaw ausliefern kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es per pipx, lassen openjet setup ein Modell für Ihre Hardware wählen und programmieren dann mit dem eigenen Agenten oder richten ein anderes Werkzeug auf den lokalen Server."
          }
        ],
        "items": [
          "Pflege: Version 0.5.6 erschien am 25. November 2026 auf GitHub und PyPI; ein Veraltet-Hinweis entfällt.",
          "Lizenz: Open Source unter AGPL-3.0; für lokale Modelle ist laut Website kein API-Abo nötig.",
          "Engine: eine eigene CUDA-Engine für ein Modell auf NVIDIA-Karten mit 24 GB unter Linux; alles andere läuft über llama.cpp.",
          "Cloud-Option: Der Slipstream-Modus schickt Inhalte an ein Cloud-Modell und braucht eine Verbindung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur auf Projektquellen gestützt. PromptQuorum hat OpenJet weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OpenJet",
        "content": "**Die 2×-Schlagzeile gilt für ein Modell auf einer bestimmten Art Rechner; prüfen Sie daher zuerst Ihre Hardware.**",
        "items": [
          "Was die Schlagzeile weglässt: Laut [offizieller Website](https://www.openjet.dev/) ist das Ergebnis 121,2 gegenüber 60,7 Token pro Sekunde eine einzelne Unterhaltung auf einer RTX 3090 mit 106K-Token-Kontext. OpenJet wurde am 17. November gemessen, llama.cpp am 29. Oktober, und der Prompt zur Dateiprüfung unterscheidet sich zwischen den Läufen leicht.",
          "Hardwaregrenze: Die eigene Engine braucht Linux, eine NVIDIA-Karte der RTX-Serien 30, 40 oder 50 mit 24 GB oder mehr und einen CUDA-12.8-Treiber; die [README](https://github.com/L-Forster/open-jet) leitet Apple Silicon, Windows und reine CPU-Systeme auf llama.cpp um.",
          "Vorsicht: Laut README wurden die Ergebnisse für kleinere Karten simuliert, indem der Speicher der Engine begrenzt wurde; die Tabelle mit Community-Benchmarks ist leer. Der Slipstream-Modus sendet Inhalte an ein Cloud-Modell, und die Deploy-Links der Website für gemietete GPUs enthalten Empfehlungsparameter.",
          "Bekanntes Problem: Eines der zwei offenen [Issues](https://github.com/L-Forster/open-jet/issues) meldet einen Fehler beim Werkzeugaufruf mit der Q5_K_M-Variante der Qwen3.8-27B-Engine (Nutzerbericht, eröffnet am 9. November 2026).",
          "Alternativen: [OpenCode](/de/power-local-llm/opencode-review), [Aider](/de/power-local-llm/aider-review) oder [Crush](/de/power-local-llm/crush-review), wenn Sie einen Coding-Agenten ohne eigene Engine wollen.",
          "Was diese Seite ergänzt: Messbedingungen, Hardwaregrenzen und Fakten zum Cloud-Modus an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat OpenJet weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "Was ist OpenJet?",
        "content": [
          "**OpenJet ist ein Python-Paket und Kommandozeilenwerkzeug, das ein lokales Coding-Modell einrichtet, einen eigenen Terminal-Coding-Agenten ausführt und das Modell anderen Coding-Werkzeugen bereitstellen kann.** Die GitHub-Beschreibung nennt es „An offline coding agent for local models“; der Code liegt unter [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Laut Website erkennt `openjet setup` Ihre GPU und lädt ein Modell sowie die vorgebaute Engine von OpenJet herunter. `openjet serve` stellt das Modell dann über die Anthropic Messages API für Claude Code, die OpenAI Responses API für Codex und Chat Completions für OpenCode und OpenClaw bereit; `openjet connect` zeigt die jeweiligen Einstellungen an. `openjet project` bindet ein Modell beim Build in Ihre eigene App ein und spricht es über ein Python-SDK an."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**OpenJet wird mit einem Befehl von PyPI installiert; die Website nennt keinen Desktop-Installer.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Terminal-Agent",
            "Bezug": "`pipx install open-jet`, danach `openjet setup` und `openjet`"
          },
          {
            "Option": "In einer App",
            "Bezug": "`pip install open-jet`, danach `openjet project` im Projektordner"
          },
          {
            "Option": "Website",
            "Bezug": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "Option": "Dokumentation",
            "Bezug": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Auf der Website keine Datenschutzerklärung gefunden"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        "note": "Version 0.5.6 erschien am 25. November 2026 (PyPI und GitHub Releases). Die README zeigt `pip install open-jet`, die Website `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Die schnelle eigene Engine braucht Linux und eine große NVIDIA-Karte; alles andere nutzt llama.cpp.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Eigene Engine",
            "Angaben der Quellen": "Linux, NVIDIA RTX 30/40/50, 24 GB VRAM oder mehr, CUDA-12.8-Treiber"
          },
          {
            "Punkt": "Andere Hardware",
            "Angaben der Quellen": "Bestes passendes Modell über llama.cpp"
          },
          {
            "Punkt": "Kleinere Karten",
            "Angaben der Quellen": "Laut README eine eigene Engine für Karten mit 6 bis 12 GB unter Linux mit mindestens 16 GB RAM"
          },
          {
            "Punkt": "Python",
            "Angaben der Quellen": "3.10 oder neuer (PyPI)"
          },
          {
            "Punkt": "Internet",
            "Angaben der Quellen": "Für Downloads beim Setup nötig; danach offline, laut Website"
          },
          {
            "Punkt": "Kontext im Benchmark",
            "Angaben der Quellen": "98K und 106K Token"
          }
        ],
        "note": "Die Release-Notizen zu v0.5.5 erwähnen auch Engine-Pakete für Linux und Windows; Website und README führen die 24-GB-Engine nur für Linux, die Windows-Unterstützung ist daher nicht bestätigt."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projektdokumentation",
        "content": [
          "**Jeder Punkt stammt von der Website oder aus der Dokumentation; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Eigener Coding-Agent.** Ein Terminal-Agent, der Shell-Befehle laut Einstiegsanleitung nur mit Freigabe ausführt; wie die Freigabe funktioniert, steht dort nicht.",
          "**Lokaler Server.** `openjet serve` stellt das Modell für Claude Code, Codex, OpenCode und OpenClaw bereit.",
          "**Andere Modelle.** Führt weitere GGUF-Modelle über llama.cpp aus oder verbindet sich mit OpenAI-kompatiblen Servern wie Ollama und LM Studio; die Tempoergebnisse der Engine gelten nur für das unterstützte Qwen3.8-27B-Setup.",
          "**Slipstream.** Ein Cloud-Modell (laut Website Codex oder OpenRouter) plant und prüft, während das lokale Modell bearbeitet und testet; über die Cloud geleitete Inhalte verlassen Ihren Rechner.",
          "**Python-SDK.** `openjet project` wählt beim Build ein Modell und bündelt es; das SDK lädt zur Laufzeit nie ein Modell herunter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Cloud-Modus",
        "content": [
          "**Lokale Inferenz und der Terminal-Agent laufen laut Website offline, sobald Modell und Laufzeit installiert sind; das Setup selbst lädt Engine und Modell herunter.** Slipstream oder ein anderes Cloud-Modell sendet Inhalte an den von Ihnen gewählten Anbieter, und laut Website verlassen über die Cloud geleitete Inhalte Ihren Rechner.",
          "Weder README noch Einstiegsanleitung beschreiben Telemetrie oder nennen die Quelle der Downloads von `openjet setup`; eine Datenschutzseite wurde nicht gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers. PromptQuorum hat weder den Netzwerkverkehr von OpenJet noch die Freigabe von Shell-Befehlen geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo.** Die Werte 121,2 und 60,7 Token pro Sekunde stammen vom Hersteller; keiner wurde nachgemessen.",
          "**Codequalität.** Sie hängt vom Modell ab; es wurden keine Aufgaben ausgeführt, und der Reiter zur Ausgabetreue auf der Website zeigte keine Zahlen.",
          "**Windows-Engine.** Die Release-Notizen erwähnen ein Windows-Paket; die 24-GB-Engine wird andernorts nur für Linux geführt.",
          "**Telemetrie und Download-Quelle.** In den gelesenen Seiten nicht dokumentiert.",
          "**Befehlsfreigabe.** Die Dokumentation sagt, Shell-Befehle laufen mit Freigabe, nennt aber keine Details.",
          "**Firmensitz.** Weder Datenschutzerklärung noch Impressum gefunden, daher wird kein Land genannt."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Terminal- und Desktop-Coding-Agent unter MIT-Lizenz"
          },
          {
            "App": "[Aider](/de/power-local-llm/aider-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Pair-Programmer im Terminal mit git-nativen Diffs über mehrere Dateien"
          },
          {
            "App": "[Crush](/de/power-local-llm/crush-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / FSL-1.1-MIT",
            "Wichtigster Unterschied": "Terminal-Coding-Agent für lokale oder Cloud-Modelle, quelloffen einsehbar"
          }
        ],
        "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines wurde im Vergleich mit OpenJet getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert OpenJet mit Claude Code?",
            "a": "Laut Website ja: `openjet serve` stellt die Anthropic Messages API bereit, und `openjet connect` zeigt die Einstellungen für Claude Code an. PromptQuorum hat es nicht getestet."
          },
          {
            "q": "Ist OpenJet kostenlos?",
            "a": "Die Software ist Open Source unter AGPL-3.0, und lokale Modelle brauchen laut Website kein API-Abo; die Hardware stellen Sie. Cloud-Modelle über Slipstream können ein Abo oder Guthaben beim Anbieter erfordern, gemietete GPUs rechnet der Vermieter ab."
          },
          {
            "q": "Läuft es auf einem Mac oder Windows-PC?",
            "a": "Die README leitet Apple Silicon, Windows und reine CPU-Systeme über `openjet setup` auf llama.cpp um; die eigene Tempo-Engine wird für Linux mit NVIDIA-Karte geführt. Beides wurde hier nicht getestet."
          },
          {
            "q": "Wer steckt hinter OpenJet?",
            "a": "Das Repository liegt unter dem GitHub-Konto L-Forster; die Website nennt keine Firma, keine Kontaktadresse und verlinkt nur Discord und GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenJet passt zu Entwicklern mit Linux-Rechner und 24-GB-NVIDIA-Karte, die ein lokales KI-Coding-Modell, einen Agenten und einen Server für andere Coding-Werkzeuge in einem Paket wollen. Das Spitzentempo ist ein Eigenmesswert des Herstellers auf einer GPU, anderswo greift llama.cpp; prüfen Sie daher Ihre Hardware und behandeln Sie die Zahlen als unbestätigt. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenJet-Website](https://www.openjet.dev/) — Aussagen, Hardware, Benchmark-Fußnoten und FAQ, gelesen am 25. Dezember 2026.",
          "[OpenJet-Repository](https://github.com/L-Forster/open-jet) — README, Lizenz und Installation, gelesen am 25. Dezember 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — Installationsarten und Freigabe, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 vom 25. November 2026 und Notizen zu v0.5.5, gelesen am 25. Dezember 2026.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — Version 0.5.6, Python 3.10 oder neuer, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[OpenCode Review](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent unter MIT-Lizenz.",
          "[Aider Review](/de/power-local-llm/aider-review) — ein Pair-Programmer im Terminal.",
          "[Crush Review](/de/power-local-llm/crush-review) — ein Terminal-Agent mit quelloffen einsehbarer Lizenz.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet : le gain ×2 exige une carte NVIDIA de 24 Go",
    "seoTitle": "OpenJet : le gain ×2 exige une NVIDIA de 24 Go ?",
    "intro": "[OpenJet](https://www.openjet.dev/) est un agent de code et un serveur de modèles locaux sous AGPL-3.0, pour le terminal et les projets Python. La version 0.5.6 a été publiée le 25 novembre 2026. Cet avis s'appuie sur le site officiel, le [dépôt](https://github.com/L-Forster/open-jet), sa documentation et la fiche PyPI, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé OpenJet.",
    "metaDescription": "Le gain ×2 d'OpenJet face à llama.cpp est une mesure du créateur sur une RTX 3090 avec un moteur Linux. Limites matérielles, mode cloud, alternatives.",
    "twitterDescription": "Avis OpenJet : le gain ×2 vient d'une seule carte, mesuré par le créateur ; son moteur exige Linux et 24 Go de mémoire NVIDIA.",
    "audience": "Développeurs avec une carte NVIDIA qui veulent savoir ce qu'exige OpenJet, son prix, son installation et les vitesses que les sources ne confirment pas.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet avis",
    "targetKeywords": [
      "openjet avis",
      "open-jet",
      "openjet llama.cpp vitesse",
      "openjet claude code local",
      "agent de code local rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet est un agent de code IA local, gratuit et sous AGPL-3.0, pour le terminal, qui sert aussi des modèles locaux à des outils comme Claude Code et Codex.** **Son titre « 2× plus rapide que llama.cpp » est une mesure du créateur sur une RTX 3090 ; le moteur maison exige Linux et une carte NVIDIA de 24 Go, le reste passe par llama.cpp.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenJet sera-t-il rapide sur mon ordinateur ?",
        "answer": "Seulement sur certains matériels. Selon le [site officiel](https://www.openjet.dev/), le moteur maison exige Linux, une carte NVIDIA RTX série 30, 40 ou 50 avec au moins 24 Go de VRAM et un pilote CUDA 12.8 ; les autres machines reçoivent le meilleur modèle possible via llama.cpp.",
        "bullets": [
          "Installation avec pipx, puis openjet setup choisit un modèle adapté à votre matériel.",
          "Inférence locale et agent de terminal fonctionnent hors ligne après l'installation, selon le créateur.",
          "Open source sous AGPL-3.0 ; aucun abonnement API n'est requis pour les modèles locaux."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’OpenJet ?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions décrites dans la documentation",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et mode cloud",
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
            "text": "OpenJet est un agent de code gratuit pour le terminal qui installe un modèle local et peut aussi le servir à Claude Code, Codex, OpenCode et OpenClaw."
          },
          {
            "type": "plain-terms",
            "text": "Vous l'installez avec pipx, openjet setup choisit un modèle pour votre matériel, puis vous codez avec son agent ou vous pointez un autre outil vers son serveur local."
          }
        ],
        "items": [
          "Maintenance : la version 0.5.6 a été publiée le 25 novembre 2026 sur GitHub et PyPI ; aucun avertissement de projet abandonné ne s'applique.",
          "Licence : open source AGPL-3.0 ; les modèles locaux n'exigent aucun abonnement API, selon le site.",
          "Moteur : un moteur CUDA maison pour un modèle sur cartes NVIDIA de 24 Go sous Linux ; tout le reste passe par llama.cpp.",
          "Option cloud : le mode Slipstream envoie du contenu à un modèle cloud et exige une connexion."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur les sources du projet. PromptQuorum n'a ni installé, ni exécuté, ni mesuré OpenJet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenJet",
        "content": "**Le titre « 2× » vaut pour un modèle sur un type de machine précis : vérifiez d'abord votre matériel.**",
        "items": [
          "Ce que le titre omet : selon le [site officiel](https://www.openjet.dev/), le résultat de 121,2 contre 60,7 jetons par seconde vient d'une seule conversation sur une RTX 3090 avec 106K jetons de contexte. OpenJet a été mesuré le 17 novembre, llama.cpp le 29 octobre, et le prompt de revue de fichier diffère légèrement entre les deux essais.",
          "Limite matérielle : le moteur maison exige Linux, une carte NVIDIA RTX série 30, 40 ou 50 avec 24 Go ou plus et un pilote CUDA 12.8 ; le [README](https://github.com/L-Forster/open-jet) oriente Apple silicon, Windows et les systèmes sans GPU vers llama.cpp.",
          "Prudence : selon le README, les résultats pour les petites cartes ont été simulés en plafonnant la mémoire du moteur, et son tableau de benchmarks communautaires est vide. Le mode Slipstream envoie du contenu à un modèle cloud, et les liens de déploiement du site pour GPU loués portent des paramètres de parrainage.",
          "Problème connu : l'une des deux [issues](https://github.com/L-Forster/open-jet/issues) ouvertes signale un échec d'appel d'outil avec la variante Q5_K_M du moteur Qwen3.8-27B (rapport d'utilisateur, ouvert le 9 novembre 2026).",
          "Alternatives : [OpenCode](/fr/power-local-llm/opencode-review), [Aider](/fr/power-local-llm/aider-review) ou [Crush](/fr/power-local-llm/crush-review) si vous voulez un agent de code sans moteur maison.",
          "Ce que cette page apporte : les conditions de mesure, les limites matérielles et les faits sur le mode cloud au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé OpenJet."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "Qu’est-ce qu’OpenJet ?",
        "content": [
          "**OpenJet est un paquet Python et un outil en ligne de commande qui installe un modèle de code local, exécute son propre agent de code en terminal et peut servir le modèle à d'autres outils de code.** La description GitHub parle d'« An offline coding agent for local models » ; le code est publié sous [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Selon le site, `openjet setup` détecte votre GPU puis télécharge un modèle et le moteur précompilé d'OpenJet. `openjet serve` expose ensuite le modèle via l'API Anthropic Messages pour Claude Code, l'API OpenAI Responses pour Codex et Chat Completions pour OpenCode et OpenClaw ; `openjet connect` affiche les réglages de chacun. `openjet project` intègre un modèle à votre application lors du build et l'appelle via un SDK Python."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**OpenJet s'installe avec une commande depuis PyPI ; le site ne propose pas d'installateur de bureau.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Agent de terminal",
            "Accès": "`pipx install open-jet`, puis `openjet setup` et `openjet`"
          },
          {
            "Option": "Dans une application",
            "Accès": "`pip install open-jet`, puis `openjet project` dans le dossier du projet"
          },
          {
            "Option": "Site web",
            "Accès": "[openjet.dev](https://www.openjet.dev/)"
          },
          {
            "Option": "Documentation",
            "Accès": "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md)"
          },
          {
            "Option": "Politique de confidentialité",
            "Accès": "Aucune politique de confidentialité trouvée sur le site"
          },
          {
            "Option": "Code source",
            "Accès": "[L-Forster/open-jet](https://github.com/L-Forster/open-jet), AGPL-3.0"
          }
        ],
        "note": "La version 0.5.6 a été publiée le 25 novembre 2026 (PyPI et GitHub Releases). Le README indique `pip install open-jet`, le site `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Le moteur maison rapide exige Linux et une grosse carte NVIDIA ; tout le reste utilise llama.cpp.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Moteur maison",
            "Ce que disent les sources": "Linux, NVIDIA RTX 30/40/50, 24 Go de VRAM ou plus, pilote CUDA 12.8"
          },
          {
            "Élément": "Autre matériel",
            "Ce que disent les sources": "Meilleur modèle possible via llama.cpp"
          },
          {
            "Élément": "Cartes plus petites",
            "Ce que disent les sources": "Le README cite un moteur distinct pour cartes de 6 à 12 Go sous Linux avec 16 Go de RAM ou plus"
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
        "note": "Les notes de la v0.5.5 mentionnent aussi des paquets de moteur pour Linux et Windows ; le site et le README ne citent le moteur 24 Go que pour Linux, la prise en charge de Windows n'est donc pas confirmée."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites dans la documentation",
        "content": [
          "**Chaque point vient du site ou de la documentation ; rien n'a été testé.**"
        ],
        "items": [
          "**Agent de code intégré.** Un agent de terminal qui exécute des commandes shell avec approbation, selon le guide de démarrage ; le fonctionnement de l'approbation n'y est pas détaillé.",
          "**Serveur local.** `openjet serve` sert le modèle à Claude Code, Codex, OpenCode et OpenClaw.",
          "**Autres modèles.** Exécute d'autres modèles GGUF via llama.cpp ou se connecte à des serveurs compatibles OpenAI comme Ollama et LM Studio ; les résultats de vitesse du moteur ne valent que pour sa configuration Qwen3.8-27B.",
          "**Slipstream.** Un modèle cloud (Codex ou OpenRouter, selon le site) planifie et relit pendant que le modèle local édite et teste ; le contenu routé vers le cloud quitte votre machine.",
          "**SDK Python.** `openjet project` choisit et intègre un modèle au build ; le SDK ne télécharge jamais de modèle à l'exécution."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et mode cloud",
        "content": [
          "**L'inférence locale et l'agent de terminal fonctionnent hors ligne une fois le modèle et l'environnement installés, selon le site ; l'installation elle-même télécharge le moteur et le modèle.** Slipstream ou tout autre modèle cloud envoie du contenu au fournisseur que vous choisissez, et le site indique que le contenu routé vers le cloud quitte votre machine.",
          "Ni le README ni le guide de démarrage ne décrivent de télémétrie ni la source des téléchargements de `openjet setup` ; aucune page de confidentialité n'a été trouvée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du créateur. PromptQuorum n'a inspecté ni le trafic réseau d'OpenJet ni l'approbation des commandes shell."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse.** Les valeurs 121,2 et 60,7 jetons par seconde sont celles du créateur ; aucune n'a été reproduite.",
          "**Qualité du code.** Elle dépend du modèle ; aucune tâche n'a été exécutée, et l'onglet de fidélité de sortie du site n'affichait aucun chiffre.",
          "**Moteur Windows.** Les notes de version citent un paquet Windows ; le moteur 24 Go est ailleurs indiqué pour Linux.",
          "**Télémétrie et source des téléchargements.** Non documentées dans les pages lues.",
          "**Approbation des commandes.** La documentation dit que les commandes shell s'exécutent avec approbation sans donner de détails.",
          "**Siège social.** Ni politique de confidentialité ni mentions légales trouvées : aucun pays n'est indiqué."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Agent de code en terminal et sur bureau sous licence MIT"
          },
          {
            "Application": "[Aider](/fr/power-local-llm/aider-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Binôme de programmation en terminal avec diffs git sur plusieurs fichiers"
          },
          {
            "Application": "[Crush](/fr/power-local-llm/crush-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / FSL-1.1-MIT",
            "Différence principale": "Agent de code en terminal pour modèles locaux ou cloud, code source consultable"
          }
        ],
        "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n'a été testé face à OpenJet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenJet fonctionne-t-il avec Claude Code ?",
            "a": "Selon le site, oui : `openjet serve` expose l'API Anthropic Messages et `openjet connect` affiche les réglages à saisir dans Claude Code. PromptQuorum ne l'a pas testé."
          },
          {
            "q": "OpenJet est-il gratuit ?",
            "a": "Le logiciel est open source sous AGPL-3.0 et les modèles locaux n'exigent aucun abonnement API, selon le site ; le matériel est à votre charge. Les modèles cloud utilisés via Slipstream peuvent exiger un abonnement ou des crédits chez votre fournisseur, et les GPU loués sont facturés par le loueur."
          },
          {
            "q": "Fonctionne-t-il sur Mac ou sous Windows ?",
            "a": "Le README oriente Apple silicon, Windows et les systèmes sans GPU vers llama.cpp via `openjet setup` ; le moteur rapide est indiqué pour Linux avec une carte NVIDIA. Aucun des deux chemins n'a été testé ici."
          },
          {
            "q": "Qui édite OpenJet ?",
            "a": "Le dépôt est publié sous le compte GitHub L-Forster ; le site ne nomme aucune société, n'indique aucune adresse de contact et ne renvoie que vers Discord et GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenJet convient aux développeurs disposant d'une machine Linux et d'une carte NVIDIA de 24 Go qui veulent un modèle de code IA local, un agent et un serveur pour d'autres outils de code dans un seul paquet. Sa vitesse annoncée est une mesure du créateur sur un seul GPU et, ailleurs, il se rabat sur llama.cpp : vérifiez votre matériel et considérez les chiffres comme non confirmés. PromptQuorum ne l'a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site OpenJet](https://www.openjet.dev/) — affirmations, matériel, notes de benchmark et FAQ, consultés le 25 décembre 2026.",
          "[Dépôt OpenJet](https://github.com/L-Forster/open-jet) — README, licence et installation, consultés le 25 décembre 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modes d'installation et approbation, consultés le 25 décembre 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 du 25 novembre 2026 et notes de la v0.5.5, consultées le 25 décembre 2026.",
          "[PyPI : open-jet](https://pypi.org/project/open-jet/) — version 0.5.6, Python 3.10 ou plus, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenCode Review](/fr/power-local-llm/opencode-review) — un agent de code en terminal sous licence MIT.",
          "[Aider Review](/fr/power-local-llm/aider-review) — un binôme de programmation en terminal.",
          "[Crush Review](/fr/power-local-llm/crush-review) — un agent de terminal à code source consultable.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet: el doble de velocidad exige una NVIDIA de 24 GB",
    "seoTitle": "OpenJet: ¿el doble de velocidad exige NVIDIA de 24 GB?",
    "intro": "[OpenJet](https://www.openjet.dev/) es un agente de programación y servidor de modelos locales con licencia AGPL-3.0, para la terminal y para proyectos en Python. La versión 0.5.6 se publicó el 25 de noviembre de 2026. Esta reseña se basa en el sitio oficial, el [repositorio](https://github.com/L-Forster/open-jet), su documentación y la ficha de PyPI, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenJet.",
    "metaDescription": "El doble de velocidad de OpenJet frente a llama.cpp es una medición del autor en una RTX 3090 con motor para Linux. Límites, modo nube y alternativas.",
    "twitterDescription": "Reseña de OpenJet: el doble de velocidad es un resultado del autor en una sola GPU; su motor exige Linux y 24 GB de memoria NVIDIA.",
    "audience": "Desarrolladores con una GPU NVIDIA que quieren saber qué necesita OpenJet, cuánto cuesta, cómo se instala y qué cifras de velocidad las fuentes no confirman.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet reseña",
    "targetKeywords": [
      "openjet reseña",
      "open-jet",
      "openjet llama.cpp velocidad",
      "openjet claude code local",
      "agente de programación local rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet es un agente de programación con IA local, gratuito y con licencia AGPL-3.0, para la terminal, que además sirve modelos locales a herramientas como Claude Code y Codex.** **Su titular «2× más rápido que llama.cpp» es una medición del autor en una RTX 3090; el motor propio exige Linux y una tarjeta NVIDIA de 24 GB, y el resto del hardware usa llama.cpp.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Irá rápido OpenJet en mi equipo?",
        "answer": "Solo con cierto hardware. Según el [sitio oficial](https://www.openjet.dev/), el motor propio exige Linux, una NVIDIA RTX serie 30, 40 o 50 con al menos 24 GB de VRAM y un controlador CUDA 12.8; los demás equipos reciben el mejor modelo que quepa, ejecutado con llama.cpp.",
        "bullets": [
          "Se instala con pipx y luego openjet setup elige un modelo para tu hardware.",
          "La inferencia local y el agente de terminal funcionan sin conexión tras la configuración, según el autor.",
          "Código abierto con AGPL-3.0; los modelos locales no requieren suscripción a una API."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenJet?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones según la documentación",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y modo nube",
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
            "text": "OpenJet es un agente de programación gratuito para la terminal que configura un modelo local y también puede servirlo a Claude Code, Codex, OpenCode y OpenClaw."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas con pipx, dejas que openjet setup elija un modelo para tu hardware y luego programas con su agente o apuntas otra herramienta a su servidor local."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.5.6 se publicó el 25 de noviembre de 2026 en GitHub y PyPI, así que no se aplica aviso de proyecto abandonado.",
          "Licencia: código abierto AGPL-3.0; los modelos locales no requieren suscripción a una API, según el sitio.",
          "Motor: un motor CUDA propio para un modelo en tarjetas NVIDIA de 24 GB bajo Linux; todo lo demás usa llama.cpp.",
          "Opción en la nube: el modo Slipstream envía contenido a un modelo en la nube y necesita conexión."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en fuentes del proyecto. PromptQuorum no ha instalado, ejecutado ni medido OpenJet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenJet",
        "content": "**El titular del 2× vale para un modelo en un tipo concreto de equipo, así que revisa primero tu hardware.**",
        "items": [
          "Lo que omite el titular: según el [sitio oficial](https://www.openjet.dev/), el resultado de 121,2 frente a 60,7 tokens por segundo es una sola conversación en una RTX 3090 con 106K tokens de contexto. OpenJet se midió el 17 de noviembre y llama.cpp el 29 de octubre, y el prompt de revisión de archivos difiere un poco entre ambas pruebas.",
          "Límite de hardware: el motor propio exige Linux, una NVIDIA RTX serie 30, 40 o 50 con 24 GB o más y un controlador CUDA 12.8; el [README](https://github.com/L-Forster/open-jet) envía Apple silicon, Windows y los equipos solo con CPU a llama.cpp.",
          "Cuidado: según el README, los resultados de tarjetas más pequeñas se simularon limitando la memoria del motor, y su tabla de benchmarks de la comunidad está vacía. El modo Slipstream envía contenido a un modelo en la nube, y los enlaces de despliegue del sitio para GPU alquiladas llevan parámetros de referido.",
          "Problema conocido: una de las dos [incidencias](https://github.com/L-Forster/open-jet/issues) abiertas informa de un fallo al llamar herramientas con la variante Q5_K_M del motor Qwen3.8-27B (informe de un usuario, abierto el 9 de noviembre de 2026).",
          "Alternativas: [OpenCode](/es/power-local-llm/opencode-review), [Aider](/es/power-local-llm/aider-review) o [Crush](/es/power-local-llm/crush-review) si quieres un agente de programación sin motor propio.",
          "Lo que añade esta página: las condiciones de medición, los límites de hardware y los datos del modo nube en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenJet."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "¿Qué es OpenJet?",
        "content": [
          "**OpenJet es un paquete de Python y una herramienta de línea de comandos que configura un modelo local de programación, ejecuta su propio agente de terminal y puede servir el modelo a otras herramientas de programación.** La descripción de GitHub lo llama «An offline coding agent for local models»; el código está en [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Según el sitio, `openjet setup` detecta tu GPU y descarga un modelo y el motor precompilado de OpenJet. Después `openjet serve` expone el modelo mediante la API Anthropic Messages para Claude Code, la API OpenAI Responses para Codex y Chat Completions para OpenCode y OpenClaw, y `openjet connect` muestra los ajustes de cada uno. `openjet project` incluye un modelo en tu propia aplicación al compilar y lo usa mediante un SDK de Python."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**OpenJet se instala con un comando desde PyPI; el sitio no lista ningún instalador de escritorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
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
        "note": "La versión 0.5.6 se publicó el 25 de noviembre de 2026 (PyPI y GitHub Releases). El README muestra `pip install open-jet`; el sitio, `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El motor propio rápido exige Linux y una tarjeta NVIDIA grande; todo lo demás usa llama.cpp.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Motor propio",
            "Lo que dicen las fuentes": "Linux, NVIDIA RTX 30/40/50, 24 GB de VRAM o más, controlador CUDA 12.8"
          },
          {
            "Elemento": "Otro hardware",
            "Lo que dicen las fuentes": "El mejor modelo que quepa, ejecutado con llama.cpp"
          },
          {
            "Elemento": "Tarjetas más pequeñas",
            "Lo que dicen las fuentes": "El README cita un motor aparte para tarjetas de 6 a 12 GB en Linux con 16 GB de RAM o más"
          },
          {
            "Elemento": "Python",
            "Lo que dicen las fuentes": "3.10 o superior (PyPI)"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Necesario para las descargas de la configuración; después sin conexión, según el sitio"
          },
          {
            "Elemento": "Contexto en benchmarks",
            "Lo que dicen las fuentes": "98K y 106K tokens"
          }
        ],
        "note": "Las notas de la v0.5.5 también mencionan paquetes del motor para Linux y Windows; el sitio y el README citan el motor de 24 GB solo para Linux, por lo que el soporte en Windows no está confirmado."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según la documentación",
        "content": [
          "**Cada punto procede del sitio o de la documentación; nada se probó.**"
        ],
        "items": [
          "**Agente propio.** Un agente de terminal que ejecuta comandos de shell con aprobación, según la guía de inicio; allí no se detalla cómo funciona la aprobación.",
          "**Servidor local.** `openjet serve` sirve el modelo a Claude Code, Codex, OpenCode y OpenClaw.",
          "**Otros modelos.** Ejecuta otros modelos GGUF con llama.cpp o se conecta a servidores compatibles con OpenAI como Ollama y LM Studio; los resultados de velocidad del motor solo valen para su configuración Qwen3.8-27B.",
          "**Slipstream.** Un modelo en la nube (Codex u OpenRouter, según el sitio) planifica y revisa mientras el modelo local edita y prueba; el contenido enviado a la nube sale de tu equipo.",
          "**SDK de Python.** `openjet project` elige e incluye un modelo al compilar; el SDK nunca descarga un modelo en tiempo de ejecución."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y modo nube",
        "content": [
          "**La inferencia local y el agente de terminal funcionan sin conexión una vez instalados el modelo y el entorno, según el sitio; la propia configuración descarga el motor y el modelo.** Slipstream u otro modelo en la nube envía contenido al proveedor que elijas, y el sitio dice que el contenido enviado a la nube sale de tu equipo.",
          "Ni el README ni la guía de inicio describen telemetría ni indican de dónde descarga `openjet setup`, y no se encontró ninguna página de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor. PromptQuorum no inspeccionó el tráfico de red de OpenJet ni la aprobación de comandos de shell."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad.** Las cifras de 121,2 y 60,7 tokens por segundo son del autor; ninguna se reprodujo.",
          "**Calidad del código.** Depende del modelo; no se ejecutó ninguna tarea y la pestaña de fidelidad de salida del sitio no mostraba cifras.",
          "**Motor para Windows.** Las notas mencionan un paquete para Windows; en otros lugares el motor de 24 GB figura solo para Linux.",
          "**Telemetría y origen de las descargas.** No documentados en las páginas leídas.",
          "**Aprobación de comandos.** La documentación dice que los comandos de shell se ejecutan con aprobación, sin dar detalles.",
          "**Sede.** No se encontró política de privacidad ni aviso legal, así que no se indica país."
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
            "App": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Agente de código para terminal y escritorio con licencia MIT"
          },
          {
            "App": "[Aider](/es/power-local-llm/aider-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Programador en pareja en terminal con diffs de git en varios archivos"
          },
          {
            "App": "[Crush](/es/power-local-llm/crush-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / FSL-1.1-MIT",
            "Diferencia clave": "Agente de terminal para modelos locales o en la nube, con código visible"
          }
        ],
        "note": "Comprueba licencia y plataformas en la página de cada proyecto; ninguno se probó frente a OpenJet."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona OpenJet con Claude Code?",
            "a": "Según el sitio, sí: `openjet serve` expone la API Anthropic Messages y `openjet connect` muestra los ajustes para Claude Code. PromptQuorum no lo probó."
          },
          {
            "q": "¿OpenJet es gratis?",
            "a": "El software es de código abierto con AGPL-3.0 y los modelos locales no requieren suscripción a una API, según el sitio; el hardware lo pones tú. Los modelos en la nube usados con Slipstream pueden requerir suscripción o créditos de tu proveedor, y las GPU alquiladas las factura quien las alquila."
          },
          {
            "q": "¿Funciona en Mac o en un PC con Windows?",
            "a": "El README envía Apple silicon, Windows y los equipos solo con CPU a llama.cpp mediante `openjet setup`; el motor rápido figura para Linux con tarjeta NVIDIA. Ninguna de las dos vías se probó aquí."
          },
          {
            "q": "¿Quién está detrás de OpenJet?",
            "a": "El repositorio se publica con la cuenta de GitHub L-Forster; el sitio no nombra ninguna empresa, no da dirección de contacto y solo enlaza a Discord y GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenJet encaja con desarrolladores que tienen un equipo Linux y una tarjeta NVIDIA de 24 GB y quieren un modelo local de programación con IA, un agente y un servidor para otras herramientas en un solo paquete. Su velocidad destacada es una medición del autor en una sola GPU y, en otro hardware, recurre a llama.cpp; revisa tu hardware y trata las cifras como no confirmadas. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de OpenJet](https://www.openjet.dev/) — afirmaciones, hardware, notas de benchmark y FAQ, consultado el 25 de diciembre de 2026.",
          "[Repositorio de OpenJet](https://github.com/L-Forster/open-jet) — README, licencia e instalación, consultado el 25 de diciembre de 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modos de instalación y aprobación, consultado el 25 de diciembre de 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 del 25 de noviembre de 2026 y notas de la v0.5.5, consultadas el 25 de diciembre de 2026.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — versión 0.5.6, Python 3.10 o superior, consultado el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenCode Review](/es/power-local-llm/opencode-review) — un agente de terminal con licencia MIT.",
          "[Aider Review](/es/power-local-llm/aider-review) — un programador en pareja para la terminal.",
          "[Crush Review](/es/power-local-llm/crush-review) — un agente de terminal con código visible.",
          "[Directorio de software LLM local](/es/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet: o dobro de velocidade exige uma NVIDIA de 24 GB",
    "seoTitle": "OpenJet: o dobro de velocidade exige NVIDIA de 24 GB?",
    "intro": "O [OpenJet](https://www.openjet.dev/) é um agente de programação e servidor de modelos locais sob licença AGPL-3.0, para o terminal e para projetos em Python. A versão 0.5.6 foi publicada em 25 de novembro de 2026. Esta análise se baseia no site oficial, no [repositório](https://github.com/L-Forster/open-jet), na documentação e na página do PyPI, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o OpenJet.",
    "metaDescription": "O dobro de velocidade do OpenJet sobre o llama.cpp é medição do autor numa RTX 3090 com motor para Linux. Limites de hardware, nuvem e alternativas.",
    "twitterDescription": "Análise do OpenJet: o dobro de velocidade é resultado do autor numa só GPU; o motor próprio exige Linux e 24 GB de memória NVIDIA.",
    "audience": "Desenvolvedores com placa NVIDIA que querem saber o que o OpenJet exige, quanto custa, como se instala e quais números de velocidade as fontes deixam sem confirmação.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet análise",
    "targetKeywords": [
      "openjet análise",
      "open-jet",
      "openjet llama.cpp velocidade",
      "openjet claude code local",
      "agente de programação local rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**O OpenJet é um agente de programação com IA local, gratuito e sob AGPL-3.0, para o terminal, que também serve modelos locais a ferramentas como Claude Code e Codex.** **A manchete «2× mais rápido que o llama.cpp» é uma medição do próprio autor numa RTX 3090; o motor próprio exige Linux e uma placa NVIDIA de 24 GB, e o restante do hardware usa o llama.cpp.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenJet vai rodar rápido no meu computador?",
        "answer": "Só em hardware específico. Segundo o [site oficial](https://www.openjet.dev/), o motor próprio exige Linux, uma NVIDIA RTX série 30, 40 ou 50 com pelo menos 24 GB de VRAM e um driver CUDA 12.8; as demais máquinas recebem o melhor modelo que couber, executado pelo llama.cpp.",
        "bullets": [
          "Instala com pipx; depois o openjet setup escolhe um modelo para o seu hardware.",
          "A inferência local e o agente de terminal funcionam offline após a configuração, segundo o autor.",
          "Código aberto sob AGPL-3.0; modelos locais não exigem assinatura de API."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenJet?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos segundo a documentação",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e modo nuvem",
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
            "text": "O OpenJet é um agente de programação gratuito para o terminal que configura um modelo local e também pode servi-lo ao Claude Code, Codex, OpenCode e OpenClaw."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala com pipx, deixa o openjet setup escolher um modelo para o seu hardware e depois programa com o agente dele ou aponta outra ferramenta para o servidor local."
          }
        ],
        "items": [
          "Manutenção: a versão 0.5.6 foi publicada em 25 de novembro de 2026 no GitHub e no PyPI, então não há aviso de projeto abandonado.",
          "Licença: código aberto AGPL-3.0; modelos locais não exigem assinatura de API, segundo o site.",
          "Motor: um motor CUDA próprio para um modelo em placas NVIDIA de 24 GB no Linux; todo o resto roda pelo llama.cpp.",
          "Opção em nuvem: o modo Slipstream envia conteúdo a um modelo na nuvem e exige conexão."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em fontes do projeto. O PromptQuorum não instalou, executou nem mediu o OpenJet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenJet",
        "content": "**A manchete do 2× vale para um modelo em um tipo específico de máquina; confira primeiro o seu hardware.**",
        "items": [
          "O que a manchete omite: segundo o [site oficial](https://www.openjet.dev/), o resultado de 121,2 contra 60,7 tokens por segundo é uma única conversa numa RTX 3090 com 106K tokens de contexto. O OpenJet foi medido em 17 de novembro e o llama.cpp em 29 de outubro, e o prompt de revisão de arquivos difere um pouco entre as execuções.",
          "Limite de hardware: o motor próprio exige Linux, uma NVIDIA RTX série 30, 40 ou 50 com 24 GB ou mais e um driver CUDA 12.8; o [README](https://github.com/L-Forster/open-jet) encaminha Apple silicon, Windows e sistemas só com CPU ao llama.cpp.",
          "Cuidado: segundo o README, os resultados de placas menores foram simulados limitando a memória do motor, e a tabela de benchmarks da comunidade está vazia. O modo Slipstream envia conteúdo a um modelo na nuvem, e os links de implantação do site para GPUs alugadas trazem parâmetros de indicação.",
          "Problema conhecido: uma das duas [issues](https://github.com/L-Forster/open-jet/issues) abertas relata falha na chamada de ferramentas com a variante Q5_K_M do motor Qwen3.8-27B (relato de um usuário, aberto em 9 de novembro de 2026).",
          "Alternativas: [OpenCode](/pt/power-local-llm/opencode-review), [Aider](/pt/power-local-llm/aider-review) ou [Crush](/pt/power-local-llm/crush-review), se você quer um agente de programação sem motor próprio.",
          "O que esta página acrescenta: as condições de medição, os limites de hardware e os fatos do modo nuvem num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o OpenJet."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "O que é o OpenJet?",
        "content": [
          "**O OpenJet é um pacote Python e uma ferramenta de linha de comando que configura um modelo local de programação, executa seu próprio agente de terminal e pode servir o modelo a outras ferramentas de programação.** A descrição no GitHub o chama de «An offline coding agent for local models»; o código está em [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "Segundo o site, o `openjet setup` detecta sua GPU e baixa um modelo e o motor pré-compilado do OpenJet. Depois o `openjet serve` expõe o modelo pela API Anthropic Messages para o Claude Code, pela API OpenAI Responses para o Codex e por Chat Completions para o OpenCode e o OpenClaw; o `openjet connect` mostra as configurações de cada um. O `openjet project` embute um modelo no seu próprio app durante o build e o chama por um SDK Python."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O OpenJet se instala com um comando a partir do PyPI; o site não lista instalador para desktop.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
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
        "note": "A versão 0.5.6 foi publicada em 25 de novembro de 2026 (PyPI e GitHub Releases). O README mostra `pip install open-jet`; o site mostra `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O motor próprio rápido exige Linux e uma placa NVIDIA grande; todo o resto usa o llama.cpp.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Motor próprio",
            "O que dizem as fontes": "Linux, NVIDIA RTX 30/40/50, 24 GB de VRAM ou mais, driver CUDA 12.8"
          },
          {
            "Item": "Outro hardware",
            "O que dizem as fontes": "O melhor modelo que couber, executado pelo llama.cpp"
          },
          {
            "Item": "Placas menores",
            "O que dizem as fontes": "O README cita um motor separado para placas de 6 a 12 GB no Linux com 16 GB de RAM ou mais"
          },
          {
            "Item": "Python",
            "O que dizem as fontes": "3.10 ou superior (PyPI)"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Necessária para os downloads da configuração; depois offline, segundo o site"
          },
          {
            "Item": "Contexto nos benchmarks",
            "O que dizem as fontes": "98K e 106K tokens"
          }
        ],
        "note": "As notas da v0.5.5 também citam pacotes do motor para Linux e Windows; o site e o README listam o motor de 24 GB apenas para Linux, então o suporte no Windows não está confirmado."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo a documentação",
        "content": [
          "**Cada ponto vem do site ou da documentação; nada foi testado.**"
        ],
        "items": [
          "**Agente próprio.** Um agente de terminal que executa comandos de shell com aprovação, segundo o guia inicial; como a aprovação funciona não é detalhado ali.",
          "**Servidor local.** O `openjet serve` serve o modelo ao Claude Code, Codex, OpenCode e OpenClaw.",
          "**Outros modelos.** Executa outros modelos GGUF pelo llama.cpp ou se conecta a servidores compatíveis com OpenAI, como Ollama e LM Studio; os resultados de velocidade do motor valem só para a configuração Qwen3.8-27B.",
          "**Slipstream.** Um modelo na nuvem (Codex ou OpenRouter, segundo o site) planeja e revisa enquanto o modelo local edita e testa; o conteúdo enviado à nuvem sai da sua máquina.",
          "**SDK Python.** O `openjet project` escolhe e embute um modelo no build; o SDK nunca baixa um modelo em tempo de execução."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e modo nuvem",
        "content": [
          "**A inferência local e o agente de terminal funcionam offline depois que o modelo e o ambiente estão instalados, segundo o site; a própria configuração baixa o motor e o modelo.** O Slipstream ou outro modelo na nuvem envia conteúdo ao provedor que você escolher, e o site diz que o conteúdo enviado à nuvem sai da sua máquina.",
          "Nem o README nem o guia inicial descrevem telemetria ou dizem de onde o `openjet setup` baixa os arquivos, e nenhuma página de privacidade foi encontrada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor. O PromptQuorum não inspecionou o tráfego de rede do OpenJet nem a aprovação de comandos de shell."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade.** Os valores de 121,2 e 60,7 tokens por segundo são do autor; nenhum foi reproduzido.",
          "**Qualidade do código.** Depende do modelo; nenhuma tarefa foi executada e a aba de fidelidade de saída do site não mostrava números.",
          "**Motor para Windows.** As notas citam um pacote para Windows; em outros lugares o motor de 24 GB aparece só para Linux.",
          "**Telemetria e origem dos downloads.** Não documentadas nas páginas lidas.",
          "**Aprovação de comandos.** A documentação diz que comandos de shell rodam com aprovação, sem detalhes.",
          "**Sede.** Nenhuma política de privacidade ou aviso legal foi encontrada, então nenhum país é indicado."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Agente de código para terminal e desktop sob licença MIT"
          },
          {
            "App": "[Aider](/pt/power-local-llm/aider-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Programador em dupla no terminal com diffs do git em vários arquivos"
          },
          {
            "App": "[Crush](/pt/power-local-llm/crush-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / FSL-1.1-MIT",
            "Principal diferença": "Agente de terminal para modelos locais ou na nuvem, com código visível"
          }
        ],
        "note": "Confira licença e plataformas na página de cada projeto; nenhum foi testado em comparação com o OpenJet."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenJet funciona com o Claude Code?",
            "a": "Segundo o site, sim: o `openjet serve` expõe a API Anthropic Messages e o `openjet connect` mostra as configurações para o Claude Code. O PromptQuorum não testou."
          },
          {
            "q": "O OpenJet é gratuito?",
            "a": "O software é de código aberto sob AGPL-3.0 e modelos locais não exigem assinatura de API, segundo o site; o hardware é por sua conta. Modelos na nuvem usados pelo Slipstream podem exigir assinatura ou créditos do seu provedor, e GPUs alugadas são cobradas por quem aluga."
          },
          {
            "q": "Roda em Mac ou em PC com Windows?",
            "a": "O README encaminha Apple silicon, Windows e sistemas só com CPU ao llama.cpp pelo `openjet setup`; o motor rápido é listado para Linux com placa NVIDIA. Nenhum dos caminhos foi testado aqui."
          },
          {
            "q": "Quem faz o OpenJet?",
            "a": "O repositório é publicado na conta do GitHub L-Forster; o site não cita empresa, não informa endereço de contato e só leva ao Discord e ao GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenJet serve a desenvolvedores com uma máquina Linux e uma placa NVIDIA de 24 GB que querem um modelo local de programação com IA, um agente e um servidor para outras ferramentas num só pacote. A velocidade de destaque é medição do autor numa única GPU e, em outro hardware, ele recorre ao llama.cpp; confira seu hardware e trate os números como não confirmados. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OpenJet](https://www.openjet.dev/) — afirmações, hardware, notas de benchmark e FAQ, lido em 25 de dezembro de 2026.",
          "[Repositório do OpenJet](https://github.com/L-Forster/open-jet) — README, licença e instalação, lido em 25 de dezembro de 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — modos de instalação e aprovação, lido em 25 de dezembro de 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — v0.5.6 de 25 de novembro de 2026 e notas da v0.5.5, lidas em 25 de dezembro de 2026.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — versão 0.5.6, Python 3.10 ou superior, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[OpenCode Review](/pt/power-local-llm/opencode-review) — um agente de terminal sob licença MIT.",
          "[Aider Review](/pt/power-local-llm/aider-review) — um programador em dupla para o terminal.",
          "[Crush Review](/pt/power-local-llm/crush-review) — um agente de terminal com código visível.",
          "[Diretório de software LLM local](/pt/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJetレビュー:2倍の速度は24GBのNVIDIA GPUが前提",
    "seoTitle": "OpenJet:2倍速はNVIDIA 24GB限定?導入前の確認点",
    "intro": "[OpenJet](https://www.openjet.dev/)は、ターミナルとPythonプロジェクト向けのAGPL-3.0のコーディングエージェント兼ローカルモデルサーバーです。バージョン0.5.6は2026年11月25日に公開されました。このレビューは公式サイト、[リポジトリ](https://github.com/L-Forster/open-jet)、ドキュメント、PyPIの掲載情報を2026年12月25日に確認した内容に基づいており、PromptQuorumはOpenJetをインストールもテストもしていません。",
    "metaDescription": "OpenJetの「llama.cppの2倍」は、作者がRTX 3090 1枚とLinux専用エンジンで測った値です。ハードウェア条件、クラウドモード、代替候補を整理。",
    "twitterDescription": "OpenJetレビュー:2倍速は作者によるGPU1枚の結果で、専用エンジンはLinuxと24GBのNVIDIAメモリが必要です。",
    "audience": "NVIDIA GPUを持つ開発者で、OpenJetに必要な環境、費用、導入方法、そして出典で確認できない速度の主張を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet レビュー",
    "targetKeywords": [
      "openjet レビュー",
      "open-jet",
      "openjet llama.cpp 速度",
      "openjet claude code ローカル",
      "ローカル コーディングエージェント rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJetは、ターミナル向けの無料のローカルAIコーディングエージェント(AGPL-3.0)で、Claude CodeやCodexなどのツールにもローカルモデルを提供します。** **見出しの「llama.cppの2倍高速」は作者がRTX 3090で測った値で、専用エンジンにはLinuxと24GBのNVIDIAカードが必要です。それ以外の環境ではllama.cppで動きます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenJetは自分のPCで高速に動きますか?",
        "answer": "特定のハードウェアでのみです。[公式サイト](https://www.openjet.dev/)によると、専用エンジンにはLinux、VRAM 24GB以上のNVIDIA RTX 30・40・50シリーズ、CUDA 12.8対応ドライバーが必要です。それ以外のマシンでは、収まる最良のモデルをllama.cpp経由で実行します。",
        "bullets": [
          "pipxで導入し、openjet setupがハードウェアに合うモデルを選びます。",
          "作者によると、セットアップ後はローカル推論とターミナルエージェントがオフラインで動きます。",
          "AGPL-3.0のオープンソースで、ローカルモデルにAPI契約は不要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenJetを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenJetとは",
        "anchor": "what-is-openjet"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "公式ドキュメントに記載の機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとクラウドモード",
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
            "text": "OpenJetは、ローカルモデルを用意し、Claude Code、Codex、OpenCode、OpenClawにも提供できる無料のターミナル向けコーディングエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "pipxで導入し、openjet setupにハードウェアに合うモデルを選ばせます。その後は専用エージェントで開発するか、別のツールをローカルサーバーに向けます。"
          }
        ],
        "items": [
          "保守状況:バージョン0.5.6は2026年11月25日にGitHubとPyPIで公開されており、更新停止の警告は該当しません。",
          "ライセンス:AGPL-3.0のオープンソース。サイトによると、ローカルモデルにAPI契約は不要です。",
          "エンジン:Linux上の24GB NVIDIAカードで1モデル向けの専用CUDAエンジンを使い、それ以外はllama.cpp経由です。",
          "クラウド選択肢:Slipstreamモードはクラウドモデルに内容を送るため、接続が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトの公開情報のみに基づきます。PromptQuorumはOpenJetをインストール、実行、計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenJetを導入する前に",
        "content": "**「2倍」の見出しは特定のマシン上の1モデルでの値です。まず自分のハードウェアを確認してください。**",
        "items": [
          "見出しが触れていない点:[公式サイト](https://www.openjet.dev/)によると、121.2対60.7トークン/秒はRTX 3090上の1会話(コンテキスト106Kトークン)の結果です。OpenJetは11月17日、llama.cppは10月29日に計測され、ファイル確認用プロンプトも両者でわずかに異なります。",
          "ハードウェアの制約:専用エンジンにはLinux、24GB以上のNVIDIA RTX 30・40・50シリーズ、CUDA 12.8ドライバーが必要です。[README](https://github.com/L-Forster/open-jet)では、Apple silicon、Windows、CPUのみの環境はllama.cppに回されます。",
          "注意点:READMEによると、小型カードの結果はエンジンのメモリを制限して再現したもので、コミュニティのベンチマーク表は空です。Slipstreamモードはクラウドモデルに内容を送り、サイトのレンタルGPU向けデプロイリンクには紹介パラメータが付いています。",
          "既知の問題:未解決の[Issue](https://github.com/L-Forster/open-jet/issues)2件のうち1件は、Qwen3.8-27BエンジンのQ5_K_M版でツール呼び出しが失敗するという報告です(ユーザー報告、2026年11月9日起票)。",
          "代替候補:専用エンジンのないコーディングエージェントなら、[OpenCode](/ja/power-local-llm/opencode-review)、[Aider](/ja/power-local-llm/aider-review)、[Crush](/ja/power-local-llm/crush-review)があります。",
          "このページの付加価値:速度の測定条件、ハードウェア制約、クラウドモードの事実を1か所にまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはOpenJetをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "OpenJetとは",
        "content": [
          "**OpenJetは、ローカルのコーディングモデルを用意し、独自のターミナル用コーディングエージェントを動かし、そのモデルを他のコーディングツールに提供できるPythonパッケージ兼コマンドラインツールです。** GitHubの説明文は「An offline coding agent for local models」で、コードは[L-Forster/open-jet](https://github.com/L-Forster/open-jet)で公開されています。",
          "サイトによると、`openjet setup`はGPUを検出し、モデルとOpenJetのビルド済みエンジンをダウンロードします。続く`openjet serve`は、Claude Code向けにAnthropic Messages API、Codex向けにOpenAI Responses API、OpenCodeとOpenClaw向けにChat Completionsでモデルを公開し、`openjet connect`が各ツールの設定を表示します。`openjet project`はビルド時にモデルを自分のアプリへ同梱し、Python SDK経由で呼び出します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**OpenJetはPyPIから1つのコマンドで導入します。サイトにデスクトップ用インストーラーの記載はありません。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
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
        "note": "バージョン0.5.6は2026年11月25日に公開されました(PyPIとGitHub Releases)。READMEは`pip install open-jet`、サイトは`pipx install open-jet`と記載しています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**高速な専用エンジンにはLinuxと大容量のNVIDIAカードが必要で、それ以外はllama.cppを使います。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "専用エンジン",
            "出典の記載": "Linux、NVIDIA RTX 30/40/50、VRAM 24GB以上、CUDA 12.8ドライバー"
          },
          {
            "項目": "その他のハードウェア",
            "出典の記載": "収まる最良のモデルをllama.cpp経由で実行"
          },
          {
            "項目": "小型カード",
            "出典の記載": "READMEは、RAM 16GB以上のLinuxで6〜12GBカード向けの別エンジンを記載"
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
        "note": "v0.5.5のリリースノートにはLinuxとWindows向けのエンジンバンドルの記載もありますが、サイトとREADMEは24GBエンジンをLinuxのみとしているため、Windows対応は未確認です。"
      },
      "features": {
        "id": "key-features",
        "title": "公式ドキュメントに記載の機能",
        "content": [
          "**各項目はサイトまたはドキュメントの記載で、いずれもテストしていません。**"
        ],
        "items": [
          "**独自のコーディングエージェント。** 導入ガイドによると、承認のうえでシェルコマンドを実行するターミナルエージェントです。承認の仕組みは詳しく書かれていません。",
          "**ローカルサーバー。** `openjet serve`がClaude Code、Codex、OpenCode、OpenClawにモデルを提供します。",
          "**他のモデル。** llama.cpp経由で他のGGUFモデルを実行でき、OllamaやLM StudioなどOpenAI互換サーバーにも接続できます。エンジンの速度結果は対応するQwen3.8-27B構成にのみ当てはまります。",
          "**Slipstream。** サイトによるとクラウドモデル(CodexまたはOpenRouter)が計画とレビューを行い、ローカルモデルが編集とテストを行います。クラウド経由の内容はお使いのマシンの外に出ます。",
          "**Python SDK。** `openjet project`はビルド時にモデルを選んで同梱し、SDKは実行時にモデルをダウンロードしません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとクラウドモード",
        "content": [
          "**サイトによると、モデルと実行環境を導入した後は、ローカル推論とターミナルエージェントはオフラインで動きます。セットアップ自体はエンジンとモデルをダウンロードします。** Slipstreamやその他のクラウドモデルは、選んだプロバイダーに内容を送り、サイトはクラウド経由の内容がマシンの外に出ると述べています。",
          "READMEにも導入ガイドにも、テレメトリの説明や`openjet setup`のダウンロード元の記載はなく、プライバシーポリシーのページも見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは作者の説明です。PromptQuorumはOpenJetのネットワーク通信もシェルコマンドの承認動作も検査していません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度。** 121.2と60.7トークン/秒は作者の数値で、再現していません。",
          "**コーディング品質。** モデル次第で、タスクは実行しておらず、サイトの出力忠実度のタブには数値がありませんでした。",
          "**Windows用エンジン。** リリースノートにはWindows用バンドルの記載がありますが、他では24GBエンジンはLinuxのみとされています。",
          "**テレメトリとダウンロード元。** 確認したページには記載がありません。",
          "**コマンド承認。** ドキュメントはシェルコマンドが承認付きで実行されると述べるだけで、詳細はありません。",
          "**所在国。** プライバシーポリシーも特定商取引・運営者情報も見つからず、国は記載しません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格/ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。OpenJetとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenJetはClaude Codeと使えますか?",
            "a": "サイトによると使えます。`openjet serve`がAnthropic Messages APIを公開し、`openjet connect`がClaude Codeに入力する設定を表示します。PromptQuorumはテストしていません。"
          },
          {
            "q": "OpenJetは無料ですか?",
            "a": "ソフトウェアはAGPL-3.0のオープンソースで、サイトによるとローカルモデルにAPI契約は不要です。ハードウェアは各自で用意します。Slipstreamで使うクラウドモデルはプロバイダーの契約やクレジットが必要な場合があり、レンタルGPUは貸し手が課金します。"
          },
          {
            "q": "MacやWindows PCで動きますか?",
            "a": "READMEでは、`openjet setup`がApple silicon、Windows、CPUのみの環境をllama.cppに振り分けます。高速エンジンはNVIDIAカード搭載のLinux向けとされています。どちらもここではテストしていません。"
          },
          {
            "q": "OpenJetは誰が作っていますか?",
            "a": "リポジトリはGitHubアカウントL-Forsterの名前で公開されています。サイトには会社名も連絡先もなく、リンクはDiscordとGitHubのみです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenJetは、Linuxマシンと24GBのNVIDIAカードを持ち、ローカルAIコーディングモデル、エージェント、他のコーディングツール向けサーバーを1つのパッケージで使いたい開発者に向いています。目玉の速度は作者がGPU1枚で測った値で、他の環境ではllama.cppに切り替わります。ハードウェアを確認し、数値は未確認として扱ってください。PromptQuorumはテストしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenJet公式サイト](https://www.openjet.dev/) — 主張、ハードウェア、ベンチマークの注記、FAQ。2026年12月25日確認。",
          "[OpenJetリポジトリ](https://github.com/L-Forster/open-jet) — README、ライセンス、導入手順。2026年12月25日確認。",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 導入モードと承認。2026年12月25日確認。",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026年11月25日のv0.5.6とv0.5.5のノート。2026年12月25日確認。",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — バージョン0.5.6、Python 3.10以降。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCode Review](/ja/power-local-llm/opencode-review) — MITライセンスのターミナル型コーディングエージェント。",
          "[Aider Review](/ja/power-local-llm/aider-review) — ターミナル型ペアプログラマー。",
          "[Crush Review](/ja/power-local-llm/crush-review) — ソース閲覧可ライセンスのターミナル型エージェント。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet 评测：两倍速度需要 24 GB NVIDIA 显卡",
    "seoTitle": "OpenJet：两倍速度需 24GB NVIDIA 显卡",
    "intro": "[OpenJet](https://www.openjet.dev/) 是一款采用 AGPL-3.0 许可的编程智能体和本地模型服务器，适用于终端和 Python 项目。0.5.6 版于 2026年11月25日发布。本评测依据官方网站、[代码仓库](https://github.com/L-Forster/open-jet)、文档和 PyPI 页面，查阅于 2026年12月25日；PromptQuorum 未安装也未测试 OpenJet。",
    "metaDescription": "OpenJet 称比 llama.cpp 快一倍，这是作者在一张 RTX 3090 上用 Linux 专用引擎测得的结果。硬件限制、云模式与替代方案。",
    "twitterDescription": "OpenJet 评测：两倍速度是作者在单张显卡上的结果，专用引擎需要 Linux 和 24 GB NVIDIA 显存。",
    "audience": "拥有 NVIDIA 显卡的开发者，想了解 OpenJet 的要求、费用、安装方式，以及哪些速度说法缺少来源佐证。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet 评测",
    "targetKeywords": [
      "openjet 评测",
      "open-jet",
      "openjet llama.cpp 速度",
      "openjet claude code 本地",
      "本地编程智能体 rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet 是一款免费的终端本地 AI 编程智能体（AGPL-3.0），也能把本地模型提供给 Claude Code 和 Codex 等工具。** **标题中的“比 llama.cpp 快 2 倍”是作者在 RTX 3090 上的自测结果；专用引擎需要 Linux 和 24 GB 的 NVIDIA 显卡，其他硬件通过 llama.cpp 运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenJet 在我的电脑上能跑得快吗？",
        "answer": "只有特定硬件可以。据[官方网站](https://www.openjet.dev/)，专用引擎需要 Linux、显存至少 24 GB 的 NVIDIA RTX 30、40 或 50 系列显卡，以及 CUDA 12.8 驱动；其他机器则通过 llama.cpp 运行能装下的最佳模型。",
        "bullets": [
          "用 pipx 安装，随后 openjet setup 会为你的硬件挑选模型。",
          "据作者称，安装完成后本地推理和终端智能体可离线运行。",
          "开源许可 AGPL-3.0；使用本地模型无需 API 订阅。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 OpenJet 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenJet 是什么？",
        "anchor": "what-is-openjet"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "官方文档列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流与云模式",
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
            "text": "OpenJet 是一款免费的终端编程智能体，会配置本地模型，也可把它提供给 Claude Code、Codex、OpenCode 和 OpenClaw。"
          },
          {
            "type": "plain-terms",
            "text": "用 pipx 安装，让 openjet setup 为你的硬件挑选模型，然后使用它自带的智能体编程，或让其他工具连接它的本地服务器。"
          }
        ],
        "items": [
          "维护情况：0.5.6 版于 2026年11月25日在 GitHub 和 PyPI 发布，因此不适用停止维护警告。",
          "许可：AGPL-3.0 开源；据官网称，本地模型无需 API 订阅。",
          "引擎：为 Linux 下 24 GB NVIDIA 显卡上的一个模型提供专用 CUDA 引擎；其余情况通过 llama.cpp 运行。",
          "云端选项：Slipstream 模式会把内容发送给云端模型，需要联网。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据项目公开来源。PromptQuorum 未安装、运行或测量 OpenJet。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenJet 之前",
        "content": "**“2 倍”的标题只适用于特定机器上的一个模型，请先检查你的硬件。**",
        "items": [
          "标题没有说明的事：据[官方网站](https://www.openjet.dev/)，121.2 对 60.7 词元/秒的结果是在 RTX 3090 上的一次对话，上下文为 106K 词元。OpenJet 测于 11月17日，llama.cpp 测于 10月29日，两次运行的文件审阅提示词也略有不同。",
          "硬件限制：专用引擎需要 Linux、24 GB 及以上的 NVIDIA RTX 30、40 或 50 系列显卡和 CUDA 12.8 驱动；[README](https://github.com/L-Forster/open-jet) 把 Apple 芯片、Windows 和纯 CPU 系统转交给 llama.cpp。",
          "注意：据 README，较小显卡的结果是通过限制引擎显存模拟得出的，社区基准表为空。Slipstream 模式会把内容发送给云端模型，网站上租用 GPU 的部署链接带有推荐参数。",
          "已知问题：两个未解决的 [Issue](https://github.com/L-Forster/open-jet/issues) 之一报告，Qwen3.8-27B 引擎的 Q5_K_M 版本调用工具失败（用户报告，2026年11月9日提出）。",
          "替代方案：如果想要不带专用引擎的编程智能体，可看 [OpenCode](/zh/power-local-llm/opencode-review)、[Aider](/zh/power-local-llm/aider-review) 或 [Crush](/zh/power-local-llm/crush-review)。",
          "本页补充的内容：速度的测量条件、硬件限制和云模式的事实，集中在一处。"
        ],
        "note": "查阅于 2026年12月25日；PromptQuorum 未安装也未测试 OpenJet。"
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "OpenJet 是什么？",
        "content": [
          "**OpenJet 是一个 Python 包和命令行工具，它配置本地编程模型，运行自己的终端编程智能体，并可把模型提供给其他编程工具。** GitHub 简介称其为“An offline coding agent for local models”；代码发布在 [L-Forster/open-jet](https://github.com/L-Forster/open-jet)。",
          "据官网，`openjet setup` 会检测你的 GPU，并下载模型和 OpenJet 预编译的引擎。随后 `openjet serve` 通过 Anthropic Messages API 供 Claude Code 使用，通过 OpenAI Responses API 供 Codex 使用，通过 Chat Completions 供 OpenCode 和 OpenClaw 使用；`openjet connect` 会打印各工具的设置。`openjet project` 在构建时把模型打包进你自己的应用，并通过 Python SDK 调用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**OpenJet 通过 PyPI 用一条命令安装；官网未列出桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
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
        "note": "0.5.6 版于 2026年11月25日发布（PyPI 与 GitHub Releases）。README 写的是 `pip install open-jet`，官网写的是 `pipx install open-jet`。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**快速的专用引擎需要 Linux 和大显存 NVIDIA 显卡；其余情况使用 llama.cpp。**"
        ],
        "columns": [
          "项目",
          "来源的说法"
        ],
        "rows": [
          {
            "项目": "专用引擎",
            "来源的说法": "Linux、NVIDIA RTX 30/40/50、24 GB 及以上显存、CUDA 12.8 驱动"
          },
          {
            "项目": "其他硬件",
            "来源的说法": "通过 llama.cpp 运行能装下的最佳模型"
          },
          {
            "项目": "较小显卡",
            "来源的说法": "README 列出面向 6 至 12 GB 显卡的另一引擎，需 Linux 和 16 GB 及以上内存"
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
        "note": "v0.5.5 发布说明还提到 Linux 和 Windows 的引擎包；官网和 README 只把 24 GB 引擎列为 Linux，因此 Windows 支持未得到确认。"
      },
      "features": {
        "id": "key-features",
        "title": "官方文档列出的功能",
        "content": [
          "**每一项都来自官网或文档，均未经测试。**"
        ],
        "items": [
          "**自带编程智能体。** 据入门指南，这是一个经批准后才执行 shell 命令的终端智能体；批准机制在那里没有详细说明。",
          "**本地服务器。** `openjet serve` 把模型提供给 Claude Code、Codex、OpenCode 和 OpenClaw。",
          "**其他模型。** 可通过 llama.cpp 运行其他 GGUF 模型，或连接 Ollama、LM Studio 等兼容 OpenAI 的服务器；引擎的速度结果仅适用于其支持的 Qwen3.8-27B 配置。",
          "**Slipstream。** 据官网，云端模型（Codex 或 OpenRouter）负责规划和审查，本地模型负责编辑和测试；经云端转发的内容会离开你的机器。",
          "**Python SDK。** `openjet project` 在构建时选择并打包模型；SDK 在运行时从不下载模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与云模式",
        "content": [
          "**据官网，模型和运行环境装好后，本地推理和终端智能体可以离线运行；安装过程本身会下载引擎和模型。** Slipstream 或其他云端模型会把内容发给你选择的服务商，官网称经云端转发的内容会离开你的机器。",
          "README 和入门指南都没有描述遥测，也没有说明 `openjet setup` 从哪里下载，且未找到隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是作者的说法。PromptQuorum 未检查 OpenJet 的网络流量，也未检查其 shell 命令批准机制。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度。** 121.2 和 60.7 词元/秒是作者给出的数字，我们没有复现。",
          "**编码质量。** 取决于模型；我们没有运行任务，官网的输出保真度标签页也没有数字。",
          "**Windows 引擎。** 发布说明提到 Windows 包，但其他地方只把 24 GB 引擎列为 Linux。",
          "**遥测与下载来源。** 在已阅读的页面中没有记载。",
          "**命令批准。** 文档只说 shell 命令经批准后执行，没有细节。",
          "**总部所在地。** 未找到隐私政策或公司信息，因此不标注国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "请在各项目页面核对许可证和平台；我们没有把它们与 OpenJet 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenJet 能和 Claude Code 一起用吗？",
            "a": "据官网可以：`openjet serve` 提供 Anthropic Messages API，`openjet connect` 会打印要填入 Claude Code 的设置。PromptQuorum 未测试。"
          },
          {
            "q": "OpenJet 免费吗？",
            "a": "软件以 AGPL-3.0 开源，据官网本地模型无需 API 订阅；硬件需自备。通过 Slipstream 使用的云端模型可能需要服务商的订阅或额度，租用的 GPU 由出租方计费。"
          },
          {
            "q": "能在 Mac 或 Windows 电脑上运行吗？",
            "a": "README 通过 `openjet setup` 把 Apple 芯片、Windows 和纯 CPU 系统交给 llama.cpp；高速专用引擎针对配备 NVIDIA 显卡的 Linux。这两条路径我们都没有测试。"
          },
          {
            "q": "OpenJet 是谁做的？",
            "a": "代码仓库发布在 GitHub 账号 L-Forster 名下；官网没有公司名称，没有联系地址，只链接到 Discord 和 GitHub。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenJet 适合拥有 Linux 机器和 24 GB NVIDIA 显卡、希望用一个软件包获得本地 AI 编程模型、智能体以及其他编程工具所需服务器的开发者。它主打的速度是作者在单张显卡上的自测结果，其他硬件则退回 llama.cpp；请先核对自己的硬件，并把这些数字视为未经证实。PromptQuorum 未测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenJet 官网](https://www.openjet.dev/) — 说法、硬件、基准脚注和常见问题，查阅于 2026年12月25日。",
          "[OpenJet 代码仓库](https://github.com/L-Forster/open-jet) — README、许可证和安装步骤，查阅于 2026年12月25日。",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 安装模式与批准，查阅于 2026年12月25日。",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026年11月25日的 v0.5.6 和 v0.5.5 说明，查阅于 2026年12月25日。",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — 0.5.6 版，Python 3.10 或更高，查阅于 2026年12月25日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenCode Review](/zh/power-local-llm/opencode-review) — MIT 许可的终端编程智能体。",
          "[Aider Review](/zh/power-local-llm/aider-review) — 终端结对编程工具。",
          "[Crush Review](/zh/power-local-llm/crush-review) — 源代码可查看许可的终端智能体。",
          "[本地大模型软件目录](/zh/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة OpenJet: السرعة المضاعفة تتطلب بطاقة NVIDIA بسعة 24 GB",
    "seoTitle": "OpenJet: السرعة المضاعفة تتطلب NVIDIA بسعة 24 GB",
    "intro": "[OpenJet](https://www.openjet.dev/) وكيل برمجة وخادم نماذج محلية برخصة AGPL-3.0، يعمل في الطرفية ومع مشاريع Python. صدر الإصدار 0.5.6 في 25 نوفمبر 2026. تستند هذه المراجعة إلى الموقع الرسمي و[المستودع](https://github.com/L-Forster/open-jet) والتوثيق وصفحة PyPI، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة OpenJet ولم تختبرها.",
    "metaDescription": "تضاعف سرعة OpenJet مقارنة بـ llama.cpp قياس أجراه مطوّره على بطاقة RTX 3090 واحدة بمحرك لـ Linux. حدود العتاد والوضع السحابي والبدائل.",
    "twitterDescription": "مراجعة OpenJet: السرعة المضاعفة نتيجة من المطوّر على بطاقة واحدة، ومحركه يتطلب Linux وذاكرة NVIDIA بسعة 24 GB.",
    "audience": "مطورون يملكون بطاقة NVIDIA ويريدون معرفة ما يتطلبه OpenJet وتكلفته وطريقة تثبيته وأي ادعاءات سرعة لا تؤكدها المصادر.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openjet",
    "targetKeywords": [
      "مراجعة openjet",
      "open-jet",
      "سرعة openjet مقابل llama.cpp",
      "openjet مع claude code محليا",
      "وكيل برمجة محلي rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet وكيل برمجة محلي بالذكاء الاصطناعي، مجاني وبرخصة AGPL-3.0، يعمل في الطرفية ويقدّم النماذج المحلية أيضًا لأدوات مثل Claude Code وCodex.** **عبارة «أسرع بمرتين من llama.cpp» قياس أجراه المطوّر على بطاقة RTX 3090؛ ويتطلب المحرك الخاص نظام Linux وبطاقة NVIDIA بسعة 24 GB، أما بقية العتاد فيعمل عبر llama.cpp.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل سيعمل OpenJet بسرعة على جهازي؟",
        "answer": "على عتاد محدد فقط. بحسب [الموقع الرسمي](https://www.openjet.dev/) يتطلب المحرك الخاص نظام Linux وبطاقة NVIDIA من سلسلة RTX 30 أو 40 أو 50 بذاكرة VRAM لا تقل عن 24 GB ومشغّل CUDA 12.8؛ أما الأجهزة الأخرى فتحصل على أفضل نموذج يناسبها عبر llama.cpp.",
        "bullets": [
          "يُثبَّت عبر pipx، ثم يختار openjet setup نموذجًا يناسب عتادك.",
          "يعمل الاستدلال المحلي ووكيل الطرفية دون اتصال بعد الإعداد، بحسب المطوّر.",
          "مفتوح المصدر برخصة AGPL-3.0؛ ولا يتطلب اشتراك API للنماذج المحلية."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت OpenJet",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenJet؟",
        "anchor": "what-is-openjet"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات بحسب توثيق المشروع",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والوضع السحابي",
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
            "text": "OpenJet وكيل برمجة مجاني للطرفية يجهّز نموذجًا محليًا ويمكنه أيضًا تقديمه إلى Claude Code وCodex وOpenCode وOpenClaw."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته عبر pipx، ثم يختار openjet setup نموذجًا يناسب عتادك، وبعدها تبرمج بوكيله أو توجّه أداة أخرى إلى خادمه المحلي."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.5.6 في 25 نوفمبر 2026 على GitHub وPyPI، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: مفتوح المصدر برخصة AGPL-3.0؛ ولا تتطلب النماذج المحلية اشتراك API بحسب الموقع.",
          "المحرك: محرك CUDA خاص لنموذج واحد على بطاقات NVIDIA بسعة 24 GB تحت Linux؛ وكل ما عدا ذلك يعمل عبر llama.cpp.",
          "الخيار السحابي: يرسل وضع Slipstream المحتوى إلى نموذج سحابي ويتطلب اتصالًا بالإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مبني على مصادر المشروع فقط. لم تثبّت PromptQuorum أداة OpenJet ولم تشغّلها ولم تقِس أداءها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenJet",
        "content": "**عبارة المضاعفة مرتين تخص نموذجًا واحدًا على نوع محدد من الأجهزة، فتحقق من عتادك أولًا.**",
        "items": [
          "ما تتركه العبارة: بحسب [الموقع الرسمي](https://www.openjet.dev/) فإن النتيجة 121.2 مقابل 60.7 رمزًا في الثانية هي محادثة واحدة على RTX 3090 بسياق 106K رمز. قيس OpenJet في 17 نوفمبر وllama.cpp في 29 أكتوبر، ويختلف نص طلب مراجعة الملفات قليلًا بين التشغيلين.",
          "حد العتاد: يتطلب المحرك الخاص نظام Linux وبطاقة NVIDIA من سلسلة RTX 30 أو 40 أو 50 بسعة 24 GB أو أكثر ومشغّل CUDA 12.8؛ ويحوّل [README](https://github.com/L-Forster/open-jet) أجهزة Apple silicon وWindows والأجهزة التي تعتمد على المعالج فقط إلى llama.cpp.",
          "تنبيه: بحسب README جرت محاكاة نتائج البطاقات الأصغر بتقييد ذاكرة المحرك، وجدول قياسات المجتمع فارغ. يرسل وضع Slipstream المحتوى إلى نموذج سحابي، وتحمل روابط نشر وحدات GPU المستأجرة في الموقع معاملات إحالة.",
          "مشكلة معروفة: يبلّغ أحد [البلاغين](https://github.com/L-Forster/open-jet/issues) المفتوحين عن فشل استدعاء الأدوات مع نسخة Q5_K_M من محرك Qwen3.8-27B (بلاغ من مستخدم فُتح في 9 نوفمبر 2026).",
          "البدائل: [OpenCode](/ar/power-local-llm/opencode-review) أو [Aider](/ar/power-local-llm/aider-review) أو [Crush](/ar/power-local-llm/crush-review) إن أردت وكيل برمجة دون محرك خاص.",
          "ما تضيفه هذه الصفحة: شروط القياس وحدود العتاد وحقائق الوضع السحابي في مكان واحد."
        ],
        "note": "قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة OpenJet ولم تختبرها."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "ما هو OpenJet؟",
        "content": [
          "**OpenJet حزمة Python وأداة سطر أوامر تجهّز نموذج برمجة محليًا وتشغّل وكيل برمجة خاصًا بها في الطرفية ويمكنها تقديم النموذج لأدوات برمجة أخرى.** يصفه وصف GitHub بأنه «An offline coding agent for local models»، ويُنشر الكود في [L-Forster/open-jet](https://github.com/L-Forster/open-jet).",
          "بحسب الموقع يكتشف `openjet setup` بطاقة GPU لديك وينزّل نموذجًا والمحرك الجاهز من OpenJet. ثم يتيح `openjet serve` النموذج عبر Anthropic Messages API لـ Claude Code وOpenAI Responses API لـ Codex وChat Completions لـ OpenCode وOpenClaw، ويطبع `openjet connect` إعدادات كل أداة. ويدمج `openjet project` نموذجًا في تطبيقك عند البناء ويستدعيه عبر Python SDK."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت OpenJet بأمر واحد من PyPI؛ ولا يذكر الموقع مثبّتًا لسطح المكتب.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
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
        "note": "صدر الإصدار 0.5.6 في 25 نوفمبر 2026 (PyPI وGitHub Releases). يعرض README الأمر `pip install open-jet` بينما يعرض الموقع `pipx install open-jet`."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يتطلب المحرك الخاص السريع نظام Linux وبطاقة NVIDIA كبيرة؛ وكل ما عدا ذلك يستخدم llama.cpp.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "المحرك الخاص",
            "ما تقوله المصادر": "Linux، وNVIDIA RTX 30/40/50، وVRAM بسعة 24 GB أو أكثر، ومشغّل CUDA 12.8"
          },
          {
            "البند": "عتاد آخر",
            "ما تقوله المصادر": "أفضل نموذج يناسبه عبر llama.cpp"
          },
          {
            "البند": "بطاقات أصغر",
            "ما تقوله المصادر": "يذكر README محركًا منفصلًا لبطاقات 6 إلى 12 GB على Linux مع 16 GB من الذاكرة أو أكثر"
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
        "note": "تذكر ملاحظات الإصدار v0.5.5 أيضًا حزم محرك لـ Linux وWindows؛ أما الموقع وREADME فيدرجان محرك 24 GB لـ Linux فقط، لذا لم يتأكد دعم Windows."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب توثيق المشروع",
        "content": [
          "**كل بند مصدره الموقع أو التوثيق؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**وكيل برمجة خاص.** وكيل طرفية ينفّذ أوامر shell بعد الموافقة بحسب دليل البدء؛ ولا يشرح الدليل كيف تعمل الموافقة.",
          "**خادم محلي.** يقدّم `openjet serve` النموذج إلى Claude Code وCodex وOpenCode وOpenClaw.",
          "**نماذج أخرى.** يشغّل نماذج GGUF أخرى عبر llama.cpp أو يتصل بخوادم متوافقة مع OpenAI مثل Ollama وLM Studio؛ ونتائج سرعة المحرك تخص إعداد Qwen3.8-27B المدعوم فقط.",
          "**Slipstream.** نموذج سحابي (Codex أو OpenRouter بحسب الموقع) يخطط ويراجع بينما يحرّر النموذج المحلي ويختبر؛ والمحتوى الموجّه إلى السحابة يغادر جهازك.",
          "**Python SDK.** يختار `openjet project` نموذجًا ويدمجه عند البناء؛ ولا ينزّل الـ SDK أي نموذج أثناء التشغيل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والوضع السحابي",
        "content": [
          "**بحسب الموقع يعمل الاستدلال المحلي ووكيل الطرفية دون اتصال متى ثُبّت النموذج وبيئة التشغيل؛ أما الإعداد نفسه فينزّل المحرك والنموذج.** يرسل Slipstream أو أي نموذج سحابي آخر المحتوى إلى المزوّد الذي تختاره، ويقول الموقع إن المحتوى الموجّه إلى السحابة يغادر جهازك.",
          "لا يصف README ولا دليل البدء أي قياس عن بُعد ولا يذكران مصدر تنزيلات `openjet setup`، ولم نعثر على صفحة للخصوصية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة شبكة OpenJet ولا آلية الموافقة على أوامر shell."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة.** القيمتان 121.2 و60.7 رمزًا في الثانية من المطوّر؛ ولم نعد إنتاج أي منهما.",
          "**جودة البرمجة.** تعتمد على النموذج؛ ولم ننفّذ أي مهام، ولم تعرض علامة تبويب دقة المخرجات في الموقع أي أرقام.",
          "**محرك Windows.** تذكر ملاحظات الإصدار حزمة لـ Windows، بينما يُدرج محرك 24 GB في مواضع أخرى لـ Linux فقط.",
          "**القياس عن بُعد ومصدر التنزيل.** غير موثقين في الصفحات التي قرأناها.",
          "**الموافقة على الأوامر.** يذكر التوثيق أن أوامر shell تُنفَّذ بعد الموافقة دون تفاصيل.",
          "**المقر.** لم نعثر على سياسة خصوصية أو بيانات قانونية، لذا لا نذكر دولة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر/الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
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
        "note": "تحقق من الرخصة والمنصات في صفحة كل مشروع؛ لم نختبر أيًا منها مقارنةً بـ OpenJet."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل OpenJet مع Claude Code؟",
            "a": "بحسب الموقع نعم: يتيح `openjet serve` واجهة Anthropic Messages API ويطبع `openjet connect` الإعدادات التي تُدخل في Claude Code. لم تختبره PromptQuorum."
          },
          {
            "q": "هل OpenJet مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة AGPL-3.0 ولا تتطلب النماذج المحلية اشتراك API بحسب الموقع؛ والعتاد عليك. وقد تتطلب النماذج السحابية المستخدمة عبر Slipstream اشتراكًا أو رصيدًا لدى مزوّدك، وتُحاسب وحدات GPU المستأجرة من الجهة المؤجرة."
          },
          {
            "q": "هل يعمل على Mac أو جهاز Windows؟",
            "a": "يحوّل README أجهزة Apple silicon وWindows والأجهزة المعتمدة على المعالج فقط إلى llama.cpp عبر `openjet setup`؛ ويُدرج المحرك السريع لـ Linux مع بطاقة NVIDIA. لم نختبر أيًا من المسارين هنا."
          },
          {
            "q": "من يصنع OpenJet؟",
            "a": "يُنشر المستودع تحت حساب GitHub باسم L-Forster؛ ولا يذكر الموقع شركة ولا عنوان تواصل، ولا يرتبط إلا بـ Discord وGitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenJet المطورين الذين يملكون جهاز Linux وبطاقة NVIDIA بسعة 24 GB ويريدون نموذج برمجة محليًا بالذكاء الاصطناعي ووكيلًا وخادمًا لأدوات برمجة أخرى في حزمة واحدة. سرعته المعلنة قياس من المطوّر على بطاقة واحدة، وعلى عتاد آخر يلجأ إلى llama.cpp، فتحقق من عتادك وتعامل مع الأرقام على أنها غير مؤكدة. لم تختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OpenJet](https://www.openjet.dev/) — الادعاءات والعتاد وهوامش القياس والأسئلة الشائعة، قُرئ في 25 ديسمبر 2026.",
          "[مستودع OpenJet](https://github.com/L-Forster/open-jet) — README والرخصة وخطوات التثبيت، قُرئ في 25 ديسمبر 2026.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — أنماط التثبيت والموافقة، قُرئ في 25 ديسمبر 2026.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — الإصدار v0.5.6 في 25 نوفمبر 2026 وملاحظات v0.5.5، قُرئت في 25 ديسمبر 2026.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — الإصدار 0.5.6 وPython 3.10 أو أحدث، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[OpenCode Review](/ar/power-local-llm/opencode-review) — وكيل برمجة للطرفية برخصة MIT.",
          "[Aider Review](/ar/power-local-llm/aider-review) — مبرمج مرافق في الطرفية.",
          "[Crush Review](/ar/power-local-llm/crush-review) — وكيل طرفية برخصة تتيح الاطلاع على المصدر.",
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenJet 리뷰: 2배 속도는 24GB NVIDIA GPU가 필요합니다",
    "seoTitle": "OpenJet: 2배 속도는 NVIDIA 24GB 전용인가",
    "intro": "[OpenJet](https://www.openjet.dev/)은 터미널과 Python 프로젝트용 AGPL-3.0 코딩 에이전트이자 로컬 모델 서버입니다. 0.5.6 버전은 2026년 11월 25일에 공개되었습니다. 이 리뷰는 공식 사이트, [저장소](https://github.com/L-Forster/open-jet), 문서, PyPI 페이지를 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 OpenJet을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OpenJet의 llama.cpp 대비 2배 속도는 제작자가 RTX 3090 한 장과 Linux 엔진으로 잰 값입니다. 하드웨어 조건, 클라우드 모드, 대안을 정리했습니다.",
    "twitterDescription": "OpenJet 리뷰: 2배 속도는 제작자가 GPU 한 장으로 잰 결과이며, 전용 엔진은 Linux와 24GB NVIDIA 메모리가 필요합니다.",
    "audience": "NVIDIA GPU를 가진 개발자로서 OpenJet에 필요한 환경, 비용, 설치 방법, 그리고 출처로 확인되지 않은 속도 주장을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openjet 리뷰",
    "targetKeywords": [
      "openjet 리뷰",
      "open-jet",
      "openjet llama.cpp 속도",
      "openjet claude code 로컬",
      "로컬 코딩 에이전트 rtx 3090",
      "openjet slipstream"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA RTX GPU",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenJet은 터미널용 무료 로컬 AI 코딩 에이전트(AGPL-3.0)이며, Claude Code와 Codex 같은 도구에도 로컬 모델을 제공합니다.** **제목의 “llama.cpp보다 2배 빠름”은 제작자가 RTX 3090에서 잰 값이며, 전용 엔진은 Linux와 24GB NVIDIA 카드가 필요하고 그 밖의 하드웨어는 llama.cpp로 실행됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenJet이 내 컴퓨터에서 빠르게 돌아갈까요?",
        "answer": "특정 하드웨어에서만 그렇습니다. [공식 사이트](https://www.openjet.dev/)에 따르면 전용 엔진은 Linux, VRAM 24GB 이상의 NVIDIA RTX 30·40·50 시리즈, CUDA 12.8 드라이버가 필요하며, 다른 기기는 들어가는 가장 좋은 모델을 llama.cpp로 실행합니다.",
        "bullets": [
          "pipx로 설치하면 openjet setup이 하드웨어에 맞는 모델을 고릅니다.",
          "제작자에 따르면 설정 후 로컬 추론과 터미널 에이전트는 오프라인으로 동작합니다.",
          "AGPL-3.0 오픈 소스이며, 로컬 모델에는 API 구독이 필요 없습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenJet 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenJet이란?",
        "anchor": "what-is-openjet"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "공식 문서에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 클라우드 모드",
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
            "text": "OpenJet은 로컬 모델을 설정해 주고, 이를 Claude Code, Codex, OpenCode, OpenClaw에도 제공할 수 있는 무료 터미널 코딩 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "pipx로 설치하고 openjet setup이 하드웨어에 맞는 모델을 고르게 한 뒤, 자체 에이전트로 코딩하거나 다른 도구를 로컬 서버에 연결합니다."
          }
        ],
        "items": [
          "유지 보수: 0.5.6 버전이 2026년 11월 25일 GitHub와 PyPI에 공개되어 방치 경고는 해당하지 않습니다.",
          "라이선스: AGPL-3.0 오픈 소스이며, 사이트에 따르면 로컬 모델에는 API 구독이 필요 없습니다.",
          "엔진: Linux의 24GB NVIDIA 카드에서 모델 하나를 위한 전용 CUDA 엔진을 쓰고, 나머지는 llama.cpp로 실행됩니다.",
          "클라우드 옵션: Slipstream 모드는 클라우드 모델로 내용을 보내므로 연결이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 공개 자료만 근거로 합니다. PromptQuorum은 OpenJet을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenJet 설치 전에",
        "content": "**“2배”라는 제목은 특정 기기의 모델 하나에 해당하므로 먼저 하드웨어를 확인하십시오.**",
        "items": [
          "제목이 말하지 않는 점: [공식 사이트](https://www.openjet.dev/)에 따르면 121.2 대 60.7 토큰/초는 RTX 3090에서 컨텍스트 106K 토큰으로 진행한 대화 한 번의 결과입니다. OpenJet은 11월 17일, llama.cpp는 10월 29일에 측정했으며 파일 검토 프롬프트도 두 실행에서 조금 다릅니다.",
          "하드웨어 제한: 전용 엔진은 Linux, 24GB 이상의 NVIDIA RTX 30·40·50 시리즈, CUDA 12.8 드라이버가 필요하며, [README](https://github.com/L-Forster/open-jet)는 Apple silicon, Windows, CPU 전용 환경을 llama.cpp로 보냅니다.",
          "주의: README에 따르면 더 작은 카드의 결과는 엔진 메모리를 제한해 모의로 얻은 것이며, 커뮤니티 벤치마크 표는 비어 있습니다. Slipstream 모드는 클라우드 모델로 내용을 보내고, 사이트의 GPU 대여 배포 링크에는 추천 파라미터가 붙어 있습니다.",
          "알려진 문제: 열려 있는 [이슈](https://github.com/L-Forster/open-jet/issues) 두 건 중 하나는 Qwen3.8-27B 엔진의 Q5_K_M 변형에서 도구 호출이 실패한다는 보고입니다(사용자 보고, 2026년 11월 9일 등록).",
          "대안: 전용 엔진 없이 쓰는 코딩 에이전트를 원한다면 [OpenCode](/ko/power-local-llm/opencode-review), [Aider](/ko/power-local-llm/aider-review), [Crush](/ko/power-local-llm/crush-review)가 있습니다.",
          "이 페이지가 더하는 것: 속도 측정 조건, 하드웨어 제한, 클라우드 모드 사실을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 OpenJet을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-openjet",
        "title": "OpenJet이란?",
        "content": [
          "**OpenJet은 로컬 코딩 모델을 설정하고, 자체 터미널 코딩 에이전트를 실행하며, 그 모델을 다른 코딩 도구에 제공할 수 있는 Python 패키지이자 명령줄 도구입니다.** GitHub 설명은 “An offline coding agent for local models”이며, 코드는 [L-Forster/open-jet](https://github.com/L-Forster/open-jet)에 공개되어 있습니다.",
          "사이트에 따르면 `openjet setup`은 GPU를 찾아 모델과 OpenJet의 사전 빌드 엔진을 내려받습니다. 이어서 `openjet serve`가 Claude Code에는 Anthropic Messages API, Codex에는 OpenAI Responses API, OpenCode와 OpenClaw에는 Chat Completions로 모델을 제공하고, `openjet connect`가 각 도구의 설정을 출력합니다. `openjet project`는 빌드 때 모델을 자체 앱에 포함하고 Python SDK로 호출합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**OpenJet은 PyPI에서 명령 하나로 설치하며, 사이트에는 데스크톱 설치 프로그램이 나와 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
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
        "note": "0.5.6 버전은 2026년 11월 25일에 공개되었습니다(PyPI와 GitHub Releases). README는 `pip install open-jet`, 사이트는 `pipx install open-jet`를 안내합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**빠른 전용 엔진에는 Linux와 대용량 NVIDIA 카드가 필요하고, 나머지는 llama.cpp를 사용합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "전용 엔진",
            "출처의 설명": "Linux, NVIDIA RTX 30/40/50, VRAM 24GB 이상, CUDA 12.8 드라이버"
          },
          {
            "항목": "그 밖의 하드웨어",
            "출처의 설명": "들어가는 가장 좋은 모델을 llama.cpp로 실행"
          },
          {
            "항목": "더 작은 카드",
            "출처의 설명": "README는 RAM 16GB 이상의 Linux에서 6~12GB 카드용 별도 엔진을 안내"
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
        "note": "v0.5.5 릴리스 노트에는 Linux와 Windows용 엔진 번들도 언급되지만, 사이트와 README는 24GB 엔진을 Linux로만 안내하므로 Windows 지원은 확인되지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "공식 문서에 나온 기능",
        "content": [
          "**각 항목은 사이트나 문서에서 가져왔으며, 어느 것도 테스트하지 않았습니다.**"
        ],
        "items": [
          "**자체 코딩 에이전트.** 시작 가이드에 따르면 승인을 거쳐 셸 명령을 실행하는 터미널 에이전트이며, 승인 방식은 자세히 나와 있지 않습니다.",
          "**로컬 서버.** `openjet serve`가 Claude Code, Codex, OpenCode, OpenClaw에 모델을 제공합니다.",
          "**다른 모델.** llama.cpp로 다른 GGUF 모델을 실행하거나 Ollama, LM Studio 같은 OpenAI 호환 서버에 연결합니다. 엔진의 속도 결과는 지원하는 Qwen3.8-27B 구성에만 해당합니다.",
          "**Slipstream.** 사이트에 따르면 클라우드 모델(Codex 또는 OpenRouter)이 계획과 검토를 맡고 로컬 모델이 편집과 테스트를 맡으며, 클라우드로 보내진 내용은 기기를 떠납니다.",
          "**Python SDK.** `openjet project`가 빌드 때 모델을 골라 포함하며, SDK는 실행 중에 모델을 내려받지 않습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 클라우드 모드",
        "content": [
          "**사이트에 따르면 모델과 런타임을 설치한 뒤에는 로컬 추론과 터미널 에이전트가 오프라인으로 동작하며, 설정 과정 자체는 엔진과 모델을 내려받습니다.** Slipstream이나 다른 클라우드 모델은 선택한 제공업체로 내용을 보내며, 사이트는 클라우드로 보내진 내용이 기기를 떠난다고 밝힙니다.",
          "README와 시작 가이드 어디에도 원격 측정에 대한 설명이나 `openjet setup`의 내려받기 출처가 없으며, 개인정보 처리방침 페이지도 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "위 내용은 제작자의 설명입니다. PromptQuorum은 OpenJet의 네트워크 트래픽이나 셸 명령 승인 동작을 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도.** 121.2와 60.7 토큰/초는 제작자의 수치이며 재현하지 못했습니다.",
          "**코딩 품질.** 모델에 따라 달라지며, 작업을 실행하지 않았고 사이트의 출력 충실도 탭에는 수치가 없었습니다.",
          "**Windows 엔진.** 릴리스 노트는 Windows 번들을 언급하지만, 다른 곳에서는 24GB 엔진이 Linux로만 안내됩니다.",
          "**원격 측정과 내려받기 출처.** 확인한 페이지에는 기록이 없습니다.",
          "**명령 승인.** 문서는 셸 명령이 승인 후 실행된다고만 하고 세부 내용은 없습니다.",
          "**본사 소재지.** 개인정보 처리방침과 사업자 정보를 찾지 못해 국가를 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격/라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. OpenJet과 나란히 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenJet은 Claude Code와 함께 쓸 수 있습니까?",
            "a": "사이트에 따르면 가능합니다. `openjet serve`가 Anthropic Messages API를 제공하고 `openjet connect`가 Claude Code에 입력할 설정을 출력합니다. PromptQuorum은 테스트하지 않았습니다."
          },
          {
            "q": "OpenJet은 무료입니까?",
            "a": "소프트웨어는 AGPL-3.0 오픈 소스이며 사이트에 따르면 로컬 모델에는 API 구독이 필요 없습니다. 하드웨어는 직접 준비해야 합니다. Slipstream으로 쓰는 클라우드 모델은 제공업체의 구독이나 크레딧이 필요할 수 있고, 대여 GPU는 대여 업체가 청구합니다."
          },
          {
            "q": "Mac이나 Windows PC에서 실행됩니까?",
            "a": "README는 `openjet setup`을 통해 Apple silicon, Windows, CPU 전용 환경을 llama.cpp로 보냅니다. 고속 엔진은 NVIDIA 카드가 있는 Linux용으로 안내됩니다. 두 경로 모두 여기서는 테스트하지 않았습니다."
          },
          {
            "q": "OpenJet은 누가 만듭니까?",
            "a": "저장소는 GitHub 계정 L-Forster 아래 공개되어 있으며, 사이트에는 회사 이름도 연락처도 없고 Discord와 GitHub 링크만 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenJet은 Linux 기기와 24GB NVIDIA 카드가 있고, 로컬 AI 코딩 모델과 에이전트, 다른 코딩 도구용 서버를 하나의 패키지로 쓰고 싶은 개발자에게 맞습니다. 내세운 속도는 제작자가 GPU 한 장으로 잰 값이며, 다른 하드웨어에서는 llama.cpp로 대체되므로 하드웨어를 확인하고 수치는 미확인으로 보십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenJet 웹사이트](https://www.openjet.dev/) — 주장, 하드웨어, 벤치마크 각주, FAQ, 2026년 12월 25일 확인.",
          "[OpenJet 저장소](https://github.com/L-Forster/open-jet) — README, 라이선스, 설치 방법, 2026년 12월 25일 확인.",
          "[Getting started](https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md) — 설치 방식과 승인, 2026년 12월 25일 확인.",
          "[Releases](https://github.com/L-Forster/open-jet/releases) — 2026년 11월 25일의 v0.5.6과 v0.5.5 노트, 2026년 12월 25일 확인.",
          "[PyPI: open-jet](https://pypi.org/project/open-jet/) — 0.5.6 버전, Python 3.10 이상, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode Review](/ko/power-local-llm/opencode-review) — MIT 라이선스의 터미널 코딩 에이전트.",
          "[Aider Review](/ko/power-local-llm/aider-review) — 터미널 페어 프로그래머.",
          "[Crush Review](/ko/power-local-llm/crush-review) — 소스를 열람할 수 있는 라이선스의 터미널 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
