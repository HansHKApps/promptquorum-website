// Fabric Review: open-source command-line framework for reusable AI prompt patterns (hybrid)
// Slug: fabric-review
// Facts read 2026-12-21 from github.com/danielmiessler/Fabric (README, docs/rest-api.md, web/README.md, LICENSE, provider source files, GitHub API, release v1.4.622). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v1.4.622 and last push on 2026-12-21). No privacy policy or imprint found for the project.
// Companion to: local-llm-chat-assistants-compared, aichat-review, shell-gpt-review, tgpt-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-en.webp",
    "title": "Fabric Review: AI Prompt Patterns in Your Terminal",
    "seoTitle": "Fabric Review: AI Prompt Patterns in Your Terminal",
    "intro": "Fabric is an open-source command-line tool by Daniel Miessler that organizes reusable AI prompts, called Patterns, by task. You pipe text into a Pattern and Fabric sends it to the model you configured, which can be a local Ollama or LM Studio server or a cloud provider. This review covers installation, local use, what leaves your machine and what to compare.",
    "metaDescription": "Fabric is an MIT-licensed command-line tool for reusable AI prompt patterns. It works with Ollama, LM Studio and cloud models. Setup, data flow, limits.",
    "twitterDescription": "Fabric review: reusable prompt patterns in the terminal, with local or cloud models. Sources checked, not hands-on tested.",
    "audience": "Terminal users who want reusable prompts for summarizing, analyzing and writing, with a model of their choice.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ai review",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "terminal ai prompt tool"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric is an open-source command-line framework that applies reusable prompts, called Patterns, to whatever text you pipe into it.** It runs no model of its own: connect Ollama or LM Studio to keep model requests on your computer, or a cloud provider to send them there. This review is based on the repository and its documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Fabric run with local models?",
        "answer": "Yes. Ollama and LM Studio are listed as native integrations, next to many cloud providers. Which one you select during setup decides where your text goes.",
        "bullets": [
          "MIT licence and free to run; cloud providers bill you directly.",
          "Command-line tool for macOS, Linux and Windows.",
          "Version 1.4.622 was released on 21 December 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Fabric",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-fabric"
      },
      {
        "label": "What Runs Locally",
        "anchor": "local-setup"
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
            "text": "Fabric is an open-source command-line tool that runs ready-made or your own AI prompts on your text."
          },
          {
            "type": "plain-terms",
            "text": "You choose a task such as summarizing, send text to it in the terminal and get the model's answer back."
          }
        ],
        "items": [
          "A Pattern is a prompt written in Markdown and filed under a task name.",
          "You can add private Patterns in your own folder; pattern updates do not overwrite them.",
          "Input can come from the clipboard, a file, a web page or a YouTube transcript.",
          "A built-in server offers a REST API and an Ollama-compatible mode.",
          "Setup happens in the terminal with `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Fabric",
        "content": [
          "**Install Fabric with one command, then run `fabric --setup` to choose your provider and model.** On macOS and Linux there is an install script and Homebrew; on Windows a PowerShell script, Winget and Scoop."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Source code",
            "Link": "[Fabric on GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "Item": "macOS",
            "Link": "`brew install fabric-ai`"
          },
          {
            "Item": "Windows",
            "Link": "`winget install danielmiessler.Fabric`"
          },
          {
            "Item": "Linux",
            "Link": "[Install script](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "Item": "Binaries",
            "Link": "[Latest release](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "Item": "Background",
            "Link": "[The author's article](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "This is a terminal program. Homebrew and the Arch package name the command `fabric-ai`; the README suggests an alias. Release files are compressed binaries, not graphical installers. PromptQuorum found no separate product website."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Fabric"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Fabric": "1.4.622"
          },
          {
            "Attribute": "Last updated",
            "Fabric": "21 December 2026"
          },
          {
            "Attribute": "Licence",
            "Fabric": "MIT"
          },
          {
            "Attribute": "Platform",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Interface",
            "Fabric": "Command line; optional web app"
          },
          {
            "Attribute": "Local models",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "Attribute": "Cloud models",
            "Fabric": "OpenAI, Anthropic, Gemini and others"
          },
          {
            "Attribute": "API server",
            "Fabric": "REST, plus Ollama-compatible mode"
          },
          {
            "Attribute": "Price",
            "Fabric": "Free; cloud providers bill you"
          },
          {
            "Attribute": "Maintainer",
            "Fabric": "Daniel Miessler and contributors"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "What Fabric Does",
        "content": [
          "**Fabric treats prompts as reusable tools: each Pattern is stored under a name and applied from the command line.** For example, `pbpaste | fabric -p summarize` summarizes the text on a Mac clipboard.",
          "The repository ships a library of Patterns for tasks such as summarizing papers, analyzing claims, explaining code and extracting key points from videos. You can also add prompt strategies such as Chain-of-Thought with `--strategy`, and keep sessions and contexts.",
          "A web interface is part of the repository. It is a separate app that needs Node.js 18 or newer and an installed Fabric."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "What Runs Locally",
        "content": [
          "**Fabric itself runs on your computer; the model runs wherever your provider is.**",
          "For Ollama the default address is `http://localhost:11434`, for LM Studio `http://localhost:1234/v1`. Both can be changed. Hardware needs depend on the model that server runs; the README states none for Fabric."
        ],
        "columns": [
          "Step",
          "Where it runs"
        ],
        "rows": [
          {
            "Step": "Patterns and settings",
            "Where it runs": "Local, in `~/.config/fabric`"
          },
          {
            "Step": "Model: Ollama or LM Studio",
            "Where it runs": "Your own server"
          },
          {
            "Step": "Model: cloud provider",
            "Where it runs": "The provider's servers"
          },
          {
            "Step": "Web page input (`-u`)",
            "Where it runs": "Online, via Jina AI"
          },
          {
            "Step": "YouTube transcript (`-y`)",
            "Where it runs": "Online, from YouTube"
          },
          {
            "Step": "Web search options",
            "Where it runs": "Online search services"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**With a cloud provider, the text you pipe in is sent to that provider.** PromptQuorum found no privacy policy for the project and did not inspect its traffic."
        ],
        "items": [
          "To keep model requests local, choose Ollama or LM Studio and point it at your own machine.",
          "Web scraping, web search and YouTube options contact outside services even with a local model.",
          "The API server uses plain HTTP. The documentation advises an API key and a TLS reverse proxy before exposing it to a network.",
          "The API key is an admin key: a client that has it can change patterns and configuration.",
          "A smaller local model may follow a long Pattern less well than a large one; PromptQuorum has not tested this."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric vs. Alternatives",
        "content": [
          "These are other terminal tools for working with language models."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Fabric",
            "Pick it when": "You want a library of task prompts you can extend",
            "Price": "Free"
          },
          {
            "Tool": "[aichat](/power-local-llm/aichat-review)",
            "Pick it when": "You want one client with many providers and its own API server",
            "Price": "Free"
          },
          {
            "Tool": "[ShellGPT](/power-local-llm/shell-gpt-review)",
            "Pick it when": "You want help writing shell commands",
            "Price": "Free"
          },
          {
            "Tool": "[tgpt](/power-local-llm/tgpt-review)",
            "Pick it when": "You want terminal chat that starts without your own API key",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Fabric free?",
            "a": "The software is MIT-licensed and free. A cloud provider you connect charges under its own terms."
          },
          {
            "q": "Is there a desktop app?",
            "a": "The project offers a command-line program and an optional web interface; it lists no graphical desktop installer."
          },
          {
            "q": "Can I write my own prompts?",
            "a": "Yes. Set a custom Patterns folder in setup and add one folder with a `system.md` file per Pattern."
          },
          {
            "q": "Can other apps use it?",
            "a": "Yes. `fabric --serveOllama` lets clients that speak the Ollama API see Patterns as models."
          },
          {
            "q": "Can I preview what gets sent?",
            "a": "Yes. `--dry-run` shows the request without sending it to the model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Fabric suits people who work in a terminal and repeat the same AI tasks, and who want to decide for themselves which model handles them.",
          "The reservations: it needs command-line setup, it brings no model of its own, several input options go online, and PromptQuorum has not tested the output quality of its Patterns."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — installation, providers and usage.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — version and release notes.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — server, authentication and HTTP notes.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — web interface requirements.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat clients side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-de.webp",
    "title": "Fabric Test: KI-Prompt-Muster im Terminal",
    "seoTitle": "Fabric Test: KI-Prompt-Muster direkt im Terminal",
    "intro": "Fabric ist ein quelloffenes Kommandozeilenwerkzeug von Daniel Miessler, das wiederverwendbare KI-Prompts, sogenannte Patterns, nach Aufgaben ordnet. Sie leiten Text in ein Pattern, und Fabric schickt ihn an das eingerichtete Modell: einen lokalen Ollama- oder LM-Studio-Server oder einen Cloud-Anbieter. Dieser Test behandelt Installation, lokale Nutzung, abfließende Daten und Alternativen.",
    "metaDescription": "Fabric ist ein MIT-lizenziertes Kommandozeilenwerkzeug für wiederverwendbare KI-Prompts. Läuft mit Ollama, LM Studio und Cloud-Modellen. Setup und Daten.",
    "twitterDescription": "Fabric im Test: wiederverwendbare Prompt-Muster im Terminal, mit lokalen oder Cloud-Modellen. Quellen geprüft, nicht selbst getestet.",
    "audience": "Terminal-Nutzer, die wiederverwendbare Prompts zum Zusammenfassen, Analysieren und Schreiben mit einem Modell ihrer Wahl wollen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ki test",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "ki prompt tool terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric ist ein quelloffenes Kommandozeilen-Framework, das wiederverwendbare Prompts, sogenannte Patterns, auf den Text anwendet, den Sie hineinleiten.** Ein eigenes Modell bringt es nicht mit: Mit Ollama oder LM Studio bleiben die Modellanfragen auf Ihrem Rechner, mit einem Cloud-Anbieter gehen sie dorthin. Dieser Test beruht auf Repository und Dokumentation, nicht auf eigenen Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Fabric mit lokalen Modellen?",
        "answer": "Ja. Ollama und LM Studio sind als native Integrationen aufgeführt, neben vielen Cloud-Anbietern. Ihre Wahl beim Setup bestimmt, wohin Ihr Text geht.",
        "bullets": [
          "MIT-Lizenz und kostenlos; Cloud-Anbieter rechnen direkt mit Ihnen ab.",
          "Kommandozeilenprogramm für macOS, Linux und Windows.",
          "Version 1.4.622 erschien am 21. Dezember 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Fabric installieren",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-fabric"
      },
      {
        "label": "Was lokal läuft",
        "anchor": "local-setup"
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
            "text": "Fabric ist ein quelloffenes Kommandozeilenwerkzeug, das fertige oder eigene KI-Prompts auf Ihren Text anwendet."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen eine Aufgabe wie das Zusammenfassen, übergeben im Terminal einen Text und erhalten die Antwort des Modells."
          }
        ],
        "items": [
          "Ein Pattern ist ein in Markdown geschriebener Prompt, abgelegt unter einem Aufgabennamen.",
          "Eigene Patterns liegen in einem eigenen Ordner; Pattern-Updates überschreiben sie nicht.",
          "Eingaben können aus Zwischenablage, Datei, Webseite oder YouTube-Transkript kommen.",
          "Ein eingebauter Server bietet eine REST-API und einen Ollama-kompatiblen Modus.",
          "Eingerichtet wird im Terminal mit `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fabric installieren",
        "content": [
          "**Fabric wird mit einem Befehl installiert; danach wählen Sie mit `fabric --setup` Anbieter und Modell.** Für macOS und Linux gibt es ein Installationsskript und Homebrew, für Windows ein PowerShell-Skript, Winget und Scoop."
        ],
        "columns": [
          "Element",
          "Link"
        ],
        "rows": [
          {
            "Element": "Quellcode",
            "Link": "[Fabric auf GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "Element": "macOS",
            "Link": "`brew install fabric-ai`"
          },
          {
            "Element": "Windows",
            "Link": "`winget install danielmiessler.Fabric`"
          },
          {
            "Element": "Linux",
            "Link": "[Installationsskript](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "Element": "Binärdateien",
            "Link": "[Neuestes Release](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "Element": "Hintergrund",
            "Link": "[Artikel des Autors](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "Es ist ein Terminalprogramm. Homebrew und das Arch-Paket nennen den Befehl `fabric-ai`; die README schlägt einen Alias vor. Die Release-Dateien sind komprimierte Binärdateien, keine grafischen Installer. Eine eigene Produktwebsite hat PromptQuorum nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Fabric"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Fabric": "1.4.622"
          },
          {
            "Merkmal": "Letztes Update",
            "Fabric": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Fabric": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Oberfläche",
            "Fabric": "Kommandozeile; optional Web-App"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "Merkmal": "Cloud-Modelle",
            "Fabric": "OpenAI, Anthropic, Gemini und weitere"
          },
          {
            "Merkmal": "API-Server",
            "Fabric": "REST und Ollama-kompatibler Modus"
          },
          {
            "Merkmal": "Preis",
            "Fabric": "Kostenlos; Cloud kostet extra"
          },
          {
            "Merkmal": "Betreuung",
            "Fabric": "Daniel Miessler und Mitwirkende"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Was Fabric macht",
        "content": [
          "**Fabric behandelt Prompts als wiederverwendbare Werkzeuge: Jedes Pattern hat einen Namen und wird über die Kommandozeile angewendet.** So fasst `pbpaste | fabric -p summarize` auf dem Mac den Text der Zwischenablage zusammen.",
          "Das Repository liefert eine Pattern-Sammlung mit, etwa zum Zusammenfassen von Fachartikeln, Prüfen von Behauptungen, Erklären von Code und Herausziehen der Kernpunkte aus Videos. Mit `--strategy` lassen sich Strategien wie Chain-of-Thought ergänzen; Sitzungen und Kontexte werden unterstützt.",
          "Zum Repository gehört auch eine Weboberfläche. Sie ist eine separate App, die Node.js ab Version 18 und ein installiertes Fabric braucht."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Was lokal läuft",
        "content": [
          "**Fabric selbst läuft auf Ihrem Rechner; das Modell läuft dort, wo Ihr Anbieter sitzt.**",
          "Die Standardadresse ist für Ollama `http://localhost:11434`, für LM Studio `http://localhost:1234/v1`; beide sind änderbar. Der Hardwarebedarf hängt vom Modell dieses Servers ab; die README nennt für Fabric keinen."
        ],
        "columns": [
          "Schritt",
          "Ausführungsort"
        ],
        "rows": [
          {
            "Schritt": "Patterns und Einstellungen",
            "Ausführungsort": "Lokal, in `~/.config/fabric`"
          },
          {
            "Schritt": "Modell: Ollama oder LM Studio",
            "Ausführungsort": "Ihr eigener Server"
          },
          {
            "Schritt": "Modell: Cloud-Anbieter",
            "Ausführungsort": "Server des Anbieters"
          },
          {
            "Schritt": "Webseite als Eingabe (`-u`)",
            "Ausführungsort": "Online, über Jina AI"
          },
          {
            "Schritt": "YouTube-Transkript (`-y`)",
            "Ausführungsort": "Online, von YouTube"
          },
          {
            "Schritt": "Websuche-Optionen",
            "Ausführungsort": "Online-Suchdienste"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Bei einem Cloud-Anbieter wird der eingeleitete Text an diesen gesendet.** PromptQuorum hat keine Datenschutzerklärung des Projekts gefunden und den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Für lokale Modellanfragen wählen Sie Ollama oder LM Studio auf Ihrem eigenen Rechner.",
          "Web-Scraping, Websuche und YouTube-Optionen kontaktieren externe Dienste, auch mit lokalem Modell.",
          "Der API-Server nutzt unverschlüsseltes HTTP. Die Dokumentation rät vor einer Freigabe im Netz zu API-Schlüssel und TLS-Reverse-Proxy.",
          "Der API-Schlüssel ist ein Admin-Schlüssel: Wer ihn hat, kann Patterns und Konfiguration ändern.",
          "Ein kleines lokales Modell befolgt ein langes Pattern womöglich schlechter als ein großes; PromptQuorum hat das nicht getestet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric im Vergleich",
        "content": [
          "Weitere Terminalwerkzeuge für die Arbeit mit Sprachmodellen."
        ],
        "columns": [
          "Tool",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Fabric",
            "Passt, wenn": "Sie eine erweiterbare Sammlung von Aufgaben-Prompts wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[aichat](/de/power-local-llm/aichat-review)",
            "Passt, wenn": "Sie einen Client mit vielen Anbietern und eigenem API-Server wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[ShellGPT](/de/power-local-llm/shell-gpt-review)",
            "Passt, wenn": "Sie Hilfe beim Schreiben von Shell-Befehlen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[tgpt](/de/power-local-llm/tgpt-review)",
            "Passt, wenn": "Sie Terminal-Chat ohne eigenen API-Schlüssel starten wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Fabric kostenlos?",
            "a": "Die Software steht unter MIT-Lizenz und ist kostenlos. Ein angebundener Cloud-Anbieter berechnet nach seinen eigenen Bedingungen."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Das Projekt bietet ein Kommandozeilenprogramm und eine optionale Weboberfläche; einen grafischen Desktop-Installer führt es nicht auf."
          },
          {
            "q": "Kann ich eigene Prompts schreiben?",
            "a": "Ja. Legen Sie im Setup einen Ordner für eigene Patterns fest und darin je Pattern einen Ordner mit einer Datei `system.md`."
          },
          {
            "q": "Können andere Apps es nutzen?",
            "a": "Ja. Mit `fabric --serveOllama` sehen Clients mit Ollama-API die Patterns als Modelle."
          },
          {
            "q": "Kann ich vorab sehen, was gesendet wird?",
            "a": "Ja. `--dry-run` zeigt die Anfrage, ohne sie an das Modell zu schicken."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Fabric passt zu Menschen, die im Terminal arbeiten, dieselben KI-Aufgaben wiederholen und selbst bestimmen wollen, welches Modell sie erledigt.",
          "Die Vorbehalte: Die Einrichtung läuft über die Kommandozeile, ein eigenes Modell fehlt, mehrere Eingabeoptionen gehen online, und PromptQuorum hat die Ergebnisqualität der Patterns nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — Installation, Anbieter und Nutzung.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — Version und Release Notes.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — Server, Authentifizierung und HTTP-Hinweise.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — Anforderungen der Weboberfläche.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — Lizenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Clients im direkten Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-fr.webp",
    "title": "Test de Fabric : des prompts IA dans le terminal",
    "seoTitle": "Test Fabric : des modèles de prompts au terminal",
    "intro": "Fabric est un outil libre en ligne de commande de Daniel Miessler qui classe par tâche des prompts IA réutilisables, appelés Patterns. Vous envoyez un texte vers un Pattern et Fabric le transmet au modèle configuré : un serveur local Ollama ou LM Studio, ou un fournisseur cloud. Ce test couvre l’installation, l’usage local, les données qui sortent de votre machine et les alternatives.",
    "metaDescription": "Fabric est un outil en ligne de commande sous licence MIT pour des prompts IA réutilisables, avec Ollama, LM Studio ou le cloud. Installation et données.",
    "twitterDescription": "Test de Fabric : des prompts réutilisables dans le terminal, avec des modèles locaux ou cloud. Sources vérifiées, sans test pratique.",
    "audience": "Les utilisateurs du terminal qui veulent des prompts réutilisables pour résumer, analyser et rédiger avec le modèle de leur choix.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "test fabric ia",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "outil prompt ia terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric est un framework libre en ligne de commande qui applique des prompts réutilisables, les Patterns, au texte que vous lui envoyez.** Il ne contient aucun modèle : avec Ollama ou LM Studio, les requêtes au modèle restent sur votre ordinateur ; avec un fournisseur cloud, elles lui sont envoyées. Ce test s’appuie sur le dépôt et sa documentation, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Fabric fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui. Ollama et LM Studio figurent parmi les intégrations natives, à côté de nombreux fournisseurs cloud. Le choix fait à la configuration détermine où part votre texte.",
        "bullets": [
          "Licence MIT et gratuit ; les fournisseurs cloud vous facturent directement.",
          "Outil en ligne de commande pour macOS, Linux et Windows.",
          "La version 1.4.622 est sortie le 21 décembre 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Installer Fabric",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-fabric"
      },
      {
        "label": "Ce qui reste local",
        "anchor": "local-setup"
      },
      {
        "label": "Vie privée et limites",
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
            "text": "Fabric est un outil libre en ligne de commande qui applique à votre texte des prompts IA prêts à l’emploi ou personnels."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez une tâche, par exemple résumer, vous envoyez un texte dans le terminal et recevez la réponse du modèle."
          }
        ],
        "items": [
          "Un Pattern est un prompt écrit en Markdown et rangé sous le nom d’une tâche.",
          "Vos Patterns privés vont dans votre propre dossier ; les mises à jour ne les écrasent pas.",
          "L’entrée peut venir du presse-papiers, d’un fichier, d’une page web ou d’une transcription YouTube.",
          "Un serveur intégré offre une API REST et un mode compatible Ollama.",
          "La configuration se fait dans le terminal avec `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Installer Fabric",
        "content": [
          "**Fabric s’installe en une commande, puis `fabric --setup` sert à choisir le fournisseur et le modèle.** Sous macOS et Linux, il existe un script d’installation et Homebrew ; sous Windows, un script PowerShell, Winget et Scoop."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Code source",
            "Lien": "[Fabric sur GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "Élément": "macOS",
            "Lien": "`brew install fabric-ai`"
          },
          {
            "Élément": "Windows",
            "Lien": "`winget install danielmiessler.Fabric`"
          },
          {
            "Élément": "Linux",
            "Lien": "[Script d’installation](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "Élément": "Binaires",
            "Lien": "[Dernière version](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "Élément": "Contexte",
            "Lien": "[Article de l’auteur](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "Il s’agit d’un programme en terminal. Homebrew et le paquet Arch nomment la commande `fabric-ai` ; le README propose un alias. Les fichiers publiés sont des binaires compressés, pas des installateurs graphiques. PromptQuorum n’a pas trouvé de site produit distinct."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Fabric"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Fabric": "1.4.622"
          },
          {
            "Critère": "Dernière mise à jour",
            "Fabric": "21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Fabric": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "Critère": "Interface",
            "Fabric": "Ligne de commande ; app web en option"
          },
          {
            "Critère": "Modèles locaux",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "Critère": "Modèles cloud",
            "Fabric": "OpenAI, Anthropic, Gemini et autres"
          },
          {
            "Critère": "Serveur API",
            "Fabric": "REST et mode compatible Ollama"
          },
          {
            "Critère": "Prix",
            "Fabric": "Gratuit ; le cloud est facturé à part"
          },
          {
            "Critère": "Maintenance",
            "Fabric": "Daniel Miessler et contributeurs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Ce que fait Fabric",
        "content": [
          "**Fabric traite les prompts comme des outils réutilisables : chaque Pattern porte un nom et s’applique depuis la ligne de commande.** Par exemple, `pbpaste | fabric -p summarize` résume le texte du presse-papiers d’un Mac.",
          "Le dépôt fournit une bibliothèque de Patterns, par exemple pour résumer des articles scientifiques, analyser des affirmations, expliquer du code ou tirer les points clés d’une vidéo. L’option `--strategy` ajoute des stratégies comme Chain-of-Thought, et les sessions et contextes sont gérés.",
          "Une interface web fait aussi partie du dépôt. C’est une application séparée qui demande Node.js 18 ou plus récent et Fabric installé."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ce qui reste local",
        "content": [
          "**Fabric s’exécute sur votre ordinateur ; le modèle tourne là où se trouve votre fournisseur.**",
          "L’adresse par défaut est `http://localhost:11434` pour Ollama et `http://localhost:1234/v1` pour LM Studio, toutes deux modifiables. Le matériel nécessaire dépend du modèle de ce serveur ; le README n’en indique aucun pour Fabric."
        ],
        "columns": [
          "Étape",
          "Où elle s’exécute"
        ],
        "rows": [
          {
            "Étape": "Patterns et réglages",
            "Où elle s’exécute": "En local, dans `~/.config/fabric`"
          },
          {
            "Étape": "Modèle : Ollama ou LM Studio",
            "Où elle s’exécute": "Votre propre serveur"
          },
          {
            "Étape": "Modèle : fournisseur cloud",
            "Où elle s’exécute": "Serveurs du fournisseur"
          },
          {
            "Étape": "Page web en entrée (`-u`)",
            "Où elle s’exécute": "En ligne, via Jina AI"
          },
          {
            "Étape": "Transcription YouTube (`-y`)",
            "Où elle s’exécute": "En ligne, depuis YouTube"
          },
          {
            "Étape": "Options de recherche web",
            "Où elle s’exécute": "Services de recherche en ligne"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Vie privée et limites",
        "content": [
          "**Avec un fournisseur cloud, le texte envoyé à Fabric lui est transmis.** PromptQuorum n’a pas trouvé de politique de confidentialité pour le projet et n’a pas inspecté son trafic."
        ],
        "items": [
          "Pour garder les requêtes au modèle en local, choisissez Ollama ou LM Studio sur votre machine.",
          "Le scraping, la recherche web et les options YouTube contactent des services externes, même avec un modèle local.",
          "Le serveur API utilise le HTTP non chiffré. La documentation conseille une clé API et un proxy inverse TLS avant toute exposition au réseau.",
          "La clé API est une clé d’administration : qui la détient peut modifier Patterns et configuration.",
          "Un petit modèle local peut moins bien suivre un long Pattern qu’un grand ; PromptQuorum ne l’a pas testé."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric face aux alternatives",
        "content": [
          "D’autres outils en terminal pour travailler avec des modèles de langage."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Fabric",
            "À choisir si": "Vous voulez une bibliothèque extensible de prompts par tâche",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[aichat](/fr/power-local-llm/aichat-review)",
            "À choisir si": "Vous voulez un client multi-fournisseurs avec son serveur API",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[ShellGPT](/fr/power-local-llm/shell-gpt-review)",
            "À choisir si": "Vous voulez de l’aide pour les commandes shell",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[tgpt](/fr/power-local-llm/tgpt-review)",
            "À choisir si": "Vous voulez discuter sans fournir de clé API",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Fabric est-il gratuit ?",
            "a": "Le logiciel est sous licence MIT et gratuit. Un fournisseur cloud connecté facture selon ses propres conditions."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "Le projet propose un programme en ligne de commande et une interface web optionnelle ; il ne mentionne aucun installateur de bureau graphique."
          },
          {
            "q": "Puis-je écrire mes propres prompts ?",
            "a": "Oui. Définissez un dossier de Patterns personnels à la configuration, avec un sous-dossier contenant `system.md` par Pattern."
          },
          {
            "q": "D’autres applications peuvent-elles l’utiliser ?",
            "a": "Oui. Avec `fabric --serveOllama`, les clients compatibles Ollama voient les Patterns comme des modèles."
          },
          {
            "q": "Puis-je voir ce qui sera envoyé ?",
            "a": "Oui. `--dry-run` affiche la requête sans l’envoyer au modèle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Fabric convient à ceux qui travaillent au terminal, répètent les mêmes tâches d’IA et veulent choisir eux-mêmes le modèle qui les traite.",
          "Les réserves : la configuration se fait en ligne de commande, aucun modèle n’est fourni, plusieurs options d’entrée passent en ligne et PromptQuorum n’a pas testé la qualité des résultats des Patterns."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — installation, fournisseurs et usage.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — version et notes de publication.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — serveur, authentification et remarques HTTP.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — prérequis de l’interface web.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des assistants de chat IA locaux](/fr/power-local-llm/local-llm-chat-assistants-compared) — les clients de chat côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-ja.webp",
    "title": "Fabricレビュー：ターミナルで使うAIプロンプト集",
    "seoTitle": "Fabricレビュー：ターミナルで使えるAIプロンプト集",
    "intro": "Fabricは、Daniel Miessler氏が公開するオープンソースのコマンドラインツールで、「Patterns」と呼ぶ再利用可能なAIプロンプトをタスクごとに整理します。テキストをPatternに渡すと、設定したモデル（ローカルのOllamaやLM Studio、またはクラウド事業者）に送られます。本レビューでは、導入方法、ローカル利用、外部に出るデータ、代替ツールを解説します。",
    "metaDescription": "FabricはMITライセンスのコマンドラインツール。再利用できるAIプロンプトをOllama、LM Studio、クラウドのモデルで実行します。導入方法とデータの流れを解説。",
    "twitterDescription": "Fabricレビュー：ターミナルで再利用できるプロンプト。ローカルでもクラウドでも利用可能。資料を確認、実機テストは未実施。",
    "audience": "要約・分析・執筆に使うプロンプトを、好きなモデルで繰り返し使いたいターミナル利用者。",
    "readTime": "約4分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ai レビュー",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "ターミナル aiプロンプト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabricは、渡したテキストに「Patterns」という再利用可能なプロンプトを適用する、オープンソースのコマンドライン向けフレームワークです。** モデルは内蔵していません。OllamaやLM Studioを接続すればモデルへのリクエストは手元のパソコンに留まり、クラウド事業者を使えばその事業者へ送られます。本レビューはリポジトリと公式ドキュメントに基づくもので、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Fabricはローカルモデルで使えますか？",
        "answer": "はい。多数のクラウド事業者と並んで、OllamaとLM Studioがネイティブ対応として挙げられています。セットアップでどれを選ぶかで、テキストの送り先が決まります。",
        "bullets": [
          "MITライセンスで無料。クラウドの料金は各事業者に直接支払います。",
          "macOS、Linux、Windows向けのコマンドラインツールです。",
          "バージョン1.4.622は2026年12月21日に公開されました。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Fabricの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-fabric"
      },
      {
        "label": "ローカルで動く部分",
        "anchor": "local-setup"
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
            "text": "Fabricは、用意されたAIプロンプトや自作のプロンプトをテキストに適用するオープンソースのコマンドラインツールです。"
          },
          {
            "type": "plain-terms",
            "text": "要約などのタスクを選び、ターミナルから文章を渡すと、モデルの回答が返ってきます。"
          }
        ],
        "items": [
          "PatternはMarkdownで書かれ、タスク名で管理されるプロンプトです。",
          "自作のPatternは専用フォルダーに置け、更新で上書きされません。",
          "入力にはクリップボード、ファイル、Webページ、YouTubeの文字起こしが使えます。",
          "内蔵サーバーはREST APIとOllama互換モードを提供します。",
          "設定はターミナルで `fabric --setup` を実行して行います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fabricの入手",
        "content": [
          "**Fabricはコマンド1つで導入でき、その後 `fabric --setup` で事業者とモデルを選びます。** macOSとLinuxにはインストールスクリプトとHomebrew、WindowsにはPowerShellスクリプト、Winget、Scoopがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのFabric](https://github.com/danielmiessler/Fabric)"
          },
          {
            "項目": "macOS",
            "リンク": "`brew install fabric-ai`"
          },
          {
            "項目": "Windows",
            "リンク": "`winget install danielmiessler.Fabric`"
          },
          {
            "項目": "Linux",
            "リンク": "[インストールスクリプト](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "項目": "バイナリ",
            "リンク": "[最新リリース](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "項目": "背景",
            "リンク": "[作者の解説記事](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "ターミナル用のプログラムです。HomebrewとArchのパッケージではコマンド名が `fabric-ai` になり、READMEはエイリアス設定を勧めています。配布ファイルは圧縮されたバイナリで、グラフィカルなインストーラーではありません。PromptQuorumは専用の製品サイトを確認できませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Fabric"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Fabric": "1.4.622"
          },
          {
            "項目": "最終更新",
            "Fabric": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Fabric": "MIT"
          },
          {
            "項目": "対応環境",
            "Fabric": "Windows、macOS、Linux"
          },
          {
            "項目": "操作方法",
            "Fabric": "コマンドライン。Webアプリは任意"
          },
          {
            "項目": "ローカルモデル",
            "Fabric": "Ollama、LM Studio"
          },
          {
            "項目": "クラウドモデル",
            "Fabric": "OpenAI、Anthropic、Geminiなど"
          },
          {
            "項目": "APIサーバー",
            "Fabric": "RESTとOllama互換モード"
          },
          {
            "項目": "料金",
            "Fabric": "無料。クラウドは別途課金"
          },
          {
            "項目": "開発・保守",
            "Fabric": "Daniel Miessler氏と協力者"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Fabricでできること",
        "content": [
          "**Fabricはプロンプトを再利用できる道具として扱います。各Patternには名前があり、コマンドラインから実行します。** たとえばMacでは `pbpaste | fabric -p summarize` でクリップボードの文章を要約できます。",
          "リポジトリには、論文の要約、主張の分析、コードの解説、動画の要点抽出などのPattern集が含まれます。`--strategy` でChain-of-Thoughtなどの手法を追加でき、セッションやコンテキストにも対応します。",
          "Web画面もリポジトリに含まれます。これは別のアプリで、Node.js 18以降とインストール済みのFabricが必要です。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルで動く部分",
        "content": [
          "**Fabric本体は手元のパソコンで動き、モデルは選んだ事業者の場所で動きます。**",
          "既定のアドレスはOllamaが `http://localhost:11434`、LM Studioが `http://localhost:1234/v1` で、どちらも変更できます。必要な性能はそのサーバーで動かすモデル次第で、READMEにFabric自体の要件はありません。"
        ],
        "columns": [
          "処理",
          "実行場所"
        ],
        "rows": [
          {
            "処理": "Patternと設定",
            "実行場所": "ローカル（`~/.config/fabric`）"
          },
          {
            "処理": "モデル：OllamaまたはLM Studio",
            "実行場所": "自分のサーバー"
          },
          {
            "処理": "モデル：クラウド事業者",
            "実行場所": "事業者のサーバー"
          },
          {
            "処理": "Webページ入力（`-u`）",
            "実行場所": "オンライン（Jina AI経由）"
          },
          {
            "処理": "YouTube文字起こし（`-y`）",
            "実行場所": "オンライン（YouTube）"
          },
          {
            "処理": "Web検索オプション",
            "実行場所": "オンラインの検索サービス"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**クラウド事業者を使う場合、渡したテキストはその事業者に送信されます。** PromptQuorumはこのプロジェクトのプライバシーポリシーを確認できず、通信内容も調査していません。"
        ],
        "items": [
          "モデルへのリクエストを手元に留めるには、自分のパソコンのOllamaかLM Studioを選びます。",
          "Webページ取得、Web検索、YouTube関連の機能は、ローカルモデルでも外部サービスに接続します。",
          "APIサーバーは暗号化されていないHTTPです。公式資料は、ネットワークに公開する前にAPIキーとTLSリバースプロキシを使うよう勧めています。",
          "APIキーは管理者権限のキーで、持つ人はPatternや設定を変更できます。",
          "小型のローカルモデルは長いPatternへの追従が大型モデルより劣る可能性があります。PromptQuorumは未検証です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabricと代替ツール",
        "content": [
          "言語モデルを扱う、ほかのターミナル向けツールです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Fabric",
            "向いている場合": "拡張できるタスク別プロンプト集が欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[aichat](/ja/power-local-llm/aichat-review)",
            "向いている場合": "多数の事業者に対応し独自APIも持つクライアントが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[ShellGPT](/ja/power-local-llm/shell-gpt-review)",
            "向いている場合": "シェルコマンドの作成を助けてほしい",
            "料金": "無料"
          },
          {
            "ツール": "[tgpt](/ja/power-local-llm/tgpt-review)",
            "向いている場合": "自分のAPIキーなしで端末チャットを始めたい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Fabricは無料ですか？",
            "a": "ソフトウェアはMITライセンスで無料です。接続するクラウド事業者は、それぞれの条件で課金します。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "提供されるのはコマンドラインプログラムと任意のWeb画面で、グラフィカルなデスクトップ版インストーラーは案内されていません。"
          },
          {
            "q": "自分のプロンプトを作れますか？",
            "a": "はい。セットアップで独自Patternのフォルダーを指定し、Patternごとに `system.md` を含むフォルダーを作ります。"
          },
          {
            "q": "ほかのアプリから使えますか？",
            "a": "はい。`fabric --serveOllama` を使うと、Ollama APIに対応するクライアントからPatternがモデルとして見えます。"
          },
          {
            "q": "送信内容を事前に確認できますか？",
            "a": "はい。`--dry-run` はモデルに送らずにリクエストを表示します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Fabricは、ターミナルで作業し、同じAI作業を繰り返し、どのモデルに処理させるかを自分で決めたい人に向いています。",
          "注意点は、コマンドラインでの設定が必要なこと、モデルが付属しないこと、一部の入力機能がオンラインになること、そしてPromptQuorumがPatternの出力品質を検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — 導入方法、対応事業者、使い方。",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — バージョンとリリースノート。",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — サーバー、認証、HTTPの注意点。",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — Web画面の要件。",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — ライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットクライアントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-zh.webp",
    "title": "Fabric 评测：在终端里使用的 AI 提示词工具",
    "seoTitle": "Fabric 评测：在终端里复用 AI 提示词的开源命令行工具",
    "intro": "Fabric 是 Daniel Miessler 发布的开源命令行工具，把可重复使用的 AI 提示词（称为 Patterns）按任务整理。你把文本传给某个 Pattern，Fabric 就将其发送到你配置的模型：本地的 Ollama 或 LM Studio 服务器，或云端服务商。本文介绍安装方法、本地使用、哪些数据会离开你的电脑以及可对比的替代工具。",
    "metaDescription": "Fabric 是采用 MIT 许可证的命令行工具，提供可重复使用的 AI 提示词模式，支持 Ollama、LM Studio 和云端模型。本文介绍安装步骤、数据去向、API 服务器、使用限制与替代工具。",
    "twitterDescription": "Fabric 评测：终端里可复用的提示词，支持本地或云端模型。已核对资料来源，未做实机测试。",
    "audience": "希望用自选模型反复执行总结、分析和写作提示词的终端用户。",
    "readTime": "约 4 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ai 评测",
      "fabric 命令行",
      "fabric patterns",
      "fabric ollama",
      "终端 ai 提示词工具"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric 是一个开源命令行框架，把可重复使用的提示词 Patterns 应用到你传入的文本上。** 它不自带模型：接入 Ollama 或 LM Studio，模型请求就留在你的电脑上；接入云端服务商，请求就发送给对方。本评测依据代码仓库及其文档，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Fabric 能配合本地模型使用吗？",
        "answer": "可以。Ollama 和 LM Studio 与众多云端服务商一起被列为原生集成。你在设置时选择哪一个，决定了文本发往哪里。",
        "bullets": [
          "MIT 许可证，免费使用；云端服务商直接向你收费。",
          "适用于 macOS、Linux 和 Windows 的命令行工具。",
          "1.4.622 版本于 2026年12月21日发布。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Fabric",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-fabric"
      },
      {
        "label": "本地运行部分",
        "anchor": "local-setup"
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
            "text": "Fabric 是一个开源命令行工具，可把现成或自定义的 AI 提示词应用到你的文本上。"
          },
          {
            "type": "plain-terms",
            "text": "选择一个任务（例如总结），在终端把文字传进去，就能得到模型的回答。"
          }
        ],
        "items": [
          "Pattern 是用 Markdown 编写、按任务名称存放的提示词。",
          "自定义 Pattern 放在你自己的文件夹中，更新不会覆盖它们。",
          "输入可以来自剪贴板、文件、网页或 YouTube 字幕。",
          "内置服务器提供 REST API 和兼容 Ollama 的模式。",
          "在终端运行 `fabric --setup` 完成设置。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Fabric",
        "content": [
          "**一条命令即可安装 Fabric，然后用 `fabric --setup` 选择服务商和模型。** macOS 和 Linux 可用安装脚本或 Homebrew；Windows 可用 PowerShell 脚本、Winget 和 Scoop。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Fabric](https://github.com/danielmiessler/Fabric)"
          },
          {
            "项目": "macOS",
            "链接": "`brew install fabric-ai`"
          },
          {
            "项目": "Windows",
            "链接": "`winget install danielmiessler.Fabric`"
          },
          {
            "项目": "Linux",
            "链接": "[安装脚本](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "项目": "二进制文件",
            "链接": "[最新版本](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "项目": "背景",
            "链接": "[作者的介绍文章](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "这是一个终端程序。Homebrew 和 Arch 软件包中的命令名为 `fabric-ai`，README 建议设置别名。发布文件是压缩的二进制包，不是图形化安装程序。PromptQuorum 未发现单独的产品网站。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Fabric"
        ],
        "rows": [
          {
            "属性": "版本",
            "Fabric": "1.4.622"
          },
          {
            "属性": "最近更新",
            "Fabric": "2026年12月21日"
          },
          {
            "属性": "许可证",
            "Fabric": "MIT"
          },
          {
            "属性": "平台",
            "Fabric": "Windows、macOS、Linux"
          },
          {
            "属性": "界面",
            "Fabric": "命令行；可选网页应用"
          },
          {
            "属性": "本地模型",
            "Fabric": "Ollama、LM Studio"
          },
          {
            "属性": "云端模型",
            "Fabric": "OpenAI、Anthropic、Gemini 等"
          },
          {
            "属性": "API 服务器",
            "Fabric": "REST 及 Ollama 兼容模式"
          },
          {
            "属性": "价格",
            "Fabric": "免费；云端服务另行收费"
          },
          {
            "属性": "维护者",
            "Fabric": "Daniel Miessler 及贡献者"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Fabric 能做什么",
        "content": [
          "**Fabric 把提示词当作可复用的工具：每个 Pattern 都有名称，通过命令行调用。** 例如在 Mac 上运行 `pbpaste | fabric -p summarize` 即可总结剪贴板中的文字。",
          "仓库附带一套 Pattern 库，可用于总结论文、分析论断、解释代码、提取视频要点等。用 `--strategy` 可叠加 Chain-of-Thought 等推理策略，并支持会话和上下文。",
          "仓库中还包含网页界面。它是独立的应用，需要 Node.js 18 或更高版本以及已安装的 Fabric。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "哪些部分在本地运行",
        "content": [
          "**Fabric 本身运行在你的电脑上；模型运行在你所选服务商所在的位置。**",
          "Ollama 的默认地址是 `http://localhost:11434`，LM Studio 是 `http://localhost:1234/v1`，均可修改。硬件需求取决于该服务器运行的模型；README 未给出 Fabric 本身的要求。"
        ],
        "columns": [
          "环节",
          "运行位置"
        ],
        "rows": [
          {
            "环节": "Pattern 与设置",
            "运行位置": "本地，位于 `~/.config/fabric`"
          },
          {
            "环节": "模型：Ollama 或 LM Studio",
            "运行位置": "你自己的服务器"
          },
          {
            "环节": "模型：云端服务商",
            "运行位置": "服务商的服务器"
          },
          {
            "环节": "网页输入（`-u`）",
            "运行位置": "在线，经由 Jina AI"
          },
          {
            "环节": "YouTube 字幕（`-y`）",
            "运行位置": "在线，来自 YouTube"
          },
          {
            "环节": "网络搜索选项",
            "运行位置": "在线搜索服务"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**使用云端服务商时，你传入的文本会发送给该服务商。** PromptQuorum 未找到该项目的隐私政策，也未检查其网络流量。"
        ],
        "items": [
          "要让模型请求留在本地，请选择运行在自己电脑上的 Ollama 或 LM Studio。",
          "网页抓取、网络搜索和 YouTube 功能即使配合本地模型也会访问外部服务。",
          "API 服务器使用未加密的 HTTP。文档建议在对网络开放前设置 API 密钥并使用 TLS 反向代理。",
          "API 密钥是管理员密钥：持有者可以修改 Pattern 和配置。",
          "小型本地模型执行长 Pattern 的效果可能不如大型模型；PromptQuorum 未做测试。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric 与替代工具",
        "content": [
          "其他用于调用语言模型的终端工具。"
        ],
        "columns": [
          "工具",
          "适用场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Fabric",
            "适用场景": "需要可扩展的任务提示词库",
            "价格": "免费"
          },
          {
            "工具": "[aichat](/zh/power-local-llm/aichat-review)",
            "适用场景": "需要支持多家服务商并自带 API 服务器的客户端",
            "价格": "免费"
          },
          {
            "工具": "[ShellGPT](/zh/power-local-llm/shell-gpt-review)",
            "适用场景": "需要辅助编写 Shell 命令",
            "价格": "免费"
          },
          {
            "工具": "[tgpt](/zh/power-local-llm/tgpt-review)",
            "适用场景": "不想自备 API 密钥就在终端聊天",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Fabric 免费吗？",
            "a": "软件采用 MIT 许可证，免费使用。所接入的云端服务商按其自身条款收费。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "项目提供命令行程序和可选的网页界面，未列出图形化桌面安装程序。"
          },
          {
            "q": "可以编写自己的提示词吗？",
            "a": "可以。在设置中指定自定义 Pattern 文件夹，每个 Pattern 建一个包含 `system.md` 的子文件夹。"
          },
          {
            "q": "其他应用能调用它吗？",
            "a": "能。运行 `fabric --serveOllama` 后，支持 Ollama API 的客户端会把 Pattern 显示为模型。"
          },
          {
            "q": "能提前查看发送内容吗？",
            "a": "能。`--dry-run` 会显示请求内容而不发送给模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Fabric 适合在终端工作、经常重复同类 AI 任务、并希望自行决定由哪个模型处理的用户。",
          "需要注意：设置要用命令行完成，不附带模型，部分输入功能需要联网，并且 PromptQuorum 未测试其 Pattern 的输出质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — 安装方法、服务商与用法。",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — 版本号与发布说明。",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — 服务器、身份验证与 HTTP 注意事项。",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — 网页界面的运行要求。",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — 许可证。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天客户端横向对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-es.webp",
    "title": "Análisis de Fabric: prompts de IA en la terminal",
    "seoTitle": "Análisis de Fabric: prompts de IA en tu terminal",
    "intro": "Fabric es una herramienta de línea de comandos de código abierto, creada por Daniel Miessler, que ordena por tareas prompts de IA reutilizables llamados Patterns. Envías un texto a un Pattern y Fabric lo manda al modelo configurado: un servidor local de Ollama o LM Studio, o un proveedor en la nube. Este análisis cubre la instalación, el uso local, qué sale de tu equipo y las alternativas.",
    "metaDescription": "Fabric es una herramienta de terminal con licencia MIT para prompts de IA reutilizables. Funciona con Ollama, LM Studio y la nube. Instalación y datos.",
    "twitterDescription": "Análisis de Fabric: prompts reutilizables en la terminal, con modelos locales o en la nube. Fuentes revisadas, sin pruebas propias.",
    "audience": "Usuarios de terminal que quieren prompts reutilizables para resumir, analizar y escribir con el modelo que elijan.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ia análisis",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "herramienta de prompts terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric es un marco de línea de comandos de código abierto que aplica prompts reutilizables, los Patterns, al texto que le envías.** No trae modelo propio: con Ollama o LM Studio las peticiones al modelo se quedan en tu ordenador; con un proveedor en la nube se envían a él. Este análisis se basa en el repositorio y su documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Fabric con modelos locales?",
        "answer": "Sí. Ollama y LM Studio figuran como integraciones nativas, junto a muchos proveedores en la nube. Lo que elijas al configurarlo decide adónde va tu texto.",
        "bullets": [
          "Licencia MIT y gratuito; los proveedores en la nube te cobran directamente.",
          "Programa de línea de comandos para macOS, Linux y Windows.",
          "La versión 1.4.622 se publicó el 21 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Instalar Fabric",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-fabric"
      },
      {
        "label": "Qué se ejecuta en local",
        "anchor": "local-setup"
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
            "text": "Fabric es una herramienta de terminal de código abierto que aplica a tu texto prompts de IA ya preparados o propios."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una tarea, como resumir, le envías un texto desde la terminal y recibes la respuesta del modelo."
          }
        ],
        "items": [
          "Un Pattern es un prompt escrito en Markdown y guardado con el nombre de una tarea.",
          "Tus Patterns privados van en tu propia carpeta; las actualizaciones no los sobrescriben.",
          "La entrada puede venir del portapapeles, un archivo, una página web o una transcripción de YouTube.",
          "Un servidor integrado ofrece una API REST y un modo compatible con Ollama.",
          "La configuración se hace en la terminal con `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Instalar Fabric",
        "content": [
          "**Fabric se instala con un solo comando; después, `fabric --setup` permite elegir proveedor y modelo.** En macOS y Linux hay un script de instalación y Homebrew; en Windows, un script de PowerShell, Winget y Scoop."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Código fuente",
            "Enlace": "[Fabric en GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "`brew install fabric-ai`"
          },
          {
            "Elemento": "Windows",
            "Enlace": "`winget install danielmiessler.Fabric`"
          },
          {
            "Elemento": "Linux",
            "Enlace": "[Script de instalación](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "Elemento": "Binarios",
            "Enlace": "[Última versión](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "Elemento": "Contexto",
            "Enlace": "[Artículo del autor](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "Es un programa de terminal. Homebrew y el paquete de Arch llaman al comando `fabric-ai`; el README propone un alias. Los archivos publicados son binarios comprimidos, no instaladores gráficos. PromptQuorum no encontró un sitio web de producto aparte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Aspecto",
          "Fabric"
        ],
        "rows": [
          {
            "Aspecto": "Versión",
            "Fabric": "1.4.622"
          },
          {
            "Aspecto": "Última actualización",
            "Fabric": "21 de diciembre de 2026"
          },
          {
            "Aspecto": "Licencia",
            "Fabric": "MIT"
          },
          {
            "Aspecto": "Plataforma",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "Aspecto": "Interfaz",
            "Fabric": "Línea de comandos; app web opcional"
          },
          {
            "Aspecto": "Modelos locales",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "Aspecto": "Modelos en la nube",
            "Fabric": "OpenAI, Anthropic, Gemini y otros"
          },
          {
            "Aspecto": "Servidor API",
            "Fabric": "REST y modo compatible con Ollama"
          },
          {
            "Aspecto": "Precio",
            "Fabric": "Gratis; la nube se cobra aparte"
          },
          {
            "Aspecto": "Mantenimiento",
            "Fabric": "Daniel Miessler y colaboradores"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Qué hace Fabric",
        "content": [
          "**Fabric trata los prompts como herramientas reutilizables: cada Pattern tiene un nombre y se aplica desde la línea de comandos.** Por ejemplo, `pbpaste | fabric -p summarize` resume el texto del portapapeles en un Mac.",
          "El repositorio incluye una biblioteca de Patterns, por ejemplo para resumir artículos académicos, analizar afirmaciones, explicar código o extraer las ideas clave de un vídeo. Con `--strategy` puedes añadir estrategias como Chain-of-Thought, y admite sesiones y contextos.",
          "El repositorio incluye además una interfaz web. Es una aplicación aparte que necesita Node.js 18 o posterior y Fabric instalado."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Qué se ejecuta en local",
        "content": [
          "**Fabric se ejecuta en tu ordenador; el modelo se ejecuta donde esté tu proveedor.**",
          "La dirección predeterminada es `http://localhost:11434` para Ollama y `http://localhost:1234/v1` para LM Studio; ambas se pueden cambiar. El hardware necesario depende del modelo de ese servidor; el README no indica ninguno para Fabric."
        ],
        "columns": [
          "Paso",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Paso": "Patterns y ajustes",
            "Dónde se ejecuta": "En local, en `~/.config/fabric`"
          },
          {
            "Paso": "Modelo: Ollama o LM Studio",
            "Dónde se ejecuta": "Tu propio servidor"
          },
          {
            "Paso": "Modelo: proveedor en la nube",
            "Dónde se ejecuta": "Servidores del proveedor"
          },
          {
            "Paso": "Página web de entrada (`-u`)",
            "Dónde se ejecuta": "En línea, mediante Jina AI"
          },
          {
            "Paso": "Transcripción de YouTube (`-y`)",
            "Dónde se ejecuta": "En línea, desde YouTube"
          },
          {
            "Paso": "Opciones de búsqueda web",
            "Dónde se ejecuta": "Servicios de búsqueda en línea"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Con un proveedor en la nube, el texto que envías a Fabric llega a ese proveedor.** PromptQuorum no encontró una política de privacidad del proyecto ni inspeccionó su tráfico."
        ],
        "items": [
          "Para que las peticiones al modelo no salgan de tu equipo, usa Ollama o LM Studio en tu propia máquina.",
          "El scraping, la búsqueda web y las opciones de YouTube contactan servicios externos incluso con un modelo local.",
          "El servidor API usa HTTP sin cifrar. La documentación aconseja una clave API y un proxy inverso TLS antes de exponerlo en una red.",
          "La clave API es de administrador: quien la tenga puede cambiar Patterns y configuración.",
          "Un modelo local pequeño puede seguir peor un Pattern largo que uno grande; PromptQuorum no lo ha probado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric frente a las alternativas",
        "content": [
          "Otras herramientas de terminal para trabajar con modelos de lenguaje."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Fabric",
            "Elígela si": "Quieres una biblioteca ampliable de prompts por tarea",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[aichat](/es/power-local-llm/aichat-review)",
            "Elígela si": "Quieres un cliente con muchos proveedores y servidor API propio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[ShellGPT](/es/power-local-llm/shell-gpt-review)",
            "Elígela si": "Quieres ayuda para escribir comandos de shell",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[tgpt](/es/power-local-llm/tgpt-review)",
            "Elígela si": "Quieres chatear en la terminal sin clave API propia",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Fabric es gratis?",
            "a": "El software tiene licencia MIT y es gratuito. Un proveedor en la nube conectado cobra según sus propias condiciones."
          },
          {
            "q": "¿Hay una aplicación de escritorio?",
            "a": "El proyecto ofrece un programa de línea de comandos y una interfaz web opcional; no anuncia un instalador gráfico de escritorio."
          },
          {
            "q": "¿Puedo escribir mis propios prompts?",
            "a": "Sí. Define en la configuración una carpeta de Patterns propios, con una subcarpeta y un archivo `system.md` por Pattern."
          },
          {
            "q": "¿Pueden usarlo otras aplicaciones?",
            "a": "Sí. Con `fabric --serveOllama`, los clientes que hablan la API de Ollama ven los Patterns como modelos."
          },
          {
            "q": "¿Puedo ver antes lo que se enviará?",
            "a": "Sí. `--dry-run` muestra la petición sin enviarla al modelo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Fabric encaja con quienes trabajan en la terminal, repiten las mismas tareas de IA y quieren decidir qué modelo las resuelve.",
          "Las reservas: hay que configurarlo por línea de comandos, no trae modelo propio, varias opciones de entrada salen a internet y PromptQuorum no ha probado la calidad de los resultados de sus Patterns."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — instalación, proveedores y uso.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — versión y notas de publicación.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — servidor, autenticación y avisos sobre HTTP.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — requisitos de la interfaz web.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — licencia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de asistentes de chat de IA local](/es/power-local-llm/local-llm-chat-assistants-compared) — clientes de chat comparados.",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-pt.webp",
    "title": "Análise do Fabric: prompts de IA no terminal",
    "seoTitle": "Análise do Fabric: prompts de IA no seu terminal",
    "intro": "Fabric é uma ferramenta de linha de comando de código aberto, criada por Daniel Miessler, que organiza por tarefa prompts de IA reutilizáveis chamados Patterns. Você envia um texto para um Pattern e o Fabric o repassa ao modelo configurado: um servidor local Ollama ou LM Studio, ou um provedor na nuvem. Esta análise cobre instalação, uso local, o que sai da sua máquina e as alternativas.",
    "metaDescription": "Fabric é uma ferramenta de terminal com licença MIT para prompts de IA reutilizáveis. Funciona com Ollama, LM Studio e nuvem. Instalação e dados.",
    "twitterDescription": "Análise do Fabric: prompts reutilizáveis no terminal, com modelos locais ou na nuvem. Fontes conferidas, sem testes próprios.",
    "audience": "Quem usa o terminal e quer prompts reutilizáveis para resumir, analisar e escrever com o modelo que escolher.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ia análise",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "ferramenta de prompts no terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric é uma estrutura de linha de comando de código aberto que aplica prompts reutilizáveis, os Patterns, ao texto que você envia.** Ele não traz modelo próprio: com Ollama ou LM Studio, as requisições ao modelo ficam no seu computador; com um provedor na nuvem, são enviadas a ele. Esta análise se baseia no repositório e na documentação, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Fabric funciona com modelos locais?",
        "answer": "Sim. Ollama e LM Studio aparecem como integrações nativas, ao lado de muitos provedores na nuvem. A escolha feita na configuração define para onde vai o seu texto.",
        "bullets": [
          "Licença MIT e gratuito; provedores na nuvem cobram diretamente de você.",
          "Programa de linha de comando para macOS, Linux e Windows.",
          "A versão 1.4.622 foi lançada em 21 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Instalar o Fabric",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-fabric"
      },
      {
        "label": "O que roda localmente",
        "anchor": "local-setup"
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
            "text": "Fabric é uma ferramenta de terminal de código aberto que aplica prompts de IA prontos ou próprios ao seu texto."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe uma tarefa, como resumir, envia um texto pelo terminal e recebe a resposta do modelo."
          }
        ],
        "items": [
          "Um Pattern é um prompt escrito em Markdown e salvo com o nome de uma tarefa.",
          "Patterns particulares ficam em uma pasta sua; as atualizações não os sobrescrevem.",
          "A entrada pode vir da área de transferência, de um arquivo, de uma página web ou de uma transcrição do YouTube.",
          "Um servidor integrado oferece uma API REST e um modo compatível com Ollama.",
          "A configuração é feita no terminal com `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Instalar o Fabric",
        "content": [
          "**O Fabric é instalado com um comando; depois, `fabric --setup` permite escolher provedor e modelo.** No macOS e no Linux há um script de instalação e o Homebrew; no Windows, um script do PowerShell, Winget e Scoop."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Código-fonte",
            "Link": "[Fabric no GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "Item": "macOS",
            "Link": "`brew install fabric-ai`"
          },
          {
            "Item": "Windows",
            "Link": "`winget install danielmiessler.Fabric`"
          },
          {
            "Item": "Linux",
            "Link": "[Script de instalação](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "Item": "Binários",
            "Link": "[Versão mais recente](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "Item": "Contexto",
            "Link": "[Artigo do autor](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "É um programa de terminal. O Homebrew e o pacote do Arch chamam o comando de `fabric-ai`; o README sugere um alias. Os arquivos publicados são binários compactados, não instaladores gráficos. O PromptQuorum não encontrou um site de produto separado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Aspecto",
          "Fabric"
        ],
        "rows": [
          {
            "Aspecto": "Versão",
            "Fabric": "1.4.622"
          },
          {
            "Aspecto": "Última atualização",
            "Fabric": "21 de dezembro de 2026"
          },
          {
            "Aspecto": "Licença",
            "Fabric": "MIT"
          },
          {
            "Aspecto": "Plataforma",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "Aspecto": "Interface",
            "Fabric": "Linha de comando; app web opcional"
          },
          {
            "Aspecto": "Modelos locais",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "Aspecto": "Modelos na nuvem",
            "Fabric": "OpenAI, Anthropic, Gemini e outros"
          },
          {
            "Aspecto": "Servidor de API",
            "Fabric": "REST e modo compatível com Ollama"
          },
          {
            "Aspecto": "Preço",
            "Fabric": "Grátis; a nuvem é cobrada à parte"
          },
          {
            "Aspecto": "Manutenção",
            "Fabric": "Daniel Miessler e colaboradores"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "O que o Fabric faz",
        "content": [
          "**O Fabric trata prompts como ferramentas reutilizáveis: cada Pattern tem um nome e é aplicado pela linha de comando.** Por exemplo, `pbpaste | fabric -p summarize` resume o texto da área de transferência no Mac.",
          "O repositório traz uma biblioteca de Patterns, por exemplo para resumir artigos acadêmicos, analisar afirmações, explicar código ou extrair os pontos principais de vídeos. Com `--strategy` é possível acrescentar estratégias como Chain-of-Thought, e há suporte a sessões e contextos.",
          "O repositório também inclui uma interface web. É um aplicativo separado que exige Node.js 18 ou mais recente e o Fabric instalado."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "O que roda localmente",
        "content": [
          "**O Fabric roda no seu computador; o modelo roda onde estiver o seu provedor.**",
          "O endereço padrão é `http://localhost:11434` para o Ollama e `http://localhost:1234/v1` para o LM Studio; ambos podem ser alterados. O hardware necessário depende do modelo nesse servidor; o README não informa nenhum para o Fabric."
        ],
        "columns": [
          "Etapa",
          "Onde roda"
        ],
        "rows": [
          {
            "Etapa": "Patterns e configurações",
            "Onde roda": "Local, em `~/.config/fabric`"
          },
          {
            "Etapa": "Modelo: Ollama ou LM Studio",
            "Onde roda": "Seu próprio servidor"
          },
          {
            "Etapa": "Modelo: provedor na nuvem",
            "Onde roda": "Servidores do provedor"
          },
          {
            "Etapa": "Página web como entrada (`-u`)",
            "Onde roda": "Online, via Jina AI"
          },
          {
            "Etapa": "Transcrição do YouTube (`-y`)",
            "Onde roda": "Online, do YouTube"
          },
          {
            "Etapa": "Opções de busca na web",
            "Onde roda": "Serviços de busca online"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Com um provedor na nuvem, o texto enviado ao Fabric é transmitido a esse provedor.** O PromptQuorum não encontrou uma política de privacidade do projeto e não inspecionou o tráfego."
        ],
        "items": [
          "Para manter as requisições ao modelo locais, use Ollama ou LM Studio na sua própria máquina.",
          "Extração de páginas, busca na web e opções do YouTube acessam serviços externos mesmo com modelo local.",
          "O servidor de API usa HTTP sem criptografia. A documentação recomenda chave de API e proxy reverso com TLS antes de expô-lo na rede.",
          "A chave de API é de administrador: quem a tiver pode alterar Patterns e configurações.",
          "Um modelo local pequeno pode seguir pior um Pattern longo do que um grande; o PromptQuorum não testou isso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric e as alternativas",
        "content": [
          "Outras ferramentas de terminal para trabalhar com modelos de linguagem."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Fabric",
            "Escolha se": "Você quer uma biblioteca expansível de prompts por tarefa",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[aichat](/pt/power-local-llm/aichat-review)",
            "Escolha se": "Você quer um cliente com vários provedores e servidor de API próprio",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[ShellGPT](/pt/power-local-llm/shell-gpt-review)",
            "Escolha se": "Você quer ajuda para escrever comandos de shell",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[tgpt](/pt/power-local-llm/tgpt-review)",
            "Escolha se": "Você quer conversar no terminal sem chave de API própria",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Fabric é gratuito?",
            "a": "O software tem licença MIT e é gratuito. Um provedor na nuvem conectado cobra conforme as próprias condições."
          },
          {
            "q": "Existe aplicativo para desktop?",
            "a": "O projeto oferece um programa de linha de comando e uma interface web opcional; não há instalador gráfico de desktop anunciado."
          },
          {
            "q": "Posso criar meus próprios prompts?",
            "a": "Sim. Defina na configuração uma pasta de Patterns próprios, com uma subpasta e um arquivo `system.md` por Pattern."
          },
          {
            "q": "Outros aplicativos podem usá-lo?",
            "a": "Sim. Com `fabric --serveOllama`, clientes que usam a API do Ollama veem os Patterns como modelos."
          },
          {
            "q": "Posso ver antes o que será enviado?",
            "a": "Sim. `--dry-run` mostra a requisição sem enviá-la ao modelo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Fabric serve a quem trabalha no terminal, repete as mesmas tarefas de IA e quer decidir qual modelo as executa.",
          "As ressalvas: a configuração é feita por linha de comando, não há modelo próprio, várias opções de entrada acessam a internet e o PromptQuorum não testou a qualidade dos resultados dos Patterns."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — instalação, provedores e uso.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — versão e notas de lançamento.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — servidor, autenticação e avisos sobre HTTP.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — requisitos da interface web.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — licença."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Comparativo de assistentes de chat de IA local](/pt/power-local-llm/local-llm-chat-assistants-compared) — clientes de chat lado a lado.",
          "[Diretório de aplicativos de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-ar.webp",
    "title": "مراجعة Fabric: أنماط أوامر الذكاء الاصطناعي في الطرفية",
    "seoTitle": "مراجعة Fabric: أنماط أوامر ذكاء اصطناعي جاهزة للطرفية",
    "intro": "Fabric أداة مفتوحة المصدر لسطر الأوامر من Daniel Miessler، ترتب أوامر الذكاء الاصطناعي القابلة لإعادة الاستخدام، المسماة Patterns، حسب المهمة. تمرر النص إلى أحد الأنماط فيرسله Fabric إلى النموذج الذي أعددته: خادم محلي مثل Ollama أو LM Studio، أو مزود سحابي. تتناول هذه المراجعة التثبيت والاستخدام المحلي وما يغادر جهازك والبدائل.",
    "metaDescription": "Fabric أداة سطر أوامر برخصة MIT لأوامر ذكاء اصطناعي قابلة لإعادة الاستخدام، تعمل مع Ollama وLM Studio والنماذج السحابية. التثبيت ومسار البيانات.",
    "twitterDescription": "مراجعة Fabric: أوامر قابلة لإعادة الاستخدام في الطرفية مع نماذج محلية أو سحابية. تم فحص المصادر دون تجربة عملية.",
    "audience": "مستخدمو الطرفية الذين يريدون أوامر متكررة للتلخيص والتحليل والكتابة مع النموذج الذي يختارونه.",
    "readTime": "4 دقائق قراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "مراجعة fabric",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "أداة أوامر ذكاء اصطناعي للطرفية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric إطار مفتوح المصدر لسطر الأوامر يطبق أوامر جاهزة قابلة لإعادة الاستخدام، تسمى Patterns، على النص الذي تمرره إليه.** لا يتضمن نموذجاً خاصاً به: مع Ollama أو LM Studio تبقى طلبات النموذج على حاسوبك، ومع مزود سحابي تُرسل إليه. تستند هذه المراجعة إلى المستودع ووثائقه، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Fabric مع النماذج المحلية؟",
        "answer": "نعم. يرد Ollama وLM Studio ضمن التكاملات الأصلية إلى جانب مزودين سحابيين كثيرين. اختيارك أثناء الإعداد يحدد وجهة نصك.",
        "bullets": [
          "رخصة MIT والاستخدام مجاني؛ يحاسبك المزودون السحابيون مباشرة.",
          "برنامج سطر أوامر لأنظمة macOS وLinux وWindows.",
          "صدر الإصدار 1.4.622 في 21 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Fabric",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-fabric"
      },
      {
        "label": "ما يعمل محلياً",
        "anchor": "local-setup"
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
            "text": "Fabric أداة سطر أوامر مفتوحة المصدر تطبق على نصك أوامر ذكاء اصطناعي جاهزة أو من إعدادك."
          },
          {
            "type": "plain-terms",
            "text": "تختار مهمة مثل التلخيص، وترسل النص من الطرفية، فتحصل على رد النموذج."
          }
        ],
        "items": [
          "النمط (Pattern) أمر مكتوب بصيغة Markdown ومحفوظ باسم مهمة.",
          "يمكنك حفظ أنماطك الخاصة في مجلدك، ولا تستبدلها التحديثات.",
          "يمكن أن يأتي الإدخال من الحافظة أو ملف أو صفحة ويب أو نص فيديو من YouTube.",
          "يوفر خادم مدمج واجهة REST API ووضعاً متوافقاً مع Ollama.",
          "يتم الإعداد في الطرفية بالأمر `fabric --setup`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Fabric",
        "content": [
          "**يُثبَّت Fabric بأمر واحد، ثم تختار المزود والنموذج بالأمر `fabric --setup`.** في macOS وLinux يوجد سكربت تثبيت وHomebrew، وفي Windows سكربت PowerShell وWinget وScoop."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Fabric على GitHub](https://github.com/danielmiessler/Fabric)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "`brew install fabric-ai`"
          },
          {
            "العنصر": "Windows",
            "الرابط": "`winget install danielmiessler.Fabric`"
          },
          {
            "العنصر": "Linux",
            "الرابط": "[سكربت التثبيت](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "العنصر": "الملفات التنفيذية",
            "الرابط": "[أحدث إصدار](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "العنصر": "الخلفية",
            "الرابط": "[مقال المؤلف](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "هذا برنامج يعمل في الطرفية. يسمي Homebrew وحزمة Arch الأمر `fabric-ai`، ويقترح ملف README إنشاء اسم بديل. ملفات الإصدار ملفات تنفيذية مضغوطة وليست مثبتات رسومية. لم يجد PromptQuorum موقعاً منفصلاً للمنتج."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Fabric"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Fabric": "1.4.622"
          },
          {
            "السمة": "آخر تحديث",
            "Fabric": "21 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "Fabric": "MIT"
          },
          {
            "السمة": "المنصة",
            "Fabric": "Windows وmacOS وLinux"
          },
          {
            "السمة": "الواجهة",
            "Fabric": "سطر الأوامر؛ تطبيق ويب اختياري"
          },
          {
            "السمة": "النماذج المحلية",
            "Fabric": "Ollama وLM Studio"
          },
          {
            "السمة": "النماذج السحابية",
            "Fabric": "OpenAI وAnthropic وGemini وغيرها"
          },
          {
            "السمة": "خادم API",
            "Fabric": "REST ووضع متوافق مع Ollama"
          },
          {
            "السمة": "السعر",
            "Fabric": "مجاني؛ المزود السحابي يحاسبك"
          },
          {
            "السمة": "الصيانة",
            "Fabric": "Daniel Miessler والمساهمون"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "ماذا يفعل Fabric",
        "content": [
          "**يتعامل Fabric مع الأوامر كأدوات قابلة لإعادة الاستخدام: لكل نمط اسم ويُطبَّق من سطر الأوامر.** مثلاً يلخص الأمر `pbpaste | fabric -p summarize` النص الموجود في حافظة جهاز Mac.",
          "يتضمن المستودع مكتبة أنماط لمهام مثل تلخيص الأبحاث وتحليل الادعاءات وشرح الشيفرة واستخراج أهم النقاط من الفيديوهات. ويمكن إضافة استراتيجيات مثل Chain-of-Thought بالخيار `--strategy`، كما يدعم الجلسات والسياقات.",
          "ويتضمن المستودع أيضاً واجهة ويب، وهي تطبيق منفصل يتطلب Node.js بالإصدار 18 أو أحدث وتثبيت Fabric."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ما يعمل محلياً",
        "content": [
          "**يعمل Fabric نفسه على حاسوبك، أما النموذج فيعمل حيث يوجد المزود.**",
          "العنوان الافتراضي لـ Ollama هو `http://localhost:11434` ولـ LM Studio هو `http://localhost:1234/v1`، ويمكن تغيير كليهما. تتوقف متطلبات العتاد على النموذج الذي يشغله ذلك الخادم؛ ولا يذكر ملف README متطلبات لـ Fabric."
        ],
        "columns": [
          "الخطوة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "الخطوة": "الأنماط والإعدادات",
            "مكان التنفيذ": "محلياً في `~/.config/fabric`"
          },
          {
            "الخطوة": "النموذج: Ollama أو LM Studio",
            "مكان التنفيذ": "خادمك الخاص"
          },
          {
            "الخطوة": "النموذج: مزود سحابي",
            "مكان التنفيذ": "خوادم المزود"
          },
          {
            "الخطوة": "صفحة ويب كمدخل (`-u`)",
            "مكان التنفيذ": "عبر الإنترنت من خلال Jina AI"
          },
          {
            "الخطوة": "نص فيديو YouTube (`-y`)",
            "مكان التنفيذ": "عبر الإنترنت من YouTube"
          },
          {
            "الخطوة": "خيارات البحث في الويب",
            "مكان التنفيذ": "خدمات بحث على الإنترنت"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**مع مزود سحابي يُرسل النص الذي تمرره إلى ذلك المزود.** لم يجد PromptQuorum سياسة خصوصية للمشروع ولم يفحص حركة بياناته."
        ],
        "items": [
          "لإبقاء طلبات النموذج محلية، استخدم Ollama أو LM Studio على جهازك.",
          "خيارات جلب صفحات الويب والبحث وYouTube تتصل بخدمات خارجية حتى مع نموذج محلي.",
          "يستخدم خادم API بروتوكول HTTP غير المشفر. تنصح الوثائق بمفتاح API ووكيل عكسي بتشفير TLS قبل إتاحته على الشبكة.",
          "مفتاح API مفتاح إداري: من يملكه يستطيع تغيير الأنماط والإعدادات.",
          "قد يتبع النموذج المحلي الصغير النمط الطويل بدقة أقل من النموذج الكبير؛ لم يختبر PromptQuorum ذلك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric مقارنة بالبدائل",
        "content": [
          "أدوات طرفية أخرى للعمل مع النماذج اللغوية."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Fabric",
            "اخترها إذا": "أردت مكتبة أوامر حسب المهام يمكنك توسيعها",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[aichat](/ar/power-local-llm/aichat-review)",
            "اخترها إذا": "أردت عميلاً يدعم مزودين كثيرين وله خادم API",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[ShellGPT](/ar/power-local-llm/shell-gpt-review)",
            "اخترها إذا": "أردت مساعدة في كتابة أوامر الصدفة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[tgpt](/ar/power-local-llm/tgpt-review)",
            "اخترها إذا": "أردت الدردشة في الطرفية دون مفتاح API خاص",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Fabric مجاني؟",
            "a": "البرنامج مرخص برخصة MIT ومجاني. أما المزود السحابي الذي تربطه فيحاسبك وفق شروطه."
          },
          {
            "q": "هل يوجد تطبيق لسطح المكتب؟",
            "a": "يقدم المشروع برنامج سطر أوامر وواجهة ويب اختيارية، ولا يذكر مثبتاً رسومياً لسطح المكتب."
          },
          {
            "q": "هل يمكنني كتابة أوامري الخاصة؟",
            "a": "نعم. حدد أثناء الإعداد مجلداً لأنماطك، وأنشئ لكل نمط مجلداً يحوي ملف `system.md`."
          },
          {
            "q": "هل تستطيع تطبيقات أخرى استخدامه؟",
            "a": "نعم. بالأمر `fabric --serveOllama` ترى العملاء المتوافقة مع Ollama الأنماط على أنها نماذج."
          },
          {
            "q": "هل يمكنني معاينة ما سيُرسل؟",
            "a": "نعم. يعرض الخيار `--dry-run` الطلب دون إرساله إلى النموذج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Fabric من يعمل في الطرفية ويكرر مهام الذكاء الاصطناعي نفسها ويريد أن يقرر بنفسه أي نموذج ينفذها.",
          "التحفظات: يتطلب إعداداً بسطر الأوامر، ولا يأتي بنموذج خاص، وبعض خيارات الإدخال تتصل بالإنترنت، ولم يختبر PromptQuorum جودة مخرجات أنماطه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — التثبيت والمزودون والاستخدام.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — الإصدار وملاحظاته.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — الخادم والمصادقة وملاحظات HTTP.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — متطلبات واجهة الويب.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — الترخيص."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة المحليين](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة عملاء الدردشة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/fabric-review-hero-ko.webp",
    "title": "Fabric 리뷰: 터미널에서 쓰는 AI 프롬프트 패턴",
    "seoTitle": "Fabric 리뷰: 터미널용 AI 프롬프트 패턴 도구",
    "intro": "Fabric은 Daniel Miessler가 공개한 오픈소스 명령줄 도구로, Patterns라고 부르는 재사용 가능한 AI 프롬프트를 작업별로 정리합니다. 텍스트를 패턴에 전달하면 설정해 둔 모델, 즉 로컬 Ollama나 LM Studio 서버 또는 클라우드 업체로 보냅니다. 이 리뷰는 설치, 로컬 사용, 외부로 나가는 데이터, 대안을 다룹니다.",
    "metaDescription": "Fabric은 MIT 라이선스의 명령줄 도구로, 재사용 가능한 AI 프롬프트를 Ollama, LM Studio, 클라우드 모델에서 실행합니다. 설치 방법, 데이터 흐름, 제한 사항을 정리했습니다.",
    "twitterDescription": "Fabric 리뷰: 터미널에서 재사용하는 프롬프트, 로컬 또는 클라우드 모델 지원. 자료 확인, 직접 테스트는 하지 않음.",
    "audience": "원하는 모델로 요약, 분석, 작성 프롬프트를 반복해서 쓰려는 터미널 사용자.",
    "readTime": "4분 분량",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fabric review",
    "targetKeywords": [
      "fabric ai 리뷰",
      "fabric cli",
      "fabric patterns",
      "fabric ollama",
      "터미널 ai 프롬프트 도구"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fabric은 입력한 텍스트에 재사용 가능한 프롬프트인 Patterns를 적용하는 오픈소스 명령줄 프레임워크입니다.** 자체 모델은 없습니다. Ollama나 LM Studio를 연결하면 모델 요청이 내 컴퓨터에 머물고, 클라우드 업체를 쓰면 그쪽으로 전송됩니다. 이 리뷰는 저장소와 문서를 바탕으로 하며 직접 테스트한 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Fabric은 로컬 모델로 쓸 수 있습니까?",
        "answer": "예. 여러 클라우드 업체와 함께 Ollama와 LM Studio가 기본 연동으로 안내되어 있습니다. 설정에서 무엇을 고르느냐에 따라 텍스트가 가는 곳이 정해집니다.",
        "bullets": [
          "MIT 라이선스로 무료이며, 클라우드 비용은 업체가 직접 청구합니다.",
          "macOS, Linux, Windows용 명령줄 도구입니다.",
          "1.4.622 버전은 2026년 12월 21일에 출시되었습니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Fabric 설치",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-fabric"
      },
      {
        "label": "로컬에서 실행되는 부분",
        "anchor": "local-setup"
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
            "text": "Fabric은 준비된 AI 프롬프트나 직접 만든 프롬프트를 텍스트에 적용하는 오픈소스 명령줄 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "요약 같은 작업을 고르고 터미널에서 글을 넘기면 모델의 답이 돌아옵니다."
          }
        ],
        "items": [
          "패턴은 Markdown으로 작성해 작업 이름으로 보관하는 프롬프트입니다.",
          "개인 패턴은 별도 폴더에 두며 업데이트가 덮어쓰지 않습니다.",
          "입력은 클립보드, 파일, 웹페이지, YouTube 자막에서 가져올 수 있습니다.",
          "내장 서버는 REST API와 Ollama 호환 모드를 제공합니다.",
          "설정은 터미널에서 `fabric --setup`으로 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fabric 설치",
        "content": [
          "**명령 한 줄로 설치한 뒤 `fabric --setup`으로 업체와 모델을 고릅니다.** macOS와 Linux는 설치 스크립트와 Homebrew를, Windows는 PowerShell 스크립트, Winget, Scoop을 제공합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Fabric](https://github.com/danielmiessler/Fabric)"
          },
          {
            "항목": "macOS",
            "링크": "`brew install fabric-ai`"
          },
          {
            "항목": "Windows",
            "링크": "`winget install danielmiessler.Fabric`"
          },
          {
            "항목": "Linux",
            "링크": "[설치 스크립트](https://github.com/danielmiessler/Fabric#one-line-install-recommended)"
          },
          {
            "항목": "바이너리",
            "링크": "[최신 릴리스](https://github.com/danielmiessler/Fabric/releases/latest)"
          },
          {
            "항목": "배경",
            "링크": "[개발자의 소개 글](https://danielmiessler.com/p/fabric-origin-story)"
          }
        ],
        "note": "터미널 프로그램입니다. Homebrew와 Arch 패키지에서는 명령 이름이 `fabric-ai`이며 README는 별칭 설정을 권합니다. 배포 파일은 압축된 바이너리이며 그래픽 설치 프로그램이 아닙니다. PromptQuorum은 별도의 제품 웹사이트를 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Fabric"
        ],
        "rows": [
          {
            "속성": "버전",
            "Fabric": "1.4.622"
          },
          {
            "속성": "최근 업데이트",
            "Fabric": "2026년 12월 21일"
          },
          {
            "속성": "라이선스",
            "Fabric": "MIT"
          },
          {
            "속성": "플랫폼",
            "Fabric": "Windows, macOS, Linux"
          },
          {
            "속성": "인터페이스",
            "Fabric": "명령줄, 웹 앱은 선택"
          },
          {
            "속성": "로컬 모델",
            "Fabric": "Ollama, LM Studio"
          },
          {
            "속성": "클라우드 모델",
            "Fabric": "OpenAI, Anthropic, Gemini 등"
          },
          {
            "속성": "API 서버",
            "Fabric": "REST 및 Ollama 호환 모드"
          },
          {
            "속성": "가격",
            "Fabric": "무료, 클라우드는 별도 과금"
          },
          {
            "속성": "관리",
            "Fabric": "Daniel Miessler와 기여자"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fabric",
        "title": "Fabric이 하는 일",
        "content": [
          "**Fabric은 프롬프트를 재사용 가능한 도구로 다룹니다. 각 패턴에는 이름이 있고 명령줄에서 실행합니다.** 예를 들어 Mac에서 `pbpaste | fabric -p summarize`를 실행하면 클립보드의 글을 요약합니다.",
          "저장소에는 논문 요약, 주장 분석, 코드 설명, 영상 핵심 추출 등을 위한 패턴 모음이 들어 있습니다. `--strategy`로 Chain-of-Thought 같은 전략을 더할 수 있고 세션과 컨텍스트도 지원합니다.",
          "저장소에는 웹 화면도 포함되어 있습니다. 별도의 앱이며 Node.js 18 이상과 설치된 Fabric이 필요합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬에서 실행되는 부분",
        "content": [
          "**Fabric 자체는 내 컴퓨터에서 실행되고, 모델은 선택한 업체가 있는 곳에서 실행됩니다.**",
          "기본 주소는 Ollama가 `http://localhost:11434`, LM Studio가 `http://localhost:1234/v1`이며 둘 다 바꿀 수 있습니다. 필요한 사양은 해당 서버의 모델에 따라 다르며, README에는 Fabric 자체의 요구 사양이 없습니다."
        ],
        "columns": [
          "단계",
          "실행 위치"
        ],
        "rows": [
          {
            "단계": "패턴과 설정",
            "실행 위치": "로컬, `~/.config/fabric`"
          },
          {
            "단계": "모델: Ollama 또는 LM Studio",
            "실행 위치": "내 서버"
          },
          {
            "단계": "모델: 클라우드 업체",
            "실행 위치": "업체 서버"
          },
          {
            "단계": "웹페이지 입력(`-u`)",
            "실행 위치": "온라인, Jina AI 경유"
          },
          {
            "단계": "YouTube 자막(`-y`)",
            "실행 위치": "온라인, YouTube"
          },
          {
            "단계": "웹 검색 옵션",
            "실행 위치": "온라인 검색 서비스"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**클라우드 업체를 쓰면 입력한 텍스트가 해당 업체로 전송됩니다.** PromptQuorum은 이 프로젝트의 개인정보 처리방침을 찾지 못했고 통신 내용도 점검하지 않았습니다."
        ],
        "items": [
          "모델 요청을 로컬에 두려면 내 컴퓨터의 Ollama나 LM Studio를 선택하십시오.",
          "웹페이지 수집, 웹 검색, YouTube 기능은 로컬 모델을 써도 외부 서비스에 접속합니다.",
          "API 서버는 암호화되지 않은 HTTP를 사용합니다. 문서는 네트워크에 공개하기 전에 API 키와 TLS 리버스 프록시를 권합니다.",
          "API 키는 관리자 키로, 가진 사람은 패턴과 설정을 바꿀 수 있습니다.",
          "작은 로컬 모델은 긴 패턴을 큰 모델보다 덜 충실히 따를 수 있습니다. PromptQuorum은 이를 테스트하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fabric과 대안",
        "content": [
          "언어 모델을 다루는 다른 터미널 도구입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Fabric",
            "이럴 때 선택": "확장 가능한 작업별 프롬프트 모음이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[aichat](/ko/power-local-llm/aichat-review)",
            "이럴 때 선택": "여러 업체를 지원하고 자체 API 서버가 있는 클라이언트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[ShellGPT](/ko/power-local-llm/shell-gpt-review)",
            "이럴 때 선택": "셸 명령 작성을 도와줄 도구가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[tgpt](/ko/power-local-llm/tgpt-review)",
            "이럴 때 선택": "개인 API 키 없이 터미널 채팅을 시작하고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Fabric은 무료입니까?",
            "a": "소프트웨어는 MIT 라이선스로 무료입니다. 연결한 클라우드 업체는 자체 조건에 따라 과금합니다."
          },
          {
            "q": "데스크톱 앱이 있습니까?",
            "a": "명령줄 프로그램과 선택형 웹 화면을 제공하며, 그래픽 데스크톱 설치 프로그램은 안내되어 있지 않습니다."
          },
          {
            "q": "직접 프롬프트를 만들 수 있습니까?",
            "a": "예. 설정에서 개인 패턴 폴더를 지정하고 패턴마다 `system.md` 파일이 든 폴더를 만듭니다."
          },
          {
            "q": "다른 앱에서 사용할 수 있습니까?",
            "a": "예. `fabric --serveOllama`를 실행하면 Ollama API를 쓰는 클라이언트에서 패턴이 모델로 보입니다."
          },
          {
            "q": "전송 내용을 미리 볼 수 있습니까?",
            "a": "예. `--dry-run`은 모델에 보내지 않고 요청 내용을 보여 줍니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Fabric은 터미널에서 일하며 같은 AI 작업을 반복하고, 어떤 모델이 처리할지 직접 정하려는 사람에게 맞습니다.",
          "유의할 점은 명령줄 설정이 필요하고, 모델이 포함되지 않으며, 일부 입력 기능이 온라인이고, PromptQuorum이 패턴의 결과 품질을 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/danielmiessler/Fabric) — 설치, 지원 업체, 사용법.",
          "[Release 1.4.622](https://github.com/danielmiessler/Fabric/releases/tag/v1.4.622) — 버전과 릴리스 노트.",
          "[REST API](https://github.com/danielmiessler/Fabric/blob/main/docs/rest-api.md) — 서버, 인증, HTTP 관련 안내.",
          "[Web app README](https://github.com/danielmiessler/Fabric/blob/main/web/README.md) — 웹 화면 요구 사항.",
          "[LICENSE](https://github.com/danielmiessler/Fabric/blob/main/LICENSE) — 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 클라이언트 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
