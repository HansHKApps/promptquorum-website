// Horizon Review
// Slug: horizon-review
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/horizon.md
// No pictures (owner rule 2026-12-25). No amounts of money are stated, so no currency localisation applies.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://github.com/Thysrael/Horizon",
    "nugget": {
      "angle": "Sample Setup Uses a Cloud Model API",
      "fact": "The README's minimal configuration uses the OpenAI provider with an API key; local scoring needs the provider changed to ollama.",
      "sourceUrl": "https://github.com/Thysrael/Horizon#quick-start",
      "readDate": "2026-12-25"
    },
    "title": "Horizon Review: Sample Setup Uses a Cloud Model API",
    "seoTitle": "Horizon Review: Sample Setup Uses a Cloud Model API",
    "intro": "Horizon is an open-source program that collects items from feeds and forums, lets a language model score them and writes a daily briefing. This review is based on the project's [README](https://github.com/Thysrael/Horizon), its documentation and release notes, checked on 25 December 2026; PromptQuorum has not installed or tested it, and the project website was not read for this review.",
    "metaDescription": "Horizon is an open-source news digest you run yourself. Its sample config calls OpenAI, so set the provider to Ollama to keep scoring on your machine.",
    "twitterDescription": "Horizon review: a self-run AI news digest. The sample config uses a cloud API; a local model needs a config change.",
    "audience": "People who want one scored news briefing from many feeds and are comfortable with a terminal, and who need to know where their reading list is sent.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon ai news radar",
    "targetKeywords": [
      "horizon ai news radar",
      "horizon review",
      "thysrael horizon",
      "horizon ollama",
      "self-hosted ai news digest"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon is a command-line news digest that scores items from many sources with a language model you choose, including a local Ollama model.** **The example configuration in the README points at OpenAI's API, so a local setup needs that changed first.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Horizon run with a local model?",
        "answer": "Yes. The configuration guide documents an `ollama` provider that uses `http://localhost:11434/v1` by default. Your sources are still fetched from the internet.",
        "bullets": [
          "Version 2.0.0, released 24 December 2026.",
          "MIT licence.",
          "Needs Python 3.11.5 or newer, or Docker Compose.",
          "No desktop app is offered in the README."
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
        "label": "Before You Install Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Horizon?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Stated by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Questions",
        "anchor": "limits"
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
            "text": "Horizon turns many feeds into one scored briefing that you generate on your own computer or server."
          },
          {
            "type": "plain-terms",
            "text": "You list your sources, a model rates each item from 0 to 10, and you get the ones above your cut-off with background added."
          }
        ],
        "items": [
          "Maintenance: version 2.0.0 is dated 24 December 2026 and the latest commits 25 December 2026, so no stale-project warning applies.",
          "Sources: Hacker News, RSS, Reddit, Telegram, X, GitHub, financial news and news search.",
          "Output: Markdown files, a GitHub Pages site, email, webhooks or WeChat.",
          "Automation: a built-in MCP server and an agent skill."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project's own repository. No briefing quality, speed or running cost was measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Horizon",
        "content": "**Decide which model receives your items before the first run.**",
        "items": [
          "What a quick start does not stress: the [minimal config](https://github.com/Thysrael/Horizon#quick-start) uses the `openai` provider and an API key; for a local model set `provider` to `ollama`, per the [configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md).",
          "Extra cost or risk for X: the documented routes are the paid Apify service or your own x.com cookies through a browser, where the [cookie guide](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) advises a spare account. Check the platform's terms.",
          "Known limit: the Telegram source reads public channel messages; [an open request](https://github.com/Thysrael/Horizon/issues/191) asks for public groups.",
          "Alternatives: [Feeds Fun](/power-local-llm/feeds-fun-review) or [RSSBox](/power-local-llm/rssbox-review) if you prefer a feed reader to a generated briefing.",
          "What this page adds: model choice, data flow and source limits in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not tested Horizon."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "What Is Horizon?",
        "content": [
          "**Horizon is a Python application that gathers, filters and summarises news according to Processing Profiles you can edit.** A profile is a folder of Markdown and JSON that sets the scoring rubric and the layout of each entry; five profiles are built in.",
          "Before writing an entry, Horizon can merge repeated coverage, limit how many items a category may take, search past briefings and search the web for background. The author maintains it as a spare-time open-source project."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The code is free; you install it from the repository.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "From source",
            "How to get it": "`git clone`, `uv sync`, `uv run horizon-wizard`, then `uv run horizon`"
          },
          {
            "Option": "Docker",
            "How to get it": "`docker compose run --rm horizon`"
          },
          {
            "Option": "Agent skill",
            "How to get it": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "Option": "Website",
            "How to get it": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found in the repository"
          }
        ],
        "note": "A terminal is required. The README names no supported operating systems."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Sources",
        "content": [
          "**Each item below comes from the README or the documentation; none was tested.**"
        ],
        "items": [
          "**Scoring.** Items get a 0 to 10 score against your rubric, and you set the cut-off per profile.",
          "**Providers.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek and several other hosted services, with ordered fallback.",
          "**Delivery.** Multilingual Markdown, GitHub Pages, email, webhooks and WeChat.",
          "**Scheduling.** A disabled GitHub Actions workflow is included as a template."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Item text goes to whichever model you configure.** With a hosted provider that means a third-party API; with Ollama on the same computer, scoring stays there. Sources, web search for background and any delivery channel still use the network.",
          "API keys are read from environment variables or a `.env` file. Optional article extractors such as Firecrawl are hosted services with their own keys. The README also lists paid sponsors, among them third-party model API services; using them is a separate choice about who receives your data."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No privacy policy was found in the repository, and PromptQuorum has not inspected the network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Readers with many feeds** who want a ranked briefing instead of an unread list.",
          "**Developers** who like to edit prompts and rubrics as plain files.",
          "**Self-hosters** who already run Ollama and want the scoring to stay local."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and Open Questions",
        "items": [
          "**Quality.** How well a small local model scores items was not measured by anyone we found.",
          "**Setup.** There is no installer; you need Python or Docker and a configuration file.",
          "**Platforms.** No operating-system support list is published.",
          "**Terms of sources.** Scraping rules of Reddit, X and other sites are your responsibility."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Feeds Fun](/power-local-llm/feeds-fun-review)",
            "Platforms": "Web / self-hosted",
            "License": "BSD-3-Clause",
            "Key difference": "A news reader that tags entries with a language model and scores them with your rules"
          },
          {
            "App": "[RSSBox](/power-local-llm/rssbox-review)",
            "Platforms": "Web / self-hosted",
            "License": "GPL-3.0",
            "Key difference": "An RSS tool that translates, filters and digests feeds"
          }
        ],
        "note": "Check each project's own page for current licence and platforms; none was tested against Horizon."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Horizon free?",
            "a": "The code is MIT-licensed. A hosted model API, Apify or other outside services may bill you separately."
          },
          {
            "q": "Which languages can a briefing be written in?",
            "a": "The `ai.languages` setting chooses them; the documentation lists fixed labels for English, Chinese, Russian and Arabic, and says other language tags still get AI-generated content."
          },
          {
            "q": "Can I upgrade from 1.x without changes?",
            "a": "No. The 2.0.0 notes say the old `filtering` and `version` keys are no longer accepted and point to a migration guide."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Horizon suits people who are happy to configure a command-line tool and want control over what gets into their briefing. The main thing to get right is the model setting, because the sample configuration is a cloud one. If you want a ready-made reading interface, a feed reader is the easier choice."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — features, sources, install steps and licence",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — model providers, including Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — release date and changes",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — how Reddit and X are fetched"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Feeds Fun](/power-local-llm/feeds-fun-review) — A news reader that tags entries with a language model and scores them with your rules.",
          "[RSSBox](/power-local-llm/rssbox-review) — An RSS tool that translates, filters and digests feeds.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Horizon Review: Sample Setup Uses a Cloud Model API",
      "description": "Horizon is an open-source news digest you run yourself. Its sample config calls OpenAI, so set the provider to Ollama to keep scoring on your machine.",
      "url": "https://www.promptquorum.com/power-local-llm/horizon-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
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
          "name": "Horizon"
        },
        {
          "@type": "Thing",
          "name": "AI news digest"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/horizon-review"
      },
      "author": authorRef()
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
          "name": "Horizon Review",
          "item": "https://www.promptquorum.com/power-local-llm/horizon-review"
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
    "title": "Horizon Review: Beispiel-Setup nutzt eine Cloud-API",
    "seoTitle": "Horizon Review: Beispiel-Setup nutzt eine Cloud-API",
    "intro": "Horizon ist ein Open-Source-Programm, das Meldungen aus Feeds und Foren sammelt, sie von einem Sprachmodell bewerten lässt und ein tägliches Briefing schreibt. Diese Review stützt sich auf die [README](https://github.com/Thysrael/Horizon), die Dokumentation und die Versionshinweise, geprüft am 25. Dezember 2026. PromptQuorum hat das Programm weder installiert noch getestet, die Projektwebsite wurde dafür nicht gelesen.",
    "metaDescription": "Horizon ist ein selbst betriebener Open-Source-Nachrichtendigest. Die Beispielkonfiguration ruft OpenAI auf; für lokale Bewertung stellen Sie Ollama ein.",
    "twitterDescription": "Horizon Review: KI-Nachrichtendigest zum Selbstbetrieb. Die Beispielkonfiguration nutzt eine Cloud-API, lokale Modelle brauchen eine Änderung.",
    "audience": "Für Leser, die aus vielen Feeds ein bewertetes Briefing wollen, mit dem Terminal zurechtkommen und wissen müssen, wohin ihre Lektüreliste geschickt wird.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon nachrichten ki",
    "targetKeywords": [
      "horizon nachrichten ki",
      "horizon review",
      "thysrael horizon",
      "horizon ollama",
      "selbst gehosteter ki nachrichtendigest"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon ist ein Nachrichtendigest für die Kommandozeile, der Meldungen aus vielen Quellen mit einem Sprachmodell Ihrer Wahl bewertet, auch mit einem lokalen Ollama-Modell.** **Das Konfigurationsbeispiel der README zeigt auf die API von OpenAI, für den lokalen Betrieb müssen Sie das zuerst ändern.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Horizon mit einem lokalen Modell?",
        "answer": "Ja. Die Konfigurationsanleitung beschreibt den Anbieter `ollama`, der standardmäßig `http://localhost:11434/v1` verwendet. Die Quellen werden weiterhin aus dem Internet geladen.",
        "bullets": [
          "Version 2.0.0, erschienen am 24. Dezember 2026.",
          "MIT-Lizenz.",
          "Benötigt Python 3.11.5 oder neuer, alternativ Docker Compose.",
          "Die README bietet keine Desktop-App an."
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
        "label": "Vor der Installation von Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Horizon?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Fragen",
        "anchor": "limits"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "Horizon macht aus vielen Feeds ein bewertetes Briefing, das Sie auf Ihrem eigenen Rechner oder Server erzeugen."
          },
          {
            "type": "plain-terms",
            "text": "Sie tragen Ihre Quellen ein, ein Modell bewertet jede Meldung von 0 bis 10, und Sie erhalten die Meldungen über Ihrer Schwelle samt Hintergrund."
          }
        ],
        "items": [
          "Pflege: Version 2.0.0 stammt vom 24. Dezember 2026, die letzten Commits vom 25. Dezember 2026; eine Inaktivitätswarnung ist nicht nötig.",
          "Quellen: Hacker News, RSS, Reddit, Telegram, X, GitHub, Finanznachrichten und Nachrichtensuche.",
          "Ausgabe: Markdown-Dateien, eine GitHub-Pages-Seite, E-Mail, Webhooks oder WeChat.",
          "Automatisierung: eingebauter MCP-Server und ein Agent Skill."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Review beruht auf dem Repository des Projekts. Qualität, Tempo und laufende Kosten wurden nicht gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Horizon",
        "content": "**Legen Sie vor dem ersten Lauf fest, welches Modell Ihre Meldungen erhält.**",
        "items": [
          "Was der Schnellstart nicht betont: Die [Minimalkonfiguration](https://github.com/Thysrael/Horizon#quick-start) nutzt den Anbieter `openai` mit API-Schlüssel; für ein lokales Modell setzen Sie laut [Konfigurationsanleitung](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) `provider` auf `ollama`.",
          "Zusatzkosten oder Risiko bei X: Dokumentiert sind der kostenpflichtige Dienst Apify oder Ihre eigenen x.com-Cookies über einen Browser, wobei die [Cookie-Anleitung](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) zu einem Zweitkonto rät. Prüfen Sie die Bedingungen der Plattform.",
          "Bekannte Grenze: Die Telegram-Quelle liest Nachrichten öffentlicher Kanäle; [eine offene Anfrage](https://github.com/Thysrael/Horizon/issues/191) wünscht öffentliche Gruppen.",
          "Alternativen: [Feeds Fun](/de/power-local-llm/feeds-fun-review) oder [RSSBox](/de/power-local-llm/rssbox-review), wenn Sie lieber einen Feedreader als ein erzeugtes Briefing wollen.",
          "Was diese Seite ergänzt: Modellwahl, Datenfluss und Grenzen der Quellen an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Horizon nicht getestet."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "Was ist Horizon?",
        "content": [
          "**Horizon ist eine Python-Anwendung, die Nachrichten nach bearbeitbaren Verarbeitungsprofilen sammelt, filtert und zusammenfasst.** Ein Profil ist ein Ordner aus Markdown und JSON, der Bewertungsmaßstab und Aufbau jedes Eintrags festlegt; fünf Profile sind enthalten.",
          "Vor dem Schreiben kann Horizon doppelte Berichte zusammenführen, die Zahl der Einträge je Kategorie begrenzen, frühere Briefings durchsuchen und im Web nach Hintergrund suchen. Der Autor pflegt es als Open-Source-Projekt in seiner Freizeit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Der Code ist kostenlos; installiert wird aus dem Repository.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Aus dem Quellcode",
            "So bekommen Sie es": "`git clone`, `uv sync`, `uv run horizon-wizard`, dann `uv run horizon`"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "`docker compose run --rm horizon`"
          },
          {
            "Option": "Agent Skill",
            "So bekommen Sie es": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Im Repository keine gefunden"
          }
        ],
        "note": "Ein Terminal ist erforderlich. Die README nennt keine unterstützten Betriebssysteme."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Alle Punkte stammen aus README oder Dokumentation; getestet wurde keiner.**"
        ],
        "items": [
          "**Bewertung.** Jede Meldung erhält nach Ihrem Maßstab 0 bis 10 Punkte; die Schwelle legen Sie je Profil fest.",
          "**Anbieter.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek und weitere gehostete Dienste, mit Ausweichreihenfolge.",
          "**Zustellung.** Mehrsprachiges Markdown, GitHub Pages, E-Mail, Webhooks und WeChat.",
          "**Zeitplan.** Ein deaktivierter GitHub-Actions-Workflow liegt als Vorlage bei."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Der Text der Meldungen geht an das Modell, das Sie einstellen.** Bei einem gehosteten Anbieter ist das eine fremde API; mit Ollama auf demselben Rechner bleibt die Bewertung dort. Quellen, Websuche nach Hintergrund und Zustellwege nutzen weiterhin das Netz.",
          "API-Schlüssel werden aus Umgebungsvariablen oder einer `.env`-Datei gelesen. Optionale Artikel-Extraktoren wie Firecrawl sind gehostete Dienste mit eigenen Schlüsseln. Die README nennt außerdem bezahlte Sponsoren, darunter Anbieter von Modell-API-Zugängen; wer sie nutzt, entscheidet damit auch, wer die Daten erhält."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Im Repository wurde keine Datenschutzerklärung gefunden; PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Leser mit vielen Feeds**, die ein gewichtetes Briefing statt einer ungelesenen Liste wollen.",
          "**Entwickler**, die Prompts und Maßstäbe gern als einfache Dateien bearbeiten.",
          "**Selbst-Hoster**, die bereits Ollama betreiben und die Bewertung lokal halten möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Qualität.** Wie gut ein kleines lokales Modell bewertet, haben wir nirgends gemessen gefunden.",
          "**Einrichtung.** Es gibt kein Installationsprogramm; nötig sind Python oder Docker und eine Konfigurationsdatei.",
          "**Plattformen.** Eine Liste unterstützter Betriebssysteme fehlt.",
          "**Regeln der Quellen.** Für die Scraping-Regeln von Reddit, X und anderen Seiten sind Sie verantwortlich."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Feeds Fun](/de/power-local-llm/feeds-fun-review)",
            "Plattformen": "Web / selbst gehostet",
            "Lizenz": "BSD-3-Clause",
            "Wichtigster Unterschied": "Ein Newsreader, der Einträge mit einem Sprachmodell verschlagwortet und nach Ihren Regeln bewertet"
          },
          {
            "App": "[RSSBox](/de/power-local-llm/rssbox-review)",
            "Plattformen": "Web / selbst gehostet",
            "Lizenz": "GPL-3.0",
            "Wichtigster Unterschied": "Ein RSS-Werkzeug, das Feeds übersetzt, filtert und zusammenfasst"
          }
        ],
        "note": "Aktuelle Lizenz und Plattformen stehen auf den Seiten der Projekte; keines wurde gegen Horizon getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Horizon kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz. Eine gehostete Modell-API, Apify oder andere Dienste können gesondert abrechnen."
          },
          {
            "q": "In welchen Sprachen kann das Briefing erscheinen?",
            "a": "Die Einstellung `ai.languages` legt sie fest; laut Dokumentation gibt es feste Beschriftungen für Englisch, Chinesisch, Russisch und Arabisch; andere Sprachkürzel erhalten dennoch KI-generierte Inhalte."
          },
          {
            "q": "Kann ich von 1.x ohne Änderungen aktualisieren?",
            "a": "Nein. Laut den Hinweisen zu 2.0.0 werden die alten Schlüssel `filtering` und `version` nicht mehr akzeptiert; es gibt eine Migrationsanleitung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Horizon passt zu Menschen, die gern ein Kommandozeilenwerkzeug einrichten und bestimmen wollen, was in ihr Briefing kommt. Entscheidend ist die Modelleinstellung, denn die Beispielkonfiguration nutzt die Cloud. Wer eine fertige Leseoberfläche sucht, ist mit einem Feedreader besser bedient."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — Funktionen, Quellen, Installation und Lizenz",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — Modellanbieter, darunter Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — Erscheinungsdatum und Änderungen",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — wie Reddit und X abgerufen werden"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Feeds Fun](/de/power-local-llm/feeds-fun-review) — Ein Newsreader, der Einträge mit einem Sprachmodell verschlagwortet und nach Ihren Regeln bewertet.",
          "[RSSBox](/de/power-local-llm/rssbox-review) — Ein RSS-Werkzeug, das Feeds übersetzt, filtert und zusammenfasst.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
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
    "title": "Horizon : l'exemple de réglage appelle une API cloud",
    "seoTitle": "Horizon : l'exemple de réglage appelle une API cloud",
    "intro": "Horizon est un programme open source qui rassemble des éléments de flux et de forums, les fait noter par un modèle de langage et rédige un bulletin quotidien. Cet avis s'appuie sur le [README](https://github.com/Thysrael/Horizon), la documentation et les notes de version, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installé ni testé, et le site du projet n'a pas été lu pour cet avis.",
    "metaDescription": "Horizon est un condensé d'actualités open source à héberger soi-même. Son exemple de configuration appelle OpenAI : choisissez Ollama pour rester local.",
    "twitterDescription": "Avis sur Horizon : un condensé d'actualités à exécuter soi-même. L'exemple utilise une API cloud, un modèle local demande un réglage.",
    "audience": "Pour ceux qui veulent un seul résumé noté à partir de nombreux flux, sont à l'aise avec un terminal et veulent savoir où part leur liste de lecture.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon veille ia",
    "targetKeywords": [
      "horizon veille ia",
      "horizon avis",
      "thysrael horizon",
      "horizon ollama",
      "condensé d'actualités ia auto-hébergé"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon est un outil en ligne de commande qui note des actualités de nombreuses sources avec le modèle de votre choix, y compris un modèle Ollama local.** **L'exemple de configuration du README pointe vers l'API d'OpenAI : pour un fonctionnement local, il faut d'abord le modifier.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Horizon fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. Le guide de configuration décrit un fournisseur `ollama` qui utilise par défaut `http://localhost:11434/v1`. Les sources sont toujours téléchargées depuis Internet.",
        "bullets": [
          "Version 2.0.0, publiée le 24 décembre 2026.",
          "Licence MIT.",
          "Demande Python 3.11.5 ou plus récent, ou Docker Compose.",
          "Le README ne propose pas d'application de bureau."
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
        "label": "Avant d'installer Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Horizon ?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions annoncées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
        "anchor": "limits"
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
            "text": "Horizon transforme de nombreux flux en un bulletin noté que vous produisez sur votre ordinateur ou votre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez vos sources, un modèle note chaque élément de 0 à 10, et vous recevez ceux qui dépassent votre seuil, avec du contexte."
          }
        ],
        "items": [
          "Entretien : la version 2.0.0 date du 24 décembre 2026 et les derniers commits du 25 décembre 2026 ; aucune alerte de projet inactif.",
          "Sources : Hacker News, RSS, Reddit, Telegram, X, GitHub, actualités financières et recherche d’actualités.",
          "Sortie : fichiers Markdown, site GitHub Pages, e-mail, webhooks ou WeChat.",
          "Automatisation : serveur MCP intégré et compétence pour agent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "L'avis repose sur le dépôt du projet. Ni la qualité des résumés, ni la vitesse, ni le coût n'ont été mesurés."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Horizon",
        "content": "**Décidez quel modèle recevra vos éléments avant la première exécution.**",
        "items": [
          "Ce que le démarrage rapide ne met pas en avant : la [configuration minimale](https://github.com/Thysrael/Horizon#quick-start) emploie le fournisseur `openai` avec une clé API ; pour un modèle local, le [guide de configuration](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) indique de mettre `provider` à `ollama`.",
          "Coût ou risque pour X : les voies documentées sont le service payant Apify ou vos propres cookies x.com via un navigateur, le [guide des cookies](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) conseillant alors un compte secondaire. Vérifiez les conditions de la plateforme.",
          "Limite connue : la source Telegram lit les messages de canaux publics ; [une demande ouverte](https://github.com/Thysrael/Horizon/issues/191) réclame les groupes publics.",
          "Alternatives : [Feeds Fun](/fr/power-local-llm/feeds-fun-review) ou [RSSBox](/fr/power-local-llm/rssbox-review) si vous préférez un lecteur de flux à un bulletin rédigé.",
          "L'apport de cette page : choix du modèle, flux de données et limites des sources au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a pas testé Horizon."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "Qu'est-ce que Horizon ?",
        "content": [
          "**Horizon est une application Python qui collecte, filtre et résume des actualités selon des profils de traitement modifiables.** Un profil est un dossier de Markdown et de JSON qui fixe la grille de notation et la présentation de chaque entrée ; cinq profils sont fournis.",
          "Avant de rédiger, Horizon peut fusionner les doublons, limiter la place d'une catégorie, chercher dans les bulletins passés et sur le web pour ajouter du contexte. L'auteur l'entretient sur son temps libre."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**Le code est gratuit ; l'installation se fait depuis le dépôt.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Depuis les sources",
            "Comment l'obtenir": "`git clone`, `uv sync`, `uv run horizon-wizard`, puis `uv run horizon`"
          },
          {
            "Option": "Docker",
            "Comment l'obtenir": "`docker compose run --rm horizon`"
          },
          {
            "Option": "Compétence agent",
            "Comment l'obtenir": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "Aucune trouvée dans le dépôt"
          }
        ],
        "note": "Un terminal est nécessaire. Le README ne cite aucun système d'exploitation pris en charge."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par les sources",
        "content": [
          "**Chaque point vient du README ou de la documentation ; aucun n'a été testé.**"
        ],
        "items": [
          "**Notation.** Chaque élément reçoit une note de 0 à 10 selon votre grille ; le seuil se règle par profil.",
          "**Fournisseurs.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek et d’autres services hébergés, avec ordre de repli.",
          "**Diffusion.** Markdown multilingue, GitHub Pages, e-mail, webhooks et WeChat.",
          "**Planification.** Un workflow GitHub Actions désactivé sert de modèle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le texte des éléments part vers le modèle configuré.** Avec un fournisseur hébergé, c'est une API tierce ; avec Ollama sur la même machine, la notation y reste. Les sources, la recherche web de contexte et la diffusion utilisent toujours le réseau.",
          "Les clés API sont lues dans des variables d'environnement ou un fichier `.env`. Les extracteurs d'articles optionnels comme Firecrawl sont des services hébergés avec leurs propres clés. Le README cite aussi des sponsors payants, dont des fournisseurs d'accès à des API de modèles ; les utiliser revient à choisir qui reçoit vos données."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Aucune politique de confidentialité n'a été trouvée dans le dépôt, et PromptQuorum n'a pas examiné le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les lecteurs aux nombreux flux** qui veulent un bulletin classé plutôt qu’une liste non lue.",
          "**Les développeurs** qui aiment modifier prompts et grilles dans de simples fichiers.",
          "**Les auto-hébergeurs** qui utilisent déjà Ollama et veulent une notation locale."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Qualité.** Nous n’avons trouvé aucune mesure de la notation par un petit modèle local.",
          "**Installation.** Pas d’installateur : il faut Python ou Docker et un fichier de configuration.",
          "**Plateformes.** Aucune liste de systèmes pris en charge.",
          "**Règles des sources.** Le respect des règles de collecte de Reddit, X et autres vous incombe."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Feeds Fun](/fr/power-local-llm/feeds-fun-review)",
            "Plateformes": "Web / auto-hébergé",
            "Licence": "BSD-3-Clause",
            "Différence principale": "Un lecteur qui étiquette les articles avec un modèle de langage et les note selon vos règles"
          },
          {
            "Application": "[RSSBox](/fr/power-local-llm/rssbox-review)",
            "Plateformes": "Web / auto-hébergé",
            "Licence": "GPL-3.0",
            "Différence principale": "Un outil RSS qui traduit, filtre et résume les flux"
          }
        ],
        "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n'a été comparé à Horizon par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Horizon est-il gratuit ?",
            "a": "Le code est sous licence MIT. Une API de modèle hébergée, Apify ou d'autres services peuvent facturer à part."
          },
          {
            "q": "Dans quelles langues le bulletin peut-il être écrit ?",
            "a": "Le réglage `ai.languages` les choisit ; la documentation indique des libellés fixes en anglais, chinois, russe et arabe ; les autres langues reçoivent tout de même un contenu généré par IA."
          },
          {
            "q": "Peut-on passer de la 1.x sans rien changer ?",
            "a": "Non. Les notes de la 2.0.0 indiquent que les anciennes clés `filtering` et `version` ne sont plus acceptées et renvoient à un guide de migration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Horizon convient à qui accepte de configurer un outil en ligne de commande et veut maîtriser le contenu de son bulletin. Le point à régler avant tout est le modèle, car l'exemple fourni est un réglage cloud. Pour une interface de lecture prête à l'emploi, un lecteur de flux est plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — fonctions, sources, installation et licence",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — fournisseurs de modèles, dont Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — date de sortie et changements",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — mode de collecte de Reddit et X"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Feeds Fun](/fr/power-local-llm/feeds-fun-review) — Un lecteur qui étiquette les articles avec un modèle de langage et les note selon vos règles.",
          "[RSSBox](/fr/power-local-llm/rssbox-review) — Un outil RSS qui traduit, filtre et résume les flux.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "Horizon: la configuración de ejemplo usa una API nube",
    "seoTitle": "Horizon: la configuración de ejemplo usa una API nube",
    "intro": "Horizon es un programa de código abierto que reúne entradas de fuentes y foros, deja que un modelo de lenguaje las puntúe y redacta un boletín diario. Este análisis se basa en el [README](https://github.com/Thysrael/Horizon), la documentación y las notas de versión, consultados el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado, y el sitio del proyecto no se leyó para este análisis.",
    "metaDescription": "Horizon es un resumen de noticias de código abierto que ejecuta usted. Su ejemplo de configuración llama a OpenAI; elija Ollama para puntuar en local.",
    "twitterDescription": "Análisis de Horizon: resumen de noticias que ejecuta usted mismo. El ejemplo usa una API en la nube; un modelo local requiere un ajuste.",
    "audience": "Para quien quiere un único resumen puntuado a partir de muchas fuentes, maneja la terminal y necesita saber adónde se envía su lista de lectura.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon noticias ia",
    "targetKeywords": [
      "horizon noticias ia",
      "horizon análisis",
      "thysrael horizon",
      "horizon ollama",
      "resumen de noticias ia autoalojado"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon es un resumen de noticias para la línea de comandos que puntúa entradas de muchas fuentes con el modelo que elijas, incluido un modelo local de Ollama.** **El ejemplo de configuración del README apunta a la API de OpenAI, así que para trabajar en local hay que cambiarlo primero.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Horizon con un modelo local?",
        "answer": "Sí. La guía de configuración describe un proveedor `ollama` que usa por defecto `http://localhost:11434/v1`. Las fuentes se siguen descargando de Internet.",
        "bullets": [
          "Versión 2.0.0, publicada el 24 de diciembre de 2026.",
          "Licencia MIT.",
          "Necesita Python 3.11.5 o superior, o Docker Compose.",
          "El README no ofrece aplicación de escritorio."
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
        "label": "Antes de instalar Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Horizon?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que indican las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "A quién le sirve",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y preguntas abiertas",
        "anchor": "limits"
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
            "text": "Horizon convierte muchas fuentes en un boletín puntuado que generas en tu propio equipo o servidor."
          },
          {
            "type": "plain-terms",
            "text": "Indicas tus fuentes, un modelo puntúa cada entrada de 0 a 10 y recibes las que superan tu umbral, con contexto añadido."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.0.0 es del 24 de diciembre de 2026 y los últimos commits del 25 de diciembre de 2026; no corresponde aviso de proyecto parado.",
          "Fuentes: Hacker News, RSS, Reddit, Telegram, X, GitHub, noticias financieras y búsqueda de noticias.",
          "Salida: archivos Markdown, un sitio en GitHub Pages, correo, webhooks o WeChat.",
          "Automatización: servidor MCP integrado y una habilidad para agentes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "El análisis se apoya en el repositorio del proyecto. No se midieron la calidad, la velocidad ni el coste."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Horizon",
        "content": "**Decide qué modelo recibirá tus entradas antes de la primera ejecución.**",
        "items": [
          "Lo que el inicio rápido no destaca: la [configuración mínima](https://github.com/Thysrael/Horizon#quick-start) usa el proveedor `openai` con clave API; para un modelo local, la [guía de configuración](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) indica poner `provider` en `ollama`.",
          "Coste o riesgo en X: las vías documentadas son el servicio de pago Apify o tus propias cookies de x.com en un navegador, y la [guía de cookies](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) aconseja una cuenta secundaria. Revisa las condiciones de la plataforma.",
          "Límite conocido: la fuente de Telegram lee mensajes de canales públicos; [una petición abierta](https://github.com/Thysrael/Horizon/issues/191) pide grupos públicos.",
          "Alternativas: [Feeds Fun](/es/power-local-llm/feeds-fun-review) o [RSSBox](/es/power-local-llm/rssbox-review) si prefieres un lector de fuentes a un boletín redactado.",
          "Lo que aporta esta página: elección del modelo, flujo de datos y límites de las fuentes en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha probado Horizon."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "¿Qué es Horizon?",
        "content": [
          "**Horizon es una aplicación en Python que recopila, filtra y resume noticias según perfiles de procesamiento editables.** Un perfil es una carpeta con Markdown y JSON que fija el baremo y el formato de cada entrada; incluye cinco perfiles.",
          "Antes de redactar puede unir coberturas repetidas, limitar el espacio de cada categoría, buscar en boletines anteriores y en la web para añadir contexto. El autor lo mantiene en su tiempo libre."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El código es gratuito; se instala desde el repositorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Desde el código",
            "Cómo conseguirlo": "`git clone`, `uv sync`, `uv run horizon-wizard` y `uv run horizon`"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "`docker compose run --rm horizon`"
          },
          {
            "Opción": "Habilidad de agente",
            "Cómo conseguirlo": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró en el repositorio"
          }
        ],
        "note": "Se necesita una terminal. El README no nombra sistemas operativos compatibles."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que indican las fuentes",
        "content": [
          "**Cada punto procede del README o de la documentación; ninguno se ha probado.**"
        ],
        "items": [
          "**Puntuación.** Cada entrada recibe de 0 a 10 según tu baremo; el umbral se fija por perfil.",
          "**Proveedores.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek y otros servicios alojados, con orden de reserva.",
          "**Entrega.** Markdown multilingüe, GitHub Pages, correo, webhooks y WeChat.",
          "**Programación.** Incluye como plantilla un flujo de GitHub Actions desactivado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El texto de las entradas va al modelo que configures.** Con un proveedor alojado es una API ajena; con Ollama en el mismo equipo, la puntuación se queda allí. Las fuentes, la búsqueda web de contexto y la entrega siguen usando la red.",
          "Las claves API se leen de variables de entorno o de un archivo `.env`. Los extractores opcionales como Firecrawl son servicios alojados con sus propias claves. El README también nombra patrocinadores de pago, entre ellos proveedores de acceso a API de modelos; usarlos es decidir quién recibe tus datos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No se encontró política de privacidad en el repositorio y PromptQuorum no ha inspeccionado el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "A quién le sirve",
        "items": [
          "**Lectores con muchas fuentes** que quieren un boletín ordenado en lugar de una lista sin leer.",
          "**Desarrolladores** que prefieren editar prompts y baremos como archivos sencillos.",
          "**Autoalojadores** que ya usan Ollama y quieren puntuar en local."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Calidad.** No encontramos mediciones de cómo puntúa un modelo local pequeño.",
          "**Instalación.** No hay instalador: hacen falta Python o Docker y un archivo de configuración.",
          "**Plataformas.** No se publica una lista de sistemas compatibles.",
          "**Condiciones de las fuentes.** Cumplir las reglas de Reddit, X y otros sitios es responsabilidad tuya."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Feeds Fun](/es/power-local-llm/feeds-fun-review)",
            "Plataformas": "Web / autoalojado",
            "Licencia": "BSD-3-Clause",
            "Diferencia principal": "Un lector que etiqueta entradas con un modelo de lenguaje y las puntúa con tus reglas"
          },
          {
            "Aplicación": "[RSSBox](/es/power-local-llm/rssbox-review)",
            "Plataformas": "Web / autoalojado",
            "Licencia": "GPL-3.0",
            "Diferencia principal": "Una herramienta RSS que traduce, filtra y resume fuentes"
          }
        ],
        "note": "Consulta la licencia y las plataformas actuales en la página de cada proyecto; ninguno se probó frente a Horizon."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Horizon es gratis?",
            "a": "El código tiene licencia MIT. Una API de modelo alojada, Apify u otros servicios pueden cobrar aparte."
          },
          {
            "q": "¿En qué idiomas puede salir el boletín?",
            "a": "Lo decide el ajuste `ai.languages`; la documentación indica etiquetas fijas en inglés, chino, ruso y árabe; otros idiomas reciben igualmente contenido generado por IA."
          },
          {
            "q": "¿Puedo actualizar desde 1.x sin cambios?",
            "a": "No. Las notas de la 2.0.0 dicen que las claves antiguas `filtering` y `version` ya no se aceptan y remiten a una guía de migración."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Horizon encaja con quien no teme configurar una herramienta de línea de comandos y quiere decidir qué entra en su boletín. Lo primero es el ajuste del modelo, porque el ejemplo es de nube. Para una interfaz de lectura lista para usar, un lector de fuentes es más sencillo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — funciones, fuentes, instalación y licencia",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — proveedores de modelos, incluido Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — fecha de publicación y cambios",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — cómo se obtienen Reddit y X"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Feeds Fun](/es/power-local-llm/feeds-fun-review) — Un lector que etiqueta entradas con un modelo de lenguaje y las puntúa con tus reglas.",
          "[RSSBox](/es/power-local-llm/rssbox-review) — Una herramienta RSS que traduce, filtra y resume fuentes.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Horizon: a configuração de exemplo usa API em nuvem",
    "seoTitle": "Horizon: a configuração de exemplo usa API em nuvem",
    "intro": "O Horizon é um programa de código aberto que reúne itens de feeds e fóruns, deixa um modelo de linguagem pontuá-los e escreve um boletim diário. Esta análise se baseia no [README](https://github.com/Thysrael/Horizon), na documentação e nas notas de versão, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o programa, e o site do projeto não foi lido para esta análise.",
    "metaDescription": "O Horizon é um resumo de notícias de código aberto que você mesmo executa. O exemplo de configuração chama a OpenAI; use o Ollama para pontuar no PC.",
    "twitterDescription": "Análise do Horizon: resumo de notícias que você roda. O exemplo usa uma API em nuvem; um modelo local exige um ajuste.",
    "audience": "Para quem quer um único resumo pontuado a partir de muitas fontes, usa o terminal e precisa saber para onde vai a sua lista de leitura.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon notícias ia",
    "targetKeywords": [
      "horizon notícias ia",
      "horizon análise",
      "thysrael horizon",
      "horizon ollama",
      "resumo de notícias ia auto-hospedado"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Horizon é um resumo de notícias para linha de comando que pontua itens de muitas fontes com o modelo que você escolher, inclusive um modelo local do Ollama.** **O exemplo de configuração do README aponta para a API da OpenAI, então para rodar localmente é preciso mudar isso antes.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Horizon funciona com um modelo local?",
        "answer": "Sim. O guia de configuração descreve o provedor `ollama`, que usa por padrão `http://localhost:11434/v1`. As fontes continuam sendo baixadas da internet.",
        "bullets": [
          "Versão 2.0.0, lançada em 24 de dezembro de 2026.",
          "Licença MIT.",
          "Precisa de Python 3.11.5 ou mais novo, ou Docker Compose.",
          "O README não oferece aplicativo de desktop."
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
        "label": "Antes de instalar o Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Horizon?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos informados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e perguntas em aberto",
        "anchor": "limits"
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
            "text": "O Horizon transforma muitos feeds em um boletim pontuado que você gera no próprio computador ou servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você informa as fontes, um modelo dá nota de 0 a 10 a cada item e você recebe os que passam do seu corte, com contexto."
          }
        ],
        "items": [
          "Manutenção: a versão 2.0.0 é de 24 de dezembro de 2026 e os últimos commits de 25 de dezembro de 2026; não cabe aviso de projeto parado.",
          "Fontes: Hacker News, RSS, Reddit, Telegram, X, GitHub, notícias financeiras e busca de notícias.",
          "Saída: arquivos Markdown, site no GitHub Pages, e-mail, webhooks ou WeChat.",
          "Automação: servidor MCP embutido e uma habilidade para agentes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A análise se apoia no repositório do projeto. Qualidade, velocidade e custo não foram medidos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Horizon",
        "content": "**Decida qual modelo vai receber os seus itens antes da primeira execução.**",
        "items": [
          "O que o início rápido não destaca: a [configuração mínima](https://github.com/Thysrael/Horizon#quick-start) usa o provedor `openai` com chave de API; para um modelo local, o [guia de configuração](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) manda definir `provider` como `ollama`.",
          "Custo ou risco no X: os caminhos documentados são o serviço pago Apify ou os seus próprios cookies do x.com em um navegador, e o [guia de cookies](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) recomenda uma conta secundária. Confira os termos da plataforma.",
          "Limite conhecido: a fonte do Telegram lê mensagens de canais públicos; [um pedido aberto](https://github.com/Thysrael/Horizon/issues/191) solicita grupos públicos.",
          "Alternativas: [Feeds Fun](/pt/power-local-llm/feeds-fun-review) ou [RSSBox](/pt/power-local-llm/rssbox-review), se você prefere um leitor de feeds a um boletim redigido.",
          "O que esta página acrescenta: escolha do modelo, fluxo de dados e limites das fontes em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não testou o Horizon."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "O que é o Horizon?",
        "content": [
          "**O Horizon é um aplicativo em Python que coleta, filtra e resume notícias conforme perfis de processamento editáveis.** Um perfil é uma pasta de Markdown e JSON que define o critério de nota e o formato de cada item; há cinco perfis prontos.",
          "Antes de escrever, ele pode unir coberturas repetidas, limitar o espaço de cada categoria, buscar em boletins anteriores e na web para dar contexto. O autor mantém o projeto no tempo livre."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O código é gratuito; a instalação é feita a partir do repositório.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "A partir do código",
            "Como obter": "`git clone`, `uv sync`, `uv run horizon-wizard` e `uv run horizon`"
          },
          {
            "Opção": "Docker",
            "Como obter": "`docker compose run --rm horizon`"
          },
          {
            "Opção": "Habilidade de agente",
            "Como obter": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "Opção": "Site",
            "Como obter": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada no repositório"
          }
        ],
        "note": "É necessário um terminal. O README não cita sistemas operacionais compatíveis."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos informados pelas fontes",
        "content": [
          "**Todos os itens vêm do README ou da documentação; nenhum foi testado.**"
        ],
        "items": [
          "**Pontuação.** Cada item recebe de 0 a 10 conforme o seu critério; o corte é definido por perfil.",
          "**Provedores.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek e outros serviços hospedados, com ordem de reserva.",
          "**Entrega.** Markdown multilíngue, GitHub Pages, e-mail, webhooks e WeChat.",
          "**Agendamento.** Há um fluxo do GitHub Actions desativado como modelo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O texto dos itens vai para o modelo que você configurar.** Com um provedor hospedado, é uma API de terceiros; com o Ollama no mesmo computador, a pontuação fica nele. Fontes, busca web de contexto e entrega continuam usando a rede.",
          "As chaves de API são lidas de variáveis de ambiente ou de um arquivo `.env`. Extratores opcionais como o Firecrawl são serviços hospedados com chaves próprias. O README também cita patrocinadores pagos, entre eles provedores de acesso a APIs de modelos; usá-los é escolher quem recebe os seus dados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não foi encontrada política de privacidade no repositório, e a PromptQuorum não inspecionou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Leitores com muitos feeds** que querem um boletim ordenado em vez de uma lista não lida.",
          "**Desenvolvedores** que gostam de editar prompts e critérios em arquivos simples.",
          "**Quem hospeda por conta própria** e já usa o Ollama para manter a pontuação local."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e perguntas em aberto",
        "items": [
          "**Qualidade.** Não encontramos medições de como um modelo local pequeno pontua.",
          "**Instalação.** Não há instalador: são necessários Python ou Docker e um arquivo de configuração.",
          "**Plataformas.** Não há lista publicada de sistemas compatíveis.",
          "**Regras das fontes.** Cumprir as regras de coleta do Reddit, X e outros é responsabilidade sua."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Feeds Fun](/pt/power-local-llm/feeds-fun-review)",
            "Plataformas": "Web / auto-hospedado",
            "Licença": "BSD-3-Clause",
            "Principal diferença": "Um leitor que marca itens com um modelo de linguagem e pontua pelas suas regras"
          },
          {
            "Aplicativo": "[RSSBox](/pt/power-local-llm/rssbox-review)",
            "Plataformas": "Web / auto-hospedado",
            "Licença": "GPL-3.0",
            "Principal diferença": "Uma ferramenta RSS que traduz, filtra e resume feeds"
          }
        ],
        "note": "Confira licença e plataformas na página de cada projeto; nenhum foi testado contra o Horizon."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Horizon é gratuito?",
            "a": "O código tem licença MIT. Uma API de modelo hospedada, o Apify ou outros serviços podem cobrar à parte."
          },
          {
            "q": "Em quais idiomas o boletim pode sair?",
            "a": "A opção `ai.languages` define isso; a documentação indica rótulos fixos em inglês, chinês, russo e árabe; outros idiomas ainda recebem conteúdo gerado por IA."
          },
          {
            "q": "Posso atualizar da 1.x sem mudanças?",
            "a": "Não. As notas da 2.0.0 dizem que as chaves antigas `filtering` e `version` não são mais aceitas e indicam um guia de migração."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Horizon serve para quem não se importa em configurar uma ferramenta de linha de comando e quer decidir o que entra no boletim. O primeiro passo é ajustar o modelo, porque o exemplo é de nuvem. Para uma interface de leitura pronta, um leitor de feeds é mais simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — recursos, fontes, instalação e licença",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — provedores de modelos, incluindo o Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — data de lançamento e mudanças",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — como Reddit e X são acessados"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Feeds Fun](/pt/power-local-llm/feeds-fun-review) — Um leitor que marca itens com um modelo de linguagem e pontua pelas suas regras.",
          "[RSSBox](/pt/power-local-llm/rssbox-review) — Uma ferramenta RSS que traduz, filtra e resume feeds.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Horizonレビュー：設定例はクラウドAPIを使います",
    "seoTitle": "Horizonレビュー：設定例はクラウドAPIを使います",
    "intro": "Horizonは、フィードや掲示板の記事を集め、言語モデルに採点させて毎日のまとめを書くオープンソースのプログラムです。このレビューは2026年12月25日に確認した[README](https://github.com/Thysrael/Horizon/blob/main/README_ja.md)、ドキュメント、リリースノートに基づきます。PromptQuorumはインストールも検証もしておらず、プロジェクトの公式サイトは今回読んでいません。",
    "metaDescription": "Horizonは自分で動かすオープンソースのニュース要約ツールです。設定例はOpenAIのAPIを呼ぶため、ローカルで採点するにはOllamaへの切り替えが必要です。",
    "twitterDescription": "Horizonレビュー：自分で動かすAIニュース要約。設定例はクラウドAPIで、ローカルモデルには設定変更が必要です。",
    "audience": "多数のフィードを1本の採点済みまとめにしたい、ターミナルに抵抗がない、読む情報がどこへ送られるかを知りたい人向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon ニュース ai",
    "targetKeywords": [
      "horizon ニュース ai",
      "horizon レビュー",
      "thysrael horizon",
      "horizon ollama",
      "ai ニュース要約 セルフホスト"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizonは、ローカルのOllamaモデルを含む任意の言語モデルで多数の情報源の記事を採点する、コマンドライン型のニュース要約ツールです。** **READMEの設定例はOpenAIのAPIを指しているため、ローカルで使うには先に変更が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Horizonはローカルモデルで動きますか？",
        "answer": "はい。設定ガイドには`ollama`プロバイダーがあり、既定で`http://localhost:11434/v1`を使います。情報源の取得にはインターネットが必要です。",
        "bullets": [
          "バージョン2.0.0、2026年12月24日公開。",
          "MITライセンス。",
          "Python 3.11.5以降、またはDocker Composeが必要。",
          "READMEにデスクトップアプリの案内はありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Horizonをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Horizonとは",
        "anchor": "what-is-horizon"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未解決の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Horizonは多数のフィードを、自分のPCやサーバーで生成する採点付きのまとめに変えます。"
          },
          {
            "type": "plain-terms",
            "text": "情報源を登録するとモデルが各記事を0〜10で採点し、基準を超えた記事が背景説明つきで届きます。"
          }
        ],
        "items": [
          "更新状況：2.0.0は2026年12月24日、最新コミットは2026年12月25日で、更新停止の警告は不要です。",
          "情報源：Hacker News、RSS、Reddit、Telegram、X、GitHub、金融ニュース、ニュース検索。",
          "出力：Markdownファイル、GitHub Pages、メール、Webhook、WeChat。",
          "自動化：内蔵MCPサーバーとエージェントスキル。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューはプロジェクトのリポジトリに基づきます。要約の品質、速度、運用費は計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Horizonをインストールする前に",
        "content": "**初回実行の前に、記事をどのモデルに送るかを決めてください。**",
        "items": [
          "簡単な手順で目立たない点：[最小構成](https://github.com/Thysrael/Horizon#quick-start)は`openai`プロバイダーとAPIキーを使います。ローカルモデルには[設定ガイド](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md)のとおり`provider`を`ollama`にします。",
          "Xの費用とリスク：記載された方法は有料のApifyか、ブラウザーで自分のx.comのCookieを使う方法で、[Cookieの手引き](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md)はサブアカウントを勧めています。利用規約を確認してください。",
          "既知の制限：Telegramは公開チャンネルの投稿を読みます。公開グループ対応は[未解決の要望](https://github.com/Thysrael/Horizon/issues/191)です。",
          "代替：生成されたまとめより閲覧型が好みなら[Feeds Fun](/ja/power-local-llm/feeds-fun-review)や[RSSBox](/ja/power-local-llm/rssbox-review)があります。",
          "このページの補足：モデル選択、データの流れ、情報源の制限を1か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはHorizonを検証していません。"
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "Horizonとは",
        "content": [
          "**Horizonは、編集できる処理プロファイルに沿ってニュースを収集・選別・要約するPythonアプリです。** プロファイルは採点基準と各項目の体裁を決めるMarkdownとJSONのフォルダーで、5種類が付属します。",
          "重複記事の統合、分野ごとの件数制限、過去のまとめやWebの検索による背景補足ができます。作者が余暇で保守するオープンソースプロジェクトです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コードは無料で、リポジトリからインストールします。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ソースから",
            "入手方法": "`git clone`、`uv sync`、`uv run horizon-wizard`、`uv run horizon`"
          },
          {
            "項目": "Docker",
            "入手方法": "`docker compose run --rm horizon`"
          },
          {
            "項目": "エージェントスキル",
            "入手方法": "`npx skills add Thysrael/Horizon --skill horizon -g`（Node.js 22.20以降）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Thysrael/Horizon/blob/main/README_ja.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "リポジトリ内には見つかりません"
          }
        ],
        "note": "ターミナル操作が必要です。READMEに対応OSの記載はありません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEとドキュメントの記載で、いずれも未検証です。**"
        ],
        "items": [
          "**採点。** 自分の基準で0〜10点をつけ、しきい値はプロファイルごとに設定します。",
          "**プロバイダー。** Ollama、OpenAI、Anthropic、Gemini、Azure OpenAI、DeepSeekなど。代替順も指定できます。",
          "**配信。** 多言語Markdown、GitHub Pages、メール、Webhook、WeChat。",
          "**定期実行。** 無効状態のGitHub Actionsワークフローがひな形として付属します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**記事の本文は設定したモデルに送られます。** ホスト型なら外部API、同じPC上のOllamaなら採点はPC内で完結します。情報源の取得、背景のWeb検索、配信には引き続き通信が必要です。",
          "APIキーは環境変数か`.env`ファイルから読み込みます。Firecrawlなど任意の本文抽出は、専用キーを使う外部サービスです。READMEには有料スポンサーも掲載され、モデルAPIの提供事業者が含まれます。利用すればデータの受け手も変わります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリにプライバシーポリシーは見つからず、PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**フィードが多い人**：未読一覧ではなく順位付きのまとめが欲しい場合。",
          "**開発者**：プロンプトや基準をテキストファイルで調整したい場合。",
          "**セルフホスト派**：Ollamaを運用中で、採点をローカルに保ちたい場合。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未解決の点",
        "items": [
          "**品質。** 小型ローカルモデルの採点精度を測った資料は見つかりませんでした。",
          "**導入。** インストーラーはなく、PythonかDockerと設定ファイルが必要です。",
          "**対応環境。** 対応OSの一覧は公開されていません。",
          "**情報源の規約。** RedditやXなどの取得ルールの遵守は利用者の責任です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Feeds Fun](/ja/power-local-llm/feeds-fun-review)",
            "対応環境": "Web / セルフホスト",
            "ライセンス": "BSD-3-Clause",
            "主な違い": "言語モデルで記事にタグを付け、自分のルールで採点するニュースリーダー"
          },
          {
            "アプリ": "[RSSBox](/ja/power-local-llm/rssbox-review)",
            "対応環境": "Web / セルフホスト",
            "ライセンス": "GPL-3.0",
            "主な違い": "フィードを翻訳・選別・要約するRSSツール"
          }
        ],
        "note": "ライセンスと対応環境は各プロジェクトのページで確認してください。Horizonとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Horizonは無料ですか？",
            "a": "コードはMITライセンスです。ホスト型モデルAPIやApifyなどの利用料は別途かかる場合があります。"
          },
          {
            "q": "まとめは何語で作れますか？",
            "a": "`ai.languages`で指定します。ドキュメントによると固定ラベルは英語、中国語、ロシア語、アラビア語で、他の言語タグでも本文はAIが生成します。"
          },
          {
            "q": "1.xからそのまま更新できますか？",
            "a": "できません。2.0.0の案内では旧キー`filtering`と`version`は受け付けられず、移行ガイドがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "コマンドライン型の設定を苦にせず、まとめに何を載せるかを自分で決めたい人に向いています。設定例がクラウド向けなので、最初にモデル設定を見直してください。すぐ使える閲覧画面が欲しい場合はフィードリーダーが手軽です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — 機能、情報源、導入手順、ライセンス",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — Ollamaを含むモデルプロバイダー",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — 公開日と変更点",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — RedditとXの取得方法"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Feeds Fun](/ja/power-local-llm/feeds-fun-review) — 言語モデルで記事にタグを付け、自分のルールで採点するニュースリーダー。",
          "[RSSBox](/ja/power-local-llm/rssbox-review) — フィードを翻訳・選別・要約するRSSツール。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Horizon 评测：示例配置调用的是云端 API",
    "seoTitle": "Horizon 评测：示例配置调用的是云端 API",
    "intro": "Horizon 是一个开源程序，从订阅源和论坛收集内容，让语言模型打分，并生成每日简报。本评测依据 2026年12月25日 查阅的 [README](https://github.com/Thysrael/Horizon/blob/main/README_zh.md)、文档和发布说明。PromptQuorum 未安装或测试该程序，本次也没有阅读项目官网。",
    "metaDescription": "Horizon 是需要自行运行的开源资讯简报工具。README 的示例配置调用 OpenAI 接口；若想在本机完成打分，需要把模型提供方改为 Ollama。",
    "twitterDescription": "Horizon 评测：自行运行的资讯简报工具。示例配置使用云端 API，改用本地模型需要调整设置。",
    "audience": "适合想把大量订阅源汇成一份打分简报、能使用终端、并想知道阅读内容会发往哪里的人。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon ai 资讯",
    "targetKeywords": [
      "horizon ai 资讯",
      "horizon 评测",
      "thysrael horizon",
      "horizon ollama",
      "自托管 ai 资讯简报"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon 是命令行资讯简报工具，可用你选择的语言模型（包括本地 Ollama 模型）为多来源内容打分。** **README 中的示例配置指向 OpenAI 接口，想在本地运行需要先改掉。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Horizon 能用本地模型吗？",
        "answer": "可以。配置指南提供 `ollama` 提供方，默认使用 `http://localhost:11434/v1`。订阅来源仍需联网获取。",
        "bullets": [
          "版本 2.0.0，发布于 2026年12月24日。",
          "MIT 许可证。",
          "需要 Python 3.11.5 及以上，或 Docker Compose。",
          "README 没有提供桌面应用。"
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
        "label": "安装 Horizon 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Horizon？",
        "anchor": "what-is-horizon"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源中说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未解问题",
        "anchor": "limits"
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
            "text": "Horizon 把大量订阅源变成一份在自己电脑或服务器上生成的打分简报。"
          },
          {
            "type": "plain-terms",
            "text": "填好来源后，模型给每条内容打 0 到 10 分，超过阈值的条目会附带背景发给你。"
          }
        ],
        "items": [
          "维护情况：2.0.0 版发布于 2026年12月24日，最新提交为 2026年12月25日，无需停更提示。",
          "来源：Hacker News、RSS、Reddit、Telegram、X、GitHub、财经新闻和新闻搜索。",
          "输出：Markdown 文件、GitHub Pages 站点、邮件、Webhook 或微信。",
          "自动化：内置 MCP 服务器和代理技能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测以项目仓库为依据，未测量简报质量、速度或运行成本。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Horizon 之前",
        "content": "**首次运行前，先决定由哪个模型接收你的内容。**",
        "items": [
          "快速上手中不显眼的一点：[最简配置](https://github.com/Thysrael/Horizon#quick-start)使用 `openai` 提供方和 API 密钥；本地模型需按[配置指南](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md)把 `provider` 设为 `ollama`。",
          "X 来源的费用与风险：文档给出的方式是付费服务 Apify，或在浏览器中使用自己的 x.com Cookie，[Cookie 指南](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md)建议使用备用账号。请核对平台条款。",
          "已知限制：Telegram 来源读取公开频道消息；支持公开群组仍是[未关闭的需求](https://github.com/Thysrael/Horizon/issues/191)。",
          "替代方案：若更喜欢阅读器而非生成的简报，可看 [Feeds Fun](/zh/power-local-llm/feeds-fun-review) 或 [RSSBox](/zh/power-local-llm/rssbox-review)。",
          "本页补充：把模型选择、数据流向和来源限制放在一处说明。"
        ],
        "note": "查阅日期 2026年12月25日；PromptQuorum 未测试 Horizon。"
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "什么是 Horizon？",
        "content": [
          "**Horizon 是一个 Python 应用，按可编辑的处理配置来收集、筛选和总结资讯。** 每个配置是一个包含 Markdown 和 JSON 的文件夹，规定打分标准和条目版式，内置五个。",
          "写条目前，它可以合并重复报道、限制各类别数量、检索过往简报并上网查找背景。作者利用业余时间维护这个开源项目。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**代码免费，需从仓库安装。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "源码安装",
            "获取方式": "`git clone`、`uv sync`、`uv run horizon-wizard`，再运行 `uv run horizon`"
          },
          {
            "项目": "Docker",
            "获取方式": "`docker compose run --rm horizon`"
          },
          {
            "项目": "代理技能",
            "获取方式": "`npx skills add Thysrael/Horizon --skill horizon -g`（Node.js 22.20+）"
          },
          {
            "项目": "官方网站",
            "获取方式": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Thysrael/Horizon/blob/main/README_zh.md)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "仓库中未找到"
          }
        ],
        "note": "需要使用终端。README 未列出支持的操作系统。"
      },
      "features": {
        "id": "key-features",
        "title": "来源中说明的功能",
        "content": [
          "**以下内容来自 README 或文档，均未经测试。**"
        ],
        "items": [
          "**打分。** 按你的标准给 0 到 10 分，阈值按配置分别设置。",
          "**模型提供方。** Ollama、OpenAI、Anthropic、Gemini、Azure OpenAI、DeepSeek 等，可设置备用顺序。",
          "**投递。** 多语言 Markdown、GitHub Pages、邮件、Webhook 和微信。",
          "**定时。** 附带一个默认停用的 GitHub Actions 工作流模板。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**内容文本会发送给你配置的模型。** 使用托管服务时是第三方接口；使用同一台电脑上的 Ollama 时，打分留在本机。抓取来源、联网查背景和投递仍需网络。",
          "API 密钥从环境变量或 `.env` 文件读取。Firecrawl 等可选正文提取器是使用独立密钥的托管服务。README 还列有付费赞助商，其中包括模型接口服务商；使用它们等于选择由谁接收你的数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仓库中未找到隐私政策，PromptQuorum 也未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**订阅源很多的读者**：想要排好序的简报而不是一堆未读。",
          "**开发者**：喜欢用纯文本文件调整提示词和评分标准。",
          "**自托管用户**：已在运行 Ollama，希望打分留在本地。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限制与未解问题",
        "items": [
          "**质量。** 未找到对小型本地模型打分效果的测量。",
          "**安装。** 没有安装程序，需要 Python 或 Docker 以及配置文件。",
          "**平台。** 未公布支持的操作系统列表。",
          "**来源条款。** 遵守 Reddit、X 等站点的抓取规则由你负责。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Feeds Fun](/zh/power-local-llm/feeds-fun-review)",
            "平台": "Web / 自托管",
            "许可证": "BSD-3-Clause",
            "主要区别": "用语言模型给条目打标签并按你的规则评分的阅读器"
          },
          {
            "应用": "[RSSBox](/zh/power-local-llm/rssbox-review)",
            "平台": "Web / 自托管",
            "许可证": "GPL-3.0",
            "主要区别": "可翻译、过滤并汇总订阅源的 RSS 工具"
          }
        ],
        "note": "请到各项目页面确认许可证和平台；未与 Horizon 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Horizon 免费吗？",
            "a": "代码采用 MIT 许可证。托管模型接口、Apify 等外部服务可能另行收费。"
          },
          {
            "q": "简报可以用哪些语言？",
            "a": "由 `ai.languages` 设置；文档说明固定标签支持英语、中文、俄语和阿拉伯语，其他语言标记仍会获得 AI 生成的内容。"
          },
          {
            "q": "能从 1.x 直接升级吗？",
            "a": "不能。2.0.0 说明指出旧的 `filtering` 和 `version` 键不再被接受，并提供迁移指南。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Horizon 适合愿意配置命令行工具、并想自己决定简报内容的人。最需要先处理的是模型设置，因为示例配置走的是云端。若想要现成的阅读界面，订阅阅读器更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — 功能、来源、安装步骤和许可证",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — 模型提供方（含 Ollama）",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — 发布日期和变更",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — Reddit 与 X 的抓取方式"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Feeds Fun](/zh/power-local-llm/feeds-fun-review) — 用语言模型给条目打标签并按你的规则评分的阅读器。",
          "[RSSBox](/zh/power-local-llm/rssbox-review) — 可翻译、过滤并汇总订阅源的 RSS 工具。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "مراجعة Horizon: إعداد المثال يستخدم واجهة سحابية",
    "seoTitle": "مراجعة Horizon: إعداد المثال يستخدم واجهة سحابية",
    "intro": "Horizon برنامج مفتوح المصدر يجمع العناصر من الخلاصات والمنتديات، ويجعل نموذجاً لغوياً يقيّمها، ثم يكتب نشرة يومية. تستند هذه المراجعة إلى [ملف README](https://github.com/Thysrael/Horizon) والتوثيق وملاحظات الإصدار، واطُّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تختبره، ولم يُقرأ موقع المشروع لهذه المراجعة.",
    "metaDescription": "Horizon أداة مفتوحة المصدر لملخص الأخبار تشغّلها بنفسك. مثال الإعداد يستدعي OpenAI، فاختر Ollama إذا أردت أن يبقى التقييم على جهازك.",
    "twitterDescription": "مراجعة Horizon: ملخص أخبار تشغّله بنفسك. مثال الإعداد يستخدم واجهة سحابية، والنموذج المحلي يحتاج إلى تغيير إعداد.",
    "audience": "لمن يريد ملخصاً واحداً مقيَّماً من مصادر كثيرة، ويتعامل مع سطر الأوامر، ويريد معرفة الجهة التي تُرسل إليها قراءاته.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ملخص أخبار horizon",
    "targetKeywords": [
      "ملخص أخبار horizon",
      "مراجعة horizon",
      "thysrael horizon",
      "horizon ollama",
      "ملخص أخبار ذكاء اصطناعي مستضاف ذاتياً"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon أداة ملخص أخبار تعمل من سطر الأوامر، وتقيّم العناصر من مصادر كثيرة بالنموذج الذي تختاره، ومنه نموذج Ollama محلي.** **مثال الإعداد في ملف README يشير إلى واجهة OpenAI، لذا يلزم تغييره أولاً للعمل محلياً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Horizon مع نموذج محلي؟",
        "answer": "نعم. يوثّق دليل الإعداد مزوّداً باسم `ollama` يستخدم افتراضياً `http://localhost:11434/v1`. أما المصادر فتُجلب من الإنترنت.",
        "bullets": [
          "الإصدار 2.0.0 بتاريخ 24 ديسمبر 2026.",
          "ترخيص MIT.",
          "يتطلب Python 3.11.5 أو أحدث، أو Docker Compose.",
          "لا يعرض ملف README تطبيق سطح مكتب."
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
        "label": "قبل تثبيت Horizon",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Horizon؟",
        "anchor": "what-is-horizon"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المذكورة في المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود والأسئلة المفتوحة",
        "anchor": "limits"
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
            "text": "يحوّل Horizon خلاصات كثيرة إلى نشرة مقيَّمة تُنتجها على حاسوبك أو خادمك."
          },
          {
            "type": "plain-terms",
            "text": "تضيف مصادرك، فيمنح النموذج كل عنصر درجة من 0 إلى 10، وتصلك العناصر التي تتجاوز حدّك مع خلفية موجزة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.0.0 بتاريخ 24 ديسمبر 2026 وآخر التعديلات 25 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "المصادر: Hacker News وRSS وReddit وTelegram وX وGitHub والأخبار المالية والبحث الإخباري.",
          "المخرجات: ملفات Markdown أو موقع GitHub Pages أو البريد أو Webhook أو WeChat.",
          "الأتمتة: خادم MCP مدمج ومهارة للوكلاء."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على مستودع المشروع، ولم تُقَس جودة الملخصات أو السرعة أو التكلفة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Horizon",
        "content": "**حدّد النموذج الذي سيستقبل عناصرك قبل التشغيل الأول.**",
        "items": [
          "ما لا يبرزه البدء السريع: [الإعداد الأدنى](https://github.com/Thysrael/Horizon#quick-start) يستخدم المزوّد `openai` مع مفتاح API؛ وللنموذج المحلي يطلب [دليل الإعداد](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) ضبط `provider` على `ollama`.",
          "تكلفة أو مخاطرة مصدر X: الطرق الموثّقة هي خدمة Apify المدفوعة أو ملفات تعريف الارتباط الخاصة بك من x.com عبر متصفح، وينصح [دليلها](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md) بحساب احتياطي. راجع شروط المنصة.",
          "قيد معروف: مصدر Telegram يقرأ رسائل القنوات العامة، وهناك [طلب مفتوح](https://github.com/Thysrael/Horizon/issues/191) لدعم المجموعات العامة.",
          "البدائل: [Feeds Fun](/ar/power-local-llm/feeds-fun-review) أو [RSSBox](/ar/power-local-llm/rssbox-review) إن كنت تفضّل قارئ خلاصات على نشرة مكتوبة.",
          "ما تضيفه هذه الصفحة: اختيار النموذج وتدفق البيانات وحدود المصادر في مكان واحد."
        ],
        "note": "اطُّلع على المصادر في 25 ديسمبر 2026، ولم تختبر PromptQuorum أداة Horizon."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "ما هو Horizon؟",
        "content": [
          "**Horizon تطبيق Python يجمع الأخبار ويصفّيها ويلخصها وفق ملفات معالجة قابلة للتعديل.** كل ملف معالجة مجلد من Markdown وJSON يحدد معيار التقييم وشكل كل مادة، وهناك خمسة ملفات مدمجة.",
          "قبل الكتابة يمكنه دمج التغطيات المكررة، وتحديد حصة كل فئة، والبحث في النشرات السابقة وعلى الويب لإضافة خلفية. ويتولى صاحبه صيانته في وقت فراغه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الشيفرة مجانية، ويتم التثبيت من المستودع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "من المصدر",
            "طريقة الحصول عليه": "`git clone` ثم `uv sync` ثم `uv run horizon-wizard` ثم `uv run horizon`"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "`docker compose run --rm horizon`"
          },
          {
            "الخيار": "مهارة الوكيل",
            "طريقة الحصول عليه": "`npx skills add Thysrael/Horizon --skill horizon -g` (يتطلب Node.js 22.20+)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم يُعثر على سياسة في المستودع"
          }
        ],
        "note": "سطر الأوامر مطلوب. ولا يذكر ملف README أنظمة التشغيل المدعومة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المذكورة في المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من ملف README أو التوثيق، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**التقييم.** ينال كل عنصر درجة من 0 إلى 10 وفق معيارك، وتضبط الحد لكل ملف معالجة.",
          "**المزوّدون.** Ollama وOpenAI وAnthropic وGemini وAzure OpenAI وDeepSeek وخدمات مستضافة أخرى، مع ترتيب احتياطي.",
          "**التسليم.** Markdown متعدد اللغات وGitHub Pages والبريد وWebhook وWeChat.",
          "**الجدولة.** يتضمن قالباً لسير عمل GitHub Actions معطَّلاً."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يذهب نص العناصر إلى النموذج الذي تضبطه.** مع مزوّد مستضاف يعني ذلك واجهة خارجية؛ ومع Ollama على الجهاز نفسه يبقى التقييم عليه. أما جلب المصادر والبحث عن الخلفية والتسليم فتستخدم الشبكة.",
          "تُقرأ مفاتيح API من متغيرات البيئة أو ملف `.env`. ومستخرجات المقالات الاختيارية مثل Firecrawl خدمات مستضافة بمفاتيحها الخاصة. ويذكر ملف README رعاة مدفوعين، منهم مزوّدو وصول إلى واجهات النماذج؛ واستخدامهم يعني اختيار من يستلم بياناتك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُعثر على سياسة خصوصية في المستودع، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يتابع خلاصات كثيرة** ويريد نشرة مرتّبة بدلاً من قائمة غير مقروءة.",
          "**المطوّرون** الذين يفضّلون تعديل الأوامر والمعايير في ملفات نصية.",
          "**من يستضيف أدواته بنفسه** ويشغّل Ollama ويريد تقييماً محلياً."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**الجودة.** لم نجد قياساً لأداء نموذج محلي صغير في التقييم.",
          "**التثبيت.** لا يوجد مثبّت؛ تحتاج إلى Python أو Docker وملف إعداد.",
          "**المنصات.** لا توجد قائمة منشورة بالأنظمة المدعومة.",
          "**شروط المصادر.** الالتزام بقواعد الجمع في Reddit وX وغيرها مسؤوليتك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Feeds Fun](/ar/power-local-llm/feeds-fun-review)",
            "المنصات": "Web / استضافة ذاتية",
            "الترخيص": "BSD-3-Clause",
            "الفرق الرئيسي": "قارئ أخبار يوسم المواد بنموذج لغوي ويقيّمها بقواعدك"
          },
          {
            "التطبيق": "[RSSBox](/ar/power-local-llm/rssbox-review)",
            "المنصات": "Web / استضافة ذاتية",
            "الترخيص": "GPL-3.0",
            "الفرق الرئيسي": "أداة RSS تترجم الخلاصات وتصفّيها وتلخصها"
          }
        ],
        "note": "تحقّق من الترخيص والمنصات في صفحة كل مشروع؛ لم يُقارن أي منها بأداة Horizon باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Horizon مجاني؟",
            "a": "الشيفرة بترخيص MIT. وقد تفرض واجهة نموذج مستضافة أو Apify أو غيرها رسوماً منفصلة."
          },
          {
            "q": "بأي لغات تُكتب النشرة؟",
            "a": "يحددها الإعداد `ai.languages`، ويذكر التوثيق عناوين ثابتة بالإنجليزية والصينية والروسية والعربية، وتظل اللغات الأخرى تحصل على محتوى يولّده الذكاء الاصطناعي."
          },
          {
            "q": "هل أرقّي من 1.x دون تغييرات؟",
            "a": "لا. تذكر ملاحظات 2.0.0 أن المفتاحين القديمين `filtering` و`version` لم يعودا مقبولين، وتحيل إلى دليل ترحيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Horizon من لا يمانع إعداد أداة من سطر الأوامر ويريد التحكم فيما يدخل نشرته. وأهم خطوة هي ضبط النموذج لأن المثال سحابي. ومن يريد واجهة قراءة جاهزة فقارئ الخلاصات أسهل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — الميزات والمصادر والتثبيت والترخيص",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — مزوّدو النماذج ومنهم Ollama",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — تاريخ الإصدار والتغييرات",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — كيفية جلب Reddit وX"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Feeds Fun](/ar/power-local-llm/feeds-fun-review) — قارئ أخبار يوسم المواد بنموذج لغوي ويقيّمها بقواعدك.",
          "[RSSBox](/ar/power-local-llm/rssbox-review) — أداة RSS تترجم الخلاصات وتصفّيها وتلخصها.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Horizon 리뷰: 예시 설정은 클라우드 API를 씁니다",
    "seoTitle": "Horizon 리뷰: 예시 설정은 클라우드 API를 씁니다",
    "intro": "Horizon은 피드와 게시판의 글을 모아 언어 모델이 점수를 매기게 하고 일일 브리핑을 작성하는 오픈소스 프로그램입니다. 이 리뷰는 2026년 12월 25일에 확인한 [README](https://github.com/Thysrael/Horizon), 문서, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았으며, 프로젝트 웹사이트는 이번 리뷰에서 읽지 않았습니다.",
    "metaDescription": "Horizon은 직접 실행하는 오픈소스 뉴스 요약 도구입니다. README의 예시 설정은 OpenAI를 호출하므로, 내 컴퓨터에서 채점하려면 Ollama로 바꿔야 합니다.",
    "twitterDescription": "Horizon 리뷰: 직접 돌리는 AI 뉴스 요약 도구. 예시 설정은 클라우드 API이며 로컬 모델은 설정 변경이 필요합니다.",
    "audience": "여러 피드를 채점된 브리핑 하나로 모으고 싶고, 터미널에 익숙하며, 읽는 자료가 어디로 전송되는지 알아야 하는 분에게 맞습니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "horizon ai 뉴스",
    "targetKeywords": [
      "horizon ai 뉴스",
      "horizon 리뷰",
      "thysrael horizon",
      "horizon ollama",
      "셀프 호스팅 ai 뉴스 요약"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Horizon은 로컬 Ollama 모델을 포함해 원하는 언어 모델로 여러 출처의 글을 채점하는 명령줄 뉴스 요약 도구입니다.** **README의 설정 예시는 OpenAI API를 가리키므로, 로컬로 쓰려면 먼저 바꿔야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Horizon은 로컬 모델로 실행할 수 있나요?",
        "answer": "네. 설정 안내서에 `ollama` 공급자가 있으며 기본값으로 `http://localhost:11434/v1`을 사용합니다. 출처 수집은 여전히 인터넷이 필요합니다.",
        "bullets": [
          "버전 2.0.0, 2026년 12월 24일 공개.",
          "MIT 라이선스.",
          "Python 3.11.5 이상 또는 Docker Compose가 필요합니다.",
          "README에는 데스크톱 앱 안내가 없습니다."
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
        "label": "Horizon 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Horizon란 무엇입니까?",
        "anchor": "what-is-horizon"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에 명시된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "limits"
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
        "label": "총평",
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
            "text": "Horizon은 여러 피드를 내 컴퓨터나 서버에서 만드는 채점 브리핑으로 바꿔 줍니다."
          },
          {
            "type": "plain-terms",
            "text": "출처를 등록하면 모델이 글마다 0~10점을 매기고, 기준을 넘은 글을 배경 설명과 함께 받습니다."
          }
        ],
        "items": [
          "유지 관리: 2.0.0은 2026년 12월 24일, 최신 커밋은 2026년 12월 25일이므로 방치 경고는 해당되지 않습니다.",
          "출처: Hacker News, RSS, Reddit, Telegram, X, GitHub, 금융 뉴스, 뉴스 검색.",
          "출력: Markdown 파일, GitHub Pages, 이메일, 웹훅, WeChat.",
          "자동화: 내장 MCP 서버와 에이전트 스킬."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 프로젝트 저장소를 근거로 합니다. 요약 품질, 속도, 운영 비용은 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Horizon 설치 전에",
        "content": "**첫 실행 전에 글을 어느 모델에 보낼지 정하세요.**",
        "items": [
          "빠른 시작에서 눈에 띄지 않는 점: [최소 설정](https://github.com/Thysrael/Horizon#quick-start)은 `openai` 공급자와 API 키를 씁니다. 로컬 모델은 [설정 안내서](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md)대로 `provider`를 `ollama`로 지정합니다.",
          "X의 비용과 위험: 문서화된 방법은 유료 서비스 Apify 또는 브라우저에서 본인의 x.com 쿠키를 쓰는 방식이며, [쿠키 안내](https://github.com/Thysrael/Horizon/blob/main/docs/twitter-cookies.md)는 보조 계정을 권합니다. 플랫폼 약관을 확인하세요.",
          "알려진 한계: Telegram 출처는 공개 채널 글을 읽습니다. 공개 그룹 지원은 [열려 있는 요청](https://github.com/Thysrael/Horizon/issues/191)입니다.",
          "대안: 작성된 브리핑보다 피드 리더가 편하다면 [Feeds Fun](/ko/power-local-llm/feeds-fun-review) 또는 [RSSBox](/ko/power-local-llm/rssbox-review)가 있습니다.",
          "이 페이지가 더하는 점: 모델 선택, 데이터 흐름, 출처의 한계를 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 Horizon을 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-horizon",
        "title": "Horizon란 무엇입니까?",
        "content": [
          "**Horizon은 편집 가능한 처리 프로필에 따라 뉴스를 수집, 선별, 요약하는 Python 애플리케이션입니다.** 프로필은 채점 기준과 항목 구성을 정하는 Markdown과 JSON 폴더이며, 다섯 개가 내장되어 있습니다.",
          "작성 전에 중복 보도를 합치고, 분야별 건수를 제한하며, 지난 브리핑과 웹을 검색해 배경을 보탤 수 있습니다. 제작자가 여가 시간에 관리하는 오픈소스 프로젝트입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**코드는 무료이며 저장소에서 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "소스에서 설치",
            "받는 방법": "`git clone`, `uv sync`, `uv run horizon-wizard`, `uv run horizon`"
          },
          {
            "항목": "Docker",
            "받는 방법": "`docker compose run --rm horizon`"
          },
          {
            "항목": "에이전트 스킬",
            "받는 방법": "`npx skills add Thysrael/Horizon --skill horizon -g` (Node.js 22.20+)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[horizon1123.top](https://www.horizon1123.top)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Thysrael/Horizon)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "저장소에서 찾지 못함"
          }
        ],
        "note": "터미널이 필요합니다. README에는 지원 운영체제가 적혀 있지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 명시된 기능",
        "content": [
          "**아래 항목은 README나 문서의 내용이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**채점.** 내 기준으로 0~10점을 매기며 기준점은 프로필별로 정합니다.",
          "**공급자.** Ollama, OpenAI, Anthropic, Gemini, Azure OpenAI, DeepSeek 등 호스팅 서비스와 대체 순서를 지원합니다.",
          "**전달.** 다국어 Markdown, GitHub Pages, 이메일, 웹훅, WeChat.",
          "**예약 실행.** 비활성화된 GitHub Actions 워크플로가 예시로 들어 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**글 내용은 설정한 모델로 전송됩니다.** 호스팅 공급자라면 외부 API이고, 같은 컴퓨터의 Ollama라면 채점은 그 안에서 끝납니다. 출처 수집, 배경 웹 검색, 전달에는 계속 네트워크가 필요합니다.",
          "API 키는 환경 변수나 `.env` 파일에서 읽습니다. Firecrawl 같은 선택형 본문 추출기는 별도 키를 쓰는 호스팅 서비스입니다. README에는 유료 후원사도 있으며 모델 API 제공 업체가 포함됩니다. 이를 이용하면 데이터를 받는 곳이 달라집니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소에서 개인정보 처리방침을 찾지 못했으며, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**피드가 많은 독자**: 읽지 않은 목록 대신 순위가 매겨진 브리핑을 원할 때.",
          "**개발자**: 프롬프트와 기준을 텍스트 파일로 고치고 싶을 때.",
          "**셀프 호스터**: 이미 Ollama를 쓰며 채점을 로컬에 두고 싶을 때."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 미확인 사항",
        "items": [
          "**품질.** 작은 로컬 모델의 채점 성능을 측정한 자료는 찾지 못했습니다.",
          "**설치.** 설치 프로그램이 없어 Python이나 Docker와 설정 파일이 필요합니다.",
          "**플랫폼.** 지원 운영체제 목록이 공개되어 있지 않습니다.",
          "**출처 약관.** Reddit, X 등의 수집 규칙 준수는 사용자의 책임입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Feeds Fun](/ko/power-local-llm/feeds-fun-review)",
            "플랫폼": "Web / 셀프 호스팅",
            "라이선스": "BSD-3-Clause",
            "주요 차이": "언어 모델로 글에 태그를 달고 내 규칙으로 점수를 매기는 뉴스 리더"
          },
          {
            "앱": "[RSSBox](/ko/power-local-llm/rssbox-review)",
            "플랫폼": "Web / 셀프 호스팅",
            "라이선스": "GPL-3.0",
            "주요 차이": "피드를 번역, 필터링, 요약하는 RSS 도구"
          }
        ],
        "note": "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. Horizon과 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Horizon은 무료인가요?",
            "a": "코드는 MIT 라이선스입니다. 호스팅 모델 API, Apify 등 외부 서비스는 별도로 과금할 수 있습니다."
          },
          {
            "q": "브리핑은 어떤 언어로 만들 수 있나요?",
            "a": "`ai.languages` 설정으로 정합니다. 문서에 따르면 고정 라벨은 영어, 중국어, 러시아어, 아랍어이며, 다른 언어 태그도 AI가 생성한 내용을 받습니다."
          },
          {
            "q": "1.x에서 그대로 업그레이드할 수 있나요?",
            "a": "아니요. 2.0.0 안내에 따르면 기존 `filtering`, `version` 키는 더 이상 허용되지 않으며 마이그레이션 안내가 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Horizon은 명령줄 도구 설정이 부담스럽지 않고 브리핑에 무엇이 들어갈지 직접 정하고 싶은 분에게 맞습니다. 예시 설정이 클라우드용이므로 모델 설정부터 확인하세요. 바로 쓰는 읽기 화면을 원한다면 피드 리더가 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Horizon README](https://github.com/Thysrael/Horizon#readme) — 기능, 출처, 설치 방법, 라이선스",
          "[Configuration guide](https://github.com/Thysrael/Horizon/blob/main/docs/configuration.md) — Ollama를 포함한 모델 공급자",
          "[Release v2.0.0](https://github.com/Thysrael/Horizon/releases/tag/v2.0.0) — 공개일과 변경 사항",
          "[Scraper and X cookie notes](https://github.com/Thysrael/Horizon/blob/main/docs/scrapers.md) — Reddit과 X 수집 방식"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Feeds Fun](/ko/power-local-llm/feeds-fun-review) — 언어 모델로 글에 태그를 달고 내 규칙으로 점수를 매기는 뉴스 리더.",
          "[RSSBox](/ko/power-local-llm/rssbox-review) — 피드를 번역, 필터링, 요약하는 RSS 도구.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
