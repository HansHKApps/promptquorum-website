// PenguinHarness Review
// Slug: penguinharness-review
// Sources read 2027-01-01, no hands-on testing. Fact file: docs/name-search-facts/penguinharness.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-en.webp",
    "originalSource": "https://penguin.ooo",
    "nugget": {
      "angle": "a desktop app that opens without terminal and can point at a local Ollama or vLLM server",
      "fact": "The repository ships an Ollama skill and a vLLM group that defaults to a server on the same machine; no model credentials are built in.",
      "sourceUrl": "https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md",
      "readDate": "2027-01-01"
    },
    "title": "PenguinHarness Review: A Desktop Agent App for Your Own Models",
    "seoTitle": "PenguinHarness Review: An Agent App for Your Own Models",
    "intro": "PenguinHarness is an open-source agent platform by Prism Shadow with a desktop app, a web app, a command line and an SDK. The latest stable release we found is version 0.2.23 of 16 December 2026 ([releases](https://github.com/Prism-Shadow/penguin-harness/releases)), and the code was still being changed on 1 January 2027. PromptQuorum read the site and repository on 1 January 2027 and has not installed or run it.",
    "metaDescription": "PenguinHarness review: Apache-2.0 agent desktop app, web app and CLI for cloud or self-served models. Setup, data flow, limits and alternatives.",
    "twitterDescription": "PenguinHarness runs AI agents from a desktop app, web app or CLI, with cloud providers or your own Ollama or vLLM server.",
    "audience": "Developers and technical users who want to build and run agents with their own model keys or servers",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness Review",
    "targetKeywords": [
      "penguinharness review",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "agent desktop app open source",
      "penguinharness ollama",
      "self improving agent harness",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness is a free, Apache-2.0 platform for building and running AI agents on your computer or server.** **The agents run where you install it, but the prompts go to whichever model you connect.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can PenguinHarness run with a local model?",
        "answer": "Yes, according to its repository: you can add an Ollama, vLLM or other OpenAI-compatible server. The preset catalogue mostly lists cloud providers.",
        "bullets": [
          "Agents can use a browser and desktop apps.",
          "No model credentials are built in.",
          "Apache-2.0 licence."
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
        "label": "Before You Install PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is PenguinHarness?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local or Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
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
            "text": "PenguinHarness is an open-source agent harness that puts many agent apps on one shared base with memory, tools and cost tracking."
          },
          {
            "type": "plain-terms",
            "text": "It is a workbench where AI agents read files, run commands and browse for you."
          }
        ],
        "items": [
          "Version 0.2.23 is a pre-1.0 release.",
          "Installers for macOS 11 or newer, Windows 10 or newer and 64-bit Linux.",
          "Maker: Prism Shadow; we found no statement of its country.",
          "The app itself is free; model use is billed by the provider you choose."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install PenguinHarness",
        "content": "**Check four things: where your prompts go, what agents may touch, the missing privacy policy and the project’s age.**",
        "items": [
          "We found no privacy policy or terms page on [penguin.ooo](https://penguin.ooo). Decide without one, or ask the maker first.",
          "Agents can run commands and operate a browser and desktop programs. The [settings documentation](https://penguin.ooo/docs/settings) describes a sandbox that needs a backend on your system; review the permission mode before a first task.",
          "The [security policy](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) says the project is pre-1.0 and fixes arrive only in the next release. The repository was created in July 2026.",
          "The app’s interface is listed in English and Chinese."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "What Is PenguinHarness?",
        "content": [
          "**PenguinHarness gives agents a shared home: an app centre, a plugin market with Skills and MCP servers, memory you can edit, scheduled tasks and a cost overview.**",
          "Its maker also describes self-improvement methods that revise an agent’s prompts and tools against benchmarks while the model stays the same."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**The desktop installer needs no terminal; servers and developers can use one command, npm or Docker.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "Details": "[penguin.ooo/download](https://penguin.ooo/download): .dmg, .exe, .deb or AppImage"
          },
          {
            "Item": "Command line",
            "Details": "Install script or npm package @prismshadow/penguin-cli (Node 24 or newer)"
          },
          {
            "Item": "Server",
            "Details": "Docker, described in the documentation"
          },
          {
            "Item": "Website",
            "Details": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "Item": "Privacy policy",
            "Details": "None found"
          },
          {
            "Item": "Source code",
            "Details": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "The macOS and Windows builds are signed according to the documentation."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local or Cloud",
        "content": "**Your model choice decides the data path.** Data, including conversations and keys, is kept in a folder on the machine. Prompts and file contents an agent reads go to the provider you connect, which can be a cloud service or a server you run. The maker also offers its own gateway, Penguin Go, as one of the providers. The web interface asks GitHub or a mirror for new versions; the [source code](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) shows that PENGUIN_UPDATE_CHECK=off disables that.",
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s material, not from monitoring network traffic."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages and repository; none has been tested here.**",
        "items": [
          "**Browser and computer use** by agents.",
          "**Apps from one sentence**, which an agent builds and versions.",
          "**Providers:** a built-in catalogue plus custom OpenAI-protocol endpoints.",
          "**Local serving:** the Ollama skill names Qwen3.5 0.8B as a small default ([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Price and Licence",
        "content": "**The software is free under Apache-2.0.**",
        "items": [
          "Model tokens are paid to the provider you choose.",
          "A local server avoids token fees but needs suitable hardware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices and terms are as published on 1 January 2027 and can change. This is not legal advice."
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
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Goose](/power-local-llm/goose-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free",
            "Key difference": "Established agent for coding and automation"
          },
          {
            "App": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Agent workflows with chat-app control"
          },
          {
            "App": "[OpenWork](/power-local-llm/openwork-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free and paid tiers",
            "Key difference": "Agents on your own files, built on OpenCode"
          },
          {
            "App": "[OpenHuman](/power-local-llm/openhuman-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free",
            "Key difference": "Agent with memory and many app integrations"
          }
        ],
        "note": "Facts from the PromptQuorum directory records. None of these apps was tested against PenguinHarness."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an API key?",
            "a": "You need a model: a provider key, a connected account or your own server."
          },
          {
            "q": "Is it only for developers?",
            "a": "The desktop app avoids the terminal, but choosing models and permissions takes technical judgement."
          },
          {
            "q": "Does it work offline?",
            "a": "With a local model server the model calls stay local; installation, updates and web tools still use the network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PenguinHarness is worth a look for technical users who want an open agent workbench with a desktop app and freedom to pick models, including their own. Wait if you need a published privacy policy, a stable 1.0 or an interface in languages other than English and Chinese."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[Models](https://penguin.ooo/docs/models) · [Desktop guide](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [security policy](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local AI Agents](/power-local-llm/best-local-ai-agents)",
          "[Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source)",
          "[Goose Review](/power-local-llm/goose-review)",
          "[OpenClaw Review](/power-local-llm/openclaw-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "PenguinHarness Review: A Desktop Agent App for Your Own Models",
      "description": "PenguinHarness review: Apache-2.0 agent desktop app, web app and CLI for cloud or self-served models. Setup, data flow, limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/penguinharness-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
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
        "audienceType": "Developers and technical users who want to build and run agents with their own model keys or servers"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "PenguinHarness"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Agent frameworks"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/penguinharness-review"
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
          "name": "PenguinHarness Review",
          "item": "https://www.promptquorum.com/power-local-llm/penguinharness-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-de.webp",
    "title": "PenguinHarness Review: Agenten-App für eigene Modelle",
    "seoTitle": "PenguinHarness Review: Agenten-App für eigene Modelle",
    "intro": "PenguinHarness ist eine Open-Source-Agentenplattform von Prism Shadow mit Desktop-App, Web-App, Kommandozeile und SDK. Die neueste stabile Version, die wir gefunden haben, ist 0.2.23 vom 16. Dezember 2026 ([Releases](https://github.com/Prism-Shadow/penguin-harness/releases)); am Code wurde noch am 1. Januar 2027 gearbeitet. PromptQuorum hat Website und Repository am 1. Januar 2027 gelesen und die Software weder installiert noch ausgeführt.",
    "metaDescription": "PenguinHarness Review: Agenten-Desktop-App, Web-App und CLI unter Apache 2.0 für Cloud- oder eigene Modelle. Einrichtung, Datenfluss, Alternativen.",
    "twitterDescription": "PenguinHarness führt KI-Agenten per Desktop-App, Web-App oder CLI aus, mit Cloud-Anbietern oder eigenem Ollama- bzw. vLLM-Server.",
    "audience": "Für Entwickler und technisch versierte Nutzer, die Agenten mit eigenen Modellschlüsseln oder Servern bauen möchten",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness Review",
    "targetKeywords": [
      "penguinharness review",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "agenten desktop app open source",
      "penguinharness ollama",
      "selbstverbessernde agenten",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness ist eine kostenlose Plattform unter Apache 2.0, um KI-Agenten auf dem eigenen Rechner oder Server zu bauen und auszuführen.** **Die Agenten laufen dort, wo Sie installieren, doch die Eingaben gehen an das angeschlossene Modell.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PenguinHarness mit einem lokalen Modell?",
        "answer": "Laut Repository ja: Man kann einen Ollama-, vLLM- oder anderen OpenAI-kompatiblen Server hinzufügen. Der voreingestellte Katalog listet vor allem Cloud-Anbieter.",
        "bullets": [
          "Agenten können Browser und Desktop-Programme bedienen.",
          "Zugangsdaten für Modelle sind nicht eingebaut.",
          "Apache-2.0-Lizenz."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist PenguinHarness?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Lokal oder Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Alternativen",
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
            "text": "PenguinHarness ist eine Open-Source-Umgebung, in der viele Agenten-Apps eine gemeinsame Basis mit Gedächtnis, Werkzeugen und Kostenübersicht teilen."
          },
          {
            "type": "plain-terms",
            "text": "Eine Werkbank, auf der KI-Agenten für Sie Dateien lesen, Befehle ausführen und im Web arbeiten."
          }
        ],
        "items": [
          "Version 0.2.23 ist eine Fassung vor 1.0.",
          "Installer für macOS 11 oder neuer, Windows 10 oder neuer und Linux (64 Bit).",
          "Hersteller: Prism Shadow; eine Angabe zum Land haben wir nicht gefunden.",
          "Die App ist kostenlos; Modellnutzung rechnet der gewählte Anbieter ab."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von PenguinHarness",
        "content": "**Prüfen Sie vier Dinge: Ziel Ihrer Eingaben, Rechte der Agenten, fehlende Datenschutzerklärung und Alter des Projekts.**",
        "items": [
          "Auf [penguin.ooo](https://penguin.ooo) haben wir weder Datenschutzerklärung noch Nutzungsbedingungen gefunden. Entscheiden Sie ohne diese oder fragen Sie vorher beim Hersteller nach.",
          "Agenten können Befehle ausführen und Browser sowie Programme bedienen. Die [Einstellungsdoku](https://penguin.ooo/docs/settings) beschreibt eine Sandbox, die auf Ihrem System ein Backend braucht; prüfen Sie den Berechtigungsmodus vor der ersten Aufgabe.",
          "Laut [Sicherheitsrichtlinie](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) ist das Projekt vor Version 1.0, Korrekturen kommen erst mit der nächsten Version. Das Repository entstand im Juli 2026.",
          "Die Oberfläche ist für Englisch und Chinesisch angegeben."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "Was ist PenguinHarness?",
        "content": [
          "**PenguinHarness gibt Agenten ein gemeinsames Zuhause: App-Center, Plugin-Markt mit Skills und MCP-Servern, bearbeitbares Gedächtnis, geplante Aufgaben und Kostenübersicht.**",
          "Der Hersteller beschreibt außerdem Selbstverbesserungsverfahren, die Prompts und Werkzeuge eines Agenten anhand von Benchmarks überarbeiten, während das Modell gleich bleibt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Der Desktop-Installer braucht kein Terminal; für Server und Entwickler gibt es einen Befehl, npm oder Docker.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Details": "[penguin.ooo/download](https://penguin.ooo/download): .dmg, .exe, .deb oder AppImage"
          },
          {
            "Punkt": "Kommandozeile",
            "Details": "Installationsskript oder npm-Paket @prismshadow/penguin-cli (ab Node 24)"
          },
          {
            "Punkt": "Server",
            "Details": "Docker, in der Dokumentation beschrieben"
          },
          {
            "Punkt": "Website",
            "Details": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "Keine Erklärung gefunden"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "Laut Dokumentation sind die Builds für macOS und Windows signiert."
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokal oder Cloud",
        "content": "**Die Modellwahl bestimmt den Datenweg.** Gespräche und Schlüssel liegen in einem Ordner auf dem Rechner. Eingaben und von Agenten gelesene Dateiinhalte gehen an den angeschlossenen Anbieter, also an einen Cloud-Dienst oder an Ihren eigenen Server. Der Hersteller bietet mit Penguin Go auch ein eigenes Gateway als Anbieter an. Die Weboberfläche fragt bei GitHub oder einem Spiegelserver nach neuen Versionen; laut [Quellcode](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) schaltet PENGUIN_UPDATE_CHECK=off das ab.",
        "callouts": [
          {
            "type": "note",
            "text": "Diese Angaben stammen aus dem Material des Herstellers, nicht aus einer Messung des Netzwerkverkehrs."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen aus den Seiten und dem Repository des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Browser- und Computersteuerung** durch Agenten.",
          "**Apps aus einem Satz**, die ein Agent baut und versioniert.",
          "**Anbieter:** eingebauter Katalog plus eigene Endpunkte mit OpenAI-Protokoll.",
          "**Lokaler Betrieb:** Die Ollama-Anleitung nennt Qwen3.5 0.8B als kleinen Standard ([Skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": "**Die Software ist unter Apache 2.0 kostenlos.**",
        "items": [
          "Modell-Token zahlt man an den gewählten Anbieter.",
          "Ein lokaler Server spart Token-Gebühren, braucht aber passende Hardware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preise und Bedingungen mit Stand 1. Januar 2027; Änderungen sind möglich. Keine Rechtsberatung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Goose](/de/power-local-llm/goose-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos",
            "Wichtigster Unterschied": "Etablierter Agent für Code und Automatisierung"
          },
          {
            "App": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Agenten-Workflows mit Steuerung per Chat-App"
          },
          {
            "App": "[OpenWork](/de/power-local-llm/openwork-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlose und bezahlte Stufen",
            "Wichtigster Unterschied": "Agenten für eigene Dateien auf OpenCode-Basis"
          },
          {
            "App": "[OpenHuman](/de/power-local-llm/openhuman-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos",
            "Wichtigster Unterschied": "Agent mit Gedächtnis und vielen Integrationen"
          }
        ],
        "note": "Angaben aus dem PromptQuorum-Verzeichnis. Keine dieser Apps wurde gegen PenguinHarness getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich einen API-Schlüssel?",
            "a": "Sie brauchen ein Modell: Anbieterschlüssel, verbundenes Konto oder eigenen Server."
          },
          {
            "q": "Ist es nur für Entwickler?",
            "a": "Die Desktop-App kommt ohne Terminal aus, doch Modellwahl und Rechte verlangen technisches Urteil."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Mit lokalem Modellserver bleiben die Modellaufrufe lokal; Installation, Updates und Web-Werkzeuge nutzen weiter das Netz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "PenguinHarness lohnt einen Blick für technisch Versierte, die eine offene Agenten-Werkbank mit Desktop-App und freier Modellwahl suchen. Wer eine veröffentlichte Datenschutzerklärung, eine stabile 1.0 oder eine deutsche Oberfläche braucht, sollte warten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[Modelle](https://penguin.ooo/docs/models) · [Desktop-Anleitung](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [Sicherheitsrichtlinie](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Beste lokale KI-Agenten](/de/power-local-llm/best-local-ai-agents)",
          "[Open-Source-KI-Agenten](/de/power-local-llm/best-local-ai-agents-open-source)",
          "[Goose Review](/de/power-local-llm/goose-review)",
          "[OpenClaw Review](/de/power-local-llm/openclaw-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-es.webp",
    "title": "PenguinHarness: reseña de la app de agentes con tus modelos",
    "seoTitle": "PenguinHarness reseña: agentes con tus propios modelos",
    "intro": "PenguinHarness es una plataforma de agentes de código abierto de Prism Shadow con app de escritorio, app web, línea de comandos y SDK. La última versión estable que encontramos es la 0.2.23 del 16 de diciembre de 2026 ([publicaciones](https://github.com/Prism-Shadow/penguin-harness/releases)) y el código seguía cambiando el 1 de enero de 2027. PromptQuorum leyó la web y el repositorio el 1 de enero de 2027 y no la ha instalado ni ejecutado.",
    "metaDescription": "Reseña de PenguinHarness: app de agentes, web y CLI con licencia Apache 2.0 para modelos en la nube o propios. Instalación, datos y alternativas.",
    "twitterDescription": "PenguinHarness ejecuta agentes de IA desde escritorio, web o CLI, con proveedores en la nube o tu propio servidor Ollama o vLLM.",
    "audience": "Desarrolladores y usuarios técnicos que quieren crear y ejecutar agentes con sus propias claves o servidores",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness reseña",
    "targetKeywords": [
      "penguinharness reseña",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "app de agentes código abierto",
      "penguinharness ollama",
      "agentes que se mejoran solos",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness es una plataforma gratuita con licencia Apache 2.0 para crear y ejecutar agentes de IA en tu equipo o servidor.** **Los agentes corren donde la instales, pero las consultas van al modelo que conectes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿PenguinHarness funciona con un modelo local?",
        "answer": "Sí, según su repositorio: puedes añadir un servidor Ollama, vLLM u otro compatible con OpenAI. El catálogo predefinido incluye sobre todo proveedores en la nube.",
        "bullets": [
          "Los agentes pueden usar navegador y programas.",
          "No trae credenciales de modelos.",
          "Licencia Apache 2.0."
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
        "label": "Antes de instalar PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es PenguinHarness?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Local o nube",
        "anchor": "privacy"
      },
      {
        "label": "Funciones según el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenguinHarness es un entorno de agentes de código abierto donde muchas apps comparten memoria, herramientas y control de costes."
          },
          {
            "type": "plain-terms",
            "text": "Es un taller donde agentes de IA leen archivos, ejecutan órdenes y navegan por ti."
          }
        ],
        "items": [
          "La versión 0.2.23 es anterior a la 1.0.",
          "Instaladores para macOS 11 o posterior, Windows 10 o posterior y Linux de 64 bits.",
          "Fabricante: Prism Shadow; no encontramos ninguna indicación de su país.",
          "La app es gratis; el uso del modelo lo cobra el proveedor que elijas."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar PenguinHarness",
        "content": "**Revisa cuatro cosas: a dónde van tus consultas, qué pueden tocar los agentes, la falta de política de privacidad y la edad del proyecto.**",
        "items": [
          "No encontramos política de privacidad ni condiciones en [penguin.ooo](https://penguin.ooo). Decide sin ellas o pregunta antes al fabricante.",
          "Los agentes pueden ejecutar órdenes y manejar el navegador y programas. La [documentación de ajustes](https://penguin.ooo/docs/settings) describe un entorno aislado que necesita un backend en tu sistema; revisa el modo de permisos antes de la primera tarea.",
          "La [política de seguridad](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) indica que el proyecto es anterior a la 1.0 y las correcciones llegan solo en la siguiente versión. El repositorio se creó en julio de 2026.",
          "La interfaz figura en inglés y chino."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "¿Qué es PenguinHarness?",
        "content": [
          "**PenguinHarness da a los agentes una casa común: centro de apps, mercado de complementos con Skills y servidores MCP, memoria editable, tareas programadas y resumen de costes.**",
          "El fabricante describe además métodos de mejora automática que revisan los prompts y herramientas de un agente con bancos de pruebas sin cambiar el modelo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**El instalador de escritorio no necesita terminal; para servidores y desarrolladores hay un comando, npm o Docker.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Escritorio",
            "Detalles": "[penguin.ooo/download](https://penguin.ooo/download): .dmg, .exe, .deb o AppImage"
          },
          {
            "Elemento": "Línea de comandos",
            "Detalles": "Script de instalación o paquete npm @prismshadow/penguin-cli (Node 24 o posterior)"
          },
          {
            "Elemento": "Servidor",
            "Detalles": "Docker, descrito en la documentación"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "No se encontró política"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "Según la documentación, las compilaciones de macOS y Windows están firmadas."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local o nube",
        "content": "**El modelo que elijas decide el recorrido de los datos.** Las conversaciones y claves se guardan en una carpeta del equipo. Las consultas y el contenido de archivos que lee un agente van al proveedor conectado, que puede ser un servicio en la nube o tu propio servidor. El fabricante ofrece además su propia pasarela, Penguin Go, como proveedor. La interfaz web consulta GitHub o un espejo para ver si hay versiones nuevas; según el [código](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts), PENGUIN_UPDATE_CHECK=off lo desactiva.",
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede del material del fabricante, no de un análisis del tráfico de red."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el fabricante",
        "content": "**Estas funciones proceden de las páginas y el repositorio del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Uso del navegador y del ordenador** por los agentes.",
          "**Apps a partir de una frase**, que un agente construye y versiona.",
          "**Proveedores:** catálogo integrado y endpoints propios con protocolo OpenAI.",
          "**Modelos locales:** la guía de Ollama nombra Qwen3.5 0.8B como opción pequeña ([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Precio y licencia",
        "content": "**El software es gratuito bajo Apache 2.0.**",
        "items": [
          "Los tokens se pagan al proveedor elegido.",
          "Un servidor local evita esas tarifas, pero exige hardware adecuado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Precios y condiciones publicados a 1 de enero de 2027; pueden cambiar. Esto no es asesoramiento legal."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Goose](/es/power-local-llm/goose-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis",
            "Diferencia principal": "Agente consolidado para código y automatización"
          },
          {
            "App": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Flujos de agentes controlables desde apps de chat"
          },
          {
            "App": "[OpenWork](/es/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Planes gratis y de pago",
            "Diferencia principal": "Agentes sobre tus archivos, basado en OpenCode"
          },
          {
            "App": "[OpenHuman](/es/power-local-llm/openhuman-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis",
            "Diferencia principal": "Agente con memoria y muchas integraciones"
          }
        ],
        "note": "Datos del directorio de PromptQuorum. Ninguna de estas apps se ha comparado con PenguinHarness en pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una clave de API?",
            "a": "Necesitas un modelo: clave de proveedor, cuenta conectada o servidor propio."
          },
          {
            "q": "¿Es solo para desarrolladores?",
            "a": "La app de escritorio evita la terminal, pero elegir modelos y permisos exige criterio técnico."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Con un servidor de modelos local las llamadas al modelo se quedan en local; la instalación, las actualizaciones y las herramientas web siguen usando la red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "PenguinHarness merece atención si eres usuario técnico y quieres un taller de agentes abierto, con app de escritorio y libertad de modelos. Espera si necesitas una política de privacidad publicada, una 1.0 estable o una interfaz en español."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[Modelos](https://penguin.ooo/docs/models) · [Guía de escritorio](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [política de seguridad](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejores agentes de IA locales](/es/power-local-llm/best-local-ai-agents)",
          "[Agentes de IA de código abierto](/es/power-local-llm/best-local-ai-agents-open-source)",
          "[Reseña de Goose](/es/power-local-llm/goose-review)",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-fr.webp",
    "title": "PenguinHarness : des agents avec vos propres modèles",
    "seoTitle": "PenguinHarness avis : des agents avec vos modèles",
    "intro": "PenguinHarness est une plateforme d’agents open source de Prism Shadow avec application de bureau, application web, ligne de commande et SDK. La dernière version stable trouvée est la 0.2.23 du 16 décembre 2026 ([versions](https://github.com/Prism-Shadow/penguin-harness/releases)) et le code évoluait encore le 1er janvier 2027. PromptQuorum a lu le site et le dépôt le 1er janvier 2027 sans l’installer ni la lancer.",
    "metaDescription": "Avis PenguinHarness : application d’agents, web et CLI sous Apache 2.0 pour modèles cloud ou auto-hébergés. Installation, données et alternatives.",
    "twitterDescription": "PenguinHarness exécute des agents d’IA depuis le bureau, le web ou la CLI, avec des fournisseurs cloud ou votre serveur Ollama ou vLLM.",
    "audience": "Pour les développeurs et utilisateurs techniques qui veulent créer des agents avec leurs propres clés ou serveurs",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness avis",
    "targetKeywords": [
      "penguinharness avis",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "application d’agents open source",
      "penguinharness ollama",
      "agents auto-améliorants",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness est une plateforme gratuite sous licence Apache 2.0 pour créer et exécuter des agents d’IA sur votre machine ou votre serveur.** **Les agents tournent là où vous l’installez, mais les requêtes partent vers le modèle que vous branchez.**",
    "quickAnswerTop": {
      "fr": {
        "question": "PenguinHarness fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, selon son dépôt : on peut ajouter un serveur Ollama, vLLM ou tout serveur compatible OpenAI. Le catalogue préconfiguré liste surtout des fournisseurs cloud.",
        "bullets": [
          "Les agents peuvent piloter un navigateur et des logiciels.",
          "Aucun identifiant de modèle n’est intégré.",
          "Licence Apache 2.0."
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
        "label": "Avant d’installer PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que PenguinHarness ?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Local ou cloud",
        "anchor": "privacy"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Alternatives",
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
        "label": "Pour aller plus loin",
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
            "text": "PenguinHarness est un environnement d’agents open source où plusieurs applications partagent mémoire, outils et suivi des coûts."
          },
          {
            "type": "plain-terms",
            "text": "Un atelier où des agents d’IA lisent des fichiers, lancent des commandes et naviguent pour vous."
          }
        ],
        "items": [
          "La version 0.2.23 précède la 1.0.",
          "Installateurs pour macOS 11 ou plus, Windows 10 ou plus et Linux 64 bits.",
          "Éditeur : Prism Shadow ; nous n’avons trouvé aucune indication de son pays.",
          "Le logiciel est gratuit ; l’usage du modèle est facturé par le fournisseur choisi."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer PenguinHarness",
        "content": "**Vérifiez quatre points : la destination de vos requêtes, les droits des agents, l’absence de politique de confidentialité et l’âge du projet.**",
        "items": [
          "Nous n’avons trouvé ni politique de confidentialité ni conditions d’utilisation sur [penguin.ooo](https://penguin.ooo). Décidez sans elles ou interrogez d’abord l’éditeur.",
          "Les agents peuvent exécuter des commandes et piloter navigateur et logiciels. La [documentation des réglages](https://penguin.ooo/docs/settings) décrit un bac à sable qui nécessite un composant sur votre système ; vérifiez le mode d’autorisation avant la première tâche.",
          "La [politique de sécurité](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) précise que le projet n’a pas atteint la 1.0 et que les correctifs arrivent avec la version suivante. Le dépôt date de juillet 2026.",
          "L’interface est indiquée en anglais et en chinois."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "Qu’est-ce que PenguinHarness ?",
        "content": [
          "**PenguinHarness offre aux agents une base commune : centre d’applications, boutique de plugins avec Skills et serveurs MCP, mémoire modifiable, tâches planifiées et vue des coûts.**",
          "L’éditeur décrit aussi des méthodes d’auto-amélioration qui révisent les prompts et les outils d’un agent à partir de bancs d’essai, sans changer le modèle."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**L’installateur de bureau ne demande pas de terminal ; serveurs et développeurs disposent d’une commande, de npm ou de Docker.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Bureau",
            "Détails": "[penguin.ooo/download](https://penguin.ooo/download) : .dmg, .exe, .deb ou AppImage"
          },
          {
            "Élément": "Ligne de commande",
            "Détails": "Script d’installation ou paquet npm @prismshadow/penguin-cli (Node 24 ou plus)"
          },
          {
            "Élément": "Serveur",
            "Détails": "Docker, décrit dans la documentation"
          },
          {
            "Élément": "Site web",
            "Détails": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "Aucune politique trouvée"
          },
          {
            "Élément": "Code source",
            "Détails": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "D’après la documentation, les versions macOS et Windows sont signées."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou cloud",
        "content": "**Le choix du modèle fixe le trajet des données.** Conversations et clés sont stockées dans un dossier de la machine. Les requêtes et le contenu des fichiers lus par un agent partent vers le fournisseur connecté, service cloud ou serveur à vous. L’éditeur propose aussi sa propre passerelle, Penguin Go, parmi les fournisseurs. L’interface web interroge GitHub ou un miroir pour les nouvelles versions ; selon le [code](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts), PENGUIN_UPDATE_CHECK=off le désactive.",
        "callouts": [
          {
            "type": "note",
            "text": "Ces informations viennent des documents de l’éditeur, pas d’une analyse du trafic réseau."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages et du dépôt de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Pilotage du navigateur et de l’ordinateur** par les agents.",
          "**Applications à partir d’une phrase**, construites et versionnées par un agent.",
          "**Fournisseurs :** catalogue intégré et points d’accès personnels au protocole OpenAI.",
          "**Modèles locaux :** la fiche Ollama cite Qwen3.5 0.8B comme petit modèle par défaut ([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Prix et licence",
        "content": "**Le logiciel est gratuit sous Apache 2.0.**",
        "items": [
          "Les tokens sont payés au fournisseur choisi.",
          "Un serveur local évite ces frais mais demande un matériel adapté."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prix et conditions publiés au 1er janvier 2027 ; ils peuvent changer. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Goose](/fr/power-local-llm/goose-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit",
            "Différence principale": "Agent éprouvé pour le code et l’automatisation"
          },
          {
            "Application": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Flux d’agents pilotables depuis une messagerie"
          },
          {
            "Application": "[OpenWork](/fr/power-local-llm/openwork-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Offres gratuites et payantes",
            "Différence principale": "Agents sur vos fichiers, basé sur OpenCode"
          },
          {
            "Application": "[OpenHuman](/fr/power-local-llm/openhuman-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit",
            "Différence principale": "Agent avec mémoire et nombreuses intégrations"
          }
        ],
        "note": "Données de l’annuaire PromptQuorum. Aucune de ces applications n’a été testée face à PenguinHarness."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une clé d’API ?",
            "a": "Il faut un modèle : clé d’un fournisseur, compte connecté ou serveur personnel."
          },
          {
            "q": "Est-ce réservé aux développeurs ?",
            "a": "L’application de bureau évite le terminal, mais choisir modèles et autorisations demande un jugement technique."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Avec un serveur de modèles local, les appels au modèle restent sur place ; installation, mises à jour et outils web utilisent toujours le réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PenguinHarness mérite l’attention des utilisateurs techniques qui veulent un atelier d’agents ouvert, avec application de bureau et liberté de modèle. Attendez si vous exigez une politique de confidentialité publiée, une 1.0 stable ou une interface en français."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[Modèles](https://penguin.ooo/docs/models) · [Guide de bureau](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [politique de sécurité](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Meilleurs agents IA locaux](/fr/power-local-llm/best-local-ai-agents)",
          "[Agents IA open source](/fr/power-local-llm/best-local-ai-agents-open-source)",
          "[Avis Goose](/fr/power-local-llm/goose-review)",
          "[Avis OpenClaw](/fr/power-local-llm/openclaw-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-ja.webp",
    "title": "PenguinHarnessレビュー：自分のモデルで動かすエージェントアプリ",
    "seoTitle": "PenguinHarnessレビュー：自前モデルでAI",
    "intro": "PenguinHarnessはPrism Shadowのオープンソースのエージェント基盤で、デスクトップアプリ、Webアプリ、コマンドライン、SDKがあります。確認できた最新の安定版は2026年12月16日の0.2.23（[リリース](https://github.com/Prism-Shadow/penguin-harness/releases)）で、コードは2027年1月1日も更新されていました。PromptQuorumは2027年1月1日にサイトとリポジトリを読みましたが、インストールや実行はしていません。",
    "metaDescription": "PenguinHarnessレビュー：クラウドや自前のモデルで使える、Apache 2.0のエージェント用デスクトップアプリとCLI。導入、データの流れ、代替を解説。",
    "twitterDescription": "PenguinHarnessはデスクトップ、Web、CLIからAIエージェントを動かせます。クラウドのほか自前のOllamaやvLLMにも対応します。",
    "audience": "自分のAPIキーやサーバーでエージェントを作りたい開発者や技術に慣れた人",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness レビュー",
    "targetKeywords": [
      "penguinharness レビュー",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "エージェント デスクトップアプリ オープンソース",
      "penguinharness ollama",
      "自己改善エージェント",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarnessは、自分のパソコンやサーバーでAIエージェントを作って動かせる、Apache 2.0の無料基盤です。** **エージェントはインストール先で動きますが、入力は接続したモデルに送られます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "PenguinHarnessはローカルモデルで動きますか？",
        "answer": "リポジトリによると動きます。OllamaやvLLMなどOpenAI互換サーバーを追加できます。初期のカタログは主にクラウド事業者です。",
        "bullets": [
          "エージェントがブラウザやアプリを操作できます。",
          "モデルの認証情報は内蔵されていません。",
          "Apache 2.0ライセンス。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "PenguinHarnessをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "PenguinHarnessとは？",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルかクラウドか",
        "anchor": "privacy"
      },
      {
        "label": "開発元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "価格とライセンス",
        "anchor": "price"
      },
      {
        "label": "代替アプリ",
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
            "text": "PenguinHarnessは、複数のエージェントアプリが記憶、ツール、コスト管理を共有するオープンソースの実行環境です。"
          },
          {
            "type": "plain-terms",
            "text": "AIエージェントがファイルを読み、コマンドを実行し、Webを調べる作業台です。"
          }
        ],
        "items": [
          "バージョン0.2.23は1.0より前の段階です。",
          "macOS 11以降、Windows 10以降、64ビットLinux用のインストーラーがあります。",
          "開発元：Prism Shadow。所在国の記載は見つかりませんでした。",
          "アプリは無料で、モデル利用料は選んだ事業者が請求します。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PenguinHarnessをインストールする前に",
        "content": "**確認点は4つ：入力の送り先、エージェントの権限、プライバシーポリシーの不在、プロジェクトの若さです。**",
        "items": [
          "[penguin.ooo](https://penguin.ooo)にはプライバシーポリシーや利用規約が見つかりませんでした。ない前提で判断するか、先に開発元へ確認してください。",
          "エージェントはコマンドを実行し、ブラウザやアプリを操作できます。[設定の説明](https://penguin.ooo/docs/settings)にあるサンドボックスはOS側の仕組みが必要です。最初の作業の前に権限モードを確認してください。",
          "[セキュリティ方針](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)によると1.0前で、修正は次の版でのみ提供されます。リポジトリは2026年7月に作られました。",
          "画面の言語は英語と中国語と記載されています。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "PenguinHarnessとは？",
        "content": [
          "**PenguinHarnessはエージェントの共通の土台です。アプリセンター、SkillsやMCPサーバーを含むプラグイン市場、編集できる記憶、定期タスク、コスト表示があります。**",
          "開発元は、モデルは変えずにベンチマークを使ってプロンプトやツールを改良する自己改善手法も説明しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**デスクトップ版はターミナル不要です。サーバーや開発用には1行のコマンド、npm、Dockerがあります。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "内容": "[penguin.ooo/download](https://penguin.ooo/download)：.dmg、.exe、.deb、AppImage"
          },
          {
            "項目": "コマンドライン",
            "内容": "インストールスクリプトかnpmパッケージ @prismshadow/penguin-cli（Node 24以降）"
          },
          {
            "項目": "サーバー",
            "内容": "Docker（ドキュメントに記載）"
          },
          {
            "項目": "公式サイト",
            "内容": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "見つかりませんでした"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "ドキュメントによると、macOSとWindows版は署名されています。"
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカルかクラウドか",
        "content": "**データの流れは選ぶモデルで決まります。** 会話やキーは端末内のフォルダーに保存されます。入力内容とエージェントが読んだファイルは接続先に送られ、接続先はクラウドサービスか自分のサーバーです。開発元は独自ゲートウェイPenguin Goも接続先として提供しています。Web画面は新版の有無をGitHubかミラーに問い合わせ、[ソースコード](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts)によるとPENGUIN_UPDATE_CHECK=offで停止できます。",
        "callouts": [
          {
            "type": "note",
            "text": "開発元の資料を読んだ内容であり、通信内容を監視した結果ではありません。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": "**以下の機能は開発元のページとリポジトリに基づくもので、当サイトでは検証していません。**",
        "items": [
          "エージェントによる**ブラウザ・PC操作**。",
          "**一文からアプリ作成**し、版管理。",
          "**接続先**：内蔵カタログとOpenAIプロトコルの独自エンドポイント。",
          "**ローカル実行**：Ollama用の説明はQwen3.5 0.8Bを小型の既定として挙げています（[skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)）。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "価格とライセンス",
        "content": "**ソフトウェアはApache 2.0で無料です。**",
        "items": [
          "トークン料金は選んだ事業者に支払います。",
          "ローカルサーバーならトークン料金は不要ですが、適した機器が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "価格と条件は2027年1月1日時点の公開情報で、変更される場合があります。法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料",
            "主な違い": "コーディングと自動化の定番エージェント"
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "チャットアプリから操作できるワークフロー"
          },
          {
            "アプリ": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料版と有料版",
            "主な違い": "OpenCodeを基盤に自分のファイルで作業"
          },
          {
            "アプリ": "[OpenHuman](/ja/power-local-llm/openhuman-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料",
            "主な違い": "記憶と多数の連携を持つエージェント"
          }
        ],
        "note": "PromptQuorumディレクトリの登録情報です。PenguinHarnessとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "APIキーは必要ですか？",
            "a": "モデルが必要です。事業者のキー、接続アカウント、自前サーバーのいずれかです。"
          },
          {
            "q": "開発者専用ですか？",
            "a": "デスクトップ版はターミナル不要ですが、モデルと権限の選択には技術的な判断が要ります。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "ローカルのモデルサーバーなら推論は端末側で完結します。導入、更新、Web用ツールは通信します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "PenguinHarnessは、デスクトップアプリと自由なモデル選択を備えた開かれた作業台を求める技術者に向きます。公開されたプライバシーポリシー、安定した1.0、日本語画面が必要なら待ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[モデル](https://penguin.ooo/docs/models) · [デスクトップ版ガイド](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [セキュリティ方針](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIエージェントおすすめ](/ja/power-local-llm/best-local-ai-agents)",
          "[オープンソースのAIエージェント](/ja/power-local-llm/best-local-ai-agents-open-source)",
          "[Gooseレビュー](/ja/power-local-llm/goose-review)",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-pt.webp",
    "title": "PenguinHarness: app de agentes para seus próprios modelos",
    "seoTitle": "PenguinHarness review: agentes com seus próprios modelos",
    "intro": "O PenguinHarness é uma plataforma de agentes de código aberto da Prism Shadow com app de desktop, app web, linha de comando e SDK. A versão estável mais recente que encontramos é a 0.2.23, de 16 de dezembro de 2026 ([lançamentos](https://github.com/Prism-Shadow/penguin-harness/releases)), e o código ainda mudava em 1 de janeiro de 2027. A PromptQuorum leu o site e o repositório em 1 de janeiro de 2027 e não instalou nem executou o software.",
    "metaDescription": "Review do PenguinHarness: app de agentes, web e CLI sob Apache 2.0 para modelos em nuvem ou próprios. Instalação, fluxo de dados e alternativas.",
    "twitterDescription": "O PenguinHarness roda agentes de IA pelo desktop, web ou CLI, com provedores em nuvem ou seu servidor Ollama ou vLLM.",
    "audience": "Desenvolvedores e usuários técnicos que querem criar agentes com as próprias chaves ou servidores",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness review",
    "targetKeywords": [
      "penguinharness review",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "app de agentes código aberto",
      "penguinharness ollama",
      "agentes que se aprimoram",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PenguinHarness é uma plataforma grátis sob Apache 2.0 para criar e executar agentes de IA no seu computador ou servidor.** **Os agentes rodam onde você instalar, mas os prompts vão para o modelo que você conectar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O PenguinHarness funciona com modelo local?",
        "answer": "Sim, segundo o repositório: dá para adicionar um servidor Ollama, vLLM ou outro compatível com a OpenAI. O catálogo predefinido traz sobretudo provedores em nuvem.",
        "bullets": [
          "Os agentes podem usar navegador e programas.",
          "Não há credenciais de modelo embutidas.",
          "Licença Apache 2.0."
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
        "label": "Antes de instalar o PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o PenguinHarness?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Local ou nuvem",
        "anchor": "privacy"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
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
            "text": "O PenguinHarness é um ambiente de agentes de código aberto em que vários apps compartilham memória, ferramentas e controle de custos."
          },
          {
            "type": "plain-terms",
            "text": "É uma bancada em que agentes de IA leem arquivos, executam comandos e navegam por você."
          }
        ],
        "items": [
          "A versão 0.2.23 é anterior à 1.0.",
          "Instaladores para macOS 11 ou mais novo, Windows 10 ou mais novo e Linux de 64 bits.",
          "Fabricante: Prism Shadow; não encontramos indicação do país.",
          "O software é grátis; o uso do modelo é cobrado pelo provedor escolhido."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o PenguinHarness",
        "content": "**Confira quatro pontos: para onde vão os prompts, o que os agentes podem tocar, a falta de política de privacidade e a idade do projeto.**",
        "items": [
          "Não encontramos política de privacidade nem termos em [penguin.ooo](https://penguin.ooo). Decida sem eles ou pergunte antes ao fabricante.",
          "Os agentes podem executar comandos e operar navegador e programas. A [documentação de configurações](https://penguin.ooo/docs/settings) descreve uma sandbox que precisa de um backend no seu sistema; revise o modo de permissão antes da primeira tarefa.",
          "A [política de segurança](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) diz que o projeto é anterior à 1.0 e que correções chegam só na versão seguinte. O repositório foi criado em julho de 2026.",
          "A interface aparece em inglês e chinês."
        ],
        "note": "Lido em 1 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "O que é o PenguinHarness?",
        "content": [
          "**O PenguinHarness dá aos agentes uma base comum: central de apps, mercado de plugins com Skills e servidores MCP, memória editável, tarefas agendadas e visão de custos.**",
          "O fabricante também descreve métodos de autoaprimoramento que revisam prompts e ferramentas de um agente com benchmarks, sem trocar o modelo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O instalador de desktop dispensa terminal; para servidores e desenvolvedores há um comando, npm ou Docker.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "Detalhes": "[penguin.ooo/download](https://penguin.ooo/download): .dmg, .exe, .deb ou AppImage"
          },
          {
            "Item": "Linha de comando",
            "Detalhes": "Script de instalação ou pacote npm @prismshadow/penguin-cli (Node 24 ou mais novo)"
          },
          {
            "Item": "Servidor",
            "Detalhes": "Docker, descrito na documentação"
          },
          {
            "Item": "Site",
            "Detalhes": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "Nenhuma política encontrada"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "Segundo a documentação, as versões para macOS e Windows são assinadas."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou nuvem",
        "content": "**A escolha do modelo define o caminho dos dados.** Conversas e chaves ficam em uma pasta da máquina. Prompts e conteúdo de arquivos lidos por um agente vão para o provedor conectado, que pode ser um serviço em nuvem ou um servidor seu. O fabricante também oferece o próprio gateway, Penguin Go, como provedor. A interface web consulta o GitHub ou um espelho sobre novas versões; segundo o [código](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts), PENGUIN_UPDATE_CHECK=off desativa isso.",
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura do material do fabricante, não de monitoramento do tráfego de rede."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": "**Estes recursos vêm das páginas e do repositório do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Uso de navegador e computador** pelos agentes.",
          "**Apps a partir de uma frase**, criados e versionados por um agente.",
          "**Provedores:** catálogo embutido e endpoints próprios no protocolo OpenAI.",
          "**Modelos locais:** o guia do Ollama cita o Qwen3.5 0.8B como opção pequena ([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preço e licença",
        "content": "**O software é grátis sob Apache 2.0.**",
        "items": [
          "Os tokens são pagos ao provedor escolhido.",
          "Um servidor local evita essas tarifas, mas exige hardware adequado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preços e condições publicados em 1 de janeiro de 2027; podem mudar. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Goose](/pt/power-local-llm/goose-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis",
            "Principal diferença": "Agente consolidado para código e automação"
          },
          {
            "App": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Fluxos de agentes controlados por apps de chat"
          },
          {
            "App": "[OpenWork](/pt/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Planos grátis e pagos",
            "Principal diferença": "Agentes sobre seus arquivos, baseado no OpenCode"
          },
          {
            "App": "[OpenHuman](/pt/power-local-llm/openhuman-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis",
            "Principal diferença": "Agente com memória e muitas integrações"
          }
        ],
        "note": "Dados do diretório da PromptQuorum. Nenhum destes apps foi testado contra o PenguinHarness."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de chave de API?",
            "a": "Você precisa de um modelo: chave de provedor, conta conectada ou servidor próprio."
          },
          {
            "q": "É só para desenvolvedores?",
            "a": "O app de desktop evita o terminal, mas escolher modelos e permissões pede critério técnico."
          },
          {
            "q": "Funciona offline?",
            "a": "Com um servidor de modelos local, as chamadas ao modelo ficam na máquina; instalação, atualizações e ferramentas web ainda usam a rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O PenguinHarness vale a atenção de usuários técnicos que querem uma bancada de agentes aberta, com app de desktop e liberdade de modelos. Espere se precisar de política de privacidade publicada, de uma 1.0 estável ou de interface em português."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[Modelos](https://penguin.ooo/docs/models) · [Guia de desktop](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [política de segurança](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Melhores agentes de IA locais](/pt/power-local-llm/best-local-ai-agents)",
          "[Agentes de IA de código aberto](/pt/power-local-llm/best-local-ai-agents-open-source)",
          "[Review do Goose](/pt/power-local-llm/goose-review)",
          "[Review do OpenClaw](/pt/power-local-llm/openclaw-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-ar.webp",
    "title": "مراجعة PenguinHarness: تطبيق وكلاء يعمل بنماذجك الخاصة",
    "seoTitle": "مراجعة PenguinHarness: تطبيق وكلاء يعمل بنماذجك الخاصة",
    "intro": "PenguinHarness منصة وكلاء مفتوحة المصدر من Prism Shadow تضم تطبيق سطح مكتب وتطبيق ويب وأداة سطر أوامر وSDK. أحدث إصدار مستقر وجدناه هو 0.2.23 بتاريخ 16 ديسمبر 2026 ([الإصدارات](https://github.com/Prism-Shadow/penguin-harness/releases))، وكانت الشيفرة ما تزال تتغير في 1 يناير 2027. قرأت PromptQuorum الموقع والمستودع في 1 يناير 2027 ولم تثبّت البرنامج أو تشغّله.",
    "metaDescription": "مراجعة PenguinHarness: تطبيق وكلاء وويب وسطر أوامر برخصة Apache 2.0 لنماذج سحابية أو مستضافة ذاتيًا. التثبيت وتدفق البيانات والبدائل.",
    "twitterDescription": "يشغّل PenguinHarness وكلاء الذكاء الاصطناعي من سطح المكتب أو الويب أو سطر الأوامر، مع مزوّدين سحابيين أو خادم Ollama أو vLLM خاص بك.",
    "audience": "للمطورين والمستخدمين التقنيين الذين يريدون بناء وكلاء بمفاتيحهم أو خوادمهم",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness مراجعة",
    "targetKeywords": [
      "penguinharness مراجعة",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "تطبيق وكلاء مفتوح المصدر",
      "penguinharness ollama",
      "وكلاء ذاتية التحسين",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness منصة مجانية برخصة Apache 2.0 لبناء وكلاء الذكاء الاصطناعي وتشغيلهم على حاسوبك أو خادمك.** **يعمل الوكلاء حيث تثبّته، لكن الأوامر تُرسل إلى النموذج الذي توصله.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل PenguinHarness بنموذج محلي؟",
        "answer": "نعم بحسب مستودعه: يمكنك إضافة خادم Ollama أو vLLM أو أي خادم متوافق مع OpenAI. أما القائمة الجاهزة فمعظمها مزوّدون سحابيون.",
        "bullets": [
          "يستطيع الوكلاء استخدام المتصفح والبرامج.",
          "لا توجد بيانات اعتماد للنماذج مدمجة.",
          "رخصة Apache 2.0."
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
        "label": "قبل تثبيت PenguinHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو PenguinHarness؟",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "محلي أم سحابي",
        "anchor": "privacy"
      },
      {
        "label": "الميزات كما يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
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
            "text": "PenguinHarness بيئة وكلاء مفتوحة المصدر تتشارك فيها تطبيقات متعددة الذاكرة والأدوات ومتابعة التكلفة."
          },
          {
            "type": "plain-terms",
            "text": "ورشة يقرأ فيها وكلاء الذكاء الاصطناعي الملفات وينفذون الأوامر ويتصفحون نيابة عنك."
          }
        ],
        "items": [
          "الإصدار 0.2.23 سابق للإصدار 1.0.",
          "مثبّتات لنظام macOS 11 أو أحدث، وويندوز 10 أو أحدث، ولينكس 64 بت.",
          "المطوّر: Prism Shadow، ولم نجد ما يبيّن بلده.",
          "البرنامج مجاني، وتكلفة استخدام النموذج يحاسبك عليها المزوّد الذي تختاره."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت PenguinHarness",
        "content": "**تحقّق من أربعة أمور: وجهة أوامرك، وما يُسمح للوكلاء بلمسه، وغياب سياسة الخصوصية، وحداثة المشروع.**",
        "items": [
          "لم نجد سياسة خصوصية أو صفحة شروط على [penguin.ooo](https://penguin.ooo). قرّر على هذا الأساس أو اسأل المطوّر أولًا.",
          "يستطيع الوكلاء تنفيذ الأوامر وتشغيل المتصفح والبرامج. تصف [وثائق الإعدادات](https://penguin.ooo/docs/settings) بيئة معزولة تحتاج إلى مكوّن في نظامك، فراجع وضع الأذونات قبل أول مهمة.",
          "تقول [سياسة الأمان](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md) إن المشروع لم يبلغ الإصدار 1.0 وإن الإصلاحات تأتي في الإصدار التالي فقط. أُنشئ المستودع في يوليو 2026.",
          "الواجهة مذكورة بالإنجليزية والصينية."
        ],
        "note": "قُرئت في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "ما هو PenguinHarness؟",
        "content": [
          "**يمنح PenguinHarness الوكلاء قاعدة مشتركة: مركز تطبيقات، ومتجر إضافات يشمل Skills وخوادم MCP، وذاكرة قابلة للتعديل، ومهام مجدولة، ونظرة على التكاليف.**",
          "ويصف المطوّر أيضًا أساليب تحسين ذاتي تعدّل أوامر الوكيل وأدواته استنادًا إلى اختبارات قياسية مع بقاء النموذج نفسه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**لا يحتاج مثبّت سطح المكتب إلى سطر أوامر، وللخوادم والمطورين أمر واحد أو npm أو Docker.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "سطح المكتب",
            "التفاصيل": "[penguin.ooo/download](https://penguin.ooo/download): ملفات .dmg أو .exe أو .deb أو AppImage"
          },
          {
            "البند": "سطر الأوامر",
            "التفاصيل": "نص تثبيت أو حزمة npm باسم @prismshadow/penguin-cli (Node 24 أو أحدث)"
          },
          {
            "البند": "الخادم",
            "التفاصيل": "Docker كما تصفه الوثائق"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نجد سياسة"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "تذكر الوثائق أن نسختي macOS وويندوز موقّعتان."
      },
      "privacy": {
        "id": "privacy",
        "title": "محلي أم سحابي",
        "content": "**اختيار النموذج يحدد مسار البيانات.** تُحفظ المحادثات والمفاتيح في مجلد على الجهاز. أما الأوامر ومحتوى الملفات التي يقرؤها الوكيل فتُرسل إلى المزوّد الموصول، سواء كان خدمة سحابية أو خادمًا تديره. ويقدم المطوّر أيضًا بوابته Penguin Go ضمن المزوّدين. تسأل واجهة الويب GitHub أو خادمًا مرآة عن الإصدارات الجديدة، وتُظهر [الشيفرة](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) أن ضبط PENGUIN_UPDATE_CHECK=off يوقف ذلك.",
        "callouts": [
          {
            "type": "note",
            "text": "هذه المعلومات من قراءة مواد المطوّر، لا من مراقبة حركة الشبكة."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يصفها المطوّر",
        "content": "**هذه الوظائف مأخوذة من صفحات المطوّر ومستودعه، ولم يُختبر أيٌّ منها هنا.**",
        "items": [
          "**استخدام المتصفح والحاسوب** بواسطة الوكلاء.",
          "**تطبيقات من جملة واحدة** يبنيها وكيل ويحفظ نسخها.",
          "**المزوّدون:** قائمة مدمجة ونقاط وصول خاصة ببروتوكول OpenAI.",
          "**التشغيل المحلي:** يذكر دليل Ollama نموذج Qwen3.5 0.8B خيارًا صغيرًا افتراضيًا ([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": "**البرنامج مجاني برخصة Apache 2.0.**",
        "items": [
          "تُدفع تكلفة الرموز للمزوّد الذي تختاره.",
          "الخادم المحلي يوفّر رسوم الرموز لكنه يحتاج إلى عتاد مناسب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار والشروط كما نُشرت في 1 يناير 2027 وقد تتغير. هذا ليس استشارة قانونية."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني",
            "الفرق الأبرز": "وكيل راسخ للبرمجة والأتمتة"
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "سير عمل للوكلاء مع تحكم من تطبيقات المحادثة"
          },
          {
            "التطبيق": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "خطط مجانية ومدفوعة",
            "الفرق الأبرز": "وكلاء على ملفاتك مبني على OpenCode"
          },
          {
            "التطبيق": "[OpenHuman](/ar/power-local-llm/openhuman-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني",
            "الفرق الأبرز": "وكيل بذاكرة وتكاملات كثيرة"
          }
        ],
        "note": "البيانات من دليل PromptQuorum. لم يُختبر أيٌّ من هذه التطبيقات مقارنةً بـ PenguinHarness."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى مفتاح API؟",
            "a": "تحتاج إلى نموذج: مفتاح مزوّد أو حساب مربوط أو خادمك الخاص."
          },
          {
            "q": "هل هو للمطورين فقط؟",
            "a": "يغنيك تطبيق سطح المكتب عن سطر الأوامر، لكن اختيار النماذج والأذونات يحتاج إلى خبرة تقنية."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "مع خادم نماذج محلي تبقى استدعاءات النموذج على جهازك، لكن التثبيت والتحديثات وأدوات الويب تستخدم الشبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق PenguinHarness اهتمام المستخدمين التقنيين الباحثين عن ورشة وكلاء مفتوحة بتطبيق سطح مكتب وحرية اختيار النموذج. انتظر إن كنت تحتاج إلى سياسة خصوصية منشورة أو إصدار 1.0 مستقر أو واجهة عربية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[النماذج](https://penguin.ooo/docs/models) · [دليل سطح المكتب](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [سياسة الأمان](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل وكلاء الذكاء الاصطناعي المحليين](/ar/power-local-llm/best-local-ai-agents)",
          "[وكلاء ذكاء اصطناعي مفتوحة المصدر](/ar/power-local-llm/best-local-ai-agents-open-source)",
          "[مراجعة Goose](/ar/power-local-llm/goose-review)",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-zh.webp",
    "title": "PenguinHarness 评测：用自己的模型运行智能体",
    "seoTitle": "PenguinHarness 评测：自带模型跑智能体",
    "intro": "PenguinHarness 是 Prism Shadow 的开源智能体平台，提供桌面应用、网页应用、命令行和 SDK。我们查到的最新稳定版是 2026年12月16日的 0.2.23（[发布页](https://github.com/Prism-Shadow/penguin-harness/releases)），代码在 2027年1月1日仍在更新。PromptQuorum 于 2027年1月1日阅读了官网和仓库，未安装或运行。",
    "metaDescription": "PenguinHarness 评测：Apache 2.0 许可的智能体桌面应用、网页应用和命令行，可接云端或自建模型。本文介绍安装方式、数据流向与同类替代。",
    "twitterDescription": "PenguinHarness 可从桌面、网页或命令行运行 AI 智能体，支持云端服务商，也支持自建的 Ollama 或 vLLM。",
    "audience": "想用自己的模型密钥或服务器搭建智能体的开发者和技术用户",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness 评测",
    "targetKeywords": [
      "penguinharness 评测",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "开源智能体桌面应用",
      "penguinharness ollama",
      "自我改进智能体",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness 是免费的 Apache 2.0 平台，可在自己的电脑或服务器上构建和运行 AI 智能体。** **智能体运行在你安装的机器上，但提示内容会发给你接入的模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "PenguinHarness 能用本地模型吗？",
        "answer": "代码仓库显示可以：可添加 Ollama、vLLM 或其他兼容 OpenAI 的服务器。预置目录以云端服务商为主。",
        "bullets": [
          "智能体可操作浏览器和桌面软件。",
          "不内置任何模型凭据。",
          "Apache 2.0 许可证。"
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
        "label": "安装 PenguinHarness 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 PenguinHarness？",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地还是云端",
        "anchor": "privacy"
      },
      {
        "label": "开发方描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "价格与许可证",
        "anchor": "price"
      },
      {
        "label": "同类替代",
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
            "text": "PenguinHarness 是一个开源智能体运行环境，让多个智能体应用共享记忆、工具和成本统计。"
          },
          {
            "type": "plain-terms",
            "text": "它像一张工作台，AI 智能体替你读文件、执行命令、浏览网页。"
          }
        ],
        "items": [
          "0.2.23 仍是 1.0 之前的版本。",
          "提供 macOS 11+、Windows 10+ 和 64 位 Linux 安装包。",
          "开发方：Prism Shadow；未找到其所在国家的说明。",
          "软件免费；模型费用由所选服务商收取。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 PenguinHarness 之前",
        "content": "**请核对四点：提示内容发往何处、智能体有何权限、缺少隐私政策、项目还很年轻。**",
        "items": [
          "我们在 [penguin.ooo](https://penguin.ooo) 上没有找到隐私政策或服务条款。请在此前提下决定，或先向开发方询问。",
          "智能体可以执行命令、操作浏览器和桌面软件。[设置文档](https://penguin.ooo/docs/settings)介绍的沙箱需要系统上有相应后端；执行首个任务前请检查权限模式。",
          "[安全政策](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)称项目尚未到 1.0，修复只随下一版本发布。仓库创建于 2026年7月。",
          "界面语言标注为英语和中文。"
        ],
        "note": "查阅日期：2027年1月1日。"
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "什么是 PenguinHarness？",
        "content": [
          "**PenguinHarness 为智能体提供统一底座：应用中心、含 Skills 和 MCP 服务器的插件市场、可编辑记忆、定时任务和成本总览。**",
          "开发方还介绍了自我改进方法：在模型不变的情况下，依据基准测试修订智能体的提示词和工具。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**桌面安装包无需终端；服务器和开发者可用一行命令、npm 或 Docker。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "桌面版",
            "详情": "[penguin.ooo/download](https://penguin.ooo/download)：.dmg、.exe、.deb 或 AppImage"
          },
          {
            "项目": "命令行",
            "详情": "安装脚本或 npm 包 @prismshadow/penguin-cli（Node 24 及以上）"
          },
          {
            "项目": "服务器",
            "详情": "Docker，见文档"
          },
          {
            "项目": "官网",
            "详情": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "项目": "隐私政策",
            "详情": "未找到"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "文档称 macOS 和 Windows 版本经过签名。"
      },
      "privacy": {
        "id": "privacy",
        "title": "本地还是云端",
        "content": "**数据去向取决于所选模型。** 对话和密钥保存在本机文件夹中。提示内容以及智能体读取的文件内容会发给所接服务商，可能是云服务，也可能是你自己的服务器。开发方还提供自家网关 Penguin Go 作为服务商之一。网页界面会向 GitHub 或镜像查询新版本；[源代码](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts)显示设置 PENGUIN_UPDATE_CHECK=off 可关闭。",
        "callouts": [
          {
            "type": "note",
            "text": "以上来自对开发方资料的阅读，并非网络流量监测结果。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发方描述的功能",
        "content": "**以下功能来自开发方的页面和代码仓库，本站未做任何测试。**",
        "items": [
          "智能体**操作浏览器和电脑**。",
          "**一句话生成应用**，并保留版本。",
          "**服务商**：内置目录，加 OpenAI 协议的自定义接口。",
          "**本地部署**：Ollama 技能说明把 Qwen3.5 0.8B 作为默认小模型（[skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)）。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "价格与许可证",
        "content": "**软件按 Apache 2.0 免费。**",
        "items": [
          "Token 费用付给所选服务商。",
          "本地服务器可省去 Token 费用，但需要合适的硬件。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "价格和条款以2027年1月1日公开内容为准，可能变化。本文不构成法律建议。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类替代",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费",
            "主要区别": "成熟的编程与自动化智能体"
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费 / MIT",
            "主要区别": "可通过聊天应用控制的智能体工作流"
          },
          {
            "应用": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费版与付费版",
            "主要区别": "基于 OpenCode，处理自己的文件"
          },
          {
            "应用": "[OpenHuman](/zh/power-local-llm/openhuman-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费",
            "主要区别": "带记忆和大量应用集成的智能体"
          }
        ],
        "note": "数据来自 PromptQuorum 目录。这些应用均未与 PenguinHarness 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 API 密钥吗？",
            "a": "需要一个模型：服务商密钥、关联账号或自建服务器均可。"
          },
          {
            "q": "只适合开发者吗？",
            "a": "桌面版免去终端，但选择模型和权限仍需技术判断。"
          },
          {
            "q": "能离线使用吗？",
            "a": "使用本地模型服务器时模型调用留在本地；安装、更新和网页工具仍需联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你懂技术、想要一个开放的智能体工作台，带桌面应用且可自由选模型，PenguinHarness 值得一看。若需要公开的隐私政策或稳定的 1.0 版本，建议再等等。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官网](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[模型文档](https://penguin.ooo/docs/models) · [桌面版指南](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [安全政策](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 智能体推荐](/zh/power-local-llm/best-local-ai-agents)",
          "[开源 AI 智能体](/zh/power-local-llm/best-local-ai-agents-open-source)",
          "[Goose 评测](/zh/power-local-llm/goose-review)",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/penguinharness-review-hero-ko.webp",
    "title": "PenguinHarness 리뷰: 내 모델로 돌리는 에이전트 앱",
    "seoTitle": "PenguinHarness 리뷰: 내 모델로 에이전트",
    "intro": "PenguinHarness는 Prism Shadow의 오픈소스 에이전트 플랫폼으로 데스크톱 앱, 웹 앱, 명령줄, SDK를 제공합니다. 확인한 최신 안정 버전은 2026년 12월 16일의 0.2.23([릴리스](https://github.com/Prism-Shadow/penguin-harness/releases))이며 코드는 2027년 1월 1일에도 변경되고 있었습니다. PromptQuorum은 2027년 1월 1일에 웹사이트와 저장소를 읽었을 뿐 설치하거나 실행하지 않았습니다.",
    "metaDescription": "PenguinHarness 리뷰: 클라우드나 직접 서빙하는 모델을 쓰는 Apache 2.0 에이전트 데스크톱 앱과 CLI입니다. 설치, 데이터 흐름, 대안을 정리했습니다.",
    "twitterDescription": "PenguinHarness는 데스크톱, 웹, CLI에서 AI 에이전트를 실행합니다. 클라우드 업체나 직접 운영하는 Ollama·vLLM 서버를 씁니다.",
    "audience": "자신의 모델 키나 서버로 에이전트를 만들려는 개발자와 기술 사용자",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PenguinHarness 리뷰",
    "targetKeywords": [
      "penguinharness 리뷰",
      "penguinharness",
      "penguin harness",
      "prism shadow penguinharness",
      "오픈소스 에이전트 데스크톱 앱",
      "penguinharness ollama",
      "자기 개선 에이전트",
      "penguin.ooo"
    ],
    "current_models_mentioned": [
      "Qwen3.5 0.8B"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenguinHarness는 내 컴퓨터나 서버에서 AI 에이전트를 만들고 실행하는 Apache 2.0 무료 플랫폼입니다.** **에이전트는 설치한 곳에서 돌지만 프롬프트는 연결한 모델로 전송됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "PenguinHarness는 로컬 모델로 실행됩니까?",
        "answer": "저장소에 따르면 가능합니다. Ollama, vLLM 또는 OpenAI 호환 서버를 추가할 수 있습니다. 기본 목록은 주로 클라우드 업체입니다.",
        "bullets": [
          "에이전트가 브라우저와 프로그램을 조작할 수 있습니다.",
          "모델 자격 증명은 내장되어 있지 않습니다.",
          "Apache 2.0 라이선스."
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
        "label": "PenguinHarness 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "PenguinHarness란?",
        "anchor": "what-is-penguinharness"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬인가 클라우드인가",
        "anchor": "privacy"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenguinHarness는 여러 에이전트 앱이 기억, 도구, 비용 추적을 공유하는 오픈소스 실행 환경입니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 에이전트가 파일을 읽고 명령을 실행하며 웹을 탐색하는 작업대입니다."
          }
        ],
        "items": [
          "0.2.23은 1.0 이전 버전입니다.",
          "macOS 11 이상, Windows 10 이상, 64비트 Linux용 설치 파일이 있습니다.",
          "개발사: Prism Shadow. 소재 국가에 대한 설명은 찾지 못했습니다.",
          "프로그램은 무료이며 모델 사용료는 선택한 업체가 청구합니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PenguinHarness 설치 전 확인 사항",
        "content": "**네 가지를 확인하십시오: 프롬프트의 목적지, 에이전트의 권한, 개인정보 처리방침 부재, 프로젝트의 짧은 역사입니다.**",
        "items": [
          "[penguin.ooo](https://penguin.ooo)에서 개인정보 처리방침이나 약관 페이지를 찾지 못했습니다. 이를 감안해 결정하거나 먼저 개발사에 문의하십시오.",
          "에이전트는 명령을 실행하고 브라우저와 프로그램을 조작할 수 있습니다. [설정 문서](https://penguin.ooo/docs/settings)의 샌드박스는 시스템에 백엔드가 있어야 하므로 첫 작업 전에 권한 모드를 확인하십시오.",
          "[보안 정책](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)에 따르면 1.0 이전 단계이며 수정은 다음 버전에만 반영됩니다. 저장소는 2026년 7월에 만들어졌습니다.",
          "인터페이스 언어는 영어와 중국어로 안내됩니다."
        ],
        "note": "2027년 1월 1일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-penguinharness",
        "title": "PenguinHarness란?",
        "content": [
          "**PenguinHarness는 에이전트의 공통 기반입니다. 앱 센터, Skills와 MCP 서버를 포함한 플러그인 마켓, 편집 가능한 기억, 예약 작업, 비용 화면을 제공합니다.**",
          "개발사는 모델은 그대로 두고 벤치마크를 기준으로 프롬프트와 도구를 고치는 자기 개선 방식도 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**데스크톱 설치 파일은 터미널이 필요 없으며, 서버와 개발용으로는 한 줄 명령, npm, Docker가 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "내용": "[penguin.ooo/download](https://penguin.ooo/download): .dmg, .exe, .deb, AppImage"
          },
          {
            "항목": "명령줄",
            "내용": "설치 스크립트 또는 npm 패키지 @prismshadow/penguin-cli (Node 24 이상)"
          },
          {
            "항목": "서버",
            "내용": "Docker (문서에 설명)"
          },
          {
            "항목": "웹사이트",
            "내용": "[penguin.ooo](https://penguin.ooo)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "찾지 못함"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/Prism-Shadow/penguin-harness)"
          }
        ],
        "note": "문서에 따르면 macOS와 Windows 빌드는 서명되어 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬인가 클라우드인가",
        "content": "**데이터 경로는 선택한 모델이 결정합니다.** 대화와 키는 컴퓨터의 폴더에 저장됩니다. 프롬프트와 에이전트가 읽은 파일 내용은 연결한 업체로 전송되며, 이는 클라우드 서비스이거나 직접 운영하는 서버입니다. 개발사는 자체 게이트웨이 Penguin Go도 제공업체 중 하나로 제공합니다. 웹 화면은 새 버전을 GitHub나 미러에 문의하며, [소스 코드](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts)상 PENGUIN_UPDATE_CHECK=off로 끌 수 있습니다.",
        "callouts": [
          {
            "type": "note",
            "text": "개발사 자료를 읽고 정리한 것이며 네트워크 트래픽을 관찰한 결과가 아닙니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": "**아래 기능은 개발사의 페이지와 저장소에 근거한 것이며, 본 사이트에서는 테스트하지 않았습니다.**",
        "items": [
          "에이전트의 **브라우저·컴퓨터 조작**.",
          "**한 문장으로 앱 생성** 및 버전 관리.",
          "**제공업체:** 내장 목록과 OpenAI 프로토콜 사용자 지정 엔드포인트.",
          "**로컬 실행:** Ollama 안내는 Qwen3.5 0.8B를 작은 기본 모델로 듭니다([skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md))."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": "**소프트웨어는 Apache 2.0으로 무료입니다.**",
        "items": [
          "토큰 비용은 선택한 업체에 지불합니다.",
          "로컬 서버는 토큰 요금이 없지만 적합한 하드웨어가 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "가격과 약관은 2027년 1월 1일 공개 내용 기준이며 바뀔 수 있습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료",
            "주요 차이": "코딩과 자동화용으로 자리 잡은 에이전트"
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "채팅 앱으로 제어하는 에이전트 워크플로"
          },
          {
            "앱": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 및 유료 요금제",
            "주요 차이": "OpenCode 기반으로 내 파일에서 작업"
          },
          {
            "앱": "[OpenHuman](/ko/power-local-llm/openhuman-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료",
            "주요 차이": "기억과 다양한 앱 연동을 갖춘 에이전트"
          }
        ],
        "note": "PromptQuorum 디렉터리 정보입니다. PenguinHarness와 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "API 키가 필요합니까?",
            "a": "모델이 필요합니다. 업체 키, 연결 계정, 자체 서버 중 하나면 됩니다."
          },
          {
            "q": "개발자 전용입니까?",
            "a": "데스크톱 앱은 터미널이 필요 없지만 모델과 권한 선택에는 기술적 판단이 필요합니다."
          },
          {
            "q": "오프라인에서 됩니까?",
            "a": "로컬 모델 서버를 쓰면 모델 호출은 로컬에 남지만 설치, 업데이트, 웹 도구는 네트워크를 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "PenguinHarness는 데스크톱 앱과 자유로운 모델 선택을 갖춘 개방형 에이전트 작업대를 원하는 기술 사용자가 살펴볼 만합니다. 공개된 개인정보 처리방침, 안정된 1.0, 한국어 화면이 필요하면 기다리십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://penguin.ooo) · [README](https://github.com/Prism-Shadow/penguin-harness#readme) · [releases](https://github.com/Prism-Shadow/penguin-harness/releases)",
          "[모델](https://penguin.ooo/docs/models) · [데스크톱 안내](https://penguin.ooo/docs/quickstart-desktop) · [settings](https://penguin.ooo/docs/settings) · [Ollama skill](https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md)",
          "[update check](https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/server/src/services/update-check-service.ts) · [보안 정책](https://github.com/Prism-Shadow/penguin-harness/blob/main/.github/SECURITY.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 에이전트 추천](/ko/power-local-llm/best-local-ai-agents)",
          "[오픈소스 AI 에이전트](/ko/power-local-llm/best-local-ai-agents-open-source)",
          "[Goose 리뷰](/ko/power-local-llm/goose-review)",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
