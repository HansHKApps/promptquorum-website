// MTPLX Review: Mac app and CLI for local LLMs on Apple Silicon
// Slug: mtplx-review
// Facts read 2026-12-18 from mtplx.com (home, download, about), github.com/youssofal/MTPLX (README, releases, LICENSE, NOTICE). Not hands-on tested, no network capture.
// Speed and memory figures are the developer's own. Stale-project warning is OFF (v3.1.0, 2026-12-14).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-en.webp",
    "title": "MTPLX Review: Local LLM Speed Tuned to Your Own Mac",
    "seoTitle": "MTPLX Review: Local LLM Speed Tuned to Your Own Mac",
    "intro": "MTPLX is a free, open-source Mac app and command-line tool that runs language models on Apple Silicon. This review covers how to install it, how much memory its models need, what stays on your Mac and what to use instead.",
    "metaDescription": "MTPLX review: a free Mac app and CLI that measures your Mac and picks the fastest decoding depth. Version 3.2.1, setup, memory table and alternatives.",
    "twitterDescription": "MTPLX review: a free Mac app and CLI that measures your Mac and picks the fastest decoding depth. Version 3.2.1, setup, memory table and alternatives.",
    "audience": "Mac users with Apple Silicon who want to run local models for chat or coding agents.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx review",
      "mtplx mac",
      "mlx inference server",
      "speculative decoding mac",
      "local llm apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.5 4B",
      "Inkling 2 Mini"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**MTPLX measures your own Mac and picks the multi-token prediction depth that runs fastest on it, as the project describes.** This free, open-source Mac app and CLI runs open models on Apple Silicon; version 3.2.1 was released on 29 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try MTPLX for local models on a Mac?",
        "answer": "It tunes the prediction depth on your own machine and, if nothing beats normal decoding, saves nothing and says so, per the project README.",
        "bullets": [
          "Free, under the Apache-2.0 licence.",
          "Needs Apple Silicon (M1 to M5) and macOS 14 or later.",
          "One click starts Claude Code, Codex, OpenCode, Pi or Hermes against the local server."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Memory Needs",
        "anchor": "memory"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX is an open-source Mac app and CLI for running local language models on Apple Silicon."
          },
          {
            "type": "plain-terms",
            "text": "It lets an AI model run on your Mac instead of on someone else’s server."
          }
        ],
        "items": [
          "Auto-tune measures your Mac and saves the fastest prediction depth.",
          "Runs models on the Mac itself, with its own C++ and Metal engine.",
          "Serves an OpenAI- and Anthropic-compatible API, by default on 127.0.0.1:8000.",
          "Install as a Mac app (.dmg), with Homebrew or with pip.",
          "Model downloads come from Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested MTPLX. This review rests on the project’s repository, documentation and issue tracker."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get MTPLX",
        "content": [
          "**MTPLX is free and comes as a Mac app or a command-line package.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[mtplx.com](https://mtplx.com)"
          },
          {
            "Item": "Download for Mac (.dmg)",
            "Link": "[Download page](https://mtplx.com/download/)"
          },
          {
            "Item": "Source code",
            "Link": "[MTPLX on GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "Item": "Homebrew",
            "Link": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "Item": "pip",
            "Link": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "MTPLX"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "MTPLX": "3.2.1"
          },
          {
            "Attribute": "Last updated",
            "MTPLX": "29 December 2026"
          },
          {
            "Attribute": "Licence",
            "MTPLX": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "MTPLX": "Mac, Apple Silicon, macOS 14 or later"
          },
          {
            "Attribute": "Runs models itself",
            "MTPLX": "Yes, built-in engine"
          },
          {
            "Attribute": "Price",
            "MTPLX": "Free"
          },
          {
            "Attribute": "Maker",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "What MTPLX Does",
        "content": [
          "**MTPLX runs a model and uses its multi-token prediction heads to guess several tokens ahead, then checks them.** The developer says the default output is lossless, meaning the check keeps the same quality as running without it.",
          "The app has a chat window with file attachments and web search, a live dashboard, a benchmark runner and a model library. The server works with coding agents such as Claude Code, Codex, OpenCode, Pi and Cline.",
          "The developer reports 203 tokens per second for Qwen 4 35B-A3B in Lossless mode on a MacBook Pro M5 Max with 128 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Download the app from [mtplx.com](https://mtplx.com/download/), drag it to Applications and open it. For the terminal, run `brew install youssofal/mtplx/mtplx`.",
          "Let the app suggest a model for your memory size and download it.",
          "The app sets up its engine, fan control and the `mtplx` command, then measures your Mac to pick the decoding depth.",
          "Start the server with the play button or `mtplx start`; it listens on `127.0.0.1:8000`.",
          "Start a coding agent from the app, or point any OpenAI or Anthropic client at that address."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memory Needs by Model",
        "content": [
          "**MTPLX needs Apple Silicon (M1 to M5) and macOS 14 or later; the app suggests a model by memory size.** The list comes from the 3.2 README."
        ],
        "columns": [
          "Mac memory",
          "The app suggests"
        ],
        "rows": [
          {
            "Mac memory": "8–15 GB",
            "The app suggests": "Qwen 3.5 4B"
          },
          {
            "Mac memory": "16–23 GB",
            "The app suggests": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Mac memory": "24–35 GB",
            "The app suggests": "Inkling 2 Mini"
          },
          {
            "Mac memory": "36–47 GB",
            "The app suggests": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Mac memory": "48–95 GB",
            "The app suggests": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Mac memory": "96 GB and more",
            "The app suggests": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "Models are downloaded from Hugging Face and then run on the Mac; M1 and M2 get their own FP16 builds.",
          "`mtplx inspect` tells you before a run whether a model is verified, compatible or unsupported.",
          "Model weights keep their publishers’ licences; Mistral 5 Nano uses Mistral’s own open-weight licence."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Run a coding agent locally.** `mtplx start pi` starts the server and opens Pi; Claude Code, Codex, OpenCode and Hermes work the same way.",
          "**Re-tune after changing model.** `mtplx tune --model <model> --retune` measures the depths again.",
          "**Serve several models.** `mtplx serve --jit --port 8000` loads whichever installed model a request names."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running Python under Rosetta.** MTPLX needs native arm64 Python 3.11 to 3.14.",
          "**Using 127.0.0.1 from inside Docker.** Use `http://host.docker.internal:8000/v1` there.",
          "**Empty answer with `finish_reason: \"length\"`.** The model was still thinking; raise `max_tokens`.",
          "**Running Qwen 4 35B on 32 GB.** The README gives room for only about 4,000 tokens there and suggests Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Models run on your Mac, but MTPLX is not cut off from the network.**"
        ],
        "items": [
          "The server listens only on your own Mac (127.0.0.1) unless you change it.",
          "Models are downloaded from Hugging Face, so the first setup needs internet.",
          "Web search in chat and publishing a converted model to Hugging Face send data out.",
          "The developer says logs are private by default from version 3.1.0.",
          "Codex 0.146 sends a web search tool by default, which MTPLX rejects with an error until you turn it off.",
          "If you build a product on MTPLX, its [NOTICE file](https://github.com/youssofal/MTPLX/blob/main/NOTICE) asks you to show “Powered by MTPLX” inside the product.",
          "No privacy policy was found on the website or in the repository on 18 December 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX vs. Alternatives",
        "content": [
          "All of these run models locally."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "MTPLX",
            "Pick it when": "You want multi-token prediction on a Mac",
            "Price": "Free"
          },
          {
            "Tool": "[oMLX](/power-local-llm/omlx-review)",
            "Pick it when": "You want an MLX server with SSD caching",
            "Price": "Free"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-local-ai-review)",
            "Pick it when": "You want a simple cross-platform runtime",
            "Price": "Free"
          },
          {
            "Tool": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Pick it when": "You want a graphical app on Mac, Windows or Linux",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does MTPLX work on an Intel Mac or on Windows?",
            "a": "No. It requires Apple Silicon. For Linux, the project recommends vLLM."
          },
          {
            "q": "Can I use it offline?",
            "a": "Yes, for inference: once a model is downloaded it runs on your Mac. Downloads, web search and update checks use the network."
          },
          {
            "q": "Are the models covered by the same licence?",
            "a": "No. Model weights keep the licences of their original publishers, so check each model before commercial use."
          },
          {
            "q": "Do I need Python for the Mac app?",
            "a": "The project README says the app sets up its own engine, fan control and the `mtplx` command."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MTPLX is worth trying on an M-series Mac if you want a fast local server behind a coding agent, tuned to your own chip. Its speed figures are the developer’s own."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mtplx.com](https://mtplx.com) — website, features and requirements.",
          "[mtplx.com/about](https://mtplx.com/about/) — maker and company.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, install paths and memory table.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — version 3.2.1, 29 December 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — licence attribution condition.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac) — which app to install and how much memory you need.",
          "[oMLX Review](/power-local-llm/omlx-review) — another MLX-based server.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/youssofal/MTPLX",
    "nugget": {
      "angle": "auto-tune to your own Mac",
      "fact": "The README says MTPLX runs the real model on your machine at each draft depth and saves the fastest one; if nothing beats plain decoding it saves nothing and says so.",
      "sourceUrl": "https://github.com/youssofal/MTPLX#auto-tune",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-de.webp",
    "title": "MTPLX Review: LLM-Tempo, abgestimmt auf Ihren eigenen Mac",
    "seoTitle": "MTPLX Review: LLM-Tempo, abgestimmt auf Ihren eigenen Mac",
    "intro": "MTPLX ist eine kostenlose Open-Source-App samt Kommandozeilenwerkzeug, die Sprachmodelle auf Apple Silicon ausführt. Diese Rezension zeigt die Installation, den Speicherbedarf der Modelle, was auf Ihrem Mac bleibt und welche Alternativen es gibt.",
    "metaDescription": "MTPLX Review: kostenlose Mac-App und CLI, die Ihren Mac vermisst und die schnellste Vorhersagetiefe wählt. Version 3.2.1, Einrichtung und Speicherbedarf.",
    "twitterDescription": "MTPLX Review: kostenlose Mac-App und CLI, die Ihren Mac vermisst und die schnellste Vorhersagetiefe wählt. Version 3.2.1, Einrichtung und Speicherbedarf.",
    "audience": "Mac-Nutzer mit Apple Silicon, die lokale Modelle für Chat oder Coding-Agenten einsetzen möchten.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx test",
      "mtplx mac",
      "mlx inferenz server",
      "spekulatives decoding mac",
      "lokale llm apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**MTPLX vermisst laut Projekt Ihren eigenen Mac und wählt die Tiefe der Multi-Token-Vorhersage, die darauf am schnellsten läuft.** Die kostenlose Open-Source-App samt CLI führt offene Modelle auf Apple Silicon aus; Version 3.2.1 erschien am 29. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum MTPLX für lokale Modelle auf dem Mac ausprobieren?",
        "answer": "Laut README stimmt es die Vorhersagetiefe auf Ihrem Rechner ab; ist nichts schneller als die normale Ausgabe, speichert es nichts und sagt das auch.",
        "bullets": [
          "Kostenlos unter der Apache-2.0-Lizenz.",
          "Benötigt Apple Silicon (M1 bis M5) und macOS 14 oder neuer.",
          "Ein Klick startet Claude Code, Codex, OpenCode, Pi oder Hermes am lokalen Server."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "MTPLX holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Speicherbedarf",
        "anchor": "memory"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX ist eine Open-Source-App samt CLI, um lokale Sprachmodelle auf Apple Silicon auszuführen."
          },
          {
            "type": "plain-terms",
            "text": "Damit läuft ein KI-Modell auf Ihrem Mac statt auf einem fremden Server."
          }
        ],
        "items": [
          "Auto-Tune vermisst Ihren Mac und speichert die schnellste Vorhersagetiefe.",
          "Führt Modelle direkt auf dem Mac aus, mit eigener Engine in C++ und Metal.",
          "Stellt eine OpenAI- und Anthropic-kompatible API bereit, standardmäßig auf 127.0.0.1:8000.",
          "Installation als Mac-App (.dmg), über Homebrew oder pip.",
          "Modelle werden von Hugging Face geladen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat MTPLX nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Liste des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MTPLX herunterladen",
        "content": [
          "**MTPLX ist kostenlos und als Mac-App oder Kommandozeilenpaket erhältlich.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[mtplx.com](https://mtplx.com)"
          },
          {
            "Angebot": "Download für Mac (.dmg)",
            "Link": "[Download-Seite](https://mtplx.com/download/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[MTPLX auf GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "Angebot": "Homebrew",
            "Link": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "Angebot": "pip",
            "Link": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "MTPLX"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "MTPLX": "3.2.1"
          },
          {
            "Merkmal": "Letztes Update",
            "MTPLX": "29. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "MTPLX": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "MTPLX": "Mac, Apple Silicon, ab macOS 14"
          },
          {
            "Merkmal": "Führt Modelle selbst aus",
            "MTPLX": "Ja, eigene Engine"
          },
          {
            "Merkmal": "Preis",
            "MTPLX": "Kostenlos"
          },
          {
            "Merkmal": "Entwickler",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "Was MTPLX macht",
        "content": [
          "**MTPLX führt ein Modell aus, lässt dessen Multi-Token-Köpfe mehrere Tokens vorhersagen und prüft sie anschließend.** Laut Entwickler ist die Standardausgabe verlustfrei, die Prüfung erhält also die Qualität des Betriebs ohne Vorhersage.",
          "Die App bietet einen Chat mit Dateianhängen und Websuche, ein Live-Dashboard, einen Benchmark-Lauf und eine Modellbibliothek. Der Server arbeitet mit Coding-Agenten wie Claude Code, Codex, OpenCode, Pi und Cline.",
          "Der Entwickler nennt 203 Tokens pro Sekunde für Qwen 4 35B-A3B im Lossless-Modus auf einem MacBook Pro M5 Max mit 128 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "App von [mtplx.com](https://mtplx.com/download/) laden, in den Programme-Ordner ziehen und öffnen. Im Terminal: `brew install youssofal/mtplx/mtplx`.",
          "Den Modellvorschlag der App für Ihren Speicher annehmen und das Modell laden.",
          "Die App richtet Engine, Lüftersteuerung und den Befehl `mtplx` ein und vermisst dann Ihren Mac, um die Vorhersagetiefe zu wählen.",
          "Server mit der Play-Taste oder `mtplx start` starten; er lauscht auf `127.0.0.1:8000`.",
          "Einen Coding-Agenten aus der App starten oder einen OpenAI- bzw. Anthropic-Client auf diese Adresse richten."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Speicherbedarf je Modell",
        "content": [
          "**MTPLX braucht Apple Silicon (M1 bis M5) und macOS 14 oder neuer; die App schlägt je nach Arbeitsspeicher ein Modell vor.** Die Liste stammt aus dem README zu 3.2."
        ],
        "columns": [
          "Mac-Speicher",
          "Vorschlag der App"
        ],
        "rows": [
          {
            "Mac-Speicher": "8–15 GB",
            "Vorschlag der App": "Qwen 3.5 4B"
          },
          {
            "Mac-Speicher": "16–23 GB",
            "Vorschlag der App": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Mac-Speicher": "24–35 GB",
            "Vorschlag der App": "Inkling 2 Mini"
          },
          {
            "Mac-Speicher": "36–47 GB",
            "Vorschlag der App": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Mac-Speicher": "48–95 GB",
            "Vorschlag der App": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Mac-Speicher": "96 GB und mehr",
            "Vorschlag der App": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "Modelle werden von Hugging Face geladen und laufen dann auf dem Mac; M1 und M2 erhalten eigene FP16-Builds.",
          "`mtplx inspect` zeigt vor dem Start, ob ein Modell geprüft, kompatibel oder nicht unterstützt ist.",
          "Für die Gewichte gelten die Lizenzen der Herausgeber; Mistral 5 Nano steht unter Mistrals eigener Open-Weight-Lizenz."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Coding-Agent lokal betreiben.** `mtplx start pi` startet den Server und öffnet Pi; Claude Code, Codex, OpenCode und Hermes funktionieren ebenso.",
          "**Nach Modellwechsel neu abstimmen.** `mtplx tune --model <model> --retune` misst die Tiefen erneut.",
          "**Mehrere Modelle bereitstellen.** `mtplx serve --jit --port 8000` lädt das installierte Modell, das eine Anfrage nennt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Python unter Rosetta ausführen.** MTPLX braucht natives arm64-Python 3.11 bis 3.14.",
          "**127.0.0.1 aus Docker heraus nutzen.** Dort `http://host.docker.internal:8000/v1` verwenden.",
          "**Leere Antwort mit `finish_reason: \"length\"`.** Das Modell dachte noch nach; `max_tokens` erhöhen.",
          "**Qwen 4 35B auf 32 GB betreiben.** Laut README bleiben dort nur etwa 4.000 Token Platz; empfohlen wird Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Modelle laufen auf Ihrem Mac, MTPLX ist aber nicht vom Netz getrennt.**"
        ],
        "items": [
          "Der Server ist nur auf dem eigenen Mac erreichbar (127.0.0.1), solange Sie das nicht ändern.",
          "Modelle kommen von Hugging Face, die Einrichtung braucht daher Internet.",
          "Die Websuche im Chat und das Veröffentlichen eines konvertierten Modells auf Hugging Face senden Daten nach außen.",
          "Laut Entwickler sind Protokolle ab Version 3.1.0 standardmäßig privat.",
          "Codex 0.146 sendet standardmäßig ein Websuche-Werkzeug, das MTPLX mit einem Fehler ablehnt, bis Sie es abschalten.",
          "Wer ein Produkt auf MTPLX aufbaut, soll laut [NOTICE-Datei](https://github.com/youssofal/MTPLX/blob/main/NOTICE) im Produkt „Powered by MTPLX“ anzeigen.",
          "Am 18. Dezember 2026 war weder auf der Website noch im Repository eine Datenschutzerklärung zu finden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX im Vergleich mit Alternativen",
        "content": [
          "Alle diese Werkzeuge führen Modelle lokal aus."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "MTPLX",
            "Sinnvoll, wenn": "Sie Multi-Token-Vorhersage am Mac wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[oMLX](/de/power-local-llm/omlx-review)",
            "Sinnvoll, wenn": "Sie einen MLX-Server mit SSD-Cache wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-local-ai-review)",
            "Sinnvoll, wenn": "Sie eine einfache Laufzeit für mehrere Systeme wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Sinnvoll, wenn": "Sie eine grafische App für Mac, Windows oder Linux wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft MTPLX auf Intel-Macs oder unter Windows?",
            "a": "Nein. Es setzt Apple Silicon voraus. Für Linux empfiehlt das Projekt vLLM."
          },
          {
            "q": "Kann ich es offline nutzen?",
            "a": "Ja, für die Berechnung: Ein geladenes Modell läuft auf Ihrem Mac. Downloads, Websuche und Update-Prüfungen nutzen das Netz."
          },
          {
            "q": "Gilt für die Modelle dieselbe Lizenz?",
            "a": "Nein. Die Modellgewichte behalten die Lizenzen ihrer Herausgeber; prüfen Sie diese vor kommerzieller Nutzung."
          },
          {
            "q": "Brauche ich Python für die Mac-App?",
            "a": "Laut README richtet die App Engine, Lüftersteuerung und den Befehl `mtplx` selbst ein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "MTPLX lohnt auf einem Mac mit M-Chip einen Versuch, wenn Sie einen auf Ihren Chip abgestimmten lokalen Server für Coding-Agenten suchen. Die Tempoangaben stammen vom Entwickler."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[mtplx.com](https://mtplx.com) — Website, Funktionen und Anforderungen.",
          "[mtplx.com/about](https://mtplx.com/about/) — Entwickler und Firma.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, Installation und Speichertabelle.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — Version 3.2.1, 29. Dezember 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — Namensnennungspflicht der Lizenz.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Die besten lokalen LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac) — welche App sich lohnt und wie viel Speicher Sie brauchen.",
          "[oMLX Review](/de/power-local-llm/omlx-review) — ein weiterer Server auf MLX-Basis.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-es.webp",
    "title": "MTPLX Review: LLM locales ajustados a tu propio Mac",
    "seoTitle": "MTPLX Review: LLM locales ajustados a tu propio Mac",
    "intro": "MTPLX es una app para Mac y herramienta de línea de comandos, gratuita y de código abierto, que ejecuta modelos de lenguaje en Apple Silicon. Aquí ves cómo instalarla, cuánta memoria piden sus modelos, qué se queda en tu Mac y qué alternativas hay.",
    "metaDescription": "MTPLX: app para Mac y CLI gratuita que mide tu Mac y elige la profundidad de decodificación más rápida. Versión 3.2.1, instalación y memoria.",
    "twitterDescription": "MTPLX: app para Mac y CLI gratuita que mide tu Mac y elige la profundidad de decodificación más rápida. Versión 3.2.1, instalación y memoria.",
    "audience": "Usuarios de Mac con Apple Silicon que quieren usar modelos locales para chat o agentes de código.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx análisis",
      "mtplx mac",
      "servidor de inferencia mlx",
      "decodificación especulativa mac",
      "llm local apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**Según el proyecto, MTPLX mide tu propio Mac y elige la profundidad de predicción de varios tokens que va más rápida en él.** Esta app para Mac y CLI, gratuita y de código abierto, ejecuta modelos abiertos en Apple Silicon; la versión 3.2.1 salió el 29 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar MTPLX para modelos locales en Mac?",
        "answer": "Según el README, ajusta la profundidad de predicción en tu equipo y, si nada supera a la decodificación normal, no guarda nada y lo indica.",
        "bullets": [
          "Gratis con licencia Apache-2.0.",
          "Necesita Apple Silicon (M1 a M5) y macOS 14 o posterior.",
          "Con un clic se abren Claude Code, Codex, OpenCode, Pi o Hermes contra el servidor local."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Memoria necesaria",
        "anchor": "memory"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX es una app de código abierto para Mac, con CLI, que ejecuta modelos de lenguaje locales en Apple Silicon."
          },
          {
            "type": "plain-terms",
            "text": "Permite que un modelo de IA funcione en tu Mac y no en un servidor ajeno."
          }
        ],
        "items": [
          "El ajuste automático mide tu Mac y guarda la profundidad de predicción más rápida.",
          "Ejecuta los modelos en el propio Mac, con un motor propio en C++ y Metal.",
          "Ofrece una API compatible con OpenAI y Anthropic, por defecto en 127.0.0.1:8000.",
          "Se instala como app de Mac (.dmg), con Homebrew o con pip.",
          "Los modelos se descargan de Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado MTPLX en la práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar MTPLX",
        "content": [
          "**MTPLX es gratis y se ofrece como app para Mac o paquete de línea de comandos.**"
        ],
        "columns": [
          "Recurso",
          "Enlace"
        ],
        "rows": [
          {
            "Recurso": "Sitio web",
            "Enlace": "[mtplx.com](https://mtplx.com)"
          },
          {
            "Recurso": "Descarga para Mac (.dmg)",
            "Enlace": "[Página de descarga](https://mtplx.com/download/)"
          },
          {
            "Recurso": "Código fuente",
            "Enlace": "[MTPLX en GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "Recurso": "Homebrew",
            "Enlace": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "Recurso": "pip",
            "Enlace": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "MTPLX"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "MTPLX": "3.2.1"
          },
          {
            "Atributo": "Última actualización",
            "MTPLX": "29 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "MTPLX": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "MTPLX": "Mac, Apple Silicon, macOS 14 o posterior"
          },
          {
            "Atributo": "Ejecuta modelos",
            "MTPLX": "Sí, motor propio"
          },
          {
            "Atributo": "Precio",
            "MTPLX": "Gratis"
          },
          {
            "Atributo": "Autor",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "Qué hace MTPLX",
        "content": [
          "**MTPLX ejecuta un modelo, usa sus cabezas de predicción de varios tokens para adelantarse y luego los verifica.** El desarrollador afirma que la salida por defecto es sin pérdidas, es decir, con la misma calidad que sin predicción.",
          "La app incluye un chat con archivos adjuntos y búsqueda web, un panel en directo, una prueba de rendimiento y una biblioteca de modelos. El servidor funciona con agentes de código como Claude Code, Codex, OpenCode, Pi y Cline.",
          "El desarrollador indica 203 tokens por segundo con Qwen 4 35B-A3B en modo Lossless en un MacBook Pro M5 Max de 128 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Descarga la app de [mtplx.com](https://mtplx.com/download/), arrástrala a Aplicaciones y ábrela. En terminal: `brew install youssofal/mtplx/mtplx`.",
          "Acepta el modelo que la app sugiere para tu memoria y descárgalo.",
          "La app instala su motor, el control de ventiladores y el comando `mtplx`, y después mide tu Mac para elegir la profundidad de decodificación.",
          "Inicia el servidor con el botón de reproducción o con `mtplx start`; escucha en `127.0.0.1:8000`.",
          "Abre un agente de código desde la app o apunta un cliente OpenAI o Anthropic a esa dirección."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memoria necesaria por modelo",
        "content": [
          "**MTPLX necesita Apple Silicon (M1 a M5) y macOS 14 o posterior; la app sugiere un modelo según la memoria.** La lista procede del README 3.2."
        ],
        "columns": [
          "Memoria del Mac",
          "La app sugiere"
        ],
        "rows": [
          {
            "Memoria del Mac": "8–15 GB",
            "La app sugiere": "Qwen 3.5 4B"
          },
          {
            "Memoria del Mac": "16–23 GB",
            "La app sugiere": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Memoria del Mac": "24–35 GB",
            "La app sugiere": "Inkling 2 Mini"
          },
          {
            "Memoria del Mac": "36–47 GB",
            "La app sugiere": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Memoria del Mac": "48–95 GB",
            "La app sugiere": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Memoria del Mac": "96 GB o más",
            "La app sugiere": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "Los modelos se descargan de Hugging Face y se ejecutan en el Mac; M1 y M2 tienen versiones FP16 propias.",
          "`mtplx inspect` indica antes de ejecutar si un modelo está verificado, es compatible o no se admite.",
          "Los pesos conservan la licencia de su editor; Mistral 5 Nano usa la licencia open-weight de Mistral."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Usar un agente de código en local.** `mtplx start pi` arranca el servidor y abre Pi; igual con Claude Code, Codex, OpenCode y Hermes.",
          "**Volver a ajustar al cambiar de modelo.** `mtplx tune --model <model> --retune` mide de nuevo las profundidades.",
          "**Servir varios modelos.** `mtplx serve --jit --port 8000` carga el modelo instalado que pida cada solicitud."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Ejecutar Python bajo Rosetta.** MTPLX necesita Python arm64 nativo 3.11 a 3.14.",
          "**Usar 127.0.0.1 desde Docker.** Allí usa `http://host.docker.internal:8000/v1`.",
          "**Respuesta vacía con `finish_reason: \"length\"`.** El modelo seguía razonando; sube `max_tokens`.",
          "**Usar Qwen 4 35B con 32 GB.** Según el README solo caben unos 4.000 tokens; recomienda Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Los modelos se ejecutan en tu Mac, pero MTPLX no está aislado de la red.**"
        ],
        "items": [
          "El servidor solo escucha en tu propio Mac (127.0.0.1), salvo que lo cambies.",
          "Los modelos se descargan de Hugging Face, así que la primera configuración necesita internet.",
          "La búsqueda web del chat y publicar un modelo convertido en Hugging Face envían datos fuera.",
          "El desarrollador dice que los registros son privados por defecto desde la versión 3.1.0.",
          "Codex 0.146 envía por defecto una herramienta de búsqueda web que MTPLX rechaza con un error hasta que la desactives.",
          "Si creas un producto sobre MTPLX, su [archivo NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) pide mostrar «Powered by MTPLX» dentro del producto.",
          "El 18 de diciembre de 2026 no se encontró política de privacidad en la web ni en el repositorio."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX frente a las alternativas",
        "content": [
          "Todas ejecutan modelos en local."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "MTPLX",
            "Elígela si": "Quieres predicción de varios tokens en Mac",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[oMLX](/es/power-local-llm/omlx-review)",
            "Elígela si": "Quieres un servidor MLX con caché en SSD",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-local-ai-review)",
            "Elígela si": "Quieres un motor sencillo y multiplataforma",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Elígela si": "Quieres una app gráfica para Mac, Windows o Linux",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona MTPLX en un Mac Intel o en Windows?",
            "a": "No. Requiere Apple Silicon. Para Linux, el proyecto recomienda vLLM."
          },
          {
            "q": "¿Puedo usarlo sin conexión?",
            "a": "Sí para la inferencia: un modelo descargado se ejecuta en tu Mac. Las descargas, la búsqueda web y la comprobación de actualizaciones usan la red."
          },
          {
            "q": "¿Los modelos tienen la misma licencia?",
            "a": "No. Los pesos conservan las licencias de sus autores; revísalas antes de un uso comercial."
          },
          {
            "q": "¿Necesito Python para la app de Mac?",
            "a": "Según el README, la app instala por sí sola su motor, el control de ventiladores y el comando `mtplx`."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "MTPLX merece una prueba en un Mac de la serie M si quieres un servidor local ajustado a tu chip para agentes de código. Las cifras de velocidad son del propio desarrollador."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[mtplx.com](https://mtplx.com) — web, funciones y requisitos.",
          "[mtplx.com/about](https://mtplx.com/about/) — autor y empresa.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, instalación y tabla de memoria.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — versión 3.2.1, 29 de diciembre de 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condición de atribución de la licencia.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Las mejores apps de LLM locales para Mac](/es/power-local-llm/best-local-llm-apps-mac) — qué app instalar y cuánta memoria necesitas.",
          "[Análisis de oMLX](/es/power-local-llm/omlx-review) — otro servidor basado en MLX.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-fr.webp",
    "title": "MTPLX Review : des LLM locaux réglés sur votre propre Mac",
    "seoTitle": "MTPLX Review : des LLM locaux réglés sur votre propre Mac",
    "intro": "MTPLX est une application Mac et un outil en ligne de commande, gratuits et open source, qui exécutent des modèles de langage sur Apple Silicon. Voici son installation, la mémoire requise, ce qui reste sur votre Mac et les alternatives.",
    "metaDescription": "MTPLX : application Mac et CLI gratuite qui mesure votre Mac et choisit la profondeur de décodage la plus rapide. Version 3.2.1, installation, mémoire.",
    "twitterDescription": "MTPLX : application Mac et CLI gratuite qui mesure votre Mac et choisit la profondeur de décodage la plus rapide. Version 3.2.1, installation, mémoire.",
    "audience": "Utilisateurs de Mac Apple Silicon qui veulent des modèles locaux pour discuter ou alimenter des agents de code.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx avis",
      "mtplx mac",
      "serveur d’inférence mlx",
      "décodage spéculatif mac",
      "llm local apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**Selon le projet, MTPLX mesure votre propre Mac et choisit la profondeur de prédiction multi-tokens la plus rapide sur cette machine.** Cette application Mac et CLI, gratuite et open source, exécute des modèles ouverts sur Apple Silicon ; la version 3.2.1 date du 29 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer MTPLX pour des modèles locaux sur Mac ?",
        "answer": "Selon le README, il règle la profondeur de prédiction sur votre machine ; si rien ne bat le décodage normal, il n’enregistre rien et le dit.",
        "bullets": [
          "Gratuit sous licence Apache-2.0.",
          "Exige Apple Silicon (M1 à M5) et macOS 14 ou plus récent.",
          "Un clic lance Claude Code, Codex, OpenCode, Pi ou Hermes sur le serveur local."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "Mémoire requise",
        "anchor": "memory"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX est une application Mac open source, avec CLI, pour exécuter des modèles de langage locaux sur Apple Silicon."
          },
          {
            "type": "plain-terms",
            "text": "Elle fait tourner un modèle d’IA sur votre Mac plutôt que sur le serveur d’un tiers."
          }
        ],
        "items": [
          "Le réglage automatique mesure votre Mac et enregistre la profondeur de prédiction la plus rapide.",
          "Exécute les modèles sur le Mac avec son propre moteur en C++ et Metal.",
          "Expose une API compatible OpenAI et Anthropic, par défaut sur 127.0.0.1:8000.",
          "S’installe en application Mac (.dmg), via Homebrew ou pip.",
          "Les modèles sont téléchargés depuis Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé MTPLX en pratique. Cet avis s’appuie sur le dépôt, la documentation et le suivi des tickets du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir MTPLX",
        "content": [
          "**MTPLX est gratuit, en application Mac ou en paquet en ligne de commande.**"
        ],
        "columns": [
          "Ressource",
          "Lien"
        ],
        "rows": [
          {
            "Ressource": "Site web",
            "Lien": "[mtplx.com](https://mtplx.com)"
          },
          {
            "Ressource": "Téléchargement Mac (.dmg)",
            "Lien": "[Page de téléchargement](https://mtplx.com/download/)"
          },
          {
            "Ressource": "Code source",
            "Lien": "[MTPLX sur GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "Ressource": "Homebrew",
            "Lien": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "Ressource": "pip",
            "Lien": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "MTPLX"
        ],
        "rows": [
          {
            "Critère": "Version",
            "MTPLX": "3.2.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "MTPLX": "29 décembre 2026"
          },
          {
            "Critère": "Licence",
            "MTPLX": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "MTPLX": "Mac, Apple Silicon, macOS 14 ou plus"
          },
          {
            "Critère": "Exécute les modèles",
            "MTPLX": "Oui, moteur intégré"
          },
          {
            "Critère": "Prix",
            "MTPLX": "Gratuit"
          },
          {
            "Critère": "Auteur",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "Ce que fait MTPLX",
        "content": [
          "**MTPLX exécute un modèle, utilise ses têtes de prédiction multi-tokens pour anticiper, puis vérifie les résultats.** Selon le développeur, la sortie par défaut est sans perte, donc de même qualité que sans prédiction.",
          "L’application comprend un chat avec pièces jointes et recherche web, un tableau de bord en direct, un banc d’essai et une bibliothèque de modèles. Le serveur fonctionne avec des agents de code comme Claude Code, Codex, OpenCode, Pi et Cline.",
          "Le développeur annonce 203 tokens par seconde pour Qwen 4 35B-A3B en mode Lossless sur un MacBook Pro M5 Max de 128 Go."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Téléchargez l’application sur [mtplx.com](https://mtplx.com/download/), glissez-la dans Applications et ouvrez-la. En terminal : `brew install youssofal/mtplx/mtplx`.",
          "Acceptez le modèle proposé selon votre mémoire et téléchargez-le.",
          "L’application installe son moteur, le contrôle des ventilateurs et la commande `mtplx`, puis mesure votre Mac pour choisir la profondeur de décodage.",
          "Démarrez le serveur avec le bouton de lecture ou `mtplx start` ; il écoute sur `127.0.0.1:8000`.",
          "Lancez un agent de code depuis l’application, ou pointez un client OpenAI ou Anthropic vers cette adresse."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Mémoire requise par modèle",
        "content": [
          "**MTPLX exige Apple Silicon (M1 à M5) et macOS 14 ou plus récent ; l’application propose un modèle selon la mémoire.** La liste vient du README 3.2."
        ],
        "columns": [
          "Mémoire du Mac",
          "Modèle proposé"
        ],
        "rows": [
          {
            "Mémoire du Mac": "8–15 Go",
            "Modèle proposé": "Qwen 3.5 4B"
          },
          {
            "Mémoire du Mac": "16–23 Go",
            "Modèle proposé": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Mémoire du Mac": "24–35 Go",
            "Modèle proposé": "Inkling 2 Mini"
          },
          {
            "Mémoire du Mac": "36–47 Go",
            "Modèle proposé": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Mémoire du Mac": "48–95 Go",
            "Modèle proposé": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Mémoire du Mac": "96 Go et plus",
            "Modèle proposé": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "Les modèles sont téléchargés depuis Hugging Face puis tournent sur le Mac ; M1 et M2 ont leurs propres versions FP16.",
          "`mtplx inspect` indique avant l’exécution si un modèle est vérifié, compatible ou non pris en charge.",
          "Les poids gardent la licence de leur éditeur ; Mistral 5 Nano suit la licence open-weight de Mistral."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Faire tourner un agent de code en local.** `mtplx start pi` lance le serveur et ouvre Pi ; même principe pour Claude Code, Codex, OpenCode et Hermes.",
          "**Régler à nouveau après un changement de modèle.** `mtplx tune --model <model> --retune` remesure les profondeurs.",
          "**Servir plusieurs modèles.** `mtplx serve --jit --port 8000` charge le modèle installé demandé par la requête."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Lancer Python sous Rosetta.** MTPLX exige un Python arm64 natif 3.11 à 3.14.",
          "**Utiliser 127.0.0.1 depuis Docker.** Utilisez `http://host.docker.internal:8000/v1`.",
          "**Réponse vide avec `finish_reason: \"length\"`.** Le modèle réfléchissait encore ; augmentez `max_tokens`.",
          "**Lancer Qwen 4 35B sur 32 Go.** Selon le README, il ne reste qu’environ 4 000 tokens ; il suggère Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Les modèles tournent sur votre Mac, mais MTPLX n’est pas coupé du réseau.**"
        ],
        "items": [
          "Le serveur n’écoute que sur votre Mac (127.0.0.1), sauf si vous le modifiez.",
          "Les modèles viennent de Hugging Face : la première configuration nécessite internet.",
          "La recherche web du chat et la publication d’un modèle converti sur Hugging Face envoient des données à l’extérieur.",
          "Selon le développeur, les journaux sont privés par défaut depuis la version 3.1.0.",
          "Codex 0.146 envoie par défaut un outil de recherche web, que MTPLX refuse avec une erreur tant qu’il reste activé.",
          "Si vous bâtissez un produit sur MTPLX, son [fichier NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) demande d’afficher « Powered by MTPLX » dans le produit.",
          "Le 18 décembre 2026, aucune politique de confidentialité n’a été trouvée sur le site ni dans le dépôt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX face aux alternatives",
        "content": [
          "Tous exécutent les modèles en local."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "MTPLX",
            "À choisir si": "Vous voulez la prédiction multi-tokens sur Mac",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[oMLX](/fr/power-local-llm/omlx-review)",
            "À choisir si": "Vous voulez un serveur MLX avec cache SSD",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-local-ai-review)",
            "À choisir si": "Vous voulez un moteur simple et multiplateforme",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "À choisir si": "Vous voulez une application graphique Mac, Windows ou Linux",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "MTPLX fonctionne-t-il sur un Mac Intel ou sous Windows ?",
            "a": "Non. Il exige Apple Silicon. Pour Linux, le projet recommande vLLM."
          },
          {
            "q": "Peut-on l’utiliser hors ligne ?",
            "a": "Oui pour le calcul : un modèle téléchargé tourne sur votre Mac. Téléchargements, recherche web et vérification des mises à jour utilisent le réseau."
          },
          {
            "q": "Les modèles ont-ils la même licence ?",
            "a": "Non. Les poids gardent la licence de leurs éditeurs ; vérifiez-la avant tout usage commercial."
          },
          {
            "q": "Faut-il Python pour l’application Mac ?",
            "a": "Selon le README, l’application installe elle-même son moteur, le contrôle des ventilateurs et la commande `mtplx`."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MTPLX mérite un essai sur un Mac de série M si vous voulez un serveur local réglé sur votre puce pour vos agents de code. Les chiffres de vitesse sont ceux du développeur."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mtplx.com](https://mtplx.com) — site, fonctions et prérequis.",
          "[mtplx.com/about](https://mtplx.com/about/) — auteur et société.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, installation et tableau mémoire.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — version 3.2.1, 29 décembre 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condition d’attribution de la licence.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Les meilleures applications de LLM local pour Mac](/fr/power-local-llm/best-local-llm-apps-mac) — quelle application installer et quelle mémoire prévoir.",
          "[Avis sur oMLX](/fr/power-local-llm/omlx-review) — un autre serveur basé sur MLX.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ja.webp",
    "title": "MTPLXレビュー：Macに合わせて速度を自動調整",
    "seoTitle": "MTPLXレビュー：Macに合わせて速度を自動調整",
    "intro": "MTPLXは、Apple Siliconで言語モデルを動かす無料のオープンソースMacアプリ兼コマンドラインツールです。このレビューでは、導入方法、必要メモリ、Mac内にとどまるデータ、代替ツールを説明します。",
    "metaDescription": "MTPLXは無料のMacアプリ兼CLI。お使いのMacを実測して最速の予測の深さを選びます。バージョン3.2.1の導入手順、モデル別の必要メモリ、代替ツールを紹介します。",
    "twitterDescription": "MTPLXは無料のMacアプリ兼CLI。お使いのMacを実測して最速の予測の深さを選びます。バージョン3.2.1の導入手順、モデル別の必要メモリ、代替ツールを紹介します。",
    "audience": "ローカルモデルをチャットやコーディングエージェントに使いたいApple SiliconのMacユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx レビュー",
      "mtplx mac",
      "mlx 推論サーバー",
      "投機的デコード mac",
      "ローカルllm apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**MTPLXはお使いのMacを実測し、そのMacで最も速いマルチトークン予測の深さを選ぶとプロジェクトは説明しています。** Apple Siliconでオープンモデルを動かす無料のオープンソースMacアプリ兼CLIで、バージョン3.2.1は2026年12月29日に公開されました。",
    "quickAnswerTop": {
      "ja": {
        "question": "Macのローカルモデルに MTPLX を試す理由は？",
        "answer": "READMEによると、予測の深さをお使いのマシンで調整し、通常の生成より速い設定がなければ何も保存せず、その旨を表示します。",
        "bullets": [
          "Apache-2.0ライセンスの無料ソフトです。",
          "Apple Silicon（M1〜M5）とmacOS 14以降が必要です。",
          "ワンクリックでClaude Code、Codex、OpenCode、Pi、Hermesをローカルサーバーにつなげます。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "MTPLXの入手",
        "anchor": "get-it"
      },
      {
        "label": "一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "必要メモリ",
        "anchor": "memory"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLXは、Apple Siliconでローカル言語モデルを動かすオープンソースのMacアプリとCLIです。"
          },
          {
            "type": "plain-terms",
            "text": "AIモデルを他社のサーバーではなく、お手元のMacで動かせます。"
          }
        ],
        "items": [
          "自動調整がMacを実測し、最速の予測の深さを保存します。",
          "C++とMetalによる独自エンジンで、Mac上でモデルを実行します。",
          "OpenAI・Anthropic互換APIを提供し、既定は127.0.0.1:8000です。",
          "Macアプリ（.dmg）、Homebrew、pipで導入できます。",
          "モデルはHugging Faceからダウンロードします。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはMTPLXを実機で試していません。本レビューはプロジェクトのリポジトリ、文書、Issueに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MTPLXの入手",
        "content": [
          "**MTPLXは無料で、Macアプリまたはコマンドラインパッケージとして入手できます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[mtplx.com](https://mtplx.com)"
          },
          {
            "項目": "Mac版ダウンロード（.dmg）",
            "リンク": "[ダウンロードページ](https://mtplx.com/download/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのMTPLX](https://github.com/youssofal/MTPLX)"
          },
          {
            "項目": "Homebrew",
            "リンク": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "項目": "pip",
            "リンク": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一覧",
        "columns": [
          "項目",
          "MTPLX"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "MTPLX": "3.2.1"
          },
          {
            "項目": "最終更新",
            "MTPLX": "2026年12月29日"
          },
          {
            "項目": "ライセンス",
            "MTPLX": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "MTPLX": "Mac（Apple Silicon、macOS 14以降）"
          },
          {
            "項目": "モデルの実行",
            "MTPLX": "対応（独自エンジン）"
          },
          {
            "項目": "価格",
            "MTPLX": "無料"
          },
          {
            "項目": "開発者",
            "MTPLX": "Youssof Altoukhi（YOYO Studios Inc.）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "MTPLXでできること",
        "content": [
          "**MTPLXはモデルを実行し、マルチトークン予測ヘッドで数トークン先を推測してから検証します。** 開発者によると既定の出力はロスレスで、予測なしの場合と同じ品質が保たれます。",
          "アプリには、ファイル添付とWeb検索に対応したチャット、ライブダッシュボード、ベンチマーク機能、モデルライブラリがあります。サーバーはClaude Code、Codex、OpenCode、Pi、Clineなどのコーディングエージェントと連携します。",
          "開発者は、128GBのMacBook Pro M5 MaxのLosslessモードで、Qwen 4 35B-A3Bが毎秒203トークンと報告しています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "numberedItems": [
          "[mtplx.com](https://mtplx.com/download/)からアプリを入手し、アプリケーションフォルダに移して開きます。ターミナルなら `brew install youssofal/mtplx/mtplx` です。",
          "メモリに合わせて提案されるモデルを選び、ダウンロードします。",
          "アプリがエンジン、ファン制御、`mtplx` コマンドを設定し、Macを実測して予測の深さを選びます。",
          "再生ボタンか `mtplx start` でサーバーを起動します。待ち受けは `127.0.0.1:8000` です。",
          "アプリからコーディングエージェントを起動するか、OpenAIやAnthropic対応のクライアントをこのアドレスに向けます。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "モデル別の必要メモリ",
        "content": [
          "**MTPLXにはApple Silicon（M1〜M5）とmacOS 14以降が必要で、アプリはメモリ容量に応じてモデルを提案します。** 一覧は3.2のREADMEに基づきます。"
        ],
        "columns": [
          "Macのメモリ",
          "アプリの提案"
        ],
        "rows": [
          {
            "Macのメモリ": "8–15 GB",
            "アプリの提案": "Qwen 3.5 4B"
          },
          {
            "Macのメモリ": "16–23 GB",
            "アプリの提案": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Macのメモリ": "24–35 GB",
            "アプリの提案": "Inkling 2 Mini"
          },
          {
            "Macのメモリ": "36–47 GB",
            "アプリの提案": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Macのメモリ": "48–95 GB",
            "アプリの提案": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Macのメモリ": "96GB以上",
            "アプリの提案": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "items": [
          "モデルはHugging Faceから取得してMac上で実行します。M1とM2には専用のFP16版があります。",
          "`mtplx inspect` で、実行前にモデルが検証済み、互換、非対応のいずれかを確認できます。",
          "重みのライセンスは公開元に従います。Mistral 5 NanoはMistral独自のオープンウェイトライセンスです。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**コーディングエージェントをローカルで使う。** `mtplx start pi` でサーバーを起動してPiを開きます。Claude Code、Codex、OpenCode、Hermesも同様です。",
          "**モデル変更後に再調整。** `mtplx tune --model <model> --retune` で予測の深さを測り直します。",
          "**複数モデルを提供。** `mtplx serve --jit --port 8000` はリクエストで指定された導入済みモデルを読み込みます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Rosetta上のPythonを使う。** MTPLXにはネイティブarm64のPython 3.11〜3.14が必要です。",
          "**Docker内から127.0.0.1を指定する。** `http://host.docker.internal:8000/v1` を使います。",
          "**`finish_reason: \"length\"` で回答が空。** モデルがまだ思考中です。`max_tokens` を増やしてください。",
          "**32GBでQwen 4 35Bを動かす。** READMEでは約4,000トークンしか使えず、Inkling 2 Miniを勧めています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**モデルはMac上で動きますが、MTPLXはネットワークから遮断されてはいません。**"
        ],
        "items": [
          "設定を変えない限り、サーバーは自分のMac（127.0.0.1）でのみ待ち受けます。",
          "モデルはHugging Faceから取得するため、初回設定にはインターネットが必要です。",
          "チャットのWeb検索と、変換モデルのHugging Faceへの公開はデータを外部に送ります。",
          "開発者によると、バージョン3.1.0からログは既定で非公開です。",
          "Codex 0.146は既定でWeb検索ツールを送るため、無効にするまでMTPLXはエラーを返します。",
          "MTPLXを組み込んだ製品を作る場合、[NOTICEファイル](https://github.com/youssofal/MTPLX/blob/main/NOTICE)は製品内に「Powered by MTPLX」を表示するよう求めています。",
          "2026年12月18日時点で、公式サイトにもリポジトリにもプライバシーポリシーは見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLXと代替ツールの比較",
        "content": [
          "いずれもモデルをローカルで実行します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "MTPLX",
            "向いている場合": "Macでマルチトークン予測を使いたい",
            "価格": "無料"
          },
          {
            "ツール": "[oMLX](/ja/power-local-llm/omlx-review)",
            "向いている場合": "SSDキャッシュ付きMLXサーバーが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-local-ai-review)",
            "向いている場合": "シンプルで複数OS対応の実行環境が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "向いている場合": "Mac・Windows・Linuxの画面付きアプリが欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Intel MacやWindowsで動きますか？",
            "a": "いいえ。Apple Siliconが必須です。Linuxではプロジェクトがvllmを推奨しています。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "推論は可能です。ダウンロード済みのモデルはMac上で動きます。ダウンロード、Web検索、更新確認はネットワークを使います。"
          },
          {
            "q": "モデルのライセンスも同じですか？",
            "a": "いいえ。モデルの重みは各公開元のライセンスに従います。商用利用前に確認してください。"
          },
          {
            "q": "MacアプリにPythonは必要ですか？",
            "a": "READMEによると、アプリがエンジン、ファン制御、`mtplx` コマンドを自分で設定します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "自分のチップに合わせて調整したローカルサーバーをコーディングエージェントに使いたいなら、MシリーズのMacで試す価値があります。速度の数値は開発者によるものです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[mtplx.com](https://mtplx.com) — 公式サイト：機能と要件.",
          "[mtplx.com/about](https://mtplx.com/about/) — 開発者と会社.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README：導入方法とメモリ表.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — バージョン3.2.1, 2026年12月29日.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — ライセンスの帰属表示条件.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Mac向けローカルLLMアプリのおすすめ](/ja/power-local-llm/best-local-llm-apps-mac) — どのアプリを入れるか、必要なメモリはどれくらいか.",
          "[oMLXレビュー](/ja/power-local-llm/omlx-review) — MLXベースの別のサーバー.",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-zh.webp",
    "title": "MTPLX 评测：按你的 Mac 自动调速的本地大模型",
    "seoTitle": "MTPLX 评测：按你的 Mac 自动调速的本地大模型",
    "intro": "MTPLX是一款免费开源的Mac应用和命令行工具，用于在Apple Silicon上运行语言模型。本文介绍安装方式、模型所需内存、哪些数据留在Mac上，以及可替代的工具。",
    "metaDescription": "MTPLX 是免费的 Mac 应用和命令行工具，会实测你的 Mac 并选出最快的预测深度。本文介绍 3.2.1 版本的安装步骤、各模型所需内存、常见错误和替代工具。",
    "twitterDescription": "MTPLX 是免费的 Mac 应用和命令行工具，会实测你的 Mac 并选出最快的预测深度。本文介绍 3.2.1 版本的安装步骤、各模型所需内存、常见错误和替代工具。",
    "audience": "想用本地模型聊天或驱动编程智能体的Apple Silicon Mac用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx评测",
      "mtplx mac",
      "mlx推理服务器",
      "投机解码 mac",
      "本地大模型 apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**据项目介绍，MTPLX 会实测你的 Mac，并选出在这台机器上最快的多 token 预测深度。** 这是一款免费开源的 Mac 应用和命令行工具，在 Apple Silicon 上运行开放模型；3.2.1 版于 2026年12月29日发布。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么在 Mac 上用 MTPLX 跑本地模型？",
        "answer": "据 README，它在你的机器上调节预测深度；如果没有任何深度快过普通解码，就不保存任何设置并如实提示。",
        "bullets": [
          "Apache-2.0 许可，免费。",
          "需要 Apple Silicon（M1 至 M5）和 macOS 14 或更高版本。",
          "一键启动连接本地服务器的 Claude Code、Codex、OpenCode、Pi 或 Hermes。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "内存需求",
        "anchor": "memory"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "label": "延伸阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX是一款开源的Mac应用和命令行工具，用于在Apple Silicon上运行本地语言模型。"
          },
          {
            "type": "plain-terms",
            "text": "它让AI模型在你的Mac上运行，而不是在别人的服务器上。"
          }
        ],
        "items": [
          "自动调优会实测你的 Mac 并保存最快的预测深度。",
          "使用自研的C++与Metal引擎，在Mac本机运行模型。",
          "提供兼容OpenAI和Anthropic的API，默认地址为127.0.0.1:8000。",
          "可通过Mac应用（.dmg）、Homebrew或pip安装。",
          "模型从Hugging Face下载。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 MTPLX 进行实测。本评测依据该项目的代码仓库、文档和问题追踪。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取MTPLX",
        "content": [
          "**MTPLX免费提供，可选Mac应用或命令行软件包。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[mtplx.com](https://mtplx.com)"
          },
          {
            "项目": "Mac版下载（.dmg）",
            "链接": "[下载页面](https://mtplx.com/download/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub上的MTPLX](https://github.com/youssofal/MTPLX)"
          },
          {
            "项目": "Homebrew",
            "链接": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "项目": "pip",
            "链接": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "MTPLX"
        ],
        "rows": [
          {
            "项目": "版本",
            "MTPLX": "3.2.1"
          },
          {
            "项目": "最近更新",
            "MTPLX": "2026年12月29日"
          },
          {
            "项目": "许可证",
            "MTPLX": "Apache-2.0"
          },
          {
            "项目": "平台",
            "MTPLX": "Mac，Apple Silicon，macOS 14及以上"
          },
          {
            "项目": "自行运行模型",
            "MTPLX": "是，内置引擎"
          },
          {
            "项目": "价格",
            "MTPLX": "免费"
          },
          {
            "项目": "开发者",
            "MTPLX": "Youssof Altoukhi（YOYO Studios Inc.）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "MTPLX能做什么",
        "content": [
          "**MTPLX运行模型时，利用其多token预测头提前猜测若干token，再进行校验。** 开发者称默认输出是无损的，即质量与不使用预测时相同。",
          "应用内含支持附件和联网搜索的聊天窗口、实时仪表盘、基准测试工具和模型库。服务器可配合Claude Code、Codex、OpenCode、Pi和Cline等编程智能体使用。",
          "开发者称，在 128 GB 的 MacBook Pro M5 Max 上以 Lossless 模式运行 Qwen 4 35B-A3B 可达每秒 203 个 token。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "设置步骤",
        "numberedItems": [
          "从 [mtplx.com](https://mtplx.com/download/) 下载应用，拖入“应用程序”并打开。终端安装：`brew install youssofal/mtplx/mtplx`。",
          "按内存大小接受应用推荐的模型并下载。",
          "应用会配置引擎、风扇控制和 `mtplx` 命令，然后实测你的 Mac 以选择解码深度。",
          "用播放按钮或 `mtplx start` 启动服务器，监听地址为 `127.0.0.1:8000`。",
          "从应用中启动编程智能体，或让任意 OpenAI、Anthropic 客户端指向该地址。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "各模型所需内存",
        "content": [
          "**MTPLX 需要 Apple Silicon（M1 至 M5）和 macOS 14 或更高版本；应用会按内存大小推荐模型。** 下表出自 3.2 版 README。"
        ],
        "columns": [
          "Mac 内存",
          "应用推荐"
        ],
        "rows": [
          {
            "Mac 内存": "8–15 GB",
            "应用推荐": "Qwen 3.5 4B"
          },
          {
            "Mac 内存": "16–23 GB",
            "应用推荐": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Mac 内存": "24–35 GB",
            "应用推荐": "Inkling 2 Mini"
          },
          {
            "Mac 内存": "36–47 GB",
            "应用推荐": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Mac 内存": "48–95 GB",
            "应用推荐": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Mac 内存": "96 GB 及以上",
            "应用推荐": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "模型从 Hugging Face 下载后在 Mac 上运行；M1 和 M2 有专门的 FP16 版本。",
          "`mtplx inspect` 会在运行前说明模型是已验证、兼容还是不支持。",
          "模型权重沿用发布方许可；Mistral 5 Nano 使用 Mistral 自己的开放权重许可。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**本地运行编程智能体。** `mtplx start pi` 启动服务器并打开 Pi；Claude Code、Codex、OpenCode、Hermes 同理。",
          "**换模型后重新调优。** `mtplx tune --model <model> --retune` 重新测量各深度。",
          "**提供多个模型。** `mtplx serve --jit --port 8000` 按请求中的名称加载已安装的模型。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Rosetta 下运行 Python。** MTPLX 需要原生 arm64 的 Python 3.11 至 3.14。",
          "**在 Docker 内使用 127.0.0.1。** 应改用 `http://host.docker.internal:8000/v1`。",
          "**回答为空且 `finish_reason: \"length\"`。** 模型仍在思考，请调高 `max_tokens`。",
          "**在 32 GB 上运行 Qwen 4 35B。** README 称只能容纳约 4,000 token，建议改用 Inkling 2 Mini。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**模型在你的Mac上运行，但MTPLX并非与网络隔绝。**"
        ],
        "items": [
          "除非你修改设置，服务器只在本机（127.0.0.1）监听。",
          "模型从Hugging Face下载，因此首次设置需要联网。",
          "聊天中的联网搜索，以及将转换后的模型发布到Hugging Face，都会向外发送数据。",
          "开发者称，从3.1.0版起日志默认保密。",
          "Codex 0.146 默认发送网页搜索工具，在你关闭它之前，MTPLX 会返回错误。",
          "如果你基于MTPLX开发产品，其[NOTICE文件](https://github.com/youssofal/MTPLX/blob/main/NOTICE)要求在产品内显示“Powered by MTPLX”。",
          "截至2026年12月18日，官网和代码仓库中均未找到隐私政策。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX与替代工具对比",
        "content": [
          "以下工具都在本地运行模型。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "MTPLX",
            "适合的情况": "想在Mac上使用多token预测",
            "价格": "免费"
          },
          {
            "工具": "[oMLX](/zh/power-local-llm/omlx-review)",
            "适合的情况": "想要带SSD缓存的MLX服务器",
            "价格": "免费"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-local-ai-review)",
            "适合的情况": "想要简单的跨平台运行环境",
            "价格": "免费"
          },
          {
            "工具": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "适合的情况": "想要Mac、Windows或Linux图形应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "MTPLX能在Intel Mac或Windows上运行吗？",
            "a": "不能。它需要Apple Silicon。Linux用户，项目建议使用vLLM。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "推理可以离线：下载好的模型在你的 Mac 上运行。下载、网页搜索和更新检查需要网络。"
          },
          {
            "q": "模型也适用同一许可证吗？",
            "a": "不。模型权重沿用各发布方的许可证，商用前请逐一确认。"
          },
          {
            "q": "使用Mac应用需要安装Python吗？",
            "a": "据 README，应用会自行配置引擎、风扇控制和 `mtplx` 命令。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想让编程智能体使用按自己芯片调优的本地服务器，值得在 M 系列 Mac 上试试 MTPLX。速度数据来自开发者。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[mtplx.com](https://mtplx.com) — 官网：功能与系统要求.",
          "[mtplx.com/about](https://mtplx.com/about/) — 开发者与公司.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README：安装方式与内存表.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — 版本 3.2.1, 2026年12月29日.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — 许可证的署名条件.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Mac最佳本地大模型应用](/zh/power-local-llm/best-local-llm-apps-mac) — 该装哪个应用、需要多少内存.",
          "[oMLX评测](/zh/power-local-llm/omlx-review) — 另一款基于MLX的服务器.",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-pt.webp",
    "title": "MTPLX Review: LLMs locais ajustados ao seu próprio Mac",
    "seoTitle": "MTPLX Review: LLMs locais ajustados ao seu próprio Mac",
    "intro": "O MTPLX é um app para Mac e ferramenta de linha de comando, gratuito e de código aberto, que roda modelos de linguagem no Apple Silicon. Veja como instalar, quanta memória os modelos pedem, o que fica no seu Mac e quais são as alternativas.",
    "metaDescription": "MTPLX: app para Mac e CLI gratuita que mede seu Mac e escolhe a profundidade de decodificação mais rápida. Versão 3.2.1, instalação e memória.",
    "twitterDescription": "MTPLX: app para Mac e CLI gratuita que mede seu Mac e escolhe a profundidade de decodificação mais rápida. Versão 3.2.1, instalação e memória.",
    "audience": "Usuários de Mac com Apple Silicon que querem usar modelos locais em chat ou agentes de código.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx análise",
      "mtplx mac",
      "servidor de inferência mlx",
      "decodificação especulativa mac",
      "llm local apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**Segundo o projeto, o MTPLX mede o seu próprio Mac e escolhe a profundidade de previsão de vários tokens que roda mais rápido nele.** O app para Mac e CLI, gratuito e de código aberto, executa modelos abertos no Apple Silicon; a versão 3.2.1 saiu em 29 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o MTPLX para modelos locais no Mac?",
        "answer": "Segundo o README, ele ajusta a profundidade de previsão na sua máquina e, se nada superar a decodificação normal, não salva nada e avisa.",
        "bullets": [
          "Gratuito sob a licença Apache-2.0.",
          "Exige Apple Silicon (M1 a M5) e macOS 14 ou mais recente.",
          "Um clique abre Claude Code, Codex, OpenCode, Pi ou Hermes no servidor local."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Memória necessária",
        "anchor": "memory"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O MTPLX é um app de código aberto para Mac, com CLI, que roda modelos de linguagem locais no Apple Silicon."
          },
          {
            "type": "plain-terms",
            "text": "Ele faz um modelo de IA rodar no seu Mac, e não no servidor de outra empresa."
          }
        ],
        "items": [
          "O ajuste automático mede seu Mac e salva a profundidade de previsão mais rápida.",
          "Roda os modelos no próprio Mac, com motor próprio em C++ e Metal.",
          "Oferece uma API compatível com OpenAI e Anthropic, por padrão em 127.0.0.1:8000.",
          "Instala como app de Mac (.dmg), pelo Homebrew ou pelo pip.",
          "Os modelos são baixados do Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o MTPLX na prática. Esta análise se baseia no repositório, na documentação e nas issues do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o MTPLX",
        "content": [
          "**O MTPLX é gratuito, como app de Mac ou pacote de linha de comando.**"
        ],
        "columns": [
          "Recurso",
          "Link"
        ],
        "rows": [
          {
            "Recurso": "Site",
            "Link": "[mtplx.com](https://mtplx.com)"
          },
          {
            "Recurso": "Download para Mac (.dmg)",
            "Link": "[Página de download](https://mtplx.com/download/)"
          },
          {
            "Recurso": "Código-fonte",
            "Link": "[MTPLX no GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "Recurso": "Homebrew",
            "Link": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "Recurso": "pip",
            "Link": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "MTPLX"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "MTPLX": "3.2.1"
          },
          {
            "Atributo": "Última atualização",
            "MTPLX": "29 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "MTPLX": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "MTPLX": "Mac, Apple Silicon, macOS 14 ou posterior"
          },
          {
            "Atributo": "Roda modelos",
            "MTPLX": "Sim, motor próprio"
          },
          {
            "Atributo": "Preço",
            "MTPLX": "Gratuito"
          },
          {
            "Atributo": "Autor",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "O que o MTPLX faz",
        "content": [
          "**O MTPLX roda um modelo, usa as cabeças de previsão de vários tokens para se adiantar e depois verifica o resultado.** Segundo o desenvolvedor, a saída padrão é sem perdas, com a mesma qualidade de rodar sem previsão.",
          "O app tem chat com anexos e busca na web, painel ao vivo, teste de desempenho e biblioteca de modelos. O servidor funciona com agentes de código como Claude Code, Codex, OpenCode, Pi e Cline.",
          "O desenvolvedor informa 203 tokens por segundo com o Qwen 4 35B-A3B no modo Lossless em um MacBook Pro M5 Max de 128 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Baixe o app em [mtplx.com](https://mtplx.com/download/), arraste para Aplicativos e abra. No terminal: `brew install youssofal/mtplx/mtplx`.",
          "Aceite o modelo sugerido para a sua memória e baixe-o.",
          "O app configura o motor, o controle das ventoinhas e o comando `mtplx`, depois mede seu Mac para escolher a profundidade de decodificação.",
          "Inicie o servidor pelo botão de play ou com `mtplx start`; ele escuta em `127.0.0.1:8000`.",
          "Abra um agente de código pelo app ou aponte um cliente OpenAI ou Anthropic para esse endereço."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memória necessária por modelo",
        "content": [
          "**O MTPLX exige Apple Silicon (M1 a M5) e macOS 14 ou mais recente; o app sugere um modelo conforme a memória.** A lista vem do README 3.2."
        ],
        "columns": [
          "Memória do Mac",
          "O app sugere"
        ],
        "rows": [
          {
            "Memória do Mac": "8–15 GB",
            "O app sugere": "Qwen 3.5 4B"
          },
          {
            "Memória do Mac": "16–23 GB",
            "O app sugere": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Memória do Mac": "24–35 GB",
            "O app sugere": "Inkling 2 Mini"
          },
          {
            "Memória do Mac": "36–47 GB",
            "O app sugere": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Memória do Mac": "48–95 GB",
            "O app sugere": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Memória do Mac": "96 GB ou mais",
            "O app sugere": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "Os modelos são baixados do Hugging Face e rodam no Mac; M1 e M2 têm versões FP16 próprias.",
          "`mtplx inspect` informa antes da execução se um modelo é verificado, compatível ou sem suporte.",
          "Os pesos mantêm a licença de quem os publica; o Mistral 5 Nano usa a licença open-weight da Mistral."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Rodar um agente de código localmente.** `mtplx start pi` inicia o servidor e abre o Pi; o mesmo vale para Claude Code, Codex, OpenCode e Hermes.",
          "**Reajustar ao trocar de modelo.** `mtplx tune --model <model> --retune` mede as profundidades de novo.",
          "**Servir vários modelos.** `mtplx serve --jit --port 8000` carrega o modelo instalado que a requisição pedir."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Rodar Python sob Rosetta.** O MTPLX exige Python arm64 nativo 3.11 a 3.14.",
          "**Usar 127.0.0.1 de dentro do Docker.** Ali use `http://host.docker.internal:8000/v1`.",
          "**Resposta vazia com `finish_reason: \"length\"`.** O modelo ainda estava raciocinando; aumente `max_tokens`.",
          "**Rodar o Qwen 4 35B com 32 GB.** Segundo o README cabem só uns 4.000 tokens; ele sugere o Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Os modelos rodam no seu Mac, mas o MTPLX não fica isolado da rede.**"
        ],
        "items": [
          "O servidor só escuta no seu próprio Mac (127.0.0.1), a menos que você mude isso.",
          "Os modelos vêm do Hugging Face, então a primeira configuração precisa de internet.",
          "A busca na web no chat e a publicação de um modelo convertido no Hugging Face enviam dados para fora.",
          "Segundo o desenvolvedor, os logs são privados por padrão desde a versão 3.1.0.",
          "O Codex 0.146 envia por padrão uma ferramenta de busca na web, que o MTPLX recusa com erro até você desativá-la.",
          "Se você criar um produto sobre o MTPLX, o [arquivo NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) pede que “Powered by MTPLX” apareça dentro do produto.",
          "Em 18 de dezembro de 2026, nenhuma política de privacidade foi encontrada no site nem no repositório."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX e as alternativas",
        "content": [
          "Todas rodam modelos localmente."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "MTPLX",
            "Escolha quando": "Você quer previsão de vários tokens no Mac",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[oMLX](/pt/power-local-llm/omlx-review)",
            "Escolha quando": "Você quer um servidor MLX com cache em SSD",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-local-ai-review)",
            "Escolha quando": "Você quer um motor simples e multiplataforma",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Escolha quando": "Você quer um app gráfico para Mac, Windows ou Linux",
            "Preço": "Gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O MTPLX roda em Mac Intel ou no Windows?",
            "a": "Não. Ele exige Apple Silicon. Para Linux, o projeto recomenda o vLLM."
          },
          {
            "q": "Dá para usar sem internet?",
            "a": "Sim para a inferência: um modelo baixado roda no seu Mac. Downloads, busca na web e verificação de atualizações usam a rede."
          },
          {
            "q": "Os modelos têm a mesma licença?",
            "a": "Não. Os pesos mantêm as licenças de quem os publicou; confira antes de uso comercial."
          },
          {
            "q": "Preciso de Python para o app de Mac?",
            "a": "Segundo o README, o app configura sozinho o motor, o controle das ventoinhas e o comando `mtplx`."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "Vale experimentar o MTPLX em um Mac da série M se você quer um servidor local ajustado ao seu chip para agentes de código. Os números de velocidade são do próprio desenvolvedor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[mtplx.com](https://mtplx.com) — site, recursos e requisitos.",
          "[mtplx.com/about](https://mtplx.com/about/) — autor e empresa.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, instalação e tabela de memória.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — versão 3.2.1, 29 de dezembro de 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condição de atribuição da licença.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Melhores apps de LLM local para Mac](/pt/power-local-llm/best-local-llm-apps-mac) — qual app instalar e quanta memória você precisa.",
          "[Análise do oMLX](/pt/power-local-llm/omlx-review) — outro servidor baseado em MLX.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ar.webp",
    "title": "مراجعة MTPLX: سرعة نماذج محلية مضبوطة على جهاز Mac لديك",
    "seoTitle": "مراجعة MTPLX: سرعة نماذج محلية مضبوطة على جهاز Mac لديك",
    "intro": "MTPLX تطبيق لأجهزة Mac وأداة سطر أوامر، مجاني ومفتوح المصدر، يشغّل النماذج اللغوية على Apple Silicon. تشرح هذه المراجعة التثبيت والذاكرة المطلوبة وما يبقى على جهازك والبدائل المتاحة.",
    "metaDescription": "MTPLX تطبيق Mac وأداة CLI مجانية تقيس جهازك وتختار عمق التنبؤ الأسرع. الإصدار 3.2.1 وخطوات الإعداد وجدول الذاكرة والبدائل.",
    "twitterDescription": "MTPLX تطبيق Mac وأداة CLI مجانية تقيس جهازك وتختار عمق التنبؤ الأسرع. الإصدار 3.2.1 وخطوات الإعداد وجدول الذاكرة والبدائل.",
    "audience": "مستخدمو أجهزة Mac بمعالجات Apple Silicon الذين يريدون نماذج محلية للمحادثة أو لوكلاء البرمجة.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "مراجعة mtplx",
      "mtplx mac",
      "خادم استدلال mlx",
      "فك الترميز التخميني mac",
      "llm محلي apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**يقيس MTPLX جهاز Mac لديك، بحسب المشروع، ويختار عمق التنبؤ متعدد الرموز الأسرع عليه.** وهو تطبيق Mac وأداة CLI مجانية مفتوحة المصدر تشغّل النماذج المفتوحة على Apple Silicon، وصدر الإصدار 3.2.1 في 29 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب MTPLX للنماذج المحلية على Mac؟",
        "answer": "بحسب ملف README، يضبط عمق التنبؤ على جهازك، وإن لم يتفوق أي عمق على التوليد العادي فلا يحفظ شيئًا ويُعلمك بذلك.",
        "bullets": [
          "مجاني برخصة Apache-2.0.",
          "يتطلب Apple Silicon (من M1 إلى M5) ونظام macOS 14 أو أحدث.",
          "بنقرة واحدة تشغّل Claude Code أو Codex أو OpenCode أو Pi أو Hermes على الخادم المحلي."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على MTPLX",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات الذاكرة",
        "anchor": "memory"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX تطبيق مفتوح المصدر لأجهزة Mac مع CLI لتشغيل النماذج اللغوية محليًا على Apple Silicon."
          },
          {
            "type": "plain-terms",
            "text": "يجعل نموذج الذكاء الاصطناعي يعمل على جهازك بدلًا من خادم طرف آخر."
          }
        ],
        "items": [
          "يقيس الضبط التلقائي جهازك ويحفظ عمق التنبؤ الأسرع.",
          "يشغّل النماذج على الجهاز نفسه بمحرك خاص مبني بـ C++ و Metal.",
          "يوفر واجهة API متوافقة مع OpenAI و Anthropic على العنوان 127.0.0.1:8000 افتراضيًا.",
          "يُثبَّت كتطبيق Mac (.dmg) أو عبر Homebrew أو pip.",
          "تُنزَّل النماذج من Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة MTPLX عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه ومتتبّع المشكلات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على MTPLX",
        "content": [
          "**MTPLX مجاني، ويتوفر كتطبيق Mac أو كحزمة سطر أوامر.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[mtplx.com](https://mtplx.com)"
          },
          {
            "العنصر": "تنزيل لأجهزة Mac (.dmg)",
            "الرابط": "[صفحة التنزيل](https://mtplx.com/download/)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[MTPLX على GitHub](https://github.com/youssofal/MTPLX)"
          },
          {
            "العنصر": "Homebrew",
            "الرابط": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "العنصر": "pip",
            "الرابط": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "MTPLX"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "MTPLX": "3.2.1"
          },
          {
            "السمة": "آخر تحديث",
            "MTPLX": "29 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "MTPLX": "Apache-2.0"
          },
          {
            "السمة": "المنصة",
            "MTPLX": "Mac بمعالج Apple Silicon، macOS 14 أو أحدث"
          },
          {
            "السمة": "يشغّل النماذج",
            "MTPLX": "نعم، محرك مدمج"
          },
          {
            "السمة": "السعر",
            "MTPLX": "مجاني"
          },
          {
            "السمة": "المطوّر",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "ماذا يفعل MTPLX",
        "content": [
          "**يشغّل MTPLX النموذج ويستخدم رؤوس التنبؤ المتعدد لتخمين عدة رموز مقدمًا ثم يتحقق منها.** يقول المطوّر إن المخرجات الافتراضية دون فقدان، أي بجودة التشغيل دون تنبؤ نفسها.",
          "يضم التطبيق نافذة محادثة تدعم المرفقات والبحث في الويب، ولوحة متابعة مباشرة، وأداة قياس أداء، ومكتبة نماذج. يعمل الخادم مع وكلاء برمجة مثل Claude Code و Codex و OpenCode و Pi و Cline.",
          "يذكر المطوّر 203 رموز في الثانية لنموذج Qwen 4 35B-A3B في وضع Lossless على MacBook Pro M5 Max بذاكرة 128 GB."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "نزّل التطبيق من [mtplx.com](https://mtplx.com/download/) واسحبه إلى مجلد التطبيقات وافتحه. وفي الطرفية: `brew install youssofal/mtplx/mtplx`.",
          "اقبل النموذج الذي يقترحه التطبيق حسب ذاكرتك ونزّله.",
          "يجهّز التطبيق المحرك والتحكم بالمراوح وأمر `mtplx`، ثم يقيس جهازك لاختيار عمق التوليد.",
          "شغّل الخادم بزر التشغيل أو بالأمر `mtplx start`، وهو يستمع على `127.0.0.1:8000`.",
          "شغّل وكيل برمجة من التطبيق، أو وجّه أي عميل متوافق مع OpenAI أو Anthropic إلى هذا العنوان."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "الذاكرة المطلوبة لكل نموذج",
        "content": [
          "**يتطلب MTPLX شريحة Apple Silicon (من M1 إلى M5) ونظام macOS 14 أو أحدث، ويقترح التطبيق نموذجًا بحسب حجم الذاكرة.** القائمة من ملف README للإصدار 3.2."
        ],
        "columns": [
          "ذاكرة Mac",
          "يقترح التطبيق"
        ],
        "rows": [
          {
            "ذاكرة Mac": "8–15 GB",
            "يقترح التطبيق": "Qwen 3.5 4B"
          },
          {
            "ذاكرة Mac": "16–23 GB",
            "يقترح التطبيق": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "ذاكرة Mac": "24–35 GB",
            "يقترح التطبيق": "Inkling 2 Mini"
          },
          {
            "ذاكرة Mac": "36–47 GB",
            "يقترح التطبيق": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "ذاكرة Mac": "48–95 GB",
            "يقترح التطبيق": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "ذاكرة Mac": "96 GB فأكثر",
            "يقترح التطبيق": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "تُنزَّل النماذج من Hugging Face ثم تعمل على Mac، ولشريحتي M1 وM2 نسخ FP16 خاصة.",
          "يخبرك `mtplx inspect` قبل التشغيل إن كان النموذج موثَّقًا أو متوافقًا أو غير مدعوم.",
          "تحتفظ أوزان النماذج برخص ناشريها؛ ويخضع Mistral 5 Nano لرخصة Mistral الخاصة بالأوزان المفتوحة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**شغّل وكيل برمجة محليًا.** الأمر `mtplx start pi` يشغّل الخادم ويفتح Pi، وبالطريقة نفسها Claude Code وCodex وOpenCode وHermes.",
          "**أعد الضبط بعد تغيير النموذج.** الأمر `mtplx tune --model <model> --retune` يقيس الأعماق من جديد.",
          "**قدّم عدة نماذج.** الأمر `mtplx serve --jit --port 8000` يحمّل النموذج المثبّت الذي يسميه الطلب."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تشغيل Python عبر Rosetta.** يحتاج MTPLX إلى Python أصلي بمعمارية arm64 من 3.11 إلى 3.14.",
          "**استخدام 127.0.0.1 من داخل Docker.** استخدم هناك `http://host.docker.internal:8000/v1`.",
          "**إجابة فارغة مع `finish_reason: \"length\"`.** النموذج ما زال يفكر؛ ارفع `max_tokens`.",
          "**تشغيل Qwen 4 35B على 32 GB.** بحسب README لا يتسع إلا لنحو 4,000 رمز، ويقترح Inkling 2 Mini."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تعمل النماذج على جهازك، لكن MTPLX ليس معزولًا عن الشبكة.**"
        ],
        "items": [
          "يستمع الخادم على جهازك فقط (127.0.0.1) ما لم تغيّر ذلك.",
          "تأتي النماذج من Hugging Face، لذا يحتاج الإعداد الأول إلى الإنترنت.",
          "البحث في الويب داخل المحادثة ونشر نموذج محوّل على Hugging Face يرسلان بيانات إلى الخارج.",
          "يقول المطوّر إن السجلات خاصة افتراضيًا بدءًا من الإصدار 3.1.0.",
          "يرسل Codex 0.146 أداة بحث في الويب افتراضيًا، فيرفضها MTPLX برسالة خطأ إلى أن تعطّلها.",
          "إذا بنيت منتجًا على MTPLX فإن [ملف NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) يطلب إظهار \"Powered by MTPLX\" داخل المنتج.",
          "لم نعثر في 18 ديسمبر 2026 على سياسة خصوصية في الموقع أو المستودع."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX مقارنة بالبدائل",
        "content": [
          "جميعها تشغّل النماذج محليًا."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "MTPLX",
            "اخترها عندما": "تريد التنبؤ بعدة رموز على Mac",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[oMLX](/ar/power-local-llm/omlx-review)",
            "اخترها عندما": "تريد خادم MLX بتخزين مؤقت على SSD",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-local-ai-review)",
            "اخترها عندما": "تريد بيئة بسيطة متعددة الأنظمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "اخترها عندما": "تريد تطبيقًا رسوميًا لـ Mac أو Windows أو Linux",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل MTPLX على Mac بمعالج Intel أو على Windows؟",
            "a": "لا. يتطلب Apple Silicon. ولنظام Linux يوصي المشروع باستخدام vLLM."
          },
          {
            "q": "هل يمكن استخدامه دون اتصال؟",
            "a": "نعم للاستدلال: يعمل النموذج المنزَّل على جهازك. أما التنزيل والبحث في الويب والتحقق من التحديثات فتستخدم الشبكة."
          },
          {
            "q": "هل تخضع النماذج للترخيص نفسه؟",
            "a": "لا. تحتفظ أوزان النماذج بتراخيص ناشريها، فتحقق منها قبل الاستخدام التجاري."
          },
          {
            "q": "هل أحتاج إلى Python لتطبيق Mac؟",
            "a": "بحسب ملف README، يجهّز التطبيق بنفسه المحرك والتحكم بالمراوح وأمر `mtplx`."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "تستحق MTPLX التجربة على Mac من سلسلة M إن أردت خادمًا محليًا مضبوطًا على شريحتك لوكلاء البرمجة. أرقام السرعة صادرة عن المطوّر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[mtplx.com](https://mtplx.com) — الموقع والميزات والمتطلبات.",
          "[mtplx.com/about](https://mtplx.com/about/) — المطوّر والشركة.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README وطرق التثبيت وجدول الذاكرة.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — الإصدار 3.2.1, 29 ديسمبر 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — شرط نسبة العمل في الترخيص.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات LLM المحلية على Mac](/ar/power-local-llm/best-local-llm-apps-mac) — أي تطبيق تثبّت وكم تحتاج من الذاكرة.",
          "[مراجعة oMLX](/ar/power-local-llm/omlx-review) — خادم آخر مبني على MLX.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ko.webp",
    "title": "MTPLX 리뷰: 내 Mac에 맞춰 속도를 조정하는 로컬 LLM",
    "seoTitle": "MTPLX 리뷰: 내 Mac에 맞춰 속도를 조정하는 로컬 LLM",
    "intro": "MTPLX는 Apple Silicon에서 언어 모델을 실행하는 무료 오픈소스 Mac 앱 겸 명령줄 도구입니다. 설치 방법, 필요한 메모리, Mac에 남는 데이터, 대체 도구를 설명합니다.",
    "metaDescription": "MTPLX는 내 Mac을 측정해 가장 빠른 예측 깊이를 고르는 무료 Mac 앱 겸 CLI입니다. 3.2.1 버전의 설치 단계, 모델별 메모리, 대안을 정리했습니다.",
    "twitterDescription": "MTPLX는 내 Mac을 측정해 가장 빠른 예측 깊이를 고르는 무료 Mac 앱 겸 CLI입니다. 3.2.1 버전의 설치 단계, 모델별 메모리, 대안을 정리했습니다.",
    "audience": "채팅이나 코딩 에이전트에 로컬 모델을 쓰려는 Apple Silicon Mac 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mtplx review",
    "targetKeywords": [
      "mtplx 리뷰",
      "mtplx mac",
      "mlx 추론 서버",
      "추측 디코딩 mac",
      "로컬 llm apple silicon"
    ],
    "current_models_mentioned": [
      "Qwen 4 35B-A3B",
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**프로젝트 설명에 따르면 MTPLX는 사용자의 Mac을 직접 측정해 그 기기에서 가장 빠른 다중 토큰 예측 깊이를 고릅니다.** Apple Silicon에서 오픈 모델을 실행하는 무료 오픈소스 Mac 앱 겸 CLI이며, 3.2.1 버전은 2026년 12월 29일에 나왔습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mac에서 로컬 모델용으로 MTPLX를 써 볼 이유는?",
        "answer": "README에 따르면 사용자의 기기에서 예측 깊이를 조정하며, 일반 생성보다 빠른 설정이 없으면 아무것도 저장하지 않고 알려 줍니다.",
        "bullets": [
          "Apache-2.0 라이선스의 무료 소프트웨어입니다.",
          "Apple Silicon(M1~M5)과 macOS 14 이상이 필요합니다.",
          "클릭 한 번으로 Claude Code, Codex, OpenCode, Pi, Hermes를 로컬 서버에 연결합니다."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "MTPLX 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-mtplx"
      },
      {
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "필요 메모리",
        "anchor": "memory"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "개인정보와 제한",
        "anchor": "privacy"
      },
      {
        "label": "대체 도구",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MTPLX는 Apple Silicon에서 로컬 언어 모델을 실행하는 오픈소스 Mac 앱과 CLI입니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 모델을 다른 회사의 서버가 아니라 본인의 Mac에서 실행합니다."
          }
        ],
        "items": [
          "자동 조정이 Mac을 측정해 가장 빠른 예측 깊이를 저장합니다.",
          "C++와 Metal로 만든 자체 엔진으로 Mac에서 모델을 실행합니다.",
          "OpenAI와 Anthropic 호환 API를 제공하며 기본 주소는 127.0.0.1:8000입니다.",
          "Mac 앱(.dmg), Homebrew, pip로 설치합니다.",
          "모델은 Hugging Face에서 내려받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 MTPLX를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 이슈 목록을 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MTPLX 받기",
        "content": [
          "**MTPLX는 무료이며 Mac 앱 또는 명령줄 패키지로 제공됩니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[mtplx.com](https://mtplx.com)"
          },
          {
            "항목": "Mac용 다운로드(.dmg)",
            "링크": "[다운로드 페이지](https://mtplx.com/download/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 MTPLX](https://github.com/youssofal/MTPLX)"
          },
          {
            "항목": "Homebrew",
            "링크": "`brew install youssofal/mtplx/mtplx`"
          },
          {
            "항목": "pip",
            "링크": "`pip install mtplx`"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "MTPLX"
        ],
        "rows": [
          {
            "항목": "버전",
            "MTPLX": "3.2.1"
          },
          {
            "항목": "최종 업데이트",
            "MTPLX": "2026년 12월 29일"
          },
          {
            "항목": "라이선스",
            "MTPLX": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "MTPLX": "Mac, Apple Silicon, macOS 14 이상"
          },
          {
            "항목": "모델 직접 실행",
            "MTPLX": "예, 내장 엔진"
          },
          {
            "항목": "가격",
            "MTPLX": "무료"
          },
          {
            "항목": "개발자",
            "MTPLX": "Youssof Altoukhi (YOYO Studios Inc.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mtplx",
        "title": "MTPLX가 하는 일",
        "content": [
          "**MTPLX는 모델을 실행하면서 다중 토큰 예측 헤드로 여러 토큰을 미리 추측한 뒤 검증합니다.** 개발자에 따르면 기본 출력은 무손실이어서 예측 없이 실행할 때와 품질이 같습니다.",
          "앱에는 파일 첨부와 웹 검색이 가능한 채팅, 실시간 대시보드, 벤치마크 도구, 모델 라이브러리가 있습니다. 서버는 Claude Code, Codex, OpenCode, Pi, Cline 같은 코딩 에이전트와 연동됩니다.",
          "개발자에 따르면 128 GB MacBook Pro M5 Max의 Lossless 모드에서 Qwen 4 35B-A3B는 초당 203 토큰입니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "설정 단계",
        "numberedItems": [
          "[mtplx.com](https://mtplx.com/download/)에서 앱을 내려받아 응용 프로그램 폴더로 옮겨 엽니다. 터미널에서는 `brew install youssofal/mtplx/mtplx`입니다.",
          "메모리에 맞춰 추천되는 모델을 선택해 내려받습니다.",
          "앱이 엔진, 팬 제어, `mtplx` 명령을 설정한 뒤 Mac을 측정해 예측 깊이를 고릅니다.",
          "재생 버튼이나 `mtplx start`로 서버를 시작합니다. `127.0.0.1:8000`에서 대기합니다.",
          "앱에서 코딩 에이전트를 실행하거나 OpenAI·Anthropic 호환 클라이언트를 이 주소로 연결합니다."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "모델별 필요 메모리",
        "content": [
          "**MTPLX는 Apple Silicon(M1~M5)과 macOS 14 이상이 필요하며, 앱이 메모리 크기에 맞는 모델을 추천합니다.** 목록은 3.2 README 기준입니다."
        ],
        "columns": [
          "Mac 메모리",
          "앱 추천"
        ],
        "rows": [
          {
            "Mac 메모리": "8–15 GB",
            "앱 추천": "Qwen 3.5 4B"
          },
          {
            "Mac 메모리": "16–23 GB",
            "앱 추천": "MiMo V2.6 Qwen 9B (M1/M2: Qwen 3.5 9B)"
          },
          {
            "Mac 메모리": "24–35 GB",
            "앱 추천": "Inkling 2 Mini"
          },
          {
            "Mac 메모리": "36–47 GB",
            "앱 추천": "Qwen 4 35B-A3B (Bare Speed)"
          },
          {
            "Mac 메모리": "48–95 GB",
            "앱 추천": "Qwen 4 35B-A3B (Optimized Speed)"
          },
          {
            "Mac 메모리": "96 GB 이상",
            "앱 추천": "Qwen 4 35B-A3B (Optimized Quality)"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "모델은 Hugging Face에서 내려받아 Mac에서 실행하며, M1·M2용 FP16 빌드가 따로 있습니다.",
          "`mtplx inspect`로 실행 전에 검증됨, 호환, 미지원 여부를 확인할 수 있습니다.",
          "모델 가중치는 배포처의 라이선스를 따르며, Mistral 5 Nano는 Mistral의 자체 오픈 웨이트 라이선스입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**코딩 에이전트를 로컬에서 실행.** `mtplx start pi`는 서버를 시작하고 Pi를 엽니다. Claude Code, Codex, OpenCode, Hermes도 같습니다.",
          "**모델을 바꾼 뒤 다시 조정.** `mtplx tune --model <model> --retune`으로 깊이를 다시 측정합니다.",
          "**여러 모델 제공.** `mtplx serve --jit --port 8000`은 요청에 지정된 설치 모델을 불러옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Rosetta에서 Python 실행.** MTPLX에는 네이티브 arm64 Python 3.11~3.14가 필요합니다.",
          "**Docker 안에서 127.0.0.1 사용.** `http://host.docker.internal:8000/v1`을 사용하십시오.",
          "**`finish_reason: \"length\"`와 빈 답변.** 모델이 아직 추론 중입니다. `max_tokens`를 늘리십시오.",
          "**32 GB에서 Qwen 4 35B 실행.** README에 따르면 약 4,000 토큰만 쓸 수 있어 Inkling 2 Mini를 권합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한",
        "content": [
          "**모델은 Mac에서 실행되지만 MTPLX가 네트워크와 차단된 것은 아닙니다.**"
        ],
        "items": [
          "설정을 바꾸지 않으면 서버는 본인 Mac(127.0.0.1)에서만 접속을 받습니다.",
          "모델을 Hugging Face에서 받으므로 처음 설정할 때 인터넷이 필요합니다.",
          "채팅의 웹 검색과 변환한 모델을 Hugging Face에 게시하는 기능은 데이터를 외부로 보냅니다.",
          "개발자에 따르면 3.1.0 버전부터 로그는 기본적으로 비공개입니다.",
          "Codex 0.146은 기본적으로 웹 검색 도구를 보내며, 끄기 전까지 MTPLX는 오류를 반환합니다.",
          "MTPLX를 기반으로 제품을 만들면 [NOTICE 파일](https://github.com/youssofal/MTPLX/blob/main/NOTICE)에 따라 제품 안에 \"Powered by MTPLX\"를 표시해야 합니다.",
          "2026년 12월 18일 기준으로 웹사이트와 저장소에서 개인정보 처리방침을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MTPLX와 대체 도구",
        "content": [
          "모두 모델을 로컬에서 실행합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "MTPLX",
            "이럴 때 선택": "Mac에서 다중 토큰 예측을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[oMLX](/ko/power-local-llm/omlx-review)",
            "이럴 때 선택": "SSD 캐시가 있는 MLX 서버를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-local-ai-review)",
            "이럴 때 선택": "간단한 크로스 플랫폼 런타임을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "이럴 때 선택": "Mac, Windows, Linux용 그래픽 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Intel Mac이나 Windows에서 실행됩니까?",
            "a": "아니요. Apple Silicon이 필요합니다. Linux에서는 프로젝트가 vLLM을 권장합니다."
          },
          {
            "q": "오프라인에서 쓸 수 있습니까?",
            "a": "추론은 가능합니다. 내려받은 모델은 Mac에서 실행됩니다. 다운로드, 웹 검색, 업데이트 확인은 네트워크를 사용합니다."
          },
          {
            "q": "모델에도 같은 라이선스가 적용됩니까?",
            "a": "아니요. 모델 가중치는 각 배포자의 라이선스를 따르므로 상업적 사용 전에 확인해야 합니다."
          },
          {
            "q": "Mac 앱에 Python이 필요합니까?",
            "a": "README에 따르면 앱이 엔진, 팬 제어, `mtplx` 명령을 직접 설정합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "내 칩에 맞춘 로컬 서버를 코딩 에이전트에 쓰고 싶다면 M 시리즈 Mac에서 MTPLX를 써 볼 만합니다. 속도 수치는 개발자가 발표한 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[mtplx.com](https://mtplx.com) — 웹사이트: 기능과 요구 사항.",
          "[mtplx.com/about](https://mtplx.com/about/) — 개발자와 회사.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README: 설치 방법과 메모리 표.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — 버전 3.2.1, 2026년 12월 29일.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — 라이선스의 저작자 표시 조건.",
          "[Troubleshooting](https://github.com/youssofal/MTPLX/blob/main/docs/troubleshooting.md)",
          "[mtplx.com/faq](https://mtplx.com/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Mac용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-mac) — 어떤 앱을 설치할지와 필요한 메모리.",
          "[oMLX 리뷰](/ko/power-local-llm/omlx-review) — MLX 기반의 다른 서버.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
