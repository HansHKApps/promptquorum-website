// TypingMind Review: chat front end for your own API keys, with documented connections to Ollama and LM Studio; one-time license
// Slug: typingmind-review
// Facts read 2026-12-24 from typingmind.com (home, buy page), docs.typingmind.com (Ollama, LM Studio, Local AI, HTTPS for the macOS app, static self-host FAQ and package pages, privacy policy updated 2026-09-19, terms of service updated 2026-09-17, pricing article) and feedback.typingmind.com/changelog. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest changelog entry 2026-12-22). HQ flag SG: the terms name Typing Technology Co. Ltd. and are governed by the laws of Singapore (tile hqCountrySource).
// Platform roundups (intake 4b): not applicable, the tile lists no ios/android (phones via PWA only, per the maker's docs).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-en.webp",
    "title": "TypingMind Review: Chat Front End for Your Own API Keys and Model Servers",
    "seoTitle": "TypingMind Review: Chat Client, One-Time License",
    "intro": "TypingMind is a chat front end that works with your own AI provider keys. According to the maker's documentation it also connects to model servers such as Ollama and LM Studio. This review covers the one-time license, what is stored where and the limits of the setup.",
    "metaDescription": "TypingMind is a chat front end for your own API keys, with documented Ollama and LM Studio links and a one-time license from $39. Sources checked.",
    "twitterDescription": "TypingMind review: chat front end for your own API keys, with documented Ollama and LM Studio setup. Sources checked, not hands-on tested.",
    "audience": "People who use several AI providers, want one chat window for them and want to read the maker's storage and license statements before buying.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "typingmind review",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind license",
      "typingmind alternatives"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind is a chat front end that runs in the browser and connects to AI providers with your own API keys.** According to the maker's documentation it can also connect to Ollama, LM Studio and other servers with an OpenAI-compatible endpoint. This review is based on the maker's own pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does TypingMind keep my chats on my own device?",
        "answer": "According to the maker's privacy policy, by default yes: API keys, chat history, prompts and messages are stored in the browser (Local Storage and IndexedDB), and requests go directly from the browser to the AI provider. Cloud sync and the built-in proxy are opt-in.",
        "bullets": [
          "One-time license from $39 (Standard) to $99 (Premium), according to the maker's buy page; the AI providers bill API usage separately.",
          "Web app, with a macOS app and a Setapp version described in the documentation; no model of its own.",
          "Last update read: changelog entry of 22 December 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Storage and Privacy",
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
            "text": "TypingMind is a chat front end sold with a one-time license; the maker's FAQ says it is not open source, and according to the maker it stores data in the browser by default and can connect to Ollama, LM Studio and other model servers."
          },
          {
            "type": "plain-terms",
            "text": "You add API keys from providers such as OpenAI or Anthropic, or point TypingMind at a model server you run yourself, and chat from one window. The documentation states that the model must be served through an OpenAI-compatible endpoint."
          }
        ],
        "items": [
          "License: one-time purchase, per the maker's buy page: Standard $39, Extended $79, Premium $99, Bulk $395 for up to 10 users (read on 24 December 2026).",
          "Models: provider APIs with your own keys, or an OpenAI-compatible endpoint; the documentation covers Ollama, LM Studio and LocalAI.",
          "Storage: per the privacy policy, chats and keys stay in the browser by default; cloud sync and the proxy are opt-in.",
          "macOS and Setapp versions: according to the documentation, plain http requests are blocked, so an HTTPS proxy is needed for a model server.",
          "Last update read: 22 December 2026 (changelog)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get TypingMind",
        "content": [
          "**Use TypingMind in the browser at typingmind.com after buying a license.** The maker's documentation also describes a macOS app, a Setapp version and a static self-host package for license holders."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Item": "Plans and license",
            "Link": "[Buy page](https://www.typingmind.com/buy)"
          },
          {
            "Item": "Ollama guide",
            "Link": "[Ollama setup](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Item": "LM Studio guide",
            "Link": "[LM Studio setup](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Item": "HTTPS for the macOS app",
            "Link": "[HTTPS setup guide](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Item": "Self-host package",
            "Link": "[TypingMind on GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Item": "Terms of service",
            "Link": "[Terms of service](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "Plans and prices are as listed on the buy page on 24 December 2026. API costs and extra cloud storage are not included, according to that page."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "TypingMind"
        ],
        "rows": [
          {
            "Attribute": "Last update",
            "TypingMind": "22 December 2026"
          },
          {
            "Attribute": "Version",
            "TypingMind": "Not shown in entries read"
          },
          {
            "Attribute": "Type",
            "TypingMind": "Chat front end, no model of its own"
          },
          {
            "Attribute": "License",
            "TypingMind": "Not open source (maker's FAQ)"
          },
          {
            "Attribute": "Platform",
            "TypingMind": "Web, macOS app, Setapp, PWA on phones"
          },
          {
            "Attribute": "Price",
            "TypingMind": "One-time, $39 to $99 (maker's buy page)"
          },
          {
            "Attribute": "Devices",
            "TypingMind": "5 per license key (buy page)"
          },
          {
            "Attribute": "Company",
            "TypingMind": "Typing Technology Co. Ltd. (terms: Singapore law)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "What TypingMind Does",
        "content": [
          "**TypingMind is a chat interface that sits in front of other companies' AI models.** Its home page calls it \"The private frontend for AI\"; you bring API keys and the providers bill you directly.",
          "According to the buy page, the plans add features such as agents, plugins, voice input, web search, vision, image generation, text-to-speech, document upload, multi-model chats, projects and MCP, depending on the plan.",
          "A separate product, TypingMind Teams, offers cloud-hosted or self-hosted workspaces for organizations. This review covers the personal license only."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**TypingMind runs no model itself; the models come from the provider you connect or from a server you run.** The pages read describe the following pieces."
        ],
        "columns": [
          "Item",
          "What the maker says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Cloud models",
            "What the maker says": "Your own API keys, direct from the browser",
            "Limit": "Providers bill you separately"
          },
          {
            "Item": "Ollama, LM Studio",
            "What the maker says": "Add Custom Model with the server endpoint",
            "Limit": "Docs call for technical skills"
          },
          {
            "Item": "macOS and Setapp apps",
            "What the maker says": "Apple policy blocks plain http requests",
            "Limit": "HTTPS proxy needed for servers"
          },
          {
            "Item": "Model engine",
            "What the maker says": "Model served via OpenAI-compatible API",
            "Limit": "You run and update the server"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Storage and Privacy",
        "content": [
          "**The privacy policy says data stays in the browser by default and lists three modes: static web app, self-hosted and opt-in cloud.** PromptQuorum read the policy and the terms on 24 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The policy (last updated 19 September 2026) says API keys, chat history, prompts and messages are stored locally in the browser using Local Storage and IndexedDB, and that the maker has no backend server that reads them.",
          "It says requests to AI providers go directly from the browser to the provider; a built-in proxy is opt-in and passes requests through without reading or logging them.",
          "TypingMind Cloud (sync, backup, sharing) is opt-in; the policy says selected chats, prompts, messages, agents and bookmarks are then stored on the maker's servers, encrypted at rest on AWS.",
          "For self-hosted deployments the policy says no data is sent to or accessible by the maker.",
          "The policy lists email address, name, license key, IP address, anonymous crash logs and aggregated website analytics as data collected; data sent to AI providers falls under their policies.",
          "The terms of service name Typing Technology Co. Ltd. and are governed by the laws of Singapore."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind vs. Alternatives",
        "content": [
          "These chat clients are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "License"
        ],
        "rows": [
          {
            "Tool": "TypingMind",
            "Pick it when": "You want a browser-based front end for many providers",
            "License": "Not open source"
          },
          {
            "Tool": "[BoltAI](/power-local-llm/boltai-review)",
            "Pick it when": "You want a native macOS chat client",
            "License": "Closed source"
          },
          {
            "Tool": "[Msty](/power-local-llm/msty-review)",
            "Pick it when": "You want a desktop app for Mac, Windows and Linux",
            "License": "Closed source"
          },
          {
            "Tool": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want an app that can run models itself",
            "License": "Apache 2.0 variant"
          },
          {
            "Tool": "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want an open-license desktop client",
            "License": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does TypingMind run AI models itself?",
            "a": "No. According to the maker's documentation, models come from provider APIs with your own keys, or from an endpoint compatible with the OpenAI API that you run yourself."
          },
          {
            "q": "Can TypingMind connect to Ollama or LM Studio?",
            "a": "Yes, according to the maker's documentation: you open Models, choose Add Custom Model and enter the server endpoint, for example http://localhost:11434/v1/chat/completions for Ollama or http://localhost:1234/v1/chat/completions for LM Studio. Ollama needs its allowed origins set first, and the page says you need some relevant technical skills."
          },
          {
            "q": "Does the macOS app work with these servers?",
            "a": "The documentation says the macOS and Setapp versions block plain http requests because of Apple's security policy, so a local HTTPS proxy is needed. The guide uses Node.js, Homebrew, mkcert and local-ssl-proxy. The web version uses http."
          },
          {
            "q": "What does TypingMind cost?",
            "a": "According to the maker's buy page on 24 December 2026: one-time Standard $39, Extended $79, Premium $99 and Bulk $395 for up to 10 users, with a 14-day money-back guarantee. Each license key works on 5 devices, and API costs and extra cloud storage are not included."
          },
          {
            "q": "Is TypingMind open source?",
            "a": "No. The maker's self-host FAQ says the app is not open-source; the license key only grants permission to deploy the compiled code on your own server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TypingMind suits people who already pay for several AI providers and want one chat window with a one-time license and, according to the maker, the option to connect a model server they run themselves.",
          "The reservations: the maker's FAQ says the app is not open source, using a model server needs technical setup and an HTTPS proxy in the macOS app, and PromptQuorum did not test the app, so speed and quality are unchecked."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Home page and buy page](https://www.typingmind.com/buy) — plans, prices and license FAQ.",
          "[Ollama guide](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — connecting Ollama.",
          "[LM Studio guide](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — connecting LM Studio.",
          "[HTTPS setup guide](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS and Setapp versions.",
          "[Privacy policy](https://docs.typingmind.com/security-and-compliance/privacy-policy) — storage and data handling.",
          "[Terms of service](https://docs.typingmind.com/security-and-compliance/terms-of-service) — company name and governing law.",
          "[Changelog](https://feedback.typingmind.com/changelog) — last update date."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-de.webp",
    "title": "TypingMind Test: Chat-Oberfläche für eigene API-Schlüssel und Modellserver",
    "seoTitle": "TypingMind Test: Chat-Oberfläche mit Einmal-Lizenz",
    "intro": "TypingMind ist eine Chat-Oberfläche, die mit Ihren eigenen API-Schlüsseln von KI-Anbietern arbeitet. Laut der Dokumentation des Herstellers verbindet sie sich auch mit Modellservern wie Ollama und LM Studio. Dieser Test behandelt die Einmal-Lizenz, was wo gespeichert wird und die Grenzen des Aufbaus.",
    "metaDescription": "TypingMind ist eine Chat-Oberfläche für eigene API-Schlüssel mit dokumentierter Ollama- und LM-Studio-Anbindung und Einmal-Lizenz ab 39 $. Quellen geprüft.",
    "twitterDescription": "TypingMind im Test: Chat-Oberfläche für eigene API-Schlüssel mit dokumentierter Ollama- und LM-Studio-Anbindung. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die mehrere KI-Anbieter nutzen, dafür ein gemeinsames Chatfenster wollen und vor dem Kauf die Angaben des Herstellers zu Speicherung und Lizenz lesen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "typingmind test",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind lizenz",
      "typingmind alternativen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind ist eine Chat-Oberfläche, die im Browser läuft und sich mit Ihren eigenen API-Schlüsseln mit KI-Anbietern verbindet.** Laut der Dokumentation des Herstellers kann sie sich auch mit Ollama, LM Studio und anderen Servern mit OpenAI-kompatiblem Endpunkt verbinden. Dieser Test beruht auf den eigenen Seiten des Herstellers, nicht auf praktischen Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Chats bei TypingMind auf meinem eigenen Gerät?",
        "answer": "Laut Datenschutzerklärung des Herstellers standardmäßig ja: API-Schlüssel, Chatverlauf, Prompts und Nachrichten werden im Browser gespeichert (Local Storage und IndexedDB), und Anfragen gehen direkt vom Browser an den KI-Anbieter. Cloud-Sync und der eingebaute Proxy sind optional.",
        "bullets": [
          "Einmal-Lizenz von 39 $ (Standard) bis 99 $ (Premium) laut Kaufseite des Herstellers; die KI-Anbieter berechnen die API-Nutzung gesondert.",
          "Web-App, laut Dokumentation mit macOS-App und Setapp-Version; kein eigenes Modell.",
          "Gelesenes letztes Update: Changelog-Eintrag vom 22. Dezember 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "TypingMind holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Speicherung und Datenschutz",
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
            "text": "TypingMind ist eine Chat-Oberfläche mit Einmal-Lizenz; laut FAQ des Herstellers ist sie nicht Open Source, und laut Hersteller speichert sie Daten standardmäßig im Browser und kann sich mit Ollama, LM Studio und anderen Modellservern verbinden."
          },
          {
            "type": "plain-terms",
            "text": "Sie tragen API-Schlüssel von Anbietern wie OpenAI oder Anthropic ein oder richten TypingMind auf einen Modellserver, den Sie selbst betreiben, und chatten in einem Fenster. Die Dokumentation nennt als Voraussetzung, dass das Modell über einen OpenAI-kompatiblen Endpunkt bereitgestellt wird."
          }
        ],
        "items": [
          "Lizenz: Einmalkauf laut Kaufseite des Herstellers: Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ für bis zu 10 Nutzer (gelesen am 24. Dezember 2026).",
          "Modelle: Anbieter-APIs mit eigenen Schlüsseln oder ein OpenAI-kompatibler Endpunkt; die Dokumentation behandelt Ollama, LM Studio und LocalAI.",
          "Speicherung: laut Datenschutzerklärung bleiben Chats und Schlüssel standardmäßig im Browser; Cloud-Sync und Proxy sind optional.",
          "macOS- und Setapp-Version: laut Dokumentation werden reine http-Anfragen blockiert, daher braucht ein Modellserver einen HTTPS-Proxy.",
          "Gelesenes letztes Update: 22. Dezember 2026 (Changelog)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TypingMind holen",
        "content": [
          "**Nutzen Sie TypingMind nach dem Kauf einer Lizenz im Browser unter typingmind.com.** Die Dokumentation des Herstellers beschreibt außerdem eine macOS-App, eine Setapp-Version und ein statisches Self-Host-Paket für Lizenzinhaber."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Angebot": "Tarife und Lizenz",
            "Link": "[Kaufseite](https://www.typingmind.com/buy)"
          },
          {
            "Angebot": "Ollama-Anleitung",
            "Link": "[Ollama-Einrichtung](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Angebot": "LM-Studio-Anleitung",
            "Link": "[LM-Studio-Einrichtung](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Angebot": "HTTPS für die macOS-App",
            "Link": "[HTTPS-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Angebot": "Self-Host-Paket",
            "Link": "[TypingMind auf GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "Tarife und Preise entsprechen der Kaufseite vom 24. Dezember 2026. API-Kosten und zusätzlicher Cloud-Speicher sind laut dieser Seite nicht enthalten."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "TypingMind"
        ],
        "rows": [
          {
            "Merkmal": "Letztes Update",
            "TypingMind": "22. Dezember 2026"
          },
          {
            "Merkmal": "Version",
            "TypingMind": "In gelesenen Einträgen nicht genannt"
          },
          {
            "Merkmal": "Typ",
            "TypingMind": "Chat-Oberfläche, kein eigenes Modell"
          },
          {
            "Merkmal": "Lizenz",
            "TypingMind": "Laut FAQ nicht Open Source"
          },
          {
            "Merkmal": "Plattform",
            "TypingMind": "Web, macOS-App, Setapp, PWA auf Handys"
          },
          {
            "Merkmal": "Preis",
            "TypingMind": "Einmalig, 39 bis 99 $ (Kaufseite)"
          },
          {
            "Merkmal": "Geräte",
            "TypingMind": "5 pro Lizenzschlüssel (Kaufseite)"
          },
          {
            "Merkmal": "Unternehmen",
            "TypingMind": "Typing Technology Co. Ltd. (AGB: Recht Singapurs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "Was TypingMind kann",
        "content": [
          "**TypingMind ist eine Chat-Oberfläche, die vor den KI-Modellen anderer Unternehmen sitzt.** Die Startseite nennt sie \"The private frontend for AI\"; Sie bringen API-Schlüssel mit, und die Anbieter rechnen direkt mit Ihnen ab.",
          "Laut Kaufseite kommen je nach Tarif Funktionen wie Agenten, Plugins, Spracheingabe, Websuche, Bilderkennung, Bilderzeugung, Sprachausgabe, Dokument-Upload, Multi-Modell-Chats, Projekte und MCP hinzu.",
          "Ein eigenes Produkt, TypingMind Teams, bietet Cloud- oder selbst gehostete Arbeitsbereiche für Organisationen. Dieser Test behandelt nur die persönliche Lizenz."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**TypingMind führt selbst kein Modell aus; die Modelle kommen vom verbundenen Anbieter oder von einem Server, den Sie betreiben.** Die gelesenen Seiten beschreiben folgende Bausteine."
        ],
        "columns": [
          "Baustein",
          "Angabe des Herstellers",
          "Grenze"
        ],
        "rows": [
          {
            "Baustein": "Cloud-Modelle",
            "Angabe des Herstellers": "Eigene API-Schlüssel, direkt aus dem Browser",
            "Grenze": "Anbieter rechnen gesondert ab"
          },
          {
            "Baustein": "Ollama, LM Studio",
            "Angabe des Herstellers": "Custom Model mit Server-Endpunkt hinzufügen",
            "Grenze": "Doku nennt technische Kenntnisse"
          },
          {
            "Baustein": "macOS- und Setapp-App",
            "Angabe des Herstellers": "Apple-Richtlinie blockiert reines http",
            "Grenze": "Für Server HTTPS-Proxy nötig"
          },
          {
            "Baustein": "Modell-Engine",
            "Angabe des Herstellers": "Modell über OpenAI-kompatible API",
            "Grenze": "Server selbst betreiben und pflegen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Speicherung und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung bleiben Daten standardmäßig im Browser; sie nennt drei Modi: statische Web-App, Self-Hosting und optionale Cloud.** PromptQuorum hat Erklärung und Bedingungen am 24. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Die Erklärung (Stand 19. September 2026) sagt, API-Schlüssel, Chatverlauf, Prompts und Nachrichten würden lokal im Browser über Local Storage und IndexedDB gespeichert, und der Hersteller habe keinen Backend-Server, der sie liest.",
          "Anfragen an KI-Anbieter gehen laut Erklärung direkt vom Browser zum Anbieter; ein eingebauter Proxy ist optional und leitet Anfragen weiter, ohne sie zu lesen oder zu protokollieren.",
          "TypingMind Cloud (Sync, Backup, Teilen) ist optional; laut Erklärung liegen dann ausgewählte Chats, Prompts, Nachrichten, Agenten und Lesezeichen auf Servern des Herstellers, bei AWS im Ruhezustand verschlüsselt.",
          "Bei selbst gehosteten Installationen werden laut Erklärung keine Daten an den Hersteller übertragen oder für ihn zugänglich.",
          "Als erhobene Daten nennt die Erklärung E-Mail-Adresse, Name, Lizenzschlüssel, IP-Adresse, anonyme Absturzberichte und aggregierte Website-Statistiken; an KI-Anbieter gesendete Daten unterliegen deren Richtlinien.",
          "Die Nutzungsbedingungen nennen Typing Technology Co. Ltd. und unterliegen dem Recht Singapurs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind im Vergleich",
        "content": [
          "Diese Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen Sie es, wenn",
          "Lizenz"
        ],
        "rows": [
          {
            "Tool": "TypingMind",
            "Wählen Sie es, wenn": "Sie eine Browser-Oberfläche für viele Anbieter wollen",
            "Lizenz": "Nicht Open Source"
          },
          {
            "Tool": "[BoltAI](/de/power-local-llm/boltai-review)",
            "Wählen Sie es, wenn": "Sie einen nativen macOS-Chat-Client wollen",
            "Lizenz": "Closed Source"
          },
          {
            "Tool": "[Msty](/de/power-local-llm/msty-review)",
            "Wählen Sie es, wenn": "Sie eine Desktop-App für Mac, Windows und Linux wollen",
            "Lizenz": "Closed Source"
          },
          {
            "Tool": "[Jan](/de/power-local-llm/jan-review)",
            "Wählen Sie es, wenn": "Sie eine App wollen, die Modelle selbst ausführen kann",
            "Lizenz": "Apache-2.0-Variante"
          },
          {
            "Tool": "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen Sie es, wenn": "Sie einen Desktop-Client mit offener Lizenz wollen",
            "Lizenz": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Führt TypingMind KI-Modelle selbst aus?",
            "a": "Nein. Laut Dokumentation des Herstellers kommen die Modelle über Anbieter-APIs mit eigenen Schlüsseln oder von einem Endpunkt, der mit der OpenAI-API kompatibel ist und den Sie selbst betreiben."
          },
          {
            "q": "Kann sich TypingMind mit Ollama oder LM Studio verbinden?",
            "a": "Ja, laut Dokumentation des Herstellers: Sie öffnen Models, wählen Add Custom Model und tragen den Server-Endpunkt ein, zum Beispiel http://localhost:11434/v1/chat/completions für Ollama oder http://localhost:1234/v1/chat/completions für LM Studio. Bei Ollama müssen zuerst die erlaubten Origins gesetzt werden, und die Seite verlangt einige technische Kenntnisse."
          },
          {
            "q": "Funktioniert die macOS-App mit diesen Servern?",
            "a": "Laut Dokumentation blockieren die macOS- und die Setapp-Version wegen der Sicherheitsrichtlinie von Apple reine http-Anfragen, daher ist ein HTTPS-Proxy auf Ihrem Rechner nötig. Die Anleitung nutzt Node.js, Homebrew, mkcert und local-ssl-proxy. Die Web-Version verwendet http."
          },
          {
            "q": "Was kostet TypingMind?",
            "a": "Laut Kaufseite des Herstellers vom 24. Dezember 2026: einmalig Standard 39 $, Extended 79 $, Premium 99 $ und Bulk 395 $ für bis zu 10 Nutzer, mit 14 Tagen Geld-zurück-Garantie. Jeder Lizenzschlüssel gilt für 5 Geräte; API-Kosten und zusätzlicher Cloud-Speicher sind nicht enthalten."
          },
          {
            "q": "Ist TypingMind Open Source?",
            "a": "Nein. Die Self-Host-FAQ des Herstellers sagt, die App sei nicht Open Source; der Lizenzschlüssel erlaubt nur, den kompilierten Code auf dem eigenen Server bereitzustellen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "TypingMind passt zu Menschen, die bereits mehrere KI-Anbieter bezahlen und ein gemeinsames Chatfenster mit Einmal-Lizenz wollen und, laut Hersteller, einen selbst betriebenen Modellserver anbinden können.",
          "Die Vorbehalte: Laut FAQ des Herstellers ist die App nicht Open Source, ein Modellserver braucht technische Einrichtung und in der macOS-App einen HTTPS-Proxy, und PromptQuorum hat die App nicht getestet, daher sind Tempo und Qualität ungeprüft."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Startseite und Kaufseite](https://www.typingmind.com/buy) — Tarife, Preise und Lizenz-FAQ.",
          "[Ollama-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollama anbinden.",
          "[LM-Studio-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studio anbinden.",
          "[HTTPS-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS- und Setapp-Version.",
          "[Datenschutzerklärung](https://docs.typingmind.com/security-and-compliance/privacy-policy) — Speicherung und Datenverarbeitung.",
          "[Nutzungsbedingungen](https://docs.typingmind.com/security-and-compliance/terms-of-service) — Firmenname und anwendbares Recht.",
          "[Changelog](https://feedback.typingmind.com/changelog) — Datum des letzten Updates."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Chats und Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-es.webp",
    "title": "Reseña de TypingMind: interfaz de chat para tus claves de API y servidores de modelos",
    "seoTitle": "Reseña de TypingMind: cliente de chat, licencia única",
    "intro": "TypingMind es una interfaz de chat que funciona con tus propias claves de proveedores de IA. Según la documentación del fabricante, también se conecta a servidores de modelos como Ollama y LM Studio. Esta reseña cubre la licencia única, qué se guarda y dónde, y los límites de la configuración.",
    "metaDescription": "TypingMind es una interfaz de chat para tus claves de API, con conexiones documentadas a Ollama y LM Studio y licencia única desde 39 $. Fuentes revisadas.",
    "twitterDescription": "Reseña de TypingMind: interfaz de chat para tus claves de API con configuración documentada de Ollama y LM Studio. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que usan varios proveedores de IA, quieren una sola ventana de chat y desean leer las declaraciones del fabricante sobre almacenamiento y licencia antes de comprar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "reseña typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licencia typingmind",
      "alternativas typingmind"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind es una interfaz de chat que funciona en el navegador y se conecta a proveedores de IA con tus propias claves de API.** Según la documentación del fabricante, también puede conectarse a Ollama, LM Studio y otros servidores con un endpoint compatible con OpenAI. Esta reseña se basa en las páginas del propio fabricante, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿TypingMind guarda mis chats en mi propio dispositivo?",
        "answer": "Según la política de privacidad del fabricante, por defecto sí: las claves de API, el historial, los prompts y los mensajes se guardan en el navegador (Local Storage e IndexedDB) y las solicitudes van directamente del navegador al proveedor de IA. La sincronización en la nube y el proxy integrado son opcionales.",
        "bullets": [
          "Licencia única de 39 $ (Standard) a 99 $ (Premium) según la página de compra del fabricante; los proveedores de IA cobran la API aparte.",
          "Aplicación web, con una app para macOS y una versión de Setapp descritas en la documentación; sin modelo propio.",
          "Última actualización leída: entrada del registro de cambios del 22 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo conseguir TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Almacenamiento y privacidad",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TypingMind es una interfaz de chat que se vende con licencia única; las preguntas frecuentes del fabricante dicen que no es de código abierto y, según el fabricante, guarda los datos en el navegador por defecto y puede conectarse a Ollama, LM Studio y otros servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Añades claves de API de proveedores como OpenAI o Anthropic, o apuntas TypingMind a un servidor de modelos que ejecutas tú mismo, y chateas desde una sola ventana. La documentación indica que el modelo debe servirse mediante un endpoint compatible con OpenAI."
          }
        ],
        "items": [
          "Licencia: compra única según la página de compra del fabricante: Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ para hasta 10 usuarios (leído el 24 de diciembre de 2026).",
          "Modelos: API de proveedores con tus claves, o un endpoint compatible con OpenAI; la documentación cubre Ollama, LM Studio y LocalAI.",
          "Almacenamiento: según la política de privacidad, los chats y las claves quedan en el navegador por defecto; la sincronización en la nube y el proxy son opcionales.",
          "Versiones de macOS y Setapp: según la documentación, se bloquean las solicitudes http simples, así que un servidor de modelos necesita un proxy HTTPS.",
          "Última actualización leída: 22 de diciembre de 2026 (registro de cambios)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguir TypingMind",
        "content": [
          "**Usa TypingMind en el navegador en typingmind.com tras comprar una licencia.** La documentación del fabricante también describe una app para macOS, una versión de Setapp y un paquete estático de autoalojamiento para quien tiene licencia."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Elemento": "Planes y licencia",
            "Enlace": "[Página de compra](https://www.typingmind.com/buy)"
          },
          {
            "Elemento": "Guía de Ollama",
            "Enlace": "[Configuración de Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Elemento": "Guía de LM Studio",
            "Enlace": "[Configuración de LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Elemento": "HTTPS para la app de macOS",
            "Enlace": "[Guía de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Elemento": "Paquete de autoalojamiento",
            "Enlace": "[TypingMind en GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Elemento": "Términos del servicio",
            "Enlace": "[Términos del servicio](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "Los planes y precios son los de la página de compra del 24 de diciembre de 2026. Según esa página, no incluyen los costes de API ni el almacenamiento adicional en la nube."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "TypingMind"
        ],
        "rows": [
          {
            "Atributo": "Última actualización",
            "TypingMind": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Versión",
            "TypingMind": "No figura en las entradas leídas"
          },
          {
            "Atributo": "Tipo",
            "TypingMind": "Interfaz de chat, sin modelo propio"
          },
          {
            "Atributo": "Licencia",
            "TypingMind": "No es código abierto (FAQ)"
          },
          {
            "Atributo": "Plataforma",
            "TypingMind": "Web, app macOS, Setapp, PWA en móvil"
          },
          {
            "Atributo": "Precio",
            "TypingMind": "Único, de 39 a 99 $ (página de compra)"
          },
          {
            "Atributo": "Dispositivos",
            "TypingMind": "5 por clave de licencia (compra)"
          },
          {
            "Atributo": "Empresa",
            "TypingMind": "Typing Technology Co. Ltd. (ley de Singapur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "Qué hace TypingMind",
        "content": [
          "**TypingMind es una interfaz de chat que se sitúa delante de los modelos de IA de otras empresas.** Su página de inicio la llama \"The private frontend for AI\"; tú aportas las claves de API y los proveedores te cobran directamente.",
          "Según la página de compra, los planes añaden, según el caso, agentes, plugins, entrada de voz, búsqueda web, visión, generación de imágenes, texto a voz, subida de documentos, chats multimodelo, proyectos y MCP.",
          "Un producto aparte, TypingMind Teams, ofrece espacios de trabajo alojados en la nube o autoalojados para organizaciones. Esta reseña cubre solo la licencia personal."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**TypingMind no ejecuta ningún modelo por sí mismo; los modelos vienen del proveedor que conectas o de un servidor que ejecutas tú.** Las páginas leídas describen las siguientes piezas."
        ],
        "columns": [
          "Elemento",
          "Según el fabricante",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos en la nube",
            "Según el fabricante": "Tus claves de API, directo desde el navegador",
            "Límite": "Los proveedores cobran aparte"
          },
          {
            "Elemento": "Ollama, LM Studio",
            "Según el fabricante": "Añadir modelo personalizado con el endpoint",
            "Límite": "La doc pide conocimientos técnicos"
          },
          {
            "Elemento": "Apps macOS y Setapp",
            "Según el fabricante": "Política de Apple bloquea http simple",
            "Límite": "Servidores necesitan proxy HTTPS"
          },
          {
            "Elemento": "Motor del modelo",
            "Según el fabricante": "Modelo servido por API compatible OpenAI",
            "Límite": "Tú ejecutas y actualizas el servidor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Almacenamiento y privacidad",
        "content": [
          "**La política de privacidad dice que los datos se quedan en el navegador por defecto y distingue tres modos: aplicación web estática, autoalojamiento y nube opcional.** PromptQuorum leyó la política y los términos el 24 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política (última actualización: 19 de septiembre de 2026) dice que las claves de API, el historial, los prompts y los mensajes se guardan localmente en el navegador mediante Local Storage e IndexedDB, y que el fabricante no tiene un servidor backend que los lea.",
          "Según la política, las solicitudes a los proveedores de IA van directamente del navegador al proveedor; un proxy integrado es opcional y reenvía las solicitudes sin leerlas ni registrarlas.",
          "TypingMind Cloud (sincronización, copia de seguridad, compartir) es opcional; según la política, entonces se guardan en servidores del fabricante los chats, prompts, mensajes, agentes y marcadores seleccionados, cifrados en reposo en AWS.",
          "Para despliegues autoalojados, la política dice que no se envían datos al fabricante ni son accesibles para él.",
          "La política enumera correo electrónico, nombre, clave de licencia, dirección IP, registros anónimos de fallos y analítica agregada del sitio como datos recogidos; los datos enviados a los proveedores de IA se rigen por las políticas de estos.",
          "Los términos del servicio nombran a Typing Technology Co. Ltd. y se rigen por las leyes de Singapur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind frente a alternativas",
        "content": [
          "Estos clientes de chat también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Licencia"
        ],
        "rows": [
          {
            "Herramienta": "TypingMind",
            "Elígela si": "Quieres una interfaz web para muchos proveedores",
            "Licencia": "No es código abierto"
          },
          {
            "Herramienta": "[BoltAI](/es/power-local-llm/boltai-review)",
            "Elígela si": "Quieres un cliente de chat nativo para macOS",
            "Licencia": "Código cerrado"
          },
          {
            "Herramienta": "[Msty](/es/power-local-llm/msty-review)",
            "Elígela si": "Quieres una app para Mac, Windows y Linux",
            "Licencia": "Código cerrado"
          },
          {
            "Herramienta": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "Quieres una app que pueda ejecutar modelos",
            "Licencia": "Variante de Apache 2.0"
          },
          {
            "Herramienta": "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela si": "Quieres un cliente de escritorio con licencia abierta",
            "Licencia": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TypingMind ejecuta modelos de IA por sí mismo?",
            "a": "No. Según la documentación del fabricante, los modelos vienen de API de proveedores con tus claves, o de un endpoint compatible con la API de OpenAI que ejecutas tú."
          },
          {
            "q": "¿Puede TypingMind conectarse a Ollama o LM Studio?",
            "a": "Sí, según la documentación del fabricante: abres Models, eliges Add Custom Model e introduces el endpoint del servidor, por ejemplo http://localhost:11434/v1/chat/completions para Ollama o http://localhost:1234/v1/chat/completions para LM Studio. En Ollama primero hay que definir los orígenes permitidos, y la página pide algunos conocimientos técnicos."
          },
          {
            "q": "¿Funciona la app de macOS con estos servidores?",
            "a": "La documentación dice que las versiones de macOS y Setapp bloquean las solicitudes http simples por la política de seguridad de Apple, así que hace falta un proxy HTTPS en tu equipo. La guía usa Node.js, Homebrew, mkcert y local-ssl-proxy. La versión web usa http."
          },
          {
            "q": "¿Cuánto cuesta TypingMind?",
            "a": "Según la página de compra del fabricante del 24 de diciembre de 2026: pago único de Standard 39 $, Extended 79 $, Premium 99 $ y Bulk 395 $ para hasta 10 usuarios, con garantía de devolución de 14 días. Cada clave de licencia sirve para 5 dispositivos; los costes de API y el almacenamiento adicional en la nube no están incluidos."
          },
          {
            "q": "¿TypingMind es de código abierto?",
            "a": "No. Las preguntas frecuentes de autoalojamiento del fabricante dicen que la app no es de código abierto; la clave de licencia solo permite desplegar el código compilado en tu propio servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "TypingMind encaja con quienes ya pagan varios proveedores de IA y quieren una sola ventana de chat con licencia única y, según el fabricante, la opción de conectar un servidor de modelos que ejecutan ellos mismos.",
          "Las reservas: las preguntas frecuentes del fabricante dicen que la app no es de código abierto, usar un servidor de modelos requiere configuración técnica y un proxy HTTPS en la app de macOS, y PromptQuorum no probó la app, así que la velocidad y la calidad no están comprobadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio y de compra](https://www.typingmind.com/buy) — planes, precios y preguntas sobre la licencia.",
          "[Guía de Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — conectar Ollama.",
          "[Guía de LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — conectar LM Studio.",
          "[Guía de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versiones de macOS y Setapp.",
          "[Política de privacidad](https://docs.typingmind.com/security-and-compliance/privacy-policy) — almacenamiento y tratamiento de datos.",
          "[Términos del servicio](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nombre de la empresa y ley aplicable.",
          "[Registro de cambios](https://feedback.typingmind.com/changelog) — fecha de la última actualización."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Chats y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-fr.webp",
    "title": "Test de TypingMind : interface de chat pour vos clés d’API et serveurs de modèles",
    "seoTitle": "Test de TypingMind : client de chat, licence unique",
    "intro": "TypingMind est une interface de chat qui fonctionne avec vos propres clés d’API de fournisseurs d’IA. Selon la documentation de l’éditeur, elle se connecte aussi à des serveurs de modèles comme Ollama et LM Studio. Ce test couvre la licence unique, ce qui est stocké où et les limites de la configuration.",
    "metaDescription": "TypingMind est une interface de chat pour vos clés d’API, avec connexions Ollama et LM Studio documentées et licence unique dès 39 $. Sources vérifiées.",
    "twitterDescription": "Test de TypingMind : interface de chat pour vos clés d’API, avec configuration Ollama et LM Studio documentée. Sources vérifiées, non testé en pratique.",
    "audience": "Les personnes qui utilisent plusieurs fournisseurs d’IA, veulent une seule fenêtre de chat et souhaitent lire les déclarations de l’éditeur sur le stockage et la licence avant d’acheter.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "test typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licence typingmind",
      "alternatives typingmind"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind est une interface de chat qui fonctionne dans le navigateur et se connecte aux fournisseurs d’IA avec vos propres clés d’API.** Selon la documentation de l’éditeur, elle peut aussi se connecter à Ollama, LM Studio et à d’autres serveurs dotés d’un point d’accès compatible OpenAI. Ce test repose sur les pages de l’éditeur, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "TypingMind garde-t-il mes conversations sur mon propre appareil ?",
        "answer": "Selon la politique de confidentialité de l’éditeur, oui par défaut : les clés d’API, l’historique, les prompts et les messages sont stockés dans le navigateur (Local Storage et IndexedDB), et les requêtes vont directement du navigateur au fournisseur d’IA. La synchronisation cloud et le proxy intégré sont facultatifs.",
        "bullets": [
          "Licence unique de 39 $ (Standard) à 99 $ (Premium) selon la page d’achat de l’éditeur ; les fournisseurs facturent l’usage de l’API séparément.",
          "Application web, avec une application macOS et une version Setapp décrites dans la documentation ; pas de modèle propre.",
          "Dernière mise à jour lue : entrée du journal des modifications du 22 décembre 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’application",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Stockage et confidentialité",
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
        "label": "Pour aller plus loin",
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
            "text": "TypingMind est une interface de chat vendue avec une licence unique ; la FAQ de l’éditeur indique qu’elle n’est pas open source, et selon l’éditeur elle stocke les données dans le navigateur par défaut et peut se connecter à Ollama, LM Studio et à d’autres serveurs de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez des clés d’API de fournisseurs comme OpenAI ou Anthropic, ou vous pointez TypingMind vers un serveur de modèles que vous faites tourner vous-même, puis vous discutez dans une seule fenêtre. La documentation précise que le modèle doit être servi par un point d’accès compatible OpenAI."
          }
        ],
        "items": [
          "Licence : achat unique selon la page d’achat de l’éditeur : Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ jusqu’à 10 utilisateurs (lu le 24 décembre 2026).",
          "Modèles : API de fournisseurs avec vos clés, ou point d’accès compatible OpenAI ; la documentation traite Ollama, LM Studio et LocalAI.",
          "Stockage : selon la politique de confidentialité, conversations et clés restent dans le navigateur par défaut ; synchronisation cloud et proxy sont facultatifs.",
          "Versions macOS et Setapp : selon la documentation, les requêtes http simples sont bloquées, un proxy HTTPS est donc nécessaire pour un serveur de modèles.",
          "Dernière mise à jour lue : 22 décembre 2026 (journal des modifications) ."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir TypingMind",
        "content": [
          "**Utilisez TypingMind dans le navigateur sur typingmind.com après l’achat d’une licence.** La documentation de l’éditeur décrit aussi une application macOS, une version Setapp et un paquet d’auto-hébergement statique pour les titulaires d’une licence."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Élément": "Offres et licence",
            "Lien": "[Page d’achat](https://www.typingmind.com/buy)"
          },
          {
            "Élément": "Guide Ollama",
            "Lien": "[Configuration Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Élément": "Guide LM Studio",
            "Lien": "[Configuration LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Élément": "HTTPS pour l’application macOS",
            "Lien": "[Guide HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Élément": "Paquet d’auto-hébergement",
            "Lien": "[TypingMind sur GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[Conditions d’utilisation](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "Les offres et prix sont ceux de la page d’achat du 24 décembre 2026. Les coûts d’API et le stockage cloud supplémentaire ne sont pas inclus, selon cette page."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "TypingMind"
        ],
        "rows": [
          {
            "Critère": "Dernière mise à jour",
            "TypingMind": "22 décembre 2026"
          },
          {
            "Critère": "Version",
            "TypingMind": "Absente des entrées lues"
          },
          {
            "Critère": "Type",
            "TypingMind": "Interface de chat, pas de modèle propre"
          },
          {
            "Critère": "Licence",
            "TypingMind": "Pas open source (FAQ éditeur)"
          },
          {
            "Critère": "Plateforme",
            "TypingMind": "Web, app macOS, Setapp, PWA mobile"
          },
          {
            "Critère": "Prix",
            "TypingMind": "Unique, 39 à 99 $ (page d’achat)"
          },
          {
            "Critère": "Appareils",
            "TypingMind": "5 par clé de licence (page d’achat)"
          },
          {
            "Critère": "Société",
            "TypingMind": "Typing Technology Co. Ltd. (droit de Singapour)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "Ce que fait TypingMind",
        "content": [
          "**TypingMind est une interface de chat placée devant les modèles d’IA d’autres entreprises.** Sa page d’accueil la décrit comme « The private frontend for AI » ; vous apportez vos clés d’API et les fournisseurs vous facturent directement.",
          "Selon la page d’achat, les offres ajoutent selon le cas des agents, des plugins, la saisie vocale, la recherche web, la vision, la génération d’images, la synthèse vocale, l’import de documents, les chats multi-modèles, les projets et MCP.",
          "Un produit distinct, TypingMind Teams, propose des espaces de travail hébergés dans le cloud ou auto-hébergés pour les organisations. Ce test ne couvre que la licence personnelle."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**TypingMind n’exécute aucun modèle lui-même ; les modèles viennent du fournisseur connecté ou d’un serveur que vous faites tourner.** Les pages lues décrivent les éléments suivants."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles cloud",
            "Selon l’éditeur": "Vos clés d’API, directement du navigateur",
            "Limite": "Facturation séparée des fournisseurs"
          },
          {
            "Élément": "Ollama, LM Studio",
            "Selon l’éditeur": "Ajouter un modèle perso avec l’adresse du serveur",
            "Limite": "Docs : compétences techniques requises"
          },
          {
            "Élément": "Apps macOS et Setapp",
            "Selon l’éditeur": "Règle Apple : http simple bloqué",
            "Limite": "Proxy HTTPS requis pour un serveur"
          },
          {
            "Élément": "Moteur de modèle",
            "Selon l’éditeur": "Modèle servi via API compatible OpenAI",
            "Limite": "Vous gérez et mettez à jour le serveur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Stockage et confidentialité",
        "content": [
          "**La politique de confidentialité indique que les données restent dans le navigateur par défaut et distingue trois modes : application web statique, auto-hébergement et cloud facultatif.** PromptQuorum a lu la politique et les conditions le 24 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique (dernière mise à jour le 19 septembre 2026) indique que les clés d’API, l’historique, les prompts et les messages sont stockés localement dans le navigateur via Local Storage et IndexedDB, et que l’éditeur n’a pas de serveur backend qui les lit.",
          "Elle indique que les requêtes vers les fournisseurs d’IA vont directement du navigateur au fournisseur ; un proxy intégré est facultatif et transmet les requêtes sans les lire ni les journaliser.",
          "TypingMind Cloud (synchronisation, sauvegarde, partage) est facultatif ; selon la politique, des conversations, prompts, messages, agents et favoris choisis sont alors stockés sur les serveurs de l’éditeur, chiffrés au repos sur AWS.",
          "Pour les déploiements auto-hébergés, la politique indique qu’aucune donnée n’est envoyée à l’éditeur ni accessible par lui.",
          "La politique cite adresse e-mail, nom, clé de licence, adresse IP, journaux de plantage anonymes et statistiques agrégées du site comme données collectées ; les données envoyées aux fournisseurs d’IA relèvent de leurs politiques.",
          "Les conditions d’utilisation nomment Typing Technology Co. Ltd. et sont régies par le droit de Singapour."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind face aux alternatives",
        "content": [
          "Ces clients de chat figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Licence"
        ],
        "rows": [
          {
            "Outil": "TypingMind",
            "À choisir si": "Vous voulez une interface web pour de nombreux fournisseurs",
            "Licence": "Pas open source"
          },
          {
            "Outil": "[BoltAI](/fr/power-local-llm/boltai-review)",
            "À choisir si": "Vous voulez un client de chat natif macOS",
            "Licence": "Code fermé"
          },
          {
            "Outil": "[Msty](/fr/power-local-llm/msty-review)",
            "À choisir si": "Vous voulez une appli pour Mac, Windows et Linux",
            "Licence": "Code fermé"
          },
          {
            "Outil": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez une appli qui peut exécuter des modèles",
            "Licence": "Variante Apache 2.0"
          },
          {
            "Outil": "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de bureau sous licence ouverte",
            "Licence": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TypingMind exécute-t-il lui-même des modèles d’IA ?",
            "a": "Non. Selon la documentation de l’éditeur, les modèles viennent d’API de fournisseurs avec vos clés, ou d’un point d’accès compatible avec l’API OpenAI que vous faites tourner vous-même."
          },
          {
            "q": "TypingMind peut-il se connecter à Ollama ou LM Studio ?",
            "a": "Oui, selon la documentation de l’éditeur : vous ouvrez Models, choisissez Add Custom Model et saisissez l’adresse du serveur, par exemple http://localhost:11434/v1/chat/completions pour Ollama ou http://localhost:1234/v1/chat/completions pour LM Studio. Ollama exige d’abord de définir les origines autorisées, et la page demande quelques compétences techniques."
          },
          {
            "q": "L’application macOS fonctionne-t-elle avec ces serveurs ?",
            "a": "La documentation indique que les versions macOS et Setapp bloquent les requêtes http simples à cause de la politique de sécurité d’Apple ; un proxy HTTPS sur votre ordinateur est donc nécessaire. Le guide utilise Node.js, Homebrew, mkcert et local-ssl-proxy. La version web utilise http."
          },
          {
            "q": "Combien coûte TypingMind ?",
            "a": "Selon la page d’achat de l’éditeur du 24 décembre 2026 : paiement unique Standard 39 $, Extended 79 $, Premium 99 $ et Bulk 395 $ jusqu’à 10 utilisateurs, avec garantie de remboursement de 14 jours. Chaque clé de licence fonctionne sur 5 appareils ; les coûts d’API et le stockage cloud supplémentaire ne sont pas inclus."
          },
          {
            "q": "TypingMind est-il open source ?",
            "a": "Non. La FAQ d’auto-hébergement de l’éditeur indique que l’application n’est pas open source ; la clé de licence autorise seulement à déployer le code compilé sur votre propre serveur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TypingMind convient aux personnes qui paient déjà plusieurs fournisseurs d’IA et veulent une seule fenêtre de chat avec une licence unique et, selon l’éditeur, la possibilité de connecter un serveur de modèles qu’elles font tourner elles-mêmes.",
          "Les réserves : la FAQ de l’éditeur indique que l’application n’est pas open source, utiliser un serveur de modèles demande une configuration technique et un proxy HTTPS dans l’application macOS, et PromptQuorum n’a pas testé l’application ; vitesse et qualité ne sont donc pas vérifiées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil et page d’achat](https://www.typingmind.com/buy) — offres, prix et FAQ de licence.",
          "[Guide Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — connecter Ollama.",
          "[Guide LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — connecter LM Studio.",
          "[Guide HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versions macOS et Setapp.",
          "[Politique de confidentialité](https://docs.typingmind.com/security-and-compliance/privacy-policy) — stockage et traitement des données.",
          "[Conditions d’utilisation](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nom de la société et droit applicable.",
          "[Journal des modifications](https://feedback.typingmind.com/changelog) — date de la dernière mise à jour."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Chats et assistants d’IA locale comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de chat et assistants côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-pt.webp",
    "title": "Análise do TypingMind: interface de chat para suas chaves de API e servidores de modelos",
    "seoTitle": "Análise do TypingMind: cliente de chat, licença única",
    "intro": "O TypingMind é uma interface de chat que funciona com as suas próprias chaves de provedores de IA. Segundo a documentação do fabricante, ele também se conecta a servidores de modelos como Ollama e LM Studio. Esta análise cobre a licença única, o que é armazenado e onde, e os limites da configuração.",
    "metaDescription": "O TypingMind é uma interface de chat para suas chaves de API, com Ollama e LM Studio documentados e licença única a partir de US$ 39. Fontes verificadas.",
    "twitterDescription": "Análise do TypingMind: interface de chat para suas chaves de API, com configuração documentada de Ollama e LM Studio. Fontes verificadas, sem testes práticos.",
    "audience": "Pessoas que usam vários provedores de IA, querem uma única janela de chat e desejam ler as declarações do fabricante sobre armazenamento e licença antes de comprar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "análise typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licença typingmind",
      "alternativas typingmind"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O TypingMind é uma interface de chat que roda no navegador e se conecta a provedores de IA com as suas próprias chaves de API.** Segundo a documentação do fabricante, ele também pode se conectar a Ollama, LM Studio e outros servidores com endpoint compatível com a OpenAI. Esta análise se baseia nas páginas do próprio fabricante, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O TypingMind guarda meus chats no meu próprio dispositivo?",
        "answer": "Segundo a política de privacidade do fabricante, por padrão sim: chaves de API, histórico, prompts e mensagens ficam no navegador (Local Storage e IndexedDB), e as solicitações vão direto do navegador ao provedor de IA. A sincronização na nuvem e o proxy embutido são opcionais.",
        "bullets": [
          "Licença única de US$ 39 (Standard) a US$ 99 (Premium), segundo a página de compra do fabricante; os provedores de IA cobram a API à parte.",
          "Aplicativo web, com app para macOS e versão Setapp descritos na documentação; sem modelo próprio.",
          "Última atualização lida: entrada do registro de alterações de 22 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "Resumo rápido",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Armazenamento e privacidade",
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
        "label": "Leitura relacionada",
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
            "text": "O TypingMind é uma interface de chat vendida com licença única; as perguntas frequentes do fabricante dizem que não é de código aberto e, segundo o fabricante, guarda os dados no navegador por padrão e pode se conectar a Ollama, LM Studio e outros servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona chaves de API de provedores como OpenAI ou Anthropic, ou aponta o TypingMind para um servidor de modelos que você mesmo executa, e conversa em uma única janela. A documentação informa que o modelo precisa ser servido por um endpoint compatível com a OpenAI."
          }
        ],
        "items": [
          "Licença: compra única segundo a página de compra do fabricante: Standard US$ 39, Extended US$ 79, Premium US$ 99, Bulk US$ 395 para até 10 usuários (lido em 24 de dezembro de 2026).",
          "Modelos: APIs de provedores com suas chaves, ou um endpoint compatível com a OpenAI; a documentação cobre Ollama, LM Studio e LocalAI.",
          "Armazenamento: segundo a política de privacidade, chats e chaves ficam no navegador por padrão; sincronização na nuvem e proxy são opcionais.",
          "Versões para macOS e Setapp: segundo a documentação, solicitações http simples são bloqueadas, então um servidor de modelos precisa de um proxy HTTPS.",
          "Última atualização lida: 22 de dezembro de 2026 (registro de alterações)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o TypingMind",
        "content": [
          "**Use o TypingMind no navegador em typingmind.com depois de comprar uma licença.** A documentação do fabricante também descreve um app para macOS, uma versão Setapp e um pacote estático de hospedagem própria para quem tem licença."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Item": "Planos e licença",
            "Link": "[Página de compra](https://www.typingmind.com/buy)"
          },
          {
            "Item": "Guia do Ollama",
            "Link": "[Configuração do Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Item": "Guia do LM Studio",
            "Link": "[Configuração do LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Item": "HTTPS para o app macOS",
            "Link": "[Guia de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Item": "Pacote de hospedagem própria",
            "Link": "[TypingMind no GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Item": "Termos de serviço",
            "Link": "[Termos de serviço](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "Planos e preços são os da página de compra de 24 de dezembro de 2026. Segundo essa página, custos de API e armazenamento extra na nuvem não estão incluídos."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo rápido",
        "columns": [
          "Atributo",
          "TypingMind"
        ],
        "rows": [
          {
            "Atributo": "Última atualização",
            "TypingMind": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Versão",
            "TypingMind": "Não consta nas entradas lidas"
          },
          {
            "Atributo": "Tipo",
            "TypingMind": "Interface de chat, sem modelo próprio"
          },
          {
            "Atributo": "Licença",
            "TypingMind": "Não é código aberto (FAQ)"
          },
          {
            "Atributo": "Plataforma",
            "TypingMind": "Web, app macOS, Setapp, PWA no celular"
          },
          {
            "Atributo": "Preço",
            "TypingMind": "Único, US$ 39 a 99 (página de compra)"
          },
          {
            "Atributo": "Dispositivos",
            "TypingMind": "5 por chave de licença (compra)"
          },
          {
            "Atributo": "Empresa",
            "TypingMind": "Typing Technology Co. Ltd. (lei de Singapura)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "O que o TypingMind faz",
        "content": [
          "**O TypingMind é uma interface de chat que fica na frente dos modelos de IA de outras empresas.** A página inicial o chama de \"The private frontend for AI\"; você traz as chaves de API e os provedores cobram diretamente de você.",
          "Segundo a página de compra, os planos acrescentam, conforme o caso, agentes, plugins, entrada de voz, busca na web, visão, geração de imagens, texto para fala, envio de documentos, chats com vários modelos, projetos e MCP.",
          "Um produto separado, o TypingMind Teams, oferece espaços de trabalho hospedados na nuvem ou em servidor próprio para organizações. Esta análise cobre apenas a licença pessoal."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O TypingMind não executa modelo algum; os modelos vêm do provedor conectado ou de um servidor que você executa.** As páginas lidas descrevem as peças a seguir."
        ],
        "columns": [
          "Item",
          "Segundo o fabricante",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos na nuvem",
            "Segundo o fabricante": "Suas chaves de API, direto do navegador",
            "Limite": "Provedores cobram à parte"
          },
          {
            "Item": "Ollama, LM Studio",
            "Segundo o fabricante": "Adicionar modelo personalizado com o endpoint",
            "Limite": "Docs pedem conhecimento técnico"
          },
          {
            "Item": "Apps macOS e Setapp",
            "Segundo o fabricante": "Política da Apple bloqueia http simples",
            "Limite": "Servidores exigem proxy HTTPS"
          },
          {
            "Item": "Motor do modelo",
            "Segundo o fabricante": "Modelo servido por API compatível com OpenAI",
            "Limite": "Você executa e atualiza o servidor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Armazenamento e privacidade",
        "content": [
          "**A política de privacidade diz que os dados ficam no navegador por padrão e descreve três modos: app web estático, hospedagem própria e nuvem opcional.** A PromptQuorum leu a política e os termos em 24 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política (última atualização em 19 de setembro de 2026) diz que chaves de API, histórico, prompts e mensagens são armazenados localmente no navegador com Local Storage e IndexedDB, e que o fabricante não tem servidor backend que os leia.",
          "Segundo a política, as solicitações aos provedores de IA vão direto do navegador ao provedor; um proxy embutido é opcional e repassa as solicitações sem lê-las nem registrá-las.",
          "O TypingMind Cloud (sincronização, backup, compartilhamento) é opcional; segundo a política, chats, prompts, mensagens, agentes e favoritos selecionados passam então a ficar nos servidores do fabricante, criptografados em repouso na AWS.",
          "Em implantações com hospedagem própria, a política diz que nenhum dado é enviado ao fabricante nem fica acessível a ele.",
          "A política lista e-mail, nome, chave de licença, endereço IP, registros anônimos de falhas e estatísticas agregadas do site como dados coletados; os dados enviados aos provedores de IA seguem as políticas deles.",
          "Os termos de serviço citam a Typing Technology Co. Ltd. e são regidos pelas leis de Singapura."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind e alternativas",
        "content": [
          "Estes clientes de chat também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Licença"
        ],
        "rows": [
          {
            "Ferramenta": "TypingMind",
            "Escolha se": "Você quer uma interface web para vários provedores",
            "Licença": "Não é código aberto"
          },
          {
            "Ferramenta": "[BoltAI](/pt/power-local-llm/boltai-review)",
            "Escolha se": "Você quer um cliente de chat nativo para macOS",
            "Licença": "Código fechado"
          },
          {
            "Ferramenta": "[Msty](/pt/power-local-llm/msty-review)",
            "Escolha se": "Você quer um app para Mac, Windows e Linux",
            "Licença": "Código fechado"
          },
          {
            "Ferramenta": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha se": "Você quer um app que possa executar modelos",
            "Licença": "Variante da Apache 2.0"
          },
          {
            "Ferramenta": "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha se": "Você quer um cliente desktop com licença aberta",
            "Licença": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TypingMind executa modelos de IA por conta própria?",
            "a": "Não. Segundo a documentação do fabricante, os modelos vêm de APIs de provedores com suas chaves, ou de um endpoint compatível com a API da OpenAI que você mesmo executa."
          },
          {
            "q": "O TypingMind consegue se conectar ao Ollama ou ao LM Studio?",
            "a": "Sim, segundo a documentação do fabricante: você abre Models, escolhe Add Custom Model e informa o endpoint do servidor, por exemplo http://localhost:11434/v1/chat/completions para o Ollama ou http://localhost:1234/v1/chat/completions para o LM Studio. No Ollama é preciso definir antes as origens permitidas, e a página pede algum conhecimento técnico."
          },
          {
            "q": "O app para macOS funciona com esses servidores?",
            "a": "A documentação diz que as versões macOS e Setapp bloqueiam solicitações http simples por causa da política de segurança da Apple, então é preciso um proxy HTTPS no seu computador. O guia usa Node.js, Homebrew, mkcert e local-ssl-proxy. A versão web usa http."
          },
          {
            "q": "Quanto custa o TypingMind?",
            "a": "Segundo a página de compra do fabricante em 24 de dezembro de 2026: pagamento único de Standard US$ 39, Extended US$ 79, Premium US$ 99 e Bulk US$ 395 para até 10 usuários, com garantia de reembolso de 14 dias. Cada chave de licença vale para 5 dispositivos; custos de API e armazenamento extra na nuvem não estão incluídos."
          },
          {
            "q": "O TypingMind é de código aberto?",
            "a": "Não. As perguntas frequentes sobre hospedagem própria do fabricante dizem que o app não é de código aberto; a chave de licença só permite implantar o código compilado no seu próprio servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O TypingMind combina com quem já paga vários provedores de IA e quer uma única janela de chat com licença única e, segundo o fabricante, a opção de conectar um servidor de modelos que a própria pessoa executa.",
          "As ressalvas: as perguntas frequentes do fabricante dizem que o app não é de código aberto, usar um servidor de modelos exige configuração técnica e um proxy HTTPS no app para macOS, e a PromptQuorum não testou o app, então velocidade e qualidade não foram verificadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial e página de compra](https://www.typingmind.com/buy) — planos, preços e FAQ da licença.",
          "[Guia do Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — conectar o Ollama.",
          "[Guia do LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — conectar o LM Studio.",
          "[Guia de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versões macOS e Setapp.",
          "[Política de privacidade](https://docs.typingmind.com/security-and-compliance/privacy-policy) — armazenamento e tratamento de dados.",
          "[Termos de serviço](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nome da empresa e lei aplicável.",
          "[Registro de alterações](https://feedback.typingmind.com/changelog) — data da última atualização."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Chats e assistentes de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-ja.webp",
    "title": "TypingMindレビュー：自分のAPIキーとモデルサーバー向けチャット画面",
    "seoTitle": "TypingMindレビュー：買い切りのチャットクライアント",
    "intro": "TypingMindは、自分で用意したAIプロバイダーのAPIキーで使うチャット用フロントエンドです。開発元のドキュメントによれば、OllamaやLM Studioなどのモデルサーバーにも接続できます。このレビューでは、買い切りライセンス、データの保存先、構成上の制約を扱います。",
    "metaDescription": "TypingMindは自分のAPIキーで使うチャット用フロントエンド。OllamaとLM Studioへの接続がドキュメント化され、買い切りライセンスは39ドルから。出典確認済み。",
    "twitterDescription": "TypingMindレビュー：自分のAPIキー向けチャット画面。OllamaとLM Studioの設定が文書化されています。出典確認済み、実機テストなし。",
    "audience": "複数のAIプロバイダーを使い、ひとつのチャット画面にまとめたい方。購入前に、開発元によるデータ保存とライセンスの説明を確認したい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "typingmind レビュー",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind ライセンス",
      "typingmind 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMindは、ブラウザで動作し、自分のAPIキーでAIプロバイダーに接続するチャット用フロントエンドです。** 開発元のドキュメントによれば、Ollama、LM Studio、そのほかOpenAI互換エンドポイントを持つサーバーにも接続できます。このレビューは開発元自身のページに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "TypingMindはチャットを自分のデバイスに保存しますか？",
        "answer": "開発元のプライバシーポリシーによれば、初期設定では保存します。APIキー、チャット履歴、プロンプト、メッセージはブラウザ（Local StorageとIndexedDB）に保存され、リクエストはブラウザからAIプロバイダーへ直接送られます。クラウド同期と内蔵プロキシは任意です。",
        "bullets": [
          "買い切りライセンスはStandardの39ドルからPremiumの99ドルまで（開発元の購入ページによる）。API利用料はAIプロバイダーが別途請求します。",
          "Webアプリ。ドキュメントにはmacOSアプリとSetapp版の記載あり。独自のモデルは持ちません。",
          "確認した最終更新：2026年12月22日の変更履歴。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "TypingMindの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
      },
      {
        "label": "保存とプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "他の選択肢",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "TypingMindは買い切りライセンスで販売されるチャット用フロントエンドで、開発元のFAQによればオープンソースではなく、開発元によれば初期設定ではデータをブラウザに保存し、Ollama、LM Studio、そのほかのモデルサーバーに接続できます。"
          },
          {
            "type": "plain-terms",
            "text": "OpenAIやAnthropicなどのAPIキーを追加するか、自分で動かすモデルサーバーをTypingMindに指定すれば、ひとつの画面でチャットできます。ドキュメントは、モデルをOpenAI互換のエンドポイントで提供する必要があると述べています。"
          }
        ],
        "items": [
          "ライセンス：開発元の購入ページによれば買い切りで、Standard 39ドル、Extended 79ドル、Premium 99ドル、最大10ユーザーのBulk 395ドル（2026年12月24日確認）。",
          "モデル：自分のキーによるプロバイダーAPI、またはOpenAI互換エンドポイント。ドキュメントはOllama、LM Studio、LocalAIを扱っています。",
          "保存：プライバシーポリシーによれば、チャットとキーは初期設定ではブラウザに残ります。クラウド同期とプロキシは任意です。",
          "macOS版とSetapp版：ドキュメントによれば通常のhttpリクエストはブロックされるため、モデルサーバーにはHTTPSプロキシが必要です。",
          "確認した最終更新：2026年12月22日（変更履歴）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TypingMindの入手",
        "content": [
          "**ライセンスを購入したあと、typingmind.comでブラウザから使います。** 開発元のドキュメントには、macOSアプリ、Setapp版、ライセンス保有者向けの静的セルフホスト用パッケージの記載もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "項目": "プランとライセンス",
            "リンク": "[購入ページ](https://www.typingmind.com/buy)"
          },
          {
            "項目": "Ollamaガイド",
            "リンク": "[Ollamaの設定](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "項目": "LM Studioガイド",
            "リンク": "[LM Studioの設定](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "項目": "macOSアプリ用HTTPS",
            "リンク": "[HTTPS設定ガイド](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "項目": "セルフホスト用パッケージ",
            "リンク": "[GitHubのTypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "プランと価格は2026年12月24日時点の購入ページの記載です。同ページによれば、API利用料と追加のクラウドストレージは含まれません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "TypingMind"
        ],
        "rows": [
          {
            "項目": "最終更新",
            "TypingMind": "2026年12月22日"
          },
          {
            "項目": "バージョン",
            "TypingMind": "読んだ項目には記載なし"
          },
          {
            "項目": "種類",
            "TypingMind": "チャット用フロントエンド、独自モデルなし"
          },
          {
            "項目": "ライセンス",
            "TypingMind": "オープンソースではない（FAQ）"
          },
          {
            "項目": "対応環境",
            "TypingMind": "Web、macOSアプリ、Setapp、スマホはPWA"
          },
          {
            "項目": "価格",
            "TypingMind": "買い切り39〜99ドル（購入ページ）"
          },
          {
            "項目": "デバイス数",
            "TypingMind": "ライセンスキーごとに5台（購入ページ）"
          },
          {
            "項目": "運営会社",
            "TypingMind": "Typing Technology Co. Ltd.（規約はシンガポール法）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "TypingMindでできること",
        "content": [
          "**TypingMindは、他社のAIモデルの前に置くチャット画面です。** トップページでは「The private frontend for AI」と紹介されています。APIキーは自分で用意し、プロバイダーから直接請求されます。",
          "購入ページによれば、プランに応じてエージェント、プラグイン、音声入力、Web検索、画像認識、画像生成、音声読み上げ、ドキュメントのアップロード、複数モデルのチャット、プロジェクト、MCPなどが加わります。",
          "別製品のTypingMind Teamsは、組織向けにクラウド運用またはセルフホストのワークスペースを提供します。このレビューは個人向けライセンスのみを扱います。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**TypingMind自体はモデルを実行しません。モデルは接続したプロバイダー、または自分で動かすサーバーから来ます。** 確認したページには次の要素が書かれています。"
        ],
        "columns": [
          "項目",
          "開発元の説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "クラウドモデル",
            "開発元の説明": "自分のAPIキーでブラウザから直接",
            "制約": "料金はプロバイダーが別請求"
          },
          {
            "項目": "Ollama、LM Studio",
            "開発元の説明": "カスタムモデルにサーバーのURLを追加",
            "制約": "ドキュメントは技術知識を前提"
          },
          {
            "項目": "macOS版とSetapp版",
            "開発元の説明": "Appleの方針で通常のhttpはブロック",
            "制約": "サーバーにはHTTPSプロキシが必要"
          },
          {
            "項目": "モデルエンジン",
            "開発元の説明": "OpenAI互換APIで提供されたモデル",
            "制約": "サーバーの運用と更新は自分で"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "保存とプライバシー",
        "content": [
          "**プライバシーポリシーによれば、データは初期設定ではブラウザに残り、静的Webアプリ、セルフホスト、任意のクラウドの3つのモードがあります。** PromptQuorumは2026年12月24日にポリシーと規約を読み、ネットワーク通信は調べていません。"
        ],
        "items": [
          "ポリシー（2026年9月19日更新）は、APIキー、チャット履歴、プロンプト、メッセージがLocal StorageとIndexedDBでブラウザ内に保存され、開発元にはそれを読むバックエンドサーバーがないと述べています。",
          "ポリシーによれば、AIプロバイダーへのリクエストはブラウザからプロバイダーへ直接送られます。内蔵プロキシは任意で、リクエストを読み取らず記録せずに中継します。",
          "TypingMind Cloud（同期、バックアップ、共有）は任意です。ポリシーによれば、利用すると選択したチャット、プロンプト、メッセージ、エージェント、ブックマークが開発元のサーバーに保存され、AWS上で保存時に暗号化されます。",
          "セルフホスト環境では、ポリシーによれば開発元へデータは送られず、開発元もアクセスできません。",
          "収集データとして、メールアドレス、氏名、ライセンスキー、IPアドレス、匿名のクラッシュログ、集計されたサイトの利用統計が挙げられています。AIプロバイダーに送られたデータは各社のポリシーに従います。",
          "利用規約はTyping Technology Co. Ltd.を名乗り、準拠法はシンガポール法です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMindと他の選択肢",
        "content": [
          "ディレクトリにある次のチャットクライアントも候補です。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "ライセンス"
        ],
        "rows": [
          {
            "ツール": "TypingMind",
            "選ぶ場面": "多数のプロバイダー向けのブラウザ型画面がほしい",
            "ライセンス": "オープンソースではない"
          },
          {
            "ツール": "[BoltAI](/ja/power-local-llm/boltai-review)",
            "選ぶ場面": "macOSネイティブのチャットクライアントがほしい",
            "ライセンス": "クローズドソース"
          },
          {
            "ツール": "[Msty](/ja/power-local-llm/msty-review)",
            "選ぶ場面": "Mac、Windows、Linux向けのデスクトップアプリがほしい",
            "ライセンス": "クローズドソース"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "選ぶ場面": "モデルを自分で実行できるアプリがほしい",
            "ライセンス": "Apache 2.0の派生"
          },
          {
            "ツール": "[DeepChat](/ja/power-local-llm/deepchat-review)",
            "選ぶ場面": "オープンなライセンスのデスクトップクライアントがほしい",
            "ライセンス": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TypingMind自体がAIモデルを実行しますか？",
            "a": "いいえ。開発元のドキュメントによれば、モデルは自分のキーによるプロバイダーAPI、または自分で動かすOpenAI API互換のエンドポイントから提供されます。"
          },
          {
            "q": "TypingMindはOllamaやLM Studioに接続できますか？",
            "a": "はい、開発元のドキュメントによれば可能です。Modelsを開き、Add Custom Modelを選んでサーバーのエンドポイントを入力します。例：Ollamaはhttp://localhost:11434/v1/chat/completions、LM Studioはhttp://localhost:1234/v1/chat/completions。Ollamaは先に許可するオリジンの設定が必要で、ページは一定の技術知識を求めています。"
          },
          {
            "q": "macOSアプリはこれらのサーバーで使えますか？",
            "a": "ドキュメントによれば、macOS版とSetapp版はAppleのセキュリティ方針により通常のhttpリクエストをブロックするため、お使いのパソコン上にHTTPSプロキシが必要です。ガイドはNode.js、Homebrew、mkcert、local-ssl-proxyを使います。Web版はhttpを使います。"
          },
          {
            "q": "TypingMindの料金はいくらですか？",
            "a": "開発元の購入ページ（2026年12月24日時点）によれば、買い切りでStandard 39ドル、Extended 79ドル、Premium 99ドル、最大10ユーザーのBulk 395ドルで、14日間の返金保証があります。ライセンスキーは1つにつき5台で使え、API利用料と追加のクラウドストレージは含まれません。"
          },
          {
            "q": "TypingMindはオープンソースですか？",
            "a": "いいえ。開発元のセルフホストFAQは、アプリはオープンソースではなく、ライセンスキーはコンパイル済みコードを自分のサーバーに配置する許可を与えるだけだと述べています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "TypingMindは、すでに複数のAIプロバイダーに支払っていて、買い切りライセンスのひとつのチャット画面にまとめたい人に向きます。開発元によれば、自分で動かすモデルサーバーにも接続できます。",
          "注意点：開発元のFAQによればオープンソースではないこと、モデルサーバーの利用には技術的な設定が必要でmacOSアプリではHTTPSプロキシも要ること。PromptQuorumはアプリをテストしていないため、速度と品質は未確認です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[トップページと購入ページ](https://www.typingmind.com/buy) — プラン、価格、ライセンスFAQ。",
          "[Ollamaガイド](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollamaへの接続。",
          "[LM Studioガイド](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studioへの接続。",
          "[HTTPS設定ガイド](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS版とSetapp版。",
          "[プライバシーポリシー](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 保存とデータの扱い。",
          "[利用規約](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 会社名と準拠法。",
          "[変更履歴](https://feedback.typingmind.com/changelog) — 最終更新日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-zh.webp",
    "title": "TypingMind 评测：面向自有 API 密钥和模型服务器的聊天前端",
    "seoTitle": "TypingMind 评测：一次性许可的聊天客户端，支持自有密钥",
    "intro": "TypingMind 是一个聊天前端，使用你自己的 AI 服务商密钥。据开发者文档，它还能连接 Ollama、LM Studio 等模型服务器。本评测涵盖一次性许可、数据存放位置和这套方案的局限。",
    "metaDescription": "TypingMind 是使用自有 API 密钥的聊天前端，文档记载可连接 Ollama 和 LM Studio，一次性许可 $39 起。已核对来源。",
    "twitterDescription": "TypingMind 评测：使用自有 API 密钥的聊天前端，文档记载了 Ollama 和 LM Studio 的设置。已核对来源，未实际测试。",
    "audience": "同时使用多个 AI 服务商、想用一个聊天窗口统一管理，并希望购买前先读开发者关于存储和许可说明的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "typingmind 评测",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind 许可",
      "typingmind 替代品"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind 是一个在浏览器中运行的聊天前端，用你自己的 API 密钥连接 AI 服务商。** 据开发者文档，它还能连接 Ollama、LM Studio 以及其他提供 OpenAI 兼容端点的服务器。本评测基于开发者自己的页面，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "TypingMind 会把我的聊天保存在自己的设备上吗？",
        "answer": "据开发者的隐私政策，默认是这样：API 密钥、聊天记录、提示词和消息保存在浏览器中（Local Storage 和 IndexedDB），请求从浏览器直接发往 AI 服务商。云同步和内置代理均为可选。",
        "bullets": [
          "据开发者购买页，一次性许可从 Standard 的 $39 到 Premium 的 $99；API 用量由 AI 服务商另行计费。",
          "网页应用；文档中还描述了 macOS 应用和 Setapp 版本；自身不带模型。",
          "已读的最近更新：2026年12月22日的更新日志条目。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "AI 与局限",
        "anchor": "ai-and-limits"
      },
      {
        "label": "存储与隐私",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "TypingMind 是以一次性许可销售的聊天前端；开发者的常见问题称其不是开源的，据开发者称默认把数据保存在浏览器中，并可连接 Ollama、LM Studio 等模型服务器。"
          },
          {
            "type": "plain-terms",
            "text": "你添加 OpenAI、Anthropic 等服务商的 API 密钥，或让 TypingMind 指向你自己运行的模型服务器，然后在一个窗口中聊天。文档说明，模型必须通过 OpenAI 兼容的端点提供。"
          }
        ],
        "items": [
          "许可：据开发者购买页为一次性购买：Standard $39、Extended $79、Premium $99、最多 10 位用户的 Bulk $395（2026年12月24日查看）。",
          "模型：使用自有密钥的服务商 API，或 OpenAI 兼容端点；文档涵盖 Ollama、LM Studio 和 LocalAI。",
          "存储：据隐私政策，聊天和密钥默认留在浏览器；云同步和代理为可选。",
          "macOS 版和 Setapp 版：据文档，普通 http 请求会被拦截，因此模型服务器需要 HTTPS 代理。",
          "已读的最近更新：2026年12月22日（更新日志）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 TypingMind",
        "content": [
          "**购买许可后，在 typingmind.com 通过浏览器使用 TypingMind。** 开发者文档还描述了 macOS 应用、Setapp 版本，以及面向许可持有者的静态自托管包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "项目": "方案与许可",
            "链接": "[购买页](https://www.typingmind.com/buy)"
          },
          {
            "项目": "Ollama 指南",
            "链接": "[Ollama 设置](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "项目": "LM Studio 指南",
            "链接": "[LM Studio 设置](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "项目": "macOS 应用的 HTTPS",
            "链接": "[HTTPS 设置指南](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "项目": "自托管包",
            "链接": "[GitHub 上的 TypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "方案和价格为 2026年12月24日购买页上的内容。据该页面，API 费用和额外的云存储不包含在内。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "TypingMind"
        ],
        "rows": [
          {
            "属性": "最近更新",
            "TypingMind": "2026年12月22日"
          },
          {
            "属性": "版本",
            "TypingMind": "已读条目中未显示"
          },
          {
            "属性": "类型",
            "TypingMind": "聊天前端，自身不带模型"
          },
          {
            "属性": "许可",
            "TypingMind": "非开源（开发者 FAQ）"
          },
          {
            "属性": "平台",
            "TypingMind": "网页、macOS 应用、Setapp、手机 PWA"
          },
          {
            "属性": "价格",
            "TypingMind": "一次性，$39 至 $99（购买页）"
          },
          {
            "属性": "设备数",
            "TypingMind": "每个许可密钥 5 台（购买页）"
          },
          {
            "属性": "公司",
            "TypingMind": "Typing Technology Co. Ltd.（条款适用新加坡法律）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "TypingMind 的功能",
        "content": [
          "**TypingMind 是放在其他公司 AI 模型前面的聊天界面。** 其首页称之为 \"The private frontend for AI\"；API 密钥由你提供，服务商直接向你计费。",
          "据购买页，不同方案会增加智能体、插件、语音输入、网页搜索、视觉、图像生成、文字转语音、文档上传、多模型聊天、项目和 MCP 等功能。",
          "另一款产品 TypingMind Teams 为组织提供云托管或自托管的工作区。本评测只涵盖个人许可。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与局限",
        "content": [
          "**TypingMind 自己不运行模型；模型来自你连接的服务商，或你自己运行的服务器。** 已阅读的页面描述了以下部分。"
        ],
        "columns": [
          "项目",
          "开发者的说法",
          "局限"
        ],
        "rows": [
          {
            "项目": "云端模型",
            "开发者的说法": "自有 API 密钥，从浏览器直连",
            "局限": "服务商另行向你计费"
          },
          {
            "项目": "Ollama、LM Studio",
            "开发者的说法": "用服务器端点添加自定义模型",
            "局限": "文档要求一定的技术能力"
          },
          {
            "项目": "macOS 与 Setapp 应用",
            "开发者的说法": "苹果政策拦截普通 http 请求",
            "局限": "服务器需要 HTTPS 代理"
          },
          {
            "项目": "模型引擎",
            "开发者的说法": "模型通过 OpenAI 兼容 API 提供",
            "局限": "服务器需你自己运行和更新"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "存储与隐私",
        "content": [
          "**据隐私政策，数据默认留在浏览器，并列出三种模式：静态网页应用、自托管和可选云服务。** PromptQuorum 于 2026年12月24日阅读了政策和条款，未检查网络流量。"
        ],
        "items": [
          "政策（2026年9月19日更新）称，API 密钥、聊天记录、提示词和消息通过 Local Storage 和 IndexedDB 保存在浏览器中，开发者没有读取这些数据的后端服务器。",
          "据政策，向 AI 服务商的请求从浏览器直接发往服务商；内置代理为可选，转发请求时不读取也不记录。",
          "TypingMind Cloud（同步、备份、分享）为可选；据政策，启用后所选聊天、提示词、消息、智能体和书签会存放在开发者的服务器上，在 AWS 上静态加密。",
          "对于自托管部署，政策称没有数据发送给开发者，开发者也无法访问。",
          "政策列出的收集数据包括电子邮箱、姓名、许可密钥、IP 地址、匿名崩溃日志和汇总的网站统计；发送给 AI 服务商的数据适用其各自的政策。",
          "服务条款署名 Typing Technology Co. Ltd.，适用新加坡法律。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind 与替代方案",
        "content": [
          "目录中还有以下聊天客户端。"
        ],
        "columns": [
          "工具",
          "适合选择的情形",
          "许可"
        ],
        "rows": [
          {
            "工具": "TypingMind",
            "适合选择的情形": "想要一个面向多家服务商的浏览器前端",
            "许可": "非开源"
          },
          {
            "工具": "[BoltAI](/zh/power-local-llm/boltai-review)",
            "适合选择的情形": "想要原生 macOS 聊天客户端",
            "许可": "闭源"
          },
          {
            "工具": "[Msty](/zh/power-local-llm/msty-review)",
            "适合选择的情形": "想要适用于 Mac、Windows 和 Linux 的桌面应用",
            "许可": "闭源"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合选择的情形": "想要能自己运行模型的应用",
            "许可": "Apache 2.0 变体"
          },
          {
            "工具": "[DeepChat](/zh/power-local-llm/deepchat-review)",
            "适合选择的情形": "想要开放许可的桌面客户端",
            "许可": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TypingMind 自己运行 AI 模型吗？",
            "a": "不运行。据开发者文档，模型来自使用你自有密钥的服务商 API，或你自己运行的、兼容 OpenAI API 的端点。"
          },
          {
            "q": "TypingMind 能连接 Ollama 或 LM Studio 吗？",
            "a": "能，据开发者文档：打开 Models，选择 Add Custom Model，填入服务器端点，例如 Ollama 用 http://localhost:11434/v1/chat/completions，LM Studio 用 http://localhost:1234/v1/chat/completions。Ollama 需要先设置允许的来源，页面还要求具备一定技术能力。"
          },
          {
            "q": "macOS 应用能用这些服务器吗？",
            "a": "文档称，由于苹果的安全政策，macOS 版和 Setapp 版会拦截普通 http 请求，因此需要在你的电脑上搭建 HTTPS 代理。指南使用 Node.js、Homebrew、mkcert 和 local-ssl-proxy。网页版使用 http。"
          },
          {
            "q": "TypingMind 多少钱？",
            "a": "据开发者购买页（2026年12月24日）：一次性付费，Standard $39、Extended $79、Premium $99、最多 10 位用户的 Bulk $395，附 14 天退款保证。每个许可密钥可用于 5 台设备；API 费用和额外云存储不包含在内。"
          },
          {
            "q": "TypingMind 是开源的吗？",
            "a": "不是。开发者的自托管常见问题称该应用不是开源的；许可密钥只允许把编译后的代码部署到你自己的服务器上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "TypingMind 适合已经为多个 AI 服务商付费、想用一次性许可的单一聊天窗口的人；据开发者称，还可以连接自己运行的模型服务器。",
          "保留意见：开发者的常见问题称该应用不是开源的，使用模型服务器需要技术设置，在 macOS 应用中还要 HTTPS 代理；PromptQuorum 未测试该应用，因此速度和质量未经验证。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[首页和购买页](https://www.typingmind.com/buy) — 方案、价格和许可常见问题。",
          "[Ollama 指南](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — 连接 Ollama。",
          "[LM Studio 指南](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — 连接 LM Studio。",
          "[HTTPS 设置指南](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS 版和 Setapp 版。",
          "[隐私政策](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 存储与数据处理。",
          "[服务条款](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 公司名称和适用法律。",
          "[更新日志](https://feedback.typingmind.com/changelog) — 最近更新日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天与助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 并排比较聊天应用和助手。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-ar.webp",
    "title": "مراجعة TypingMind: واجهة محادثة لمفاتيح API الخاصة بك وخوادم النماذج",
    "seoTitle": "مراجعة TypingMind: عميل محادثة بترخيص لمرة واحدة",
    "intro": "TypingMind واجهة محادثة تعمل بمفاتيح مزوّدي الذكاء الاصطناعي الخاصة بك. وبحسب وثائق الشركة المطوّرة، يمكنها أيضًا الاتصال بخوادم نماذج مثل Ollama وLM Studio. تغطي هذه المراجعة الترخيص لمرة واحدة، وأين تُخزَّن البيانات، وحدود الإعداد.",
    "metaDescription": "TypingMind واجهة محادثة لمفاتيح API الخاصة بك، مع اتصال موثّق بـ Ollama وLM Studio وترخيص لمرة واحدة بدءًا من 39 دولارًا. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة TypingMind: واجهة محادثة لمفاتيح API الخاصة بك مع إعداد موثّق لـ Ollama وLM Studio. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "من يستخدمون عدة مزوّدين للذكاء الاصطناعي ويريدون نافذة محادثة واحدة، ويرغبون في قراءة بيانات الشركة عن التخزين والترخيص قبل الشراء.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "مراجعة typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "ترخيص typingmind",
      "بدائل typingmind"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind واجهة محادثة تعمل في المتصفح وتتصل بمزوّدي الذكاء الاصطناعي بمفاتيح API الخاصة بك.** وبحسب وثائق الشركة المطوّرة، يمكنها أيضًا الاتصال بـ Ollama وLM Studio وخوادم أخرى بنقطة نهاية متوافقة مع OpenAI. تستند هذه المراجعة إلى صفحات الشركة نفسها، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتفظ TypingMind بمحادثاتي على جهازي؟",
        "answer": "بحسب سياسة الخصوصية لدى الشركة، نعم افتراضيًا: تُخزَّن مفاتيح API وسجل المحادثات والأوامر والرسائل في المتصفح (Local Storage وIndexedDB)، وتذهب الطلبات مباشرة من المتصفح إلى مزوّد الذكاء الاصطناعي. المزامنة السحابية والوسيط المدمج اختياريان.",
        "bullets": [
          "ترخيص لمرة واحدة من 39 دولارًا (Standard) إلى 99 دولارًا (Premium) بحسب صفحة الشراء لدى الشركة؛ ويحاسب مزوّدو الذكاء الاصطناعي استخدام API بشكل منفصل.",
          "تطبيق ويب، مع تطبيق macOS ونسخة Setapp موصوفين في الوثائق؛ بلا نموذج خاص به.",
          "آخر تحديث تمت قراءته: مدخل سجل التغييرات بتاريخ 22 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على TypingMind",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
      },
      {
        "label": "التخزين والخصوصية",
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
            "text": "TypingMind واجهة محادثة تُباع بترخيص لمرة واحدة؛ تقول الأسئلة الشائعة لدى الشركة إنها ليست مفتوحة المصدر، وبحسب الشركة تحفظ البيانات في المتصفح افتراضيًا ويمكنها الاتصال بـ Ollama وLM Studio وخوادم نماذج أخرى."
          },
          {
            "type": "plain-terms",
            "text": "تضيف مفاتيح API من مزوّدين مثل OpenAI أو Anthropic، أو توجّه TypingMind إلى خادم نماذج تشغّله بنفسك، ثم تتحدث من نافذة واحدة. تذكر الوثائق أن النموذج يجب أن يُقدَّم عبر نقطة نهاية متوافقة مع OpenAI."
          }
        ],
        "items": [
          "الترخيص: شراء لمرة واحدة بحسب صفحة الشراء لدى الشركة: Standard بـ 39 دولارًا وExtended بـ 79 دولارًا وPremium بـ 99 دولارًا وBulk بـ 395 دولارًا لعشرة مستخدمين (قُرئت في 24 ديسمبر 2026).",
          "النماذج: واجهات API لمزوّدين بمفاتيحك، أو نقطة نهاية متوافقة مع OpenAI؛ وتغطي الوثائق Ollama وLM Studio وLocalAI.",
          "التخزين: بحسب سياسة الخصوصية، تبقى المحادثات والمفاتيح في المتصفح افتراضيًا؛ والمزامنة السحابية والوسيط اختياريان.",
          "نسختا macOS وSetapp: بحسب الوثائق تُحظر طلبات http البسيطة، لذا يحتاج خادم النماذج إلى وسيط HTTPS.",
          "آخر تحديث تمت قراءته: 22 ديسمبر 2026 (سجل التغييرات)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على TypingMind",
        "content": [
          "**استخدم TypingMind في المتصفح على typingmind.com بعد شراء ترخيص.** وتصف وثائق الشركة أيضًا تطبيق macOS ونسخة Setapp وحزمة استضافة ذاتية ثابتة لحاملي الترخيص."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "العنصر": "الخطط والترخيص",
            "الرابط": "[صفحة الشراء](https://www.typingmind.com/buy)"
          },
          {
            "العنصر": "دليل Ollama",
            "الرابط": "[إعداد Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "العنصر": "دليل LM Studio",
            "الرابط": "[إعداد LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "العنصر": "HTTPS لتطبيق macOS",
            "الرابط": "[دليل إعداد HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "العنصر": "حزمة الاستضافة الذاتية",
            "الرابط": "[TypingMind على GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "العنصر": "شروط الخدمة",
            "الرابط": "[شروط الخدمة](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "الخطط والأسعار كما وردت في صفحة الشراء بتاريخ 24 ديسمبر 2026. وبحسب تلك الصفحة، لا تشمل تكاليف API ولا التخزين السحابي الإضافي."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "TypingMind"
        ],
        "rows": [
          {
            "السمة": "آخر تحديث",
            "TypingMind": "22 ديسمبر 2026"
          },
          {
            "السمة": "الإصدار",
            "TypingMind": "غير مذكور في المدخلات المقروءة"
          },
          {
            "السمة": "النوع",
            "TypingMind": "واجهة محادثة بلا نموذج خاص"
          },
          {
            "السمة": "الترخيص",
            "TypingMind": "ليس مفتوح المصدر (الأسئلة الشائعة)"
          },
          {
            "السمة": "المنصة",
            "TypingMind": "ويب وتطبيق macOS وSetapp وPWA للهاتف"
          },
          {
            "السمة": "السعر",
            "TypingMind": "لمرة واحدة، من 39 إلى 99 دولارًا"
          },
          {
            "السمة": "الأجهزة",
            "TypingMind": "5 لكل مفتاح ترخيص (صفحة الشراء)"
          },
          {
            "السمة": "الشركة",
            "TypingMind": "Typing Technology Co. Ltd. (قانون سنغافورة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "ماذا يفعل TypingMind",
        "content": [
          "**TypingMind واجهة محادثة تقف أمام نماذج الذكاء الاصطناعي التابعة لشركات أخرى.** تصفه صفحته الرئيسية بأنه \"The private frontend for AI\"؛ تأتي بمفاتيح API الخاصة بك ويحاسبك المزوّدون مباشرة.",
          "بحسب صفحة الشراء، تضيف الخطط بحسب نوعها وكلاء وإضافات وإدخالًا صوتيًا وبحثًا على الويب ورؤية وتوليد صور وتحويل نص إلى كلام ورفع مستندات ومحادثات متعددة النماذج ومشاريع وMCP.",
          "منتج منفصل هو TypingMind Teams يقدّم مساحات عمل مستضافة سحابيًا أو ذاتيًا للمؤسسات. تغطي هذه المراجعة الترخيص الشخصي فقط."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**لا يشغّل TypingMind أي نموذج بنفسه؛ فالنماذج تأتي من المزوّد الذي تتصل به أو من خادم تشغّله أنت.** وتصف الصفحات التي قُرئت العناصر التالية."
        ],
        "columns": [
          "العنصر",
          "ما تقوله الشركة",
          "الحد"
        ],
        "rows": [
          {
            "العنصر": "نماذج سحابية",
            "ما تقوله الشركة": "مفاتيح API الخاصة بك مباشرة من المتصفح",
            "الحد": "يحاسبك المزوّدون بشكل منفصل"
          },
          {
            "العنصر": "Ollama وLM Studio",
            "ما تقوله الشركة": "إضافة نموذج مخصص بنقطة نهاية الخادم",
            "الحد": "الوثائق تتطلب مهارات تقنية"
          },
          {
            "العنصر": "تطبيقا macOS وSetapp",
            "ما تقوله الشركة": "سياسة Apple تحظر http البسيط",
            "الحد": "الخوادم تحتاج وسيط HTTPS"
          },
          {
            "العنصر": "محرك النموذج",
            "ما تقوله الشركة": "نموذج مقدَّم عبر API متوافقة مع OpenAI",
            "الحد": "تشغّل الخادم وتحدّثه بنفسك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "التخزين والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية إن البيانات تبقى في المتصفح افتراضيًا، وتذكر ثلاثة أوضاع: تطبيق ويب ثابت واستضافة ذاتية وسحابة اختيارية.** قرأت PromptQuorum السياسة والشروط في 24 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة (آخر تحديث 19 سبتمبر 2026) إن مفاتيح API وسجل المحادثات والأوامر والرسائل تُخزَّن في المتصفح عبر Local Storage وIndexedDB، وإن الشركة لا تملك خادمًا خلفيًا يقرؤها.",
          "بحسب السياسة، تذهب الطلبات إلى مزوّدي الذكاء الاصطناعي مباشرة من المتصفح إلى المزوّد؛ والوسيط المدمج اختياري ويمرّر الطلبات دون قراءتها أو تسجيلها.",
          "TypingMind Cloud (المزامنة والنسخ الاحتياطي والمشاركة) اختياري؛ وبحسب السياسة تُخزَّن عندئذٍ المحادثات والأوامر والرسائل والوكلاء والإشارات المرجعية المختارة على خوادم الشركة، مشفّرة أثناء التخزين على AWS.",
          "في عمليات النشر الذاتي تقول السياسة إنه لا تُرسَل أي بيانات إلى الشركة ولا تستطيع الوصول إليها.",
          "تذكر السياسة من البيانات المجموعة البريد الإلكتروني والاسم ومفتاح الترخيص وعنوان IP وسجلات أعطال مجهولة وإحصاءات مجمّعة للموقع؛ أما البيانات المرسلة إلى مزوّدي الذكاء الاصطناعي فتخضع لسياساتهم.",
          "تذكر شروط الخدمة Typing Technology Co. Ltd. وتخضع لقوانين سنغافورة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind مقابل البدائل",
        "content": [
          "عملاء المحادثة التالية موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "الترخيص"
        ],
        "rows": [
          {
            "الأداة": "TypingMind",
            "اخترها عندما": "تريد واجهة متصفح لمزوّدين كثيرين",
            "الترخيص": "ليس مفتوح المصدر"
          },
          {
            "الأداة": "[BoltAI](/ar/power-local-llm/boltai-review)",
            "اخترها عندما": "تريد عميل محادثة أصليًا لنظام macOS",
            "الترخيص": "مغلق المصدر"
          },
          {
            "الأداة": "[Msty](/ar/power-local-llm/msty-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب لـ Mac وWindows وLinux",
            "الترخيص": "مغلق المصدر"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اخترها عندما": "تريد تطبيقًا يمكنه تشغيل النماذج بنفسه",
            "الترخيص": "صيغة من Apache 2.0"
          },
          {
            "الأداة": "[DeepChat](/ar/power-local-llm/deepchat-review)",
            "اخترها عندما": "تريد عميل سطح مكتب بترخيص مفتوح",
            "الترخيص": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل TypingMind نماذج الذكاء الاصطناعي بنفسه؟",
            "a": "لا. بحسب وثائق الشركة، تأتي النماذج من واجهات API لمزوّدين بمفاتيحك، أو من نقطة نهاية متوافقة مع واجهة OpenAI تشغّلها بنفسك."
          },
          {
            "q": "هل يستطيع TypingMind الاتصال بـ Ollama أو LM Studio؟",
            "a": "نعم بحسب وثائق الشركة: تفتح Models وتختار Add Custom Model وتدخل نقطة نهاية الخادم، مثل http://localhost:11434/v1/chat/completions لـ Ollama أو http://localhost:1234/v1/chat/completions لـ LM Studio. يحتاج Ollama إلى ضبط المصادر المسموح بها أولًا، وتطلب الصفحة بعض المهارات التقنية."
          },
          {
            "q": "هل يعمل تطبيق macOS مع هذه الخوادم؟",
            "a": "تقول الوثائق إن نسختي macOS وSetapp تحظران طلبات http البسيطة بسبب سياسة الأمان لدى Apple، لذا يلزم وسيط HTTPS على حاسوبك. يستخدم الدليل Node.js وHomebrew وmkcert وlocal-ssl-proxy. وتستخدم نسخة الويب http."
          },
          {
            "q": "كم يكلّف TypingMind؟",
            "a": "بحسب صفحة الشراء لدى الشركة في 24 ديسمبر 2026: دفعة واحدة Standard بـ 39 دولارًا وExtended بـ 79 دولارًا وPremium بـ 99 دولارًا وBulk بـ 395 دولارًا لعشرة مستخدمين، مع ضمان استرداد خلال 14 يومًا. يعمل كل مفتاح ترخيص على 5 أجهزة، ولا تشمل الأسعار تكاليف API ولا التخزين السحابي الإضافي."
          },
          {
            "q": "هل TypingMind مفتوح المصدر؟",
            "a": "لا. تقول الأسئلة الشائعة عن الاستضافة الذاتية لدى الشركة إن التطبيق ليس مفتوح المصدر؛ ومفتاح الترخيص يمنح فقط إذن نشر الشيفرة المترجمة على خادمك الخاص."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب TypingMind من يدفعون بالفعل لعدة مزوّدين للذكاء الاصطناعي ويريدون نافذة محادثة واحدة بترخيص لمرة واحدة، ومعها بحسب الشركة إمكانية ربط خادم نماذج يشغّلونه بأنفسهم.",
          "التحفظات: تقول الأسئلة الشائعة لدى الشركة إن التطبيق ليس مفتوح المصدر، واستخدام خادم نماذج يحتاج إعدادًا تقنيًا ووسيط HTTPS في تطبيق macOS، ولم تختبر PromptQuorum التطبيق، لذا لم يُتحقق من السرعة والجودة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية وصفحة الشراء](https://www.typingmind.com/buy) — الخطط والأسعار وأسئلة الترخيص.",
          "[دليل Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — ربط Ollama.",
          "[دليل LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — ربط LM Studio.",
          "[دليل HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — نسختا macOS وSetapp.",
          "[سياسة الخصوصية](https://docs.typingmind.com/security-and-compliance/privacy-policy) — التخزين ومعالجة البيانات.",
          "[شروط الخدمة](https://docs.typingmind.com/security-and-compliance/terms-of-service) — اسم الشركة والقانون المطبّق.",
          "[سجل التغييرات](https://feedback.typingmind.com/changelog) — تاريخ آخر تحديث."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة محادثات ومساعدي الذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات المحادثة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/typingmind-review-hero-ko.webp",
    "title": "TypingMind 리뷰: 내 API 키와 모델 서버를 위한 채팅 프런트엔드",
    "seoTitle": "TypingMind 리뷰: 일회성 라이선스 채팅 클라이언트",
    "intro": "TypingMind은 직접 가진 AI 제공업체 API 키로 쓰는 채팅 프런트엔드입니다. 제작사 문서에 따르면 Ollama, LM Studio 같은 모델 서버에도 연결할 수 있습니다. 이 리뷰는 일회성 라이선스, 데이터 저장 위치, 구성의 한계를 다룹니다.",
    "metaDescription": "TypingMind은 내 API 키로 쓰는 채팅 프런트엔드로, Ollama와 LM Studio 연결이 문서화되어 있고 일회성 라이선스는 39달러부터. 출처 확인 완료.",
    "twitterDescription": "TypingMind 리뷰: 내 API 키용 채팅 프런트엔드, Ollama·LM Studio 설정이 문서화되어 있습니다. 출처 확인 완료, 직접 테스트하지 않음.",
    "audience": "여러 AI 제공업체를 쓰면서 채팅 창 하나로 모으고 싶고, 구매 전에 제작사의 저장 방식·라이선스 설명을 읽어 보고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypingMind review",
    "targetKeywords": [
      "typingmind 리뷰",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind 라이선스",
      "typingmind 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TypingMind은 브라우저에서 실행되며 내 API 키로 AI 제공업체에 연결하는 채팅 프런트엔드입니다.** 제작사 문서에 따르면 Ollama, LM Studio와 OpenAI 호환 엔드포인트를 가진 다른 서버에도 연결할 수 있습니다. 이 리뷰는 제작사의 자체 페이지에 근거하며 직접 테스트한 것이 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "TypingMind은 채팅을 내 기기에 보관하나요?",
        "answer": "제작사의 개인정보 처리방침에 따르면 기본값은 그렇습니다. API 키, 채팅 기록, 프롬프트, 메시지는 브라우저(Local Storage와 IndexedDB)에 저장되고, 요청은 브라우저에서 AI 제공업체로 직접 전달됩니다. 클라우드 동기화와 내장 프록시는 선택 사항입니다.",
        "bullets": [
          "일회성 라이선스는 제작사 구매 페이지 기준 Standard 39달러부터 Premium 99달러까지이며, API 사용료는 AI 제공업체가 따로 청구합니다.",
          "웹 앱이며, 문서에는 macOS 앱과 Setapp 버전이 설명되어 있습니다. 자체 모델은 없습니다.",
          "확인한 최근 업데이트: 2026년 12월 22일 변경 내역 항목."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "TypingMind 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-typingmind"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
      },
      {
        "label": "저장과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TypingMind은 일회성 라이선스로 판매되는 채팅 프런트엔드로, 제작사 FAQ에 따르면 오픈 소스가 아니며 제작사에 따르면 기본적으로 데이터를 브라우저에 저장하고 Ollama, LM Studio 등 모델 서버에 연결할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "OpenAI, Anthropic 같은 제공업체의 API 키를 추가하거나 직접 운영하는 모델 서버를 TypingMind에 지정하면 한 창에서 채팅할 수 있습니다. 문서는 모델이 OpenAI 호환 엔드포인트로 제공되어야 한다고 설명합니다."
          }
        ],
        "items": [
          "라이선스: 제작사 구매 페이지에 따르면 일회성 구매로 Standard 39달러, Extended 79달러, Premium 99달러, 최대 10명용 Bulk 395달러(2026년 12월 24일 확인).",
          "모델: 내 키로 쓰는 제공업체 API 또는 OpenAI 호환 엔드포인트. 문서는 Ollama, LM Studio, LocalAI를 다룹니다.",
          "저장: 개인정보 처리방침에 따르면 채팅과 키는 기본적으로 브라우저에 남고, 클라우드 동기화와 프록시는 선택 사항입니다.",
          "macOS·Setapp 버전: 문서에 따르면 일반 http 요청이 차단되므로 모델 서버에는 HTTPS 프록시가 필요합니다.",
          "확인한 최근 업데이트: 2026년 12월 22일(변경 내역)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TypingMind 받기",
        "content": [
          "**라이선스를 구매한 뒤 typingmind.com에서 브라우저로 사용합니다.** 제작사 문서에는 macOS 앱, Setapp 버전, 라이선스 보유자용 정적 셀프 호스팅 패키지도 설명되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "항목": "요금제와 라이선스",
            "링크": "[구매 페이지](https://www.typingmind.com/buy)"
          },
          {
            "항목": "Ollama 가이드",
            "링크": "[Ollama 설정](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "항목": "LM Studio 가이드",
            "링크": "[LM Studio 설정](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "항목": "macOS 앱용 HTTPS",
            "링크": "[HTTPS 설정 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "항목": "셀프 호스팅 패키지",
            "링크": "[GitHub의 TypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[이용 약관](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        "note": "요금제와 가격은 2026년 12월 24일 구매 페이지 기준입니다. 해당 페이지에 따르면 API 비용과 추가 클라우드 저장 공간은 포함되지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "TypingMind"
        ],
        "rows": [
          {
            "항목": "최근 업데이트",
            "TypingMind": "2026년 12월 22일"
          },
          {
            "항목": "버전",
            "TypingMind": "읽은 항목에 표시 없음"
          },
          {
            "항목": "유형",
            "TypingMind": "채팅 프런트엔드, 자체 모델 없음"
          },
          {
            "항목": "라이선스",
            "TypingMind": "오픈 소스 아님(FAQ)"
          },
          {
            "항목": "플랫폼",
            "TypingMind": "웹, macOS 앱, Setapp, 휴대폰 PWA"
          },
          {
            "항목": "가격",
            "TypingMind": "일회성 39~99달러(구매 페이지)"
          },
          {
            "항목": "기기 수",
            "TypingMind": "라이선스 키당 5대(구매 페이지)"
          },
          {
            "항목": "회사",
            "TypingMind": "Typing Technology Co. Ltd.(약관: 싱가포르법)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-typingmind",
        "title": "TypingMind의 기능",
        "content": [
          "**TypingMind은 다른 회사의 AI 모델 앞에 놓이는 채팅 인터페이스입니다.** 홈페이지는 \"The private frontend for AI\"라고 소개합니다. API 키는 직접 준비하고, 제공업체가 사용자에게 직접 청구합니다.",
          "구매 페이지에 따르면 요금제에 따라 에이전트, 플러그인, 음성 입력, 웹 검색, 비전, 이미지 생성, 텍스트 음성 변환, 문서 업로드, 다중 모델 채팅, 프로젝트, MCP 등이 추가됩니다.",
          "별도 제품인 TypingMind Teams는 조직용 클라우드 호스팅 또는 셀프 호스팅 워크스페이스를 제공합니다. 이 리뷰는 개인용 라이선스만 다룹니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**TypingMind은 모델을 직접 실행하지 않습니다. 모델은 연결한 제공업체 또는 직접 운영하는 서버에서 옵니다.** 확인한 페이지는 다음 요소를 설명합니다."
        ],
        "columns": [
          "항목",
          "제작사 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "클라우드 모델",
            "제작사 설명": "내 API 키로 브라우저에서 직접 연결",
            "한계": "제공업체가 따로 청구"
          },
          {
            "항목": "Ollama, LM Studio",
            "제작사 설명": "서버 엔드포인트로 커스텀 모델 추가",
            "한계": "문서는 기술 지식을 전제"
          },
          {
            "항목": "macOS·Setapp 앱",
            "제작사 설명": "Apple 정책으로 일반 http 차단",
            "한계": "서버에는 HTTPS 프록시 필요"
          },
          {
            "항목": "모델 엔진",
            "제작사 설명": "OpenAI 호환 API로 제공된 모델",
            "한계": "서버 운영·업데이트는 사용자 몫"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "저장과 개인정보",
        "content": [
          "**개인정보 처리방침에 따르면 데이터는 기본적으로 브라우저에 남으며, 정적 웹 앱, 셀프 호스팅, 선택형 클라우드의 세 가지 모드를 설명합니다.** PromptQuorum은 2026년 12월 24일에 방침과 약관을 읽었으며 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "방침(2026년 9월 19일 업데이트)은 API 키, 채팅 기록, 프롬프트, 메시지가 Local Storage와 IndexedDB로 브라우저에 저장되며 제작사에는 이를 읽는 백엔드 서버가 없다고 밝힙니다.",
          "방침에 따르면 AI 제공업체로 가는 요청은 브라우저에서 제공업체로 직접 전달됩니다. 내장 프록시는 선택 사항이며 요청을 읽거나 기록하지 않고 전달합니다.",
          "TypingMind Cloud(동기화, 백업, 공유)는 선택 사항입니다. 방침에 따르면 사용 시 선택한 채팅, 프롬프트, 메시지, 에이전트, 북마크가 제작사 서버에 저장되며 AWS에서 저장 시 암호화됩니다.",
          "셀프 호스팅 배포의 경우, 방침은 어떤 데이터도 제작사로 전송되거나 제작사가 접근할 수 없다고 밝힙니다.",
          "방침은 수집 데이터로 이메일 주소, 이름, 라이선스 키, IP 주소, 익명 충돌 로그, 집계된 웹사이트 통계를 듭니다. AI 제공업체로 보낸 데이터는 해당 업체의 방침을 따릅니다.",
          "이용 약관은 Typing Technology Co. Ltd.를 명시하며 싱가포르법을 준거법으로 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TypingMind과 대안 비교",
        "content": [
          "디렉터리에는 다음 채팅 클라이언트도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "라이선스"
        ],
        "rows": [
          {
            "도구": "TypingMind",
            "이럴 때 선택": "여러 제공업체용 브라우저 기반 프런트엔드를 원할 때",
            "라이선스": "오픈 소스 아님"
          },
          {
            "도구": "[BoltAI](/ko/power-local-llm/boltai-review)",
            "이럴 때 선택": "macOS 네이티브 채팅 클라이언트를 원할 때",
            "라이선스": "비공개 소스"
          },
          {
            "도구": "[Msty](/ko/power-local-llm/msty-review)",
            "이럴 때 선택": "Mac, Windows, Linux용 데스크톱 앱을 원할 때",
            "라이선스": "비공개 소스"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델을 직접 실행할 수 있는 앱을 원할 때",
            "라이선스": "Apache 2.0 변형"
          },
          {
            "도구": "[DeepChat](/ko/power-local-llm/deepchat-review)",
            "이럴 때 선택": "공개 라이선스 데스크톱 클라이언트를 원할 때",
            "라이선스": "Apache 2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TypingMind이 AI 모델을 직접 실행하나요?",
            "a": "아니요. 제작사 문서에 따르면 모델은 내 키로 쓰는 제공업체 API 또는 직접 운영하는 OpenAI API 호환 엔드포인트에서 제공됩니다."
          },
          {
            "q": "TypingMind이 Ollama나 LM Studio에 연결되나요?",
            "a": "제작사 문서에 따르면 가능합니다. Models를 열고 Add Custom Model을 선택해 서버 엔드포인트를 입력합니다. 예를 들어 Ollama는 http://localhost:11434/v1/chat/completions, LM Studio는 http://localhost:1234/v1/chat/completions입니다. Ollama는 먼저 허용 출처를 설정해야 하며, 해당 페이지는 어느 정도의 기술 지식을 요구합니다."
          },
          {
            "q": "macOS 앱도 이런 서버와 함께 쓸 수 있나요?",
            "a": "문서에 따르면 macOS와 Setapp 버전은 Apple의 보안 정책 때문에 일반 http 요청을 차단하므로, 사용자 컴퓨터에 HTTPS 프록시가 필요합니다. 가이드는 Node.js, Homebrew, mkcert, local-ssl-proxy를 사용합니다. 웹 버전은 http를 사용합니다."
          },
          {
            "q": "TypingMind 가격은 얼마인가요?",
            "a": "제작사 구매 페이지(2026년 12월 24일) 기준 일회성으로 Standard 39달러, Extended 79달러, Premium 99달러, 최대 10명용 Bulk 395달러이며 14일 환불 보장이 있습니다. 라이선스 키 하나는 5대의 기기에서 쓸 수 있고, API 비용과 추가 클라우드 저장 공간은 포함되지 않습니다."
          },
          {
            "q": "TypingMind은 오픈 소스인가요?",
            "a": "아니요. 제작사의 셀프 호스팅 FAQ는 앱이 오픈 소스가 아니며, 라이선스 키는 컴파일된 코드를 자신의 서버에 배포할 권한만 준다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "TypingMind은 이미 여러 AI 제공업체에 비용을 내고 있고, 일회성 라이선스로 채팅 창 하나에 모으고 싶은 사람에게 맞습니다. 제작사에 따르면 직접 운영하는 모델 서버도 연결할 수 있습니다.",
          "유의할 점: 제작사 FAQ에 따르면 오픈 소스가 아니고, 모델 서버를 쓰려면 기술적 설정이 필요하며 macOS 앱에서는 HTTPS 프록시도 필요합니다. PromptQuorum은 앱을 테스트하지 않았으므로 속도와 품질은 확인되지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[홈페이지와 구매 페이지](https://www.typingmind.com/buy) — 요금제, 가격, 라이선스 FAQ.",
          "[Ollama 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollama 연결.",
          "[LM Studio 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studio 연결.",
          "[HTTPS 설정 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS·Setapp 버전.",
          "[개인정보 처리방침](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 저장과 데이터 처리.",
          "[이용 약관](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 회사명과 준거법.",
          "[변경 내역](https://feedback.typingmind.com/changelog) — 최근 업데이트 날짜."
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
  },
}
