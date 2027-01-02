// Agent QA review: plain-language QA testing agent with memory (vostride/agent-qa)
// Slug: agent-qa-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/agent-qa.md.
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-en.webp",
    "title": "Agent QA Review: Plain-Language App Tests That Learn From Every Run",
    "seoTitle": "Agent QA Review: Plain-Language Tests With Memory",
    "intro": "Agent QA is a testing agent from vostride: you write down what a user would do and it tries it out in a browser or on a phone, keeping the evidence. The latest release is [0.3.16](https://github.com/vostride/agent-qa/releases), dated 28 December 2026. This review rests on the [repository](https://github.com/vostride/agent-qa) and the [documentation](https://vostride.com/docs/agent-qa), read on 2 January 2027; PromptQuorum has not installed or tested the tool.",
    "metaDescription": "Agent QA review: describe a user journey in plain words and test it on web, Android or iOS, with project memory and local models via compatible APIs.",
    "twitterDescription": "Agent QA: plain-language tests for web, Android and iOS that keep what they learn as files in your repo.",
    "audience": "Developers and test teams who want end-to-end tests written in plain language.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA review",
    "targetKeywords": [
      "Agent QA review",
      "agent-qa",
      "AI testing agent",
      "natural language testing",
      "local model QA testing",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA turns a plain-language description of a user journey into a test on web, Android or iOS.** **What it learns stays as files in your repository, where you can read and correct it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Agent QA run with a local model?",
        "answer": "Yes, according to its documentation: point the OpenAI-compatible or Anthropic-compatible provider at a local server such as LM Studio or Ollama, with no key.",
        "bullets": [
          "Runs from a command line, a local dashboard or your coding agent via MCP.",
          "Web, Android and iOS targets.",
          "Source is public; see the licence note below.",
          "Needs Node.js 24 or newer."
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
        "label": "Before You Install Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Agent QA?",
        "anchor": "what-is-agent-qa"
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
            "text": "Agent QA is a command-line testing agent that runs plain-language tests and records what it saw."
          },
          {
            "type": "plain-terms",
            "text": "You write what a user would do, the agent clicks through it with an AI model, and you get a pass or fail with screenshots and steps."
          }
        ],
        "items": [
          "Maintenance: release 0.3.16 is dated 28 December 2026, so no stale-project warning applies.",
          "Memory: facts and working procedures are saved as reviewable files.",
          "Models: cloud accounts, API keys or a compatible local server.",
          "Stage: an early project under active development."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and documentation, read on 2 January 2027. Nothing was installed or run, and the published benchmark results are not assessed here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Agent QA",
        "content": "**Check what leaves your machine and what the agent is allowed to do before you point it at real systems.**",
        "items": [
          "Reporting is on by default in releases: anonymous usage events go to PostHog and error reports to Sentry; error reports can carry file paths, log lines and step text. Set `analytics.privacy: true` in the config file to turn both off.",
          "With a cloud model, screenshots and page content go to that provider; a local server keeps them on your side.",
          "There are no approval prompts: every command and tool call takes effect at once, and the environment label blocks nothing.",
          "Only values in the secrets file are masked; cookies and saved logins are kept as they are.",
          "Licence files differ: the README says FSL-1.1-ALv2 (source-available), and a file with the Apache 2.0 text was added on 28 December 2026. Confirm which applies before you rely on it."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "What Is Agent QA?",
        "content": [
          "**Agent QA is a test harness that drives a browser or phone from a written goal.** It keeps the evidence of each run, and its memory feature, called memidex, stores lessons that you can correct with feedback.",
          "The project is provided by [Pranshu Chittora](https://github.com/pranshuchittora), whose profile names Bengaluru, India, and published under the vostride organisation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Agent QA is installed with npm in the folder that will hold your tests.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`npm install -D agent-qa` then `npx agent-qa init`"
          },
          {
            "Item": "Requirement",
            "Details": "Node.js 24 or newer"
          },
          {
            "Item": "Website",
            "Details": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "Item": "Source code",
            "Details": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "Item": "Licence",
            "Details": "FSL-1.1-ALv2 per the README, see note above"
          }
        ],
        "note": "Docker is needed only for tests that use hooks, according to the quickstart."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project documentation; none has been tested here.**",
        "items": [
          "**Plain-language tests:** describe the journey and the checks instead of writing selectors.",
          "**Project memory:** stored facts and procedures, traceable to the steps that used them.",
          "**Evidence:** recorded steps and screenshots for each run.",
          "**Integrations:** an MCP server and skills for coding agents.",
          "**Vision or text:** the guide advises a model that accepts images; a text-only mode reads the accessibility tree."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Your tests and memory files live in your project.** The dashboard and the MCP HTTP server listen on 127.0.0.1 only and use no tokens.",
          "The documentation says the tool does not detect prompt injection, so test hostile content in an isolated environment."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project’s own description. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[Browser Use](/power-local-llm/browser-use-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free + paid plans / MIT",
            "Key difference": "An agent library for driving a browser, not a test harness"
          },
          {
            "App": "[Skyvern](/power-local-llm/skyvern-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free + paid plans / AGPL-3.0",
            "Key difference": "Browser automation service and library with a visual side"
          },
          {
            "App": "[OpenAdapt](/power-local-llm/openadapt-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free + paid plans / MIT",
            "Key difference": "Records desktop workflows and replays them with models"
          }
        ],
        "note": "Choose by what you want to automate. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a paid account?",
            "a": "Not with your own local server. Otherwise you sign in with a subscription or add an API key from a model provider."
          },
          {
            "q": "Can my coding agent use it?",
            "a": "Yes, the project offers an MCP server and skills for that."
          },
          {
            "q": "Does it work on a phone app?",
            "a": "Android and iOS are listed as targets; see the mobile testing guide for device setup."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Agent QA suits teams that want end-to-end tests written as plain sentences and a memory they can inspect. Turn reporting off if that matters to you, and try it on a test environment first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/vostride/agent-qa), read 2 January 2027.",
          "[Release 0.3.16](https://github.com/vostride/agent-qa/releases), read 2 January 2027.",
          "[Documentation (models)](https://vostride.com/docs/agent-qa/configuration/models), read 2 January 2027.",
          "[Documentation (safety)](https://vostride.com/docs/agent-qa/safety), read 2 January 2027.",
          "[Documentation (quickstart)](https://vostride.com/docs/agent-qa/quickstart), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Browser Use Review](/power-local-llm/browser-use-review): browser control for agents.",
          "[Skyvern Review](/power-local-llm/skyvern-review): browser workflows.",
          "[OpenAdapt Review](/power-local-llm/openadapt-review): desktop process automation.",
          "[Local AI Coding and Development Tools Compared](/power-local-llm/local-llm-code-development-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agent QA Review: Plain-Language App Tests That Learn From Every Run",
      "description": "Agent QA review: describe a user journey in plain words and test it on web, Android or iOS, with project memory and local models via compatible APIs.",
      "url": "https://www.promptquorum.com/power-local-llm/agent-qa-review",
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
        "audienceType": "Developers and test teams who want end-to-end tests written in plain language."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Agent QA"
        },
        {
          "@type": "Thing",
          "name": "Software testing"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Test automation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/agent-qa-review"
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
          "name": "Agent QA Review",
          "item": "https://www.promptquorum.com/power-local-llm/agent-qa-review"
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-de.webp",
    "title": "Agent QA im Test: App-Tests in Alltagssprache, die aus jedem Lauf lernen",
    "seoTitle": "Agent QA Test: App-Tests in Klartext mit Gedächtnis",
    "intro": "Agent QA ist ein Test-Agent von vostride: Sie beschreiben einen Nutzerweg in normaler Sprache, und er prüft ihn im Web, unter Android oder iOS und hält die Belege fest. Die neueste Version ist [0.3.16](https://github.com/vostride/agent-qa/releases) vom 28. Dezember 2026. Grundlage sind das [Repository](https://github.com/vostride/agent-qa) und die [Dokumentation](https://vostride.com/docs/agent-qa), gelesen am 2. Januar 2027; PromptQuorum hat das Werkzeug weder installiert noch getestet.",
    "metaDescription": "Agent QA im Überblick: Nutzerwege in normaler Sprache beschreiben und im Web, unter Android oder iOS testen, mit Projektgedächtnis und lokalen Modellen.",
    "twitterDescription": "Agent QA: Tests in Klartext für Web, Android und iOS, deren Gelerntes als Dateien im Repository bleibt.",
    "audience": "Entwickler und Testteams, die Ende-zu-Ende-Tests in normaler Sprache schreiben möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA Test",
    "targetKeywords": [
      "Agent QA Test",
      "agent-qa",
      "KI Testagent",
      "Tests in natürlicher Sprache",
      "QA mit lokalem Modell",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA macht aus der Beschreibung eines Nutzerwegs in Klartext einen Test für Web, Android oder iOS.** **Was es dabei lernt, bleibt als Datei in Ihrem Repository, lesbar und korrigierbar.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Agent QA mit einem lokalen Modell?",
        "answer": "Laut Dokumentation ja: Der OpenAI- oder Anthropic-kompatible Anbieter wird auf einen lokalen Server wie LM Studio oder Ollama gerichtet, ohne Schlüssel.",
        "bullets": [
          "Bedienung über Kommandozeile, lokales Dashboard oder Ihren Coding-Agenten per MCP.",
          "Zielplattformen: Web, Android und iOS.",
          "Quelltext öffentlich; beachten Sie den Lizenzhinweis unten.",
          "Benötigt Node.js 24 oder neuer."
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
        "label": "Vor der Installation von Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Agent QA?",
        "anchor": "what-is-agent-qa"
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
            "text": "Agent QA ist ein Test-Agent für die Kommandozeile, der Tests in Klartext ausführt und protokolliert, was er gesehen hat."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben auf, was ein Nutzer tun würde, der Agent klickt es mit einem KI-Modell durch, und Sie bekommen bestanden oder nicht, mit Screenshots und Schritten."
          }
        ],
        "items": [
          "Pflege: Version 0.3.16 stammt vom 28. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Gedächtnis: Fakten und bewährte Abläufe werden als prüfbare Dateien gespeichert.",
          "Modelle: Cloud-Konten, API-Schlüssel oder ein kompatibler lokaler Server.",
          "Stand: ein junges Projekt in aktiver Entwicklung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und Dokumentation, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt, veröffentlichte Benchmarks sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Agent QA",
        "content": "**Prüfen Sie, was Ihren Rechner verlässt und was der Agent darf, bevor Sie ihn auf echte Systeme richten.**",
        "items": [
          "Berichte sind in Releases standardmäßig an: anonyme Nutzungsereignisse gehen an PostHog, Fehlerberichte an Sentry; diese können Dateipfade, Logzeilen und Schrittexte enthalten. Mit `analytics.privacy: true` in der Konfigurationsdatei schalten Sie beides ab.",
          "Bei einem Cloud-Modell gehen Screenshots und Seiteninhalte an diesen Anbieter; ein lokaler Server hält sie bei Ihnen.",
          "Es gibt keine Rückfragen: Jeder Befehl und Werkzeugaufruf wirkt sofort, und die Umgebungsbezeichnung sperrt nichts.",
          "Nur Werte aus der Secrets-Datei werden maskiert; Cookies und gespeicherte Anmeldungen bleiben unverändert.",
          "Die Lizenzdateien weichen ab: Die README nennt FSL-1.1-ALv2 (Quelltext einsehbar), am 28. Dezember 2026 kam eine Datei mit dem Apache-2.0-Text hinzu. Klären Sie vor dem Einsatz, was gilt."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "Was ist Agent QA?",
        "content": [
          "**Agent QA ist ein Testgerüst, das einen Browser oder ein Telefon nach einem geschriebenen Ziel steuert.** Es bewahrt die Belege jedes Laufs auf, und die Gedächtnisfunktion memidex speichert Erkenntnisse, die Sie per Rückmeldung korrigieren können.",
          "Anbieter ist [Pranshu Chittora](https://github.com/pranshuchittora), dessen Profil Bengaluru in Indien nennt; veröffentlicht wird unter der Organisation vostride."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Agent QA wird per npm in dem Ordner installiert, der Ihre Tests enthalten soll.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`npm install -D agent-qa`, dann `npx agent-qa init`"
          },
          {
            "Punkt": "Voraussetzung",
            "Angaben": "Node.js 24 oder neuer"
          },
          {
            "Punkt": "Website",
            "Angaben": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "Punkt": "Quelltext",
            "Angaben": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "Punkt": "Lizenz",
            "Angaben": "FSL-1.1-ALv2 laut README, siehe Hinweis oben"
          }
        ],
        "note": "Docker wird laut Schnellstart nur für Tests mit Hooks benötigt."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Projektdokumentation; keine wurde hier getestet.**",
        "items": [
          "**Tests in Klartext:** Weg und Prüfungen beschreiben statt Selektoren schreiben.",
          "**Projektgedächtnis:** gespeicherte Fakten und Abläufe, rückverfolgbar bis zu den Schritten, die sie nutzten.",
          "**Belege:** aufgezeichnete Schritte und Screenshots je Lauf.",
          "**Anbindung:** ein MCP-Server und Skills für Coding-Agenten.",
          "**Bild oder Text:** Die Anleitung empfiehlt ein bildfähiges Modell; ein reiner Textmodus liest den Accessibility-Baum."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ihre Tests und Gedächtnisdateien liegen in Ihrem Projekt.** Dashboard und MCP-HTTP-Server lauschen nur auf 127.0.0.1 und verwenden keine Tokens.",
          "Laut Dokumentation erkennt das Werkzeug keine Prompt-Injection; prüfen Sie feindliche Inhalte daher in einer abgeschotteten Umgebung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies ist die Beschreibung des Projekts selbst. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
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
            "App": "[Browser Use](/de/power-local-llm/browser-use-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / MIT",
            "Wichtigster Unterschied": "Agenten-Bibliothek zur Browsersteuerung, kein Testgerüst"
          },
          {
            "App": "[Skyvern](/de/power-local-llm/skyvern-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / AGPL-3.0",
            "Wichtigster Unterschied": "Dienst und Bibliothek für Browser-Automatisierung"
          },
          {
            "App": "[OpenAdapt](/de/power-local-llm/openadapt-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / MIT",
            "Wichtigster Unterschied": "Zeichnet Desktop-Abläufe auf und spielt sie mit Modellen ab"
          }
        ],
        "note": "Entscheiden Sie danach, was Sie automatisieren wollen. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein bezahltes Konto?",
            "a": "Mit eigenem lokalem Server nicht. Sonst melden Sie sich mit einem Abo an oder hinterlegen einen API-Schlüssel eines Modellanbieters."
          },
          {
            "q": "Kann mein Coding-Agent es nutzen?",
            "a": "Ja, dafür bietet das Projekt einen MCP-Server und Skills."
          },
          {
            "q": "Funktioniert es mit Handy-Apps?",
            "a": "Android und iOS sind als Ziele genannt; die Geräteeinrichtung beschreibt die Anleitung zum mobilen Testen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Agent QA passt zu Teams, die Ende-zu-Ende-Tests als normale Sätze schreiben und ein einsehbares Gedächtnis wollen. Schalten Sie die Berichte bei Bedarf ab und probieren Sie es zuerst in einer Testumgebung."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/vostride/agent-qa), gelesen am 2. Januar 2027.",
          "[Version 0.3.16](https://github.com/vostride/agent-qa/releases), gelesen am 2. Januar 2027.",
          "[Dokumentation (models)](https://vostride.com/docs/agent-qa/configuration/models), gelesen am 2. Januar 2027.",
          "[Dokumentation (safety)](https://vostride.com/docs/agent-qa/safety), gelesen am 2. Januar 2027.",
          "[Dokumentation (quickstart)](https://vostride.com/docs/agent-qa/quickstart), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Browser Use im Test](/de/power-local-llm/browser-use-review): Browsersteuerung für Agenten.",
          "[Skyvern im Test](/de/power-local-llm/skyvern-review): Browser-Workflows.",
          "[OpenAdapt im Test](/de/power-local-llm/openadapt-review): Automatisierung von Desktop-Abläufen.",
          "[Lokale KI-Werkzeuge für Code und Entwicklung im Vergleich](/de/power-local-llm/local-llm-code-development-compared): die Vergleichstabelle.",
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-fr.webp",
    "title": "Test d’Agent QA : des tests en langage courant qui apprennent à chaque passage",
    "seoTitle": "Test Agent QA : des tests web en clair avec mémoire",
    "intro": "Agent QA est un agent de test de vostride : vous décrivez un parcours utilisateur en mots simples, il le teste sur le web, Android ou iOS et conserve les preuves. La dernière version est la [0.3.16](https://github.com/vostride/agent-qa/releases), datée du 28 décembre 2026. Cet article repose sur le [dépôt](https://github.com/vostride/agent-qa) et la [documentation](https://vostride.com/docs/agent-qa), lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’outil.",
    "metaDescription": "Agent QA : décrivez un parcours en mots simples et testez-le sur le web, Android ou iOS, avec mémoire de projet et modèles locaux via API compatible.",
    "twitterDescription": "Agent QA : des tests en langage courant pour web, Android et iOS, dont les acquis restent en fichiers dans le dépôt.",
    "audience": "Développeurs et équipes de test qui veulent écrire des tests de bout en bout en langage courant.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Agent QA",
    "targetKeywords": [
      "test Agent QA",
      "agent-qa",
      "agent de test IA",
      "tests en langage naturel",
      "QA avec modèle local",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA transforme la description d’un parcours en langage courant en test sur le web, Android ou iOS.** **Ce qu’il apprend reste en fichiers dans votre dépôt, lisibles et corrigeables.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Agent QA fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, selon sa documentation : on dirige le fournisseur compatible OpenAI ou Anthropic vers un serveur local comme LM Studio ou Ollama, sans clé.",
        "bullets": [
          "Ligne de commande, tableau de bord local ou votre agent de code via MCP.",
          "Cibles : web, Android et iOS.",
          "Code public ; voir la remarque sur la licence plus bas.",
          "Nécessite Node.js 24 ou plus récent."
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
        "label": "Avant d’installer Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Agent QA ?",
        "anchor": "what-is-agent-qa"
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
            "text": "Agent QA est un agent de test en ligne de commande qui exécute des tests rédigés en clair et consigne ce qu’il a vu."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez ce que ferait un utilisateur, l’agent le parcourt avec un modèle d’IA et vous obtenez réussite ou échec, avec captures et étapes."
          }
        ],
        "items": [
          "Maintenance : la version 0.3.16 date du 28 décembre 2026, aucun avertissement de projet inactif n’est nécessaire.",
          "Mémoire : faits et procédures sont enregistrés dans des fichiers consultables.",
          "Modèles : comptes cloud, clés API ou serveur local compatible.",
          "Stade : un projet jeune en développement actif."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et la documentation, lus le 2 janvier 2027. Rien n’a été installé ni exécuté, et les benchmarks publiés ne sont pas évalués ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Agent QA",
        "content": "**Vérifiez ce qui quitte votre machine et ce que l’agent a le droit de faire avant de le diriger vers de vrais systèmes.**",
        "items": [
          "Les rapports sont actifs par défaut dans les versions publiées : des événements d’usage anonymes vont à PostHog et les rapports d’erreur à Sentry ; ces derniers peuvent contenir des chemins de fichiers, des lignes de journal et le texte des étapes. `analytics.privacy: true` dans le fichier de configuration désactive les deux.",
          "Avec un modèle cloud, captures et contenu des pages partent chez ce fournisseur ; un serveur local les garde chez vous.",
          "Aucune demande de confirmation : chaque commande et appel d’outil s’applique aussitôt, et l’étiquette d’environnement ne bloque rien.",
          "Seules les valeurs du fichier de secrets sont masquées ; cookies et connexions enregistrées restent tels quels.",
          "Les fichiers de licence divergent : le README indique FSL-1.1-ALv2 (code consultable), et un fichier contenant le texte Apache 2.0 a été ajouté le 28 décembre 2026. Vérifiez lequel s’applique avant de vous y fier."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "Qu’est-ce que Agent QA ?",
        "content": [
          "**Agent QA est un banc de test qui pilote un navigateur ou un téléphone à partir d’un objectif écrit.** Il conserve les preuves de chaque passage, et sa mémoire, appelée memidex, enregistre des enseignements que vos retours peuvent corriger.",
          "Le projet est fourni par [Pranshu Chittora](https://github.com/pranshuchittora), dont le profil indique Bengaluru, en Inde, et publié sous l’organisation vostride."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Agent QA s’installe avec npm dans le dossier qui contiendra vos tests.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`npm install -D agent-qa` puis `npx agent-qa init`"
          },
          {
            "Élément": "Prérequis",
            "Détails": "Node.js 24 ou plus récent"
          },
          {
            "Élément": "Site web",
            "Détails": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "Élément": "Code source",
            "Détails": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "Élément": "Licence",
            "Détails": "FSL-1.1-ALv2 d’après le README, voir plus haut"
          }
        ],
        "note": "Selon le guide de démarrage, Docker n’est requis que pour les tests avec hooks."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation du projet ; aucune n’a été testée ici.**",
        "items": [
          "**Tests en clair :** décrire le parcours et les vérifications au lieu d’écrire des sélecteurs.",
          "**Mémoire de projet :** faits et procédures enregistrés, reliés aux étapes qui les ont utilisés.",
          "**Preuves :** étapes et captures enregistrées à chaque passage.",
          "**Intégrations :** un serveur MCP et des skills pour les agents de code.",
          "**Image ou texte :** le guide conseille un modèle acceptant les images ; un mode texte seul lit l’arbre d’accessibilité."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vos tests et fichiers de mémoire restent dans votre projet.** Le tableau de bord et le serveur MCP HTTP écoutent uniquement sur 127.0.0.1 et n’utilisent pas de jeton.",
          "La documentation précise que l’outil ne détecte pas l’injection de prompt : testez les contenus hostiles dans un environnement isolé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Description donnée par le projet. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Browser Use](/fr/power-local-llm/browser-use-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit + offres payantes / MIT",
            "Différence principale": "Bibliothèque d’agent pour piloter un navigateur, pas un banc de test"
          },
          {
            "Application": "[Skyvern](/fr/power-local-llm/skyvern-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit + offres payantes / AGPL-3.0",
            "Différence principale": "Service et bibliothèque d’automatisation du navigateur"
          },
          {
            "Application": "[OpenAdapt](/fr/power-local-llm/openadapt-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit + offres payantes / MIT",
            "Différence principale": "Enregistre des tâches sur ordinateur et les rejoue avec des modèles"
          }
        ],
        "note": "Choisissez selon ce que vous voulez automatiser. Ces outils n’ont pas été comparés par essai."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un compte payant ?",
            "a": "Pas avec votre propre serveur local. Sinon, connectez un abonnement ou ajoutez la clé API d’un fournisseur de modèles."
          },
          {
            "q": "Mon agent de code peut-il l’utiliser ?",
            "a": "Oui, le projet propose pour cela un serveur MCP et des skills."
          },
          {
            "q": "Fonctionne-t-il avec une application mobile ?",
            "a": "Android et iOS figurent parmi les cibles ; le guide de test mobile décrit la préparation des appareils."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Agent QA convient aux équipes qui veulent écrire leurs tests de bout en bout en phrases simples avec une mémoire consultable. Désactivez les rapports si cela compte pour vous et essayez-le d’abord sur un environnement de test."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/vostride/agent-qa), consulté le 2 janvier 2027.",
          "[Version 0.3.16](https://github.com/vostride/agent-qa/releases), consulté le 2 janvier 2027.",
          "[Documentation (models)](https://vostride.com/docs/agent-qa/configuration/models), consulté le 2 janvier 2027.",
          "[Documentation (safety)](https://vostride.com/docs/agent-qa/safety), consulté le 2 janvier 2027.",
          "[Documentation (quickstart)](https://vostride.com/docs/agent-qa/quickstart), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Browser Use](/fr/power-local-llm/browser-use-review): pilotage du navigateur pour agents.",
          "[Test de Skyvern](/fr/power-local-llm/skyvern-review): flux de travail dans le navigateur.",
          "[Test de OpenAdapt](/fr/power-local-llm/openadapt-review): automatisation des tâches de bureau.",
          "[Outils d’IA locale pour le code comparés](/fr/power-local-llm/local-llm-code-development-compared): le tableau de la catégorie.",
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-es.webp",
    "title": "Análisis de Agent QA: pruebas en lenguaje sencillo que aprenden en cada ejecución",
    "seoTitle": "Agent QA análisis: pruebas en texto llano y memoria",
    "intro": "Agent QA es un agente de pruebas de vostride: describes un recorrido de usuario con palabras sencillas y lo prueba en web, Android o iOS, guardando las evidencias. La versión más reciente es la [0.3.16](https://github.com/vostride/agent-qa/releases), del 28 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/vostride/agent-qa) y la [documentación](https://vostride.com/docs/agent-qa), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la herramienta.",
    "metaDescription": "Agent QA: describe un recorrido con palabras sencillas y pruébalo en web, Android o iOS, con memoria de proyecto y modelos locales por API compatible.",
    "twitterDescription": "Agent QA: pruebas en lenguaje sencillo para web, Android e iOS que guardan lo aprendido como archivos en tu repositorio.",
    "audience": "Desarrolladores y equipos de pruebas que quieren escribir pruebas de extremo a extremo en lenguaje corriente.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA análisis",
    "targetKeywords": [
      "Agent QA análisis",
      "agent-qa",
      "agente de pruebas con IA",
      "pruebas en lenguaje natural",
      "QA con modelo local",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA convierte la descripción de un recorrido en lenguaje corriente en una prueba en web, Android o iOS.** **Lo que aprende queda como archivos en tu repositorio, que puedes leer y corregir.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Agent QA usar un modelo local?",
        "answer": "Sí, según su documentación: se apunta el proveedor compatible con OpenAI o Anthropic a un servidor local como LM Studio u Ollama, sin clave.",
        "bullets": [
          "Se maneja desde la línea de comandos, un panel local o tu agente de código mediante MCP.",
          "Destinos: web, Android e iOS.",
          "Código público; mira la nota sobre la licencia más abajo.",
          "Necesita Node.js 24 o posterior."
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
        "label": "Antes de instalar Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Agent QA?",
        "anchor": "what-is-agent-qa"
      },
      {
        "label": "Cómo obtenerlo",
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
            "text": "Agent QA es un agente de pruebas de línea de comandos que ejecuta pruebas en texto corriente y registra lo que vio."
          },
          {
            "type": "plain-terms",
            "text": "Escribes lo que haría un usuario, el agente lo recorre con un modelo de IA y obtienes aprobado o fallo, con capturas y pasos."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.3.16 es del 28 de diciembre de 2026, así que no hace falta avisar de proyecto parado.",
          "Memoria: los hechos y procedimientos se guardan en archivos revisables.",
          "Modelos: cuentas en la nube, claves API o un servidor local compatible.",
          "Fase: un proyecto joven en desarrollo activo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y la documentación, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada y no se evalúan los benchmarks publicados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Agent QA",
        "content": "**Revisa qué sale de tu equipo y qué puede hacer el agente antes de apuntarlo a sistemas reales.**",
        "items": [
          "Los informes vienen activados en las versiones publicadas: los eventos anónimos de uso van a PostHog y los informes de errores a Sentry; estos pueden incluir rutas de archivos, líneas de registro y el texto de los pasos. Con `analytics.privacy: true` en el archivo de configuración se desactivan ambos.",
          "Con un modelo en la nube, las capturas y el contenido de las páginas van a ese proveedor; un servidor local los deja en tu lado.",
          "No hay confirmaciones: cada comando y llamada a herramienta actúa al momento, y la etiqueta de entorno no bloquea nada.",
          "Solo se ocultan los valores del archivo de secretos; las cookies y sesiones guardadas quedan tal cual.",
          "Los archivos de licencia no coinciden: el README indica FSL-1.1-ALv2 (código disponible) y el 28 de diciembre de 2026 se añadió un archivo con el texto de Apache 2.0. Confirma cuál se aplica antes de depender de él."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "¿Qué es Agent QA?",
        "content": [
          "**Agent QA es un entorno de pruebas que maneja un navegador o un teléfono a partir de un objetivo escrito.** Guarda las evidencias de cada ejecución y su memoria, llamada memidex, conserva lecciones que puedes corregir con comentarios.",
          "El proyecto lo ofrece [Pranshu Chittora](https://github.com/pranshuchittora), cuyo perfil indica Bengaluru, India, y se publica bajo la organización vostride."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**Agent QA se instala con npm en la carpeta que contendrá tus pruebas.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`npm install -D agent-qa` y luego `npx agent-qa init`"
          },
          {
            "Elemento": "Requisito",
            "Detalles": "Node.js 24 o posterior"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "Elemento": "Licencia",
            "Detalles": "FSL-1.1-ALv2 según el README, ver la nota anterior"
          }
        ],
        "note": "Según la guía de inicio, Docker solo hace falta para las pruebas con hooks."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación del proyecto; ninguna se ha probado aquí.**",
        "items": [
          "**Pruebas en texto corriente:** describes el recorrido y las comprobaciones en vez de escribir selectores.",
          "**Memoria del proyecto:** hechos y procedimientos guardados, rastreables hasta los pasos que los usaron.",
          "**Evidencias:** pasos y capturas de cada ejecución.",
          "**Integraciones:** servidor MCP y skills para agentes de código.",
          "**Imagen o texto:** la guía aconseja un modelo que admita imágenes; un modo solo texto lee el árbol de accesibilidad."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tus pruebas y archivos de memoria viven en tu proyecto.** El panel y el servidor MCP HTTP escuchan solo en 127.0.0.1 y no usan tokens.",
          "La documentación dice que la herramienta no detecta inyección de instrucciones, así que prueba contenido hostil en un entorno aislado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del propio proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Browser Use](/es/power-local-llm/browser-use-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis + planes de pago / MIT",
            "Diferencia principal": "Biblioteca de agentes para manejar el navegador, no un entorno de pruebas"
          },
          {
            "Aplicación": "[Skyvern](/es/power-local-llm/skyvern-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis + planes de pago / AGPL-3.0",
            "Diferencia principal": "Servicio y biblioteca de automatización del navegador"
          },
          {
            "Aplicación": "[OpenAdapt](/es/power-local-llm/openadapt-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis + planes de pago / MIT",
            "Diferencia principal": "Graba flujos de escritorio y los repite con modelos"
          }
        ],
        "note": "Elige según lo que quieras automatizar. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hace falta una cuenta de pago?",
            "a": "No con tu propio servidor local. En otro caso inicias sesión con una suscripción o añades una clave API de un proveedor de modelos."
          },
          {
            "q": "¿Puede usarlo mi agente de código?",
            "a": "Sí, el proyecto ofrece para ello un servidor MCP y skills."
          },
          {
            "q": "¿Sirve para una app móvil?",
            "a": "Android e iOS figuran como destinos; la guía de pruebas móviles explica cómo preparar los dispositivos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Agent QA encaja con equipos que quieren escribir pruebas de extremo a extremo como frases normales y revisar su memoria. Desactiva los informes si te importa y pruébalo primero en un entorno de pruebas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/vostride/agent-qa), consultado el 2 de enero de 2027.",
          "[Versión 0.3.16](https://github.com/vostride/agent-qa/releases), consultado el 2 de enero de 2027.",
          "[Documentación (models)](https://vostride.com/docs/agent-qa/configuration/models), consultado el 2 de enero de 2027.",
          "[Documentación (safety)](https://vostride.com/docs/agent-qa/safety), consultado el 2 de enero de 2027.",
          "[Documentación (quickstart)](https://vostride.com/docs/agent-qa/quickstart), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Browser Use](/es/power-local-llm/browser-use-review): control del navegador para agentes.",
          "[Análisis de Skyvern](/es/power-local-llm/skyvern-review): flujos en el navegador.",
          "[Análisis de OpenAdapt](/es/power-local-llm/openadapt-review): automatización de procesos de escritorio.",
          "[Comparativa de herramientas de código con IA local](/es/power-local-llm/local-llm-code-development-compared): la tabla de la categoría.",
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-pt.webp",
    "title": "Análise do Agent QA: testes em linguagem simples que aprendem a cada execução",
    "seoTitle": "Agent QA análise: testes em texto simples e memória",
    "intro": "O Agent QA é um agente de testes da vostride: você descreve um percurso do usuário em palavras simples e ele testa na web, no Android ou no iOS, guardando as evidências. A versão mais recente é a [0.3.16](https://github.com/vostride/agent-qa/releases), de 28 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/vostride/agent-qa) e na [documentação](https://vostride.com/docs/agent-qa), lidos em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou a ferramenta.",
    "metaDescription": "Agent QA: descreva um percurso em palavras simples e teste na web, Android ou iOS, com memória do projeto e modelos locais por API compatível.",
    "twitterDescription": "Agent QA: testes em linguagem simples para web, Android e iOS que guardam o aprendizado em arquivos no repositório.",
    "audience": "Desenvolvedores e equipes de teste que querem escrever testes de ponta a ponta em linguagem comum.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA análise",
    "targetKeywords": [
      "Agent QA análise",
      "agent-qa",
      "agente de testes com IA",
      "testes em linguagem natural",
      "QA com modelo local",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**O Agent QA transforma a descrição de um percurso em linguagem comum em um teste na web, no Android ou no iOS.** **O que ele aprende fica em arquivos no seu repositório, que você pode ler e corrigir.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Agent QA roda com um modelo local?",
        "answer": "Sim, segundo a documentação: aponte o provedor compatível com OpenAI ou Anthropic para um servidor local como LM Studio ou Ollama, sem chave.",
        "bullets": [
          "Uso por linha de comando, painel local ou seu agente de código via MCP.",
          "Alvos: web, Android e iOS.",
          "Código público; veja a nota sobre a licença abaixo.",
          "Precisa do Node.js 24 ou mais recente."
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
        "label": "Antes de instalar o Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Agent QA?",
        "anchor": "what-is-agent-qa"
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
            "text": "O Agent QA é um agente de testes de linha de comando que executa testes em texto comum e registra o que viu."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve o que um usuário faria, o agente percorre tudo com um modelo de IA e entrega aprovado ou reprovado, com capturas e passos."
          }
        ],
        "items": [
          "Manutenção: a versão 0.3.16 é de 28 de dezembro de 2026, então não há aviso de projeto parado.",
          "Memória: fatos e procedimentos são salvos em arquivos revisáveis.",
          "Modelos: contas na nuvem, chaves de API ou um servidor local compatível.",
          "Fase: um projeto novo em desenvolvimento ativo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório e na documentação, lidos em 2 de janeiro de 2027. Nada foi instalado ou executado, e os benchmarks publicados não são avaliados aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Agent QA",
        "content": "**Verifique o que sai da sua máquina e o que o agente pode fazer antes de apontá-lo para sistemas reais.**",
        "items": [
          "Os relatórios vêm ligados nas versões publicadas: eventos anônimos de uso vão para o PostHog e relatórios de erro para o Sentry; estes podem levar caminhos de arquivos, linhas de log e o texto dos passos. `analytics.privacy: true` no arquivo de configuração desliga os dois.",
          "Com um modelo na nuvem, capturas e conteúdo das páginas vão para esse provedor; um servidor local mantém tudo com você.",
          "Não há pedidos de confirmação: cada comando e chamada de ferramenta vale na hora, e o rótulo de ambiente não bloqueia nada.",
          "Só os valores do arquivo de segredos são mascarados; cookies e logins salvos ficam como estão.",
          "Os arquivos de licença divergem: o README indica FSL-1.1-ALv2 (código disponível), e em 28 de dezembro de 2026 foi adicionado um arquivo com o texto da Apache 2.0. Confirme qual vale antes de depender dele."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "O que é o Agent QA?",
        "content": [
          "**O Agent QA é uma estrutura de testes que controla um navegador ou celular a partir de um objetivo escrito.** Guarda as evidências de cada execução, e sua memória, chamada memidex, registra lições que você pode corrigir com comentários.",
          "O projeto é fornecido por [Pranshu Chittora](https://github.com/pranshuchittora), cujo perfil indica Bengaluru, na Índia, e publicado sob a organização vostride."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O Agent QA é instalado com npm na pasta que vai guardar seus testes.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`npm install -D agent-qa` e depois `npx agent-qa init`"
          },
          {
            "Item": "Requisito",
            "Detalhes": "Node.js 24 ou mais recente"
          },
          {
            "Item": "Site",
            "Detalhes": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "Item": "Licença",
            "Detalhes": "FSL-1.1-ALv2 segundo o README, veja a nota acima"
          }
        ],
        "note": "Segundo o guia inicial, o Docker só é necessário para testes com hooks."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da documentação do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Testes em texto comum:** descreva o percurso e as verificações em vez de escrever seletores.",
          "**Memória do projeto:** fatos e procedimentos salvos, rastreáveis até os passos que os usaram.",
          "**Evidências:** passos e capturas de cada execução.",
          "**Integrações:** servidor MCP e skills para agentes de código.",
          "**Imagem ou texto:** o guia recomenda um modelo que aceite imagens; um modo só texto lê a árvore de acessibilidade."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Seus testes e arquivos de memória ficam no seu projeto.** O painel e o servidor MCP HTTP escutam apenas em 127.0.0.1 e não usam tokens.",
          "A documentação diz que a ferramenta não detecta injeção de prompt, então teste conteúdo hostil em um ambiente isolado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Essa é a descrição do próprio projeto. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Browser Use](/pt/power-local-llm/browser-use-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis + planos pagos / MIT",
            "Principal diferença": "Biblioteca de agentes para controlar o navegador, não uma estrutura de testes"
          },
          {
            "Aplicativo": "[Skyvern](/pt/power-local-llm/skyvern-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis + planos pagos / AGPL-3.0",
            "Principal diferença": "Serviço e biblioteca de automação de navegador"
          },
          {
            "Aplicativo": "[OpenAdapt](/pt/power-local-llm/openadapt-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis + planos pagos / MIT",
            "Principal diferença": "Grava fluxos no computador e os repete com modelos"
          }
        ],
        "note": "Escolha pelo que você quer automatizar. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de conta paga?",
            "a": "Não com seu próprio servidor local. Caso contrário, entre com uma assinatura ou adicione a chave de API de um provedor de modelos."
          },
          {
            "q": "Meu agente de código pode usá-lo?",
            "a": "Sim, o projeto oferece um servidor MCP e skills para isso."
          },
          {
            "q": "Funciona com app de celular?",
            "a": "Android e iOS aparecem como alvos; o guia de testes móveis explica a preparação dos aparelhos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Agent QA combina com equipes que querem escrever testes de ponta a ponta como frases normais e revisar a memória. Desligue os relatórios se isso importar e experimente primeiro em um ambiente de testes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/vostride/agent-qa), consultado em 2 de janeiro de 2027.",
          "[Versão 0.3.16](https://github.com/vostride/agent-qa/releases), consultado em 2 de janeiro de 2027.",
          "[Documentação (models)](https://vostride.com/docs/agent-qa/configuration/models), consultado em 2 de janeiro de 2027.",
          "[Documentação (safety)](https://vostride.com/docs/agent-qa/safety), consultado em 2 de janeiro de 2027.",
          "[Documentação (quickstart)](https://vostride.com/docs/agent-qa/quickstart), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Browser Use](/pt/power-local-llm/browser-use-review): controle do navegador para agentes.",
          "[Análise do Skyvern](/pt/power-local-llm/skyvern-review): fluxos no navegador.",
          "[Análise do OpenAdapt](/pt/power-local-llm/openadapt-review): automação de processos no computador.",
          "[Ferramentas de código com IA local comparadas](/pt/power-local-llm/local-llm-code-development-compared): a tabela da categoria.",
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-ja.webp",
    "title": "Agent QAレビュー：実行のたびに学ぶ自然言語のアプリテスト",
    "seoTitle": "Agent QAレビュー：記憶する自然言語テスト",
    "intro": "Agent QAはvostrideのテストエージェントです。利用者の操作手順を普通の言葉で書くと、Web・Android・iOSで確かめ、記録を残します。最新版は2026年12月28日付の[0.3.16](https://github.com/vostride/agent-qa/releases)です。本記事は[リポジトリ](https://github.com/vostride/agent-qa)と[ドキュメント](https://vostride.com/docs/agent-qa)を2027年1月2日に確認してまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Agent QAは、操作手順を普通の言葉で書いてWeb・Android・iOSを検証できるテストエージェント。プロジェクト記憶と互換APIによるローカルモデルに対応します。",
    "twitterDescription": "Agent QA：Web・Android・iOSを自然言語でテストし、学んだことをリポジトリのファイルに残します。",
    "audience": "普通の言葉でE2Eテストを書きたい開発者とテストチーム向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA レビュー",
    "targetKeywords": [
      "Agent QA レビュー",
      "agent-qa",
      "AIテストエージェント",
      "自然言語テスト",
      "ローカルモデル QA",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QAは、普通の言葉で書いた操作手順をWeb・Android・iOSのテストに変えます。** **学んだ内容はリポジトリ内のファイルとして残り、読んで直せます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルで動きますか？",
        "answer": "ドキュメントによれば可能です。OpenAI互換またはAnthropic互換のプロバイダーを、LM StudioやOllamaなどのローカルサーバーに向ければ、キーは不要です。",
        "bullets": [
          "コマンドライン、ローカルのダッシュボード、MCP経由のコーディングエージェントから利用。",
          "対象はWeb・Android・iOS。",
          "ソースは公開。下のライセンス注記をご確認ください。",
          "Node.js 24以上が必要。"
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
        "label": "Agent QAを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Agent QAとは",
        "anchor": "what-is-agent-qa"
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
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "Agent QAは、普通の言葉のテストを実行し、見た内容を記録するコマンドラインのテストエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "利用者がする操作を書くと、エージェントがAIモデルで実行し、合否をスクリーンショットと手順付きで返します。"
          }
        ],
        "items": [
          "保守状況：0.3.16は2026年12月28日付で、停滞プロジェクトの警告は不要です。",
          "記憶：事実と有効だった手順を、確認できるファイルに保存。",
          "モデル：クラウドのアカウント、APIキー、互換のローカルサーバー。",
          "段階：活発に開発中の新しいプロジェクトです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリとドキュメントを2027年1月2日に確認した内容です。インストールも実行もしておらず、公開されているベンチマークは評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Agent QAを導入する前に",
        "content": "**実際のシステムに向ける前に、何が外部に出るか、何が許されるかを確認してください。**",
        "items": [
          "リリース版ではレポート送信が初期状態で有効です。匿名の利用イベントはPostHog、エラーレポートはSentryに送られ、後者にはファイルパスやログ行、手順の文章が含まれ得ます。設定ファイルの`analytics.privacy: true`で両方を止められます。",
          "クラウドモデルを使うと、スクリーンショットとページ内容がその事業者に送られます。ローカルサーバーなら手元に留まります。",
          "確認ダイアログはありません。すべてのコマンドとツール呼び出しはすぐ実行され、環境ラベルは何も遮断しません。",
          "伏せ字になるのはシークレットファイルの値だけで、Cookieや保存ログインはそのままです。",
          "ライセンス表記が一致していません。READMEはFSL-1.1-ALv2（ソース公開型）ですが、2026年12月28日にApache 2.0本文のファイルが追加されました。利用前にどちらが適用されるか確認してください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "Agent QAとは",
        "content": [
          "**Agent QAは、書かれた目標に沿ってブラウザやスマートフォンを操作するテスト基盤です。** 各実行の証跡を保存し、memidexという記憶機能が得た知見を蓄え、フィードバックで修正できます。",
          "提供者は[Pranshu Chittora](https://github.com/pranshuchittora)氏で、プロフィールにはインドのベンガルールとあります。vostride組織として公開されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**テストを置くフォルダーでnpmを使ってインストールします。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`npm install -D agent-qa`のあと`npx agent-qa init`"
          },
          {
            "項目": "必要環境",
            "内容": "Node.js 24以上"
          },
          {
            "項目": "公式サイト",
            "内容": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "項目": "ソースコード",
            "内容": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "項目": "ライセンス",
            "内容": "READMEではFSL-1.1-ALv2（上の注記を参照）"
          }
        ],
        "note": "クイックスタートによると、Dockerが要るのはフックを使うテストだけです。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はプロジェクトのドキュメントに基づく機能で、本記事では検証していません。**",
        "items": [
          "**自然言語テスト：** セレクターを書かず、手順と確認内容を記述します。",
          "**プロジェクト記憶：** 事実と手順を保存し、どの手順で使われたか追えます。",
          "**証跡：** 実行ごとの手順とスクリーンショットを記録。",
          "**連携：** コーディングエージェント向けのMCPサーバーとスキル。",
          "**画像かテキストか：** ガイドは画像入力対応モデルを勧めており、テキストのみのモードはアクセシビリティツリーを読みます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**テストと記憶ファイルはプロジェクト内に置かれます。** ダッシュボードとMCPのHTTPサーバーは127.0.0.1のみで待ち受け、トークンは使いません。",
          "ドキュメントはプロンプトインジェクションを検出しないとしているため、悪意ある内容は隔離環境で試してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト自身の説明です。PromptQuorumは通信の解析もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料＋有料プラン / MIT",
            "主な違い": "ブラウザ操作のエージェントライブラリで、テスト基盤ではない"
          },
          {
            "アプリ": "[Skyvern](/ja/power-local-llm/skyvern-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料＋有料プラン / AGPL-3.0",
            "主な違い": "ブラウザ自動化のサービス兼ライブラリ"
          },
          {
            "アプリ": "[OpenAdapt](/ja/power-local-llm/openadapt-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料＋有料プラン / MIT",
            "主な違い": "デスクトップ作業を記録し、モデルで再現する"
          }
        ],
        "note": "自動化したい対象で選んでください。これらは相互に比較検証していません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "有料アカウントは必要ですか？",
            "a": "自分のローカルサーバーを使うなら不要です。それ以外はサブスクリプションでサインインするか、モデル事業者のAPIキーを登録します。"
          },
          {
            "q": "コーディングエージェントから使えますか？",
            "a": "はい。そのためのMCPサーバーとスキルが用意されています。"
          },
          {
            "q": "スマートフォンアプリにも使えますか？",
            "a": "AndroidとiOSが対象に挙げられています。端末の準備はモバイルテストのガイドを参照してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Agent QAは、E2Eテストを普通の文章で書き、記憶の中身も確認したいチームに向いています。必要ならレポート送信を止め、まずテスト環境で試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/vostride/agent-qa)（2027年1月2日確認）",
          "[リリース 0.3.16](https://github.com/vostride/agent-qa/releases)（2027年1月2日確認）",
          "[ドキュメント (models)](https://vostride.com/docs/agent-qa/configuration/models)（2027年1月2日確認）",
          "[ドキュメント (safety)](https://vostride.com/docs/agent-qa/safety)（2027年1月2日確認）",
          "[ドキュメント (quickstart)](https://vostride.com/docs/agent-qa/quickstart)（2027年1月2日確認）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Browser Useレビュー](/ja/power-local-llm/browser-use-review)：エージェント向けのブラウザ操作。",
          "[Skyvernレビュー](/ja/power-local-llm/skyvern-review)：ブラウザのワークフロー。",
          "[OpenAdaptレビュー](/ja/power-local-llm/openadapt-review)：デスクトップ作業の自動化。",
          "[ローカルAIの開発ツール比較](/ja/power-local-llm/local-llm-code-development-compared)：分野別の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全掲載リスト。"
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-zh.webp",
    "title": "Agent QA 评测：用大白话写应用测试，每次运行都能积累经验",
    "seoTitle": "Agent QA 评测：有记忆的自然语言测试工具",
    "intro": "Agent QA 是 vostride 推出的测试智能体：用平常的话描述用户操作流程，它就在网页、Android 或 iOS 上执行并保留证据。最新版本是 2026 年 12 月 28 日发布的 [0.3.16](https://github.com/vostride/agent-qa/releases)。本文依据其[代码仓库](https://github.com/vostride/agent-qa)和[官方文档](https://vostride.com/docs/agent-qa)撰写，查阅日期为 2027 年 1 月 2 日；PromptQuorum 未安装也未测试该工具。",
    "metaDescription": "Agent QA 用平常语言描述操作流程，即可在网页、Android 和 iOS 上测试；项目记忆以文件保存，并可通过兼容接口接入本地模型。",
    "twitterDescription": "Agent QA：用自然语言测试网页、Android 和 iOS，经验以文件形式留在代码仓库。",
    "audience": "希望用日常语言编写端到端测试的开发者和测试团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA 评测",
    "targetKeywords": [
      "Agent QA 评测",
      "agent-qa",
      "AI 测试智能体",
      "自然语言测试",
      "本地模型 QA",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA 把用平常话写的用户操作流程变成网页、Android 或 iOS 测试。** **它学到的内容以文件形式留在你的仓库里，可读可改。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Agent QA 能用本地模型吗？",
        "answer": "按其文档，可以：把 OpenAI 兼容或 Anthropic 兼容的提供方指向 LM Studio、Ollama 等本地服务器即可，无需密钥。",
        "bullets": [
          "可通过命令行、本地仪表盘或经 MCP 的编程智能体使用。",
          "测试目标为网页、Android 和 iOS。",
          "源码公开；许可证情况见下文。",
          "需要 Node.js 24 或更高版本。"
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
        "label": "安装 Agent QA 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Agent QA 是什么？",
        "anchor": "what-is-agent-qa"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "Agent QA 是一个命令行测试智能体，执行用日常语言写的测试并记录所见。"
          },
          {
            "type": "plain-terms",
            "text": "写下用户会做什么，智能体借助 AI 模型走一遍，给出通过或失败结果以及截图和步骤。"
          }
        ],
        "items": [
          "维护情况：0.3.16 发布于 2026 年 12 月 28 日，无需提示项目停滞。",
          "记忆：事实和有效做法保存为可审阅的文件。",
          "模型：云端账号、API 密钥或兼容的本地服务器。",
          "阶段：一个正在积极开发中的早期项目。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 2 日查阅的仓库和文档。未安装、未运行任何内容，官方公布的基准成绩不在评估范围内。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Agent QA 之前",
        "content": "**在指向真实系统之前，先确认哪些数据会离开本机、智能体能做什么。**",
        "items": [
          "发布版默认开启上报：匿名使用事件发送到 PostHog，错误报告发送到 Sentry，后者可能包含文件路径、日志行和步骤文字。在配置文件中设置 `analytics.privacy: true` 可同时关闭。",
          "使用云端模型时，截图和页面内容会发给该服务商；用本地服务器则留在你这边。",
          "没有确认提示：每条命令和工具调用立即生效，环境标签不会拦截任何操作。",
          "只有密钥文件中的值会被遮盖，Cookie 和已保存的登录信息保持原样。",
          "许可证文件不一致：README 写的是 FSL-1.1-ALv2（源码可见），2026 年 12 月 28 日又新增了一个 Apache 2.0 正文文件。依赖它之前请先确认适用哪一个。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "Agent QA 是什么？",
        "content": [
          "**Agent QA 是一套按书面目标操控浏览器或手机的测试框架。** 每次运行保留证据，名为 memidex 的记忆功能保存经验，可通过反馈纠正。",
          "项目由 [Pranshu Chittora](https://github.com/pranshuchittora) 提供，其个人主页标注印度班加罗尔，以 vostride 组织名义发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**在存放测试的文件夹中用 npm 安装。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`npm install -D agent-qa`，然后 `npx agent-qa init`"
          },
          {
            "项目": "环境要求",
            "说明": "Node.js 24 或更高"
          },
          {
            "项目": "官网",
            "说明": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "项目": "源码",
            "说明": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "项目": "许可证",
            "说明": "README 标注 FSL-1.1-ALv2，见上文说明"
          }
        ],
        "note": "快速入门称，只有使用钩子的测试才需要 Docker。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自项目文档，本文未做测试。**",
        "items": [
          "**自然语言测试：** 描述流程和检查点，不必写选择器。",
          "**项目记忆：** 保存事实和做法，可追溯到用过它们的步骤。",
          "**证据：** 每次运行记录步骤和截图。",
          "**集成：** 面向编程智能体的 MCP 服务器和技能。",
          "**图像或文本：** 指南建议使用能读图的模型；纯文本模式读取无障碍树。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**测试和记忆文件都放在你的项目里。** 仪表盘和 MCP HTTP 服务器只监听 127.0.0.1，不使用令牌。",
          "文档指出该工具不检测提示词注入，请在隔离环境中测试恶意内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目自身的说明。PromptQuorum 未抓包检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费加付费方案 / MIT",
            "主要区别": "供智能体操控浏览器的库，并非测试框架"
          },
          {
            "应用": "[Skyvern](/zh/power-local-llm/skyvern-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费加付费方案 / AGPL-3.0",
            "主要区别": "浏览器自动化服务与开发库"
          },
          {
            "应用": "[OpenAdapt](/zh/power-local-llm/openadapt-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费加付费方案 / MIT",
            "主要区别": "录制桌面流程并由模型复现"
          }
        ],
        "note": "按你要自动化的对象选择。这些工具之间未做对比实测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要付费账号吗？",
            "a": "使用自己的本地服务器则不需要。否则需用订阅账号登录，或添加模型服务商的 API 密钥。"
          },
          {
            "q": "我的编程智能体能调用它吗？",
            "a": "可以，项目为此提供 MCP 服务器和技能。"
          },
          {
            "q": "能测手机应用吗？",
            "a": "Android 和 iOS 在目标之列，设备准备方法见移动测试指南。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Agent QA 适合想用普通句子写端到端测试、并能查看记忆内容的团队。如有需要请关闭上报，并先在测试环境试用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/vostride/agent-qa)，2027年1月2日查阅。",
          "[版本 0.3.16](https://github.com/vostride/agent-qa/releases)，2027年1月2日查阅。",
          "[文档 (models)](https://vostride.com/docs/agent-qa/configuration/models)，2027年1月2日查阅。",
          "[文档 (safety)](https://vostride.com/docs/agent-qa/safety)，2027年1月2日查阅。",
          "[文档 (quickstart)](https://vostride.com/docs/agent-qa/quickstart)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Browser Use 评测](/zh/power-local-llm/browser-use-review)：智能体的浏览器操控。",
          "[Skyvern 评测](/zh/power-local-llm/skyvern-review)：浏览器工作流。",
          "[OpenAdapt 评测](/zh/power-local-llm/openadapt-review)：桌面流程自动化。",
          "[本地 AI 编码与开发工具对比](/zh/power-local-llm/local-llm-code-development-compared)：分类对比表。",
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
    "theme": "Coding Assistants",
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-ar.webp",
    "title": "مراجعة Agent QA: اختبارات تطبيقات بلغة بسيطة تتعلّم من كل تشغيل",
    "seoTitle": "مراجعة Agent QA: اختبارات ويب بلغة بسيطة مع ذاكرة",
    "intro": "Agent QA وكيل اختبار من vostride: تصف مسار المستخدم بكلمات عادية فيختبره على الويب أو Android أو iOS ويحتفظ بالأدلة. أحدث إصدار هو [0.3.16](https://github.com/vostride/agent-qa/releases) بتاريخ 28 ديسمبر 2026. تعتمد هذه المراجعة على [المستودع](https://github.com/vostride/agent-qa) و[التوثيق](https://vostride.com/docs/agent-qa) كما قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum الأداة ولم يختبرها.",
    "metaDescription": "مراجعة Agent QA: صف مسار المستخدم بكلمات عادية واختبره على الويب وAndroid وiOS، مع ذاكرة للمشروع ونماذج محلية عبر واجهة متوافقة.",
    "twitterDescription": "Agent QA: اختبارات بلغة عادية للويب وAndroid وiOS تحفظ ما تتعلمه ملفاتٍ في مستودعك.",
    "audience": "المطورون وفرق الاختبار الذين يريدون كتابة اختبارات شاملة بلغة عادية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Agent QA",
    "targetKeywords": [
      "مراجعة Agent QA",
      "agent-qa",
      "وكيل اختبار بالذكاء الاصطناعي",
      "اختبار باللغة الطبيعية",
      "اختبار بنموذج محلي",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**يحوّل Agent QA وصف مسار المستخدم بلغة عادية إلى اختبار على الويب أو Android أو iOS.** **وما يتعلّمه يبقى ملفاتٍ في مستودعك يمكنك قراءتها وتصحيحها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Agent QA مع نموذج محلي؟",
        "answer": "نعم بحسب توثيقه: يُوجَّه المزوّد المتوافق مع OpenAI أو Anthropic إلى خادم محلي مثل LM Studio أو Ollama دون مفتاح.",
        "bullets": [
          "يُستخدم من سطر الأوامر أو لوحة محلية أو وكيل البرمجة عبر MCP.",
          "الأهداف: الويب وAndroid وiOS.",
          "الشيفرة منشورة؛ انظر ملاحظة الترخيص أدناه.",
          "يتطلب Node.js 24 أو أحدث."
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
        "label": "قبل تثبيت Agent QA",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Agent QA؟",
        "anchor": "what-is-agent-qa"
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
        "label": "مسار البيانات والخصوصية",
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
            "text": "Agent QA وكيل اختبار في سطر الأوامر ينفّذ اختبارات مكتوبة بلغة عادية ويسجّل ما رآه."
          },
          {
            "type": "plain-terms",
            "text": "تكتب ما يفعله المستخدم، فينفّذه الوكيل بنموذج ذكاء اصطناعي ويعطيك نجاحًا أو إخفاقًا مع لقطات الشاشة والخطوات."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.3.16 مؤرَّخ في 28 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "الذاكرة: تُحفظ الحقائق والإجراءات في ملفات قابلة للمراجعة.",
          "النماذج: حسابات سحابية أو مفاتيح API أو خادم محلي متوافق.",
          "المرحلة: مشروع في بدايته قيد التطوير النشط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والتوثيق كما قُرئا في 2 يناير 2027. لم يُثبَّت أو يُشغَّل شيء، ولا تُقيَّم هنا نتائج المعايير المنشورة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Agent QA",
        "content": "**تحقّق مما يغادر جهازك ومما يُسمح للوكيل بفعله قبل توجيهه إلى أنظمة حقيقية.**",
        "items": [
          "الإبلاغ مفعّل افتراضيًا في الإصدارات المنشورة: تُرسل أحداث استخدام مجهولة إلى PostHog وتقارير الأخطاء إلى Sentry، وقد تحمل التقارير مسارات ملفات وأسطر سجل ونص الخطوات. الإعداد `analytics.privacy: true` في ملف التهيئة يوقف الاثنين.",
          "مع نموذج سحابي تذهب لقطات الشاشة ومحتوى الصفحات إلى ذلك المزوّد؛ أما الخادم المحلي فيبقيها لديك.",
          "لا توجد طلبات موافقة: كل أمر واستدعاء أداة ينفَّذ فورًا، وتسمية البيئة لا تمنع شيئًا.",
          "تُحجب قيم ملف الأسرار فقط؛ أما ملفات الارتباط وبيانات الدخول المحفوظة فتبقى كما هي.",
          "ملفات الترخيص غير متطابقة: يذكر README رخصة FSL-1.1-ALv2 (شيفرة متاحة للاطلاع)، وأُضيف في 28 ديسمبر 2026 ملف بنص Apache 2.0. تأكّد أيّهما يسري قبل الاعتماد عليه."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "ما هو Agent QA؟",
        "content": [
          "**Agent QA منظومة اختبار تقود متصفحًا أو هاتفًا انطلاقًا من هدف مكتوب.** تحتفظ بأدلة كل تشغيل، وتخزّن ذاكرتها المسماة memidex دروسًا يمكنك تصحيحها بملاحظاتك.",
          "يقدّم المشروع [Pranshu Chittora](https://github.com/pranshuchittora) الذي يذكر ملفه مدينة بنغالورو في الهند، ويُنشر باسم منظمة vostride."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يُثبَّت Agent QA عبر npm في المجلد الذي سيحوي اختباراتك.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`npm install -D agent-qa` ثم `npx agent-qa init`"
          },
          {
            "البند": "المتطلبات",
            "التفاصيل": "Node.js 24 أو أحدث"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "البند": "الترخيص",
            "التفاصيل": "FSL-1.1-ALv2 بحسب README، انظر الملاحظة أعلاه"
          }
        ],
        "note": "بحسب دليل البدء، لا يلزم Docker إلا للاختبارات التي تستخدم الخطافات (hooks)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من توثيق المشروع، ولم تُختبر هنا.**",
        "items": [
          "**اختبارات بلغة عادية:** تصف المسار والتحققات بدل كتابة المحددات.",
          "**ذاكرة المشروع:** حقائق وإجراءات محفوظة يمكن تتبعها إلى الخطوات التي استخدمتها.",
          "**الأدلة:** خطوات ولقطات مسجَّلة لكل تشغيل.",
          "**التكامل:** خادم MCP ومهارات لوكلاء البرمجة.",
          "**صورة أو نص:** ينصح الدليل بنموذج يقبل الصور، ويقرأ وضع النص فقط شجرة إمكانية الوصول."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تبقى اختباراتك وملفات الذاكرة في مشروعك.** تستمع اللوحة وخادم MCP عبر HTTP على 127.0.0.1 فقط ولا يستخدمان رموزًا.",
          "يذكر التوثيق أن الأداة لا تكشف حقن التعليمات، فاختبر المحتوى العدائي في بيئة معزولة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المشروع نفسه. لم يفحص PromptQuorum حركة الشبكة ولم يدقّق الشيفرة."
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
            "التطبيق": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "مكتبة وكلاء لقيادة المتصفح وليست منظومة اختبار"
          },
          {
            "التطبيق": "[Skyvern](/ar/power-local-llm/skyvern-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / AGPL-3.0",
            "الفرق الأساسي": "خدمة ومكتبة لأتمتة المتصفح"
          },
          {
            "التطبيق": "[OpenAdapt](/ar/power-local-llm/openadapt-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "تسجّل مهام سطح المكتب وتعيد تنفيذها بالنماذج"
          }
        ],
        "note": "اختر بحسب ما تريد أتمتته. لم تُختبر هذه الأدوات بعضها مقابل بعض."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى حساب مدفوع؟",
            "a": "لا مع خادمك المحلي. وإلا تسجّل الدخول باشتراك أو تضيف مفتاح API من مزوّد نماذج."
          },
          {
            "q": "هل يستطيع وكيل البرمجة استخدامه؟",
            "a": "نعم، يقدّم المشروع لذلك خادم MCP ومهارات."
          },
          {
            "q": "هل يعمل مع تطبيقات الهاتف؟",
            "a": "يُذكر Android وiOS ضمن الأهداف، ويشرح دليل اختبار الهاتف تجهيز الأجهزة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Agent QA الفرق التي تريد كتابة اختبارات شاملة بجمل عادية مع ذاكرة يمكن الاطلاع عليها. أوقف الإبلاغ إن كان ذلك يهمك، وجرّبه أولًا في بيئة اختبار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/vostride/agent-qa)، اطُّلع عليه في 2 يناير 2027.",
          "[الإصدار 0.3.16](https://github.com/vostride/agent-qa/releases)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (models)](https://vostride.com/docs/agent-qa/configuration/models)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (safety)](https://vostride.com/docs/agent-qa/safety)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (quickstart)](https://vostride.com/docs/agent-qa/quickstart)، اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Browser Use](/ar/power-local-llm/browser-use-review): التحكم في المتصفح للوكلاء.",
          "[مراجعة Skyvern](/ar/power-local-llm/skyvern-review): سير العمل في المتصفح.",
          "[مراجعة OpenAdapt](/ar/power-local-llm/openadapt-review): أتمتة مهام سطح المكتب.",
          "[مقارنة أدوات البرمجة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared): جدول مقارنة الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "originalSource": "https://vostride.com/agent-qa",
    "nugget": {
      "angle": "a QA agent that stores what it learns as reviewable files in your repository",
      "fact": "agent-qa runs plain-language user journeys on web, Android or iOS and keeps facts and working procedures as reviewable files in the repository.",
      "sourceUrl": "https://github.com/vostride/agent-qa",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/agent-qa-review-hero-ko.webp",
    "title": "Agent QA 리뷰: 실행할 때마다 배우는 일상 언어 앱 테스트",
    "seoTitle": "Agent QA 리뷰: 기억하는 일상 언어 앱 테스트 도구",
    "intro": "Agent QA는 vostride의 테스트 에이전트입니다. 사용자의 이용 흐름을 평범한 말로 적으면 웹, Android, iOS에서 검사하고 증거를 남깁니다. 최신 버전은 2026년 12월 28일의 [0.3.16](https://github.com/vostride/agent-qa/releases)입니다. 이 글은 [저장소](https://github.com/vostride/agent-qa)와 [문서](https://vostride.com/docs/agent-qa)를 2027년 1월 2일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Agent QA 리뷰: 이용 흐름을 평범한 말로 적어 웹·Android·iOS에서 테스트하고, 프로젝트 기억과 호환 API를 통한 로컬 모델을 지원합니다.",
    "twitterDescription": "Agent QA: 웹·Android·iOS를 일상 언어로 테스트하고 배운 내용을 저장소 파일로 남깁니다.",
    "audience": "일상 언어로 E2E 테스트를 작성하려는 개발자와 테스트 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Agent QA 리뷰",
    "targetKeywords": [
      "Agent QA 리뷰",
      "agent-qa",
      "AI 테스트 에이전트",
      "자연어 테스트",
      "로컬 모델 QA",
      "vostride agent-qa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Node.js 24"
    ],
    "leadAnswerBlock": "**Agent QA는 평범한 말로 적은 이용 흐름을 웹, Android, iOS 테스트로 바꿉니다.** **배운 내용은 저장소 파일로 남아 읽고 고칠 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Agent QA는 로컬 모델로 실행할 수 있습니까?",
        "answer": "문서에 따르면 가능합니다. OpenAI 호환 또는 Anthropic 호환 제공자를 LM Studio나 Ollama 같은 로컬 서버로 지정하면 키가 필요 없습니다.",
        "bullets": [
          "명령줄, 로컬 대시보드, MCP를 통한 코딩 에이전트로 사용합니다.",
          "대상은 웹, Android, iOS입니다.",
          "소스는 공개되어 있으며, 아래 라이선스 설명을 확인하십시오.",
          "Node.js 24 이상이 필요합니다."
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
        "label": "Agent QA 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Agent QA란?",
        "anchor": "what-is-agent-qa"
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
            "text": "Agent QA는 일상 언어 테스트를 실행하고 본 내용을 기록하는 명령줄 테스트 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "사용자가 할 일을 적으면 에이전트가 AI 모델로 따라 해 보고, 스크린샷과 단계가 담긴 합격·불합격 결과를 줍니다."
          }
        ],
        "items": [
          "유지 관리: 0.3.16은 2026년 12월 28일 자이므로 방치 프로젝트 경고는 필요 없습니다.",
          "기억: 사실과 작업 절차를 검토 가능한 파일로 저장합니다.",
          "모델: 클라우드 계정, API 키 또는 호환 로컬 서버.",
          "단계: 활발히 개발 중인 초기 프로젝트입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소와 문서를 바탕으로 합니다. 설치하거나 실행하지 않았고, 공개된 벤치마크는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Agent QA 설치 전에 확인할 점",
        "content": "**실제 시스템에 연결하기 전에 무엇이 컴퓨터 밖으로 나가고 에이전트가 무엇을 할 수 있는지 확인하십시오.**",
        "items": [
          "배포 버전에서는 보고 기능이 기본으로 켜져 있습니다. 익명 사용 이벤트는 PostHog로, 오류 보고는 Sentry로 전송되며, 오류 보고에는 파일 경로, 로그 줄, 단계 문구가 담길 수 있습니다. 설정 파일의 `analytics.privacy: true`로 둘 다 끌 수 있습니다.",
          "클라우드 모델을 쓰면 스크린샷과 페이지 내용이 해당 업체로 전송됩니다. 로컬 서버를 쓰면 사용자 측에 남습니다.",
          "승인 확인 창이 없습니다. 모든 명령과 도구 호출이 바로 실행되며 환경 라벨은 아무것도 막지 않습니다.",
          "비밀값 파일의 값만 가려지고, 쿠키와 저장된 로그인은 그대로 남습니다.",
          "라이선스 파일이 서로 다릅니다. README는 FSL-1.1-ALv2(소스 공개형)라고 하고, 2026년 12월 28일에는 Apache 2.0 전문 파일이 추가됐습니다. 의존하기 전에 어느 것이 적용되는지 확인하십시오."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-agent-qa",
        "title": "Agent QA란?",
        "content": [
          "**Agent QA는 글로 적은 목표에 따라 브라우저나 휴대폰을 조작하는 테스트 도구입니다.** 실행마다 증거를 보관하고, memidex라는 기억 기능이 교훈을 저장하며 피드백으로 바로잡을 수 있습니다.",
          "제공자는 [Pranshu Chittora](https://github.com/pranshuchittora)이며 프로필에 인도 벵갈루루가 적혀 있고, vostride 조직 이름으로 공개됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**테스트를 둘 폴더에서 npm으로 설치합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`npm install -D agent-qa` 후 `npx agent-qa init`"
          },
          {
            "항목": "요구 사항",
            "내용": "Node.js 24 이상"
          },
          {
            "항목": "웹사이트",
            "내용": "[vostride.com/agent-qa](https://vostride.com/agent-qa)"
          },
          {
            "항목": "소스 코드",
            "내용": "[vostride/agent-qa](https://github.com/vostride/agent-qa)"
          },
          {
            "항목": "라이선스",
            "내용": "README 기준 FSL-1.1-ALv2, 위 설명 참고"
          }
        ],
        "note": "빠른 시작 안내에 따르면 Docker는 훅을 쓰는 테스트에만 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**다음 기능은 프로젝트 문서에 근거하며, 여기서 시험하지 않았습니다.**",
        "items": [
          "**일상 언어 테스트:** 셀렉터 대신 흐름과 확인 항목을 적습니다.",
          "**프로젝트 기억:** 저장된 사실과 절차를 사용한 단계까지 추적할 수 있습니다.",
          "**증거:** 실행마다 단계와 스크린샷을 기록합니다.",
          "**연동:** 코딩 에이전트용 MCP 서버와 스킬.",
          "**이미지 또는 텍스트:** 안내서는 이미지를 받는 모델을 권하며, 텍스트 전용 모드는 접근성 트리를 읽습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**테스트와 기억 파일은 프로젝트 안에 있습니다.** 대시보드와 MCP HTTP 서버는 127.0.0.1에서만 수신하며 토큰을 쓰지 않습니다.",
          "문서에 따르면 이 도구는 프롬프트 인젝션을 탐지하지 않으므로, 악의적인 콘텐츠는 격리된 환경에서 시험하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 + 유료 요금제 / MIT",
            "핵심 차이": "브라우저를 조작하는 에이전트 라이브러리이며 테스트 도구는 아님"
          },
          {
            "앱": "[Skyvern](/ko/power-local-llm/skyvern-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 + 유료 요금제 / AGPL-3.0",
            "핵심 차이": "브라우저 자동화 서비스 겸 라이브러리"
          },
          {
            "앱": "[OpenAdapt](/ko/power-local-llm/openadapt-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 + 유료 요금제 / MIT",
            "핵심 차이": "데스크톱 작업을 기록해 모델로 재현"
          }
        ],
        "note": "자동화하려는 대상에 따라 고르십시오. 이 도구들을 서로 시험해 비교하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "유료 계정이 필요합니까?",
            "a": "자체 로컬 서버를 쓰면 필요 없습니다. 그 밖에는 구독으로 로그인하거나 모델 업체의 API 키를 등록합니다."
          },
          {
            "q": "코딩 에이전트에서 사용할 수 있습니까?",
            "a": "예. 이를 위한 MCP 서버와 스킬을 제공합니다."
          },
          {
            "q": "휴대폰 앱에도 쓸 수 있습니까?",
            "a": "Android와 iOS가 대상에 포함되며, 기기 준비 방법은 모바일 테스트 안내서에 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Agent QA는 E2E 테스트를 평범한 문장으로 쓰고 기억 내용을 확인하려는 팀에 어울립니다. 필요하면 보고 기능을 끄고 먼저 테스트 환경에서 써 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/vostride/agent-qa), 2027년 1월 2일 확인.",
          "[릴리스 0.3.16](https://github.com/vostride/agent-qa/releases), 2027년 1월 2일 확인.",
          "[문서 (models)](https://vostride.com/docs/agent-qa/configuration/models), 2027년 1월 2일 확인.",
          "[문서 (safety)](https://vostride.com/docs/agent-qa/safety), 2027년 1월 2일 확인.",
          "[문서 (quickstart)](https://vostride.com/docs/agent-qa/quickstart), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Browser Use 리뷰](/ko/power-local-llm/browser-use-review): 에이전트용 브라우저 제어.",
          "[Skyvern 리뷰](/ko/power-local-llm/skyvern-review): 브라우저 작업 흐름.",
          "[OpenAdapt 리뷰](/ko/power-local-llm/openadapt-review): 데스크톱 작업 자동화.",
          "[로컬 AI 코딩·개발 도구 비교](/ko/power-local-llm/local-llm-code-development-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
