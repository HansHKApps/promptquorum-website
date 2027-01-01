// CodeBurn Review
// Slug: codeburn-review
// Sources (read 2026-12-25, no hands-on testing): github.com/getagentseal/codeburn (README, SECURITY.md, docs/configuration.md, releases, issues).
// codeburn.app pages were not fetched because its robots.txt lists ClaudeBot under Disallow. Fact file: docs/name-search-facts/codeburn.md.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://codeburn.app/",
    nugget: {
      angle: "per-session AI coding cost from local files",
      fact: "Per the README, CodeBurn reads the session files on disk and shows cost by tool, model, project, task and branch, with no account, API key or proxy, free under MIT.",
      sourceUrl: "https://github.com/getagentseal/codeburn#readme",
      readDate: "2027-01-01"
    },
    title: "CodeBurn Review: Track AI Coding Costs Without a Proxy",
    seoTitle: "CodeBurn Review: Track AI Coding Costs Without a Proxy",
    intro: "CodeBurn is a tool from AgentSeal that reads the session files your AI coding tools already write and shows token use and estimated cost. It comes as a command line, a desktop app and a menu bar or tray app for Mac, Windows and Linux. This review is based on the project’s repository and release notes. Version 0.10.1 was released on 27 December 2026.",
    metaDescription: "CodeBurn review: see AI coding costs by project, model and branch from local session files. Free, no proxy; setup, local models, telemetry and limits.",
    twitterDescription: "CodeBurn review: see AI coding costs by project, model and branch from local session files. Free, no proxy; setup, local models, telemetry and limits.",
    audience: "Developers who use AI coding tools and want to know where tokens and money go, without routing traffic through a proxy.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn review",
    targetKeywords: [
      "CodeBurn review",
      "codeburn token tracker",
      "codeburn telemetry",
      "claude code cost tracker",
      "ai coding cost monitor local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn shows what every AI coding session cost, split by project, model, task and branch, from files already on your computer.** **It is free under the MIT license, needs no account or API key, and does not sit between you and your agent.**",
    quickAnswerTop: {
      en: {
        question: "Does CodeBurn send my code anywhere?",
        answer: "No, according to the project. CodeBurn prices your sessions from files on your computer with no account or proxy, and prompts, code, file names and project names are never sent. The desktop, menu bar and tray apps send anonymous usage reports unless you turn them off; the command line sends none.",
        bullets: [
          "Free under the MIT license, with no account or API key.",
          "Not a proxy: your agent keeps talking to its provider directly.",
          "The command line needs Node.js 22.15 or later."
        ],
        updatedDate: "2027-01-01"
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
        label: "What Is CodeBurn?",
        anchor: "what-is-codeburn"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up CodeBurn",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "hardware"
      },
      {
        label: "What It Does",
        anchor: "key-features"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "CodeBurn is a local cost and token tracker that turns the session logs of AI coding tools into spending reports."
          },
          {
            type: "plain-terms",
            text: "Your coding assistants keep logs; CodeBurn reads them and tells you what you spent and on what."
          }
        ],
        items: [
          "Version 0.10.1 was released on 27 December 2026; the repository was updated on 1 January 2027.",
          "Coverage: about 40 tools, including Claude Code, Codex, Gemini CLI and OpenCode.",
          "Local models can be counted as savings against a paid model you pick.",
          "Maker: AgentSeal, an open-source project."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project's repository and release notes. PromptQuorum has not run CodeBurn or checked its figures against a bill."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Telemetry.** The desktop app and macOS menu bar start with it on; the Windows tray asks once. The report includes the names of models, tools, skills and MCP servers you use, with bucketed counts. Turn it off under Settings, Privacy & data.",
          "**Costs are estimates.** The project says the dollar figures use published API prices and are not an invoice; a model without a known price shows as unpriced.",
          "**Other network calls.** Model prices from LiteLLM, exchange rates if you pick another currency, plan limits from providers you are signed in to, and for the Grok Build (formerly Cursor) desktop app a usage export from cursor.com. With telemetry on, the desktop app and menu bar also check for maker messages.",
          "**Installers.** The project says the Mac builds are signed and notarized. Its Windows .msi tray preview is unsigned, so it recommends the Microsoft Store.",
          "**Old sessions.** Daily totals are kept, but per-session detail disappears when a tool deletes its transcripts."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "What Is CodeBurn?",
        content: [
          "**CodeBurn is a reporting layer over the logs that AI coding tools write.** It prices each token, breaks spend down by tool, model, project and task, lists likely waste with `codeburn optimize` and can set spending caps for Claude Code with an opt-in guard."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**CodeBurn is a free download or a one-line npm install.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Command line",
            "How to get it": "`npx codeburn`, or `npm install -g codeburn`, or `brew install codeburn` (Node.js 22.15+)"
          },
          {
            Option: "Mac",
            "How to get it": "Desktop app for Apple silicon or Intel from [the releases page](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Windows",
            "How to get it": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recommended) or a direct installer"
          },
          {
            Option: "Linux",
            "How to get it": ".deb, .rpm or AppImage from [the releases page](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Website",
            "How to get it": "[codeburn.app](https://codeburn.app/)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            Option: "Privacy",
            "How to get it": "[Privacy page](https://codeburn.app/docs/privacy) named in the README"
          }
        ],
        note: "The project states there is no paid tier."
      },
      setup: {
        id: "setup",
        title: "How to Set Up CodeBurn",
        numberedItems: [
          "Install Node.js 22.15 or later for the command line.",
          "Run `npx codeburn`, or install it with `npm install -g codeburn`.",
          "For a window instead of a terminal, install the desktop app from the releases page or the Microsoft Store.",
          "Turn telemetry off under Settings, Privacy & data, if you do not want usage reports.",
          "Tell it which subscription you pay for, for example `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware and System Requirements",
        columns: [
          "Part",
          "What the project states"
        ],
        rows: [
          {
            Part: "Command line",
            "What the project states": "Node.js 22.15 or later"
          },
          {
            Part: "Desktop app",
            "What the project states": "Mac (Apple silicon and Intel), Windows and Linux builds"
          },
          {
            Part: "GPU or model",
            "What the project states": "None needed; CodeBurn runs no AI model"
          },
          {
            Part: "Minimum RAM or disk",
            "What the project states": "Not stated in the sources read"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**What the project describes.**"
        ],
        items: [
          "**Breakdowns.** Cost by tool, model, project and task, and a report of spend per pull request.",
          "**Plan tracking.** Shows how much of a subscription you have used and whether the month is on pace to run past it.",
          "**Local models.** `codeburn model-savings` records a free local model at zero cost and shows what the same tokens would have cost on a paid baseline.",
          "**MCP server.** Lets your agent ask where its tokens went, running locally over stdio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**A local model can be counted as a saving.** `codeburn model-savings \"llama3.1:8b\" gpt-4o` keeps the local calls at zero cost and shows what the same tokens would have cost on the paid model you name. This works only for sessions that a supported coding tool has logged."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Find waste.** `codeburn optimize` lists what costs tokens without earning them, such as unused MCP servers.",
          "**Watch a limit.** `codeburn quota` shows how full your plan window is.",
          "**Cap a session.** `codeburn guard install` adds opt-in Claude Code hooks that warn a session and then stop it at spending limits you can change.",
          "**Ask your agent.** `claude mcp add codeburn -- npx -y codeburn mcp` registers a local MCP server.",
          "**Open it in a browser.** `codeburn web` shows the same numbers."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**CodeBurn reads files already on your disk; the project says there is no account and no proxy.** The command line sends no telemetry.",
          "The app telemetry is described field by field in the README. The project says it never collects prompts, code, file or project names, exact amounts or API keys, and that the only identifier is a random ID created on your machine. It does include your country."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the project’s statements. It suggests checking what leaves your computer with a network monitor."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Reading dollars as a bill.** On a subscription they are what the tokens would cost at API rates.",
          "**Overlooking zero-cost rows.** A model with no price shows as unpriced; `codeburn models --unpriced` lists them.",
          "**Expecting old session detail.** Daily totals stay, but per-session rows go when a tool deletes its transcripts.",
          "**Relying on tiered prices.** An open [issue](https://github.com/getagentseal/codeburn/issues/2015) reports that models with several price tiers are priced at the first tier."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[claude-devtools](/power-local-llm/claude-devtools-review)",
            Platforms: "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free / MIT",
            "Key difference": "Reads Claude Code logs only, with tool calls and subagent trees"
          },
          {
            App: "[Mission Control](/power-local-llm/mission-control-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted dashboard that also dispatches agent tasks"
          },
          {
            App: "[Torrix](/power-local-llm/torrix-review)",
            Platforms: "Mac, Windows, Linux, self-hosted",
            "Price / license": "Freemium / source-available",
            "Key difference": "Records model and tool calls of your own agents, with spend caps"
          }
        ],
        note: "Pick CodeBurn for a quick view across many coding tools; pick another if you need traces of your own application."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is CodeBurn affiliated with CodeBurn Bt. or codeburn.hu?",
            a: "No. The project states it is an AgentSeal open-source project with no affiliation to either."
          },
          {
            q: "Can I combine a laptop and a desktop?",
            a: "Yes, on the same local network: the project describes PIN pairing with `codeburn share --pair`."
          },
          {
            q: "Does Claude Code deleting old sessions erase my history?",
            a: "Daily cost and token totals are kept locally, according to the project; session-level detail is lost with the transcripts."
          },
          {
            q: "Are there known pricing gaps?",
            a: "An issue in the tracker, open when we checked, says models with several price tiers are priced at the first tier."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CodeBurn suits developers who want a free, local view of AI coding spend across several tools. Treat the numbers as estimates, and switch telemetry off in the apps or use only the command line if you do not want usage reports sent."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub repository](https://github.com/getagentseal/codeburn): README, telemetry table, license and network calls.",
          "[Releases](https://github.com/getagentseal/codeburn/releases): versions and installers.",
          "[Configuration guide](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): local models and price overrides.",
          "[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): tiered pricing report.",
          "[Release 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) and [README](https://github.com/getagentseal/codeburn#readme), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[claude-devtools Review](/power-local-llm/claude-devtools-review): Claude Code log viewer.",
          "[Mission Control Review](/power-local-llm/mission-control-review): agent control panel with spend tracking.",
          "[Torrix Review](/power-local-llm/torrix-review): self-hosted call records and spend caps.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "CodeBurn Review: Track AI Coding Costs Without a Proxy",
      description: "CodeBurn review: see AI coding costs by project, model and branch from local session files. Free, no proxy; setup, local models, telemetry and limits.",
      url: "https://www.promptquorum.com/power-local-llm/codeburn-review",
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
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers tracking AI coding token costs"
      },
      about: [
        {
          "@type": "Thing",
          name: "CodeBurn"
        },
        {
          "@type": "Thing",
          name: "AI coding cost tracking"
        },
        {
          "@type": "Thing",
          name: "Token usage"
        },
        {
          "@type": "Thing",
          name: "AgentSeal"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/codeburn-review"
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
          name: "CodeBurn Review",
          item: "https://www.promptquorum.com/power-local-llm/codeburn-review"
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
    title: "CodeBurn Rezension: Was Ihr KI-Coding wirklich kostet",
    seoTitle: "CodeBurn Rezension: Was Ihr KI-Coding wirklich kostet",
    intro: "CodeBurn ist ein Werkzeug von AgentSeal, das die Sitzungsdateien Ihrer KI-Coding-Tools liest und Token und geschätzte Kosten anzeigt. Es gibt eine Kommandozeile, eine Desktop-App sowie eine Menüleisten- oder Tray-App für Mac, Windows und Linux. Diese Rezension stützt sich auf das Repository und die Release Notes. Version 0.10.1 erschien am 27. Dezember 2026.",
    metaDescription: "CodeBurn Rezension: KI-Coding-Kosten nach Projekt, Modell und Branch aus lokalen Dateien. Kostenlos, ohne Proxy; Einrichtung, Telemetrie und Grenzen.",
    twitterDescription: "CodeBurn Rezension: KI-Coding-Kosten nach Projekt, Modell und Branch aus lokalen Dateien. Kostenlos, ohne Proxy; Einrichtung, Telemetrie und Grenzen.",
    audience: "Für Entwicklerinnen und Entwickler, die wissen wollen, wohin Token und Geld fließen, ohne den Datenverkehr über einen Proxy zu leiten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn Test",
    targetKeywords: [
      "CodeBurn Test",
      "codeburn token tracker",
      "codeburn telemetrie",
      "claude code kosten tracker",
      "ki coding kosten überwachen lokal"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn zeigt aus Dateien auf Ihrem Rechner, was jede KI-Coding-Sitzung kostet, nach Projekt, Modell, Aufgabe und Branch.** **Es ist unter der MIT-Lizenz kostenlos, braucht weder Konto noch API-Schlüssel und sitzt nicht zwischen Ihnen und Ihrem Agenten.**",
    quickAnswerTop: {
      de: {
        question: "Sendet CodeBurn meinen Code irgendwohin?",
        answer: "Laut Projekt nein. CodeBurn bepreist Ihre Sitzungen aus Dateien auf Ihrem Rechner, ohne Konto und Proxy; Prompts, Code, Datei- und Projektnamen werden nie gesendet. Desktop-, Menüleisten- und Tray-App senden anonyme Nutzungsberichte, solange Sie diese nicht abschalten; die Kommandozeile sendet nichts.",
        bullets: [
          "Kostenlos unter MIT-Lizenz, ohne Konto und ohne API-Schlüssel.",
          "Kein Proxy: Ihr Agent spricht weiter direkt mit seinem Anbieter.",
          "Die Kommandozeile braucht Node.js 22.15 oder neuer."
        ],
        updatedDate: "2027-01-01"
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
        label: "Was ist CodeBurn?",
        anchor: "what-is-codeburn"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "CodeBurn einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Systemvoraussetzungen",
        anchor: "hardware"
      },
      {
        label: "Was die App kann",
        anchor: "key-features"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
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
            text: "CodeBurn ist ein lokaler Kosten- und Token-Tracker, der die Sitzungsprotokolle von KI-Coding-Tools in Ausgabenberichte verwandelt."
          },
          {
            type: "plain-terms",
            text: "Ihre Coding-Assistenten führen Protokoll; CodeBurn liest es und sagt, was Sie wofür ausgegeben haben."
          }
        ],
        items: [
          "Version 0.10.1 erschien am 27. Dezember 2026; das Repository wurde am 1. Januar 2027 aktualisiert.",
          "Abdeckung: rund 40 Tools, darunter Claude Code, Codex, Gemini CLI und OpenCode.",
          "Lokale Modelle lassen sich als Ersparnis gegenüber einem kostenpflichtigen Modell Ihrer Wahl zählen.",
          "Hersteller: AgentSeal, ein Open-Source-Projekt."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository und Versionshinweise. PromptQuorum hat CodeBurn nicht ausgeführt und die Zahlen nicht mit einer Rechnung verglichen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Telemetrie.** In Desktop-App und macOS-Menüleiste ist sie von Anfang an aktiv; die Windows-Tray-App fragt einmal. Der Bericht enthält die Namen der genutzten Modelle, Tools, Skills und MCP-Server mit gerundeten Mengenbereichen. Abschalten unter Settings, Privacy & data.",
          "**Kosten sind Schätzungen.** Laut Projekt beruhen die Dollarbeträge auf veröffentlichten API-Preisen und sind keine Rechnung; Modelle ohne bekannten Preis erscheinen als unbepreist.",
          "**Weitere Netzwerkzugriffe.** Modellpreise von LiteLLM, Wechselkurse bei anderer Währung, Kontingente bei Anbietern, bei denen Sie angemeldet sind, und für die Desktop-App Grok Build (früher Cursor) ein Nutzungsexport von cursor.com. Bei aktiver Telemetrie fragen Desktop- und Menüleisten-App auch nach Herstellermeldungen.",
          "**Installer.** Laut Projekt sind die Mac-Builds signiert und notarisiert. Die .msi-Vorschau der Windows-Tray-App ist unsigniert; empfohlen wird der Microsoft Store.",
          "**Alte Sitzungen.** Tagessummen bleiben erhalten, Details einzelner Sitzungen gehen verloren, wenn ein Tool seine Protokolle löscht."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "Was ist CodeBurn?",
        content: [
          "**CodeBurn ist eine Auswertungsschicht über den Protokollen von KI-Coding-Tools.** Es bepreist jedes Token, schlüsselt Ausgaben nach Tool, Modell, Projekt und Aufgabe auf, listet mit `codeburn optimize` mögliche Verschwendung und kann für Claude Code optional Ausgabenlimits setzen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**CodeBurn ist kostenlos, als Download oder mit einem npm-Befehl.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Kommandozeile",
            Bezug: "`npx codeburn`, `npm install -g codeburn` oder `brew install codeburn` (Node.js 22.15+)"
          },
          {
            Option: "Mac",
            Bezug: "Desktop-App für Apple Silicon oder Intel von der [Release-Seite](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Windows",
            Bezug: "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (empfohlen) oder direkter Installer"
          },
          {
            Option: "Linux",
            Bezug: ".deb, .rpm oder AppImage von der [Release-Seite](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Website",
            Bezug: "[codeburn.app](https://codeburn.app/)"
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            Option: "Datenschutz",
            Bezug: "[Datenschutzseite](https://codeburn.app/docs/privacy), auf die die README verweist"
          }
        ],
        note: "Laut Projekt gibt es keine kostenpflichtige Stufe."
      },
      setup: {
        id: "setup",
        title: "CodeBurn einrichten",
        numberedItems: [
          "Für die Kommandozeile Node.js 22.15 oder neuer installieren.",
          "`npx codeburn` ausführen oder mit `npm install -g codeburn` installieren.",
          "Für ein Fenster statt Terminal die Desktop-App von der Release-Seite oder aus dem Microsoft Store installieren.",
          "Wer keine Nutzungsberichte möchte, schaltet die Telemetrie unter Settings, Privacy & data ab.",
          "Das bezahlte Abo angeben, etwa mit `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware und Systemvoraussetzungen",
        columns: [
          "Teil",
          "Angabe des Projekts"
        ],
        rows: [
          {
            Teil: "Kommandozeile",
            "Angabe des Projekts": "Node.js 22.15 oder neuer"
          },
          {
            Teil: "Desktop-App",
            "Angabe des Projekts": "Builds für Mac (Apple Silicon und Intel), Windows und Linux"
          },
          {
            Teil: "GPU oder Modell",
            "Angabe des Projekts": "Nicht nötig; CodeBurn führt kein KI-Modell aus"
          },
          {
            Teil: "Mindest-RAM oder Speicher",
            "Angabe des Projekts": "In den gelesenen Quellen nicht genannt"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        content: [
          "**Laut Projekt.**"
        ],
        items: [
          "**Aufschlüsselung.** Kosten nach Tool, Modell, Projekt und Aufgabe sowie Ausgaben je Pull Request.",
          "**Abo-Kontrolle.** Zeigt, wie viel eines Abonnements verbraucht ist und ob der Monat darüber hinauszulaufen droht.",
          "**Lokale Modelle.** `codeburn model-savings` führt ein kostenloses lokales Modell ohne Kosten und zeigt, was dieselben Token auf einem kostenpflichtigen Vergleichsmodell gekostet hätten.",
          "**MCP-Server.** Ihr Agent kann lokal über stdio abfragen, wohin seine Token geflossen sind."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**Ein lokales Modell lässt sich als Ersparnis zählen.** `codeburn model-savings \"llama3.1:8b\" gpt-4o` belässt die lokalen Aufrufe bei 0 und zeigt, was dieselben Token beim genannten kostenpflichtigen Modell gekostet hätten. Das gilt nur für Sitzungen, die ein unterstütztes Coding-Tool protokolliert hat."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Verschwendung finden.** `codeburn optimize` listet auf, was Token kostet, ohne etwas zu bringen, etwa ungenutzte MCP-Server.",
          "**Kontingent im Blick.** `codeburn quota` zeigt, wie voll Ihr Abo-Fenster ist.",
          "**Sitzung begrenzen.** `codeburn guard install` richtet optionale Claude-Code-Hooks ein, die eine Sitzung bei einstellbaren Ausgabengrenzen erst warnen und dann stoppen.",
          "**Den Agenten fragen.** `claude mcp add codeburn -- npx -y codeburn mcp` registriert einen lokalen MCP-Server.",
          "**Im Browser öffnen.** `codeburn web` zeigt dieselben Zahlen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**CodeBurn liest Dateien auf Ihrer Festplatte; laut Projekt gibt es weder Konto noch Proxy.** Die Kommandozeile sendet keine Telemetrie.",
          "Die Telemetrie der Apps ist in der README Feld für Feld beschrieben. Demnach werden nie Prompts, Code, Datei- oder Projektnamen, genaue Beträge oder API-Schlüssel erfasst, und die einzige Kennung ist eine auf Ihrem Rechner erzeugte Zufalls-ID. Ihr Land wird mitgesendet."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Projekts. Es empfiehlt, den Datenverkehr mit einem Netzwerkmonitor zu prüfen."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Beträge als Rechnung lesen.** Bei einem Abo ist es, was die Token zu API-Preisen kosten würden.",
          "**Nullzeilen übersehen.** Modelle ohne Preis erscheinen als unbepreist; `codeburn models --unpriced` listet sie.",
          "**Alte Sitzungsdetails erwarten.** Tagessummen bleiben, einzelne Sitzungen verschwinden, wenn ein Tool seine Protokolle löscht.",
          "**Auf gestaffelte Preise vertrauen.** Ein offenes [Issue](https://github.com/getagentseal/codeburn/issues/2015) meldet, dass Modelle mit mehreren Preisstufen zur ersten Stufe berechnet werden."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[claude-devtools](/de/power-local-llm/claude-devtools-review)",
            Plattformen: "Mac, Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Liest nur Claude-Code-Protokolle, mit Tool-Aufrufen und Subagenten-Bäumen"
          },
          {
            App: "[Mission Control](/de/power-local-llm/mission-control-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Selbst gehostetes Dashboard, das auch Agentenaufgaben verteilt"
          },
          {
            App: "[Torrix](/de/power-local-llm/torrix-review)",
            Plattformen: "Mac, Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Freemium / quelloffen einsehbar",
            "Wichtigster Unterschied": "Protokolliert Aufrufe eigener Agenten, mit Ausgabenlimits"
          }
        ],
        note: "CodeBurn für den schnellen Überblick über viele Coding-Tools; wer Traces der eigenen Anwendung braucht, wählt anders."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Gehört CodeBurn zu CodeBurn Bt. oder codeburn.hu?",
            a: "Nein. Laut Projekt ist es ein Open-Source-Projekt von AgentSeal ohne Verbindung zu beiden."
          },
          {
            q: "Kann ich Laptop und Desktop zusammenführen?",
            a: "Ja, im selben lokalen Netz: Das Projekt beschreibt die Kopplung per PIN mit `codeburn share --pair`."
          },
          {
            q: "Verschwindet meine Historie, wenn Claude Code alte Sitzungen löscht?",
            a: "Laut Projekt bleiben tägliche Kosten- und Token-Summen lokal erhalten; die Sitzungsdetails gehen mit den Protokollen verloren."
          },
          {
            q: "Gibt es bekannte Lücken bei den Preisen?",
            a: "Ein bei unserer Prüfung offenes Issue berichtet, dass Modelle mit mehreren Preisstufen zur ersten Stufe berechnet werden."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "CodeBurn passt zu Entwicklern, die kostenlos und lokal sehen wollen, was KI-Coding über mehrere Tools kostet. Behandeln Sie die Werte als Schätzung und schalten Sie die Telemetrie in den Apps ab oder nutzen Sie nur die Kommandozeile, wenn keine Nutzungsberichte gesendet werden sollen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub-Repository](https://github.com/getagentseal/codeburn): README, Telemetrie-Tabelle, Lizenz und Netzwerkzugriffe.",
          "[Releases](https://github.com/getagentseal/codeburn/releases): Versionen und Installer.",
          "[Konfigurationsanleitung](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): lokale Modelle und Preisüberschreibungen.",
          "[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): Meldung zu gestaffelten Preisen.",
          "[Release 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) und [README](https://github.com/getagentseal/codeburn#readme), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[claude-devtools im Test](/de/power-local-llm/claude-devtools-review): Protokoll-Betrachter für Claude Code.",
          "[Mission Control im Test](/de/power-local-llm/mission-control-review): Agenten-Zentrale mit Kostenübersicht.",
          "[Torrix im Test](/de/power-local-llm/torrix-review): selbst gehostete Aufrufprotokolle und Ausgabenlimits.",
          "[Verzeichnis lokaler KI-Software](/de/directory): weitere lokale KI-Werkzeuge."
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
    title: "Avis CodeBurn : suivre le coût du code IA sans proxy",
    seoTitle: "Avis CodeBurn : suivre le coût du code IA sans proxy",
    intro: "CodeBurn est un outil d’AgentSeal qui lit les fichiers de session de vos outils de code IA et affiche les tokens et le coût estimé. Il existe en ligne de commande, en appli de bureau et en appli de barre de menus ou de zone de notification pour Mac, Windows et Linux. Cet avis s’appuie sur le dépôt et les notes de version. La version 0.10.1 est sortie le 27 décembre 2026.",
    metaDescription: "Avis CodeBurn : coûts du code IA par projet, modèle et branche à partir des sessions locales. Gratuit, sans proxy ; installation, télémétrie, limites.",
    twitterDescription: "Avis CodeBurn : coûts du code IA par projet, modèle et branche à partir des sessions locales. Gratuit, sans proxy ; installation, télémétrie, limites.",
    audience: "Pour les développeurs qui veulent savoir où partent tokens et argent sans faire passer leur trafic par un proxy.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn avis",
    targetKeywords: [
      "CodeBurn avis",
      "codeburn suivi des tokens",
      "codeburn télémétrie",
      "coût claude code",
      "suivi des dépenses de code ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn montre, à partir de fichiers déjà présents sur votre ordinateur, ce qu’a coûté chaque session de code IA, par projet, modèle, tâche et branche.** **Gratuit sous licence MIT, il ne demande ni compte ni clé d’API et ne s’intercale pas entre vous et votre agent.**",
    quickAnswerTop: {
      fr: {
        question: "CodeBurn envoie-t-il mon code quelque part ?",
        answer: "Non, selon le projet. CodeBurn chiffre vos sessions à partir de fichiers sur votre ordinateur, sans compte ni proxy, et les prompts, le code, les noms de fichiers et de projets ne sont jamais envoyés. Les applis de bureau, de barre de menus et de notification envoient des rapports anonymes tant que vous ne les désactivez pas ; la ligne de commande n’en envoie aucun.",
        bullets: [
          "Gratuit sous licence MIT, sans compte ni clé d'API.",
          "Pas de proxy : votre agent parle toujours directement à son fournisseur.",
          "La ligne de commande demande Node.js 22.15 ou plus."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que CodeBurn ?",
        anchor: "what-is-codeburn"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer CodeBurn",
        anchor: "setup"
      },
      {
        label: "Matériel et configuration requise",
        anchor: "hardware"
      },
      {
        label: "Ce que fait l'application",
        anchor: "key-features"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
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
            text: "CodeBurn est un suivi local des coûts et des tokens qui transforme les journaux des outils de code IA en rapports de dépenses."
          },
          {
            type: "plain-terms",
            text: "Vos assistants de code tiennent un journal ; CodeBurn le lit et vous dit ce que vous avez dépensé et pour quoi."
          }
        ],
        items: [
          "La version 0.10.1 date du 27 décembre 2026 ; le dépôt a été mis à jour le 1er janvier 2027.",
          "Couverture : environ 40 outils, dont Claude Code, Codex, Gemini CLI et OpenCode.",
          "Les modèles locaux peuvent être comptés comme des économies face à un modèle payant de votre choix.",
          "Éditeur : AgentSeal, projet open source."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le dépôt et les notes de version. PromptQuorum n'a pas exécuté CodeBurn ni comparé ses chiffres à une facture."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        items: [
          "**Télémétrie.** L'application de bureau et la barre de menus macOS démarrent avec elle activée ; l'application Windows pose la question une fois. Le rapport contient les noms des modèles, outils, skills et serveurs MCP utilisés, avec des volumes par tranches. Désactivation dans Settings, Privacy & data.",
          "**Coûts estimés.** Selon le projet, les montants en dollars reposent sur les tarifs publics des API et ne constituent pas une facture ; un modèle sans tarif connu apparaît sans prix.",
          "**Autres appels réseau.** Tarifs des modèles depuis LiteLLM, taux de change si vous choisissez une autre devise, quotas auprès des fournisseurs où vous êtes connecté et, pour l’appli Grok Build (anciennement Cursor), un export d’usage depuis cursor.com. Télémétrie active, l’appli de bureau et la barre de menus demandent aussi les messages de l’éditeur.",
          "**Installateurs.** Selon le projet, les versions Mac sont signées et notariées. L'aperçu .msi de l'application Windows n'est pas signé ; le Microsoft Store est recommandé.",
          "**Anciennes sessions.** Les totaux quotidiens restent, mais le détail par session disparaît quand un outil efface ses transcriptions."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "Qu'est-ce que CodeBurn ?",
        content: [
          "**CodeBurn est une couche de rapports posée sur les journaux des outils de code IA.** Il chiffre chaque token, répartit la dépense par outil, modèle, projet et tâche, signale les gaspillages probables avec `codeburn optimize` et peut, en option, plafonner la dépense de Claude Code."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**CodeBurn est gratuit, en téléchargement ou avec une commande npm.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Ligne de commande",
            "Comment l'obtenir": "`npx codeburn`, `npm install -g codeburn` ou `brew install codeburn` (Node.js 22.15+)"
          },
          {
            Option: "Mac",
            "Comment l'obtenir": "Application de bureau Apple Silicon ou Intel depuis la [page des versions](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Windows",
            "Comment l'obtenir": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recommandé) ou installateur direct"
          },
          {
            Option: "Linux",
            "Comment l'obtenir": ".deb, .rpm ou AppImage depuis la [page des versions](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[codeburn.app](https://codeburn.app/)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[Page de confidentialité](https://codeburn.app/docs/privacy) citée dans le README"
          }
        ],
        note: "Le projet indique qu'il n'existe aucune offre payante."
      },
      setup: {
        id: "setup",
        title: "Installer CodeBurn",
        numberedItems: [
          "Installer Node.js 22.15 ou plus pour la ligne de commande.",
          "Lancer `npx codeburn`, ou installer avec `npm install -g codeburn`.",
          "Pour une fenêtre plutôt qu’un terminal, installer l’appli de bureau depuis la page des versions ou le Microsoft Store.",
          "Désactiver la télémétrie dans Settings, Privacy & data, si vous ne voulez pas de rapports.",
          "Indiquer votre abonnement, par exemple `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Matériel et configuration requise",
        columns: [
          "Élément",
          "Ce qu’indique le projet"
        ],
        rows: [
          {
            "Élément": "Ligne de commande",
            "Ce qu’indique le projet": "Node.js 22.15 ou plus"
          },
          {
            "Élément": "Appli de bureau",
            "Ce qu’indique le projet": "Versions Mac (Apple Silicon et Intel), Windows et Linux"
          },
          {
            "Élément": "GPU ou modèle",
            "Ce qu’indique le projet": "Aucun ; CodeBurn n’exécute aucun modèle"
          },
          {
            "Élément": "RAM ou disque minimum",
            "Ce qu’indique le projet": "Non indiqué dans les sources lues"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait l'application",
        content: [
          "**Selon le projet.**"
        ],
        items: [
          "**Répartition.** Coût par outil, modèle, projet et tâche, ainsi que dépense par pull request.",
          "**Suivi d'abonnement.** Montre la part consommée et si le mois risque de dépasser l'offre.",
          "**Modèles locaux.** `codeburn model-savings` compte un modèle local gratuit comme sans coût et indique ce que les mêmes tokens auraient coûté sur un modèle payant de référence.",
          "**Serveur MCP.** Votre agent peut demander où sont partis ses tokens, en local via stdio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        content: [
          "**Un modèle local peut être compté comme une économie.** `codeburn model-savings \"llama3.1:8b\" gpt-4o` laisse les appels locaux à 0 et montre ce que les mêmes tokens auraient coûté sur le modèle payant indiqué. Cela ne vaut que pour les sessions enregistrées par un outil pris en charge."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Trouver le gaspillage.** `codeburn optimize` liste ce qui coûte des tokens sans rien rapporter, comme des serveurs MCP inutilisés.",
          "**Surveiller un quota.** `codeburn quota` montre le remplissage de votre fenêtre d’abonnement.",
          "**Plafonner une session.** `codeburn guard install` ajoute des hooks Claude Code optionnels qui avertissent puis arrêtent une session à des plafonds de dépense réglables.",
          "**Interroger l’agent.** `claude mcp add codeburn -- npx -y codeburn mcp` enregistre un serveur MCP local.",
          "**Ouvrir dans le navigateur.** `codeburn web` affiche les mêmes chiffres."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**CodeBurn lit des fichiers présents sur votre disque ; selon le projet, sans compte ni proxy.** La ligne de commande n'envoie aucune télémétrie.",
          "La télémétrie des applications est décrite champ par champ dans le README. Le projet affirme ne jamais collecter prompts, code, noms de fichiers ou de projets, montants exacts ni clés d'API, avec pour seul identifiant un ID aléatoire créé sur votre machine. Votre pays est inclus."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du projet. Il suggère de vérifier ce qui sort de votre ordinateur avec un moniteur réseau."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Lire les montants comme une facture.** Avec un abonnement, c’est ce que coûteraient les tokens au tarif API.",
          "**Ignorer les lignes à 0.** Un modèle sans prix est marqué non tarifé ; `codeburn models --unpriced` les liste.",
          "**Attendre le détail ancien.** Les totaux journaliers restent, le détail par session disparaît quand un outil supprime ses journaux.",
          "**Compter sur les paliers de prix.** Un [ticket](https://github.com/getagentseal/codeburn/issues/2015) ouvert signale que les modèles à plusieurs paliers sont facturés au premier."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[claude-devtools](/fr/power-local-llm/claude-devtools-review)",
            Plateformes: "Mac, Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lit uniquement les journaux de Claude Code, avec appels d'outils et sous-agents"
          },
          {
            Application: "[Mission Control](/fr/power-local-llm/mission-control-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Tableau de bord auto-hébergé qui distribue aussi des tâches aux agents"
          },
          {
            Application: "[Torrix](/fr/power-local-llm/torrix-review)",
            Plateformes: "Mac, Windows, Linux, auto-hébergé",
            "Prix / licence": "Freemium / source consultable",
            "Différence principale": "Enregistre les appels de vos propres agents, avec plafonds de dépense"
          }
        ],
        note: "CodeBurn pour une vue rapide sur de nombreux outils de code ; pour tracer votre propre application, choisissez autre chose."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CodeBurn est-il lié à CodeBurn Bt. ou codeburn.hu ?",
            a: "Non. Le projet indique être un projet open source d'AgentSeal, sans lien avec l'un ou l'autre."
          },
          {
            q: "Peut-on réunir un portable et un ordinateur fixe ?",
            a: "Oui, sur le même réseau local : le projet décrit un appairage par code PIN avec `codeburn share --pair`."
          },
          {
            q: "La suppression des anciennes sessions par Claude Code efface-t-elle l'historique ?",
            a: "Selon le projet, les totaux quotidiens sont conservés localement ; le détail par session disparaît avec les transcriptions."
          },
          {
            q: "Y a-t-il des lacunes de tarification connues ?",
            a: "Un ticket encore ouvert lors de notre vérification signale que les modèles à plusieurs paliers sont facturés au premier palier."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CodeBurn convient aux développeurs qui veulent voir gratuitement et localement ce que coûte le code IA sur plusieurs outils. Considérez les chiffres comme des estimations, et coupez la télémétrie dans les applications ou limitez-vous à la ligne de commande si vous ne voulez envoyer aucun rapport."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt GitHub](https://github.com/getagentseal/codeburn) : README, tableau de télémétrie, licence et accès réseau.",
          "[Releases](https://github.com/getagentseal/codeburn/releases) : versions et installateurs.",
          "[Guide de configuration](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md) : modèles locaux et tarifs personnalisés.",
          "[Ticket 2015](https://github.com/getagentseal/codeburn/issues/2015) : signalement sur les paliers de prix.",
          "[Version 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) et [README](https://github.com/getagentseal/codeburn#readme), lus le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de claude-devtools](/fr/power-local-llm/claude-devtools-review) : visionneuse des journaux Claude Code.",
          "[Test de Mission Control](/fr/power-local-llm/mission-control-review) : pilotage d'agents avec suivi des coûts.",
          "[Test de Torrix](/fr/power-local-llm/torrix-review) : journal d'appels auto-hébergé et plafonds.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : d'autres outils d'IA locale."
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
    title: "Reseña de CodeBurn: el coste de programar con IA",
    seoTitle: "Reseña de CodeBurn: el coste de programar con IA",
    intro: "CodeBurn es una herramienta de AgentSeal que lee los archivos de sesión de tus herramientas de IA para programar y muestra tokens y coste estimado. Hay línea de comandos, app de escritorio y app de barra de menús o bandeja para Mac, Windows y Linux. Esta reseña se basa en el repositorio y las notas de versión. La versión 0.10.1 salió el 27 de diciembre de 2026.",
    metaDescription: "Reseña de CodeBurn: coste de programar con IA por proyecto, modelo y rama desde archivos locales. Gratis y sin proxy; instalación, telemetría y límites.",
    twitterDescription: "Reseña de CodeBurn: coste de programar con IA por proyecto, modelo y rama desde archivos locales. Gratis y sin proxy; instalación, telemetría y límites.",
    audience: "Para desarrolladores que quieren saber en qué se van los tokens y el dinero sin pasar el tráfico por un proxy.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn análisis",
    targetKeywords: [
      "CodeBurn análisis",
      "codeburn control de tokens",
      "codeburn telemetría",
      "coste de claude code",
      "gasto de programación con ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn muestra, a partir de archivos que ya están en tu ordenador, cuánto costó cada sesión de programación con IA, por proyecto, modelo, tarea y rama.** **Es gratis con licencia MIT, no pide cuenta ni clave de API y no se interpone entre tú y tu agente.**",
    quickAnswerTop: {
      es: {
        question: "¿CodeBurn envía mi código a algún sitio?",
        answer: "Según el proyecto, no. CodeBurn calcula el coste de tus sesiones con archivos de tu ordenador, sin cuenta ni proxy, y nunca envía prompts, código, nombres de archivos ni de proyectos. Las apps de escritorio, barra de menús y bandeja envían informes anónimos salvo que los desactives; la línea de comandos no envía ninguno.",
        bullets: [
          "Gratis con licencia MIT, sin cuenta ni clave de API.",
          "No es un proxy: tu agente sigue hablando directamente con su proveedor.",
          "La línea de comandos necesita Node.js 22.15 o posterior."
        ],
        updatedDate: "2027-01-01"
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
        label: "¿Qué es CodeBurn?",
        anchor: "what-is-codeburn"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar CodeBurn",
        anchor: "setup"
      },
      {
        label: "Hardware y requisitos",
        anchor: "hardware"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
            text: "CodeBurn es un medidor local de coste y tokens que convierte los registros de las herramientas de IA para programar en informes de gasto."
          },
          {
            type: "plain-terms",
            text: "Tus asistentes de código llevan un registro; CodeBurn lo lee y te dice cuánto gastaste y en qué."
          }
        ],
        items: [
          "La versión 0.10.1 salió el 27 de diciembre de 2026; el repositorio se actualizó el 1 de enero de 2027.",
          "Cobertura: unas 40 herramientas, entre ellas Claude Code, Codex, Gemini CLI y OpenCode.",
          "Los modelos locales pueden contarse como ahorro frente a un modelo de pago que elijas.",
          "Fabricante: AgentSeal, proyecto de código abierto."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio y las notas de versión. PromptQuorum no ha ejecutado CodeBurn ni comparado sus cifras con una factura."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Telemetría.** La app de escritorio y la barra de menús de macOS arrancan con ella activada; la bandeja de Windows pregunta una vez. El informe incluye los nombres de modelos, herramientas, skills y servidores MCP que usas, con volúmenes por tramos. Se desactiva en Settings, Privacy & data.",
          "**Costes estimados.** Según el proyecto, las cifras en dólares usan precios públicos de API y no son una factura; un modelo sin precio conocido aparece sin precio.",
          "**Otras conexiones.** Precios de modelos desde LiteLLM, tipos de cambio si eliges otra moneda, límites de plan de los proveedores donde has iniciado sesión y, para la app Grok Build (antes Cursor), una exportación de uso desde cursor.com. Con la telemetría activa, la app de escritorio y la barra de menús consultan además mensajes del fabricante.",
          "**Instaladores.** El proyecto indica que las versiones de Mac están firmadas y notarizadas. La vista previa .msi de la bandeja de Windows no está firmada; recomienda Microsoft Store.",
          "**Sesiones antiguas.** Se conservan los totales diarios, pero el detalle por sesión desaparece cuando una herramienta borra sus transcripciones."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "¿Qué es CodeBurn?",
        content: [
          "**CodeBurn es una capa de informes sobre los registros que escriben las herramientas de IA para programar.** Pone precio a cada token, reparte el gasto por herramienta, modelo, proyecto y tarea, señala posibles derroches con `codeburn optimize` y puede, de forma opcional, poner topes de gasto en Claude Code."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**CodeBurn es gratis, como descarga o con una orden de npm.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "`npx codeburn`, `npm install -g codeburn` o `brew install codeburn` (Node.js 22.15+)"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "App de escritorio para Apple Silicon o Intel desde la [página de versiones](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recomendado) o instalador directo"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": ".deb, .rpm o AppImage desde la [página de versiones](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Página de privacidad](https://codeburn.app/docs/privacy) citada en el README"
          }
        ],
        note: "El proyecto afirma que no hay plan de pago."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar CodeBurn",
        numberedItems: [
          "Instala Node.js 22.15 o superior para la línea de comandos.",
          "Ejecuta `npx codeburn` o instálalo con `npm install -g codeburn`.",
          "Si prefieres una ventana a la terminal, instala la app de escritorio desde la página de versiones o la Microsoft Store.",
          "Desactiva la telemetría en Settings, Privacy & data, si no quieres informes.",
          "Indica tu suscripción, por ejemplo `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware y requisitos",
        columns: [
          "Parte",
          "Lo que indica el proyecto"
        ],
        rows: [
          {
            Parte: "Línea de comandos",
            "Lo que indica el proyecto": "Node.js 22.15 o superior"
          },
          {
            Parte: "App de escritorio",
            "Lo que indica el proyecto": "Versiones para Mac (Apple Silicon e Intel), Windows y Linux"
          },
          {
            Parte: "GPU o modelo",
            "Lo que indica el proyecto": "No hace falta; CodeBurn no ejecuta ningún modelo"
          },
          {
            Parte: "RAM o disco mínimos",
            "Lo que indica el proyecto": "No figura en las fuentes leídas"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        content: [
          "**Según el proyecto.**"
        ],
        items: [
          "**Desgloses.** Coste por herramienta, modelo, proyecto y tarea, y gasto por pull request.",
          "**Seguimiento del plan.** Indica cuánto llevas consumido de una suscripción y si el mes va camino de superarla.",
          "**Modelos locales.** `codeburn model-savings` cuenta un modelo local gratuito sin coste y muestra lo que habrían costado los mismos tokens en un modelo de pago de referencia.",
          "**Servidor MCP.** Tu agente puede preguntar en local, por stdio, en qué se fueron sus tokens."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        content: [
          "**Un modelo local puede contarse como ahorro.** `codeburn model-savings \"llama3.1:8b\" gpt-4o` mantiene las llamadas locales en 0 y muestra cuánto habrían costado los mismos tokens con el modelo de pago que indiques. Solo vale para sesiones registradas por una herramienta compatible."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Detectar desperdicio.** `codeburn optimize` enumera lo que gasta tokens sin aportar, como servidores MCP sin usar.",
          "**Vigilar un límite.** `codeburn quota` muestra cuánto has llenado la ventana de tu plan.",
          "**Limitar una sesión.** `codeburn guard install` añade hooks opcionales de Claude Code que avisan y luego paran una sesión al llegar a límites de gasto ajustables.",
          "**Preguntar al agente.** `claude mcp add codeburn -- npx -y codeburn mcp` registra un servidor MCP local.",
          "**Abrir en el navegador.** `codeburn web` muestra las mismas cifras."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**CodeBurn lee archivos de tu disco; según el proyecto, sin cuenta ni proxy.** La línea de comandos no envía telemetría.",
          "El README describe campo por campo la telemetría de las apps. El proyecto afirma que nunca recoge instrucciones, código, nombres de archivos o proyectos, importes exactos ni claves de API, y que el único identificador es un ID aleatorio creado en tu equipo. Sí incluye tu país."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del proyecto. Sugiere comprobar con un monitor de red lo que sale de tu ordenador."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Leer las cifras como una factura.** Con suscripción, es lo que costarían los tokens a precio de API.",
          "**Pasar por alto las filas en 0.** Un modelo sin precio aparece sin tarificar; `codeburn models --unpriced` los lista.",
          "**Esperar el detalle antiguo.** Los totales diarios quedan, pero el detalle por sesión desaparece si la herramienta borra sus registros.",
          "**Confiar en precios por tramos.** Una [incidencia](https://github.com/getagentseal/codeburn/issues/2015) abierta indica que los modelos con varios tramos se calculan con el primero."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[claude-devtools](/es/power-local-llm/claude-devtools-review)",
            Plataformas: "Mac, Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Solo lee registros de Claude Code, con llamadas a herramientas y subagentes"
          },
          {
            "Aplicación": "[Mission Control](/es/power-local-llm/mission-control-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Panel autoalojado que además reparte tareas a agentes"
          },
          {
            "Aplicación": "[Torrix](/es/power-local-llm/torrix-review)",
            Plataformas: "Mac, Windows, Linux, autoalojado",
            "Precio / licencia": "Freemium / código visible",
            "Diferencia principal": "Registra las llamadas de tus propios agentes, con topes de gasto"
          }
        ],
        note: "CodeBurn para una vista rápida de muchas herramientas de código; si necesitas trazas de tu aplicación, elige otra."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿CodeBurn está relacionado con CodeBurn Bt. o codeburn.hu?",
            a: "No. El proyecto indica que es de código abierto de AgentSeal, sin relación con ninguno."
          },
          {
            q: "¿Puedo juntar un portátil y un sobremesa?",
            a: "Sí, en la misma red local: el proyecto describe el emparejamiento con PIN mediante `codeburn share --pair`."
          },
          {
            q: "Si Claude Code borra sesiones antiguas, ¿pierdo el historial?",
            a: "Según el proyecto, los totales diarios se guardan en local; el detalle por sesión se pierde con las transcripciones."
          },
          {
            q: "¿Hay fallos de precios conocidos?",
            a: "Una incidencia abierta al revisarlo señala que los modelos con varios tramos de precio se calculan con el primero."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "CodeBurn encaja con quien quiera ver gratis y en local cuánto cuesta programar con IA en varias herramientas. Toma las cifras como estimaciones y desactiva la telemetría en las apps, o usa solo la línea de comandos, si no quieres enviar informes."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio en GitHub](https://github.com/getagentseal/codeburn): README, tabla de telemetría, licencia y conexiones.",
          "[Releases](https://github.com/getagentseal/codeburn/releases): versiones e instaladores.",
          "[Guía de configuración](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): modelos locales y precios propios.",
          "[Incidencia 2015](https://github.com/getagentseal/codeburn/issues/2015): aviso sobre tramos de precio.",
          "[Versión 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) y [README](https://github.com/getagentseal/codeburn#readme), leídos el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de claude-devtools](/es/power-local-llm/claude-devtools-review): visor de registros de Claude Code.",
          "[Análisis de Mission Control](/es/power-local-llm/mission-control-review): control de agentes con seguimiento de gasto.",
          "[Análisis de Torrix](/es/power-local-llm/torrix-review): registro de llamadas autoalojado y topes.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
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
    title: "Análise do CodeBurn: quanto custa programar com IA",
    seoTitle: "Análise do CodeBurn: quanto custa programar com IA",
    intro: "O CodeBurn é uma ferramenta da AgentSeal que lê os arquivos de sessão das suas ferramentas de programação com IA e mostra tokens e custo estimado. Há linha de comando, app de desktop e app de barra de menus ou bandeja para Mac, Windows e Linux. Esta análise usa o repositório e as notas de versão. A versão 0.10.1 saiu em 27 de dezembro de 2026.",
    metaDescription: "Análise do CodeBurn: custo de programar com IA por projeto, modelo e branch a partir de arquivos locais. Grátis, sem proxy; instalação e limites.",
    twitterDescription: "Análise do CodeBurn: custo de programar com IA por projeto, modelo e branch a partir de arquivos locais. Grátis, sem proxy; instalação e limites.",
    audience: "Para quem programa e quer saber para onde vão tokens e dinheiro sem passar o tráfego por um proxy.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn análise",
    targetKeywords: [
      "CodeBurn análise",
      "codeburn controle de tokens",
      "codeburn telemetria",
      "custo do claude code",
      "gasto de programação com ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O CodeBurn mostra, a partir de arquivos já no seu computador, quanto custou cada sessão de programação com IA, por projeto, modelo, tarefa e branch.** **É gratuito sob licença MIT, não pede conta nem chave de API e não fica entre você e o seu agente.**",
    quickAnswerTop: {
      pt: {
        question: "O CodeBurn envia meu código para algum lugar?",
        answer: "Segundo o projeto, não. O CodeBurn calcula o custo das sessões com arquivos do seu computador, sem conta nem proxy, e nunca envia prompts, código, nomes de arquivos ou de projetos. Os apps de desktop, barra de menus e bandeja enviam relatórios anônimos até você desligar; a linha de comando não envia nenhum.",
        bullets: [
          "Gratuito sob licença MIT, sem conta nem chave de API.",
          "Não é um proxy: seu agente continua falando direto com o provedor.",
          "A linha de comando exige Node.js 22.15 ou mais recente."
        ],
        updatedDate: "2027-01-01"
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
        label: "O que é o CodeBurn?",
        anchor: "what-is-codeburn"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o CodeBurn",
        anchor: "setup"
      },
      {
        label: "Hardware e requisitos",
        anchor: "hardware"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
      },
      {
        label: "Modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
            text: "O CodeBurn é um medidor local de custo e tokens que transforma os registros das ferramentas de IA para programação em relatórios de gasto."
          },
          {
            type: "plain-terms",
            text: "Seus assistentes de código guardam um registro; o CodeBurn o lê e diz quanto você gastou e em quê."
          }
        ],
        items: [
          "A versão 0.10.1 saiu em 27 de dezembro de 2026; o repositório foi atualizado em 1º de janeiro de 2027.",
          "Cobertura: cerca de 40 ferramentas, entre elas Claude Code, Codex, Gemini CLI e OpenCode.",
          "Modelos locais podem ser contados como economia frente a um modelo pago que você escolher.",
          "Fabricante: AgentSeal, projeto de código aberto."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório e nas notas de versão. A PromptQuorum não executou o CodeBurn nem comparou os números com uma fatura."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Telemetria.** O app de desktop e a barra de menus do macOS começam com ela ligada; a bandeja do Windows pergunta uma vez. O relatório inclui os nomes de modelos, ferramentas, skills e servidores MCP usados, com volumes em faixas. Desligue em Settings, Privacy & data.",
          "**Custos são estimativas.** Segundo o projeto, os valores em dólar usam preços públicos de API e não são fatura; um modelo sem preço conhecido aparece sem preço.",
          "**Outras conexões.** Preços de modelos da LiteLLM, câmbio se você escolher outra moeda, limites de plano dos provedores em que está conectado e, para o app Grok Build (antes Cursor), uma exportação de uso do cursor.com. Com a telemetria ligada, o app de desktop e a barra de menus também consultam mensagens do fabricante.",
          "**Instaladores.** O projeto informa que as versões para Mac são assinadas e notarizadas. A prévia .msi da bandeja do Windows não é assinada; a recomendação é a Microsoft Store.",
          "**Sessões antigas.** Os totais diários ficam, mas o detalhe por sessão some quando a ferramenta apaga as transcrições."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "O que é o CodeBurn?",
        content: [
          "**O CodeBurn é uma camada de relatórios sobre os registros que as ferramentas de IA para programação gravam.** Ele precifica cada token, divide o gasto por ferramenta, modelo, projeto e tarefa, aponta desperdícios prováveis com `codeburn optimize` e pode, opcionalmente, limitar o gasto no Claude Code."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O CodeBurn é gratuito, por download ou com um comando npm.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Linha de comando",
            "Como obter": "`npx codeburn`, `npm install -g codeburn` ou `brew install codeburn` (Node.js 22.15+)"
          },
          {
            "Opção": "Mac",
            "Como obter": "App de desktop para Apple Silicon ou Intel na [página de versões](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recomendado) ou instalador direto"
          },
          {
            "Opção": "Linux",
            "Como obter": ".deb, .rpm ou AppImage na [página de versões](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "Opção": "Site",
            "Como obter": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Página de privacidade](https://codeburn.app/docs/privacy) citada no README"
          }
        ],
        note: "O projeto afirma que não há plano pago."
      },
      setup: {
        id: "setup",
        title: "Como instalar o CodeBurn",
        numberedItems: [
          "Instale o Node.js 22.15 ou superior para a linha de comando.",
          "Rode `npx codeburn` ou instale com `npm install -g codeburn`.",
          "Se preferir uma janela ao terminal, instale o app de desktop pela página de versões ou pela Microsoft Store.",
          "Desligue a telemetria em Settings, Privacy & data, se não quiser relatórios.",
          "Informe sua assinatura, por exemplo `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware e requisitos",
        columns: [
          "Parte",
          "O que o projeto informa"
        ],
        rows: [
          {
            Parte: "Linha de comando",
            "O que o projeto informa": "Node.js 22.15 ou superior"
          },
          {
            Parte: "App de desktop",
            "O que o projeto informa": "Versões para Mac (Apple Silicon e Intel), Windows e Linux"
          },
          {
            Parte: "GPU ou modelo",
            "O que o projeto informa": "Não precisa; o CodeBurn não roda modelo"
          },
          {
            Parte: "RAM ou disco mínimos",
            "O que o projeto informa": "Não informado nas fontes lidas"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**Segundo o projeto.**"
        ],
        items: [
          "**Detalhamento.** Custo por ferramenta, modelo, projeto e tarefa, e gasto por pull request.",
          "**Acompanhamento do plano.** Mostra quanto da assinatura foi usado e se o mês caminha para estourá-la.",
          "**Modelos locais.** `codeburn model-savings` registra um modelo local gratuito sem custo e mostra quanto os mesmos tokens custariam em um modelo pago de referência.",
          "**Servidor MCP.** Seu agente pode perguntar localmente, via stdio, para onde foram os tokens."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        content: [
          "**Um modelo local pode contar como economia.** `codeburn model-savings \"llama3.1:8b\" gpt-4o` mantém as chamadas locais em 0 e mostra quanto os mesmos tokens custariam no modelo pago indicado. Vale apenas para sessões registradas por uma ferramenta compatível."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Achar desperdício.** `codeburn optimize` lista o que gasta tokens sem retorno, como servidores MCP sem uso.",
          "**Acompanhar um limite.** `codeburn quota` mostra quanto da janela do plano foi usado.",
          "**Limitar uma sessão.** `codeburn guard install` adiciona hooks opcionais do Claude Code que avisam e depois param uma sessão em limites de gasto ajustáveis.",
          "**Perguntar ao agente.** `claude mcp add codeburn -- npx -y codeburn mcp` registra um servidor MCP local.",
          "**Abrir no navegador.** `codeburn web` mostra os mesmos números."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O CodeBurn lê arquivos do seu disco; segundo o projeto, sem conta e sem proxy.** A linha de comando não envia telemetria.",
          "O README descreve a telemetria dos apps campo a campo. O projeto diz que nunca coleta prompts, código, nomes de arquivos ou projetos, valores exatos nem chaves de API, e que o único identificador é um ID aleatório gerado na sua máquina. O país é incluído."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações do projeto. Ele sugere conferir com um monitor de rede o que sai do seu computador."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ler os valores como fatura.** Na assinatura, é o que os tokens custariam a preço de API.",
          "**Ignorar linhas em 0.** Modelo sem preço aparece sem preço; `codeburn models --unpriced` os lista.",
          "**Esperar detalhe antigo.** Os totais diários ficam, mas o detalhe por sessão some quando a ferramenta apaga os registros.",
          "**Confiar em preços por faixa.** Uma [issue](https://github.com/getagentseal/codeburn/issues/2015) aberta relata que modelos com várias faixas são calculados pela primeira."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[claude-devtools](/pt/power-local-llm/claude-devtools-review)",
            Plataformas: "Mac, Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Lê só os registros do Claude Code, com chamadas de ferramentas e subagentes"
          },
          {
            Aplicativo: "[Mission Control](/pt/power-local-llm/mission-control-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Painel auto-hospedado que também distribui tarefas a agentes"
          },
          {
            Aplicativo: "[Torrix](/pt/power-local-llm/torrix-review)",
            Plataformas: "Mac, Windows, Linux, auto-hospedado",
            "Preço / licença": "Freemium / código visível",
            "Principal diferença": "Registra chamadas dos seus próprios agentes, com tetos de gasto"
          }
        ],
        note: "CodeBurn para uma visão rápida de várias ferramentas de código; para rastrear sua própria aplicação, escolha outra."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O CodeBurn tem ligação com a CodeBurn Bt. ou o codeburn.hu?",
            a: "Não. O projeto afirma ser um projeto de código aberto da AgentSeal, sem vínculo com nenhum deles."
          },
          {
            q: "Posso juntar notebook e desktop?",
            a: "Sim, na mesma rede local: o projeto descreve o pareamento por PIN com `codeburn share --pair`."
          },
          {
            q: "Se o Claude Code apagar sessões antigas, perco o histórico?",
            a: "Segundo o projeto, os totais diários ficam guardados localmente; o detalhe por sessão se perde com as transcrições."
          },
          {
            q: "Há falhas de preço conhecidas?",
            a: "Uma issue aberta quando consultamos relata que modelos com várias faixas de preço são cobrados pela primeira."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O CodeBurn serve para quem quer ver de graça e localmente quanto custa programar com IA em várias ferramentas. Trate os números como estimativas e desligue a telemetria nos apps, ou use só a linha de comando, se não quiser enviar relatórios."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório no GitHub](https://github.com/getagentseal/codeburn): README, tabela de telemetria, licença e conexões.",
          "[Releases](https://github.com/getagentseal/codeburn/releases): versões e instaladores.",
          "[Guia de configuração](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): modelos locais e preços próprios.",
          "[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): relato sobre faixas de preço.",
          "[Versão 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) e [README](https://github.com/getagentseal/codeburn#readme), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do claude-devtools](/pt/power-local-llm/claude-devtools-review): visualizador de registros do Claude Code.",
          "[Análise do Mission Control](/pt/power-local-llm/mission-control-review): controle de agentes com acompanhamento de gastos.",
          "[Análise do Torrix](/pt/power-local-llm/torrix-review): registro de chamadas auto-hospedado e tetos.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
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
    title: "CodeBurnレビュー：AI開発費を手元で把握",
    seoTitle: "CodeBurnレビュー：AI開発費を手元で把握",
    intro: "CodeBurnはAgentSealのツールで、AIコーディングツールが残すセッション記録を読み、トークン数と推定費用を表示します。コマンドライン版、デスクトップアプリ、Mac・Windows・Linux向けのメニューバー／トレイアプリがあります。このレビューはリポジトリとリリースノートに基づきます。バージョン0.10.1は2026年12月27日公開です。",
    metaDescription: "CodeBurnレビュー：AIコーディングの費用をローカル記録からプロジェクト、モデル、ブランチ別に確認。無料、プロキシ不要。導入手順、利用統計の設定と注意点。",
    twitterDescription: "CodeBurnレビュー：AIコーディングの費用をローカル記録からプロジェクト、モデル、ブランチ別に確認。無料、プロキシ不要。導入手順、利用統計の設定と注意点。",
    audience: "プロキシを挟まずに、トークンと費用の内訳を把握したい開発者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn レビュー",
    targetKeywords: [
      "CodeBurn レビュー",
      "codeburn トークン 管理",
      "codeburn テレメトリ",
      "claude code 費用 確認",
      "ai コーディング コスト ローカル"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurnは、PCにある記録から、AIコーディングの各セッションの費用をプロジェクト、モデル、作業、ブランチ別に表示します。** **MITライセンスで無料、アカウントもAPIキーも不要で、エージェントとの間に割り込みません。**",
    quickAnswerTop: {
      ja: {
        question: "CodeBurnはコードをどこかに送りますか？",
        answer: "開発元によれば送りません。CodeBurnはアカウントもプロキシもなしにPC内の記録から費用を計算し、プロンプト、コード、ファイル名、プロジェクト名は送信しません。デスクトップ、メニューバー、トレイの各アプリは、オフにしない限り匿名の利用統計を送ります。コマンドライン版は送りません。",
        bullets: [
          "MITライセンスで無料。アカウントもAPIキーも不要です。",
          "プロキシではないため、エージェントは提供元と直接通信します。",
          "コマンドライン版はNode.js 22.15以降が必要です。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "CodeBurnとは",
        anchor: "what-is-codeburn"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "CodeBurnの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "hardware"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "CodeBurnは、AIコーディングツールのログを費用レポートに変えるローカルのコスト・トークン集計ツールです。"
          },
          {
            type: "plain-terms",
            text: "コーディング支援ツールが残す記録を読み、何にいくら使ったかを教えてくれます。"
          }
        ],
        items: [
          "バージョン0.10.1は2026年12月27日公開。リポジトリは2027年1月1日にも更新されています。",
          "対応：Claude Code、Codex、Gemini CLI、OpenCodeなど約40種類。",
          "ローカルモデルは、指定した有料モデルとの差額を節約分として集計できます。",
          "提供元：AgentSealのオープンソースプロジェクト。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式リポジトリとリリースノートに基づきます。PromptQuorumはCodeBurnを実行せず、請求額との照合もしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        items: [
          "**利用統計。** デスクトップアプリとmacOSメニューバーは初期状態でオン、Windowsトレイは一度だけ確認します。使ったモデル、ツール、スキル、MCPサーバーの名前と、区分化した件数が含まれます。「Settings」の「Privacy & data」でオフにできます。",
          "**費用は推定値。** 開発元によれば公開API価格に基づく金額で、請求書ではありません。価格が不明なモデルは未設定になります。",
          "**その他の通信。** LiteLLMのモデル価格、別通貨を選んだ場合の為替レート、ログイン中の提供元への利用枠の問い合わせ、Grok Build（旧Cursor）のデスクトップアプリではcursor.comからの利用データ取得があります。利用統計がオンの間は、デスクトップアプリとメニューバーが開発元のお知らせも確認します。",
          "**インストーラー。** 開発元はMac版が署名・公証済みとしています。Windowsトレイの.msiプレビュー版は未署名で、Microsoft Storeが推奨されています。",
          "**古いセッション。** 日ごとの合計は残りますが、ツールが記録を削除するとセッション単位の詳細は失われます。"
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "CodeBurnとは",
        content: [
          "**CodeBurnは、AIコーディングツールの記録を集計するレポート層です。** トークンに価格を付け、ツール・モデル・プロジェクト・タスク別に支出を分け、`codeburn optimize`で無駄の候補を示します。Claude Code向けには任意で支出の上限も設定できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**CodeBurnは無料で、ダウンロードまたはnpmの1コマンドで導入できます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "コマンドライン",
            "入手方法": "`npx codeburn`、`npm install -g codeburn`、`brew install codeburn`（Node.js 22.15以降）"
          },
          {
            "項目": "Mac",
            "入手方法": "[リリースページ](https://github.com/getagentseal/codeburn/releases)のApple Silicon／Intel向けアプリ"
          },
          {
            "項目": "Windows",
            "入手方法": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)（推奨）または直接インストーラー"
          },
          {
            "項目": "Linux",
            "入手方法": "[リリースページ](https://github.com/getagentseal/codeburn/releases)の.deb、.rpm、AppImage"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)、MIT"
          },
          {
            "項目": "プライバシー",
            "入手方法": "READMEが案内する[プライバシーページ](https://codeburn.app/docs/privacy)"
          }
        ],
        note: "開発元は有料プランはないとしています。"
      },
      setup: {
        id: "setup",
        title: "CodeBurnの導入手順",
        numberedItems: [
          "コマンドライン版にはNode.js 22.15以降を入れます。",
          "`npx codeburn`を実行するか、`npm install -g codeburn`で導入します。",
          "画面で使いたい場合は、リリースページかMicrosoft Storeからデスクトップアプリを入れます。",
          "利用統計を送りたくない場合は「Settings」の「Privacy & data」でオフにします。",
          "契約中のプランを登録します。例：`codeburn plan set claude-max`"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェアとシステム要件",
        columns: [
          "項目",
          "開発元の記載"
        ],
        rows: [
          {
            "項目": "コマンドライン版",
            "開発元の記載": "Node.js 22.15以降"
          },
          {
            "項目": "デスクトップアプリ",
            "開発元の記載": "Mac（Apple SiliconとIntel）、Windows、Linux版"
          },
          {
            "項目": "GPUやモデル",
            "開発元の記載": "不要。CodeBurnはAIモデルを実行しません"
          },
          {
            "項目": "最小RAM・ディスク",
            "開発元の記載": "確認した出典には記載なし"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "できること",
        content: [
          "**開発元の説明による機能です。**"
        ],
        items: [
          "**内訳表示。** ツール・モデル・プロジェクト・タスク別の費用と、プルリクエストごとの支出。",
          "**定額プランの管理。** 利用済みの量と、今月超過しそうかを表示します。",
          "**ローカルモデル。** `codeburn model-savings`で無料のローカルモデルを費用ゼロとして記録し、有料の基準モデルならいくらだったかを示します。",
          "**MCPサーバー。** エージェントがstdio経由で、トークンの使い道をローカルで問い合わせられます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        content: [
          "**ローカルモデルは節約分として集計できます。** `codeburn model-savings \"llama3.1:8b\" gpt-4o`と指定すると、ローカル呼び出しは0のまま、同じトークンを指定の有料モデルで使った場合の金額が表示されます。対象は対応するコーディングツールが記録したセッションのみです。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**無駄を見つける。** `codeburn optimize`は、未使用のMCPサーバーなど成果のないトークン消費を一覧にします。",
          "**利用枠を確認。** `codeburn quota`でプランの残り枠が分かります。",
          "**上限を設ける。** `codeburn guard install`は、変更できる上限額で警告し、次に停止する任意のClaude Codeフックを追加します。",
          "**エージェントに尋ねる。** `claude mcp add codeburn -- npx -y codeburn mcp`でローカルMCPサーバーを登録します。",
          "**ブラウザで見る。** `codeburn web`でも同じ数値を確認できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**CodeBurnはディスク上のファイルを読むだけで、開発元によればアカウントもプロキシもありません。** コマンドライン版は利用統計を送りません。",
          "アプリの利用統計はREADMEに項目ごとに記載されています。プロンプト、コード、ファイル名やプロジェクト名、正確な金額、APIキーは収集せず、識別子は端末で生成するランダムIDのみとされています。国の情報は含まれます。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上は開発元の説明です。何が送信されるかはネットワーク監視ツールで確認することを勧めています。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**金額を請求額と思う。** 定額プランでは、API価格に換算した値です。",
          "**0の行を見落とす。** 価格不明のモデルは未設定になります。`codeburn models --unpriced`で一覧できます。",
          "**古い詳細を期待する。** 日ごとの合計は残りますが、ツールが記録を消すとセッション単位の詳細はなくなります。",
          "**段階価格を前提にする。** 公開中の[Issue](https://github.com/getagentseal/codeburn/issues/2015)では、複数の価格段階があるモデルが最初の段階で計算されると報告されています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[claude-devtools](/ja/power-local-llm/claude-devtools-review)",
            "対応環境": "Mac、Windows、Linux、セルフホスト",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Claude Codeの記録専用。ツール呼び出しとサブエージェントの構造を表示"
          },
          {
            "アプリ": "[Mission Control](/ja/power-local-llm/mission-control-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "エージェントへのタスク割り当てもできるセルフホスト型ダッシュボード"
          },
          {
            "アプリ": "[Torrix](/ja/power-local-llm/torrix-review)",
            "対応環境": "Mac、Windows、Linux、セルフホスト",
            "価格・ライセンス": "フリーミアム / ソース公開型",
            "主な違い": "自作エージェントの呼び出しを記録し、支出上限を設定"
          }
        ],
        note: "多くのコーディングツールを手早く見るならCodeBurn、自作アプリのトレースが必要なら別の選択肢です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "日本円で表示できますか？",
            a: "開発元は米ドル以外の通貨を設定でき、為替レートはFrankfurterから取得すると説明しています。円で見る場合も、請求額そのものではなく公開API価格の換算だと理解してください。"
          },
          {
            q: "CodeBurn Bt.やcodeburn.huと関係がありますか？",
            a: "ありません。AgentSealのオープンソースプロジェクトで、どちらとも無関係だと明記されています。"
          },
          {
            q: "ノートPCとデスクトップをまとめられますか？",
            a: "同じローカルネットワークなら可能です。`codeburn share --pair`でPINによるペアリングができます。"
          },
          {
            q: "価格計算に既知の問題はありますか？",
            a: "確認時点で、価格帯が複数あるモデルが最初の価格帯で計算されるというIssueが未解決でした。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "CodeBurnは、複数のAIコーディングツールの費用を無料・ローカルで把握したい開発者向けです。数値は推定として扱い、利用統計を送りたくない場合はアプリでオフにするか、コマンドライン版だけを使ってください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[GitHubリポジトリ](https://github.com/getagentseal/codeburn)：README、利用統計の表、ライセンス、通信内容。",
          "[リリース](https://github.com/getagentseal/codeburn/releases)：各バージョンとインストーラー。",
          "[設定ガイド](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md)：ローカルモデルと価格の上書き。",
          "[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015)：段階価格に関する報告。",
          "[リリース0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1)と[README](https://github.com/getagentseal/codeburn#readme)（2027年1月1日確認）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[claude-devtoolsレビュー](/ja/power-local-llm/claude-devtools-review)：Claude Codeのログビューア。",
          "[Mission Controlレビュー](/ja/power-local-llm/mission-control-review)：費用も追えるエージェント管理。",
          "[Torrixレビュー](/ja/power-local-llm/torrix-review)：セルフホストの呼び出し記録と上限。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    title: "CodeBurn 评测：本地查看 AI 编程花费",
    seoTitle: "CodeBurn 评测：本地查看 AI 编程花费",
    intro: "CodeBurn 是 AgentSeal 的工具，读取 AI 编程工具写下的会话文件，显示令牌用量和估算费用。提供命令行版、桌面应用，以及 Mac、Windows、Linux 的菜单栏或托盘应用。本评测依据其代码仓库和版本说明。0.10.1 版于 2026 年 12 月 27 日发布。",
    metaDescription: "CodeBurn 评测：从本地会话文件按项目、模型和分支查看 AI 编程花费。免费且无代理，本文介绍安装步骤、本地模型记账、遥测设置和限制。",
    twitterDescription: "CodeBurn 评测：从本地会话文件按项目、模型和分支查看 AI 编程花费。免费且无代理，本文介绍安装步骤、本地模型记账、遥测设置和限制。",
    audience: "适合想弄清令牌和费用花在哪里、又不想让流量经过代理的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn 评测",
    targetKeywords: [
      "CodeBurn 评测",
      "codeburn 令牌统计",
      "codeburn 遥测",
      "claude code 费用统计",
      "本地 ai 编程成本监控"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn 根据电脑上已有的记录，按项目、模型、任务和分支显示每次 AI 编程会话花了多少钱。** **它以 MIT 许可免费提供，无需账户或 API 密钥，也不会插在你和智能体之间。**",
    quickAnswerTop: {
      zh: {
        question: "CodeBurn 会把我的代码发出去吗？",
        answer: "据项目方称不会。CodeBurn 用电脑上的文件计算会话费用，无需账户或代理，提示词、代码、文件名和项目名从不发送。桌面、菜单栏和托盘应用在你关闭之前会发送匿名使用报告，命令行版不发送。",
        bullets: [
          "MIT 许可证下免费，无需账号或 API 密钥。",
          "它不是代理，智能体仍直接与服务商通信。",
          "命令行版本需要 Node.js 22.15 或更高。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "CodeBurn 是什么？",
        anchor: "what-is-codeburn"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "CodeBurn 安装步骤",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "hardware"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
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
        label: "资料来源",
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
            text: "CodeBurn 是本地的费用与令牌统计工具，把 AI 编程工具的日志变成支出报告。"
          },
          {
            type: "plain-terms",
            text: "编程助手会留下记录，CodeBurn 读取这些记录，告诉你花了多少钱、花在哪里。"
          }
        ],
        items: [
          "0.10.1 版于 2026 年 12 月 27 日发布；代码仓库 2027 年 1 月 1 日仍有更新。",
          "覆盖约 40 种工具，包括 Claude Code、Codex、Gemini CLI 和 OpenCode。",
          "本地模型可以按与某个付费模型的差价记为节省。",
          "开发方：AgentSeal 开源项目。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据项目仓库和版本说明。PromptQuorum 未运行 CodeBurn，也未将其数字与账单核对。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**遥测。** 桌面应用和 macOS 菜单栏默认开启，Windows 托盘会询问一次。报告包含你使用的模型、工具、技能和 MCP 服务器名称，以及分档后的数量。可在 Settings 的 Privacy & data 中关闭。",
          "**费用是估算值。** 项目称美元金额按公开的 API 价格计算，并非账单；没有已知价格的模型显示为未定价。",
          "**其他网络请求。** 从 LiteLLM 获取模型价格；选择其他货币时获取汇率；向你已登录的服务商查询套餐额度；对 Grok Build（原 Cursor）桌面应用，从 cursor.com 下载用量导出。遥测开启时，桌面应用和菜单栏还会检查开发方消息。",
          "**安装包。** 项目称 Mac 版本已签名并经过公证；Windows 托盘的 .msi 预览版未签名，推荐使用 Microsoft Store。",
          "**旧会话。** 每日汇总会保留，但工具删除记录后，单个会话的细节会丢失。"
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "CodeBurn 是什么？",
        content: [
          "**CodeBurn 是建立在 AI 编程工具日志之上的报表层。** 它为每个令牌计价，按工具、模型、项目和任务拆分支出，用 `codeburn optimize` 列出可能的浪费，还可选择为 Claude Code 设置支出上限。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**CodeBurn 免费，可直接下载或用一条 npm 命令安装。**"
        ],
        columns: [
          "选项",
          "获取方法"
        ],
        rows: [
          {
            "选项": "命令行",
            "获取方法": "`npx codeburn`、`npm install -g codeburn` 或 `brew install codeburn`（Node.js 22.15+）"
          },
          {
            "选项": "Mac",
            "获取方法": "从[发布页面](https://github.com/getagentseal/codeburn/releases)下载 Apple 芯片或 Intel 版桌面应用"
          },
          {
            "选项": "Windows",
            "获取方法": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)（推荐）或直接安装程序"
          },
          {
            "选项": "Linux",
            "获取方法": "从[发布页面](https://github.com/getagentseal/codeburn/releases)下载 .deb、.rpm 或 AppImage"
          },
          {
            "选项": "官网",
            "获取方法": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "选项": "源代码",
            "获取方法": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)，MIT"
          },
          {
            "选项": "隐私",
            "获取方法": "README 指向的[隐私页面](https://codeburn.app/docs/privacy)"
          }
        ],
        note: "项目称没有付费档位。"
      },
      setup: {
        id: "setup",
        title: "CodeBurn 安装步骤",
        numberedItems: [
          "命令行版需安装 Node.js 22.15 或更高版本。",
          "运行 `npx codeburn`，或用 `npm install -g codeburn` 安装。",
          "如果想用窗口界面，从发布页或 Microsoft Store 安装桌面应用。",
          "不想发送使用报告时，在 Settings 的 Privacy & data 中关闭遥测。",
          "登记你订阅的套餐，例如 `codeburn plan set claude-max`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件与系统要求",
        columns: [
          "项目",
          "项目方说明"
        ],
        rows: [
          {
            "项目": "命令行版",
            "项目方说明": "Node.js 22.15 或更高"
          },
          {
            "项目": "桌面应用",
            "项目方说明": "Mac（Apple Silicon 和 Intel）、Windows、Linux 版本"
          },
          {
            "项目": "GPU 或模型",
            "项目方说明": "不需要，CodeBurn 不运行 AI 模型"
          },
          {
            "项目": "最低内存或磁盘",
            "项目方说明": "所读来源未说明"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下为项目方的说明。**"
        ],
        items: [
          "**费用拆分。** 按工具、模型、项目和任务统计，并可查看每个 pull request 的支出。",
          "**套餐跟踪。** 显示订阅已用多少，以及本月是否可能超出。",
          "**本地模型。** `codeburn model-savings` 把免费的本地模型记为零成本，并显示同样的令牌在付费参照模型上要花多少。",
          "**MCP 服务器。** 智能体可在本地通过 stdio 查询令牌花在哪里。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**本地模型可以记为节省。** `codeburn model-savings \"llama3.1:8b\" gpt-4o` 让本地调用保持 0，并显示同样的令牌在指定付费模型上要花多少。仅适用于受支持的编程工具记录下来的会话。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**找出浪费。** `codeburn optimize` 列出花了令牌却没有收益的内容，例如未使用的 MCP 服务器。",
          "**盯住额度。** `codeburn quota` 显示套餐窗口已用多少。",
          "**限制单次会话。** `codeburn guard install` 添加可选的 Claude Code 钩子，按可调整的花费上限先提醒、再停止。",
          "**让智能体查询。** `claude mcp add codeburn -- npx -y codeburn mcp` 注册本地 MCP 服务器。",
          "**在浏览器中查看。** `codeburn web` 显示相同数据。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**CodeBurn 读取你磁盘上的文件；项目称没有账号，也不做代理。** 命令行版本不发送遥测。",
          "应用遥测在 README 中逐项列出。项目称绝不收集提示词、代码、文件或项目名称、精确金额或 API 密钥，唯一标识是在你电脑上生成的随机 ID。报告会附带国家信息。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为项目方的说法。项目方建议用网络监控工具核查电脑对外发送的内容。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把金额当账单。** 订阅用户看到的是按 API 价格折算的数值。",
          "**忽略 0 值行。** 没有价格的模型显示为未定价，`codeburn models --unpriced` 可列出。",
          "**指望旧会话细节。** 每日合计会保留，工具删除记录后单次会话明细会消失。",
          "**依赖分级定价。** 一个未关闭的 [issue](https://github.com/getagentseal/codeburn/issues/2015) 称，多级价格的模型按第一级计价。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[claude-devtools](/zh/power-local-llm/claude-devtools-review)",
            "平台": "Mac、Windows、Linux、自托管",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "只读取 Claude Code 日志，展示工具调用和子智能体树"
          },
          {
            "应用": "[Mission Control](/zh/power-local-llm/mission-control-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "自托管控制面板，还能向智能体派发任务"
          },
          {
            "应用": "[Torrix](/zh/power-local-llm/torrix-review)",
            "平台": "Mac、Windows、Linux、自托管",
            "价格 / 许可证": "免费增值 / 源码可见",
            "主要区别": "记录你自己智能体的调用，并设支出上限"
          }
        ],
        note: "想快速查看多种编程工具就用 CodeBurn；需要追踪自己应用的调用链则另选。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CodeBurn 与 CodeBurn Bt. 或 codeburn.hu 有关系吗？",
            a: "没有。项目声明它是 AgentSeal 的开源项目，与两者均无关联。"
          },
          {
            q: "能把笔记本和台式机的数据合并吗？",
            a: "可以，需在同一局域网内：项目介绍了用 `codeburn share --pair` 进行 PIN 配对。"
          },
          {
            q: "Claude Code 删除旧会话会丢失历史吗？",
            a: "项目称每日费用和令牌总量保存在本地；会话级细节会随记录一起丢失。"
          },
          {
            q: "有已知的计价问题吗？",
            a: "我们查看时，有一个未关闭的 issue 称多档定价的模型按第一档计算。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "CodeBurn 适合想免费、本地查看多种 AI 编程工具花费的开发者。请把数字当作估算；如果不想发送使用报告，就在应用中关闭遥测，或只用命令行版本。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[GitHub 仓库](https://github.com/getagentseal/codeburn)：README、遥测字段表、许可证和联网请求。",
          "[发布页面](https://github.com/getagentseal/codeburn/releases)：各版本和安装包。",
          "[配置指南](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md)：本地模型与价格覆盖。",
          "[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015)：分档定价问题报告。",
          "[0.10.1 版本](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) 和 [README](https://github.com/getagentseal/codeburn#readme)，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[claude-devtools 评测](/zh/power-local-llm/claude-devtools-review)：Claude Code 日志查看器。",
          "[Mission Control 评测](/zh/power-local-llm/mission-control-review)：带费用跟踪的智能体控制台。",
          "[Torrix 评测](/zh/power-local-llm/torrix-review)：自托管调用记录与支出上限。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    title: "مراجعة CodeBurn: اعرف تكلفة البرمجة بالذكاء الاصطناعي",
    seoTitle: "مراجعة CodeBurn: اعرف تكلفة البرمجة بالذكاء الاصطناعي",
    intro: "CodeBurn أداة من AgentSeal تقرأ ملفات الجلسات التي تكتبها أدوات البرمجة بالذكاء الاصطناعي وتعرض الرموز والتكلفة التقديرية. تتوفر سطر أوامر وتطبيق سطح مكتب وتطبيق لشريط القوائم أو علبة النظام على Mac وWindows وLinux. تعتمد هذه المراجعة على المستودع وملاحظات الإصدار. صدر الإصدار 0.10.1 في 27 ديسمبر 2026.",
    metaDescription: "مراجعة CodeBurn: تكلفة البرمجة بالذكاء الاصطناعي حسب المشروع والنموذج والفرع من ملفات محلية. مجاني وبلا وسيط، مع الإعداد والقياس عن بعد والقيود.",
    twitterDescription: "مراجعة CodeBurn: تكلفة البرمجة بالذكاء الاصطناعي حسب المشروع والنموذج والفرع من ملفات محلية. مجاني وبلا وسيط، مع الإعداد والقياس عن بعد والقيود.",
    audience: "للمطورين الذين يريدون معرفة أين تذهب الرموز والأموال دون تمرير حركة البيانات عبر وسيط.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة CodeBurn",
    targetKeywords: [
      "مراجعة CodeBurn",
      "تتبع الرموز codeburn",
      "codeburn القياس عن بعد",
      "تكلفة claude code",
      "تتبع تكلفة البرمجة بالذكاء الاصطناعي محليًا"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يعرض CodeBurn من ملفات موجودة على حاسوبك تكلفة كل جلسة برمجة بالذكاء الاصطناعي، حسب المشروع والنموذج والمهمة والفرع.** **هو مجاني برخصة MIT، ولا يحتاج إلى حساب أو مفتاح API، ولا يقف بينك وبين وكيلك.**",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل CodeBurn شيفرتي إلى أي مكان؟",
        answer: "بحسب المشروع لا. يحسب CodeBurn تكلفة جلساتك من ملفات على حاسوبك دون حساب أو وسيط، ولا يرسل المطالبات أو الشيفرة أو أسماء الملفات والمشاريع أبدا. ترسل تطبيقات سطح المكتب وشريط القوائم وعلبة النظام تقارير استخدام مجهولة ما لم توقفها، ولا يرسل سطر الأوامر شيئا.",
        bullets: [
          "مجاني برخصة MIT دون حساب أو مفتاح API.",
          "ليس وسيطًا: يتواصل وكيلك مع مزوده مباشرة.",
          "يحتاج سطر الأوامر إلى Node.js 22.15 أو أحدث."
        ],
        updatedDate: "2027-01-01"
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
        label: "ما هو CodeBurn؟",
        anchor: "what-is-codeburn"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد CodeBurn",
        anchor: "setup"
      },
      {
        label: "العتاد ومتطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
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
            text: "CodeBurn أداة محلية لتتبع التكلفة والرموز تحوّل سجلات أدوات البرمجة بالذكاء الاصطناعي إلى تقارير إنفاق."
          },
          {
            type: "plain-terms",
            text: "تحتفظ مساعدات البرمجة بسجلات، فيقرؤها CodeBurn ويخبرك بما أنفقته وعلى ماذا."
          }
        ],
        items: [
          "صدر الإصدار 0.10.1 في 27 ديسمبر 2026، وحُدّث المستودع في 1 يناير 2027.",
          "التغطية: نحو 40 أداة، منها Claude Code وCodex وGemini CLI وOpenCode.",
          "يمكن احتساب النماذج المحلية كتوفير مقارنة بنموذج مدفوع تختاره.",
          "الجهة المطورة: AgentSeal، مشروع مفتوح المصدر."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع وملاحظات الإصدارات. لم يشغّل PromptQuorum الأداة ولم يقارن أرقامها بفاتورة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**القياس عن بُعد.** يبدأ مفعّلًا في تطبيق سطح المكتب وشريط قوائم macOS، ويسأل تطبيق Windows مرة واحدة. يتضمن التقرير أسماء النماذج والأدوات والمهارات وخوادم MCP التي تستخدمها مع أعداد ضمن نطاقات. يمكن إيقافه من Settings ثم Privacy & data.",
          "**التكاليف تقديرية.** بحسب المشروع تستند المبالغ بالدولار إلى أسعار API المنشورة وليست فاتورة، ويظهر النموذج مجهول السعر دون تسعير.",
          "**اتصالات أخرى بالشبكة.** أسعار النماذج من LiteLLM، وأسعار الصرف إذا اخترت عملة أخرى، وحدود الخطة من المزوّدين الذين سجلت الدخول لديهم، ولتطبيق Grok Build (Cursor سابقا) تصدير استخدام من cursor.com. ومع تفعيل القياس عن بعد يتحقق تطبيق سطح المكتب وشريط القوائم أيضا من رسائل المطوّر.",
          "**المثبّتات.** يقول المشروع إن نسخ Mac موقّعة وموثّقة من Apple، وإن معاينة .msi لتطبيق Windows غير موقّعة ويوصي بمتجر Microsoft.",
          "**الجلسات القديمة.** تبقى المجاميع اليومية، وتضيع تفاصيل الجلسات حين تحذف الأداة سجلاتها."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "ما هو CodeBurn؟",
        content: [
          "**CodeBurn طبقة تقارير فوق السجلات التي تكتبها أدوات البرمجة.** يسعّر كل رمز ويوزع الإنفاق حسب الأداة والنموذج والمشروع والمهمة، ويشير إلى الهدر المحتمل عبر `codeburn optimize`، ويمكنه اختياريًا وضع سقف إنفاق لـ Claude Code."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**CodeBurn مجاني، بالتنزيل أو بأمر npm واحد.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول عليه": "`npx codeburn` أو `npm install -g codeburn` أو `brew install codeburn` (Node.js 22.15+)"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول عليه": "تطبيق لمعالجات Apple أو Intel من [صفحة الإصدارات](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[متجر Microsoft](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (موصى به) أو مثبّت مباشر"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": ".deb أو .rpm أو AppImage من [صفحة الإصدارات](https://github.com/getagentseal/codeburn/releases)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)، MIT"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول عليه": "[صفحة الخصوصية](https://codeburn.app/docs/privacy) المذكورة في README"
          }
        ],
        note: "يقول المشروع إنه لا توجد خطة مدفوعة."
      },
      setup: {
        id: "setup",
        title: "إعداد CodeBurn",
        numberedItems: [
          "ثبّت Node.js 22.15 أو أحدث لسطر الأوامر.",
          "شغّل `npx codeburn` أو ثبّته عبر `npm install -g codeburn`.",
          "إذا فضلت نافذة على الطرفية فثبّت تطبيق سطح المكتب من صفحة الإصدارات أو Microsoft Store.",
          "أوقف القياس عن بعد من Settings ثم Privacy & data إن لم ترغب في التقارير.",
          "حدد اشتراكك، مثلا `codeburn plan set claude-max`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "العتاد ومتطلبات النظام",
        columns: [
          "الجزء",
          "ما يذكره المشروع"
        ],
        rows: [
          {
            "الجزء": "سطر الأوامر",
            "ما يذكره المشروع": "Node.js 22.15 أو أحدث"
          },
          {
            "الجزء": "تطبيق سطح المكتب",
            "ما يذكره المشروع": "نسخ لـ Mac (‏Apple Silicon وIntel) وWindows وLinux"
          },
          {
            "الجزء": "GPU أو نموذج",
            "ما يذكره المشروع": "غير مطلوب؛ لا يشغّل CodeBurn أي نموذج"
          },
          {
            "الجزء": "الحد الأدنى للذاكرة أو القرص",
            "ما يذكره المشروع": "غير مذكور في المصادر المقروءة"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**بحسب وصف المشروع.**"
        ],
        items: [
          "**التفصيل.** التكلفة حسب الأداة والنموذج والمشروع والمهمة، والإنفاق لكل طلب دمج.",
          "**متابعة الاشتراك.** يبين المستهلك منه وهل يتجه الشهر لتجاوزه.",
          "**النماذج المحلية.** يسجل `codeburn model-savings` النموذج المحلي المجاني بلا تكلفة ويعرض تكلفة الرموز نفسها على نموذج مدفوع مرجعي.",
          "**خادم MCP.** يستطيع وكيلك أن يسأل محليًا عبر stdio أين ذهبت رموزه."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يمكن احتساب النموذج المحلي توفيرا.** الأمر `codeburn model-savings \"llama3.1:8b\" gpt-4o` يبقي الاستدعاءات المحلية عند 0 ويعرض ما كانت ستكلفه الرموز نفسها على النموذج المدفوع الذي تسميه. وينطبق فقط على الجلسات التي سجلتها أداة مدعومة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**اكتشاف الهدر.** يسرد `codeburn optimize` ما يستهلك الرموز دون فائدة، مثل خوادم MCP غير المستخدمة.",
          "**مراقبة الحد.** يعرض `codeburn quota` مقدار امتلاء نافذة خطتك.",
          "**وضع سقف للجلسة.** يضيف `codeburn guard install` خطافات اختيارية لـ Claude Code تنبه الجلسة ثم توقفها عند حدود إنفاق يمكنك تغييرها.",
          "**سؤال الوكيل.** يسجل `claude mcp add codeburn -- npx -y codeburn mcp` خادم MCP محليا.",
          "**العرض في المتصفح.** يعرض `codeburn web` الأرقام نفسها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**يقرأ CodeBurn ملفات من قرصك، وبحسب المشروع بلا حساب ولا وسيط.** ولا يرسل سطر الأوامر أي قياسات.",
          "يصف ملف README قياسات التطبيقات حقلًا حقلًا. ويقول المشروع إنه لا يجمع الأوامر أو الشيفرة أو أسماء الملفات أو المشاريع أو المبالغ الدقيقة أو مفاتيح API، وإن المعرّف الوحيد رقم عشوائي يُنشأ على جهازك. ويتضمن التقرير بلدك."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المشروع، وهو يقترح التحقق مما يغادر حاسوبك بمراقب شبكة."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**قراءة المبالغ كفاتورة.** مع الاشتراك هي ما كانت ستكلفه الرموز بأسعار API.",
          "**إغفال الصفوف ذات الصفر.** يظهر النموذج بلا سعر على أنه غير مسعّر؛ ويسردها `codeburn models --unpriced`.",
          "**انتظار التفاصيل القديمة.** تبقى المجاميع اليومية، أما تفاصيل الجلسة فتختفي حين تحذف الأداة سجلاتها.",
          "**الاعتماد على الأسعار المتدرجة.** تفيد [مشكلة](https://github.com/getagentseal/codeburn/issues/2015) مفتوحة بأن النماذج متعددة الشرائح تُسعّر بالشريحة الأولى."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[claude-devtools](/ar/power-local-llm/claude-devtools-review)",
            "المنصات": "Mac وWindows وLinux واستضافة ذاتية",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يقرأ سجلات Claude Code فقط مع استدعاءات الأدوات والوكلاء الفرعيين"
          },
          {
            "التطبيق": "[Mission Control](/ar/power-local-llm/mission-control-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "لوحة تحكم ذاتية الاستضافة توزع المهام على الوكلاء أيضًا"
          },
          {
            "التطبيق": "[Torrix](/ar/power-local-llm/torrix-review)",
            "المنصات": "Mac وWindows وLinux واستضافة ذاتية",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / الشيفرة متاحة للاطلاع",
            "الفرق الأساسي": "يسجل استدعاءات وكلائك مع سقوف إنفاق"
          }
        ],
        note: "اختر CodeBurn لنظرة سريعة على أدوات برمجة كثيرة، واختر غيره لتتبع تطبيقك الخاص."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل لـ CodeBurn صلة بشركة CodeBurn Bt. أو codeburn.hu؟",
            a: "لا. يذكر المشروع أنه مشروع مفتوح المصدر من AgentSeal ولا صلة له بأي منهما."
          },
          {
            q: "هل يمكن جمع بيانات حاسوبين؟",
            a: "نعم على الشبكة المحلية نفسها: يصف المشروع الإقران برقم PIN عبر `codeburn share --pair`."
          },
          {
            q: "هل يضيع سجلي حين يحذف Claude Code الجلسات القديمة؟",
            a: "بحسب المشروع تُحفظ المجاميع اليومية محليًا، وتضيع تفاصيل الجلسات مع السجلات."
          },
          {
            q: "هل هناك ثغرات تسعير معروفة؟",
            a: "كان بلاغ مفتوح وقت التحقق يفيد بأن النماذج متعددة الشرائح تُسعَّر بالشريحة الأولى."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب CodeBurn المطورين الذين يريدون رؤية محلية مجانية لتكلفة البرمجة عبر أدوات عدة. تعامل مع الأرقام كتقديرات، وأوقف القياس عن بُعد في التطبيقات أو اكتفِ بسطر الأوامر إن لم ترد إرسال تقارير."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع GitHub](https://github.com/getagentseal/codeburn): ملف README وجدول القياسات والرخصة والاتصالات.",
          "[الإصدارات](https://github.com/getagentseal/codeburn/releases): النسخ وبرامج التثبيت.",
          "[دليل الإعداد](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): النماذج المحلية وتعديل الأسعار.",
          "[البلاغ 2015](https://github.com/getagentseal/codeburn/issues/2015): عن شرائح الأسعار.",
          "[الإصدار 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1) و[README](https://github.com/getagentseal/codeburn#readme)، قُرئا في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة claude-devtools](/ar/power-local-llm/claude-devtools-review): عارض سجلات Claude Code.",
          "[مراجعة Mission Control](/ar/power-local-llm/mission-control-review): إدارة وكلاء مع تتبع الإنفاق.",
          "[مراجعة Torrix](/ar/power-local-llm/torrix-review): سجل استدعاءات ذاتي الاستضافة وسقوف.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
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
    title: "CodeBurn 리뷰: AI 코딩 비용을 내 PC에서 확인",
    seoTitle: "CodeBurn 리뷰: AI 코딩 비용을 내 PC에서 확인",
    intro: "CodeBurn은 AgentSeal의 도구로 AI 코딩 도구가 남기는 세션 파일을 읽어 토큰 사용량과 예상 비용을 표시합니다. 명령줄, 데스크톱 앱, Mac·Windows·Linux용 메뉴 막대 또는 트레이 앱이 있습니다. 이 리뷰는 저장소와 릴리스 노트를 바탕으로 합니다. 버전 0.10.1은 2026년 12월 27일에 출시되었습니다.",
    metaDescription: "CodeBurn 리뷰: 로컬 세션 파일로 AI 코딩 비용을 프로젝트, 모델, 브랜치별로 확인합니다. 무료이며 프록시가 없습니다. 설치, 원격 측정 설정과 한계 정리.",
    twitterDescription: "CodeBurn 리뷰: 로컬 세션 파일로 AI 코딩 비용을 프로젝트, 모델, 브랜치별로 확인합니다. 무료이며 프록시가 없습니다. 설치, 원격 측정 설정과 한계 정리.",
    audience: "프록시를 거치지 않고 토큰과 비용이 어디에 쓰이는지 알고 싶은 개발자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CodeBurn 리뷰",
    targetKeywords: [
      "CodeBurn 리뷰",
      "codeburn 토큰 추적",
      "codeburn 원격 측정",
      "claude code 비용 확인",
      "로컬 ai 코딩 비용 모니터"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodeBurn은 컴퓨터에 있는 기록으로 AI 코딩 세션마다 든 비용을 프로젝트, 모델, 작업, 브랜치별로 보여 줍니다.** **MIT 라이선스 무료이며 계정이나 API 키가 필요 없고 에이전트 사이에 끼어들지 않습니다.**",
    quickAnswerTop: {
      ko: {
        question: "CodeBurn이 내 코드를 어딘가로 보내나요?",
        answer: "프로젝트에 따르면 보내지 않습니다. CodeBurn은 계정이나 프록시 없이 PC의 파일로 세션 비용을 계산하며 프롬프트, 코드, 파일 이름, 프로젝트 이름은 전송하지 않습니다. 데스크톱, 메뉴 막대, 트레이 앱은 끄지 않으면 익명 사용 보고를 보내고 명령줄 버전은 보내지 않습니다.",
        bullets: [
          "MIT 라이선스로 무료이며 계정이나 API 키가 필요 없습니다.",
          "프록시가 아니므로 에이전트는 제공업체와 직접 통신합니다.",
          "명령줄은 Node.js 22.15 이상이 필요합니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "CodeBurn란?",
        anchor: "what-is-codeburn"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "CodeBurn 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어와 시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 앱과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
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
            text: "CodeBurn은 AI 코딩 도구의 기록을 지출 보고서로 바꾸는 로컬 비용·토큰 추적기입니다."
          },
          {
            type: "plain-terms",
            text: "코딩 도우미가 남긴 기록을 읽어 무엇에 얼마를 썼는지 알려 줍니다."
          }
        ],
        items: [
          "버전 0.10.1은 2026년 12월 27일 출시되었고 저장소는 2027년 1월 1일에도 갱신되었습니다.",
          "지원: Claude Code, Codex, Gemini CLI, OpenCode 등 약 40개 도구.",
          "로컬 모델은 지정한 유료 모델 대비 절약액으로 계산할 수 있습니다.",
          "개발사: AgentSeal의 오픈소스 프로젝트."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소와 릴리스 노트를 바탕으로 합니다. PromptQuorum은 CodeBurn을 실행하거나 청구서와 대조하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전에 확인할 것",
        items: [
          "**원격 측정.** 데스크톱 앱과 macOS 메뉴 막대는 켜진 상태로 시작하고 Windows 트레이는 한 번 묻습니다. 보고에는 사용한 모델, 도구, 스킬, MCP 서버 이름과 구간으로 묶은 횟수가 들어갑니다. Settings의 Privacy & data에서 끌 수 있습니다.",
          "**비용은 추정치.** 프로젝트에 따르면 달러 금액은 공개 API 가격 기준이며 청구서가 아닙니다. 가격을 모르는 모델은 미책정으로 표시됩니다.",
          "**그 밖의 네트워크 통신.** LiteLLM의 모델 가격, 다른 통화를 고르면 환율, 로그인한 제공업체의 요금제 한도, Grok Build(구 Cursor) 데스크톱 앱의 경우 cursor.com의 사용 내역 내보내기가 있습니다. 원격 측정이 켜져 있으면 데스크톱 앱과 메뉴 막대가 제작자 알림도 확인합니다.",
          "**설치 파일.** 프로젝트는 Mac 빌드가 서명·공증되었다고 밝힙니다. Windows 트레이 .msi 미리보기는 서명이 없어 Microsoft Store를 권장합니다.",
          "**오래된 세션.** 일별 합계는 남지만 도구가 기록을 지우면 세션별 상세는 사라집니다."
        ]
      },
      overview: {
        id: "what-is-codeburn",
        title: "CodeBurn란?",
        content: [
          "**CodeBurn은 AI 코딩 도구의 기록 위에 얹는 보고 계층입니다.** 토큰마다 가격을 매겨 도구, 모델, 프로젝트, 작업별로 지출을 나누고, `codeburn optimize`로 낭비 가능성을 알려 주며, 선택적으로 Claude Code에 지출 한도를 둘 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**CodeBurn은 무료이며 내려받거나 npm 명령 한 줄로 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "명령줄",
            "받는 방법": "`npx codeburn`, `npm install -g codeburn`, `brew install codeburn` (Node.js 22.15+)"
          },
          {
            "항목": "Mac",
            "받는 방법": "[릴리스 페이지](https://github.com/getagentseal/codeburn/releases)의 Apple 실리콘 또는 Intel용 앱"
          },
          {
            "항목": "Windows",
            "받는 방법": "[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)(권장) 또는 직접 설치 파일"
          },
          {
            "항목": "Linux",
            "받는 방법": "[릴리스 페이지](https://github.com/getagentseal/codeburn/releases)의 .deb, .rpm, AppImage"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[codeburn.app](https://codeburn.app/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT"
          },
          {
            "항목": "개인정보",
            "받는 방법": "README가 안내하는 [개인정보 페이지](https://codeburn.app/docs/privacy)"
          }
        ],
        note: "프로젝트는 유료 등급이 없다고 밝힙니다."
      },
      setup: {
        id: "setup",
        title: "CodeBurn 설치 방법",
        numberedItems: [
          "명령줄용으로 Node.js 22.15 이상을 설치합니다.",
          "`npx codeburn`를 실행하거나 `npm install -g codeburn`로 설치합니다.",
          "창으로 쓰려면 릴리스 페이지나 Microsoft Store에서 데스크톱 앱을 설치합니다.",
          "사용 보고를 원하지 않으면 Settings의 Privacy & data에서 원격 측정을 끕니다.",
          "구독 중인 요금제를 등록합니다. 예: `codeburn plan set claude-max`"
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어와 시스템 요구 사항",
        columns: [
          "항목",
          "프로젝트의 설명"
        ],
        rows: [
          {
            "항목": "명령줄",
            "프로젝트의 설명": "Node.js 22.15 이상"
          },
          {
            "항목": "데스크톱 앱",
            "프로젝트의 설명": "Mac(Apple Silicon, Intel), Windows, Linux 빌드"
          },
          {
            "항목": "GPU나 모델",
            "프로젝트의 설명": "필요 없음. CodeBurn은 AI 모델을 실행하지 않습니다"
          },
          {
            "항목": "최소 RAM·디스크",
            "프로젝트의 설명": "확인한 출처에 없음"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**프로젝트의 설명입니다.**"
        ],
        items: [
          "**비용 분석.** 도구, 모델, 프로젝트, 작업별 비용과 풀 리퀘스트별 지출.",
          "**구독 추적.** 요금제를 얼마나 썼는지, 이번 달 초과할 흐름인지 보여 줍니다.",
          "**로컬 모델.** `codeburn model-savings`는 무료 로컬 모델을 비용 0으로 두고 유료 기준 모델이었다면 얼마였을지 보여 줍니다.",
          "**MCP 서버.** 에이전트가 stdio로 로컬에서 토큰 사용처를 물을 수 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**로컬 모델은 절약분으로 집계할 수 있습니다.** `codeburn model-savings \"llama3.1:8b\" gpt-4o`는 로컬 호출을 0으로 두고 같은 토큰을 지정한 유료 모델에서 썼을 때의 비용을 보여 줍니다. 지원하는 코딩 도구가 기록한 세션에만 적용됩니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**낭비 찾기.** `codeburn optimize`는 쓰지 않는 MCP 서버처럼 효과 없이 토큰을 쓰는 항목을 나열합니다.",
          "**한도 확인.** `codeburn quota`로 요금제 구간이 얼마나 찼는지 봅니다.",
          "**세션 상한.** `codeburn guard install`은 바꿀 수 있는 지출 한도에서 경고한 뒤 멈추는 선택형 Claude Code 훅을 추가합니다.",
          "**에이전트에게 묻기.** `claude mcp add codeburn -- npx -y codeburn mcp`로 로컬 MCP 서버를 등록합니다.",
          "**브라우저로 보기.** `codeburn web`에서도 같은 수치를 볼 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**CodeBurn은 디스크의 파일을 읽으며, 프로젝트에 따르면 계정도 프록시도 없습니다.** 명령줄은 원격 측정을 보내지 않습니다.",
          "앱 원격 측정 항목은 README에 하나씩 적혀 있습니다. 프롬프트, 코드, 파일·프로젝트 이름, 정확한 금액, API 키는 수집하지 않으며 식별자는 기기에서 만든 무작위 ID뿐이라고 합니다. 국가 정보는 포함됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "위 내용은 프로젝트의 설명입니다. 컴퓨터에서 나가는 데이터는 네트워크 모니터로 확인해 보라고 안내합니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**금액을 청구서로 읽기.** 구독에서는 API 가격으로 환산한 값입니다.",
          "**0원 행 지나치기.** 가격이 없는 모델은 미책정으로 표시되며 `codeburn models --unpriced`로 확인합니다.",
          "**오래된 세부 기록 기대.** 일별 합계는 남지만 도구가 기록을 지우면 세션별 내용은 사라집니다.",
          "**구간 가격에 의존.** 열려 있는 [이슈](https://github.com/getagentseal/codeburn/issues/2015)는 가격 구간이 여러 개인 모델이 첫 구간 가격으로 계산된다고 보고합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[claude-devtools](/ko/power-local-llm/claude-devtools-review)",
            "플랫폼": "Mac, Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Claude Code 기록 전용, 도구 호출과 하위 에이전트 트리 표시"
          },
          {
            "앱": "[Mission Control](/ko/power-local-llm/mission-control-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "에이전트 작업 배분까지 하는 자체 호스팅 대시보드"
          },
          {
            "앱": "[Torrix](/ko/power-local-llm/torrix-review)",
            "플랫폼": "Mac, Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "부분 유료 / 소스 공개형",
            "주요 차이": "자체 에이전트 호출을 기록하고 지출 상한 설정"
          }
        ],
        note: "여러 코딩 도구를 빠르게 보려면 CodeBurn, 내 애플리케이션 추적이 필요하면 다른 도구를 고르십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "원화로 볼 수 있나요?",
            a: "프로젝트는 달러 외 통화를 설정할 수 있고 환율은 Frankfurter에서 가져온다고 설명합니다. 원화로 보더라도 실제 청구액이 아니라 공개 API 가격의 환산치입니다."
          },
          {
            q: "CodeBurn Bt.나 codeburn.hu와 관련이 있나요?",
            a: "없습니다. AgentSeal의 오픈소스 프로젝트이며 두 곳과 무관하다고 밝힙니다."
          },
          {
            q: "노트북과 데스크톱을 합칠 수 있나요?",
            a: "같은 로컬 네트워크에서 가능합니다. `codeburn share --pair`로 PIN 페어링합니다."
          },
          {
            q: "알려진 가격 계산 문제가 있나요?",
            a: "확인 시점에, 가격 구간이 여럿인 모델이 첫 구간 가격으로 계산된다는 이슈가 열려 있었습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "CodeBurn은 여러 AI 코딩 도구의 비용을 무료로 로컬에서 보려는 개발자에게 맞습니다. 수치는 추정치로 보고, 사용 보고를 보내고 싶지 않다면 앱에서 원격 측정을 끄거나 명령줄만 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub 저장소](https://github.com/getagentseal/codeburn): README, 원격 측정 표, 라이선스, 통신 내역.",
          "[릴리스](https://github.com/getagentseal/codeburn/releases): 버전과 설치 파일.",
          "[설정 안내](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): 로컬 모델과 가격 재정의.",
          "[이슈 2015](https://github.com/getagentseal/codeburn/issues/2015): 구간 가격 관련 보고.",
          "[릴리스 0.10.1](https://github.com/getagentseal/codeburn/releases/tag/v0.10.1)와 [README](https://github.com/getagentseal/codeburn#readme), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[claude-devtools 리뷰](/ko/power-local-llm/claude-devtools-review): Claude Code 로그 뷰어.",
          "[Mission Control 리뷰](/ko/power-local-llm/mission-control-review): 비용 추적이 있는 에이전트 관리.",
          "[Torrix 리뷰](/ko/power-local-llm/torrix-review): 자체 호스팅 호출 기록과 상한.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
