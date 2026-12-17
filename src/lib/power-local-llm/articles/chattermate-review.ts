import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

// ChatterMate review, added 2026-12-11. Facts from chattermate.chat, the GitHub repository and releases. Not run by PromptQuorum.
// 2026-12-17: maker corrections and founder comment (mail from Olivia) applied; founder-reviewed.
// Star counts come from the directory tile (GEO Rule 49).
export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-en.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "Teams that want a customer support chat and helpdesk they can run on their own server with their own model",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate Review: Self-Hosted AI Customer Support With a Local Model",
    "seoTitle": "ChatterMate Review: Self-Hosted AI Support, Local LLM",
    "intro": "ChatterMate ([chattermate.chat](https://chattermate.chat), source at [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) is a customer support platform in which an AI agent answers from your knowledge base and hands over to people. This review covers what stays on your own server, how to install it, what the paid cloud costs and where the open-source edition ends.",
    "metaDescription": "ChatterMate is an open-core AI helpdesk you can self-host with Ollama, llama.cpp or LM Studio. What stays local, install commands, cloud prices and limits.",
    "readTime": "5 min read",
    "targetKeywords": [
      "ChatterMate review",
      "self-hosted AI customer support",
      "open source AI helpdesk",
      "AI chat widget with Ollama",
      "ChatterMate pricing"
    ],
    "leadAnswerBlock": "**ChatterMate is an open-core AI customer support platform with a website chat widget, a shared inbox and tickets.** You can run it on your own server and connect a local model; the company also sells it as a cloud service.",
    "quickAnswerTop": {
      "en": {
        "question": "Can ChatterMate run locally?",
        "answer": "Yes, if you self-host it and point it at a model server you run, such as Ollama. With the cloud edition or a hosted model provider, message text leaves your server.",
        "bullets": [
          "Current release: v1.0.43; last repository update on " + formatDisplayDate('2026-12-16', 'en') + "",
          "GitHub stars: " + starsFor('en')('chattermate') + "",
          "PromptQuorum has not installed or tested it"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "TL;DR",
        "anchor": "tldr"
      },
      {
        "label": "What Is ChatterMate?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "What Stays on Your Server and What Does Not",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "Get ChatterMate: Install Commands",
        "anchor": "download-links"
      },
      {
        "label": "ChatterMate Pricing and License",
        "anchor": "pricing"
      },
      {
        "label": "Who Should Use ChatterMate?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "competitors"
      },
      {
        "label": "From the Maker",
        "anchor": "from-the-maker"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR — ChatterMate",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ChatterMate answers customer questions from your documents with a language model you choose, and passes the conversation to a person when needed."
          },
          {
            "type": "plain-terms",
            "text": "Think of it as the chat bubble on a website plus the team inbox behind it. An AI writes the first answers, and you decide whether that AI runs on your own computer."
          }
        ],
        "items": [
          "The self-hosted code is free under the Apache-2.0 licence",
          "Some features exist only in the paid hosted edition",
          "The maker says ChatterMate uses about 1.6 GB of RAM at idle, so 4 GB and 2 vCPUs are enough before a local model; the self-hosted page still suggests 8 GB to start",
          "There is no desktop installer: setup uses a terminal and Docker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "What Is ChatterMate?",
        "content": "**ChatterMate combines an AI support agent with the helpdesk tools a team uses when the agent cannot solve a case.** The features below are the ones the project lists.",
        "items": [
          "Channels: website widget, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS and email",
          "Knowledge base built from web pages, sitemaps and PDF files, with a generated help center",
          "Shared inbox, tickets, lead capture with HubSpot and Pipedrive sync, and Jira ticket creation",
          "Tool connections over MCP and a visual workflow builder",
          "Maker: the project site names Runix B and the ChatterMate team; we found no company address or country"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "What Stays on Your Server and What Does Not",
        "content": "**In a self-hosted setup, the choice of model decides whether message text goes to an outside AI provider; channels you connect are a separate route.** The rows below come from the project's own pages; PromptQuorum did not monitor network traffic.",
        "itemHeadings": true,
        "columns": [
          "Part",
          "Where it runs"
        ],
        "rows": [
          {
            "Part": "App and database",
            "Where it runs": "Your server, in Docker containers"
          },
          {
            "Part": "Search embeddings",
            "Where it runs": "Made locally on your server, per the maker"
          },
          {
            "Part": "AI answers, local model",
            "Where it runs": "Ollama, llama.cpp, LM Studio or another compatible server"
          },
          {
            "Part": "AI answers, hosted model",
            "Where it runs": "The provider you pick receives message text and context"
          },
          {
            "Part": "Connected channels",
            "Where it runs": "Messages also pass through services such as WhatsApp or Slack"
          }
        ],
        "items": [
          "For local models, the release notes say to set `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` in the backend settings file",
          "The notes call for a model with tool calling of 7B or larger; llama.cpp needs the `--jinja` flag",
          "On a CPU or a small GPU, the notes suggest raising `AGENT_RUN_TIMEOUT` to 300–600 seconds"
        ],
        "note": "AI training: the privacy policy and the terms (updated December 17, 2026) both say that conversations, knowledge bases and other customer data are not used to train or fine-tune any AI model."
      },
      "downloads": {
        "id": "download-links",
        "title": "Get ChatterMate: Install Commands",
        "content": "**Self-hosting needs a terminal, Node.js 16 or newer and Docker with Compose.**",
        "columns": [
          "Option",
          "Command or link"
        ],
        "rows": [
          {
            "Option": "Website",
            "Command or link": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "Option": "Privacy policy",
            "Command or link": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "Option": "1. Install the tool",
            "Command or link": "`npm install -g chattermate-deploy`"
          },
          {
            "Option": "2. Create a project",
            "Command or link": "`chattermate-deploy init my-chattermate`"
          },
          {
            "Option": "3. Start it",
            "Command or link": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "Option": "Coolify",
            "Command or link": "[Coolify guide with compose file](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "Option": "Panelica",
            "Command or link": "[Panelica one-click install (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "Option": "Source code",
            "Command or link": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "The command `chattermate-deploy reset` deletes all data. You add model provider settings later in the dashboard."
      },
      "pricing": {
        "id": "pricing",
        "title": "ChatterMate Pricing and License",
        "content": "**Self-hosting costs nothing in licence fees; the cloud edition is billed by the number of AI replies.** Prices in US dollars as listed on December 17, 2026.",
        "columns": [
          "Plan",
          "Price and AI replies"
        ],
        "rows": [
          {
            "Plan": "Self-hosted",
            "Price and AI replies": "$0 (Apache-2.0)"
          },
          {
            "Plan": "Cloud Free",
            "Price and AI replies": "$0 / 50 per month"
          },
          {
            "Plan": "Cloud Growth",
            "Price and AI replies": "$9.99 per month / 2,500"
          },
          {
            "Plan": "Cloud Pro",
            "Price and AI replies": "$24.99 per month / 7,500"
          },
          {
            "Plan": "Enterprise",
            "Price and AI replies": "Custom price"
          }
        ],
        "note": "This is an open-core product. According to the maker, the command-line tool for the hosted service, the MCP server, access tokens, billing, the managed AI model, one-click Meta sign-in and the Shopify admin app are not in the open-source code. Yearly billing: Growth $99.90, Pro $249.90. According to the maker, new accounts get 14 days of Growth without a card, and on paid plans replies that use your own AI key are not counted."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "Who Should Use ChatterMate?",
        "content": "It fits teams that need a support inbox as much as a chatbot.",
        "subsections": [
          {
            "title": "Consider it if you",
            "list": [
              "Want customer chats and the database on your own server",
              "Need human handover and tickets next to the AI answers",
              "Already run a model server and can maintain Docker services"
            ]
          },
          {
            "title": "Look elsewhere if you",
            "list": [
              "Want a double-click app for your own desktop",
              "Need every hosted feature in the open-source edition",
              "Need a vendor that publishes its company address"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "Competitors and Alternatives",
        "content": "**These tools are not helpdesks in the same sense, but they are common ways to build a chatbot on your own documents.**",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "How it differs"
        ],
        "rows": [
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "How it differs": "Builder for AI apps and workflows"
          },
          {
            "Tool": "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "How it differs": "Visual builder for LLM flows"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "How it differs": "Chat with your documents, desktop or server"
          }
        ],
        "note": "See the [Local LLM Software Directory](/directory) for the full catalog."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "From the Maker",
        "content": [
          "Olivia of ChatterMate replied to this review with corrections on pricing, the current release, server size, self-hosting options and the terms; they are applied. The note below, from founder Runix B, is the maker’s own words, not PromptQuorum’s independent assessment.",
          "“I built ChatterMate because the chatbot platforms I saw were fitting AI into whatever they already had. None of them was designed around AI from the start, and none used what it can really do. ChatterMate is built for the AI era: it’s quick to set up, the AI handles most of the work, and your team gets its time back for the conversations that need a person. I made it open source so others don’t have to reinvent it.”"
        ],
        "note": "— Runix B, founder of ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does ChatterMate work with Ollama?",
            "a": "Yes. The release notes name Ollama, llama.cpp and LM Studio; the model needs to support tool calling."
          },
          {
            "q": "Do I need an API key for the knowledge search?",
            "a": "No, according to the maker: the embeddings are made on your own server."
          },
          {
            "q": "Do I need a GPU?",
            "a": "Not for ChatterMate itself. A local model needs far more memory than the platform, and runs slowly without a suitable GPU."
          },
          {
            "q": "Is there a phone app?",
            "a": "We found no App Store or Google Play app on the pages we checked."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "Official site"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "Install steps and hardware"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "What the open-source edition includes"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "Cloud plans"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "Data handling"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "Terms of use"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Deployment with Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Docker setup and hosting panels"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "Source code, README and licence"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "Release notes"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — building AI apps with a visual editor",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — chat with your own documents",
          "[Local LLM Software Directory](/directory) — the full catalog of local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-de.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "Teams, die einen Support-Chat mit Helpdesk auf eigenem Server und mit eigenem Modell betreiben möchten",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate im Überblick: KI-Kundensupport selbst hosten mit lokalem Modell",
    "seoTitle": "ChatterMate Review: KI-Support selbst hosten, lokales LLM",
    "intro": "ChatterMate ([chattermate.chat](https://chattermate.chat), Quellcode unter [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) ist eine Kundensupport-Plattform, bei der ein KI-Agent aus Ihrer Wissensdatenbank antwortet und an Menschen übergibt. Diese Übersicht zeigt, was auf Ihrem Server bleibt, wie Sie die Software installieren, was die Cloud kostet und wo die Open-Source-Ausgabe endet.",
    "metaDescription": "ChatterMate ist ein Open-Core-KI-Helpdesk zum Selbsthosten mit Ollama, llama.cpp oder LM Studio. Was lokal bleibt, Installation, Cloud-Preise und Grenzen.",
    "readTime": "5 Min. Lesezeit",
    "targetKeywords": [
      "ChatterMate Review",
      "KI-Kundensupport selbst hosten",
      "Open-Source-KI-Helpdesk",
      "KI-Chat-Widget mit Ollama",
      "ChatterMate Preise"
    ],
    "leadAnswerBlock": "**ChatterMate ist eine Open-Core-Plattform für KI-Kundensupport mit Chat-Widget, gemeinsamem Postfach und Tickets.** Sie können sie auf eigenem Server mit einem lokalen Modell betreiben; der Anbieter verkauft sie auch als Cloud-Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft ChatterMate lokal?",
        "answer": "Ja, wenn Sie es selbst hosten und mit einem eigenen Modellserver wie Ollama verbinden. Bei der Cloud-Ausgabe oder einem gehosteten Modellanbieter verlassen Nachrichtentexte Ihren Server.",
        "bullets": [
          "Aktuelle Version: v1.0.43; letzte Aktualisierung des Repositorys am " + formatDisplayDate('2026-12-16', 'de') + "",
          "GitHub-Sterne: " + starsFor('de')('chattermate') + "",
          "PromptQuorum hat die Software weder installiert noch getestet"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "tldr"
      },
      {
        "label": "Was ist ChatterMate?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "Was auf Ihrem Server bleibt und was nicht",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "ChatterMate installieren: die Befehle",
        "anchor": "download-links"
      },
      {
        "label": "Preise und Lizenz von ChatterMate",
        "anchor": "pricing"
      },
      {
        "label": "Für wen ist ChatterMate geeignet?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "Alternativen zu ChatterMate",
        "anchor": "competitors"
      },
      {
        "label": "Vom Entwickler",
        "anchor": "from-the-maker"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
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
            "text": "ChatterMate beantwortet Kundenfragen aus Ihren Dokumenten mit einem Sprachmodell Ihrer Wahl und übergibt das Gespräch bei Bedarf an einen Menschen."
          },
          {
            "type": "plain-terms",
            "text": "Stellen Sie sich die Chat-Blase auf einer Website samt Team-Postfach dahinter vor. Eine KI schreibt die ersten Antworten, und Sie entscheiden, ob diese KI auf Ihrem eigenen Rechner läuft."
          }
        ],
        "items": [
          "Der selbst gehostete Code ist unter der Apache-2.0-Lizenz kostenlos",
          "Einige Funktionen gibt es nur in der kostenpflichtigen gehosteten Ausgabe",
          "Laut Hersteller belegt ChatterMate im Leerlauf etwa 1,6 GB RAM, daher reichen 4 GB und 2 vCPUs ohne lokales Modell; die Self-Hosted-Seite empfiehlt zum Start noch 8 GB",
          "Es gibt kein Installationsprogramm: Die Einrichtung läuft über Terminal und Docker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "Was ist ChatterMate?",
        "content": "**ChatterMate verbindet einen KI-Support-Agenten mit den Helpdesk-Werkzeugen, die ein Team braucht, wenn der Agent nicht weiterkommt.** Die folgenden Funktionen nennt das Projekt selbst.",
        "items": [
          "Kanäle: Website-Widget, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS und E-Mail",
          "Wissensdatenbank aus Webseiten, Sitemaps und PDF-Dateien, mit erzeugtem Hilfecenter",
          "Gemeinsames Postfach, Tickets, Lead-Erfassung mit Abgleich zu HubSpot und Pipedrive, Jira-Tickets",
          "Werkzeuganbindung über MCP und ein visueller Workflow-Editor",
          "Hersteller: Die Projektseite nennt Runix B und das ChatterMate-Team; eine Firmenanschrift oder ein Land haben wir nicht gefunden"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "Was auf Ihrem Server bleibt und was nicht",
        "content": "**Beim Selbsthosten entscheidet die Wahl des Modells, ob Nachrichtentexte an einen externen KI-Anbieter gehen; verbundene Kanäle sind ein eigener Weg.** Die Angaben stammen von den Seiten des Projekts; PromptQuorum hat den Netzwerkverkehr nicht überwacht.",
        "itemHeadings": true,
        "columns": [
          "Teil",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Teil": "App und Datenbank",
            "Wo es läuft": "Ihr Server, in Docker-Containern"
          },
          {
            "Teil": "Such-Embeddings",
            "Wo es läuft": "Laut Hersteller lokal auf Ihrem Server"
          },
          {
            "Teil": "KI-Antworten, lokal",
            "Wo es läuft": "Ollama, llama.cpp, LM Studio oder kompatibler Server"
          },
          {
            "Teil": "KI-Antworten, gehostet",
            "Wo es läuft": "Der gewählte Anbieter erhält Texte und Kontext"
          },
          {
            "Teil": "Verbundene Kanäle",
            "Wo es läuft": "Nachrichten laufen auch über Dienste wie WhatsApp oder Slack"
          }
        ],
        "items": [
          "Für lokale Modelle ist laut Versionshinweisen `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` in der Backend-Konfiguration zu setzen",
          "Die Hinweise verlangen ein Modell mit Tool-Calling ab 7B; llama.cpp braucht die Option `--jinja`",
          "Auf CPU oder kleiner GPU empfehlen die Hinweise, `AGENT_RUN_TIMEOUT` auf 300–600 Sekunden zu erhöhen"
        ],
        "note": "KI-Training: Datenschutzerklärung und Nutzungsbedingungen (Stand 17. Dezember 2026) sagen übereinstimmend, dass Gespräche, Wissensdatenbanken und andere Kundendaten nicht zum Training oder Fine-Tuning von KI-Modellen verwendet werden."
      },
      "downloads": {
        "id": "download-links",
        "title": "ChatterMate installieren: die Befehle",
        "content": "**Zum Selbsthosten brauchen Sie ein Terminal, Node.js 16 oder neuer und Docker mit Compose.**",
        "columns": [
          "Option",
          "Befehl oder Link"
        ],
        "rows": [
          {
            "Option": "Website",
            "Befehl oder Link": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Befehl oder Link": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "Option": "1. Werkzeug installieren",
            "Befehl oder Link": "`npm install -g chattermate-deploy`"
          },
          {
            "Option": "2. Projekt anlegen",
            "Befehl oder Link": "`chattermate-deploy init my-chattermate`"
          },
          {
            "Option": "3. Starten",
            "Befehl oder Link": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "Option": "Coolify",
            "Befehl oder Link": "[Coolify-Anleitung mit Compose-Datei](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "Option": "Panelica",
            "Befehl oder Link": "[Panelica: Installation per Klick (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "Option": "Quellcode",
            "Befehl oder Link": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "Der Befehl `chattermate-deploy reset` löscht alle Daten. Den Modellanbieter richten Sie später im Dashboard ein."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise und Lizenz von ChatterMate",
        "content": "**Selbsthosten kostet keine Lizenzgebühr; die Cloud-Ausgabe wird nach Zahl der KI-Antworten abgerechnet.** Preise in US-Dollar laut Anbieterseite am 17. Dezember 2026.",
        "columns": [
          "Tarif",
          "Preis und KI-Antworten"
        ],
        "rows": [
          {
            "Tarif": "Selbst gehostet",
            "Preis und KI-Antworten": "$0 (Apache-2.0)"
          },
          {
            "Tarif": "Cloud Free",
            "Preis und KI-Antworten": "$0 / 50 pro Monat"
          },
          {
            "Tarif": "Cloud Growth",
            "Preis und KI-Antworten": "$9,99 pro Monat / 2.500"
          },
          {
            "Tarif": "Cloud Pro",
            "Preis und KI-Antworten": "$24,99 pro Monat / 7.500"
          },
          {
            "Tarif": "Enterprise",
            "Preis und KI-Antworten": "Individueller Preis"
          }
        ],
        "note": "Es handelt sich um ein Open-Core-Produkt. Laut Hersteller sind das Kommandozeilenwerkzeug für den gehosteten Dienst, der MCP-Server, Zugriffstoken, Abrechnung, das verwaltete KI-Modell, die Meta-Anmeldung per Klick und die Shopify-Admin-App nicht im Open-Source-Code enthalten. Jährliche Zahlung: Growth $99,90, Pro $249,90. Laut Hersteller erhalten neue Konten 14 Tage Growth ohne Kreditkarte, und in Bezahltarifen zählen Antworten mit eigenem KI-Schlüssel nicht mit."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "Für wen ist ChatterMate geeignet?",
        "content": "Es passt zu Teams, die ein Support-Postfach ebenso brauchen wie einen Chatbot.",
        "subsections": [
          {
            "title": "Geeignet, wenn Sie",
            "list": [
              "Kundenchats und Datenbank auf eigenem Server halten wollen",
              "Übergabe an Menschen und Tickets neben den KI-Antworten brauchen",
              "Bereits einen Modellserver betreiben und Docker-Dienste pflegen können"
            ]
          },
          {
            "title": "Eher nicht, wenn Sie",
            "list": [
              "Eine Desktop-App per Doppelklick suchen",
              "Alle gehosteten Funktionen in der Open-Source-Ausgabe brauchen",
              "Einen Anbieter mit veröffentlichter Firmenanschrift benötigen"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "Alternativen zu ChatterMate",
        "content": "**Diese Werkzeuge sind keine Helpdesks im selben Sinn, aber verbreitete Wege zu einem Chatbot auf eigenen Dokumenten.**",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Unterschied": "Baukasten für KI-Apps und Workflows"
          },
          {
            "Werkzeug": "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Unterschied": "Visueller Editor für LLM-Abläufe"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Unterschied": "Chat mit eigenen Dokumenten, Desktop oder Server"
          }
        ],
        "note": "Den vollständigen Katalog finden Sie im [Verzeichnis für lokale LLM-Software](/directory)."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Vom Entwickler",
        "content": [
          "Olivia von ChatterMate hat auf diese Übersicht mit Korrekturen zu Preisen, aktueller Version, Serverbedarf, Selbsthosting und Nutzungsbedingungen geantwortet; sie sind eingearbeitet. Die folgende Notiz von Gründer Runix B gibt die Worte des Herstellers wieder, keine unabhängige Bewertung von PromptQuorum.",
          "„Ich habe ChatterMate gebaut, weil die Chatbot-Plattformen, die ich sah, KI in das einpassten, was sie schon hatten. Keine war von Anfang an um KI herum entworfen, und keine nutzte, was KI wirklich kann. ChatterMate ist für das KI-Zeitalter gebaut: schnell eingerichtet, die KI übernimmt den größten Teil der Arbeit, und Ihr Team gewinnt Zeit für die Gespräche, die einen Menschen brauchen. Ich habe es als Open Source veröffentlicht, damit andere es nicht neu erfinden müssen.“"
        ],
        "note": "— Runix B, Gründer von ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert ChatterMate mit Ollama?",
            "a": "Ja. Die Versionshinweise nennen Ollama, llama.cpp und LM Studio; das Modell muss Tool-Calling unterstützen."
          },
          {
            "q": "Brauche ich für die Wissenssuche einen API-Schlüssel?",
            "a": "Laut Hersteller nicht: Die Embeddings entstehen auf Ihrem eigenen Server."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Nicht für ChatterMate selbst. Ein lokales Modell braucht weit mehr Speicher als die Plattform und läuft ohne passende GPU langsam."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Auf den geprüften Seiten haben wir keine App im App Store oder bei Google Play gefunden."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "Offizielle Website"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "Installation und Hardware"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "Umfang der Open-Source-Ausgabe"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "Cloud-Tarife"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "Umgang mit Daten"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "Nutzungsbedingungen"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Installation mit Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Docker-Einrichtung und Hosting-Panels"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "Quellcode, README und Lizenz"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "Versionshinweise"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Dify im Überblick](/de/power-local-llm/dify-ai-workflow-builder-review) — KI-Apps mit visuellem Editor bauen",
          "[AnythingLLM im Überblick](/de/power-local-llm/anythingllm-review) — Chat mit eigenen Dokumenten",
          "[Verzeichnis für lokale LLM-Software](/directory) — alle lokalen KI-Werkzeuge"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-fr.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "Équipes qui veulent un chat de support et un helpdesk sur leur propre serveur, avec leur propre modèle",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate : un support client IA auto-hébergé avec un modèle local",
    "seoTitle": "ChatterMate : support client IA auto-hébergé, LLM local",
    "intro": "ChatterMate ([chattermate.chat](https://chattermate.chat), code source sur [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) est une plateforme de support client où un agent IA répond à partir de votre base de connaissances et passe la main à un humain. Voici ce qui reste sur votre serveur, comment l’installer, le prix du cloud et les limites de l’édition open source.",
    "metaDescription": "ChatterMate est un helpdesk IA open core à héberger avec Ollama, llama.cpp ou LM Studio. Ce qui reste local, installation, prix du cloud et limites.",
    "readTime": "5 min de lecture",
    "targetKeywords": [
      "ChatterMate avis",
      "support client IA auto-hébergé",
      "helpdesk IA open source",
      "widget de chat IA avec Ollama",
      "prix ChatterMate"
    ],
    "leadAnswerBlock": "**ChatterMate est une plateforme de support client IA open core, avec widget de chat, boîte de réception partagée et tickets.** Vous pouvez l’héberger avec un modèle local ; l’éditeur la vend aussi en service cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "ChatterMate fonctionne-t-il en local ?",
        "answer": "Oui, si vous l’hébergez vous-même et le reliez à votre propre serveur de modèles, par exemple Ollama. Avec le cloud ou un fournisseur de modèles hébergé, le texte des messages quitte votre serveur.",
        "bullets": [
          "Version actuelle : v1.0.43 ; dernière mise à jour du dépôt le " + formatDisplayDate('2026-12-16', 'fr') + "",
          "Étoiles GitHub : " + starsFor('fr')('chattermate') + "",
          "PromptQuorum ne l’a ni installé ni testé"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Points clés",
        "anchor": "tldr"
      },
      {
        "label": "Qu’est-ce que ChatterMate ?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "Ce qui reste sur votre serveur et ce qui en sort",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "Installer ChatterMate : les commandes",
        "anchor": "download-links"
      },
      {
        "label": "Prix et licence de ChatterMate",
        "anchor": "pricing"
      },
      {
        "label": "À qui s’adresse ChatterMate ?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "Alternatives à ChatterMate",
        "anchor": "competitors"
      },
      {
        "label": "Le mot du créateur",
        "anchor": "from-the-maker"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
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
            "text": "ChatterMate répond aux clients à partir de vos documents avec le modèle de votre choix et transfère la conversation à une personne si besoin."
          },
          {
            "type": "plain-terms",
            "text": "C’est la bulle de chat d’un site avec la boîte de réception de l’équipe derrière. Une IA rédige les premières réponses, et vous décidez si elle tourne sur votre propre machine."
          }
        ],
        "items": [
          "Le code auto-hébergé est gratuit sous licence Apache-2.0",
          "Certaines fonctions n’existent que dans l’édition hébergée payante",
          "Selon l’éditeur, ChatterMate utilise environ 1,6 Go de RAM au repos : 4 Go et 2 vCPU suffisent hors modèle local ; la page d’auto-hébergement conseille encore 8 Go pour débuter",
          "Pas d’installateur graphique : il faut un terminal et Docker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "Qu’est-ce que ChatterMate ?",
        "content": "**ChatterMate associe un agent de support IA aux outils de helpdesk dont l’équipe a besoin quand l’agent ne résout pas un cas.** Les fonctions ci-dessous sont celles annoncées par le projet.",
        "items": [
          "Canaux : widget web, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS et e-mail",
          "Base de connaissances à partir de pages web, de sitemaps et de PDF, avec centre d’aide généré",
          "Boîte partagée, tickets, collecte de prospects synchronisée avec HubSpot et Pipedrive, tickets Jira",
          "Connexion d’outils via MCP et éditeur visuel de workflows",
          "Éditeur : le site cite Runix B et l’équipe ChatterMate ; nous n’avons trouvé ni adresse ni pays"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "Ce qui reste sur votre serveur et ce qui en sort",
        "content": "**En auto-hébergement, le choix du modèle détermine si le texte des messages part vers un fournisseur d’IA externe ; les canaux connectés sont une autre voie.** Ces informations viennent des pages du projet ; PromptQuorum n’a pas surveillé le trafic réseau.",
        "itemHeadings": true,
        "columns": [
          "Élément",
          "Où il tourne"
        ],
        "rows": [
          {
            "Élément": "Application et base",
            "Où il tourne": "Votre serveur, dans des conteneurs Docker"
          },
          {
            "Élément": "Embeddings de recherche",
            "Où il tourne": "En local sur votre serveur, selon l’éditeur"
          },
          {
            "Élément": "Réponses IA, modèle local",
            "Où il tourne": "Ollama, llama.cpp, LM Studio ou serveur compatible"
          },
          {
            "Élément": "Réponses IA, modèle hébergé",
            "Où il tourne": "Le fournisseur choisi reçoit le texte et le contexte"
          },
          {
            "Élément": "Canaux connectés",
            "Où il tourne": "Les messages passent aussi par WhatsApp, Slack, etc."
          }
        ],
        "items": [
          "Pour un modèle local, les notes de version demandent `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` dans la configuration du backend",
          "Il faut un modèle avec appel d’outils d’au moins 7B ; llama.cpp nécessite l’option `--jinja`",
          "Sur CPU ou petit GPU, les notes conseillent de porter `AGENT_RUN_TIMEOUT` à 300–600 secondes"
        ],
        "note": "Entraînement de l’IA : la politique de confidentialité et les conditions (mises à jour le 17 décembre 2026) indiquent toutes deux que les conversations, bases de connaissances et autres données clients ne servent pas à entraîner ni à affiner de modèle d’IA."
      },
      "downloads": {
        "id": "download-links",
        "title": "Installer ChatterMate : les commandes",
        "content": "**L’auto-hébergement demande un terminal, Node.js 16 ou plus récent et Docker avec Compose.**",
        "columns": [
          "Option",
          "Commande ou lien"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Commande ou lien": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "Option": "Confidentialité",
            "Commande ou lien": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "Option": "1. Installer l’outil",
            "Commande ou lien": "`npm install -g chattermate-deploy`"
          },
          {
            "Option": "2. Créer un projet",
            "Commande ou lien": "`chattermate-deploy init my-chattermate`"
          },
          {
            "Option": "3. Démarrer",
            "Commande ou lien": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "Option": "Coolify",
            "Commande ou lien": "[Guide Coolify avec fichier compose](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "Option": "Panelica",
            "Commande ou lien": "[Panelica : installation en un clic (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "Option": "Code source",
            "Commande ou lien": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "La commande `chattermate-deploy reset` efface toutes les données. Le fournisseur de modèle se configure ensuite dans le tableau de bord."
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licence de ChatterMate",
        "content": "**L’auto-hébergement n’implique aucun frais de licence ; le cloud est facturé selon le nombre de réponses IA.** Prix en dollars US affichés par l’éditeur le 17 décembre 2026.",
        "columns": [
          "Offre",
          "Prix et réponses IA"
        ],
        "rows": [
          {
            "Offre": "Auto-hébergé",
            "Prix et réponses IA": "$0 (Apache-2.0)"
          },
          {
            "Offre": "Cloud Free",
            "Prix et réponses IA": "$0 / 50 par mois"
          },
          {
            "Offre": "Cloud Growth",
            "Prix et réponses IA": "$9.99 par mois / 2 500"
          },
          {
            "Offre": "Cloud Pro",
            "Prix et réponses IA": "$24.99 par mois / 7 500"
          },
          {
            "Offre": "Enterprise",
            "Prix et réponses IA": "Sur devis"
          }
        ],
        "note": "C’est un produit open core. Selon l’éditeur, l’outil en ligne de commande du service hébergé, le serveur MCP, les jetons d’accès, la facturation, le modèle IA géré, la connexion Meta en un clic et l’application d’administration Shopify ne figurent pas dans le code open source. Facturation annuelle : Growth $99.90, Pro $249.90. Selon l’éditeur, les nouveaux comptes ont 14 jours de Growth sans carte bancaire et, sur les offres payantes, les réponses utilisant votre propre clé d’IA ne sont pas décomptées."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "À qui s’adresse ChatterMate ?",
        "content": "Il convient aux équipes qui ont autant besoin d’une boîte de support que d’un chatbot.",
        "subsections": [
          {
            "title": "À envisager si vous",
            "list": [
              "Voulez garder les conversations et la base sur votre serveur",
              "Avez besoin du transfert à un humain et de tickets",
              "Exploitez déjà un serveur de modèles et savez maintenir Docker"
            ]
          },
          {
            "title": "Cherchez ailleurs si vous",
            "list": [
              "Voulez une application de bureau installable en un double-clic",
              "Exigez toutes les fonctions hébergées en open source",
              "Avez besoin d’un éditeur qui publie son adresse"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "Alternatives à ChatterMate",
        "content": "**Ces outils ne sont pas des helpdesks au même sens, mais servent souvent à créer un chatbot sur ses propres documents.**",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Différence"
        ],
        "rows": [
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "Différence": "Créateur d’applications et de workflows IA"
          },
          {
            "Outil": "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Différence": "Éditeur visuel de flux LLM"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Différence": "Chat avec vos documents, bureau ou serveur"
          }
        ],
        "note": "Consultez l’[annuaire des logiciels LLM locaux](/directory) pour le catalogue complet."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Le mot du créateur",
        "content": [
          "Olivia, de ChatterMate, a répondu à cette présentation avec des corrections sur les tarifs, la version actuelle, la taille du serveur, l’auto-hébergement et les conditions ; elles sont intégrées. Le texte ci-dessous, du fondateur Runix B, reprend les mots du créateur et non une évaluation indépendante de PromptQuorum.",
          "« J’ai créé ChatterMate parce que les plateformes de chatbot que je voyais ajoutaient l’IA à ce qu’elles avaient déjà. Aucune n’avait été conçue autour de l’IA dès le départ, et aucune n’exploitait ce qu’elle sait vraiment faire. ChatterMate est conçu pour l’ère de l’IA : il se met en place vite, l’IA fait l’essentiel du travail et votre équipe récupère du temps pour les conversations qui demandent une personne. Je l’ai publié en open source pour que d’autres n’aient pas à le réinventer. »"
        ],
        "note": "— Runix B, fondateur de ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ChatterMate fonctionne-t-il avec Ollama ?",
            "a": "Oui. Les notes de version citent Ollama, llama.cpp et LM Studio ; le modèle doit gérer l’appel d’outils."
          },
          {
            "q": "Faut-il une clé API pour la recherche documentaire ?",
            "a": "Non, selon l’éditeur : les embeddings sont calculés sur votre serveur."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Pas pour ChatterMate lui-même. Un modèle local demande bien plus de mémoire que la plateforme et reste lent sans GPU adapté."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Nous n’avons trouvé aucune application sur l’App Store ou Google Play dans les pages consultées."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "Site officiel"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "Installation et matériel"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "Contenu de l’édition open source"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "Offres cloud"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "Traitement des données"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "Conditions d’utilisation"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Déploiement avec Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Installation Docker et panneaux d’hébergement"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "Code source, README et licence"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "Notes de version"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — créer des applications IA visuellement",
          "[Présentation d’AnythingLLM](/fr/power-local-llm/anythingllm-review) — discuter avec ses documents",
          "[Annuaire des logiciels LLM locaux](/directory) — tous les outils d’IA locale"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-es.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "Equipos que quieren un chat de soporte y un helpdesk en su propio servidor y con su propio modelo",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate: atención al cliente con IA autoalojada y un modelo local",
    "seoTitle": "ChatterMate: soporte con IA autoalojado y LLM local",
    "intro": "ChatterMate ([chattermate.chat](https://chattermate.chat), código en [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) es una plataforma de atención al cliente en la que un agente de IA responde con tu base de conocimiento y deriva a personas. Aquí verás qué se queda en tu servidor, cómo instalarlo, cuánto cuesta la nube y dónde termina la edición de código abierto.",
    "metaDescription": "ChatterMate es un helpdesk con IA open core que puedes alojar con Ollama, llama.cpp o LM Studio. Qué se queda en local, instalación, precios y límites.",
    "readTime": "5 min de lectura",
    "targetKeywords": [
      "ChatterMate opiniones",
      "atención al cliente con IA autoalojada",
      "helpdesk IA código abierto",
      "widget de chat IA con Ollama",
      "precios ChatterMate"
    ],
    "leadAnswerBlock": "**ChatterMate es una plataforma open core de atención al cliente con IA, con widget de chat, bandeja compartida y tickets.** Puedes alojarla en tu servidor con un modelo local; la empresa también la vende como servicio en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿ChatterMate funciona en local?",
        "answer": "Sí, si lo alojas tú y lo conectas a tu propio servidor de modelos, como Ollama. Con la nube o un proveedor de modelos alojado, el texto de los mensajes sale de tu servidor.",
        "bullets": [
          "Versión actual: v1.0.43; última actualización del repositorio el " + formatDisplayDate('2026-12-16', 'es') + "",
          "Estrellas en GitHub: " + starsFor('es')('chattermate') + "",
          "PromptQuorum no lo ha instalado ni probado"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "tldr"
      },
      {
        "label": "¿Qué es ChatterMate?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "Qué se queda en tu servidor y qué no",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "Instalar ChatterMate: los comandos",
        "anchor": "download-links"
      },
      {
        "label": "Precios y licencia de ChatterMate",
        "anchor": "pricing"
      },
      {
        "label": "¿Para quién es ChatterMate?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "Alternativas a ChatterMate",
        "anchor": "competitors"
      },
      {
        "label": "Del creador",
        "anchor": "from-the-maker"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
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
            "text": "ChatterMate responde a tus clientes a partir de tus documentos con el modelo que elijas y pasa la conversación a una persona cuando hace falta."
          },
          {
            "type": "plain-terms",
            "text": "Es la burbuja de chat de una web más la bandeja del equipo que hay detrás. Una IA escribe las primeras respuestas y tú decides si esa IA se ejecuta en tu propio equipo."
          }
        ],
        "items": [
          "El código autoalojado es gratuito con licencia Apache-2.0",
          "Algunas funciones solo existen en la edición alojada de pago",
          "Según el fabricante, ChatterMate usa unos 1,6 GB de RAM en reposo, así que bastan 4 GB y 2 vCPU sin contar un modelo local; la página de autoalojamiento aún sugiere 8 GB para empezar",
          "No hay instalador: la configuración usa terminal y Docker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "¿Qué es ChatterMate?",
        "content": "**ChatterMate une un agente de soporte con IA a las herramientas de helpdesk que el equipo usa cuando el agente no resuelve un caso.** Estas son las funciones que anuncia el proyecto.",
        "items": [
          "Canales: widget web, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS y correo",
          "Base de conocimiento a partir de páginas web, sitemaps y PDF, con centro de ayuda generado",
          "Bandeja compartida, tickets, captación de leads sincronizada con HubSpot y Pipedrive, tickets en Jira",
          "Conexión de herramientas por MCP y editor visual de flujos",
          "Fabricante: la web menciona a Runix B y el equipo de ChatterMate; no hallamos dirección ni país"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "Qué se queda en tu servidor y qué no",
        "content": "**Al autoalojarlo, el modelo que elijas decide si el texto de los mensajes llega a un proveedor de IA externo; los canales conectados son otra vía.** Los datos proceden de las páginas del proyecto; PromptQuorum no analizó el tráfico de red.",
        "itemHeadings": true,
        "columns": [
          "Parte",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Parte": "Aplicación y base de datos",
            "Dónde se ejecuta": "Tu servidor, en contenedores Docker"
          },
          {
            "Parte": "Embeddings de búsqueda",
            "Dónde se ejecuta": "En tu servidor, según el fabricante"
          },
          {
            "Parte": "Respuestas, modelo local",
            "Dónde se ejecuta": "Ollama, llama.cpp, LM Studio u otro compatible"
          },
          {
            "Parte": "Respuestas, modelo alojado",
            "Dónde se ejecuta": "El proveedor elegido recibe texto y contexto"
          },
          {
            "Parte": "Canales conectados",
            "Dónde se ejecuta": "Los mensajes pasan también por WhatsApp, Slack, etc."
          }
        ],
        "items": [
          "Para modelos locales, las notas de versión indican `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` en la configuración del backend",
          "Piden un modelo con llamada a herramientas de 7B o más; llama.cpp necesita la opción `--jinja`",
          "En CPU o una GPU pequeña, sugieren subir `AGENT_RUN_TIMEOUT` a 300–600 segundos"
        ],
        "note": "Entrenamiento de IA: la política de privacidad y los términos (actualizados el 17 de diciembre de 2026) dicen que las conversaciones, las bases de conocimiento y demás datos de clientes no se usan para entrenar ni ajustar ningún modelo de IA."
      },
      "downloads": {
        "id": "download-links",
        "title": "Instalar ChatterMate: los comandos",
        "content": "**Para autoalojarlo necesitas una terminal, Node.js 16 o posterior y Docker con Compose.**",
        "columns": [
          "Opción",
          "Comando o enlace"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Comando o enlace": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "Opción": "Privacidad",
            "Comando o enlace": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "Opción": "1. Instalar la herramienta",
            "Comando o enlace": "`npm install -g chattermate-deploy`"
          },
          {
            "Opción": "2. Crear un proyecto",
            "Comando o enlace": "`chattermate-deploy init my-chattermate`"
          },
          {
            "Opción": "3. Arrancar",
            "Comando o enlace": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "Opción": "Coolify",
            "Comando o enlace": "[Guía de Coolify con archivo compose](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "Opción": "Panelica",
            "Comando o enlace": "[Panelica: instalación en un clic (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "Opción": "Código fuente",
            "Comando o enlace": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "El comando `chattermate-deploy reset` borra todos los datos. El proveedor del modelo se configura después en el panel."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios y licencia de ChatterMate",
        "content": "**Autoalojarlo no tiene coste de licencia; la nube se cobra según el número de respuestas de IA.** Precios en dólares estadounidenses publicados el 17 de diciembre de 2026.",
        "columns": [
          "Plan",
          "Precio y respuestas IA"
        ],
        "rows": [
          {
            "Plan": "Autoalojado",
            "Precio y respuestas IA": "$0 (Apache-2.0)"
          },
          {
            "Plan": "Cloud Free",
            "Precio y respuestas IA": "$0 / 50 al mes"
          },
          {
            "Plan": "Cloud Growth",
            "Precio y respuestas IA": "$9.99 al mes / 2,500"
          },
          {
            "Plan": "Cloud Pro",
            "Precio y respuestas IA": "$24.99 al mes / 7,500"
          },
          {
            "Plan": "Enterprise",
            "Precio y respuestas IA": "A medida"
          }
        ],
        "note": "Es un producto open core. Según el fabricante, la herramienta de línea de comandos del servicio alojado, el servidor MCP, los tokens de acceso, la facturación, el modelo de IA gestionado, el inicio con Meta en un clic y la app de administración de Shopify no están en el código abierto. Pago anual: Growth $99.90, Pro $249.90. Según el fabricante, las cuentas nuevas tienen 14 días de Growth sin tarjeta y, en los planes de pago, las respuestas con tu propia clave de IA no se cuentan."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "¿Para quién es ChatterMate?",
        "content": "Encaja con equipos que necesitan una bandeja de soporte tanto como un chatbot.",
        "subsections": [
          {
            "title": "Considéralo si",
            "list": [
              "Quieres los chats y la base de datos en tu servidor",
              "Necesitas traspaso a personas y tickets",
              "Ya tienes un servidor de modelos y puedes mantener Docker"
            ]
          },
          {
            "title": "Busca otra opción si",
            "list": [
              "Quieres una app de escritorio de doble clic",
              "Necesitas todas las funciones alojadas en la edición abierta",
              "Necesitas un proveedor que publique su dirección"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "Alternativas a ChatterMate",
        "content": "**Estas herramientas no son helpdesks en el mismo sentido, pero sirven a menudo para crear un chatbot sobre tus documentos.**",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "En qué se diferencia"
        ],
        "rows": [
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "En qué se diferencia": "Creador de apps y flujos de IA"
          },
          {
            "Herramienta": "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "En qué se diferencia": "Editor visual de flujos LLM"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "En qué se diferencia": "Chat con tus documentos, escritorio o servidor"
          }
        ],
        "note": "Consulta el [directorio de software LLM local](/directory) para ver el catálogo completo."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Del creador",
        "content": [
          "Olivia, de ChatterMate, respondió a este análisis con correcciones sobre precios, versión actual, tamaño del servidor, autoalojamiento y términos; ya están aplicadas. El texto siguiente, del fundador Runix B, son palabras del creador y no una evaluación independiente de PromptQuorum.",
          "«Creé ChatterMate porque las plataformas de chatbot que veía encajaban la IA en lo que ya tenían. Ninguna se había diseñado desde el principio en torno a la IA y ninguna aprovechaba lo que realmente puede hacer. ChatterMate está hecho para la era de la IA: se configura rápido, la IA hace la mayor parte del trabajo y tu equipo recupera tiempo para las conversaciones que necesitan a una persona. Lo publiqué como código abierto para que otros no tengan que reinventarlo.»"
        ],
        "note": "— Runix B, fundador de ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿ChatterMate funciona con Ollama?",
            "a": "Sí. Las notas de versión citan Ollama, llama.cpp y LM Studio; el modelo debe admitir llamada a herramientas."
          },
          {
            "q": "¿Necesito una clave API para la búsqueda de conocimiento?",
            "a": "No, según el fabricante: los embeddings se generan en tu servidor."
          },
          {
            "q": "¿Necesito una GPU?",
            "a": "No para ChatterMate en sí. Un modelo local necesita mucha más memoria que la plataforma y va lento sin una GPU adecuada."
          },
          {
            "q": "¿Hay app para el móvil?",
            "a": "En las páginas revisadas no encontramos ninguna app en App Store ni en Google Play."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "Sitio oficial"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "Instalación y hardware"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "Qué incluye la edición abierta"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "Planes en la nube"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "Tratamiento de datos"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "Términos de uso"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Despliegue con Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Instalación con Docker y paneles de hosting"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "Código, README y licencia"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "Notas de versión"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — crear apps de IA con un editor visual",
          "[Análisis de AnythingLLM](/es/power-local-llm/anythingllm-review) — chatear con tus documentos",
          "[Directorio de software LLM local](/directory) — todas las herramientas de IA local"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-pt.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "Equipes que querem um chat de suporte com helpdesk no próprio servidor e com o próprio modelo",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate: suporte ao cliente com IA auto-hospedado e modelo local",
    "seoTitle": "ChatterMate: suporte com IA auto-hospedado e LLM local",
    "intro": "O ChatterMate ([chattermate.chat](https://chattermate.chat), código em [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) é uma plataforma de suporte ao cliente em que um agente de IA responde com sua base de conhecimento e transfere para pessoas. Veja o que fica no seu servidor, como instalar, quanto custa a nuvem e onde termina a edição de código aberto.",
    "metaDescription": "O ChatterMate é um helpdesk com IA open core para hospedar com Ollama, llama.cpp ou LM Studio. O que fica local, instalação, preços da nuvem e limites.",
    "readTime": "5 min de leitura",
    "targetKeywords": [
      "ChatterMate análise",
      "suporte ao cliente com IA auto-hospedado",
      "helpdesk IA código aberto",
      "widget de chat IA com Ollama",
      "preços ChatterMate"
    ],
    "leadAnswerBlock": "**O ChatterMate é uma plataforma open core de suporte ao cliente com IA, com widget de chat, caixa de entrada compartilhada e tickets.** Você pode hospedá-la no seu servidor com um modelo local; a empresa também a vende como serviço em nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O ChatterMate roda localmente?",
        "answer": "Sim, se você hospedar e conectar a um servidor de modelos seu, como o Ollama. Na nuvem ou com um provedor de modelos hospedado, o texto das mensagens sai do seu servidor.",
        "bullets": [
          "Versão atual: v1.0.43; última atualização do repositório em " + formatDisplayDate('2026-12-16', 'pt') + "",
          "Estrelas no GitHub: " + starsFor('pt')('chattermate') + "",
          "O PromptQuorum não instalou nem testou o software"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "tldr"
      },
      {
        "label": "O que é o ChatterMate?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "O que fica no seu servidor e o que sai",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "Instalar o ChatterMate: os comandos",
        "anchor": "download-links"
      },
      {
        "label": "Preços e licença do ChatterMate",
        "anchor": "pricing"
      },
      {
        "label": "Para quem é o ChatterMate?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "Alternativas ao ChatterMate",
        "anchor": "competitors"
      },
      {
        "label": "Do criador",
        "anchor": "from-the-maker"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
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
            "text": "O ChatterMate responde a clientes a partir dos seus documentos com o modelo que você escolher e passa a conversa a uma pessoa quando necessário."
          },
          {
            "type": "plain-terms",
            "text": "Pense no balão de chat de um site junto com a caixa de entrada da equipe. Uma IA escreve as primeiras respostas, e você decide se ela roda no seu próprio computador."
          }
        ],
        "items": [
          "O código auto-hospedado é gratuito sob a licença Apache-2.0",
          "Alguns recursos existem só na edição hospedada paga",
          "Segundo o fabricante, o ChatterMate usa cerca de 1,6 GB de RAM em repouso, portanto 4 GB e 2 vCPUs bastam sem contar um modelo local; a página de auto-hospedagem ainda sugere 8 GB para começar",
          "Não há instalador: a configuração usa terminal e Docker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "O que é o ChatterMate?",
        "content": "**O ChatterMate junta um agente de suporte com IA às ferramentas de helpdesk que a equipe usa quando o agente não resolve um caso.** Os recursos abaixo são os que o projeto informa.",
        "items": [
          "Canais: widget no site, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS e e-mail",
          "Base de conhecimento a partir de páginas, sitemaps e PDFs, com central de ajuda gerada",
          "Caixa compartilhada, tickets, captura de leads sincronizada com HubSpot e Pipedrive, tickets no Jira",
          "Conexão de ferramentas via MCP e editor visual de fluxos",
          "Fabricante: o site cita Runix B e a equipe ChatterMate; não encontramos endereço nem país"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "O que fica no seu servidor e o que sai",
        "content": "**Na auto-hospedagem, a escolha do modelo define se o texto das mensagens vai para um provedor de IA externo; os canais conectados são outro caminho.** As informações vêm das páginas do projeto; o PromptQuorum não monitorou o tráfego de rede.",
        "itemHeadings": true,
        "columns": [
          "Parte",
          "Onde roda"
        ],
        "rows": [
          {
            "Parte": "Aplicação e banco de dados",
            "Onde roda": "Seu servidor, em contêineres Docker"
          },
          {
            "Parte": "Embeddings de busca",
            "Onde roda": "No seu servidor, segundo o fabricante"
          },
          {
            "Parte": "Respostas, modelo local",
            "Onde roda": "Ollama, llama.cpp, LM Studio ou compatível"
          },
          {
            "Parte": "Respostas, modelo hospedado",
            "Onde roda": "O provedor escolhido recebe texto e contexto"
          },
          {
            "Parte": "Canais conectados",
            "Onde roda": "As mensagens passam também por WhatsApp, Slack etc."
          }
        ],
        "items": [
          "Para modelos locais, as notas de versão pedem `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` na configuração do backend",
          "É preciso um modelo com chamada de ferramentas de 7B ou mais; o llama.cpp precisa da opção `--jinja`",
          "Em CPU ou GPU pequena, as notas sugerem aumentar `AGENT_RUN_TIMEOUT` para 300–600 segundos"
        ],
        "note": "Treinamento de IA: a política de privacidade e os termos (atualizados em 17 de dezembro de 2026) dizem que conversas, bases de conhecimento e outros dados de clientes não são usados para treinar ou ajustar nenhum modelo de IA."
      },
      "downloads": {
        "id": "download-links",
        "title": "Instalar o ChatterMate: os comandos",
        "content": "**Para hospedar você precisa de um terminal, Node.js 16 ou mais recente e Docker com Compose.**",
        "columns": [
          "Opção",
          "Comando ou link"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Comando ou link": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "Opção": "Privacidade",
            "Comando ou link": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "Opção": "1. Instalar a ferramenta",
            "Comando ou link": "`npm install -g chattermate-deploy`"
          },
          {
            "Opção": "2. Criar um projeto",
            "Comando ou link": "`chattermate-deploy init my-chattermate`"
          },
          {
            "Opção": "3. Iniciar",
            "Comando ou link": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "Opção": "Coolify",
            "Comando ou link": "[Guia do Coolify com arquivo compose](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "Opção": "Panelica",
            "Comando ou link": "[Panelica: instalação com um clique (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "Opção": "Código-fonte",
            "Comando ou link": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "O comando `chattermate-deploy reset` apaga todos os dados. O provedor do modelo é configurado depois no painel."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços e licença do ChatterMate",
        "content": "**Hospedar por conta própria não tem taxa de licença; a nuvem é cobrada pelo número de respostas de IA.** Preços em dólares americanos publicados em 17 de dezembro de 2026.",
        "columns": [
          "Plano",
          "Preço e respostas de IA"
        ],
        "rows": [
          {
            "Plano": "Auto-hospedado",
            "Preço e respostas de IA": "$0 (Apache-2.0)"
          },
          {
            "Plano": "Cloud Free",
            "Preço e respostas de IA": "$0 / 50 por mês"
          },
          {
            "Plano": "Cloud Growth",
            "Preço e respostas de IA": "$9.99 por mês / 2.500"
          },
          {
            "Plano": "Cloud Pro",
            "Preço e respostas de IA": "$24.99 por mês / 7.500"
          },
          {
            "Plano": "Enterprise",
            "Preço e respostas de IA": "Sob consulta"
          }
        ],
        "note": "É um produto open core. Segundo o fabricante, a ferramenta de linha de comando do serviço hospedado, o servidor MCP, os tokens de acesso, a cobrança, o modelo de IA gerenciado, o login da Meta em um clique e o app de administração da Shopify não estão no código aberto. Cobrança anual: Growth $99.90, Pro $249.90. Segundo o fabricante, contas novas têm 14 dias de Growth sem cartão e, nos planos pagos, respostas que usam sua própria chave de IA não são contadas."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "Para quem é o ChatterMate?",
        "content": "Serve a equipes que precisam tanto de uma caixa de suporte quanto de um chatbot.",
        "subsections": [
          {
            "title": "Considere se você",
            "list": [
              "Quer os chats e o banco de dados no seu servidor",
              "Precisa de transferência para pessoas e tickets",
              "Já roda um servidor de modelos e consegue manter Docker"
            ]
          },
          {
            "title": "Procure outra opção se você",
            "list": [
              "Quer um app de desktop com instalação em dois cliques",
              "Precisa de todos os recursos hospedados na edição aberta",
              "Precisa de um fornecedor que publique o endereço"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "Alternativas ao ChatterMate",
        "content": "**Estas ferramentas não são helpdesks no mesmo sentido, mas são usadas para criar um chatbot sobre seus documentos.**",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Diferença": "Criador de apps e fluxos de IA"
          },
          {
            "Ferramenta": "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Diferença": "Editor visual de fluxos LLM"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Diferença": "Chat com seus documentos, desktop ou servidor"
          }
        ],
        "note": "Veja o [diretório de software LLM local](/directory) para o catálogo completo."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Do criador",
        "content": [
          "Olivia, do ChatterMate, respondeu a esta análise com correções sobre preços, versão atual, tamanho do servidor, auto-hospedagem e termos; elas foram aplicadas. O texto abaixo, do fundador Runix B, são palavras do criador, não uma avaliação independente da PromptQuorum.",
          "“Criei o ChatterMate porque as plataformas de chatbot que eu via encaixavam a IA no que já tinham. Nenhuma foi projetada desde o início em torno da IA, e nenhuma usava o que ela realmente sabe fazer. O ChatterMate foi feito para a era da IA: é rápido de configurar, a IA cuida da maior parte do trabalho e sua equipe ganha tempo para as conversas que precisam de uma pessoa. Publiquei como código aberto para que outros não precisem reinventá-lo.”"
        ],
        "note": "— Runix B, fundador do ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O ChatterMate funciona com o Ollama?",
            "a": "Sim. As notas de versão citam Ollama, llama.cpp e LM Studio; o modelo precisa suportar chamada de ferramentas."
          },
          {
            "q": "Preciso de chave de API para a busca na base?",
            "a": "Não, segundo o fabricante: os embeddings são gerados no seu servidor."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Não para o ChatterMate em si. Um modelo local exige muito mais memória que a plataforma e fica lento sem uma GPU adequada."
          },
          {
            "q": "Existe app para celular?",
            "a": "Nas páginas consultadas não encontramos app na App Store nem no Google Play."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "Site oficial"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "Instalação e hardware"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "O que a edição aberta inclui"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "Planos na nuvem"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "Tratamento de dados"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "Termos de uso"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Implantação com Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Instalação com Docker e painéis de hospedagem"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "Código, README e licença"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "Notas de versão"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — criar apps de IA com editor visual",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — conversar com seus documentos",
          "[Diretório de software LLM local](/directory) — todas as ferramentas de IA local"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-ja.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "自社サーバーと自分のモデルで、サポートチャットとヘルプデスクを運用したいチーム",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMateレビュー：ローカルモデルで自己ホストできるAIカスタマーサポート",
    "seoTitle": "ChatterMateレビュー：ローカルLLMで自己ホストするAIサポート",
    "intro": "ChatterMate（[chattermate.chat](https://chattermate.chat)、ソースは[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)）は、AIエージェントがナレッジベースから回答し、必要に応じて担当者へ引き継ぐカスタマーサポート基盤です。このレビューでは、自社サーバーに残るもの、導入方法、クラウド版の料金、オープンソース版の範囲を説明します。",
    "metaDescription": "ChatterMateはOllama、llama.cpp、LM Studioと自己ホストできるオープンコアのAIヘルプデスクです。ローカルに残るデータ、導入手順、クラウド料金と制限を解説します。",
    "readTime": "5分で読める",
    "targetKeywords": [
      "ChatterMate レビュー",
      "AIカスタマーサポート 自己ホスト",
      "オープンソース AIヘルプデスク",
      "Ollama チャットウィジェット",
      "ChatterMate 料金"
    ],
    "leadAnswerBlock": "**ChatterMateは、Webチャットウィジェット、共有受信箱、チケット機能を備えたオープンコアのAIサポート基盤です。** 自社サーバーでローカルモデルと組み合わせて運用でき、クラウドサービスとしても販売されています。",
    "quickAnswerTop": {
      "ja": {
        "question": "ChatterMateはローカルで動きますか？",
        "answer": "はい。自己ホストして、Ollamaなど自分のモデルサーバーに接続すれば可能です。クラウド版や外部のモデル事業者を使うと、メッセージ本文は自社サーバーの外に送られます。",
        "bullets": [
          "現行バージョン：v1.0.43、リポジトリの最終更新日：" + formatDisplayDate('2026-12-16', 'ja') + "",
          "GitHubスター数：" + starsFor('ja')('chattermate') + "",
          "PromptQuorumはインストールもテストもしていません"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "tldr"
      },
      {
        "label": "ChatterMateとは？",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "自社サーバーに残るものと外に出るもの",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "ChatterMateの導入：インストールコマンド",
        "anchor": "download-links"
      },
      {
        "label": "ChatterMateの料金とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "ChatterMateはどんな人に向いていますか？",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "ChatterMateの代替ツール",
        "anchor": "competitors"
      },
      {
        "label": "開発者より",
        "anchor": "from-the-maker"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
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
            "text": "ChatterMateは、選んだ言語モデルで自社の文書から顧客の質問に答え、必要なら担当者に会話を引き継ぎます。"
          },
          {
            "type": "plain-terms",
            "text": "Webサイトのチャット窓と、その裏にあるチームの受信箱です。最初の回答はAIが書き、そのAIを自分のコンピューターで動かすかどうかは自分で決められます。"
          }
        ],
        "items": [
          "自己ホスト版のコードはApache-2.0ライセンスで無料です",
          "一部の機能は有料のホスト版にしかありません",
          "開発元によると、ChatterMateの待機時のRAM使用量は約1.6 GBで、ローカルモデル分を除けば4 GBと2 vCPUで足ります（セルフホストのページでは開始時の目安として今も8 GBを案内しています）",
          "インストーラーはなく、ターミナルとDockerで導入します"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "ChatterMateとは？",
        "content": "**ChatterMateは、AIサポートエージェントと、AIが解決できない場合にチームが使うヘルプデスク機能をまとめた製品です。** 以下はプロジェクトが掲げている機能です。",
        "items": [
          "対応チャネル：Webウィジェット、WhatsApp、Instagram、Messenger、Telegram、LINE、Slack、SMS、メール",
          "Webページ、サイトマップ、PDFから作るナレッジベースと、自動生成のヘルプセンター",
          "共有受信箱、チケット、HubSpotとPipedriveに同期するリード獲得、Jira起票",
          "MCPによるツール接続とビジュアルワークフローエディター",
          "開発元：公式サイトはRunix BとChatterMateチームを挙げています。会社の住所や国は確認できませんでした"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "自社サーバーに残るものと外に出るもの",
        "content": "**自己ホストでは、どのモデルを選ぶかでメッセージ本文が外部のAI事業者に送られるかが決まります。接続したチャネルは別の経路です。** 以下はプロジェクトのページに基づく情報で、PromptQuorumは通信を監視していません。",
        "itemHeadings": true,
        "columns": [
          "構成要素",
          "実行場所"
        ],
        "rows": [
          {
            "構成要素": "アプリとデータベース",
            "実行場所": "自社サーバーのDockerコンテナ"
          },
          {
            "構成要素": "検索用の埋め込み",
            "実行場所": "開発元によると自社サーバー内で生成"
          },
          {
            "構成要素": "AI回答（ローカル）",
            "実行場所": "Ollama、llama.cpp、LM Studioなど互換サーバー"
          },
          {
            "構成要素": "AI回答（外部モデル）",
            "実行場所": "選んだ事業者に本文と文脈が送られる"
          },
          {
            "構成要素": "接続したチャネル",
            "実行場所": "WhatsAppやSlackなどのサービスも経由する"
          }
        ],
        "items": [
          "ローカルモデルでは、リリースノートによるとバックエンドの設定で`JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE`を指定します",
          "ツール呼び出しに対応した7B以上のモデルが必要で、llama.cppには`--jinja`オプションが必要です",
          "CPUや小型GPUでは`AGENT_RUN_TIMEOUT`を300〜600秒に延ばすことが推奨されています"
        ],
        "note": "AI学習：プライバシーポリシーと利用規約（2026年12月17日更新）はいずれも、会話、ナレッジベース、その他の顧客データをAIモデルの学習やファインチューニングに使わないとしています。"
      },
      "downloads": {
        "id": "download-links",
        "title": "ChatterMateの導入：インストールコマンド",
        "content": "**自己ホストには、ターミナル、Node.js 16以上、Docker（Compose付き）が必要です。**",
        "columns": [
          "項目",
          "コマンドまたはリンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "コマンドまたはリンク": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "項目": "プライバシーポリシー",
            "コマンドまたはリンク": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "項目": "1. ツールを導入",
            "コマンドまたはリンク": "`npm install -g chattermate-deploy`"
          },
          {
            "項目": "2. プロジェクト作成",
            "コマンドまたはリンク": "`chattermate-deploy init my-chattermate`"
          },
          {
            "項目": "3. 起動",
            "コマンドまたはリンク": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "項目": "Coolify",
            "コマンドまたはリンク": "[compose ファイル付きの Coolify ガイド](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "項目": "Panelica",
            "コマンドまたはリンク": "[Panelica のワンクリック導入（Docker Manager）](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "項目": "ソースコード",
            "コマンドまたはリンク": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "`chattermate-deploy reset`はすべてのデータを削除します。モデル事業者の設定は後でダッシュボードから行います。"
      },
      "pricing": {
        "id": "pricing",
        "title": "ChatterMateの料金とライセンス",
        "content": "**自己ホストはライセンス料がかかりません。クラウド版はAIの返信数に応じた料金です。** 2026年12月17日に掲載されていた米ドル価格です。",
        "columns": [
          "プラン",
          "料金とAI返信数"
        ],
        "rows": [
          {
            "プラン": "自己ホスト",
            "料金とAI返信数": "$0（Apache-2.0）"
          },
          {
            "プラン": "Cloud Free",
            "料金とAI返信数": "$0／月50件"
          },
          {
            "プラン": "Cloud Growth",
            "料金とAI返信数": "月$9.99／2,500件"
          },
          {
            "プラン": "Cloud Pro",
            "料金とAI返信数": "月$24.99／7,500件"
          },
          {
            "プラン": "Enterprise",
            "料金とAI返信数": "個別見積もり"
          }
        ],
        "note": "オープンコア製品です。開発元によると、ホスト版用のコマンドラインツール、MCPサーバー、アクセストークン、課金機能、マネージドAIモデル、ワンクリックのMetaサインイン、Shopify管理アプリはオープンソースのコードに含まれません。年払いはGrowthが$99.90、Proが$249.90です。開発元によると、新規アカウントはカード登録なしでGrowthを14日間利用でき、有料プランでは自分のAIキーを使う返信はカウントされません。"
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "ChatterMateはどんな人に向いていますか？",
        "content": "チャットボットと同じくらいサポート用の受信箱が必要なチームに向いています。",
        "subsections": [
          {
            "title": "向いている場合",
            "list": [
              "顧客チャットとデータベースを自社サーバーに置きたい",
              "担当者への引き継ぎとチケット機能が必要",
              "モデルサーバーを運用していてDockerを保守できる"
            ]
          },
          {
            "title": "他を検討したほうがよい場合",
            "list": [
              "ダブルクリックで入るデスクトップアプリが欲しい",
              "ホスト版の全機能がオープンソース版に必要",
              "会社住所を公開している事業者が必要"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "ChatterMateの代替ツール",
        "content": "**同じ意味でのヘルプデスクではありませんが、自社文書を使うチャットボット作りによく使われるツールです。**",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "違い"
        ],
        "rows": [
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "違い": "AIアプリとワークフローの構築ツール"
          },
          {
            "ツール": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "違い": "LLMフローのビジュアルエディター"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "違い": "文書とのチャット（デスクトップ／サーバー）"
          }
        ],
        "note": "全カタログは[ローカルLLMソフトウェア一覧](/directory)をご覧ください。"
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "開発者より",
        "content": [
          "ChatterMateのOlivia氏から、料金、現行バージョン、サーバー要件、セルフホスト、利用規約についての訂正が届き、反映しました。以下は創業者Runix B氏の言葉であり、PromptQuorumによる独自の評価ではありません。",
          "「私がChatterMateを作ったのは、目にしたチャットボット基盤が、どれも既存の仕組みにAIをはめ込んでいたからです。最初からAIを中心に設計されたものはなく、AIの本当の力を使っているものもありませんでした。ChatterMateはAI時代のために作られています。すぐに導入でき、作業の大半はAIが担い、チームは人が必要な会話に時間を使えます。ほかの人が作り直さなくて済むように、オープンソースにしました。」"
        ],
        "note": "— Runix B氏、ChatterMate創業者"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ChatterMateはOllamaで使えますか？",
            "a": "はい。リリースノートはOllama、llama.cpp、LM Studioを挙げています。モデルはツール呼び出しに対応している必要があります。"
          },
          {
            "q": "ナレッジ検索にAPIキーは必要ですか？",
            "a": "開発元によると不要です。埋め込みは自社サーバーで生成されます。"
          },
          {
            "q": "GPUは必要ですか？",
            "a": "ChatterMate本体には不要です。ローカルモデルは本体よりはるかに多くのメモリを使い、適したGPUがないと低速です。"
          },
          {
            "q": "スマホアプリはありますか？",
            "a": "確認したページでは、App StoreやGoogle Playのアプリは見つかりませんでした。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "公式サイト"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "導入手順とハードウェア"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "オープンソース版の範囲"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "クラウドの料金"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "データの取り扱い"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "利用規約"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Coolify での導入"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Docker の設定とホスティングパネル"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "ソースコード、README、ライセンス"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "リリースノート"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — ビジュアルエディターでAIアプリを作る",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 自分の文書とチャットする",
          "[ローカルLLMソフトウェア一覧](/directory) — ローカルAIツールの全カタログ"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-zh.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "希望在自有服务器上用自己的模型运行客服聊天和工单系统的团队",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate 评测：用本地模型自托管的 AI 客服系统",
    "seoTitle": "ChatterMate 评测：用本地大模型自托管的开放核心 AI 客服",
    "intro": "ChatterMate（[chattermate.chat](https://chattermate.chat)，源码见 [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)）是一个客服平台，AI 代理根据知识库回答问题，必要时转给人工。本文说明哪些数据留在你的服务器、如何安装、云端版价格，以及开源版的功能边界。",
    "metaDescription": "ChatterMate 是开放核心的 AI 客服系统，可搭配 Ollama、llama.cpp 或 LM Studio 自托管。本文介绍哪些数据留在本地、安装命令、云端价格以及开源版的限制。",
    "readTime": "阅读约5分钟",
    "targetKeywords": [
      "ChatterMate 评测",
      "自托管 AI 客服",
      "开源 AI 工单系统",
      "Ollama 网站聊天组件",
      "ChatterMate 价格"
    ],
    "leadAnswerBlock": "**ChatterMate 是一个开放核心的 AI 客服平台，包含网站聊天组件、共享收件箱和工单。** 你可以在自己的服务器上接入本地模型运行，厂商也提供付费云服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "ChatterMate 能在本地运行吗？",
        "answer": "可以，前提是自托管并连接你自己的模型服务器（如 Ollama）。使用云端版或第三方模型服务时，消息文本会离开你的服务器。",
        "bullets": [
          "当前版本：v1.0.43；代码库最后更新于 " + formatDisplayDate('2026-12-16', 'zh') + "",
          "GitHub 星标：" + starsFor('zh')('chattermate') + "",
          "PromptQuorum 未安装或测试过该软件"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "核心要点",
        "anchor": "tldr"
      },
      {
        "label": "ChatterMate 是什么？",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "哪些数据留在你的服务器，哪些会外发",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "安装 ChatterMate：命令步骤",
        "anchor": "download-links"
      },
      {
        "label": "ChatterMate 的价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "ChatterMate 适合谁？",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "ChatterMate 的替代工具",
        "anchor": "competitors"
      },
      {
        "label": "开发者的话",
        "anchor": "from-the-maker"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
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
            "text": "ChatterMate 用你选择的语言模型根据你的文档回答客户问题，并在需要时转给人工。"
          },
          {
            "type": "plain-terms",
            "text": "可以把它理解为网站上的聊天气泡，加上背后的团队收件箱。AI 先作答，这个 AI 是否运行在你自己的机器上由你决定。"
          }
        ],
        "items": [
          "自托管代码按 Apache-2.0 许可证免费",
          "部分功能仅在付费托管版中提供",
          "厂商表示 ChatterMate 空闲时约占用 1.6 GB 内存，因此不含本地模型时 4 GB 内存和 2 个 vCPU 就够用；其自托管页面仍建议以 8 GB 起步",
          "没有图形安装程序，需要用终端和 Docker 部署"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "ChatterMate 是什么？",
        "content": "**ChatterMate 把 AI 客服代理与团队处理疑难问题所需的工单工具结合在一起。** 以下是项目方列出的功能。",
        "items": [
          "渠道：网站组件、WhatsApp、Instagram、Messenger、Telegram、LINE、Slack、短信和邮件",
          "用网页、站点地图和 PDF 建立知识库，并生成帮助中心",
          "共享收件箱、工单、与 HubSpot 和 Pipedrive 同步的线索收集、创建 Jira 工单",
          "通过 MCP 连接工具，提供可视化流程编辑器",
          "开发者：官网列出 Runix B 与 ChatterMate 团队；我们未找到公司地址或所在国家"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "哪些数据留在你的服务器，哪些会外发",
        "content": "**自托管时，消息文本是否发给外部 AI 服务商取决于你选的模型；接入的渠道则是另一条路径。** 下表依据项目页面整理，PromptQuorum 未监测网络流量。",
        "itemHeadings": true,
        "columns": [
          "组成部分",
          "运行位置"
        ],
        "rows": [
          {
            "组成部分": "应用和数据库",
            "运行位置": "你的服务器上的 Docker 容器"
          },
          {
            "组成部分": "检索向量",
            "运行位置": "据厂商称在你的服务器本地生成"
          },
          {
            "组成部分": "AI 回答（本地模型）",
            "运行位置": "Ollama、llama.cpp、LM Studio 等兼容服务器"
          },
          {
            "组成部分": "AI 回答（托管模型）",
            "运行位置": "所选服务商会收到消息文本和上下文"
          },
          {
            "组成部分": "已接入的渠道",
            "运行位置": "消息还会经过 WhatsApp、Slack 等服务"
          }
        ],
        "items": [
          "使用本地模型时，版本说明要求在后端配置中设置 `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE`",
          "需要支持工具调用的 7B 或更大模型；llama.cpp 需加 `--jinja` 参数",
          "在 CPU 或小显存 GPU 上，建议把 `AGENT_RUN_TIMEOUT` 提高到 300–600 秒"
        ],
        "note": "AI 训练：隐私政策和服务条款（2026年12月17日更新）均表示，对话、知识库及其他客户数据不会用于训练或微调任何 AI 模型。"
      },
      "downloads": {
        "id": "download-links",
        "title": "安装 ChatterMate：命令步骤",
        "content": "**自托管需要终端、Node.js 16 或更高版本，以及带 Compose 的 Docker。**",
        "columns": [
          "项目",
          "命令或链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "命令或链接": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "项目": "隐私政策",
            "命令或链接": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "项目": "1. 安装部署工具",
            "命令或链接": "`npm install -g chattermate-deploy`"
          },
          {
            "项目": "2. 创建项目",
            "命令或链接": "`chattermate-deploy init my-chattermate`"
          },
          {
            "项目": "3. 启动",
            "命令或链接": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "项目": "Coolify",
            "命令或链接": "[附 compose 文件的 Coolify 指南](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "项目": "Panelica",
            "命令或链接": "[Panelica 一键安装（Docker Manager）](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "项目": "源代码",
            "命令或链接": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "命令 `chattermate-deploy reset` 会删除全部数据。模型服务商稍后在管理后台中配置。"
      },
      "pricing": {
        "id": "pricing",
        "title": "ChatterMate 的价格与许可证",
        "content": "**自托管无需许可费；云端版按 AI 回复数量计费。** 以下为 2026 年 12 月 17 日官网列出的美元价格。",
        "columns": [
          "方案",
          "价格与 AI 回复数"
        ],
        "rows": [
          {
            "方案": "自托管",
            "价格与 AI 回复数": "$0（Apache-2.0）"
          },
          {
            "方案": "Cloud Free",
            "价格与 AI 回复数": "$0／每月 50 条"
          },
          {
            "方案": "Cloud Growth",
            "价格与 AI 回复数": "每月 $9.99／2,500 条"
          },
          {
            "方案": "Cloud Pro",
            "价格与 AI 回复数": "每月 $24.99／7,500 条"
          },
          {
            "方案": "Enterprise",
            "价格与 AI 回复数": "定制报价"
          }
        ],
        "note": "这是开放核心产品。据厂商说明，托管版命令行工具、MCP 服务器、访问令牌、计费、托管 AI 模型、一键 Meta 登录和 Shopify 管理应用不在开源代码中。年付价格：Growth $99.90，Pro $249.90。厂商表示，新账户无需信用卡即可试用 14 天 Growth；付费方案中使用你自己 AI 密钥的回复不计数。"
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "ChatterMate 适合谁？",
        "content": "适合既需要聊天机器人、也需要客服收件箱的团队。",
        "subsections": [
          {
            "title": "可以考虑，如果你",
            "list": [
              "希望客户对话和数据库留在自己的服务器上",
              "需要人工接管和工单功能",
              "已经在运行模型服务器，并能维护 Docker 服务"
            ]
          },
          {
            "title": "建议另选，如果你",
            "list": [
              "想要双击即可安装的桌面应用",
              "要求开源版包含托管版的全部功能",
              "需要公开公司地址的供应商"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "ChatterMate 的替代工具",
        "content": "**这些工具并非同类的客服系统，但常用来基于自有文档搭建聊天机器人。**",
        "itemHeadings": true,
        "columns": [
          "工具",
          "区别"
        ],
        "rows": [
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "区别": "AI 应用与工作流搭建工具"
          },
          {
            "工具": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "区别": "可视化 LLM 流程编辑器"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "区别": "与文档对话，支持桌面端或服务器"
          }
        ],
        "note": "完整目录见[本地 LLM 软件目录](/directory)。"
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "开发者的话",
        "content": [
          "ChatterMate 的 Olivia 就本文发来了关于价格、当前版本、服务器配置、自托管方式和服务条款的更正，均已采纳。下面是创始人 Runix B 本人的话，并非 PromptQuorum 的独立评价。",
          "“我开发 ChatterMate，是因为我看到的聊天机器人平台都在把 AI 塞进已有的东西里。没有一个从一开始就围绕 AI 设计，也没有一个用上了 AI 的真正能力。ChatterMate 是为 AI 时代打造的：部署很快，大部分工作由 AI 完成，你的团队可以把时间留给真正需要人来处理的对话。我把它开源，是为了让别人不必重新发明一遍。”"
        ],
        "note": "— Runix B，ChatterMate 创始人"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ChatterMate 支持 Ollama 吗？",
            "a": "支持。版本说明列出了 Ollama、llama.cpp 和 LM Studio；模型需要支持工具调用。"
          },
          {
            "q": "知识库检索需要 API 密钥吗？",
            "a": "据厂商称不需要：向量在你自己的服务器上生成。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "ChatterMate 本身不需要。本地模型占用的内存远多于平台本身，没有合适的 GPU 会很慢。"
          },
          {
            "q": "有手机应用吗？",
            "a": "在我们查看的页面中没有发现 App Store 或 Google Play 应用。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "官方网站"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "安装步骤与硬件要求"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "开源版包含的内容"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "云端方案"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "数据处理说明"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "服务条款"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "使用 Coolify 部署"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Docker 安装与主机面板"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "源代码、README 和许可证"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "版本说明"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 用可视化编辑器搭建 AI 应用",
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 与自己的文档对话",
          "[本地 LLM 软件目录](/directory) — 本地 AI 工具完整目录"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-ar.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "الفرق التي تريد دردشة دعم ومكتب مساعدة على خادمها وبنموذجها الخاص",
    "primaryTerm": "ChatterMate",
    "title": "مراجعة ChatterMate: دعم عملاء بالذكاء الاصطناعي على خادمك بنموذج محلي",
    "seoTitle": "مراجعة ChatterMate: دعم عملاء ذاتي الاستضافة بنموذج محلي",
    "intro": "ChatterMate ([chattermate.chat](https://chattermate.chat)، والشيفرة على [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)) منصة لدعم العملاء يجيب فيها وكيل ذكاء اصطناعي من قاعدة معرفتك ويحوّل المحادثة إلى موظف. تعرض هذه المراجعة ما يبقى على خادمك، وطريقة التثبيت، وأسعار النسخة السحابية، وحدود النسخة مفتوحة المصدر.",
    "metaDescription": "ChatterMate مكتب مساعدة بالذكاء الاصطناعي مفتوح النواة تستضيفه مع Ollama أو llama.cpp أو LM Studio. ما يبقى محليًا، وأوامر التثبيت، وأسعار السحابة وحدودها.",
    "readTime": "5 دقائق للقراءة",
    "targetKeywords": [
      "مراجعة ChatterMate",
      "دعم العملاء بالذكاء الاصطناعي ذاتي الاستضافة",
      "مكتب مساعدة مفتوح المصدر",
      "أداة دردشة مع Ollama",
      "أسعار ChatterMate"
    ],
    "leadAnswerBlock": "**ChatterMate منصة دعم عملاء بالذكاء الاصطناعي مفتوحة النواة، تضم أداة دردشة للموقع وصندوق وارد مشتركًا وتذاكر.** يمكنك تشغيلها على خادمك بنموذج محلي، كما تبيعها الشركة خدمةً سحابية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل ChatterMate محليًا؟",
        "answer": "نعم، إذا استضفته بنفسك وربطته بخادم نماذج تشغّله، مثل Ollama. أما مع النسخة السحابية أو مزوّد نماذج خارجي فيغادر نص الرسائل خادمك.",
        "bullets": [
          "الإصدار الحالي: v1.0.43؛ آخر تحديث للمستودع في " + formatDisplayDate('2026-12-16', 'ar') + "",
          "نجوم GitHub: " + starsFor('ar')('chattermate') + "",
          "لم يقم PromptQuorum بتثبيته أو اختباره"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "tldr"
      },
      {
        "label": "ما هو ChatterMate؟",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "ما يبقى على خادمك وما يغادره",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "تثبيت ChatterMate: الأوامر",
        "anchor": "download-links"
      },
      {
        "label": "أسعار ChatterMate ورخصته",
        "anchor": "pricing"
      },
      {
        "label": "لمن يناسب ChatterMate؟",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "بدائل ChatterMate",
        "anchor": "competitors"
      },
      {
        "label": "من المطوّر",
        "anchor": "from-the-maker"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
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
            "text": "يجيب ChatterMate عن أسئلة العملاء من مستنداتك بنموذج لغوي تختاره، ويحوّل المحادثة إلى موظف عند الحاجة."
          },
          {
            "type": "plain-terms",
            "text": "تخيّله نافذة الدردشة في موقع ومعها صندوق وارد الفريق خلفها. يكتب الذكاء الاصطناعي الردود الأولى، وأنت تقرر هل يعمل على حاسوبك أم لا."
          }
        ],
        "items": [
          "الشيفرة ذاتية الاستضافة مجانية برخصة Apache-2.0",
          "بعض الميزات متاحة في النسخة المستضافة المدفوعة وحدها",
          "يقول المطوّر إن ChatterMate يستهلك نحو 1.6 GB من RAM في وضع الخمول، لذا تكفي 4 GB و2 vCPU دون حساب النموذج المحلي؛ وما زالت صفحة الاستضافة الذاتية تقترح 8 GB كبداية",
          "لا يوجد برنامج تثبيت: يتم الإعداد عبر سطر الأوامر وDocker"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "ما هو ChatterMate؟",
        "content": "**يجمع ChatterMate بين وكيل دعم بالذكاء الاصطناعي وأدوات مكتب المساعدة التي يحتاجها الفريق حين يعجز الوكيل عن حل الحالة.** الميزات التالية هي ما يعلنه المشروع.",
        "items": [
          "القنوات: أداة الموقع وWhatsApp وInstagram وMessenger وTelegram وLINE وSlack والرسائل النصية والبريد",
          "قاعدة معرفة من صفحات الويب وخرائط المواقع وملفات PDF، مع مركز مساعدة مُولَّد",
          "صندوق وارد مشترك وتذاكر وجمع بيانات العملاء المحتملين بمزامنة مع HubSpot وPipedrive وإنشاء تذاكر Jira",
          "ربط الأدوات عبر MCP ومحرر مرئي لسير العمل",
          "المطوّر: يذكر الموقع Runix B وفريق ChatterMate؛ ولم نجد عنوانًا أو بلدًا للشركة"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "ما يبقى على خادمك وما يغادره",
        "content": "**في الاستضافة الذاتية، يحدد اختيار النموذج هل يُرسل نص الرسائل إلى مزوّد ذكاء اصطناعي خارجي؛ أما القنوات المتصلة فمسار منفصل.** المعلومات مأخوذة من صفحات المشروع، ولم يراقب PromptQuorum حركة الشبكة.",
        "itemHeadings": true,
        "columns": [
          "المكوّن",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "المكوّن": "التطبيق وقاعدة البيانات",
            "مكان التشغيل": "خادمك، في حاويات Docker"
          },
          {
            "المكوّن": "تضمينات البحث",
            "مكان التشغيل": "تُنشأ على خادمك بحسب المطوّر"
          },
          {
            "المكوّن": "الردود بنموذج محلي",
            "مكان التشغيل": "Ollama أو llama.cpp أو LM Studio أو خادم متوافق"
          },
          {
            "المكوّن": "الردود بنموذج خارجي",
            "مكان التشغيل": "يتلقى المزوّد المختار النص والسياق"
          },
          {
            "المكوّن": "القنوات المتصلة",
            "مكان التشغيل": "تمر الرسائل أيضًا عبر خدمات مثل WhatsApp وSlack"
          }
        ],
        "items": [
          "للنماذج المحلية، تطلب ملاحظات الإصدار ضبط `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE` في إعدادات الخلفية",
          "يلزم نموذج يدعم استدعاء الأدوات بحجم 7B فأكثر، ويحتاج llama.cpp إلى الخيار `--jinja`",
          "على CPU أو GPU صغير، تقترح الملاحظات رفع `AGENT_RUN_TIMEOUT` إلى 300–600 ثانية"
        ],
        "note": "تدريب الذكاء الاصطناعي: تنص كل من سياسة الخصوصية والشروط (المحدّثة في 17 ديسمبر 2026) على أن المحادثات وقواعد المعرفة وغيرها من بيانات العملاء لا تُستخدم لتدريب أي نموذج ذكاء اصطناعي أو ضبطه."
      },
      "downloads": {
        "id": "download-links",
        "title": "تثبيت ChatterMate: الأوامر",
        "content": "**تحتاج الاستضافة الذاتية إلى سطر أوامر وNode.js 16 أو أحدث وDocker مع Compose.**",
        "columns": [
          "الخيار",
          "الأمر أو الرابط"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "الأمر أو الرابط": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "الأمر أو الرابط": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "الخيار": "1. تثبيت الأداة",
            "الأمر أو الرابط": "`npm install -g chattermate-deploy`"
          },
          {
            "الخيار": "2. إنشاء مشروع",
            "الأمر أو الرابط": "`chattermate-deploy init my-chattermate`"
          },
          {
            "الخيار": "3. التشغيل",
            "الأمر أو الرابط": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "الخيار": "Coolify",
            "الأمر أو الرابط": "[دليل Coolify مع ملف compose](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "الخيار": "Panelica",
            "الأمر أو الرابط": "[تثبيت بنقرة واحدة في Panelica (Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "الأمر أو الرابط": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "الأمر `chattermate-deploy reset` يحذف جميع البيانات. تُضبط إعدادات مزوّد النموذج لاحقًا من لوحة التحكم."
      },
      "pricing": {
        "id": "pricing",
        "title": "أسعار ChatterMate ورخصته",
        "content": "**لا رسوم ترخيص على الاستضافة الذاتية، أما السحابة فتُحاسَب بعدد ردود الذكاء الاصطناعي.** الأسعار بالدولار الأمريكي كما نشرها المطوّر في 17 ديسمبر 2026.",
        "columns": [
          "الخطة",
          "السعر وعدد الردود"
        ],
        "rows": [
          {
            "الخطة": "استضافة ذاتية",
            "السعر وعدد الردود": "$0 (Apache-2.0)"
          },
          {
            "الخطة": "Cloud Free",
            "السعر وعدد الردود": "$0 / 50 شهريًا"
          },
          {
            "الخطة": "Cloud Growth",
            "السعر وعدد الردود": "$9.99 شهريًا / 2,500"
          },
          {
            "الخطة": "Cloud Pro",
            "السعر وعدد الردود": "$24.99 شهريًا / 7,500"
          },
          {
            "الخطة": "Enterprise",
            "السعر وعدد الردود": "سعر مخصص"
          }
        ],
        "note": "هذا منتج مفتوح النواة. بحسب المطوّر، لا تتضمن الشيفرة المفتوحة أداة سطر الأوامر الخاصة بالخدمة المستضافة، وخادم MCP، ورموز الوصول، والفوترة، ونموذج الذكاء الاصطناعي المُدار، وتسجيل الدخول إلى Meta بنقرة، وتطبيق إدارة Shopify. الدفع السنوي: Growth بسعر $99.90 وPro بسعر $249.90. وبحسب المطوّر، تحصل الحسابات الجديدة على 14 يومًا من Growth دون بطاقة، ولا تُحتسب في الخطط المدفوعة الردود التي تستخدم مفتاحك الخاص."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "لمن يناسب ChatterMate؟",
        "content": "يناسب الفرق التي تحتاج إلى صندوق دعم بقدر حاجتها إلى روبوت دردشة.",
        "subsections": [
          {
            "title": "فكّر فيه إذا كنت",
            "list": [
              "تريد إبقاء المحادثات وقاعدة البيانات على خادمك",
              "تحتاج إلى التحويل لموظف وإلى التذاكر",
              "تشغّل خادم نماذج وتستطيع صيانة خدمات Docker"
            ]
          },
          {
            "title": "ابحث عن غيره إذا كنت",
            "list": [
              "تريد تطبيق سطح مكتب يُثبَّت بنقرتين",
              "تحتاج إلى كل ميزات النسخة المستضافة في النسخة المفتوحة",
              "تحتاج إلى مورّد ينشر عنوان شركته"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "بدائل ChatterMate",
        "content": "**ليست هذه الأدوات مكاتب مساعدة بالمعنى نفسه، لكنها تُستخدم كثيرًا لبناء روبوت دردشة على مستنداتك.**",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "الفرق"
        ],
        "rows": [
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "الفرق": "أداة لبناء تطبيقات الذكاء الاصطناعي وسير العمل"
          },
          {
            "الأداة": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "الفرق": "محرر مرئي لتدفقات LLM"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "الفرق": "دردشة مع مستنداتك على سطح المكتب أو الخادم"
          }
        ],
        "note": "راجع [دليل برامج LLM المحلية](/directory) للاطلاع على القائمة الكاملة."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "من المطوّر",
        "content": [
          "ردّت Olivia من ChatterMate على هذه المراجعة بتصحيحات تخص الأسعار والإصدار الحالي وحجم الخادم والاستضافة الذاتية والشروط، وقد أُدرجت. النص التالي من المؤسس Runix B هو كلام المطوّر نفسه، وليس تقييمًا مستقلًا من PromptQuorum.",
          "«بنيتُ ChatterMate لأن منصات روبوتات الدردشة التي رأيتها كانت تُدخل الذكاء الاصطناعي في ما لديها أصلًا. لم تُصمَّم أي منها حول الذكاء الاصطناعي من البداية، ولم تستفد أي منها من قدراته الحقيقية. صُمّم ChatterMate لعصر الذكاء الاصطناعي: إعداده سريع، ويتولى الذكاء الاصطناعي معظم العمل، ويستعيد فريقك وقته للمحادثات التي تحتاج إلى إنسان. جعلته مفتوح المصدر كي لا يضطر غيري إلى اختراعه من جديد.»"
        ],
        "note": "— Runix B، مؤسس ChatterMate"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل ChatterMate مع Ollama؟",
            "a": "نعم. تذكر ملاحظات الإصدار Ollama وllama.cpp وLM Studio، ويجب أن يدعم النموذج استدعاء الأدوات."
          },
          {
            "q": "هل أحتاج إلى مفتاح API للبحث في قاعدة المعرفة؟",
            "a": "لا، بحسب المطوّر: تُنشأ التضمينات على خادمك."
          },
          {
            "q": "هل أحتاج إلى GPU؟",
            "a": "ليس لتشغيل ChatterMate نفسه. يحتاج النموذج المحلي إلى ذاكرة أكبر بكثير من المنصة، ويكون بطيئًا دون GPU مناسب."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لم نجد تطبيقًا في App Store أو Google Play ضمن الصفحات التي راجعناها."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "الموقع الرسمي"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "خطوات التثبيت والعتاد"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "ما تتضمنه النسخة المفتوحة"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "خطط السحابة"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "التعامل مع البيانات"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "شروط الاستخدام"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "النشر باستخدام Coolify"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "إعداد Docker ولوحات الاستضافة"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "الشيفرة وملف README والرخصة"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "ملاحظات الإصدارات"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — بناء تطبيقات ذكاء اصطناعي بمحرر مرئي",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — الدردشة مع مستنداتك",
          "[دليل برامج LLM المحلية](/directory) — كل أدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "heroImage": "/images/chattermate-review-hero-ko.webp",
    "theme": "Local AI Agents & Tool Use",
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "publishDate": "2026-12-11",
    "dateModified": "2026-12-17",
    "educationalLevel": "Intermediate",
    "audience": "자체 서버와 자체 모델로 고객 지원 채팅과 헬프데스크를 운영하려는 팀",
    "primaryTerm": "ChatterMate",
    "title": "ChatterMate 리뷰: 로컬 모델로 직접 호스팅하는 AI 고객 지원",
    "seoTitle": "ChatterMate 리뷰: 로컬 LLM 셀프 호스팅 AI 고객 지원",
    "intro": "ChatterMate([chattermate.chat](https://chattermate.chat), 소스는 [github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat))는 AI 에이전트가 지식 베이스를 바탕으로 답하고 필요하면 담당자에게 넘기는 고객 지원 플랫폼입니다. 이 리뷰는 자체 서버에 남는 것, 설치 방법, 클라우드 요금, 오픈 소스판의 범위를 정리합니다.",
    "metaDescription": "ChatterMate는 Ollama, llama.cpp, LM Studio와 함께 직접 호스팅할 수 있는 오픈 코어 AI 헬프데스크입니다. 로컬 데이터, 설치, 요금과 한계를 정리합니다.",
    "readTime": "5분 읽기",
    "targetKeywords": [
      "ChatterMate 리뷰",
      "AI 고객 지원 셀프 호스팅",
      "오픈 소스 AI 헬프데스크",
      "Ollama 채팅 위젯",
      "ChatterMate 가격"
    ],
    "leadAnswerBlock": "**ChatterMate는 웹 채팅 위젯, 공유 받은편지함, 티켓 기능을 갖춘 오픈 코어 AI 고객 지원 플랫폼입니다.** 자체 서버에서 로컬 모델로 운영할 수 있으며, 업체는 클라우드 서비스로도 판매합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "ChatterMate는 로컬에서 실행됩니까?",
        "answer": "직접 호스팅하고 Ollama처럼 자체 모델 서버에 연결하면 가능합니다. 클라우드판이나 외부 모델 제공업체를 쓰면 메시지 본문이 서버 밖으로 전송됩니다.",
        "bullets": [
          "현재 버전: v1.0.43, 저장소 최종 업데이트: " + formatDisplayDate('2026-12-16', 'ko') + "",
          "GitHub 스타: " + starsFor('ko')('chattermate') + "",
          "PromptQuorum은 설치하거나 테스트하지 않았습니다"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "tldr"
      },
      {
        "label": "ChatterMate란 무엇입니까?",
        "anchor": "what-is-chattermate"
      },
      {
        "label": "서버에 남는 것과 밖으로 나가는 것",
        "anchor": "local-vs-cloud"
      },
      {
        "label": "ChatterMate 설치 명령",
        "anchor": "download-links"
      },
      {
        "label": "ChatterMate 요금과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "누구에게 적합합니까?",
        "anchor": "who-should-use-chattermate"
      },
      {
        "label": "ChatterMate 대안",
        "anchor": "competitors"
      },
      {
        "label": "개발자의 말",
        "anchor": "from-the-maker"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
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
            "text": "ChatterMate는 선택한 언어 모델로 보유 문서에서 고객 질문에 답하고, 필요하면 담당자에게 대화를 넘깁니다."
          },
          {
            "type": "plain-terms",
            "text": "웹사이트의 채팅창과 그 뒤의 팀 받은편지함이라고 보면 됩니다. 첫 답변은 AI가 작성하며, 그 AI를 자기 컴퓨터에서 돌릴지는 직접 정합니다."
          }
        ],
        "items": [
          "직접 호스팅하는 코드는 Apache-2.0 라이선스로 무료입니다",
          "일부 기능은 유료 호스팅판에만 있습니다",
          "개발사에 따르면 ChatterMate는 유휴 상태에서 RAM을 약 1.6 GB 사용하므로 로컬 모델을 제외하면 4 GB와 vCPU 2개로 충분합니다. 셀프 호스팅 페이지는 여전히 시작 사양으로 8 GB를 권장합니다",
          "설치 프로그램이 없어 터미널과 Docker로 설정합니다"
        ]
      },
      "overview": {
        "id": "what-is-chattermate",
        "title": "ChatterMate란 무엇입니까?",
        "content": "**ChatterMate는 AI 지원 에이전트와, 에이전트가 해결하지 못할 때 팀이 사용하는 헬프데스크 도구를 결합한 제품입니다.** 아래는 프로젝트가 밝힌 기능입니다.",
        "items": [
          "채널: 웹 위젯, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS, 이메일",
          "웹페이지, 사이트맵, PDF로 만드는 지식 베이스와 자동 생성 도움말 센터",
          "공유 받은편지함, 티켓, HubSpot·Pipedrive와 동기화되는 리드 수집, Jira 티켓 생성",
          "MCP 도구 연결과 시각적 워크플로 편집기",
          "개발사: 공식 사이트는 Runix B와 ChatterMate 팀을 언급합니다. 회사 주소나 국가는 확인하지 못했습니다"
        ]
      },
      "localVsNetwork": {
        "id": "local-vs-cloud",
        "title": "서버에 남는 것과 밖으로 나가는 것",
        "content": "**셀프 호스팅에서는 어떤 모델을 쓰는지에 따라 메시지 본문이 외부 AI 업체로 전송되는지가 결정됩니다. 연결한 채널은 별도의 경로입니다.** 아래 내용은 프로젝트 페이지를 따른 것이며, PromptQuorum은 네트워크 트래픽을 감시하지 않았습니다.",
        "itemHeadings": true,
        "columns": [
          "구성 요소",
          "실행 위치"
        ],
        "rows": [
          {
            "구성 요소": "앱과 데이터베이스",
            "실행 위치": "자체 서버의 Docker 컨테이너"
          },
          {
            "구성 요소": "검색 임베딩",
            "실행 위치": "개발사에 따르면 자체 서버에서 생성"
          },
          {
            "구성 요소": "AI 답변(로컬 모델)",
            "실행 위치": "Ollama, llama.cpp, LM Studio 등 호환 서버"
          },
          {
            "구성 요소": "AI 답변(외부 모델)",
            "실행 위치": "선택한 업체가 본문과 문맥을 받음"
          },
          {
            "구성 요소": "연결한 채널",
            "실행 위치": "메시지가 WhatsApp, Slack 등도 거침"
          }
        ],
        "items": [
          "로컬 모델은 릴리스 노트에 따라 백엔드 설정에 `JSON_TOOL_OUTPUT_PROVIDERS=OPENAI_COMPATIBLE`을 지정합니다",
          "도구 호출을 지원하는 7B 이상 모델이 필요하며, llama.cpp에는 `--jinja` 옵션이 필요합니다",
          "CPU나 작은 GPU에서는 `AGENT_RUN_TIMEOUT`을 300–600초로 늘리라고 안내합니다"
        ],
        "note": "AI 학습: 개인정보 처리방침과 이용 약관(2026년 12월 17일 갱신) 모두 대화, 지식 베이스 및 기타 고객 데이터를 어떤 AI 모델의 학습이나 파인튜닝에도 사용하지 않는다고 명시합니다."
      },
      "downloads": {
        "id": "download-links",
        "title": "ChatterMate 설치 명령",
        "content": "**셀프 호스팅에는 터미널, Node.js 16 이상, Compose가 포함된 Docker가 필요합니다.**",
        "columns": [
          "항목",
          "명령 또는 링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "명령 또는 링크": "[chattermate.chat](https://chattermate.chat)"
          },
          {
            "항목": "개인정보 처리방침",
            "명령 또는 링크": "[chattermate.chat/privacy-policy](https://chattermate.chat/privacy-policy/)"
          },
          {
            "항목": "1. 도구 설치",
            "명령 또는 링크": "`npm install -g chattermate-deploy`"
          },
          {
            "항목": "2. 프로젝트 생성",
            "명령 또는 링크": "`chattermate-deploy init my-chattermate`"
          },
          {
            "항목": "3. 실행",
            "명령 또는 링크": "`cd my-chattermate && chattermate-deploy start`"
          },
          {
            "항목": "Coolify",
            "명령 또는 링크": "[compose 파일이 포함된 Coolify 가이드](https://docs.chattermate.chat/deployment/coolify)"
          },
          {
            "항목": "Panelica",
            "명령 또는 링크": "[Panelica 원클릭 설치(Docker Manager)](https://docs.chattermate.chat/deployment/docker#one-click-install-on-hosting-panels)"
          },
          {
            "항목": "소스 코드",
            "명령 또는 링크": "[github.com/chattermate/chattermate.chat](https://github.com/chattermate/chattermate.chat)"
          }
        ],
        "note": "`chattermate-deploy reset` 명령은 모든 데이터를 삭제합니다. 모델 제공업체는 나중에 대시보드에서 설정합니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "ChatterMate 요금과 라이선스",
        "content": "**셀프 호스팅은 라이선스 비용이 없고, 클라우드판은 AI 답변 수에 따라 과금합니다.** 2026년 12월 17일 공식 페이지의 미국 달러 가격입니다.",
        "columns": [
          "요금제",
          "가격과 AI 답변 수"
        ],
        "rows": [
          {
            "요금제": "셀프 호스팅",
            "가격과 AI 답변 수": "$0 (Apache-2.0)"
          },
          {
            "요금제": "Cloud Free",
            "가격과 AI 답변 수": "$0 / 월 50건"
          },
          {
            "요금제": "Cloud Growth",
            "가격과 AI 답변 수": "월 $9.99 / 2,500건"
          },
          {
            "요금제": "Cloud Pro",
            "가격과 AI 답변 수": "월 $24.99 / 7,500건"
          },
          {
            "요금제": "Enterprise",
            "가격과 AI 답변 수": "별도 견적"
          }
        ],
        "note": "오픈 코어 제품입니다. 개발사에 따르면 호스팅 서비스용 명령줄 도구, MCP 서버, 액세스 토큰, 결제, 관리형 AI 모델, 원클릭 Meta 로그인, Shopify 관리 앱은 오픈 소스 코드에 없습니다. 연간 결제: Growth $99.90, Pro $249.90. 개발사에 따르면 신규 계정은 카드 없이 Growth를 14일간 이용할 수 있고, 유료 요금제에서 본인의 AI 키를 사용한 답변은 차감되지 않습니다."
      },
      "whoShouldUse": {
        "id": "who-should-use-chattermate",
        "title": "누구에게 적합합니까?",
        "content": "챗봇만큼이나 고객 지원 받은편지함이 필요한 팀에 적합합니다.",
        "subsections": [
          {
            "title": "이런 경우 고려하십시오",
            "list": [
              "고객 대화와 데이터베이스를 자체 서버에 두려는 경우",
              "담당자 인계와 티켓 기능이 필요한 경우",
              "모델 서버를 운영 중이고 Docker를 관리할 수 있는 경우"
            ]
          },
          {
            "title": "이런 경우 다른 도구를 찾으십시오",
            "list": [
              "더블클릭으로 설치하는 데스크톱 앱을 원하는 경우",
              "호스팅판의 모든 기능이 오픈 소스판에 필요한 경우",
              "회사 주소를 공개한 공급업체가 필요한 경우"
            ]
          }
        ]
      },
      "competitors": {
        "id": "competitors",
        "title": "ChatterMate 대안",
        "content": "**같은 의미의 헬프데스크는 아니지만, 자체 문서 기반 챗봇을 만들 때 자주 쓰는 도구입니다.**",
        "itemHeadings": true,
        "columns": [
          "도구",
          "차이점"
        ],
        "rows": [
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "차이점": "AI 앱과 워크플로 제작 도구"
          },
          {
            "도구": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "차이점": "LLM 흐름용 시각 편집기"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "차이점": "문서와 채팅, 데스크톱 또는 서버"
          }
        ],
        "note": "전체 목록은 [로컬 LLM 소프트웨어 디렉터리](/directory)에서 확인하십시오."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "개발자의 말",
        "content": [
          "ChatterMate의 Olivia가 요금, 현재 버전, 서버 사양, 셀프 호스팅 방법, 이용 약관에 대한 정정 사항을 보내 주어 반영했습니다. 아래는 창업자 Runix B의 말이며 PromptQuorum의 독립적인 평가가 아닙니다.",
          "“ChatterMate를 만든 이유는 제가 본 챗봇 플랫폼들이 이미 있던 것에 AI를 끼워 넣고 있었기 때문입니다. 처음부터 AI를 중심으로 설계된 곳도, AI의 진짜 능력을 활용하는 곳도 없었습니다. ChatterMate는 AI 시대를 위해 만들었습니다. 빠르게 설정할 수 있고, 대부분의 일은 AI가 처리하며, 팀은 사람이 필요한 대화에 쓸 시간을 되찾습니다. 다른 사람이 다시 만들지 않아도 되도록 오픈 소스로 공개했습니다.”"
        ],
        "note": "— Runix B, ChatterMate 창업자"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ChatterMate는 Ollama와 함께 쓸 수 있습니까?",
            "a": "가능합니다. 릴리스 노트에 Ollama, llama.cpp, LM Studio가 명시되어 있으며 모델이 도구 호출을 지원해야 합니다."
          },
          {
            "q": "지식 검색에 API 키가 필요합니까?",
            "a": "개발사에 따르면 필요 없습니다. 임베딩은 자체 서버에서 생성됩니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "ChatterMate 자체에는 필요 없습니다. 로컬 모델은 플랫폼보다 훨씬 많은 메모리를 사용하며 적절한 GPU가 없으면 느립니다."
          },
          {
            "q": "모바일 앱이 있습니까?",
            "a": "확인한 페이지에서는 App Store나 Google Play 앱을 찾지 못했습니다."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "links": [
          {
            "url": "https://chattermate.chat",
            "title": "ChatterMate",
            "description": "공식 사이트"
          },
          {
            "url": "https://chattermate.chat/self-hosted/",
            "title": "ChatterMate: self-hosted",
            "description": "설치 절차와 하드웨어"
          },
          {
            "url": "https://chattermate.chat/open-source-ai-chatbot/",
            "title": "ChatterMate: open source",
            "description": "오픈 소스판 구성"
          },
          {
            "url": "https://chattermate.chat/pricing/",
            "title": "ChatterMate: pricing",
            "description": "클라우드 요금제"
          },
          {
            "url": "https://chattermate.chat/privacy-policy/",
            "title": "ChatterMate: privacy policy",
            "description": "데이터 처리"
          },
          {
            "url": "https://chattermate.chat/terms-and-conditions/",
            "title": "ChatterMate: terms",
            "description": "이용 약관"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/coolify",
            "title": "ChatterMate docs: Coolify",
            "description": "Coolify로 배포하기"
          },
          {
            "url": "https://docs.chattermate.chat/deployment/docker",
            "title": "ChatterMate docs: Docker",
            "description": "Docker 설정과 호스팅 패널"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat",
            "title": "chattermate/chattermate.chat (GitHub)",
            "description": "소스 코드, README, 라이선스"
          },
          {
            "url": "https://github.com/chattermate/chattermate.chat/releases",
            "title": "ChatterMate releases",
            "description": "릴리스 노트"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — 시각 편집기로 AI 앱 만들기",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 내 문서와 대화하기",
          "[로컬 LLM 소프트웨어 디렉터리](/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
