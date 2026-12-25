// Ollaya Review: local server for open decision models (Mert Cobanov)
// Slug: ollaya-review
// Companions: ollama-review, shimmy-review, llm-fw-review
// Sources (all read 2026-12-25, no hands-on testing): ollaya.dev (home, download, docs/faq, docs/cloud, library/laya:multilingual;
// /privacy and /terms returned 404), GitHub ollaya-dev/ollaya (README, docs/api.md, releases, commits, issues),
// huggingface.co/convaiinnovations/laya-multilingual model card (language list).
// Latest release v0.18.0 (2026-10-25); newest commit on main 2026-12-18 -> no stale warning.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://ollaya.dev",
    "nugget": {
      "angle": "the desktop app alone runs models on the CPU",
      "fact": "The download page says the Windows and Linux desktop app on its own runs models on the CPU; an NVIDIA GPU is used only when the command line is installed as well.",
      "sourceUrl": "https://ollaya.dev/download",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Ollaya Review: The Desktop App Alone Runs on CPU",
    "seoTitle": "Ollaya Review: The Desktop App Alone Runs on CPU",
    "intro": "Ollaya is an Apache-2.0 server that runs open “decision models” on your own hardware: you send text plus typed questions and get back answers with probabilities, not generated text. Developer Mert Cobanov created and maintains it. This review uses the [official site](https://ollaya.dev), its docs and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested Ollaya.",
    "metaDescription": "Ollaya’s Windows and Linux desktop app uses your NVIDIA GPU only if the command line is installed too. Also: the Windows app is not code-signed.",
    "twitterDescription": "Ollaya review: local decision models for AI agents. The desktop app alone runs on the CPU.",
    "audience": "Developers who want routing, guardrail or triage decisions from a model on their own machine instead of a hosted API.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya review",
    "targetKeywords": [
      "ollaya review",
      "ollaya decision models",
      "ollaya install",
      "ollaya vs ollama",
      "local decision model server",
      "jev alternative local",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya pulls open decision models by name and serves them from a local daemon for routing, guardrails and triage in AI agents.** **It is not a chat model server, and the fastest setup depends on installing the right package.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Ollaya run locally?",
        "answer": "Yes, according to the project: models run on your own machine or server, behind an API on port 11435. A hosted Ollaya Cloud also exists as a separate closed beta.",
        "bullets": [
          "Desktop app and command line for macOS, Windows and Linux, plus Docker.",
          "Its API follows the format of TypeSafe’s hosted Jev.",
          "The recommended model wants an NVIDIA GPU with 10 GB or more."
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
        "label": "Before You Install Ollaya",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Ollaya?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Ollaya is a local server for small models that answer typed yes/no, choice and score questions about a text."
          },
          {
            "type": "plain-terms",
            "text": "Instead of asking a chat model whether an email is urgent, you ask a small model built for that question and get a number you can act on."
          }
        ],
        "items": [
          "Maintenance: release 0.18.0 is dated 25 October 2026 and the newest commit 18 December 2026; no stale-project warning applies.",
          "Price and licence: free, Apache-2.0; every model keeps its own licence, and some are non-commercial.",
          "Hardware: CPU works for the smaller models; NVIDIA, AMD and Apple GPUs are supported for some or all model types.",
          "Network: model weights are downloaded from their authors’ Hugging Face repositories and checked by sha256.",
          "Maker: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Ollaya. Accuracy and timing figures belong to the project."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Ollaya",
        "content": "**Match the package to your GPU and keep the port private.**",
        "items": [
          "What the home page does not show: per the [download page](https://ollaya.dev/download), the Windows and Linux desktop app on its own runs models on the CPU; for an NVIDIA GPU install the command line as well.",
          "Known limits: Linux needs glibc 2.38 or newer, macOS needs Apple silicon with macOS 14 or newer, and the Windows app is not code-signed yet.",
          "Be careful: the [API docs](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) state there is no authentication by default. The documented Docker command publishes port 11435, so set OLLAYA_API_KEY or bind it to your own machine.",
          "Alternatives: [Ollama](/power-local-llm/ollama-review), [Shimmy](/power-local-llm/shimmy-review) or [llm-fw](/power-local-llm/llm-fw-review).",
          "What this page adds: the GPU, signing and port facts together, plus what differs from Ollama."
        ],
        "note": "Read on 25 December 2026; no hands-on test."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "What Is Ollaya?",
        "content": [
          "**A decision model reads a message, ticket or JSON object with typed questions and returns calibrated probabilities in one pass.** Ollaya borrows the pull, run and serve commands of Ollama but is an independent project.",
          "Per the [FAQ](https://ollaya.dev/docs/faq), Ollama itself has served some decision models since version 0.35. The FAQ says Ollama is several times faster on the same weights, while Ollaya lists more model families and fitted calibration."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Ollaya is available from the download page; the latest release is 0.18.0.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "Option": "Desktop app",
            "How to get it": "[Download page](https://ollaya.dev/download): .dmg for macOS, .exe or .msi for Windows, AppImage, .deb or .rpm for Linux"
          },
          {
            "Option": "Command line",
            "How to get it": "Install script for macOS, Linux and Windows PowerShell"
          },
          {
            "Option": "Docker",
            "How to get it": "ghcr.io/ollaya-dev/ollaya, with CUDA tags"
          },
          {
            "Option": "Price",
            "How to get it": "Free (Apache-2.0)"
          },
          {
            "Option": "Source code",
            "How to get it": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "Option": "Releases",
            "How to get it": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "No privacy policy or terms page was found on the site (both addresses returned “not found”)."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These features come from the README and docs; none has been tested.**"
        ],
        "items": [
          "**Typed questions.** Choice, score and yes/no questions, with a probability for each option.",
          "**Model library.** Families from several authors, including a language router called laya.",
          "**Agent hookup.** An MCP server for tools such as Claude Code and Cursor.",
          "**Compatibility.** The TypeSafe SDK works after you change its base URL, per the project.",
          "**Calibration.** A command refits probabilities on your own labelled examples.",
          "**Languages.** The [Laya multilingual model card](https://huggingface.co/convaiinnovations/laya-multilingual) lists many languages, including German, French, Spanish, Japanese and Korean."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local server, your text stays on the machine according to the project.** Downloads of the program, CUDA libraries and model weights use the network.",
          "Ollaya Cloud is a different thing: per its [documentation](https://ollaya.dev/docs/cloud) it is a closed beta where your state and questions are sent over HTTPS to api.ollaya.dev, with sign-in by email. We found no privacy policy for it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are project statements. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Agent builders** who want tool-approval or routing decisions without calling a large model.",
          "**Teams with sensitive tickets or messages** that should not leave their servers.",
          "**Users of TypeSafe’s Jev** who want to try an open model with the same request format."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** The project’s benchmark figures were not reproduced.",
          "**Model licences.** Licences differ by model; check the one you plan to use before commercial work.",
          "**macOS signing.** The download page does not say whether the macOS app is notarized."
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
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "General model runner that also serves some decision models"
          },
          {
            "App": "[Shimmy](/power-local-llm/shimmy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "OpenAI-compatible server for chat models"
          },
          {
            "App": "[llm-fw](/power-local-llm/llm-fw-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free for noncommercial use",
            "Key difference": "Proxy that screens requests for prompt injection and secrets"
          }
        ],
        "note": "None of these was tested against Ollaya."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Ollaya part of Ollama?",
            "a": "No. The project says it is independent and only borrows the command style."
          },
          {
            "q": "Can it chat like a language model?",
            "a": "No. It returns probabilities for your questions and does not write text."
          },
          {
            "q": "Which model runs without a GPU?",
            "a": "The project suggests laya; its README reports 516 ms for five questions with the multilingual variant on a CPU."
          },
          {
            "q": "Does the server need a password?",
            "a": "Not by default. Setting OLLAYA_API_KEY requires a bearer token on requests."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ollaya suits developers who want small, local decision models behind a simple API and can manage GPU packages and port security themselves. It is young, ships an unsigned Windows app and publishes no privacy policy for its hosted beta, so keep sensitive data on the local server."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollaya website](https://ollaya.dev), [download page](https://ollaya.dev/download) and [FAQ](https://ollaya.dev/docs/faq), read 25 December 2026.",
          "[GitHub repository](https://github.com/ollaya-dev/ollaya) and [API documentation](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Laya multilingual model card](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the general-purpose local model runner.",
          "[Shimmy Review](/power-local-llm/shimmy-review) — a small OpenAI-compatible server.",
          "[llm-fw Review](/power-local-llm/llm-fw-review) — a local request firewall.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Ollaya Review: The Desktop App Alone Runs on CPU",
      "description": "Ollaya’s Windows and Linux desktop app uses your NVIDIA GPU only if the command line is installed too. Also: the Windows app is not code-signed.",
      "url": "https://www.promptquorum.com/power-local-llm/ollaya-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers adding local decision models to AI agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollaya"
        },
        {
          "@type": "Thing",
          "name": "Decision models"
        },
        {
          "@type": "Thing",
          "name": "Local AI agents"
        },
        {
          "@type": "Thing",
          "name": "Guardrails"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ollaya-review"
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
          "name": "Ollaya Review",
          "item": "https://www.promptquorum.com/power-local-llm/ollaya-review"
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
    "title": "Ollaya Test: Die Desktop-App allein nutzt nur die CPU",
    "seoTitle": "Ollaya Test: Die Desktop-App allein nutzt nur die CPU",
    "intro": "Ollaya ist ein Server unter Apache-2.0-Lizenz, der offene „Entscheidungsmodelle“ auf eigener Hardware ausführt: Sie schicken Text mit typisierten Fragen und erhalten Antworten mit Wahrscheinlichkeiten statt erzeugtem Text. Mert Cobanov hat das Projekt gegründet und pflegt es. Grundlage sind die [offizielle Website](https://ollaya.dev), die Dokumentation und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Ollaya weder installiert noch getestet.",
    "metaDescription": "Die Desktop-App von Ollaya für Windows und Linux nutzt die NVIDIA-GPU nur mit installierter Kommandozeile. Zudem ist die Windows-App unsigniert.",
    "twitterDescription": "Ollaya: lokale Entscheidungsmodelle für KI-Agenten. Die Desktop-App allein rechnet auf der CPU.",
    "audience": "Entwickler, die Routing-, Schutz- oder Triage-Entscheidungen von einem Modell auf dem eigenen Rechner statt von einer gehosteten API wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya Test",
    "targetKeywords": [
      "ollaya test",
      "ollaya entscheidungsmodelle",
      "ollaya installieren",
      "ollaya vs ollama",
      "lokaler entscheidungsmodell server",
      "jev alternative lokal",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya lädt offene Entscheidungsmodelle per Name und stellt sie über einen lokalen Dienst für Routing, Schutzregeln und Triage in KI-Agenten bereit.** **Es ist kein Server für Chatmodelle, und für die GPU zählt das richtige Paket.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Ollaya lokal?",
        "answer": "Laut Projekt ja: Die Modelle laufen auf Ihrem Rechner oder Server hinter einer API auf Port 11435. Daneben gibt es Ollaya Cloud als getrennte geschlossene Beta.",
        "bullets": [
          "Desktop-App und Kommandozeile für macOS, Windows und Linux, dazu Docker.",
          "Die API folgt dem Format des gehosteten Jev von TypeSafe.",
          "Das empfohlene Modell braucht eine NVIDIA-GPU mit mindestens 10 GB."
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
        "label": "Bevor Sie Ollaya installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Ollaya?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "label": "Weiterlesen",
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
            "text": "Ollaya ist ein lokaler Server für kleine Modelle, die Ja/Nein-, Auswahl- und Bewertungsfragen zu einem Text beantworten."
          },
          {
            "type": "plain-terms",
            "text": "Statt ein Chatmodell zu fragen, ob eine E-Mail dringend ist, fragen Sie ein kleines Spezialmodell und bekommen eine Zahl, auf die Ihr Programm reagieren kann."
          }
        ],
        "items": [
          "Pflege: Release 0.18.0 vom 25. Oktober 2026, neuester Commit vom 18. Dezember 2026; keine Warnung wegen Inaktivität.",
          "Preis und Lizenz: kostenlos, Apache-2.0; jedes Modell hat eine eigene Lizenz, manche sind nicht kommerziell.",
          "Hardware: Kleinere Modelle laufen auf der CPU; NVIDIA-, AMD- und Apple-GPUs werden je nach Modelltyp unterstützt.",
          "Netzwerk: Gewichte kommen aus den Hugging-Face-Repositorys der Autoren und werden per sha256 geprüft.",
          "Entwickler: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Ollaya nicht installiert oder gemessen. Genauigkeits- und Zeitangaben stammen vom Projekt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Ollaya installieren",
        "content": "**Wählen Sie das passende Paket zur GPU und halten Sie den Port privat.**",
        "items": [
          "Was die Startseite nicht zeigt: Laut [Download-Seite](https://ollaya.dev/download) rechnet die Desktop-App für Windows und Linux allein auf der CPU; für eine NVIDIA-GPU muss zusätzlich die Kommandozeile installiert sein.",
          "Bekannte Grenzen: Linux braucht glibc 2.38 oder neuer, macOS einen Apple-Silicon-Mac ab macOS 14, und die Windows-App ist noch nicht code-signiert.",
          "Vorsicht: Laut [API-Dokumentation](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) gibt es standardmäßig keine Authentifizierung. Der dokumentierte Docker-Befehl veröffentlicht Port 11435; setzen Sie OLLAYA_API_KEY oder binden Sie ihn an den eigenen Rechner.",
          "Alternativen: [Ollama](/de/power-local-llm/ollama-review), [Shimmy](/de/power-local-llm/shimmy-review) oder [llm-fw](/de/power-local-llm/llm-fw-review).",
          "Was diese Seite ergänzt: GPU-, Signatur- und Port-Fakten an einer Stelle und die Unterschiede zu Ollama."
        ],
        "note": "Gelesen am 25. Dezember 2026; kein eigener Test."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "Was ist Ollaya?",
        "content": [
          "**Ein Entscheidungsmodell liest eine Nachricht, ein Ticket oder ein JSON-Objekt mit typisierten Fragen und liefert in einem Durchlauf kalibrierte Wahrscheinlichkeiten.** Ollaya übernimmt die Befehle pull, run und serve von Ollama, ist aber ein unabhängiges Projekt.",
          "Laut [FAQ](https://ollaya.dev/docs/faq) bedient Ollama seit Version 0.35 selbst einige Entscheidungsmodelle. Dort heißt es, Ollama sei mit denselben Gewichten mehrfach schneller, während Ollaya mehr Modellfamilien und angepasste Kalibrierung biete."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Ollaya gibt es über die Download-Seite; die neueste Version ist 0.18.0.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "Option": "Desktop-App",
            "So erhalten Sie es": "[Download-Seite](https://ollaya.dev/download): .dmg für macOS, .exe oder .msi für Windows, AppImage, .deb oder .rpm für Linux"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "Installationsskript für macOS, Linux und Windows PowerShell"
          },
          {
            "Option": "Docker",
            "So erhalten Sie es": "ghcr.io/ollaya-dev/ollaya, mit CUDA-Tags"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos (Apache-2.0)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "Option": "Releases",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "Eine Datenschutzerklärung oder Nutzungsbedingungen fanden wir auf der Website nicht (beide Adressen meldeten „nicht gefunden“)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Diese Funktionen stammen aus README und Dokumentation; keine wurde getestet.**"
        ],
        "items": [
          "**Typisierte Fragen.** Auswahl-, Bewertungs- und Ja/Nein-Fragen mit Wahrscheinlichkeit je Option.",
          "**Modellbibliothek.** Familien verschiedener Autoren, darunter der Sprachrouter laya.",
          "**Agentenanbindung.** Ein MCP-Server für Werkzeuge wie Claude Code und Cursor.",
          "**Kompatibilität.** Laut Projekt funktioniert das TypeSafe-SDK nach Änderung der Basis-URL.",
          "**Kalibrierung.** Ein Befehl passt Wahrscheinlichkeiten an eigene gelabelte Beispiele an.",
          "**Sprachen.** Die [Modellkarte von Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual) nennt viele Sprachen, darunter Deutsch."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Beim lokalen Server bleibt Ihr Text laut Projekt auf dem Rechner.** Das Herunterladen von Programm, CUDA-Bibliotheken und Modellgewichten nutzt das Netz.",
          "Ollaya Cloud ist etwas anderes: Laut [Dokumentation](https://ollaya.dev/docs/cloud) ist es eine geschlossene Beta, bei der Zustand und Fragen per HTTPS an api.ollaya.dev gehen, mit Anmeldung per E-Mail. Eine Datenschutzerklärung dafür fanden wir nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat weder den Netzverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler von Agenten**, die Werkzeugfreigaben oder Routing ohne großes Modell entscheiden wollen.",
          "**Teams mit sensiblen Tickets oder Nachrichten**, die die eigenen Server nicht verlassen sollen.",
          "**Nutzer von TypeSafes Jev**, die ein offenes Modell mit gleichem Anfrageformat ausprobieren wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Die Benchmark-Zahlen des Projekts wurden nicht nachgestellt.",
          "**Modelllizenzen.** Sie unterscheiden sich je Modell; prüfen Sie vor kommerzieller Nutzung die des gewählten Modells.",
          "**macOS-Signatur.** Die Download-Seite sagt nicht, ob die macOS-App notarisiert ist."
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
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Allgemeiner Modellrunner, bedient auch einige Entscheidungsmodelle"
          },
          {
            "App": "[Shimmy](/de/power-local-llm/shimmy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "OpenAI-kompatibler Server für Chatmodelle"
          },
          {
            "App": "[llm-fw](/de/power-local-llm/llm-fw-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Für nichtkommerzielle Nutzung kostenlos",
            "Wichtigster Unterschied": "Proxy, der Anfragen auf Prompt Injection und Geheimnisse prüft"
          }
        ],
        "note": "Keine davon wurde gegen Ollaya getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Gehört Ollaya zu Ollama?",
            "a": "Nein. Laut Projekt ist es unabhängig und übernimmt nur den Befehlsstil."
          },
          {
            "q": "Kann es wie ein Sprachmodell chatten?",
            "a": "Nein. Es liefert Wahrscheinlichkeiten zu Ihren Fragen und schreibt keinen Text."
          },
          {
            "q": "Welches Modell läuft ohne GPU?",
            "a": "Das Projekt empfiehlt laya; laut README braucht die mehrsprachige Variante 516 ms für fünf Fragen auf der CPU."
          },
          {
            "q": "Braucht der Server ein Passwort?",
            "a": "Standardmäßig nicht. Mit OLLAYA_API_KEY verlangt er ein Bearer-Token."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Ollaya passt zu Entwicklern, die kleine lokale Entscheidungsmodelle hinter einer einfachen API wollen und GPU-Pakete und Portschutz selbst verwalten. Das Projekt ist jung, die Windows-App unsigniert, und für die gehostete Beta fand sich keine Datenschutzerklärung; sensible Daten gehören auf den lokalen Server."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://ollaya.dev), [Download-Seite](https://ollaya.dev/download) und [FAQ](https://ollaya.dev/docs/faq), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/ollaya-dev/ollaya) und [API-Dokumentation](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Modellkarte Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Ollama Test](/de/power-local-llm/ollama-review) — der allgemeine lokale Modellrunner.",
          "[Shimmy Test](/de/power-local-llm/shimmy-review) — ein kleiner OpenAI-kompatibler Server.",
          "[llm-fw Test](/de/power-local-llm/llm-fw-review) — eine lokale Firewall für Anfragen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle erfassten Werkzeuge für lokale KI."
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
    "title": "Ollaya : l’application de bureau seule tourne sur CPU",
    "seoTitle": "Ollaya : l’application de bureau seule tourne sur CPU",
    "intro": "Ollaya est un serveur sous licence Apache-2.0 qui exécute des « modèles de décision » ouverts sur votre matériel : vous envoyez un texte et des questions typées, et recevez des réponses avec des probabilités, sans texte généré. Mert Cobanov l’a créé et le maintient. Cet article s’appuie sur le [site officiel](https://ollaya.dev), sa documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ollaya.",
    "metaDescription": "L’application de bureau Ollaya (Windows, Linux) n’utilise le GPU NVIDIA qu’avec la ligne de commande installée. L’application Windows n’est pas signée.",
    "twitterDescription": "Ollaya : modèles de décision locaux pour agents IA. L’application de bureau seule tourne sur le processeur.",
    "audience": "Les développeurs qui veulent des décisions de routage, de garde-fou ou de tri sur leur propre machine plutôt que via une API hébergée.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya avis",
    "targetKeywords": [
      "ollaya avis",
      "ollaya modèles de décision",
      "installer ollaya",
      "ollaya vs ollama",
      "serveur local de modèles de décision",
      "alternative locale à jev",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya télécharge des modèles de décision ouverts par leur nom et les sert via un démon local pour le routage, les garde-fous et le tri dans des agents IA.** **Ce n’est pas un serveur de chat, et le GPU dépend du bon paquet.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Ollaya fonctionne-t-il en local ?",
        "answer": "Oui selon le projet : les modèles tournent sur votre machine ou serveur, derrière une API sur le port 11435. Ollaya Cloud existe à part, en bêta fermée.",
        "bullets": [
          "Application de bureau et ligne de commande pour macOS, Windows et Linux, plus Docker.",
          "Son API reprend le format du Jev hébergé de TypeSafe.",
          "Le modèle recommandé demande un GPU NVIDIA de 10 GB ou plus."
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
        "label": "Avant d’installer Ollaya",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Ollaya ?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
        "label": "Lectures associées",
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
            "text": "Ollaya est un serveur local pour de petits modèles qui répondent à des questions oui/non, à choix ou à note sur un texte."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de demander à un modèle de chat si un e-mail est urgent, vous interrogez un petit modèle spécialisé et obtenez un nombre exploitable."
          }
        ],
        "items": [
          "Entretien : version 0.18.0 du 25 octobre 2026 et dernier commit du 18 décembre 2026 ; aucune alerte d’inactivité.",
          "Prix et licence : gratuit, Apache-2.0 ; chaque modèle garde sa licence, certaines non commerciales.",
          "Matériel : les petits modèles tournent sur CPU ; les GPU NVIDIA, AMD et Apple sont pris en charge selon le type de modèle.",
          "Réseau : les poids viennent des dépôts Hugging Face de leurs auteurs et sont vérifiés par sha256.",
          "Auteur : Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni mesuré Ollaya. Les chiffres de précision et de temps sont ceux du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Ollaya",
        "content": "**Choisissez le paquet adapté à votre GPU et gardez le port privé.**",
        "items": [
          "Ce que la page d’accueil ne montre pas : selon la [page de téléchargement](https://ollaya.dev/download), l’application de bureau Windows et Linux seule calcule sur le processeur ; pour un GPU NVIDIA, installez aussi la ligne de commande.",
          "Limites connues : Linux exige glibc 2.38 ou plus, macOS un Mac Apple silicon sous macOS 14 ou plus, et l’application Windows n’est pas encore signée.",
          "Prudence : la [documentation de l’API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) indique qu’il n’y a pas d’authentification par défaut. La commande Docker documentée publie le port 11435 : définissez OLLAYA_API_KEY ou liez-le à votre machine.",
          "Alternatives : [Ollama](/fr/power-local-llm/ollama-review), [Shimmy](/fr/power-local-llm/shimmy-review) ou [llm-fw](/fr/power-local-llm/llm-fw-review).",
          "Ce que cette page ajoute : GPU, signature et port réunis, et les différences avec Ollama."
        ],
        "note": "Lu le 25 décembre 2026 ; pas de test de notre part."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "Qu’est-ce que Ollaya ?",
        "content": [
          "**Un modèle de décision lit un message, un ticket ou un objet JSON avec des questions typées et renvoie des probabilités calibrées en une seule passe.** Ollaya reprend les commandes pull, run et serve d’Ollama mais reste un projet indépendant.",
          "D’après la [FAQ](https://ollaya.dev/docs/faq), Ollama sert lui-même certains modèles de décision depuis la version 0.35. Elle précise qu’Ollama est plusieurs fois plus rapide à poids égaux, tandis qu’Ollaya propose plus de familles et une calibration ajustée."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Ollaya s’obtient sur la page de téléchargement ; la dernière version est 0.18.0.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "Option": "Application de bureau",
            "Comment l’obtenir": "[Page de téléchargement](https://ollaya.dev/download) : .dmg (macOS), .exe ou .msi (Windows), AppImage, .deb ou .rpm (Linux)"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "Script d’installation pour macOS, Linux et Windows PowerShell"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "ghcr.io/ollaya-dev/ollaya, avec tags CUDA"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit (Apache-2.0)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "Option": "Versions",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "Nous n’avons trouvé ni politique de confidentialité ni conditions sur le site (les deux adresses renvoient « introuvable »)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent du README et de la documentation ; aucune n’a été testée.**"
        ],
        "items": [
          "**Questions typées.** Choix, note et oui/non, avec une probabilité par option.",
          "**Bibliothèque de modèles.** Des familles de plusieurs auteurs, dont le routeur de langue laya.",
          "**Lien avec les agents.** Un serveur MCP pour des outils comme Claude Code et Cursor.",
          "**Compatibilité.** Selon le projet, le SDK TypeSafe fonctionne après changement de l’URL de base.",
          "**Calibration.** Une commande réajuste les probabilités sur vos exemples annotés.",
          "**Langues.** La [fiche du modèle Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual) cite de nombreuses langues, dont le français."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un serveur local, votre texte reste sur la machine selon le projet.** Le téléchargement du programme, des bibliothèques CUDA et des poids passe par le réseau.",
          "Ollaya Cloud est autre chose : selon sa [documentation](https://ollaya.dev/docs/cloud), c’est une bêta fermée où l’état et les questions sont envoyés en HTTPS à api.ollaya.dev, avec connexion par e-mail. Nous n’avons pas trouvé de politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a ni inspecté le trafic ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les créateurs d’agents** qui veulent autoriser des outils ou router sans grand modèle.",
          "**Les équipes aux tickets ou messages sensibles** qui ne doivent pas quitter leurs serveurs.",
          "**Les utilisateurs de Jev de TypeSafe** qui veulent essayer un modèle ouvert au même format."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Les chiffres du benchmark du projet n’ont pas été reproduits.",
          "**Licences des modèles.** Elles varient ; vérifiez celle du modèle avant tout usage commercial.",
          "**Signature macOS.** La page de téléchargement ne dit pas si l’application macOS est notariée."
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
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lanceur de modèles généraliste, sert aussi des modèles de décision"
          },
          {
            "Application": "[Shimmy](/fr/power-local-llm/shimmy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Serveur compatible OpenAI pour modèles de chat"
          },
          {
            "Application": "[llm-fw](/fr/power-local-llm/llm-fw-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit en usage non commercial",
            "Différence principale": "Proxy qui filtre les injections de prompt et les secrets"
          }
        ],
        "note": "Aucun n’a été comparé à Ollaya par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Ollaya fait-il partie d’Ollama ?",
            "a": "Non. Le projet se dit indépendant et n’en reprend que le style de commandes."
          },
          {
            "q": "Peut-il discuter comme un modèle de langage ?",
            "a": "Non. Il renvoie des probabilités pour vos questions et n’écrit pas de texte."
          },
          {
            "q": "Quel modèle tourne sans GPU ?",
            "a": "Le projet conseille laya ; son README indique 516 ms pour cinq questions avec la variante multilingue sur CPU."
          },
          {
            "q": "Le serveur demande-t-il un mot de passe ?",
            "a": "Pas par défaut. Avec OLLAYA_API_KEY, un jeton Bearer est exigé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ollaya convient aux développeurs qui veulent de petits modèles de décision locaux derrière une API simple et gèrent eux-mêmes paquets GPU et sécurité du port. Le projet est jeune, l’application Windows non signée et la bêta hébergée sans politique de confidentialité trouvée : gardez les données sensibles en local."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site](https://ollaya.dev), [page de téléchargement](https://ollaya.dev/download) et [FAQ](https://ollaya.dev/docs/faq), lus le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/ollaya-dev/ollaya) et [documentation de l’API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Fiche du modèle Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — le lanceur local généraliste.",
          "[Test de Shimmy](/fr/power-local-llm/shimmy-review) — un petit serveur compatible OpenAI.",
          "[Test de llm-fw](/fr/power-local-llm/llm-fw-review) — un pare-feu local pour les requêtes.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Ollaya: la app de escritorio por sí sola usa la CPU",
    "seoTitle": "Ollaya: la app de escritorio por sí sola usa la CPU",
    "intro": "Ollaya es un servidor con licencia Apache-2.0 que ejecuta «modelos de decisión» abiertos en tu propio hardware: envías un texto con preguntas tipadas y recibes respuestas con probabilidades, no texto generado. Lo creó y mantiene Mert Cobanov. Este análisis usa el [sitio oficial](https://ollaya.dev), su documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Ollaya.",
    "metaDescription": "La app de escritorio de Ollaya (Windows y Linux) solo usa la GPU NVIDIA si instalas también la línea de comandos. La app de Windows no está firmada.",
    "twitterDescription": "Ollaya: modelos de decisión locales para agentes de IA. La app de escritorio por sí sola usa la CPU.",
    "audience": "Desarrolladores que quieren decisiones de enrutado, protección o triaje en su propio equipo en vez de una API alojada.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya análisis",
    "targetKeywords": [
      "ollaya análisis",
      "ollaya modelos de decisión",
      "instalar ollaya",
      "ollaya vs ollama",
      "servidor local de modelos de decisión",
      "alternativa local a jev",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya descarga modelos de decisión abiertos por su nombre y los sirve desde un demonio local para enrutado, protección y triaje en agentes de IA.** **No es un servidor de chat, y la GPU depende de instalar el paquete correcto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Ollaya en local?",
        "answer": "Sí, según el proyecto: los modelos se ejecutan en tu equipo o servidor, tras una API en el puerto 11435. Aparte existe Ollaya Cloud, en beta cerrada.",
        "bullets": [
          "App de escritorio y línea de comandos para macOS, Windows y Linux, y Docker.",
          "Su API sigue el formato del Jev alojado de TypeSafe.",
          "El modelo recomendado pide una GPU NVIDIA de 10 GB o más."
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
        "label": "Antes de instalar Ollaya",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Ollaya?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas en las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Ollaya es un servidor local para modelos pequeños que responden preguntas de sí/no, de opción o de puntuación sobre un texto."
          },
          {
            "type": "plain-terms",
            "text": "En lugar de preguntar a un modelo de chat si un correo es urgente, preguntas a un modelo pequeño especializado y obtienes un número con el que actuar."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.18.0 es del 25 de octubre de 2026 y el último commit del 18 de diciembre de 2026; no hay aviso de inactividad.",
          "Precio y licencia: gratis, Apache-2.0; cada modelo tiene su licencia y algunas no son comerciales.",
          "Hardware: los modelos pequeños funcionan con CPU; hay soporte de GPU NVIDIA, AMD y Apple según el tipo de modelo.",
          "Red: los pesos se bajan de los repositorios de Hugging Face de sus autores y se comprueban con sha256.",
          "Autor: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni medido Ollaya. Las cifras de precisión y tiempo son del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Ollaya",
        "content": "**Elige el paquete según tu GPU y mantén el puerto privado.**",
        "items": [
          "Lo que no muestra la portada: según la [página de descargas](https://ollaya.dev/download), la app de escritorio de Windows y Linux por sí sola calcula con la CPU; para una GPU NVIDIA instala también la línea de comandos.",
          "Límites conocidos: Linux exige glibc 2.38 o posterior, macOS un Mac con Apple silicon y macOS 14 o posterior, y la app de Windows aún no está firmada.",
          "Cuidado: la [documentación de la API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) indica que por defecto no hay autenticación. El comando de Docker documentado publica el puerto 11435: define OLLAYA_API_KEY o limítalo a tu equipo.",
          "Alternativas: [Ollama](/es/power-local-llm/ollama-review), [Shimmy](/es/power-local-llm/shimmy-review) o [llm-fw](/es/power-local-llm/llm-fw-review).",
          "Lo que añade esta página: GPU, firma y puerto juntos, y las diferencias con Ollama."
        ],
        "note": "Leído el 25 de diciembre de 2026; sin prueba propia."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "¿Qué es Ollaya?",
        "content": [
          "**Un modelo de decisión lee un mensaje, un ticket o un objeto JSON con preguntas tipadas y devuelve probabilidades calibradas en una sola pasada.** Ollaya toma los comandos pull, run y serve de Ollama, pero es un proyecto independiente.",
          "Según las [preguntas frecuentes](https://ollaya.dev/docs/faq), Ollama sirve algunos modelos de decisión desde la versión 0.35. Allí se indica que Ollama es varias veces más rápido con los mismos pesos, y que Ollaya ofrece más familias y calibración ajustada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Ollaya se obtiene en la página de descargas; la última versión es la 0.18.0.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "Opción": "App de escritorio",
            "Cómo conseguirlo": "[Página de descargas](https://ollaya.dev/download): .dmg (macOS), .exe o .msi (Windows), AppImage, .deb o .rpm (Linux)"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "Script de instalación para macOS, Linux y Windows PowerShell"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "ghcr.io/ollaya-dev/ollaya, con etiquetas CUDA"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis (Apache-2.0)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "Opción": "Versiones",
            "Cómo conseguirlo": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "No encontramos política de privacidad ni términos en el sitio (ambas direcciones devuelven «no encontrado»)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas en las fuentes",
        "content": [
          "**Estas funciones proceden del README y la documentación; ninguna se ha probado.**"
        ],
        "items": [
          "**Preguntas tipadas.** Opción, puntuación y sí/no, con una probabilidad por opción.",
          "**Biblioteca de modelos.** Familias de varios autores, entre ellas el enrutador de idiomas laya.",
          "**Conexión con agentes.** Un servidor MCP para herramientas como Claude Code y Cursor.",
          "**Compatibilidad.** Según el proyecto, el SDK de TypeSafe funciona al cambiar la URL base.",
          "**Calibración.** Un comando reajusta las probabilidades con tus ejemplos etiquetados.",
          "**Idiomas.** La [ficha del modelo Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual) incluye muchos idiomas, entre ellos el español."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un servidor local, tu texto se queda en el equipo según el proyecto.** La descarga del programa, las bibliotecas CUDA y los pesos usa la red.",
          "Ollaya Cloud es otra cosa: según su [documentación](https://ollaya.dev/docs/cloud), es una beta cerrada en la que el estado y las preguntas se envían por HTTPS a api.ollaya.dev, con acceso por correo. No encontramos política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico ni auditado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes crean agentes** y quieren aprobar herramientas o enrutar sin un modelo grande.",
          "**Equipos con tickets o mensajes sensibles** que no deben salir de sus servidores.",
          "**Usuarios de Jev de TypeSafe** que quieren probar un modelo abierto con el mismo formato."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** No se han reproducido las cifras del benchmark del proyecto.",
          "**Licencias de modelos.** Varían; revisa la del modelo antes de usarlo comercialmente.",
          "**Firma en macOS.** La página de descargas no dice si la app de macOS está notarizada."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Ejecutor de modelos general que también sirve modelos de decisión"
          },
          {
            "App": "[Shimmy](/es/power-local-llm/shimmy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Servidor compatible con OpenAI para modelos de chat"
          },
          {
            "App": "[llm-fw](/es/power-local-llm/llm-fw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis para uso no comercial",
            "Diferencia principal": "Proxy que filtra inyecciones de prompt y secretos"
          }
        ],
        "note": "Ninguno se ha probado frente a Ollaya."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Ollaya es parte de Ollama?",
            "a": "No. El proyecto se declara independiente y solo adopta el estilo de comandos."
          },
          {
            "q": "¿Puede conversar como un modelo de lenguaje?",
            "a": "No. Devuelve probabilidades para tus preguntas y no escribe texto."
          },
          {
            "q": "¿Qué modelo funciona sin GPU?",
            "a": "El proyecto sugiere laya; su README indica 516 ms para cinco preguntas con la variante multilingüe en CPU."
          },
          {
            "q": "¿El servidor pide contraseña?",
            "a": "Por defecto no. Con OLLAYA_API_KEY exige un token Bearer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Ollaya encaja con desarrolladores que quieren modelos de decisión pequeños y locales tras una API sencilla y gestionan los paquetes de GPU y la seguridad del puerto. Es joven, la app de Windows no está firmada y no hallamos política de privacidad de la beta alojada: deja los datos sensibles en local."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio](https://ollaya.dev), [descargas](https://ollaya.dev/download) y [preguntas frecuentes](https://ollaya.dev/docs/faq), leídos el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/ollaya-dev/ollaya) y [documentación de la API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Ficha del modelo Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — el ejecutor local general.",
          "[Análisis de Shimmy](/es/power-local-llm/shimmy-review) — un servidor pequeño compatible con OpenAI.",
          "[Análisis de llm-fw](/es/power-local-llm/llm-fw-review) — un cortafuegos local de peticiones.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Ollaya: o app de desktop sozinho usa apenas a CPU",
    "seoTitle": "Ollaya: o app de desktop sozinho usa apenas a CPU",
    "intro": "O Ollaya é um servidor com licença Apache-2.0 que executa “modelos de decisão” abertos no seu hardware: você envia um texto com perguntas tipadas e recebe respostas com probabilidades, não texto gerado. Mert Cobanov criou e mantém o projeto. Esta análise usa o [site oficial](https://ollaya.dev), a documentação e o repositório no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ollaya.",
    "metaDescription": "O app de desktop do Ollaya (Windows e Linux) só usa a GPU NVIDIA se a linha de comando também estiver instalada. O app do Windows não é assinado.",
    "twitterDescription": "Ollaya: modelos de decisão locais para agentes de IA. O app de desktop sozinho usa a CPU.",
    "audience": "Desenvolvedores que querem decisões de roteamento, proteção ou triagem na própria máquina em vez de uma API hospedada.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya análise",
    "targetKeywords": [
      "ollaya análise",
      "ollaya modelos de decisão",
      "instalar ollaya",
      "ollaya vs ollama",
      "servidor local de modelos de decisão",
      "alternativa local ao jev",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**O Ollaya baixa modelos de decisão abertos pelo nome e os serve por um daemon local para roteamento, proteção e triagem em agentes de IA.** **Não é um servidor de chat, e a GPU depende do pacote certo.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Ollaya roda localmente?",
        "answer": "Sim, segundo o projeto: os modelos rodam no seu computador ou servidor, por uma API na porta 11435. O Ollaya Cloud existe à parte, em beta fechada.",
        "bullets": [
          "App de desktop e linha de comando para macOS, Windows e Linux, além de Docker.",
          "A API segue o formato do Jev hospedado da TypeSafe.",
          "O modelo recomendado pede GPU NVIDIA com 10 GB ou mais."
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
        "label": "Antes de instalar o Ollaya",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Ollaya?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O Ollaya é um servidor local para modelos pequenos que respondem perguntas de sim/não, múltipla escolha ou nota sobre um texto."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de perguntar a um modelo de chat se um e-mail é urgente, você pergunta a um modelo pequeno especializado e recebe um número para agir."
          }
        ],
        "items": [
          "Manutenção: a versão 0.18.0 é de 25 de outubro de 2026 e o commit mais recente de 18 de dezembro de 2026; sem alerta de projeto parado.",
          "Preço e licença: grátis, Apache-2.0; cada modelo tem sua licença, algumas não comerciais.",
          "Hardware: modelos menores rodam na CPU; há suporte a GPUs NVIDIA, AMD e Apple conforme o tipo de modelo.",
          "Rede: os pesos vêm dos repositórios Hugging Face dos autores e são verificados por sha256.",
          "Autor: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou nem mediu o Ollaya. Os números de precisão e tempo são do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Ollaya",
        "content": "**Escolha o pacote de acordo com a GPU e mantenha a porta privada.**",
        "items": [
          "O que a página inicial não mostra: segundo a [página de download](https://ollaya.dev/download), o app de desktop para Windows e Linux sozinho calcula na CPU; para uma GPU NVIDIA, instale também a linha de comando.",
          "Limites conhecidos: o Linux exige glibc 2.38 ou superior, o macOS um Mac com Apple silicon e macOS 14 ou superior, e o app do Windows ainda não é assinado.",
          "Atenção: a [documentação da API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) informa que não há autenticação por padrão. O comando Docker documentado publica a porta 11435: defina OLLAYA_API_KEY ou limite-a ao seu computador.",
          "Alternativas: [Ollama](/pt/power-local-llm/ollama-review), [Shimmy](/pt/power-local-llm/shimmy-review) ou [llm-fw](/pt/power-local-llm/llm-fw-review).",
          "O que esta página acrescenta: GPU, assinatura e porta juntos, além das diferenças para o Ollama."
        ],
        "note": "Lido em 25 de dezembro de 2026; sem teste próprio."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "O que é o Ollaya?",
        "content": [
          "**Um modelo de decisão lê uma mensagem, um ticket ou um objeto JSON com perguntas tipadas e devolve probabilidades calibradas em uma única passagem.** O Ollaya usa os comandos pull, run e serve do Ollama, mas é um projeto independente.",
          "Segundo o [FAQ](https://ollaya.dev/docs/faq), o próprio Ollama serve alguns modelos de decisão desde a versão 0.35. O texto diz que o Ollama é várias vezes mais rápido com os mesmos pesos, e o Ollaya oferece mais famílias e calibração ajustada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Ollaya está na página de download; a versão mais recente é a 0.18.0.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "Opção": "App de desktop",
            "Como obter": "[Página de download](https://ollaya.dev/download): .dmg (macOS), .exe ou .msi (Windows), AppImage, .deb ou .rpm (Linux)"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "Script de instalação para macOS, Linux e Windows PowerShell"
          },
          {
            "Opção": "Docker",
            "Como obter": "ghcr.io/ollaya-dev/ollaya, com tags CUDA"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis (Apache-2.0)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "Opção": "Versões",
            "Como obter": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "Não encontramos política de privacidade nem termos no site (os dois endereços retornam “não encontrado”)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estes recursos vêm do README e da documentação; nenhum foi testado.**"
        ],
        "items": [
          "**Perguntas tipadas.** Escolha, nota e sim/não, com probabilidade por opção.",
          "**Biblioteca de modelos.** Famílias de vários autores, incluindo o roteador de idiomas laya.",
          "**Ligação com agentes.** Um servidor MCP para ferramentas como Claude Code e Cursor.",
          "**Compatibilidade.** Segundo o projeto, o SDK da TypeSafe funciona ao trocar a URL base.",
          "**Calibração.** Um comando reajusta as probabilidades com seus exemplos rotulados.",
          "**Idiomas.** O [cartão do modelo Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual) lista muitos idiomas, incluindo o português."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com o servidor local, o texto fica no computador, segundo o projeto.** Baixar o programa, as bibliotecas CUDA e os pesos usa a rede.",
          "O Ollaya Cloud é outra coisa: segundo a [documentação](https://ollaya.dev/docs/cloud), é uma beta fechada em que o estado e as perguntas vão por HTTPS para api.ollaya.dev, com login por e-mail. Não encontramos política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o tráfego nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem cria agentes** e quer aprovar ferramentas ou rotear sem um modelo grande.",
          "**Equipes com tickets ou mensagens sensíveis** que não devem sair dos servidores.",
          "**Usuários do Jev da TypeSafe** que querem testar um modelo aberto no mesmo formato."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** Os números do benchmark do projeto não foram reproduzidos.",
          "**Licenças dos modelos.** Elas variam; confira a do modelo antes de uso comercial.",
          "**Assinatura no macOS.** A página de download não diz se o app é notarizado."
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
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Executor de modelos geral que também serve modelos de decisão"
          },
          {
            "App": "[Shimmy](/pt/power-local-llm/shimmy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Servidor compatível com OpenAI para modelos de chat"
          },
          {
            "App": "[llm-fw](/pt/power-local-llm/llm-fw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis para uso não comercial",
            "Principal diferença": "Proxy que filtra injeção de prompt e segredos"
          }
        ],
        "note": "Nenhum foi testado contra o Ollaya."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Ollaya faz parte do Ollama?",
            "a": "Não. O projeto se declara independente e só adota o estilo de comandos."
          },
          {
            "q": "Ele conversa como um modelo de linguagem?",
            "a": "Não. Ele devolve probabilidades para as perguntas e não escreve texto."
          },
          {
            "q": "Qual modelo roda sem GPU?",
            "a": "O projeto sugere o laya; o README cita 516 ms para cinco perguntas com a variante multilíngue na CPU."
          },
          {
            "q": "O servidor pede senha?",
            "a": "Não por padrão. Com OLLAYA_API_KEY ele exige um token Bearer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Ollaya serve a desenvolvedores que querem modelos de decisão pequenos e locais por uma API simples e cuidam dos pacotes de GPU e da porta. É um projeto jovem, o app do Windows não é assinado e não achamos política de privacidade da beta hospedada: mantenha dados sensíveis no servidor local."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://ollaya.dev), [download](https://ollaya.dev/download) e [FAQ](https://ollaya.dev/docs/faq), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/ollaya-dev/ollaya) e [documentação da API](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Cartão do modelo Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o executor local geral.",
          "[Análise do Shimmy](/pt/power-local-llm/shimmy-review) — um servidor pequeno compatível com OpenAI.",
          "[Análise do llm-fw](/pt/power-local-llm/llm-fw-review) — um firewall local de requisições.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Ollayaレビュー：デスクトップ版単体はCPU実行",
    "seoTitle": "Ollayaレビュー：デスクトップ版単体はCPU実行",
    "intro": "Ollayaは、オープンな「判断モデル」を手元のハードウェアで動かすApache-2.0のサーバーです。文章と型を指定した質問を送ると、生成文ではなく確率付きの答えが返ります。開発・保守はMert Cobanov氏です。本記事は[公式サイト](https://ollaya.dev)、ドキュメント、GitHubリポジトリを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Ollayaのデスクトップアプリ（Windows・Linux）は単体ではCPUで動き、NVIDIA GPUを使うにはコマンドライン版の併用が必要です。Windows版は未署名です。導入前の注意点を整理します。",
    "twitterDescription": "Ollaya：AIエージェント向けのローカル判断モデル。デスクトップ版単体はCPUで動きます。",
    "audience": "振り分けや安全確認、優先度判定を、クラウドAPIではなく自分のマシンで行いたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya レビュー",
    "targetKeywords": [
      "ollaya レビュー",
      "ollaya 判断モデル",
      "ollaya インストール",
      "ollaya ollama 違い",
      "ローカル 判断モデル サーバー",
      "jev 代替 ローカル",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollayaは名前を指定してオープンな判断モデルを取得し、AIエージェントの振り分け・ガードレール・一次仕分けのためにローカル常駐プロセスで提供します。** **チャット用サーバーではなく、GPUを使うには正しいパッケージが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Ollayaはローカルで動きますか？",
        "answer": "開発元によると、モデルは手元のマシンやサーバーで動き、ポート11435のAPIで利用します。別にOllaya Cloudがクローズドベータで提供されています。",
        "bullets": [
          "macOS、Windows、Linux向けのデスクトップ版とコマンドライン版、Docker。",
          "APIはTypeSafeのホスト型Jevの形式に準拠。",
          "推奨モデルは10 GB以上のNVIDIA GPUが必要。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Ollayaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollayaとは",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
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
        "label": "まとめ",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "Ollayaは、文章に対するはい・いいえ、選択、採点の質問に答える小型モデルをローカルで動かすサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "メールが緊急かをチャットモデルに聞く代わりに、専用の小型モデルに聞いて、プログラムが使える数値を受け取ります。"
          }
        ],
        "items": [
          "更新状況：0.18.0は2026年10月25日、最新コミットは2026年12月18日で、放置の警告はありません。",
          "価格とライセンス：無料、Apache-2.0。モデルごとに別ライセンスで、非商用のものもあります。",
          "ハードウェア：小型モデルはCPUで動作。NVIDIA、AMD、AppleのGPUはモデルの種類に応じて対応します。",
          "通信：重みは各作者のHugging Faceから取得し、sha256で検証します。",
          "開発者：Mert Cobanov氏。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOllayaをインストールも計測もしていません。精度と処理時間の数値は開発元のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ollayaをインストールする前に",
        "content": "**GPUに合うパッケージを選び、ポートは外部に公開しないでください。**",
        "items": [
          "トップページでは分かりにくい点：[ダウンロードページ](https://ollaya.dev/download)によると、WindowsとLinuxのデスクトップ版は単体ではCPUで計算します。NVIDIA GPUを使うにはコマンドライン版も入れてください。",
          "制限：Linuxはglibc 2.38以降、macOSはApple SiliconとmacOS 14以降が必要で、Windows版はまだコード署名がありません。",
          "注意：[APIドキュメント](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md)によると初期状態では認証がありません。案内されているDockerコマンドはポート11435を公開するため、OLLAYA_API_KEYを設定するか自分のマシンに限定してください。",
          "代替候補：[Ollama](/ja/power-local-llm/ollama-review)、[Shimmy](/ja/power-local-llm/shimmy-review)、[llm-fw](/ja/power-local-llm/llm-fw-review)。",
          "本ページの内容：GPU、署名、ポートの注意点とOllamaとの違い。"
        ],
        "note": "2026年12月25日に確認。実機テストはしていません。"
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "Ollayaとは",
        "content": [
          "**判断モデルは、メッセージやチケット、JSONと型付きの質問を読み、1回の推論で較正済みの確率を返します。** OllayaはOllamaのpull、run、serveという操作を踏襲しますが、独立したプロジェクトです。",
          "[FAQ](https://ollaya.dev/docs/faq)によると、Ollama自体もバージョン0.35から一部の判断モデルに対応しています。同じ重みならOllamaが数倍速く、Ollayaはモデル系統が多く較正を適用すると説明されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Ollayaはダウンロードページから入手します。最新版は0.18.0です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "項目": "デスクトップ版",
            "入手方法": "[ダウンロードページ](https://ollaya.dev/download)：macOSは.dmg、Windowsは.exeか.msi、LinuxはAppImage、.deb、.rpm"
          },
          {
            "項目": "コマンドライン版",
            "入手方法": "macOS、Linux、Windows PowerShell用の導入スクリプト"
          },
          {
            "項目": "Docker",
            "入手方法": "ghcr.io/ollaya-dev/ollaya（CUDAタグあり）"
          },
          {
            "項目": "価格",
            "入手方法": "無料（Apache-2.0）"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "項目": "リリース",
            "入手方法": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "サイトにプライバシーポリシーと利用規約は見つかりませんでした（どちらのアドレスも「ページがありません」でした）。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEとドキュメントの記載で、動作確認はしていません。**"
        ],
        "items": [
          "**型付き質問。** 選択、採点、はい・いいえの各選択肢に確率が付きます。",
          "**モデルライブラリ。** 複数の作者のモデルがあり、言語を振り分けるlayaも含まれます。",
          "**エージェント連携。** Claude CodeやCursor向けのMCPサーバー。",
          "**互換性。** 開発元によると、TypeSafe SDKは接続先URLを変えれば使えます。",
          "**較正。** 自分の正解データで確率を調整するコマンドがあります。",
          "**日本語対応。** [Laya multilingualのモデルカード](https://huggingface.co/convaiinnovations/laya-multilingual)の対応言語一覧には日本語（ja）が含まれます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると、ローカルサーバーでは文章はマシン内にとどまります。** プログラム、CUDAライブラリ、モデルの取得には通信します。",
          "Ollaya Cloudは別物です。[ドキュメント](https://ollaya.dev/docs/cloud)によるとクローズドベータで、状態と質問はHTTPSでapi.ollaya.devへ送られ、メールでサインインします。プライバシーポリシーは見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明です。PromptQuorumは通信の調査もコードの監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**エージェント開発者**で、大きなモデルを呼ばずにツール承認や振り分けを判断したい方。",
          "**機密性のある問い合わせを扱うチーム**で、サーバー外に出したくない方。",
          "**TypeSafeのJevの利用者**で、同じ形式でオープンモデルを試したい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度と速度。** 開発元のベンチマークは再現していません。",
          "**モデルのライセンス。** モデルごとに異なるため、商用利用前に確認してください。",
          "**macOSの署名。** ダウンロードページには公証の有無が書かれていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "汎用のモデル実行環境で、一部の判断モデルにも対応"
          },
          {
            "アプリ": "[Shimmy](/ja/power-local-llm/shimmy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "チャットモデル向けのOpenAI互換サーバー"
          },
          {
            "アプリ": "[llm-fw](/ja/power-local-llm/llm-fw-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "非商用は無料",
            "主な違い": "プロンプトインジェクションや秘密情報を検査するプロキシ"
          }
        ],
        "note": "いずれもOllayaとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OllayaはOllamaの一部ですか？",
            "a": "いいえ。独立したプロジェクトで、操作体系を踏襲しているだけです。"
          },
          {
            "q": "言語モデルのように会話できますか？",
            "a": "いいえ。質問への確率を返すだけで、文章は生成しません。"
          },
          {
            "q": "GPUなしで動くモデルは？",
            "a": "開発元はlayaを勧めています。READMEでは多言語版がCPUで5問516 msとされています。"
          },
          {
            "q": "サーバーにパスワードは必要ですか？",
            "a": "初期状態では不要です。OLLAYA_API_KEYを設定するとBearerトークンが必須になります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Ollayaは、小型の判断モデルをシンプルなAPIで手元に置きたく、GPUパッケージとポートの管理を自分で行える開発者に向きます。新しいプロジェクトで、Windows版は未署名、ホスト型ベータのポリシーも見つからないため、機密データはローカルサーバーで扱ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://ollaya.dev)、[ダウンロードページ](https://ollaya.dev/download)、[FAQ](https://ollaya.dev/docs/faq)（2026年12月25日確認）。",
          "[GitHubリポジトリ](https://github.com/ollaya-dev/ollaya)と[APIドキュメント](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md)。",
          "[Laya multilingualのモデルカード](https://huggingface.co/convaiinnovations/laya-multilingual)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 汎用のローカル実行環境。",
          "[Shimmyレビュー](/ja/power-local-llm/shimmy-review) — 小型のOpenAI互換サーバー。",
          "[llm-fwレビュー](/ja/power-local-llm/llm-fw-review) — ローカルのリクエスト防御。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Ollaya 评测：单装桌面版只用 CPU 运行",
    "seoTitle": "Ollaya 评测：单装桌面版只用 CPU 运行",
    "intro": "Ollaya 是 Apache-2.0 许可的服务器，在你自己的硬件上运行开放的“决策模型”：发送文本和带类型的问题，得到带概率的答案，而不是生成的文字。项目由 Mert Cobanov 创建并维护。本文依据[官网](https://ollaya.dev)、文档和 GitHub 仓库（2026年12月25日查阅）；PromptQuorum 未安装或测试过 Ollaya。",
    "metaDescription": "Ollaya 的 Windows 和 Linux 桌面版单独安装只用 CPU，要用 NVIDIA GPU 还需安装命令行版。Windows 版未签名，服务端默认无密码。",
    "twitterDescription": "Ollaya：面向 AI 智能体的本地决策模型。单装桌面版只用 CPU。",
    "audience": "希望在自己机器上做路由、安全拦截或分诊判断，而不调用云端 API 的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya 评测",
    "targetKeywords": [
      "ollaya 评测",
      "ollaya 决策模型",
      "ollaya 安装",
      "ollaya 和 ollama 区别",
      "本地决策模型服务器",
      "jev 本地替代",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya 按名称拉取开放决策模型，并通过本地守护进程为 AI 智能体提供路由、护栏和分诊。** **它不是聊天模型服务器，能否用上显卡取决于安装的包。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Ollaya 是在本地运行吗？",
        "answer": "项目方称模型在你的电脑或服务器上运行，API 端口为 11435。另有处于封闭测试的 Ollaya Cloud。",
        "bullets": [
          "提供 macOS、Windows、Linux 桌面版和命令行版，以及 Docker。",
          "API 沿用 TypeSafe 托管版 Jev 的格式。",
          "推荐模型需要 10 GB 以上显存的 NVIDIA 显卡。"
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
        "label": "安装 Ollaya 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollaya 是什么？",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
        "label": "资料来源",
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
            "text": "Ollaya 是运行小型模型的本地服务器，可回答关于一段文本的是非题、选择题和打分题。"
          },
          {
            "type": "plain-terms",
            "text": "与其问聊天模型一封邮件是否紧急，不如问专门的小模型，得到程序可直接使用的数值。"
          }
        ],
        "items": [
          "维护情况：0.18.0 发布于2026年10月25日，最新提交为2026年12月18日，无停更警告。",
          "价格与许可：免费，Apache-2.0；各模型另有许可，部分仅限非商用。",
          "硬件：小模型可用 CPU；视模型类型支持 NVIDIA、AMD 和 Apple GPU。",
          "网络：权重从各作者的 Hugging Face 仓库下载并用 sha256 校验。",
          "作者：Mert Cobanov。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测量 Ollaya，准确率和耗时数据来自项目方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Ollaya 之前",
        "content": "**按显卡选对安装包，并避免端口对外开放。**",
        "items": [
          "首页没写明的一点：据[下载页](https://ollaya.dev/download)，Windows 和 Linux 桌面版单独运行时用 CPU 计算；要用 NVIDIA GPU，还需安装命令行版。",
          "已知限制：Linux 需要 glibc 2.38 以上，macOS 需要 Apple 芯片和 macOS 14 以上，Windows 版尚未代码签名。",
          "注意：[API 文档](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md)称默认没有身份验证。文档中的 Docker 命令会发布 11435 端口，请设置 OLLAYA_API_KEY 或只绑定本机。",
          "替代方案：[Ollama](/zh/power-local-llm/ollama-review)、[Shimmy](/zh/power-local-llm/shimmy-review)、[llm-fw](/zh/power-local-llm/llm-fw-review)。",
          "本页补充：显卡、签名、端口要点和与 Ollama 的区别。"
        ],
        "note": "2026年12月25日查阅，未做实测。"
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "Ollaya 是什么？",
        "content": [
          "**决策模型读取消息、工单或 JSON 以及带类型的问题，一次前向计算即返回经过校准的概率。** Ollaya 沿用 Ollama 的 pull、run、serve 命令，但是独立项目。",
          "据[常见问题](https://ollaya.dev/docs/faq)，Ollama 从 0.35 版起也支持部分决策模型。文中称相同权重下 Ollama 快数倍，而 Ollaya 提供更多模型系列和拟合校准。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Ollaya 在下载页获取，最新版本为 0.18.0。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "项目": "桌面版",
            "获取方式": "[下载页](https://ollaya.dev/download)：macOS 为 .dmg，Windows 为 .exe 或 .msi，Linux 为 AppImage、.deb 或 .rpm"
          },
          {
            "项目": "命令行版",
            "获取方式": "适用于 macOS、Linux 和 Windows PowerShell 的安装脚本"
          },
          {
            "项目": "Docker",
            "获取方式": "ghcr.io/ollaya-dev/ollaya，含 CUDA 标签"
          },
          {
            "项目": "价格",
            "获取方式": "免费（Apache-2.0）"
          },
          {
            "项目": "源代码",
            "获取方式": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "项目": "发布版本",
            "获取方式": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "官网未找到隐私政策或服务条款（两个地址都显示页面不存在）。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中说明的功能",
        "content": [
          "**以下功能来自 README 和文档，均未经测试。**"
        ],
        "items": [
          "**带类型的问题。** 选择、打分和是非题，每个选项给出概率。",
          "**模型库。** 多位作者的模型系列，包括按语言路由的 laya。",
          "**接入智能体。** 为 Claude Code、Cursor 等工具提供 MCP 服务器。",
          "**兼容性。** 项目方称更换基础 URL 后即可使用 TypeSafe SDK。",
          "**校准。** 可用自己的标注样本重新拟合概率。",
          "**语言。** [Laya multilingual 模型卡](https://huggingface.co/convaiinnovations/laya-multilingual)列出多种语言，包括中文。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目方称使用本地服务器时，文本留在本机。** 下载程序、CUDA 库和模型权重会联网。",
          "Ollaya Cloud 是另一回事：据其[文档](https://ollaya.dev/docs/cloud)，它处于封闭测试，状态和问题通过 HTTPS 发送到 api.ollaya.dev，用邮箱登录。我们未找到其隐私政策。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**智能体开发者**，希望不调用大模型就决定工具审批或路由。",
          "**处理敏感工单或消息的团队**，不希望数据离开自家服务器。",
          "**TypeSafe Jev 用户**，想用相同请求格式试用开放模型。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率与速度。** 项目方基准数据未经复现。",
          "**模型许可。** 各模型不同，商用前请逐一确认。",
          "**macOS 签名。** 下载页未说明 macOS 版是否经过公证。"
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
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "通用模型运行器，也支持部分决策模型"
          },
          {
            "应用": "[Shimmy](/zh/power-local-llm/shimmy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "面向聊天模型的 OpenAI 兼容服务器"
          },
          {
            "应用": "[llm-fw](/zh/power-local-llm/llm-fw-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "非商用免费",
            "主要区别": "检查提示注入和密钥泄露的代理"
          }
        ],
        "note": "以上产品均未与 Ollaya 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Ollaya 是 Ollama 的一部分吗？",
            "a": "不是。项目称自己独立，只是沿用了命令风格。"
          },
          {
            "q": "能像语言模型一样聊天吗？",
            "a": "不能。它只返回问题的概率，不生成文字。"
          },
          {
            "q": "没有显卡能用哪个模型？",
            "a": "项目建议用 laya；README 称多语言版在 CPU 上回答五个问题需 516 ms。"
          },
          {
            "q": "服务器需要密码吗？",
            "a": "默认不需要。设置 OLLAYA_API_KEY 后请求必须带 Bearer 令牌。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Ollaya 适合想用简单 API 在本地运行小型决策模型、并能自行管理显卡包和端口安全的开发者。项目较新，Windows 版未签名，托管测试版未见隐私政策，敏感数据请留在本地服务器。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官网](https://ollaya.dev)、[下载页](https://ollaya.dev/download)与[常见问题](https://ollaya.dev/docs/faq)，2026年12月25日查阅。",
          "[GitHub 仓库](https://github.com/ollaya-dev/ollaya)与[API 文档](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md)。",
          "[Laya multilingual 模型卡](https://huggingface.co/convaiinnovations/laya-multilingual)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 通用本地模型运行器。",
          "[Shimmy 评测](/zh/power-local-llm/shimmy-review) — 小型 OpenAI 兼容服务器。",
          "[llm-fw 评测](/zh/power-local-llm/llm-fw-review) — 本地请求防护。",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录。"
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
    "title": "مراجعة Ollaya: تطبيق سطح المكتب وحده يعمل على CPU",
    "seoTitle": "مراجعة Ollaya: تطبيق سطح المكتب وحده يعمل على CPU",
    "intro": "Ollaya خادم برخصة Apache-2.0 يشغّل «نماذج قرار» مفتوحة على عتادك: ترسل نصًا وأسئلة محددة النوع فتتلقى إجابات مع احتمالات لا نصًا مولّدًا. أنشأه ويصونه Mert Cobanov. تستند هذه المراجعة إلى [الموقع الرسمي](https://ollaya.dev) ووثائقه ومستودع GitHub كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "تطبيق Ollaya لسطح المكتب في Windows وLinux لا يستخدم معالج NVIDIA إلا مع تثبيت أداة سطر الأوامر، ونسخة Windows غير موقّعة.",
    "twitterDescription": "Ollaya: نماذج قرار محلية لوكلاء الذكاء الاصطناعي. تطبيق سطح المكتب وحده يعمل على CPU.",
    "audience": "المطورون الذين يريدون قرارات توجيه أو حماية أو فرز على أجهزتهم بدل واجهة مستضافة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Ollaya",
    "targetKeywords": [
      "مراجعة ollaya",
      "نماذج القرار ollaya",
      "تثبيت ollaya",
      "ollaya مقابل ollama",
      "خادم نماذج قرار محلي",
      "بديل jev محلي",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**يجلب Ollaya نماذج قرار مفتوحة بالاسم ويقدمها من خدمة محلية للتوجيه وحواجز الأمان والفرز داخل وكلاء الذكاء الاصطناعي.** **ليس خادم دردشة، واستخدام المعالج الرسومي يعتمد على الحزمة الصحيحة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Ollaya محليًا؟",
        "answer": "بحسب المشروع نعم: تعمل النماذج على جهازك أو خادمك خلف واجهة على المنفذ 11435. وهناك Ollaya Cloud منفصلًا في مرحلة تجريبية مغلقة.",
        "bullets": [
          "تطبيق سطح مكتب وأداة سطر أوامر لأنظمة macOS وWindows وLinux، وحاويات Docker.",
          "تتبع واجهته صيغة Jev المستضاف من TypeSafe.",
          "النموذج الموصى به يحتاج معالج NVIDIA بذاكرة 10 GB أو أكثر."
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
        "label": "قبل تثبيت Ollaya",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Ollaya؟",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "قراءات ذات صلة",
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
            "text": "Ollaya خادم محلي لنماذج صغيرة تجيب عن أسئلة نعم/لا والاختيار والتقييم حول نص."
          },
          {
            "type": "plain-terms",
            "text": "بدل سؤال نموذج دردشة هل الرسالة عاجلة، تسأل نموذجًا صغيرًا متخصصًا فتحصل على رقم يتصرف البرنامج وفقه."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.18.0 بتاريخ 25 أكتوبر 2026 وأحدث تعديل 18 ديسمبر 2026، فلا تحذير من توقف المشروع.",
          "السعر والترخيص: مجاني برخصة Apache-2.0، ولكل نموذج ترخيصه وبعضها غير تجاري.",
          "العتاد: النماذج الصغيرة تعمل على المعالج؛ ومعالجات NVIDIA وAMD وApple الرسومية مدعومة بحسب نوع النموذج.",
          "الشبكة: تُنزَّل الأوزان من مستودعات Hugging Face لأصحابها وتُتحقق ببصمة sha256.",
          "المطوّر: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Ollaya ولم تقسه، وأرقام الدقة والزمن تعود للمشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Ollaya",
        "content": "**اختر الحزمة المناسبة لمعالجك الرسومي وأبقِ المنفذ خاصًا.**",
        "items": [
          "ما لا تظهره الصفحة الرئيسية: بحسب [صفحة التنزيل](https://ollaya.dev/download) يحسب تطبيق سطح المكتب في Windows وLinux وحده على CPU، ولاستخدام معالج NVIDIA ثبّت أداة سطر الأوامر أيضًا.",
          "قيود معروفة: يحتاج Linux إلى glibc 2.38 أو أحدث، وmacOS إلى جهاز Apple silicon بنظام macOS 14 أو أحدث، ونسخة Windows غير موقّعة بعد.",
          "انتبه: تذكر [وثائق الواجهة](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md) أنه لا توجد مصادقة افتراضيًا. أمر Docker الموثق ينشر المنفذ 11435، فاضبط OLLAYA_API_KEY أو اقصره على جهازك.",
          "البدائل: [Ollama](/ar/power-local-llm/ollama-review) أو [Shimmy](/ar/power-local-llm/shimmy-review) أو [llm-fw](/ar/power-local-llm/llm-fw-review).",
          "ما تضيفه هذه الصفحة: معلومات المعالج والتوقيع والمنفذ معًا والفروق عن Ollama."
        ],
        "note": "قُرئ في 25 ديسمبر 2026 دون اختبار عملي."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "ما هو Ollaya؟",
        "content": [
          "**يقرأ نموذج القرار رسالة أو تذكرة أو كائن JSON مع أسئلة محددة النوع ويعيد احتمالات معايرة في تمريرة واحدة.** يستعير Ollaya أوامر pull وrun وserve من Ollama لكنه مشروع مستقل.",
          "بحسب [الأسئلة الشائعة](https://ollaya.dev/docs/faq) يقدم Ollama نفسه بعض نماذج القرار منذ الإصدار 0.35، وتذكر أنه أسرع عدة مرات بالأوزان نفسها، بينما يقدم Ollaya عائلات أكثر ومعايرة مضبوطة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**يتوفر Ollaya في صفحة التنزيل، وأحدث إصدار 0.18.0.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "الخيار": "تطبيق سطح المكتب",
            "كيفية الحصول عليه": "[صفحة التنزيل](https://ollaya.dev/download): ‏.dmg (macOS) و.exe أو .msi (Windows) وAppImage أو .deb أو .rpm (Linux)"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "سكربت تثبيت لأنظمة macOS وLinux وWindows PowerShell"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "ghcr.io/ollaya-dev/ollaya مع وسوم CUDA"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني (Apache-2.0)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "الخيار": "الإصدارات",
            "كيفية الحصول عليه": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "لم نجد سياسة خصوصية ولا شروط استخدام في الموقع (العنوانان يعيدان «غير موجود»)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من README والوثائق ولم تُختبر.**"
        ],
        "items": [
          "**أسئلة محددة النوع.** اختيار وتقييم ونعم/لا مع احتمال لكل خيار.",
          "**مكتبة النماذج.** عائلات من عدة مؤلفين منها موجّه اللغات laya.",
          "**ربط الوكلاء.** خادم MCP لأدوات مثل Claude Code وCursor.",
          "**التوافق.** بحسب المشروع تعمل حزمة TypeSafe البرمجية بعد تغيير عنوان القاعدة.",
          "**المعايرة.** أمر يعيد ضبط الاحتمالات على أمثلتك المصنفة.",
          "**اللغات.** تذكر [بطاقة نموذج Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual) لغات كثيرة منها العربية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع الخادم المحلي يبقى نصك على الجهاز بحسب المشروع.** أما تنزيل البرنامج ومكتبات CUDA وأوزان النماذج فيستخدم الشبكة.",
          "Ollaya Cloud أمر مختلف: بحسب [وثائقه](https://ollaya.dev/docs/cloud) هو تجربة مغلقة تُرسل فيها الحالة والأسئلة عبر HTTPS إلى api.ollaya.dev مع تسجيل دخول بالبريد. ولم نجد سياسة خصوصية له."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**بناة الوكلاء** الراغبون في قرارات اعتماد الأدوات أو التوجيه دون نموذج كبير.",
          "**فرق تتعامل مع تذاكر أو رسائل حساسة** لا يجب أن تغادر خوادمها.",
          "**مستخدمو Jev من TypeSafe** الراغبون في تجربة نموذج مفتوح بالصيغة نفسها."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم نكرر أرقام قياسات المشروع.",
          "**تراخيص النماذج.** تختلف، فتحقق منها قبل الاستخدام التجاري.",
          "**توقيع macOS.** لا تذكر صفحة التنزيل هل النسخة موثقة لدى Apple."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مشغّل نماذج عام يقدم بعض نماذج القرار أيضًا"
          },
          {
            "التطبيق": "[Shimmy](/ar/power-local-llm/shimmy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "خادم متوافق مع OpenAI لنماذج الدردشة"
          },
          {
            "التطبيق": "[llm-fw](/ar/power-local-llm/llm-fw-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني للاستخدام غير التجاري",
            "الفرق الأساسي": "وكيل يفحص حقن الأوامر وتسرب الأسرار"
          }
        ],
        "note": "لم يُختبر أي منها مقابل Ollaya."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Ollaya جزء من Ollama؟",
            "a": "لا. يقول المشروع إنه مستقل ويستعير أسلوب الأوامر فقط."
          },
          {
            "q": "هل يحاور مثل نموذج لغوي؟",
            "a": "لا. يعيد احتمالات لأسئلتك ولا يكتب نصًا."
          },
          {
            "q": "ما النموذج الذي يعمل دون معالج رسومي؟",
            "a": "يقترح المشروع laya، ويذكر README زمن 516 ms لخمسة أسئلة بالنسخة متعددة اللغات على CPU."
          },
          {
            "q": "هل يحتاج الخادم إلى كلمة مرور؟",
            "a": "ليس افتراضيًا. وعند ضبط OLLAYA_API_KEY يُشترط رمز Bearer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Ollaya المطورين الراغبين في نماذج قرار صغيرة محلية خلف واجهة بسيطة ويديرون حزم المعالج الرسومي وأمان المنفذ بأنفسهم. المشروع حديث ونسخة Windows غير موقّعة ولم نجد سياسة خصوصية للتجربة المستضافة، فأبقِ البيانات الحساسة محلية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://ollaya.dev) و[صفحة التنزيل](https://ollaya.dev/download) و[الأسئلة الشائعة](https://ollaya.dev/docs/faq)، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/ollaya-dev/ollaya) و[وثائق الواجهة](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[بطاقة نموذج Laya multilingual](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — مشغّل النماذج المحلي العام.",
          "[مراجعة Shimmy](/ar/power-local-llm/shimmy-review) — خادم صغير متوافق مع OpenAI.",
          "[مراجعة llm-fw](/ar/power-local-llm/llm-fw-review) — جدار حماية محلي للطلبات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Ollaya 리뷰: 데스크톱 앱만 설치하면 CPU 실행",
    "seoTitle": "Ollaya 리뷰: 데스크톱 앱만 설치하면 CPU 실행",
    "intro": "Ollaya는 공개 “의사결정 모델”을 자신의 하드웨어에서 실행하는 Apache-2.0 서버입니다. 글과 형식이 정해진 질문을 보내면 생성된 문장이 아니라 확률이 붙은 답을 받습니다. Mert Cobanov가 만들고 관리합니다. 이 리뷰는 2026년 12월 25일에 읽은 [공식 사이트](https://ollaya.dev), 문서, GitHub 저장소를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Ollaya의 Windows·Linux 데스크톱 앱은 단독으로는 CPU를 쓰며 NVIDIA GPU를 쓰려면 명령줄 도구도 설치해야 합니다. Windows 앱은 서명이 없습니다.",
    "twitterDescription": "Ollaya: AI 에이전트용 로컬 의사결정 모델. 데스크톱 앱만으로는 CPU에서 실행됩니다.",
    "audience": "라우팅, 안전 차단, 분류 판단을 호스팅 API 대신 자신의 장비에서 처리하려는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ollaya 리뷰",
    "targetKeywords": [
      "ollaya 리뷰",
      "ollaya 의사결정 모델",
      "ollaya 설치",
      "ollaya ollama 차이",
      "로컬 의사결정 모델 서버",
      "jev 로컬 대안",
      "ollaya gpu"
    ],
    "current_models_mentioned": [
      "Winnow-E4B",
      "Laya"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Ollaya는 이름으로 공개 의사결정 모델을 받아 로컬 데몬에서 AI 에이전트의 라우팅, 가드레일, 분류에 제공합니다.** **채팅 모델 서버가 아니며 GPU 사용은 올바른 패키지 설치에 달려 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Ollaya는 로컬에서 실행됩니까?",
        "answer": "프로젝트에 따르면 모델은 자신의 PC나 서버에서 실행되며 API 포트는 11435입니다. 별도로 Ollaya Cloud가 비공개 베타로 있습니다.",
        "bullets": [
          "macOS, Windows, Linux용 데스크톱 앱과 명령줄 도구, Docker 제공.",
          "API는 TypeSafe의 호스팅 Jev 형식을 따릅니다.",
          "권장 모델은 10 GB 이상의 NVIDIA GPU가 필요합니다."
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
        "label": "Ollaya 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollaya란 무엇입니까?",
        "anchor": "what-is-ollaya"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
        "label": "함께 읽기",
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
            "text": "Ollaya는 글에 대한 예/아니오, 선택, 점수 질문에 답하는 작은 모델을 로컬에서 실행하는 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "이메일이 급한지 채팅 모델에 묻는 대신 전용 소형 모델에 물어 프로그램이 바로 쓸 수 있는 숫자를 받습니다."
          }
        ],
        "items": [
          "유지 관리: 0.18.0은 2026년 10월 25일, 최신 커밋은 2026년 12월 18일이며 방치 경고는 해당되지 않습니다.",
          "가격과 라이선스: 무료, Apache-2.0. 모델마다 별도 라이선스이며 일부는 비상업용입니다.",
          "하드웨어: 작은 모델은 CPU로 실행되고 모델 종류에 따라 NVIDIA, AMD, Apple GPU를 지원합니다.",
          "네트워크: 가중치는 각 저자의 Hugging Face에서 받아 sha256으로 확인합니다.",
          "개발자: Mert Cobanov."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Ollaya를 설치하거나 측정하지 않았으며 정확도와 시간 수치는 프로젝트의 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ollaya 설치 전에 확인할 점",
        "content": "**GPU에 맞는 패키지를 고르고 포트를 비공개로 두십시오.**",
        "items": [
          "첫 화면에 드러나지 않는 점: [다운로드 페이지](https://ollaya.dev/download)에 따르면 Windows·Linux 데스크톱 앱만으로는 CPU에서 계산합니다. NVIDIA GPU를 쓰려면 명령줄 도구도 설치해야 합니다.",
          "알려진 제한: Linux는 glibc 2.38 이상, macOS는 Apple Silicon과 macOS 14 이상이 필요하며 Windows 앱은 아직 코드 서명이 없습니다.",
          "주의: [API 문서](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md)에 따르면 기본적으로 인증이 없습니다. 안내된 Docker 명령은 11435 포트를 공개하므로 OLLAYA_API_KEY를 설정하거나 본인 컴퓨터로 제한하십시오.",
          "대안: [Ollama](/ko/power-local-llm/ollama-review), [Shimmy](/ko/power-local-llm/shimmy-review), [llm-fw](/ko/power-local-llm/llm-fw-review).",
          "이 페이지의 정리: GPU, 서명, 포트 정보와 Ollama와의 차이."
        ],
        "note": "2026년 12월 25일 확인, 직접 시험 없음."
      },
      "overview": {
        "id": "what-is-ollaya",
        "title": "Ollaya란 무엇입니까?",
        "content": [
          "**의사결정 모델은 메시지, 티켓, JSON과 형식이 정해진 질문을 읽고 한 번의 계산으로 보정된 확률을 돌려줍니다.** Ollaya는 Ollama의 pull, run, serve 명령 방식을 따르지만 독립 프로젝트입니다.",
          "[FAQ](https://ollaya.dev/docs/faq)에 따르면 Ollama도 0.35 버전부터 일부 의사결정 모델을 지원합니다. 같은 가중치에서는 Ollama가 몇 배 빠르고 Ollaya는 모델 계열이 더 많고 보정을 적용한다고 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Ollaya는 다운로드 페이지에서 받으며 최신 버전은 0.18.0입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[ollaya.dev](https://ollaya.dev)"
          },
          {
            "항목": "데스크톱 앱",
            "받는 방법": "[다운로드 페이지](https://ollaya.dev/download): macOS .dmg, Windows .exe 또는 .msi, Linux AppImage, .deb, .rpm"
          },
          {
            "항목": "명령줄 도구",
            "받는 방법": "macOS, Linux, Windows PowerShell용 설치 스크립트"
          },
          {
            "항목": "Docker",
            "받는 방법": "ghcr.io/ollaya-dev/ollaya, CUDA 태그 제공"
          },
          {
            "항목": "가격",
            "받는 방법": "무료(Apache-2.0)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)"
          },
          {
            "항목": "릴리스",
            "받는 방법": "[GitHub Releases](https://github.com/ollaya-dev/ollaya/releases/latest)"
          }
        ],
        "note": "사이트에서 개인정보 처리방침이나 약관을 찾지 못했습니다(두 주소 모두 페이지 없음)."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 기능은 README와 문서 설명이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**형식 질문.** 선택, 점수, 예/아니오 질문에 선택지별 확률을 제공합니다.",
          "**모델 라이브러리.** 여러 저자의 모델 계열이 있으며 언어 라우터 laya가 포함됩니다.",
          "**에이전트 연결.** Claude Code, Cursor 등을 위한 MCP 서버.",
          "**호환성.** 프로젝트에 따르면 기본 URL만 바꾸면 TypeSafe SDK가 작동합니다.",
          "**보정.** 직접 라벨링한 예시로 확률을 다시 맞추는 명령이 있습니다.",
          "**한국어.** [Laya multilingual 모델 카드](https://huggingface.co/convaiinnovations/laya-multilingual)의 언어 목록에 한국어(ko)가 포함되어 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 로컬 서버를 쓰면 글은 컴퓨터 안에 남습니다.** 프로그램, CUDA 라이브러리, 모델 가중치 내려받기에는 네트워크를 사용합니다.",
          "Ollaya Cloud는 별개입니다. [문서](https://ollaya.dev/docs/cloud)에 따르면 비공개 베타이며 상태와 질문이 HTTPS로 api.ollaya.dev에 전송되고 이메일로 로그인합니다. 개인정보 처리방침은 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명입니다. PromptQuorum은 네트워크 통신을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**에이전트 개발자**로 큰 모델 없이 도구 승인이나 라우팅을 판단하려는 분.",
          "**민감한 티켓이나 메시지를 다루는 팀**으로 데이터를 서버 밖으로 내보내지 않으려는 곳.",
          "**TypeSafe Jev 사용자**로 같은 요청 형식의 공개 모델을 써 보려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 프로젝트의 벤치마크 수치를 재현하지 않았습니다.",
          "**모델 라이선스.** 모델마다 다르므로 상업적 사용 전에 확인해야 합니다.",
          "**macOS 서명.** 다운로드 페이지에 공증 여부가 적혀 있지 않습니다."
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
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "범용 모델 실행기로 일부 의사결정 모델도 지원"
          },
          {
            "앱": "[Shimmy](/ko/power-local-llm/shimmy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "채팅 모델용 OpenAI 호환 서버"
          },
          {
            "앱": "[llm-fw](/ko/power-local-llm/llm-fw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "비상업용 무료",
            "주요 차이": "프롬프트 인젝션과 비밀 유출을 검사하는 프록시"
          }
        ],
        "note": "Ollaya와 비교 시험한 제품은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ollaya는 Ollama의 일부입니까?",
            "a": "아닙니다. 독립 프로젝트이며 명령 방식만 따른다고 밝힙니다."
          },
          {
            "q": "언어 모델처럼 대화할 수 있습니까?",
            "a": "아닙니다. 질문의 확률만 돌려주며 글을 쓰지 않습니다."
          },
          {
            "q": "GPU 없이 쓸 모델은 무엇입니까?",
            "a": "프로젝트는 laya를 권합니다. README에는 다국어 버전이 CPU에서 질문 다섯 개에 516 ms라고 나옵니다."
          },
          {
            "q": "서버에 비밀번호가 필요합니까?",
            "a": "기본값은 아닙니다. OLLAYA_API_KEY를 설정하면 Bearer 토큰이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Ollaya는 작은 의사결정 모델을 간단한 API로 로컬에 두고 GPU 패키지와 포트 보안을 직접 관리할 수 있는 개발자에게 맞습니다. 신생 프로젝트이고 Windows 앱은 서명이 없으며 호스팅 베타의 방침도 찾지 못했으므로 민감한 데이터는 로컬 서버에 두십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://ollaya.dev), [다운로드 페이지](https://ollaya.dev/download), [FAQ](https://ollaya.dev/docs/faq), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/ollaya-dev/ollaya)와 [API 문서](https://github.com/ollaya-dev/ollaya/blob/main/docs/api.md).",
          "[Laya multilingual 모델 카드](https://huggingface.co/convaiinnovations/laya-multilingual)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 범용 로컬 모델 실행기.",
          "[Shimmy 리뷰](/ko/power-local-llm/shimmy-review) — 작은 OpenAI 호환 서버.",
          "[llm-fw 리뷰](/ko/power-local-llm/llm-fw-review) — 로컬 요청 방화벽.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
