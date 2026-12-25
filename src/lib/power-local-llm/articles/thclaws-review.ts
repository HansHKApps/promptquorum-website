// thClaws Review: open-source agent harness (desktop, CLI, webapp)
// Slug: thclaws-review
// Sources (all read 2026-12-25, no hands-on testing): thclaws.ai (home, downloads, contact), github.com/thClaws/thClaws (README, release v0.161.0 of
// 2026-12-24, manual ch02/ch05/ch06, crates/core/src/config.rs + permissions.rs, .github/workflows/release.yml, SECURITY.md, open issues).
// HQ: no privacy policy or imprint found -> no flag. No prices. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "thClaws Runs Tools Without Asking Unless You Change It",
    "seoTitle": "thClaws Runs Tools Without Asking Unless You Change It",
    "intro": "thClaws is an open-source AI agent from ThaiGPT Co., Ltd. with a desktop window, a command line and a web mode, described on its [website](https://thclaws.ai). The version reviewed is 0.161.0, and its last update was on 24 December 2026. This review is based on the website, the repository and the manual, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "thClaws review: open-source AI agent for macOS, Windows and Linux. What its default permission mode allows, and how to run it with a local model.",
    "twitterDescription": "thClaws review: the agent runs tools automatically by default. Switch to ask mode before pointing it at files you care about.",
    "audience": "Developers who want an agent for code and documents and need to know what it may do on their machine.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "originalSource": "https://thclaws.ai/",
    "nugget": {
      "angle": "runs tools without asking by default",
      "fact": "The manual lists auto as the default permission mode, in which all tools run automatically, and the source code sets the permissions default to auto.",
      "sourceUrl": "https://thclaws.ai/manual/ch05-permissions.html",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "thClaws Review",
    "targetKeywords": [
      "thClaws review",
      "thclaws download",
      "thclaws ollama",
      "thclaws permissions",
      "thclaws agent",
      "thclaws local model",
      "thclaws open source"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws is a free agent that reads and edits files and runs shell commands for you.** **By default it does this without asking; type `/permissions ask` to get an approval prompt first.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does thClaws ask before it changes files or runs commands?",
        "answer": "Not by default. The manual names `auto` as the default mode, in which all tools run automatically. The `ask` mode prompts before edits, writes and shell commands.",
        "bullets": [
          "Works with local models through Ollama, LM Studio, llama.cpp or vLLM.",
          "Installers for macOS and Windows; archives for Linux.",
          "Dual licence: MIT or Apache-2.0."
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
        "label": "Before You Install thClaws",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is thClaws?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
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
            "text": "thClaws is an open-source agent harness written in Rust that runs on your own computer and works with cloud or local models."
          },
          {
            "type": "plain-terms",
            "text": "You give it a task in a chat window or terminal, and it can read files, edit them and run commands to finish it."
          }
        ],
        "items": [
          "Default permission mode: auto, so tools run without a prompt.",
          "Local models work, but cloud providers are supported too and you choose.",
          "Version 0.161.0, last update 24 December 2026.",
          "Developed by ThaiGPT Co., Ltd.; a commercial Enterprise offer exists."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install thClaws",
        "content": "**Set the permission mode before the first task, because the default lets the agent act without asking.**",
        "items": [
          "Not said up front: the [permissions manual](https://thclaws.ai/manual/ch05-permissions.html) and the [source code](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) set `auto` as the default, while the README speaks of approval on each change unless you opted into auto-approve.",
          "Guard rails: the manual says file tools stay inside the working folder, and the README says shell commands run inside an operating-system boundary by default.",
          "macOS: the [installation manual](https://thclaws.ai/manual/ch02-installation.html) says Gatekeeper may block the first start until you choose Open Anyway.",
          "Plans: the [provider manual](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) lists routes that run under a Claude or ChatGPT subscription; check that provider's terms before using one.",
          "Alternatives: [opencode](/power-local-llm/opencode-review), [goose](/power-local-llm/goose-review) or [Agent Zero](/power-local-llm/agent-zero-review)."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested thClaws."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is thClaws?",
        "content": [
          "**thClaws is one program with four faces:** a desktop app, an interactive terminal, a one-shot command and a browser mode that also offers OpenAI-compatible and Anthropic-compatible endpoints.",
          "The team works on it in public. The repository describes regular releases, contributions from outside the company and a commercial Enterprise offer for organisations built on the same code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "itemHeadings": true,
        "content": [
          "**Download the .dmg or .msi from the official site; Linux users unpack an archive.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): universal .dmg for Apple silicon and Intel"
          },
          {
            "Option": "Windows",
            "How to get it": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .msi for x64 and ARM64"
          },
          {
            "Option": "Linux",
            "How to get it": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): tar.gz for x86_64 and ARM64"
          },
          {
            "Option": "Docker",
            "How to get it": "image `thclaws/thclaws`"
          },
          {
            "Option": "Website",
            "How to get it": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "Option": "Source code",
            "How to get it": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "Option": "Price and licence",
            "How to get it": "Free, MIT or Apache-2.0; Enterprise is commercial"
          },
          {
            "Option": "Last update",
            "How to get it": "24 December 2026 (version 0.161.0)"
          }
        ],
        "note": "Version reviewed: 0.161.0. The manual lists macOS 12 or later and Windows 10 or later, and about 2 GB of free RAM for thClaws itself (manual pages headed v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**Beyond chat and code editing, the project lists these functions.**"
        ],
        "items": [
          "**Tools and plugins:** MCP servers, skills, plugins and hooks extend the agent without recompiling it.",
          "**Memory:** a persistent store and per-project knowledge bases kept as Markdown files.",
          "**Parallel work:** up to eight agents side by side in one workspace, each with its own folder and sessions.",
          "**Automation:** scheduled jobs, long-running goal loops and a plan mode with step-by-step approval.",
          "**Documents and browser:** reads and edits PDF, DOCX, PPTX and XLSX files and can drive a Chrome session."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**Where your text goes depends on the model you pick.** With Ollama or LM Studio the model runs on your machine; with a cloud provider the conversation and the files the agent reads go to that provider.",
          "For local use the installation manual suggests Gemma 4 26B or larger, about 20 GB of RAM or graphics memory, and warns that small models tend to fumble tool calls. API keys are stored in the system keychain or a `.env` file."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We found no privacy policy page for the software and did not inspect network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[opencode](/power-local-llm/opencode-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Terminal-first coding agent; thClaws adds a desktop app and document tools"
          },
          {
            "App": "[goose](/power-local-llm/goose-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent governed under the Linux Foundation, desktop and CLI"
          },
          {
            "App": "[Agent Zero](/power-local-llm/agent-zero-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Autonomous agent used from a web page or terminal"
          }
        ],
        "note": "Check current platforms and prices on each page; none was tested against thClaws."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "How do I switch the prompt on for good?",
            "a": "Type `/permissions ask` in a session, or start with `--permission-mode ask`. You can also list tools under `askTools` in the settings file so they always prompt."
          },
          {
            "q": "Can I block certain actions entirely?",
            "a": "Yes. The manual describes allow and deny lists and a personal rules file that applies in every mode; it calls them a guard against mistakes, not a security boundary."
          },
          {
            "q": "Can thClaws run with no internet connection?",
            "a": "The project says it can run entirely against a local Ollama model. Cloud providers, web search and updates need a connection."
          },
          {
            "q": "Where do I report a security problem?",
            "a": "Privately, through GitHub security advisories or the address in the project's SECURITY.md file."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "thClaws suits people who want one open-source agent with a desktop window and a terminal, and who are willing to set its permission mode first. Choose a narrower tool if you only need code completion, or if you want approval prompts without any setup."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — downloads and feature overview",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — features, providers and licence",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — default permission mode",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — shipped permission default",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — installers, requirements and unsigned warnings",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — local and cloud providers",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — release published on 24 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[opencode Review](/power-local-llm/opencode-review) — terminal coding agent.",
          "[goose Review](/power-local-llm/goose-review) — agent for code and workflows.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — autonomous agent with a web interface.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "thClaws führt Werkzeuge standardmäßig ohne Rückfrage aus",
    "seoTitle": "thClaws führt Werkzeuge standardmäßig ohne Rückfrage aus",
    "intro": "thClaws ist ein quelloffener KI-Agent der ThaiGPT Co., Ltd. mit Desktop-Fenster, Kommandozeile und Web-Modus, beschrieben auf der [Website](https://thclaws.ai). Besprochen wird Version 0.161.0, das letzte Update stammt vom 24. Dezember 2026. Grundlage sind Website, Repository und Handbuch, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "thClaws Review: quelloffener KI-Agent für macOS, Windows und Linux. Was der Standard-Berechtigungsmodus erlaubt und wie Sie ein lokales Modell nutzen.",
    "twitterDescription": "thClaws Review: Der Agent führt Werkzeuge standardmäßig automatisch aus. Stellen Sie auf den Modus ask um, bevor er wichtige Dateien bearbeitet.",
    "audience": "Entwickler, die einen Agenten für Code und Dokumente suchen und wissen wollen, was er auf ihrem Rechner darf.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thClaws Review",
    "targetKeywords": [
      "thclaws review",
      "thclaws download",
      "thclaws ollama",
      "thclaws berechtigungen",
      "thclaws agent",
      "thclaws lokales modell",
      "thclaws open source"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws ist ein kostenloser Agent, der für Sie Dateien liest und ändert und Shell-Befehle ausführt.** **Standardmäßig fragt er dabei nicht nach; mit `/permissions ask` erscheint vorher eine Freigabeabfrage.**",
    "quickAnswerTop": {
      "de": {
        "question": "Fragt thClaws, bevor es Dateien ändert oder Befehle ausführt?",
        "answer": "Standardmäßig nicht. Das Handbuch nennt `auto` als Standardmodus, in dem alle Werkzeuge automatisch laufen. Der Modus `ask` fragt vor Änderungen, Schreibzugriffen und Shell-Befehlen.",
        "bullets": [
          "Arbeitet mit lokalen Modellen über Ollama, LM Studio, llama.cpp oder vLLM.",
          "Installer für macOS und Windows, Archive für Linux.",
          "Doppellizenz: MIT oder Apache-2.0."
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
        "label": "Bevor Sie thClaws installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist thClaws?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Software kann",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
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
            "text": "thClaws ist ein in Rust geschriebenes, quelloffenes Agenten-Werkzeug, das auf Ihrem Rechner läuft und mit Cloud- oder lokalen Modellen arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben in einem Chatfenster oder Terminal eine Aufgabe, und der Agent kann dafür Dateien lesen, ändern und Befehle ausführen."
          }
        ],
        "items": [
          "Standard-Berechtigungsmodus: auto, Werkzeuge laufen ohne Abfrage.",
          "Lokale Modelle funktionieren; Cloud-Anbieter werden ebenfalls unterstützt, Sie wählen.",
          "Version 0.161.0, letztes Update 24. Dezember 2026.",
          "Entwickelt von ThaiGPT Co., Ltd.; es gibt ein kommerzielles Enterprise-Angebot."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie thClaws installieren",
        "content": "**Legen Sie den Berechtigungsmodus vor der ersten Aufgabe fest, denn voreingestellt darf der Agent ohne Rückfrage handeln.**",
        "items": [
          "Nicht auf den ersten Blick sichtbar: Das [Handbuch zu Berechtigungen](https://thclaws.ai/manual/ch05-permissions.html) und der [Quellcode](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) setzen `auto` als Standard, während die README von einer Freigabe bei jeder Änderung spricht, sofern man nicht die automatische Freigabe gewählt hat.",
          "Schutzmechanismen: Laut Handbuch bleiben die Dateiwerkzeuge im Arbeitsordner, laut README laufen Shell-Befehle standardmäßig innerhalb einer Grenze des Betriebssystems.",
          "macOS: Laut [Installationshandbuch](https://thclaws.ai/manual/ch02-installation.html) kann Gatekeeper den ersten Start blockieren, bis Sie „Trotzdem öffnen“ wählen.",
          "Abos: Das [Anbieter-Handbuch](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) nennt Zugänge, die über ein Claude- oder ChatGPT-Abonnement laufen; prüfen Sie vorher die Bedingungen des Anbieters.",
          "Alternativen: [opencode](/de/power-local-llm/opencode-review), [goose](/de/power-local-llm/goose-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review)."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat thClaws nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist thClaws?",
        "content": [
          "**thClaws ist ein Programm mit vier Oberflächen:** Desktop-App, interaktives Terminal, Einmal-Befehl und Browser-Modus, der auch OpenAI- und Anthropic-kompatible Endpunkte bereitstellt.",
          "Entwickelt wird öffentlich. Das Repository beschreibt regelmäßige Versionen, Beiträge von außerhalb des Unternehmens und ein kommerzielles Enterprise-Angebot für Organisationen auf derselben Codebasis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "itemHeadings": true,
        "content": [
          "**Laden Sie .dmg oder .msi von der offiziellen Seite; unter Linux entpacken Sie ein Archiv.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): universelle .dmg für Apple Silicon und Intel"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .msi für x64 und ARM64"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): tar.gz für x86_64 und ARM64"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "Image `thclaws/thclaws`"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "Option": "Preis und Lizenz",
            "So bekommen Sie es": "Kostenlos, MIT oder Apache-2.0; Enterprise kommerziell"
          },
          {
            "Option": "Letztes Update",
            "So bekommen Sie es": "24. Dezember 2026 (Version 0.161.0)"
          }
        ],
        "note": "Besprochene Version: 0.161.0. Das Handbuch nennt macOS 12 oder neuer und Windows 10 oder neuer sowie etwa 2 GB freien RAM für thClaws selbst (Handbuchseiten mit Stand v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Software kann",
        "content": [
          "**Über Chat und Code-Bearbeitung hinaus nennt das Projekt diese Funktionen.**"
        ],
        "items": [
          "**Werkzeuge und Plugins:** MCP-Server, Skills, Plugins und Hooks erweitern den Agenten ohne neues Kompilieren.",
          "**Gedächtnis:** ein dauerhafter Speicher und Wissensbasen je Projekt, abgelegt als Markdown-Dateien.",
          "**Parallelarbeit:** bis zu acht Agenten nebeneinander in einem Arbeitsbereich, jeder mit eigenem Ordner und eigenen Sitzungen.",
          "**Automatisierung:** geplante Aufgaben, lange laufende Ziel-Schleifen und ein Planmodus mit schrittweiser Freigabe.",
          "**Dokumente und Browser:** liest und bearbeitet PDF, DOCX, PPTX und XLSX und kann eine Chrome-Sitzung steuern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Wohin Ihr Text geht, hängt vom gewählten Modell ab.** Mit Ollama oder LM Studio läuft das Modell auf Ihrem Rechner; bei einem Cloud-Anbieter gehen Gespräch und gelesene Dateien an diesen Anbieter.",
          "Für den lokalen Betrieb empfiehlt das Installationshandbuch Gemma 4 26B oder größer, etwa 20 GB RAM oder Grafikspeicher, und warnt, dass kleine Modelle bei Werkzeugaufrufen oft scheitern. API-Schlüssel liegen im Schlüsselbund des Systems oder in einer `.env`-Datei."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Wir haben keine Datenschutzerklärung zur Software gefunden und den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[opencode](/de/power-local-llm/opencode-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Coding-Agent für das Terminal; thClaws ergänzt Desktop-App und Dokumentwerkzeuge"
          },
          {
            "App": "[goose](/de/power-local-llm/goose-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Agent unter dem Dach der Linux Foundation, Desktop und CLI"
          },
          {
            "App": "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Autonomer Agent für Webseite oder Terminal"
          }
        ],
        "note": "Prüfen Sie aktuelle Plattformen und Preise auf den jeweiligen Seiten; keine wurde gegen thClaws getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Wie aktiviere ich die Abfrage dauerhaft?",
            "a": "Geben Sie in einer Sitzung `/permissions ask` ein oder starten Sie mit `--permission-mode ask`. Unter `askTools` in der Einstellungsdatei genannte Werkzeuge fragen immer nach."
          },
          {
            "q": "Kann ich bestimmte Aktionen ganz sperren?",
            "a": "Ja. Das Handbuch beschreibt Erlauben- und Verbotslisten sowie eine persönliche Regeldatei, die in jedem Modus gilt; es nennt sie einen Schutz vor Fehlern, keine Sicherheitsgrenze."
          },
          {
            "q": "Läuft thClaws ohne Internet?",
            "a": "Laut Projekt kann es vollständig gegen ein lokales Ollama-Modell arbeiten. Cloud-Anbieter, Websuche und Updates brauchen eine Verbindung."
          },
          {
            "q": "Wo melde ich eine Sicherheitslücke?",
            "a": "Vertraulich über die GitHub Security Advisories oder die Adresse in der Datei SECURITY.md des Projekts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "thClaws passt zu Menschen, die einen quelloffenen Agenten mit Desktop-Fenster und Terminal wollen und den Berechtigungsmodus zuerst einstellen. Wer nur Code-Vervollständigung braucht oder Abfragen ohne jede Einrichtung erwartet, nimmt ein enger gefasstes Werkzeug."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — Downloads und Funktionsüberblick",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — Funktionen, Anbieter und Lizenz",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — Standard-Berechtigungsmodus",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — voreingestellter Wert im Code",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — Installer, Anforderungen und Warnhinweise",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — lokale und Cloud-Anbieter",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — Version vom 24. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[opencode Review](/de/power-local-llm/opencode-review) — Coding-Agent für das Terminal.",
          "[goose Review](/de/power-local-llm/goose-review) — Agent für Code und Abläufe.",
          "[Agent Zero Review](/de/power-local-llm/agent-zero-review) — autonomer Agent mit Weboberfläche.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "thClaws exécute ses outils sans vous demander par défaut",
    "seoTitle": "thClaws exécute ses outils sans vous demander par défaut",
    "intro": "thClaws est un agent d'IA open source de ThaiGPT Co., Ltd. avec une fenêtre de bureau, une ligne de commande et un mode web, présenté sur son [site](https://thclaws.ai). La version examinée est la 0.161.0, dont la dernière mise à jour date du 24 décembre 2026. Cet avis repose sur le site, le dépôt et le manuel, consultés le 25 décembre 2026 ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "Avis thClaws : agent d'IA open source pour macOS, Windows et Linux. Ce que permet son mode d'autorisation par défaut et comment utiliser un modèle local.",
    "twitterDescription": "Avis thClaws : l'agent lance ses outils automatiquement par défaut. Passez en mode ask avant de lui confier des fichiers importants.",
    "audience": "Les développeurs qui veulent un agent pour le code et les documents et savoir ce qu'il peut faire sur leur machine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis thClaws",
    "targetKeywords": [
      "avis thclaws",
      "thclaws télécharger",
      "thclaws ollama",
      "thclaws autorisations",
      "thclaws agent",
      "thclaws modèle local",
      "thclaws open source"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws est un agent gratuit qui lit et modifie des fichiers et lance des commandes à votre place.** **Par défaut il le fait sans demander ; tapez `/permissions ask` pour obtenir d'abord une demande d'accord.**",
    "quickAnswerTop": {
      "fr": {
        "question": "thClaws demande-t-il avant de modifier des fichiers ou de lancer des commandes ?",
        "answer": "Pas par défaut. Le manuel désigne `auto` comme mode par défaut, où tous les outils s'exécutent automatiquement. Le mode `ask` demande avant les modifications, écritures et commandes shell.",
        "bullets": [
          "Fonctionne avec des modèles locaux via Ollama, LM Studio, llama.cpp ou vLLM.",
          "Installateurs pour macOS et Windows, archives pour Linux.",
          "Double licence : MIT ou Apache-2.0."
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
        "label": "Avant d'installer thClaws",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que thClaws ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l'obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l'outil",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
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
            "text": "thClaws est un environnement d'agent open source écrit en Rust, qui tourne sur votre ordinateur avec des modèles cloud ou locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui confiez une tâche dans une fenêtre de discussion ou un terminal, et il peut lire, modifier des fichiers et lancer des commandes pour l'accomplir."
          }
        ],
        "items": [
          "Mode d'autorisation par défaut : auto, les outils tournent sans demande.",
          "Les modèles locaux fonctionnent ; des fournisseurs cloud sont aussi pris en charge, au choix.",
          "Version 0.161.0, dernière mise à jour le 24 décembre 2026.",
          "Développé par ThaiGPT Co., Ltd. ; une offre Enterprise commerciale existe."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer thClaws",
        "content": "**Réglez le mode d'autorisation avant la première tâche, car le réglage par défaut laisse l'agent agir sans demander.**",
        "items": [
          "Non dit d'emblée : le [manuel des autorisations](https://thclaws.ai/manual/ch05-permissions.html) et le [code source](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) fixent `auto` par défaut, alors que le README parle d'un accord à chaque modification sauf si vous avez choisi l'approbation automatique.",
          "Garde-fous : selon le manuel, les outils de fichiers restent dans le dossier de travail, et selon le README les commandes shell s'exécutent par défaut dans une limite imposée par le système.",
          "macOS : le [manuel d'installation](https://thclaws.ai/manual/ch02-installation.html) indique que Gatekeeper peut bloquer le premier lancement jusqu'à ce que vous choisissiez « Ouvrir quand même ».",
          "Abonnements : le [manuel des fournisseurs](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) cite des accès passant par un abonnement Claude ou ChatGPT ; vérifiez d'abord les conditions du fournisseur.",
          "Alternatives : [opencode](/fr/power-local-llm/opencode-review), [goose](/fr/power-local-llm/goose-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review)."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé thClaws."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que thClaws ?",
        "content": [
          "**thClaws est un seul programme à quatre visages :** application de bureau, terminal interactif, commande unique et mode navigateur, qui propose aussi des points d'accès compatibles OpenAI et Anthropic.",
          "Le développement est public. Le dépôt décrit des versions régulières, des contributions extérieures et une offre Enterprise commerciale pour les organisations, sur le même code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l'obtenir",
        "itemHeadings": true,
        "content": [
          "**Téléchargez le .dmg ou le .msi sur le site officiel ; sous Linux, décompressez une archive.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l'obtenir": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html) : .dmg universel pour Apple Silicon et Intel"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html) : .msi x64 et ARM64"
          },
          {
            "Option": "Linux",
            "Comment l'obtenir": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html) : tar.gz x86_64 et ARM64"
          },
          {
            "Option": "Docker",
            "Comment l'obtenir": "image `thclaws/thclaws`"
          },
          {
            "Option": "Site officiel",
            "Comment l'obtenir": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "Option": "Prix et licence",
            "Comment l'obtenir": "Gratuit, MIT ou Apache-2.0 ; Enterprise commerciale"
          },
          {
            "Option": "Dernière mise à jour",
            "Comment l'obtenir": "24 décembre 2026 (version 0.161.0)"
          }
        ],
        "note": "Version examinée : 0.161.0. Le manuel cite macOS 12 ou plus récent et Windows 10 ou plus récent, et environ 2 Go de RAM libre pour thClaws lui-même (pages du manuel datées v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l'outil",
        "content": [
          "**Au-delà de la discussion et du code, le projet annonce ces fonctions.**"
        ],
        "items": [
          "**Outils et extensions :** serveurs MCP, skills, plugins et hooks étendent l'agent sans recompilation.",
          "**Mémoire :** un stockage persistant et des bases de connaissances par projet, en fichiers Markdown.",
          "**Travail en parallèle :** jusqu'à huit agents côte à côte dans un espace de travail, chacun avec son dossier et ses sessions.",
          "**Automatisation :** tâches planifiées, boucles d'objectif longues et mode plan avec accord étape par étape.",
          "**Documents et navigateur :** lit et modifie PDF, DOCX, PPTX et XLSX et peut piloter une session Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**La destination de votre texte dépend du modèle choisi.** Avec Ollama ou LM Studio, le modèle tourne sur votre machine ; avec un fournisseur cloud, la conversation et les fichiers lus lui sont envoyés.",
          "En local, le manuel d'installation conseille Gemma 4 26B ou plus, soit environ 20 Go de RAM ou de mémoire graphique, et prévient que les petits modèles ratent souvent les appels d'outils. Les clés API vont dans le trousseau du système ou un fichier `.env`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n'avons trouvé aucune politique de confidentialité pour le logiciel et n'avons pas inspecté le trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[opencode](/fr/power-local-llm/opencode-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent de code pour le terminal ; thClaws ajoute une application et des outils de documents"
          },
          {
            "App": "[goose](/fr/power-local-llm/goose-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent placé sous la Linux Foundation, bureau et CLI"
          },
          {
            "App": "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent autonome, en page web ou terminal"
          }
        ],
        "note": "Vérifiez les plateformes et les prix actuels sur chaque page ; aucune n'a été testée face à thClaws."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Comment garder la demande d'accord ?",
            "a": "Tapez `/permissions ask` dans une session ou démarrez avec `--permission-mode ask`. Les outils listés sous `askTools` dans les réglages demandent toujours."
          },
          {
            "q": "Puis-je interdire certaines actions ?",
            "a": "Oui. Le manuel décrit des listes d'autorisation et d'interdiction et un fichier de règles personnelles valable dans tous les modes ; il y voit une protection contre les erreurs, pas une barrière de sécurité."
          },
          {
            "q": "thClaws peut-il fonctionner sans Internet ?",
            "a": "Selon le projet, il peut tourner entièrement avec un modèle Ollama local. Fournisseurs cloud, recherche web et mises à jour demandent une connexion."
          },
          {
            "q": "Où signaler une faille ?",
            "a": "En privé, via les avis de sécurité GitHub ou l'adresse indiquée dans le fichier SECURITY.md du projet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "thClaws convient à qui veut un agent open source avec fenêtre et terminal et accepte de régler d'abord le mode d'autorisation. Si vous n'avez besoin que de complétion de code, ou voulez des demandes d'accord sans réglage, choisissez un outil plus ciblé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — téléchargements et fonctions",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — fonctions, fournisseurs et licence",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — mode d'autorisation par défaut",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — valeur par défaut dans le code",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — installateurs, prérequis et avertissements",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — fournisseurs locaux et cloud",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — version publiée le 24 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis opencode](/fr/power-local-llm/opencode-review) — agent de code en terminal.",
          "[Avis goose](/fr/power-local-llm/goose-review) — agent pour le code et les processus.",
          "[Avis Agent Zero](/fr/power-local-llm/agent-zero-review) — agent autonome avec interface web.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "thClaws ejecuta herramientas sin preguntar por defecto",
    "seoTitle": "thClaws ejecuta herramientas sin preguntar por defecto",
    "intro": "thClaws es un agente de IA de código abierto de ThaiGPT Co., Ltd. con ventana de escritorio, línea de comandos y modo web, descrito en su [sitio](https://thclaws.ai). La versión reseñada es la 0.161.0 y su última actualización es del 24 de diciembre de 2026. La reseña se basa en el sitio, el repositorio y el manual, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Reseña de thClaws: agente de IA de código abierto para macOS, Windows y Linux. Qué permite su modo de permisos por defecto y cómo usar un modelo local.",
    "twitterDescription": "Reseña de thClaws: el agente ejecuta herramientas automáticamente por defecto. Cambia al modo ask antes de dejarle archivos importantes.",
    "audience": "Desarrolladores que quieren un agente para código y documentos y saber qué puede hacer en su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de thClaws",
    "targetKeywords": [
      "reseña thclaws",
      "thclaws descargar",
      "thclaws ollama",
      "thclaws permisos",
      "thclaws agente",
      "thclaws modelo local",
      "thclaws código abierto"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws es un agente gratuito que lee y edita archivos y ejecuta comandos por ti.** **Por defecto lo hace sin preguntar; escribe `/permissions ask` para que antes pida aprobación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Pide thClaws permiso antes de cambiar archivos o ejecutar comandos?",
        "answer": "Por defecto no. El manual indica `auto` como modo predeterminado, en el que todas las herramientas se ejecutan solas. El modo `ask` pregunta antes de editar, escribir o lanzar comandos.",
        "bullets": [
          "Funciona con modelos locales mediante Ollama, LM Studio, llama.cpp o vLLM.",
          "Instaladores para macOS y Windows; archivos comprimidos para Linux.",
          "Licencia doble: MIT o Apache-2.0."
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
        "label": "Antes de instalar thClaws",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es thClaws?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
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
            "text": "thClaws es un entorno de agente de código abierto escrito en Rust que corre en tu equipo con modelos en la nube o locales."
          },
          {
            "type": "plain-terms",
            "text": "Le das una tarea en una ventana de chat o en la terminal y puede leer y editar archivos y ejecutar comandos para terminarla."
          }
        ],
        "items": [
          "Modo de permisos por defecto: auto, las herramientas corren sin aviso.",
          "Funcionan los modelos locales; también hay proveedores en la nube, tú eliges.",
          "Versión 0.161.0, última actualización el 24 de diciembre de 2026.",
          "Lo desarrolla ThaiGPT Co., Ltd.; existe una oferta Enterprise comercial."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar thClaws",
        "content": "**Fija el modo de permisos antes de la primera tarea, porque el ajuste inicial deja actuar al agente sin preguntar.**",
        "items": [
          "Lo que no se ve de entrada: el [manual de permisos](https://thclaws.ai/manual/ch05-permissions.html) y el [código fuente](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) fijan `auto` como predeterminado, mientras el README habla de aprobar cada cambio salvo que hayas activado la aprobación automática.",
          "Protecciones: según el manual, las herramientas de archivos no salen de la carpeta de trabajo, y según el README los comandos se ejecutan por defecto dentro de un límite del sistema operativo.",
          "macOS: el [manual de instalación](https://thclaws.ai/manual/ch02-installation.html) avisa de que Gatekeeper puede bloquear el primer inicio hasta que elijas «Abrir de todos modos».",
          "Suscripciones: el [manual de proveedores](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) incluye vías que usan una suscripción de Claude o ChatGPT; revisa antes las condiciones del proveedor.",
          "Alternativas: [opencode](/es/power-local-llm/opencode-review), [goose](/es/power-local-llm/goose-review) o [Agent Zero](/es/power-local-llm/agent-zero-review)."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado thClaws."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es thClaws?",
        "content": [
          "**thClaws es un solo programa con cuatro caras:** aplicación de escritorio, terminal interactiva, orden única y modo navegador, que además ofrece puntos de acceso compatibles con OpenAI y Anthropic.",
          "Se desarrolla en público. El repositorio describe versiones frecuentes, aportaciones externas y una oferta Enterprise comercial para organizaciones sobre el mismo código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "itemHeadings": true,
        "content": [
          "**Descarga el .dmg o el .msi del sitio oficial; en Linux se descomprime un archivo.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .dmg universal para Apple Silicon e Intel"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .msi para x64 y ARM64"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): tar.gz para x86_64 y ARM64"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "imagen `thclaws/thclaws`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "Opción": "Precio y licencia",
            "Cómo obtenerlo": "Gratis, MIT o Apache-2.0; Enterprise comercial"
          },
          {
            "Opción": "Última actualización",
            "Cómo obtenerlo": "24 de diciembre de 2026 (versión 0.161.0)"
          }
        ],
        "note": "Versión reseñada: 0.161.0. El manual pide macOS 12 o posterior y Windows 10 o posterior, y unos 2 GB de RAM libres para thClaws (las páginas del manual indican v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Además de chatear y editar código, el proyecto enumera estas funciones.**"
        ],
        "items": [
          "**Herramientas y extensiones:** servidores MCP, skills, plugins y hooks amplían el agente sin recompilar.",
          "**Memoria:** almacenamiento persistente y bases de conocimiento por proyecto en archivos Markdown.",
          "**Trabajo en paralelo:** hasta ocho agentes en un mismo espacio, cada uno con su carpeta y sus sesiones.",
          "**Automatización:** tareas programadas, bucles de objetivos y un modo plan con aprobación paso a paso.",
          "**Documentos y navegador:** lee y edita PDF, DOCX, PPTX y XLSX y puede manejar una sesión de Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**El destino de tu texto depende del modelo elegido.** Con Ollama o LM Studio el modelo corre en tu equipo; con un proveedor en la nube, la conversación y los archivos leídos se le envían.",
          "Para uso local, el manual de instalación sugiere Gemma 4 26B o mayor, unos 20 GB de RAM o memoria gráfica, y advierte que los modelos pequeños suelen fallar al llamar herramientas. Las claves API van al llavero del sistema o a un archivo `.env`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No encontramos política de privacidad del programa ni inspeccionamos el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[opencode](/es/power-local-llm/opencode-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente de código para terminal; thClaws añade escritorio y herramientas de documentos"
          },
          {
            "App": "[goose](/es/power-local-llm/goose-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Agente bajo la Linux Foundation, escritorio y CLI"
          },
          {
            "App": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente autónomo, en web o terminal"
          }
        ],
        "note": "Comprueba las plataformas y precios actuales en cada página; ninguna se ha probado frente a thClaws."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cómo dejo activada la confirmación?",
            "a": "Escribe `/permissions ask` en una sesión o arranca con `--permission-mode ask`. Las herramientas anotadas en `askTools` dentro de los ajustes preguntan siempre."
          },
          {
            "q": "¿Puedo bloquear ciertas acciones?",
            "a": "Sí. El manual describe listas de permitir y denegar y un archivo de reglas personales válido en todos los modos; lo presenta como protección contra errores, no como barrera de seguridad."
          },
          {
            "q": "¿Funciona thClaws sin Internet?",
            "a": "Según el proyecto, puede funcionar por completo con un modelo local de Ollama. Los proveedores en la nube, la búsqueda web y las actualizaciones requieren conexión."
          },
          {
            "q": "¿Dónde informo de un fallo de seguridad?",
            "a": "En privado, mediante los avisos de seguridad de GitHub o la dirección del archivo SECURITY.md del proyecto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "thClaws encaja con quien quiere un agente abierto con ventana y terminal y está dispuesto a ajustar primero los permisos. Si solo necesitas autocompletado de código, o quieres confirmaciones sin configurar nada, elige una herramienta más concreta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — descargas y funciones",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — funciones, proveedores y licencia",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — modo de permisos predeterminado",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — valor predeterminado en el código",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — instaladores, requisitos y avisos",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — proveedores locales y en la nube",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — versión publicada el 24 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de opencode](/es/power-local-llm/opencode-review) — agente de código en terminal.",
          "[Reseña de goose](/es/power-local-llm/goose-review) — agente para código y flujos.",
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — agente autónomo con interfaz web.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "thClaws executa ferramentas sem perguntar por padrão",
    "seoTitle": "thClaws executa ferramentas sem perguntar por padrão",
    "intro": "O thClaws é um agente de IA de código aberto da ThaiGPT Co., Ltd. com janela de desktop, linha de comando e modo web, descrito no [site](https://thclaws.ai). A versão analisada é a 0.161.0, e a última atualização foi em 24 de dezembro de 2026. A análise se baseia no site, no repositório e no manual, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do thClaws: agente de IA de código aberto para macOS, Windows e Linux. O que o modo de permissão padrão permite e como usar um modelo local.",
    "twitterDescription": "Análise do thClaws: o agente executa ferramentas automaticamente por padrão. Mude para o modo ask antes de entregar arquivos importantes.",
    "audience": "Desenvolvedores que querem um agente para código e documentos e saber o que ele pode fazer no computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do thClaws",
    "targetKeywords": [
      "thclaws análise",
      "thclaws baixar",
      "thclaws ollama",
      "thclaws permissões",
      "thclaws agente",
      "thclaws modelo local",
      "thclaws código aberto"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**O thClaws é um agente gratuito que lê e edita arquivos e roda comandos para você.** **Por padrão ele faz isso sem perguntar; digite `/permissions ask` para aprovar antes.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O thClaws pede permissão antes de alterar arquivos ou rodar comandos?",
        "answer": "Por padrão, não. O manual aponta `auto` como modo padrão, em que todas as ferramentas rodam sozinhas. O modo `ask` pergunta antes de edições, gravações e comandos de shell.",
        "bullets": [
          "Funciona com modelos locais via Ollama, LM Studio, llama.cpp ou vLLM.",
          "Instaladores para macOS e Windows; arquivos compactados para Linux.",
          "Licença dupla: MIT ou Apache-2.0."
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
        "label": "Antes de instalar o thClaws",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o thClaws?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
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
        "label": "Leitura relacionada",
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
            "text": "O thClaws é um ambiente de agente de código aberto escrito em Rust que roda no seu computador com modelos em nuvem ou locais."
          },
          {
            "type": "plain-terms",
            "text": "Você passa uma tarefa numa janela de chat ou no terminal, e ele pode ler, editar arquivos e rodar comandos para concluí-la."
          }
        ],
        "items": [
          "Modo de permissão padrão: auto, as ferramentas rodam sem aviso.",
          "Modelos locais funcionam; há também provedores em nuvem, você escolhe.",
          "Versão 0.161.0, última atualização em 24 de dezembro de 2026.",
          "Desenvolvido pela ThaiGPT Co., Ltd.; existe uma oferta Enterprise comercial."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o thClaws",
        "content": "**Defina o modo de permissão antes da primeira tarefa, porque o padrão deixa o agente agir sem perguntar.**",
        "items": [
          "O que não aparece de cara: o [manual de permissões](https://thclaws.ai/manual/ch05-permissions.html) e o [código-fonte](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) definem `auto` como padrão, enquanto o README fala em aprovar cada mudança, a menos que você tenha optado pela aprovação automática.",
          "Proteções: segundo o manual, as ferramentas de arquivo ficam dentro da pasta de trabalho, e segundo o README os comandos rodam por padrão dentro de um limite do sistema operacional.",
          "macOS: o [manual de instalação](https://thclaws.ai/manual/ch02-installation.html) avisa que o Gatekeeper pode bloquear a primeira abertura até você escolher “Abrir mesmo assim”.",
          "Assinaturas: o [manual de provedores](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) lista caminhos que usam uma assinatura do Claude ou do ChatGPT; confira antes os termos do provedor.",
          "Alternativas: [opencode](/pt/power-local-llm/opencode-review), [goose](/pt/power-local-llm/goose-review) ou [Agent Zero](/pt/power-local-llm/agent-zero-review)."
        ],
        "note": "Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o thClaws."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o thClaws?",
        "content": [
          "**O thClaws é um programa com quatro faces:** aplicativo de desktop, terminal interativo, comando único e modo navegador, que também oferece endpoints compatíveis com OpenAI e Anthropic.",
          "O desenvolvimento é público. O repositório descreve versões frequentes, contribuições externas e uma oferta Enterprise comercial para organizações sobre o mesmo código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "itemHeadings": true,
        "content": [
          "**Baixe o .dmg ou o .msi no site oficial; no Linux, descompacte um arquivo.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .dmg universal para Apple Silicon e Intel"
          },
          {
            "Opção": "Windows",
            "Como obter": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): .msi para x64 e ARM64"
          },
          {
            "Opção": "Linux",
            "Como obter": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): tar.gz para x86_64 e ARM64"
          },
          {
            "Opção": "Docker",
            "Como obter": "imagem `thclaws/thclaws`"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "Opção": "Preço e licença",
            "Como obter": "Grátis, MIT ou Apache-2.0; Enterprise comercial"
          },
          {
            "Opção": "Última atualização",
            "Como obter": "24 de dezembro de 2026 (versão 0.161.0)"
          }
        ],
        "note": "Versão analisada: 0.161.0. O manual cita macOS 12 ou superior e Windows 10 ou superior, e cerca de 2 GB de RAM livres para o próprio thClaws (páginas do manual marcadas v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Além de conversar e editar código, o projeto lista estas funções.**"
        ],
        "items": [
          "**Ferramentas e plugins:** servidores MCP, skills, plugins e hooks ampliam o agente sem recompilar.",
          "**Memória:** armazenamento persistente e bases de conhecimento por projeto em arquivos Markdown.",
          "**Trabalho paralelo:** até oito agentes lado a lado, cada um com sua pasta e suas sessões.",
          "**Automação:** tarefas agendadas, ciclos longos de objetivo e um modo de plano com aprovação por etapa.",
          "**Documentos e navegador:** lê e edita PDF, DOCX, PPTX e XLSX e pode controlar uma sessão do Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**O destino do seu texto depende do modelo escolhido.** Com Ollama ou LM Studio o modelo roda na sua máquina; com um provedor em nuvem, a conversa e os arquivos lidos vão para ele.",
          "Para uso local, o manual de instalação sugere Gemma 4 26B ou maior, cerca de 20 GB de RAM ou memória de vídeo, e alerta que modelos pequenos costumam errar chamadas de ferramentas. As chaves de API ficam no chaveiro do sistema ou num arquivo `.env`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não encontramos política de privacidade do software nem inspecionamos o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[opencode](/pt/power-local-llm/opencode-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente de código para terminal; o thClaws soma desktop e ferramentas de documentos"
          },
          {
            "App": "[goose](/pt/power-local-llm/goose-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente sob a Linux Foundation, desktop e CLI"
          },
          {
            "App": "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo, em página web ou terminal"
          }
        ],
        "note": "Confira plataformas e preços atuais em cada página; nenhuma foi testada contra o thClaws."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Como deixo a confirmação sempre ligada?",
            "a": "Digite `/permissions ask` numa sessão ou inicie com `--permission-mode ask`. Ferramentas listadas em `askTools` nas configurações sempre perguntam."
          },
          {
            "q": "Posso bloquear certas ações?",
            "a": "Sim. O manual descreve listas de permitir e negar e um arquivo de regras pessoais válido em todos os modos; ele o chama de proteção contra erros, não de barreira de segurança."
          },
          {
            "q": "O thClaws funciona sem internet?",
            "a": "Segundo o projeto, ele pode rodar inteiramente com um modelo local do Ollama. Provedores em nuvem, busca na web e atualizações precisam de conexão."
          },
          {
            "q": "Onde relato uma falha de segurança?",
            "a": "Em privado, pelos avisos de segurança do GitHub ou pelo endereço no arquivo SECURITY.md do projeto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O thClaws serve a quem quer um agente aberto com janela e terminal e topa configurar as permissões antes. Se você só precisa de autocompletar código, ou quer confirmações sem ajustar nada, escolha uma ferramenta mais específica."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — downloads e visão das funções",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — funções, provedores e licença",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — modo de permissão padrão",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — valor padrão no código",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — instaladores, requisitos e avisos",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — provedores locais e em nuvem",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — versão publicada em 24 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do opencode](/pt/power-local-llm/opencode-review) — agente de código no terminal.",
          "[Análise do goose](/pt/power-local-llm/goose-review) — agente para código e fluxos.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — agente autônomo com interface web.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "thClawsは初期設定で確認なしにツールを実行",
    "seoTitle": "thClawsは初期設定で確認なしにツールを実行",
    "intro": "thClawsは、ThaiGPT Co., Ltd.が公開するオープンソースのAIエージェントで、デスクトップ画面、コマンドライン、Webモードを備えます（[公式サイト](https://thclaws.ai)）。対象バージョンは0.161.0、最終更新は2026年12月24日です。本稿は公式サイト、リポジトリ、マニュアルを2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "thClawsレビュー。macOS・Windows・Linux向けのオープンソースAIエージェントです。初期の権限モードで何が許されるか、ローカルモデルでの使い方を解説します。",
    "twitterDescription": "thClawsは初期設定でツールを自動実行します。大事なファイルを任せる前にaskモードへ切り替えてください。",
    "audience": "コードや文書向けのエージェントを探し、自分のPCで何ができるのかを知りたい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thClawsレビュー",
    "targetKeywords": [
      "thClaws レビュー",
      "thClaws ダウンロード",
      "thClaws Ollama",
      "thClaws 権限",
      "thClaws エージェント",
      "thClaws ローカルモデル",
      "thClaws オープンソース"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClawsは、ファイルの読み書きやシェルコマンドの実行を代行する無料のエージェントです。** **初期設定では確認を求めません。`/permissions ask`と入力すると、実行前に承認を求めるようになります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "thClawsはファイル変更やコマンド実行の前に確認しますか。",
        "answer": "初期設定ではしません。マニュアルは既定モードを`auto`とし、すべてのツールが自動で実行されると説明しています。`ask`モードでは編集、書き込み、シェルコマンドの前に確認します。",
        "bullets": [
          "Ollama、LM Studio、llama.cpp、vLLM経由でローカルモデルを利用できます。",
          "macOSとWindowsはインストーラー、Linuxはアーカイブです。",
          "MITまたはApache-2.0のデュアルライセンスです。"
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
        "label": "thClawsを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "thClawsとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "thClawsはRust製のオープンソース・エージェント基盤で、自分のPC上で動き、クラウドまたはローカルのモデルを使います。"
          },
          {
            "type": "plain-terms",
            "text": "チャット画面や端末で作業を頼むと、ファイルを読んで書き換え、コマンドを実行して仕上げます。"
          }
        ],
        "items": [
          "既定の権限モードはautoで、確認なしにツールが動きます。",
          "ローカルモデルに対応し、クラウドも選べます。",
          "バージョン0.161.0、最終更新は2026年12月24日です。",
          "開発元はThaiGPT Co., Ltd.で、商用のEnterprise向け提供があります。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "thClawsを導入する前に",
        "content": "**初期設定ではエージェントが確認せずに動くため、最初の作業の前に権限モードを決めてください。**",
        "items": [
          "見落としやすい点：[権限のマニュアル](https://thclaws.ai/manual/ch05-permissions.html)と[ソースコード](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs)は`auto`を既定としています。一方READMEは、自動承認を選ばない限り変更のたびに承認すると説明しています。",
          "安全策：マニュアルによるとファイル系ツールは作業フォルダー内に限られ、READMEによるとシェルコマンドは既定でOSの境界内で実行されます。",
          "macOS：[インストールマニュアル](https://thclaws.ai/manual/ch02-installation.html)は、初回起動がGatekeeperに止められる場合があり、「このまま開く」を選ぶと説明しています。",
          "サブスクリプション：[プロバイダーのマニュアル](https://thclaws.ai/manual/ch06-providers-models-api-keys.html)にはClaudeやChatGPTの契約を使う経路があります。利用前に各社の規約を確認してください。",
          "代替：[opencode](/ja/power-local-llm/opencode-review)、[goose](/ja/power-local-llm/goose-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはthClawsをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "thClawsとは",
        "content": [
          "**thClawsは1つのプログラムに4つの顔があります。** デスクトップアプリ、対話型ターミナル、1回実行コマンド、ブラウザーモードです。ブラウザーモードはOpenAI互換とAnthropic互換のエンドポイントも提供します。",
          "開発は公開の場で進んでいます。リポジトリは定期的なリリースと社外からの貢献、同じコードを使う組織向けの商用Enterprise提供を説明しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "itemHeadings": true,
        "content": [
          "**公式サイトから.dmgか.msiを入手します。Linuxはアーカイブを展開します。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手先・内容": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：Apple SiliconとIntel共通の.dmg"
          },
          {
            "項目": "Windows",
            "入手先・内容": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：x64とARM64の.msi"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：x86_64とARM64のtar.gz"
          },
          {
            "項目": "Docker",
            "入手先・内容": "イメージ`thclaws/thclaws`"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "項目": "価格とライセンス",
            "入手先・内容": "無料（MITまたはApache-2.0）。Enterpriseは商用"
          },
          {
            "項目": "最終更新",
            "入手先・内容": "2026年12月24日（バージョン0.161.0）"
          }
        ],
        "note": "対象バージョン：0.161.0。マニュアルはmacOS 12以降、Windows 10以降、thClaws本体用に約2 GBの空きRAMを挙げています（マニュアルの表記はv0.8.4）。"
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**チャットとコード編集のほかに、次の機能が挙げられています。**"
        ],
        "items": [
          "**ツールと拡張：** MCPサーバー、スキル、プラグイン、フックで再コンパイルせずに拡張できます。",
          "**記憶：** 永続ストアとプロジェクトごとのナレッジベースをMarkdownで保存します。",
          "**並行作業：** 1つのワークスペースで最大8体のエージェントが、それぞれのフォルダーとセッションで動きます。",
          "**自動化：** 定期実行ジョブ、長時間の目標ループ、手順ごとに承認するプランモードがあります。",
          "**文書とブラウザー：** PDF、DOCX、PPTX、XLSXを読み書きし、Chromeも操作できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**テキストの送信先は選ぶモデルで決まります。** OllamaやLM Studioならモデルは手元で動き、クラウドなら会話と読み込んだファイルが事業者に送られます。",
          "ローカル利用では、インストールマニュアルがGemma 4 26B以上（約20 GBのRAMまたはVRAM）を勧め、小さいモデルはツール呼び出しに失敗しがちだと注意しています。APIキーはOSのキーチェーンか`.env`に保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本ソフトのプライバシーポリシーは見つからず、通信内容も調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[opencode](/ja/power-local-llm/opencode-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "端末中心のコーディングエージェント。thClawsはデスクトップと文書ツールを加えています"
          },
          {
            "アプリ": "[goose](/ja/power-local-llm/goose-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "Linux Foundation傘下のエージェントで、デスクトップとCLI対応"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Webや端末から使う自律エージェント"
          }
        ],
        "note": "最新の対応環境と価格は各ページでご確認ください。thClawsとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "確認を常に有効にするには。",
            "a": "セッションで`/permissions ask`と入力するか、`--permission-mode ask`で起動します。設定ファイルの`askTools`に書いたツールは必ず確認します。"
          },
          {
            "q": "特定の操作を禁止できますか。",
            "a": "できます。マニュアルは許可と拒否のリスト、全モードで効く個人ルールファイルを説明しており、誤操作への備えであってセキュリティ境界ではないとしています。"
          },
          {
            "q": "インターネットなしで使えますか。",
            "a": "プロジェクトは、ローカルのOllamaモデルだけで動作できるとしています。クラウド、Web検索、更新には接続が必要です。"
          },
          {
            "q": "脆弱性はどこに報告しますか。",
            "a": "GitHubのセキュリティアドバイザリか、SECURITY.mdに記載の宛先へ非公開で連絡します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "thClawsは、画面と端末の両方で使えるオープンなエージェントを求め、先に権限モードを設定できる人に向きます。コード補完だけでよい人や、設定なしで確認がほしい人は、用途を絞ったツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — ダウンロードと機能概要",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — 機能、対応プロバイダー、ライセンス",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — 既定の権限モード",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — コード上の既定値",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — インストーラー、要件、未署名の警告",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — ローカルとクラウドのプロバイダー",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — 2026年12月24日公開の版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[opencodeレビュー](/ja/power-local-llm/opencode-review) — 端末向けコーディングエージェント。",
          "[gooseレビュー](/ja/power-local-llm/goose-review) — コードと作業の自動化エージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Web画面を持つ自律エージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    "title": "thClaws 智能体默认不经询问就直接运行工具",
    "seoTitle": "thClaws 智能体默认不经询问就直接运行工具",
    "intro": "thClaws 是 ThaiGPT Co., Ltd. 发布的开源 AI 智能体，提供桌面窗口、命令行和网页模式，见其[官网](https://thclaws.ai)。本文针对 0.161.0 版，最近一次更新为2026年12月24日。内容依据2026年12月25日查阅的官网、代码仓库和手册；PromptQuorum 未安装或测试过它。",
    "metaDescription": "thClaws 评测介绍：支持 macOS、Windows 和 Linux 的开源 AI 智能体。了解默认权限模式允许它做什么、如何切换到每次询问的模式，以及怎样搭配本地模型使用。",
    "twitterDescription": "thClaws 默认自动运行工具。让它处理重要文件前，请先切换到 ask 模式。",
    "audience": "想用智能体处理代码和文档、并想知道它能在自己电脑上做什么的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thClaws 评测介绍",
    "targetKeywords": [
      "thClaws 评测",
      "thClaws 下载",
      "thClaws Ollama",
      "thClaws 权限",
      "thClaws 智能体",
      "thClaws 本地模型",
      "thClaws 开源"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws 是一款免费智能体，可以替你读写文件、执行 shell 命令。** **默认情况下它不会询问；输入 `/permissions ask` 后，执行前会先请你批准。**",
    "quickAnswerTop": {
      "zh": {
        "question": "thClaws 在改文件或运行命令前会询问吗？",
        "answer": "默认不会。手册说明默认模式是 `auto`，所有工具自动执行。`ask` 模式会在编辑、写入和执行命令前提示确认。",
        "bullets": [
          "可通过 Ollama、LM Studio、llama.cpp 或 vLLM 使用本地模型。",
          "macOS 和 Windows 有安装包，Linux 提供压缩包。",
          "MIT 或 Apache-2.0 双许可证。"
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
        "label": "安装 thClaws 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "thClaws 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与权限",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "thClaws 是用 Rust 编写的开源智能体框架，运行在你自己的电脑上，可连接云端或本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "你在聊天窗口或终端里交代任务，它会读取、修改文件并运行命令来完成。"
          }
        ],
        "items": [
          "默认权限模式为 auto，工具不经确认直接运行。",
          "支持本地模型，也支持云端服务商，由你选择。",
          "版本 0.161.0，最近更新为2026年12月24日。",
          "由 ThaiGPT Co., Ltd. 开发，另有面向企业的商业方案。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 thClaws 之前",
        "content": "**默认设置允许智能体不经询问就行动，因此请在第一个任务之前设定权限模式。**",
        "items": [
          "容易忽略的一点：[权限手册](https://thclaws.ai/manual/ch05-permissions.html)和[源代码](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs)都把 `auto` 设为默认；而 README 的说法是，除非你选择了自动批准，否则每次改动都需要批准。",
          "防护措施：手册称文件工具只能在工作目录内操作，README 称 shell 命令默认在操作系统级边界内运行。",
          "macOS：[安装手册](https://thclaws.ai/manual/ch02-installation.html)提示首次启动可能被 Gatekeeper 拦截，需要选择“仍要打开”。",
          "订阅账号：[服务商手册](https://thclaws.ai/manual/ch06-providers-models-api-keys.html)列出了借用 Claude 或 ChatGPT 订阅的接入方式，使用前请查看该服务商的条款。",
          "替代方案：[opencode](/zh/power-local-llm/opencode-review)、[goose](/zh/power-local-llm/goose-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum 未安装或测试过 thClaws。"
      },
      "overview": {
        "id": "what-is",
        "title": "thClaws 是什么？",
        "content": [
          "**thClaws 是一个程序、四种用法：** 桌面应用、交互式终端、单次命令和浏览器模式；浏览器模式还提供兼容 OpenAI 和 Anthropic 的接口。",
          "项目公开开发。仓库介绍了定期发版、公司外部的贡献者，以及基于同一代码、面向组织的商业 Enterprise 方案。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "itemHeadings": true,
        "content": [
          "**从官网下载 .dmg 或 .msi；Linux 解压压缩包即可。**"
        ],
        "columns": [
          "项目",
          "获取方式与说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式与说明": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：Apple 芯片与 Intel 通用 .dmg"
          },
          {
            "项目": "Windows",
            "获取方式与说明": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：x64 与 ARM64 的 .msi"
          },
          {
            "项目": "Linux",
            "获取方式与说明": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html)：x86_64 与 ARM64 的 tar.gz"
          },
          {
            "项目": "Docker",
            "获取方式与说明": "镜像 `thclaws/thclaws`"
          },
          {
            "项目": "官方网站",
            "获取方式与说明": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "项目": "源代码",
            "获取方式与说明": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "项目": "价格与许可证",
            "获取方式与说明": "免费（MIT 或 Apache-2.0），Enterprise 为商业方案"
          },
          {
            "项目": "最近更新",
            "获取方式与说明": "2026年12月24日（版本 0.161.0）"
          }
        ],
        "note": "本文版本：0.161.0。手册要求 macOS 12 或更高、Windows 10 或更高，thClaws 本身约需 2 GB 可用内存（手册页面标注为 v0.8.4）。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**除对话和改代码外，项目还列出以下功能。**"
        ],
        "items": [
          "**工具与扩展：** 通过 MCP 服务器、技能、插件和钩子扩展，无需重新编译。",
          "**记忆：** 持久化存储和按项目划分的知识库，均为 Markdown 文件。",
          "**并行工作：** 同一工作区最多并排运行八个智能体，各有独立目录和会话。",
          "**自动化：** 定时任务、长时间目标循环，以及逐步批准的计划模式。",
          "**文档与浏览器：** 读写 PDF、DOCX、PPTX、XLSX，并可操控 Chrome。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与权限",
        "content": [
          "**文本发往哪里取决于你选的模型。** 使用 Ollama 或 LM Studio 时模型在本机运行；使用云端服务商时，对话和读取的文件会发送给对方。",
          "本地使用时，安装手册建议 Gemma 4 26B 或更大（约需 20 GB 内存或显存），并提醒小模型常常调用工具出错。API 密钥保存在系统钥匙串或 `.env` 文件中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们没有找到该软件的隐私政策页面，也未检查其网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[opencode](/zh/power-local-llm/opencode-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "以终端为主的编程智能体；thClaws 多了桌面端和文档工具"
          },
          {
            "应用": "[goose](/zh/power-local-llm/goose-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "Linux 基金会旗下的智能体，支持桌面和命令行"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自主智能体，网页或终端使用"
          }
        ],
        "note": "当前支持的平台和价格请以各页面为准；我们没有将它们与 thClaws 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "如何长期开启确认提示？",
            "a": "在会话中输入 `/permissions ask`，或用 `--permission-mode ask` 启动。设置文件中 `askTools` 列出的工具总会询问。"
          },
          {
            "q": "能彻底禁止某些操作吗？",
            "a": "可以。手册介绍了允许与拒绝列表，以及在任何模式下都生效的个人规则文件，并说明它用于防止失误，并非安全边界。"
          },
          {
            "q": "断网能用吗？",
            "a": "项目称可以完全搭配本地 Ollama 模型运行。云端服务商、网页搜索和更新需要联网。"
          },
          {
            "q": "安全漏洞向哪里报告？",
            "a": "通过 GitHub 安全公告或项目 SECURITY.md 中的地址私下报告。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "thClaws 适合想要一个同时有窗口和终端的开源智能体、并愿意先设置权限模式的人。如果你只需要代码补全，或希望不做任何设置就有确认提示，请选用途更单一的工具。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — 下载与功能概览",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — 功能、服务商与许可证",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — 默认权限模式",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — 代码中的默认值",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — 安装包、系统要求与未签名提示",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — 本地与云端服务商",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — 2026年12月24日发布的版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[opencode 评测介绍](/zh/power-local-llm/opencode-review) — 终端编程智能体。",
          "[goose 评测介绍](/zh/power-local-llm/goose-review) — 处理代码与流程的智能体。",
          "[Agent Zero 评测介绍](/zh/power-local-llm/agent-zero-review) — 带网页界面的自主智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "thClaws ينفّذ أدواته دون سؤالك في الإعداد الافتراضي",
    "seoTitle": "thClaws ينفّذ أدواته دون سؤالك في الإعداد الافتراضي",
    "intro": "thClaws وكيل ذكاء اصطناعي مفتوح المصدر من ThaiGPT Co., Ltd. له نافذة سطح مكتب وسطر أوامر ووضع ويب، كما يصفه [موقعه](https://thclaws.ai). النسخة المعروضة هنا 0.161.0 وآخر تحديث لها في 24 ديسمبر 2026. تستند هذه المراجعة إلى الموقع والمستودع والدليل بعد قراءتها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "مراجعة thClaws: وكيل مفتوح المصدر لأنظمة macOS وWindows وLinux. ما يسمح به وضع الصلاحيات الافتراضي وكيف تشغّله مع نموذج محلي.",
    "twitterDescription": "مراجعة thClaws: الوكيل ينفّذ الأدوات تلقائيًا افتراضيًا. بدّل إلى وضع ask قبل أن تكلّفه بملفات مهمة.",
    "audience": "المطوّرون الذين يريدون وكيلًا للشيفرة والمستندات ويريدون معرفة ما يمكنه فعله على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة thClaws",
    "targetKeywords": [
      "مراجعة thClaws",
      "تنزيل thClaws",
      "thClaws Ollama",
      "صلاحيات thClaws",
      "وكيل thClaws",
      "thClaws نموذج محلي",
      "thClaws مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws وكيل مجاني يقرأ الملفات ويعدّلها وينفّذ أوامر الطرفية نيابة عنك.** **وهو يفعل ذلك افتراضيًا دون سؤال؛ اكتب `/permissions ask` ليطلب موافقتك أولًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يسأل thClaws قبل تعديل الملفات أو تنفيذ الأوامر؟",
        "answer": "ليس افتراضيًا. يذكر الدليل أن الوضع الافتراضي هو `auto` وفيه تعمل جميع الأدوات تلقائيًا. أما وضع `ask` فيسأل قبل التعديل والكتابة وأوامر الطرفية.",
        "bullets": [
          "يعمل مع نماذج محلية عبر Ollama أو LM Studio أو llama.cpp أو vLLM.",
          "برامج تثبيت لـ macOS وWindows وأرشيفات لـ Linux.",
          "ترخيص مزدوج: MIT أو Apache-2.0."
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
        "label": "قبل تثبيت thClaws",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو thClaws؟",
        "anchor": "what-is"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "تدفّق البيانات والصلاحيات",
        "anchor": "privacy"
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
            "text": "thClaws منصّة وكلاء مفتوحة المصدر مكتوبة بلغة Rust تعمل على جهازك مع نماذج سحابية أو محلية."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه مهمة في نافذة محادثة أو في الطرفية، فيقرأ الملفات ويعدّلها وينفّذ الأوامر لإنجازها."
          }
        ],
        "items": [
          "وضع الصلاحيات الافتراضي auto، فتعمل الأدوات دون تنبيه.",
          "تعمل النماذج المحلية، وهناك مزوّدون سحابيون أيضًا والاختيار لك.",
          "النسخة 0.161.0 وآخر تحديث في 24 ديسمبر 2026.",
          "تطوّره ThaiGPT Co., Ltd.، ويوجد عرض Enterprise تجاري."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت thClaws",
        "content": "**حدّد وضع الصلاحيات قبل أول مهمة، لأن الإعداد الافتراضي يترك الوكيل يتصرف دون سؤال.**",
        "items": [
          "ما لا يظهر من البداية: [دليل الصلاحيات](https://thclaws.ai/manual/ch05-permissions.html) و[الشيفرة المصدرية](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) يجعلان `auto` هو الافتراضي، بينما يتحدث ملف README عن موافقة على كل تغيير ما لم تختر الموافقة التلقائية.",
          "وسائل الحماية: يقول الدليل إن أدوات الملفات تبقى داخل مجلد العمل، ويقول README إن أوامر الطرفية تعمل افتراضيًا ضمن حدود يفرضها نظام التشغيل.",
          "macOS: يذكر [دليل التثبيت](https://thclaws.ai/manual/ch02-installation.html) أن Gatekeeper قد يمنع التشغيل الأول إلى أن تختار «الفتح على أي حال».",
          "الاشتراكات: يعرض [دليل المزوّدين](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) مسارات تعمل باشتراك Claude أو ChatGPT؛ راجع شروط المزوّد قبل استخدامها.",
          "البدائل: [opencode](/ar/power-local-llm/opencode-review) أو [goose](/ar/power-local-llm/goose-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review)."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق thClaws ولم تختبره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو thClaws؟",
        "content": [
          "**thClaws برنامج واحد بأربعة أوجه:** تطبيق سطح مكتب، وطرفية تفاعلية، وأمر لمرة واحدة، ووضع متصفح يوفّر أيضًا واجهات متوافقة مع OpenAI وAnthropic.",
          "يجري التطوير علنًا. يصف المستودع إصدارات منتظمة ومساهمات من خارج الشركة وعرض Enterprise تجاريًا للمؤسسات على الشيفرة نفسها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "itemHeadings": true,
        "content": [
          "**نزّل ملف .dmg أو .msi من الموقع الرسمي، وفي Linux فك ضغط الأرشيف.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): ملف .dmg موحّد لمعالجات Apple وIntel"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): ملف .msi لمعماريتي x64 وARM64"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): أرشيف tar.gz لـ x86_64 وARM64"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "الصورة `thclaws/thclaws`"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيفية الحصول عليه": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "الخيار": "السعر والترخيص",
            "كيفية الحصول عليه": "مجاني بترخيص MIT أو Apache-2.0؛ Enterprise عرض تجاري"
          },
          {
            "الخيار": "آخر تحديث",
            "كيفية الحصول عليه": "24 ديسمبر 2026 (النسخة 0.161.0)"
          }
        ],
        "note": "النسخة المعروضة: 0.161.0. يذكر الدليل macOS 12 أو أحدث وWindows 10 أو أحدث، ونحو 2 GB من الذاكرة الحرة للبرنامج نفسه (صفحات الدليل معنونة v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**إلى جانب المحادثة وتحرير الشيفرة، يعلن المشروع هذه الوظائف.**"
        ],
        "items": [
          "**الأدوات والإضافات:** خوادم MCP ومهارات وإضافات وخطافات توسّع الوكيل دون إعادة بناء.",
          "**الذاكرة:** مخزن دائم وقواعد معرفة لكل مشروع محفوظة في ملفات Markdown.",
          "**العمل المتوازي:** حتى ثمانية وكلاء في مساحة عمل واحدة، لكل منهم مجلده وجلساته.",
          "**الأتمتة:** مهام مجدولة وحلقات أهداف طويلة ووضع خطة بموافقة على كل خطوة.",
          "**المستندات والمتصفح:** يقرأ ملفات PDF وDOCX وPPTX وXLSX ويعدّلها، ويتحكم بجلسة Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والصلاحيات",
        "content": [
          "**وجهة نصّك تتوقف على النموذج الذي تختاره.** مع Ollama أو LM Studio يعمل النموذج على جهازك، ومع مزوّد سحابي تُرسل إليه المحادثة والملفات التي قرأها الوكيل.",
          "للاستخدام المحلي يقترح دليل التثبيت Gemma 4 26B أو أكبر، أي نحو 20 GB من الذاكرة، وينبّه إلى أن النماذج الصغيرة تتعثر كثيرًا في استدعاء الأدوات. تُحفظ مفاتيح API في سلسلة مفاتيح النظام أو في ملف `.env`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نعثر على سياسة خصوصية للبرنامج ولم نفحص حركة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[opencode](/ar/power-local-llm/opencode-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "وكيل برمجة للطرفية؛ يضيف thClaws تطبيق سطح مكتب وأدوات مستندات"
          },
          {
            "التطبيق": "[goose](/ar/power-local-llm/goose-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "وكيل تحت مظلة Linux Foundation لسطح المكتب والطرفية"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "وكيل مستقل يُستخدم من صفحة ويب أو الطرفية"
          }
        ],
        "note": "تحقّق من المنصات والأسعار الحالية في كل صفحة؛ لم يُختبر أيٌّ منها مقابل thClaws."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "كيف أُبقي طلب الموافقة مفعّلًا؟",
            "a": "اكتب `/permissions ask` في الجلسة أو ابدأ بالخيار `--permission-mode ask`. والأدوات المدرجة في `askTools` بملف الإعدادات تسأل دائمًا."
          },
          {
            "q": "هل يمكنني منع أفعال معيّنة؟",
            "a": "نعم. يصف الدليل قوائم سماح ومنع وملف قواعد شخصية يسري في كل الأوضاع، ويعدّه حماية من الأخطاء لا حاجزًا أمنيًا."
          },
          {
            "q": "هل يعمل thClaws دون إنترنت؟",
            "a": "يقول المشروع إنه يعمل بالكامل مع نموذج Ollama محلي. أما المزوّدون السحابيون والبحث والتحديثات فتحتاج إلى اتصال."
          },
          {
            "q": "أين أبلّغ عن ثغرة أمنية؟",
            "a": "بشكل خاص عبر نشرات الأمان في GitHub أو العنوان الوارد في ملف SECURITY.md."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب thClaws من يريد وكيلًا مفتوحًا بنافذة وطرفية ومستعدًا لضبط الصلاحيات أولًا. إن كنت تحتاج إكمال الشيفرة فقط أو تريد طلب موافقة دون أي إعداد، فاختر أداة أضيق."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — التنزيلات ونظرة على الميزات",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — الميزات والمزوّدون والترخيص",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — وضع الصلاحيات الافتراضي",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — القيمة الافتراضية في الشيفرة",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — برامج التثبيت والمتطلبات والتحذيرات",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — المزوّدون المحليون والسحابيون",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — إصدار 24 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة opencode](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية.",
          "[مراجعة goose](/ar/power-local-llm/goose-review) — وكيل للشيفرة وسير العمل.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بواجهة ويب.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "thClaws, 기본값은 묻지 않고 도구 실행",
    "seoTitle": "thClaws, 기본값은 묻지 않고 도구 실행",
    "intro": "thClaws는 ThaiGPT Co., Ltd.가 공개한 오픈소스 AI 에이전트로 데스크톱 창, 명령줄, 웹 모드를 제공합니다([공식 사이트](https://thclaws.ai)). 대상 버전은 0.161.0이며 최근 업데이트는 2026년 12월 24일입니다. 2026년 12월 25일에 공식 사이트, 저장소, 매뉴얼을 확인해 작성했으며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "thClaws 리뷰: macOS, Windows, Linux용 오픈소스 AI 에이전트입니다. 기본 권한 모드에서 무엇이 허용되는지와 로컬 모델 사용 방법을 정리했습니다.",
    "twitterDescription": "thClaws는 기본 설정에서 도구를 자동 실행합니다. 중요한 파일을 맡기기 전에 ask 모드로 바꾸십시오.",
    "audience": "코드와 문서를 다룰 에이전트를 찾고, 내 컴퓨터에서 무엇을 할 수 있는지 알고 싶은 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thClaws 리뷰",
    "targetKeywords": [
      "thClaws 리뷰",
      "thClaws 다운로드",
      "thClaws Ollama",
      "thClaws 권한",
      "thClaws 에이전트",
      "thClaws 로컬 모델",
      "thClaws 오픈소스"
    ],
    "current_models_mentioned": [
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux"
    ],
    "leadAnswerBlock": "**thClaws는 파일을 읽고 고치며 셸 명령을 대신 실행하는 무료 에이전트입니다.** **기본 설정에서는 묻지 않습니다. `/permissions ask`를 입력하면 실행 전에 승인을 요청합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "thClaws는 파일을 바꾸거나 명령을 실행하기 전에 묻습니까?",
        "answer": "기본값으로는 묻지 않습니다. 매뉴얼은 기본 모드를 `auto`로 명시하며 모든 도구가 자동 실행된다고 설명합니다. `ask` 모드는 편집, 쓰기, 셸 명령 전에 확인합니다.",
        "bullets": [
          "Ollama, LM Studio, llama.cpp, vLLM으로 로컬 모델을 씁니다.",
          "macOS와 Windows는 설치 파일, Linux는 압축 파일입니다.",
          "MIT 또는 Apache-2.0 이중 라이선스입니다."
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
        "label": "thClaws 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "thClaws란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "thClaws는 Rust로 작성된 오픈소스 에이전트 도구로, 내 컴퓨터에서 실행되며 클라우드 또는 로컬 모델과 작동합니다."
          },
          {
            "type": "plain-terms",
            "text": "채팅 창이나 터미널에서 작업을 맡기면 파일을 읽고 고치고 명령을 실행해 마무리합니다."
          }
        ],
        "items": [
          "기본 권한 모드는 auto이며 확인 없이 도구가 실행됩니다.",
          "로컬 모델을 지원하고 클라우드 제공업체도 선택할 수 있습니다.",
          "버전 0.161.0, 최근 업데이트는 2026년 12월 24일입니다.",
          "ThaiGPT Co., Ltd.가 개발하며 상용 Enterprise 상품이 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "thClaws 설치 전 확인 사항",
        "content": "**기본 설정에서는 에이전트가 묻지 않고 동작하므로 첫 작업 전에 권한 모드를 정하십시오.**",
        "items": [
          "처음에는 잘 보이지 않는 점: [권한 매뉴얼](https://thclaws.ai/manual/ch05-permissions.html)과 [소스 코드](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs)는 `auto`를 기본값으로 둡니다. 반면 README는 자동 승인을 선택하지 않는 한 변경마다 승인한다고 설명합니다.",
          "보호 장치: 매뉴얼에 따르면 파일 도구는 작업 폴더 안에서만 동작하고, README에 따르면 셸 명령은 기본적으로 운영체제 경계 안에서 실행됩니다.",
          "macOS: [설치 매뉴얼](https://thclaws.ai/manual/ch02-installation.html)은 첫 실행이 Gatekeeper에 막힐 수 있으며 “그래도 열기”를 선택해야 한다고 안내합니다.",
          "구독 계정: [제공업체 매뉴얼](https://thclaws.ai/manual/ch06-providers-models-api-keys.html)에는 Claude나 ChatGPT 구독을 사용하는 경로가 있습니다. 사용 전에 해당 업체 약관을 확인하십시오.",
          "대안: [opencode](/ko/power-local-llm/opencode-review), [goose](/ko/power-local-llm/goose-review), [Agent Zero](/ko/power-local-llm/agent-zero-review)."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 thClaws를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "thClaws란?",
        "content": [
          "**thClaws는 하나의 프로그램을 네 가지 방식으로 씁니다.** 데스크톱 앱, 대화형 터미널, 일회성 명령, 브라우저 모드입니다. 브라우저 모드는 OpenAI 및 Anthropic 호환 엔드포인트도 제공합니다.",
          "개발은 공개적으로 진행됩니다. 저장소는 정기 릴리스와 외부 기여자, 같은 코드를 쓰는 조직용 상용 Enterprise 상품을 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "itemHeadings": true,
        "content": [
          "**공식 사이트에서 .dmg 또는 .msi를 받고, Linux는 압축을 풉니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳과 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 곳과 설명": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): Apple Silicon·Intel 겸용 .dmg"
          },
          {
            "항목": "Windows",
            "받는 곳과 설명": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): x64 및 ARM64용 .msi"
          },
          {
            "항목": "Linux",
            "받는 곳과 설명": "[thclaws.ai/downloads](https://thclaws.ai/downloads.html): x86_64 및 ARM64용 tar.gz"
          },
          {
            "항목": "Docker",
            "받는 곳과 설명": "이미지 `thclaws/thclaws`"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳과 설명": "[thclaws.ai](https://thclaws.ai)"
          },
          {
            "항목": "소스 코드",
            "받는 곳과 설명": "[thClaws/thClaws](https://github.com/thClaws/thClaws)"
          },
          {
            "항목": "가격 및 라이선스",
            "받는 곳과 설명": "무료(MIT 또는 Apache-2.0), Enterprise는 상용"
          },
          {
            "항목": "최근 업데이트",
            "받는 곳과 설명": "2026년 12월 24일(버전 0.161.0)"
          }
        ],
        "note": "대상 버전: 0.161.0. 매뉴얼은 macOS 12 이상, Windows 10 이상, thClaws 자체에 약 2 GB의 여유 RAM을 안내합니다(매뉴얼 표기는 v0.8.4)."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**채팅과 코드 편집 외에 다음 기능을 내세웁니다.**"
        ],
        "items": [
          "**도구와 확장:** MCP 서버, 스킬, 플러그인, 훅으로 다시 빌드하지 않고 확장합니다.",
          "**기억:** 영구 저장소와 프로젝트별 지식 베이스를 Markdown 파일로 보관합니다.",
          "**병렬 작업:** 한 작업 공간에서 최대 8개 에이전트가 각자의 폴더와 세션으로 동작합니다.",
          "**자동화:** 예약 작업, 장시간 목표 루프, 단계별 승인 방식의 계획 모드가 있습니다.",
          "**문서와 브라우저:** PDF, DOCX, PPTX, XLSX를 읽고 고치며 Chrome 세션을 조작합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**텍스트가 어디로 가는지는 선택한 모델에 달렸습니다.** Ollama나 LM Studio를 쓰면 모델이 내 컴퓨터에서 돌고, 클라우드 제공업체를 쓰면 대화와 읽은 파일이 그쪽으로 전송됩니다.",
          "로컬 사용 시 설치 매뉴얼은 Gemma 4 26B 이상(약 20 GB의 RAM 또는 VRAM)을 권하며, 작은 모델은 도구 호출에 자주 실패한다고 경고합니다. API 키는 시스템 키체인이나 `.env` 파일에 저장됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 소프트웨어의 개인정보 처리방침은 찾지 못했고 네트워크 트래픽도 조사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[opencode](/ko/power-local-llm/opencode-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "터미널 중심 코딩 에이전트. thClaws는 데스크톱 앱과 문서 도구를 더합니다"
          },
          {
            "앱": "[goose](/ko/power-local-llm/goose-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Linux Foundation 산하 에이전트로 데스크톱과 CLI 지원"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹 페이지나 터미널에서 쓰는 자율 에이전트"
          }
        ],
        "note": "최신 지원 플랫폼과 가격은 각 페이지에서 확인하십시오. thClaws와 비교 테스트를 하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "확인 요청을 계속 켜 두려면?",
            "a": "세션에서 `/permissions ask`를 입력하거나 `--permission-mode ask`로 시작합니다. 설정 파일의 `askTools`에 적은 도구는 항상 확인합니다."
          },
          {
            "q": "특정 동작을 아예 막을 수 있습니까?",
            "a": "가능합니다. 매뉴얼은 허용·거부 목록과 모든 모드에 적용되는 개인 규칙 파일을 설명하며, 실수를 막는 장치이지 보안 경계는 아니라고 밝힙니다."
          },
          {
            "q": "인터넷 없이도 동작합니까?",
            "a": "프로젝트는 로컬 Ollama 모델만으로 동작할 수 있다고 말합니다. 클라우드 제공업체, 웹 검색, 업데이트에는 연결이 필요합니다."
          },
          {
            "q": "보안 문제는 어디에 알립니까?",
            "a": "GitHub 보안 권고 기능이나 프로젝트의 SECURITY.md에 적힌 주소로 비공개 신고합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "thClaws는 창과 터미널을 모두 갖춘 오픈소스 에이전트를 원하고 권한 모드를 먼저 설정할 사람에게 맞습니다. 코드 자동완성만 필요하거나 설정 없이 확인 창을 원한다면 용도가 좁은 도구가 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[thclaws.ai](https://thclaws.ai) — 다운로드 및 기능 개요",
          "[thClaws/thClaws README](https://github.com/thClaws/thClaws) — 기능, 제공업체, 라이선스",
          "[Manual: permissions](https://thclaws.ai/manual/ch05-permissions.html) — 기본 권한 모드",
          "[config.rs](https://github.com/thClaws/thClaws/blob/main/crates/core/src/config.rs) — 코드의 기본값",
          "[Manual: installation](https://thclaws.ai/manual/ch02-installation.html) — 설치 파일, 요구 사항, 미서명 경고",
          "[Manual: providers](https://thclaws.ai/manual/ch06-providers-models-api-keys.html) — 로컬 및 클라우드 제공업체",
          "[v0.161.0](https://github.com/thClaws/thClaws/releases/tag/v0.161.0) — 2026년 12월 24일 배포 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[opencode 리뷰](/ko/power-local-llm/opencode-review) — 터미널 코딩 에이전트.",
          "[goose 리뷰](/ko/power-local-llm/goose-review) — 코드와 작업 흐름용 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 웹 화면을 갖춘 자율 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
