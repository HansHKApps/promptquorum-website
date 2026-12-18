// MTPLX Review: Mac app and CLI for local LLMs on Apple Silicon
// Slug: mtplx-review
// Facts read 2026-12-18 from mtplx.com (home, download, about), github.com/youssofal/MTPLX (README, releases, LICENSE, NOTICE). Not hands-on tested, no network capture.
// Speed and memory figures are the developer's own. Stale-project warning is OFF (v3.1.0, 2026-12-14).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-en.webp",
    "title": "MTPLX Review: Run Local LLMs on Apple Silicon",
    "seoTitle": "MTPLX Review: A Local LLM Server for Apple Silicon",
    "intro": "MTPLX is a free, open-source Mac app and command-line tool that runs language models on Apple Silicon. This review covers how to install it, how much memory its models need, what stays on your Mac and what to use instead.",
    "metaDescription": "MTPLX is a free Mac app and CLI for local LLMs on Apple Silicon, with an OpenAI-compatible server. Install options, memory needs and limits.",
    "twitterDescription": "MTPLX review: a free local LLM app for Apple Silicon. Sources checked, not hands-on tested.",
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
      "Qwen 3.8 27B",
      "Qwen 3.5 9B"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "M5 Max"
    ],
    "leadAnswerBlock": "**MTPLX is a Mac app and CLI that runs open models on your own Apple Silicon Mac and uses multi-token prediction to raise generation speed.** This review covers version 3.1.0, released on 14 December 2026, and rests on the project’s website and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Should you use MTPLX to run local models on a Mac?",
        "answer": "It is worth trying if you have an M-series Mac and want a local server for coding agents. It does not run on Windows, Linux or Intel Macs.",
        "bullets": [
          "Free, under the Apache-2.0 licence.",
          "Needs macOS 14 or later.",
          "The strongest models in its catalog need 36 GB of memory or more."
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
        "label": "Memory Needs",
        "anchor": "memory"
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
          "Runs models on the Mac itself, with its own C++ and Metal engine.",
          "Serves an OpenAI- and Anthropic-compatible API, by default on 127.0.0.1:8000.",
          "Install as a Mac app (.dmg), with Homebrew or with pip.",
          "Model downloads come from Hugging Face.",
          "The chat window can also search the web, which then leaves your Mac."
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
        ],
        "note": "No privacy policy was found on the website or in the repository on 18 December 2026."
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
            "MTPLX": "3.1.0"
          },
          {
            "Attribute": "Last updated",
            "MTPLX": "14 December 2026"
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
          "The developer reports 203 tokens per second for Qwen 4 35B-A3B on a MacBook Pro M5 Max with 128 GB. PromptQuorum did not measure this, and older chips will be slower, as the website also says."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memory Needs by Model",
        "content": [
          "**The developer’s own table gives these minimums.** Peak use depends on context length."
        ],
        "columns": [
          "Model pack",
          "Mac memory"
        ],
        "rows": [
          {
            "Model pack": "Qwen 3.5 4B",
            "Mac memory": "8 GB+ (original 4B pack)"
          },
          {
            "Model pack": "Qwen 3.5 9B",
            "Mac memory": "16 GB+ for the 9B model"
          },
          {
            "Model pack": "Qwen 3.8 27B",
            "Mac memory": "32 GB+"
          },
          {
            "Model pack": "Qwen 4 35B-A3B (Bare Speed)",
            "Mac memory": "36 GB+ (tight on 32 GB)"
          },
          {
            "Model pack": "Qwen 3.8 Flash-Next 125B",
            "Mac memory": "96 GB+"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Models run on your Mac, but MTPLX is not cut off from the network.** PromptQuorum did not inspect its traffic."
        ],
        "items": [
          "The server listens only on your own Mac (127.0.0.1) unless you change it.",
          "Models are downloaded from Hugging Face, so the first setup needs internet.",
          "Web search in chat and publishing a converted model to Hugging Face send data out.",
          "The developer says logs are private by default from version 3.1.0.",
          "Codex sends a web search tool by default, which MTPLX rejects with an error until you turn it off.",
          "If you build a product on MTPLX, its [NOTICE file](https://github.com/youssofal/MTPLX/blob/main/NOTICE) asks you to show “Powered by MTPLX” inside the product."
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
            "a": "Inference runs on the Mac once a model is downloaded. The project does not state that every feature works without a connection."
          },
          {
            "q": "Are the models covered by the same licence?",
            "a": "No. Model weights keep the licences of their original publishers, so check each model before commercial use."
          },
          {
            "q": "Do I need Python for the Mac app?",
            "a": "The website says the app sets up its own Python engine, without Homebrew."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MTPLX is a focused choice for Mac owners who care about speed with local models, especially behind a coding agent.",
          "The reservations: it is developed by one person, it changes quickly, its speed figures come from the developer and we found no privacy policy for it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mtplx.com](https://mtplx.com) — website, features and requirements.",
          "[mtplx.com/about](https://mtplx.com/about/) — maker and company.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, install paths and memory table.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — version 3.1.0, 14 December 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — licence attribution condition."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-de.webp",
    "title": "MTPLX Test: Lokale LLMs auf Apple Silicon ausführen",
    "seoTitle": "MTPLX Test: Lokaler LLM-Server für Apple Silicon",
    "intro": "MTPLX ist eine kostenlose Open-Source-App samt Kommandozeilenwerkzeug, die Sprachmodelle auf Apple Silicon ausführt. Dieser Test zeigt die Installation, den Speicherbedarf der Modelle, was auf Ihrem Mac bleibt und welche Alternativen es gibt.",
    "metaDescription": "MTPLX ist eine kostenlose Mac-App und CLI für lokale LLMs auf Apple Silicon mit OpenAI-kompatiblem Server. Installation, Speicherbedarf und Grenzen.",
    "twitterDescription": "MTPLX im Test: kostenlose App für lokale LLMs auf Apple Silicon. Quellen geprüft, nicht selbst getestet.",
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
    "leadAnswerBlock": "**MTPLX ist eine Mac-App mit Kommandozeile, die offene Modelle auf Ihrem eigenen Mac mit Apple Silicon ausführt und Multi-Token-Vorhersage für höheres Tempo nutzt.** Dieser Test behandelt Version 3.1.0 vom 14. Dezember 2026 und stützt sich auf Website und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich MTPLX für lokale Modelle auf dem Mac?",
        "answer": "Ein Versuch lohnt sich, wenn Sie einen Mac mit M-Chip haben und einen lokalen Server für Coding-Agenten suchen. Unter Windows, Linux oder auf Intel-Macs läuft es nicht.",
        "bullets": [
          "Kostenlos unter der Apache-2.0-Lizenz.",
          "Benötigt macOS 14 oder neuer.",
          "Die stärksten Modelle im Katalog brauchen 36 GB Arbeitsspeicher oder mehr."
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
        "label": "Speicherbedarf",
        "anchor": "memory"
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
          "Führt Modelle direkt auf dem Mac aus, mit eigener Engine in C++ und Metal.",
          "Stellt eine OpenAI- und Anthropic-kompatible API bereit, standardmäßig auf 127.0.0.1:8000.",
          "Installation als Mac-App (.dmg), über Homebrew oder pip.",
          "Modelle werden von Hugging Face geladen.",
          "Der Chat kann auch im Web suchen, dann verlassen Daten Ihren Mac."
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
        ],
        "note": "Am 18. Dezember 2026 war weder auf der Website noch im Repository eine Datenschutzerklärung zu finden."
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
            "MTPLX": "3.1.0"
          },
          {
            "Merkmal": "Letztes Update",
            "MTPLX": "14. Dezember 2026"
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
          "Der Entwickler nennt 203 Tokens pro Sekunde für Qwen 4 35B-A3B auf einem MacBook Pro M5 Max mit 128 GB. PromptQuorum hat das nicht gemessen; ältere Chips sind langsamer, wie auch die Website sagt."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Speicherbedarf je Modell",
        "content": [
          "**Die Tabelle des Entwicklers nennt folgende Mindestwerte.** Der Spitzenbedarf hängt von der Kontextlänge ab."
        ],
        "columns": [
          "Modellpaket",
          "Mac-Speicher"
        ],
        "rows": [
          {
            "Modellpaket": "Qwen 3.5 4B",
            "Mac-Speicher": "ab 8 GB (ursprüngliches 4B-Paket)"
          },
          {
            "Modellpaket": "Qwen 3.5 9B",
            "Mac-Speicher": "ab 16 GB für das 9B-Modell"
          },
          {
            "Modellpaket": "Qwen 3.8 27B",
            "Mac-Speicher": "ab 32 GB"
          },
          {
            "Modellpaket": "Qwen 4 35B-A3B (Bare Speed)",
            "Mac-Speicher": "ab 36 GB (bei 32 GB knapp)"
          },
          {
            "Modellpaket": "Qwen 3.8 Flash-Next 125B",
            "Mac-Speicher": "ab 96 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Modelle laufen auf Ihrem Mac, MTPLX ist aber nicht vom Netz getrennt.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Der Server ist nur auf dem eigenen Mac erreichbar (127.0.0.1), solange Sie das nicht ändern.",
          "Modelle kommen von Hugging Face, die Einrichtung braucht daher Internet.",
          "Die Websuche im Chat und das Veröffentlichen eines konvertierten Modells auf Hugging Face senden Daten nach außen.",
          "Laut Entwickler sind Protokolle ab Version 3.1.0 standardmäßig privat.",
          "Codex sendet standardmäßig ein Websuche-Werkzeug, das MTPLX mit einem Fehler ablehnt, bis Sie es abschalten.",
          "Wer ein Produkt auf MTPLX aufbaut, soll laut [NOTICE-Datei](https://github.com/youssofal/MTPLX/blob/main/NOTICE) im Produkt „Powered by MTPLX“ anzeigen."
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
            "a": "Die Berechnung läuft nach dem Modell-Download auf dem Mac. Dass alle Funktionen ohne Verbindung arbeiten, gibt das Projekt nicht an."
          },
          {
            "q": "Gilt für die Modelle dieselbe Lizenz?",
            "a": "Nein. Die Modellgewichte behalten die Lizenzen ihrer Herausgeber; prüfen Sie diese vor kommerzieller Nutzung."
          },
          {
            "q": "Brauche ich Python für die Mac-App?",
            "a": "Laut Website richtet die App ihre eigene Python-Engine ohne Homebrew ein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "MTPLX ist eine gezielte Wahl für Mac-Besitzer, denen Tempo bei lokalen Modellen wichtig ist, besonders hinter einem Coding-Agenten.",
          "Die Vorbehalte: Es stammt von einer einzelnen Person, ändert sich schnell, die Tempoangaben kommen vom Entwickler und wir fanden keine Datenschutzerklärung."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[mtplx.com](https://mtplx.com) — Website, Funktionen und Anforderungen.",
          "[mtplx.com/about](https://mtplx.com/about/) — Entwickler und Firma.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, Installation und Speichertabelle.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — Version 3.1.0, 14. Dezember 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — Namensnennungspflicht der Lizenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Die besten lokalen LLM-Apps für den Mac](/de/power-local-llm/best-local-llm-apps-mac) — welche App sich lohnt und wie viel Speicher Sie brauchen.",
          "[oMLX Test](/de/power-local-llm/omlx-review) — ein weiterer Server auf MLX-Basis.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-es.webp",
    "title": "MTPLX: LLM locales en Apple Silicon, a fondo",
    "seoTitle": "MTPLX: análisis del servidor LLM para Apple Silicon",
    "intro": "MTPLX es una app para Mac y herramienta de línea de comandos, gratuita y de código abierto, que ejecuta modelos de lenguaje en Apple Silicon. Aquí ves cómo instalarla, cuánta memoria piden sus modelos, qué se queda en tu Mac y qué alternativas hay.",
    "metaDescription": "MTPLX es una app gratuita para ejecutar LLM locales en Apple Silicon, con servidor compatible con OpenAI. Instalación, memoria necesaria y límites.",
    "twitterDescription": "Análisis de MTPLX: app gratuita de LLM locales para Apple Silicon. Fuentes revisadas, sin pruebas propias.",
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
    "leadAnswerBlock": "**MTPLX es una app para Mac con línea de comandos que ejecuta modelos abiertos en tu propio Mac con Apple Silicon y usa predicción de varios tokens para ganar velocidad.** Este análisis trata la versión 3.1.0, publicada el 14 de diciembre de 2026, y se basa en la web y el repositorio del proyecto, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Conviene usar MTPLX para modelos locales en un Mac?",
        "answer": "Merece la pena probarlo si tienes un Mac con chip M y quieres un servidor local para agentes de código. No funciona en Windows, Linux ni Macs Intel.",
        "bullets": [
          "Gratis, con licencia Apache-2.0.",
          "Requiere macOS 14 o posterior.",
          "Los modelos más potentes de su catálogo piden 36 GB de memoria o más."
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
        "label": "Memoria necesaria",
        "anchor": "memory"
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
          "Ejecuta los modelos en el propio Mac, con un motor propio en C++ y Metal.",
          "Ofrece una API compatible con OpenAI y Anthropic, por defecto en 127.0.0.1:8000.",
          "Se instala como app de Mac (.dmg), con Homebrew o con pip.",
          "Los modelos se descargan de Hugging Face.",
          "El chat también puede buscar en la web y entonces salen datos de tu Mac."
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
        ],
        "note": "El 18 de diciembre de 2026 no se encontró política de privacidad en la web ni en el repositorio."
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
            "MTPLX": "3.1.0"
          },
          {
            "Atributo": "Última actualización",
            "MTPLX": "14 de diciembre de 2026"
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
          "El desarrollador informa de 203 tokens por segundo con Qwen 4 35B-A3B en un MacBook Pro M5 Max de 128 GB. PromptQuorum no lo ha medido, y los chips anteriores serán más lentos, como indica la propia web."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memoria necesaria por modelo",
        "content": [
          "**La tabla del desarrollador da estos mínimos.** El pico depende de la longitud del contexto."
        ],
        "columns": [
          "Paquete de modelo",
          "Memoria del Mac"
        ],
        "rows": [
          {
            "Paquete de modelo": "Qwen 3.5 4B",
            "Memoria del Mac": "8 GB o más (paquete 4B original)"
          },
          {
            "Paquete de modelo": "Qwen 3.5 9B",
            "Memoria del Mac": "16 GB o más para el modelo 9B"
          },
          {
            "Paquete de modelo": "Qwen 3.8 27B",
            "Memoria del Mac": "32 GB o más"
          },
          {
            "Paquete de modelo": "Qwen 4 35B-A3B (Bare Speed)",
            "Memoria del Mac": "36 GB o más (justo con 32 GB)"
          },
          {
            "Paquete de modelo": "Qwen 3.8 Flash-Next 125B",
            "Memoria del Mac": "96 GB o más"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Los modelos se ejecutan en tu Mac, pero MTPLX no está aislado de la red.** PromptQuorum no ha inspeccionado su tráfico."
        ],
        "items": [
          "El servidor solo escucha en tu propio Mac (127.0.0.1), salvo que lo cambies.",
          "Los modelos se descargan de Hugging Face, así que la primera configuración necesita internet.",
          "La búsqueda web del chat y publicar un modelo convertido en Hugging Face envían datos fuera.",
          "El desarrollador dice que los registros son privados por defecto desde la versión 3.1.0.",
          "Codex envía por defecto una herramienta de búsqueda web que MTPLX rechaza con un error hasta que la desactives.",
          "Si creas un producto sobre MTPLX, su [archivo NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) pide mostrar «Powered by MTPLX» dentro del producto."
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
            "a": "La inferencia se hace en el Mac una vez descargado el modelo. El proyecto no afirma que todas las funciones trabajen sin conexión."
          },
          {
            "q": "¿Los modelos tienen la misma licencia?",
            "a": "No. Los pesos conservan las licencias de sus autores; revísalas antes de un uso comercial."
          },
          {
            "q": "¿Necesito Python para la app de Mac?",
            "a": "Según la web, la app prepara su propio motor de Python, sin Homebrew."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "MTPLX es una opción específica para quienes buscan velocidad con modelos locales en Mac, sobre todo detrás de un agente de código.",
          "Las reservas: lo desarrolla una sola persona, cambia rápido, las cifras de velocidad son del autor y no encontramos política de privacidad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[mtplx.com](https://mtplx.com) — web, funciones y requisitos.",
          "[mtplx.com/about](https://mtplx.com/about/) — autor y empresa.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, instalación y tabla de memoria.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — versión 3.1.0, 14 de diciembre de 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condición de atribución de la licencia."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-fr.webp",
    "title": "MTPLX : exécuter des LLM locaux sur Apple Silicon",
    "seoTitle": "MTPLX : avis sur ce serveur LLM pour Apple Silicon",
    "intro": "MTPLX est une application Mac et un outil en ligne de commande, gratuits et open source, qui exécutent des modèles de langage sur Apple Silicon. Voici son installation, la mémoire requise, ce qui reste sur votre Mac et les alternatives.",
    "metaDescription": "MTPLX est une application gratuite pour exécuter des LLM locaux sur Apple Silicon, avec un serveur compatible OpenAI. Installation, mémoire et limites.",
    "twitterDescription": "Avis sur MTPLX : application gratuite de LLM locaux pour Apple Silicon. Sources vérifiées, sans test pratique.",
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
    "leadAnswerBlock": "**MTPLX est une application Mac avec ligne de commande qui exécute des modèles ouverts sur votre Mac Apple Silicon et vise plus de vitesse par prédiction multi-tokens.** Cet avis porte sur la version 3.1.0 du 14 décembre 2026 et s’appuie sur le site et le dépôt du projet, sans test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Faut-il utiliser MTPLX pour des modèles locaux sur Mac ?",
        "answer": "Il mérite un essai si vous avez un Mac à puce M et cherchez un serveur local pour des agents de code. Il ne fonctionne ni sous Windows, ni sous Linux, ni sur Mac Intel.",
        "bullets": [
          "Gratuit, sous licence Apache-2.0.",
          "Nécessite macOS 14 ou plus récent.",
          "Les modèles les plus puissants du catalogue demandent 36 Go de mémoire ou plus."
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
        "label": "Mémoire requise",
        "anchor": "memory"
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
          "Exécute les modèles sur le Mac avec son propre moteur en C++ et Metal.",
          "Expose une API compatible OpenAI et Anthropic, par défaut sur 127.0.0.1:8000.",
          "S’installe en application Mac (.dmg), via Homebrew ou pip.",
          "Les modèles sont téléchargés depuis Hugging Face.",
          "Le chat peut aussi chercher sur le web ; des données quittent alors votre Mac."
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
        ],
        "note": "Le 18 décembre 2026, aucune politique de confidentialité n’a été trouvée sur le site ni dans le dépôt."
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
            "MTPLX": "3.1.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "MTPLX": "14 décembre 2026"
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
          "Le développeur annonce 203 tokens par seconde pour Qwen 4 35B-A3B sur un MacBook Pro M5 Max de 128 Go. PromptQuorum ne l’a pas mesuré, et les puces plus anciennes seront plus lentes, comme le précise le site."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Mémoire requise par modèle",
        "content": [
          "**Le tableau du développeur indique ces minimums.** Le pic dépend de la longueur du contexte."
        ],
        "columns": [
          "Pack de modèle",
          "Mémoire du Mac"
        ],
        "rows": [
          {
            "Pack de modèle": "Qwen 3.5 4B",
            "Mémoire du Mac": "8 Go ou plus (pack 4B d’origine)"
          },
          {
            "Pack de modèle": "Qwen 3.5 9B",
            "Mémoire du Mac": "16 Go ou plus pour le modèle 9B"
          },
          {
            "Pack de modèle": "Qwen 3.8 27B",
            "Mémoire du Mac": "32 Go ou plus"
          },
          {
            "Pack de modèle": "Qwen 4 35B-A3B (Bare Speed)",
            "Mémoire du Mac": "36 Go ou plus (juste avec 32 Go)"
          },
          {
            "Pack de modèle": "Qwen 3.8 Flash-Next 125B",
            "Mémoire du Mac": "96 Go ou plus"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Les modèles tournent sur votre Mac, mais MTPLX n’est pas coupé du réseau.** PromptQuorum n’a pas analysé son trafic."
        ],
        "items": [
          "Le serveur n’écoute que sur votre Mac (127.0.0.1), sauf si vous le modifiez.",
          "Les modèles viennent de Hugging Face : la première configuration nécessite internet.",
          "La recherche web du chat et la publication d’un modèle converti sur Hugging Face envoient des données à l’extérieur.",
          "Selon le développeur, les journaux sont privés par défaut depuis la version 3.1.0.",
          "Codex envoie par défaut un outil de recherche web que MTPLX refuse avec une erreur tant que vous ne le désactivez pas.",
          "Si vous bâtissez un produit sur MTPLX, son [fichier NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) demande d’afficher « Powered by MTPLX » dans le produit."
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
            "a": "L’inférence a lieu sur le Mac une fois le modèle téléchargé. Le projet n’indique pas que toutes les fonctions marchent sans connexion."
          },
          {
            "q": "Les modèles ont-ils la même licence ?",
            "a": "Non. Les poids gardent la licence de leurs éditeurs ; vérifiez-la avant tout usage commercial."
          },
          {
            "q": "Faut-il Python pour l’application Mac ?",
            "a": "Selon le site, l’application installe son propre moteur Python, sans Homebrew."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MTPLX est un choix ciblé pour les utilisateurs de Mac qui veulent de la vitesse avec des modèles locaux, surtout derrière un agent de code.",
          "Les réserves : un seul développeur, des évolutions rapides, des chiffres de vitesse fournis par l’auteur et aucune politique de confidentialité trouvée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mtplx.com](https://mtplx.com) — site, fonctions et prérequis.",
          "[mtplx.com/about](https://mtplx.com/about/) — auteur et société.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, installation et tableau mémoire.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — version 3.1.0, 14 décembre 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condition d’attribution de la licence."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ja.webp",
    "title": "MTPLXレビュー：Apple SiliconでローカルLLMを実行",
    "seoTitle": "MTPLXレビュー：Mac向けローカルLLM推論サーバー",
    "intro": "MTPLXは、Apple Siliconで言語モデルを動かす無料のオープンソースMacアプリ兼コマンドラインツールです。このレビューでは、導入方法、必要メモリ、Mac内にとどまるデータ、代替ツールを説明します。",
    "metaDescription": "MTPLXはApple SiliconでローカルLLMを動かす無料のMacアプリ。OpenAI互換サーバー付き。導入方法、必要メモリ、制限を解説します。",
    "twitterDescription": "MTPLXレビュー：Apple Silicon向け無料ローカルLLMアプリ。出典を確認、実機テストはしていません。",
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
    "leadAnswerBlock": "**MTPLXは、オープンモデルをご自身のApple Silicon搭載Macで実行し、マルチトークン予測で生成速度の向上を図るMacアプリ兼CLIです。** 本記事は2026年12月14日公開のバージョン3.1.0が対象で、公式サイトとリポジトリに基づいており、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "MacのローカルモデルにMTPLXは役立ちますか？",
        "answer": "MシリーズのMacで、コーディングエージェント向けのローカルサーバーが欲しい場合は試す価値があります。Windows、Linux、Intel Macでは動きません。",
        "bullets": [
          "Apache-2.0ライセンスの無料ソフトです。",
          "macOS 14以降が必要です。",
          "カタログの高性能モデルには36GB以上のメモリが必要です。"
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
        "label": "必要メモリ",
        "anchor": "memory"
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
          "C++とMetalによる独自エンジンで、Mac上でモデルを実行します。",
          "OpenAI・Anthropic互換APIを提供し、既定は127.0.0.1:8000です。",
          "Macアプリ（.dmg）、Homebrew、pipで導入できます。",
          "モデルはHugging Faceからダウンロードします。",
          "チャットはWeb検索も可能で、その場合はデータがMacの外に出ます。"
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
        ],
        "note": "2026年12月18日時点で、公式サイトにもリポジトリにもプライバシーポリシーは見つかりませんでした。"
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
            "MTPLX": "3.1.0"
          },
          {
            "項目": "最終更新",
            "MTPLX": "2026年12月14日"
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
          "開発者は、128GBのMacBook Pro M5 MaxでQwen 4 35B-A3Bが毎秒203トークンと報告しています。PromptQuorumは測定しておらず、公式サイトも述べるとおり旧世代チップではより遅くなります。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "モデル別の必要メモリ",
        "content": [
          "**開発者の表が示す最低値は次のとおりです。** ピーク使用量はコンテキスト長で変わります。"
        ],
        "columns": [
          "モデルパック",
          "Macのメモリ"
        ],
        "rows": [
          {
            "モデルパック": "Qwen 3.5 4B",
            "Macのメモリ": "8GB以上（初代4Bパック）"
          },
          {
            "モデルパック": "Qwen 3.5 9B",
            "Macのメモリ": "9Bモデルは16GB以上"
          },
          {
            "モデルパック": "Qwen 3.8 27B",
            "Macのメモリ": "32GB以上"
          },
          {
            "モデルパック": "Qwen 4 35B-A3B (Bare Speed)",
            "Macのメモリ": "36GB以上（32GBでは厳しい）"
          },
          {
            "モデルパック": "Qwen 3.8 Flash-Next 125B",
            "Macのメモリ": "96GB以上"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**モデルはMac上で動きますが、MTPLXはネットワークから遮断されてはいません。** PromptQuorumは通信内容を調査していません。"
        ],
        "items": [
          "設定を変えない限り、サーバーは自分のMac（127.0.0.1）でのみ待ち受けます。",
          "モデルはHugging Faceから取得するため、初回設定にはインターネットが必要です。",
          "チャットのWeb検索と、変換モデルのHugging Faceへの公開はデータを外部に送ります。",
          "開発者によると、バージョン3.1.0からログは既定で非公開です。",
          "Codexは既定でWeb検索ツールを送るため、無効にするまでMTPLXはエラーを返します。",
          "MTPLXを組み込んだ製品を作る場合、[NOTICEファイル](https://github.com/youssofal/MTPLX/blob/main/NOTICE)は製品内に「Powered by MTPLX」を表示するよう求めています。"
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
            "a": "モデルの取得後、推論はMac上で行われます。全機能が接続なしで動くとは、プロジェクトは述べていません。"
          },
          {
            "q": "モデルのライセンスも同じですか？",
            "a": "いいえ。モデルの重みは各公開元のライセンスに従います。商用利用前に確認してください。"
          },
          {
            "q": "MacアプリにPythonは必要ですか？",
            "a": "公式サイトによると、アプリはHomebrewなしで独自のPythonエンジンを用意します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "MTPLXは、特にコーディングエージェントの裏でローカルモデルの速度を重視するMacユーザー向けの選択肢です。",
          "留意点は、個人開発であること、変化が速いこと、速度の数値が開発者によるものであること、プライバシーポリシーが見つからなかったことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[mtplx.com](https://mtplx.com) — 公式サイト：機能と要件.",
          "[mtplx.com/about](https://mtplx.com/about/) — 開発者と会社.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README：導入方法とメモリ表.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — バージョン3.1.0、2026年12月14日.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — ライセンスの帰属表示条件."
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-zh.webp",
    "title": "MTPLX评测：在Apple Silicon上运行本地大模型",
    "seoTitle": "MTPLX评测：面向Mac的本地大模型推理服务器",
    "intro": "MTPLX是一款免费开源的Mac应用和命令行工具，用于在Apple Silicon上运行语言模型。本文介绍安装方式、模型所需内存、哪些数据留在Mac上，以及可替代的工具。",
    "metaDescription": "MTPLX是在Apple Silicon上运行本地大模型的免费Mac应用，提供兼容OpenAI的服务器。本文介绍安装方式、内存需求和使用限制。",
    "twitterDescription": "MTPLX评测：面向Apple Silicon的免费本地大模型应用。已核对来源，未亲自实测。",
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
    "leadAnswerBlock": "**MTPLX是一款Mac应用兼命令行工具，在你自己的Apple Silicon Mac上运行开放模型，并借助多token预测提升生成速度。** 本文针对2026年12月14日发布的3.1.0版，依据项目官网和代码仓库撰写，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "在Mac上跑本地模型，值得用MTPLX吗？",
        "answer": "如果你使用M系列Mac，并需要给编程智能体配一个本地服务器，值得一试。它不支持Windows、Linux和Intel Mac。",
        "bullets": [
          "采用Apache-2.0许可证，免费使用。",
          "需要macOS 14或更高版本。",
          "目录中能力最强的模型需要36GB以上内存。"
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
        "label": "内存需求",
        "anchor": "memory"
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
          "使用自研的C++与Metal引擎，在Mac本机运行模型。",
          "提供兼容OpenAI和Anthropic的API，默认地址为127.0.0.1:8000。",
          "可通过Mac应用（.dmg）、Homebrew或pip安装。",
          "模型从Hugging Face下载。",
          "聊天功能可以联网搜索，此时数据会离开你的Mac。"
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
        ],
        "note": "截至2026年12月18日，官网和代码仓库中均未找到隐私政策。"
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
            "MTPLX": "3.1.0"
          },
          {
            "项目": "最近更新",
            "MTPLX": "2026年12月14日"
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
          "开发者称在128GB的MacBook Pro M5 Max上，Qwen 4 35B-A3B达到每秒203个token。PromptQuorum未做测量；官网也说明较旧的芯片会更慢。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "各模型所需内存",
        "content": [
          "**开发者的表格给出以下最低要求。** 峰值占用取决于上下文长度。"
        ],
        "columns": [
          "模型包",
          "Mac内存"
        ],
        "rows": [
          {
            "模型包": "Qwen 3.5 4B",
            "Mac内存": "8GB以上（初版4B包）"
          },
          {
            "模型包": "Qwen 3.5 9B",
            "Mac内存": "9B模型需16GB以上"
          },
          {
            "模型包": "Qwen 3.8 27B",
            "Mac内存": "32GB以上"
          },
          {
            "模型包": "Qwen 4 35B-A3B (Bare Speed)",
            "Mac内存": "36GB以上（32GB较紧张）"
          },
          {
            "模型包": "Qwen 3.8 Flash-Next 125B",
            "Mac内存": "96GB以上"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**模型在你的Mac上运行，但MTPLX并非与网络隔绝。** PromptQuorum未检查其网络流量。"
        ],
        "items": [
          "除非你修改设置，服务器只在本机（127.0.0.1）监听。",
          "模型从Hugging Face下载，因此首次设置需要联网。",
          "聊天中的联网搜索，以及将转换后的模型发布到Hugging Face，都会向外发送数据。",
          "开发者称，从3.1.0版起日志默认保密。",
          "Codex默认发送联网搜索工具，在关闭之前MTPLX会返回错误。",
          "如果你基于MTPLX开发产品，其[NOTICE文件](https://github.com/youssofal/MTPLX/blob/main/NOTICE)要求在产品内显示“Powered by MTPLX”。"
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
            "a": "模型下载后，推理在Mac上完成。项目并未声明所有功能都能断网使用。"
          },
          {
            "q": "模型也适用同一许可证吗？",
            "a": "不。模型权重沿用各发布方的许可证，商用前请逐一确认。"
          },
          {
            "q": "使用Mac应用需要安装Python吗？",
            "a": "官网称应用会自行配置Python引擎，无需Homebrew。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "对看重本地模型速度的Mac用户，尤其是用于编程智能体时，MTPLX是一个有针对性的选择。",
          "保留意见：由个人开发、变化较快、速度数据来自开发者，且未找到隐私政策。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[mtplx.com](https://mtplx.com) — 官网：功能与系统要求.",
          "[mtplx.com/about](https://mtplx.com/about/) — 开发者与公司.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README：安装方式与内存表.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — 3.1.0版，2026年12月14日.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — 许可证的署名条件."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-pt.webp",
    "title": "MTPLX: LLMs locais mais rápidos no Apple Silicon",
    "seoTitle": "MTPLX: servidor de LLM local rápido para Apple Silicon",
    "intro": "O MTPLX é um app para Mac e ferramenta de linha de comando, gratuito e de código aberto, que roda modelos de linguagem no Apple Silicon. Veja como instalar, quanta memória os modelos pedem, o que fica no seu Mac e quais são as alternativas.",
    "metaDescription": "O MTPLX é um app gratuito para rodar LLMs locais no Apple Silicon, com servidor compatível com OpenAI. Instalação, memória necessária e limites.",
    "twitterDescription": "Análise do MTPLX: app gratuito de LLMs locais para Apple Silicon. Fontes conferidas, sem teste próprio.",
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
    "leadAnswerBlock": "**O MTPLX é um app para Mac com linha de comando que roda modelos abertos no seu próprio Mac com Apple Silicon e os acelera com previsão de vários tokens.** Esta análise trata da versão 3.1.0, lançada em 14 de dezembro de 2026, e se baseia no site e no repositório do projeto, sem teste próprio.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o MTPLX para modelos locais no Mac?",
        "answer": "Vale testar se você tem um Mac com chip M e quer um servidor local para agentes de código. Ele não roda no Windows, no Linux nem em Macs Intel.",
        "bullets": [
          "Gratuito, sob a licença Apache-2.0.",
          "Exige macOS 14 ou posterior.",
          "Os modelos mais fortes do catálogo pedem 36 GB de memória ou mais."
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
        "label": "Memória necessária",
        "anchor": "memory"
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
          "Roda os modelos no próprio Mac, com motor próprio em C++ e Metal.",
          "Oferece uma API compatível com OpenAI e Anthropic, por padrão em 127.0.0.1:8000.",
          "Instala como app de Mac (.dmg), pelo Homebrew ou pelo pip.",
          "Os modelos são baixados do Hugging Face.",
          "O chat também pode pesquisar na web, e então dados saem do seu Mac."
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
        ],
        "note": "Em 18 de dezembro de 2026, nenhuma política de privacidade foi encontrada no site nem no repositório."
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
            "MTPLX": "3.1.0"
          },
          {
            "Atributo": "Última atualização",
            "MTPLX": "14 de dezembro de 2026"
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
          "O desenvolvedor informa 203 tokens por segundo com o Qwen 4 35B-A3B em um MacBook Pro M5 Max de 128 GB. A PromptQuorum não mediu isso, e chips mais antigos serão mais lentos, como o próprio site avisa."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memória necessária por modelo",
        "content": [
          "**A tabela do desenvolvedor traz estes mínimos.** O pico depende do tamanho do contexto."
        ],
        "columns": [
          "Pacote de modelo",
          "Memória do Mac"
        ],
        "rows": [
          {
            "Pacote de modelo": "Qwen 3.5 4B",
            "Memória do Mac": "8 GB ou mais (pacote 4B original)"
          },
          {
            "Pacote de modelo": "Qwen 3.5 9B",
            "Memória do Mac": "16 GB ou mais para o modelo 9B"
          },
          {
            "Pacote de modelo": "Qwen 3.8 27B",
            "Memória do Mac": "32 GB ou mais"
          },
          {
            "Pacote de modelo": "Qwen 4 35B-A3B (Bare Speed)",
            "Memória do Mac": "36 GB ou mais (apertado com 32 GB)"
          },
          {
            "Pacote de modelo": "Qwen 3.8 Flash-Next 125B",
            "Memória do Mac": "96 GB ou mais"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Os modelos rodam no seu Mac, mas o MTPLX não fica isolado da rede.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O servidor só escuta no seu próprio Mac (127.0.0.1), a menos que você mude isso.",
          "Os modelos vêm do Hugging Face, então a primeira configuração precisa de internet.",
          "A busca na web no chat e a publicação de um modelo convertido no Hugging Face enviam dados para fora.",
          "Segundo o desenvolvedor, os logs são privados por padrão desde a versão 3.1.0.",
          "O Codex envia por padrão uma ferramenta de busca na web, que o MTPLX rejeita com erro até você desativá-la.",
          "Se você criar um produto sobre o MTPLX, o [arquivo NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) pede que “Powered by MTPLX” apareça dentro do produto."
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
            "a": "A inferência acontece no Mac depois que o modelo é baixado. O projeto não afirma que todos os recursos funcionam sem conexão."
          },
          {
            "q": "Os modelos têm a mesma licença?",
            "a": "Não. Os pesos mantêm as licenças de quem os publicou; confira antes de uso comercial."
          },
          {
            "q": "Preciso de Python para o app de Mac?",
            "a": "Segundo o site, o app configura o próprio motor Python, sem Homebrew."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O MTPLX é uma escolha específica para quem quer velocidade com modelos locais no Mac, principalmente por trás de um agente de código.",
          "As ressalvas: é feito por uma única pessoa, muda rápido, os números de velocidade são do autor e não encontramos política de privacidade."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[mtplx.com](https://mtplx.com) — site, recursos e requisitos.",
          "[mtplx.com/about](https://mtplx.com/about/) — autor e empresa.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README, instalação e tabela de memória.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — versão 3.1.0, 14 de dezembro de 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — condição de atribuição da licença."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ar.webp",
    "title": "مراجعة MTPLX: تشغيل النماذج المحلية على Apple Silicon",
    "seoTitle": "مراجعة MTPLX: خادم LLM محلي لأجهزة Apple Silicon",
    "intro": "MTPLX تطبيق لأجهزة Mac وأداة سطر أوامر، مجاني ومفتوح المصدر، يشغّل النماذج اللغوية على Apple Silicon. تشرح هذه المراجعة التثبيت والذاكرة المطلوبة وما يبقى على جهازك والبدائل المتاحة.",
    "metaDescription": "MTPLX تطبيق مجاني لتشغيل نماذج LLM محلية على Apple Silicon مع خادم متوافق مع OpenAI. تعرّف على طرق التثبيت ومتطلبات الذاكرة والقيود.",
    "twitterDescription": "مراجعة MTPLX: تطبيق مجاني للنماذج المحلية على Apple Silicon. المصادر مدققة دون اختبار عملي.",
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
    "leadAnswerBlock": "**MTPLX تطبيق لأجهزة Mac مع سطر أوامر يشغّل النماذج المفتوحة على جهازك بمعالج Apple Silicon ويستخدم التنبؤ بعدة رموز لرفع سرعة التوليد.** تتناول المراجعة الإصدار 3.1.0 الصادر في 14 ديسمبر 2026، وتعتمد على موقع المشروع ومستودعه دون اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق MTPLX الاستخدام لتشغيل النماذج المحلية على Mac؟",
        "answer": "يستحق التجربة إن كان لديك Mac بشريحة M وتريد خادمًا محليًا لوكلاء البرمجة. لا يعمل على Windows أو Linux أو أجهزة Mac بمعالج Intel.",
        "bullets": [
          "مجاني بترخيص Apache-2.0.",
          "يتطلب macOS 14 أو أحدث.",
          "تحتاج أقوى النماذج في قائمته إلى 36 GB من الذاكرة أو أكثر."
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
        "label": "متطلبات الذاكرة",
        "anchor": "memory"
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
          "يشغّل النماذج على الجهاز نفسه بمحرك خاص مبني بـ C++ و Metal.",
          "يوفر واجهة API متوافقة مع OpenAI و Anthropic على العنوان 127.0.0.1:8000 افتراضيًا.",
          "يُثبَّت كتطبيق Mac (.dmg) أو عبر Homebrew أو pip.",
          "تُنزَّل النماذج من Hugging Face.",
          "يمكن للمحادثة البحث في الويب، وعندها تغادر بيانات جهازك."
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
        ],
        "note": "لم نعثر في 18 ديسمبر 2026 على سياسة خصوصية في الموقع أو المستودع."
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
            "MTPLX": "3.1.0"
          },
          {
            "السمة": "آخر تحديث",
            "MTPLX": "14 ديسمبر 2026"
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
          "يذكر المطوّر 203 رموز في الثانية مع Qwen 4 35B-A3B على MacBook Pro M5 Max بذاكرة 128 GB. لم تقس PromptQuorum ذلك، والشرائح الأقدم أبطأ كما يشير الموقع نفسه."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "الذاكرة المطلوبة لكل نموذج",
        "content": [
          "**يورد جدول المطوّر هذه الحدود الدنيا.** تعتمد ذروة الاستهلاك على طول السياق."
        ],
        "columns": [
          "حزمة النموذج",
          "ذاكرة Mac"
        ],
        "rows": [
          {
            "حزمة النموذج": "Qwen 3.5 4B",
            "ذاكرة Mac": "8 GB أو أكثر (حزمة 4B الأصلية)"
          },
          {
            "حزمة النموذج": "Qwen 3.5 9B",
            "ذاكرة Mac": "16 GB أو أكثر لنموذج 9B"
          },
          {
            "حزمة النموذج": "Qwen 3.8 27B",
            "ذاكرة Mac": "32 GB أو أكثر"
          },
          {
            "حزمة النموذج": "Qwen 4 35B-A3B (Bare Speed)",
            "ذاكرة Mac": "36 GB أو أكثر (ضيقة مع 32 GB)"
          },
          {
            "حزمة النموذج": "Qwen 3.8 Flash-Next 125B",
            "ذاكرة Mac": "96 GB أو أكثر"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تعمل النماذج على جهازك، لكن MTPLX ليس معزولًا عن الشبكة.** لم تفحص PromptQuorum حركة بياناته."
        ],
        "items": [
          "يستمع الخادم على جهازك فقط (127.0.0.1) ما لم تغيّر ذلك.",
          "تأتي النماذج من Hugging Face، لذا يحتاج الإعداد الأول إلى الإنترنت.",
          "البحث في الويب داخل المحادثة ونشر نموذج محوّل على Hugging Face يرسلان بيانات إلى الخارج.",
          "يقول المطوّر إن السجلات خاصة افتراضيًا بدءًا من الإصدار 3.1.0.",
          "يرسل Codex افتراضيًا أداة بحث في الويب يرفضها MTPLX برسالة خطأ إلى أن تعطّلها.",
          "إذا بنيت منتجًا على MTPLX فإن [ملف NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) يطلب إظهار \"Powered by MTPLX\" داخل المنتج."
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
            "a": "يجري الاستدلال على الجهاز بعد تنزيل النموذج. لا يذكر المشروع أن كل الميزات تعمل دون اتصال."
          },
          {
            "q": "هل تخضع النماذج للترخيص نفسه؟",
            "a": "لا. تحتفظ أوزان النماذج بتراخيص ناشريها، فتحقق منها قبل الاستخدام التجاري."
          },
          {
            "q": "هل أحتاج إلى Python لتطبيق Mac؟",
            "a": "يقول الموقع إن التطبيق يجهّز محرك Python خاصًا به دون Homebrew."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "MTPLX خيار محدد لمستخدمي Mac الذين يهمهم السرعة مع النماذج المحلية، خصوصًا خلف وكيل برمجة.",
          "التحفظات: يطوّره شخص واحد، ويتغير بسرعة، وأرقام السرعة صادرة عن المطوّر، ولم نعثر على سياسة خصوصية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[mtplx.com](https://mtplx.com) — الموقع والميزات والمتطلبات.",
          "[mtplx.com/about](https://mtplx.com/about/) — المطوّر والشركة.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README وطرق التثبيت وجدول الذاكرة.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — الإصدار 3.1.0 في 14 ديسمبر 2026.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — شرط نسبة العمل في الترخيص."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/mtplx-review-hero-ko.webp",
    "title": "MTPLX 리뷰: Apple Silicon에서 로컬 LLM 실행",
    "seoTitle": "MTPLX 리뷰: Apple Silicon Mac용 로컬 LLM 서버",
    "intro": "MTPLX는 Apple Silicon에서 언어 모델을 실행하는 무료 오픈소스 Mac 앱 겸 명령줄 도구입니다. 설치 방법, 필요한 메모리, Mac에 남는 데이터, 대체 도구를 설명합니다.",
    "metaDescription": "MTPLX는 Apple Silicon에서 로컬 LLM을 실행하는 무료 Mac 앱으로 OpenAI 호환 서버를 제공합니다. 설치 방법, 메모리 요구량, 제한을 정리했습니다.",
    "twitterDescription": "MTPLX 리뷰: Apple Silicon용 무료 로컬 LLM 앱. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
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
    "leadAnswerBlock": "**MTPLX는 사용자의 Apple Silicon Mac에서 오픈 모델을 실행하고 다중 토큰 예측으로 생성 속도를 높이도록 설계된 Mac 앱 겸 CLI입니다.** 이 리뷰는 2026년 12월 14일에 나온 3.1.0 버전을 다루며, 직접 테스트가 아니라 공식 웹사이트와 저장소를 바탕으로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mac에서 로컬 모델을 쓴다면 MTPLX를 사용할 만합니까?",
        "answer": "M 시리즈 Mac에서 코딩 에이전트용 로컬 서버가 필요하다면 써 볼 만합니다. Windows, Linux, Intel Mac에서는 실행되지 않습니다.",
        "bullets": [
          "Apache-2.0 라이선스의 무료 소프트웨어입니다.",
          "macOS 14 이상이 필요합니다.",
          "목록에서 성능이 높은 모델은 36GB 이상의 메모리가 필요합니다."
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
        "label": "필요 메모리",
        "anchor": "memory"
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
          "C++와 Metal로 만든 자체 엔진으로 Mac에서 모델을 실행합니다.",
          "OpenAI와 Anthropic 호환 API를 제공하며 기본 주소는 127.0.0.1:8000입니다.",
          "Mac 앱(.dmg), Homebrew, pip로 설치합니다.",
          "모델은 Hugging Face에서 내려받습니다.",
          "채팅은 웹 검색도 할 수 있으며 이때 데이터가 Mac 밖으로 나갑니다."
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
        ],
        "note": "2026년 12월 18일 기준으로 웹사이트와 저장소에서 개인정보 처리방침을 찾지 못했습니다."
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
            "MTPLX": "3.1.0"
          },
          {
            "항목": "최종 업데이트",
            "MTPLX": "2026년 12월 14일"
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
          "개발자는 128GB MacBook Pro M5 Max에서 Qwen 4 35B-A3B가 초당 203토큰을 냈다고 밝혔습니다. PromptQuorum은 측정하지 않았으며, 웹사이트의 설명대로 이전 세대 칩은 더 느립니다."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "모델별 필요 메모리",
        "content": [
          "**개발자의 표에 나온 최소 사양입니다.** 최대 사용량은 컨텍스트 길이에 따라 달라집니다."
        ],
        "columns": [
          "모델 팩",
          "Mac 메모리"
        ],
        "rows": [
          {
            "모델 팩": "Qwen 3.5 4B",
            "Mac 메모리": "8GB 이상(기존 4B 팩)"
          },
          {
            "모델 팩": "Qwen 3.5 9B",
            "Mac 메모리": "9B 모델은 16GB 이상"
          },
          {
            "모델 팩": "Qwen 3.8 27B",
            "Mac 메모리": "32GB 이상"
          },
          {
            "모델 팩": "Qwen 4 35B-A3B (Bare Speed)",
            "Mac 메모리": "36GB 이상(32GB는 빠듯함)"
          },
          {
            "모델 팩": "Qwen 3.8 Flash-Next 125B",
            "Mac 메모리": "96GB 이상"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한",
        "content": [
          "**모델은 Mac에서 실행되지만 MTPLX가 네트워크와 차단된 것은 아닙니다.** PromptQuorum은 통신 내용을 검사하지 않았습니다."
        ],
        "items": [
          "설정을 바꾸지 않으면 서버는 본인 Mac(127.0.0.1)에서만 접속을 받습니다.",
          "모델을 Hugging Face에서 받으므로 처음 설정할 때 인터넷이 필요합니다.",
          "채팅의 웹 검색과 변환한 모델을 Hugging Face에 게시하는 기능은 데이터를 외부로 보냅니다.",
          "개발자에 따르면 3.1.0 버전부터 로그는 기본적으로 비공개입니다.",
          "Codex는 기본으로 웹 검색 도구를 보내며, 끄기 전까지 MTPLX는 오류를 반환합니다.",
          "MTPLX를 기반으로 제품을 만들면 [NOTICE 파일](https://github.com/youssofal/MTPLX/blob/main/NOTICE)에 따라 제품 안에 \"Powered by MTPLX\"를 표시해야 합니다."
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
            "a": "모델을 받은 뒤 추론은 Mac에서 이루어집니다. 모든 기능이 연결 없이 작동한다고 프로젝트가 밝히지는 않았습니다."
          },
          {
            "q": "모델에도 같은 라이선스가 적용됩니까?",
            "a": "아니요. 모델 가중치는 각 배포자의 라이선스를 따르므로 상업적 사용 전에 확인해야 합니다."
          },
          {
            "q": "Mac 앱에 Python이 필요합니까?",
            "a": "웹사이트에 따르면 앱이 Homebrew 없이 자체 Python 엔진을 설정합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "MTPLX는 특히 코딩 에이전트와 함께 로컬 모델의 속도를 중시하는 Mac 사용자에게 맞는 선택입니다.",
          "유의할 점은 1인 개발이고 변화가 빠르며, 속도 수치는 개발자가 제시한 것이고, 개인정보 처리방침을 찾지 못했다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[mtplx.com](https://mtplx.com) — 웹사이트: 기능과 요구 사항.",
          "[mtplx.com/about](https://mtplx.com/about/) — 개발자와 회사.",
          "[GitHub](https://github.com/youssofal/MTPLX) — README: 설치 방법과 메모리 표.",
          "[Releases](https://github.com/youssofal/MTPLX/releases) — 3.1.0 버전, 2026년 12월 14일.",
          "[NOTICE](https://github.com/youssofal/MTPLX/blob/main/NOTICE) — 라이선스의 저작자 표시 조건."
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
  },
}
