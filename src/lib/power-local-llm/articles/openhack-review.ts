// OpenHack Review. Slug: openhack-review
// Sources (all read 2026-12-25, no hands-on testing): openhack.com (home, pricing, about, legal/privacy, legal/terms), github.com/openhackai/OpenHack (README, LICENSE, release v2.1.1, commits).
// Fact file: docs/name-search-facts/openhack.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://openhack.com",
    nugget: {
      angle: "findings challenged and paired with a proof of concept",
      fact: "OpenHack source scans challenge each candidate finding and attach a proof of concept you run yourself, and a custom endpoint can use a local model server.",
      sourceUrl: "https://github.com/openhackai/OpenHack",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OpenHack Review: AI Security Scans With Proof of Concept",
    seoTitle: "OpenHack Review: AI Security Scans With Proof of Concept",
    intro: "[OpenHack](https://openhack.com) is an open-source security scanner that reviews source code with an AI model and, for web apps you are authorized to test, runs sandboxed pentests, with a dashboard on your own computer. This review covers installation, model setup, including local servers, data flow, safe use and alternatives.",
    metaDescription: "OpenHack reviews code with AI, challenges each finding and adds a proof of concept. Install, local model setup, data flow, limits and alternatives.",
    twitterDescription: "OpenHack reviews code with AI, challenges each finding and adds a proof of concept. Install, local model setup, data flow, limits and alternatives.",
    audience: "Developers who want AI-assisted reviews of their own code or of web apps they are authorized to test, and can supply a capable model.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack review",
    targetKeywords: [
      "openhack review",
      "openhack",
      "openhack ai security scanner",
      "openhack download",
      "openhack ollama",
      "ai pentest open source",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com) reviews your source code with an AI model, challenges each candidate finding and attaches a proof of concept you can run yourself.** It also pentests web apps you are authorized to test. The [README](https://github.com/openhackai/OpenHack/blob/main/README.md) says scanning is not offline inference: needed source excerpts go to the AI provider you choose, which can be a local model server.",
    quickAnswerTop: {
      en: {
        question: "What does OpenHack do?",
        answer: "It scans your source code with an AI model, challenges each finding and attaches a proof of concept. It can also pentest web apps you are authorized to test, and keeps the dashboard and history on your computer. The source excerpts it needs go to the AI provider you choose.",
        bullets: [
          "AGPL-3.0 open source.",
          "Runs on macOS, Linux and Windows through WSL 2.",
          "Pentests need Docker.",
          "Use only on systems you may test."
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
        label: "Before You Install OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "What Is OpenHack?",
        anchor: "what-is-openhack"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
        anchor: "setup-steps"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "What It Does",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Licensing",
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
            text: "OpenHack is a free, open-source tool that uses an AI model to review your source code and to test web apps you are authorized to test."
          },
          {
            type: "plain-terms",
            text: "You connect a model, pick a folder or a target, and read findings in a browser dashboard or the terminal."
          }
        ],
        items: [
          "Release 2.1.1, 18 December 2026.",
          "Runs on macOS and Linux, and on Windows through WSL 2; native Windows downloads are deferred.",
          "Providers: API keys, Codex or Claude Code logins, or a custom endpoint.",
          "The maker also sells a managed platform."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the maker’s site, policies and repository; PromptQuorum has not tested OpenHack hands-on. Use it only on code and systems you own or are allowed to test."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenHack",
        content: "**Check where your code goes, which platforms are covered and whether you may test the target.**",
        items: [
          "**Data flow:** the README says source excerpts and paths go to your chosen remote AI provider; only a custom endpoint can keep the model on your machine.",
          "**Model needs:** scans need a model that supports tool calling; pentests run with any provider the README marks for pentests, but a Codex or Claude Code subscription cannot run one.",
          "**Platforms:** v2.1.1 ships for macOS and Linux (glibc), and on Windows it runs inside WSL 2. Pentests also need Docker.",
          "**Authorized use:** the maker says to test only systems you are authorized to test; each engagement records who authorized it.",
          "**Licence:** newer code is AGPL-3.0-only; v2.0.0 and earlier stay MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "What Is OpenHack?",
        content: [
          "**OpenHack does two jobs: source scans and pentests.** A source scan maps your codebase, assigns focused reviews, challenges each candidate finding and attaches a proof of concept you run yourself. A pentest tests a running web app from the outside inside a Docker sandbox, according to the README. Findings, notes and settings stay in a workspace under your home folder.",
          "The terms name OpenHack, Inc. as the company behind the managed platform. The code is on [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**On macOS, Linux or WSL 2 one terminal command installs it.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[openhack.com](https://openhack.com)"
          },
          {
            Option: "macOS and Linux",
            "How to get it": "[Install script](https://install.openhack.com): one command in a terminal, no sudo"
          },
          {
            Option: "Manual download",
            "How to get it": "[Release archives](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) for Apple silicon, Intel, Linux x64 and ARM64"
          },
          {
            Option: "Windows",
            "How to get it": "Install inside WSL 2 with the same script; native downloads are deferred"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "A terminal is required. An AI provider is required to scan. The README says the macOS builds are Developer ID signed and notarized, and Linux archives do not support Alpine or musl."
      },
      setup: {
        id: "setup-steps",
        title: "Setup Steps",
        numberedItems: [
          {
            title: "Install",
            whyItMatters: "Run `curl -fsSL https://install.openhack.com | sh`; it installs to ~/.local/bin without sudo. Add that folder to PATH if the command is not found."
          },
          {
            title: "Open the dashboard",
            whyItMatters: "Run `openhack` and open http://127.0.0.1:6969, which listens on this computer only."
          },
          {
            title: "Connect a model",
            whyItMatters: "Add an API key, sign in with Codex or Claude Code, or add a custom endpoint for a local server."
          },
          {
            title: "Protect sensitive paths",
            whyItMatters: "Add them to .gitignore or .openhackignore before the first scan."
          },
          {
            title: "Scan",
            whyItMatters: "Pick a folder, or run `openhack scan` in the terminal."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "Requirements",
        items: [
          "macOS, Linux with glibc (not Alpine or musl) or Windows with WSL 2.",
          "Docker only for pentests: Docker Desktop, OrbStack or Colima.",
          "A model that supports tool calling; a local server needs its own memory or GPU.",
          "No RAM or disk figures are published for OpenHack itself."
        ]
      },
      features: {
        id: "key-features",
        title: "What It Does",
        items: [
          "**Source scans.** Several focused reviews, a challenge step for each candidate finding and a judged result.",
          "**Pentests.** A Docker sandbox whose only exit is a proxy limited to the hosts in scope; each finding is reproduced by a separate agent.",
          "**Providers.** API keys for OpenAI, Anthropic, Morph, Silk Compute and others, plus Codex or Claude Code logins for source scans.",
          "**Terminal and CI.** `openhack scan` can exit with a failure code when a validated finding meets a severity you set.",
          "**Triage.** Mark findings open, resolved or dismissed and keep notes across scans."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Scan a repository and triage findings as open, resolved or dismissed.",
          "Fail a CI job on a severe finding with `openhack scan --fail-on high`.",
          "Use a local model through a custom endpoint such as Ollama, vLLM or LM Studio (base URL usually ending in /v1).",
          "Pentest a running web app you are authorized to test."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Licensing",
        content: [
          "**The README says scan history, findings and configuration stay in your local workspace and that the program reads code without running it.** The needed source excerpts go to your provider, whose retention rules apply. API keys you save are stored as plain text with owner-only permissions. The only telemetry is one anonymous event at install and one per update, which you can switch off."
        ],
        callouts: [
          {
            type: "note",
            text: "Findings are AI reviews, not proof of a working exploit. Test only systems you own or are authorized to test; unauthorized testing can be illegal. This is not legal advice."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Pointing at a local model that does not support tool calling.",
          "Reading a partial scan as a clean codebase; resume it instead.",
          "Treating a finding as proven before you run the proof of concept on a system you may test.",
          "Forgetting that API keys are stored in plain text, readable by your user only.",
          "Expecting a Codex or Claude Code subscription to run pentests."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Strix](/power-local-llm/strix-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Command-line agents that test your own applications"
          },
          {
            App: "[PentAGI](/power-local-llm/pentagi-review)",
            Platforms: "Self-hosted web, Docker",
            "Price / license": "Freemium / MIT + EULA",
            "Key difference": "Web platform where agents run authorised pentests in Docker"
          }
        ],
        note: "Check each project’s current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I use Ollama or LM Studio?",
            a: "The README says a custom endpoint works with model servers on your machine such as vLLM, Ollama or LM Studio, if the model supports tool calling."
          },
          {
            q: "Does it run the proof of concept itself?",
            a: "For source scans, no. The README says it does not run it and that you should use it only against an instance you may test."
          },
          {
            q: "Is an account required?",
            a: "No. A sign-in for test inboxes exists but is off by default."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenHack suits developers who want AI help reviewing their own code and are fine with excerpts going to a provider. If code must never leave your machine, point it at a local model server and expect to check that the model supports tool calling."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Website](https://openhack.com) — product page and pricing, read 25 December 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — install, providers, data handling, licence",
          "[Release 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — builds and date",
          "[Privacy policy](https://openhack.com/legal/privacy) — company data practices",
          "[Terms of Service](https://openhack.com/legal/terms) — company and governing law"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Strix](/power-local-llm/strix-review) — command-line agents that test your own applications.",
          "[PentAGI](/power-local-llm/pentagi-review) — self-hosted platform for authorised pentests.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OpenHack Review: AI Security Scans With Proof of Concept",
      description: "OpenHack reviews code with AI, challenges each finding and adds a proof of concept. Install, local model setup, data flow, limits and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/openhack-review",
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
      about: [
        {
          "@type": "Thing",
          name: "OpenHack"
        },
        {
          "@type": "Thing",
          name: "AI security scanning"
        },
        {
          "@type": "Thing",
          name: "Penetration testing"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openhack-review"
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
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
          name: "OpenHack Review",
          item: "https://www.promptquorum.com/power-local-llm/openhack-review"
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
    title: "OpenHack Review: KI-Codescan mit Proof of Concept",
    seoTitle: "OpenHack Review: KI-Codescan mit Proof of Concept",
    intro: "[OpenHack](https://openhack.com) ist ein Open-Source-Sicherheitsscanner, der Quellcode mit einem KI-Modell prüft und für Web-Apps, die Sie testen dürfen, Pentests in einer Sandbox ausführt, mit Dashboard auf Ihrem Rechner. Diese Review behandelt Installation, Modelleinrichtung samt lokaler Server, Datenfluss, sicheren Einsatz und Alternativen.",
    metaDescription: "OpenHack prüft Code mit KI, hinterfragt jeden Befund und liefert einen Proof of Concept. Installation, lokale Modelle, Datenfluss und Alternativen.",
    twitterDescription: "OpenHack prüft Code mit KI, hinterfragt jeden Befund und liefert einen Proof of Concept. Installation, lokale Modelle, Datenfluss und Alternativen.",
    audience: "Entwickler, die eigenen Code oder autorisierte Web-Apps mit KI-Hilfe prüfen wollen und ein leistungsfähiges Modell bereitstellen können.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack Überblick",
    targetKeywords: [
      "openhack",
      "openhack ki sicherheitsscanner",
      "openhack download",
      "openhack ollama",
      "ki pentest open source",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com) prüft Ihren Quellcode mit einem KI-Modell, hinterfragt jeden möglichen Befund und liefert einen Proof of Concept, den Sie selbst ausführen können.** Außerdem testet es Web-Apps per Pentest, für die Sie eine Berechtigung haben. Laut [README](https://github.com/openhackai/OpenHack/blob/main/README.md) ist das Scannen keine Offline-Inferenz: Nötige Code-Auszüge gehen an den gewählten KI-Anbieter, der auch ein lokaler Modellserver sein kann.",
    quickAnswerTop: {
      de: {
        question: "Was macht OpenHack?",
        answer: "Es scannt Ihren Quellcode mit einem KI-Modell, hinterfragt jeden Befund und liefert einen Proof of Concept. Es kann auch berechtigte Web-App-Pentests ausführen; Dashboard und Verlauf bleiben auf Ihrem Rechner. Die benötigten Code-Auszüge gehen an den KI-Anbieter Ihrer Wahl.",
        bullets: [
          "Open Source unter AGPL-3.0.",
          "Läuft unter macOS, Linux und Windows mit WSL 2.",
          "Pentests brauchen Docker.",
          "Nur auf Systemen einsetzen, die Sie testen dürfen."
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
        label: "Vor der Installation von OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "Was ist OpenHack?",
        anchor: "what-is-openhack"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Einrichtung Schritt für Schritt",
        anchor: "setup-steps"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Was die App kann",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Lizenz",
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
            text: "OpenHack ist ein kostenloses, quelloffenes Werkzeug, das mit einem KI-Modell Ihren Quellcode prüft und Web-Apps testet, für die Sie eine Testerlaubnis haben."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden ein Modell, wählen einen Ordner oder ein Ziel und lesen die Funde im Browser-Dashboard oder im Terminal."
          }
        ],
        items: [
          "Version 2.1.1, 18. Dezember 2026.",
          "Läuft unter macOS und Linux sowie unter Windows mit WSL 2; native Windows-Downloads sind zurückgestellt.",
          "Anbieter: API-Schlüssel, Codex- oder Claude-Code-Login oder ein eigener Endpunkt.",
          "Der Anbieter verkauft auch eine verwaltete Plattform."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Richtlinien und Repository des Herstellers; PromptQuorum hat OpenHack nicht selbst ausprobiert. Nutzen Sie es nur für Code und Systeme, die Ihnen gehören oder die Sie testen dürfen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OpenHack",
        content: "**Prüfen Sie, wohin Ihr Code geht, welche Plattformen abgedeckt sind und ob Sie das Ziel testen dürfen.**",
        items: [
          "**Datenfluss:** Laut README gehen Quellcode-Auszüge und Pfade an Ihren gewählten Remote-KI-Anbieter; nur ein eigener Endpunkt kann das Modell auf Ihrem Rechner halten.",
          "**Modellanforderungen:** Scans brauchen ein Modell mit Tool-Calling; Pentests laufen mit jedem Anbieter, den die README dafür markiert, ein Codex- oder Claude-Code-Abo kann jedoch keinen ausführen.",
          "**Plattformen:** v2.1.1 erscheint für macOS und Linux (glibc), unter Windows läuft es in WSL 2. Pentests brauchen zusätzlich Docker.",
          "**Autorisierte Nutzung:** Laut Anbieter dürfen Sie nur Systeme testen, für die Sie eine Testerlaubnis haben; jeder Auftrag hält fest, wer ihn autorisiert hat.",
          "**Lizenz:** Neuerer Code steht unter AGPL-3.0-only; v2.0.0 und älter bleiben unter MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "Was ist OpenHack?",
        content: [
          "**OpenHack erledigt zwei Aufgaben: Quellcode-Scans und Pentests.** Ein Scan erfasst Ihre Codebasis, vergibt gezielte Prüfaufträge, hinterfragt jeden Verdachtsfund und legt einen Proof of Concept bei, den Sie selbst ausführen. Ein Pentest testet laut README eine laufende Web-App von außen in einer Docker-Sandbox. Funde, Notizen und Einstellungen bleiben in einem Arbeitsordner unter Ihrem Home-Verzeichnis.",
          "Laut Nutzungsbedingungen steht OpenHack, Inc. hinter der verwalteten Plattform. Der Code liegt auf [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Unter macOS, Linux oder WSL 2 installiert ein Terminal-Befehl das Programm.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Website",
            "So bekommen Sie es": "[openhack.com](https://openhack.com)"
          },
          {
            Option: "macOS und Linux",
            "So bekommen Sie es": "[Installationsskript](https://install.openhack.com): ein Befehl im Terminal, ohne sudo"
          },
          {
            Option: "Manueller Download",
            "So bekommen Sie es": "[Release-Archive](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) für Apple Silicon, Intel, Linux x64 und ARM64"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "In WSL 2 mit demselben Skript installieren; native Downloads sind zurückgestellt"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "Ein Terminal ist nötig, ebenso ein KI-Anbieter zum Scannen. Laut README sind die macOS-Builds mit Developer ID signiert und notarisiert; Linux-Archive unterstützen Alpine/musl nicht."
      },
      setup: {
        id: "setup-steps",
        title: "Einrichtung Schritt für Schritt",
        numberedItems: [
          {
            title: "Installieren",
            whyItMatters: "`curl -fsSL https://install.openhack.com | sh` ausführen; installiert ohne sudo nach ~/.local/bin. Fehlt der Befehl, den Ordner in den PATH aufnehmen."
          },
          {
            title: "Dashboard öffnen",
            whyItMatters: "`openhack` starten und http://127.0.0.1:6969 öffnen, das nur auf diesem Rechner lauscht."
          },
          {
            title: "Modell verbinden",
            whyItMatters: "API-Schlüssel hinterlegen, mit Codex oder Claude Code anmelden oder einen eigenen Endpunkt für einen lokalen Server anlegen."
          },
          {
            title: "Sensible Pfade schützen",
            whyItMatters: "Vor dem ersten Scan in .gitignore oder .openhackignore eintragen."
          },
          {
            title: "Scannen",
            whyItMatters: "Einen Ordner wählen oder im Terminal `openhack scan` ausführen."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "Voraussetzungen",
        items: [
          "macOS, Linux mit glibc (kein Alpine oder musl) oder Windows mit WSL 2.",
          "Docker nur für Pentests: Docker Desktop, OrbStack oder Colima.",
          "Ein Modell mit Tool-Calling; ein lokaler Server braucht eigenen Speicher oder eine GPU.",
          "Angaben zu RAM oder Speicherplatz für OpenHack selbst sind nicht veröffentlicht."
        ]
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        items: [
          "**Quellcode-Scans.** Mehrere gezielte Prüfungen, ein Hinterfragungsschritt je Verdachtsfund und ein bewertetes Ergebnis.",
          "**Pentests.** Eine Docker-Sandbox, deren einziger Ausgang ein Proxy für die Hosts im Umfang ist; jeder Fund wird von einem separaten Agenten nachgestellt.",
          "**Anbieter.** API-Schlüssel für OpenAI, Anthropic, Morph, Silk Compute und weitere sowie Codex- oder Claude-Code-Logins für Quellcode-Scans.",
          "**Terminal und CI.** `openhack scan` kann mit einem Fehlercode enden, wenn ein bestätigter Fund eine von Ihnen gesetzte Schwere erreicht.",
          "**Triage.** Funde als offen, gelöst oder verworfen markieren und Notizen über Scans hinweg behalten."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Ein Repository scannen und Befunde als offen, erledigt oder verworfen markieren.",
          "Einen CI-Job bei schweren Befunden mit `openhack scan --fail-on high` fehlschlagen lassen.",
          "Ein lokales Modell über einen eigenen Endpunkt wie Ollama, vLLM oder LM Studio nutzen (Basis-URL meist auf /v1).",
          "Eine laufende Web-App testen, für die Sie eine Berechtigung haben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Lizenz",
        content: [
          "**Laut README bleiben Scanverlauf, Funde und Konfiguration im lokalen Arbeitsordner, und das Programm liest Code, ohne ihn auszuführen.** Die nötigen Quellcode-Auszüge gehen an Ihren Anbieter, dessen Aufbewahrungsregeln gelten. Gespeicherte API-Schlüssel liegen im Klartext mit Zugriff nur für Sie. Die einzige Telemetrie ist ein anonymes Ereignis bei Installation und eines je Update, abschaltbar."
        ],
        callouts: [
          {
            type: "note",
            text: "Funde sind KI-Prüfungen, kein Beweis für einen funktionierenden Exploit. Testen Sie nur Systeme, die Ihnen gehören oder die Sie testen dürfen; unbefugtes Testen kann strafbar sein. Keine Rechtsberatung."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Ein lokales Modell ohne Tool-Calling anbinden.",
          "Einen Teilscan als sauberen Code lesen; setzen Sie ihn fort.",
          "Einen Befund als bewiesen werten, bevor der Proof of Concept auf einem erlaubten System lief.",
          "Vergessen, dass API-Schlüssel im Klartext liegen und nur für Ihren Benutzer lesbar sind.",
          "Erwarten, dass ein Codex- oder Claude-Code-Abo Pentests ausführt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Strix](/de/power-local-llm/strix-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Wesentlicher Unterschied": "Kommandozeilen-Agenten, die eigene Anwendungen testen"
          },
          {
            App: "[PentAGI](/de/power-local-llm/pentagi-review)",
            Plattformen: "Selbst gehostetes Web, Docker",
            "Preis / Lizenz": "Freemium / MIT + EULA",
            "Wesentlicher Unterschied": "Web-Plattform, auf der Agenten autorisierte Pentests in Docker ausführen"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen je Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann ich Ollama oder LM Studio nutzen?",
            a: "Laut README funktioniert ein eigener Endpunkt mit Modellservern auf Ihrem Rechner wie vLLM, Ollama oder LM Studio, sofern das Modell Tool-Calling unterstützt."
          },
          {
            q: "Führt es den Proof of Concept selbst aus?",
            a: "Bei Quellcode-Scans nein. Laut README führt es ihn nicht aus; nutzen Sie ihn nur gegen eine Instanz, die Sie testen dürfen."
          },
          {
            q: "Ist ein Konto nötig?",
            a: "Nein. Eine Anmeldung für Test-Postfächer gibt es, sie ist standardmäßig aus."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenHack passt für Entwickler, die KI-Hilfe bei der Prüfung eigenen Codes wollen und mit Auszügen beim Anbieter leben können. Soll der Code Ihren Rechner nie verlassen, zeigen Sie auf einen lokalen Modellserver und prüfen Sie, ob das Modell Tool-Calling unterstützt."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website](https://openhack.com) — Produktseite und Preise, gelesen am 25. Dezember 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — Installation, Anbieter, Datenumgang, Lizenz",
          "[Version 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — Builds und Datum",
          "[Datenschutzerklärung](https://openhack.com/legal/privacy) — Datenpraxis des Unternehmens",
          "[Nutzungsbedingungen](https://openhack.com/legal/terms) — Unternehmen und anwendbares Recht"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Strix](/de/power-local-llm/strix-review) — Kommandozeilen-Agenten, die eigene Anwendungen testen.",
          "[PentAGI](/de/power-local-llm/pentagi-review) — selbst gehostete Plattform für autorisierte Pentests.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    title: "Avis OpenHack : audit de code par IA avec preuve",
    seoTitle: "Avis OpenHack : audit de code par IA avec preuve",
    intro: "[OpenHack](https://openhack.com) est un scanner de sécurité open source qui examine le code source avec un modèle d’IA et lance, pour les applications web que vous pouvez tester, des pentests en bac à sable, avec un tableau de bord sur votre ordinateur. Cet avis couvre l’installation, la configuration des modèles, serveurs locaux compris, les données, l’usage sûr et les alternatives.",
    metaDescription: "OpenHack analyse votre code par IA, remet en cause chaque résultat et joint une preuve de concept. Installation, modèles locaux, données et options.",
    twitterDescription: "OpenHack analyse votre code par IA, remet en cause chaque résultat et joint une preuve de concept. Installation, modèles locaux, données et options.",
    audience: "Les développeurs qui veulent une analyse assistée par IA de leur code ou d’applications web qu’ils sont autorisés à tester, avec un modèle performant.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack aperçu",
    targetKeywords: [
      "openhack",
      "openhack scanner de sécurité ia",
      "openhack télécharger",
      "openhack ollama",
      "pentest ia open source",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com) analyse votre code source avec un modèle d’IA, remet en cause chaque résultat possible et joint une preuve de concept que vous pouvez exécuter vous-même.** Il réalise aussi des pentests d’applications web que vous êtes autorisé à tester. Selon le [README](https://github.com/openhackai/OpenHack/blob/main/README.md), l’analyse n’est pas une inférence hors ligne : les extraits de code nécessaires partent chez le fournisseur choisi, qui peut être un serveur de modèles local.",
    quickAnswerTop: {
      fr: {
        question: "Que fait OpenHack ?",
        answer: "Il analyse votre code avec un modèle d’IA, remet en cause chaque résultat et joint une preuve de concept. Il peut aussi tester des applications web autorisées ; tableau de bord et historique restent sur votre ordinateur. Les extraits de code nécessaires partent chez le fournisseur d’IA que vous choisissez.",
        bullets: [
          "Open source sous AGPL-3.0.",
          "Fonctionne sous macOS, Linux et Windows via WSL 2.",
          "Les pentests exigent Docker.",
          "À utiliser uniquement sur des systèmes que vous pouvez tester."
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
        label: "Avant d’installer OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que OpenHack ?",
        anchor: "what-is-openhack"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup-steps"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "key-features"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et licence",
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
            text: "OpenHack est un outil gratuit et open source qui utilise un modèle d’IA pour analyser votre code source et tester des applications web que vous avez le droit de tester."
          },
          {
            type: "plain-terms",
            text: "Vous connectez un modèle, choisissez un dossier ou une cible, puis lisez les résultats dans un tableau de bord web ou le terminal."
          }
        ],
        items: [
          "Version 2.1.1, 18 décembre 2026.",
          "Fonctionne sous macOS et Linux, et sous Windows via WSL 2 ; les téléchargements Windows natifs sont reportés.",
          "Fournisseurs : clés d’API, connexion Codex ou Claude Code, ou point d’accès personnalisé.",
          "L’éditeur vend aussi une plateforme gérée."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site, les politiques et le dépôt de l’éditeur ; PromptQuorum n’a pas essayé OpenHack. N’utilisez-le que sur du code et des systèmes qui vous appartiennent ou que vous êtes autorisé à tester."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OpenHack",
        content: "**Vérifiez où va votre code, quelles plateformes sont couvertes et si vous avez le droit de tester la cible.**",
        items: [
          "**Flux de données :** selon le README, extraits de code et chemins partent chez le fournisseur d’IA distant choisi ; seul un point d’accès personnalisé peut garder le modèle sur votre machine.",
          "**Modèles requis :** l’analyse exige un modèle avec appel d’outils ; les pentests fonctionnent avec tout fournisseur marqué pour cela dans le README, mais un abonnement Codex ou Claude Code ne peut pas en lancer.",
          "**Plateformes :** la v2.1.1 existe pour macOS et Linux (glibc) et tourne sous Windows dans WSL 2. Les pentests exigent aussi Docker.",
          "**Usage autorisé :** l’éditeur dit de ne tester que des systèmes que vous avez le droit de tester ; chaque mission note qui l’a autorisée.",
          "**Licence :** le code récent est sous AGPL-3.0-only ; la v2.0.0 et les précédentes restent sous MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "Qu’est-ce que OpenHack ?",
        content: [
          "**OpenHack remplit deux missions : scans de code source et pentests.** Un scan cartographie votre base de code, confie des revues ciblées, conteste chaque résultat candidat et joint une preuve de concept à exécuter vous-même. Selon le README, un pentest teste de l’extérieur une application web en cours d’exécution dans un bac à sable Docker. Résultats, notes et réglages restent dans un dossier de travail sous votre répertoire personnel.",
          "Selon les conditions d’utilisation, OpenHack, Inc. est l’entreprise derrière la plateforme gérée. Le code est sur [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Sous macOS, Linux ou WSL 2, une commande de terminal l’installe.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[openhack.com](https://openhack.com)"
          },
          {
            Option: "macOS et Linux",
            "Comment l’obtenir": "[Script d’installation](https://install.openhack.com) : une commande dans un terminal, sans sudo"
          },
          {
            Option: "Téléchargement manuel",
            "Comment l’obtenir": "[Archives de version](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) pour Apple silicon, Intel, Linux x64 et ARM64"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Installer dans WSL 2 avec le même script ; les téléchargements natifs sont reportés"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "Un terminal est nécessaire, ainsi qu’un fournisseur d’IA pour scanner. Selon le README, les versions macOS sont signées Developer ID et notarisées ; les archives Linux ne prennent pas en charge Alpine/musl."
      },
      setup: {
        id: "setup-steps",
        title: "Installation pas à pas",
        numberedItems: [
          {
            title: "Installer",
            whyItMatters: "Lancez `curl -fsSL https://install.openhack.com | sh` ; installation dans ~/.local/bin sans sudo. Ajoutez ce dossier au PATH si la commande est introuvable."
          },
          {
            title: "Ouvrir le tableau de bord",
            whyItMatters: "Lancez `openhack` et ouvrez http://127.0.0.1:6969, accessible depuis cet ordinateur uniquement."
          },
          {
            title: "Connecter un modèle",
            whyItMatters: "Ajoutez une clé API, connectez-vous avec Codex ou Claude Code, ou ajoutez un point d’accès personnalisé pour un serveur local."
          },
          {
            title: "Protéger les chemins sensibles",
            whyItMatters: "Ajoutez-les à .gitignore ou .openhackignore avant la première analyse."
          },
          {
            title: "Analyser",
            whyItMatters: "Choisissez un dossier ou lancez `openhack scan` dans le terminal."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "Prérequis",
        items: [
          "macOS, Linux avec glibc (pas Alpine ni musl) ou Windows avec WSL 2.",
          "Docker uniquement pour les pentests : Docker Desktop, OrbStack ou Colima.",
          "Un modèle avec appel d’outils ; un serveur local demande sa propre mémoire ou un GPU.",
          "Aucun chiffre de RAM ou de disque n’est publié pour OpenHack lui-même."
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait l’appli",
        items: [
          "**Scans de code source.** Plusieurs revues ciblées, une étape de contestation pour chaque résultat candidat et un résultat arbitré.",
          "**Pentests.** Un bac à sable Docker dont la seule sortie est un proxy limité aux hôtes du périmètre ; chaque résultat est reproduit par un agent distinct.",
          "**Fournisseurs.** Clés d’API pour OpenAI, Anthropic, Morph, Silk Compute et d’autres, plus connexions Codex ou Claude Code pour les scans de code.",
          "**Terminal et CI.** `openhack scan` peut se terminer par un code d’échec quand un résultat validé atteint une gravité que vous fixez.",
          "**Tri.** Marquer les résultats ouverts, résolus ou écartés et garder des notes d’un scan à l’autre."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "Analyser un dépôt et classer les résultats : ouverts, résolus ou écartés.",
          "Faire échouer un job CI sur un résultat grave avec `openhack scan --fail-on high`.",
          "Utiliser un modèle local via un point d’accès comme Ollama, vLLM ou LM Studio (URL de base finissant en général par /v1).",
          "Tester en pentest une application web en service que vous êtes autorisé à tester."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et licence",
        content: [
          "**Selon le README, historique des scans, résultats et configuration restent dans l’espace de travail local, et le programme lit le code sans l’exécuter.** Les extraits nécessaires partent chez votre fournisseur, dont les règles de conservation s’appliquent. Les clés d’API enregistrées sont stockées en clair avec un accès réservé à vous. La seule télémétrie est un événement anonyme à l’installation et un par mise à jour, désactivable."
        ],
        callouts: [
          {
            type: "note",
            text: "Les résultats sont des analyses par IA, pas la preuve d’une faille exploitable. Ne testez que des systèmes qui vous appartiennent ou que vous avez le droit de tester ; un test non autorisé peut être illégal. Ce n’est pas un avis juridique."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Brancher un modèle local sans appel d’outils.",
          "Lire une analyse partielle comme un code sain : reprenez-la.",
          "Considérer un résultat comme prouvé avant d’avoir exécuté la preuve de concept sur un système autorisé.",
          "Oublier que les clés API sont stockées en clair, lisibles par votre seul utilisateur.",
          "Attendre d’un abonnement Codex ou Claude Code qu’il lance des pentests."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[Strix](/fr/power-local-llm/strix-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Agents en ligne de commande qui testent vos propres applications"
          },
          {
            Appli: "[PentAGI](/fr/power-local-llm/pentagi-review)",
            Plateformes: "Web auto-hébergé, Docker",
            "Prix / licence": "Freemium / MIT + EULA",
            "Différence principale": "Plateforme web où des agents lancent des pentests autorisés dans Docker"
          }
        ],
        note: "Vérifiez les conditions actuelles de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Puis-je utiliser Ollama ou LM Studio ?",
            a: "Selon le README, un point d’accès personnalisé fonctionne avec des serveurs de modèles sur votre machine comme vLLM, Ollama ou LM Studio, si le modèle gère l’appel d’outils."
          },
          {
            q: "Exécute-t-il lui-même la preuve de concept ?",
            a: "Pour les scans de code, non. Selon le README, il ne l’exécute pas ; n’en usez que contre une instance que vous pouvez tester."
          },
          {
            q: "Faut-il un compte ?",
            a: "Non. Une connexion pour des boîtes de test existe mais est désactivée par défaut."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenHack convient aux développeurs qui veulent une aide de l’IA pour revoir leur propre code et acceptent que des extraits partent chez un fournisseur. Si le code ne doit jamais quitter votre machine, visez un serveur de modèles local et vérifiez que le modèle gère l’appel d’outils."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site web](https://openhack.com) — page produit et tarifs, lus le 25 décembre 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — installation, fournisseurs, traitement des données, licence",
          "[Version 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — versions et date",
          "[Politique de confidentialité](https://openhack.com/legal/privacy) — pratiques de l’entreprise",
          "[Conditions d’utilisation](https://openhack.com/legal/terms) — entreprise et droit applicable"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Strix](/fr/power-local-llm/strix-review) — agents en ligne de commande qui testent vos propres applications.",
          "[PentAGI](/fr/power-local-llm/pentagi-review) — plateforme auto-hébergée de pentests autorisés.",
          "[Répertoire des logiciels d’IA locale](/fr/directory)"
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
    title: "Reseña de OpenHack: revisión de código con IA y PoC",
    seoTitle: "Reseña de OpenHack: revisión de código con IA y PoC",
    intro: "[OpenHack](https://openhack.com) es un escáner de seguridad de código abierto que revisa código fuente con un modelo de IA y, para las aplicaciones web que puedes probar, ejecuta pentests en un entorno aislado, con un panel en tu ordenador. Esta reseña cubre la instalación, la configuración de modelos, incluidos servidores locales, el flujo de datos, el uso seguro y las alternativas.",
    metaDescription: "OpenHack revisa tu código con IA, cuestiona cada hallazgo y añade una prueba de concepto. Instalación, modelos locales, datos y alternativas.",
    twitterDescription: "OpenHack revisa tu código con IA, cuestiona cada hallazgo y añade una prueba de concepto. Instalación, modelos locales, datos y alternativas.",
    audience: "Desarrolladores que quieren revisar con ayuda de IA su propio código o aplicaciones web que tienen permiso para probar, y pueden aportar un modelo capaz.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack reseña",
    targetKeywords: [
      "openhack",
      "openhack escáner de seguridad ia",
      "openhack descargar",
      "openhack ollama",
      "pentest ia código abierto",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com) revisa tu código fuente con un modelo de IA, cuestiona cada posible hallazgo y adjunta una prueba de concepto que puedes ejecutar tú.** También hace pentests de aplicaciones web que estés autorizado a probar. El [README](https://github.com/openhackai/OpenHack/blob/main/README.md) dice que el análisis no es inferencia sin conexión: los extractos de código necesarios van al proveedor que elijas, que puede ser un servidor local de modelos.",
    quickAnswerTop: {
      es: {
        question: "¿Qué hace OpenHack?",
        answer: "Analiza tu código con un modelo de IA, cuestiona cada hallazgo y adjunta una prueba de concepto. También puede probar aplicaciones web autorizadas; el panel y el historial se quedan en tu ordenador. Los extractos de código necesarios van al proveedor de IA que elijas.",
        bullets: [
          "Código abierto con AGPL-3.0.",
          "Funciona en macOS, Linux y Windows con WSL 2.",
          "Los pentests necesitan Docker.",
          "Úsalo solo en sistemas que puedas probar."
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
        label: "Antes de instalar OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es OpenHack?",
        anchor: "what-is-openhack"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup-steps"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y licencia",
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
            text: "OpenHack es una herramienta gratuita y de código abierto que usa un modelo de IA para revisar tu código fuente y probar aplicaciones web que tienes permiso para probar."
          },
          {
            type: "plain-terms",
            text: "Conectas un modelo, eliges una carpeta o un objetivo y lees los hallazgos en un panel web o en la terminal."
          }
        ],
        items: [
          "Versión 2.1.1, 18 de diciembre de 2026.",
          "Funciona en macOS y Linux, y en Windows con WSL 2; las descargas nativas de Windows están aplazadas.",
          "Proveedores: claves de API, inicio de sesión de Codex o Claude Code, o un endpoint personalizado.",
          "El desarrollador también vende una plataforma gestionada."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web, las políticas y el repositorio del fabricante; PromptQuorum no ha probado OpenHack. Úsalo solo con código y sistemas tuyos o que tengas permiso para probar."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenHack",
        content: "**Comprueba adónde va tu código, qué plataformas cubre y si tienes permiso para probar el objetivo.**",
        items: [
          "**Flujo de datos:** según el README, los extractos de código y las rutas van al proveedor de IA remoto que elijas; solo un endpoint personalizado puede mantener el modelo en tu equipo.",
          "**Modelos:** el análisis necesita un modelo con llamada a herramientas; los pentests funcionan con cualquier proveedor que el README marque para ello, pero una suscripción a Codex o Claude Code no puede ejecutarlos.",
          "**Plataformas:** la v2.1.1 se publica para macOS y Linux (glibc) y en Windows funciona dentro de WSL 2. Los pentests necesitan además Docker.",
          "**Uso autorizado:** el desarrollador dice que solo pruebes sistemas que tengas permiso para probar; cada trabajo registra quién lo autorizó.",
          "**Licencia:** el código reciente es AGPL-3.0-only; la v2.0.0 y anteriores siguen con MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "¿Qué es OpenHack?",
        content: [
          "**OpenHack hace dos trabajos: análisis de código fuente y pentests.** Un análisis mapea tu base de código, asigna revisiones concretas, cuestiona cada hallazgo candidato y adjunta una prueba de concepto que ejecutas tú. Según el README, un pentest prueba desde fuera una aplicación web en ejecución dentro de un entorno aislado de Docker. Hallazgos, notas y ajustes quedan en una carpeta de trabajo bajo tu directorio personal.",
          "Según sus términos, OpenHack, Inc. es la empresa detrás de la plataforma gestionada. El código está en [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**En macOS, Linux o WSL 2 se instala con un comando de terminal.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openhack.com](https://openhack.com)"
          },
          {
            "Opción": "macOS y Linux",
            "Cómo conseguirlo": "[Script de instalación](https://install.openhack.com): un comando en la terminal, sin sudo"
          },
          {
            "Opción": "Descarga manual",
            "Cómo conseguirlo": "[Archivos de la versión](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) para Apple silicon, Intel, Linux x64 y ARM64"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Instalar dentro de WSL 2 con el mismo script; las descargas nativas están aplazadas"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "Hace falta una terminal y un proveedor de IA para analizar. Según el README, las compilaciones de macOS están firmadas con Developer ID y notarizadas; los archivos de Linux no admiten Alpine/musl."
      },
      setup: {
        id: "setup-steps",
        title: "Instalación paso a paso",
        numberedItems: [
          {
            title: "Instala",
            whyItMatters: "Ejecuta `curl -fsSL https://install.openhack.com | sh`; se instala en ~/.local/bin sin sudo. Añade esa carpeta al PATH si no encuentra el comando."
          },
          {
            title: "Abre el panel",
            whyItMatters: "Ejecuta `openhack` y abre http://127.0.0.1:6969, que solo escucha en este equipo."
          },
          {
            title: "Conecta un modelo",
            whyItMatters: "Añade una clave API, entra con Codex o Claude Code o crea un endpoint propio para un servidor local."
          },
          {
            title: "Protege las rutas sensibles",
            whyItMatters: "Añádelas a .gitignore o .openhackignore antes del primer análisis."
          },
          {
            title: "Analiza",
            whyItMatters: "Elige una carpeta o ejecuta `openhack scan` en la terminal."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "Requisitos",
        items: [
          "macOS, Linux con glibc (ni Alpine ni musl) o Windows con WSL 2.",
          "Docker solo para pentests: Docker Desktop, OrbStack o Colima.",
          "Un modelo con llamada a herramientas; un servidor local necesita su propia memoria o GPU.",
          "No se publican cifras de RAM ni de disco para OpenHack."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        items: [
          "**Análisis de código fuente.** Varias revisiones concretas, un paso de cuestionamiento por cada hallazgo candidato y un resultado juzgado.",
          "**Pentests.** Un entorno aislado de Docker cuya única salida es un proxy limitado a los hosts del alcance; cada hallazgo lo reproduce un agente distinto.",
          "**Proveedores.** Claves de API de OpenAI, Anthropic, Morph, Silk Compute y otros, más inicios de sesión de Codex o Claude Code para los análisis de código.",
          "**Terminal y CI.** `openhack scan` puede terminar con un código de fallo cuando un hallazgo validado alcanza la gravedad que fijes.",
          "**Triaje.** Marca hallazgos como abiertos, resueltos o descartados y conserva notas entre análisis."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Analizar un repositorio y marcar hallazgos como abiertos, resueltos o descartados.",
          "Hacer fallar un trabajo de CI ante hallazgos graves con `openhack scan --fail-on high`.",
          "Usar un modelo local con un endpoint como Ollama, vLLM o LM Studio (URL base normalmente terminada en /v1).",
          "Hacer un pentest de una aplicación web en marcha que tengas permiso para probar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y licencia",
        content: [
          "**Según el README, el historial de análisis, los hallazgos y la configuración se quedan en el espacio de trabajo local, y el programa lee el código sin ejecutarlo.** Los extractos necesarios van a tu proveedor, cuyas reglas de conservación se aplican. Las claves de API guardadas quedan en texto plano con acceso solo para ti. La única telemetría es un evento anónimo al instalar y uno por actualización, que se puede desactivar."
        ],
        callouts: [
          {
            type: "note",
            text: "Los hallazgos son revisiones de IA, no prueba de un exploit que funcione. Prueba solo sistemas tuyos o que tengas permiso para probar; probar sin autorización puede ser ilegal. Esto no es asesoramiento legal."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Conectar un modelo local sin llamada a herramientas.",
          "Leer un análisis parcial como código limpio: reanúdalo.",
          "Dar un hallazgo por probado antes de ejecutar la prueba de concepto en un sistema permitido.",
          "Olvidar que las claves API se guardan en texto plano, legibles solo por tu usuario.",
          "Esperar que una suscripción a Codex o Claude Code ejecute pentests."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Strix](/es/power-local-llm/strix-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia clave": "Agentes de línea de comandos que prueban tus propias aplicaciones"
          },
          {
            App: "[PentAGI](/es/power-local-llm/pentagi-review)",
            Plataformas: "Web autoalojada, Docker",
            "Precio / licencia": "Freemium / MIT + EULA",
            "Diferencia clave": "Plataforma web donde agentes ejecutan pentests autorizados en Docker"
          }
        ],
        note: "Comprueba las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo usar Ollama o LM Studio?",
            a: "Según el README, un endpoint personalizado funciona con servidores de modelos en tu equipo como vLLM, Ollama o LM Studio, si el modelo admite llamadas a herramientas."
          },
          {
            q: "¿Ejecuta él mismo la prueba de concepto?",
            a: "En los análisis de código, no. Según el README, no la ejecuta; úsala solo contra una instancia que tengas permiso para probar."
          },
          {
            q: "¿Hace falta una cuenta?",
            a: "No. Existe un inicio de sesión para buzones de prueba, pero está desactivado por defecto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenHack encaja si quieres ayuda de IA para revisar tu propio código y aceptas que parte de él llegue a un proveedor. Si el código no debe salir de tu equipo, apunta a un servidor de modelos local y comprueba que el modelo admite llamadas a herramientas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web](https://openhack.com) — página del producto y precios, leídos el 25 de diciembre de 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — instalación, proveedores, manejo de datos, licencia",
          "[Versión 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — compilaciones y fecha",
          "[Política de privacidad](https://openhack.com/legal/privacy) — prácticas de datos de la empresa",
          "[Términos del servicio](https://openhack.com/legal/terms) — empresa y ley aplicable"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Strix](/es/power-local-llm/strix-review) — agentes de línea de comandos que prueban tus propias aplicaciones.",
          "[PentAGI](/es/power-local-llm/pentagi-review) — plataforma autoalojada para pentests autorizados.",
          "[Directorio de software de IA local](/es/directory)"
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
    title: "Análise do OpenHack: revisão de código com IA e PoC",
    seoTitle: "Análise do OpenHack: revisão de código com IA e PoC",
    intro: "O [OpenHack](https://openhack.com) é um scanner de segurança de código aberto que revisa código-fonte com um modelo de IA e, para aplicações web que você pode testar, roda pentests em ambiente isolado, com um painel no seu computador. Esta análise cobre instalação, configuração de modelos, inclusive servidores locais, fluxo de dados, uso seguro e alternativas.",
    metaDescription: "O OpenHack revisa seu código com IA, contesta cada achado e traz uma prova de conceito. Instalação, modelos locais, dados, limites e alternativas.",
    twitterDescription: "O OpenHack revisa seu código com IA, contesta cada achado e traz uma prova de conceito. Instalação, modelos locais, dados, limites e alternativas.",
    audience: "Desenvolvedores que querem revisar com ajuda de IA o próprio código ou aplicativos web que têm autorização para testar, e podem fornecer um modelo capaz.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack resenha",
    targetKeywords: [
      "openhack",
      "openhack scanner de segurança ia",
      "openhack baixar",
      "openhack ollama",
      "pentest ia código aberto",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O [OpenHack](https://openhack.com) revisa seu código-fonte com um modelo de IA, contesta cada possível achado e anexa uma prova de conceito que você mesmo pode executar.** Ele também faz pentests em aplicações web que você esteja autorizado a testar. O [README](https://github.com/openhackai/OpenHack/blob/main/README.md) diz que a varredura não é inferência offline: os trechos de código necessários vão para o provedor escolhido, que pode ser um servidor local de modelos.",
    quickAnswerTop: {
      pt: {
        question: "O que o OpenHack faz?",
        answer: "Ele analisa seu código com um modelo de IA, contesta cada achado e anexa uma prova de conceito. Também pode testar aplicações web autorizadas; o painel e o histórico ficam no seu computador. Os trechos de código necessários vão para o provedor de IA que você escolher.",
        bullets: [
          "Código aberto com AGPL-3.0.",
          "Roda no macOS, no Linux e no Windows com WSL 2.",
          "Pentests exigem Docker.",
          "Use só em sistemas que você pode testar."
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
        label: "Antes de instalar o OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "O que é o OpenHack?",
        anchor: "what-is-openhack"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalação passo a passo",
        anchor: "setup-steps"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e licença",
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
            text: "O OpenHack é uma ferramenta gratuita e de código aberto que usa um modelo de IA para revisar seu código-fonte e testar aplicativos web que você tem autorização para testar."
          },
          {
            type: "plain-terms",
            text: "Você conecta um modelo, escolhe uma pasta ou um alvo e lê os achados em um painel no navegador ou no terminal."
          }
        ],
        items: [
          "Versão 2.1.1, 18 de dezembro de 2026.",
          "Roda no macOS e no Linux, e no Windows com WSL 2; os downloads nativos para Windows foram adiados.",
          "Provedores: chaves de API, login do Codex ou Claude Code, ou um endpoint personalizado.",
          "O desenvolvedor também vende uma plataforma gerenciada."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, nas políticas e no repositório do fabricante; a PromptQuorum não testou o OpenHack na prática. Use-o só em código e sistemas seus ou que você tenha permissão para testar."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenHack",
        content: "**Confira para onde vai seu código, quais plataformas são cobertas e se você pode testar o alvo.**",
        items: [
          "**Fluxo de dados:** segundo o README, trechos de código e caminhos vão para o provedor de IA remoto escolhido; só um endpoint personalizado pode manter o modelo na sua máquina.",
          "**Modelos:** a varredura exige um modelo com chamada de ferramentas; os pentests rodam com qualquer provedor que o README marque para isso, mas uma assinatura Codex ou Claude Code não consegue executá-los.",
          "**Plataformas:** a v2.1.1 sai para macOS e Linux (glibc) e no Windows roda dentro do WSL 2. Os pentests também precisam de Docker.",
          "**Uso autorizado:** o desenvolvedor diz para testar só sistemas que você está autorizado a testar; cada trabalho registra quem o autorizou.",
          "**Licença:** o código recente é AGPL-3.0-only; a v2.0.0 e anteriores continuam sob MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "O que é o OpenHack?",
        content: [
          "**O OpenHack faz dois trabalhos: varreduras de código-fonte e pentests.** Uma varredura mapeia sua base de código, atribui revisões focadas, questiona cada achado candidato e anexa uma prova de conceito que você mesmo executa. Segundo o README, um pentest testa de fora um aplicativo web em execução dentro de um ambiente isolado do Docker. Achados, notas e configurações ficam em uma pasta de trabalho no seu diretório pessoal.",
          "Segundo os termos, a OpenHack, Inc. é a empresa por trás da plataforma gerenciada. O código está no [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**No macOS, Linux ou WSL 2, um comando de terminal instala o programa.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[openhack.com](https://openhack.com)"
          },
          {
            "Opção": "macOS e Linux",
            "Como obter": "[Script de instalação](https://install.openhack.com): um comando no terminal, sem sudo"
          },
          {
            "Opção": "Download manual",
            "Como obter": "[Arquivos da versão](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) para Apple silicon, Intel, Linux x64 e ARM64"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalar dentro do WSL 2 com o mesmo script; downloads nativos adiados"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "É preciso um terminal e um provedor de IA para escanear. Segundo o README, as versões para macOS são assinadas com Developer ID e notarizadas; os arquivos Linux não suportam Alpine/musl."
      },
      setup: {
        id: "setup-steps",
        title: "Instalação passo a passo",
        numberedItems: [
          {
            title: "Instale",
            whyItMatters: "Execute `curl -fsSL https://install.openhack.com | sh`; instala em ~/.local/bin sem sudo. Inclua a pasta no PATH se o comando não for encontrado."
          },
          {
            title: "Abra o painel",
            whyItMatters: "Execute `openhack` e abra http://127.0.0.1:6969, que escuta só neste computador."
          },
          {
            title: "Conecte um modelo",
            whyItMatters: "Adicione uma chave de API, entre com Codex ou Claude Code ou crie um endpoint próprio para um servidor local."
          },
          {
            title: "Proteja caminhos sensíveis",
            whyItMatters: "Inclua-os no .gitignore ou .openhackignore antes da primeira varredura."
          },
          {
            title: "Faça a varredura",
            whyItMatters: "Escolha uma pasta ou execute `openhack scan` no terminal."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "Requisitos",
        items: [
          "macOS, Linux com glibc (sem Alpine ou musl) ou Windows com WSL 2.",
          "Docker só para pentests: Docker Desktop, OrbStack ou Colima.",
          "Um modelo com chamada de ferramentas; um servidor local precisa de memória ou GPU próprias.",
          "Não há números publicados de RAM ou disco para o próprio OpenHack."
        ]
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        items: [
          "**Varreduras de código-fonte.** Várias revisões focadas, uma etapa de questionamento para cada achado candidato e um resultado julgado.",
          "**Pentests.** Um ambiente isolado do Docker cuja única saída é um proxy limitado aos hosts do escopo; cada achado é reproduzido por um agente separado.",
          "**Provedores.** Chaves de API da OpenAI, Anthropic, Morph, Silk Compute e outros, além de logins do Codex ou Claude Code para varreduras de código.",
          "**Terminal e CI.** `openhack scan` pode terminar com código de falha quando um achado validado atinge a gravidade que você definir.",
          "**Triagem.** Marque achados como abertos, resolvidos ou descartados e mantenha notas entre varreduras."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Varrer um repositório e marcar achados como abertos, resolvidos ou descartados.",
          "Fazer um job de CI falhar em achados graves com `openhack scan --fail-on high`.",
          "Usar um modelo local por um endpoint como Ollama, vLLM ou LM Studio (URL base em geral terminada em /v1).",
          "Fazer pentest de uma aplicação web em execução que você possa testar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e licença",
        content: [
          "**Segundo o README, histórico de varreduras, achados e configuração ficam no espaço de trabalho local, e o programa lê o código sem executá-lo.** Os trechos necessários vão para o seu provedor, cujas regras de retenção valem. As chaves de API salvas ficam em texto simples com acesso só para você. A única telemetria é um evento anônimo na instalação e um por atualização, que pode ser desligado."
        ],
        callouts: [
          {
            type: "note",
            text: "Os achados são revisões de IA, não prova de um exploit funcional. Teste só sistemas seus ou que você está autorizado a testar; testar sem autorização pode ser ilegal. Isto não é aconselhamento jurídico."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Apontar para um modelo local sem chamada de ferramentas.",
          "Ler uma varredura parcial como código limpo: retome-a.",
          "Tratar um achado como provado antes de rodar a prova de conceito em um sistema permitido.",
          "Esquecer que as chaves de API ficam em texto puro, legíveis só pelo seu usuário.",
          "Esperar que uma assinatura Codex ou Claude Code faça pentests."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Strix](/pt/power-local-llm/strix-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Freemium / Apache 2.0",
            "Diferença principal": "Agentes de linha de comando que testam seus próprios aplicativos"
          },
          {
            App: "[PentAGI](/pt/power-local-llm/pentagi-review)",
            Plataformas: "Web auto-hospedada, Docker",
            "Preço / licença": "Freemium / MIT + EULA",
            "Diferença principal": "Plataforma web em que agentes executam pentests autorizados no Docker"
          }
        ],
        note: "Confira as condições atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso usar Ollama ou LM Studio?",
            a: "Segundo o README, um endpoint personalizado funciona com servidores de modelos na sua máquina como vLLM, Ollama ou LM Studio, se o modelo suportar chamada de ferramentas."
          },
          {
            q: "Ele executa a prova de conceito sozinho?",
            a: "Nas varreduras de código, não. Segundo o README, ele não a executa; use-a só contra uma instância que você pode testar."
          },
          {
            q: "É preciso ter conta?",
            a: "Não. Existe um login para caixas de e-mail de teste, mas vem desligado por padrão."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenHack serve se você quer ajuda de IA para revisar o próprio código e aceita que trechos cheguem a um provedor. Se o código nunca pode sair da sua máquina, aponte para um servidor de modelos local e confira se o modelo suporta chamada de ferramentas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site](https://openhack.com) — página do produto e preços, lidos em 25 de dezembro de 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — instalação, provedores, tratamento de dados, licença",
          "[Versão 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — versões e data",
          "[Política de privacidade](https://openhack.com/legal/privacy) — práticas de dados da empresa",
          "[Termos de Serviço](https://openhack.com/legal/terms) — empresa e lei aplicável"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Strix](/pt/power-local-llm/strix-review) — agentes de linha de comando que testam seus próprios aplicativos.",
          "[PentAGI](/pt/power-local-llm/pentagi-review) — plataforma auto-hospedada para pentests autorizados.",
          "[Diretório de software de IA local](/pt/directory)"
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
    title: "OpenHackレビュー：PoC付きのAIコード脆弱性診断",
    seoTitle: "OpenHackレビュー：PoC付きのAIコード脆弱性診断",
    intro: "[OpenHack](https://openhack.com)は、AIモデルでソースコードを調べ、許可されたWebアプリにはサンドボックス内でペンテストを行うオープンソースのセキュリティスキャナーで、ダッシュボードは自分のPCで動きます。このレビューでは、導入、ローカルサーバーを含むモデル設定、データの流れ、安全な使い方、代替を扱います。",
    metaDescription: "OpenHackはAIでコードを調べ、各指摘を再検証してPoCを添えます。導入、ローカルモデルの設定、データの流れ、制限、代替ツールを解説します。",
    twitterDescription: "OpenHackはAIでコードを調べ、各指摘を再検証してPoCを添えます。導入、ローカルモデルの設定、データの流れ、制限、代替ツールを解説します。",
    audience: "自分のコードや、テストを許可されたWebアプリをAIで調べたく、十分な性能のモデルを用意できる開発者。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack 概要",
    targetKeywords: [
      "openhack",
      "openhack aiセキュリティスキャナー",
      "openhack ダウンロード",
      "openhack ollama",
      "ai ペネトレーションテスト オープンソース",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com)はAIモデルでソースコードを調べ、候補となる指摘を一つずつ再検証し、自分で実行できる概念実証（PoC）を添えます。** 許可されたWebアプリのペンテストもできます。[README](https://github.com/openhackai/OpenHack/blob/main/README.md)によると、スキャンはオフライン推論ではなく、必要なソースの抜粋は選んだAIプロバイダーに送られます。ローカルのモデルサーバーも指定できます。",
    quickAnswerTop: {
      ja: {
        question: "OpenHackは何をするツールですか？",
        answer: "AIモデルでソースコードをスキャンし、各指摘を再検証してPoCを添えます。許可されたWebアプリのペンテストもでき、ダッシュボードと履歴は自分のPCに残ります。必要なソースの抜粋は、選んだAIプロバイダーに送られます。",
        bullets: [
          "AGPL-3.0のオープンソース。",
          "macOS、Linux、WSL 2を使うWindowsで動きます。",
          "ペンテストにはDockerが必要。",
          "テストを許可されたシステムにのみ使用。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "OpenHackをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "OpenHackとは",
        anchor: "what-is-openhack"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "導入手順",
        anchor: "setup-steps"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとライセンス",
        anchor: "privacy"
      },
      {
        label: "よくあるつまずき",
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
        label: "まとめ",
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
            text: "OpenHackは、AIモデルでソースコードを調べ、テストを許可されたWebアプリを試験する、無料のオープンソースツールです。"
          },
          {
            type: "plain-terms",
            text: "モデルを接続し、フォルダーか対象を選び、結果をブラウザーのダッシュボードかターミナルで確認します。"
          }
        ],
        items: [
          "バージョン2.1.1、2026年12月18日。",
          "macOSとLinux、またWSL 2を使うWindowsで動きます。Windows向けネイティブ版の配布は延期されています。",
          "プロバイダー：APIキー、CodexまたはClaude Codeのログイン、カスタムエンドポイント。",
          "提供元は管理型プラットフォームも販売しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "本記事はメーカーのサイト、ポリシー、リポジトリに基づいています。PromptQuorumはOpenHackを実機で試していません。自分が所有するか、テストを許可されたコードとシステムにだけ使ってください。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenHackをインストールする前に",
        content: "**コードの送信先、対応プラットフォーム、対象をテストしてよいかを先に確認してください。**",
        items: [
          "**データの流れ：**READMEによると、ソースの抜粋とパスは選んだリモートのAIプロバイダーに送られます。モデルをPC内に置けるのはカスタムエンドポイントだけです。",
          "**必要なモデル：**スキャンにはツール呼び出し対応のモデルが必要です。ペンテストはREADMEが対応と示すプロバイダーで実行できますが、CodexやClaude Codeの契約では実行できません。",
          "**対応環境：**v2.1.1はmacOSとLinux（glibc）向けで、WindowsではWSL 2内で動きます。ペンテストにはDockerも必要です。",
          "**許可された利用：**提供元は、テストを許可されたシステムのみを対象にするよう述べており、各案件には承認者が記録されます。",
          "**ライセンス：**新しいコードはAGPL-3.0-onlyで、v2.0.0以前はMITのままです。"
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "OpenHackとは",
        content: [
          "**OpenHackの役割は、ソースコードのスキャンとペネトレーションテストの2つです。**スキャンはコードベースを把握し、焦点を絞った審査を割り当て、候補の指摘ごとに反証を試み、自分で実行する概念実証を添えます。READMEによると、ペンテストは稼働中のWebアプリを外側からDockerサンドボックス内で試験します。結果、メモ、設定はホームフォルダー内の作業フォルダーに残ります。",
          "利用規約によると、管理型プラットフォームの運営元はOpenHack, Inc.です。コードは[GitHub](https://github.com/openhackai/OpenHack)にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**macOS、Linux、WSL 2ではターミナルのコマンド1つで導入できます。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "ウェブサイト",
            "入手先": "[openhack.com](https://openhack.com)"
          },
          {
            "方法": "macOSとLinux",
            "入手先": "[インストールスクリプト](https://install.openhack.com)：ターミナルで1コマンド、sudo不要"
          },
          {
            "方法": "手動ダウンロード",
            "入手先": "[リリースアーカイブ](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1)：Apple silicon、Intel、Linux x64、ARM64"
          },
          {
            "方法": "Windows",
            "入手先": "同じスクリプトでWSL 2内に導入。ネイティブ版は延期"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "ターミナルと、スキャン用のAIプロバイダーが必要です。READMEによると、macOS版はDeveloper ID署名とApple公証済みで、LinuxアーカイブはAlpine/muslに非対応です。"
      },
      setup: {
        id: "setup-steps",
        title: "導入手順",
        numberedItems: [
          {
            title: "インストールする",
            whyItMatters: "`curl -fsSL https://install.openhack.com | sh` を実行すると、sudoなしで ~/.local/bin に入ります。コマンドが見つからなければPATHに追加します。"
          },
          {
            title: "ダッシュボードを開く",
            whyItMatters: "`openhack` を実行し、このPCからのみ接続できる http://127.0.0.1:6969 を開きます。"
          },
          {
            title: "モデルを接続する",
            whyItMatters: "APIキーを登録するか、CodexやClaude Codeでサインインするか、ローカルサーバー用のカスタムエンドポイントを追加します。"
          },
          {
            title: "機密パスを除外する",
            whyItMatters: "初回スキャン前に .gitignore か .openhackignore に追加します。"
          },
          {
            title: "スキャンする",
            whyItMatters: "フォルダーを選ぶか、ターミナルで `openhack scan` を実行します。"
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "必要な環境",
        items: [
          "macOS、glibc系のLinux（Alpineやmuslは非対応）、またはWSL 2を使うWindows。",
          "Dockerはペンテストのみ必要：Docker Desktop、OrbStack、Colima。",
          "ツール呼び出しに対応したモデル。ローカルサーバーには別途メモリかGPUが必要です。",
          "OpenHack本体のRAMやディスクの数値は公開されていません。"
        ]
      },
      features: {
        id: "key-features",
        title: "できること",
        items: [
          "**ソースコードのスキャン。**焦点を絞った複数の審査、候補の指摘ごとの反証ステップ、判定された結果。",
          "**ペンテスト。**出口が対象範囲のホストだけを許すプロキシのみのDockerサンドボックス。指摘は別のエージェントが再現します。",
          "**プロバイダー。**OpenAI、Anthropic、Morph、Silk Computeなどのキーと、ソーススキャン用のCodexまたはClaude Codeのログイン。",
          "**ターミナルとCI。**`openhack scan`は、確認済みの指摘が設定した重大度に達すると失敗コードで終了できます。",
          "**トリアージ。**指摘を未対応・解決済み・却下に分け、スキャンをまたいでメモを保持します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "リポジトリをスキャンし、指摘を未対応・解決済み・却下に分類する。",
          "`openhack scan --fail-on high` で重大な指摘があるCIジョブを失敗させる。",
          "Ollama、vLLM、LM Studioなどのエンドポイント（ベースURLは通常/v1で終わる）でローカルモデルを使う。",
          "テストを許可された稼働中のWebアプリにペンテストを行う。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとライセンス",
        content: [
          "**READMEによると、スキャン履歴、指摘、設定はローカルの作業フォルダーに残り、プログラムはコードを読むだけで実行しません。**必要な抜粋は選んだプロバイダーに送られ、そのプロバイダーの保持ルールが適用されます。保存したAPIキーは本人のみアクセス可の平文で保存されます。テレメトリーはインストール時と更新時の匿名イベントのみで、オフにできます。"
        ],
        callouts: [
          {
            type: "note",
            text: "指摘はAIによる審査であり、実際に動くエクスプロイトの証明ではありません。自分が所有するか、テストを許可されたシステムにのみ使ってください。無許可のテストは違法になり得ます。法的助言ではありません。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "ツール呼び出しに対応しないローカルモデルを指定する。",
          "部分的なスキャン結果を「問題なし」と読む：再開してください。",
          "許可されたシステムでPoCを実行する前に、指摘を確定とみなす。",
          "APIキーが平文で保存される（読めるのは自分のユーザーだけ）ことを忘れる。",
          "CodexやClaude Codeの契約でペンテストできると思い込む。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Strix](/ja/power-local-llm/strix-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格 / ライセンス": "フリーミアム / Apache 2.0",
            "主な違い": "自分のアプリを試験するコマンドラインのエージェント"
          },
          {
            "アプリ": "[PentAGI](/ja/power-local-llm/pentagi-review)",
            "対応OS": "セルフホストWeb、Docker",
            "価格 / ライセンス": "フリーミアム / MIT + EULA",
            "主な違い": "エージェントが許可済みのペンテストをDockerで実行するWebプラットフォーム"
          }
        ],
        note: "各プロジェクトの最新の条件を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OllamaやLM Studioは使えますか？",
            a: "READMEによると、カスタムエンドポイントでvLLM、Ollama、LM Studioなど自分のPC上のモデルサーバーを使えます。ただしモデルがツール呼び出しに対応している必要があります。"
          },
          {
            q: "概念実証は自動で実行されますか？",
            a: "ソースコードのスキャンでは実行されません。READMEによると実行せず、テストを許可されたインスタンスにのみ使うよう求めています。"
          },
          {
            q: "アカウントは必要ですか？",
            a: "いいえ。テスト用受信箱のためのサインインはありますが、初期設定ではオフです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "自分のコードのレビューにAIの助けが欲しく、抜粋がプロバイダーに送られても構わない開発者に向いています。コードをPCの外に出したくない場合は、ローカルのモデルサーバーを指定し、モデルがツール呼び出しに対応しているか確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[ウェブサイト](https://openhack.com) — 製品ページと料金、2026年12月25日に確認",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — インストール、プロバイダー、データの扱い、ライセンス",
          "[バージョン2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — ビルドと日付",
          "[プライバシーポリシー](https://openhack.com/legal/privacy) — 運営会社のデータの扱い",
          "[利用規約](https://openhack.com/legal/terms) — 運営会社と準拠法"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Strix](/ja/power-local-llm/strix-review) — 自分のアプリを試験するコマンドラインのエージェント。",
          "[PentAGI](/ja/power-local-llm/pentagi-review) — 許可済みペンテスト向けのセルフホスト基盤。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory)"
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
    title: "OpenHack 评测：带 PoC 的 AI 代码安全扫描",
    seoTitle: "OpenHack 评测：带 PoC 的 AI 代码安全扫描",
    intro: "[OpenHack](https://openhack.com) 是开源安全扫描器，用 AI 模型审查源代码，并可对你有权测试的 Web 应用在沙箱中做渗透测试，仪表盘运行在你的电脑上。本文涵盖安装、模型配置（含本地服务器）、数据流向、安全使用和替代工具。",
    metaDescription: "OpenHack 用 AI 审查代码，复核每条发现并附上概念验证。本文介绍安装步骤、本地模型配置、数据流向、使用限制、授权测试要求和同类替代工具。",
    twitterDescription: "OpenHack 用 AI 审查代码，复核每条发现并附上概念验证。本文介绍安装步骤、本地模型配置、数据流向、使用限制、授权测试要求和同类替代工具。",
    audience: "想用 AI 审查自己的代码或有权测试的 Web 应用，并能提供够强模型的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack 评测",
    targetKeywords: [
      "openhack",
      "openhack ai 安全扫描器",
      "openhack 下载",
      "openhack ollama",
      "ai 渗透测试 开源",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com) 用 AI 模型审查你的源代码，对每条疑似漏洞再次质疑核验，并附上你可以自行运行的概念验证（PoC）。** 它还能对你获授权测试的 Web 应用做渗透测试。[README](https://github.com/openhackai/OpenHack/blob/main/README.md) 称扫描并非离线推理：所需代码片段会发给你选择的 AI 提供商，也可以是本地模型服务器。",
    quickAnswerTop: {
      zh: {
        question: "OpenHack 能做什么？",
        answer: "它用 AI 模型扫描源代码，复核每条发现并附上概念验证；还能对获授权的 Web 应用做渗透测试，仪表盘和历史记录留在你的电脑上。所需的代码片段会发送给你选择的 AI 提供商。",
        bullets: [
          "AGPL-3.0 开源。",
          "支持 macOS、Linux，以及通过 WSL 2 的 Windows。",
          "渗透测试需要 Docker。",
          "只用于你有权测试的系统。"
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
        label: "安装 OpenHack 之前",
        anchor: "before-you-install"
      },
      {
        label: "OpenHack 是什么？",
        anchor: "what-is-openhack"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装步骤",
        anchor: "setup-steps"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据去向与许可",
        anchor: "privacy"
      },
      {
        label: "常见误区",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具与替代方案",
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
            text: "OpenHack 是一款免费开源工具，用 AI 模型审查你的源代码，并测试你有权测试的 Web 应用。"
          },
          {
            type: "plain-terms",
            text: "你连接一个模型，选择文件夹或目标，在浏览器仪表盘或终端里查看发现。"
          }
        ],
        items: [
          "版本 2.1.1，2026 年 12 月 18 日。",
          "支持 macOS 和 Linux，Windows 通过 WSL 2 运行；原生 Windows 下载已推迟。",
          "提供商：API 密钥、Codex 或 Claude Code 登录，或自定义端点。",
          "开发方还销售托管平台。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据开发商的网站、政策和代码仓库撰写；PromptQuorum 未实际试用 OpenHack。仅可用于你拥有或获准测试的代码和系统。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OpenHack 之前",
        content: "**请先确认代码会发往哪里、支持哪些平台，以及你是否有权测试目标。**",
        items: [
          "**数据去向：**据 README，源码片段和路径会发给你选择的远程 AI 提供商；只有自定义端点才能把模型留在本机。",
          "**模型要求：**扫描需要支持工具调用的模型；渗透测试可用 README 标记为支持的任何提供商，但 Codex 或 Claude Code 订阅无法运行渗透测试。",
          "**平台：**v2.1.1 提供 macOS 和 Linux（glibc）版本，Windows 上在 WSL 2 内运行。渗透测试还需要 Docker。",
          "**授权使用：**开发方说明只应测试你有权测试的系统，每次任务都会记录授权人。",
          "**许可：**较新的代码为 AGPL-3.0-only；v2.0.0 及更早版本仍为 MIT。"
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "OpenHack 是什么？",
        content: [
          "**OpenHack 做两件事：源码扫描和渗透测试。**扫描会梳理代码库、分派有针对性的审查、对每个候选发现进行质疑，并附上你自己运行的概念验证。据 README，渗透测试在 Docker 沙箱中从外部测试运行中的 Web 应用。结果、笔记和设置保存在你主目录下的工作文件夹中。",
          "据其服务条款，托管平台背后的公司是 OpenHack, Inc.。代码在 [GitHub](https://github.com/openhackai/OpenHack)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**在 macOS、Linux 或 WSL 2 上，一条终端命令即可安装。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "官网",
            "获取途径": "[openhack.com](https://openhack.com)"
          },
          {
            "方式": "macOS 和 Linux",
            "获取途径": "[安装脚本](https://install.openhack.com)：终端一条命令，无需 sudo"
          },
          {
            "方式": "手动下载",
            "获取途径": "[发布压缩包](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1)：Apple 芯片、Intel、Linux x64 和 ARM64"
          },
          {
            "方式": "Windows",
            "获取途径": "在 WSL 2 内用同一脚本安装；原生下载已推迟"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "需要终端，扫描还需要一个 AI 提供商。据 README，macOS 版本经 Developer ID 签名并通过 Apple 公证；Linux 压缩包不支持 Alpine/musl。"
      },
      setup: {
        id: "setup-steps",
        title: "安装步骤",
        numberedItems: [
          {
            title: "安装",
            whyItMatters: "运行 `curl -fsSL https://install.openhack.com | sh`，无需 sudo，安装到 ~/.local/bin；找不到命令时把该目录加入 PATH。"
          },
          {
            title: "打开仪表盘",
            whyItMatters: "运行 `openhack`，打开只在本机监听的 http://127.0.0.1:6969。"
          },
          {
            title: "连接模型",
            whyItMatters: "添加 API 密钥、用 Codex 或 Claude Code 登录，或为本地服务器添加自定义端点。"
          },
          {
            title: "保护敏感路径",
            whyItMatters: "首次扫描前把它们写入 .gitignore 或 .openhackignore。"
          },
          {
            title: "开始扫描",
            whyItMatters: "选择文件夹，或在终端运行 `openhack scan`。"
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "运行要求",
        items: [
          "macOS、glibc 的 Linux（不支持 Alpine 或 musl），或使用 WSL 2 的 Windows。",
          "仅渗透测试需要 Docker：Docker Desktop、OrbStack 或 Colima。",
          "支持工具调用的模型；本地服务器还需自己的内存或 GPU。",
          "OpenHack 本身没有公布内存或磁盘数值。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**源码扫描。**多个有针对性的审查、对每个候选发现的质疑步骤，以及经裁定的结果。",
          "**渗透测试。**Docker 沙箱的唯一出口是只允许范围内主机的代理；每个发现由另一个智能体复现。",
          "**提供商。**OpenAI、Anthropic、Morph、Silk Compute 等的 API 密钥，以及用于源码扫描的 Codex 或 Claude Code 登录。",
          "**终端与 CI。**当已验证的发现达到你设定的严重级别时，`openhack scan` 可以返回失败退出码。",
          "**分类处理。**把发现标为未处理、已解决或已忽略，并在多次扫描间保留笔记。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "扫描代码仓库，把发现标记为未处理、已解决或已忽略。",
          "用 `openhack scan --fail-on high` 让出现严重问题的 CI 任务失败。",
          "通过 Ollama、vLLM、LM Studio 等自定义端点使用本地模型（基础地址通常以 /v1 结尾）。",
          "对你获授权测试的在线 Web 应用做渗透测试。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据去向与许可",
        content: [
          "**据 README，扫描历史、发现和配置保存在本地工作区，程序只读取代码而不执行。**所需源码片段会发给你的提供商，适用其数据保留规则。保存的 API 密钥以明文存放，仅你本人可访问。唯一的遥测是安装时和每次更新时各一次匿名事件，可关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "发现是 AI 审查结果，不是可用漏洞利用的证明。只测试你拥有或有权测试的系统；未经授权的测试可能违法。本文不构成法律意见。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见误区",
        items: [
          "接入不支持工具调用的本地模型。",
          "把部分扫描当作代码无问题：应继续完成扫描。",
          "在获准的系统上运行概念验证之前就认定问题属实。",
          "忘记 API 密钥以明文保存（仅你的用户可读）。",
          "以为 Codex 或 Claude Code 订阅能运行渗透测试。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Strix](/zh/power-local-llm/strix-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费增值 / Apache 2.0",
            "主要区别": "测试你自己应用的命令行智能体"
          },
          {
            "应用": "[PentAGI](/zh/power-local-llm/pentagi-review)",
            "平台": "自托管网页、Docker",
            "价格 / 许可": "免费增值 / MIT + EULA",
            "主要区别": "智能体在 Docker 中执行授权渗透测试的网页平台"
          }
        ],
        note: "请查看各项目的最新条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能用 Ollama 或 LM Studio 吗？",
            a: "据 README，自定义端点可用于本机的 vLLM、Ollama 或 LM Studio 等模型服务器，前提是模型支持工具调用。"
          },
          {
            q: "它会自己运行概念验证吗？",
            a: "源码扫描不会。据 README，它不运行概念验证；只应对你有权测试的实例使用。"
          },
          {
            q: "需要账户吗？",
            a: "不需要。有一个用于测试邮箱的登录功能，但默认关闭。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想让 AI 帮忙审查自己的代码，并能接受片段发给提供商，OpenHack 值得一试。若代码绝不能离开本机，请指向本地模型服务器，并确认模型支持工具调用。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[官网](https://openhack.com) — 产品页和价格，2026 年 12 月 25 日阅读",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — 安装、提供商、数据处理、许可",
          "[2.1.1 版本](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — 构建与日期",
          "[隐私政策](https://openhack.com/legal/privacy) — 公司的数据做法",
          "[服务条款](https://openhack.com/legal/terms) — 公司与适用法律"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Strix](/zh/power-local-llm/strix-review) — 测试你自己应用的命令行智能体。",
          "[PentAGI](/zh/power-local-llm/pentagi-review) — 用于授权渗透测试的自托管平台。",
          "[本地 AI 软件目录](/zh/directory)"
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
    title: "مراجعة OpenHack: فحص أمني للشيفرة بالذكاء الاصطناعي",
    seoTitle: "مراجعة OpenHack: فحص أمني للشيفرة بالذكاء الاصطناعي",
    intro: "[OpenHack](https://openhack.com) ماسح أمني مفتوح المصدر يفحص الشيفرة بنموذج ذكاء اصطناعي، ويجري لتطبيقات الويب المصرّح لك باختبارها اختبارات اختراق في بيئة معزولة، مع لوحة تحكم على حاسوبك. تتناول هذه المراجعة التثبيت وإعداد النماذج، ومنها الخوادم المحلية، وتدفق البيانات والاستخدام الآمن والبدائل.",
    metaDescription: "يفحص OpenHack شيفرتك بالذكاء الاصطناعي ويتحدى كل نتيجة ويرفق إثبات مفهوم. التثبيت والنماذج المحلية وتدفق البيانات والقيود والبدائل في هذه المراجعة.",
    twitterDescription: "يفحص OpenHack شيفرتك بالذكاء الاصطناعي ويتحدى كل نتيجة ويرفق إثبات مفهوم. التثبيت والنماذج المحلية وتدفق البيانات والقيود والبدائل في هذه المراجعة.",
    audience: "المطورون الذين يريدون مراجعة شيفرتهم أو تطبيقات ويب مصرّح لهم باختبارها بمساعدة الذكاء الاصطناعي، ويستطيعون توفير نموذج قادر.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة OpenHack",
    targetKeywords: [
      "openhack",
      "openhack ماسح أمني بالذكاء الاصطناعي",
      "تنزيل openhack",
      "openhack ollama",
      "اختبار اختراق بالذكاء الاصطناعي مفتوح المصدر",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يفحص [OpenHack](https://openhack.com) شيفرتك المصدرية بنموذج ذكاء اصطناعي، ويتحدى كل نتيجة محتملة، ويرفق إثبات مفهوم يمكنك تشغيله بنفسك.** كما يختبر اختراق تطبيقات الويب التي لديك إذن باختبارها. ويقول [README](https://github.com/openhackai/OpenHack/blob/main/README.md) إن الفحص ليس استدلالًا دون إنترنت: تُرسل مقتطفات الشيفرة اللازمة إلى المزوّد الذي تختاره، ويمكن أن يكون خادم نماذج محليًا.",
    quickAnswerTop: {
      ar: {
        question: "ماذا يفعل OpenHack؟",
        answer: "يفحص شيفرتك بنموذج ذكاء اصطناعي ويتحدى كل نتيجة ويرفق إثبات مفهوم. ويمكنه أيضًا اختبار تطبيقات الويب المصرّح بها، وتبقى اللوحة والسجل على حاسوبك. أما مقتطفات الشيفرة اللازمة فتُرسل إلى مزوّد الذكاء الاصطناعي الذي تختاره.",
        bullets: [
          "مفتوح المصدر بترخيص AGPL-3.0.",
          "يعمل على macOS وLinux وWindows عبر WSL 2.",
          "اختبارات الاختراق تتطلب Docker.",
          "يُستخدم فقط على أنظمة يحق لك اختبارها."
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
        label: "قبل تثبيت OpenHack",
        anchor: "before-you-install"
      },
      {
        label: "ما هو OpenHack؟",
        anchor: "what-is-openhack"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup-steps"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والترخيص",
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
            text: "OpenHack أداة مجانية ومفتوحة المصدر تستخدم نموذج ذكاء اصطناعي لمراجعة شيفرتك المصدرية واختبار تطبيقات ويب مصرّح لك باختبارها."
          },
          {
            type: "plain-terms",
            text: "تربط نموذجاً، وتختار مجلداً أو هدفاً، وتقرأ النتائج في لوحة بالمتصفح أو في الطرفية."
          }
        ],
        items: [
          "الإصدار 2.1.1 بتاريخ 18 ديسمبر 2026.",
          "يعمل على macOS وLinux، وعلى Windows عبر WSL 2؛ وتنزيلات Windows الأصلية مؤجّلة.",
          "المزوّدون: مفاتيح API أو تسجيل دخول Codex أو Claude Code أو نقطة نهاية مخصصة.",
          "يبيع المطوّر أيضاً منصة مُدارة."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى موقع المطوّر وسياساته ومستودعه؛ ولم تجرّب PromptQuorum أداة OpenHack عمليًا. استخدمها فقط على شيفرة وأنظمة تملكها أو مصرّح لك باختبارها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenHack",
        content: "**تحقق أين تذهب شيفرتك، وما المنصات المدعومة، وهل يحق لك اختبار الهدف.**",
        items: [
          "**تدفق البيانات:** بحسب README تذهب المقتطفات المصدرية والمسارات إلى مزوّد الذكاء الاصطناعي البعيد الذي تختاره؛ ولا تُبقي النموذج على جهازك إلا نقطة نهاية مخصصة.",
          "**متطلبات النموذج:** يحتاج الفحص إلى نموذج يدعم استدعاء الأدوات؛ وتعمل اختبارات الاختراق مع أي مزوّد يشير README إلى دعمه لها، أما اشتراك Codex أو Claude Code فلا يستطيع تشغيلها.",
          "**المنصات:** يصدر v2.1.1 لـ macOS وLinux (‏glibc) ويعمل على Windows داخل WSL 2. وتحتاج اختبارات الاختراق إلى Docker أيضًا.",
          "**الاستخدام المصرّح به:** يقول المطوّر أن تختبر فقط أنظمة يحق لك اختبارها، وتسجّل كل مهمة من أذن بها.",
          "**الترخيص:** الشيفرة الأحدث بترخيص AGPL-3.0-only؛ أما v2.0.0 وما قبله فيبقى بترخيص MIT."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "ما هو OpenHack؟",
        content: [
          "**يؤدي OpenHack مهمتين: فحص الشيفرة المصدرية واختبارات الاختراق.** يرسم الفحص خريطة قاعدة الشيفرة، ويوزّع مراجعات مركّزة، ويتحدى كل نتيجة مرشحة، ويرفق إثبات مفهوم تشغّله بنفسك. وبحسب README يختبر اختبار الاختراق تطبيق ويب قيد التشغيل من الخارج داخل بيئة Docker معزولة. وتبقى النتائج والملاحظات والإعدادات في مجلد عمل ضمن مجلدك الشخصي.",
          "بحسب شروط الخدمة فإن شركة OpenHack, Inc. هي الجهة وراء المنصة المُدارة. الشيفرة على [GitHub](https://github.com/openhackai/OpenHack)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**على macOS أو Linux أو WSL 2 يثبّته أمر واحد في الطرفية.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[openhack.com](https://openhack.com)"
          },
          {
            "الخيار": "macOS وLinux",
            "طريقة الحصول": "[سكربت التثبيت](https://install.openhack.com): أمر واحد في الطرفية دون sudo"
          },
          {
            "الخيار": "تنزيل يدوي",
            "طريقة الحصول": "[أرشيفات الإصدار](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) لشريحة Apple وIntel وLinux x64 وARM64"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "ثبّته داخل WSL 2 بالسكربت نفسه؛ التنزيلات الأصلية مؤجّلة"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "تحتاج إلى طرفية وإلى مزوّد ذكاء اصطناعي للفحص. بحسب README فإن إصدارات macOS موقّعة بـ Developer ID ومعتمدة من Apple؛ وأرشيفات Linux لا تدعم Alpine/musl."
      },
      setup: {
        id: "setup-steps",
        title: "خطوات الإعداد",
        numberedItems: [
          {
            title: "ثبّت",
            whyItMatters: "نفّذ `curl -fsSL https://install.openhack.com | sh`؛ يثبَّت في ~/.local/bin دون sudo. أضف المجلد إلى PATH إن لم يُعثر على الأمر."
          },
          {
            title: "افتح اللوحة",
            whyItMatters: "نفّذ `openhack` وافتح http://127.0.0.1:6969 الذي يستمع على هذا الجهاز فقط."
          },
          {
            title: "اربط نموذجًا",
            whyItMatters: "أضف مفتاح API أو سجّل الدخول بـ Codex أو Claude Code أو أضف نقطة وصول مخصصة لخادم محلي."
          },
          {
            title: "احمِ المسارات الحساسة",
            whyItMatters: "أضفها إلى .gitignore أو .openhackignore قبل أول فحص."
          },
          {
            title: "افحص",
            whyItMatters: "اختر مجلدًا أو نفّذ `openhack scan` في الطرفية."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "المتطلبات",
        items: [
          "‏macOS أو Linux مع glibc (لا Alpine ولا musl) أو Windows مع WSL 2.",
          "‏Docker لاختبارات الاختراق فقط: Docker Desktop أو OrbStack أو Colima.",
          "نموذج يدعم استدعاء الأدوات؛ ويحتاج الخادم المحلي إلى ذاكرة أو GPU خاصة به.",
          "لا تُنشر أرقام للذاكرة أو القرص لـ OpenHack نفسه."
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        items: [
          "**فحص الشيفرة المصدرية.** عدة مراجعات مركّزة، وخطوة تحدٍّ لكل نتيجة مرشحة، ونتيجة محكّمة.",
          "**اختبارات الاختراق.** بيئة Docker معزولة مخرجها الوحيد وكيل يقتصر على المضيفين ضمن النطاق؛ ويعيد وكيل منفصل إنتاج كل نتيجة.",
          "**المزوّدون.** مفاتيح API لـ OpenAI وAnthropic وMorph وSilk Compute وغيرها، إضافة إلى تسجيل دخول Codex أو Claude Code لفحص الشيفرة.",
          "**الطرفية وCI.** يمكن أن ينتهي `openhack scan` برمز فشل عندما تبلغ نتيجة مؤكدة درجة الخطورة التي تحددها.",
          "**الفرز.** صنّف النتائج مفتوحة أو محلولة أو مرفوضة واحتفظ بالملاحظات عبر الفحوص."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "فحص مستودع وتصنيف النتائج إلى مفتوحة أو محلولة أو مرفوضة.",
          "إفشال مهمة CI عند نتيجة خطيرة عبر `openhack scan --fail-on high`.",
          "استخدام نموذج محلي عبر نقطة وصول مثل Ollama أو vLLM أو LM Studio (عنوان أساسي ينتهي عادةً بـ /v1).",
          "اختبار اختراق تطبيق ويب عامل لديك إذن باختباره."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والترخيص",
        content: [
          "**يقول README إن سجل الفحوص والنتائج والإعدادات تبقى في مساحة العمل المحلية، وإن البرنامج يقرأ الشيفرة دون تنفيذها.** أما المقتطفات اللازمة فتذهب إلى مزوّدك وتسري قواعد الاحتفاظ لديه. وتُخزَّن مفاتيح API المحفوظة نصاً عادياً بصلاحية لك وحدك. والقياس عن بُعد الوحيد حدث مجهول عند التثبيت وآخر عند كل تحديث، ويمكن إيقافه."
        ],
        callouts: [
          {
            type: "note",
            text: "النتائج مراجعات بالذكاء الاصطناعي وليست إثباتاً لاستغلال يعمل. اختبر فقط أنظمة تملكها أو يحق لك اختبارها؛ فالاختبار دون إذن قد يكون مخالفاً للقانون. وهذا ليس استشارة قانونية."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "ربط نموذج محلي لا يدعم استدعاء الأدوات.",
          "قراءة فحص جزئي على أنه شيفرة سليمة: استأنف الفحص.",
          "اعتبار النتيجة مثبتة قبل تشغيل إثبات المفهوم على نظام مصرّح به.",
          "نسيان أن مفاتيح API تُخزَّن نصًا صريحًا يقرؤه مستخدمك وحده.",
          "توقع أن يشغّل اشتراك Codex أو Claude Code اختبارات الاختراق."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Strix](/ar/power-local-llm/strix-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني جزئياً / Apache 2.0",
            "الفرق الرئيسي": "وكلاء بسطر الأوامر يختبرون تطبيقاتك الخاصة"
          },
          {
            "التطبيق": "[PentAGI](/ar/power-local-llm/pentagi-review)",
            "المنصات": "ويب مستضاف ذاتياً، Docker",
            "السعر / الترخيص": "مجاني جزئياً / MIT + EULA",
            "الفرق الرئيسي": "منصة ويب ينفذ فيها وكلاء اختبارات اختراق مصرّحاً بها داخل Docker"
          }
        ],
        note: "تحقق من الشروط الحالية لكل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أستطيع استخدام Ollama أو LM Studio؟",
            a: "بحسب README تعمل نقطة نهاية مخصصة مع خوادم نماذج على جهازك مثل vLLM وOllama وLM Studio، إذا كان النموذج يدعم استدعاء الأدوات."
          },
          {
            q: "هل ينفذ إثبات المفهوم بنفسه؟",
            a: "في فحص الشيفرة لا. بحسب README لا ينفذه؛ فاستخدمه فقط ضد نسخة يحق لك اختبارها."
          },
          {
            q: "هل يلزم حساب؟",
            a: "لا. يوجد تسجيل دخول لصناديق بريد الاختبار لكنه معطّل افتراضياً."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب OpenHack المطورين الذين يريدون مساعدة الذكاء الاصطناعي في مراجعة شيفرتهم ويقبلون ذهاب مقتطفات منها إلى مزوّد. وإن كان يجب ألا تغادر الشيفرة جهازك فوجّهه إلى خادم نماذج محلي وتأكد من أن النموذج يدعم استدعاء الأدوات."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع](https://openhack.com) — صفحة المنتج والأسعار، قُرئت في 25 ديسمبر 2026",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — التثبيت والمزوّدون ومعالجة البيانات والترخيص",
          "[الإصدار 2.1.1](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — الإصدارات والتاريخ",
          "[سياسة الخصوصية](https://openhack.com/legal/privacy) — ممارسات الشركة في البيانات",
          "[شروط الخدمة](https://openhack.com/legal/terms) — الشركة والقانون الواجب التطبيق"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Strix](/ar/power-local-llm/strix-review) — وكلاء بسطر الأوامر يختبرون تطبيقاتك الخاصة.",
          "[PentAGI](/ar/power-local-llm/pentagi-review) — منصة مستضافة ذاتياً لاختبارات اختراق مصرّح بها.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    title: "OpenHack 리뷰: PoC까지 주는 AI 코드 보안 스캔",
    seoTitle: "OpenHack 리뷰: PoC까지 주는 AI 코드 보안 스캔",
    intro: "[OpenHack](https://openhack.com)은 AI 모델로 소스 코드를 검토하고, 테스트 권한이 있는 웹 앱은 샌드박스에서 모의 침투 테스트를 하는 오픈소스 보안 스캐너이며, 대시보드는 내 컴퓨터에서 실행됩니다. 이 리뷰는 설치, 로컬 서버를 포함한 모델 설정, 데이터 흐름, 안전한 사용, 대안을 다룹니다.",
    metaDescription: "OpenHack은 AI로 코드를 검토하고 각 발견을 다시 따진 뒤 개념 증명을 붙입니다. 설치, 로컬 모델 설정, 데이터 흐름, 제한, 대안을 정리했습니다.",
    twitterDescription: "OpenHack은 AI로 코드를 검토하고 각 발견을 다시 따진 뒤 개념 증명을 붙입니다. 설치, 로컬 모델 설정, 데이터 흐름, 제한, 대안을 정리했습니다.",
    audience: "자신의 코드나 테스트 권한이 있는 웹 앱을 AI로 검토하고 싶고, 성능이 충분한 모델을 마련할 수 있는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenHack 리뷰",
    targetKeywords: [
      "openhack",
      "openhack ai 보안 스캐너",
      "openhack 다운로드",
      "openhack ollama",
      "ai 모의해킹 오픈소스",
      "openhack github"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[OpenHack](https://openhack.com)은 AI 모델로 소스 코드를 검토하고, 후보 발견을 하나씩 다시 따져 본 뒤, 직접 실행할 수 있는 개념 증명(PoC)을 붙여 줍니다.** 테스트 권한이 있는 웹 앱의 모의 침투 테스트도 합니다. [README](https://github.com/openhackai/OpenHack/blob/main/README.md)에 따르면 스캔은 오프라인 추론이 아니며, 필요한 소스 발췌는 선택한 AI 제공업체로 전송되는데 로컬 모델 서버를 지정할 수도 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "OpenHack은 무엇을 하나요?",
        answer: "AI 모델로 소스 코드를 스캔하고 각 발견을 다시 검증해 개념 증명을 붙입니다. 권한이 있는 웹 앱의 침투 테스트도 할 수 있으며 대시보드와 기록은 내 컴퓨터에 남습니다. 필요한 소스 발췌는 선택한 AI 제공업체로 전송됩니다.",
        bullets: [
          "AGPL-3.0 오픈소스입니다.",
          "macOS, Linux, WSL 2를 쓰는 Windows에서 실행됩니다.",
          "모의 침투 테스트에는 Docker가 필요합니다.",
          "테스트 권한이 있는 시스템에만 사용하세요."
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
        label: "OpenHack 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "OpenHack이란?",
        anchor: "what-is-openhack"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설치 단계",
        anchor: "setup-steps"
      },
      {
        label: "필요 환경",
        anchor: "requirements"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 라이선스",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "OpenHack은 AI 모델로 소스 코드를 검토하고 테스트 권한이 있는 웹 앱을 점검하는 무료 오픈소스 도구입니다."
          },
          {
            type: "plain-terms",
            text: "모델을 연결하고 폴더나 대상을 고른 뒤, 브라우저 대시보드나 터미널에서 결과를 확인합니다."
          }
        ],
        items: [
          "버전 2.1.1, 2026년 12월 18일.",
          "macOS와 Linux, 그리고 WSL 2를 쓰는 Windows에서 실행됩니다. Windows용 네이티브 다운로드는 연기되었습니다.",
          "제공업체: API 키, Codex 또는 Claude Code 로그인, 사용자 지정 엔드포인트.",
          "개발사는 관리형 플랫폼도 판매합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 글은 제작사 웹사이트, 정책, 저장소를 바탕으로 합니다. PromptQuorum은 OpenHack을 직접 사용해 보지 않았습니다. 본인 소유이거나 테스트 허가를 받은 코드와 시스템에만 사용하세요."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenHack 설치 전에 확인할 것",
        content: "**코드가 어디로 가는지, 어떤 플랫폼을 지원하는지, 대상을 테스트해도 되는지 먼저 확인하세요.**",
        items: [
          "**데이터 흐름:** README에 따르면 소스 발췌와 경로는 선택한 원격 AI 제공업체로 전송되며, 모델을 내 PC에 두려면 사용자 지정 엔드포인트를 써야 합니다.",
          "**모델 요구 사항:** 스캔에는 도구 호출을 지원하는 모델이 필요합니다. 침투 테스트는 README가 지원한다고 표시한 제공업체로 실행할 수 있지만 Codex나 Claude Code 구독으로는 실행할 수 없습니다.",
          "**플랫폼:** v2.1.1은 macOS와 Linux(glibc)용이며 Windows에서는 WSL 2 안에서 실행됩니다. 침투 테스트에는 Docker도 필요합니다.",
          "**허가된 사용:** 개발사는 테스트 권한이 있는 시스템만 대상으로 하라고 밝히며, 각 작업에는 승인자가 기록됩니다.",
          "**라이선스:** 최신 코드는 AGPL-3.0-only이고 v2.0.0 이전은 MIT로 유지됩니다."
        ]
      },
      overview: {
        id: "what-is-openhack",
        title: "OpenHack이란?",
        content: [
          "**OpenHack은 소스 코드 스캔과 모의 침투 테스트, 두 가지 일을 합니다.** 스캔은 코드베이스를 파악하고, 초점을 맞춘 검토를 배정하고, 후보 결과마다 반박을 시도하며, 직접 실행하는 개념 증명을 덧붙입니다. README에 따르면 모의 침투 테스트는 실행 중인 웹 앱을 Docker 샌드박스에서 외부 시점으로 점검합니다. 결과, 메모, 설정은 홈 폴더 아래 작업 폴더에 남습니다.",
          "이용약관에 따르면 관리형 플랫폼 뒤의 회사는 OpenHack, Inc.입니다. 코드는 [GitHub](https://github.com/openhackai/OpenHack)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**macOS, Linux 또는 WSL 2에서는 터미널 명령 하나로 설치합니다.**"
        ],
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "웹사이트",
            "받는 곳": "[openhack.com](https://openhack.com)"
          },
          {
            "방법": "macOS와 Linux",
            "받는 곳": "[설치 스크립트](https://install.openhack.com): 터미널 명령 한 줄, sudo 불필요"
          },
          {
            "방법": "수동 다운로드",
            "받는 곳": "[릴리스 아카이브](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1): Apple silicon, Intel, Linux x64, ARM64"
          },
          {
            "방법": "Windows",
            "받는 곳": "WSL 2 안에서 같은 스크립트로 설치, 네이티브 다운로드는 연기"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[openhack.com/legal/privacy](https://openhack.com/legal/privacy)"
          }
        ],
        note: "터미널과 스캔용 AI 제공업체가 필요합니다. README에 따르면 macOS 빌드는 Developer ID로 서명되고 Apple 공증을 받았으며, Linux 아카이브는 Alpine/musl을 지원하지 않습니다."
      },
      setup: {
        id: "setup-steps",
        title: "설치 단계",
        numberedItems: [
          {
            title: "설치",
            whyItMatters: "`curl -fsSL https://install.openhack.com | sh`를 실행하면 sudo 없이 ~/.local/bin에 설치됩니다. 명령을 찾지 못하면 PATH에 추가하세요."
          },
          {
            title: "대시보드 열기",
            whyItMatters: "`openhack`을 실행하고 이 컴퓨터에서만 접속되는 http://127.0.0.1:6969를 엽니다."
          },
          {
            title: "모델 연결",
            whyItMatters: "API 키를 추가하거나 Codex 또는 Claude Code로 로그인하거나, 로컬 서버용 사용자 지정 엔드포인트를 추가합니다."
          },
          {
            title: "민감한 경로 보호",
            whyItMatters: "첫 스캔 전에 .gitignore나 .openhackignore에 추가합니다."
          },
          {
            title: "스캔",
            whyItMatters: "폴더를 고르거나 터미널에서 `openhack scan`을 실행합니다."
          }
        ]
      },
      hardware: {
        id: "requirements",
        title: "필요 환경",
        items: [
          "macOS, glibc 계열 Linux(Alpine, musl 제외) 또는 WSL 2를 쓰는 Windows.",
          "Docker는 침투 테스트에만 필요: Docker Desktop, OrbStack, Colima.",
          "도구 호출을 지원하는 모델. 로컬 서버에는 별도의 메모리나 GPU가 필요합니다.",
          "OpenHack 자체의 RAM이나 디스크 수치는 공개되어 있지 않습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**소스 코드 스캔.** 초점을 맞춘 여러 검토, 후보 결과마다 반박 단계, 판정된 결과.",
          "**모의 침투 테스트.** 유일한 출구가 범위 내 호스트만 허용하는 프록시인 Docker 샌드박스이며, 각 결과는 별도 에이전트가 재현합니다.",
          "**제공업체.** OpenAI, Anthropic, Morph, Silk Compute 등의 API 키와 소스 스캔용 Codex 또는 Claude Code 로그인.",
          "**터미널과 CI.** 검증된 결과가 설정한 심각도에 도달하면 `openhack scan`이 실패 코드로 종료할 수 있습니다.",
          "**분류.** 결과를 열림, 해결, 기각으로 표시하고 스캔 간에 메모를 유지합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "저장소를 스캔하고 발견 항목을 미해결, 해결, 기각으로 분류합니다.",
          "`openhack scan --fail-on high`로 심각한 발견이 있는 CI 작업을 실패시킵니다.",
          "Ollama, vLLM, LM Studio 같은 사용자 지정 엔드포인트(기본 URL은 보통 /v1로 끝남)로 로컬 모델을 씁니다.",
          "테스트 권한이 있는 실행 중인 웹 앱을 침투 테스트합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 라이선스",
        content: [
          "**README에 따르면 스캔 기록, 결과, 설정은 로컬 작업 공간에 남고 프로그램은 코드를 읽기만 하고 실행하지 않습니다.** 필요한 발췌는 제공업체로 전송되며 그쪽의 보존 규칙이 적용됩니다. 저장한 API 키는 본인만 접근하도록 설정된 평문으로 보관됩니다. 텔레메트리는 설치 시 한 번, 업데이트마다 한 번 보내는 익명 이벤트뿐이며 끌 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "결과는 AI 검토이며 실제로 작동하는 익스플로잇의 증명이 아닙니다. 본인 소유이거나 테스트 권한이 있는 시스템에만 사용하세요. 허가 없는 테스트는 불법일 수 있습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "도구 호출을 지원하지 않는 로컬 모델 연결.",
          "부분 스캔을 문제없는 코드로 읽기: 이어서 실행하세요.",
          "허가된 시스템에서 개념 증명을 실행하기 전에 발견을 확정으로 간주.",
          "API 키가 평문으로 저장된다는 점(내 사용자만 읽기 가능)을 잊기.",
          "Codex나 Claude Code 구독으로 침투 테스트가 된다고 기대."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Strix](/ko/power-local-llm/strix-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "프리미엄 / Apache 2.0",
            "핵심 차이": "자체 애플리케이션을 점검하는 명령줄 에이전트"
          },
          {
            "앱": "[PentAGI](/ko/power-local-llm/pentagi-review)",
            "플랫폼": "셀프호스팅 웹, Docker",
            "가격 / 라이선스": "프리미엄 / MIT + EULA",
            "핵심 차이": "에이전트가 허가된 모의 침투 테스트를 Docker에서 실행하는 웹 플랫폼"
          }
        ],
        note: "각 프로젝트의 최신 조건을 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ollama나 LM Studio를 쓸 수 있나요?",
            a: "README에 따르면 사용자 지정 엔드포인트로 vLLM, Ollama, LM Studio 같은 내 PC의 모델 서버를 쓸 수 있으며, 모델이 도구 호출을 지원해야 합니다."
          },
          {
            q: "개념 증명을 직접 실행하나요?",
            a: "소스 코드 스캔에서는 실행하지 않습니다. README에 따르면 실행하지 않으며, 테스트 권한이 있는 인스턴스에만 사용하라고 합니다."
          },
          {
            q: "계정이 필요한가요?",
            a: "아니요. 테스트용 받은편지함을 위한 로그인이 있지만 기본적으로 꺼져 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "자신의 코드를 AI로 검토하고 싶고 발췌가 제공업체로 가도 괜찮은 개발자에게 맞습니다. 코드가 PC 밖으로 나가면 안 된다면 로컬 모델 서버를 지정하고 모델이 도구 호출을 지원하는지 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[웹사이트](https://openhack.com) — 제품 페이지와 요금, 2026년 12월 25일 확인",
          "[README](https://github.com/openhackai/OpenHack/blob/main/README.md) — 설치, 제공업체, 데이터 처리, 라이선스",
          "[2.1.1 릴리스](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) — 빌드와 날짜",
          "[개인정보 처리방침](https://openhack.com/legal/privacy) — 회사의 데이터 처리",
          "[이용약관](https://openhack.com/legal/terms) — 회사와 준거법"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Strix](/ko/power-local-llm/strix-review) — 자체 애플리케이션을 점검하는 명령줄 에이전트.",
          "[PentAGI](/ko/power-local-llm/pentagi-review) — 허가된 모의 침투 테스트용 셀프호스팅 플랫폼.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
