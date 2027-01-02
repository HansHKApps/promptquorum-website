// Agency Orchestrator Review (jnMetaCode/agency-orchestrator)
// Slug: agency-orchestrator-review.
// Sources (read 2027-01-02, no hands-on testing): README (Chinese and English), docs/PRIVACY.md, docs/CODE_SIGNING_POLICY.md, desktop/package.json, releases, npm registry. See docs/name-search-facts/agency-orchestrator.md.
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-en.webp",
    "title": "Agency Orchestrator Review: A Team of AI Roles From One Sentence",
    "seoTitle": "Agency Orchestrator Review: AI Role Teams From One Line",
    "intro": "Agency Orchestrator is an Apache-2.0 tool by the developer jnMetaCode that splits a task among several AI roles. The command-line package is at [0.22.0](https://www.npmjs.com/package/agency-orchestrator) and the desktop app at [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16), both from 3 December 2026; the repository was last updated on 30 December 2026. This review rests on the [repository](https://github.com/jnMetaCode/agency-orchestrator) and the [official site](https://ao.aiolaola.com), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "Agency Orchestrator turns a one-sentence task into a team of AI roles, with a visual web studio, desktop apps and support for local Ollama models.",
    "twitterDescription": "Agency Orchestrator: one sentence in, a team of AI roles out. Open source, Apache-2.0.",
    "audience": "People who want several AI roles to work through a task.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agency Orchestrator Review",
    "targetKeywords": [
      "Agency Orchestrator Review",
      "multi-agent orchestrator",
      "ai agent team ollama",
      "agency-orchestrator",
      "yaml ai workflow",
      "multi agent desktop app",
      "ao web studio",
      "ai roles workflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Agency Orchestrator lets you describe a job in one sentence and have AI roles divide the work.** **You can follow and edit the run on a visual canvas.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Agency Orchestrator run on local models?",
        "answer": "Yes: Ollama is one of its providers and needs no API key, although the maker advises large local models.",
        "bullets": [
          "Desktop installers for macOS, Windows and Linux.",
          "Also an npm command (Node.js 20 or newer) and a Docker image.",
          "Interface in Chinese and English."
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
        "label": "Before You Install Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Agency Orchestrator?",
        "anchor": "what-is-agency-orchestrator"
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
            "text": "Agency Orchestrator runs a team of AI roles on one task."
          },
          {
            "type": "plain-terms",
            "text": "You state the goal, the tool chooses specialists and passes each result on to the next."
          }
        ],
        "items": [
          "Roles: 276 Chinese and 191 English expert roles come with the package.",
          "Models: API providers, installed coding CLIs or Ollama.",
          "Price: the software is free; model usage may cost money."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on official sources read on 2 January 2027. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Agency Orchestrator",
        "content": "**Check your model, the downloads and what leaves your computer.**",
        "items": [
          "Model strength: the maker reports that [weak local models](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md) such as 8B ones can do worse than one single call, and suggests 70B or larger for local Ollama.",
          "Signing: Windows releases are [unsigned](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md), and the Mac build settings name no signing identity.",
          "Network: according to the [privacy document](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md), the local app also checks GitHub for updates, fetches a provider and sponsor list and loads Google Fonts.",
          "Coding tools: the optional provider switcher writes to your global Claude Code settings after making a backup.",
          "Server use: the Docker image has no login, so keep it on a trusted network."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "What Is Agency Orchestrator?",
        "content": [
          "**It is a workflow engine for role-based AI agents.** Each role is a prompt file; the tool orders them by their dependencies and runs independent ones in parallel.",
          "The project is also sponsored by API relay services, whose offers appear in the README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Choose the desktop app for a graphical start, or npm for scripts.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "Details": "DMG, EXE or AppImage from [release 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "Item": "Command line",
            "Details": "`npm install -g agency-orchestrator`, then `ao web`"
          },
          {
            "Item": "Docker",
            "Details": "Image `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "Item": "Website",
            "Details": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "Item": "Source code",
            "Details": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "The desktop app includes the engine and Node.js."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**The maker describes these functions; none was tested here.**",
        "items": [
          "**Auto team:** one sentence becomes a role line-up and a run.",
          "**Canvas:** drag steps, connect them and edit tasks.",
          "**Acceptance checks:** key steps can be judged against written criteria or wait for your sign-off.",
          "**Report page:** export a run as one HTML file.",
          "**MCP:** `ao serve` offers the engine to other AI tools."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the project, settings, keys, logs and results are stored on your own computer.** Some of those files hold credentials in plain text.",
          "Prompts and attachments go to whichever provider or command-line tool you pick. A local CLI can itself talk to online services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements by the maker. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[CrewAI](/power-local-llm/crewai-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "A Python framework for building agent teams in code"
          },
          {
            "App": "[n8n](/power-local-llm/n8n-review)",
            "Platforms": "Web, macOS, Windows, Linux",
            "Price / license": "Free and paid, Sustainable Use License",
            "Key difference": "A node-based automation tool with many app integrations"
          },
          {
            "App": "[Paperclip](/power-local-llm/paperclip-review)",
            "Platforms": "Web, Docker",
            "Price / license": "Free, MIT",
            "Key difference": "A server that organises agents like a company"
          }
        ],
        "note": "Pick by the job you need done. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an API key?",
            "a": "Not with a signed-in coding CLI such as Codex or with local Ollama, according to the README."
          },
          {
            "q": "Can it produce images or video?",
            "a": "Yes, workflows can call image and video providers that you configure with their keys."
          },
          {
            "q": "Is there an English interface?",
            "a": "Yes, the web studio is bilingual, and English role and workflow files are included."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Agency Orchestrator suits people who want ready-made role teams without writing code. Give it a capable model, and try a small task before paying for long runs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[CrewAI](/power-local-llm/crewai-review): A Python framework for building agent teams in code",
          "[n8n](/power-local-llm/n8n-review): A node-based automation tool with many app integrations",
          "[Paperclip](/power-local-llm/paperclip-review): A server that organises agents like a company",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agency Orchestrator Review: A Team of AI Roles From One Sentence",
      "description": "Agency Orchestrator turns a one-sentence task into a team of AI roles, with a visual web studio, desktop apps and support for local Ollama models.",
      "url": "https://www.promptquorum.com/power-local-llm/agency-orchestrator-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want several AI roles to work through a task."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Agency Orchestrator"
        },
        {
          "@type": "Thing",
          "name": "Multi-agent orchestration"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Workflow automation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/agency-orchestrator-review"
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
          "name": "Agency Orchestrator Review",
          "item": "https://www.promptquorum.com/power-local-llm/agency-orchestrator-review"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-de.webp",
    "title": "Agency Orchestrator im Überblick: KI-Team aus nur einem Satz",
    "seoTitle": "Agency Orchestrator: KI-Rollenteam aus nur einem Satz",
    "intro": "Agency Orchestrator ist ein Werkzeug des Entwicklers jnMetaCode unter Apache-2.0, das eine Aufgabe auf mehrere KI-Rollen verteilt. Das Kommandozeilenpaket steht bei [0.22.0](https://www.npmjs.com/package/agency-orchestrator), die Desktop-App bei [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16), beide vom 3. Dezember 2026; das Repository wurde zuletzt am 30. Dezember 2026 aktualisiert. Grundlage: das [Repository](https://github.com/jnMetaCode/agency-orchestrator) und die [offizielle Website](https://ao.aiolaola.com), gelesen am 2. Januar 2027; PromptQuorum hat nichts installiert oder getestet.",
    "metaDescription": "Agency Orchestrator macht aus einer Aufgabe in einem Satz ein Team aus KI-Rollen, mit Web-Studio, Desktop-Apps und lokalen Ollama-Modellen. Überblick.",
    "twitterDescription": "Agency Orchestrator: ein Satz hinein, ein Team aus KI-Rollen heraus. Open Source, Apache-2.0.",
    "audience": "Für alle, die eine Aufgabe von mehreren KI-Rollen bearbeiten lassen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agency Orchestrator im Überblick",
    "targetKeywords": [
      "Agency Orchestrator im Überblick",
      "multi agent orchestrator",
      "ki agenten team ollama",
      "agency-orchestrator deutsch",
      "yaml ki workflow",
      "multi agent desktop app",
      "ao web studio",
      "ki rollen workflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bei Agency Orchestrator beschreiben Sie eine Aufgabe in einem Satz, und KI-Rollen teilen sich die Arbeit.** **Den Lauf können Sie auf einer visuellen Fläche verfolgen und anpassen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Agency Orchestrator mit lokalen Modellen?",
        "answer": "Ja: Ollama ist einer der Anbieter und braucht keinen API-Schlüssel; der Entwickler rät allerdings zu großen lokalen Modellen.",
        "bullets": [
          "Desktop-Installer für macOS, Windows und Linux.",
          "Außerdem ein npm-Befehl (Node.js ab Version 20) und ein Docker-Image.",
          "Oberfläche auf Chinesisch und Englisch."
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
        "label": "Vor der Installation von Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Agency Orchestrator?",
        "anchor": "what-is-agency-orchestrator"
      },
      {
        "label": "Download und Installation",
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
            "text": "Agency Orchestrator setzt ein Team aus KI-Rollen auf eine Aufgabe an."
          },
          {
            "type": "plain-terms",
            "text": "Sie nennen das Ziel, das Werkzeug wählt Fachrollen und reicht jedes Ergebnis weiter."
          }
        ],
        "items": [
          "Rollen: 276 chinesische und 191 englische Expertenrollen liegen bei.",
          "Modelle: API-Anbieter, installierte Coding-CLIs oder Ollama.",
          "Preis: Die Software ist kostenlos, die Modellnutzung kann Geld kosten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht auf offiziellen Quellen, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Agency Orchestrator",
        "content": "**Prüfen Sie Modell, Downloads und was Ihren Rechner verlässt.**",
        "items": [
          "Modellstärke: Laut Entwickler können [schwache lokale Modelle](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md) wie 8B-Modelle schlechter abschneiden als ein einzelner Aufruf; für lokales Ollama empfiehlt er 70B oder größer.",
          "Signierung: Die Windows-Versionen sind [nicht signiert](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md), und die Mac-Build-Einstellungen nennen keine Signieridentität.",
          "Netzwerk: Laut [Datenschutzdokument](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md) prüft die lokale App auch GitHub auf Updates, lädt eine Anbieter- und Sponsorenliste und bindet Google Fonts ein.",
          "Coding-Werkzeuge: Der optionale Anbieterwechsel schreibt nach einem Backup in Ihre globalen Claude-Code-Einstellungen.",
          "Serverbetrieb: Das Docker-Image hat keine Anmeldung; betreiben Sie es nur in einem vertrauenswürdigen Netz."
        ],
        "note": "Stand: 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "Was ist Agency Orchestrator?",
        "content": [
          "**Es ist eine Workflow-Engine für KI-Agenten mit Rollen.** Jede Rolle ist eine Prompt-Datei; das Werkzeug ordnet sie nach Abhängigkeiten und führt unabhängige parallel aus.",
          "Gesponsert wird das Projekt auch von API-Vermittlungsdiensten, deren Angebote im README stehen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": "**Für den grafischen Einstieg die Desktop-App, für Skripte npm.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Details": "DMG, EXE oder AppImage aus [Release 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "Punkt": "Kommandozeile",
            "Details": "`npm install -g agency-orchestrator`, dann `ao web`"
          },
          {
            "Punkt": "Docker",
            "Details": "Image `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "Punkt": "Website",
            "Details": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "Die Desktop-App bringt Engine und Node.js mit."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen beschreibt der Entwickler; keine wurde hier getestet.**",
        "items": [
          "**Auto-Team:** Aus einem Satz werden Rollenbesetzung und Lauf.",
          "**Arbeitsfläche:** Schritte ziehen, verbinden und Aufgaben bearbeiten.",
          "**Abnahmeprüfungen:** Wichtige Schritte lassen sich an Kriterien messen oder warten auf Ihre Freigabe.",
          "**Berichtsseite:** Ein Lauf lässt sich als einzelne HTML-Datei exportieren.",
          "**MCP:** `ao serve` stellt die Engine anderen KI-Werkzeugen bereit."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Nach Angaben des Projekts liegen Einstellungen, Schlüssel, Protokolle und Ergebnisse auf Ihrem Rechner.** Einige dieser Dateien enthalten Zugangsdaten im Klartext.",
          "Prompts und Anhänge gehen an den gewählten Anbieter oder das gewählte Kommandozeilenwerkzeug. Auch ein lokales CLI kann selbst Onlinedienste ansprechen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat weder Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[CrewAI](/de/power-local-llm/crewai-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Python-Framework, um Agententeams im Code zu bauen"
          },
          {
            "App": "[n8n](/de/power-local-llm/n8n-review)",
            "Plattformen": "Web, macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig, Sustainable Use License",
            "Unterschied": "Knotenbasierte Automatisierung mit vielen App-Anbindungen"
          },
          {
            "App": "[Paperclip](/de/power-local-llm/paperclip-review)",
            "Plattformen": "Web, Docker",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Server, der Agenten wie eine Firma organisiert"
          }
        ],
        "note": "Wählen Sie nach Ihrer Aufgabe. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich einen API-Schlüssel?",
            "a": "Laut README nicht mit einem angemeldeten Coding-CLI wie Codex oder mit lokalem Ollama."
          },
          {
            "q": "Kann es Bilder oder Videos erzeugen?",
            "a": "Ja, Workflows können Bild- und Videoanbieter aufrufen, die Sie mit deren Schlüsseln einrichten."
          },
          {
            "q": "Gibt es eine englische Oberfläche?",
            "a": "Ja, das Web-Studio ist zweisprachig, und englische Rollen- und Workflow-Dateien liegen bei."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Agency Orchestrator passt zu allen, die fertige Rollenteams ohne Programmieren wollen. Geben Sie ihm ein leistungsfähiges Modell und testen Sie erst eine kleine Aufgabe, bevor Sie für lange Läufe zahlen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[CrewAI](/de/power-local-llm/crewai-review): Python-Framework, um Agententeams im Code zu bauen",
          "[n8n](/de/power-local-llm/n8n-review): Knotenbasierte Automatisierung mit vielen App-Anbindungen",
          "[Paperclip](/de/power-local-llm/paperclip-review): Server, der Agenten wie eine Firma organisiert",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-fr.webp",
    "title": "Avis Agency Orchestrator : une équipe de rôles IA en une phrase",
    "seoTitle": "Avis Agency Orchestrator : des rôles IA en une phrase",
    "intro": "Agency Orchestrator est un outil sous licence Apache-2.0 du développeur jnMetaCode, qui répartit une tâche entre plusieurs rôles IA. Le paquet en ligne de commande est en version [0.22.0](https://www.npmjs.com/package/agency-orchestrator) et l’application de bureau en [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16), toutes deux du 3 décembre 2026 ; le dépôt a été mis à jour le 30 décembre 2026. Cet avis repose sur le [dépôt](https://github.com/jnMetaCode/agency-orchestrator) et le [site officiel](https://ao.aiolaola.com), lus le 2 janvier 2027 ; PromptQuorum n’a rien installé ni testé.",
    "metaDescription": "Agency Orchestrator transforme une tâche en une phrase en équipe de rôles IA, avec studio web, applications de bureau et modèles locaux Ollama.",
    "twitterDescription": "Agency Orchestrator : une phrase en entrée, une équipe de rôles IA. Open source, Apache-2.0.",
    "audience": "Pour confier une tâche à plusieurs rôles IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis Agency Orchestrator",
    "targetKeywords": [
      "Avis Agency Orchestrator",
      "orchestrateur multi-agents",
      "équipe agents ia ollama",
      "agency-orchestrator français",
      "workflow ia yaml",
      "application multi-agents",
      "ao web studio",
      "rôles ia workflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec Agency Orchestrator, vous décrivez un travail en une phrase et des rôles IA se le partagent.** **L’exécution se suit et se modifie sur un canevas visuel.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Agency Orchestrator fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui : Ollama fait partie des fournisseurs et n’exige aucune clé API, même si le développeur conseille de grands modèles locaux.",
        "bullets": [
          "Installateurs de bureau pour macOS, Windows et Linux.",
          "Aussi une commande npm (Node.js 20 ou plus) et une image Docker.",
          "Interface en chinois et en anglais."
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
        "label": "Avant d’installer Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Agency Orchestrator ?",
        "anchor": "what-is-agency-orchestrator"
      },
      {
        "label": "Obtenir l’application",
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
            "text": "Agency Orchestrator fait travailler une équipe de rôles IA sur une tâche."
          },
          {
            "type": "plain-terms",
            "text": "Vous donnez l’objectif, l’outil choisit des spécialistes et transmet chaque résultat au suivant."
          }
        ],
        "items": [
          "Rôles : 276 rôles experts en chinois et 191 en anglais sont fournis.",
          "Modèles : fournisseurs d’API, CLI de code installés ou Ollama.",
          "Prix : logiciel gratuit ; l’usage des modèles peut être payant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après des sources officielles lues le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Agency Orchestrator",
        "content": "**Vérifiez le modèle, les téléchargements et ce qui sort de votre ordinateur.**",
        "items": [
          "Puissance du modèle : selon le développeur, des [modèles locaux faibles](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md) (8B par exemple) peuvent faire moins bien qu’un seul appel ; il suggère 70B ou plus avec Ollama.",
          "Signature : les versions Windows [ne sont pas signées](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md) et la configuration de build Mac n’indique aucune identité de signature.",
          "Réseau : d’après le [document de confidentialité](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md), l’application locale interroge aussi GitHub pour les mises à jour, récupère une liste de fournisseurs et de sponsors et charge Google Fonts.",
          "Outils de code : le sélecteur de fournisseur, optionnel, écrit dans les réglages globaux de Claude Code après sauvegarde.",
          "Serveur : l’image Docker n’a pas de connexion protégée ; gardez-la sur un réseau de confiance."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "Qu’est-ce que Agency Orchestrator ?",
        "content": [
          "**C’est un moteur de workflows pour agents IA à rôles.** Chaque rôle est un fichier de prompt ; l’outil les ordonne selon leurs dépendances et lance les indépendants en parallèle.",
          "Le projet est aussi sponsorisé par des services relais d’API, dont les offres figurent dans le README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**L’application de bureau pour commencer en graphique, npm pour les scripts.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Bureau",
            "Détails": "DMG, EXE ou AppImage de la [version 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "Élément": "Ligne de commande",
            "Détails": "`npm install -g agency-orchestrator`, puis `ao web`"
          },
          {
            "Élément": "Docker",
            "Détails": "Image `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "Élément": "Site web",
            "Détails": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "L’application de bureau inclut le moteur et Node.js."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Fonctions décrites par le développeur ; aucune n’a été testée ici.**",
        "items": [
          "**Équipe automatique :** une phrase donne la distribution des rôles et l’exécution.",
          "**Canevas :** déplacez les étapes, reliez-les et modifiez les tâches.",
          "**Critères d’acceptation :** les étapes clés sont jugées sur des critères écrits ou attendent votre accord.",
          "**Page de rapport :** export d’une exécution en un seul fichier HTML.",
          "**MCP :** `ao serve` met le moteur à disposition d’autres outils IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, réglages, clés, journaux et résultats restent sur votre ordinateur.** Certains de ces fichiers contiennent des identifiants en clair.",
          "Les prompts et pièces jointes vont au fournisseur ou à l’outil en ligne de commande choisi. Un CLI local peut lui-même contacter des services en ligne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[CrewAI](/fr/power-local-llm/crewai-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Framework Python pour coder des équipes d’agents"
          },
          {
            "Application": "[n8n](/fr/power-local-llm/n8n-review)",
            "Plateformes": "Web, macOS, Windows, Linux",
            "Prix / licence": "Gratuit et payant, Sustainable Use License",
            "Différence clé": "Automatisation par nœuds avec de nombreuses intégrations"
          },
          {
            "Application": "[Paperclip](/fr/power-local-llm/paperclip-review)",
            "Plateformes": "Web, Docker",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Serveur qui organise les agents comme une entreprise"
          }
        ],
        "note": "Choisissez selon votre besoin. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une clé API ?",
            "a": "Selon le README, non avec un CLI de code connecté tel que Codex ou avec Ollama en local."
          },
          {
            "q": "Peut-il créer des images ou des vidéos ?",
            "a": "Oui, les workflows peuvent appeler des fournisseurs d’images et de vidéos configurés avec leurs clés."
          },
          {
            "q": "L’interface existe-t-elle en anglais ?",
            "a": "Oui, le studio web est bilingue et des fichiers de rôles et de workflows en anglais sont fournis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Agency Orchestrator convient à qui veut des équipes de rôles prêtes à l’emploi sans coder. Confiez-lui un modèle performant et essayez une petite tâche avant de payer de longues exécutions."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[CrewAI](/fr/power-local-llm/crewai-review): Framework Python pour coder des équipes d’agents",
          "[n8n](/fr/power-local-llm/n8n-review): Automatisation par nœuds avec de nombreuses intégrations",
          "[Paperclip](/fr/power-local-llm/paperclip-review): Serveur qui organise les agents comme une entreprise",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-es.webp",
    "title": "Reseña de Agency Orchestrator: un equipo de IA con una frase",
    "seoTitle": "Agency Orchestrator: equipos de roles IA con una frase",
    "intro": "Agency Orchestrator es una herramienta con licencia Apache-2.0 del desarrollador jnMetaCode que reparte una tarea entre varios roles de IA. El paquete de línea de comandos va por la versión [0.22.0](https://www.npmjs.com/package/agency-orchestrator) y la app de escritorio por la [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16), ambas del 3 de diciembre de 2026; el repositorio se actualizó por última vez el 30 de diciembre de 2026. Esta reseña se basa en el [repositorio](https://github.com/jnMetaCode/agency-orchestrator) y el [sitio oficial](https://ao.aiolaola.com), leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Agency Orchestrator convierte una tarea en una frase en un equipo de roles de IA, con estudio web, apps de escritorio y modelos locales en Ollama.",
    "twitterDescription": "Agency Orchestrator: entra una frase y sale un equipo de roles de IA. Código abierto, Apache-2.0.",
    "audience": "Para quien quiere que varios roles de IA resuelvan una tarea.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Agency Orchestrator",
    "targetKeywords": [
      "Reseña de Agency Orchestrator",
      "orquestador multiagente",
      "equipo de agentes ia ollama",
      "agency-orchestrator español",
      "flujo ia yaml",
      "app multiagente escritorio",
      "ao web studio",
      "roles ia flujo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**En Agency Orchestrator describes un trabajo en una frase y varios roles de IA se lo reparten.** **Puedes seguir y editar la ejecución en un lienzo visual.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Agency Orchestrator funciona con modelos locales?",
        "answer": "Sí: Ollama es uno de sus proveedores y no necesita clave de API, aunque el desarrollador aconseja modelos locales grandes.",
        "bullets": [
          "Instaladores de escritorio para macOS, Windows y Linux.",
          "También un comando npm (Node.js 20 o superior) y una imagen Docker.",
          "Interfaz en chino e inglés."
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
        "label": "Antes de instalar Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Agency Orchestrator?",
        "anchor": "what-is-agency-orchestrator"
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
            "text": "Agency Orchestrator pone a un equipo de roles de IA a trabajar en una tarea."
          },
          {
            "type": "plain-terms",
            "text": "Dices el objetivo, la herramienta elige especialistas y pasa cada resultado al siguiente."
          }
        ],
        "items": [
          "Roles: incluye 276 roles expertos en chino y 191 en inglés.",
          "Modelos: proveedores de API, CLIs de programación instaladas u Ollama.",
          "Precio: el software es gratis; usar modelos puede costar dinero."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes oficiales leídas el 2 de enero de 2027. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Agency Orchestrator",
        "content": "**Revisa el modelo, las descargas y qué sale de tu equipo.**",
        "items": [
          "Potencia del modelo: según el desarrollador, los [modelos locales débiles](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md), como los de 8B, pueden rendir peor que una sola llamada; para Ollama sugiere 70B o más.",
          "Firma: las versiones de Windows [no están firmadas](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md) y la configuración de compilación para Mac no indica identidad de firma.",
          "Red: según el [documento de privacidad](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md), la app local también consulta actualizaciones en GitHub, descarga una lista de proveedores y patrocinadores y carga Google Fonts.",
          "Herramientas de código: el cambio de proveedor, opcional, escribe en la configuración global de Claude Code tras hacer una copia.",
          "Servidor: la imagen Docker no tiene inicio de sesión; úsala solo en una red de confianza."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "¿Qué es Agency Orchestrator?",
        "content": [
          "**Es un motor de flujos para agentes de IA basados en roles.** Cada rol es un archivo de prompt; la herramienta los ordena por dependencias y ejecuta en paralelo los independientes.",
          "El proyecto también está patrocinado por servicios intermediarios de API, cuyas ofertas aparecen en el README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**La app de escritorio para empezar con interfaz gráfica, npm para scripts.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Escritorio",
            "Detalles": "DMG, EXE o AppImage de la [versión 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "Elemento": "Línea de comandos",
            "Detalles": "`npm install -g agency-orchestrator` y luego `ao web`"
          },
          {
            "Elemento": "Docker",
            "Detalles": "Imagen `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "La app de escritorio incluye el motor y Node.js."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Funciones descritas por el desarrollador; ninguna se probó aquí.**",
        "items": [
          "**Equipo automático:** una frase se convierte en reparto de roles y ejecución.",
          "**Lienzo:** arrastra pasos, conéctalos y edita tareas.",
          "**Criterios de aceptación:** los pasos clave se juzgan con criterios escritos o esperan tu visto bueno.",
          "**Página de informe:** exporta una ejecución como un único archivo HTML.",
          "**MCP:** `ao serve` ofrece el motor a otras herramientas de IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, ajustes, claves, registros y resultados se guardan en tu equipo.** Algunos de esos archivos contienen credenciales en texto plano.",
          "Los prompts y adjuntos van al proveedor o a la herramienta de línea de comandos que elijas. Un CLI local puede conectarse por sí mismo a servicios en línea."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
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
            "App": "[CrewAI](/es/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Framework de Python para programar equipos de agentes"
          },
          {
            "App": "[n8n](/es/power-local-llm/n8n-review)",
            "Plataformas": "Web, macOS, Windows, Linux",
            "Precio / licencia": "Gratis y de pago, Sustainable Use License",
            "Diferencia clave": "Automatización por nodos con muchas integraciones"
          },
          {
            "App": "[Paperclip](/es/power-local-llm/paperclip-review)",
            "Plataformas": "Web, Docker",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Servidor que organiza agentes como una empresa"
          }
        ],
        "note": "Elige según la tarea. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una clave de API?",
            "a": "Según el README, no con un CLI de programación con sesión iniciada, como Codex, ni con Ollama local."
          },
          {
            "q": "¿Puede crear imágenes o vídeo?",
            "a": "Sí, los flujos pueden llamar a proveedores de imagen y vídeo que configures con sus claves."
          },
          {
            "q": "¿Hay interfaz en inglés?",
            "a": "Sí, el estudio web es bilingüe e incluye archivos de roles y flujos en inglés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Agency Orchestrator encaja con quien quiere equipos de roles listos sin programar. Dale un modelo capaz y prueba una tarea pequeña antes de pagar ejecuciones largas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[CrewAI](/es/power-local-llm/crewai-review): Framework de Python para programar equipos de agentes",
          "[n8n](/es/power-local-llm/n8n-review): Automatización por nodos con muchas integraciones",
          "[Paperclip](/es/power-local-llm/paperclip-review): Servidor que organiza agentes como una empresa",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-pt.webp",
    "title": "Análise do Agency Orchestrator: um time de IA com uma frase",
    "seoTitle": "Agency Orchestrator: times de papéis IA com uma frase",
    "intro": "O Agency Orchestrator é uma ferramenta sob licença Apache-2.0 do desenvolvedor jnMetaCode que divide uma tarefa entre vários papéis de IA. O pacote de linha de comando está na versão [0.22.0](https://www.npmjs.com/package/agency-orchestrator) e o app de desktop na [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16), ambos de 3 de dezembro de 2026; o repositório foi atualizado pela última vez em 30 de dezembro de 2026. Esta análise se baseia em o [repositório](https://github.com/jnMetaCode/agency-orchestrator) e o [site oficial](https://ao.aiolaola.com), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou.",
    "metaDescription": "O Agency Orchestrator transforma uma tarefa em uma frase em um time de papéis de IA, com estúdio web, apps de desktop e modelos locais no Ollama.",
    "twitterDescription": "Agency Orchestrator: entra uma frase, sai um time de papéis de IA. Código aberto, Apache-2.0.",
    "audience": "Para quem quer vários papéis de IA resolvendo uma tarefa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Agency Orchestrator",
    "targetKeywords": [
      "Análise do Agency Orchestrator",
      "orquestrador multiagente",
      "time de agentes ia ollama",
      "agency-orchestrator português",
      "fluxo ia yaml",
      "app multiagente desktop",
      "ao web studio",
      "papéis ia fluxo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**No Agency Orchestrator você descreve um trabalho em uma frase e papéis de IA o dividem entre si.** **Dá para acompanhar e editar a execução em uma tela visual.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Agency Orchestrator funciona com modelos locais?",
        "answer": "Sim: o Ollama é um dos provedores e não exige chave de API, embora o desenvolvedor recomende modelos locais grandes.",
        "bullets": [
          "Instaladores de desktop para macOS, Windows e Linux.",
          "Também um comando npm (Node.js 20 ou mais) e uma imagem Docker.",
          "Interface em chinês e inglês."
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
        "label": "Antes de instalar o Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Agency Orchestrator?",
        "anchor": "what-is-agency-orchestrator"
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
            "text": "O Agency Orchestrator coloca um time de papéis de IA em uma tarefa."
          },
          {
            "type": "plain-terms",
            "text": "Você diz o objetivo, a ferramenta escolhe especialistas e passa cada resultado adiante."
          }
        ],
        "items": [
          "Papéis: vêm 276 papéis especialistas em chinês e 191 em inglês.",
          "Modelos: provedores de API, CLIs de código instaladas ou Ollama.",
          "Preço: o software é grátis; o uso de modelos pode ser pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base em fontes oficiais lidas em 2 de janeiro de 2027. Nada foi instalado nem medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Agency Orchestrator",
        "content": "**Confira o modelo, os downloads e o que sai do seu computador.**",
        "items": [
          "Força do modelo: segundo o desenvolvedor, [modelos locais fracos](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md), como os de 8B, podem render menos que uma única chamada; para o Ollama ele sugere 70B ou mais.",
          "Assinatura: as versões para Windows [não são assinadas](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md) e a configuração de build para Mac não indica identidade de assinatura.",
          "Rede: segundo o [documento de privacidade](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md), o app local também consulta atualizações no GitHub, baixa uma lista de provedores e patrocinadores e carrega Google Fonts.",
          "Ferramentas de código: a troca de provedor, opcional, grava nas configurações globais do Claude Code depois de fazer backup.",
          "Servidor: a imagem Docker não tem login; use apenas em rede confiável."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "O que é o Agency Orchestrator?",
        "content": [
          "**É um motor de fluxos para agentes de IA por papéis.** Cada papel é um arquivo de prompt; a ferramenta os ordena pelas dependências e roda os independentes em paralelo.",
          "O projeto também é patrocinado por serviços intermediários de API, cujas ofertas aparecem no README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O app de desktop para começar com interface gráfica, npm para scripts.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "Detalhes": "DMG, EXE ou AppImage da [versão 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "Item": "Linha de comando",
            "Detalhes": "`npm install -g agency-orchestrator` e depois `ao web`"
          },
          {
            "Item": "Docker",
            "Detalhes": "Imagem `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "Item": "Site",
            "Detalhes": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "O app de desktop inclui o motor e o Node.js."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Recursos descritos pelo desenvolvedor; nenhum foi testado aqui.**",
        "items": [
          "**Time automático:** uma frase vira escalação de papéis e execução.",
          "**Tela visual:** arraste etapas, conecte e edite tarefas.",
          "**Critérios de aceite:** etapas principais são avaliadas por critérios escritos ou esperam sua aprovação.",
          "**Página de relatório:** exporta uma execução como um único arquivo HTML.",
          "**MCP:** `ao serve` oferece o motor a outras ferramentas de IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, configurações, chaves, logs e resultados ficam no seu computador.** Alguns desses arquivos guardam credenciais em texto puro.",
          "Prompts e anexos vão para o provedor ou a ferramenta de linha de comando escolhida. Um CLI local também pode acessar serviços online por conta própria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Framework Python para programar times de agentes"
          },
          {
            "App": "[n8n](/pt/power-local-llm/n8n-review)",
            "Plataformas": "Web, macOS, Windows, Linux",
            "Preço / licença": "Grátis e pago, Sustainable Use License",
            "Diferença principal": "Automação por nós com muitas integrações"
          },
          {
            "App": "[Paperclip](/pt/power-local-llm/paperclip-review)",
            "Plataformas": "Web, Docker",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Servidor que organiza agentes como uma empresa"
          }
        ],
        "note": "Escolha pela tarefa. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de chave de API?",
            "a": "Segundo o README, não com um CLI de código já autenticado, como o Codex, nem com Ollama local."
          },
          {
            "q": "Ele gera imagens ou vídeos?",
            "a": "Sim, os fluxos podem chamar provedores de imagem e vídeo configurados com as chaves deles."
          },
          {
            "q": "Há interface em inglês?",
            "a": "Sim, o estúdio web é bilíngue e traz arquivos de papéis e fluxos em inglês."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Agency Orchestrator serve para quem quer times de papéis prontos sem programar. Use um modelo capaz e teste uma tarefa pequena antes de pagar execuções longas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[CrewAI](/pt/power-local-llm/crewai-review): Framework Python para programar times de agentes",
          "[n8n](/pt/power-local-llm/n8n-review): Automação por nós com muitas integrações",
          "[Paperclip](/pt/power-local-llm/paperclip-review): Servidor que organiza agentes como uma empresa",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-ja.webp",
    "title": "Agency Orchestratorレビュー：一文からAIの役割チーム",
    "seoTitle": "Agency Orchestrator：一文でAIの役割チーム",
    "intro": "Agency Orchestratorは、開発者jnMetaCodeがApache-2.0で公開する、作業を複数のAIの役割に分担させるツールです。コマンドライン版は[0.22.0](https://www.npmjs.com/package/agency-orchestrator)、デスクトップ版は[0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)で、いずれも2026年12月3日公開、リポジトリの最終更新は2026年12月30日です。本記事は[リポジトリ](https://github.com/jnMetaCode/agency-orchestrator)と[公式サイト](https://ao.aiolaola.com)（2027年1月2日確認）に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Agency Orchestratorは一文の依頼からAIの役割チームを組むオープンソースツール。Webスタジオ、デスクトップ版、ローカルのOllamaに対応。",
    "twitterDescription": "Agency Orchestrator：一文からAIの役割チーム。Apache-2.0のオープンソース。",
    "audience": "複数のAIの役割に作業を任せたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agency Orchestratorレビュー",
    "targetKeywords": [
      "Agency Orchestratorレビュー",
      "マルチエージェント ツール",
      "AIエージェント チーム Ollama",
      "agency-orchestrator",
      "YAML AI ワークフロー",
      "マルチエージェント デスクトップ",
      "ao web",
      "AI 役割 ワークフロー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Agency Orchestratorは、仕事を一文で伝えるとAIの役割が分担して進めるツールです。****実行の様子はビジュアルキャンバスで確認・編集できます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルで使えますか。",
        "answer": "使えます。Ollamaが提供元の一つでAPIキーは不要です。ただし開発者は大きめのローカルモデルを勧めています。",
        "bullets": [
          "macOS、Windows、Linux向けのインストーラーがあります。",
          "npmコマンド（Node.js 20以上）とDockerイメージもあります。",
          "画面は中国語と英語です。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Agency Orchestratorを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Agency Orchestratorとは",
        "anchor": "what-is-agency-orchestrator"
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
            "text": "Agency Orchestratorは、AIの役割チームで一つの仕事を進めます。"
          },
          {
            "type": "plain-terms",
            "text": "目標を伝えると専門の役割を選び、結果を次の役割へ渡します。"
          }
        ],
        "items": [
          "役割：中国語276種、英語191種の専門役が付属します。",
          "モデル：APIサービス、導入済みのコーディングCLI、またはOllama。",
          "価格：ソフトは無料で、モデル利用には費用がかかる場合があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだ公式情報に基づきます。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Agency Orchestratorを入れる前に",
        "content": "**モデル、ダウンロード、外部へ送られる内容を確認してください。**",
        "items": [
          "モデルの性能：開発者によると、8B級などの[非力なローカルモデル](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md)では一回の呼び出しより劣ることがあり、Ollamaでは70B以上を勧めています。",
          "署名：Windows版は[未署名](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)で、Macのビルド設定にも署名IDの指定がありません。",
          "通信：[プライバシー文書](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)によると、ローカル版はGitHubでの更新確認、提供元とスポンサー一覧の取得、Google Fontsの読み込みも行います。",
          "開発ツール：任意の切り替え機能は、バックアップ後にClaude Codeの全体設定を書き換えます。",
          "サーバー利用：Dockerイメージにはログインがないため、信頼できるネットワーク内で使ってください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "Agency Orchestratorとは",
        "content": [
          "**役割を持つAIエージェント向けのワークフローエンジンです。**各役割はプロンプトファイルで、依存関係の順に実行し、独立した役割は並行して動かします。",
          "APIの中継サービスもスポンサーになっており、READMEに案内が掲載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**画面で始めるならデスクトップ版、スクリプトならnpmです。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "内容": "[リリース0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)のDMG、EXE、AppImage"
          },
          {
            "項目": "コマンドライン",
            "内容": "`npm install -g agency-orchestrator` の後に `ao web`"
          },
          {
            "項目": "Docker",
            "内容": "イメージ `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "項目": "公式サイト",
            "内容": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "デスクトップ版にはエンジンとNode.jsが含まれます。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**開発者が説明する機能です。当サイトでは試していません。**",
        "items": [
          "**自動編成：**一文から役割の構成と実行まで進みます。",
          "**キャンバス：**手順を動かし、つなぎ、内容を編集できます。",
          "**受け入れ基準：**重要な手順は基準で判定するか、承認を待たせられます。",
          "**レポート：**実行結果を単一のHTMLファイルに出力できます。",
          "**MCP：**`ao serve`で他のAIツールから利用できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトの説明では、設定、キー、ログ、成果物は手元のPCに保存されます。**認証情報が平文で入るファイルもあります。",
          "プロンプトと添付は選んだ提供元やコマンドラインツールへ送られます。ローカルのCLI自体がオンラインサービスと通信する場合もあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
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
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "コードでエージェントチームを組むPythonフレームワーク"
          },
          {
            "アプリ": "[n8n](/ja/power-local-llm/n8n-review)",
            "対応環境": "Web, macOS, Windows, Linux",
            "価格 / ライセンス": "無料と有料、Sustainable Use License",
            "主な違い": "多数のアプリ連携を持つノード型の自動化ツール"
          },
          {
            "アプリ": "[Paperclip](/ja/power-local-llm/paperclip-review)",
            "対応環境": "Web, Docker",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "エージェントを会社のように組織するサーバー"
          }
        ],
        "note": "用途に合わせて選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "APIキーは必要ですか。",
            "a": "READMEによると、ログイン済みのCodexなどのCLIやローカルのOllamaなら不要です。"
          },
          {
            "q": "画像や動画も作れますか。",
            "a": "作れます。ワークフローから、キーを設定した画像・動画の提供元を呼び出せます。"
          },
          {
            "q": "英語の画面はありますか。",
            "a": "あります。Web版は中国語と英語の二言語で、英語の役割・ワークフローも付属します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Agency Orchestratorは、コードを書かずに役割チームを使いたい方に向いています。性能の高いモデルを使い、長い実行に費用をかける前に小さな作業で試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CrewAI](/ja/power-local-llm/crewai-review)：コードでエージェントチームを組むPythonフレームワーク",
          "[n8n](/ja/power-local-llm/n8n-review)：多数のアプリ連携を持つノード型の自動化ツール",
          "[Paperclip](/ja/power-local-llm/paperclip-review)：エージェントを会社のように組織するサーバー",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-zh.webp",
    "title": "Agency Orchestrator 解读：一句话组建 AI 角色团队",
    "seoTitle": "Agency Orchestrator：一句话组建 AI 团队",
    "intro": "Agency Orchestrator 是开发者 jnMetaCode 以 Apache-2.0 发布的工具，可把任务分给多个 AI 角色协作。命令行版本为 [0.22.0](https://www.npmjs.com/package/agency-orchestrator)，桌面端为 [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)，均发布于 2026年12月3日；仓库最近更新于 2026年12月30日。本文依据[代码仓库](https://github.com/jnMetaCode/agency-orchestrator)与[官网](https://ao.aiolaola.com)（2027年1月2日查阅）；PromptQuorum 未安装或测试过。",
    "metaDescription": "Agency Orchestrator 能把一句话任务拆给多个 AI 角色协作完成，提供网页工作台与桌面客户端，支持本地 Ollama 模型，开源免费。",
    "twitterDescription": "Agency Orchestrator：一句话进，AI 角色团队出。Apache-2.0 开源。",
    "audience": "希望让多个 AI 角色协作完成任务的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agency Orchestrator 评测解读",
    "targetKeywords": [
      "Agency Orchestrator 评测解读",
      "多智能体编排",
      "AI 团队 Ollama",
      "agency-orchestrator",
      "YAML AI 工作流",
      "多智能体桌面客户端",
      "ao web 工作台",
      "AI 角色协作"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**在 Agency Orchestrator 里，用一句话描述工作，AI 角色会分工完成。****运行过程可在可视化画布上查看和修改。**",
    "quickAnswerTop": {
      "zh": {
        "question": "可以用本地模型吗？",
        "answer": "可以。Ollama 是其中一种供应方式，不需要 API 密钥；不过开发者建议使用较大的本地模型。",
        "bullets": [
          "提供 macOS、Windows、Linux 桌面安装包。",
          "也可用 npm 命令（需 Node.js 20 以上）或 Docker 镜像。",
          "界面支持中文和英文。"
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
        "label": "安装 Agency Orchestrator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Agency Orchestrator 是什么？",
        "anchor": "what-is-agency-orchestrator"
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
        "label": "同类与替代方案",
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
        "label": "延伸阅读",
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
            "text": "Agency Orchestrator 让一组 AI 角色共同处理一个任务。"
          },
          {
            "type": "plain-terms",
            "text": "你给出目标，工具挑选专家角色，并把每一步结果传给下一步。"
          }
        ],
        "items": [
          "角色：内置 276 个中文和 191 个英文专家角色。",
          "模型：API 服务商、已安装的编程命令行工具或 Ollama。",
          "价格：软件免费，调用模型可能产生费用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的官方资料。未做安装或实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Agency Orchestrator 之前",
        "content": "**先确认模型、下载文件以及哪些数据会离开电脑。**",
        "items": [
          "模型能力：开发者表示，8B 级别等[能力较弱的本地模型](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md)可能不如单次调用，本地 Ollama 建议 70B 以上。",
          "签名：Windows 版本[未签名](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)，Mac 打包配置也未指定签名身份。",
          "联网：[隐私文档](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)称本地应用还会到 GitHub 检查更新、获取服务商与赞助商清单，并加载 Google Fonts。",
          "编程工具：可选的服务商切换功能会在备份后写入 Claude Code 的全局设置。",
          "服务器部署：Docker 镜像没有登录鉴权，请只在可信网络内使用。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "Agency Orchestrator 是什么？",
        "content": [
          "**它是面向角色型 AI 智能体的工作流引擎。**每个角色是一份提示词文件，工具按依赖关系排序，互不依赖的步骤并行执行。",
          "项目还接受 API 中转服务商赞助，相关推广列在 README 中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**想用图形界面选桌面端，写脚本选 npm。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "桌面端",
            "详情": "[0.4.16 版本](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)的 DMG、EXE 或 AppImage"
          },
          {
            "项目": "命令行",
            "详情": "`npm install -g agency-orchestrator`，然后运行 `ao web`"
          },
          {
            "项目": "Docker",
            "详情": "镜像 `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "项目": "官网",
            "详情": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "项目": "源代码",
            "详情": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "桌面端自带引擎和 Node.js。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发者说明，本站未做测试。**",
        "items": [
          "**自动组队：**一句话生成角色阵容并运行。",
          "**画布：**拖动步骤、连线、修改任务。",
          "**验收标准：**关键步骤可按书面标准判定，或等待你确认。",
          "**报告页：**把一次运行导出为单个 HTML 文件。",
          "**MCP：**`ao serve` 把引擎提供给其他 AI 工具。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据项目说明，设置、密钥、日志和产出都保存在你的电脑上。**其中部分文件以明文保存凭据。",
          "提示词和附件会发送给你选定的服务商或命令行工具。本地命令行工具本身也可能连接在线服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费、MIT",
            "主要区别": "用代码搭建智能体团队的 Python 框架"
          },
          {
            "应用": "[n8n](/zh/power-local-llm/n8n-review)",
            "平台": "Web, macOS, Windows, Linux",
            "价格 / 许可证": "免费与付费、Sustainable Use License",
            "主要区别": "节点式自动化工具，应用集成多"
          },
          {
            "应用": "[Paperclip](/zh/power-local-llm/paperclip-review)",
            "平台": "Web, Docker",
            "价格 / 许可证": "免费、MIT",
            "主要区别": "像公司一样组织智能体的服务端"
          }
        ],
        "note": "请按实际任务选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 API 密钥吗？",
            "a": "README 称，使用已登录的 Codex 等命令行工具或本地 Ollama 时不需要。"
          },
          {
            "q": "能生成图片或视频吗？",
            "a": "可以，工作流能调用你用密钥配置好的图片和视频服务商。"
          },
          {
            "q": "有英文界面吗？",
            "a": "有，网页工作台中英双语，并附带英文角色和工作流文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Agency Orchestrator 适合想直接用现成角色团队、又不写代码的人。请配上能力较强的模型，长时间运行付费前先用小任务试一试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[CrewAI](/zh/power-local-llm/crewai-review)：用代码搭建智能体团队的 Python 框架",
          "[n8n](/zh/power-local-llm/n8n-review)：节点式自动化工具，应用集成多",
          "[Paperclip](/zh/power-local-llm/paperclip-review)：像公司一样组织智能体的服务端",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-ar.webp",
    "title": "مراجعة Agency Orchestrator: فريق أدوار ذكية من جملة واحدة",
    "seoTitle": "Agency Orchestrator: فريق أدوار ذكية من جملة واحدة",
    "intro": "Agency Orchestrator أداة برخصة Apache-2.0 من المطوّر jnMetaCode توزّع المهمة على عدة أدوار ذكية. حزمة سطر الأوامر في الإصدار [0.22.0](https://www.npmjs.com/package/agency-orchestrator) وتطبيق سطح المكتب في [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)، وكلاهما بتاريخ 3 ديسمبر 2026، وآخر تحديث للمستودع في 30 ديسمبر 2026. يستند هذا العرض إلى [المستودع](https://github.com/jnMetaCode/agency-orchestrator) و[الموقع الرسمي](https://ao.aiolaola.com)، وقد قُرئت في 2 يناير 2027؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "يحوّل Agency Orchestrator مهمة تصفها بجملة إلى فريق من أدوار الذكاء الاصطناعي، مع استوديو ويب وتطبيقات سطح مكتب ودعم Ollama المحلي.",
    "twitterDescription": "Agency Orchestrator: جملة واحدة وفريق من أدوار الذكاء الاصطناعي. مفتوح المصدر برخصة Apache-2.0.",
    "audience": "لمن يريد أن تتعاون عدة أدوار ذكية على مهمة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Agency Orchestrator",
    "targetKeywords": [
      "مراجعة Agency Orchestrator",
      "تنسيق الوكلاء المتعددين",
      "فريق وكلاء ذكاء اصطناعي Ollama",
      "agency-orchestrator",
      "سير عمل YAML",
      "تطبيق وكلاء متعددين",
      "ao web",
      "أدوار الذكاء الاصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**في Agency Orchestrator تصف العمل بجملة واحدة فتتقاسمه أدوار ذكية.** **ويمكنك متابعة التنفيذ وتعديله على لوحة مرئية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Agency Orchestrator مع النماذج المحلية؟",
        "answer": "نعم، فـ Ollama أحد المزوّدين ولا يحتاج مفتاح API، وإن كان المطوّر ينصح بنماذج محلية كبيرة.",
        "bullets": [
          "مثبّتات لسطح المكتب على macOS وWindows وLinux.",
          "إضافة إلى أمر npm (يتطلب Node.js 20 فأحدث) وصورة Docker.",
          "الواجهة بالصينية والإنجليزية."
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
        "label": "قبل تثبيت Agency Orchestrator",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Agency Orchestrator؟",
        "anchor": "what-is-agency-orchestrator"
      },
      {
        "label": "طريقة الحصول عليه",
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
        "label": "قراءة ذات صلة",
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
            "text": "يشغّل Agency Orchestrator فريقًا من الأدوار الذكية على مهمة واحدة."
          },
          {
            "type": "plain-terms",
            "text": "تذكر الهدف فتختار الأداة المختصين وتمرر كل نتيجة إلى التالي."
          }
        ],
        "items": [
          "الأدوار: 276 دورًا خبيرًا بالصينية و191 بالإنجليزية ضمن الحزمة.",
          "النماذج: مزوّدو API أو أدوات برمجة مثبتة أو Ollama.",
          "السعر: البرنامج مجاني، وقد يكلف استخدام النماذج مالًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مصادر رسمية قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس أي شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Agency Orchestrator",
        "content": "**تحقق من النموذج والتنزيلات وما يغادر حاسوبك.**",
        "items": [
          "قوة النموذج: يقول المطوّر إن [النماذج المحلية الضعيفة](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md) مثل فئة 8B قد تعطي نتيجة أسوأ من استدعاء واحد، ويقترح 70B فأكبر مع Ollama.",
          "التوقيع: إصدارات Windows [غير موقّعة](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)، وإعدادات بناء Mac لا تحدد هوية توقيع.",
          "الشبكة: وفق [وثيقة الخصوصية](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md) يتحقق التطبيق المحلي من التحديثات على GitHub ويجلب قائمة المزوّدين والرعاة ويحمّل Google Fonts.",
          "أدوات البرمجة: خاصية تبديل المزوّد الاختيارية تكتب في إعدادات Claude Code العامة بعد نسخ احتياطي.",
          "الخادم: صورة Docker بلا تسجيل دخول، فأبقها على شبكة موثوقة."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "ما هو Agency Orchestrator؟",
        "content": [
          "**هو محرّك سير عمل لوكلاء ذكاء اصطناعي قائمين على الأدوار.** كل دور ملف موجّه، والأداة ترتبها حسب الاعتماد وتشغّل المستقلة بالتوازي.",
          "ويرعى المشروعَ أيضًا مزوّدو وساطة API تظهر عروضهم في README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**اختر تطبيق سطح المكتب للبداية المرئية، أو npm للسكربتات.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "سطح المكتب",
            "التفاصيل": "ملف DMG أو EXE أو AppImage من [الإصدار 0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)"
          },
          {
            "البند": "سطر الأوامر",
            "التفاصيل": "`npm install -g agency-orchestrator` ثم `ao web`"
          },
          {
            "البند": "Docker",
            "التفاصيل": "الصورة `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "يتضمن تطبيق سطح المكتب المحرّك وNode.js."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات كما يصفها المطوّر، ولم نختبرها.**",
        "items": [
          "**فريق تلقائي:** جملة واحدة تصبح توزيع أدوار وتنفيذًا.",
          "**لوحة مرئية:** اسحب الخطوات واربطها وعدّل المهام.",
          "**معايير القبول:** تُقيَّم الخطوات المهمة بمعايير مكتوبة أو تنتظر موافقتك.",
          "**صفحة تقرير:** تصدير التنفيذ كملف HTML واحد.",
          "**MCP:** يتيح `ao serve` المحرّك لأدوات ذكاء اصطناعي أخرى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق المشروع، تُحفظ الإعدادات والمفاتيح والسجلات والنتائج على حاسوبك.** وبعض هذه الملفات يضم بيانات اعتماد كنص صريح.",
          "تُرسل الموجّهات والمرفقات إلى المزوّد أو أداة سطر الأوامر التي تختارها، وقد تتصل الأداة المحلية نفسها بخدمات على الإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوِّرة. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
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
            "التطبيق": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الأساسي": "إطار Python لبناء فرق الوكلاء بالشيفرة"
          },
          {
            "التطبيق": "[n8n](/ar/power-local-llm/n8n-review)",
            "المنصات": "Web, macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني ومدفوع, Sustainable Use License",
            "الفرق الأساسي": "أداة أتمتة بالعُقد مع تكاملات كثيرة"
          },
          {
            "التطبيق": "[Paperclip](/ar/power-local-llm/paperclip-review)",
            "المنصات": "Web, Docker",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الأساسي": "خادم ينظّم الوكلاء على هيئة شركة"
          }
        ],
        "note": "اختر حسب المهمة المطلوبة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج مفتاح API؟",
            "a": "وفق README لا تحتاجه مع أداة برمجة مسجّل دخولها مثل Codex أو مع Ollama المحلي."
          },
          {
            "q": "هل ينتج صورًا أو فيديو؟",
            "a": "نعم، يمكن لسير العمل استدعاء مزوّدي صور وفيديو تضبطهم بمفاتيحهم."
          },
          {
            "q": "هل توجد واجهة إنجليزية؟",
            "a": "نعم، استوديو الويب ثنائي اللغة ومعه ملفات أدوار وسير عمل بالإنجليزية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Agency Orchestrator من يريد فرق أدوار جاهزة دون كتابة شيفرة. زوّده بنموذج قوي وجرّب مهمة صغيرة قبل الدفع لتشغيلات طويلة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[CrewAI](/ar/power-local-llm/crewai-review): إطار Python لبناء فرق الوكلاء بالشيفرة",
          "[n8n](/ar/power-local-llm/n8n-review): أداة أتمتة بالعُقد مع تكاملات كثيرة",
          "[Paperclip](/ar/power-local-llm/paperclip-review): خادم ينظّم الوكلاء على هيئة شركة",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://ao.aiolaola.com",
    "nugget": {
      "angle": "describe a task in one sentence and it assembles a team of role agents",
      "fact": "Agency Orchestrator picks roles from a bundled library from a one-sentence task, runs them as a dependency graph and can check results against acceptance criteria.",
      "sourceUrl": "https://github.com/jnMetaCode/agency-orchestrator",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agency-orchestrator-review-hero-ko.webp",
    "title": "Agency Orchestrator 리뷰: 한 문장으로 꾸리는 AI 팀",
    "seoTitle": "Agency Orchestrator: 한 문장으로 AI 팀 구성",
    "intro": "Agency Orchestrator는 개발자 jnMetaCode가 Apache-2.0으로 공개한 도구로, 하나의 과제를 여러 AI 역할에 나눠 맡깁니다. 명령줄 패키지는 [0.22.0](https://www.npmjs.com/package/agency-orchestrator), 데스크톱 앱은 [0.4.16](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16) 버전이며 둘 다 2026년 12월 3일에 나왔고, 저장소는 2026년 12월 30일에 마지막으로 갱신되었습니다. 이 글은 [저장소](https://github.com/jnMetaCode/agency-orchestrator)와 [공식 사이트](https://ao.aiolaola.com)(2027년 1월 2일 확인)을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Agency Orchestrator는 한 문장 과제를 여러 AI 역할 팀에 나눠 맡기는 오픈소스 도구입니다. 웹 스튜디오, 데스크톱 앱, 로컬 Ollama를 지원합니다.",
    "twitterDescription": "Agency Orchestrator: 한 문장을 넣으면 AI 역할 팀이 움직입니다. Apache-2.0 오픈소스.",
    "audience": "여러 AI 역할에게 과제를 맡기려는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agency Orchestrator 리뷰",
    "targetKeywords": [
      "Agency Orchestrator 리뷰",
      "멀티 에이전트 오케스트레이터",
      "AI 에이전트 팀 Ollama",
      "agency-orchestrator",
      "YAML AI 워크플로",
      "멀티 에이전트 데스크톱",
      "ao web",
      "AI 역할 워크플로"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Agency Orchestrator에서는 일을 한 문장으로 설명하면 AI 역할들이 나눠 처리합니다.** **실행 과정은 시각 캔버스에서 확인하고 고칠 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬 모델로 쓸 수 있습니까?",
        "answer": "쓸 수 있습니다. Ollama가 제공자 중 하나이며 API 키가 필요 없습니다. 다만 개발자는 큰 로컬 모델을 권합니다.",
        "bullets": [
          "macOS, Windows, Linux용 데스크톱 설치 파일이 있습니다.",
          "npm 명령(Node.js 20 이상)과 Docker 이미지도 제공합니다.",
          "화면 언어는 중국어와 영어입니다."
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
        "label": "Agency Orchestrator 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Agency Orchestrator란?",
        "anchor": "what-is-agency-orchestrator"
      },
      {
        "label": "다운로드와 설치",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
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
            "text": "Agency Orchestrator는 AI 역할 팀이 하나의 과제를 처리하게 합니다."
          },
          {
            "type": "plain-terms",
            "text": "목표를 말하면 전문가 역할을 고르고 결과를 다음 단계로 넘깁니다."
          }
        ],
        "items": [
          "역할: 중국어 276개, 영어 191개의 전문가 역할이 포함됩니다.",
          "모델: API 제공자, 설치된 코딩 CLI 또는 Ollama.",
          "가격: 소프트웨어는 무료이며 모델 사용료가 들 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 공식 자료를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Agency Orchestrator 설치 전에",
        "content": "**모델, 설치 파일, 외부로 나가는 데이터를 먼저 확인하십시오.**",
        "items": [
          "모델 성능: 개발자에 따르면 8B급 같은 [약한 로컬 모델](https://github.com/jnMetaCode/agency-orchestrator/blob/main/README.en.md)은 단일 호출보다 못할 수 있으며, 로컬 Ollama에는 70B 이상을 권합니다.",
          "서명: Windows 버전은 [서명되지 않았고](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md), Mac 빌드 설정에도 서명 ID가 지정되어 있지 않습니다.",
          "네트워크: [개인정보 문서](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)에 따르면 로컬 앱은 GitHub 업데이트 확인, 제공자·후원사 목록 수신, Google Fonts 로딩도 합니다.",
          "코딩 도구: 선택 기능인 제공자 전환은 백업 후 Claude Code 전역 설정을 수정합니다.",
          "서버 사용: Docker 이미지에는 로그인이 없으므로 신뢰할 수 있는 네트워크에서만 쓰십시오."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-agency-orchestrator",
        "title": "Agency Orchestrator란?",
        "content": [
          "**역할 기반 AI 에이전트를 위한 워크플로 엔진입니다.** 각 역할은 프롬프트 파일이며, 의존 관계 순서로 실행하고 독립적인 단계는 병렬로 돌립니다.",
          "API 중계 서비스들이 후원하고 있으며, 해당 안내가 README에 실려 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드와 설치",
        "content": "**화면으로 시작하려면 데스크톱 앱을, 스크립트에는 npm을 고르십시오.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "내용": "[0.4.16 릴리스](https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16)의 DMG, EXE 또는 AppImage"
          },
          {
            "항목": "명령줄",
            "내용": "`npm install -g agency-orchestrator` 후 `ao web`"
          },
          {
            "항목": "Docker",
            "내용": "이미지 `ghcr.io/jnmetacode/agency-orchestrator`"
          },
          {
            "항목": "웹사이트",
            "내용": "[ao.aiolaola.com](https://ao.aiolaola.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[jnMetaCode/agency-orchestrator](https://github.com/jnMetaCode/agency-orchestrator), Apache-2.0"
          }
        ],
        "note": "데스크톱 앱에는 엔진과 Node.js가 포함됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**개발자가 설명한 기능이며, 여기서 시험하지는 않았습니다.**",
        "items": [
          "**자동 팀 구성:** 한 문장이 역할 편성과 실행으로 이어집니다.",
          "**캔버스:** 단계를 끌어 연결하고 과제를 편집합니다.",
          "**인수 기준:** 주요 단계는 문서화한 기준으로 판정하거나 승인을 기다립니다.",
          "**보고서 페이지:** 실행 결과를 HTML 파일 하나로 내보냅니다.",
          "**MCP:** `ao serve`로 다른 AI 도구에 엔진을 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 설정, 키, 로그, 결과물은 사용자의 컴퓨터에 저장됩니다.** 일부 파일에는 자격 증명이 평문으로 들어 있습니다.",
          "프롬프트와 첨부 파일은 선택한 제공자나 명령줄 도구로 전달됩니다. 로컬 CLI 자체가 온라인 서비스와 통신할 수도 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사가 밝힌 내용입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "코드로 에이전트 팀을 만드는 Python 프레임워크"
          },
          {
            "앱": "[n8n](/ko/power-local-llm/n8n-review)",
            "플랫폼": "Web, macOS, Windows, Linux",
            "가격 / 라이선스": "무료·유료, Sustainable Use License",
            "핵심 차이": "앱 연동이 많은 노드 기반 자동화 도구"
          },
          {
            "앱": "[Paperclip](/ko/power-local-llm/paperclip-review)",
            "플랫폼": "Web, Docker",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "에이전트를 회사처럼 조직하는 서버"
          }
        ],
        "note": "필요한 작업에 맞춰 고르십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "API 키가 필요합니까?",
            "a": "README에 따르면 로그인된 Codex 같은 CLI나 로컬 Ollama를 쓸 때는 필요 없습니다."
          },
          {
            "q": "이미지나 영상도 만듭니까?",
            "a": "그렇습니다. 키를 설정한 이미지·영상 제공자를 워크플로에서 호출할 수 있습니다."
          },
          {
            "q": "영어 화면이 있습니까?",
            "a": "있습니다. 웹 스튜디오는 두 언어를 지원하며 영어 역할과 워크플로 파일이 포함됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Agency Orchestrator는 코드를 쓰지 않고 준비된 역할 팀을 쓰려는 분께 맞습니다. 성능 좋은 모델을 쓰고, 긴 실행에 비용을 들이기 전에 작은 과제로 시험해 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/jnMetaCode/agency-orchestrator)",
          "[Releases](https://github.com/jnMetaCode/agency-orchestrator/releases)",
          "[Privacy and network behavior](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/PRIVACY.md)",
          "[Code signing policy](https://github.com/jnMetaCode/agency-orchestrator/blob/main/docs/CODE_SIGNING_POLICY.md)",
          "[ao.aiolaola.com](https://ao.aiolaola.com)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CrewAI](/ko/power-local-llm/crewai-review): 코드로 에이전트 팀을 만드는 Python 프레임워크",
          "[n8n](/ko/power-local-llm/n8n-review): 앱 연동이 많은 노드 기반 자동화 도구",
          "[Paperclip](/ko/power-local-llm/paperclip-review): 에이전트를 회사처럼 조직하는 서버",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
