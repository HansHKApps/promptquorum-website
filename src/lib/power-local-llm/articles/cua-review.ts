// Cua Review
// Slug: cua-review
// Sources read 2026-12-25, no hands-on testing: cua.ai (home, pricing, privacy-policy, docs: quickstart, permissions, operate, local models, platform support,
// telemetry), github.com/trycua/cua (README, releases cua-spaces-v0.45.8 and cua-driver-rs-v0.86.0, security advisories). trycua.com 301-redirects to cua.ai. Pricing is vendor-billed USD SaaS.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://cua.ai",
    "nugget": {
      "angle": "background computer use without taking over the pointer",
      "fact": "The README says Cua Driver background delivery lets agents work without moving your pointer or taking focus when the app and platform support it.",
      "sourceUrl": "https://github.com/trycua/cua",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua Review: Agents Use Your Apps in the Background",
    "seoTitle": "Cua Review: Agents Use Your Apps in the Background",
    "intro": "[Cua](https://cua.ai) is an open-source toolkit from Cua AI, Inc. for agents that operate computers; its core is Cua Driver. This review covers setup, local models, permissions, usage and alternatives.",
    "metaDescription": "Cua review: free MIT driver that lets AI agents operate desktop apps in the background on macOS, Windows and Linux, with local models too. Setup.",
    "twitterDescription": "Cua review: free MIT driver that lets AI agents operate desktop apps in the background on macOS, Windows and Linux, with local models too. Setup.",
    "audience": "Developers who want a coding agent to operate desktop apps and want to know what it may do without asking.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cua review",
    "targetKeywords": [
      "cua review",
      "cua driver",
      "trycua cua",
      "computer use agent local",
      "cua driver ollama",
      "cua permissions"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driver lets your coding agent operate native desktop apps and browsers in the background: it works without moving your pointer or taking focus where the app and platform support it ([README](https://github.com/trycua/cua)).** It is MIT-licensed, runs on macOS, Windows and Linux and works with local models through Ollama or llama.cpp. Choose a [permission mode](https://cua.ai/docs/cua-driver/guides/permissions) before the first task: the default one acts without prompts.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Cua run with a local model?",
        "answer": "Yes. The project has a guide for driving apps with a model on your own machine through Ollama or llama.cpp. It advises a context window of at least 64K and keeping the tool list small.",
        "bullets": [
          "Operates apps in the background where the app and platform support it.",
          "Cua Driver and Lume are MIT-licensed.",
          "macOS needs Accessibility and Screen Recording permission.",
          "Cua Spaces is source-available under FSL-1.1-MIT and in maintenance mode."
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
        "label": "Before You Install Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Cua?",
        "anchor": "what-is-cua"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Cua is a set of open-source tools that lets AI agents use desktop apps and run tasks in local or cloud sandboxes."
          },
          {
            "type": "plain-terms",
            "text": "You install a driver, connect your coding agent, and it can then operate programs on your screen."
          }
        ],
        "items": [
          "Background control: works without moving your pointer where the app and platform support it.",
          "Core: Cua Driver runs on macOS, Windows and Linux.",
          "Three permission modes: standard, bounded with a manifest, and unrestricted.",
          "Cost: the code is free; hosted relay plans and Cua Cloud are paid.",
          "Releases: Cua Spaces 0.46.70 (1 January 2027), Cua Driver 0.91.1 (31 December 2026, flagged pre-release)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Cua. This review rests on the project’s repository, documentation and issue tracker."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Cua",
        "content": "**An agent with desktop access can do real things on your computer, so set the permission mode before the first task.**",
        "items": [
          "Read the permission mode first: the default lets input and recording run without prompts. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "Known limit: the [platform page](https://cua.ai/docs/cua-driver/concepts/platform-support) lists Linux Wayland gaps, and KDE and Hyprland support as experimental.",
          "Be careful: the README says the deprecated cuabot package has known security issues and tells users not to run it.",
          "Alternatives: [Browser Use](/power-local-llm/browser-use-review), [usecomputer](/power-local-llm/usecomputer-review) or [Open Interpreter](/power-local-llm/open-interpreter-review)."
        ],
        "note": "Read on 1 January 2027 in the maker’s documentation."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "What Is Cua?",
        "content": [
          "**Cua is a repository of related tools: Cua Driver for operating the computer you are on, Lume for macOS and Linux virtual machines on Apple Silicon, and a Cua SDK and CLI for local sandboxes.** It also holds Cua Spaces, a desktop app for giving agents full desktops on machines you own, and Cua Bench for evaluating agents.",
          "The maker is Cua AI, Inc. The website at trycua.com now redirects to [cua.ai](https://cua.ai). The README says you bring your own agent and model; the code is at [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "itemHeadings": true,
        "content": [
          "**Cua Driver installs with one script, and Cua Spaces has signed installers for macOS plus builds for Windows and Linux.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Driver (macOS, Linux)",
            "How to get it": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "Option": "Driver (Windows)",
            "How to get it": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "Option": "Spaces installers",
            "How to get it": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "Option": "Website",
            "How to get it": "[cua.ai](https://cua.ai)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "Versions read: Cua Spaces 0.46.70 of 1 January 2027 and Cua Driver 0.91.1 of 31 December 2026 (pre-release flag), per GitHub. Read an install script before you pipe it into a shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "itemHeadings": true,
        "content": [
          "**Requirements depend on the part you use; the driver needs a desktop session and, on macOS, two system permissions.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "macOS 14+, Windows 10/11 or 64-bit Linux with X11, a supported Wayland compositor or XWayland, and AT-SPI 2"
          },
          {
            "Item": "macOS permissions",
            "What the sources say": "Accessibility and Screen Recording"
          },
          {
            "Item": "Agent",
            "What the sources say": "One that supports MCP or skills, such as Claude Code or Codex"
          },
          {
            "Item": "Local model",
            "What the sources say": "Ollama or llama.cpp, at least 64K context"
          },
          {
            "Item": "macOS Spaces",
            "What the sources say": "macOS 26 or later on Apple Silicon"
          },
          {
            "Item": "Price",
            "What the sources say": "Free $0; Pro $18 per month, or $15 billed yearly; Teams $30 per seat, or $25 yearly"
          }
        ],
        "note": "The plans cover the hosted relay for reaching your computers from elsewhere. No RAM or graphics memory figure was found for running local models."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Install Cua Driver with the script below (macOS, Linux) or the PowerShell line (Windows); read the [quickstart](https://cua.ai/docs/cua-driver/quickstart) first.",
          "On macOS, run `cua-driver permissions grant` and allow Accessibility and Screen Recording.",
          "Check the desktop is reachable with `cua-driver status` and `cua-driver doctor`.",
          "The installer connects Claude Code, Codex and Factory Droid if present; run `cua-driver connect` again after adding one.",
          "Pick a [permission mode](https://cua.ai/docs/cua-driver/guides/permissions) before real work.",
          "Start a fresh agent session and ask it to compute 6 × 7 in Calculator."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Background control.** The driver can work without moving your pointer where the app and platform support it.",
          "**CLI, MCP and SDKs.** Python, TypeScript and Rust SDKs are listed.",
          "**Local sandboxes.** Containers and virtual machines can be created from the CLI or Python.",
          "**Text-only models.** A flag lets the agent work from the accessibility tree without screenshots.",
          "**Three permission modes.** Standard, bounded with a manifest, and unrestricted."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The driver works on your machine; what the model sees depends on the model you connect, so a cloud model receives screen content.** For the Spaces relay, the Cua website says the relay can read traffic as it passes, though it does not store it.",
          "Usage telemetry is on by default. The docs say it is content-free, without prompts, typed text, screenshots or file paths, and it goes to an EU endpoint of PostHog. Run `cua-driver telemetry disable` or set `DO_NOT_TRACK=1` to stop it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The [permission guide](https://cua.ai/docs/cua-driver/guides/permissions) states that the unrestricted mode gives no protection against prompt injection; use it only on disposable machines."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Check a result in a desktop app.** The tutorial has the agent use Calculator and confirm it shows 42.",
          "**Test a desktop build.** Let a coding agent click through your own app and report what it sees.",
          "**Run on a local model.** The [guide](https://cua.ai/docs/cua-driver/guides/local-models) uses Muse Glimmer 30B with Claude Code as harness through Ollama or llama.cpp.",
          "**Record what the agent did.** Recording is built into the driver."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving the default mode for unattended runs.** Use `bounded` with a reviewed manifest.",
          "**Stale macOS grants.** If the app is enabled but status reports `false`, [reset the permissions](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**Too small a context.** The local-model guide asks for at least 64K and a short tool list.",
          "**Running from the wrong session.** Start the driver in the desktop session you want the agent to drive."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers** who want a coding agent to test or operate desktop apps.",
          "**Local-model users** who can manage context size and accept rougher results than with large cloud models.",
          "**Teams that can isolate the agent** in a virtual machine or a spare computer."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Cautions",
        "items": [
          "The unrestricted mode gives no protection against prompt injection; the permission guide limits it to disposable or fully trusted machines.",
          "**Advisories.** The [security advisories](https://github.com/trycua/cua/security/advisories) include two high ones for the deprecated cua-agent package, fixed in 0.9.1.",
          "**Licences.** Parts are FSL-1.1-MIT and an optional perception extension includes an AGPL-3.0 model; check before redistributing."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Browser Use](/power-local-llm/browser-use-review)",
            "License": "MIT",
            "Key difference": "Browser automation for agents"
          },
          {
            "Tool": "[usecomputer](/power-local-llm/usecomputer-review)",
            "License": "MIT",
            "Key difference": "Screen and input control CLI"
          },
          {
            "Tool": "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            "License": "Apache 2.0",
            "Key difference": "Runs code on your computer through a model"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Cua safe to use?",
            "a": "It depends on the mode you set. The default standard mode runs input and recording without prompts; use bounded mode with a manifest, or a separate virtual machine, for unattended work."
          },
          {
            "q": "Is Cua free?",
            "a": "The driver, SDK and Lume are MIT-licensed. Cua Spaces is free on your own computers; hosted relay plans above the free limits and Cua Cloud cost money."
          },
          {
            "q": "Is Cua Spaces still developed?",
            "a": "The README calls it maintenance mode, with no new features, although releases continue."
          },
          {
            "q": "Which operating systems does it support?",
            "a": "macOS, Windows and Linux for the driver; Lume needs Apple Silicon."
          },
          {
            "q": "Who makes Cua?",
            "a": "Cua AI, Inc., which gives an address in Dover, Delaware, in its privacy notice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cua suits developers who want agents to work in real desktop apps and are ready to set boundaries. Use the bounded mode or a separate virtual machine, switch off telemetry if you do not want it, and remember that a cloud model sees what the agent sees."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Cua website](https://cua.ai) — product pages.",
          "[Cua repository and README](https://github.com/trycua/cua#readme) — README with licences and deprecated packages.",
          "[Permission modes](https://cua.ai/docs/cua-driver/guides/permissions) — permission modes and their limits.",
          "[Operate Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetry and daemon operation.",
          "[Local models guide](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama and llama.cpp setup.",
          "[Pricing](https://cua.ai/pricing) — relay plans, read 1 January 2027.",
          "[Privacy policy](https://cua.ai/privacy-policy) — company name and address.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Browser Use](/power-local-llm/browser-use-review) — Browser automation for agents",
          "[usecomputer](/power-local-llm/usecomputer-review) — Screen and input control CLI",
          "[Open Interpreter](/power-local-llm/open-interpreter-review) — Runs code on your computer through a model",
          "[Local AI software directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cua Review: Agents Use Your Apps in the Background",
      "description": "Cua review: free MIT driver that lets AI agents operate desktop apps in the background on macOS, Windows and Linux, with local models too. Setup.",
      "url": "https://www.promptquorum.com/power-local-llm/cua-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Cua",
          "url": "https://cua.ai",
          "operatingSystem": "macOS, Windows, Linux",
          "license": "MIT (parts FSL-1.1-MIT)",
          "softwareVersion": "0.45.8"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cua-review"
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
          "name": "Cua Review",
          "item": "https://www.promptquorum.com/power-local-llm/cua-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua Review: Agenten bedienen Apps im Hintergrund",
    "seoTitle": "Cua Review: Agenten bedienen Apps im Hintergrund",
    "intro": "[Cua](https://cua.ai) ist ein quelloffenes Toolkit von Cua AI, Inc. für Agenten, die Computer bedienen; Kern ist Cua Driver. Hier geht es um Einrichtung, lokale Modelle, Berechtigungen, Nutzung und Alternativen.",
    "metaDescription": "Cua Review: kostenloser MIT-Treiber, mit dem KI-Agenten Apps im Hintergrund bedienen, unter macOS, Windows, Linux und mit lokalen Modellen. Anleitung.",
    "twitterDescription": "Cua Review: kostenloser MIT-Treiber, mit dem KI-Agenten Apps im Hintergrund bedienen, unter macOS, Windows, Linux und mit lokalen Modellen. Anleitung.",
    "audience": "Entwickler, die einen Coding-Agenten Desktop-Programme bedienen lassen und wissen wollen, was er ohne Rückfrage darf.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cua rezension",
    "targetKeywords": [
      "cua rezension",
      "cua driver",
      "trycua cua",
      "computer use agent lokal",
      "cua driver ollama",
      "cua berechtigungen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Mit Cua Driver bedient Ihr Coding-Agent native Desktop-Apps und Browser im Hintergrund: ohne Ihren Mauszeiger zu bewegen oder den Fokus zu übernehmen, soweit App und Plattform das unterstützen ([README](https://github.com/trycua/cua)).** Er steht unter MIT-Lizenz, läuft unter macOS, Windows und Linux und arbeitet mit lokalen Modellen über Ollama oder llama.cpp. Wählen Sie vor der ersten Aufgabe einen [Berechtigungsmodus](https://cua.ai/docs/cua-driver/guides/permissions): Der Standard handelt ohne Rückfragen.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Cua mit einem lokalen Modell?",
        "answer": "Ja. Es gibt eine Anleitung, um Programme mit einem Modell auf dem eigenen Rechner über Ollama oder llama.cpp zu steuern. Empfohlen werden mindestens 64K Kontext und eine kleine Werkzeugliste.",
        "bullets": [
          "Bedient Apps im Hintergrund, soweit App und Plattform es unterstützen.",
          "Cua Driver und Lume stehen unter MIT-Lizenz.",
          "macOS braucht Bedienungshilfen und Bildschirmaufnahme.",
          "Cua Spaces ist unter FSL-1.1-MIT einsehbar und im Wartungsmodus."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Cua?",
        "anchor": "what-is-cua"
      },
      {
        "label": "Bezug und Download",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Cua ist eine Sammlung quelloffener Werkzeuge, mit denen KI-Agenten Desktop-Programme nutzen und Aufgaben in lokalen oder Cloud-Sandboxes ausführen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren einen Treiber, verbinden Ihren Coding-Agenten, und er kann Programme auf Ihrem Bildschirm bedienen."
          }
        ],
        "items": [
          "Im Hintergrund: arbeitet ohne Ihren Mauszeiger zu bewegen, soweit App und Plattform es unterstützen.",
          "Kern: Cua Driver läuft unter macOS, Windows und Linux.",
          "Drei Berechtigungsmodi: standard, bounded mit Manifest und unrestricted.",
          "Kosten: Der Code ist kostenlos; gehostete Relay-Tarife und Cua Cloud kosten Geld.",
          "Versionen: Cua Spaces 0.46.70 (1. Januar 2027), Cua Driver 0.91.1 (31. Dezember 2026, als Vorabversion markiert)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Cua nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Liste des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Cua",
        "content": "**Ein Agent mit Desktop-Zugriff kann auf Ihrem Rechner echte Dinge tun; legen Sie den Modus vor der ersten Aufgabe fest.**",
        "items": [
          "Zuerst den Modus prüfen: Im Standard laufen Eingaben und Aufzeichnung ohne Rückfragen. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "Bekannte Grenze: Die [Plattformseite](https://cua.ai/docs/cua-driver/concepts/platform-support) nennt Lücken unter Linux Wayland und bezeichnet KDE- und Hyprland-Unterstützung als experimentell.",
          "Vorsicht: Laut README hat das eingestellte Paket cuabot bekannte Sicherheitsprobleme und soll nicht ausgeführt werden.",
          "Alternativen: [Browser Use](/de/power-local-llm/browser-use-review), [usecomputer](/de/power-local-llm/usecomputer-review) oder [Open Interpreter](/de/power-local-llm/open-interpreter-review)."
        ],
        "note": "Gelesen am 1. Januar 2027 in der Dokumentation des Herstellers."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "Was ist Cua?",
        "content": [
          "**Cua ist ein Repository verwandter Werkzeuge: Cua Driver zum Bedienen des eigenen Rechners, Lume für macOS- und Linux-VMs auf Apple Silicon sowie Cua SDK und CLI für lokale Sandboxes.** Dazu kommen die Desktop-App Cua Spaces, die Agenten eigene Desktops auf Ihren Geräten gibt, und Cua Bench zur Bewertung von Agenten.",
          "Hersteller ist Cua AI, Inc. Die Adresse trycua.com leitet inzwischen auf [cua.ai](https://cua.ai) weiter. Agent und Modell bringen Sie laut README selbst mit; der Code liegt unter [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Download",
        "itemHeadings": true,
        "content": [
          "**Cua Driver wird mit einem Skript installiert, Cua Spaces hat signierte Installationsprogramme für macOS sowie Builds für Windows und Linux.**"
        ],
        "columns": [
          "Weg",
          "So bekommst du es"
        ],
        "rows": [
          {
            "Weg": "Driver (macOS, Linux)",
            "So bekommst du es": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "Weg": "Driver (Windows)",
            "So bekommst du es": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "Weg": "Spaces-Installer",
            "So bekommst du es": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "Weg": "Website",
            "So bekommst du es": "[cua.ai](https://cua.ai)"
          },
          {
            "Weg": "Quellcode",
            "So bekommst du es": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "Weg": "Datenschutzerklärung",
            "So bekommst du es": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "Gelesene Versionen: Cua Spaces 0.46.70 vom 1. Januar 2027 und Cua Driver 0.91.1 vom 31. Dezember 2026 (Vorabmarkierung), laut GitHub. Lesen Sie ein Installationsskript, bevor Sie es an eine Shell übergeben."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**Die Voraussetzungen hängen vom genutzten Teil ab; der Treiber braucht eine Desktop-Sitzung und unter macOS zwei Systemrechte.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Laut Quellen": "macOS 14+, Windows 10/11 oder 64-Bit-Linux mit X11, unterstütztem Wayland-Compositor oder XWayland und AT-SPI 2"
          },
          {
            "Punkt": "macOS-Rechte",
            "Laut Quellen": "Bedienungshilfen und Bildschirmaufnahme"
          },
          {
            "Punkt": "Agent",
            "Laut Quellen": "Mit MCP- oder Skill-Unterstützung, etwa Claude Code oder Codex"
          },
          {
            "Punkt": "Lokales Modell",
            "Laut Quellen": "Ollama oder llama.cpp, mindestens 64K Kontext"
          },
          {
            "Punkt": "macOS-Spaces",
            "Laut Quellen": "macOS 26 oder neuer auf Apple Silicon"
          },
          {
            "Punkt": "Preis",
            "Laut Quellen": "Gratis 0 $; Pro 18 $ im Monat, jährlich 15 $; Teams 30 $ je Platz, jährlich 25 $"
          }
        ],
        "note": "Die Tarife betreffen das gehostete Relay für den Zugriff von außen. Zum RAM- oder Grafikspeicherbedarf lokaler Modelle wurde nichts gefunden. Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "Cua Driver mit dem Skript unten (macOS, Linux) oder der PowerShell-Zeile (Windows) installieren; vorher den [Quickstart](https://cua.ai/docs/cua-driver/quickstart) lesen.",
          "Unter macOS `cua-driver permissions grant` ausführen und Bedienungshilfen sowie Bildschirmaufnahme erlauben.",
          "Mit `cua-driver status` und `cua-driver doctor` prüfen, ob der Desktop erreichbar ist.",
          "Der Installer verbindet Claude Code, Codex und Factory Droid, falls vorhanden; nach neuer Installation `cua-driver connect` erneut ausführen.",
          "Vor echter Arbeit einen [Berechtigungsmodus](https://cua.ai/docs/cua-driver/guides/permissions) wählen.",
          "Eine neue Agentensitzung starten und 6 × 7 im Taschenrechner berechnen lassen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "items": [
          "**Hintergrundsteuerung.** Der Treiber kann arbeiten, ohne Ihren Mauszeiger zu bewegen, sofern App und Plattform das erlauben.",
          "**CLI, MCP und SDKs.** Genannt werden SDKs für Python, TypeScript und Rust.",
          "**Lokale Sandboxes.** Container und VMs lassen sich per CLI oder Python anlegen.",
          "**Reine Textmodelle.** Eine Option lässt den Agenten mit dem Barrierefreiheitsbaum statt Screenshots arbeiten.",
          "**Drei Berechtigungsmodi.** Standard, bounded mit Manifest und unrestricted."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Der Treiber arbeitet auf Ihrem Rechner; was das Modell sieht, hängt vom angeschlossenen Modell ab, ein Cloud-Modell erhält also Bildschirminhalte.** Zum Spaces-Relay schreibt die Cua-Website, dass das Relay den Verkehr beim Durchleiten lesen kann, ihn aber nicht speichert.",
          "Die Nutzungstelemetrie ist voreingestellt. Laut Dokumentation enthält sie keine Inhalte, also keine Prompts, Eingaben, Screenshots oder Dateipfade, und geht an einen EU-Endpunkt von PostHog. `cua-driver telemetry disable` oder `DO_NOT_TRACK=1` schalten sie ab."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die [Berechtigungsanleitung](https://cua.ai/docs/cua-driver/guides/permissions) stellt klar, dass der Modus unrestricted keinen Schutz vor Prompt-Injection bietet; nutzen Sie ihn nur auf Wegwerfsystemen."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ergebnis in einer Desktop-App prüfen.** Im Tutorial nutzt der Agent den Taschenrechner und bestätigt die 42.",
          "**Eigenen Desktop-Build testen.** Ein Coding-Agent klickt durch Ihre App und berichtet, was er sieht.",
          "**Mit lokalem Modell arbeiten.** Die [Anleitung](https://cua.ai/docs/cua-driver/guides/local-models) nutzt Muse Glimmer 30B mit Claude Code als Harness über Ollama oder llama.cpp.",
          "**Aufzeichnen, was der Agent tat.** Die Aufzeichnung ist im Treiber enthalten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Standardmodus bei unbeaufsichtigten Läufen.** `bounded` mit geprüftem Manifest verwenden.",
          "**Veraltete macOS-Freigaben.** Ist die App aktiviert, aber der Status `false`, die [Berechtigungen zurücksetzen](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**Zu kleiner Kontext.** Die Anleitung für lokale Modelle verlangt mindestens 64K und eine kurze Werkzeugliste.",
          "**Falsche Sitzung.** Den Treiber in der Desktop-Sitzung starten, die der Agent bedienen soll."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Entwickler**, die einen Coding-Agenten Desktop-Programme prüfen oder bedienen lassen.",
          "**Nutzer lokaler Modelle**, die die Kontextgröße im Griff haben und schwächere Ergebnisse als mit großen Cloud-Modellen akzeptieren.",
          "**Teams, die den Agenten abschotten** können, etwa in einer VM oder auf einem Zweitrechner."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und Hinweise",
        "items": [
          "Der Modus unrestricted schützt nicht vor Prompt-Injection; laut Leitfaden nur für Wegwerf- oder voll vertrauenswürdige Rechner.",
          "**Sicherheitshinweise.** Die [Advisories](https://github.com/trycua/cua/security/advisories) nennen zwei als hoch eingestufte Lücken im eingestellten Paket cua-agent, behoben in 0.9.1.",
          "**Lizenzen.** Teile stehen unter FSL-1.1-MIT, eine optionale Erkennungserweiterung enthält ein AGPL-3.0-Modell; vor Weitergabe prüfen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[Browser Use](/de/power-local-llm/browser-use-review)",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Browser-Automatisierung für Agenten"
          },
          {
            "Tool": "[usecomputer](/de/power-local-llm/usecomputer-review)",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "CLI zur Bildschirm- und Eingabesteuerung"
          },
          {
            "Tool": "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            "Lizenz": "Apache 2.0",
            "Wichtigster Unterschied": "Führt per Modell Code auf Ihrem Rechner aus"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Cua sicher?",
            "a": "Das hängt vom Modus ab. Im Standard laufen Eingaben und Aufzeichnung ohne Rückfragen; für unbeaufsichtigte Arbeit bounded mit Manifest oder eine getrennte virtuelle Maschine nutzen."
          },
          {
            "q": "Ist Cua kostenlos?",
            "a": "Treiber, SDK und Lume stehen unter MIT-Lizenz. Cua Spaces ist auf eigenen Rechnern kostenlos; Relay-Tarife über dem Freikontingent und Cua Cloud kosten Geld."
          },
          {
            "q": "Wird Cua Spaces noch entwickelt?",
            "a": "Die README spricht von Wartungsmodus ohne neue Funktionen, Versionen erscheinen aber weiterhin."
          },
          {
            "q": "Welche Systeme werden unterstützt?",
            "a": "Der Treiber läuft unter macOS, Windows und Linux; Lume braucht Apple Silicon."
          },
          {
            "q": "Wer entwickelt Cua?",
            "a": "Cua AI, Inc., das in seiner Datenschutzerklärung eine Anschrift in Dover, Delaware, angibt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Cua eignet sich für Entwickler, die Agenten in echten Desktop-Programmen arbeiten lassen und Grenzen setzen wollen. Nutzen Sie den Modus bounded oder eine eigene VM, schalten Sie bei Bedarf die Telemetrie ab und bedenken Sie, dass ein Cloud-Modell sieht, was der Agent sieht."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Cua-Website](https://cua.ai) — Produktseiten.",
          "[Cua-Repository und README](https://github.com/trycua/cua#readme) — README mit Lizenzen und eingestellten Paketen.",
          "[Berechtigungsmodi](https://cua.ai/docs/cua-driver/guides/permissions) — Berechtigungsmodi und Grenzen.",
          "[Cua Driver betreiben](https://cua.ai/docs/cua-driver/guides/operate) — Telemetrie und Betrieb des Dienstes.",
          "[Anleitung zu lokalen Modellen](https://cua.ai/docs/cua-driver/guides/local-models) — Einrichtung mit Ollama und llama.cpp.",
          "[Preise](https://cua.ai/pricing) — Relay-Tarife, gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://cua.ai/privacy-policy) — Firmenname und Anschrift.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Browser Use](/de/power-local-llm/browser-use-review) — Browser-Automatisierung für Agenten",
          "[usecomputer](/de/power-local-llm/usecomputer-review) — CLI zur Bildschirm- und Eingabesteuerung",
          "[Open Interpreter](/de/power-local-llm/open-interpreter-review) — Führt per Modell Code auf Ihrem Rechner aus",
          "[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua Review : des agents pilotent vos apps en fond",
    "seoTitle": "Cua Review : des agents pilotent vos apps en fond",
    "intro": "[Cua](https://cua.ai) est une boîte à outils open source de Cua AI, Inc. pour des agents qui pilotent des ordinateurs ; son cœur est Cua Driver. Au programme : installation, modèles locaux, autorisations, usage et alternatives.",
    "metaDescription": "Cua : pilote MIT gratuit avec lequel des agents IA utilisent vos applications en fond sur macOS, Windows et Linux, aussi avec des modèles locaux.",
    "twitterDescription": "Cua : pilote MIT gratuit avec lequel des agents IA utilisent vos applications en fond sur macOS, Windows et Linux, aussi avec des modèles locaux.",
    "audience": "Développeurs qui veulent qu’un agent de code pilote des applications de bureau et savoir ce qu’il peut faire sans demander.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis cua",
    "targetKeywords": [
      "avis cua",
      "cua driver",
      "trycua cua",
      "agent computer use local",
      "cua driver ollama",
      "cua permissions"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driver permet à votre agent de code d’utiliser les applications et navigateurs en arrière-plan : sans déplacer votre pointeur ni prendre le focus, lorsque l’application et la plateforme le permettent ([README](https://github.com/trycua/cua)).** Sous licence MIT, il tourne sur macOS, Windows et Linux et fonctionne avec des modèles locaux via Ollama ou llama.cpp. Choisissez un [mode d’autorisation](https://cua.ai/docs/cua-driver/guides/permissions) avant la première tâche : celui par défaut agit sans demander.",
    "quickAnswerTop": {
      "fr": {
        "question": "Cua fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. Un guide explique comment piloter des applications avec un modèle exécuté sur votre machine via Ollama ou llama.cpp. Il conseille un contexte d’au moins 64K et une liste d’outils réduite.",
        "bullets": [
          "Pilote les applications en arrière-plan quand l’application et la plateforme le permettent.",
          "Cua Driver et Lume sont sous licence MIT.",
          "macOS exige les autorisations Accessibilité et Enregistrement de l’écran.",
          "Cua Spaces est à code consultable sous FSL-1.1-MIT, en mode maintenance."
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
        "label": "Avant d’installer Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Cua ?",
        "anchor": "what-is-cua"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Cua est un ensemble d’outils open source permettant à des agents IA d’utiliser des applications de bureau et d’exécuter des tâches dans des bacs à sable locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un pilote, connectez votre agent de code, et il peut manipuler les programmes à l’écran."
          }
        ],
        "items": [
          "En arrière-plan : agit sans déplacer votre pointeur quand l’application et la plateforme le permettent.",
          "Cœur : Cua Driver tourne sous macOS, Windows et Linux.",
          "Trois modes d’autorisation : standard, bounded avec manifeste et unrestricted.",
          "Coût : le code est gratuit ; les offres de relais hébergé et Cua Cloud sont payantes.",
          "Versions : Cua Spaces 0.46.70 (1er janvier 2027), Cua Driver 0.91.1 (31 décembre 2026, marquée préversion)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Cua en pratique. Cet avis s’appuie sur le dépôt, la documentation et le suivi des tickets du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Cua",
        "content": "**Un agent ayant accès au bureau agit réellement sur votre ordinateur : fixez le mode de permission avant la première tâche.**",
        "items": [
          "Vérifiez d’abord le mode : par défaut, saisie et enregistrement se font sans demande. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "Limite connue : la [page des plateformes](https://cua.ai/docs/cua-driver/concepts/platform-support) signale des lacunes sous Linux Wayland et qualifie KDE et Hyprland d’expérimentaux.",
          "Prudence : le README indique que le paquet abandonné cuabot a des failles connues et demande de ne pas l’exécuter.",
          "Alternatives : [Browser Use](/fr/power-local-llm/browser-use-review), [usecomputer](/fr/power-local-llm/usecomputer-review) ou [Open Interpreter](/fr/power-local-llm/open-interpreter-review)."
        ],
        "note": "Lu le 1er janvier 2027 dans la documentation de l’éditeur."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "Qu’est-ce que Cua ?",
        "content": [
          "**Cua est un dépôt d’outils liés : Cua Driver pour piloter votre propre ordinateur, Lume pour des machines virtuelles macOS et Linux sur Apple Silicon, et le SDK et la CLI Cua pour des bacs à sable locaux.** S’y ajoutent l’application Cua Spaces, qui donne aux agents des bureaux complets sur vos machines, et Cua Bench pour les évaluer.",
          "L’éditeur est Cua AI, Inc. L’adresse trycua.com redirige désormais vers [cua.ai](https://cua.ai). Selon le README, vous apportez agent et modèle ; le code est sur [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "itemHeadings": true,
        "content": [
          "**Cua Driver s’installe avec un script ; Cua Spaces propose des installateurs signés pour macOS et des versions Windows et Linux.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Driver (macOS, Linux)",
            "Comment l’obtenir": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "Option": "Driver (Windows)",
            "Comment l’obtenir": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "Option": "Installateurs Spaces",
            "Comment l’obtenir": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[cua.ai](https://cua.ai)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "Versions consultées : Cua Spaces 0.46.70 du 1er janvier 2027 et Cua Driver 0.91.1 du 31 décembre 2026 (préversion), selon GitHub. Lisez un script d’installation avant de l’envoyer à un shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Les exigences dépendent de la partie utilisée ; le pilote nécessite une session de bureau et, sous macOS, deux autorisations.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Selon les sources": "macOS 14+, Windows 10/11 ou Linux 64 bits avec X11, un compositeur Wayland pris en charge ou XWayland, et AT-SPI 2"
          },
          {
            "Élément": "Autorisations macOS",
            "Selon les sources": "Accessibilité et Enregistrement de l’écran"
          },
          {
            "Élément": "Agent",
            "Selon les sources": "Compatible MCP ou skills, comme Claude Code ou Codex"
          },
          {
            "Élément": "Modèle local",
            "Selon les sources": "Ollama ou llama.cpp, contexte d’au moins 64K"
          },
          {
            "Élément": "Spaces macOS",
            "Selon les sources": "macOS 26 ou plus sur Apple Silicon"
          },
          {
            "Élément": "Prix",
            "Selon les sources": "Gratuit 0 $ ; Pro 18 $/mois (15 $ à l’année) ; Teams 30 $/siège (25 $ à l’année)"
          }
        ],
        "note": "Les offres concernent le relais hébergé pour joindre vos ordinateurs à distance. Aucune exigence de RAM ou de mémoire graphique pour les modèles locaux n’a été trouvée. Les prix en France peuvent différer."
      },
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Installez Cua Driver avec le script ci-dessous (macOS, Linux) ou la ligne PowerShell (Windows) ; lisez d’abord le [guide de démarrage](https://cua.ai/docs/cua-driver/quickstart).",
          "Sur macOS, lancez `cua-driver permissions grant` et autorisez l’accessibilité et l’enregistrement d’écran.",
          "Vérifiez l’accès au bureau avec `cua-driver status` et `cua-driver doctor`.",
          "L’installeur connecte Claude Code, Codex et Factory Droid s’ils sont présents ; relancez `cua-driver connect` après un ajout.",
          "Choisissez un [mode d’autorisation](https://cua.ai/docs/cua-driver/guides/permissions) avant tout travail réel.",
          "Démarrez une nouvelle session et demandez à l’agent de calculer 6 × 7 dans la calculatrice."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Contrôle en arrière-plan.** Le pilote peut agir sans déplacer votre pointeur quand l’application et la plateforme le permettent.",
          "**CLI, MCP et SDK.** Des SDK Python, TypeScript et Rust sont listés.",
          "**Bacs à sable locaux.** Conteneurs et VM se créent via la CLI ou Python.",
          "**Modèles texte seul.** Une option fait travailler l’agent sur l’arbre d’accessibilité, sans captures.",
          "**Trois modes de permission.** Standard, borné par manifeste, et sans restriction."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le pilote travaille sur votre machine ; ce que le modèle voit dépend du modèle connecté, un modèle cloud reçoit donc le contenu de l’écran.** Pour le relais Spaces, le site de Cua indique que le relais peut lire le trafic au passage, sans le stocker.",
          "La télémétrie d’usage est activée par défaut. La documentation la dit sans contenu, sans prompts, texte saisi, captures ni chemins de fichiers, et envoyée à un point d’accès européen de PostHog. `cua-driver telemetry disable` ou `DO_NOT_TRACK=1` l’arrêtent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Le [guide des permissions](https://cua.ai/docs/cua-driver/guides/permissions) précise que le mode sans restriction n’offre aucune protection contre l’injection de prompts ; réservez-le à des machines jetables."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Vérifier un résultat dans une appli.** Le tutoriel fait utiliser la calculatrice à l’agent, qui confirme l’affichage de 42.",
          "**Tester votre application.** Un agent de code parcourt votre appli et rapporte ce qu’il voit.",
          "**Travailler avec un modèle local.** Le [guide](https://cua.ai/docs/cua-driver/guides/local-models) utilise Muse Glimmer 30B avec Claude Code via Ollama ou llama.cpp.",
          "**Enregistrer les actions de l’agent.** L’enregistrement est intégré au pilote."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mode par défaut pour des tâches sans surveillance.** Utilisez `bounded` avec un manifeste relu.",
          "**Autorisations macOS périmées.** Si l’appli est activée mais le statut indique `false`, [réinitialisez les autorisations](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**Contexte trop petit.** Le guide des modèles locaux demande au moins 64K et peu d’outils.",
          "**Mauvaise session.** Lancez le pilote dans la session de bureau que l’agent doit utiliser."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Développeurs** voulant qu’un agent de code teste ou pilote des applications de bureau.",
          "**Utilisateurs de modèles locaux** sachant gérer la taille du contexte et acceptant des résultats moins bons qu’avec de grands modèles cloud.",
          "**Équipes capables d’isoler l’agent** dans une VM ou sur un ordinateur dédié."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et précautions",
        "items": [
          "Le mode unrestricted ne protège pas contre l’injection de prompt ; le guide le réserve aux machines jetables ou de pleine confiance.",
          "**Avis de sécurité.** Les [avis publiés](https://github.com/trycua/cua/security/advisories) comptent deux failles de gravité élevée dans le paquet abandonné cua-agent, corrigées en 0.9.1.",
          "**Licences.** Certaines parties sont sous FSL-1.1-MIT et une extension de perception facultative contient un modèle AGPL-3.0 ; vérifiez avant redistribution."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Browser Use](/fr/power-local-llm/browser-use-review)",
            "Licence": "MIT",
            "Différence principale": "Automatisation de navigateur pour agents"
          },
          {
            "Outil": "[usecomputer](/fr/power-local-llm/usecomputer-review)",
            "Licence": "MIT",
            "Différence principale": "CLI de contrôle de l’écran et de la saisie"
          },
          {
            "Outil": "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            "Licence": "Apache 2.0",
            "Différence principale": "Exécute du code sur votre machine via un modèle"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cua est-il sûr ?",
            "a": "Cela dépend du mode choisi. Par défaut, saisie et enregistrement se font sans demande ; pour un travail sans surveillance, utilisez bounded avec manifeste ou une machine virtuelle séparée."
          },
          {
            "q": "Cua est-il gratuit ?",
            "a": "Le pilote, le SDK et Lume sont sous MIT. Cua Spaces est gratuit sur vos ordinateurs ; les offres de relais au-delà du quota et Cua Cloud sont payantes."
          },
          {
            "q": "Cua Spaces est-il encore développé ?",
            "a": "Le README parle de maintenance sans nouveautés, mais des versions continuent de paraître."
          },
          {
            "q": "Quels systèmes sont pris en charge ?",
            "a": "macOS, Windows et Linux pour le pilote ; Lume exige Apple Silicon."
          },
          {
            "q": "Qui édite Cua ?",
            "a": "Cua AI, Inc., dont la politique de confidentialité donne une adresse à Dover, dans le Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cua convient aux développeurs qui veulent faire travailler des agents dans de vraies applications et savent poser des limites. Utilisez le mode borné ou une VM séparée, coupez la télémétrie si vous n’en voulez pas et gardez à l’esprit qu’un modèle cloud voit ce que voit l’agent."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Cua](https://cua.ai) — pages produit.",
          "[Dépôt et README de Cua](https://github.com/trycua/cua#readme) — README avec licences et paquets abandonnés.",
          "[Modes de permission](https://cua.ai/docs/cua-driver/guides/permissions) — modes de permission et limites.",
          "[Exploiter Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — télémétrie et fonctionnement du service.",
          "[Guide des modèles locaux](https://cua.ai/docs/cua-driver/guides/local-models) — configuration avec Ollama et llama.cpp.",
          "[Tarifs](https://cua.ai/pricing) — offres de relais, lues le 1er janvier 2027.",
          "[Politique de confidentialité](https://cua.ai/privacy-policy) — nom et adresse de la société.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Browser Use](/fr/power-local-llm/browser-use-review) — Automatisation de navigateur pour agents",
          "[usecomputer](/fr/power-local-llm/usecomputer-review) — CLI de contrôle de l’écran et de la saisie",
          "[Open Interpreter](/fr/power-local-llm/open-interpreter-review) — Exécute du code sur votre machine via un modèle",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua Review: agentes que usan tus apps en segundo plano",
    "seoTitle": "Cua Review: agentes que usan tus apps en segundo plano",
    "intro": "[Cua](https://cua.ai) es un conjunto de herramientas de código abierto de Cua AI, Inc. para agentes que manejan ordenadores; su núcleo es Cua Driver. Aquí verás instalación, modelos locales, permisos, uso y alternativas.",
    "metaDescription": "Cua: controlador MIT gratuito con el que agentes de IA manejan apps en segundo plano en macOS, Windows y Linux, también con modelos locales.",
    "twitterDescription": "Cua: controlador MIT gratuito con el que agentes de IA manejan apps en segundo plano en macOS, Windows y Linux, también con modelos locales.",
    "audience": "Desarrolladores que quieren que un agente de código maneje aplicaciones de escritorio y saber qué puede hacer sin preguntar.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña cua",
    "targetKeywords": [
      "reseña cua",
      "cua driver",
      "trycua cua",
      "agente computer use local",
      "cua driver ollama",
      "cua permisos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driver permite que tu agente de programación maneje apps y navegadores en segundo plano: sin mover tu puntero ni quitarte el foco cuando la app y la plataforma lo permiten ([README](https://github.com/trycua/cua)).** Tiene licencia MIT, funciona en macOS, Windows y Linux y admite modelos locales con Ollama o llama.cpp. Elige un [modo de permisos](https://cua.ai/docs/cua-driver/guides/permissions) antes de la primera tarea: el predeterminado actúa sin preguntar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Cua con un modelo local?",
        "answer": "Sí. Hay una guía para manejar aplicaciones con un modelo en tu propia máquina mediante Ollama o llama.cpp. Recomienda un contexto de al menos 64K y una lista de herramientas corta.",
        "bullets": [
          "Maneja apps en segundo plano cuando la app y la plataforma lo permiten.",
          "Cua Driver y Lume tienen licencia MIT.",
          "En macOS hacen falta Accesibilidad y Grabación de pantalla.",
          "Cua Spaces tiene código disponible bajo FSL-1.1-MIT y está en mantenimiento."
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
        "label": "Antes de instalar Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Cua?",
        "anchor": "what-is-cua"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Cua es un conjunto de herramientas de código abierto para que agentes de IA usen aplicaciones de escritorio y ejecuten tareas en entornos aislados locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un controlador, conectas tu agente de código y este puede manejar los programas en pantalla."
          }
        ],
        "items": [
          "En segundo plano: trabaja sin mover tu puntero cuando la app y la plataforma lo permiten.",
          "Núcleo: Cua Driver funciona en macOS, Windows y Linux.",
          "Tres modos de permisos: standard, bounded con manifiesto y unrestricted.",
          "Coste: el código es gratis; los planes de relay alojado y Cua Cloud son de pago.",
          "Versiones: Cua Spaces 0.46.70 (1 de enero de 2027), Cua Driver 0.91.1 (31 de diciembre de 2026, marcada como preliminar)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Cua en la práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Cua",
        "content": "**Un agente con acceso al escritorio hace cosas reales en tu equipo, así que fija el modo de permisos antes de la primera tarea.**",
        "items": [
          "Revisa primero el modo: por defecto, la entrada y la grabación se ejecutan sin preguntar. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "Límite conocido: la [página de plataformas](https://cua.ai/docs/cua-driver/concepts/platform-support) señala carencias en Linux Wayland y califica KDE e Hyprland de experimentales.",
          "Cuidado: el README dice que el paquete abandonado cuabot tiene fallos de seguridad conocidos y pide no ejecutarlo.",
          "Alternativas: [Browser Use](/es/power-local-llm/browser-use-review), [usecomputer](/es/power-local-llm/usecomputer-review) u [Open Interpreter](/es/power-local-llm/open-interpreter-review)."
        ],
        "note": "Leído el 1 de enero de 2027 en la documentación del fabricante."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "¿Qué es Cua?",
        "content": [
          "**Cua es un repositorio de herramientas relacionadas: Cua Driver para manejar tu propio equipo, Lume para máquinas virtuales macOS y Linux en Apple Silicon, y el SDK y la CLI de Cua para entornos aislados locales.** Incluye además la app Cua Spaces, que da a los agentes escritorios completos en tus máquinas, y Cua Bench para evaluarlos.",
          "El fabricante es Cua AI, Inc. La dirección trycua.com redirige ahora a [cua.ai](https://cua.ai). Según el README, tú aportas el agente y el modelo; el código está en [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "itemHeadings": true,
        "content": [
          "**Cua Driver se instala con un script; Cua Spaces tiene instaladores firmados para macOS y versiones para Windows y Linux.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Driver (macOS, Linux)",
            "Cómo conseguirlo": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "Opción": "Driver (Windows)",
            "Cómo conseguirlo": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "Opción": "Instaladores de Spaces",
            "Cómo conseguirlo": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[cua.ai](https://cua.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "Versiones leídas: Cua Spaces 0.46.70 del 1 de enero de 2027 y Cua Driver 0.91.1 del 31 de diciembre de 2026 (preliminar), según GitHub. Lee un script de instalación antes de pasarlo a una shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "itemHeadings": true,
        "content": [
          "**Los requisitos dependen de la parte que uses; el controlador necesita una sesión de escritorio y, en macOS, dos permisos.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema",
            "Según las fuentes": "macOS 14+, Windows 10/11 o Linux de 64 bits con X11, un compositor Wayland compatible o XWayland, y AT-SPI 2"
          },
          {
            "Elemento": "Permisos de macOS",
            "Según las fuentes": "Accesibilidad y Grabación de pantalla"
          },
          {
            "Elemento": "Agente",
            "Según las fuentes": "Compatible con MCP o skills, como Claude Code o Codex"
          },
          {
            "Elemento": "Modelo local",
            "Según las fuentes": "Ollama o llama.cpp, contexto de al menos 64K"
          },
          {
            "Elemento": "Spaces de macOS",
            "Según las fuentes": "macOS 26 o superior en Apple Silicon"
          },
          {
            "Elemento": "Precio",
            "Según las fuentes": "Gratis 0 $; Pro 18 $/mes (15 $ anual); Teams 30 $ por puesto (25 $ anual)"
          }
        ],
        "note": "Los planes cubren el relay alojado para acceder a tus equipos desde fuera. No se encontraron requisitos de RAM o memoria gráfica para modelos locales. Los precios en tu país pueden variar."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Instala Cua Driver con el script de abajo (macOS, Linux) o la línea de PowerShell (Windows); lee antes la [guía rápida](https://cua.ai/docs/cua-driver/quickstart).",
          "En macOS ejecuta `cua-driver permissions grant` y permite Accesibilidad y Grabación de pantalla.",
          "Comprueba el acceso al escritorio con `cua-driver status` y `cua-driver doctor`.",
          "El instalador conecta Claude Code, Codex y Factory Droid si están; vuelve a ejecutar `cua-driver connect` tras añadir uno.",
          "Elige un [modo de permisos](https://cua.ai/docs/cua-driver/guides/permissions) antes del trabajo real.",
          "Abre una sesión nueva y pide al agente calcular 6 × 7 en la calculadora."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Control en segundo plano.** El controlador puede actuar sin mover tu puntero cuando la app y la plataforma lo permiten.",
          "**CLI, MCP y SDK.** Se listan SDK de Python, TypeScript y Rust.",
          "**Entornos aislados locales.** Contenedores y máquinas virtuales desde la CLI o Python.",
          "**Modelos solo de texto.** Una opción hace que el agente use el árbol de accesibilidad sin capturas.",
          "**Tres modos de permisos.** Estándar, acotado con manifiesto y sin restricciones."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El controlador trabaja en tu equipo; lo que ve el modelo depende del que conectes, así que un modelo en la nube recibe el contenido de la pantalla.** Sobre el relay de Spaces, el sitio de Cua dice que puede leer el tráfico al pasar, aunque no lo almacena.",
          "La telemetría de uso viene activada. La documentación dice que no incluye contenido (prompts, texto escrito, capturas ni rutas) y que va a un punto europeo de PostHog. `cua-driver telemetry disable` o `DO_NOT_TRACK=1` la detienen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La [guía de permisos](https://cua.ai/docs/cua-driver/guides/permissions) indica que el modo sin restricciones no ofrece protección contra la inyección de prompts; úsalo solo en máquinas desechables."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Comprobar un resultado en una app.** En el tutorial el agente usa la calculadora y confirma que muestra 42.",
          "**Probar tu propia app.** Un agente de código recorre tu app e informa de lo que ve.",
          "**Usar un modelo local.** La [guía](https://cua.ai/docs/cua-driver/guides/local-models) usa Muse Glimmer 30B con Claude Code mediante Ollama o llama.cpp.",
          "**Grabar lo que hizo el agente.** La grabación viene en el controlador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Modo predeterminado en tareas sin supervisión.** Usa `bounded` con un manifiesto revisado.",
          "**Permisos de macOS obsoletos.** Si la app está activada pero el estado dice `false`, [restablece los permisos](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**Contexto demasiado pequeño.** La guía de modelos locales pide al menos 64K y pocas herramientas.",
          "**Sesión equivocada.** Inicia el controlador en la sesión de escritorio que debe manejar el agente."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores** que quieren que un agente de código pruebe o maneje apps de escritorio.",
          "**Usuarios de modelos locales** que controlan el tamaño del contexto y aceptan peores resultados que con grandes modelos en la nube.",
          "**Equipos que pueden aislar al agente** en una máquina virtual o un equipo aparte."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y precauciones",
        "items": [
          "El modo unrestricted no protege contra la inyección de prompts; la guía lo limita a máquinas desechables o de plena confianza.",
          "**Avisos de seguridad.** Los [avisos publicados](https://github.com/trycua/cua/security/advisories) incluyen dos de gravedad alta en el paquete abandonado cua-agent, corregidos en 0.9.1.",
          "**Licencias.** Hay partes bajo FSL-1.1-MIT y una extensión de percepción opcional incluye un modelo AGPL-3.0; revísalo antes de redistribuir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Browser Use](/es/power-local-llm/browser-use-review)",
            "Licencia": "MIT",
            "Diferencia principal": "Automatización de navegador para agentes"
          },
          {
            "Herramienta": "[usecomputer](/es/power-local-llm/usecomputer-review)",
            "Licencia": "MIT",
            "Diferencia principal": "CLI de control de pantalla y entrada"
          },
          {
            "Herramienta": "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Ejecuta código en tu equipo mediante un modelo"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro usar Cua?",
            "a": "Depende del modo. Por defecto, la entrada y la grabación se ejecutan sin preguntar; para trabajo sin supervisión usa bounded con manifiesto o una máquina virtual aparte."
          },
          {
            "q": "¿Cua es gratis?",
            "a": "El controlador, el SDK y Lume tienen licencia MIT. Cua Spaces es gratis en tus equipos; los planes de relay por encima del límite y Cua Cloud son de pago."
          },
          {
            "q": "¿Se sigue desarrollando Cua Spaces?",
            "a": "El README habla de mantenimiento sin funciones nuevas, aunque siguen saliendo versiones."
          },
          {
            "q": "¿Qué sistemas admite?",
            "a": "El controlador funciona en macOS, Windows y Linux; Lume necesita Apple Silicon."
          },
          {
            "q": "¿Quién desarrolla Cua?",
            "a": "Cua AI, Inc., que indica en su política de privacidad una dirección en Dover, Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Cua encaja con desarrolladores que quieren agentes trabajando en aplicaciones reales y saben poner límites. Usa el modo acotado o una máquina virtual aparte, desactiva la telemetría si no la quieres y recuerda que un modelo en la nube ve lo que ve el agente."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Cua](https://cua.ai) — páginas de producto.",
          "[Repositorio y README de Cua](https://github.com/trycua/cua#readme) — README con licencias y paquetes abandonados.",
          "[Modos de permisos](https://cua.ai/docs/cua-driver/guides/permissions) — modos de permisos y límites.",
          "[Operar Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetría y funcionamiento del servicio.",
          "[Guía de modelos locales](https://cua.ai/docs/cua-driver/guides/local-models) — configuración con Ollama y llama.cpp.",
          "[Precios](https://cua.ai/pricing) — planes de relay, leídos el 1 de enero de 2027.",
          "[Política de privacidad](https://cua.ai/privacy-policy) — nombre y dirección de la empresa.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Browser Use](/es/power-local-llm/browser-use-review) — Automatización de navegador para agentes",
          "[usecomputer](/es/power-local-llm/usecomputer-review) — CLI de control de pantalla y entrada",
          "[Open Interpreter](/es/power-local-llm/open-interpreter-review) — Ejecuta código en tu equipo mediante un modelo",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua Review: agentes usam seus apps em segundo plano",
    "seoTitle": "Cua Review: agentes usam seus apps em segundo plano",
    "intro": "[Cua](https://cua.ai) é um conjunto de ferramentas de código aberto da Cua AI, Inc. para agentes que operam computadores; o núcleo é o Cua Driver. Aqui estão instalação, modelos locais, permissões, uso e alternativas.",
    "metaDescription": "Cua: driver MIT gratuito para agentes de IA operarem apps em segundo plano no macOS, Windows e Linux, também com modelos locais. Instalação.",
    "twitterDescription": "Cua: driver MIT gratuito para agentes de IA operarem apps em segundo plano no macOS, Windows e Linux, também com modelos locais. Instalação.",
    "audience": "Desenvolvedores que querem que um agente de código opere aplicativos de desktop e saber o que ele pode fazer sem perguntar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise cua",
    "targetKeywords": [
      "análise cua",
      "cua driver",
      "trycua cua",
      "agente computer use local",
      "cua driver ollama",
      "cua permissões"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Com o Cua Driver, seu agente de código opera apps e navegadores em segundo plano: sem mover o ponteiro nem tomar o foco, quando o app e a plataforma permitem ([README](https://github.com/trycua/cua)).** Tem licença MIT, roda no macOS, Windows e Linux e funciona com modelos locais via Ollama ou llama.cpp. Escolha um [modo de permissão](https://cua.ai/docs/cua-driver/guides/permissions) antes da primeira tarefa: o padrão age sem perguntar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Cua funciona com um modelo local?",
        "answer": "Sim. Há um guia para operar aplicativos com um modelo na sua própria máquina via Ollama ou llama.cpp. Ele recomenda contexto de pelo menos 64K e uma lista curta de ferramentas.",
        "bullets": [
          "Opera apps em segundo plano quando o app e a plataforma permitem.",
          "Cua Driver e Lume têm licença MIT.",
          "No macOS são necessárias Acessibilidade e Gravação de Tela.",
          "Cua Spaces tem código disponível sob FSL-1.1-MIT e está em manutenção."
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
        "label": "Antes de instalar o Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Cua?",
        "anchor": "what-is-cua"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O Cua é um conjunto de ferramentas de código aberto para agentes de IA usarem aplicativos de desktop e executarem tarefas em sandboxes locais ou na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um driver, conecta seu agente de código e ele passa a operar os programas na tela."
          }
        ],
        "items": [
          "Em segundo plano: trabalha sem mover o ponteiro quando o app e a plataforma permitem.",
          "Núcleo: o Cua Driver roda em macOS, Windows e Linux.",
          "Três modos de permissão: standard, bounded com manifesto e unrestricted.",
          "Custo: o código é grátis; planos de relay hospedado e o Cua Cloud são pagos.",
          "Versões: Cua Spaces 0.46.70 (1º de janeiro de 2027), Cua Driver 0.91.1 (31 de dezembro de 2026, marcada como pré-lançamento)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Cua na prática. Esta análise se baseia no repositório, na documentação e nas issues do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Cua",
        "content": "**Um agente com acesso ao desktop faz coisas reais no seu computador, então defina o modo de permissão antes da primeira tarefa.**",
        "items": [
          "Confira primeiro o modo: por padrão, entrada e gravação rodam sem perguntar. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "Limite conhecido: a [página de plataformas](https://cua.ai/docs/cua-driver/concepts/platform-support) aponta lacunas no Linux Wayland e chama o suporte a KDE e Hyprland de experimental.",
          "Atenção: o README diz que o pacote descontinuado cuabot tem falhas de segurança conhecidas e pede para não executá-lo.",
          "Alternativas: [Browser Use](/pt/power-local-llm/browser-use-review), [usecomputer](/pt/power-local-llm/usecomputer-review) ou [Open Interpreter](/pt/power-local-llm/open-interpreter-review)."
        ],
        "note": "Lido em 1º de janeiro de 2027 na documentação do fabricante."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "O que é o Cua?",
        "content": [
          "**O Cua é um repositório de ferramentas relacionadas: Cua Driver para operar o seu computador, Lume para máquinas virtuais macOS e Linux em Apple Silicon, e o SDK e a CLI do Cua para sandboxes locais.** Há ainda o app Cua Spaces, que dá aos agentes desktops completos nas suas máquinas, e o Cua Bench para avaliá-los.",
          "O fabricante é a Cua AI, Inc. O endereço trycua.com agora redireciona para [cua.ai](https://cua.ai). Segundo o README, você traz o agente e o modelo; o código está em [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "itemHeadings": true,
        "content": [
          "**O Cua Driver é instalado por um script; o Cua Spaces tem instaladores assinados para macOS e versões para Windows e Linux.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Driver (macOS, Linux)",
            "Como obter": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "Opção": "Driver (Windows)",
            "Como obter": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "Opção": "Instaladores do Spaces",
            "Como obter": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "Opção": "Site",
            "Como obter": "[cua.ai](https://cua.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "Versões lidas: Cua Spaces 0.46.70 de 1º de janeiro de 2027 e Cua Driver 0.91.1 de 31 de dezembro de 2026 (pré-lançamento), segundo o GitHub. Leia um script de instalação antes de enviá-lo a um shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "itemHeadings": true,
        "content": [
          "**Os requisitos dependem da parte usada; o driver precisa de uma sessão de desktop e, no macOS, de duas permissões.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "Segundo as fontes": "macOS 14+, Windows 10/11 ou Linux 64 bits com X11, um compositor Wayland suportado ou XWayland, e AT-SPI 2"
          },
          {
            "Item": "Permissões no macOS",
            "Segundo as fontes": "Acessibilidade e Gravação de Tela"
          },
          {
            "Item": "Agente",
            "Segundo as fontes": "Compatível com MCP ou skills, como Claude Code ou Codex"
          },
          {
            "Item": "Modelo local",
            "Segundo as fontes": "Ollama ou llama.cpp, contexto de pelo menos 64K"
          },
          {
            "Item": "Spaces no macOS",
            "Segundo as fontes": "macOS 26 ou superior em Apple Silicon"
          },
          {
            "Item": "Preço",
            "Segundo as fontes": "Grátis US$ 0; Pro US$ 18/mês (US$ 15 anual); Teams US$ 30 por assento (US$ 25 anual)"
          }
        ],
        "note": "Os planos cobrem o relay hospedado para acessar seus computadores de fora. Não encontramos requisitos de RAM ou memória de vídeo para modelos locais. Os preços no Brasil podem variar."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Instale o Cua Driver com o script abaixo (macOS, Linux) ou a linha do PowerShell (Windows); leia antes o [guia rápido](https://cua.ai/docs/cua-driver/quickstart).",
          "No macOS, rode `cua-driver permissions grant` e permita Acessibilidade e Gravação de tela.",
          "Confira o acesso à área de trabalho com `cua-driver status` e `cua-driver doctor`.",
          "O instalador conecta Claude Code, Codex e Factory Droid se existirem; rode `cua-driver connect` de novo após adicionar um.",
          "Escolha um [modo de permissão](https://cua.ai/docs/cua-driver/guides/permissions) antes do trabalho real.",
          "Abra uma nova sessão e peça ao agente para calcular 6 × 7 na calculadora."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Controle em segundo plano.** O driver pode agir sem mover o seu ponteiro quando o app e a plataforma permitem.",
          "**CLI, MCP e SDKs.** São listados SDKs para Python, TypeScript e Rust.",
          "**Sandboxes locais.** Contêineres e máquinas virtuais pela CLI ou por Python.",
          "**Modelos só de texto.** Uma opção faz o agente usar a árvore de acessibilidade sem capturas.",
          "**Três modos de permissão.** Padrão, limitado por manifesto e irrestrito."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O driver trabalha na sua máquina; o que o modelo vê depende do modelo conectado, então um modelo na nuvem recebe o conteúdo da tela.** Sobre o relay do Spaces, o site do Cua diz que ele pode ler o tráfego na passagem, sem armazená-lo.",
          "A telemetria de uso vem ativada. A documentação afirma que não inclui conteúdo (prompts, texto digitado, capturas ou caminhos) e vai para um endpoint europeu do PostHog. `cua-driver telemetry disable` ou `DO_NOT_TRACK=1` desligam."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O [guia de permissões](https://cua.ai/docs/cua-driver/guides/permissions) informa que o modo irrestrito não protege contra injeção de prompts; use-o apenas em máquinas descartáveis."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Conferir um resultado num app.** No tutorial, o agente usa a calculadora e confirma que mostra 42.",
          "**Testar seu próprio app.** Um agente de código percorre o app e relata o que vê.",
          "**Usar um modelo local.** O [guia](https://cua.ai/docs/cua-driver/guides/local-models) usa o Muse Glimmer 30B com Claude Code via Ollama ou llama.cpp.",
          "**Gravar o que o agente fez.** A gravação já vem no driver."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Modo padrão em execuções sem supervisão.** Use `bounded` com um manifesto revisado.",
          "**Permissões antigas no macOS.** Se o app está ativado mas o status diz `false`, [redefina as permissões](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**Contexto pequeno demais.** O guia de modelos locais pede ao menos 64K e poucas ferramentas.",
          "**Sessão errada.** Inicie o driver na sessão de área de trabalho que o agente deve operar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores** que querem um agente de código testando ou operando apps de desktop.",
          "**Usuários de modelos locais** que controlam o tamanho do contexto e aceitam resultados piores que os de grandes modelos na nuvem.",
          "**Equipes que conseguem isolar o agente** em uma máquina virtual ou outro computador."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e cuidados",
        "items": [
          "O modo unrestricted não protege contra injeção de prompt; o guia o reserva a máquinas descartáveis ou totalmente confiáveis.",
          "**Alertas de segurança.** Os [alertas publicados](https://github.com/trycua/cua/security/advisories) incluem dois de gravidade alta no pacote descontinuado cua-agent, corrigidos na 0.9.1.",
          "**Licenças.** Há partes sob FSL-1.1-MIT e uma extensão de percepção opcional inclui um modelo AGPL-3.0; confira antes de redistribuir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Browser Use](/pt/power-local-llm/browser-use-review)",
            "Licença": "MIT",
            "Principal diferença": "Automação de navegador para agentes"
          },
          {
            "Ferramenta": "[usecomputer](/pt/power-local-llm/usecomputer-review)",
            "Licença": "MIT",
            "Principal diferença": "CLI de controle de tela e entrada"
          },
          {
            "Ferramenta": "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            "Licença": "Apache 2.0",
            "Principal diferença": "Executa código no seu computador por meio de um modelo"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É seguro usar o Cua?",
            "a": "Depende do modo escolhido. No padrão, entrada e gravação rodam sem perguntar; para trabalho sem supervisão, use bounded com manifesto ou uma máquina virtual separada."
          },
          {
            "q": "O Cua é grátis?",
            "a": "O driver, o SDK e o Lume têm licença MIT. O Cua Spaces é grátis nos seus computadores; planos de relay acima do limite e o Cua Cloud são pagos."
          },
          {
            "q": "O Cua Spaces ainda é desenvolvido?",
            "a": "O README fala em manutenção sem novos recursos, mas novas versões continuam saindo."
          },
          {
            "q": "Quais sistemas são suportados?",
            "a": "O driver roda em macOS, Windows e Linux; o Lume exige Apple Silicon."
          },
          {
            "q": "Quem desenvolve o Cua?",
            "a": "A Cua AI, Inc., que informa na política de privacidade um endereço em Dover, Delaware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Cua serve a desenvolvedores que querem agentes trabalhando em aplicativos reais e sabem impor limites. Use o modo limitado ou uma máquina virtual separada, desligue a telemetria se não a quiser e lembre que um modelo na nuvem vê o que o agente vê."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Cua](https://cua.ai) — páginas do produto.",
          "[Repositório e README do Cua](https://github.com/trycua/cua#readme) — README com licenças e pacotes descontinuados.",
          "[Modos de permissão](https://cua.ai/docs/cua-driver/guides/permissions) — modos de permissão e limites.",
          "[Operar o Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetria e funcionamento do serviço.",
          "[Guia de modelos locais](https://cua.ai/docs/cua-driver/guides/local-models) — configuração com Ollama e llama.cpp.",
          "[Preços](https://cua.ai/pricing) — planos de relay, lidos em 1º de janeiro de 2027.",
          "[Política de privacidade](https://cua.ai/privacy-policy) — nome e endereço da empresa.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Browser Use](/pt/power-local-llm/browser-use-review) — Automação de navegador para agentes",
          "[usecomputer](/pt/power-local-llm/usecomputer-review) — CLI de controle de tela e entrada",
          "[Open Interpreter](/pt/power-local-llm/open-interpreter-review) — Executa código no seu computador por meio de um modelo",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cuaレビュー：裏側でアプリを操作するAIエージェント",
    "seoTitle": "Cuaレビュー：裏側でアプリを操作するAIエージェント",
    "intro": "[Cua](https://cua.ai)はCua AI, Inc.のオープンソースツール群で、エージェントがコンピューターを操作します。中核はCua Driverです。導入、ローカルモデル、権限、使い方、代替ツールを紹介します。",
    "metaDescription": "CuaはAIエージェントがmacOS・Windows・Linuxのアプリを裏側で操作できる無料のMITドライバーです。ローカルモデルにも対応。導入手順、権限モード、使い方、よくあるつまずきを解説します。",
    "twitterDescription": "CuaはAIエージェントがmacOS・Windows・Linuxのアプリを裏側で操作できる無料のMITドライバーです。ローカルモデルにも対応。導入手順、権限モード、使い方、よくあるつまずきを解説します。",
    "audience": "コーディングエージェントにデスクトップアプリを操作させたい開発者で、確認なしに何ができるかを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cua レビュー",
    "targetKeywords": [
      "cua レビュー",
      "cua driver",
      "trycua cua",
      "ローカル computer use",
      "cua driver ollama",
      "cua 権限"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driverを使うと、コーディングエージェントがデスクトップアプリやブラウザを裏側で操作できます。アプリとプラットフォームが対応していれば、ポインターを動かさず、フォーカスも奪いません（[README](https://github.com/trycua/cua)）。** MITライセンスで、macOS・Windows・Linuxで動き、Ollamaやllama.cppのローカルモデルも使えます。最初の作業の前に[権限モード](https://cua.ai/docs/cua-driver/guides/permissions)を選んでください。初期設定は確認なしで実行します。",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルで使えますか？",
        "answer": "はい。Ollamaやllama.cppで自分のPC上のモデルにアプリを操作させるガイドがあります。コンテキストは64K以上、ツール一覧は少なめが推奨されています。",
        "bullets": [
          "対応するアプリと環境では裏側で操作します。",
          "Cua DriverとLumeはMITライセンスです。",
          "macOSではアクセシビリティと画面収録の許可が必要です。",
          "Cua SpacesはFSL-1.1-MITでソース公開、保守モードです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Cuaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Cuaとは",
        "anchor": "what-is-cua"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "Cuaは、AIエージェントがデスクトップアプリを使い、ローカルやクラウドのサンドボックスで作業するためのオープンソースツール群です。"
          },
          {
            "type": "plain-terms",
            "text": "ドライバーを入れてコーディングエージェントをつなぐと、画面上のプログラムを操作できるようになります。"
          }
        ],
        "items": [
          "バックグラウンド操作：アプリとプラットフォームが対応していれば、ポインターを動かさずに動作します。",
          "中核：Cua DriverはmacOS、Windows、Linuxで動きます。",
          "権限モードは3つ：standard、マニフェストで制限するbounded、unrestricted。",
          "費用：コードは無料で、ホスト型リレーのプランとCua Cloudは有料です。",
          "リリース：Cua Spaces 0.46.70（2027年1月1日）、Cua Driver 0.91.1（2026年12月31日、プレリリース表示）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはCuaを実機で試していません。本レビューはプロジェクトのリポジトリ、文書、Issueに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cuaをインストールする前に",
        "content": "**デスクトップを操作できるエージェントはPCに実際の変化を起こせるため、最初の作業の前に権限モードを決めてください。**",
        "items": [
          "まず権限モードを確認してください。初期設定では入力と録画が確認なしで実行されます。 [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "既知の制限：[対応環境のページ](https://cua.ai/docs/cua-driver/concepts/platform-support)は、Linux Waylandの制約を挙げ、KDEとHyprlandの対応を実験的としています。",
          "注意：READMEは、廃止されたcuabotパッケージに既知の脆弱性があり実行しないよう求めています。",
          "代替：[Browser Use](/ja/power-local-llm/browser-use-review)、[usecomputer](/ja/power-local-llm/usecomputer-review)、[Open Interpreter](/ja/power-local-llm/open-interpreter-review)。"
        ],
        "note": "2027年1月1日にメーカーの文書で確認しました。"
      },
      "overview": {
        "id": "what-is-cua",
        "title": "Cuaとは",
        "content": [
          "**Cuaは関連ツールをまとめたリポジトリです。手元のPCを操作するCua Driver、Apple Silicon上でmacOSとLinuxの仮想マシンを作るLume、ローカルのサンドボックスを扱うCua SDKとCLIがあります。** 自分の機器上でエージェントに専用デスクトップを与えるCua Spacesと、評価用のCua Benchも含まれます。",
          "開発元はCua AI, Inc.です。trycua.comは現在[cua.ai](https://cua.ai)に転送されます。READMEによると、エージェントとモデルは利用者が用意します。コードは[trycua/cua](https://github.com/trycua/cua)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "itemHeadings": true,
        "content": [
          "**Cua Driverはスクリプトで導入し、Cua SpacesはmacOS向けの署名付きインストーラーとWindows・Linux版があります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Driver（macOS・Linux）",
            "入手方法": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "項目": "Driver（Windows）",
            "入手方法": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "項目": "Spacesインストーラー",
            "入手方法": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[cua.ai](https://cua.ai)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "確認した版：Cua Spaces 0.46.70（2027年1月1日）とCua Driver 0.91.1（2026年12月31日、プレリリース表示）、GitHubによる。インストールスクリプトはシェルに渡す前に内容を読んでください。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "itemHeadings": true,
        "content": [
          "**必要条件は使う部分で異なります。ドライバーはデスクトップのセッションと、macOSでは二つの許可が必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "情報源の記載": "macOS 14以降、Windows 10/11、またはX11か対応WaylandコンポジタかXWaylandとAT-SPI 2を備えた64ビットLinux"
          },
          {
            "項目": "macOSの許可",
            "情報源の記載": "アクセシビリティと画面収録"
          },
          {
            "項目": "エージェント",
            "情報源の記載": "Claude CodeやCodexなどMCPやスキル対応のもの"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "Ollamaかllama.cpp、コンテキスト64K以上"
          },
          {
            "項目": "macOSのSpaces",
            "情報源の記載": "Apple Silicon上のmacOS 26以降"
          },
          {
            "項目": "料金",
            "情報源の記載": "無料0ドル、Proは月18ドル（年払い15ドル）、Teamsは1席30ドル（年払い25ドル）"
          }
        ],
        "note": "料金プランは、外部から自分のPCに接続するホスト型リレーが対象です。ローカルモデルのRAMやVRAM要件は見つかりませんでした。日本での価格は税や輸入コストにより異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "numberedItems": [
          "下のスクリプト（macOS、Linux）またはPowerShellの1行（Windows）でCua Driverを入れます。先に[クイックスタート](https://cua.ai/docs/cua-driver/quickstart)を読んでください。",
          "macOSでは `cua-driver permissions grant` を実行し、アクセシビリティと画面収録を許可します。",
          "`cua-driver status` と `cua-driver doctor` でデスクトップに届くか確認します。",
          "インストーラーはClaude Code、Codex、Factory Droidがあれば接続します。後から入れた場合は `cua-driver connect` を再実行します。",
          "実作業の前に[権限モード](https://cua.ai/docs/cua-driver/guides/permissions)を選びます。",
          "新しいセッションを始め、電卓で6×7を計算させます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**バックグラウンド操作。** アプリと環境が対応していれば、ポインターを動かさずに操作できます。",
          "**CLI、MCP、SDK。** Python、TypeScript、RustのSDKが挙げられています。",
          "**ローカルサンドボックス。** CLIやPythonからコンテナや仮想マシンを作れます。",
          "**テキスト専用モデル。** 画面画像を使わずアクセシビリティツリーで作業するオプションがあります。",
          "**三つの権限モード。** standard、マニフェストで範囲を限るbounded、unrestrictedです。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ドライバーは手元のPCで動きますが、モデルが何を見るかは接続するモデル次第で、クラウドモデルには画面の内容が送られます。** Spacesのリレーについて、公式サイトは通過する通信を読み取れるが保存しないと述べています。",
          "利用状況のテレメトリは初期状態で有効です。文書ではプロンプト、入力文字、画像、ファイルパスなどの内容を含まず、PostHogのEUの受信先に送られるとしています。`cua-driver telemetry disable`か`DO_NOT_TRACK=1`で停止できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "[権限ガイド](https://cua.ai/docs/cua-driver/guides/permissions)は、unrestrictedモードではプロンプトインジェクションへの保護がないとしています。使い捨ての環境でのみ使ってください。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**デスクトップアプリで結果を確認。** チュートリアルではエージェントが電卓を操作し、42の表示を確認します。",
          "**自作アプリを試験。** コーディングエージェントにアプリを操作させ、見た内容を報告させます。",
          "**ローカルモデルで動かす。** [ガイド](https://cua.ai/docs/cua-driver/guides/local-models)はOllamaかllama.cppでMuse Glimmer 30BをClaude Codeから使います。",
          "**操作を記録。** 録画機能はドライバーに組み込まれています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**無人実行を初期モードのままにする。** 確認済みマニフェストを使う `bounded` にします。",
          "**macOSの古い許可。** アプリが有効でも状態が `false` なら、[権限をリセット](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions)します。",
          "**コンテキストが小さい。** ローカルモデルのガイドは64K以上と少ないツールを求めています。",
          "**違うセッションで起動。** エージェントに操作させたいデスクトップセッションでドライバーを起動します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コーディングエージェントにデスクトップアプリの確認や操作をさせたい開発者。**",
          "**コンテキスト量を管理でき、大型クラウドモデルより結果が劣ることを受け入れるローカルモデル利用者。**",
          "**仮想マシンや別のPCにエージェントを隔離できるチーム。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と注意",
        "items": [
          "unrestrictedモードはプロンプトインジェクションを防ぎません。ガイドは使い捨てか完全に信頼できるマシンに限っています。",
          "**脆弱性情報。** [公開情報](https://github.com/trycua/cua/security/advisories)には、廃止されたcua-agentの重大度「高」が2件あり、0.9.1で修正されています。",
          "**ライセンス。** 一部はFSL-1.1-MITで、任意の認識拡張にはAGPL-3.0のモデルが含まれます。再配布前に確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "ライセンス": "MIT",
            "主な違い": "エージェント向けのブラウザー自動化"
          },
          {
            "ツール": "[usecomputer](/ja/power-local-llm/usecomputer-review)",
            "ライセンス": "MIT",
            "主な違い": "画面と入力を操作するCLI"
          },
          {
            "ツール": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "ライセンス": "Apache 2.0",
            "主な違い": "モデル経由で手元のコードを実行"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Cuaは安全ですか？",
            "a": "設定するモード次第です。初期設定では入力と録画が確認なしで実行されます。無人で使うなら、マニフェスト付きのboundedか別の仮想マシンを使ってください。"
          },
          {
            "q": "Cuaは無料ですか？",
            "a": "ドライバー、SDK、LumeはMITライセンスです。Spacesは自分のPCでは無料で、枠を超えるリレープランとCua Cloudは有料です。"
          },
          {
            "q": "Cua Spacesは開発が続いていますか？",
            "a": "READMEは新機能を追加しない保守モードとしていますが、リリースは続いています。"
          },
          {
            "q": "対応OSは何ですか？",
            "a": "ドライバーはmacOS、Windows、Linuxで、LumeはApple Siliconが必要です。"
          },
          {
            "q": "開発元はどこですか？",
            "a": "Cua AI, Inc.で、プライバシーポリシーにはデラウェア州ドーバーの住所が記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Cuaは、実際のデスクトップアプリでエージェントを働かせたい開発者で、範囲を決められる人に向きます。boundedモードか別の仮想マシンを使い、不要ならテレメトリを止め、クラウドモデルはエージェントと同じものを見ることを忘れないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Cua公式サイト](https://cua.ai) — 製品ページ。",
          "[CuaのリポジトリとREADME](https://github.com/trycua/cua#readme) — ライセンスと廃止パッケージを含むREADME。",
          "[権限モード](https://cua.ai/docs/cua-driver/guides/permissions) — 権限モードとその制限。",
          "[Cua Driverの運用](https://cua.ai/docs/cua-driver/guides/operate) — テレメトリとサービス運用。",
          "[ローカルモデルのガイド](https://cua.ai/docs/cua-driver/guides/local-models) — Ollamaとllama.cppの設定。",
          "[料金](https://cua.ai/pricing) — リレープラン（2027年1月1日確認）。",
          "[プライバシーポリシー](https://cua.ai/privacy-policy) — 会社名と所在地。",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Browser Use](/ja/power-local-llm/browser-use-review) — エージェント向けのブラウザー自動化",
          "[usecomputer](/ja/power-local-llm/usecomputer-review) — 画面と入力を操作するCLI",
          "[Open Interpreter](/ja/power-local-llm/open-interpreter-review) — モデル経由で手元のコードを実行",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua 评测：让 AI 智能体在后台操作你的应用",
    "seoTitle": "Cua 评测：让 AI 智能体在后台操作你的应用",
    "intro": "[Cua](https://cua.ai) 是 Cua AI, Inc. 推出的开源工具集，供智能体操作电脑，核心是 Cua Driver。本文介绍安装、本地模型、权限、用法和替代工具。",
    "metaDescription": "Cua 是免费的 MIT 驱动，让 AI 智能体在后台操作 macOS、Windows、Linux 桌面应用，也可配合本地模型。本文介绍安装、权限模式、用法与常见问题。",
    "twitterDescription": "Cua 是免费的 MIT 驱动，让 AI 智能体在后台操作 macOS、Windows、Linux 桌面应用，也可配合本地模型。本文介绍安装、权限模式、用法与常见问题。",
    "audience": "想让编程智能体操作桌面应用、并想知道它无需询问能做什么的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cua 评测",
    "targetKeywords": [
      "cua 评测",
      "cua driver",
      "trycua cua",
      "本地 computer use",
      "cua driver ollama",
      "cua 权限"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driver 让编程智能体在后台操作桌面应用和浏览器：在应用和平台支持时，不移动你的鼠标指针，也不抢占焦点（[README](https://github.com/trycua/cua)）。** 它采用 MIT 许可，支持 macOS、Windows 和 Linux，并可通过 Ollama 或 llama.cpp 使用本地模型。开始任务前请先选好[权限模式](https://cua.ai/docs/cua-driver/guides/permissions)：默认模式执行时不询问。",
    "quickAnswerTop": {
      "zh": {
        "question": "Cua 能配合本地模型使用吗？",
        "answer": "可以。项目提供了用 Ollama 或 llama.cpp 让本机模型操作应用的指南，建议上下文不少于 64K，并保持工具列表精简。",
        "bullets": [
          "在应用和平台支持时于后台操作应用。",
          "Cua Driver 和 Lume 采用 MIT 许可证。",
          "macOS 需要辅助功能和屏幕录制权限。",
          "Cua Spaces 按 FSL-1.1-MIT 开放源码，处于维护模式。"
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
        "label": "安装 Cua 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Cua 是什么？",
        "anchor": "what-is-cua"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "使用条件",
        "anchor": "requirements"
      },
      {
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "Cua 是一组开源工具，让 AI 智能体使用桌面应用，并在本地或云端沙箱中执行任务。"
          },
          {
            "type": "plain-terms",
            "text": "安装驱动并连接你的编程智能体后，它就能操作屏幕上的程序。"
          }
        ],
        "items": [
          "后台操作：在应用和平台支持时，不移动你的鼠标指针即可工作。",
          "核心：Cua Driver 支持 macOS、Windows 和 Linux。",
          "三种权限模式：standard、基于清单的 bounded 和 unrestricted。",
          "费用：代码免费；托管中继方案和 Cua Cloud 收费。",
          "版本：Cua Spaces 0.46.70（2027年1月1日）、Cua Driver 0.91.1（2026年12月31日，标记为预发布）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Cua 进行实测。本评测依据该项目的代码仓库、文档和问题追踪。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Cua 之前",
        "content": "**能操作桌面的智能体会对电脑产生实际影响，请在第一个任务前设定权限模式。**",
        "items": [
          "请先确认权限模式：默认模式下输入和录制无需确认。 [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "已知限制：[平台说明](https://cua.ai/docs/cua-driver/concepts/platform-support)列出了 Linux Wayland 的缺口，并称 KDE 和 Hyprland 支持为实验性。",
          "注意：README 称已弃用的 cuabot 软件包存在已知安全问题，要求不要运行。",
          "替代方案：[Browser Use](/zh/power-local-llm/browser-use-review)、[usecomputer](/zh/power-local-llm/usecomputer-review) 或 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)。"
        ],
        "note": "2027年1月1日阅读自厂商文档。"
      },
      "overview": {
        "id": "what-is-cua",
        "title": "Cua 是什么？",
        "content": [
          "**Cua 是一组相关工具的代码仓库：操作本机的 Cua Driver、在 Apple Silicon 上创建 macOS 与 Linux 虚拟机的 Lume，以及用于本地沙箱的 Cua SDK 和命令行工具。** 此外还有为智能体在你的设备上提供完整桌面的 Cua Spaces，以及用于评测的 Cua Bench。",
          "开发方是 Cua AI, Inc.。trycua.com 现在会跳转到 [cua.ai](https://cua.ai)。README 称智能体和模型由用户自备；代码位于 [trycua/cua](https://github.com/trycua/cua)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "itemHeadings": true,
        "content": [
          "**Cua Driver 用脚本安装；Cua Spaces 提供 macOS 签名安装包以及 Windows 和 Linux 版本。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "Driver（macOS、Linux）",
            "获取方法": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "项目": "Driver（Windows）",
            "获取方法": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "项目": "Spaces 安装包",
            "获取方法": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "项目": "官网",
            "获取方法": "[cua.ai](https://cua.ai)"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "已读版本：Cua Spaces 0.46.70（2027年1月1日）和 Cua Driver 0.91.1（2026年12月31日，预发布标记），据 GitHub。把安装脚本传给 shell 之前请先阅读。"
      },
      "requirements": {
        "id": "requirements",
        "title": "使用条件",
        "itemHeadings": true,
        "content": [
          "**要求取决于使用哪一部分；驱动需要桌面会话，在 macOS 上还需两项系统权限。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源说明": "macOS 14+、Windows 10/11，或带 X11、受支持的 Wayland 合成器或 XWayland 及 AT-SPI 2 的 64 位 Linux"
          },
          {
            "项目": "macOS 权限",
            "来源说明": "辅助功能和屏幕录制"
          },
          {
            "项目": "智能体",
            "来源说明": "支持 MCP 或 skills，如 Claude Code、Codex"
          },
          {
            "项目": "本地模型",
            "来源说明": "Ollama 或 llama.cpp，上下文至少 64K"
          },
          {
            "项目": "macOS Spaces",
            "来源说明": "Apple Silicon 上的 macOS 26 或更高"
          },
          {
            "项目": "价格",
            "来源说明": "免费 0 美元；Pro 每月 18 美元（年付 15）；Teams 每席位 30 美元（年付 25）"
          }
        ],
        "note": "这些方案针对从外部访问自己电脑的托管中继。未找到本地模型所需内存或显存的数字。"
      },
      "setup": {
        "id": "setup",
        "title": "设置步骤",
        "numberedItems": [
          "用下面的脚本（macOS、Linux）或 PowerShell 命令（Windows）安装 Cua Driver，先读[快速入门](https://cua.ai/docs/cua-driver/quickstart)。",
          "macOS 上运行 `cua-driver permissions grant`，授予辅助功能和屏幕录制权限。",
          "用 `cua-driver status` 和 `cua-driver doctor` 确认能访问桌面。",
          "安装程序会连接已安装的 Claude Code、Codex 和 Factory Droid；之后新装了客户端请再运行 `cua-driver connect`。",
          "正式使用前先选[权限模式](https://cua.ai/docs/cua-driver/guides/permissions)。",
          "新开一个智能体会话，让它在计算器中算 6 × 7。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**后台操作。** 应用和平台支持时，驱动可在不移动鼠标指针的情况下操作。",
          "**命令行、MCP 与 SDK。** 列出了 Python、TypeScript 和 Rust SDK。",
          "**本地沙箱。** 可通过命令行或 Python 创建容器和虚拟机。",
          "**纯文本模型。** 有选项让智能体只用无障碍树工作，不截图。",
          "**三种权限模式。** standard、按清单限定的 bounded，以及 unrestricted。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**驱动在你的电脑上运行；模型能看到什么取决于所连接的模型，因此云端模型会收到屏幕内容。** 关于 Spaces 中继，Cua 官网称中继在转发时可以读取流量，但不存储。",
          "使用遥测默认开启。文档称其不含内容（提示词、输入文字、截图、文件路径等），发送到 PostHog 的欧盟端点。运行 `cua-driver telemetry disable` 或设置 `DO_NOT_TRACK=1` 可关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "[权限指南](https://cua.ai/docs/cua-driver/guides/permissions)指出 unrestricted 模式对提示词注入没有任何防护，仅应在可丢弃的环境中使用。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在桌面应用里核对结果。** 教程让智能体使用计算器并确认显示 42。",
          "**测试自己的应用。** 让编程智能体点击你的应用并报告所见。",
          "**用本地模型运行。** [指南](https://cua.ai/docs/cua-driver/guides/local-models)通过 Ollama 或 llama.cpp 用 Muse Glimmer 30B，以 Claude Code 作为框架。",
          "**记录智能体的操作。** 录制功能内置于驱动。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**无人值守仍用默认模式。** 请用 `bounded` 并审核清单。",
          "**macOS 权限过期。** 应用已启用但状态显示 `false` 时，请[重置权限](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions)。",
          "**上下文太小。** 本地模型指南要求至少 64K 并精简工具列表。",
          "**会话不对。** 在你希望智能体操作的桌面会话里启动驱动。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想让编程智能体测试或操作桌面应用的开发者。**",
          "**能管理上下文大小、接受效果不及大型云端模型的本地模型用户。**",
          "**能把智能体隔离在虚拟机或备用电脑中的团队。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与注意事项",
        "items": [
          "unrestricted 模式无法防范提示注入；权限指南仅建议用于一次性或完全可信的机器。",
          "**安全公告。** [公告页面](https://github.com/trycua/cua/security/advisories)包含已弃用 cua-agent 的两项高危漏洞，已在 0.9.1 修复。",
          "**许可证。** 部分代码为 FSL-1.1-MIT，可选的感知扩展含 AGPL-3.0 模型，再分发前请核对。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "许可证": "MIT",
            "主要区别": "面向智能体的浏览器自动化"
          },
          {
            "工具": "[usecomputer](/zh/power-local-llm/usecomputer-review)",
            "许可证": "MIT",
            "主要区别": "屏幕与输入控制命令行工具"
          },
          {
            "工具": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "许可证": "Apache 2.0",
            "主要区别": "通过模型在本机运行代码"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Cua 安全吗？",
            "a": "取决于你设置的模式。默认模式下输入和录制无需确认；无人值守时请用带清单的 bounded 模式或单独的虚拟机。"
          },
          {
            "q": "Cua 免费吗？",
            "a": "驱动、SDK 和 Lume 采用 MIT 许可证。Spaces 在自己的电脑上免费；超出免费额度的中继方案和 Cua Cloud 收费。"
          },
          {
            "q": "Cua Spaces 还在开发吗？",
            "a": "README 称其处于不再添加新功能的维护模式，但仍在发布版本。"
          },
          {
            "q": "支持哪些系统？",
            "a": "驱动支持 macOS、Windows 和 Linux；Lume 需要 Apple Silicon。"
          },
          {
            "q": "谁开发 Cua？",
            "a": "Cua AI, Inc.，其隐私政策给出特拉华州多佛的地址。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Cua 适合想让智能体在真实桌面应用中工作、且愿意划定边界的开发者。建议使用 bounded 模式或单独的虚拟机，不需要时关闭遥测，并记住云端模型看到的就是智能体看到的。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Cua 官网](https://cua.ai) — 产品页面。",
          "[Cua 代码仓库与 README](https://github.com/trycua/cua#readme) — 含许可证与弃用软件包的 README。",
          "[权限模式](https://cua.ai/docs/cua-driver/guides/permissions) — 权限模式及其限制。",
          "[Cua Driver 运行说明](https://cua.ai/docs/cua-driver/guides/operate) — 遥测与服务运行。",
          "[本地模型指南](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama 与 llama.cpp 配置。",
          "[价格](https://cua.ai/pricing) — 中继方案，2027年1月1日查阅。",
          "[隐私政策](https://cua.ai/privacy-policy) — 公司名称与地址。",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Browser Use](/zh/power-local-llm/browser-use-review) — 面向智能体的浏览器自动化",
          "[usecomputer](/zh/power-local-llm/usecomputer-review) — 屏幕与输入控制命令行工具",
          "[Open Interpreter](/zh/power-local-llm/open-interpreter-review) — 通过模型在本机运行代码",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Cua: وكلاء يشغّلون تطبيقاتك في الخلفية",
    "seoTitle": "مراجعة Cua: وكلاء يشغّلون تطبيقاتك في الخلفية",
    "intro": "[Cua](https://cua.ai) مجموعة أدوات مفتوحة المصدر من Cua AI, Inc. لوكلاء يشغّلون الحواسيب، ونواتها Cua Driver. تتناول المراجعة الإعداد والنماذج المحلية والأذونات والاستخدام والبدائل.",
    "metaDescription": "Cua برنامج تشغيل مجاني برخصة MIT يتيح لوكلاء AI تشغيل تطبيقات macOS وWindows وLinux في الخلفية، ومع نماذج محلية أيضًا. الإعداد والأذونات.",
    "twitterDescription": "Cua برنامج تشغيل مجاني برخصة MIT يتيح لوكلاء AI تشغيل تطبيقات macOS وWindows وLinux في الخلفية، ومع نماذج محلية أيضًا. الإعداد والأذونات.",
    "audience": "المطورون الذين يريدون أن يشغّل وكيل البرمجة تطبيقات سطح المكتب ومعرفة ما يفعله دون سؤال.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة cua",
    "targetKeywords": [
      "مراجعة cua",
      "cua driver",
      "trycua cua",
      "وكيل computer use محلي",
      "cua driver ollama",
      "صلاحيات cua"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**يتيح Cua Driver لوكيل البرمجة تشغيل تطبيقات سطح المكتب والمتصفحات في الخلفية، دون تحريك مؤشرك أو سحب التركيز حين يدعم التطبيق والمنصة ذلك ([README](https://github.com/trycua/cua)).** وهو برخصة MIT، ويعمل على macOS وWindows وLinux ومع نماذج محلية عبر Ollama أو llama.cpp. اختر [وضع الأذونات](https://cua.ai/docs/cua-driver/guides/permissions) قبل أول مهمة، فالوضع الافتراضي ينفّذ دون سؤال.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Cua مع نموذج محلي؟",
        "answer": "نعم. يوجد دليل لتشغيل التطبيقات بنموذج على جهازك عبر Ollama أو llama.cpp، وينصح بسياق لا يقل عن 64K وقائمة أدوات صغيرة.",
        "bullets": [
          "يشغّل التطبيقات في الخلفية حين يدعم التطبيق والمنصة ذلك.",
          "Cua Driver وLume برخصة MIT.",
          "يحتاج macOS إلى إذني إمكانية الوصول وتسجيل الشاشة.",
          "Cua Spaces متاح المصدر برخصة FSL-1.1-MIT وفي وضع الصيانة."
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
        "label": "قبل تثبيت Cua",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Cua؟",
        "anchor": "what-is-cua"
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
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Cua مجموعة أدوات مفتوحة المصدر تمكّن الوكلاء من استخدام تطبيقات سطح المكتب وتنفيذ المهام في بيئات معزولة محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت برنامج التشغيل وتربط وكيل البرمجة، فيصبح قادراً على تشغيل البرامج على الشاشة."
          }
        ],
        "items": [
          "العمل في الخلفية: دون تحريك مؤشرك حين يدعم التطبيق والمنصة ذلك.",
          "الأساس: يعمل Cua Driver على macOS وWindows وLinux.",
          "ثلاثة أوضاع أذونات: standard وbounded بملف تعريفي وunrestricted.",
          "التكلفة: الشيفرة مجانية، وخطط الترحيل المستضاف وCua Cloud مدفوعة.",
          "الإصدارات: Cua Spaces 0.46.70 (1 يناير 2027) وCua Driver 0.91.1 (31 ديسمبر 2026، موسوم كإصدار أولي)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة Cua عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه ومتتبّع المشكلات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Cua",
        "content": "**وكيل لديه وصول إلى سطح المكتب يفعل أشياء حقيقية على حاسوبك، فحدد وضع الصلاحيات قبل أول مهمة.**",
        "items": [
          "تحقق من وضع الأذونات أولًا: في الوضع الافتراضي يجري الإدخال والتسجيل دون سؤال. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "قيد معروف: تذكر [صفحة المنصات](https://cua.ai/docs/cua-driver/concepts/platform-support) ثغرات في Linux Wayland وتصف دعم KDE وHyprland بأنه تجريبي.",
          "تنبيه: يقول ملف README إن حزمة cuabot المتوقفة بها مشكلات أمنية معروفة ويطلب عدم تشغيلها.",
          "البدائل: [Browser Use](/ar/power-local-llm/browser-use-review) أو [usecomputer](/ar/power-local-llm/usecomputer-review) أو [Open Interpreter](/ar/power-local-llm/open-interpreter-review)."
        ],
        "note": "قُرئ في 1 يناير 2027 من وثائق الشركة المطوّرة."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "ما هو Cua؟",
        "content": [
          "**Cua مستودع أدوات مترابطة: Cua Driver لتشغيل حاسوبك، وLume لأجهزة افتراضية بنظامي macOS وLinux على Apple Silicon، وحزمة SDK وأداة سطر أوامر للبيئات المعزولة المحلية.** ويضم أيضاً تطبيق Cua Spaces الذي يمنح الوكلاء أسطح مكتب كاملة على أجهزتك، وCua Bench للتقييم.",
          "الشركة المطورة Cua AI, Inc. ويحوّل العنوان trycua.com الآن إلى [cua.ai](https://cua.ai). ووفق README فأنت تحضر الوكيل والنموذج؛ الشيفرة في [trycua/cua](https://github.com/trycua/cua)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "itemHeadings": true,
        "content": [
          "**يُثبّت Cua Driver ببرنامج نصي، ولـ Cua Spaces مثبّتات موقعة لنظام macOS ونسخ لـ Windows وLinux.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Driver (macOS وLinux)",
            "كيفية الحصول عليه": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "الخيار": "Driver (Windows)",
            "كيفية الحصول عليه": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "الخيار": "مثبّتات Spaces",
            "كيفية الحصول عليه": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[cua.ai](https://cua.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "الإصدارات المقروءة: Cua Spaces 0.46.70 بتاريخ 1 يناير 2027 وCua Driver 0.91.1 بتاريخ 31 ديسمبر 2026 (إصدار أولي) بحسب GitHub. اقرأ سكربت التثبيت قبل تمريره إلى الصدفة."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تعتمد المتطلبات على الجزء المستخدم؛ يحتاج برنامج التشغيل إلى جلسة سطح مكتب، وعلى macOS إلى إذنين.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "macOS 14+ أو Windows 10/11 أو Linux بمعمارية 64 بت مع X11 أو مركّب Wayland مدعوم أو XWayland وAT-SPI 2"
          },
          {
            "البند": "أذونات macOS",
            "ما تقوله المصادر": "إمكانية الوصول وتسجيل الشاشة"
          },
          {
            "البند": "الوكيل",
            "ما تقوله المصادر": "يدعم MCP أو skills مثل Claude Code أو Codex"
          },
          {
            "البند": "النموذج المحلي",
            "ما تقوله المصادر": "Ollama أو llama.cpp وسياق 64K على الأقل"
          },
          {
            "البند": "Spaces على macOS",
            "ما تقوله المصادر": "macOS 26 أو أحدث على Apple Silicon"
          },
          {
            "البند": "السعر",
            "ما تقوله المصادر": "مجاني 0$؛ Pro بـ 18$ شهرياً (15$ سنوياً)؛ Teams بـ 30$ للمقعد (25$ سنوياً)"
          }
        ],
        "note": "تغطي الخطط خدمة الترحيل المستضافة للوصول إلى حواسيبك من الخارج. لم نجد متطلبات ذاكرة للنماذج المحلية."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "ثبّت Cua Driver بالسكربت أدناه (على macOS وLinux) أو بأمر PowerShell (على Windows)، واقرأ [دليل البدء](https://cua.ai/docs/cua-driver/quickstart) أولًا.",
          "على macOS نفّذ `cua-driver permissions grant` واسمح بإمكانية الوصول وتسجيل الشاشة.",
          "تحقق من الوصول إلى سطح المكتب بـ `cua-driver status` و`cua-driver doctor`.",
          "يربط المثبّت Claude Code وCodex وFactory Droid إن وُجدت؛ وأعد تنفيذ `cua-driver connect` بعد إضافة أحدها.",
          "اختر [وضع الأذونات](https://cua.ai/docs/cua-driver/guides/permissions) قبل العمل الفعلي.",
          "ابدأ جلسة وكيل جديدة واطلب منه حساب 6 × 7 في الآلة الحاسبة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "items": [
          "**تحكم في الخلفية.** يعمل برنامج التشغيل دون تحريك المؤشر حين يدعم التطبيق والمنصة ذلك.",
          "**سطر أوامر وMCP وSDK.** تذكر حزم لـ Python وTypeScript وRust.",
          "**بيئات معزولة محلية.** حاويات وأجهزة افتراضية عبر سطر الأوامر أو Python.",
          "**نماذج نصية فقط.** خيار يجعل الوكيل يعمل بشجرة إمكانية الوصول دون لقطات.",
          "**ثلاثة أوضاع صلاحيات.** standard وbounded المقيد ببيان وunrestricted."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يعمل برنامج التشغيل على جهازك؛ وما يراه النموذج يتوقف على النموذج المتصل، فالنموذج السحابي يستقبل محتوى الشاشة.** وعن خدمة ترحيل Spaces يقول موقع Cua إنها تستطيع قراءة البيانات أثناء مرورها دون تخزينها.",
          "القياس عن بعد مفعّل افتراضياً. تقول الوثائق إنه لا يحوي محتوى (أوامر أو نصاً مكتوباً أو لقطات أو مسارات) ويُرسل إلى نقطة أوروبية لدى PostHog. ويوقفه `cua-driver telemetry disable` أو `DO_NOT_TRACK=1`."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يذكر [دليل الصلاحيات](https://cua.ai/docs/cua-driver/guides/permissions) أن وضع unrestricted لا يوفر حماية من حقن الأوامر؛ استخدمه فقط على أجهزة يمكن الاستغناء عنها."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**التحقق من نتيجة في تطبيق.** يجعل الدليل التعليمي الوكيل يستخدم الآلة الحاسبة ويتأكد من ظهور 42.",
          "**اختبار تطبيقك.** دع وكيل البرمجة يتنقل في تطبيقك ويبلّغ بما يراه.",
          "**التشغيل بنموذج محلي.** يستخدم [الدليل](https://cua.ai/docs/cua-driver/guides/local-models) نموذج Muse Glimmer 30B مع Claude Code عبر Ollama أو llama.cpp.",
          "**تسجيل أفعال الوكيل.** التسجيل مدمج في برنامج التشغيل."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ترك الوضع الافتراضي في التشغيل دون مراقبة.** استخدم `bounded` بملف تعريفي مُراجَع.",
          "**أذونات macOS قديمة.** إذا كان التطبيق مفعّلًا والحالة `false`، [أعد ضبط الأذونات](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions).",
          "**سياق صغير جدًا.** يطلب دليل النماذج المحلية 64K على الأقل وقائمة أدوات قصيرة.",
          "**جلسة خاطئة.** شغّل برنامج التشغيل في جلسة سطح المكتب التي تريد أن يعمل فيها الوكيل."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون** الذين يريدون أن يختبر وكيل البرمجة تطبيقات سطح المكتب أو يشغّلها.",
          "**مستخدمو النماذج المحلية** القادرون على إدارة حجم السياق ويقبلون نتائج أضعف من النماذج السحابية الكبيرة.",
          "**الفرق التي يمكنها عزل الوكيل** في جهاز افتراضي أو حاسوب منفصل."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والتنبيهات",
        "items": [
          "لا يحمي وضع unrestricted من حقن التعليمات، ويقصره الدليل على أجهزة مؤقتة أو موثوقة تمامًا.",
          "**التنبيهات الأمنية.** تشمل [التنبيهات المنشورة](https://github.com/trycua/cua/security/advisories) تنبيهين عاليي الخطورة في حزمة cua-agent المتوقفة، أُصلحا في 0.9.1.",
          "**التراخيص.** بعض الأجزاء برخصة FSL-1.1-MIT، وإضافة إدراك اختيارية تتضمن نموذجاً برخصة AGPL-3.0؛ تحقق قبل إعادة التوزيع."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "أتمتة المتصفح للوكلاء"
          },
          {
            "الأداة": "[usecomputer](/ar/power-local-llm/usecomputer-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "أداة سطر أوامر للتحكم بالشاشة والإدخال"
          },
          {
            "الأداة": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "الترخيص": "Apache 2.0",
            "الفرق الرئيسي": "ينفذ الشيفرة على جهازك عبر نموذج"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل استخدام Cua آمن؟",
            "a": "يتوقف ذلك على الوضع. في الوضع الافتراضي يجري الإدخال والتسجيل دون سؤال؛ وللعمل دون مراقبة استخدم bounded بملف تعريفي أو آلة افتراضية منفصلة."
          },
          {
            "q": "هل Cua مجاني؟",
            "a": "برنامج التشغيل وSDK وLume برخصة MIT. وSpaces مجاني على حواسيبك؛ أما خطط الترحيل فوق الحد وCua Cloud فمدفوعة."
          },
          {
            "q": "هل ما زال Cua Spaces يُطوَّر؟",
            "a": "يصفه README بأنه في وضع صيانة دون ميزات جديدة، مع استمرار الإصدارات."
          },
          {
            "q": "ما الأنظمة المدعومة؟",
            "a": "برنامج التشغيل على macOS وWindows وLinux، ويحتاج Lume إلى Apple Silicon."
          },
          {
            "q": "من يطور Cua؟",
            "a": "شركة Cua AI, Inc.، وتذكر في سياسة الخصوصية عنواناً في دوفر بولاية ديلاوير."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Cua المطورين الذين يريدون أن يعمل الوكلاء في تطبيقات حقيقية وهم مستعدون لوضع حدود. استخدم وضع bounded أو جهازاً افتراضياً منفصلاً، وأوقف القياس عن بعد إن لم ترده، وتذكر أن النموذج السحابي يرى ما يراه الوكيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Cua](https://cua.ai) — صفحات المنتج.",
          "[مستودع Cua وملف README](https://github.com/trycua/cua#readme) — ملف README مع التراخيص والحزم المتوقفة.",
          "[أوضاع الصلاحيات](https://cua.ai/docs/cua-driver/guides/permissions) — أوضاع الصلاحيات وحدودها.",
          "[تشغيل Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — القياس عن بعد وتشغيل الخدمة.",
          "[دليل النماذج المحلية](https://cua.ai/docs/cua-driver/guides/local-models) — إعداد Ollama وllama.cpp.",
          "[الأسعار](https://cua.ai/pricing) — خطط الترحيل، قُرئت في 1 يناير 2027.",
          "[سياسة الخصوصية](https://cua.ai/privacy-policy) — اسم الشركة وعنوانها.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Browser Use](/ar/power-local-llm/browser-use-review) — أتمتة المتصفح للوكلاء",
          "[usecomputer](/ar/power-local-llm/usecomputer-review) — أداة سطر أوامر للتحكم بالشاشة والإدخال",
          "[Open Interpreter](/ar/power-local-llm/open-interpreter-review) — ينفذ الشيفرة على جهازك عبر نموذج",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Cua 리뷰: 백그라운드에서 앱을 조작하는 에이전트",
    "seoTitle": "Cua 리뷰: 백그라운드에서 앱을 조작하는 에이전트",
    "intro": "[Cua](https://cua.ai)는 컴퓨터를 조작하는 에이전트를 위한 Cua AI, Inc.의 오픈소스 도구 모음이며 핵심은 Cua Driver입니다. 설치, 로컬 모델, 권한, 사용법, 대안을 다룹니다.",
    "metaDescription": "Cua는 AI 에이전트가 macOS·Windows·Linux 앱을 백그라운드에서 조작하게 하는 무료 MIT 드라이버입니다. 로컬 모델도 지원합니다.",
    "twitterDescription": "Cua는 AI 에이전트가 macOS·Windows·Linux 앱을 백그라운드에서 조작하게 하는 무료 MIT 드라이버입니다. 로컬 모델도 지원합니다.",
    "audience": "코딩 에이전트가 데스크톱 앱을 조작하게 하려 하며, 묻지 않고 무엇을 할 수 있는지 알고 싶은 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cua 리뷰",
    "targetKeywords": [
      "cua 리뷰",
      "cua driver",
      "trycua cua",
      "로컬 computer use",
      "cua driver ollama",
      "cua 권한"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cua Driver를 쓰면 코딩 에이전트가 데스크톱 앱과 브라우저를 백그라운드에서 조작합니다. 앱과 플랫폼이 지원하면 마우스 포인터를 움직이거나 포커스를 빼앗지 않습니다([README](https://github.com/trycua/cua)).** MIT 라이선스이며 macOS, Windows, Linux에서 동작하고 Ollama나 llama.cpp의 로컬 모델도 쓸 수 있습니다. 첫 작업 전에 [권한 모드](https://cua.ai/docs/cua-driver/guides/permissions)를 고르십시오. 기본 모드는 묻지 않고 실행합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬 모델로 쓸 수 있습니까?",
        "answer": "그렇습니다. Ollama나 llama.cpp로 내 컴퓨터의 모델이 앱을 조작하게 하는 가이드가 있습니다. 컨텍스트 64K 이상과 작은 도구 목록을 권합니다.",
        "bullets": [
          "앱과 플랫폼이 지원하면 백그라운드에서 앱을 조작합니다.",
          "Cua Driver와 Lume는 MIT 라이선스입니다.",
          "macOS에는 손쉬운 사용과 화면 기록 권한이 필요합니다.",
          "Cua Spaces는 FSL-1.1-MIT 소스 공개이며 유지보수 모드입니다."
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
        "label": "Cua 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Cua란?",
        "anchor": "what-is-cua"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 환경",
        "anchor": "requirements"
      },
      {
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
        "label": "누구에게 적합한가",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "label": "함께 읽기",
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
            "text": "Cua는 AI 에이전트가 데스크톱 앱을 사용하고 로컬 또는 클라우드 샌드박스에서 작업하게 하는 오픈소스 도구 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "드라이버를 설치하고 코딩 에이전트를 연결하면 화면의 프로그램을 조작할 수 있습니다."
          }
        ],
        "items": [
          "백그라운드 조작: 앱과 플랫폼이 지원하면 포인터를 움직이지 않고 작업합니다.",
          "핵심: Cua Driver는 macOS, Windows, Linux에서 동작합니다.",
          "권한 모드 3가지: standard, 매니페스트로 제한하는 bounded, unrestricted.",
          "비용: 코드는 무료이며 호스팅 릴레이 요금제와 Cua Cloud는 유료입니다.",
          "릴리스: Cua Spaces 0.46.70(2027년 1월 1일), Cua Driver 0.91.1(2026년 12월 31일, 사전 릴리스 표시)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Cua를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 이슈 목록을 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cua 설치 전에",
        "content": "**데스크톱에 접근하는 에이전트는 실제 작업을 수행하므로 첫 작업 전에 권한 모드를 정하십시오.**",
        "items": [
          "먼저 권한 모드를 확인하십시오. 기본 모드에서는 입력과 녹화가 묻지 않고 실행됩니다. [→](https://cua.ai/docs/cua-driver/guides/permissions)",
          "알려진 제한: [플랫폼 페이지](https://cua.ai/docs/cua-driver/concepts/platform-support)는 Linux Wayland의 빈틈을 적고 KDE와 Hyprland 지원을 실험적이라고 설명합니다.",
          "주의: README는 중단된 cuabot 패키지에 알려진 보안 문제가 있으니 실행하지 말라고 합니다.",
          "대안: [Browser Use](/ko/power-local-llm/browser-use-review), [usecomputer](/ko/power-local-llm/usecomputer-review), [Open Interpreter](/ko/power-local-llm/open-interpreter-review)."
        ],
        "note": "2027년 1월 1일 제작사 문서 기준입니다."
      },
      "overview": {
        "id": "what-is-cua",
        "title": "Cua란?",
        "content": [
          "**Cua는 관련 도구를 모은 저장소입니다. 내 컴퓨터를 조작하는 Cua Driver, Apple Silicon에서 macOS·Linux 가상 머신을 만드는 Lume, 로컬 샌드박스를 다루는 Cua SDK와 CLI가 있습니다.** 내 기기에서 에이전트에게 전체 데스크톱을 주는 Cua Spaces와 평가용 Cua Bench도 포함됩니다.",
          "개발사는 Cua AI, Inc.입니다. trycua.com은 현재 [cua.ai](https://cua.ai)로 이동합니다. README에 따르면 에이전트와 모델은 사용자가 준비합니다. 코드는 [trycua/cua](https://github.com/trycua/cua)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "itemHeadings": true,
        "content": [
          "**Cua Driver는 스크립트로 설치하며, Cua Spaces는 macOS 서명 설치 파일과 Windows·Linux 빌드가 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Driver (macOS, Linux)",
            "받는 방법": "`/bin/bash -c \"$(curl -fsSL https://cua.ai/driver/install.sh)\"`"
          },
          {
            "항목": "Driver (Windows)",
            "받는 방법": "`irm https://cua.ai/driver/install.ps1 | iex`"
          },
          {
            "항목": "Spaces 설치 파일",
            "받는 방법": "[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[cua.ai](https://cua.ai)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/trycua/cua](https://github.com/trycua/cua)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[cua.ai/privacy-policy](https://cua.ai/privacy-policy)"
          }
        ],
        "note": "확인한 버전: GitHub 기준 Cua Spaces 0.46.70(2027년 1월 1일), Cua Driver 0.91.1(2026년 12월 31일, 사전 릴리스). 설치 스크립트는 셸에 넘기기 전에 읽으십시오."
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 환경",
        "itemHeadings": true,
        "content": [
          "**요구 사항은 사용하는 부분에 따라 다르며, 드라이버는 데스크톱 세션과 macOS에서 두 가지 권한이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처 내용"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "출처 내용": "macOS 14+, Windows 10/11, 또는 X11·지원되는 Wayland 컴포지터·XWayland와 AT-SPI 2를 갖춘 64비트 Linux"
          },
          {
            "항목": "macOS 권한",
            "출처 내용": "손쉬운 사용, 화면 기록"
          },
          {
            "항목": "에이전트",
            "출처 내용": "Claude Code, Codex 등 MCP나 스킬 지원"
          },
          {
            "항목": "로컬 모델",
            "출처 내용": "Ollama 또는 llama.cpp, 컨텍스트 64K 이상"
          },
          {
            "항목": "macOS Spaces",
            "출처 내용": "Apple Silicon의 macOS 26 이상"
          },
          {
            "항목": "가격",
            "출처 내용": "무료 0달러, Pro 월 18달러(연간 15), Teams 좌석당 30달러(연간 25)"
          }
        ],
        "note": "요금제는 외부에서 내 컴퓨터에 접속하는 호스팅 릴레이에 적용됩니다. 로컬 모델의 RAM·VRAM 요구치는 찾지 못했습니다. 가격은 국가별로 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "설정 단계",
        "numberedItems": [
          "아래 스크립트(macOS, Linux) 또는 PowerShell 명령(Windows)으로 Cua Driver를 설치합니다. 먼저 [빠른 시작](https://cua.ai/docs/cua-driver/quickstart)을 읽으십시오.",
          "macOS에서는 `cua-driver permissions grant`를 실행해 손쉬운 사용과 화면 기록을 허용합니다.",
          "`cua-driver status`와 `cua-driver doctor`로 데스크톱 접근을 확인합니다.",
          "설치 프로그램은 Claude Code, Codex, Factory Droid가 있으면 연결합니다. 나중에 추가하면 `cua-driver connect`를 다시 실행합니다.",
          "실제 작업 전에 [권한 모드](https://cua.ai/docs/cua-driver/guides/permissions)를 고릅니다.",
          "새 에이전트 세션을 열어 계산기에서 6 × 7을 계산시킵니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "items": [
          "**백그라운드 조작.** 앱과 플랫폼이 지원하면 포인터를 움직이지 않고 조작할 수 있습니다.",
          "**CLI, MCP, SDK.** Python, TypeScript, Rust SDK가 소개됩니다.",
          "**로컬 샌드박스.** CLI나 Python으로 컨테이너와 가상 머신을 만듭니다.",
          "**텍스트 전용 모델.** 스크린샷 없이 접근성 트리로 작업하는 옵션이 있습니다.",
          "**세 가지 권한 모드.** standard, 매니페스트로 제한하는 bounded, unrestricted입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**드라이버는 내 컴퓨터에서 동작하지만 모델이 무엇을 보는지는 연결한 모델에 달려 있어, 클라우드 모델은 화면 내용을 받습니다.** Spaces 릴레이에 대해 공식 사이트는 통과하는 트래픽을 읽을 수 있으나 저장하지 않는다고 밝힙니다.",
          "사용 텔레메트리는 기본으로 켜져 있습니다. 문서에 따르면 프롬프트, 입력 텍스트, 스크린샷, 파일 경로 같은 내용은 포함하지 않으며 PostHog의 EU 엔드포인트로 갑니다. `cua-driver telemetry disable`이나 `DO_NOT_TRACK=1`로 끕니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "[권한 가이드](https://cua.ai/docs/cua-driver/guides/permissions)는 unrestricted 모드에 프롬프트 인젝션 방어가 없다고 명시합니다. 버려도 되는 환경에서만 쓰십시오."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**데스크톱 앱에서 결과 확인.** 튜토리얼은 에이전트가 계산기를 써서 42 표시를 확인하게 합니다.",
          "**내 앱 테스트.** 코딩 에이전트가 앱을 눌러 보고 본 내용을 알려 주게 합니다.",
          "**로컬 모델로 실행.** [가이드](https://cua.ai/docs/cua-driver/guides/local-models)는 Ollama나 llama.cpp의 Muse Glimmer 30B를 Claude Code 하네스로 사용합니다.",
          "**에이전트의 작업 기록.** 녹화 기능이 드라이버에 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**무인 실행을 기본 모드로 둠.** 검토한 매니페스트와 `bounded`를 쓰십시오.",
          "**오래된 macOS 권한.** 앱이 켜져 있는데 상태가 `false`면 [권한을 재설정](https://cua.ai/docs/cua-driver/guides/troubleshoot#reset-stale-macos-permissions)하십시오.",
          "**작은 컨텍스트.** 로컬 모델 가이드는 최소 64K와 짧은 도구 목록을 요구합니다.",
          "**다른 세션에서 실행.** 에이전트가 조작할 데스크톱 세션에서 드라이버를 시작하십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**코딩 에이전트가 데스크톱 앱을 시험하거나 조작하게 하려는 개발자.**",
          "**컨텍스트 크기를 관리할 수 있고 대형 클라우드 모델보다 결과가 떨어질 수 있음을 감수하는 로컬 모델 사용자.**",
          "**에이전트를 가상 머신이나 별도 컴퓨터에 격리할 수 있는 팀.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 주의 사항",
        "items": [
          "unrestricted 모드는 프롬프트 인젝션을 막지 못하며, 가이드는 일회용이거나 완전히 신뢰하는 컴퓨터에만 쓰라고 합니다.",
          "**보안 권고.** [공개 권고](https://github.com/trycua/cua/security/advisories)에는 중단된 cua-agent 패키지의 높음 등급 2건이 있으며 0.9.1에서 수정됐습니다.",
          "**라이선스.** 일부는 FSL-1.1-MIT이고 선택형 인식 확장에는 AGPL-3.0 모델이 있으니 재배포 전에 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "라이선스": "MIT",
            "주요 차이": "에이전트용 브라우저 자동화"
          },
          {
            "도구": "[usecomputer](/ko/power-local-llm/usecomputer-review)",
            "라이선스": "MIT",
            "주요 차이": "화면·입력 제어 CLI"
          },
          {
            "도구": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "라이선스": "Apache 2.0",
            "주요 차이": "모델을 통해 내 컴퓨터에서 코드 실행"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Cua는 안전합니까?",
            "a": "설정한 모드에 달려 있습니다. 기본 모드에서는 입력과 녹화가 묻지 않고 실행되므로, 무인 작업에는 매니페스트를 둔 bounded 모드나 별도 가상 머신을 쓰십시오."
          },
          {
            "q": "Cua는 무료입니까?",
            "a": "드라이버, SDK, Lume는 MIT 라이선스입니다. Spaces는 내 컴퓨터에서 무료이며, 한도를 넘는 릴레이 요금제와 Cua Cloud는 유료입니다."
          },
          {
            "q": "Cua Spaces는 계속 개발됩니까?",
            "a": "README는 새 기능이 없는 유지보수 모드라고 하지만 버전은 계속 나옵니다."
          },
          {
            "q": "어떤 운영체제를 지원합니까?",
            "a": "드라이버는 macOS, Windows, Linux이며 Lume는 Apple Silicon이 필요합니다."
          },
          {
            "q": "누가 만듭니까?",
            "a": "개인정보 처리방침에 델라웨어주 도버 주소를 둔 Cua AI, Inc.입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Cua는 실제 데스크톱 앱에서 에이전트를 일하게 하고 경계를 정할 준비가 된 개발자에게 맞습니다. bounded 모드나 별도 가상 머신을 쓰고, 원치 않으면 텔레메트리를 끄며, 클라우드 모델은 에이전트가 보는 것을 본다는 점을 기억하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Cua 웹사이트](https://cua.ai) — 제품 페이지.",
          "[Cua 저장소와 README](https://github.com/trycua/cua#readme) — 라이선스와 중단 패키지가 담긴 README.",
          "[권한 모드](https://cua.ai/docs/cua-driver/guides/permissions) — 권한 모드와 제한.",
          "[Cua Driver 운영](https://cua.ai/docs/cua-driver/guides/operate) — 텔레메트리와 서비스 운영.",
          "[로컬 모델 가이드](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama·llama.cpp 설정.",
          "[요금](https://cua.ai/pricing) — 릴레이 요금제, 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://cua.ai/privacy-policy) — 회사명과 주소.",
          "[Quickstart](https://cua.ai/docs/cua-driver/quickstart)",
          "[Troubleshoot](https://cua.ai/docs/cua-driver/guides/troubleshoot)",
          "[Security advisories](https://github.com/trycua/cua/security/advisories)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Browser Use](/ko/power-local-llm/browser-use-review) — 에이전트용 브라우저 자동화",
          "[usecomputer](/ko/power-local-llm/usecomputer-review) — 화면·입력 제어 CLI",
          "[Open Interpreter](/ko/power-local-llm/open-interpreter-review) — 모델을 통해 내 컴퓨터에서 코드 실행",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
