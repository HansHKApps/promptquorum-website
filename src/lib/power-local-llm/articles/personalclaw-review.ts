// PersonalClaw Review: self-hosted single-user agent (MIT, pre-1.0)
// Slug: personalclaw-review
// Sources read 2026-12-25, no hands-on testing: personalclaw.dev (home, install script), github.com/PersonalClaw/PersonalClaw (README,
// docs/guides/when-not-to-use-personalclaw.md, release v0.4.7). No privacy policy or imprint page exists (404). No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://personalclaw.dev",
    nugget: {
      angle: "self-hosted agent for one person with spend ceilings you set",
      fact: "PersonalClaw is a self-hosted, MIT-licensed agent for one person that works with a local Ollama or a hosted model, with spend ceilings under Settings, Security, Guardrails.",
      sourceUrl: "https://github.com/PersonalClaw/PersonalClaw",
      readDate: "2026-12-25"
    },
    title: "PersonalClaw Review: Self-Hosted Agent With Spend Ceilings",
    seoTitle: "PersonalClaw Review: Self-Hosted Agent With Spend Ceilings",
    intro: "[PersonalClaw](https://personalclaw.dev) is a free, MIT-licensed personal agent that you run on your own computer, with chat, memory, goal loops and scheduled tasks. Its own documentation says a fresh install sets no spending limit on paid model providers. This review draws on the website, the README, the guides and the release page, read on 1 January 2027.",
    metaDescription: "PersonalClaw is a self-hosted, MIT-licensed agent for one person that works with local Ollama or hosted models, with spend ceilings you set yourself.",
    twitterDescription: "PersonalClaw is a self-hosted, MIT-licensed agent for one person that works with local Ollama or hosted models, with spend ceilings you set yourself.",
    audience: "People who want a self-hosted personal agent and need to know its limits, costs and platforms before installing it.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PersonalClaw review",
    targetKeywords: [
      "PersonalClaw review",
      "PersonalClaw install",
      "PersonalClaw Ollama",
      "self-hosted AI agent",
      "PersonalClaw Windows",
      "PersonalClaw spend cap",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw is a self-hosted agent for one person that works with a local Ollama or a hosted model and gives you spend ceilings to set.** **Set them yourself: by default all three are zero, which means unlimited.**",
    quickAnswerTop: {
      en: {
        question: "Is it safe to leave PersonalClaw running unattended?",
        answer: "Only after you set limits. The maker’s limitations guide says the token and dollar ceilings start unlimited, cover unattended work and not the chat window, and are estimates rather than your provider’s bill.",
        bullets: [
          "Set a hard limit at your model provider as the backstop.",
          "Ceilings sit under Settings, Security, Guardrails.",
          "Version v0.4.7 was released on 25 December 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is PersonalClaw?",
        anchor: "what-is-personalclaw"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up PersonalClaw",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "How It Works",
        anchor: "how-it-works"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw is a program on your own machine that runs AI agents through a browser dashboard, with a model you connect."
          },
          {
            type: "plain-terms",
            text: "It is a private assistant you host yourself, which can also work on tasks while you are away."
          }
        ],
        items: [
          "License: MIT, with no paid tier, per the maker.",
          "Model: a local Ollama, or an API key for a hosted provider.",
          "Stage: pre-1.0, so an update can require recreating your data.",
          "Maintenance: latest release v0.4.7 of 25 December 2026, latest commit 27 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "No hands-on testing: all statements come from the project’s own documentation."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Your data across updates:** there is no migration yet. Run `personalclaw snapshot` before every update, and keep a copy of anything important elsewhere.",
          "**Apps you install:** an app’s own code runs as your user and can read your PersonalClaw files. The guide says permissions limit the app’s token, not its code.",
          "**Unsigned desktop builds:** the experimental macOS dmg files are ad-hoc signed and not notarized, and the Linux AppImage and deb are unsigned.",
          "**Network:** the maker says it sends no analytics, but checks GitHub for new releases by default; `updates.check_enabled` turns that off ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "What Is PersonalClaw?",
        content: [
          "**PersonalClaw is one gateway process with a web dashboard at localhost port 10000.** It offers multi-session chat with tool approvals, goal loops, layered memory, a knowledge base, skills, scheduled and triggered automations and MCP in both directions.",
          "Model providers, web search, speech and chat channels are removable apps. The wheel includes an Ollama connector and a small SmolLM2 model that you can download (138 MiB); the maker calls that model a floor, not an assistant. No search provider ships with it."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The recommended install is one command with uv, followed by `personalclaw setup` and `personalclaw gateway`.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "`uv tool install --python 3.13 personalclaw`, Homebrew or the experimental dmg; Intel is best-effort"
          },
          {
            Option: "Linux",
            "How to get it": "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage or deb"
          },
          {
            Option: "Windows",
            "How to get it": "WSL2 or Docker Desktop only; no native version"
          },
          {
            Option: "Phone",
            "How to get it": "Browser app (PWA); an Android APK from GitHub, not on Google Play"
          },
          {
            Option: "Price",
            "How to get it": "Free; your model provider may charge"
          },
          {
            Option: "Website",
            "How to get it": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "Latest version: v0.4.7, released 25 December 2026. A terminal is needed for the recommended path, and Python 3.13 is downloaded by uv if missing."
      },
      setup: {
        id: "setup",
        title: "How to Set Up PersonalClaw",
        content: [
          "**The order follows the [getting-started guide](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "Install [uv](https://docs.astral.sh/uv/), then run `uv tool install --python 3.13 personalclaw`.",
          "Run `personalclaw setup`, then `personalclaw gateway`; the dashboard opens at `http://localhost:10000`.",
          "If it asks you to sign in, run `personalclaw token` in a second terminal and open the link.",
          "Install a model provider app from the Store, add your API key or point it at your Ollama, and bind a chat model under Settings, Models & Providers.",
          "Set the spend ceilings under Settings, Security, Guardrails, and a limit at your provider.",
          "Run `personalclaw doctor` to check the result."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "macOS or Linux; on Windows use WSL2 or Docker Desktop.",
          "Python 3.12 or 3.13; uv downloads 3.13 if it is missing.",
          "The optional small model is a one-time download of 138 MiB and runs on the CPU. For larger local models, your Ollama setup decides the memory you need."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Ollama runs chat without an API key:** setup looks for it at `localhost:11434`. You install Ollama yourself.",
          "The bundled SmolLM2 download is only a fallback: no tools and no access to your memory or skills.",
          "Vector search in the knowledge base needs an embedding provider app; keyword search works without one."
        ]
      },
      features: {
        id: "how-it-works",
        title: "How It Works",
        content: [
          "**You connect a model, then the agent works with approval controls.**"
        ],
        items: [
          "**Approvals.** Tools that need your consent wait in the chat and inbox.",
          "**Memory.** Semantic, episodic and procedural memory, with an optional Obsidian-compatible vault.",
          "**Knowledge base.** Keyword search always works; vector search needs an embedding provider app.",
          "**Accounts.** It is single-user by design: no team accounts and no hosted service."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Goal loop.** Give a target, let the agent plan and work in cycles, and pause or stop it at any time.",
          "**Morning schedule.** Use a cron trigger for a recurring task; a run that fails reaches your inbox.",
          "**From your phone.** Open the dashboard as a web app, or connect Telegram, Slack, Discord or email.",
          "**From your editor.** Use its read-only MCP tools in your coding assistant."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Assuming the ceilings cover the chat window.** The guide says they meter unattended runs only and start unlimited.",
          "**Updating without a snapshot.** There is no automatic data migration before 1.0; run `personalclaw snapshot` first.",
          "**Expecting web search to work at once.** No search provider is bundled.",
          "**Using Python 3.14.** It is not supported; install with Python 3.13."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenClaw](/power-local-llm/openclaw-review)",
            Platforms: "macOS, Windows, Linux",
            License: "MIT",
            "Key difference": "Agent assistant that connects to many messaging channels."
          },
          {
            App: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            Platforms: "macOS, Linux, Windows",
            License: "MIT",
            "Key difference": "Personal agent that writes its own skills from experience."
          },
          {
            App: "[Row-Bot](/power-local-llm/row-bot-review)",
            Platforms: "macOS, Windows, Linux",
            License: "Apache-2.0",
            "Key difference": "Desktop assistant with memory, workflows and approvals."
          },
          {
            App: "[OpenHuman](/power-local-llm/openhuman-review)",
            Platforms: "macOS, Windows, Linux",
            License: "GPL-3.0",
            "Key difference": "Desktop agent with many app integrations."
          }
        ],
        note: "Check each project’s current licence and platforms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can PersonalClaw work fully offline?",
            a: "With your own Ollama and a pulled model, yes for real work. Without one, only the small bundled-download model can chat."
          },
          {
            q: "Which chat apps can it use as channels?",
            a: "Slack, Telegram, Discord and email, each as an app from the Store."
          },
          {
            q: "Does the dollar cap match my invoice?",
            a: "No. The guide calls it an estimate based on reported usage and price lists; PersonalClaw never sees the provider invoice."
          },
          {
            q: "Who makes it?",
            a: "The founder, who writes that they lead the design and direct a fleet of AI agents to deliver it; no company or country is named on the project pages."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PersonalClaw suits a technical user who wants an inspectable, self-hosted agent and accepts breaking updates. It is not for Windows without WSL2 or Docker, for teams, or as the only copy of important data. Set spending limits before the first unattended run."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[PersonalClaw website](https://personalclaw.dev): features and downloads, read 25 December 2026.",
          "[README](https://github.com/PersonalClaw/PersonalClaw): install, privacy, pre-1.0 notice.",
          "[When PersonalClaw is not the right tool](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): spend caps, apps, platforms.",
          "[Release v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenClaw Review](/power-local-llm/openclaw-review) — Agent assistant that connects to many messaging channels.",
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — Personal agent that writes its own skills from experience.",
          "[Row-Bot Review](/power-local-llm/row-bot-review) — Desktop assistant with memory, workflows and approvals.",
          "[OpenHuman Review](/power-local-llm/openhuman-review) — Desktop agent with many app integrations.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PersonalClaw Review: Self-Hosted Agent With Spend Ceilings",
      description: "PersonalClaw is a self-hosted, MIT-licensed agent for one person that works with local Ollama or hosted models, with spend ceilings you set yourself.",
      url: "https://www.promptquorum.com/power-local-llm/personalclaw-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "PersonalClaw"
        },
        {
          "@type": "Thing",
          name: "Self-hosted AI agent"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/personalclaw-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PersonalClaw Review",
          item: "https://www.promptquorum.com/power-local-llm/personalclaw-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "PersonalClaw im Check: Selbst gehosteter Agent mit Limits",
    seoTitle: "PersonalClaw im Check: Selbst gehosteter Agent mit Limits",
    intro: "[PersonalClaw](https://personalclaw.dev) ist ein kostenloser persönlicher Agent unter MIT-Lizenz, den Sie auf dem eigenen Rechner betreiben, mit Chat, Gedächtnis, Zielschleifen und geplanten Aufgaben. Laut eigener Dokumentation setzt eine neue Installation kein Ausgabenlimit für kostenpflichtige Modellanbieter. Diese Rezension stützt sich auf Website, README, Anleitungen und Release-Seite, gelesen am 1. Januar 2027.",
    metaDescription: "PersonalClaw ist ein selbst gehosteter MIT-Agent für eine Person, mit lokalem Ollama oder gehosteten Modellen und selbst gesetzten Ausgabelimits.",
    twitterDescription: "PersonalClaw ist ein selbst gehosteter MIT-Agent für eine Person, mit lokalem Ollama oder gehosteten Modellen und selbst gesetzten Ausgabelimits.",
    audience: "Alle, die einen selbst gehosteten persönlichen Agenten suchen und vor der Installation Grenzen, Kosten und Plattformen kennen möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PersonalClaw Test",
    targetKeywords: [
      "PersonalClaw Test",
      "PersonalClaw Installation",
      "PersonalClaw Ollama",
      "selbst gehosteter KI-Agent",
      "PersonalClaw Windows",
      "PersonalClaw Kostenlimit",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw ist ein selbst gehosteter Agent für eine Person, der mit lokalem Ollama oder einem gehosteten Modell arbeitet und Ausgabenlimits zum Einstellen mitbringt.** **Setzen Sie sie selbst: Ab Werk stehen alle drei auf null, also unbegrenzt.**",
    quickAnswerTop: {
      de: {
        question: "Kann man PersonalClaw unbeaufsichtigt laufen lassen?",
        answer: "Erst nachdem Sie Grenzen gesetzt haben. Laut Hersteller beginnen die Token- und Dollarlimits unbegrenzt, gelten für unbeaufsichtigte Arbeit und nicht für das Chatfenster und sind Schätzungen, keine Rechnung Ihres Anbieters.",
        bullets: [
          "Setzen Sie als Absicherung ein festes Limit beim Modellanbieter.",
          "Die Limits finden Sie unter Settings, Security, Guardrails.",
          "Version v0.4.7 erschien am 25. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist PersonalClaw?",
        anchor: "what-is-personalclaw"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "PersonalClaw einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "So funktioniert es",
        anchor: "how-it-works"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw ist ein Programm auf Ihrem Rechner, das KI-Agenten über ein Browser-Dashboard ausführt, mit einem Modell, das Sie selbst anbinden."
          },
          {
            type: "plain-terms",
            text: "Es ist ein privater Assistent in Eigenbetrieb, der auch Aufgaben erledigen kann, während Sie nicht da sind."
          }
        ],
        items: [
          "Lizenz: MIT, laut Hersteller ohne Bezahlstufe.",
          "Modell: lokales Ollama oder API-Schlüssel eines gehosteten Anbieters.",
          "Stand: vor Version 1.0, ein Update kann das Neuanlegen Ihrer Daten erfordern.",
          "Pflege: neuestes Release v0.4.7 vom 25. Dezember 2026, letzter Commit 27. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Kein eigener Praxistest: Alle Angaben stammen aus der Dokumentation des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Ihre Daten bei Updates:** Eine Migration gibt es noch nicht. Führen Sie vor jedem Update `personalclaw snapshot` aus und bewahren Sie Wichtiges zusätzlich anderswo auf.",
          "**Installierte Apps:** Der Code einer App läuft unter Ihrem Benutzerkonto und kann Ihre PersonalClaw-Dateien lesen. Laut Leitfaden begrenzen Berechtigungen das Token der App, nicht ihren Code.",
          "**Unsignierte Desktop-Builds:** Die experimentellen macOS-dmg-Dateien sind nur ad hoc signiert und nicht notarisiert, AppImage und deb für Linux sind unsigniert.",
          "**Netzwerk:** Laut Hersteller werden keine Analysedaten gesendet, standardmäßig wird aber GitHub nach neuen Versionen gefragt; `updates.check_enabled` schaltet das ab ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "Was ist PersonalClaw?",
        content: [
          "**PersonalClaw ist ein einzelner Gateway-Prozess mit Web-Dashboard unter localhost, Port 10000.** Es bietet mehrere Chat-Sitzungen mit Werkzeugfreigaben, Zielschleifen, mehrschichtiges Gedächtnis, eine Wissensdatenbank, Skills, zeit- und ereignisgesteuerte Automationen sowie MCP in beide Richtungen.",
          "Modellanbieter, Websuche, Sprache und Chatkanäle sind entfernbare Apps. Das Paket enthält eine Ollama-Anbindung und bietet ein kleines SmolLM2-Modell zum Herunterladen an (138 MiB), das der Hersteller nur als Notbehelf bezeichnet. Ein Suchanbieter ist nicht enthalten."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Empfohlen wird die Installation mit einem uv-Befehl, danach `personalclaw setup` und `personalclaw gateway`.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "macOS",
            Bezug: "`uv tool install --python 3.13 personalclaw`, Homebrew oder experimentelles dmg; Intel nur nach bestem Bemühen"
          },
          {
            Option: "Linux",
            Bezug: "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage oder deb"
          },
          {
            Option: "Windows",
            Bezug: "Nur über WSL2 oder Docker Desktop; keine native Version"
          },
          {
            Option: "Smartphone",
            Bezug: "Browser-App (PWA); Android-APK von GitHub, nicht bei Google Play"
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos; Ihr Modellanbieter kann Kosten berechnen"
          },
          {
            Option: "Website",
            Bezug: "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "Neueste Version: v0.4.7 vom 25. Dezember 2026. Für den empfohlenen Weg ist ein Terminal nötig; Python 3.13 lädt uv bei Bedarf selbst."
      },
      setup: {
        id: "setup",
        title: "PersonalClaw einrichten",
        content: [
          "**Die Reihenfolge folgt der [Einstiegsanleitung](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "[uv](https://docs.astral.sh/uv/) installieren, dann `uv tool install --python 3.13 personalclaw` ausführen.",
          "`personalclaw setup` und danach `personalclaw gateway` starten; das Dashboard öffnet unter `http://localhost:10000`.",
          "Wird eine Anmeldung verlangt, in einem zweiten Terminal `personalclaw token` ausführen und den Link öffnen.",
          "Im Store eine Modellanbieter-App installieren, API-Schlüssel eintragen oder Ollama anbinden und unter Settings, Models & Providers ein Chat-Modell wählen.",
          "Unter Settings, Security, Guardrails die Ausgabenlimits setzen, zusätzlich ein Limit beim Anbieter.",
          "Mit `personalclaw doctor` das Ergebnis prüfen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "macOS oder Linux; unter Windows WSL2 oder Docker Desktop.",
          "Python 3.12 oder 3.13; uv lädt 3.13 bei Bedarf herunter.",
          "Das optionale kleine Modell ist ein einmaliger Download von 138 MiB und läuft auf der CPU. Für größere lokale Modelle bestimmt Ihr Ollama-Setup den Speicherbedarf."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Mit Ollama läuft der Chat ohne API-Schlüssel:** Das Setup sucht es unter `localhost:11434`. Ollama installieren Sie selbst.",
          "Der mitgelieferte SmolLM2-Download ist nur eine Notlösung: ohne Werkzeuge und ohne Zugriff auf Gedächtnis oder Skills.",
          "Vektorsuche in der Wissensbasis braucht eine Embedding-App; die Stichwortsuche geht ohne."
        ]
      },
      features: {
        id: "how-it-works",
        title: "So funktioniert es",
        content: [
          "**Sie binden ein Modell an, danach arbeitet der Agent mit Freigabesteuerung.**"
        ],
        items: [
          "**Freigaben.** Werkzeuge, die Ihre Zustimmung brauchen, warten im Chat und im Posteingang.",
          "**Gedächtnis.** Semantisches, episodisches und prozedurales Gedächtnis, optional ein Obsidian-kompatibler Ordner.",
          "**Wissensdatenbank.** Die Stichwortsuche geht immer; die Vektorsuche braucht eine Embedding-App.",
          "**Konten.** Bewusst nur für eine Person: keine Teamkonten und kein gehosteter Dienst."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Zielschleife.** Ziel vorgeben, den Agenten planen und in Zyklen arbeiten lassen und jederzeit pausieren oder stoppen.",
          "**Morgenroutine.** Wiederkehrende Aufgabe per Cron-Trigger; ein fehlgeschlagener Lauf landet im Posteingang.",
          "**Vom Handy.** Dashboard als Web-App öffnen oder Telegram, Slack, Discord oder E-Mail anbinden.",
          "**Aus dem Editor.** Die schreibgeschützten MCP-Werkzeuge im Coding-Assistenten nutzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Annehmen, die Limits gelten auch fürs Chatfenster.** Laut Anleitung messen sie nur unbeaufsichtigte Läufe und starten unbegrenzt.",
          "**Ohne Snapshot aktualisieren.** Vor 1.0 gibt es keine automatische Datenmigration; zuerst `personalclaw snapshot`.",
          "**Sofort eine Websuche erwarten.** Ein Suchanbieter ist nicht enthalten.",
          "**Python 3.14 verwenden.** Das wird nicht unterstützt; mit Python 3.13 installieren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Agentenassistent mit Anbindung an viele Messenger-Kanäle."
          },
          {
            App: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            Plattformen: "macOS, Linux, Windows",
            Lizenz: "MIT",
            Hauptunterschied: "Persönlicher Agent, der aus Erfahrung eigene Skills schreibt."
          },
          {
            App: "[Row-Bot](/de/power-local-llm/row-bot-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "Apache-2.0",
            Hauptunterschied: "Desktop-Assistent mit Gedächtnis, Workflows und Freigaben."
          },
          {
            App: "[OpenHuman](/de/power-local-llm/openhuman-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Desktop-Agent mit vielen App-Anbindungen."
          }
        ],
        note: "Prüfen Sie Lizenz und Plattformen bei jedem Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert PersonalClaw vollständig offline?",
            a: "Mit eigenem Ollama und geladenem Modell auch für echte Arbeit. Ohne das kann nur das kleine herunterladbare Modell chatten."
          },
          {
            q: "Welche Chat-Apps dienen als Kanäle?",
            a: "Slack, Telegram, Discord und E-Mail, jeweils als App aus dem Store."
          },
          {
            q: "Entspricht das Dollarlimit meiner Rechnung?",
            a: "Nein. Laut Leitfaden ist es eine Schätzung aus gemeldetem Verbrauch und Preislisten; die Rechnung des Anbieters sieht PersonalClaw nie."
          },
          {
            q: "Wer entwickelt es?",
            a: "Ein Gründer, der nach eigenen Angaben die Architektur leitet und eine Reihe von KI-Agenten steuert; Firma oder Land werden auf den Projektseiten nicht genannt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "PersonalClaw eignet sich für technisch versierte Nutzer, die einen nachvollziehbaren, selbst gehosteten Agenten wollen und brechende Updates hinnehmen. Nicht geeignet ist es für Windows ohne WSL2 oder Docker, für Teams oder als einzige Ablage wichtiger Daten. Setzen Sie vor dem ersten unbeaufsichtigten Lauf Ausgabenlimits."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von PersonalClaw](https://personalclaw.dev): Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/PersonalClaw/PersonalClaw): Installation, Datenschutz, Hinweis vor Version 1.0.",
          "[Wann PersonalClaw nicht passt](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): Kostenlimits, Apps, Plattformen.",
          "[Release v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenClaw Rezension](/de/power-local-llm/openclaw-review) — Agentenassistent mit Anbindung an viele Messenger-Kanäle.",
          "[Hermes Agent Rezension](/de/power-local-llm/hermes-agent-review) — Persönlicher Agent, der aus Erfahrung eigene Skills schreibt.",
          "[Row-Bot Rezension](/de/power-local-llm/row-bot-review) — Desktop-Assistent mit Gedächtnis, Workflows und Freigaben.",
          "[OpenHuman Rezension](/de/power-local-llm/openhuman-review) — Desktop-Agent mit vielen App-Anbindungen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Avis PersonalClaw : agent auto-hébergé, dépenses plafonnées",
    seoTitle: "Avis PersonalClaw : agent auto-hébergé, dépenses plafonnées",
    intro: "[PersonalClaw](https://personalclaw.dev) est un agent personnel gratuit sous licence MIT, exécuté sur votre propre ordinateur, avec discussion, mémoire, boucles d’objectifs et tâches planifiées. Sa documentation indique qu’une installation neuve ne fixe aucune limite de dépense chez les fournisseurs de modèles payants. Cet avis s’appuie sur le site, le README, les guides et la page des versions, lus le 1er janvier 2027.",
    metaDescription: "PersonalClaw est un agent auto-hébergé sous licence MIT pour une personne, avec Ollama local ou modèles hébergés et plafonds de dépenses réglables.",
    twitterDescription: "PersonalClaw est un agent auto-hébergé sous licence MIT pour une personne, avec Ollama local ou modèles hébergés et plafonds de dépenses réglables.",
    audience: "Ceux qui veulent un agent personnel auto-hébergé et doivent en connaître les limites, les coûts et les plateformes avant de l’installer.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test PersonalClaw",
    targetKeywords: [
      "test PersonalClaw",
      "installer PersonalClaw",
      "PersonalClaw Ollama",
      "agent IA auto-hébergé",
      "PersonalClaw Windows",
      "plafond de dépense PersonalClaw",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw est un agent auto-hébergé pour une personne, qui fonctionne avec un Ollama local ou un modèle hébergé et propose des plafonds de dépense à régler.** **Réglez-les vous-même : par défaut les trois sont à zéro, c’est-à-dire illimités.**",
    quickAnswerTop: {
      fr: {
        question: "Peut-on laisser PersonalClaw tourner sans surveillance ?",
        answer: "Seulement après avoir fixé des limites. Selon le guide de l’éditeur, les plafonds en jetons et en dollars sont illimités au départ, concernent le travail sans surveillance et non la fenêtre de discussion, et restent des estimations, pas la facture de votre fournisseur.",
        bullets: [
          "Fixez en secours une limite ferme chez votre fournisseur de modèle.",
          "Les plafonds se trouvent dans Settings, Security, Guardrails.",
          "La version v0.4.7 date du 25 décembre 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que PersonalClaw ?",
        anchor: "what-is-personalclaw"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer PersonalClaw",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctionnement",
        anchor: "how-it-works"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw est un programme sur votre machine qui exécute des agents IA via un tableau de bord dans le navigateur, avec le modèle que vous reliez."
          },
          {
            type: "plain-terms",
            text: "C’est un assistant privé que vous hébergez, capable aussi de travailler pendant votre absence."
          }
        ],
        items: [
          "Licence : MIT, sans offre payante selon l’éditeur.",
          "Modèle : un Ollama local ou une clé API d’un fournisseur hébergé.",
          "Stade : avant la version 1.0, une mise à jour peut obliger à recréer vos données.",
          "Maintenance : dernière version v0.4.7 du 25 décembre 2026, dernier commit le 27 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Aucun essai pratique : toutes les affirmations viennent de la documentation du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Vos données et les mises à jour :** il n’existe pas encore de migration. Lancez `personalclaw snapshot` avant chaque mise à jour et gardez ailleurs une copie de l’essentiel.",
          "**Applications installées :** le code d’une application s’exécute avec votre compte et peut lire vos fichiers PersonalClaw. Selon le guide, les permissions limitent le jeton de l’application, pas son code.",
          "**Versions de bureau non signées :** les dmg macOS expérimentaux ont une signature ad hoc sans notarisation ; l’AppImage et le deb Linux ne sont pas signés.",
          "**Réseau :** l’éditeur dit n’envoyer aucune statistique, mais interroge GitHub par défaut pour les nouvelles versions ; `updates.check_enabled` le désactive ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "Qu’est-ce que PersonalClaw ?",
        content: [
          "**PersonalClaw est un unique processus passerelle avec un tableau de bord web sur localhost, port 10000.** Il propose plusieurs discussions avec approbation des outils, des boucles d’objectifs, une mémoire à plusieurs niveaux, une base de connaissances, des compétences, des automatisations planifiées ou déclenchées et MCP dans les deux sens.",
          "Fournisseurs de modèles, recherche web, voix et canaux de discussion sont des applications amovibles. Le paquet inclut un connecteur Ollama et propose un petit modèle SmolLM2 à télécharger (138 MiB), que l’éditeur présente comme un dépannage. Aucun moteur de recherche n’est fourni."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**L’installation recommandée tient en une commande uv, puis `personalclaw setup` et `personalclaw gateway`.**"
        ],
        columns: [
          "Option",
          "Accès"
        ],
        rows: [
          {
            Option: "macOS",
            "Accès": "`uv tool install --python 3.13 personalclaw`, Homebrew ou dmg expérimental ; Intel sans garantie de suivi"
          },
          {
            Option: "Linux",
            "Accès": "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage ou deb"
          },
          {
            Option: "Windows",
            "Accès": "WSL2 ou Docker Desktop uniquement ; pas de version native"
          },
          {
            Option: "Téléphone",
            "Accès": "Application web (PWA) ; APK Android sur GitHub, absent de Google Play"
          },
          {
            Option: "Prix",
            "Accès": "Gratuit ; votre fournisseur de modèle peut facturer"
          },
          {
            Option: "Site web",
            "Accès": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            Option: "Code source",
            "Accès": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "Dernière version : v0.4.7 du 25 décembre 2026. La méthode recommandée demande un terminal ; uv télécharge Python 3.13 s’il manque."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer PersonalClaw",
        content: [
          "**L’ordre suit le [guide de démarrage](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "Installez [uv](https://docs.astral.sh/uv/), puis lancez `uv tool install --python 3.13 personalclaw`.",
          "Lancez `personalclaw setup` puis `personalclaw gateway` ; le tableau de bord s’ouvre sur `http://localhost:10000`.",
          "Si une connexion est demandée, lancez `personalclaw token` dans un second terminal et ouvrez le lien.",
          "Installez une application fournisseur de modèles depuis le Store, ajoutez votre clé API ou reliez votre Ollama, et attribuez un modèle de chat dans Settings, Models & Providers.",
          "Fixez les plafonds dans Settings, Security, Guardrails, ainsi qu’une limite chez votre fournisseur.",
          "Vérifiez le tout avec `personalclaw doctor`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "macOS ou Linux ; sous Windows, WSL2 ou Docker Desktop.",
          "Python 3.12 ou 3.13 ; uv télécharge la 3.13 si elle manque.",
          "Le petit modèle facultatif est un téléchargement unique de 138 MiB qui tourne sur le CPU. Pour des modèles locaux plus grands, la mémoire nécessaire dépend de votre installation Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**Ollama permet de discuter sans clé API :** la configuration le cherche sur `localhost:11434`. Vous installez Ollama vous-même.",
          "Le modèle SmolLM2 proposé n’est qu’un dépannage : sans outils ni accès à votre mémoire ou vos skills.",
          "La recherche vectorielle de la base de connaissances demande une application d’embeddings ; la recherche par mots-clés s’en passe."
        ]
      },
      features: {
        id: "how-it-works",
        title: "Fonctionnement",
        content: [
          "**Vous reliez un modèle, puis l’agent travaille avec des contrôles d’approbation.**"
        ],
        items: [
          "**Approbations.** Les outils qui exigent votre accord attendent dans la discussion et la boîte de réception.",
          "**Mémoire.** Mémoire sémantique, épisodique et procédurale, avec en option un coffre compatible Obsidian.",
          "**Base de connaissances.** La recherche par mots-clés fonctionne toujours ; la recherche vectorielle exige une application d’embedding.",
          "**Comptes.** Conçu pour une personne : ni comptes d’équipe ni service hébergé."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Boucle d’objectif.** Donnez un but, laissez l’agent planifier et travailler par cycles, et mettez en pause ou arrêtez à tout moment.",
          "**Rendez-vous du matin.** Un déclencheur cron lance une tâche récurrente ; un échec arrive dans votre boîte de réception.",
          "**Depuis le téléphone.** Ouvrez le tableau de bord comme application web, ou reliez Telegram, Slack, Discord ou l’e-mail.",
          "**Depuis l’éditeur.** Utilisez ses outils MCP en lecture seule dans votre assistant de code."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Croire que les plafonds couvrent la fenêtre de chat.** Selon le guide, ils ne mesurent que les exécutions sans surveillance et sont illimités au départ.",
          "**Mettre à jour sans instantané.** Avant la 1.0, aucune migration automatique des données ; lancez d’abord `personalclaw snapshot`.",
          "**Attendre une recherche web immédiate.** Aucun fournisseur de recherche n’est inclus.",
          "**Utiliser Python 3.14.** Il n’est pas pris en charge ; installez avec Python 3.13."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "MIT",
            "Différence clé": "Assistant agent relié à de nombreux canaux de messagerie."
          },
          {
            Application: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            Plateformes: "macOS, Linux, Windows",
            Licence: "MIT",
            "Différence clé": "Agent personnel qui rédige ses propres compétences par l’expérience."
          },
          {
            Application: "[Row-Bot](/fr/power-local-llm/row-bot-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "Apache-2.0",
            "Différence clé": "Assistant de bureau avec mémoire, workflows et approbations."
          },
          {
            Application: "[OpenHuman](/fr/power-local-llm/openhuman-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "GPL-3.0",
            "Différence clé": "Agent de bureau avec de nombreuses intégrations."
          }
        ],
        note: "Vérifiez la licence et les plateformes actuelles de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PersonalClaw peut-il fonctionner entièrement hors ligne ?",
            a: "Avec votre propre Ollama et un modèle téléchargé, oui pour un travail réel. Sans cela, seul le petit modèle à télécharger peut discuter."
          },
          {
            q: "Quelles messageries servent de canaux ?",
            a: "Slack, Telegram, Discord et l’e-mail, chacun sous forme d’application du Store."
          },
          {
            q: "Le plafond en dollars correspond-il à ma facture ?",
            a: "Non. Le guide parle d’une estimation d’après l’usage déclaré et des grilles tarifaires ; PersonalClaw ne voit jamais la facture du fournisseur."
          },
          {
            q: "Qui le développe ?",
            a: "Un fondateur qui dit diriger l’architecture et piloter une flotte d’agents IA ; aucune société ni aucun pays ne figure sur les pages lues."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PersonalClaw convient à un utilisateur technique qui veut un agent auto-hébergé inspectable et accepte des mises à jour cassantes. Il ne convient pas à Windows sans WSL2 ni Docker, aux équipes, ni comme unique copie de données importantes. Fixez des plafonds avant la première exécution sans surveillance."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de PersonalClaw](https://personalclaw.dev) : fonctions et téléchargements, lu le 25 décembre 2026.",
          "[README](https://github.com/PersonalClaw/PersonalClaw) : installation, confidentialité, avertissement avant 1.0.",
          "[Quand PersonalClaw n’est pas le bon outil](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md) : plafonds, applications, plateformes.",
          "[Version v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7) : 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis OpenClaw](/fr/power-local-llm/openclaw-review) — Assistant agent relié à de nombreux canaux de messagerie.",
          "[Avis Hermes Agent](/fr/power-local-llm/hermes-agent-review) — Agent personnel qui rédige ses propres compétences par l’expérience.",
          "[Avis Row-Bot](/fr/power-local-llm/row-bot-review) — Assistant de bureau avec mémoire, workflows et approbations.",
          "[Avis OpenHuman](/fr/power-local-llm/openhuman-review) — Agent de bureau avec de nombreuses intégrations.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de PersonalClaw: agente propio con límites de gasto",
    seoTitle: "Reseña de PersonalClaw: agente propio con límites de gasto",
    intro: "[PersonalClaw](https://personalclaw.dev) es un agente personal gratuito con licencia MIT que ejecutas en tu propio ordenador, con chat, memoria, bucles de objetivos y tareas programadas. Su documentación dice que una instalación nueva no fija ningún límite de gasto en los proveedores de modelos de pago. Esta reseña se basa en la web, el README, las guías y la página de versiones, leídos el 1 de enero de 2027.",
    metaDescription: "PersonalClaw es un agente autoalojado con licencia MIT para una persona, con Ollama local o modelos alojados y límites de gasto que tú defines.",
    twitterDescription: "PersonalClaw es un agente autoalojado con licencia MIT para una persona, con Ollama local o modelos alojados y límites de gasto que tú defines.",
    audience: "Quien quiera un agente personal autoalojado y necesite conocer límites, costes y plataformas antes de instalarlo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de PersonalClaw",
    targetKeywords: [
      "análisis de PersonalClaw",
      "instalar PersonalClaw",
      "PersonalClaw Ollama",
      "agente de IA autoalojado",
      "PersonalClaw Windows",
      "límite de gasto PersonalClaw",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw es un agente autoalojado para una persona que funciona con un Ollama local o un modelo alojado y ofrece límites de gasto para configurar.** **Fíjalos tú: por defecto los tres están a cero, es decir, sin límite.**",
    quickAnswerTop: {
      es: {
        question: "¿Se puede dejar PersonalClaw funcionando sin supervisión?",
        answer: "Solo después de fijar límites. Según la guía del proyecto, los topes en tokens y dólares empiezan sin límite, se aplican al trabajo sin supervisión y no a la ventana de chat, y son estimaciones, no la factura de tu proveedor.",
        bullets: [
          "Pon como respaldo un límite estricto en tu proveedor de modelos.",
          "Los topes están en Settings, Security, Guardrails.",
          "La versión v0.4.7 se publicó el 25 de diciembre de 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es PersonalClaw?",
        anchor: "what-is-personalclaw"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar PersonalClaw",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Cómo funciona",
        anchor: "how-it-works"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw es un programa en tu equipo que ejecuta agentes de IA mediante un panel en el navegador, con el modelo que tú conectes."
          },
          {
            type: "plain-terms",
            text: "Es un asistente privado que alojas tú y que también puede trabajar mientras no estás."
          }
        ],
        items: [
          "Licencia: MIT, sin nivel de pago según el proyecto.",
          "Modelo: un Ollama local o una clave API de un proveedor alojado.",
          "Estado: anterior a la 1.0, así que una actualización puede obligar a recrear tus datos.",
          "Mantenimiento: última versión v0.4.7 del 25 de diciembre de 2026, último commit el 27 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: todo procede de la documentación del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Tus datos al actualizar:** todavía no hay migración. Ejecuta `personalclaw snapshot` antes de cada actualización y guarda aparte lo importante.",
          "**Apps instaladas:** el código de una app se ejecuta con tu usuario y puede leer tus archivos de PersonalClaw. Según la guía, los permisos limitan el token de la app, no su código.",
          "**Versiones de escritorio sin firma:** los dmg experimentales para macOS llevan firma ad hoc y no están notarizados; el AppImage y el deb de Linux no van firmados.",
          "**Red:** el proyecto dice no enviar analíticas, pero por defecto consulta GitHub por nuevas versiones; `updates.check_enabled` lo desactiva ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "¿Qué es PersonalClaw?",
        content: [
          "**PersonalClaw es un único proceso de pasarela con un panel web en localhost, puerto 10000.** Ofrece varias sesiones de chat con aprobación de herramientas, bucles de objetivos, memoria por capas, base de conocimiento, habilidades, automatizaciones programadas o por eventos y MCP en ambos sentidos.",
          "Los proveedores de modelos, la búsqueda web, la voz y los canales de chat son apps que puedes quitar. El paquete trae un conector de Ollama y ofrece un pequeño modelo SmolLM2 para descargar (138 MiB), que el proyecto considera un mínimo. No incluye proveedor de búsqueda."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**La instalación recomendada es un comando de uv, seguido de `personalclaw setup` y `personalclaw gateway`.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "`uv tool install --python 3.13 personalclaw`, Homebrew o el dmg experimental; Intel sin garantías"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage o deb"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Solo con WSL2 o Docker Desktop; no hay versión nativa"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "App web (PWA); APK de Android en GitHub, no está en Google Play"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; tu proveedor de modelos puede cobrar"
          },
          {
            "Opción": "Web",
            "Cómo obtenerlo": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "Última versión: v0.4.7, del 25 de diciembre de 2026. La vía recomendada necesita terminal; uv descarga Python 3.13 si falta."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar PersonalClaw",
        content: [
          "**El orden sigue la [guía de inicio](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "Instala [uv](https://docs.astral.sh/uv/) y ejecuta `uv tool install --python 3.13 personalclaw`.",
          "Ejecuta `personalclaw setup` y luego `personalclaw gateway`; el panel se abre en `http://localhost:10000`.",
          "Si pide iniciar sesión, ejecuta `personalclaw token` en otra terminal y abre el enlace.",
          "Instala desde la Store una app de proveedor de modelos, añade tu clave API o conecta tu Ollama y asigna un modelo de chat en Settings, Models & Providers.",
          "Define los límites en Settings, Security, Guardrails, y un tope en tu proveedor.",
          "Comprueba el resultado con `personalclaw doctor`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "macOS o Linux; en Windows, WSL2 o Docker Desktop.",
          "Python 3.12 o 3.13; uv descarga la 3.13 si falta.",
          "El modelo pequeño opcional es una descarga única de 138 MiB y corre en la CPU. Para modelos locales mayores, la memoria depende de tu instalación de Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Con Ollama puedes chatear sin clave API:** la configuración lo busca en `localhost:11434`. Ollama lo instalas tú.",
          "El SmolLM2 descargable es solo un recurso mínimo: sin herramientas ni acceso a tu memoria o skills.",
          "La búsqueda vectorial de la base de conocimiento necesita una app de embeddings; la de palabras clave no."
        ]
      },
      features: {
        id: "how-it-works",
        title: "Cómo funciona",
        content: [
          "**Conectas un modelo y el agente trabaja con controles de aprobación.**"
        ],
        items: [
          "**Aprobaciones.** Las herramientas que requieren tu permiso esperan en el chat y en la bandeja.",
          "**Memoria.** Memoria semántica, episódica y procedimental, con un almacén opcional compatible con Obsidian.",
          "**Base de conocimiento.** La búsqueda por palabras clave funciona siempre; la vectorial requiere una app de embeddings.",
          "**Cuentas.** Pensado para una persona: sin cuentas de equipo ni servicio alojado."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Bucle de objetivo.** Da una meta, deja que planifique y trabaje por ciclos, y paúsalo o detenlo cuando quieras.",
          "**Rutina matinal.** Un disparador cron lanza una tarea recurrente; si falla, llega a tu bandeja.",
          "**Desde el móvil.** Abre el panel como app web o conecta Telegram, Slack, Discord o el correo.",
          "**Desde el editor.** Usa sus herramientas MCP de solo lectura en tu asistente de código."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Creer que los límites cubren la ventana de chat.** Según la guía solo miden ejecuciones desatendidas y empiezan sin tope.",
          "**Actualizar sin instantánea.** Antes de la 1.0 no hay migración automática de datos; ejecuta antes `personalclaw snapshot`.",
          "**Esperar búsqueda web desde el principio.** No incluye proveedor de búsqueda.",
          "**Usar Python 3.14.** No es compatible; instala con Python 3.13."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Asistente agente que se conecta a muchos canales de mensajería."
          },
          {
            App: "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            Plataformas: "macOS, Linux, Windows",
            Licencia: "MIT",
            "Diferencia clave": "Agente personal que escribe sus propias habilidades a partir de la experiencia."
          },
          {
            App: "[Row-Bot](/es/power-local-llm/row-bot-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Asistente de escritorio con memoria, flujos y aprobaciones."
          },
          {
            App: "[OpenHuman](/es/power-local-llm/openhuman-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Agente de escritorio con muchas integraciones."
          }
        ],
        note: "Comprueba la licencia y las plataformas actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede funcionar PersonalClaw totalmente sin conexión?",
            a: "Con tu propio Ollama y un modelo descargado, sí para trabajo real. Sin ello, solo puede conversar el pequeño modelo descargable."
          },
          {
            q: "¿Qué apps de chat sirven de canal?",
            a: "Slack, Telegram, Discord y correo, cada uno como app de la tienda."
          },
          {
            q: "¿Coincide el tope en dólares con mi factura?",
            a: "No. La guía lo describe como una estimación según el uso informado y las tarifas; PersonalClaw nunca ve la factura del proveedor."
          },
          {
            q: "¿Quién lo desarrolla?",
            a: "Un fundador que dice dirigir la arquitectura y una flota de agentes de IA; en las páginas leídas no se nombra empresa ni país."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "PersonalClaw encaja con un usuario técnico que quiera un agente autoalojado e inspeccionable y acepte actualizaciones que rompen compatibilidad. No sirve para Windows sin WSL2 o Docker, para equipos ni como única copia de datos importantes. Fija los topes antes de la primera ejecución sin supervisión."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de PersonalClaw](https://personalclaw.dev): funciones y descargas, leída el 25 de diciembre de 2026.",
          "[README](https://github.com/PersonalClaw/PersonalClaw): instalación, privacidad, aviso previo a la 1.0.",
          "[Cuándo PersonalClaw no es la herramienta](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): topes, apps, plataformas.",
          "[Versión v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenClaw Análisis](/es/power-local-llm/openclaw-review) — Asistente agente que se conecta a muchos canales de mensajería.",
          "[Hermes Agent Análisis](/es/power-local-llm/hermes-agent-review) — Agente personal que escribe sus propias habilidades a partir de la experiencia.",
          "[Row-Bot Análisis](/es/power-local-llm/row-bot-review) — Asistente de escritorio con memoria, flujos y aprobaciones.",
          "[OpenHuman Análisis](/es/power-local-llm/openhuman-review) — Agente de escritorio con muchas integraciones.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Análise do PersonalClaw: agente próprio com limite de gasto",
    seoTitle: "Análise do PersonalClaw: agente próprio com limite de gasto",
    intro: "O [PersonalClaw](https://personalclaw.dev) é um agente pessoal gratuito, com licença MIT, que você executa no próprio computador, com chat, memória, ciclos de metas e tarefas agendadas. A documentação dele informa que uma instalação nova não define limite de gasto nos provedores de modelos pagos. Esta análise se baseia no site, no README, nos guias e na página de versões, lidos em 1º de janeiro de 2027.",
    metaDescription: "PersonalClaw é um agente auto-hospedado com licença MIT para uma pessoa, com Ollama local ou modelos hospedados e limites de gasto que você define.",
    twitterDescription: "PersonalClaw é um agente auto-hospedado com licença MIT para uma pessoa, com Ollama local ou modelos hospedados e limites de gasto que você define.",
    audience: "Quem quer um agente pessoal auto-hospedado e precisa conhecer limites, custos e plataformas antes de instalar.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do PersonalClaw",
    targetKeywords: [
      "análise do PersonalClaw",
      "instalar PersonalClaw",
      "PersonalClaw Ollama",
      "agente de IA auto-hospedado",
      "PersonalClaw Windows",
      "limite de gasto PersonalClaw",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O PersonalClaw é um agente auto-hospedado para uma pessoa, que funciona com um Ollama local ou um modelo hospedado e traz limites de gasto para você configurar.** **Defina-os: por padrão os três estão em zero, ou seja, sem limite.**",
    quickAnswerTop: {
      pt: {
        question: "Dá para deixar o PersonalClaw rodando sem supervisão?",
        answer: "Só depois de definir limites. Segundo o guia do projeto, os tetos em tokens e dólares começam ilimitados, valem para o trabalho sem supervisão e não para a janela de chat, e são estimativas, não a fatura do seu provedor.",
        bullets: [
          "Como garantia, defina um limite rígido no provedor do modelo.",
          "Os tetos ficam em Settings, Security, Guardrails.",
          "A versão v0.4.7 saiu em 25 de dezembro de 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o PersonalClaw?",
        anchor: "what-is-personalclaw"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o PersonalClaw",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Como funciona",
        anchor: "how-it-works"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O PersonalClaw é um programa na sua máquina que executa agentes de IA por um painel no navegador, com o modelo que você conectar."
          },
          {
            type: "plain-terms",
            text: "É um assistente privado hospedado por você, que também pode trabalhar enquanto você está fora."
          }
        ],
        items: [
          "Licença: MIT, sem plano pago segundo o projeto.",
          "Modelo: um Ollama local ou uma chave de API de provedor hospedado.",
          "Estágio: antes da 1.0, então uma atualização pode exigir recriar seus dados.",
          "Manutenção: última versão v0.4.7 de 25 de dezembro de 2026, último commit em 27 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem testes práticos: tudo vem da documentação do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Seus dados nas atualizações:** ainda não há migração. Rode `personalclaw snapshot` antes de cada atualização e guarde o que importa em outro lugar.",
          "**Apps instalados:** o código de um app roda com o seu usuário e pode ler os arquivos do PersonalClaw. Segundo o guia, as permissões limitam o token do app, não o código.",
          "**Versões de desktop sem assinatura:** os dmg experimentais para macOS têm assinatura ad hoc e não são notarizados; o AppImage e o deb do Linux não são assinados.",
          "**Rede:** o projeto diz não enviar análises, mas por padrão consulta o GitHub sobre novas versões; `updates.check_enabled` desativa isso ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "O que é o PersonalClaw?",
        content: [
          "**O PersonalClaw é um único processo de gateway com painel web em localhost, porta 10000.** Oferece várias sessões de chat com aprovação de ferramentas, ciclos de metas, memória em camadas, base de conhecimento, habilidades, automações agendadas ou por evento e MCP nos dois sentidos.",
          "Provedores de modelo, busca na web, voz e canais de chat são apps removíveis. O pacote traz um conector do Ollama e oferece um pequeno modelo SmolLM2 para baixar (138 MiB), que o projeto trata como um mínimo. Não vem com provedor de busca."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A instalação recomendada é um comando do uv, seguido de `personalclaw setup` e `personalclaw gateway`.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "`uv tool install --python 3.13 personalclaw`, Homebrew ou o dmg experimental; Intel sem garantias"
          },
          {
            "Opção": "Linux",
            "Como obter": "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage ou deb"
          },
          {
            "Opção": "Windows",
            "Como obter": "Somente via WSL2 ou Docker Desktop; sem versão nativa"
          },
          {
            "Opção": "Celular",
            "Como obter": "App web (PWA); APK Android no GitHub, fora do Google Play"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; o provedor do modelo pode cobrar"
          },
          {
            "Opção": "Site",
            "Como obter": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "Versão mais recente: v0.4.7, de 25 de dezembro de 2026. O caminho recomendado exige terminal; o uv baixa o Python 3.13 se faltar."
      },
      setup: {
        id: "setup",
        title: "Como configurar o PersonalClaw",
        content: [
          "**A ordem segue o [guia de primeiros passos](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "Instale o [uv](https://docs.astral.sh/uv/) e rode `uv tool install --python 3.13 personalclaw`.",
          "Rode `personalclaw setup` e depois `personalclaw gateway`; o painel abre em `http://localhost:10000`.",
          "Se pedir login, rode `personalclaw token` em outro terminal e abra o link.",
          "Instale pela Store um app de provedor de modelos, adicione sua chave de API ou conecte seu Ollama e defina um modelo de chat em Settings, Models & Providers.",
          "Defina os limites em Settings, Security, Guardrails, além de um teto no provedor.",
          "Confira o resultado com `personalclaw doctor`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "macOS ou Linux; no Windows, WSL2 ou Docker Desktop.",
          "Python 3.12 ou 3.13; o uv baixa a 3.13 se faltar.",
          "O modelo pequeno opcional é um download único de 138 MiB e roda na CPU. Para modelos locais maiores, a memória depende da sua instalação do Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Com o Ollama dá para conversar sem chave de API:** a configuração o procura em `localhost:11434`. Você mesmo instala o Ollama.",
          "O SmolLM2 oferecido é só um quebra-galho: sem ferramentas nem acesso à sua memória ou skills.",
          "A busca vetorial da base de conhecimento exige um app de embeddings; a busca por palavras-chave não."
        ]
      },
      features: {
        id: "how-it-works",
        title: "Como funciona",
        content: [
          "**Você conecta um modelo e o agente trabalha com controles de aprovação.**"
        ],
        items: [
          "**Aprovações.** Ferramentas que precisam do seu consentimento aguardam no chat e na caixa de entrada.",
          "**Memória.** Memória semântica, episódica e procedural, com um cofre opcional compatível com o Obsidian.",
          "**Base de conhecimento.** A busca por palavras-chave sempre funciona; a vetorial exige um app de embeddings.",
          "**Contas.** Feito para uma pessoa: sem contas de equipe e sem serviço hospedado."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Ciclo de objetivo.** Dê uma meta, deixe o agente planejar e trabalhar em ciclos, e pause ou pare quando quiser.",
          "**Rotina da manhã.** Um gatilho cron dispara uma tarefa recorrente; se falhar, chega à sua caixa de entrada.",
          "**Pelo celular.** Abra o painel como app web ou conecte Telegram, Slack, Discord ou e-mail.",
          "**Pelo editor.** Use as ferramentas MCP somente leitura no seu assistente de código."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Achar que os limites valem para a janela de chat.** Segundo o guia, medem só execuções sem supervisão e começam ilimitados.",
          "**Atualizar sem snapshot.** Antes da 1.0 não há migração automática; rode `personalclaw snapshot` antes.",
          "**Esperar busca na web de imediato.** Nenhum provedor de busca vem incluído.",
          "**Usar Python 3.14.** Não é suportado; instale com Python 3.13."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Assistente agente que se conecta a vários canais de mensagem."
          },
          {
            App: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            Plataformas: "macOS, Linux, Windows",
            "Licença": "MIT",
            "Principal diferença": "Agente pessoal que escreve as próprias habilidades com a experiência."
          },
          {
            App: "[Row-Bot](/pt/power-local-llm/row-bot-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Assistente de desktop com memória, fluxos e aprovações."
          },
          {
            App: "[OpenHuman](/pt/power-local-llm/openhuman-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "GPL-3.0",
            "Principal diferença": "Agente de desktop com muitas integrações."
          }
        ],
        note: "Confira a licença e as plataformas atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PersonalClaw funciona totalmente offline?",
            a: "Com o seu próprio Ollama e um modelo baixado, sim para trabalho real. Sem isso, só o pequeno modelo para download consegue conversar."
          },
          {
            q: "Quais apps de chat servem de canal?",
            a: "Slack, Telegram, Discord e e-mail, cada um como app da loja."
          },
          {
            q: "O teto em dólares bate com a minha fatura?",
            a: "Não. O guia o descreve como estimativa pelo uso informado e por tabelas de preço; o PersonalClaw nunca vê a fatura do provedor."
          },
          {
            q: "Quem desenvolve?",
            a: "Um fundador que diz comandar a arquitetura e uma frota de agentes de IA; as páginas lidas não citam empresa nem país."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O PersonalClaw serve a um usuário técnico que quer um agente auto-hospedado e inspecionável e aceita atualizações que quebram compatibilidade. Não serve para Windows sem WSL2 ou Docker, para equipes nem como única cópia de dados importantes. Defina os tetos antes da primeira execução sem supervisão."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do PersonalClaw](https://personalclaw.dev): recursos e downloads, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/PersonalClaw/PersonalClaw): instalação, privacidade, aviso anterior à 1.0.",
          "[Quando o PersonalClaw não é a ferramenta certa](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): tetos, apps, plataformas.",
          "[Versão v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[OpenClaw Análise](/pt/power-local-llm/openclaw-review) — Assistente agente que se conecta a vários canais de mensagem.",
          "[Hermes Agent Análise](/pt/power-local-llm/hermes-agent-review) — Agente pessoal que escreve as próprias habilidades com a experiência.",
          "[Row-Bot Análise](/pt/power-local-llm/row-bot-review) — Assistente de desktop com memória, fluxos e aprovações.",
          "[OpenHuman Análise](/pt/power-local-llm/openhuman-review) — Agente de desktop com muitas integrações.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "PersonalClawレビュー：支出上限つきの自前エージェント",
    seoTitle: "PersonalClawレビュー：支出上限つきの自前エージェント",
    intro: "[PersonalClaw](https://personalclaw.dev)は、自分のPCで動かすMITライセンスの無料パーソナルエージェントで、チャット、記憶、目標ループ、定期タスクを備えます。公式文書によると、導入直後は有料モデル提供元への支出に上限がありません。本レビューは2027年1月1日に確認した公式サイト、README、ガイド、リリースページに基づきます。",
    metaDescription: "PersonalClawは個人向けの自己ホスト型MITライセンスのエージェントで、ローカルのOllamaやホスト型モデルに対応し、支出上限を自分で設定できます。",
    twitterDescription: "PersonalClawは個人向けの自己ホスト型MITライセンスのエージェントで、ローカルのOllamaやホスト型モデルに対応し、支出上限を自分で設定できます。",
    audience: "自分で運用するパーソナルエージェントを検討し、導入前に制限、費用、対応環境を知りたい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PersonalClaw レビュー",
    targetKeywords: [
      "PersonalClaw レビュー",
      "PersonalClaw インストール",
      "PersonalClaw Ollama",
      "セルフホスト AIエージェント",
      "PersonalClaw Windows",
      "PersonalClaw 支出上限",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClawは、ローカルのOllamaやホスト型モデルで動き、支出上限を設定できる1人向けのセルフホスト型エージェントです。** **上限は自分で設定してください。初期値は3つともゼロで、無制限を意味します。**",
    quickAnswerTop: {
      ja: {
        question: "PersonalClawを無人で動かしても大丈夫ですか。",
        answer: "上限を設定してからにしてください。開発元のガイドによると、トークンと金額の上限は初期状態で無制限、対象は無人の作業でチャット画面は含まれず、提供元の請求額ではなく推定値です。",
        bullets: [
          "念のためモデル提供元側にも上限を設定してください。",
          "上限はSettings、Security、Guardrailsにあります。",
          "v0.4.7は2026年12月25日に公開されました。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "PersonalClawとは",
        anchor: "what-is-personalclaw"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "PersonalClawの始め方",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "仕組み",
        anchor: "how-it-works"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClawはお使いのPCで動き、接続したモデルを使ってブラウザの画面からAIエージェントを実行するプログラムです。"
          },
          {
            type: "plain-terms",
            text: "自分で運用する専用アシスタントで、席を外している間も作業させられます。"
          }
        ],
        items: [
          "ライセンス：MIT。開発元によると有料版はありません。",
          "モデル：ローカルのOllama、またはホスト型提供元のAPIキー。",
          "開発段階：1.0未満のため、更新でデータの作り直しが必要になる場合があります。",
          "保守状況：最新リリースはv0.4.7（2026年12月25日）、最新コミットは2026年12月27日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機検証はしていません。内容はすべてプロジェクトの文書に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**更新時のデータ：** 移行の仕組みはまだありません。更新前に毎回`personalclaw snapshot`を実行し、大切なものは別にも保管してください。",
          "**追加するアプリ：** アプリのコードはあなたのユーザー権限で動き、PersonalClawのファイルを読めます。ガイドは、権限が制限するのはアプリのトークンでありコードではないと説明しています。",
          "**未署名のデスクトップ版：** 実験的なmacOS用dmgはアドホック署名で公証がなく、Linux用AppImageとdebは未署名です。",
          "**通信：** 開発元は利用状況を送らないとしていますが、既定でGitHubに新版を確認します。`updates.check_enabled`で停止できます（[README](https://github.com/PersonalClaw/PersonalClaw)）。"
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "PersonalClawとは",
        content: [
          "**PersonalClawは1つのゲートウェイプロセスで、localhostのポート10000にWeb画面を開きます。** ツール承認つきの複数チャット、目標ループ、階層型の記憶、ナレッジベース、スキル、定期・イベント起動の自動化、双方向のMCPを備えます。",
          "モデル提供元、Web検索、音声、チャット連携は取り外せるアプリです。パッケージにはOllama接続が含まれ、小型のSmolLM2モデル（138 MiB）もダウンロードできますが、開発元は最低限の手段と位置づけています。検索プロバイダは同梱されません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**推奨の導入はuvのコマンド1つで、その後`personalclaw setup`と`personalclaw gateway`を実行します。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS",
            "内容": "`uv tool install --python 3.13 personalclaw`、Homebrew、実験的なdmg。Intelは可能な範囲の対応"
          },
          {
            "項目": "Linux",
            "内容": "`uv tool install --python 3.13 personalclaw`、Docker、Nix、AppImage、deb"
          },
          {
            "項目": "Windows",
            "内容": "WSL2かDocker Desktopのみ。ネイティブ版なし"
          },
          {
            "項目": "スマートフォン",
            "内容": "ブラウザアプリ（PWA）。GitHubのAndroid APK（Google Playになし）"
          },
          {
            "項目": "料金",
            "内容": "無料。モデル提供元の料金がかかる場合あり"
          },
          {
            "項目": "公式サイト",
            "内容": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "最新版はv0.4.7（2026年12月25日公開）です。推奨手順にはターミナルが必要で、Python 3.13がなければuvが取得します。"
      },
      setup: {
        id: "setup",
        title: "PersonalClawの始め方",
        content: [
          "**手順は[スタートガイド](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md)に沿っています。**"
        ],
        numberedItems: [
          "[uv](https://docs.astral.sh/uv/)を入れ、`uv tool install --python 3.13 personalclaw`を実行します。",
          "`personalclaw setup`、続いて`personalclaw gateway`を実行すると、`http://localhost:10000`でダッシュボードが開きます。",
          "サインインを求められたら、別のターミナルで`personalclaw token`を実行し、表示されるリンクを開きます。",
          "Storeからモデル提供アプリを入れ、APIキーを追加するかOllamaを接続し、Settings、Models & Providersでチャットモデルを割り当てます。",
          "Settings、Security、Guardrailsで支出上限を設定し、プロバイダー側にも上限を設けます。",
          "`personalclaw doctor`で確認します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "macOSまたはLinux。WindowsはWSL2かDocker Desktopを使います。",
          "Python 3.12または3.13。3.13がなければuvがダウンロードします。",
          "任意の小型モデルは138 MiBの初回ダウンロードで、CPUで動きます。大きなローカルモデルに必要なメモリはOllama側の構成次第です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**OllamaならAPIキーなしでチャットできます。** セットアップは`localhost:11434`を探します。Ollama本体は自分で用意します。",
          "同梱ダウンロードのSmolLM2は最低限の代替で、ツールも記憶やスキルの参照もできません。",
          "ナレッジベースのベクトル検索には埋め込みアプリが必要です。キーワード検索は不要です。"
        ]
      },
      features: {
        id: "how-it-works",
        title: "仕組み",
        content: [
          "**モデルを接続すると、エージェントは承認の設定に従って作業します。**"
        ],
        items: [
          "**承認。** 同意が必要なツールはチャットと受信箱で待機します。",
          "**記憶。** 意味・出来事・手順の記憶を持ち、Obsidian互換の保管庫も選べます。",
          "**ナレッジベース。** キーワード検索は常に使え、ベクトル検索には埋め込みアプリが必要です。",
          "**アカウント。** 1人用の設計で、チームアカウントもホスト型サービスもありません。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**ゴールループ。** 目標を与えると、計画して周回しながら作業します。いつでも一時停止や停止ができます。",
          "**毎朝の定型作業。** cronトリガーで繰り返し実行します。失敗した実行は受信箱に届きます。",
          "**スマートフォンから。** ダッシュボードをWebアプリとして開くか、Telegram、Slack、Discord、メールを接続します。",
          "**エディターから。** 読み取り専用のMCPツールをコーディング支援で使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**上限がチャット画面にも効くと思い込む。** ガイドによると、上限は無人実行のみを計測し、初期値は無制限です。",
          "**スナップショットなしで更新する。** 1.0より前は自動のデータ移行がありません。先に`personalclaw snapshot`を実行します。",
          "**Web検索がすぐ使えると期待する。** 検索プロバイダーは同梱されていません。",
          "**Python 3.14を使う。** 非対応です。Python 3.13で入れてください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "多くのメッセージサービスと連携するエージェントです。"
          },
          {
            "アプリ": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応環境": "macOS, Linux, Windows",
            "ライセンス": "MIT",
            "主な違い": "経験から自分でスキルを作るパーソナルエージェントです。"
          },
          {
            "アプリ": "[Row-Bot](/ja/power-local-llm/row-bot-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "記憶、ワークフロー、承認を備えたデスクトップアシスタントです。"
          },
          {
            "アプリ": "[OpenHuman](/ja/power-local-llm/openhuman-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "多数のアプリ連携を持つデスクトップエージェントです。"
          }
        ],
        note: "各プロジェクトの最新のライセンスと対応OSを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "完全にオフラインで使えますか。",
            a: "自分のOllamaとダウンロード済みモデルがあれば実用的な作業も可能です。ない場合は小型の追加モデルで会話できるだけです。"
          },
          {
            q: "チャネルに使えるチャットアプリは何ですか。",
            a: "Slack、Telegram、Discord、メールで、それぞれStoreのアプリです。"
          },
          {
            q: "金額の上限は請求額と一致しますか。",
            a: "一致しません。ガイドは報告された使用量と価格表による推定としており、提供元の請求書は参照しません。"
          },
          {
            q: "開発者は誰ですか。",
            a: "設計を率い、複数のAIエージェントを指揮していると述べる創設者です。閲覧したページに会社名や国は記載がありません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "中身を確認できるセルフホスト型エージェントがほしく、互換性のない更新を受け入れる技術者に向きます。WSL2やDockerを使わないWindows、チーム利用、重要データの唯一の保管先には向きません。無人実行の前に支出上限を設定してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[PersonalClaw公式サイト](https://personalclaw.dev)：機能とダウンロード（2026年12月25日閲覧）。",
          "[README](https://github.com/PersonalClaw/PersonalClaw)：導入、プライバシー、1.0未満の注意。",
          "[PersonalClawが向かない場合](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md)：支出上限、アプリ、対応環境。",
          "[リリースv0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7)：2026年12月25日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenClaw レビュー](/ja/power-local-llm/openclaw-review)：多くのメッセージサービスと連携するエージェントです。",
          "[Hermes Agent レビュー](/ja/power-local-llm/hermes-agent-review)：経験から自分でスキルを作るパーソナルエージェントです。",
          "[Row-Bot レビュー](/ja/power-local-llm/row-bot-review)：記憶、ワークフロー、承認を備えたデスクトップアシスタントです。",
          "[OpenHuman レビュー](/ja/power-local-llm/openhuman-review)：多数のアプリ連携を持つデスクトップエージェントです。",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "PersonalClaw 评测：可设支出上限的自托管代理",
    seoTitle: "PersonalClaw 评测：可设支出上限的自托管代理",
    intro: "[PersonalClaw](https://personalclaw.dev) 是在自己电脑上运行的 MIT 许可免费个人智能体，具备聊天、记忆、目标循环和定时任务。其官方文档称，新安装的实例不会对付费模型提供方设置任何支出上限。本评测依据 2027 年 1 月 1 日查阅的官网、README、指南和发布页。",
    metaDescription: "PersonalClaw 是面向个人的自托管 MIT 许可代理，可配合本地 Ollama 或托管模型使用，并可自行设置支出上限。",
    twitterDescription: "PersonalClaw 是面向个人的自托管 MIT 许可代理，可配合本地 Ollama 或托管模型使用，并可自行设置支出上限。",
    audience: "想要自托管个人智能体，并希望在安装前了解限制、费用和支持平台的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PersonalClaw 评测",
    targetKeywords: [
      "PersonalClaw 评测",
      "PersonalClaw 安装",
      "PersonalClaw Ollama",
      "自托管 AI 智能体",
      "PersonalClaw Windows",
      "PersonalClaw 支出上限",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw 是一款面向个人的自托管代理，可用本地 Ollama 或云端模型，并提供可自行设置的支出上限。** **请自己设置：默认三项均为零，即不限额。**",
    quickAnswerTop: {
      zh: {
        question: "可以让 PersonalClaw 无人值守运行吗？",
        answer: "请先设置限额。开发方说明称，token 和金额上限默认无限制，只约束无人值守任务、不包括聊天窗口，且只是估算，不是提供方账单。",
        bullets: [
          "建议同时在模型提供方处设置硬性限额。",
          "上限位于 Settings、Security、Guardrails。",
          "v0.4.7 于 2026年12月25日发布。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "PersonalClaw 是什么",
        anchor: "what-is-personalclaw"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何配置 PersonalClaw",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "工作原理",
        anchor: "how-it-works"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw 是运行在你电脑上的程序，通过浏览器控制台调用你接入的模型来执行 AI 智能体。"
          },
          {
            type: "plain-terms",
            text: "这是一个自己部署的私人助理，你不在时它也能继续做任务。"
          }
        ],
        items: [
          "许可证：MIT，开发方称没有付费版本。",
          "模型：本地 Ollama，或托管提供方的 API 密钥。",
          "阶段：尚未到 1.0，更新后可能需要重建数据。",
          "维护情况：最新版本 v0.4.7（2026 年 12 月 25 日），最近提交 2026 年 12 月 27 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "未做实机测试：内容均来自项目文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**升级与数据：** 目前没有数据迁移机制。每次更新前运行 `personalclaw snapshot`，重要内容另行备份。",
          "**安装的应用：** 应用自身代码以你的用户身份运行，可读取 PersonalClaw 文件。说明称权限只限制应用的令牌，而非其代码。",
          "**未签名的桌面版：** 实验性的 macOS dmg 仅做临时签名且未公证，Linux 的 AppImage 和 deb 未签名。",
          "**网络：** 开发方称不发送任何分析数据，但默认会向 GitHub 检查新版本，可用 `updates.check_enabled` 关闭（[README](https://github.com/PersonalClaw/PersonalClaw)）。"
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "PersonalClaw 是什么",
        content: [
          "**PersonalClaw 是单一网关进程，在 localhost 的 10000 端口提供网页控制台。** 功能包括带工具审批的多会话聊天、目标循环、分层记忆、知识库、技能、定时与触发式自动化，以及双向 MCP。",
          "模型提供方、网页搜索、语音和聊天渠道都是可移除的应用。安装包内含 Ollama 连接器，还可下载一个小型 SmolLM2 模型（138 MiB），开发方称其只能应急。搜索提供方并未内置。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**推荐用一条 uv 命令安装，然后运行 `personalclaw setup` 和 `personalclaw gateway`。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "macOS",
            "说明": "`uv tool install --python 3.13 personalclaw`、Homebrew 或实验性 dmg；Intel 尽力支持"
          },
          {
            "项目": "Linux",
            "说明": "`uv tool install --python 3.13 personalclaw`、Docker、Nix、AppImage 或 deb"
          },
          {
            "项目": "Windows",
            "说明": "仅限 WSL2 或 Docker Desktop，无原生版"
          },
          {
            "项目": "手机",
            "说明": "浏览器应用（PWA）；GitHub 上的 Android APK，未上架 Google Play"
          },
          {
            "项目": "价格",
            "说明": "免费；模型提供方可能收费"
          },
          {
            "项目": "官网",
            "说明": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "最新版本为 v0.4.7，发布于 2026年12月25日。推荐方式需要终端；缺少 Python 3.13 时由 uv 自动下载。"
      },
      setup: {
        id: "setup",
        title: "如何配置 PersonalClaw",
        content: [
          "**步骤依照[入门指南](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md)。**"
        ],
        numberedItems: [
          "安装 [uv](https://docs.astral.sh/uv/)，运行 `uv tool install --python 3.13 personalclaw`。",
          "运行 `personalclaw setup`，再运行 `personalclaw gateway`，控制面板在 `http://localhost:10000` 打开。",
          "如要求登录，在另一个终端运行 `personalclaw token` 并打开链接。",
          "从 Store 安装模型提供方应用，填入 API 密钥或接入 Ollama，并在 Settings、Models & Providers 中指定聊天模型。",
          "在 Settings、Security、Guardrails 中设置支出上限，同时在服务商处设限。",
          "用 `personalclaw doctor` 检查结果。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "macOS 或 Linux；Windows 需通过 WSL2 或 Docker Desktop。",
          "Python 3.12 或 3.13；缺少 3.13 时 uv 会自动下载。",
          "可选的小模型一次性下载 138 MiB，在 CPU 上运行。更大的本地模型所需内存取决于您的 Ollama 配置。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**使用 Ollama 无需 API 密钥即可聊天：** 安装向导会检测 `localhost:11434`。Ollama 需自行安装。",
          "可下载的 SmolLM2 只是兜底方案：没有工具，也看不到您的记忆和技能。",
          "知识库的向量搜索需要嵌入应用；关键词搜索无需。"
        ]
      },
      features: {
        id: "how-it-works",
        title: "工作原理",
        content: [
          "**接入模型后，智能体在审批控制下工作。**"
        ],
        items: [
          "**审批。** 需要你同意的工具会在聊天和收件箱中等待。",
          "**记忆。** 语义、情节和程序性记忆，可选兼容 Obsidian 的笔记库。",
          "**知识库。** 关键词检索始终可用，向量检索需要嵌入应用。",
          "**账户。** 按单用户设计：没有团队账户，也没有托管服务。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**目标循环。** 给定目标，代理先规划再按轮次执行，可随时暂停或停止。",
          "**早间定时任务。** 用 cron 触发器执行重复任务；失败的运行会进入收件箱。",
          "**手机访问。** 将控制面板作为网页应用打开，或接入 Telegram、Slack、Discord、邮件。",
          "**在编辑器中使用。** 在编程助手里调用其只读 MCP 工具。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为上限也管聊天窗口。** 指南说明它只计量无人值守的运行，且默认不限额。",
          "**未做快照就更新。** 1.0 之前没有自动数据迁移，请先运行 `personalclaw snapshot`。",
          "**以为开箱即可网页搜索。** 未内置搜索提供方。",
          "**使用 Python 3.14。** 不受支持，请用 Python 3.13 安装。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "可接入多种消息渠道的智能体助理。"
          },
          {
            "应用": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "macOS, Linux, Windows",
            "许可证": "MIT",
            "主要区别": "能根据经验自己编写技能的个人智能体。"
          },
          {
            "应用": "[Row-Bot](/zh/power-local-llm/row-bot-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "带记忆、工作流和审批的桌面助理。"
          },
          {
            "应用": "[OpenHuman](/zh/power-local-llm/openhuman-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "GPL-3.0",
            "主要区别": "集成大量应用的桌面智能体。"
          }
        ],
        note: "请查看各项目当前的许可证和支持平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能完全离线使用吗？",
            a: "有自己的 Ollama 和已下载模型时，可以做实际工作；否则只有可下载的小模型能聊天。"
          },
          {
            q: "哪些聊天应用可以作为渠道？",
            a: "Slack、Telegram、Discord 和电子邮件，均为应用商店中的应用。"
          },
          {
            q: "金额上限与账单一致吗？",
            a: "不一致。说明称其按上报用量和价格表估算，PersonalClaw 看不到提供方账单。"
          },
          {
            q: "由谁开发？",
            a: "一位自称主导架构并指挥多个 AI 智能体完成开发的创始人；所读页面未提及公司或国家。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "适合想要可审查的自托管智能体、并能接受破坏性更新的技术用户。不适合不用 WSL2 或 Docker 的 Windows 用户、团队，也不应作为重要数据的唯一存放处。首次无人值守运行前请先设置支出上限。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[PersonalClaw 官网](https://personalclaw.dev)：功能与下载，2026年12月25日查阅。",
          "[README](https://github.com/PersonalClaw/PersonalClaw)：安装、隐私、1.0 之前的提示。",
          "[PersonalClaw 不适用的情况](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md)：支出上限、应用、平台。",
          "[v0.4.7 版本页](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7)：2026年12月25日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)：可接入多种消息渠道的智能体助理。",
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review)：能根据经验自己编写技能的个人智能体。",
          "[Row-Bot 评测](/zh/power-local-llm/row-bot-review)：带记忆、工作流和审批的桌面助理。",
          "[OpenHuman 评测](/zh/power-local-llm/openhuman-review)：集成大量应用的桌面智能体。",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整目录"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة PersonalClaw: وكيل ذاتي الاستضافة بحدود إنفاق",
    seoTitle: "مراجعة PersonalClaw: وكيل ذاتي الاستضافة بحدود إنفاق",
    intro: "[PersonalClaw](https://personalclaw.dev) وكيل شخصي مجاني برخصة MIT تشغّله على حاسوبك، وفيه محادثة وذاكرة وحلقات أهداف ومهام مجدولة. تذكر وثائقه أن التثبيت الجديد لا يضع أي حد للإنفاق لدى مزوّدي النماذج المدفوعة. تستند هذه المراجعة إلى الموقع وملف README والأدلة وصفحة الإصدارات، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "PersonalClaw وكيل ذاتي الاستضافة بترخيص MIT لشخص واحد، يعمل مع Ollama محلي أو نماذج مستضافة، مع حدود إنفاق تضبطها بنفسك.",
    twitterDescription: "PersonalClaw وكيل ذاتي الاستضافة بترخيص MIT لشخص واحد، يعمل مع Ollama محلي أو نماذج مستضافة، مع حدود إنفاق تضبطها بنفسك.",
    audience: "من يريد وكيلًا شخصيًا مستضافًا ذاتيًا ويحتاج إلى معرفة حدوده وتكاليفه ومنصاته قبل تثبيته.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة PersonalClaw",
    targetKeywords: [
      "مراجعة PersonalClaw",
      "تثبيت PersonalClaw",
      "PersonalClaw Ollama",
      "وكيل ذكاء اصطناعي مستضاف ذاتيًا",
      "PersonalClaw Windows",
      "حد الإنفاق PersonalClaw",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw وكيل ذاتي الاستضافة لشخص واحد يعمل مع Ollama محلي أو نموذج مستضاف ويوفّر حدود إنفاق تضبطها بنفسك.** **اضبطها: القيم الثلاث افتراضياً صفر، أي بلا حد.**",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن ترك PersonalClaw يعمل دون إشراف؟",
        answer: "فقط بعد ضبط الحدود. يذكر دليل المطوّر أن سقوف الرموز والمبالغ غير محدودة افتراضيًا، وتخص العمل غير المراقَب لا نافذة المحادثة، وهي تقديرات وليست فاتورة المزوّد.",
        bullets: [
          "ضع حدًا صارمًا لدى مزوّد النموذج احتياطًا.",
          "توجد السقوف ضمن Settings ثم Security ثم Guardrails.",
          "صدر الإصدار v0.4.7 في 25 ديسمبر 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو PersonalClaw؟",
        anchor: "what-is-personalclaw"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد PersonalClaw",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "كيف يعمل",
        anchor: "how-it-works"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw برنامج على جهازك يشغّل وكلاء ذكاء اصطناعي عبر لوحة في المتصفح بالنموذج الذي تربطه."
          },
          {
            type: "plain-terms",
            text: "هو مساعد خاص تستضيفه بنفسك ويمكنه العمل أثناء غيابك."
          }
        ],
        items: [
          "الرخصة: MIT، ولا توجد طبقة مدفوعة بحسب المطوّر.",
          "النموذج: Ollama محلي أو مفتاح API لمزوّد مستضاف.",
          "المرحلة: ما قبل 1.0، لذا قد يتطلب التحديث إعادة إنشاء بياناتك.",
          "الصيانة: أحدث إصدار v0.4.7 بتاريخ 25 ديسمبر 2026، وآخر تعديل في 27 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: كل ما ورد من وثائق المشروع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**بياناتك عند التحديث:** لا توجد آلية ترحيل بعد. شغّل `personalclaw snapshot` قبل كل تحديث واحتفظ بالمهم في مكان آخر.",
          "**التطبيقات المثبّتة:** تعمل شيفرة التطبيق بصلاحيات مستخدمك ويمكنها قراءة ملفات PersonalClaw. يوضح الدليل أن الأذونات تقيّد رمز التطبيق لا شيفرته.",
          "**نسخ سطح المكتب غير الموقّعة:** ملفات dmg التجريبية لنظام macOS موقّعة توقيعًا مؤقتًا دون توثيق، وملفا AppImage وdeb لنظام Linux غير موقّعين.",
          "**الشبكة:** يقول المطوّر إنه لا يرسل تحليلات، لكنه يسأل GitHub افتراضيًا عن الإصدارات الجديدة، ويمكن إيقاف ذلك بالإعداد `updates.check_enabled` ([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "ما هو PersonalClaw؟",
        content: [
          "**PersonalClaw عملية بوابة واحدة بلوحة ويب على localhost في المنفذ 10000.** يقدّم عدة جلسات محادثة مع الموافقة على الأدوات، وحلقات أهداف، وذاكرة متعددة الطبقات، وقاعدة معرفة، ومهارات، وأتمتة مجدولة أو مشروطة، وMCP في الاتجاهين.",
          "مزوّدو النماذج والبحث في الويب والصوت وقنوات المحادثة تطبيقات يمكن إزالتها. تتضمن الحزمة موصل Ollama وتتيح تنزيل نموذج SmolLM2 صغير (138 MiB) يعدّه المطوّر حلًا أدنى. ولا يأتي معها مزوّد بحث."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**التثبيت الموصى به أمر uv واحد، ثم `personalclaw setup` و`personalclaw gateway`.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "macOS",
            "التفاصيل": "`uv tool install --python 3.13 personalclaw` أو Homebrew أو ملف dmg التجريبي، ودعم Intel قدر المستطاع"
          },
          {
            "البند": "Linux",
            "التفاصيل": "`uv tool install --python 3.13 personalclaw` أو Docker أو Nix أو AppImage أو deb"
          },
          {
            "البند": "Windows",
            "التفاصيل": "عبر WSL2 أو Docker Desktop فقط، ولا نسخة أصلية"
          },
          {
            "البند": "الهاتف",
            "التفاصيل": "تطبيق متصفح (PWA)، وملف APK لأندرويد من GitHub وليس على Google Play"
          },
          {
            "البند": "السعر",
            "التفاصيل": "مجاني، وقد يفرض مزوّد النموذج رسومًا"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "أحدث إصدار: v0.4.7 بتاريخ 25 ديسمبر 2026. يتطلب المسار الموصى به استخدام الطرفية، وينزّل uv إصدار Python 3.13 عند غيابه."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد PersonalClaw",
        content: [
          "**الترتيب يتبع [دليل البدء](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md).**"
        ],
        numberedItems: [
          "ثبّت [uv](https://docs.astral.sh/uv/) ثم نفّذ `uv tool install --python 3.13 personalclaw`.",
          "نفّذ `personalclaw setup` ثم `personalclaw gateway`؛ تفتح لوحة التحكم على `http://localhost:10000`.",
          "إذا طلبت تسجيل الدخول، نفّذ `personalclaw token` في طرفية ثانية وافتح الرابط.",
          "ثبّت من المتجر (Store) تطبيق مزوّد نماذج، وأضف مفتاح API أو اربط Ollama، وعيّن نموذج المحادثة من Settings ثم Models & Providers.",
          "اضبط حدود الإنفاق من Settings ثم Security ثم Guardrails، وحدّاً لدى المزوّد أيضاً.",
          "تحقق من النتيجة بالأمر `personalclaw doctor`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "macOS أو Linux؛ وعلى Windows استخدم WSL2 أو Docker Desktop.",
          "Python 3.12 أو 3.13؛ وينزّل uv الإصدار 3.13 إن لم يوجد.",
          "النموذج الصغير الاختياري تنزيل لمرة واحدة بحجم 138 MiB ويعمل على المعالج. أما الذاكرة اللازمة لنماذج محلية أكبر فيحددها إعداد Ollama لديك."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**مع Ollama تعمل المحادثة دون مفتاح API:** يبحث الإعداد عنه على `localhost:11434`، وتثبّته بنفسك.",
          "نموذج SmolLM2 القابل للتنزيل حل احتياطي فقط: بلا أدوات ولا وصول إلى ذاكرتك أو مهاراتك.",
          "يتطلب البحث المتجهي في قاعدة المعرفة تطبيق تضمين؛ أما البحث بالكلمات المفتاحية فلا."
        ]
      },
      features: {
        id: "how-it-works",
        title: "كيف يعمل",
        content: [
          "**تربط نموذجًا، ثم يعمل الوكيل ضمن ضوابط الموافقة.**"
        ],
        items: [
          "**الموافقات.** الأدوات التي تحتاج إذنك تنتظر في المحادثة وصندوق الوارد.",
          "**الذاكرة.** ذاكرة دلالية وحدثية وإجرائية، مع مخزن اختياري متوافق مع Obsidian.",
          "**قاعدة المعرفة.** البحث بالكلمات يعمل دائمًا، والبحث بالمتجهات يحتاج إلى تطبيق تضمين.",
          "**الحسابات.** مصمَّم لشخص واحد: لا حسابات فرق ولا خدمة مستضافة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**حلقة الأهداف.** حدّد هدفاً ليخطط الوكيل ويعمل على دورات، ويمكنك إيقافه مؤقتاً أو نهائياً متى شئت.",
          "**مهمة صباحية.** يشغّل محفّز cron مهمة متكررة؛ والتشغيل الفاشل يصل إلى صندوق الوارد.",
          "**من الهاتف.** افتح اللوحة كتطبيق ويب، أو اربط Telegram أو Slack أو Discord أو البريد.",
          "**من المحرر.** استخدم أدوات MCP للقراءة فقط داخل مساعد البرمجة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الظن أن الحدود تشمل نافذة المحادثة.** يقول الدليل إنها تقيس التشغيل دون مراقبة فقط وتبدأ بلا حد.",
          "**التحديث دون لقطة احتياطية.** لا ترحيل تلقائياً للبيانات قبل 1.0؛ نفّذ `personalclaw snapshot` أولاً.",
          "**توقع عمل البحث في الويب فوراً.** لا يأتي معه مزوّد بحث.",
          "**استخدام Python 3.14.** غير مدعوم؛ ثبّت باستخدام Python 3.13."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "مساعد وكيلي يتصل بقنوات مراسلة عديدة."
          },
          {
            "التطبيق": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "macOS, Linux, Windows",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "وكيل شخصي يكتب مهاراته من التجربة."
          },
          {
            "التطبيق": "[Row-Bot](/ar/power-local-llm/row-bot-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "مساعد سطح مكتب بذاكرة وتدفقات عمل وموافقات."
          },
          {
            "التطبيق": "[OpenHuman](/ar/power-local-llm/openhuman-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الرئيسي": "وكيل سطح مكتب بتكاملات كثيرة مع التطبيقات."
          }
        ],
        note: "راجع الترخيص والمنصات الحالية لكل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل PersonalClaw دون اتصال تمامًا؟",
            a: "مع Ollama خاص بك ونموذج منزَّل، نعم للعمل الفعلي. ودونه لا يستطيع المحادثة إلا النموذج الصغير القابل للتنزيل."
          },
          {
            q: "ما تطبيقات المحادثة المتاحة كقنوات؟",
            a: "Slack وTelegram وDiscord والبريد الإلكتروني، وكل منها تطبيق من المتجر."
          },
          {
            q: "هل يطابق سقف المبلغ فاتورتي؟",
            a: "لا. يصفه الدليل بأنه تقدير من الاستهلاك المبلَّغ وقوائم الأسعار، ولا يرى PersonalClaw فاتورة المزوّد."
          },
          {
            q: "من يطوّره؟",
            a: "مؤسس يقول إنه يقود التصميم ويوجّه مجموعة من وكلاء الذكاء الاصطناعي، ولا تذكر الصفحات المقروءة شركة ولا بلدًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب PersonalClaw مستخدمًا تقنيًا يريد وكيلًا مستضافًا ذاتيًا يمكن فحصه ويقبل تحديثات تكسر التوافق. ولا يناسب Windows دون WSL2 أو Docker، ولا الفرق، ولا أن يكون النسخة الوحيدة من بيانات مهمة. اضبط سقوف الإنفاق قبل أول تشغيل دون إشراف."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع PersonalClaw](https://personalclaw.dev): الميزات والتنزيلات، قُرئ في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/PersonalClaw/PersonalClaw): التثبيت والخصوصية وتنبيه ما قبل 1.0.",
          "[متى لا يناسبك PersonalClaw](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): سقوف الإنفاق والتطبيقات والمنصات.",
          "[الإصدار v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[OpenClaw مراجعة](/ar/power-local-llm/openclaw-review) — مساعد وكيلي يتصل بقنوات مراسلة عديدة.",
          "[Hermes Agent مراجعة](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي يكتب مهاراته من التجربة.",
          "[Row-Bot مراجعة](/ar/power-local-llm/row-bot-review) — مساعد سطح مكتب بذاكرة وتدفقات عمل وموافقات.",
          "[OpenHuman مراجعة](/ar/power-local-llm/openhuman-review) — وكيل سطح مكتب بتكاملات كثيرة مع التطبيقات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "PersonalClaw 리뷰: 지출 한도를 정하는 자체 호스팅 에이전트",
    seoTitle: "PersonalClaw 리뷰: 지출 한도를 정하는 자체 호스팅 에이전트",
    intro: "[PersonalClaw](https://personalclaw.dev)는 자신의 컴퓨터에서 실행하는 MIT 라이선스의 무료 개인 에이전트로, 채팅, 메모리, 목표 루프, 예약 작업을 갖추고 있습니다. 공식 문서에 따르면 새로 설치한 상태에서는 유료 모델 제공업체에 대한 지출 한도가 설정되지 않습니다. 이 리뷰는 2027년 1월 1일에 확인한 웹사이트, README, 안내 문서, 릴리스 페이지를 바탕으로 합니다.",
    metaDescription: "PersonalClaw는 한 사람을 위한 자체 호스팅 MIT 라이선스 에이전트로, 로컬 Ollama나 호스팅 모델과 함께 쓰며 지출 한도를 직접 설정합니다.",
    twitterDescription: "PersonalClaw는 한 사람을 위한 자체 호스팅 MIT 라이선스 에이전트로, 로컬 Ollama나 호스팅 모델과 함께 쓰며 지출 한도를 직접 설정합니다.",
    audience: "자체 호스팅 개인 에이전트를 원하며 설치 전에 제한, 비용, 지원 플랫폼을 알고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PersonalClaw 리뷰",
    targetKeywords: [
      "PersonalClaw 리뷰",
      "PersonalClaw 설치",
      "PersonalClaw Ollama",
      "자체 호스팅 AI 에이전트",
      "PersonalClaw Windows",
      "PersonalClaw 지출 한도",
      "personalclaw.dev"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PersonalClaw는 로컬 Ollama나 호스팅 모델로 동작하며 지출 한도를 직접 설정할 수 있는 1인용 자체 호스팅 에이전트입니다.** **한도는 직접 설정하십시오. 기본값은 세 가지 모두 0으로, 무제한을 뜻합니다.**",
    quickAnswerTop: {
      ko: {
        question: "PersonalClaw를 무인으로 실행해도 됩니까?",
        answer: "한도를 설정한 뒤에 실행하십시오. 개발사 안내에 따르면 토큰과 금액 한도는 처음에 무제한이고, 채팅 창이 아닌 무인 작업에만 적용되며, 제공업체 청구액이 아닌 추정치입니다.",
        bullets: [
          "안전장치로 모델 제공업체에도 상한을 설정하십시오.",
          "한도는 Settings, Security, Guardrails에 있습니다.",
          "v0.4.7은 2026년 12월 25일에 공개되었습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "PersonalClaw란",
        anchor: "what-is-personalclaw"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "PersonalClaw 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "작동 방식",
        anchor: "how-it-works"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PersonalClaw는 컴퓨터에서 동작하며 연결한 모델로 브라우저 대시보드에서 AI 에이전트를 실행하는 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "직접 운영하는 개인 비서로, 자리를 비운 동안에도 작업을 맡길 수 있습니다."
          }
        ],
        items: [
          "라이선스: MIT이며 개발사에 따르면 유료 등급은 없습니다.",
          "모델: 로컬 Ollama 또는 호스팅 제공업체의 API 키.",
          "단계: 1.0 이전이어서 업데이트 후 데이터를 다시 만들어야 할 수 있습니다.",
          "유지 관리: 최신 릴리스 v0.4.7(2026년 12월 25일), 최근 커밋 2026년 12월 27일."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 모든 내용은 프로젝트 문서에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**업데이트와 데이터:** 아직 이전 기능이 없습니다. 업데이트 전마다 `personalclaw snapshot`을 실행하고 중요한 자료는 따로 보관하십시오.",
          "**설치하는 앱:** 앱의 코드는 사용자 권한으로 실행되어 PersonalClaw 파일을 읽을 수 있습니다. 안내에 따르면 권한은 앱의 토큰을 제한할 뿐 코드를 제한하지 않습니다.",
          "**서명되지 않은 데스크톱 빌드:** 실험적인 macOS dmg는 임시 서명만 되어 공증되지 않았고, Linux AppImage와 deb는 서명이 없습니다.",
          "**네트워크:** 개발사는 분석 데이터를 보내지 않는다고 하지만 기본적으로 GitHub에서 새 버전을 확인합니다. `updates.check_enabled`로 끌 수 있습니다([README](https://github.com/PersonalClaw/PersonalClaw))."
        ]
      },
      overview: {
        id: "what-is-personalclaw",
        title: "PersonalClaw란",
        content: [
          "**PersonalClaw는 localhost 10000번 포트에 웹 대시보드를 여는 단일 게이트웨이 프로세스입니다.** 도구 승인이 있는 다중 채팅, 목표 루프, 계층형 메모리, 지식 베이스, 스킬, 예약 및 트리거 자동화, 양방향 MCP를 제공합니다.",
          "모델 제공업체, 웹 검색, 음성, 채팅 채널은 제거할 수 있는 앱입니다. 패키지에는 Ollama 연결 기능이 있고 작은 SmolLM2 모델(138 MiB)을 내려받을 수 있지만 개발사는 최소한의 수단으로 설명합니다. 검색 제공업체는 포함되지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**권장 설치는 uv 명령 한 줄이며 이후 `personalclaw setup`과 `personalclaw gateway`를 실행합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS",
            "내용": "`uv tool install --python 3.13 personalclaw`, Homebrew 또는 실험적 dmg, Intel은 최선 노력 수준"
          },
          {
            "항목": "Linux",
            "내용": "`uv tool install --python 3.13 personalclaw`, Docker, Nix, AppImage 또는 deb"
          },
          {
            "항목": "Windows",
            "내용": "WSL2 또는 Docker Desktop만 지원, 네이티브 버전 없음"
          },
          {
            "항목": "휴대전화",
            "내용": "브라우저 앱(PWA), GitHub의 Android APK(Google Play 미등록)"
          },
          {
            "항목": "가격",
            "내용": "무료, 모델 제공업체 요금은 별도일 수 있음"
          },
          {
            "항목": "공식 사이트",
            "내용": "[personalclaw.dev](https://personalclaw.dev)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/PersonalClaw/PersonalClaw)"
          }
        ],
        note: "최신 버전은 2026년 12월 25일에 공개된 v0.4.7입니다. 권장 경로는 터미널이 필요하며 Python 3.13이 없으면 uv가 내려받습니다."
      },
      setup: {
        id: "setup",
        title: "PersonalClaw 설정 방법",
        content: [
          "**순서는 [시작 안내](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/getting-started.md)를 따릅니다.**"
        ],
        numberedItems: [
          "[uv](https://docs.astral.sh/uv/)를 설치한 뒤 `uv tool install --python 3.13 personalclaw`를 실행합니다.",
          "`personalclaw setup`, 이어서 `personalclaw gateway`를 실행하면 `http://localhost:10000`에서 대시보드가 열립니다.",
          "로그인을 요구하면 다른 터미널에서 `personalclaw token`을 실행해 링크를 엽니다.",
          "Store에서 모델 제공 앱을 설치하고 API 키를 넣거나 Ollama를 연결한 뒤 Settings, Models & Providers에서 채팅 모델을 지정합니다.",
          "Settings, Security, Guardrails에서 지출 한도를 정하고 제공업체에도 한도를 둡니다.",
          "`personalclaw doctor`로 결과를 확인합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "macOS 또는 Linux. Windows에서는 WSL2나 Docker Desktop을 사용합니다.",
          "Python 3.12 또는 3.13. 3.13이 없으면 uv가 내려받습니다.",
          "선택 사항인 소형 모델은 138 MiB를 한 번 내려받으며 CPU에서 동작합니다. 더 큰 로컬 모델의 메모리 요구량은 Ollama 구성에 달려 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**Ollama를 쓰면 API 키 없이 채팅할 수 있습니다.** 설정 과정이 `localhost:11434`를 찾습니다. Ollama는 직접 설치합니다.",
          "내려받는 SmolLM2는 최소한의 대체 수단으로, 도구도 없고 기억이나 스킬도 보지 못합니다.",
          "지식 베이스의 벡터 검색에는 임베딩 앱이 필요합니다. 키워드 검색은 필요 없습니다."
        ]
      },
      features: {
        id: "how-it-works",
        title: "작동 방식",
        content: [
          "**모델을 연결하면 에이전트가 승인 설정에 따라 작업합니다.**"
        ],
        items: [
          "**승인.** 동의가 필요한 도구는 채팅과 받은 편지함에서 대기합니다.",
          "**메모리.** 의미, 일화, 절차 메모리를 갖추고 Obsidian 호환 보관함을 선택할 수 있습니다.",
          "**지식 베이스.** 키워드 검색은 항상 동작하며 벡터 검색에는 임베딩 앱이 필요합니다.",
          "**계정.** 1인용 설계여서 팀 계정과 호스팅 서비스가 없습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**목표 루프.** 목표를 주면 계획을 세워 주기적으로 작업하며 언제든 일시 정지하거나 멈출 수 있습니다.",
          "**아침 예약 작업.** cron 트리거로 반복 작업을 실행하고, 실패한 실행은 받은 편지함에 도착합니다.",
          "**휴대전화에서.** 대시보드를 웹 앱으로 열거나 Telegram, Slack, Discord, 이메일을 연결합니다.",
          "**편집기에서.** 코딩 도우미에서 읽기 전용 MCP 도구를 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**한도가 채팅 창에도 적용된다고 생각.** 안내에 따르면 무인 실행만 측정하며 기본은 무제한입니다.",
          "**스냅샷 없이 업데이트.** 1.0 이전에는 자동 데이터 이전이 없습니다. 먼저 `personalclaw snapshot`을 실행하십시오.",
          "**웹 검색이 바로 된다고 기대.** 검색 제공자는 포함되어 있지 않습니다.",
          "**Python 3.14 사용.** 지원되지 않습니다. Python 3.13으로 설치하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "여러 메신저 채널에 연결되는 에이전트입니다."
          },
          {
            "앱": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "macOS, Linux, Windows",
            "라이선스": "MIT",
            "주요 차이": "경험을 바탕으로 스킬을 직접 작성하는 개인 에이전트입니다."
          },
          {
            "앱": "[Row-Bot](/ko/power-local-llm/row-bot-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "메모리, 워크플로, 승인 기능을 갖춘 데스크톱 비서입니다."
          },
          {
            "앱": "[OpenHuman](/ko/power-local-llm/openhuman-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "GPL-3.0",
            "주요 차이": "앱 연동이 많은 데스크톱 에이전트입니다."
          }
        ],
        note: "각 프로젝트의 현재 라이선스와 지원 플랫폼을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "완전히 오프라인으로 쓸 수 있습니까?",
            a: "자신의 Ollama와 내려받은 모델이 있으면 실제 작업도 가능합니다. 없으면 작은 다운로드 모델로 대화만 할 수 있습니다."
          },
          {
            q: "채널로 쓸 수 있는 채팅 앱은 무엇입니까?",
            a: "Slack, Telegram, Discord, 이메일이며 각각 스토어의 앱입니다."
          },
          {
            q: "금액 한도가 청구액과 같습니까?",
            a: "아닙니다. 안내에 따르면 보고된 사용량과 가격표로 추정하며 제공업체의 청구서는 볼 수 없습니다."
          },
          {
            q: "누가 개발합니까?",
            a: "설계를 이끌며 여러 AI 에이전트를 지휘한다고 밝힌 창립자입니다. 확인한 페이지에는 회사명과 국가가 없습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "직접 점검할 수 있는 자체 호스팅 에이전트를 원하고 호환성이 깨지는 업데이트를 감수할 기술 사용자에게 맞습니다. WSL2나 Docker 없는 Windows, 팀 사용, 중요한 데이터의 유일한 보관처로는 맞지 않습니다. 첫 무인 실행 전에 지출 한도를 설정하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[PersonalClaw 공식 사이트](https://personalclaw.dev): 기능과 다운로드, 2026년 12월 25일 확인.",
          "[README](https://github.com/PersonalClaw/PersonalClaw): 설치, 개인정보, 1.0 이전 안내.",
          "[PersonalClaw가 맞지 않는 경우](https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md): 지출 한도, 앱, 플랫폼.",
          "[릴리스 v0.4.7](https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7): 2026년 12월 25일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 여러 메신저 채널에 연결되는 에이전트입니다.",
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 경험을 바탕으로 스킬을 직접 작성하는 개인 에이전트입니다.",
          "[Row-Bot 리뷰](/ko/power-local-llm/row-bot-review) — 메모리, 워크플로, 승인 기능을 갖춘 데스크톱 비서입니다.",
          "[OpenHuman 리뷰](/ko/power-local-llm/openhuman-review) — 앱 연동이 많은 데스크톱 에이전트입니다.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  }
}
