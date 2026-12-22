// 5ire Review: free desktop AI assistant and MCP client with a local knowledge base, cloud providers and Ollama
// Slug: 5ire-review
// Facts read 2026-12-22 from github.com/nanbingxyz/5ire (README, LICENSE, INSTALLATION.md, releases 0.15.2-0.15.4, API, commits), 5ire.app (home, privacy-policy, terms-of-service). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-10; latest tagged release 0.15.4 is from 2026-03-18, stated in the text). HQ flag unset (privacy policy and terms name no company address or country).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-en.webp",
    "title": "5ire Review: Desktop AI Assistant and MCP Client With a Local Knowledge Base",
    "seoTitle": "5ire Review: Desktop MCP Client, Free, Modified Apache 2.0",
    "intro": "5ire is a free desktop AI assistant and MCP client for macOS, Windows and Linux. It connects to cloud providers and Ollama, runs tools through MCP servers and keeps a local knowledge base. This review covers the licence, local features and privacy statements.",
    "metaDescription": "5ire is a free desktop AI assistant and MCP client for macOS, Windows and Linux, with Ollama support and a local bge-m3 knowledge base. Modified Apache 2.0. Sources checked.",
    "twitterDescription": "5ire review: free desktop MCP client with a local knowledge base and Ollama support. Sources checked, not hands-on tested.",
    "audience": "People who want a free desktop chat client that can run MCP tools and search their own documents, and who want to read the licence and privacy terms before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "5ire review",
      "5ire mcp client",
      "desktop ai assistant mcp",
      "5ire ollama",
      "5ire knowledge base"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire is a free desktop AI assistant and MCP client for macOS, Windows and Linux with a local knowledge base.** It works with cloud providers and Ollama, and its licence is a modified Apache 2.0 with additional terms for commercial use. This review is based on the repository, the website and the privacy policy, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does 5ire keep my chats on my own computer?",
        "answer": "According to its privacy policy, yes: API keys, chat histories, prompts, bookmarks, knowledge bases and usage statistics stay on the device. Message content still goes to whichever provider you connect, and the policy names Axiom and Sentry for anonymous error and usage reports, with an opt-out.",
        "bullets": [
          "Free; modified Apache 2.0 with additional terms for commercial use.",
          "macOS, Windows and Linux; tools need Python, Node.js and uv.",
          "Latest release read: 0.15.4, published on 18 March 2026; last commit on 10 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get 5ire",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-5ire"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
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
            "text": "5ire is a free, source-available desktop AI assistant and MCP client with a local knowledge base and Ollama support."
          },
          {
            "type": "plain-terms",
            "text": "You add a provider or Ollama, chat, and optionally attach MCP servers so the model can call tools such as file access. Documents you add to the knowledge base are embedded with a local model and stored on your machine."
          }
        ],
        "items": [
          "Licence: Apache 2.0 with additional conditions; a commercial licence is needed for some uses, such as serving more than 10 users with a modified version.",
          "Providers: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama and others.",
          "Local knowledge base: bge-m3 embeddings; docx, xlsx, pptx, pdf, txt and csv files.",
          "Privacy policy: data stays on the device, with anonymous error and usage reports through Axiom and Sentry.",
          "Latest release read: 0.15.4 (18 March 2026); the repository has newer commits, the last on 10 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get 5ire",
        "content": [
          "**Download 5ire from the website or the GitHub release page.** The 0.15.4 release lists macOS disk images for Apple Silicon and Intel, a Windows installer and a Linux AppImage."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[5ire.app](https://5ire.app)"
          },
          {
            "Item": "Downloads",
            "Link": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Item": "Licence file",
            "Link": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "Using MCP tools requires Python, Node.js and uv to be installed first; the installation guide explains each step."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "5ire"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "5ire": "0.15.4"
          },
          {
            "Attribute": "Released",
            "5ire": "18 March 2026"
          },
          {
            "Attribute": "Last commit on main",
            "5ire": "10 December 2026"
          },
          {
            "Attribute": "Licence",
            "5ire": "Apache 2.0, modified"
          },
          {
            "Attribute": "Platform",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "Attribute": "Price",
            "5ire": "Free; donations optional"
          },
          {
            "Attribute": "Built with",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "What 5ire Does",
        "content": [
          "**5ire combines a multi-provider chat client with MCP tool support and a local knowledge base.** The README describes it as a cross-platform desktop AI assistant and MCP client.",
          "Other features listed are usage analytics for API spending, a prompts library with variables, conversation bookmarks and keyword search across all chats.",
          "The project also runs a community directory of MCP servers, MCPSvr, and a one-click server installation guide for websites."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**5ire can run part of its work locally, but most chat models come from the provider you connect.** The pages read describe the following local and cloud pieces."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Chat models",
            "What the project says": "Cloud providers or Ollama",
            "Limit": "Ollama setup not documented on pages read"
          },
          {
            "Item": "Knowledge base",
            "What the project says": "bge-m3 embeddings, vectors stored locally",
            "Limit": "Listed file types only"
          },
          {
            "Item": "MCP tools",
            "What the project says": "Run through MCP servers you add",
            "Limit": "Needs Python, Node.js, uv"
          },
          {
            "Item": "Licence",
            "What the project says": "Apache 2.0 with additional terms",
            "Limit": "Commercial licence for some uses"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy says data stays on your device, and it names two services for anonymous reports.** PromptQuorum read the policy and the terms on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The policy says API keys, chat histories, prompt libraries, bookmarks, knowledge bases and usage statistics are kept on the device.",
          "It names Axiom and Sentry for anonymised error reports and minimal operating metrics, and says users can opt out by blocking those requests.",
          "Backups run only when started, and settings are encrypted before upload, according to the policy.",
          "Registering an account stores an email address and a hashed password on cloud servers, according to the policy.",
          "Neither the policy nor the terms name a company address or country, so no HQ country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire vs. Alternatives",
        "content": [
          "These desktop chat clients are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "5ire",
            "Pick it when": "You want a free MCP client with a local knowledge base",
            "Price": "Free; modified Apache 2.0"
          },
          {
            "Tool": "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want a desktop chat client with MCP support and open licence",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want document chat with built-in workspaces",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want a client that can also run models itself",
            "Price": "Free; Apache 2.0 variant"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is 5ire free?",
            "a": "Yes. The website and README describe it as free, and donations are optional. Cloud providers bill separately when you use your own API key."
          },
          {
            "q": "What licence does 5ire use?",
            "a": "A modified version of Apache 2.0. The Community Edition is free to use, modify and distribute under conditions, and a commercial licence is required for some uses, such as distributing modified code to enterprise clients with more than 10 users."
          },
          {
            "q": "Does 5ire support Ollama?",
            "a": "Yes, the website lists Ollama among its providers and recent commits touch Ollama tool-call handling. PromptQuorum did not find a setup guide, so check the documentation."
          },
          {
            "q": "Is the knowledge base local?",
            "a": "The README says 5ire uses bge-m3 as a local embedding model and stores document vectors locally. Chat answers still come from the model provider you select."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "5ire suits people who want a free desktop client with MCP tools and a local knowledge base, and who accept licence terms that restrict some commercial use.",
          "The reservations: the licence is not a standard open-source licence, the latest tagged release dates from March 2026, no HQ country is stated, and PromptQuorum did not test the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README and licence files.",
          "[Releases](https://github.com/nanbingxyz/5ire/releases) — Release history and assets.",
          "[Website](https://5ire.app) — Features, platforms and providers.",
          "[Privacy policy](https://5ire.app/privacy-policy) — Data handling statements.",
          "[Terms](https://5ire.app/terms-of-service) — Terms of use.",
          "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Installation steps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Chat & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps and assistants side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-de.webp",
    "title": "5ire Test: Desktop-KI-Assistent und MCP-Client mit lokaler Wissensbasis",
    "seoTitle": "5ire Test: Desktop-MCP-Client, gratis, modifizierte Apache 2.0",
    "intro": "5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client für macOS, Windows und Linux. Er verbindet sich mit Cloud-Anbietern und Ollama, führt Werkzeuge über MCP-Server aus und führt eine lokale Wissensbasis. Der Test behandelt Lizenz, lokale Funktionen und Datenschutzaussagen.",
    "metaDescription": "5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client für macOS, Windows und Linux mit Ollama-Unterstützung und lokaler bge-m3-Wissensbasis. Modifizierte Apache 2.0. Quellen geprüft.",
    "twitterDescription": "5ire im Test: kostenloser Desktop-MCP-Client mit lokaler Wissensbasis und Ollama-Unterstützung. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die einen kostenlosen Desktop-Chat-Client mit MCP-Werkzeugen und Suche in eigenen Dokumenten wollen und vor der Installation Lizenz und Datenschutzbedingungen lesen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "5ire test",
      "5ire mcp client",
      "desktop ki assistent mcp",
      "5ire ollama",
      "5ire wissensbasis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client für macOS, Windows und Linux mit lokaler Wissensbasis.** Er arbeitet mit Cloud-Anbietern und Ollama, und seine Lizenz ist eine modifizierte Apache 2.0 mit Zusatzbedingungen für die kommerzielle Nutzung. Der Test beruht auf Repository, Website und Datenschutzerklärung, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Chats bei 5ire auf meinem eigenen Rechner?",
        "answer": "Laut Datenschutzerklärung ja: API-Schlüssel, Chatverläufe, Prompts, Lesezeichen, Wissensbasen und Nutzungsstatistiken bleiben auf dem Gerät. Nachrichteninhalte gehen trotzdem an den Anbieter, den Sie verbinden, und die Erklärung nennt Axiom und Sentry für anonyme Fehler- und Nutzungsberichte, mit Abmeldemöglichkeit.",
        "bullets": [
          "Kostenlos; modifizierte Apache 2.0 mit Zusatzbedingungen für kommerzielle Nutzung.",
          "macOS, Windows und Linux; Werkzeuge brauchen Python, Node.js und uv.",
          "Gelesene aktuelle Version: 0.15.4, veröffentlicht am 18. März 2026; letzter Commit am 10. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "5ire holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-5ire"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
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
            "text": "5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client mit einsehbarem Quellcode, lokaler Wissensbasis und Ollama-Unterstützung."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Anbieter oder Ollama hinzu, chatten und binden auf Wunsch MCP-Server an, damit das Modell Werkzeuge wie Dateizugriff aufrufen kann. Dokumente der Wissensbasis werden mit einem lokalen Modell eingebettet und auf Ihrem Rechner gespeichert."
          }
        ],
        "items": [
          "Lizenz: Apache 2.0 mit Zusatzbedingungen; für manche Nutzungen ist eine kommerzielle Lizenz nötig, etwa beim Betrieb einer modifizierten Version für mehr als 10 Nutzer.",
          "Anbieter: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama und weitere.",
          "Lokale Wissensbasis: bge-m3-Embeddings; Dateien in docx, xlsx, pptx, pdf, txt und csv.",
          "Datenschutzerklärung: Daten bleiben auf dem Gerät, mit anonymen Fehler- und Nutzungsberichten über Axiom und Sentry.",
          "Gelesene aktuelle Version: 0.15.4 (18. März 2026); das Repository hat neuere Commits, der letzte vom 10. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "5ire bekommen",
        "content": [
          "**Laden Sie 5ire von der Website oder der GitHub-Release-Seite herunter.** Das Release 0.15.4 enthält macOS-Images für Apple Silicon und Intel, einen Windows-Installer und ein Linux-AppImage."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[5ire.app](https://5ire.app)"
          },
          {
            "Angebot": "Downloads",
            "Link": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Angebot": "Lizenzdatei",
            "Link": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "Für MCP-Werkzeuge müssen vorab Python, Node.js und uv installiert sein; die Installationsanleitung erklärt jeden Schritt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "5ire"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "5ire": "0.15.4"
          },
          {
            "Merkmal": "Veröffentlicht",
            "5ire": "18. März 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "5ire": "10. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "5ire": "Apache 2.0, modifiziert"
          },
          {
            "Merkmal": "Plattform",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "Merkmal": "Preis",
            "5ire": "Gratis; Spenden optional"
          },
          {
            "Merkmal": "Gebaut mit",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "Was 5ire kann",
        "content": [
          "**5ire verbindet einen Chat-Client für mehrere Anbieter mit MCP-Werkzeugen und einer lokalen Wissensbasis.** Die README beschreibt es als plattformübergreifenden Desktop-KI-Assistenten und MCP-Client.",
          "Weitere genannte Funktionen sind eine Nutzungsstatistik für API-Kosten, eine Prompt-Bibliothek mit Variablen, Lesezeichen für Unterhaltungen und eine Stichwortsuche über alle Chats.",
          "Das Projekt betreibt außerdem ein Community-Verzeichnis für MCP-Server, MCPSvr, und eine Anleitung zur Ein-Klick-Installation von Servern für Websites."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**5ire kann einen Teil der Arbeit lokal erledigen, doch die meisten Chat-Modelle stammen vom verbundenen Anbieter.** Die gelesenen Seiten beschreiben die folgenden lokalen und Cloud-Bausteine."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Chat-Modelle",
            "Laut Projekt": "Cloud-Anbieter oder Ollama",
            "Grenze": "Ollama-Einrichtung auf gelesenen Seiten nicht dokumentiert"
          },
          {
            "Punkt": "Wissensbasis",
            "Laut Projekt": "bge-m3-Embeddings, Vektoren lokal gespeichert",
            "Grenze": "Nur gelistete Dateitypen"
          },
          {
            "Punkt": "MCP-Werkzeuge",
            "Laut Projekt": "Laufen über MCP-Server, die Sie hinzufügen",
            "Grenze": "Braucht Python, Node.js, uv"
          },
          {
            "Punkt": "Lizenz",
            "Laut Projekt": "Apache 2.0 mit Zusatzbedingungen",
            "Grenze": "Kommerzielle Lizenz für manche Nutzungen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung sagt, dass Daten auf Ihrem Gerät bleiben, und nennt zwei Dienste für anonyme Berichte.** PromptQuorum hat Erklärung und Bedingungen am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Laut Erklärung liegen API-Schlüssel, Chatverläufe, Prompt-Bibliotheken, Lesezeichen, Wissensbasen und Nutzungsstatistiken auf dem Gerät.",
          "Sie nennt Axiom und Sentry für anonymisierte Fehlerberichte und minimale Betriebsmetriken und sagt, Nutzer könnten widersprechen, indem sie diese Anfragen blockieren.",
          "Backups laufen laut Erklärung nur auf Anstoß, und Einstellungen werden vor dem Hochladen verschlüsselt.",
          "Bei der Registrierung eines Kontos werden laut Erklärung E-Mail-Adresse und ein Passwort-Hash auf Cloud-Servern gespeichert.",
          "Weder Erklärung noch Bedingungen nennen Firmenadresse oder Land, daher wird kein Herkunftsland des Anbieters angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire im Vergleich",
        "content": [
          "Diese Desktop-Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "5ire",
            "Wählen, wenn": "Sie wollen einen kostenlosen MCP-Client mit lokaler Wissensbasis",
            "Preis": "Gratis; modifizierte Apache 2.0"
          },
          {
            "Tool": "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Chat-Client mit MCP-Unterstützung und offener Lizenz",
            "Preis": "Gratis; Apache-2.0"
          },
          {
            "Tool": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Wählen, wenn": "Sie wollen Dokumenten-Chat mit eingebauten Workspaces",
            "Preis": "Gratis; MIT"
          },
          {
            "Tool": "[Jan](/de/power-local-llm/jan-review)",
            "Wählen, wenn": "Sie wollen einen Client, der Modelle auch selbst ausführt",
            "Preis": "Gratis; Apache-2.0-Variante"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist 5ire kostenlos?",
            "a": "Ja. Website und README nennen es kostenlos, Spenden sind optional. Cloud-Anbieter rechnen separat ab, wenn Sie einen eigenen API-Schlüssel nutzen."
          },
          {
            "q": "Welche Lizenz hat 5ire?",
            "a": "Eine modifizierte Version der Apache 2.0. Die Community Edition darf unter Bedingungen kostenlos genutzt, verändert und verteilt werden; für manche Nutzungen ist eine kommerzielle Lizenz nötig, etwa bei der Verteilung veränderten Codes an Unternehmenskunden mit mehr als 10 Nutzern."
          },
          {
            "q": "Unterstützt 5ire Ollama?",
            "a": "Ja, die Website nennt Ollama unter den Anbietern, und aktuelle Commits betreffen die Verarbeitung von Tool-Aufrufen bei Ollama. PromptQuorum fand keine Einrichtungsanleitung, prüfen Sie daher die Dokumentation."
          },
          {
            "q": "Ist die Wissensbasis lokal?",
            "a": "Laut README nutzt 5ire bge-m3 als lokales Embedding-Modell und speichert Dokumentvektoren lokal. Chat-Antworten kommen weiterhin vom gewählten Modellanbieter."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "5ire eignet sich für Menschen, die einen kostenlosen Desktop-Client mit MCP-Werkzeugen und lokaler Wissensbasis wollen und Lizenzbedingungen akzeptieren, die manche kommerzielle Nutzung einschränken.",
          "Die Vorbehalte: Die Lizenz ist keine Standard-Open-Source-Lizenz, das letzte getaggte Release stammt vom März 2026, ein Herkunftsland wird nicht genannt, und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README und Lizenzdateien.",
          "[Releases](https://github.com/nanbingxyz/5ire/releases) — Release-Verlauf und Dateien.",
          "[Website](https://5ire.app) — Funktionen, Plattformen und Anbieter.",
          "[Datenschutzerklärung](https://5ire.app/privacy-policy) — Aussagen zur Datenverarbeitung.",
          "[Nutzungsbedingungen](https://5ire.app/terms-of-service) — Nutzungsbedingungen.",
          "[Installationsanleitung](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Installationsschritte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Chat-Apps und Assistenten für lokale KI im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-es.webp",
    "title": "Reseña de 5ire: asistente de IA de escritorio y cliente MCP con base de conocimiento local",
    "seoTitle": "Reseña de 5ire: cliente MCP de escritorio, gratis, Apache 2.0 modificada",
    "intro": "5ire es un asistente de IA de escritorio y cliente MCP gratuito para macOS, Windows y Linux. Se conecta a proveedores en la nube y a Ollama, ejecuta herramientas mediante servidores MCP y mantiene una base de conocimiento local. Esta reseña cubre la licencia, las funciones locales y las declaraciones de privacidad.",
    "metaDescription": "5ire es un asistente de IA de escritorio y cliente MCP gratuito para macOS, Windows y Linux, con soporte de Ollama y base de conocimiento local bge-m3. Apache 2.0 modificada. Fuentes comprobadas.",
    "twitterDescription": "Reseña de 5ire: cliente MCP de escritorio gratuito con base de conocimiento local y soporte de Ollama. Fuentes comprobadas, sin prueba práctica.",
    "audience": "Personas que quieren un cliente de chat de escritorio gratuito que ejecute herramientas MCP y busque en sus propios documentos, y que quieren leer la licencia y las condiciones de privacidad antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "reseña 5ire",
      "5ire cliente mcp",
      "asistente de ia de escritorio mcp",
      "5ire ollama",
      "5ire base de conocimiento"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire es un asistente de IA de escritorio y cliente MCP gratuito para macOS, Windows y Linux con base de conocimiento local.** Funciona con proveedores en la nube y Ollama, y su licencia es una Apache 2.0 modificada con condiciones adicionales para el uso comercial. Esta reseña se basa en el repositorio, el sitio web y la política de privacidad, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿5ire guarda mis chats en mi propio ordenador?",
        "answer": "Según su política de privacidad, sí: las claves de API, los historiales de chat, los prompts, los marcadores, las bases de conocimiento y las estadísticas de uso se quedan en el dispositivo. El contenido de los mensajes sigue yendo al proveedor que conectes, y la política nombra a Axiom y Sentry para informes anónimos de errores y uso, con opción de rechazo.",
        "bullets": [
          "Gratis; Apache 2.0 modificada con condiciones adicionales para uso comercial.",
          "macOS, Windows y Linux; las herramientas necesitan Python, Node.js y uv.",
          "Última versión leída: 0.15.4, publicada el 18 de marzo de 2026; último commit el 10 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener 5ire",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-5ire"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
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
            "text": "5ire es un asistente de IA de escritorio y cliente MCP gratuito, con código disponible, base de conocimiento local y soporte de Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Añades un proveedor o Ollama, chateas y, si quieres, conectas servidores MCP para que el modelo llame a herramientas como el acceso a archivos. Los documentos de la base de conocimiento se vectorizan con un modelo local y se guardan en tu equipo."
          }
        ],
        "items": [
          "Licencia: Apache 2.0 con condiciones adicionales; algunos usos requieren una licencia comercial, como servir a más de 10 usuarios con una versión modificada.",
          "Proveedores: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama y otros.",
          "Base de conocimiento local: embeddings bge-m3; archivos docx, xlsx, pptx, pdf, txt y csv.",
          "Política de privacidad: los datos se quedan en el dispositivo, con informes anónimos de errores y uso mediante Axiom y Sentry.",
          "Última versión leída: 0.15.4 (18 de marzo de 2026); el repositorio tiene commits más recientes, el último del 10 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir 5ire",
        "content": [
          "**Descarga 5ire desde el sitio web o la página de versiones de GitHub.** La versión 0.15.4 incluye imágenes de disco de macOS para Apple Silicon e Intel, un instalador de Windows y un AppImage de Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[5ire.app](https://5ire.app)"
          },
          {
            "Elemento": "Descargas",
            "Enlace": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Elemento": "Archivo de licencia",
            "Enlace": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "Para usar herramientas MCP hay que instalar antes Python, Node.js y uv; la guía de instalación explica cada paso."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "5ire"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "5ire": "0.15.4"
          },
          {
            "Atributo": "Publicada",
            "5ire": "18 de marzo de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "5ire": "10 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "5ire": "Apache 2.0, modificada"
          },
          {
            "Atributo": "Plataforma",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Precio",
            "5ire": "Gratis; donaciones opcionales"
          },
          {
            "Atributo": "Creado con",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "Qué hace 5ire",
        "content": [
          "**5ire combina un cliente de chat multiproveedor con herramientas MCP y una base de conocimiento local.** El README lo describe como un asistente de IA de escritorio multiplataforma y cliente MCP.",
          "Otras funciones que cita son estadísticas de uso para el gasto en API, una biblioteca de prompts con variables, marcadores de conversaciones y búsqueda por palabras clave en todos los chats.",
          "El proyecto también mantiene un directorio comunitario de servidores MCP, MCPSvr, y una guía de instalación con un clic para sitios web."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**5ire puede hacer parte del trabajo en local, pero la mayoría de los modelos de chat vienen del proveedor que conectes.** Las páginas leídas describen estas piezas locales y en la nube."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos de chat",
            "Según el proyecto": "Proveedores en la nube u Ollama",
            "Límite": "Configuración de Ollama sin documentar en las páginas leídas"
          },
          {
            "Elemento": "Base de conocimiento",
            "Según el proyecto": "Embeddings bge-m3, vectores guardados en local",
            "Límite": "Solo los tipos de archivo listados"
          },
          {
            "Elemento": "Herramientas MCP",
            "Según el proyecto": "Se ejecutan mediante servidores MCP que añades",
            "Límite": "Requiere Python, Node.js, uv"
          },
          {
            "Elemento": "Licencia",
            "Según el proyecto": "Apache 2.0 con condiciones adicionales",
            "Límite": "Licencia comercial para algunos usos"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad dice que los datos se quedan en tu dispositivo y nombra dos servicios para informes anónimos.** PromptQuorum leyó la política y los términos el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice que las claves de API, los historiales de chat, las bibliotecas de prompts, los marcadores, las bases de conocimiento y las estadísticas de uso se guardan en el dispositivo.",
          "Nombra a Axiom y Sentry para informes de errores anonimizados y métricas mínimas de funcionamiento, y dice que los usuarios pueden rechazarlos bloqueando esas peticiones.",
          "Las copias de seguridad solo se ejecutan cuando las inicias y los ajustes se cifran antes de subirlos, según la política.",
          "Al registrar una cuenta se guardan en servidores en la nube un correo electrónico y una contraseña con hash, según la política.",
          "Ni la política ni los términos indican dirección de empresa ni país, así que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire frente a alternativas",
        "content": [
          "Estos clientes de chat de escritorio también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "5ire",
            "Elígela cuando": "Quieres un cliente MCP gratuito con base de conocimiento local",
            "Precio": "Gratis; Apache 2.0 modificada"
          },
          {
            "Herramienta": "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela cuando": "Quieres un cliente de chat de escritorio con MCP y licencia abierta",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela cuando": "Quieres chat con documentos y espacios de trabajo integrados",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela cuando": "Quieres un cliente que también ejecute modelos por sí mismo",
            "Precio": "Gratis; variante de Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿5ire es gratis?",
            "a": "Sí. El sitio web y el README lo describen como gratuito y las donaciones son opcionales. Los proveedores en la nube facturan aparte si usas tu propia clave de API."
          },
          {
            "q": "¿Qué licencia usa 5ire?",
            "a": "Una versión modificada de Apache 2.0. La Community Edition se puede usar, modificar y distribuir gratis bajo condiciones, y se exige una licencia comercial para algunos usos, como distribuir código modificado a clientes empresariales con más de 10 usuarios."
          },
          {
            "q": "¿5ire admite Ollama?",
            "a": "Sí, el sitio web lista Ollama entre sus proveedores y los commits recientes tocan el manejo de llamadas a herramientas de Ollama. PromptQuorum no encontró una guía de configuración, así que consulta la documentación."
          },
          {
            "q": "¿La base de conocimiento es local?",
            "a": "Según el README, 5ire usa bge-m3 como modelo de embeddings local y guarda los vectores de los documentos en local. Las respuestas del chat siguen viniendo del proveedor de modelos que elijas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "5ire encaja con quien quiere un cliente de escritorio gratuito con herramientas MCP y base de conocimiento local, y acepta condiciones de licencia que restringen algunos usos comerciales.",
          "Las reservas: la licencia no es una licencia de código abierto estándar, la última versión etiquetada es de marzo de 2026, no se indica país de sede y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README y archivos de licencia.",
          "[Versiones](https://github.com/nanbingxyz/5ire/releases) — Historial de versiones y archivos.",
          "[Sitio web](https://5ire.app) — Funciones, plataformas y proveedores.",
          "[Política de privacidad](https://5ire.app/privacy-policy) — Declaraciones sobre el tratamiento de datos.",
          "[Términos](https://5ire.app/terms-of-service) — Términos de uso.",
          "[Guía de instalación](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Pasos de instalación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Apps de chat y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-fr.webp",
    "title": "Test de 5ire : assistant IA de bureau et client MCP avec base de connaissances locale",
    "seoTitle": "Test de 5ire : client MCP de bureau, gratuit, Apache 2.0 modifiée",
    "intro": "5ire est un assistant IA de bureau et client MCP gratuit pour macOS, Windows et Linux. Il se connecte à des fournisseurs cloud et à Ollama, exécute des outils via des serveurs MCP et tient une base de connaissances locale. Ce test couvre la licence, les fonctions locales et les déclarations de confidentialité.",
    "metaDescription": "5ire est un assistant IA de bureau et client MCP gratuit pour macOS, Windows et Linux, avec prise en charge d’Ollama et base de connaissances locale bge-m3. Apache 2.0 modifiée. Sources vérifiées.",
    "twitterDescription": "Test de 5ire : client MCP de bureau gratuit avec base de connaissances locale et prise en charge d’Ollama. Sources vérifiées, non testé en pratique.",
    "audience": "Les personnes qui veulent un client de chat de bureau gratuit capable d’exécuter des outils MCP et de chercher dans leurs propres documents, et qui souhaitent lire la licence et les conditions de confidentialité avant d’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "test 5ire",
      "5ire client mcp",
      "assistant ia de bureau mcp",
      "5ire ollama",
      "5ire base de connaissances"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire est un assistant IA de bureau et client MCP gratuit pour macOS, Windows et Linux, avec une base de connaissances locale.** Il fonctionne avec des fournisseurs cloud et Ollama, et sa licence est une Apache 2.0 modifiée avec des conditions supplémentaires pour l’usage commercial. Ce test repose sur le dépôt, le site web et la politique de confidentialité, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "5ire garde-t-il mes conversations sur mon propre ordinateur ?",
        "answer": "Selon sa politique de confidentialité, oui : clés API, historiques de conversation, prompts, favoris, bases de connaissances et statistiques d’usage restent sur l’appareil. Le contenu des messages part tout de même vers le fournisseur que vous connectez, et la politique cite Axiom et Sentry pour des rapports anonymes d’erreurs et d’usage, avec possibilité de refus.",
        "bullets": [
          "Gratuit ; Apache 2.0 modifiée avec conditions supplémentaires pour l’usage commercial.",
          "macOS, Windows et Linux ; les outils exigent Python, Node.js et uv.",
          "Dernière version lue : 0.15.4, publiée le 18 mars 2026 ; dernier commit le 10 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir 5ire",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-5ire"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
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
            "text": "5ire est un assistant IA de bureau et client MCP gratuit, au code source disponible, avec base de connaissances locale et prise en charge d’Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez un fournisseur ou Ollama, discutez et, si vous le souhaitez, branchez des serveurs MCP pour que le modèle appelle des outils comme l’accès aux fichiers. Les documents de la base de connaissances sont vectorisés avec un modèle local et stockés sur votre machine."
          }
        ],
        "items": [
          "Licence : Apache 2.0 avec conditions supplémentaires ; une licence commerciale est requise pour certains usages, par exemple servir plus de 10 utilisateurs avec une version modifiée.",
          "Fournisseurs : OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama et d’autres.",
          "Base de connaissances locale : embeddings bge-m3 ; fichiers docx, xlsx, pptx, pdf, txt et csv.",
          "Politique de confidentialité : les données restent sur l’appareil, avec des rapports anonymes d’erreurs et d’usage via Axiom et Sentry.",
          "Dernière version lue : 0.15.4 (18 mars 2026) ; le dépôt contient des commits plus récents, le dernier du 10 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir 5ire",
        "content": [
          "**Téléchargez 5ire depuis le site web ou la page des versions GitHub.** La version 0.15.4 propose des images disque macOS pour Apple Silicon et Intel, un installeur Windows et un AppImage Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[5ire.app](https://5ire.app)"
          },
          {
            "Élément": "Téléchargements",
            "Lien": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Élément": "Fichier de licence",
            "Lien": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "L’usage des outils MCP exige d’installer d’abord Python, Node.js et uv ; le guide d’installation détaille chaque étape."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "5ire"
        ],
        "rows": [
          {
            "Critère": "Version",
            "5ire": "0.15.4"
          },
          {
            "Critère": "Publiée le",
            "5ire": "18 mars 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "5ire": "10 décembre 2026"
          },
          {
            "Critère": "Licence",
            "5ire": "Apache 2.0, modifiée"
          },
          {
            "Critère": "Plateforme",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "Critère": "Prix",
            "5ire": "Gratuit ; dons facultatifs"
          },
          {
            "Critère": "Conçu avec",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "Ce que fait 5ire",
        "content": [
          "**5ire associe un client de chat multifournisseur, des outils MCP et une base de connaissances locale.** Le README le décrit comme un assistant IA de bureau multiplateforme et client MCP.",
          "Les autres fonctions citées sont des statistiques d’usage pour suivre les dépenses d’API, une bibliothèque de prompts avec variables, des favoris pour les conversations et une recherche par mots-clés dans tous les chats.",
          "Le projet tient aussi un annuaire communautaire de serveurs MCP, MCPSvr, et un guide d’installation en un clic pour les sites web."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**5ire peut faire une partie du travail en local, mais la plupart des modèles de chat viennent du fournisseur que vous connectez.** Les pages lues décrivent les éléments locaux et cloud suivants."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles de chat",
            "Selon le projet": "Fournisseurs cloud ou Ollama",
            "Limite": "Configuration d’Ollama non documentée dans les pages lues"
          },
          {
            "Élément": "Base de connaissances",
            "Selon le projet": "Embeddings bge-m3, vecteurs stockés en local",
            "Limite": "Types de fichiers listés uniquement"
          },
          {
            "Élément": "Outils MCP",
            "Selon le projet": "Exécutés via les serveurs MCP que vous ajoutez",
            "Limite": "Exige Python, Node.js, uv"
          },
          {
            "Élément": "Licence",
            "Selon le projet": "Apache 2.0 avec conditions supplémentaires",
            "Limite": "Licence commerciale pour certains usages"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité indique que les données restent sur votre appareil et cite deux services pour des rapports anonymes.** PromptQuorum a lu la politique et les conditions le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique que clés API, historiques de conversation, bibliothèques de prompts, favoris, bases de connaissances et statistiques d’usage sont conservés sur l’appareil.",
          "Elle cite Axiom et Sentry pour des rapports d’erreurs anonymisés et des métriques de fonctionnement minimales, et précise que les utilisateurs peuvent s’y opposer en bloquant ces requêtes.",
          "Les sauvegardes ne se lancent que sur demande et les réglages sont chiffrés avant l’envoi, selon la politique.",
          "La création d’un compte enregistre une adresse e-mail et un mot de passe haché sur des serveurs cloud, selon la politique.",
          "Ni la politique ni les conditions ne mentionnent d’adresse d’entreprise ni de pays ; aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire face aux alternatives",
        "content": [
          "Ces clients de chat de bureau figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "5ire",
            "À choisir si": "Vous voulez un client MCP gratuit avec base de connaissances locale",
            "Prix": "Gratuit ; Apache 2.0 modifiée"
          },
          {
            "Outil": "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de chat de bureau compatible MCP, sous licence ouverte",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez discuter avec vos documents via des espaces de travail intégrés",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez un client qui exécute aussi des modèles lui-même",
            "Prix": "Gratuit ; variante d’Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "5ire est-il gratuit ?",
            "a": "Oui. Le site et le README le disent gratuit, et les dons sont facultatifs. Les fournisseurs cloud facturent à part si vous utilisez votre propre clé API."
          },
          {
            "q": "Quelle licence utilise 5ire ?",
            "a": "Une version modifiée d’Apache 2.0. La Community Edition peut être utilisée, modifiée et distribuée gratuitement sous conditions, et une licence commerciale est requise pour certains usages, comme distribuer du code modifié à des clients entreprise de plus de 10 utilisateurs."
          },
          {
            "q": "5ire prend-il en charge Ollama ?",
            "a": "Oui, le site liste Ollama parmi ses fournisseurs et des commits récents touchent la gestion des appels d’outils d’Ollama. PromptQuorum n’a pas trouvé de guide de configuration ; consultez la documentation."
          },
          {
            "q": "La base de connaissances est-elle locale ?",
            "a": "Selon le README, 5ire utilise bge-m3 comme modèle d’embeddings local et stocke les vecteurs des documents en local. Les réponses du chat viennent toujours du fournisseur de modèles choisi."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "5ire convient à ceux qui veulent un client de bureau gratuit avec outils MCP et base de connaissances locale, et acceptent des conditions de licence qui restreignent certains usages commerciaux.",
          "Les réserves : la licence n’est pas une licence open source standard, la dernière version étiquetée date de mars 2026, aucun pays de siège n’est indiqué et PromptQuorum n’a pas testé l’appli."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README et fichiers de licence.",
          "[Versions](https://github.com/nanbingxyz/5ire/releases) — Historique des versions et fichiers.",
          "[Site web](https://5ire.app) — Fonctionnalités, plateformes et fournisseurs.",
          "[Politique de confidentialité](https://5ire.app/privacy-policy) — Déclarations sur le traitement des données.",
          "[Conditions](https://5ire.app/terms-of-service) — Conditions d’utilisation.",
          "[Guide d’installation](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Étapes d’installation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Applis de chat et assistants d’IA locale : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat et assistants côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-ja.webp",
    "title": "5ireレビュー：ローカル知識ベース付きのデスクトップAIアシスタント兼MCPクライアント",
    "seoTitle": "5ireレビュー：無料のMCPクライアント、改変Apache 2.0",
    "intro": "5ireはmacOS、Windows、Linux向けの無料のデスクトップAIアシスタント兼MCPクライアントです。クラウドのプロバイダーとOllamaに接続し、MCPサーバー経由でツールを実行し、ローカルの知識ベースを持ちます。このレビューではライセンス、ローカル機能、プライバシーに関する記述を扱います。",
    "metaDescription": "5ireはmacOS・Windows・Linux向けの無料のデスクトップAIアシスタント兼MCPクライアントで、Ollamaとローカルのbge-m3知識ベースに対応。改変Apache 2.0。出典確認済み。",
    "twitterDescription": "5ireレビュー：ローカル知識ベースとOllamaに対応する無料のデスクトップMCPクライアント。出典確認済み、実機未検証。",
    "audience": "MCPツールを実行でき、自分の文書も検索できる無料のデスクトップチャットクライアントを探していて、インストール前にライセンスとプライバシーの条件を確認したい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "5ire レビュー",
      "5ire mcpクライアント",
      "デスクトップ aiアシスタント mcp",
      "5ire ollama",
      "5ire 知識ベース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ireは、ローカルの知識ベースを備えた、macOS・Windows・Linux向けの無料のデスクトップAIアシスタント兼MCPクライアントです。** クラウドのプロバイダーとOllamaに対応し、ライセンスは商用利用に追加条件が付いた改変Apache 2.0です。このレビューはリポジトリ、公式サイト、プライバシーポリシーに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "5ireはチャットを自分のパソコンに保存しますか？",
        "answer": "プライバシーポリシーによると、はい。APIキー、チャット履歴、プロンプト、ブックマーク、知識ベース、利用統計は端末内に保存されます。メッセージの内容は接続したプロバイダーに送られ、ポリシーは匿名のエラー・利用レポートにAxiomとSentryを使うと記しており、拒否もできます。",
        "bullets": [
          "無料。商用利用に追加条件がある改変Apache 2.0。",
          "macOS、Windows、Linux。ツールにはPython、Node.js、uvが必要。",
          "確認した最新リリース：0.15.4（2026年3月18日公開）、最終コミットは2026年12月10日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "5ireの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-5ire"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "5ireは無料でソースが公開されているデスクトップAIアシスタント兼MCPクライアントで、ローカルの知識ベースとOllamaに対応します。"
          },
          {
            "type": "plain-terms",
            "text": "プロバイダーまたはOllamaを追加してチャットし、必要ならMCPサーバーをつなぐと、モデルがファイルアクセスなどのツールを呼び出せます。知識ベースに入れた文書はローカルのモデルでベクトル化され、手元のマシンに保存されます。"
          }
        ],
        "items": [
          "ライセンス：追加条件付きのApache 2.0。改変版を10人超に提供する場合など、一部の用途には商用ライセンスが必要。",
          "プロバイダー：OpenAI、Azure、Anthropic、Google、Mistral、Doubao、Grok、DeepSeek、Ollamaなど。",
          "ローカル知識ベース：bge-m3埋め込み。docx、xlsx、pptx、pdf、txt、csvに対応。",
          "プライバシーポリシー：データは端末内に保存。匿名のエラー・利用レポートはAxiomとSentry経由。",
          "確認した最新リリース：0.15.4（2026年3月18日）。リポジトリにはより新しいコミットがあり、最新は2026年12月10日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "5ireを入手する",
        "content": [
          "**5ireは公式サイトまたはGitHubのリリースページからダウンロードできます。** 0.15.4のリリースには、Apple SiliconとIntel向けのmacOSディスクイメージ、Windowsインストーラー、LinuxのAppImageがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[5ire.app](https://5ire.app)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "項目": "インストール手順",
            "リンク": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "項目": "ライセンスファイル",
            "リンク": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "MCPツールを使うには、先にPython、Node.js、uvのインストールが必要です。手順はインストールガイドにあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "5ire"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "5ire": "0.15.4"
          },
          {
            "項目": "公開日",
            "5ire": "2026年3月18日"
          },
          {
            "項目": "mainの最終コミット",
            "5ire": "2026年12月10日"
          },
          {
            "項目": "ライセンス",
            "5ire": "Apache 2.0（改変）"
          },
          {
            "項目": "対応環境",
            "5ire": "macOS、Windows、Linux"
          },
          {
            "項目": "料金",
            "5ire": "無料。寄付は任意"
          },
          {
            "項目": "開発基盤",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "5ireでできること",
        "content": [
          "**5ireは、複数プロバイダー対応のチャットクライアントに、MCPツールとローカルの知識ベースを組み合わせたものです。** READMEはクロスプラットフォームのデスクトップAIアシスタント兼MCPクライアントと説明しています。",
          "ほかにAPI利用料の集計、変数付きのプロンプトライブラリ、会話のブックマーク、全チャットのキーワード検索が挙げられています。",
          "プロジェクトはMCPサーバーのコミュニティディレクトリMCPSvrと、Webサイト向けのワンクリックサーバーインストール手順も運営しています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**5ireは一部の処理をローカルで行えますが、チャットモデルの多くは接続したプロバイダーから提供されます。** 確認したページには次のローカル・クラウドの要素が記されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "チャットモデル",
            "プロジェクトの説明": "クラウドのプロバイダーまたはOllama",
            "制約": "Ollamaの設定手順は確認したページになし"
          },
          {
            "項目": "知識ベース",
            "プロジェクトの説明": "bge-m3埋め込み、ベクトルはローカル保存",
            "制約": "記載のファイル形式のみ"
          },
          {
            "項目": "MCPツール",
            "プロジェクトの説明": "追加したMCPサーバー経由で実行",
            "制約": "Python、Node.js、uvが必要"
          },
          {
            "項目": "ライセンス",
            "プロジェクトの説明": "追加条件付きApache 2.0",
            "制約": "一部の用途は商用ライセンスが必要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーは、データは端末内に保存されると述べ、匿名レポート用に2つのサービスを挙げています。** PromptQuorumは2026年12月22日にポリシーと利用規約を読みましたが、ネットワーク通信は検査していません。"
        ],
        "items": [
          "ポリシーによると、APIキー、チャット履歴、プロンプトライブラリ、ブックマーク、知識ベース、利用統計は端末内に保存されます。",
          "匿名化したエラーレポートと最小限の動作指標にAxiomとSentryを使うと記され、これらのリクエストをブロックすれば拒否できるとしています。",
          "ポリシーによると、バックアップは開始したときだけ実行され、設定はアップロード前に暗号化されます。",
          "ポリシーによると、アカウント登録ではメールアドレスとハッシュ化したパスワードがクラウドサーバーに保存されます。",
          "ポリシーにも利用規約にも会社の住所や国の記載がないため、運営元の国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ireと他のツールの比較",
        "content": [
          "次のデスクトップチャットクライアントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "5ire",
            "こんなときに": "ローカル知識ベース付きの無料MCPクライアントがほしいとき",
            "価格": "無料、改変Apache 2.0"
          },
          {
            "ツール": "[DeepChat](/ja/power-local-llm/deepchat-review)",
            "こんなときに": "MCP対応で一般的なオープンライセンスのデスクトップクライアントがほしいとき",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "こんなときに": "ワークスペース機能付きの文書チャットがほしいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "こんなときに": "モデルを自分でも実行できるクライアントがほしいとき",
            "価格": "無料、Apache 2.0の派生版"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "5ireは無料ですか？",
            "a": "はい。公式サイトとREADMEは無料としており、寄付は任意です。自分のAPIキーを使う場合、クラウドのプロバイダーには別途課金されます。"
          },
          {
            "q": "5ireのライセンスは？",
            "a": "改変版のApache 2.0です。Community Editionは条件付きで無料で使用・改変・配布でき、改変コードを10人超の企業顧客へ配布する場合など、一部の用途には商用ライセンスが必要です。"
          },
          {
            "q": "5ireはOllamaに対応していますか？",
            "a": "はい。公式サイトはプロバイダーにOllamaを挙げ、最近のコミットにもOllamaのツール呼び出し処理があります。PromptQuorumは設定手順を見つけられなかったため、ドキュメントを確認してください。"
          },
          {
            "q": "知識ベースはローカルですか？",
            "a": "READMEによると、5ireはローカルの埋め込みモデルとしてbge-m3を使い、文書のベクトルをローカルに保存します。チャットの回答は選んだモデルのプロバイダーから返ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "5ireは、MCPツールとローカルの知識ベースを備えた無料のデスクトップクライアントがほしく、一部の商用利用を制限するライセンス条件を受け入れられる人に向いています。",
          "注意点：標準的なオープンソースライセンスではないこと、最新のタグ付きリリースが2026年3月であること、運営元の国が記載されていないこと、PromptQuorumがアプリを検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — READMEとライセンスファイル。",
          "[リリース](https://github.com/nanbingxyz/5ire/releases) — リリース履歴と配布ファイル。",
          "[公式サイト](https://5ire.app) — 機能、対応環境、対応プロバイダー。",
          "[プライバシーポリシー](https://5ire.app/privacy-policy) — データの扱いに関する記述。",
          "[利用規約](https://5ire.app/terms-of-service) — 利用規約。",
          "[インストール手順](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — インストール手順。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIのチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-zh.webp",
    "title": "5ire 评测：带本地知识库的桌面 AI 助手与 MCP 客户端",
    "seoTitle": "5ire 评测：免费桌面 MCP 客户端，修改版 Apache 2.0",
    "intro": "5ire 是适用于 macOS、Windows 和 Linux 的免费桌面 AI 助手和 MCP 客户端。它可连接云端服务商和 Ollama，通过 MCP 服务器运行工具，并带有本地知识库。本评测涵盖许可、本地功能和隐私说明。",
    "metaDescription": "5ire 是适用于 macOS、Windows 和 Linux 的免费桌面 AI 助手和 MCP 客户端，支持 Ollama 和本地 bge-m3 知识库。修改版 Apache 2.0。已核对来源。",
    "twitterDescription": "5ire 评测：免费桌面 MCP 客户端，带本地知识库并支持 Ollama。已核对来源，未实测。",
    "audience": "想要一个能运行 MCP 工具并检索自己文档的免费桌面聊天客户端，且希望在安装前先看清许可和隐私条款的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "5ire 评测",
      "5ire mcp 客户端",
      "桌面 ai 助手 mcp",
      "5ire ollama",
      "5ire 知识库"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire 是适用于 macOS、Windows 和 Linux 的免费桌面 AI 助手和 MCP 客户端，带本地知识库。** 它支持云端服务商和 Ollama，许可证是对商业使用附加条件的修改版 Apache 2.0。本评测依据代码仓库、官网和隐私政策，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "5ire 会把我的聊天保存在自己的电脑上吗？",
        "answer": "据其隐私政策，是的：API 密钥、聊天记录、提示词、书签、知识库和使用统计都保存在设备上。消息内容仍会发送给你所连接的服务商，政策还提到用 Axiom 和 Sentry 生成匿名的错误与使用报告，可以拒绝。",
        "bullets": [
          "免费；修改版 Apache 2.0，商业使用有附加条件。",
          "macOS、Windows 和 Linux；工具需要 Python、Node.js 和 uv。",
          "已读取的最新版本：0.15.4，发布于 2026 年 3 月 18 日；最近一次提交为 2026 年 12 月 10 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 5ire",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-5ire"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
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
            "text": "5ire 是免费、源码公开的桌面 AI 助手和 MCP 客户端，带本地知识库并支持 Ollama。"
          },
          {
            "type": "plain-terms",
            "text": "添加服务商或 Ollama 后即可聊天，也可接入 MCP 服务器，让模型调用文件访问等工具。加入知识库的文档会用本地模型做向量化，并保存在你的电脑上。"
          }
        ],
        "items": [
          "许可：附加条件的 Apache 2.0；某些用途需要商业许可，例如用修改版为超过 10 名用户提供服务。",
          "服务商：OpenAI、Azure、Anthropic、Google、Mistral、豆包、Grok、DeepSeek、Ollama 等。",
          "本地知识库：bge-m3 嵌入；支持 docx、xlsx、pptx、pdf、txt 和 csv 文件。",
          "隐私政策：数据保存在设备上，匿名错误与使用报告通过 Axiom 和 Sentry 发送。",
          "已读取的最新版本：0.15.4（2026 年 3 月 18 日）；仓库有更新的提交，最近一次为 2026 年 12 月 10 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 5ire",
        "content": [
          "**可从官网或 GitHub 发布页下载 5ire。** 0.15.4 版提供适用于 Apple Silicon 和 Intel 的 macOS 磁盘映像、Windows 安装程序和 Linux AppImage。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[5ire.app](https://5ire.app)"
          },
          {
            "项目": "下载",
            "链接": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "项目": "安装指南",
            "链接": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "项目": "许可证文件",
            "链接": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "项目": "隐私政策",
            "链接": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "使用 MCP 工具前需先安装 Python、Node.js 和 uv；安装指南逐步说明。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "5ire"
        ],
        "rows": [
          {
            "项目": "版本",
            "5ire": "0.15.4"
          },
          {
            "项目": "发布日期",
            "5ire": "2026 年 3 月 18 日"
          },
          {
            "项目": "main 最近提交",
            "5ire": "2026 年 12 月 10 日"
          },
          {
            "项目": "许可",
            "5ire": "Apache 2.0（修改版）"
          },
          {
            "项目": "平台",
            "5ire": "macOS、Windows、Linux"
          },
          {
            "项目": "价格",
            "5ire": "免费；捐赠自愿"
          },
          {
            "项目": "技术栈",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "5ire 能做什么",
        "content": [
          "**5ire 把多服务商聊天客户端、MCP 工具支持和本地知识库结合在一起。** README 将其描述为跨平台的桌面 AI 助手和 MCP 客户端。",
          "列出的其他功能包括统计 API 花费的使用分析、带变量的提示词库、对话书签，以及跨所有聊天的关键词搜索。",
          "项目还运营 MCP 服务器社区目录 MCPSvr，并提供面向网站的一键安装服务器指南。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**5ire 可以在本地完成一部分工作，但大多数聊天模型来自你连接的服务商。** 已读取的页面描述了以下本地与云端部分。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "聊天模型",
            "项目方说明": "云端服务商或 Ollama",
            "限制": "已读页面未记载 Ollama 配置"
          },
          {
            "项目": "知识库",
            "项目方说明": "bge-m3 嵌入，向量存于本地",
            "限制": "仅限所列文件类型"
          },
          {
            "项目": "MCP 工具",
            "项目方说明": "通过你添加的 MCP 服务器运行",
            "限制": "需要 Python、Node.js、uv"
          },
          {
            "项目": "许可",
            "项目方说明": "附加条件的 Apache 2.0",
            "限制": "部分用途需商业许可"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**隐私政策称数据保存在你的设备上，并提到两个用于匿名报告的服务。** PromptQuorum 于 2026 年 12 月 22 日阅读了政策和条款，没有检查网络流量。"
        ],
        "items": [
          "政策称，API 密钥、聊天记录、提示词库、书签、知识库和使用统计保存在设备上。",
          "政策提到用 Axiom 和 Sentry 收集匿名化的错误报告和最少的运行指标，并称用户可通过屏蔽这些请求来拒绝。",
          "据政策，备份只在你启动时运行，设置在上传前加密。",
          "据政策，注册账户会在云服务器上保存电子邮件地址和哈希后的密码。",
          "政策和条款都没有写明公司地址或国家，因此不显示总部国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire 与其他工具对比",
        "content": [
          "下列桌面聊天客户端也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "5ire",
            "适合选它的情况": "想要带本地知识库的免费 MCP 客户端",
            "价格": "免费；修改版 Apache 2.0"
          },
          {
            "工具": "[DeepChat](/zh/power-local-llm/deepchat-review)",
            "适合选它的情况": "想要支持 MCP 且采用通用开源许可的桌面客户端",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合选它的情况": "想要自带工作区的文档对话",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合选它的情况": "想要自己也能运行模型的客户端",
            "价格": "免费；Apache 2.0 变体"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "5ire 免费吗？",
            "a": "是。官网和 README 都称其免费，捐赠自愿。使用自己的 API 密钥时，云端服务商另行收费。"
          },
          {
            "q": "5ire 采用什么许可？",
            "a": "修改版 Apache 2.0。社区版在满足条件时可免费使用、修改和分发；某些用途需要商业许可，例如向超过 10 名用户的企业客户分发修改后的代码。"
          },
          {
            "q": "5ire 支持 Ollama 吗？",
            "a": "支持，官网把 Ollama 列在服务商中，近期提交也涉及 Ollama 的工具调用处理。PromptQuorum 没有找到配置指南，请查阅文档。"
          },
          {
            "q": "知识库是本地的吗？",
            "a": "据 README，5ire 使用 bge-m3 作为本地嵌入模型，并把文档向量存在本地。聊天回答仍来自你选择的模型服务商。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "5ire 适合想要带 MCP 工具和本地知识库的免费桌面客户端、并能接受限制部分商业使用的许可条款的用户。",
          "保留意见：许可证不是标准的开源许可，最新的带标签版本为 2026 年 3 月，未说明总部国家，PromptQuorum 也没有实测该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README 与许可证文件。",
          "[发布版本](https://github.com/nanbingxyz/5ire/releases) — 发布历史与安装包。",
          "[官网](https://5ire.app) — 功能、平台与服务商。",
          "[隐私政策](https://5ire.app/privacy-policy) — 数据处理说明。",
          "[服务条款](https://5ire.app/terms-of-service) — 使用条款。",
          "[安装指南](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — 安装步骤。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天与助手工具对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用与助手并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-pt.webp",
    "title": "Análise do 5ire: assistente de IA de desktop e cliente MCP com base de conhecimento local",
    "seoTitle": "Análise do 5ire: cliente MCP de desktop, grátis, Apache 2.0 modificada",
    "intro": "O 5ire é um assistente de IA de desktop e cliente MCP gratuito para macOS, Windows e Linux. Conecta-se a provedores na nuvem e ao Ollama, executa ferramentas por servidores MCP e mantém uma base de conhecimento local. Esta análise cobre a licença, os recursos locais e as declarações de privacidade.",
    "metaDescription": "O 5ire é um assistente de IA de desktop e cliente MCP gratuito para macOS, Windows e Linux, com suporte ao Ollama e base de conhecimento local bge-m3. Apache 2.0 modificada. Fontes verificadas.",
    "twitterDescription": "Análise do 5ire: cliente MCP de desktop gratuito com base de conhecimento local e suporte ao Ollama. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas que querem um cliente de chat de desktop gratuito que execute ferramentas MCP e pesquise seus próprios documentos, e que querem ler a licença e os termos de privacidade antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "análise 5ire",
      "5ire cliente mcp",
      "assistente de ia de desktop mcp",
      "5ire ollama",
      "5ire base de conhecimento"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O 5ire é um assistente de IA de desktop e cliente MCP gratuito para macOS, Windows e Linux com base de conhecimento local.** Funciona com provedores na nuvem e Ollama, e sua licença é uma Apache 2.0 modificada com condições adicionais para uso comercial. Esta análise se baseia no repositório, no site e na política de privacidade, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O 5ire guarda meus chats no meu próprio computador?",
        "answer": "Segundo a política de privacidade, sim: chaves de API, históricos de chat, prompts, favoritos, bases de conhecimento e estatísticas de uso ficam no dispositivo. O conteúdo das mensagens ainda vai ao provedor que você conectar, e a política cita Axiom e Sentry para relatórios anônimos de erros e uso, com opção de recusa.",
        "bullets": [
          "Grátis; Apache 2.0 modificada com condições adicionais para uso comercial.",
          "macOS, Windows e Linux; as ferramentas exigem Python, Node.js e uv.",
          "Última versão lida: 0.15.4, publicada em 18 de março de 2026; último commit em 10 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o 5ire",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-5ire"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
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
            "text": "O 5ire é um assistente de IA de desktop e cliente MCP gratuito, com código disponível, base de conhecimento local e suporte ao Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona um provedor ou o Ollama, conversa e, se quiser, conecta servidores MCP para o modelo chamar ferramentas como acesso a arquivos. Os documentos da base de conhecimento são vetorizados por um modelo local e guardados no seu computador."
          }
        ],
        "items": [
          "Licença: Apache 2.0 com condições adicionais; alguns usos exigem licença comercial, como atender mais de 10 usuários com uma versão modificada.",
          "Provedores: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama e outros.",
          "Base de conhecimento local: embeddings bge-m3; arquivos docx, xlsx, pptx, pdf, txt e csv.",
          "Política de privacidade: os dados ficam no dispositivo, com relatórios anônimos de erros e uso via Axiom e Sentry.",
          "Última versão lida: 0.15.4 (18 de março de 2026); o repositório tem commits mais recentes, o último de 10 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o 5ire",
        "content": [
          "**Baixe o 5ire pelo site ou pela página de versões do GitHub.** A versão 0.15.4 inclui imagens de disco do macOS para Apple Silicon e Intel, um instalador do Windows e um AppImage do Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[5ire.app](https://5ire.app)"
          },
          {
            "Item": "Downloads",
            "Link": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Item": "Arquivo de licença",
            "Link": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "Para usar ferramentas MCP é preciso instalar antes Python, Node.js e uv; o guia de instalação explica cada etapa."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "5ire"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "5ire": "0.15.4"
          },
          {
            "Atributo": "Publicada em",
            "5ire": "18 de março de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "5ire": "10 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "5ire": "Apache 2.0, modificada"
          },
          {
            "Atributo": "Plataforma",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Preço",
            "5ire": "Grátis; doações opcionais"
          },
          {
            "Atributo": "Feito com",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "O que o 5ire faz",
        "content": [
          "**O 5ire combina um cliente de chat multiprovedor com ferramentas MCP e uma base de conhecimento local.** O README o descreve como um assistente de IA de desktop multiplataforma e cliente MCP.",
          "Outros recursos citados são estatísticas de uso para acompanhar o gasto com APIs, uma biblioteca de prompts com variáveis, favoritos de conversas e busca por palavras-chave em todos os chats.",
          "O projeto também mantém um diretório comunitário de servidores MCP, o MCPSvr, e um guia de instalação com um clique para sites."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O 5ire pode fazer parte do trabalho localmente, mas a maioria dos modelos de chat vem do provedor que você conectar.** As páginas lidas descrevem as seguintes peças locais e na nuvem."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos de chat",
            "Segundo o projeto": "Provedores na nuvem ou Ollama",
            "Limite": "Configuração do Ollama não documentada nas páginas lidas"
          },
          {
            "Item": "Base de conhecimento",
            "Segundo o projeto": "Embeddings bge-m3, vetores guardados localmente",
            "Limite": "Apenas os tipos de arquivo listados"
          },
          {
            "Item": "Ferramentas MCP",
            "Segundo o projeto": "Executadas por servidores MCP que você adiciona",
            "Limite": "Exige Python, Node.js, uv"
          },
          {
            "Item": "Licença",
            "Segundo o projeto": "Apache 2.0 com condições adicionais",
            "Limite": "Licença comercial para alguns usos"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade diz que os dados ficam no seu dispositivo e cita dois serviços para relatórios anônimos.** A PromptQuorum leu a política e os termos em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz que chaves de API, históricos de chat, bibliotecas de prompts, favoritos, bases de conhecimento e estatísticas de uso ficam no dispositivo.",
          "Ela cita Axiom e Sentry para relatórios de erros anonimizados e métricas mínimas de funcionamento, e diz que os usuários podem recusar bloqueando essas requisições.",
          "Os backups só rodam quando você os inicia e as configurações são criptografadas antes do envio, segundo a política.",
          "Ao registrar uma conta, e-mail e senha com hash são guardados em servidores na nuvem, segundo a política.",
          "Nem a política nem os termos indicam endereço da empresa ou país, então nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire x alternativas",
        "content": [
          "Estes clientes de chat de desktop também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "5ire",
            "Escolha quando": "Você quer um cliente MCP gratuito com base de conhecimento local",
            "Preço": "Grátis; Apache 2.0 modificada"
          },
          {
            "Ferramenta": "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha quando": "Você quer um cliente de chat de desktop com MCP e licença aberta",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Você quer chat com documentos e workspaces integrados",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha quando": "Você quer um cliente que também execute modelos por conta própria",
            "Preço": "Grátis; variante da Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O 5ire é grátis?",
            "a": "Sim. O site e o README o descrevem como gratuito, e as doações são opcionais. Provedores na nuvem cobram à parte se você usar sua própria chave de API."
          },
          {
            "q": "Qual licença o 5ire usa?",
            "a": "Uma versão modificada da Apache 2.0. A Community Edition pode ser usada, modificada e distribuída gratuitamente sob condições, e uma licença comercial é exigida para alguns usos, como distribuir código modificado a clientes corporativos com mais de 10 usuários."
          },
          {
            "q": "O 5ire suporta o Ollama?",
            "a": "Sim, o site lista o Ollama entre os provedores e commits recentes tratam das chamadas de ferramentas do Ollama. A PromptQuorum não encontrou um guia de configuração, então consulte a documentação."
          },
          {
            "q": "A base de conhecimento é local?",
            "a": "Segundo o README, o 5ire usa o bge-m3 como modelo de embeddings local e guarda os vetores dos documentos localmente. As respostas do chat ainda vêm do provedor de modelos escolhido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O 5ire serve a quem quer um cliente de desktop gratuito com ferramentas MCP e base de conhecimento local e aceita termos de licença que restringem alguns usos comerciais.",
          "As ressalvas: a licença não é uma licença de código aberto padrão, a última versão marcada é de março de 2026, nenhum país de sede é informado e a PromptQuorum não testou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README e arquivos de licença.",
          "[Versões](https://github.com/nanbingxyz/5ire/releases) — Histórico de versões e arquivos.",
          "[Site](https://5ire.app) — Recursos, plataformas e provedores.",
          "[Política de privacidade](https://5ire.app/privacy-policy) — Declarações sobre tratamento de dados.",
          "[Termos](https://5ire.app/terms-of-service) — Termos de uso.",
          "[Guia de instalação](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Etapas de instalação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Apps de chat e assistentes de IA local, comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-ar.webp",
    "title": "مراجعة 5ire: مساعد ذكاء اصطناعي لسطح المكتب وعميل MCP مع قاعدة معرفة محلية",
    "seoTitle": "مراجعة 5ire: عميل MCP لسطح المكتب، مجاني، Apache 2.0 معدّل",
    "intro": "5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب على macOS وWindows وLinux. يتصل بمزودين سحابيين وبـ Ollama، ويشغّل الأدوات عبر خوادم MCP، ويحتفظ بقاعدة معرفة محلية. تغطي هذه المراجعة الترخيص والميزات المحلية وبيانات الخصوصية.",
    "metaDescription": "5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب على macOS وWindows وLinux، يدعم Ollama وقاعدة معرفة محلية bge-m3. ترخيص Apache 2.0 معدّل. المصادر مدققة.",
    "twitterDescription": "مراجعة 5ire: عميل MCP مجاني لسطح المكتب مع قاعدة معرفة محلية ودعم Ollama. المصادر مدققة ولم يُختبر عمليًا.",
    "audience": "من يريدون عميل دردشة مجانيًا لسطح المكتب يشغّل أدوات MCP ويبحث في مستنداتهم، ويريدون قراءة الترخيص وشروط الخصوصية قبل التثبيت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "مراجعة 5ire",
      "5ire عميل mcp",
      "مساعد ذكاء اصطناعي لسطح المكتب mcp",
      "5ire ollama",
      "5ire قاعدة معرفة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب على macOS وWindows وLinux، مع قاعدة معرفة محلية.** يعمل مع مزودين سحابيين وOllama، وترخيصه Apache 2.0 معدّل بشروط إضافية للاستخدام التجاري. تستند هذه المراجعة إلى المستودع والموقع وسياسة الخصوصية، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتفظ 5ire بمحادثاتي على جهازي؟",
        "answer": "وفق سياسة الخصوصية، نعم: مفاتيح API وسجلات المحادثات والمطالبات والإشارات المرجعية وقواعد المعرفة وإحصاءات الاستخدام تبقى على الجهاز. أما محتوى الرسائل فيذهب إلى المزود الذي تربطه، وتذكر السياسة Axiom وSentry لتقارير مجهولة للأخطاء والاستخدام مع إمكانية الرفض.",
        "bullets": [
          "مجاني؛ Apache 2.0 معدّل بشروط إضافية للاستخدام التجاري.",
          "macOS وWindows وLinux؛ تحتاج الأدوات إلى Python وNode.js وuv.",
          "آخر إصدار قُرئ: 0.15.4، نُشر في 18 مارس 2026؛ وآخر commit في 10 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على 5ire",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-5ire"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب بشيفرة متاحة، مع قاعدة معرفة محلية ودعم Ollama."
          },
          {
            "type": "plain-terms",
            "text": "تضيف مزودًا أو Ollama وتبدأ الدردشة، ويمكنك ربط خوادم MCP ليستدعي النموذج أدوات مثل الوصول إلى الملفات. تُحوَّل مستندات قاعدة المعرفة إلى متجهات بنموذج محلي وتُخزَّن على جهازك."
          }
        ],
        "items": [
          "الترخيص: Apache 2.0 بشروط إضافية؛ بعض الاستخدامات تتطلب ترخيصًا تجاريًا، مثل خدمة أكثر من 10 مستخدمين بنسخة معدّلة.",
          "المزودون: OpenAI وAzure وAnthropic وGoogle وMistral وDoubao وGrok وDeepSeek وOllama وغيرهم.",
          "قاعدة المعرفة المحلية: تضمينات bge-m3؛ ملفات docx وxlsx وpptx وpdf وtxt وcsv.",
          "سياسة الخصوصية: تبقى البيانات على الجهاز، مع تقارير مجهولة للأخطاء والاستخدام عبر Axiom وSentry.",
          "آخر إصدار قُرئ: 0.15.4 (18 مارس 2026)؛ وللمستودع commits أحدث، آخرها في 10 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على 5ire",
        "content": [
          "**نزّل 5ire من الموقع أو من صفحة الإصدارات على GitHub.** يتضمن الإصدار 0.15.4 صور أقراص macOS لمعالجات Apple Silicon وIntel ومثبّت Windows وملف AppImage للينكس."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[5ire.app](https://5ire.app)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "البند": "ملف الترخيص",
            "الرابط": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "يتطلب استخدام أدوات MCP تثبيت Python وNode.js وuv أولًا؛ ويشرح دليل التثبيت كل خطوة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "5ire"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "5ire": "0.15.4"
          },
          {
            "البند": "تاريخ النشر",
            "5ire": "18 مارس 2026"
          },
          {
            "البند": "آخر commit على main",
            "5ire": "10 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "5ire": "Apache 2.0 معدّل"
          },
          {
            "البند": "المنصات",
            "5ire": "macOS وWindows وLinux"
          },
          {
            "البند": "السعر",
            "5ire": "مجاني؛ التبرع اختياري"
          },
          {
            "البند": "مبني بـ",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "ما الذي يفعله 5ire",
        "content": [
          "**يجمع 5ire بين عميل دردشة متعدد المزودين ودعم أدوات MCP وقاعدة معرفة محلية.** يصفه README بأنه مساعد ذكاء اصطناعي لسطح المكتب متعدد المنصات وعميل MCP.",
          "ومن الميزات الأخرى المذكورة تحليلات الاستخدام لتتبع إنفاق API ومكتبة مطالبات بمتغيرات وإشارات مرجعية للمحادثات وبحث بالكلمات المفتاحية في كل المحادثات.",
          "ويدير المشروع أيضًا دليلًا مجتمعيًا لخوادم MCP باسم MCPSvr ودليلًا للتثبيت بنقرة واحدة للمواقع."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**يستطيع 5ire إنجاز جزء من العمل محليًا، لكن معظم نماذج الدردشة تأتي من المزود الذي تربطه.** تصف الصفحات المقروءة الأجزاء المحلية والسحابية التالية."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المشروع": "مزودون سحابيون أو Ollama",
            "الحد": "إعداد Ollama غير موثق في الصفحات المقروءة"
          },
          {
            "البند": "قاعدة المعرفة",
            "ما يذكره المشروع": "تضمينات bge-m3 ومتجهات مخزّنة محليًا",
            "الحد": "أنواع الملفات المذكورة فقط"
          },
          {
            "البند": "أدوات MCP",
            "ما يذكره المشروع": "تعمل عبر خوادم MCP التي تضيفها",
            "الحد": "تتطلب Python وNode.js وuv"
          },
          {
            "البند": "الترخيص",
            "ما يذكره المشروع": "Apache 2.0 بشروط إضافية",
            "الحد": "ترخيص تجاري لبعض الاستخدامات"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول سياسة الخصوصية إن البيانات تبقى على جهازك، وتذكر خدمتين للتقارير المجهولة.** قرأت PromptQuorum السياسة والشروط في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن مفاتيح API وسجلات المحادثات ومكتبات المطالبات والإشارات المرجعية وقواعد المعرفة وإحصاءات الاستخدام تُحفظ على الجهاز.",
          "تذكر Axiom وSentry لتقارير أخطاء مجهولة الهوية ومقاييس تشغيل دنيا، وتقول إن للمستخدمين الرفض بحظر هذه الطلبات.",
          "لا تعمل النسخ الاحتياطية إلا عند بدئها، وتُشفَّر الإعدادات قبل الرفع، وفق السياسة.",
          "عند تسجيل حساب يُخزَّن بريد إلكتروني وكلمة مرور مجزّأة على خوادم سحابية، وفق السياسة.",
          "لا تذكر السياسة ولا الشروط عنوان شركة أو دولة، لذلك لا تُعرض دولة المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire مقابل البدائل",
        "content": [
          "عملاء الدردشة التاليون لسطح المكتب موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "5ire",
            "اختَرها عندما": "تريد عميل MCP مجانيًا مع قاعدة معرفة محلية",
            "السعر": "مجاني؛ Apache 2.0 معدّل"
          },
          {
            "الأداة": "[DeepChat](/ar/power-local-llm/deepchat-review)",
            "اختَرها عندما": "تريد عميل دردشة لسطح المكتب يدعم MCP بترخيص مفتوح",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختَرها عندما": "تريد دردشة مع المستندات ومساحات عمل مدمجة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اختَرها عندما": "تريد عميلًا يشغّل النماذج بنفسه أيضًا",
            "السعر": "مجاني؛ صيغة من Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل 5ire مجاني؟",
            "a": "نعم. يصفه الموقع وREADME بأنه مجاني والتبرع اختياري. ويحاسب المزودون السحابيون بشكل منفصل إذا استخدمت مفتاح API الخاص بك."
          },
          {
            "q": "ما الترخيص الذي يستخدمه 5ire؟",
            "a": "نسخة معدّلة من Apache 2.0. يمكن استخدام Community Edition وتعديلها وتوزيعها مجانًا بشروط، ويلزم ترخيص تجاري لبعض الاستخدامات، مثل توزيع شيفرة معدّلة على عملاء مؤسسات بأكثر من 10 مستخدمين."
          },
          {
            "q": "هل يدعم 5ire نموذج Ollama؟",
            "a": "نعم، يدرج الموقع Ollama بين المزودين، وتتناول commits حديثة معالجة استدعاءات الأدوات في Ollama. لم تجد PromptQuorum دليل إعداد، لذا راجع التوثيق."
          },
          {
            "q": "هل قاعدة المعرفة محلية؟",
            "a": "وفق README يستخدم 5ire نموذج bge-m3 للتضمين محليًا ويخزّن متجهات المستندات محليًا. وتظل إجابات الدردشة قادمة من مزود النماذج الذي تختاره."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب 5ire من يريدون عميل سطح مكتب مجانيًا مع أدوات MCP وقاعدة معرفة محلية ويقبلون شروط ترخيص تقيّد بعض الاستخدامات التجارية.",
          "التحفظات: الترخيص ليس ترخيصًا مفتوح المصدر قياسيًا، وآخر إصدار موسوم يعود إلى مارس 2026، ولم تُذكر دولة المقر، ولم تختبر PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/nanbingxyz/5ire/releases) — سجل الإصدارات والملفات.",
          "[الموقع](https://5ire.app) — الميزات والمنصات والمزودون.",
          "[سياسة الخصوصية](https://5ire.app/privacy-policy) — بيانات معالجة البيانات.",
          "[الشروط](https://5ire.app/terms-of-service) — شروط الاستخدام.",
          "[دليل التثبيت](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — خطوات التثبيت."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة تطبيقات الدردشة والمساعدين بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/5ire-review-hero-ko.webp",
    "title": "5ire 리뷰: 로컬 지식 베이스를 갖춘 데스크톱 AI 어시스턴트·MCP 클라이언트",
    "seoTitle": "5ire 리뷰: 무료 데스크톱 MCP 클라이언트, 수정 Apache 2.0",
    "intro": "5ire는 macOS, Windows, Linux용 무료 데스크톱 AI 어시스턴트이자 MCP 클라이언트입니다. 클라우드 제공업체와 Ollama에 연결하고, MCP 서버로 도구를 실행하며, 로컬 지식 베이스를 갖추고 있습니다. 이 리뷰는 라이선스, 로컬 기능, 개인정보 관련 설명을 다룹니다.",
    "metaDescription": "5ire는 macOS, Windows, Linux용 무료 데스크톱 AI 어시스턴트 겸 MCP 클라이언트로, Ollama와 로컬 bge-m3 지식 베이스를 지원합니다. 수정 Apache 2.0. 출처 확인 완료.",
    "twitterDescription": "5ire 리뷰: 로컬 지식 베이스와 Ollama를 지원하는 무료 데스크톱 MCP 클라이언트. 출처 확인, 직접 테스트하지 않음.",
    "audience": "MCP 도구를 실행하고 자신의 문서를 검색할 수 있는 무료 데스크톱 채팅 클라이언트를 원하며, 설치 전에 라이선스와 개인정보 조건을 확인하고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "5ire review",
    "targetKeywords": [
      "5ire 리뷰",
      "5ire mcp 클라이언트",
      "데스크톱 ai 어시스턴트 mcp",
      "5ire ollama",
      "5ire 지식 베이스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**5ire는 로컬 지식 베이스를 갖춘 macOS, Windows, Linux용 무료 데스크톱 AI 어시스턴트 겸 MCP 클라이언트입니다.** 클라우드 제공업체와 Ollama를 지원하며, 라이선스는 상업적 사용에 추가 조건이 붙은 수정 Apache 2.0입니다. 이 리뷰는 저장소, 웹사이트, 개인정보 처리방침을 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "5ire는 채팅을 내 컴퓨터에 보관하나요?",
        "answer": "개인정보 처리방침에 따르면 그렇습니다. API 키, 채팅 기록, 프롬프트, 북마크, 지식 베이스, 사용 통계는 기기에 남습니다. 다만 메시지 내용은 연결한 제공업체로 전송되며, 방침은 익명 오류·사용 보고에 Axiom과 Sentry를 쓰고 거부할 수 있다고 밝힙니다.",
        "bullets": [
          "무료이며 상업적 사용에 추가 조건이 있는 수정 Apache 2.0.",
          "macOS, Windows, Linux. 도구에는 Python, Node.js, uv가 필요합니다.",
          "확인한 최신 릴리스: 0.15.4(2026년 3월 18일 공개), 마지막 커밋은 2026년 12월 10일."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "5ire 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-5ire"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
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
            "text": "5ire는 소스가 공개된 무료 데스크톱 AI 어시스턴트 겸 MCP 클라이언트로, 로컬 지식 베이스와 Ollama를 지원합니다."
          },
          {
            "type": "plain-terms",
            "text": "제공업체나 Ollama를 추가해 채팅하고, 원하면 MCP 서버를 연결해 모델이 파일 접근 같은 도구를 호출하게 할 수 있습니다. 지식 베이스에 넣은 문서는 로컬 모델로 임베딩되어 내 컴퓨터에 저장됩니다."
          }
        ],
        "items": [
          "라이선스: 추가 조건이 있는 Apache 2.0. 수정본으로 10명을 넘는 사용자를 지원하는 등 일부 용도에는 상용 라이선스가 필요합니다.",
          "제공업체: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama 등.",
          "로컬 지식 베이스: bge-m3 임베딩, docx, xlsx, pptx, pdf, txt, csv 파일.",
          "개인정보 처리방침: 데이터는 기기에 남으며 익명 오류·사용 보고는 Axiom과 Sentry를 통해 전송됩니다.",
          "확인한 최신 릴리스: 0.15.4(2026년 3월 18일). 저장소에는 더 새로운 커밋이 있으며 마지막은 2026년 12월 10일."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "5ire 받기",
        "content": [
          "**5ire는 웹사이트나 GitHub 릴리스 페이지에서 내려받을 수 있습니다.** 0.15.4 릴리스에는 Apple Silicon과 Intel용 macOS 디스크 이미지, Windows 설치 프로그램, Linux AppImage가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[5ire.app](https://5ire.app)"
          },
          {
            "항목": "다운로드",
            "링크": "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "항목": "설치 안내",
            "링크": "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "항목": "라이선스 파일",
            "링크": "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        "note": "MCP 도구를 쓰려면 먼저 Python, Node.js, uv를 설치해야 하며 설치 안내에 단계가 나와 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "5ire"
        ],
        "rows": [
          {
            "항목": "버전",
            "5ire": "0.15.4"
          },
          {
            "항목": "공개일",
            "5ire": "2026년 3월 18일"
          },
          {
            "항목": "main 마지막 커밋",
            "5ire": "2026년 12월 10일"
          },
          {
            "항목": "라이선스",
            "5ire": "Apache 2.0(수정)"
          },
          {
            "항목": "플랫폼",
            "5ire": "macOS, Windows, Linux"
          },
          {
            "항목": "가격",
            "5ire": "무료, 후원은 선택"
          },
          {
            "항목": "개발 기술",
            "5ire": "Electron"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-5ire",
        "title": "5ire가 하는 일",
        "content": [
          "**5ire는 여러 제공업체를 지원하는 채팅 클라이언트에 MCP 도구와 로컬 지식 베이스를 결합했습니다.** README는 이를 크로스 플랫폼 데스크톱 AI 어시스턴트 겸 MCP 클라이언트라고 설명합니다.",
          "그 밖의 기능으로 API 지출을 추적하는 사용 분석, 변수를 지원하는 프롬프트 라이브러리, 대화 북마크, 모든 채팅에 대한 키워드 검색이 소개됩니다.",
          "프로젝트는 MCP 서버 커뮤니티 디렉터리 MCPSvr와 웹사이트용 원클릭 서버 설치 안내도 운영합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**5ire는 일부 작업을 로컬에서 처리할 수 있지만 대부분의 채팅 모델은 연결한 제공업체에서 옵니다.** 확인한 페이지는 다음의 로컬·클라우드 요소를 설명합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "채팅 모델",
            "프로젝트 설명": "클라우드 제공업체 또는 Ollama",
            "한계": "확인한 페이지에 Ollama 설정 안내 없음"
          },
          {
            "항목": "지식 베이스",
            "프로젝트 설명": "bge-m3 임베딩, 벡터는 로컬 저장",
            "한계": "명시된 파일 형식만"
          },
          {
            "항목": "MCP 도구",
            "프로젝트 설명": "추가한 MCP 서버로 실행",
            "한계": "Python, Node.js, uv 필요"
          },
          {
            "항목": "라이선스",
            "프로젝트 설명": "추가 조건이 있는 Apache 2.0",
            "한계": "일부 용도는 상용 라이선스 필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침은 데이터가 기기에 남는다고 밝히고 익명 보고용 서비스 두 곳을 언급합니다.** PromptQuorum은 2026년 12월 22일에 방침과 약관을 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 API 키, 채팅 기록, 프롬프트 라이브러리, 북마크, 지식 베이스, 사용 통계는 기기에 보관됩니다.",
          "익명화된 오류 보고와 최소한의 운영 지표에 Axiom과 Sentry를 쓰며, 해당 요청을 차단해 거부할 수 있다고 밝힙니다.",
          "방침에 따르면 백업은 사용자가 시작할 때만 실행되고 설정은 업로드 전에 암호화됩니다.",
          "방침에 따르면 계정을 등록하면 이메일 주소와 해시된 비밀번호가 클라우드 서버에 저장됩니다.",
          "방침과 약관 어디에도 회사 주소나 국가가 없어서 본사 국가는 표시하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "5ire와 대안 비교",
        "content": [
          "다음 데스크톱 채팅 클라이언트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "5ire",
            "이럴 때 선택": "로컬 지식 베이스가 있는 무료 MCP 클라이언트를 원할 때",
            "가격": "무료, 수정 Apache 2.0"
          },
          {
            "도구": "[DeepChat](/ko/power-local-llm/deepchat-review)",
            "이럴 때 선택": "MCP를 지원하고 일반적인 오픈 라이선스인 데스크톱 클라이언트를 원할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "워크스페이스가 내장된 문서 채팅을 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델을 직접 실행하기도 하는 클라이언트를 원할 때",
            "가격": "무료, Apache 2.0 변형"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "5ire는 무료인가요?",
            "a": "네. 웹사이트와 README는 무료라고 밝히며 후원은 선택입니다. 본인 API 키를 쓰면 클라우드 제공업체가 별도로 청구합니다."
          },
          {
            "q": "5ire의 라이선스는 무엇인가요?",
            "a": "수정된 Apache 2.0입니다. Community Edition은 조건에 따라 무료로 사용·수정·배포할 수 있고, 10명을 넘는 기업 고객에게 수정 코드를 배포하는 경우처럼 일부 용도에는 상용 라이선스가 필요합니다."
          },
          {
            "q": "5ire는 Ollama를 지원하나요?",
            "a": "네. 웹사이트는 제공업체 목록에 Ollama를 포함하고, 최근 커밋도 Ollama 도구 호출 처리를 다룹니다. PromptQuorum은 설정 안내를 찾지 못했으니 문서를 확인하세요."
          },
          {
            "q": "지식 베이스는 로컬인가요?",
            "a": "README에 따르면 5ire는 bge-m3를 로컬 임베딩 모델로 쓰고 문서 벡터를 로컬에 저장합니다. 채팅 답변은 선택한 모델 제공업체에서 옵니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "5ire는 MCP 도구와 로컬 지식 베이스를 갖춘 무료 데스크톱 클라이언트를 원하고, 일부 상업적 사용을 제한하는 라이선스 조건을 받아들일 수 있는 사용자에게 맞습니다.",
          "유의할 점: 표준 오픈소스 라이선스가 아니고, 태그가 붙은 최신 릴리스가 2026년 3월이며, 본사 국가가 명시되어 있지 않고, PromptQuorum이 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README와 라이선스 파일.",
          "[릴리스](https://github.com/nanbingxyz/5ire/releases) — 릴리스 기록과 배포 파일.",
          "[웹사이트](https://5ire.app) — 기능, 플랫폼, 제공업체.",
          "[개인정보 처리방침](https://5ire.app/privacy-policy) — 데이터 처리 관련 설명.",
          "[이용약관](https://5ire.app/terms-of-service) — 이용약관.",
          "[설치 안내](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — 설치 단계."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅·어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱과 어시스턴트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
