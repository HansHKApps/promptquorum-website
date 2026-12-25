// lilbee Review (slug: lilbee-review). Facts read 2026-12-25: lilbee.sh (home; robots.txt allows all), github.com/tobocop2/lilbee (README, releases, commits). Not hands-on tested. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://lilbee.sh/",
    "nugget": {
      "angle": "every release is a pre-release and the project says it is in active beta",
      "fact": "The README says every PyPI release is a pre-release, so pip needs --pre and uv needs --prerelease=allow, and that commands and on-disk formats can change between betas.",
      "sourceUrl": "https://github.com/tobocop2/lilbee",
      "readDate": "2026-12-25"
    },
    "title": "lilbee Review: Every Release Is a Beta and Formats May Change",
    "seoTitle": "lilbee: Every Release Is a Beta, Formats May Change",
    "intro": "[lilbee](https://lilbee.sh) is a free, MIT-licensed local knowledge base that indexes your files, code and websites and answers questions with citations, using models that run on your own machine through llama.cpp. The README says it is in active beta: every release is a pre-release and commands and on-disk formats can change. This review rests on the website, the README and the GitHub releases, read on 25 December 2026; PromptQuorum has not installed or tested lilbee.",
    "metaDescription": "lilbee is a free MIT local knowledge base with cited answers from llama.cpp models. Every release is a beta and formats may change. Privacy checked.",
    "twitterDescription": "lilbee review: a free local knowledge base with cited answers. Every release is a beta and formats may change. Sources read, not tested.",
    "audience": "People who want to ask questions of their own files with local models and need to know the install options, the beta status, the download sizes and what leaves the machine.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee is a free, MIT-licensed local knowledge base that answers questions about your files with citations, using models run through llama.cpp on your machine.** **The README says it is in active beta, with every release a pre-release and formats that can change.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does lilbee run fully on my machine?",
        "answer": "According to the README, yes: models run through llama.cpp, which lilbee bundles, and your files, the index and your questions stay on your machine. A cloud provider is contacted only if you set its API key; then your question and the answering snippets go to that model.",
        "bullets": [
          "MIT licence; the site lists no price and says no telemetry and no account.",
          "Latest regular release read: v0.6.90b694 of 10 December 2026; a v0.6.900rc1 pre-release followed on 25 December 2026.",
          "macOS on Apple Silicon, Linux on x86_64 and Windows on x86_64."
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
        "label": "Before You Install lilbee",
        "anchor": "before-you-install"
      },
      {
        "label": "Get lilbee",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What lilbee Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "lilbee is a local knowledge base that indexes your files and websites and answers questions about them with cited sources."
          },
          {
            "type": "plain-terms",
            "text": "You install one executable, pick a model from its catalog, point it at your files and ask questions in a terminal app, a command line, an MCP server, a REST API or a Python library."
          }
        ],
        "items": [
          "Beta: every release is a pre-release and the README says on-disk formats can change between betas.",
          "Models: no default model; the first run opens a catalog, and Ollama or LM Studio can be connected instead.",
          "Download: the README lists 290 MB for macOS, 304 MB for Windows and 420 MB for Linux, models not included.",
          "Telemetry: the site says none and no account; the README adds a daily GitHub check for a newer release that can be switched off."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install lilbee",
        "content": "**Expect beta software: check the version, the model download and the OCR needs before you index important files.**",
        "items": [
          "Beta status: the [README](https://github.com/tobocop2/lilbee) says lilbee is in active beta, that commands and on-disk formats can change between betas, and that every PyPI release is a pre-release, so pip needs --pre and uv needs --prerelease=allow.",
          "Models: the README names no default model; the first run opens a catalog, and the self-check downloads about 720 MB of test models if none is installed.",
          "Download sizes: macOS 290 MB, Windows 304 MB and Linux 420 MB for the Metal or Vulkan builds; CUDA builds are 635 MB on Windows and 1.22 GB on Linux, and ROCm is 817 MB on Linux, according to the README. Models are extra.",
          "Scanned files: scanned PDFs and images need Tesseract or a vision model for OCR, per the README.",
          "Maintenance: the README says the project is built and maintained by one person and lists open issues, so plan for a small team behind a fast-moving project."
        ],
        "note": "Read on 25 December 2026. Hardware needs depend on the model you run; the README points to a hardware section in its install guide."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get lilbee",
        "content": [
          "**Install lilbee with the one-line script from the website, or with Homebrew, Scoop, Nix, Docker, npm, pip or uv.** The README gives the script for macOS and Linux and a PowerShell version for Windows, then says to run the self-check and start the app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://lilbee.sh)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/tobocop2/lilbee)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "The script is fetched and run in one step; read it before running it. No separate privacy policy page was found on the site."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "lilbee"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "lilbee": "v0.6.90b694"
          },
          {
            "Attribute": "Last updated",
            "lilbee": "10 December 2026 (release v0.6.90b694)"
          },
          {
            "Attribute": "Licence",
            "lilbee": "MIT"
          },
          {
            "Attribute": "Platforms",
            "lilbee": "macOS (Apple Silicon), Linux (x86_64), Windows (x86_64)"
          },
          {
            "Attribute": "Price",
            "lilbee": "Free; no price listed"
          },
          {
            "Attribute": "Maker",
            "lilbee": "Not named (GitHub: tobocop2; one maintainer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What lilbee Does",
        "content": [
          "**lilbee runs models locally, indexes your files, code and crawled websites, and answers questions with citations that name the file and line.** The website calls it \"the whole local AI stack in one executable\" and says it uses llama.cpp for models and LanceDB for the vector index.",
          "You can use it from a terminal app, the command line, an MCP server, a REST API or a Python library, and the site mentions an Obsidian plugin. The README says `lilbee launch` starts opencode, hermes, pi or claude on local models."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**lilbee is local first: models run on your machine, and cloud models are an opt-in.**"
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Runtime",
            "What the project says": "llama.cpp, bundled; vector index in LanceDB"
          },
          {
            "Item": "GPU backends",
            "What the project says": "Metal, Vulkan, CUDA, ROCm, plus a CPU build for older processors"
          },
          {
            "Item": "Other model sources",
            "What the project says": "Hugging Face Hub catalog, existing Ollama or LM Studio, cloud providers with your own key"
          },
          {
            "Item": "Sources it reads",
            "What the project says": "Over 150 file types: code, PDFs, office documents, ebooks, scanned images (OCR) and crawled websites"
          },
          {
            "Item": "Interfaces",
            "What the project says": "Terminal app, CLI, MCP server, REST API, Python library"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The website says lilbee is private by default: your files, the index and your questions stay on your machine, with no telemetry and no account.** The README adds that it asks GitHub once a day whether a newer release exists and that you can turn this off by emptying `release_check_url`. We did not inspect network traffic."
        ],
        "items": [
          "Cloud use is opt-in: the README says lilbee contacts a cloud provider only when you set its API key, and then only your question and the answering snippets go to the model.",
          "Conversations are saved as plain files and memory is optional and off by default, according to the website.",
          "The MCP server gives any MCP-aware agent cited answers from your index, so check which agents you connect and what files they can ask about."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee vs. Alternatives",
        "content": [
          "These document chat and retrieval tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "lilbee",
            "Pick it when": "You want one executable with models, index, MCP server and terminal app",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop or Docker app with a built-in vector store and document chat",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[PrivateGPT](/power-local-llm/privategpt-review)",
            "Pick it when": "You want a private RAG API on top of local model servers",
            "Price": "Free; Apache 2.0"
          },
          {
            "Tool": "[Kotaemon](/power-local-llm/kotaemon-review)",
            "Pick it when": "You want a web interface for cited answers about your documents",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is lilbee free?",
            "a": "The software is open source under the MIT licence and the site lists no price. A cloud model you connect with your own API key would be billed by its provider."
          },
          {
            "q": "Which models does it use?",
            "a": "The README names no default; the first run opens a model catalog that can browse Hugging Face Hub, and you can connect an existing Ollama or LM Studio instead."
          },
          {
            "q": "Is it stable enough for important data?",
            "a": "The README calls it active beta, with commands and on-disk formats that can change, so keep your original files and expect to re-index after some updates; PromptQuorum did not test stability."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "lilbee suits people who are comfortable with a terminal and want local, cited answers over their own files, with an MCP server for coding agents.",
          "Treat it as beta: read the install script, back up your files, expect format changes between releases, and note that PromptQuorum did not test answer quality."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lilbee website](https://lilbee.sh) — features, platforms, privacy claims",
          "[GitHub repository](https://github.com/tobocop2/lilbee) — README: install, beta status, sizes, licence",
          "[GitHub releases](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 of 10 December 2026 and v0.6.900rc1 of 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM](/power-local-llm/anythingllm-review) — desktop and Docker document chat with a built-in vector store.",
          "[PrivateGPT](/power-local-llm/privategpt-review) — private RAG API on local model servers.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee Test: Jede Version ist eine Beta, Formate können sich ändern",
    "seoTitle": "lilbee: Jede Version ist Beta, Formate können sich ändern",
    "intro": "[lilbee](https://lilbee.sh) ist eine kostenlose Wissensdatenbank unter MIT-Lizenz, die Ihre Dateien, Ihren Code und Websites indexiert und Fragen mit Quellenangaben beantwortet, mit Modellen, die über llama.cpp auf Ihrem eigenen Rechner laufen. Laut README befindet sich das Projekt in einer aktiven Beta: Jede Version ist eine Vorabversion, und Befehle sowie Datenformate auf der Festplatte können sich ändern. Dieser Test stützt sich auf Website, README und GitHub-Releases (gelesen am 25. Dezember 2026); PromptQuorum hat lilbee weder installiert noch getestet.",
    "metaDescription": "lilbee ist eine kostenlose lokale Wissensdatenbank (MIT) mit Quellenangaben via llama.cpp. Jede Version ist Beta, Formate können sich ändern.",
    "twitterDescription": "lilbee: kostenlose lokale Wissensdatenbank mit Quellenangaben. Jede Version ist Beta, Formate können sich ändern. Quellen gelesen, nicht getestet.",
    "audience": "Menschen, die Fragen an ihre eigenen Dateien mit lokalen Modellen stellen wollen und die Installationsoptionen, den Beta-Status, die Downloadgrößen und den Datenabfluss kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee ist eine kostenlose lokale Wissensdatenbank unter MIT-Lizenz, die Fragen zu Ihren Dateien mit Quellenangaben beantwortet, mit Modellen, die über llama.cpp auf Ihrem Rechner laufen.** **Laut README ist es in einer aktiven Beta: Jede Version ist eine Vorabversion, und Formate können sich ändern.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft lilbee komplett auf meinem Rechner?",
        "answer": "Laut README ja: Die Modelle laufen über llama.cpp, das lilbee mitliefert, und Ihre Dateien, der Index und Ihre Fragen bleiben auf Ihrem Rechner. Ein Cloud-Anbieter wird nur kontaktiert, wenn Sie dessen API-Schlüssel setzen; dann gehen Ihre Frage und die Antwort-Ausschnitte an dieses Modell.",
        "bullets": [
          "MIT-Lizenz; die Website nennt keinen Preis und sagt, es gebe keine Telemetrie und kein Konto.",
          "Zuletzt gelesenes reguläres Release: v0.6.90b694 vom 10. Dezember 2026; am 25. Dezember 2026 folgte das Vorabrelease v0.6.900rc1.",
          "macOS auf Apple Silicon, Linux auf x86_64 und Windows auf x86_64."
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
        "label": "Bevor Sie lilbee installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "lilbee bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was lilbee macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "lilbee ist eine lokale Wissensdatenbank, die Ihre Dateien und Websites indexiert und Fragen dazu mit Quellenangaben beantwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine ausführbare Datei, wählen ein Modell aus dem Katalog, verweisen auf Ihre Dateien und stellen Fragen in einer Terminal-App, per Kommandozeile, MCP-Server, REST-API oder Python-Bibliothek."
          }
        ],
        "items": [
          "Beta: Jede Version ist eine Vorabversion, und laut README können sich Datenformate auf der Festplatte zwischen Betas ändern.",
          "Modelle: kein Standardmodell; beim ersten Start öffnet sich ein Katalog, alternativ lassen sich Ollama oder LM Studio anbinden.",
          "Download: Das README nennt 290 MB für macOS, 304 MB für Windows und 420 MB für Linux, Modelle nicht eingerechnet.",
          "Telemetrie: Laut Website keine und kein Konto; das README erwähnt zusätzlich eine tägliche GitHub-Abfrage nach neuen Releases, die sich abschalten lässt."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie lilbee installieren",
        "content": "**Rechnen Sie mit Beta-Software: Prüfen Sie Version, Modell-Download und OCR-Anforderungen, bevor Sie wichtige Dateien indexieren.**",
        "items": [
          "Beta-Status: Laut [README](https://github.com/tobocop2/lilbee) ist lilbee in einer aktiven Beta, Befehle und Datenformate auf der Festplatte können sich zwischen Betas ändern, und jede PyPI-Version ist eine Vorabversion; pip braucht daher --pre und uv --prerelease=allow.",
          "Modelle: Das README nennt kein Standardmodell; beim ersten Start öffnet sich ein Katalog, und die Selbstprüfung lädt etwa 720 MB Testmodelle herunter, falls keines installiert ist.",
          "Downloadgrößen: macOS 290 MB, Windows 304 MB und Linux 420 MB für die Metal- oder Vulkan-Builds; CUDA-Builds haben 635 MB unter Windows und 1,22 GB unter Linux, ROCm 817 MB unter Linux (laut README). Modelle kommen hinzu.",
          "Gescannte Dateien: Gescannte PDFs und Bilder benötigen laut README Tesseract oder ein Vision-Modell für OCR.",
          "Pflege: Laut README wird das Projekt von einer Person gebaut und gepflegt und listet offene Issues; planen Sie also mit einem kleinen Team hinter einem sich schnell bewegenden Projekt."
        ],
        "note": "Gelesen am 25. Dezember 2026. Die Hardware-Anforderungen hängen vom gewählten Modell ab; das README verweist auf einen Hardware-Abschnitt in der Installationsanleitung."
      },
      "getIt": {
        "id": "get-it",
        "title": "lilbee bekommen",
        "content": [
          "**Installieren Sie lilbee mit dem Einzeiler-Skript der Website oder mit Homebrew, Scoop, Nix, Docker, npm, pip oder uv.** Das README nennt das Skript für macOS und Linux sowie eine PowerShell-Variante für Windows und empfiehlt danach die Selbstprüfung und den Start der App."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://lilbee.sh)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/tobocop2/lilbee)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "Das Skript wird in einem Schritt geladen und ausgeführt; lesen Sie es vor dem Start. Auf der Website wurde keine eigene Datenschutzseite gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "lilbee"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "lilbee": "v0.6.90b694"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "lilbee": "10. Dezember 2026 (Release v0.6.90b694)"
          },
          {
            "Merkmal": "Lizenz",
            "lilbee": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "lilbee": "macOS (Apple Silicon), Linux (x86_64), Windows (x86_64)"
          },
          {
            "Merkmal": "Preis",
            "lilbee": "Kostenlos; kein Preis genannt"
          },
          {
            "Merkmal": "Entwickler",
            "lilbee": "Nicht genannt (GitHub: tobocop2; ein Maintainer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was lilbee macht",
        "content": [
          "**lilbee führt Modelle lokal aus, indexiert Ihre Dateien, Ihren Code und gecrawlte Websites und beantwortet Fragen mit Quellenangaben, die Datei und Zeile nennen.** Die Website nennt es „den gesamten lokalen KI-Stack in einer ausführbaren Datei“ und sagt, es nutze llama.cpp für Modelle und LanceDB für den Vektorindex.",
          "Sie können es über eine Terminal-App, die Kommandozeile, einen MCP-Server, eine REST-API oder eine Python-Bibliothek nutzen, und die Website erwähnt ein Obsidian-Plugin. Laut README startet `lilbee launch` opencode, hermes, pi oder claude mit lokalen Modellen."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**lilbee ist lokal zuerst: Modelle laufen auf Ihrem Rechner, Cloud-Modelle sind optional.**"
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Laufzeit",
            "Laut Projekt": "llama.cpp, mitgeliefert; Vektorindex in LanceDB"
          },
          {
            "Angebot": "GPU-Backends",
            "Laut Projekt": "Metal, Vulkan, CUDA, ROCm sowie ein CPU-Build für ältere Prozessoren"
          },
          {
            "Angebot": "Weitere Modellquellen",
            "Laut Projekt": "Hugging-Face-Hub-Katalog, vorhandenes Ollama oder LM Studio, Cloud-Anbieter mit eigenem Schlüssel"
          },
          {
            "Angebot": "Quellen, die es liest",
            "Laut Projekt": "Über 150 Dateitypen: Code, PDFs, Office-Dokumente, E-Books, gescannte Bilder (OCR) und gecrawlte Websites"
          },
          {
            "Angebot": "Schnittstellen",
            "Laut Projekt": "Terminal-App, CLI, MCP-Server, REST-API, Python-Bibliothek"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Website sagt, lilbee sei standardmäßig privat: Ihre Dateien, der Index und Ihre Fragen bleiben auf Ihrem Rechner, ohne Telemetrie und ohne Konto.** Das README ergänzt, dass es einmal täglich bei GitHub nach einem neueren Release fragt und sich dies durch Leeren von `release_check_url` abschalten lässt. Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Die Cloud-Nutzung ist optional: Laut README kontaktiert lilbee einen Cloud-Anbieter nur, wenn Sie dessen API-Schlüssel setzen, und dann gehen nur Ihre Frage und die Antwort-Ausschnitte an das Modell.",
          "Unterhaltungen werden laut Website als einfache Dateien gespeichert, und das Gedächtnis ist optional und standardmäßig aus.",
          "Der MCP-Server liefert jedem MCP-fähigen Agenten Antworten mit Quellen aus Ihrem Index; prüfen Sie daher, welche Agenten Sie anbinden und zu welchen Dateien diese fragen können."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge für Dokumenten-Chat und Retrieval stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "lilbee",
            "Wählen, wenn": "Sie eine ausführbare Datei mit Modellen, Index, MCP-Server und Terminal-App wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Wählen, wenn": "Sie eine Desktop- oder Docker-App mit eingebautem Vektorspeicher und Dokumenten-Chat wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[PrivateGPT](/de/power-local-llm/privategpt-review)",
            "Wählen, wenn": "Sie eine private RAG-API auf lokalen Modellservern wollen",
            "Preis": "Kostenlos; Apache 2.0"
          },
          {
            "Werkzeug": "[Kotaemon](/de/power-local-llm/kotaemon-review)",
            "Wählen, wenn": "Sie eine Weboberfläche für Antworten mit Quellen zu Ihren Dokumenten wollen",
            "Preis": "Kostenlos; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist lilbee kostenlos?",
            "a": "Die Software ist quelloffen unter MIT-Lizenz, und die Website nennt keinen Preis. Ein Cloud-Modell, das Sie mit Ihrem eigenen API-Schlüssel anbinden, würde der jeweilige Anbieter berechnen."
          },
          {
            "q": "Welche Modelle nutzt es?",
            "a": "Das README nennt kein Standardmodell; beim ersten Start öffnet sich ein Modellkatalog, der den Hugging Face Hub durchsuchen kann, und Sie können stattdessen ein vorhandenes Ollama oder LM Studio anbinden."
          },
          {
            "q": "Ist es stabil genug für wichtige Daten?",
            "a": "Das README nennt es eine aktive Beta mit Befehlen und Datenformaten, die sich ändern können; behalten Sie daher Ihre Originaldateien und rechnen Sie mit einer Neuindizierung nach manchen Updates. PromptQuorum hat die Stabilität nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "lilbee passt zu Menschen, die mit dem Terminal vertraut sind und lokale Antworten mit Quellen zu ihren eigenen Dateien wollen, samt MCP-Server für Coding-Agenten.",
          "Behandeln Sie es als Beta: Lesen Sie das Installationsskript, sichern Sie Ihre Dateien, rechnen Sie mit Formatänderungen zwischen Versionen, und beachten Sie, dass PromptQuorum die Antwortqualität nicht getestet hat."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[lilbee-Website](https://lilbee.sh) — Funktionen, Plattformen, Datenschutzaussagen",
          "[GitHub-Repository](https://github.com/tobocop2/lilbee) — README: Installation, Beta-Status, Größen, Lizenz",
          "[GitHub-Releases](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 vom 10. Dezember 2026 und v0.6.900rc1 vom 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM](/de/power-local-llm/anythingllm-review) — Desktop- und Docker-Dokumenten-Chat mit eingebautem Vektorspeicher.",
          "[PrivateGPT](/de/power-local-llm/privategpt-review) — private RAG-API auf lokalen Modellservern.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee: cada versión es una beta y los formatos pueden cambiar",
    "seoTitle": "lilbee: cada versión es beta y los formatos pueden cambiar",
    "intro": "[lilbee](https://lilbee.sh) es una base de conocimiento local gratuita con licencia MIT que indexa tus archivos, tu código y sitios web y responde preguntas con citas, usando modelos que se ejecutan en tu propio equipo mediante llama.cpp. Según el README, está en beta activa: cada versión es una preversión y los comandos y los formatos en disco pueden cambiar. Esta reseña se basa en el sitio web, el README y las versiones de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado lilbee.",
    "metaDescription": "lilbee es una base de conocimiento local gratuita (MIT) con citas mediante llama.cpp. Cada versión es beta y los formatos pueden cambiar. Datos revisados.",
    "twitterDescription": "lilbee: base de conocimiento local gratuita con citas. Cada versión es beta y los formatos pueden cambiar. Fuentes leídas, sin pruebas.",
    "audience": "Personas que quieren hacer preguntas a sus propios archivos con modelos locales y necesitan conocer las opciones de instalación, el estado beta, los tamaños de descarga y qué sale del equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee es una base de conocimiento local gratuita con licencia MIT que responde preguntas sobre tus archivos con citas, usando modelos ejecutados con llama.cpp en tu equipo.** **Según el README, está en beta activa: cada versión es una preversión y los formatos pueden cambiar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿lilbee se ejecuta por completo en mi equipo?",
        "answer": "Según el README, sí: los modelos se ejecutan con llama.cpp, que lilbee incluye, y tus archivos, el índice y tus preguntas se quedan en tu equipo. Solo se contacta a un proveedor en la nube si configuras su clave de API; entonces tu pregunta y los fragmentos de respuesta van a ese modelo.",
        "bullets": [
          "Licencia MIT; el sitio no indica precio y dice que no hay telemetría ni cuenta.",
          "Última versión regular leída: v0.6.90b694 del 10 de diciembre de 2026; el 25 de diciembre de 2026 siguió la preversión v0.6.900rc1.",
          "macOS en Apple Silicon, Linux en x86_64 y Windows en x86_64."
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
        "label": "Antes de instalar lilbee",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir lilbee",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace lilbee",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "lilbee es una base de conocimiento local que indexa tus archivos y sitios web y responde preguntas sobre ellos con fuentes citadas."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un ejecutable, eliges un modelo de su catálogo, lo apuntas a tus archivos y haces preguntas en una app de terminal, por línea de comandos, con un servidor MCP, una API REST o una biblioteca de Python."
          }
        ],
        "items": [
          "Beta: cada versión es una preversión y, según el README, los formatos en disco pueden cambiar entre betas.",
          "Modelos: sin modelo por defecto; la primera ejecución abre un catálogo y se pueden conectar Ollama o LM Studio en su lugar.",
          "Descarga: el README indica 290 MB para macOS, 304 MB para Windows y 420 MB para Linux, sin incluir los modelos.",
          "Telemetría: el sitio dice que no hay ninguna ni cuenta; el README añade una comprobación diaria en GitHub de una versión más reciente que se puede desactivar."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar lilbee",
        "content": "**Espera software en beta: revisa la versión, la descarga del modelo y las necesidades de OCR antes de indexar archivos importantes.**",
        "items": [
          "Estado beta: según el [README](https://github.com/tobocop2/lilbee), lilbee está en beta activa, los comandos y los formatos en disco pueden cambiar entre betas y cada versión de PyPI es una preversión, así que pip necesita --pre y uv --prerelease=allow.",
          "Modelos: el README no nombra ningún modelo por defecto; la primera ejecución abre un catálogo y la autocomprobación descarga unos 720 MB de modelos de prueba si no hay ninguno instalado.",
          "Tamaños de descarga: macOS 290 MB, Windows 304 MB y Linux 420 MB para las compilaciones Metal o Vulkan; las de CUDA ocupan 635 MB en Windows y 1.22 GB en Linux, y la de ROCm 817 MB en Linux, según el README. Los modelos van aparte.",
          "Archivos escaneados: según el README, los PDF e imágenes escaneados necesitan Tesseract o un modelo de visión para el OCR.",
          "Mantenimiento: el README dice que el proyecto lo construye y mantiene una sola persona y enumera incidencias abiertas; cuenta con un equipo pequeño detrás de un proyecto que se mueve rápido."
        ],
        "note": "Leído el 25 de diciembre de 2026. Los requisitos de hardware dependen del modelo que uses; el README remite a una sección de hardware en su guía de instalación."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir lilbee",
        "content": [
          "**Instala lilbee con el script de una línea del sitio web, o con Homebrew, Scoop, Nix, Docker, npm, pip o uv.** El README da el script para macOS y Linux y una versión de PowerShell para Windows, y luego indica ejecutar la autocomprobación y arrancar la app."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://lilbee.sh)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/tobocop2/lilbee)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "El script se descarga y ejecuta en un solo paso; léelo antes de ejecutarlo. No se encontró una página de privacidad aparte en el sitio."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "lilbee"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "lilbee": "v0.6.90b694"
          },
          {
            "Atributo": "Última actualización",
            "lilbee": "10 de diciembre de 2026 (versión v0.6.90b694)"
          },
          {
            "Atributo": "Licencia",
            "lilbee": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "lilbee": "macOS (Apple Silicon), Linux (x86_64), Windows (x86_64)"
          },
          {
            "Atributo": "Precio",
            "lilbee": "Gratis; sin precio indicado"
          },
          {
            "Atributo": "Desarrollador",
            "lilbee": "No se nombra (GitHub: tobocop2; un solo mantenedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace lilbee",
        "content": [
          "**lilbee ejecuta modelos en local, indexa tus archivos, tu código y sitios web rastreados, y responde preguntas con citas que nombran el archivo y la línea.** El sitio lo describe como «toda la pila de IA local en un ejecutable» y dice que usa llama.cpp para los modelos y LanceDB para el índice vectorial.",
          "Puedes usarlo desde una app de terminal, la línea de comandos, un servidor MCP, una API REST o una biblioteca de Python, y el sitio menciona un plugin de Obsidian. Según el README, `lilbee launch` inicia opencode, hermes, pi o claude con modelos locales."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**lilbee es local primero: los modelos se ejecutan en tu equipo y los modelos en la nube son opcionales.**"
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Entorno de ejecución",
            "Según el proyecto": "llama.cpp, incluido; índice vectorial en LanceDB"
          },
          {
            "Elemento": "Motores GPU",
            "Según el proyecto": "Metal, Vulkan, CUDA, ROCm y una compilación para CPU de procesadores antiguos"
          },
          {
            "Elemento": "Otras fuentes de modelos",
            "Según el proyecto": "Catálogo de Hugging Face Hub, Ollama o LM Studio existentes, proveedores en la nube con tu propia clave"
          },
          {
            "Elemento": "Fuentes que lee",
            "Según el proyecto": "Más de 150 tipos de archivo: código, PDF, documentos ofimáticos, libros electrónicos, imágenes escaneadas (OCR) y sitios rastreados"
          },
          {
            "Elemento": "Interfaces",
            "Según el proyecto": "App de terminal, CLI, servidor MCP, API REST, biblioteca de Python"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El sitio dice que lilbee es privado por defecto: tus archivos, el índice y tus preguntas se quedan en tu equipo, sin telemetría ni cuenta.** El README añade que consulta GitHub una vez al día si hay una versión más reciente y que se puede desactivar vaciando `release_check_url`. No inspeccionamos el tráfico de red."
        ],
        "items": [
          "El uso de la nube es opcional: según el README, lilbee solo contacta a un proveedor en la nube cuando configuras su clave de API, y entonces solo van al modelo tu pregunta y los fragmentos de respuesta.",
          "Según el sitio, las conversaciones se guardan como archivos simples y la memoria es opcional y está desactivada por defecto.",
          "El servidor MCP da a cualquier agente compatible con MCP respuestas citadas de tu índice, así que comprueba qué agentes conectas y sobre qué archivos pueden preguntar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee frente a las alternativas",
        "content": [
          "Estas herramientas de chat con documentos y recuperación también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "lilbee",
            "Elígela si": "Quieres un solo ejecutable con modelos, índice, servidor MCP y app de terminal",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio o Docker con almacén vectorial integrado y chat de documentos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[PrivateGPT](/es/power-local-llm/privategpt-review)",
            "Elígela si": "Quieres una API RAG privada sobre servidores de modelos locales",
            "Precio": "Gratis; Apache 2.0"
          },
          {
            "Herramienta": "[Kotaemon](/es/power-local-llm/kotaemon-review)",
            "Elígela si": "Quieres una interfaz web para respuestas citadas sobre tus documentos",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿lilbee es gratis?",
            "a": "El software es de código abierto con licencia MIT y el sitio no indica precio. Un modelo en la nube conectado con tu propia clave de API lo facturaría su proveedor."
          },
          {
            "q": "¿Qué modelos usa?",
            "a": "El README no nombra ninguno por defecto; la primera ejecución abre un catálogo de modelos que puede explorar Hugging Face Hub, y puedes conectar en su lugar un Ollama o LM Studio existente."
          },
          {
            "q": "¿Es lo bastante estable para datos importantes?",
            "a": "El README habla de beta activa, con comandos y formatos en disco que pueden cambiar; conserva tus archivos originales y cuenta con reindexar tras algunas actualizaciones. PromptQuorum no probó la estabilidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "lilbee encaja con quienes se manejan con una terminal y quieren respuestas locales y citadas sobre sus propios archivos, con un servidor MCP para agentes de programación.",
          "Trátalo como beta: lee el script de instalación, haz copia de tus archivos, espera cambios de formato entre versiones y ten en cuenta que PromptQuorum no probó la calidad de las respuestas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de lilbee](https://lilbee.sh) — funciones, plataformas, declaraciones de privacidad",
          "[Repositorio de GitHub](https://github.com/tobocop2/lilbee) — README: instalación, estado beta, tamaños, licencia",
          "[Versiones de GitHub](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 del 10 de diciembre de 2026 y v0.6.900rc1 del 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AnythingLLM](/es/power-local-llm/anythingllm-review) — chat de documentos de escritorio y Docker con almacén vectorial integrado.",
          "[PrivateGPT](/es/power-local-llm/privategpt-review) — API RAG privada sobre servidores de modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "Avis lilbee : chaque version est une bêta, les formats peuvent changer",
    "seoTitle": "lilbee : chaque version est une bêta, formats instables",
    "intro": "[lilbee](https://lilbee.sh) est une base de connaissances locale gratuite sous licence MIT qui indexe vos fichiers, votre code et des sites web et répond aux questions avec des citations, grâce à des modèles qui tournent sur votre machine via llama.cpp. Selon le README, le projet est en bêta active : chaque version est une préversion, et les commandes comme les formats de données sur disque peuvent changer. Cet avis s’appuie sur le site, le README et les versions GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé lilbee.",
    "metaDescription": "lilbee est une base de connaissances locale gratuite (MIT) avec citations via llama.cpp. Chaque version est une bêta, formats instables. Sources lues.",
    "twitterDescription": "lilbee : base de connaissances locale gratuite avec citations. Chaque version est une bêta, formats instables. Sources lues, non testé.",
    "audience": "Personnes qui veulent interroger leurs propres fichiers avec des modèles locaux et doivent connaître les options d’installation, le statut bêta, les tailles de téléchargement et ce qui quitte la machine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee est une base de connaissances locale gratuite sous licence MIT qui répond aux questions sur vos fichiers avec des citations, grâce à des modèles exécutés via llama.cpp sur votre machine.** **Selon le README, le projet est en bêta active : chaque version est une préversion et les formats peuvent changer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "lilbee fonctionne-t-il entièrement sur ma machine ?",
        "answer": "Selon le README, oui : les modèles tournent via llama.cpp, que lilbee embarque, et vos fichiers, l’index et vos questions restent sur votre machine. Un fournisseur cloud n’est contacté que si vous définissez sa clé API ; votre question et les extraits utilisés pour répondre partent alors vers ce modèle.",
        "bullets": [
          "Licence MIT ; le site n’indique aucun prix et dit qu’il n’y a ni télémétrie ni compte.",
          "Dernière version régulière lue : v0.6.90b694 du 10 décembre 2026 ; une préversion v0.6.900rc1 a suivi le 25 décembre 2026.",
          "macOS sur Apple Silicon, Linux sur x86_64 et Windows sur x86_64."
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
        "label": "Avant d’installer lilbee",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir lilbee",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait lilbee",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
            "text": "lilbee est une base de connaissances locale qui indexe vos fichiers et sites web et répond aux questions à leur sujet avec des sources citées."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un exécutable, choisissez un modèle dans son catalogue, le pointez vers vos fichiers et posez vos questions dans une application de terminal, en ligne de commande, via un serveur MCP, une API REST ou une bibliothèque Python."
          }
        ],
        "items": [
          "Bêta : chaque version est une préversion et, selon le README, les formats sur disque peuvent changer entre bêtas.",
          "Modèles : pas de modèle par défaut ; le premier lancement ouvre un catalogue, et Ollama ou LM Studio peuvent être connectés à la place.",
          "Téléchargement : le README indique 290 Mo pour macOS, 304 Mo pour Windows et 420 Mo pour Linux, modèles non inclus.",
          "Télémétrie : le site dit aucune et pas de compte ; le README ajoute une vérification quotidienne de GitHub pour une version plus récente, désactivable."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer lilbee",
        "content": "**Attendez-vous à un logiciel en bêta : vérifiez la version, le téléchargement du modèle et les besoins en OCR avant d’indexer des fichiers importants.**",
        "items": [
          "Statut bêta : selon le [README](https://github.com/tobocop2/lilbee), lilbee est en bêta active, les commandes et les formats sur disque peuvent changer entre bêtas, et chaque version PyPI est une préversion ; pip exige donc --pre et uv --prerelease=allow.",
          "Modèles : le README ne nomme aucun modèle par défaut ; le premier lancement ouvre un catalogue, et l’auto-vérification télécharge environ 720 Mo de modèles de test si aucun n’est installé.",
          "Tailles de téléchargement : macOS 290 Mo, Windows 304 Mo et Linux 420 Mo pour les versions Metal ou Vulkan ; les versions CUDA pèsent 635 Mo sous Windows et 1,22 Go sous Linux, et ROCm 817 Mo sous Linux, selon le README. Les modèles sont en plus.",
          "Fichiers numérisés : selon le README, les PDF et images numérisés nécessitent Tesseract ou un modèle de vision pour l’OCR.",
          "Maintenance : le README indique que le projet est construit et maintenu par une seule personne et liste des tickets ouverts ; prévoyez donc une petite équipe derrière un projet qui évolue vite."
        ],
        "note": "Lu le 25 décembre 2026. Les besoins matériels dépendent du modèle utilisé ; le README renvoie à une section matériel de son guide d’installation."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir lilbee",
        "content": [
          "**Installez lilbee avec le script en une ligne du site, ou avec Homebrew, Scoop, Nix, Docker, npm, pip ou uv.** Le README donne le script pour macOS et Linux et une version PowerShell pour Windows, puis indique de lancer l’auto-vérification et de démarrer l’application."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://lilbee.sh)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/tobocop2/lilbee)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "Le script est téléchargé et exécuté en une seule étape ; lisez-le avant de l’exécuter. Aucune page de confidentialité distincte n’a été trouvée sur le site."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "lilbee"
        ],
        "rows": [
          {
            "Critère": "Version",
            "lilbee": "v0.6.90b694"
          },
          {
            "Critère": "Dernière mise à jour",
            "lilbee": "10 décembre 2026 (version v0.6.90b694)"
          },
          {
            "Critère": "Licence",
            "lilbee": "MIT"
          },
          {
            "Critère": "Plateformes",
            "lilbee": "macOS (Apple Silicon), Linux (x86_64), Windows (x86_64)"
          },
          {
            "Critère": "Prix",
            "lilbee": "Gratuit ; aucun prix indiqué"
          },
          {
            "Critère": "Éditeur",
            "lilbee": "Non nommé (GitHub : tobocop2 ; un seul mainteneur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait lilbee",
        "content": [
          "**lilbee exécute des modèles en local, indexe vos fichiers, votre code et des sites web explorés, et répond aux questions avec des citations qui nomment le fichier et la ligne.** Le site le présente comme « toute la pile d’IA locale dans un seul exécutable » et dit qu’il utilise llama.cpp pour les modèles et LanceDB pour l’index vectoriel.",
          "Vous pouvez l’utiliser depuis une application de terminal, la ligne de commande, un serveur MCP, une API REST ou une bibliothèque Python, et le site mentionne un plugin Obsidian. Selon le README, `lilbee launch` démarre opencode, hermes, pi ou claude avec des modèles locaux."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**lilbee est local d’abord : les modèles tournent sur votre machine et les modèles cloud sont facultatifs.**"
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Environnement d’exécution",
            "Selon le projet": "llama.cpp, embarqué ; index vectoriel dans LanceDB"
          },
          {
            "Élément": "Moteurs GPU",
            "Selon le projet": "Metal, Vulkan, CUDA, ROCm, plus une version CPU pour les anciens processeurs"
          },
          {
            "Élément": "Autres sources de modèles",
            "Selon le projet": "Catalogue Hugging Face Hub, Ollama ou LM Studio existant, fournisseurs cloud avec votre propre clé"
          },
          {
            "Élément": "Sources lues",
            "Selon le projet": "Plus de 150 types de fichiers : code, PDF, documents bureautiques, livres numériques, images numérisées (OCR) et sites explorés"
          },
          {
            "Élément": "Interfaces",
            "Selon le projet": "Application de terminal, CLI, serveur MCP, API REST, bibliothèque Python"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le site dit que lilbee est privé par défaut : vos fichiers, l’index et vos questions restent sur votre machine, sans télémétrie ni compte.** Le README ajoute qu’il interroge GitHub une fois par jour pour savoir s’il existe une version plus récente et qu’on peut le désactiver en vidant `release_check_url`. Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "L’usage du cloud est facultatif : selon le README, lilbee ne contacte un fournisseur cloud que si vous définissez sa clé API, et seuls votre question et les extraits utilisés pour répondre partent alors vers le modèle.",
          "Selon le site, les conversations sont enregistrées dans des fichiers simples et la mémoire est facultative et désactivée par défaut.",
          "Le serveur MCP fournit à tout agent compatible MCP des réponses citées issues de votre index ; vérifiez donc quels agents vous connectez et sur quels fichiers ils peuvent poser des questions."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee face aux alternatives",
        "content": [
          "Ces outils de chat documentaire et de recherche figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "lilbee",
            "À choisir si": "Vous voulez un seul exécutable avec modèles, index, serveur MCP et application de terminal",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau ou Docker avec base vectorielle intégrée et chat documentaire",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[PrivateGPT](/fr/power-local-llm/privategpt-review)",
            "À choisir si": "Vous voulez une API RAG privée au-dessus de serveurs de modèles locaux",
            "Prix": "Gratuit ; Apache 2.0"
          },
          {
            "Outil": "[Kotaemon](/fr/power-local-llm/kotaemon-review)",
            "À choisir si": "Vous voulez une interface web pour des réponses citées sur vos documents",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "lilbee est-il gratuit ?",
            "a": "Le logiciel est open source sous licence MIT et le site n’indique aucun prix. Un modèle cloud connecté avec votre propre clé API serait facturé par son fournisseur."
          },
          {
            "q": "Quels modèles utilise-t-il ?",
            "a": "Le README ne nomme aucun modèle par défaut ; le premier lancement ouvre un catalogue de modèles qui peut parcourir Hugging Face Hub, et vous pouvez connecter à la place un Ollama ou LM Studio existant."
          },
          {
            "q": "Est-il assez stable pour des données importantes ?",
            "a": "Le README parle de bêta active, avec des commandes et des formats sur disque susceptibles de changer ; gardez donc vos fichiers d’origine et prévoyez de réindexer après certaines mises à jour. PromptQuorum n’a pas testé la stabilité."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "lilbee convient aux personnes à l’aise avec un terminal qui veulent des réponses locales et citées sur leurs propres fichiers, avec un serveur MCP pour agents de code.",
          "Considérez-le comme une bêta : lisez le script d’installation, sauvegardez vos fichiers, attendez-vous à des changements de format entre versions, et notez que PromptQuorum n’a pas testé la qualité des réponses."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de lilbee](https://lilbee.sh) — fonctions, plateformes, déclarations de confidentialité",
          "[Dépôt GitHub](https://github.com/tobocop2/lilbee) — README : installation, statut bêta, tailles, licence",
          "[Versions GitHub](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 du 10 décembre 2026 et v0.6.900rc1 du 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire de bureau et Docker avec base vectorielle intégrée.",
          "[PrivateGPT](/fr/power-local-llm/privategpt-review) — API RAG privée sur serveurs de modèles locaux.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee レビュー：全リリースがベータで、形式は変わる可能性あり",
    "seoTitle": "lilbee：全リリースがベータ、形式は変更の可能性",
    "intro": "[lilbee](https://lilbee.sh)は、ファイル、コード、ウェブサイトをインデックス化し、llama.cpp経由で自分のマシン上で動くモデルを使って引用付きで質問に答える、MITライセンスの無料ローカルナレッジベースです。READMEによると現在はアクティブなベータ版で、全てのリリースがプレリリースであり、コマンドやディスク上の形式は変わる可能性があります。本レビューは公式サイト、README、GitHubのリリースを2026年12月25日に確認した内容に基づき、PromptQuorumはlilbeeをインストールもテストもしていません。",
    "metaDescription": "引用付きで答える無料のMITローカルナレッジベースlilbee。全リリースがベータで形式は変わる可能性あり。導入、プライバシー、制限を公式資料で確認。",
    "twitterDescription": "lilbee：引用付きで答える無料のローカルナレッジベース。全リリースがベータで形式は変わる可能性あり。情報源の確認のみで未テストです。",
    "audience": "ローカルモデルで自分のファイルに質問したく、導入方法、ベータ版であること、ダウンロードサイズ、マシンの外に出るデータを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbeeは、llama.cpp経由で自分のマシン上で動かすモデルを使い、ファイルに関する質問に引用付きで答える、MITライセンスの無料ローカルナレッジベースです。** **READMEによるとアクティブなベータ版で、全リリースがプレリリースであり、形式は変わる可能性があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "lilbeeは完全に自分のマシン上で動きますか？",
        "answer": "READMEによると可能です。モデルはlilbeeが同梱するllama.cpp経由で動き、ファイル、インデックス、質問は自分のマシンにとどまります。クラウド事業者はAPIキーを設定したときだけ使われ、その場合は質問と回答に使う抜粋がそのモデルに送られます。",
        "bullets": [
          "MITライセンス。サイトに価格の記載はなく、テレメトリもアカウントもないとされています。",
          "確認した最新の通常リリース：v0.6.90b694（2026年12月10日）。2026年12月25日にプレリリースv0.6.900rc1が続きました。",
          "Apple SiliconのmacOS、x86_64のLinuxとWindows。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "lilbeeをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "lilbeeの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "lilbeeでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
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
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "lilbeeは、ファイルやウェブサイトをインデックス化し、出典を引用しながら質問に答えるローカルナレッジベースです。"
          },
          {
            "type": "plain-terms",
            "text": "実行ファイルを1つ入れ、カタログからモデルを選び、ファイルを指定して、ターミナルアプリ、コマンドライン、MCPサーバー、REST API、Pythonライブラリのいずれかから質問します。"
          }
        ],
        "items": [
          "ベータ：全リリースがプレリリースで、READMEによるとディスク上の形式はベータ間で変わる可能性があります。",
          "モデル：既定のモデルはなく、初回起動でカタログが開きます。代わりにOllamaやLM Studioにも接続できます。",
          "ダウンロード：READMEによるとmacOSが290 MB、Windowsが304 MB、Linuxが420 MBで、モデルは含まれません。",
          "テレメトリ：サイトはなし、アカウント不要としており、READMEには新リリースを確認するGitHubへの毎日の問い合わせがあり、無効化できると記されています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "lilbeeをインストールする前に",
        "content": "**ベータ版ソフトとして扱い、重要なファイルをインデックス化する前にバージョン、モデルのダウンロード、OCRの要件を確認してください。**",
        "items": [
          "ベータ版：[README](https://github.com/tobocop2/lilbee)によると、lilbeeはアクティブなベータ版で、コマンドやディスク上の形式はベータ間で変わる可能性があり、PyPIの全リリースがプレリリースのため、pipでは--pre、uvでは--prerelease=allowが必要です。",
          "モデル：READMEに既定のモデルの記載はなく、初回起動でカタログが開きます。モデルが未導入の場合、セルフチェックで約720 MBのテスト用モデルをダウンロードします。",
          "ダウンロードサイズ：READMEによると、MetalまたはVulkan版はmacOSが290 MB、Windowsが304 MB、Linuxが420 MB、CUDA版はWindowsが635 MB、Linuxが1.22 GB、ROCm版はLinuxが817 MBです。モデルは別です。",
          "スキャンしたファイル：READMEによると、スキャンしたPDFや画像のOCRにはTesseractまたはビジョンモデルが必要です。",
          "メンテナンス：READMEによるとプロジェクトは1人で開発・保守されており、未解決のIssueも一覧にあるため、変化の速いプロジェクトを少人数で支えていることを前提にしてください。"
        ],
        "note": "2026年12月25日に確認。必要なハードウェアは使うモデルによります。READMEはインストールガイド内のハードウェアの節を参照しています。"
      },
      "getIt": {
        "id": "get-it",
        "title": "lilbeeの入手方法",
        "content": [
          "**サイトのワンライナースクリプト、またはHomebrew、Scoop、Nix、Docker、npm、pip、uvでlilbeeを導入します。** READMEにはmacOSとLinux用のスクリプトとWindows用のPowerShell版があり、導入後にセルフチェックを実行してアプリを起動する手順が書かれています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://lilbee.sh)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/tobocop2/lilbee)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "スクリプトは取得と実行が1回で行われるため、実行前に内容を読んでください。サイトに独立したプライバシーポリシーのページは見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "lilbee"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "lilbee": "v0.6.90b694"
          },
          {
            "項目": "最終更新",
            "lilbee": "2026年12月10日（リリースv0.6.90b694）"
          },
          {
            "項目": "ライセンス",
            "lilbee": "MIT"
          },
          {
            "項目": "対応環境",
            "lilbee": "macOS（Apple Silicon）、Linux（x86_64）、Windows（x86_64）"
          },
          {
            "項目": "価格",
            "lilbee": "無料。価格の記載なし"
          },
          {
            "項目": "開発元",
            "lilbee": "記載なし（GitHub：tobocop2、メンテナーは1人）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "lilbeeでできること",
        "content": [
          "**lilbeeはモデルをローカルで実行し、ファイル、コード、クロールしたウェブサイトをインデックス化して、ファイル名と行を示す引用付きで質問に答えます。** サイトは「ローカルAIスタック全体を1つの実行ファイルに」と説明し、モデルにはllama.cpp、ベクトルインデックスにはLanceDBを使うとしています。",
          "ターミナルアプリ、コマンドライン、MCPサーバー、REST API、Pythonライブラリから使え、サイトにはObsidianプラグインの記載もあります。READMEによると、`lilbee launch`はopencode、hermes、pi、claudeをローカルモデルで起動します。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**lilbeeはローカル優先で、モデルは自分のマシン上で動き、クラウドモデルは任意です。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ランタイム",
            "プロジェクトの説明": "llama.cpp（同梱）、ベクトルインデックスはLanceDB"
          },
          {
            "項目": "GPUバックエンド",
            "プロジェクトの説明": "Metal、Vulkan、CUDA、ROCm、および古いCPU向けのCPUビルド"
          },
          {
            "項目": "その他のモデル入手元",
            "プロジェクトの説明": "Hugging Face Hubのカタログ、既存のOllamaやLM Studio、自分のキーを使うクラウド事業者"
          },
          {
            "項目": "読み込める対象",
            "プロジェクトの説明": "150種類以上のファイル：コード、PDF、Officeドキュメント、電子書籍、スキャン画像（OCR）、クロールしたウェブサイト"
          },
          {
            "項目": "インターフェース",
            "プロジェクトの説明": "ターミナルアプリ、CLI、MCPサーバー、REST API、Pythonライブラリ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**サイトによると、lilbeeは既定でプライベートで、ファイル、インデックス、質問は自分のマシンにとどまり、テレメトリもアカウントもありません。** READMEによると、新しいリリースがあるかを1日1回GitHubに問い合わせ、`release_check_url`を空にすれば無効にできます。ネットワーク通信は確認していません。"
        ],
        "items": [
          "クラウドの利用は任意です。READMEによると、lilbeeはAPIキーを設定したときだけクラウド事業者に接続し、その場合モデルに送られるのは質問と回答に使う抜粋だけです。",
          "サイトによると、会話はプレーンなファイルとして保存され、メモリ機能は任意で既定ではオフです。",
          "MCPサーバーはMCP対応の任意のエージェントに、インデックスから引用付きの回答を返すため、どのエージェントを接続し、どのファイルについて質問できるかを確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbeeと代替ツール",
        "content": [
          "次のドキュメントチャット／検索ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "lilbee",
            "向いている場合": "モデル、インデックス、MCPサーバー、ターミナルアプリを1つの実行ファイルで使いたい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ベクトルストアを内蔵したデスクトップ／Dockerアプリでドキュメントチャットをしたい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[PrivateGPT](/ja/power-local-llm/privategpt-review)",
            "向いている場合": "ローカルのモデルサーバー上に載せるプライベートなRAG APIが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Kotaemon](/ja/power-local-llm/kotaemon-review)",
            "向いている場合": "自分のドキュメントについて引用付きで答えるWebインターフェースが欲しい",
            "価格": "無料、Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "lilbeeは無料ですか？",
            "a": "ソフトウェアはMITライセンスのオープンソースで、サイトに価格の記載はありません。自分のAPIキーで接続するクラウドモデルは、その事業者が課金します。"
          },
          {
            "q": "どのモデルを使いますか？",
            "a": "READMEに既定のモデルはなく、初回起動でHugging Face Hubを閲覧できるモデルカタログが開きます。代わりに既存のOllamaやLM Studioを接続することもできます。"
          },
          {
            "q": "重要なデータに使えるほど安定していますか？",
            "a": "READMEはアクティブなベータ版で、コマンドやディスク上の形式が変わる可能性があるとしています。元のファイルを手元に残し、更新後に再インデックスが必要になる場合を想定してください。安定性はPromptQuorumでは確認していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "lilbeeは、ターミナルに抵抗がなく、自分のファイルに対してローカルで引用付きの回答を得たい人、コーディングエージェント用のMCPサーバーを使いたい人に向いています。",
          "ベータ版として扱い、インストールスクリプトを読み、ファイルをバックアップし、リリース間で形式が変わることを想定してください。回答品質はPromptQuorumでは確認していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[lilbee公式サイト](https://lilbee.sh) — 機能、対応環境、プライバシーに関する記述",
          "[GitHubリポジトリ](https://github.com/tobocop2/lilbee) — README：導入、ベータ状態、サイズ、ライセンス",
          "[GitHubのリリース](https://github.com/tobocop2/lilbee/releases) — 2026年12月10日のv0.6.90b694と2026年12月25日のv0.6.900rc1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLM](/ja/power-local-llm/anythingllm-review) — ベクトルストア内蔵のデスクトップ／Docker向けドキュメントチャット。",
          "[PrivateGPT](/ja/power-local-llm/privategpt-review) — ローカルのモデルサーバー上のプライベートなRAG API。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee: toda versão é beta e os formatos podem mudar",
    "seoTitle": "lilbee: toda versão é beta e os formatos podem mudar",
    "intro": "[lilbee](https://lilbee.sh) é uma base de conhecimento local gratuita com licença MIT que indexa seus arquivos, seu código e sites e responde perguntas com citações, usando modelos que rodam no seu próprio computador via llama.cpp. Segundo o README, está em beta ativo: toda versão é um pré-lançamento e os comandos e os formatos em disco podem mudar. Esta análise se baseia no site, no README e nas versões do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o lilbee.",
    "metaDescription": "lilbee é uma base de conhecimento local gratuita (MIT) com citações via llama.cpp. Toda versão é beta e os formatos podem mudar. Privacidade conferida.",
    "twitterDescription": "lilbee: base de conhecimento local gratuita com citações. Toda versão é beta e os formatos podem mudar. Fontes lidas, sem testes.",
    "audience": "Pessoas que querem fazer perguntas aos próprios arquivos com modelos locais e precisam conhecer as opções de instalação, o status beta, os tamanhos de download e o que sai do computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O lilbee é uma base de conhecimento local gratuita com licença MIT que responde perguntas sobre seus arquivos com citações, usando modelos executados via llama.cpp no seu computador.** **Segundo o README, está em beta ativo: toda versão é um pré-lançamento e os formatos podem mudar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O lilbee roda totalmente no meu computador?",
        "answer": "Segundo o README, sim: os modelos rodam via llama.cpp, que o lilbee inclui, e seus arquivos, o índice e suas perguntas ficam no seu computador. Um provedor na nuvem só é contatado se você definir a chave de API dele; então sua pergunta e os trechos usados na resposta vão para esse modelo.",
        "bullets": [
          "Licença MIT; o site não informa preço e diz que não há telemetria nem conta.",
          "Última versão regular lida: v0.6.90b694 de 10 de dezembro de 2026; em 25 de dezembro de 2026 veio o pré-lançamento v0.6.900rc1.",
          "macOS em Apple Silicon, Linux em x86_64 e Windows em x86_64."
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
        "label": "Antes de instalar o lilbee",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o lilbee",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o lilbee faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
            "text": "O lilbee é uma base de conhecimento local que indexa seus arquivos e sites e responde perguntas sobre eles com fontes citadas."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um executável, escolhe um modelo no catálogo, aponta para seus arquivos e faz perguntas em um app de terminal, na linha de comando, em um servidor MCP, em uma API REST ou em uma biblioteca Python."
          }
        ],
        "items": [
          "Beta: toda versão é um pré-lançamento e, segundo o README, os formatos em disco podem mudar entre betas.",
          "Modelos: sem modelo padrão; a primeira execução abre um catálogo, e Ollama ou LM Studio podem ser conectados no lugar.",
          "Download: o README indica 290 MB para macOS, 304 MB para Windows e 420 MB para Linux, sem incluir os modelos.",
          "Telemetria: o site diz que não há nenhuma nem conta; o README acrescenta uma verificação diária no GitHub por versão mais nova, que pode ser desativada."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o lilbee",
        "content": "**Espere um software em beta: confira a versão, o download do modelo e as necessidades de OCR antes de indexar arquivos importantes.**",
        "items": [
          "Status beta: segundo o [README](https://github.com/tobocop2/lilbee), o lilbee está em beta ativo, os comandos e os formatos em disco podem mudar entre betas e toda versão do PyPI é um pré-lançamento, então o pip exige --pre e o uv --prerelease=allow.",
          "Modelos: o README não cita nenhum modelo padrão; a primeira execução abre um catálogo, e a autoverificação baixa cerca de 720 MB de modelos de teste se nenhum estiver instalado.",
          "Tamanhos de download: macOS 290 MB, Windows 304 MB e Linux 420 MB para as versões Metal ou Vulkan; as versões CUDA têm 635 MB no Windows e 1.22 GB no Linux, e a ROCm 817 MB no Linux, segundo o README. Os modelos são extras.",
          "Arquivos digitalizados: segundo o README, PDFs e imagens digitalizados precisam do Tesseract ou de um modelo de visão para o OCR.",
          "Manutenção: o README diz que o projeto é construído e mantido por uma pessoa e lista issues abertas; conte com uma equipe pequena por trás de um projeto que muda rápido."
        ],
        "note": "Lido em 25 de dezembro de 2026. Os requisitos de hardware dependem do modelo usado; o README remete a uma seção de hardware no guia de instalação."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o lilbee",
        "content": [
          "**Instale o lilbee com o script de uma linha do site, ou com Homebrew, Scoop, Nix, Docker, npm, pip ou uv.** O README traz o script para macOS e Linux e uma versão em PowerShell para Windows, e depois manda rodar a autoverificação e iniciar o app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://lilbee.sh)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/tobocop2/lilbee)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "O script é baixado e executado em uma só etapa; leia-o antes de executar. Não foi encontrada uma página de privacidade separada no site."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "lilbee"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "lilbee": "v0.6.90b694"
          },
          {
            "Atributo": "Última atualização",
            "lilbee": "10 de dezembro de 2026 (versão v0.6.90b694)"
          },
          {
            "Atributo": "Licença",
            "lilbee": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "lilbee": "macOS (Apple Silicon), Linux (x86_64), Windows (x86_64)"
          },
          {
            "Atributo": "Preço",
            "lilbee": "Gratuito; sem preço informado"
          },
          {
            "Atributo": "Desenvolvedor",
            "lilbee": "Não citado (GitHub: tobocop2; um único mantenedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o lilbee faz",
        "content": [
          "**O lilbee executa modelos localmente, indexa seus arquivos, seu código e sites rastreados, e responde perguntas com citações que indicam o arquivo e a linha.** O site o descreve como «toda a pilha de IA local em um executável» e diz que usa llama.cpp para os modelos e LanceDB para o índice vetorial.",
          "Você pode usá-lo em um app de terminal, na linha de comando, em um servidor MCP, em uma API REST ou em uma biblioteca Python, e o site menciona um plugin do Obsidian. Segundo o README, `lilbee launch` inicia opencode, hermes, pi ou claude com modelos locais."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O lilbee é local em primeiro lugar: os modelos rodam no seu computador e os modelos na nuvem são opcionais.**"
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Ambiente de execução",
            "Segundo o projeto": "llama.cpp, incluído; índice vetorial no LanceDB"
          },
          {
            "Item": "Backends de GPU",
            "Segundo o projeto": "Metal, Vulkan, CUDA, ROCm e uma versão para CPU de processadores antigos"
          },
          {
            "Item": "Outras fontes de modelos",
            "Segundo o projeto": "Catálogo do Hugging Face Hub, Ollama ou LM Studio existentes, provedores na nuvem com sua própria chave"
          },
          {
            "Item": "Fontes que lê",
            "Segundo o projeto": "Mais de 150 tipos de arquivo: código, PDFs, documentos de escritório, e-books, imagens digitalizadas (OCR) e sites rastreados"
          },
          {
            "Item": "Interfaces",
            "Segundo o projeto": "App de terminal, CLI, servidor MCP, API REST, biblioteca Python"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O site diz que o lilbee é privado por padrão: seus arquivos, o índice e suas perguntas ficam no seu computador, sem telemetria nem conta.** O README acrescenta que ele consulta o GitHub uma vez por dia para saber se há versão mais nova e que isso pode ser desativado esvaziando `release_check_url`. Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "O uso da nuvem é opcional: segundo o README, o lilbee só contata um provedor na nuvem quando você define a chave de API dele, e então só a sua pergunta e os trechos usados na resposta vão ao modelo.",
          "Segundo o site, as conversas são salvas como arquivos simples e a memória é opcional e vem desativada por padrão.",
          "O servidor MCP entrega a qualquer agente compatível com MCP respostas citadas do seu índice, então confira quais agentes você conecta e sobre quais arquivos eles podem perguntar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee x alternativas",
        "content": [
          "Estas ferramentas de chat com documentos e recuperação também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "lilbee",
            "Escolha quando": "Você quer um único executável com modelos, índice, servidor MCP e app de terminal",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Você quer um app de desktop ou Docker com armazenamento vetorial embutido e chat de documentos",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[PrivateGPT](/pt/power-local-llm/privategpt-review)",
            "Escolha quando": "Você quer uma API RAG privada sobre servidores de modelos locais",
            "Preço": "Gratuito; Apache 2.0"
          },
          {
            "Ferramenta": "[Kotaemon](/pt/power-local-llm/kotaemon-review)",
            "Escolha quando": "Você quer uma interface web para respostas citadas sobre seus documentos",
            "Preço": "Gratuito; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O lilbee é gratuito?",
            "a": "O software é de código aberto com licença MIT e o site não informa preço. Um modelo na nuvem conectado com sua própria chave de API seria cobrado pelo provedor."
          },
          {
            "q": "Quais modelos ele usa?",
            "a": "O README não cita nenhum padrão; a primeira execução abre um catálogo de modelos que pode navegar pelo Hugging Face Hub, e você pode conectar no lugar um Ollama ou LM Studio existente."
          },
          {
            "q": "É estável o bastante para dados importantes?",
            "a": "O README fala em beta ativo, com comandos e formatos em disco que podem mudar; mantenha seus arquivos originais e conte com reindexar após algumas atualizações. O PromptQuorum não testou a estabilidade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O lilbee serve a quem se sente à vontade com o terminal e quer respostas locais e citadas sobre os próprios arquivos, com servidor MCP para agentes de programação.",
          "Trate-o como beta: leia o script de instalação, faça backup dos arquivos, espere mudanças de formato entre versões e lembre que o PromptQuorum não testou a qualidade das respostas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do lilbee](https://lilbee.sh) — recursos, plataformas, declarações de privacidade",
          "[Repositório do GitHub](https://github.com/tobocop2/lilbee) — README: instalação, status beta, tamanhos, licença",
          "[Versões do GitHub](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 de 10 de dezembro de 2026 e v0.6.900rc1 de 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat de documentos de desktop e Docker com armazenamento vetorial embutido.",
          "[PrivateGPT](/pt/power-local-llm/privategpt-review) — API RAG privada sobre servidores de modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "مراجعة lilbee: كل إصدار تجريبي وقد تتغير الصيغ",
    "seoTitle": "lilbee: كل إصدار تجريبي وقد تتغير صيغ البيانات على القرص",
    "intro": "[lilbee](https://lilbee.sh) قاعدة معرفة محلية مجانية بترخيص MIT تفهرس ملفاتك وشفرتك ومواقع الويب وتجيب عن الأسئلة مع الاستشهادات، بنماذج تعمل على جهازك عبر llama.cpp. يذكر README أنه في مرحلة تجريبية نشطة: كل إصدار هو إصدار تمهيدي، وقد تتغير الأوامر وصيغ البيانات على القرص. تعتمد هذه المراجعة على الموقع وREADME وإصدارات GitHub التي قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum lilbee ولم يختبره.",
    "metaDescription": "lilbee قاعدة معرفة محلية مجانية MIT بإجابات موثّقة عبر llama.cpp. كل إصدار تجريبي وقد تتغير الصيغ؛ راجعنا التثبيت والخصوصية.",
    "twitterDescription": "lilbee: قاعدة معرفة محلية مجانية بإجابات موثّقة. كل إصدار تجريبي وقد تتغير الصيغ. قرأنا المصادر ولم نختبر.",
    "audience": "من يريد طرح أسئلة على ملفاته بنماذج محلية ويحتاج إلى معرفة خيارات التثبيت وحالة النسخة التجريبية وأحجام التنزيل وما يغادر الجهاز.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee قاعدة معرفة محلية مجانية بترخيص MIT تجيب عن الأسئلة حول ملفاتك مع الاستشهادات بنماذج تعمل عبر llama.cpp على جهازك.** **يذكر README أنه في مرحلة تجريبية نشطة، وأن كل إصدار هو إصدار تمهيدي وقد تتغير الصيغ.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل lilbee بالكامل على جهازي؟",
        "answer": "وفق README نعم: تعمل النماذج عبر llama.cpp الذي يضمّنه lilbee، وتبقى ملفاتك والفهرس وأسئلتك على جهازك. لا يُتصل بمزوّد سحابي إلا إذا ضبطت مفتاح API الخاص به؛ عندئذ تذهب سؤالك ومقتطفات الإجابة إلى ذلك النموذج.",
        "bullets": [
          "رخصة MIT؛ لا يذكر الموقع سعرًا ويقول إنه بلا قياس عن بُعد ولا حساب.",
          "آخر إصدار عادي قُرئ: v0.6.90b694 بتاريخ 10 ديسمبر 2026؛ وتبعه إصدار تمهيدي v0.6.900rc1 في 25 ديسمبر 2026.",
          "macOS على Apple Silicon ولينكس وويندوز على x86_64."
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
        "label": "قبل تثبيت lilbee",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على lilbee",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل lilbee",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
            "text": "lilbee قاعدة معرفة محلية تفهرس ملفاتك ومواقعك وتجيب عن الأسئلة حولها مع ذكر المصادر."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت ملفًا تنفيذيًا واحدًا وتختار نموذجًا من كتالوجه وتوجّهه إلى ملفاتك وتطرح الأسئلة في تطبيق طرفية أو سطر أوامر أو خادم MCP أو واجهة REST أو مكتبة بايثون."
          }
        ],
        "items": [
          "تجريبي: كل إصدار تمهيدي، ووفق README قد تتغير صيغ البيانات على القرص بين الإصدارات التجريبية.",
          "النماذج: لا نموذج افتراضي؛ يفتح التشغيل الأول كتالوجًا، ويمكن ربط Ollama أو LM Studio بدلًا منه.",
          "التنزيل: يذكر README حجم 290 MB لماك و304 MB لويندوز و420 MB للينكس دون النماذج.",
          "القياس عن بُعد: يقول الموقع لا شيء ولا حساب؛ ويضيف README فحصًا يوميًا على GitHub لإصدار أحدث يمكن إيقافه."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت lilbee",
        "content": "**توقّع برنامجًا تجريبيًا: تحقّق من الإصدار وتنزيل النموذج ومتطلبات OCR قبل فهرسة ملفات مهمة.**",
        "items": [
          "الحالة التجريبية: وفق [README](https://github.com/tobocop2/lilbee) lilbee في مرحلة تجريبية نشطة، وقد تتغير الأوامر وصيغ البيانات على القرص بين الإصدارات، وكل إصدار على PyPI تمهيدي، لذا يحتاج pip إلى --pre وuv إلى --prerelease=allow.",
          "النماذج: لا يذكر README نموذجًا افتراضيًا؛ يفتح التشغيل الأول كتالوجًا، وإذا لم يكن أي نموذج مثبّتًا يحمّل الفحص الذاتي نحو 720 MB من نماذج الاختبار.",
          "أحجام التنزيل: وفق README تبلغ نسخ Metal أو Vulkan نحو 290 MB لماك و304 MB لويندوز و420 MB للينكس؛ ونسخ CUDA 635 MB على ويندوز و1.22 GB على لينكس، وROCm 817 MB على لينكس. النماذج إضافية.",
          "الملفات الممسوحة: وفق README تحتاج ملفات PDF والصور الممسوحة إلى Tesseract أو نموذج رؤية لـ OCR.",
          "الصيانة: يذكر README أن المشروع يبنيه ويصونه شخص واحد ويسرد مسائل مفتوحة، فتوقّع فريقًا صغيرًا خلف مشروع سريع التغير."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. تعتمد متطلبات العتاد على النموذج الذي تشغّله؛ ويحيل README إلى قسم العتاد في دليل التثبيت."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على lilbee",
        "content": [
          "**ثبّت lilbee بسكربت السطر الواحد من الموقع أو عبر Homebrew أو Scoop أو Nix أو Docker أو npm أو pip أو uv.** يقدّم README السكربت لماك ولينكس ونسخة PowerShell لويندوز، ثم يطلب تشغيل الفحص الذاتي وبدء التطبيق."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://lilbee.sh)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "العنصر": "الشفرة المصدرية",
            "الرابط": "[الشفرة المصدرية](https://github.com/tobocop2/lilbee)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "يُجلب السكربت ويُشغَّل في خطوة واحدة؛ اقرأه قبل التشغيل. لم نجد صفحة خصوصية منفصلة على الموقع."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "lilbee"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "lilbee": "v0.6.90b694"
          },
          {
            "الخاصية": "آخر تحديث",
            "lilbee": "10 ديسمبر 2026 (الإصدار v0.6.90b694)"
          },
          {
            "الخاصية": "الرخصة",
            "lilbee": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "lilbee": "macOS (Apple Silicon) ولينكس (x86_64) وويندوز (x86_64)"
          },
          {
            "الخاصية": "السعر",
            "lilbee": "مجاني؛ لا يُذكر سعر"
          },
          {
            "الخاصية": "المطوّر",
            "lilbee": "غير مذكور (GitHub: tobocop2؛ مشرف واحد)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل lilbee",
        "content": [
          "**يشغّل lilbee النماذج محليًا ويفهرس ملفاتك وشفرتك والمواقع المزحوفة ويجيب عن الأسئلة باستشهادات تذكر الملف والسطر.** يصفه الموقع بأنه «كل حزمة الذكاء الاصطناعي المحلي في ملف تنفيذي واحد» ويقول إنه يستخدم llama.cpp للنماذج وLanceDB لفهرس المتجهات.",
          "يمكن استخدامه من تطبيق طرفية أو سطر الأوامر أو خادم MCP أو واجهة REST أو مكتبة بايثون، ويذكر الموقع إضافة Obsidian. ووفق README يشغّل الأمر `lilbee launch` الوكلاء opencode وhermes وpi وclaude بنماذج محلية."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**lilbee محلي أولًا: تعمل النماذج على جهازك والنماذج السحابية اختيارية.**"
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "بيئة التشغيل",
            "ما يقوله المشروع": "llama.cpp مضمّن؛ فهرس المتجهات في LanceDB"
          },
          {
            "العنصر": "واجهات GPU",
            "ما يقوله المشروع": "Metal وVulkan وCUDA وROCm إضافةً إلى نسخة CPU للمعالجات الأقدم"
          },
          {
            "العنصر": "مصادر نماذج أخرى",
            "ما يقوله المشروع": "كتالوج Hugging Face Hub وOllama أو LM Studio الموجودان ومزوّدون سحابيون بمفتاحك"
          },
          {
            "العنصر": "المصادر التي يقرؤها",
            "ما يقوله المشروع": "أكثر من 150 نوع ملف: شفرة وPDF ومستندات مكتبية وكتب إلكترونية وصور ممسوحة (OCR) ومواقع مزحوفة"
          },
          {
            "العنصر": "الواجهات",
            "ما يقوله المشروع": "تطبيق طرفية وCLI وخادم MCP وواجهة REST ومكتبة بايثون"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول الموقع إن lilbee خاص افتراضيًا: تبقى ملفاتك والفهرس وأسئلتك على جهازك بلا قياس عن بُعد ولا حساب.** ويضيف README أنه يسأل GitHub مرة يوميًا عن وجود إصدار أحدث، ويمكن إيقاف ذلك بتفريغ `release_check_url`. لم نفحص حركة الشبكة."
        ],
        "items": [
          "استخدام السحابة اختياري: وفق README لا يتصل lilbee بمزوّد سحابي إلا عند ضبط مفتاح API الخاص به، وعندئذ لا يذهب إلى النموذج إلا سؤالك ومقتطفات الإجابة.",
          "وفق الموقع تُحفظ المحادثات كملفات عادية والذاكرة اختيارية ومعطّلة افتراضيًا.",
          "يمنح خادم MCP أي وكيل يدعم MCP إجابات موثّقة من فهرسك، فتحقّق من الوكلاء الذين تربطهم والملفات التي يمكنهم السؤال عنها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee مقارنةً بالبدائل",
        "content": [
          "أدوات الدردشة مع المستندات والاسترجاع التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "lilbee",
            "اختره عندما": "تريد ملفًا تنفيذيًا واحدًا فيه النماذج والفهرس وخادم MCP وتطبيق طرفية",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختره عندما": "تريد تطبيق سطح مكتب أو Docker بمخزن متجهات مدمج ودردشة مع المستندات",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[PrivateGPT](/ar/power-local-llm/privategpt-review)",
            "اختره عندما": "تريد واجهة RAG خاصة فوق خوادم نماذج محلية",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Kotaemon](/ar/power-local-llm/kotaemon-review)",
            "اختره عندما": "تريد واجهة ويب لإجابات موثّقة عن مستنداتك",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل lilbee مجاني؟",
            "a": "البرنامج مفتوح المصدر بترخيص MIT ولا يذكر الموقع سعرًا. أما نموذج سحابي تربطه بمفتاحك فيحاسبك عليه مزوّده."
          },
          {
            "q": "ما النماذج التي يستخدمها؟",
            "a": "لا يذكر README نموذجًا افتراضيًا؛ يفتح التشغيل الأول كتالوج نماذج يمكنه تصفح Hugging Face Hub، ويمكنك ربط Ollama أو LM Studio موجود بدلًا منه."
          },
          {
            "q": "هل هو مستقر بما يكفي للبيانات المهمة؟",
            "a": "يصفه README بأنه تجريبي نشط مع أوامر وصيغ على القرص قد تتغير، فاحتفظ بملفاتك الأصلية وتوقّع إعادة الفهرسة بعد بعض التحديثات؛ ولم يختبر PromptQuorum الاستقرار."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب lilbee من يرتاح للطرفية ويريد إجابات محلية وموثّقة عن ملفاته مع خادم MCP لوكلاء البرمجة.",
          "تعامل معه كنسخة تجريبية: اقرأ سكربت التثبيت واحتفظ بنسخ احتياطية لملفاتك وتوقّع تغيّر الصيغ بين الإصدارات، وتذكّر أن PromptQuorum لم يختبر جودة الإجابات."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع lilbee](https://lilbee.sh) — الميزات والمنصات وتصريحات الخصوصية",
          "[مستودع GitHub](https://github.com/tobocop2/lilbee) — README: التثبيت والحالة التجريبية والأحجام والرخصة",
          "[إصدارات GitHub](https://github.com/tobocop2/lilbee/releases) — v0.6.90b694 بتاريخ 10 ديسمبر 2026 وv0.6.900rc1 بتاريخ 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مستندات لسطح المكتب وDocker بمخزن متجهات مدمج.",
          "[PrivateGPT](/ar/power-local-llm/privategpt-review) — واجهة RAG خاصة على خوادم نماذج محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee 评测：每个版本都是测试版，格式可能变化",
    "seoTitle": "lilbee 评测：每个版本都是测试版，格式可能变化",
    "intro": "[lilbee](https://lilbee.sh) 是一款免费的 MIT 许可本地知识库，可为你的文件、代码和网站建立索引，并通过 llama.cpp 使用在你自己机器上运行的模型，附带引用地回答问题。README 称它处于积极的测试阶段：每个版本都是预发布版，命令和磁盘上的数据格式都可能变化。本评测基于官网、README 和 GitHub 发布记录（2026年12月25日查阅）；PromptQuorum 没有安装或测试 lilbee。",
    "metaDescription": "lilbee 是免费的 MIT 本地知识库，用 llama.cpp 模型给出带引用的回答。每个版本都是测试版，格式可能变化；已核对安装、隐私和限制。",
    "twitterDescription": "lilbee：免费的本地知识库，回答附带引用。每个版本都是测试版，格式可能变化。已阅读来源，未做测试。",
    "audience": "想用本地模型向自己的文件提问，并需要了解安装方式、测试版状态、下载体积以及哪些数据会离开本机的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee 是一款免费的 MIT 许可本地知识库，用通过 llama.cpp 在你机器上运行的模型，附带引用地回答关于你文件的问题。** **README 称它处于积极的测试阶段，每个版本都是预发布版，数据格式可能变化。**",
    "quickAnswerTop": {
      "zh": {
        "question": "lilbee 能完全在我的电脑上运行吗？",
        "answer": "据 README，可以：模型通过 lilbee 自带的 llama.cpp 运行，你的文件、索引和问题都留在本机。只有设置了云端服务商的 API 密钥才会联系它，此时你的问题和用于作答的片段会发送给该模型。",
        "bullets": [
          "MIT 许可；网站未标价，并称没有遥测也无需账号。",
          "查阅到的最新常规版本：v0.6.90b694（2026年12月10日）；2026年12月25日又发布了预发布版 v0.6.900rc1。",
          "Apple Silicon 上的 macOS、x86_64 上的 Linux 和 Windows。"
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
        "label": "安装 lilbee 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 lilbee",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "lilbee 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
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
            "text": "lilbee 是一个本地知识库，为你的文件和网站建立索引，并附带引用来源回答相关问题。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个可执行文件，从目录中选一个模型，指向你的文件，然后通过终端应用、命令行、MCP 服务器、REST API 或 Python 库提问。"
          }
        ],
        "items": [
          "测试版：每个版本都是预发布版，据 README，磁盘上的数据格式可能在测试版之间变化。",
          "模型：没有默认模型；首次运行会打开目录，也可改为连接 Ollama 或 LM Studio。",
          "下载：README 列出 macOS 为 290 MB、Windows 为 304 MB、Linux 为 420 MB，不含模型。",
          "遥测：网站称没有，也无需账号；README 补充说每天会向 GitHub 查询是否有新版本，可以关闭。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 lilbee 之前",
        "content": "**请按测试版软件对待：在为重要文件建立索引前，先确认版本、模型下载和 OCR 需求。**",
        "items": [
          "测试版状态：据 [README](https://github.com/tobocop2/lilbee)，lilbee 处于积极的测试阶段，命令和磁盘数据格式可能在测试版之间变化，且 PyPI 上每个版本都是预发布版，因此 pip 需要 --pre，uv 需要 --prerelease=allow。",
          "模型：README 没有指定默认模型；首次运行会打开目录，若未安装任何模型，自检会下载约 720 MB 的测试模型。",
          "下载体积：据 README，Metal 或 Vulkan 版本在 macOS 为 290 MB、Windows 为 304 MB、Linux 为 420 MB；CUDA 版本在 Windows 为 635 MB、Linux 为 1.22 GB，ROCm 版本在 Linux 为 817 MB。模型另算。",
          "扫描文件：据 README，扫描的 PDF 和图片需要 Tesseract 或视觉模型来做 OCR。",
          "维护：据 README，项目由一人构建和维护，并列出了未关闭的问题，请预期这是一个由小团队支撑、变化很快的项目。"
        ],
        "note": "2026年12月25日查阅。硬件需求取决于所运行的模型；README 指向其安装指南中的硬件部分。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 lilbee",
        "content": [
          "**用网站上的一行脚本，或用 Homebrew、Scoop、Nix、Docker、npm、pip 或 uv 安装 lilbee。** README 给出了 macOS 和 Linux 的脚本以及 Windows 的 PowerShell 版本，随后说明先运行自检再启动应用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://lilbee.sh)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/tobocop2/lilbee)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "脚本会一步完成下载并运行，运行前请先阅读。网站上没有找到单独的隐私政策页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "lilbee"
        ],
        "rows": [
          {
            "属性": "版本",
            "lilbee": "v0.6.90b694"
          },
          {
            "属性": "最后更新",
            "lilbee": "2026年12月10日（版本 v0.6.90b694）"
          },
          {
            "属性": "许可证",
            "lilbee": "MIT"
          },
          {
            "属性": "平台",
            "lilbee": "macOS（Apple Silicon）、Linux（x86_64）、Windows（x86_64）"
          },
          {
            "属性": "价格",
            "lilbee": "免费；未标价"
          },
          {
            "属性": "开发者",
            "lilbee": "未注明（GitHub：tobocop2；仅一名维护者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "lilbee 能做什么",
        "content": [
          "**lilbee 在本地运行模型，为你的文件、代码和抓取的网站建立索引，并给出指明文件和行号的引用来回答问题。** 官网称它是「一个可执行文件里的完整本地 AI 栈」，并说明模型使用 llama.cpp，向量索引使用 LanceDB。",
          "可通过终端应用、命令行、MCP 服务器、REST API 或 Python 库使用，官网还提到一个 Obsidian 插件。据 README，`lilbee launch` 会用本地模型启动 opencode、hermes、pi 或 claude。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**lilbee 以本地优先：模型在你的机器上运行，云端模型为可选项。**"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "运行时",
            "项目说明": "内置 llama.cpp；向量索引使用 LanceDB"
          },
          {
            "项目": "GPU 后端",
            "项目说明": "Metal、Vulkan、CUDA、ROCm，以及面向旧处理器的 CPU 版本"
          },
          {
            "项目": "其他模型来源",
            "项目说明": "Hugging Face Hub 目录、现有的 Ollama 或 LM Studio、使用自备密钥的云端服务商"
          },
          {
            "项目": "可读取的来源",
            "项目说明": "超过 150 种文件类型：代码、PDF、办公文档、电子书、扫描图片（OCR）和抓取的网站"
          },
          {
            "项目": "接口",
            "项目说明": "终端应用、CLI、MCP 服务器、REST API、Python 库"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**官网称 lilbee 默认私密：你的文件、索引和问题都留在本机，没有遥测，也无需账号。** README 补充说它每天向 GitHub 查询一次是否有新版本，清空 `release_check_url` 即可关闭。我们没有检查网络流量。"
        ],
        "items": [
          "云端使用是可选的：据 README，lilbee 仅在你设置云端服务商的 API 密钥时才联系它，此时发送给模型的只有你的问题和用于作答的片段。",
          "据官网，对话以纯文件形式保存，记忆功能为可选，默认关闭。",
          "MCP 服务器会向任何支持 MCP 的智能体提供来自你索引的带引用回答，因此请确认接入了哪些智能体、它们能就哪些文件提问。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee 与替代工具",
        "content": [
          "以下文档对话与检索工具同样收录于目录。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "lilbee",
            "适合场景": "想要把模型、索引、MCP 服务器和终端应用合在一个可执行文件里",
            "价格": "免费；MIT"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要内置向量库的桌面或 Docker 应用来做文档对话",
            "价格": "免费；MIT"
          },
          {
            "工具": "[PrivateGPT](/zh/power-local-llm/privategpt-review)",
            "适合场景": "想在本地模型服务器之上使用私有 RAG API",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Kotaemon](/zh/power-local-llm/kotaemon-review)",
            "适合场景": "想要一个就你的文档给出带引用回答的网页界面",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "lilbee 免费吗？",
            "a": "该软件以 MIT 许可开源，网站未标价。用你自己的 API 密钥接入的云端模型由其服务商计费。"
          },
          {
            "q": "它使用哪些模型？",
            "a": "README 没有指定默认模型；首次运行会打开可浏览 Hugging Face Hub 的模型目录，也可改为连接现有的 Ollama 或 LM Studio。"
          },
          {
            "q": "对重要数据来说足够稳定吗？",
            "a": "README 称其处于积极的测试阶段，命令和磁盘格式可能变化，因此请保留原始文件，并预期某些更新后需要重新索引；PromptQuorum 没有测试其稳定性。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "lilbee 适合习惯终端、想对自己的文件获得本地且带引用的回答，并需要为编程智能体提供 MCP 服务器的用户。",
          "请把它当作测试版：先阅读安装脚本、备份文件，预期各版本间格式会变化；PromptQuorum 没有测试回答质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[lilbee 官网](https://lilbee.sh) — 功能、平台、隐私说明",
          "[GitHub 仓库](https://github.com/tobocop2/lilbee) — README：安装、测试版状态、体积、许可证",
          "[GitHub 发布](https://github.com/tobocop2/lilbee/releases) — 2026年12月10日的 v0.6.90b694 和 2026年12月25日的 v0.6.900rc1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 内置向量库的桌面与 Docker 文档对话。",
          "[PrivateGPT](/zh/power-local-llm/privategpt-review) — 基于本地模型服务器的私有 RAG API。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "lilbee 리뷰: 모든 릴리스가 베타이며 형식이 바뀔 수 있습니다",
    "seoTitle": "lilbee: 모든 릴리스가 베타, 형식 변경 가능",
    "intro": "[lilbee](https://lilbee.sh)는 파일, 코드, 웹사이트를 색인하고 llama.cpp를 통해 내 컴퓨터에서 실행되는 모델로 인용과 함께 질문에 답하는 MIT 라이선스의 무료 로컬 지식 베이스입니다. README에 따르면 활발한 베타 단계로, 모든 릴리스가 프리릴리스이며 명령과 디스크상의 형식이 바뀔 수 있습니다. 이 리뷰는 웹사이트, README, GitHub 릴리스를 2026년 12월 25일에 확인한 내용에 근거하며 PromptQuorum은 lilbee를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "lilbee는 llama.cpp 모델로 인용과 함께 답하는 무료 MIT 로컬 지식 베이스입니다. 모든 릴리스가 베타이며 설치와 개인정보, 한계를 확인했습니다.",
    "twitterDescription": "lilbee: 인용과 함께 답하는 무료 로컬 지식 베이스. 모든 릴리스가 베타이며 형식이 바뀔 수 있습니다. 출처만 확인했고 테스트하지 않았습니다.",
    "audience": "로컬 모델로 자신의 파일에 질문하려 하며 설치 방법, 베타 상태, 다운로드 크기, 컴퓨터 밖으로 나가는 데이터를 알아야 하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lilbee review",
    "targetKeywords": [
      "lilbee review",
      "lilbee local rag",
      "lilbee mcp server",
      "local ai knowledge base",
      "chat with your files local llama.cpp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**lilbee는 llama.cpp를 통해 내 컴퓨터에서 실행되는 모델로 파일에 관한 질문에 인용과 함께 답하는 무료 MIT 로컬 지식 베이스입니다.** **README에 따르면 활발한 베타 단계로 모든 릴리스가 프리릴리스이며 형식이 바뀔 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "lilbee는 내 컴퓨터에서 완전히 실행됩니까?",
        "answer": "README에 따르면 그렇습니다. 모델은 lilbee가 포함한 llama.cpp로 실행되며 파일, 인덱스, 질문은 내 컴퓨터에 머뭅니다. 클라우드 제공업체는 API 키를 설정했을 때만 연결되며, 그때는 질문과 답변에 쓰인 발췌문이 해당 모델로 전송됩니다.",
        "bullets": [
          "MIT 라이선스이며 사이트에 가격 표기는 없고 텔레메트리와 계정이 없다고 합니다.",
          "확인한 최신 일반 릴리스: v0.6.90b694 (2026년 12월 10일). 2026년 12월 25일에 프리릴리스 v0.6.900rc1이 이어졌습니다.",
          "Apple Silicon의 macOS, x86_64의 Linux와 Windows."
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
        "label": "lilbee 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "lilbee 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "lilbee의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "lilbee는 파일과 웹사이트를 색인하고 출처를 인용해 관련 질문에 답하는 로컬 지식 베이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "실행 파일 하나를 설치하고 카탈로그에서 모델을 고른 뒤 파일을 지정하여 터미널 앱, 명령줄, MCP 서버, REST API, Python 라이브러리로 질문합니다."
          }
        ],
        "items": [
          "베타: 모든 릴리스가 프리릴리스이며 README에 따르면 디스크상의 형식이 베타 사이에 바뀔 수 있습니다.",
          "모델: 기본 모델이 없으며 첫 실행에서 카탈로그가 열립니다. 대신 Ollama나 LM Studio를 연결할 수도 있습니다.",
          "다운로드: README에 따르면 macOS 290 MB, Windows 304 MB, Linux 420 MB이며 모델은 포함되지 않습니다.",
          "텔레메트리: 사이트는 없다고 하며 계정도 필요 없다고 합니다. README에는 새 릴리스를 확인하는 GitHub 일일 조회가 있으며 끌 수 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "lilbee 설치 전에",
        "content": "**베타 소프트웨어로 보고 중요한 파일을 색인하기 전에 버전, 모델 다운로드, OCR 요구 사항을 확인하십시오.**",
        "items": [
          "베타 상태: [README](https://github.com/tobocop2/lilbee)에 따르면 lilbee는 활발한 베타 단계로 명령과 디스크상의 형식이 베타 사이에 바뀔 수 있고 PyPI의 모든 릴리스가 프리릴리스이므로 pip에는 --pre, uv에는 --prerelease=allow가 필요합니다.",
          "모델: README에는 기본 모델이 없으며 첫 실행에서 카탈로그가 열립니다. 설치된 모델이 없으면 자가 점검이 약 720 MB의 테스트 모델을 내려받습니다.",
          "다운로드 크기: README에 따르면 Metal·Vulkan 빌드는 macOS 290 MB, Windows 304 MB, Linux 420 MB이고, CUDA 빌드는 Windows 635 MB, Linux 1.22 GB, ROCm은 Linux 817 MB입니다. 모델은 별도입니다.",
          "스캔 파일: README에 따르면 스캔한 PDF와 이미지의 OCR에는 Tesseract 또는 비전 모델이 필요합니다.",
          "유지 관리: README에 따르면 프로젝트는 한 사람이 만들고 유지하며 미해결 이슈도 나열되어 있으므로, 빠르게 변하는 프로젝트를 소규모 인력이 맡고 있다고 생각하십시오."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 필요한 하드웨어는 실행하는 모델에 따라 다르며 README는 설치 가이드의 하드웨어 항목을 안내합니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "lilbee 받기",
        "content": [
          "**웹사이트의 한 줄 스크립트나 Homebrew, Scoop, Nix, Docker, npm, pip, uv로 lilbee를 설치합니다.** README는 macOS·Linux용 스크립트와 Windows용 PowerShell 버전을 제시하고, 이어서 자가 점검을 실행한 뒤 앱을 시작하라고 안내합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://lilbee.sh)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://github.com/tobocop2/lilbee/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/tobocop2/lilbee)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/tobocop2/lilbee)"
          }
        ],
        "note": "스크립트는 내려받기와 실행이 한 번에 이뤄지므로 실행 전에 읽어 보십시오. 사이트에서 별도의 개인정보 처리방침 페이지는 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "lilbee"
        ],
        "rows": [
          {
            "속성": "버전",
            "lilbee": "v0.6.90b694"
          },
          {
            "속성": "마지막 업데이트",
            "lilbee": "2026년 12월 10일 (릴리스 v0.6.90b694)"
          },
          {
            "속성": "라이선스",
            "lilbee": "MIT"
          },
          {
            "속성": "플랫폼",
            "lilbee": "macOS(Apple Silicon), Linux(x86_64), Windows(x86_64)"
          },
          {
            "속성": "가격",
            "lilbee": "무료. 가격 표기 없음"
          },
          {
            "속성": "개발사",
            "lilbee": "명시되지 않음(GitHub: tobocop2, 유지관리자 1명)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "lilbee의 기능",
        "content": [
          "**lilbee는 모델을 로컬에서 실행하고 파일, 코드, 크롤링한 웹사이트를 색인해 파일명과 줄을 밝히는 인용과 함께 질문에 답합니다.** 웹사이트는 이를 「하나의 실행 파일에 담은 로컬 AI 스택 전체」라 부르며 모델에는 llama.cpp, 벡터 색인에는 LanceDB를 쓴다고 합니다.",
          "터미널 앱, 명령줄, MCP 서버, REST API, Python 라이브러리로 쓸 수 있고 사이트는 Obsidian 플러그인도 언급합니다. README에 따르면 `lilbee launch`는 opencode, hermes, pi, claude를 로컬 모델로 시작합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**lilbee는 로컬 우선입니다. 모델은 내 컴퓨터에서 실행되고 클라우드 모델은 선택 사항입니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "런타임",
            "프로젝트 설명": "llama.cpp 내장, 벡터 색인은 LanceDB"
          },
          {
            "항목": "GPU 백엔드",
            "프로젝트 설명": "Metal, Vulkan, CUDA, ROCm 및 구형 프로세서용 CPU 빌드"
          },
          {
            "항목": "다른 모델 출처",
            "프로젝트 설명": "Hugging Face Hub 카탈로그, 기존 Ollama 또는 LM Studio, 내 키를 쓰는 클라우드 제공업체"
          },
          {
            "항목": "읽을 수 있는 소스",
            "프로젝트 설명": "150종 이상의 파일: 코드, PDF, 오피스 문서, 전자책, 스캔 이미지(OCR), 크롤링한 웹사이트"
          },
          {
            "항목": "인터페이스",
            "프로젝트 설명": "터미널 앱, CLI, MCP 서버, REST API, Python 라이브러리"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**웹사이트는 lilbee가 기본적으로 비공개라고 합니다. 파일, 인덱스, 질문이 내 컴퓨터에 머물며 텔레메트리도 계정도 없습니다.** README에는 새 릴리스가 있는지 하루에 한 번 GitHub에 묻고 `release_check_url`을 비우면 끌 수 있다고 적혀 있습니다. 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "클라우드 사용은 선택 사항입니다. README에 따르면 lilbee는 API 키를 설정했을 때만 클라우드 제공업체에 연결하며, 그때 모델로 가는 것은 질문과 답변에 쓰인 발췌문뿐입니다.",
          "웹사이트에 따르면 대화는 일반 파일로 저장되며 메모리 기능은 선택 사항이고 기본값은 꺼짐입니다.",
          "MCP 서버는 MCP를 지원하는 모든 에이전트에 색인 기반의 인용된 답변을 제공하므로, 어떤 에이전트를 연결하고 어떤 파일에 대해 질문할 수 있는지 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "lilbee와 대안 비교",
        "content": [
          "다음 문서 채팅·검색 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "lilbee",
            "이럴 때 선택": "모델, 색인, MCP 서버, 터미널 앱을 실행 파일 하나로 쓰고 싶을 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "벡터 저장소가 내장된 데스크톱 또는 Docker 앱으로 문서 채팅을 하고 싶을 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[PrivateGPT](/ko/power-local-llm/privategpt-review)",
            "이럴 때 선택": "로컬 모델 서버 위의 비공개 RAG API가 필요할 때",
            "가격": "무료; Apache 2.0"
          },
          {
            "도구": "[Kotaemon](/ko/power-local-llm/kotaemon-review)",
            "이럴 때 선택": "내 문서에 대해 인용과 함께 답하는 웹 인터페이스가 필요할 때",
            "가격": "무료; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "lilbee는 무료입니까?",
            "a": "소프트웨어는 MIT 라이선스 오픈소스이며 사이트에 가격 표기는 없습니다. 내 API 키로 연결한 클라우드 모델은 해당 제공업체가 요금을 청구합니다."
          },
          {
            "q": "어떤 모델을 사용합니까?",
            "a": "README에는 기본 모델이 없으며 첫 실행에서 Hugging Face Hub를 탐색할 수 있는 모델 카탈로그가 열립니다. 대신 기존 Ollama나 LM Studio를 연결할 수도 있습니다."
          },
          {
            "q": "중요한 데이터에 쓸 만큼 안정적입니까?",
            "a": "README는 활발한 베타 단계로 명령과 디스크상의 형식이 바뀔 수 있다고 하므로 원본 파일을 보관하고 일부 업데이트 뒤에는 다시 색인해야 할 수 있음을 염두에 두십시오. 안정성은 PromptQuorum이 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "lilbee는 터미널에 익숙하고 자신의 파일에 대해 로컬에서 인용된 답을 얻으려 하며 코딩 에이전트용 MCP 서버가 필요한 사용자에게 맞습니다.",
          "베타로 취급하십시오. 설치 스크립트를 읽고 파일을 백업하며 릴리스 사이에 형식이 바뀔 것을 예상하고, 답변 품질은 PromptQuorum이 테스트하지 않았음을 유념하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[lilbee 웹사이트](https://lilbee.sh) — 기능, 플랫폼, 개인정보 관련 설명",
          "[GitHub 저장소](https://github.com/tobocop2/lilbee) — README: 설치, 베타 상태, 크기, 라이선스",
          "[GitHub 릴리스](https://github.com/tobocop2/lilbee/releases) — 2026년 12월 10일 v0.6.90b694 및 2026년 12월 25일 v0.6.900rc1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 벡터 저장소가 내장된 데스크톱·Docker 문서 채팅.",
          "[PrivateGPT](/ko/power-local-llm/privategpt-review) — 로컬 모델 서버 위의 비공개 RAG API.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
