// apfel Review: command-line tool, chat prompt and OpenAI-compatible local server over the on-device AI model that ships with macOS (Apple silicon, macOS 26+)
// Slug: apfel-review
// Facts read 2026-12-22 from github.com/Arthur-Ficial/apfel (README, docs/install.md, docs/server-security.md, GitHub API), apfel.franzai.com, formulae.brew.sh and the maker company imprint. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 1.20.0 on 2026-11-24; last push 2026-12-13, docs-only). HQ flag AT from the maker company imprint (fullstackoptimization.com/l/imprint) via the franzai project footer.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-en.webp",
    "title": "apfel Review: Apple’s On-Device AI Model as a Command-Line Tool and Local API Server for Mac",
    "seoTitle": "apfel Review: Mac On-Device AI in the Terminal",
    "intro": "apfel is a free, open-source command-line tool for Apple silicon Macs. It exposes the on-device AI model that ships with macOS as a UNIX command, a chat prompt and an OpenAI-compatible local server. This review covers requirements, limits, privacy and licensing.",
    "metaDescription": "apfel runs the on-device AI model built into macOS from the terminal and as a local OpenAI-compatible server. Free, MIT licence, Apple silicon only.",
    "twitterDescription": "apfel review: the on-device AI model in macOS as a command-line tool and OpenAI-compatible local server. Free, MIT licence.",
    "audience": "Mac users and developers who want to script the on-device AI model that comes with macOS, or point OpenAI-style clients at a local server, and who want to know the requirements, the model limits and the privacy claims first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "apfel review",
      "apfel mac",
      "apfel ai command line",
      "apfel foundation models",
      "apfel openai compatible server"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel is a free, MIT-licensed command-line tool that, according to the project, runs Apple’s on-device AI model from the terminal and as a local OpenAI-compatible server.** It needs a Mac with Apple silicon, macOS 26 or later and Apple Intelligence enabled.",
    "quickAnswerTop": {
      "en": {
        "question": "Does apfel run an AI model on my Mac without the cloud?",
        "answer": "According to the project, yes: it uses the on-device model that macOS provides through Apple’s FoundationModels framework, with no API key, no cloud and no model download. It needs macOS 26 or later, Apple silicon and Apple Intelligence turned on.",
        "bullets": [
          "Free and open source under the MIT licence; install with Homebrew.",
          "One built-in model of about 3 billion parameters with a context window of 4096 tokens on macOS 26.",
          "Latest release read: 1.20.0 on 24 November 2026; latest repository update on 28 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get apfel",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-apfel"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
      },
      {
        "label": "How to Set Up apfel",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "apfel is a free command-line tool and local OpenAI-compatible server for the on-device AI model that ships with macOS on Apple silicon Macs."
          },
          {
            "type": "plain-terms",
            "text": "You type a prompt in the terminal, or point an OpenAI-style app at a local address, and the answer comes from the model inside macOS. According to the project, there is nothing else to download."
          }
        ],
        "items": [
          "Cost: free; MIT licence; no API key and no model download according to the project.",
          "Needs: Apple silicon Mac, macOS 26 (Tahoe) or later and Apple Intelligence enabled.",
          "Model: one built-in model of about 3 billion parameters; context window of 4096 tokens on macOS 26 (input and output together).",
          "Modes: command-line tool, interactive chat, and an OpenAI-compatible server on localhost; MCP tools are supported.",
          "Latest release read: 1.20.0 on 24 November 2026; latest repository update on 28 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested apfel. This review rests on the project’s own published pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get apfel",
        "content": [
          "**Install apfel with Homebrew, or build it from source with Swift 6.3 and the macOS 27 SDK.** The project site, the GitHub repository and the Homebrew formula are the primary sources used for this review."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "Item": "Source code",
            "Link": "[apfel on GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "Item": "Install guide",
            "Link": "[Install guide](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "Item": "Releases",
            "Link": "[apfel releases](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "Item": "Homebrew",
            "Link": "[apfel formula](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel works only on Macs. There is no Windows, Linux, iPhone or Android version."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "apfel"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "apfel": "1.20.0"
          },
          {
            "Attribute": "Released",
            "apfel": "24 November 2026"
          },
          {
            "Attribute": "Licence",
            "apfel": "MIT, open source"
          },
          {
            "Attribute": "Platform",
            "apfel": "macOS 26 or later, Apple silicon"
          },
          {
            "Attribute": "Price",
            "apfel": "Free"
          },
          {
            "Attribute": "Local model",
            "apfel": "Apple’s built-in model, about 3B parameters"
          },
          {
            "Attribute": "Maker",
            "apfel": "Franz Enzenhofer (per project site), Austria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "What apfel Does",
        "content": [
          "**apfel turns the AI model inside macOS into a command-line tool.** You can pass a prompt, pipe text in, attach text files, PDFs and images, ask for JSON output or output that follows a schema, and run batches of prompts from a file.",
          "**The same model is also served as an OpenAI-compatible API on localhost.** According to the README, the server supports chat completions and the Responses API, streaming, tool calling and JSON schema output, so OpenAI SDKs can use it with a local base URL.",
          "An interactive chat prompt is included for testing prompts, and MCP servers, local or remote, can be attached so the model can call tools. The project lists companion apps, such as a chat client and a menu-bar tool, that are built on apfel."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**apfel does not download or load models of its own: it uses the single model that macOS provides.** That sets the limits below, which the project documents in its README."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Model",
            "What the project says": "One built-in model of about 3B parameters",
            "Limit": "Set by macOS, not selectable"
          },
          {
            "Item": "Context window",
            "What the project says": "4096 tokens; 8192 on macOS 27 with M3+ and 12 GB+",
            "Limit": "Input and output share it"
          },
          {
            "Item": "Guardrails",
            "What the project says": "Apple’s safety system can block harmless prompts",
            "Limit": "A permissive flag reduces false blocks"
          },
          {
            "Item": "Not supported",
            "What the project says": "Embeddings and legacy completions return an error",
            "Limit": "Use another tool for embeddings"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up apfel",
        "numberedItems": [
          "Check that you have an Apple silicon Mac with macOS 26 or later, then turn on Apple Intelligence in System Settings.",
          "Install with `brew install apfel`.",
          "Run `apfel --model-info` to see whether the model is available and how large its context window is.",
          "Send a first prompt: `apfel \"What is the capital of Austria?\"`.",
          "For other apps, start `apfel --serve` and use `http://localhost:11434/v1` as the base URL with the model name `apple-foundationmodel`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Apple silicon (M1 or later), macOS 26 or later and Apple Intelligence enabled, according to the README. The Homebrew install guide names macOS 26.4 or newer.",
          "The larger 8192-token window needs macOS 27, an M3 or newer chip and 12 GB or more; other Macs have 4096 tokens."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Summarize a document: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "Review a change: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "Get code only: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "\"Model unavailable\": Apple Intelligence is off, or device and Siri language do not match (install guide).",
          "The model may still be downloading after you first enable Apple Intelligence; the install guide gives about 3 to 4 GB.",
          "Apple Intelligence does not work on devices bought in China mainland, according to the install guide.",
          "Asking for today’s date: the model does not know it; pass the date in a system prompt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, inference runs entirely on the Mac, and the project site says apfel sends no telemetry and adds no tracking.**"
        ],
        "items": [
          "The README describes inference as on-device with no network use. Remote MCP servers are the exception: if you attach one, the tool calls go over the network to that server.",
          "The server listens on localhost by default, checks the browser origin, has cross-origin access switched off and uses no token unless you set one, according to the server-security guide.",
          "The model is Apple’s, and Apple Intelligence must be enabled in System Settings, so Apple’s own settings and terms apply to that part.",
          "PromptQuorum found no privacy policy page on the project site. The privacy statements are in the README and on the site itself.",
          "The imprint of the maker’s company, linked from the maker’s site, gives an address in Vienna, Austria."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel vs. Alternatives",
        "content": [
          "These tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "apfel",
            "Pick it when": "You want to script the on-device model that ships with macOS",
            "Price": "Free"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You want to choose your own open models on Mac, Windows or Linux",
            "Price": "Free"
          },
          {
            "Tool": "[Shimmy](/power-local-llm/shimmy-review)",
            "Pick it when": "You want a small OpenAI-compatible server for GGUF models",
            "Price": "Free"
          },
          {
            "Tool": "[aichat](/power-local-llm/aichat-review)",
            "Pick it when": "You want a terminal chat client that talks to several backends",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is apfel free?",
            "a": "Yes. The project is published under the MIT licence and the tool itself has no price. It uses the model that comes with macOS, so there is no model download and no API key, according to the project."
          },
          {
            "q": "Which Macs does apfel support?",
            "a": "Macs with Apple silicon (M1 or later) on macOS 26 (Tahoe) or later with Apple Intelligence enabled, according to the install guide. Intel Macs are not supported. The larger on-device model needs macOS 27 and an M3 or newer chip with 12 GB or more."
          },
          {
            "q": "Does apfel work offline?",
            "a": "The README says inference is 100% on-device with zero network use. Remote MCP servers and anything else you connect need internet."
          },
          {
            "q": "How do I install apfel?",
            "a": "Through Homebrew, where it is available in the main Homebrew formula collection, or by building it from source. Building needs Swift 6.3 and the macOS 27 SDK, but the built program runs on macOS 26 as well, according to the install guide."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "apfel suits Mac users and developers who want to script the AI model that already ships with macOS, or give OpenAI-style tools a local server without downloading a model, and who accept a small model with a short context window.",
          "The reservations: it works only on Apple silicon Macs with macOS 26 or later and Apple Intelligence, you cannot choose another model, the context window is short, Apple’s guardrails can block harmless prompts."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[apfel on GitHub](https://github.com/Arthur-Ficial/apfel) — README, licence and limitations.",
          "[Release 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — release date and changes.",
          "[Install guide](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — requirements and installation.",
          "[Server security guide](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, origin checks and tokens.",
          "[apfel website](https://apfel.franzai.com) — maker and privacy statements.",
          "[Maker’s company imprint](https://www.fullstackoptimization.com/l/imprint) — company name and address.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLMs to Run and Serve Compared](/power-local-llm/local-llm-run-serve-compared) — runtimes and servers side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://apfel.franzai.com",
    "nugget": {
      "angle": "the AI already on your Mac",
      "fact": "The README says apfel exposes the on-device model that ships with macOS as a UNIX tool and local OpenAI-compatible server, with no API key and no cloud.",
      "sourceUrl": "https://github.com/Arthur-Ficial/apfel",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-de.webp",
    "title": "apfel Rezension: Apples KI-Modell auf dem Gerät als Kommandozeilenwerkzeug und lokaler API-Server für den Mac",
    "seoTitle": "apfel Rezension: Mac-KI auf dem Gerät im Terminal",
    "intro": "apfel ist ein kostenloses, quelloffenes Kommandozeilenwerkzeug für Macs mit Apple Silicon. Es stellt das KI-Modell, das mit macOS auf dem Gerät mitgeliefert wird, als UNIX-Befehl, als Chat-Eingabe und als OpenAI-kompatiblen lokalen Server bereit. Diese Rezension behandelt Voraussetzungen, Grenzen, Datenschutz und Lizenz.",
    "metaDescription": "apfel führt das KI-Modell von macOS im Terminal und als lokalen OpenAI-kompatiblen Server aus. Kostenlos, unter MIT-Lizenz, nur für Apple Silicon.",
    "twitterDescription": "apfel Rezension: das KI-Modell von macOS als Kommandozeilenwerkzeug und OpenAI-kompatibler lokaler Server. Kostenlos, MIT-Lizenz.",
    "audience": "Mac-Nutzer und Entwickler, die das mit macOS gelieferte KI-Modell per Skript nutzen oder OpenAI-artige Clients auf einen lokalen Server richten wollen und vorab Voraussetzungen, Modellgrenzen und Datenschutzangaben kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "apfel test",
      "apfel mac",
      "apfel ki kommandozeile",
      "apfel foundation models",
      "apfel openai-kompatibler server"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel ist ein kostenloses Kommandozeilenwerkzeug unter MIT-Lizenz, das laut Projekt Apples KI-Modell auf dem Gerät im Terminal und als lokalen OpenAI-kompatiblen Server ausführt.** Es braucht einen Mac mit Apple Silicon, macOS 26 oder neuer und aktivierte Apple Intelligence.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt apfel ein KI-Modell auf meinem Mac ohne Cloud aus?",
        "answer": "Laut Projekt ja: apfel nutzt das Modell, das macOS über Apples FoundationModels-Framework bereitstellt, ohne API-Schlüssel, ohne Cloud und ohne Modell-Download. Nötig sind macOS 26 oder neuer, Apple Silicon und eingeschaltete Apple Intelligence.",
        "bullets": [
          "Kostenlos und quelloffen unter der MIT-Lizenz; Installation mit Homebrew.",
          "Ein eingebautes Modell mit rund 3 Milliarden Parametern und einem Kontextfenster von 4096 Token unter macOS 26.",
          "Gelesene aktuelle Version: 1.20.0 vom 24. November 2026; letzte Repository-Aktualisierung am 28. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "apfel holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-apfel"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
      },
      {
        "label": "apfel einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
            "text": "apfel ist ein kostenloses Kommandozeilenwerkzeug und lokaler OpenAI-kompatibler Server für das KI-Modell, das mit macOS auf Macs mit Apple Silicon mitgeliefert wird."
          },
          {
            "type": "plain-terms",
            "text": "Sie tippen einen Prompt im Terminal oder richten eine OpenAI-artige App auf eine lokale Adresse, und die Antwort kommt vom Modell in macOS. Laut Projekt muss nichts weiter heruntergeladen werden."
          }
        ],
        "items": [
          "Kosten: kostenlos; MIT-Lizenz; laut Projekt kein API-Schlüssel und kein Modell-Download.",
          "Voraussetzung: Mac mit Apple Silicon, macOS 26 (Tahoe) oder neuer und aktivierte Apple Intelligence.",
          "Modell: ein eingebautes Modell mit rund 3 Milliarden Parametern; Kontextfenster von 4096 Token unter macOS 26 (Ein- und Ausgabe zusammen).",
          "Modi: Kommandozeilenwerkzeug, interaktiver Chat und ein OpenAI-kompatibler Server auf localhost; MCP-Werkzeuge werden unterstützt.",
          "Gelesene aktuelle Version: 1.20.0 vom 24. November 2026; letzte Repository-Aktualisierung am 28. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat apfel nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "apfel bekommen",
        "content": [
          "**Installieren Sie apfel mit Homebrew oder bauen Sie es aus dem Quellcode mit Swift 6.3 und dem macOS-27-SDK.** Die Projektseite, das GitHub-Repository und die Homebrew-Formel sind die Primärquellen dieser Rezension."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[apfel auf GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installationsanleitung](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "Angebot": "Releases",
            "Link": "[apfel-Releases](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "Angebot": "Homebrew",
            "Link": "[apfel-Formel](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel läuft nur auf Macs. Es gibt keine Version für Windows, Linux, iPhone oder Android."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "apfel"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "apfel": "1.20.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "apfel": "24. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "apfel": "MIT, quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "apfel": "macOS 26 oder neuer, Apple Silicon"
          },
          {
            "Merkmal": "Preis",
            "apfel": "Kostenlos"
          },
          {
            "Merkmal": "Lokales Modell",
            "apfel": "Apples eingebautes Modell, rund 3 Mrd. Parameter"
          },
          {
            "Merkmal": "Hersteller",
            "apfel": "Franz Enzenhofer (laut Projektseite), Österreich"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "Was apfel kann",
        "content": [
          "**apfel macht das KI-Modell in macOS zu einem Kommandozeilenwerkzeug.** Sie können einen Prompt übergeben, Text per Pipe einspeisen, Textdateien, PDFs und Bilder anhängen, JSON-Ausgabe oder schemagebundene Ausgabe anfordern und Prompt-Stapel aus einer Datei abarbeiten.",
          "**Dasselbe Modell wird zudem als OpenAI-kompatible API auf localhost bereitgestellt.** Laut README unterstützt der Server Chat Completions und die Responses-API, Streaming, Tool-Aufrufe und JSON-Schema-Ausgabe, sodass OpenAI-SDKs ihn mit einer lokalen Basis-URL nutzen können.",
          "Eine interaktive Chat-Eingabe zum Testen von Prompts ist enthalten, und MCP-Server, lokal oder entfernt, lassen sich anbinden, damit das Modell Werkzeuge aufrufen kann. Das Projekt führt Begleit-Apps auf, etwa einen Chat-Client und ein Menüleisten-Werkzeug, die auf apfel aufbauen."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**apfel lädt keine eigenen Modelle herunter: Es nutzt das einzelne Modell, das macOS bereitstellt.** Daraus ergeben sich die folgenden Grenzen, die das Projekt in seiner README dokumentiert."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Modell",
            "Laut Projekt": "Ein eingebautes Modell mit rund 3 Mrd. Parametern",
            "Grenze": "Von macOS vorgegeben, nicht wählbar"
          },
          {
            "Punkt": "Kontextfenster",
            "Laut Projekt": "4096 Token; 8192 unter macOS 27 mit M3+ und 12 GB+",
            "Grenze": "Ein- und Ausgabe teilen es sich"
          },
          {
            "Punkt": "Schutzmechanismen",
            "Laut Projekt": "Apples Sicherheitssystem kann harmlose Prompts blockieren",
            "Grenze": "Ein Permissive-Schalter senkt Fehlblockaden"
          },
          {
            "Punkt": "Nicht unterstützt",
            "Laut Projekt": "Embeddings und alte Completions liefern einen Fehler",
            "Grenze": "Für Embeddings anderes Werkzeug nutzen"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "apfel einrichten",
        "numberedItems": [
          "Prüfen Sie: Mac mit Apple Silicon und macOS 26 oder neuer; dann Apple Intelligence in den Systemeinstellungen einschalten.",
          "Mit `brew install apfel` installieren.",
          "`apfel --model-info` zeigt, ob das Modell verfügbar ist und wie groß das Kontextfenster ist.",
          "Erste Anfrage senden: `apfel \"What is the capital of Austria?\"`.",
          "Für andere Apps `apfel --serve` starten und `http://localhost:11434/v1` als Basis-URL mit dem Modellnamen `apple-foundationmodel` verwenden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Laut README: Apple Silicon (M1 oder neuer), macOS 26 oder neuer und aktivierte Apple Intelligence. Die Homebrew-Anleitung nennt macOS 26.4 oder neuer.",
          "Das größere Fenster mit 8192 Token braucht macOS 27, einen M3 oder neuer und mindestens 12 GB; andere Macs haben 4096 Token."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Dokument zusammenfassen: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "Änderung prüfen: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "Nur Code ausgeben: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "„Model unavailable“: Apple Intelligence ist aus, oder Geräte- und Siri-Sprache stimmen nicht überein (Installationsanleitung).",
          "Nach dem ersten Aktivieren lädt das Modell möglicherweise noch; die Anleitung nennt etwa 3 bis 4 GB.",
          "Laut Anleitung funktioniert Apple Intelligence nicht auf in Festlandchina gekauften Geräten.",
          "Nach dem heutigen Datum fragen: Das Modell kennt es nicht; geben Sie es im System-Prompt mit."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt läuft die Inferenz vollständig auf dem Mac, und die Projektseite sagt, apfel sende keine Telemetrie und füge kein Tracking hinzu.**"
        ],
        "items": [
          "Die README beschreibt die Inferenz als lokal ohne Netzwerknutzung. Ausnahme sind entfernte MCP-Server: Binden Sie einen an, gehen die Werkzeugaufrufe über das Netzwerk an diesen Server.",
          "Der Server lauscht laut Sicherheitsanleitung standardmäßig auf localhost, prüft die Browser-Herkunft, hat den Zugriff von anderen Ursprüngen abgeschaltet und verlangt kein Token, solange Sie keins setzen.",
          "Das Modell stammt von Apple, und Apple Intelligence muss in den Systemeinstellungen aktiviert sein; für diesen Teil gelten daher Apples eigene Einstellungen und Bedingungen.",
          "PromptQuorum hat auf der Projektseite keine Datenschutzerklärung als eigene Seite gefunden. Die Datenschutzangaben stehen in der README und auf der Seite selbst.",
          "Das Impressum der Firma des Herstellers, auf das dessen Website verlinkt, nennt eine Adresse in Wien, Österreich."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel im Vergleich",
        "content": [
          "Diese Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "apfel",
            "Wählen, wenn": "Sie wollen das mit macOS gelieferte Modell per Skript nutzen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Ollama](/de/power-local-llm/ollama-review)",
            "Wählen, wenn": "Sie wollen eigene offene Modelle auf Mac, Windows oder Linux wählen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Shimmy](/de/power-local-llm/shimmy-review)",
            "Wählen, wenn": "Sie wollen einen kleinen OpenAI-kompatiblen Server für GGUF-Modelle",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[aichat](/de/power-local-llm/aichat-review)",
            "Wählen, wenn": "Sie wollen einen Terminal-Chat-Client für mehrere Backends",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist apfel kostenlos?",
            "a": "Ja. Das Projekt steht unter der MIT-Lizenz, und das Werkzeug selbst kostet nichts. Es nutzt das mit macOS gelieferte Modell, daher gibt es laut Projekt keinen Modell-Download und keinen API-Schlüssel."
          },
          {
            "q": "Welche Macs unterstützt apfel?",
            "a": "Macs mit Apple Silicon (M1 oder neuer) unter macOS 26 (Tahoe) oder neuer mit aktivierter Apple Intelligence, laut Installationsanleitung. Intel-Macs werden nicht unterstützt. Das größere Modell auf dem Gerät braucht macOS 27 und einen M3 oder neueren Chip mit mindestens 12 GB."
          },
          {
            "q": "Funktioniert apfel offline?",
            "a": "Die README sagt, die Inferenz laufe zu 100 % auf dem Gerät ohne Netzwerknutzung. Entfernte MCP-Server und alles, was Sie sonst anbinden, brauchen Internet."
          },
          {
            "q": "Wie installiere ich apfel?",
            "a": "Über Homebrew, wo es in der Haupt-Formelsammlung von Homebrew verfügbar ist, oder durch Bauen aus dem Quellcode. Das Bauen braucht Swift 6.3 und das macOS-27-SDK, das fertige Programm läuft laut Installationsanleitung aber auch unter macOS 26."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "apfel passt zu Mac-Nutzern und Entwicklern, die das mit macOS gelieferte KI-Modell per Skript nutzen oder OpenAI-artigen Werkzeugen einen lokalen Server ohne Modell-Download bieten wollen und ein kleines Modell mit kurzem Kontextfenster akzeptieren.",
          "Die Vorbehalte: Es läuft nur auf Macs mit Apple Silicon unter macOS 26 oder neuer mit Apple Intelligence, ein anderes Modell lässt sich nicht wählen, das Kontextfenster ist kurz, Apples Schutzmechanismen können harmlose Prompts blockieren."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[apfel auf GitHub](https://github.com/Arthur-Ficial/apfel) — README, Lizenz und Einschränkungen.",
          "[Release 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — Veröffentlichungsdatum und Änderungen.",
          "[Installationsanleitung](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — Voraussetzungen und Installation.",
          "[Anleitung zur Server-Sicherheit](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, Herkunftsprüfung und Token.",
          "[apfel-Website](https://apfel.franzai.com) — Hersteller und Datenschutzangaben.",
          "[Impressum der Firma des Herstellers](https://www.fullstackoptimization.com/l/imprint) — Firmenname und Adresse.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs zum Ausführen und Bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — Laufzeiten und Server nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-es.webp",
    "title": "Reseña de apfel: el modelo de IA de Apple en el dispositivo como herramienta de línea de comandos y servidor de API local para Mac",
    "seoTitle": "Reseña de apfel: IA del Mac en la terminal",
    "intro": "apfel es una herramienta de línea de comandos gratuita y de código abierto para Mac con Apple silicon. Ofrece el modelo de IA en el dispositivo que incluye macOS como comando UNIX, como chat interactivo y como servidor local compatible con OpenAI. Esta reseña cubre requisitos, límites, privacidad y licencia.",
    "metaDescription": "apfel ejecuta el modelo de IA integrado en macOS desde la terminal y como servidor local compatible con OpenAI. Gratis, licencia MIT, solo Apple silicon.",
    "twitterDescription": "Reseña de apfel: el modelo de IA de macOS como herramienta de línea de comandos y servidor local compatible con OpenAI. Gratis, licencia MIT.",
    "audience": "Usuarios de Mac y desarrolladores que quieren automatizar con scripts el modelo de IA que trae macOS, o apuntar clientes de estilo OpenAI a un servidor local, y que quieren conocer antes los requisitos, los límites del modelo y las afirmaciones de privacidad.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "reseña apfel",
      "apfel mac",
      "apfel ia línea de comandos",
      "apfel foundation models",
      "apfel servidor compatible con openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel es una herramienta de línea de comandos gratuita con licencia MIT que, según el proyecto, ejecuta el modelo de IA de Apple en el dispositivo desde la terminal y como servidor local compatible con OpenAI.** Necesita un Mac con Apple silicon, macOS 26 o posterior y Apple Intelligence activada.",
    "quickAnswerTop": {
      "es": {
        "question": "¿apfel ejecuta un modelo de IA en mi Mac sin la nube?",
        "answer": "Según el proyecto, sí: usa el modelo que macOS ofrece mediante el framework FoundationModels de Apple, sin clave de API, sin nube y sin descarga de modelos. Necesita macOS 26 o posterior, Apple silicon y Apple Intelligence activada.",
        "bullets": [
          "Gratis y de código abierto con licencia MIT; se instala con Homebrew.",
          "Un modelo integrado de unos 3.000 millones de parámetros con una ventana de contexto de 4096 tokens en macOS 26.",
          "Última versión leída: 1.20.0 del 24 de noviembre de 2026; última actualización del repositorio el 28 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener apfel",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-apfel"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Cómo configurar apfel",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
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
        "label": "FAQ",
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
            "text": "apfel es una herramienta de línea de comandos gratuita y un servidor local compatible con OpenAI para el modelo de IA en el dispositivo que incluye macOS en los Mac con Apple silicon."
          },
          {
            "type": "plain-terms",
            "text": "Escribes un prompt en la terminal, o apuntas una app de estilo OpenAI a una dirección local, y la respuesta viene del modelo que hay dentro de macOS. Según el proyecto, no hay que descargar nada más."
          }
        ],
        "items": [
          "Coste: gratis; licencia MIT; sin clave de API ni descarga de modelos, según el proyecto.",
          "Requisitos: Mac con Apple silicon, macOS 26 (Tahoe) o posterior y Apple Intelligence activada.",
          "Modelo: un modelo integrado de unos 3.000 millones de parámetros; ventana de contexto de 4096 tokens en macOS 26 (entrada y salida juntas).",
          "Modos: herramienta de línea de comandos, chat interactivo y un servidor compatible con OpenAI en localhost; admite herramientas MCP.",
          "Última versión leída: 1.20.0 del 24 de noviembre de 2026; última actualización del repositorio el 28 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado apfel en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir apfel",
        "content": [
          "**Instala apfel con Homebrew, o compílalo desde el código fuente con Swift 6.3 y el SDK de macOS 27.** El sitio del proyecto, el repositorio de GitHub y la fórmula de Homebrew son las fuentes primarias de esta reseña."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[apfel en GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Guía de instalación](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de apfel](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "Elemento": "Homebrew",
            "Enlace": "[Fórmula de apfel](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel funciona solo en Mac. No hay versión para Windows, Linux, iPhone ni Android."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "apfel"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "apfel": "1.20.0"
          },
          {
            "Atributo": "Publicada",
            "apfel": "24 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "apfel": "MIT, código abierto"
          },
          {
            "Atributo": "Plataforma",
            "apfel": "macOS 26 o posterior, Apple silicon"
          },
          {
            "Atributo": "Precio",
            "apfel": "Gratis"
          },
          {
            "Atributo": "Modelo local",
            "apfel": "Modelo integrado de Apple, unos 3B de parámetros"
          },
          {
            "Atributo": "Creador",
            "apfel": "Franz Enzenhofer (según el sitio), Austria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "Qué hace apfel",
        "content": [
          "**apfel convierte el modelo de IA de macOS en una herramienta de línea de comandos.** Puedes pasar un prompt, enviar texto por tubería, adjuntar archivos de texto, PDF e imágenes, pedir salida JSON o salida que siga un esquema, y procesar lotes de prompts desde un archivo.",
          "**El mismo modelo se ofrece también como API compatible con OpenAI en localhost.** Según el README, el servidor admite chat completions y la API Responses, streaming, llamadas a herramientas y salida con esquema JSON, de modo que los SDK de OpenAI pueden usarlo con una URL base local.",
          "Incluye un chat interactivo para probar prompts, y se pueden conectar servidores MCP, locales o remotos, para que el modelo llame a herramientas. El proyecto lista apps complementarias, como un cliente de chat y una herramienta de barra de menús, construidas sobre apfel."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**apfel no descarga ni carga modelos propios: usa el único modelo que ofrece macOS.** De ahí salen los límites siguientes, que el proyecto documenta en su README."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelo",
            "Según el proyecto": "Un modelo integrado de unos 3B de parámetros",
            "Límite": "Lo fija macOS, no se puede elegir"
          },
          {
            "Elemento": "Ventana de contexto",
            "Según el proyecto": "4096 tokens; 8192 en macOS 27 con M3+ y 12 GB+",
            "Límite": "Entrada y salida la comparten"
          },
          {
            "Elemento": "Salvaguardas",
            "Según el proyecto": "El sistema de seguridad de Apple puede bloquear prompts inocuos",
            "Límite": "Un indicador permisivo reduce bloqueos falsos"
          },
          {
            "Elemento": "No admitido",
            "Según el proyecto": "Embeddings y completions antiguos devuelven un error",
            "Límite": "Usa otra herramienta para embeddings"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar apfel",
        "numberedItems": [
          "Comprueba que tienes un Mac con Apple silicon y macOS 26 o posterior, y activa Apple Intelligence en Ajustes del Sistema.",
          "Instala con `brew install apfel`.",
          "`apfel --model-info` muestra si el modelo está disponible y el tamaño de su ventana de contexto.",
          "Envía un primer prompt: `apfel \"What is the capital of Austria?\"`.",
          "Para otras apps, inicia `apfel --serve` y usa `http://localhost:11434/v1` como URL base con el modelo `apple-foundationmodel`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Según el README: Apple silicon (M1 o posterior), macOS 26 o posterior y Apple Intelligence activada. La guía de Homebrew indica macOS 26.4 o posterior.",
          "La ventana de 8192 tokens requiere macOS 27, un chip M3 o posterior y 12 GB o más; los demás Mac tienen 4096."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Resumir un documento: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "Revisar un cambio: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "Obtener solo código: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "«Model unavailable»: Apple Intelligence está desactivada o el idioma del equipo y el de Siri no coinciden (guía de instalación).",
          "Tras activarla por primera vez, el modelo puede seguir descargándose; la guía indica unos 3 a 4 GB.",
          "Según la guía, Apple Intelligence no funciona en equipos comprados en China continental.",
          "Preguntar la fecha de hoy: el modelo no la sabe; pásala en el prompt de sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, la inferencia se ejecuta por completo en el Mac, y el sitio del proyecto dice que apfel no envía telemetría ni añade seguimiento.**"
        ],
        "items": [
          "El README describe la inferencia como local, sin uso de red. La excepción son los servidores MCP remotos: si conectas uno, las llamadas a herramientas viajan por la red hasta ese servidor.",
          "Según la guía de seguridad, el servidor escucha en localhost por defecto, comprueba el origen del navegador, tiene el acceso entre orígenes desactivado y no usa token salvo que lo configures.",
          "El modelo es de Apple, y Apple Intelligence debe estar activada en Ajustes del Sistema, así que a esa parte se aplican los ajustes y términos de Apple.",
          "PromptQuorum no encontró una página de política de privacidad en el sitio del proyecto. Las declaraciones de privacidad están en el README y en el propio sitio.",
          "El aviso legal de la empresa del creador, enlazado desde su sitio web, da una dirección en Viena, Austria."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel frente a alternativas",
        "content": [
          "Estas herramientas también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "apfel",
            "Elígela cuando": "Quieres automatizar con scripts el modelo que trae macOS",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela cuando": "Quieres elegir tus propios modelos abiertos en Mac, Windows o Linux",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Shimmy](/es/power-local-llm/shimmy-review)",
            "Elígela cuando": "Quieres un servidor pequeño compatible con OpenAI para modelos GGUF",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[aichat](/es/power-local-llm/aichat-review)",
            "Elígela cuando": "Quieres un cliente de chat de terminal para varios backends",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿apfel es gratis?",
            "a": "Sí. El proyecto se publica con licencia MIT y la herramienta no tiene precio. Usa el modelo que viene con macOS, así que, según el proyecto, no hay descarga de modelos ni clave de API."
          },
          {
            "q": "¿Qué Mac admite apfel?",
            "a": "Mac con Apple silicon (M1 o posterior) con macOS 26 (Tahoe) o posterior y Apple Intelligence activada, según la guía de instalación. Los Mac con Intel no son compatibles. El modelo en el dispositivo más grande necesita macOS 27 y un chip M3 o más nuevo con 12 GB o más."
          },
          {
            "q": "¿apfel funciona sin conexión?",
            "a": "El README dice que la inferencia es 100 % en el dispositivo, sin uso de red. Los servidores MCP remotos y cualquier otra cosa que conectes necesitan internet."
          },
          {
            "q": "¿Cómo instalo apfel?",
            "a": "Con Homebrew, donde está disponible en la colección principal de fórmulas, o compilándolo desde el código fuente. Compilar necesita Swift 6.3 y el SDK de macOS 27, pero el programa resultante también funciona en macOS 26, según la guía de instalación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "apfel encaja con usuarios de Mac y desarrolladores que quieren automatizar con scripts el modelo de IA que ya trae macOS, o dar a herramientas de estilo OpenAI un servidor local sin descargar un modelo, y que aceptan un modelo pequeño con una ventana de contexto corta.",
          "Las reservas: solo funciona en Mac con Apple silicon, macOS 26 o posterior y Apple Intelligence; no puedes elegir otro modelo; la ventana de contexto es corta; las salvaguardas de Apple pueden bloquear prompts inocuos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[apfel en GitHub](https://github.com/Arthur-Ficial/apfel) — README, licencia y limitaciones.",
          "[Versión 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — fecha de publicación y cambios.",
          "[Guía de instalación](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — requisitos e instalación.",
          "[Guía de seguridad del servidor](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, comprobación de origen y tokens.",
          "[Sitio de apfel](https://apfel.franzai.com) — creador y declaraciones de privacidad.",
          "[Aviso legal de la empresa del creador](https://www.fullstackoptimization.com/l/imprint) — nombre y dirección de la empresa.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM locales para ejecutar y servir, comparados](/es/power-local-llm/local-llm-run-serve-compared) — entornos de ejecución y servidores lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-fr.webp",
    "title": "Avis sur apfel : le modèle d’IA d’Apple sur l’appareil, en outil de ligne de commande et serveur d’API local pour Mac",
    "seoTitle": "Avis sur apfel : l’IA du Mac dans le terminal",
    "intro": "apfel est un outil de ligne de commande gratuit et open source pour les Mac à puce Apple. Il expose le modèle d’IA sur l’appareil fourni avec macOS sous forme de commande UNIX, d’invite de chat et de serveur local compatible OpenAI. Cet article couvre les prérequis, les limites, la confidentialité et la licence.",
    "metaDescription": "apfel exécute le modèle d’IA intégré à macOS dans le terminal et comme serveur local compatible OpenAI. Gratuit, licence MIT, puce Apple uniquement.",
    "twitterDescription": "Avis sur apfel : le modèle d’IA de macOS en outil de ligne de commande et serveur local compatible OpenAI. Gratuit, licence MIT.",
    "audience": "Les utilisateurs de Mac et les développeurs qui veulent scripter le modèle d’IA fourni avec macOS, ou pointer des clients de type OpenAI vers un serveur local, et qui souhaitent connaître d’abord les prérequis, les limites du modèle et les affirmations de confidentialité.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "test apfel",
      "apfel mac",
      "apfel ia ligne de commande",
      "apfel foundation models",
      "apfel serveur compatible openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel est un outil de ligne de commande gratuit sous licence MIT qui, selon le projet, exécute le modèle d’IA d’Apple sur l’appareil depuis le terminal et comme serveur local compatible OpenAI.** Il exige un Mac à puce Apple, macOS 26 ou ultérieur et Apple Intelligence activée.",
    "quickAnswerTop": {
      "fr": {
        "question": "apfel exécute-t-il un modèle d’IA sur mon Mac sans le cloud ?",
        "answer": "Selon le projet, oui : il utilise le modèle que macOS fournit via le framework FoundationModels d’Apple, sans clé d’API, sans cloud et sans téléchargement de modèle. Il faut macOS 26 ou ultérieur, une puce Apple et Apple Intelligence activée.",
        "bullets": [
          "Gratuit et open source sous licence MIT ; installation avec Homebrew.",
          "Un modèle intégré d’environ 3 milliards de paramètres, avec une fenêtre de contexte de 4096 jetons sous macOS 26.",
          "Dernière version lue : 1.20.0 du 24 novembre 2026 ; dernière mise à jour du dépôt le 28 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir apfel",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-apfel"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Installer et configurer apfel",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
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
        "label": "Lectures associées",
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
            "text": "apfel est un outil de ligne de commande gratuit et un serveur local compatible OpenAI pour le modèle d’IA sur l’appareil fourni avec macOS sur les Mac à puce Apple."
          },
          {
            "type": "plain-terms",
            "text": "Vous saisissez une invite dans le terminal, ou vous pointez une application de type OpenAI vers une adresse locale, et la réponse vient du modèle présent dans macOS. Selon le projet, il n’y a rien d’autre à télécharger."
          }
        ],
        "items": [
          "Coût : gratuit ; licence MIT ; ni clé d’API ni téléchargement de modèle, selon le projet.",
          "Prérequis : Mac à puce Apple, macOS 26 (Tahoe) ou ultérieur et Apple Intelligence activée.",
          "Modèle : un modèle intégré d’environ 3 milliards de paramètres ; fenêtre de contexte de 4096 jetons sous macOS 26 (entrée et sortie ensemble).",
          "Modes : outil de ligne de commande, chat interactif et serveur compatible OpenAI sur localhost ; les outils MCP sont pris en charge.",
          "Dernière version lue : 1.20.0 du 24 novembre 2026 ; dernière mise à jour du dépôt le 28 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé apfel en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir apfel",
        "content": [
          "**Installez apfel avec Homebrew, ou compilez-le depuis les sources avec Swift 6.3 et le SDK macOS 27.** Le site du projet, le dépôt GitHub et la formule Homebrew sont les sources primaires de cet article."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[apfel sur GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Guide d’installation](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions d’apfel](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "Élément": "Homebrew",
            "Lien": "[Formule d’apfel](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel ne fonctionne que sur Mac. Il n’existe pas de version pour Windows, Linux, iPhone ou Android."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "apfel"
        ],
        "rows": [
          {
            "Critère": "Version",
            "apfel": "1.20.0"
          },
          {
            "Critère": "Publiée",
            "apfel": "24 novembre 2026"
          },
          {
            "Critère": "Licence",
            "apfel": "MIT, open source"
          },
          {
            "Critère": "Plateforme",
            "apfel": "macOS 26 ou ultérieur, puce Apple"
          },
          {
            "Critère": "Prix",
            "apfel": "Gratuit"
          },
          {
            "Critère": "Modèle local",
            "apfel": "Modèle intégré d’Apple, environ 3 Md de paramètres"
          },
          {
            "Critère": "Éditeur",
            "apfel": "Franz Enzenhofer (selon le site), Autriche"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "Ce que fait apfel",
        "content": [
          "**apfel fait du modèle d’IA de macOS un outil de ligne de commande.** Vous pouvez passer une invite, envoyer du texte par un tube, joindre des fichiers texte, des PDF et des images, demander une sortie JSON ou conforme à un schéma, et traiter des lots d’invites depuis un fichier.",
          "**Le même modèle est aussi servi comme API compatible OpenAI sur localhost.** Selon le README, le serveur prend en charge les chat completions et l’API Responses, le streaming, les appels d’outils et la sortie par schéma JSON, ce qui permet aux SDK OpenAI de l’utiliser avec une URL de base locale.",
          "Une invite de chat interactive est fournie pour tester des invites, et des serveurs MCP, locaux ou distants, peuvent être connectés pour que le modèle appelle des outils. Le projet liste des applications compagnons, comme un client de chat et un outil de barre des menus, construites sur apfel."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**apfel ne télécharge ni ne charge de modèles propres : il utilise l’unique modèle que fournit macOS.** Il en découle les limites ci-dessous, que le projet documente dans son README."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèle",
            "Selon le projet": "Un modèle intégré d’environ 3 Md de paramètres",
            "Limite": "Imposé par macOS, non sélectionnable"
          },
          {
            "Élément": "Fenêtre de contexte",
            "Selon le projet": "4096 jetons ; 8192 sous macOS 27 avec M3+ et 12 Go+",
            "Limite": "Entrée et sortie la partagent"
          },
          {
            "Élément": "Garde-fous",
            "Selon le projet": "Le système de sécurité d’Apple peut bloquer des invites anodines",
            "Limite": "Un indicateur permissif réduit les faux blocages"
          },
          {
            "Élément": "Non pris en charge",
            "Selon le projet": "Embeddings et anciennes completions renvoient une erreur",
            "Limite": "Utiliser un autre outil pour les embeddings"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer apfel",
        "numberedItems": [
          "Vérifiez que vous avez un Mac à puce Apple sous macOS 26 ou ultérieur, puis activez Apple Intelligence dans les Réglages Système.",
          "Installez avec `brew install apfel`.",
          "`apfel --model-info` indique si le modèle est disponible et la taille de sa fenêtre de contexte.",
          "Envoyez une première requête : `apfel \"What is the capital of Austria?\"`.",
          "Pour d’autres applications, lancez `apfel --serve` et utilisez `http://localhost:11434/v1` comme URL de base avec le modèle `apple-foundationmodel`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "Selon le README : puce Apple (M1 ou ultérieure), macOS 26 ou ultérieur et Apple Intelligence activée. Le guide Homebrew indique macOS 26.4 ou ultérieur.",
          "La fenêtre de 8192 jetons exige macOS 27, une puce M3 ou ultérieure et 12 Go ou plus ; les autres Mac disposent de 4096 jetons."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Résumer un document : `apfel -f report.pdf \"Summarize the key findings\"`.",
          "Relire une modification : `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "Obtenir uniquement du code : `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "« Model unavailable » : Apple Intelligence est désactivée, ou la langue de l’appareil et celle de Siri diffèrent (guide d’installation).",
          "Après la première activation, le modèle peut encore se télécharger ; le guide indique environ 3 à 4 Go.",
          "Selon le guide, Apple Intelligence ne fonctionne pas sur les appareils achetés en Chine continentale.",
          "Demander la date du jour : le modèle ne la connaît pas ; passez-la dans le prompt système."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, l’inférence s’exécute entièrement sur le Mac, et le site du projet affirme qu’apfel n’envoie aucune télémétrie et n’ajoute aucun suivi.**"
        ],
        "items": [
          "Le README décrit l’inférence comme locale, sans usage du réseau. L’exception concerne les serveurs MCP distants : si vous en connectez un, les appels d’outils transitent par le réseau jusqu’à ce serveur.",
          "Selon le guide de sécurité, le serveur écoute par défaut sur localhost, vérifie l’origine du navigateur, a l’accès inter-origines désactivé et n’utilise aucun jeton tant que vous n’en définissez pas.",
          "Le modèle est celui d’Apple, et Apple Intelligence doit être activée dans les Réglages Système ; les réglages et conditions d’Apple s’appliquent donc à cette partie.",
          "PromptQuorum n’a trouvé aucune page de politique de confidentialité sur le site du projet. Les déclarations de confidentialité figurent dans le README et sur le site lui-même.",
          "Les mentions légales de l’entreprise de l’auteur, liées depuis son site, indiquent une adresse à Vienne, en Autriche."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel face aux alternatives",
        "content": [
          "Ces outils figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "apfel",
            "À choisir si": "Vous voulez scripter le modèle fourni avec macOS",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez choisir vos propres modèles ouverts sur Mac, Windows ou Linux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Shimmy](/fr/power-local-llm/shimmy-review)",
            "À choisir si": "Vous voulez un petit serveur compatible OpenAI pour des modèles GGUF",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[aichat](/fr/power-local-llm/aichat-review)",
            "À choisir si": "Vous voulez un client de chat en terminal pour plusieurs backends",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "apfel est-il gratuit ?",
            "a": "Oui. Le projet est publié sous licence MIT et l’outil n’a pas de prix. Il utilise le modèle fourni avec macOS, donc, selon le projet, il n’y a ni téléchargement de modèle ni clé d’API."
          },
          {
            "q": "Quels Mac apfel prend-il en charge ?",
            "a": "Les Mac à puce Apple (M1 ou ultérieure) sous macOS 26 (Tahoe) ou ultérieur avec Apple Intelligence activée, selon le guide d’installation. Les Mac Intel ne sont pas pris en charge. Le plus grand modèle sur l’appareil exige macOS 27 et une puce M3 ou plus récente avec 12 Go ou plus."
          },
          {
            "q": "apfel fonctionne-t-il hors ligne ?",
            "a": "Le README indique que l’inférence est 100 % sur l’appareil, sans usage du réseau. Les serveurs MCP distants et tout ce que vous connectez d’autre ont besoin d’internet."
          },
          {
            "q": "Comment installer apfel ?",
            "a": "Avec Homebrew, où il est disponible dans la collection principale de formules, ou en le compilant depuis les sources. La compilation exige Swift 6.3 et le SDK macOS 27, mais le programme obtenu fonctionne aussi sous macOS 26, selon le guide d’installation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "apfel convient aux utilisateurs de Mac et aux développeurs qui veulent scripter le modèle d’IA déjà fourni avec macOS, ou offrir à des outils de type OpenAI un serveur local sans télécharger de modèle, et qui acceptent un petit modèle à fenêtre de contexte courte.",
          "Les réserves : il ne fonctionne que sur les Mac à puce Apple sous macOS 26 ou ultérieur avec Apple Intelligence, on ne peut pas choisir un autre modèle, la fenêtre de contexte est courte, les garde-fous d’Apple peuvent bloquer des invites anodines."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[apfel sur GitHub](https://github.com/Arthur-Ficial/apfel) — README, licence et limites.",
          "[Version 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — date de publication et changements.",
          "[Guide d’installation](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — prérequis et installation.",
          "[Guide de sécurité du serveur](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, vérification d’origine et jetons.",
          "[Site d’apfel](https://apfel.franzai.com) — auteur et déclarations de confidentialité.",
          "[Mentions légales de l’entreprise de l’auteur](https://www.fullstackoptimization.com/l/imprint) — nom et adresse de l’entreprise.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux à exécuter et à servir comparés](/fr/power-local-llm/local-llm-run-serve-compared) — environnements d’exécution et serveurs côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-ja.webp",
    "title": "apfelレビュー：AppleのオンデバイスAIモデルをMacのコマンドラインツールとローカルAPIサーバーで使う",
    "seoTitle": "apfelレビュー：MacのオンデバイスAIをターミナルで",
    "intro": "apfelは、Apple siliconのMac向けの無料のオープンソースのコマンドラインツールです。macOSに組み込まれたオンデバイスのAIモデルを、UNIXコマンド、チャット、OpenAI互換のローカルサーバーとして使えるようにします。本レビューでは、動作要件、制約、プライバシー、ライセンスを扱います。",
    "metaDescription": "apfelはmacOS内蔵のオンデバイスAIモデルをターミナルとOpenAI互換のローカルサーバーで実行します。無料、MITライセンス、Apple siliconのみ。動作要件と制約を確認しました。",
    "twitterDescription": "apfelレビュー：macOSのオンデバイスAIモデルをコマンドラインツールとOpenAI互換ローカルサーバーで。無料、MITライセンス。",
    "audience": "macOSに付属するオンデバイスのAIモデルをスクリプトから使いたい、またはOpenAI形式のクライアントをローカルサーバーに向けたいMacユーザーと開発者で、動作要件、モデルの制約、プライバシーに関する説明を先に知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "apfel レビュー",
      "apfel mac",
      "apfel ai コマンドライン",
      "apfel foundation models",
      "apfel openai互換サーバー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfelはMITライセンスの無料コマンドラインツールで、プロジェクトによればAppleのオンデバイスAIモデルをターミナルとOpenAI互換のローカルサーバーで実行します。**Apple siliconのMac、macOS 26以降、有効化したApple Intelligenceが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "apfelはクラウドなしでMac上のAIモデルを実行しますか？",
        "answer": "プロジェクトによれば、はい。macOSがAppleのFoundationModelsフレームワーク経由で提供するモデルを使い、APIキー、クラウド、モデルのダウンロードは不要です。macOS 26以降、Apple silicon、有効なApple Intelligenceが必要です。",
        "bullets": [
          "MITライセンスの無料オープンソース。Homebrewでインストールします。",
          "約30億パラメータの内蔵モデルが1つで、macOS 26ではコンテキストウィンドウは4096トークンです。",
          "確認した最新リリース：1.20.0（2026年11月24日公開）。リポジトリの最終更新は2026年12月28日です。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "apfelの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-apfel"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
      },
      {
        "label": "apfelのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
            "text": "apfelは、Apple siliconのMacでmacOSに組み込まれたオンデバイスAIモデルを使うための、無料のコマンドラインツール兼OpenAI互換ローカルサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "ターミナルにプロンプトを入力するか、OpenAI形式のアプリをローカルのアドレスに向けると、macOS内のモデルが回答します。プロジェクトによれば、ほかにダウンロードするものはありません。"
          }
        ],
        "items": [
          "費用：無料、MITライセンス。プロジェクトによればAPIキーもモデルのダウンロードも不要です。",
          "必要なもの：Apple siliconのMac、macOS 26（Tahoe）以降、有効化したApple Intelligence。",
          "モデル：約30億パラメータの内蔵モデルが1つ。macOS 26ではコンテキストウィンドウは4096トークン（入力と出力の合計）です。",
          "モード：コマンドラインツール、対話チャット、localhost上のOpenAI互換サーバー。MCPツールにも対応します。",
          "確認した最新リリース：1.20.0（2026年11月24日公開）。リポジトリの最終更新は2026年12月28日です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはapfelを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "apfelを入手する",
        "content": [
          "**apfelはHomebrewでインストールするか、Swift 6.3とmacOS 27 SDKでソースからビルドします。**本レビューの一次情報は、プロジェクトのサイト、GitHubリポジトリ、Homebrewの定義です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのapfel](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[apfelのリリース](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "項目": "Homebrew",
            "リンク": "[apfelのformula](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfelはMac専用です。Windows、Linux、iPhone、Android向けのバージョンはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "apfel"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "apfel": "1.20.0"
          },
          {
            "項目": "公開日",
            "apfel": "2026年11月24日"
          },
          {
            "項目": "ライセンス",
            "apfel": "MIT（オープンソース）"
          },
          {
            "項目": "対応",
            "apfel": "macOS 26以降、Apple silicon"
          },
          {
            "項目": "料金",
            "apfel": "無料"
          },
          {
            "項目": "ローカルモデル",
            "apfel": "Apple内蔵モデル（約30億パラメータ）"
          },
          {
            "項目": "提供元",
            "apfel": "Franz Enzenhofer（サイトによる）、オーストリア"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "apfelでできること",
        "content": [
          "**apfelは、macOS内のAIモデルをコマンドラインツールにします。**プロンプトを渡す、テキストをパイプで渡す、テキストファイル・PDF・画像を添付する、JSONまたはスキーマに沿った出力を求める、ファイルからプロンプトをまとめて処理する、といった使い方ができます。",
          "**同じモデルは、localhost上のOpenAI互換APIとしても提供されます。**READMEによると、サーバーはチャット補完とResponses API、ストリーミング、ツール呼び出し、JSONスキーマ出力に対応し、OpenAIのSDKからローカルのベースURLで使えます。",
          "プロンプトを試すための対話チャットが付属し、ローカルまたはリモートのMCPサーバーを接続してモデルにツールを呼び出させることもできます。プロジェクトは、apfelを土台にしたチャットクライアントやメニューバーツールなどの関連アプリも挙げています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**apfelは独自のモデルをダウンロードも読み込みもせず、macOSが提供する1つのモデルを使います。**そのため次の制約があり、プロジェクトはREADMEで説明しています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "約30億パラメータの内蔵モデルが1つ",
            "制約": "macOSが決め、選択不可"
          },
          {
            "項目": "コンテキストウィンドウ",
            "プロジェクトの説明": "4096トークン。macOS 27のM3以降・12GB以上は8192",
            "制約": "入力と出力で共有"
          },
          {
            "項目": "ガードレール",
            "プロジェクトの説明": "Appleの安全機能が無害なプロンプトを止めることがある",
            "制約": "許容フラグで誤ブロックを減らせる"
          },
          {
            "項目": "非対応",
            "プロジェクトの説明": "エンベディングと旧形式の補完はエラーを返す",
            "制約": "エンベディングは別ツールで"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "apfelのセットアップ手順",
        "numberedItems": [
          "Apple silicon搭載でmacOS 26以降のMacであることを確認し、システム設定でApple Intelligenceをオンにします。",
          "`brew install apfel`でインストールします。",
          "`apfel --model-info`で、モデルが使えるかとコンテキストウィンドウの大きさを確認します。",
          "最初のプロンプトを送ります：`apfel \"What is the capital of Austria?\"`。",
          "他のアプリから使う場合は`apfel --serve`を起動し、ベースURLに`http://localhost:11434/v1`、モデル名に`apple-foundationmodel`を指定します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "READMEによると、Apple silicon（M1以降）、macOS 26以降、Apple Intelligenceの有効化が必要です。Homebrewの手順書ではmacOS 26.4以降とされています。",
          "8192トークンのウィンドウにはmacOS 27、M3以降のチップ、12GB以上が必要で、それ以外のMacは4096トークンです。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "文書の要約：`apfel -f report.pdf \"Summarize the key findings\"`。",
          "変更のレビュー：`git diff HEAD~1 | apfel \"Review this diff\"`。",
          "コードだけを取得：`apfel --code \"a python function that deduplicates a list\"`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "「Model unavailable」：Apple Intelligenceがオフか、デバイスとSiriの言語が一致していません（インストールガイド）。",
          "初めて有効にした直後はモデルがダウンロード中のことがあります。ガイドでは約3〜4GBです。",
          "ガイドによると、中国本土で購入した端末ではApple Intelligenceが使えません。",
          "今日の日付を尋ねる：モデルは日付を知らないため、システムプロンプトで渡します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトによれば、推論はすべてMac上で実行され、プロジェクトのサイトはapfelがテレメトリを送らず、トラッキングも加えないとしています。**"
        ],
        "items": [
          "READMEは、推論をネットワークを使わないオンデバイス処理としています。例外はリモートのMCPサーバーで、接続するとツール呼び出しはネットワーク経由でそのサーバーに送られます。",
          "サーバーセキュリティのガイドによると、サーバーは既定でlocalhostで待ち受け、ブラウザーのオリジンを確認し、クロスオリジンのアクセスはオフで、トークンは設定しない限り使いません。",
          "モデルはAppleのもので、システム設定でApple Intelligenceを有効にする必要があります。この部分にはAppleの設定と規約が適用されます。",
          "PromptQuorumは、プロジェクトのサイトにプライバシーポリシー専用のページを見つけられませんでした。プライバシーに関する説明はREADMEとサイト本体にあります。",
          "作者のサイトからリンクされている作者の会社のインプリントには、オーストリア・ウィーンの住所が記載されています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfelと他のツールの比較",
        "content": [
          "これらのツールもディレクトリに掲載されています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "apfel",
            "こんなときに": "macOS付属のモデルをスクリプトから使いたい",
            "価格": "無料"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "こんなときに": "Mac・Windows・Linuxで好きなオープンモデルを選びたい",
            "価格": "無料"
          },
          {
            "ツール": "[Shimmy](/ja/power-local-llm/shimmy-review)",
            "こんなときに": "GGUFモデル向けの小さなOpenAI互換サーバーが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[aichat](/ja/power-local-llm/aichat-review)",
            "こんなときに": "複数のバックエンドに対応するターミナルのチャットクライアントが欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "apfelは無料ですか？",
            "a": "はい。プロジェクトはMITライセンスで公開され、ツール自体に料金はありません。macOSに付属するモデルを使うため、プロジェクトによればモデルのダウンロードもAPIキーも不要です。"
          },
          {
            "q": "apfelはどのMacに対応していますか？",
            "a": "インストールガイドによると、macOS 26（Tahoe）以降でApple Intelligenceを有効にしたApple silicon（M1以降）のMacです。Intel Macは非対応です。より大きなオンデバイスモデルには、macOS 27とM3以降のチップ、12GB以上が必要です。"
          },
          {
            "q": "apfelはオフラインで使えますか？",
            "a": "READMEは、推論は100%オンデバイスでネットワークを使わないとしています。リモートのMCPサーバーなど、ほかに接続するものにはインターネットが必要です。"
          },
          {
            "q": "apfelはどうやってインストールしますか？",
            "a": "Homebrewの標準のformulaコレクションから、またはソースからビルドします。ビルドにはSwift 6.3とmacOS 27 SDKが必要ですが、インストールガイドによれば、できあがったプログラムはmacOS 26でも動作します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "apfelは、macOSにすでに付属するAIモデルをスクリプトから使いたい方や、OpenAI形式のツールにモデルをダウンロードせずにローカルサーバーを用意したい方で、小型でコンテキストウィンドウの短いモデルを受け入れられる方に向いています。",
          "留意点：Apple silicon・macOS 26以降・Apple Intelligenceのある環境でしか動かないこと、ほかのモデルを選べないこと、コンテキストウィンドウが短いこと、Appleのガードレールが無害なプロンプトを止めることがあることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのapfel](https://github.com/Arthur-Ficial/apfel) — README、ライセンス、制約。",
          "[リリース1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — 公開日と変更点。",
          "[インストールガイド](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — 動作要件とインストール。",
          "[サーバーセキュリティのガイド](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost、オリジン確認、トークン。",
          "[apfelのサイト](https://apfel.franzai.com) — 作者とプライバシーに関する説明。",
          "[作者の会社のインプリント](https://www.fullstackoptimization.com/l/imprint) — 会社名と住所。",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの実行・提供ツール比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムとサーバーを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-zh.webp",
    "title": "apfel 评测：把 Apple 设备端 AI 模型变成 Mac 命令行工具和本地 API 服务器",
    "seoTitle": "apfel 评测：Mac 设备端 AI 命令行工具",
    "intro": "apfel 是面向 Apple silicon Mac 的免费开源命令行工具。它把 macOS 内置的设备端 AI 模型提供为 UNIX 命令、聊天提示符和兼容 OpenAI 的本地服务器。本评测涵盖系统要求、限制、隐私和许可。",
    "metaDescription": "apfel 在终端和兼容 OpenAI 的本地服务器中运行 macOS 内置的设备端 AI 模型。免费，MIT 许可，仅限 Apple silicon。已核查要求与限制。",
    "twitterDescription": "apfel 评测：把 macOS 的设备端 AI 模型变成命令行工具和兼容 OpenAI 的本地服务器。免费，MIT 许可。",
    "audience": "想用脚本调用 macOS 自带的设备端 AI 模型，或让 OpenAI 风格客户端连接本地服务器的 Mac 用户和开发者，并希望先了解系统要求、模型限制和隐私说明。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "apfel 评测",
      "apfel mac",
      "apfel ai 命令行",
      "apfel foundation models",
      "apfel 兼容 openai 服务器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel 是 MIT 许可的免费命令行工具，据项目称，它在终端和兼容 OpenAI 的本地服务器中运行 Apple 的设备端 AI 模型。**它需要 Apple silicon 的 Mac、macOS 26 或更高版本，并开启 Apple Intelligence。",
    "quickAnswerTop": {
      "zh": {
        "question": "apfel 能在不用云的情况下在我的 Mac 上运行 AI 模型吗？",
        "answer": "据项目称可以：它使用 macOS 通过 Apple 的 FoundationModels 框架提供的模型，无需 API 密钥、无需云、无需下载模型。它需要 macOS 26 或更高版本、Apple silicon，并开启 Apple Intelligence。",
        "bullets": [
          "免费开源，MIT 许可；用 Homebrew 安装。",
          "内置一个约 30 亿参数的模型，在 macOS 26 上上下文窗口为 4096 个 token。",
          "已读取的最新版本：1.20.0，发布于 2026年11月24日；仓库最近一次更新为 2026年12月28日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 apfel",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-apfel"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
      },
      {
        "label": "apfel 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "apfel 是免费的命令行工具和兼容 OpenAI 的本地服务器，用于调用 Apple silicon Mac 上 macOS 内置的设备端 AI 模型。"
          },
          {
            "type": "plain-terms",
            "text": "你在终端输入提示词，或让 OpenAI 风格的应用连接本地地址，回答来自 macOS 内的模型。据项目称，无需另外下载任何东西。"
          }
        ],
        "items": [
          "费用：免费；MIT 许可；据项目称无需 API 密钥，也无需下载模型。",
          "要求：Apple silicon 的 Mac、macOS 26（Tahoe）或更高版本，并开启 Apple Intelligence。",
          "模型：内置一个约 30 亿参数的模型；macOS 26 上上下文窗口为 4096 个 token（输入与输出合计）。",
          "模式：命令行工具、交互式聊天，以及 localhost 上兼容 OpenAI 的服务器；支持 MCP 工具。",
          "已读取的最新版本：1.20.0，发布于 2026年11月24日；仓库最近一次更新为 2026年12月28日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 apfel 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 apfel",
        "content": [
          "**用 Homebrew 安装 apfel，或使用 Swift 6.3 和 macOS 27 SDK 从源码构建。**项目网站、GitHub 仓库和 Homebrew 配方是本评测的一手来源。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 apfel](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "项目": "发布版本",
            "链接": "[apfel 发布页](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "项目": "Homebrew",
            "链接": "[apfel 配方](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel 仅适用于 Mac，没有 Windows、Linux、iPhone 或 Android 版本。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "apfel"
        ],
        "rows": [
          {
            "项目": "版本",
            "apfel": "1.20.0"
          },
          {
            "项目": "发布日期",
            "apfel": "2026年11月24日"
          },
          {
            "项目": "许可证",
            "apfel": "MIT，开源"
          },
          {
            "项目": "平台",
            "apfel": "macOS 26 或更高版本，Apple silicon"
          },
          {
            "项目": "价格",
            "apfel": "免费"
          },
          {
            "项目": "本地模型",
            "apfel": "Apple 内置模型，约 30 亿参数"
          },
          {
            "项目": "开发方",
            "apfel": "Franz Enzenhofer（据项目网站），奥地利"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "apfel 能做什么",
        "content": [
          "**apfel 把 macOS 内的 AI 模型变成命令行工具。**你可以传入提示词、通过管道传入文本、附加文本文件、PDF 和图片、要求 JSON 输出或符合模式的输出，也可以从文件批量处理提示词。",
          "**同一个模型还作为兼容 OpenAI 的 API 在 localhost 上提供。**据 README，服务器支持聊天补全和 Responses API、流式输出、工具调用以及 JSON 模式输出，OpenAI SDK 只需指向本地基础 URL 即可使用。",
          "项目自带用于测试提示词的交互式聊天，也可以连接本地或远程的 MCP 服务器，让模型调用工具。项目还列出了基于 apfel 构建的配套应用，例如聊天客户端和菜单栏工具。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**apfel 不会自行下载或加载模型，它使用 macOS 提供的那一个模型。**由此产生以下限制，项目在 README 中有说明。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "模型",
            "项目方说明": "内置一个约 30 亿参数的模型",
            "限制": "由 macOS 决定，不可选"
          },
          {
            "项目": "上下文窗口",
            "项目方说明": "4096 token；macOS 27 上 M3+ 和 12 GB+ 为 8192",
            "限制": "输入与输出共用"
          },
          {
            "项目": "安全护栏",
            "项目方说明": "Apple 的安全系统可能拦截无害提示词",
            "限制": "宽松标志可减少误拦"
          },
          {
            "项目": "不支持",
            "项目方说明": "嵌入和旧版补全会返回错误",
            "限制": "嵌入请用其他工具"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "apfel 安装与设置步骤",
        "numberedItems": [
          "确认是搭载 Apple silicon、运行 macOS 26 或更高版本的 Mac，并在系统设置中开启 Apple Intelligence。",
          "用 `brew install apfel` 安装。",
          "用 `apfel --model-info` 查看模型是否可用以及上下文窗口大小。",
          "发送第一个提示：`apfel \"What is the capital of Austria?\"`。",
          "供其他应用使用时，运行 `apfel --serve`，把 `http://localhost:11434/v1` 设为基础 URL，模型名用 `apple-foundationmodel`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "README 要求：Apple silicon（M1 或更新）、macOS 26 或更高版本，并开启 Apple Intelligence。Homebrew 安装说明写的是 macOS 26.4 或更高版本。",
          "8192 token 的窗口需要 macOS 27、M3 或更新芯片以及 12 GB 以上内存；其他 Mac 为 4096 token。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "总结文档：`apfel -f report.pdf \"Summarize the key findings\"`。",
          "审查改动：`git diff HEAD~1 | apfel \"Review this diff\"`。",
          "只输出代码：`apfel --code \"a python function that deduplicates a list\"`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "“Model unavailable”：未开启 Apple Intelligence，或设备语言与 Siri 语言不一致（安装指南）。",
          "首次开启后模型可能仍在下载，指南给出的大小约 3 到 4 GB。",
          "安装指南称，在中国大陆购买的设备无法使用 Apple Intelligence。",
          "询问今天日期：模型并不知道，请在系统提示中传入。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目称，推理完全在 Mac 上运行，项目网站称 apfel 不发送遥测数据，也不添加跟踪。**"
        ],
        "items": [
          "README 将推理描述为设备端运行，不使用网络。远程 MCP 服务器是例外：如果你连接了一个，工具调用会经网络发送到该服务器。",
          "据服务器安全指南，服务器默认监听 localhost，会检查浏览器来源，跨源访问处于关闭状态，除非你设置，否则不使用令牌。",
          "模型来自 Apple，必须在系统设置中开启 Apple Intelligence，因此这一部分适用 Apple 自己的设置和条款。",
          "PromptQuorum 没有在项目网站上找到独立的隐私政策页面。隐私说明见 README 和网站本身。",
          "开发者公司的法律声明（imprint）由其网站链接，列出了奥地利维也纳的一个地址。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel 与其他工具对比",
        "content": [
          "以下工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "apfel",
            "适合选它的情况": "想用脚本调用 macOS 自带的模型",
            "价格": "免费"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "适合选它的情况": "想在 Mac、Windows 或 Linux 上自选开放模型",
            "价格": "免费"
          },
          {
            "工具": "[Shimmy](/zh/power-local-llm/shimmy-review)",
            "适合选它的情况": "想要面向 GGUF 模型的小型 OpenAI 兼容服务器",
            "价格": "免费"
          },
          {
            "工具": "[aichat](/zh/power-local-llm/aichat-review)",
            "适合选它的情况": "想要支持多种后端的终端聊天客户端",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "apfel 免费吗？",
            "a": "免费。项目以 MIT 许可发布，工具本身不收费。它使用 macOS 自带的模型，因此据项目称无需下载模型，也无需 API 密钥。"
          },
          {
            "q": "apfel 支持哪些 Mac？",
            "a": "据安装指南，支持运行 macOS 26（Tahoe）或更高版本、已开启 Apple Intelligence 的 Apple silicon（M1 或更新）Mac。不支持 Intel Mac。更大的设备端模型需要 macOS 27 和 M3 或更新的芯片，且内存 12 GB 以上。"
          },
          {
            "q": "apfel 可以离线使用吗？",
            "a": "README 称推理 100% 在设备端，不使用网络。远程 MCP 服务器以及你连接的其他内容需要联网。"
          },
          {
            "q": "怎么安装 apfel？",
            "a": "通过 Homebrew（它位于 Homebrew 主配方库中），或从源码构建。构建需要 Swift 6.3 和 macOS 27 SDK，但据安装指南，构建出的程序也能在 macOS 26 上运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "apfel 适合想用脚本调用 macOS 已自带的 AI 模型、或想不下载模型就给 OpenAI 风格工具提供本地服务器的 Mac 用户和开发者，且能接受模型较小、上下文窗口较短。",
          "保留意见：只能在 Apple silicon、macOS 26 或更高版本并开启 Apple Intelligence 的 Mac 上使用；无法选择其他模型；上下文窗口较短；Apple 的安全护栏可能拦截无害提示词。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 上的 apfel](https://github.com/Arthur-Ficial/apfel) — README、许可证和限制。",
          "[1.20.0 版发布说明](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — 发布日期和变更。",
          "[安装指南](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — 系统要求和安装。",
          "[服务器安全指南](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost、来源检查和令牌。",
          "[apfel 网站](https://apfel.franzai.com) — 开发者和隐私说明。",
          "[开发者公司的法律声明](https://www.fullstackoptimization.com/l/imprint) — 公司名称和地址。",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行时和服务器并排对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-pt.webp",
    "title": "Análise do apfel: o modelo de IA da Apple no dispositivo como ferramenta de linha de comando e servidor de API local para Mac",
    "seoTitle": "Análise do apfel: IA do Mac no terminal",
    "intro": "O apfel é uma ferramenta de linha de comando gratuita e de código aberto para Macs com Apple silicon. Ele expõe o modelo de IA no dispositivo que acompanha o macOS como comando UNIX, como chat interativo e como servidor local compatível com a OpenAI. Esta análise cobre requisitos, limites, privacidade e licença.",
    "metaDescription": "O apfel executa o modelo de IA integrado ao macOS no terminal e como servidor local compatível com a OpenAI. Grátis, licença MIT, só Apple silicon.",
    "twitterDescription": "Análise do apfel: o modelo de IA do macOS como ferramenta de linha de comando e servidor local compatível com a OpenAI. Grátis, licença MIT.",
    "audience": "Usuários de Mac e desenvolvedores que querem automatizar com scripts o modelo de IA que acompanha o macOS, ou apontar clientes no estilo OpenAI para um servidor local, e que querem conhecer antes os requisitos, os limites do modelo e as afirmações de privacidade.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "análise apfel",
      "apfel mac",
      "apfel ia linha de comando",
      "apfel foundation models",
      "apfel servidor compatível com openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O apfel é uma ferramenta de linha de comando gratuita com licença MIT que, segundo o projeto, executa o modelo de IA da Apple no dispositivo no terminal e como servidor local compatível com a OpenAI.** Ele exige um Mac com Apple silicon, macOS 26 ou posterior e Apple Intelligence ativada.",
    "quickAnswerTop": {
      "pt": {
        "question": "O apfel executa um modelo de IA no meu Mac sem a nuvem?",
        "answer": "Segundo o projeto, sim: ele usa o modelo que o macOS oferece pelo framework FoundationModels da Apple, sem chave de API, sem nuvem e sem download de modelo. Exige macOS 26 ou posterior, Apple silicon e Apple Intelligence ativada.",
        "bullets": [
          "Grátis e de código aberto com licença MIT; instala-se com o Homebrew.",
          "Um modelo integrado de cerca de 3 bilhões de parâmetros, com janela de contexto de 4096 tokens no macOS 26.",
          "Última versão lida: 1.20.0, de 24 de novembro de 2026; última atualização do repositório em 28 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o apfel",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-apfel"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Como configurar o apfel",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O apfel é uma ferramenta de linha de comando gratuita e um servidor local compatível com a OpenAI para o modelo de IA no dispositivo que acompanha o macOS em Macs com Apple silicon."
          },
          {
            "type": "plain-terms",
            "text": "Você digita um prompt no terminal, ou aponta um app no estilo OpenAI para um endereço local, e a resposta vem do modelo que está dentro do macOS. Segundo o projeto, não há mais nada para baixar."
          }
        ],
        "items": [
          "Custo: grátis; licença MIT; sem chave de API nem download de modelo, segundo o projeto.",
          "Requisitos: Mac com Apple silicon, macOS 26 (Tahoe) ou posterior e Apple Intelligence ativada.",
          "Modelo: um modelo integrado de cerca de 3 bilhões de parâmetros; janela de contexto de 4096 tokens no macOS 26 (entrada e saída juntas).",
          "Modos: ferramenta de linha de comando, chat interativo e servidor compatível com a OpenAI em localhost; ferramentas MCP são compatíveis.",
          "Última versão lida: 1.20.0, de 24 de novembro de 2026; última atualização do repositório em 28 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o apfel na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o apfel",
        "content": [
          "**Instale o apfel com o Homebrew, ou compile-o a partir do código-fonte com o Swift 6.3 e o SDK do macOS 27.** O site do projeto, o repositório no GitHub e a fórmula do Homebrew são as fontes primárias desta análise."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[apfel no GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Guia de instalação](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do apfel](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "Item": "Homebrew",
            "Link": "[Fórmula do apfel](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "O apfel funciona apenas em Macs. Não há versão para Windows, Linux, iPhone ou Android."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "apfel"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "apfel": "1.20.0"
          },
          {
            "Atributo": "Lançada",
            "apfel": "24 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "apfel": "MIT, código aberto"
          },
          {
            "Atributo": "Plataforma",
            "apfel": "macOS 26 ou posterior, Apple silicon"
          },
          {
            "Atributo": "Preço",
            "apfel": "Grátis"
          },
          {
            "Atributo": "Modelo local",
            "apfel": "Modelo integrado da Apple, cerca de 3B de parâmetros"
          },
          {
            "Atributo": "Criador",
            "apfel": "Franz Enzenhofer (segundo o site), Áustria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "O que o apfel faz",
        "content": [
          "**O apfel transforma o modelo de IA do macOS em uma ferramenta de linha de comando.** Você pode passar um prompt, enviar texto por pipe, anexar arquivos de texto, PDFs e imagens, pedir saída em JSON ou saída que siga um esquema e processar lotes de prompts a partir de um arquivo.",
          "**O mesmo modelo também é servido como API compatível com a OpenAI em localhost.** Segundo o README, o servidor aceita chat completions e a API Responses, streaming, chamadas de ferramentas e saída com esquema JSON, de modo que os SDKs da OpenAI podem usá-lo com uma URL base local.",
          "Há um chat interativo para testar prompts, e servidores MCP, locais ou remotos, podem ser conectados para que o modelo chame ferramentas. O projeto lista apps complementares, como um cliente de chat e uma ferramenta de barra de menus, construídos sobre o apfel."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O apfel não baixa nem carrega modelos próprios: usa o único modelo que o macOS oferece.** Disso decorrem os limites abaixo, que o projeto documenta no README."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelo",
            "Segundo o projeto": "Um modelo integrado de cerca de 3B de parâmetros",
            "Limite": "Definido pelo macOS, não selecionável"
          },
          {
            "Item": "Janela de contexto",
            "Segundo o projeto": "4096 tokens; 8192 no macOS 27 com M3+ e 12 GB+",
            "Limite": "Entrada e saída a compartilham"
          },
          {
            "Item": "Proteções",
            "Segundo o projeto": "O sistema de segurança da Apple pode bloquear prompts inofensivos",
            "Limite": "Um sinalizador permissivo reduz bloqueios falsos"
          },
          {
            "Item": "Não compatível",
            "Segundo o projeto": "Embeddings e completions antigos retornam erro",
            "Limite": "Use outra ferramenta para embeddings"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o apfel",
        "numberedItems": [
          "Confirme que tem um Mac com Apple silicon e macOS 26 ou mais recente e ative o Apple Intelligence nos Ajustes do Sistema.",
          "Instale com `brew install apfel`.",
          "`apfel --model-info` mostra se o modelo está disponível e o tamanho da janela de contexto.",
          "Envie um primeiro prompt: `apfel \"What is the capital of Austria?\"`.",
          "Para outros apps, inicie `apfel --serve` e use `http://localhost:11434/v1` como URL base com o modelo `apple-foundationmodel`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Segundo o README: Apple silicon (M1 ou posterior), macOS 26 ou mais recente e Apple Intelligence ativado. O guia do Homebrew cita macOS 26.4 ou mais recente.",
          "A janela de 8192 tokens exige macOS 27, chip M3 ou posterior e 12 GB ou mais; os demais Macs têm 4096."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Resumir um documento: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "Revisar uma alteração: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "Obter apenas código: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "“Model unavailable”: o Apple Intelligence está desativado ou o idioma do aparelho e o da Siri não coincidem (guia de instalação).",
          "Após a primeira ativação, o modelo pode ainda estar baixando; o guia cita cerca de 3 a 4 GB.",
          "Segundo o guia, o Apple Intelligence não funciona em aparelhos comprados na China continental.",
          "Perguntar a data de hoje: o modelo não sabe; informe-a no prompt de sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, a inferência roda inteiramente no Mac, e o site do projeto diz que o apfel não envia telemetria nem adiciona rastreamento.**"
        ],
        "items": [
          "O README descreve a inferência como local, sem uso de rede. A exceção são os servidores MCP remotos: se você conectar um, as chamadas de ferramentas seguem pela rede até esse servidor.",
          "Segundo o guia de segurança, o servidor escuta em localhost por padrão, verifica a origem do navegador, tem o acesso entre origens desativado e não usa token a menos que você defina um.",
          "O modelo é da Apple, e a Apple Intelligence precisa estar ativada em Ajustes do Sistema, então os ajustes e termos da Apple se aplicam a essa parte.",
          "A PromptQuorum não encontrou uma página de política de privacidade no site do projeto. As declarações de privacidade estão no README e no próprio site.",
          "O aviso legal da empresa do criador, com link a partir do site dele, indica um endereço em Viena, Áustria."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel x alternativas",
        "content": [
          "Estas ferramentas também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "apfel",
            "Escolha quando": "Você quer automatizar com scripts o modelo que acompanha o macOS",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha quando": "Você quer escolher seus próprios modelos abertos no Mac, Windows ou Linux",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Shimmy](/pt/power-local-llm/shimmy-review)",
            "Escolha quando": "Você quer um servidor pequeno compatível com a OpenAI para modelos GGUF",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[aichat](/pt/power-local-llm/aichat-review)",
            "Escolha quando": "Você quer um cliente de chat de terminal para vários backends",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O apfel é gratuito?",
            "a": "Sim. O projeto é publicado sob a licença MIT e a ferramenta em si não tem preço. Ele usa o modelo que acompanha o macOS, então, segundo o projeto, não há download de modelo nem chave de API."
          },
          {
            "q": "Quais Macs o apfel suporta?",
            "a": "Macs com Apple silicon (M1 ou posterior) com macOS 26 (Tahoe) ou posterior e Apple Intelligence ativada, segundo o guia de instalação. Macs com Intel não são suportados. O modelo maior no dispositivo exige macOS 27 e um chip M3 ou mais novo com 12 GB ou mais."
          },
          {
            "q": "O apfel funciona offline?",
            "a": "O README diz que a inferência é 100% no dispositivo, sem uso de rede. Servidores MCP remotos e qualquer outra coisa que você conecte precisam de internet."
          },
          {
            "q": "Como instalo o apfel?",
            "a": "Pelo Homebrew, onde está disponível na coleção principal de fórmulas, ou compilando a partir do código-fonte. Compilar exige o Swift 6.3 e o SDK do macOS 27, mas o programa gerado também roda no macOS 26, segundo o guia de instalação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O apfel combina com usuários de Mac e desenvolvedores que querem automatizar com scripts o modelo de IA que já acompanha o macOS, ou dar a ferramentas no estilo OpenAI um servidor local sem baixar um modelo, e que aceitam um modelo pequeno com janela de contexto curta.",
          "As ressalvas: funciona apenas em Macs com Apple silicon, macOS 26 ou posterior e Apple Intelligence; não dá para escolher outro modelo; a janela de contexto é curta; as proteções da Apple podem bloquear prompts inofensivos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[apfel no GitHub](https://github.com/Arthur-Ficial/apfel) — README, licença e limitações.",
          "[Versão 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — data de lançamento e mudanças.",
          "[Guia de instalação](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — requisitos e instalação.",
          "[Guia de segurança do servidor](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, verificação de origem e tokens.",
          "[Site do apfel](https://apfel.franzai.com) — criador e declarações de privacidade.",
          "[Aviso legal da empresa do criador](https://www.fullstackoptimization.com/l/imprint) — nome e endereço da empresa.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLMs locais para executar e servir, comparados](/pt/power-local-llm/local-llm-run-serve-compared) — ambientes de execução e servidores lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-ar.webp",
    "title": "مراجعة apfel: نموذج الذكاء الاصطناعي من Apple على الجهاز كأداة سطر أوامر وخادم API محلي لنظام Mac",
    "seoTitle": "مراجعة apfel: ذكاء Mac على الجهاز في الطرفية",
    "intro": "apfel أداة سطر أوامر مجانية ومفتوحة المصدر لأجهزة Mac بمعالجات Apple silicon. تتيح نموذج الذكاء الاصطناعي المضمّن مع macOS كأمر UNIX وكمحث دردشة وكخادم محلي متوافق مع OpenAI. تغطي هذه المراجعة المتطلبات والحدود والخصوصية والترخيص.",
    "metaDescription": "يشغّل apfel نموذج الذكاء الاصطناعي المضمّن في macOS من الطرفية وكخادم محلي متوافق مع OpenAI. مجاني بترخيص MIT ويعمل على Apple silicon فقط.",
    "twitterDescription": "مراجعة apfel: نموذج الذكاء الاصطناعي في macOS كأداة سطر أوامر وخادم محلي متوافق مع OpenAI. مجاني بترخيص MIT.",
    "audience": "مستخدمو Mac والمطورون الذين يريدون برمجة نموذج الذكاء الاصطناعي المرافق لنظام macOS بالنصوص البرمجية، أو توجيه عملاء بأسلوب OpenAI إلى خادم محلي، ويريدون معرفة المتطلبات وحدود النموذج وادعاءات الخصوصية أولًا.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "مراجعة apfel",
      "apfel mac",
      "apfel ذكاء اصطناعي سطر أوامر",
      "apfel foundation models",
      "apfel خادم متوافق مع openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel أداة سطر أوامر مجانية بترخيص MIT تشغّل، بحسب المشروع، نموذج الذكاء الاصطناعي من Apple على الجهاز في الطرفية وكخادم محلي متوافق مع OpenAI.** تحتاج إلى Mac بمعالج Apple silicon وmacOS 26 أو أحدث مع تفعيل Apple Intelligence.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل apfel نموذج ذكاء اصطناعي على جهاز Mac دون سحابة؟",
        "answer": "بحسب المشروع، نعم: يستخدم النموذج الذي يوفره macOS عبر إطار FoundationModels من Apple، دون مفتاح API ودون سحابة ودون تنزيل نموذج. يحتاج إلى macOS 26 أو أحدث وApple silicon وتفعيل Apple Intelligence.",
        "bullets": [
          "مجاني ومفتوح المصدر بترخيص MIT؛ يُثبَّت عبر Homebrew.",
          "نموذج مضمّن واحد بنحو 3 مليارات معامل ونافذة سياق من 4096 رمزًا على macOS 26.",
          "آخر إصدار قُرئ: 1.20.0 بتاريخ 24 نوفمبر 2026؛ وآخر تحديث للمستودع في 28 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على apfel",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-apfel"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
      },
      {
        "label": "خطوات إعداد apfel",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
        "label": "الخصوصية والحدود",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "apfel أداة سطر أوامر مجانية وخادم محلي متوافق مع OpenAI لنموذج الذكاء الاصطناعي على الجهاز المضمّن مع macOS على أجهزة Mac بمعالج Apple silicon."
          },
          {
            "type": "plain-terms",
            "text": "تكتب موجّهًا في الطرفية، أو توجّه تطبيقًا بأسلوب OpenAI إلى عنوان محلي، فتأتي الإجابة من النموذج الموجود داخل macOS. وبحسب المشروع لا حاجة إلى تنزيل أي شيء آخر."
          }
        ],
        "items": [
          "التكلفة: مجاني؛ ترخيص MIT؛ بلا مفتاح API وبلا تنزيل نموذج بحسب المشروع.",
          "المتطلبات: Mac بمعالج Apple silicon وmacOS 26 (Tahoe) أو أحدث مع تفعيل Apple Intelligence.",
          "النموذج: نموذج مضمّن واحد بنحو 3 مليارات معامل؛ نافذة سياق من 4096 رمزًا على macOS 26 (للإدخال والإخراج معًا).",
          "الأوضاع: أداة سطر أوامر ودردشة تفاعلية وخادم متوافق مع OpenAI على localhost؛ وأدوات MCP مدعومة.",
          "آخر إصدار قُرئ: 1.20.0 بتاريخ 24 نوفمبر 2026؛ وآخر تحديث للمستودع في 28 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏apfel اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على apfel",
        "content": [
          "**ثبّت apfel عبر Homebrew، أو ابنِه من الشيفرة المصدرية باستخدام Swift 6.3 وحزمة تطوير macOS 27.** موقع المشروع ومستودع GitHub وصيغة Homebrew هي المصادر الأولية لهذه المراجعة."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[apfel على GitHub](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات apfel](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "البند": "Homebrew",
            "الرابط": "[صيغة apfel](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "يعمل apfel على أجهزة Mac فقط. لا توجد نسخة لأنظمة Windows أو Linux أو iPhone أو Android."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "apfel"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "apfel": "1.20.0"
          },
          {
            "البند": "تاريخ الإصدار",
            "apfel": "24 نوفمبر 2026"
          },
          {
            "البند": "الرخصة",
            "apfel": "MIT، مفتوح المصدر"
          },
          {
            "البند": "المنصة",
            "apfel": "macOS 26 أو أحدث، Apple silicon"
          },
          {
            "البند": "السعر",
            "apfel": "مجاني"
          },
          {
            "البند": "النموذج المحلي",
            "apfel": "نموذج Apple المضمّن، نحو 3 مليارات معامل"
          },
          {
            "البند": "الجهة المطوّرة",
            "apfel": "Franz Enzenhofer (بحسب موقع المشروع)، النمسا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "ما الذي يفعله apfel",
        "content": [
          "**يحوّل apfel نموذج الذكاء الاصطناعي في macOS إلى أداة سطر أوامر.** يمكنك تمرير موجّه، أو تمرير نص عبر الأنبوب، أو إرفاق ملفات نصية وPDF وصور، أو طلب مخرجات JSON أو مخرجات تتبع مخططًا، أو معالجة دفعات من الموجّهات من ملف.",
          "**يُقدَّم النموذج نفسه أيضًا كواجهة API متوافقة مع OpenAI على localhost.** بحسب ملف README، يدعم الخادم إكمالات الدردشة وواجهة Responses والبث واستدعاء الأدوات ومخرجات مخطط JSON، لذا تستطيع حزم OpenAI SDK استخدامه بعنوان أساسي محلي.",
          "تتوفر دردشة تفاعلية لتجربة الموجّهات، ويمكن ربط خوادم MCP، محلية أو بعيدة، ليستدعي النموذج الأدوات. ويسرد المشروع تطبيقات مرافقة مبنية على apfel، مثل عميل دردشة وأداة في شريط القوائم."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**لا ينزّل apfel نماذج خاصة به ولا يحمّلها، بل يستخدم النموذج الوحيد الذي يوفره macOS.** ومن ذلك تنشأ الحدود التالية، وقد وثّقها المشروع في ملف README."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النموذج",
            "ما يذكره المشروع": "نموذج مضمّن واحد بنحو 3 مليارات معامل",
            "الحد": "يحدده macOS ولا يمكن اختياره"
          },
          {
            "البند": "نافذة السياق",
            "ما يذكره المشروع": "4096 رمزًا؛ و8192 على macOS 27 مع M3+ و12 جيجابايت+",
            "الحد": "يتشاركها الإدخال والإخراج"
          },
          {
            "البند": "ضوابط الأمان",
            "ما يذكره المشروع": "قد يحجب نظام الأمان من Apple موجّهات غير ضارة",
            "الحد": "خيار متساهل يقلل الحجب الخاطئ"
          },
          {
            "البند": "غير مدعوم",
            "ما يذكره المشروع": "التضمينات والإكمالات القديمة تُرجع خطأً",
            "الحد": "استخدم أداة أخرى للتضمينات"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد apfel",
        "numberedItems": [
          "تأكد أن لديك Mac بمعالج Apple silicon ونظام macOS 26 أو أحدث، ثم فعّل Apple Intelligence من إعدادات النظام.",
          "ثبّت بالأمر `brew install apfel`.",
          "يبيّن `apfel --model-info` هل النموذج متاح وما حجم نافذة السياق.",
          "أرسل أول موجّه: `apfel \"What is the capital of Austria?\"`.",
          "للتطبيقات الأخرى شغّل `apfel --serve` واستخدم `http://localhost:11434/v1` عنوانًا أساسيًا مع اسم النموذج `apple-foundationmodel`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "بحسب README: معالج Apple silicon (M1 أو أحدث) وmacOS 26 أو أحدث مع تفعيل Apple Intelligence. ويذكر دليل Homebrew إصدار macOS 26.4 أو أحدث.",
          "تتطلب نافذة 8192 رمزًا نظام macOS 27 وشريحة M3 أو أحدث و12 GB أو أكثر، وبقية الأجهزة 4096 رمزًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "تلخيص مستند: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "مراجعة تعديل: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "الحصول على الشيفرة فقط: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "«Model unavailable»: ‏Apple Intelligence غير مفعّلة، أو لغة الجهاز ولغة Siri غير متطابقتين (دليل التثبيت).",
          "بعد التفعيل الأول قد يكون النموذج ما زال يُنزَّل؛ ويذكر الدليل نحو 3 إلى 4 GB.",
          "بحسب الدليل لا تعمل Apple Intelligence على الأجهزة المشتراة من البر الرئيسي للصين.",
          "السؤال عن تاريخ اليوم: النموذج لا يعرفه، فمرّره في موجّه النظام."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع، يعمل الاستدلال بالكامل على جهاز Mac، ويقول موقع المشروع إن apfel لا يرسل قياسات عن بُعد ولا يضيف تتبعًا.**"
        ],
        "items": [
          "يصف ملف README الاستدلال بأنه على الجهاز دون استخدام الشبكة. والاستثناء هو خوادم MCP البعيدة: إذا ربطت واحدًا، تنتقل استدعاءات الأدوات عبر الشبكة إلى ذلك الخادم.",
          "بحسب دليل أمان الخادم، يستمع الخادم افتراضيًا على localhost ويتحقق من أصل المتصفح، والوصول عبر الأصول المختلفة معطّل، ولا يستخدم رمزًا ما لم تضبطه.",
          "النموذج من Apple، ويجب تفعيل Apple Intelligence في إعدادات النظام، لذا تنطبق إعدادات Apple وشروطها على هذا الجزء.",
          "لم تجد PromptQuorum صفحة سياسة خصوصية على موقع المشروع. توجد بيانات الخصوصية في ملف README وفي الموقع نفسه.",
          "يذكر بيان الجهة القانونية (imprint) لشركة المطوّر، المرتبط من موقعه، عنوانًا في فيينا بالنمسا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel مقابل البدائل",
        "content": [
          "هذه الأدوات مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "apfel",
            "اختَرها عندما": "تريد برمجة النموذج المرافق لنظام macOS بالنصوص البرمجية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "اختَرها عندما": "تريد اختيار نماذجك المفتوحة على Mac أو Windows أو Linux",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Shimmy](/ar/power-local-llm/shimmy-review)",
            "اختَرها عندما": "تريد خادمًا صغيرًا متوافقًا مع OpenAI لنماذج GGUF",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[aichat](/ar/power-local-llm/aichat-review)",
            "اختَرها عندما": "تريد عميل دردشة في الطرفية لعدة واجهات خلفية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل apfel مجاني؟",
            "a": "نعم. يُنشر المشروع بترخيص MIT ولا سعر للأداة نفسها. وهو يستخدم النموذج المرافق لنظام macOS، لذا لا يوجد، بحسب المشروع، تنزيل نموذج ولا مفتاح API."
          },
          {
            "q": "أي أجهزة Mac يدعمها apfel؟",
            "a": "أجهزة Mac بمعالج Apple silicon (M1 أو أحدث) مع macOS 26 (Tahoe) أو أحدث وتفعيل Apple Intelligence، بحسب دليل التثبيت. أجهزة Mac بمعالجات Intel غير مدعومة. أما النموذج الأكبر على الجهاز فيحتاج إلى macOS 27 ومعالج M3 أو أحدث مع 12 جيجابايت أو أكثر."
          },
          {
            "q": "هل يعمل apfel دون اتصال؟",
            "a": "يقول ملف README إن الاستدلال يتم 100% على الجهاز دون استخدام الشبكة. أما خوادم MCP البعيدة وأي شيء آخر تربطه فيحتاج إلى الإنترنت."
          },
          {
            "q": "كيف أثبّت apfel؟",
            "a": "عبر Homebrew، حيث يتوفر في مجموعة الصيغ الرئيسية، أو ببنائه من الشيفرة المصدرية. يحتاج البناء إلى Swift 6.3 وحزمة تطوير macOS 27، لكن البرنامج الناتج يعمل أيضًا على macOS 26 بحسب دليل التثبيت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب apfel مستخدمي Mac والمطورين الذين يريدون برمجة نموذج الذكاء الاصطناعي المرافق أصلًا لنظام macOS، أو منح أدوات بأسلوب OpenAI خادمًا محليًا دون تنزيل نموذج، ويقبلون نموذجًا صغيرًا بنافذة سياق قصيرة.",
          "التحفظات: يعمل فقط على أجهزة Mac بمعالج Apple silicon وmacOS 26 أو أحدث مع Apple Intelligence، ولا يمكن اختيار نموذج آخر، ونافذة السياق قصيرة، وقد تحجب ضوابط الأمان من Apple موجّهات غير ضارة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[apfel على GitHub](https://github.com/Arthur-Ficial/apfel) — README والترخيص والقيود.",
          "[الإصدار 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — تاريخ الإصدار والتغييرات.",
          "[دليل التثبيت](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — المتطلبات والتثبيت.",
          "[دليل أمان الخادم](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost والتحقق من الأصل والرموز.",
          "[موقع apfel](https://apfel.franzai.com) — المطوّر وبيانات الخصوصية.",
          "[بيان الجهة القانونية لشركة المطوّر](https://www.fullstackoptimization.com/l/imprint) — اسم الشركة وعنوانها.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة نماذج LLM المحلية للتشغيل والخدمة](/ar/power-local-llm/local-llm-run-serve-compared) — بيئات التشغيل والخوادم جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/apfel-review-hero-ko.webp",
    "title": "apfel 리뷰: Apple의 온디바이스 AI 모델을 Mac 명령줄 도구와 로컬 API 서버로 쓰기",
    "seoTitle": "apfel 리뷰: Mac 온디바이스 AI를 터미널에서",
    "intro": "apfel은 Apple silicon Mac용 무료 오픈소스 명령줄 도구입니다. macOS에 내장된 온디바이스 AI 모델을 UNIX 명령, 채팅 프롬프트, OpenAI 호환 로컬 서버로 제공합니다. 이 리뷰는 요구 사항, 한계, 개인정보, 라이선스를 다룹니다.",
    "metaDescription": "apfel은 macOS에 내장된 온디바이스 AI 모델을 터미널과 OpenAI 호환 로컬 서버로 실행합니다. 무료, MIT 라이선스, Apple silicon 전용. 요구 사항과 한계를 확인했습니다.",
    "twitterDescription": "apfel 리뷰: macOS의 온디바이스 AI 모델을 명령줄 도구와 OpenAI 호환 로컬 서버로. 무료, MIT 라이선스.",
    "audience": "macOS에 포함된 온디바이스 AI 모델을 스크립트로 쓰거나 OpenAI 방식 클라이언트를 로컬 서버로 연결하려는 Mac 사용자와 개발자로, 요구 사항, 모델의 한계, 개인정보 관련 설명을 먼저 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "apfel review",
    "targetKeywords": [
      "apfel 리뷰",
      "apfel mac",
      "apfel ai 명령줄",
      "apfel foundation models",
      "apfel openai 호환 서버"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**apfel은 MIT 라이선스의 무료 명령줄 도구로, 프로젝트에 따르면 Apple의 온디바이스 AI 모델을 터미널과 OpenAI 호환 로컬 서버로 실행합니다.** Apple silicon Mac, macOS 26 이상, 켜 둔 Apple Intelligence가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "apfel은 클라우드 없이 내 Mac에서 AI 모델을 실행합니까?",
        "answer": "프로젝트에 따르면 그렇습니다. macOS가 Apple의 FoundationModels 프레임워크로 제공하는 모델을 사용하며 API 키, 클라우드, 모델 다운로드가 필요 없습니다. macOS 26 이상, Apple silicon, 켜 둔 Apple Intelligence가 필요합니다.",
        "bullets": [
          "MIT 라이선스의 무료 오픈소스이며 Homebrew로 설치합니다.",
          "약 30억 매개변수의 내장 모델 하나가 있고, macOS 26에서 컨텍스트 윈도우는 4096토큰입니다.",
          "확인한 최신 릴리스: 1.20.0(2026년 11월 24일), 저장소 마지막 업데이트는 2026년 12월 28일입니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "apfel 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-apfel"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
      },
      {
        "label": "apfel 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
            "text": "apfel은 Apple silicon Mac에서 macOS에 내장된 온디바이스 AI 모델을 쓰는 무료 명령줄 도구이자 OpenAI 호환 로컬 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "터미널에 프롬프트를 입력하거나 OpenAI 방식 앱을 로컬 주소로 연결하면 macOS 안의 모델이 답합니다. 프로젝트에 따르면 따로 내려받을 것이 없습니다."
          }
        ],
        "items": [
          "비용: 무료, MIT 라이선스. 프로젝트에 따르면 API 키도 모델 다운로드도 필요 없습니다.",
          "필요한 것: Apple silicon Mac, macOS 26(Tahoe) 이상, 켜 둔 Apple Intelligence.",
          "모델: 약 30억 매개변수의 내장 모델 하나. macOS 26에서 컨텍스트 윈도우는 4096토큰(입력과 출력 합계)입니다.",
          "모드: 명령줄 도구, 대화형 채팅, localhost의 OpenAI 호환 서버. MCP 도구도 지원합니다.",
          "확인한 최신 릴리스: 1.20.0(2026년 11월 24일), 저장소 마지막 업데이트는 2026년 12월 28일입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 apfel를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "apfel 받기",
        "content": [
          "**apfel은 Homebrew로 설치하거나 Swift 6.3과 macOS 27 SDK로 소스에서 빌드합니다.** 프로젝트 사이트, GitHub 저장소, Homebrew 정의가 이 리뷰의 1차 출처입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[apfel.franzai.com](https://apfel.franzai.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 apfel](https://github.com/Arthur-Ficial/apfel)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치 가이드](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[apfel 릴리스](https://github.com/Arthur-Ficial/apfel/releases)"
          },
          {
            "항목": "Homebrew",
            "링크": "[apfel formula](https://formulae.brew.sh/formula/apfel)"
          }
        ],
        "note": "apfel은 Mac 전용입니다. Windows, Linux, iPhone, Android용 버전은 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "apfel"
        ],
        "rows": [
          {
            "항목": "버전",
            "apfel": "1.20.0"
          },
          {
            "항목": "출시일",
            "apfel": "2026년 11월 24일"
          },
          {
            "항목": "라이선스",
            "apfel": "MIT, 오픈소스"
          },
          {
            "항목": "플랫폼",
            "apfel": "macOS 26 이상, Apple silicon"
          },
          {
            "항목": "가격",
            "apfel": "무료"
          },
          {
            "항목": "로컬 모델",
            "apfel": "Apple 내장 모델, 약 30억 매개변수"
          },
          {
            "항목": "제작사",
            "apfel": "Franz Enzenhofer(사이트 기준), 오스트리아"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-apfel",
        "title": "apfel가 하는 일",
        "content": [
          "**apfel은 macOS 안의 AI 모델을 명령줄 도구로 만듭니다.** 프롬프트를 넘기고, 텍스트를 파이프로 전달하고, 텍스트 파일·PDF·이미지를 첨부하고, JSON 또는 스키마를 따르는 출력을 요청하고, 파일의 프롬프트를 일괄 처리할 수 있습니다.",
          "**같은 모델은 localhost의 OpenAI 호환 API로도 제공됩니다.** README에 따르면 서버는 채팅 완성과 Responses API, 스트리밍, 도구 호출, JSON 스키마 출력을 지원하므로 OpenAI SDK가 로컬 기본 URL로 사용할 수 있습니다.",
          "프롬프트를 시험하는 대화형 채팅이 포함되어 있고, 로컬 또는 원격 MCP 서버를 연결해 모델이 도구를 호출하게 할 수 있습니다. 프로젝트는 apfel 위에 만든 채팅 클라이언트와 메뉴 막대 도구 같은 관련 앱도 소개합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**apfel은 자체 모델을 내려받거나 불러오지 않고 macOS가 제공하는 단일 모델을 씁니다.** 이 때문에 아래 한계가 생기며, 프로젝트는 README에 이를 밝히고 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "모델",
            "프로젝트 설명": "약 30억 매개변수의 내장 모델 하나",
            "한계": "macOS가 정하며 선택 불가"
          },
          {
            "항목": "컨텍스트 윈도우",
            "프로젝트 설명": "4096토큰, macOS 27의 M3 이상·12GB 이상은 8192",
            "한계": "입력과 출력이 함께 사용"
          },
          {
            "항목": "안전장치",
            "프로젝트 설명": "Apple 안전 시스템이 무해한 프롬프트를 막을 수 있음",
            "한계": "허용 플래그로 오차단 감소"
          },
          {
            "항목": "미지원",
            "프로젝트 설명": "임베딩과 구형 완성은 오류를 반환",
            "한계": "임베딩은 다른 도구 사용"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "apfel 설정 방법",
        "numberedItems": [
          "Apple silicon을 탑재하고 macOS 26 이상인 Mac인지 확인한 뒤 시스템 설정에서 Apple Intelligence를 켭니다.",
          "`brew install apfel`로 설치합니다.",
          "`apfel --model-info`로 모델 사용 가능 여부와 컨텍스트 윈도우 크기를 확인합니다.",
          "첫 프롬프트를 보냅니다: `apfel \"What is the capital of Austria?\"`.",
          "다른 앱에서 쓰려면 `apfel --serve`를 실행하고 기본 URL을 `http://localhost:11434/v1`, 모델 이름을 `apple-foundationmodel`로 설정합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "README 기준으로 Apple silicon(M1 이상), macOS 26 이상, Apple Intelligence 활성화가 필요합니다. Homebrew 설치 문서에는 macOS 26.4 이상으로 적혀 있습니다.",
          "8192 토큰 윈도우는 macOS 27, M3 이상 칩, 12GB 이상이 필요하고 그 밖의 Mac은 4096 토큰입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "문서 요약: `apfel -f report.pdf \"Summarize the key findings\"`.",
          "변경 사항 검토: `git diff HEAD~1 | apfel \"Review this diff\"`.",
          "코드만 받기: `apfel --code \"a python function that deduplicates a list\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "“Model unavailable”: Apple Intelligence가 꺼져 있거나 기기 언어와 Siri 언어가 다릅니다(설치 가이드).",
          "처음 켠 직후에는 모델이 아직 내려받는 중일 수 있으며 가이드상 약 3~4GB입니다.",
          "설치 가이드에 따르면 중국 본토에서 구입한 기기에서는 Apple Intelligence가 동작하지 않습니다.",
          "오늘 날짜 묻기: 모델은 날짜를 모르므로 시스템 프롬프트로 전달하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 추론은 전적으로 Mac에서 실행되며, 프로젝트 사이트는 apfel이 텔레메트리를 보내지 않고 추적도 추가하지 않는다고 밝힙니다.**"
        ],
        "items": [
          "README는 추론을 네트워크 사용 없는 온디바이스 처리로 설명합니다. 예외는 원격 MCP 서버로, 연결하면 도구 호출이 네트워크를 통해 해당 서버로 전송됩니다.",
          "서버 보안 가이드에 따르면 서버는 기본적으로 localhost에서 대기하고, 브라우저 출처를 확인하며, 교차 출처 접근이 꺼져 있고, 설정하지 않으면 토큰을 사용하지 않습니다.",
          "모델은 Apple의 것이며 시스템 설정에서 Apple Intelligence를 켜야 하므로, 이 부분에는 Apple의 설정과 약관이 적용됩니다.",
          "PromptQuorum은 프로젝트 사이트에서 별도의 개인정보 처리방침 페이지를 찾지 못했습니다. 개인정보 관련 설명은 README와 사이트 자체에 있습니다.",
          "제작자 사이트에서 링크된 제작자 회사의 임프린트에는 오스트리아 빈의 주소가 나와 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "apfel와 대안 비교",
        "content": [
          "다음 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "apfel",
            "이럴 때 선택": "macOS에 포함된 모델을 스크립트로 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "이럴 때 선택": "Mac, Windows, Linux에서 원하는 오픈 모델을 고르고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Shimmy](/ko/power-local-llm/shimmy-review)",
            "이럴 때 선택": "GGUF 모델용 작은 OpenAI 호환 서버를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[aichat](/ko/power-local-llm/aichat-review)",
            "이럴 때 선택": "여러 백엔드를 쓰는 터미널 채팅 클라이언트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "apfel은 무료입니까?",
            "a": "예. 프로젝트는 MIT 라이선스로 공개되어 있고 도구 자체에는 가격이 없습니다. macOS에 포함된 모델을 쓰므로 프로젝트에 따르면 모델 다운로드도 API 키도 필요 없습니다."
          },
          {
            "q": "apfel은 어떤 Mac을 지원합니까?",
            "a": "설치 가이드에 따르면 macOS 26(Tahoe) 이상에서 Apple Intelligence를 켠 Apple silicon(M1 이상) Mac입니다. Intel Mac은 지원하지 않습니다. 더 큰 온디바이스 모델에는 macOS 27과 M3 이상 칩, 12GB 이상이 필요합니다."
          },
          {
            "q": "apfel은 오프라인에서 작동합니까?",
            "a": "README는 추론이 100% 온디바이스이며 네트워크를 사용하지 않는다고 밝힙니다. 원격 MCP 서버와 그 밖에 연결하는 것에는 인터넷이 필요합니다."
          },
          {
            "q": "apfel은 어떻게 설치합니까?",
            "a": "Homebrew의 기본 formula 모음에서 설치하거나 소스에서 빌드합니다. 빌드에는 Swift 6.3과 macOS 27 SDK가 필요하지만, 설치 가이드에 따르면 만들어진 프로그램은 macOS 26에서도 실행됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "apfel은 macOS에 이미 포함된 AI 모델을 스크립트로 쓰거나, 모델을 내려받지 않고 OpenAI 방식 도구에 로컬 서버를 제공하려는 Mac 사용자와 개발자 중 작은 모델과 짧은 컨텍스트 윈도우를 받아들일 수 있는 분께 맞습니다.",
          "유의할 점은 Apple silicon, macOS 26 이상, Apple Intelligence가 있는 Mac에서만 작동한다는 것, 다른 모델을 고를 수 없다는 것, 컨텍스트 윈도우가 짧다는 것, Apple의 안전장치가 무해한 프롬프트를 막을 수 있다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub의 apfel](https://github.com/Arthur-Ficial/apfel) — README, 라이선스, 한계.",
          "[릴리스 1.20.0](https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0) — 출시일과 변경 사항.",
          "[설치 가이드](https://github.com/Arthur-Ficial/apfel/blob/main/docs/install.md) — 요구 사항과 설치.",
          "[서버 보안 가이드](https://github.com/Arthur-Ficial/apfel/blob/main/docs/server-security.md) — localhost, 출처 확인, 토큰.",
          "[apfel 웹사이트](https://apfel.franzai.com) — 제작자와 개인정보 관련 설명.",
          "[제작자 회사의 임프린트](https://www.fullstackoptimization.com/l/imprint) — 회사 이름과 주소.",
          "[Homebrew install notes](https://github.com/Arthur-Ficial/apfel/blob/main/docs/brew-install.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 실행·서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
