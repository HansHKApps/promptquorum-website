// Lithe Review: native IDE with agent tool window, installers without publisher signature
// Slug: lithe-review
// Companion to: zed-review, cursor-local-mode-review, opencode-review
// Sources (all read 2026-12-25, no hands-on testing): lithe.top (and /zh/), 1lck/Lithe-IDEA (README, NOTICE, release desktop-v0.8.39),
// Lithe-IDEA/Lithe-store, Lithe-IDEA/lithe-ai-plugins (Codex, Pi), Lithe-IDEA/Lithe-core-rust. Privacy policy: none found.
// Free app, no prices, so no currency localisation needed. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://lithe.top",
    "nugget": {
      "angle": "no publisher signature on the Windows installer",
      "fact": "The 0.8.39 release notes say the macOS app is ad hoc signed and the Windows x64 installer has no publisher signature.",
      "sourceUrl": "https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-en.webp",
    "title": "Lithe IDE: Release Notes Say Windows Setup Is Unsigned",
    "seoTitle": "Lithe IDE: Release Notes Say Windows Setup Is Unsigned",
    "intro": "Lithe is a free, Apache-2.0 native IDE for macOS, Windows and Linux that shows coding agents such as Claude Code and Codex in its own tool window. This review is based on [lithe.top](https://lithe.top), the [repository](https://github.com/1lck/Lithe-IDEA), the release notes and the plugin documentation, read on 25 December 2026. PromptQuorum has not installed or tested Lithe.",
    "metaDescription": "Lithe’s release notes say the Windows installer has no publisher signature and the Mac app is ad hoc signed. How local models connect, and the limits.",
    "twitterDescription": "Lithe’s release notes say the Windows installer has no publisher signature and the Mac app is ad hoc signed. How local models connect, and the limits.",
    "audience": "Developers who want a light native IDE for checking AI-written code and need to know how local models connect, how the installers are signed and what is not documented.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lithe review",
    "targetKeywords": [
      "Lithe review",
      "lithe ide",
      "lithe code editor",
      "lithe ollama",
      "lithe claude code",
      "lithe unsigned installer"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe (version 0.8.39, released 23 December 2026) is a free native IDE built around coding agents you already have.** **Check the download first: its release notes say the Windows installer has no publisher signature and the macOS app is only ad hoc signed.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Lithe use a local model?",
        "answer": "Yes, indirectly. Its Codex plugin lists built-in Ollama and LM Studio providers, and its Pi plugin accepts a provider address you type in. Neither route is mentioned on lithe.top.",
        "bullets": [
          "Language servers, build tools and debuggers arrive as plugins.",
          "You install and sign in to each agent CLI yourself.",
          "We found no privacy policy on the website."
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
        "label": "Before You Install Lithe",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Lithe?",
        "anchor": "what-is-lithe"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local AI: What Runs Where",
        "anchor": "local-ai"
      },
      {
        "label": "Price and License",
        "anchor": "pricing"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "limits"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Lithe is a desktop code editor for reading, running and reviewing a project while a coding agent writes parts of it."
          },
          {
            "type": "plain-terms",
            "text": "It is an editor first: the AI comes from command-line tools you add, so where your code goes depends on how those are set up."
          }
        ],
        "items": [
          "Price and license: free, Apache-2.0.",
          "Platforms: macOS 13 or newer (Apple Silicon and Intel), Windows x64, Linux x64 and arm64.",
          "Build: a Rust core and a Go user interface, not Electron.",
          "Age: the repository was created on 2 August 2026; the latest commit we saw is from 25 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Speed and memory figures in the project README are the maker’s own measurements. PromptQuorum has not reproduced them."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Lithe",
        "content": "**Install only from the project’s release page or website, and expect an operating-system warning.**",
        "items": [
          "Signing: per the [0.8.39 release notes](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39), macOS may refuse to open the app until you Control-click it and choose Open.",
          "Dropped packages: the [README](https://github.com/1lck/Lithe-IDEA) says .deb and .rpm files stop after 0.8.38; Linux now uses an install script or a .tar.gz.",
          "Changed feature: the [release notes](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) say the GitHub plugin no longer offers AI-written pull request descriptions, although the README overview still lists them.",
          "Licensing detail: the [Rust core](https://github.com/Lithe-IDEA/Lithe-core-rust) is a separate repository with no license file at its top level; its crate manifests declare Apache-2.0.",
          "Better alternative if you want local models with less setup: an editor that connects to Ollama itself, such as [Zed](/power-local-llm/zed-review)."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "What Is Lithe?",
        "content": [
          "**Lithe is a plugin-based IDE whose stated purpose is to help you understand, run, debug and review code that AI wrote.** The project describes an editor, project-wide search, Git diffs, commits and worktrees in the core application.",
          "The [plugin store](https://github.com/Lithe-IDEA/Lithe-store) lists add-ons for languages such as Java, Go, Python, Rust, C/C++ and TypeScript, plus agent plugins for Claude Code, Codex, Pi and Antigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Version 0.8.39 is a direct download for Mac and Windows and a script install on Linux.**",
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Mac, Apple Silicon",
            "Download": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "System": "Mac, Intel",
            "Download": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "System": "Windows x64",
            "Download": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "System": "Linux x64 / arm64",
            "Download": "[install script](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "System": "Website",
            "Download": "[lithe.top](https://lithe.top)"
          },
          {
            "System": "Source code",
            "Download": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "System": "Privacy policy",
            "Download": "None found"
          }
        ],
        "note": "Each release asset comes with a SHA-256 file. On a Mac, Homebrew installation is also documented in the README."
      },
      "localAi": {
        "id": "local-ai",
        "title": "Local AI: What Runs Where",
        "content": "**The IDE runs on your computer; the model runs wherever the agent CLI is pointed.**",
        "items": [
          "**Codex route.** The [Codex plugin](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) shows built-in providers for Ollama (port 11434) and LM Studio (port 1234). The plugin documentation says Codex speaks only the Responses protocol, so the local server has to support it.",
          "**Pi route.** The [Pi plugin](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) lets you add a custom provider with your own address, for example in the OpenAI Chat Completions format.",
          "**Cloud default.** Signed in to a hosted model, the CLI sends your prompts and the code it reads to that provider.",
          "**Not verified.** We ran neither route, and Lithe’s direct commit-message and inline-edit features read the Codex or Claude configuration and expect a key there."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and License",
        "content": "**Lithe itself costs nothing and is published under Apache-2.0.** The website says model costs are between you and your provider, so a paid agent subscription or API key is billed by that company, not by Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "Limits and Open Points",
        "items": [
          "**Telemetry.** We found no statement about it in the README.",
          "**Hardware needs.** No minimum RAM or graphics requirement is published.",
          "**Plugins.** Plugins add code to the editor; review what each one asks permission for.",
          "**Maturity.** Releases arrive every few days, so behaviour can change between versions."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "Developers who already work with Claude Code or Codex and want a separate place to read diffs.",
          "People who find Electron-based editors too heavy.",
          "Not for teams that require signed installers or a written privacy policy (we found none)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "Better when"
        ],
        "rows": [
          {
            "Tool": "[Zed](/power-local-llm/zed-review)",
            "Better when": "You want a native editor that talks to Ollama or LM Studio itself"
          },
          {
            "Tool": "[Cursor](/power-local-llm/cursor-local-mode-review)",
            "Better when": "You want an AI-first editor and accept cloud models"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Better when": "You prefer a coding agent in the terminal"
          }
        ],
        "note": "None of these was tested against Lithe."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Lithe include an AI model?",
            "a": "No model download is described. The agent tool window drives command-line tools that are installed separately."
          },
          {
            "q": "How is Lithe updated?",
            "a": "The README describes incremental self-updates from version 0.8.1 on; Homebrew users can also upgrade with brew."
          },
          {
            "q": "Is Lithe related to JetBrains?",
            "a": "No. The [NOTICE file](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) says it is not affiliated with JetBrains or OpenIDEA."
          },
          {
            "q": "Can it work on remote projects?",
            "a": "The repository contains remote-development code and open issue reports about it; we did not test it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lithe is worth a try if you want a small native editor next to a coding agent you already pay for or run yourself. Wait if your machine policy blocks software without a publisher signature, or if you need documented data handling."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lithe.top](https://lithe.top) — product page, read 25 December 2026.",
          "[Lithe-IDEA repository](https://github.com/1lck/Lithe-IDEA) — README, license and NOTICE.",
          "[Release desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — notes and downloads.",
          "[Codex plugin documentation](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Pi plugin documentation](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Zed Review](/power-local-llm/zed-review)",
          "[OpenCode Review](/power-local-llm/opencode-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lithe IDE: Release Notes Say Windows Setup Is Unsigned",
      "description": "Lithe’s release notes say the Windows installer has no publisher signature and the Mac app is ad hoc signed. How local models connect, and the limits.",
      "url": "https://www.promptquorum.com/power-local-llm/lithe-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers evaluating a native IDE for reviewing AI-written code"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Lithe"
        },
        {
          "@type": "Thing",
          "name": "AI code editor"
        },
        {
          "@type": "Thing",
          "name": "Claude Code"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lithe-review"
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
          "name": "Lithe Review",
          "item": "https://www.promptquorum.com/power-local-llm/lithe-review"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-de.webp",
    "title": "Lithe IDE: Windows-Installer laut Notizen unsigniert",
    "seoTitle": "Lithe IDE: Windows-Installer laut Notizen unsigniert",
    "intro": "Lithe ist eine kostenlose native IDE (Apache-2.0) für macOS, Windows und Linux, die Coding-Agenten wie Claude Code und Codex in einem eigenen Werkzeugfenster zeigt. Grundlage dieser Rezension sind [lithe.top](https://lithe.top), das [Repository](https://github.com/1lck/Lithe-IDEA), die Versionshinweise und die Plugin-Dokumentation, gelesen am 25. Dezember 2026. PromptQuorum hat Lithe weder installiert noch getestet.",
    "metaDescription": "Laut Versionshinweisen hat der Lithe-Installer für Windows keine Herausgebersignatur, die Mac-App ist nur ad hoc signiert. Lokale KI und Grenzen.",
    "twitterDescription": "Laut Versionshinweisen hat der Lithe-Installer für Windows keine Herausgebersignatur, die Mac-App ist nur ad hoc signiert. Lokale KI und Grenzen.",
    "audience": "Entwickler, die eine schlanke native IDE zum Prüfen von KI-geschriebenem Code suchen und wissen müssen, wie lokale Modelle angebunden werden, wie die Installer signiert sind und was nicht dokumentiert ist.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lithe Rezension",
    "targetKeywords": [
      "Lithe Rezension",
      "lithe ide",
      "lithe editor",
      "lithe ollama",
      "lithe claude code",
      "lithe installer unsigniert"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe (Version 0.8.39, veröffentlicht am 23. Dezember 2026) ist eine kostenlose native IDE rund um Coding-Agenten, die Sie bereits nutzen.** **Prüfen Sie zuerst den Download: Laut Versionshinweisen hat der Windows-Installer keine Herausgebersignatur, und die macOS-App ist nur ad hoc signiert.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Lithe ein lokales Modell nutzen?",
        "answer": "Ja, auf Umwegen. Das Codex-Plugin führt eingebaute Anbieter für Ollama und LM Studio auf, das Pi-Plugin nimmt eine selbst eingetragene Anbieteradresse an. Auf lithe.top wird keiner der beiden Wege erwähnt.",
        "bullets": [
          "Sprachserver, Build-Werkzeuge und Debugger kommen als Plugins.",
          "Jede Agenten-CLI installieren Sie selbst und melden sich dort an.",
          "Auf der Website haben wir keine Datenschutzerklärung gefunden."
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
        "label": "Bevor Sie Lithe installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Lithe?",
        "anchor": "what-is-lithe"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Lokale KI: Was läuft wo",
        "anchor": "local-ai"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "pricing"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "limits"
      },
      {
        "label": "Für wen sich Lithe eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Lithe ist ein Desktop-Code-Editor, um ein Projekt zu lesen, auszuführen und zu prüfen, während ein Coding-Agent Teile davon schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Zuerst ist es ein Editor: Die KI kommt aus Kommandozeilenwerkzeugen, die Sie ergänzen; wohin Ihr Code geht, hängt also von deren Einrichtung ab."
          }
        ],
        "items": [
          "Preis und Lizenz: kostenlos, Apache-2.0.",
          "Plattformen: macOS 13 oder neuer (Apple Silicon und Intel), Windows x64, Linux x64 und arm64.",
          "Aufbau: Kern in Rust, Oberfläche in Go, kein Electron.",
          "Alter: Das Repository wurde am 2. August 2026 angelegt; der neueste gesehene Commit stammt vom 25. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Angaben zu Tempo und Speicher in der README sind Messungen des Herstellers. PromptQuorum hat sie nicht nachvollzogen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Lithe installieren",
        "content": "**Installieren Sie nur von der Release-Seite oder Website des Projekts und rechnen Sie mit einer Warnung des Betriebssystems.**",
        "items": [
          "Signatur: Laut [Versionshinweisen zu 0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) kann macOS das Öffnen verweigern, bis Sie die App mit gedrückter Ctrl-Taste anklicken und „Öffnen“ wählen.",
          "Entfallene Pakete: Die [README](https://github.com/1lck/Lithe-IDEA) sagt, dass .deb- und .rpm-Dateien nach 0.8.38 enden; Linux nutzt nun ein Installationsskript oder ein .tar.gz.",
          "Geänderte Funktion: Laut [Versionshinweisen](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) bietet das GitHub-Plugin keine KI-Beschreibungen für Pull Requests mehr, obwohl die README-Übersicht sie noch nennt.",
          "Lizenzdetail: Der [Rust-Kern](https://github.com/Lithe-IDEA/Lithe-core-rust) liegt in einem eigenen Repository ohne Lizenzdatei auf oberster Ebene; die Crate-Manifeste nennen Apache-2.0.",
          "Bessere Alternative, wenn lokale Modelle mit weniger Einrichtung laufen sollen: ein Editor, der sich selbst mit Ollama verbindet, etwa [Zed](/de/power-local-llm/zed-review)."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "Was ist Lithe?",
        "content": [
          "**Lithe ist eine Plugin-basierte IDE, die nach eigener Angabe helfen soll, von KI geschriebenen Code zu verstehen, auszuführen, zu debuggen und zu prüfen.** Im Kern beschreibt das Projekt Editor, projektweite Suche, Git-Diffs, Commits und Worktrees.",
          "Der [Plugin-Store](https://github.com/Lithe-IDEA/Lithe-store) listet Erweiterungen für Sprachen wie Java, Go, Python, Rust, C/C++ und TypeScript sowie Agenten-Plugins für Claude Code, Codex, Pi und Antigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": "**Version 0.8.39 ist für Mac und Windows ein direkter Download und unter Linux eine Skript-Installation.**",
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Mac, Apple Silicon",
            "Download": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "System": "Mac, Intel",
            "Download": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "System": "Windows x64",
            "Download": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "System": "Linux x64 / arm64",
            "Download": "[Installationsskript](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "System": "Website",
            "Download": "[lithe.top](https://lithe.top)"
          },
          {
            "System": "Quellcode",
            "Download": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "System": "Datenschutzerklärung",
            "Download": "Keine gefunden"
          }
        ],
        "note": "Zu jeder Release-Datei gibt es eine SHA-256-Datei. Für den Mac beschreibt die README auch die Installation über Homebrew."
      },
      "localAi": {
        "id": "local-ai",
        "title": "Lokale KI: Was läuft wo",
        "content": "**Die IDE läuft auf Ihrem Rechner; das Modell läuft dort, wohin die Agenten-CLI zeigt.**",
        "items": [
          "**Weg über Codex.** Das [Codex-Plugin](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) zeigt eingebaute Anbieter für Ollama (Port 11434) und LM Studio (Port 1234). Laut Plugin-Dokumentation spricht Codex nur das Responses-Protokoll, der lokale Server muss es also unterstützen.",
          "**Weg über Pi.** Mit dem [Pi-Plugin](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) legen Sie einen eigenen Anbieter mit Ihrer Adresse an, etwa im Format OpenAI Chat Completions.",
          "**Cloud als Normalfall.** Ist die CLI bei einem gehosteten Modell angemeldet, sendet sie Ihre Eingaben und den gelesenen Code an diesen Anbieter.",
          "**Nicht geprüft.** Wir haben keinen der Wege ausgeführt; die direkten Funktionen für Commit-Nachrichten und Inline-Bearbeitung lesen die Codex- oder Claude-Konfiguration und erwarten dort einen Schlüssel."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenz",
        "content": "**Lithe selbst kostet nichts und steht unter Apache-2.0.** Laut Website werden Modellkosten zwischen Ihnen und Ihrem Anbieter abgerechnet; ein bezahltes Agenten-Abo oder ein API-Schlüssel läuft also über dieses Unternehmen, nicht über Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Telemetrie.** In der README haben wir keine Angabe dazu gefunden.",
          "**Hardware.** Mindestanforderungen an RAM oder Grafik sind nicht veröffentlicht.",
          "**Plugins.** Plugins bringen Code in den Editor; prüfen Sie, welche Rechte jedes anfordert.",
          "**Reifegrad.** Neue Versionen erscheinen alle paar Tage, das Verhalten kann sich also ändern."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich Lithe eignet",
        "items": [
          "Entwickler, die schon mit Claude Code oder Codex arbeiten und Diffs an einem eigenen Ort lesen wollen.",
          "Alle, denen Electron-Editoren zu schwerfällig sind.",
          "Nicht für Teams, die signierte Installer oder eine schriftliche Datenschutzerklärung verlangen (wir fanden keine)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Besser, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "[Zed](/de/power-local-llm/zed-review)",
            "Besser, wenn": "ein nativer Editor selbst mit Ollama oder LM Studio sprechen soll"
          },
          {
            "Werkzeug": "[Cursor](/de/power-local-llm/cursor-local-mode-review)",
            "Besser, wenn": "Sie einen KI-zentrierten Editor wollen und Cloud-Modelle akzeptieren"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Besser, wenn": "Sie einen Coding-Agenten im Terminal bevorzugen"
          }
        ],
        "note": "Keines davon wurde gegen Lithe getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Bringt Lithe ein KI-Modell mit?",
            "a": "Ein Modell-Download wird nicht beschrieben. Das Agentenfenster steuert Kommandozeilenwerkzeuge, die separat installiert werden."
          },
          {
            "q": "Wie wird Lithe aktualisiert?",
            "a": "Die README beschreibt inkrementelle Selbstupdates ab Version 0.8.1; Homebrew-Nutzer können auch über brew aktualisieren."
          },
          {
            "q": "Gehört Lithe zu JetBrains?",
            "a": "Nein. Die [NOTICE-Datei](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) erklärt, dass keine Verbindung zu JetBrains oder OpenIDEA besteht."
          },
          {
            "q": "Funktioniert es mit Remote-Projekten?",
            "a": "Das Repository enthält Code für Remote-Entwicklung und offene Fehlermeldungen dazu; getestet haben wir es nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Lithe lohnt einen Versuch, wenn Sie einen kleinen nativen Editor neben einem Coding-Agenten suchen, den Sie ohnehin bezahlen oder selbst betreiben. Warten Sie ab, wenn Ihre Richtlinien Software ohne Herausgebersignatur sperren oder Sie eine dokumentierte Datenverarbeitung brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[lithe.top](https://lithe.top) — Produktseite, gelesen am 25. Dezember 2026.",
          "[Repository Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) — README, Lizenz und NOTICE.",
          "[Release desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — Hinweise und Downloads.",
          "[Dokumentation des Codex-Plugins](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Dokumentation des Pi-Plugins](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Zed-Rezension](/de/power-local-llm/zed-review)",
          "[OpenCode-Rezension](/de/power-local-llm/opencode-review)",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-es.webp",
    "title": "Lithe IDE: instalador de Windows sin firma, según notas",
    "seoTitle": "Lithe IDE: instalador de Windows sin firma, según notas",
    "intro": "Lithe es un IDE nativo gratuito (Apache-2.0) para macOS, Windows y Linux que muestra agentes de código como Claude Code y Codex en su propia ventana de herramientas. Esta reseña se basa en [lithe.top](https://lithe.top), el [repositorio](https://github.com/1lck/Lithe-IDEA), las notas de versión y la documentación de los plugins, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Lithe.",
    "metaDescription": "Según las notas de versión, el instalador de Lithe para Windows no está firmado y la app de Mac solo tiene firma ad hoc. IA local y límites.",
    "twitterDescription": "Según las notas de versión, el instalador de Lithe para Windows no está firmado y la app de Mac solo tiene firma ad hoc. IA local y límites.",
    "audience": "Desarrolladores que buscan un IDE nativo ligero para revisar código escrito por IA y necesitan saber cómo conectar modelos locales, cómo están firmados los instaladores y qué no está documentado.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Lithe",
    "targetKeywords": [
      "reseña de Lithe",
      "lithe ide",
      "lithe editor de código",
      "lithe ollama",
      "lithe claude code",
      "lithe instalador sin firma"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe (versión 0.8.39, publicada el 23 de diciembre de 2026) es un IDE nativo gratuito pensado para los agentes de código que ya usas.** **Revisa primero la descarga: según las notas de versión, el instalador de Windows no tiene firma del editor y la app de macOS solo tiene firma ad hoc.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Lithe usar un modelo local?",
        "answer": "Sí, de forma indirecta. Su plugin de Codex incluye proveedores integrados para Ollama y LM Studio, y el plugin de Pi admite una dirección de proveedor que tú escribes. Ninguna de las dos vías aparece en lithe.top.",
        "bullets": [
          "Los servidores de lenguaje, herramientas de compilación y depuradores llegan como plugins.",
          "Cada CLI de agente la instalas e inicias sesión tú.",
          "No encontramos política de privacidad en el sitio web."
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
        "label": "Antes de instalar Lithe",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Lithe?",
        "anchor": "what-is-lithe"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "IA local: qué se ejecuta dónde",
        "anchor": "local-ai"
      },
      {
        "label": "Precio y licencia",
        "anchor": "pricing"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "limits"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Lithe es un editor de código de escritorio para leer, ejecutar y revisar un proyecto mientras un agente escribe partes de él."
          },
          {
            "type": "plain-terms",
            "text": "Ante todo es un editor: la IA llega de herramientas de línea de comandos que tú añades, así que el destino de tu código depende de cómo estén configuradas."
          }
        ],
        "items": [
          "Precio y licencia: gratis, Apache-2.0.",
          "Plataformas: macOS 13 o posterior (Apple Silicon e Intel), Windows x64, Linux x64 y arm64.",
          "Construcción: núcleo en Rust e interfaz en Go, sin Electron.",
          "Antigüedad: el repositorio se creó el 2 de agosto de 2026; el último commit que vimos es del 25 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las cifras de velocidad y memoria del README son mediciones del propio autor. PromptQuorum no las ha reproducido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Lithe",
        "content": "**Instala solo desde la página de versiones o la web del proyecto y cuenta con un aviso del sistema operativo.**",
        "items": [
          "Firma: según las [notas de la 0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39), macOS puede negarse a abrir la app hasta que hagas Control-clic y elijas Abrir.",
          "Paquetes retirados: el [README](https://github.com/1lck/Lithe-IDEA) indica que los archivos .deb y .rpm terminan tras la 0.8.38; en Linux se usa ahora un script de instalación o un .tar.gz.",
          "Función cambiada: las [notas de versión](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) dicen que el plugin de GitHub ya no ofrece descripciones de pull request escritas por IA, aunque el resumen del README aún las menciona.",
          "Detalle de licencia: el [núcleo en Rust](https://github.com/Lithe-IDEA/Lithe-core-rust) está en un repositorio aparte sin archivo de licencia en la raíz; los manifiestos de sus crates declaran Apache-2.0.",
          "Mejor alternativa si quieres modelos locales con menos ajustes: un editor que se conecte a Ollama por sí mismo, como [Zed](/es/power-local-llm/zed-review)."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "¿Qué es Lithe?",
        "content": [
          "**Lithe es un IDE basado en plugins cuyo objetivo declarado es ayudarte a entender, ejecutar, depurar y revisar código escrito por IA.** El proyecto describe en la aplicación base un editor, búsqueda en todo el proyecto, diffs de Git, commits y worktrees.",
          "La [tienda de plugins](https://github.com/Lithe-IDEA/Lithe-store) lista complementos para lenguajes como Java, Go, Python, Rust, C/C++ y TypeScript, además de plugins de agentes para Claude Code, Codex, Pi y Antigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**La versión 0.8.39 se descarga directamente para Mac y Windows y se instala con un script en Linux.**",
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "Mac, Apple Silicon",
            "Descarga": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "Sistema": "Mac, Intel",
            "Descarga": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "Sistema": "Windows x64",
            "Descarga": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "Sistema": "Linux x64 / arm64",
            "Descarga": "[script de instalación](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[lithe.top](https://lithe.top)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "Sistema": "Política de privacidad",
            "Descarga": "No encontrada"
          }
        ],
        "note": "Cada archivo de la versión tiene su archivo SHA-256. En Mac, el README documenta también la instalación con Homebrew."
      },
      "localAi": {
        "id": "local-ai",
        "title": "IA local: qué se ejecuta dónde",
        "content": "**El IDE se ejecuta en tu equipo; el modelo se ejecuta donde apunte la CLI del agente.**",
        "items": [
          "**Vía Codex.** El [plugin de Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) muestra proveedores integrados para Ollama (puerto 11434) y LM Studio (puerto 1234). La documentación del plugin indica que Codex solo habla el protocolo Responses, así que el servidor local debe admitirlo.",
          "**Vía Pi.** El [plugin de Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) permite añadir un proveedor propio con tu dirección, por ejemplo en formato OpenAI Chat Completions.",
          "**Nube por defecto.** Si la CLI tiene sesión en un modelo alojado, envía tus indicaciones y el código que lee a ese proveedor.",
          "**Sin verificar.** No ejecutamos ninguna de las vías; las funciones directas de mensajes de commit y edición en línea leen la configuración de Codex o Claude y esperan encontrar ahí una clave."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencia",
        "content": "**Lithe no cuesta nada y se publica bajo Apache-2.0.** El sitio indica que los costes del modelo quedan entre tú y tu proveedor: una suscripción de agente o una clave de API las factura esa empresa, no Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Telemetría.** No encontramos ninguna declaración en el README.",
          "**Hardware.** No se publican requisitos mínimos de RAM ni de gráfica.",
          "**Plugins.** Los plugins añaden código al editor; revisa qué permisos pide cada uno.",
          "**Madurez.** Hay versiones nuevas cada pocos días, así que el comportamiento puede cambiar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Desarrolladores que ya usan Claude Code o Codex y quieren un lugar aparte para leer diffs.",
          "Quien encuentre demasiado pesados los editores basados en Electron.",
          "No para equipos que exijan instaladores firmados o una política de privacidad escrita (no encontramos ninguna)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Mejor cuando"
        ],
        "rows": [
          {
            "Herramienta": "[Zed](/es/power-local-llm/zed-review)",
            "Mejor cuando": "quieres un editor nativo que hable él mismo con Ollama o LM Studio"
          },
          {
            "Herramienta": "[Cursor](/es/power-local-llm/cursor-local-mode-review)",
            "Mejor cuando": "buscas un editor centrado en IA y aceptas modelos en la nube"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Mejor cuando": "prefieres un agente de código en la terminal"
          }
        ],
        "note": "Ninguno se ha probado frente a Lithe."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lithe incluye un modelo de IA?",
            "a": "No se describe ninguna descarga de modelo. La ventana del agente maneja herramientas de línea de comandos que se instalan aparte."
          },
          {
            "q": "¿Cómo se actualiza Lithe?",
            "a": "El README describe actualizaciones incrementales automáticas desde la versión 0.8.1; con Homebrew también se puede actualizar mediante brew."
          },
          {
            "q": "¿Lithe tiene relación con JetBrains?",
            "a": "No. El [archivo NOTICE](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) declara que no está afiliado a JetBrains ni a OpenIDEA."
          },
          {
            "q": "¿Sirve para proyectos remotos?",
            "a": "El repositorio contiene código de desarrollo remoto e informes de errores abiertos sobre él; no lo hemos probado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Lithe merece una prueba si quieres un editor nativo pequeño junto a un agente de código que ya pagas o ejecutas tú. Espera si las normas de tu equipo bloquean software sin firma del editor o necesitas un tratamiento de datos documentado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[lithe.top](https://lithe.top) — página del producto, consultada el 25 de diciembre de 2026.",
          "[Repositorio Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) — README, licencia y NOTICE.",
          "[Versión desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — notas y descargas.",
          "[Documentación del plugin de Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Documentación del plugin de Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Zed](/es/power-local-llm/zed-review)",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review)",
          "[Directorio de software de IA local](/es/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-fr.webp",
    "title": "Lithe IDE : installateur Windows non signé, selon l’auteur",
    "seoTitle": "Lithe IDE : installateur Windows non signé, selon l’auteur",
    "intro": "Lithe est un IDE natif gratuit (Apache-2.0) pour macOS, Windows et Linux qui affiche des agents de code comme Claude Code et Codex dans sa propre fenêtre d’outils. Cet avis s’appuie sur [lithe.top](https://lithe.top), le [dépôt](https://github.com/1lck/Lithe-IDEA), les notes de version et la documentation des plugins, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Lithe.",
    "metaDescription": "Selon les notes de version, l’installateur Windows de Lithe n’est pas signé et l’app Mac n’a qu’une signature ad hoc. IA locale, limites à connaître.",
    "twitterDescription": "Selon les notes de version, l’installateur Windows de Lithe n’est pas signé et l’app Mac n’a qu’une signature ad hoc. IA locale, limites à connaître.",
    "audience": "Les développeurs qui cherchent un IDE natif léger pour relire du code écrit par une IA et veulent savoir comment brancher des modèles locaux, comment les installateurs sont signés et ce qui n’est pas documenté.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Lithe",
    "targetKeywords": [
      "avis Lithe",
      "lithe ide",
      "éditeur de code lithe",
      "lithe ollama",
      "lithe claude code",
      "lithe installateur non signé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe (version 0.8.39, publiée le 23 décembre 2026) est un IDE natif gratuit conçu autour des agents de code que vous utilisez déjà.** **Vérifiez d’abord le téléchargement : selon les notes de version, l’installateur Windows n’a pas de signature d’éditeur et l’app macOS n’a qu’une signature ad hoc.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Lithe peut-il utiliser un modèle local ?",
        "answer": "Oui, indirectement. Son plugin Codex propose des fournisseurs intégrés Ollama et LM Studio, et le plugin Pi accepte une adresse de fournisseur que vous saisissez. Aucune de ces voies n’est mentionnée sur lithe.top.",
        "bullets": [
          "Serveurs de langage, outils de build et débogueurs arrivent sous forme de plugins.",
          "Vous installez vous-même chaque CLI d’agent et vous vous y connectez.",
          "Nous n’avons trouvé aucune politique de confidentialité sur le site."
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
        "label": "Avant d’installer Lithe",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Lithe ?",
        "anchor": "what-is-lithe"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "IA locale : ce qui tourne où",
        "anchor": "local-ai"
      },
      {
        "label": "Prix et licence",
        "anchor": "pricing"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "limits"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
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
            "text": "Lithe est un éditeur de code de bureau pour lire, exécuter et relire un projet pendant qu’un agent en écrit une partie."
          },
          {
            "type": "plain-terms",
            "text": "C’est d’abord un éditeur : l’IA vient d’outils en ligne de commande que vous ajoutez, la destination de votre code dépend donc de leur configuration."
          }
        ],
        "items": [
          "Prix et licence : gratuit, Apache-2.0.",
          "Plateformes : macOS 13 ou plus récent (Apple Silicon et Intel), Windows x64, Linux x64 et arm64.",
          "Construction : un cœur en Rust et une interface en Go, sans Electron.",
          "Âge : le dépôt a été créé le 2 août 2026 ; le dernier commit observé date du 25 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les chiffres de vitesse et de mémoire du README sont des mesures de l’auteur. PromptQuorum ne les a pas reproduites."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Lithe",
        "content": "**Installez uniquement depuis la page des versions ou le site du projet, et attendez-vous à un avertissement du système.**",
        "items": [
          "Signature : selon les [notes de la 0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39), macOS peut refuser d’ouvrir l’app tant que vous n’avez pas fait Contrôle-clic puis Ouvrir.",
          "Paquets abandonnés : le [README](https://github.com/1lck/Lithe-IDEA) indique que les fichiers .deb et .rpm s’arrêtent après la 0.8.38 ; Linux passe par un script d’installation ou une archive .tar.gz.",
          "Fonction modifiée : les [notes de version](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) indiquent que le plugin GitHub ne propose plus de descriptions de pull request rédigées par IA, alors que le résumé du README les cite encore.",
          "Détail de licence : le [cœur Rust](https://github.com/Lithe-IDEA/Lithe-core-rust) se trouve dans un dépôt séparé sans fichier de licence à la racine ; les manifestes de ses crates déclarent Apache-2.0.",
          "Meilleure option si vous voulez des modèles locaux avec moins de réglages : un éditeur qui se connecte lui-même à Ollama, comme [Zed](/fr/power-local-llm/zed-review)."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "Qu’est-ce que Lithe ?",
        "content": [
          "**Lithe est un IDE à plugins dont le but annoncé est de vous aider à comprendre, exécuter, déboguer et relire du code écrit par une IA.** Le projet décrit dans l’application de base un éditeur, la recherche dans tout le projet, les diffs Git, les commits et les worktrees.",
          "La [boutique de plugins](https://github.com/Lithe-IDEA/Lithe-store) recense des extensions pour Java, Go, Python, Rust, C/C++ ou TypeScript, ainsi que des plugins d’agents pour Claude Code, Codex, Pi et Antigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**La version 0.8.39 se télécharge directement sur Mac et Windows et s’installe par script sous Linux.**",
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "Mac, Apple Silicon",
            "Téléchargement": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "Système": "Mac, Intel",
            "Téléchargement": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "Système": "Windows x64",
            "Téléchargement": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "Système": "Linux x64 / arm64",
            "Téléchargement": "[script d’installation](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[lithe.top](https://lithe.top)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "Système": "Politique de confidentialité",
            "Téléchargement": "Aucune trouvée"
          }
        ],
        "note": "Chaque fichier publié est accompagné d’un fichier SHA-256. Sur Mac, le README décrit aussi l’installation par Homebrew."
      },
      "localAi": {
        "id": "local-ai",
        "title": "IA locale : ce qui tourne où",
        "content": "**L’IDE tourne sur votre machine ; le modèle tourne là où pointe la CLI de l’agent.**",
        "items": [
          "**Par Codex.** Le [plugin Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) affiche des fournisseurs intégrés pour Ollama (port 11434) et LM Studio (port 1234). Sa documentation précise que Codex ne parle que le protocole Responses : le serveur local doit le prendre en charge.",
          "**Par Pi.** Le [plugin Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) permet d’ajouter un fournisseur personnalisé avec votre adresse, par exemple au format OpenAI Chat Completions.",
          "**Le cloud par défaut.** Connectée à un modèle hébergé, la CLI envoie vos demandes et le code qu’elle lit à ce fournisseur.",
          "**Non vérifié.** Nous n’avons exécuté aucune des deux voies ; les fonctions directes de message de commit et d’édition en ligne lisent la configuration de Codex ou de Claude et y attendent une clé."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licence",
        "content": "**Lithe lui-même ne coûte rien et est publié sous Apache-2.0.** Le site indique que les coûts de modèle se règlent entre vous et votre fournisseur : un abonnement d’agent ou une clé API est facturé par cette société, pas par Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "Limites et points ouverts",
        "items": [
          "**Télémétrie.** Nous n’avons trouvé aucune mention dans le README.",
          "**Matériel.** Aucune exigence minimale de RAM ou de carte graphique n’est publiée.",
          "**Plugins.** Ils ajoutent du code à l’éditeur ; vérifiez les autorisations demandées par chacun.",
          "**Maturité.** Des versions sortent tous les quelques jours, le comportement peut donc changer."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "Aux développeurs qui travaillent déjà avec Claude Code ou Codex et veulent un endroit distinct pour lire les diffs.",
          "À ceux qui trouvent les éditeurs Electron trop lourds.",
          "Pas aux équipes qui exigent des installateurs signés ou une politique de confidentialité écrite (nous n’en avons trouvé aucune)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Préférable si"
        ],
        "rows": [
          {
            "Outil": "[Zed](/fr/power-local-llm/zed-review)",
            "Préférable si": "vous voulez un éditeur natif qui parle lui-même à Ollama ou LM Studio"
          },
          {
            "Outil": "[Cursor](/fr/power-local-llm/cursor-local-mode-review)",
            "Préférable si": "vous cherchez un éditeur centré sur l’IA et acceptez le cloud"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Préférable si": "vous préférez un agent de code dans le terminal"
          }
        ],
        "note": "Aucun n’a été testé face à Lithe."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Lithe contient-il un modèle d’IA ?",
            "a": "Aucun téléchargement de modèle n’est décrit. La fenêtre d’agent pilote des outils en ligne de commande installés à part."
          },
          {
            "q": "Comment Lithe se met-il à jour ?",
            "a": "Le README décrit des mises à jour incrémentales automatiques depuis la version 0.8.1 ; avec Homebrew, brew permet aussi la mise à jour."
          },
          {
            "q": "Lithe est-il lié à JetBrains ?",
            "a": "Non. Le [fichier NOTICE](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) précise qu’il n’est affilié ni à JetBrains ni à OpenIDEA."
          },
          {
            "q": "Fonctionne-t-il sur des projets distants ?",
            "a": "Le dépôt contient du code de développement à distance et des rapports d’anomalies ouverts à ce sujet ; nous ne l’avons pas testé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lithe mérite un essai si vous voulez un petit éditeur natif à côté d’un agent de code que vous payez ou hébergez déjà. Attendez si vos règles bloquent les logiciels sans signature d’éditeur ou si vous avez besoin d’un traitement des données documenté."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lithe.top](https://lithe.top) — page produit, consultée le 25 décembre 2026.",
          "[Dépôt Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) — README, licence et NOTICE.",
          "[Version desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — notes et téléchargements.",
          "[Documentation du plugin Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Documentation du plugin Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Zed](/fr/power-local-llm/zed-review)",
          "[Avis sur OpenCode](/fr/power-local-llm/opencode-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-ja.webp",
    "title": "Lithe IDE：公式ノートでWindows版は署名なし",
    "seoTitle": "Lithe IDE：公式ノートでWindows版は署名なし",
    "intro": "Litheは、Claude CodeやCodexなどのコーディングエージェントを専用のツールウィンドウに表示する、macOS・Windows・Linux向けの無料ネイティブIDE（Apache-2.0）です。本レビューは2026年12月25日に確認した[lithe.top](https://lithe.top/)、[リポジトリ](https://github.com/1lck/Lithe-IDEA)、リリースノート、プラグインの文書にもとづきます。PromptQuorumはLitheをインストールもテストもしていません。",
    "metaDescription": "リリースノートによると、LitheのWindows版インストーラーは発行元の署名がなく、Mac版はアドホック署名です。ローカルAIの接続方法と注意点を紹介します。",
    "twitterDescription": "リリースノートによると、LitheのWindows版インストーラーは発行元の署名がなく、Mac版はアドホック署名です。ローカルAIの接続方法と注意点を紹介します。",
    "audience": "AIが書いたコードを確認するための軽いネイティブIDEを探していて、ローカルモデルの接続方法、インストーラーの署名状況、文書化されていない点を知りたい開発者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lithe レビュー",
    "targetKeywords": [
      "Lithe レビュー",
      "lithe ide",
      "lithe エディタ",
      "lithe ollama",
      "lithe claude code",
      "lithe 署名 インストーラー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe（バージョン0.8.39、2026年12月23日公開）は、すでに使っているコーディングエージェントを中心にした無料のネイティブIDEです。** **まずダウンロードを確認してください。リリースノートによると、Windows版インストーラーには発行元の署名がなく、macOS版はアドホック署名のみです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Litheはローカルモデルを使えますか？",
        "answer": "間接的に使えます。CodexプラグインにはOllamaとLM Studioの組み込みプロバイダーがあり、Piプラグインは自分で入力した接続先を受け付けます。どちらもlithe.topには書かれていません。",
        "bullets": [
          "言語サーバー、ビルドツール、デバッガーはプラグインで追加します。",
          "各エージェントCLIは自分で導入してサインインします。",
          "サイト上にプライバシーポリシーは見つかりませんでした。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Litheをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Litheとは",
        "anchor": "what-is-lithe"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルAI：どこで何が動くか",
        "anchor": "local-ai"
      },
      {
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "limits"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "Litheは、エージェントがコードの一部を書くあいだ、プロジェクトを読み、実行し、確認するためのデスクトップ向けエディタです。"
          },
          {
            "type": "plain-terms",
            "text": "基本はエディタです。AIは自分で追加するコマンドラインツールから来るため、コードの送り先はその設定しだいです。"
          }
        ],
        "items": [
          "価格とライセンス：無料、Apache-2.0。",
          "対応環境：macOS 13以降（Apple SiliconとIntel）、Windows x64、Linux x64・arm64。",
          "構成：コアはRust、画面はGoで、Electronは使いません。",
          "歴史：リポジトリは2026年8月2日に作成され、確認した最新コミットは2026年12月25日です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "READMEの速度やメモリの数値は開発者自身の測定値です。PromptQuorumは再現していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Litheをインストールする前に",
        "content": "**公式のリリースページかサイトから入手し、OSの警告が出る可能性を見込んでください。**",
        "items": [
          "署名：[0.8.39のリリースノート](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)によると、macOSで開けない場合はControlキーを押しながらクリックして「開く」を選びます。",
          "終了した配布形式：[README](https://github.com/1lck/Lithe-IDEA)によると、.debと.rpmは0.8.38で終了し、Linuxではインストールスクリプトか.tar.gzを使います。",
          "変更された機能：[リリースノート](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)では、GitHubプラグインはAIによるプルリクエスト説明文の作成を提供しないとされていますが、READMEの概要には記載が残っています。",
          "ライセンスの細部：[Rustコア](https://github.com/Lithe-IDEA/Lithe-core-rust)は別リポジトリで、最上位にライセンスファイルがありません。各クレートの定義ではApache-2.0とされています。",
          "少ない設定でローカルモデルを使いたい場合は、[Zed](/ja/power-local-llm/zed-review)のようにOllamaへ直接接続するエディタが向いています。"
        ],
        "note": "2026年12月25日に確認しました。"
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "Litheとは",
        "content": [
          "**Litheはプラグイン型のIDEで、AIが書いたコードの理解、実行、デバッグ、レビューを助けることを目的に掲げています。** 本体にはエディタ、プロジェクト全体の検索、Gitの差分、コミット、worktreeがあると説明されています。",
          "[プラグインストア](https://github.com/Lithe-IDEA/Lithe-store)には、Java、Go、Python、Rust、C/C++、TypeScriptなどの拡張と、Claude Code、Codex、Pi、Antigravityのエージェントプラグインが並んでいます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**バージョン0.8.39は、MacとWindowsでは直接ダウンロード、Linuxではスクリプトで導入します。**",
        "columns": [
          "環境",
          "ダウンロード"
        ],
        "rows": [
          {
            "環境": "Mac（Apple Silicon）",
            "ダウンロード": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "環境": "Mac（Intel）",
            "ダウンロード": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "環境": "Windows x64",
            "ダウンロード": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "環境": "Linux x64 / arm64",
            "ダウンロード": "[インストールスクリプト](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "環境": "公式サイト",
            "ダウンロード": "[lithe.top](https://lithe.top/)"
          },
          {
            "環境": "ソースコード",
            "ダウンロード": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "環境": "プライバシーポリシー",
            "ダウンロード": "見つかりません"
          }
        ],
        "note": "各配布ファイルにはSHA-256ファイルが付いています。MacではHomebrewでの導入もREADMEに記載されています。"
      },
      "localAi": {
        "id": "local-ai",
        "title": "ローカルAI：どこで何が動くか",
        "content": "**IDEは手元のパソコンで動き、モデルはエージェントCLIの接続先で動きます。**",
        "items": [
          "**Codex経由。**[Codexプラグイン](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)には、Ollama（ポート11434）とLM Studio（ポート1234）の組み込みプロバイダーが表示されます。文書によるとCodexはResponsesプロトコルのみのため、ローカルサーバー側の対応が必要です。",
          "**Pi経由。**[Piプラグイン](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)では、OpenAI Chat Completions形式などで独自の接続先を追加できます。",
          "**クラウドの場合。**ホスト型モデルにサインインしていれば、CLIは指示と読み取ったコードをその事業者へ送ります。",
          "**未確認。**どちらの経路も実行していません。コミットメッセージ生成とインライン編集はCodexかClaudeの設定を読み、そこに鍵があることを前提にしています。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": "**Lithe本体は無料で、Apache-2.0で公開されています。** サイトによるとモデル費用は利用者と事業者の間の問題で、エージェントの契約やAPIキーの料金はLitheではなくその会社から請求されます。"
      },
      "limits": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**テレメトリー。**READMEに記述は見つかりませんでした。",
          "**必要スペック。**RAMやGPUの最低要件は公開されていません。",
          "**プラグイン。**エディタにコードを追加するため、求める権限を確認してください。",
          "**成熟度。**数日おきに新版が出るため、動作が変わる可能性があります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "Claude CodeやCodexをすでに使い、差分を読む場所を分けたい開発者。",
          "Electron製エディタを重く感じる人。",
          "署名付きインストーラーや文書化されたプライバシーポリシー（今回は見つかりませんでした）が必須のチームには不向きです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替候補",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "向いている場面"
        ],
        "rows": [
          {
            "ツール": "[Zed](/ja/power-local-llm/zed-review)",
            "向いている場面": "OllamaやLM Studioに直接つながるネイティブエディタが欲しい"
          },
          {
            "ツール": "[Cursor](/ja/power-local-llm/cursor-local-mode-review)",
            "向いている場面": "AI中心のエディタを使い、クラウドモデルを許容できる"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場面": "ターミナル型のコーディングエージェントを好む"
          }
        ],
        "note": "いずれもLitheと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LitheにはAIモデルが含まれていますか？",
            "a": "モデルのダウンロードは説明されていません。エージェント画面は別途導入するコマンドラインツールを操作します。"
          },
          {
            "q": "Litheの更新方法は？",
            "a": "READMEによると、0.8.1以降は差分の自動更新に対応します。Homebrewの場合はbrewでも更新できます。"
          },
          {
            "q": "JetBrainsと関係がありますか？",
            "a": "ありません。[NOTICEファイル](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE)には、JetBrainsやOpenIDEAとは無関係と書かれています。"
          },
          {
            "q": "リモートのプロジェクトで使えますか？",
            "a": "リポジトリにはリモート開発のコードと関連する未解決の報告があります。動作は確認していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "すでに契約中、または自分で動かしているコーディングエージェントの横に小さなネイティブエディタを置きたいなら試す価値があります。発行元署名のないソフトが社内で禁止されている場合や、データの扱いの文書が必要な場合は見送るのが無難です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[lithe.top](https://lithe.top/) — 製品ページ、2026年12月25日確認。",
          "[Lithe-IDEAリポジトリ](https://github.com/1lck/Lithe-IDEA) — README、ライセンス、NOTICE。",
          "[リリースdesktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — ノートと配布ファイル。",
          "[Codexプラグインの文書](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Piプラグインの文書](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Zedレビュー](/ja/power-local-llm/zed-review)",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-pt.webp",
    "title": "Lithe IDE: instalador do Windows sem assinatura, diz nota",
    "seoTitle": "Lithe IDE: instalador do Windows sem assinatura, diz nota",
    "intro": "O Lithe é um IDE nativo gratuito (Apache-2.0) para macOS, Windows e Linux que mostra agentes de código como Claude Code e Codex em uma janela própria. Esta análise se baseia em [lithe.top](https://lithe.top), no [repositório](https://github.com/1lck/Lithe-IDEA), nas notas de versão e na documentação dos plugins, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Lithe.",
    "metaDescription": "Segundo as notas de versão, o instalador do Lithe para Windows não é assinado e o app de Mac só tem assinatura ad hoc. IA local e limites do editor.",
    "twitterDescription": "Segundo as notas de versão, o instalador do Lithe para Windows não é assinado e o app de Mac só tem assinatura ad hoc. IA local e limites do editor.",
    "audience": "Desenvolvedores que querem um IDE nativo leve para revisar código escrito por IA e precisam saber como conectar modelos locais, como os instaladores são assinados e o que não está documentado.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Lithe",
    "targetKeywords": [
      "análise do Lithe",
      "lithe ide",
      "lithe editor de código",
      "lithe ollama",
      "lithe claude code",
      "lithe instalador não assinado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Lithe (versão 0.8.39, lançada em 23 de dezembro de 2026) é um IDE nativo gratuito feito em torno dos agentes de código que você já usa.** **Confira primeiro o download: segundo as notas de versão, o instalador do Windows não tem assinatura do editor e o app de macOS só tem assinatura ad hoc.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Lithe pode usar um modelo local?",
        "answer": "Sim, de forma indireta. O plugin do Codex traz provedores embutidos para Ollama e LM Studio, e o plugin do Pi aceita um endereço de provedor digitado por você. Nenhum dos caminhos é citado em lithe.top.",
        "bullets": [
          "Servidores de linguagem, ferramentas de build e depuradores chegam como plugins.",
          "Cada CLI de agente é instalada e autenticada por você.",
          "Não encontramos política de privacidade no site."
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
        "label": "Antes de instalar o Lithe",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Lithe?",
        "anchor": "what-is-lithe"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "IA local: o que roda onde",
        "anchor": "local-ai"
      },
      {
        "label": "Preço e licença",
        "anchor": "pricing"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "limits"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
            "text": "O Lithe é um editor de código para desktop que serve para ler, executar e revisar um projeto enquanto um agente escreve partes dele."
          },
          {
            "type": "plain-terms",
            "text": "Antes de tudo é um editor: a IA vem de ferramentas de linha de comando que você adiciona, então o destino do seu código depende da configuração delas."
          }
        ],
        "items": [
          "Preço e licença: grátis, Apache-2.0.",
          "Plataformas: macOS 13 ou mais recente (Apple Silicon e Intel), Windows x64, Linux x64 e arm64.",
          "Construção: núcleo em Rust e interface em Go, sem Electron.",
          "Idade: o repositório foi criado em 2 de agosto de 2026; o commit mais recente que vimos é de 25 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Os números de velocidade e memória do README são medições do próprio autor. A PromptQuorum não os reproduziu."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Lithe",
        "content": "**Instale apenas pela página de versões ou pelo site do projeto e espere um aviso do sistema operacional.**",
        "items": [
          "Assinatura: segundo as [notas da 0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39), o macOS pode se recusar a abrir o app até você fazer Control-clique e escolher Abrir.",
          "Pacotes descontinuados: o [README](https://github.com/1lck/Lithe-IDEA) informa que os arquivos .deb e .rpm acabam depois da 0.8.38; no Linux usa-se agora um script de instalação ou um .tar.gz.",
          "Função alterada: as [notas de versão](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) dizem que o plugin do GitHub não oferece mais descrições de pull request escritas por IA, embora o resumo do README ainda as cite.",
          "Detalhe de licença: o [núcleo em Rust](https://github.com/Lithe-IDEA/Lithe-core-rust) fica em um repositório separado sem arquivo de licença na raiz; os manifestos das crates declaram Apache-2.0.",
          "Alternativa melhor se você quer modelos locais com menos ajustes: um editor que se conecta sozinho ao Ollama, como o [Zed](/pt/power-local-llm/zed-review)."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "O que é o Lithe?",
        "content": [
          "**O Lithe é um IDE baseado em plugins cujo objetivo declarado é ajudar você a entender, executar, depurar e revisar código escrito por IA.** O projeto descreve no aplicativo base um editor, busca no projeto inteiro, diffs do Git, commits e worktrees.",
          "A [loja de plugins](https://github.com/Lithe-IDEA/Lithe-store) lista complementos para linguagens como Java, Go, Python, Rust, C/C++ e TypeScript, além de plugins de agentes para Claude Code, Codex, Pi e Antigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**A versão 0.8.39 é um download direto para Mac e Windows e uma instalação por script no Linux.**",
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "Mac, Apple Silicon",
            "Download": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "Sistema": "Mac, Intel",
            "Download": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "Sistema": "Windows x64",
            "Download": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "Sistema": "Linux x64 / arm64",
            "Download": "[script de instalação](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "Sistema": "Site",
            "Download": "[lithe.top](https://lithe.top)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "Sistema": "Política de privacidade",
            "Download": "Nenhuma encontrada"
          }
        ],
        "note": "Cada arquivo da versão vem com um arquivo SHA-256. No Mac, o README também documenta a instalação pelo Homebrew."
      },
      "localAi": {
        "id": "local-ai",
        "title": "IA local: o que roda onde",
        "content": "**O IDE roda no seu computador; o modelo roda para onde a CLI do agente apontar.**",
        "items": [
          "**Pelo Codex.** O [plugin do Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) mostra provedores embutidos para Ollama (porta 11434) e LM Studio (porta 1234). A documentação diz que o Codex só fala o protocolo Responses, então o servidor local precisa suportá-lo.",
          "**Pelo Pi.** O [plugin do Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) permite adicionar um provedor próprio com o seu endereço, por exemplo no formato OpenAI Chat Completions.",
          "**Nuvem por padrão.** Conectada a um modelo hospedado, a CLI envia seus pedidos e o código que lê a esse provedor.",
          "**Não verificado.** Não executamos nenhum dos caminhos; os recursos diretos de mensagem de commit e edição em linha leem a configuração do Codex ou do Claude e esperam uma chave ali."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licença",
        "content": "**O Lithe em si não custa nada e é publicado sob Apache-2.0.** O site diz que os custos do modelo ficam entre você e o provedor: uma assinatura de agente ou chave de API é cobrada por essa empresa, não pelo Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Telemetria.** Não encontramos nenhuma declaração no README.",
          "**Hardware.** Não há requisitos mínimos publicados de RAM ou placa de vídeo.",
          "**Plugins.** Eles adicionam código ao editor; veja quais permissões cada um pede.",
          "**Maturidade.** Saem versões a cada poucos dias, então o comportamento pode mudar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "Desenvolvedores que já usam Claude Code ou Codex e querem um lugar separado para ler diffs.",
          "Quem acha os editores em Electron pesados demais.",
          "Não serve para equipes que exigem instaladores assinados ou política de privacidade escrita (não encontramos nenhuma)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Melhor quando"
        ],
        "rows": [
          {
            "Ferramenta": "[Zed](/pt/power-local-llm/zed-review)",
            "Melhor quando": "você quer um editor nativo que converse sozinho com Ollama ou LM Studio"
          },
          {
            "Ferramenta": "[Cursor](/pt/power-local-llm/cursor-local-mode-review)",
            "Melhor quando": "você quer um editor centrado em IA e aceita modelos na nuvem"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Melhor quando": "você prefere um agente de código no terminal"
          }
        ],
        "note": "Nenhum deles foi testado contra o Lithe."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Lithe vem com um modelo de IA?",
            "a": "Nenhum download de modelo é descrito. A janela do agente controla ferramentas de linha de comando instaladas à parte."
          },
          {
            "q": "Como o Lithe é atualizado?",
            "a": "O README descreve atualizações incrementais automáticas a partir da versão 0.8.1; com Homebrew também dá para atualizar pelo brew."
          },
          {
            "q": "O Lithe tem ligação com a JetBrains?",
            "a": "Não. O [arquivo NOTICE](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) declara que não há afiliação com a JetBrains nem com o OpenIDEA."
          },
          {
            "q": "Funciona com projetos remotos?",
            "a": "O repositório contém código de desenvolvimento remoto e relatos de erro abertos sobre ele; não testamos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale experimentar o Lithe se você quer um editor nativo pequeno ao lado de um agente de código que já paga ou roda você mesmo. Espere se as regras da sua equipe bloqueiam software sem assinatura do editor ou se você precisa de tratamento de dados documentado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[lithe.top](https://lithe.top) — página do produto, lida em 25 de dezembro de 2026.",
          "[Repositório Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) — README, licença e NOTICE.",
          "[Versão desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — notas e downloads.",
          "[Documentação do plugin do Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Documentação do plugin do Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Zed](/pt/power-local-llm/zed-review)",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review)",
          "[Diretório de software de IA local](/pt/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-ar.webp",
    "title": "Lithe IDE: مثبّت Windows بلا توقيع وفق ملاحظات الإصدار",
    "seoTitle": "Lithe IDE: مثبّت Windows بلا توقيع وفق ملاحظات الإصدار",
    "intro": "Lithe بيئة تطوير أصلية مجانية (Apache-2.0) لأنظمة macOS وWindows وLinux تعرض وكلاء البرمجة مثل Claude Code وCodex في نافذة أدوات خاصة. تستند هذه المراجعة إلى [lithe.top](https://lithe.top) و[المستودع](https://github.com/1lck/Lithe-IDEA) وملاحظات الإصدار ووثائق الإضافات، التي اطّلعنا عليها في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Lithe أو اختباره.",
    "metaDescription": "تذكر ملاحظات الإصدار أن مثبّت Lithe على Windows بلا توقيع من الناشر وأن تطبيق Mac بتوقيع مؤقت فقط. ربط الذكاء الاصطناعي المحلي والقيود.",
    "twitterDescription": "تذكر ملاحظات الإصدار أن مثبّت Lithe على Windows بلا توقيع من الناشر وأن تطبيق Mac بتوقيع مؤقت فقط. ربط الذكاء الاصطناعي المحلي والقيود.",
    "audience": "المطوّرون الذين يريدون بيئة تطوير أصلية خفيفة لمراجعة شيفرة يكتبها الذكاء الاصطناعي، ويحتاجون إلى معرفة طريقة ربط النماذج المحلية وحالة توقيع المثبّتات وما ليس موثقًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Lithe",
    "targetKeywords": [
      "مراجعة Lithe",
      "lithe ide",
      "محرر lithe",
      "lithe ollama",
      "lithe claude code",
      "توقيع مثبّت lithe"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe (الإصدار 0.8.39 الصادر في 23 ديسمبر 2026) بيئة تطوير أصلية مجانية مبنية حول وكلاء البرمجة التي تستخدمها أصلًا.** **تحقّق من ملف التنزيل أولًا: تذكر ملاحظات الإصدار أن مثبّت Windows بلا توقيع من الناشر وأن تطبيق macOS بتوقيع مؤقت (ad hoc) فقط.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Lithe استخدام نموذج محلي؟",
        "answer": "نعم، بطريقة غير مباشرة. تعرض إضافة Codex مزوّدَين مدمجَين هما Ollama وLM Studio، وتقبل إضافة Pi عنوان مزوّد تكتبه بنفسك. ولا يذكر موقع lithe.top أيًا من الطريقين.",
        "bullets": [
          "خوادم اللغات وأدوات البناء والمنقّحات تأتي على شكل إضافات.",
          "تثبّت بنفسك كل أداة وكيل في سطر الأوامر وتسجّل الدخول فيها.",
          "لم نعثر على سياسة خصوصية في الموقع."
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
        "label": "قبل تثبيت Lithe",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Lithe؟",
        "anchor": "what-is-lithe"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الذكاء الاصطناعي المحلي: ماذا يعمل وأين",
        "anchor": "local-ai"
      },
      {
        "label": "السعر والرخصة",
        "anchor": "pricing"
      },
      {
        "label": "القيود والنقاط المفتوحة",
        "anchor": "limits"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "Lithe محرر شيفرة لسطح المكتب لقراءة المشروع وتشغيله ومراجعته بينما يكتب وكيل برمجة أجزاءً منه."
          },
          {
            "type": "plain-terms",
            "text": "هو محرر قبل كل شيء: يأتي الذكاء الاصطناعي من أدوات سطر أوامر تضيفها أنت، لذا تعتمد وجهة شيفرتك على طريقة إعدادها."
          }
        ],
        "items": [
          "السعر والرخصة: مجاني، Apache-2.0.",
          "المنصات: macOS 13 أو أحدث (Apple Silicon وIntel)، وWindows x64، وLinux x64 وarm64.",
          "البنية: نواة بلغة Rust وواجهة بلغة Go دون Electron.",
          "العمر: أُنشئ المستودع في 2 أغسطس 2026، وآخر commit رأيناه بتاريخ 25 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "أرقام السرعة والذاكرة في ملف README قياسات المطوّر نفسه، ولم تُعد PromptQuorum إنتاجها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Lithe",
        "content": "**ثبّت من صفحة الإصدارات أو موقع المشروع فقط، وتوقّع تحذيرًا من نظام التشغيل.**",
        "items": [
          "التوقيع: وفق [ملاحظات الإصدار 0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)، قد يرفض macOS فتح التطبيق حتى تنقر عليه مع مفتاح Control وتختار «فتح».",
          "حزم متوقفة: يذكر [ملف README](https://github.com/1lck/Lithe-IDEA) أن ملفات ‎.deb و‎.rpm تتوقف بعد 0.8.38، ويُستخدم على Linux الآن سكربت تثبيت أو أرشيف ‎.tar.gz.",
          "ميزة تغيّرت: تقول [ملاحظات الإصدار](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) إن إضافة GitHub لم تعد تقدّم أوصاف pull request يكتبها الذكاء الاصطناعي، مع أن ملخّص README ما زال يذكرها.",
          "تفصيل في الترخيص: [النواة بلغة Rust](https://github.com/Lithe-IDEA/Lithe-core-rust) في مستودع منفصل دون ملف رخصة في جذره، وتصرّح ملفات حزمها برخصة Apache-2.0.",
          "بديل أفضل إذا أردت نماذج محلية بإعداد أقل: محرر يتصل بـOllama بنفسه مثل [Zed](/ar/power-local-llm/zed-review)."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "ما هو Lithe؟",
        "content": [
          "**Lithe بيئة تطوير قائمة على الإضافات، وغرضها المعلن مساعدتك على فهم الشيفرة التي كتبها الذكاء الاصطناعي وتشغيلها وتنقيحها ومراجعتها.** يصف المشروع في التطبيق الأساسي محررًا وبحثًا في المشروع كله وفروقات Git وعمليات commit وأشجار العمل.",
          "يعرض [متجر الإضافات](https://github.com/Lithe-IDEA/Lithe-store) إضافات للغات مثل Java وGo وPython وRust وC/C++ وTypeScript، وإضافات وكلاء لـClaude Code وCodex وPi وAntigravity."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**الإصدار 0.8.39 تنزيل مباشر على Mac وWindows وتثبيت بسكربت على Linux.**",
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "Mac بمعالج Apple Silicon",
            "التنزيل": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "النظام": "Mac بمعالج Intel",
            "التنزيل": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "النظام": "Windows x64",
            "التنزيل": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "النظام": "Linux x64 / arm64",
            "التنزيل": "[سكربت التثبيت](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "النظام": "الموقع الرسمي",
            "التنزيل": "[lithe.top](https://lithe.top)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "النظام": "سياسة الخصوصية",
            "التنزيل": "لم نعثر عليها"
          }
        ],
        "note": "يرافق كل ملف إصدار ملف SHA-256. ويوثّق README أيضًا التثبيت على Mac عبر Homebrew."
      },
      "localAi": {
        "id": "local-ai",
        "title": "الذكاء الاصطناعي المحلي: ماذا يعمل وأين",
        "content": "**تعمل بيئة التطوير على جهازك، ويعمل النموذج حيث توجّهه أداة الوكيل.**",
        "items": [
          "**عبر Codex.** تعرض [إضافة Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md) مزوّدين مدمجين لـOllama (المنفذ 11434) وLM Studio (المنفذ 1234). وتذكر وثائقها أن Codex يدعم بروتوكول Responses فقط، فيجب أن يدعمه الخادم المحلي.",
          "**عبر Pi.** تتيح [إضافة Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md) إضافة مزوّد مخصّص بعنوانك، مثلًا بصيغة OpenAI Chat Completions.",
          "**السحابة.** إذا كانت الأداة مسجّلة الدخول إلى نموذج مستضاف، فإنها ترسل طلباتك والشيفرة التي تقرؤها إلى ذلك المزوّد.",
          "**غير مُتحقق منه.** لم نشغّل أيًا من الطريقين، وميزتا رسالة commit والتحرير داخل السطر تقرآن إعداد Codex أو Claude وتتوقعان وجود مفتاح فيه."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والرخصة",
        "content": "**لا يكلّف Lithe نفسه شيئًا، وهو منشور برخصة Apache-2.0.** يذكر الموقع أن تكاليف النماذج بينك وبين مزوّدك، فاشتراك الوكيل أو مفتاح API تحاسبك عليه تلك الشركة لا Lithe."
      },
      "limits": {
        "id": "limits",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**القياس عن بُعد.** لم نعثر على أي بيان بشأنه في README.",
          "**العتاد.** لا توجد متطلبات دنيا منشورة للذاكرة أو بطاقة الرسوم.",
          "**الإضافات.** تضيف شيفرة إلى المحرر، فراجع الأذونات التي يطلبها كل منها.",
          "**النضج.** تصدر نسخ جديدة كل بضعة أيام، وقد يتغير السلوك بينها."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "للمطوّرين الذين يعملون مع Claude Code أو Codex ويريدون مكانًا منفصلًا لقراءة الفروقات.",
          "لمن يجد المحررات المبنية على Electron ثقيلة.",
          "لا يناسب الفرق التي تشترط مثبّتات موقّعة أو سياسة خصوصية مكتوبة (لم نعثر على واحدة)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "أفضل عندما"
        ],
        "rows": [
          {
            "الأداة": "[Zed](/ar/power-local-llm/zed-review)",
            "أفضل عندما": "تريد محررًا أصليًا يتصل بنفسه بـOllama أو LM Studio"
          },
          {
            "الأداة": "[Cursor](/ar/power-local-llm/cursor-local-mode-review)",
            "أفضل عندما": "تريد محررًا يتمحور حول الذكاء الاصطناعي وتقبل النماذج السحابية"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "أفضل عندما": "تفضّل وكيل برمجة في الطرفية"
          }
        ],
        "note": "لم يُختبر أي منها مقابل Lithe."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يتضمن Lithe نموذج ذكاء اصطناعي؟",
            "a": "لا يصف المشروع أي تنزيل لنموذج. نافذة الوكيل تدير أدوات سطر أوامر تُثبّت منفصلة."
          },
          {
            "q": "كيف يُحدَّث Lithe؟",
            "a": "يصف README تحديثات ذاتية تزايدية بدءًا من الإصدار 0.8.1، ويمكن لمستخدمي Homebrew التحديث عبر brew أيضًا."
          },
          {
            "q": "هل له علاقة بشركة JetBrains؟",
            "a": "لا. ينص [ملف NOTICE](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE) على أنه غير مرتبط بـJetBrains أو OpenIDEA."
          },
          {
            "q": "هل يعمل مع المشاريع البعيدة؟",
            "a": "يحتوي المستودع على شيفرة للتطوير عن بُعد وبلاغات مفتوحة بشأنها، ولم نختبرها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Lithe التجربة إذا أردت محررًا أصليًا صغيرًا بجانب وكيل برمجة تدفع له أو تشغّله أصلًا. انتظر إذا كانت سياسة أجهزتك تمنع البرامج غير الموقّعة من الناشر أو كنت تحتاج إلى توثيق لمعالجة البيانات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[lithe.top](https://lithe.top) — صفحة المنتج، 25 ديسمبر 2026.",
          "[مستودع Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) — ملف README والرخصة وNOTICE.",
          "[الإصدار desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — الملاحظات والتنزيلات.",
          "[وثائق إضافة Codex](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[وثائق إضافة Pi](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Zed](/ar/power-local-llm/zed-review)",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review)",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-zh.webp",
    "title": "Lithe IDE：版本说明称 Windows 安装包无签名",
    "seoTitle": "Lithe IDE：版本说明称 Windows 安装包无签名",
    "intro": "Lithe 是一款面向 macOS、Windows 和 Linux 的免费原生 IDE（Apache-2.0），在独立的工具窗口中显示 Claude Code、Codex 等编程代理。本评测依据 [lithe.top](https://lithe.top/zh/)、[代码仓库](https://github.com/1lck/Lithe-IDEA/blob/main/README.zh-CN.md)、版本说明和插件文档，查阅日期为2026年12月25日。PromptQuorum 未安装或测试 Lithe。",
    "metaDescription": "版本说明称，Lithe 的 Windows 安装包没有发行者签名，Mac 版仅做临时签名。本文介绍本地 AI 的接入方式、已知限制、许可证与隐私方面的注意事项，以及几款可选的替代编辑器。",
    "twitterDescription": "版本说明称，Lithe 的 Windows 安装包没有发行者签名，Mac 版仅做临时签名。本文介绍本地 AI 的接入方式、已知限制、许可证与隐私方面的注意事项，以及几款可选的替代编辑器。",
    "audience": "想找一款轻量原生 IDE 来审查 AI 写出的代码，并需要了解本地模型如何接入、安装包如何签名以及哪些内容缺少文档的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lithe 评测",
    "targetKeywords": [
      "Lithe 评测",
      "lithe ide",
      "lithe 编辑器",
      "lithe ollama",
      "lithe claude code",
      "lithe 安装包签名"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe（版本 0.8.39，2026年12月23日发布）是一款围绕你已在使用的编程代理打造的免费原生 IDE。** **请先留意下载文件：版本说明称，Windows 安装包没有发行者签名，macOS 版仅做临时签名。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Lithe 能使用本地模型吗？",
        "answer": "可以，但是间接接入。Codex 插件内置 Ollama 和 LM Studio 供应商，Pi 插件接受你自行填写的供应商地址。lithe.top 上没有提到这两种方式。",
        "bullets": [
          "语言服务器、构建工具和调试器以插件形式提供。",
          "每个代理 CLI 都需要你自行安装并登录。",
          "我们未在网站上找到隐私政策。"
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
        "label": "安装 Lithe 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Lithe 是什么",
        "anchor": "what-is-lithe"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地 AI：什么在哪里运行",
        "anchor": "local-ai"
      },
      {
        "label": "价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "限制与待确认事项",
        "anchor": "limits"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Lithe 是一款桌面代码编辑器，用于在代理编写部分代码时阅读、运行和审查项目。"
          },
          {
            "type": "plain-terms",
            "text": "它首先是编辑器：AI 来自你添加的命令行工具，代码发往何处取决于这些工具的设置。"
          }
        ],
        "items": [
          "价格与许可证：免费，Apache-2.0。",
          "平台：macOS 13 及以上（Apple Silicon 与 Intel）、Windows x64、Linux x64 与 arm64。",
          "架构：Rust 核心加 Go 界面，不使用 Electron。",
          "历史：仓库创建于2026年8月2日，我们看到的最新提交为2026年12月25日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "README 中的速度和内存数据是作者自己的测量结果，PromptQuorum 未复现。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Lithe 之前",
        "content": "**请只从项目的发布页或官网下载，并预期操作系统可能弹出警告。**",
        "items": [
          "签名：据 [0.8.39 版本说明](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)，若 macOS 拒绝打开应用，需按住 Control 点按并选择“打开”。",
          "停止提供的格式：[README](https://github.com/1lck/Lithe-IDEA/blob/main/README.zh-CN.md) 称 .deb 和 .rpm 包在 0.8.38 之后停止发布，Linux 改用安装脚本或 .tar.gz。",
          "功能变化：[版本说明](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)称 GitHub 插件不再提供 AI 生成的拉取请求描述，但 README 概览中仍列出该功能。",
          "许可证细节：[Rust 核心](https://github.com/Lithe-IDEA/Lithe-core-rust)位于单独仓库，根目录没有许可证文件，各 crate 清单声明为 Apache-2.0。",
          "如果想用更少的设置运行本地模型，可选择直接连接 Ollama 的编辑器，例如 [Zed](/zh/power-local-llm/zed-review)。"
        ],
        "note": "查阅日期：2026年12月25日。"
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "Lithe 是什么",
        "content": [
          "**Lithe 是一款插件化 IDE，项目声称目标是帮助你理解、运行、调试和审查 AI 写出的代码。** 项目说明称主程序包含编辑器、全项目搜索、Git 差异、提交和 worktree。",
          "[插件商店](https://github.com/Lithe-IDEA/Lithe-store)列出了 Java、Go、Python、Rust、C/C++、TypeScript 等语言扩展，以及 Claude Code、Codex、Pi 和 Antigravity 的代理插件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**版本 0.8.39 在 Mac 和 Windows 上直接下载，在 Linux 上通过脚本安装。**",
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "Mac（Apple Silicon）",
            "下载": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "系统": "Mac（Intel）",
            "下载": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "系统": "Windows x64",
            "下载": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "系统": "Linux x64 / arm64",
            "下载": "[安装脚本](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "系统": "官网",
            "下载": "[lithe.top](https://lithe.top/zh/)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "系统": "隐私政策",
            "下载": "未找到"
          }
        ],
        "note": "每个发布文件都附带 SHA-256 文件。Mac 用户也可按 README 通过 Homebrew 安装。"
      },
      "localAi": {
        "id": "local-ai",
        "title": "本地 AI：什么在哪里运行",
        "content": "**IDE 运行在你的电脑上，模型则运行在代理 CLI 所指向的地方。**",
        "items": [
          "**经由 Codex。**[Codex 插件](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)显示内置的 Ollama（端口 11434）和 LM Studio（端口 1234）供应商。插件文档称 Codex 只支持 Responses 协议，因此本地服务器必须支持它。",
          "**经由 Pi。**[Pi 插件](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)允许用自己的地址添加自定义供应商，例如 OpenAI Chat Completions 格式。",
          "**云端情形。**如果 CLI 登录了托管模型，它会把你的指令和读取的代码发送给该服务商。",
          "**未经验证。**我们没有运行任何一种方式。直接生成提交信息和行内编辑的功能读取 Codex 或 Claude 的配置，并要求其中有密钥。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": "**Lithe 本身免费，以 Apache-2.0 发布。** 官网称模型费用由你与服务商结算，因此代理订阅或 API 密钥的费用由该公司收取，而不是 Lithe。"
      },
      "limits": {
        "id": "limits",
        "title": "限制与待确认事项",
        "items": [
          "**遥测。**README 中未找到相关说明。",
          "**硬件要求。**未公布内存或显卡的最低要求。",
          "**插件。**插件会向编辑器加入代码，请查看各自申请的权限。",
          "**成熟度。**几天就发布一个新版本，行为可能随之改变。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "已经在用 Claude Code 或 Codex、希望单独查看差异的开发者。",
          "觉得基于 Electron 的编辑器太重的人。",
          "不适合要求安装包签名或书面隐私政策（我们未找到）的团队。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "更适合的情况"
        ],
        "rows": [
          {
            "工具": "[Zed](/zh/power-local-llm/zed-review)",
            "更适合的情况": "需要能直接连接 Ollama 或 LM Studio 的原生编辑器"
          },
          {
            "工具": "[Cursor](/zh/power-local-llm/cursor-local-mode-review)",
            "更适合的情况": "需要以 AI 为中心的编辑器且接受云端模型"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "更适合的情况": "更喜欢终端里的编程代理"
          }
        ],
        "note": "以上工具均未与 Lithe 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Lithe 自带 AI 模型吗？",
            "a": "项目未描述任何模型下载。代理窗口驱动的是另行安装的命令行工具。"
          },
          {
            "q": "Lithe 如何更新？",
            "a": "README 称 0.8.1 起支持增量自动更新，Homebrew 用户也可用 brew 升级。"
          },
          {
            "q": "Lithe 与 JetBrains 有关系吗？",
            "a": "没有。[NOTICE 文件](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE)声明它与 JetBrains 和 OpenIDEA 无关联。"
          },
          {
            "q": "能用于远程项目吗？",
            "a": "仓库中有远程开发代码，也有相关的未解决问题报告；我们没有测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在已付费或自行运行的编程代理旁放一个小巧的原生编辑器，Lithe 值得一试。如果你的设备策略禁止无发行者签名的软件，或你需要书面的数据处理说明，建议暂缓。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[lithe.top](https://lithe.top/zh/) — 产品页面，2026年12月25日查阅。",
          "[Lithe-IDEA 仓库](https://github.com/1lck/Lithe-IDEA/blob/main/README.zh-CN.md) — README、许可证与 NOTICE。",
          "[版本 desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — 说明与下载。",
          "[Codex 插件文档](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Pi 插件文档](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Zed 评测](/zh/power-local-llm/zed-review)",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review)",
          "[本地 AI 软件目录](/zh/directory)"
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
    "theme": "Coding Assistants",
    "heroImage": "/images/lithe-review-hero-ko.webp",
    "title": "Lithe IDE: 릴리스 노트상 Windows 설치 파일 무서명",
    "seoTitle": "Lithe IDE: 릴리스 노트상 Windows 설치 파일 무서명",
    "intro": "Lithe는 Claude Code, Codex 같은 코딩 에이전트를 전용 도구 창에 표시하는 macOS·Windows·Linux용 무료 네이티브 IDE(Apache-2.0)입니다. 이 리뷰는 2026년 12월 25일에 확인한 [lithe.top](https://lithe.top), [저장소](https://github.com/1lck/Lithe-IDEA), 릴리스 노트, 플러그인 문서를 근거로 합니다. PromptQuorum은 Lithe를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "릴리스 노트에 따르면 Lithe의 Windows 설치 파일은 게시자 서명이 없고 Mac 앱은 임시 서명뿐입니다. 로컬 AI 연결 방법과 주의할 점을 정리했습니다.",
    "twitterDescription": "릴리스 노트에 따르면 Lithe의 Windows 설치 파일은 게시자 서명이 없고 Mac 앱은 임시 서명뿐입니다. 로컬 AI 연결 방법과 주의할 점을 정리했습니다.",
    "audience": "AI가 작성한 코드를 검토할 가벼운 네이티브 IDE를 찾고, 로컬 모델 연결 방법과 설치 파일의 서명 상태, 문서화되지 않은 부분을 알고 싶은 개발자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lithe 리뷰",
    "targetKeywords": [
      "Lithe 리뷰",
      "lithe ide",
      "lithe 편집기",
      "lithe ollama",
      "lithe claude code",
      "lithe 설치 파일 서명"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Lithe(버전 0.8.39, 2026년 12월 23일 출시)는 이미 사용 중인 코딩 에이전트를 중심으로 만든 무료 네이티브 IDE입니다.** **먼저 내려받는 파일을 확인하십시오. 릴리스 노트에 따르면 Windows 설치 파일에는 게시자 서명이 없고 macOS 앱은 임시(ad hoc) 서명만 되어 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Lithe에서 로컬 모델을 사용할 수 있습니까?",
        "answer": "간접적으로 가능합니다. Codex 플러그인에는 Ollama와 LM Studio 제공자가 내장되어 있고, Pi 플러그인은 직접 입력한 제공자 주소를 받습니다. lithe.top에는 두 방식 모두 언급되어 있지 않습니다.",
        "bullets": [
          "언어 서버, 빌드 도구, 디버거는 플러그인으로 추가됩니다.",
          "각 에이전트 CLI는 직접 설치하고 로그인해야 합니다.",
          "웹사이트에서 개인정보처리방침을 찾지 못했습니다."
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
        "label": "Lithe를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Lithe란 무엇입니까",
        "anchor": "what-is-lithe"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬 AI: 어디에서 무엇이 실행됩니까",
        "anchor": "local-ai"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "한계와 남은 질문",
        "anchor": "limits"
      },
      {
        "label": "어떤 사용자에게 맞습니까",
        "anchor": "who-should-use"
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
            "text": "Lithe는 에이전트가 코드 일부를 작성하는 동안 프로젝트를 읽고 실행하고 검토하는 데스크톱 코드 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "무엇보다 편집기입니다. AI는 직접 추가하는 명령줄 도구에서 오므로, 코드가 어디로 가는지는 그 설정에 달려 있습니다."
          }
        ],
        "items": [
          "가격과 라이선스: 무료, Apache-2.0.",
          "플랫폼: macOS 13 이상(Apple Silicon 및 Intel), Windows x64, Linux x64 및 arm64.",
          "구성: Rust 코어와 Go 화면으로 만들었고 Electron을 쓰지 않습니다.",
          "연혁: 저장소는 2026년 8월 2일에 생성되었고, 확인한 최신 커밋은 2026년 12월 25일입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "README의 속도·메모리 수치는 개발자가 직접 측정한 값이며 PromptQuorum은 재현하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lithe를 설치하기 전에",
        "content": "**프로젝트의 릴리스 페이지나 웹사이트에서만 설치하고, 운영체제 경고가 뜰 수 있다고 예상하십시오.**",
        "items": [
          "서명: [0.8.39 릴리스 노트](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)에 따르면 macOS가 앱 열기를 거부하면 Control 키를 누른 채 클릭하고 “열기”를 선택해야 합니다.",
          "중단된 패키지: [README](https://github.com/1lck/Lithe-IDEA)에 따르면 .deb와 .rpm 파일은 0.8.38 이후 제공되지 않으며, Linux는 설치 스크립트나 .tar.gz를 사용합니다.",
          "바뀐 기능: [릴리스 노트](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39)는 GitHub 플러그인이 더 이상 AI 풀 리퀘스트 설명을 제공하지 않는다고 하지만, README 개요에는 아직 남아 있습니다.",
          "라이선스 세부: [Rust 코어](https://github.com/Lithe-IDEA/Lithe-core-rust)는 별도 저장소이며 최상위에 라이선스 파일이 없습니다. 크레이트 매니페스트에는 Apache-2.0으로 표기되어 있습니다.",
          "설정을 덜 하고 로컬 모델을 쓰고 싶다면 [Zed](/ko/power-local-llm/zed-review)처럼 Ollama에 직접 연결하는 편집기가 더 낫습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-lithe",
        "title": "Lithe란 무엇입니까",
        "content": [
          "**Lithe는 플러그인 기반 IDE로, AI가 작성한 코드를 이해하고 실행·디버그·검토하도록 돕는 것을 목표로 내세웁니다.** 기본 앱에는 편집기, 프로젝트 전체 검색, Git 차이 보기, 커밋, worktree가 있다고 설명합니다.",
          "[플러그인 스토어](https://github.com/Lithe-IDEA/Lithe-store)에는 Java, Go, Python, Rust, C/C++, TypeScript 등의 확장과 Claude Code, Codex, Pi, Antigravity 에이전트 플러그인이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**버전 0.8.39는 Mac과 Windows에서는 직접 내려받고 Linux에서는 스크립트로 설치합니다.**",
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "Mac(Apple Silicon)",
            "다운로드": "[lithe-0.8.39-darwin-arm64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-arm64.dmg)"
          },
          {
            "시스템": "Mac(Intel)",
            "다운로드": "[lithe-0.8.39-darwin-amd64.dmg](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-darwin-amd64.dmg)"
          },
          {
            "시스템": "Windows x64",
            "다운로드": "[lithe-0.8.39-windows-amd64-setup.exe](https://github.com/1lck/Lithe-IDEA/releases/download/desktop-v0.8.39/lithe-0.8.39-windows-amd64-setup.exe)"
          },
          {
            "시스템": "Linux x64 / arm64",
            "다운로드": "[설치 스크립트](https://github.com/1lck/Lithe-IDEA/blob/main/scripts/install/linux.sh)"
          },
          {
            "시스템": "공식 웹사이트",
            "다운로드": "[lithe.top](https://lithe.top)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA)"
          },
          {
            "시스템": "개인정보처리방침",
            "다운로드": "찾지 못함"
          }
        ],
        "note": "각 릴리스 파일에는 SHA-256 파일이 함께 제공됩니다. Mac에서는 README에 Homebrew 설치 방법도 나와 있습니다."
      },
      "localAi": {
        "id": "local-ai",
        "title": "로컬 AI: 어디에서 무엇이 실행됩니까",
        "content": "**IDE는 사용자의 컴퓨터에서 실행되고, 모델은 에이전트 CLI가 가리키는 곳에서 실행됩니다.**",
        "items": [
          "**Codex 경로.** [Codex 플러그인](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)에는 Ollama(포트 11434)와 LM Studio(포트 1234) 제공자가 내장되어 표시됩니다. 문서에 따르면 Codex는 Responses 프로토콜만 지원하므로 로컬 서버도 이를 지원해야 합니다.",
          "**Pi 경로.** [Pi 플러그인](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)에서는 OpenAI Chat Completions 형식 등으로 직접 주소를 넣어 제공자를 추가할 수 있습니다.",
          "**클라우드인 경우.** CLI가 호스팅 모델에 로그인되어 있으면 지시와 읽은 코드를 해당 업체로 보냅니다.",
          "**미확인.** 두 경로 모두 실행해 보지 않았습니다. 커밋 메시지와 인라인 편집 기능은 Codex 또는 Claude 설정을 읽으며 그 안의 키를 전제로 합니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": "**Lithe 자체는 무료이며 Apache-2.0으로 공개되어 있습니다.** 웹사이트는 모델 비용은 사용자와 제공업체 사이의 문제라고 밝히므로, 에이전트 구독이나 API 키 요금은 Lithe가 아닌 해당 업체가 청구합니다."
      },
      "limits": {
        "id": "limits",
        "title": "한계와 남은 질문",
        "items": [
          "**원격 측정.** README에서 관련 설명을 찾지 못했습니다.",
          "**하드웨어.** 최소 RAM이나 그래픽 요구 사항이 공개되어 있지 않습니다.",
          "**플러그인.** 편집기에 코드를 추가하므로 각 플러그인이 요청하는 권한을 확인하십시오.",
          "**성숙도.** 며칠 간격으로 새 버전이 나와 동작이 달라질 수 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "어떤 사용자에게 맞습니까",
        "items": [
          "Claude Code나 Codex를 이미 쓰면서 변경 사항을 읽을 별도 공간이 필요한 개발자.",
          "Electron 기반 편집기가 무겁다고 느끼는 사용자.",
          "서명된 설치 파일이나 문서화된 개인정보처리방침(찾지 못했습니다)이 필수인 팀에는 맞지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "더 나은 경우"
        ],
        "rows": [
          {
            "도구": "[Zed](/ko/power-local-llm/zed-review)",
            "더 나은 경우": "Ollama나 LM Studio에 직접 연결하는 네이티브 편집기를 원할 때"
          },
          {
            "도구": "[Cursor](/ko/power-local-llm/cursor-local-mode-review)",
            "더 나은 경우": "AI 중심 편집기를 원하고 클라우드 모델을 받아들일 때"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "더 나은 경우": "터미널용 코딩 에이전트를 선호할 때"
          }
        ],
        "note": "어느 것도 Lithe와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lithe에 AI 모델이 포함되어 있습니까?",
            "a": "모델 다운로드는 설명되어 있지 않습니다. 에이전트 창은 따로 설치한 명령줄 도구를 구동합니다."
          },
          {
            "q": "Lithe는 어떻게 업데이트합니까?",
            "a": "README에 따르면 0.8.1부터 증분 자동 업데이트를 지원하며, Homebrew 사용자는 brew로도 업그레이드할 수 있습니다."
          },
          {
            "q": "JetBrains와 관련이 있습니까?",
            "a": "없습니다. [NOTICE 파일](https://github.com/1lck/Lithe-IDEA/blob/main/NOTICE)은 JetBrains 및 OpenIDEA와 무관하다고 밝힙니다."
          },
          {
            "q": "원격 프로젝트에서도 작동합니까?",
            "a": "저장소에 원격 개발 코드와 관련 미해결 이슈가 있습니다. 직접 시험하지는 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "이미 비용을 내거나 직접 운영하는 코딩 에이전트 옆에 작은 네이티브 편집기를 두고 싶다면 시도해 볼 만합니다. 게시자 서명이 없는 소프트웨어가 차단되는 환경이거나 데이터 처리 문서가 필요하다면 기다리는 편이 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[lithe.top](https://lithe.top) — 제품 페이지, 2026년 12월 25일 확인.",
          "[Lithe-IDEA 저장소](https://github.com/1lck/Lithe-IDEA) — README, 라이선스, NOTICE.",
          "[릴리스 desktop-v0.8.39](https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39) — 노트와 다운로드.",
          "[Codex 플러그인 문서](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/codex/README.md)",
          "[Pi 플러그인 문서](https://github.com/Lithe-IDEA/lithe-ai-plugins/blob/main/plugins/pi/README.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Zed 리뷰](/ko/power-local-llm/zed-review)",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
