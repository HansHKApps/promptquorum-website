// DEEIX Chat Review: open-source multi-user AI chat workspace, self-hosted (desktop app or Docker); local model use not documented
// Slug: deeix-chat-review
// Facts read 2026-12-23 from the DEEIX-AI/DEEIX-Chat README, docs/platform-matrix.md, apps/desktop/README.md, backend config and GeoIP code (shallow clone, nothing executed), GitHub releases (v0.4.6, 2026-10-22),
// deeix.com, deeix.com/download and the docs pages desktop-app and admin-upstreams. Not hands-on tested, no network capture. No privacy policy or terms exist on deeix.com or in the repo.
// Stale-project warning is OFF (last push to default branch 2026-11-17, 36 days; threshold 90 days). HQ flag unset (no address or governing law found).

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
    "heroImage": "/images/deeix-chat-review-hero-en.webp",
    "title": "DEEIX Chat Review: Self-Hosted Multi-User AI Workspace",
    "seoTitle": "DEEIX Chat Review: Self-Hosted AI Chat Workspace",
    "intro": "DEEIX Chat is an open-source, multi-user AI chat workspace that you run on your own computer or server, either as a desktop app or with Docker. It routes chat, file questions and MCP tools to the model providers you connect. This review covers installation, model sources, data handling and alternatives.",
    "metaDescription": "DEEIX Chat is an Apache-2.0 multi-user AI workspace for desktop or Docker with MCP, file chat and SSO. Models come from the providers you connect.",
    "twitterDescription": "DEEIX Chat review: a self-hosted multi-user AI workspace with MCP and file chat. Local model use is not documented. Sources checked, not hands-on tested.",
    "audience": "People and small teams who want one self-hosted chat workspace with accounts and admin controls in front of several model providers.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "deeix chat review",
      "deeix chat",
      "deeix ai workspace",
      "self-hosted ai chat workspace",
      "open source multi-user ai chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat is an Apache-2.0 multi-user AI chat workspace that you host yourself, but its docs describe hosted model providers rather than local model runners.** The desktop app and the Docker setups are free; each connected provider bills separately. This review is based on the repository, docs and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does DEEIX Chat run local models?",
        "answer": "Its docs do not say. They describe connecting OpenAI, Anthropic, Google, xAI, OpenRouter or a custom OpenAI-compatible endpoint, so a self-hosted model server could plausibly be added, but PromptQuorum did not test that.",
        "bullets": [
          "Free Apache-2.0 software: a desktop app for macOS, Windows and Linux, or a Docker server for a team.",
          "Includes MCP tools, file chat, memory, accounts with SSO, an admin console and optional billing.",
          "The platform runs on your machine or server; prompts go to whichever model provider you connect."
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
        "label": "Get DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat is an open-source AI chat workspace with accounts, admin controls and MCP tools that you host yourself."
          },
          {
            "type": "plain-terms",
            "text": "You install the desktop app or start the Docker stack, connect model providers in the admin area and chat with them from one interface."
          }
        ],
        "items": [
          "Two ways to run it: a desktop app with a bundled local server, or Docker Compose profiles from a single-node SQLite setup to PostgreSQL and Redis.",
          "Model routing: OpenAI, Anthropic, Google, xAI, OpenRouter and custom OpenAI-compatible endpoints, per the README.",
          "Workspace features: multimodal chat, file upload with OCR and retrieval, MCP tools, memory, roles and audit records.",
          "Operators can charge their own users through Stripe or EPay billing.",
          "Version 0.4.6 was released on 22 October 2026; the last code change on the default branch was on 17 November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get DEEIX Chat",
        "content": [
          "**Download the desktop installer from the DEEIX download page, or follow the Docker deployment files in the repository to host it for a team.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[deeix.com](https://deeix.com/)"
          },
          {
            "Item": "Download page",
            "Link": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "Item": "Source code",
            "Link": "[DEEIX Chat on GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "Item": "Documentation",
            "Link": "[DEEIX Chat documentation](https://deeix.com/docs/deeix-chat)"
          },
          {
            "Item": "Privacy policy",
            "Link": "No privacy policy found"
          }
        ],
        "note": "The v0.4.6 release lists macOS (Apple silicon and Intel) `.dmg`, Windows `.exe` and `.msi`, and Linux `.AppImage` and `.deb` files. The desktop docs warn about extra operating-system prompts for installers that are not signed. \"Use on this computer\" starts a bundled server on 127.0.0.1; \"Connect to a server\" uses a DEEIX server you host. A fixed hardware minimum was not found."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "DEEIX Chat": "0.4.6"
          },
          {
            "Attribute": "Last updated",
            "DEEIX Chat": "17 November 2026"
          },
          {
            "Attribute": "Licence",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "DEEIX Chat": "Windows, macOS, Linux desktop; Docker server"
          },
          {
            "Attribute": "Local models",
            "DEEIX Chat": "Not documented (custom OpenAI-compatible endpoint)"
          },
          {
            "Attribute": "Price",
            "DEEIX Chat": "Free"
          },
          {
            "Attribute": "Company",
            "DEEIX Chat": "DEEIX (no address or country found)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What DEEIX Chat Does",
        "content": [
          "**DEEIX Chat is a multi-user AI chat workspace that sits in front of the model providers you connect.** Per the README it covers multimodal chat, model routing, file upload with OCR and retrieval, MCP tools and memory.",
          "For teams it adds local accounts with two-factor authentication, SSO and OIDC, permission groups, an admin console with audit records and optional billing through Stripe or EPay. The repository also lists optional Tika, Tesseract and Docling services for document processing."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**After installation, open the admin area and add a provider with its compatibility type, endpoint root and API key; use the Custom type for an OpenAI-compatible server.**"
        ],
        "columns": [
          "Model source",
          "What the sources say"
        ],
        "rows": [
          {
            "Model source": "Hosted providers",
            "What the sources say": "OpenAI, Anthropic, Google, xAI and OpenRouter are listed as upstream types"
          },
          {
            "Model source": "Custom endpoint",
            "What the sources say": "OpenAI-compatible endpoint with a configurable base URL"
          },
          {
            "Model source": "Local model runner",
            "What the sources say": "Not described in the docs; a repository test uses a private Ollama address as an example"
          },
          {
            "Model source": "Desktop local mode",
            "What the sources say": "Server and data stay on your computer; models still come from the providers you add"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Hosting DEEIX Chat yourself keeps the workspace data under your control, but prompts go to whichever model provider you connect, and no privacy policy was found.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The desktop docs say \"Use on this computer\" runs a bundled server on 127.0.0.1 with SQLite and files in the app data folder, and keeps refresh tokens in the operating system keychain.",
          "Messages and files go to the model provider you choose; that provider's own terms apply.",
          "The server configuration in the repository defaults to a public GeoIP lookup (ipwho.is) for client IP addresses in audit records, and the code sets it to none in desktop local mode. PromptQuorum read the code but did not run it.",
          "OpenTelemetry export is only active when an endpoint is configured, according to the code.",
          "deeix.com has no privacy policy or terms page and the repository has none; the website shows \"DEEIX\" without an address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat vs. Alternatives",
        "content": [
          "These are also self-hosted chat workspaces and gateways."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "DEEIX Chat",
            "Pick it when": "You want accounts, SSO and optional billing in one workspace",
            "Price": "Free"
          },
          {
            "Tool": "[Open WebUI](/local-llms/open-webui-review)",
            "Pick it when": "You want a widely used self-hosted chat UI with built-in RAG",
            "Price": "Free"
          },
          {
            "Tool": "[LibreChat](/power-local-llm/librechat-review)",
            "Pick it when": "You want a multi-model chat with team features",
            "Price": "Free"
          },
          {
            "Tool": "[LobeChat](/local-llms/lobechat-review)",
            "Pick it when": "You want an agent workspace with desktop apps",
            "Price": "Free tier"
          },
          {
            "Tool": "[LiteLLM](/power-local-llm/litellm-review)",
            "Pick it when": "You only need a gateway that unifies provider APIs",
            "Price": "Free tier"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DEEIX Chat free?",
            "a": "The software is free under Apache-2.0. Model usage is billed by the providers you connect, and operators can set up Stripe or EPay billing to charge their own users."
          },
          {
            "q": "Can I use it without a server?",
            "a": "Yes, per the desktop docs: \"Use on this computer\" starts a bundled server on your machine, so no separate server is needed. \"Connect to a server\" links the app to one you host."
          },
          {
            "q": "Does it work with Ollama or other local models?",
            "a": "The docs do not list local runners. The custom OpenAI-compatible option suggests a self-hosted model server could be connected, but PromptQuorum did not try it."
          },
          {
            "q": "Which databases does it use?",
            "a": "Per the README, the lightweight Docker profile uses SQLite with an in-memory cache, and the default profile uses an external PostgreSQL and Redis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DEEIX Chat suits people and small teams who want one self-hosted workspace with accounts, SSO, MCP tools and optional billing in front of several model providers.",
          "The reservations: running local models is not documented, no privacy policy was found, the server defaults to a GeoIP lookup unless configured otherwise, and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — features and Docker profiles.",
          "[Desktop app documentation](https://deeix.com/docs/deeix-chat/desktop-app) — local and server modes, installers.",
          "[Platform matrix](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — supported platforms.",
          "[Releases](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — version 0.4.6 and installer files.",
          "[Website](https://deeix.com/) — project description and download page."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open WebUI Review](/local-llms/open-webui-review) — a widely used self-hosted chat UI.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime that can serve local models.",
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
    "heroImage": "/images/deeix-chat-review-hero-de.webp",
    "title": "DEEIX Chat Test: Quelloffener Multi-User-KI-Arbeitsbereich zum Selbsthosten",
    "seoTitle": "DEEIX Chat Test: Selbst gehosteter KI-Chat-Arbeitsbereich",
    "intro": "DEEIX Chat ist ein quelloffener KI-Chat-Arbeitsbereich für mehrere Nutzer, den Sie auf Ihrem eigenen Computer oder Server betreiben, als Desktop-App oder mit Docker. Er leitet Chat, Dateifragen und MCP-Tools an die Modellanbieter weiter, die Sie anbinden. Dieser Test zeigt Installation, Modellquellen, Datenverarbeitung und Alternativen.",
    "metaDescription": "DEEIX Chat: Multi-User-KI-Arbeitsbereich (Apache-2.0) für Desktop oder Docker mit MCP, Datei-Chat und SSO. Modelle von den Anbietern, die Sie anbinden.",
    "twitterDescription": "DEEIX Chat im Test: selbst gehosteter Multi-User-KI-Arbeitsbereich mit MCP und Datei-Chat. Lokale Modelle sind nicht dokumentiert. Quellen geprüft, nicht selbst getestet.",
    "audience": "Einzelpersonen und kleine Teams, die einen selbst gehosteten Chat-Arbeitsbereich mit Konten und Admin-Steuerung vor mehreren Modellanbietern wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "deeix chat test",
      "deeix chat",
      "deeix ki arbeitsbereich",
      "selbst gehosteter ki chat",
      "open source multi-user ki chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat ist ein KI-Chat-Arbeitsbereich für mehrere Nutzer unter Apache-2.0, den Sie selbst hosten, doch die Dokumentation beschreibt gehostete Modellanbieter und keine lokalen Modell-Laufzeiten.** Die Desktop-App und die Docker-Setups sind kostenlos; jeder angebundene Anbieter rechnet separat ab. Dieser Test stützt sich auf Repository, Dokumentation und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt DEEIX Chat lokale Modelle aus?",
        "answer": "Die Dokumentation sagt dazu nichts. Sie beschreibt die Anbindung von OpenAI, Anthropic, Google, xAI, OpenRouter oder einem eigenen OpenAI-kompatiblen Endpunkt; ein selbst betriebener Modellserver ließe sich damit vermutlich anbinden, doch PromptQuorum hat das nicht getestet.",
        "bullets": [
          "Kostenlose Apache-2.0-Software: Desktop-App für macOS, Windows und Linux oder Docker-Server für ein Team.",
          "Enthält MCP-Tools, Datei-Chat, Gedächtnis, Konten mit SSO, eine Admin-Konsole und optionale Abrechnung.",
          "Die Plattform läuft auf Ihrem Rechner oder Server; Prompts gehen an den Modellanbieter, den Sie anbinden."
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
        "label": "DEEIX Chat holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat ist ein quelloffener KI-Chat-Arbeitsbereich mit Konten, Admin-Steuerung und MCP-Tools, den Sie selbst hosten."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die Desktop-App oder starten den Docker-Stack, binden im Admin-Bereich Modellanbieter an und chatten über eine gemeinsame Oberfläche."
          }
        ],
        "items": [
          "Zwei Betriebsarten: eine Desktop-App mit eingebettetem lokalem Server oder Docker-Compose-Profile vom Einzelknoten mit SQLite bis zu PostgreSQL und Redis.",
          "Modell-Routing: OpenAI, Anthropic, Google, xAI, OpenRouter und eigene OpenAI-kompatible Endpunkte, laut README.",
          "Funktionen des Arbeitsbereichs: multimodaler Chat, Datei-Upload mit OCR und Retrieval, MCP-Tools, Gedächtnis, Rollen und Audit-Protokolle.",
          "Betreiber können ihren Nutzern über Stripe oder EPay Gebühren berechnen.",
          "Version 0.4.6 erschien am 22. Oktober 2026; die letzte Code-Änderung am Standard-Branch war am 17. November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DEEIX Chat herunterladen",
        "content": [
          "**Laden Sie den Desktop-Installer von der DEEIX-Downloadseite herunter oder nutzen Sie die Docker-Dateien im Repository, um es für ein Team zu hosten.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[deeix.com](https://deeix.com/)"
          },
          {
            "Angebot": "Downloadseite",
            "Link": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[DEEIX Chat auf GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[DEEIX-Chat-Dokumentation](https://deeix.com/docs/deeix-chat)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "Keine Datenschutzerklärung gefunden"
          }
        ],
        "note": "Das Release 0.4.6 enthält macOS-Dateien (Apple Silicon und Intel) als `.dmg`, Windows als `.exe` und `.msi` sowie Linux als `.AppImage` und `.deb`. Die Desktop-Dokumentation warnt vor zusätzlichen Systemabfragen bei nicht signierten Installern. „Use on this computer“ startet einen eingebetteten Server auf 127.0.0.1; „Connect to a server“ nutzt einen DEEIX-Server, den Sie selbst betreiben. Eine feste Hardware-Mindestanforderung wurde nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "DEEIX Chat": "0.4.6"
          },
          {
            "Merkmal": "Letztes Update",
            "DEEIX Chat": "17. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "DEEIX Chat": "Windows, macOS, Linux (Desktop); Docker-Server"
          },
          {
            "Merkmal": "Lokale Modelle",
            "DEEIX Chat": "Nicht dokumentiert (eigener OpenAI-kompatibler Endpunkt)"
          },
          {
            "Merkmal": "Preis",
            "DEEIX Chat": "Kostenlos"
          },
          {
            "Merkmal": "Firma",
            "DEEIX Chat": "DEEIX (keine Adresse oder Land gefunden)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was DEEIX Chat macht",
        "content": [
          "**DEEIX Chat ist ein KI-Chat-Arbeitsbereich für mehrere Nutzer, der vor den angebundenen Modellanbietern sitzt.** Laut README deckt er multimodalen Chat, Modell-Routing, Datei-Upload mit OCR und Retrieval, MCP-Tools und Gedächtnis ab.",
          "Für Teams kommen lokale Konten mit Zwei-Faktor-Authentifizierung, SSO und OIDC, Berechtigungsgruppen, eine Admin-Konsole mit Audit-Protokollen und optionale Abrechnung über Stripe oder EPay hinzu. Im Repository sind außerdem optionale Tika-, Tesseract- und Docling-Dienste für die Dokumentverarbeitung aufgeführt."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Öffnen Sie nach der Installation den Admin-Bereich und fügen Sie einen Anbieter mit Kompatibilitätstyp, Endpunkt-Basis und API-Schlüssel hinzu; für einen OpenAI-kompatiblen Server wählen Sie den Typ „Custom“.**"
        ],
        "columns": [
          "Modellquelle",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Modellquelle": "Gehostete Anbieter",
            "Das sagen die Quellen": "OpenAI, Anthropic, Google, xAI und OpenRouter sind als Upstream-Typen aufgeführt"
          },
          {
            "Modellquelle": "Eigener Endpunkt",
            "Das sagen die Quellen": "OpenAI-kompatibler Endpunkt mit einstellbarer Basis-URL"
          },
          {
            "Modellquelle": "Lokale Modell-Laufzeit",
            "Das sagen die Quellen": "In der Dokumentation nicht beschrieben; ein Repository-Test nutzt eine private Ollama-Adresse als Beispiel"
          },
          {
            "Modellquelle": "Lokaler Desktop-Modus",
            "Das sagen die Quellen": "Server und Daten bleiben auf Ihrem Computer; die Modelle kommen weiter von den Anbietern, die Sie hinzufügen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Wenn Sie DEEIX Chat selbst hosten, bleiben die Daten des Arbeitsbereichs unter Ihrer Kontrolle, doch Prompts gehen an den Modellanbieter, den Sie anbinden, und eine Datenschutzerklärung wurde nicht gefunden.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut Desktop-Dokumentation startet „Use on this computer“ einen eingebetteten Server auf 127.0.0.1 mit SQLite und Dateien im App-Datenordner und legt Refresh-Tokens im Schlüsselbund des Betriebssystems ab.",
          "Nachrichten und Dateien gehen an den von Ihnen gewählten Modellanbieter; dessen eigene Bedingungen gelten.",
          "Die Server-Konfiguration im Repository nutzt standardmäßig eine öffentliche GeoIP-Abfrage (ipwho.is) für Client-IP-Adressen in Audit-Einträgen; im lokalen Desktop-Modus setzt der Code sie auf „none“. PromptQuorum hat den Code gelesen, aber nicht ausgeführt.",
          "Laut Code ist der OpenTelemetry-Export nur aktiv, wenn ein Endpunkt konfiguriert ist.",
          "deeix.com hat weder eine Datenschutzerklärung noch eine Seite mit Nutzungsbedingungen, und das Repository enthält keine; die Website nennt „DEEIX“ ohne Adresse oder Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat im Vergleich mit Alternativen",
        "content": [
          "Auch das sind selbst gehostete Chat-Arbeitsbereiche und Gateways."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "DEEIX Chat",
            "Sinnvoll, wenn": "Sie wollen Konten, SSO und optionale Abrechnung in einem Arbeitsbereich",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Sinnvoll, wenn": "Sie wollen eine weit verbreitete selbst gehostete Chat-Oberfläche mit eingebautem RAG",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LibreChat](/de/power-local-llm/librechat-review)",
            "Sinnvoll, wenn": "Sie wollen einen Multi-Modell-Chat mit Teamfunktionen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LobeChat](/de/local-llms/lobechat-review)",
            "Sinnvoll, wenn": "Sie wollen einen Agent-Arbeitsbereich mit Desktop-Apps",
            "Preis": "Gratis-Stufe"
          },
          {
            "Werkzeug": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Sinnvoll, wenn": "Sie brauchen nur ein Gateway, das Anbieter-APIs vereinheitlicht",
            "Preis": "Gratis-Stufe"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist DEEIX Chat kostenlos?",
            "a": "Die Software ist unter Apache-2.0 kostenlos. Die Modellnutzung rechnen die angebundenen Anbieter ab, und Betreiber können über Stripe oder EPay eine eigene Abrechnung für ihre Nutzer einrichten."
          },
          {
            "q": "Geht es ohne Server?",
            "a": "Ja, laut Desktop-Dokumentation: „Use on this computer“ startet einen eingebetteten Server auf Ihrem Rechner, ein separater Server ist nicht nötig. „Connect to a server“ verbindet die App mit einem Server, den Sie selbst betreiben."
          },
          {
            "q": "Funktioniert es mit Ollama oder anderen lokalen Modellen?",
            "a": "Die Dokumentation nennt keine lokalen Laufzeiten. Die Option für eigene OpenAI-kompatible Endpunkte legt nahe, dass sich ein selbst betriebener Modellserver anbinden ließe, doch PromptQuorum hat das nicht ausprobiert."
          },
          {
            "q": "Welche Datenbanken nutzt es?",
            "a": "Laut README verwendet das schlanke Docker-Profil SQLite mit einem Cache im Arbeitsspeicher, das Standardprofil ein externes PostgreSQL und Redis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "DEEIX Chat passt zu Einzelnen und kleinen Teams, die einen selbst gehosteten Arbeitsbereich mit Konten, SSO, MCP-Tools und optionaler Abrechnung vor mehreren Modellanbietern wollen.",
          "Die Vorbehalte: Lokale Modelle sind nicht dokumentiert, eine Datenschutzerklärung wurde nicht gefunden, der Server nutzt standardmäßig eine GeoIP-Abfrage, sofern nicht anders konfiguriert, und PromptQuorum hat ihn nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — Funktionen und Docker-Profile.",
          "[Dokumentation der Desktop-App](https://deeix.com/docs/deeix-chat/desktop-app) — lokaler und Server-Modus, Installer.",
          "[Plattform-Matrix](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — unterstützte Plattformen.",
          "[Releases](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — Version 0.4.6 und Installer-Dateien.",
          "[Website](https://deeix.com/) — Projektbeschreibung und Downloadseite."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Open WebUI Test](/de/local-llms/open-webui-review) — eine weit verbreitete selbst gehostete Chat-Oberfläche.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die lokale Modelle bereitstellen kann.",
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
    "heroImage": "/images/deeix-chat-review-hero-es.webp",
    "title": "Reseña de DEEIX Chat: espacio de trabajo de IA multiusuario autoalojado",
    "seoTitle": "Reseña de DEEIX Chat: espacio de chat de IA autoalojado",
    "intro": "DEEIX Chat es un espacio de trabajo de chat con IA de código abierto y multiusuario que ejecutas en tu propio ordenador o servidor, como aplicación de escritorio o con Docker. Enruta el chat, las preguntas sobre archivos y las herramientas MCP a los proveedores de modelos que conectes. Esta reseña cubre instalación, fuentes de modelos, tratamiento de datos y alternativas.",
    "metaDescription": "DEEIX Chat es un espacio de IA multiusuario (Apache-2.0) para escritorio o Docker con MCP, chat con archivos y SSO. Modelos de tus proveedores.",
    "twitterDescription": "Reseña de DEEIX Chat: espacio de IA multiusuario autoalojado con MCP y chat con archivos. Los modelos locales no están documentados. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas y equipos pequeños que quieren un espacio de chat autoalojado con cuentas y controles de administración delante de varios proveedores de modelos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "reseña deeix chat",
      "deeix chat",
      "deeix espacio de trabajo ia",
      "chat de ia autoalojado",
      "chat de ia multiusuario código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat es un espacio de chat con IA multiusuario bajo Apache-2.0 que alojas tú mismo, pero su documentación describe proveedores de modelos alojados y no motores de modelos locales.** La app de escritorio y las configuraciones Docker son gratuitas; cada proveedor conectado factura por separado. Esta reseña se basa en el repositorio, la documentación y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿DEEIX Chat ejecuta modelos locales?",
        "answer": "La documentación no lo dice. Describe cómo conectar OpenAI, Anthropic, Google, xAI, OpenRouter o un endpoint personalizado compatible con OpenAI, así que un servidor de modelos propio podría conectarse, pero PromptQuorum no lo probó.",
        "bullets": [
          "Software gratuito con Apache-2.0: app de escritorio para macOS, Windows y Linux, o servidor Docker para un equipo.",
          "Incluye herramientas MCP, chat con archivos, memoria, cuentas con SSO, una consola de administración y facturación opcional.",
          "La plataforma se ejecuta en tu equipo o servidor; los prompts van al proveedor de modelos que conectes."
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
        "label": "Obtener DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat es un espacio de chat con IA de código abierto, con cuentas, controles de administración y herramientas MCP, que alojas tú mismo."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app de escritorio o levantas el stack Docker, conectas proveedores de modelos en el área de administración y chateas con ellos desde una sola interfaz."
          }
        ],
        "items": [
          "Dos formas de ejecutarlo: una app de escritorio con un servidor local incluido, o perfiles de Docker Compose desde un nodo único con SQLite hasta PostgreSQL y Redis.",
          "Enrutamiento de modelos: OpenAI, Anthropic, Google, xAI, OpenRouter y endpoints personalizados compatibles con OpenAI, según el README.",
          "Funciones del espacio de trabajo: chat multimodal, subida de archivos con OCR y recuperación, herramientas MCP, memoria, roles y registros de auditoría.",
          "Los operadores pueden cobrar a sus propios usuarios mediante facturación con Stripe o EPay.",
          "La versión 0.4.6 se publicó el 22 de octubre de 2026; el último cambio de código en la rama principal fue el 17 de noviembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener DEEIX Chat",
        "content": [
          "**Descarga el instalador de escritorio desde la página de descargas de DEEIX, o usa los archivos Docker del repositorio para alojarlo para un equipo.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[deeix.com](https://deeix.com/)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[DEEIX Chat en GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de DEEIX Chat](https://deeix.com/docs/deeix-chat)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "No se encontró política de privacidad"
          }
        ],
        "note": "La versión 0.4.6 incluye archivos `.dmg` para macOS (Apple silicon e Intel), `.exe` y `.msi` para Windows, y `.AppImage` y `.deb` para Linux. La documentación de escritorio avisa de avisos adicionales del sistema operativo con instaladores sin firmar. «Use on this computer» inicia un servidor incluido en 127.0.0.1; «Connect to a server» usa un servidor DEEIX que alojas tú. No se encontró un requisito mínimo fijo de hardware."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "DEEIX Chat": "0.4.6"
          },
          {
            "Atributo": "Última actualización",
            "DEEIX Chat": "17 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "DEEIX Chat": "Windows, macOS, Linux (escritorio); servidor Docker"
          },
          {
            "Atributo": "Modelos locales",
            "DEEIX Chat": "No documentado (endpoint personalizado compatible con OpenAI)"
          },
          {
            "Atributo": "Precio",
            "DEEIX Chat": "Gratis"
          },
          {
            "Atributo": "Empresa",
            "DEEIX Chat": "DEEIX (sin dirección ni país indicados)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace DEEIX Chat",
        "content": [
          "**DEEIX Chat es un espacio de chat con IA multiusuario que se sitúa delante de los proveedores de modelos que conectes.** Según el README cubre chat multimodal, enrutamiento de modelos, subida de archivos con OCR y recuperación, herramientas MCP y memoria.",
          "Para equipos añade cuentas locales con autenticación en dos pasos, SSO y OIDC, grupos de permisos, una consola de administración con registros de auditoría y facturación opcional mediante Stripe o EPay. El repositorio también menciona servicios opcionales Tika, Tesseract y Docling para procesar documentos."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Tras instalarlo, abre el área de administración y añade un proveedor con su tipo de compatibilidad, la raíz del endpoint y la clave de API; usa el tipo Custom para un servidor compatible con OpenAI.**"
        ],
        "columns": [
          "Fuente de modelos",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Fuente de modelos": "Proveedores alojados",
            "Lo que dicen las fuentes": "OpenAI, Anthropic, Google, xAI y OpenRouter figuran como tipos de upstream"
          },
          {
            "Fuente de modelos": "Endpoint personalizado",
            "Lo que dicen las fuentes": "Endpoint compatible con OpenAI con URL base configurable"
          },
          {
            "Fuente de modelos": "Motor de modelos local",
            "Lo que dicen las fuentes": "No se describe en la documentación; una prueba del repositorio usa una dirección privada de Ollama como ejemplo"
          },
          {
            "Fuente de modelos": "Modo local de escritorio",
            "Lo que dicen las fuentes": "El servidor y los datos permanecen en tu equipo; los modelos siguen viniendo de los proveedores que añadas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Alojar DEEIX Chat tú mismo mantiene los datos del espacio de trabajo bajo tu control, pero los prompts van al proveedor de modelos que conectes y no se encontró una política de privacidad.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La documentación de escritorio dice que «Use on this computer» ejecuta un servidor incluido en 127.0.0.1 con SQLite y archivos en la carpeta de datos de la app, y guarda los tokens de actualización en el llavero del sistema operativo.",
          "Los mensajes y archivos van al proveedor de modelos que elijas; se aplican las condiciones de ese proveedor.",
          "La configuración del servidor en el repositorio usa por defecto una consulta GeoIP pública (ipwho.is) para las direcciones IP de los clientes en los registros de auditoría; en el modo local de escritorio el código la desactiva. PromptQuorum leyó el código pero no lo ejecutó.",
          "Según el código, la exportación OpenTelemetry solo está activa si se configura un endpoint.",
          "deeix.com no tiene política de privacidad ni página de términos, y el repositorio tampoco; el sitio muestra «DEEIX» sin dirección ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat frente a las alternativas",
        "content": [
          "Estos también son espacios de chat y pasarelas autoalojados."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "DEEIX Chat",
            "Elígela si": "Quieres cuentas, SSO y facturación opcional en un solo espacio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Elígela si": "Quieres una interfaz de chat autoalojada muy usada, con RAG integrado",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LibreChat](/es/power-local-llm/librechat-review)",
            "Elígela si": "Quieres un chat multimodelo con funciones de equipo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LobeChat](/es/local-llms/lobechat-review)",
            "Elígela si": "Quieres un espacio de agentes con apps de escritorio",
            "Precio": "Nivel gratuito"
          },
          {
            "Herramienta": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Elígela si": "Solo necesitas una pasarela que unifique las API de proveedores",
            "Precio": "Nivel gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿DEEIX Chat es gratis?",
            "a": "El software es gratuito con Apache-2.0. El uso de modelos lo facturan los proveedores que conectes, y los operadores pueden configurar la facturación con Stripe o EPay para cobrar a sus propios usuarios."
          },
          {
            "q": "¿Puedo usarlo sin servidor?",
            "a": "Sí, según la documentación de escritorio: «Use on this computer» inicia un servidor incluido en tu equipo, así que no hace falta un servidor aparte. «Connect to a server» conecta la app con uno que alojas tú."
          },
          {
            "q": "¿Funciona con Ollama u otros modelos locales?",
            "a": "La documentación no menciona motores locales. La opción de endpoint personalizado compatible con OpenAI sugiere que podría conectarse un servidor de modelos propio, pero PromptQuorum no lo probó."
          },
          {
            "q": "¿Qué bases de datos usa?",
            "a": "Según el README, el perfil Docker ligero usa SQLite con una caché en memoria y el perfil predeterminado usa PostgreSQL y Redis externos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "DEEIX Chat encaja con personas y equipos pequeños que quieren un espacio autoalojado con cuentas, SSO, herramientas MCP y facturación opcional delante de varios proveedores de modelos.",
          "Las reservas: los modelos locales no están documentados, no se encontró política de privacidad, el servidor usa por defecto una consulta GeoIP salvo que se configure otra cosa y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — funciones y perfiles Docker.",
          "[Documentación de la app de escritorio](https://deeix.com/docs/deeix-chat/desktop-app) — modo local y modo servidor, instaladores.",
          "[Matriz de plataformas](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — plataformas compatibles.",
          "[Versiones](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — versión 0.4.6 y archivos de instalación.",
          "[Sitio web](https://deeix.com/) — descripción del proyecto y página de descargas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Open WebUI](/es/local-llms/open-webui-review) — una interfaz de chat autoalojada muy usada.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un motor que puede servir modelos locales.",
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
    "heroImage": "/images/deeix-chat-review-hero-fr.webp",
    "title": "Test de DEEIX Chat : espace de travail IA multi-utilisateur auto-hébergé",
    "seoTitle": "Test de DEEIX Chat : espace de chat IA auto-hébergé",
    "intro": "DEEIX Chat est un espace de chat IA open source et multi-utilisateur que vous exécutez sur votre propre ordinateur ou serveur, en application de bureau ou avec Docker. Il route le chat, les questions sur les fichiers et les outils MCP vers les fournisseurs de modèles que vous connectez. Ce test couvre l'installation, les sources de modèles, le traitement des données et les alternatives.",
    "metaDescription": "DEEIX Chat : espace IA multi-utilisateur (Apache-2.0) pour bureau ou Docker avec MCP, chat sur fichiers et SSO. Modèles de vos fournisseurs.",
    "twitterDescription": "Test de DEEIX Chat : espace IA multi-utilisateur auto-hébergé avec MCP et chat sur fichiers. Modèles locaux non documentés. Sources vérifiées, pas de test pratique.",
    "audience": "Particuliers et petites équipes qui veulent un espace de chat auto-hébergé avec comptes et contrôles d'administration devant plusieurs fournisseurs de modèles.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "test deeix chat",
      "deeix chat",
      "espace de travail ia deeix",
      "chat ia auto-hébergé",
      "chat ia multi-utilisateur open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat est un espace de chat IA multi-utilisateur sous Apache-2.0 que vous hébergez vous-même, mais sa documentation décrit des fournisseurs de modèles hébergés et non des moteurs de modèles locaux.** L'application de bureau et les configurations Docker sont gratuites ; chaque fournisseur connecté facture séparément. Ce test s'appuie sur le dépôt, la documentation et le site web, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "DEEIX Chat exécute-t-il des modèles locaux ?",
        "answer": "La documentation ne le dit pas. Elle décrit la connexion à OpenAI, Anthropic, Google, xAI, OpenRouter ou à un point d'accès personnalisé compatible OpenAI ; un serveur de modèles auto-hébergé pourrait donc y être relié, mais PromptQuorum ne l'a pas testé.",
        "bullets": [
          "Logiciel gratuit sous Apache-2.0 : application de bureau pour macOS, Windows et Linux, ou serveur Docker pour une équipe.",
          "Inclut des outils MCP, le chat sur fichiers, la mémoire, des comptes avec SSO, une console d'administration et une facturation facultative.",
          "La plateforme tourne sur votre machine ou votre serveur ; les prompts vont au fournisseur de modèles que vous connectez."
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
        "label": "Obtenir DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et configuration locale",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat est un espace de chat IA open source avec comptes, contrôles d'administration et outils MCP que vous hébergez vous-même."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l'application de bureau ou lancez la pile Docker, connectez des fournisseurs de modèles dans l'espace d'administration et discutez avec eux depuis une seule interface."
          }
        ],
        "items": [
          "Deux façons de l'exécuter : une application de bureau avec serveur local intégré, ou des profils Docker Compose, du nœud unique avec SQLite jusqu'à PostgreSQL et Redis.",
          "Routage des modèles : OpenAI, Anthropic, Google, xAI, OpenRouter et points d'accès personnalisés compatibles OpenAI, selon le README.",
          "Fonctions de l'espace de travail : chat multimodal, envoi de fichiers avec OCR et recherche, outils MCP, mémoire, rôles et journaux d'audit.",
          "Les opérateurs peuvent facturer leurs propres utilisateurs via Stripe ou EPay.",
          "La version 0.4.6 est sortie le 22 octobre 2026 ; la dernière modification de code sur la branche par défaut date du 17 novembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir DEEIX Chat",
        "content": [
          "**Téléchargez l'installateur de bureau depuis la page de téléchargement de DEEIX, ou utilisez les fichiers Docker du dépôt pour l'héberger pour une équipe.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[deeix.com](https://deeix.com/)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "Élément": "Code source",
            "Lien": "[DEEIX Chat sur GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de DEEIX Chat](https://deeix.com/docs/deeix-chat)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "Aucune politique de confidentialité trouvée"
          }
        ],
        "note": "La version 0.4.6 propose des fichiers `.dmg` pour macOS (Apple silicon et Intel), `.exe` et `.msi` pour Windows, et `.AppImage` et `.deb` pour Linux. La documentation de bureau signale des invites supplémentaires du système pour les installateurs non signés. « Use on this computer » lance un serveur intégré sur 127.0.0.1 ; « Connect to a server » utilise un serveur DEEIX que vous hébergez. Aucune configuration matérielle minimale n'a été trouvée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "Critère": "Version",
            "DEEIX Chat": "0.4.6"
          },
          {
            "Critère": "Dernière mise à jour",
            "DEEIX Chat": "17 novembre 2026"
          },
          {
            "Critère": "Licence",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "DEEIX Chat": "Windows, macOS, Linux (bureau) ; serveur Docker"
          },
          {
            "Critère": "Modèles locaux",
            "DEEIX Chat": "Non documenté (point d'accès personnalisé compatible OpenAI)"
          },
          {
            "Critère": "Prix",
            "DEEIX Chat": "Gratuit"
          },
          {
            "Critère": "Société",
            "DEEIX Chat": "DEEIX (aucune adresse ni pays trouvés)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait DEEIX Chat",
        "content": [
          "**DEEIX Chat est un espace de chat IA multi-utilisateur placé devant les fournisseurs de modèles que vous connectez.** Selon le README, il couvre le chat multimodal, le routage de modèles, l'envoi de fichiers avec OCR et recherche, les outils MCP et la mémoire.",
          "Pour les équipes, il ajoute des comptes locaux avec authentification à deux facteurs, SSO et OIDC, des groupes de permissions, une console d'administration avec journaux d'audit et une facturation facultative via Stripe ou EPay. Le dépôt mentionne aussi des services facultatifs Tika, Tesseract et Docling pour le traitement de documents."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et configuration locale",
        "content": [
          "**Après l'installation, ouvrez l'espace d'administration et ajoutez un fournisseur avec son type de compatibilité, la racine du point d'accès et la clé d'API ; choisissez le type Custom pour un serveur compatible OpenAI.**"
        ],
        "columns": [
          "Source de modèles",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Source de modèles": "Fournisseurs hébergés",
            "Ce que disent les sources": "OpenAI, Anthropic, Google, xAI et OpenRouter sont listés comme types d'amont"
          },
          {
            "Source de modèles": "Point d'accès personnalisé",
            "Ce que disent les sources": "Point d'accès compatible OpenAI avec URL de base configurable"
          },
          {
            "Source de modèles": "Moteur de modèles local",
            "Ce que disent les sources": "Non décrit dans la documentation ; un test du dépôt utilise une adresse Ollama privée comme exemple"
          },
          {
            "Source de modèles": "Mode local de bureau",
            "Ce que disent les sources": "Le serveur et les données restent sur votre ordinateur ; les modèles viennent toujours des fournisseurs que vous ajoutez"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Héberger DEEIX Chat vous-même garde les données de l'espace de travail sous votre contrôle, mais les prompts vont au fournisseur de modèles que vous connectez, et aucune politique de confidentialité n'a été trouvée.** PromptQuorum n'a pas inspecté le trafic."
        ],
        "items": [
          "La documentation de bureau indique que « Use on this computer » exécute un serveur intégré sur 127.0.0.1 avec SQLite et des fichiers dans le dossier de données de l'application, et conserve les jetons d'actualisation dans le trousseau du système.",
          "Les messages et fichiers vont au fournisseur de modèles que vous choisissez ; ses propres conditions s'appliquent.",
          "La configuration serveur du dépôt utilise par défaut une recherche GeoIP publique (ipwho.is) pour les adresses IP des clients dans les journaux d'audit ; en mode local de bureau, le code la désactive. PromptQuorum a lu le code sans l'exécuter.",
          "Selon le code, l'export OpenTelemetry n'est actif que si un point d'accès est configuré.",
          "deeix.com n'a ni politique de confidentialité ni page de conditions, et le dépôt n'en contient pas ; le site affiche « DEEIX » sans adresse ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat face aux alternatives",
        "content": [
          "Ce sont aussi des espaces de chat et des passerelles auto-hébergés."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "DEEIX Chat",
            "À choisir si": "Vous voulez comptes, SSO et facturation facultative dans un seul espace",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "À choisir si": "Vous voulez une interface de chat auto-hébergée très répandue, avec RAG intégré",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LibreChat](/fr/power-local-llm/librechat-review)",
            "À choisir si": "Vous voulez un chat multi-modèles avec fonctions d'équipe",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LobeChat](/fr/local-llms/lobechat-review)",
            "À choisir si": "Vous voulez un espace d'agents avec applications de bureau",
            "Prix": "Offre gratuite"
          },
          {
            "Outil": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "À choisir si": "Il vous faut seulement une passerelle qui unifie les API des fournisseurs",
            "Prix": "Offre gratuite"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DEEIX Chat est-il gratuit ?",
            "a": "Le logiciel est gratuit sous Apache-2.0. L'usage des modèles est facturé par les fournisseurs que vous connectez, et les opérateurs peuvent configurer Stripe ou EPay pour facturer leurs propres utilisateurs."
          },
          {
            "q": "Peut-on l'utiliser sans serveur ?",
            "a": "Oui, selon la documentation de bureau : « Use on this computer » lance un serveur intégré sur votre machine, donc aucun serveur séparé n'est nécessaire. « Connect to a server » relie l'application à un serveur que vous hébergez."
          },
          {
            "q": "Fonctionne-t-il avec Ollama ou d'autres modèles locaux ?",
            "a": "La documentation ne cite pas de moteurs locaux. L'option de point d'accès personnalisé compatible OpenAI laisse penser qu'un serveur de modèles auto-hébergé pourrait être relié, mais PromptQuorum ne l'a pas essayé."
          },
          {
            "q": "Quelles bases de données utilise-t-il ?",
            "a": "Selon le README, le profil Docker léger utilise SQLite avec un cache en mémoire, et le profil par défaut un PostgreSQL et un Redis externes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DEEIX Chat convient aux particuliers et aux petites équipes qui veulent un espace auto-hébergé avec comptes, SSO, outils MCP et facturation facultative devant plusieurs fournisseurs de modèles.",
          "Les réserves : les modèles locaux ne sont pas documentés, aucune politique de confidentialité n'a été trouvée, le serveur utilise par défaut une recherche GeoIP sauf configuration contraire, et PromptQuorum ne l'a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — fonctions et profils Docker.",
          "[Documentation de l'application de bureau](https://deeix.com/docs/deeix-chat/desktop-app) — mode local et mode serveur, installateurs.",
          "[Matrice des plateformes](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — plateformes prises en charge.",
          "[Versions](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — version 0.4.6 et fichiers d'installation.",
          "[Site web](https://deeix.com/) — description du projet et page de téléchargement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d'Open WebUI](/fr/local-llms/open-webui-review) — une interface de chat auto-hébergée très répandue.",
          "[Test d'Ollama](/fr/power-local-llm/ollama-review) — un moteur capable de servir des modèles locaux.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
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
    "heroImage": "/images/deeix-chat-review-hero-ja.webp",
    "title": "DEEIX Chatレビュー：セルフホスト型のマルチユーザーAIワークスペース",
    "seoTitle": "DEEIX Chatレビュー：セルフホスト型AIチャット",
    "intro": "DEEIX Chatは、自分のパソコンやサーバーで動かすオープンソースのマルチユーザー向けAIチャットワークスペースです。デスクトップアプリまたはDockerで使え、チャット、ファイルへの質問、MCPツールを、接続したモデルプロバイダーに振り分けます。このレビューでは、導入方法、モデルの調達先、データの扱い、代替候補を整理します。",
    "metaDescription": "DEEIX ChatはApache-2.0のマルチユーザー向けAIワークスペース。デスクトップまたはDockerで使え、MCP、ファイルチャット、SSOに対応。モデルは接続した提供元から。",
    "twitterDescription": "DEEIX Chatレビュー：MCPとファイルチャットを備えたセルフホスト型マルチユーザーAIワークスペース。ローカルモデルの利用は未記載。資料を確認、実機テストなし。",
    "audience": "複数のモデルプロバイダーの前に、アカウントと管理機能を備えたセルフホスト型チャットワークスペースを置きたい個人や小規模チーム。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "deeix chat レビュー",
      "deeix chat",
      "deeix aiワークスペース",
      "セルフホスト aiチャット",
      "オープンソース マルチユーザー aiチャット"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX ChatはApache-2.0のマルチユーザー向けAIチャットワークスペースで、自分でホストできますが、ドキュメントが説明しているのはローカルモデルの実行環境ではなく、クラウドのモデルプロバイダーです。** デスクトップアプリとDocker構成は無料で、接続した各プロバイダーの料金は別にかかります。このレビューはリポジトリ、ドキュメント、公式サイトに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "DEEIX Chatはローカルモデルを動かせますか？",
        "answer": "ドキュメントには記載がありません。説明されているのは、OpenAI、Anthropic、Google、xAI、OpenRouter、またはOpenAI互換のカスタムエンドポイントへの接続です。自前のモデルサーバーを接続できる可能性はありますが、PromptQuorumでは試していません。",
        "bullets": [
          "無料のApache-2.0ソフトウェア。macOS・Windows・Linux向けデスクトップアプリ、またはチーム向けDockerサーバー。",
          "MCPツール、ファイルチャット、メモリ、SSO付きアカウント、管理コンソール、任意の課金機能を備えます。",
          "プラットフォームは自分のPCやサーバーで動き、プロンプトは接続したモデルプロバイダーに送られます。"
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
        "label": "DEEIX Chatの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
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
            "text": "DEEIX Chatは、アカウント、管理機能、MCPツールを備え、自分でホストできるオープンソースのAIチャットワークスペースです。"
          },
          {
            "type": "plain-terms",
            "text": "デスクトップアプリを入れるかDockerスタックを起動し、管理画面でモデルプロバイダーを接続して、ひとつの画面から使います。"
          }
        ],
        "items": [
          "実行方法は2通り。ローカルサーバーを内蔵したデスクトップアプリ、またはSQLiteの単一ノード構成からPostgreSQL・RedisまでのDocker Composeプロファイル。",
          "モデルのルーティング：READMEによると、OpenAI、Anthropic、Google、xAI、OpenRouter、OpenAI互換のカスタムエンドポイント。",
          "ワークスペース機能：マルチモーダルチャット、OCRと検索付きファイルアップロード、MCPツール、メモリ、ロール、監査記録。",
          "運営者はStripeまたはEPayの課金で自分のユーザーに請求できます。",
          "バージョン0.4.6は2026年10月22日にリリース。デフォルトブランチの最後のコード変更は2026年11月17日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DEEIX Chatの入手方法",
        "content": [
          "**DEEIXのダウンロードページからデスクトップ用インストーラーを入手するか、チームで使う場合はリポジトリのDockerファイルでホストします。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[deeix.com](https://deeix.com/)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのDEEIX Chat](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[DEEIX Chatのドキュメント](https://deeix.com/docs/deeix-chat)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "プライバシーポリシーは見つかりません"
          }
        ],
        "note": "リリース0.4.6には、macOS（Apple siliconとIntel）用の`.dmg`、Windows用の`.exe`と`.msi`、Linux用の`.AppImage`と`.deb`があります。デスクトップ版のドキュメントは、署名のないインストーラーではOSの追加プロンプトが出ると案内しています。「Use on this computer」は127.0.0.1で内蔵サーバーを起動し、「Connect to a server」は自分でホストしたDEEIXサーバーを使います。固定の最低ハードウェア要件は見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "DEEIX Chat": "0.4.6"
          },
          {
            "項目": "最終更新",
            "DEEIX Chat": "2026年11月17日"
          },
          {
            "項目": "ライセンス",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "DEEIX Chat": "Windows、macOS、Linux（デスクトップ）、Dockerサーバー"
          },
          {
            "項目": "ローカルモデル",
            "DEEIX Chat": "記載なし（OpenAI互換のカスタムエンドポイント）"
          },
          {
            "項目": "料金",
            "DEEIX Chat": "無料"
          },
          {
            "項目": "運営会社",
            "DEEIX Chat": "DEEIX（住所・国の記載なし）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "DEEIX Chatができること",
        "content": [
          "**DEEIX Chatは、接続したモデルプロバイダーの手前に置くマルチユーザー向けAIチャットワークスペースです。** READMEによると、マルチモーダルチャット、モデルのルーティング、OCRと検索付きファイルアップロード、MCPツール、メモリを備えます。",
          "チーム向けには、2要素認証・SSO・OIDC付きのローカルアカウント、権限グループ、監査記録のある管理コンソール、StripeまたはEPayによる任意の課金が加わります。リポジトリには、文書処理用の任意サービスとしてTika、Tesseract、Doclingも挙げられています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**インストール後に管理画面を開き、互換タイプ、エンドポイントのルート、APIキーを指定してプロバイダーを追加します。OpenAI互換サーバーにはCustomタイプを使います。**"
        ],
        "columns": [
          "モデルの調達先",
          "資料の記載"
        ],
        "rows": [
          {
            "モデルの調達先": "ホスト型プロバイダー",
            "資料の記載": "OpenAI、Anthropic、Google、xAI、OpenRouterが上流タイプとして挙げられている"
          },
          {
            "モデルの調達先": "カスタムエンドポイント",
            "資料の記載": "ベースURLを設定できるOpenAI互換エンドポイント"
          },
          {
            "モデルの調達先": "ローカルモデルの実行環境",
            "資料の記載": "ドキュメントに記載なし。リポジトリのテストは例として社内ネットワークのOllamaアドレスを使用"
          },
          {
            "モデルの調達先": "デスクトップのローカルモード",
            "資料の記載": "サーバーとデータは自分のPC上に残り、モデルは追加したプロバイダーから取得"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**DEEIX Chatを自分でホストすればワークスペースのデータは自分の管理下に置けますが、プロンプトは接続したモデルプロバイダーに送られます。また、プライバシーポリシーは見つかりませんでした。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "デスクトップ版のドキュメントによると、「Use on this computer」は127.0.0.1で内蔵サーバーを動かし、SQLiteとファイルをアプリのデータフォルダーに置き、リフレッシュトークンはOSのキーチェーンに保存します。",
          "メッセージとファイルは、選んだモデルプロバイダーに送られます。そのプロバイダー自身の規約が適用されます。",
          "リポジトリのサーバー設定は、監査記録に残すクライアントIPアドレスについて、既定で公開のGeoIP検索（ipwho.is）を使います。デスクトップのローカルモードではコード上でnoneに設定されます。PromptQuorumはコードを読みましたが、実行はしていません。",
          "コードによると、OpenTelemetryのエクスポートはエンドポイントを設定した場合にのみ有効です。",
          "deeix.comにもリポジトリにも、プライバシーポリシーや利用規約のページはありません。サイトには住所や国のない「DEEIX」の表記があるのみです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chatと代替候補",
        "content": [
          "こちらもセルフホストできるチャットワークスペースやゲートウェイです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "DEEIX Chat",
            "向いている場合": "アカウント、SSO、任意の課金をひとつのワークスペースで使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "向いている場合": "RAG内蔵で広く使われているセルフホスト型チャットUIが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[LibreChat](/ja/power-local-llm/librechat-review)",
            "向いている場合": "チーム機能付きのマルチモデルチャットが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[LobeChat](/ja/local-llms/lobechat-review)",
            "向いている場合": "デスクトップアプリ付きのエージェントワークスペースが欲しい",
            "料金": "無料プランあり"
          },
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "向いている場合": "プロバイダーAPIをまとめるゲートウェイだけでよい",
            "料金": "無料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DEEIX Chatは無料ですか？",
            "a": "ソフトウェアはApache-2.0で無料です。モデルの利用料は接続したプロバイダーが請求し、運営者はStripeまたはEPayの課金を設定して自分のユーザーに請求できます。"
          },
          {
            "q": "サーバーなしで使えますか？",
            "a": "はい。デスクトップ版のドキュメントによると、「Use on this computer」で自分のPC上に内蔵サーバーが起動するため、別のサーバーは不要です。「Connect to a server」は自分でホストしたサーバーにアプリをつなぎます。"
          },
          {
            "q": "Ollamaなどのローカルモデルで使えますか？",
            "a": "ドキュメントにローカル実行環境の記載はありません。OpenAI互換のカスタムエンドポイントがあるため、自前のモデルサーバーを接続できる可能性はありますが、PromptQuorumでは試していません。"
          },
          {
            "q": "どのデータベースを使いますか？",
            "a": "READMEによると、軽量のDockerプロファイルはSQLiteとメモリ内キャッシュ、既定のプロファイルは外部のPostgreSQLとRedisを使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "DEEIX Chatは、複数のモデルプロバイダーの手前に、アカウント、SSO、MCPツール、任意の課金を備えたセルフホスト型ワークスペースを置きたい個人や小規模チームに向いています。",
          "留意点：ローカルモデルの利用は記載がなく、プライバシーポリシーは見つからず、サーバーは別に設定しない限りGeoIP検索を既定で使い、PromptQuorumは実機テストをしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — 機能とDockerプロファイル。",
          "[デスクトップアプリのドキュメント](https://deeix.com/docs/deeix-chat/desktop-app) — ローカルモードとサーバーモード、インストーラー。",
          "[プラットフォーム対応表](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — 対応プラットフォーム。",
          "[リリース](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — バージョン0.4.6とインストーラーのファイル。",
          "[公式サイト](https://deeix.com/) — プロジェクトの説明とダウンロードページ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open WebUIレビュー](/ja/local-llms/open-webui-review) — 広く使われているセルフホスト型チャットUI。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルモデルを提供できる実行環境。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/deeix-chat-review-hero-zh.webp",
    "title": "DEEIX Chat 评测：可自托管的多用户 AI 工作区",
    "seoTitle": "DEEIX Chat 评测：自托管 AI 聊天工作区",
    "intro": "DEEIX Chat 是一款开源的多用户 AI 聊天工作区，可在你自己的电脑或服务器上运行，支持桌面应用或 Docker 部署。它把聊天、文件提问和 MCP 工具路由到你接入的模型提供商。本评测介绍安装方式、模型来源、数据处理和同类工具。",
    "metaDescription": "DEEIX Chat 是 Apache-2.0 开源的多用户 AI 工作区，支持桌面端或 Docker，含 MCP、文件聊天与 SSO。模型来自你接入的提供商。安装与隐私说明。",
    "twitterDescription": "DEEIX Chat 评测：带 MCP 和文件聊天的自托管多用户 AI 工作区，本地模型用法未见说明。已核对资料，未实机测试。",
    "audience": "希望在多个模型提供商前面放一个带账号与管理功能的自托管聊天工作区的个人和小团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "deeix chat 评测",
      "deeix chat",
      "deeix ai 工作区",
      "自托管 ai 聊天",
      "开源多用户 ai 聊天"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat 是 Apache-2.0 许可的多用户 AI 聊天工作区，可以自己托管，但其文档介绍的是托管的模型提供商，而不是本地模型运行环境。** 桌面应用和 Docker 部署免费，接入的各提供商另行计费。本评测依据代码仓库、文档和官网，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "DEEIX Chat 能运行本地模型吗？",
        "answer": "文档没有说明。它介绍的是接入 OpenAI、Anthropic、Google、xAI、OpenRouter 或兼容 OpenAI 的自定义端点，因此自建模型服务器有可能接入，但 PromptQuorum 没有测试过。",
        "bullets": [
          "免费的 Apache-2.0 软件：macOS、Windows、Linux 桌面应用，或面向团队的 Docker 服务器。",
          "包含 MCP 工具、文件聊天、记忆、带 SSO 的账号、管理控制台和可选计费。",
          "平台运行在你的电脑或服务器上，提示词会发送给你接入的模型提供商。"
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
        "label": "获取 DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat 是一款开源 AI 聊天工作区，带账号、管理控制和 MCP 工具，可自己托管。"
          },
          {
            "type": "plain-terms",
            "text": "安装桌面应用或启动 Docker 栈，在管理区接入模型提供商，然后在同一个界面里与它们聊天。"
          }
        ],
        "items": [
          "两种运行方式：内置本地服务器的桌面应用，或从 SQLite 单节点到 PostgreSQL 与 Redis 的 Docker Compose 配置。",
          "模型路由：据 README，支持 OpenAI、Anthropic、Google、xAI、OpenRouter 和兼容 OpenAI 的自定义端点。",
          "工作区功能：多模态聊天、带 OCR 与检索的文件上传、MCP 工具、记忆、角色和审计记录。",
          "运营者可通过 Stripe 或 EPay 向自己的用户收费。",
          "0.4.6 版发布于 2026年10月22日，默认分支最近一次代码变更在 2026年11月17日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 DEEIX Chat",
        "content": [
          "**从 DEEIX 下载页获取桌面安装包，或用仓库中的 Docker 文件为团队部署。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[deeix.com](https://deeix.com/)"
          },
          {
            "项目": "下载页",
            "链接": "[deeix.com/zh/download](https://deeix.com/zh/download)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 DEEIX Chat](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "项目": "文档",
            "链接": "[DEEIX Chat 文档](https://deeix.com/zh/docs/deeix-chat)"
          },
          {
            "项目": "隐私政策",
            "链接": "未找到隐私政策"
          }
        ],
        "note": "0.4.6 版提供 macOS（Apple 芯片和 Intel）的 `.dmg`、Windows 的 `.exe` 和 `.msi`，以及 Linux 的 `.AppImage` 和 `.deb`。桌面端文档提醒，未签名的安装包会触发系统的额外提示。“Use on this computer”会在 127.0.0.1 启动内置服务器，“Connect to a server”则连接你自己托管的 DEEIX 服务器。未找到固定的最低硬件要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "项目": "版本",
            "DEEIX Chat": "0.4.6"
          },
          {
            "项目": "最后更新",
            "DEEIX Chat": "2026年11月17日"
          },
          {
            "项目": "许可证",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "项目": "平台",
            "DEEIX Chat": "Windows、macOS、Linux（桌面端）；Docker 服务器"
          },
          {
            "项目": "本地模型",
            "DEEIX Chat": "未见说明（可用兼容 OpenAI 的自定义端点）"
          },
          {
            "项目": "价格",
            "DEEIX Chat": "免费"
          },
          {
            "项目": "公司",
            "DEEIX Chat": "DEEIX（未找到地址或国家）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "DEEIX Chat 能做什么",
        "content": [
          "**DEEIX Chat 是放在你所接入的模型提供商之前的多用户 AI 聊天工作区。** 据 README，它涵盖多模态聊天、模型路由、带 OCR 与检索的文件上传、MCP 工具和记忆。",
          "面向团队，它增加了带双因素认证、SSO 和 OIDC 的本地账号、权限组、带审计记录的管理控制台，以及通过 Stripe 或 EPay 的可选计费。仓库中还列出了用于文档处理的可选服务 Tika、Tesseract 和 Docling。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**安装后打开管理区，填写兼容类型、端点根地址和 API 密钥来添加提供商；兼容 OpenAI 的服务器请选择 Custom 类型。**"
        ],
        "columns": [
          "模型来源",
          "资料中的说明"
        ],
        "rows": [
          {
            "模型来源": "托管提供商",
            "资料中的说明": "OpenAI、Anthropic、Google、xAI 和 OpenRouter 被列为上游类型"
          },
          {
            "模型来源": "自定义端点",
            "资料中的说明": "可设置基础 URL 的兼容 OpenAI 端点"
          },
          {
            "模型来源": "本地模型运行环境",
            "资料中的说明": "文档未说明；仓库中的一项测试以内网 Ollama 地址为例"
          },
          {
            "模型来源": "桌面本地模式",
            "资料中的说明": "服务器和数据保留在你的电脑上；模型仍来自你添加的提供商"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自己托管 DEEIX Chat 能让工作区数据留在你的掌控之下，但提示词会发送给你接入的模型提供商，而且没有找到隐私政策。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "据桌面端文档，“Use on this computer”在 127.0.0.1 运行内置服务器，SQLite 和文件存放在应用数据文件夹，刷新令牌保存在操作系统钥匙串中。",
          "消息和文件会发送给你选择的模型提供商，适用该提供商自己的条款。",
          "仓库中的服务器配置默认对审计记录里的客户端 IP 地址使用公共 GeoIP 查询（ipwho.is）；在桌面本地模式下，代码将其设为 none。PromptQuorum 阅读了代码，但没有运行。",
          "据代码，只有配置了端点时才会导出 OpenTelemetry 数据。",
          "deeix.com 和仓库都没有隐私政策或条款页面；网站只显示“DEEIX”，没有地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat 与同类工具",
        "content": [
          "以下工具同样是可自托管的聊天工作区或网关。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "DEEIX Chat",
            "适合场景": "想在一个工作区里使用账号、SSO 和可选计费",
            "价格": "免费"
          },
          {
            "工具": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "适合场景": "想要使用广泛、内置 RAG 的自托管聊天界面",
            "价格": "免费"
          },
          {
            "工具": "[LibreChat](/zh/power-local-llm/librechat-review)",
            "适合场景": "想要带团队功能的多模型聊天",
            "价格": "免费"
          },
          {
            "工具": "[LobeChat](/zh/local-llms/lobechat-review)",
            "适合场景": "想要带桌面应用的智能体工作区",
            "价格": "有免费档"
          },
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "适合场景": "只需要统一各提供商 API 的网关",
            "价格": "有免费档"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DEEIX Chat 免费吗？",
            "a": "软件采用 Apache-2.0，免费。模型用量由你接入的提供商计费，运营者可以设置 Stripe 或 EPay 计费来向自己的用户收费。"
          },
          {
            "q": "不用服务器也能用吗？",
            "a": "可以。据桌面端文档，“Use on this computer”会在你的电脑上启动内置服务器，无需单独的服务器；“Connect to a server”则把应用连接到你自己托管的服务器。"
          },
          {
            "q": "能配合 Ollama 或其他本地模型使用吗？",
            "a": "文档没有列出本地运行环境。兼容 OpenAI 的自定义端点选项意味着自建模型服务器有可能接入，但 PromptQuorum 没有尝试过。"
          },
          {
            "q": "使用哪些数据库？",
            "a": "据 README，轻量 Docker 配置使用 SQLite 和内存缓存，默认配置使用外部的 PostgreSQL 和 Redis。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "DEEIX Chat 适合想在多个模型提供商前面放一个带账号、SSO、MCP 工具和可选计费的自托管工作区的个人与小团队。",
          "需要留意：本地模型用法未见说明，没有找到隐私政策，除非另行配置，服务器默认使用 GeoIP 查询，而且 PromptQuorum 没有实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — 功能与 Docker 配置。",
          "[桌面应用文档](https://deeix.com/docs/deeix-chat/desktop-app) — 本地模式与服务器模式、安装包。",
          "[平台对照表](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — 支持的平台。",
          "[发布页](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — 0.4.6 版及安装文件。",
          "[官网](https://deeix.com/) — 项目介绍和下载页。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Open WebUI 评测](/zh/local-llms/open-webui-review) — 使用广泛的自托管聊天界面。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 可提供本地模型的运行环境。",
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
    "heroImage": "/images/deeix-chat-review-hero-pt.webp",
    "title": "Análise do DEEIX Chat: espaço de trabalho de IA multiusuário autohospedado",
    "seoTitle": "Análise do DEEIX Chat: espaço de chat de IA autohospedado",
    "intro": "O DEEIX Chat é um espaço de chat com IA de código aberto e multiusuário que você executa no seu próprio computador ou servidor, como aplicativo de desktop ou com Docker. Ele encaminha o chat, as perguntas sobre arquivos e as ferramentas MCP aos provedores de modelos que você conectar. Esta análise cobre instalação, fontes de modelos, tratamento de dados e alternativas.",
    "metaDescription": "O DEEIX Chat é um espaço de IA multiusuário (Apache-2.0) para desktop ou Docker com MCP, chat com arquivos e SSO. Modelos dos seus provedores.",
    "twitterDescription": "Análise do DEEIX Chat: espaço de IA multiusuário autohospedado com MCP e chat com arquivos. Modelos locais não documentados. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas e equipes pequenas que querem um espaço de chat autohospedado com contas e controles de administração na frente de vários provedores de modelos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "análise deeix chat",
      "deeix chat",
      "deeix espaço de trabalho ia",
      "chat de ia autohospedado",
      "chat de ia multiusuário código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O DEEIX Chat é um espaço de chat com IA multiusuário sob Apache-2.0 que você hospeda por conta própria, mas a documentação descreve provedores de modelos hospedados e não ambientes de execução de modelos locais.** O aplicativo de desktop e as configurações Docker são gratuitos; cada provedor conectado cobra separadamente. Esta análise se baseia no repositório, na documentação e no site, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O DEEIX Chat executa modelos locais?",
        "answer": "A documentação não diz. Ela descreve a conexão com OpenAI, Anthropic, Google, xAI, OpenRouter ou um endpoint personalizado compatível com OpenAI; um servidor de modelos próprio poderia ser conectado, mas o PromptQuorum não testou isso.",
        "bullets": [
          "Software gratuito sob Apache-2.0: aplicativo de desktop para macOS, Windows e Linux, ou servidor Docker para uma equipe.",
          "Inclui ferramentas MCP, chat com arquivos, memória, contas com SSO, um console de administração e cobrança opcional.",
          "A plataforma roda no seu computador ou servidor; os prompts vão para o provedor de modelos que você conectar."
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
        "label": "Obter o DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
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
            "text": "O DEEIX Chat é um espaço de chat com IA de código aberto, com contas, controles de administração e ferramentas MCP, que você hospeda por conta própria."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o aplicativo de desktop ou sobe o stack Docker, conecta provedores de modelos na área de administração e conversa com eles em uma única interface."
          }
        ],
        "items": [
          "Duas formas de executar: um aplicativo de desktop com servidor local embutido, ou perfis do Docker Compose, de um único nó com SQLite até PostgreSQL e Redis.",
          "Roteamento de modelos: OpenAI, Anthropic, Google, xAI, OpenRouter e endpoints personalizados compatíveis com OpenAI, segundo o README.",
          "Recursos do espaço de trabalho: chat multimodal, envio de arquivos com OCR e recuperação, ferramentas MCP, memória, papéis e registros de auditoria.",
          "Operadores podem cobrar dos próprios usuários por meio de Stripe ou EPay.",
          "A versão 0.4.6 foi lançada em 22 de outubro de 2026; a última alteração de código na branch padrão foi em 17 de novembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o DEEIX Chat",
        "content": [
          "**Baixe o instalador de desktop na página de downloads do DEEIX ou use os arquivos Docker do repositório para hospedá-lo para uma equipe.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[deeix.com](https://deeix.com/)"
          },
          {
            "Item": "Página de download",
            "Link": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[DEEIX Chat no GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do DEEIX Chat](https://deeix.com/docs/deeix-chat)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "Nenhuma política de privacidade encontrada"
          }
        ],
        "note": "A versão 0.4.6 traz arquivos `.dmg` para macOS (Apple silicon e Intel), `.exe` e `.msi` para Windows, e `.AppImage` e `.deb` para Linux. A documentação do desktop avisa sobre prompts extras do sistema operacional em instaladores não assinados. \"Use on this computer\" inicia um servidor embutido em 127.0.0.1; \"Connect to a server\" usa um servidor DEEIX que você hospeda. Não foi encontrado um requisito mínimo fixo de hardware."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "DEEIX Chat": "0.4.6"
          },
          {
            "Atributo": "Última atualização",
            "DEEIX Chat": "17 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "DEEIX Chat": "Windows, macOS, Linux (desktop); servidor Docker"
          },
          {
            "Atributo": "Modelos locais",
            "DEEIX Chat": "Não documentado (endpoint personalizado compatível com OpenAI)"
          },
          {
            "Atributo": "Preço",
            "DEEIX Chat": "Grátis"
          },
          {
            "Atributo": "Empresa",
            "DEEIX Chat": "DEEIX (sem endereço ou país informados)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o DEEIX Chat faz",
        "content": [
          "**O DEEIX Chat é um espaço de chat com IA multiusuário que fica na frente dos provedores de modelos que você conectar.** Segundo o README, cobre chat multimodal, roteamento de modelos, envio de arquivos com OCR e recuperação, ferramentas MCP e memória.",
          "Para equipes, acrescenta contas locais com autenticação de dois fatores, SSO e OIDC, grupos de permissão, um console de administração com registros de auditoria e cobrança opcional via Stripe ou EPay. O repositório também lista serviços opcionais Tika, Tesseract e Docling para processar documentos."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Depois de instalar, abra a área de administração e adicione um provedor com tipo de compatibilidade, raiz do endpoint e chave de API; use o tipo Custom para um servidor compatível com OpenAI.**"
        ],
        "columns": [
          "Fonte de modelos",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Fonte de modelos": "Provedores hospedados",
            "O que as fontes dizem": "OpenAI, Anthropic, Google, xAI e OpenRouter aparecem como tipos de upstream"
          },
          {
            "Fonte de modelos": "Endpoint personalizado",
            "O que as fontes dizem": "Endpoint compatível com OpenAI com URL base configurável"
          },
          {
            "Fonte de modelos": "Ambiente de modelos local",
            "O que as fontes dizem": "Não descrito na documentação; um teste do repositório usa um endereço privado do Ollama como exemplo"
          },
          {
            "Fonte de modelos": "Modo local do desktop",
            "O que as fontes dizem": "Servidor e dados ficam no seu computador; os modelos continuam vindo dos provedores que você adicionar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Hospedar o DEEIX Chat por conta própria mantém os dados do espaço de trabalho sob seu controle, mas os prompts vão para o provedor de modelos que você conectar, e nenhuma política de privacidade foi encontrada.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A documentação do desktop diz que \"Use on this computer\" executa um servidor embutido em 127.0.0.1 com SQLite e arquivos na pasta de dados do app, e guarda os tokens de atualização no chaveiro do sistema operacional.",
          "Mensagens e arquivos vão para o provedor de modelos que você escolher; valem os termos desse provedor.",
          "A configuração do servidor no repositório usa por padrão uma consulta GeoIP pública (ipwho.is) para os endereços IP de clientes nos registros de auditoria; no modo local do desktop, o código a desativa. O PromptQuorum leu o código, mas não o executou.",
          "Segundo o código, a exportação OpenTelemetry só fica ativa quando um endpoint é configurado.",
          "O deeix.com não tem política de privacidade nem página de termos, e o repositório também não; o site mostra \"DEEIX\" sem endereço ou país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat e as alternativas",
        "content": [
          "Estes também são espaços de chat e gateways autohospedados."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "DEEIX Chat",
            "Escolha se": "Você quer contas, SSO e cobrança opcional em um só espaço",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Escolha se": "Você quer uma interface de chat autohospedada muito usada, com RAG embutido",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LibreChat](/pt/power-local-llm/librechat-review)",
            "Escolha se": "Você quer um chat multimodelo com recursos de equipe",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LobeChat](/pt/local-llms/lobechat-review)",
            "Escolha se": "Você quer um espaço de agentes com aplicativos de desktop",
            "Preço": "Plano gratuito"
          },
          {
            "Ferramenta": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Escolha se": "Você só precisa de um gateway que unifique as APIs dos provedores",
            "Preço": "Plano gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DEEIX Chat é gratuito?",
            "a": "O software é gratuito sob Apache-2.0. O uso de modelos é cobrado pelos provedores que você conectar, e operadores podem configurar Stripe ou EPay para cobrar dos próprios usuários."
          },
          {
            "q": "Posso usar sem servidor?",
            "a": "Sim, segundo a documentação do desktop: \"Use on this computer\" inicia um servidor embutido no seu computador, então não é preciso um servidor separado. \"Connect to a server\" liga o app a um servidor que você hospeda."
          },
          {
            "q": "Funciona com Ollama ou outros modelos locais?",
            "a": "A documentação não lista ambientes locais. A opção de endpoint personalizado compatível com OpenAI sugere que um servidor de modelos próprio poderia ser conectado, mas o PromptQuorum não tentou."
          },
          {
            "q": "Quais bancos de dados ele usa?",
            "a": "Segundo o README, o perfil Docker leve usa SQLite com cache em memória e o perfil padrão usa PostgreSQL e Redis externos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O DEEIX Chat serve para pessoas e equipes pequenas que querem um espaço autohospedado com contas, SSO, ferramentas MCP e cobrança opcional na frente de vários provedores de modelos.",
          "As ressalvas: modelos locais não são documentados, nenhuma política de privacidade foi encontrada, o servidor usa por padrão uma consulta GeoIP, a menos que seja configurado de outra forma, e o PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — recursos e perfis Docker.",
          "[Documentação do app de desktop](https://deeix.com/docs/deeix-chat/desktop-app) — modo local e modo servidor, instaladores.",
          "[Matriz de plataformas](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — plataformas compatíveis.",
          "[Versões](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — versão 0.4.6 e arquivos de instalação.",
          "[Site](https://deeix.com/) — descrição do projeto e página de downloads."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Open WebUI](/pt/local-llms/open-webui-review) — uma interface de chat autohospedada muito usada.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um ambiente que pode servir modelos locais.",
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
    "heroImage": "/images/deeix-chat-review-hero-ar.webp",
    "title": "مراجعة DEEIX Chat: مساحة عمل ذكاء اصطناعي متعددة المستخدمين تستضيفها بنفسك",
    "seoTitle": "مراجعة DEEIX Chat: دردشة ذكاء اصطناعي ذاتية الاستضافة",
    "intro": "DEEIX Chat مساحة دردشة بالذكاء الاصطناعي مفتوحة المصدر ومتعددة المستخدمين، تشغّلها على حاسوبك أو خادمك الخاص كتطبيق مكتبي أو عبر Docker. توجّه الدردشة وأسئلة الملفات وأدوات MCP إلى مزوّدي النماذج الذين تربطهم. تتناول هذه المراجعة التثبيت ومصادر النماذج ومعالجة البيانات والبدائل.",
    "metaDescription": "DEEIX Chat مساحة ذكاء اصطناعي متعددة المستخدمين بترخيص Apache-2.0 لسطح المكتب أو Docker، مع MCP ودردشة الملفات وSSO. النماذج من المزوّدين الذين تربطهم.",
    "twitterDescription": "مراجعة DEEIX Chat: مساحة ذكاء اصطناعي ذاتية الاستضافة مع MCP ودردشة الملفات. استخدام النماذج المحلية غير موثّق. راجعنا المصادر دون تجربة عملية.",
    "audience": "الأفراد والفرق الصغيرة التي تريد مساحة دردشة ذاتية الاستضافة بحسابات وأدوات إدارة أمام عدة مزوّدي نماذج.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "مراجعة deeix chat",
      "deeix chat",
      "مساحة عمل deeix",
      "دردشة ذكاء اصطناعي ذاتية الاستضافة",
      "دردشة ذكاء اصطناعي متعددة المستخدمين مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat مساحة دردشة بالذكاء الاصطناعي متعددة المستخدمين بترخيص Apache-2.0 تستضيفها بنفسك، لكن وثائقها تصف مزوّدي نماذج مستضافين لا بيئات تشغيل نماذج محلية.** التطبيق المكتبي وإعدادات Docker مجانية، ويحاسب كل مزوّد مرتبط على حدة. تستند هذه المراجعة إلى المستودع والوثائق والموقع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل DEEIX Chat نماذج محلية؟",
        "answer": "لا تذكر الوثائق ذلك. فهي تصف الربط مع OpenAI وAnthropic وGoogle وxAI وOpenRouter أو نقطة وصول مخصصة متوافقة مع OpenAI، فربما أمكن ربط خادم نماذج خاص بك، لكن PromptQuorum لم تجرّب ذلك.",
        "bullets": [
          "برنامج مجاني بترخيص Apache-2.0: تطبيق مكتبي لأنظمة macOS وWindows وLinux، أو خادم Docker لفريق.",
          "يضم أدوات MCP ودردشة الملفات والذاكرة وحسابات مع SSO ولوحة إدارة وفوترة اختيارية.",
          "تعمل المنصة على جهازك أو خادمك، وتذهب الأوامر النصية إلى مزوّد النماذج الذي تربطه."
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
        "label": "الحصول على DEEIX Chat",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat مساحة دردشة بالذكاء الاصطناعي مفتوحة المصدر بحسابات وأدوات إدارة وأدوات MCP، تستضيفها بنفسك."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق المكتبي أو تشغّل حزمة Docker، وتربط مزوّدي النماذج من لوحة الإدارة، ثم تتحدث معهم من واجهة واحدة."
          }
        ],
        "items": [
          "طريقتان للتشغيل: تطبيق مكتبي بخادم محلي مدمج، أو ملفات تعريف Docker Compose من عقدة واحدة بقاعدة SQLite إلى PostgreSQL وRedis.",
          "توجيه النماذج: OpenAI وAnthropic وGoogle وxAI وOpenRouter ونقاط وصول مخصصة متوافقة مع OpenAI، بحسب ملف README.",
          "ميزات مساحة العمل: دردشة متعددة الوسائط، ورفع الملفات مع OCR والاسترجاع، وأدوات MCP، والذاكرة، والأدوار، وسجلات التدقيق.",
          "يمكن للمشغّلين محاسبة مستخدميهم عبر Stripe أو EPay.",
          "صدر الإصدار 0.4.6 في 22 أكتوبر 2026، وكان آخر تغيير في الشيفرة على الفرع الافتراضي في 17 نوفمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على DEEIX Chat",
        "content": [
          "**نزّل المثبّت المكتبي من صفحة تنزيل DEEIX، أو استخدم ملفات Docker في المستودع لاستضافته لفريق.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[deeix.com](https://deeix.com/)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[DEEIX Chat على GitHub](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[وثائق DEEIX Chat](https://deeix.com/docs/deeix-chat)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "لم تُعثر على سياسة خصوصية"
          }
        ],
        "note": "يضم الإصدار 0.4.6 ملفات `.dmg` لنظام macOS (معالجات Apple وIntel)، و`.exe` و`.msi` لنظام Windows، و`.AppImage` و`.deb` لنظام Linux. تحذّر وثائق التطبيق المكتبي من رسائل إضافية من نظام التشغيل مع المثبّتات غير الموقّعة. يشغّل خيار \"Use on this computer\" خادماً مدمجاً على 127.0.0.1، ويستخدم \"Connect to a server\" خادم DEEIX الذي تستضيفه. لم يُعثر على حد أدنى ثابت للعتاد."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "DEEIX Chat": "0.4.6"
          },
          {
            "البند": "آخر تحديث",
            "DEEIX Chat": "17 نوفمبر 2026"
          },
          {
            "البند": "الرخصة",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "DEEIX Chat": "Windows وmacOS وLinux (مكتبي)؛ خادم Docker"
          },
          {
            "البند": "النماذج المحلية",
            "DEEIX Chat": "غير موثّق (نقطة وصول مخصصة متوافقة مع OpenAI)"
          },
          {
            "البند": "السعر",
            "DEEIX Chat": "مجاني"
          },
          {
            "البند": "الشركة",
            "DEEIX Chat": "DEEIX (لم يُعثر على عنوان أو بلد)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل DEEIX Chat",
        "content": [
          "**DEEIX Chat مساحة دردشة بالذكاء الاصطناعي متعددة المستخدمين تقف أمام مزوّدي النماذج الذين تربطهم.** بحسب README تغطي الدردشة متعددة الوسائط وتوجيه النماذج ورفع الملفات مع OCR والاسترجاع وأدوات MCP والذاكرة.",
          "وللفرق تضيف حسابات محلية بمصادقة ثنائية وSSO وOIDC ومجموعات صلاحيات ولوحة إدارة بسجلات تدقيق وفوترة اختيارية عبر Stripe أو EPay. ويذكر المستودع أيضاً خدمات اختيارية هي Tika وTesseract وDocling لمعالجة المستندات."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**بعد التثبيت افتح لوحة الإدارة وأضف مزوّداً بنوع التوافق وجذر نقطة الوصول ومفتاح API، واستخدم النوع Custom لخادم متوافق مع OpenAI.**"
        ],
        "columns": [
          "مصدر النموذج",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "مصدر النموذج": "مزوّدون مستضافون",
            "ما تقوله المصادر": "يُذكر OpenAI وAnthropic وGoogle وxAI وOpenRouter كأنواع للمصدر"
          },
          {
            "مصدر النموذج": "نقطة وصول مخصصة",
            "ما تقوله المصادر": "نقطة وصول متوافقة مع OpenAI وعنوان أساسي قابل للضبط"
          },
          {
            "مصدر النموذج": "بيئة تشغيل نماذج محلية",
            "ما تقوله المصادر": "غير موصوفة في الوثائق؛ يستخدم اختبار في المستودع عنوان Ollama خاصاً كمثال"
          },
          {
            "مصدر النموذج": "الوضع المحلي للتطبيق المكتبي",
            "ما تقوله المصادر": "يبقى الخادم والبيانات على حاسوبك؛ وتظل النماذج قادمة من المزوّدين الذين تضيفهم"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**استضافة DEEIX Chat بنفسك تُبقي بيانات مساحة العمل تحت سيطرتك، لكن الأوامر النصية تذهب إلى مزوّد النماذج الذي تربطه، ولم تُعثر على سياسة خصوصية.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول وثائق التطبيق المكتبي إن \"Use on this computer\" يشغّل خادماً مدمجاً على 127.0.0.1 مع SQLite وملفات في مجلد بيانات التطبيق، ويحفظ رموز التحديث في سلسلة مفاتيح نظام التشغيل.",
          "تذهب الرسائل والملفات إلى مزوّد النماذج الذي تختاره، وتسري شروط ذلك المزوّد.",
          "يستخدم إعداد الخادم في المستودع افتراضياً بحثاً عاماً عن الموقع الجغرافي (ipwho.is) لعناوين IP للعملاء في سجلات التدقيق، ويضبطه الكود على none في الوضع المحلي للتطبيق المكتبي. قرأت PromptQuorum الكود لكنها لم تشغّله.",
          "بحسب الكود، لا يعمل تصدير OpenTelemetry إلا عند ضبط نقطة وصول.",
          "ليس لدى deeix.com سياسة خصوصية ولا صفحة شروط، ولا يحتوي المستودع على أيٍّ منهما؛ ويعرض الموقع \"DEEIX\" دون عنوان أو بلد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat مقارنة بالبدائل",
        "content": [
          "هذه أيضاً مساحات دردشة وبوابات ذاتية الاستضافة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "DEEIX Chat",
            "اخترها إذا": "تريد حسابات وSSO وفوترة اختيارية في مساحة واحدة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "اخترها إذا": "تريد واجهة دردشة ذاتية الاستضافة واسعة الاستخدام مع RAG مدمج",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LibreChat](/ar/power-local-llm/librechat-review)",
            "اخترها إذا": "تريد دردشة متعددة النماذج بميزات للفرق",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LobeChat](/ar/local-llms/lobechat-review)",
            "اخترها إذا": "تريد مساحة وكلاء مع تطبيقات مكتبية",
            "السعر": "خطة مجانية"
          },
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "اخترها إذا": "تحتاج فقط بوابة توحّد واجهات المزوّدين",
            "السعر": "خطة مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل DEEIX Chat مجاني؟",
            "a": "البرنامج مجاني بترخيص Apache-2.0. تحاسب على استخدام النماذج الجهات التي تربطها، ويمكن للمشغّلين ضبط الفوترة عبر Stripe أو EPay لمحاسبة مستخدميهم."
          },
          {
            "q": "هل أستطيع استخدامه بدون خادم؟",
            "a": "نعم بحسب وثائق التطبيق المكتبي: \"Use on this computer\" يشغّل خادماً مدمجاً على جهازك فلا حاجة لخادم منفصل، و\"Connect to a server\" يربط التطبيق بخادم تستضيفه."
          },
          {
            "q": "هل يعمل مع Ollama أو نماذج محلية أخرى؟",
            "a": "لا تسرد الوثائق بيئات تشغيل محلية. يوحي خيار نقطة الوصول المخصصة المتوافقة مع OpenAI بإمكان ربط خادم نماذج خاص بك، لكن PromptQuorum لم تجرّب ذلك."
          },
          {
            "q": "ما قواعد البيانات التي يستخدمها؟",
            "a": "بحسب README يستخدم ملف Docker الخفيف قاعدة SQLite مع ذاكرة مؤقتة في الذاكرة العاملة، ويستخدم الملف الافتراضي PostgreSQL وRedis خارجيين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب DEEIX Chat الأفراد والفرق الصغيرة التي تريد مساحة ذاتية الاستضافة بحسابات وSSO وأدوات MCP وفوترة اختيارية أمام عدة مزوّدي نماذج.",
          "التحفظات: النماذج المحلية غير موثّقة، ولم تُعثر على سياسة خصوصية، ويستخدم الخادم افتراضياً بحث GeoIP ما لم يُضبط بخلاف ذلك، ولم تجرّبه PromptQuorum عملياً."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — الميزات وملفات Docker.",
          "[وثائق التطبيق المكتبي](https://deeix.com/docs/deeix-chat/desktop-app) — الوضع المحلي ووضع الخادم والمثبّتات.",
          "[جدول المنصات](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — المنصات المدعومة.",
          "[الإصدارات](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — الإصدار 0.4.6 وملفات التثبيت.",
          "[الموقع](https://deeix.com/) — وصف المشروع وصفحة التنزيل."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة دردشة ذاتية الاستضافة واسعة الاستخدام.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكنها تقديم نماذج محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/deeix-chat-review-hero-ko.webp",
    "title": "DEEIX Chat 리뷰: 직접 호스팅하는 다중 사용자 AI 워크스페이스",
    "seoTitle": "DEEIX Chat 리뷰: 자체 호스팅 AI 채팅",
    "intro": "DEEIX Chat은 내 컴퓨터나 서버에서 직접 운영하는 오픈소스 다중 사용자 AI 채팅 워크스페이스로, 데스크톱 앱이나 Docker로 사용합니다. 채팅, 파일 질문, MCP 도구를 연결한 모델 제공업체로 보냅니다. 이 리뷰는 설치, 모델 출처, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "DEEIX Chat은 Apache-2.0 다중 사용자 AI 워크스페이스로 데스크톱·Docker를 지원하며 MCP, 파일 채팅, SSO를 갖췄습니다. 모델은 연결한 제공업체에서 가져옵니다.",
    "twitterDescription": "DEEIX Chat 리뷰: MCP와 파일 채팅을 갖춘 자체 호스팅 다중 사용자 AI 워크스페이스. 로컬 모델 사용은 문서에 없습니다. 자료만 확인했고 직접 테스트하지 않았습니다.",
    "audience": "여러 모델 제공업체 앞에 계정과 관리 기능을 갖춘 자체 호스팅 채팅 워크스페이스를 두고 싶은 개인과 소규모 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deeix chat review",
    "targetKeywords": [
      "deeix chat 리뷰",
      "deeix chat",
      "deeix ai 워크스페이스",
      "자체 호스팅 ai 채팅",
      "오픈소스 다중 사용자 ai 채팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DEEIX Chat은 직접 호스팅하는 Apache-2.0 다중 사용자 AI 채팅 워크스페이스이지만, 문서가 설명하는 것은 로컬 모델 실행 환경이 아니라 호스팅형 모델 제공업체입니다.** 데스크톱 앱과 Docker 구성은 무료이고, 연결한 제공업체는 각각 따로 요금을 청구합니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "DEEIX Chat은 로컬 모델을 실행하나요?",
        "answer": "문서에는 나와 있지 않습니다. OpenAI, Anthropic, Google, xAI, OpenRouter 또는 OpenAI 호환 사용자 지정 엔드포인트 연결만 설명하므로 직접 운영하는 모델 서버를 연결할 수는 있어 보이지만, PromptQuorum은 시험하지 않았습니다.",
        "bullets": [
          "무료 Apache-2.0 소프트웨어: macOS·Windows·Linux 데스크톱 앱 또는 팀용 Docker 서버.",
          "MCP 도구, 파일 채팅, 메모리, SSO 계정, 관리 콘솔, 선택형 과금을 포함합니다.",
          "플랫폼은 내 컴퓨터나 서버에서 실행되고, 프롬프트는 연결한 모델 제공업체로 전송됩니다."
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
        "label": "DEEIX Chat 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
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
            "text": "DEEIX Chat은 계정, 관리 기능, MCP 도구를 갖춘 오픈소스 AI 채팅 워크스페이스로, 직접 호스팅합니다."
          },
          {
            "type": "plain-terms",
            "text": "데스크톱 앱을 설치하거나 Docker 스택을 실행하고, 관리 화면에서 모델 제공업체를 연결한 뒤 하나의 화면에서 사용합니다."
          }
        ],
        "items": [
          "실행 방식은 두 가지: 로컬 서버를 내장한 데스크톱 앱, 또는 SQLite 단일 노드부터 PostgreSQL·Redis까지 이어지는 Docker Compose 프로필.",
          "모델 라우팅: README에 따르면 OpenAI, Anthropic, Google, xAI, OpenRouter, OpenAI 호환 사용자 지정 엔드포인트.",
          "워크스페이스 기능: 멀티모달 채팅, OCR과 검색을 지원하는 파일 업로드, MCP 도구, 메모리, 역할, 감사 기록.",
          "운영자는 Stripe나 EPay 과금으로 자신의 사용자에게 요금을 청구할 수 있습니다.",
          "버전 0.4.6은 2026년 10월 22일에 출시되었고, 기본 브랜치의 마지막 코드 변경은 2026년 11월 17일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DEEIX Chat 받기",
        "content": [
          "**DEEIX 다운로드 페이지에서 데스크톱 설치 파일을 받거나, 팀용으로 호스팅하려면 저장소의 Docker 파일을 사용합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[deeix.com](https://deeix.com/)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[deeix.com/download](https://deeix.com/download)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 DEEIX Chat](https://github.com/DEEIX-AI/DEEIX-Chat)"
          },
          {
            "항목": "문서",
            "링크": "[DEEIX Chat 문서](https://deeix.com/docs/deeix-chat)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "개인정보 처리방침을 찾지 못함"
          }
        ],
        "note": "릴리스 0.4.6에는 macOS(Apple 실리콘과 Intel)용 `.dmg`, Windows용 `.exe`와 `.msi`, Linux용 `.AppImage`와 `.deb` 파일이 있습니다. 데스크톱 문서는 서명되지 않은 설치 파일에서 운영체제의 추가 안내가 나타난다고 알립니다. \"Use on this computer\"는 127.0.0.1에서 내장 서버를 시작하고, \"Connect to a server\"는 직접 호스팅한 DEEIX 서버를 사용합니다. 고정된 최소 하드웨어 사양은 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "DEEIX Chat"
        ],
        "rows": [
          {
            "항목": "버전",
            "DEEIX Chat": "0.4.6"
          },
          {
            "항목": "최근 업데이트",
            "DEEIX Chat": "2026년 11월 17일"
          },
          {
            "항목": "라이선스",
            "DEEIX Chat": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "DEEIX Chat": "Windows, macOS, Linux(데스크톱), Docker 서버"
          },
          {
            "항목": "로컬 모델",
            "DEEIX Chat": "문서에 없음(OpenAI 호환 사용자 지정 엔드포인트)"
          },
          {
            "항목": "가격",
            "DEEIX Chat": "무료"
          },
          {
            "항목": "회사",
            "DEEIX Chat": "DEEIX(주소·국가 정보 없음)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "DEEIX Chat가 하는 일",
        "content": [
          "**DEEIX Chat은 연결한 모델 제공업체 앞에 놓이는 다중 사용자 AI 채팅 워크스페이스입니다.** README에 따르면 멀티모달 채팅, 모델 라우팅, OCR과 검색을 지원하는 파일 업로드, MCP 도구, 메모리를 다룹니다.",
          "팀용으로는 2단계 인증·SSO·OIDC를 갖춘 로컬 계정, 권한 그룹, 감사 기록이 있는 관리 콘솔, Stripe나 EPay를 통한 선택형 과금이 추가됩니다. 저장소에는 문서 처리용 선택 서비스로 Tika, Tesseract, Docling도 나열되어 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**설치 후 관리 화면을 열어 호환 유형, 엔드포인트 루트, API 키로 제공업체를 추가합니다. OpenAI 호환 서버에는 Custom 유형을 사용합니다.**"
        ],
        "columns": [
          "모델 출처",
          "자료의 설명"
        ],
        "rows": [
          {
            "모델 출처": "호스팅형 제공업체",
            "자료의 설명": "OpenAI, Anthropic, Google, xAI, OpenRouter가 업스트림 유형으로 나열됨"
          },
          {
            "모델 출처": "사용자 지정 엔드포인트",
            "자료의 설명": "기본 URL을 설정할 수 있는 OpenAI 호환 엔드포인트"
          },
          {
            "모델 출처": "로컬 모델 실행 환경",
            "자료의 설명": "문서에 설명 없음. 저장소 테스트는 예시로 사설망 Ollama 주소를 사용"
          },
          {
            "모델 출처": "데스크톱 로컬 모드",
            "자료의 설명": "서버와 데이터는 내 컴퓨터에 남고, 모델은 추가한 제공업체에서 가져옴"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**DEEIX Chat을 직접 호스팅하면 워크스페이스 데이터를 내가 관리할 수 있지만, 프롬프트는 연결한 모델 제공업체로 전송되며 개인정보 처리방침은 찾지 못했습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "데스크톱 문서에 따르면 \"Use on this computer\"는 127.0.0.1에서 내장 서버를 실행하며, SQLite와 파일을 앱 데이터 폴더에 두고 갱신 토큰은 운영체제 키체인에 보관합니다.",
          "메시지와 파일은 선택한 모델 제공업체로 전송되며, 해당 제공업체의 약관이 적용됩니다.",
          "저장소의 서버 설정은 감사 기록의 클라이언트 IP 주소에 대해 기본적으로 공개 GeoIP 조회(ipwho.is)를 사용하며, 데스크톱 로컬 모드에서는 코드가 이를 none으로 설정합니다. PromptQuorum은 코드를 읽었지만 실행하지는 않았습니다.",
          "코드에 따르면 OpenTelemetry 내보내기는 엔드포인트를 설정한 경우에만 작동합니다.",
          "deeix.com과 저장소 모두 개인정보 처리방침이나 약관 페이지가 없으며, 웹사이트에는 주소나 국가 없이 \"DEEIX\"만 표시됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DEEIX Chat와 대안 비교",
        "content": [
          "아래 도구도 직접 호스팅하는 채팅 워크스페이스나 게이트웨이입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "DEEIX Chat",
            "이럴 때 선택": "계정, SSO, 선택형 과금을 하나의 워크스페이스에서 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "이럴 때 선택": "RAG를 내장한 널리 쓰이는 자체 호스팅 채팅 UI를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[LibreChat](/ko/power-local-llm/librechat-review)",
            "이럴 때 선택": "팀 기능이 있는 멀티모델 채팅을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[LobeChat](/ko/local-llms/lobechat-review)",
            "이럴 때 선택": "데스크톱 앱이 있는 에이전트 워크스페이스를 원할 때",
            "가격": "무료 요금제 있음"
          },
          {
            "도구": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "이럴 때 선택": "제공업체 API를 통합하는 게이트웨이만 필요할 때",
            "가격": "무료 요금제 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DEEIX Chat은 무료인가요?",
            "a": "소프트웨어는 Apache-2.0으로 무료입니다. 모델 사용료는 연결한 제공업체가 청구하며, 운영자는 Stripe나 EPay 과금을 설정해 자신의 사용자에게 요금을 청구할 수 있습니다."
          },
          {
            "q": "서버 없이 쓸 수 있나요?",
            "a": "네. 데스크톱 문서에 따르면 \"Use on this computer\"가 내 컴퓨터에서 내장 서버를 시작하므로 별도의 서버가 필요 없습니다. \"Connect to a server\"는 앱을 직접 호스팅한 서버에 연결합니다."
          },
          {
            "q": "Ollama 같은 로컬 모델과 함께 쓸 수 있나요?",
            "a": "문서에는 로컬 실행 환경이 나와 있지 않습니다. OpenAI 호환 사용자 지정 엔드포인트가 있어 직접 운영하는 모델 서버를 연결할 수는 있어 보이지만, PromptQuorum은 시험하지 않았습니다."
          },
          {
            "q": "어떤 데이터베이스를 쓰나요?",
            "a": "README에 따르면 경량 Docker 프로필은 SQLite와 메모리 캐시를, 기본 프로필은 외부 PostgreSQL과 Redis를 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "DEEIX Chat은 여러 모델 제공업체 앞에 계정, SSO, MCP 도구, 선택형 과금을 갖춘 자체 호스팅 워크스페이스를 두고 싶은 개인과 소규모 팀에 맞습니다.",
          "유의점: 로컬 모델 사용은 문서에 없고, 개인정보 처리방침을 찾지 못했으며, 따로 설정하지 않으면 서버가 기본적으로 GeoIP 조회를 사용하고, PromptQuorum은 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/DEEIX-AI/DEEIX-Chat#readme) — 기능과 Docker 프로필.",
          "[데스크톱 앱 문서](https://deeix.com/docs/deeix-chat/desktop-app) — 로컬 모드와 서버 모드, 설치 파일.",
          "[플랫폼 지원표](https://github.com/DEEIX-AI/DEEIX-Chat/blob/dev/docs/platform-matrix.md) — 지원 플랫폼.",
          "[릴리스](https://github.com/DEEIX-AI/DEEIX-Chat/releases) — 버전 0.4.6과 설치 파일.",
          "[웹사이트](https://deeix.com/) — 프로젝트 설명과 다운로드 페이지."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review) — 널리 쓰이는 자체 호스팅 채팅 UI.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 모델을 제공할 수 있는 실행 환경.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
