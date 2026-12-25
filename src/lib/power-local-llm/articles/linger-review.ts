// Linger Review: Its Agents Run With Your Access, Not Sandboxed
// Slug: linger-review
// Companion to: openclaw-review, hermes-agent-review, atomic-bot-review, odysseus-review
// Sources (all read 2026-12-25, no hands-on testing): heylinger.com (home, download, privacy, terms, docs: security, hardware,
// install), the simplexai-labs/linger README, LICENSE and desktop-v0.2.8 release. Speed figures are the maker's. No prices are listed
// for the desktop app, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://heylinger.com",
    "nugget": {
      "angle": "agents run with your access, not sandboxed",
      "fact": "The security docs say Linger limits what agents do through server checks and approvals, not through a sandbox, and that an agent acts with your authority on your computer.",
      "sourceUrl": "https://heylinger.com/docs/security/data-and-privacy",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger Review: Its Agents Run With Your Access, Not Sandboxed",
    "seoTitle": "Linger: Its Agents Run With Your Access, No Sandbox",
    "intro": "Linger is a personal AI agent from SimplexAI that you run on your own computer, with memory, routines and agent teams. The current desktop release is 0.2.8 (Beta), published on 24 December 2026. This review is based on the [Linger website](https://heylinger.com), its documentation and the [GitHub repository](https://github.com/simplexai-labs/linger), read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Linger is a local AI personal agent for Mac, Windows and Linux. Its docs say approvals are not a sandbox. Hardware limits, license and alternatives.",
    "twitterDescription": "Linger is a local AI personal agent for Mac, Windows and Linux. Its docs say approvals are not a sandbox. Hardware limits, license and alternatives.",
    "audience": "People with an Apple Silicon Mac or an NVIDIA PC who consider handing a local agent their files, mail and browser.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger review",
    "targetKeywords": [
      "linger review",
      "linger ai agent",
      "heylinger",
      "local ai personal agent",
      "linger simplexai",
      "self-hosted ai assistant"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger is a source-available personal agent that runs on your own Mac, Windows or Linux computer and can work with local models.** **Its [security documentation](https://heylinger.com/docs/security/data-and-privacy) says agents act with your authority and are limited by checks and approvals, not by a sandbox.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Linger safe to give access to my computer?",
        "answer": "That depends on what the account it runs on can reach. The maker says agents have the access of their runtime, which includes files, signed-in apps and the shell.",
        "bullets": [
          "External apps write only after your confirmation, per the docs.",
          "For data that must stay on your network, the docs say to use a local model and leave other services off.",
          "The Windows installer is not code-signed; the macOS package is signed and notarized.",
          "The desktop app is labelled Beta."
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
        "label": "Before You Install Linger",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Linger?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Data, Privacy and License",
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
            "text": "Linger is a personal agent that runs on your computer and keeps a shared memory of your mail, chats, meetings and files."
          },
          {
            "type": "plain-terms",
            "text": "You give it a goal, it uses agents to work through your apps, and it asks before sending things out, according to its maker."
          }
        ],
        "items": [
          "Release: 0.2.8 (Beta) on 24 December 2026, so no stale-project warning applies.",
          "Local models need an Apple Silicon Mac with 16 GiB or more, or an NVIDIA GPU with 8 GiB or more; Intel Macs are not supported.",
          "You also need an agent runtime: Claude Code, Codex or Pi.",
          "License: Apache 2.0 with added conditions, so it is not plain Apache.",
          "Maker: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapore."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Linger",
        "content": "**Decide which computer and accounts the agent may reach before the first run.**",
        "items": [
          "What a quick install does not show: per the [security docs](https://heylinger.com/docs/security/data-and-privacy), approvals reduce mistakes but the shell and browser tools keep the network access of your user account.",
          "Known limit: the [download page](https://heylinger.com/download), dated 2 December 2026, still calls desktop installers \"coming soon\", while the [0.2.8 release](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) already ships them.",
          "Be careful: the [license](https://github.com/simplexai-labs/linger/blob/main/LICENSE) forbids offering Linger to third parties as a hosted service without written permission and requires keeping its logo in the web interface.",
          "Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Hermes Agent](/power-local-llm/hermes-agent-review) or [Odysseus](/power-local-llm/odysseus-review).",
          "What this page adds: the sandbox caveat, the memory floor for local models and the license condition in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Linger."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Linger?",
        "content": [
          "**Linger is a workspace in which a main assistant, called Another Me, brings in other agents for longer jobs.** It keeps a wiki of your work that is updated every night, can send proactive reminders, can operate desktop apps and Chrome, and records meetings.",
          "Local models run through PolyStrata on NVIDIA PCs or llama.cpp on Apple Silicon, using the Pi runtime. Cloud models through Claude Code, Codex or Pi are optional, and they receive your prompts and context when used. The repository was created on 10 November 2026, so the project is young."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the desktop app from GitHub Releases; Docker Compose is the server route.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Option": "macOS 14 or later, Apple Silicon",
            "How to get it": "[DMG, signed and notarized](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Windows 11 x64",
            "How to get it": "[Setup file or portable ZIP, unsigned](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Linux x64, glibc 2.35 or newer",
            "How to get it": "[tar.gz archive](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Server for several computers",
            "How to get it": "[Docker Compose guide](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Option": "Phone",
            "How to get it": "Companion app: TestFlight beta (iOS) or APK (Android), linked from the [repository](https://github.com/simplexai-labs/linger)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "The maker states that setup checks available memory before proposing a model; see [hardware compatibility](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**Each item comes from the maker’s documentation and none has been tested here.**"
        ],
        "items": [
          "**Memory and wiki.** Mail, chats, meetings and files are filed into pages that every agent can search.",
          "**Agent teams and background work.** The assistant can create agents and hand long tasks to background copies.",
          "**Computer use.** Agents can click and type in desktop apps and, on Mac and Windows, work in your signed-in Chrome.",
          "**Voice.** Meetings, dictation and live voice exist; the website says voice stays off until you add provider keys for recording and live conversation.",
          "**Local speed claim.** SimplexAI reports 45.5 tokens per second for a 125B model on an RTX 3060 12 GB with 64 GB of RAM; its [hardware docs](https://heylinger.com/docs/hardware/compatibility) also say full acceptance on physical 8 and 12 GiB cards is still pending."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data, Privacy and License",
        "content": [
          "**The [privacy policy](https://heylinger.com/privacy) says SimplexAI collects no telemetry of workspace content, files, prompts or local model responses.** The website itself loads Google Tag Manager, and data leaves your machine through services you turn on, such as remote models, Composio connectors, or the Soniox and xAI voice services.",
          "The [license](https://github.com/simplexai-labs/linger/blob/main/LICENSE) is the Linger Open Source License, based on Apache 2.0. Local and internal commercial use is allowed; a commercial license is needed to host it for others or to remove the logo from the web interface."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License / price",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "MIT / free",
            "Key difference": "Agent orchestration framework"
          },
          {
            "App": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "MIT / free",
            "Key difference": "Self-improving agent with persistent memory"
          },
          {
            "App": "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            "Platforms": "Mac, Windows",
            "License / price": "PolyForm Noncommercial (desktop)",
            "Key difference": "Desktop and cloud coworker built on OpenClaw"
          },
          {
            "App": "[Odysseus](/power-local-llm/odysseus-review)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "AGPL-3.0 / free",
            "Key difference": "Self-hosted workspace for chat, agents and documents"
          }
        ],
        "note": "Descriptions come from the directory records; none of these was tested against Linger."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Linger run fully offline?",
            "a": "The project calls it local-first, not local-only. A local model keeps model calls on your machine, but setup downloads models and connected services send data out."
          },
          {
            "q": "Can I use it without a graphics card?",
            "a": "Not with the automatic local-model plan, which needs Apple Silicon or an NVIDIA GPU. A cloud runtime is the other route."
          },
          {
            "q": "Is the phone app standalone?",
            "a": "No. It connects to Linger on your computer and needs desktop 0.2.4 or later."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Linger suits owners of a capable Mac or NVIDIA PC who want a local agent with long-term memory and will set boundaries around it. Its limits are a Beta desktop app, an unsigned Windows build, agents that are not sandboxed and a license with conditions. Speed and quality claims are the maker’s own and untested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Linger website](https://heylinger.com) — product description and download page.",
          "[Security docs](https://heylinger.com/docs/security/data-and-privacy) — data paths and trust assumptions.",
          "[Privacy policy](https://heylinger.com/privacy) and [terms](https://heylinger.com/terms) — company and governing law.",
          "[GitHub repository](https://github.com/simplexai-labs/linger) — README and license.",
          "[Release 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — files and date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenClaw Review](/power-local-llm/openclaw-review) — agent orchestration on your own machine.",
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — an agent with persistent memory.",
          "[Odysseus Review](/power-local-llm/odysseus-review) — a self-hosted AI workspace.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Linger: Its Agents Run With Your Access, No Sandbox",
      "description": "Linger is a local AI personal agent for Mac, Windows and Linux. Its docs say approvals are not a sandbox. Hardware limits, license and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/linger-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Linger"
        },
        {
          "@type": "Thing",
          "name": "Local AI agent"
        },
        {
          "@type": "Thing",
          "name": "Personal assistant"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/linger-review"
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
          "name": "Linger Review",
          "item": "https://www.promptquorum.com/power-local-llm/linger-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger Review der Quellen: Agenten mit Ihren Rechten, ohne Sandbox",
    "seoTitle": "Linger: Agenten mit Ihren Rechten und ohne Sandbox",
    "intro": "Linger ist ein persönlicher KI-Agent von SimplexAI, den Sie auf Ihrem eigenen Rechner betreiben, mit Gedächtnis, Routinen und Agententeams. Die aktuelle Desktop-Version ist 0.2.8 (Beta), veröffentlicht am 24. Dezember 2026. Diese Übersicht stützt sich auf die [Linger-Website](https://heylinger.com), die Dokumentation und das [GitHub-Repository](https://github.com/simplexai-labs/linger), gelesen am 25. Dezember 2026; PromptQuorum hat Linger weder installiert noch getestet.",
    "metaDescription": "Linger ist ein Agent für lokale KI auf Mac, Windows und Linux. Laut Doku sind Freigaben keine Sandbox. Hardwaregrenzen, Lizenz und Alternativen.",
    "twitterDescription": "Linger ist ein Agent für lokale KI auf Mac, Windows und Linux. Laut Doku sind Freigaben keine Sandbox. Hardwaregrenzen, Lizenz und Alternativen.",
    "audience": "Besitzer eines Apple-Silicon-Macs oder NVIDIA-PCs, die überlegen, einem lokalen Agenten Dateien, E-Mails und Browser anzuvertrauen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger Erfahrungen",
    "targetKeywords": [
      "linger ki agent",
      "linger erfahrungen",
      "heylinger",
      "lokale ki persönlicher assistent",
      "linger simplexai",
      "selbst gehosteter ki assistent"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger ist ein persönlicher Agent mit einsehbarem Quellcode unter eigener Lizenz, der auf Ihrem Mac, Windows- oder Linux-Rechner läuft und lokale Modelle nutzen kann.** **Laut [Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) handeln Agenten mit Ihren Rechten und werden durch Prüfungen und Freigaben begrenzt, nicht durch eine Sandbox.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ich Linger Zugriff auf meinen Rechner geben?",
        "answer": "Das hängt davon ab, was das Benutzerkonto erreichen kann. Laut Hersteller haben Agenten den Zugriff ihrer Laufzeitumgebung, also auf Dateien, angemeldete Apps und die Shell.",
        "bullets": [
          "Externe Apps schreiben laut Doku erst nach Ihrer Bestätigung.",
          "Für Daten, die im eigenen Netz bleiben müssen, rät die Doku zu einem lokalen Modell ohne weitere Dienste.",
          "Der Windows-Installer ist nicht signiert; das macOS-Paket ist signiert und notarisiert.",
          "Die Desktop-App ist als Beta gekennzeichnet."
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
        "label": "Bevor Sie Linger installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Linger?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Daten, Datenschutz und Lizenz",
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
            "text": "Linger ist ein persönlicher Agent, der auf Ihrem Rechner läuft und ein gemeinsames Gedächtnis aus E-Mails, Chats, Meetings und Dateien führt."
          },
          {
            "type": "plain-terms",
            "text": "Sie nennen ein Ziel, Agenten arbeiten sich durch Ihre Apps und fragen laut Hersteller nach, bevor etwas nach außen geht."
          }
        ],
        "items": [
          "Version: 0.2.8 (Beta) vom 24. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Lokale Modelle brauchen einen Apple-Silicon-Mac ab 16 GiB oder eine NVIDIA-Karte ab 8 GiB; Intel-Macs werden nicht unterstützt.",
          "Zusätzlich nötig ist eine Agenten-Laufzeit: Claude Code, Codex oder Pi.",
          "Lizenz: Apache 2.0 mit Zusatzbedingungen, also keine reine Apache-Lizenz.",
          "Anbieter: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapur."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Linger installieren",
        "content": "**Legen Sie vor dem ersten Start fest, welchen Rechner und welche Konten der Agent erreichen darf.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) verringern Freigaben Fehler, doch Shell und Browser behalten den Netzzugriff Ihres Benutzerkontos.",
          "Bekannte Grenze: Die [Download-Seite](https://heylinger.com/download) mit Stand 2. Dezember 2026 kündigt Installer noch als „coming soon“ an, obwohl das [Release 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) sie bereits enthält.",
          "Vorsicht: Die [Lizenz](https://github.com/simplexai-labs/linger/blob/main/LICENSE) untersagt es, Linger ohne schriftliche Erlaubnis Dritten als gehosteten Dienst anzubieten, und verlangt, das Logo in der Weboberfläche zu belassen.",
          "Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Hermes Agent](/de/power-local-llm/hermes-agent-review) oder [Odysseus](/de/power-local-llm/odysseus-review).",
          "Was diese Seite ergänzt: den Sandbox-Hinweis, die Speichergrenze für lokale Modelle und die Lizenzbedingung an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Linger nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Linger?",
        "content": [
          "**Linger ist eine Arbeitsumgebung, in der ein Hauptassistent namens Another Me für längere Aufgaben weitere Agenten hinzuzieht.** Er führt ein nächtlich aktualisiertes Wiki Ihrer Arbeit, kann von sich aus erinnern, Desktop-Apps und Chrome bedienen und Meetings aufzeichnen.",
          "Lokale Modelle laufen mit PolyStrata auf NVIDIA-PCs oder llama.cpp auf Apple Silicon über die Laufzeit Pi. Cloud-Modelle über Claude Code, Codex oder Pi sind optional und erhalten bei Nutzung Ihre Eingaben und den Kontext. Das Repository wurde am 10. November 2026 angelegt, das Projekt ist also jung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Die Desktop-App laden Sie über GitHub Releases; für Server gibt es Docker Compose.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Option": "macOS ab 14, Apple Silicon",
            "So erhalten Sie es": "[DMG, signiert und notarisiert](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Windows 11 x64",
            "So erhalten Sie es": "[Setup-Datei oder portable ZIP, unsigniert](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Linux x64, glibc ab 2.35",
            "So erhalten Sie es": "[tar.gz-Archiv](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Server für mehrere Rechner",
            "So erhalten Sie es": "[Anleitung für Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Option": "Smartphone",
            "So erhalten Sie es": "Begleit-App: TestFlight-Beta (iOS) oder APK (Android), verlinkt im [Repository](https://github.com/simplexai-labs/linger)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "Laut Hersteller prüft die Einrichtung den freien Speicher, bevor sie ein Modell vorschlägt; siehe [Hardware-Kompatibilität](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Alle Punkte stammen aus der Herstellerdokumentation; keiner wurde hier getestet.**"
        ],
        "items": [
          "**Gedächtnis und Wiki.** E-Mails, Chats, Meetings und Dateien werden in Seiten abgelegt, die jeder Agent durchsuchen kann.",
          "**Agententeams und Hintergrundarbeit.** Der Assistent kann Agenten anlegen und lange Aufgaben an Hintergrundkopien übergeben.",
          "**Computersteuerung.** Agenten klicken und tippen in Desktop-Apps und arbeiten auf Mac und Windows in Ihrem angemeldeten Chrome.",
          "**Sprache.** Meetings, Diktat und Live-Gespräche sind vorhanden; laut Website bleibt Sprache aus, bis Sie Anbieterschlüssel für Aufnahme und Live-Gespräch hinterlegen.",
          "**Tempoangabe.** SimplexAI nennt 45,5 Token pro Sekunde für ein 125B-Modell auf einer RTX 3060 mit 12 GB und 64 GB RAM; laut [Hardware-Doku](https://heylinger.com/docs/hardware/compatibility) steht die vollständige Abnahme auf physischen 8- und 12-GiB-Karten noch aus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten, Datenschutz und Lizenz",
        "content": [
          "**Laut [Datenschutzerklärung](https://heylinger.com/privacy) erhebt SimplexAI keine Telemetrie zu Inhalten, Dateien, Eingaben oder lokalen Modellantworten.** Die Website selbst lädt den Google Tag Manager, und Daten verlassen Ihren Rechner über Dienste, die Sie einschalten, etwa entfernte Modelle, Composio-Anbindungen oder die Sprachdienste Soniox und xAI.",
          "Die [Lizenz](https://github.com/simplexai-labs/linger/blob/main/LICENSE) ist die Linger Open Source License auf Basis von Apache 2.0. Lokale und interne gewerbliche Nutzung ist erlaubt; für das Hosten für andere oder das Entfernen des Logos ist eine kommerzielle Lizenz nötig."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "MIT / kostenlos",
            "Wichtigster Unterschied": "Framework für Agenten-Orchestrierung"
          },
          {
            "App": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "MIT / kostenlos",
            "Wichtigster Unterschied": "Selbstverbessernder Agent mit dauerhaftem Gedächtnis"
          },
          {
            "App": "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            "Plattformen": "Mac, Windows",
            "Lizenz / Preis": "PolyForm Noncommercial (desktop)",
            "Wichtigster Unterschied": "Desktop- und Cloud-Assistent auf OpenClaw-Basis"
          },
          {
            "App": "[Odysseus](/de/power-local-llm/odysseus-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "AGPL-3.0 / kostenlos",
            "Wichtigster Unterschied": "Selbst gehosteter Arbeitsbereich für Chat, Agenten und Dokumente"
          }
        ],
        "note": "Die Beschreibungen stammen aus den Verzeichniseinträgen; keines der Programme wurde gegen Linger getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Linger komplett offline?",
            "a": "Das Projekt nennt es local-first, nicht ausschließlich lokal. Ein lokales Modell hält die Modellaufrufe auf Ihrem Rechner, doch die Einrichtung lädt Modelle herunter und angebundene Dienste senden Daten nach außen."
          },
          {
            "q": "Geht es ohne Grafikkarte?",
            "a": "Nicht mit dem automatischen Plan für lokale Modelle, der Apple Silicon oder eine NVIDIA-Karte braucht. Die Alternative ist eine Cloud-Laufzeit."
          },
          {
            "q": "Funktioniert die Handy-App allein?",
            "a": "Nein. Sie verbindet sich mit Linger auf Ihrem Rechner und braucht Desktop 0.2.4 oder neuer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Linger passt zu Besitzern eines leistungsfähigen Macs oder NVIDIA-PCs, die einen lokalen Agenten mit Langzeitgedächtnis wollen und ihm Grenzen setzen. Einschränkungen sind die Beta-Desktop-App, der unsignierte Windows-Build, Agenten ohne Sandbox und eine Lizenz mit Bedingungen. Tempo- und Qualitätsangaben stammen vom Hersteller und sind hier ungeprüft."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Linger-Website](https://heylinger.com) — Produktbeschreibung und Download-Seite.",
          "[Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) — Datenwege und Vertrauensannahmen.",
          "[Datenschutzerklärung](https://heylinger.com/privacy) und [Nutzungsbedingungen](https://heylinger.com/terms) — Unternehmen und anwendbares Recht.",
          "[GitHub-Repository](https://github.com/simplexai-labs/linger) — README und Lizenz.",
          "[Release 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — Dateien und Datum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenClaw im Überblick](/de/power-local-llm/openclaw-review) — Agenten-Orchestrierung auf dem eigenen Rechner.",
          "[Hermes Agent im Überblick](/de/power-local-llm/hermes-agent-review) — ein Agent mit dauerhaftem Gedächtnis.",
          "[Odysseus im Überblick](/de/power-local-llm/odysseus-review) — ein selbst gehosteter KI-Arbeitsbereich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger : des agents avec vos droits d’accès, sans bac à sable",
    "seoTitle": "Linger : des agents avec vos droits, sans bac à sable",
    "intro": "Linger est un agent personnel de SimplexAI que vous exécutez sur votre propre ordinateur, avec mémoire, routines et équipes d’agents. La version de bureau actuelle est la 0.2.8 (bêta), publiée le 24 décembre 2026. Cet article s’appuie sur le [site de Linger](https://heylinger.com), sa documentation et le [dépôt GitHub](https://github.com/simplexai-labs/linger), consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Linger est un agent d’IA locale pour Mac, Windows et Linux. Sa documentation précise que les validations ne sont pas un bac à sable. Limites et licence.",
    "twitterDescription": "Linger est un agent d’IA locale pour Mac, Windows et Linux. Sa documentation précise que les validations ne sont pas un bac à sable. Limites et licence.",
    "audience": "Les propriétaires d’un Mac Apple Silicon ou d’un PC NVIDIA qui envisagent de confier leurs fichiers, courriels et navigateur à un agent local.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger avis",
    "targetKeywords": [
      "linger agent ia",
      "linger avis",
      "heylinger",
      "agent personnel ia locale",
      "linger simplexai",
      "assistant ia auto-hébergé"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger est un agent personnel au code source disponible qui tourne sur votre Mac, PC Windows ou Linux et peut utiliser des modèles locaux.** **Sa [documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy) indique que les agents agissent avec votre autorité et sont limités par des contrôles et des validations, pas par un bac à sable.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on donner à Linger accès à son ordinateur ?",
        "answer": "Cela dépend de ce que le compte utilisateur peut atteindre. Selon l’éditeur, les agents ont l’accès de leur environnement d’exécution : fichiers, applications connectées et shell.",
        "bullets": [
          "Selon la documentation, les applications externes n’écrivent qu’après votre confirmation.",
          "Pour des données qui doivent rester sur votre réseau, elle conseille un modèle local sans autres services.",
          "L’installateur Windows n’est pas signé ; le paquet macOS est signé et notarié.",
          "L’application de bureau est annoncée en bêta."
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
        "label": "Avant d’installer Linger",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Linger ?",
        "anchor": "what-is"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Données, confidentialité et licence",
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
            "text": "Linger est un agent personnel installé sur votre ordinateur qui tient une mémoire commune de vos courriels, discussions, réunions et fichiers."
          },
          {
            "type": "plain-terms",
            "text": "Vous donnez un objectif, des agents travaillent dans vos applications et, selon l’éditeur, demandent avant d’envoyer quoi que ce soit."
          }
        ],
        "items": [
          "Version : 0.2.8 (bêta) du 24 décembre 2026, donc pas d’alerte de projet délaissé.",
          "Les modèles locaux exigent un Mac Apple Silicon d’au moins 16 Gio ou un GPU NVIDIA d’au moins 8 Gio ; les Mac Intel ne sont pas pris en charge.",
          "Il faut aussi un moteur d’agent : Claude Code, Codex ou Pi.",
          "Licence : Apache 2.0 avec conditions ajoutées, ce n’est donc pas une licence Apache pure.",
          "Éditeur : SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapour."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Linger",
        "content": "**Décidez avant le premier lancement quel ordinateur et quels comptes l’agent peut atteindre.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : selon la [documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy), les validations réduisent les erreurs, mais le shell et le navigateur gardent l’accès réseau de votre compte.",
          "Limite connue : la [page de téléchargement](https://heylinger.com/download), datée du 2 décembre 2026, annonce encore les installateurs « coming soon » alors que la [version 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) les fournit.",
          "Prudence : la [licence](https://github.com/simplexai-labs/linger/blob/main/LICENSE) interdit de proposer Linger à des tiers comme service hébergé sans autorisation écrite et impose de conserver le logo dans l’interface web.",
          "Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Hermes Agent](/fr/power-local-llm/hermes-agent-review) ou [Odysseus](/fr/power-local-llm/odysseus-review).",
          "Ce que cette page apporte : la réserve sur le bac à sable, le minimum de mémoire pour les modèles locaux et la condition de licence au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Linger."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Linger ?",
        "content": [
          "**Linger est un espace de travail où un assistant principal, Another Me, fait appel à d’autres agents pour les tâches longues.** Il tient un wiki de votre activité mis à jour chaque nuit, peut vous relancer, piloter des applications de bureau et Chrome, et enregistrer des réunions.",
          "Les modèles locaux tournent avec PolyStrata sur PC NVIDIA ou llama.cpp sur Apple Silicon, via le moteur Pi. Les modèles cloud via Claude Code, Codex ou Pi sont facultatifs et reçoivent alors vos requêtes et le contexte. Le dépôt a été créé le 10 novembre 2026 : le projet est jeune."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**L’application de bureau se télécharge sur GitHub Releases ; Docker Compose sert pour un serveur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Option": "macOS 14 ou plus, Apple Silicon",
            "Comment l’obtenir": "[DMG signé et notarié](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Windows 11 x64",
            "Comment l’obtenir": "[Installateur ou ZIP portable, non signé](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Linux x64, glibc 2.35 ou plus",
            "Comment l’obtenir": "[Archive tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Option": "Serveur pour plusieurs machines",
            "Comment l’obtenir": "[Guide Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Option": "Téléphone",
            "Comment l’obtenir": "Application compagnon : bêta TestFlight (iOS) ou APK (Android), liée dans le [dépôt](https://github.com/simplexai-labs/linger)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "Selon l’éditeur, la configuration vérifie la mémoire disponible avant de proposer un modèle ; voir la [compatibilité matérielle](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Chaque point vient de la documentation de l’éditeur et aucun n’a été testé ici.**"
        ],
        "items": [
          "**Mémoire et wiki.** Courriels, discussions, réunions et fichiers sont classés dans des pages consultables par tous les agents.",
          "**Équipes d’agents et travail en arrière-plan.** L’assistant peut créer des agents et confier les tâches longues à des copies en arrière-plan.",
          "**Contrôle de l’ordinateur.** Les agents cliquent et saisissent dans les applications et, sur Mac et Windows, utilisent votre Chrome connecté.",
          "**Voix.** Réunions, dictée et conversation en direct existent ; selon le site, la voix reste désactivée tant que vous n’ajoutez pas les clés des fournisseurs d’enregistrement et de conversation.",
          "**Vitesse annoncée.** SimplexAI indique 45,5 tokens par seconde pour un modèle 125B sur RTX 3060 12 Go avec 64 Go de RAM ; sa [documentation matérielle](https://heylinger.com/docs/hardware/compatibility) précise que la validation complète sur de vraies cartes de 8 et 12 Gio reste à faire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données, confidentialité et licence",
        "content": [
          "**La [politique de confidentialité](https://heylinger.com/privacy) indique que SimplexAI ne collecte aucune télémétrie sur le contenu, les fichiers, les requêtes ou les réponses du modèle local.** Le site web charge Google Tag Manager, et des données quittent votre machine via les services que vous activez : modèles distants, connecteurs Composio ou services vocaux Soniox et xAI.",
          "La [licence](https://github.com/simplexai-labs/linger/blob/main/LICENSE) est la Linger Open Source License, basée sur Apache 2.0. L’usage local et commercial interne est permis ; une licence commerciale est requise pour l’héberger pour autrui ou retirer le logo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence / prix",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "MIT / gratuit",
            "Différence principale": "Framework d’orchestration d’agents"
          },
          {
            "Application": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "MIT / gratuit",
            "Différence principale": "Agent auto-améliorant à mémoire persistante"
          },
          {
            "Application": "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            "Plateformes": "Mac, Windows",
            "Licence / prix": "PolyForm Noncommercial (desktop)",
            "Différence principale": "Assistant de bureau et cloud bâti sur OpenClaw"
          },
          {
            "Application": "[Odysseus](/fr/power-local-llm/odysseus-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "AGPL-3.0 / gratuit",
            "Différence principale": "Espace auto-hébergé pour chat, agents et documents"
          }
        ],
        "note": "Les descriptions viennent des fiches de l’annuaire ; aucun n’a été comparé à Linger en test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Linger fonctionne-t-il entièrement hors ligne ?",
            "a": "Le projet se dit local-first, pas exclusivement local. Un modèle local garde les appels sur votre machine, mais l’installation télécharge des modèles et les services connectés envoient des données."
          },
          {
            "q": "Peut-on s’en servir sans carte graphique ?",
            "a": "Pas avec le plan automatique de modèle local, qui exige Apple Silicon ou un GPU NVIDIA. L’autre voie est un modèle cloud."
          },
          {
            "q": "L’application mobile est-elle autonome ?",
            "a": "Non. Elle se connecte au Linger de votre ordinateur et requiert la version de bureau 0.2.4 ou plus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Linger convient aux propriétaires d’un Mac ou d’un PC NVIDIA puissant qui veulent un agent local à mémoire longue et lui fixeront des limites. Ses réserves : application de bureau en bêta, version Windows non signée, agents sans bac à sable et licence à conditions. Les chiffres de vitesse et de qualité viennent de l’éditeur et n’ont pas été vérifiés ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Linger](https://heylinger.com) — présentation et page de téléchargement.",
          "[Documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy) — circulation des données et hypothèses de confiance.",
          "[Politique de confidentialité](https://heylinger.com/privacy) et [conditions](https://heylinger.com/terms) — société et droit applicable.",
          "[Dépôt GitHub](https://github.com/simplexai-labs/linger) — README et licence.",
          "[Version 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — fichiers et date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation d’OpenClaw](/fr/power-local-llm/openclaw-review) — orchestration d’agents sur votre machine.",
          "[Présentation de Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent à mémoire persistante.",
          "[Présentation d’Odysseus](/fr/power-local-llm/odysseus-review) — un espace d’IA auto-hébergé.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger: agentes con tus permisos de acceso y sin sandbox",
    "seoTitle": "Linger: agentes con tus permisos de acceso, sin sandbox",
    "intro": "Linger es un agente personal de SimplexAI que ejecutas en tu propio ordenador, con memoria, rutinas y equipos de agentes. La versión de escritorio actual es la 0.2.8 (beta), publicada el 24 de diciembre de 2026. Este artículo se basa en la [web de Linger](https://heylinger.com), su documentación y el [repositorio de GitHub](https://github.com/simplexai-labs/linger), consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Linger es un agente de IA local para Mac, Windows y Linux. Su documentación avisa de que las aprobaciones no son un sandbox. Requisitos y licencia.",
    "twitterDescription": "Linger es un agente de IA local para Mac, Windows y Linux. Su documentación avisa de que las aprobaciones no son un sandbox. Requisitos y licencia.",
    "audience": "Personas con un Mac Apple Silicon o un PC NVIDIA que piensan confiar sus archivos, correo y navegador a un agente local.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger opiniones",
    "targetKeywords": [
      "linger agente ia",
      "linger opiniones",
      "heylinger",
      "agente personal ia local",
      "linger simplexai",
      "asistente ia autoalojado"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger es un agente personal con código fuente disponible que funciona en tu Mac, Windows o Linux y puede usar modelos locales.** **Su [documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy) indica que los agentes actúan con tu autoridad y se limitan mediante comprobaciones y aprobaciones, no con un sandbox.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo dar a Linger acceso a mi ordenador?",
        "answer": "Depende de lo que pueda alcanzar tu cuenta de usuario. Según el fabricante, los agentes tienen el acceso de su entorno de ejecución: archivos, apps con sesión iniciada y terminal.",
        "bullets": [
          "Según la documentación, las apps externas solo escriben tras tu confirmación.",
          "Para datos que deben quedarse en tu red, recomienda un modelo local y no activar otros servicios.",
          "El instalador de Windows no está firmado; el paquete de macOS está firmado y notarizado.",
          "La app de escritorio está marcada como beta."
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
        "label": "Antes de instalar Linger",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Linger?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Datos, privacidad y licencia",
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
            "text": "Linger es un agente personal que se ejecuta en tu equipo y mantiene una memoria común de tu correo, chats, reuniones y archivos."
          },
          {
            "type": "plain-terms",
            "text": "Le das un objetivo, los agentes trabajan en tus apps y, según el fabricante, preguntan antes de enviar nada."
          }
        ],
        "items": [
          "Versión: 0.2.8 (beta) del 24 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.",
          "Los modelos locales exigen un Mac Apple Silicon de 16 GiB o más, o una GPU NVIDIA de 8 GiB o más; los Mac Intel no son compatibles.",
          "También necesitas un entorno de agentes: Claude Code, Codex o Pi.",
          "Licencia: Apache 2.0 con condiciones añadidas, no es Apache sin más.",
          "Fabricante: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapur."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Linger",
        "content": "**Decide antes del primer uso qué equipo y qué cuentas puede alcanzar el agente.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy), las aprobaciones reducen errores, pero la terminal y el navegador conservan el acceso de red de tu cuenta.",
          "Límite conocido: la [página de descarga](https://heylinger.com/download), fechada el 2 de diciembre de 2026, aún dice que los instaladores llegarán pronto, aunque la [versión 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) ya los incluye.",
          "Cuidado: la [licencia](https://github.com/simplexai-labs/linger/blob/main/LICENSE) prohíbe ofrecer Linger a terceros como servicio alojado sin permiso por escrito y exige mantener el logotipo en la interfaz web.",
          "Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Hermes Agent](/es/power-local-llm/hermes-agent-review) u [Odysseus](/es/power-local-llm/odysseus-review).",
          "Lo que añade esta página: la advertencia sobre el sandbox, la memoria mínima para modelos locales y la condición de la licencia en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Linger."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Linger?",
        "content": [
          "**Linger es un espacio de trabajo en el que un asistente principal, Another Me, incorpora otros agentes para tareas largas.** Mantiene una wiki de tu trabajo que se actualiza cada noche, puede avisarte por iniciativa propia, manejar apps de escritorio y Chrome y grabar reuniones.",
          "Los modelos locales funcionan con PolyStrata en PC NVIDIA o llama.cpp en Apple Silicon mediante el entorno Pi. Los modelos en la nube a través de Claude Code, Codex o Pi son opcionales y reciben tus peticiones y el contexto cuando los usas. El repositorio se creó el 10 de noviembre de 2026: el proyecto es joven."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La app de escritorio se descarga en GitHub Releases; para servidores existe Docker Compose.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Opción": "macOS 14 o posterior, Apple Silicon",
            "Cómo conseguirlo": "[DMG firmado y notarizado](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opción": "Windows 11 x64",
            "Cómo conseguirlo": "[Instalador o ZIP portátil, sin firma](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opción": "Linux x64, glibc 2.35 o superior",
            "Cómo conseguirlo": "[Archivo tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opción": "Servidor para varios equipos",
            "Cómo conseguirlo": "[Guía de Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Opción": "Teléfono",
            "Cómo conseguirlo": "App complementaria: beta de TestFlight (iOS) o APK (Android), enlazada en el [repositorio](https://github.com/simplexai-labs/linger)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "El fabricante indica que la configuración comprueba la memoria libre antes de proponer un modelo; consulta la [compatibilidad de hardware](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Cada punto procede de la documentación del fabricante y ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Memoria y wiki.** Correo, chats, reuniones y archivos se ordenan en páginas que todos los agentes pueden consultar.",
          "**Equipos de agentes y trabajo en segundo plano.** El asistente puede crear agentes y delegar tareas largas en copias en segundo plano.",
          "**Control del ordenador.** Los agentes hacen clic y escriben en apps y, en Mac y Windows, usan tu Chrome con la sesión iniciada.",
          "**Voz.** Hay reuniones, dictado y conversación en vivo; según la web, la voz sigue desactivada hasta que añadas las claves de los proveedores de grabación y conversación.",
          "**Velocidad declarada.** SimplexAI informa de 45,5 tokens por segundo con un modelo 125B en una RTX 3060 de 12 GB y 64 GB de RAM; su [documentación de hardware](https://heylinger.com/docs/hardware/compatibility) añade que falta la validación completa en tarjetas físicas de 8 y 12 GiB."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos, privacidad y licencia",
        "content": [
          "**La [política de privacidad](https://heylinger.com/privacy) dice que SimplexAI no recoge telemetría del contenido, archivos, peticiones ni respuestas del modelo local.** La web carga Google Tag Manager, y salen datos de tu equipo por los servicios que actives: modelos remotos, conectores de Composio o los servicios de voz Soniox y xAI.",
          "La [licencia](https://github.com/simplexai-labs/linger/blob/main/LICENSE) es la Linger Open Source License, basada en Apache 2.0. Se permite el uso local y comercial interno; hace falta licencia comercial para alojarlo para terceros o quitar el logotipo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia / precio",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "MIT / gratis",
            "Diferencia principal": "Framework de orquestación de agentes"
          },
          {
            "Aplicación": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "MIT / gratis",
            "Diferencia principal": "Agente que se automejora con memoria persistente"
          },
          {
            "Aplicación": "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            "Plataformas": "Mac, Windows",
            "Licencia / precio": "PolyForm Noncommercial (desktop)",
            "Diferencia principal": "Asistente de escritorio y nube basado en OpenClaw"
          },
          {
            "Aplicación": "[Odysseus](/es/power-local-llm/odysseus-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "AGPL-3.0 / gratis",
            "Diferencia principal": "Espacio autoalojado para chat, agentes y documentos"
          }
        ],
        "note": "Las descripciones vienen de las fichas del directorio; ninguno se ha probado frente a Linger."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Linger totalmente sin conexión?",
            "a": "El proyecto se define como local primero, no solo local. Un modelo local mantiene las llamadas en tu equipo, pero la instalación descarga modelos y los servicios conectados envían datos."
          },
          {
            "q": "¿Se puede usar sin tarjeta gráfica?",
            "a": "No con el plan automático de modelo local, que requiere Apple Silicon o una GPU NVIDIA. La otra vía es un entorno en la nube."
          },
          {
            "q": "¿La app del móvil funciona sola?",
            "a": "No. Se conecta con Linger en tu ordenador y necesita la versión de escritorio 0.2.4 o posterior."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Linger encaja con quien tenga un Mac o PC NVIDIA capaz, quiera un agente local con memoria a largo plazo y esté dispuesto a ponerle límites. Sus pegas son una app en beta, una versión de Windows sin firma, agentes sin sandbox y una licencia con condiciones. Las cifras de velocidad y calidad son del fabricante y no se han comprobado aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Linger](https://heylinger.com) — descripción y página de descarga.",
          "[Documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy) — recorrido de los datos y supuestos de confianza.",
          "[Política de privacidad](https://heylinger.com/privacy) y [condiciones](https://heylinger.com/terms) — empresa y ley aplicable.",
          "[Repositorio de GitHub](https://github.com/simplexai-labs/linger) — README y licencia.",
          "[Versión 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — archivos y fecha."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — orquestación de agentes en tu equipo.",
          "[Análisis de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente con memoria persistente.",
          "[Análisis de Odysseus](/es/power-local-llm/odysseus-review) — un espacio de IA autoalojado.",
          "[Directorio de aplicaciones de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger: agentes com o seu nível de acesso e sem sandbox",
    "seoTitle": "Linger: agentes com o seu nível de acesso, sem sandbox",
    "intro": "Linger é um agente pessoal da SimplexAI que você executa no próprio computador, com memória, rotinas e equipes de agentes. A versão de desktop atual é a 0.2.8 (beta), publicada em 24 de dezembro de 2026. Este texto se baseia no [site do Linger](https://heylinger.com), na documentação e no [repositório no GitHub](https://github.com/simplexai-labs/linger), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Linger é um agente de IA local para Mac, Windows e Linux. A documentação avisa que as aprovações não são um sandbox. Requisitos, licença e opções.",
    "twitterDescription": "Linger é um agente de IA local para Mac, Windows e Linux. A documentação avisa que as aprovações não são um sandbox. Requisitos, licença e opções.",
    "audience": "Quem tem um Mac Apple Silicon ou um PC com NVIDIA e pensa em confiar arquivos, e-mail e navegador a um agente local.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger análise",
    "targetKeywords": [
      "linger agente de ia",
      "linger análise",
      "heylinger",
      "agente pessoal ia local",
      "linger simplexai",
      "assistente de ia auto-hospedado"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O Linger é um agente pessoal com código-fonte disponível que roda no seu Mac, Windows ou Linux e pode usar modelos locais.** **A [documentação de segurança](https://heylinger.com/docs/security/data-and-privacy) informa que os agentes agem com a sua autoridade e são limitados por verificações e aprovações, não por um sandbox.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso dar ao Linger acesso ao meu computador?",
        "answer": "Depende do que a sua conta de usuário alcança. Segundo o fabricante, os agentes têm o acesso do ambiente de execução: arquivos, apps conectados e terminal.",
        "bullets": [
          "Segundo a documentação, apps externos só gravam depois da sua confirmação.",
          "Para dados que precisam ficar na sua rede, ela recomenda um modelo local e nenhum outro serviço ativo.",
          "O instalador para Windows não é assinado; o pacote para macOS é assinado e notarizado.",
          "O app de desktop está marcado como beta."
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
        "label": "Antes de instalar o Linger",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é Linger?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Dados, privacidade e licença",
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
            "text": "O Linger é um agente pessoal que roda no seu computador e mantém uma memória comum de e-mails, conversas, reuniões e arquivos."
          },
          {
            "type": "plain-terms",
            "text": "Você define um objetivo, os agentes trabalham nos seus apps e, segundo o fabricante, perguntam antes de enviar algo."
          }
        ],
        "items": [
          "Versão: 0.2.8 (beta) de 24 de dezembro de 2026, portanto sem aviso de projeto parado.",
          "Modelos locais exigem Mac Apple Silicon com 16 GiB ou mais, ou GPU NVIDIA com 8 GiB ou mais; Macs Intel não são suportados.",
          "Também é preciso um ambiente de agentes: Claude Code, Codex ou Pi.",
          "Licença: Apache 2.0 com condições extras, ou seja, não é Apache pura.",
          "Fabricante: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapura."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Linger",
        "content": "**Antes do primeiro uso, decida qual computador e quais contas o agente pode alcançar.**",
        "items": [
          "O que a instalação rápida não mostra: segundo a [documentação de segurança](https://heylinger.com/docs/security/data-and-privacy), as aprovações reduzem erros, mas terminal e navegador mantêm o acesso de rede da sua conta.",
          "Limite conhecido: a [página de download](https://heylinger.com/download), datada de 2 de dezembro de 2026, ainda anuncia os instaladores para breve, embora a [versão 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) já os traga.",
          "Cuidado: a [licença](https://github.com/simplexai-labs/linger/blob/main/LICENSE) proíbe oferecer o Linger a terceiros como serviço hospedado sem autorização por escrito e exige manter o logotipo na interface web.",
          "Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Hermes Agent](/pt/power-local-llm/hermes-agent-review) ou [Odysseus](/pt/power-local-llm/odysseus-review).",
          "O que esta página acrescenta: a ressalva sobre o sandbox, a memória mínima para modelos locais e a condição da licença em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Linger."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é Linger?",
        "content": [
          "**O Linger é um espaço de trabalho em que um assistente principal, o Another Me, chama outros agentes para tarefas longas.** Ele mantém uma wiki do seu trabalho atualizada toda noite, pode avisar por conta própria, operar apps de desktop e o Chrome e gravar reuniões.",
          "Modelos locais rodam com PolyStrata em PCs NVIDIA ou llama.cpp em Apple Silicon, pelo ambiente Pi. Modelos na nuvem via Claude Code, Codex ou Pi são opcionais e recebem seus pedidos e o contexto quando usados. O repositório foi criado em 10 de novembro de 2026, então o projeto é novo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O app de desktop é baixado no GitHub Releases; para servidor há Docker Compose.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Opção": "macOS 14 ou mais novo, Apple Silicon",
            "Como obter": "[DMG assinado e notarizado](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opção": "Windows 11 x64",
            "Como obter": "[Instalador ou ZIP portátil, sem assinatura](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opção": "Linux x64, glibc 2.35 ou mais novo",
            "Como obter": "[Arquivo tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "Opção": "Servidor para vários computadores",
            "Como obter": "[Guia do Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Opção": "Celular",
            "Como obter": "App complementar: beta no TestFlight (iOS) ou APK (Android), com link no [repositório](https://github.com/simplexai-labs/linger)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "O fabricante informa que a configuração verifica a memória livre antes de sugerir um modelo; veja a [compatibilidade de hardware](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Todos os itens vêm da documentação do fabricante e nenhum foi testado aqui.**"
        ],
        "items": [
          "**Memória e wiki.** E-mails, conversas, reuniões e arquivos são organizados em páginas que todos os agentes consultam.",
          "**Equipes de agentes e trabalho em segundo plano.** O assistente pode criar agentes e passar tarefas longas a cópias em segundo plano.",
          "**Uso do computador.** Os agentes clicam e digitam em apps e, no Mac e no Windows, usam o seu Chrome já conectado.",
          "**Voz.** Há reuniões, ditado e conversa ao vivo; segundo o site, a voz fica desligada até você adicionar as chaves dos provedores de gravação e conversa.",
          "**Velocidade informada.** A SimplexAI cita 45,5 tokens por segundo com um modelo 125B em uma RTX 3060 de 12 GB e 64 GB de RAM; a [documentação de hardware](https://heylinger.com/docs/hardware/compatibility) diz que falta a validação completa em placas físicas de 8 e 12 GiB."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados, privacidade e licença",
        "content": [
          "**A [política de privacidade](https://heylinger.com/privacy) afirma que a SimplexAI não coleta telemetria de conteúdo, arquivos, pedidos nem respostas do modelo local.** O site carrega o Google Tag Manager, e dados saem do seu computador pelos serviços que você ligar: modelos remotos, conectores Composio ou os serviços de voz Soniox e xAI.",
          "A [licença](https://github.com/simplexai-labs/linger/blob/main/LICENSE) é a Linger Open Source License, baseada na Apache 2.0. O uso local e comercial interno é permitido; hospedar para terceiros ou remover o logotipo exige licença comercial."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença / preço",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "MIT / grátis",
            "Principal diferença": "Framework de orquestração de agentes"
          },
          {
            "Aplicativo": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "MIT / grátis",
            "Principal diferença": "Agente que se aprimora, com memória persistente"
          },
          {
            "Aplicativo": "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            "Plataformas": "Mac, Windows",
            "Licença / preço": "PolyForm Noncommercial (desktop)",
            "Principal diferença": "Assistente de desktop e nuvem sobre o OpenClaw"
          },
          {
            "Aplicativo": "[Odysseus](/pt/power-local-llm/odysseus-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "AGPL-3.0 / grátis",
            "Principal diferença": "Espaço auto-hospedado para chat, agentes e documentos"
          }
        ],
        "note": "As descrições vêm das fichas do diretório; nenhum foi testado contra o Linger."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Linger funciona totalmente offline?",
            "a": "O projeto se define como local em primeiro lugar, não apenas local. Um modelo local mantém as chamadas no computador, mas a instalação baixa modelos e serviços conectados enviam dados."
          },
          {
            "q": "Dá para usar sem placa de vídeo?",
            "a": "Não com o plano automático de modelo local, que exige Apple Silicon ou GPU NVIDIA. A outra opção é um ambiente na nuvem."
          },
          {
            "q": "O app de celular funciona sozinho?",
            "a": "Não. Ele se conecta ao Linger no seu computador e pede a versão de desktop 0.2.4 ou mais nova."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Linger serve a quem tem um Mac ou PC NVIDIA potente, quer um agente local com memória de longo prazo e vai impor limites a ele. As ressalvas são o app em beta, a versão Windows sem assinatura, agentes sem sandbox e uma licença com condições. Os números de velocidade e qualidade são do fabricante e não foram conferidos aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Linger](https://heylinger.com) — descrição e página de download.",
          "[Documentação de segurança](https://heylinger.com/docs/security/data-and-privacy) — caminho dos dados e premissas de confiança.",
          "[Política de privacidade](https://heylinger.com/privacy) e [termos](https://heylinger.com/terms) — empresa e lei aplicável.",
          "[Repositório no GitHub](https://github.com/simplexai-labs/linger) — README e licença.",
          "[Versão 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — arquivos e data."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — orquestração de agentes no seu computador.",
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente com memória persistente.",
          "[Análise do Odysseus](/pt/power-local-llm/odysseus-review) — um espaço de IA auto-hospedado.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger：エージェントはサンドボックスなしであなたの権限で動く",
    "seoTitle": "Linger：サンドボックスなし、あなたの権限で動くAI",
    "intro": "LingerはSimplexAIの個人向けAIエージェントで、自分のコンピューター上で動かし、記憶・定型作業・エージェントチームを使えます。現在のデスクトップ版は0.2.8（ベータ）で、2026年12月24日に公開されました。この記事は[Linger公式サイト](https://heylinger.com)、ドキュメント、[GitHubリポジトリ](https://github.com/simplexai-labs/linger)を2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "LingerはMac・Windows・Linux向けのローカルAIエージェントです。公式資料は承認がサンドボックスではないと説明しています。必要な性能、ライセンス、代替候補を整理します。",
    "twitterDescription": "LingerはMac・Windows・Linux向けのローカルAIエージェントです。公式資料は承認がサンドボックスではないと説明しています。必要な性能、ライセンス、代替候補を整理します。",
    "audience": "Apple SiliconのMacやNVIDIA搭載PCを持ち、ファイル・メール・ブラウザをローカルのエージェントに任せることを検討している方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger レビュー",
    "targetKeywords": [
      "linger ai エージェント",
      "linger レビュー",
      "heylinger",
      "ローカルai 個人アシスタント",
      "linger simplexai",
      "セルフホスト aiアシスタント"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**LingerはMac、Windows、Linuxで動き、ローカルモデルも使えるソース公開型の個人エージェントです。** **[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy)によると、エージェントはあなたの権限で動作し、制限はサンドボックスではなくチェックと承認によるものです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Lingerにパソコンへのアクセスを許可しても大丈夫ですか。",
        "answer": "利用するユーザーアカウントが何に届くかによります。開発元は、エージェントは実行環境と同じ権限（ファイル、ログイン中のアプリ、シェル）を持つと説明しています。",
        "bullets": [
          "資料によると、外部アプリへの書き込みは確認後にのみ行われます。",
          "データを社内や自宅のネットワークに留めたい場合は、ローカルモデルを使い他のサービスを切るよう案内されています。",
          "Windows版インストーラーは未署名で、macOS版は署名・公証済みです。",
          "デスクトップ版はベータと表示されています。"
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
        "label": "Lingerをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Lingerとは",
        "anchor": "what-is"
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
        "label": "データ・プライバシー・ライセンス",
        "anchor": "privacy"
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
            "text": "Lingerは自分のコンピューターで動き、メール・チャット・会議・ファイルの共通の記憶を持つ個人エージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "目標を伝えるとエージェントがアプリを操作し、開発元によると外部に送る前には確認を求めます。"
          }
        ],
        "items": [
          "バージョン：2026年12月24日公開の0.2.8（ベータ）のため、更新停止の警告は不要です。",
          "ローカルモデルには16GiB以上のApple Silicon Mac、または8GiB以上のNVIDIA GPUが必要で、Intel Macは非対応です。",
          "ほかにClaude Code、Codex、Piのいずれかの実行環境が必要です。",
          "ライセンス：追加条件付きのApache 2.0で、純粋なApacheではありません。",
          "開発元：SIMPLEX AI TECHNOLOGIES PTE. LTD.（シンガポール）。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lingerをインストールする前に",
        "content": "**最初に起動する前に、エージェントが触れてよいコンピューターとアカウントを決めてください。**",
        "items": [
          "かんたん導入では分からないこと：[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy)によると、承認はミスを減らしますが、シェルとブラウザはあなたのアカウントのネットワーク接続をそのまま使えます。",
          "既知の制限：2026年12月2日付の[ダウンロードページ](https://heylinger.com/download)はインストーラーを「準備中」としていますが、[0.2.8のリリース](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)には含まれています。",
          "注意点：[ライセンス](https://github.com/simplexai-labs/linger/blob/main/LICENSE)は、書面の許可なく第三者にホスティングサービスとして提供することを禁じ、Web画面のロゴを残すことを求めています。",
          "代替候補：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Hermes Agent](/ja/power-local-llm/hermes-agent-review)、[Odysseus](/ja/power-local-llm/odysseus-review)。",
          "このページで分かること：サンドボックスに関する注意、ローカルモデルの最低メモリ、ライセンス条件をまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはLingerをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "Lingerとは",
        "content": [
          "**Lingerは、主アシスタント「Another Me」が長い作業に他のエージェントを呼び出すワークスペースです。** 作業内容のWikiを毎晩更新し、自分から通知し、デスクトップアプリやChromeを操作し、会議を記録できます。",
          "ローカルモデルは、NVIDIA搭載PCではPolyStrata、Apple Siliconではllama.cppを使い、Pi経由で動きます。Claude Code、Codex、Piを通じたクラウドモデルは任意で、使うと入力と文脈が送られます。リポジトリは2026年11月10日に作成された新しいプロジェクトです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**デスクトップ版はGitHub Releasesから入手し、サーバー運用はDocker Composeを使います。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[heylinger.com](https://heylinger.com)"
          },
          {
            "項目": "macOS 14以降（Apple Silicon）",
            "入手方法": "[署名・公証済みDMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "項目": "Windows 11 x64",
            "入手方法": "[インストーラーまたはポータブルZIP（未署名）](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "項目": "Linux x64（glibc 2.35以降）",
            "入手方法": "[tar.gzアーカイブ](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "項目": "複数台向けサーバー",
            "入手方法": "[Docker Composeの手順](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "項目": "スマートフォン",
            "入手方法": "連携アプリ：TestFlightベータ（iOS）またはAPK（Android）。[リポジトリ](https://github.com/simplexai-labs/linger)にリンクがあります"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "開発元によると、セットアップは空きメモリを確認してからモデルを提案します。[対応ハードウェア](https://heylinger.com/docs/hardware/compatibility)を参照してください。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はいずれも開発元の資料に基づくもので、ここではテストしていません。**"
        ],
        "items": [
          "**記憶とWiki。** メール、チャット、会議、ファイルを、全エージェントが検索できるページに整理します。",
          "**エージェントチームと裏側の作業。** アシスタントがエージェントを作成し、長い作業をバックグラウンドに任せます。",
          "**コンピューター操作。** アプリのクリックや入力を行い、MacとWindowsではログイン済みのChromeを使います。",
          "**音声。** 会議録音、音声入力、ライブ会話があります。公式サイトによると、録音や会話の事業者キーを設定するまで音声はオフです。",
          "**速度の公称値。** SimplexAIは、RTX 3060 12GBと64GB RAMで125Bモデルが毎秒45.5トークンとしています。[ハードウェア資料](https://heylinger.com/docs/hardware/compatibility)は、8GiBと12GiBの実機での完全な受け入れ確認は未了とも記しています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データ・プライバシー・ライセンス",
        "content": [
          "**[プライバシーポリシー](https://heylinger.com/privacy)によると、SimplexAIは作業内容、ファイル、プロンプト、ローカルモデルの応答に関するテレメトリを収集しません。** 公式サイト自体はGoogle Tag Managerを読み込みます。また、有効にしたサービス（リモートモデル、Composio連携、音声のSonioxやxAI）には端末外にデータが送られます。",
          "[ライセンス](https://github.com/simplexai-labs/linger/blob/main/LICENSE)はApache 2.0を基にしたLinger Open Source Licenseです。ローカル利用と社内の商用利用は可能ですが、他者向けのホスティングやロゴの削除には商用ライセンスが必要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス／価格",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "MIT / 無料",
            "主な違い": "エージェントのオーケストレーション基盤"
          },
          {
            "アプリ": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "MIT / 無料",
            "主な違い": "永続記憶を持つ自己改善型エージェント"
          },
          {
            "アプリ": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "対応環境": "Mac, Windows",
            "ライセンス／価格": "PolyForm Noncommercial (desktop)",
            "主な違い": "OpenClawを基にしたデスクトップ／クラウドの作業支援"
          },
          {
            "アプリ": "[Odysseus](/ja/power-local-llm/odysseus-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "AGPL-3.0 / 無料",
            "主な違い": "チャット・エージェント・文書のセルフホスト環境"
          }
        ],
        "note": "説明はディレクトリの登録情報に基づきます。Lingerとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Lingerは完全にオフラインで動きますか。",
            "a": "開発元はローカル優先であり、ローカル専用ではないとしています。ローカルモデルなら推論は端末内ですが、導入時にモデルをダウンロードし、連携サービスはデータを送信します。"
          },
          {
            "q": "グラフィックボードなしで使えますか。",
            "a": "ローカルモデルの自動構成は使えません。Apple SiliconかNVIDIA GPUが必要です。それ以外はクラウドの実行環境を使います。"
          },
          {
            "q": "スマホアプリは単体で使えますか。",
            "a": "使えません。パソコン上のLingerに接続するもので、デスクトップ版0.2.4以降が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Lingerは、性能の高いMacやNVIDIA搭載PCがあり、長期記憶を持つローカルエージェントに自分で境界を設けられる方に向いています。デスクトップ版がベータであること、Windows版が未署名であること、サンドボックスがないこと、ライセンスに条件があることに注意が必要です。速度や品質の数値は開発元の主張で、ここでは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Linger公式サイト](https://heylinger.com) — 製品説明とダウンロードページ。",
          "[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy) — データの流れと信頼の前提。",
          "[プライバシーポリシー](https://heylinger.com/privacy)と[利用規約](https://heylinger.com/terms) — 運営会社と準拠法。",
          "[GitHubリポジトリ](https://github.com/simplexai-labs/linger) — READMEとライセンス。",
          "[リリース0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — 配布ファイルと日付。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenClawの解説](/ja/power-local-llm/openclaw-review) — 自分の端末でのエージェント連携。",
          "[Hermes Agentの解説](/ja/power-local-llm/hermes-agent-review) — 永続記憶を持つエージェント。",
          "[Odysseusの解説](/ja/power-local-llm/odysseus-review) — セルフホストのAI作業環境。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger：智能体以你的权限运行，没有沙箱",
    "seoTitle": "Linger：智能体以你的权限运行，没有沙箱隔离",
    "intro": "Linger 是 SimplexAI 推出的个人 AI 智能体，在你自己的电脑上运行，具备记忆、例行任务和智能体团队功能。当前桌面版为 0.2.8（测试版），发布于 2026年12月24日。本文依据 [Linger 官网](https://heylinger.com)、官方文档和 [GitHub 仓库](https://github.com/simplexai-labs/linger)，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "Linger 是面向 Mac、Windows 和 Linux 的本地 AI 个人智能体。官方文档说明审批并不等于沙箱。本文整理硬件门槛、许可证限制和替代方案。",
    "twitterDescription": "Linger 是面向 Mac、Windows 和 Linux 的本地 AI 个人智能体。官方文档说明审批并不等于沙箱。本文整理硬件门槛、许可证限制和替代方案。",
    "audience": "拥有 Apple Silicon Mac 或 NVIDIA 电脑、考虑把文件、邮件和浏览器交给本地智能体的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger 评测",
    "targetKeywords": [
      "linger ai 智能体",
      "linger 评测",
      "heylinger",
      "本地 ai 个人助理",
      "linger simplexai",
      "自托管 ai 助手"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger 是一款源码可见的个人智能体，可在 Mac、Windows 或 Linux 上运行并使用本地模型。** **其[安全文档](https://heylinger.com/docs/security/data-and-privacy)指出，智能体以你的权限行事，靠检查和审批加以限制，而不是沙箱。**",
    "quickAnswerTop": {
      "zh": {
        "question": "可以放心让 Linger 访问我的电脑吗？",
        "answer": "取决于运行它的系统账户能访问什么。开发方称，智能体拥有其运行环境的访问权限，包括文件、已登录的应用和命令行。",
        "bullets": [
          "文档称，对外部应用的写入需经你确认后才执行。",
          "若数据必须留在本地网络，文档建议使用本地模型并关闭其他服务。",
          "Windows 安装包未签名；macOS 安装包已签名并公证。",
          "桌面版标注为测试版。"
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
        "label": "安装 Linger 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Linger？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据、隐私与许可证",
        "anchor": "privacy"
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
            "text": "Linger 是运行在你电脑上的个人智能体，为邮件、聊天、会议和文件建立共享记忆。"
          },
          {
            "type": "plain-terms",
            "text": "你给出目标，智能体在你的应用中完成工作；开发方称对外发送前会先询问。"
          }
        ],
        "items": [
          "版本：2026年12月24日发布的 0.2.8（测试版），无需停更警告。",
          "本地模型需要 16 GiB 及以上内存的 Apple Silicon Mac，或 8 GiB 及以上显存的 NVIDIA 显卡；不支持 Intel Mac。",
          "还需要一个智能体运行环境：Claude Code、Codex 或 Pi。",
          "许可证：附加条件的 Apache 2.0，并非原版 Apache。",
          "开发方：SIMPLEX AI TECHNOLOGIES PTE. LTD.（新加坡）。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Linger 之前",
        "content": "**首次运行前，先确定智能体可以接触哪台电脑和哪些账户。**",
        "items": [
          "快速安装时看不到的内容：据[安全文档](https://heylinger.com/docs/security/data-and-privacy)，审批能减少失误，但命令行和浏览器工具仍拥有你账户的联网权限。",
          "已知限制：标注日期为 2026年12月2日的[下载页面](https://heylinger.com/download)仍称安装包“即将推出”，而 [0.2.8 版本](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)已经提供。",
          "注意：[许可证](https://github.com/simplexai-labs/linger/blob/main/LICENSE)禁止未经书面许可将 Linger 作为托管服务提供给第三方，并要求保留网页界面中的徽标。",
          "替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Hermes Agent](/zh/power-local-llm/hermes-agent-review) 或 [Odysseus](/zh/power-local-llm/odysseus-review)。",
          "本页的补充：把沙箱提醒、本地模型的内存门槛和许可证条件汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 Linger。"
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 Linger？",
        "content": [
          "**Linger 是一个工作区，主助理 Another Me 会在处理较长任务时调用其他智能体。** 它每晚更新记录你工作内容的知识库，可主动提醒，可操作桌面应用和 Chrome，并记录会议。",
          "本地模型在 NVIDIA 电脑上通过 PolyStrata、在 Apple Silicon 上通过 llama.cpp 运行，运行环境为 Pi。经 Claude Code、Codex 或 Pi 调用云端模型是可选项，使用时会发送你的提示和上下文。该仓库创建于 2026年11月10日，项目尚新。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**桌面版从 GitHub Releases 下载；服务器部署使用 Docker Compose。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[heylinger.com](https://heylinger.com)"
          },
          {
            "项目": "macOS 14 及以上，Apple Silicon",
            "获取方式": "[已签名并公证的 DMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "项目": "Windows 11 x64",
            "获取方式": "[安装程序或便携 ZIP，未签名](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "项目": "Linux x64，glibc 2.35 及以上",
            "获取方式": "[tar.gz 压缩包](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "项目": "多台电脑共用的服务器",
            "获取方式": "[Docker Compose 指南](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "项目": "手机",
            "获取方式": "配套应用：TestFlight 测试版（iOS）或 APK（Android），链接见[仓库](https://github.com/simplexai-labs/linger)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "开发方称安装过程会先检查可用内存再推荐模型；参见[硬件兼容性](https://heylinger.com/docs/hardware/compatibility)。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下各项均来自开发方文档，本文未做测试。**"
        ],
        "items": [
          "**记忆与知识库。** 邮件、聊天、会议和文件被整理成所有智能体都能检索的页面。",
          "**智能体团队与后台任务。** 助理可创建智能体，并把耗时任务交给后台副本。",
          "**电脑操作。** 智能体可在桌面应用中点击和输入，在 Mac 和 Windows 上还可使用你已登录的 Chrome。",
          "**语音。** 支持会议记录、听写和实时语音；官网称在填入录音与对话服务的密钥前，语音保持关闭。",
          "**官方速度数据。** SimplexAI 称在 RTX 3060 12 GB 加 64 GB 内存上运行 125B 模型可达每秒 45.5 个 token；其[硬件文档](https://heylinger.com/docs/hardware/compatibility)同时说明 8 GiB 和 12 GiB 实体显卡的完整验收尚未完成。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据、隐私与许可证",
        "content": [
          "**[隐私政策](https://heylinger.com/privacy)称 SimplexAI 不收集工作区内容、文件、提示或本地模型回复的遥测数据。** 官网本身加载 Google Tag Manager；你启用的服务会让数据离开本机，例如远程模型、Composio 连接器或 Soniox、xAI 语音服务。",
          "[许可证](https://github.com/simplexai-labs/linger/blob/main/LICENSE)为基于 Apache 2.0 的 Linger Open Source License。允许本地及内部商业使用；为他人托管或移除徽标需要商业许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证 / 价格",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "MIT / 免费",
            "主要区别": "智能体编排框架"
          },
          {
            "应用": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "MIT / 免费",
            "主要区别": "带持久记忆、可自我改进的智能体"
          },
          {
            "应用": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "平台": "Mac, Windows",
            "许可证 / 价格": "PolyForm Noncommercial (desktop)",
            "主要区别": "基于 OpenClaw 的桌面与云端协作助手"
          },
          {
            "应用": "[Odysseus](/zh/power-local-llm/odysseus-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "AGPL-3.0 / 免费",
            "主要区别": "聊天、智能体与文档的自托管工作区"
          }
        ],
        "note": "说明取自目录记录；未与 Linger 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Linger 能完全离线运行吗？",
            "a": "项目自称本地优先，而非仅限本地。使用本地模型时推理在本机完成，但安装时需下载模型，已连接的服务会向外发送数据。"
          },
          {
            "q": "没有独立显卡能用吗？",
            "a": "无法使用本地模型的自动配置，它要求 Apple Silicon 或 NVIDIA 显卡。其他机器可改用云端运行环境。"
          },
          {
            "q": "手机应用能单独使用吗？",
            "a": "不能。它连接你电脑上的 Linger，要求桌面版 0.2.4 或更高。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Linger 适合拥有性能较强的 Mac 或 NVIDIA 电脑、想要带长期记忆的本地智能体并愿意为其划定边界的用户。需要留意桌面版仍在测试、Windows 版未签名、没有沙箱以及许可证附带条件。速度与质量数据来自开发方，本文未核实。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Linger 官网](https://heylinger.com) — 产品介绍与下载页面。",
          "[安全文档](https://heylinger.com/docs/security/data-and-privacy) — 数据流向与信任假设。",
          "[隐私政策](https://heylinger.com/privacy)与[服务条款](https://heylinger.com/terms) — 公司主体与适用法律。",
          "[GitHub 仓库](https://github.com/simplexai-labs/linger) — README 与许可证。",
          "[0.2.8 版本](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — 文件与日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenClaw 介绍](/zh/power-local-llm/openclaw-review) — 在自己电脑上编排智能体。",
          "[Hermes Agent 介绍](/zh/power-local-llm/hermes-agent-review) — 带持久记忆的智能体。",
          "[Odysseus 介绍](/zh/power-local-llm/odysseus-review) — 自托管的 AI 工作区。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger: وكلاء يعملون بصلاحياتك دون بيئة معزولة",
    "seoTitle": "Linger: وكلاء يعملون بصلاحياتك دون أي بيئة معزولة",
    "intro": "Linger وكيل شخصي من SimplexAI تشغّله على حاسوبك، مع ذاكرة ومهام دورية وفرق من الوكلاء. إصدار سطح المكتب الحالي هو 0.2.8 (تجريبي) المنشور في 24 ديسمبر 2026. يستند هذا المقال إلى [موقع Linger](https://heylinger.com) ووثائقه و[مستودعه على GitHub](https://github.com/simplexai-labs/linger) كما اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "Linger وكيل ذكاء اصطناعي محلي لأنظمة Mac وWindows وLinux. توضح وثائقه أن الموافقات ليست بيئة معزولة. متطلبات العتاد والترخيص والبدائل المتاحة.",
    "twitterDescription": "Linger وكيل ذكاء اصطناعي محلي لأنظمة Mac وWindows وLinux. توضح وثائقه أن الموافقات ليست بيئة معزولة. متطلبات العتاد والترخيص والبدائل المتاحة.",
    "audience": "أصحاب أجهزة Mac بمعالج Apple Silicon أو حواسيب NVIDIA الذين يفكرون في منح وكيل محلي ملفاتهم وبريدهم ومتصفحهم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Linger",
    "targetKeywords": [
      "linger وكيل ذكاء اصطناعي",
      "مراجعة linger",
      "heylinger",
      "مساعد ذكاء اصطناعي محلي",
      "linger simplexai",
      "مساعد ذاتي الاستضافة"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger وكيل شخصي مصدره متاح، يعمل على Mac أو Windows أو Linux ويمكنه استخدام نماذج محلية.** **تقول [وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) إن الوكلاء يتصرفون بصلاحياتك، وإن تقييدهم يتم بالفحوص والموافقات لا ببيئة معزولة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكنني منح Linger حق الوصول إلى حاسوبي؟",
        "answer": "يتوقف ذلك على ما يستطيع حساب المستخدم الوصول إليه. يقول المطوّر إن للوكلاء صلاحيات بيئة التشغيل نفسها: الملفات والتطبيقات المسجَّل دخولها وسطر الأوامر.",
        "bullets": [
          "وفق الوثائق، لا تتم الكتابة في التطبيقات الخارجية إلا بعد تأكيدك.",
          "للبيانات التي يجب أن تبقى في شبكتك، تنصح الوثائق بنموذج محلي مع إيقاف الخدمات الأخرى.",
          "مثبّت Windows غير موقّع رقميًا، وحزمة macOS موقّعة وموثّقة من Apple.",
          "تطبيق سطح المكتب مصنّف تجريبيًا."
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
        "label": "قبل تثبيت Linger",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Linger؟",
        "anchor": "what-is"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "أبرز الميزات",
        "anchor": "key-features"
      },
      {
        "label": "البيانات والخصوصية والترخيص",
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
            "text": "Linger وكيل شخصي يعمل على حاسوبك ويحتفظ بذاكرة مشتركة لبريدك ومحادثاتك واجتماعاتك وملفاتك."
          },
          {
            "type": "plain-terms",
            "text": "تحدد له هدفًا فيعمل الوكلاء داخل تطبيقاتك، ويسألك قبل إرسال أي شيء وفق المطوّر."
          }
        ],
        "items": [
          "الإصدار: 0.2.8 (تجريبي) بتاريخ 24 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النماذج المحلية تتطلب Mac بمعالج Apple Silicon وذاكرة 16 GiB على الأقل، أو بطاقة NVIDIA بذاكرة 8 GiB على الأقل؛ أجهزة Mac بمعالج Intel غير مدعومة.",
          "تحتاج أيضًا إلى بيئة تشغيل للوكلاء: Claude Code أو Codex أو Pi.",
          "الترخيص: Apache 2.0 بشروط إضافية، فهو ليس Apache الخالص.",
          "الجهة المطوّرة: SIMPLEX AI TECHNOLOGIES PTE. LTD. في سنغافورة."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Linger",
        "content": "**حدّد قبل التشغيل الأول أي حاسوب وأي حسابات يمكن للوكيل الوصول إليها.**",
        "items": [
          "ما لا يظهره التثبيت السريع: وفق [وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) تقلل الموافقات الأخطاء، لكن سطر الأوامر والمتصفح يحتفظان بصلاحية حسابك على الشبكة.",
          "قيد معروف: ما زالت [صفحة التنزيل](https://heylinger.com/download) المؤرخة 2 ديسمبر 2026 تصف المثبّتات بأنها قادمة قريبًا، بينما يتضمنها [الإصدار 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8).",
          "احذر: يمنع [الترخيص](https://github.com/simplexai-labs/linger/blob/main/LICENSE) تقديم Linger للغير خدمةً مستضافة دون إذن كتابي، ويشترط إبقاء الشعار في واجهة الويب.",
          "البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [Hermes Agent](/ar/power-local-llm/hermes-agent-review) أو [Odysseus](/ar/power-local-llm/odysseus-review).",
          "ما تضيفه هذه الصفحة: تنبيه البيئة المعزولة والحد الأدنى للذاكرة وشرط الترخيص في مكان واحد."
        ],
        "note": "اطّلعنا على المصادر في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Linger أو اختباره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Linger؟",
        "content": [
          "**Linger مساحة عمل يستعين فيها المساعد الرئيسي Another Me بوكلاء آخرين للمهام الطويلة.** يحدّث كل ليلة ويكي خاصًا بعملك، ويمكنه تذكيرك من تلقاء نفسه، والتحكم في تطبيقات سطح المكتب وChrome، وتسجيل الاجتماعات.",
          "تعمل النماذج المحلية عبر PolyStrata على حواسيب NVIDIA أو llama.cpp على Apple Silicon من خلال Pi. أما النماذج السحابية عبر Claude Code أو Codex أو Pi فاختيارية وتتلقى طلباتك وسياقها عند استخدامها. أُنشئ المستودع في 10 نوفمبر 2026، فالمشروع حديث."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**يُنزَّل تطبيق سطح المكتب من GitHub Releases، وللخوادم يتوفر Docker Compose.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[heylinger.com](https://heylinger.com)"
          },
          {
            "الخيار": "macOS 14 أو أحدث، Apple Silicon",
            "كيفية الحصول عليه": "[ملف DMG موقّع وموثّق](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "الخيار": "Windows 11 x64",
            "كيفية الحصول عليه": "[مثبّت أو ZIP محمول، غير موقّع](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "الخيار": "Linux x64، glibc 2.35 أو أحدث",
            "كيفية الحصول عليه": "[أرشيف tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "الخيار": "خادم لعدة حواسيب",
            "كيفية الحصول عليه": "[دليل Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "الخيار": "الهاتف",
            "كيفية الحصول عليه": "تطبيق مرافق: نسخة TestFlight التجريبية (iOS) أو APK (Android)، والرابط في [المستودع](https://github.com/simplexai-labs/linger)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "يقول المطوّر إن الإعداد يفحص الذاكرة المتاحة قبل اقتراح نموذج؛ راجع [توافق العتاد](https://heylinger.com/docs/hardware/compatibility)."
      },
      "features": {
        "id": "key-features",
        "title": "أبرز الميزات",
        "content": [
          "**كل بند مأخوذ من وثائق المطوّر ولم يُختبر هنا.**"
        ],
        "items": [
          "**الذاكرة والويكي.** يُرتَّب البريد والمحادثات والاجتماعات والملفات في صفحات يبحث فيها كل الوكلاء.",
          "**فرق الوكلاء والعمل في الخلفية.** يستطيع المساعد إنشاء وكلاء وتكليف نسخ في الخلفية بالمهام الطويلة.",
          "**استخدام الحاسوب.** ينقر الوكلاء ويكتبون داخل التطبيقات، ويستخدمون على Mac وWindows متصفح Chrome المسجَّل دخولك فيه.",
          "**الصوت.** تتوفر الاجتماعات والإملاء والمحادثة المباشرة، ووفق الموقع يبقى الصوت متوقفًا حتى تضيف مفاتيح مزوّدي التسجيل والمحادثة.",
          "**سرعة معلنة.** تذكر SimplexAI معدل 45.5 token في الثانية لنموذج 125B على RTX 3060 بذاكرة 12 GB مع 64 GB RAM، وتقول [وثائق العتاد](https://heylinger.com/docs/hardware/compatibility) إن التحقق الكامل على بطاقات 8 و12 GiB الفعلية لم يكتمل بعد."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والخصوصية والترخيص",
        "content": [
          "**تقول [سياسة الخصوصية](https://heylinger.com/privacy) إن SimplexAI لا تجمع بيانات قياس عن المحتوى أو الملفات أو الطلبات أو ردود النموذج المحلي.** يحمّل الموقع نفسه Google Tag Manager، وتغادر البيانات جهازك عبر الخدمات التي تفعّلها مثل النماذج البعيدة وموصلات Composio وخدمتي الصوت Soniox وxAI.",
          "[الترخيص](https://github.com/simplexai-labs/linger/blob/main/LICENSE) هو Linger Open Source License المبني على Apache 2.0. يُسمح بالاستخدام المحلي والتجاري الداخلي، وتلزم رخصة تجارية لاستضافته للغير أو لإزالة الشعار."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص / السعر",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "MIT / مجاني",
            "الفرق الرئيسي": "إطار لتنسيق الوكلاء"
          },
          {
            "التطبيق": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "MIT / مجاني",
            "الفرق الرئيسي": "وكيل ذاتي التحسين بذاكرة دائمة"
          },
          {
            "التطبيق": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "المنصات": "Mac, Windows",
            "الترخيص / السعر": "PolyForm Noncommercial (desktop)",
            "الفرق الرئيسي": "مساعد لسطح المكتب والسحابة مبني على OpenClaw"
          },
          {
            "التطبيق": "[Odysseus](/ar/power-local-llm/odysseus-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "AGPL-3.0 / مجاني",
            "الفرق الرئيسي": "مساحة ذاتية الاستضافة للدردشة والوكلاء والمستندات"
          }
        ],
        "note": "الأوصاف مأخوذة من سجلات الدليل، ولم يُختبر أي منها مقابل Linger."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Linger دون إنترنت تمامًا؟",
            "a": "يصف المشروع نفسه بأنه محلي أولًا لا محلي فقط. النموذج المحلي يبقي الاستدلال على جهازك، لكن الإعداد ينزّل نماذج والخدمات المتصلة ترسل بيانات."
          },
          {
            "q": "هل يمكن استخدامه دون بطاقة رسوميات؟",
            "a": "ليس مع خطة النموذج المحلي التلقائية التي تشترط Apple Silicon أو بطاقة NVIDIA. البديل هو بيئة تشغيل سحابية."
          },
          {
            "q": "هل يعمل تطبيق الهاتف وحده؟",
            "a": "لا. فهو يتصل بـ Linger على حاسوبك ويتطلب إصدار سطح المكتب 0.2.4 أو أحدث."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Linger من يملك Mac أو حاسوب NVIDIA قويًا ويريد وكيلًا محليًا بذاكرة طويلة ويضع له حدودًا. وتشمل التحفظات أن تطبيق سطح المكتب تجريبي، ونسخة Windows غير موقّعة، ولا توجد بيئة معزولة، والترخيص مشروط. أرقام السرعة والجودة من المطوّر ولم نتحقق منها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Linger](https://heylinger.com) — وصف المنتج وصفحة التنزيل.",
          "[وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) — مسارات البيانات وافتراضات الثقة.",
          "[سياسة الخصوصية](https://heylinger.com/privacy) و[الشروط](https://heylinger.com/terms) — الشركة والقانون الواجب التطبيق.",
          "[مستودع GitHub](https://github.com/simplexai-labs/linger) — ملف README والترخيص.",
          "[الإصدار 0.2.8](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — الملفات والتاريخ."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — تنسيق الوكلاء على جهازك.",
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل بذاكرة دائمة.",
          "[مراجعة Odysseus](/ar/power-local-llm/odysseus-review) — مساحة ذكاء اصطناعي ذاتية الاستضافة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Linger: 샌드박스 없이 내 권한으로 움직이는 에이전트",
    "seoTitle": "Linger: 샌드박스 없이 내 권한으로 움직이는 AI",
    "intro": "Linger는 SimplexAI의 개인용 AI 에이전트로, 자신의 컴퓨터에서 실행하며 기억, 반복 작업, 에이전트 팀 기능을 제공합니다. 현재 데스크톱 버전은 0.2.8(베타)이며 2026년 12월 24일에 공개되었습니다. 이 글은 [Linger 웹사이트](https://heylinger.com), 공식 문서, [GitHub 저장소](https://github.com/simplexai-labs/linger)를 2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Linger는 Mac, Windows, Linux용 로컬 AI 개인 에이전트입니다. 공식 문서는 승인 절차가 샌드박스가 아니라고 설명합니다. 사양, 라이선스, 대안을 정리합니다.",
    "twitterDescription": "Linger는 Mac, Windows, Linux용 로컬 AI 개인 에이전트입니다. 공식 문서는 승인 절차가 샌드박스가 아니라고 설명합니다. 사양, 라이선스, 대안을 정리합니다.",
    "audience": "Apple Silicon Mac이나 NVIDIA PC를 가지고 있고 파일, 메일, 브라우저를 로컬 에이전트에 맡길지 고민하는 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Linger 리뷰",
    "targetKeywords": [
      "linger ai 에이전트",
      "linger 리뷰",
      "heylinger",
      "로컬 ai 개인 비서",
      "linger simplexai",
      "셀프호스팅 ai 비서"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Linger는 Mac, Windows, Linux에서 실행되고 로컬 모델을 쓸 수 있는 소스 공개형 개인 에이전트입니다.** **[보안 문서](https://heylinger.com/docs/security/data-and-privacy)에 따르면 에이전트는 사용자 권한으로 동작하며, 샌드박스가 아니라 검사와 승인으로 제한됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Linger에 컴퓨터 접근을 허용해도 됩니까?",
        "answer": "실행 계정이 어디까지 접근할 수 있는지에 달려 있습니다. 개발사는 에이전트가 실행 환경의 권한, 즉 파일, 로그인된 앱, 셸을 그대로 가진다고 설명합니다.",
        "bullets": [
          "문서에 따르면 외부 앱 쓰기는 사용자 확인 후에만 이루어집니다.",
          "데이터가 자체 네트워크에 남아야 한다면 로컬 모델을 쓰고 다른 서비스를 끄라고 안내합니다.",
          "Windows 설치 파일은 서명되지 않았고, macOS 패키지는 서명과 공증을 거쳤습니다.",
          "데스크톱 앱은 베타로 표시되어 있습니다."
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
        "label": "Linger 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Linger란 무엇입니까",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터, 개인정보 보호, 라이선스",
        "anchor": "privacy"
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
        "label": "함께 읽을 글",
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
            "text": "Linger는 컴퓨터에서 실행되며 메일, 채팅, 회의, 파일의 공용 기억을 유지하는 개인 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "목표를 주면 에이전트가 앱에서 작업하며, 개발사에 따르면 외부로 보내기 전에 확인을 요청합니다."
          }
        ],
        "items": [
          "버전: 2026년 12월 24일 공개된 0.2.8(베타)이므로 방치 프로젝트 경고는 해당하지 않습니다.",
          "로컬 모델에는 16 GiB 이상의 Apple Silicon Mac 또는 8 GiB 이상의 NVIDIA GPU가 필요하며, Intel Mac은 지원하지 않습니다.",
          "Claude Code, Codex, Pi 중 하나의 에이전트 실행 환경도 필요합니다.",
          "라이선스: 조건이 추가된 Apache 2.0으로, 순수 Apache가 아닙니다.",
          "개발사: 싱가포르의 SIMPLEX AI TECHNOLOGIES PTE. LTD."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Linger 설치 전에 확인할 점",
        "content": "**처음 실행하기 전에 에이전트가 접근할 컴퓨터와 계정을 정해야 합니다.**",
        "items": [
          "빠른 설치 안내에서 보이지 않는 점: [보안 문서](https://heylinger.com/docs/security/data-and-privacy)에 따르면 승인은 실수를 줄일 뿐, 셸과 브라우저 도구는 계정의 네트워크 접근 권한을 그대로 가집니다.",
          "알려진 제한: 2026년 12월 2일자 [다운로드 페이지](https://heylinger.com/download)는 설치 파일을 출시 예정이라고 하지만 [0.2.8 릴리스](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)에는 이미 포함되어 있습니다.",
          "주의: [라이선스](https://github.com/simplexai-labs/linger/blob/main/LICENSE)는 서면 허가 없이 제3자에게 호스팅 서비스로 제공하는 것을 금지하며 웹 화면의 로고 유지를 요구합니다.",
          "대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Hermes Agent](/ko/power-local-llm/hermes-agent-review), [Odysseus](/ko/power-local-llm/odysseus-review).",
          "이 페이지가 더하는 내용: 샌드박스 관련 주의점, 로컬 모델의 최소 메모리, 라이선스 조건을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Linger를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "Linger란 무엇입니까",
        "content": [
          "**Linger는 주 비서인 Another Me가 긴 작업에 다른 에이전트를 불러 쓰는 작업 공간입니다.** 업무 위키를 매일 밤 갱신하고, 먼저 알림을 보내며, 데스크톱 앱과 Chrome을 조작하고, 회의를 기록합니다.",
          "로컬 모델은 NVIDIA PC에서는 PolyStrata, Apple Silicon에서는 llama.cpp로 Pi를 통해 실행됩니다. Claude Code, Codex, Pi를 통한 클라우드 모델은 선택 사항이며 사용하면 입력과 맥락이 전송됩니다. 저장소는 2026년 11월 10일에 만들어진 신생 프로젝트입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**데스크톱 앱은 GitHub Releases에서 받고, 서버 구성은 Docker Compose를 사용합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[heylinger.com](https://heylinger.com)"
          },
          {
            "항목": "macOS 14 이상, Apple Silicon",
            "받는 방법": "[서명·공증된 DMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "항목": "Windows 11 x64",
            "받는 방법": "[설치 파일 또는 포터블 ZIP(미서명)](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "항목": "Linux x64, glibc 2.35 이상",
            "받는 방법": "[tar.gz 압축 파일](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8)"
          },
          {
            "항목": "여러 컴퓨터용 서버",
            "받는 방법": "[Docker Compose 안내](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "항목": "휴대전화",
            "받는 방법": "연동 앱: TestFlight 베타(iOS) 또는 APK(Android), [저장소](https://github.com/simplexai-labs/linger)에 링크가 있습니다"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        "note": "개발사는 설정 과정에서 여유 메모리를 확인한 뒤 모델을 제안한다고 설명합니다. [하드웨어 호환성](https://heylinger.com/docs/hardware/compatibility)을 참고하시기 바랍니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 항목은 모두 개발사 문서에 근거하며 여기에서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**기억과 위키.** 메일, 채팅, 회의, 파일을 모든 에이전트가 검색할 수 있는 페이지로 정리합니다.",
          "**에이전트 팀과 백그라운드 작업.** 비서가 에이전트를 만들고 긴 작업을 백그라운드 사본에 맡깁니다.",
          "**컴퓨터 조작.** 앱에서 클릭과 입력을 하고, Mac과 Windows에서는 로그인된 Chrome을 사용합니다.",
          "**음성.** 회의 기록, 받아쓰기, 실시간 대화가 있으며, 웹사이트에 따르면 녹음·대화 업체 키를 넣기 전에는 음성이 꺼져 있습니다.",
          "**개발사 속도 수치.** SimplexAI는 RTX 3060 12 GB와 RAM 64 GB에서 125B 모델이 초당 45.5 토큰이라고 밝힙니다. [하드웨어 문서](https://heylinger.com/docs/hardware/compatibility)는 8 GiB와 12 GiB 실물 카드의 전체 검증이 아직 남아 있다고도 적고 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터, 개인정보 보호, 라이선스",
        "content": [
          "**[개인정보 처리방침](https://heylinger.com/privacy)은 SimplexAI가 작업 공간 내용, 파일, 프롬프트, 로컬 모델 응답에 대한 원격 측정을 수집하지 않는다고 밝힙니다.** 웹사이트는 Google Tag Manager를 불러오며, 원격 모델, Composio 연동, Soniox와 xAI 음성 서비스처럼 사용자가 켠 서비스로는 데이터가 외부로 나갑니다.",
          "[라이선스](https://github.com/simplexai-labs/linger/blob/main/LICENSE)는 Apache 2.0 기반의 Linger Open Source License입니다. 로컬 및 사내 상업 이용은 가능하며, 타인을 위한 호스팅이나 로고 제거에는 상업 라이선스가 필요합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "MIT / 무료",
            "주요 차이": "에이전트 오케스트레이션 프레임워크"
          },
          {
            "앱": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "MIT / 무료",
            "주요 차이": "영구 기억을 갖춘 자기 개선형 에이전트"
          },
          {
            "앱": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "플랫폼": "Mac, Windows",
            "라이선스 / 가격": "PolyForm Noncommercial (desktop)",
            "주요 차이": "OpenClaw 기반 데스크톱·클라우드 업무 도우미"
          },
          {
            "앱": "[Odysseus](/ko/power-local-llm/odysseus-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "AGPL-3.0 / 무료",
            "주요 차이": "채팅·에이전트·문서용 셀프호스팅 작업 공간"
          }
        ],
        "note": "설명은 디렉터리 등록 정보에 근거하며 Linger와 비교 테스트는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Linger는 완전히 오프라인으로 동작합니까?",
            "a": "프로젝트는 로컬 우선이며 로컬 전용은 아니라고 설명합니다. 로컬 모델은 추론을 기기 안에서 처리하지만 설치 때 모델을 내려받고, 연결한 서비스는 데이터를 보냅니다."
          },
          {
            "q": "그래픽 카드 없이 쓸 수 있습니까?",
            "a": "로컬 모델 자동 구성은 쓸 수 없습니다. Apple Silicon 또는 NVIDIA GPU가 필요하며, 그 밖에는 클라우드 실행 환경을 사용합니다."
          },
          {
            "q": "휴대전화 앱은 단독으로 동작합니까?",
            "a": "아닙니다. 컴퓨터의 Linger에 연결하는 앱이며 데스크톱 0.2.4 이상이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Linger는 성능이 충분한 Mac이나 NVIDIA PC를 가지고, 장기 기억이 있는 로컬 에이전트를 원하며 경계를 직접 정할 사용자에게 맞습니다. 데스크톱 앱이 베타이고 Windows 빌드가 미서명이며 샌드박스가 없고 라이선스에 조건이 있다는 점이 한계입니다. 속도와 품질 수치는 개발사 주장이며 여기에서 확인하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Linger 웹사이트](https://heylinger.com) — 제품 설명과 다운로드 페이지.",
          "[보안 문서](https://heylinger.com/docs/security/data-and-privacy) — 데이터 경로와 신뢰 전제.",
          "[개인정보 처리방침](https://heylinger.com/privacy)과 [약관](https://heylinger.com/terms) — 회사와 준거법.",
          "[GitHub 저장소](https://github.com/simplexai-labs/linger) — README와 라이선스.",
          "[0.2.8 릴리스](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8) — 파일과 날짜."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽을 글",
        "items": [
          "[OpenClaw 소개](/ko/power-local-llm/openclaw-review) — 내 컴퓨터에서 에이전트 조율.",
          "[Hermes Agent 소개](/ko/power-local-llm/hermes-agent-review) — 영구 기억을 갖춘 에이전트.",
          "[Odysseus 소개](/ko/power-local-llm/odysseus-review) — 셀프호스팅 AI 작업 공간.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
