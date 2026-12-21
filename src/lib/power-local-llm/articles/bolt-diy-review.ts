// bolt.diy Review: open-source prompt-to-web-app builder with cloud and local model providers (hybrid)
// Slug: bolt-diy-review
// Facts read 2026-12-21: GitHub API, README, FAQ.md, PROJECT.md, releases, release workflow, issue #2097, webcontainers.io, @webcontainer/api 1.6.4. Not hands-on tested.
// Stale-project warning OFF (last push 2026-12-04; latest release v1.0.3 on 2026-11-15).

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
    "heroImage": "/images/bolt-diy-review-hero-en.webp",
    "title": "bolt.diy Review: AI Web App Builder With Local Model Support",
    "seoTitle": "bolt.diy Review: AI App Builder With Local Model Support",
    "intro": "bolt.diy is an open-source workspace that turns a chat prompt into a web application you can run, edit and deploy. You choose the model provider, cloud or local. This review covers installation, what stays on your machine, licensing and alternatives.",
    "metaDescription": "bolt.diy is an MIT-licensed AI web app builder for cloud models, Ollama or LM Studio. Desktop installers, data flow, WebContainer licence, limits.",
    "twitterDescription": "bolt.diy review: open-source AI web app builder with cloud or local models. Sources checked, not hands-on tested.",
    "audience": "Developers and builders who want to generate web apps from prompts with a model provider of their choice.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy review",
      "bolt diy ollama",
      "open source ai app builder",
      "bolt.new alternative",
      "prompt to web app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy builds web apps from prompts, with the model provider picked per prompt.** It is a hybrid: it can point at Ollama or LM Studio, but its in-browser runtime comes from StackBlitz. This review rests on the repository and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can bolt.diy run fully offline?",
        "answer": "PromptQuorum cannot confirm that. A local model can write the code, but the runtime that executes the generated project is loaded from stackblitz.com by default.",
        "bullets": [
          "Free to download under the MIT licence; paid model providers bill you directly.",
          "Desktop installers exist, so a terminal is not required.",
          "The maintainers plan no new features."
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
        "label": "Get bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "What Runs Locally",
        "anchor": "local-setup"
      },
      {
        "label": "Licence, Privacy and Limits",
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
            "text": "bolt.diy is an open-source AI builder for web applications."
          },
          {
            "type": "plain-terms",
            "text": "You describe an app, a model writes the files, and you watch it run next to a code editor."
          }
        ],
        "items": [
          "More than 20 model providers, both hosted services and local servers.",
          "An editor, terminal, diff view and live preview sit next to the chat.",
          "Projects can be exported as ZIP, pushed to Git or deployed to Netlify, Vercel or GitHub Pages.",
          "Development is in maintenance mode: fixes and dependency updates.",
          "Commercial production use of the underlying WebContainers API needs a separate licence."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get bolt.diy",
        "content": [
          "**The quickest route is a desktop installer from the latest GitHub release; running from source takes Node.js 22.12 or newer and pnpm.** Docker Compose is documented as a third option."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Documentation",
            "Link": "[bolt.diy documentation](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "Item": "Source code",
            "Link": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "Item": "Windows (x64)",
            "Link": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "macOS (Apple Silicon)",
            "Link": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "Linux",
            "Link": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "From source",
            "Link": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "Item": "All releases",
            "Link": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "The macOS build is unsigned, so macOS may block it on first launch. The release offers no Intel Mac installer. The address bolt.diy forwards to the GitHub repository; PromptQuorum found no separate privacy policy for the project."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "bolt.diy"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "bolt.diy": "1.0.3 (15 November 2026)"
          },
          {
            "Attribute": "Last updated",
            "bolt.diy": "4 December 2026"
          },
          {
            "Attribute": "Licence",
            "bolt.diy": "MIT (see the WebContainers note)"
          },
          {
            "Attribute": "Platform",
            "bolt.diy": "Windows, macOS, Linux, web browser"
          },
          {
            "Attribute": "Cloud models",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter and more"
          },
          {
            "Attribute": "Local models",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "Attribute": "Price",
            "bolt.diy": "Free; model providers bill you"
          },
          {
            "Attribute": "Repository owner",
            "bolt.diy": "stackblitz-labs on GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "What It Does",
        "content": [
          "**You type what you want, and bolt.diy writes the project files, runs them and shows a live preview.** It also offers file locking, snapshot restore, codebase search, Model Context Protocol (MCP) tools, Supabase integration and voice prompting.",
          "OpenRouter, Anthropic, OpenAI and Google are switched on by default. Other providers are enabled under Settings, and an \"OpenAI Like\" entry accepts compatible services. The project was started by Cole Medin and is now a community effort."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "What Runs Locally",
        "content": [
          "**A local model covers code generation only; the runtime and several features are still online.**",
          "For Ollama, the default context window in the source code is 65,536 tokens, which raises memory needs. The project states no RAM or VRAM figure."
        ],
        "columns": [
          "Part",
          "Where it runs"
        ],
        "rows": [
          {
            "Part": "Code generation, local provider",
            "Where it runs": "Your Ollama or LM Studio server"
          },
          {
            "Part": "Code generation, cloud provider",
            "Where it runs": "The provider you pick"
          },
          {
            "Part": "Running the generated app",
            "Where it runs": "WebContainer in the browser or desktop app"
          },
          {
            "Part": "WebContainer runtime files",
            "Where it runs": "Loaded from stackblitz.com by default"
          },
          {
            "Part": "Chat history and snapshots",
            "Where it runs": "Browser storage (IndexedDB) on your device"
          },
          {
            "Part": "Deployment and Git push",
            "Where it runs": "The online service you connect"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licence, Privacy and Limits",
        "content": [
          "**Check the licence of the runtime and the handling of your API keys before commercial use.** PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The code is MIT, but the README notes commercial terms for WebContainers, and webcontainers.io says for-profit production use of that API needs a licence (prototypes do not).",
          "Keys entered in the interface are stored in browser cookies and sent to the application server with requests.",
          "There are no user accounts or sync; clearing browser data can delete chats and projects.",
          "Cloud providers receive your prompts and the project context sent with them.",
          "A maintainer wrote in October 2026 that no new features are planned and that the platform sets much of the direction."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy vs. Alternatives",
        "content": [
          "These also use a model to write code for you."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "bolt.diy",
            "Pick it when": "You want prompt-to-web-app with preview in one workspace",
            "Price": "Free"
          },
          {
            "Tool": "[Dyad](/power-local-llm/dyad-review)",
            "Pick it when": "You want a desktop builder that keeps projects as ordinary files",
            "Price": "Free, paid Pro"
          },
          {
            "Tool": "[OpenHands](/power-local-llm/openhands-review)",
            "Pick it when": "You want a coding agent for larger software tasks",
            "Price": "Free"
          },
          {
            "Tool": "[Cline](/power-local-llm/cline-review)",
            "Pick it when": "You want an agent inside VS Code on an existing codebase",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is bolt.diy the same as Bolt.new?",
            "a": "No. Bolt.new is the application StackBlitz operates as a service; bolt.diy is the open-source repository you run with your own providers."
          },
          {
            "q": "Does it work with Ollama in Docker?",
            "a": "Yes, with a changed address: inside a container 127.0.0.1 means the container, so the FAQ suggests host.docker.internal on port 11434."
          },
          {
            "q": "Can a team share one installation?",
            "a": "A server can host the app, but each browser keeps its own chats and projects; there is no shared project database."
          },
          {
            "q": "Is the project still maintained?",
            "a": "Yes, at a reduced scope: fixes, security and dependency updates."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "bolt.diy suits people who want to prototype web apps from prompts and keep a free choice of model, including a local one.",
          "The reservations: it is not a sealed offline tool, the runtime carries its own commercial terms, no new features are planned, and PromptQuorum has not tested the quality of generated apps with any model."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/stackblitz-labs/bolt.diy) — features, providers, installation and licence.",
          "[Project FAQ](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — local models, Docker, storage and keys.",
          "[Release 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — version and installer files.",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — maintainer statement on project scope.",
          "[Architecture notes](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — where code runs and data is kept.",
          "[WebContainers commercial usage](https://webcontainers.io/enterprise) — when a licence is required.",
          "[WebContainer API package](https://www.npmjs.com/package/@webcontainer/api) — default stackblitz.com runtime address."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI Coding Tools Compared](/power-local-llm/local-llm-code-development-compared) — coding assistants and builders side by side.",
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
    "heroImage": "/images/bolt-diy-review-hero-de.webp",
    "title": "bolt.diy Test: KI-App-Builder für Web-Apps mit lokalen Modellen",
    "seoTitle": "bolt.diy Test: KI-App-Builder auch mit lokalen Modellen",
    "intro": "bolt.diy ist eine quelloffene Arbeitsumgebung, die aus einer Chat-Eingabe eine Web-Anwendung macht, die Sie ausführen, bearbeiten und veröffentlichen können. Den Modellanbieter wählen Sie selbst, Cloud oder lokal. Dieser Test behandelt Installation, lokale Verarbeitung, Lizenzen und Alternativen.",
    "metaDescription": "bolt.diy ist ein KI-App-Builder (MIT-Lizenz) für Cloud-Modelle, Ollama oder LM Studio. Desktop-Installer, Datenfluss, WebContainer-Lizenz, Grenzen.",
    "twitterDescription": "bolt.diy im Test: quelloffener KI-App-Builder mit Cloud- oder lokalen Modellen. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler und Macher, die Web-Apps aus Prompts mit einem Modellanbieter ihrer Wahl erzeugen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy test",
      "bolt diy ollama",
      "ki app builder open source",
      "bolt.new alternative",
      "web app aus prompt"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy erstellt Web-Apps aus Prompts; den Modellanbieter wählen Sie pro Eingabe.** Es ist ein Hybrid: Ollama oder LM Studio lassen sich anbinden, doch die Laufzeit im Browser stammt von StackBlitz. Grundlage sind Repository und Dokumentation, keine eigenen Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft bolt.diy vollständig offline?",
        "answer": "Das kann PromptQuorum nicht bestätigen. Ein lokales Modell kann den Code schreiben, die Laufzeit für das erzeugte Projekt wird aber standardmäßig von stackblitz.com geladen.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz; bezahlte Modellanbieter rechnen direkt mit Ihnen ab.",
          "Es gibt Desktop-Installer, ein Terminal ist also nicht nötig.",
          "Neue Funktionen sind nicht geplant."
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
        "label": "bolt.diy holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "Was lokal läuft",
        "anchor": "local-setup"
      },
      {
        "label": "Lizenz, Datenschutz und Grenzen",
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
            "text": "bolt.diy ist ein quelloffener KI-Builder für Web-Anwendungen."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben eine App, ein Modell schreibt die Dateien, und Sie sehen sie neben einem Code-Editor laufen."
          }
        ],
        "items": [
          "Mehr als 20 Modellanbieter, sowohl gehostete Dienste als auch lokale Server.",
          "Neben dem Chat liegen Editor, Terminal, Diff-Ansicht und Live-Vorschau.",
          "Projekte lassen sich als ZIP exportieren, nach Git übertragen oder auf Netlify, Vercel oder GitHub Pages veröffentlichen.",
          "Die Entwicklung ist im Wartungsmodus: Fehlerbehebungen und Aktualisierung der Abhängigkeiten.",
          "Die kommerzielle Produktivnutzung der zugrunde liegenden WebContainers-API braucht eine eigene Lizenz."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "bolt.diy holen",
        "content": [
          "**Am schnellsten geht es mit einem Desktop-Installer aus dem neuesten GitHub-Release; der Start aus dem Quellcode verlangt Node.js ab 22.12 und pnpm.** Docker Compose ist als dritter Weg dokumentiert."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Dokumentation",
            "Link": "[bolt.diy-Dokumentation](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "Angebot": "Windows (x64)",
            "Link": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Angebot": "macOS (Apple Silicon)",
            "Link": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Angebot": "Linux",
            "Link": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Angebot": "Aus dem Quellcode",
            "Link": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "Angebot": "Alle Versionen",
            "Link": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "Der macOS-Build ist nicht signiert, daher kann macOS den ersten Start blockieren. Das Release bietet keinen Installer für Intel-Macs. Die Adresse bolt.diy leitet auf das GitHub-Repository weiter; eine eigene Datenschutzerklärung des Projekts hat PromptQuorum nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "bolt.diy"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "bolt.diy": "1.0.3 (15. November 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "bolt.diy": "4. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "bolt.diy": "MIT (siehe Hinweis zu WebContainers)"
          },
          {
            "Merkmal": "Plattform",
            "bolt.diy": "Windows, macOS, Linux, Webbrowser"
          },
          {
            "Merkmal": "Cloud-Modelle",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter u. a."
          },
          {
            "Merkmal": "Lokale Modelle",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "Merkmal": "Preis",
            "bolt.diy": "Kostenlos; Modellanbieter kosten"
          },
          {
            "Merkmal": "Repository-Inhaber",
            "bolt.diy": "stackblitz-labs auf GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "Funktionen",
        "content": [
          "**Sie schreiben, was Sie wollen, und bolt.diy erzeugt die Projektdateien, führt sie aus und zeigt eine Live-Vorschau.** Außerdem gibt es Dateisperren, Wiederherstellung von Snapshots, Codesuche, Werkzeuge über das Model Context Protocol (MCP), Supabase-Anbindung und Spracheingabe.",
          "OpenRouter, Anthropic, OpenAI und Google sind standardmäßig aktiviert. Weitere Anbieter schalten Sie in den Einstellungen ein, und ein Eintrag \"OpenAI Like\" nimmt kompatible Dienste auf. Begonnen wurde das Projekt von Cole Medin, heute ist es ein Gemeinschaftsprojekt."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Was lokal läuft",
        "content": [
          "**Ein lokales Modell deckt nur die Code-Erzeugung ab; Laufzeit und mehrere Funktionen bleiben online.**",
          "Für Ollama beträgt das Standard-Kontextfenster im Quellcode 65.536 Token, was den Speicherbedarf erhöht. Angaben zu RAM oder VRAM macht das Projekt nicht."
        ],
        "columns": [
          "Teil",
          "Wo er läuft"
        ],
        "rows": [
          {
            "Teil": "Code-Erzeugung, lokaler Anbieter",
            "Wo er läuft": "Ihr Ollama- oder LM-Studio-Server"
          },
          {
            "Teil": "Code-Erzeugung, Cloud-Anbieter",
            "Wo er läuft": "Beim gewählten Anbieter"
          },
          {
            "Teil": "Ausführen der erzeugten App",
            "Wo er läuft": "WebContainer im Browser oder in der App"
          },
          {
            "Teil": "WebContainer-Laufzeit",
            "Wo er läuft": "Standardmäßig von stackblitz.com geladen"
          },
          {
            "Teil": "Chatverlauf und Snapshots",
            "Wo er läuft": "Browserspeicher (IndexedDB) auf Ihrem Gerät"
          },
          {
            "Teil": "Veröffentlichung und Git-Push",
            "Wo er läuft": "Beim angebundenen Online-Dienst"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lizenz, Datenschutz und Grenzen",
        "content": [
          "**Prüfen Sie vor kommerzieller Nutzung die Lizenz der Laufzeit und den Umgang mit Ihren API-Schlüsseln.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Der Code steht unter MIT, doch die README verweist auf kommerzielle Bedingungen für WebContainers, und laut webcontainers.io braucht die gewinnorientierte Produktivnutzung dieser API eine Lizenz (Prototypen nicht).",
          "In der Oberfläche eingegebene Schlüssel werden in Browser-Cookies gespeichert und mit den Anfragen an den Anwendungsserver gesendet.",
          "Es gibt weder Benutzerkonten noch Synchronisierung; das Löschen der Browserdaten kann Chats und Projekte entfernen.",
          "Cloud-Anbieter erhalten Ihre Prompts und den mitgesendeten Projektkontext.",
          "Ein Maintainer schrieb im Oktober 2026, dass keine neuen Funktionen geplant sind und die Plattform die Richtung stark vorgibt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy im Vergleich",
        "content": [
          "Auch diese Werkzeuge lassen ein Modell Code für Sie schreiben."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "bolt.diy",
            "Sinnvoll, wenn": "Sie vom Prompt zur Web-App mit Vorschau in einer Umgebung kommen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Dyad](/de/power-local-llm/dyad-review)",
            "Sinnvoll, wenn": "Sie einen Desktop-Builder mit normalen Projektdateien wollen",
            "Preis": "Kostenlos, Pro kostet"
          },
          {
            "Werkzeug": "[OpenHands](/de/power-local-llm/openhands-review)",
            "Sinnvoll, wenn": "Sie einen Coding-Agenten für größere Aufgaben wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Cline](/de/power-local-llm/cline-review)",
            "Sinnvoll, wenn": "Sie einen Agenten in VS Code für bestehenden Code wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist bolt.diy dasselbe wie Bolt.new?",
            "a": "Nein. Bolt.new ist die von StackBlitz als Dienst betriebene Anwendung; bolt.diy ist das Open-Source-Repository, das Sie mit eigenen Anbietern betreiben."
          },
          {
            "q": "Funktioniert Ollama mit Docker?",
            "a": "Ja, mit anderer Adresse: Im Container meint 127.0.0.1 den Container selbst, daher empfiehlt die FAQ host.docker.internal mit Port 11434."
          },
          {
            "q": "Kann ein Team eine Installation teilen?",
            "a": "Ein Server kann die App bereitstellen, aber jeder Browser behält eigene Chats und Projekte; eine gemeinsame Projektdatenbank gibt es nicht."
          },
          {
            "q": "Wird das Projekt noch gepflegt?",
            "a": "Ja, in kleinerem Umfang: Fehlerbehebungen, Sicherheits- und Abhängigkeits-Updates."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "bolt.diy passt zu Menschen, die Web-Apps per Prompt als Prototyp bauen und das Modell frei wählen wollen, auch ein lokales.",
          "Die Vorbehalte: Es ist kein abgeschottetes Offline-Werkzeug, die Laufzeit hat eigene kommerzielle Bedingungen, neue Funktionen sind nicht geplant, und PromptQuorum hat die Qualität erzeugter Apps mit keinem Modell getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/stackblitz-labs/bolt.diy) — Funktionen, Anbieter, Installation und Lizenz.",
          "[Projekt-FAQ](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — lokale Modelle, Docker, Speicherung und Schlüssel.",
          "[Version 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — Versionsstand und Installer-Dateien.",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — Aussage eines Maintainers zum Projektumfang.",
          "[Architekturnotizen](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — wo Code läuft und Daten liegen.",
          "[WebContainers, kommerzielle Nutzung](https://webcontainers.io/enterprise) — wann eine Lizenz nötig ist.",
          "[WebContainer-API-Paket](https://www.npmjs.com/package/@webcontainer/api) — Standardadresse der Laufzeit bei stackblitz.com."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Coding-Tools im Vergleich](/de/power-local-llm/local-llm-code-development-compared) — Coding-Assistenten und Builder nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "heroImage": "/images/bolt-diy-review-hero-es.webp",
    "title": "bolt.diy: análisis del creador de apps web con IA y modelos locales",
    "seoTitle": "bolt.diy: creador de apps con IA y modelos locales",
    "intro": "bolt.diy es un espacio de trabajo de código abierto que convierte un mensaje de chat en una aplicación web que puedes ejecutar, editar y publicar. Tú eliges el proveedor del modelo, en la nube o local. Este análisis cubre la instalación, qué se queda en tu equipo, las licencias y las alternativas.",
    "metaDescription": "bolt.diy es un creador de apps web con IA (licencia MIT) para modelos en la nube, Ollama o LM Studio. Instaladores, datos, WebContainer y límites.",
    "twitterDescription": "bolt.diy: creador de apps web con IA de código abierto, con modelos en la nube o locales. Fuentes revisadas, sin pruebas propias.",
    "audience": "Desarrolladores y creadores que quieren generar apps web a partir de prompts con el proveedor de modelos que prefieran.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy opiniones",
      "bolt diy ollama",
      "creador de apps con ia open source",
      "alternativa a bolt.new",
      "app web desde un prompt"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy crea apps web a partir de prompts y permite elegir el proveedor del modelo en cada mensaje.** Es híbrido: puede conectarse a Ollama o LM Studio, pero su entorno de ejecución en el navegador viene de StackBlitz. Nos basamos en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona bolt.diy totalmente sin conexión?",
        "answer": "PromptQuorum no puede confirmarlo. Un modelo local puede escribir el código, pero el entorno que ejecuta el proyecto generado se carga por defecto desde stackblitz.com.",
        "bullets": [
          "Gratis con licencia MIT; los proveedores de pago te facturan directamente.",
          "Hay instaladores de escritorio, así que no hace falta terminal.",
          "No se planean funciones nuevas."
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
        "label": "Conseguir bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "Qué funciona en local",
        "anchor": "local-setup"
      },
      {
        "label": "Licencia, privacidad y límites",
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
            "text": "bolt.diy es un creador de aplicaciones web con IA y de código abierto."
          },
          {
            "type": "plain-terms",
            "text": "Describes una app, un modelo escribe los archivos y la ves funcionar junto a un editor de código."
          }
        ],
        "items": [
          "Más de 20 proveedores de modelos, tanto servicios alojados como servidores locales.",
          "Junto al chat hay editor, terminal, vista de diferencias y vista previa en vivo.",
          "Puedes exportar el proyecto en ZIP, subirlo a Git o publicarlo en Netlify, Vercel o GitHub Pages.",
          "El desarrollo está en modo de mantenimiento: correcciones y actualización de dependencias.",
          "El uso comercial en producción de la API WebContainers subyacente requiere una licencia aparte."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir bolt.diy",
        "content": [
          "**La vía más rápida es un instalador de escritorio de la última versión en GitHub; ejecutarlo desde el código requiere Node.js 22.12 o superior y pnpm.** Docker Compose está documentado como tercera opción."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de bolt.diy](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "Elemento": "Windows (x64)",
            "Enlace": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Elemento": "macOS (Apple Silicon)",
            "Enlace": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Elemento": "Linux",
            "Enlace": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Elemento": "Desde el código",
            "Enlace": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "Elemento": "Todas las versiones",
            "Enlace": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "La compilación de macOS no está firmada, por lo que macOS puede bloquearla en el primer arranque. La versión no ofrece instalador para Mac con Intel. La dirección bolt.diy redirige al repositorio de GitHub; PromptQuorum no encontró una política de privacidad propia del proyecto."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "bolt.diy"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "bolt.diy": "1.0.3 (15 de noviembre de 2026)"
          },
          {
            "Característica": "Última actualización",
            "bolt.diy": "4 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "bolt.diy": "MIT (ver la nota sobre WebContainers)"
          },
          {
            "Característica": "Plataforma",
            "bolt.diy": "Windows, macOS, Linux, navegador"
          },
          {
            "Característica": "Modelos en la nube",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter y más"
          },
          {
            "Característica": "Modelos locales",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "Característica": "Precio",
            "bolt.diy": "Gratis; los proveedores cobran"
          },
          {
            "Característica": "Propietario del repositorio",
            "bolt.diy": "stackblitz-labs en GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "Qué hace",
        "content": [
          "**Escribes lo que quieres y bolt.diy genera los archivos del proyecto, los ejecuta y muestra una vista previa en vivo.** También ofrece bloqueo de archivos, restauración de instantáneas, búsqueda en el código, herramientas MCP (Model Context Protocol), integración con Supabase y prompts por voz.",
          "OpenRouter, Anthropic, OpenAI y Google vienen activados. Los demás proveedores se activan en los ajustes y una entrada \"OpenAI Like\" admite servicios compatibles. Cole Medin inició el proyecto, que hoy es un esfuerzo de la comunidad."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Qué funciona en local",
        "content": [
          "**Un modelo local solo cubre la generación de código; el entorno de ejecución y varias funciones siguen en línea.**",
          "Para Ollama, la ventana de contexto por defecto en el código fuente es de 65.536 tokens, lo que aumenta la memoria necesaria. El proyecto no indica cifras de RAM ni VRAM."
        ],
        "columns": [
          "Parte",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Parte": "Generación de código, proveedor local",
            "Dónde se ejecuta": "Tu servidor Ollama o LM Studio"
          },
          {
            "Parte": "Generación de código, nube",
            "Dónde se ejecuta": "El proveedor que elijas"
          },
          {
            "Parte": "Ejecución de la app generada",
            "Dónde se ejecuta": "WebContainer en el navegador o la app"
          },
          {
            "Parte": "Entorno WebContainer",
            "Dónde se ejecuta": "Se carga desde stackblitz.com por defecto"
          },
          {
            "Parte": "Historial de chat e instantáneas",
            "Dónde se ejecuta": "Almacenamiento del navegador (IndexedDB)"
          },
          {
            "Parte": "Publicación y push a Git",
            "Dónde se ejecuta": "El servicio en línea que conectes"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licencia, privacidad y límites",
        "content": [
          "**Antes de un uso comercial, revisa la licencia del entorno de ejecución y el tratamiento de tus claves API.** PromptQuorum no analizó el tráfico de red."
        ],
        "items": [
          "El código es MIT, pero el README advierte de condiciones comerciales para WebContainers, y webcontainers.io indica que el uso lucrativo en producción de esa API exige licencia (los prototipos no).",
          "Las claves introducidas en la interfaz se guardan en cookies del navegador y se envían al servidor de la aplicación con las peticiones.",
          "No hay cuentas ni sincronización; borrar los datos del navegador puede eliminar chats y proyectos.",
          "Los proveedores en la nube reciben tus prompts y el contexto del proyecto que se envía con ellos.",
          "Un responsable escribió en octubre de 2026 que no se planean funciones nuevas y que la plataforma marca gran parte del rumbo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy frente a las alternativas",
        "content": [
          "Estas herramientas también usan un modelo para escribir código."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "bolt.diy",
            "Elígela si": "Quieres pasar de un prompt a una app web con vista previa",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Dyad](/es/power-local-llm/dyad-review)",
            "Elígela si": "Quieres un creador de escritorio con archivos de proyecto normales",
            "Precio": "Gratis, Pro de pago"
          },
          {
            "Herramienta": "[OpenHands](/es/power-local-llm/openhands-review)",
            "Elígela si": "Quieres un agente de programación para tareas grandes",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Cline](/es/power-local-llm/cline-review)",
            "Elígela si": "Quieres un agente en VS Code sobre código existente",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es bolt.diy lo mismo que Bolt.new?",
            "a": "No. Bolt.new es la aplicación que StackBlitz ofrece como servicio; bolt.diy es el repositorio de código abierto que ejecutas con tus propios proveedores."
          },
          {
            "q": "¿Funciona Ollama con Docker?",
            "a": "Sí, cambiando la dirección: dentro del contenedor, 127.0.0.1 es el propio contenedor, así que la FAQ sugiere host.docker.internal en el puerto 11434."
          },
          {
            "q": "¿Puede un equipo compartir una instalación?",
            "a": "Un servidor puede alojar la app, pero cada navegador guarda sus propios chats y proyectos; no hay base de datos compartida."
          },
          {
            "q": "¿Sigue mantenido el proyecto?",
            "a": "Sí, con un alcance menor: correcciones, seguridad y dependencias."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "bolt.diy encaja con quien quiere prototipar apps web a partir de prompts y elegir el modelo libremente, incluido uno local.",
          "Las reservas: no es una herramienta aislada sin conexión, el entorno de ejecución tiene sus propias condiciones comerciales, no se planean funciones nuevas y PromptQuorum no ha probado la calidad de las apps generadas con ningún modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README en GitHub](https://github.com/stackblitz-labs/bolt.diy) — funciones, proveedores, instalación y licencia.",
          "[FAQ del proyecto](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — modelos locales, Docker, almacenamiento y claves.",
          "[Versión 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — número de versión e instaladores.",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — declaración de un responsable sobre el alcance.",
          "[Notas de arquitectura](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — dónde se ejecuta el código y se guardan los datos.",
          "[Uso comercial de WebContainers](https://webcontainers.io/enterprise) — cuándo hace falta licencia.",
          "[Paquete de la API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — dirección por defecto en stackblitz.com."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas de programación con IA local comparadas](/es/power-local-llm/local-llm-code-development-compared) — asistentes y creadores lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    "heroImage": "/images/bolt-diy-review-hero-fr.webp",
    "title": "bolt.diy : test du créateur d’apps web par IA avec modèles locaux",
    "seoTitle": "bolt.diy : créateur d’apps par IA et modèles locaux",
    "intro": "bolt.diy est un environnement open source qui transforme une demande en chat en application web à exécuter, modifier et déployer. Vous choisissez le fournisseur de modèle, cloud ou local. Ce test couvre l’installation, ce qui reste sur votre machine, les licences et les alternatives.",
    "metaDescription": "bolt.diy est un créateur d’apps web par IA (licence MIT) pour modèles cloud, Ollama ou LM Studio. Installateurs, données, WebContainer, limites.",
    "twitterDescription": "bolt.diy : créateur d’apps web par IA open source, avec modèles cloud ou locaux. Sources vérifiées, sans test maison.",
    "audience": "Développeurs et créateurs qui veulent générer des apps web par prompt avec le fournisseur de modèles de leur choix.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy avis",
      "bolt diy ollama",
      "créateur d’application ia open source",
      "alternative à bolt.new",
      "application web par prompt"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy crée des apps web à partir de prompts, avec un fournisseur de modèle choisi à chaque demande.** C’est un hybride : il peut viser Ollama ou LM Studio, mais son moteur d’exécution dans le navigateur vient de StackBlitz. Ce test s’appuie sur le dépôt et la documentation, sans essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "bolt.diy fonctionne-t-il entièrement hors ligne ?",
        "answer": "PromptQuorum ne peut pas le confirmer. Un modèle local peut écrire le code, mais l’environnement qui exécute le projet généré est chargé par défaut depuis stackblitz.com.",
        "bullets": [
          "Gratuit sous licence MIT ; les fournisseurs payants vous facturent directement.",
          "Des installateurs de bureau existent, le terminal n’est donc pas obligatoire.",
          "Aucune nouvelle fonction n’est prévue."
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
        "label": "Obtenir bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "Ce qui tourne en local",
        "anchor": "local-setup"
      },
      {
        "label": "Licence, confidentialité et limites",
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
            "text": "bolt.diy est un créateur d’applications web par IA, open source."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez une application, un modèle écrit les fichiers et vous la voyez tourner à côté d’un éditeur de code."
          }
        ],
        "items": [
          "Plus de 20 fournisseurs de modèles, services hébergés comme serveurs locaux.",
          "Éditeur, terminal, comparaison de fichiers et aperçu en direct accompagnent le chat.",
          "Export en ZIP, envoi vers Git ou déploiement sur Netlify, Vercel ou GitHub Pages.",
          "Le développement est en mode maintenance : correctifs et mises à jour des dépendances.",
          "L’usage commercial en production de l’API WebContainers sous-jacente exige une licence distincte."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir bolt.diy",
        "content": [
          "**Le plus rapide est un installateur de bureau de la dernière version GitHub ; depuis le code source, il faut Node.js 22.12 ou plus et pnpm.** Docker Compose est documenté comme troisième voie."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Documentation",
            "Lien": "[Documentation bolt.diy](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "Élément": "Windows (x64)",
            "Lien": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Élément": "macOS (Apple Silicon)",
            "Lien": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Élément": "Linux",
            "Lien": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Élément": "Depuis le code",
            "Lien": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "Élément": "Toutes les versions",
            "Lien": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "La version macOS n’est pas signée : macOS peut la bloquer au premier lancement. La version publiée ne propose pas d’installateur pour Mac Intel. L’adresse bolt.diy renvoie au dépôt GitHub ; PromptQuorum n’a trouvé aucune politique de confidentialité propre au projet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "bolt.diy"
        ],
        "rows": [
          {
            "Critère": "Version",
            "bolt.diy": "1.0.3 (15 novembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "bolt.diy": "4 décembre 2026"
          },
          {
            "Critère": "Licence",
            "bolt.diy": "MIT (voir la note WebContainers)"
          },
          {
            "Critère": "Plateforme",
            "bolt.diy": "Windows, macOS, Linux, navigateur"
          },
          {
            "Critère": "Modèles cloud",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter, etc."
          },
          {
            "Critère": "Modèles locaux",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "Critère": "Prix",
            "bolt.diy": "Gratuit ; les fournisseurs facturent"
          },
          {
            "Critère": "Propriétaire du dépôt",
            "bolt.diy": "stackblitz-labs sur GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "Fonctions",
        "content": [
          "**Vous écrivez ce que vous voulez, et bolt.diy génère les fichiers du projet, les exécute et affiche un aperçu en direct.** On y trouve aussi le verrouillage de fichiers, la restauration d’instantanés, la recherche dans le code, des outils MCP (Model Context Protocol), l’intégration Supabase et la saisie vocale.",
          "OpenRouter, Anthropic, OpenAI et Google sont activés par défaut. Les autres fournisseurs s’activent dans les réglages, et une entrée « OpenAI Like » accepte les services compatibles. Lancé par Cole Medin, le projet est aujourd’hui porté par la communauté."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ce qui tourne en local",
        "content": [
          "**Un modèle local ne couvre que la génération de code ; le moteur d’exécution et plusieurs fonctions restent en ligne.**",
          "Pour Ollama, la fenêtre de contexte par défaut dans le code source est de 65 536 tokens, ce qui augmente la mémoire nécessaire. Le projet n’indique aucun chiffre de RAM ou de VRAM."
        ],
        "columns": [
          "Partie",
          "Où cela s’exécute"
        ],
        "rows": [
          {
            "Partie": "Génération de code, fournisseur local",
            "Où cela s’exécute": "Votre serveur Ollama ou LM Studio"
          },
          {
            "Partie": "Génération de code, cloud",
            "Où cela s’exécute": "Chez le fournisseur choisi"
          },
          {
            "Partie": "Exécution de l’app générée",
            "Où cela s’exécute": "WebContainer dans le navigateur ou l’app"
          },
          {
            "Partie": "Moteur WebContainer",
            "Où cela s’exécute": "Chargé depuis stackblitz.com par défaut"
          },
          {
            "Partie": "Historique et instantanés",
            "Où cela s’exécute": "Stockage du navigateur (IndexedDB)"
          },
          {
            "Partie": "Déploiement et push Git",
            "Où cela s’exécute": "Le service en ligne connecté"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licence, confidentialité et limites",
        "content": [
          "**Avant tout usage commercial, vérifiez la licence du moteur d’exécution et le traitement de vos clés API.** PromptQuorum n’a pas analysé le trafic réseau."
        ],
        "items": [
          "Le code est sous MIT, mais le README signale des conditions commerciales pour WebContainers, et webcontainers.io précise que la production à but lucratif avec cette API demande une licence (pas les prototypes).",
          "Les clés saisies dans l’interface sont stockées dans des cookies du navigateur et envoyées au serveur de l’application avec les requêtes.",
          "Il n’y a ni comptes ni synchronisation ; effacer les données du navigateur peut supprimer conversations et projets.",
          "Les fournisseurs cloud reçoivent vos prompts et le contexte de projet qui les accompagne.",
          "Un mainteneur a écrit en octobre 2026 qu’aucune nouvelle fonction n’est prévue et que la plateforme oriente largement le projet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy face aux alternatives",
        "content": [
          "Ces outils font eux aussi écrire du code par un modèle."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "bolt.diy",
            "À choisir si": "Vous voulez passer d’un prompt à une app web avec aperçu",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Dyad](/fr/power-local-llm/dyad-review)",
            "À choisir si": "Vous voulez un créateur de bureau avec des fichiers ordinaires",
            "Prix": "Gratuit, Pro payant"
          },
          {
            "Outil": "[OpenHands](/fr/power-local-llm/openhands-review)",
            "À choisir si": "Vous voulez un agent de code pour des tâches plus lourdes",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent dans VS Code sur du code existant",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "bolt.diy est-il la même chose que Bolt.new ?",
            "a": "Non. Bolt.new est l’application que StackBlitz exploite comme service ; bolt.diy est le dépôt open source que vous lancez avec vos propres fournisseurs."
          },
          {
            "q": "Ollama fonctionne-t-il avec Docker ?",
            "a": "Oui, avec une autre adresse : dans le conteneur, 127.0.0.1 désigne le conteneur, la FAQ propose donc host.docker.internal sur le port 11434."
          },
          {
            "q": "Une équipe peut-elle partager une installation ?",
            "a": "Un serveur peut héberger l’application, mais chaque navigateur garde ses conversations et projets ; aucune base commune n’existe."
          },
          {
            "q": "Le projet est-il encore maintenu ?",
            "a": "Oui, avec un périmètre réduit : correctifs, sécurité et dépendances."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "bolt.diy convient à qui veut prototyper des apps web par prompt en choisissant librement le modèle, y compris local.",
          "Les réserves : ce n’est pas un outil isolé hors ligne, le moteur d’exécution a ses propres conditions commerciales, aucune nouvelle fonction n’est prévue et PromptQuorum n’a testé la qualité des apps générées avec aucun modèle."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/stackblitz-labs/bolt.diy) — fonctions, fournisseurs, installation et licence.",
          "[FAQ du projet](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — modèles locaux, Docker, stockage et clés.",
          "[Version 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — numéro de version et installateurs.",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — position d’un mainteneur sur le périmètre.",
          "[Notes d’architecture](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — où le code s’exécute et où vont les données.",
          "[Usage commercial de WebContainers](https://webcontainers.io/enterprise) — quand une licence est requise.",
          "[Paquet de l’API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — adresse par défaut sur stackblitz.com."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Outils de code IA locaux comparés](/fr/power-local-llm/local-llm-code-development-compared) — assistants et créateurs côte à côte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/bolt-diy-review-hero-ja.webp",
    "title": "bolt.diyレビュー：ローカルモデルも使えるAIアプリ作成ツール",
    "seoTitle": "bolt.diyレビュー：ローカルLLM対応のAIアプリ作成",
    "intro": "bolt.diyは、チャットの指示からWebアプリを作り、実行・編集・公開できるオープンソースの作業環境です。モデルの提供元はクラウドかローカルかを自分で選べます。このレビューでは導入方法、手元に残る処理、ライセンス、代替ツールを扱います。",
    "metaDescription": "bolt.diyはMITライセンスのAI Webアプリ作成ツール。クラウド、Ollama、LM Studioに対応。インストーラー、データの流れ、WebContainerのライセンスと制限を解説します。",
    "twitterDescription": "bolt.diyレビュー。クラウドでもローカルでも使えるオープンソースのAIアプリ作成ツール。出典確認のみで実機テストはしていません。",
    "audience": "好きなモデル提供元を使ってプロンプトからWebアプリを作りたい開発者や制作者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy レビュー",
      "bolt diy ollama",
      "AI アプリ作成 オープンソース",
      "bolt.new 代替",
      "プロンプト Webアプリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diyはプロンプトからWebアプリを作り、モデル提供元を指示ごとに選べます。** OllamaやLM Studioにも接続できますが、ブラウザ内の実行環境はStackBlitzから提供されるハイブリッド型です。内容はリポジトリと文書に基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "bolt.diyは完全にオフラインで動きますか？",
        "answer": "PromptQuorumでは確認できません。ローカルモデルでコードは書けますが、生成したプロジェクトを動かす実行環境は標準でstackblitz.comから読み込まれます。",
        "bullets": [
          "MITライセンスで無料。有料のモデル提供元は利用者に直接請求します。",
          "デスクトップ版インストーラーがあるため、ターミナルは必須ではありません。",
          "新機能の追加予定はありません。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "bolt.diyの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "ローカルで動く範囲",
        "anchor": "local-setup"
      },
      {
        "label": "ライセンス・プライバシー・制限",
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
        "label": "まとめ",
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
            "text": "bolt.diyはオープンソースのAI Webアプリ作成ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "作りたいアプリを説明すると、モデルがファイルを書き、コードエディタの横で動きを確認できます。"
          }
        ],
        "items": [
          "クラウドサービスとローカルサーバーを含む20以上のモデル提供元に対応します。",
          "チャットの横にエディタ、ターミナル、差分表示、ライブプレビューがあります。",
          "ZIP出力、Gitへのプッシュ、Netlify・Vercel・GitHub Pagesへの公開ができます。",
          "開発は保守モードで、修正と依存関係の更新が中心です。",
          "基盤のWebContainers APIを商用の本番環境で使うには別途ライセンスが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "bolt.diyの入手",
        "content": [
          "**最も手軽なのは、GitHubの最新リリースにあるデスクトップ版インストーラーです。ソースから動かす場合はNode.js 22.12以上とpnpmが必要です。** Docker Composeによる方法も文書化されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ドキュメント",
            "リンク": "[bolt.diyドキュメント](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "項目": "Windows（x64）",
            "リンク": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "項目": "macOS（Appleシリコン）",
            "リンク": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "項目": "Linux",
            "リンク": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "項目": "ソースから",
            "リンク": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "項目": "全リリース",
            "リンク": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "macOS版は未署名のため、初回起動時にmacOSがブロックすることがあります。このリリースにIntel Mac用インストーラーはありません。bolt.diyのアドレスはGitHubリポジトリに転送されます。プロジェクト独自のプライバシーポリシーは見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "bolt.diy"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "bolt.diy": "1.0.3（2026年11月15日）"
          },
          {
            "項目": "最終更新",
            "bolt.diy": "2026年12月4日"
          },
          {
            "項目": "ライセンス",
            "bolt.diy": "MIT（WebContainersの注記参照）"
          },
          {
            "項目": "対応環境",
            "bolt.diy": "Windows・macOS・Linux・ブラウザ"
          },
          {
            "項目": "クラウドモデル",
            "bolt.diy": "OpenAI、Anthropic、Google、OpenRouterなど"
          },
          {
            "項目": "ローカルモデル",
            "bolt.diy": "Ollama、LM Studio"
          },
          {
            "項目": "料金",
            "bolt.diy": "無料（モデル提供元は別途請求）"
          },
          {
            "項目": "リポジトリ所有者",
            "bolt.diy": "GitHubのstackblitz-labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "できること",
        "content": [
          "**作りたいものを入力すると、bolt.diyがプロジェクトのファイルを生成して実行し、ライブプレビューを表示します。** ファイルロック、スナップショット復元、コード検索、MCP（Model Context Protocol）ツール、Supabase連携、音声入力も備えています。",
          "標準ではOpenRouter、Anthropic、OpenAI、Googleが有効です。他の提供元は設定で有効にでき、「OpenAI Like」で互換サービスも使えます。Cole Medin氏が始めたプロジェクトで、現在はコミュニティが支えています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルで動く範囲",
        "content": [
          "**ローカルモデルが担うのはコード生成だけで、実行環境やいくつかの機能はオンラインのままです。**",
          "ソースコード上のOllamaの標準コンテキスト長は65,536トークンで、必要なメモリが増えます。RAMやVRAMの目安は示されていません。"
        ],
        "columns": [
          "処理",
          "実行場所"
        ],
        "rows": [
          {
            "処理": "コード生成（ローカル）",
            "実行場所": "自分のOllamaかLM Studioサーバー"
          },
          {
            "処理": "コード生成（クラウド）",
            "実行場所": "選んだ提供元"
          },
          {
            "処理": "生成アプリの実行",
            "実行場所": "ブラウザまたはアプリ内のWebContainer"
          },
          {
            "処理": "WebContainerの実行環境",
            "実行場所": "標準でstackblitz.comから読み込み"
          },
          {
            "処理": "チャット履歴とスナップショット",
            "実行場所": "端末のブラウザ保存領域（IndexedDB）"
          },
          {
            "処理": "公開とGitへのプッシュ",
            "実行場所": "接続したオンラインサービス"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ライセンス・プライバシー・制限",
        "content": [
          "**商用利用の前に、実行環境のライセンスとAPIキーの扱いを確認してください。** PromptQuorumは通信内容を調査していません。"
        ],
        "items": [
          "コードはMITですが、READMEはWebContainersの商用条件を明記しており、webcontainers.ioによると営利の本番利用にはライセンスが必要です（試作は不要）。",
          "画面で入力したキーはブラウザのCookieに保存され、リクエストと一緒にアプリのサーバーへ送られます。",
          "ユーザーアカウントや同期はなく、ブラウザのデータを消すとチャットやプロジェクトが失われることがあります。",
          "クラウド提供元には、プロンプトと一緒に送られるプロジェクトの内容が渡ります。",
          "保守担当者は2026年10月、新機能の予定はなく、方向性の多くは基盤側が決めると述べています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diyと代替ツール",
        "content": [
          "次のツールもモデルにコードを書かせます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "bolt.diy",
            "向いている場合": "プロンプトからプレビュー付きでWebアプリを作りたい",
            "料金": "無料"
          },
          {
            "ツール": "[Dyad](/ja/power-local-llm/dyad-review)",
            "向いている場合": "通常のファイルで管理するデスクトップ版を使いたい",
            "料金": "無料（Proは有料）"
          },
          {
            "ツール": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "向いている場合": "大きな開発タスク向けのエージェントが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "向いている場合": "既存コードをVS Code内のエージェントで扱いたい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "bolt.diyはBolt.newと同じですか？",
            "a": "いいえ。Bolt.newはStackBlitzがサービスとして運営するアプリで、bolt.diyは自分の提供元を使って動かすオープンソースのリポジトリです。"
          },
          {
            "q": "DockerでOllamaは使えますか？",
            "a": "使えます。ただしコンテナ内の127.0.0.1はコンテナ自身を指すため、FAQはhost.docker.internalのポート11434を案内しています。"
          },
          {
            "q": "チームで1つの環境を共有できますか？",
            "a": "サーバーでアプリを配信できますが、チャットとプロジェクトは各ブラウザに残り、共有データベースはありません。"
          },
          {
            "q": "プロジェクトは今も保守されていますか？",
            "a": "はい。範囲を絞り、不具合修正、セキュリティ、依存関係の更新が行われています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "bolt.diyは、ローカルを含めモデルを自由に選びながら、プロンプトでWebアプリを試作したい人に向いています。",
          "注意点は、完全なオフラインツールではないこと、実行環境に独自の商用条件があること、新機能の予定がないこと、生成アプリの品質をPromptQuorumがどのモデルでも検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/stackblitz-labs/bolt.diy) — 機能、提供元、導入方法、ライセンス。",
          "[プロジェクトFAQ](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — ローカルモデル、Docker、保存場所、キー。",
          "[リリース1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — バージョンとインストーラー。",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — 開発範囲に関する保守担当者の発言。",
          "[設計メモ](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — コードの実行場所とデータの保存先。",
          "[WebContainersの商用利用](https://webcontainers.io/enterprise) — ライセンスが必要な条件。",
          "[WebContainer APIパッケージ](https://www.npmjs.com/package/@webcontainer/api) — stackblitz.comを使う標準設定。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIコーディングツール比較](/ja/power-local-llm/local-llm-code-development-compared) — アシスタントとアプリ作成ツールを一覧比較。",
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
    "heroImage": "/images/bolt-diy-review-hero-zh.webp",
    "title": "bolt.diy 评测：支持本地模型的 AI 网页应用生成工具",
    "seoTitle": "bolt.diy 评测：支持本地模型的 AI 应用生成器",
    "intro": "bolt.diy 是一个开源工作区，能把聊天中的需求变成可以运行、编辑和部署的网页应用。模型提供商由你选择，云端或本地均可。本文介绍安装方式、哪些部分留在本机、许可条款以及替代工具。",
    "metaDescription": "bolt.diy 是 MIT 许可的 AI 网页应用生成工具，可接云端模型、Ollama 或 LM Studio。本文介绍桌面安装包、数据流向、WebContainer 商业许可条件以及使用限制与替代工具。",
    "twitterDescription": "bolt.diy 评测：开源 AI 应用生成器，支持云端或本地模型。仅核对公开资料，未实际测试。",
    "audience": "想用自己选定的模型提供商、通过提示词生成网页应用的开发者和创作者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy 评测",
      "bolt diy ollama",
      "开源 AI 应用生成器",
      "bolt.new 替代",
      "提示词生成网页应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy 根据提示词生成网页应用，每次提问都可以选择模型提供商。** 它属于混合型工具：可以连接 Ollama 或 LM Studio，但浏览器内的运行环境来自 StackBlitz。本文依据代码仓库和文档，未进行实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "bolt.diy 能完全离线运行吗？",
        "answer": "PromptQuorum 无法确认。本地模型可以编写代码，但运行生成项目的环境默认从 stackblitz.com 加载。",
        "bullets": [
          "MIT 许可，免费下载；付费模型提供商直接向你收费。",
          "提供桌面安装包，不一定需要终端。",
          "项目不再计划新功能。"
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
        "label": "获取 bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "哪些在本地运行",
        "anchor": "local-setup"
      },
      {
        "label": "许可、隐私与限制",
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
        "label": "资料来源",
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
            "text": "bolt.diy 是一款开源的 AI 网页应用生成工具。"
          },
          {
            "type": "plain-terms",
            "text": "你描述想要的应用，模型编写文件，你在代码编辑器旁边看着它运行。"
          }
        ],
        "items": [
          "支持二十多家模型提供商，包括托管服务和本地服务器。",
          "聊天窗口旁有编辑器、终端、差异视图和实时预览。",
          "项目可导出为 ZIP、推送到 Git，或部署到 Netlify、Vercel、GitHub Pages。",
          "开发已进入维护状态：以修复问题和更新依赖为主。",
          "将底层 WebContainers API 用于商业生产环境需要另行取得许可。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 bolt.diy",
        "content": [
          "**最快的方式是从 GitHub 最新版本下载桌面安装包；从源码运行需要 Node.js 22.12 或更高版本以及 pnpm。** 文档中还提供 Docker Compose 方式。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "文档",
            "链接": "[bolt.diy 文档](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "项目": "源代码",
            "链接": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "项目": "Windows（x64）",
            "链接": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "项目": "macOS（Apple 芯片）",
            "链接": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "项目": "Linux",
            "链接": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "项目": "从源码运行",
            "链接": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "项目": "全部版本",
            "链接": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "macOS 版本未签名，首次启动可能被系统拦截。该版本没有提供 Intel Mac 安装包。bolt.diy 网址会跳转到 GitHub 仓库；PromptQuorum 未找到该项目单独的隐私政策。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "bolt.diy"
        ],
        "rows": [
          {
            "属性": "版本",
            "bolt.diy": "1.0.3（2026年11月15日）"
          },
          {
            "属性": "最近更新",
            "bolt.diy": "2026年12月4日"
          },
          {
            "属性": "许可证",
            "bolt.diy": "MIT（见 WebContainers 说明）"
          },
          {
            "属性": "平台",
            "bolt.diy": "Windows、macOS、Linux、浏览器"
          },
          {
            "属性": "云端模型",
            "bolt.diy": "OpenAI、Anthropic、Google、OpenRouter 等"
          },
          {
            "属性": "本地模型",
            "bolt.diy": "Ollama、LM Studio"
          },
          {
            "属性": "价格",
            "bolt.diy": "免费；模型提供商另行收费"
          },
          {
            "属性": "仓库所有者",
            "bolt.diy": "GitHub 上的 stackblitz-labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "主要功能",
        "content": [
          "**输入你的需求，bolt.diy 就会生成项目文件、运行它们并显示实时预览。** 它还提供文件锁定、快照恢复、代码搜索、MCP（Model Context Protocol）工具、Supabase 集成和语音输入。",
          "默认启用 OpenRouter、Anthropic、OpenAI 和 Google，其他提供商可在设置中开启，“OpenAI Like” 选项可接入兼容服务。项目最初由 Cole Medin 发起，现由社区维护。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "哪些在本地运行",
        "content": [
          "**本地模型只负责生成代码；运行环境和若干功能仍需联网。**",
          "源代码中 Ollama 的默认上下文长度为 65,536 个 token，会增加内存需求。项目未给出内存或显存要求。"
        ],
        "columns": [
          "环节",
          "运行位置"
        ],
        "rows": [
          {
            "环节": "代码生成（本地提供商）",
            "运行位置": "你的 Ollama 或 LM Studio 服务"
          },
          {
            "环节": "代码生成（云端提供商）",
            "运行位置": "所选提供商"
          },
          {
            "环节": "运行生成的应用",
            "运行位置": "浏览器或桌面应用中的 WebContainer"
          },
          {
            "环节": "WebContainer 运行环境",
            "运行位置": "默认从 stackblitz.com 加载"
          },
          {
            "环节": "聊天记录与快照",
            "运行位置": "本机浏览器存储（IndexedDB）"
          },
          {
            "环节": "部署与 Git 推送",
            "运行位置": "你连接的在线服务"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "许可、隐私与限制",
        "content": [
          "**商业使用前，请确认运行环境的许可以及 API 密钥的处理方式。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "代码采用 MIT 许可，但 README 指出 WebContainers 有商业条款；webcontainers.io 称营利性生产环境使用该 API 需要许可（原型除外）。",
          "在界面中输入的密钥保存在浏览器 Cookie 中，并随请求发送到应用服务器。",
          "没有用户账户和同步功能；清除浏览器数据可能删除聊天和项目。",
          "云端提供商会收到你的提示词以及随之发送的项目内容。",
          "一位维护者在 2026 年 10 月表示不计划新功能，项目方向在很大程度上取决于底层平台。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy 与替代工具对比",
        "content": [
          "以下工具同样让模型替你写代码。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "bolt.diy",
            "适合场景": "想在一个工作区里从提示词得到带预览的网页应用",
            "价格": "免费"
          },
          {
            "工具": "[Dyad](/zh/power-local-llm/dyad-review)",
            "适合场景": "想要以普通项目文件保存的桌面生成器",
            "价格": "免费，Pro 收费"
          },
          {
            "工具": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "适合场景": "想要处理较大开发任务的编程智能体",
            "价格": "免费"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想在 VS Code 中对现有代码使用智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "bolt.diy 和 Bolt.new 是一回事吗？",
            "a": "不是。Bolt.new 是 StackBlitz 以服务形式运营的应用；bolt.diy 是你用自己的提供商运行的开源仓库。"
          },
          {
            "q": "在 Docker 中能用 Ollama 吗？",
            "a": "可以，但要改地址：容器内的 127.0.0.1 指向容器本身，FAQ 建议使用 host.docker.internal 的 11434 端口。"
          },
          {
            "q": "团队可以共用一套部署吗？",
            "a": "服务器可以托管应用，但聊天和项目保存在各自的浏览器中，没有共享的项目数据库。"
          },
          {
            "q": "项目还在维护吗？",
            "a": "在维护，但范围缩小：修复问题、安全更新和依赖更新。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "bolt.diy 适合想用提示词快速做网页应用原型、并自由选择模型（包括本地模型）的人。",
          "需要注意：它不是封闭的离线工具，运行环境有独立的商业条款，项目不计划新功能，PromptQuorum 也没有用任何模型测试过生成应用的质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[GitHub README](https://github.com/stackblitz-labs/bolt.diy) — 功能、提供商、安装方式与许可。",
          "[项目 FAQ](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — 本地模型、Docker、存储与密钥。",
          "[1.0.3 版本](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — 版本号与安装包。",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — 维护者关于项目范围的说明。",
          "[架构说明](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — 代码在哪里运行、数据存在哪里。",
          "[WebContainers 商业使用](https://webcontainers.io/enterprise) — 何时需要许可。",
          "[WebContainer API 软件包](https://www.npmjs.com/package/@webcontainer/api) — 默认使用 stackblitz.com 的设置。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地 AI 编程工具对比](/zh/power-local-llm/local-llm-code-development-compared) — 编程助手与应用生成器并列比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "heroImage": "/images/bolt-diy-review-hero-pt.webp",
    "title": "bolt.diy: análise do criador de apps web com IA e modelos locais",
    "seoTitle": "bolt.diy: criador de apps com IA e modelos locais",
    "intro": "bolt.diy é um ambiente de código aberto que transforma um pedido no chat em um aplicativo web que você pode executar, editar e publicar. Você escolhe o provedor do modelo, na nuvem ou local. Esta análise cobre instalação, o que fica no seu computador, licenças e alternativas.",
    "metaDescription": "bolt.diy é um criador de apps web com IA (licença MIT) para modelos na nuvem, Ollama ou LM Studio. Instaladores, dados, WebContainer e limites.",
    "twitterDescription": "bolt.diy: criador de apps web com IA de código aberto, com modelos na nuvem ou locais. Fontes conferidas, sem teste próprio.",
    "audience": "Desenvolvedores e criadores que querem gerar apps web a partir de prompts com o provedor de modelos que preferirem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy análise",
      "bolt diy ollama",
      "criador de apps com ia código aberto",
      "alternativa ao bolt.new",
      "app web por prompt"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O bolt.diy cria apps web a partir de prompts, com o provedor de modelo escolhido a cada mensagem.** É híbrido: pode usar Ollama ou LM Studio, mas o ambiente de execução no navegador vem da StackBlitz. A análise se baseia no repositório e na documentação, sem testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O bolt.diy funciona totalmente offline?",
        "answer": "A PromptQuorum não pode confirmar isso. Um modelo local pode escrever o código, mas o ambiente que executa o projeto gerado é carregado por padrão de stackblitz.com.",
        "bullets": [
          "Gratuito sob licença MIT; provedores pagos cobram você diretamente.",
          "Há instaladores para desktop, então o terminal não é obrigatório.",
          "Não há novos recursos planejados."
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
        "label": "Como obter o bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "O que roda localmente",
        "anchor": "local-setup"
      },
      {
        "label": "Licença, privacidade e limites",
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
            "text": "O bolt.diy é um criador de aplicativos web com IA, de código aberto."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve um app, um modelo escreve os arquivos e você o vê funcionando ao lado de um editor de código."
          }
        ],
        "items": [
          "Mais de 20 provedores de modelos, entre serviços hospedados e servidores locais.",
          "Ao lado do chat há editor, terminal, comparação de arquivos e prévia ao vivo.",
          "Dá para exportar em ZIP, enviar ao Git ou publicar no Netlify, Vercel ou GitHub Pages.",
          "O desenvolvimento está em manutenção: correções e atualização de dependências.",
          "O uso comercial em produção da API WebContainers usada por baixo exige licença à parte."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o bolt.diy",
        "content": [
          "**O caminho mais rápido é um instalador de desktop da versão mais recente no GitHub; rodar pelo código exige Node.js 22.12 ou superior e pnpm.** O Docker Compose é documentado como terceira opção."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Documentação",
            "Link": "[Documentação do bolt.diy](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "Item": "Windows (x64)",
            "Link": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "macOS (Apple Silicon)",
            "Link": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "Linux",
            "Link": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "Item": "Pelo código",
            "Link": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "Item": "Todas as versões",
            "Link": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "A versão para macOS não é assinada, então o macOS pode bloqueá-la na primeira abertura. A versão não traz instalador para Mac com Intel. O endereço bolt.diy redireciona para o repositório no GitHub; a PromptQuorum não encontrou uma política de privacidade própria do projeto."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "bolt.diy"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "bolt.diy": "1.0.3 (15 de novembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "bolt.diy": "4 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "bolt.diy": "MIT (veja a nota sobre WebContainers)"
          },
          {
            "Atributo": "Plataforma",
            "bolt.diy": "Windows, macOS, Linux, navegador"
          },
          {
            "Atributo": "Modelos na nuvem",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter e outros"
          },
          {
            "Atributo": "Modelos locais",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "Atributo": "Preço",
            "bolt.diy": "Grátis; os provedores cobram"
          },
          {
            "Atributo": "Dono do repositório",
            "bolt.diy": "stackblitz-labs no GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "O que faz",
        "content": [
          "**Você escreve o que quer e o bolt.diy gera os arquivos do projeto, executa e mostra uma prévia ao vivo.** Também há bloqueio de arquivos, restauração de snapshots, busca no código, ferramentas MCP (Model Context Protocol), integração com Supabase e prompts por voz.",
          "OpenRouter, Anthropic, OpenAI e Google vêm ativados. Outros provedores são ativados nas configurações, e uma opção \"OpenAI Like\" aceita serviços compatíveis. O projeto foi iniciado por Cole Medin e hoje é mantido pela comunidade."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "O que roda localmente",
        "content": [
          "**Um modelo local cobre só a geração de código; o ambiente de execução e vários recursos continuam online.**",
          "Para o Ollama, a janela de contexto padrão no código-fonte é de 65.536 tokens, o que aumenta a memória necessária. O projeto não informa RAM nem VRAM."
        ],
        "columns": [
          "Parte",
          "Onde roda"
        ],
        "rows": [
          {
            "Parte": "Geração de código, provedor local",
            "Onde roda": "Seu servidor Ollama ou LM Studio"
          },
          {
            "Parte": "Geração de código, nuvem",
            "Onde roda": "O provedor escolhido"
          },
          {
            "Parte": "Execução do app gerado",
            "Onde roda": "WebContainer no navegador ou no app"
          },
          {
            "Parte": "Ambiente WebContainer",
            "Onde roda": "Carregado de stackblitz.com por padrão"
          },
          {
            "Parte": "Histórico e snapshots",
            "Onde roda": "Armazenamento do navegador (IndexedDB)"
          },
          {
            "Parte": "Publicação e push no Git",
            "Onde roda": "O serviço online conectado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licença, privacidade e limites",
        "content": [
          "**Antes do uso comercial, verifique a licença do ambiente de execução e o tratamento das suas chaves de API.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "O código é MIT, mas o README cita condições comerciais para o WebContainers, e o webcontainers.io informa que o uso com fins lucrativos em produção dessa API exige licença (protótipos não).",
          "As chaves digitadas na interface ficam em cookies do navegador e são enviadas ao servidor do aplicativo com as requisições.",
          "Não há contas nem sincronização; limpar os dados do navegador pode apagar conversas e projetos.",
          "Provedores na nuvem recebem seus prompts e o contexto do projeto enviado junto.",
          "Um mantenedor escreveu em outubro de 2026 que não há novos recursos planejados e que a plataforma define boa parte do rumo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy e alternativas",
        "content": [
          "Estas ferramentas também usam um modelo para escrever código."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "bolt.diy",
            "Escolha se": "Você quer ir de um prompt a um app web com prévia",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Dyad](/pt/power-local-llm/dyad-review)",
            "Escolha se": "Você quer um criador de desktop com arquivos comuns",
            "Preço": "Grátis, Pro pago"
          },
          {
            "Ferramenta": "[OpenHands](/pt/power-local-llm/openhands-review)",
            "Escolha se": "Você quer um agente de programação para tarefas maiores",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha se": "Você quer um agente no VS Code sobre código existente",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O bolt.diy é o mesmo que o Bolt.new?",
            "a": "Não. O Bolt.new é o aplicativo que a StackBlitz opera como serviço; o bolt.diy é o repositório de código aberto que você roda com seus próprios provedores."
          },
          {
            "q": "O Ollama funciona com Docker?",
            "a": "Sim, com outro endereço: dentro do contêiner, 127.0.0.1 é o próprio contêiner, por isso a FAQ sugere host.docker.internal na porta 11434."
          },
          {
            "q": "Uma equipe pode compartilhar uma instalação?",
            "a": "Um servidor pode hospedar o app, mas cada navegador guarda as próprias conversas e projetos; não há banco compartilhado."
          },
          {
            "q": "O projeto ainda é mantido?",
            "a": "Sim, em escopo menor: correções, segurança e dependências."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O bolt.diy serve a quem quer prototipar apps web por prompt com liberdade para escolher o modelo, inclusive local.",
          "As ressalvas: não é uma ferramenta isolada offline, o ambiente de execução tem condições comerciais próprias, não há novos recursos planejados e a PromptQuorum não testou a qualidade dos apps gerados com nenhum modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/stackblitz-labs/bolt.diy) — recursos, provedores, instalação e licença.",
          "[FAQ do projeto](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — modelos locais, Docker, armazenamento e chaves.",
          "[Versão 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — número da versão e instaladores.",
          "[Issue #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — declaração de um mantenedor sobre o escopo.",
          "[Notas de arquitetura](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — onde o código roda e os dados ficam.",
          "[Uso comercial do WebContainers](https://webcontainers.io/enterprise) — quando a licença é necessária.",
          "[Pacote da API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — endereço padrão em stackblitz.com."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Ferramentas de código com IA local comparadas](/pt/power-local-llm/local-llm-code-development-compared) — assistentes e criadores lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "heroImage": "/images/bolt-diy-review-hero-ar.webp",
    "title": "مراجعة bolt.diy: أداة بناء تطبيقات ويب بالذكاء الاصطناعي تدعم النماذج المحلية",
    "seoTitle": "مراجعة bolt.diy: بناء تطبيقات ويب بنماذج محلية",
    "intro": "bolt.diy بيئة عمل مفتوحة المصدر تحوّل طلبًا في المحادثة إلى تطبيق ويب يمكنك تشغيله وتعديله ونشره. أنت من يختار مزوّد النموذج، سحابيًا كان أو محليًا. تتناول هذه المراجعة التثبيت وما يبقى على جهازك والتراخيص والبدائل.",
    "metaDescription": "bolt.diy أداة مفتوحة المصدر برخصة MIT لبناء تطبيقات الويب مع نماذج سحابية أو Ollama أو LM Studio. المثبّتات وتدفق البيانات وترخيص WebContainer والقيود.",
    "twitterDescription": "مراجعة bolt.diy: أداة مفتوحة المصدر لبناء التطبيقات بنماذج سحابية أو محلية. راجعنا المصادر دون تجربة عملية.",
    "audience": "المطورون وصنّاع المنتجات الراغبون في توليد تطبيقات ويب من الأوامر النصية مع مزوّد نماذج يختارونه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "مراجعة bolt.diy",
      "bolt diy ollama",
      "أداة بناء تطبيقات مفتوحة المصدر",
      "بديل bolt.new",
      "تطبيق ويب من برومبت"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يبني bolt.diy تطبيقات ويب من الأوامر النصية، وتختار مزوّد النموذج مع كل طلب.** وهو أداة هجينة: يمكنه الاتصال بـ Ollama أو LM Studio، لكن بيئة التشغيل داخل المتصفح تأتي من StackBlitz. تستند المراجعة إلى المستودع والوثائق لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل bolt.diy دون اتصال تمامًا؟",
        "answer": "لا تستطيع PromptQuorum تأكيد ذلك. يمكن لنموذج محلي كتابة الشيفرة، لكن البيئة التي تشغّل المشروع المولَّد تُحمَّل افتراضيًا من stackblitz.com.",
        "bullets": [
          "مجاني برخصة MIT، ومزوّدو النماذج المدفوعون يحاسبونك مباشرة.",
          "تتوفر مثبّتات لسطح المكتب، فالطرفية ليست ضرورية.",
          "لا توجد ميزات جديدة مخططة."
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
        "label": "الحصول على bolt.diy",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "ما يعمل محليًا",
        "anchor": "local-setup"
      },
      {
        "label": "الترخيص والخصوصية والقيود",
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
            "text": "bolt.diy أداة مفتوحة المصدر لبناء تطبيقات الويب بالذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تصف التطبيق، فيكتب النموذج الملفات، وتشاهده يعمل بجوار محرر الشيفرة."
          }
        ],
        "items": [
          "أكثر من 20 مزوّدًا للنماذج، من خدمات مستضافة وخوادم محلية.",
          "بجوار المحادثة محرر وطرفية وعرض للفروقات ومعاينة حية.",
          "يمكن تصدير المشروع بصيغة ZIP أو دفعه إلى Git أو نشره على Netlify أو Vercel أو GitHub Pages.",
          "التطوير في وضع الصيانة: إصلاحات وتحديث للاعتماديات.",
          "الاستخدام التجاري في بيئة الإنتاج لواجهة WebContainers التي يقوم عليها يتطلب ترخيصًا منفصلًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على bolt.diy",
        "content": [
          "**أسرع طريقة هي مثبّت سطح المكتب من أحدث إصدار على GitHub، أما التشغيل من المصدر فيحتاج Node.js 22.12 أو أحدث وpnpm.** وتوثّق التعليمات Docker Compose طريقةً ثالثة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الوثائق",
            "الرابط": "[وثائق bolt.diy](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "العنصر": "Windows (x64)",
            "الرابط": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "العنصر": "macOS (Apple Silicon)",
            "الرابط": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "العنصر": "Linux",
            "الرابط": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "العنصر": "من المصدر",
            "الرابط": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "العنصر": "كل الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "نسخة macOS غير موقّعة، لذا قد يمنع النظام تشغيلها أول مرة. ولا يتضمن الإصدار مثبّتًا لأجهزة Mac بمعالج Intel. يعيد العنوان bolt.diy التوجيه إلى مستودع GitHub، ولم تجد PromptQuorum سياسة خصوصية خاصة بالمشروع."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "bolt.diy"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "bolt.diy": "1.0.3 (15 نوفمبر 2026)"
          },
          {
            "الخاصية": "آخر تحديث",
            "bolt.diy": "4 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "bolt.diy": "MIT (انظر ملاحظة WebContainers)"
          },
          {
            "الخاصية": "المنصة",
            "bolt.diy": "Windows وmacOS وLinux والمتصفح"
          },
          {
            "الخاصية": "النماذج السحابية",
            "bolt.diy": "OpenAI وAnthropic وGoogle وOpenRouter وغيرها"
          },
          {
            "الخاصية": "النماذج المحلية",
            "bolt.diy": "Ollama وLM Studio"
          },
          {
            "الخاصية": "السعر",
            "bolt.diy": "مجاني، والمزوّدون يحاسبونك"
          },
          {
            "الخاصية": "مالك المستودع",
            "bolt.diy": "stackblitz-labs على GitHub"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "ماذا يفعل",
        "content": [
          "**تكتب ما تريد فيولّد bolt.diy ملفات المشروع ويشغّلها ويعرض معاينة حية.** ويوفر أيضًا قفل الملفات واستعادة اللقطات والبحث في الشيفرة وأدوات MCP (Model Context Protocol) والتكامل مع Supabase والإدخال الصوتي.",
          "تكون OpenRouter وAnthropic وOpenAI وGoogle مفعّلة افتراضيًا، وتُفعَّل البقية من الإعدادات، ويقبل خيار «OpenAI Like» الخدمات المتوافقة. بدأ المشروعَ Cole Medin وصار اليوم جهدًا مجتمعيًا."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ما يعمل محليًا",
        "content": [
          "**النموذج المحلي يغطي توليد الشيفرة فقط، أما بيئة التشغيل وعدة ميزات فتبقى عبر الإنترنت.**",
          "نافذة السياق الافتراضية لـ Ollama في الشيفرة المصدرية هي 65,536 رمزًا، ما يزيد الحاجة إلى الذاكرة. ولا يذكر المشروع متطلبات RAM أو VRAM."
        ],
        "columns": [
          "الجزء",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الجزء": "توليد الشيفرة، مزوّد محلي",
            "مكان التشغيل": "خادم Ollama أو LM Studio لديك"
          },
          {
            "الجزء": "توليد الشيفرة، مزوّد سحابي",
            "مكان التشغيل": "لدى المزوّد المختار"
          },
          {
            "الجزء": "تشغيل التطبيق المولَّد",
            "مكان التشغيل": "WebContainer في المتصفح أو التطبيق"
          },
          {
            "الجزء": "ملفات بيئة WebContainer",
            "مكان التشغيل": "تُحمَّل من stackblitz.com افتراضيًا"
          },
          {
            "الجزء": "سجل المحادثة واللقطات",
            "مكان التشغيل": "تخزين المتصفح (IndexedDB) على جهازك"
          },
          {
            "الجزء": "النشر والدفع إلى Git",
            "مكان التشغيل": "الخدمة التي تربطها"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الترخيص والخصوصية والقيود",
        "content": [
          "**قبل الاستخدام التجاري تحقّق من ترخيص بيئة التشغيل ومن طريقة التعامل مع مفاتيح API.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "الشيفرة برخصة MIT، لكن ملف README يشير إلى شروط تجارية لـ WebContainers، ويذكر webcontainers.io أن الاستخدام الربحي في الإنتاج يتطلب ترخيصًا (لا النماذج الأولية).",
          "تُحفظ المفاتيح المُدخلة في الواجهة في ملفات تعريف الارتباط وتُرسل مع الطلبات إلى خادم التطبيق.",
          "لا توجد حسابات أو مزامنة، وقد يؤدي مسح بيانات المتصفح إلى حذف المحادثات والمشاريع.",
          "يستلم المزوّدون السحابيون أوامرك وسياق المشروع المرسل معها.",
          "كتب أحد القائمين على الصيانة في أكتوبر 2026 أنه لا ميزات جديدة مخططة وأن المنصة تحدد جزءًا كبيرًا من الاتجاه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy مقارنة بالبدائل",
        "content": [
          "هذه الأدوات تجعل النموذج يكتب الشيفرة أيضًا."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "bolt.diy",
            "اخترها إذا": "تريد الانتقال من أمر نصي إلى تطبيق ويب مع معاينة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Dyad](/ar/power-local-llm/dyad-review)",
            "اخترها إذا": "تريد أداة سطح مكتب تحفظ المشاريع كملفات عادية",
            "السعر": "مجاني مع Pro مدفوع"
          },
          {
            "الأداة": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "اخترها إذا": "تريد وكيل برمجة للمهام الأكبر",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "اخترها إذا": "تريد وكيلًا داخل VS Code لشيفرة قائمة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل bolt.diy هو نفسه Bolt.new؟",
            "a": "لا. Bolt.new تطبيق تشغّله StackBlitz خدمةً، أما bolt.diy فمستودع مفتوح المصدر تشغّله بمزوّديك."
          },
          {
            "q": "هل يعمل Ollama مع Docker؟",
            "a": "نعم بعنوان مختلف: داخل الحاوية يشير 127.0.0.1 إلى الحاوية نفسها، لذا تقترح الأسئلة الشائعة host.docker.internal على المنفذ 11434."
          },
          {
            "q": "هل يمكن لفريق مشاركة تثبيت واحد؟",
            "a": "يمكن لخادم استضافة التطبيق، لكن كل متصفح يحتفظ بمحادثاته ومشاريعه ولا توجد قاعدة مشتركة."
          },
          {
            "q": "هل ما زال المشروع يُصان؟",
            "a": "نعم بنطاق أضيق: إصلاحات وتحديثات أمنية وتحديث الاعتماديات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب bolt.diy من يريد بناء نماذج أولية لتطبيقات الويب بالأوامر النصية مع حرية اختيار النموذج، بما فيه المحلي.",
          "التحفظات: ليس أداة معزولة دون اتصال، ولبيئة التشغيل شروط تجارية خاصة، ولا توجد ميزات جديدة مخططة، ولم تختبر PromptQuorum جودة التطبيقات المولَّدة بأي نموذج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/stackblitz-labs/bolt.diy) — الميزات والمزوّدون والتثبيت والترخيص.",
          "[الأسئلة الشائعة للمشروع](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — النماذج المحلية وDocker والتخزين والمفاتيح.",
          "[الإصدار 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — رقم الإصدار وملفات التثبيت.",
          "[المسألة #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — تصريح أحد القائمين على الصيانة عن نطاق المشروع.",
          "[ملاحظات البنية](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — أين تعمل الشيفرة وأين تُحفظ البيانات.",
          "[الاستخدام التجاري لـ WebContainers](https://webcontainers.io/enterprise) — متى يلزم الترخيص.",
          "[حزمة WebContainer API](https://www.npmjs.com/package/@webcontainer/api) — العنوان الافتراضي على stackblitz.com."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات البرمجة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared) — المساعدات وأدوات البناء جنبًا إلى جنب.",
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
    "heroImage": "/images/bolt-diy-review-hero-ko.webp",
    "title": "bolt.diy 리뷰: 로컬 모델을 지원하는 AI 웹 앱 빌더",
    "seoTitle": "bolt.diy 리뷰: 로컬 모델 지원 AI 웹 앱 빌더",
    "intro": "bolt.diy는 채팅 요청을 실행·편집·배포할 수 있는 웹 애플리케이션으로 만들어 주는 오픈소스 작업 공간입니다. 모델 제공업체는 클라우드든 로컬이든 직접 고릅니다. 이 리뷰는 설치 방법, 내 컴퓨터에 남는 처리, 라이선스, 대안을 다룹니다.",
    "metaDescription": "bolt.diy는 클라우드 모델, Ollama, LM Studio를 지원하는 MIT AI 웹 앱 빌더입니다. 설치 파일, 데이터 흐름, WebContainer 상용 라이선스와 한계를 정리했습니다.",
    "twitterDescription": "bolt.diy 리뷰: 클라우드와 로컬 모델을 지원하는 오픈소스 AI 앱 빌더. 출처만 확인했으며 직접 테스트하지 않았습니다.",
    "audience": "원하는 모델 제공업체로 프롬프트에서 웹 앱을 만들고 싶은 개발자와 제작자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bolt.diy review",
    "targetKeywords": [
      "bolt.diy 리뷰",
      "bolt diy ollama",
      "오픈소스 AI 앱 빌더",
      "bolt.new 대안",
      "프롬프트 웹 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**bolt.diy는 프롬프트로 웹 앱을 만들며, 요청마다 모델 제공업체를 고를 수 있습니다.** Ollama나 LM Studio에 연결할 수 있지만 브라우저 내 실행 환경은 StackBlitz에서 오는 하이브리드 도구입니다. 저장소와 문서를 근거로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "bolt.diy는 완전히 오프라인으로 작동합니까?",
        "answer": "PromptQuorum은 이를 확인할 수 없습니다. 로컬 모델로 코드를 작성할 수 있지만, 생성된 프로젝트를 실행하는 환경은 기본적으로 stackblitz.com에서 불러옵니다.",
        "bullets": [
          "MIT 라이선스로 무료이며, 유료 모델 제공업체는 사용자에게 직접 청구합니다.",
          "데스크톱 설치 파일이 있어 터미널이 필수는 아닙니다.",
          "새 기능은 계획되어 있지 않습니다."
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
        "label": "bolt.diy 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-bolt-diy"
      },
      {
        "label": "로컬에서 실행되는 부분",
        "anchor": "local-setup"
      },
      {
        "label": "라이선스·개인정보·한계",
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
            "text": "bolt.diy는 오픈소스 AI 웹 앱 빌더입니다."
          },
          {
            "type": "plain-terms",
            "text": "원하는 앱을 설명하면 모델이 파일을 작성하고, 코드 편집기 옆에서 실행 모습을 확인합니다."
          }
        ],
        "items": [
          "호스팅 서비스와 로컬 서버를 포함해 20곳이 넘는 모델 제공업체를 지원합니다.",
          "채팅 옆에 편집기, 터미널, 변경 비교, 실시간 미리보기가 있습니다.",
          "ZIP 내보내기, Git 푸시, Netlify·Vercel·GitHub Pages 배포가 가능합니다.",
          "개발은 유지보수 단계로, 오류 수정과 의존성 업데이트가 중심입니다.",
          "기반인 WebContainers API를 상용 프로덕션에 사용하려면 별도 라이선스가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "bolt.diy 받기",
        "content": [
          "**가장 빠른 방법은 GitHub 최신 릴리스의 데스크톱 설치 파일입니다. 소스에서 실행하려면 Node.js 22.12 이상과 pnpm이 필요합니다.** Docker Compose 방식도 문서에 안내되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "문서",
            "링크": "[bolt.diy 문서](https://stackblitz-labs.github.io/bolt.diy/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[bolt.diy — GitHub](https://github.com/stackblitz-labs/bolt.diy)"
          },
          {
            "항목": "Windows (x64)",
            "링크": "[bolt-1.0.3-win-x64-setup.exe](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "항목": "macOS (Apple Silicon)",
            "링크": "[Bolt.Local-1.0.3-arm64.dmg](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "항목": "Linux",
            "링크": "[AppImage / .deb (x86-64)](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3)"
          },
          {
            "항목": "소스에서 실행",
            "링크": "`git clone`, `pnpm install`, `pnpm run dev`"
          },
          {
            "항목": "전체 릴리스",
            "링크": "[GitHub Releases](https://github.com/stackblitz-labs/bolt.diy/releases)"
          }
        ],
        "note": "macOS 빌드는 서명되지 않아 첫 실행 때 macOS가 차단할 수 있습니다. 이 릴리스에는 Intel Mac용 설치 파일이 없습니다. bolt.diy 주소는 GitHub 저장소로 이동하며, PromptQuorum은 프로젝트 자체의 개인정보 처리방침을 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "bolt.diy"
        ],
        "rows": [
          {
            "속성": "버전",
            "bolt.diy": "1.0.3 (2026년 11월 15일)"
          },
          {
            "속성": "최근 업데이트",
            "bolt.diy": "2026년 12월 4일"
          },
          {
            "속성": "라이선스",
            "bolt.diy": "MIT (WebContainers 주석 참고)"
          },
          {
            "속성": "플랫폼",
            "bolt.diy": "Windows, macOS, Linux, 웹 브라우저"
          },
          {
            "속성": "클라우드 모델",
            "bolt.diy": "OpenAI, Anthropic, Google, OpenRouter 등"
          },
          {
            "속성": "로컬 모델",
            "bolt.diy": "Ollama, LM Studio"
          },
          {
            "속성": "가격",
            "bolt.diy": "무료, 모델 제공업체 요금 별도"
          },
          {
            "속성": "저장소 소유자",
            "bolt.diy": "GitHub의 stackblitz-labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-bolt-diy",
        "title": "주요 기능",
        "content": [
          "**원하는 내용을 입력하면 bolt.diy가 프로젝트 파일을 생성해 실행하고 실시간 미리보기를 보여 줍니다.** 파일 잠금, 스냅샷 복원, 코드 검색, MCP(Model Context Protocol) 도구, Supabase 연동, 음성 입력도 제공합니다.",
          "OpenRouter, Anthropic, OpenAI, Google은 기본으로 켜져 있습니다. 다른 제공업체는 설정에서 켜고, \"OpenAI Like\" 항목으로 호환 서비스를 연결합니다. Cole Medin이 시작했고 현재는 커뮤니티가 함께합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬에서 실행되는 부분",
        "content": [
          "**로컬 모델이 맡는 것은 코드 생성뿐이며, 실행 환경과 여러 기능은 온라인 상태입니다.**",
          "소스 코드의 Ollama 기본 컨텍스트 길이는 65,536 토큰이어서 메모리 요구량이 늘어납니다. 프로젝트는 RAM이나 VRAM 수치를 밝히지 않습니다."
        ],
        "columns": [
          "구성",
          "실행 위치"
        ],
        "rows": [
          {
            "구성": "코드 생성(로컬 제공업체)",
            "실행 위치": "내 Ollama 또는 LM Studio 서버"
          },
          {
            "구성": "코드 생성(클라우드)",
            "실행 위치": "선택한 제공업체"
          },
          {
            "구성": "생성된 앱 실행",
            "실행 위치": "브라우저나 앱 안의 WebContainer"
          },
          {
            "구성": "WebContainer 실행 파일",
            "실행 위치": "기본적으로 stackblitz.com에서 로드"
          },
          {
            "구성": "채팅 기록과 스냅샷",
            "실행 위치": "내 기기의 브라우저 저장소(IndexedDB)"
          },
          {
            "구성": "배포와 Git 푸시",
            "실행 위치": "연결한 온라인 서비스"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "라이선스·개인정보·한계",
        "content": [
          "**상용으로 쓰기 전에 실행 환경의 라이선스와 API 키 처리 방식을 확인하십시오.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "코드는 MIT이지만 README는 WebContainers의 상용 조건을 언급하며, webcontainers.io에 따르면 영리 목적의 프로덕션 사용에는 라이선스가 필요합니다(프로토타입 제외).",
          "화면에서 입력한 키는 브라우저 쿠키에 저장되고 요청과 함께 앱 서버로 전송됩니다.",
          "사용자 계정과 동기화가 없어 브라우저 데이터를 지우면 채팅과 프로젝트가 삭제될 수 있습니다.",
          "클라우드 제공업체는 프롬프트와 함께 전송되는 프로젝트 내용을 받습니다.",
          "한 메인테이너는 2026년 10월에 새 기능 계획이 없으며 방향의 상당 부분을 기반 플랫폼이 정한다고 밝혔습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "bolt.diy와 대안 비교",
        "content": [
          "다음 도구들도 모델이 코드를 작성합니다."
        ],
        "columns": [
          "도구",
          "적합한 경우",
          "가격"
        ],
        "rows": [
          {
            "도구": "bolt.diy",
            "적합한 경우": "프롬프트에서 미리보기가 있는 웹 앱까지 한 곳에서 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Dyad](/ko/power-local-llm/dyad-review)",
            "적합한 경우": "일반 파일로 관리하는 데스크톱 빌더를 원할 때",
            "가격": "무료, Pro 유료"
          },
          {
            "도구": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "적합한 경우": "더 큰 개발 작업용 코딩 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "적합한 경우": "기존 코드에 VS Code 에이전트를 쓰고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "bolt.diy와 Bolt.new는 같은 것입니까?",
            "a": "아닙니다. Bolt.new는 StackBlitz가 서비스로 운영하는 앱이고, bolt.diy는 직접 고른 제공업체로 실행하는 오픈소스 저장소입니다."
          },
          {
            "q": "Docker에서도 Ollama를 쓸 수 있습니까?",
            "a": "가능합니다. 다만 컨테이너 안의 127.0.0.1은 컨테이너 자신이므로 FAQ는 host.docker.internal의 11434 포트를 안내합니다."
          },
          {
            "q": "팀이 하나의 설치를 함께 쓸 수 있습니까?",
            "a": "서버에서 앱을 제공할 수는 있지만 채팅과 프로젝트는 각자의 브라우저에 남고, 공유 프로젝트 데이터베이스는 없습니다."
          },
          {
            "q": "프로젝트는 아직 관리되고 있습니까?",
            "a": "네, 범위를 줄여 오류 수정과 보안·의존성 업데이트를 하고 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "bolt.diy는 로컬 모델을 포함해 모델을 자유롭게 고르면서 프롬프트로 웹 앱 시제품을 만들려는 분께 맞습니다.",
          "유의할 점은 완전한 오프라인 도구가 아니라는 것, 실행 환경에 별도의 상용 조건이 있다는 것, 새 기능 계획이 없다는 것, PromptQuorum이 어떤 모델로도 생성 앱의 품질을 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/stackblitz-labs/bolt.diy) — 기능, 제공업체, 설치, 라이선스.",
          "[프로젝트 FAQ](https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md) — 로컬 모델, Docker, 저장 방식과 키.",
          "[릴리스 1.0.3](https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3) — 버전과 설치 파일.",
          "[이슈 #2097](https://github.com/stackblitz-labs/bolt.diy/issues/2097) — 프로젝트 범위에 관한 메인테이너의 설명.",
          "[아키텍처 노트](https://github.com/stackblitz-labs/bolt.diy/blob/main/PROJECT.md) — 코드 실행 위치와 데이터 저장 위치.",
          "[WebContainers 상용 이용](https://webcontainers.io/enterprise) — 라이선스가 필요한 경우.",
          "[WebContainer API 패키지](https://www.npmjs.com/package/@webcontainer/api) — stackblitz.com 기본 설정."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 코딩 도구 비교](/ko/power-local-llm/local-llm-code-development-compared) — 코딩 도우미와 빌더를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
