// Typebot Review: self-hostable visual chatbot and form builder; AI angle = AI provider blocks (OpenAI with an optional Base URL, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs)
// Slug: typebot-review
// Facts read 2026-12-23 from typebot.com (home, pricing, privacy policy, terms), docs.typebot.com (self-hosting Docker guide, OpenAI block), the GitHub repo and API
// (baptisteArno/typebot.io: FSL-1.1-Apache-2.0, release v3.19.1 published 2026-10-20, last push 2026-12-22, forge block sources packages/forge/blocks/*).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (repo updated 2026-12-22). HQ flag unset (not clear from the policy pages).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-en.webp",
    "title": "Typebot Review: Visual Chatbot Builder You Can Self-Host",
    "seoTitle": "Typebot Review: Self-Hosted Chatbot Builder and Its AI Blocks",
    "intro": "Typebot is a visual builder for chatbots and forms that you can run on your own server with Docker. It is not a local AI app: its AI features are blocks that call a model provider you connect. This review covers the AI angle, what self-hosting involves and what to compare.",
    "metaDescription": "Typebot is a visual chatbot and form builder you self-host with Docker. Its AI blocks call providers such as OpenAI; the OpenAI credentials have an optional base URL.",
    "twitterDescription": "Typebot review: self-hostable visual chatbot builder whose AI blocks call the provider you connect, with an optional OpenAI base URL. Sources checked, not hands-on tested.",
    "audience": "Builders who want a self-hosted chatbot or form tool and need to know how its AI blocks connect to models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "typebot review",
      "typebot self hosted",
      "typebot openai base url",
      "typebot ai",
      "self hosted chatbot builder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot is a visual chatbot and form builder that you can self-host, and its AI features are blocks that call a model provider you connect.** It is a builder first; the documentation names no local model server. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Typebot use a local model?",
        "answer": "The OpenAI block credentials have an optional base URL, and the docs mention an OpenAI-compatible server for speech output; the docs do not name Ollama, and PromptQuorum did not test a local model.",
        "bullets": [
          "Self-hosting needs Docker, a Postgres database and at least one sign-in method.",
          "The Typebot Community license is the Functional Source License, not an OSI open source license.",
          "Other AI blocks include Anthropic, Mistral, Groq and DeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Typebot",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-typebot"
      },
      {
        "label": "AI Blocks and Model Options",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot is a visual builder where you drag blocks into a flow to make a chatbot or form."
          },
          {
            "type": "plain-terms",
            "text": "You can use the hosted service or run the builder and the viewer on your own server, and add AI blocks that call a model provider with your credentials."
          }
        ],
        "items": [
          "Typebot builds chatbots and forms from blocks in a visual editor.",
          "AI blocks include OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity and ElevenLabs.",
          "The OpenAI credentials accept an optional base URL, and the docs mention an OpenAI-compatible server for speech output.",
          "The license is FSL-1.1-Apache-2.0, a source-available license that converts to Apache 2.0 after two years.",
          "Self-hosting takes a server with Docker, a Postgres database and a sign-in provider."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Typebot",
        "content": [
          "**Self-host Typebot with Docker Compose: download the compose file and environment template, set a secret and a sign-in provider, then start the stack.** The builder runs on port 8080 and the viewer on port 8081; a terminal, Docker and a database are required."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[typebot.com](https://typebot.com/)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[Docker guide](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Item": "Source code",
            "Link": "[Typebot on GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Item": "OpenAI block docs",
            "Link": "[OpenAI block](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Item": "Pricing",
            "Link": "[Typebot pricing](https://typebot.com/pricing)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Typebot privacy policy](https://typebot.com/privacy-policy)"
          },
          {
            "Item": "License",
            "Link": "[License text](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot also offers a hosted service with a free plan; this review focuses on the self-hosted route."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Typebot"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Typebot": "3.19.1"
          },
          {
            "Attribute": "Last updated",
            "Typebot": "22 December 2026"
          },
          {
            "Attribute": "License",
            "Typebot": "FSL-1.1-Apache-2.0 (source-available)"
          },
          {
            "Attribute": "Platform",
            "Typebot": "Docker on a Linux server; web builder"
          },
          {
            "Attribute": "Hardware",
            "Typebot": "No hardware figures found in the pages read"
          },
          {
            "Attribute": "GPU",
            "Typebot": "Not used by Typebot; a local model needs its own"
          },
          {
            "Attribute": "Price",
            "Typebot": "Free plan; paid plans"
          },
          {
            "Attribute": "Company",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "What Typebot Does",
        "content": [
          "**Typebot turns a visual flow of blocks into a chatbot or form.** According to its website you add message, input, logic and integration blocks, then deploy it through custom domains, embedded containers, popups or chat bubbles.",
          "The self-hosted install runs two Next.js apps, a builder where you design flows and a viewer where visitors use them, backed by a Postgres database.",
          "The pricing page lists a free plan with unlimited typebots and 200 chats per month; paid plans are called Starter and Pro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI Blocks and Model Connections",
        "content": [
          "**Typebot's AI features are integration blocks that call a provider with credentials you supply; no model runs inside Typebot.** The repository includes blocks for OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity and ElevenLabs, and a block for NocoDB.",
          "The OpenAI credentials have an optional Base URL field whose tooltip suggests proxy servers, and a self-hosted install can also read an OPENAI_BASE_URL environment variable. The OpenAI block docs mention a custom base URL such as Azure OpenAI or an OpenAI-compatible server in the speech section; they do not name Ollama or LocalAI.",
          "PromptQuorum read the documentation and the block source but did not connect a local model, so whether a given local server works with each OpenAI action is untested."
        ],
        "columns": [
          "Block",
          "What it does"
        ],
        "rows": [
          {
            "Block": "OpenAI",
            "What it does": "Calls OpenAI with optional base URL"
          },
          {
            "Block": "Anthropic, Mistral, Groq, DeepSeek",
            "What it does": "Call those providers with your key"
          },
          {
            "Block": "Perplexity",
            "What it does": "Calls the Perplexity API"
          },
          {
            "Block": "ElevenLabs",
            "What it does": "Calls the ElevenLabs API"
          },
          {
            "Block": "NocoDB",
            "What it does": "Connects a flow to a NocoDB base"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the self-hosting guide, a self-hosted install keeps flows and conversations in a Postgres database you set up; what an AI block sends depends on the provider you connect.** PromptQuorum did not inspect the code paths or the traffic."
        ],
        "items": [
          "The self-hosting guide read for this review does not mention telemetry or usage reporting; PromptQuorum did not check the code for it.",
          "The Typebot privacy policy names Typebot SASU and says data is processed primarily in the United Kingdom and the European Economic Area; it names no address or governing law.",
          "The website says Typebot is provider agnostic and that you keep control over the data sent to AI providers.",
          "Each AI provider you connect has its own terms and data handling, which PromptQuorum did not review."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot vs. Alternatives",
        "content": [
          "These tools build flows, but they aim at different jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Typebot",
            "Pick it when": "You want a visual chatbot or form builder you can self-host",
            "Price": "Free plan; paid plans"
          },
          {
            "Tool": "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation with an Ollama connection",
            "Price": "Free self-hosted; paid plans"
          },
          {
            "Tool": "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Pick it when": "You want a visual builder for LLM flows and agents",
            "Price": "Free; paid plans"
          },
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want an LLM app builder with a workflow canvas",
            "Price": "Free; paid plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Typebot open source?",
            "a": "Typebot uses the Functional Source License (FSL-1.1-Apache-2.0). The source is public, but it is source-available rather than OSI open source, and it converts to Apache 2.0 after two years."
          },
          {
            "q": "Does Typebot need a GPU?",
            "a": "No. Typebot does not run models itself; a local model needs its own hardware on a separate server."
          },
          {
            "q": "Does it need a database?",
            "a": "Yes. The Docker guide sets up a Postgres database for the builder and the viewer."
          },
          {
            "q": "Can I use it without self-hosting?",
            "a": "Yes. Typebot offers a hosted service with a free plan, which this review does not cover in detail."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Typebot suits builders who want a self-hosted visual chatbot or form tool and are fine connecting a model provider for the AI blocks.",
          "The reservations: no local model server is named in the docs, the license is source-available rather than open source, self-hosting needs Docker plus a database, and PromptQuorum did not test any AI block."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, license text, releases and block sources.",
          "[Typebot website](https://typebot.com/) and [pricing](https://typebot.com/pricing) — features and plans.",
          "[Docker self-hosting guide](https://docs.typebot.com/self-hosting/deploy/docker) — install steps and ports.",
          "[OpenAI block docs](https://docs.typebot.com/editor/blocks/integrations/openai) — credentials and base URL.",
          "[Privacy policy](https://typebot.com/privacy-policy) — company name and processing locations.",
          "[Release v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with a local model option.",
          "[Flowise Review](/power-local-llm/flowise-ai-visual-workflow-builder-review) — a visual builder for LLM flows.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-de.webp",
    "title": "Typebot Test: Visueller Chatbot-Builder zum Selbsthosten",
    "seoTitle": "Typebot Test: Selbst gehosteter Chatbot-Builder und seine KI-Blöcke",
    "intro": "Typebot ist ein visueller Builder für Chatbots und Formulare, den Sie mit Docker auf Ihrem eigenen Server betreiben können. Es ist keine App für lokale KI: Die KI-Funktionen sind Blöcke, die einen von Ihnen angebundenen Modellanbieter aufrufen. Dieser Test zeigt die KI-Seite, was Selbsthosting bedeutet und was sich zum Vergleichen lohnt.",
    "metaDescription": "Typebot ist ein visueller Chatbot- und Formular-Builder zum Selbsthosten mit Docker. Die KI-Blöcke rufen Anbieter wie OpenAI auf; die OpenAI-Zugangsdaten haben eine optionale Basis-URL.",
    "twitterDescription": "Typebot im Test: selbst hostbarer visueller Chatbot-Builder, dessen KI-Blöcke den angebundenen Anbieter aufrufen, mit optionaler OpenAI-Basis-URL. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler, die ein selbst gehostetes Chatbot- oder Formularwerkzeug wollen und wissen müssen, wie die KI-Blöcke an Modelle angebunden werden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "typebot test",
      "typebot selbst gehostet",
      "typebot openai basis-url",
      "typebot ki",
      "selbst gehosteter chatbot builder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot ist ein visueller Chatbot- und Formular-Builder zum Selbsthosten, dessen KI-Funktionen Blöcke sind, die einen von Ihnen angebundenen Modellanbieter aufrufen.** Es ist zuerst ein Builder; die Dokumentation nennt keinen lokalen Modellserver. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Typebot ein lokales Modell nutzen?",
        "answer": "Die OpenAI-Zugangsdaten haben eine optionale Basis-URL, und die Doku erwähnt für die Sprachausgabe einen OpenAI-kompatiblen Server; Ollama nennt die Doku nicht, und PromptQuorum hat kein lokales Modell getestet.",
        "bullets": [
          "Selbsthosting braucht Docker, eine Postgres-Datenbank und mindestens eine Anmeldemethode.",
          "Die Typebot-Lizenz ist die Functional Source License, keine von der OSI anerkannte Open-Source-Lizenz.",
          "Weitere KI-Blöcke gibt es unter anderem für Anthropic, Mistral, Groq und DeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Typebot holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-typebot"
      },
      {
        "label": "KI-Blöcke und Modelloptionen",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot ist ein visueller Builder, in dem Sie Blöcke zu einem Ablauf ziehen, um einen Chatbot oder ein Formular zu bauen."
          },
          {
            "type": "plain-terms",
            "text": "Sie können den gehosteten Dienst nutzen oder Builder und Viewer auf Ihrem eigenen Server betreiben und KI-Blöcke hinzufügen, die mit Ihren Zugangsdaten einen Modellanbieter aufrufen."
          }
        ],
        "items": [
          "Typebot baut Chatbots und Formulare aus Blöcken in einem visuellen Editor.",
          "KI-Blöcke gibt es unter anderem für OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity und ElevenLabs.",
          "Die OpenAI-Zugangsdaten akzeptieren eine optionale Basis-URL, und die Doku erwähnt für die Sprachausgabe einen OpenAI-kompatiblen Server.",
          "Die Lizenz ist FSL-1.1-Apache-2.0, eine Source-available-Lizenz, die nach zwei Jahren zu Apache 2.0 wird.",
          "Selbsthosting braucht einen Server mit Docker, eine Postgres-Datenbank und einen Anmeldeanbieter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Typebot holen",
        "content": [
          "**Hosten Sie Typebot mit Docker Compose selbst: Compose-Datei und Umgebungsvorlage laden, Geheimnis und Anmeldeanbieter setzen, dann den Stack starten.** Der Builder läuft auf Port 8080, der Viewer auf Port 8081; Terminal, Docker und eine Datenbank sind nötig."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[typebot.com](https://typebot.com/)"
          },
          {
            "Angebot": "Selfhosting-Anleitung",
            "Link": "[Docker-Anleitung](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Typebot auf GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Angebot": "Doku zum OpenAI-Block",
            "Link": "[OpenAI-Block](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Typebot-Preise](https://typebot.com/pricing)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenztext](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot bietet auch einen gehosteten Dienst mit kostenlosem Tarif; dieser Test konzentriert sich auf das Selbsthosting."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Typebot"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Typebot": "3.19.1"
          },
          {
            "Merkmal": "Letztes Update",
            "Typebot": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Typebot": "FSL-1.1-Apache-2.0 (Source-available)"
          },
          {
            "Merkmal": "Plattform",
            "Typebot": "Docker auf einem Linux-Server; Web-Builder"
          },
          {
            "Merkmal": "Hardware",
            "Typebot": "In den gelesenen Seiten keine Hardwareangaben gefunden"
          },
          {
            "Merkmal": "GPU",
            "Typebot": "Von Typebot nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            "Merkmal": "Preis",
            "Typebot": "Kostenloser Tarif; Bezahltarife"
          },
          {
            "Merkmal": "Firma",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Was Typebot kann",
        "content": [
          "**Typebot macht aus einem visuellen Ablauf von Blöcken einen Chatbot oder ein Formular.** Laut Website fügen Sie Nachrichten-, Eingabe-, Logik- und Integrationsblöcke hinzu und setzen das Ergebnis über eigene Domains, eingebettete Container, Popups oder Chat-Blasen ein.",
          "Die selbst gehostete Installation führt zwei Next.js-Apps aus, einen Builder, in dem Sie Abläufe entwerfen, und einen Viewer, in dem Besucher sie nutzen, gestützt auf eine Postgres-Datenbank.",
          "Die Preisseite nennt einen kostenlosen Tarif mit unbegrenzten Typebots und 200 Chats pro Monat; die Bezahltarife heißen Starter und Pro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "KI-Blöcke und Modellanbindung",
        "content": [
          "**Die KI-Funktionen von Typebot sind Integrationsblöcke, die einen Anbieter mit Ihren Zugangsdaten aufrufen; in Typebot selbst läuft kein Modell.** Das Repository enthält Blöcke für OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity und ElevenLabs sowie einen Block für NocoDB.",
          "Die OpenAI-Zugangsdaten haben ein optionales Feld für die Basis-URL, dessen Tooltip Proxy-Server vorschlägt, und eine selbst gehostete Installation kann auch die Umgebungsvariable OPENAI_BASE_URL lesen. Die Doku zum OpenAI-Block erwähnt im Abschnitt zur Sprachausgabe eine eigene Basis-URL, etwa Azure OpenAI oder einen OpenAI-kompatiblen Server; Ollama oder LocalAI nennt sie nicht.",
          "PromptQuorum hat Dokumentation und Block-Quellcode gelesen, aber kein lokales Modell angebunden; ob ein bestimmter lokaler Server mit jeder OpenAI-Aktion funktioniert, ist ungetestet."
        ],
        "columns": [
          "Block",
          "Was er tut"
        ],
        "rows": [
          {
            "Block": "OpenAI",
            "Was er tut": "Ruft OpenAI auf, optional mit Basis-URL"
          },
          {
            "Block": "Anthropic, Mistral, Groq, DeepSeek",
            "Was er tut": "Rufen diese Anbieter mit Ihrem Schlüssel auf"
          },
          {
            "Block": "Perplexity",
            "Was er tut": "Ruft die Perplexity-API auf"
          },
          {
            "Block": "ElevenLabs",
            "Was er tut": "Ruft die ElevenLabs-API auf"
          },
          {
            "Block": "NocoDB",
            "Was er tut": "Verbindet einen Ablauf mit einer NocoDB-Base"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Selbsthosting-Anleitung legt eine selbst gehostete Installation Abläufe und Unterhaltungen in einer von Ihnen eingerichteten Postgres-Datenbank ab; was ein KI-Block sendet, hängt vom angebundenen Anbieter ab.** PromptQuorum hat weder die Codepfade noch den Datenverkehr geprüft."
        ],
        "items": [
          "Die für diesen Test gelesene Selbsthosting-Anleitung erwähnt weder Telemetrie noch Nutzungsberichte; PromptQuorum hat den Code darauf nicht geprüft.",
          "Die Datenschutzerklärung von Typebot nennt Typebot SASU und sagt, Daten würden hauptsächlich im Vereinigten Königreich und im Europäischen Wirtschaftsraum verarbeitet; Adresse oder anwendbares Recht nennt sie nicht.",
          "Laut Website ist Typebot anbieterunabhängig, und Sie behalten die Kontrolle über die an KI-Anbieter gesendeten Daten.",
          "Jeder angebundene KI-Anbieter hat eigene Bedingungen und einen eigenen Umgang mit Daten, die PromptQuorum nicht geprüft hat."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot im Vergleich zu Alternativen",
        "content": [
          "Diese Werkzeuge bauen Abläufe, zielen aber auf unterschiedliche Aufgaben."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Typebot",
            "Sinnvoll, wenn": "Sie wollen einen selbst hostbaren visuellen Chatbot- oder Formular-Builder",
            "Preis": "Kostenloser Tarif; Bezahltarife"
          },
          {
            "Werkzeug": "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung mit Ollama-Anbindung",
            "Preis": "Selbst gehostet kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen visuellen Builder für LLM-Abläufe und Agenten",
            "Preis": "Kostenlos; Bezahltarife"
          },
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen LLM-App-Builder mit Workflow-Canvas",
            "Preis": "Kostenlos; Bezahltarife"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Typebot Open Source?",
            "a": "Typebot nutzt die Functional Source License (FSL-1.1-Apache-2.0). Der Quellcode ist öffentlich, aber source-available und nicht von der OSI anerkannt, und er wird nach zwei Jahren zu Apache 2.0."
          },
          {
            "q": "Braucht Typebot eine GPU?",
            "a": "Nein. Typebot führt selbst keine Modelle aus; ein lokales Modell braucht eigene Hardware auf einem separaten Server."
          },
          {
            "q": "Braucht es eine Datenbank?",
            "a": "Ja. Die Docker-Anleitung richtet eine Postgres-Datenbank für Builder und Viewer ein."
          },
          {
            "q": "Geht es auch ohne Selbsthosting?",
            "a": "Ja. Typebot bietet einen gehosteten Dienst mit kostenlosem Tarif, den dieser Test nicht im Detail behandelt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Typebot passt zu Entwicklern, die ein selbst gehostetes visuelles Chatbot- oder Formularwerkzeug wollen und für die KI-Blöcke gern einen Modellanbieter anbinden.",
          "Die Vorbehalte: Die Doku nennt keinen lokalen Modellserver, die Lizenz ist source-available statt Open Source, Selbsthosting braucht Docker plus Datenbank, und PromptQuorum hat keinen KI-Block getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, Lizenztext, Releases und Block-Quellcode.",
          "[Typebot-Website](https://typebot.com/) und [Preise](https://typebot.com/pricing) — Funktionen und Tarife.",
          "[Docker-Selbsthosting-Anleitung](https://docs.typebot.com/self-hosting/deploy/docker) — Installationsschritte und Ports.",
          "[Doku zum OpenAI-Block](https://docs.typebot.com/editor/blocks/integrations/openai) — Zugangsdaten und Basis-URL.",
          "[Datenschutzerklärung](https://typebot.com/privacy-policy) — Firmenname und Verarbeitungsorte.",
          "[Release v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[n8n Test](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit lokaler Modelloption.",
          "[Flowise Test](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — ein visueller Builder für LLM-Abläufe.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-es.webp",
    "title": "Reseña de Typebot: creador visual de chatbots que puedes autoalojar",
    "seoTitle": "Typebot: creador de chatbots autoalojado y sus bloques de IA",
    "intro": "Typebot es un creador visual de chatbots y formularios que puedes ejecutar en tu propio servidor con Docker. No es una app de IA local: sus funciones de IA son bloques que llaman a un proveedor de modelos que tú conectas. Esta reseña cubre el enfoque de IA, qué implica autoalojarlo y con qué compararlo.",
    "metaDescription": "Typebot es un creador visual de chatbots y formularios que se autoaloja con Docker. Sus bloques de IA llaman a proveedores como OpenAI; las credenciales de OpenAI tienen una URL base opcional.",
    "twitterDescription": "Reseña de Typebot: creador visual de chatbots autoalojable cuyos bloques de IA llaman al proveedor que conectes, con URL base opcional de OpenAI. Fuentes revisadas, sin prueba práctica.",
    "audience": "Creadores que quieren una herramienta de chatbots o formularios autoalojada y necesitan saber cómo se conectan sus bloques de IA a los modelos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "reseña typebot",
      "typebot autoalojado",
      "typebot url base openai",
      "typebot ia",
      "creador de chatbots autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot es un creador visual de chatbots y formularios autoalojable cuyas funciones de IA son bloques que llaman a un proveedor de modelos que tú conectas.** Es sobre todo un creador; la documentación no nombra ningún servidor de modelos local. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Typebot usar un modelo local?",
        "answer": "Las credenciales de OpenAI tienen una URL base opcional y la documentación menciona un servidor compatible con OpenAI para la salida de voz; no nombra Ollama y PromptQuorum no probó ningún modelo local.",
        "bullets": [
          "Autoalojarlo requiere Docker, una base de datos Postgres y al menos un método de inicio de sesión.",
          "La licencia de Typebot es la Functional Source License, no una licencia de código abierto reconocida por la OSI.",
          "Otros bloques de IA incluyen Anthropic, Mistral, Groq y DeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Typebot",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-typebot"
      },
      {
        "label": "Bloques de IA y opciones de modelo",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot es un creador visual donde arrastras bloques a un flujo para hacer un chatbot o un formulario."
          },
          {
            "type": "plain-terms",
            "text": "Puedes usar el servicio alojado o ejecutar el creador y el visor en tu propio servidor, y añadir bloques de IA que llaman a un proveedor de modelos con tus credenciales."
          }
        ],
        "items": [
          "Typebot crea chatbots y formularios a partir de bloques en un editor visual.",
          "Los bloques de IA incluyen OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity y ElevenLabs.",
          "Las credenciales de OpenAI aceptan una URL base opcional y la documentación menciona un servidor compatible con OpenAI para la salida de voz.",
          "La licencia es FSL-1.1-Apache-2.0, una licencia de código disponible que pasa a Apache 2.0 a los dos años.",
          "Autoalojarlo requiere un servidor con Docker, una base de datos Postgres y un proveedor de inicio de sesión."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Typebot",
        "content": [
          "**Autoaloja Typebot con Docker Compose: descarga el archivo compose y la plantilla de entorno, define un secreto y un proveedor de inicio de sesión, y arranca la pila.** El creador funciona en el puerto 8080 y el visor en el 8081; hacen falta un terminal, Docker y una base de datos."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[typebot.com](https://typebot.com/)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[Guía de Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Typebot en GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Elemento": "Documentación del bloque OpenAI",
            "Enlace": "[Bloque OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios de Typebot](https://typebot.com/pricing)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Texto de la licencia](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot también ofrece un servicio alojado con plan gratuito; esta reseña se centra en el autoalojamiento."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Typebot"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Typebot": "3.19.1"
          },
          {
            "Atributo": "Última actualización",
            "Typebot": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Typebot": "FSL-1.1-Apache-2.0 (código disponible)"
          },
          {
            "Atributo": "Plataforma",
            "Typebot": "Docker en un servidor Linux; creador web"
          },
          {
            "Atributo": "Hardware",
            "Typebot": "No se encontraron cifras de hardware en las páginas leídas"
          },
          {
            "Atributo": "GPU",
            "Typebot": "Typebot no la usa; un modelo local necesita la suya"
          },
          {
            "Atributo": "Precio",
            "Typebot": "Plan gratuito; planes de pago"
          },
          {
            "Atributo": "Empresa",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Qué hace Typebot",
        "content": [
          "**Typebot convierte un flujo visual de bloques en un chatbot o un formulario.** Según su sitio web, añades bloques de mensaje, entrada, lógica e integración y lo despliegas mediante dominios propios, contenedores incrustados, ventanas emergentes o burbujas de chat.",
          "La instalación autoalojada ejecuta dos apps de Next.js, un creador donde diseñas los flujos y un visor donde los visitantes los usan, respaldados por una base de datos Postgres.",
          "La página de precios indica un plan gratuito con typebots ilimitados y 200 chats al mes; los planes de pago se llaman Starter y Pro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Bloques de IA y conexiones de modelos",
        "content": [
          "**Las funciones de IA de Typebot son bloques de integración que llaman a un proveedor con las credenciales que aportas; ningún modelo se ejecuta dentro de Typebot.** El repositorio incluye bloques para OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity y ElevenLabs, además de un bloque para NocoDB.",
          "Las credenciales de OpenAI tienen un campo opcional de URL base cuyo texto de ayuda sugiere servidores proxy, y una instalación autoalojada también puede leer la variable de entorno OPENAI_BASE_URL. La documentación del bloque de OpenAI menciona, en la sección de voz, una URL base personalizada como Azure OpenAI o un servidor compatible con OpenAI; no nombra Ollama ni LocalAI.",
          "PromptQuorum leyó la documentación y el código de los bloques, pero no conectó ningún modelo local, así que no está probado que un servidor local concreto funcione con cada acción de OpenAI."
        ],
        "columns": [
          "Bloque",
          "Qué hace"
        ],
        "rows": [
          {
            "Bloque": "OpenAI",
            "Qué hace": "Llama a OpenAI, con URL base opcional"
          },
          {
            "Bloque": "Anthropic, Mistral, Groq, DeepSeek",
            "Qué hace": "Llaman a esos proveedores con tu clave"
          },
          {
            "Bloque": "Perplexity",
            "Qué hace": "Llama a la API de Perplexity"
          },
          {
            "Bloque": "ElevenLabs",
            "Qué hace": "Llama a la API de ElevenLabs"
          },
          {
            "Bloque": "NocoDB",
            "Qué hace": "Conecta un flujo con una base de NocoDB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la guía de autoalojamiento, una instalación autoalojada guarda los flujos y las conversaciones en una base de datos Postgres que tú configuras; lo que envía un bloque de IA depende del proveedor que conectes.** PromptQuorum no inspeccionó ni el código ni el tráfico."
        ],
        "items": [
          "La guía de autoalojamiento leída para esta reseña no menciona telemetría ni informes de uso; PromptQuorum no revisó el código para comprobarlo.",
          "La política de privacidad de Typebot nombra a Typebot SASU y dice que los datos se tratan principalmente en el Reino Unido y el Espacio Económico Europeo; no indica dirección ni ley aplicable.",
          "Según el sitio web, Typebot es independiente del proveedor de IA y tú conservas el control de los datos enviados a los proveedores.",
          "Cada proveedor de IA que conectes tiene sus propias condiciones y tratamiento de datos, que PromptQuorum no revisó."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot frente a alternativas",
        "content": [
          "Estas herramientas crean flujos, pero apuntan a tareas distintas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Typebot",
            "Elígela si": "Quieres un creador visual de chatbots o formularios autoalojable",
            "Precio": "Plan gratuito; planes de pago"
          },
          {
            "Herramienta": "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos con conexión a Ollama",
            "Precio": "Gratis autoalojado; planes de pago"
          },
          {
            "Herramienta": "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Elígela si": "Quieres un creador visual de flujos de LLM y agentes",
            "Precio": "Gratis; planes de pago"
          },
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres un creador de apps de LLM con lienzo de flujos",
            "Precio": "Gratis; planes de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Typebot es de código abierto?",
            "a": "Typebot usa la Functional Source License (FSL-1.1-Apache-2.0). El código es público, pero es de código disponible y no de código abierto según la OSI, y pasa a Apache 2.0 a los dos años."
          },
          {
            "q": "¿Typebot necesita una GPU?",
            "a": "No. Typebot no ejecuta modelos por sí mismo; un modelo local necesita su propio hardware en un servidor aparte."
          },
          {
            "q": "¿Necesita una base de datos?",
            "a": "Sí. La guía de Docker configura una base de datos Postgres para el creador y el visor."
          },
          {
            "q": "¿Puedo usarlo sin autoalojarlo?",
            "a": "Sí. Typebot ofrece un servicio alojado con plan gratuito, que esta reseña no cubre en detalle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Typebot encaja con creadores que quieren una herramienta visual de chatbots o formularios autoalojada y no tienen problema en conectar un proveedor de modelos para los bloques de IA.",
          "Las reservas: la documentación no nombra ningún servidor de modelos local, la licencia es de código disponible y no de código abierto, autoalojarlo requiere Docker más una base de datos, y PromptQuorum no probó ningún bloque de IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texto de la licencia, versiones y código de los bloques.",
          "[Sitio web de Typebot](https://typebot.com/) y [precios](https://typebot.com/pricing) — funciones y planes.",
          "[Guía de autoalojamiento con Docker](https://docs.typebot.com/self-hosting/deploy/docker) — pasos de instalación y puertos.",
          "[Documentación del bloque OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — credenciales y URL base.",
          "[Política de privacidad](https://typebot.com/privacy-policy) — nombre de la empresa y lugares de tratamiento.",
          "[Versión v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con opción de modelo local.",
          "[Reseña de Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) — un creador visual de flujos de LLM.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-fr.webp",
    "title": "Typebot : test du créateur visuel de chatbots auto-hébergeable",
    "seoTitle": "Typebot : créateur de chatbots auto-hébergé et ses blocs d’IA",
    "intro": "Typebot est un créateur visuel de chatbots et de formulaires que vous pouvez exécuter sur votre propre serveur avec Docker. Ce n’est pas une application d’IA locale : ses fonctions d’IA sont des blocs qui appellent un fournisseur de modèles que vous connectez. Ce test couvre l’aspect IA, ce qu’implique l’auto-hébergement et ce qu’il faut comparer.",
    "metaDescription": "Typebot est un créateur visuel de chatbots et de formulaires auto-hébergeable avec Docker. Ses blocs d’IA appellent des fournisseurs comme OpenAI ; les identifiants OpenAI ont une URL de base facultative.",
    "twitterDescription": "Test de Typebot : créateur visuel de chatbots auto-hébergeable dont les blocs d’IA appellent le fournisseur connecté, avec URL de base OpenAI facultative. Sources vérifiées, sans essai pratique.",
    "audience": "Créateurs qui veulent un outil de chatbots ou de formulaires auto-hébergé et doivent savoir comment ses blocs d’IA se connectent aux modèles.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "test typebot",
      "typebot auto-hébergé",
      "typebot url de base openai",
      "typebot ia",
      "créateur de chatbots auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot est un créateur visuel de chatbots et de formulaires auto-hébergeable dont les fonctions d’IA sont des blocs qui appellent un fournisseur de modèles que vous connectez.** C’est d’abord un créateur ; la documentation ne cite aucun serveur de modèles local. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Typebot peut-il utiliser un modèle local ?",
        "answer": "Les identifiants OpenAI ont une URL de base facultative et la documentation mentionne un serveur compatible OpenAI pour la sortie vocale ; elle ne cite pas Ollama et PromptQuorum n’a testé aucun modèle local.",
        "bullets": [
          "L’auto-hébergement exige Docker, une base Postgres et au moins une méthode de connexion.",
          "La licence de Typebot est la Functional Source License, pas une licence open source reconnue par l’OSI.",
          "D’autres blocs d’IA existent, notamment pour Anthropic, Mistral, Groq et DeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Typebot",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-typebot"
      },
      {
        "label": "Blocs d’IA et options de modèle",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot est un créateur visuel où vous glissez des blocs dans un flux pour faire un chatbot ou un formulaire."
          },
          {
            "type": "plain-terms",
            "text": "Vous pouvez utiliser le service hébergé ou exécuter le créateur et le lecteur sur votre propre serveur, et ajouter des blocs d’IA qui appellent un fournisseur de modèles avec vos identifiants."
          }
        ],
        "items": [
          "Typebot construit des chatbots et des formulaires à partir de blocs dans un éditeur visuel.",
          "Les blocs d’IA incluent OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity et ElevenLabs.",
          "Les identifiants OpenAI acceptent une URL de base facultative et la documentation mentionne un serveur compatible OpenAI pour la sortie vocale.",
          "La licence est FSL-1.1-Apache-2.0, une licence à code source disponible qui passe sous Apache 2.0 après deux ans.",
          "L’auto-hébergement demande un serveur avec Docker, une base Postgres et un fournisseur de connexion."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Typebot",
        "content": [
          "**Auto-hébergez Typebot avec Docker Compose : téléchargez le fichier compose et le modèle d’environnement, définissez un secret et un fournisseur de connexion, puis démarrez la pile.** Le créateur tourne sur le port 8080 et le lecteur sur le port 8081 ; un terminal, Docker et une base de données sont nécessaires."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[typebot.com](https://typebot.com/)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            "Lien": "[Guide Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Typebot sur GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Élément": "Documentation du bloc OpenAI",
            "Lien": "[Bloc OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs de Typebot](https://typebot.com/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Texte de la licence](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot propose aussi un service hébergé avec une offre gratuite ; ce test se concentre sur l’auto-hébergement."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Typebot"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Typebot": "3.19.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Typebot": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Typebot": "FSL-1.1-Apache-2.0 (code source disponible)"
          },
          {
            "Critère": "Plateforme",
            "Typebot": "Docker sur un serveur Linux ; créateur web"
          },
          {
            "Critère": "Matériel",
            "Typebot": "Aucun chiffre matériel trouvé dans les pages lues"
          },
          {
            "Critère": "GPU",
            "Typebot": "Non utilisé par Typebot ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            "Typebot": "Offre gratuite ; offres payantes"
          },
          {
            "Critère": "Société",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Ce que fait Typebot",
        "content": [
          "**Typebot transforme un flux visuel de blocs en chatbot ou en formulaire.** Selon son site web, vous ajoutez des blocs de message, de saisie, de logique et d’intégration, puis le déployez via des domaines personnalisés, des conteneurs intégrés, des popups ou des bulles de chat.",
          "L’installation auto-hébergée exécute deux applications Next.js, un créateur où vous concevez les flux et un lecteur où les visiteurs les utilisent, appuyés sur une base Postgres.",
          "La page des tarifs indique une offre gratuite avec typebots illimités et 200 conversations par mois ; les offres payantes s’appellent Starter et Pro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Blocs d’IA et connexions de modèles",
        "content": [
          "**Les fonctions d’IA de Typebot sont des blocs d’intégration qui appellent un fournisseur avec les identifiants que vous fournissez ; aucun modèle ne tourne dans Typebot.** Le dépôt contient des blocs pour OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity et ElevenLabs, ainsi qu’un bloc pour NocoDB.",
          "Les identifiants OpenAI ont un champ facultatif d’URL de base dont l’infobulle suggère des serveurs proxy, et une installation auto-hébergée peut aussi lire la variable d’environnement OPENAI_BASE_URL. La documentation du bloc OpenAI mentionne, dans la section vocale, une URL de base personnalisée comme Azure OpenAI ou un serveur compatible OpenAI ; elle ne cite ni Ollama ni LocalAI.",
          "PromptQuorum a lu la documentation et le code des blocs mais n’a connecté aucun modèle local ; savoir si un serveur local donné fonctionne avec chaque action OpenAI n’a pas été testé."
        ],
        "columns": [
          "Bloc",
          "Ce qu’il fait"
        ],
        "rows": [
          {
            "Bloc": "OpenAI",
            "Ce qu’il fait": "Appelle OpenAI, avec URL de base facultative"
          },
          {
            "Bloc": "Anthropic, Mistral, Groq, DeepSeek",
            "Ce qu’il fait": "Appellent ces fournisseurs avec votre clé"
          },
          {
            "Bloc": "Perplexity",
            "Ce qu’il fait": "Appelle l’API Perplexity"
          },
          {
            "Bloc": "ElevenLabs",
            "Ce qu’il fait": "Appelle l’API ElevenLabs"
          },
          {
            "Bloc": "NocoDB",
            "Ce qu’il fait": "Relie un flux à une base NocoDB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le guide d’auto-hébergement, une installation auto-hébergée conserve les flux et les conversations dans une base Postgres que vous configurez ; ce qu’un bloc d’IA envoie dépend du fournisseur que vous connectez.** PromptQuorum n’a inspecté ni le code ni le trafic."
        ],
        "items": [
          "Le guide d’auto-hébergement lu pour ce test ne mentionne ni télémétrie ni rapports d’usage ; PromptQuorum n’a pas vérifié le code à ce sujet.",
          "La politique de confidentialité de Typebot nomme Typebot SASU et indique que les données sont traitées principalement au Royaume-Uni et dans l’Espace économique européen ; elle ne donne ni adresse ni droit applicable.",
          "Selon le site web, Typebot est indépendant du fournisseur d’IA et vous gardez le contrôle des données envoyées aux fournisseurs.",
          "Chaque fournisseur d’IA connecté a ses propres conditions et son propre traitement des données, que PromptQuorum n’a pas examinés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot face aux alternatives",
        "content": [
          "Ces outils construisent des flux, mais visent des usages différents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Typebot",
            "À choisir si": "Vous voulez un créateur visuel de chatbots ou de formulaires auto-hébergeable",
            "Prix": "Offre gratuite ; offres payantes"
          },
          {
            "Outil": "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows avec connexion à Ollama",
            "Prix": "Gratuit en auto-hébergé ; offres payantes"
          },
          {
            "Outil": "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur visuel de flux LLM et d’agents",
            "Prix": "Gratuit ; offres payantes"
          },
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur d’applications LLM avec canevas de workflow",
            "Prix": "Gratuit ; offres payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Typebot est-il open source ?",
            "a": "Typebot utilise la Functional Source License (FSL-1.1-Apache-2.0). Le code est public, mais à code source disponible et non open source au sens de l’OSI, et il passe sous Apache 2.0 après deux ans."
          },
          {
            "q": "Typebot a-t-il besoin d’un GPU ?",
            "a": "Non. Typebot n’exécute pas de modèles lui-même ; un modèle local a besoin de son propre matériel sur un serveur distinct."
          },
          {
            "q": "Faut-il une base de données ?",
            "a": "Oui. Le guide Docker met en place une base Postgres pour le créateur et le lecteur."
          },
          {
            "q": "Peut-on l’utiliser sans auto-hébergement ?",
            "a": "Oui. Typebot propose un service hébergé avec une offre gratuite, que ce test ne détaille pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Typebot convient aux créateurs qui veulent un outil visuel de chatbots ou de formulaires auto-hébergé et acceptent de connecter un fournisseur de modèles pour les blocs d’IA.",
          "Les réserves : la documentation ne cite aucun serveur de modèles local, la licence est à code source disponible et non open source, l’auto-hébergement exige Docker plus une base de données, et PromptQuorum n’a testé aucun bloc d’IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texte de la licence, versions et code des blocs.",
          "[Site web de Typebot](https://typebot.com/) et [tarifs](https://typebot.com/pricing) — fonctions et offres.",
          "[Guide d’auto-hébergement Docker](https://docs.typebot.com/self-hosting/deploy/docker) — étapes d’installation et ports.",
          "[Documentation du bloc OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — identifiants et URL de base.",
          "[Politique de confidentialité](https://typebot.com/privacy-policy) — nom de la société et lieux de traitement.",
          "[Version v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec option de modèle local.",
          "[Test de Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — un créateur visuel de flux LLM.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-ja.webp",
    "title": "Typebotレビュー：セルフホストできるビジュアルチャットボットビルダー",
    "seoTitle": "Typebotレビュー：セルフホストのチャットボット作成とAIブロック",
    "intro": "Typebotは、Dockerで自分のサーバーに立てられるチャットボットとフォームのビジュアルビルダーです。ローカルAIアプリではなく、AI機能は自分で接続したモデルプロバイダーを呼び出すブロックです。このレビューでは、AIの位置づけ、セルフホストで必要なこと、比較先を扱います。",
    "metaDescription": "Typebotは、Dockerでセルフホストできるチャットボット・フォームのビジュアルビルダー。AIブロックはOpenAIなどを呼び出し、OpenAIの認証情報にはベースURLを任意で指定できます。",
    "twitterDescription": "Typebotレビュー：セルフホストできるビジュアルなチャットボットビルダー。AIブロックは接続したプロバイダーを呼び出し、OpenAIのベースURLは任意。情報源を確認、実機テストは未実施。",
    "audience": "セルフホストのチャットボット・フォームツールを探していて、AIブロックがモデルにどうつながるかを知りたい制作者に向けた内容です。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "typebot レビュー",
      "typebot セルフホスト",
      "typebot openai ベースurl",
      "typebot ai",
      "セルフホスト チャットボット ビルダー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebotはセルフホストできるチャットボット・フォームのビジュアルビルダーで、AI機能は自分で接続したモデルプロバイダーを呼び出すブロックです。** まずビルダーであり、ドキュメントにローカルのモデルサーバーの記載はありません。このレビューは公式サイト、ドキュメント、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Typebotはローカルモデルを使えますか？",
        "answer": "OpenAIの認証情報にはベースURLを任意で指定でき、ドキュメントは音声出力でOpenAI互換サーバーに触れていますが、Ollamaの記載はなく、PromptQuorumもローカルモデルを試していません。",
        "bullets": [
          "セルフホストにはDocker、Postgresデータベース、少なくとも1つのサインイン方法が必要です。",
          "TypebotのライセンスはFunctional Source Licenseで、OSIが認めるオープンソースライセンスではありません。",
          "AnthropicやMistral、Groq、DeepSeekなどのAIブロックもあります。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Typebotの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-typebot"
      },
      {
        "label": "AIブロックとモデルの選択肢",
        "anchor": "local-ai-tools"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebotは、ブロックをフローにドラッグしてチャットボットやフォームを作るビジュアルビルダーです。"
          },
          {
            "type": "plain-terms",
            "text": "ホスト型サービスを使うことも、ビルダーとビューアを自分のサーバーで動かすこともでき、自分の認証情報でモデルプロバイダーを呼び出すAIブロックを追加できます。"
          }
        ],
        "items": [
          "Typebotは、ビジュアルエディタ上のブロックからチャットボットとフォームを作ります。",
          "AIブロックには、OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity、ElevenLabsなどがあります。",
          "OpenAIの認証情報にはベースURLを任意で指定でき、ドキュメントは音声出力でOpenAI互換サーバーに触れています。",
          "ライセンスはFSL-1.1-Apache-2.0で、ソース公開型のライセンスです。2年後にApache 2.0に切り替わります。",
          "セルフホストには、Docker入りのサーバー、Postgresデータベース、サインインプロバイダーが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Typebotの入手方法",
        "content": [
          "**TypebotはDocker Composeでセルフホストします。composeファイルと環境変数のテンプレートを取得し、シークレットとサインインプロバイダーを設定してスタックを起動します。** ビルダーはポート8080、ビューアはポート8081で動作し、ターミナル、Docker、データベースが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[typebot.com](https://typebot.com/)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[Dockerガイド](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのTypebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "項目": "OpenAIブロックのドキュメント",
            "リンク": "[OpenAIブロック](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "項目": "料金",
            "リンク": "[Typebotの料金](https://typebot.com/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Typebotのプライバシーポリシー](https://typebot.com/privacy-policy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス本文](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebotには無料プランのあるホスト型サービスもあります。このレビューはセルフホストを中心に扱います。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Typebot"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Typebot": "3.19.1"
          },
          {
            "項目": "最終更新",
            "Typebot": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Typebot": "FSL-1.1-Apache-2.0（ソース公開型）"
          },
          {
            "項目": "対応環境",
            "Typebot": "LinuxサーバーのDocker、Webビルダー"
          },
          {
            "項目": "必要環境",
            "Typebot": "読んだページにハードウェア要件の記載なし"
          },
          {
            "項目": "GPU",
            "Typebot": "Typebotは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            "Typebot": "無料プランあり、有料プランあり"
          },
          {
            "項目": "運営会社",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Typebotでできること",
        "content": [
          "**Typebotは、ブロックをつないだビジュアルなフローをチャットボットやフォームに変えます。** 公式サイトによれば、メッセージ、入力、ロジック、連携のブロックを追加し、独自ドメイン、埋め込みコンテナ、ポップアップ、チャットバブルなどで公開できます。",
          "セルフホスト版は2つのNext.jsアプリを動かします。フローを設計するビルダーと、訪問者が使うビューアで、Postgresデータベースに支えられています。",
          "料金ページには、typebotの数が無制限で月200チャットまでの無料プランがあり、有料プランはStarterとProと呼ばれています。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AIブロックとモデル接続",
        "content": [
          "**TypebotのAI機能は、自分で用意した認証情報でプロバイダーを呼び出す連携ブロックで、Typebotの中でモデルが動くことはありません。** リポジトリには、OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity、ElevenLabsのブロックと、NocoDBのブロックがあります。",
          "OpenAIの認証情報にはベースURLの任意入力欄があり、ツールチップはプロキシサーバーを例に挙げています。セルフホスト環境では環境変数OPENAI_BASE_URLも読み込めます。OpenAIブロックのドキュメントは、音声の項でAzure OpenAIやOpenAI互換サーバーなどのカスタムベースURLに触れていますが、OllamaやLocalAIの記載はありません。",
          "PromptQuorumはドキュメントとブロックのソースを読みましたがローカルモデルは接続しておらず、特定のローカルサーバーがOpenAIの各アクションで動くかは未検証です。"
        ],
        "columns": [
          "ブロック",
          "内容"
        ],
        "rows": [
          {
            "ブロック": "OpenAI",
            "内容": "OpenAIを呼び出す。ベースURLは任意"
          },
          {
            "ブロック": "Anthropic、Mistral、Groq、DeepSeek",
            "内容": "自分のキーで各プロバイダーを呼び出す"
          },
          {
            "ブロック": "Perplexity",
            "内容": "Perplexity APIを呼び出す"
          },
          {
            "ブロック": "ElevenLabs",
            "内容": "ElevenLabs APIを呼び出す"
          },
          {
            "ブロック": "NocoDB",
            "内容": "フローをNocoDBのベースにつなぐ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**セルフホストのガイドによれば、セルフホスト環境ではフローと会話は自分で用意したPostgresデータベースに保存されます。AIブロックが何を送るかは、接続したプロバイダー次第です。** PromptQuorumはコードの経路も通信内容も検査していません。"
        ],
        "items": [
          "このレビューで読んだセルフホストのガイドには、テレメトリや利用状況レポートの記載がありません。PromptQuorumはコードでの確認はしていません。",
          "Typebotのプライバシーポリシーは運営者をTypebot SASUとし、データは主に英国と欧州経済領域で処理されるとしていますが、住所や準拠法は記載されていません。",
          "公式サイトによれば、TypebotはAIプロバイダーに依存せず、AIプロバイダーに送るデータは自分で管理できます。",
          "接続する各AIプロバイダーには独自の規約とデータの扱いがあり、PromptQuorumは確認していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebotと代替候補",
        "content": [
          "いずれもフローを作るツールですが、目的は異なります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Typebot",
            "向いている場合": "セルフホストできるビジュアルなチャットボット・フォームビルダーがほしい場合",
            "料金": "無料プランあり、有料プランあり"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "Ollama連携付きのワークフロー自動化がほしい場合",
            "料金": "セルフホストは無料、有料プランあり"
          },
          {
            "ツール": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "向いている場合": "LLMフローとエージェント用のビジュアルビルダーがほしい場合",
            "料金": "無料、有料プランあり"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "ワークフローキャンバス付きのLLMアプリビルダーがほしい場合",
            "料金": "無料、有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Typebotはオープンソースですか？",
            "a": "TypebotはFunctional Source License（FSL-1.1-Apache-2.0）を採用しています。ソースは公開されていますが、OSIの定義によるオープンソースではなくソース公開型で、2年後にApache 2.0に切り替わります。"
          },
          {
            "q": "TypebotにGPUは必要ですか？",
            "a": "いいえ。Typebotは自分でモデルを動かさず、ローカルモデルには別のサーバーに専用のハードウェアが必要です。"
          },
          {
            "q": "データベースは必要ですか？",
            "a": "はい。Dockerガイドは、ビルダーとビューア用のPostgresデータベースを構成します。"
          },
          {
            "q": "セルフホストせずに使えますか？",
            "a": "はい。Typebotには無料プランのあるホスト型サービスがあり、このレビューでは詳しく扱いません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Typebotは、セルフホストのビジュアルなチャットボット・フォームツールがほしく、AIブロックのためにモデルプロバイダーを接続することに抵抗がない制作者に向いています。",
          "留意点は、ドキュメントにローカルのモデルサーバーの記載がないこと、ライセンスがオープンソースではなくソース公開型であること、セルフホストにDockerとデータベースが必要なこと、PromptQuorumがAIブロックを試していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README、ライセンス本文、リリース、ブロックのソース。",
          "[Typebot公式サイト](https://typebot.com/)と[料金](https://typebot.com/pricing) — 機能とプラン。",
          "[Dockerセルフホストガイド](https://docs.typebot.com/self-hosting/deploy/docker) — 導入手順とポート。",
          "[OpenAIブロックのドキュメント](https://docs.typebot.com/editor/blocks/integrations/openai) — 認証情報とベースURL。",
          "[プライバシーポリシー](https://typebot.com/privacy-policy) — 会社名と処理地域。",
          "[リリースv3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — バージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデルの選択肢があるワークフロー自動化。",
          "[Flowiseレビュー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — LLMフロー用のビジュアルビルダー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-zh.webp",
    "title": "Typebot 评测：可自托管的可视化聊天机器人构建器",
    "seoTitle": "Typebot 评测：自托管聊天机器人构建器及其 AI 模块",
    "intro": "Typebot 是一个可视化的聊天机器人和表单构建器，可以用 Docker 在你自己的服务器上运行。它不是本地 AI 应用：其 AI 功能是调用你接入的模型提供商的模块。本评测介绍 AI 方面的定位、自托管需要什么以及可对比的同类工具。",
    "metaDescription": "Typebot 是可用 Docker 自托管的可视化聊天机器人和表单构建器。其 AI 模块调用 OpenAI 等提供商；OpenAI 凭据可选填基础 URL。",
    "twitterDescription": "Typebot 评测：可自托管的可视化聊天机器人构建器，AI 模块调用你接入的提供商，OpenAI 基础 URL 可选。已核对来源，未做实机测试。",
    "audience": "想要自托管聊天机器人或表单工具、需要了解其 AI 模块如何连接模型的构建者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "typebot 评测",
      "typebot 自托管",
      "typebot openai 基础 url",
      "typebot ai",
      "自托管聊天机器人构建器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot 是可自托管的可视化聊天机器人和表单构建器，其 AI 功能是调用你接入的模型提供商的模块。** 它首先是构建器；文档没有提到本地模型服务器。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Typebot 能使用本地模型吗？",
        "answer": "OpenAI 凭据有可选的基础 URL，文档在语音输出处提到兼容 OpenAI 的服务器；文档没有提到 Ollama，PromptQuorum 也没有测试过本地模型。",
        "bullets": [
          "自托管需要 Docker、Postgres 数据库和至少一种登录方式。",
          "Typebot 的许可证是 Functional Source License，不是 OSI 认可的开源许可证。",
          "其他 AI 模块包括 Anthropic、Mistral、Groq 和 DeepSeek。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Typebot",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-typebot"
      },
      {
        "label": "AI 模块与模型选项",
        "anchor": "local-ai-tools"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot 是一个可视化构建器，把模块拖进流程即可做出聊天机器人或表单。"
          },
          {
            "type": "plain-terms",
            "text": "你可以使用托管服务，也可以在自己的服务器上运行构建器和查看器，并添加用你的凭据调用模型提供商的 AI 模块。"
          }
        ],
        "items": [
          "Typebot 在可视化编辑器中用模块构建聊天机器人和表单。",
          "AI 模块包括 OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity 和 ElevenLabs。",
          "OpenAI 凭据接受可选的基础 URL，文档在语音输出处提到兼容 OpenAI 的服务器。",
          "许可证为 FSL-1.1-Apache-2.0，属于源码可用许可证，两年后转为 Apache 2.0。",
          "自托管需要装有 Docker 的服务器、Postgres 数据库和登录提供商。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Typebot",
        "content": [
          "**用 Docker Compose 自托管 Typebot：下载 compose 文件和环境变量模板，设置密钥和登录提供商，然后启动整套服务。** 构建器运行在 8080 端口，查看器在 8081 端口；需要终端、Docker 和数据库。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[typebot.com](https://typebot.com/)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Docker 指南](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Typebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "项目": "OpenAI 模块文档",
            "链接": "[OpenAI 模块](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "项目": "定价",
            "链接": "[Typebot 定价](https://typebot.com/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Typebot 隐私政策](https://typebot.com/privacy-policy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot 也提供带免费方案的托管服务；本评测侧重自托管。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Typebot"
        ],
        "rows": [
          {
            "项目": "版本",
            "Typebot": "3.19.1"
          },
          {
            "项目": "最后更新",
            "Typebot": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "Typebot": "FSL-1.1-Apache-2.0（源码可用）"
          },
          {
            "项目": "平台",
            "Typebot": "Linux 服务器上的 Docker；网页构建器"
          },
          {
            "项目": "硬件",
            "Typebot": "所读页面未给出硬件要求"
          },
          {
            "项目": "GPU",
            "Typebot": "Typebot 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            "Typebot": "免费方案；付费方案"
          },
          {
            "项目": "公司",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Typebot 能做什么",
        "content": [
          "**Typebot 把可视化的模块流程变成聊天机器人或表单。** 据官网，你添加消息、输入、逻辑和集成模块，然后通过自定义域名、嵌入式容器、弹窗或聊天气泡部署。",
          "自托管安装会运行两个 Next.js 应用：用于设计流程的构建器，和供访客使用的查看器，由 Postgres 数据库支撑。",
          "定价页面列出一个免费方案，包含无限个 typebot 和每月 200 次对话；付费方案称为 Starter 和 Pro。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI 模块与模型连接",
        "content": [
          "**Typebot 的 AI 功能是用你提供的凭据调用提供商的集成模块，Typebot 自身不运行任何模型。** 仓库包含 OpenAI、Anthropic、Mistral、Groq、DeepSeek、Perplexity 和 ElevenLabs 的模块，以及一个 NocoDB 模块。",
          "OpenAI 凭据有可选的基础 URL 字段，其提示建议用于代理服务器；自托管安装也可以读取环境变量 OPENAI_BASE_URL。OpenAI 模块文档在语音部分提到自定义基础 URL，例如 Azure OpenAI 或兼容 OpenAI 的服务器；没有提到 Ollama 或 LocalAI。",
          "PromptQuorum 读过文档和模块源码，但没有接入本地模型，所以某个本地服务器能否用于每个 OpenAI 操作尚未测试。"
        ],
        "columns": [
          "模块",
          "作用"
        ],
        "rows": [
          {
            "模块": "OpenAI",
            "作用": "调用 OpenAI，基础 URL 可选"
          },
          {
            "模块": "Anthropic、Mistral、Groq、DeepSeek",
            "作用": "用你的密钥调用这些提供商"
          },
          {
            "模块": "Perplexity",
            "作用": "调用 Perplexity API"
          },
          {
            "模块": "ElevenLabs",
            "作用": "调用 ElevenLabs API"
          },
          {
            "模块": "NocoDB",
            "作用": "把流程连接到 NocoDB 的 Base"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据自托管指南，自托管安装把流程和对话保存在你自己配置的 Postgres 数据库中；AI 模块发送什么取决于你接入的提供商。** PromptQuorum 没有检查代码路径或网络流量。"
        ],
        "items": [
          "本评测读过的自托管指南没有提到遥测或使用情况上报；PromptQuorum 没有在代码中核实这一点。",
          "Typebot 的隐私政策点名 Typebot SASU，称数据主要在英国和欧洲经济区处理；没有给出地址或适用法律。",
          "据官网，Typebot 不绑定 AI 提供商，你可以控制发送给 AI 提供商的数据。",
          "你接入的每个 AI 提供商都有自己的条款和数据处理方式，PromptQuorum 没有审阅。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot 与同类工具",
        "content": [
          "这些工具都能构建流程，但面向的任务不同。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Typebot",
            "适合场景": "想要可自托管的可视化聊天机器人或表单构建器时",
            "价格": "免费方案；付费方案"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想要带 Ollama 连接的工作流自动化时",
            "价格": "自托管免费；付费方案"
          },
          {
            "工具": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "适合场景": "想要用于 LLM 流程和智能体的可视化构建器时",
            "价格": "免费；付费方案"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想要带工作流画布的 LLM 应用构建器时",
            "价格": "免费；付费方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Typebot 是开源的吗？",
            "a": "Typebot 使用 Functional Source License（FSL-1.1-Apache-2.0）。源代码公开，但属于源码可用而非 OSI 定义的开源，两年后转为 Apache 2.0。"
          },
          {
            "q": "Typebot 需要 GPU 吗？",
            "a": "不需要。Typebot 自己不运行模型；本地模型需要在另一台服务器上配备自己的硬件。"
          },
          {
            "q": "需要数据库吗？",
            "a": "需要。Docker 指南会为构建器和查看器配置 Postgres 数据库。"
          },
          {
            "q": "不自托管也能用吗？",
            "a": "可以。Typebot 提供带免费方案的托管服务，本评测不详细介绍。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想要自托管的可视化聊天机器人或表单工具，并且愿意为 AI 模块接入模型提供商，Typebot 值得考虑。",
          "需要留意：文档没有提到本地模型服务器，许可证是源码可用而非开源，自托管需要 Docker 和数据库，PromptQuorum 也没有测试任何 AI 模块。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README、许可证全文、发布版本和模块源码。",
          "[Typebot 官网](https://typebot.com/)和[定价](https://typebot.com/pricing) — 功能与方案。",
          "[Docker 自托管指南](https://docs.typebot.com/self-hosting/deploy/docker) — 安装步骤和端口。",
          "[OpenAI 模块文档](https://docs.typebot.com/editor/blocks/integrations/openai) — 凭据与基础 URL。",
          "[隐私政策](https://typebot.com/privacy-policy) — 公司名称和处理地区。",
          "[发布版本 v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — 版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型选项的工作流自动化。",
          "[Flowise 评测](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review) — 用于 LLM 流程的可视化构建器。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-pt.webp",
    "title": "Análise do Typebot: criador visual de chatbots que você pode auto-hospedar",
    "seoTitle": "Typebot: criador de chatbots auto-hospedado e seus blocos de IA",
    "intro": "O Typebot é um criador visual de chatbots e formulários que você pode executar no seu próprio servidor com Docker. Não é um app de IA local: seus recursos de IA são blocos que chamam um provedor de modelos que você conecta. Esta análise cobre o lado da IA, o que a auto-hospedagem exige e com o que comparar.",
    "metaDescription": "O Typebot é um criador visual de chatbots e formulários que você auto-hospeda com Docker. Seus blocos de IA chamam provedores como a OpenAI; as credenciais da OpenAI têm uma URL base opcional.",
    "twitterDescription": "Análise do Typebot: criador visual de chatbots auto-hospedável cujos blocos de IA chamam o provedor que você conectar, com URL base opcional da OpenAI. Fontes verificadas, sem teste prático.",
    "audience": "Criadores que querem uma ferramenta de chatbots ou formulários auto-hospedada e precisam saber como os blocos de IA se conectam aos modelos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "análise typebot",
      "typebot auto-hospedado",
      "typebot url base openai",
      "typebot ia",
      "criador de chatbots auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Typebot é um criador visual de chatbots e formulários auto-hospedável cujos recursos de IA são blocos que chamam um provedor de modelos que você conecta.** É antes de tudo um criador; a documentação não cita nenhum servidor de modelos local. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Typebot pode usar um modelo local?",
        "answer": "As credenciais da OpenAI têm uma URL base opcional e a documentação menciona um servidor compatível com OpenAI para a saída de voz; ela não cita o Ollama e o PromptQuorum não testou nenhum modelo local.",
        "bullets": [
          "Auto-hospedar exige Docker, um banco Postgres e pelo menos um método de login.",
          "A licença do Typebot é a Functional Source License, não uma licença de código aberto reconhecida pela OSI.",
          "Outros blocos de IA incluem Anthropic, Mistral, Groq e DeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Typebot",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-typebot"
      },
      {
        "label": "Blocos de IA e opções de modelo",
        "anchor": "local-ai-tools"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Typebot é um criador visual em que você arrasta blocos para um fluxo e monta um chatbot ou um formulário."
          },
          {
            "type": "plain-terms",
            "text": "Você pode usar o serviço hospedado ou executar o criador e o visualizador no seu próprio servidor, e adicionar blocos de IA que chamam um provedor de modelos com as suas credenciais."
          }
        ],
        "items": [
          "O Typebot monta chatbots e formulários a partir de blocos em um editor visual.",
          "Os blocos de IA incluem OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity e ElevenLabs.",
          "As credenciais da OpenAI aceitam uma URL base opcional e a documentação menciona um servidor compatível com OpenAI para a saída de voz.",
          "A licença é a FSL-1.1-Apache-2.0, de código-fonte disponível, que passa a Apache 2.0 após dois anos.",
          "Auto-hospedar exige um servidor com Docker, um banco Postgres e um provedor de login."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Typebot",
        "content": [
          "**Auto-hospede o Typebot com Docker Compose: baixe o arquivo compose e o modelo de ambiente, defina um segredo e um provedor de login e inicie a pilha.** O criador roda na porta 8080 e o visualizador na 8081; são necessários um terminal, o Docker e um banco de dados."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[typebot.com](https://typebot.com/)"
          },
          {
            "Item": "Guia de auto-hospedagem",
            "Link": "[Guia do Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Typebot no GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "Item": "Documentação do bloco OpenAI",
            "Link": "[Bloco OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços do Typebot](https://typebot.com/pricing)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "Item": "Licença",
            "Link": "[Texto da licença](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "O Typebot também oferece um serviço hospedado com plano gratuito; esta análise foca na auto-hospedagem."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Typebot"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Typebot": "3.19.1"
          },
          {
            "Atributo": "Última atualização",
            "Typebot": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Typebot": "FSL-1.1-Apache-2.0 (código-fonte disponível)"
          },
          {
            "Atributo": "Plataforma",
            "Typebot": "Docker em servidor Linux; criador web"
          },
          {
            "Atributo": "Hardware",
            "Typebot": "Nenhum número de hardware encontrado nas páginas lidas"
          },
          {
            "Atributo": "GPU",
            "Typebot": "Não usada pelo Typebot; um modelo local precisa da sua"
          },
          {
            "Atributo": "Preço",
            "Typebot": "Plano gratuito; planos pagos"
          },
          {
            "Atributo": "Empresa",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "O que o Typebot faz",
        "content": [
          "**O Typebot transforma um fluxo visual de blocos em um chatbot ou formulário.** Segundo o site, você adiciona blocos de mensagem, entrada, lógica e integração e o publica por domínios personalizados, contêineres incorporados, pop-ups ou balões de chat.",
          "A instalação auto-hospedada executa dois apps Next.js, um criador onde você desenha os fluxos e um visualizador onde os visitantes os usam, apoiados em um banco Postgres.",
          "A página de preços lista um plano gratuito com typebots ilimitados e 200 conversas por mês; os planos pagos se chamam Starter e Pro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Blocos de IA e conexões de modelos",
        "content": [
          "**Os recursos de IA do Typebot são blocos de integração que chamam um provedor com as credenciais que você fornece; nenhum modelo roda dentro do Typebot.** O repositório inclui blocos para OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity e ElevenLabs, além de um bloco para o NocoDB.",
          "As credenciais da OpenAI têm um campo opcional de URL base cuja dica sugere servidores proxy, e uma instalação auto-hospedada também pode ler a variável de ambiente OPENAI_BASE_URL. A documentação do bloco OpenAI menciona, na seção de voz, uma URL base personalizada como Azure OpenAI ou um servidor compatível com OpenAI; ela não cita Ollama nem LocalAI.",
          "O PromptQuorum leu a documentação e o código dos blocos, mas não conectou nenhum modelo local; se um servidor local específico funciona com cada ação da OpenAI não foi testado."
        ],
        "columns": [
          "Bloco",
          "O que faz"
        ],
        "rows": [
          {
            "Bloco": "OpenAI",
            "O que faz": "Chama a OpenAI, com URL base opcional"
          },
          {
            "Bloco": "Anthropic, Mistral, Groq, DeepSeek",
            "O que faz": "Chamam esses provedores com a sua chave"
          },
          {
            "Bloco": "Perplexity",
            "O que faz": "Chama a API da Perplexity"
          },
          {
            "Bloco": "ElevenLabs",
            "O que faz": "Chama a API da ElevenLabs"
          },
          {
            "Bloco": "NocoDB",
            "O que faz": "Conecta um fluxo a uma base do NocoDB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o guia de auto-hospedagem, uma instalação auto-hospedada guarda os fluxos e as conversas em um banco Postgres que você configura; o que um bloco de IA envia depende do provedor que você conectar.** O PromptQuorum não inspecionou os caminhos do código nem o tráfego."
        ],
        "items": [
          "O guia de auto-hospedagem lido para esta análise não menciona telemetria nem relatórios de uso; o PromptQuorum não verificou o código quanto a isso.",
          "A política de privacidade do Typebot nomeia a Typebot SASU e diz que os dados são tratados principalmente no Reino Unido e no Espaço Econômico Europeu; não informa endereço nem lei aplicável.",
          "Segundo o site, o Typebot é independente de provedor de IA e você mantém o controle dos dados enviados aos provedores.",
          "Cada provedor de IA que você conectar tem seus próprios termos e tratamento de dados, que o PromptQuorum não revisou."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot frente às alternativas",
        "content": [
          "Estas ferramentas criam fluxos, mas miram tarefas diferentes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Typebot",
            "Escolha se": "Você quer um criador visual de chatbots ou formulários auto-hospedável",
            "Preço": "Plano gratuito; planos pagos"
          },
          {
            "Ferramenta": "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos com conexão ao Ollama",
            "Preço": "Grátis auto-hospedado; planos pagos"
          },
          {
            "Ferramenta": "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "Escolha se": "Você quer um criador visual de fluxos de LLM e agentes",
            "Preço": "Grátis; planos pagos"
          },
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer um criador de apps de LLM com tela de fluxos",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Typebot é de código aberto?",
            "a": "O Typebot usa a Functional Source License (FSL-1.1-Apache-2.0). O código é público, mas é de código-fonte disponível e não código aberto pela definição da OSI, e passa a Apache 2.0 após dois anos."
          },
          {
            "q": "O Typebot precisa de GPU?",
            "a": "Não. O Typebot não executa modelos por conta própria; um modelo local precisa do próprio hardware em um servidor separado."
          },
          {
            "q": "Precisa de banco de dados?",
            "a": "Sim. O guia do Docker configura um banco Postgres para o criador e o visualizador."
          },
          {
            "q": "Posso usar sem auto-hospedar?",
            "a": "Sim. O Typebot oferece um serviço hospedado com plano gratuito, que esta análise não detalha."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Typebot serve a criadores que querem uma ferramenta visual de chatbots ou formulários auto-hospedada e não se importam em conectar um provedor de modelos para os blocos de IA.",
          "As ressalvas: a documentação não cita nenhum servidor de modelos local, a licença é de código-fonte disponível e não de código aberto, auto-hospedar exige Docker mais um banco de dados, e o PromptQuorum não testou nenhum bloco de IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, texto da licença, versões e código dos blocos.",
          "[Site do Typebot](https://typebot.com/) e [preços](https://typebot.com/pricing) — recursos e planos.",
          "[Guia de auto-hospedagem com Docker](https://docs.typebot.com/self-hosting/deploy/docker) — passos de instalação e portas.",
          "[Documentação do bloco OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — credenciais e URL base.",
          "[Política de privacidade](https://typebot.com/privacy-policy) — nome da empresa e locais de tratamento.",
          "[Versão v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com opção de modelo local.",
          "[Análise do Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) — um criador visual de fluxos de LLM.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-ar.webp",
    "title": "مراجعة Typebot: منشئ روبوتات دردشة مرئي يمكنك استضافته بنفسك",
    "seoTitle": "مراجعة Typebot: منشئ روبوتات دردشة ذاتي الاستضافة وكتل الذكاء الاصطناعي",
    "intro": "Typebot منشئ مرئي لروبوتات الدردشة والنماذج يمكنك تشغيله على خادمك الخاص بـ Docker. وهو ليس تطبيق ذكاء اصطناعي محليًا: ميزاته كتل تستدعي مزوّد نماذج تربطه بنفسك. تتناول هذه المراجعة جانب الذكاء الاصطناعي وما تتطلبه الاستضافة الذاتية وما يمكن مقارنته.",
    "metaDescription": "Typebot منشئ مرئي لروبوتات الدردشة والنماذج تستضيفه بنفسك بـ Docker. تستدعي كتل الذكاء الاصطناعي فيه مزوّدين مثل OpenAI، ولبيانات اعتماد OpenAI عنوان أساسي اختياري.",
    "twitterDescription": "مراجعة Typebot: منشئ روبوتات دردشة مرئي قابل للاستضافة الذاتية تستدعي كتله مزوّد الذكاء الاصطناعي الذي تربطه، مع عنوان OpenAI أساسي اختياري. المصادر مراجعة دون تجربة عملية.",
    "audience": "منشئون يريدون أداة روبوتات دردشة أو نماذج ذاتية الاستضافة ويحتاجون إلى معرفة كيف ترتبط كتل الذكاء الاصطناعي بالنماذج.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "مراجعة typebot",
      "typebot استضافة ذاتية",
      "typebot عنوان openai أساسي",
      "typebot ذكاء اصطناعي",
      "منشئ روبوتات دردشة ذاتي الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot منشئ مرئي لروبوتات الدردشة والنماذج قابل للاستضافة الذاتية، وميزاته للذكاء الاصطناعي كتل تستدعي مزوّد نماذج تربطه بنفسك.** هو منشئ أولًا؛ ولا يذكر التوثيق أي خادم نماذج محلي. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Typebot استخدام نموذج محلي؟",
        "answer": "لبيانات اعتماد OpenAI عنوان أساسي اختياري، ويذكر التوثيق خادمًا متوافقًا مع OpenAI لإخراج الصوت؛ ولا يذكر Ollama، ولم تجرّب PromptQuorum نموذجًا محليًا.",
        "bullets": [
          "تتطلب الاستضافة الذاتية Docker وقاعدة بيانات Postgres وطريقة تسجيل دخول واحدة على الأقل.",
          "ترخيص Typebot هو Functional Source License وليس ترخيصًا مفتوح المصدر معتمدًا من OSI.",
          "تشمل كتل الذكاء الاصطناعي الأخرى Anthropic وMistral وGroq وDeepSeek."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Typebot",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-typebot"
      },
      {
        "label": "كتل الذكاء الاصطناعي والنماذج",
        "anchor": "local-ai-tools"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot منشئ مرئي تسحب فيه الكتل إلى مخطط لصنع روبوت دردشة أو نموذج."
          },
          {
            "type": "plain-terms",
            "text": "يمكنك استخدام الخدمة المستضافة أو تشغيل المنشئ والعارض على خادمك، وإضافة كتل ذكاء اصطناعي تستدعي مزوّد نماذج ببيانات اعتمادك."
          }
        ],
        "items": [
          "يبني Typebot روبوتات الدردشة والنماذج من كتل في محرر مرئي.",
          "تشمل كتل الذكاء الاصطناعي OpenAI وAnthropic وMistral وGroq وDeepSeek وPerplexity وElevenLabs.",
          "تقبل بيانات اعتماد OpenAI عنوانًا أساسيًا اختياريًا، ويذكر التوثيق خادمًا متوافقًا مع OpenAI لإخراج الصوت.",
          "الترخيص FSL-1.1-Apache-2.0 وهو ترخيص متاح المصدر يتحول إلى Apache 2.0 بعد عامين.",
          "تتطلب الاستضافة الذاتية خادمًا يعمل عليه Docker وقاعدة بيانات Postgres ومزوّد تسجيل دخول."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Typebot",
        "content": [
          "**استضف Typebot بنفسك بـ Docker Compose: نزّل ملف compose وقالب البيئة، واضبط سرًّا ومزوّد تسجيل دخول، ثم شغّل الحزمة.** يعمل المنشئ على المنفذ 8080 والعارض على المنفذ 8081؛ ويلزم سطر أوامر وDocker وقاعدة بيانات."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[typebot.com](https://typebot.com/)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[دليل Docker](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Typebot على GitHub](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "البند": "توثيق كتلة OpenAI",
            "الرابط": "[كتلة OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[أسعار Typebot](https://typebot.com/pricing)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Typebot](https://typebot.com/privacy-policy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الترخيص](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "يقدّم Typebot أيضًا خدمة مستضافة بخطة مجانية؛ وتركّز هذه المراجعة على الاستضافة الذاتية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Typebot"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Typebot": "3.19.1"
          },
          {
            "البند": "آخر تحديث",
            "Typebot": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Typebot": "FSL-1.1-Apache-2.0 (متاح المصدر)"
          },
          {
            "البند": "المنصة",
            "Typebot": "Docker على خادم Linux؛ منشئ ويب"
          },
          {
            "البند": "العتاد",
            "Typebot": "لم تُذكر متطلبات عتاد في الصفحات المقروءة"
          },
          {
            "البند": "GPU",
            "Typebot": "لا يستخدمها Typebot؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            "Typebot": "خطة مجانية؛ وخطط مدفوعة"
          },
          {
            "البند": "الشركة",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "ماذا يفعل Typebot",
        "content": [
          "**يحوّل Typebot مخططًا مرئيًا من الكتل إلى روبوت دردشة أو نموذج.** بحسب موقعه تضيف كتل رسائل وإدخال ومنطق وتكامل، ثم تنشره عبر نطاقات مخصصة أو حاويات مضمّنة أو نوافذ منبثقة أو فقاعات دردشة.",
          "يشغّل التثبيت ذاتي الاستضافة تطبيقي Next.js: منشئًا تصمم فيه المخططات وعارضًا يستخدمه الزوار، مدعومين بقاعدة بيانات Postgres.",
          "تذكر صفحة الأسعار خطة مجانية بعدد غير محدود من typebots و200 محادثة شهريًا؛ وتسمى الخطط المدفوعة Starter وPro."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "كتل الذكاء الاصطناعي واتصالات النماذج",
        "content": [
          "**ميزات الذكاء الاصطناعي في Typebot كتل تكامل تستدعي مزوّدًا ببيانات الاعتماد التي تقدمها؛ ولا يعمل أي نموذج داخل Typebot نفسه.** يتضمن المستودع كتلًا لـ OpenAI وAnthropic وMistral وGroq وDeepSeek وPerplexity وElevenLabs، إضافة إلى كتلة لـ NocoDB.",
          "لبيانات اعتماد OpenAI حقل اختياري للعنوان الأساسي يقترح تلميحه خوادم وسيطة، ويمكن للتثبيت ذاتي الاستضافة قراءة متغير البيئة OPENAI_BASE_URL أيضًا. ويذكر توثيق كتلة OpenAI في قسم الصوت عنوانًا أساسيًا مخصصًا مثل Azure OpenAI أو خادم متوافق مع OpenAI؛ ولا يذكر Ollama ولا LocalAI.",
          "قرأت PromptQuorum التوثيق وشيفرة الكتل لكنها لم تربط نموذجًا محليًا، فلم يُختبر هل يعمل خادم محلي بعينه مع كل إجراء من إجراءات OpenAI."
        ],
        "columns": [
          "الكتلة",
          "ما تفعله"
        ],
        "rows": [
          {
            "الكتلة": "OpenAI",
            "ما تفعله": "تستدعي OpenAI، مع عنوان أساسي اختياري"
          },
          {
            "الكتلة": "Anthropic وMistral وGroq وDeepSeek",
            "ما تفعله": "تستدعي هؤلاء المزوّدين بمفتاحك"
          },
          {
            "الكتلة": "Perplexity",
            "ما تفعله": "تستدعي واجهة Perplexity"
          },
          {
            "الكتلة": "ElevenLabs",
            "ما تفعله": "تستدعي واجهة ElevenLabs"
          },
          {
            "الكتلة": "NocoDB",
            "ما تفعله": "تربط مخططًا بقاعدة NocoDB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب دليل الاستضافة الذاتية، يحفظ التثبيت ذاتي الاستضافة المخططات والمحادثات في قاعدة Postgres تُعدّها أنت؛ وما ترسله كتلة الذكاء الاصطناعي يعتمد على المزوّد الذي تربطه.** لم تفحص PromptQuorum مسارات الشيفرة ولا حركة الشبكة."
        ],
        "items": [
          "دليل الاستضافة الذاتية الذي قُرئ لهذه المراجعة لا يذكر القياس عن بُعد ولا تقارير الاستخدام؛ ولم تتحقق PromptQuorum من الشيفرة بشأن ذلك.",
          "تسمّي سياسة خصوصية Typebot الشركة Typebot SASU وتقول إن البيانات تُعالج أساسًا في المملكة المتحدة والمنطقة الاقتصادية الأوروبية؛ ولا تذكر عنوانًا ولا قانونًا واجب التطبيق.",
          "بحسب الموقع، Typebot محايد تجاه مزوّد الذكاء الاصطناعي وتحتفظ بالتحكم في البيانات المرسلة إلى المزوّدين.",
          "لكل مزوّد ذكاء اصطناعي تربطه شروطه ومعالجته للبيانات، ولم تراجعها PromptQuorum."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot مقابل البدائل",
        "content": [
          "تبني هذه الأدوات مخططات، لكنها تستهدف مهام مختلفة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Typebot",
            "اخترها إذا": "تريد منشئًا مرئيًا لروبوتات الدردشة أو النماذج قابلًا للاستضافة الذاتية",
            "السعر": "خطة مجانية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها إذا": "تريد أتمتة سير عمل مع اتصال بـ Ollama",
            "السعر": "مجاني عند الاستضافة الذاتية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "اخترها إذا": "تريد منشئًا مرئيًا لمخططات LLM والوكلاء",
            "السعر": "مجاني؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد منشئ تطبيقات LLM بلوحة سير عمل",
            "السعر": "مجاني؛ وخطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Typebot مفتوح المصدر؟",
            "a": "يستخدم Typebot رخصة Functional Source License (FSL-1.1-Apache-2.0). الشيفرة عامة لكنها متاحة المصدر وليست مفتوحة المصدر بتعريف OSI، وتتحول إلى Apache 2.0 بعد عامين."
          },
          {
            "q": "هل يحتاج Typebot إلى GPU؟",
            "a": "لا. لا ينفّذ Typebot النماذج بنفسه؛ والنموذج المحلي يحتاج عتادًا خاصًا به على خادم منفصل."
          },
          {
            "q": "هل يحتاج إلى قاعدة بيانات؟",
            "a": "نعم. يُعدّ دليل Docker قاعدة Postgres للمنشئ والعارض."
          },
          {
            "q": "هل يمكن استخدامه دون استضافة ذاتية؟",
            "a": "نعم. يقدّم Typebot خدمة مستضافة بخطة مجانية، ولا تتناولها هذه المراجعة بالتفصيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Typebot المنشئين الذين يريدون أداة مرئية لروبوتات الدردشة أو النماذج ذاتية الاستضافة ولا يمانعون ربط مزوّد نماذج لكتل الذكاء الاصطناعي.",
          "التحفظات: لا يذكر التوثيق خادم نماذج محليًا، والترخيص متاح المصدر وليس مفتوح المصدر، وتتطلب الاستضافة الذاتية Docker وقاعدة بيانات، ولم تختبر PromptQuorum أي كتلة ذكاء اصطناعي."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README ونص الترخيص والإصدارات وشيفرة الكتل.",
          "[موقع Typebot](https://typebot.com/) و[الأسعار](https://typebot.com/pricing) — الميزات والخطط.",
          "[دليل الاستضافة الذاتية بـ Docker](https://docs.typebot.com/self-hosting/deploy/docker) — خطوات التثبيت والمنافذ.",
          "[توثيق كتلة OpenAI](https://docs.typebot.com/editor/blocks/integrations/openai) — بيانات الاعتماد والعنوان الأساسي.",
          "[سياسة الخصوصية](https://typebot.com/privacy-policy) — اسم الشركة وأماكن المعالجة.",
          "[الإصدار v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير عمل مع خيار نموذج محلي.",
          "[مراجعة Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) — منشئ مرئي لمخططات LLM.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/typebot-review-hero-ko.webp",
    "title": "Typebot 리뷰: 직접 호스팅할 수 있는 비주얼 챗봇 빌더",
    "seoTitle": "Typebot 리뷰: 자체 호스팅 챗봇 빌더와 AI 블록",
    "intro": "Typebot은 Docker로 내 서버에서 실행할 수 있는 챗봇·폼용 비주얼 빌더입니다. 로컬 AI 앱은 아니며, AI 기능은 직접 연결한 모델 제공업체를 호출하는 블록입니다. 이 리뷰는 AI 측면, 자체 호스팅에 필요한 것, 비교 대상을 다룹니다.",
    "metaDescription": "Typebot은 Docker로 자체 호스팅하는 비주얼 챗봇·폼 빌더입니다. AI 블록은 OpenAI 등을 호출하며 OpenAI 자격 증명에는 기본 URL을 선택적으로 지정할 수 있습니다.",
    "twitterDescription": "Typebot 리뷰: 자체 호스팅 가능한 비주얼 챗봇 빌더로 AI 블록은 연결한 제공업체를 호출하며 OpenAI 기본 URL은 선택 사항입니다. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "자체 호스팅 챗봇·폼 도구를 찾으면서 AI 블록이 모델에 어떻게 연결되는지 알고 싶은 제작자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "typebot review",
    "targetKeywords": [
      "typebot 리뷰",
      "typebot 자체 호스팅",
      "typebot openai 기본 url",
      "typebot ai",
      "자체 호스팅 챗봇 빌더"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Typebot은 자체 호스팅 가능한 비주얼 챗봇·폼 빌더이며, AI 기능은 직접 연결한 모델 제공업체를 호출하는 블록입니다.** 우선은 빌더이고, 문서에는 로컬 모델 서버가 언급되지 않습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 하며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Typebot은 로컬 모델을 쓸 수 있습니까?",
        "answer": "OpenAI 자격 증명에는 선택적 기본 URL이 있고 문서는 음성 출력에서 OpenAI 호환 서버를 언급하지만, Ollama는 언급하지 않으며 PromptQuorum도 로컬 모델을 시험하지 않았습니다.",
        "bullets": [
          "자체 호스팅에는 Docker, Postgres 데이터베이스, 로그인 방식 하나 이상이 필요합니다.",
          "Typebot의 라이선스는 Functional Source License이며 OSI가 인정하는 오픈소스 라이선스가 아닙니다.",
          "Anthropic, Mistral, Groq, DeepSeek 등의 AI 블록도 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Typebot 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-typebot"
      },
      {
        "label": "AI 블록과 모델 옵션",
        "anchor": "local-ai-tools"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Typebot은 블록을 흐름에 끌어다 놓아 챗봇이나 폼을 만드는 비주얼 빌더입니다."
          },
          {
            "type": "plain-terms",
            "text": "호스팅 서비스를 쓰거나 빌더와 뷰어를 내 서버에서 실행할 수 있으며, 내 자격 증명으로 모델 제공업체를 호출하는 AI 블록을 추가할 수 있습니다."
          }
        ],
        "items": [
          "Typebot은 비주얼 편집기의 블록으로 챗봇과 폼을 만듭니다.",
          "AI 블록에는 OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs 등이 있습니다.",
          "OpenAI 자격 증명은 선택적 기본 URL을 받으며, 문서는 음성 출력에서 OpenAI 호환 서버를 언급합니다.",
          "라이선스는 FSL-1.1-Apache-2.0으로 소스 공개형이며 2년 뒤 Apache 2.0으로 전환됩니다.",
          "자체 호스팅에는 Docker가 있는 서버, Postgres 데이터베이스, 로그인 제공업체가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Typebot 받기",
        "content": [
          "**Typebot은 Docker Compose로 자체 호스팅합니다. compose 파일과 환경 변수 템플릿을 받아 시크릿과 로그인 제공업체를 설정한 뒤 스택을 시작합니다.** 빌더는 8080 포트, 뷰어는 8081 포트에서 실행되며 터미널, Docker, 데이터베이스가 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[typebot.com](https://typebot.com/)"
          },
          {
            "항목": "자체 호스팅 안내",
            "링크": "[Docker 가이드](https://docs.typebot.com/self-hosting/deploy/docker)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Typebot](https://github.com/baptisteArno/typebot.io)"
          },
          {
            "항목": "OpenAI 블록 문서",
            "링크": "[OpenAI 블록](https://docs.typebot.com/editor/blocks/integrations/openai)"
          },
          {
            "항목": "가격",
            "링크": "[Typebot 가격](https://typebot.com/pricing)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Typebot 개인정보 처리방침](https://typebot.com/privacy-policy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/baptisteArno/typebot.io/blob/main/LICENSE)"
          }
        ],
        "note": "Typebot은 무료 플랜이 있는 호스팅 서비스도 제공하며, 이 리뷰는 자체 호스팅을 중심으로 다룹니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Typebot"
        ],
        "rows": [
          {
            "항목": "버전",
            "Typebot": "3.19.1"
          },
          {
            "항목": "최근 업데이트",
            "Typebot": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Typebot": "FSL-1.1-Apache-2.0(소스 공개형)"
          },
          {
            "항목": "플랫폼",
            "Typebot": "Linux 서버의 Docker, 웹 빌더"
          },
          {
            "항목": "사양",
            "Typebot": "읽은 페이지에 하드웨어 요구 사항 없음"
          },
          {
            "항목": "GPU",
            "Typebot": "Typebot은 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            "Typebot": "무료 플랜, 유료 플랜"
          },
          {
            "항목": "회사",
            "Typebot": "Typebot SASU"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typebot",
        "title": "Typebot이 하는 일",
        "content": [
          "**Typebot은 블록으로 이어진 비주얼 흐름을 챗봇이나 폼으로 바꿔 줍니다.** 웹사이트에 따르면 메시지, 입력, 로직, 연동 블록을 추가하고 사용자 지정 도메인, 삽입형 컨테이너, 팝업, 채팅 버블 등으로 배포할 수 있습니다.",
          "자체 호스팅 설치는 Next.js 앱 두 개를 실행합니다. 흐름을 설계하는 빌더와 방문자가 사용하는 뷰어이며, Postgres 데이터베이스가 뒷받침합니다.",
          "가격 페이지에는 typebot 수 무제한에 월 200 채팅인 무료 플랜이 있고, 유료 플랜은 Starter와 Pro라고 합니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "AI 블록과 모델 연결",
        "content": [
          "**Typebot의 AI 기능은 내가 제공한 자격 증명으로 제공업체를 호출하는 연동 블록이며, Typebot 안에서 모델이 실행되지는 않습니다.** 저장소에는 OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs 블록과 NocoDB 블록이 있습니다.",
          "OpenAI 자격 증명에는 기본 URL 선택 입력란이 있고 툴팁은 프록시 서버를 예로 듭니다. 자체 호스팅 설치는 환경 변수 OPENAI_BASE_URL도 읽을 수 있습니다. OpenAI 블록 문서는 음성 부분에서 Azure OpenAI나 OpenAI 호환 서버 같은 사용자 지정 기본 URL을 언급하지만 Ollama나 LocalAI는 언급하지 않습니다.",
          "PromptQuorum은 문서와 블록 소스를 읽었지만 로컬 모델은 연결하지 않았으므로, 특정 로컬 서버가 각 OpenAI 작업에서 동작하는지는 검증되지 않았습니다."
        ],
        "columns": [
          "블록",
          "하는 일"
        ],
        "rows": [
          {
            "블록": "OpenAI",
            "하는 일": "OpenAI 호출, 기본 URL은 선택"
          },
          {
            "블록": "Anthropic, Mistral, Groq, DeepSeek",
            "하는 일": "내 키로 각 제공업체 호출"
          },
          {
            "블록": "Perplexity",
            "하는 일": "Perplexity API 호출"
          },
          {
            "블록": "ElevenLabs",
            "하는 일": "ElevenLabs API 호출"
          },
          {
            "블록": "NocoDB",
            "하는 일": "흐름을 NocoDB 베이스에 연결"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**자체 호스팅 가이드에 따르면 자체 호스팅 설치는 흐름과 대화를 직접 구성한 Postgres 데이터베이스에 저장하며, AI 블록이 무엇을 보내는지는 연결한 제공업체에 달려 있습니다.** PromptQuorum은 코드 경로도 네트워크 트래픽도 검사하지 않았습니다."
        ],
        "items": [
          "이 리뷰를 위해 읽은 자체 호스팅 가이드에는 텔레메트리나 사용 현황 보고가 언급되지 않습니다. PromptQuorum은 코드에서 이를 확인하지 않았습니다.",
          "Typebot의 개인정보 처리방침은 Typebot SASU를 명시하고 데이터가 주로 영국과 유럽경제지역에서 처리된다고 밝히지만, 주소나 준거법은 적혀 있지 않습니다.",
          "웹사이트에 따르면 Typebot은 AI 제공업체에 종속되지 않으며 AI 제공업체로 보내는 데이터를 사용자가 통제합니다.",
          "연결하는 각 AI 제공업체에는 자체 약관과 데이터 처리 방식이 있으며 PromptQuorum은 이를 검토하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Typebot과 대안 비교",
        "content": [
          "모두 흐름을 만드는 도구지만 목적이 다릅니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Typebot",
            "이럴 때 선택": "자체 호스팅 가능한 비주얼 챗봇·폼 빌더가 필요할 때",
            "가격": "무료 플랜, 유료 플랜 있음"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "Ollama 연결이 있는 워크플로 자동화가 필요할 때",
            "가격": "자체 호스팅 무료, 유료 플랜 있음"
          },
          {
            "도구": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "이럴 때 선택": "LLM 흐름과 에이전트용 비주얼 빌더가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "워크플로 캔버스가 있는 LLM 앱 빌더가 필요할 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Typebot은 오픈소스입니까?",
            "a": "Typebot은 Functional Source License(FSL-1.1-Apache-2.0)를 사용합니다. 소스는 공개되어 있지만 OSI 정의의 오픈소스가 아니라 소스 공개형이며, 2년 뒤 Apache 2.0으로 전환됩니다."
          },
          {
            "q": "Typebot에 GPU가 필요합니까?",
            "a": "아니요. Typebot은 모델을 직접 실행하지 않으며, 로컬 모델에는 별도 서버의 전용 하드웨어가 필요합니다."
          },
          {
            "q": "데이터베이스가 필요합니까?",
            "a": "예. Docker 가이드는 빌더와 뷰어를 위한 Postgres 데이터베이스를 구성합니다."
          },
          {
            "q": "자체 호스팅 없이도 쓸 수 있습니까?",
            "a": "예. Typebot은 무료 플랜이 있는 호스팅 서비스를 제공하며, 이 리뷰는 이를 자세히 다루지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Typebot은 자체 호스팅 비주얼 챗봇·폼 도구를 원하고 AI 블록을 위해 모델 제공업체를 연결해도 괜찮은 제작자에게 맞습니다.",
          "유의할 점은 문서에 로컬 모델 서버가 언급되지 않는다는 것, 라이선스가 오픈소스가 아니라 소스 공개형이라는 것, 자체 호스팅에 Docker와 데이터베이스가 필요하다는 것, PromptQuorum이 어떤 AI 블록도 시험하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/baptisteArno/typebot.io) — README, 라이선스 전문, 릴리스, 블록 소스.",
          "[Typebot 웹사이트](https://typebot.com/)와 [가격](https://typebot.com/pricing) — 기능과 플랜.",
          "[Docker 자체 호스팅 가이드](https://docs.typebot.com/self-hosting/deploy/docker) — 설치 단계와 포트.",
          "[OpenAI 블록 문서](https://docs.typebot.com/editor/blocks/integrations/openai) — 자격 증명과 기본 URL.",
          "[개인정보 처리방침](https://typebot.com/privacy-policy) — 회사 이름과 처리 지역.",
          "[릴리스 v3.19.1](https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1) — 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 옵션이 있는 워크플로 자동화.",
          "[Flowise 리뷰](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — LLM 흐름용 비주얼 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
