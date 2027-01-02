// Local Studio Review: coding agents on your own model servers (sybil-solutions/local-studio, built on T3 Code)
// Slug: local-studio-review. Companion to: t3-code-review, opencode-review, openhands-review
// Sources (read 2027-01-02, no hands-on testing): repository README, release 3.0.3, docs/user/telemetry.md,
// docs/local-studio/controller.md, localstudio.ai, localstudio.ai/privacy, sybilsolutions.ai/about. See docs/name-search-facts/local-studio.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-en.webp",
    "title": "Local Studio Review: Coding Agents on Your Own Models and Machines",
    "seoTitle": "Local Studio Review: Coding Agents on Your Own Models",
    "intro": "Local Studio is a free, MIT-licensed desktop app from Sybil Solutions that runs coding agents against models served on your own computers. It is built on [T3 Code](https://github.com/pingdotgg/t3code). The latest release is [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), dated 5 October 2026, and development continued on 26 October 2026. This review rests on the [repository](https://github.com/sybil-solutions/local-studio) and the [official site](https://localstudio.ai), read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Local Studio review: a free desktop app that runs coding agents on your own model servers, with one gateway across your machines. Built on T3 Code.",
    "twitterDescription": "Local Studio: coding agents on your own model servers, across your own machines. Free, MIT.",
    "audience": "Developers who serve their own models and want coding agents to use them.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Studio review",
    "targetKeywords": [
      "Local Studio review",
      "local studio sybil solutions",
      "coding agents local models",
      "t3 code local models",
      "vllm coding agent",
      "local inference gateway",
      "local studio app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio puts coding agents and your own model servers in one app.** **A bundled controller gathers the models on your machines behind a single gateway.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Local Studio run coding agents on local models?",
        "answer": "Yes, according to the maker: it connects to vLLM, SGLang, llama.cpp and other servers that offer a model list, and adds the Pi and Oh My Pi agents.",
        "bullets": [
          "Installers for macOS, Windows and Linux.",
          "Free and open source under the MIT licence.",
          "Needs at least one agent command-line tool installed and signed in.",
          "Phones can follow sessions through the T3 Code app or a browser."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Local Studio?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Local Studio is a desktop app for running coding agents against your own model servers."
          },
          {
            "type": "plain-terms",
            "text": "You keep your models on your own computers and steer the coding agent from one window, or from your phone."
          }
        ],
        "items": [
          "Maintenance: release 3.0.3 came out on 5 October 2026 and development continued on 26 October 2026.",
          "Models: any server on your machines that lists models in the OpenAI style.",
          "Agents: Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode and Antigravity.",
          "Origin: a fork that follows T3 Code closely."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release list and official site, read on 2 January 2027. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Local Studio",
        "content": "**Check what is sent, what gets installed and which accounts you need.**",
        "items": [
          "Usage data: the [documentation inherited from T3 Code](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) says product usage events go to PostHog by default, without prompts or file contents; set `T3CODE_TELEMETRY_ENABLED=false` before starting to switch them off.",
          "Cloud agents: Codex, Claude or Cursor signed in to their own accounts send your prompts and code to those services.",
          "Remote machines: the one-click install runs over SSH on your Tailscale devices, and the [controller](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) uses a shared key that you should keep private.",
          "Windows: the maker states that Windows builds are not yet code-signed, so SmartScreen asks for confirmation.",
          "Upgrading from 2.x: 3.0 is a rebuild that keeps its data in a new folder and replaces an older controller on the same port."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "What Is Local Studio?",
        "content": [
          "**Local Studio is a thin fork of T3 Code for people who run their own models.** The maker credits the T3 Tools team for the agent interface, terminal, source control and mobile app.",
          "It adds the Pi and Oh My Pi agents, a controller for local inference servers and a view of the machines on your Tailscale network. It is published by [Sybil Solutions](https://www.sybilsolutions.ai/about), which describes itself as US-based."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Download an installer from the releases page, then sign in to at least one agent.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Details": "DMG for Apple silicon and Intel, signed and notarised"
          },
          {
            "Item": "Windows x64",
            "Details": "EXE installer"
          },
          {
            "Item": "Linux",
            "Details": "AppImage and `.deb` for x64 and arm64"
          },
          {
            "Item": "Downloads",
            "Details": "[release 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "Item": "Website",
            "Details": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "Settings and controller data are kept in `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker's description; none has been tested here.**",
        "items": [
          "**Gateway:** one OpenAI and Anthropic compatible address for the models on all linked machines.",
          "**Machine list:** find devices on your tailnet and connect or install a controller.",
          "**Model recipes:** start listed recipes on free NVIDIA GPUs and download model weights.",
          "**Sharing:** publish a working server setup to a public registry, only after you confirm.",
          "**Phone:** pair the T3 Code mobile app or a browser over your network or Tailscale."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [privacy page](https://localstudio.ai/privacy), models, agent credentials, project files and terminal activity stay on systems you choose.** The controller listens only on your own computer unless you change that; controllers installed on other machines listen on their Tailscale address.",
          "Separately, the usage events described in the [telemetry document](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) include provider, model name, duration and token totals, linked to a hashed identifier."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project's own statements. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[T3 Code](/power-local-llm/t3-code-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "The upstream app, made for agent accounts"
          },
          {
            "App": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free agent, paid models optional",
            "Key difference": "A coding agent for terminal and desktop"
          },
          {
            "App": "[OpenHands](/power-local-llm/openhands-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "An agent platform for software tasks"
          }
        ],
        "note": "Pick by where your models run and how many machines you use. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Local Studio free?",
            "a": "Yes, it is MIT-licensed; the agents or cloud models you connect may charge their own fees."
          },
          {
            "q": "Do I need an NVIDIA GPU?",
            "a": "Only for starting model recipes from the app; it can also connect to servers you already run."
          },
          {
            "q": "Is there a minimum model size?",
            "a": "The maker states no minimum model."
          },
          {
            "q": "Is it the same as LM Studio?",
            "a": "No, they are separate projects; Local Studio can connect to LM Studio as a server, according to its site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Local Studio suits developers with one or more machines serving models who want their coding agents to use them. Switch off usage events if you prefer, and try it on a test project first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/sybil-solutions/local-studio), read 2 January 2027.",
          "[Release 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), read 2 January 2027.",
          "[Official site](https://localstudio.ai) and [privacy page](https://localstudio.ai/privacy), read 2 January 2027.",
          "[Telemetry document](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) and [controller document](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[T3 Code Review](/power-local-llm/t3-code-review): the upstream app.",
          "[OpenCode Review](/power-local-llm/opencode-review): an open-source coding agent.",
          "[OpenHands Review](/power-local-llm/openhands-review): an agent platform.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local Studio Review: Coding Agents on Your Own Models and Machines",
      "description": "Local Studio review: a free desktop app that runs coding agents on your own model servers, with one gateway across your machines. Built on T3 Code.",
      "url": "https://www.promptquorum.com/power-local-llm/local-studio-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who serve their own models and want coding agents to use them."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Local Studio"
        },
        {
          "@type": "Thing",
          "name": "AI coding agents"
        },
        {
          "@type": "Thing",
          "name": "Local inference"
        },
        {
          "@type": "Thing",
          "name": "Developer tools"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/local-studio-review"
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
          "name": "Local Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/local-studio-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-de.webp",
    "title": "Local Studio Test: Coding-Agenten auf eigenen Modellen und Rechnern",
    "seoTitle": "Local Studio Test: Coding-Agenten auf eigenen Modellen",
    "intro": "Local Studio ist eine kostenlose Desktop-App unter MIT-Lizenz von Sybil Solutions, die Coding-Agenten mit Modellen betreibt, die auf Ihren eigenen Rechnern laufen. Sie baut auf [T3 Code](https://github.com/pingdotgg/t3code) auf. Die neueste Version ist [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3) vom 5. Oktober 2026, weiterentwickelt wurde zuletzt am 26. Oktober 2026. Grundlage sind das [Repository](https://github.com/sybil-solutions/local-studio) und die [offizielle Website](https://localstudio.ai), gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Local Studio im Überblick: kostenlose Desktop-App für Coding-Agenten auf eigenen Modellservern, mit einem Gateway über Ihre Rechner. Basiert auf T3 Code.",
    "twitterDescription": "Local Studio: Coding-Agenten auf eigenen Modellservern, über eigene Rechner hinweg. Kostenlos, MIT.",
    "audience": "Entwickler, die eigene Modelle bereitstellen und sie mit Coding-Agenten nutzen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Studio Test",
    "targetKeywords": [
      "Local Studio Test",
      "local studio sybil solutions",
      "coding agent lokale modelle",
      "t3 code lokale modelle",
      "vllm coding agent",
      "lokales inferenz gateway",
      "local studio app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio bringt Coding-Agenten und Ihre eigenen Modellserver in einer App zusammen.** **Ein mitgelieferter Controller bündelt die Modelle Ihrer Rechner hinter einem Gateway.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Local Studio Coding-Agenten mit lokalen Modellen betreiben?",
        "answer": "Laut Hersteller ja: Es verbindet sich mit vLLM, SGLang, llama.cpp und anderen Servern, die eine Modellliste anbieten, und ergänzt die Agenten Pi und Oh My Pi.",
        "bullets": [
          "Installationsdateien für macOS, Windows und Linux.",
          "Kostenlos und quelloffen unter MIT-Lizenz.",
          "Mindestens ein Agenten-Kommandozeilenwerkzeug muss installiert und angemeldet sein.",
          "Smartphones folgen Sitzungen über die T3-Code-App oder den Browser."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Local Studio?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
            "text": "Local Studio ist eine Desktop-App, um Coding-Agenten mit eigenen Modellservern zu betreiben."
          },
          {
            "type": "plain-terms",
            "text": "Die Modelle bleiben auf Ihren Rechnern, und Sie steuern den Agenten aus einem Fenster oder vom Smartphone."
          }
        ],
        "items": [
          "Pflege: Version 3.0.3 erschien am 5. Oktober 2026, weiterentwickelt wurde am 26. Oktober 2026.",
          "Modelle: jeder Server auf Ihren Rechnern, der Modelle im OpenAI-Stil auflistet.",
          "Agenten: Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode und Antigravity.",
          "Herkunft: ein Fork, der T3 Code eng folgt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Versionsliste und Website, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Local Studio",
        "content": "**Prüfen Sie, was gesendet, was installiert und welche Konten benötigt werden.**",
        "items": [
          "Nutzungsdaten: Laut der [von T3 Code übernommenen Dokumentation](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) gehen standardmäßig Nutzungsereignisse an PostHog, ohne Prompts oder Dateiinhalte; setzen Sie vor dem Start `T3CODE_TELEMETRY_ENABLED=false`, um sie abzuschalten.",
          "Cloud-Agenten: Codex, Claude oder Cursor mit eigenem Konto senden Prompts und Code an diese Dienste.",
          "Entfernte Rechner: Die Ein-Klick-Installation läuft per SSH auf Ihren Tailscale-Geräten; der [Controller](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) nutzt einen gemeinsamen Schlüssel, den Sie geheim halten sollten.",
          "Windows: Laut Hersteller sind die Windows-Builds noch nicht signiert, SmartScreen fragt daher nach.",
          "Umstieg von 2.x: 3.0 ist ein Neubau mit neuem Datenordner und ersetzt einen älteren Controller auf demselben Port."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "Was ist Local Studio?",
        "content": [
          "**Local Studio ist ein schlanker Fork von T3 Code für Menschen, die eigene Modelle betreiben.** Der Hersteller nennt das Team von T3 Tools als Urheber von Agentenoberfläche, Terminal, Versionsverwaltung und Mobil-App.",
          "Neu sind die Agenten Pi und Oh My Pi, ein Controller für lokale Inferenzserver und eine Ansicht der Rechner im Tailscale-Netz. Herausgeber ist [Sybil Solutions](https://www.sybilsolutions.ai/about), nach eigenen Angaben in den USA ansässig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Installationsdatei von der Versionsseite laden und bei mindestens einem Agenten anmelden.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Angaben": "DMG für Apple Silicon und Intel, signiert und notarisiert"
          },
          {
            "Punkt": "Windows x64",
            "Angaben": "EXE-Installer"
          },
          {
            "Punkt": "Linux",
            "Angaben": "AppImage und `.deb` für x64 und arm64"
          },
          {
            "Punkt": "Downloads",
            "Angaben": "[Version 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "Einstellungen und Controller-Daten liegen in `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Die Funktionen stammen aus der Beschreibung des Herstellers; getestet wurde hier keine.**",
        "items": [
          "**Gateway:** eine OpenAI- und Anthropic-kompatible Adresse für die Modelle aller verbundenen Rechner.",
          "**Rechnerliste:** Geräte im Tailnet finden und einen Controller verbinden oder installieren.",
          "**Modellrezepte:** aufgeführte Rezepte auf freien NVIDIA-GPUs starten und Gewichte laden.",
          "**Teilen:** eine funktionierende Serverkonfiguration in ein öffentliches Register stellen, erst nach Bestätigung.",
          "**Smartphone:** T3-Code-App oder Browser über das Netz oder Tailscale koppeln."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzseite](https://localstudio.ai/privacy) bleiben Modelle, Zugangsdaten der Agenten, Projektdateien und Terminalaktivität auf Systemen Ihrer Wahl.** Der Controller lauscht nur auf dem eigenen Rechner, solange Sie das nicht ändern; auf anderen Rechnern installierte Controller lauschen auf deren Tailscale-Adresse.",
          "Davon getrennt enthalten die im [Telemetrie-Dokument](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) beschriebenen Ereignisse Anbieter, Modellname, Dauer und Tokensummen, verknüpft mit einer gehashten Kennung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Die Ursprungs-App, gedacht für Agentenkonten"
          },
          {
            "App": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Agent kostenlos, Bezahlmodelle optional",
            "Wichtigster Unterschied": "Coding-Agent für Terminal und Desktop"
          },
          {
            "App": "[OpenHands](/de/power-local-llm/openhands-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Agentenplattform für Software-Aufgaben"
          }
        ],
        "note": "Wählen Sie danach, wo Ihre Modelle laufen und wie viele Rechner Sie nutzen. Nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Local Studio kostenlos?",
            "a": "Ja, es steht unter MIT-Lizenz; verbundene Agenten oder Cloud-Modelle können eigene Gebühren haben."
          },
          {
            "q": "Brauche ich eine NVIDIA-GPU?",
            "a": "Nur, um Modellrezepte aus der App zu starten; bestehende Server lassen sich auch so verbinden."
          },
          {
            "q": "Gibt es eine Mindestgröße für Modelle?",
            "a": "Der Hersteller nennt kein Mindestmodell."
          },
          {
            "q": "Ist es dasselbe wie LM Studio?",
            "a": "Nein, es sind getrennte Projekte; laut Website kann Local Studio LM Studio als Server einbinden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Local Studio passt zu Entwicklern, deren Rechner Modelle bereitstellen und deren Coding-Agenten diese nutzen sollen. Schalten Sie bei Bedarf die Nutzungsereignisse ab und probieren Sie es zuerst an einem Testprojekt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/sybil-solutions/local-studio), gelesen am 2. Januar 2027.",
          "[Version 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://localstudio.ai) und [Datenschutzseite](https://localstudio.ai/privacy), gelesen am 2. Januar 2027.",
          "[Telemetrie-Dokument](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) und [Controller-Dokument](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[T3 Code Test](/de/power-local-llm/t3-code-review): die Ursprungs-App.",
          "[OpenCode Test](/de/power-local-llm/opencode-review): ein quelloffener Coding-Agent.",
          "[OpenHands Test](/de/power-local-llm/openhands-review): eine Agentenplattform.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-fr.webp",
    "title": "Test de Local Studio : agents de code sur vos modèles et vos machines",
    "seoTitle": "Test de Local Studio : agents de code sur vos modèles",
    "intro": "Local Studio est une application de bureau gratuite sous licence MIT, éditée par Sybil Solutions, qui fait travailler des agents de code avec des modèles servis sur vos propres ordinateurs. Elle repose sur [T3 Code](https://github.com/pingdotgg/t3code). La dernière version est la [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), du 5 octobre 2026, et le développement s’est poursuivi le 26 octobre 2026. Cet article s’appuie sur le [dépôt](https://github.com/sybil-solutions/local-studio) et le [site officiel](https://localstudio.ai), lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Test de Local Studio : application gratuite pour des agents de code sur vos serveurs de modèles, avec une passerelle pour vos machines. Base T3 Code.",
    "twitterDescription": "Local Studio : des agents de code sur vos serveurs de modèles, sur vos machines. Gratuit, MIT.",
    "audience": "Développeurs qui servent leurs propres modèles et veulent les confier à des agents de code.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "test Local Studio",
    "targetKeywords": [
      "test Local Studio",
      "local studio sybil solutions",
      "agents de code modèles locaux",
      "t3 code modèles locaux",
      "agent de code vllm",
      "passerelle inférence locale",
      "application local studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio réunit agents de code et serveurs de modèles personnels dans une seule application.** **Un contrôleur intégré rassemble les modèles de vos machines derrière une passerelle unique.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Local Studio peut-il faire tourner des agents de code sur des modèles locaux ?",
        "answer": "Oui selon l’éditeur : il se connecte à vLLM, SGLang, llama.cpp et aux autres serveurs proposant une liste de modèles, et ajoute les agents Pi et Oh My Pi.",
        "bullets": [
          "Installateurs pour macOS, Windows et Linux.",
          "Gratuit et open source sous licence MIT.",
          "Nécessite au moins un outil agent en ligne de commande installé et connecté.",
          "Le téléphone suit les sessions via l’application T3 Code ou un navigateur."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Local Studio ?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Local Studio est une application de bureau pour faire travailler des agents de code avec vos serveurs de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vos modèles restent sur vos ordinateurs et vous pilotez l’agent depuis une fenêtre ou votre téléphone."
          }
        ],
        "items": [
          "Suivi : la version 3.0.3 date du 5 octobre 2026 et le développement a continué le 26 octobre 2026.",
          "Modèles : tout serveur de vos machines qui liste ses modèles à la manière d’OpenAI.",
          "Agents : Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode et Antigravity.",
          "Origine : un fork qui suit T3 Code de près."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, les versions publiées et le site, lus le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Local Studio",
        "content": "**Vérifiez ce qui est envoyé, ce qui est installé et les comptes nécessaires.**",
        "items": [
          "Données d’usage : la [documentation héritée de T3 Code](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) indique que des événements d’usage vont par défaut à PostHog, sans prompts ni contenus de fichiers ; définissez `T3CODE_TELEMETRY_ENABLED=false` avant le démarrage pour les désactiver.",
          "Agents cloud : Codex, Claude ou Cursor connectés à leurs comptes envoient vos prompts et votre code à ces services.",
          "Machines distantes : l’installation en un clic passe par SSH sur vos appareils Tailscale ; le [contrôleur](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) utilise une clé partagée à garder secrète.",
          "Windows : l’éditeur indique que les versions Windows ne sont pas encore signées, SmartScreen demande donc une confirmation.",
          "Depuis la 2.x : la 3.0 est une reconstruction avec un nouveau dossier de données, qui remplace un ancien contrôleur sur le même port."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "Qu’est-ce que Local Studio ?",
        "content": [
          "**Local Studio est un fork léger de T3 Code pour ceux qui font tourner leurs modèles.** L’éditeur attribue à l’équipe T3 Tools l’interface des agents, le terminal, la gestion de versions et l’application mobile.",
          "Il ajoute les agents Pi et Oh My Pi, un contrôleur pour serveurs d’inférence locaux et une vue des machines du réseau Tailscale. Il est publié par [Sybil Solutions](https://www.sybilsolutions.ai/about), qui se présente comme basée aux États-Unis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Téléchargez un installateur depuis la page des versions, puis connectez au moins un agent.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Détails": "DMG pour Apple Silicon et Intel, signé et notarié"
          },
          {
            "Élément": "Windows x64",
            "Détails": "Installateur EXE"
          },
          {
            "Élément": "Linux",
            "Détails": "AppImage et `.deb` pour x64 et arm64"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[version 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "Élément": "Site web",
            "Détails": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "Les réglages et données du contrôleur sont dans `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la description de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Passerelle :** une adresse compatible OpenAI et Anthropic pour les modèles de toutes les machines reliées.",
          "**Machines :** trouver les appareils du tailnet et connecter ou installer un contrôleur.",
          "**Recettes de modèles :** lancer des recettes sur des GPU NVIDIA libres et télécharger les poids.",
          "**Partage :** publier une configuration de serveur dans un registre public, après confirmation seulement.",
          "**Téléphone :** associer l’application T3 Code ou un navigateur via le réseau ou Tailscale."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [page de confidentialité](https://localstudio.ai/privacy), modèles, identifiants des agents, fichiers de projet et activité du terminal restent sur les systèmes que vous choisissez.** Le contrôleur n’écoute que sur votre ordinateur sauf réglage contraire ; les contrôleurs installés sur d’autres machines écoutent sur leur adresse Tailscale.",
          "Par ailleurs, les événements décrits dans le [document de télémétrie](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) comprennent fournisseur, nom du modèle, durée et totaux de tokens, liés à un identifiant haché."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a ni observé le trafic ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "L’application d’origine, pensée pour les comptes d’agents"
          },
          {
            "App": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Agent gratuit, modèles payants en option",
            "Différence principale": "Agent de code en terminal et sur bureau"
          },
          {
            "App": "[OpenHands](/fr/power-local-llm/openhands-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Plateforme d’agents pour tâches logicielles"
          }
        ],
        "note": "Choisissez selon l’endroit où tournent vos modèles et le nombre de machines. Non comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Local Studio est-il gratuit ?",
            "a": "Oui, sous licence MIT ; les agents ou modèles cloud connectés peuvent facturer leurs propres frais."
          },
          {
            "q": "Faut-il un GPU NVIDIA ?",
            "a": "Seulement pour lancer des recettes de modèles depuis l’application ; il se connecte aussi à vos serveurs existants."
          },
          {
            "q": "Y a-t-il une taille de modèle minimale ?",
            "a": "L’éditeur n’indique aucun modèle minimal."
          },
          {
            "q": "Est-ce la même chose que LM Studio ?",
            "a": "Non, ce sont deux projets distincts ; selon son site, Local Studio peut utiliser LM Studio comme serveur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Local Studio convient aux développeurs dont les machines servent des modèles et qui veulent y brancher leurs agents de code. Désactivez les événements d’usage si vous préférez, et commencez par un projet d’essai."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/sybil-solutions/local-studio), lus le 2 janvier 2027.",
          "[Version 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), lue le 2 janvier 2027.",
          "[Site officiel](https://localstudio.ai) et [page de confidentialité](https://localstudio.ai/privacy), lus le 2 janvier 2027.",
          "[Document de télémétrie](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) et [document du contrôleur](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), lus le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de T3 Code](/fr/power-local-llm/t3-code-review): l’application d’origine.",
          "[Test d’OpenCode](/fr/power-local-llm/opencode-review): un agent de code open source.",
          "[Test d’OpenHands](/fr/power-local-llm/openhands-review): une plateforme d’agents.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-es.webp",
    "title": "Reseña de Local Studio: agentes de código con tus propios modelos",
    "seoTitle": "Reseña de Local Studio: agentes con tus propios modelos",
    "intro": "Local Studio es una aplicación de escritorio gratuita con licencia MIT, de Sybil Solutions, que ejecuta agentes de programación con modelos servidos en tus propios equipos. Está construida sobre [T3 Code](https://github.com/pingdotgg/t3code). La última versión es la [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), del 5 de octubre de 2026, y el desarrollo continuó el 26 de octubre de 2026. Este artículo se basa en el [repositorio](https://github.com/sybil-solutions/local-studio) y el [sitio oficial](https://localstudio.ai), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Reseña de Local Studio: app gratuita para usar agentes de código con tus servidores de modelos, con una pasarela para tus equipos. Base T3 Code.",
    "twitterDescription": "Local Studio: agentes de código con tus servidores de modelos, en tus equipos. Gratis, MIT.",
    "audience": "Desarrolladores que sirven sus propios modelos y quieren que los usen agentes de código.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Local Studio",
    "targetKeywords": [
      "reseña Local Studio",
      "local studio sybil solutions",
      "agentes de código modelos locales",
      "t3 code modelos locales",
      "agente de código vllm",
      "pasarela de inferencia local",
      "app local studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio reúne en una sola app los agentes de código y tus propios servidores de modelos.** **Un controlador incluido agrupa los modelos de tus equipos tras una única pasarela.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Local Studio ejecutar agentes de código con modelos locales?",
        "answer": "Sí, según el desarrollador: se conecta a vLLM, SGLang, llama.cpp y otros servidores que ofrecen una lista de modelos, y añade los agentes Pi y Oh My Pi.",
        "bullets": [
          "Instaladores para macOS, Windows y Linux.",
          "Gratuito y de código abierto con licencia MIT.",
          "Necesita al menos una herramienta de agente en la terminal instalada y con sesión iniciada.",
          "El móvil puede seguir las sesiones con la app de T3 Code o un navegador."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Local Studio?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Local Studio es una app de escritorio para usar agentes de código con tus propios servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Tus modelos siguen en tus equipos y diriges el agente desde una ventana o desde el móvil."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.0.3 salió el 5 de octubre de 2026 y el desarrollo siguió el 26 de octubre de 2026.",
          "Modelos: cualquier servidor de tus equipos que liste modelos al estilo de OpenAI.",
          "Agentes: Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode y Antigravity.",
          "Origen: un fork que sigue de cerca a T3 Code."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las versiones y el sitio, leídos el 2 de enero de 2027. No se instaló ni se midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Local Studio",
        "content": "**Comprueba qué se envía, qué se instala y qué cuentas necesitas.**",
        "items": [
          "Datos de uso: la [documentación heredada de T3 Code](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) indica que por defecto se envían eventos de uso a PostHog, sin prompts ni contenido de archivos; define `T3CODE_TELEMETRY_ENABLED=false` antes de arrancar para desactivarlos.",
          "Agentes en la nube: Codex, Claude o Cursor con sus cuentas envían tus prompts y código a esos servicios.",
          "Equipos remotos: la instalación con un clic usa SSH en tus dispositivos de Tailscale; el [controlador](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) emplea una clave compartida que debes mantener en secreto.",
          "Windows: el desarrollador indica que las versiones de Windows aún no están firmadas, así que SmartScreen pide confirmación.",
          "Desde la 2.x: la 3.0 es una reconstrucción con una carpeta de datos nueva y sustituye un controlador antiguo en el mismo puerto."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "¿Qué es Local Studio?",
        "content": [
          "**Local Studio es un fork ligero de T3 Code para quien ejecuta sus propios modelos.** El desarrollador atribuye al equipo de T3 Tools la interfaz de agentes, la terminal, el control de versiones y la app móvil.",
          "Añade los agentes Pi y Oh My Pi, un controlador para servidores de inferencia locales y una vista de los equipos de tu red Tailscale. Lo publica [Sybil Solutions](https://www.sybilsolutions.ai/about), que se describe como radicada en EE. UU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Descarga un instalador desde la página de versiones e inicia sesión en al menos un agente.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Detalles": "DMG para Apple Silicon e Intel, firmado y notarizado"
          },
          {
            "Elemento": "Windows x64",
            "Detalles": "Instalador EXE"
          },
          {
            "Elemento": "Linux",
            "Detalles": "AppImage y `.deb` para x64 y arm64"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[versión 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "Los ajustes y datos del controlador se guardan en `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la descripción del desarrollador; aquí no se ha probado ninguna.**",
        "items": [
          "**Pasarela:** una dirección compatible con OpenAI y Anthropic para los modelos de todos los equipos enlazados.",
          "**Equipos:** localizar dispositivos del tailnet y conectar o instalar un controlador.",
          "**Recetas de modelos:** iniciar recetas en GPU NVIDIA libres y descargar pesos.",
          "**Compartir:** publicar una configuración de servidor en un registro público, solo tras confirmar.",
          "**Móvil:** emparejar la app de T3 Code o un navegador por tu red o Tailscale."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [página de privacidad](https://localstudio.ai/privacy), modelos, credenciales de agentes, archivos de proyecto y actividad de terminal permanecen en los sistemas que elijas.** El controlador solo escucha en tu equipo salvo que lo cambies; los controladores instalados en otros equipos escuchan en su dirección de Tailscale.",
          "Aparte, los eventos descritos en el [documento de telemetría](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) incluyen proveedor, nombre del modelo, duración y totales de tokens, ligados a un identificador con hash."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del propio proyecto. PromptQuorum no ha observado el tráfico ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "La app original, pensada para cuentas de agentes"
          },
          {
            "App": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Agente gratis, modelos de pago opcionales",
            "Diferencia clave": "Agente de código para terminal y escritorio"
          },
          {
            "App": "[OpenHands](/es/power-local-llm/openhands-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Plataforma de agentes para tareas de software"
          }
        ],
        "note": "Elige según dónde se ejecuten tus modelos y cuántos equipos uses. No se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Local Studio es gratis?",
            "a": "Sí, tiene licencia MIT; los agentes o modelos en la nube que conectes pueden cobrar sus propias tarifas."
          },
          {
            "q": "¿Necesito una GPU NVIDIA?",
            "a": "Solo para iniciar recetas de modelos desde la app; también se conecta a servidores que ya tengas."
          },
          {
            "q": "¿Hay un tamaño mínimo de modelo?",
            "a": "El desarrollador no indica ningún modelo mínimo."
          },
          {
            "q": "¿Es lo mismo que LM Studio?",
            "a": "No, son proyectos distintos; según su web, Local Studio puede usar LM Studio como servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Local Studio encaja con desarrolladores cuyos equipos sirven modelos y quieren que sus agentes de código los usen. Desactiva los eventos de uso si lo prefieres y empieza con un proyecto de prueba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/sybil-solutions/local-studio), leídos el 2 de enero de 2027.",
          "[Versión 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), leída el 2 de enero de 2027.",
          "[Sitio oficial](https://localstudio.ai) y [página de privacidad](https://localstudio.ai/privacy), leídos el 2 de enero de 2027.",
          "[Documento de telemetría](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) y [documento del controlador](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), leídos el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de T3 Code](/es/power-local-llm/t3-code-review): la app original.",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review): un agente de código abierto.",
          "[Reseña de OpenHands](/es/power-local-llm/openhands-review): una plataforma de agentes.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-pt.webp",
    "title": "Análise do Local Studio: agentes de código com seus próprios modelos",
    "seoTitle": "Análise do Local Studio: agentes com os seus modelos",
    "intro": "O Local Studio é um aplicativo de desktop gratuito sob licença MIT, da Sybil Solutions, que executa agentes de programação com modelos servidos nos seus próprios computadores. Ele é construído sobre o [T3 Code](https://github.com/pingdotgg/t3code). A versão mais recente é a [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), de 5 de outubro de 2026, e o desenvolvimento continuou em 26 de outubro de 2026. Este texto se baseia no [repositório](https://github.com/sybil-solutions/local-studio) e no [site oficial](https://localstudio.ai), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Análise do Local Studio: app gratuito para usar agentes de código com seus servidores de modelos, com um gateway entre suas máquinas. Base T3 Code.",
    "twitterDescription": "Local Studio: agentes de código nos seus servidores de modelos, em suas máquinas. Grátis, MIT.",
    "audience": "Desenvolvedores que servem os próprios modelos e querem usá-los com agentes de código.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Local Studio",
    "targetKeywords": [
      "análise Local Studio",
      "local studio sybil solutions",
      "agentes de código modelos locais",
      "t3 code modelos locais",
      "agente de código vllm",
      "gateway de inferência local",
      "app local studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Local Studio reúne em um só app os agentes de código e os seus servidores de modelos.** **Um controlador incluído agrupa os modelos das suas máquinas atrás de um único gateway.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Local Studio executa agentes de código com modelos locais?",
        "answer": "Sim, segundo o desenvolvedor: ele se conecta a vLLM, SGLang, llama.cpp e outros servidores que oferecem uma lista de modelos, e adiciona os agentes Pi e Oh My Pi.",
        "bullets": [
          "Instaladores para macOS, Windows e Linux.",
          "Gratuito e de código aberto sob licença MIT.",
          "Exige ao menos uma ferramenta de agente de terminal instalada e conectada à conta.",
          "O celular acompanha as sessões pelo app T3 Code ou pelo navegador."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Local Studio?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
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
            "text": "O Local Studio é um app de desktop para usar agentes de código com os seus servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Os modelos ficam nos seus computadores e você conduz o agente por uma janela ou pelo celular."
          }
        ],
        "items": [
          "Manutenção: a versão 3.0.3 saiu em 5 de outubro de 2026 e o desenvolvimento seguiu em 26 de outubro de 2026.",
          "Modelos: qualquer servidor das suas máquinas que liste modelos no padrão OpenAI.",
          "Agentes: Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode e Antigravity.",
          "Origem: um fork que acompanha de perto o T3 Code."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, nas versões e no site, lidos em 2 de janeiro de 2027. Nada foi instalado nem medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Local Studio",
        "content": "**Confira o que é enviado, o que é instalado e quais contas são necessárias.**",
        "items": [
          "Dados de uso: a [documentação herdada do T3 Code](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) informa que eventos de uso vão por padrão ao PostHog, sem prompts nem conteúdo de arquivos; defina `T3CODE_TELEMETRY_ENABLED=false` antes de iniciar para desativá-los.",
          "Agentes na nuvem: Codex, Claude ou Cursor conectados às contas enviam seus prompts e código a esses serviços.",
          "Máquinas remotas: a instalação com um clique usa SSH nos seus aparelhos Tailscale; o [controlador](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) usa uma chave compartilhada que deve ficar em sigilo.",
          "Windows: o desenvolvedor informa que as versões para Windows ainda não são assinadas, então o SmartScreen pede confirmação.",
          "Vindo da 2.x: a 3.0 é uma reconstrução com nova pasta de dados e substitui um controlador antigo na mesma porta."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "O que é o Local Studio?",
        "content": [
          "**O Local Studio é um fork enxuto do T3 Code para quem roda os próprios modelos.** O desenvolvedor credita à equipe da T3 Tools a interface de agentes, o terminal, o controle de versão e o app móvel.",
          "Ele acrescenta os agentes Pi e Oh My Pi, um controlador para servidores de inferência locais e uma visão das máquinas da rede Tailscale. É publicado pela [Sybil Solutions](https://www.sybilsolutions.ai/about), que se descreve como sediada nos EUA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Baixe um instalador na página de versões e entre em ao menos um agente.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Detalhes": "DMG para Apple Silicon e Intel, assinado e notarizado"
          },
          {
            "Item": "Windows x64",
            "Detalhes": "Instalador EXE"
          },
          {
            "Item": "Linux",
            "Detalhes": "AppImage e `.deb` para x64 e arm64"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[versão 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "Item": "Site",
            "Detalhes": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "Configurações e dados do controlador ficam em `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da descrição do desenvolvedor; nenhum foi testado aqui.**",
        "items": [
          "**Gateway:** um endereço compatível com OpenAI e Anthropic para os modelos de todas as máquinas ligadas.",
          "**Máquinas:** encontrar aparelhos no tailnet e conectar ou instalar um controlador.",
          "**Receitas de modelos:** iniciar receitas em GPUs NVIDIA livres e baixar pesos.",
          "**Compartilhar:** publicar uma configuração de servidor em um registro público, só após confirmação.",
          "**Celular:** parear o app T3 Code ou um navegador pela rede ou pelo Tailscale."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [página de privacidade](https://localstudio.ai/privacy), modelos, credenciais dos agentes, arquivos de projeto e atividade do terminal ficam nos sistemas que você escolher.** O controlador só escuta no próprio computador, a menos que você mude isso; controladores instalados em outras máquinas escutam no endereço Tailscale delas.",
          "À parte, os eventos descritos no [documento de telemetria](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) incluem provedor, nome do modelo, duração e totais de tokens, ligados a um identificador com hash."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do próprio projeto. A PromptQuorum não observou o tráfego nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "O app original, voltado a contas de agentes"
          },
          {
            "App": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Agente grátis, modelos pagos opcionais",
            "Principal diferença": "Agente de código para terminal e desktop"
          },
          {
            "App": "[OpenHands](/pt/power-local-llm/openhands-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Plataforma de agentes para tarefas de software"
          }
        ],
        "note": "Escolha conforme onde seus modelos rodam e quantas máquinas usa. Não foram testados entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Local Studio é gratuito?",
            "a": "Sim, tem licença MIT; agentes ou modelos na nuvem conectados podem cobrar taxas próprias."
          },
          {
            "q": "Preciso de uma GPU NVIDIA?",
            "a": "Só para iniciar receitas de modelos pelo app; ele também se conecta a servidores que você já usa."
          },
          {
            "q": "Há um tamanho mínimo de modelo?",
            "a": "O desenvolvedor não informa nenhum modelo mínimo."
          },
          {
            "q": "É o mesmo que o LM Studio?",
            "a": "Não, são projetos diferentes; segundo o site, o Local Studio pode usar o LM Studio como servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Local Studio serve a desenvolvedores cujas máquinas servem modelos e que querem que os agentes de código os usem. Desative os eventos de uso se preferir e comece por um projeto de teste."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/sybil-solutions/local-studio), lidos em 2 de janeiro de 2027.",
          "[Versão 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), lida em 2 de janeiro de 2027.",
          "[Site oficial](https://localstudio.ai) e [página de privacidade](https://localstudio.ai/privacy), lidos em 2 de janeiro de 2027.",
          "[Documento de telemetria](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) e [documento do controlador](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), lidos em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review): o app original.",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review): um agente de código aberto.",
          "[Análise do OpenHands](/pt/power-local-llm/openhands-review): uma plataforma de agentes.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-ja.webp",
    "title": "Local Studioレビュー：自分のモデルと端末で動くコーディングエージェント",
    "seoTitle": "Local Studioレビュー：自分のモデルでコード開発",
    "intro": "Local Studioは、Sybil SolutionsによるMITライセンスの無料デスクトップアプリで、手元のコンピューターで配信するモデルを使ってコーディングエージェントを動かします。[T3 Code](https://github.com/pingdotgg/t3code)を土台にしています。最新版は2026年10月5日の[3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)で、2026年10月26日にも開発が続いています。本記事は2027年1月2日に読んだ[リポジトリ](https://github.com/sybil-solutions/local-studio)と[公式サイト](https://localstudio.ai)に基づきます。PromptQuorumはインストールも試用もしていません。",
    "metaDescription": "Local Studioレビュー。自分のモデルサーバーでコーディングエージェントを動かす無料アプリ。複数端末をまとめるゲートウェイ、T3 Codeが土台。",
    "twitterDescription": "Local Studio：自分のモデルサーバーと端末でコーディングエージェント。無料、MIT。",
    "audience": "自分でモデルを配信し、コーディングエージェントに使わせたい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Studio レビュー",
    "targetKeywords": [
      "Local Studio レビュー",
      "local studio sybil solutions",
      "ローカルモデル コーディングエージェント",
      "t3 code ローカルモデル",
      "vllm コーディング",
      "ローカル推論 ゲートウェイ",
      "local studio アプリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studioは、コーディングエージェントと自前のモデルサーバーを1つのアプリにまとめます。** **付属のコントローラーが、各端末のモデルを1つのゲートウェイに集約します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Local Studioはローカルモデルでコーディングエージェントを動かせますか？",
        "answer": "開発元によれば可能です。vLLM、SGLang、llama.cppなど、モデル一覧を返すサーバーに接続し、PiとOh My Piのエージェントを追加します。",
        "bullets": [
          "macOS、Windows、Linux用のインストーラー。",
          "MITライセンスの無料オープンソース。",
          "エージェントのコマンドラインツールを1つ以上導入し、サインインする必要があります。",
          "スマホはT3 Codeアプリやブラウザーで作業を追えます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Local Studioを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Local Studioとは",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "Local Studioは、自前のモデルサーバーでコーディングエージェントを動かすデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "モデルは自分のパソコンに置いたまま、1つの画面やスマホからエージェントに指示できます。"
          }
        ],
        "items": [
          "更新状況：3.0.3は2026年10月5日公開、2026年10月26日にも開発が続いています。",
          "モデル：OpenAI形式で一覧を返す自分の端末上のサーバー。",
          "エージェント：Pi、Oh My Pi、Codex、Claude、Cursor、Grok、OpenCode、Antigravity。",
          "出自：T3 Codeに密接に追従するフォーク。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリース一覧、公式サイトを2027年1月2日に確認した内容です。導入も計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Local Studioを入れる前に",
        "content": "**何が送信され、何が導入され、どのアカウントが要るかを確認してください。**",
        "items": [
          "利用データ：[T3 Codeから引き継いだ文書](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)によると、利用イベントは標準でPostHogに送られます（プロンプトやファイル内容は含みません）。起動前に`T3CODE_TELEMETRY_ENABLED=false`を設定すると停止できます。",
          "クラウド型エージェント：Codex、Claude、Cursorを各自のアカウントで使うと、プロンプトとコードはそのサービスに送られます。",
          "遠隔端末：ワンクリック導入はTailscale上の端末へSSHで実行されます。[コントローラー](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)の共有キーは秘密にしてください。",
          "Windows：開発元によるとWindows版は未署名のため、SmartScreenの確認が出ます。",
          "2.xからの移行：3.0は作り直しで、新しいデータフォルダーを使い、同じポートの古いコントローラーを置き換えます。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "Local Studioとは",
        "content": [
          "**Local Studioは、自分のモデルを動かす人向けのT3 Codeの軽いフォークです。**エージェント画面、端末、ソース管理、モバイルアプリはT3 Toolsチームの成果だと開発元は明記しています。",
          "追加されるのはPiとOh My Pi、ローカル推論サーバー用コントローラー、Tailscale上の端末一覧です。米国拠点と自称する[Sybil Solutions](https://www.sybilsolutions.ai/about)が公開しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**リリースページからインストーラーを入手し、エージェントに1つ以上サインインします。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "Apple SiliconとIntel用DMG（署名・公証済み）"
          },
          {
            "項目": "Windows x64",
            "内容": "EXEインストーラー"
          },
          {
            "項目": "Linux",
            "内容": "x64・arm64用のAppImageと`.deb`"
          },
          {
            "項目": "ダウンロード",
            "内容": "[リリース3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "項目": "公式サイト",
            "内容": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio)、MIT"
          }
        ],
        "note": "設定とコントローラーのデータは`~/.local-studio-t3`に保存されます。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下は開発元の説明で、本記事では試していません。**",
        "items": [
          "**ゲートウェイ：**接続した全端末のモデルを、OpenAIとAnthropic互換の1つの宛先で提供。",
          "**端末一覧：**tailnet内の機器を見つけ、コントローラーを接続または導入。",
          "**モデルレシピ：**空いているNVIDIA GPUで起動し、重みを取得。",
          "**共有：**動作中のサーバー構成を、確認後にだけ公開レジストリへ投稿。",
          "**スマホ：**T3 Codeアプリやブラウザーを、ネットワークまたはTailscaleで接続。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーページ](https://localstudio.ai/privacy)によると、モデル、エージェントの認証情報、プロジェクトファイル、端末操作は自分で選んだシステムに残ります。**コントローラーは設定を変えない限り自分の端末内だけで待ち受けます。他の端末に導入したコントローラーは、その端末のTailscaleアドレスで待ち受けます。",
          "これとは別に、[テレメトリー文書](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)の利用イベントには提供元、モデル名、所要時間、トークン合計が含まれ、ハッシュ化した識別子に紐づきます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクト自身の説明です。PromptQuorumは通信の観察もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "土台となるアプリ。エージェントのアカウント向け"
          },
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "エージェントは無料、有料モデルは任意",
            "主な違い": "端末とデスクトップ向けコーディングエージェント"
          },
          {
            "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "ソフト開発タスク向けエージェント基盤"
          }
        ],
        "note": "モデルの稼働場所と端末の台数で選んでください。比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Local Studioは無料ですか？",
            "a": "はい、MITライセンスです。接続するエージェントやクラウドモデルには別の料金がかかる場合があります。"
          },
          {
            "q": "NVIDIA GPUは必要ですか？",
            "a": "アプリからモデルレシピを起動する場合のみです。稼働中のサーバーにも接続できます。"
          },
          {
            "q": "最小のモデルサイズはありますか？",
            "a": "開発元は最小モデルを示していません。"
          },
          {
            "q": "LM Studioと同じですか？",
            "a": "いいえ、別のプロジェクトです。公式サイトによればLM Studioをサーバーとして接続できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Local Studioは、モデルを配信する端末を持ち、コーディングエージェントに使わせたい開発者向けです。必要なら利用イベントを停止し、まず試験用プロジェクトで使ってください。たとえば社内の日本語コメント付きコードを扱う前に確認すると安心です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/sybil-solutions/local-studio)、2027年1月2日確認。",
          "[リリース3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)、2027年1月2日確認。",
          "[公式サイト](https://localstudio.ai)と[プライバシーページ](https://localstudio.ai/privacy)、2027年1月2日確認。",
          "[テレメトリー文書](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)と[コントローラー文書](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review): 土台のアプリ。",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review): オープンソースのコーディングエージェント。",
          "[OpenHandsレビュー](/ja/power-local-llm/openhands-review): エージェント基盤。",
          "[ローカルAIソフト一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-zh.webp",
    "title": "Local Studio 评测：用自己的模型和电脑运行编程代理",
    "seoTitle": "Local Studio 评测：用自己的模型运行编程代理",
    "intro": "Local Studio 是 Sybil Solutions 推出的 MIT 许可免费桌面应用，让编程代理使用运行在你自己电脑上的模型。它基于 [T3 Code](https://github.com/pingdotgg/t3code) 构建。最新版本是 2026 年 10 月 5 日发布的 [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)，2026 年 10 月 26 日仍有开发更新。本文依据 2027 年 1 月 2 日阅读的[代码仓库](https://github.com/sybil-solutions/local-studio)和[官网](https://localstudio.ai)；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "Local Studio 评测：免费桌面应用，让编程代理使用你自己的模型服务器，并用一个网关连接多台电脑。基于 T3 Code 构建，另介绍使用前注意事项。",
    "twitterDescription": "Local Studio：在自己的模型服务器和电脑上运行编程代理。免费，MIT。",
    "audience": "自己部署模型、希望让编程代理使用它们的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Studio 评测",
    "targetKeywords": [
      "Local Studio 评测",
      "local studio sybil solutions",
      "本地模型 编程代理",
      "t3 code 本地模型",
      "vllm 编程助手",
      "本地推理网关",
      "local studio 应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio 把编程代理和你自己的模型服务器放进同一个应用。** **内置控制器把各台电脑上的模型汇集到一个网关。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Local Studio 能让编程代理使用本地模型吗？",
        "answer": "据开发者称可以：它连接 vLLM、SGLang、llama.cpp 及其他提供模型列表的服务器，并增加 Pi 和 Oh My Pi 两个代理。",
        "bullets": [
          "提供 macOS、Windows 和 Linux 安装包。",
          "MIT 许可的免费开源软件。",
          "至少需要安装并登录一个代理命令行工具。",
          "手机可通过 T3 Code 应用或浏览器查看会话。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Local Studio 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Local Studio？",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Local Studio 是一款让编程代理使用自有模型服务器的桌面应用。"
          },
          {
            "type": "plain-terms",
            "text": "模型留在你的电脑上，你在一个窗口或手机上指挥代理。"
          }
        ],
        "items": [
          "维护情况：3.0.3 于 2026 年 10 月 5 日发布，2026 年 10 月 26 日仍在开发。",
          "模型：你电脑上任何以 OpenAI 方式列出模型的服务器。",
          "代理：Pi、Oh My Pi、Codex、Claude、Cursor、Grok、OpenCode 和 Antigravity。",
          "来源：紧跟 T3 Code 的分支版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库、版本列表和官网，阅读于 2027 年 1 月 2 日。未安装也未实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Local Studio 之前",
        "content": "**请先确认会发送什么、会安装什么、需要哪些账号。**",
        "items": [
          "使用数据：[沿用自 T3 Code 的文档](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)称，默认会向 PostHog 发送使用事件（不含提示词和文件内容）；启动前设置 `T3CODE_TELEMETRY_ENABLED=false` 即可关闭。",
          "云端代理：用各自账号登录的 Codex、Claude 或 Cursor 会把提示词和代码发送给相应服务。",
          "远程电脑：一键安装通过 SSH 在你的 Tailscale 设备上执行；[控制器](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)使用的共享密钥应妥善保密。",
          "Windows：开发者称 Windows 版本尚未签名，SmartScreen 会要求确认。",
          "从 2.x 升级：3.0 是重建版本，使用新的数据目录，并替换同一端口上的旧控制器。"
        ],
        "note": "阅读于 2027 年 1 月 2 日。"
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "什么是 Local Studio？",
        "content": [
          "**Local Studio 是面向自行运行模型者的 T3 Code 轻量分支。**开发者注明代理界面、终端、源码管理和移动应用是 T3 Tools 团队的成果。",
          "它增加了 Pi 和 Oh My Pi、本地推理服务器控制器以及 Tailscale 网络内的设备视图。发布者 [Sybil Solutions](https://www.sybilsolutions.ai/about) 自称位于美国。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**从发布页下载安装包，再登录至少一个代理。**",
        "columns": [
          "项目",
          "内容"
        ],
        "rows": [
          {
            "项目": "macOS",
            "内容": "Apple Silicon 与 Intel 的 DMG（已签名并公证）"
          },
          {
            "项目": "Windows x64",
            "内容": "EXE 安装程序"
          },
          {
            "项目": "Linux",
            "内容": "x64 与 arm64 的 AppImage 和 `.deb`"
          },
          {
            "项目": "下载",
            "内容": "[3.0.3 版本](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "项目": "官网",
            "内容": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "项目": "源代码",
            "内容": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio)，MIT"
          }
        ],
        "note": "设置和控制器数据保存在 `~/.local-studio-t3`。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发者说明，本文未做测试。**",
        "items": [
          "**网关：**用一个兼容 OpenAI 和 Anthropic 的地址访问所有已连接电脑上的模型。",
          "**设备列表：**发现 tailnet 中的设备，连接或安装控制器。",
          "**模型配方：**在空闲的 NVIDIA GPU 上启动并下载权重。",
          "**分享：**确认后才把可用的服务器配置发布到公开注册表。",
          "**手机：**通过网络或 Tailscale 配对 T3 Code 应用或浏览器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[隐私页面](https://localstudio.ai/privacy)称，模型、代理凭据、项目文件和终端活动保留在你选择的系统上。**控制器默认只在本机监听，除非你修改设置；安装到其他电脑的控制器在其 Tailscale 地址上监听。",
          "另外，[遥测文档](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)描述的使用事件包括服务商、模型名、时长和 token 总量，并关联到经过哈希处理的标识。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未监测网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费，MIT",
            "主要区别": "上游应用，面向代理账号"
          },
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "代理免费，付费模型可选",
            "主要区别": "终端与桌面编程代理"
          },
          {
            "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费，MIT",
            "主要区别": "面向软件任务的代理平台"
          }
        ],
        "note": "按模型运行位置和电脑数量选择。未做相互对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Local Studio 免费吗？",
            "a": "是的，采用 MIT 许可；连接的代理或云端模型可能另行收费。"
          },
          {
            "q": "需要 NVIDIA GPU 吗？",
            "a": "只有在应用内启动模型配方时才需要；也可连接你已运行的服务器。"
          },
          {
            "q": "有最小模型要求吗？",
            "a": "开发者没有说明最小模型。"
          },
          {
            "q": "它和 LM Studio 一样吗？",
            "a": "不是，两者是独立项目；官网称可把 LM Studio 作为服务器接入。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Local Studio 适合已有电脑在提供模型、并希望编程代理使用它们的开发者。可按需关闭使用事件，先在测试项目上试用，例如处理含中文注释的代码之前。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[仓库与 README](https://github.com/sybil-solutions/local-studio)，阅读于 2027 年 1 月 2 日。",
          "[3.0.3 版本](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)，阅读于 2027 年 1 月 2 日。",
          "[官网](https://localstudio.ai)与[隐私页面](https://localstudio.ai/privacy)，阅读于 2027 年 1 月 2 日。",
          "[遥测文档](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)与[控制器文档](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)，阅读于 2027 年 1 月 2 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review): 上游应用。",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review): 开源编程代理。",
          "[OpenHands 评测](/zh/power-local-llm/openhands-review): 代理平台。",
          "[本地 AI 软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-ar.webp",
    "title": "مراجعة Local Studio: وكلاء برمجة على نماذجك وأجهزتك",
    "seoTitle": "مراجعة Local Studio: وكلاء برمجة على نماذجك الخاصة",
    "intro": "Local Studio تطبيق سطح مكتب مجاني برخصة MIT من Sybil Solutions يشغّل وكلاء البرمجة على نماذج تقدّمها أجهزتك. وهو مبني على [T3 Code](https://github.com/pingdotgg/t3code). أحدث إصدار هو [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3) بتاريخ 5 أكتوبر 2026، واستمر التطوير في 26 أكتوبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/sybil-solutions/local-studio) و[الموقع الرسمي](https://localstudio.ai)، قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    "metaDescription": "مراجعة Local Studio: تطبيق مجاني يشغّل وكلاء البرمجة على خوادم نماذجك، مع بوابة واحدة تجمع أجهزتك. مبني على T3 Code.",
    "twitterDescription": "Local Studio: وكلاء برمجة على خوادم نماذجك وأجهزتك. مجاني، MIT.",
    "audience": "المطورون الذين يقدّمون نماذجهم بأنفسهم ويريدون أن يستخدمها وكلاء البرمجة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Local Studio",
    "targetKeywords": [
      "مراجعة Local Studio",
      "local studio sybil solutions",
      "وكلاء برمجة نماذج محلية",
      "t3 code نماذج محلية",
      "وكيل برمجة vllm",
      "بوابة استدلال محلية",
      "تطبيق local studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يجمع Local Studio وكلاء البرمجة وخوادم نماذجك في تطبيق واحد.** **وحدة تحكم مدمجة تضم نماذج أجهزتك خلف بوابة واحدة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Local Studio وكلاء البرمجة على نماذج محلية؟",
        "answer": "نعم بحسب المطوّر: يتصل بـ vLLM وSGLang وllama.cpp وغيرها من الخوادم التي تعرض قائمة نماذج، ويضيف وكيلَي Pi وOh My Pi.",
        "bullets": [
          "مثبّتات لأنظمة macOS وWindows وLinux.",
          "مجاني ومفتوح المصدر برخصة MIT.",
          "يحتاج إلى أداة وكيل واحدة على الأقل مثبّتة ومسجَّل الدخول إليها.",
          "يمكن متابعة الجلسات من الهاتف عبر تطبيق T3 Code أو المتصفح."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Local Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي Local Studio؟",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "الحصول عليها",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Local Studio تطبيق سطح مكتب لتشغيل وكلاء البرمجة على خوادم نماذجك."
          },
          {
            "type": "plain-terms",
            "text": "تبقى النماذج على أجهزتك وتوجّه الوكيل من نافذة واحدة أو من هاتفك."
          }
        ],
        "items": [
          "الصيانة: صدر 3.0.3 في 5 أكتوبر 2026 واستمر التطوير في 26 أكتوبر 2026.",
          "النماذج: أي خادم على أجهزتك يعرض النماذج على طريقة OpenAI.",
          "الوكلاء: Pi وOh My Pi وCodex وClaude وCursor وGrok وOpenCode وAntigravity.",
          "الأصل: تفرّع يتابع T3 Code عن قرب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وقائمة الإصدارات والموقع، قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُقَس."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Local Studio",
        "content": "**تحقّق مما يُرسل وما يُثبَّت والحسابات المطلوبة.**",
        "items": [
          "بيانات الاستخدام: تذكر [الوثيقة الموروثة من T3 Code](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) أن أحداث الاستخدام تُرسل افتراضيًا إلى PostHog دون المطالبات أو محتوى الملفات؛ اضبط `T3CODE_TELEMETRY_ENABLED=false` قبل التشغيل لإيقافها.",
          "الوكلاء السحابيون: ترسل Codex أو Claude أو Cursor المسجّلة بحساباتها مطالباتك وشيفرتك إلى تلك الخدمات.",
          "الأجهزة البعيدة: يجري التثبيت بنقرة واحدة عبر SSH على أجهزتك في Tailscale، وتستخدم [وحدة التحكم](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md) مفتاحًا مشتركًا يجب إبقاؤه سريًا.",
          "Windows: يذكر المطوّر أن إصدارات ويندوز غير موقّعة بعد، فيطلب SmartScreen التأكيد.",
          "الترقية من 2.x: الإصدار 3.0 إعادة بناء يستخدم مجلد بيانات جديدًا ويستبدل وحدة تحكم أقدم على المنفذ نفسه."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "ما هي Local Studio؟",
        "content": [
          "**Local Studio تفرّع خفيف من T3 Code لمن يشغّلون نماذجهم.** وينسب المطوّر واجهة الوكلاء والطرفية وإدارة الشيفرة وتطبيق الهاتف إلى فريق T3 Tools.",
          "يضيف وكيلَي Pi وOh My Pi ووحدة تحكم لخوادم الاستدلال المحلية وعرضًا للأجهزة على شبكة Tailscale. تنشره [Sybil Solutions](https://www.sybilsolutions.ai/about) التي تصف نفسها بأن مقرها الولايات المتحدة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليها",
        "content": "**نزّل المثبّت من صفحة الإصدارات ثم سجّل الدخول إلى وكيل واحد على الأقل.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS",
            "التفاصيل": "ملف DMG لمعالجات Apple Silicon وIntel، موقّع وموثّق"
          },
          {
            "البند": "Windows x64",
            "التفاصيل": "مثبّت EXE"
          },
          {
            "البند": "Linux",
            "التفاصيل": "AppImage و`.deb` لمعماريتي x64 وarm64"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[الإصدار 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio)، ‏MIT"
          }
        ],
        "note": "تُحفظ الإعدادات وبيانات وحدة التحكم في `~/.local-studio-t3`."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من وصف المطوّر، ولم تُختبر هنا.**",
        "items": [
          "**البوابة:** عنوان واحد متوافق مع OpenAI وAnthropic لنماذج كل الأجهزة المرتبطة.",
          "**قائمة الأجهزة:** العثور على أجهزة الشبكة وربط وحدة تحكم أو تثبيتها.",
          "**وصفات النماذج:** تشغيلها على معالجات NVIDIA الرسومية المتاحة وتنزيل الأوزان.",
          "**المشاركة:** نشر إعداد خادم يعمل في سجل عام، بعد تأكيدك فقط.",
          "**الهاتف:** إقران تطبيق T3 Code أو متصفح عبر الشبكة أو Tailscale."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [صفحة الخصوصية](https://localstudio.ai/privacy)، تبقى النماذج وبيانات اعتماد الوكلاء وملفات المشروع ونشاط الطرفية على الأنظمة التي تختارها.** ولا تستمع وحدة التحكم إلا على جهازك ما لم تغيّر ذلك؛ أما وحدات التحكم المثبّتة على أجهزة أخرى فتستمع على عنوان Tailscale الخاص بها.",
          "وعلى نحو منفصل، تتضمن الأحداث الموصوفة في [وثيقة القياس](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) المزوّد واسم النموذج والمدة ومجموع الرموز، مرتبطة بمعرّف مجزّأ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع نفسه. لم يراقب PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "التطبيق الأصلي، موجّه لحسابات الوكلاء"
          },
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "الوكيل مجاني والنماذج المدفوعة اختيارية",
            "الفرق الأساسي": "وكيل برمجة للطرفية وسطح المكتب"
          },
          {
            "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "منصة وكلاء لمهام البرمجيات"
          }
        ],
        "note": "اختر بحسب مكان تشغيل نماذجك وعدد أجهزتك. لم تُختبر مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Local Studio مجاني؟",
            "a": "نعم، برخصة MIT؛ وقد تفرض الوكلاء أو النماذج السحابية المتصلة رسومها الخاصة."
          },
          {
            "q": "هل أحتاج إلى معالج NVIDIA رسومي؟",
            "a": "فقط لتشغيل وصفات النماذج من التطبيق؛ ويمكنه الاتصال بخوادم تشغّلها بالفعل."
          },
          {
            "q": "هل هناك حد أدنى لحجم النموذج؟",
            "a": "لا يذكر المطوّر نموذجًا أدنى."
          },
          {
            "q": "هل هو نفسه LM Studio؟",
            "a": "لا، هما مشروعان منفصلان؛ وبحسب موقعه يمكن ربط LM Studio كخادم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Local Studio المطورين الذين تقدّم أجهزتهم النماذج ويريدون أن يستخدمها وكلاء البرمجة. أوقف أحداث الاستخدام إن شئت، وجرّبه أولًا على مشروع اختباري."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/sybil-solutions/local-studio)، قُرئا في 2 يناير 2027.",
          "[الإصدار 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)، قُرئ في 2 يناير 2027.",
          "[الموقع الرسمي](https://localstudio.ai) و[صفحة الخصوصية](https://localstudio.ai/privacy)، قُرئا في 2 يناير 2027.",
          "[وثيقة القياس](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md) و[وثيقة وحدة التحكم](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)، قُرئتا في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review): التطبيق الأصلي.",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review): وكيل برمجة مفتوح المصدر.",
          "[مراجعة OpenHands](/ar/power-local-llm/openhands-review): منصة وكلاء.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "originalSource": "https://localstudio.ai",
    "nugget": {
      "angle": "one gateway over the model servers on every machine you own",
      "fact": "Local Studio bundles a controller that finds vLLM, SGLang, llama.cpp and other /v1/models servers on your machines and exposes them through one OpenAI and Anthropic compatible gateway.",
      "sourceUrl": "https://github.com/sybil-solutions/local-studio",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/local-studio-review-hero-ko.webp",
    "title": "Local Studio 리뷰: 내 모델과 컴퓨터로 돌리는 코딩 에이전트",
    "seoTitle": "Local Studio 리뷰: 내 모델로 돌리는 코딩 에이전트",
    "intro": "Local Studio는 Sybil Solutions가 만든 MIT 라이선스 무료 데스크톱 앱으로, 내 컴퓨터에서 제공하는 모델로 코딩 에이전트를 실행합니다. [T3 Code](https://github.com/pingdotgg/t3code)를 바탕으로 합니다. 최신 버전은 2026년 10월 5일 자 [3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)이며 2026년 10월 26일에도 개발이 이어졌습니다. 이 글은 2027년 1월 2일에 읽은 [저장소](https://github.com/sybil-solutions/local-studio)와 [공식 사이트](https://localstudio.ai)를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Local Studio 리뷰: 내 모델 서버로 코딩 에이전트를 실행하는 무료 앱. 여러 컴퓨터를 하나의 게이트웨이로 묶으며 T3 Code 기반입니다.",
    "twitterDescription": "Local Studio: 내 모델 서버와 컴퓨터로 돌리는 코딩 에이전트. 무료, MIT.",
    "audience": "직접 모델을 제공하며 코딩 에이전트가 그 모델을 쓰게 하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Studio 리뷰",
    "targetKeywords": [
      "Local Studio 리뷰",
      "local studio sybil solutions",
      "로컬 모델 코딩 에이전트",
      "t3 code 로컬 모델",
      "vllm 코딩",
      "로컬 추론 게이트웨이",
      "local studio 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Local Studio는 코딩 에이전트와 내 모델 서버를 한 앱에 모읍니다.** **내장 컨트롤러가 여러 컴퓨터의 모델을 하나의 게이트웨이로 묶습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Local Studio는 로컬 모델로 코딩 에이전트를 실행할 수 있습니까?",
        "answer": "개발사에 따르면 가능합니다. vLLM, SGLang, llama.cpp와 모델 목록을 제공하는 다른 서버에 연결하고 Pi와 Oh My Pi 에이전트를 추가합니다.",
        "bullets": [
          "macOS, Windows, Linux용 설치 파일.",
          "MIT 라이선스의 무료 오픈 소스.",
          "에이전트 명령줄 도구를 하나 이상 설치하고 로그인해야 합니다.",
          "휴대전화는 T3 Code 앱이나 브라우저로 작업을 확인합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Local Studio 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Local Studio란?",
        "anchor": "what-is-local-studio"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Local Studio는 내 모델 서버로 코딩 에이전트를 실행하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델은 내 컴퓨터에 두고, 한 창이나 휴대전화에서 에이전트를 지휘합니다."
          }
        ],
        "items": [
          "유지 관리: 3.0.3은 2026년 10월 5일에 나왔고 2026년 10월 26일에도 개발되었습니다.",
          "모델: OpenAI 방식으로 목록을 제공하는 내 컴퓨터의 서버.",
          "에이전트: Pi, Oh My Pi, Codex, Claude, Cursor, Grok, OpenCode, Antigravity.",
          "출처: T3 Code를 가깝게 따르는 포크입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 저장소, 릴리스 목록, 사이트를 바탕으로 합니다. 설치나 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Local Studio 설치 전에",
        "content": "**무엇이 전송되고 설치되며 어떤 계정이 필요한지 확인하십시오.**",
        "items": [
          "사용 데이터: [T3 Code에서 이어받은 문서](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)에 따르면 사용 이벤트가 기본적으로 PostHog로 전송됩니다(프롬프트와 파일 내용은 제외). 시작 전에 `T3CODE_TELEMETRY_ENABLED=false`를 설정하면 꺼집니다.",
          "클라우드 에이전트: 각자 계정으로 로그인한 Codex, Claude, Cursor는 프롬프트와 코드를 해당 서비스로 보냅니다.",
          "원격 컴퓨터: 원클릭 설치는 Tailscale 기기에 SSH로 실행됩니다. [컨트롤러](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md)의 공유 키는 비밀로 유지하십시오.",
          "Windows: 개발사에 따르면 Windows 빌드는 아직 코드 서명이 없어 SmartScreen이 확인을 요청합니다.",
          "2.x에서 전환: 3.0은 새로 만든 버전으로 새 데이터 폴더를 쓰며 같은 포트의 이전 컨트롤러를 대체합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-local-studio",
        "title": "Local Studio란?",
        "content": [
          "**Local Studio는 직접 모델을 돌리는 사람을 위한 가벼운 T3 Code 포크입니다.** 개발사는 에이전트 화면, 터미널, 소스 관리, 모바일 앱이 T3 Tools 팀의 작업이라고 밝힙니다.",
          "Pi와 Oh My Pi, 로컬 추론 서버용 컨트롤러, Tailscale 네트워크의 기기 목록을 더합니다. 미국 소재라고 소개하는 [Sybil Solutions](https://www.sybilsolutions.ai/about)가 공개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**릴리스 페이지에서 설치 파일을 받고 에이전트 하나 이상에 로그인합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "Apple Silicon·Intel용 DMG(서명 및 공증)"
          },
          {
            "항목": "Windows x64",
            "내용": "EXE 설치 파일"
          },
          {
            "항목": "Linux",
            "내용": "x64·arm64용 AppImage와 `.deb`"
          },
          {
            "항목": "다운로드",
            "내용": "[릴리스 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3)"
          },
          {
            "항목": "웹사이트",
            "내용": "[localstudio.ai](https://localstudio.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[sybil-solutions/local-studio](https://github.com/sybil-solutions/local-studio), MIT"
          }
        ],
        "note": "설정과 컨트롤러 데이터는 `~/.local-studio-t3`에 저장됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 개발사의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**게이트웨이:** 연결된 모든 컴퓨터의 모델을 OpenAI·Anthropic 호환 주소 하나로 제공합니다.",
          "**기기 목록:** tailnet의 기기를 찾아 컨트롤러를 연결하거나 설치합니다.",
          "**모델 레시피:** 비어 있는 NVIDIA GPU에서 실행하고 가중치를 받습니다.",
          "**공유:** 작동하는 서버 구성을 확인 후에만 공개 레지스트리에 올립니다.",
          "**휴대전화:** 네트워크나 Tailscale로 T3 Code 앱이나 브라우저를 연결합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 페이지](https://localstudio.ai/privacy)에 따르면 모델, 에이전트 인증 정보, 프로젝트 파일, 터미널 활동은 선택한 시스템에 남습니다.** 컨트롤러는 설정을 바꾸지 않으면 내 컴퓨터에서만 수신합니다. 다른 컴퓨터에 설치한 컨트롤러는 해당 Tailscale 주소에서 수신합니다.",
          "이와 별도로 [원격 측정 문서](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)의 사용 이벤트에는 제공업체, 모델 이름, 소요 시간, 토큰 합계가 포함되며 해시 처리된 식별자에 연결됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 자체 설명입니다. PromptQuorum은 네트워크 트래픽을 관찰하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "원본 앱, 에이전트 계정용"
          },
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "에이전트 무료, 유료 모델은 선택",
            "주요 차이": "터미널·데스크톱 코딩 에이전트"
          },
          {
            "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "소프트웨어 작업용 에이전트 플랫폼"
          }
        ],
        "note": "모델을 어디서 돌리고 컴퓨터가 몇 대인지에 따라 고르십시오. 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Local Studio는 무료입니까?",
            "a": "네, MIT 라이선스입니다. 연결한 에이전트나 클라우드 모델은 별도 요금이 있을 수 있습니다."
          },
          {
            "q": "NVIDIA GPU가 필요합니까?",
            "a": "앱에서 모델 레시피를 실행할 때만 필요하며, 이미 돌리는 서버에도 연결됩니다."
          },
          {
            "q": "최소 모델 크기가 있습니까?",
            "a": "개발사는 최소 모델을 밝히지 않았습니다."
          },
          {
            "q": "LM Studio와 같은 것입니까?",
            "a": "아니요, 별개의 프로젝트입니다. 사이트에 따르면 LM Studio를 서버로 연결할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Local Studio는 모델을 제공하는 컴퓨터가 있고 코딩 에이전트가 이를 쓰게 하려는 개발자에게 맞습니다. 원하면 사용 이벤트를 끄고, 한국어 주석이 있는 코드를 다루기 전에 시험 프로젝트에서 먼저 써 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/sybil-solutions/local-studio), 2027년 1월 2일 확인.",
          "[릴리스 3.0.3](https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3), 2027년 1월 2일 확인.",
          "[공식 사이트](https://localstudio.ai)와 [개인정보 페이지](https://localstudio.ai/privacy), 2027년 1월 2일 확인.",
          "[원격 측정 문서](https://github.com/sybil-solutions/local-studio/blob/main/docs/user/telemetry.md)와 [컨트롤러 문서](https://github.com/sybil-solutions/local-studio/blob/main/docs/local-studio/controller.md), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review): 원본 앱.",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review): 오픈 소스 코딩 에이전트.",
          "[OpenHands 리뷰](/ko/power-local-llm/openhands-review): 에이전트 플랫폼.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
