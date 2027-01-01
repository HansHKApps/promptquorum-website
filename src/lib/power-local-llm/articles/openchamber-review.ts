// OpenChamber Review (openchamber/openchamber)
// Slug: openchamber-review
// Sources read 2026-12-25, no hands-on testing: openchamber.dev (home, privacy policy dated 2026-12-09, enterprise), GitHub README, SECURITY.md,
// docs (providers, security, classification-providers, mobile, private-relay), security advisories, release v2.12.0, open issues, org profile.
// No impressum page (/impressum serves the home page); privacy policy names no country. Free, MIT: no prices to localise. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://openchamber.dev",
    "nugget": {
      "angle": "one task, up to five models",
      "fact": "Multi-run gives the same task to up to five models, each in its own session and optionally its own worktree, and Fusion combines the strongest parts, per the project README.",
      "sourceUrl": "https://github.com/openchamber/openchamber#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "OpenChamber Review: One Coding Task, Up to Five Models",
    "seoTitle": "OpenChamber Review: One Coding Task, Up to Five Models",
    "intro": "[OpenChamber](https://openchamber.dev) is an open-source (MIT) workspace for running coding agents on your own computer or server; it builds on OpenCode and is not affiliated with the OpenCode team. Version 2.12.1 was released on December 26, 2026.",
    "metaDescription": "OpenChamber is a free workspace for coding agents: run one task on up to five models and compare results. Installers, Ollama setup, safety and limits.",
    "twitterDescription": "OpenChamber is a free workspace for coding agents: run one task on up to five models and compare results. Installers, Ollama setup, safety and limits.",
    "audience": "Developers who want a desktop or browser workspace for coding agents and need to know the security history, the local model setup and what the app sends home.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchamber review",
    "targetKeywords": [
      "openchamber review",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber security",
      "openchamber download",
      "openchamber desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChamber lets you give one coding task to up to five models at once, then compare or combine what each one built, according to the project.** It is free and MIT-licensed. Use version 2.12.1 or later and set a UI password, because signing in gives the access of the user running the app.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try OpenChamber?",
        "answer": "Because Multi-run gives one task to up to five models, each in its own session and optionally its own worktree, so you can pick the best result. It also works with a local model through a custom Ollama or OpenAI-compatible provider, per the [provider guide](https://docs.openchamber.dev/providers/).",
        "bullets": [
          "Desktop installers for macOS, Windows and Linux bundle the OpenCode command-line tool.",
          "Also available as a web app, VS Code extension, CLI and Docker image.",
          "Free and MIT-licensed, with no OpenChamber account.",
          "Phone apps are still pre-release: TestFlight for iOS, a nightly APK for Android."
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
        "label": "Before You Install OpenChamber",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenChamber?",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up OpenChamber",
        "anchor": "setup"
      },
      {
        "label": "Documented Features",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenChamber is a free, open-source app that gives coding agents a graphical workspace on desktop, browser and editor."
          },
          {
            "type": "plain-terms",
            "text": "You open a project, ask an agent to change it, review the changes line by line and pick the work up from another device."
          }
        ],
        "items": [
          "Multi-run gives one task to up to five models so you can compare results.",
          "Scheduled tasks and session goals let agents keep working after you close the window.",
          "Private Relay connects a phone without opening ports and is described as end-to-end encrypted.",
          "Claude Code users can connect their local CLI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, documentation, README, privacy policy and security advisories; OpenChamber was not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenChamber",
        "content": "**Check the version, the password and the model provider before you point it at real code.**",
        "items": [
          "Security: the [security advisories](https://github.com/openchamber/openchamber/security/advisories) include three rated critical that affect versions before 2.10.2, [one of which](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) let a web page run shell commands on a server without a password. A later low-rated one is fixed in 2.12.1.",
          "Known problem: an open user report describes a Windows process that disappears while agents run. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "Be careful: agents get a shell and your files. The security policy says signing in gives the same access as the user running the app.",
          "Alternatives: [OpenCode](/power-local-llm/opencode-review) for a terminal agent, [Codeg](/power-local-llm/codeg-review) to run several different agents, [CloudCLI](/power-local-llm/cloud-cli-review) for a web front end to existing CLIs."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "What Is OpenChamber?",
        "content": [
          "**OpenChamber is an interface and workflow layer around the OpenCode agent engine.** The maker says it is built by a small team.",
          "It adds diff review, a preview pane for the app you are building, GitHub issue and pull request context, worktrees, scheduled tasks and usage tracking across projects. An optional small decision model called Jev sorts prompts or judges commands; the documentation says it is off until you turn it on."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Installers are on GitHub Releases, and package managers cover macOS and Windows.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Desktop",
            "How to get it": "[Download from GitHub Releases](https://github.com/openchamber/openchamber/releases/latest): DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "Option": "Homebrew / winget",
            "How to get it": "`brew install --cask openchamber` or `winget install OpenChamber.OpenChamber`"
          },
          {
            "Option": "VS Code",
            "How to get it": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "Option": "iOS beta",
            "How to get it": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "Option": "Docker",
            "How to get it": "`ghcr.io/openchamber/openchamber`, needs a UI password"
          },
          {
            "Option": "Website",
            "How to get it": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "Option": "Latest release",
            "How to get it": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), December 26, 2026"
          },
          {
            "Option": "Price",
            "How to get it": "Free, MIT licence; donations via Patreon"
          }
        ],
        "note": "The CLI and web version need Node.js 24.14 or newer; the desktop app needs no terminal."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**What you need depends on the way you run it, and above all on a model provider.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "What the sources say": "macOS (Apple Silicon and Intel), Windows and Linux (x64 and ARM64 builds)"
          },
          {
            "Item": "CLI / web",
            "What the sources say": "Node.js 24.14 or newer"
          },
          {
            "Item": "Model",
            "What the sources say": "At least one connected provider, local or cloud"
          },
          {
            "Item": "RAM or GPU minimum",
            "What the sources say": "Not stated by OpenChamber; a local model has its own needs"
          }
        ],
        "note": "Custom providers show as fully connected only with an API key or an environment variable reference, even for a local server."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenChamber",
        "numberedItems": [
          "**Install** the desktop app from GitHub Releases, with `brew install --cask openchamber` or `winget install OpenChamber.OpenChamber`. The CLI and web version need Node.js 24.14 or newer.",
          "**Set a UI password** if anything beyond your own machine can reach it: `openchamber --ui-password <password>`.",
          "**Connect a provider.** Pick one, or choose Custom provider for Ollama or another OpenAI-compatible server and enter an API key or `{env:VAR_NAME}`.",
          "**Open a project** and give the agent a task.",
          "**Review the changes** line by line, and try Multi-run on the same task.",
          "**Pair your phone** with the one-time QR code through Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Documented Features",
        "content": [
          "**More features the project documents.**"
        ],
        "items": [
          "**Leads.** One agent directs others and checks their work.",
          "**Fusion.** Combines the strongest parts of several runs into a new session.",
          "**Changes Walkthrough.** A guided tour through a large diff.",
          "**MCP.** Model Context Protocol servers can be connected.",
          "**Enterprise mode.** A policy file limits conversation content to the providers you configured."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Trace a bug.** Ask the agent to find it, then review the proposed fix line by line.",
          "**Compare models.** Send one task to up to five models with Multi-run, or combine them with Fusion.",
          "**Delegate to a Lead.** One agent directs others, for example to reproduce a failure and fix it.",
          "**Schedule work.** Run a prompt once, daily, weekly or on a cron schedule.",
          "**Manage a server.** `openchamber status`, `openchamber logs` and `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the privacy policy, projects, chats, settings and API keys stay on your computer, and there are no OpenChamber accounts.** The app regularly checks for updates and sends its version, operating system, processor type, kind of app and a random installation ID; you can stop sending the ID under Settings, General, Privacy.",
          "What you type goes to the model providers you connect, so only a local provider keeps prompts on your hardware. Jev, when enabled, sends text to the [classification provider](https://docs.openchamber.dev/classification-providers/) you pick."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running an older Node.js.** The CLI needs 24.14 or newer.",
          "**Adding a local server without a key.** The provider guide says models may appear while chat calls fail.",
          "**Using `--lan` on an untrusted network.** The README says to use it only on a trusted one, with a UI password.",
          "**Running the AppImage without FUSE.** It needs `libfuse.so.2`; use the .deb or .rpm instead.",
          "**Testing the tunnel first.** The troubleshooting guide says to open `http://localhost:3000` directly before testing tunnel links."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers already using OpenCode** who want a visual workspace and remote access.",
          "**Teams that compare models** on the same task before choosing a change.",
          "**Not for** people who will not keep it updated: the advisory history makes updates matter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "The agent engine itself, terminal first"
          },
          {
            "App": "[Codeg](/power-local-llm/codeg-review)",
            "Platforms": "Desktop, mobile, server",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Runs Claude Code, Codex, OpenCode and others side by side"
          },
          {
            "App": "[CloudCLI](/power-local-llm/cloud-cli-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / AGPL 3.0",
            "Key difference": "Web and desktop UI for existing agent CLIs, with a paid hosted option"
          }
        ],
        "note": "Check current terms on each project’s page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenChamber safe to use?",
            "a": "It is reasonable to use if you keep it current and protect it: use 2.12.1 or later, which includes the fixes for the published advisories, set a UI password and treat signing in like remote access to your computer."
          },
          {
            "q": "Is OpenChamber made by the OpenCode team?",
            "a": "No. The project states that it is independent and not affiliated with the OpenCode team."
          },
          {
            "q": "Do I need to install OpenCode separately?",
            "a": "Not for the desktop, CLI or web versions, which bundle it. The VS Code extension uses an OpenCode CLI you install yourself."
          },
          {
            "q": "Can I use it from my phone?",
            "a": "Yes, in a browser or as an installable web app; native iOS and Android builds are pre-release."
          },
          {
            "q": "Is there a paid plan?",
            "a": "No paid plan was found on the pages read; the project asks for voluntary support."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenChamber suits developers who want a graphical, multi-device workspace around OpenCode and will keep it current. Its long advisory list shows active security handling and also how much access the tool holds; treat it like remote access to your computer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — product pages.",
          "[README](https://github.com/openchamber/openchamber#readme) — surfaces, install methods.",
          "[Privacy policy](https://openchamber.dev/privacy/) — data sent, last updated December 9, 2026.",
          "[Security advisories](https://github.com/openchamber/openchamber/security/advisories) — affected and fixed versions.",
          "[Security documentation](https://docs.openchamber.dev/security/) — passwords, enterprise mode.",
          "[Provider guide](https://docs.openchamber.dev/providers/) — Ollama and custom endpoints.",
          "[Release 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — release date and installers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[opencode Review](/power-local-llm/opencode-review) — the engine under OpenChamber.",
          "[Codeg Review](/power-local-llm/codeg-review) — several coding agents in one workspace.",
          "[CloudCLI Review](/power-local-llm/cloud-cli-review) — a web front end for agent CLIs.",
          "[Local AI Software Directory](/directory) — more tools for local AI."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "OpenChamber Review: One Coding Task, Up to Five Models",
      "description": "OpenChamber is a free workspace for coding agents: run one task on up to five models and compare results. Installers, Ollama setup, safety and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/openchamber-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "OpenChamber"
        },
        {
          "@type": "Thing",
          "name": "OpenCode"
        },
        {
          "@type": "Thing",
          "name": "Coding agents"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openchamber-review"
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
          "name": "OpenChamber Review",
          "item": "https://www.promptquorum.com/power-local-llm/openchamber-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "OpenChamber Review: eine Aufgabe, bis zu fünf Modelle",
    "seoTitle": "OpenChamber Review: eine Aufgabe, bis zu fünf Modelle",
    "intro": "[OpenChamber](https://openchamber.dev) ist ein quelloffener (MIT) Arbeitsplatz für Coding-Agenten auf Ihrem eigenen Rechner oder Server; er baut auf OpenCode auf und ist nicht mit dem OpenCode-Team verbunden. Version 2.12.1 erschien am 26. Dezember 2026.",
    "metaDescription": "OpenChamber ist ein freier Arbeitsplatz für Coding-Agenten: eine Aufgabe an bis zu fünf Modelle, Ergebnisse vergleichen. Installer, Ollama, Sicherheit.",
    "twitterDescription": "OpenChamber ist ein freier Arbeitsplatz für Coding-Agenten: eine Aufgabe an bis zu fünf Modelle, Ergebnisse vergleichen. Installer, Ollama, Sicherheit.",
    "audience": "Entwickler, die eine Desktop- oder Browser-Oberfläche für Coding-Agenten suchen und Sicherheitshistorie, lokale Modelle und übertragene Daten kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchamber review",
    "targetKeywords": [
      "openchamber review",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber sicherheit",
      "openchamber download",
      "openchamber desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit OpenChamber geben Sie laut Projekt eine Programmieraufgabe an bis zu fünf Modelle gleichzeitig und vergleichen oder kombinieren die Ergebnisse.** Es ist kostenlos und MIT-lizenziert. Nutzen Sie Version 2.12.1 oder neuer und setzen Sie ein UI-Passwort, denn eine Anmeldung gibt die Rechte des Benutzers, unter dem die App läuft.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum OpenChamber ausprobieren?",
        "answer": "Weil Multi-run eine Aufgabe an bis zu fünf Modelle gibt, jedes in eigener Sitzung und optional eigenem Worktree, sodass Sie das beste Ergebnis wählen. Laut [Provider-Anleitung](https://docs.openchamber.dev/providers/) funktioniert auch ein lokales Modell über einen eigenen Ollama- oder OpenAI-kompatiblen Anbieter.",
        "bullets": [
          "Die Desktop-Installer für macOS, Windows und Linux enthalten das OpenCode-Kommandozeilenwerkzeug.",
          "Außerdem als Web-App, VS-Code-Erweiterung, CLI und Docker-Image.",
          "Kostenlos unter MIT-Lizenz, ohne OpenChamber-Konto.",
          "Die Handy-Apps sind Vorabversionen: TestFlight für iOS, ein Nightly-APK für Android."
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
        "label": "Bevor Sie OpenChamber installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenChamber?",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "OpenChamber einrichten",
        "anchor": "setup"
      },
      {
        "label": "Dokumentierte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen es geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "OpenChamber ist eine kostenlose, quelloffene App, die Coding-Agenten eine grafische Arbeitsumgebung für Desktop, Browser und Editor gibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen ein Projekt, lassen einen Agenten Änderungen machen, prüfen sie Zeile für Zeile und arbeiten auf einem anderen Gerät weiter."
          }
        ],
        "items": [
          "Multi-run gibt eine Aufgabe an bis zu fünf Modelle, damit Sie Ergebnisse vergleichen.",
          "Geplante Aufgaben und Sitzungsziele lassen Agenten weiterarbeiten, wenn Sie das Fenster schließen.",
          "Private Relay verbindet ein Telefon ohne Portfreigabe und wird als Ende-zu-Ende-verschlüsselt beschrieben.",
          "Nutzer von Claude Code können ihre lokale CLI anbinden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation, README, Datenschutzerklärung und Sicherheitshinweise; OpenChamber wurde nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenChamber installieren",
        "content": "**Prüfen Sie Version, Passwort und Modellanbieter, bevor Sie echten Code damit bearbeiten.**",
        "items": [
          "Sicherheit: Unter den [Sicherheitshinweisen](https://github.com/openchamber/openchamber/security/advisories) sind drei als kritisch eingestufte, die Versionen vor 2.10.2 betreffen; [einer davon](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) erlaubte einer Webseite, auf einem Server ohne Passwort Shell-Befehle auszuführen. Ein späterer mit niedriger Einstufung ist in 2.12.1 behoben.",
          "Bekanntes Problem: Ein offener Nutzerbericht beschreibt einen Windows-Prozess, der während laufender Agenten verschwindet. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "Vorsicht: Agenten erhalten eine Shell und Ihre Dateien. Laut Sicherheitsrichtlinie gibt die Anmeldung denselben Zugriff wie der Benutzer, der die App ausführt.",
          "Alternativen: [OpenCode](/de/power-local-llm/opencode-review) als Terminal-Agent, [Codeg](/de/power-local-llm/codeg-review) für mehrere verschiedene Agenten, [CloudCLI](/de/power-local-llm/cloud-cli-review) als Web-Oberfläche für vorhandene CLIs."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "Was ist OpenChamber?",
        "content": [
          "**OpenChamber ist eine Oberfläche und Arbeitsschicht um die Agenten-Engine OpenCode.** Laut Hersteller entwickelt sie ein kleines Team.",
          "Sie ergänzt Diff-Prüfung, eine Vorschau für die App, an der Sie bauen, Kontext aus GitHub-Issues und Pull Requests, Worktrees, geplante Aufgaben und eine Nutzungsübersicht. Ein optionales kleines Entscheidungsmodell namens Jev sortiert Prompts oder bewertet Befehle; laut Dokumentation ist es aus, bis Sie es einschalten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Installer liegen auf GitHub Releases, für macOS und Windows gibt es auch Paketmanager.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Desktop",
            "So erhalten Sie es": "[Download über GitHub Releases](https://github.com/openchamber/openchamber/releases/latest): DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "Option": "Homebrew / winget",
            "So erhalten Sie es": "`brew install --cask openchamber` oder `winget install OpenChamber.OpenChamber`"
          },
          {
            "Option": "VS Code",
            "So erhalten Sie es": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "Option": "iOS-Beta",
            "So erhalten Sie es": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "Option": "Docker",
            "So erhalten Sie es": "`ghcr.io/openchamber/openchamber`, braucht ein UI-Passwort"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "Option": "Neueste Version",
            "So erhalten Sie es": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), 26. Dezember 2026"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, MIT-Lizenz; Spenden über Patreon"
          }
        ],
        "note": "CLI und Web-Version brauchen Node.js 24.14 oder neuer; die Desktop-App braucht kein Terminal."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**Die Voraussetzungen hängen von der Betriebsart ab und vor allem von einem Modellanbieter.**"
        ],
        "columns": [
          "Punkt",
          "Laut den Quellen"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Laut den Quellen": "macOS (Apple Silicon und Intel), Windows und Linux (x64- und ARM64-Builds)"
          },
          {
            "Punkt": "CLI / Web",
            "Laut den Quellen": "Node.js 24.14 oder neuer"
          },
          {
            "Punkt": "Modell",
            "Laut den Quellen": "Mindestens ein verbundener Anbieter, lokal oder Cloud"
          },
          {
            "Punkt": "Mindest-RAM oder GPU",
            "Laut den Quellen": "Von OpenChamber nicht angegeben; ein lokales Modell hat eigene Anforderungen"
          }
        ],
        "note": "Eigene Anbieter gelten erst mit API-Schlüssel oder Verweis auf eine Umgebungsvariable als vollständig verbunden, auch bei einem lokalen Server."
      },
      "setup": {
        "id": "setup",
        "title": "OpenChamber einrichten",
        "numberedItems": [
          "**Installieren:** Desktop-App aus den GitHub Releases, per `brew install --cask openchamber` oder `winget install OpenChamber.OpenChamber`. CLI und Web-Version brauchen Node.js 24.14 oder neuer.",
          "**UI-Passwort setzen,** wenn mehr als der eigene Rechner zugreifen kann: `openchamber --ui-password <password>`.",
          "**Anbieter verbinden.** Einen wählen oder „Custom provider“ für Ollama bzw. einen OpenAI-kompatiblen Server und API-Schlüssel oder `{env:VAR_NAME}` eintragen.",
          "**Projekt öffnen** und dem Agenten eine Aufgabe geben.",
          "**Änderungen zeilenweise prüfen** und Multi-run für dieselbe Aufgabe ausprobieren.",
          "**Smartphone koppeln** mit dem einmaligen QR-Code über Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Dokumentierte Funktionen",
        "content": [
          "**Weitere Funktionen laut Projektdokumentation.**"
        ],
        "items": [
          "**Leads.** Ein Agent leitet andere an und prüft ihre Arbeit.",
          "**Fusion.** Fügt die stärksten Teile mehrerer Läufe in einer neuen Sitzung zusammen.",
          "**Changes Walkthrough.** Eine geführte Tour durch ein großes Diff.",
          "**MCP.** Server für das Model Context Protocol lassen sich anbinden.",
          "**Enterprise-Modus.** Eine Richtliniendatei beschränkt Gesprächsinhalte auf die konfigurierten Anbieter."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Fehler suchen.** Den Agenten den Fehler finden lassen und die Korrektur zeilenweise prüfen.",
          "**Modelle vergleichen.** Eine Aufgabe mit Multi-run an bis zu fünf Modelle geben oder mit Fusion kombinieren.",
          "**An einen Lead delegieren.** Ein Agent leitet andere an, etwa um einen Fehler nachzustellen und zu beheben.",
          "**Arbeit planen.** Einen Prompt einmalig, täglich, wöchentlich oder per Cron ausführen.",
          "**Server verwalten.** `openchamber status`, `openchamber logs` und `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung bleiben Projekte, Chats, Einstellungen und API-Schlüssel auf Ihrem Rechner, und es gibt keine OpenChamber-Konten.** Die App sucht regelmäßig nach Updates und sendet dabei Version, Betriebssystem, Prozessortyp, App-Art und eine zufällige Installations-ID; das Senden der ID schalten Sie unter Settings, General, Privacy ab.",
          "Ihre Eingaben gehen an die verbundenen Modellanbieter; nur ein lokaler Anbieter behält Prompts auf Ihrer Hardware. Ist Jev aktiviert, sendet es Text an den gewählten [Klassifizierungsanbieter](https://docs.openchamber.dev/classification-providers/)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Älteres Node.js verwenden.** Die CLI braucht 24.14 oder neuer.",
          "**Lokalen Server ohne Schlüssel anlegen.** Laut Anleitung erscheinen Modelle, Chat-Aufrufe schlagen aber fehl.",
          "**`--lan` in unsicheren Netzen nutzen.** Laut README nur im vertrauenswürdigen Netz und mit UI-Passwort.",
          "**AppImage ohne FUSE starten.** Es braucht `libfuse.so.2`; sonst .deb oder .rpm nehmen.",
          "**Zuerst den Tunnel testen.** Laut Fehlerhilfe vorher `http://localhost:3000` direkt öffnen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es geeignet ist",
        "items": [
          "**Entwickler, die OpenCode bereits nutzen** und eine grafische Oberfläche mit Fernzugriff wollen.",
          "**Teams, die Modelle** an derselben Aufgabe vergleichen, bevor sie eine Änderung übernehmen.",
          "**Nichts für Sie**, wenn Sie nicht regelmäßig aktualisieren: Die Sicherheitshistorie macht Updates wichtig."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Die Agenten-Engine selbst, Terminal zuerst"
          },
          {
            "App": "[Codeg](/de/power-local-llm/codeg-review)",
            "Plattformen": "Desktop, Mobil, Server",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Führt Claude Code, Codex, OpenCode und weitere nebeneinander aus"
          },
          {
            "App": "[CloudCLI](/de/power-local-llm/cloud-cli-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / AGPL 3.0",
            "Wichtigster Unterschied": "Web- und Desktop-Oberfläche für vorhandene Agenten-CLIs, mit kostenpflichtiger Hosting-Option"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen auf den Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenChamber sicher?",
            "a": "Mit Vorsorge lässt es sich nutzen: Verwenden Sie 2.12.1 oder neuer, das die Korrekturen zu den veröffentlichten Hinweisen enthält, setzen Sie ein UI-Passwort und behandeln Sie die Anmeldung wie einen Fernzugriff auf Ihren Rechner."
          },
          {
            "q": "Stammt OpenChamber vom OpenCode-Team?",
            "a": "Nein. Das Projekt erklärt, unabhängig und nicht mit dem OpenCode-Team verbunden zu sein."
          },
          {
            "q": "Muss ich OpenCode separat installieren?",
            "a": "Bei Desktop, CLI und Web nicht, dort ist es enthalten. Die VS-Code-Erweiterung nutzt eine selbst installierte OpenCode-CLI."
          },
          {
            "q": "Kann ich es vom Telefon aus nutzen?",
            "a": "Ja, im Browser oder als installierbare Web-App; native iOS- und Android-Builds sind Vorabversionen."
          },
          {
            "q": "Gibt es einen kostenpflichtigen Tarif?",
            "a": "Auf den gelesenen Seiten wurde keiner gefunden; das Projekt bittet um freiwillige Unterstützung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenChamber passt zu Entwicklern, die eine grafische, geräteübergreifende Umgebung um OpenCode wollen und sie aktuell halten. Die lange Liste der Sicherheitshinweise zeigt, dass Meldungen bearbeitet werden, und wie viel Zugriff das Werkzeug hat; behandeln Sie es wie einen Fernzugriff auf Ihren Rechner."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — Produktseiten.",
          "[README](https://github.com/openchamber/openchamber#readme) — Varianten und Installation.",
          "[Datenschutzerklärung](https://openchamber.dev/privacy/) — übertragene Daten, Stand 9. Dezember 2026.",
          "[Sicherheitshinweise](https://github.com/openchamber/openchamber/security/advisories) — betroffene und korrigierte Versionen.",
          "[Sicherheitsdokumentation](https://docs.openchamber.dev/security/) — Passwörter, Enterprise-Modus.",
          "[Anbieter-Anleitung](https://docs.openchamber.dev/providers/) — Ollama und eigene Endpunkte.",
          "[Release 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — Datum und Installer."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[opencode Review](/de/power-local-llm/opencode-review) — die Engine unter OpenChamber.",
          "[Codeg Review](/de/power-local-llm/codeg-review) — mehrere Coding-Agenten in einer Umgebung.",
          "[CloudCLI Review](/de/power-local-llm/cloud-cli-review) — Web-Oberfläche für Agenten-CLIs.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "Coding Assistants",
    "title": "OpenChamber Review: una tarea, hasta cinco modelos",
    "seoTitle": "OpenChamber Review: una tarea, hasta cinco modelos",
    "intro": "[OpenChamber](https://openchamber.dev) es un espacio de trabajo de código abierto (MIT) para ejecutar agentes de programación en tu equipo o servidor; se basa en OpenCode y no está vinculado al equipo de OpenCode. La versión 2.12.1 salió el 26 de diciembre de 2026.",
    "metaDescription": "OpenChamber es un espacio gratuito para agentes de código: una tarea en hasta cinco modelos y comparas resultados. Instaladores, Ollama y seguridad.",
    "twitterDescription": "OpenChamber es un espacio gratuito para agentes de código: una tarea en hasta cinco modelos y comparas resultados. Instaladores, Ollama y seguridad.",
    "audience": "Desarrolladores que quieren un espacio de escritorio o navegador para agentes de código y necesitan conocer el historial de seguridad, los modelos locales y los datos enviados.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchamber review",
    "targetKeywords": [
      "openchamber review",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber seguridad",
      "descargar openchamber",
      "openchamber escritorio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con OpenChamber, según el proyecto, puedes dar una misma tarea de programación a hasta cinco modelos a la vez y comparar o combinar lo que construye cada uno.** Es gratis y con licencia MIT. Usa la versión 2.12.1 o posterior y pon una contraseña de la interfaz, porque iniciar sesión da los permisos del usuario que ejecuta la app.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar OpenChamber?",
        "answer": "Porque Multi-run da una tarea a hasta cinco modelos, cada uno en su sesión y, si quieres, en su propio worktree, para quedarte con el mejor resultado. Según la [guía de proveedores](https://docs.openchamber.dev/providers/), también funciona un modelo local mediante un proveedor Ollama o compatible con OpenAI.",
        "bullets": [
          "Los instaladores para macOS, Windows y Linux incluyen la herramienta de línea de comandos de OpenCode.",
          "También como aplicación web, extensión de VS Code, CLI e imagen Docker.",
          "Gratis con licencia MIT y sin cuenta de OpenChamber.",
          "Las apps móviles son preliminares: TestFlight en iOS y un APK nocturno en Android."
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
        "label": "Antes de instalar OpenChamber",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenChamber?",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo configurar OpenChamber",
        "anchor": "setup"
      },
      {
        "label": "Funciones documentadas",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "OpenChamber es una aplicación gratuita y de código abierto que da a los agentes de programación un espacio gráfico en escritorio, navegador y editor."
          },
          {
            "type": "plain-terms",
            "text": "Abres un proyecto, pides a un agente que lo cambie, revisas los cambios línea a línea y sigues desde otro dispositivo."
          }
        ],
        "items": [
          "Multi-run da una tarea a hasta cinco modelos para comparar resultados.",
          "Las tareas programadas y los objetivos de sesión mantienen a los agentes trabajando al cerrar la ventana.",
          "Private Relay conecta un teléfono sin abrir puertos y se describe como cifrado de extremo a extremo.",
          "Quien usa Claude Code puede conectar su CLI local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación, el README, la política de privacidad y los avisos de seguridad; OpenChamber no se ha probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenChamber",
        "content": "**Revisa la versión, la contraseña y el proveedor de modelos antes de usarlo con código real.**",
        "items": [
          "Seguridad: entre los [avisos de seguridad](https://github.com/openchamber/openchamber/security/advisories) hay tres calificados como críticos que afectan a versiones anteriores a 2.10.2; [uno de ellos](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) permitía a una página web ejecutar comandos de shell en un servidor sin contraseña. Un aviso posterior de gravedad baja se corrige en 2.12.1.",
          "Problema conocido: un informe de usuario aún abierto describe un proceso de Windows que desaparece mientras trabajan los agentes. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "Precaución: los agentes reciben una shell y tus archivos. La política de seguridad dice que iniciar sesión da el mismo acceso que el usuario que ejecuta la app.",
          "Alternativas: [OpenCode](/es/power-local-llm/opencode-review) como agente de terminal, [Codeg](/es/power-local-llm/codeg-review) para varios agentes distintos, [CloudCLI](/es/power-local-llm/cloud-cli-review) como interfaz web para CLI que ya usas."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "¿Qué es OpenChamber?",
        "content": [
          "**OpenChamber es una interfaz y capa de trabajo alrededor del motor de agentes OpenCode.** El fabricante dice que lo desarrolla un equipo pequeño.",
          "Añade revisión de diffs, una vista previa de la app que construyes, contexto de issues y pull requests de GitHub, worktrees, tareas programadas y seguimiento de uso. Un pequeño modelo de decisión opcional llamado Jev clasifica prompts o evalúa comandos; la documentación dice que está apagado hasta que lo activas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Los instaladores están en GitHub Releases y hay gestores de paquetes para macOS y Windows.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Escritorio",
            "Cómo obtenerlo": "[Descarga en GitHub Releases](https://github.com/openchamber/openchamber/releases/latest): DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "Opción": "Homebrew / winget",
            "Cómo obtenerlo": "`brew install --cask openchamber` o `winget install OpenChamber.OpenChamber`"
          },
          {
            "Opción": "VS Code",
            "Cómo obtenerlo": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "Opción": "Beta iOS",
            "Cómo obtenerlo": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`ghcr.io/openchamber/openchamber`, requiere contraseña"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "Opción": "Última versión",
            "Cómo obtenerlo": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), 26 de diciembre de 2026"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, licencia MIT; donaciones por Patreon"
          }
        ],
        "note": "La CLI y la versión web requieren Node.js 24.14 o posterior; la app de escritorio no necesita terminal."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Lo que necesitas depende de cómo lo ejecutes y, sobre todo, de un proveedor de modelos.**"
        ],
        "columns": [
          "Aspecto",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Escritorio",
            "Lo que dicen las fuentes": "macOS (Apple Silicon e Intel), Windows y Linux (compilaciones x64 y ARM64)"
          },
          {
            "Aspecto": "CLI / web",
            "Lo que dicen las fuentes": "Node.js 24.14 o posterior"
          },
          {
            "Aspecto": "Modelo",
            "Lo que dicen las fuentes": "Al menos un proveedor conectado, local o en la nube"
          },
          {
            "Aspecto": "RAM o GPU mínimas",
            "Lo que dicen las fuentes": "OpenChamber no lo indica; un modelo local tiene sus propios requisitos"
          }
        ],
        "note": "Los proveedores personalizados solo aparecen como conectados del todo con una clave de API o una variable de entorno, incluso si el servidor es local."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar OpenChamber",
        "numberedItems": [
          "**Instala** la app de escritorio desde GitHub Releases, con `brew install --cask openchamber` o `winget install OpenChamber.OpenChamber`. La CLI y la versión web necesitan Node.js 24.14 o posterior.",
          "**Pon una contraseña de la interfaz** si algo más que tu equipo puede acceder: `openchamber --ui-password <password>`.",
          "**Conecta un proveedor.** Elige uno, o «Custom provider» para Ollama u otro servidor compatible con OpenAI, con una clave de API o `{env:VAR_NAME}`.",
          "**Abre un proyecto** y da una tarea al agente.",
          "**Revisa los cambios** línea a línea y prueba Multi-run con la misma tarea.",
          "**Vincula tu móvil** con el código QR de un solo uso mediante Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones documentadas",
        "content": [
          "**Más funciones que describe la documentación del proyecto.**"
        ],
        "items": [
          "**Leads.** Un agente dirige a otros y revisa su trabajo.",
          "**Fusion.** Combina las mejores partes de varias ejecuciones en una sesión nueva.",
          "**Changes Walkthrough.** Recorrido guiado por un diff grande.",
          "**MCP.** Se pueden conectar servidores de Model Context Protocol.",
          "**Modo empresa.** Un archivo de política limita el contenido de las conversaciones a los proveedores configurados."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Rastrear un error.** Pide al agente que lo encuentre y revisa la corrección línea a línea.",
          "**Comparar modelos.** Envía una tarea a hasta cinco modelos con Multi-run o combínalos con Fusion.",
          "**Delegar en un Lead.** Un agente dirige a otros, por ejemplo para reproducir un fallo y arreglarlo.",
          "**Programar trabajo.** Ejecuta un prompt una vez, a diario, cada semana o con cron.",
          "**Gestionar un servidor.** `openchamber status`, `openchamber logs` y `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad, proyectos, chats, ajustes y claves de API se quedan en tu equipo y no existen cuentas de OpenChamber.** La app comprueba actualizaciones con regularidad y envía versión, sistema operativo, tipo de procesador, tipo de app y un ID de instalación aleatorio; puedes dejar de enviar el ID en Settings, General, Privacy.",
          "Lo que escribes llega a los proveedores de modelos que conectes, así que solo un proveedor local mantiene los prompts en tu hardware. Si activas Jev, envía texto al [proveedor de clasificación](https://docs.openchamber.dev/classification-providers/) que elijas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar un Node.js antiguo.** La CLI necesita 24.14 o posterior.",
          "**Añadir un servidor local sin clave.** Según la guía, los modelos pueden aparecer pero el chat falla.",
          "**Usar `--lan` en una red no fiable.** El README lo limita a redes de confianza y con contraseña.",
          "**Ejecutar el AppImage sin FUSE.** Necesita `libfuse.so.2`; si no, usa el .deb o el .rpm.",
          "**Probar primero el túnel.** La guía de problemas pide abrir antes `http://localhost:3000`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que ya usan OpenCode** y quieren un espacio visual con acceso remoto.",
          "**Equipos que comparan modelos** con la misma tarea antes de elegir un cambio.",
          "**No es para ti** si no vas a actualizarlo: el historial de avisos hace que las actualizaciones importen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "El motor de agentes en sí, pensado para terminal"
          },
          {
            "Aplicación": "[Codeg](/es/power-local-llm/codeg-review)",
            "Plataformas": "Escritorio, móvil, servidor",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Ejecuta Claude Code, Codex, OpenCode y otros a la vez"
          },
          {
            "Aplicación": "[CloudCLI](/es/power-local-llm/cloud-cli-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / AGPL 3.0",
            "Diferencia principal": "Interfaz web y de escritorio para CLI de agentes, con opción alojada de pago"
          }
        ],
        "note": "Consulta las condiciones actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro OpenChamber?",
            "a": "Se puede usar con precauciones: usa 2.12.1 o posterior, que incluye las correcciones de los avisos publicados, pon una contraseña de la interfaz y trata el inicio de sesión como un acceso remoto a tu equipo."
          },
          {
            "q": "¿OpenChamber es del equipo de OpenCode?",
            "a": "No. El proyecto declara que es independiente y no está vinculado al equipo de OpenCode."
          },
          {
            "q": "¿Tengo que instalar OpenCode aparte?",
            "a": "No en las versiones de escritorio, CLI y web, que lo incluyen. La extensión de VS Code usa una CLI de OpenCode instalada por ti."
          },
          {
            "q": "¿Puedo usarlo desde el móvil?",
            "a": "Sí, en el navegador o como aplicación web instalable; las apps nativas de iOS y Android son preliminares."
          },
          {
            "q": "¿Hay un plan de pago?",
            "a": "No se encontró ninguno en las páginas leídas; el proyecto pide apoyo voluntario."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenChamber encaja con desarrolladores que quieren un espacio gráfico y multidispositivo alrededor de OpenCode y lo mantendrán al día. Su larga lista de avisos muestra que se atienden los fallos y también cuánto acceso tiene la herramienta; trátala como un acceso remoto a tu equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — páginas del producto.",
          "[README](https://github.com/openchamber/openchamber#readme) — formatos e instalación.",
          "[Política de privacidad](https://openchamber.dev/privacy/) — datos enviados, actualizada el 9 de diciembre de 2026.",
          "[Avisos de seguridad](https://github.com/openchamber/openchamber/security/advisories) — versiones afectadas y corregidas.",
          "[Documentación de seguridad](https://docs.openchamber.dev/security/) — contraseñas y modo empresa.",
          "[Guía de proveedores](https://docs.openchamber.dev/providers/) — Ollama y endpoints propios.",
          "[Versión 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — fecha e instaladores."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de opencode](/es/power-local-llm/opencode-review) — el motor bajo OpenChamber.",
          "[Reseña de Codeg](/es/power-local-llm/codeg-review) — varios agentes de código en un espacio.",
          "[Reseña de CloudCLI](/es/power-local-llm/cloud-cli-review) — interfaz web para CLI de agentes.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Coding Assistants",
    "title": "OpenChamber Review : une tâche, jusqu’à cinq modèles",
    "seoTitle": "OpenChamber Review : une tâche, jusqu’à cinq modèles",
    "intro": "[OpenChamber](https://openchamber.dev) est un espace de travail open source (MIT) pour faire tourner des agents de code sur votre ordinateur ou serveur ; il repose sur OpenCode et n’est pas affilié à l’équipe OpenCode. La version 2.12.1 est sortie le 26 décembre 2026.",
    "metaDescription": "OpenChamber est un espace gratuit pour agents de code : une tâche, jusqu’à cinq modèles, résultats comparés. Installateurs, Ollama, sécurité et limites.",
    "twitterDescription": "OpenChamber est un espace gratuit pour agents de code : une tâche, jusqu’à cinq modèles, résultats comparés. Installateurs, Ollama, sécurité et limites.",
    "audience": "Développeurs qui veulent un espace de bureau ou navigateur pour des agents de code et doivent connaître l’historique de sécurité, les modèles locaux et les données envoyées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchamber avis",
    "targetKeywords": [
      "openchamber avis",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber sécurité",
      "télécharger openchamber",
      "openchamber bureau"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec OpenChamber, selon le projet, vous confiez une même tâche de code à cinq modèles à la fois au maximum, puis comparez ou combinez leurs résultats.** Il est gratuit et sous licence MIT. Utilisez la version 2.12.1 ou plus récente et définissez un mot de passe d’interface, car s’y connecter donne les droits de l’utilisateur qui exécute l’application.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer OpenChamber ?",
        "answer": "Parce que Multi-run confie une tâche à cinq modèles au maximum, chacun dans sa session et éventuellement son worktree, pour retenir le meilleur résultat. D’après le [guide des fournisseurs](https://docs.openchamber.dev/providers/), un modèle local fonctionne aussi via un fournisseur Ollama ou compatible OpenAI.",
        "bullets": [
          "Les installateurs macOS, Windows et Linux intègrent l’outil en ligne de commande OpenCode.",
          "Aussi en application web, extension VS Code, CLI et image Docker.",
          "Gratuit sous licence MIT, sans compte OpenChamber.",
          "Les applications mobiles sont préliminaires : TestFlight sur iOS, APK nocturne sur Android."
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
        "label": "Avant d’installer OpenChamber",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenChamber ?",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer OpenChamber",
        "anchor": "setup"
      },
      {
        "label": "Fonctions documentées",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Pour qui",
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
            "text": "OpenChamber est une application gratuite et open source qui offre aux agents de code un espace graphique sur ordinateur, navigateur et éditeur."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un projet, demandez à un agent de le modifier, relisez les changements ligne par ligne et reprenez sur un autre appareil."
          }
        ],
        "items": [
          "Multi-run confie une tâche à cinq modèles au maximum pour comparer les résultats.",
          "Les tâches planifiées et les objectifs de session laissent les agents travailler après fermeture de la fenêtre.",
          "Private Relay relie un téléphone sans ouvrir de ports et est décrit comme chiffré de bout en bout.",
          "Les utilisateurs de Claude Code peuvent connecter leur CLI locale."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation, le README, la politique de confidentialité et les avis de sécurité ; OpenChamber n’a pas été essayé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenChamber",
        "content": "**Vérifiez la version, le mot de passe et le fournisseur de modèles avant de l’utiliser sur du vrai code.**",
        "items": [
          "Sécurité : parmi les [avis de sécurité](https://github.com/openchamber/openchamber/security/advisories), trois classés critiques touchent les versions antérieures à 2.10.2 ; [l’un d’eux](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) permettait à une page web d’exécuter des commandes shell sur un serveur sans mot de passe. Un avis ultérieur de faible gravité est corrigé en 2.12.1.",
          "Problème connu : un signalement d’utilisateur encore ouvert décrit un processus Windows qui disparaît pendant que des agents travaillent. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "Prudence : les agents disposent d’un shell et de vos fichiers. La politique de sécurité indique que la connexion donne le même accès que l’utilisateur qui lance l’application.",
          "Alternatives : [OpenCode](/fr/power-local-llm/opencode-review) comme agent en terminal, [Codeg](/fr/power-local-llm/codeg-review) pour plusieurs agents différents, [CloudCLI](/fr/power-local-llm/cloud-cli-review) comme interface web pour des CLI existantes."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "Qu’est-ce que OpenChamber ?",
        "content": [
          "**OpenChamber est une interface et une couche de travail autour du moteur d’agents OpenCode.** L’éditeur indique qu’il est développé par une petite équipe.",
          "Il ajoute la relecture des diffs, un aperçu de l’application en construction, le contexte des issues et pull requests GitHub, les worktrees, les tâches planifiées et le suivi d’usage. Un petit modèle de décision facultatif nommé Jev trie les prompts ou juge des commandes ; la documentation indique qu’il est désactivé tant que vous ne l’activez pas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Les installateurs sont sur GitHub Releases, avec des gestionnaires de paquets pour macOS et Windows.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Bureau",
            "Comment l’obtenir": "[Téléchargement sur GitHub Releases](https://github.com/openchamber/openchamber/releases/latest) : DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "Option": "Homebrew / winget",
            "Comment l’obtenir": "`brew install --cask openchamber` ou `winget install OpenChamber.OpenChamber`"
          },
          {
            "Option": "VS Code",
            "Comment l’obtenir": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "Option": "Bêta iOS",
            "Comment l’obtenir": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "`ghcr.io/openchamber/openchamber`, mot de passe requis"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "Option": "Dernière version",
            "Comment l’obtenir": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), 26 décembre 2026"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, licence MIT ; dons via Patreon"
          }
        ],
        "note": "La CLI et la version web demandent Node.js 24.14 ou plus récent ; l’application de bureau n’exige aucun terminal."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Les prérequis dépendent du mode d’exécution et surtout d’un fournisseur de modèles.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Bureau",
            "Ce que disent les sources": "macOS (Apple Silicon et Intel), Windows et Linux (versions x64 et ARM64)"
          },
          {
            "Élément": "CLI / web",
            "Ce que disent les sources": "Node.js 24.14 ou plus récent"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Au moins un fournisseur connecté, local ou cloud"
          },
          {
            "Élément": "RAM ou GPU minimum",
            "Ce que disent les sources": "Non indiqué par OpenChamber ; un modèle local a ses propres besoins"
          }
        ],
        "note": "Un fournisseur personnalisé n’apparaît comme entièrement connecté qu’avec une clé API ou une variable d’environnement, même pour un serveur local."
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenChamber",
        "numberedItems": [
          "**Installez** l’app de bureau depuis GitHub Releases, avec `brew install --cask openchamber` ou `winget install OpenChamber.OpenChamber`. La CLI et la version web demandent Node.js 24.14 ou plus.",
          "**Définissez un mot de passe d’interface** si autre chose que votre machine peut y accéder : `openchamber --ui-password <password>`.",
          "**Connectez un fournisseur.** Choisissez-en un, ou « Custom provider » pour Ollama ou un serveur compatible OpenAI, avec une clé d’API ou `{env:VAR_NAME}`.",
          "**Ouvrez un projet** et confiez une tâche à l’agent.",
          "**Relisez les changements** ligne par ligne et essayez Multi-run sur la même tâche.",
          "**Appairez votre téléphone** avec le QR code à usage unique via Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions documentées",
        "content": [
          "**Autres fonctions décrites par la documentation du projet.**"
        ],
        "items": [
          "**Leads.** Un agent en dirige d’autres et vérifie leur travail.",
          "**Fusion.** Combine les meilleurs éléments de plusieurs exécutions dans une nouvelle session.",
          "**Changes Walkthrough.** Une visite guidée d’un grand diff.",
          "**MCP.** Des serveurs Model Context Protocol peuvent être connectés.",
          "**Mode entreprise.** Un fichier de règles limite le contenu des conversations aux fournisseurs configurés."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Traquer un bug.** Demandez à l’agent de le trouver, puis relisez le correctif ligne par ligne.",
          "**Comparer des modèles.** Envoyez une tâche à cinq modèles au maximum avec Multi-run, ou combinez avec Fusion.",
          "**Déléguer à un Lead.** Un agent en dirige d’autres, par exemple pour reproduire puis corriger une panne.",
          "**Planifier.** Lancez un prompt une fois, chaque jour, chaque semaine ou selon un cron.",
          "**Gérer un serveur.** `openchamber status`, `openchamber logs` et `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité, projets, discussions, réglages et clés API restent sur votre ordinateur et il n’existe pas de compte OpenChamber.** L’application vérifie régulièrement les mises à jour et envoie sa version, le système, le type de processeur, le type d’application et un identifiant d’installation aléatoire ; vous pouvez cesser d’envoyer cet identifiant dans Settings, General, Privacy.",
          "Vos saisies partent chez les fournisseurs de modèles connectés ; seul un fournisseur local garde les prompts sur votre matériel. Une fois activé, Jev envoie du texte au [fournisseur de classification](https://docs.openchamber.dev/classification-providers/) choisi."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser un Node.js ancien.** La CLI exige 24.14 ou plus.",
          "**Ajouter un serveur local sans clé.** Selon le guide, les modèles peuvent apparaître alors que les appels échouent.",
          "**Utiliser `--lan` sur un réseau non fiable.** Le README le réserve à un réseau de confiance, avec mot de passe.",
          "**Lancer l’AppImage sans FUSE.** Il faut `libfuse.so.2` ; sinon prenez le .deb ou le .rpm.",
          "**Tester d’abord le tunnel.** Le guide de dépannage demande d’ouvrir avant `http://localhost:3000`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs qui utilisent déjà OpenCode** et veulent un espace visuel avec accès à distance.",
          "**Les équipes qui comparent des modèles** sur la même tâche avant de retenir un changement.",
          "**À éviter** si vous ne le mettrez pas à jour : l’historique des avis rend les mises à jour importantes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Le moteur d’agents lui-même, d’abord en terminal"
          },
          {
            "Application": "[Codeg](/fr/power-local-llm/codeg-review)",
            "Plateformes": "Bureau, mobile, serveur",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Fait tourner Claude Code, Codex, OpenCode et d’autres côte à côte"
          },
          {
            "Application": "[CloudCLI](/fr/power-local-llm/cloud-cli-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / AGPL 3.0",
            "Différence principale": "Interface web et bureau pour des CLI d’agents, avec offre hébergée payante"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenChamber est-il sûr ?",
            "a": "Il est utilisable avec des précautions : utilisez la 2.12.1 ou plus récente, qui inclut les correctifs des avis publiés, définissez un mot de passe d’interface et traitez la connexion comme un accès à distance à votre ordinateur."
          },
          {
            "q": "OpenChamber vient-il de l’équipe OpenCode ?",
            "a": "Non. Le projet se déclare indépendant et non affilié à l’équipe OpenCode."
          },
          {
            "q": "Faut-il installer OpenCode à part ?",
            "a": "Pas pour les versions bureau, CLI et web, qui l’intègrent. L’extension VS Code utilise une CLI OpenCode que vous installez."
          },
          {
            "q": "Puis-je l’utiliser depuis un téléphone ?",
            "a": "Oui, dans le navigateur ou comme application web installable ; les versions natives iOS et Android sont préliminaires."
          },
          {
            "q": "Existe-t-il une offre payante ?",
            "a": "Aucune n’a été trouvée sur les pages lues ; le projet sollicite un soutien volontaire."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenChamber convient aux développeurs qui veulent un espace graphique multi-appareils autour d’OpenCode et le tiendront à jour. Sa longue liste d’avis montre que les failles sont traitées, et aussi l’étendue des accès de l’outil ; traitez-le comme un accès à distance à votre machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — pages du produit.",
          "[README](https://github.com/openchamber/openchamber#readme) — formats et installation.",
          "[Politique de confidentialité](https://openchamber.dev/privacy/) — données envoyées, mise à jour le 9 décembre 2026.",
          "[Avis de sécurité](https://github.com/openchamber/openchamber/security/advisories) — versions touchées et corrigées.",
          "[Documentation de sécurité](https://docs.openchamber.dev/security/) — mots de passe et mode entreprise.",
          "[Guide des fournisseurs](https://docs.openchamber.dev/providers/) — Ollama et points d’accès personnalisés.",
          "[Version 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — date et installateurs."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur opencode](/fr/power-local-llm/opencode-review) — le moteur sous OpenChamber.",
          "[Avis sur Codeg](/fr/power-local-llm/codeg-review) — plusieurs agents de code dans un espace.",
          "[Avis sur CloudCLI](/fr/power-local-llm/cloud-cli-review) — interface web pour CLI d’agents.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Coding Assistants",
    "title": "OpenChamberレビュー：1つの作業を最大5モデルで比較",
    "seoTitle": "OpenChamberレビュー：1つの作業を最大5モデルで比較",
    "intro": "[OpenChamber](https://openchamber.dev)は、コーディングエージェントを手元のPCやサーバーで動かすオープンソース（MIT）の作業環境です。OpenCodeを基盤にしていますが、OpenCodeチームとは無関係です。バージョン2.12.1は2026年12月26日に公開されました。",
    "metaDescription": "OpenChamberは無料のコーディングエージェント作業環境。1つのタスクを最大5モデルに任せて比較できます。導入、Ollama設定、安全性を解説。",
    "twitterDescription": "OpenChamberは無料のコーディングエージェント作業環境。1つのタスクを最大5モデルに任せて比較できます。導入、Ollama設定、安全性を解説。",
    "audience": "コーディングエージェントをデスクトップやブラウザで使いたい開発者で、脆弱性の履歴、ローカルモデル、送信データを知りたい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenChamber レビュー",
    "targetKeywords": [
      "OpenChamber レビュー",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber 脆弱性",
      "openchamber ダウンロード",
      "openchamber デスクトップ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChamberは、開発元によれば1つのコーディング作業を最大5つのモデルに同時に任せ、それぞれの成果を比較・統合できます。** 無料でMITライセンスです。ログインするとアプリを実行するユーザーと同じ権限になるため、2.12.1以降を使い、UIパスワードを設定してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenChamberを試す理由は？",
        "answer": "Multi-runで1つの作業を最大5モデルに、それぞれ別のセッション（任意で別のworktree）で任せ、最良の結果を選べるためです。[プロバイダーの案内](https://docs.openchamber.dev/providers/)によれば、OllamaやOpenAI互換のカスタムプロバイダーでローカルモデルも使えます。",
        "bullets": [
          "macOS、Windows、Linuxのインストーラーは、OpenCodeのコマンドラインツールを同梱します。",
          "Webアプリ、VS Code拡張、CLI、Dockerイメージもあります。",
          "MITライセンスの無料ソフトで、OpenChamberのアカウントは不要です。",
          "スマホ版は試験段階で、iOSはTestFlight、Androidは毎晩ビルドのAPKです。"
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
        "label": "OpenChamberを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenChamberとは",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要環境",
        "anchor": "requirements"
      },
      {
        "label": "OpenChamberの導入手順",
        "anchor": "setup"
      },
      {
        "label": "公式資料にある機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "OpenChamberは、デスクトップ、ブラウザ、エディタでコーディングエージェントを操作する、無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "プロジェクトを開いてエージェントに変更を頼み、行ごとに確認して、別の端末で続きを行えます。"
          }
        ],
        "items": [
          "Multi-runは1つの課題を最大5モデルに渡して結果を比べます。",
          "予約実行とセッション目標で、ウィンドウを閉じた後も作業が続きます。",
          "Private Relayはポートを開けずにスマホを接続し、エンドツーエンド暗号化とされています。",
          "Claude Codeの利用者は手元のCLIを接続できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、文書、README、プライバシーポリシー、セキュリティ勧告に基づきます。実機テストはしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenChamberを入れる前に",
        "content": "**実際のコードに使う前に、バージョン、パスワード、モデル提供元を確認してください。**",
        "items": [
          "セキュリティ：[セキュリティ勧告](https://github.com/openchamber/openchamber/security/advisories)には2.10.2より前に影響する重大（critical）評価が3件あり、[そのうち1件](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429)はパスワードのないサーバーでWebページがシェルコマンドを実行できるものでした。その後の低評価の1件は2.12.1で修正されています。",
          "既知の問題：エージェント実行中にWindowsのプロセスが消えるという利用者報告が未解決です。 ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "注意：エージェントはシェルとファイルを扱います。セキュリティ方針は、サインインするとアプリを実行するユーザーと同じ権限になると述べています。",
          "代替：ターミナル中心なら[OpenCode](/ja/power-local-llm/opencode-review)、複数の異なるエージェントなら[Codeg](/ja/power-local-llm/codeg-review)、既存CLIのWeb画面なら[CloudCLI](/ja/power-local-llm/cloud-cli-review)。"
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "OpenChamberとは",
        "content": [
          "**OpenChamberは、エージェントエンジンOpenCodeを包む画面と作業の層です。** 開発元は小さなチームだと述べています。",
          "差分のレビュー、開発中アプリのプレビュー、GitHubのIssueとPRの文脈、worktree、予約実行、利用状況の把握が加わります。任意の小型判定モデルJevはプロンプトの振り分けやコマンドの判定を行い、文書では有効にするまでオフです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**インストーラーはGitHub Releasesで配布され、macOSとWindowsはパッケージマネージャーも使えます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "入手方法": "[GitHub Releasesから入手](https://github.com/openchamber/openchamber/releases/latest)：DMG、EXE、DEB、RPM、AppImage"
          },
          {
            "項目": "Homebrew / winget",
            "入手方法": "`brew install --cask openchamber`または`winget install OpenChamber.OpenChamber`"
          },
          {
            "項目": "VS Code",
            "入手方法": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "項目": "iOSベータ",
            "入手方法": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "項目": "Docker",
            "入手方法": "`ghcr.io/openchamber/openchamber`（UIパスワードが必要）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "項目": "最新版",
            "入手方法": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1)（2026年12月26日）"
          },
          {
            "項目": "価格",
            "入手方法": "無料、MITライセンス。Patreonで寄付を受付"
          }
        ],
        "note": "CLIとWeb版にはNode.js 24.14以降が必要です。デスクトップ版はターミナル不要です。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要環境",
        "itemHeadings": true,
        "content": [
          "**必要なものは使い方で変わりますが、何よりモデルの提供元が必要です。**"
        ],
        "columns": [
          "項目",
          "公式資料の記載"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "公式資料の記載": "macOS（Apple SiliconとIntel）、Windows、Linux（x64とARM64版）"
          },
          {
            "項目": "CLI / Web",
            "公式資料の記載": "Node.js 24.14以降"
          },
          {
            "項目": "モデル",
            "公式資料の記載": "ローカルかクラウドの提供元を1つ以上接続"
          },
          {
            "項目": "最低RAM・GPU",
            "公式資料の記載": "OpenChamberの記載なし。ローカルモデルは別途要件があります"
          }
        ],
        "note": "カスタムプロバイダーは、ローカルサーバーでもAPIキーか環境変数の指定がないと完全な接続扱いになりません。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenChamberの導入手順",
        "numberedItems": [
          "**インストール：**GitHub Releasesのデスクトップ版、または`brew install --cask openchamber`、`winget install OpenChamber.OpenChamber`。CLIとWeb版はNode.js 24.14以降が必要です。",
          "**UIパスワードを設定**します（自分のPC以外から接続できる場合）：`openchamber --ui-password <password>`。",
          "**プロバイダーを接続。** 一覧から選ぶか、OllamaなどOpenAI互換サーバーは「Custom provider」を選び、APIキーか`{env:VAR_NAME}`を入力します。",
          "**プロジェクトを開き、**エージェントに作業を指示します。",
          "**変更を1行ずつ確認し、**同じ作業をMulti-runで試します。",
          "**スマートフォンを**使い捨てQRコードでPrivate Relayに接続します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "公式資料にある機能",
        "content": [
          "**プロジェクトの文書にあるその他の機能です。**"
        ],
        "items": [
          "**Leads。** 1体のエージェントが他を指揮して成果を確認します。",
          "**Fusion。** 複数の実行の良い部分を新しいセッションにまとめます。",
          "**Changes Walkthrough。** 大きな差分を順に案内します。",
          "**MCP。** Model Context Protocolのサーバーを接続できます。",
          "**Enterpriseモード。** ポリシーファイルで会話内容の送り先を設定済みの提供元に限定します。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使い方の例",
        "items": [
          "**バグの追跡。** 原因を探させ、修正案を1行ずつ確認します。",
          "**モデル比較。** Multi-runで最大5モデルに同じ作業を任せるか、Fusionで統合します。",
          "**Leadに任せる。** 1つのエージェントが他を指揮し、不具合の再現と修正を分担します。",
          "**定期実行。** プロンプトを1回、毎日、毎週、cronで実行します。",
          "**サーバー管理。** `openchamber status`、`openchamber logs`、`openchamber connect-url --qr`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーによると、プロジェクト、チャット、設定、APIキーは手元のPCに残り、OpenChamberのアカウントはありません。** アプリは定期的に更新を確認し、バージョン、OS、CPU種別、アプリの種類、ランダムなインストールIDを送ります。IDの送信はSettings、General、Privacyで止められます。",
          "入力内容は接続したモデル提供元に送られるため、プロンプトが手元に残るのはローカル提供元の場合だけです。Jevを有効にすると、選んだ[分類プロバイダー](https://docs.openchamber.dev/classification-providers/)に本文が送られます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**古いNode.jsを使う。** CLIには24.14以降が必要です。",
          "**キーなしでローカルサーバーを登録。** 案内によると、モデルは表示されても会話の呼び出しに失敗します。",
          "**信頼できないネットワークで`--lan`。** READMEは信頼できる環境とUIパスワードを条件にしています。",
          "**FUSEなしでAppImageを起動。** `libfuse.so.2`が必要です。ない場合は.debか.rpmを使います。",
          "**先にトンネルを試す。** トラブルシューティングは先に`http://localhost:3000`を直接開くよう案内しています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**OpenCodeをすでに使い**、視覚的な画面と遠隔操作が欲しい開発者。",
          "**同じ課題でモデルを比べて**から変更を採用するチーム。",
          "**向かない人**：更新を続けない場合。勧告の履歴から更新が重要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "エージェントエンジン本体、ターミナル中心"
          },
          {
            "アプリ": "[Codeg](/ja/power-local-llm/codeg-review)",
            "対応OS": "デスクトップ、モバイル、サーバー",
            "価格／ライセンス": "無料／Apache 2.0",
            "主な違い": "Claude Code、Codex、OpenCodeなどを並行実行"
          },
          {
            "アプリ": "[CloudCLI](/ja/power-local-llm/cloud-cli-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／AGPL 3.0",
            "主な違い": "エージェントCLI向けのWeb・デスクトップ画面、有料ホスト版あり"
          }
        ],
        "note": "最新の条件は各公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenChamberは安全ですか？",
            "a": "対策すれば利用できます。公開済み勧告の修正を含む2.12.1以降を使い、UIパスワードを設定し、ログインはPCへのリモートアクセスと同じと考えてください。"
          },
          {
            "q": "OpenCodeチームの製品ですか？",
            "a": "いいえ。独立したプロジェクトで、OpenCodeチームとは無関係だと明記されています。"
          },
          {
            "q": "OpenCodeを別に入れる必要は？",
            "a": "デスクトップ、CLI、Web版は同梱しています。VS Code拡張は自分で入れたOpenCode CLIを使います。"
          },
          {
            "q": "スマホから使えますか？",
            "a": "ブラウザかインストール可能なWebアプリで使えます。iOSとAndroidのネイティブ版は試験段階です。"
          },
          {
            "q": "有料プランはありますか？",
            "a": "確認したページには見つかりません。任意の支援を呼びかけています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenChamberは、OpenCodeを中心にした画面型の複数端末対応環境が欲しく、最新版を保てる開発者向けです。多くの勧告は対応が行われていることと同時に、このツールが持つ権限の大きさを示します。PCへの遠隔アクセスと同じ扱いをしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — 製品ページ。",
          "[README](https://github.com/openchamber/openchamber#readme) — 利用形態と導入方法。",
          "[プライバシーポリシー](https://openchamber.dev/privacy/) — 送信データ、2026年12月9日更新。",
          "[セキュリティ勧告](https://github.com/openchamber/openchamber/security/advisories) — 影響版と修正版。",
          "[セキュリティ文書](https://docs.openchamber.dev/security/) — パスワードとEnterpriseモード。",
          "[プロバイダーガイド](https://docs.openchamber.dev/providers/) — Ollamaと独自エンドポイント。",
          "[リリース2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — 公開日とインストーラー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[opencodeレビュー](/ja/power-local-llm/opencode-review) — OpenChamberの土台のエンジン。",
          "[Codegレビュー](/ja/power-local-llm/codeg-review) — 複数のエージェントを1つの環境で。",
          "[CloudCLIレビュー](/ja/power-local-llm/cloud-cli-review) — エージェントCLIのWeb画面。",
          "[ローカルAIソフト一覧](/ja/directory) — その他のローカルAIツール。"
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
    "theme": "Coding Assistants",
    "title": "OpenChamber Review: uma tarefa, até cinco modelos",
    "seoTitle": "OpenChamber Review: uma tarefa, até cinco modelos",
    "intro": "O [OpenChamber](https://openchamber.dev) é um ambiente de código aberto (MIT) para rodar agentes de programação no seu computador ou servidor; é baseado no OpenCode e não tem vínculo com a equipe do OpenCode. A versão 2.12.1 saiu em 26 de dezembro de 2026.",
    "metaDescription": "O OpenChamber é um espaço grátis para agentes de código: uma tarefa em até cinco modelos e você compara. Instaladores, Ollama, segurança e limites.",
    "twitterDescription": "O OpenChamber é um espaço grátis para agentes de código: uma tarefa em até cinco modelos e você compara. Instaladores, Ollama, segurança e limites.",
    "audience": "Desenvolvedores que querem um ambiente no desktop ou navegador para agentes de código e precisam conhecer o histórico de segurança, os modelos locais e os dados enviados.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchamber review",
    "targetKeywords": [
      "openchamber review",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber segurança",
      "baixar openchamber",
      "openchamber desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o OpenChamber, segundo o projeto, você entrega a mesma tarefa de programação a até cinco modelos de uma vez e compara ou combina o que cada um construiu.** É grátis e sob licença MIT. Use a versão 2.12.1 ou superior e defina uma senha da interface, pois entrar dá as permissões do usuário que executa o app.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o OpenChamber?",
        "answer": "Porque o Multi-run entrega uma tarefa a até cinco modelos, cada um na própria sessão e, se quiser, no próprio worktree, para você escolher o melhor resultado. Segundo o [guia de provedores](https://docs.openchamber.dev/providers/), um modelo local também funciona por um provedor Ollama ou compatível com OpenAI.",
        "bullets": [
          "Os instaladores para macOS, Windows e Linux trazem a ferramenta de linha de comando do OpenCode.",
          "Também há app web, extensão do VS Code, CLI e imagem Docker.",
          "Grátis sob licença MIT, sem conta no OpenChamber.",
          "Os apps móveis são preliminares: TestFlight no iOS e um APK noturno no Android."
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
        "label": "Antes de instalar o OpenChamber",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenChamber?",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como configurar o OpenChamber",
        "anchor": "setup"
      },
      {
        "label": "Recursos documentados",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem é",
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
        "label": "Leia também",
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
            "text": "O OpenChamber é um aplicativo gratuito e de código aberto que dá aos agentes de programação um ambiente gráfico no desktop, navegador e editor."
          },
          {
            "type": "plain-terms",
            "text": "Você abre um projeto, pede a um agente que o altere, revisa as mudanças linha por linha e continua em outro aparelho."
          }
        ],
        "items": [
          "O Multi-run dá uma tarefa a até cinco modelos para comparar resultados.",
          "Tarefas agendadas e metas de sessão mantêm os agentes trabalhando com a janela fechada.",
          "O Private Relay conecta um celular sem abrir portas e é descrito como criptografado de ponta a ponta.",
          "Quem usa o Claude Code pode conectar a CLI local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, documentação, README, política de privacidade e avisos de segurança; o OpenChamber não foi testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenChamber",
        "content": "**Confira a versão, a senha e o provedor de modelos antes de usá-lo em código real.**",
        "items": [
          "Segurança: entre os [avisos de segurança](https://github.com/openchamber/openchamber/security/advisories) há três classificados como críticos que afetam versões anteriores à 2.10.2; [um deles](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) permitia que uma página web executasse comandos de shell em um servidor sem senha. Um aviso posterior de baixa gravidade foi corrigido na 2.12.1.",
          "Problema conhecido: um relato de usuário ainda aberto descreve um processo do Windows que some enquanto os agentes rodam. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "Cuidado: os agentes recebem um shell e seus arquivos. A política de segurança diz que entrar dá o mesmo acesso do usuário que executa o app.",
          "Alternativas: [OpenCode](/pt/power-local-llm/opencode-review) como agente de terminal, [Codeg](/pt/power-local-llm/codeg-review) para vários agentes diferentes, [CloudCLI](/pt/power-local-llm/cloud-cli-review) como interface web para CLIs que você já usa."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "O que é o OpenChamber?",
        "content": [
          "**O OpenChamber é uma interface e camada de trabalho em torno do motor de agentes OpenCode.** O fabricante diz que é feito por uma equipe pequena.",
          "Ele acrescenta revisão de diffs, prévia do app que você está criando, contexto de issues e pull requests do GitHub, worktrees, tarefas agendadas e acompanhamento de uso. Um pequeno modelo de decisão opcional chamado Jev classifica prompts ou avalia comandos; a documentação diz que fica desligado até você ativar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Os instaladores estão no GitHub Releases, com gerenciadores de pacotes para macOS e Windows.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Desktop",
            "Como obter": "[Baixar no GitHub Releases](https://github.com/openchamber/openchamber/releases/latest): DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "Opção": "Homebrew / winget",
            "Como obter": "`brew install --cask openchamber` ou `winget install OpenChamber.OpenChamber`"
          },
          {
            "Opção": "VS Code",
            "Como obter": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "Opção": "Beta iOS",
            "Como obter": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "Opção": "Docker",
            "Como obter": "`ghcr.io/openchamber/openchamber`, exige senha"
          },
          {
            "Opção": "Site",
            "Como obter": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "Opção": "Versão mais recente",
            "Como obter": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), 26 de dezembro de 2026"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis, licença MIT; doações pelo Patreon"
          }
        ],
        "note": "A CLI e a versão web exigem Node.js 24.14 ou superior; o app de desktop não precisa de terminal."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**O necessário depende de como você o executa e, sobretudo, de um provedor de modelos.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "O que dizem as fontes": "macOS (Apple Silicon e Intel), Windows e Linux (builds x64 e ARM64)"
          },
          {
            "Item": "CLI / web",
            "O que dizem as fontes": "Node.js 24.14 ou superior"
          },
          {
            "Item": "Modelo",
            "O que dizem as fontes": "Ao menos um provedor conectado, local ou em nuvem"
          },
          {
            "Item": "RAM ou GPU mínimas",
            "O que dizem as fontes": "Não informado pelo OpenChamber; um modelo local tem requisitos próprios"
          }
        ],
        "note": "Provedores personalizados só aparecem como totalmente conectados com uma chave de API ou variável de ambiente, mesmo em servidor local."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o OpenChamber",
        "numberedItems": [
          "**Instale** o app de desktop pelo GitHub Releases, com `brew install --cask openchamber` ou `winget install OpenChamber.OpenChamber`. A CLI e a versão web exigem Node.js 24.14 ou superior.",
          "**Defina uma senha da interface** se algo além do seu computador puder acessar: `openchamber --ui-password <password>`.",
          "**Conecte um provedor.** Escolha um, ou «Custom provider» para Ollama ou outro servidor compatível com OpenAI, com uma chave de API ou `{env:VAR_NAME}`.",
          "**Abra um projeto** e dê uma tarefa ao agente.",
          "**Revise as mudanças** linha a linha e experimente o Multi-run na mesma tarefa.",
          "**Pareie o celular** com o QR code de uso único pelo Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos documentados",
        "content": [
          "**Outros recursos descritos na documentação do projeto.**"
        ],
        "items": [
          "**Leads.** Um agente comanda outros e confere o trabalho.",
          "**Fusion.** Combina as melhores partes de várias execuções em uma nova sessão.",
          "**Changes Walkthrough.** Um passeio guiado por um diff grande.",
          "**MCP.** Servidores Model Context Protocol podem ser conectados.",
          "**Modo corporativo.** Um arquivo de política limita o conteúdo das conversas aos provedores configurados."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Caçar um bug.** Peça ao agente para encontrá-lo e revise a correção linha a linha.",
          "**Comparar modelos.** Envie uma tarefa a até cinco modelos com o Multi-run ou combine com o Fusion.",
          "**Delegar a um Lead.** Um agente dirige outros, por exemplo para reproduzir uma falha e corrigi-la.",
          "**Agendar trabalho.** Rode um prompt uma vez, diariamente, semanalmente ou por cron.",
          "**Gerenciar um servidor.** `openchamber status`, `openchamber logs` e `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade, projetos, chats, configurações e chaves de API ficam no seu computador e não existem contas do OpenChamber.** O app verifica atualizações com regularidade e envia versão, sistema operacional, tipo de processador, tipo de app e um ID de instalação aleatório; é possível parar de enviar o ID em Settings, General, Privacy.",
          "O que você digita vai para os provedores de modelos conectados; só um provedor local mantém os prompts no seu hardware. Com o Jev ativado, o texto é enviado ao [provedor de classificação](https://docs.openchamber.dev/classification-providers/) escolhido."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar um Node.js antigo.** A CLI precisa do 24.14 ou superior.",
          "**Adicionar um servidor local sem chave.** Segundo o guia, os modelos podem aparecer, mas o chat falha.",
          "**Usar `--lan` em rede não confiável.** O README restringe a redes de confiança e com senha.",
          "**Rodar o AppImage sem FUSE.** Ele precisa de `libfuse.so.2`; senão, use o .deb ou .rpm.",
          "**Testar o túnel primeiro.** O guia de problemas pede abrir antes `http://localhost:3000`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que já usam o OpenCode** e querem um ambiente visual com acesso remoto.",
          "**Equipes que comparam modelos** na mesma tarefa antes de escolher uma mudança.",
          "**Não é indicado** para quem não vai atualizar: o histórico de avisos torna as atualizações importantes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "O próprio motor de agentes, voltado ao terminal"
          },
          {
            "Aplicativo": "[Codeg](/pt/power-local-llm/codeg-review)",
            "Plataformas": "Desktop, mobile, servidor",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Roda Claude Code, Codex, OpenCode e outros lado a lado"
          },
          {
            "Aplicativo": "[CloudCLI](/pt/power-local-llm/cloud-cli-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / AGPL 3.0",
            "Principal diferença": "Interface web e desktop para CLIs de agentes, com opção hospedada paga"
          }
        ],
        "note": "Confira os termos atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenChamber é seguro?",
            "a": "Dá para usar com cuidados: use a 2.12.1 ou superior, que inclui as correções dos avisos publicados, defina uma senha da interface e trate o login como acesso remoto ao seu computador."
          },
          {
            "q": "O OpenChamber é da equipe do OpenCode?",
            "a": "Não. O projeto declara ser independente e sem vínculo com a equipe do OpenCode."
          },
          {
            "q": "Preciso instalar o OpenCode separadamente?",
            "a": "Não nas versões desktop, CLI e web, que já o incluem. A extensão do VS Code usa uma CLI do OpenCode instalada por você."
          },
          {
            "q": "Posso usar pelo celular?",
            "a": "Sim, no navegador ou como app web instalável; os apps nativos de iOS e Android são preliminares."
          },
          {
            "q": "Há plano pago?",
            "a": "Nenhum foi encontrado nas páginas lidas; o projeto pede apoio voluntário."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenChamber serve a desenvolvedores que querem um ambiente gráfico em vários aparelhos em torno do OpenCode e vão mantê-lo atualizado. A longa lista de avisos mostra que as falhas são tratadas e também quanto acesso a ferramenta tem; trate-o como acesso remoto à sua máquina."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — páginas do produto.",
          "[README](https://github.com/openchamber/openchamber#readme) — formatos e instalação.",
          "[Política de privacidade](https://openchamber.dev/privacy/) — dados enviados, atualizada em 9 de dezembro de 2026.",
          "[Avisos de segurança](https://github.com/openchamber/openchamber/security/advisories) — versões afetadas e corrigidas.",
          "[Documentação de segurança](https://docs.openchamber.dev/security/) — senhas e modo corporativo.",
          "[Guia de provedores](https://docs.openchamber.dev/providers/) — Ollama e endpoints próprios.",
          "[Versão 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — data e instaladores."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do opencode](/pt/power-local-llm/opencode-review) — o motor por baixo do OpenChamber.",
          "[Análise do Codeg](/pt/power-local-llm/codeg-review) — vários agentes de código em um ambiente.",
          "[Análise do CloudCLI](/pt/power-local-llm/cloud-cli-review) — interface web para CLIs de agentes.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Coding Assistants",
    "title": "مراجعة OpenChamber: مهمة واحدة وحتى خمسة نماذج",
    "seoTitle": "مراجعة OpenChamber: مهمة واحدة وحتى خمسة نماذج",
    "intro": "[OpenChamber](https://openchamber.dev) بيئة عمل مفتوحة المصدر (MIT) لتشغيل وكلاء البرمجة على حاسوبك أو خادمك، وهي مبنية على OpenCode ولا تتبع فريق OpenCode. صدر الإصدار 2.12.1 في 26 ديسمبر 2026.",
    "metaDescription": "OpenChamber بيئة مجانية لوكلاء البرمجة: مهمة واحدة على خمسة نماذج كحد أقصى ثم قارن النتائج. المثبّتات وإعداد Ollama والأمان والحدود.",
    "twitterDescription": "OpenChamber بيئة مجانية لوكلاء البرمجة: مهمة واحدة على خمسة نماذج كحد أقصى ثم قارن النتائج. المثبّتات وإعداد Ollama والأمان والحدود.",
    "audience": "المطورون الذين يريدون بيئة على سطح المكتب أو المتصفح لوكلاء البرمجة ويحتاجون إلى معرفة السجل الأمني والنماذج المحلية والبيانات المرسلة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openchamber",
    "targetKeywords": [
      "مراجعة openchamber",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "أمان openchamber",
      "تنزيل openchamber",
      "openchamber سطح المكتب"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح OpenChamber، حسب المشروع، إسناد مهمة برمجية واحدة إلى خمسة نماذج كحد أقصى في وقت واحد ثم مقارنة ما بناه كل منها أو دمجه.** وهو مجاني برخصة MIT. استخدم الإصدار 2.12.1 أو أحدث وعيّن كلمة مرور للواجهة، لأن تسجيل الدخول يمنح صلاحيات المستخدم الذي يشغّل التطبيق.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب OpenChamber؟",
        "answer": "لأن Multi-run يسند المهمة إلى خمسة نماذج كحد أقصى، لكل منها جلسته وworktree خاص اختياريًا، فتختار أفضل نتيجة. وحسب [دليل المزوّدين](https://docs.openchamber.dev/providers/) يعمل النموذج المحلي أيضًا عبر مزوّد Ollama أو متوافق مع OpenAI.",
        "bullets": [
          "مثبّتات macOS وWindows وLinux تتضمن أداة سطر الأوامر الخاصة بـ OpenCode.",
          "متوفر أيضًا كتطبيق ويب وإضافة VS Code وCLI وصورة Docker.",
          "مجاني برخصة MIT ودون حساب لدى OpenChamber.",
          "تطبيقا الهاتف تجريبيان: TestFlight على iOS وملف APK ليلي على Android."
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
        "label": "قبل تثبيت OpenChamber",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenChamber؟",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "خطوات إعداد OpenChamber",
        "anchor": "setup"
      },
      {
        "label": "الميزات الموثَّقة",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "OpenChamber تطبيق مجاني مفتوح المصدر يمنح وكلاء البرمجة بيئة رسومية على سطح المكتب والمتصفح والمحرر."
          },
          {
            "type": "plain-terms",
            "text": "تفتح مشروعًا وتطلب من وكيل تعديله، ثم تراجع التغييرات سطرًا سطرًا وتتابع من جهاز آخر."
          }
        ],
        "items": [
          "يمنح Multi-run المهمة نفسها حتى خمسة نماذج لمقارنة النتائج.",
          "المهام المجدولة وأهداف الجلسة تُبقي الوكلاء يعملون بعد إغلاق النافذة.",
          "يربط Private Relay الهاتف دون فتح منافذ ويوصف بأنه مشفّر من طرف إلى طرف.",
          "يستطيع مستخدمو Claude Code ربط أداتهم المحلية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على الموقع والوثائق وREADME وسياسة الخصوصية ونشرات الأمان، ولم يُختبر OpenChamber عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenChamber",
        "content": "**تحقق من الإصدار وكلمة المرور ومزوّد النموذج قبل توجيهه إلى شيفرة حقيقية.**",
        "items": [
          "الأمان: تتضمن [نشرات الأمان](https://github.com/openchamber/openchamber/security/advisories) ثلاثًا مصنّفة حرجة تخص ما قبل 2.10.2، وقد سمحت [إحداها](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429) لصفحة ويب بتنفيذ أوامر shell على خادم بلا كلمة مرور. وأُصلحت نشرة لاحقة منخفضة الخطورة في 2.12.1.",
          "مشكلة معروفة: بلاغ مستخدم ما زال مفتوحًا عن اختفاء عملية على Windows أثناء عمل الوكلاء. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "انتبه: يحصل الوكلاء على shell وعلى ملفاتك. وتقول سياسة الأمان إن تسجيل الدخول يمنح صلاحيات المستخدم الذي يشغّل التطبيق نفسها.",
          "البدائل: [OpenCode](/ar/power-local-llm/opencode-review) وكيلًا في الطرفية، و[Codeg](/ar/power-local-llm/codeg-review) لتشغيل وكلاء مختلفين، و[CloudCLI](/ar/power-local-llm/cloud-cli-review) واجهة ويب لأدوات CLI القائمة."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "ما هو OpenChamber؟",
        "content": [
          "**OpenChamber واجهة وطبقة عمل حول محرك الوكلاء OpenCode.** ويقول المطوّر إن فريقًا صغيرًا يبنيه.",
          "يضيف مراجعة الفروقات، ومعاينة التطبيق الذي تبنيه، وسياق issues وpull requests من GitHub، وworktrees، والمهام المجدولة، وتتبع الاستخدام. ونموذج قرار صغير اختياري اسمه Jev يصنّف الأوامر النصية أو يقيّم الأوامر، وتقول الوثائق إنه متوقف حتى تشغّله."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**المثبّتات على GitHub Releases، وتتوفر مديرات حزم لنظامي macOS وWindows.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "سطح المكتب",
            "طريقة الحصول": "[التنزيل من GitHub Releases](https://github.com/openchamber/openchamber/releases/latest): ‏DMG وEXE وDEB وRPM وAppImage"
          },
          {
            "الخيار": "Homebrew / winget",
            "طريقة الحصول": "`brew install --cask openchamber` أو `winget install OpenChamber.OpenChamber`"
          },
          {
            "الخيار": "VS Code",
            "طريقة الحصول": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "الخيار": "نسخة iOS التجريبية",
            "طريقة الحصول": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "`ghcr.io/openchamber/openchamber` ويتطلب كلمة مرور"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "الخيار": "أحدث إصدار",
            "طريقة الحصول": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1)، 26 ديسمبر 2026"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني برخصة MIT؛ تبرعات عبر Patreon"
          }
        ],
        "note": "تحتاج CLI ونسخة الويب إلى Node.js 24.14 أو أحدث؛ أما تطبيق سطح المكتب فلا يحتاج إلى طرفية."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تتوقف المتطلبات على طريقة التشغيل، وقبل كل شيء على وجود مزوّد نماذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "سطح المكتب",
            "ما تقوله المصادر": "macOS (Apple Silicon وIntel) وWindows وLinux (نسخ x64 وARM64)"
          },
          {
            "البند": "CLI / الويب",
            "ما تقوله المصادر": "Node.js 24.14 أو أحدث"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مزوّد واحد على الأقل، محلي أو سحابي"
          },
          {
            "البند": "الحد الأدنى للذاكرة أو GPU",
            "ما تقوله المصادر": "لا يذكره OpenChamber؛ وللنموذج المحلي متطلباته"
          }
        ],
        "note": "لا يظهر المزوّد المخصص متصلًا بالكامل إلا بمفتاح API أو متغير بيئة، حتى لو كان الخادم محليًا."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد OpenChamber",
        "numberedItems": [
          "**ثبّت** تطبيق سطح المكتب من GitHub Releases أو عبر `brew install --cask openchamber` أو `winget install OpenChamber.OpenChamber`. تحتاج CLI ونسخة الويب إلى Node.js 24.14 أو أحدث.",
          "**عيّن كلمة مرور للواجهة** إذا أمكن الوصول إليه من غير جهازك: `openchamber --ui-password <password>`.",
          "**اربط مزوّدًا.** اختر واحدًا، أو «Custom provider» لـ Ollama أو خادم متوافق مع OpenAI، وأدخل مفتاح API أو `{env:VAR_NAME}`.",
          "**افتح مشروعًا** وكلّف الوكيل بمهمة.",
          "**راجع التغييرات** سطرًا سطرًا وجرّب Multi-run على المهمة نفسها.",
          "**اربط هاتفك** برمز QR لمرة واحدة عبر Private Relay."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الموثَّقة",
        "content": [
          "**ميزات أخرى تذكرها وثائق المشروع.**"
        ],
        "items": [
          "**Leads.** وكيل يوجّه وكلاء آخرين ويتحقق من عملهم.",
          "**Fusion.** يدمج أقوى ما في عدة تشغيلات في جلسة جديدة.",
          "**Changes Walkthrough.** جولة موجَّهة في فروقات كبيرة.",
          "**MCP.** يمكن ربط خوادم Model Context Protocol.",
          "**وضع المؤسسات.** ملف سياسة يقصر محتوى المحادثات على المزوّدين المُعدّين."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "items": [
          "**تتبّع خلل.** اطلب من الوكيل إيجاده ثم راجع الإصلاح سطرًا سطرًا.",
          "**مقارنة النماذج.** أرسل المهمة إلى خمسة نماذج كحد أقصى عبر Multi-run أو ادمجها بـ Fusion.",
          "**التفويض إلى Lead.** وكيل يوجّه آخرين، مثلًا لإعادة إنتاج العطل ثم إصلاحه.",
          "**الجدولة.** شغّل أمرًا مرة أو يوميًا أو أسبوعيًا أو وفق cron.",
          "**إدارة خادم.** `openchamber status` و`openchamber logs` و`openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب سياسة الخصوصية تبقى المشاريع والمحادثات والإعدادات ومفاتيح API على حاسوبك ولا توجد حسابات لدى OpenChamber.** يتحقق التطبيق دوريًا من التحديثات ويرسل الإصدار ونظام التشغيل ونوع المعالج ونوع التطبيق ومعرّف تثبيت عشوائيًا، ويمكنك وقف إرسال المعرّف من Settings ثم General ثم Privacy.",
          "ما تكتبه يذهب إلى مزوّدي النماذج الذين تربطهم، فلا تبقى الطلبات على عتادك إلا مع مزوّد محلي. وعند تفعيل Jev يُرسل النص إلى [مزوّد التصنيف](https://docs.openchamber.dev/classification-providers/) الذي تختاره."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام Node.js قديم.** تحتاج CLI إلى 24.14 أو أحدث.",
          "**إضافة خادم محلي بلا مفتاح.** حسب الدليل قد تظهر النماذج لكن طلبات المحادثة تفشل.",
          "**استخدام `--lan` على شبكة غير موثوقة.** يشترط README شبكة موثوقة وكلمة مرور.",
          "**تشغيل AppImage دون FUSE.** يحتاج `libfuse.so.2`، وإلا فاستخدم .deb أو .rpm.",
          "**اختبار النفق أولًا.** يطلب دليل استكشاف الأخطاء فتح `http://localhost:3000` مباشرة قبل ذلك."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون الذين يستخدمون OpenCode** ويريدون بيئة مرئية مع وصول عن بُعد.",
          "**الفرق التي تقارن النماذج** على المهمة نفسها قبل اعتماد التغيير.",
          "**لا يناسب** من لن يحدّثه، فسجل النشرات يجعل التحديث مهمًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الرئيسي": "محرك الوكلاء نفسه، للطرفية أولًا"
          },
          {
            "التطبيق": "[Codeg](/ar/power-local-llm/codeg-review)",
            "المنصات": "سطح المكتب والهاتف والخادم",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "يشغّل Claude Code وCodex وOpenCode وغيرها معًا"
          },
          {
            "التطبيق": "[CloudCLI](/ar/power-local-llm/cloud-cli-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / AGPL 3.0",
            "الفرق الرئيسي": "واجهة ويب وسطح مكتب لأدوات الوكلاء مع خيار مستضاف مدفوع"
          }
        ],
        "note": "تحقق من الشروط الحالية لكل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenChamber آمن؟",
            "a": "يمكن استخدامه مع الاحتياط: استخدم 2.12.1 أو أحدث، فهو يتضمن إصلاحات النشرات المنشورة، وعيّن كلمة مرور للواجهة، وعامل تسجيل الدخول كوصول عن بُعد إلى حاسوبك."
          },
          {
            "q": "هل OpenChamber من فريق OpenCode؟",
            "a": "لا. يصرّح المشروع بأنه مستقل ولا يتبع فريق OpenCode."
          },
          {
            "q": "هل أثبّت OpenCode منفصلًا؟",
            "a": "ليس في نسخ سطح المكتب وCLI والويب فهي تتضمنه. أما إضافة VS Code فتستخدم OpenCode CLI الذي تثبّته بنفسك."
          },
          {
            "q": "هل أستخدمه من الهاتف؟",
            "a": "نعم من المتصفح أو كتطبيق ويب قابل للتثبيت؛ أما النسخ الأصلية لـ iOS وAndroid فتجريبية."
          },
          {
            "q": "هل توجد خطة مدفوعة؟",
            "a": "لم يُعثر على خطة في الصفحات المقروءة، ويطلب المشروع دعمًا طوعيًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenChamber المطورين الذين يريدون بيئة رسومية متعددة الأجهزة حول OpenCode وسيبقونها محدَّثة. قائمة النشرات الطويلة تدل على معالجة الثغرات وعلى حجم الصلاحيات التي تملكها الأداة أيضًا، فعاملها كأنها وصول عن بُعد إلى حاسوبك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — صفحات المنتج.",
          "[README](https://github.com/openchamber/openchamber#readme) — أشكال التشغيل والتثبيت.",
          "[سياسة الخصوصية](https://openchamber.dev/privacy/) — البيانات المرسلة، محدَّثة في 9 ديسمبر 2026.",
          "[نشرات الأمان](https://github.com/openchamber/openchamber/security/advisories) — الإصدارات المتأثرة والمصحَّحة.",
          "[وثائق الأمان](https://docs.openchamber.dev/security/) — كلمات المرور ووضع المؤسسات.",
          "[دليل المزوّدين](https://docs.openchamber.dev/providers/) — Ollama ونقاط الوصول المخصصة.",
          "[الإصدار 2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — التاريخ والمثبّتات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة opencode](/ar/power-local-llm/opencode-review) — المحرك الذي يقوم عليه OpenChamber.",
          "[مراجعة Codeg](/ar/power-local-llm/codeg-review) — عدة وكلاء برمجة في بيئة واحدة.",
          "[مراجعة CloudCLI](/ar/power-local-llm/cloud-cli-review) — واجهة ويب لأدوات الوكلاء.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "theme": "Coding Assistants",
    "title": "OpenChamber 评测：一个任务最多交给五个模型对比",
    "seoTitle": "OpenChamber 评测：一个任务最多交给五个模型对比",
    "intro": "[OpenChamber](https://openchamber.dev) 是一款开源（MIT）工作台，用于在自己的电脑或服务器上运行编程代理；它基于 OpenCode，与 OpenCode 团队无关联。2.12.1 版发布于 2026年12月26日。",
    "metaDescription": "OpenChamber 是免费的编程代理工作台：一个任务最多交给五个模型并对比结果。含安装、Ollama 接入、安全事项与限制。",
    "twitterDescription": "OpenChamber 是免费的编程代理工作台：一个任务最多交给五个模型并对比结果。含安装、Ollama 接入、安全事项与限制。",
    "audience": "想用桌面或浏览器工作台运行编程代理，并需要了解安全记录、本地模型和数据发送情况的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenChamber 评测",
    "targetKeywords": [
      "OpenChamber 评测",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber 安全",
      "openchamber 下载",
      "openchamber 桌面版"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据项目介绍，OpenChamber 可以把同一个编程任务同时交给最多五个模型，再比较或合并各自的成果。** 它免费并采用 MIT 许可证。登录即获得运行该应用的用户权限，请使用 2.12.1 或更高版本并设置界面密码。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 OpenChamber？",
        "answer": "因为 Multi-run 可把一个任务交给最多五个模型，各用独立会话（可选独立 worktree），方便挑选最好的结果。据[提供方指南](https://docs.openchamber.dev/providers/)，通过 Ollama 或 OpenAI 兼容的自定义提供方也能用本地模型。",
        "bullets": [
          "macOS、Windows 和 Linux 安装程序内置 OpenCode 命令行工具。",
          "另有网页应用、VS Code 扩展、CLI 和 Docker 镜像。",
          "MIT 许可证，免费，无需 OpenChamber 账号。",
          "手机应用仍为预发布：iOS 走 TestFlight，Android 为每夜构建的 APK。"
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
        "label": "安装 OpenChamber 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenChamber 是什么？",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "OpenChamber 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "文档列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "OpenChamber 是免费开源应用，为编程代理提供桌面、浏览器和编辑器中的图形工作台。"
          },
          {
            "type": "plain-terms",
            "text": "打开项目，让代理修改代码，逐行审查改动，并可在另一台设备上继续。"
          }
        ],
        "items": [
          "Multi-run 可把同一任务交给最多五个模型比较结果。",
          "定时任务和会话目标让代理在窗口关闭后继续工作。",
          "Private Relay 无需开放端口即可连接手机，官方称端到端加密。",
          "Claude Code 用户可接入本地 CLI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于官网、文档、README、隐私政策和安全公告，未对 OpenChamber 做实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenChamber 之前",
        "content": "**在真实代码上使用前，请先确认版本、密码和模型提供方。**",
        "items": [
          "安全：[安全公告](https://github.com/openchamber/openchamber/security/advisories)中有三条评为严重（critical），影响 2.10.2 之前的版本；[其中一条](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429)可让网页在未设密码的服务器上执行 shell 命令。之后一条低危公告已在 2.12.1 修复。",
          "已知问题：一条仍未关闭的用户报告称 Windows 上代理运行时进程消失。 ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "注意：代理拥有 shell 并可访问你的文件。安全政策说明，登录即获得与运行该应用的用户相同的权限。",
          "替代方案：偏好终端可选 [OpenCode](/zh/power-local-llm/opencode-review)；要同时运行多种代理可选 [Codeg](/zh/power-local-llm/codeg-review)；想给现有 CLI 加网页界面可选 [CloudCLI](/zh/power-local-llm/cloud-cli-review)。"
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "OpenChamber 是什么？",
        "content": [
          "**OpenChamber 是围绕代理引擎 OpenCode 的界面和工作流层。** 开发者称由一个小团队构建。",
          "它增加了差异审查、正在开发应用的预览、GitHub issue 与拉取请求上下文、worktree、定时任务和用量跟踪。可选的小型判断模型 Jev 用于分类提示或评估命令；文档说明默认关闭。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装程序发布在 GitHub Releases，macOS 和 Windows 也可用包管理器安装。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "桌面版",
            "获取方法": "[从 GitHub Releases 下载](https://github.com/openchamber/openchamber/releases/latest)：DMG、EXE、DEB、RPM、AppImage"
          },
          {
            "项目": "Homebrew / winget",
            "获取方法": "`brew install --cask openchamber` 或 `winget install OpenChamber.OpenChamber`"
          },
          {
            "项目": "VS Code",
            "获取方法": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "项目": "iOS 测试版",
            "获取方法": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "项目": "Docker",
            "获取方法": "`ghcr.io/openchamber/openchamber`，需设界面密码"
          },
          {
            "项目": "官网",
            "获取方法": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "项目": "最新版本",
            "获取方法": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1)，2026年12月26日"
          },
          {
            "项目": "价格",
            "获取方法": "免费，MIT 许可证；接受 Patreon 捐助"
          }
        ],
        "note": "CLI 和网页版需要 Node.js 24.14 或更高版本；桌面版无需终端。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "itemHeadings": true,
        "content": [
          "**要求取决于运行方式，首先需要一个模型提供方。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "桌面版",
            "资料说明": "macOS（Apple Silicon 与 Intel）、Windows、Linux（x64 与 ARM64 版本）"
          },
          {
            "项目": "CLI / 网页",
            "资料说明": "Node.js 24.14 或更高"
          },
          {
            "项目": "模型",
            "资料说明": "至少连接一个本地或云端提供方"
          },
          {
            "项目": "最低内存或显卡",
            "资料说明": "OpenChamber 未说明；本地模型另有要求"
          }
        ],
        "note": "即使是本地服务器，自定义提供方也需要 API 密钥或环境变量引用才显示为完全连接。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenChamber 安装步骤",
        "numberedItems": [
          "**安装：**从 GitHub Releases 下载桌面版，或运行 `brew install --cask openchamber`、`winget install OpenChamber.OpenChamber`。CLI 和网页版需要 Node.js 24.14 或更高。",
          "**设置界面密码**（若本机以外也能访问）：`openchamber --ui-password <password>`。",
          "**连接提供方。** 从列表选择，或为 Ollama 等 OpenAI 兼容服务器选 Custom provider，填写 API 密钥或 `{env:VAR_NAME}`。",
          "**打开项目**，给代理布置任务。",
          "**逐行检查改动**，并用 Multi-run 试同一任务。",
          "**配对手机**：通过 Private Relay 扫描一次性二维码。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "文档列出的功能",
        "content": [
          "**项目文档介绍的其他功能。**"
        ],
        "items": [
          "**Leads。** 一个代理指挥其他代理并检查成果。",
          "**Fusion。** 把多次运行的最佳部分合并到新会话。",
          "**Changes Walkthrough。** 对大型差异做引导讲解。",
          "**MCP。** 可连接 Model Context Protocol 服务器。",
          "**企业模式。** 策略文件把对话内容限定在已配置的提供方。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**排查缺陷。** 让代理定位问题，再逐行审查修复。",
          "**比较模型。** 用 Multi-run 把任务发给最多五个模型，或用 Fusion 合并。",
          "**交给 Lead。** 由一个代理指挥其他代理，例如复现故障并修复。",
          "**定时任务。** 提示词可执行一次、每天、每周或按 cron 运行。",
          "**管理服务器。** `openchamber status`、`openchamber logs`、`openchamber connect-url --qr`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策，项目、聊天、设置和 API 密钥保留在你的电脑上，且不存在 OpenChamber 账号。** 应用会定期检查更新，发送版本、操作系统、处理器类型、应用类型和随机安装 ID；可在 Settings、General、Privacy 中停止发送该 ID。",
          "你输入的内容会发送给所连的模型提供方，只有本地提供方能让提示词留在自己的硬件上。启用 Jev 后，文本会发送给你选择的[分类提供方](https://docs.openchamber.dev/classification-providers/)。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Node.js 版本过旧。** CLI 需要 24.14 或更高。",
          "**本地服务器不填密钥。** 指南称模型可能显示出来，但对话调用会失败。",
          "**在不可信网络使用 `--lan`。** README 要求仅在可信网络并设界面密码。",
          "**没有 FUSE 运行 AppImage。** 它需要 `libfuse.so.2`，否则请用 .deb 或 .rpm。",
          "**先测隧道。** 故障排查指南要求先直接打开 `http://localhost:3000`。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**已在使用 OpenCode**、想要可视化界面和远程访问的开发者。",
          "**需要在同一任务上比较模型**再决定改动的团队。",
          "**不适合**不打算及时更新的人：公告记录说明更新很重要。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "代理引擎本身，以终端为主"
          },
          {
            "应用": "[Codeg](/zh/power-local-llm/codeg-review)",
            "平台": "桌面、移动、服务器",
            "价格／许可证": "免费／Apache 2.0",
            "主要区别": "并行运行 Claude Code、Codex、OpenCode 等"
          },
          {
            "应用": "[CloudCLI](/zh/power-local-llm/cloud-cli-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／AGPL 3.0",
            "主要区别": "面向代理 CLI 的网页与桌面界面，含付费托管选项"
          }
        ],
        "note": "现行条款请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenChamber 安全吗？",
            "a": "做好防护就可以使用：用 2.12.1 或更高版本（包含已公开公告的修复），设置界面密码，并把登录视同对电脑的远程访问。"
          },
          {
            "q": "OpenChamber 是 OpenCode 团队的产品吗？",
            "a": "不是。项目声明自己独立，与 OpenCode 团队无关联。"
          },
          {
            "q": "需要单独安装 OpenCode 吗？",
            "a": "桌面版、CLI 和网页版已内置；VS Code 扩展使用你自行安装的 OpenCode CLI。"
          },
          {
            "q": "手机能用吗？",
            "a": "可以，通过浏览器或可安装的网页应用；iOS 和 Android 原生版仍是预发布。"
          },
          {
            "q": "有付费方案吗？",
            "a": "所读页面未发现付费方案，项目仅征求自愿支持。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要围绕 OpenCode 的图形化、多设备工作台并能保持更新，OpenChamber 适合你。较多的安全公告说明问题有人处理，也说明这个工具权限很大，请像对待电脑远程访问一样对待它。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[openchamber.dev](https://openchamber.dev)：产品页面。",
          "[README](https://github.com/openchamber/openchamber#readme)：使用形态与安装方式。",
          "[隐私政策](https://openchamber.dev/privacy/)：发送的数据，2026年12月9日更新。",
          "[安全公告](https://github.com/openchamber/openchamber/security/advisories)：受影响与修复版本。",
          "[安全文档](https://docs.openchamber.dev/security/)：密码与企业模式。",
          "[提供方指南](https://docs.openchamber.dev/providers/)：Ollama 与自定义端点。",
          "[2.12.1 发布页](https://github.com/openchamber/openchamber/releases/tag/v2.12.1)：日期与安装程序。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[opencode 评测](/zh/power-local-llm/opencode-review)：OpenChamber 所用引擎。",
          "[Codeg 评测](/zh/power-local-llm/codeg-review)：在一个工作区运行多个编程代理。",
          "[CloudCLI 评测](/zh/power-local-llm/cloud-cli-review)：代理 CLI 的网页界面。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "theme": "Coding Assistants",
    "title": "OpenChamber 리뷰: 작업 하나를 최대 5개 모델로 비교",
    "seoTitle": "OpenChamber 리뷰: 작업 하나를 최대 5개 모델로 비교",
    "intro": "[OpenChamber](https://openchamber.dev)는 코딩 에이전트를 내 컴퓨터나 서버에서 실행하는 오픈소스(MIT) 작업 환경입니다. OpenCode를 기반으로 하며 OpenCode 팀과는 관련이 없습니다. 2.12.1 버전은 2026년 12월 26일에 출시되었습니다.",
    "metaDescription": "OpenChamber는 무료 코딩 에이전트 작업 환경입니다. 작업 하나를 최대 5개 모델에 맡겨 비교합니다. 설치, Ollama 설정, 보안과 한계.",
    "twitterDescription": "OpenChamber는 무료 코딩 에이전트 작업 환경입니다. 작업 하나를 최대 5개 모델에 맡겨 비교합니다. 설치, Ollama 설정, 보안과 한계.",
    "audience": "코딩 에이전트를 데스크톱이나 브라우저에서 쓰려 하며 보안 이력, 로컬 모델, 전송 데이터를 알아야 하는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenChamber 리뷰",
    "targetKeywords": [
      "OpenChamber 리뷰",
      "openchamber",
      "openchamber opencode",
      "openchamber ollama",
      "openchamber 보안",
      "openchamber 다운로드",
      "openchamber 데스크톱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChamber는 프로젝트에 따르면 코딩 작업 하나를 최대 5개 모델에 동시에 맡기고 각 결과를 비교하거나 합칠 수 있습니다.** 무료이며 MIT 라이선스입니다. 로그인하면 앱을 실행하는 사용자의 권한을 갖게 되므로 2.12.1 이상을 쓰고 UI 비밀번호를 설정하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenChamber를 써 볼 이유는?",
        "answer": "Multi-run이 작업 하나를 최대 5개 모델에 각각의 세션(원하면 별도 worktree)으로 맡겨 가장 좋은 결과를 고를 수 있기 때문입니다. [제공자 가이드](https://docs.openchamber.dev/providers/)에 따르면 Ollama나 OpenAI 호환 사용자 지정 제공자로 로컬 모델도 쓸 수 있습니다.",
        "bullets": [
          "macOS, Windows, Linux 설치 파일에는 OpenCode 명령줄 도구가 포함됩니다.",
          "웹 앱, VS Code 확장, CLI, Docker 이미지도 있습니다.",
          "MIT 라이선스의 무료 도구이며 OpenChamber 계정이 없습니다.",
          "휴대폰 앱은 사전 공개판입니다. iOS는 TestFlight, Android는 야간 빌드 APK입니다."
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
        "label": "OpenChamber 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenChamber란 무엇인가",
        "anchor": "what-is-openchamber"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "OpenChamber 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "문서에 있는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "누구에게 맞는가",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenChamber는 데스크톱, 브라우저, 편집기에서 코딩 에이전트를 그래픽 환경으로 다루는 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로젝트를 열고 에이전트에 수정을 맡긴 뒤 줄 단위로 검토하고 다른 기기에서 이어서 작업합니다."
          }
        ],
        "items": [
          "Multi-run은 한 작업을 최대 다섯 모델에 맡겨 결과를 비교합니다.",
          "예약 작업과 세션 목표로 창을 닫아도 에이전트가 계속 작업합니다.",
          "Private Relay는 포트를 열지 않고 휴대폰을 연결하며 종단 간 암호화라고 설명됩니다.",
          "Claude Code 사용자는 로컬 CLI를 연결할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 문서, README, 개인정보 처리방침, 보안 권고를 바탕으로 하며 OpenChamber를 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenChamber 설치 전에",
        "content": "**실제 코드에 쓰기 전에 버전, 비밀번호, 모델 제공자를 확인하십시오.**",
        "items": [
          "보안: [보안 권고](https://github.com/openchamber/openchamber/security/advisories)에는 2.10.2 이전에 해당하는 심각(critical) 등급이 3건 있으며, [그중 하나](https://github.com/openchamber/openchamber/security/advisories/GHSA-546q-3fq7-2429)는 비밀번호가 없는 서버에서 웹페이지가 셸 명령을 실행할 수 있게 했습니다. 이후의 낮은 등급 1건은 2.12.1에서 수정됐습니다.",
          "알려진 문제: 에이전트 실행 중 Windows 프로세스가 사라진다는 사용자 보고가 아직 열려 있습니다. ([#7835](https://github.com/openchamber/openchamber/issues/7835))",
          "주의: 에이전트는 셸과 파일에 접근합니다. 보안 정책은 로그인하면 앱을 실행하는 사용자와 같은 권한을 갖는다고 밝힙니다.",
          "대안: 터미널 에이전트는 [OpenCode](/ko/power-local-llm/opencode-review), 여러 종류의 에이전트는 [Codeg](/ko/power-local-llm/codeg-review), 기존 CLI의 웹 화면은 [CloudCLI](/ko/power-local-llm/cloud-cli-review)."
        ]
      },
      "overview": {
        "id": "what-is-openchamber",
        "title": "OpenChamber란 무엇인가",
        "content": [
          "**OpenChamber는 에이전트 엔진 OpenCode를 감싸는 화면과 작업 계층입니다.** 제작자는 소규모 팀이 만든다고 밝힙니다.",
          "diff 검토, 만드는 앱의 미리보기, GitHub 이슈와 풀 리퀘스트 맥락, worktree, 예약 작업, 사용량 추적을 더합니다. 선택 사항인 소형 판단 모델 Jev는 프롬프트를 분류하거나 명령을 평가하며, 문서에 따르면 직접 켜기 전에는 꺼져 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**설치 파일은 GitHub Releases에 있으며 macOS와 Windows는 패키지 관리자도 쓸 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "받는 방법": "[GitHub Releases에서 다운로드](https://github.com/openchamber/openchamber/releases/latest): DMG, EXE, DEB, RPM, AppImage"
          },
          {
            "항목": "Homebrew / winget",
            "받는 방법": "`brew install --cask openchamber` 또는 `winget install OpenChamber.OpenChamber`"
          },
          {
            "항목": "VS Code",
            "받는 방법": "[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=fedaykindev.openchamber)"
          },
          {
            "항목": "iOS 베타",
            "받는 방법": "[TestFlight](https://testflight.apple.com/join/5ek6GU1E)"
          },
          {
            "항목": "Docker",
            "받는 방법": "`ghcr.io/openchamber/openchamber`, UI 비밀번호 필요"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[openchamber.dev](https://openchamber.dev)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[openchamber.dev/privacy](https://openchamber.dev/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/openchamber/openchamber](https://github.com/openchamber/openchamber)"
          },
          {
            "항목": "최신 버전",
            "받는 방법": "[2.12.1](https://github.com/openchamber/openchamber/releases/tag/v2.12.1), 2026년 12월 26일"
          },
          {
            "항목": "가격",
            "받는 방법": "무료, MIT 라이선스, Patreon 후원"
          }
        ],
        "note": "CLI와 웹 버전은 Node.js 24.14 이상이 필요하며 데스크톱 앱은 터미널이 필요 없습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**필요 사항은 실행 방식에 따라 다르며 무엇보다 모델 제공자가 있어야 합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "출처의 설명": "macOS(Apple Silicon 및 Intel), Windows, Linux(x64 및 ARM64 빌드)"
          },
          {
            "항목": "CLI / 웹",
            "출처의 설명": "Node.js 24.14 이상"
          },
          {
            "항목": "모델",
            "출처의 설명": "로컬 또는 클라우드 제공자 하나 이상"
          },
          {
            "항목": "최소 RAM 또는 GPU",
            "출처의 설명": "OpenChamber는 명시하지 않음. 로컬 모델은 별도 요건이 있음"
          }
        ],
        "note": "사용자 지정 제공자는 로컬 서버라도 API 키나 환경 변수 참조가 있어야 완전히 연결된 것으로 표시됩니다."
      },
      "setup": {
        "id": "setup",
        "title": "OpenChamber 설치 방법",
        "numberedItems": [
          "**설치:** GitHub Releases의 데스크톱 앱이나 `brew install --cask openchamber`, `winget install OpenChamber.OpenChamber`. CLI와 웹 버전은 Node.js 24.14 이상이 필요합니다.",
          "**UI 비밀번호 설정**(내 컴퓨터 밖에서 접속 가능하면): `openchamber --ui-password <password>`.",
          "**제공자 연결.** 목록에서 고르거나, Ollama 등 OpenAI 호환 서버는 Custom provider를 선택해 API 키나 `{env:VAR_NAME}`를 입력합니다.",
          "**프로젝트를 열고** 에이전트에게 작업을 맡깁니다.",
          "**변경 사항을 줄 단위로 검토하고** 같은 작업을 Multi-run으로 시도합니다.",
          "**휴대전화 연결:** Private Relay의 일회용 QR 코드를 사용합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "문서에 있는 기능",
        "content": [
          "**프로젝트 문서에 있는 그 밖의 기능입니다.**"
        ],
        "items": [
          "**Leads.** 한 에이전트가 다른 에이전트를 지휘하고 결과를 확인합니다.",
          "**Fusion.** 여러 실행의 좋은 부분을 새 세션으로 합칩니다.",
          "**Changes Walkthrough.** 큰 diff를 순서대로 안내합니다.",
          "**MCP.** Model Context Protocol 서버를 연결할 수 있습니다.",
          "**기업 모드.** 정책 파일로 대화 내용을 설정한 제공자에게만 보냅니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예시",
        "items": [
          "**버그 추적.** 에이전트가 원인을 찾게 한 뒤 수정안을 줄 단위로 검토합니다.",
          "**모델 비교.** Multi-run으로 최대 5개 모델에 작업을 보내거나 Fusion으로 합칩니다.",
          "**Lead에게 위임.** 한 에이전트가 다른 에이전트를 지휘해 오류를 재현하고 고칩니다.",
          "**예약 실행.** 프롬프트를 한 번, 매일, 매주, cron으로 실행합니다.",
          "**서버 관리.** `openchamber status`, `openchamber logs`, `openchamber connect-url --qr`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 처리방침에 따르면 프로젝트, 채팅, 설정, API 키는 내 컴퓨터에 남으며 OpenChamber 계정은 없습니다.** 앱은 주기적으로 업데이트를 확인하면서 버전, 운영체제, 프로세서 유형, 앱 종류, 임의 설치 ID를 보냅니다. ID 전송은 Settings, General, Privacy에서 끌 수 있습니다.",
          "입력한 내용은 연결한 모델 제공자에게 전달되므로 로컬 제공자를 써야 프롬프트가 내 장비에 남습니다. Jev를 켜면 선택한 [분류 제공자](https://docs.openchamber.dev/classification-providers/)에게 텍스트가 전송됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**오래된 Node.js 사용.** CLI는 24.14 이상이 필요합니다.",
          "**키 없이 로컬 서버 추가.** 가이드에 따르면 모델이 보여도 채팅 호출이 실패할 수 있습니다.",
          "**신뢰할 수 없는 네트워크에서 `--lan`.** README는 신뢰할 수 있는 네트워크와 비밀번호를 요구합니다.",
          "**FUSE 없이 AppImage 실행.** `libfuse.so.2`가 필요하며, 없으면 .deb나 .rpm을 쓰십시오.",
          "**터널부터 시험하기.** 문제 해결 문서는 먼저 `http://localhost:3000`을 직접 열라고 안내합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞는가",
        "items": [
          "**이미 OpenCode를 쓰며** 시각적 환경과 원격 접속을 원하는 개발자.",
          "**같은 작업으로 모델을 비교한 뒤** 변경을 고르는 팀.",
          "**업데이트를 챙기지 않을 분**에게는 맞지 않습니다. 권고 이력상 업데이트가 중요합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "에이전트 엔진 자체, 터미널 중심"
          },
          {
            "앱": "[Codeg](/ko/power-local-llm/codeg-review)",
            "플랫폼": "데스크톱, 모바일, 서버",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "핵심 차이": "Claude Code, Codex, OpenCode 등을 함께 실행"
          },
          {
            "앱": "[CloudCLI](/ko/power-local-llm/cloud-cli-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / AGPL 3.0",
            "핵심 차이": "에이전트 CLI용 웹·데스크톱 화면, 유료 호스팅 옵션"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenChamber는 안전합니까?",
            "a": "대비하면 사용할 수 있습니다. 공개된 권고의 수정이 포함된 2.12.1 이상을 쓰고, UI 비밀번호를 설정하며, 로그인은 컴퓨터 원격 접속과 같게 취급하십시오."
          },
          {
            "q": "OpenCode 팀이 만든 제품입니까?",
            "a": "아닙니다. 프로젝트는 독립적이며 OpenCode 팀과 관련이 없다고 밝힙니다."
          },
          {
            "q": "OpenCode를 따로 설치해야 합니까?",
            "a": "데스크톱, CLI, 웹 버전에는 포함되어 있습니다. VS Code 확장은 직접 설치한 OpenCode CLI를 사용합니다."
          },
          {
            "q": "휴대폰에서 쓸 수 있습니까?",
            "a": "브라우저나 설치형 웹 앱으로 가능합니다. iOS와 Android 네이티브 빌드는 사전 공개판입니다."
          },
          {
            "q": "유료 요금제가 있습니까?",
            "a": "읽은 페이지에서는 찾지 못했으며 프로젝트는 자발적 후원을 요청합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenCode를 중심으로 한 그래픽 다중 기기 환경을 원하고 최신 상태를 유지할 개발자에게 알맞습니다. 긴 권고 목록은 결함이 처리되고 있음을 보여 주는 동시에 이 도구의 권한이 크다는 점도 보여 줍니다. 컴퓨터 원격 접속처럼 다루십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[openchamber.dev](https://openchamber.dev) — 제품 페이지.",
          "[README](https://github.com/openchamber/openchamber#readme) — 실행 형태와 설치.",
          "[개인정보 처리방침](https://openchamber.dev/privacy/) — 전송 데이터, 2026년 12월 9일 갱신.",
          "[보안 권고](https://github.com/openchamber/openchamber/security/advisories) — 영향 버전과 수정 버전.",
          "[보안 문서](https://docs.openchamber.dev/security/) — 비밀번호와 기업 모드.",
          "[제공자 안내서](https://docs.openchamber.dev/providers/) — Ollama와 사용자 지정 엔드포인트.",
          "[2.12.1 릴리스](https://github.com/openchamber/openchamber/releases/tag/v2.12.1) — 날짜와 설치 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[opencode 리뷰](/ko/power-local-llm/opencode-review) — OpenChamber의 기반 엔진.",
          "[Codeg 리뷰](/ko/power-local-llm/codeg-review) — 여러 코딩 에이전트를 한 환경에서.",
          "[CloudCLI 리뷰](/ko/power-local-llm/cloud-cli-review) — 에이전트 CLI용 웹 화면.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
