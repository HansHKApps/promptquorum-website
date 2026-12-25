// Kelivo Review: free open-source LLM chat client for iPhone, Android and desktop that connects to your own providers and endpoints
// Slug: kelivo-review
// Facts read 2026-12-22 from github.com/Chevey339/kelivo (README, LICENSE, pubspec, release v1.3.10 assets, API, commits), github.com/Chevey339/kelivo-docx (docs/privacy-policy.md, source of the website policy page), the App Store listing id6752122930 (page + iTunes lookup). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-20, release 1.3.10 on 2026-12-14). HQ flag unset (privacy policy, README and App Store page name no company address or country; App Store seller is an individual). Android: GitHub APK only, no Google Play page (404 on 2026-12-22).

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
    "heroImage": "/images/kelivo-review-hero-en.webp",
    "title": "Kelivo Review: Open-Source LLM Chat Client for iPhone, Android and Desktop",
    "seoTitle": "Kelivo Review: Free LLM Chat App for iPhone and Android, AGPL-3.0",
    "intro": "Kelivo is a free, open-source LLM chat client for iPhone, Android, macOS, Windows and Linux. You bring your own API keys or an OpenAI-compatible endpoint, and it adds MCP servers, skills, memory and workspaces. This review covers the licence, privacy statements and what runs where.",
    "metaDescription": "Kelivo is a free AGPL-3.0 LLM chat client for iPhone, Android, macOS, Windows and Linux with your own API keys, MCP servers and local chat storage. Sources checked.",
    "twitterDescription": "Kelivo review: free open-source LLM chat client for iPhone and Android with MCP, skills and local chat storage. Sources checked, not hands-on tested.",
    "audience": "People who want one free chat app on phone and desktop that works with their own API keys or endpoints, and who want to read the licence and privacy terms before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "kelivo review",
      "kelivo app",
      "llm chat client iphone android",
      "kelivo mcp",
      "kelivo privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo is a free, open-source (AGPL-3.0) LLM chat client for iPhone, Android, macOS, Windows and Linux.** It does not run models itself: you connect your own API keys, a supported subscription sign-in or an OpenAI-compatible endpoint, and chats are stored on the device, according to the project. This review is based on the repository, the App Store listing and the privacy policy, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Kelivo run AI models on my phone?",
        "answer": "According to the README, no: Kelivo is a client that connects to model providers or any OpenAI-compatible endpoint, including self-hosted models. Only speech recognition is listed with offline on-device models. Chats are stored locally, and the privacy policy says prompts go to the providers you configure.",
        "bullets": [
          "Free; AGPL-3.0; model and search providers bill separately.",
          "iPhone from the App Store, Android as a GitHub APK, plus macOS, Windows and Linux.",
          "Version 1.3.10, released on 14 December 2026; last commit on 20 December 2026."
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
        "label": "Get Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo is a free, open-source chat client for iPhone, Android and desktop that connects to your own model providers and endpoints; it does not run models itself."
          },
          {
            "type": "plain-terms",
            "text": "You add a provider key, a subscription sign-in or an endpoint, pick a model and chat. Optional extras include MCP servers, skills, long-term memory and workspaces where the model can read and edit files. Conversations are stored on your device, with optional WebDAV or S3 backup."
          }
        ],
        "items": [
          "Licence: AGPL-3.0, with the source code on GitHub.",
          "Providers: OpenAI, Gemini, Claude, DeepSeek, OpenRouter and any OpenAI-compatible endpoint; sign-in with ChatGPT, Grok or Kimi Code accounts.",
          "Agent features: MCP servers, skills and workspaces with shell and file tools; file access outside authorised folders and desktop commands ask for approval, according to the README.",
          "Privacy policy: says the developer collects no personal data and uses no analytics or ad SDKs; prompts go to the providers you configure.",
          "Latest release read: 1.3.10 (14 December 2026); the last commit is from 20 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Kelivo",
        "content": [
          "**Get Kelivo from the App Store on iPhone and iPad, or from GitHub Releases on Android and desktop.** The 1.3.10 release lists Android APKs, an iOS IPA, a macOS DMG, Windows installers and a ZIP, and Linux AppImage, DEB, RPM and tar.gz packages."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "Item": "App Store",
            "Link": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "Item": "Downloads",
            "Link": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "Item": "Licence file",
            "Link": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "On Android the app is installed from an APK file on GitHub; PromptQuorum found no Google Play listing on 22 December 2026. A model provider key or endpoint is needed before you can chat."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Kelivo"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Kelivo": "1.3.10"
          },
          {
            "Attribute": "Released",
            "Kelivo": "14 December 2026"
          },
          {
            "Attribute": "Last commit on main",
            "Kelivo": "20 December 2026"
          },
          {
            "Attribute": "Licence",
            "Kelivo": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "Attribute": "Price",
            "Kelivo": "Free"
          },
          {
            "Attribute": "Model source",
            "Kelivo": "Your own providers or endpoints"
          },
          {
            "Attribute": "Built with",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "What Kelivo Does",
        "content": [
          "**Kelivo is a chat client that puts many model providers, tools and memory in one app on phone and desktop.** The README describes it as an open-source LLM client for mobile and desktop.",
          "Listed features include web search through a choice of services (Bing, DuckDuckGo, SearXNG, Brave and others), text-to-speech and speech recognition, image and document input, translation, Markdown, LaTeX and Mermaid rendering, and import from Cherry Studio and Chatbox.",
          "The README also lists long-term memory, world books for roleplay-style context, scheduled tasks on Android and desktop, and a Linux sandbox on the phone (PRoot on Android, iSH on iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Kelivo does not run language models itself; the model runs at the provider or endpoint you connect.** The pages read describe the following pieces."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Chat models",
            "What the project says": "Your API keys, account sign-in or OpenAI-compatible endpoint",
            "Limit": "Provider bills usage; no built-in model runner"
          },
          {
            "Item": "MCP and skills",
            "What the project says": "MCP over Streamable HTTP, SSE or STDIO; SKILL.md skills",
            "Limit": "On phones, STDIO servers run in the Linux sandbox"
          },
          {
            "Item": "Workspaces",
            "What the project says": "Shell and file tools, edits shown as diffs, approvals",
            "Limit": "Desktop commands are not sandboxed"
          },
          {
            "Item": "Speech",
            "What the project says": "System voice or cloud services; offline recognition models",
            "Limit": "Offline only for speech recognition"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy says Kelivo collects no personal data and that your prompts go to the providers you configure.** PromptQuorum read the policy, the README and the App Store listing on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The policy says API keys, settings, chat history and attachments are stored locally on the device, and that the app uses no analytics or third-party advertising SDKs.",
          "The App Store privacy section says the developer does not collect any data from the app.",
          "If you configure AI or search providers, your prompts and chosen files are sent to them and their own policies apply, according to the policy.",
          "Backups go to WebDAV, S3-compatible storage or a local file only when you choose, according to the README.",
          "The policy text read carries the date 2 September 2025 and does not describe later features such as subscription sign-in, workspaces or scheduled tasks; check it against the features you use.",
          "On desktop, workspace commands run with your user account's permissions and are not sandboxed, according to the README, which advises keeping command approval on.",
          "The README lists API-relay services as sponsors; PromptQuorum did not review them, and any provider you use sees your prompts.",
          "The policy, README and App Store page name no company address or country, so no HQ country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo vs. Alternatives",
        "content": [
          "These chat clients are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Kelivo",
            "Pick it when": "You want one free app on phone and desktop with your own keys and MCP",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Chatbox](/local-llms/chatbox-review)",
            "Pick it when": "You want another chat client for phones and desktop",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Cherry Studio](/local-llms/cherry-studio-ai-desktop-client)",
            "Pick it when": "You only need a desktop chat client",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[RikkaHub](/power-local-llm/rikkahub-review)",
            "Pick it when": "You only need an Android client",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Conduit](/power-local-llm/conduit-review)",
            "Pick it when": "You want a phone client for your own Open WebUI server",
            "Price": "iPhone paid, Android free; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kelivo free?",
            "a": "Yes. The App Store lists it as free, the GitHub builds are free to download and the README names no paid tier. Model and search providers bill separately when you use your own keys."
          },
          {
            "q": "Can I use Kelivo with my own server?",
            "a": "The README says Kelivo supports any OpenAI-compatible endpoint, including self-hosted models, with custom headers and an HTTP, HTTPS or SOCKS5 proxy per provider. PromptQuorum did not test a specific server setup."
          },
          {
            "q": "How do I install Kelivo on Android?",
            "a": "The README points Android users to GitHub Releases, which carry APK files for three CPU architectures; PromptQuorum found no Google Play listing on 22 December 2026. The iPhone version is on the App Store and needs iOS 15.0 or later."
          },
          {
            "q": "What licence does Kelivo use?",
            "a": "AGPL-3.0, according to the GitHub repository; the LICENSE file is the GNU Affero General Public License version 3. Read it before you modify or host the code."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kelivo suits people who want one free chat client on iPhone, Android and desktop that works with their own API keys or endpoints, and who like MCP, skills and workspaces in the same app.",
          "The reservations: it does not run models itself, Android is installed from a GitHub APK, the privacy policy text read predates several features, no HQ country is stated, and PromptQuorum did not test the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README and licence files.",
          "[Releases](https://github.com/Chevey339/kelivo/releases) — Release history and assets.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — Store listing and version history.",
          "[Website](https://kelivo.psycheas.top) — Features, platforms and providers.",
          "[Privacy policy](https://kelivo.psycheas.top/privacy-policy) — Data handling statements."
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
    "heroImage": "/images/kelivo-review-hero-de.webp",
    "title": "Kelivo Test: Quelloffener LLM-Chat-Client für iPhone, Android und Desktop",
    "seoTitle": "Kelivo Test: Kostenlose LLM-Chat-App für iPhone und Android, AGPL-3.0",
    "intro": "Kelivo ist ein kostenloser, quelloffener LLM-Chat-Client für iPhone, Android, macOS, Windows und Linux. Sie bringen eigene API-Schlüssel oder einen OpenAI-kompatiblen Endpunkt mit, und Kelivo ergänzt MCP-Server, Skills, Gedächtnis und Workspaces. Der Test behandelt Lizenz, Datenschutzaussagen und was wo läuft.",
    "metaDescription": "Kelivo ist ein kostenloser LLM-Chat-Client unter AGPL-3.0 für iPhone, Android, macOS, Windows und Linux mit eigenen API-Schlüsseln, MCP-Servern und lokalem Chatspeicher. Quellen geprüft.",
    "twitterDescription": "Kelivo im Test: kostenloser, quelloffener LLM-Chat-Client für iPhone und Android mit MCP, Skills und lokalem Chatspeicher. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die eine kostenlose Chat-App für Handy und Desktop wollen, die mit eigenen API-Schlüsseln oder Endpunkten arbeitet, und die vor der Installation Lizenz und Datenschutzbedingungen lesen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "kelivo test",
      "kelivo app",
      "llm chat client iphone android",
      "kelivo mcp",
      "kelivo datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo ist ein kostenloser, quelloffener (AGPL-3.0) LLM-Chat-Client für iPhone, Android, macOS, Windows und Linux.** Er führt keine Modelle selbst aus: Sie verbinden eigene API-Schlüssel, eine unterstützte Abo-Anmeldung oder einen OpenAI-kompatiblen Endpunkt, und Chats werden laut Projekt auf dem Gerät gespeichert. Der Test beruht auf Repository, App-Store-Eintrag und Datenschutzerklärung, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Kelivo KI-Modelle auf meinem Handy aus?",
        "answer": "Laut README nein: Kelivo ist ein Client, der sich mit Modellanbietern oder jedem OpenAI-kompatiblen Endpunkt verbindet, auch mit selbst gehosteten Modellen. Nur die Spracherkennung wird mit Offline-Modellen auf dem Gerät genannt. Chats werden lokal gespeichert, und laut Datenschutzerklärung gehen Prompts an die Anbieter, die Sie einrichten.",
        "bullets": [
          "Kostenlos; AGPL-3.0; Modell- und Suchanbieter rechnen separat ab.",
          "iPhone über den App Store, Android als GitHub-APK, dazu macOS, Windows und Linux.",
          "Version 1.3.10, veröffentlicht am 14. Dezember 2026; letzter Commit am 20. Dezember 2026."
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
        "label": "Kelivo holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo ist ein kostenloser, quelloffener Chat-Client für iPhone, Android und Desktop, der sich mit Ihren eigenen Modellanbietern und Endpunkten verbindet; er führt keine Modelle selbst aus."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Anbieter-Schlüssel, eine Abo-Anmeldung oder einen Endpunkt hinzu, wählen ein Modell und chatten. Optional gibt es MCP-Server, Skills, ein Langzeitgedächtnis und Workspaces, in denen das Modell Dateien lesen und bearbeiten kann. Unterhaltungen liegen auf Ihrem Gerät, optional mit WebDAV- oder S3-Backup."
          }
        ],
        "items": [
          "Lizenz: AGPL-3.0, Quellcode auf GitHub.",
          "Anbieter: OpenAI, Gemini, Claude, DeepSeek, OpenRouter und jeder OpenAI-kompatible Endpunkt; Anmeldung mit ChatGPT-, Grok- oder Kimi-Code-Konten.",
          "Agent-Funktionen: MCP-Server, Skills und Workspaces mit Shell- und Dateiwerkzeugen; Dateizugriff außerhalb freigegebener Ordner und Desktop-Befehle verlangen laut README eine Freigabe.",
          "Datenschutzerklärung: nennt keine Erhebung personenbezogener Daten durch den Entwickler und keine Analyse- oder Werbe-SDKs; Prompts gehen an die Anbieter, die Sie einrichten.",
          "Gelesene aktuelle Version: 1.3.10 (14. Dezember 2026); der letzte Commit stammt vom 20. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kelivo bekommen",
        "content": [
          "**Laden Sie Kelivo auf iPhone und iPad aus dem App Store, auf Android und Desktop von GitHub Releases.** Das Release 1.3.10 enthält Android-APKs, eine iOS-IPA, ein macOS-DMG, Windows-Installer und ZIP sowie Linux-Pakete als AppImage, DEB, RPM und tar.gz."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "Angebot": "App Store",
            "Link": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "Angebot": "Downloads",
            "Link": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "Angebot": "Lizenzdatei",
            "Link": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "Unter Android wird die App aus einer APK-Datei auf GitHub installiert; PromptQuorum fand am 22. Dezember 2026 keinen Google-Play-Eintrag. Vor dem Chatten wird ein Anbieter-Schlüssel oder Endpunkt benötigt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Kelivo"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Kelivo": "1.3.10"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Kelivo": "14. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Kelivo": "20. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Kelivo": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "Merkmal": "Preis",
            "Kelivo": "Gratis"
          },
          {
            "Merkmal": "Modellquelle",
            "Kelivo": "Eigene Anbieter oder Endpunkte"
          },
          {
            "Merkmal": "Gebaut mit",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Was Kelivo kann",
        "content": [
          "**Kelivo ist ein Chat-Client, der viele Modellanbieter, Werkzeuge und Gedächtnis in einer App für Handy und Desktop bündelt.** Die README beschreibt ihn als quelloffenen LLM-Client für Mobilgeräte und Desktop.",
          "Genannte Funktionen sind Websuche über wählbare Dienste (Bing, DuckDuckGo, SearXNG, Brave und weitere), Sprachausgabe und Spracherkennung, Bild- und Dokumenteingabe, Übersetzung, Darstellung von Markdown, LaTeX und Mermaid sowie Import aus Cherry Studio und Chatbox.",
          "Die README nennt außerdem ein Langzeitgedächtnis, World Books für Kontext im Rollenspielstil, geplante Aufgaben unter Android und Desktop und eine Linux-Sandbox auf dem Handy (PRoot unter Android, iSH auf dem iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Kelivo führt Sprachmodelle nicht selbst aus; das Modell läuft beim Anbieter oder Endpunkt, den Sie verbinden.** Die gelesenen Seiten beschreiben die folgenden Bausteine."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Chat-Modelle",
            "Laut Projekt": "Eigene API-Schlüssel, Konto-Anmeldung oder OpenAI-kompatibler Endpunkt",
            "Grenze": "Anbieter rechnet ab; keine eigene Modell-Engine"
          },
          {
            "Punkt": "MCP und Skills",
            "Laut Projekt": "MCP über Streamable HTTP, SSE oder STDIO; Skills aus SKILL.md",
            "Grenze": "Auf Handys laufen STDIO-Server in der Linux-Sandbox"
          },
          {
            "Punkt": "Workspaces",
            "Laut Projekt": "Shell- und Dateiwerkzeuge, Änderungen als Diff, Freigaben",
            "Grenze": "Desktop-Befehle laufen ohne Sandbox"
          },
          {
            "Punkt": "Sprache",
            "Laut Projekt": "Systemstimme oder Cloud-Dienste; Offline-Erkennungsmodelle",
            "Grenze": "Offline nur bei der Spracherkennung"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung sagt, dass Kelivo keine personenbezogenen Daten erhebt und dass Ihre Prompts an die von Ihnen eingerichteten Anbieter gehen.** PromptQuorum hat Erklärung, README und App-Store-Eintrag am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Laut Erklärung liegen API-Schlüssel, Einstellungen, Chatverlauf und Anhänge lokal auf dem Gerät, und die App nutzt keine Analyse- oder Drittanbieter-Werbe-SDKs.",
          "Der Datenschutzabschnitt im App Store besagt, dass der Entwickler über die App keine Daten erhebt.",
          "Wenn Sie KI- oder Suchanbieter einrichten, werden Prompts und gewählte Dateien an diese gesendet, und deren eigene Richtlinien gelten, laut Erklärung.",
          "Backups gehen laut README nur auf Ihren Wunsch an WebDAV, S3-kompatiblen Speicher oder in eine lokale Datei.",
          "Der gelesene Text der Erklärung trägt das Datum 2. September 2025 und beschreibt spätere Funktionen wie Abo-Anmeldung, Workspaces oder geplante Aufgaben nicht; prüfen Sie ihn anhand der Funktionen, die Sie nutzen.",
          "Auf dem Desktop laufen Workspace-Befehle laut README mit den Rechten Ihres Benutzerkontos und ohne Sandbox; die README rät, die Befehlsfreigabe eingeschaltet zu lassen.",
          "Die README nennt API-Relay-Dienste als Sponsoren; PromptQuorum hat sie nicht geprüft, und jeder Anbieter, den Sie nutzen, sieht Ihre Prompts.",
          "Weder Erklärung noch README noch App-Store-Seite nennen Firmenadresse oder Land, daher wird kein Herkunftsland des Anbieters angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo im Vergleich",
        "content": [
          "Diese Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Kelivo",
            "Wählen, wenn": "Sie wollen eine kostenlose App für Handy und Desktop mit eigenen Schlüsseln und MCP",
            "Preis": "Gratis; AGPL-3.0"
          },
          {
            "Tool": "[Chatbox](/de/local-llms/chatbox-review)",
            "Wählen, wenn": "Sie wollen einen weiteren Chat-Client für Handy und Desktop",
            "Preis": "Gratis; GPL-3.0"
          },
          {
            "Tool": "[Cherry Studio](/de/local-llms/cherry-studio-ai-desktop-client)",
            "Wählen, wenn": "Sie brauchen nur einen Desktop-Chat-Client",
            "Preis": "Gratis; AGPL-3.0"
          },
          {
            "Tool": "[RikkaHub](/de/power-local-llm/rikkahub-review)",
            "Wählen, wenn": "Sie brauchen nur einen Android-Client",
            "Preis": "Gratis; AGPL-3.0"
          },
          {
            "Tool": "[Conduit](/de/power-local-llm/conduit-review)",
            "Wählen, wenn": "Sie wollen einen Handy-Client für Ihren eigenen Open-WebUI-Server",
            "Preis": "iPhone kostenpflichtig, Android gratis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Kelivo kostenlos?",
            "a": "Ja. Der App Store führt es als kostenlos, die GitHub-Builds sind gratis herunterladbar, und die README nennt keine Bezahlstufe. Modell- und Suchanbieter rechnen separat ab, wenn Sie eigene Schlüssel nutzen."
          },
          {
            "q": "Kann ich Kelivo mit meinem eigenen Server nutzen?",
            "a": "Laut README unterstützt Kelivo jeden OpenAI-kompatiblen Endpunkt, auch selbst gehostete Modelle, mit eigenen Headern und einem HTTP-, HTTPS- oder SOCKS5-Proxy je Anbieter. PromptQuorum hat keine bestimmte Server-Einrichtung getestet."
          },
          {
            "q": "Wie installiere ich Kelivo unter Android?",
            "a": "Die README verweist Android-Nutzer auf GitHub Releases mit APK-Dateien für drei CPU-Architekturen; PromptQuorum fand am 22. Dezember 2026 keinen Google-Play-Eintrag. Die iPhone-Version liegt im App Store und braucht iOS 15.0 oder neuer."
          },
          {
            "q": "Welche Lizenz hat Kelivo?",
            "a": "Laut GitHub-Repository AGPL-3.0; die LICENSE-Datei ist die GNU Affero General Public License Version 3. Lesen Sie sie, bevor Sie den Code verändern oder hosten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Kelivo eignet sich für Menschen, die einen kostenlosen Chat-Client für iPhone, Android und Desktop wollen, der mit eigenen API-Schlüsseln oder Endpunkten arbeitet, und die MCP, Skills und Workspaces in derselben App schätzen.",
          "Die Vorbehalte: Er führt keine Modelle selbst aus, Android wird aus einer GitHub-APK installiert, der gelesene Datenschutztext ist älter als mehrere Funktionen, ein Herkunftsland wird nicht genannt, und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README und Lizenzdateien.",
          "[Releases](https://github.com/Chevey339/kelivo/releases) — Release-Verlauf und Dateien.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — Store-Eintrag und Versionsverlauf.",
          "[Website](https://kelivo.psycheas.top) — Funktionen, Plattformen und Anbieter.",
          "[Datenschutzerklärung](https://kelivo.psycheas.top/privacy-policy) — Aussagen zur Datenverarbeitung."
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
    "heroImage": "/images/kelivo-review-hero-es.webp",
    "title": "Reseña de Kelivo: cliente de chat LLM de código abierto para iPhone, Android y escritorio",
    "seoTitle": "Reseña de Kelivo: app de chat LLM gratis para iPhone y Android, AGPL-3.0",
    "intro": "Kelivo es un cliente de chat LLM gratuito y de código abierto para iPhone, Android, macOS, Windows y Linux. Aportas tus propias claves de API o un endpoint compatible con OpenAI, y añade servidores MCP, skills, memoria y espacios de trabajo. Esta reseña cubre la licencia, las declaraciones de privacidad y qué se ejecuta dónde.",
    "metaDescription": "Kelivo es un cliente de chat LLM gratuito con licencia AGPL-3.0 para iPhone, Android, macOS, Windows y Linux, con tus claves de API, servidores MCP y chats guardados en local. Fuentes comprobadas.",
    "twitterDescription": "Reseña de Kelivo: cliente de chat LLM gratuito y de código abierto para iPhone y Android con MCP, skills y chats en local. Fuentes comprobadas, sin prueba práctica.",
    "audience": "Personas que quieren una app de chat gratuita para móvil y escritorio que funcione con sus propias claves de API o endpoints, y que quieren leer la licencia y las condiciones de privacidad antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "reseña kelivo",
      "kelivo app",
      "cliente chat llm iphone android",
      "kelivo mcp",
      "kelivo privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo es un cliente de chat LLM gratuito y de código abierto (AGPL-3.0) para iPhone, Android, macOS, Windows y Linux.** No ejecuta modelos por sí mismo: conectas tus claves de API, un inicio de sesión de suscripción compatible o un endpoint compatible con OpenAI, y los chats se guardan en el dispositivo, según el proyecto. Esta reseña se basa en el repositorio, la ficha de la App Store y la política de privacidad, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Kelivo ejecuta modelos de IA en mi móvil?",
        "answer": "Según el README, no: Kelivo es un cliente que se conecta a proveedores de modelos o a cualquier endpoint compatible con OpenAI, incluidos modelos autoalojados. Solo el reconocimiento de voz figura con modelos sin conexión en el dispositivo. Los chats se guardan en local, y la política de privacidad dice que los prompts van a los proveedores que configures.",
        "bullets": [
          "Gratis; AGPL-3.0; los proveedores de modelos y búsqueda facturan aparte.",
          "iPhone desde la App Store, Android como APK de GitHub, además de macOS, Windows y Linux.",
          "Versión 1.3.10, publicada el 14 de diciembre de 2026; último commit el 20 de diciembre de 2026."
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
        "label": "Obtener Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo es un cliente de chat gratuito y de código abierto para iPhone, Android y escritorio que se conecta a tus propios proveedores de modelos y endpoints; no ejecuta modelos por sí mismo."
          },
          {
            "type": "plain-terms",
            "text": "Añades una clave de proveedor, un inicio de sesión de suscripción o un endpoint, eliges un modelo y chateas. Como extras opcionales hay servidores MCP, skills, memoria a largo plazo y espacios de trabajo donde el modelo puede leer y editar archivos. Las conversaciones se guardan en tu dispositivo, con copia opcional en WebDAV o S3."
          }
        ],
        "items": [
          "Licencia: AGPL-3.0, con el código fuente en GitHub.",
          "Proveedores: OpenAI, Gemini, Claude, DeepSeek, OpenRouter y cualquier endpoint compatible con OpenAI; inicio de sesión con cuentas de ChatGPT, Grok o Kimi Code.",
          "Funciones de agente: servidores MCP, skills y espacios de trabajo con herramientas de shell y archivos; según el README, el acceso a archivos fuera de las carpetas autorizadas y los comandos de escritorio piden aprobación.",
          "Política de privacidad: dice que el desarrollador no recopila datos personales ni usa SDK de analítica o publicidad; los prompts van a los proveedores que configures.",
          "Última versión leída: 1.3.10 (14 de diciembre de 2026); el último commit es del 20 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Kelivo",
        "content": [
          "**Descarga Kelivo desde la App Store en iPhone y iPad, o desde las versiones de GitHub en Android y escritorio.** La versión 1.3.10 incluye APK de Android, un IPA de iOS, un DMG de macOS, instaladores y un ZIP de Windows, y paquetes de Linux en AppImage, DEB, RPM y tar.gz."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "Elemento": "App Store",
            "Enlace": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "Elemento": "Descargas",
            "Enlace": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "Elemento": "Archivo de licencia",
            "Enlace": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "En Android la app se instala desde un archivo APK de GitHub; PromptQuorum no encontró ficha en Google Play el 22 de diciembre de 2026. Hace falta una clave de proveedor o un endpoint antes de poder chatear."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Kelivo"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Kelivo": "1.3.10"
          },
          {
            "Atributo": "Publicada",
            "Kelivo": "14 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "Kelivo": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Kelivo": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "Atributo": "Precio",
            "Kelivo": "Gratis"
          },
          {
            "Atributo": "Origen del modelo",
            "Kelivo": "Tus propios proveedores o endpoints"
          },
          {
            "Atributo": "Creado con",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Qué hace Kelivo",
        "content": [
          "**Kelivo es un cliente de chat que reúne muchos proveedores de modelos, herramientas y memoria en una app para móvil y escritorio.** El README lo describe como un cliente LLM de código abierto para móvil y escritorio.",
          "Entre las funciones citadas están la búsqueda web con varios servicios a elegir (Bing, DuckDuckGo, SearXNG, Brave y otros), la síntesis y el reconocimiento de voz, la entrada de imágenes y documentos, la traducción, el renderizado de Markdown, LaTeX y Mermaid, y la importación desde Cherry Studio y Chatbox.",
          "El README también cita memoria a largo plazo, world books para contexto de estilo rol, tareas programadas en Android y escritorio, y un sandbox de Linux en el móvil (PRoot en Android, iSH en iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Kelivo no ejecuta modelos de lenguaje por sí mismo; el modelo se ejecuta en el proveedor o endpoint que conectes.** Las páginas leídas describen estas piezas."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos de chat",
            "Según el proyecto": "Tus claves de API, inicio de sesión o endpoint compatible con OpenAI",
            "Límite": "El proveedor factura el uso; sin motor propio"
          },
          {
            "Elemento": "MCP y skills",
            "Según el proyecto": "MCP por Streamable HTTP, SSE o STDIO; skills con SKILL.md",
            "Límite": "En móviles, STDIO corre en el sandbox de Linux"
          },
          {
            "Elemento": "Espacios de trabajo",
            "Según el proyecto": "Herramientas de shell y archivos, cambios como diff, aprobaciones",
            "Límite": "Comandos de escritorio sin sandbox"
          },
          {
            "Elemento": "Voz",
            "Según el proyecto": "Voz del sistema o servicios en la nube; modelos sin conexión",
            "Límite": "Sin conexión solo en reconocimiento de voz"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad dice que Kelivo no recopila datos personales y que tus prompts van a los proveedores que configures.** PromptQuorum leyó la política, el README y la ficha de la App Store el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice que las claves de API, los ajustes, el historial de chat y los adjuntos se guardan en local en el dispositivo, y que la app no usa SDK de analítica ni de publicidad de terceros.",
          "La sección de privacidad de la App Store indica que el desarrollador no recopila ningún dato de la app.",
          "Si configuras proveedores de IA o de búsqueda, tus prompts y los archivos elegidos se les envían y se aplican sus propias políticas, según la política.",
          "Las copias de seguridad van a WebDAV, almacenamiento compatible con S3 o un archivo local solo cuando tú lo decides, según el README.",
          "El texto de la política leído lleva la fecha 2 de septiembre de 2025 y no describe funciones posteriores como el inicio de sesión de suscripción, los espacios de trabajo o las tareas programadas; compruébalo con las funciones que uses.",
          "En escritorio, los comandos de los espacios de trabajo se ejecutan con los permisos de tu cuenta de usuario y sin sandbox, según el README, que aconseja mantener activada la aprobación de comandos.",
          "El README cita servicios de retransmisión de API como patrocinadores; PromptQuorum no los revisó, y cualquier proveedor que uses ve tus prompts.",
          "Ni la política, ni el README, ni la página de la App Store indican dirección de empresa ni país, así que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo frente a alternativas",
        "content": [
          "Estos clientes de chat también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Kelivo",
            "Elígela cuando": "Quieres una app gratuita para móvil y escritorio con tus claves y MCP",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Chatbox](/es/local-llms/chatbox-review)",
            "Elígela cuando": "Quieres otro cliente de chat para móvil y escritorio",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Cherry Studio](/es/local-llms/cherry-studio-ai-desktop-client)",
            "Elígela cuando": "Solo necesitas un cliente de chat de escritorio",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[RikkaHub](/es/power-local-llm/rikkahub-review)",
            "Elígela cuando": "Solo necesitas un cliente para Android",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Conduit](/es/power-local-llm/conduit-review)",
            "Elígela cuando": "Quieres un cliente móvil para tu propio servidor Open WebUI",
            "Precio": "iPhone de pago, Android gratis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Kelivo es gratis?",
            "a": "Sí. La App Store lo lista como gratuito, las versiones de GitHub se descargan gratis y el README no cita ningún plan de pago. Los proveedores de modelos y búsqueda facturan aparte si usas tus propias claves."
          },
          {
            "q": "¿Puedo usar Kelivo con mi propio servidor?",
            "a": "El README dice que Kelivo admite cualquier endpoint compatible con OpenAI, incluidos modelos autoalojados, con cabeceras personalizadas y un proxy HTTP, HTTPS o SOCKS5 por proveedor. PromptQuorum no probó una configuración de servidor concreta."
          },
          {
            "q": "¿Cómo instalo Kelivo en Android?",
            "a": "El README remite a los usuarios de Android a las versiones de GitHub, que incluyen APK para tres arquitecturas de CPU; PromptQuorum no encontró ficha en Google Play el 22 de diciembre de 2026. La versión para iPhone está en la App Store y requiere iOS 15.0 o posterior."
          },
          {
            "q": "¿Qué licencia usa Kelivo?",
            "a": "AGPL-3.0, según el repositorio de GitHub; el archivo LICENSE es la GNU Affero General Public License versión 3. Léela antes de modificar o alojar el código."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Kelivo encaja con quien quiere un cliente de chat gratuito para iPhone, Android y escritorio que funcione con sus propias claves de API o endpoints, y valora MCP, skills y espacios de trabajo en la misma app.",
          "Las reservas: no ejecuta modelos por sí mismo, en Android se instala desde un APK de GitHub, el texto de privacidad leído es anterior a varias funciones, no se indica país de sede y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README y archivos de licencia.",
          "[Versiones](https://github.com/Chevey339/kelivo/releases) — Historial de versiones y archivos.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — Ficha de la tienda e historial de versiones.",
          "[Sitio web](https://kelivo.psycheas.top) — Funciones, plataformas y proveedores.",
          "[Política de privacidad](https://kelivo.psycheas.top/privacy-policy) — Declaraciones sobre el tratamiento de datos."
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
    "heroImage": "/images/kelivo-review-hero-fr.webp",
    "title": "Test de Kelivo : client de chat LLM open source pour iPhone, Android et bureau",
    "seoTitle": "Test de Kelivo : appli de chat LLM gratuite pour iPhone et Android, AGPL-3.0",
    "intro": "Kelivo est un client de chat LLM gratuit et open source pour iPhone, Android, macOS, Windows et Linux. Vous apportez vos propres clés API ou un point d’accès compatible OpenAI, et il ajoute des serveurs MCP, des skills, une mémoire et des espaces de travail. Ce test couvre la licence, les déclarations de confidentialité et ce qui s’exécute où.",
    "metaDescription": "Kelivo est un client de chat LLM gratuit sous AGPL-3.0 pour iPhone, Android, macOS, Windows et Linux, avec vos clés API, des serveurs MCP et des conversations stockées en local. Sources vérifiées.",
    "twitterDescription": "Test de Kelivo : client de chat LLM gratuit et open source pour iPhone et Android avec MCP, skills et stockage local. Sources vérifiées, pas d’essai pratique.",
    "audience": "Les personnes qui veulent une appli de chat gratuite sur mobile et ordinateur, fonctionnant avec leurs propres clés API ou points d’accès, et qui souhaitent lire la licence et les conditions de confidentialité avant d’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "test kelivo",
      "kelivo appli",
      "client chat llm iphone android",
      "kelivo mcp",
      "kelivo confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo est un client de chat LLM gratuit et open source (AGPL-3.0) pour iPhone, Android, macOS, Windows et Linux.** Il n’exécute pas de modèles lui-même : vous connectez vos clés API, une connexion d’abonnement prise en charge ou un point d’accès compatible OpenAI, et les conversations sont stockées sur l’appareil, selon le projet. Ce test repose sur le dépôt, la fiche de l’App Store et la politique de confidentialité, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Kelivo exécute-t-il des modèles d’IA sur mon téléphone ?",
        "answer": "Selon le README, non : Kelivo est un client qui se connecte à des fournisseurs de modèles ou à tout point d’accès compatible OpenAI, y compris des modèles auto-hébergés. Seule la reconnaissance vocale est citée avec des modèles hors ligne sur l’appareil. Les conversations sont stockées en local, et la politique de confidentialité indique que les prompts vont aux fournisseurs que vous configurez.",
        "bullets": [
          "Gratuit ; AGPL-3.0 ; les fournisseurs de modèles et de recherche facturent à part.",
          "iPhone via l’App Store, Android en APK GitHub, plus macOS, Windows et Linux.",
          "Version 1.3.10, publiée le 14 décembre 2026 ; dernier commit le 20 décembre 2026."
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
        "label": "Obtenir Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo est un client de chat gratuit et open source pour iPhone, Android et ordinateur qui se connecte à vos propres fournisseurs de modèles et points d’accès ; il n’exécute pas de modèles lui-même."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez une clé de fournisseur, une connexion d’abonnement ou un point d’accès, choisissez un modèle et discutez. En option : serveurs MCP, skills, mémoire à long terme et espaces de travail où le modèle peut lire et modifier des fichiers. Les conversations sont stockées sur votre appareil, avec sauvegarde WebDAV ou S3 facultative."
          }
        ],
        "items": [
          "Licence : AGPL-3.0, code source sur GitHub.",
          "Fournisseurs : OpenAI, Gemini, Claude, DeepSeek, OpenRouter et tout point d’accès compatible OpenAI ; connexion avec des comptes ChatGPT, Grok ou Kimi Code.",
          "Fonctions d’agent : serveurs MCP, skills et espaces de travail avec outils shell et fichiers ; selon le README, l’accès aux fichiers hors des dossiers autorisés et les commandes de bureau demandent une approbation.",
          "Politique de confidentialité : indique que le développeur ne collecte pas de données personnelles et n’utilise ni SDK d’analyse ni SDK publicitaire ; les prompts vont aux fournisseurs que vous configurez.",
          "Dernière version lue : 1.3.10 (14 décembre 2026) ; le dernier commit date du 20 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Kelivo",
        "content": [
          "**Téléchargez Kelivo depuis l’App Store sur iPhone et iPad, ou depuis les versions GitHub sur Android et ordinateur.** La version 1.3.10 propose des APK Android, un IPA iOS, un DMG macOS, des installeurs et un ZIP Windows, et des paquets Linux AppImage, DEB, RPM et tar.gz."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "Élément": "App Store",
            "Lien": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "Élément": "Téléchargements",
            "Lien": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "Élément": "Fichier de licence",
            "Lien": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "Sur Android, l’appli s’installe depuis un fichier APK sur GitHub ; PromptQuorum n’a trouvé aucune fiche Google Play le 22 décembre 2026. Une clé de fournisseur ou un point d’accès est nécessaire avant de pouvoir discuter."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Kelivo"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Kelivo": "1.3.10"
          },
          {
            "Critère": "Publiée le",
            "Kelivo": "14 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Kelivo": "20 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Kelivo": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "Critère": "Prix",
            "Kelivo": "Gratuit"
          },
          {
            "Critère": "Source du modèle",
            "Kelivo": "Vos propres fournisseurs ou points d’accès"
          },
          {
            "Critère": "Conçu avec",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Ce que fait Kelivo",
        "content": [
          "**Kelivo est un client de chat qui réunit de nombreux fournisseurs de modèles, des outils et une mémoire dans une appli pour mobile et ordinateur.** Le README le décrit comme un client LLM open source pour mobile et ordinateur.",
          "Les fonctions citées comprennent la recherche web via des services au choix (Bing, DuckDuckGo, SearXNG, Brave et d’autres), la synthèse et la reconnaissance vocales, la saisie d’images et de documents, la traduction, l’affichage de Markdown, LaTeX et Mermaid, et l’import depuis Cherry Studio et Chatbox.",
          "Le README cite aussi une mémoire à long terme, des world books pour un contexte de type jeu de rôle, des tâches planifiées sur Android et ordinateur, et un bac à sable Linux sur le téléphone (PRoot sur Android, iSH sur iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Kelivo n’exécute pas lui-même de modèles de langage ; le modèle tourne chez le fournisseur ou au point d’accès que vous connectez.** Les pages lues décrivent les éléments suivants."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles de chat",
            "Selon le projet": "Vos clés API, connexion de compte ou point d’accès compatible OpenAI",
            "Limite": "Le fournisseur facture ; pas de moteur intégré"
          },
          {
            "Élément": "MCP et skills",
            "Selon le projet": "MCP via Streamable HTTP, SSE ou STDIO ; skills SKILL.md",
            "Limite": "Sur mobile, STDIO tourne dans le bac à sable Linux"
          },
          {
            "Élément": "Espaces de travail",
            "Selon le projet": "Outils shell et fichiers, modifications en diff, approbations",
            "Limite": "Commandes de bureau hors bac à sable"
          },
          {
            "Élément": "Voix",
            "Selon le projet": "Voix du système ou services cloud ; modèles hors ligne",
            "Limite": "Hors ligne seulement pour la reconnaissance"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité indique que Kelivo ne collecte pas de données personnelles et que vos prompts vont aux fournisseurs que vous configurez.** PromptQuorum a lu la politique, le README et la fiche de l’App Store le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique que les clés API, les réglages, l’historique de conversation et les pièces jointes sont stockés en local sur l’appareil, et que l’appli n’utilise ni SDK d’analyse ni SDK publicitaire tiers.",
          "La section confidentialité de l’App Store précise que le développeur ne collecte aucune donnée via l’appli.",
          "Si vous configurez des fournisseurs d’IA ou de recherche, vos prompts et les fichiers choisis leur sont envoyés et leurs propres politiques s’appliquent, selon la politique.",
          "Les sauvegardes vont vers WebDAV, un stockage compatible S3 ou un fichier local uniquement quand vous le décidez, selon le README.",
          "Le texte de la politique lu porte la date du 2 septembre 2025 et ne décrit pas les fonctions ultérieures comme la connexion d’abonnement, les espaces de travail ou les tâches planifiées ; vérifiez-le par rapport aux fonctions que vous utilisez.",
          "Sur ordinateur, les commandes des espaces de travail s’exécutent avec les droits de votre compte utilisateur et sans bac à sable, selon le README, qui conseille de laisser l’approbation des commandes activée.",
          "Le README cite des services de relais d’API comme sponsors ; PromptQuorum ne les a pas examinés, et tout fournisseur que vous utilisez voit vos prompts.",
          "Ni la politique, ni le README, ni la page de l’App Store n’indiquent d’adresse d’entreprise ni de pays ; aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo face aux alternatives",
        "content": [
          "Ces clients de chat figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Kelivo",
            "À choisir si": "Vous voulez une appli gratuite sur mobile et ordinateur avec vos clés et MCP",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Chatbox](/fr/local-llms/chatbox-review)",
            "À choisir si": "Vous voulez un autre client de chat pour mobile et ordinateur",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Cherry Studio](/fr/local-llms/cherry-studio-ai-desktop-client)",
            "À choisir si": "Il vous faut seulement un client de chat de bureau",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[RikkaHub](/fr/power-local-llm/rikkahub-review)",
            "À choisir si": "Il vous faut seulement un client Android",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Conduit](/fr/power-local-llm/conduit-review)",
            "À choisir si": "Vous voulez un client mobile pour votre propre serveur Open WebUI",
            "Prix": "iPhone payant, Android gratuit ; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kelivo est-il gratuit ?",
            "a": "Oui. L’App Store l’indique gratuit, les versions GitHub se téléchargent gratuitement et le README ne cite aucune offre payante. Les fournisseurs de modèles et de recherche facturent à part si vous utilisez vos propres clés."
          },
          {
            "q": "Puis-je utiliser Kelivo avec mon propre serveur ?",
            "a": "Le README indique que Kelivo prend en charge tout point d’accès compatible OpenAI, y compris des modèles auto-hébergés, avec des en-têtes personnalisés et un proxy HTTP, HTTPS ou SOCKS5 par fournisseur. PromptQuorum n’a pas testé de configuration de serveur précise."
          },
          {
            "q": "Comment installer Kelivo sur Android ?",
            "a": "Le README renvoie les utilisateurs Android aux versions GitHub, qui contiennent des APK pour trois architectures de processeur ; PromptQuorum n’a trouvé aucune fiche Google Play le 22 décembre 2026. La version iPhone est sur l’App Store et exige iOS 15.0 ou ultérieur."
          },
          {
            "q": "Quelle licence utilise Kelivo ?",
            "a": "AGPL-3.0, selon le dépôt GitHub ; le fichier LICENSE est la GNU Affero General Public License version 3. Lisez-la avant de modifier ou d’héberger le code."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kelivo convient à ceux qui veulent un client de chat gratuit pour iPhone, Android et ordinateur, fonctionnant avec leurs propres clés API ou points d’accès, et qui apprécient MCP, les skills et les espaces de travail dans la même appli.",
          "Les réserves : il n’exécute pas de modèles lui-même, Android s’installe depuis un APK GitHub, le texte de confidentialité lu est antérieur à plusieurs fonctions, aucun pays de siège n’est indiqué et PromptQuorum n’a pas testé l’appli."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README et fichiers de licence.",
          "[Versions](https://github.com/Chevey339/kelivo/releases) — Historique des versions et fichiers.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — Fiche du store et historique des versions.",
          "[Site web](https://kelivo.psycheas.top) — Fonctionnalités, plateformes et fournisseurs.",
          "[Politique de confidentialité](https://kelivo.psycheas.top/privacy-policy) — Déclarations sur le traitement des données."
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
    "heroImage": "/images/kelivo-review-hero-ja.webp",
    "title": "Kelivoレビュー：iPhone・Android・デスクトップ対応のオープンソースLLMチャットクライアント",
    "seoTitle": "Kelivoレビュー：iPhone・Android対応の無料LLMチャットアプリ、AGPL-3.0",
    "intro": "Kelivoは、iPhone、Android、macOS、Windows、Linuxに対応した無料のオープンソースLLMチャットクライアントです。自分のAPIキーまたはOpenAI互換エンドポイントを使い、MCPサーバー、スキル、メモリ、ワークスペースを追加できます。このレビューではライセンス、プライバシーに関する記述、処理がどこで動くかを扱います。",
    "metaDescription": "KelivoはiPhone、Android、macOS、Windows、Linux向けの無料LLMチャットクライアント（AGPL-3.0）。自分のAPIキー、MCPサーバー、端末内のチャット保存に対応。出典確認済み。",
    "twitterDescription": "Kelivoレビュー：MCP、スキル、端末内保存に対応する、iPhone・Android向けの無料オープンソースLLMチャットクライアント。出典確認済み、実機未検証。",
    "audience": "自分のAPIキーやエンドポイントで使える無料のチャットアプリを、スマートフォンとデスクトップの両方で使いたい人。インストール前にライセンスとプライバシー条件を読みたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "kelivo レビュー",
      "kelivo アプリ",
      "llm チャットクライアント iphone android",
      "kelivo mcp",
      "kelivo プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivoは、iPhone、Android、macOS、Windows、Linux向けの無料のオープンソース（AGPL-3.0）LLMチャットクライアントです。** モデルを自分では実行せず、自分のAPIキー、対応するサブスクリプションのサインイン、またはOpenAI互換エンドポイントに接続します。プロジェクトによれば、チャットは端末内に保存されます。このレビューはリポジトリ、App Storeの掲載情報、プライバシーポリシーに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "KelivoはスマートフォンでAIモデルを実行しますか？",
        "answer": "READMEによると、いいえ。Kelivoはモデルプロバイダーや、セルフホストのモデルを含むOpenAI互換エンドポイントに接続するクライアントです。端末内のオフラインモデルが挙げられているのは音声認識だけです。チャットは端末内に保存され、プライバシーポリシーによればプロンプトは設定したプロバイダーに送られます。",
        "bullets": [
          "無料。AGPL-3.0。モデルと検索のプロバイダーの利用料は別途かかります。",
          "iPhoneはApp Store、AndroidはGitHubのAPK。macOS、Windows、Linuxにも対応。",
          "バージョン1.3.10（2026年12月14日公開）、最終コミットは2026年12月20日。"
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
        "label": "Kelivoの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivoは、自分のモデルプロバイダーやエンドポイントに接続する、iPhone・Android・デスクトップ向けの無料オープンソースのチャットクライアントで、モデルは自分では実行しません。"
          },
          {
            "type": "plain-terms",
            "text": "プロバイダーのキー、サブスクリプションのサインイン、またはエンドポイントを追加し、モデルを選んでチャットします。MCPサーバー、スキル、長期メモリ、モデルがファイルを読み書きできるワークスペースは任意で使えます。会話は端末内に保存され、WebDAVまたはS3へのバックアップも選べます。"
          }
        ],
        "items": [
          "ライセンス：AGPL-3.0。ソースコードはGitHubで公開。",
          "プロバイダー：OpenAI、Gemini、Claude、DeepSeek、OpenRouter、任意のOpenAI互換エンドポイント。ChatGPT、Grok、Kimi Codeのアカウントでサインイン可能。",
          "エージェント機能：MCPサーバー、スキル、シェルとファイルのツールを使えるワークスペース。READMEによると、許可したフォルダ外のファイルアクセスとデスクトップのコマンドは承認が必要。",
          "プライバシーポリシー：開発者は個人データを収集せず、分析や広告のSDKも使わないと記載。プロンプトは設定したプロバイダーに送られる。",
          "確認した最新リリース：1.3.10（2026年12月14日）。最新のコミットは2026年12月20日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kelivoを入手する",
        "content": [
          "**KelivoはiPhoneとiPadではApp Storeから、AndroidとデスクトップではGitHubのリリースページから入手します。** 1.3.10のリリースには、AndroidのAPK、iOSのIPA、macOSのDMG、Windowsのインストーラーとzip、LinuxのAppImage、DEB、RPM、tar.gzが並んでいます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "項目": "App Store",
            "リンク": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "項目": "ライセンスファイル",
            "リンク": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "Androidでは、GitHub上のAPKファイルからインストールします。PromptQuorumは2026年12月22日時点でGoogle Playの掲載を見つけられませんでした。チャットするには、モデルプロバイダーのキーまたはエンドポイントが必要です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Kelivo"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Kelivo": "1.3.10"
          },
          {
            "項目": "公開日",
            "Kelivo": "2026年12月14日"
          },
          {
            "項目": "mainの最終コミット",
            "Kelivo": "2026年12月20日"
          },
          {
            "項目": "ライセンス",
            "Kelivo": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Kelivo": "iPhone、Android、macOS、Windows、Linux"
          },
          {
            "項目": "料金",
            "Kelivo": "無料"
          },
          {
            "項目": "モデルの提供元",
            "Kelivo": "自分のプロバイダーまたはエンドポイント"
          },
          {
            "項目": "開発基盤",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Kelivoでできること",
        "content": [
          "**Kelivoは、多数のモデルプロバイダー、ツール、メモリを、スマートフォンとデスクトップの1つのアプリにまとめたチャットクライアントです。** READMEはモバイルとデスクトップ向けのオープンソースLLMクライアントと説明しています。",
          "挙げられている機能は、選べる検索サービス（Bing、DuckDuckGo、SearXNG、Braveなど）によるWeb検索、音声読み上げと音声認識、画像とドキュメントの入力、翻訳、Markdown・LaTeX・Mermaidの表示、Cherry StudioとChatboxからのインポートなどです。",
          "READMEには、長期メモリ、ロールプレイ向けのコンテキストを扱うワールドブック、Androidとデスクトップのスケジュールタスク、、スマートフォン上のLinuxサンドボックス（AndroidはPRoot、iPhoneはiSH）も記載されています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Kelivoは言語モデルを自分では実行せず、モデルは接続したプロバイダーまたはエンドポイントで動きます。** 確認したページには次の要素が記されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "チャットモデル",
            "プロジェクトの説明": "自分のAPIキー、アカウントのサインイン、OpenAI互換エンドポイント",
            "制約": "利用料はプロバイダー課金。独自のエンジンなし"
          },
          {
            "項目": "MCPとスキル",
            "プロジェクトの説明": "Streamable HTTP・SSE・STDIOのMCP。SKILL.mdのスキル",
            "制約": "スマートフォンではSTDIOサーバーはLinuxサンドボックス内"
          },
          {
            "項目": "ワークスペース",
            "プロジェクトの説明": "シェルとファイルのツール、差分表示、承認",
            "制約": "デスクトップのコマンドはサンドボックスなし"
          },
          {
            "項目": "音声",
            "プロジェクトの説明": "システム音声またはクラウド。オフライン認識モデル",
            "制約": "オフライン対応は音声認識のみ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーは、Kelivoは個人データを収集せず、プロンプトは設定したプロバイダーに送られると述べています。** PromptQuorumは2026年12月22日にポリシー、README、App Storeの掲載情報を読みましたが、ネットワーク通信は検査していません。"
        ],
        "items": [
          "ポリシーによると、APIキー、設定、チャット履歴、添付ファイルは端末内に保存され、アプリは分析用や第三者広告のSDKを使いません。",
          "App Storeのプライバシー欄は、開発者はこのアプリからデータを収集しないと記しています。",
          "AIや検索のプロバイダーを設定すると、プロンプトと選んだファイルがそのプロバイダーに送られ、各社のポリシーが適用されると、ポリシーは述べています。",
          "READMEによると、バックアップはWebDAV、S3互換ストレージ、ローカルファイルへ、利用者が選んだときだけ行われます。",
          "確認したポリシーの本文の日付は2025年9月2日で、サブスクリプションのサインイン、ワークスペース、スケジュールタスクなど後の機能には触れていません。利用する機能に照らして確認してください。",
          "READMEによると、デスクトップではワークスペースのコマンドはユーザーアカウントの権限で、サンドボックスなしで実行されます。READMEはコマンドの承認をオンにしておくよう勧めています。",
          "READMEはスポンサーとしてAPI中継サービスを挙げています。PromptQuorumはそれらを調べておらず、どのプロバイダーを使ってもプロンプトはそこから見えます。",
          "ポリシー、README、App Storeのページのいずれにも会社の住所や国の記載がないため、運営元の国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivoと他のツールの比較",
        "content": [
          "次のチャットクライアントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Kelivo",
            "こんなときに": "自分のキーとMCPで使える無料アプリを、スマートフォンとデスクトップの両方で使いたいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Chatbox](/ja/local-llms/chatbox-review)",
            "こんなときに": "スマートフォンとデスクトップ向けの別のチャットクライアントがほしいとき",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Cherry Studio](/ja/local-llms/cherry-studio-ai-desktop-client)",
            "こんなときに": "デスクトップのチャットクライアントだけで足りるとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[RikkaHub](/ja/power-local-llm/rikkahub-review)",
            "こんなときに": "Androidのクライアントだけで足りるとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Conduit](/ja/power-local-llm/conduit-review)",
            "こんなときに": "自分のOpen WebUIサーバー向けのスマートフォンクライアントがほしいとき",
            "価格": "iPhoneは有料、Androidは無料、GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Kelivoは無料ですか？",
            "a": "はい。App Storeでは無料と表示され、GitHubのビルドも無料でダウンロードでき、READMEに有料プランの記載はありません。自分のキーを使う場合、モデルと検索のプロバイダーには別途課金されます。"
          },
          {
            "q": "自分のサーバーでKelivoを使えますか？",
            "a": "READMEによると、Kelivoはセルフホストのモデルを含む任意のOpenAI互換エンドポイントに対応し、プロバイダーごとにカスタムヘッダーとHTTP・HTTPS・SOCKS5プロキシを設定できます。PromptQuorumは特定のサーバー構成は試していません。"
          },
          {
            "q": "AndroidにKelivoをインストールするには？",
            "a": "READMEはAndroidの利用者にGitHubのリリースページを案内しており、3種類のCPUアーキテクチャ向けAPKが置かれています。PromptQuorumは2026年12月22日時点でGoogle Playの掲載を見つけられませんでした。iPhone版はApp Storeにあり、iOS 15.0以降が必要です。"
          },
          {
            "q": "Kelivoのライセンスは？",
            "a": "GitHubのリポジトリによるとAGPL-3.0で、LICENSEファイルはGNU Affero General Public License第3版です。コードを改変したりホストしたりする前にお読みください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Kelivoは、自分のAPIキーやエンドポイントで使える無料のチャットクライアントをiPhone、Android、デスクトップで使いたく、MCP、スキル、ワークスペースも同じアプリで使いたい人に向いています。",
          "注意点：モデルを自分では実行しないこと、AndroidはGitHubのAPKからインストールすること、確認したプライバシーポリシーの本文が複数の機能より古いこと、運営元の国が記載されていないこと、PromptQuorumがアプリを検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — READMEとライセンスファイル。",
          "[リリース](https://github.com/Chevey339/kelivo/releases) — リリース履歴と配布ファイル。",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — ストアの掲載情報とバージョン履歴。",
          "[公式サイト](https://kelivo.psycheas.top) — 機能、対応環境、対応プロバイダー。",
          "[プライバシーポリシー](https://kelivo.psycheas.top/privacy-policy) — データの扱いに関する記述。"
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
    "heroImage": "/images/kelivo-review-hero-zh.webp",
    "title": "Kelivo 评测：支持 iPhone、Android 和桌面的开源 LLM 聊天客户端",
    "seoTitle": "Kelivo 评测：适用于 iPhone 和 Android 的免费 LLM 聊天应用，AGPL-3.0",
    "intro": "Kelivo 是适用于 iPhone、Android、macOS、Windows 和 Linux 的免费开源 LLM 聊天客户端。你可以使用自己的 API 密钥或兼容 OpenAI 的接口，并加入 MCP 服务器、技能、记忆和工作区。本评测涵盖许可证、隐私说明，以及哪些部分在哪里运行。",
    "metaDescription": "Kelivo 是适用于 iPhone、Android、macOS、Windows 和 Linux 的免费 LLM 聊天客户端（AGPL-3.0），支持自己的 API 密钥、MCP 服务器和本地聊天存储。已核对来源。",
    "twitterDescription": "Kelivo 评测：支持 MCP、技能和本地聊天存储的免费开源 LLM 聊天客户端，适用于 iPhone 和 Android。已核对来源，未实测。",
    "audience": "想要在手机和桌面上使用同一款免费聊天应用、搭配自己的 API 密钥或接口，并希望安装前先阅读许可证和隐私条款的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "kelivo 评测",
      "kelivo 应用",
      "llm 聊天客户端 iphone android",
      "kelivo mcp",
      "kelivo 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo 是适用于 iPhone、Android、macOS、Windows 和 Linux 的免费开源（AGPL-3.0）LLM 聊天客户端。** 它自己不运行模型：你连接自己的 API 密钥、受支持的订阅登录或兼容 OpenAI 的接口，据项目称，聊天记录保存在设备上。本评测依据代码仓库、App Store 页面和隐私政策，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Kelivo 会在我的手机上运行 AI 模型吗？",
        "answer": "据 README，不会：Kelivo 是连接模型服务商或任何兼容 OpenAI 的接口（包括自托管模型）的客户端。只有语音识别被列为带离线设备端模型。聊天记录保存在本地，隐私政策称提示词会发送给你配置的服务商。",
        "bullets": [
          "免费；AGPL-3.0；模型和搜索服务商另行收费。",
          "iPhone 通过 App Store，Android 使用 GitHub 的 APK，另有 macOS、Windows 和 Linux。",
          "版本 1.3.10，发布于 2026年12月14日；最近一次提交为 2026年12月20日。"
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
        "label": "获取 Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo 是适用于 iPhone、Android 和桌面的免费开源聊天客户端，连接你自己的模型服务商和接口；它自己不运行模型。"
          },
          {
            "type": "plain-terms",
            "text": "添加服务商密钥、订阅登录或接口，选择模型即可聊天。可选功能包括 MCP 服务器、技能、长期记忆，以及让模型读取和编辑文件的工作区。对话保存在你的设备上，可选用 WebDAV 或 S3 备份。"
          }
        ],
        "items": [
          "许可：AGPL-3.0，源码在 GitHub 上。",
          "服务商：OpenAI、Gemini、Claude、DeepSeek、OpenRouter 和任何兼容 OpenAI 的接口；可用 ChatGPT、Grok 或 Kimi Code 账号登录。",
          "智能体功能：MCP 服务器、技能，以及带 shell 和文件工具的工作区；据 README，访问授权文件夹之外的文件和桌面命令需要批准。",
          "隐私政策：称开发者不收集个人数据，也不使用分析或广告 SDK；提示词会发送给你配置的服务商。",
          "已读取的最新版本：1.3.10（2026年12月14日）；最近一次提交为 2026年12月20日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Kelivo",
        "content": [
          "**在 iPhone 和 iPad 上从 App Store 获取 Kelivo，在 Android 和桌面上从 GitHub 发布页获取。** 1.3.10 版本提供 Android APK、iOS IPA、macOS DMG、Windows 安装程序和 ZIP，以及 Linux 的 AppImage、DEB、RPM 和 tar.gz 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "项目": "App Store",
            "链接": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "项目": "下载",
            "链接": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "项目": "许可证文件",
            "链接": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "在 Android 上，应用通过 GitHub 上的 APK 文件安装；PromptQuorum 在 2026年12月22日 没有找到 Google Play 页面。开始聊天前需要模型服务商的密钥或接口。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Kelivo"
        ],
        "rows": [
          {
            "项目": "版本",
            "Kelivo": "1.3.10"
          },
          {
            "项目": "发布日期",
            "Kelivo": "2026年12月14日"
          },
          {
            "项目": "main 最近提交",
            "Kelivo": "2026年12月20日"
          },
          {
            "项目": "许可",
            "Kelivo": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "Kelivo": "iPhone、Android、macOS、Windows、Linux"
          },
          {
            "项目": "价格",
            "Kelivo": "免费"
          },
          {
            "项目": "模型来源",
            "Kelivo": "你自己的服务商或接口"
          },
          {
            "项目": "开发框架",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Kelivo 能做什么",
        "content": [
          "**Kelivo 是一款聊天客户端，把多家模型服务商、工具和记忆集中在手机和桌面的同一个应用里。** README 将其描述为面向移动端和桌面的开源 LLM 客户端。",
          "列出的功能包括可选服务的网页搜索（Bing、DuckDuckGo、SearXNG、Brave 等）、语音合成与语音识别、图片和文档输入、翻译、Markdown、LaTeX 与 Mermaid 渲染，以及从 Cherry Studio 和 Chatbox 导入。",
          "README 还列出长期记忆、用于角色扮演式上下文的世界书、Android 和桌面上的定时任务，以及手机上的 Linux 沙盒（Android 用 PRoot，iPhone 用 iSH）。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Kelivo 自己不运行语言模型；模型运行在你所连接的服务商或接口那一端。** 已读取的页面描述了以下部分。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "聊天模型",
            "项目方说明": "自己的 API 密钥、账号登录或兼容 OpenAI 的接口",
            "限制": "服务商计费；无内置模型引擎"
          },
          {
            "项目": "MCP 与技能",
            "项目方说明": "MCP 支持 Streamable HTTP、SSE、STDIO；SKILL.md 技能",
            "限制": "手机上 STDIO 服务器运行在 Linux 沙盒内"
          },
          {
            "项目": "工作区",
            "项目方说明": "shell 与文件工具，改动以 diff 显示，需批准",
            "限制": "桌面命令不在沙盒中运行"
          },
          {
            "项目": "语音",
            "项目方说明": "系统语音或云服务；离线识别模型",
            "限制": "仅语音识别可离线"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**隐私政策称 Kelivo 不收集个人数据，你的提示词会发送给你配置的服务商。** PromptQuorum 于 2026年12月22日 阅读了政策、README 和 App Store 页面，没有检查网络流量。"
        ],
        "items": [
          "政策称，API 密钥、设置、聊天记录和附件保存在设备本地，应用不使用分析或第三方广告 SDK。",
          "App Store 的隐私栏目称，开发者不会通过该应用收集任何数据。",
          "据政策，如果你配置 AI 或搜索服务商，提示词和所选文件会发送给它们，适用其各自的政策。",
          "据 README，备份只在你选择时才发送到 WebDAV、兼容 S3 的存储或本地文件。",
          "已读取的政策文本标注日期为 2025年9月2日，没有描述订阅登录、工作区或定时任务等后来的功能；请对照你使用的功能自行核对。",
          "据 README，在桌面上，工作区命令以你的用户账户权限运行，不在沙盒中；README 建议保持命令批准开启。",
          "README 把 API 中转服务列为赞助商；PromptQuorum 没有审查它们，而你使用的任何服务商都能看到你的提示词。",
          "政策、README 和 App Store 页面都没有写明公司地址或国家，因此不显示总部国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo 与其他工具对比",
        "content": [
          "下列聊天客户端也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Kelivo",
            "适合选它的情况": "想要手机和桌面通用、可用自己密钥和 MCP 的免费应用",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Chatbox](/zh/local-llms/chatbox-review)",
            "适合选它的情况": "想要另一款手机和桌面通用的聊天客户端",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Cherry Studio](/zh/local-llms/cherry-studio-ai-desktop-client)",
            "适合选它的情况": "只需要桌面聊天客户端",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[RikkaHub](/zh/power-local-llm/rikkahub-review)",
            "适合选它的情况": "只需要 Android 客户端",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Conduit](/zh/power-local-llm/conduit-review)",
            "适合选它的情况": "想要连接自己 Open WebUI 服务器的手机客户端",
            "价格": "iPhone 付费，Android 免费；GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Kelivo 免费吗？",
            "a": "是。App Store 标为免费，GitHub 构建可免费下载，README 没有提到付费档。使用自己的密钥时，模型和搜索服务商另行收费。"
          },
          {
            "q": "可以把 Kelivo 用于我自己的服务器吗？",
            "a": "据 README，Kelivo 支持任何兼容 OpenAI 的接口（包括自托管模型），可按服务商设置自定义请求头以及 HTTP、HTTPS 或 SOCKS5 代理。PromptQuorum 没有测试具体的服务器配置。"
          },
          {
            "q": "怎样在 Android 上安装 Kelivo？",
            "a": "README 让 Android 用户去 GitHub 发布页，那里提供三种 CPU 架构的 APK；PromptQuorum 在 2026年12月22日 没有找到 Google Play 页面。iPhone 版在 App Store，需要 iOS 15.0 或更高版本。"
          },
          {
            "q": "Kelivo 采用什么许可？",
            "a": "据 GitHub 仓库为 AGPL-3.0；LICENSE 文件是 GNU Affero 通用公共许可证第 3 版。修改或托管代码之前请先阅读。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Kelivo 适合想要在 iPhone、Android 和桌面上使用同一款免费聊天客户端、搭配自己的 API 密钥或接口，并希望在同一应用里使用 MCP、技能和工作区的用户。",
          "保留意见：它自己不运行模型，Android 需从 GitHub 安装 APK，已读取的隐私政策文本早于多项功能，未说明总部国家，PromptQuorum 也没有实测该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README 与许可证文件。",
          "[发布版本](https://github.com/Chevey339/kelivo/releases) — 发布历史与安装包。",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — 商店页面与版本历史。",
          "[官网](https://kelivo.psycheas.top) — 功能、平台与服务商。",
          "[隐私政策](https://kelivo.psycheas.top/privacy-policy) — 数据处理说明。"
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
    "heroImage": "/images/kelivo-review-hero-pt.webp",
    "title": "Análise do Kelivo: cliente de chat LLM de código aberto para iPhone, Android e desktop",
    "seoTitle": "Análise do Kelivo: app de chat LLM grátis para iPhone e Android, AGPL-3.0",
    "intro": "O Kelivo é um cliente de chat LLM gratuito e de código aberto para iPhone, Android, macOS, Windows e Linux. Você traz suas próprias chaves de API ou um endpoint compatível com OpenAI, e ele acrescenta servidores MCP, skills, memória e espaços de trabalho. Esta análise cobre a licença, as declarações de privacidade e o que roda onde.",
    "metaDescription": "O Kelivo é um cliente de chat LLM gratuito sob AGPL-3.0 para iPhone, Android, macOS, Windows e Linux, com suas chaves de API, servidores MCP e chats guardados localmente. Fontes conferidas.",
    "twitterDescription": "Análise do Kelivo: cliente de chat LLM gratuito e de código aberto para iPhone e Android com MCP, skills e armazenamento local. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem um app de chat gratuito para celular e desktop que funcione com as próprias chaves de API ou endpoints, e que querem ler a licença e as condições de privacidade antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "análise kelivo",
      "kelivo app",
      "cliente chat llm iphone android",
      "kelivo mcp",
      "kelivo privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Kelivo é um cliente de chat LLM gratuito e de código aberto (AGPL-3.0) para iPhone, Android, macOS, Windows e Linux.** Ele não executa modelos por conta própria: você conecta suas chaves de API, um login de assinatura compatível ou um endpoint compatível com OpenAI, e os chats ficam guardados no dispositivo, segundo o projeto. Esta análise se baseia no repositório, na página da App Store e na política de privacidade, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kelivo executa modelos de IA no meu celular?",
        "answer": "Segundo o README, não: o Kelivo é um cliente que se conecta a provedores de modelos ou a qualquer endpoint compatível com OpenAI, inclusive modelos auto-hospedados. Só o reconhecimento de voz é listado com modelos offline no dispositivo. Os chats ficam guardados localmente, e a política de privacidade diz que os prompts vão para os provedores que você configurar.",
        "bullets": [
          "Grátis; AGPL-3.0; provedores de modelos e de busca cobram à parte.",
          "iPhone pela App Store, Android como APK do GitHub, além de macOS, Windows e Linux.",
          "Versão 1.3.10, publicada em 14 de dezembro de 2026; último commit em 20 de dezembro de 2026."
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
        "label": "Obter o Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-kelivo"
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
            "text": "O Kelivo é um cliente de chat gratuito e de código aberto para iPhone, Android e desktop que se conecta aos seus próprios provedores de modelos e endpoints; ele não executa modelos por conta própria."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona uma chave de provedor, um login de assinatura ou um endpoint, escolhe um modelo e conversa. Como extras opcionais há servidores MCP, skills, memória de longo prazo e espaços de trabalho em que o modelo pode ler e editar arquivos. As conversas ficam no seu dispositivo, com backup opcional em WebDAV ou S3."
          }
        ],
        "items": [
          "Licença: AGPL-3.0, com o código-fonte no GitHub.",
          "Provedores: OpenAI, Gemini, Claude, DeepSeek, OpenRouter e qualquer endpoint compatível com OpenAI; login com contas do ChatGPT, Grok ou Kimi Code.",
          "Recursos de agente: servidores MCP, skills e espaços de trabalho com ferramentas de shell e arquivos; segundo o README, o acesso a arquivos fora das pastas autorizadas e os comandos de desktop pedem aprovação.",
          "Política de privacidade: diz que o desenvolvedor não coleta dados pessoais nem usa SDKs de análise ou publicidade; os prompts vão para os provedores que você configurar.",
          "Última versão lida: 1.3.10 (14 de dezembro de 2026); o último commit é de 20 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Kelivo",
        "content": [
          "**Baixe o Kelivo na App Store no iPhone e no iPad, ou nas versões do GitHub no Android e no desktop.** A versão 1.3.10 inclui APKs de Android, um IPA de iOS, um DMG de macOS, instaladores e um ZIP de Windows, e pacotes de Linux em AppImage, DEB, RPM e tar.gz."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "Item": "App Store",
            "Link": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "Item": "Downloads",
            "Link": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "Item": "Arquivo de licença",
            "Link": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "No Android o app é instalado a partir de um arquivo APK no GitHub; a PromptQuorum não encontrou página no Google Play em 22 de dezembro de 2026. É preciso uma chave de provedor ou um endpoint antes de conversar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Kelivo"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Kelivo": "1.3.10"
          },
          {
            "Atributo": "Publicada",
            "Kelivo": "14 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "Kelivo": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Kelivo": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "Atributo": "Preço",
            "Kelivo": "Grátis"
          },
          {
            "Atributo": "Origem do modelo",
            "Kelivo": "Seus próprios provedores ou endpoints"
          },
          {
            "Atributo": "Criado com",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "O que o Kelivo faz",
        "content": [
          "**O Kelivo é um cliente de chat que reúne vários provedores de modelos, ferramentas e memória em um app para celular e desktop.** O README o descreve como um cliente LLM de código aberto para dispositivos móveis e desktop.",
          "Entre os recursos citados estão busca na web por serviços à escolha (Bing, DuckDuckGo, SearXNG, Brave e outros), síntese e reconhecimento de voz, entrada de imagens e documentos, tradução, renderização de Markdown, LaTeX e Mermaid, e importação do Cherry Studio e do Chatbox.",
          "O README também cita memória de longo prazo, world books para contexto no estilo de roleplay, tarefas agendadas no Android e no desktop, e um sandbox de Linux no celular (PRoot no Android, iSH no iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Kelivo não executa modelos de linguagem por conta própria; o modelo roda no provedor ou endpoint que você conectar.** As páginas lidas descrevem estas peças."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos de chat",
            "Segundo o projeto": "Suas chaves de API, login de conta ou endpoint compatível com OpenAI",
            "Limite": "O provedor cobra o uso; sem motor próprio"
          },
          {
            "Item": "MCP e skills",
            "Segundo o projeto": "MCP via Streamable HTTP, SSE ou STDIO; skills em SKILL.md",
            "Limite": "No celular, STDIO roda no sandbox de Linux"
          },
          {
            "Item": "Espaços de trabalho",
            "Segundo o projeto": "Ferramentas de shell e arquivos, mudanças em diff, aprovações",
            "Limite": "Comandos de desktop sem sandbox"
          },
          {
            "Item": "Voz",
            "Segundo o projeto": "Voz do sistema ou serviços na nuvem; modelos offline",
            "Limite": "Offline só no reconhecimento de voz"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade diz que o Kelivo não coleta dados pessoais e que seus prompts vão para os provedores que você configurar.** A PromptQuorum leu a política, o README e a página da App Store em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz que chaves de API, configurações, histórico de chat e anexos ficam guardados localmente no dispositivo, e que o app não usa SDKs de análise nem de publicidade de terceiros.",
          "A seção de privacidade da App Store informa que o desenvolvedor não coleta nenhum dado do app.",
          "Se você configurar provedores de IA ou de busca, seus prompts e os arquivos escolhidos são enviados a eles e valem as políticas de cada um, segundo a política.",
          "Os backups vão para WebDAV, armazenamento compatível com S3 ou um arquivo local apenas quando você decide, segundo o README.",
          "O texto da política lido traz a data 2 de setembro de 2025 e não descreve recursos posteriores, como login de assinatura, espaços de trabalho ou tarefas agendadas; confira-o com os recursos que você usa.",
          "No desktop, os comandos dos espaços de trabalho rodam com as permissões da sua conta de usuário e sem sandbox, segundo o README, que aconselha manter a aprovação de comandos ativada.",
          "O README cita serviços de retransmissão de API como patrocinadores; a PromptQuorum não os analisou, e qualquer provedor que você usar vê os seus prompts.",
          "Nem a política, nem o README, nem a página da App Store indicam endereço da empresa ou país, então nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo x alternativas",
        "content": [
          "Estes clientes de chat também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Kelivo",
            "Escolha quando": "Você quer um app gratuito para celular e desktop com suas chaves e MCP",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Chatbox](/pt/local-llms/chatbox-review)",
            "Escolha quando": "Você quer outro cliente de chat para celular e desktop",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Cherry Studio](/pt/local-llms/cherry-studio-ai-desktop-client)",
            "Escolha quando": "Você só precisa de um cliente de chat para desktop",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[RikkaHub](/pt/power-local-llm/rikkahub-review)",
            "Escolha quando": "Você só precisa de um cliente para Android",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Conduit](/pt/power-local-llm/conduit-review)",
            "Escolha quando": "Você quer um cliente de celular para o seu próprio servidor Open WebUI",
            "Preço": "iPhone pago, Android grátis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Kelivo é grátis?",
            "a": "Sim. A App Store o lista como gratuito, as versões do GitHub são baixadas de graça e o README não cita nenhum plano pago. Provedores de modelos e de busca cobram à parte se você usar as próprias chaves."
          },
          {
            "q": "Posso usar o Kelivo com o meu próprio servidor?",
            "a": "O README diz que o Kelivo aceita qualquer endpoint compatível com OpenAI, inclusive modelos auto-hospedados, com cabeçalhos personalizados e um proxy HTTP, HTTPS ou SOCKS5 por provedor. A PromptQuorum não testou uma configuração de servidor específica."
          },
          {
            "q": "Como instalo o Kelivo no Android?",
            "a": "O README encaminha os usuários de Android às versões do GitHub, que trazem APKs para três arquiteturas de CPU; a PromptQuorum não encontrou página no Google Play em 22 de dezembro de 2026. A versão para iPhone está na App Store e exige iOS 15.0 ou posterior."
          },
          {
            "q": "Qual licença o Kelivo usa?",
            "a": "AGPL-3.0, segundo o repositório do GitHub; o arquivo LICENSE é a GNU Affero General Public License versão 3. Leia-o antes de modificar ou hospedar o código."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Kelivo serve a quem quer um cliente de chat gratuito para iPhone, Android e desktop que funcione com as próprias chaves de API ou endpoints, e valoriza MCP, skills e espaços de trabalho no mesmo app.",
          "As ressalvas: ele não executa modelos por conta própria, no Android a instalação é por um APK do GitHub, o texto de privacidade lido é anterior a vários recursos, nenhum país de sede é informado e a PromptQuorum não testou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README e arquivos de licença.",
          "[Versões](https://github.com/Chevey339/kelivo/releases) — Histórico de versões e arquivos.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — Página da loja e histórico de versões.",
          "[Site](https://kelivo.psycheas.top) — Recursos, plataformas e provedores.",
          "[Política de privacidade](https://kelivo.psycheas.top/privacy-policy) — Declarações sobre tratamento de dados."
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
    "heroImage": "/images/kelivo-review-hero-ar.webp",
    "title": "مراجعة Kelivo: عميل دردشة LLM مفتوح المصدر لـ iPhone وAndroid وسطح المكتب",
    "seoTitle": "مراجعة Kelivo: تطبيق دردشة LLM مجاني لـ iPhone وAndroid بترخيص AGPL-3.0",
    "intro": "Kelivo عميل دردشة LLM مجاني ومفتوح المصدر لأجهزة iPhone وAndroid وmacOS وWindows وLinux. تستخدم مفاتيح API الخاصة بك أو نقطة نهاية متوافقة مع OpenAI، ويضيف خوادم MCP والمهارات والذاكرة ومساحات العمل. تغطي هذه المراجعة الترخيص وبيانات الخصوصية وما يعمل وأين.",
    "metaDescription": "Kelivo عميل دردشة LLM مجاني بترخيص AGPL-3.0 لأجهزة iPhone وAndroid وmacOS وWindows وLinux، بمفاتيح API الخاصة بك وخوادم MCP وتخزين محلي للمحادثات. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة Kelivo: عميل دردشة LLM مجاني ومفتوح المصدر لـ iPhone وAndroid مع MCP والمهارات وتخزين محلي للمحادثات. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "من يريدون تطبيق دردشة مجانيًا للهاتف وسطح المكتب يعمل بمفاتيح API أو نقاط نهاية خاصة بهم، ويريدون قراءة الترخيص وشروط الخصوصية قبل التثبيت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "مراجعة kelivo",
      "تطبيق kelivo",
      "عميل دردشة llm iphone android",
      "kelivo mcp",
      "خصوصية kelivo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo عميل دردشة LLM مجاني ومفتوح المصدر (AGPL-3.0) لأجهزة iPhone وAndroid وmacOS وWindows وLinux.** لا يشغّل النماذج بنفسه: تربط مفاتيح API الخاصة بك أو تسجيل دخول اشتراك مدعومًا أو نقطة نهاية متوافقة مع OpenAI، وتُخزَّن المحادثات على الجهاز بحسب المشروع. تستند هذه المراجعة إلى المستودع وصفحة App Store وسياسة الخصوصية، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Kelivo نماذج الذكاء الاصطناعي على هاتفي؟",
        "answer": "وفق README، لا: Kelivo عميل يتصل بمزودي النماذج أو بأي نقطة نهاية متوافقة مع OpenAI، بما فيها النماذج المستضافة ذاتيًا. وحده التعرف على الكلام مذكور بنماذج تعمل دون اتصال على الجهاز. تُخزَّن المحادثات محليًا، وتقول سياسة الخصوصية إن المطالبات تذهب إلى المزودين الذين تضبطهم.",
        "bullets": [
          "مجاني؛ AGPL-3.0؛ يحاسب مزودو النماذج والبحث بشكل منفصل.",
          "iPhone عبر App Store، وAndroid بملف APK من GitHub، إضافةً إلى macOS وWindows وLinux.",
          "الإصدار 1.3.10، نُشر في 14 ديسمبر 2026؛ وآخر commit في 20 ديسمبر 2026."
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
        "label": "الحصول على Kelivo",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo عميل دردشة مجاني ومفتوح المصدر لأجهزة iPhone وAndroid وسطح المكتب، يتصل بمزودي النماذج ونقاط النهاية الخاصة بك ولا يشغّل النماذج بنفسه."
          },
          {
            "type": "plain-terms",
            "text": "تضيف مفتاح مزود أو تسجيل دخول اشتراك أو نقطة نهاية، ثم تختار نموذجًا وتبدأ الدردشة. تشمل الإضافات الاختيارية خوادم MCP والمهارات وذاكرة طويلة الأمد ومساحات عمل يستطيع النموذج فيها قراءة الملفات وتعديلها. تُخزَّن المحادثات على جهازك، مع نسخ احتياطي اختياري إلى WebDAV أو S3."
          }
        ],
        "items": [
          "الترخيص: AGPL-3.0، والشيفرة المصدرية على GitHub.",
          "المزودون: OpenAI وGemini وClaude وDeepSeek وOpenRouter وأي نقطة نهاية متوافقة مع OpenAI؛ مع تسجيل دخول بحسابات ChatGPT أو Grok أو Kimi Code.",
          "ميزات الوكيل: خوادم MCP والمهارات ومساحات عمل بأدوات shell وملفات؛ ووفق README يتطلب الوصول إلى ملفات خارج المجلدات المصرّح بها وأوامر سطح المكتب موافقة.",
          "سياسة الخصوصية: تقول إن المطوّر لا يجمع بيانات شخصية ولا يستخدم حزم SDK للتحليلات أو الإعلانات؛ وتذهب المطالبات إلى المزودين الذين تضبطهم.",
          "آخر إصدار قُرئ: 1.3.10 (14 ديسمبر 2026)؛ وآخر commit في 20 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Kelivo",
        "content": [
          "**احصل على Kelivo من App Store على iPhone وiPad، أو من صفحة إصدارات GitHub على Android وسطح المكتب.** يتضمن الإصدار 1.3.10 ملفات APK لـ Android وملف IPA لـ iOS وملف DMG لـ macOS ومثبّتات Windows وملف ZIP وحزم Linux بصيغ AppImage وDEB وRPM وtar.gz."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "البند": "App Store",
            "الرابط": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "البند": "ملف الترخيص",
            "الرابط": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "على Android يُثبَّت التطبيق من ملف APK على GitHub؛ ولم تجد PromptQuorum صفحة في Google Play بتاريخ 22 ديسمبر 2026. يلزم مفتاح مزود أو نقطة نهاية قبل أن تبدأ الدردشة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Kelivo"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Kelivo": "1.3.10"
          },
          {
            "البند": "تاريخ النشر",
            "Kelivo": "14 ديسمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            "Kelivo": "20 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Kelivo": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "Kelivo": "iPhone وAndroid وmacOS وWindows وLinux"
          },
          {
            "البند": "السعر",
            "Kelivo": "مجاني"
          },
          {
            "البند": "مصدر النموذج",
            "Kelivo": "مزودوك أو نقاط نهايتك الخاصة"
          },
          {
            "البند": "مبني بـ",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "ما الذي يفعله Kelivo",
        "content": [
          "**Kelivo عميل دردشة يجمع عدة مزودي نماذج وأدوات وذاكرة في تطبيق واحد للهاتف وسطح المكتب.** يصفه README بأنه عميل LLM مفتوح المصدر للأجهزة المحمولة وسطح المكتب.",
          "تشمل الميزات المذكورة البحث في الويب عبر خدمات يمكن اختيارها (Bing وDuckDuckGo وSearXNG وBrave وغيرها)، وتحويل النص إلى كلام والتعرف على الكلام، وإدخال الصور والمستندات، والترجمة، وعرض Markdown وLaTeX وMermaid، والاستيراد من Cherry Studio وChatbox.",
          "ويذكر README أيضًا ذاكرة طويلة الأمد، وworld books لسياق بأسلوب لعب الأدوار، ومهامّ مجدولة على Android وسطح المكتب، وبيئة Linux معزولة على الهاتف (PRoot على Android وiSH على iPhone)."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**لا يشغّل Kelivo نماذج اللغة بنفسه؛ يعمل النموذج لدى المزود أو نقطة النهاية التي تربطها.** تصف الصفحات المقروءة الأجزاء التالية."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المشروع": "مفاتيح API الخاصة بك أو تسجيل حساب أو نقطة نهاية متوافقة مع OpenAI",
            "الحد": "المزود يحاسب على الاستخدام؛ لا محرك مدمج"
          },
          {
            "البند": "MCP والمهارات",
            "ما يذكره المشروع": "MCP عبر Streamable HTTP أو SSE أو STDIO؛ مهارات SKILL.md",
            "الحد": "على الهواتف تعمل خوادم STDIO داخل بيئة Linux المعزولة"
          },
          {
            "البند": "مساحات العمل",
            "ما يذكره المشروع": "أدوات shell وملفات، والتعديلات تظهر كـ diff، مع موافقات",
            "الحد": "أوامر سطح المكتب بلا عزل"
          },
          {
            "البند": "الصوت",
            "ما يذكره المشروع": "صوت النظام أو خدمات سحابية؛ نماذج تعرّف دون اتصال",
            "الحد": "دون اتصال للتعرف على الكلام فقط"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول سياسة الخصوصية إن Kelivo لا يجمع بيانات شخصية وإن مطالباتك تذهب إلى المزودين الذين تضبطهم.** قرأت PromptQuorum السياسة وREADME وصفحة App Store في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن مفاتيح API والإعدادات وسجل المحادثات والمرفقات تُخزَّن محليًا على الجهاز، وإن التطبيق لا يستخدم حزم SDK للتحليلات أو لإعلانات الجهات الخارجية.",
          "يذكر قسم الخصوصية في App Store أن المطوّر لا يجمع أي بيانات من التطبيق.",
          "وفق السياسة، إذا ضبطت مزودي ذكاء اصطناعي أو بحث فإن مطالباتك والملفات التي تختارها تُرسل إليهم وتسري سياساتهم الخاصة.",
          "وفق README تذهب النسخ الاحتياطية إلى WebDAV أو تخزين متوافق مع S3 أو ملف محلي فقط عندما تختار ذلك.",
          "يحمل نص السياسة المقروء تاريخ 2 سبتمبر 2025 ولا يصف ميزات لاحقة مثل تسجيل دخول الاشتراك ومساحات العمل والمهام المجدولة؛ تحقق منه بحسب الميزات التي تستخدمها.",
          "وفق README، تعمل أوامر مساحات العمل على سطح المكتب بصلاحيات حساب المستخدم ودون عزل، وينصح README بإبقاء الموافقة على الأوامر مفعّلة.",
          "يذكر README خدمات ترحيل API بوصفها جهات راعية؛ لم تراجعها PromptQuorum، وأي مزود تستخدمه يرى مطالباتك.",
          "لا تذكر السياسة ولا README ولا صفحة App Store عنوان شركة أو دولة، لذلك لا تُعرض دولة المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo مقابل البدائل",
        "content": [
          "عملاء الدردشة التاليون موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Kelivo",
            "اختَرها عندما": "تريد تطبيقًا مجانيًا للهاتف وسطح المكتب بمفاتيحك الخاصة وMCP",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Chatbox](/ar/local-llms/chatbox-review)",
            "اختَرها عندما": "تريد عميل دردشة آخر للهاتف وسطح المكتب",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Cherry Studio](/ar/local-llms/cherry-studio-ai-desktop-client)",
            "اختَرها عندما": "تحتاج فقط إلى عميل دردشة لسطح المكتب",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[RikkaHub](/ar/power-local-llm/rikkahub-review)",
            "اختَرها عندما": "تحتاج فقط إلى عميل لـ Android",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Conduit](/ar/power-local-llm/conduit-review)",
            "اختَرها عندما": "تريد عميل هاتف لخادم Open WebUI الخاص بك",
            "السعر": "مدفوع على iPhone ومجاني على Android؛ GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Kelivo مجاني؟",
            "a": "نعم. يعرضه App Store مجانًا، ونسخ GitHub تُنزَّل مجانًا، ولا يذكر README أي خطة مدفوعة. ويحاسب مزودو النماذج والبحث بشكل منفصل إذا استخدمت مفاتيحك الخاصة."
          },
          {
            "q": "هل يمكنني استخدام Kelivo مع خادمي الخاص؟",
            "a": "يقول README إن Kelivo يدعم أي نقطة نهاية متوافقة مع OpenAI، بما فيها النماذج المستضافة ذاتيًا، مع ترويسات مخصصة ووكيل HTTP أو HTTPS أو SOCKS5 لكل مزود. لم تختبر PromptQuorum إعداد خادم بعينه."
          },
          {
            "q": "كيف أثبّت Kelivo على Android؟",
            "a": "يوجّه README مستخدمي Android إلى إصدارات GitHub التي تضم ملفات APK لثلاث معماريات معالج؛ ولم تجد PromptQuorum صفحة في Google Play بتاريخ 22 ديسمبر 2026. نسخة iPhone في App Store وتتطلب iOS 15.0 أو أحدث."
          },
          {
            "q": "ما الترخيص الذي يستخدمه Kelivo؟",
            "a": "AGPL-3.0 وفق مستودع GitHub؛ وملف LICENSE هو رخصة GNU Affero العمومية الإصدار 3. اقرأه قبل تعديل الشيفرة أو استضافتها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Kelivo من يريدون عميل دردشة مجانيًا على iPhone وAndroid وسطح المكتب يعمل بمفاتيح API أو نقاط نهاية خاصة بهم، ويقدّرون MCP والمهارات ومساحات العمل في التطبيق نفسه.",
          "التحفظات: لا يشغّل النماذج بنفسه، ويُثبَّت على Android من ملف APK على GitHub، ونص سياسة الخصوصية المقروء أقدم من عدة ميزات، ولم تُذكر دولة المقر، ولم تختبر PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/Chevey339/kelivo/releases) — سجل الإصدارات والملفات.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — صفحة المتجر وسجل الإصدارات.",
          "[الموقع](https://kelivo.psycheas.top) — الميزات والمنصات والمزودون.",
          "[سياسة الخصوصية](https://kelivo.psycheas.top/privacy-policy) — بيانات معالجة البيانات."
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
    "heroImage": "/images/kelivo-review-hero-ko.webp",
    "title": "Kelivo 리뷰: iPhone, Android, 데스크톱용 오픈소스 LLM 채팅 클라이언트",
    "seoTitle": "Kelivo 리뷰: iPhone·Android용 무료 LLM 채팅 앱, AGPL-3.0",
    "intro": "Kelivo는 iPhone, Android, macOS, Windows, Linux용 무료 오픈소스 LLM 채팅 클라이언트입니다. 본인의 API 키나 OpenAI 호환 엔드포인트를 사용하며 MCP 서버, 스킬, 메모리, 워크스페이스를 더할 수 있습니다. 이 리뷰는 라이선스, 개인정보 관련 설명, 무엇이 어디서 실행되는지를 다룹니다.",
    "metaDescription": "Kelivo는 iPhone, Android, macOS, Windows, Linux용 무료 LLM 채팅 클라이언트(AGPL-3.0)로, 본인의 API 키, MCP 서버, 기기 내 채팅 저장을 지원합니다. 출처 확인 완료.",
    "twitterDescription": "Kelivo 리뷰: MCP, 스킬, 기기 내 채팅 저장을 지원하는 iPhone·Android용 무료 오픈소스 LLM 채팅 클라이언트. 출처 확인 완료, 직접 테스트하지 않음.",
    "audience": "휴대폰과 데스크톱에서 본인의 API 키나 엔드포인트로 쓸 수 있는 무료 채팅 앱을 원하고, 설치 전에 라이선스와 개인정보 조건을 읽고 싶은 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kelivo review",
    "targetKeywords": [
      "kelivo 리뷰",
      "kelivo 앱",
      "llm 채팅 클라이언트 iphone android",
      "kelivo mcp",
      "kelivo 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kelivo는 iPhone, Android, macOS, Windows, Linux용 무료 오픈소스(AGPL-3.0) LLM 채팅 클라이언트입니다.** 모델을 직접 실행하지 않고, 본인의 API 키, 지원되는 구독 로그인 또는 OpenAI 호환 엔드포인트에 연결합니다. 프로젝트에 따르면 채팅은 기기에 저장됩니다. 이 리뷰는 저장소, App Store 페이지, 개인정보 처리방침을 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Kelivo는 내 휴대폰에서 AI 모델을 실행하나요?",
        "answer": "README에 따르면 아닙니다. Kelivo는 모델 제공업체나 자체 호스팅 모델을 포함한 모든 OpenAI 호환 엔드포인트에 연결하는 클라이언트입니다. 기기 내 오프라인 모델이 명시된 것은 음성 인식뿐입니다. 채팅은 로컬에 저장되며, 개인정보 처리방침은 프롬프트가 설정한 제공업체로 전송된다고 밝힙니다.",
        "bullets": [
          "무료, AGPL-3.0. 모델·검색 제공업체 비용은 별도 청구됩니다.",
          "iPhone은 App Store, Android는 GitHub APK이며 macOS, Windows, Linux도 지원합니다.",
          "버전 1.3.10(2026년 12월 14일 공개), 마지막 커밋은 2026년 12월 20일."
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
        "label": "Kelivo 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-kelivo"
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
            "text": "Kelivo는 본인의 모델 제공업체와 엔드포인트에 연결하는 iPhone·Android·데스크톱용 무료 오픈소스 채팅 클라이언트이며, 모델을 직접 실행하지 않습니다."
          },
          {
            "type": "plain-terms",
            "text": "제공업체 키, 구독 로그인 또는 엔드포인트를 추가하고 모델을 골라 채팅합니다. MCP 서버, 스킬, 장기 메모리, 모델이 파일을 읽고 편집할 수 있는 워크스페이스는 선택 사항입니다. 대화는 기기에 저장되며 WebDAV나 S3 백업도 고를 수 있습니다."
          }
        ],
        "items": [
          "라이선스: AGPL-3.0, 소스 코드는 GitHub에 공개.",
          "제공업체: OpenAI, Gemini, Claude, DeepSeek, OpenRouter와 모든 OpenAI 호환 엔드포인트. ChatGPT, Grok, Kimi Code 계정으로 로그인 가능.",
          "에이전트 기능: MCP 서버, 스킬, shell·파일 도구가 있는 워크스페이스. README에 따르면 허가된 폴더 밖의 파일 접근과 데스크톱 명령은 승인이 필요.",
          "개인정보 처리방침: 개발자가 개인 데이터를 수집하지 않고 분석·광고 SDK도 쓰지 않는다고 밝힘. 프롬프트는 설정한 제공업체로 전송됨.",
          "확인한 최신 릴리스: 1.3.10(2026년 12월 14일). 마지막 커밋은 2026년 12월 20일."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kelivo 받기",
        "content": [
          "**iPhone과 iPad에서는 App Store에서, Android와 데스크톱에서는 GitHub 릴리스 페이지에서 Kelivo를 받습니다.** 1.3.10 릴리스에는 Android APK, iOS IPA, macOS DMG, Windows 설치 프로그램과 ZIP, Linux AppImage·DEB·RPM·tar.gz 패키지가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[kelivo.psycheas.top](https://kelivo.psycheas.top)"
          },
          {
            "항목": "App Store",
            "링크": "[Kelivo App Store](https://apps.apple.com/us/app/kelivo/id6752122930)"
          },
          {
            "항목": "다운로드",
            "링크": "[Kelivo releases](https://github.com/Chevey339/kelivo/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Kelivo on GitHub](https://github.com/Chevey339/kelivo)"
          },
          {
            "항목": "라이선스 파일",
            "링크": "[LICENSE](https://github.com/Chevey339/kelivo/blob/HEAD/LICENSE)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Kelivo privacy policy](https://kelivo.psycheas.top/privacy-policy)"
          }
        ],
        "note": "Android에서는 GitHub의 APK 파일로 설치합니다. PromptQuorum은 2026년 12월 22일 기준으로 Google Play 페이지를 찾지 못했습니다. 채팅하려면 모델 제공업체 키나 엔드포인트가 필요합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Kelivo"
        ],
        "rows": [
          {
            "항목": "버전",
            "Kelivo": "1.3.10"
          },
          {
            "항목": "공개일",
            "Kelivo": "2026년 12월 14일"
          },
          {
            "항목": "main 마지막 커밋",
            "Kelivo": "2026년 12월 20일"
          },
          {
            "항목": "라이선스",
            "Kelivo": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Kelivo": "iPhone, Android, macOS, Windows, Linux"
          },
          {
            "항목": "가격",
            "Kelivo": "무료"
          },
          {
            "항목": "모델 출처",
            "Kelivo": "본인의 제공업체 또는 엔드포인트"
          },
          {
            "항목": "개발 기반",
            "Kelivo": "Flutter"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kelivo",
        "title": "Kelivo가 하는 일",
        "content": [
          "**Kelivo는 여러 모델 제공업체, 도구, 메모리를 휴대폰과 데스크톱의 앱 하나로 묶은 채팅 클라이언트입니다.** README는 모바일과 데스크톱용 오픈소스 LLM 클라이언트라고 설명합니다.",
          "소개된 기능으로는 선택 가능한 서비스(Bing, DuckDuckGo, SearXNG, Brave 등)를 통한 웹 검색, 음성 합성과 음성 인식, 이미지·문서 입력, 번역, Markdown·LaTeX·Mermaid 렌더링, Cherry Studio와 Chatbox에서 가져오기가 있습니다.",
          "README에는 장기 메모리, 롤플레이식 맥락을 위한 월드북, Android와 데스크톱의 예약 작업, 휴대폰의 Linux 샌드박스(Android는 PRoot, iPhone은 iSH)도 나와 있습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Kelivo는 언어 모델을 직접 실행하지 않으며, 모델은 연결한 제공업체나 엔드포인트에서 실행됩니다.** 확인한 페이지에는 다음 요소가 설명되어 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "채팅 모델",
            "프로젝트 설명": "본인의 API 키, 계정 로그인, OpenAI 호환 엔드포인트",
            "한계": "사용료는 제공업체 청구. 자체 엔진 없음"
          },
          {
            "항목": "MCP와 스킬",
            "프로젝트 설명": "Streamable HTTP·SSE·STDIO MCP, SKILL.md 스킬",
            "한계": "휴대폰에서는 STDIO 서버가 Linux 샌드박스 안에서 실행"
          },
          {
            "항목": "워크스페이스",
            "프로젝트 설명": "shell·파일 도구, diff 표시, 승인",
            "한계": "데스크톱 명령은 샌드박스 없음"
          },
          {
            "항목": "음성",
            "프로젝트 설명": "시스템 음성 또는 클라우드, 오프라인 인식 모델",
            "한계": "오프라인은 음성 인식만"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침은 Kelivo가 개인 데이터를 수집하지 않으며 프롬프트가 설정한 제공업체로 전송된다고 밝힙니다.** PromptQuorum은 2026년 12월 22일에 방침, README, App Store 페이지를 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 API 키, 설정, 채팅 기록, 첨부 파일은 기기에 로컬로 저장되며 앱은 분석용이나 제3자 광고 SDK를 쓰지 않습니다.",
          "App Store의 개인정보 항목은 개발자가 이 앱에서 어떤 데이터도 수집하지 않는다고 밝힙니다.",
          "방침에 따르면 AI나 검색 제공업체를 설정하면 프롬프트와 선택한 파일이 그쪽으로 전송되며 각 제공업체의 정책이 적용됩니다.",
          "README에 따르면 백업은 사용자가 선택할 때만 WebDAV, S3 호환 저장소 또는 로컬 파일로 갑니다.",
          "확인한 방침 본문의 날짜는 2025년 9월 2일이며 구독 로그인, 워크스페이스, 예약 작업 같은 이후 기능은 설명하지 않습니다. 사용하는 기능에 비추어 확인하세요.",
          "README에 따르면 데스크톱에서 워크스페이스 명령은 사용자 계정 권한으로, 샌드박스 없이 실행됩니다. README는 명령 승인을 켜 두라고 권합니다.",
          "README는 API 중계 서비스를 후원사로 나열합니다. PromptQuorum은 이를 검토하지 않았으며, 어떤 제공업체를 쓰든 프롬프트는 그쪽에 보입니다.",
          "방침, README, App Store 페이지 어디에도 회사 주소나 국가가 없어서 본사 국가는 표시하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kelivo와 대안 비교",
        "content": [
          "다음 채팅 클라이언트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Kelivo",
            "이럴 때 선택": "본인의 키와 MCP로 쓰는 무료 앱을 휴대폰과 데스크톱에서 모두 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Chatbox](/ko/local-llms/chatbox-review)",
            "이럴 때 선택": "휴대폰과 데스크톱용 다른 채팅 클라이언트를 원할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Cherry Studio](/ko/local-llms/cherry-studio-ai-desktop-client)",
            "이럴 때 선택": "데스크톱 채팅 클라이언트만 필요할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[RikkaHub](/ko/power-local-llm/rikkahub-review)",
            "이럴 때 선택": "Android 클라이언트만 필요할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Conduit](/ko/power-local-llm/conduit-review)",
            "이럴 때 선택": "본인의 Open WebUI 서버용 휴대폰 클라이언트를 원할 때",
            "가격": "iPhone 유료, Android 무료, GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Kelivo는 무료인가요?",
            "a": "네. App Store에는 무료로 표시되고 GitHub 빌드도 무료로 받을 수 있으며 README에 유료 요금제 언급은 없습니다. 본인의 키를 쓰면 모델·검색 제공업체가 별도로 청구합니다."
          },
          {
            "q": "제 서버에서 Kelivo를 쓸 수 있나요?",
            "a": "README에 따르면 Kelivo는 자체 호스팅 모델을 포함한 모든 OpenAI 호환 엔드포인트를 지원하고, 제공업체별로 사용자 지정 헤더와 HTTP·HTTPS·SOCKS5 프록시를 설정할 수 있습니다. PromptQuorum은 특정 서버 구성을 테스트하지 않았습니다."
          },
          {
            "q": "Android에 Kelivo를 어떻게 설치하나요?",
            "a": "README는 Android 사용자를 GitHub 릴리스 페이지로 안내하며, 그곳에 CPU 아키텍처 세 가지용 APK가 있습니다. PromptQuorum은 2026년 12월 22일 기준으로 Google Play 페이지를 찾지 못했습니다. iPhone 버전은 App Store에 있으며 iOS 15.0 이상이 필요합니다."
          },
          {
            "q": "Kelivo의 라이선스는 무엇인가요?",
            "a": "GitHub 저장소에 따르면 AGPL-3.0이며 LICENSE 파일은 GNU Affero General Public License 3판입니다. 코드를 수정하거나 호스팅하기 전에 읽어 보세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Kelivo는 본인의 API 키나 엔드포인트로 쓰는 무료 채팅 클라이언트를 iPhone, Android, 데스크톱에서 쓰고 싶고, MCP·스킬·워크스페이스도 같은 앱에서 쓰고 싶은 사용자에게 맞습니다.",
          "유의할 점: 모델을 직접 실행하지 않고, Android는 GitHub APK로 설치하며, 확인한 개인정보 방침 본문이 여러 기능보다 오래되었고, 본사 국가가 명시되어 있지 않으며, PromptQuorum이 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Chevey339/kelivo) — README와 라이선스 파일.",
          "[릴리스](https://github.com/Chevey339/kelivo/releases) — 릴리스 기록과 배포 파일.",
          "[App Store](https://apps.apple.com/us/app/kelivo/id6752122930) — 스토어 페이지와 버전 기록.",
          "[웹사이트](https://kelivo.psycheas.top) — 기능, 플랫폼, 제공업체.",
          "[개인정보 처리방침](https://kelivo.psycheas.top/privacy-policy) — 데이터 처리 관련 설명."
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
