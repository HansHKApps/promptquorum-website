// bolt.diy Review: open-source prompt-to-web-app builder with cloud and local model providers (hybrid)
// Slug: bolt-diy-review
// Facts read 2026-12-21: GitHub API, README, FAQ.md, PROJECT.md, releases, release workflow, issue #2097, webcontainers.io, @webcontainer/api 1.6.4. Not hands-on tested.
// Stale-project warning OFF (last push 2026-12-04; latest release v1.0.3 on 2026-11-15).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-en.webp",
    "title": "bolt.diy Review: Free App Builder With Small-Model Prompt",
    "seoTitle": "bolt.diy Review: Free App Builder With Small-Model Prompt",
    "intro": "bolt.diy is an open-source workspace that turns a chat prompt into a web application you can run, edit and deploy. You choose the model provider, cloud or local. This review covers installation, what stays on your machine, licensing and alternatives.",
    "metaDescription": "bolt.diy review: free MIT-licensed AI web app builder with Ollama and LM Studio support and a built-in Tiny Tim prompt for small models. Setup steps.",
    "twitterDescription": "bolt.diy review: free MIT-licensed AI web app builder with Ollama and LM Studio support and a built-in Tiny Tim prompt for small models. Setup steps.",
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
    "leadAnswerBlock": "**bolt.diy ships a built-in system prompt called Tiny Tim, which the project labels as optimized for small models, next to Ollama and LM Studio support.** It is a free, MIT-licensed builder that turns prompts into web apps, with desktop installers for Windows, macOS and Linux.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try bolt.diy with a local model?",
        "answer": "It includes Tiny Tim, a system prompt the project describes as optimized for small models, and it connects to Ollama and LM Studio.",
        "bullets": [
          "Free to download under the MIT licence; paid model providers bill you directly.",
          "Desktop installers exist, so a terminal is not required.",
          "The runtime that executes generated projects is loaded from stackblitz.com by default."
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
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What Runs Locally",
        "anchor": "local-setup"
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
          "A built-in Tiny Tim system prompt, described by the project as optimized for small models.",
          "More than 20 model providers, both hosted services and local servers.",
          "An editor, terminal, diff view and live preview sit next to the chat.",
          "Projects can be exported as ZIP, pushed to Git or deployed to Netlify, Vercel or GitHub Pages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested bolt.diy. This review rests on the project’s repository, documentation and issue tracker."
          }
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
        "note": "The macOS build is unsigned, so macOS may block it on first launch. The release offers no Intel Mac installer. The address bolt.diy forwards to the GitHub repository. No separate privacy policy for the project was found."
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
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Install a desktop release, or clone the repository, run `pnpm install` and `pnpm run dev`, then open http://localhost:5173.",
          "For a local model, start Ollama or LM Studio and load a model there.",
          "Open Settings, then Providers, enable the provider and set its address if needed (Ollama: `http://127.0.0.1:11434`, LM Studio: `http://127.0.0.1:1234`).",
          "Pick the provider and model in the chat box.",
          "For a small model, choose Tiny Tim under Settings → Workspace → Features."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Desktop app:** Windows x64, Apple silicon Mac, or x86-64 Linux (AppImage or .deb).",
          "**From source:** Node.js 22.12 or newer and pnpm.",
          "**Ollama memory:** bolt.diy asks for a 65,536-token context window by default; set `DEFAULT_NUM_CTX` to a lower number to reduce memory use."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "What Runs Locally",
        "content": [
          "**A local model covers code generation only; the runtime and several features are still online.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Prototype from one sentence.** Name a framework in your request and bolt.diy picks a matching starter, then shows a live preview.",
          "**Take the code with you.** Export the project as ZIP or push it to Git.",
          "**Publish a test version.** Deploy to Netlify, Vercel or GitHub Pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using 127.0.0.1 inside Docker.** It points to the container; the project FAQ suggests `http://host.docker.internal:11434`.",
          "**Editing `.env.local` without a restart.** Restart the development server after changing variables.",
          "**Trusting the key indicator.** It shows that a value is saved, not that the provider accepts it.",
          "**Clearing browser data before exporting.** Chats and snapshots live in the browser profile."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licence, Privacy and Limits",
        "content": [
          "**Check the licence of the runtime and the handling of your API keys before commercial use.**"
        ],
        "items": [
          "The code is MIT, but the README notes commercial terms for WebContainers, and webcontainers.io says for-profit production use of that API needs a licence (prototypes do not).",
          "Keys entered in the interface are stored in browser cookies and sent to the application server with requests.",
          "There are no user accounts or sync; clearing browser data can delete chats and projects.",
          "Cloud providers receive your prompts and the project context sent with them.",
          "A maintainer wrote in October 2026 that no new features are planned and that the platform sets much of the direction.",
          "A [user report](https://github.com/stackblitz-labs/bolt.diy/issues/2384), open at the time of writing, says the Git proxy writes authorization headers, including access tokens, to the server log.",
          "Another open [user report](https://github.com/stackblitz-labs/bolt.diy/issues/2386) describes a file-path check in the desktop app that lets requests reach files outside the intended folder."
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
            "q": "Can bolt.diy run fully offline?",
            "a": "A local model can write the code on your machine. The runtime that executes the generated project is loaded from stackblitz.com by default, so plan for an internet connection."
          },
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
          "Worth trying if you want prompt-to-web-app with a free choice of model, including a small local one. Plan for an online runtime, and read the WebContainers licence terms before commercial use."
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
          "[WebContainer API package](https://www.npmjs.com/package/@webcontainer/api) — default stackblitz.com runtime address.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
    },
    "originalSource": "https://github.com/stackblitz-labs/bolt.diy",
    "nugget": {
      "angle": "built-in prompt for small models",
      "fact": "The repository ships a system prompt called Tiny Tim, described in its source as optimized for small models with terse format; the README names it for smaller models, and it is present in release 1.0.3.",
      "sourceUrl": "https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-de.webp",
    "title": "bolt.diy Review: Gratis App-Builder mit Small-Model-Prompt",
    "seoTitle": "bolt.diy Review: Gratis App-Builder mit Small-Model-Prompt",
    "intro": "bolt.diy ist eine quelloffene Arbeitsumgebung, die aus einer Chat-Eingabe eine Web-Anwendung macht, die Sie ausführen, bearbeiten und veröffentlichen können. Den Modellanbieter wählen Sie selbst, Cloud oder lokal. Diese Rezension behandelt Installation, lokale Verarbeitung, Lizenzen und Alternativen.",
    "metaDescription": "bolt.diy Review: kostenloser KI-App-Builder (MIT) mit Ollama, LM Studio und eingebautem Tiny-Tim-Prompt für kleine Modelle. Installer und Einrichtung.",
    "twitterDescription": "bolt.diy Review: kostenloser KI-App-Builder (MIT) mit Ollama, LM Studio und eingebautem Tiny-Tim-Prompt für kleine Modelle. Installer und Einrichtung.",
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
    "leadAnswerBlock": "**bolt.diy bringt mit Tiny Tim einen eingebauten System-Prompt mit, den das Projekt als für kleine Modelle optimiert bezeichnet, und unterstützt Ollama und LM Studio.** Der Builder ist kostenlos (MIT-Lizenz), macht aus Prompts Web-Apps und bietet Desktop-Installer für Windows, macOS und Linux.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum bolt.diy mit einem lokalen Modell ausprobieren?",
        "answer": "Es enthält Tiny Tim, einen System-Prompt, den das Projekt als für kleine Modelle optimiert beschreibt, und verbindet sich mit Ollama und LM Studio.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz; bezahlte Modellanbieter rechnen direkt mit Ihnen ab.",
          "Es gibt Desktop-Installer, ein Terminal ist also nicht nötig.",
          "Die Laufzeit für erzeugte Projekte wird standardmäßig von stackblitz.com geladen."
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
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Was lokal läuft",
        "anchor": "local-setup"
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
          "Eingebauter System-Prompt Tiny Tim, laut Projekt für kleine Modelle optimiert.",
          "Mehr als 20 Modellanbieter, sowohl gehostete Dienste als auch lokale Server.",
          "Neben dem Chat liegen Editor, Terminal, Diff-Ansicht und Live-Vorschau.",
          "Projekte lassen sich als ZIP exportieren, nach Git übertragen oder auf Netlify, Vercel oder GitHub Pages veröffentlichen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat bolt.diy nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Liste des Projekts."
          }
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
        "note": "Der macOS-Build ist nicht signiert, daher kann macOS den ersten Start blockieren. Das Release bietet keinen Installer für Intel-Macs. Die Adresse bolt.diy leitet auf das GitHub-Repository weiter. Eine eigene Datenschutzerklärung des Projekts wurde nicht gefunden."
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
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "Desktop-Version installieren oder das Repository klonen, `pnpm install` und `pnpm run dev` ausführen und http://localhost:5173 öffnen.",
          "Für ein lokales Modell Ollama oder LM Studio starten und dort ein Modell laden.",
          "Unter Settings → Providers den Anbieter aktivieren und bei Bedarf die Adresse setzen (Ollama: `http://127.0.0.1:11434`, LM Studio: `http://127.0.0.1:1234`).",
          "Im Chatfeld Anbieter und Modell wählen.",
          "Für ein kleines Modell unter Settings → Workspace → Features den Prompt Tiny Tim wählen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Desktop-App:** Windows x64, Mac mit Apple Silicon oder Linux x86-64 (AppImage oder .deb).",
          "**Aus dem Quellcode:** Node.js 22.12 oder neuer und pnpm.",
          "**Speicher bei Ollama:** bolt.diy fordert standardmäßig ein Kontextfenster von 65.536 Token an; ein kleinerer Wert in `DEFAULT_NUM_CTX` senkt den Speicherbedarf."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Was lokal läuft",
        "content": [
          "**Ein lokales Modell deckt nur die Code-Erzeugung ab; Laufzeit und mehrere Funktionen bleiben online.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Prototyp aus einem Satz.** Nennen Sie im Prompt ein Framework; bolt.diy wählt die passende Vorlage und zeigt eine Live-Vorschau.",
          "**Den Code mitnehmen.** Projekt als ZIP exportieren oder nach Git übertragen.",
          "**Testversion veröffentlichen.** Auf Netlify, Vercel oder GitHub Pages bereitstellen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**127.0.0.1 in Docker verwenden.** Die Adresse zeigt auf den Container; das Projekt-FAQ schlägt `http://host.docker.internal:11434` vor.",
          "**`.env.local` ändern, ohne neu zu starten.** Nach Änderungen den Entwicklungsserver neu starten.",
          "**Dem Schlüssel-Symbol vertrauen.** Es zeigt nur, dass ein Wert gespeichert ist, nicht dass der Anbieter ihn annimmt.",
          "**Browserdaten vor dem Export löschen.** Chats und Snapshots liegen im Browserprofil."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lizenz, Datenschutz und Grenzen",
        "content": [
          "**Prüfen Sie vor kommerzieller Nutzung die Lizenz der Laufzeit und den Umgang mit Ihren API-Schlüsseln.**"
        ],
        "items": [
          "Der Code steht unter MIT, doch die README verweist auf kommerzielle Bedingungen für WebContainers, und laut webcontainers.io braucht die gewinnorientierte Produktivnutzung dieser API eine Lizenz (Prototypen nicht).",
          "In der Oberfläche eingegebene Schlüssel werden in Browser-Cookies gespeichert und mit den Anfragen an den Anwendungsserver gesendet.",
          "Es gibt weder Benutzerkonten noch Synchronisierung; das Löschen der Browserdaten kann Chats und Projekte entfernen.",
          "Cloud-Anbieter erhalten Ihre Prompts und den mitgesendeten Projektkontext.",
          "Ein Maintainer schrieb im Oktober 2026, dass keine neuen Funktionen geplant sind und die Plattform die Richtung stark vorgibt.",
          "Ein offener [Nutzerbericht](https://github.com/stackblitz-labs/bolt.diy/issues/2384) besagt, dass der Git-Proxy Authorization-Header samt Zugriffstoken ins Serverprotokoll schreibt.",
          "Ein weiterer offener [Nutzerbericht](https://github.com/stackblitz-labs/bolt.diy/issues/2386) beschreibt eine Pfadprüfung in der Desktop-App, durch die Anfragen Dateien außerhalb des vorgesehenen Ordners erreichen."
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
            "q": "Läuft bolt.diy vollständig offline?",
            "a": "Ein lokales Modell kann den Code auf Ihrem Rechner schreiben. Die Laufzeit für das erzeugte Projekt wird standardmäßig von stackblitz.com geladen, planen Sie also eine Internetverbindung ein."
          },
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
          "Einen Versuch wert, wenn Sie Web-Apps per Prompt bauen und das Modell frei wählen wollen, auch ein kleines lokales. Rechnen Sie mit einer Online-Laufzeit und lesen Sie vor kommerzieller Nutzung die WebContainers-Lizenzbedingungen."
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
          "[WebContainer-API-Paket](https://www.npmjs.com/package/@webcontainer/api) — Standardadresse der Laufzeit bei stackblitz.com.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-es.webp",
    "title": "bolt.diy Review: creador gratis para modelos pequeños",
    "seoTitle": "bolt.diy Review: creador gratis para modelos pequeños",
    "intro": "bolt.diy es un espacio de trabajo de código abierto que convierte un mensaje de chat en una aplicación web que puedes ejecutar, editar y publicar. Tú eliges el proveedor del modelo, en la nube o local. Este análisis cubre la instalación, qué se queda en tu equipo, las licencias y las alternativas.",
    "metaDescription": "bolt.diy: creador de apps web con IA, gratis (MIT), con Ollama, LM Studio y el prompt Tiny Tim para modelos pequeños. Descargas y configuración.",
    "twitterDescription": "bolt.diy: creador de apps web con IA, gratis (MIT), con Ollama, LM Studio y el prompt Tiny Tim para modelos pequeños. Descargas y configuración.",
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
    "leadAnswerBlock": "**bolt.diy incluye un prompt de sistema llamado Tiny Tim, que el proyecto describe como optimizado para modelos pequeños, y es compatible con Ollama y LM Studio.** Es un creador gratuito con licencia MIT que convierte prompts en apps web, con instaladores para Windows, macOS y Linux.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar bolt.diy con un modelo local?",
        "answer": "Incluye Tiny Tim, un prompt de sistema que el proyecto describe como optimizado para modelos pequeños, y se conecta a Ollama y LM Studio.",
        "bullets": [
          "Gratis con licencia MIT; los proveedores de pago te facturan directamente.",
          "Hay instaladores de escritorio, así que no hace falta terminal.",
          "El entorno que ejecuta los proyectos generados se carga por defecto desde stackblitz.com."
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
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué funciona en local",
        "anchor": "local-setup"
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
          "Un prompt de sistema Tiny Tim integrado, optimizado para modelos pequeños según el proyecto.",
          "Más de 20 proveedores de modelos, tanto servicios alojados como servidores locales.",
          "Junto al chat hay editor, terminal, vista de diferencias y vista previa en vivo.",
          "Puedes exportar el proyecto en ZIP, subirlo a Git o publicarlo en Netlify, Vercel o GitHub Pages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado bolt.diy en la práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias del proyecto."
          }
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
        "note": "La compilación de macOS no está firmada, por lo que macOS puede bloquearla en el primer arranque. La versión no ofrece instalador para Mac con Intel. La dirección bolt.diy redirige al repositorio de GitHub. No se ha encontrado una política de privacidad propia del proyecto."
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
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Instala la versión de escritorio, o clona el repositorio, ejecuta `pnpm install` y `pnpm run dev` y abre http://localhost:5173.",
          "Para un modelo local, inicia Ollama o LM Studio y carga un modelo.",
          "En Settings → Providers, activa el proveedor y ajusta su dirección si hace falta (Ollama: `http://127.0.0.1:11434`, LM Studio: `http://127.0.0.1:1234`).",
          "Elige proveedor y modelo en la caja del chat.",
          "Para un modelo pequeño, elige Tiny Tim en Settings → Workspace → Features."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**App de escritorio:** Windows x64, Mac con Apple Silicon o Linux x86-64 (AppImage o .deb).",
          "**Desde el código:** Node.js 22.12 o superior y pnpm.",
          "**Memoria con Ollama:** bolt.diy pide por defecto una ventana de contexto de 65.536 tokens; un valor menor en `DEFAULT_NUM_CTX` reduce el uso de memoria."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Qué funciona en local",
        "content": [
          "**Un modelo local solo cubre la generación de código; el entorno de ejecución y varias funciones siguen en línea.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Prototipo a partir de una frase.** Nombra un framework en la petición y bolt.diy elige una plantilla inicial y muestra la vista previa.",
          "**Llévate el código.** Exporta el proyecto en ZIP o súbelo a Git.",
          "**Publica una versión de prueba.** Despliega en Netlify, Vercel o GitHub Pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Usar 127.0.0.1 dentro de Docker.** Apunta al contenedor; las preguntas frecuentes del proyecto proponen `http://host.docker.internal:11434`.",
          "**Cambiar `.env.local` sin reiniciar.** Reinicia el servidor de desarrollo tras cambiar variables.",
          "**Fiarse del indicador de clave.** Muestra que hay un valor guardado, no que el proveedor lo acepte.",
          "**Borrar los datos del navegador sin exportar.** Los chats y las instantáneas están en el perfil del navegador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licencia, privacidad y límites",
        "content": [
          "**Antes de un uso comercial, revisa la licencia del entorno de ejecución y el tratamiento de tus claves API.**"
        ],
        "items": [
          "El código es MIT, pero el README advierte de condiciones comerciales para WebContainers, y webcontainers.io indica que el uso lucrativo en producción de esa API exige licencia (los prototipos no).",
          "Las claves introducidas en la interfaz se guardan en cookies del navegador y se envían al servidor de la aplicación con las peticiones.",
          "No hay cuentas ni sincronización; borrar los datos del navegador puede eliminar chats y proyectos.",
          "Los proveedores en la nube reciben tus prompts y el contexto del proyecto que se envía con ellos.",
          "Un responsable escribió en octubre de 2026 que no se planean funciones nuevas y que la plataforma marca gran parte del rumbo.",
          "Un [informe de usuario](https://github.com/stackblitz-labs/bolt.diy/issues/2384) aún abierto indica que el proxy de Git escribe las cabeceras de autorización, incluidos los tokens de acceso, en el registro del servidor.",
          "Otro [informe abierto](https://github.com/stackblitz-labs/bolt.diy/issues/2386) describe una comprobación de rutas en la app de escritorio que permite alcanzar archivos fuera de la carpeta prevista."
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
            "q": "¿Funciona bolt.diy totalmente sin conexión?",
            "a": "Un modelo local puede escribir el código en tu equipo. El entorno que ejecuta el proyecto generado se carga por defecto desde stackblitz.com, así que cuenta con tener conexión."
          },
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
          "Merece la pena si quieres crear apps web a partir de prompts eligiendo el modelo, incluido uno local pequeño. Cuenta con un entorno de ejecución en línea y revisa la licencia de WebContainers antes de un uso comercial."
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
          "[Paquete de la API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — dirección por defecto en stackblitz.com.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-fr.webp",
    "title": "bolt.diy Review : app builder gratuit pour petits modèles",
    "seoTitle": "bolt.diy Review : app builder gratuit pour petits modèles",
    "intro": "bolt.diy est un environnement open source qui transforme une demande en chat en application web à exécuter, modifier et déployer. Vous choisissez le fournisseur de modèle, cloud ou local. Cette review couvre l’installation, ce qui reste sur votre machine, les licences et les alternatives.",
    "metaDescription": "bolt.diy : créateur d’apps web par IA, gratuit (MIT), avec Ollama, LM Studio et un prompt Tiny Tim pour petits modèles. Installation et limites.",
    "twitterDescription": "bolt.diy : créateur d’apps web par IA, gratuit (MIT), avec Ollama, LM Studio et un prompt Tiny Tim pour petits modèles. Installation et limites.",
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
    "leadAnswerBlock": "**bolt.diy intègre un prompt système nommé Tiny Tim, que le projet présente comme optimisé pour les petits modèles, et prend en charge Ollama et LM Studio.** Ce créateur gratuit sous licence MIT transforme des prompts en apps web et propose des installateurs pour Windows, macOS et Linux.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer bolt.diy avec un modèle local ?",
        "answer": "Il inclut Tiny Tim, un prompt système que le projet décrit comme optimisé pour les petits modèles, et se connecte à Ollama et LM Studio.",
        "bullets": [
          "Gratuit sous licence MIT ; les fournisseurs payants vous facturent directement.",
          "Des installateurs de bureau existent, le terminal n’est donc pas obligatoire.",
          "L’environnement qui exécute les projets générés est chargé par défaut depuis stackblitz.com."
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
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ce qui tourne en local",
        "anchor": "local-setup"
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
          "Un prompt système Tiny Tim intégré, optimisé pour les petits modèles selon le projet.",
          "Plus de 20 fournisseurs de modèles, services hébergés comme serveurs locaux.",
          "Éditeur, terminal, comparaison de fichiers et aperçu en direct accompagnent le chat.",
          "Export en ZIP, envoi vers Git ou déploiement sur Netlify, Vercel ou GitHub Pages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé bolt.diy en pratique. Cet avis s’appuie sur le dépôt, la documentation et le suivi des tickets du projet."
          }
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
        "note": "La version macOS n’est pas signée : macOS peut la bloquer au premier lancement. La version publiée ne propose pas d’installateur pour Mac Intel. L’adresse bolt.diy renvoie au dépôt GitHub. Aucune politique de confidentialité propre au projet n’a été trouvée."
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
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Installez la version de bureau, ou clonez le dépôt, lancez `pnpm install` puis `pnpm run dev` et ouvrez http://localhost:5173.",
          "Pour un modèle local, démarrez Ollama ou LM Studio et chargez-y un modèle.",
          "Dans Settings → Providers, activez le fournisseur et indiquez son adresse si besoin (Ollama : `http://127.0.0.1:11434`, LM Studio : `http://127.0.0.1:1234`).",
          "Choisissez le fournisseur et le modèle dans la zone de saisie.",
          "Pour un petit modèle, choisissez Tiny Tim dans Settings → Workspace → Features."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Application de bureau :** Windows x64, Mac Apple Silicon ou Linux x86-64 (AppImage ou .deb).",
          "**Depuis les sources :** Node.js 22.12 ou plus récent et pnpm.",
          "**Mémoire avec Ollama :** bolt.diy demande par défaut une fenêtre de contexte de 65 536 tokens ; une valeur plus basse dans `DEFAULT_NUM_CTX` réduit la mémoire utilisée."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ce qui tourne en local",
        "content": [
          "**Un modèle local ne couvre que la génération de code ; le moteur d’exécution et plusieurs fonctions restent en ligne.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Un prototype en une phrase.** Citez un framework dans la demande : bolt.diy choisit un modèle de départ adapté et affiche un aperçu en direct.",
          "**Récupérer le code.** Exportez le projet en ZIP ou envoyez-le vers Git.",
          "**Publier une version d’essai.** Déployez sur Netlify, Vercel ou GitHub Pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser 127.0.0.1 dans Docker.** L’adresse désigne le conteneur ; la FAQ du projet propose `http://host.docker.internal:11434`.",
          "**Modifier `.env.local` sans redémarrer.** Relancez le serveur de développement après un changement.",
          "**Se fier au voyant de la clé.** Il indique qu’une valeur est enregistrée, pas que le fournisseur l’accepte.",
          "**Effacer les données du navigateur avant d’exporter.** Chats et instantanés se trouvent dans le profil du navigateur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licence, confidentialité et limites",
        "content": [
          "**Avant tout usage commercial, vérifiez la licence du moteur d’exécution et le traitement de vos clés API.**"
        ],
        "items": [
          "Le code est sous MIT, mais le README signale des conditions commerciales pour WebContainers, et webcontainers.io précise que la production à but lucratif avec cette API demande une licence (pas les prototypes).",
          "Les clés saisies dans l’interface sont stockées dans des cookies du navigateur et envoyées au serveur de l’application avec les requêtes.",
          "Il n’y a ni comptes ni synchronisation ; effacer les données du navigateur peut supprimer conversations et projets.",
          "Les fournisseurs cloud reçoivent vos prompts et le contexte de projet qui les accompagne.",
          "Un mainteneur a écrit en octobre 2026 qu’aucune nouvelle fonction n’est prévue et que la plateforme oriente largement le projet.",
          "Un [signalement d’utilisateur](https://github.com/stackblitz-labs/bolt.diy/issues/2384) encore ouvert indique que le proxy Git inscrit les en-têtes d’autorisation, jetons d’accès compris, dans le journal du serveur.",
          "Un autre [signalement ouvert](https://github.com/stackblitz-labs/bolt.diy/issues/2386) décrit un contrôle de chemin dans l’app de bureau qui permet d’atteindre des fichiers hors du dossier prévu."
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
            "q": "bolt.diy fonctionne-t-il entièrement hors ligne ?",
            "a": "Un modèle local peut écrire le code sur votre machine. L’environnement qui exécute le projet généré est chargé par défaut depuis stackblitz.com : prévoyez une connexion internet."
          },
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
          "À essayer si vous voulez créer des apps web par prompt avec le modèle de votre choix, y compris un petit modèle local. Prévoyez un environnement d’exécution en ligne et lisez les conditions de licence de WebContainers avant tout usage commercial."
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
          "[Paquet de l’API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — adresse par défaut sur stackblitz.com.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-ja.webp",
    "title": "bolt.diyレビュー：小型モデル向けプロンプト内蔵",
    "seoTitle": "bolt.diyレビュー：小型モデル向けプロンプト内蔵",
    "intro": "bolt.diyは、チャットの指示からWebアプリを作り、実行・編集・公開できるオープンソースの作業環境です。モデルの提供元はクラウドかローカルかを自分で選べます。このレビューでは導入方法、手元に残る処理、ライセンス、代替ツールを扱います。",
    "metaDescription": "bolt.diyはMITライセンスの無料AI Webアプリ作成ツール。OllamaとLM Studioに対応し、小型モデル向けプロンプトTiny Timを内蔵。導入手順とインストーラーも紹介します。",
    "twitterDescription": "bolt.diyはMITライセンスの無料AI Webアプリ作成ツール。OllamaとLM Studioに対応し、小型モデル向けプロンプトTiny Timを内蔵。導入手順とインストーラーも紹介します。",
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
    "leadAnswerBlock": "**bolt.diyには、プロジェクトが小型モデル向けに最適化したとする内蔵システムプロンプト「Tiny Tim」があり、OllamaとLM Studioにも対応します。** プロンプトからWebアプリを作るMITライセンスの無料ツールで、Windows・macOS・Linux向けインストーラーがあります。",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルでbolt.diyを試す理由は？",
        "answer": "小型モデル向けに最適化したとプロジェクトが説明するシステムプロンプトTiny Timがあり、OllamaとLM Studioに接続できます。",
        "bullets": [
          "MITライセンスで無料。有料のモデル提供元は利用者に直接請求します。",
          "デスクトップ版インストーラーがあるため、ターミナルは必須ではありません。",
          "生成したプロジェクトを動かす実行環境は、標準でstackblitz.comから読み込まれます。"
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
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルで動く範囲",
        "anchor": "local-setup"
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
          "小型モデル向けに最適化したというシステムプロンプトTiny Timを内蔵。",
          "クラウドサービスとローカルサーバーを含む20以上のモデル提供元に対応します。",
          "チャットの横にエディタ、ターミナル、差分表示、ライブプレビューがあります。",
          "ZIP出力、Gitへのプッシュ、Netlify・Vercel・GitHub Pagesへの公開ができます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはbolt.diyを実機で試していません。本レビューはプロジェクトのリポジトリ、文書、Issueに基づきます。"
          }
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
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "numberedItems": [
          "デスクトップ版をインストールするか、リポジトリをクローンして `pnpm install` と `pnpm run dev` を実行し、http://localhost:5173 を開きます。",
          "ローカルモデルを使う場合は、OllamaかLM Studioを起動してモデルを読み込みます。",
          "Settings → Providersで提供元を有効にし、必要ならアドレスを設定します（Ollama：`http://127.0.0.1:11434`、LM Studio：`http://127.0.0.1:1234`）。",
          "チャット欄で提供元とモデルを選びます。",
          "小型モデルでは、Settings → Workspace → FeaturesでTiny Timを選びます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**デスクトップ版：** Windows x64、Appleシリコン搭載Mac、x86-64 Linux（AppImageまたは.deb）。",
          "**ソースから：** Node.js 22.12以上とpnpm。",
          "**Ollamaのメモリ：** 標準で65,536トークンのコンテキスト長を要求します。`DEFAULT_NUM_CTX` を小さくするとメモリ使用量を抑えられます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルで動く範囲",
        "content": [
          "**ローカルモデルが担うのはコード生成だけで、実行環境やいくつかの機能はオンラインのままです。**"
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
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**一文から試作。** 依頼にフレームワーク名を入れると、対応するスターターが選ばれ、ライブプレビューが表示されます。",
          "**コードを持ち出す。** ZIPで出力するか、Gitへプッシュします。",
          "**試作版を公開。** Netlify、Vercel、GitHub Pagesにデプロイします。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Docker内で127.0.0.1を指定する。** コンテナ自身を指します。プロジェクトのFAQは `http://host.docker.internal:11434` を案内しています。",
          "**`.env.local` を変えて再起動しない。** 変数を変えたら開発サーバーを再起動します。",
          "**キーの表示を過信する。** 値が保存されたことを示すだけで、提供元が受け付けるかは分かりません。",
          "**出力前にブラウザデータを消す。** チャットとスナップショットはブラウザのプロファイル内にあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ライセンス・プライバシー・制限",
        "content": [
          "**商用利用の前に、実行環境のライセンスとAPIキーの扱いを確認してください。**"
        ],
        "items": [
          "コードはMITですが、READMEはWebContainersの商用条件を明記しており、webcontainers.ioによると営利の本番利用にはライセンスが必要です（試作は不要）。",
          "画面で入力したキーはブラウザのCookieに保存され、リクエストと一緒にアプリのサーバーへ送られます。",
          "ユーザーアカウントや同期はなく、ブラウザのデータを消すとチャットやプロジェクトが失われることがあります。",
          "クラウド提供元には、プロンプトと一緒に送られるプロジェクトの内容が渡ります。",
          "保守担当者は2026年10月、新機能の予定はなく、方向性の多くは基盤側が決めると述べています。",
          "未解決の[ユーザー報告](https://github.com/stackblitz-labs/bolt.diy/issues/2384)によると、Gitプロキシがアクセストークンを含む認証ヘッダーをサーバーのログに出力します。",
          "別の未解決の[ユーザー報告](https://github.com/stackblitz-labs/bolt.diy/issues/2386)は、デスクトップ版のパス確認に不備があり、想定外のフォルダのファイルに到達できると指摘しています。"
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
            "q": "bolt.diyは完全にオフラインで動きますか？",
            "a": "ローカルモデルなら手元のマシンでコードを書けます。生成したプロジェクトの実行環境は標準でstackblitz.comから読み込まれるため、インターネット接続を想定してください。"
          },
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
          "小型のローカルモデルを含めて自由にモデルを選び、プロンプトでWebアプリを作りたいなら試す価値があります。実行環境がオンラインであることを前提にし、商用利用の前にWebContainersのライセンス条件を確認してください。"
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
          "[WebContainer APIパッケージ](https://www.npmjs.com/package/@webcontainer/api) — stackblitz.comを使う標準設定。",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-zh.webp",
    "title": "bolt.diy 评测：内置小模型专用提示词的生成器",
    "seoTitle": "bolt.diy 评测：内置小模型专用提示词的生成器",
    "intro": "bolt.diy 是一个开源工作区，能把聊天中的需求变成可以运行、编辑和部署的网页应用。模型提供商由你选择，云端或本地均可。本文介绍安装方式、哪些部分留在本机、许可条款以及替代工具。",
    "metaDescription": "bolt.diy 是 MIT 许可的免费 AI 网页应用生成工具，支持 Ollama 与 LM Studio，并内置面向小模型的 Tiny Tim 提示词。本文介绍安装包、设置步骤、本地模型支持与注意事项。",
    "twitterDescription": "bolt.diy 是 MIT 许可的免费 AI 网页应用生成工具，支持 Ollama 与 LM Studio，并内置面向小模型的 Tiny Tim 提示词。本文介绍安装包、设置步骤、本地模型支持与注意事项。",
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
    "leadAnswerBlock": "**bolt.diy 内置名为 Tiny Tim 的系统提示词（项目称其针对小模型优化），并支持 Ollama 和 LM Studio。** 它是 MIT 许可的免费工具，可根据提示词生成网页应用，并提供 Windows、macOS 和 Linux 桌面安装包。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么用本地模型试试 bolt.diy？",
        "answer": "它内置项目称为针对小模型优化的系统提示词 Tiny Tim，并可连接 Ollama 和 LM Studio。",
        "bullets": [
          "MIT 许可，免费下载；付费模型提供商直接向你收费。",
          "提供桌面安装包，不一定需要终端。",
          "运行生成项目的环境默认从 stackblitz.com 加载。"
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
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "哪些在本地运行",
        "anchor": "local-setup"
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
          "内置系统提示词 Tiny Tim，项目称其针对小模型优化。",
          "支持二十多家模型提供商，包括托管服务和本地服务器。",
          "聊天窗口旁有编辑器、终端、差异视图和实时预览。",
          "项目可导出为 ZIP、推送到 Git，或部署到 Netlify、Vercel、GitHub Pages。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 bolt.diy 进行实测。本评测依据该项目的代码仓库、文档和问题追踪。"
          }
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
        "note": "macOS 版本未签名，首次启动可能被系统拦截。该版本没有提供 Intel Mac 安装包。bolt.diy 网址会跳转到 GitHub 仓库。未找到该项目单独的隐私政策。"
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
      "setup": {
        "id": "setup",
        "title": "设置步骤",
        "numberedItems": [
          "安装桌面版，或克隆仓库后运行 `pnpm install` 和 `pnpm run dev`，再打开 http://localhost:5173。",
          "使用本地模型时，先启动 Ollama 或 LM Studio 并加载模型。",
          "在 Settings → Providers 中启用提供商，必要时填写地址（Ollama：`http://127.0.0.1:11434`，LM Studio：`http://127.0.0.1:1234`）。",
          "在聊天输入框中选择提供商和模型。",
          "使用小模型时，在 Settings → Workspace → Features 中选择 Tiny Tim。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**桌面版：** Windows x64、Apple 芯片 Mac，或 x86-64 Linux（AppImage 或 .deb）。",
          "**源码运行：** Node.js 22.12 或更高版本以及 pnpm。",
          "**Ollama 内存：** bolt.diy 默认请求 65,536 token 的上下文长度；将 `DEFAULT_NUM_CTX` 设为更小的值可降低内存占用。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "哪些在本地运行",
        "content": [
          "**本地模型只负责生成代码；运行环境和若干功能仍需联网。**"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**一句话做原型。** 在需求中写明框架，bolt.diy 会选择匹配的起始模板并显示实时预览。",
          "**带走代码。** 将项目导出为 ZIP 或推送到 Git。",
          "**发布测试版。** 部署到 Netlify、Vercel 或 GitHub Pages。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Docker 里使用 127.0.0.1。** 它指向容器本身；项目 FAQ 建议使用 `http://host.docker.internal:11434`。",
          "**修改 `.env.local` 后不重启。** 改完变量需重启开发服务器。",
          "**只看密钥指示灯。** 它只表示已保存了值，不代表提供商接受该密钥。",
          "**导出前清除浏览器数据。** 聊天记录和快照保存在浏览器配置文件中。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "许可、隐私与限制",
        "content": [
          "**商业使用前，请确认运行环境的许可以及 API 密钥的处理方式。**"
        ],
        "items": [
          "代码采用 MIT 许可，但 README 指出 WebContainers 有商业条款；webcontainers.io 称营利性生产环境使用该 API 需要许可（原型除外）。",
          "在界面中输入的密钥保存在浏览器 Cookie 中，并随请求发送到应用服务器。",
          "没有用户账户和同步功能；清除浏览器数据可能删除聊天和项目。",
          "云端提供商会收到你的提示词以及随之发送的项目内容。",
          "一位维护者在 2026 年 10 月表示不计划新功能，项目方向在很大程度上取决于底层平台。",
          "一条尚未关闭的[用户报告](https://github.com/stackblitz-labs/bolt.diy/issues/2384)称，Git 代理会把包含访问令牌的授权请求头写入服务器日志。",
          "另一条未关闭的[用户报告](https://github.com/stackblitz-labs/bolt.diy/issues/2386)描述了桌面版的路径检查问题：请求可访问预期文件夹之外的文件。"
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
            "q": "bolt.diy 能完全离线运行吗？",
            "a": "本地模型可以在你的电脑上编写代码。运行生成项目的环境默认从 stackblitz.com 加载，因此请按需要联网来规划。"
          },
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
          "如果你想用提示词生成网页应用，并自由选择模型（包括小型本地模型），值得一试。请按在线运行环境来规划，商业使用前阅读 WebContainers 的许可条款。"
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
          "[WebContainer API 软件包](https://www.npmjs.com/package/@webcontainer/api) — 默认使用 stackblitz.com 的设置。",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-pt.webp",
    "title": "bolt.diy Review: criador grátis para modelos pequenos",
    "seoTitle": "bolt.diy Review: criador grátis para modelos pequenos",
    "intro": "bolt.diy é um ambiente de código aberto que transforma um pedido no chat em um aplicativo web que você pode executar, editar e publicar. Você escolhe o provedor do modelo, na nuvem ou local. Esta análise cobre instalação, o que fica no seu computador, licenças e alternativas.",
    "metaDescription": "bolt.diy: criador de apps web com IA, grátis (MIT), com Ollama, LM Studio e o prompt Tiny Tim para modelos pequenos. Downloads e configuração.",
    "twitterDescription": "bolt.diy: criador de apps web com IA, grátis (MIT), com Ollama, LM Studio e o prompt Tiny Tim para modelos pequenos. Downloads e configuração.",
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
    "leadAnswerBlock": "**O bolt.diy traz um prompt de sistema chamado Tiny Tim, que o projeto descreve como otimizado para modelos pequenos, e funciona com Ollama e LM Studio.** É um criador gratuito sob licença MIT que transforma prompts em apps web, com instaladores para Windows, macOS e Linux.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o bolt.diy com um modelo local?",
        "answer": "Ele inclui o Tiny Tim, um prompt de sistema que o projeto descreve como otimizado para modelos pequenos, e se conecta ao Ollama e ao LM Studio.",
        "bullets": [
          "Gratuito sob licença MIT; provedores pagos cobram você diretamente.",
          "Há instaladores para desktop, então o terminal não é obrigatório.",
          "O ambiente que executa os projetos gerados é carregado por padrão de stackblitz.com."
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
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que roda localmente",
        "anchor": "local-setup"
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
          "Um prompt de sistema Tiny Tim integrado, otimizado para modelos pequenos segundo o projeto.",
          "Mais de 20 provedores de modelos, entre serviços hospedados e servidores locais.",
          "Ao lado do chat há editor, terminal, comparação de arquivos e prévia ao vivo.",
          "Dá para exportar em ZIP, enviar ao Git ou publicar no Netlify, Vercel ou GitHub Pages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o bolt.diy na prática. Esta análise se baseia no repositório, na documentação e nas issues do projeto."
          }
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
        "note": "A versão para macOS não é assinada, então o macOS pode bloqueá-la na primeira abertura. A versão não traz instalador para Mac com Intel. O endereço bolt.diy redireciona para o repositório no GitHub. Não foi encontrada uma política de privacidade própria do projeto."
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
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Instale a versão de desktop, ou clone o repositório, rode `pnpm install` e `pnpm run dev` e abra http://localhost:5173.",
          "Para um modelo local, inicie o Ollama ou o LM Studio e carregue um modelo.",
          "Em Settings → Providers, ative o provedor e ajuste o endereço se preciso (Ollama: `http://127.0.0.1:11434`, LM Studio: `http://127.0.0.1:1234`).",
          "Escolha provedor e modelo na caixa do chat.",
          "Para um modelo pequeno, selecione Tiny Tim em Settings → Workspace → Features."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**App de desktop:** Windows x64, Mac com Apple Silicon ou Linux x86-64 (AppImage ou .deb).",
          "**Pelo código-fonte:** Node.js 22.12 ou mais recente e pnpm.",
          "**Memória com Ollama:** o bolt.diy pede por padrão uma janela de contexto de 65.536 tokens; um valor menor em `DEFAULT_NUM_CTX` reduz o uso de memória."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "O que roda localmente",
        "content": [
          "**Um modelo local cobre só a geração de código; o ambiente de execução e vários recursos continuam online.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Protótipo a partir de uma frase.** Cite um framework no pedido e o bolt.diy escolhe um modelo inicial e mostra a prévia.",
          "**Leve o código.** Exporte o projeto em ZIP ou envie ao Git.",
          "**Publique uma versão de teste.** Faça o deploy no Netlify, Vercel ou GitHub Pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar 127.0.0.1 dentro do Docker.** O endereço aponta para o contêiner; o FAQ do projeto sugere `http://host.docker.internal:11434`.",
          "**Editar `.env.local` sem reiniciar.** Reinicie o servidor de desenvolvimento depois de mudar variáveis.",
          "**Confiar no indicador da chave.** Ele mostra que há um valor salvo, não que o provedor o aceita.",
          "**Limpar os dados do navegador antes de exportar.** Chats e snapshots ficam no perfil do navegador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Licença, privacidade e limites",
        "content": [
          "**Antes do uso comercial, verifique a licença do ambiente de execução e o tratamento das suas chaves de API.**"
        ],
        "items": [
          "O código é MIT, mas o README cita condições comerciais para o WebContainers, e o webcontainers.io informa que o uso com fins lucrativos em produção dessa API exige licença (protótipos não).",
          "As chaves digitadas na interface ficam em cookies do navegador e são enviadas ao servidor do aplicativo com as requisições.",
          "Não há contas nem sincronização; limpar os dados do navegador pode apagar conversas e projetos.",
          "Provedores na nuvem recebem seus prompts e o contexto do projeto enviado junto.",
          "Um mantenedor escreveu em outubro de 2026 que não há novos recursos planejados e que a plataforma define boa parte do rumo.",
          "Um [relato de usuário](https://github.com/stackblitz-labs/bolt.diy/issues/2384) ainda aberto diz que o proxy Git grava os cabeçalhos de autorização, inclusive tokens de acesso, no log do servidor.",
          "Outro [relato aberto](https://github.com/stackblitz-labs/bolt.diy/issues/2386) descreve uma checagem de caminho no app de desktop que permite alcançar arquivos fora da pasta prevista."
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
            "q": "O bolt.diy funciona totalmente offline?",
            "a": "Um modelo local pode escrever o código na sua máquina. O ambiente que executa o projeto gerado é carregado por padrão de stackblitz.com, então conte com uma conexão."
          },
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
          "Vale experimentar se você quer criar apps web por prompt escolhendo o modelo, inclusive um local pequeno. Conte com um ambiente de execução online e leia a licença do WebContainers antes do uso comercial."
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
          "[Pacote da API WebContainer](https://www.npmjs.com/package/@webcontainer/api) — endereço padrão em stackblitz.com.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-ar.webp",
    "title": "مراجعة bolt.diy: بانٍ مجاني بموجّه للنماذج الصغيرة",
    "seoTitle": "مراجعة bolt.diy: بانٍ مجاني بموجّه للنماذج الصغيرة",
    "intro": "bolt.diy بيئة عمل مفتوحة المصدر تحوّل طلبًا في المحادثة إلى تطبيق ويب يمكنك تشغيله وتعديله ونشره. أنت من يختار مزوّد النموذج، سحابيًا كان أو محليًا. تتناول هذه المراجعة التثبيت وما يبقى على جهازك والتراخيص والبدائل.",
    "metaDescription": "bolt.diy أداة مجانية برخصة MIT لبناء تطبيقات الويب، تدعم Ollama وLM Studio ومعها موجّه Tiny Tim للنماذج الصغيرة. المثبّتات وخطوات الإعداد.",
    "twitterDescription": "bolt.diy أداة مجانية برخصة MIT لبناء تطبيقات الويب، تدعم Ollama وLM Studio ومعها موجّه Tiny Tim للنماذج الصغيرة. المثبّتات وخطوات الإعداد.",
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
    "leadAnswerBlock": "**يتضمن bolt.diy موجّه نظام مدمجًا باسم Tiny Tim يصفه المشروع بأنه مهيأ للنماذج الصغيرة، ويدعم Ollama وLM Studio.** وهو أداة مجانية برخصة MIT تحوّل الأوامر النصية إلى تطبيقات ويب، ولها مثبّتات لأنظمة Windows وmacOS وLinux.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب bolt.diy مع نموذج محلي؟",
        "answer": "يتضمن Tiny Tim، وهو موجّه نظام يصفه المشروع بأنه مهيأ للنماذج الصغيرة، ويتصل بـ Ollama وLM Studio.",
        "bullets": [
          "مجاني برخصة MIT، ومزوّدو النماذج المدفوعون يحاسبونك مباشرة.",
          "تتوفر مثبّتات لسطح المكتب، فالطرفية ليست ضرورية.",
          "البيئة التي تشغّل المشاريع المولَّدة تُحمَّل افتراضيًا من stackblitz.com."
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
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ما يعمل محليًا",
        "anchor": "local-setup"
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
          "موجّه نظام مدمج باسم Tiny Tim، يقول المشروع إنه مهيأ للنماذج الصغيرة.",
          "أكثر من 20 مزوّدًا للنماذج، من خدمات مستضافة وخوادم محلية.",
          "بجوار المحادثة محرر وطرفية وعرض للفروقات ومعاينة حية.",
          "يمكن تصدير المشروع بصيغة ZIP أو دفعه إلى Git أو نشره على Netlify أو Vercel أو GitHub Pages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة bolt.diy عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه ومتتبّع المشكلات."
          }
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
        "note": "نسخة macOS غير موقّعة، لذا قد يمنع النظام تشغيلها أول مرة. ولا يتضمن الإصدار مثبّتًا لأجهزة Mac بمعالج Intel. يعيد العنوان bolt.diy التوجيه إلى مستودع GitHub. ولم يُعثر على سياسة خصوصية خاصة بالمشروع."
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
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "ثبّت نسخة سطح المكتب، أو انسخ المستودع ونفّذ `pnpm install` ثم `pnpm run dev` وافتح http://localhost:5173.",
          "لاستخدام نموذج محلي، شغّل Ollama أو LM Studio وحمّل فيه نموذجًا.",
          "من Settings → Providers فعّل المزوّد واضبط عنوانه عند الحاجة (Ollama: `http://127.0.0.1:11434`، وLM Studio: `http://127.0.0.1:1234`).",
          "اختر المزوّد والنموذج من صندوق المحادثة.",
          "مع نموذج صغير، اختر Tiny Tim من Settings → Workspace → Features."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**تطبيق سطح المكتب:** Windows x64 أو Mac بمعالج Apple أو Linux x86-64 (AppImage أو .deb).",
          "**من الشيفرة المصدرية:** Node.js 22.12 أو أحدث مع pnpm.",
          "**الذاكرة مع Ollama:** يطلب bolt.diy افتراضيًا نافذة سياق من 65,536 رمزًا؛ خفض قيمة `DEFAULT_NUM_CTX` يقلل استهلاك الذاكرة."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ما يعمل محليًا",
        "content": [
          "**النموذج المحلي يغطي توليد الشيفرة فقط، أما بيئة التشغيل وعدة ميزات فتبقى عبر الإنترنت.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**نموذج أولي من جملة واحدة.** اذكر إطار العمل في طلبك فيختار bolt.diy قالب بداية مناسبًا ويعرض معاينة حية.",
          "**خذ الشيفرة معك.** صدّر المشروع بصيغة ZIP أو ادفعه إلى Git.",
          "**انشر نسخة تجريبية.** على Netlify أو Vercel أو GitHub Pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام 127.0.0.1 داخل Docker.** العنوان يشير إلى الحاوية نفسها؛ وتقترح الأسئلة الشائعة للمشروع `http://host.docker.internal:11434`.",
          "**تعديل `.env.local` دون إعادة تشغيل.** أعد تشغيل خادم التطوير بعد تغيير المتغيرات.",
          "**الاكتفاء بمؤشر المفتاح.** إنه يدل على حفظ قيمة، لا على قبول المزوّد لها.",
          "**مسح بيانات المتصفح قبل التصدير.** المحادثات واللقطات محفوظة في ملف المتصفح."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الترخيص والخصوصية والقيود",
        "content": [
          "**قبل الاستخدام التجاري تحقّق من ترخيص بيئة التشغيل ومن طريقة التعامل مع مفاتيح API.**"
        ],
        "items": [
          "الشيفرة برخصة MIT، لكن ملف README يشير إلى شروط تجارية لـ WebContainers، ويذكر webcontainers.io أن الاستخدام الربحي في الإنتاج يتطلب ترخيصًا (لا النماذج الأولية).",
          "تُحفظ المفاتيح المُدخلة في الواجهة في ملفات تعريف الارتباط وتُرسل مع الطلبات إلى خادم التطبيق.",
          "لا توجد حسابات أو مزامنة، وقد يؤدي مسح بيانات المتصفح إلى حذف المحادثات والمشاريع.",
          "يستلم المزوّدون السحابيون أوامرك وسياق المشروع المرسل معها.",
          "كتب أحد القائمين على الصيانة في أكتوبر 2026 أنه لا ميزات جديدة مخططة وأن المنصة تحدد جزءًا كبيرًا من الاتجاه.",
          "يفيد [بلاغ مستخدم](https://github.com/stackblitz-labs/bolt.diy/issues/2384) ما زال مفتوحًا بأن وكيل Git يكتب ترويسات التفويض، بما فيها رموز الوصول، في سجل الخادم.",
          "ويصف [بلاغ مفتوح آخر](https://github.com/stackblitz-labs/bolt.diy/issues/2386) خللًا في فحص المسارات بتطبيق سطح المكتب يتيح الوصول إلى ملفات خارج المجلد المقصود."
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
            "q": "هل يعمل bolt.diy دون اتصال تمامًا؟",
            "a": "يمكن لنموذج محلي كتابة الشيفرة على جهازك. أما بيئة تشغيل المشروع المولَّد فتُحمَّل افتراضيًا من stackblitz.com، فاحسب حساب الاتصال بالإنترنت."
          },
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
          "تستحق التجربة إن أردت تطبيقات ويب من الأوامر النصية مع حرية اختيار النموذج، ومنه النماذج المحلية الصغيرة. ضع في الحسبان بيئة تشغيل عبر الإنترنت، واقرأ شروط ترخيص WebContainers قبل الاستخدام التجاري."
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
          "[حزمة WebContainer API](https://www.npmjs.com/package/@webcontainer/api) — العنوان الافتراضي على stackblitz.com.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Coding Assistants",
    "heroImage": "/images/bolt-diy-review-hero-ko.webp",
    "title": "bolt.diy 리뷰: 소형 모델용 프롬프트를 갖춘 무료 빌더",
    "seoTitle": "bolt.diy 리뷰: 소형 모델용 프롬프트를 갖춘 무료 빌더",
    "intro": "bolt.diy는 채팅 요청을 실행·편집·배포할 수 있는 웹 애플리케이션으로 만들어 주는 오픈소스 작업 공간입니다. 모델 제공업체는 클라우드든 로컬이든 직접 고릅니다. 이 리뷰는 설치 방법, 내 컴퓨터에 남는 처리, 라이선스, 대안을 다룹니다.",
    "metaDescription": "bolt.diy는 무료 MIT AI 웹 앱 빌더입니다. Ollama·LM Studio를 지원하고 소형 모델용 Tiny Tim 프롬프트를 내장했습니다. 설치 파일과 설정 단계를 정리했습니다.",
    "twitterDescription": "bolt.diy는 무료 MIT AI 웹 앱 빌더입니다. Ollama·LM Studio를 지원하고 소형 모델용 Tiny Tim 프롬프트를 내장했습니다. 설치 파일과 설정 단계를 정리했습니다.",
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
    "leadAnswerBlock": "**bolt.diy에는 프로젝트가 소형 모델에 최적화했다고 설명하는 내장 시스템 프롬프트 Tiny Tim이 있으며, Ollama와 LM Studio를 지원합니다.** 프롬프트를 웹 앱으로 만드는 MIT 라이선스 무료 빌더이며 Windows·macOS·Linux 설치 파일을 제공합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬 모델로 bolt.diy를 써 볼 이유는?",
        "answer": "프로젝트가 소형 모델에 최적화했다고 설명하는 시스템 프롬프트 Tiny Tim이 있고, Ollama와 LM Studio에 연결됩니다.",
        "bullets": [
          "MIT 라이선스로 무료이며, 유료 모델 제공업체는 사용자에게 직접 청구합니다.",
          "데스크톱 설치 파일이 있어 터미널이 필수는 아닙니다.",
          "생성된 프로젝트를 실행하는 환경은 기본적으로 stackblitz.com에서 불러옵니다."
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
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬에서 실행되는 부분",
        "anchor": "local-setup"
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
          "프로젝트가 소형 모델에 최적화했다고 밝힌 시스템 프롬프트 Tiny Tim 내장.",
          "호스팅 서비스와 로컬 서버를 포함해 20곳이 넘는 모델 제공업체를 지원합니다.",
          "채팅 옆에 편집기, 터미널, 변경 비교, 실시간 미리보기가 있습니다.",
          "ZIP 내보내기, Git 푸시, Netlify·Vercel·GitHub Pages 배포가 가능합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 bolt.diy를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 이슈 목록을 바탕으로 합니다."
          }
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
        "note": "macOS 빌드는 서명되지 않아 첫 실행 때 macOS가 차단할 수 있습니다. 이 릴리스에는 Intel Mac용 설치 파일이 없습니다. bolt.diy 주소는 GitHub 저장소로 이동합니다. 프로젝트의 별도 개인정보 처리방침은 찾지 못했습니다."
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
      "setup": {
        "id": "setup",
        "title": "설정 단계",
        "numberedItems": [
          "데스크톱 버전을 설치하거나 저장소를 클론해 `pnpm install`과 `pnpm run dev`를 실행한 뒤 http://localhost:5173 을 엽니다.",
          "로컬 모델을 쓰려면 Ollama 또는 LM Studio를 실행하고 모델을 불러옵니다.",
          "Settings → Providers에서 제공업체를 켜고 필요하면 주소를 지정합니다(Ollama: `http://127.0.0.1:11434`, LM Studio: `http://127.0.0.1:1234`).",
          "채팅 입력창에서 제공업체와 모델을 고릅니다.",
          "소형 모델이라면 Settings → Workspace → Features에서 Tiny Tim을 선택합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**데스크톱 앱:** Windows x64, Apple Silicon Mac 또는 x86-64 Linux(AppImage 또는 .deb).",
          "**소스 실행:** Node.js 22.12 이상과 pnpm.",
          "**Ollama 메모리:** bolt.diy는 기본적으로 65,536 토큰 컨텍스트를 요청합니다. `DEFAULT_NUM_CTX` 값을 낮추면 메모리 사용량이 줄어듭니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬에서 실행되는 부분",
        "content": [
          "**로컬 모델이 맡는 것은 코드 생성뿐이며, 실행 환경과 여러 기능은 온라인 상태입니다.**"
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
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**한 문장으로 시제품 만들기.** 요청에 프레임워크를 적으면 bolt.diy가 맞는 스타터를 고르고 실시간 미리보기를 보여 줍니다.",
          "**코드 가져가기.** 프로젝트를 ZIP으로 내보내거나 Git에 푸시합니다.",
          "**테스트 버전 공개.** Netlify, Vercel, GitHub Pages에 배포합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Docker 안에서 127.0.0.1 사용.** 컨테이너 자신을 가리킵니다. 프로젝트 FAQ는 `http://host.docker.internal:11434`를 안내합니다.",
          "**`.env.local` 수정 후 재시작하지 않기.** 변수를 바꾸면 개발 서버를 다시 시작합니다.",
          "**키 표시만 믿기.** 값이 저장됐다는 뜻일 뿐, 제공업체가 받아들인다는 뜻은 아닙니다.",
          "**내보내기 전에 브라우저 데이터 삭제.** 채팅과 스냅샷은 브라우저 프로필에 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "라이선스·개인정보·한계",
        "content": [
          "**상용으로 쓰기 전에 실행 환경의 라이선스와 API 키 처리 방식을 확인하십시오.**"
        ],
        "items": [
          "코드는 MIT이지만 README는 WebContainers의 상용 조건을 언급하며, webcontainers.io에 따르면 영리 목적의 프로덕션 사용에는 라이선스가 필요합니다(프로토타입 제외).",
          "화면에서 입력한 키는 브라우저 쿠키에 저장되고 요청과 함께 앱 서버로 전송됩니다.",
          "사용자 계정과 동기화가 없어 브라우저 데이터를 지우면 채팅과 프로젝트가 삭제될 수 있습니다.",
          "클라우드 제공업체는 프롬프트와 함께 전송되는 프로젝트 내용을 받습니다.",
          "한 메인테이너는 2026년 10월에 새 기능 계획이 없으며 방향의 상당 부분을 기반 플랫폼이 정한다고 밝혔습니다.",
          "아직 해결되지 않은 [사용자 보고](https://github.com/stackblitz-labs/bolt.diy/issues/2384)에 따르면 Git 프록시가 액세스 토큰이 포함된 인증 헤더를 서버 로그에 남깁니다.",
          "또 다른 미해결 [사용자 보고](https://github.com/stackblitz-labs/bolt.diy/issues/2386)는 데스크톱 앱의 경로 검사 문제로 지정 폴더 밖의 파일에 접근할 수 있다고 설명합니다."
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
            "q": "bolt.diy는 완전히 오프라인으로 작동합니까?",
            "a": "로컬 모델로 내 컴퓨터에서 코드를 작성할 수 있습니다. 생성한 프로젝트를 실행하는 환경은 기본적으로 stackblitz.com에서 불러오므로 인터넷 연결이 필요하다고 보면 됩니다."
          },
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
          "작은 로컬 모델을 포함해 모델을 자유롭게 고르며 프롬프트로 웹 앱을 만들고 싶다면 써 볼 만합니다. 실행 환경이 온라인이라는 점을 감안하고, 상용 사용 전에 WebContainers 라이선스 조건을 읽으십시오."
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
          "[WebContainer API 패키지](https://www.npmjs.com/package/@webcontainer/api) — stackblitz.com 기본 설정.",
          "[prompt-library.ts](https://github.com/stackblitz-labs/bolt.diy/blob/main/app/lib/common/prompt-library.ts) — Tiny Tim.",
          "[Issue #2384](https://github.com/stackblitz-labs/bolt.diy/issues/2384)",
          "[Issue #2386](https://github.com/stackblitz-labs/bolt.diy/issues/2386)"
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
  }
}
