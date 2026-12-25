// Headroom Review: context compression layer for AI agents (Headroom Labs)
// Slug: headroom-review. Companion to: repomix-review, total-agent-memory-review
// Sources (read 2026-12-25, no hands-on testing): GitHub README, docs.headroomlabs.ai (limitations, local-llm-prefill, llms-full), headroomlabs.ai terms/privacy, release v0.46.0 (2026-12-09).
// No prices published for the paid edition. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://docs.headroomlabs.ai/docs",
    "nugget": {
      "angle": "anonymous beacon on by default",
      "fact": "The open-source build sends an anonymous compression beacon by default; HEADROOM_BEACON=off, DO_NOT_TRACK=1 or HEADROOM_OFFLINE=1 turn it off.",
      "sourceUrl": "https://github.com/headroomlabs-ai/headroom",
      "readDate": "2026-12-25"
    },
    "title": "Headroom Review: Anonymous Beacon Is On by Default",
    "seoTitle": "Headroom Review: Anonymous Beacon Is On by Default",
    "intro": "Headroom is an Apache-2.0 tool from Headroom Labs that shortens tool output, logs and history before they reach a language model. Its maker says the compression runs on your machine.",
    "metaDescription": "Headroom review: local context compression for AI agents, with an anonymous usage beacon switched on by default. Check savings limits before installing.",
    "twitterDescription": "Headroom review: local context compression for AI agents, with an anonymous usage beacon switched on by default. Check savings limits before installing.",
    "audience": "Developers who run coding agents or their own LLM apps, including against local model servers, and want to know the limits first.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom review",
    "targetKeywords": [
      "headroom review",
      "headroom context compression",
      "headroom local llm",
      "headroom telemetry",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom is a proxy, library and MCP server that cuts the input tokens an AI agent sends.** **Before you install: an anonymous compression beacon is on by default and you have to switch it off yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Headroom work with a local model?",
        "answer": "Yes, according to the documentation: the proxy can forward to an OpenAI-compatible server such as vLLM, LM Studio or an Ollama endpoint. Fewer prompt tokens mean less prefill work, not a faster model.",
        "bullets": [
          "Version 0.46.0, released 9 December 2026.",
          "Runs on macOS, Windows and Linux, or in Docker.",
          "Code and short messages mostly pass through unchanged."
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
        "label": "Before You Install Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Headroom?",
        "anchor": "what-is-headroom"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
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
            "text": "Headroom compresses what an agent reads and keeps the originals locally so the model can fetch them again."
          },
          {
            "type": "plain-terms",
            "text": "It sits between your agent and the model, shrinks bulky JSON and logs, and hands back the full text if the model asks."
          }
        ],
        "items": [
          "Maintenance: version 0.46.0 was released on 9 December 2026 and the repository had commits after that, so no stale-project warning applies.",
          "Forms: Python and TypeScript library, proxy, agent wrapper and MCP server.",
          "Paid edition: Headroom Enterprise for teams, with no price on the pages read.",
          "Maker: Headroom Labs, Inc., a Delaware corporation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository, documentation and policies, read on 25 December 2026. PromptQuorum has not installed or tested Headroom, and the savings figures are the maker’s."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Headroom",
        "content": "**Set the telemetry switch and the upstream address before the first run.**",
        "items": [
          "Beacon: it reports compression ratios, counters, provider and model IDs, operating system and architecture, and never prompts, code or file paths, the [README](https://github.com/headroomlabs-ai/headroom) says. `HEADROOM_BEACON=off` stops it.",
          "Savings: the maker measured 21 to 57 percent fewer input tokens in four agent scenarios and says prose and dense text shrink very little.",
          "Limits: the [limitations page](https://docs.headroomlabs.ai/docs/limitations) says source code passes through and short chats gain little.",
          "Upstream: wrapped agents send OpenAI-style traffic to OpenAI unless you set another address with `--openai-api-url`, so a third-party key can end up at the wrong service.",
          "Alternative: [Repomix](/power-local-llm/repomix-review) if you want to pack a code base into one file and count tokens."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "What Is Headroom?",
        "content": [
          "**Headroom is a context compression layer: it works on the text going into the model, not on the model itself.** Separate compressors handle JSON, source code and prose, and the originals stay retrievable for a set time.",
          "It can also share memory across coding agents and learn from failed sessions by writing notes into agent instruction files."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**The command line tool ships in the Python package; the npm package is only a library.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Command line tool",
            "Details": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 or later)"
          },
          {
            "Option": "TypeScript library",
            "Details": "`npm install headroom-ai`, used together with the proxy"
          },
          {
            "Option": "Docker",
            "Details": "Image `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "Option": "Price",
            "Details": "Open-source part free under Apache-2.0"
          },
          {
            "Option": "Website",
            "Details": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "Option": "Documentation",
            "Details": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "A terminal is required. Intel Macs and older x86 processors have extra notes in the README."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and the documentation; none was run here.**"
        ],
        "items": [
          "**Proxy.** A local port that any OpenAI-compatible or Anthropic client can point to.",
          "**Wrap.** One command starts a coding agent such as Claude Code, Codex, Aider or OpenCode through the proxy.",
          "**MCP server.** Tools to compress, retrieve and show statistics.",
          "**Offline switch.** `HEADROOM_OFFLINE=1` stops connections Headroom starts itself; your requests still go to the model you set.",
          "**Output trimming.** An option that asks the model to answer more briefly; it is off by default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker says no prompt or file content is sent anywhere to be compressed.** Your requests go to whichever model provider you configure.",
          "Apart from the beacon, the proxy checks for updates once a day, and some features download a model from Hugging Face. The [privacy policy](https://headroomlabs.ai/privacy) covers the company’s websites and services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements; PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Repomix](/power-local-llm/repomix-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Packs a repository into one file with token counts"
          },
          {
            "Tool": "[total-agent-memory](/power-local-llm/total-agent-memory-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Local long-term memory for coding agents"
          }
        ],
        "note": "Neither tool was tested against Headroom."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is there a graphical app?",
            "a": "A dashboard runs with the proxy; the documentation describes a tray icon for Windows only."
          },
          {
            "q": "Can the model get the full text back?",
            "a": "Yes, originals are cached on your machine and a retrieval tool returns them while they are kept."
          },
          {
            "q": "How do I remove it from an agent?",
            "a": "The `headroom unwrap` command restores the earlier setup for the supported agents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Headroom suits people whose agents read large tool outputs and logs, on hosted or local models. It does little for short chats or pure code work. Turn the beacon off if you do not want to report, check where requests are sent, and measure savings on your own traffic."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — features, install, telemetry",
          "[Docs](https://docs.headroomlabs.ai/docs) — documentation",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — use with a local server",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — where compression does not help",
          "[Terms](https://headroomlabs.ai/terms) — company and telemetry terms",
          "[Privacy](https://headroomlabs.ai/privacy) — privacy and address",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — version 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Repomix](/power-local-llm/repomix-review) — pack code for a model.",
          "[total-agent-memory](/power-local-llm/total-agent-memory-review) — memory for coding agents.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Headroom Review: Anonymous Beacon Is On by Default",
      "description": "Headroom review: local context compression for AI agents, with an anonymous usage beacon switched on by default. Check savings limits before installing.",
      "url": "https://www.promptquorum.com/power-local-llm/headroom-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Headroom"
        },
        {
          "@type": "Thing",
          "name": "Context compression"
        },
        {
          "@type": "Thing",
          "name": "Local LLM proxy"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/headroom-review"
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
          "name": "Headroom Review",
          "item": "https://www.promptquorum.com/power-local-llm/headroom-review"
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
    "title": "Headroom im Test: Anonyme Nutzungsmeldung ist ab Werk an",
    "seoTitle": "Headroom im Test: Anonyme Nutzungsmeldung ist ab Werk an",
    "intro": "Headroom ist ein Tool von Headroom Labs unter Apache-2.0, das Werkzeugausgaben, Logs und Verlauf kürzt, bevor sie ein Sprachmodell erreichen. Laut Hersteller läuft die Kompression auf Ihrem Rechner.",
    "metaDescription": "Headroom geprüft: lokale Kontextkompression für KI-Agenten, mit anonymer Nutzungsmeldung ab Werk. Prüfen Sie die Spargrenzen vor der Installation.",
    "twitterDescription": "Headroom geprüft: lokale Kontextkompression für KI-Agenten, mit anonymer Nutzungsmeldung ab Werk. Prüfen Sie die Spargrenzen vor der Installation.",
    "audience": "Entwickler mit Coding-Agenten oder eigenen LLM-Anwendungen, auch gegen lokale Modellserver, die zuerst die Grenzen kennen wollen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom test",
    "targetKeywords": [
      "headroom test",
      "headroom kontext kompression",
      "headroom lokales llm",
      "headroom telemetrie",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom ist Proxy, Bibliothek und MCP-Server und verringert die Eingabe-Tokens eines KI-Agenten.** **Vor der Installation wichtig: Eine anonyme Kompressionsmeldung ist ab Werk aktiv und muss von Ihnen abgeschaltet werden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Headroom mit einem lokalen Modell?",
        "answer": "Laut Dokumentation ja: Der Proxy kann an einen OpenAI-kompatiblen Server wie vLLM, LM Studio oder einen Ollama-Endpunkt weiterleiten. Weniger Prompt-Tokens bedeuten weniger Prefill-Arbeit, kein schnelleres Modell.",
        "bullets": [
          "Version 0.46.0, veröffentlicht am 9. Dezember 2026.",
          "Läuft unter macOS, Windows und Linux oder in Docker.",
          "Code und kurze Nachrichten bleiben meist unverändert."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Headroom?",
        "anchor": "what-is-headroom"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Headroom komprimiert, was ein Agent liest, und behält die Originale lokal, damit das Modell sie erneut abrufen kann."
          },
          {
            "type": "plain-terms",
            "text": "Es sitzt zwischen Agent und Modell, schrumpft umfangreiches JSON und Logs und liefert den Volltext, wenn das Modell ihn anfordert."
          }
        ],
        "items": [
          "Pflege: Version 0.46.0 erschien am 9. Dezember 2026, danach gab es weitere Commits, daher keine Warnung vor einem verwaisten Projekt.",
          "Formen: Python- und TypeScript-Bibliothek, Proxy, Agenten-Wrapper und MCP-Server.",
          "Bezahlversion: Headroom Enterprise für Teams, auf den gelesenen Seiten ohne Preis.",
          "Hersteller: Headroom Labs, Inc., eine Gesellschaft nach Recht von Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Repository, Dokumentation und Richtlinien, gelesen am 25. Dezember 2026. PromptQuorum hat Headroom weder installiert noch getestet; die Sparwerte stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Headroom",
        "content": "**Setzen Sie vor dem ersten Start den Telemetrie-Schalter und die Zieladresse.**",
        "items": [
          "Meldung: Sie überträgt laut [README](https://github.com/headroomlabs-ai/headroom) Kompressionsraten, Zähler, Anbieter- und Modell-IDs, Betriebssystem und Architektur, nie Prompts, Code oder Dateipfade. `HEADROOM_BEACON=off` stoppt sie.",
          "Ersparnis: Der Hersteller maß in vier Agentenszenarien 21 bis 57 Prozent weniger Eingabe-Tokens; Fließtext und dichte Inhalte schrumpfen laut ihm kaum.",
          "Grenzen: Laut [Seite zu den Grenzen](https://docs.headroomlabs.ai/docs/limitations) wird Quellcode durchgereicht und kurze Chats profitieren wenig.",
          "Zieladresse: Gewrappte Agenten senden OpenAI-kompatiblen Verkehr an OpenAI, wenn Sie nichts anderes mit `--openai-api-url` setzen; ein fremder Schlüssel kann so beim falschen Dienst landen.",
          "Alternative: [Repomix](/de/power-local-llm/repomix-review), wenn Sie eine Codebasis in eine Datei packen und Tokens zählen wollen."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "Was ist Headroom?",
        "content": [
          "**Headroom ist eine Schicht zur Kontextkompression: Sie bearbeitet den Text, der ins Modell geht, nicht das Modell selbst.** Eigene Kompressoren verarbeiten JSON, Quellcode und Fließtext, die Originale bleiben für eine festgelegte Zeit abrufbar.",
          "Außerdem kann es Gedächtnis zwischen Coding-Agenten teilen und aus gescheiterten Sitzungen lernen, indem es Notizen in deren Anweisungsdateien schreibt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Das Kommandozeilenwerkzeug steckt im Python-Paket; das npm-Paket ist nur eine Bibliothek.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Kommandozeile",
            "Angaben": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (ab Python 3.11)"
          },
          {
            "Option": "TypeScript-Bibliothek",
            "Angaben": "`npm install headroom-ai`, zusammen mit dem Proxy"
          },
          {
            "Option": "Docker",
            "Angaben": "Image `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "Option": "Preis",
            "Angaben": "Quelloffener Teil kostenlos unter Apache-2.0"
          },
          {
            "Option": "Website",
            "Angaben": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "Option": "Dokumentation",
            "Angaben": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Angaben": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "Option": "Quellcode",
            "Angaben": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "Ein Terminal ist erforderlich. Für Intel-Macs und ältere x86-Prozessoren enthält das README Zusatzhinweise."
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Diese Angaben stammen aus README und Dokumentation; nichts davon wurde hier ausgeführt.**"
        ],
        "items": [
          "**Proxy.** Ein lokaler Port für jeden OpenAI-kompatiblen oder Anthropic-Client.",
          "**Wrap.** Ein Befehl startet Agenten wie Claude Code, Codex, Aider oder OpenCode über den Proxy.",
          "**MCP-Server.** Werkzeuge zum Komprimieren, Abrufen und für Statistiken.",
          "**Offline-Schalter.** `HEADROOM_OFFLINE=1` unterbindet Verbindungen, die Headroom selbst aufbaut; Ihre Anfragen gehen weiter an das gewählte Modell.",
          "**Ausgabekürzung.** Eine Option, die das Modell zu kürzeren Antworten anhält; ab Werk aus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller werden weder Prompts noch Dateiinhalte zur Kompression verschickt.** Ihre Anfragen gehen an den Modellanbieter, den Sie einstellen.",
          "Neben der Meldung prüft der Proxy einmal täglich auf Updates, und manche Funktionen laden ein Modell von Hugging Face. Die [Datenschutzerklärung](https://headroomlabs.ai/privacy) betrifft Websites und Dienste des Unternehmens."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers; PromptQuorum hat keinen Netzwerkverkehr untersucht."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[Repomix](/de/power-local-llm/repomix-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Packt ein Repository mit Token-Zählung in eine Datei"
          },
          {
            "Tool": "[total-agent-memory](/de/power-local-llm/total-agent-memory-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Lokales Langzeitgedächtnis für Coding-Agenten"
          }
        ],
        "note": "Keines der Tools wurde gegen Headroom getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Gibt es eine grafische App?",
            "a": "Mit dem Proxy läuft ein Dashboard; ein Tray-Symbol beschreibt die Dokumentation nur für Windows."
          },
          {
            "q": "Bekommt das Modell den Volltext zurück?",
            "a": "Ja, die Originale liegen auf Ihrem Rechner und ein Abrufwerkzeug liefert sie, solange sie gespeichert sind."
          },
          {
            "q": "Wie entferne ich es wieder aus einem Agenten?",
            "a": "Der Befehl `headroom unwrap` stellt bei unterstützten Agenten die frühere Einrichtung wieder her."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Headroom passt zu Agenten, die große Werkzeugausgaben und Logs lesen, ob mit gehostetem oder lokalem Modell. Für kurze Chats oder reine Codearbeit bringt es wenig. Schalten Sie die Meldung ab, wenn Sie nichts senden wollen, prüfen Sie das Ziel der Anfragen und messen Sie die Ersparnis am eigenen Verkehr."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — Funktionen, Installation, Telemetrie",
          "[Docs](https://docs.headroomlabs.ai/docs) — Dokumentation",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — Betrieb mit lokalem Server",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — wo Kompression nicht hilft",
          "[Terms](https://headroomlabs.ai/terms) — Firma und Telemetrie",
          "[Privacy](https://headroomlabs.ai/privacy) — Datenschutz und Anschrift",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — Version 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Repomix](/de/power-local-llm/repomix-review) — Code für ein Modell packen.",
          "[total-agent-memory](/de/power-local-llm/total-agent-memory-review) — Gedächtnis für Coding-Agenten.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    "title": "Headroom : une balise anonyme est activée par défaut",
    "seoTitle": "Headroom : une balise anonyme est activée par défaut",
    "intro": "Headroom est un outil de Headroom Labs sous Apache-2.0 qui raccourcit sorties d’outils, journaux et historique avant qu’ils n’atteignent un modèle. L’éditeur indique que la compression tourne sur votre machine.",
    "metaDescription": "Avis Headroom : compression de contexte en local pour agents IA, avec une balise anonyme activée par défaut. Vérifiez les limites avant d’installer.",
    "twitterDescription": "Avis Headroom : compression de contexte en local pour agents IA, avec une balise anonyme activée par défaut. Vérifiez les limites avant d’installer.",
    "audience": "Développeurs qui utilisent des agents de code ou leurs propres applications, y compris avec un serveur local, et veulent connaître les limites.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom avis",
    "targetKeywords": [
      "headroom avis",
      "headroom compression de contexte",
      "headroom llm local",
      "headroom télémétrie",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom est un proxy, une bibliothèque et un serveur MCP qui réduisent les jetons d’entrée d’un agent IA.** **À savoir avant d’installer : une balise anonyme de compression est active par défaut et c’est à vous de la couper.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Headroom fonctionne-t-il avec un modèle local ?",
        "answer": "Oui d’après la documentation : le proxy peut relayer vers un serveur compatible OpenAI comme vLLM, LM Studio ou un point d’accès Ollama. Moins de jetons signifie moins de prefill, pas un modèle plus rapide.",
        "bullets": [
          "Version 0.46.0, publiée le 9 décembre 2026.",
          "Fonctionne sous macOS, Windows et Linux, ou dans Docker.",
          "Le code et les messages courts passent presque inchangés."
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
        "label": "Avant d’installer Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Headroom ?",
        "anchor": "what-is-headroom"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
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
            "text": "Headroom compresse ce qu’un agent lit et conserve les originaux en local pour que le modèle puisse les redemander."
          },
          {
            "type": "plain-terms",
            "text": "Il s’intercale entre l’agent et le modèle, réduit les gros JSON et journaux, et renvoie le texte complet si le modèle le demande."
          }
        ],
        "items": [
          "Entretien : la version 0.46.0 date du 9 décembre 2026 et des commits ont suivi, aucun avertissement de projet délaissé ne s’applique.",
          "Formes : bibliothèque Python et TypeScript, proxy, lanceur d’agents et serveur MCP.",
          "Offre payante : Headroom Enterprise pour les équipes, sans prix sur les pages lues.",
          "Éditeur : Headroom Labs, Inc., société de droit du Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le dépôt, la documentation et les politiques, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Headroom ; les chiffres d’économie viennent de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Headroom",
        "content": "**Réglez la télémétrie et l’adresse de destination avant le premier lancement.**",
        "items": [
          "Balise : selon le [README](https://github.com/headroomlabs-ai/headroom), elle transmet taux de compression, compteurs, identifiants de fournisseur et de modèle, système et architecture, jamais les requêtes, le code ni les chemins. `HEADROOM_BEACON=off` l’arrête.",
          "Économies : l’éditeur a mesuré 21 à 57 % de jetons d’entrée en moins sur quatre scénarios d’agents ; la prose et les textes denses se réduisent très peu.",
          "Limites : la [page des limites](https://docs.headroomlabs.ai/docs/limitations) indique que le code source passe tel quel et que les échanges courts gagnent peu.",
          "Destination : les agents lancés par Headroom envoient le trafic de type OpenAI vers OpenAI, sauf autre adresse via `--openai-api-url` ; une clé tierce peut ainsi partir au mauvais service.",
          "Alternative : [Repomix](/fr/power-local-llm/repomix-review) pour regrouper un projet en un fichier et compter les jetons."
        ],
        "note": "Toutes les indications ci-dessus proviennent des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "Qu’est-ce que Headroom ?",
        "content": [
          "**Headroom est une couche de compression de contexte : elle agit sur le texte envoyé au modèle, pas sur le modèle.** Des compresseurs distincts traitent JSON, code et prose, et les originaux restent récupérables pendant un temps donné.",
          "Il peut aussi partager une mémoire entre agents de code et apprendre des sessions ratées en écrivant des notes dans leurs fichiers d’instructions."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir l’outil",
        "content": [
          "**L’outil en ligne de commande est dans le paquet Python ; le paquet npm n’est qu’une bibliothèque.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Ligne de commande",
            "Détails": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 ou plus)"
          },
          {
            "Option": "Bibliothèque TypeScript",
            "Détails": "`npm install headroom-ai`, avec le proxy"
          },
          {
            "Option": "Docker",
            "Détails": "Image `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "Option": "Prix",
            "Détails": "Partie open source gratuite sous Apache-2.0"
          },
          {
            "Option": "Site web",
            "Détails": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "Option": "Documentation",
            "Détails": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "Un terminal est nécessaire. Le README ajoute des remarques pour les Mac Intel et les anciens processeurs x86."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et de la documentation ; rien n’a été exécuté ici.**"
        ],
        "items": [
          "**Proxy.** Un port local pour tout client compatible OpenAI ou Anthropic.",
          "**Wrap.** Une commande lance Claude Code, Codex, Aider ou OpenCode à travers le proxy.",
          "**Serveur MCP.** Outils pour compresser, récupérer et afficher des statistiques.",
          "**Mode hors ligne.** `HEADROOM_OFFLINE=1` bloque les connexions initiées par Headroom ; vos requêtes vont toujours au modèle choisi.",
          "**Réponses plus courtes.** Une option demande au modèle d’être bref ; désactivée par défaut."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’éditeur indique qu’aucun contenu de requête ou de fichier n’est envoyé pour être compressé.** Vos demandes vont au fournisseur que vous configurez.",
          "Outre la balise, le proxy cherche des mises à jour une fois par jour et certaines fonctions téléchargent un modèle depuis Hugging Face. La [politique de confidentialité](https://headroomlabs.ai/privacy) couvre les sites et services de la société."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur ; PromptQuorum n’a pas analysé le trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Repomix](/fr/power-local-llm/repomix-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Regroupe un dépôt en un fichier avec comptage de jetons"
          },
          {
            "Outil": "[total-agent-memory](/fr/power-local-llm/total-agent-memory-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Mémoire locale à long terme pour agents de code"
          }
        ],
        "note": "Aucun de ces outils n’a été testé face à Headroom."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il une interface graphique ?",
            "a": "Un tableau de bord accompagne le proxy ; la documentation ne décrit une icône de zone de notification que sous Windows."
          },
          {
            "q": "Le modèle peut-il récupérer le texte complet ?",
            "a": "Oui, les originaux sont mis en cache chez vous et un outil les renvoie tant qu’ils sont conservés."
          },
          {
            "q": "Comment le retirer d’un agent ?",
            "a": "La commande `headroom unwrap` rétablit la configuration antérieure des agents pris en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Headroom convient aux agents qui lisent de grosses sorties d’outils et des journaux, avec un modèle hébergé ou local. Il apporte peu aux échanges courts ou au travail purement sur du code. Coupez la balise si vous ne voulez rien envoyer, vérifiez la destination des requêtes et mesurez sur votre trafic."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — fonctions, installation, télémétrie",
          "[Docs](https://docs.headroomlabs.ai/docs) — documentation",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — usage avec un serveur local",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — quand la compression n’aide pas",
          "[Terms](https://headroomlabs.ai/terms) — société et télémétrie",
          "[Privacy](https://headroomlabs.ai/privacy) — confidentialité et adresse",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — version 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Repomix](/fr/power-local-llm/repomix-review) — préparer du code pour un modèle.",
          "[total-agent-memory](/fr/power-local-llm/total-agent-memory-review) — mémoire pour agents de code.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Headroom: la baliza anónima viene activada de serie",
    "seoTitle": "Headroom: la baliza anónima viene activada de serie",
    "intro": "Headroom es una herramienta de Headroom Labs con licencia Apache-2.0 que acorta salidas de herramientas, registros e historial antes de que lleguen a un modelo. El fabricante dice que la compresión ocurre en tu equipo.",
    "metaDescription": "Análisis de Headroom: compresión de contexto local para agentes de IA, con una baliza anónima activada de serie. Revisa los límites antes de instalar.",
    "twitterDescription": "Análisis de Headroom: compresión de contexto local para agentes de IA, con una baliza anónima activada de serie. Revisa los límites antes de instalar.",
    "audience": "Desarrolladores que usan agentes de código o sus propias aplicaciones, también con servidores locales, y quieren conocer los límites.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom opiniones",
    "targetKeywords": [
      "headroom opiniones",
      "headroom compresión de contexto",
      "headroom llm local",
      "headroom telemetría",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom es un proxy, una biblioteca y un servidor MCP que reducen los tokens de entrada de un agente de IA.** **Antes de instalarlo: una baliza anónima de compresión está activa de serie y debes desactivarla tú.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Headroom con un modelo local?",
        "answer": "Sí, según la documentación: el proxy puede reenviar a un servidor compatible con OpenAI como vLLM, LM Studio o un punto de acceso de Ollama. Menos tokens implican menos prefill, no un modelo más rápido.",
        "bullets": [
          "Versión 0.46.0, publicada el 9 de diciembre de 2026.",
          "Funciona en macOS, Windows y Linux, o en Docker.",
          "El código y los mensajes cortos pasan casi sin cambios."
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
        "label": "Antes de instalar Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Headroom?",
        "anchor": "what-is-headroom"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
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
            "text": "Headroom comprime lo que lee un agente y conserva los originales en local para que el modelo pueda pedirlos de nuevo."
          },
          {
            "type": "plain-terms",
            "text": "Se coloca entre el agente y el modelo, reduce JSON y registros voluminosos y devuelve el texto completo si el modelo lo pide."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.46.0 salió el 9 de diciembre de 2026 y después hubo más cambios, así que no procede aviso de abandono.",
          "Formatos: biblioteca para Python y TypeScript, proxy, lanzador de agentes y servidor MCP.",
          "Edición de pago: Headroom Enterprise para equipos, sin precio en las páginas leídas.",
          "Fabricante: Headroom Labs, Inc., sociedad de Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el repositorio, la documentación y las políticas, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Headroom; las cifras de ahorro son del fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Headroom",
        "content": "**Configura la telemetría y la dirección de destino antes del primer arranque.**",
        "items": [
          "Baliza: según el [README](https://github.com/headroomlabs-ai/headroom), envía ratios de compresión, contadores, identificadores de proveedor y modelo, sistema y arquitectura, nunca consultas, código ni rutas. `HEADROOM_BEACON=off` la detiene.",
          "Ahorro: el fabricante midió entre un 21 y un 57 % menos de tokens de entrada en cuatro escenarios de agentes; la prosa y el texto denso apenas se reducen.",
          "Límites: la [página de limitaciones](https://docs.headroomlabs.ai/docs/limitations) indica que el código fuente pasa tal cual y los chats cortos ganan poco.",
          "Destino: los agentes lanzados con Headroom envían el tráfico tipo OpenAI a OpenAI salvo que indiques otra dirección con `--openai-api-url`; así una clave de terceros puede acabar en el servicio equivocado.",
          "Alternativa: [Repomix](/es/power-local-llm/repomix-review) si quieres empaquetar un proyecto en un archivo y contar tokens."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en Fuentes."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "¿Qué es Headroom?",
        "content": [
          "**Headroom es una capa de compresión de contexto: actúa sobre el texto que entra al modelo, no sobre el modelo.** Hay compresores distintos para JSON, código y prosa, y los originales se pueden recuperar durante un tiempo.",
          "También puede compartir memoria entre agentes de código y aprender de sesiones fallidas escribiendo notas en sus archivos de instrucciones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**La herramienta de línea de comandos está en el paquete de Python; el paquete npm es solo una biblioteca.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Línea de comandos",
            "Detalles": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 o posterior)"
          },
          {
            "Opción": "Biblioteca TypeScript",
            "Detalles": "`npm install headroom-ai`, junto con el proxy"
          },
          {
            "Opción": "Docker",
            "Detalles": "Imagen `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "Opción": "Precio",
            "Detalles": "Parte de código abierto gratis bajo Apache-2.0"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "Opción": "Documentación",
            "Detalles": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "Hace falta una terminal. El README añade notas para Mac con Intel y procesadores x86 antiguos."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Proceden del README y la documentación; aquí no se ejecutó nada.**"
        ],
        "items": [
          "**Proxy.** Un puerto local para cualquier cliente compatible con OpenAI o Anthropic.",
          "**Wrap.** Un comando inicia Claude Code, Codex, Aider u OpenCode a través del proxy.",
          "**Servidor MCP.** Herramientas para comprimir, recuperar y ver estadísticas.",
          "**Modo sin conexión.** `HEADROOM_OFFLINE=1` corta las conexiones que inicia Headroom; tus solicitudes siguen yendo al modelo elegido.",
          "**Respuestas más breves.** Una opción pide al modelo ser conciso; viene desactivada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El fabricante dice que no se envía el contenido de consultas ni archivos para comprimirlo.** Tus solicitudes van al proveedor que configures.",
          "Además de la baliza, el proxy busca actualizaciones una vez al día y algunas funciones descargan un modelo de Hugging Face. La [política de privacidad](https://headroomlabs.ai/privacy) cubre las webs y servicios de la empresa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante; PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[Repomix](/es/power-local-llm/repomix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Empaqueta un repositorio en un archivo y cuenta tokens"
          },
          {
            "Herramienta": "[total-agent-memory](/es/power-local-llm/total-agent-memory-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Memoria local a largo plazo para agentes de código"
          }
        ],
        "note": "Ninguna de estas herramientas se probó frente a Headroom."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay una aplicación gráfica?",
            "a": "El proxy incluye un panel; la documentación solo describe un icono en la bandeja para Windows."
          },
          {
            "q": "¿Puede el modelo recuperar el texto completo?",
            "a": "Sí, los originales se guardan en tu equipo y una herramienta los devuelve mientras se conserven."
          },
          {
            "q": "¿Cómo lo quito de un agente?",
            "a": "El comando `headroom unwrap` restaura la configuración anterior en los agentes compatibles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Headroom encaja con agentes que leen salidas grandes y registros, con modelos alojados o locales. Aporta poco en chats cortos o trabajo puro con código. Desactiva la baliza si no quieres enviar datos, comprueba adónde van las solicitudes y mide el ahorro con tu propio tráfico."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — funciones, instalación, telemetría",
          "[Docs](https://docs.headroomlabs.ai/docs) — documentación",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — uso con un servidor local",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — cuándo la compresión no ayuda",
          "[Terms](https://headroomlabs.ai/terms) — empresa y telemetría",
          "[Privacy](https://headroomlabs.ai/privacy) — privacidad y dirección",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — versión 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Repomix](/es/power-local-llm/repomix-review) — empaquetar código para un modelo.",
          "[total-agent-memory](/es/power-local-llm/total-agent-memory-review) — memoria para agentes de código.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Headroom: o envio anônimo de dados vem ligado por padrão",
    "seoTitle": "Headroom: o envio anônimo de dados vem ligado por padrão",
    "intro": "O Headroom é uma ferramenta da Headroom Labs sob Apache-2.0 que encurta saídas de ferramentas, logs e histórico antes de chegarem a um modelo. O fabricante diz que a compressão roda no seu computador.",
    "metaDescription": "Análise do Headroom: compressão de contexto local para agentes de IA, com envio anônimo ligado por padrão. Confira os limites antes de instalar.",
    "twitterDescription": "Análise do Headroom: compressão de contexto local para agentes de IA, com envio anônimo ligado por padrão. Confira os limites antes de instalar.",
    "audience": "Desenvolvedores que usam agentes de código ou aplicações próprias, inclusive com servidores locais, e querem conhecer os limites.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom análise",
    "targetKeywords": [
      "headroom análise",
      "headroom compressão de contexto",
      "headroom llm local",
      "headroom telemetria",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Headroom é um proxy, uma biblioteca e um servidor MCP que reduzem os tokens de entrada de um agente de IA.** **Antes de instalar: um envio anônimo sobre a compressão vem ligado por padrão e cabe a você desligar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Headroom funciona com um modelo local?",
        "answer": "Sim, segundo a documentação: o proxy pode encaminhar para um servidor compatível com OpenAI, como vLLM, LM Studio ou um endpoint do Ollama. Menos tokens significam menos prefill, não um modelo mais rápido.",
        "bullets": [
          "Versão 0.46.0, lançada em 9 de dezembro de 2026.",
          "Funciona em macOS, Windows e Linux, ou em Docker.",
          "Código e mensagens curtas passam quase sem mudança."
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
        "label": "Antes de instalar o Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Headroom?",
        "anchor": "what-is-headroom"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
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
            "text": "O Headroom comprime o que um agente lê e guarda os originais localmente para o modelo poder buscá-los de novo."
          },
          {
            "type": "plain-terms",
            "text": "Ele fica entre o agente e o modelo, encolhe JSON e logs volumosos e devolve o texto completo se o modelo pedir."
          }
        ],
        "items": [
          "Manutenção: a versão 0.46.0 saiu em 9 de dezembro de 2026 e houve commits depois, portanto não há aviso de projeto parado.",
          "Formas: biblioteca Python e TypeScript, proxy, inicializador de agentes e servidor MCP.",
          "Edição paga: Headroom Enterprise para equipes, sem preço nas páginas lidas.",
          "Fabricante: Headroom Labs, Inc., empresa registrada em Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório, na documentação e nas políticas, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Headroom; os números de economia são do fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Headroom",
        "content": "**Ajuste a telemetria e o endereço de destino antes da primeira execução.**",
        "items": [
          "Envio: segundo o [README](https://github.com/headroomlabs-ai/headroom), informa taxas de compressão, contadores, IDs de provedor e modelo, sistema e arquitetura, nunca pedidos, código ou caminhos. `HEADROOM_BEACON=off` o interrompe.",
          "Economia: o fabricante mediu de 21 a 57% menos tokens de entrada em quatro cenários de agentes; prosa e texto denso quase não encolhem.",
          "Limites: a [página de limitações](https://docs.headroomlabs.ai/docs/limitations) diz que o código-fonte passa direto e conversas curtas ganham pouco.",
          "Destino: agentes iniciados pelo Headroom mandam o tráfego no padrão OpenAI para a OpenAI, a menos que você defina outro endereço com `--openai-api-url`; uma chave de terceiros pode parar no serviço errado.",
          "Alternativa: [Repomix](/pt/power-local-llm/repomix-review) para juntar um projeto em um arquivo e contar tokens."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "O que é o Headroom?",
        "content": [
          "**O Headroom é uma camada de compressão de contexto: atua no texto que entra no modelo, não no modelo.** Há compressores separados para JSON, código e prosa, e os originais podem ser recuperados por um tempo definido.",
          "Também pode compartilhar memória entre agentes de código e aprender com sessões que falharam, gravando notas nos arquivos de instrução."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**A ferramenta de linha de comando está no pacote Python; o pacote npm é só uma biblioteca.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Linha de comando",
            "Detalhes": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 ou superior)"
          },
          {
            "Opção": "Biblioteca TypeScript",
            "Detalhes": "`npm install headroom-ai`, junto com o proxy"
          },
          {
            "Opção": "Docker",
            "Detalhes": "Imagem `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Parte de código aberto grátis sob Apache-2.0"
          },
          {
            "Opção": "Site",
            "Detalhes": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "Opção": "Documentação",
            "Detalhes": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "É preciso usar o terminal. O README traz observações para Macs com Intel e processadores x86 antigos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do README e da documentação; nada foi executado aqui.**"
        ],
        "items": [
          "**Proxy.** Uma porta local para qualquer cliente compatível com OpenAI ou Anthropic.",
          "**Wrap.** Um comando inicia Claude Code, Codex, Aider ou OpenCode passando pelo proxy.",
          "**Servidor MCP.** Ferramentas para comprimir, recuperar e ver estatísticas.",
          "**Modo offline.** `HEADROOM_OFFLINE=1` bloqueia conexões iniciadas pelo Headroom; seus pedidos continuam indo ao modelo escolhido.",
          "**Respostas mais curtas.** Uma opção pede concisão ao modelo; vem desligada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O fabricante diz que nenhum conteúdo de pedido ou arquivo é enviado para ser comprimido.** Seus pedidos vão ao provedor que você configurar.",
          "Além do envio anônimo, o proxy procura atualizações uma vez por dia e alguns recursos baixam um modelo do Hugging Face. A [política de privacidade](https://headroomlabs.ai/privacy) cobre os sites e serviços da empresa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante; a PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Repomix](/pt/power-local-llm/repomix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Junta um repositório em um arquivo com contagem de tokens"
          },
          {
            "Ferramenta": "[total-agent-memory](/pt/power-local-llm/total-agent-memory-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Memória local de longo prazo para agentes de código"
          }
        ],
        "note": "Nenhuma dessas ferramentas foi testada contra o Headroom."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe aplicativo gráfico?",
            "a": "O proxy traz um painel; a documentação descreve um ícone na bandeja apenas para Windows."
          },
          {
            "q": "O modelo consegue o texto completo de volta?",
            "a": "Sim, os originais ficam no seu computador e uma ferramenta os devolve enquanto estiverem guardados."
          },
          {
            "q": "Como removo de um agente?",
            "a": "O comando `headroom unwrap` restaura a configuração anterior nos agentes compatíveis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Headroom serve a agentes que leem saídas grandes e logs, com modelos hospedados ou locais. Ajuda pouco em conversas curtas ou trabalho só com código. Desligue o envio se não quiser mandar dados, confira o destino dos pedidos e meça a economia no seu próprio tráfego."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — recursos, instalação, telemetria",
          "[Docs](https://docs.headroomlabs.ai/docs) — documentação",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — uso com servidor local",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — quando a compressão não ajuda",
          "[Terms](https://headroomlabs.ai/terms) — empresa e telemetria",
          "[Privacy](https://headroomlabs.ai/privacy) — privacidade e endereço",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — versão 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Repomix](/pt/power-local-llm/repomix-review) — empacotar código para um modelo.",
          "[total-agent-memory](/pt/power-local-llm/total-agent-memory-review) — memória para agentes de código.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "Headroomレビュー：匿名の利用データ送信は初期設定でオン",
    "seoTitle": "Headroomレビュー：匿名の利用データ送信は初期設定でオン",
    "intro": "HeadroomはHeadroom LabsがApache-2.0で公開するツールで、ツール出力やログ、履歴を言語モデルに届く前に短くします。圧縮は手元の端末で行うと開発元は説明しています。",
    "metaDescription": "Headroomレビュー。AIエージェント向けのローカル文脈圧縮ツールです。匿名の利用データ送信が初期設定で有効なので、導入前に節約の限界と合わせて確認してください。",
    "twitterDescription": "Headroomレビュー。AIエージェント向けのローカル文脈圧縮ツールです。匿名の利用データ送信が初期設定で有効なので、導入前に節約の限界と合わせて確認してください。",
    "audience": "コーディングエージェントや自作のLLMアプリをローカルサーバーでも使い、先に限界を知りたい開発者。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom レビュー",
    "targetKeywords": [
      "headroom レビュー",
      "headroom コンテキスト圧縮",
      "headroom ローカルllm",
      "headroom テレメトリ",
      "headroom プロキシ"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroomは、AIエージェントが送る入力トークンを減らすプロキシ兼ライブラリ兼MCPサーバーです。** **導入前の注意点として、匿名の圧縮データ送信が初期状態で有効で、自分で切る必要があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Headroomはローカルモデルで使えますか？",
        "answer": "ドキュメントによれば使えます。vLLM、LM Studio、OllamaのOpenAI互換サーバーなどへ中継できます。トークンが減るとprefillの負担は減りますが、モデル自体が速くなるわけではありません。",
        "bullets": [
          "バージョン0.46.0（2026年12月9日公開）。",
          "macOS、Windows、Linux、Dockerで動作します。",
          "コードと短いメッセージはほぼそのまま通ります。"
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
        "label": "Headroomを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Headroomとは",
        "anchor": "what-is-headroom"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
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
        "label": "情報源",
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
            "text": "Headroomはエージェントが読む内容を圧縮し、原文を手元に残してモデルが再取得できるようにします。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントとモデルの間に入り、大きなJSONやログを縮め、必要なら全文を返します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.46.0は2026年12月9日公開で、その後もコミットがあるため放置警告は該当しません。",
          "形態：PythonとTypeScriptのライブラリ、プロキシ、エージェント起動ラッパー、MCPサーバー。",
          "有料版：チーム向けのHeadroom Enterprise。確認したページに価格はありません。",
          "開発元：デラウェア州法人のHeadroom Labs, Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはリポジトリ、ドキュメント、各ポリシー（2026年12月25日閲覧）に基づきます。PromptQuorumはHeadroomを導入・テストしておらず、節約の数値は開発元のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Headroomを入れる前に",
        "content": "**初回起動の前に、テレメトリと転送先を設定してください。**",
        "items": [
          "送信内容：[README](https://github.com/headroomlabs-ai/headroom)によると圧縮率、件数、事業者とモデルのID、OS、CPU種別で、プロンプト、コード、ファイルパスは送りません。`HEADROOM_BEACON=off`で停止します。",
          "節約効果：開発元の測定では4つのエージェント場面で入力トークンが21〜57%減り、文章や密度の高い内容はあまり縮みません。",
          "限界：[制限事項](https://docs.headroomlabs.ai/docs/limitations)によると、ソースコードはそのまま通り、短い会話では効果が小さいとされます。",
          "転送先：`--openai-api-url`を指定しないと、ラップしたエージェントのOpenAI互換通信はOpenAIへ送られます。他社のキーが誤った先に届くおそれがあります。",
          "代替：コード一式を1ファイルにまとめてトークンを数えるなら[Repomix](/ja/power-local-llm/repomix-review)。"
        ],
        "note": "上記の内容はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "Headroomとは",
        "content": [
          "**Headroomは文脈圧縮の層で、モデル本体ではなくモデルに入る文章に働きます。** JSON、ソースコード、文章ごとに圧縮方式があり、原文は一定時間取り出せます。",
          "コーディングエージェント間で記憶を共有し、失敗したセッションから学んで指示ファイルに注意書きを追記する機能もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**コマンドラインツールはPythonパッケージに含まれ、npmパッケージはライブラリのみです。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "コマンドライン",
            "内容": "`uv tool install --python 3.13 \"headroom-ai[all]\"`（Python 3.11以上）"
          },
          {
            "項目": "TypeScriptライブラリ",
            "内容": "`npm install headroom-ai`（プロキシと併用）"
          },
          {
            "項目": "Docker",
            "内容": "イメージ`ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "項目": "価格",
            "内容": "オープンソース部分はApache-2.0で無料"
          },
          {
            "項目": "公式サイト",
            "内容": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "項目": "ドキュメント",
            "内容": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "端末の操作が必要です。Intel Macと古いx86プロセッサーにはREADMEに追加の注意があります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEとドキュメントに基づくもので、当サイトでは実行していません。**"
        ],
        "items": [
          "**プロキシ。** OpenAI互換やAnthropicのクライアントが接続できるローカルポート。",
          "**ラップ。** 1つのコマンドでClaude Code、Codex、Aider、OpenCodeをプロキシ経由で起動します。",
          "**MCPサーバー。** 圧縮、取り出し、統計表示のツール。",
          "**オフライン設定。** `HEADROOM_OFFLINE=1`はHeadroom自身の通信を止めます。利用者のリクエストは指定モデルへ送られます。",
          "**出力の短縮。** モデルに簡潔な回答を促す機能で、初期状態はオフです。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**圧縮のためにプロンプトやファイルの中身を外部へ送ることはない、と開発元は述べています。** リクエストは設定したモデル事業者に送られます。",
          "利用データ送信のほか、プロキシは1日1回更新を確認し、一部機能はHugging Faceからモデルを取得します。[プライバシーポリシー](https://headroomlabs.ai/privacy)は同社のサイトとサービスが対象です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明であり、PromptQuorumは通信内容を検査していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Repomix](/ja/power-local-llm/repomix-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "リポジトリを1ファイルにまとめトークンを数える"
          },
          {
            "ツール": "[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "コーディングエージェント向けのローカル長期記憶"
          }
        ],
        "note": "いずれもHeadroomと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "画面付きのアプリはありますか？",
            "a": "プロキシにはダッシュボードがあります。トレイアイコンはドキュメント上Windowsのみです。"
          },
          {
            "q": "モデルは全文を取り戻せますか？",
            "a": "はい。原文は手元にキャッシュされ、保持期間中は取得ツールで返されます。"
          },
          {
            "q": "エージェントから外すには？",
            "a": "`headroom unwrap`コマンドで、対応エージェントは元の設定に戻ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Headroomは、大きなツール出力やログを読むエージェントに向き、モデルは外部でもローカルでも構いません。短い会話やコードだけの作業では効果が小さめです。送信を望まないなら停止し、転送先を確認して、自分の通信で節約量を測ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom)：機能、導入、テレメトリ",
          "[Docs](https://docs.headroomlabs.ai/docs)：ドキュメント",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill)：ローカルサーバーでの利用",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations)：圧縮が効かない場面",
          "[Terms](https://headroomlabs.ai/terms)：会社とテレメトリの条件",
          "[Privacy](https://headroomlabs.ai/privacy)：プライバシーと所在地",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases)：バージョン0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Repomix](/ja/power-local-llm/repomix-review)：モデル向けにコードをまとめる。",
          "[total-agent-memory](/ja/power-local-llm/total-agent-memory-review)：コーディングエージェント向けの記憶。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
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
    "title": "Headroom 评测：匿名使用数据上报默认处于开启",
    "seoTitle": "Headroom 评测：匿名使用数据上报默认处于开启",
    "intro": "Headroom 是 Headroom Labs 以 Apache-2.0 发布的工具，在工具输出、日志和历史记录到达语言模型之前将其缩短。开发方称压缩在你的设备上完成。",
    "metaDescription": "Headroom 评测：面向 AI 智能体的本地上下文压缩工具，匿名使用数据上报默认开启。安装前请了解节省效果的限度、关闭方法以及请求实际发往哪里。",
    "twitterDescription": "Headroom 评测：面向 AI 智能体的本地上下文压缩工具，匿名使用数据上报默认开启。安装前请了解节省效果的限度、关闭方法以及请求实际发往哪里。",
    "audience": "使用编程智能体或自建 LLM 应用（包括本地模型服务器）、想先了解限制的开发者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom 评测",
    "targetKeywords": [
      "headroom 评测",
      "headroom 上下文压缩",
      "headroom 本地模型",
      "headroom 遥测",
      "headroom 代理"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom 是一套代理、库和 MCP 服务器，用来减少 AI 智能体发送的输入 token。** **安装前要注意：匿名压缩数据上报默认开启，需要你自己关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Headroom 支持本地模型吗？",
        "answer": "文档称支持：代理可以转发到 vLLM、LM Studio 或 Ollama 端点等 OpenAI 兼容服务器。提示词变短意味着 prefill 工作量减少，而不是模型变快。",
        "bullets": [
          "版本 0.46.0，发布于 2026年12月9日。",
          "支持 macOS、Windows、Linux 和 Docker。",
          "代码和短消息基本原样通过。"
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
        "label": "安装 Headroom 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Headroom 是什么",
        "anchor": "what-is-headroom"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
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
            "text": "Headroom 压缩智能体读取的内容，并在本地保留原文供模型再次调取。"
          },
          {
            "type": "plain-terms",
            "text": "它位于智能体和模型之间，缩小庞大的 JSON 和日志，模型需要时再返回全文。"
          }
        ],
        "items": [
          "维护情况：0.46.0 版发布于 2026年12月9日，之后仍有提交，无需给出停滞警告。",
          "形态：Python 与 TypeScript 库、代理、智能体启动封装和 MCP 服务器。",
          "付费版：面向团队的 Headroom Enterprise，所读页面未标价。",
          "开发方：特拉华州公司 Headroom Labs, Inc.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据代码仓库、文档和政策页面（2026年12月25日查阅）。PromptQuorum 未安装或测试 Headroom，节省数据均来自开发方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Headroom 之前",
        "content": "**首次运行前，先设置遥测开关和上游地址。**",
        "items": [
          "上报内容：[README](https://github.com/headroomlabs-ai/headroom) 称包括压缩率、计数、服务商与模型 ID、操作系统和架构，不含提示词、代码或文件路径。`HEADROOM_BEACON=off` 可关闭。",
          "节省幅度：开发方在四个智能体场景中测得输入 token 减少 21% 至 57%，并称散文和密集文本几乎压不下来。",
          "限制：[限制说明页](https://docs.headroomlabs.ai/docs/limitations)指出源代码原样通过，短对话收益很小。",
          "上游地址：若不用 `--openai-api-url` 指定，封装启动的智能体会把 OpenAI 格式的流量发给 OpenAI，第三方密钥可能发错对象。",
          "替代方案：想把代码库打包成单个文件并统计 token，可看 [Repomix](/zh/power-local-llm/repomix-review)。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "Headroom 是什么",
        "content": [
          "**Headroom 是上下文压缩层，处理的是进入模型的文本，而不是模型本身。** JSON、源代码和散文各有压缩器，原文可在一定时间内取回。",
          "它还能在多个编程智能体之间共享记忆，并从失败会话中学习，把提示写进指令文件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**命令行工具包含在 Python 包中；npm 包只是一个库。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "命令行工具",
            "说明": "`uv tool install --python 3.13 \"headroom-ai[all]\"`（需 Python 3.11 及以上）"
          },
          {
            "项目": "TypeScript 库",
            "说明": "`npm install headroom-ai`，需配合代理"
          },
          {
            "项目": "Docker",
            "说明": "镜像 `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "项目": "价格",
            "说明": "开源部分依 Apache-2.0 免费"
          },
          {
            "项目": "官网",
            "说明": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "项目": "文档",
            "说明": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "项目": "隐私政策",
            "说明": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "需要使用终端。README 对 Intel Mac 和较旧的 x86 处理器另有说明。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README 和文档，本站未运行验证。**"
        ],
        "items": [
          "**代理。** 供任何 OpenAI 兼容或 Anthropic 客户端连接的本地端口。",
          "**封装启动。** 一条命令即可让 Claude Code、Codex、Aider 或 OpenCode 经代理运行。",
          "**MCP 服务器。** 提供压缩、取回和统计工具。",
          "**离线开关。** `HEADROOM_OFFLINE=1` 阻止 Headroom 自身发起的连接；你的请求仍发往所设模型。",
          "**输出精简。** 让模型回答更简短的选项，默认关闭。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发方称不会为了压缩而把提示词或文件内容发往任何地方。** 你的请求发给你配置的模型服务商。",
          "除数据上报外，代理每天检查一次更新，部分功能会从 Hugging Face 下载模型。[隐私政策](https://headroomlabs.ai/privacy)适用于该公司的网站和服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明，PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Repomix](/zh/power-local-llm/repomix-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "把代码库打包成一个文件并统计 token"
          },
          {
            "工具": "[total-agent-memory](/zh/power-local-llm/total-agent-memory-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "面向编程智能体的本地长期记忆"
          }
        ],
        "note": "两款工具均未与 Headroom 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "有图形界面吗？",
            "a": "代理带有仪表盘；文档中的托盘图标仅支持 Windows。"
          },
          {
            "q": "模型能取回全文吗？",
            "a": "可以，原文缓存在本机，保存期内可由取回工具返回。"
          },
          {
            "q": "如何从智能体中移除？",
            "a": "使用 `headroom unwrap` 命令即可为受支持的智能体恢复原设置。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Headroom 适合需要读取大量工具输出和日志的智能体，云端或本地模型均可。短对话和纯代码工作收益有限。如不想上报请关闭开关，确认请求的去向，并用自己的流量测量节省效果。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom)：功能、安装、遥测",
          "[Docs](https://docs.headroomlabs.ai/docs)：文档",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill)：配合本地服务器使用",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations)：压缩无效的场景",
          "[Terms](https://headroomlabs.ai/terms)：公司与遥测条款",
          "[Privacy](https://headroomlabs.ai/privacy)：隐私与地址",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases)：0.46.0 版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Repomix](/zh/power-local-llm/repomix-review)：为模型打包代码。",
          "[total-agent-memory](/zh/power-local-llm/total-agent-memory-review)：编程智能体的记忆。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "title": "مراجعة Headroom: إرسال البيانات المجهولة مفعّل افتراضيًا",
    "seoTitle": "مراجعة Headroom: إرسال البيانات المجهولة مفعّل افتراضيًا",
    "intro": "Headroom أداة من Headroom Labs بترخيص Apache-2.0 تختصر مخرجات الأدوات والسجلات والمحادثة قبل وصولها إلى النموذج. وتقول الشركة إن الضغط يجري على جهازك.",
    "metaDescription": "مراجعة Headroom: ضغط سياق محلي لوكلاء الذكاء الاصطناعي مع إرسال بيانات مجهولة مفعّل افتراضيًا. تعرّف على حدود التوفير قبل التثبيت.",
    "twitterDescription": "مراجعة Headroom: ضغط سياق محلي لوكلاء الذكاء الاصطناعي مع إرسال بيانات مجهولة مفعّل افتراضيًا. تعرّف على حدود التوفير قبل التثبيت.",
    "audience": "المطورون الذين يستخدمون وكلاء برمجة أو تطبيقاتهم الخاصة، حتى مع خوادم محلية، ويريدون معرفة الحدود أولًا.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة headroom",
    "targetKeywords": [
      "مراجعة headroom",
      "ضغط السياق headroom",
      "headroom نموذج محلي",
      "headroom القياس عن بعد",
      "headroom proxy"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom وكيل وسيط ومكتبة وخادم MCP يقلل رموز الإدخال التي يرسلها وكيل الذكاء الاصطناعي.** **قبل التثبيت: إرسال مجهول لبيانات الضغط مفعّل افتراضيًا وعليك إيقافه بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Headroom مع نموذج محلي؟",
        "answer": "نعم بحسب التوثيق: يمكن للوكيل الوسيط التمرير إلى خادم متوافق مع OpenAI مثل vLLM أو LM Studio أو نقطة Ollama. رموز أقل تعني عمل prefill أقل لا نموذجًا أسرع.",
        "bullets": [
          "الإصدار 0.46.0 صدر في 9 ديسمبر 2026.",
          "يعمل على macOS وWindows وLinux أو داخل Docker.",
          "الشيفرة والرسائل القصيرة تمر غالبًا دون تغيير."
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
        "label": "قبل تثبيت Headroom",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Headroom؟",
        "anchor": "what-is-headroom"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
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
            "text": "يضغط Headroom ما يقرأه الوكيل ويحتفظ بالأصل محليًا ليستعيده النموذج عند الحاجة."
          },
          {
            "type": "plain-terms",
            "text": "يقف بين الوكيل والنموذج، فيصغّر ملفات JSON والسجلات الضخمة ويعيد النص الكامل إذا طلبه النموذج."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.46.0 في 9 ديسمبر 2026 وتلته تعديلات، فلا ينطبق تحذير المشروع المهمل.",
          "الأشكال: مكتبة Python وTypeScript ووكيل وسيط ومشغّل وكلاء وخادم MCP.",
          "النسخة المدفوعة: Headroom Enterprise للفرق، دون سعر في الصفحات المقروءة.",
          "الشركة: Headroom Labs, Inc.، شركة مسجلة في ديلاوير."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى المستودع والتوثيق والسياسات كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Headroom ولم تختبرها، وأرقام التوفير من الشركة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Headroom",
        "content": "**اضبط مفتاح القياس وعنوان الوجهة قبل التشغيل الأول.**",
        "items": [
          "الإرسال: وفق [README](https://github.com/headroomlabs-ai/headroom) يشمل نسب الضغط والعدادات ومعرّفات المزود والنموذج ونظام التشغيل والمعمارية، ولا يشمل الطلبات أو الشيفرة أو مسارات الملفات. ويوقفه `HEADROOM_BEACON=off`.",
          "التوفير: قاست الشركة انخفاضًا بين 21 و57 بالمئة في رموز الإدخال في أربعة سيناريوهات، وتقول إن النثر والنص الكثيف لا يكادان يصغران.",
          "الحدود: تذكر [صفحة القيود](https://docs.headroomlabs.ai/docs/limitations) أن الشيفرة المصدرية تمر كما هي وأن المحادثات القصيرة تستفيد قليلًا.",
          "الوجهة: الوكلاء المشغّلون عبر Headroom يرسلون حركة OpenAI إلى OpenAI ما لم تحدد عنوانًا آخر بـ `--openai-api-url`، فقد يصل مفتاح طرف ثالث إلى الخدمة الخطأ.",
          "البديل: [Repomix](/ar/power-local-llm/repomix-review) لجمع المشروع في ملف واحد وعدّ الرموز."
        ],
        "note": "كل ما ورد أعلاه مأخوذ من الصفحات المذكورة في المصادر."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "ما هو Headroom؟",
        "content": [
          "**Headroom طبقة لضغط السياق تعمل على النص الداخل إلى النموذج لا على النموذج نفسه.** لكل من JSON والشيفرة والنثر ضاغط خاص، ويمكن استرجاع الأصل لمدة محددة.",
          "ويمكنه أيضًا مشاركة الذاكرة بين وكلاء البرمجة والتعلم من الجلسات الفاشلة بكتابة ملاحظات في ملفات التعليمات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**أداة سطر الأوامر ضمن حزمة Python، أما حزمة npm فمكتبة فقط.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "سطر الأوامر",
            "التفاصيل": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 أو أحدث)"
          },
          {
            "الخيار": "مكتبة TypeScript",
            "التفاصيل": "`npm install headroom-ai` مع الوكيل الوسيط"
          },
          {
            "الخيار": "Docker",
            "التفاصيل": "الصورة `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "الجزء المفتوح المصدر مجاني بترخيص Apache-2.0"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "الخيار": "التوثيق",
            "التفاصيل": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "يلزم استخدام الطرفية. ويضيف README ملاحظات لأجهزة Mac بمعالج Intel ومعالجات x86 القديمة."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**مستمدة من README والتوثيق، ولم يُشغَّل شيء منها هنا.**"
        ],
        "items": [
          "**الوكيل الوسيط.** منفذ محلي لأي عميل متوافق مع OpenAI أو Anthropic.",
          "**التغليف.** أمر واحد يشغّل Claude Code أو Codex أو Aider أو OpenCode عبر الوكيل.",
          "**خادم MCP.** أدوات للضغط والاسترجاع وعرض الإحصاءات.",
          "**وضع دون اتصال.** يمنع `HEADROOM_OFFLINE=1` الاتصالات التي يبدؤها Headroom، أما طلباتك فتذهب إلى النموذج المحدد.",
          "**تقصير المخرجات.** خيار يطلب من النموذج الإيجاز، ومتوقف افتراضيًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول الشركة إن محتوى الطلبات أو الملفات لا يُرسل إلى أي مكان لضغطه.** وتذهب طلباتك إلى المزود الذي تضبطه.",
          "وإلى جانب الإرسال المجهول يفحص الوكيل التحديثات مرة يوميًا، وتنزّل بعض الميزات نموذجًا من Hugging Face. وتغطي [سياسة الخصوصية](https://headroomlabs.ai/privacy) مواقع الشركة وخدماتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[Repomix](/ar/power-local-llm/repomix-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يجمع المستودع في ملف واحد مع عدّ الرموز"
          },
          {
            "الأداة": "[total-agent-memory](/ar/power-local-llm/total-agent-memory-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "ذاكرة محلية طويلة المدى لوكلاء البرمجة"
          }
        ],
        "note": "لم تُختبر أي من الأداتين مقابل Headroom."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل له تطبيق رسومي؟",
            "a": "ترافق الوكيل لوحة متابعة، ولا يصف التوثيق أيقونة شريط النظام إلا على Windows."
          },
          {
            "q": "هل يستعيد النموذج النص الكامل؟",
            "a": "نعم، تُخزَّن الأصول على جهازك وتعيدها أداة استرجاع ما دامت محفوظة."
          },
          {
            "q": "كيف أزيله من وكيل؟",
            "a": "يعيد الأمر `headroom unwrap` الإعداد السابق للوكلاء المدعومين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Headroom الوكلاء الذين يقرؤون مخرجات وسجلات ضخمة، مع نماذج مستضافة أو محلية. ونفعه قليل للمحادثات القصيرة أو العمل على الشيفرة وحدها. أوقف الإرسال إن لم ترغب به، وتحقق من وجهة الطلبات، وقِس التوفير على حركتك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — الميزات والتثبيت والقياس",
          "[Docs](https://docs.headroomlabs.ai/docs) — التوثيق",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — الاستخدام مع خادم محلي",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — متى لا يفيد الضغط",
          "[Terms](https://headroomlabs.ai/terms) — الشركة وشروط القياس",
          "[Privacy](https://headroomlabs.ai/privacy) — الخصوصية والعنوان",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — الإصدار 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Repomix](/ar/power-local-llm/repomix-review) — تجهيز الشيفرة للنموذج.",
          "[total-agent-memory](/ar/power-local-llm/total-agent-memory-review) — ذاكرة لوكلاء البرمجة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Headroom 리뷰: 익명 데이터 전송이 기본으로 켜져 있음",
    "seoTitle": "Headroom 리뷰: 익명 데이터 전송이 기본으로 켜져 있음",
    "intro": "Headroom은 Headroom Labs가 Apache-2.0으로 공개한 도구로, 도구 출력과 로그, 대화 기록을 언어 모델에 닿기 전에 줄입니다. 개발사는 압축이 사용자 컴퓨터에서 이뤄진다고 설명합니다.",
    "metaDescription": "Headroom 리뷰. AI 에이전트용 로컬 컨텍스트 압축 도구입니다. 익명 사용 데이터 전송이 기본으로 켜져 있으니 설치 전에 절감 한계와 함께 확인하십시오.",
    "twitterDescription": "Headroom 리뷰. AI 에이전트용 로컬 컨텍스트 압축 도구입니다. 익명 사용 데이터 전송이 기본으로 켜져 있으니 설치 전에 절감 한계와 함께 확인하십시오.",
    "audience": "코딩 에이전트나 자체 LLM 앱을 로컬 서버와 함께 쓰며 한계를 먼저 알고 싶은 개발자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "headroom 리뷰",
    "targetKeywords": [
      "headroom 리뷰",
      "headroom 컨텍스트 압축",
      "headroom 로컬 llm",
      "headroom 텔레메트리",
      "headroom 프록시"
    ],
    "current_models_mentioned": [
      "Kompress-v2-base"
    ],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Headroom은 AI 에이전트가 보내는 입력 토큰을 줄이는 프록시이자 라이브러리, MCP 서버입니다.** **설치 전에 알아야 할 점은 익명 압축 데이터 전송이 기본으로 켜져 있어 직접 꺼야 한다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Headroom은 로컬 모델과 함께 쓸 수 있습니까?",
        "answer": "문서에 따르면 가능합니다. vLLM, LM Studio, Ollama 엔드포인트 같은 OpenAI 호환 서버로 전달할 수 있습니다. 토큰이 줄면 prefill 작업이 줄 뿐 모델이 빨라지지는 않습니다.",
        "bullets": [
          "버전 0.46.0, 2026년 12월 9일 공개.",
          "macOS, Windows, Linux, Docker에서 동작합니다.",
          "코드와 짧은 메시지는 대부분 그대로 통과합니다."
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
        "label": "Headroom 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Headroom이란",
        "anchor": "what-is-headroom"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 기능",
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
            "text": "Headroom은 에이전트가 읽는 내용을 압축하고 원문은 로컬에 두어 모델이 다시 가져올 수 있게 합니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트와 모델 사이에서 큰 JSON과 로그를 줄이고, 모델이 요청하면 전체 글을 돌려줍니다."
          }
        ],
        "items": [
          "유지 관리: 버전 0.46.0은 2026년 12월 9일 공개되었고 이후에도 커밋이 있어 방치 경고 대상이 아닙니다.",
          "형태: Python·TypeScript 라이브러리, 프록시, 에이전트 실행 래퍼, MCP 서버.",
          "유료판: 팀용 Headroom Enterprise이며 확인한 페이지에 가격은 없습니다.",
          "개발사: 델라웨어 법인 Headroom Labs, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 저장소, 문서, 정책 문서를 바탕으로 합니다. PromptQuorum은 Headroom을 설치하거나 시험하지 않았으며 절감 수치는 개발사의 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Headroom 설치 전에 확인할 것",
        "content": "**첫 실행 전에 텔레메트리 설정과 전달 주소를 정하십시오.**",
        "items": [
          "전송 내용: [README](https://github.com/headroomlabs-ai/headroom)에 따르면 압축률, 횟수, 업체·모델 ID, 운영체제, 아키텍처이며 프롬프트, 코드, 파일 경로는 보내지 않습니다. `HEADROOM_BEACON=off`로 끕니다.",
          "절감 효과: 개발사는 네 가지 에이전트 상황에서 입력 토큰이 21~57% 줄었다고 측정했으며 산문과 밀도 높은 글은 거의 줄지 않는다고 밝힙니다.",
          "한계: [제한 사항 문서](https://docs.headroomlabs.ai/docs/limitations)는 소스 코드는 그대로 통과하고 짧은 대화는 이득이 적다고 설명합니다.",
          "전달 주소: `--openai-api-url`로 지정하지 않으면 래핑한 에이전트의 OpenAI 방식 요청은 OpenAI로 가므로 다른 업체의 키가 잘못 전달될 수 있습니다.",
          "대안: 코드 전체를 한 파일로 묶고 토큰을 세려면 [Repomix](/ko/power-local-llm/repomix-review)."
        ],
        "note": "위 내용은 모두 ‘출처’에 적은 페이지를 근거로 합니다."
      },
      "overview": {
        "id": "what-is-headroom",
        "title": "Headroom이란",
        "content": [
          "**Headroom은 컨텍스트 압축 계층으로, 모델이 아니라 모델에 들어가는 글을 다룹니다.** JSON, 소스 코드, 산문마다 압축기가 따로 있고 원문은 정해진 시간 동안 다시 꺼낼 수 있습니다.",
          "코딩 에이전트 간 기억 공유와, 실패한 세션에서 배워 지시 파일에 메모를 남기는 기능도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**명령줄 도구는 Python 패키지에 있고 npm 패키지는 라이브러리뿐입니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "명령줄 도구",
            "내용": "`uv tool install --python 3.13 \"headroom-ai[all]\"` (Python 3.11 이상)"
          },
          {
            "항목": "TypeScript 라이브러리",
            "내용": "`npm install headroom-ai`, 프록시와 함께 사용"
          },
          {
            "항목": "Docker",
            "내용": "이미지 `ghcr.io/headroomlabs-ai/headroom`"
          },
          {
            "항목": "가격",
            "내용": "오픈소스 부분은 Apache-2.0으로 무료"
          },
          {
            "항목": "웹사이트",
            "내용": "[headroomlabs.ai](https://headroomlabs.ai)"
          },
          {
            "항목": "문서",
            "내용": "[docs.headroomlabs.ai](https://docs.headroomlabs.ai/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[headroomlabs.ai/privacy](https://headroomlabs.ai/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/headroomlabs-ai/headroom)"
          }
        ],
        "note": "터미널 사용이 필요합니다. Intel Mac과 오래된 x86 프로세서에 대해서는 README에 추가 안내가 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**README와 문서에서 확인한 내용이며 직접 실행해 보지는 않았습니다.**"
        ],
        "items": [
          "**프록시.** OpenAI 호환 또는 Anthropic 클라이언트가 연결하는 로컬 포트.",
          "**래핑.** 명령 하나로 Claude Code, Codex, Aider, OpenCode를 프록시를 거쳐 실행합니다.",
          "**MCP 서버.** 압축, 복원, 통계 도구.",
          "**오프라인 설정.** `HEADROOM_OFFLINE=1`은 Headroom이 스스로 여는 연결을 막으며, 사용자의 요청은 지정한 모델로 갑니다.",
          "**출력 줄이기.** 모델에 간결한 답을 요청하는 옵션으로 기본은 꺼져 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발사는 압축을 위해 프롬프트나 파일 내용을 외부로 보내지 않는다고 밝힙니다.** 요청은 설정한 모델 업체로 전달됩니다.",
          "데이터 전송 외에도 프록시는 하루 한 번 업데이트를 확인하고 일부 기능은 Hugging Face에서 모델을 내려받습니다. [개인정보 처리방침](https://headroomlabs.ai/privacy)은 회사의 웹사이트와 서비스에 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명이며 PromptQuorum은 네트워크 통신을 점검하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Repomix](/ko/power-local-llm/repomix-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "저장소를 한 파일로 묶고 토큰을 계산"
          },
          {
            "도구": "[total-agent-memory](/ko/power-local-llm/total-agent-memory-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "코딩 에이전트용 로컬 장기 기억"
          }
        ],
        "note": "두 도구 모두 Headroom과 비교 시험하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "화면이 있는 앱이 있습니까?",
            "a": "프록시와 함께 대시보드가 실행되며, 문서상 트레이 아이콘은 Windows 전용입니다."
          },
          {
            "q": "모델이 전체 글을 다시 받을 수 있습니까?",
            "a": "예. 원문은 내 컴퓨터에 캐시되고 보관 기간에는 복원 도구가 돌려줍니다."
          },
          {
            "q": "에이전트에서 제거하려면?",
            "a": "`headroom unwrap` 명령이 지원 에이전트의 이전 설정을 복원합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Headroom은 큰 도구 출력과 로그를 읽는 에이전트에 맞으며 모델은 외부든 로컬이든 상관없습니다. 짧은 대화나 코드 작업만 할 때는 효과가 적습니다. 전송을 원치 않으면 끄고, 요청이 어디로 가는지 확인한 뒤 자신의 트래픽으로 절감량을 재 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/headroomlabs-ai/headroom) — 기능, 설치, 텔레메트리",
          "[Docs](https://docs.headroomlabs.ai/docs) — 문서",
          "[Local LLM prefill](https://docs.headroomlabs.ai/docs/local-llm-prefill) — 로컬 서버와 사용",
          "[Limitations](https://docs.headroomlabs.ai/docs/limitations) — 압축이 도움이 안 되는 경우",
          "[Terms](https://headroomlabs.ai/terms) — 회사와 텔레메트리 조건",
          "[Privacy](https://headroomlabs.ai/privacy) — 개인정보와 주소",
          "[Releases](https://github.com/headroomlabs-ai/headroom/releases) — 버전 0.46.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Repomix](/ko/power-local-llm/repomix-review) — 모델용 코드 묶기.",
          "[total-agent-memory](/ko/power-local-llm/total-agent-memory-review) — 코딩 에이전트용 기억.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
