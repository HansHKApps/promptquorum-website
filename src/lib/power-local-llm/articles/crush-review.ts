// Crush Review (Charmbracelet) — slug crush-review
// Sources read 2026-12-25, no hands-on testing: crush.charm.land (home, providers/local, advanced/metrics, advanced/provider-updates,
// configuration/permissions, installation), github.com/charmbracelet/crush (README, LICENSE.md, release v1.2.1), charm.land, hyper.charm.land.
// No prices. Charm says it is fully distributed across several countries -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://crush.charm.land/",
    nugget: {
      angle: "auto-discovers local models from Ollama, llama.cpp, LM Studio and others",
      fact: "The local models page says Crush can auto-discover models from local providers such as Ollama, llama.cpp, LM Studio and LiteLLM.",
      sourceUrl: "https://crush.charm.land/providers/local",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Crush CLI Review: A Coding Agent for Local Models",
    seoTitle: "Crush CLI Review: A Coding Agent for Local Models",
    intro: "[Crush](https://crush.charm.land) is a free terminal coding agent from Charmbracelet, the company behind the Charm terminal libraries. This review is based on the documentation, license file and [repository](https://github.com/charmbracelet/crush).",
    metaDescription: "Crush is a free terminal coding agent that works with Ollama, llama.cpp and LM Studio as well as cloud APIs. Setup, requirements, license and metrics.",
    twitterDescription: "Crush is a free terminal coding agent that works with Ollama, llama.cpp and LM Studio as well as cloud APIs. Setup, requirements, license and metrics.",
    audience: "Developers choosing a terminal coding agent who care about license terms, telemetry and local model support.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli",
    targetKeywords: [
      "crush cli",
      "crush review",
      "charm crush",
      "crush ollama",
      "crush local models",
      "crush license",
      "crush metrics"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush is a free terminal coding agent that can [discover the models](https://crush.charm.land/providers/local) of a local Ollama, llama.cpp or LM Studio server automatically.** It also works with cloud APIs, and you can switch models mid-session. **Before company use, check two points: the license is FSL-1.1-MIT, which is source-available, and usage metrics are on until you opt out.**",
    quickAnswerTop: {
      en: {
        question: "Can Crush use a local model?",
        answer: "Yes. The [local models page](https://crush.charm.land/providers/local) covers Ollama, llama.cpp, LM Studio and LiteLLM, and says Crush can discover their models automatically.",
        bullets: [
          "Runs on macOS, Linux, Windows, Android and BSD.",
          "Asks before tool calls by default.",
          "Extends through MCP, LSP, skills, hooks and plugins."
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
        label: "Before You Install Crush",
        anchor: "before-you-install"
      },
      {
        label: "What Is Crush?",
        anchor: "what-is-crush"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Crush",
        anchor: "setup"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Data Flow and Permissions",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "Crush is a free terminal coding agent that works with many model providers, including local servers."
          },
          {
            type: "plain-terms",
            text: "You run it inside a project folder, pick a model, and it reads, edits and runs commands after asking you."
          }
        ],
        items: [
          "Current release: 1.2.1, published 24 December 2026, with commits on 1 January 2027.",
          "License: [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md), which turns into MIT two years after each version is made available.",
          "Metrics: pseudonymous usage data is on by default.",
          "Models: your own API keys, local servers or Charm’s paid Hyper service."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on project sources, read on 1 January 2027. PromptQuorum has not installed, run or benchmarked Crush."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Crush",
        content: "**Check the license and the metrics setting before you adopt it.**",
        items: [
          "The [license](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) allows use, changes and redistribution for any purpose except a competing use: offering Crush, or a substitute for it, as a commercial product or service.",
          "Per the [metrics page](https://crush.charm.land/advanced/metrics), Crush records usage metadata tied to a device hash, never prompts or responses; opt out with `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1` or the config option.",
          "By default it also checks for [provider and model list updates](https://crush.charm.land/advanced/provider-updates); that can be switched off for restricted or air-gapped setups.",
          "The README’s getting-started path points to [Hyper](https://hyper.charm.land), Charm’s paid model provider; you can skip it and use your own keys or a local server."
        ],
        note: "Read on 1 January 2027 from the project’s license, documentation and README."
      },
      overview: {
        id: "what-is-crush",
        title: "What Is Crush?",
        content: [
          "**Crush is a single-binary terminal agent built on Charm’s libraries, with sessions per project and models you can switch mid-session.** It reads context from language servers (LSP) and adds tools through MCP servers.",
          "It also speaks the Agent Client Protocol, so editors such as Zed and JetBrains IDEs can run it as their agent."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Crush installs with one command from the usual package managers.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS, Linux (Homebrew)",
            "How to get it": "`brew install charmbracelet/tap/crush`"
          },
          {
            Option: "npm",
            "How to get it": "`npm install -g @charmland/crush`"
          },
          {
            Option: "Windows",
            "How to get it": "`winget install charmbracelet.crush`"
          },
          {
            Option: "All other options",
            "How to get it": "[Installation guide](https://crush.charm.land/installation)"
          },
          {
            Option: "Website",
            "How to get it": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "The [metrics page](https://crush.charm.land/advanced/metrics) covers Crush; [Hyper has its own privacy policy](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "Charm also publishes release binaries for each platform with checksums."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**Crush runs on macOS, Linux, Windows (PowerShell and WSL), Android and BSD; the model server or API you pick decides the hardware you need.**"
        ],
        items: [
          "A terminal and one of the supported systems.",
          "A model: your own API key, or a local server such as Ollama, llama.cpp, LM Studio or LiteLLM.",
          "For local models, a machine that can run the model you choose.",
          "On Android, an arm64 device."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Crush",
        content: [
          "**These steps follow the README, the [installation guide](https://crush.charm.land/installation) and the [local models page](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "Install with brew install charmbracelet/tap/crush, npm install -g @charmland/crush or winget install charmbracelet.crush.",
          "Open your project folder and run crush.",
          "Press ctrl+l to open the model picker, then paste an API key or choose a model.",
          "For Ollama, add the provider with `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"`; leave the model list empty so Crush fills it.",
          "Set CRUSH_DISABLE_METRICS=1 if you want metrics off.",
          "Approve tool calls as Crush asks for them."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**These points come from the project documentation.**"
        ],
        items: [
          "**Many providers.** OpenAI-, Anthropic-compatible and other APIs.",
          "**Sessions.** Several work sessions and contexts per project.",
          "**LSP and MCP.** Language servers for context, MCP over http, stdio or SSE.",
          "**Skills, hooks and plugins.** Scriptable extensions.",
          "**Client and server mode.** A documented HTTP API."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Switch models mid-session while keeping the context.",
          "Keep several sessions per project for separate tasks.",
          "Add MCP servers for extra tools and language servers (LSP) for code context.",
          "Run it inside Zed or a JetBrains IDE, which start crush acp.",
          "Pre-approve trusted tools with permissions allow, as in the [permissions guide](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Permissions",
        content: [
          "**Your prompts and code go to whichever model provider you select; with a local server they go to your own machine.** Crush’s own metrics are separate and described on the [metrics page](https://crush.charm.land/advanced/metrics), which adds that they may be linked to a Hyper account if you use Hyper.",
          "By default Crush asks before running tools, and a short list of read-only commands runs without a prompt. The [permissions page](https://crush.charm.land/configuration/permissions) calls this check best effort and advises a container or VM for repositories you do not trust. A “yolo” mode skips prompts."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements about what Crush records."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using --yolo casually.** It skips all permission prompts.",
          "**A local model prints JSON instead of using a tool.** An open [user report](https://github.com/charmbracelet/crush/issues/2073) describes this with Ollama.",
          "**A run stops after a malformed tool call.** An open [user report](https://github.com/charmbracelet/crush/issues/4055) describes strict providers such as Ollama rejecting the next request.",
          "**Restricted internet access.** Turn off [automatic provider updates](https://crush.charm.land/advanced/provider-updates)."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Coding quality.** It depends on the model you choose.",
          "**Permission check.** The [project calls its read-only check best effort](https://crush.charm.land/configuration/permissions); use a container or VM for repositories you do not trust.",
          "**Android.** Releases support arm64 only."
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
            App: "[OpenCode](/power-local-llm/opencode-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Terminal and desktop coding agent under the MIT license"
          },
          {
            App: "[goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "General local-first agent with desktop app and command line"
          },
          {
            App: "[OpenHands](/power-local-llm/openhands-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Larger software-engineering agent with its own workspace"
          }
        ],
        note: "Check current license and platforms on each project’s own page; none of these was tested side by side."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Crush open source?",
            a: "Its current license is FSL-1.1-MIT, which is usually called source-available. Each version also gets an MIT grant on its second anniversary."
          },
          {
            q: "Does Crush cost money?",
            a: "The tool is free. Model usage is billed by whichever provider you choose; Hyper has subscription and prepaid options."
          },
          {
            q: "Can I use it in my editor?",
            a: "Yes, through the Agent Client Protocol in editors such as Zed and JetBrains IDEs."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Crush suits developers who want a terminal agent with broad provider choice and documented local setups. Before company use, read the FSL terms and decide about metrics."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[crush.charm.land](https://crush.charm.land) — official documentation site, read 1 January 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — features and editor support, read 1 January 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — license terms, read 1 January 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — collected data and opt-out, read 1 January 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — approval behaviour, read 1 January 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — local model setup, read 1 January 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — release of 24 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenCode Review](/power-local-llm/opencode-review) — an MIT-licensed terminal coding agent.",
          "[goose Review](/power-local-llm/goose-review) — a general local-first agent.",
          "[OpenHands Review](/power-local-llm/openhands-review) — an open-source software engineering agent.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Crush CLI Review: A Coding Agent for Local Models",
      description: "Crush is a free terminal coding agent that works with Ollama, llama.cpp and LM Studio as well as cloud APIs. Setup, requirements, license and metrics.",
      url: "https://www.promptquorum.com/power-local-llm/crush-review",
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
      about: [
        {
          "@type": "Thing",
          name: "Crush"
        },
        {
          "@type": "Thing",
          name: "Local AI agents"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/crush-review"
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
          name: "Crush Review",
          item: "https://www.promptquorum.com/power-local-llm/crush-review"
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
    title: "Crush im Check: Coding-Agent im Terminal für lokale KI",
    seoTitle: "Crush im Check: Coding-Agent im Terminal für lokale KI",
    intro: "[Crush](https://crush.charm.land) ist ein kostenloser Coding-Agent für das Terminal von Charmbracelet, dem Unternehmen hinter den Charm-Bibliotheken. Diese Rezension stützt sich auf Dokumentation, Lizenzdatei und [Repository](https://github.com/charmbracelet/crush).",
    metaDescription: "Crush ist ein kostenloser Coding-Agent im Terminal für Ollama, llama.cpp, LM Studio und Cloud-APIs. Einrichtung, Anforderungen, Lizenz und Metriken.",
    twitterDescription: "Crush ist ein kostenloser Coding-Agent im Terminal für Ollama, llama.cpp, LM Studio und Cloud-APIs. Einrichtung, Anforderungen, Lizenz und Metriken.",
    audience: "Entwickler, die einen Terminal-Agenten wählen und auf Lizenz, Telemetrie und lokale Modelle achten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli deutsch",
    targetKeywords: [
      "crush cli deutsch",
      "crush test",
      "charm crush",
      "crush ollama",
      "crush lokale modelle",
      "crush lizenz",
      "crush metriken"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush ist ein kostenloser Coding-Agent im Terminal, der die [Modelle eines lokalen Servers](https://crush.charm.land/providers/local) wie Ollama, llama.cpp oder LM Studio automatisch findet.** Er arbeitet auch mit Cloud-APIs, und Sie können das Modell mitten in der Sitzung wechseln. **Vor dem Firmeneinsatz zwei Punkte prüfen: Die Lizenz ist FSL-1.1-MIT, also „source-available“ mit einsehbarem Code, und Nutzungsmetriken sind an, bis Sie sie abschalten.**",
    quickAnswerTop: {
      de: {
        question: "Kann Crush ein lokales Modell nutzen?",
        answer: "Ja. Die [Seite zu lokalen Modellen](https://crush.charm.land/providers/local) behandelt Ollama, llama.cpp, LM Studio und LiteLLM; Crush kann deren Modelle laut Doku automatisch erkennen.",
        bullets: [
          "Läuft unter macOS, Linux, Windows, Android und BSD.",
          "Fragt standardmäßig vor Werkzeugaufrufen.",
          "Erweiterbar über MCP, LSP, Skills, Hooks und Plugins."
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
        label: "Vor der Installation von Crush",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Crush?",
        anchor: "what-is-crush"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "So richten Sie Crush ein",
        anchor: "setup"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Datenfluss und Berechtigungen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Grenzen, die man kennen sollte",
        anchor: "who-should-not-use"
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
            text: "Crush ist ein kostenloser Coding-Agent im Terminal, der mit vielen Modellanbietern arbeitet, auch mit lokalen Servern."
          },
          {
            type: "plain-terms",
            text: "Sie starten ihn im Projektordner, wählen ein Modell, und er liest, ändert und führt nach Rückfrage Befehle aus."
          }
        ],
        items: [
          "Aktuelle Version: 1.2.1 vom 24. Dezember 2026, Commits am 1. Januar 2027.",
          "Lizenz: [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md); zwei Jahre nach Veröffentlichung wird jede Version zusätzlich unter MIT freigegeben.",
          "Metriken: Pseudonyme Nutzungsdaten sind standardmäßig aktiv.",
          "Modelle: eigene API-Schlüssel, lokale Server oder der kostenpflichtige Dienst Hyper von Charm."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind die Quellen des Projekts, gelesen am 1. Januar 2027. PromptQuorum hat Crush weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Crush",
        content: "**Prüfen Sie Lizenz und Metrik-Einstellung, bevor Sie Crush einführen.**",
        items: [
          "Die [Lizenz](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) erlaubt Nutzung, Änderung und Weitergabe zu jedem Zweck außer einer konkurrierenden Nutzung: Crush oder einen Ersatz dafür als kommerzielles Produkt oder Dienst anzubieten.",
          "Laut [Metrik-Seite](https://crush.charm.land/advanced/metrics) erfasst Crush Nutzungs-Metadaten mit einem Geräte-Hash, nie Prompts oder Antworten; abschalten mit `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1` oder der Konfiguration.",
          "Außerdem prüft es standardmäßig auf [Updates der Anbieter- und Modelllisten](https://crush.charm.land/advanced/provider-updates); das lässt sich für abgeschottete Umgebungen abschalten.",
          "Der Schnellstart im README führt zu [Hyper](https://hyper.charm.land), dem kostenpflichtigen Modelldienst von Charm; Sie können ihn auslassen und eigene Schlüssel oder einen lokalen Server nutzen."
        ],
        note: "Gelesen am 1. Januar 2027 in Lizenz, Dokumentation und README des Projekts."
      },
      overview: {
        id: "what-is-crush",
        title: "Was ist Crush?",
        content: [
          "**Crush ist ein Terminal-Agent als einzelne Programmdatei auf Basis der Charm-Bibliotheken, mit Sitzungen pro Projekt und Modellwechsel mitten in der Sitzung.** Kontext holt er über Language Server (LSP), Werkzeuge über MCP-Server.",
          "Er spricht auch das Agent Client Protocol, sodass Editoren wie Zed und JetBrains-IDEs ihn als Agenten nutzen können."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Crush wird mit einem Befehl über die üblichen Paketmanager installiert.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "macOS, Linux (Homebrew)",
            Bezug: "`brew install charmbracelet/tap/crush`"
          },
          {
            Option: "npm",
            Bezug: "`npm install -g @charmland/crush`"
          },
          {
            Option: "Windows",
            Bezug: "`winget install charmbracelet.crush`"
          },
          {
            Option: "Weitere Wege",
            Bezug: "[Installationsanleitung](https://crush.charm.land/installation)"
          },
          {
            Option: "Website",
            Bezug: "[crush.charm.land](https://crush.charm.land)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "Für Crush gilt die [Metrik-Seite](https://crush.charm.land/advanced/metrics); [Hyper hat eine eigene Datenschutzerklärung](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            Option: "Quellcode",
            Bezug: "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "Charm veröffentlicht außerdem Release-Binärdateien je Plattform mit Prüfsummen."
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        content: [
          "**Crush läuft unter macOS, Linux, Windows (PowerShell und WSL), Android und BSD; der gewählte Modellserver oder die API bestimmt die nötige Hardware.**"
        ],
        items: [
          "Ein Terminal und eines der unterstützten Systeme.",
          "Ein Modell: eigener API-Schlüssel oder ein lokaler Server wie Ollama, llama.cpp, LM Studio oder LiteLLM.",
          "Für lokale Modelle ein Rechner, der das gewählte Modell ausführen kann.",
          "Unter Android ein arm64-Gerät."
        ]
      },
      setup: {
        id: "setup",
        title: "So richten Sie Crush ein",
        content: [
          "**Die Schritte folgen der README, der [Installationsanleitung](https://crush.charm.land/installation) und der [Seite zu lokalen Modellen](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "Installieren Sie mit brew install charmbracelet/tap/crush, npm install -g @charmland/crush oder winget install charmbracelet.crush.",
          "Öffnen Sie Ihren Projektordner und starten Sie crush.",
          "Öffnen Sie mit Strg+L die Modellauswahl, fügen Sie einen API-Schlüssel ein oder wählen Sie ein Modell.",
          "Für Ollama fügen Sie den Anbieter mit `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"` hinzu; die Modellliste leer lassen, Crush füllt sie.",
          "Setzen Sie CRUSH_DISABLE_METRICS=1, wenn Sie keine Metriken wollen.",
          "Bestätigen Sie Werkzeugaufrufe, wenn Crush danach fragt."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Die Punkte stammen aus der Projektdokumentation.**"
        ],
        items: [
          "**Viele Anbieter.** OpenAI- und Anthropic-kompatible sowie weitere APIs.",
          "**Sitzungen.** Mehrere Arbeitssitzungen und Kontexte pro Projekt.",
          "**LSP und MCP.** Language Server für Kontext, MCP über http, stdio oder SSE.",
          "**Skills, Hooks und Plugins.** Skriptbare Erweiterungen.",
          "**Client-Server-Modus.** Mit dokumentierter HTTP-API."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Modell mitten in der Sitzung wechseln, ohne den Kontext zu verlieren.",
          "Mehrere Sitzungen je Projekt für getrennte Aufgaben führen.",
          "MCP-Server für zusätzliche Werkzeuge und Sprachserver (LSP) für Codekontext einbinden.",
          "In Zed oder einer JetBrains-IDE nutzen, die crush acp starten.",
          "Vertrauenswürdige Werkzeuge mit permissions allow freigeben, siehe [Rechte-Anleitung](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Berechtigungen",
        content: [
          "**Prompts und Code gehen an den gewählten Modellanbieter; bei einem lokalen Server an Ihren eigenen Rechner.** Davon getrennt sind die Metriken von Crush; laut [Metrik-Seite](https://crush.charm.land/advanced/metrics) können sie bei Nutzung von Hyper mit dem Konto verknüpft werden.",
          "Standardmäßig fragt Crush vor Werkzeugaufrufen; einige reine Lesebefehle laufen ohne Rückfrage. Die [Berechtigungsseite](https://crush.charm.land/configuration/permissions) nennt diese Prüfung „best effort“ und rät bei unbekannten Repositories zu Container oder VM. Ein „yolo“-Modus überspringt Rückfragen."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers dazu, was Crush erfasst."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**--yolo unbedacht nutzen.** Damit entfallen alle Rückfragen.",
          "**Ein lokales Modell gibt JSON aus, statt ein Werkzeug zu nutzen.** Ein offener [Nutzerbericht](https://github.com/charmbracelet/crush/issues/2073) beschreibt das mit Ollama.",
          "**Ein Lauf bricht nach einem fehlerhaften Werkzeugaufruf ab.** Ein offener [Nutzerbericht](https://github.com/charmbracelet/crush/issues/4055) beschreibt, dass strenge Anbieter wie Ollama die nächste Anfrage ablehnen.",
          "**Offline-Umgebungen.** Schalten Sie die [automatischen Anbieter-Updates](https://crush.charm.land/advanced/provider-updates) ab."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die man kennen sollte",
        items: [
          "**Code-Qualität.** Sie hängt vom gewählten Modell ab.",
          "**Rechteprüfung.** Das [Projekt nennt seine Nur-Lese-Prüfung eine Best-Effort-Prüfung](https://crush.charm.land/configuration/permissions); für fremde Repositories einen Container oder eine VM nutzen.",
          "**Android.** Die Releases unterstützen nur arm64."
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
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Terminal- und Desktop-Coding-Agent unter MIT-Lizenz"
          },
          {
            App: "[goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Allgemeiner lokal ausgerichteter Agent mit Desktop-App und CLI"
          },
          {
            App: "[OpenHands](/de/power-local-llm/openhands-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Größerer Agent für Softwareentwicklung mit eigenem Arbeitsbereich"
          }
        ],
        note: "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines wurde im direkten Vergleich getestet."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Crush Open Source?",
            a: "Die aktuelle Lizenz ist FSL-1.1-MIT, üblicherweise als „source-available“ bezeichnet. Jede Version erhält zum zweiten Jahrestag zusätzlich eine MIT-Freigabe."
          },
          {
            q: "Kostet Crush Geld?",
            a: "Das Werkzeug ist kostenlos. Die Modellnutzung rechnet der gewählte Anbieter ab; Hyper bietet Abo und Vorauszahlung."
          },
          {
            q: "Kann ich Crush im Editor nutzen?",
            a: "Ja, über das Agent Client Protocol, etwa in Zed und JetBrains-IDEs."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Crush passt zu Entwicklern, die einen Terminal-Agenten mit großer Anbieterauswahl und dokumentierten lokalen Setups wollen. Vor dem Firmeneinsatz sollten Sie die FSL-Bedingungen lesen und über die Metriken entscheiden."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[crush.charm.land](https://crush.charm.land) — offizielle Dokumentation, gelesen am 1. Januar 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — Funktionen und Editor-Anbindung, gelesen am 1. Januar 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — Lizenzbedingungen, gelesen am 1. Januar 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — erhobene Daten und Abschaltung, gelesen am 1. Januar 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — Freigabeverhalten, gelesen am 1. Januar 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — Einrichtung lokaler Modelle, gelesen am 1. Januar 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — Version vom 24. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenCode Review](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent unter MIT-Lizenz.",
          "[goose Review](/de/power-local-llm/goose-review) — ein allgemeiner lokal ausgerichteter Agent.",
          "[OpenHands Review](/de/power-local-llm/openhands-review) — ein quelloffener Agent für Softwareentwicklung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    title: "Avis Crush : agent de code en terminal, modèles locaux",
    seoTitle: "Avis Crush : agent de code en terminal, modèles locaux",
    intro: "[Crush](https://crush.charm.land) est un agent de code gratuit en terminal de Charmbracelet, l’éditeur des bibliothèques Charm. Cet avis s’appuie sur la documentation, le fichier de licence et le [dépôt](https://github.com/charmbracelet/crush).",
    metaDescription: "Crush est un agent de code gratuit en terminal pour Ollama, llama.cpp, LM Studio et les API cloud. Installation, prérequis, licence et métriques.",
    twitterDescription: "Crush est un agent de code gratuit en terminal pour Ollama, llama.cpp, LM Studio et les API cloud. Installation, prérequis, licence et métriques.",
    audience: "Les développeurs qui choisissent un agent en terminal et surveillent licence, télémétrie et modèles locaux.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli français",
    targetKeywords: [
      "crush cli français",
      "crush avis",
      "charm crush",
      "crush ollama",
      "crush modèles locaux",
      "crush licence",
      "crush métriques"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush est un agent de code gratuit en terminal capable de [détecter automatiquement les modèles](https://crush.charm.land/providers/local) d’un serveur local Ollama, llama.cpp ou LM Studio.** Il fonctionne aussi avec des API cloud et permet de changer de modèle en cours de session. **Avant un usage en entreprise, vérifiez deux points : la licence est FSL-1.1-MIT, au code consultable, et les métriques d’usage sont actives tant que vous ne les coupez pas.**",
    quickAnswerTop: {
      fr: {
        question: "Crush peut-il utiliser un modèle local ?",
        answer: "Oui. La [page des modèles locaux](https://crush.charm.land/providers/local) couvre Ollama, llama.cpp, LM Studio et LiteLLM, et indique que Crush peut découvrir leurs modèles automatiquement.",
        bullets: [
          "Fonctionne sous macOS, Linux, Windows, Android et BSD.",
          "Demande par défaut avant les appels d’outils.",
          "Extensible via MCP, LSP, skills, hooks et plugins."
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
        label: "Avant d’installer Crush",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Crush ?",
        anchor: "what-is-crush"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Installer et configurer Crush",
        anchor: "setup"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Flux de données et autorisations",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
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
            text: "Crush est un agent de code gratuit en terminal qui fonctionne avec de nombreux fournisseurs, y compris des serveurs locaux."
          },
          {
            type: "plain-terms",
            text: "Vous le lancez dans un dossier de projet, choisissez un modèle, et il lit, modifie et exécute des commandes après vous avoir demandé."
          }
        ],
        items: [
          "Version actuelle : 1.2.1 du 24 décembre 2026, avec des commits le 1er janvier 2027.",
          "Licence : [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) ; chaque version passe aussi sous MIT deux ans après sa mise à disposition.",
          "Métriques : des données d’usage pseudonymes sont activées par défaut.",
          "Modèles : vos clés API, des serveurs locaux ou le service payant Hyper de Charm."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après les sources du projet, lues le 1er janvier 2027. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Crush."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Crush",
        content: "**Vérifiez la licence et le réglage des métriques avant de l’adopter.**",
        items: [
          "La [licence](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) autorise l’usage, la modification et la redistribution à toute fin sauf une utilisation concurrente : proposer Crush, ou un substitut, comme produit ou service commercial.",
          "Selon la [page sur les métriques](https://crush.charm.land/advanced/metrics), Crush enregistre des métadonnées d’usage liées à une empreinte d’appareil, jamais les prompts ni les réponses ; désactivation par `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1` ou la configuration.",
          "Par défaut, il vérifie aussi les [mises à jour des listes de fournisseurs et modèles](https://crush.charm.land/advanced/provider-updates), ce qui peut être désactivé en environnement isolé.",
          "Le démarrage rapide du README oriente vers [Hyper](https://hyper.charm.land), le service payant de Charm ; vous pouvez l’ignorer et utiliser vos clés ou un serveur local."
        ],
        note: "Lu le 1er janvier 2027 dans la licence, la documentation et le README du projet."
      },
      overview: {
        id: "what-is-crush",
        title: "Qu’est-ce que Crush ?",
        content: [
          "**Crush est un agent en terminal livré en un seul binaire, bâti sur les bibliothèques Charm, avec des sessions par projet et un changement de modèle en cours de session.** Il tire du contexte des serveurs de langage (LSP) et ajoute des outils via MCP.",
          "Il parle aussi l’Agent Client Protocol : des éditeurs comme Zed et les IDE JetBrains peuvent l’utiliser comme agent."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**Crush s’installe en une commande avec les gestionnaires de paquets habituels.**"
        ],
        columns: [
          "Option",
          "Accès"
        ],
        rows: [
          {
            Option: "macOS, Linux (Homebrew)",
            "Accès": "`brew install charmbracelet/tap/crush`"
          },
          {
            Option: "npm",
            "Accès": "`npm install -g @charmland/crush`"
          },
          {
            Option: "Windows",
            "Accès": "`winget install charmbracelet.crush`"
          },
          {
            Option: "Autres méthodes",
            "Accès": "[Guide d’installation](https://crush.charm.land/installation)"
          },
          {
            Option: "Site web",
            "Accès": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            Option: "Politique de confidentialité",
            "Accès": "La [page des métriques](https://crush.charm.land/advanced/metrics) couvre Crush ; [Hyper a sa propre politique de confidentialité](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            Option: "Code source",
            "Accès": "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "Charm publie aussi des binaires par plateforme avec sommes de contrôle."
      },
      requirements: {
        id: "requirements",
        title: "Prérequis",
        content: [
          "**Crush fonctionne sous macOS, Linux, Windows (PowerShell et WSL), Android et BSD ; le serveur de modèle ou l’API choisi détermine le matériel nécessaire.**"
        ],
        items: [
          "Un terminal et l’un des systèmes pris en charge.",
          "Un modèle : votre clé API ou un serveur local comme Ollama, llama.cpp, LM Studio ou LiteLLM.",
          "Pour les modèles locaux, une machine capable d’exécuter le modèle choisi.",
          "Sous Android, un appareil arm64."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Crush",
        content: [
          "**Les étapes suivent le README, le [guide d’installation](https://crush.charm.land/installation) et la [page des modèles locaux](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "Installez avec brew install charmbracelet/tap/crush, npm install -g @charmland/crush ou winget install charmbracelet.crush.",
          "Ouvrez le dossier du projet et lancez crush.",
          "Avec Ctrl+L, ouvrez le sélecteur de modèles, collez une clé API ou choisissez un modèle.",
          "Pour Ollama, ajoutez le fournisseur avec `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"` ; laissez la liste des modèles vide, Crush la remplit.",
          "Définissez CRUSH_DISABLE_METRICS=1 pour couper les métriques.",
          "Approuvez les appels d’outils quand Crush le demande."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Ces points proviennent de la documentation du projet.**"
        ],
        items: [
          "**Nombreux fournisseurs.** API compatibles OpenAI, Anthropic et autres.",
          "**Sessions.** Plusieurs sessions et contextes par projet.",
          "**LSP et MCP.** Serveurs de langage pour le contexte, MCP via http, stdio ou SSE.",
          "**Skills, hooks et plugins.** Extensions scriptables.",
          "**Mode client-serveur.** Avec API HTTP documentée."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Changer de modèle en cours de session en gardant le contexte.",
          "Garder plusieurs sessions par projet pour des tâches distinctes.",
          "Ajouter des serveurs MCP pour des outils et des serveurs de langage (LSP) pour le contexte.",
          "L’utiliser dans Zed ou un IDE JetBrains, qui lancent crush acp.",
          "Autoriser à l’avance des outils de confiance avec permissions allow, voir le [guide des permissions](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et autorisations",
        content: [
          "**Vos prompts et votre code vont au fournisseur de modèle choisi ; avec un serveur local, à votre propre machine.** Les métriques de Crush sont distinctes ; la [page dédiée](https://crush.charm.land/advanced/metrics) précise qu’elles peuvent être liées à un compte Hyper si vous l’utilisez.",
          "Par défaut, Crush demande avant d’exécuter des outils, et quelques commandes en lecture seule passent sans question. La [page des autorisations](https://crush.charm.land/configuration/permissions) parle d’une vérification « best effort » et conseille un conteneur ou une VM pour les dépôts non fiables. Un mode « yolo » saute les demandes."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur sur ce que Crush enregistre."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Utiliser --yolo à la légère.** Il supprime toutes les demandes de confirmation.",
          "**Un modèle local affiche du JSON au lieu d’utiliser un outil.** Un [signalement d’utilisateur](https://github.com/charmbracelet/crush/issues/2073) ouvert le décrit avec Ollama.",
          "**Une exécution s’arrête après un appel d’outil mal formé.** Un [signalement d’utilisateur](https://github.com/charmbracelet/crush/issues/4055) ouvert décrit des fournisseurs stricts comme Ollama qui refusent la requête suivante.",
          "**Environnement hors ligne.** Désactivez les [mises à jour automatiques des fournisseurs](https://crush.charm.land/advanced/provider-updates)."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Qualité du code.** Elle dépend du modèle choisi.",
          "**Contrôle des permissions.** Le [projet qualifie son contrôle de lecture seule de best effort](https://crush.charm.land/configuration/permissions) ; utilisez un conteneur ou une VM pour des dépôts non fiables.",
          "**Android.** Les versions publiées ne prennent en charge que l’arm64."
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
            Application: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Agent de code en terminal et sur bureau sous licence MIT"
          },
          {
            Application: "[goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent généraliste orienté local avec application de bureau et CLI"
          },
          {
            Application: "[OpenHands](/fr/power-local-llm/openhands-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent d’ingénierie logicielle plus vaste avec son espace de travail"
          }
        ],
        note: "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n’a été testé en comparaison directe."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Crush est-il open source ?",
            a: "Sa licence actuelle est FSL-1.1-MIT, généralement qualifiée de « source-available ». Chaque version reçoit aussi une autorisation MIT à son deuxième anniversaire."
          },
          {
            q: "Crush est-il payant ?",
            a: "L’outil est gratuit. L’usage des modèles est facturé par le fournisseur choisi ; Hyper propose abonnement et prépaiement."
          },
          {
            q: "Puis-je l’utiliser dans mon éditeur ?",
            a: "Oui, via l’Agent Client Protocol, par exemple dans Zed et les IDE JetBrains."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Crush convient aux développeurs qui veulent un agent en terminal avec un large choix de fournisseurs et des installations locales documentées. Avant un usage en entreprise, lisez les conditions FSL et décidez pour les métriques."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[crush.charm.land](https://crush.charm.land) — documentation officielle, consultée le 1er janvier 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — fonctions et intégration aux éditeurs, consulté le 1er janvier 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — conditions de licence, consulté le 1er janvier 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — données collectées et désactivation, consulté le 1er janvier 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — comportement de validation, consulté le 1er janvier 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — configuration des modèles locaux, consulté le 1er janvier 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — version du 24 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenCode Review](/fr/power-local-llm/opencode-review) — un agent de code en terminal sous MIT.",
          "[goose Review](/fr/power-local-llm/goose-review) — un agent généraliste orienté local.",
          "[OpenHands Review](/fr/power-local-llm/openhands-review) — un agent open source d’ingénierie logicielle.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
    title: "Reseña de Crush: agente de código para modelos locales",
    seoTitle: "Reseña de Crush: agente de código para modelos locales",
    intro: "[Crush](https://crush.charm.land) es un agente de código gratuito para terminal de Charmbracelet, la empresa de las bibliotecas Charm. Esta reseña se basa en la documentación, el archivo de licencia y el [repositorio](https://github.com/charmbracelet/crush).",
    metaDescription: "Crush es un agente de código gratuito en terminal para Ollama, llama.cpp, LM Studio y APIs en la nube. Instalación, requisitos, licencia y métricas.",
    twitterDescription: "Crush es un agente de código gratuito en terminal para Ollama, llama.cpp, LM Studio y APIs en la nube. Instalación, requisitos, licencia y métricas.",
    audience: "Desarrolladores que eligen un agente en terminal y se fijan en licencia, telemetría y modelos locales.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli español",
    targetKeywords: [
      "crush cli español",
      "crush reseña",
      "charm crush",
      "crush ollama",
      "crush modelos locales",
      "crush licencia",
      "crush métricas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush es un agente de código gratuito en terminal que puede [detectar automáticamente los modelos](https://crush.charm.land/providers/local) de un servidor local Ollama, llama.cpp o LM Studio.** También funciona con APIs en la nube y permite cambiar de modelo a mitad de sesión. **Antes de usarlo en una empresa, revisa dos puntos: la licencia es FSL-1.1-MIT, con código visible, y las métricas de uso están activas hasta que las desactives.**",
    quickAnswerTop: {
      es: {
        question: "¿Crush puede usar un modelo local?",
        answer: "Sí. La [página de modelos locales](https://crush.charm.land/providers/local) cubre Ollama, llama.cpp, LM Studio y LiteLLM, e indica que Crush puede descubrir sus modelos automáticamente.",
        bullets: [
          "Funciona en macOS, Linux, Windows, Android y BSD.",
          "Por defecto pregunta antes de usar herramientas.",
          "Se amplía con MCP, LSP, skills, hooks y plugins."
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
        label: "Antes de instalar Crush",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Crush?",
        anchor: "what-is-crush"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo configurar Crush",
        anchor: "setup"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Flujo de datos y permisos",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Límites que conviene conocer",
        anchor: "who-should-not-use"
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
            text: "Crush es un agente de programación gratuito para terminal que funciona con muchos proveedores, incluidos servidores locales."
          },
          {
            type: "plain-terms",
            text: "Lo ejecutas en la carpeta del proyecto, eliges un modelo y lee, edita y ejecuta comandos tras preguntarte."
          }
        ],
        items: [
          "Versión actual: 1.2.1, del 24 de diciembre de 2026, con commits el 1 de enero de 2027.",
          "Licencia: [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md); cada versión pasa además a MIT dos años después de publicarse.",
          "Métricas: los datos de uso seudónimos vienen activados.",
          "Modelos: tus claves de API, servidores locales o el servicio de pago Hyper de Charm."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en fuentes del proyecto, leídas el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni medido Crush."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Crush",
        content: "**Revisa la licencia y el ajuste de métricas antes de adoptarlo.**",
        items: [
          "La [licencia](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) permite usar, modificar y redistribuir con cualquier fin salvo un uso competidor: ofrecer Crush, o un sustituto, como producto o servicio comercial.",
          "Según la [página de métricas](https://crush.charm.land/advanced/metrics), Crush registra metadatos de uso ligados a un hash del dispositivo, nunca prompts ni respuestas; se desactivan con `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1` o la configuración.",
          "Por defecto también busca [actualizaciones de las listas de proveedores y modelos](https://crush.charm.land/advanced/provider-updates), algo que se puede desactivar en entornos aislados.",
          "El inicio rápido del README lleva a [Hyper](https://hyper.charm.land), el proveedor de pago de Charm; puedes omitirlo y usar tus claves o un servidor local."
        ],
        note: "Leído el 1 de enero de 2027 en la licencia, la documentación y el README del proyecto."
      },
      overview: {
        id: "what-is-crush",
        title: "¿Qué es Crush?",
        content: [
          "**Crush es un agente de terminal en un único binario, construido con las librerías de Charm, con sesiones por proyecto y cambio de modelo a mitad de sesión.** Toma contexto de servidores de lenguaje (LSP) y añade herramientas con MCP.",
          "También habla el Agent Client Protocol, así que editores como Zed y los IDE de JetBrains pueden usarlo como agente."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Crush se instala con un comando desde los gestores de paquetes habituales.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "macOS, Linux (Homebrew)",
            "Cómo obtenerlo": "`brew install charmbracelet/tap/crush`"
          },
          {
            "Opción": "npm",
            "Cómo obtenerlo": "`npm install -g @charmland/crush`"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "`winget install charmbracelet.crush`"
          },
          {
            "Opción": "Otras opciones",
            "Cómo obtenerlo": "[Guía de instalación](https://crush.charm.land/installation)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "La [página de métricas](https://crush.charm.land/advanced/metrics) trata Crush; [Hyper tiene su propia política de privacidad](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "Charm también publica binarios por plataforma con sumas de verificación."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Crush funciona en macOS, Linux, Windows (PowerShell y WSL), Android y BSD; el servidor de modelos o la API que elijas determina el hardware necesario.**"
        ],
        items: [
          "Un terminal y uno de los sistemas admitidos.",
          "Un modelo: tu clave API o un servidor local como Ollama, llama.cpp, LM Studio o LiteLLM.",
          "Para modelos locales, un equipo capaz de ejecutar el modelo elegido.",
          "En Android, un dispositivo arm64."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Crush",
        content: [
          "**Los pasos siguen el README, la [guía de instalación](https://crush.charm.land/installation) y la [página de modelos locales](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "Instala con brew install charmbracelet/tap/crush, npm install -g @charmland/crush o winget install charmbracelet.crush.",
          "Abre la carpeta del proyecto y ejecuta crush.",
          "Con Ctrl+L abre el selector de modelos, pega una clave API o elige un modelo.",
          "Para Ollama, añade el proveedor con `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"`; deja vacía la lista de modelos y Crush la rellena.",
          "Define CRUSH_DISABLE_METRICS=1 si quieres desactivar las métricas.",
          "Aprueba las llamadas a herramientas cuando Crush lo pida."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Estos puntos provienen de la documentación del proyecto.**"
        ],
        items: [
          "**Muchos proveedores.** APIs compatibles con OpenAI, Anthropic y otras.",
          "**Sesiones.** Varias sesiones y contextos por proyecto.",
          "**LSP y MCP.** Servidores de lenguaje para contexto y MCP por http, stdio o SSE.",
          "**Skills, hooks y plugins.** Extensiones programables.",
          "**Modo cliente-servidor.** Con una API HTTP documentada."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Cambiar de modelo a mitad de sesión conservando el contexto.",
          "Mantener varias sesiones por proyecto para tareas separadas.",
          "Añadir servidores MCP para herramientas y servidores de lenguaje (LSP) para contexto.",
          "Usarlo en Zed o un IDE de JetBrains, que arrancan crush acp.",
          "Aprobar de antemano herramientas de confianza con permissions allow, según la [guía de permisos](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y permisos",
        content: [
          "**Tus prompts y código van al proveedor de modelos que elijas; con un servidor local, a tu propio equipo.** Las métricas de Crush son aparte; la [página de métricas](https://crush.charm.land/advanced/metrics) añade que pueden vincularse a una cuenta de Hyper si la usas.",
          "Por defecto Crush pregunta antes de ejecutar herramientas y unos pocos comandos de solo lectura pasan sin aviso. La [página de permisos](https://crush.charm.land/configuration/permissions) llama a esta comprobación «best effort» y aconseja un contenedor o máquina virtual para repositorios no fiables. Un modo «yolo» omite las preguntas."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador sobre lo que registra Crush."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar --yolo a la ligera.** Omite todas las confirmaciones.",
          "**Un modelo local muestra JSON en lugar de usar una herramienta.** Un [informe de usuario](https://github.com/charmbracelet/crush/issues/2073) abierto lo describe con Ollama.",
          "**Una ejecución se detiene tras una llamada mal formada.** Un [informe de usuario](https://github.com/charmbracelet/crush/issues/4055) abierto describe que proveedores estrictos como Ollama rechazan la siguiente petición.",
          "**Entornos sin conexión.** Desactiva las [actualizaciones automáticas de proveedores](https://crush.charm.land/advanced/provider-updates)."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Calidad del código.** Depende del modelo que elijas.",
          "**Control de permisos.** El [proyecto califica su control de solo lectura como de mejor esfuerzo](https://crush.charm.land/configuration/permissions); usa un contenedor o una VM con repositorios no fiables.",
          "**Android.** Las versiones publicadas solo admiten arm64."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[OpenCode](/es/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Agente de código para terminal y escritorio con licencia MIT"
          },
          {
            App: "[goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente general orientado a lo local con app de escritorio y CLI"
          },
          {
            App: "[OpenHands](/es/power-local-llm/openhands-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente de ingeniería de software más amplio con su propio espacio"
          }
        ],
        note: "Comprueba licencia y plataformas en la página de cada proyecto; ninguno se ha probado en paralelo."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Crush es código abierto?",
            a: "Su licencia actual es FSL-1.1-MIT, que suele llamarse «source-available». Cada versión recibe además una concesión MIT en su segundo aniversario."
          },
          {
            q: "¿Crush cuesta dinero?",
            a: "La herramienta es gratuita. El uso de modelos lo cobra el proveedor elegido; Hyper ofrece suscripción y prepago."
          },
          {
            q: "¿Puedo usarlo en mi editor?",
            a: "Sí, mediante el Agent Client Protocol, por ejemplo en Zed y los IDE de JetBrains."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Crush encaja con desarrolladores que quieren un agente de terminal con mucha elección de proveedores e instalaciones locales documentadas. Antes de usarlo en una empresa, lee los términos FSL y decide sobre las métricas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[crush.charm.land](https://crush.charm.land) — documentación oficial, leída el 1 de enero de 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — funciones y editores, leído el 1 de enero de 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — condiciones de licencia, leído el 1 de enero de 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — datos recogidos y desactivación, leído el 1 de enero de 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — comportamiento de aprobación, leído el 1 de enero de 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — configuración de modelos locales, leído el 1 de enero de 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — versión del 24 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenCode Review](/es/power-local-llm/opencode-review) — un agente de terminal con licencia MIT.",
          "[goose Review](/es/power-local-llm/goose-review) — un agente general orientado a lo local.",
          "[OpenHands Review](/es/power-local-llm/openhands-review) — un agente abierto de ingeniería de software.",
          "[Directorio de software LLM local](/es/directory)"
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
    title: "Análise do Crush: agente de código para modelos locais",
    seoTitle: "Análise do Crush: agente de código para modelos locais",
    intro: "O [Crush](https://crush.charm.land) é um agente de código gratuito para terminal da Charmbracelet, empresa das bibliotecas Charm. Esta análise se baseia na documentação, no arquivo de licença e no [repositório](https://github.com/charmbracelet/crush).",
    metaDescription: "O Crush é um agente de código gratuito no terminal para Ollama, llama.cpp, LM Studio e APIs na nuvem. Instalação, requisitos, licença e métricas.",
    twitterDescription: "O Crush é um agente de código gratuito no terminal para Ollama, llama.cpp, LM Studio e APIs na nuvem. Instalação, requisitos, licença e métricas.",
    audience: "Desenvolvedores que escolhem um agente no terminal e olham licença, telemetria e modelos locais.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli português",
    targetKeywords: [
      "crush cli português",
      "crush análise",
      "charm crush",
      "crush ollama",
      "crush modelos locais",
      "crush licença",
      "crush métricas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O Crush é um agente de código gratuito no terminal capaz de [descobrir automaticamente os modelos](https://crush.charm.land/providers/local) de um servidor local Ollama, llama.cpp ou LM Studio.** Também funciona com APIs na nuvem e permite trocar de modelo no meio da sessão. **Antes do uso em empresa, confira dois pontos: a licença é FSL-1.1-MIT, com código visível, e as métricas de uso ficam ativas até você desativá-las.**",
    quickAnswerTop: {
      pt: {
        question: "O Crush pode usar um modelo local?",
        answer: "Sim. A [página de modelos locais](https://crush.charm.land/providers/local) cobre Ollama, llama.cpp, LM Studio e LiteLLM e diz que o Crush pode descobrir os modelos automaticamente.",
        bullets: [
          "Roda em macOS, Linux, Windows, Android e BSD.",
          "Por padrão pergunta antes de usar ferramentas.",
          "Ampliável com MCP, LSP, skills, hooks e plugins."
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
        label: "Antes de instalar o Crush",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Crush?",
        anchor: "what-is-crush"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como configurar o Crush",
        anchor: "setup"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Fluxo de dados e permissões",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Limites para conhecer",
        anchor: "who-should-not-use"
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
        label: "Leituras relacionadas",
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
            text: "O Crush é um agente de programação gratuito no terminal que funciona com muitos provedores, inclusive servidores locais."
          },
          {
            type: "plain-terms",
            text: "Você o executa na pasta do projeto, escolhe um modelo e ele lê, edita e roda comandos depois de perguntar."
          }
        ],
        items: [
          "Versão atual: 1.2.1, de 24 de dezembro de 2026, com commits em 1 de janeiro de 2027.",
          "Licença: [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md); cada versão também passa a MIT dois anos após ser disponibilizada.",
          "Métricas: dados de uso pseudônimos vêm ativados.",
          "Modelos: suas chaves de API, servidores locais ou o serviço pago Hyper da Charm."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base em fontes do projeto, lidas em 1 de janeiro de 2027. A PromptQuorum não instalou, executou nem mediu o Crush."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Crush",
        content: "**Verifique a licença e a configuração de métricas antes de adotar.**",
        items: [
          "A [licença](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) permite usar, modificar e redistribuir para qualquer fim, exceto uso concorrente: oferecer o Crush, ou um substituto, como produto ou serviço comercial.",
          "Segundo a [página de métricas](https://crush.charm.land/advanced/metrics), o Crush registra metadados de uso ligados a um hash do aparelho, nunca prompts ou respostas; desative com `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1` ou na configuração.",
          "Por padrão ele também busca [atualizações das listas de provedores e modelos](https://crush.charm.land/advanced/provider-updates), o que pode ser desligado em ambientes isolados.",
          "O início rápido do README leva ao [Hyper](https://hyper.charm.land), o provedor pago da Charm; você pode pular e usar suas chaves ou um servidor local."
        ],
        note: "Lido em 1 de janeiro de 2027 na licença, na documentação e no README do projeto."
      },
      overview: {
        id: "what-is-crush",
        title: "O que é o Crush?",
        content: [
          "**O Crush é um agente de terminal em um único binário, feito com as bibliotecas da Charm, com sessões por projeto e troca de modelo no meio da sessão.** Ele pega contexto de servidores de linguagem (LSP) e ganha ferramentas via MCP.",
          "Ele também fala o Agent Client Protocol, então editores como Zed e as IDEs da JetBrains podem usá-lo como agente."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Crush é instalado com um comando pelos gerenciadores de pacotes usuais.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS, Linux (Homebrew)",
            "Como obter": "`brew install charmbracelet/tap/crush`"
          },
          {
            "Opção": "npm",
            "Como obter": "`npm install -g @charmland/crush`"
          },
          {
            "Opção": "Windows",
            "Como obter": "`winget install charmbracelet.crush`"
          },
          {
            "Opção": "Outras opções",
            "Como obter": "[Guia de instalação](https://crush.charm.land/installation)"
          },
          {
            "Opção": "Site",
            "Como obter": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "A [página de métricas](https://crush.charm.land/advanced/metrics) trata do Crush; [o Hyper tem sua própria política de privacidade](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "A Charm também publica binários por plataforma com somas de verificação."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**O Crush roda em macOS, Linux, Windows (PowerShell e WSL), Android e BSD; o servidor de modelos ou a API escolhidos determinam o hardware necessário.**"
        ],
        items: [
          "Um terminal e um dos sistemas suportados.",
          "Um modelo: sua chave de API ou um servidor local como Ollama, llama.cpp, LM Studio ou LiteLLM.",
          "Para modelos locais, um computador capaz de rodar o modelo escolhido.",
          "No Android, um aparelho arm64."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Crush",
        content: [
          "**Os passos seguem o README, o [guia de instalação](https://crush.charm.land/installation) e a [página de modelos locais](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "Instale com brew install charmbracelet/tap/crush, npm install -g @charmland/crush ou winget install charmbracelet.crush.",
          "Abra a pasta do projeto e execute crush.",
          "Com Ctrl+L abra o seletor de modelos, cole uma chave de API ou escolha um modelo.",
          "Para o Ollama, adicione o provedor com `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"`; deixe a lista de modelos vazia que o Crush a preenche.",
          "Defina CRUSH_DISABLE_METRICS=1 para desligar as métricas.",
          "Aprove as chamadas de ferramentas quando o Crush pedir."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Estes pontos vêm da documentação do projeto.**"
        ],
        items: [
          "**Muitos provedores.** APIs compatíveis com OpenAI, Anthropic e outras.",
          "**Sessões.** Várias sessões e contextos por projeto.",
          "**LSP e MCP.** Servidores de linguagem para contexto e MCP via http, stdio ou SSE.",
          "**Skills, hooks e plugins.** Extensões programáveis.",
          "**Modo cliente-servidor.** Com API HTTP documentada."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Trocar de modelo no meio da sessão mantendo o contexto.",
          "Manter várias sessões por projeto para tarefas separadas.",
          "Adicionar servidores MCP para ferramentas e servidores de linguagem (LSP) para contexto.",
          "Usar no Zed ou numa IDE JetBrains, que iniciam crush acp.",
          "Pré-aprovar ferramentas confiáveis com permissions allow, veja o [guia de permissões](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e permissões",
        content: [
          "**Seus prompts e código vão ao provedor de modelo escolhido; com um servidor local, ao seu próprio computador.** As métricas do Crush são à parte; a [página de métricas](https://crush.charm.land/advanced/metrics) acrescenta que podem ser ligadas a uma conta Hyper se você usar o serviço.",
          "Por padrão o Crush pergunta antes de executar ferramentas, e alguns comandos somente de leitura passam sem aviso. A [página de permissões](https://crush.charm.land/configuration/permissions) chama a verificação de \"best effort\" e aconselha contêiner ou máquina virtual para repositórios não confiáveis. Um modo \"yolo\" pula as perguntas."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor sobre o que o Crush registra."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar --yolo sem cuidado.** Ele pula todas as confirmações.",
          "**Um modelo local imprime JSON em vez de usar a ferramenta.** Um [relato de usuário](https://github.com/charmbracelet/crush/issues/2073) em aberto descreve isso com o Ollama.",
          "**A execução para após uma chamada malformada.** Um [relato de usuário](https://github.com/charmbracelet/crush/issues/4055) em aberto descreve provedores estritos, como o Ollama, rejeitando a requisição seguinte.",
          "**Ambientes sem internet.** Desative as [atualizações automáticas de provedores](https://crush.charm.land/advanced/provider-updates)."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Qualidade do código.** Depende do modelo escolhido.",
          "**Checagem de permissões.** O [projeto chama sua checagem de somente leitura de melhor esforço](https://crush.charm.land/configuration/permissions); use contêiner ou VM em repositórios não confiáveis.",
          "**Android.** As versões publicadas suportam apenas arm64."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Agente de código para terminal e desktop sob licença MIT"
          },
          {
            App: "[goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente geral com foco local, app de desktop e CLI"
          },
          {
            App: "[OpenHands](/pt/power-local-llm/openhands-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente de engenharia de software mais amplo, com ambiente próprio"
          }
        ],
        note: "Confira licença e plataformas na página de cada projeto; nenhum foi testado lado a lado."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Crush é open source?",
            a: "A licença atual é a FSL-1.1-MIT, em geral chamada de \"source-available\". Cada versão também recebe concessão MIT no segundo aniversário."
          },
          {
            q: "O Crush custa dinheiro?",
            a: "A ferramenta é gratuita. O uso de modelos é cobrado pelo provedor escolhido; o Hyper tem assinatura e pré-pago."
          },
          {
            q: "Posso usá-lo no meu editor?",
            a: "Sim, pelo Agent Client Protocol, por exemplo no Zed e nas IDEs da JetBrains."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Crush serve a desenvolvedores que querem um agente de terminal com muita escolha de provedores e instalações locais documentadas. Antes do uso em empresa, leia os termos da FSL e decida sobre as métricas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[crush.charm.land](https://crush.charm.land) — documentação oficial, lida em 1 de janeiro de 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — recursos e editores, lido em 1 de janeiro de 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — termos da licença, lido em 1 de janeiro de 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — dados coletados e desativação, lido em 1 de janeiro de 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — comportamento de aprovação, lido em 1 de janeiro de 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — configuração de modelos locais, lido em 1 de janeiro de 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — versão de 24 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[OpenCode Review](/pt/power-local-llm/opencode-review) — um agente de terminal sob licença MIT.",
          "[goose Review](/pt/power-local-llm/goose-review) — um agente geral com foco local.",
          "[OpenHands Review](/pt/power-local-llm/openhands-review) — um agente aberto de engenharia de software.",
          "[Diretório de software LLM local](/pt/directory)"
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
    title: "Crushレビュー：ローカルモデル対応の端末エージェント",
    seoTitle: "Crushレビュー：ローカルモデル対応の端末エージェント",
    intro: "[Crush](https://crush.charm.land)は、Charmライブラリ群で知られるCharmbraceletの無料ターミナル型コーディングエージェントです。本レビューはドキュメント、ライセンスファイル、[リポジトリ](https://github.com/charmbracelet/crush)に基づきます。",
    metaDescription: "Crushは無料のターミナル型コーディングエージェントで、Ollama、llama.cpp、LM StudioやクラウドAPIに対応します。設定手順、要件、ライセンス、利用統計を紹介します。",
    twitterDescription: "Crushは無料のターミナル型コーディングエージェントで、Ollama、llama.cpp、LM StudioやクラウドAPIに対応します。設定手順、要件、ライセンス、利用統計を紹介します。",
    audience: "ターミナル型エージェントを選ぶ際に、ライセンス、テレメトリー、ローカルモデル対応を重視する開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli 使い方",
    targetKeywords: [
      "crush cli 使い方",
      "crush レビュー",
      "charm crush",
      "crush ollama",
      "crush ローカルLLM",
      "crush ライセンス",
      "crush 統計"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crushは、ローカルのOllama、llama.cpp、LM Studioサーバーの[モデルを自動で検出](https://crush.charm.land/providers/local)できる無料のターミナル型コーディングエージェントです。** クラウドAPIにも対応し、会話の途中でモデルを切り替えられます。**業務利用の前に2点を確認してください。ライセンスはソース閲覧型のFSL-1.1-MITで、利用統計は無効にするまで有効です。**",
    quickAnswerTop: {
      ja: {
        question: "Crushはローカルモデルを使えますか?",
        answer: "はい。[ローカルモデルのページ](https://crush.charm.land/providers/local)はOllama、llama.cpp、LM Studio、LiteLLMを扱い、モデルの自動検出もできると説明しています。",
        bullets: [
          "macOS、Linux、Windows、Android、BSDで動作。",
          "既定ではツール実行の前に確認します。",
          "MCP、LSP、スキル、フック、プラグインで拡張。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "Crushを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Crushとは",
        anchor: "what-is-crush"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "Crushのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "データの流れと権限",
        anchor: "privacy"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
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
            text: "Crushは、ローカルサーバーを含む多くの提供元に対応した無料のターミナル型コーディングエージェントです。"
          },
          {
            type: "plain-terms",
            text: "プロジェクトのフォルダで起動してモデルを選ぶと、確認を取りながら読み書きとコマンド実行をします。"
          }
        ],
        items: [
          "現行版は2026年12月24日公開の1.2.1で、2027年1月1日にもコミットがあります。",
          "ライセンスは[FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)で、各版は公開の2年後にMITでも利用できます。",
          "統計:仮名化された利用データが初期状態で有効です。",
          "モデル:自分のAPIキー、ローカルサーバー、またはCharmの有料サービスHyper。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したプロジェクトの資料に基づきます。PromptQuorumはCrushのインストール、実行、計測を行っていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Crushを導入する前に",
        content: "**導入前にライセンスと統計の設定を確認してください。**",
        items: [
          "[ライセンス](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)は、競合利用を除くあらゆる目的の利用、改変、再配布を認めます。競合利用とはCrushやその代替を商用の製品・サービスとして提供することです。",
          "[統計のページ](https://crush.charm.land/advanced/metrics)によると、端末ハッシュに紐づく利用メタデータを記録し、プロンプトや応答は収集しません。`CRUSH_DISABLE_METRICS=1`、`DO_NOT_TRACK=1`、設定で停止できます。",
          "既定では[提供元・モデル一覧の更新](https://crush.charm.land/advanced/provider-updates)も確認します。閉じた環境では無効にできます。",
          "READMEの導入手順はCharmの有料モデルサービス[Hyper](https://hyper.charm.land)を案内していますが、使わずに自分のキーやローカルサーバーを利用できます。"
        ],
        note: "2027年1月1日にプロジェクトのライセンス、ドキュメント、READMEで確認しました。"
      },
      overview: {
        id: "what-is-crush",
        title: "Crushとは",
        content: [
          "**CrushはCharmのライブラリで作られた単一バイナリのターミナルエージェントで、プロジェクトごとのセッションと途中でのモデル切り替えに対応します。** 言語サーバー(LSP)から文脈を得て、MCPサーバーでツールを追加します。",
          "Agent Client Protocolにも対応し、ZedやJetBrains IDEがエージェントとして利用できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**一般的なパッケージマネージャーから1コマンドで導入できます。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "macOS、Linux(Homebrew)",
            "入手先": "`brew install charmbracelet/tap/crush`"
          },
          {
            "項目": "npm",
            "入手先": "`npm install -g @charmland/crush`"
          },
          {
            "項目": "Windows",
            "入手先": "`winget install charmbracelet.crush`"
          },
          {
            "項目": "その他の方法",
            "入手先": "[インストールガイド](https://crush.charm.land/installation)"
          },
          {
            "項目": "公式サイト",
            "入手先": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "Crushについては[利用統計のページ](https://crush.charm.land/advanced/metrics)、Hyperには[独自のプライバシーポリシー](https://hyper.charm.land/legal/privacy-policy)があります"
          },
          {
            "項目": "ソースコード",
            "入手先": "[charmbracelet/crush](https://github.com/charmbracelet/crush)、FSL-1.1-MIT"
          }
        ],
        note: "Charmは各OS向けのバイナリとチェックサムも公開しています。"
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**CrushはmacOS、Linux、Windows（PowerShellとWSL）、Android、BSDで動きます。必要なハードウェアは、選ぶモデルサーバーやAPIで決まります。**"
        ],
        items: [
          "ターミナルと対応OSのいずれか。",
          "モデル：自分のAPIキー、またはOllama、llama.cpp、LM Studio、LiteLLMなどのローカルサーバー。",
          "ローカルモデルには、そのモデルを動かせるマシン。",
          "Androidではarm64端末。"
        ]
      },
      setup: {
        id: "setup",
        title: "Crushのセットアップ手順",
        content: [
          "**手順はREADME、[インストールガイド](https://crush.charm.land/installation)、[ローカルモデルのページ](https://crush.charm.land/providers/local)に沿っています。**"
        ],
        numberedItems: [
          "brew install charmbracelet/tap/crush、npm install -g @charmland/crush、winget install charmbracelet.crushのいずれかでインストールします。",
          "プロジェクトのフォルダーを開いてcrushを実行します。",
          "Ctrl+Lでモデル選択を開き、APIキーを貼り付けるかモデルを選びます。",
          "Ollamaは `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"` でプロバイダーを追加します。モデル一覧を空にするとCrushが埋めます。",
          "利用統計を止めるならCRUSH_DISABLE_METRICS=1を設定します。",
          "Crushが求めたらツール呼び出しを承認します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はプロジェクトのドキュメントに基づきます。**"
        ],
        items: [
          "**多数の提供元。** OpenAI互換、Anthropic互換などのAPI。",
          "**セッション。** プロジェクトごとに複数の作業と文脈。",
          "**LSPとMCP。** 言語サーバーで文脈、MCPはhttp、stdio、SSE。",
          "**スキル・フック・プラグイン。** スクリプトで拡張。",
          "**クライアント/サーバー。** HTTP APIが文書化されています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "文脈を保ったまま会話の途中でモデルを切り替える。",
          "作業ごとにプロジェクトで複数のセッションを持つ。",
          "MCPサーバーでツールを、言語サーバー（LSP）でコードの文脈を追加する。",
          "crush acpを起動するZedやJetBrains IDEの中で使う。",
          "permissions allowで信頼するツールを事前承認する（[権限ガイド](https://crush.charm.land/configuration/permissions)）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと権限",
        content: [
          "**プロンプトとコードは選んだモデル提供元に送られ、ローカルサーバーなら自分のマシンにとどまります。** Crushの統計はこれとは別で、[統計のページ](https://crush.charm.land/advanced/metrics)は、Hyperを使う場合はアカウントと関連付けられ得るとしています。",
          "既定ではツール実行前に確認し、一部の読み取り専用コマンドは確認なしで実行します。[権限のページ](https://crush.charm.land/configuration/permissions)はこの判定をベストエフォートとし、信頼できないリポジトリではコンテナやVMを勧めています。確認を省く「yolo」モードもあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "Crushが記録する内容についての開発元の説明です。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**--yoloを安易に使う。** すべての確認を省きます。",
          "**ローカルモデルがツールを使わずJSONを出力する。** 未解決の[ユーザー報告](https://github.com/charmbracelet/crush/issues/2073)がOllamaでの事例を記しています。",
          "**不正な形式のツール呼び出し後に実行が止まる。** 未解決の[ユーザー報告](https://github.com/charmbracelet/crush/issues/4055)では、Ollamaのような厳格な提供元が次のリクエストを拒否するとされています。",
          "**オフライン環境。** [プロバイダーの自動更新](https://crush.charm.land/advanced/provider-updates)を無効にします。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**コードの品質。** 選ぶモデルによります。",
          "**権限チェック。** [プロジェクトは読み取り専用の判定をベストエフォートとしています](https://crush.charm.land/configuration/permissions)。信頼できないリポジトリはコンテナやVMで扱ってください。",
          "**Android。** リリースはarm64のみ対応します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "MITライセンスのターミナル・デスクトップ型エージェント"
          },
          {
            "アプリ": "[goose](/ja/power-local-llm/goose-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "ローカル重視の汎用エージェント。デスクトップアプリとCLIあり"
          },
          {
            "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "独自の作業環境を持つ大型の開発エージェント"
          }
        ],
        note: "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Crushはオープンソースですか?",
            a: "現行ライセンスはFSL-1.1-MITで、一般に「ソース公開」型と呼ばれます。各版は2周年でMITの許諾も付きます。"
          },
          {
            q: "料金はかかりますか?",
            a: "ツールは無料です。モデル利用は選んだ提供元が課金し、Hyperには定期契約と前払いがあります。"
          },
          {
            q: "エディタで使えますか?",
            a: "はい。Agent Client Protocolを通じてZedやJetBrains IDEなどで使えます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Crushは、提供元の選択肢が広く、ローカル構成も文書化されたターミナルエージェントを求める開発者に向きます。業務利用の前にFSLの条件を読み、統計送信の可否を決めてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[crush.charm.land](https://crush.charm.land) — 公式ドキュメント、2027年1月1日確認。",
          "[Crush README](https://github.com/charmbracelet/crush) — 機能とエディタ対応、2027年1月1日確認。",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — ライセンス条件、2027年1月1日確認。",
          "[Metrics](https://crush.charm.land/advanced/metrics) — 収集データと停止方法、2027年1月1日確認。",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — 承認の挙動、2027年1月1日確認。",
          "[Local Models](https://crush.charm.land/providers/local) — ローカルモデル設定、2027年1月1日確認。",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — 2026年12月24日公開版。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenCode Review](/ja/power-local-llm/opencode-review) — MITライセンスのターミナル型エージェント。",
          "[goose Review](/ja/power-local-llm/goose-review) — ローカル重視の汎用エージェント。",
          "[OpenHands Review](/ja/power-local-llm/openhands-review) — オープンソースの開発エージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    title: "Crush CLI 评测：支持本地模型的终端编程智能体",
    seoTitle: "Crush CLI 评测：支持本地模型的终端编程智能体",
    intro: "[Crush](https://crush.charm.land) 是 Charm 终端库背后的公司 Charmbracelet 推出的免费终端编程智能体。本评测依据官方文档、许可证文件和[代码仓库](https://github.com/charmbracelet/crush)。",
    metaDescription: "Crush 是一款免费的终端编程智能体，支持 Ollama、llama.cpp、LM Studio 和云端 API。本评测介绍安装步骤、系统要求、许可证与使用统计设置。",
    twitterDescription: "Crush 是一款免费的终端编程智能体，支持 Ollama、llama.cpp、LM Studio 和云端 API。本评测介绍安装步骤、系统要求、许可证与使用统计设置。",
    audience: "挑选终端编程智能体、并关注许可证、遥测和本地模型支持的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli",
    targetKeywords: [
      "crush cli",
      "crush 评测",
      "charm crush",
      "crush ollama",
      "crush 本地模型",
      "crush 许可证",
      "crush 遥测"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush 是一款免费的终端编程智能体，能[自动发现本地模型](https://crush.charm.land/providers/local)（Ollama、llama.cpp 或 LM Studio 服务器）。** 它也支持云端 API，可在会话中途切换模型。**公司使用前请确认两点：许可证是源码可见的 FSL-1.1-MIT，使用统计默认开启，需手动关闭。**",
    quickAnswerTop: {
      zh: {
        question: "Crush 能用本地模型吗？",
        answer: "可以。[本地模型页面](https://crush.charm.land/providers/local)涵盖 Ollama、llama.cpp、LM Studio 和 LiteLLM，并说明 Crush 可自动发现其中的模型。",
        bullets: [
          "支持 macOS、Linux、Windows、Android 和 BSD。",
          "默认在调用工具前询问。",
          "可通过 MCP、LSP、技能、钩子和插件扩展。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Crush 之前",
        anchor: "before-you-install"
      },
      {
        label: "Crush 是什么？",
        anchor: "what-is-crush"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何设置 Crush",
        anchor: "setup"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "数据流与权限",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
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
            text: "Crush 是一款免费的终端编程智能体，支持多种模型服务商，也包括本地服务器。"
          },
          {
            type: "plain-terms",
            text: "在项目文件夹中启动并选择模型，它会在征得同意后读写文件、运行命令。"
          }
        ],
        items: [
          "当前版本 1.2.1 发布于 2026年12月24日，2027年1月1日仍有提交。",
          "许可证：[FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)，每个版本在发布两年后还可按 MIT 使用。",
          "统计：匿名化的使用数据默认开启。",
          "模型：自有 API 密钥、本地服务器，或 Charm 的付费服务 Hyper。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日阅读的项目资料。PromptQuorum 未安装、运行或测试过 Crush 的性能。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Crush 之前",
        content: "**采用之前，请先看清许可证和统计设置。**",
        items: [
          "[许可证](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)允许为任何目的使用、修改和再分发，竞争性使用除外：即把 Crush 或其替代品作为商业产品或服务提供。",
          "据[统计页面](https://crush.charm.land/advanced/metrics)，Crush 记录与设备哈希关联的使用元数据，从不收集提示和回复；可用 `CRUSH_DISABLE_METRICS=1`、`DO_NOT_TRACK=1` 或配置项关闭。",
          "默认还会检查[服务商与模型列表更新](https://crush.charm.land/advanced/provider-updates)，隔离网络环境可以关闭。",
          "README 的上手路径指向 Charm 的付费模型服务 [Hyper](https://hyper.charm.land)，你可以跳过它，使用自己的密钥或本地服务器。"
        ],
        note: "以上内容于 2027年1月1日读自项目的许可证、文档和 README。"
      },
      overview: {
        id: "what-is-crush",
        title: "Crush 是什么？",
        content: [
          "**Crush 是基于 Charm 库的单文件终端智能体，按项目管理会话，并可在会话中途切换模型。** 它从语言服务器（LSP）获取上下文，通过 MCP 服务器增加工具。",
          "它也支持 Agent Client Protocol，Zed 和 JetBrains 系列 IDE 可以把它当作智能体使用。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**通过常见包管理器一条命令即可安装。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "macOS、Linux（Homebrew）",
            "获取途径": "`brew install charmbracelet/tap/crush`"
          },
          {
            "项目": "npm",
            "获取途径": "`npm install -g @charmland/crush`"
          },
          {
            "项目": "Windows",
            "获取途径": "`winget install charmbracelet.crush`"
          },
          {
            "项目": "其他方式",
            "获取途径": "[安装指南](https://crush.charm.land/installation)"
          },
          {
            "项目": "官网",
            "获取途径": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "Crush 见[使用统计页面](https://crush.charm.land/advanced/metrics)；Hyper 另有[自己的隐私政策](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取途径": "[charmbracelet/crush](https://github.com/charmbracelet/crush)，FSL-1.1-MIT"
          }
        ],
        note: "Charm 同时发布各平台二进制文件及校验和。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**Crush 支持 macOS、Linux、Windows（PowerShell 和 WSL）、Android 和 BSD；所需硬件取决于你选用的模型服务器或 API。**"
        ],
        items: [
          "终端和任一受支持的系统。",
          "模型：自己的 API 密钥，或 Ollama、llama.cpp、LM Studio、LiteLLM 等本地服务器。",
          "运行本地模型需要能带动所选模型的电脑。",
          "Android 需要 arm64 设备。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Crush",
        content: [
          "**步骤依照 README、[安装指南](https://crush.charm.land/installation)和[本地模型页面](https://crush.charm.land/providers/local)。**"
        ],
        numberedItems: [
          "用 brew install charmbracelet/tap/crush、npm install -g @charmland/crush 或 winget install charmbracelet.crush 安装。",
          "打开项目文件夹并运行 crush。",
          "按 Ctrl+L 打开模型选择器，粘贴 API 密钥或选择模型。",
          "Ollama 用户执行 `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"` 添加提供方；模型列表留空，Crush 会自动填充。",
          "如需关闭统计，设置 CRUSH_DISABLE_METRICS=1。",
          "按 Crush 的提示批准工具调用。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下内容来自项目文档。**"
        ],
        items: [
          "**多种服务商。** 兼容 OpenAI、Anthropic 及其他 API。",
          "**会话。** 每个项目可有多个会话与上下文。",
          "**LSP 与 MCP。** 语言服务器提供上下文，MCP 支持 http、stdio、SSE。",
          "**技能、钩子与插件。** 可脚本化扩展。",
          "**客户端-服务器模式。** 提供有文档的 HTTP API。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "会话中途切换模型并保留上下文。",
          "按任务在项目中保持多个会话。",
          "接入 MCP 服务器扩展工具，用语言服务器（LSP）提供代码上下文。",
          "在 Zed 或 JetBrains IDE 中使用，它们会启动 crush acp。",
          "用 permissions allow 预先批准可信工具，见[权限指南](https://crush.charm.land/configuration/permissions)。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流与权限",
        content: [
          "**提示和代码会发送给所选模型服务商；使用本地服务器时则发给你自己的机器。** Crush 自身的统计是另一回事，[统计页面](https://crush.charm.land/advanced/metrics)指出若使用 Hyper，统计可能与 Hyper 账户关联。",
          "默认情况下，执行工具前会询问，少数只读命令无需确认。[权限页面](https://crush.charm.land/configuration/permissions)称这项检查为尽力而为，对不可信仓库建议使用容器或虚拟机。“yolo”模式会跳过确认。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者对 Crush 记录内容的说明。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**随意使用 --yolo。** 它会跳过所有确认。",
          "**本地模型输出 JSON 而不调用工具。** 一份未关闭的[用户报告](https://github.com/charmbracelet/crush/issues/2073)描述了在 Ollama 上的情况。",
          "**工具调用格式错误后运行中断。** 一份未关闭的[用户报告](https://github.com/charmbracelet/crush/issues/4055)称 Ollama 等严格的提供方会拒绝下一次请求。",
          "**离线环境。** 请关闭[提供方自动更新](https://crush.charm.land/advanced/provider-updates)。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**代码质量。** 取决于你选择的模型。",
          "**权限检查。** [项目称其只读判断为尽力而为](https://crush.charm.land/configuration/permissions)；不信任的仓库请在容器或虚拟机中使用。",
          "**Android。** 发布版本仅支持 arm64。"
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
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "MIT 许可的终端与桌面编程智能体"
          },
          {
            "应用": "[goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "偏重本地的通用智能体，有桌面应用和命令行"
          },
          {
            "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "规模更大、带独立工作区的软件工程智能体"
          }
        ],
        note: "请在各项目页面核对许可证和平台；我们没有做过并排测试。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Crush 是开源软件吗？",
            a: "现行许可证是 FSL-1.1-MIT，一般称为“源码可见”。每个版本在两周年时还会获得 MIT 授权。"
          },
          {
            q: "Crush 收费吗？",
            a: "工具本身免费。模型用量由所选服务商收费，Hyper 提供订阅和预付两种方式。"
          },
          {
            q: "能在编辑器里用吗？",
            a: "可以，通过 Agent Client Protocol，例如在 Zed 和 JetBrains IDE 中。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Crush 适合想要终端智能体、提供方选择丰富且有本地部署文档的开发者。公司使用前请阅读 FSL 条款并决定是否保留使用统计。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[crush.charm.land](https://crush.charm.land) — 官方文档网站，查阅于 2027年1月1日。",
          "[Crush README](https://github.com/charmbracelet/crush) — 功能与编辑器支持，查阅于 2027年1月1日。",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — 许可条款，查阅于 2027年1月1日。",
          "[Metrics](https://crush.charm.land/advanced/metrics) — 收集的数据与关闭方法，查阅于 2027年1月1日。",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — 审批行为，查阅于 2027年1月1日。",
          "[Local Models](https://crush.charm.land/providers/local) — 本地模型配置，查阅于 2027年1月1日。",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — 2026年12月24日发布版本。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenCode Review](/zh/power-local-llm/opencode-review) — MIT 许可的终端编程智能体。",
          "[goose Review](/zh/power-local-llm/goose-review) — 偏重本地的通用智能体。",
          "[OpenHands Review](/zh/power-local-llm/openhands-review) — 开源软件工程智能体。",
          "[本地 LLM 软件目录](/zh/directory)"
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
    title: "مراجعة Crush: وكيل برمجة في الطرفية للنماذج المحلية",
    seoTitle: "مراجعة Crush: وكيل برمجة في الطرفية للنماذج المحلية",
    intro: "[Crush](https://crush.charm.land) وكيل برمجة مجاني للطرفية من Charmbracelet، الشركة المطوّرة لمكتبات Charm. تستند هذه المراجعة إلى التوثيق وملف الرخصة و[المستودع](https://github.com/charmbracelet/crush).",
    metaDescription: "Crush وكيل برمجة مجاني في الطرفية يعمل مع Ollama وllama.cpp وLM Studio وواجهات السحابة. خطوات التثبيت والمتطلبات والرخصة وقياسات الاستخدام.",
    twitterDescription: "Crush وكيل برمجة مجاني في الطرفية يعمل مع Ollama وllama.cpp وLM Studio وواجهات السحابة. خطوات التثبيت والمتطلبات والرخصة وقياسات الاستخدام.",
    audience: "المطورون الذين يختارون وكيلًا للطرفية ويهتمون بالرخصة والقياسات ودعم النماذج المحلية.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli",
    targetKeywords: [
      "crush cli",
      "مراجعة crush",
      "charm crush",
      "crush ollama",
      "crush نماذج محلية",
      "رخصة crush",
      "قياسات crush"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush وكيل برمجة مجاني في الطرفية يستطيع [اكتشاف النماذج تلقائياً](https://crush.charm.land/providers/local) من خادم محلي مثل Ollama أو llama.cpp أو LM Studio.** ويعمل أيضاً مع واجهات السحابة ويتيح تبديل النموذج أثناء الجلسة. **قبل استخدامه في العمل تحقق من أمرين: الرخصة FSL-1.1-MIT بشيفرة متاحة للاطلاع، وقياسات الاستخدام مفعّلة حتى توقفها.**",
    quickAnswerTop: {
      ar: {
        question: "هل يستخدم Crush نموذجًا محليًا؟",
        answer: "نعم. تغطي [صفحة النماذج المحلية](https://crush.charm.land/providers/local) كلًا من Ollama وllama.cpp وLM Studio وLiteLLM، وتذكر أن Crush يستطيع اكتشاف نماذجها تلقائيًا.",
        bullets: [
          "يعمل على macOS وLinux وWindows وAndroid وBSD.",
          "يسأل افتراضيًا قبل استدعاء الأدوات.",
          "يتوسّع عبر MCP وLSP والمهارات والخطافات والإضافات."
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
        label: "قبل تثبيت Crush",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Crush؟",
        anchor: "what-is-crush"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة إعداد Crush",
        anchor: "setup"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "تدفق البيانات والأذونات",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "who-should-not-use"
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
        label: "مقالات ذات صلة",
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
            text: "Crush وكيل برمجة مجاني في الطرفية يعمل مع مزوّدين كثيرين، ومنهم الخوادم المحلية."
          },
          {
            type: "plain-terms",
            text: "تشغّله داخل مجلد المشروع وتختار نموذجًا، فيقرأ ويعدّل وينفّذ الأوامر بعد أن يسألك."
          }
        ],
        items: [
          "الإصدار الحالي 1.2.1 بتاريخ 24 ديسمبر 2026، مع إيداعات في 1 يناير 2027.",
          "الرخصة [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)، ويصبح كل إصدار متاحًا أيضًا برخصة MIT بعد عامين من إتاحته.",
          "القياسات: بيانات استخدام بأسماء مستعارة مفعّلة افتراضيًا.",
          "النماذج: مفاتيح API خاصة بك أو خوادم محلية أو خدمة Hyper المدفوعة من Charm."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى مصادر المشروع كما قُرئت في 1 يناير 2027. لم تثبّت PromptQuorum أداة Crush ولم تشغّلها ولم تقس أداءها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Crush",
        content: "**تحقق من الرخصة وإعداد القياسات قبل اعتماده.**",
        items: [
          "تسمح [الرخصة](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) بالاستخدام والتعديل وإعادة التوزيع لأي غرض عدا الاستخدام المنافس: أي تقديم Crush أو بديل عنه منتجًا أو خدمة تجارية.",
          "بحسب [صفحة القياسات](https://crush.charm.land/advanced/metrics) يسجّل Crush بيانات وصفية للاستخدام مرتبطة ببصمة الجهاز، ولا يجمع التعليمات أو الردود؛ ويمكن إيقافها بـ `CRUSH_DISABLE_METRICS=1` أو `DO_NOT_TRACK=1` أو من الإعدادات.",
          "ويتحقق افتراضيًا أيضًا من [تحديثات قوائم المزوّدين والنماذج](https://crush.charm.land/advanced/provider-updates)، ويمكن إيقاف ذلك في البيئات المعزولة.",
          "يقود مسار البدء في README إلى [Hyper](https://hyper.charm.land)، وهي خدمة النماذج المدفوعة من Charm؛ ويمكنك تجاوزها واستخدام مفاتيحك أو خادمًا محليًا."
        ],
        note: "قُرئت في 1 يناير 2027 من رخصة المشروع وتوثيقه وملف README."
      },
      overview: {
        id: "what-is-crush",
        title: "ما هو Crush؟",
        content: [
          "**Crush وكيل طرفية في ملف تنفيذي واحد مبني على مكتبات Charm، بجلسات لكل مشروع وإمكانية تبديل النموذج أثناء الجلسة.** يستمد السياق من خوادم اللغة (LSP) ويضيف الأدوات عبر خوادم MCP.",
          "ويدعم أيضًا Agent Client Protocol، فيمكن لمحررات مثل Zed وبيئات JetBrains استخدامه وكيلًا."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت Crush بأمر واحد من مديري الحزم المعتادين.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS وLinux (Homebrew)",
            "طريقة الحصول": "`brew install charmbracelet/tap/crush`"
          },
          {
            "الخيار": "npm",
            "طريقة الحصول": "`npm install -g @charmland/crush`"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "`winget install charmbracelet.crush`"
          },
          {
            "الخيار": "طرق أخرى",
            "طريقة الحصول": "[دليل التثبيت](https://crush.charm.land/installation)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "تغطي [صفحة القياسات](https://crush.charm.land/advanced/metrics) أداة Crush، ولدى [Hyper سياسة خصوصية خاصة بها](https://hyper.charm.land/legal/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[charmbracelet/crush](https://github.com/charmbracelet/crush)، FSL-1.1-MIT"
          }
        ],
        note: "تنشر Charm أيضًا ملفات تنفيذية لكل منصة مع مجاميع تحقق."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**يعمل Crush على macOS وLinux وWindows (PowerShell وWSL) وAndroid وBSD، ويحدد خادم النموذج أو الواجهة التي تختارها العتاد المطلوب.**"
        ],
        items: [
          "طرفية وأحد الأنظمة المدعومة.",
          "نموذج: مفتاح API خاص بك أو خادم محلي مثل Ollama أو llama.cpp أو LM Studio أو LiteLLM.",
          "للنماذج المحلية جهاز قادر على تشغيل النموذج المختار.",
          "على Android جهاز arm64."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Crush",
        content: [
          "**تتبع الخطوات ملف README و[دليل التثبيت](https://crush.charm.land/installation) و[صفحة النماذج المحلية](https://crush.charm.land/providers/local).**"
        ],
        numberedItems: [
          "ثبّت بأحد الأوامر brew install charmbracelet/tap/crush أو npm install -g @charmland/crush أو winget install charmbracelet.crush.",
          "افتح مجلد المشروع ونفّذ crush.",
          "اضغط Ctrl+L لفتح منتقي النماذج ثم الصق مفتاح API أو اختر نموذجاً.",
          "لـ Ollama أضف المزوّد بالأمر `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"`، واترك قائمة النماذج فارغة فيملؤها Crush.",
          "اضبط CRUSH_DISABLE_METRICS=1 إن أردت إيقاف القياسات.",
          "وافق على استدعاءات الأدوات عندما يطلب Crush ذلك."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**هذه النقاط مأخوذة من توثيق المشروع.**"
        ],
        items: [
          "**مزوّدون كثيرون.** واجهات متوافقة مع OpenAI وAnthropic وغيرها.",
          "**الجلسات.** عدة جلسات وسياقات لكل مشروع.",
          "**LSP وMCP.** خوادم اللغة للسياق، وMCP عبر http وstdio وSSE.",
          "**المهارات والخطافات والإضافات.** توسعة قابلة للبرمجة.",
          "**وضع العميل والخادم.** بواجهة HTTP موثّقة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        items: [
          "بدّل النموذج أثناء الجلسة مع الاحتفاظ بالسياق.",
          "احتفظ بعدة جلسات في المشروع لمهام منفصلة.",
          "أضف خوادم MCP للأدوات وخوادم اللغة (LSP) لسياق الشيفرة.",
          "استخدمه داخل Zed أو بيئة JetBrains التي تشغّل crush acp.",
          "وافق مسبقاً على الأدوات الموثوقة بأمر permissions allow وفق [دليل الصلاحيات](https://crush.charm.land/configuration/permissions)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والأذونات",
        content: [
          "**تذهب تعليماتك وشيفرتك إلى مزوّد النموذج الذي تختاره، وإلى جهازك نفسه مع خادم محلي.** أما قياسات Crush فمنفصلة، وتضيف [صفحة القياسات](https://crush.charm.land/advanced/metrics) أنها قد تُربط بحساب Hyper إن استخدمته.",
          "يسأل Crush افتراضيًا قبل تشغيل الأدوات، وتمرّ بعض أوامر القراءة دون سؤال. وتصف [صفحة الأذونات](https://crush.charm.land/configuration/permissions) هذا الفحص بأنه اجتهادي وتنصح بحاوية أو آلة افتراضية للمستودعات غير الموثوقة. ووضع \"yolo\" يتخطى الأسئلة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر بشأن ما تسجّله Crush."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام ‎--yolo دون تروٍّ.** فهو يتخطى كل طلبات التأكيد.",
          "**يطبع نموذج محلي JSON بدلاً من استخدام الأداة.** يصف [بلاغ مستخدم](https://github.com/charmbracelet/crush/issues/2073) مفتوح ذلك مع Ollama.",
          "**يتوقف التشغيل بعد استدعاء أداة غير سليم.** يصف [بلاغ مستخدم](https://github.com/charmbracelet/crush/issues/4055) مفتوح رفض مزوّدين صارمين مثل Ollama للطلب التالي.",
          "**البيئات غير المتصلة.** أوقف [التحديث التلقائي للمزوّدين](https://crush.charm.land/advanced/provider-updates)."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**جودة البرمجة.** تعتمد على النموذج الذي تختاره.",
          "**فحص الصلاحيات.** [يصف المشروع فحص القراءة فقط بأنه على قدر المستطاع](https://crush.charm.land/configuration/permissions)؛ استخدم حاوية أو جهازاً افتراضياً للمستودعات غير الموثوقة.",
          "**Android.** تدعم الإصدارات المنشورة معمارية arm64 فقط."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الرئيسي": "وكيل برمجة للطرفية وسطح المكتب برخصة MIT"
          },
          {
            "التطبيق": "[goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل عام محلي التوجّه بتطبيق مكتبي وسطر أوامر"
          },
          {
            "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "وكيل أوسع لهندسة البرمجيات ببيئة عمل خاصة"
          }
        ],
        note: "تحقق من الرخصة والمنصات في صفحة كل مشروع؛ لم نختبر أيًا منها جنبًا إلى جنب."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Crush مفتوح المصدر؟",
            a: "رخصته الحالية FSL-1.1-MIT، وتوصف عادة بأنها \"متاحة المصدر\". ويحصل كل إصدار أيضًا على إذن MIT في ذكراه الثانية."
          },
          {
            q: "هل Crush مدفوع؟",
            a: "الأداة مجانية. يحاسب على استخدام النماذج المزوّد المختار؛ وتقدّم Hyper اشتراكًا ودفعًا مسبقًا."
          },
          {
            q: "هل يمكن استخدامه في المحرر؟",
            a: "نعم، عبر Agent Client Protocol، مثلًا في Zed وبيئات JetBrains."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Crush المطورين الذين يريدون وكيل طرفية بخيارات مزوّدين واسعة وإعدادات محلية موثّقة. قبل استخدامه في العمل اقرأ شروط FSL وقرّر بشأن القياسات."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[crush.charm.land](https://crush.charm.land) — موقع التوثيق الرسمي، قُرئ في 1 يناير 2027.",
          "[Crush README](https://github.com/charmbracelet/crush) — الميزات ودعم المحررات، قُرئ في 1 يناير 2027.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — شروط الرخصة، قُرئ في 1 يناير 2027.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — البيانات المجموعة وإيقافها، قُرئ في 1 يناير 2027.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — سلوك الموافقة، قُرئ في 1 يناير 2027.",
          "[Local Models](https://crush.charm.land/providers/local) — إعداد النماذج المحلية، قُرئ في 1 يناير 2027.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — إصدار 24 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[OpenCode Review](/ar/power-local-llm/opencode-review) — وكيل طرفية برخصة MIT.",
          "[goose Review](/ar/power-local-llm/goose-review) — وكيل عام محلي التوجّه.",
          "[OpenHands Review](/ar/power-local-llm/openhands-review) — وكيل مفتوح المصدر لهندسة البرمجيات.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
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
    title: "Crush 리뷰: 로컬 모델을 지원하는 터미널 코딩 에이전트",
    seoTitle: "Crush 리뷰: 로컬 모델을 지원하는 터미널 코딩 에이전트",
    intro: "[Crush](https://crush.charm.land)는 Charm 라이브러리로 알려진 Charmbracelet의 무료 터미널 코딩 에이전트입니다. 이 리뷰는 문서, 라이선스 파일, [저장소](https://github.com/charmbracelet/crush)를 바탕으로 합니다.",
    metaDescription: "Crush는 Ollama, llama.cpp, LM Studio와 클라우드 API를 지원하는 무료 터미널 코딩 에이전트입니다. 설치 단계, 요구 사항, 라이선스, 사용 통계를 안내합니다.",
    twitterDescription: "Crush는 Ollama, llama.cpp, LM Studio와 클라우드 API를 지원하는 무료 터미널 코딩 에이전트입니다. 설치 단계, 요구 사항, 라이선스, 사용 통계를 안내합니다.",
    audience: "터미널 에이전트를 고를 때 라이선스, 원격 통계, 로컬 모델 지원을 따지는 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "crush cli",
    targetKeywords: [
      "crush cli",
      "crush 리뷰",
      "charm crush",
      "crush ollama",
      "crush 로컬 모델",
      "crush 라이선스",
      "crush 통계"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Crush는 로컬 Ollama, llama.cpp, LM Studio 서버의 [모델을 자동으로 찾아 주는](https://crush.charm.land/providers/local) 무료 터미널 코딩 에이전트입니다.** 클라우드 API도 지원하며 세션 중간에 모델을 바꿀 수 있습니다. **회사에서 쓰기 전에 두 가지를 확인하십시오. 라이선스는 소스 공개형 FSL-1.1-MIT이며, 사용 통계는 끄기 전까지 켜져 있습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Crush는 로컬 모델을 쓸 수 있습니까?",
        answer: "그렇습니다. [로컬 모델 페이지](https://crush.charm.land/providers/local)는 Ollama, llama.cpp, LM Studio, LiteLLM을 다루며 모델을 자동으로 찾을 수 있다고 설명합니다.",
        bullets: [
          "macOS, Linux, Windows, Android, BSD에서 실행됩니다.",
          "기본적으로 도구 실행 전에 묻습니다.",
          "MCP, LSP, 스킬, 훅, 플러그인으로 확장합니다."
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
        label: "Crush 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Crush란?",
        anchor: "what-is-crush"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Crush 설정 방법",
        anchor: "setup"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "데이터 흐름과 권한",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "알아 둘 한계",
        anchor: "who-should-not-use"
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
            text: "Crush는 로컬 서버를 포함해 여러 모델 제공사와 함께 쓰는 무료 터미널 코딩 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "프로젝트 폴더에서 실행해 모델을 고르면, 허락을 구한 뒤 파일을 읽고 고치고 명령을 실행합니다."
          }
        ],
        items: [
          "현재 버전은 2026년 12월 24일에 나온 1.2.1이며, 2027년 1월 1일에도 커밋이 있었습니다.",
          "라이선스는 [FSL-1.1-MIT](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)이며 각 버전은 제공 2년 뒤 MIT로도 쓸 수 있습니다.",
          "통계: 가명 사용 데이터가 기본으로 켜져 있습니다.",
          "모델: 자신의 API 키, 로컬 서버, 또는 Charm의 유료 서비스 Hyper."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 프로젝트 자료를 바탕으로 합니다. PromptQuorum은 Crush를 설치, 실행, 성능 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Crush 설치 전에",
        content: "**도입 전에 라이선스와 통계 설정을 확인하십시오.**",
        items: [
          "[라이선스](https://github.com/charmbracelet/crush/blob/main/LICENSE.md)는 경쟁 목적을 제외한 모든 용도의 사용, 수정, 재배포를 허용합니다. 경쟁 목적이란 Crush나 그 대체품을 상업 제품·서비스로 제공하는 것입니다.",
          "[통계 페이지](https://crush.charm.land/advanced/metrics)에 따르면 기기 해시에 연결된 사용 메타데이터를 기록하며 프롬프트와 응답은 수집하지 않습니다. `CRUSH_DISABLE_METRICS=1`, `DO_NOT_TRACK=1`, 설정으로 끌 수 있습니다.",
          "기본적으로 [제공사·모델 목록 업데이트](https://crush.charm.land/advanced/provider-updates)도 확인하며, 폐쇄망에서는 끌 수 있습니다.",
          "README의 시작 안내는 Charm의 유료 모델 서비스 [Hyper](https://hyper.charm.land)로 이어지지만, 건너뛰고 자체 키나 로컬 서버를 써도 됩니다."
        ],
        note: "2027년 1월 1일에 프로젝트의 라이선스, 문서, README에서 확인했습니다."
      },
      overview: {
        id: "what-is-crush",
        title: "Crush란?",
        content: [
          "**Crush는 Charm 라이브러리로 만든 단일 실행 파일 터미널 에이전트로, 프로젝트별 세션과 세션 중 모델 전환을 지원합니다.** 언어 서버(LSP)에서 문맥을 얻고 MCP 서버로 도구를 더합니다.",
          "Agent Client Protocol도 지원해 Zed와 JetBrains IDE에서 에이전트로 쓸 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**일반적인 패키지 관리자에서 명령 한 줄로 설치합니다.**"
        ],
        columns: [
          "항목",
          "방법"
        ],
        rows: [
          {
            "항목": "macOS, Linux (Homebrew)",
            "방법": "`brew install charmbracelet/tap/crush`"
          },
          {
            "항목": "npm",
            "방법": "`npm install -g @charmland/crush`"
          },
          {
            "항목": "Windows",
            "방법": "`winget install charmbracelet.crush`"
          },
          {
            "항목": "기타 방법",
            "방법": "[설치 안내](https://crush.charm.land/installation)"
          },
          {
            "항목": "공식 웹사이트",
            "방법": "[crush.charm.land](https://crush.charm.land)"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "Crush는 [사용 통계 페이지](https://crush.charm.land/advanced/metrics)에서, Hyper는 [자체 개인정보 처리방침](https://hyper.charm.land/legal/privacy-policy)에서 다룹니다"
          },
          {
            "항목": "소스 코드",
            "방법": "[charmbracelet/crush](https://github.com/charmbracelet/crush), FSL-1.1-MIT"
          }
        ],
        note: "Charm은 플랫폼별 실행 파일과 체크섬도 배포합니다."
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        content: [
          "**Crush는 macOS, Linux, Windows(PowerShell 및 WSL), Android, BSD에서 실행되며, 필요한 하드웨어는 선택한 모델 서버나 API에 따라 정해집니다.**"
        ],
        items: [
          "터미널과 지원 운영 체제 중 하나.",
          "모델: 본인의 API 키 또는 Ollama, llama.cpp, LM Studio, LiteLLM 같은 로컬 서버.",
          "로컬 모델은 해당 모델을 실행할 수 있는 컴퓨터.",
          "Android는 arm64 기기."
        ]
      },
      setup: {
        id: "setup",
        title: "Crush 설정 방법",
        content: [
          "**단계는 README, [설치 안내](https://crush.charm.land/installation), [로컬 모델 페이지](https://crush.charm.land/providers/local)를 따릅니다.**"
        ],
        numberedItems: [
          "brew install charmbracelet/tap/crush, npm install -g @charmland/crush 또는 winget install charmbracelet.crush로 설치합니다.",
          "프로젝트 폴더를 열고 crush를 실행합니다.",
          "Ctrl+L로 모델 선택기를 열고 API 키를 붙여 넣거나 모델을 고릅니다.",
          "Ollama는 `provider add ollama --type ollama --base-url \"http://localhost:11434/v1/\"` 명령으로 공급자를 추가합니다. 모델 목록을 비워 두면 Crush가 채웁니다.",
          "통계를 끄려면 CRUSH_DISABLE_METRICS=1을 설정합니다.",
          "Crush가 요청하면 도구 호출을 승인합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래 내용은 프로젝트 문서에 근거합니다.**"
        ],
        items: [
          "**다양한 제공사.** OpenAI·Anthropic 호환 API 등.",
          "**세션.** 프로젝트마다 여러 작업 세션과 문맥.",
          "**LSP와 MCP.** 언어 서버로 문맥을, MCP는 http, stdio, SSE 지원.",
          "**스킬, 훅, 플러그인.** 스크립트 가능한 확장.",
          "**클라이언트-서버 모드.** 문서화된 HTTP API."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "문맥을 유지한 채 세션 중간에 모델을 바꿉니다.",
          "프로젝트마다 작업별 세션을 여러 개 둡니다.",
          "MCP 서버로 도구를, 언어 서버(LSP)로 코드 문맥을 추가합니다.",
          "crush acp를 실행하는 Zed나 JetBrains IDE에서 사용합니다.",
          "permissions allow로 신뢰하는 도구를 미리 승인합니다([권한 안내](https://crush.charm.land/configuration/permissions))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 권한",
        content: [
          "**프롬프트와 코드는 선택한 모델 제공사로 전송되며, 로컬 서버를 쓰면 내 컴퓨터로 갑니다.** Crush 자체 통계는 별개이며 [통계 페이지](https://crush.charm.land/advanced/metrics)는 Hyper를 쓸 경우 계정과 연결될 수 있다고 덧붙입니다.",
          "기본적으로 도구 실행 전에 묻고, 일부 읽기 전용 명령은 확인 없이 실행합니다. [권한 페이지](https://crush.charm.land/configuration/permissions)는 이 검사를 최선의 노력 수준이라며, 신뢰할 수 없는 저장소는 컨테이너나 가상 머신에서 실행하라고 권합니다. 확인을 건너뛰는 \"yolo\" 모드도 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "Crush가 기록하는 내용에 대한 개발사의 설명입니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**--yolo를 가볍게 사용함.** 모든 확인 절차를 건너뜁니다.",
          "**로컬 모델이 도구를 쓰지 않고 JSON을 출력함.** 열린 [사용자 보고](https://github.com/charmbracelet/crush/issues/2073)가 Ollama 사례를 설명합니다.",
          "**잘못된 도구 호출 후 실행이 멈춤.** 열린 [사용자 보고](https://github.com/charmbracelet/crush/issues/4055)는 Ollama 같은 엄격한 공급자가 다음 요청을 거부한다고 설명합니다.",
          "**오프라인 환경.** [공급자 자동 업데이트](https://crush.charm.land/advanced/provider-updates)를 끄십시오."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 한계",
        items: [
          "**코드 품질.** 선택한 모델에 달려 있습니다.",
          "**권한 확인.** [프로젝트는 읽기 전용 판별을 최선 수준이라고 설명합니다](https://crush.charm.land/configuration/permissions). 신뢰할 수 없는 저장소는 컨테이너나 VM에서 사용하십시오.",
          "**Android.** 릴리스는 arm64만 지원합니다."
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
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "MIT 라이선스의 터미널·데스크톱 코딩 에이전트"
          },
          {
            "앱": "[goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 중심의 범용 에이전트, 데스크톱 앱과 CLI 제공"
          },
          {
            "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "자체 작업 공간을 가진 더 큰 소프트웨어 개발 에이전트"
          }
        ],
        note: "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 없습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Crush는 오픈 소스입니까?",
            a: "현재 라이선스는 FSL-1.1-MIT로, 보통 \"소스 공개(source-available)\"라고 부릅니다. 각 버전은 2주년에 MIT 허가도 받습니다."
          },
          {
            q: "Crush는 유료입니까?",
            a: "도구는 무료입니다. 모델 사용료는 선택한 제공사가 청구하며 Hyper는 구독과 선불 방식이 있습니다."
          },
          {
            q: "편집기에서 쓸 수 있습니까?",
            a: "네, Agent Client Protocol을 통해 Zed와 JetBrains IDE 등에서 쓸 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Crush는 공급자 선택 폭이 넓고 로컬 구성이 문서화된 터미널 에이전트를 원하는 개발자에게 맞습니다. 회사에서 쓰기 전에 FSL 조건을 읽고 사용 통계 여부를 정하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[crush.charm.land](https://crush.charm.land) — 공식 문서 사이트, 2027년 1월 1일 확인.",
          "[Crush README](https://github.com/charmbracelet/crush) — 기능과 편집기 지원, 2027년 1월 1일 확인.",
          "[LICENSE.md](https://github.com/charmbracelet/crush/blob/main/LICENSE.md) — 라이선스 조건, 2027년 1월 1일 확인.",
          "[Metrics](https://crush.charm.land/advanced/metrics) — 수집 데이터와 끄는 방법, 2027년 1월 1일 확인.",
          "[Allowing Tools](https://crush.charm.land/configuration/permissions) — 승인 동작, 2027년 1월 1일 확인.",
          "[Local Models](https://crush.charm.land/providers/local) — 로컬 모델 설정, 2027년 1월 1일 확인.",
          "[Release v1.2.1](https://github.com/charmbracelet/crush/releases/tag/v1.2.1) — 2026년 12월 24일 공개 버전."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenCode Review](/ko/power-local-llm/opencode-review) — MIT 라이선스의 터미널 코딩 에이전트.",
          "[goose Review](/ko/power-local-llm/goose-review) — 로컬 중심의 범용 에이전트.",
          "[OpenHands Review](/ko/power-local-llm/openhands-review) — 오픈 소스 소프트웨어 개발 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
