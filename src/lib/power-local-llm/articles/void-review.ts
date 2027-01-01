// Void Review — the rebuilt Void desktop app (Glass Devtools, Inc.)
// Slug: void-review
// Sources (read 2026-12-25, re-checked 2027-01-01, no hands-on testing): voideditor.com (home, pricing, privacy and terms last updated 2026-12-19),
// github.com/voideditor/void (README, LICENSE, releases, source: welcome/Welcome.tsx, main/account.ts, providers/local.ts,
// dictation.ts, electron-builder.yml) and legacy.voideditor.com. The old VS Code-based editor is a different, legacy app.
// No country stated in privacy/terms -> no HQ flag. US-dollar amount = vendor-billed Team plan (fallback note in de/fr/es/ja/pt/ko).
// Last upstream update: 2027-01-01 (release v0.2.86) -> not stale.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    originalSource: "https://voideditor.com",
    nugget: {
      angle: "agent teams with local models",
      fact: "The website describes a manager agent that splits work among several agents, and the source code looks for a running Ollama, LM Studio or vLLM.",
      sourceUrl: "https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts",
      readDate: "2027-01-01"
    },
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Void Editor Review: AI Agent Teams With Local Models",
    seoTitle: "Void Editor Review: AI Agent Teams With Local Models",
    intro: "Void is an MIT-licensed desktop app for working with AI coding agents, made by Glass Devtools. The current app is not the VS Code fork that carried the name before. This review uses the [website](https://voideditor.com), the [repository](https://github.com/voideditor/void) and the privacy policy and terms, read on 1 January 2027.",
    metaDescription: "Void Editor review: run a team of AI coding agents with Ollama, LM Studio or vLLM. Setup, downloads, price, account, analytics and alternatives.",
    twitterDescription: "Void Editor review: run a team of AI coding agents with Ollama, LM Studio or vLLM. Setup, downloads, price, account, analytics and alternatives.",
    audience: "Developers who know Void as a VS Code fork, or want an open-source coding-agent app, and need to know what it requires today.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void editor review",
    targetKeywords: [
      "void editor review",
      "void ai editor",
      "void editor account",
      "void editor ollama",
      "void ide glass devtools",
      "void editor vs old void"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Void runs teams of AI coding agents, led by a manager agent, and can use the models of a running Ollama, LM Studio or vLLM, according to its [website](https://voideditor.com) and [source code](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts).** **It is an open-source desktop app for macOS, Windows and Linux that asks you to sign up or log in first; the older editor based on VS Code is now labelled legacy.**",
    quickAnswerTop: {
      en: {
        question: "Can Void use local models, and do you need an account?",
        answer: "Yes to both. The [source code](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) shows it looks for a running Ollama, LM Studio or vLLM, and a signed-out app shows a [sign-up or log-in screen](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx) before the workspace opens. The website’s “without an account” wording is about browsing and downloading.",
        bullets: [
          "Sign-up is offered with Google or with email and a password.",
          "Individual use is listed as free.",
          "Local runtimes can be connected afterwards."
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
        label: "Before You Install Void",
        anchor: "before-you-install"
      },
      {
        label: "What Is Void?",
        anchor: "what-is-void"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Void",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What Void Does",
        anchor: "key-features"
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
            text: "Void is a desktop workspace where several AI agents work on your code, with chats and memories that a team can sync."
          },
          {
            type: "plain-terms",
            text: "You install the app, sign in, connect a model or coding agent, and give it tasks; what leaves your computer depends on the model and on your sharing settings."
          }
        ],
        items: [
          "Last update: version 0.2.86 was released on 1 January 2027.",
          "Licence and maker: MIT, Glass Devtools, Inc.",
          "Price: free for individuals; the Team plan is US$20 per seat per month with the first seat free.",
          "Installers: DMG for Mac, an EXE for Windows, AppImage and DEB for Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Source-based review: no installation, no benchmark, no code audit by PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Void",
        content: "**Check these points before installing, especially for work code.**",
        items: [
          "Analytics: the [privacy policy](https://voideditor.com/privacy) says desktop analytics is on by default, sends model names and token counts to PostHog in the United States without prompt text or source code, and can be turned off under Settings.",
          "Team sharing: once switched on, eligible sessions in team GitHub projects are shared by default; choose “Just me” to keep one private.",
          "Agent permissions: the [terms](https://voideditor.com/terms) say agents can edit files, run commands and push or merge code, and that some actions can run without asking again.",
          "Old Void: the new app uses a different app identity and data folder, so it does not replace the [legacy editor](https://legacy.voideditor.com).",
          "Alternatives: [Zed](/power-local-llm/zed-review) for a full code editor, [opencode](/power-local-llm/opencode-review) for a terminal agent, [Cline](/power-local-llm/cline-review) for an agent inside VS Code."
        ],
        note: "From the policy, terms and source code, read on 1 January 2027."
      },
      overview: {
        id: "what-is-void",
        title: "What Is Void?",
        content: [
          "**Void’s own site calls it an AI IDE for humans and agents: a manager agent splits work among several agents, and tasks appear on a shared board.**",
          "The [repository](https://github.com/voideditor/void) states that the earlier version was built on VS Code and remains on a legacy branch and in a backup repository. People who search for “Void editor” may still find descriptions of that older product."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Void is downloaded from the GitHub Releases page as an installer for each operating system.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "DMG for Apple silicon, Intel or universal: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Windows",
            "How to get it": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Linux",
            "How to get it": "AppImage or DEB for x86_64 and arm64: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Website",
            "How to get it": "[voideditor.com](https://voideditor.com)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "No terminal is needed for the installers. Model or agent subscriptions are billed by their providers."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Void",
        content: [
          "**From the [release notes](https://github.com/voideditor/void/releases/tag/v0.2.86) and the source code.**"
        ],
        numberedItems: [
          "Download the installer for your system from [Releases](https://github.com/voideditor/void/releases/latest): DMG, EXE, AppImage or DEB.",
          "On Linux with the AppImage, make the file executable with `chmod +x`.",
          "Open Void and sign up with Google or with email and a password.",
          "Connect a model or agent: a running Ollama, LM Studio or vLLM is detected; you can also add an OpenAI-compatible API or use the bundled Claude Code and Codex tools.",
          "Give an agent its first task."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**From the [release files](https://github.com/voideditor/void/releases/tag/v0.2.86) and the source code.**"
        ],
        items: [
          "**Installers:** macOS on Apple silicon and Intel, Windows, and Linux on x86_64 and arm64.",
          "**Voice dictation:** only Apple silicon Macs on macOS 26 or newer.",
          "**Local models:** memory and GPU needs depend on the runtime and model you choose."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**The [source code](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) looks for these runtimes on your computer.**"
        ],
        items: [
          "**Ollama:** `127.0.0.1:11434` or the address in `OLLAMA_HOST`; models that support tool calls are listed.",
          "**LM Studio:** `127.0.0.1:1234`.",
          "**vLLM:** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "What Void Does",
        content: [
          "**From the website, repository and source code.**"
        ],
        items: [
          "**Local models.** Per the [source](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), Void looks for a running Ollama, LM Studio or vLLM at their default addresses; for Ollama it lists models that support tool calls.",
          "**Other providers.** Any OpenAI-compatible API can be added, and the builds bundle the Claude Code and Codex command-line tools.",
          "**Agent swarms.** A manager agent coordinates several agents, and reviewer agents check changes.",
          "**Shared memory.** Agents save project notes that stay local until you share the session with a team.",
          "**Voice dictation.** It runs on the device; the source limits it to Apple silicon Macs on macOS 26 or newer."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**Examples based on the described features.**"
        ],
        items: [
          "**A larger task:** the manager agent splits it among several agents, and you follow them on the shared board.",
          "**Checking changes:** reviewer agents look over what other agents wrote.",
          "**Local replies:** pick a model from Ollama so answers are generated on your computer; sign-in and team sync still go online."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Based on the [privacy policy](https://voideditor.com/privacy), release notes and source code.**"
        ],
        items: [
          "**Leaving sharing at the default:** in team GitHub projects, choose “Just me” for private sessions.",
          "**Forgetting analytics:** it is on by default; turn it off under Settings if you prefer.",
          "**Missing Ollama model:** a model without tool support is not listed.",
          "**AppImage does not start:** make it executable first."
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
            App: "[Zed](/power-local-llm/zed-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / GPL and Apache",
            "Key difference": "Full editor with agent mode, not only an agent workspace"
          },
          {
            App: "[opencode](/power-local-llm/opencode-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free core / MIT",
            "Key difference": "Terminal-first coding agent"
          },
          {
            App: "[Cline](/power-local-llm/cline-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Extension inside VS Code and JetBrains"
          }
        ],
        note: "Check each project’s current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Void work fully offline with local models?",
            a: "Not as far as the sources show: Void detects local runtimes, but sign-in, team sync and analytics use online services."
          },
          {
            q: "Where is the old Void editor?",
            a: "It is offered on legacy.voideditor.com and in the void-legacy repository; community continuations are linked from the main repository."
          },
          {
            q: "What does Void store locally and what goes to the cloud?",
            a: "The privacy policy says project settings and chat history stay on your computer, while team sharing syncs sessions through Supabase."
          },
          {
            q: "Does the free plan sync with a team?",
            a: "The terms describe a seven-day trial of unlimited team sync, after which new shared messages stay on your device until the team upgrades."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Void is worth a look if you want an open-source workspace for several coding agents and can accept an account. It can use local models, but it asks for an account, so it is not an account-free, offline-first editor, and it is a different product from the Void that many guides describe. Turn analytics off if you prefer, set sharing to “Just me” for private work and keep agent permissions tight. If you want the classic editor experience, look at Zed or Cline."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[voideditor.com](https://voideditor.com) — product description",
          "[voideditor/void](https://github.com/voideditor/void) — README, licence and source code",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1 January 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — account, analytics, sharing and agent permissions",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — plans and the older editor"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Zed Review](/power-local-llm/zed-review) — a code editor with agent mode.",
          "[opencode Review](/power-local-llm/opencode-review) — a terminal coding agent.",
          "[Cline Review](/power-local-llm/cline-review) — an agent inside your existing editor.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Void Editor Review: AI Agent Teams With Local Models",
      description: "Void Editor review: run a team of AI coding agents with Ollama, LM Studio or vLLM. Setup, downloads, price, account, analytics and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/void-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers evaluating an open-source AI coding app"
      },
      about: [
        {
          "@type": "Thing",
          name: "Void"
        },
        {
          "@type": "Thing",
          name: "Glass Devtools"
        },
        {
          "@type": "Thing",
          name: "AI coding agents"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/void-review"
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
          name: "Void Review",
          item: "https://www.promptquorum.com/power-local-llm/void-review"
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
    title: "Void Editor Rezension: Agenten-Teams mit lokalen Modellen",
    seoTitle: "Void Editor Rezension: Agenten-Teams mit lokalen Modellen",
    intro: "Void ist eine Desktop-App unter MIT-Lizenz für die Arbeit mit KI-Coding-Agenten, entwickelt von Glass Devtools. Die heutige App ist nicht der VS-Code-Fork, der früher so hieß. Grundlage sind [Website](https://voideditor.com), [Repository](https://github.com/voideditor/void), Datenschutzerklärung und Nutzungsbedingungen, gelesen am 1. Januar 2027.",
    metaDescription: "Void Editor Rezension: KI-Coding-Agenten im Team mit Ollama, LM Studio oder vLLM. Einrichtung, Downloads, Preis, Konto, Analyse und Alternativen.",
    twitterDescription: "Void Editor Rezension: KI-Coding-Agenten im Team mit Ollama, LM Studio oder vLLM. Einrichtung, Downloads, Preis, Konto, Analyse und Alternativen.",
    audience: "Für Entwickler, die Void als VS-Code-Fork kennen oder eine quelloffene Agenten-App suchen und wissen müssen, was sie heute verlangt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void editor rezension",
    targetKeywords: [
      "void editor rezension",
      "void ki editor",
      "void editor konto",
      "void editor ollama",
      "void ide glass devtools",
      "void editor neu alt"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Void lässt laut [Website](https://voideditor.com) und [Quellcode](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) Teams von KI-Coding-Agenten unter einem Manager-Agenten arbeiten und kann die Modelle eines laufenden Ollama, LM Studio oder vLLM nutzen.** **Es ist eine quelloffene Desktop-App für macOS, Windows und Linux, die zuerst eine Registrierung oder Anmeldung verlangt; der frühere Editor auf VS-Code-Basis gilt jetzt als Legacy.**",
    quickAnswerTop: {
      de: {
        question: "Nutzt Void lokale Modelle, und braucht man ein Konto?",
        answer: "Beides: ja. Laut [Quellcode](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) sucht die App nach einem laufenden Ollama, LM Studio oder vLLM, und ohne Anmeldung erscheint vor dem Arbeitsbereich ein [Fenster zum Registrieren oder Einloggen](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx). Die Website meint mit „ohne Konto“ das Stöbern und Herunterladen.",
        bullets: [
          "Registrierung mit Google oder mit E-Mail und Passwort.",
          "Die Einzelnutzung wird als kostenlos geführt.",
          "Lokale Laufzeiten lassen sich danach verbinden."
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
        label: "Bevor Sie Void installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Void?",
        anchor: "what-is-void"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Void ein",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Was Void kann",
        anchor: "key-features"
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
            text: "Void ist ein Desktop-Arbeitsplatz, an dem mehrere KI-Agenten an Ihrem Code arbeiten und ein Team Chats und Erinnerungen synchronisieren kann."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, melden sich an, verbinden ein Modell oder einen Coding-Agenten und geben Aufgaben; was Ihren Rechner verlässt, hängt vom Modell und von den Freigaben ab."
          }
        ],
        items: [
          "Letztes Update: Version 0.2.86 erschien am 1. Januar 2027.",
          "Lizenz und Anbieter: MIT, Glass Devtools, Inc.",
          "Preis: für Einzelpersonen kostenlos; der Team-Tarif kostet 20 US-Dollar pro Platz und Monat, der erste Platz ist frei.",
          "Installer: DMG für den Mac, EXE für Windows, AppImage und DEB für Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Quellenbasierte Rezension: keine Installation, kein Benchmark, kein Code-Audit durch PromptQuorum. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Void installieren",
        content: "**Prüfen Sie diese Punkte vor der Installation, besonders bei beruflichem Code.**",
        items: [
          "Analyse: Laut [Datenschutzerklärung](https://voideditor.com/privacy) ist die Desktop-Analyse standardmäßig an, sendet Modellnamen und Token-Zahlen ohne Prompt-Text und Quellcode an PostHog in den USA und lässt sich in den Einstellungen abschalten.",
          "Team-Freigabe: Ist sie aktiviert, werden geeignete Sitzungen in Team-GitHub-Projekten standardmäßig geteilt; mit „Just me“ bleibt eine privat.",
          "Agentenrechte: Laut [Nutzungsbedingungen](https://voideditor.com/terms) können Agenten Dateien bearbeiten, Befehle ausführen und Code pushen oder mergen, manches ohne erneute Rückfrage.",
          "Altes Void: Die neue App hat eine eigene App-Kennung und einen eigenen Datenordner und ersetzt den [Legacy-Editor](https://legacy.voideditor.com) nicht.",
          "Alternativen: [Zed](/de/power-local-llm/zed-review) als vollwertiger Editor, [opencode](/de/power-local-llm/opencode-review) als Terminal-Agent, [Cline](/de/power-local-llm/cline-review) als Agent in VS Code."
        ],
        note: "Aus Erklärung, Bedingungen und Quellcode, gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-void",
        title: "Was ist Void?",
        content: [
          "**Die eigene Website nennt Void eine KI-IDE für Menschen und Agenten: Ein Manager-Agent verteilt die Arbeit, Aufgaben erscheinen auf einem gemeinsamen Board.**",
          "Laut [Repository](https://github.com/voideditor/void) basierte die frühere Version auf VS Code und liegt in einem Legacy-Zweig und einem Sicherungs-Repository. Wer nach „Void Editor“ sucht, findet oft noch Beschreibungen dieses alten Produkts."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Void wird von der GitHub-Releases-Seite als Installer je Betriebssystem geladen.**"
        ],
        columns: [
          "Variante",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Variante: "macOS",
            "So bekommen Sie es": "DMG für Apple Silicon, Intel oder universal: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Variante: "Windows",
            "So bekommen Sie es": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Variante: "Linux",
            "So bekommen Sie es": "AppImage oder DEB für x86_64 und arm64: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Variante: "Website",
            "So bekommen Sie es": "[voideditor.com](https://voideditor.com)"
          },
          {
            Variante: "Datenschutz",
            "So bekommen Sie es": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            Variante: "Quellcode",
            "So bekommen Sie es": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "Für die Installer ist kein Terminal nötig. Modell- oder Agenten-Abos rechnet der jeweilige Anbieter ab."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Void ein",
        content: [
          "**Laut [Versionshinweisen](https://github.com/voideditor/void/releases/tag/v0.2.86) und Quellcode.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Ihr System von [Releases](https://github.com/voideditor/void/releases/latest): DMG, EXE, AppImage oder DEB.",
          "Unter Linux die AppImage-Datei mit `chmod +x` ausführbar machen.",
          "Void öffnen und mit Google oder mit E-Mail und Passwort registrieren.",
          "Modell oder Agent verbinden: Ein laufendes Ollama, LM Studio oder vLLM wird erkannt; außerdem lassen sich eine OpenAI-kompatible API oder die mitgelieferten Werkzeuge Claude Code und Codex nutzen.",
          "Einem Agenten die erste Aufgabe geben."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Laut [Release-Dateien](https://github.com/voideditor/void/releases/tag/v0.2.86) und Quellcode.**"
        ],
        items: [
          "**Installer:** macOS mit Apple Silicon und Intel, Windows sowie Linux mit x86_64 und arm64.",
          "**Spracheingabe:** nur Macs mit Apple Silicon ab macOS 26.",
          "**Lokale Modelle:** Speicher- und GPU-Bedarf hängen von Laufzeit und Modell ab."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Laut [Quellcode](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) sucht die App auf Ihrem Rechner nach diesen Laufzeiten.**"
        ],
        items: [
          "**Ollama:** `127.0.0.1:11434` oder die Adresse in `OLLAMA_HOST`; aufgelistet werden Modelle mit Tool-Aufrufen.",
          "**LM Studio:** `127.0.0.1:1234`.",
          "**vLLM:** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "Was Void kann",
        content: [
          "**Angaben aus Website, Repository und Quellcode.**"
        ],
        items: [
          "**Lokale Modelle.** Laut [Quellcode](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) sucht Void nach laufendem Ollama, LM Studio oder vLLM an den Standardadressen; bei Ollama werden Modelle mit Tool-Aufrufen gelistet.",
          "**Weitere Anbieter.** Jede OpenAI-kompatible API lässt sich ergänzen; die Builds enthalten die Kommandozeilenwerkzeuge Claude Code und Codex.",
          "**Agenten-Schwärme.** Ein Manager-Agent koordiniert mehrere Agenten, Prüf-Agenten kontrollieren Änderungen.",
          "**Gemeinsames Gedächtnis.** Agenten speichern Projektnotizen, die lokal bleiben, bis Sie die Sitzung mit einem Team teilen.",
          "**Diktat.** Es läuft auf dem Gerät; der Quellcode beschränkt es auf Apple-Silicon-Macs ab macOS 26."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Beispiele auf Basis der beschriebenen Funktionen.**"
        ],
        items: [
          "**Größere Aufgabe:** Der Manager-Agent verteilt sie auf mehrere Agenten, die Sie auf dem gemeinsamen Board verfolgen.",
          "**Änderungen prüfen:** Reviewer-Agenten kontrollieren, was andere Agenten geschrieben haben.",
          "**Lokale Antworten:** Wählen Sie ein Modell aus Ollama, dann entstehen die Antworten auf Ihrem Rechner; Anmeldung und Team-Sync laufen weiter online."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Nach [Datenschutzerklärung](https://voideditor.com/privacy), Versionshinweisen und Quellcode.**"
        ],
        items: [
          "**Freigabe auf Standard lassen:** In Team-Projekten auf GitHub für private Sitzungen „Just me“ wählen.",
          "**Analyse vergessen:** Sie ist standardmäßig an; bei Bedarf in den Einstellungen abschalten.",
          "**Ollama-Modell fehlt:** Modelle ohne Tool-Unterstützung werden nicht aufgelistet.",
          "**AppImage startet nicht:** Zuerst ausführbar machen."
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
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Zed](/de/power-local-llm/zed-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / GPL und Apache",
            Hauptunterschied: "Vollwertiger Editor mit Agentenmodus"
          },
          {
            App: "[opencode](/de/power-local-llm/opencode-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kern kostenlos / MIT",
            Hauptunterschied: "Coding-Agent im Terminal"
          },
          {
            App: "[Cline](/de/power-local-llm/cline-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            Hauptunterschied: "Erweiterung in VS Code und JetBrains"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen je Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann Void mit lokalen Modellen ganz offline arbeiten?",
            a: "Nach den Quellen nicht: Void erkennt lokale Laufzeiten, doch Anmeldung, Team-Sync und Analyse nutzen Onlinedienste."
          },
          {
            q: "Wo ist der alte Void-Editor?",
            a: "Er wird unter legacy.voideditor.com und im Repository void-legacy angeboten; Community-Fortführungen sind im Haupt-Repository verlinkt."
          },
          {
            q: "Was bleibt lokal, was geht in die Cloud?",
            a: "Laut Datenschutzerklärung bleiben Projekteinstellungen und Chatverlauf auf Ihrem Rechner, die Team-Freigabe synchronisiert Sitzungen über Supabase."
          },
          {
            q: "Synchronisiert der Gratistarif im Team?",
            a: "Die Bedingungen nennen eine siebentägige Testphase mit unbegrenztem Sync; danach bleiben neue geteilte Nachrichten lokal, bis das Team upgradet."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Void lohnt einen Blick, wenn Sie einen quelloffenen Arbeitsplatz für mehrere Coding-Agenten wollen und ein Konto akzeptieren. Lokale Modelle gehen, ein kontofreier Offline-Editor ist es aber nicht, und es ist ein anderes Produkt als das Void vieler Anleitungen. Schalten Sie bei Bedarf die Analyse ab, stellen Sie für Privates „Just me“ ein und halten Sie die Agentenrechte eng. Wer den klassischen Editor sucht, sieht sich Zed oder Cline an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[voideditor.com](https://voideditor.com) — Produktbeschreibung",
          "[voideditor/void](https://github.com/voideditor/void) — README, Lizenz und Quellcode",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1. Januar 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — Konto, Analyse, Freigabe und Agentenrechte",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — Tarife und der alte Editor"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Zed Review](/de/power-local-llm/zed-review) — ein Code-Editor mit Agentenmodus.",
          "[opencode Review](/de/power-local-llm/opencode-review) — ein Coding-Agent fürs Terminal.",
          "[Cline Review](/de/power-local-llm/cline-review) — ein Agent im vorhandenen Editor.",
          "[Local LLM Software Directory](/de/directory) — der Katalog lokaler KI-Tools."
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
    title: "Avis Void Editor : des équipes d’agents et modèles locaux",
    seoTitle: "Avis Void Editor : des équipes d’agents et modèles locaux",
    intro: "Void est une application de bureau sous licence MIT pour travailler avec des agents de code IA, éditée par Glass Devtools. L’application actuelle n’est pas le fork de VS Code qui portait ce nom auparavant. Cet avis s’appuie sur le [site](https://voideditor.com), le [dépôt](https://github.com/voideditor/void), la politique de confidentialité et les conditions, lus le 1er janvier 2027.",
    metaDescription: "Avis Void Editor : des agents de code en équipe avec Ollama, LM Studio ou vLLM. Installation, téléchargements, prix, compte, données et alternatives.",
    twitterDescription: "Avis Void Editor : des agents de code en équipe avec Ollama, LM Studio ou vLLM. Installation, téléchargements, prix, compte, données et alternatives.",
    audience: "Aux développeurs qui connaissent Void comme fork de VS Code ou cherchent une application d’agents ouverte et veulent savoir ce qu’elle exige.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void editor avis",
    targetKeywords: [
      "void editor avis",
      "void éditeur ia",
      "void compte obligatoire",
      "void ollama",
      "void ide glass devtools",
      "ancien void editor"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**D’après son [site](https://voideditor.com) et son [code source](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), Void fait travailler des équipes d’agents de code menées par un agent manager et peut utiliser les modèles d’Ollama, LM Studio ou vLLM en cours d’exécution.** **C’est une application de bureau open source pour macOS, Windows et Linux qui demande d’abord une inscription ou une connexion ; l’ancien éditeur basé sur VS Code est désormais qualifié de legacy.**",
    quickAnswerTop: {
      fr: {
        question: "Void utilise-t-il des modèles locaux, et faut-il un compte ?",
        answer: "Oui aux deux. D’après le [code source](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), l’application cherche Ollama, LM Studio ou vLLM en cours d’exécution, et sans connexion un [écran d’inscription ou de connexion](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx) précède l’espace de travail. La mention « sans compte » du site concerne la navigation et le téléchargement.",
        bullets: [
          "Inscription avec Google ou avec e-mail et mot de passe.",
          "L’usage individuel est affiché comme gratuit.",
          "Les moteurs locaux se connectent ensuite."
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
        label: "Avant d’installer Void",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Void ?",
        anchor: "what-is-void"
      },
      {
        label: "Obtenir Void",
        anchor: "get-it"
      },
      {
        label: "Comment installer Void",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce que fait Void",
        anchor: "key-features"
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
            text: "Void est un espace de travail de bureau où plusieurs agents IA travaillent sur votre code, avec des discussions et des mémoires synchronisables en équipe."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’application, vous vous connectez, reliez un modèle ou un agent de code et confiez des tâches ; ce qui sort de votre machine dépend du modèle et du partage."
          }
        ],
        items: [
          "Dernière mise à jour : la version 0.2.86 a été publiée le 1er janvier 2027.",
          "Licence et éditeur : MIT, Glass Devtools, Inc.",
          "Prix : gratuit pour les particuliers ; l’offre Team coûte 20 dollars US par siège et par mois, le premier siège est offert.",
          "Installateurs : DMG pour Mac, EXE pour Windows, AppImage et DEB pour Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Avis fondé sur les sources : ni installation, ni benchmark, ni audit du code par PromptQuorum. Prix en dollars US ; les prix en France peuvent varier."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Void",
        content: "**Vérifiez ces points avant d’installer, surtout pour du code professionnel.**",
        items: [
          "Statistiques : selon la [politique de confidentialité](https://voideditor.com/privacy), l’analytique de bureau est activée par défaut, envoie noms de modèles et nombre de tokens à PostHog aux États-Unis, sans texte des prompts ni code, et peut être coupée dans les réglages.",
          "Partage d’équipe : une fois activé, les sessions éligibles des projets GitHub d’équipe sont partagées par défaut ; « Just me » garde une session privée.",
          "Droits des agents : les [conditions](https://voideditor.com/terms) indiquent que les agents peuvent modifier des fichiers, lancer des commandes, pousser ou fusionner du code, parfois sans redemander.",
          "Ancien Void : la nouvelle application a sa propre identité et son propre dossier de données ; elle ne remplace pas l’[éditeur legacy](https://legacy.voideditor.com).",
          "Alternatives : [Zed](/fr/power-local-llm/zed-review) comme éditeur complet, [opencode](/fr/power-local-llm/opencode-review) en agent terminal, [Cline](/fr/power-local-llm/cline-review) dans VS Code."
        ],
        note: "D’après la politique, les conditions et le code, lus le 1er janvier 2027."
      },
      overview: {
        id: "what-is-void",
        title: "Qu’est-ce que Void ?",
        content: [
          "**Le site présente Void comme un IDE IA pour humains et agents : un agent manager répartit le travail et les tâches apparaissent sur un tableau partagé.**",
          "Selon le [dépôt](https://github.com/voideditor/void), l’ancienne version reposait sur VS Code et subsiste dans une branche legacy et un dépôt de sauvegarde. Les recherches sur « Void editor » renvoient souvent à cet ancien produit."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Void",
        content: [
          "**Void se télécharge depuis la page Releases de GitHub, avec un installateur par système.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "DMG Apple silicon, Intel ou universel : [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Void-Setup.exe : [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "AppImage ou DEB pour x86_64 et arm64 : [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[voideditor.com](https://voideditor.com)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "Les installateurs ne demandent pas de terminal. Les abonnements de modèles ou d’agents sont facturés par leurs fournisseurs."
      },
      setup: {
        id: "setup",
        title: "Comment installer Void",
        content: [
          "**D’après les [notes de version](https://github.com/voideditor/void/releases/tag/v0.2.86) et le code source.**"
        ],
        numberedItems: [
          "Téléchargez l’installeur de votre système depuis les [Releases](https://github.com/voideditor/void/releases/latest) : DMG, EXE, AppImage ou DEB.",
          "Sous Linux avec l’AppImage, rendez le fichier exécutable avec `chmod +x`.",
          "Ouvrez Void et inscrivez-vous avec Google ou avec un e-mail et un mot de passe.",
          "Connectez un modèle ou un agent : Ollama, LM Studio ou vLLM en cours d’exécution sont détectés ; vous pouvez aussi ajouter une API compatible OpenAI ou utiliser les outils Claude Code et Codex fournis.",
          "Confiez une première tâche à un agent."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**D’après les [fichiers de la version](https://github.com/voideditor/void/releases/tag/v0.2.86) et le code source.**"
        ],
        items: [
          "**Installeurs :** macOS sur Apple Silicon et Intel, Windows, et Linux en x86_64 et arm64.",
          "**Dictée vocale :** seulement les Mac Apple Silicon sous macOS 26 ou plus récent.",
          "**Modèles locaux :** les besoins en mémoire et en GPU dépendent du moteur et du modèle choisis."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**D’après le [code source](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), l’application cherche ces moteurs sur votre machine.**"
        ],
        items: [
          "**Ollama :** `127.0.0.1:11434` ou l’adresse indiquée dans `OLLAMA_HOST` ; les modèles gérant les appels d’outils sont listés.",
          "**LM Studio :** `127.0.0.1:1234`.",
          "**vLLM :** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait Void",
        content: [
          "**Informations tirées du site, du dépôt et du code.**"
        ],
        items: [
          "**Modèles locaux.** Selon le [code](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), Void cherche Ollama, LM Studio ou vLLM en cours d’exécution à leurs adresses par défaut ; pour Ollama, il liste les modèles capables d’appels d’outils.",
          "**Autres fournisseurs.** Toute API compatible OpenAI peut être ajoutée ; les builds incluent les outils en ligne de commande Claude Code et Codex.",
          "**Essaims d’agents.** Un agent manager coordonne plusieurs agents et des agents relecteurs vérifient les changements.",
          "**Mémoire partagée.** Les agents enregistrent des notes de projet qui restent locales tant que la session n’est pas partagée.",
          "**Dictée vocale.** Elle s’exécute sur l’appareil ; le code la limite aux Mac Apple silicon sous macOS 26 ou plus récent."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Exemples tirés des fonctions décrites.**"
        ],
        items: [
          "**Tâche importante :** l’agent manager la répartit entre plusieurs agents, que vous suivez sur le tableau partagé.",
          "**Vérifier les changements :** des agents relecteurs contrôlent le travail des autres.",
          "**Réponses locales :** choisissez un modèle d’Ollama pour que les réponses soient produites sur votre machine ; connexion et synchronisation d’équipe restent en ligne."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**D’après la [politique de confidentialité](https://voideditor.com/privacy), les notes de version et le code.**"
        ],
        items: [
          "**Laisser le partage par défaut :** dans les projets GitHub d’équipe, choisissez « Just me » pour les sessions privées.",
          "**Oublier l’analytique :** elle est activée par défaut ; coupez-la dans les réglages si vous le souhaitez.",
          "**Modèle Ollama absent :** un modèle sans appels d’outils n’est pas listé.",
          "**L’AppImage ne démarre pas :** rendez-la d’abord exécutable."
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
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Zed](/fr/power-local-llm/zed-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / GPL et Apache",
            "Différence clé": "Éditeur complet avec mode agent"
          },
          {
            Application: "[opencode](/fr/power-local-llm/opencode-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Cœur gratuit / MIT",
            "Différence clé": "Agent de code en terminal"
          },
          {
            Application: "[Cline](/fr/power-local-llm/cline-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "Extension dans VS Code et JetBrains"
          }
        ],
        note: "Vérifiez les conditions actuelles de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Void peut-il fonctionner hors ligne avec des modèles locaux ?",
            a: "Pas d’après les sources : Void détecte les moteurs locaux, mais la connexion, la synchronisation d’équipe et les statistiques utilisent des services en ligne."
          },
          {
            q: "Où trouver l’ancien éditeur Void ?",
            a: "Il est proposé sur legacy.voideditor.com et dans le dépôt void-legacy ; des reprises communautaires sont liées depuis le dépôt principal."
          },
          {
            q: "Qu’est-ce qui reste local et qu’est-ce qui part dans le cloud ?",
            a: "La politique indique que les réglages de projet et l’historique restent sur votre ordinateur, tandis que le partage d’équipe synchronise les sessions via Supabase."
          },
          {
            q: "L’offre gratuite synchronise-t-elle avec une équipe ?",
            a: "Les conditions décrivent un essai de sept jours de synchronisation illimitée ; ensuite, les nouveaux messages partagés restent sur votre appareil jusqu’à l’abonnement."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Void mérite un coup d’œil si vous voulez un espace open source pour plusieurs agents de code et acceptez un compte. Il peut utiliser des modèles locaux, mais ce n’est pas un éditeur sans compte et hors ligne, et c’est un autre produit que le Void de nombreux guides. Coupez l’analytique si vous le souhaitez, choisissez « Just me » pour le travail privé et limitez les droits des agents. Pour un éditeur classique, voyez Zed ou Cline."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[voideditor.com](https://voideditor.com) — description du produit",
          "[voideditor/void](https://github.com/voideditor/void) — README, licence et code source",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1er janvier 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — compte, statistiques, partage et droits des agents",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — offres et ancien éditeur"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Zed Review](/fr/power-local-llm/zed-review) — un éditeur de code avec mode agent.",
          "[opencode Review](/fr/power-local-llm/opencode-review) — un agent de code en terminal.",
          "[Cline Review](/fr/power-local-llm/cline-review) — un agent dans votre éditeur actuel.",
          "[Local LLM Software Directory](/fr/directory) — le catalogue des outils d’IA locale."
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
    title: "Reseña de Void Editor: agentes en equipo y modelos locales",
    seoTitle: "Reseña de Void Editor: agentes en equipo y modelos locales",
    intro: "Void es una aplicación de escritorio con licencia MIT para trabajar con agentes de código de IA, creada por Glass Devtools. La aplicación actual no es el fork de VS Code que antes llevaba el nombre. Esta reseña usa el [sitio](https://voideditor.com), el [repositorio](https://github.com/voideditor/void), la política de privacidad y los términos, leídos el 1 de enero de 2027.",
    metaDescription: "Reseña de Void Editor: agentes de código en equipo con Ollama, LM Studio o vLLM. Instalación, descargas, precio, cuenta, analítica y alternativas.",
    twitterDescription: "Reseña de Void Editor: agentes de código en equipo con Ollama, LM Studio o vLLM. Instalación, descargas, precio, cuenta, analítica y alternativas.",
    audience: "Para desarrolladores que conocen Void como fork de VS Code o buscan una app de agentes abierta y necesitan saber qué exige hoy.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void editor reseña",
    targetKeywords: [
      "void editor reseña",
      "void editor ia",
      "void editor cuenta",
      "void editor ollama",
      "void ide glass devtools",
      "void editor antiguo"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su [sitio](https://voideditor.com) y su [código fuente](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), Void hace trabajar equipos de agentes de código dirigidos por un agente gestor y puede usar los modelos de Ollama, LM Studio o vLLM en ejecución.** **Es una aplicación de escritorio de código abierto para macOS, Windows y Linux que pide primero registrarse o iniciar sesión; el editor anterior basado en VS Code figura ahora como legacy.**",
    quickAnswerTop: {
      es: {
        question: "¿Void usa modelos locales y hace falta una cuenta?",
        answer: "Sí a las dos. Según el [código fuente](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), la aplicación busca Ollama, LM Studio o vLLM en ejecución, y sin sesión iniciada aparece una [pantalla de registro o acceso](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx) antes del espacio de trabajo. El «sin cuenta» del sitio se refiere a navegar y descargar.",
        bullets: [
          "Registro con Google o con correo y contraseña.",
          "El uso individual aparece como gratuito.",
          "Los motores locales se conectan después."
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
        label: "Antes de instalar Void",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Void?",
        anchor: "what-is-void"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Void",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué hace Void",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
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
            text: "Void es un espacio de trabajo de escritorio donde varios agentes de IA trabajan sobre tu código, con chats y memorias que un equipo puede sincronizar."
          },
          {
            type: "plain-terms",
            text: "Instalas la aplicación, inicias sesión, conectas un modelo o un agente de código y le das tareas; lo que sale de tu equipo depende del modelo y de cómo compartas."
          }
        ],
        items: [
          "Última actualización: la versión 0.2.86 se publicó el 1 de enero de 2027.",
          "Licencia y creador: MIT, Glass Devtools, Inc.",
          "Precio: gratis para particulares; el plan Team cuesta 20 dólares estadounidenses por puesto al mes y el primer puesto es gratis.",
          "Instaladores: DMG para Mac, EXE para Windows, AppImage y DEB para Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Reseña basada en fuentes: sin instalación, pruebas de rendimiento ni auditoría de código de PromptQuorum. Los precios en tu país pueden variar según impuestos locales."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Void",
        content: "**Comprueba estos puntos antes de instalar, sobre todo con código de trabajo.**",
        items: [
          "Analítica: la [política de privacidad](https://voideditor.com/privacy) dice que la analítica de escritorio está activa por defecto, envía nombres de modelos y recuentos de tokens a PostHog en Estados Unidos sin texto de prompts ni código, y se puede desactivar en los ajustes.",
          "Compartir en equipo: una vez activado, las sesiones aptas de proyectos GitHub del equipo se comparten por defecto; «Just me» mantiene una privada.",
          "Permisos de agentes: los [términos](https://voideditor.com/terms) dicen que los agentes pueden editar archivos, ejecutar comandos y subir o fusionar código, a veces sin volver a preguntar.",
          "Void antiguo: la nueva app usa otra identidad y otra carpeta de datos, así que no sustituye al [editor legacy](https://legacy.voideditor.com).",
          "Alternativas: [Zed](/es/power-local-llm/zed-review) como editor completo, [opencode](/es/power-local-llm/opencode-review) como agente de terminal, [Cline](/es/power-local-llm/cline-review) dentro de VS Code."
        ],
        note: "De la política, los términos y el código, leídos el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-void",
        title: "¿Qué es Void?",
        content: [
          "**El propio sitio llama a Void un IDE de IA para personas y agentes: un agente gestor reparte el trabajo y las tareas aparecen en un tablero compartido.**",
          "El [repositorio](https://github.com/voideditor/void) indica que la versión anterior se basaba en VS Code y sigue en una rama legacy y en un repositorio de respaldo. Las búsquedas de «Void editor» a menudo muestran ese producto antiguo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Void se descarga de la página de Releases de GitHub, con un instalador por sistema operativo.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "DMG para Apple silicon, Intel o universal: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "AppImage o DEB para x86_64 y arm64: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[voideditor.com](https://voideditor.com)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "Los instaladores no requieren terminal. Las suscripciones de modelos o agentes las cobra cada proveedor."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Void",
        content: [
          "**Según las [notas de versión](https://github.com/voideditor/void/releases/tag/v0.2.86) y el código fuente.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema desde [Releases](https://github.com/voideditor/void/releases/latest): DMG, EXE, AppImage o DEB.",
          "En Linux con AppImage, da permiso de ejecución al archivo con `chmod +x`.",
          "Abre Void y regístrate con Google o con correo y contraseña.",
          "Conecta un modelo o agente: se detectan Ollama, LM Studio o vLLM en ejecución; también puedes añadir una API compatible con OpenAI o usar las herramientas Claude Code y Codex incluidas.",
          "Encarga la primera tarea a un agente."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Según los [archivos de la versión](https://github.com/voideditor/void/releases/tag/v0.2.86) y el código fuente.**"
        ],
        items: [
          "**Instaladores:** macOS con Apple Silicon e Intel, Windows y Linux en x86_64 y arm64.",
          "**Dictado por voz:** solo Mac con Apple Silicon y macOS 26 o posterior.",
          "**Modelos locales:** la memoria y la GPU necesarias dependen del motor y del modelo que elijas."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Según el [código fuente](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), la aplicación busca estos motores en tu equipo.**"
        ],
        items: [
          "**Ollama:** `127.0.0.1:11434` o la dirección de `OLLAMA_HOST`; se listan los modelos con llamadas a herramientas.",
          "**LM Studio:** `127.0.0.1:1234`.",
          "**vLLM:** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace Void",
        content: [
          "**Datos del sitio, el repositorio y el código.**"
        ],
        items: [
          "**Modelos locales.** Según el [código](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), Void busca Ollama, LM Studio o vLLM en marcha en sus direcciones por defecto; con Ollama lista los modelos con llamadas a herramientas.",
          "**Otros proveedores.** Se puede añadir cualquier API compatible con OpenAI y las compilaciones incluyen las herramientas de línea de comandos Claude Code y Codex.",
          "**Enjambres de agentes.** Un agente gestor coordina varios agentes y unos revisores comprueban los cambios.",
          "**Memoria compartida.** Los agentes guardan notas del proyecto que quedan en local hasta que compartes la sesión.",
          "**Dictado por voz.** Se ejecuta en el dispositivo; el código lo limita a Mac con Apple silicon y macOS 26 o posterior."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Ejemplos basados en las funciones descritas.**"
        ],
        items: [
          "**Una tarea grande:** el agente gestor la reparte entre varios agentes y los sigues en el tablero compartido.",
          "**Revisar cambios:** agentes revisores comprueban lo que escribieron otros.",
          "**Respuestas locales:** elige un modelo de Ollama para que las respuestas se generen en tu equipo; el acceso y la sincronización siguen en línea."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Según la [política de privacidad](https://voideditor.com/privacy), las notas de versión y el código.**"
        ],
        items: [
          "**Dejar el uso compartido por defecto:** en proyectos de GitHub de equipo, elige «Just me» para sesiones privadas.",
          "**Olvidar la analítica:** viene activada; desactívala en los ajustes si lo prefieres.",
          "**Falta un modelo de Ollama:** los modelos sin herramientas no aparecen.",
          "**El AppImage no arranca:** dale antes permiso de ejecución."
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
          "Diferencia clave"
        ],
        rows: [
          {
            "Aplicación": "[Zed](/es/power-local-llm/zed-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / GPL y Apache",
            "Diferencia clave": "Editor completo con modo agente"
          },
          {
            "Aplicación": "[opencode](/es/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Núcleo gratis / MIT",
            "Diferencia clave": "Agente de código en terminal"
          },
          {
            "Aplicación": "[Cline](/es/power-local-llm/cline-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Extensión dentro de VS Code y JetBrains"
          }
        ],
        note: "Comprueba las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede Void funcionar sin conexión con modelos locales?",
            a: "Según las fuentes, no: Void detecta motores locales, pero el acceso, la sincronización de equipo y la analítica usan servicios en línea."
          },
          {
            q: "¿Dónde está el antiguo editor Void?",
            a: "Se ofrece en legacy.voideditor.com y en el repositorio void-legacy; el repositorio principal enlaza continuaciones de la comunidad."
          },
          {
            q: "¿Qué queda en local y qué va a la nube?",
            a: "La política dice que los ajustes de proyecto y el historial quedan en tu ordenador, mientras que compartir en equipo sincroniza sesiones a través de Supabase."
          },
          {
            q: "¿Sincroniza el plan gratuito con un equipo?",
            a: "Los términos describen siete días de prueba de sincronización ilimitada; después, los mensajes compartidos nuevos quedan en tu equipo hasta que el equipo pague."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Void merece una mirada si quieres un espacio de trabajo abierto para varios agentes de código y aceptas crear una cuenta. Puede usar modelos locales, pero no es un editor sin cuenta y sin conexión, y es un producto distinto del Void que describen muchas guías. Desactiva la analítica si lo prefieres, usa «Just me» para lo privado y limita los permisos de los agentes. Si buscas un editor clásico, mira Zed o Cline."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[voideditor.com](https://voideditor.com) — descripción del producto",
          "[voideditor/void](https://github.com/voideditor/void) — README, licencia y código fuente",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1 de enero de 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — cuenta, analítica, uso compartido y permisos",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — planes y editor anterior"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Zed Review](/es/power-local-llm/zed-review) — un editor de código con modo agente.",
          "[opencode Review](/es/power-local-llm/opencode-review) — un agente de código de terminal.",
          "[Cline Review](/es/power-local-llm/cline-review) — un agente dentro de tu editor.",
          "[Local LLM Software Directory](/es/directory) — el catálogo de herramientas de IA local."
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
    title: "Análise do Void Editor: equipes de agentes, modelos locais",
    seoTitle: "Análise do Void Editor: equipes de agentes, modelos locais",
    intro: "O Void é um app de desktop sob licença MIT para trabalhar com agentes de código com IA, feito pela Glass Devtools. O app atual não é o fork do VS Code que antes tinha esse nome. Esta análise usa o [site](https://voideditor.com), o [repositório](https://github.com/voideditor/void), a política de privacidade e os termos, lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do Void Editor: agentes de código em equipe com Ollama, LM Studio ou vLLM. Instalação, downloads, preço, conta, telemetria e alternativas.",
    twitterDescription: "Análise do Void Editor: agentes de código em equipe com Ollama, LM Studio ou vLLM. Instalação, downloads, preço, conta, telemetria e alternativas.",
    audience: "Para desenvolvedores que conhecem o Void como fork do VS Code ou querem um app de agentes aberto e precisam saber o que ele exige hoje.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void editor análise",
    targetKeywords: [
      "void editor análise",
      "void editor ia",
      "void editor conta",
      "void editor ollama",
      "void ide glass devtools",
      "void editor antigo"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o [site](https://voideditor.com) e o [código-fonte](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), o Void coloca equipes de agentes de código para trabalhar sob um agente gerente e pode usar os modelos de um Ollama, LM Studio ou vLLM em execução.** **É um app de desktop de código aberto para macOS, Windows e Linux que pede primeiro cadastro ou login; o editor anterior baseado no VS Code agora é chamado de legacy.**",
    quickAnswerTop: {
      pt: {
        question: "O Void usa modelos locais e exige conta?",
        answer: "Sim para as duas. Segundo o [código-fonte](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), o app procura um Ollama, LM Studio ou vLLM em execução, e sem login aparece uma [tela de cadastro ou entrada](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx) antes do espaço de trabalho. O “sem conta” do site se refere a navegar e baixar.",
        bullets: [
          "Cadastro com Google ou com e-mail e senha.",
          "O uso individual é listado como gratuito.",
          "Os runtimes locais são conectados depois."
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
        label: "Antes de instalar o Void",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Void?",
        anchor: "what-is-void"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Void",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que o Void faz",
        anchor: "key-features"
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
            text: "O Void é um espaço de trabalho no desktop em que vários agentes de IA atuam no seu código, com chats e memórias que uma equipe pode sincronizar."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, faz login, conecta um modelo ou agente de código e passa tarefas; o que sai do computador depende do modelo e do compartilhamento."
          }
        ],
        items: [
          "Última atualização: a versão 0.2.86 saiu em 1º de janeiro de 2027.",
          "Licença e criador: MIT, Glass Devtools, Inc.",
          "Preço: gratuito para pessoas; o plano Team custa 20 dólares americanos por assento ao mês e o primeiro assento é grátis.",
          "Instaladores: DMG para Mac, EXE para Windows, AppImage e DEB para Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "Análise baseada em fontes: sem instalação, benchmark ou auditoria de código pela PromptQuorum. Os preços no Brasil podem variar bastante devido a impostos de importação."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Void",
        content: "**Confira estes pontos antes de instalar, principalmente com código de trabalho.**",
        items: [
          "Análise de uso: a [política de privacidade](https://voideditor.com/privacy) diz que a telemetria do desktop vem ligada, envia nomes de modelos e contagem de tokens ao PostHog nos Estados Unidos, sem texto de prompts nem código, e pode ser desligada nas configurações.",
          "Compartilhamento: depois de ativado, sessões elegíveis em projetos GitHub da equipe são compartilhadas por padrão; “Just me” mantém uma privada.",
          "Permissões dos agentes: os [termos](https://voideditor.com/terms) dizem que agentes podem editar arquivos, rodar comandos e enviar ou mesclar código, às vezes sem perguntar de novo.",
          "Void antigo: o app novo usa outra identidade e outra pasta de dados, portanto não substitui o [editor legacy](https://legacy.voideditor.com).",
          "Alternativas: [Zed](/pt/power-local-llm/zed-review) como editor completo, [opencode](/pt/power-local-llm/opencode-review) como agente de terminal, [Cline](/pt/power-local-llm/cline-review) dentro do VS Code."
        ],
        note: "Da política, dos termos e do código, lidos em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-void",
        title: "O que é o Void?",
        content: [
          "**O próprio site chama o Void de IDE de IA para pessoas e agentes: um agente gerente divide o trabalho e as tarefas aparecem num quadro compartilhado.**",
          "O [repositório](https://github.com/voideditor/void) informa que a versão anterior era baseada no VS Code e segue numa branch legacy e num repositório de backup. Buscas por “Void editor” ainda costumam trazer esse produto antigo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Void é baixado da página de Releases do GitHub, com um instalador por sistema.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "DMG para Apple silicon, Intel ou universal: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opção": "Windows",
            "Como obter": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage ou DEB para x86_64 e arm64: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "Opção": "Site",
            "Como obter": "[voideditor.com](https://voideditor.com)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "Os instaladores não exigem terminal. Assinaturas de modelos ou agentes são cobradas pelos fornecedores."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Void",
        content: [
          "**Conforme as [notas de versão](https://github.com/voideditor/void/releases/tag/v0.2.86) e o código-fonte.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema em [Releases](https://github.com/voideditor/void/releases/latest): DMG, EXE, AppImage ou DEB.",
          "No Linux com AppImage, torne o arquivo executável com `chmod +x`.",
          "Abra o Void e cadastre-se com o Google ou com e-mail e senha.",
          "Conecte um modelo ou agente: Ollama, LM Studio ou vLLM em execução são detectados; também é possível adicionar uma API compatível com OpenAI ou usar as ferramentas Claude Code e Codex incluídas.",
          "Dê a primeira tarefa a um agente."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Conforme os [arquivos da versão](https://github.com/voideditor/void/releases/tag/v0.2.86) e o código-fonte.**"
        ],
        items: [
          "**Instaladores:** macOS com Apple Silicon e Intel, Windows e Linux em x86_64 e arm64.",
          "**Ditado por voz:** apenas Macs com Apple Silicon e macOS 26 ou mais novo.",
          "**Modelos locais:** memória e GPU necessárias dependem do runtime e do modelo escolhidos."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Segundo o [código-fonte](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), o app procura estes runtimes no seu computador.**"
        ],
        items: [
          "**Ollama:** `127.0.0.1:11434` ou o endereço em `OLLAMA_HOST`; são listados os modelos com chamadas de ferramentas.",
          "**LM Studio:** `127.0.0.1:1234`.",
          "**vLLM:** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "O que o Void faz",
        content: [
          "**Dados do site, do repositório e do código.**"
        ],
        items: [
          "**Modelos locais.** Segundo o [código](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts), o Void procura Ollama, LM Studio ou vLLM em execução nos endereços padrão; no Ollama ele lista modelos com chamada de ferramentas.",
          "**Outros provedores.** Dá para adicionar qualquer API compatível com OpenAI, e as builds trazem as ferramentas de linha de comando Claude Code e Codex.",
          "**Enxames de agentes.** Um agente gerente coordena vários agentes e agentes revisores checam as mudanças.",
          "**Memória compartilhada.** Os agentes salvam notas do projeto que ficam locais até você compartilhar a sessão.",
          "**Ditado por voz.** Roda no dispositivo; o código o restringe a Macs com Apple silicon no macOS 26 ou mais novo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Exemplos com base nos recursos descritos.**"
        ],
        items: [
          "**Uma tarefa grande:** o agente gerente a divide entre vários agentes, que você acompanha no quadro compartilhado.",
          "**Conferir mudanças:** agentes revisores verificam o que outros escreveram.",
          "**Respostas locais:** escolha um modelo do Ollama para que as respostas sejam geradas no seu computador; login e sincronização continuam online."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Conforme a [política de privacidade](https://voideditor.com/privacy), as notas de versão e o código.**"
        ],
        items: [
          "**Deixar o compartilhamento no padrão:** em projetos de equipe no GitHub, use “Just me” para sessões privadas.",
          "**Esquecer a telemetria:** vem ligada; desligue nas configurações se preferir.",
          "**Modelo do Ollama não aparece:** modelos sem suporte a ferramentas não são listados.",
          "**O AppImage não abre:** torne-o executável antes."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Zed](/pt/power-local-llm/zed-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / GPL e Apache",
            "Diferença principal": "Editor completo com modo agente"
          },
          {
            App: "[opencode](/pt/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Núcleo gratuito / MIT",
            "Diferença principal": "Agente de código no terminal"
          },
          {
            App: "[Cline](/pt/power-local-llm/cline-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / Apache 2.0",
            "Diferença principal": "Extensão no VS Code e JetBrains"
          }
        ],
        note: "Confira as condições atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Void funciona offline com modelos locais?",
            a: "Pelas fontes, não: o Void detecta runtimes locais, mas login, sincronização de equipe e telemetria usam serviços online."
          },
          {
            q: "Onde está o editor Void antigo?",
            a: "Ele é oferecido em legacy.voideditor.com e no repositório void-legacy; o repositório principal aponta para continuações da comunidade."
          },
          {
            q: "O que fica local e o que vai para a nuvem?",
            a: "A política diz que configurações de projeto e histórico ficam no computador, e o compartilhamento de equipe sincroniza sessões pelo Supabase."
          },
          {
            q: "O plano gratuito sincroniza com uma equipe?",
            a: "Os termos descrevem sete dias de teste com sincronização ilimitada; depois, novas mensagens compartilhadas ficam no seu aparelho até o upgrade."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Vale olhar o Void se você quer um espaço aberto para vários agentes de código e aceita criar conta. Ele usa modelos locais, mas não é um editor sem conta e offline, e é outro produto em relação ao Void que muitos guias descrevem. Desligue a telemetria se preferir, use “Just me” para trabalho privado e limite as permissões dos agentes. Para um editor clássico, veja Zed ou Cline."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[voideditor.com](https://voideditor.com) — descrição do produto",
          "[voideditor/void](https://github.com/voideditor/void) — README, licença e código-fonte",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1º de janeiro de 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — conta, telemetria, compartilhamento e permissões",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — planos e editor anterior"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Zed Review](/pt/power-local-llm/zed-review) — um editor de código com modo agente.",
          "[opencode Review](/pt/power-local-llm/opencode-review) — um agente de código de terminal.",
          "[Cline Review](/pt/power-local-llm/cline-review) — um agente no seu editor atual.",
          "[Local LLM Software Directory](/pt/directory) — o catálogo de ferramentas de IA local."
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
    title: "Void Editorレビュー：エージェントとローカルモデル",
    seoTitle: "Void Editorレビュー：エージェントとローカルモデル",
    intro: "Voidは、AIコーディングエージェントと作業するMITライセンスのデスクトップアプリで、Glass Devtools社が開発しています。現在のアプリは、以前この名前だったVS Codeのフォークとは別物です。本レビューは2027年1月1日に読んだ[公式サイト](https://voideditor.com)、[リポジトリ](https://github.com/voideditor/void)、プライバシーポリシー、利用規約に基づきます。",
    metaDescription: "Void Editorレビュー：複数のAIコーディングエージェントをOllama、LM Studio、vLLMと使えます。導入手順、ダウンロード、料金、アカウント、代替を解説。",
    twitterDescription: "Void Editorレビュー：複数のAIコーディングエージェントをOllama、LM Studio、vLLMと使えます。導入手順、ダウンロード、料金、アカウント、代替を解説。",
    audience: "VS CodeフォークのVoidを知っている方や、オープンなエージェントアプリを探す開発者向けに、現在の利用条件をまとめます。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void エディタ レビュー",
    targetKeywords: [
      "void エディタ レビュー",
      "void ai エディタ",
      "void editor アカウント",
      "void editor ollama",
      "void ide glass devtools",
      "void editor 旧版"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[公式サイト](https://voideditor.com)と[ソースコード](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)によると、Voidはマネージャーエージェントの下で複数のAIコーディングエージェントを動かし、起動中のOllama、LM Studio、vLLMのモデルを利用できます。** **macOS、Windows、Linux向けのオープンソースのデスクトップアプリで、最初に登録かログインが必要です。VS Codeベースの旧エディタは現在legacyと呼ばれています。**",
    quickAnswerTop: {
      ja: {
        question: "Voidでローカルモデルは使えますか？アカウントは必要ですか？",
        answer: "どちらも「はい」です。[ソースコード](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)では起動中のOllama、LM Studio、vLLMを探します。未サインインの場合は作業画面の前に[登録・ログイン画面](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx)が出ます。サイトの「アカウント不要」は閲覧とダウンロードの話です。",
        bullets: [
          "登録はGoogleか、メールとパスワードで行います。",
          "個人利用は無料と表示されています。",
          "ローカルの実行環境は後から接続できます。"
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
        label: "Voidをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Voidとは",
        anchor: "what-is-void"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Voidのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "Voidでできること",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替候補",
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
            text: "Voidは、複数のAIエージェントがあなたのコードで作業し、チームでチャットや記憶を同期できるデスクトップの作業環境です。"
          },
          {
            type: "plain-terms",
            text: "アプリを入れてサインインし、モデルやコーディングエージェントを接続して依頼します。端末から何が出るかはモデルと共有設定次第です。"
          }
        ],
        items: [
          "最終更新：バージョン0.2.86は2027年1月1日公開です。",
          "ライセンスと開発元：MIT、Glass Devtools, Inc.",
          "価格：個人は無料。Teamプランは1席あたり月額20米ドルで、最初の1席は無料です。",
          "インストーラー：Mac用DMG、Windows用EXE、Linux用AppImageとDEB。"
        ],
        callouts: [
          {
            type: "note",
            text: "出典に基づくレビューです。PromptQuorumはインストール、ベンチマーク、コード監査をしていません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Voidをインストールする前に",
        content: "**特に業務コードで使う場合は、インストール前に次の点を確認してください。**",
        items: [
          "利用状況の収集：[プライバシーポリシー](https://voideditor.com/privacy)によると、デスクトップの解析は初期状態で有効です。モデル名とトークン数を米国のPostHogに送り、プロンプト本文とコードは含みません。設定で無効にできます。",
          "チーム共有：有効にすると、チームのGitHubプロジェクトの対象セッションは初期状態で共有されます。非公開にするには「Just me」を選びます。",
          "エージェントの権限：[利用規約](https://voideditor.com/terms)では、ファイル編集、コマンド実行、コードのプッシュやマージが可能で、再確認なしで行う操作もあるとされています。",
          "旧Void：新アプリは別のアプリ識別子とデータフォルダーを使うため、[旧エディタ](https://legacy.voideditor.com)を置き換えません。",
          "代替候補：本格的なエディタは[Zed](/ja/power-local-llm/zed-review)、ターミナル型は[opencode](/ja/power-local-llm/opencode-review)、VS Code内なら[Cline](/ja/power-local-llm/cline-review)。"
        ],
        note: "2027年1月1日に読んだポリシー、規約、ソースコードより。"
      },
      overview: {
        id: "what-is-void",
        title: "Voidとは",
        content: [
          "**公式サイトはVoidを人とエージェントのためのAI IDEと説明しています。マネージャーエージェントが作業を分担し、タスクは共有ボードに並びます。**",
          "[リポジトリ](https://github.com/voideditor/void)によると、以前の版はVS Codeがベースで、legacyブランチとバックアップ用リポジトリに残っています。「Void editor」で検索すると旧製品の説明が出ることがあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**VoidはGitHubのReleasesページから、OSごとのインストーラーを入手します。**"
        ],
        columns: [
          "項目",
          "入手先・内容"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手先・内容": "Appleシリコン用、Intel用、universalのDMG：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "項目": "Windows",
            "入手先・内容": "Void-Setup.exe：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "項目": "Linux",
            "入手先・内容": "x86_64とarm64のAppImageまたはDEB：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[voideditor.com](https://voideditor.com)"
          },
          {
            "項目": "プライバシー",
            "入手先・内容": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[github.com/voideditor/void](https://github.com/voideditor/void)、MIT"
          }
        ],
        note: "インストーラーならターミナルは不要です。モデルやエージェントの料金は各提供元が請求します。"
      },
      setup: {
        id: "setup",
        title: "Voidのセットアップ手順",
        content: [
          "**[リリースノート](https://github.com/voideditor/void/releases/tag/v0.2.86)とソースコードに基づきます。**"
        ],
        numberedItems: [
          "[Releases](https://github.com/voideditor/void/releases/latest)から利用OSのインストーラー（DMG、EXE、AppImage、DEB）をダウンロードします。",
          "LinuxでAppImageを使う場合は`chmod +x`で実行権限を付けます。",
          "Voidを開き、Googleまたはメールアドレスとパスワードで登録します。",
          "モデルやエージェントを接続します。起動中のOllama、LM Studio、vLLMは自動で検出され、OpenAI互換APIの追加や同梱のClaude Code、Codexも使えます。",
          "エージェントに最初の作業を依頼します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**[リリースの配布ファイル](https://github.com/voideditor/void/releases/tag/v0.2.86)とソースコードによります。**"
        ],
        items: [
          "**インストーラー：** Apple SiliconとIntelのmacOS、Windows、x86_64とarm64のLinux。",
          "**音声入力：** macOS 26以降のApple Silicon搭載Macのみ。",
          "**ローカルモデル：** 必要なメモリとGPUは、使う実行環境とモデルによります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**[ソースコード](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)では、次の実行環境をパソコン上で探します。**"
        ],
        items: [
          "**Ollama：** `127.0.0.1:11434`、または`OLLAMA_HOST`で指定したアドレス。ツール呼び出しに対応するモデルが一覧に出ます。",
          "**LM Studio：** `127.0.0.1:1234`。",
          "**vLLM：** `127.0.0.1:8000`。"
        ]
      },
      features: {
        id: "key-features",
        title: "Voidでできること",
        content: [
          "**サイト、リポジトリ、ソースコードの記載に基づきます。**"
        ],
        items: [
          "**ローカルモデル。** [ソース](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)によると、既定のアドレスで起動中のOllama、LM Studio、vLLMを探します。Ollamaはツール呼び出し対応モデルを一覧表示します。",
          "**その他の接続先。** OpenAI互換APIを追加でき、ビルドにはClaude CodeとCodexのコマンドラインツールが同梱されます。",
          "**エージェント群。** マネージャーが複数のエージェントを調整し、レビュー担当エージェントが変更を確認します。",
          "**共有メモリ。** エージェントが保存するプロジェクトのメモは、セッションを共有するまで端末内に残ります。",
          "**音声入力。** 端末内で処理します。ソース上はmacOS 26以降のAppleシリコンMacに限られます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**記載されている機能に基づく例です。**"
        ],
        items: [
          "**大きめの作業：** マネージャーエージェントが複数のエージェントに分担し、共有ボードで進み具合を追えます。",
          "**変更の確認：** レビュー担当のエージェントがほかのエージェントの変更を点検します。",
          "**ローカルで回答：** Ollamaのモデルを選ぶと回答は手元で生成されます。サインインとチーム同期はオンラインです。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        content: [
          "**[プライバシーポリシー](https://voideditor.com/privacy)、リリースノート、ソースコードに基づきます。**"
        ],
        items: [
          "**共有を既定のままにする：** チームのGitHubプロジェクトでは、非公開のセッションに「Just me」を選びます。",
          "**解析を忘れる：** 既定でオンです。必要なら設定で切ります。",
          "**Ollamaのモデルが出ない：** ツール呼び出しに非対応のモデルは一覧に出ません。",
          "**AppImageが起動しない：** 先に実行権限を付けます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Zed](/ja/power-local-llm/zed-review)",
            "対応環境": "Mac・Windows・Linux",
            "価格・ライセンス": "フリーミアム／GPL・Apache",
            "主な違い": "エージェントモードを備える本格エディタ"
          },
          {
            "アプリ": "[opencode](/ja/power-local-llm/opencode-review)",
            "対応環境": "Mac・Windows・Linux",
            "価格・ライセンス": "本体無料／MIT",
            "主な違い": "ターミナル中心のコーディングエージェント"
          },
          {
            "アプリ": "[Cline](/ja/power-local-llm/cline-review)",
            "対応環境": "Mac・Windows・Linux",
            "価格・ライセンス": "無料／Apache 2.0",
            "主な違い": "VS CodeとJetBrains内の拡張機能"
          }
        ],
        note: "最新の条件は各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ローカルモデルで完全オフラインで使えますか？",
            a: "資料を見る限り、完全オフラインではありません。ローカル環境は検出しますが、サインイン、チーム同期、解析はオンラインサービスを使います。"
          },
          {
            q: "旧Voidエディタはどこで入手できますか？",
            a: "legacy.voideditor.comとvoid-legacyリポジトリで提供されています。コミュニティ版は本体リポジトリから案内されています。"
          },
          {
            q: "端末に残るものとクラウドに送るものは？",
            a: "ポリシーでは、プロジェクト設定とチャット履歴は端末に保存され、チーム共有時はSupabase経由で同期するとされています。"
          },
          {
            q: "無料プランでチーム同期はできますか？",
            a: "規約には7日間の無制限同期の試用があり、その後は有料化するまで新しい共有メッセージは端末内にとどまるとあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "複数のコーディングエージェントを扱うオープンな作業環境が欲しく、アカウント作成を受け入れられるならVoidは検討に値します。ローカルモデルは使えますが、アカウント不要のオフラインエディタではなく、多くの解説にあるVoidとは別の製品です。必要なら解析を切り、私的な作業は「Just me」にし、権限は絞ってください。従来型のエディタならZedやClineを検討してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[voideditor.com](https://voideditor.com) — 製品の説明",
          "[voideditor/void](https://github.com/voideditor/void) — README、ライセンス、ソースコード",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 2027年1月1日公開",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — アカウント、解析、共有、権限",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — 料金と旧エディタ"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Zed Review](/ja/power-local-llm/zed-review) — エージェントモードを持つコードエディタ。",
          "[opencode Review](/ja/power-local-llm/opencode-review) — ターミナル型コーディングエージェント。",
          "[Cline Review](/ja/power-local-llm/cline-review) — いまのエディタで使うエージェント。",
          "[Local LLM Software Directory](/ja/directory) — ローカルAIツールの一覧。"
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
    title: "Void Editor 评测：智能体团队与本地模型",
    seoTitle: "Void Editor 评测：智能体团队与本地模型",
    intro: "Void是Glass Devtools开发的MIT许可桌面应用，用于与AI编程代理协作。现在的应用并不是过去沿用这个名字的VS Code分支。本评测依据[官网](https://voideditor.com)、[代码仓库](https://github.com/voideditor/void)、隐私政策和服务条款，阅读时间为2027年1月1日。",
    metaDescription: "Void Editor 评测：让多个 AI 编程代理协同工作，可接入 Ollama、LM Studio 或 vLLM。介绍安装步骤、下载方式、价格、账号、数据分析与替代方案。",
    twitterDescription: "Void Editor 评测：让多个 AI 编程代理协同工作，可接入 Ollama、LM Studio 或 vLLM。介绍安装步骤、下载方式、价格、账号、数据分析与替代方案。",
    audience: "适合只知道Void是VS Code分支，或想找开源代理应用、需要了解当前使用条件的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void编辑器评测",
    targetKeywords: [
      "void编辑器评测",
      "void ai编辑器",
      "void 需要账号",
      "void ollama",
      "void ide glass devtools",
      "void 旧版编辑器"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其[官网](https://voideditor.com)和[源代码](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)，Void 由经理代理带领多个 AI 编程代理协同工作，并可使用正在运行的 Ollama、LM Studio 或 vLLM 中的模型。** **它是适用于 macOS、Windows 和 Linux 的开源桌面应用，使用前需要注册或登录；基于 VS Code 的旧编辑器现在被称为 legacy 版。**",
    quickAnswerTop: {
      zh: {
        question: "Void 能用本地模型吗？需要账号吗？",
        answer: "两个问题的答案都是肯定的。[源代码](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)显示应用会查找正在运行的 Ollama、LM Studio 或 vLLM；未登录时，工作区之前会显示[注册或登录界面](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx)。官网所说的“无需账号”指的是浏览和下载。",
        bullets: [
          "可用Google账号，或邮箱加密码注册。",
          "个人使用标注为免费。",
          "本地运行环境可在之后连接。"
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
        label: "安装Void之前",
        anchor: "before-you-install"
      },
      {
        label: "Void是什么？",
        anchor: "what-is-void"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Void",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "Void能做什么",
        anchor: "key-features"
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
            text: "Void是一个桌面工作区，多个AI代理在你的代码上工作，团队可同步对话与记忆。"
          },
          {
            type: "plain-terms",
            text: "安装应用、登录、连接模型或编程代理，然后下达任务；哪些内容离开电脑取决于所选模型和共享设置。"
          }
        ],
        items: [
          "最近更新：0.2.86版本发布于2027年1月1日。",
          "许可与开发方：MIT，Glass Devtools, Inc.",
          "价格：个人免费；Team方案每席位每月20美元，首个席位免费。",
          "安装包：Mac用DMG，Windows用EXE，Linux用AppImage和DEB。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测基于公开资料：PromptQuorum未安装、未测性能，也未审计代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装Void之前",
        content: "**安装前请先确认以下几点，处理工作代码时尤其重要。**",
        items: [
          "数据分析：[隐私政策](https://voideditor.com/privacy)称桌面端分析默认开启，向美国的PostHog发送模型名称和token数量，不含提示词和源代码，可在设置中关闭。",
          "团队共享：开启后，团队GitHub项目中符合条件的会话默认共享；选择“Just me”可保持私有。",
          "代理权限：[服务条款](https://voideditor.com/terms)称代理可以编辑文件、运行命令、推送或合并代码，有些操作不会再次询问。",
          "旧版Void：新应用使用不同的应用标识和数据目录，不会替换[旧编辑器](https://legacy.voideditor.com)。",
          "替代方案：完整编辑器看[Zed](/zh/power-local-llm/zed-review)，终端代理看[opencode](/zh/power-local-llm/opencode-review)，VS Code内用[Cline](/zh/power-local-llm/cline-review)。"
        ],
        note: "内容来自政策、条款和源代码，阅读于2027年1月1日。"
      },
      overview: {
        id: "what-is-void",
        title: "Void是什么？",
        content: [
          "**官网称Void是面向人与代理的AI IDE：经理代理分配工作，任务显示在共享看板上。**",
          "[仓库](https://github.com/voideditor/void)说明早期版本基于VS Code，保留在legacy分支和备份仓库中。搜索“Void editor”时常仍会看到旧产品的介绍。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Void从GitHub的Releases页面下载，各操作系统有对应安装包。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "Apple芯片、Intel或通用版DMG：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "项目": "Windows",
            "获取方式": "Void-Setup.exe：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "项目": "Linux",
            "获取方式": "x86_64与arm64的AppImage或DEB：[Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "项目": "官网",
            "获取方式": "[voideditor.com](https://voideditor.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/voideditor/void](https://github.com/voideditor/void)，MIT"
          }
        ],
        note: "使用安装包无需终端。模型或代理订阅费用由各提供方收取。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Void",
        content: [
          "**依据[版本说明](https://github.com/voideditor/void/releases/tag/v0.2.86)和源代码。**"
        ],
        numberedItems: [
          "从 [Releases](https://github.com/voideditor/void/releases/latest) 下载对应系统的安装包：DMG、EXE、AppImage 或 DEB。",
          "Linux 使用 AppImage 时，先用 `chmod +x` 赋予执行权限。",
          "打开 Void，用 Google 账号或邮箱和密码注册。",
          "连接模型或代理：正在运行的 Ollama、LM Studio 或 vLLM 会被检测到；也可添加兼容 OpenAI 的 API，或使用内置的 Claude Code 和 Codex 工具。",
          "给代理布置第一个任务。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**依据[发布文件](https://github.com/voideditor/void/releases/tag/v0.2.86)和源代码。**"
        ],
        items: [
          "**安装包：**Apple 芯片和 Intel 的 macOS、Windows，以及 x86_64 和 arm64 的 Linux。",
          "**语音听写：**仅限 macOS 26 及以上的 Apple 芯片 Mac。",
          "**本地模型：**内存和 GPU 需求取决于所选运行环境和模型。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**[源代码](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)会在本机查找以下运行环境。**"
        ],
        items: [
          "**Ollama：**`127.0.0.1:11434` 或 `OLLAMA_HOST` 指定的地址；列出支持工具调用的模型。",
          "**LM Studio：**`127.0.0.1:1234`。",
          "**vLLM：**`127.0.0.1:8000`。"
        ]
      },
      features: {
        id: "key-features",
        title: "Void能做什么",
        content: [
          "**信息来自官网、仓库和源代码。**"
        ],
        items: [
          "**本地模型。** 据[源代码](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)，Void会在默认地址查找正在运行的Ollama、LM Studio或vLLM；Ollama只列出支持工具调用的模型。",
          "**其他来源。** 可添加任何OpenAI兼容API，安装包内附Claude Code与Codex命令行工具。",
          "**代理集群。** 经理代理协调多个代理，审查代理检查改动。",
          "**共享记忆。** 代理保存的项目笔记在你共享会话前只留在本地。",
          "**语音听写。** 在设备端运行；源代码限定为macOS 26及以上的Apple芯片Mac。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**基于所述功能的示例。**"
        ],
        items: [
          "**较大的任务：**经理代理分给多个代理，你在共享看板上跟进。",
          "**检查改动：**审查代理复核其他代理写的内容。",
          "**本地生成回复：**选择 Ollama 中的模型，回复在本机生成；登录和团队同步仍需联网。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**依据[隐私政策](https://voideditor.com/privacy)、版本说明和源代码。**"
        ],
        items: [
          "**保留默认共享设置：**在团队 GitHub 项目中，私人会话请选“Just me”。",
          "**忘记数据分析：**默认开启；如不需要请在设置中关闭。",
          "**找不到 Ollama 模型：**不支持工具调用的模型不会列出。",
          "**AppImage 无法启动：**请先赋予执行权限。"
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
            "应用": "[Zed](/zh/power-local-llm/zed-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / GPL与Apache",
            "主要区别": "带代理模式的完整编辑器"
          },
          {
            "应用": "[opencode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "核心免费 / MIT",
            "主要区别": "以终端为主的编程代理"
          },
          {
            "应用": "[Cline](/zh/power-local-llm/cline-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "VS Code与JetBrains内的扩展"
          }
        ],
        note: "请在各项目页面核对最新条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "用本地模型能完全离线吗？",
            a: "从现有资料看，不能完全离线：Void 能检测本地运行环境，但登录、团队同步和数据分析会使用在线服务。"
          },
          {
            q: "旧版Void编辑器在哪里？",
            a: "在legacy.voideditor.com和void-legacy仓库提供；主仓库还链接了社区续作。"
          },
          {
            q: "哪些留在本地，哪些上云？",
            a: "隐私政策称项目设置和聊天记录保存在本机，团队共享则通过Supabase同步会话。"
          },
          {
            q: "免费方案能与团队同步吗？",
            a: "条款描述了7天不限量团队同步试用；之后新的共享消息会留在本机，直到团队升级。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要一个开源的多编程代理工作区，并能接受注册账号，Void值得一看。它能使用本地模型，但它并非免账号、离线优先的编辑器，也和许多教程里的Void不是同一个产品。可按需关闭数据分析，私人工作选“Just me”，并收紧代理权限。想要传统编辑器体验，请看Zed或Cline。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[voideditor.com](https://voideditor.com) — 产品介绍",
          "[voideditor/void](https://github.com/voideditor/void) — README、许可证与源代码",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 2027年1月1日发布",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — 账号、分析、共享与代理权限",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — 价格与旧版编辑器"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Zed Review](/zh/power-local-llm/zed-review) — 带代理模式的代码编辑器。",
          "[opencode Review](/zh/power-local-llm/opencode-review) — 终端编程代理。",
          "[Cline Review](/zh/power-local-llm/cline-review) — 在现有编辑器中使用的代理。",
          "[Local LLM Software Directory](/zh/directory) — 本地AI工具目录。"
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
    title: "مراجعة Void Editor: فرق وكلاء مع نماذج محلية",
    seoTitle: "مراجعة Void Editor: فرق وكلاء مع نماذج محلية",
    intro: "Void تطبيق سطح مكتب برخصة MIT للعمل مع وكلاء البرمجة بالذكاء الاصطناعي، طوّرته Glass Devtools. التطبيق الحالي ليس نسخة VS Code المتفرعة التي حملت الاسم سابقاً. تستند المراجعة إلى [الموقع](https://voideditor.com) و[المستودع](https://github.com/voideditor/void) وسياسة الخصوصية والشروط، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة Void Editor: فرق من وكلاء البرمجة تعمل مع Ollama أو LM Studio أو vLLM. خطوات الإعداد والتنزيل والسعر والحساب والتحليلات والبدائل.",
    twitterDescription: "مراجعة Void Editor: فرق من وكلاء البرمجة تعمل مع Ollama أو LM Studio أو vLLM. خطوات الإعداد والتنزيل والسعر والحساب والتحليلات والبدائل.",
    audience: "للمطوّرين الذين يعرفون Void كنسخة من VS Code أو يبحثون عن تطبيق وكلاء مفتوح ويريدون معرفة متطلباته الآن.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Void editor",
    targetKeywords: [
      "مراجعة Void editor",
      "محرر Void بالذكاء الاصطناعي",
      "حساب Void editor",
      "Void editor مع Ollama",
      "Void IDE Glass Devtools",
      "محرر Void القديم"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**وفق [الموقع](https://voideditor.com) و[الشيفرة المصدرية](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) يشغّل Void فرقاً من وكلاء البرمجة يقودها وكيل مدير، ويمكنه استخدام نماذج Ollama أو LM Studio أو vLLM العاملة على الجهاز.** **إنه تطبيق سطح مكتب مفتوح المصدر على macOS وWindows وLinux يطلب إنشاء حساب أو تسجيل الدخول أولاً؛ أما المحرر السابق القائم على VS Code فيُسمّى الآن legacy.**",
    quickAnswerTop: {
      ar: {
        question: "هل يستخدم Void نماذج محلية، وهل تحتاج إلى حساب؟",
        answer: "نعم في الحالتين. تُظهر [الشيفرة المصدرية](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) أن التطبيق يبحث عن Ollama أو LM Studio أو vLLM قيد التشغيل، ودون تسجيل دخول تظهر [شاشة إنشاء حساب أو دخول](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx) قبل مساحة العمل. أما عبارة «دون حساب» في الموقع فتخص التصفح والتنزيل.",
        bullets: [
          "التسجيل عبر Google أو بالبريد وكلمة مرور.",
          "الاستخدام الفردي معلن أنه مجاني.",
          "يمكن ربط المحركات المحلية بعد ذلك."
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
        label: "قبل تثبيت Void",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Void؟",
        anchor: "what-is-void"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Void",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ما الذي يفعله Void",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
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
        label: "الحكم",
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
            text: "Void مساحة عمل على سطح المكتب يعمل فيها عدة وكلاء ذكاء اصطناعي على شيفرتك، مع محادثات وذاكرة يمكن للفريق مزامنتها."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتسجّل الدخول وتربط نموذجاً أو وكيل برمجة ثم تعطيه المهام؛ وما يغادر جهازك يتوقف على النموذج وإعدادات المشاركة."
          }
        ],
        items: [
          "آخر تحديث: صدر الإصدار 0.2.86 في 1 يناير 2027.",
          "الترخيص والمطوّر: MIT، شركة Glass Devtools, Inc.",
          "السعر: مجاني للأفراد؛ وخطة Team بـ 20 دولاراً أمريكياً للمقعد شهرياً والمقعد الأول مجاني.",
          "المثبّتات: DMG لأجهزة Mac، وEXE لنظام Windows، وAppImage وDEB لنظام Linux."
        ],
        callouts: [
          {
            type: "note",
            text: "مراجعة مبنية على المصادر: لا تثبيت ولا قياس أداء ولا تدقيق للشيفرة من PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Void",
        content: "**تحقّق من هذه النقاط قبل التثبيت، خاصة مع شيفرة العمل.**",
        items: [
          "التحليلات: تقول [سياسة الخصوصية](https://voideditor.com/privacy) إن تحليلات سطح المكتب مفعّلة افتراضياً وترسل أسماء النماذج وأعداد الرموز إلى PostHog في الولايات المتحدة دون نص الموجهات أو الشيفرة، ويمكن إيقافها من الإعدادات.",
          "مشاركة الفريق: بعد تفعيلها تُشارك الجلسات المؤهلة في مشاريع GitHub للفريق افتراضياً؛ واختر «Just me» لإبقاء جلسة خاصة.",
          "صلاحيات الوكلاء: تقول [الشروط](https://voideditor.com/terms) إن الوكلاء يستطيعون تعديل الملفات وتنفيذ الأوامر ودفع الشيفرة أو دمجها، وبعض الإجراءات دون سؤال مجدداً.",
          "Void القديم: يستخدم التطبيق الجديد هوية ومجلد بيانات مختلفين، فلا يحل محل [المحرر القديم](https://legacy.voideditor.com).",
          "البدائل: [Zed](/ar/power-local-llm/zed-review) محرراً كاملاً، و[opencode](/ar/power-local-llm/opencode-review) وكيلاً في الطرفية، و[Cline](/ar/power-local-llm/cline-review) داخل VS Code."
        ],
        note: "من السياسة والشروط والشيفرة، قُرئت في 1 يناير 2027."
      },
      overview: {
        id: "what-is-void",
        title: "ما هو Void؟",
        content: [
          "**يصف الموقع Void بأنه بيئة تطوير بالذكاء الاصطناعي للبشر والوكلاء: وكيل مدير يوزّع العمل وتظهر المهام على لوحة مشتركة.**",
          "يذكر [المستودع](https://github.com/voideditor/void) أن الإصدار السابق كان مبنياً على VS Code وما زال في فرع legacy ومستودع احتياطي. وقد تُظهر عمليات البحث عن «Void editor» أوصاف ذلك المنتج القديم."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُنزَّل Void من صفحة الإصدارات في GitHub بمثبّت لكل نظام تشغيل.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "DMG لمعالجات Apple أو Intel أو الشامل: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "AppImage أو DEB لمعماريتي x86_64 وarm64: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[voideditor.com](https://voideditor.com)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول عليه": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/voideditor/void](https://github.com/voideditor/void)، MIT"
          }
        ],
        note: "لا تحتاج المثبّتات إلى طرفية. واشتراكات النماذج أو الوكلاء يحصّلها مزوّدوها."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Void",
        content: [
          "**من [ملاحظات الإصدار](https://github.com/voideditor/void/releases/tag/v0.2.86) والشيفرة المصدرية.**"
        ],
        numberedItems: [
          "نزّل المثبّت المناسب لنظامك من [Releases](https://github.com/voideditor/void/releases/latest): ‏DMG أو EXE أو AppImage أو DEB.",
          "على Linux مع AppImage اجعل الملف قابلاً للتنفيذ عبر `chmod +x`.",
          "افتح Void وأنشئ حساباً عبر Google أو بالبريد الإلكتروني وكلمة مرور.",
          "اربط نموذجاً أو وكيلاً: يُكتشف Ollama أو LM Studio أو vLLM قيد التشغيل؛ ويمكنك أيضاً إضافة واجهة متوافقة مع OpenAI أو استخدام أداتي Claude Code وCodex المرفقتين.",
          "كلّف وكيلاً بمهمته الأولى."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**من [ملفات الإصدار](https://github.com/voideditor/void/releases/tag/v0.2.86) والشيفرة المصدرية.**"
        ],
        items: [
          "**المثبّتات:** ‏macOS على Apple Silicon وIntel، وWindows، وLinux على x86_64 وarm64.",
          "**الإملاء الصوتي:** أجهزة Mac بمعالج Apple Silicon ونظام macOS 26 أو أحدث فقط.",
          "**النماذج المحلية:** تتوقف حاجة الذاكرة ومعالج الرسومات على المحرك والنموذج المختارين."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**تبحث [الشيفرة المصدرية](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) عن هذه المحركات على جهازك.**"
        ],
        items: [
          "**Ollama:** ‏`127.0.0.1:11434` أو العنوان في `OLLAMA_HOST`؛ وتُعرض النماذج التي تدعم استدعاء الأدوات.",
          "**LM Studio:** ‏`127.0.0.1:1234`.",
          "**vLLM:** ‏`127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "ما الذي يفعله Void",
        content: [
          "**معلومات من الموقع والمستودع والشيفرة.**"
        ],
        items: [
          "**النماذج المحلية.** وفق [الشيفرة](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts) يبحث Void عن Ollama أو LM Studio أو vLLM العاملة على عناوينها الافتراضية، ويعرض من Ollama النماذج التي تدعم استدعاء الأدوات.",
          "**مزوّدون آخرون.** يمكن إضافة أي واجهة متوافقة مع OpenAI، وتتضمن النسخ أداتي Claude Code وCodex لسطر الأوامر.",
          "**أسراب الوكلاء.** وكيل مدير ينسّق عدة وكلاء، ووكلاء مراجعة يفحصون التغييرات.",
          "**ذاكرة مشتركة.** يحفظ الوكلاء ملاحظات المشروع محلياً حتى تشارك الجلسة مع فريق.",
          "**الإملاء الصوتي.** يعمل على الجهاز، وتقصره الشيفرة على أجهزة Mac بمعالجات Apple بنظام macOS 26 فأحدث."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        content: [
          "**أمثلة مبنية على الميزات الموصوفة.**"
        ],
        items: [
          "**مهمة كبيرة:** يوزّعها الوكيل المدير على عدة وكلاء، وتتابعهم على اللوحة المشتركة.",
          "**فحص التغييرات:** يراجع وكلاء مراجعون ما كتبه وكلاء آخرون.",
          "**ردود محلية:** اختر نموذجاً من Ollama لتُولَّد الردود على جهازك؛ أما تسجيل الدخول ومزامنة الفريق فيبقيان عبر الإنترنت."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**استناداً إلى [سياسة الخصوصية](https://voideditor.com/privacy) وملاحظات الإصدار والشيفرة.**"
        ],
        items: [
          "**ترك المشاركة على الوضع الافتراضي:** في مشاريع GitHub الجماعية اختر «Just me» للجلسات الخاصة.",
          "**نسيان التحليلات:** مفعّلة افتراضياً؛ أوقفها من الإعدادات إن شئت.",
          "**نموذج Ollama غير ظاهر:** النماذج التي لا تدعم الأدوات لا تُعرض.",
          "**ملف AppImage لا يعمل:** اجعله قابلاً للتنفيذ أولاً."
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
            "التطبيق": "[Zed](/ar/power-local-llm/zed-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئياً / GPL وApache",
            "الفرق الأساسي": "محرر كامل مع وضع الوكيل"
          },
          {
            "التطبيق": "[opencode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "النواة مجانية / MIT",
            "الفرق الأساسي": "وكيل برمجة في الطرفية"
          },
          {
            "التطبيق": "[Cline](/ar/power-local-llm/cline-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "إضافة داخل VS Code وJetBrains"
          }
        ],
        note: "تحقّق من الشروط الحالية لكل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Void دون اتصال تماماً بنماذج محلية؟",
            a: "ليس بحسب المصادر: يكتشف Void المحركات المحلية، لكن تسجيل الدخول ومزامنة الفريق والتحليلات تستخدم خدمات عبر الإنترنت."
          },
          {
            q: "أين محرر Void القديم؟",
            a: "يُعرض على legacy.voideditor.com وفي مستودع void-legacy، ويربط المستودع الرئيسي بمشاريع مجتمعية تكمله."
          },
          {
            q: "ما الذي يبقى محلياً وما الذي يذهب إلى السحابة؟",
            a: "تقول السياسة إن إعدادات المشروع وسجل المحادثات تبقى على حاسوبك، بينما تزامن المشاركة الجماعية الجلسات عبر Supabase."
          },
          {
            q: "هل تزامن الخطة المجانية مع فريق؟",
            a: "تصف الشروط تجربة سبعة أيام للمزامنة غير المحدودة، ثم تبقى الرسائل المشتركة الجديدة على جهازك حتى يترقى الفريق."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يستحق Void نظرة إن أردت مساحة مفتوحة المصدر لعدة وكلاء برمجة وقبلت إنشاء حساب. يمكنه استخدام نماذج محلية، لكنه ليس محرراً دون حساب يعمل بلا اتصال، وهو منتج مختلف عن Void الذي تصفه أدلة كثيرة. أوقف التحليلات إن شئت، واختر «Just me» للعمل الخاص، وضيّق صلاحيات الوكلاء. ولمحرر تقليدي انظر Zed أو Cline."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[voideditor.com](https://voideditor.com) — وصف المنتج",
          "[voideditor/void](https://github.com/voideditor/void) — README والرخصة والشيفرة",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 1 يناير 2027",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — الحساب والتحليلات والمشاركة والصلاحيات",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — الخطط والمحرر القديم"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Zed Review](/ar/power-local-llm/zed-review) — محرر سريع مع وضع الوكيل.",
          "[opencode Review](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية.",
          "[Cline Review](/ar/power-local-llm/cline-review) — وكيل داخل محررك الحالي.",
          "[Local LLM Software Directory](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Void Editor 리뷰: 에이전트 팀과 로컬 모델",
    seoTitle: "Void Editor 리뷰: 에이전트 팀과 로컬 모델",
    intro: "Void는 AI 코딩 에이전트와 작업하는 MIT 라이선스 데스크톱 앱으로, Glass Devtools가 만듭니다. 현재 앱은 예전에 같은 이름을 쓰던 VS Code 포크가 아닙니다. 이 리뷰는 2027년 1월 1일에 읽은 [웹사이트](https://voideditor.com), [저장소](https://github.com/voideditor/void), 개인정보 처리방침, 이용 약관을 바탕으로 합니다.",
    metaDescription: "Void Editor 리뷰: 여러 AI 코딩 에이전트를 Ollama, LM Studio, vLLM과 함께 씁니다. 설치 방법, 다운로드, 가격, 계정, 분석, 대안을 정리했습니다.",
    twitterDescription: "Void Editor 리뷰: 여러 AI 코딩 에이전트를 Ollama, LM Studio, vLLM과 함께 씁니다. 설치 방법, 다운로드, 가격, 계정, 분석, 대안을 정리했습니다.",
    audience: "VS Code 포크로 Void를 알던 개발자나 오픈 소스 에이전트 앱을 찾는 분께 현재 요구 조건을 알려 드립니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "void 에디터 리뷰",
    targetKeywords: [
      "void 에디터 리뷰",
      "void ai 에디터",
      "void 에디터 계정",
      "void 에디터 ollama",
      "void ide glass devtools",
      "void 구버전"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[공식 사이트](https://voideditor.com)와 [소스 코드](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)에 따르면 Void는 관리자 에이전트가 이끄는 여러 AI 코딩 에이전트를 운용하며, 실행 중인 Ollama, LM Studio, vLLM의 모델을 사용할 수 있습니다.** **macOS, Windows, Linux용 오픈 소스 데스크톱 앱이며 먼저 가입이나 로그인이 필요합니다. VS Code 기반의 이전 에디터는 이제 legacy로 불립니다.**",
    quickAnswerTop: {
      ko: {
        question: "Void는 로컬 모델을 쓸 수 있습니까? 계정이 필요합니까?",
        answer: "둘 다 그렇습니다. [소스 코드](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)를 보면 실행 중인 Ollama, LM Studio, vLLM을 찾으며, 로그인하지 않으면 작업 화면 전에 [가입 또는 로그인 화면](https://github.com/voideditor/void/blob/main/apps/desktop/src/renderer/welcome/Welcome.tsx)이 나옵니다. 사이트의 “계정 없이”는 둘러보기와 다운로드를 말합니다.",
        bullets: [
          "Google 또는 이메일과 비밀번호로 가입합니다.",
          "개인 사용은 무료로 표시됩니다.",
          "로컬 실행 환경은 그다음에 연결합니다."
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
        label: "Void 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Void란?",
        anchor: "what-is-void"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Void 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사양",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "Void의 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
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
            text: "Void는 여러 AI 에이전트가 코드를 작업하고 팀이 채팅과 메모리를 동기화할 수 있는 데스크톱 작업 공간입니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 로그인한 뒤 모델이나 코딩 에이전트를 연결해 작업을 맡깁니다. 컴퓨터 밖으로 나가는 것은 모델과 공유 설정에 달려 있습니다."
          }
        ],
        items: [
          "최근 업데이트: 0.2.86 버전은 2027년 1월 1일에 공개되었습니다.",
          "라이선스와 개발사: MIT, Glass Devtools, Inc.",
          "가격: 개인은 무료이며, Team 요금제는 좌석당 월 20달러(미국 달러)이고 첫 좌석은 무료입니다.",
          "설치 파일: Mac용 DMG, Windows용 EXE, Linux용 AppImage와 DEB."
        ],
        callouts: [
          {
            type: "note",
            text: "출처 기반 리뷰입니다. PromptQuorum은 설치, 벤치마크, 코드 감사를 하지 않았습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Void 설치 전에 확인할 점",
        content: "**특히 업무 코드에 쓰려면 설치 전에 다음을 확인하십시오.**",
        items: [
          "분석: [개인정보 처리방침](https://voideditor.com/privacy)에 따르면 데스크톱 분석은 기본으로 켜져 있고, 프롬프트 본문과 소스 코드 없이 모델 이름과 토큰 수를 미국의 PostHog로 보내며 설정에서 끌 수 있습니다.",
          "팀 공유: 켜면 팀 GitHub 프로젝트의 대상 세션이 기본으로 공유됩니다. “Just me”를 선택하면 비공개로 남습니다.",
          "에이전트 권한: [약관](https://voideditor.com/terms)에 따르면 에이전트는 파일 편집, 명령 실행, 코드 푸시나 병합이 가능하며 일부는 다시 묻지 않고 실행됩니다.",
          "구버전 Void: 새 앱은 다른 앱 식별자와 데이터 폴더를 쓰므로 [이전 에디터](https://legacy.voideditor.com)를 대체하지 않습니다.",
          "대안: 완전한 에디터는 [Zed](/ko/power-local-llm/zed-review), 터미널형은 [opencode](/ko/power-local-llm/opencode-review), VS Code 안에서는 [Cline](/ko/power-local-llm/cline-review)."
        ],
        note: "2027년 1월 1일에 읽은 처리방침, 약관, 소스 코드 기준입니다."
      },
      overview: {
        id: "what-is-void",
        title: "Void란?",
        content: [
          "**공식 사이트는 Void를 사람과 에이전트를 위한 AI IDE로 소개합니다. 관리자 에이전트가 일을 나누고 작업은 공유 보드에 표시됩니다.**",
          "[저장소](https://github.com/voideditor/void)에 따르면 이전 버전은 VS Code 기반이었고 legacy 브랜치와 백업 저장소에 남아 있습니다. “Void editor”를 검색하면 옛 제품 설명이 나올 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Void는 GitHub Releases 페이지에서 운영체제별 설치 파일로 받습니다.**"
        ],
        columns: [
          "항목",
          "받는 곳·내용"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 곳·내용": "Apple 실리콘, Intel, 유니버설 DMG: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "항목": "Windows",
            "받는 곳·내용": "Void-Setup.exe: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "항목": "Linux",
            "받는 곳·내용": "x86_64와 arm64용 AppImage 또는 DEB: [Releases](https://github.com/voideditor/void/releases/latest)"
          },
          {
            "항목": "웹사이트",
            "받는 곳·내용": "[voideditor.com](https://voideditor.com)"
          },
          {
            "항목": "개인정보",
            "받는 곳·내용": "[voideditor.com/privacy](https://voideditor.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 곳·내용": "[github.com/voideditor/void](https://github.com/voideditor/void), MIT"
          }
        ],
        note: "설치 파일은 터미널이 필요 없습니다. 모델이나 에이전트 구독료는 각 제공자가 청구합니다."
      },
      setup: {
        id: "setup",
        title: "Void 설치 방법",
        content: [
          "**[릴리스 노트](https://github.com/voideditor/void/releases/tag/v0.2.86)와 소스 코드 기준입니다.**"
        ],
        numberedItems: [
          "[Releases](https://github.com/voideditor/void/releases/latest)에서 운영체제에 맞는 설치 파일(DMG, EXE, AppImage, DEB)을 내려받습니다.",
          "Linux에서 AppImage를 쓰면 `chmod +x`로 실행 권한을 줍니다.",
          "Void를 열고 Google 또는 이메일과 비밀번호로 가입합니다.",
          "모델이나 에이전트를 연결합니다. 실행 중인 Ollama, LM Studio, vLLM은 감지되며, OpenAI 호환 API를 추가하거나 함께 제공되는 Claude Code와 Codex 도구를 쓸 수 있습니다.",
          "에이전트에게 첫 작업을 맡깁니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사양",
        content: [
          "**[릴리스 파일](https://github.com/voideditor/void/releases/tag/v0.2.86)과 소스 코드 기준입니다.**"
        ],
        items: [
          "**설치 파일:** Apple Silicon 및 Intel용 macOS, Windows, x86_64 및 arm64용 Linux.",
          "**음성 입력:** macOS 26 이상의 Apple Silicon Mac에서만 됩니다.",
          "**로컬 모델:** 필요한 메모리와 GPU는 선택한 실행 환경과 모델에 따라 다릅니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**[소스 코드](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)는 컴퓨터에서 다음 실행 환경을 찾습니다.**"
        ],
        items: [
          "**Ollama:** `127.0.0.1:11434` 또는 `OLLAMA_HOST`에 지정한 주소. 도구 호출을 지원하는 모델이 표시됩니다.",
          "**LM Studio:** `127.0.0.1:1234`.",
          "**vLLM:** `127.0.0.1:8000`."
        ]
      },
      features: {
        id: "key-features",
        title: "Void의 기능",
        content: [
          "**웹사이트, 저장소, 소스 코드의 내용입니다.**"
        ],
        items: [
          "**로컬 모델.** [소스](https://github.com/voideditor/void/blob/main/apps/desktop/src/main/providers/local.ts)에 따르면 기본 주소에서 실행 중인 Ollama, LM Studio, vLLM을 찾으며, Ollama는 도구 호출을 지원하는 모델을 나열합니다.",
          "**기타 제공자.** OpenAI 호환 API를 추가할 수 있고 빌드에는 Claude Code와 Codex 명령줄 도구가 포함됩니다.",
          "**에이전트 군집.** 관리자 에이전트가 여러 에이전트를 조율하고 리뷰 에이전트가 변경을 확인합니다.",
          "**공유 메모리.** 에이전트가 저장한 프로젝트 메모는 세션을 공유하기 전까지 로컬에 남습니다.",
          "**음성 받아쓰기.** 기기에서 처리하며 소스상 macOS 26 이상 Apple 실리콘 Mac으로 제한됩니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**설명된 기능을 바탕으로 한 예입니다.**"
        ],
        items: [
          "**큰 작업:** 관리자 에이전트가 여러 에이전트에게 나누고, 공유 보드에서 진행을 확인합니다.",
          "**변경 검토:** 리뷰 에이전트가 다른 에이전트가 작성한 내용을 살펴봅니다.",
          "**로컬 응답:** Ollama의 모델을 고르면 답변이 내 컴퓨터에서 생성됩니다. 로그인과 팀 동기화는 온라인으로 이뤄집니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**[개인정보 처리방침](https://voideditor.com/privacy), 릴리스 노트, 소스 코드 기준입니다.**"
        ],
        items: [
          "**공유를 기본값으로 두기:** 팀 GitHub 프로젝트에서 비공개 세션은 “Just me”를 선택합니다.",
          "**분석 설정 잊기:** 기본으로 켜져 있습니다. 원하면 설정에서 끕니다.",
          "**Ollama 모델이 안 보임:** 도구 호출을 지원하지 않는 모델은 목록에 없습니다.",
          "**AppImage가 실행되지 않음:** 먼저 실행 권한을 줍니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Zed](/ko/power-local-llm/zed-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / GPL·Apache",
            "핵심 차이": "에이전트 모드를 갖춘 완전한 에디터"
          },
          {
            "앱": "[opencode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "코어 무료 / MIT",
            "핵심 차이": "터미널 중심 코딩 에이전트"
          },
          {
            "앱": "[Cline](/ko/power-local-llm/cline-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "핵심 차이": "VS Code와 JetBrains 확장"
          }
        ],
        note: "최신 조건은 각 프로젝트에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "로컬 모델로 완전히 오프라인에서 쓸 수 있습니까?",
            a: "자료로 보면 완전한 오프라인은 아닙니다. 로컬 환경은 감지하지만 로그인, 팀 동기화, 분석은 온라인 서비스를 씁니다."
          },
          {
            q: "예전 Void 에디터는 어디에 있습니까?",
            a: "legacy.voideditor.com과 void-legacy 저장소에서 제공되며, 커뮤니티 후속판은 본 저장소에서 안내합니다."
          },
          {
            q: "무엇이 로컬에 남고 무엇이 클라우드로 갑니까?",
            a: "처리방침에 따르면 프로젝트 설정과 채팅 기록은 컴퓨터에 남고, 팀 공유는 Supabase를 통해 세션을 동기화합니다."
          },
          {
            q: "무료 요금제로 팀 동기화가 됩니까?",
            a: "약관은 7일 무제한 동기화 체험을 설명하며, 이후 새 공유 메시지는 팀이 업그레이드할 때까지 기기에 남습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "여러 코딩 에이전트를 위한 오픈 소스 작업 공간을 원하고 계정 생성을 받아들일 수 있다면 Void를 살펴볼 만합니다. 로컬 모델을 쓸 수 있지만, 계정 없는 오프라인 에디터가 아니며 많은 안내 글이 말하는 Void와는 다른 제품입니다. 필요하면 분석을 끄고 비공개 작업은 “Just me”로 두며 에이전트 권한을 좁히십시오. 전통적인 에디터를 원하면 Zed나 Cline을 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[voideditor.com](https://voideditor.com) — 제품 설명",
          "[voideditor/void](https://github.com/voideditor/void) — README, 라이선스, 소스 코드",
          "[Release v0.2.86](https://github.com/voideditor/void/releases/tag/v0.2.86) — 2027년 1월 1일 공개",
          "[Privacy](https://voideditor.com/privacy) · [Terms](https://voideditor.com/terms) — 계정, 분석, 공유, 권한",
          "[Pricing](https://voideditor.com/pricing) · [Void legacy](https://legacy.voideditor.com) — 요금제와 이전 에디터"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Zed Review](/ko/power-local-llm/zed-review) — 에이전트 모드를 갖춘 코드 에디터.",
          "[opencode Review](/ko/power-local-llm/opencode-review) — 터미널 코딩 에이전트.",
          "[Cline Review](/ko/power-local-llm/cline-review) — 기존 에디터 안의 에이전트.",
          "[Local LLM Software Directory](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
