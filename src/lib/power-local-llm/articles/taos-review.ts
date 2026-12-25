// taOS Review: self-hosted web desktop for AI agents
// Slug: taos-review
// Sources (all read 2026-12-25, no hands-on testing): taos.my (home, privacy, terms, changelog), github.com/jaylfc/taOS (README, release
// v1.0.0-beta.63 of 2026-12-16, master commits up to 2026-12-22, scripts/install-server.sh, tinyagentos/auto_update.py, auth_middleware.py).
// HQ GB from the terms page. No prices typed. No pictures (owner rule 2026-12-25).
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
    "title": "taOS Opens to Your Network and Sends a Ping by Default",
    "seoTitle": "taOS Opens to Your Network and Sends a Ping by Default",
    "intro": "taOS is a self-hosted desktop in the browser for running AI agents, published by the developer jaylfc and described on its [website](https://taos.my). The release reviewed is 1.0.0-beta.63, and the last update to the code was on 22 December 2026. This review is based on the website, the repository and the legal pages, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "taOS review: beta web desktop for AI agents on Linux, macOS and single-board computers. What the installer opens on your network and how to limit it.",
    "twitterDescription": "taOS review: the installed service listens on all network interfaces and sends an install-count ping unless you switch it off.",
    "audience": "Self-hosters who want several AI agents on a home server or single-board computer.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "originalSource": "https://taos.my/",
    "nugget": {
      "angle": "listens on all network interfaces and sends an install ping by default",
      "fact": "The server installer sets TAOS_HOST=0.0.0.0 for the service, and the update code sends an anonymous version-check ping to taos.my unless it is switched off.",
      "sourceUrl": "https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "taOS Review",
    "targetKeywords": [
      "taOS review",
      "taOS agents",
      "taOS install",
      "taOS self-hosted",
      "taOS orange pi",
      "taOS privacy",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS turns a Linux box, Mac or single-board computer into a web desktop where AI agents run.** **The installer makes it reachable from your whole network on port 6969, and an anonymous install ping is on by default.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does taOS open up after installation?",
        "answer": "The server installer sets the service to listen on all network interfaces. The update code also sends an anonymous version check to taos.my, which you can switch off in Settings or with `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "Beta software, by the project's own description.",
          "Local models through rkllama, Ollama or llama.cpp; cloud models are optional.",
          "Free under AGPL-3.0."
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
        "label": "Before You Install taOS",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is taOS?",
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
            "text": "taOS is an open-source web desktop that hosts AI agents, their shared memory and an app store on hardware you own."
          },
          {
            "type": "plain-terms",
            "text": "You install it on a spare computer, open it in a browser and set up assistants that can chat, remember things and use tools."
          }
        ],
        "items": [
          "Listens on all network interfaces after the standard install.",
          "Anonymous version-check ping is on unless you disable it.",
          "Release 1.0.0-beta.63, last code update 22 December 2026.",
          "Beta: the project says some catalog installs will fail."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install taOS",
        "content": "**Treat it as a server on your network: create the account right after installing and do not expose the port to the internet.**",
        "items": [
          "Not said up front: the [installer](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) sets `TAOS_HOST=0.0.0.0`, and the [update code](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) sends a ping unless disabled.",
          "First visit: browsers are sent to a setup page where the first account is created, so do this before anyone else on the network can.",
          "Installation: the documented command pipes a script into `sudo sh` and adds system packages; where Node.js is older than 22, it upgrades it from NodeSource.",
          "Workers: the Linux worker setup creates a privileged LXC container whose processes run as root.",
          "Alternatives: [CoWork OS](/power-local-llm/cowork-os-review), [Octop](/power-local-llm/octop-review) or [Agent Zero](/power-local-llm/agent-zero-review)."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested taOS."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is taOS?",
        "content": [
          "**taOS is a platform, not a single chat app.** You get a desktop in the browser with bundled apps, agents built on a range of frameworks, group chat between them and a memory system called taOSmd.",
          "It can add more machines as workers and pull apps, plugins and models from its catalog. The [project](https://github.com/jaylfc/taOS) describes a native desktop edition as coming, not installable yet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "itemHeadings": true,
        "content": [
          "**Run the install script on Linux or macOS; on Windows the documented route is WSL2.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux / macOS",
            "How to get it": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) run with sudo (system service) or without (user service)"
          },
          {
            "Option": "Windows",
            "How to get it": "inside WSL2 with Ubuntu"
          },
          {
            "Option": "Web interface",
            "How to get it": "port 6969 on the host"
          },
          {
            "Option": "Website",
            "How to get it": "[taos.my](https://taos.my)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "Option": "Source code",
            "How to get it": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "Option": "Price and licence",
            "How to get it": "Free, AGPL-3.0; paid remote access (taOSgo) announced"
          },
          {
            "Option": "Last update",
            "How to get it": "22 December 2026 (release 1.0.0-beta.63 of 16 December)"
          }
        ],
        "note": "Release reviewed: 1.0.0-beta.63, which the changelog marks as a security fix, so older installs should update. The project puts platform memory use at about 345 MB before models and agents."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The project describes these building blocks.**"
        ],
        "items": [
          "**Agents:** a wizard picks framework and model and deploys into an isolated container.",
          "**Shared memory:** taOSmd stores conversations and notes locally, with capture switches per category.",
          "**App store:** more than a hundred catalog entries, plus MCP server plugins.",
          "**Cluster:** other computers can join as workers for model inference.",
          "**Local or cloud:** local backends by default, cloud providers only if you add them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**By the project's description your content stays on the host unless you connect something outside; the version check below is sent by default.** State lives in `~/tinyagentos/data`, the folder to back up. A cloud model receives whatever you send it.",
          "According to the [privacy policy](https://taos.my/privacy.html), the version check carries a random device identifier, the version and a coarse platform name, and no IP address is stored for it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The privacy policy covers the website and account service; we did not inspect network traffic."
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
            "App": "[CoWork OS](/power-local-llm/cowork-os-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop agent with approval profiles"
          },
          {
            "App": "[Octop](/power-local-llm/octop-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted agent teams for households or small teams"
          },
          {
            "App": "[Agent Zero](/power-local-llm/agent-zero-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Autonomous agent for a web page or terminal"
          }
        ],
        "note": "Check current platforms and prices on each page; none was tested against taOS."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is taOS ready for daily use?",
            "a": "The project calls it beta software for testers. It reports daily use on an Orange Pi 5 Plus and says some catalog installs will fail."
          },
          {
            "q": "Which hardware has been verified?",
            "a": "The README lists Orange Pi 5 Plus and 5 Pro, Fedora, Debian and WSL2. macOS was verified in early betas only."
          },
          {
            "q": "How do I stop the install ping?",
            "a": "Set `TAOS_NO_UPDATE_PING=1` for the service, or turn off the update ping in Settings."
          },
          {
            "q": "Can it run without the internet?",
            "a": "The project says it can run fully offline with local models. Installation, updates and catalog downloads need a connection."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "taOS is worth a look for people who enjoy running their own server and accept beta software. Put it on a trusted network, decide about the ping, and choose a simpler desktop agent if you only need one assistant."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[taos.my](https://taos.my) — project website",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — features, install paths, verified hardware and beta notice",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — network settings of the installed service",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — version-check ping and how to disable it",
          "[Privacy policy](https://taos.my/privacy.html) — what the ping carries",
          "[Terms of service](https://taos.my/terms.html) — operator and governing law",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — security release of 16 December 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — latest changes, 22 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[CoWork OS Review](/power-local-llm/cowork-os-review) — desktop agent with approval profiles.",
          "[Octop Review](/power-local-llm/octop-review) — self-hosted team of agents.",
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
    "title": "taOS lauscht standardmäßig im Netz und meldet sich",
    "seoTitle": "taOS lauscht standardmäßig im Netz und meldet sich",
    "intro": "taOS ist ein selbst gehosteter Desktop im Browser für KI-Agenten, veröffentlicht vom Entwickler jaylfc und beschrieben auf der [Website](https://taos.my). Besprochen wird Version 1.0.0-beta.63; die letzte Änderung am Code stammt vom 22. Dezember 2026. Grundlage sind Website, Repository und Rechtstexte, gelesen am 25. Dezember 2026; PromptQuorum hat taOS weder installiert noch getestet.",
    "metaDescription": "taOS Review: Beta-Web-Desktop für KI-Agenten auf Linux, macOS und Einplatinenrechnern. Was der Installer im Netz öffnet und wie Sie das begrenzen.",
    "twitterDescription": "taOS Review: Der installierte Dienst lauscht auf allen Netzwerkschnittstellen und sendet eine Zähl-Meldung, solange Sie sie nicht abschalten.",
    "audience": "Selbsthoster, die mehrere KI-Agenten auf einem Heimserver oder Einplatinenrechner betreiben wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "taOS Review",
    "targetKeywords": [
      "taos review",
      "taos agenten",
      "taos installieren",
      "taos selbst hosten",
      "taos orange pi",
      "taos datenschutz",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS macht aus einem Linux-Rechner, Mac oder Einplatinenrechner einen Web-Desktop, auf dem KI-Agenten laufen.** **Der Installer macht ihn im ganzen Netz über Port 6969 erreichbar, und eine anonyme Zähl-Meldung ist voreingestellt aktiv.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was öffnet taOS nach der Installation?",
        "answer": "Der Server-Installer lässt den Dienst auf allen Netzwerkschnittstellen lauschen. Außerdem sendet der Update-Code eine anonyme Versionsabfrage an taos.my, abschaltbar in den Einstellungen oder mit `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "Beta-Software nach Angabe des Projekts.",
          "Lokale Modelle über rkllama, Ollama oder llama.cpp; Cloud-Modelle optional.",
          "Kostenlos unter AGPL-3.0."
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
        "label": "Bevor Sie taOS installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist taOS?",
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
            "text": "taOS ist ein quelloffener Web-Desktop, der KI-Agenten, ihr gemeinsames Gedächtnis und einen App-Store auf eigener Hardware bereitstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es auf einem freien Rechner, öffnen es im Browser und richten Assistenten ein, die chatten, sich erinnern und Werkzeuge nutzen."
          }
        ],
        "items": [
          "Lauscht nach der Standardinstallation auf allen Netzwerkschnittstellen.",
          "Anonyme Versionsabfrage aktiv, solange Sie sie nicht abschalten.",
          "Version 1.0.0-beta.63, letzte Code-Änderung 22. Dezember 2026.",
          "Beta: Laut Projekt schlagen manche Katalog-Installationen fehl."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie taOS installieren",
        "content": "**Behandeln Sie es als Server in Ihrem Netz: Legen Sie das Konto direkt nach der Installation an und geben Sie den Port nicht ins Internet frei.**",
        "items": [
          "Nicht auf den ersten Blick sichtbar: Der [Installer](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) setzt `TAOS_HOST=0.0.0.0`, und der [Update-Code](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) sendet eine Meldung, sofern nicht abgeschaltet.",
          "Erster Besuch: Browser landen auf einer Einrichtungsseite, auf der das erste Konto entsteht. Erledigen Sie das, bevor es jemand anderes im Netz tut.",
          "Installation: Der dokumentierte Befehl leitet ein Skript in `sudo sh` und installiert Systempakete; ein Node.js älter als Version 22 wird über NodeSource aktualisiert.",
          "Worker: Die Linux-Einrichtung eines Workers erstellt einen privilegierten LXC-Container, dessen Prozesse als root laufen.",
          "Alternativen: [CoWork OS](/de/power-local-llm/cowork-os-review), [Octop](/de/power-local-llm/octop-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review)."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat taOS nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist taOS?",
        "content": [
          "**taOS ist eine Plattform, keine einzelne Chat-App.** Sie erhalten einen Desktop im Browser mit mitgelieferten Apps, Agenten auf verschiedenen Frameworks, Gruppenchats zwischen ihnen und das Gedächtnissystem taOSmd.",
          "Weitere Rechner lassen sich als Worker hinzufügen; Apps, Plugins und Modelle kommen aus dem Katalog. Eine native Desktop-Ausgabe ist laut [Projekt](https://github.com/jaylfc/taOS) geplant und noch nicht installierbar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "itemHeadings": true,
        "content": [
          "**Führen Sie unter Linux oder macOS das Installationsskript aus; unter Windows ist WSL2 der dokumentierte Weg.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Linux / macOS",
            "So bekommen Sie es": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) mit sudo (Systemdienst) oder ohne (Benutzerdienst)"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "in WSL2 mit Ubuntu"
          },
          {
            "Option": "Weboberfläche",
            "So bekommen Sie es": "Port 6969 auf dem Host"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[taos.my](https://taos.my)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "Option": "Preis und Lizenz",
            "So bekommen Sie es": "Kostenlos, AGPL-3.0; kostenpflichtiger Fernzugriff (taOSgo) angekündigt"
          },
          {
            "Option": "Letztes Update",
            "So bekommen Sie es": "22. Dezember 2026 (Version 1.0.0-beta.63 vom 16. Dezember)"
          }
        ],
        "note": "Besprochene Version: 1.0.0-beta.63, laut Änderungsprotokoll eine Sicherheitskorrektur; ältere Installationen sollten aktualisiert werden. Den Speicherbedarf der Plattform ohne Modelle und Agenten gibt das Projekt mit etwa 345 MB an."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Software kann",
        "content": [
          "**Das Projekt beschreibt diese Bausteine.**"
        ],
        "items": [
          "**Agenten:** ein Assistent wählt Framework und Modell und stellt sie in einem abgeschotteten Container bereit.",
          "**Gemeinsames Gedächtnis:** taOSmd speichert Gespräche und Notizen lokal, mit Schaltern je Kategorie.",
          "**App-Store:** über hundert Katalogeinträge und dazu MCP-Server-Plugins.",
          "**Cluster:** weitere Rechner können als Worker für die Modellinferenz beitreten.",
          "**Lokal oder Cloud:** standardmäßig lokale Backends, Cloud-Anbieter nur, wenn Sie sie hinzufügen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Projekt bleiben Ihre Inhalte auf dem Host, solange Sie nichts Externes anbinden; die unten genannte Versionsabfrage wird standardmäßig gesendet.** Alles liegt in `~/tinyagentos/data`, dem zu sichernden Ordner. Ein Cloud-Modell erhält, was Sie ihm schicken.",
          "Laut [Datenschutzerklärung](https://taos.my/privacy.html) enthält die Versionsabfrage eine zufällige Gerätekennung, die Version und einen groben Plattformnamen; eine IP-Adresse wird dafür nicht gespeichert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Erklärung betrifft Website und Kontodienst; den Netzwerkverkehr haben wir nicht untersucht."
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
            "App": "[CoWork OS](/de/power-local-llm/cowork-os-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Agent mit Freigabeprofilen"
          },
          {
            "App": "[Octop](/de/power-local-llm/octop-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Selbst gehostete Agenten-Teams für Haushalte oder kleine Gruppen"
          },
          {
            "App": "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Autonomer Agent für Webseite oder Terminal"
          }
        ],
        "note": "Prüfen Sie aktuelle Plattformen und Preise auf den jeweiligen Seiten; keine wurde gegen taOS getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist taOS für den Alltag reif?",
            "a": "Das Projekt nennt es Beta-Software für Tester. Es berichtet von täglichem Einsatz auf einem Orange Pi 5 Plus und sagt, dass manche Katalog-Installationen fehlschlagen."
          },
          {
            "q": "Welche Hardware ist geprüft?",
            "a": "Die README nennt Orange Pi 5 Plus und 5 Pro, Fedora, Debian und WSL2. macOS wurde nur in frühen Betas geprüft."
          },
          {
            "q": "Wie schalte ich die Meldung ab?",
            "a": "Setzen Sie für den Dienst `TAOS_NO_UPDATE_PING=1` oder deaktivieren Sie die Update-Meldung in den Einstellungen."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Laut Projekt läuft es mit lokalen Modellen vollständig offline. Installation, Updates und Katalog-Downloads brauchen eine Verbindung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "taOS lohnt einen Blick für alle, die gern einen eigenen Server betreiben und Beta-Software akzeptieren. Stellen Sie es in ein vertrauenswürdiges Netz, entscheiden Sie über die Meldung, und wählen Sie einen einfacheren Desktop-Agenten, wenn ein Assistent genügt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[taos.my](https://taos.my) — Website des Projekts",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — Funktionen, Installationswege, geprüfte Hardware und Beta-Hinweis",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — Netzwerkeinstellungen des Dienstes",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — Versionsabfrage und wie man sie abschaltet",
          "[Privacy policy](https://taos.my/privacy.html) — Inhalt der Meldung",
          "[Terms of service](https://taos.my/terms.html) — Betreiber und anwendbares Recht",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — Sicherheitsversion vom 16. Dezember 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — letzte Änderungen, 22. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[CoWork OS Review](/de/power-local-llm/cowork-os-review) — Desktop-Agent mit Freigabeprofilen.",
          "[Octop Review](/de/power-local-llm/octop-review) — selbst gehostetes Agenten-Team.",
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
    "title": "taOS écoute sur tout le réseau et envoie un signal",
    "seoTitle": "taOS écoute sur tout le réseau et envoie un signal",
    "intro": "taOS est un bureau auto-hébergé dans le navigateur pour faire tourner des agents d'IA, publié par le développeur jaylfc et présenté sur son [site](https://taos.my). La version examinée est la 1.0.0-beta.63 ; la dernière modification du code date du 22 décembre 2026. Cet avis repose sur le site, le dépôt et les pages légales, consultés le 25 décembre 2026 ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "Avis taOS : bureau web bêta pour agents d'IA sur Linux, macOS et cartes uniques. Ce que l'installateur ouvre sur le réseau et comment le limiter.",
    "twitterDescription": "Avis taOS : le service installé écoute sur toutes les interfaces réseau et envoie un signal de comptage tant qu'il n'est pas désactivé.",
    "audience": "Les adeptes de l'auto-hébergement qui veulent plusieurs agents d'IA sur un serveur domestique ou une carte.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis taOS",
    "targetKeywords": [
      "avis taos",
      "taos agents",
      "installer taos",
      "taos auto-hébergé",
      "taos orange pi",
      "taos confidentialité",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS transforme un PC Linux, un Mac ou une carte en bureau web où tournent des agents d'IA.** **L'installateur le rend accessible à tout le réseau sur le port 6969, et un signal anonyme de comptage est actif par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu'ouvre taOS après l'installation ?",
        "answer": "L'installateur serveur fait écouter le service sur toutes les interfaces réseau. Le code de mise à jour envoie aussi une vérification de version anonyme à taos.my, désactivable dans les réglages ou avec `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "Logiciel en bêta, selon le projet.",
          "Modèles locaux via rkllama, Ollama ou llama.cpp ; cloud facultatif.",
          "Gratuit sous AGPL-3.0."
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
        "label": "Avant d'installer taOS",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que taOS ?",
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
            "text": "taOS est un bureau web open source qui héberge des agents d'IA, leur mémoire commune et un magasin d'applications sur votre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Vous l'installez sur une machine libre, l'ouvrez dans un navigateur et créez des assistants qui discutent, mémorisent et utilisent des outils."
          }
        ],
        "items": [
          "Après l'installation standard, écoute sur toutes les interfaces réseau.",
          "Vérification anonyme de version active sauf désactivation.",
          "Version 1.0.0-beta.63, dernier changement de code le 22 décembre 2026.",
          "Bêta : selon le projet, certaines installations du catalogue échouent."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer taOS",
        "content": "**Traitez-le comme un serveur de votre réseau : créez le compte juste après l'installation et n'ouvrez pas le port à Internet.**",
        "items": [
          "Non dit d'emblée : l'[installateur](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) fixe `TAOS_HOST=0.0.0.0` et le [code de mise à jour](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) envoie un signal sauf désactivation.",
          "Première visite : le navigateur arrive sur une page de configuration où naît le premier compte ; faites-le avant qu'un autre utilisateur du réseau le fasse.",
          "Installation : la commande documentée envoie un script vers `sudo sh` et ajoute des paquets système ; un Node.js antérieur à la version 22 est mis à niveau depuis NodeSource.",
          "Workers : la configuration d'un worker Linux crée un conteneur LXC privilégié dont les processus tournent en root.",
          "Alternatives : [CoWork OS](/fr/power-local-llm/cowork-os-review), [Octop](/fr/power-local-llm/octop-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review)."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé taOS."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que taOS ?",
        "content": [
          "**taOS est une plateforme, pas une simple application de discussion.** Vous obtenez un bureau dans le navigateur avec des applications intégrées, des agents bâtis sur plusieurs frameworks, des discussions de groupe et la mémoire taOSmd.",
          "D'autres machines peuvent rejoindre comme workers ; applications, plugins et modèles viennent du catalogue. Une édition de bureau native est annoncée par le [projet](https://github.com/jaylfc/taOS), pas encore installable."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l'obtenir",
        "itemHeadings": true,
        "content": [
          "**Lancez le script sous Linux ou macOS ; sous Windows, la voie documentée est WSL2.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Linux / macOS",
            "Comment l'obtenir": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) avec sudo (service système) ou sans (service utilisateur)"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "dans WSL2 avec Ubuntu"
          },
          {
            "Option": "Interface web",
            "Comment l'obtenir": "port 6969 de la machine"
          },
          {
            "Option": "Site officiel",
            "Comment l'obtenir": "[taos.my](https://taos.my)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "Option": "Prix et licence",
            "Comment l'obtenir": "Gratuit, AGPL-3.0 ; accès distant payant (taOSgo) annoncé"
          },
          {
            "Option": "Dernière mise à jour",
            "Comment l'obtenir": "22 décembre 2026 (version 1.0.0-beta.63 du 16 décembre)"
          }
        ],
        "note": "Version examinée : 1.0.0-beta.63, notée comme correctif de sécurité ; les installations plus anciennes doivent être mises à jour. Le projet estime la mémoire de la plateforme à environ 345 Mo hors modèles et agents."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l'outil",
        "content": [
          "**Le projet décrit ces briques.**"
        ],
        "items": [
          "**Agents :** un assistant choisit framework et modèle et les déploie dans un conteneur isolé.",
          "**Mémoire commune :** taOSmd garde conversations et notes en local, avec des interrupteurs par catégorie.",
          "**Magasin d'applications :** plus d'une centaine d'entrées, plus des plugins MCP.",
          "**Cluster :** d'autres ordinateurs peuvent rejoindre comme workers d'inférence.",
          "**Local ou cloud :** backends locaux par défaut, cloud seulement si vous l'ajoutez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon le projet, vos contenus restent sur l'hôte tant que rien d'externe n'est connecté ; la vérification de version ci-dessous est envoyée par défaut.** Tout se trouve dans `~/tinyagentos/data`, le dossier à sauvegarder. Un modèle cloud reçoit ce que vous lui envoyez.",
          "Selon la [politique de confidentialité](https://taos.my/privacy.html), la vérification contient un identifiant aléatoire, la version et un nom de plateforme approximatif, sans adresse IP conservée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La politique couvre le site et le compte ; nous n'avons pas inspecté le trafic réseau."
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
            "App": "[CoWork OS](/fr/power-local-llm/cowork-os-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent de bureau avec profils d'approbation"
          },
          {
            "App": "[Octop](/fr/power-local-llm/octop-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Équipes d'agents auto-hébergées pour foyers ou petits groupes"
          },
          {
            "App": "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent autonome, web ou terminal"
          }
        ],
        "note": "Vérifiez les plateformes et les prix actuels sur chaque page ; aucune n'a été testée face à taOS."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "taOS est-il prêt pour le quotidien ?",
            "a": "Le projet le présente comme une bêta pour testeurs. Il rapporte un usage quotidien sur Orange Pi 5 Plus et prévient que certaines installations du catalogue échouent."
          },
          {
            "q": "Quel matériel est vérifié ?",
            "a": "Le README cite Orange Pi 5 Plus et 5 Pro, Fedora, Debian et WSL2. macOS n'a été vérifié que sur les premières bêtas."
          },
          {
            "q": "Comment arrêter le signal ?",
            "a": "Définissez `TAOS_NO_UPDATE_PING=1` pour le service ou désactivez-le dans les réglages."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "Selon le projet, il tourne entièrement hors ligne avec des modèles locaux. Installation, mises à jour et téléchargements demandent une connexion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "taOS mérite un essai si vous aimez gérer votre serveur et acceptez une bêta. Placez-le sur un réseau de confiance, décidez pour le signal, et préférez un agent de bureau plus simple si un seul assistant suffit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[taos.my](https://taos.my) — site du projet",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — fonctions, installation, matériel vérifié et avis de bêta",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — réglages réseau du service",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — vérification de version et désactivation",
          "[Privacy policy](https://taos.my/privacy.html) — contenu de l'envoi",
          "[Terms of service](https://taos.my/terms.html) — exploitant et droit applicable",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — version de sécurité du 16 décembre 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — derniers changements, 22 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis CoWork OS](/fr/power-local-llm/cowork-os-review) — agent de bureau avec profils d'approbation.",
          "[Avis Octop](/fr/power-local-llm/octop-review) — équipe d'agents auto-hébergée.",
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
    "title": "taOS escucha en toda tu red y envía avisos por defecto",
    "seoTitle": "taOS escucha en toda tu red y envía avisos por defecto",
    "intro": "taOS es un escritorio autoalojado en el navegador para ejecutar agentes de IA, publicado por el desarrollador jaylfc y descrito en su [sitio](https://taos.my). La versión reseñada es la 1.0.0-beta.63 y el último cambio del código es del 22 de diciembre de 2026. La reseña se basa en el sitio, el repositorio y las páginas legales, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Reseña de taOS: escritorio web en beta para agentes de IA en Linux, macOS y placas. Qué abre el instalador en tu red y cómo limitarlo sin sorpresas.",
    "twitterDescription": "Reseña de taOS: el servicio instalado escucha en todas las interfaces de red y envía un aviso de recuento salvo que lo desactives.",
    "audience": "Quienes autoalojan y quieren varios agentes de IA en un servidor doméstico o una placa.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de taOS",
    "targetKeywords": [
      "reseña taos",
      "taos agentes",
      "instalar taos",
      "taos autoalojado",
      "taos orange pi",
      "taos privacidad",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS convierte un equipo Linux, un Mac o una placa en un escritorio web donde corren agentes de IA.** **El instalador lo hace accesible desde toda tu red en el puerto 6969 y un aviso anónimo de recuento viene activado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué abre taOS tras instalarse?",
        "answer": "El instalador de servidor deja el servicio escuchando en todas las interfaces de red. Además, el código de actualización envía una comprobación de versión anónima a taos.my, que se desactiva en Ajustes o con `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "Software en beta según el propio proyecto.",
          "Modelos locales con rkllama, Ollama o llama.cpp; la nube es opcional.",
          "Gratis bajo AGPL-3.0."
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
        "label": "Antes de instalar taOS",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es taOS?",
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
            "text": "taOS es un escritorio web de código abierto que aloja agentes de IA, su memoria compartida y una tienda de apps en tu propio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas en un equipo libre, lo abres en el navegador y creas asistentes que conversan, recuerdan y usan herramientas."
          }
        ],
        "items": [
          "Tras la instalación estándar escucha en todas las interfaces de red.",
          "Comprobación anónima de versión activa salvo que la desactives.",
          "Versión 1.0.0-beta.63, último cambio de código el 22 de diciembre de 2026.",
          "Beta: según el proyecto, algunas instalaciones del catálogo fallan."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar taOS",
        "content": "**Trátalo como un servidor de tu red: crea la cuenta nada más instalar y no abras el puerto a Internet.**",
        "items": [
          "Lo que no se ve de entrada: el [instalador](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) fija `TAOS_HOST=0.0.0.0` y el [código de actualización](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) envía un aviso salvo desactivación.",
          "Primera visita: el navegador va a una página de configuración donde se crea la primera cuenta; hazlo antes de que lo haga otro en la red.",
          "Instalación: la orden documentada pasa un script a `sudo sh` y añade paquetes del sistema; si Node.js es anterior a la versión 22, lo actualiza desde NodeSource.",
          "Workers: la instalación de un worker en Linux crea un contenedor LXC privilegiado cuyos procesos corren como root.",
          "Alternativas: [CoWork OS](/es/power-local-llm/cowork-os-review), [Octop](/es/power-local-llm/octop-review) o [Agent Zero](/es/power-local-llm/agent-zero-review)."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado taOS."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es taOS?",
        "content": [
          "**taOS es una plataforma, no una sola app de chat.** Obtienes un escritorio en el navegador con apps incluidas, agentes sobre varios frameworks, chats en grupo entre ellos y la memoria taOSmd.",
          "Puedes sumar otros equipos como workers y traer apps, plugins y modelos del catálogo. El [proyecto](https://github.com/jaylfc/taOS) anuncia una edición de escritorio nativa que aún no se puede instalar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "itemHeadings": true,
        "content": [
          "**Ejecuta el script en Linux o macOS; en Windows la vía documentada es WSL2.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Linux / macOS",
            "Cómo obtenerlo": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) con sudo (servicio del sistema) o sin él (servicio de usuario)"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "dentro de WSL2 con Ubuntu"
          },
          {
            "Opción": "Interfaz web",
            "Cómo obtenerlo": "puerto 6969 del equipo"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[taos.my](https://taos.my)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "Opción": "Precio y licencia",
            "Cómo obtenerlo": "Gratis, AGPL-3.0; acceso remoto de pago (taOSgo) anunciado"
          },
          {
            "Opción": "Última actualización",
            "Cómo obtenerlo": "22 de diciembre de 2026 (versión 1.0.0-beta.63 del 16 de diciembre)"
          }
        ],
        "note": "Versión reseñada: 1.0.0-beta.63, marcada como corrección de seguridad, así que conviene actualizar instalaciones anteriores. El proyecto cifra la memoria de la plataforma en unos 345 MB sin modelos ni agentes."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**El proyecto describe estas piezas.**"
        ],
        "items": [
          "**Agentes:** un asistente elige framework y modelo y los despliega en un contenedor aislado.",
          "**Memoria compartida:** taOSmd guarda conversaciones y notas en local, con interruptores por categoría.",
          "**Tienda de apps:** más de cien entradas y además plugins MCP.",
          "**Clúster:** otros ordenadores pueden unirse como workers de inferencia.",
          "**Local o nube:** backends locales por defecto y nube solo si la añades."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el proyecto, tus contenidos se quedan en el equipo mientras no conectes nada externo; la comprobación de versión descrita abajo se envía por defecto.** Todo está en `~/tinyagentos/data`, la carpeta que conviene copiar. Un modelo en la nube recibe lo que le envíes.",
          "Según la [política de privacidad](https://taos.my/privacy.html), la comprobación lleva un identificador aleatorio, la versión y un nombre general de plataforma, sin guardar la IP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La política cubre el sitio y la cuenta; no inspeccionamos el tráfico de red."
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
            "App": "[CoWork OS](/es/power-local-llm/cowork-os-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente de escritorio con perfiles de aprobación"
          },
          {
            "App": "[Octop](/es/power-local-llm/octop-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Equipos de agentes autoalojados para hogares o grupos pequeños"
          },
          {
            "App": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente autónomo, en web o terminal"
          }
        ],
        "note": "Comprueba las plataformas y precios actuales en cada página; ninguna se ha probado frente a taOS."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Está taOS listo para el día a día?",
            "a": "El proyecto lo llama software beta para probadores. Cuenta un uso diario en un Orange Pi 5 Plus y avisa de que algunas instalaciones del catálogo fallan."
          },
          {
            "q": "¿Qué hardware está verificado?",
            "a": "El README cita Orange Pi 5 Plus y 5 Pro, Fedora, Debian y WSL2. macOS solo se verificó en las primeras betas."
          },
          {
            "q": "¿Cómo detengo el aviso?",
            "a": "Define `TAOS_NO_UPDATE_PING=1` para el servicio o desactívalo en Ajustes."
          },
          {
            "q": "¿Funciona sin Internet?",
            "a": "Según el proyecto, funciona sin conexión con modelos locales. La instalación, las actualizaciones y las descargas sí la necesitan."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "taOS merece una mirada si te gusta administrar tu propio servidor y aceptas software beta. Ponlo en una red de confianza, decide sobre el aviso y elige un agente de escritorio más simple si te basta un asistente."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[taos.my](https://taos.my) — sitio del proyecto",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — funciones, instalación, hardware verificado y aviso de beta",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — ajustes de red del servicio",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — comprobación de versión y cómo desactivarla",
          "[Privacy policy](https://taos.my/privacy.html) — qué contiene el aviso",
          "[Terms of service](https://taos.my/terms.html) — operador y legislación aplicable",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — versión de seguridad del 16 de diciembre de 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — últimos cambios, 22 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de CoWork OS](/es/power-local-llm/cowork-os-review) — agente de escritorio con perfiles de aprobación.",
          "[Reseña de Octop](/es/power-local-llm/octop-review) — equipo de agentes autoalojado.",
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
    "title": "taOS escuta em toda a sua rede e avisa por padrão",
    "seoTitle": "taOS escuta em toda a sua rede e avisa por padrão",
    "intro": "O taOS é um desktop auto-hospedado no navegador para rodar agentes de IA, publicado pelo desenvolvedor jaylfc e descrito no [site](https://taos.my). A versão analisada é a 1.0.0-beta.63, e a última mudança no código foi em 22 de dezembro de 2026. A análise se baseia no site, no repositório e nas páginas legais, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do taOS: desktop web em beta para agentes de IA em Linux, macOS e placas. O que o instalador abre na rede e como limitar sem surpresas.",
    "twitterDescription": "Análise do taOS: o serviço instalado escuta em todas as interfaces de rede e envia um aviso de contagem, a menos que você desative.",
    "audience": "Quem hospeda em casa e quer vários agentes de IA num servidor doméstico ou numa placa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do taOS",
    "targetKeywords": [
      "taos análise",
      "taos agentes",
      "instalar taos",
      "taos auto-hospedado",
      "taos orange pi",
      "taos privacidade",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O taOS transforma um PC Linux, um Mac ou uma placa num desktop web onde rodam agentes de IA.** **O instalador o deixa acessível a toda a sua rede na porta 6969, e um aviso anônimo de contagem vem ligado.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o taOS abre depois de instalado?",
        "answer": "O instalador de servidor deixa o serviço escutando em todas as interfaces de rede. O código de atualização também envia uma verificação de versão anônima para taos.my, que pode ser desligada em Ajustes ou com `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "Software em beta, segundo o próprio projeto.",
          "Modelos locais com rkllama, Ollama ou llama.cpp; nuvem é opcional.",
          "Grátis sob AGPL-3.0."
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
        "label": "Antes de instalar o taOS",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o taOS?",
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
            "text": "O taOS é um desktop web de código aberto que hospeda agentes de IA, a memória compartilhada deles e uma loja de apps no seu hardware."
          },
          {
            "type": "plain-terms",
            "text": "Você instala num computador livre, abre no navegador e cria assistentes que conversam, lembram e usam ferramentas."
          }
        ],
        "items": [
          "Após a instalação padrão, escuta em todas as interfaces de rede.",
          "Verificação anônima de versão ligada até você desativar.",
          "Versão 1.0.0-beta.63, última mudança no código em 22 de dezembro de 2026.",
          "Beta: segundo o projeto, algumas instalações do catálogo falham."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o taOS",
        "content": "**Trate-o como um servidor da sua rede: crie a conta logo após instalar e não abra a porta para a internet.**",
        "items": [
          "O que não aparece de cara: o [instalador](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) define `TAOS_HOST=0.0.0.0` e o [código de atualização](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) envia um aviso, salvo desativação.",
          "Primeira visita: o navegador vai para uma página de configuração onde a primeira conta é criada; faça isso antes que outra pessoa na rede o faça.",
          "Instalação: o comando documentado envia um script para `sudo sh` e adiciona pacotes do sistema; se o Node.js for anterior à versão 22, ele é atualizado pelo NodeSource.",
          "Workers: a instalação de um worker no Linux cria um contêiner LXC privilegiado cujos processos rodam como root.",
          "Alternativas: [CoWork OS](/pt/power-local-llm/cowork-os-review), [Octop](/pt/power-local-llm/octop-review) ou [Agent Zero](/pt/power-local-llm/agent-zero-review)."
        ],
        "note": "Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o taOS."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o taOS?",
        "content": [
          "**O taOS é uma plataforma, não um único app de chat.** Você tem um desktop no navegador com apps incluídos, agentes em vários frameworks, conversas em grupo entre eles e a memória taOSmd.",
          "Outros computadores podem entrar como workers, e apps, plugins e modelos vêm do catálogo. O [projeto](https://github.com/jaylfc/taOS) anuncia uma edição desktop nativa que ainda não pode ser instalada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "itemHeadings": true,
        "content": [
          "**Rode o script no Linux ou macOS; no Windows o caminho documentado é o WSL2.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Linux / macOS",
            "Como obter": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) com sudo (serviço do sistema) ou sem (serviço do usuário)"
          },
          {
            "Opção": "Windows",
            "Como obter": "dentro do WSL2 com Ubuntu"
          },
          {
            "Opção": "Interface web",
            "Como obter": "porta 6969 do computador"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[taos.my](https://taos.my)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "Opção": "Preço e licença",
            "Como obter": "Grátis, AGPL-3.0; acesso remoto pago (taOSgo) anunciado"
          },
          {
            "Opção": "Última atualização",
            "Como obter": "22 de dezembro de 2026 (versão 1.0.0-beta.63 de 16 de dezembro)"
          }
        ],
        "note": "Versão analisada: 1.0.0-beta.63, marcada como correção de segurança, então vale atualizar instalações antigas. O projeto estima o uso de memória da plataforma em cerca de 345 MB, sem modelos e agentes."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**O projeto descreve estes blocos.**"
        ],
        "items": [
          "**Agentes:** um assistente escolhe framework e modelo e os implanta num contêiner isolado.",
          "**Memória compartilhada:** o taOSmd guarda conversas e notas localmente, com chaves por categoria.",
          "**Loja de apps:** mais de cem entradas, além de plugins MCP.",
          "**Cluster:** outros computadores podem entrar como workers de inferência.",
          "**Local ou nuvem:** backends locais por padrão e nuvem só se você adicionar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o projeto, seu conteúdo fica no computador enquanto nada externo for conectado; a verificação de versão abaixo é enviada por padrão.** Tudo fica em `~/tinyagentos/data`, a pasta a copiar. Um modelo em nuvem recebe o que você enviar.",
          "Segundo a [política de privacidade](https://taos.my/privacy.html), a verificação leva um identificador aleatório, a versão e um nome genérico de plataforma, sem guardar o IP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A política cobre o site e a conta; não inspecionamos o tráfego de rede."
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
            "App": "[CoWork OS](/pt/power-local-llm/cowork-os-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente de desktop com perfis de aprovação"
          },
          {
            "App": "[Octop](/pt/power-local-llm/octop-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Equipes de agentes auto-hospedadas para casas ou grupos pequenos"
          },
          {
            "App": "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo, em página web ou terminal"
          }
        ],
        "note": "Confira plataformas e preços atuais em cada página; nenhuma foi testada contra o taOS."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O taOS está pronto para o dia a dia?",
            "a": "O projeto o chama de software beta para testadores. Relata uso diário num Orange Pi 5 Plus e avisa que algumas instalações do catálogo falham."
          },
          {
            "q": "Que hardware foi verificado?",
            "a": "O README cita Orange Pi 5 Plus e 5 Pro, Fedora, Debian e WSL2. O macOS só foi verificado nas primeiras betas."
          },
          {
            "q": "Como desligo o aviso?",
            "a": "Defina `TAOS_NO_UPDATE_PING=1` para o serviço ou desative em Ajustes."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Segundo o projeto, roda totalmente offline com modelos locais. Instalação, atualizações e downloads precisam de conexão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O taOS merece atenção de quem gosta de administrar o próprio servidor e aceita software beta. Coloque-o numa rede confiável, decida sobre o aviso e prefira um agente de desktop mais simples se um assistente bastar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[taos.my](https://taos.my) — site do projeto",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — funções, instalação, hardware verificado e aviso de beta",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — configurações de rede do serviço",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — verificação de versão e como desativar",
          "[Privacy policy](https://taos.my/privacy.html) — o que o aviso contém",
          "[Terms of service](https://taos.my/terms.html) — operador e lei aplicável",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — versão de segurança de 16 de dezembro de 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — últimas mudanças, 22 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do CoWork OS](/pt/power-local-llm/cowork-os-review) — agente de desktop com perfis de aprovação.",
          "[Análise do Octop](/pt/power-local-llm/octop-review) — equipe de agentes auto-hospedada.",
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
    "title": "taOSは初期設定で全ネットワークに公開し通信も行う",
    "seoTitle": "taOSは初期設定で全ネットワークに公開し通信も行う",
    "intro": "taOSは、AIエージェントを動かすためのセルフホスト型ブラウザーデスクトップで、開発者jaylfcが公開しています（[公式サイト](https://taos.my)）。対象リリースは1.0.0-beta.63、コードの最終更新は2026年12月22日です。本稿は公式サイト、リポジトリ、法的ページを2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "taOSレビュー。Linux、macOS、シングルボード向けのベータ版AIエージェント用Webデスクトップです。インストーラーがネットワークで開くものと制限方法を解説します。",
    "twitterDescription": "taOSのサービスは全ネットワークインターフェースで待ち受け、無効にしない限り利用数の通知も送ります。",
    "audience": "自宅サーバーやシングルボードで複数のAIエージェントを動かしたいセルフホスト利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "taOSレビュー",
    "targetKeywords": [
      "taOS レビュー",
      "taOS エージェント",
      "taOS インストール",
      "taOS セルフホスト",
      "taOS Orange Pi",
      "taOS プライバシー",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOSは、Linux機、Mac、シングルボードをAIエージェント用のWebデスクトップにします。** **インストーラーはポート6969でネットワーク全体から接続できる状態にし、匿名の利用数通知も初期設定で有効です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "taOSはインストール後に何を公開しますか。",
        "answer": "サーバー用インストーラーは、サービスを全ネットワークインターフェースで待ち受けさせます。更新処理は匿名のバージョン確認をtaos.myに送り、設定か`TAOS_NO_UPDATE_PING=1`で止められます。",
        "bullets": [
          "プロジェクト自身がベータ版としています。",
          "rkllama、Ollama、llama.cppでローカルモデル。クラウドは任意です。",
          "AGPL-3.0の無料ソフトです。"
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
        "label": "taOSを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "taOSとは",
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
            "text": "taOSは、AIエージェント、共有記憶、アプリストアを自分の機器で動かすオープンソースのWebデスクトップです。"
          },
          {
            "type": "plain-terms",
            "text": "空いているPCに入れ、ブラウザーで開くと、会話し、覚え、ツールを使うアシスタントを作れます。"
          }
        ],
        "items": [
          "標準インストール後は全インターフェースで待ち受けます。",
          "匿名のバージョン確認は無効にするまで有効です。",
          "1.0.0-beta.63、コードの最終更新は2026年12月22日です。",
          "ベータ版で、カタログの一部は失敗するとプロジェクトが説明しています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "taOSを導入する前に",
        "content": "**ネットワーク上のサーバーとして扱い、インストール直後にアカウントを作り、ポートをインターネットに公開しないでください。**",
        "items": [
          "見落としやすい点：[インストーラー](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)は`TAOS_HOST=0.0.0.0`を設定し、[更新コード](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py)は無効にしない限り通知を送ります。",
          "初回アクセス：ブラウザーは最初のアカウントを作る設定画面に移ります。同じネットワークの他人より先に済ませてください。",
          "インストール：公式の手順はスクリプトを`sudo sh`に流し、システムパッケージを追加します。Node.jsが22より古い場合はNodeSourceから更新します。",
          "ワーカー：Linuxのワーカー設定は、プロセスがrootで動く特権LXCコンテナを作ります。",
          "代替：[CoWork OS](/ja/power-local-llm/cowork-os-review)、[Octop](/ja/power-local-llm/octop-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはtaOSをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "taOSとは",
        "content": [
          "**taOSは単体のチャットアプリではなく基盤です。** ブラウザー上のデスクトップに付属アプリ、複数のフレームワークで作るエージェント、エージェント同士のグループ会話、記憶機構taOSmdがそろいます。",
          "別のマシンをワーカーに追加でき、アプリ、プラグイン、モデルはカタログから入れます。ネイティブ版デスクトップは[プロジェクト](https://github.com/jaylfc/taOS)が予告中で、まだ導入できません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "itemHeadings": true,
        "content": [
          "**LinuxやmacOSではインストールスクリプトを実行します。Windowsは公式にはWSL2です。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Linux / macOS",
            "入手先・内容": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)をsudo付き（システムサービス）か無し（ユーザーサービス）で実行"
          },
          {
            "項目": "Windows",
            "入手先・内容": "UbuntuのWSL2内"
          },
          {
            "項目": "Web画面",
            "入手先・内容": "ホストのポート6969"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[taos.my](https://taos.my)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "項目": "価格とライセンス",
            "入手先・内容": "無料（AGPL-3.0）。有償の遠隔接続taOSgoは予告段階"
          },
          {
            "項目": "最終更新",
            "入手先・内容": "2026年12月22日（1.0.0-beta.63は12月16日公開）"
          }
        ],
        "note": "対象リリース：1.0.0-beta.63。変更履歴はセキュリティ修正としており、古い環境は更新が必要です。プロジェクトは、モデルとエージェントを除く基盤のメモリ使用を約345 MBとしています。"
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**プロジェクトは次の構成要素を挙げています。**"
        ],
        "items": [
          "**エージェント：** ウィザードでフレームワークとモデルを選び、分離コンテナに配置します。",
          "**共有記憶：** taOSmdが会話やメモを手元に保存し、カテゴリごとに切り替えられます。",
          "**アプリストア：** 百を超えるカタログ項目とMCPサーバープラグインがあります。",
          "**クラスター：** 他のPCが推論ワーカーとして参加できます。",
          "**ローカルかクラウドか：** 既定はローカルで、クラウドは追加した場合だけです。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**プロジェクトによれば、外部を接続しない限り内容はホストに残ります。下記のバージョン確認は初期設定で送信されます。** `~/tinyagentos/data`に保存され、バックアップ対象はこのフォルダーです。クラウドモデルには送った内容が届きます。",
          "[プライバシーポリシー](https://taos.my/privacy.html)によると、確認通知はランダムな端末識別子、バージョン、大まかなOS名のみで、IPアドレスは保存しません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ポリシーはサイトとアカウントが対象で、通信内容は調べていません。"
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
            "アプリ": "[CoWork OS](/ja/power-local-llm/cowork-os-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "承認プロファイルを持つデスクトップエージェント"
          },
          {
            "アプリ": "[Octop](/ja/power-local-llm/octop-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "家庭や小規模チーム向けのセルフホスト型エージェント群"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Web画面や端末で使う自律エージェント"
          }
        ],
        "note": "最新の対応環境と価格は各ページでご確認ください。taOSとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日常利用できる段階ですか。",
            "a": "プロジェクトはテスター向けのベータ版としています。Orange Pi 5 Plusで毎日使っている一方、カタログの一部は失敗すると説明しています。"
          },
          {
            "q": "確認済みの機器は。",
            "a": "READMEはOrange Pi 5 Plusと5 Pro、Fedora、Debian、WSL2を挙げています。macOSは初期ベータでのみ確認されています。"
          },
          {
            "q": "通知を止めるには。",
            "a": "サービスに`TAOS_NO_UPDATE_PING=1`を指定するか、設定で無効にします。"
          },
          {
            "q": "インターネットなしで動きますか。",
            "a": "プロジェクトはローカルモデルで完全オフライン動作ができるとしています。導入、更新、ダウンロードには接続が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "taOSは、自分でサーバーを管理するのが好きで、ベータ版を受け入れられる人に向きます。信頼できるネットワークに置き、通知の扱いを決め、アシスタントが1つで足りるならより単純なデスクトップ型を選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[taos.my](https://taos.my) — プロジェクトの公式サイト",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — 機能、導入方法、確認済みハードウェア、ベータの注意",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — サービスのネットワーク設定",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — バージョン確認の送信と停止方法",
          "[Privacy policy](https://taos.my/privacy.html) — 送信される内容",
          "[Terms of service](https://taos.my/terms.html) — 運営者と準拠法",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — 2026年12月16日のセキュリティ版",
          "[master](https://github.com/jaylfc/taOS/commits/master) — 最新の変更（2026年12月22日）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CoWork OSレビュー](/ja/power-local-llm/cowork-os-review) — 承認プロファイル付きのデスクトップエージェント。",
          "[Octopレビュー](/ja/power-local-llm/octop-review) — セルフホスト型のエージェントチーム。",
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
    "title": "taOS 默认向整个局域网开放，并会发送统计请求",
    "seoTitle": "taOS 默认向整个局域网开放，并会发送统计请求",
    "intro": "taOS 是开发者 jaylfc 发布的自托管浏览器桌面，用于运行 AI 智能体，见其[官网](https://taos.my)。本文针对 1.0.0-beta.63 版，代码最近一次更新为2026年12月22日。内容依据2026年12月25日查阅的官网、代码仓库和法律页面；PromptQuorum 未安装或测试过它。",
    "metaDescription": "taOS 评测介绍：面向 Linux、macOS 和单板电脑的测试版 AI 智能体网页桌面。了解安装脚本在局域网上开放了什么、匿名统计请求发送哪些内容以及如何关闭。",
    "twitterDescription": "taOS 安装后的服务监听全部网络接口，若不关闭还会发送安装计数请求。",
    "audience": "想在家庭服务器或单板电脑上运行多个 AI 智能体的自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "taOS 评测介绍",
    "targetKeywords": [
      "taOS 评测",
      "taOS 智能体",
      "taOS 安装",
      "taOS 自托管",
      "taOS Orange Pi",
      "taOS 隐私",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS 把 Linux 主机、Mac 或单板电脑变成运行 AI 智能体的网页桌面。** **安装脚本让整个局域网都能通过 6969 端口访问它，匿名安装计数请求也默认开启。**",
    "quickAnswerTop": {
      "zh": {
        "question": "taOS 安装后开放了什么？",
        "answer": "服务器安装脚本让服务监听所有网络接口。更新代码还会向 taos.my 发送匿名版本检查，可在设置中或用 `TAOS_NO_UPDATE_PING=1` 关闭。",
        "bullets": [
          "项目自称测试版软件。",
          "本地模型支持 rkllama、Ollama、llama.cpp，云端可选。",
          "AGPL-3.0 许可，免费。"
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
        "label": "安装 taOS 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "taOS 是什么？",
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
            "text": "taOS 是开源的网页桌面，在你自己的硬件上运行 AI 智能体、共享记忆和应用商店。"
          },
          {
            "type": "plain-terms",
            "text": "装在一台闲置电脑上，用浏览器打开，就能配置会聊天、记事、调用工具的助手。"
          }
        ],
        "items": [
          "标准安装后监听所有网络接口。",
          "匿名版本检查默认开启，需手动关闭。",
          "1.0.0-beta.63，代码最近更新为2026年12月22日。",
          "测试版：项目称目录中部分安装会失败。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 taOS 之前",
        "content": "**请把它当作局域网里的服务器：装完立即创建账户，不要把端口暴露到公网。**",
        "items": [
          "容易忽略的一点：[安装脚本](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)设置了 `TAOS_HOST=0.0.0.0`，[更新代码](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py)在未关闭时会发送请求。",
          "首次访问：浏览器会跳到设置页面创建第一个账户，请抢在同网其他人之前完成。",
          "安装方式：官方命令把脚本直接交给 `sudo sh` 执行，并安装系统软件包；若 Node.js 低于 22，会通过 NodeSource 升级。",
          "工作节点：Linux 节点安装会创建特权 LXC 容器，其中进程以 root 运行。",
          "替代方案：[CoWork OS](/zh/power-local-llm/cowork-os-review)、[Octop](/zh/power-local-llm/octop-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum 未安装或测试过 taOS。"
      },
      "overview": {
        "id": "what-is",
        "title": "taOS 是什么？",
        "content": [
          "**taOS 是一个平台，而非单一聊天应用。** 浏览器里的桌面自带应用，可用多种框架搭建智能体，让它们群聊，并共用名为 taOSmd 的记忆系统。",
          "其他机器可作为工作节点加入，应用、插件和模型从目录获取。[项目](https://github.com/jaylfc/taOS)称原生桌面版即将推出，目前尚不能安装。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "itemHeadings": true,
        "content": [
          "**在 Linux 或 macOS 上运行安装脚本；Windows 的官方路径是 WSL2。**"
        ],
        "columns": [
          "项目",
          "获取方式与说明"
        ],
        "rows": [
          {
            "项目": "Linux / macOS",
            "获取方式与说明": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)，加 sudo 为系统服务，不加则为用户服务"
          },
          {
            "项目": "Windows",
            "获取方式与说明": "在 WSL2 的 Ubuntu 中"
          },
          {
            "项目": "网页界面",
            "获取方式与说明": "主机的 6969 端口"
          },
          {
            "项目": "官方网站",
            "获取方式与说明": "[taos.my](https://taos.my)"
          },
          {
            "项目": "隐私政策",
            "获取方式与说明": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "项目": "源代码",
            "获取方式与说明": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "项目": "价格与许可证",
            "获取方式与说明": "免费（AGPL-3.0）；付费远程访问 taOSgo 仅为预告"
          },
          {
            "项目": "最近更新",
            "获取方式与说明": "2026年12月22日（1.0.0-beta.63 发布于12月16日）"
          }
        ],
        "note": "本文版本：1.0.0-beta.63，更新日志标为安全修复，旧版本应升级。项目称不含模型和智能体时平台约占 345 MB 内存。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**项目列出的组成部分如下。**"
        ],
        "items": [
          "**智能体：** 向导选择框架和模型，部署到隔离容器中。",
          "**共享记忆：** taOSmd 在本地保存对话和笔记，可按类别开关。",
          "**应用商店：** 目录条目超过一百个，另有 MCP 服务器插件。",
          "**集群：** 其他电脑可作为推理节点加入。",
          "**本地或云端：** 默认本地后端，只有你添加时才使用云端。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与权限",
        "content": [
          "**据项目介绍，只要不接入外部服务，你的内容就留在主机上；下文的版本检查默认会发送。** 所有状态位于 `~/tinyagentos/data`，备份这个目录即可。云端模型会收到你发送的内容。",
          "按[隐私政策](https://taos.my/privacy.html)，版本检查只含随机设备标识、版本号和粗略平台名称，不保存 IP 地址。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "该政策涵盖网站和账户服务；我们未检查网络流量。"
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
            "应用": "[CoWork OS](/zh/power-local-llm/cowork-os-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带审批档案的桌面智能体"
          },
          {
            "应用": "[Octop](/zh/power-local-llm/octop-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向家庭或小团队的自托管智能体团队"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自主智能体，网页或终端使用"
          }
        ],
        "note": "当前支持的平台和价格请以各页面为准；我们没有将它们与 taOS 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以日常使用了吗？",
            "a": "项目称其为面向测试者的测试版，表示自己每天在 Orange Pi 5 Plus 上使用，同时说明目录中部分安装会失败。"
          },
          {
            "q": "哪些硬件验证过？",
            "a": "README 列出 Orange Pi 5 Plus 与 5 Pro、Fedora、Debian 和 WSL2；macOS 只在早期测试版中验证过。"
          },
          {
            "q": "怎样停止统计请求？",
            "a": "为服务设置 `TAOS_NO_UPDATE_PING=1`，或在设置中关闭。"
          },
          {
            "q": "断网能运行吗？",
            "a": "项目称配合本地模型可完全离线运行；安装、更新和下载需要联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "taOS 适合喜欢自己管服务器、能接受测试版的人。请把它放在可信网络里，决定是否保留统计请求；如果只需要一个助手，选更简单的桌面智能体。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[taos.my](https://taos.my) — 项目官网",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — 功能、安装方式、已验证硬件与测试版说明",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — 服务的网络设置",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — 版本检查请求及关闭方法",
          "[Privacy policy](https://taos.my/privacy.html) — 请求包含的内容",
          "[Terms of service](https://taos.my/terms.html) — 运营者与适用法律",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — 2026年12月16日的安全版本",
          "[master](https://github.com/jaylfc/taOS/commits/master) — 最新改动（2026年12月22日）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[CoWork OS 评测介绍](/zh/power-local-llm/cowork-os-review) — 带审批档案的桌面智能体。",
          "[Octop 评测介绍](/zh/power-local-llm/octop-review) — 自托管智能体团队。",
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
    "title": "taOS يستمع على شبكتك كلها ويرسل إشعارًا افتراضيًا",
    "seoTitle": "taOS يستمع على شبكتك كلها ويرسل إشعارًا افتراضيًا",
    "intro": "taOS سطح مكتب يُستضاف ذاتيًا ويُفتح في المتصفح لتشغيل وكلاء الذكاء الاصطناعي، نشره المطوّر jaylfc ويصفه [موقعه](https://taos.my). النسخة المعروضة 1.0.0-beta.63 وآخر تغيير في الشيفرة في 22 ديسمبر 2026. تستند المراجعة إلى الموقع والمستودع والصفحات القانونية بعد قراءتها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "مراجعة taOS: سطح مكتب تجريبي لوكلاء الذكاء الاصطناعي على Linux وmacOS واللوحات. ما يفتحه المثبّت على شبكتك وكيف تقيّده.",
    "twitterDescription": "مراجعة taOS: الخدمة المثبّتة تستمع على كل واجهات الشبكة وترسل إشعار إحصاء ما لم توقفه.",
    "audience": "من يستضيفون خدماتهم بأنفسهم ويريدون عدة وكلاء على خادم منزلي أو لوحة صغيرة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة taOS",
    "targetKeywords": [
      "مراجعة taOS",
      "وكلاء taOS",
      "تثبيت taOS",
      "taOS استضافة ذاتية",
      "taOS Orange Pi",
      "خصوصية taOS",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**يحوّل taOS جهاز Linux أو Mac أو لوحة صغيرة إلى سطح مكتب في المتصفح تعمل عليه وكلاء الذكاء الاصطناعي.** **يجعله المثبّت متاحًا لكامل شبكتك على المنفذ 6969، ويكون إشعار الإحصاء المجهول مفعّلًا افتراضيًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفتح taOS بعد التثبيت؟",
        "answer": "يجعل مثبّت الخادم الخدمة تستمع على كل واجهات الشبكة. كما ترسل شيفرة التحديث فحص إصدار مجهولًا إلى taos.my يمكن إيقافه من الإعدادات أو بالمتغيّر `TAOS_NO_UPDATE_PING=1`.",
        "bullets": [
          "برنامج تجريبي بحسب وصف المشروع نفسه.",
          "نماذج محلية عبر rkllama أو Ollama أو llama.cpp، والسحابة اختيارية.",
          "مجاني بترخيص AGPL-3.0."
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
        "label": "قبل تثبيت taOS",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو taOS؟",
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
            "text": "taOS سطح مكتب ويب مفتوح المصدر يستضيف وكلاء وذاكرة مشتركة ومتجر تطبيقات على عتادك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته على حاسوب متاح وتفتحه في المتصفح وتنشئ مساعدين يتحادثون ويتذكرون ويستخدمون الأدوات."
          }
        ],
        "items": [
          "بعد التثبيت القياسي يستمع على كل واجهات الشبكة.",
          "فحص الإصدار المجهول مفعّل ما لم توقفه.",
          "النسخة 1.0.0-beta.63، وآخر تغيير في الشيفرة 22 ديسمبر 2026.",
          "تجريبي: يقول المشروع إن بعض تثبيتات الكتالوج ستفشل."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت taOS",
        "content": "**عامله خادمًا على شبكتك: أنشئ الحساب فور التثبيت ولا تفتح المنفذ على الإنترنت.**",
        "items": [
          "ما لا يظهر من البداية: يضبط [المثبّت](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) القيمة `TAOS_HOST=0.0.0.0` وترسل [شيفرة التحديث](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) إشعارًا ما لم توقفه.",
          "الزيارة الأولى: يُحوَّل المتصفح إلى صفحة إعداد يُنشأ فيها الحساب الأول، فأنجز ذلك قبل غيرك على الشبكة.",
          "التثبيت: يمرّر الأمر الموثّق نصًا برمجيًا إلى `sudo sh` ويضيف حزم نظام، ويحدّث Node.js من NodeSource إن كان أقدم من 22.",
          "العمّال: ينشئ إعداد عامل على Linux حاوية LXC ذات امتيازات تعمل عملياتها بصلاحية root.",
          "البدائل: [CoWork OS](/ar/power-local-llm/cowork-os-review) أو [Octop](/ar/power-local-llm/octop-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review)."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق taOS ولم تختبره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو taOS؟",
        "content": [
          "**taOS منصّة وليست تطبيق محادثة واحدًا.** تحصل على سطح مكتب في المتصفح مع تطبيقات مدمجة ووكلاء مبنيين على أطر متعددة ومحادثات جماعية بينهم وذاكرة تسمى taOSmd.",
          "يمكن ضم أجهزة أخرى بوصفها عمّالًا، وتأتي التطبيقات والإضافات والنماذج من الكتالوج. يعلن [المشروع](https://github.com/jaylfc/taOS) عن نسخة سطح مكتب أصلية لم تصبح قابلة للتثبيت بعد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "itemHeadings": true,
        "content": [
          "**شغّل نص التثبيت على Linux أو macOS، وفي Windows المسار الموثّق هو WSL2.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Linux / macOS",
            "كيفية الحصول عليه": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) مع sudo (خدمة نظام) أو دونه (خدمة مستخدم)"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "داخل WSL2 مع Ubuntu"
          },
          {
            "الخيار": "واجهة الويب",
            "كيفية الحصول عليه": "المنفذ 6969 على الجهاز المضيف"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيفية الحصول عليه": "[taos.my](https://taos.my)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "الخيار": "السعر والترخيص",
            "كيفية الحصول عليه": "مجاني بترخيص AGPL-3.0؛ وصول عن بُعد مدفوع (taOSgo) معلن عنه"
          },
          {
            "الخيار": "آخر تحديث",
            "كيفية الحصول عليه": "22 ديسمبر 2026 (الإصدار 1.0.0-beta.63 في 16 ديسمبر)"
          }
        ],
        "note": "النسخة المعروضة: 1.0.0-beta.63، وسجلّ التغييرات يصنّفها إصلاحًا أمنيًا، لذا حدّث التثبيتات الأقدم. يقدّر المشروع ذاكرة المنصّة بنحو 345 MB دون النماذج والوكلاء."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**يصف المشروع هذه المكوّنات.**"
        ],
        "items": [
          "**الوكلاء:** يختار معالج الإطار والنموذج وينشرهما في حاوية معزولة.",
          "**ذاكرة مشتركة:** يحفظ taOSmd المحادثات والملاحظات محليًا مع مفاتيح لكل فئة.",
          "**متجر التطبيقات:** أكثر من مئة عنصر في الكتالوج إضافة إلى إضافات خوادم MCP.",
          "**العنقود:** يمكن لحواسيب أخرى الانضمام عمّالًا للاستدلال.",
          "**محلي أو سحابي:** خلفيات محلية افتراضيًا، والسحابة فقط إن أضفتها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والصلاحيات",
        "content": [
          "**بحسب المشروع، يبقى محتواك على الجهاز ما لم توصل به شيئًا خارجيًا؛ أما فحص الإصدار المذكور أدناه فيُرسل افتراضيًا.** كل الحالة في `~/tinyagentos/data` وهو المجلد الذي يجب نسخه احتياطيًا. ويتلقى النموذج السحابي ما ترسله إليه.",
          "بحسب [سياسة الخصوصية](https://taos.my/privacy.html) يحمل فحص الإصدار معرّفًا عشوائيًا والنسخة واسمًا عامًا للمنصّة، ولا يُحفظ عنوان IP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تغطي السياسة الموقع وخدمة الحساب، ولم نفحص حركة الشبكة."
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
            "التطبيق": "[CoWork OS](/ar/power-local-llm/cowork-os-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "وكيل سطح مكتب بملفات موافقة"
          },
          {
            "التطبيق": "[Octop](/ar/power-local-llm/octop-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "فرق وكلاء مستضافة ذاتيًا للأسر أو الفرق الصغيرة"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "وكيل مستقل لصفحة ويب أو طرفية"
          }
        ],
        "note": "تحقّق من المنصات والأسعار الحالية في كل صفحة؛ لم يُختبر أيٌّ منها مقابل taOS."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل taOS جاهز للاستخدام اليومي؟",
            "a": "يسميه المشروع برنامجًا تجريبيًا للمختبرين، ويذكر استخدامًا يوميًا على Orange Pi 5 Plus، وينبّه إلى فشل بعض تثبيتات الكتالوج."
          },
          {
            "q": "ما العتاد المتحقق منه؟",
            "a": "يذكر ملف README جهازَي Orange Pi 5 Plus و5 Pro وFedora وDebian وWSL2. أما macOS فتُحقق منه في النسخ الأولى فقط."
          },
          {
            "q": "كيف أوقف الإشعار؟",
            "a": "اضبط `TAOS_NO_UPDATE_PING=1` للخدمة أو أوقفه من الإعدادات."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يقول المشروع إنه يعمل دون اتصال كليًا مع النماذج المحلية، بينما يحتاج التثبيت والتحديث والتنزيل إلى اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق taOS النظر لمن يحب إدارة خادمه ويقبل برنامجًا تجريبيًا. ضعه على شبكة موثوقة وقرّر بشأن الإشعار، واختر وكيل سطح مكتب أبسط إن كفاك مساعد واحد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[taos.my](https://taos.my) — موقع المشروع",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — الميزات وطرق التثبيت والعتاد المتحقق منه وتنبيه النسخة التجريبية",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — إعدادات الشبكة للخدمة",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — فحص الإصدار وكيفية إيقافه",
          "[Privacy policy](https://taos.my/privacy.html) — ما يتضمنه الإرسال",
          "[Terms of service](https://taos.my/terms.html) — الجهة المشغّلة والقانون المطبّق",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — إصدار أمني بتاريخ 16 ديسمبر 2026",
          "[master](https://github.com/jaylfc/taOS/commits/master) — آخر التغييرات في 22 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة CoWork OS](/ar/power-local-llm/cowork-os-review) — وكيل سطح مكتب بملفات موافقة.",
          "[مراجعة Octop](/ar/power-local-llm/octop-review) — فريق وكلاء مستضاف ذاتيًا.",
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
    "title": "taOS, 기본값으로 네트워크 전체에 열리고 신호를 보냄",
    "seoTitle": "taOS, 기본값으로 네트워크 전체에 열리고 신호를 보냄",
    "intro": "taOS는 개발자 jaylfc가 공개한 AI 에이전트용 셀프호스팅 브라우저 데스크톱입니다([공식 사이트](https://taos.my)). 대상 릴리스는 1.0.0-beta.63이며 코드의 최근 변경은 2026년 12월 22일입니다. 2026년 12월 25일에 공식 사이트, 저장소, 법적 고지를 확인해 작성했으며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "taOS 리뷰: Linux, macOS, 싱글보드용 베타 AI 에이전트 웹 데스크톱입니다. 설치 스크립트가 네트워크에 여는 것과 제한 방법을 정리했습니다.",
    "twitterDescription": "taOS 서비스는 모든 네트워크 인터페이스에서 대기하며, 끄지 않으면 설치 집계 신호도 보냅니다.",
    "audience": "홈 서버나 싱글보드에서 여러 AI 에이전트를 운영하려는 셀프호스팅 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "taOS 리뷰",
    "targetKeywords": [
      "taOS 리뷰",
      "taOS 에이전트",
      "taOS 설치",
      "taOS 셀프호스팅",
      "taOS Orange Pi",
      "taOS 개인정보",
      "tinyagentos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Orange Pi 5 Plus",
      "Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**taOS는 Linux PC, Mac, 싱글보드를 AI 에이전트가 돌아가는 웹 데스크톱으로 만듭니다.** **설치 스크립트는 6969 포트를 네트워크 전체에 열고, 익명 설치 집계 신호는 기본으로 켜져 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "taOS는 설치 후 무엇을 엽니까?",
        "answer": "서버 설치 스크립트는 서비스가 모든 네트워크 인터페이스에서 대기하게 합니다. 업데이트 코드는 익명 버전 확인을 taos.my로 보내며, 설정이나 `TAOS_NO_UPDATE_PING=1`로 끌 수 있습니다.",
        "bullets": [
          "프로젝트 스스로 베타라고 밝힙니다.",
          "rkllama, Ollama, llama.cpp로 로컬 모델을 쓰고 클라우드는 선택입니다.",
          "AGPL-3.0 무료 소프트웨어입니다."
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
        "label": "taOS 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "taOS란?",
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
            "text": "taOS는 AI 에이전트, 공유 기억, 앱 스토어를 내 하드웨어에서 운영하는 오픈소스 웹 데스크톱입니다."
          },
          {
            "type": "plain-terms",
            "text": "남는 컴퓨터에 설치하고 브라우저로 열어, 대화하고 기억하며 도구를 쓰는 비서를 만듭니다."
          }
        ],
        "items": [
          "표준 설치 후 모든 네트워크 인터페이스에서 대기합니다.",
          "익명 버전 확인은 끄기 전까지 켜져 있습니다.",
          "1.0.0-beta.63, 코드 최근 변경은 2026년 12월 22일입니다.",
          "베타이며 카탈로그 설치 일부는 실패한다고 프로젝트가 밝힙니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "taOS 설치 전 확인 사항",
        "content": "**네트워크의 서버로 다루십시오. 설치 직후 계정을 만들고 포트를 인터넷에 노출하지 마십시오.**",
        "items": [
          "처음에는 잘 보이지 않는 점: [설치 스크립트](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)는 `TAOS_HOST=0.0.0.0`을 설정하고, [업데이트 코드](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py)는 끄지 않으면 신호를 보냅니다.",
          "첫 접속: 브라우저가 첫 계정을 만드는 설정 화면으로 이동하므로 같은 네트워크의 다른 사람보다 먼저 완료하십시오.",
          "설치: 안내된 명령은 스크립트를 `sudo sh`로 넘기며 시스템 패키지를 추가하며, Node.js가 22보다 낮으면 NodeSource에서 업그레이드합니다.",
          "워커: Linux 워커 설치는 프로세스가 root로 실행되는 특권 LXC 컨테이너를 만듭니다.",
          "대안: [CoWork OS](/ko/power-local-llm/cowork-os-review), [Octop](/ko/power-local-llm/octop-review), [Agent Zero](/ko/power-local-llm/agent-zero-review)."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 taOS를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "taOS란?",
        "content": [
          "**taOS는 단일 채팅 앱이 아니라 플랫폼입니다.** 브라우저 데스크톱에 기본 앱, 여러 프레임워크 기반 에이전트, 에이전트 간 단체 대화, taOSmd라는 기억 시스템이 있습니다.",
          "다른 컴퓨터를 워커로 추가하고 앱, 플러그인, 모델을 카탈로그에서 받습니다. 네이티브 데스크톱판은 [프로젝트](https://github.com/jaylfc/taOS)가 예고했을 뿐 아직 설치할 수 없습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "itemHeadings": true,
        "content": [
          "**Linux나 macOS에서는 설치 스크립트를 실행합니다. Windows는 문서상 WSL2를 씁니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳과 설명"
        ],
        "rows": [
          {
            "항목": "Linux / macOS",
            "받는 곳과 설명": "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh)를 sudo(시스템 서비스) 또는 sudo 없이(사용자 서비스) 실행"
          },
          {
            "항목": "Windows",
            "받는 곳과 설명": "Ubuntu WSL2 안에서"
          },
          {
            "항목": "웹 화면",
            "받는 곳과 설명": "호스트의 6969 포트"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳과 설명": "[taos.my](https://taos.my)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳과 설명": "[taos.my/privacy.html](https://taos.my/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "받는 곳과 설명": "[jaylfc/taOS](https://github.com/jaylfc/taOS)"
          },
          {
            "항목": "가격 및 라이선스",
            "받는 곳과 설명": "무료(AGPL-3.0), 유료 원격 접속 taOSgo는 예고 단계"
          },
          {
            "항목": "최근 업데이트",
            "받는 곳과 설명": "2026년 12월 22일(1.0.0-beta.63은 12월 16일 공개)"
          }
        ],
        "note": "대상 릴리스: 1.0.0-beta.63. 변경 기록이 보안 수정으로 표시하므로 이전 설치는 업데이트해야 합니다. 프로젝트는 모델과 에이전트를 제외한 플랫폼 메모리를 약 345 MB로 안내합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 설명하는 구성 요소는 다음과 같습니다.**"
        ],
        "items": [
          "**에이전트:** 마법사가 프레임워크와 모델을 골라 격리 컨테이너에 배치합니다.",
          "**공유 기억:** taOSmd가 대화와 메모를 로컬에 저장하며 분류별로 켜고 끕니다.",
          "**앱 스토어:** 카탈로그 항목이 백 개를 넘고 MCP 서버 플러그인도 있습니다.",
          "**클러스터:** 다른 컴퓨터가 추론 워커로 참여할 수 있습니다.",
          "**로컬 또는 클라우드:** 기본은 로컬 백엔드이고 클라우드는 추가할 때만 씁니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**프로젝트 설명에 따르면 외부를 연결하지 않는 한 내용은 호스트에 남습니다. 아래의 버전 확인은 기본으로 전송됩니다.** 모든 상태는 `~/tinyagentos/data`에 있으며 백업할 폴더입니다. 클라우드 모델에는 보낸 내용이 전달됩니다.",
          "[개인정보 처리방침](https://taos.my/privacy.html)에 따르면 버전 확인은 임의 기기 식별자, 버전, 대략적인 플랫폼 이름만 담으며 IP 주소는 저장하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "처리방침은 웹사이트와 계정 서비스를 다루며, 네트워크 트래픽은 조사하지 않았습니다."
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
            "앱": "[CoWork OS](/ko/power-local-llm/cowork-os-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "승인 프로필이 있는 데스크톱 에이전트"
          },
          {
            "앱": "[Octop](/ko/power-local-llm/octop-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "가정이나 소규모 팀을 위한 셀프호스팅 에이전트 팀"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹 페이지나 터미널에서 쓰는 자율 에이전트"
          }
        ],
        "note": "최신 지원 플랫폼과 가격은 각 페이지에서 확인하십시오. taOS와 비교 테스트를 하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "일상에 쓸 수 있습니까?",
            "a": "프로젝트는 테스터용 베타라고 부릅니다. Orange Pi 5 Plus에서 매일 쓴다고 하면서 카탈로그 설치 일부는 실패한다고 밝힙니다."
          },
          {
            "q": "검증된 하드웨어는?",
            "a": "README는 Orange Pi 5 Plus와 5 Pro, Fedora, Debian, WSL2를 적었습니다. macOS는 초기 베타에서만 확인되었습니다."
          },
          {
            "q": "신호는 어떻게 끕니까?",
            "a": "서비스에 `TAOS_NO_UPDATE_PING=1`을 지정하거나 설정에서 끕니다."
          },
          {
            "q": "인터넷 없이 동작합니까?",
            "a": "프로젝트는 로컬 모델로 완전히 오프라인 동작이 가능하다고 말합니다. 설치, 업데이트, 다운로드에는 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "taOS는 직접 서버를 운영하기를 즐기고 베타를 감수할 수 있는 사람에게 권할 만합니다. 신뢰하는 네트워크에 두고 신호 설정을 정하며, 비서 하나면 충분하다면 더 단순한 데스크톱 에이전트를 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[taos.my](https://taos.my) — 프로젝트 공식 사이트",
          "[jaylfc/taOS README](https://github.com/jaylfc/taOS) — 기능, 설치 경로, 검증된 하드웨어, 베타 안내",
          "[install-server.sh](https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh) — 설치된 서비스의 네트워크 설정",
          "[auto_update.py](https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py) — 버전 확인 전송과 끄는 방법",
          "[Privacy policy](https://taos.my/privacy.html) — 전송 내용",
          "[Terms of service](https://taos.my/terms.html) — 운영자와 준거법",
          "[v1.0.0-beta.63](https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63) — 2026년 12월 16일 보안 릴리스",
          "[master](https://github.com/jaylfc/taOS/commits/master) — 최신 변경(2026년 12월 22일)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CoWork OS 리뷰](/ko/power-local-llm/cowork-os-review) — 승인 프로필이 있는 데스크톱 에이전트.",
          "[Octop 리뷰](/ko/power-local-llm/octop-review) — 셀프호스팅 에이전트 팀.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 웹 화면을 갖춘 자율 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
