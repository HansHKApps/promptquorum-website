// AI:GO Review: Lablup's local AI desktop app (formerly Backend.AI:GO)
// Slug: ai-go-review
// Sources (read 2027-01-01, no hands-on testing): go.backend.ai, its manual FAQ, the releases repository README, Lablup press release 2026-11-27, privacy policy.
// Fact file: docs/name-search-facts/ai-go.md
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://go.backend.ai/en/",
    "nugget": {
      "angle": "connected computers share one model list, and large MLX models can be split across Macs",
      "fact": "The maker says AI:GO pools desktops and headless servers on a LAN and can split large MLX models across Apple Silicon Macs.",
      "sourceUrl": "https://go.backend.ai/en/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-en.webp",
    "title": "AI:GO Review: Split Big Models Across Your Macs",
    "seoTitle": "AI:GO Review: Pool Your Machines to Run Local Models",
    "intro": "AI:GO is a free desktop app from Lablup, a Korean AI infrastructure company, for running models on your own computer and connecting several computers on one network. The current stable version is 2.0.4, released on December 1, 2026. This review rests on [the maker’s site](https://go.backend.ai/en/), its manual and release repository; PromptQuorum has not installed or run AI:GO.",
    "metaDescription": "AI:GO runs GGUF and MLX models on Mac, Windows and Linux, pools machines on your network and adds folder agents. Free, no account, cloud optional.",
    "twitterDescription": "AI:GO runs GGUF and MLX models on Mac, Windows and Linux, pools machines on your network and adds folder agents. Free, no account, cloud optional.",
    "audience": "People who run local models on one or more computers and want chat, documents and agents in one app.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AI:GO Review",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI:GO lets several computers on your network share one list of local models, and can split a large MLX model across Apple Silicon Macs.** It is free and needs no account, according to Lablup.",
    "quickAnswerTop": {
      "en": {
        "question": "Can AI:GO use more than one computer?",
        "answer": "Yes. According to the maker, desktops and headless servers connect in Settings under Nodes and load models for each other on demand.",
        "bullets": [
          "Splitting one model across machines is described for Apple Silicon Macs with MLX models.",
          "Nodes are found on the local network or paired with a one-time key.",
          "Cloud models are optional and send your prompt to that provider."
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
        "label": "Before You Install AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "What AI:GO Does",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "AI:GO is a free local AI desktop app with chat, document indexing, folder agents and multi-computer model sharing."
          },
          {
            "type": "plain-terms",
            "text": "It runs AI models on your own machines, and a strong PC can lend its model to a weaker laptop."
          }
        ],
        "items": [
          "Maker: Lablup Inc., Seoul, South Korea.",
          "Version 2.0.4 is stable; 2.1 test builds were published up to December 31, 2026.",
          "Systems: macOS 15+ on Apple Silicon, Windows 10 and 11, Linux.",
          "Price: free; Lablup also sells an Enterprise edition."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 1, 2027. PromptQuorum has not installed, run or tested AI:GO."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AI:GO",
        "content": "**Check your hardware, what leaves the computer and which source code is public.**",
        "items": [
          "The manual names 8 GB RAM as the minimum, for small 4B to 7B models at Q4, recommends 16 GB or more and asks for at least 20 GB of free disk.",
          "Intel Macs are not supported.",
          "The release builds are distributed under Apache 2.0, but the [repository README](https://github.com/lablup/backend.ai-go-releases) says the AI:GO source code is not published.",
          "The manual says Windows may show a SmartScreen warning and antivirus tools may flag the bundled inference engine."
        ],
        "note": "Read on January 1, 2027; PromptQuorum has not installed or tested AI:GO."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "What AI:GO Does",
        "content": [
          "**AI:GO combines model downloads, chat and agents in one window.** The [maker’s page](https://go.backend.ai/en/) names llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM and SGLang as engines.",
          "It can reuse existing Ollama, LM Studio and Hugging Face model folders without copying the files."
        ],
        "items": [
          "**Documents:** Data Hub indexes PDF, DOCX, EPUB, Markdown and web pages on disk.",
          "**Agents:** Cowork reads and edits files in a folder you attach; the manual says writing, deleting and running commands need approval unless you grant wider permission.",
          "**For other apps:** a local gateway compatible with OpenAI, Anthropic, MCP and ACP.",
          "**More:** translation, image generation, voice dictation and read-aloud."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Installers are linked on the product page and hosted on GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[DMG for Apple Silicon](https://go.backend.ai/en/), or `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "Option": "Windows",
            "How to get it": "Installer for 64-bit Windows 10 and 11"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage for x64 and ARM64; deb, rpm and a command-line server too"
          },
          {
            "Option": "Website",
            "How to get it": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "Linux needs glibc 2.39 or newer for the desktop bundle, according to the product page."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**The app and local models cost nothing; you pay only cloud providers you add yourself.**"
        ],
        "items": [
          "No account or sign-up is required, according to Lablup.",
          "AI:GO Enterprise adds signed organisation policies, audit exports and air-gapped delivery; contact Lablup for terms.",
          "Each downloaded model has its own licence."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**With a local model, the maker says conversations and documents never leave your computer.**"
        ],
        "items": [
          "If you select an OpenAI, Anthropic or Gemini model, that turn’s prompt and attached context go to that provider.",
          "Model downloads, web search, connected mail or calendar services and update checks use the network.",
          "The linked privacy policy is Lablup’s general one and covers its account services; read it if you sign up for any of them."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Households or small teams with one strong machine and several laptops.**",
          "**Mac users with more than one Apple Silicon computer who want to run a larger MLX model.**",
          "**Not for Intel Mac owners or for those who require published application source code.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**These directory entries also run or use local models on a desktop.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Download and run models, with a local server"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Open-source chat with local or cloud models"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "macOS, Windows, Linux, Web",
            "Main job": "Chat with your documents"
          },
          {
            "App": "AI:GO",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Models, agents and sharing across computers"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AI:GO the same as Backend.AI:GO?",
            "a": "Yes. Lablup says it launched as Backend.AI:GO and settled on AI:GO with version 2.0."
          },
          {
            "q": "Which model does the maker suggest for small computers?",
            "a": "The manual’s low-resource suggestion is Qwen3-4B or Gemma 4-4B."
          },
          {
            "q": "Can it work without internet?",
            "a": "After a local model is downloaded, the manual says you can chat and work fully offline."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AI:GO suits people who want one free app for local chat, documents and agents, and who own more than one capable machine. The application source code is not published, and PromptQuorum has not tested the app."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AI:GO product page](https://go.backend.ai/en/), read January 1, 2027.",
          "[AI:GO manual FAQ](https://go.backend.ai/en/manual/reference/faq/), read January 1, 2027.",
          "[Release repository and README](https://github.com/lablup/backend.ai-go-releases), read January 1, 2027.",
          "[Lablup press release on AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), read January 1, 2027.",
          "[Lablup privacy policy](https://www.backend.ai/privacy-policy), read January 1, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio Review](/power-local-llm/lm-studio-review)",
          "[Jan Review](/power-local-llm/jan-review)",
          "[Best local AI chat apps](/power-local-llm/best-local-ai-chat-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "AI:GO Review: Split Big Models Across Your Macs",
      "description": "AI:GO runs GGUF and MLX models on Mac, Windows and Linux, pools machines on your network and adds folder agents. Free, no account, cloud optional.",
      "url": "https://www.promptquorum.com/power-local-llm/ai-go-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "AI:GO"
        },
        {
          "@type": "Thing",
          "name": "Lablup"
        },
        {
          "@type": "Thing",
          "name": "Local large language models"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ai-go-review"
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
          "name": "AI:GO Review",
          "item": "https://www.promptquorum.com/power-local-llm/ai-go-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-de.webp",
    "title": "AI:GO im Überblick: Große Modelle auf mehrere Macs verteilen",
    "seoTitle": "AI:GO: Rechner bündeln und lokale Modelle gemeinsam nutzen",
    "intro": "AI:GO ist eine kostenlose Desktop-App von Lablup, einem koreanischen Unternehmen für KI-Infrastruktur. Sie führt Modelle auf dem eigenen Rechner aus und verbindet mehrere Rechner in einem Netzwerk. Die aktuelle stabile Version ist 2.0.4 vom 1. Dezember 2026. Grundlage sind [die Seite des Herstellers](https://go.backend.ai/en/), sein Handbuch und das Release-Repository; PromptQuorum hat AI:GO weder installiert noch ausgeführt.",
    "metaDescription": "AI:GO führt GGUF- und MLX-Modelle auf Mac, Windows und Linux aus, bündelt Rechner im Netz und bietet Agenten. Kostenlos, ohne Konto, Cloud optional.",
    "twitterDescription": "AI:GO führt GGUF- und MLX-Modelle auf Mac, Windows und Linux aus, bündelt Rechner im Netz und bietet Agenten. Kostenlos, ohne Konto, Cloud optional.",
    "audience": "Alle, die lokale Modelle auf einem oder mehreren Rechnern nutzen und Chat, Dokumente und Agenten in einer App wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AI:GO im Test-Überblick",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit AI:GO teilen sich mehrere Rechner in Ihrem Netzwerk eine Liste lokaler Modelle, und ein großes MLX-Modell lässt sich auf Macs mit Apple Silicon verteilen.** Laut Lablup ist die App kostenlos und braucht kein Konto.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann AI:GO mehr als einen Rechner nutzen?",
        "answer": "Ja. Laut Hersteller werden Desktops und Server ohne Bildschirm in den Einstellungen unter „Nodes“ verbunden und laden bei Bedarf Modelle füreinander.",
        "bullets": [
          "Das Aufteilen eines Modells auf mehrere Geräte beschreibt der Hersteller für Macs mit Apple Silicon und MLX-Modelle.",
          "Geräte werden im lokalen Netz gefunden oder mit einem Einmalschlüssel gekoppelt.",
          "Cloud-Modelle sind optional und senden Ihre Eingabe an den jeweiligen Anbieter."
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
        "label": "Vor der Installation von AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "Was AI:GO macht",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "AI:GO ist eine kostenlose lokale KI-App mit Chat, Dokumentenindex, Ordner-Agenten und Modellfreigabe zwischen Rechnern."
          },
          {
            "type": "plain-terms",
            "text": "Sie führt KI-Modelle auf eigenen Geräten aus, und ein starker PC kann sein Modell einem schwächeren Laptop leihen."
          }
        ],
        "items": [
          "Hersteller: Lablup Inc., Seoul, Südkorea.",
          "Stabil ist Version 2.0.4; Testversionen von 2.1 erschienen bis zum 31. Dezember 2026.",
          "Systeme: macOS 15+ auf Apple Silicon, Windows 10 und 11, Linux.",
          "Preis: kostenlos; Lablup verkauft zusätzlich eine Enterprise-Ausgabe."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 1. Januar 2027. PromptQuorum hat AI:GO weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von AI:GO",
        "content": "**Prüfen Sie Ihre Hardware, was den Rechner verlässt und welcher Quellcode offen ist.**",
        "items": [
          "Das Handbuch nennt 8 GB RAM als Minimum für kleine Modelle mit 4B bis 7B (Q4), empfiehlt 16 GB oder mehr und verlangt mindestens 20 GB freien Speicherplatz.",
          "Intel-Macs werden nicht unterstützt.",
          "Die Release-Versionen stehen unter Apache 2.0, laut [README des Repositorys](https://github.com/lablup/backend.ai-go-releases) wird der Quellcode von AI:GO aber nicht veröffentlicht.",
          "Laut Handbuch kann Windows eine SmartScreen-Warnung zeigen und ein Virenscanner die mitgelieferte Inferenz-Engine melden."
        ],
        "note": "Gelesen am 1. Januar 2027; PromptQuorum hat AI:GO nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "Was AI:GO macht",
        "content": [
          "**AI:GO vereint Modell-Downloads, Chat und Agenten in einem Fenster.** Die [Herstellerseite](https://go.backend.ai/en/) nennt llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM und SGLang als Engines.",
          "Vorhandene Modellordner von Ollama, LM Studio und Hugging Face lassen sich ohne Kopieren weiterverwenden."
        ],
        "items": [
          "**Dokumente:** Data Hub indexiert PDF, DOCX, EPUB, Markdown und Webseiten lokal.",
          "**Agenten:** Cowork liest und bearbeitet Dateien in einem angehängten Ordner; Schreiben, Löschen und Befehle brauchen laut Handbuch eine Freigabe, solange Sie nicht mehr erlauben.",
          "**Für andere Programme:** ein lokales Gateway, kompatibel mit OpenAI, Anthropic, MCP und ACP.",
          "**Außerdem:** Übersetzung, Bilderzeugung, Diktat und Vorlesen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Die Installationsdateien sind auf der Produktseite verlinkt und liegen auf GitHub Releases.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "macOS",
            "So bekommen Sie sie": "[DMG für Apple Silicon](https://go.backend.ai/en/) oder `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "Variante": "Windows",
            "So bekommen Sie sie": "Installer für Windows 10 und 11 (64 Bit)"
          },
          {
            "Variante": "Linux",
            "So bekommen Sie sie": "AppImage für x64 und ARM64; außerdem deb, rpm und ein Server für die Kommandozeile"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "Für das Desktop-Paket unter Linux ist laut Produktseite glibc 2.39 oder neuer nötig."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**App und lokale Modelle kosten nichts; Sie zahlen nur Cloud-Anbieter, die Sie selbst einbinden.**"
        ],
        "items": [
          "Laut Lablup sind weder Konto noch Anmeldung nötig.",
          "AI:GO Enterprise ergänzt signierte Firmenrichtlinien, Audit-Exporte und Bereitstellung ohne Internet; Konditionen auf Anfrage bei Lablup.",
          "Jedes heruntergeladene Modell hat seine eigene Lizenz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Mit einem lokalen Modell verlassen Gespräche und Dokumente laut Hersteller nie Ihren Rechner.**"
        ],
        "items": [
          "Wählen Sie ein Modell von OpenAI, Anthropic oder Gemini, gehen Eingabe und angehängter Kontext dieses Schritts an den Anbieter.",
          "Modell-Downloads, Websuche, verbundene Mail- oder Kalenderdienste und die Update-Prüfung nutzen das Netz.",
          "Die verlinkte Datenschutzerklärung ist die allgemeine von Lablup und gilt für dessen Kontodienste; lesen Sie sie, falls Sie solche nutzen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Haushalte oder kleine Teams mit einem starken Rechner und mehreren Laptops.**",
          "**Mac-Nutzer mit mehreren Apple-Silicon-Geräten, die ein größeres MLX-Modell betreiben wollen.**",
          "**Nicht für Besitzer von Intel-Macs oder wenn veröffentlichter Quellcode der App Pflicht ist.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Auch diese Einträge im Verzeichnis führen lokale Modelle auf dem Desktop aus oder nutzen sie.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Modelle laden und ausführen, mit lokalem Server"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Open-Source-Chat mit lokalen oder Cloud-Modellen"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "macOS, Windows, Linux, Web",
            "Hauptaufgabe": "Chat mit eigenen Dokumenten"
          },
          {
            "App": "AI:GO",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Modelle, Agenten und Freigabe zwischen Rechnern"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist AI:GO dasselbe wie Backend.AI:GO?",
            "a": "Ja. Laut Lablup erschien die App als Backend.AI:GO und heißt seit Version 2.0 nur noch AI:GO."
          },
          {
            "q": "Welches Modell empfiehlt der Hersteller für schwache Rechner?",
            "a": "Das Handbuch schlägt bei wenig Ressourcen Qwen3-4B oder Gemma 4-4B vor."
          },
          {
            "q": "Funktioniert die App ohne Internet?",
            "a": "Ist ein lokales Modell geladen, können Sie laut Handbuch vollständig offline chatten und arbeiten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AI:GO passt zu allen, die eine kostenlose App für lokalen Chat, Dokumente und Agenten suchen und mehr als einen leistungsfähigen Rechner besitzen. Der Quellcode der App ist nicht veröffentlicht, und PromptQuorum hat sie nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von AI:GO](https://go.backend.ai/en/), gelesen am 1. Januar 2027.",
          "[FAQ im Handbuch von AI:GO](https://go.backend.ai/en/manual/reference/faq/), gelesen am 1. Januar 2027.",
          "[Release-Repository mit README](https://github.com/lablup/backend.ai-go-releases), gelesen am 1. Januar 2027.",
          "[Pressemitteilung von Lablup zu AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung von Lablup](https://www.backend.ai/privacy-policy), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LM Studio im Test-Überblick](/de/power-local-llm/lm-studio-review)",
          "[Jan im Test-Überblick](/de/power-local-llm/jan-review)",
          "[Die besten lokalen KI-Chat-Apps](/de/power-local-llm/best-local-ai-chat-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-fr.webp",
    "title": "AI:GO : répartir un grand modèle entre plusieurs Mac",
    "seoTitle": "AI:GO : réunir vos machines pour les modèles locaux",
    "intro": "AI:GO est une application de bureau gratuite de Lablup, une entreprise coréenne d’infrastructure IA, qui exécute des modèles sur votre ordinateur et relie plusieurs machines d’un même réseau. La version stable actuelle est la 2.0.4, publiée le 1 décembre 2026. Cette présentation s’appuie sur [le site de l’éditeur](https://go.backend.ai/en/), son manuel et son dépôt de versions ; PromptQuorum n’a ni installé ni lancé AI:GO.",
    "metaDescription": "AI:GO exécute des modèles GGUF et MLX sur Mac, Windows et Linux, réunit vos machines en réseau et propose des agents. Gratuit et sans compte.",
    "twitterDescription": "AI:GO exécute des modèles GGUF et MLX sur Mac, Windows et Linux, réunit vos machines en réseau et propose des agents. Gratuit et sans compte.",
    "audience": "Les personnes qui utilisent des modèles locaux sur un ou plusieurs ordinateurs et veulent chat, documents et agents dans une seule application.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de AI:GO",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI:GO permet à plusieurs ordinateurs de votre réseau de partager une même liste de modèles locaux, et de répartir un grand modèle MLX entre des Mac Apple Silicon.** Selon Lablup, l’application est gratuite et ne demande pas de compte.",
    "quickAnswerTop": {
      "fr": {
        "question": "AI:GO peut-il utiliser plusieurs ordinateurs ?",
        "answer": "Oui. Selon l’éditeur, ordinateurs de bureau et serveurs sans écran se relient dans les réglages, rubrique « Nodes », et chargent des modèles les uns pour les autres à la demande.",
        "bullets": [
          "La répartition d’un seul modèle est décrite pour les Mac Apple Silicon et les modèles MLX.",
          "Les machines sont détectées sur le réseau local ou appairées avec une clé à usage unique.",
          "Les modèles cloud sont facultatifs et envoient votre requête au fournisseur."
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
        "label": "Avant d’installer AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait AI:GO",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "AI:GO est une application d’IA locale gratuite avec chat, indexation de documents, agents sur dossier et partage de modèles entre ordinateurs."
          },
          {
            "type": "plain-terms",
            "text": "Elle exécute l’IA sur vos propres machines, et un PC puissant peut prêter son modèle à un portable plus modeste."
          }
        ],
        "items": [
          "Éditeur : Lablup Inc., Séoul, Corée du Sud.",
          "La 2.0.4 est la version stable ; des versions de test 2.1 ont paru jusqu’au 31 décembre 2026.",
          "Systèmes : macOS 15+ sur Apple Silicon, Windows 10 et 11, Linux.",
          "Prix : gratuit ; Lablup vend aussi une édition Enterprise."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 1 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé AI:GO."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AI:GO",
        "content": "**Vérifiez votre matériel, ce qui sort de l’ordinateur et quel code source est public.**",
        "items": [
          "Le manuel indique 8 Go de RAM au minimum, pour de petits modèles 4B à 7B en Q4, recommande 16 Go ou plus et demande au moins 20 Go d’espace libre.",
          "Les Mac Intel ne sont pas pris en charge.",
          "Les versions publiées sont distribuées sous Apache 2.0, mais le [README du dépôt](https://github.com/lablup/backend.ai-go-releases) précise que le code source d’AI:GO n’est pas publié.",
          "D’après le manuel, Windows peut afficher un avertissement SmartScreen et un antivirus peut signaler le moteur d’inférence fourni."
        ],
        "note": "Consulté le 1 janvier 2027 ; PromptQuorum n’a ni installé ni testé AI:GO."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "Ce que fait AI:GO",
        "content": [
          "**AI:GO réunit le téléchargement de modèles, le chat et les agents dans une fenêtre.** La [page de l’éditeur](https://go.backend.ai/en/) cite les moteurs llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM et SGLang.",
          "L’application peut réutiliser les dossiers de modèles d’Ollama, LM Studio et Hugging Face sans copier les fichiers."
        ],
        "items": [
          "**Documents :** Data Hub indexe sur disque des PDF, DOCX, EPUB, Markdown et pages web.",
          "**Agents :** Cowork lit et modifie les fichiers d’un dossier joint ; selon le manuel, écrire, supprimer et lancer des commandes demandent votre accord, sauf autorisation plus large.",
          "**Pour d’autres logiciels :** une passerelle locale compatible OpenAI, Anthropic, MCP et ACP.",
          "**Aussi :** traduction, génération d’images, dictée et lecture à voix haute."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les installateurs sont proposés sur la page produit et hébergés sur GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[DMG pour Apple Silicon](https://go.backend.ai/en/) ou `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur pour Windows 10 et 11 (64 bits)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage x64 et ARM64 ; aussi deb, rpm et un serveur en ligne de commande"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "Selon la page produit, le paquet de bureau Linux exige glibc 2.39 ou plus récent."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**L’application et les modèles locaux sont gratuits ; vous ne payez que les services cloud que vous ajoutez.**"
        ],
        "items": [
          "Aucun compte ni inscription selon Lablup.",
          "AI:GO Enterprise ajoute des règles d’organisation signées, des exports d’audit et un déploiement hors ligne ; conditions auprès de Lablup.",
          "Chaque modèle téléchargé a sa propre licence."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**Avec un modèle local, l’éditeur indique que conversations et documents ne quittent jamais votre ordinateur.**"
        ],
        "items": [
          "Si vous choisissez un modèle OpenAI, Anthropic ou Gemini, la requête et le contexte joint partent chez ce fournisseur.",
          "Le téléchargement de modèles, la recherche web, les services de messagerie ou d’agenda connectés et la recherche de mises à jour passent par le réseau.",
          "La politique liée est la politique générale de Lablup et concerne ses services avec compte ; lisez-la si vous en utilisez."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Foyers ou petites équipes avec une machine puissante et plusieurs portables.**",
          "**Utilisateurs de plusieurs Mac Apple Silicon qui veulent faire tourner un modèle MLX plus grand.**",
          "**Pas pour les Mac Intel, ni si le code source publié de l’application est exigé.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**Ces fiches de l’annuaire exécutent ou exploitent elles aussi des modèles locaux.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Télécharger et lancer des modèles, avec serveur local"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Chat open source avec modèles locaux ou cloud"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "macOS, Windows, Linux, Web",
            "Rôle principal": "Discuter avec ses documents"
          },
          {
            "Application": "AI:GO",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Modèles, agents et partage entre ordinateurs"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AI:GO est-il identique à Backend.AI:GO ?",
            "a": "Oui. Lablup indique un lancement sous le nom Backend.AI:GO et le choix d’AI:GO avec la version 2.0."
          },
          {
            "q": "Quel modèle l’éditeur propose-t-il pour une petite machine ?",
            "a": "Le manuel suggère Qwen3-4B ou Gemma 4-4B quand les ressources sont limitées."
          },
          {
            "q": "Fonctionne-t-il sans internet ?",
            "a": "Une fois un modèle local téléchargé, le manuel indique qu’on peut discuter et travailler entièrement hors ligne."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AI:GO convient à qui veut une application gratuite pour le chat, les documents et les agents en local et possède plusieurs machines capables. Son code source n’est pas publié et PromptQuorum ne l’a pas testée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit AI:GO](https://go.backend.ai/en/), consulté le 1 janvier 2027.",
          "[FAQ du manuel AI:GO](https://go.backend.ai/en/manual/reference/faq/), consulté le 1 janvier 2027.",
          "[Dépôt des versions et README](https://github.com/lablup/backend.ai-go-releases), consulté le 1 janvier 2027.",
          "[Communiqué de Lablup sur AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), consulté le 1 janvier 2027.",
          "[Politique de confidentialité de Lablup](https://www.backend.ai/privacy-policy), consulté le 1 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de LM Studio](/fr/power-local-llm/lm-studio-review)",
          "[Présentation de Jan](/fr/power-local-llm/jan-review)",
          "[Les meilleures applications de chat IA local](/fr/power-local-llm/best-local-ai-chat-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-es.webp",
    "title": "Reseña de AI:GO: reparte modelos grandes entre tus Mac",
    "seoTitle": "AI:GO: une tus equipos para ejecutar modelos locales",
    "intro": "AI:GO es una app de escritorio gratuita de Lablup, una empresa coreana de infraestructura de IA, para ejecutar modelos en tu ordenador y conectar varios equipos de una red. La versión estable actual es la 2.0.4, publicada el 1 de diciembre de 2026. Esta reseña se basa en [la web del desarrollador](https://go.backend.ai/en/), su manual y su repositorio de versiones; PromptQuorum no ha instalado ni ejecutado AI:GO.",
    "metaDescription": "AI:GO ejecuta modelos GGUF y MLX en Mac, Windows y Linux, une equipos de tu red y añade agentes. Gratis, sin cuenta y con la nube como opción.",
    "twitterDescription": "AI:GO ejecuta modelos GGUF y MLX en Mac, Windows y Linux, une equipos de tu red y añade agentes. Gratis, sin cuenta y con la nube como opción.",
    "audience": "Quienes usan modelos locales en uno o varios ordenadores y quieren chat, documentos y agentes en una sola app.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de AI:GO",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con AI:GO, varios ordenadores de tu red comparten una misma lista de modelos locales, y un modelo MLX grande puede repartirse entre Mac con Apple Silicon.** Según Lablup, es gratis y no requiere cuenta.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede AI:GO usar más de un ordenador?",
        "answer": "Sí. Según el desarrollador, los equipos de escritorio y los servidores sin pantalla se conectan en Ajustes, apartado «Nodes», y cargan modelos unos para otros cuando se necesitan.",
        "bullets": [
          "Repartir un solo modelo se describe para Mac con Apple Silicon y modelos MLX.",
          "Los equipos se detectan en la red local o se emparejan con una clave de un solo uso.",
          "Los modelos en la nube son opcionales y envían tu petición a ese proveedor."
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
        "label": "Antes de instalar AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace AI:GO",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI:GO es una app gratuita de IA local con chat, índice de documentos, agentes sobre carpetas y modelos compartidos entre equipos."
          },
          {
            "type": "plain-terms",
            "text": "Ejecuta la IA en tus propias máquinas, y un PC potente puede prestar su modelo a un portátil más modesto."
          }
        ],
        "items": [
          "Desarrollador: Lablup Inc., Seúl, Corea del Sur.",
          "La 2.0.4 es la versión estable; hubo versiones de prueba de la 2.1 hasta el 31 de diciembre de 2026.",
          "Sistemas: macOS 15+ en Apple Silicon, Windows 10 y 11, Linux.",
          "Precio: gratis; Lablup vende además una edición Enterprise."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado AI:GO."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AI:GO",
        "content": "**Revisa tu hardware, qué sale del ordenador y qué código fuente es público.**",
        "items": [
          "El manual indica 8 GB de RAM como mínimo, para modelos pequeños de 4B a 7B en Q4, recomienda 16 GB o más y pide al menos 20 GB de disco libre.",
          "Los Mac con Intel no son compatibles.",
          "Las versiones publicadas se distribuyen bajo Apache 2.0, pero el [README del repositorio](https://github.com/lablup/backend.ai-go-releases) dice que el código fuente de AI:GO no se publica.",
          "Según el manual, Windows puede mostrar un aviso de SmartScreen y un antivirus puede marcar el motor de inferencia incluido."
        ],
        "note": "Consultado el 1 de enero de 2027; PromptQuorum no ha instalado ni probado AI:GO."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "Qué hace AI:GO",
        "content": [
          "**AI:GO reúne descarga de modelos, chat y agentes en una ventana.** La [página del desarrollador](https://go.backend.ai/en/) cita los motores llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM y SGLang.",
          "Puede reutilizar las carpetas de modelos de Ollama, LM Studio y Hugging Face sin copiar los archivos."
        ],
        "items": [
          "**Documentos:** Data Hub indexa en disco PDF, DOCX, EPUB, Markdown y páginas web.",
          "**Agentes:** Cowork lee y edita los archivos de una carpeta adjunta; según el manual, escribir, borrar y ejecutar comandos requiere aprobación salvo que des un permiso más amplio.",
          "**Para otras apps:** una pasarela local compatible con OpenAI, Anthropic, MCP y ACP.",
          "**Además:** traducción, generación de imágenes, dictado y lectura en voz alta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Los instaladores se enlazan en la página del producto y se alojan en GitHub Releases.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerla": "[DMG para Apple Silicon](https://go.backend.ai/en/) o `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerla": "Instalador para Windows 10 y 11 de 64 bits"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerla": "AppImage para x64 y ARM64; también deb, rpm y un servidor de línea de comandos"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "Según la página del producto, el paquete de escritorio para Linux necesita glibc 2.39 o posterior."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**La app y los modelos locales no cuestan nada; solo pagas los proveedores en la nube que añadas.**"
        ],
        "items": [
          "Según Lablup, no hace falta cuenta ni registro.",
          "AI:GO Enterprise añade políticas de organización firmadas, exportaciones de auditoría y entrega sin conexión; consulta condiciones con Lablup.",
          "Cada modelo descargado tiene su propia licencia."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Con un modelo local, el desarrollador afirma que las conversaciones y documentos nunca salen de tu ordenador.**"
        ],
        "items": [
          "Si eliges un modelo de OpenAI, Anthropic o Gemini, la petición y el contexto adjunto van a ese proveedor.",
          "La descarga de modelos, la búsqueda web, el correo o calendario conectados y la comprobación de actualizaciones usan la red.",
          "La política enlazada es la general de Lablup y cubre sus servicios con cuenta; léela si usas alguno."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Hogares o equipos pequeños con una máquina potente y varios portátiles.**",
          "**Usuarios de varios Mac con Apple Silicon que quieren ejecutar un modelo MLX más grande.**",
          "**No es para Mac con Intel ni si exiges que el código fuente de la app esté publicado.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Estas fichas del directorio también ejecutan o usan modelos locales en el escritorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Descargar y ejecutar modelos, con servidor local"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Chat de código abierto con modelos locales o en la nube"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "macOS, Windows, Linux, Web",
            "Función principal": "Chatear con tus documentos"
          },
          {
            "App": "AI:GO",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Modelos, agentes y uso compartido entre equipos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AI:GO es lo mismo que Backend.AI:GO?",
            "a": "Sí. Lablup dice que se lanzó como Backend.AI:GO y adoptó el nombre AI:GO con la versión 2.0."
          },
          {
            "q": "¿Qué modelo sugiere el desarrollador para equipos modestos?",
            "a": "El manual propone Qwen3-4B o Gemma 4-4B cuando hay pocos recursos."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "Con un modelo local ya descargado, el manual dice que puedes chatear y trabajar sin conexión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AI:GO encaja si quieres una app gratuita para chat, documentos y agentes en local y tienes más de un equipo capaz. El código fuente de la aplicación no está publicado y PromptQuorum no la ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto AI:GO](https://go.backend.ai/en/), consultado el 1 de enero de 2027.",
          "[Preguntas frecuentes del manual de AI:GO](https://go.backend.ai/en/manual/reference/faq/), consultado el 1 de enero de 2027.",
          "[Repositorio de versiones y README](https://github.com/lablup/backend.ai-go-releases), consultado el 1 de enero de 2027.",
          "[Nota de prensa de Lablup sobre AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), consultado el 1 de enero de 2027.",
          "[Política de privacidad de Lablup](https://www.backend.ai/privacy-policy), consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review)",
          "[Reseña de Jan](/es/power-local-llm/jan-review)",
          "[Las mejores apps de chat de IA local](/es/power-local-llm/best-local-ai-chat-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-pt.webp",
    "title": "Análise do AI:GO: divida modelos grandes entre seus Macs",
    "seoTitle": "AI:GO: junte seus computadores para rodar modelos locais",
    "intro": "O AI:GO é um app de desktop gratuito da Lablup, empresa coreana de infraestrutura de IA, para rodar modelos no seu computador e conectar várias máquinas de uma rede. A versão estável atual é a 2.0.4, lançada em 1 de dezembro de 2026. Esta análise se baseia no [site do desenvolvedor](https://go.backend.ai/en/), no manual e no repositório de versões; o PromptQuorum não instalou nem executou o AI:GO.",
    "metaDescription": "O AI:GO roda modelos GGUF e MLX em Mac, Windows e Linux, junta computadores da sua rede e traz agentes. Grátis, sem conta e com nuvem opcional.",
    "twitterDescription": "O AI:GO roda modelos GGUF e MLX em Mac, Windows e Linux, junta computadores da sua rede e traz agentes. Grátis, sem conta e com nuvem opcional.",
    "audience": "Quem usa modelos locais em um ou mais computadores e quer chat, documentos e agentes em um só app.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do AI:GO",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o AI:GO, vários computadores da sua rede compartilham uma mesma lista de modelos locais, e um modelo MLX grande pode ser dividido entre Macs com Apple Silicon.** Segundo a Lablup, o app é grátis e não exige conta.",
    "quickAnswerTop": {
      "pt": {
        "question": "O AI:GO consegue usar mais de um computador?",
        "answer": "Sim. Segundo o desenvolvedor, desktops e servidores sem tela se conectam em Configurações, na área “Nodes”, e carregam modelos uns para os outros sob demanda.",
        "bullets": [
          "A divisão de um único modelo é descrita para Macs com Apple Silicon e modelos MLX.",
          "As máquinas são descobertas na rede local ou pareadas com uma chave de uso único.",
          "Modelos na nuvem são opcionais e enviam seu pedido ao provedor."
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
        "label": "Antes de instalar o AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o AI:GO faz",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O AI:GO é um app gratuito de IA local com chat, índice de documentos, agentes em pastas e modelos compartilhados entre computadores."
          },
          {
            "type": "plain-terms",
            "text": "Ele roda a IA nas suas próprias máquinas, e um PC forte pode emprestar o modelo a um notebook mais fraco."
          }
        ],
        "items": [
          "Desenvolvedor: Lablup Inc., Seul, Coreia do Sul.",
          "A 2.0.4 é a versão estável; versões de teste da 2.1 saíram até 31 de dezembro de 2026.",
          "Sistemas: macOS 15+ em Apple Silicon, Windows 10 e 11, Linux.",
          "Preço: grátis; a Lablup também vende uma edição Enterprise."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 1 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o AI:GO."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AI:GO",
        "content": "**Confira seu hardware, o que sai do computador e qual código-fonte é público.**",
        "items": [
          "O manual indica 8 GB de RAM como mínimo, para modelos pequenos de 4B a 7B em Q4, recomenda 16 GB ou mais e pede pelo menos 20 GB livres em disco.",
          "Macs com Intel não são compatíveis.",
          "As versões publicadas são distribuídas sob Apache 2.0, mas o [README do repositório](https://github.com/lablup/backend.ai-go-releases) informa que o código-fonte do AI:GO não é publicado.",
          "Segundo o manual, o Windows pode exibir um aviso do SmartScreen e o antivírus pode sinalizar o motor de inferência incluído."
        ],
        "note": "Lido em 1 de janeiro de 2027; o PromptQuorum não instalou nem testou o AI:GO."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "O que o AI:GO faz",
        "content": [
          "**O AI:GO reúne download de modelos, chat e agentes em uma janela.** A [página do desenvolvedor](https://go.backend.ai/en/) cita os motores llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM e SGLang.",
          "Ele pode reaproveitar as pastas de modelos do Ollama, LM Studio e Hugging Face sem copiar os arquivos."
        ],
        "items": [
          "**Documentos:** o Data Hub indexa no disco PDF, DOCX, EPUB, Markdown e páginas web.",
          "**Agentes:** o Cowork lê e edita arquivos de uma pasta anexada; segundo o manual, gravar, apagar e rodar comandos exige aprovação, salvo se você liberar mais.",
          "**Para outros programas:** um gateway local compatível com OpenAI, Anthropic, MCP e ACP.",
          "**Também:** tradução, geração de imagens, ditado e leitura em voz alta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Os instaladores são indicados na página do produto e ficam no GitHub Releases.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[DMG para Apple Silicon](https://go.backend.ai/en/) ou `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador para Windows 10 e 11 de 64 bits"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage para x64 e ARM64; também deb, rpm e um servidor de linha de comando"
          },
          {
            "Opção": "Site",
            "Como obter": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "Segundo a página do produto, o pacote de desktop para Linux exige glibc 2.39 ou mais recente."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O app e os modelos locais não custam nada; você só paga os provedores de nuvem que adicionar.**"
        ],
        "items": [
          "Segundo a Lablup, não é preciso conta nem cadastro.",
          "O AI:GO Enterprise acrescenta políticas assinadas da organização, exportações de auditoria e entrega sem internet; consulte as condições com a Lablup.",
          "Cada modelo baixado tem sua própria licença."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Com um modelo local, o desenvolvedor afirma que conversas e documentos nunca saem do seu computador.**"
        ],
        "items": [
          "Se você escolher um modelo da OpenAI, Anthropic ou Gemini, o pedido e o contexto anexado vão para esse provedor.",
          "Download de modelos, busca na web, e-mail ou agenda conectados e a checagem de atualizações usam a rede.",
          "A política indicada é a geral da Lablup e trata dos serviços com conta; leia-a se usar algum."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Casas ou pequenas equipes com uma máquina forte e vários notebooks.**",
          "**Quem tem mais de um Mac com Apple Silicon e quer rodar um modelo MLX maior.**",
          "**Não serve para Mac com Intel nem para quem exige o código-fonte do app publicado.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Estes itens do diretório também rodam ou usam modelos locais no desktop.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Baixar e rodar modelos, com servidor local"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Chat de código aberto com modelos locais ou na nuvem"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "macOS, Windows, Linux, Web",
            "Função principal": "Conversar com seus documentos"
          },
          {
            "App": "AI:GO",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Modelos, agentes e compartilhamento entre computadores"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "AI:GO é o mesmo que Backend.AI:GO?",
            "a": "Sim. A Lablup diz que o app foi lançado como Backend.AI:GO e passou a se chamar AI:GO na versão 2.0."
          },
          {
            "q": "Que modelo o desenvolvedor sugere para computadores modestos?",
            "a": "O manual sugere Qwen3-4B ou Gemma 4-4B quando há poucos recursos."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Com um modelo local já baixado, o manual diz que dá para conversar e trabalhar totalmente offline."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O AI:GO atende quem quer um app gratuito para chat, documentos e agentes locais e tem mais de uma máquina capaz. O código-fonte do aplicativo não é publicado, e o PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto AI:GO](https://go.backend.ai/en/), lido em 1 de janeiro de 2027.",
          "[Perguntas frequentes do manual do AI:GO](https://go.backend.ai/en/manual/reference/faq/), lido em 1 de janeiro de 2027.",
          "[Repositório de versões e README](https://github.com/lablup/backend.ai-go-releases), lido em 1 de janeiro de 2027.",
          "[Comunicado da Lablup sobre o AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), lido em 1 de janeiro de 2027.",
          "[Política de privacidade da Lablup](https://www.backend.ai/privacy-policy), lido em 1 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review)",
          "[Análise do Jan](/pt/power-local-llm/jan-review)",
          "[Os melhores apps de chat de IA local](/pt/power-local-llm/best-local-ai-chat-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-ja.webp",
    "title": "AI:GOレビュー：大きなモデルを複数のMacで分担",
    "seoTitle": "AI:GOレビュー：複数PCでローカルモデルを共有",
    "intro": "AI:GOは、韓国のAIインフラ企業Lablupが無料で提供するデスクトップアプリです。自分のパソコンでモデルを動かし、同じネットワークの複数台をつなげます。現在の安定版は2026年12月1日公開の2.0.4です。本記事は[開発元のサイト](https://go.backend.ai/en/)、マニュアル、配布用リポジトリに基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "AI:GOはMac、Windows、LinuxでGGUFとMLXのモデルを動かし、LAN内の複数台を連携できる無料アプリです。アカウント不要、クラウド利用は任意です。",
    "twitterDescription": "AI:GOはMac、Windows、LinuxでGGUFとMLXのモデルを動かし、LAN内の複数台を連携できる無料アプリです。アカウント不要、クラウド利用は任意です。",
    "audience": "1台または複数台でローカルモデルを使い、チャット、文書、エージェントを一つのアプリにまとめたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AI:GO レビュー",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI:GOは、ネットワーク内の複数のパソコンでローカルモデルの一覧を共有でき、大きなMLXモデルをApple Silicon搭載Macに分割して読み込めます。** Lablupによると無料で、アカウントは不要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "AI:GOは複数のパソコンを使えますか？",
        "answer": "はい。開発元によると、設定の「Nodes」でデスクトップや画面のないサーバーを接続し、必要なときに互いのモデルを読み込めます。",
        "bullets": [
          "1つのモデルの分割は、Apple Silicon搭載MacとMLXモデルについて説明されています。",
          "機器はLAN内で検出するか、使い捨ての接続キーでペアリングします。",
          "クラウドモデルは任意で、選ぶと入力内容が提供元に送られます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "AI:GOを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AI:GOでできること",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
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
        "label": "参照元",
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
            "text": "AI:GOは、チャット、文書の索引、フォルダ操作エージェント、複数台でのモデル共有を備えた無料のローカルAIアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "自分の機器でAIを動かし、高性能なPCのモデルをノートPCから使うこともできます。"
          }
        ],
        "items": [
          "開発元：Lablup Inc.（韓国・ソウル）。",
          "安定版は2.0.4で、2.1の試験版が2026年12月31日まで公開されています。",
          "対応：Apple SiliconのmacOS 15以降、Windows 10と11、Linux。",
          "料金：無料。別にEnterprise版も販売されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月1日確認）に基づきます。PromptQuorumはAI:GOをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AI:GOを入れる前に",
        "content": "**ハードウェア、外部に送られるもの、公開されているソースコードを確認してください。**",
        "items": [
          "マニュアルは最低8GBのRAM（4B〜7BのQ4小型モデル向け）、16GB以上を推奨し、20GB以上の空き容量を求めています。",
          "Intel搭載Macには対応していません。",
          "配布版はApache 2.0で提供されますが、[リポジトリのREADME](https://github.com/lablup/backend.ai-go-releases)にはAI:GOのソースコードは公開していないと書かれています。",
          "マニュアルによると、WindowsのSmartScreen警告や、同梱の推論エンジンをウイルス対策ソフトが検知する場合があります。"
        ],
        "note": "2027年1月1日確認。PromptQuorumはAI:GOをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "AI:GOでできること",
        "content": [
          "**AI:GOは、モデルの入手、チャット、エージェントを一つの画面にまとめます。** [開発元のページ](https://go.backend.ai/en/)はllama.cpp、mlxcel、stable-diffusion.cpp、whisper.cpp、vLLM、SGLangをエンジンとして挙げています。",
          "Ollama、LM Studio、Hugging Faceの既存モデルフォルダをコピーせずに利用できます。"
        ],
        "items": [
          "**文書：**Data HubがPDF、DOCX、EPUB、Markdown、Webページをディスク上で索引化します。",
          "**エージェント：**Coworkは指定フォルダのファイルを読み書きします。マニュアルによると、書き込み、削除、コマンド実行は広い権限を与えない限り承認が必要です。",
          "**他のアプリ向け：**OpenAI、Anthropic、MCP、ACP互換のローカルゲートウェイ。",
          "**その他：**翻訳、画像生成、音声入力、読み上げ。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**インストーラーは製品ページから入手でき、GitHub Releasesで配布されています。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "macOS",
            "方法": "[Apple Silicon用DMG](https://go.backend.ai/en/)、または `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "入手先": "Windows",
            "方法": "64ビット版Windows 10・11用インストーラー"
          },
          {
            "入手先": "Linux",
            "方法": "x64・ARM64用AppImage。deb、rpm、コマンドライン版サーバーもあり"
          },
          {
            "入手先": "公式サイト",
            "方法": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "製品ページによると、Linuxのデスクトップ版にはglibc 2.39以降が必要です。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**アプリもローカルモデルも無料で、費用がかかるのは自分で追加したクラウドサービスだけです。**"
        ],
        "items": [
          "Lablupによると、アカウントも登録も不要です。",
          "AI:GO Enterpriseは署名付き組織ポリシー、監査ログ出力、オフライン配布を追加します。条件はLablupに確認してください。",
          "ダウンロードする各モデルには、それぞれのライセンスがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**ローカルモデルを使う限り、会話も文書もパソコンの外に出ないと開発元は説明しています。**"
        ],
        "items": [
          "OpenAI、Anthropic、Geminiのモデルを選ぶと、その回の入力と添付内容が提供元に送られます。",
          "モデルのダウンロード、Web検索、連携したメールやカレンダー、更新確認は通信します。",
          "リンク先はLablup全体のプライバシーポリシーで、アカウントを使うサービスが対象です。利用する場合は確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**高性能な1台と複数のノートPCがある家庭や小さなチーム。**",
          "**Apple Silicon搭載Macを複数持ち、より大きなMLXモデルを動かしたい方。**",
          "**Intel Macの方や、アプリのソースコード公開が必須の方には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**次のアプリもデスクトップでローカルモデルを動かす、または利用します。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "モデルの入手と実行、ローカルサーバー"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "ローカルとクラウド対応のオープンソースチャット"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応OS": "macOS, Windows, Linux, Web",
            "主な用途": "自分の文書と対話"
          },
          {
            "アプリ": "AI:GO",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "モデル、エージェント、複数台での共有"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AI:GOとBackend.AI:GOは同じですか？",
            "a": "はい。LablupはBackend.AI:GOとして公開し、バージョン2.0でAI:GOに名称を統一したと説明しています。"
          },
          {
            "q": "低スペックのPCには、どのモデルが勧められていますか？",
            "a": "マニュアルは、資源が限られる場合にQwen3-4BかGemma 4-4Bを挙げています。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "マニュアルによると、ローカルモデルを入手した後は完全にオフラインで利用できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "AI:GOは、ローカルのチャット、文書、エージェントを無料の一つのアプリにまとめたい方で、性能のある機器が複数ある場合に向いています。アプリのソースコードは公開されておらず、PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[AI:GO製品ページ](https://go.backend.ai/en/), 2027年1月1日確認.",
          "[AI:GOマニュアルのFAQ](https://go.backend.ai/en/manual/reference/faq/), 2027年1月1日確認.",
          "[配布用リポジトリとREADME](https://github.com/lablup/backend.ai-go-releases), 2027年1月1日確認.",
          "[AI:GO 2.0に関するLablupの発表](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), 2027年1月1日確認.",
          "[Lablupのプライバシーポリシー](https://www.backend.ai/privacy-policy), 2027年1月1日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studio レビュー](/ja/power-local-llm/lm-studio-review)",
          "[Jan レビュー](/ja/power-local-llm/jan-review)",
          "[ローカルAIチャットアプリのおすすめ](/ja/power-local-llm/best-local-ai-chat-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-zh.webp",
    "title": "AI:GO 介绍：用多台 Mac 分担运行大模型",
    "seoTitle": "AI:GO 介绍：多台电脑共享本地模型的免费应用",
    "intro": "AI:GO 是韩国 AI 基础设施公司 Lablup 推出的免费桌面应用，可在自己的电脑上运行模型，并把同一网络中的多台电脑连接起来。当前稳定版为 2026年12月1日发布的 2.0.4。本文依据[开发者网站](https://go.backend.ai/en/)、使用手册和发布仓库撰写；PromptQuorum 未安装或运行过 AI:GO。",
    "metaDescription": "AI:GO 可在 Mac、Windows 和 Linux 上运行 GGUF 与 MLX 模型，让局域网内多台电脑协同，并提供文件夹智能体。免费、无需账号，云端模型可选用。",
    "twitterDescription": "AI:GO 可在 Mac、Windows 和 Linux 上运行 GGUF 与 MLX 模型，让局域网内多台电脑协同，并提供文件夹智能体。免费、无需账号，云端模型可选用。",
    "audience": "在一台或多台电脑上使用本地模型，并希望聊天、文档和智能体集中在一个应用中的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AI:GO 评测介绍",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI:GO 让网络中的多台电脑共用一份本地模型列表，还能把大型 MLX 模型拆分到多台 Apple Silicon Mac 上运行。** Lablup 称它免费且无需账号。",
    "quickAnswerTop": {
      "zh": {
        "question": "AI:GO 能同时使用多台电脑吗？",
        "answer": "可以。开发者称，在设置的“Nodes”中连接桌面端和无界面服务器后，它们可按需为彼此加载模型。",
        "bullets": [
          "把单个模型拆分到多台设备，是针对 Apple Silicon Mac 和 MLX 模型描述的功能。",
          "设备可在局域网内自动发现，或用一次性密钥配对。",
          "云端模型为可选项，选用后提示内容会发送给该服务商。"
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
        "label": "安装 AI:GO 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "AI:GO 能做什么",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类替代",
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
            "text": "AI:GO 是免费的本地 AI 桌面应用，具备聊天、文档索引、文件夹智能体和多机模型共享。"
          },
          {
            "type": "plain-terms",
            "text": "它在你自己的设备上运行 AI，性能强的电脑还能把模型借给较弱的笔记本。"
          }
        ],
        "items": [
          "开发者：Lablup Inc.，韩国首尔。",
          "稳定版为 2.0.4；2.1 测试版发布到 2026年12月31日。",
          "系统：Apple Silicon 上的 macOS 15 及以上、Windows 10 和 11、Linux。",
          "价格：免费；Lablup 另售 Enterprise 版。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月1日查阅）。PromptQuorum 未安装、运行或测试 AI:GO。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AI:GO 之前",
        "content": "**请先确认硬件、哪些数据会离开电脑，以及哪些源代码是公开的。**",
        "items": [
          "手册给出的最低内存为 8GB（适用于 4B 至 7B 的 Q4 小模型），推荐 16GB 以上，并要求至少 20GB 可用磁盘空间。",
          "不支持 Intel 芯片的 Mac。",
          "发布版按 Apache 2.0 分发，但[仓库 README](https://github.com/lablup/backend.ai-go-releases) 说明 AI:GO 源代码未公开。",
          "手册称，Windows 可能弹出 SmartScreen 提示，杀毒软件也可能标记内置推理引擎。"
        ],
        "note": "2027年1月1日查阅；PromptQuorum 未安装或测试 AI:GO。"
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "AI:GO 能做什么",
        "content": [
          "**AI:GO 把模型下载、聊天和智能体集中在一个窗口。** [开发者页面](https://go.backend.ai/en/)列出的引擎有 llama.cpp、mlxcel、stable-diffusion.cpp、whisper.cpp、vLLM 和 SGLang。",
          "可直接复用 Ollama、LM Studio 和 Hugging Face 已有的模型文件夹，无需复制文件。"
        ],
        "items": [
          "**文档：**Data Hub 在本地索引 PDF、DOCX、EPUB、Markdown 和网页。",
          "**智能体：**Cowork 读取并编辑你附加的文件夹；手册称写入、删除和执行命令需要批准，除非你授予更大权限。",
          "**供其他程序使用：**兼容 OpenAI、Anthropic、MCP 和 ACP 的本地网关。",
          "**其他：**翻译、图像生成、语音输入和朗读。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装包从产品页进入，托管在 GitHub Releases。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "macOS",
            "获取途径": "[Apple Silicon 版 DMG](https://go.backend.ai/en/)，或 `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "方式": "Windows",
            "获取途径": "64 位 Windows 10 和 11 安装程序"
          },
          {
            "方式": "Linux",
            "获取途径": "x64 与 ARM64 的 AppImage；另有 deb、rpm 和命令行服务器"
          },
          {
            "方式": "官方网站",
            "获取途径": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "产品页称 Linux 桌面包需要 glibc 2.39 或更新版本。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**应用和本地模型不收费，只有你自行添加的云服务需要付费。**"
        ],
        "items": [
          "Lablup 称无需账号和注册。",
          "AI:GO Enterprise 增加签名的组织策略、审计导出和离线交付；条件请咨询 Lablup。",
          "下载的每个模型都有各自的许可。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**开发者称，使用本地模型时对话和文档不会离开你的电脑。**"
        ],
        "items": [
          "若选择 OpenAI、Anthropic 或 Gemini 模型，该轮提示与附加内容会发送给该服务商。",
          "下载模型、网页搜索、已连接的邮件或日历服务以及检查更新都会联网。",
          "链接的隐私政策是 Lablup 的通用政策，针对其账号类服务；如有使用请阅读。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**有一台高性能电脑和几台笔记本的家庭或小团队。**",
          "**拥有多台 Apple Silicon Mac、想运行更大 MLX 模型的用户。**",
          "**不适合 Intel Mac 用户，也不适合要求应用源代码公开的场景。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的这些应用同样在桌面端运行或调用本地模型。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "下载并运行模型，带本地服务器"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "支持本地与云端模型的开源聊天"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "macOS, Windows, Linux, Web",
            "主要用途": "与自己的文档对话"
          },
          {
            "应用": "AI:GO",
            "平台": "macOS, Windows, Linux",
            "主要用途": "模型、智能体与多机共享"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AI:GO 与 Backend.AI:GO 是同一个吗？",
            "a": "是的。Lablup 称它以 Backend.AI:GO 名称发布，从 2.0 版起定名为 AI:GO。"
          },
          {
            "q": "配置较低的电脑，开发者建议用什么模型？",
            "a": "手册对资源有限的情况建议 Qwen3-4B 或 Gemma 4-4B。"
          },
          {
            "q": "不联网能用吗？",
            "a": "手册称下载好本地模型后，可以完全离线聊天和工作。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想用一个免费应用完成本地聊天、文档和智能体任务，且有多台性能足够的电脑，AI:GO 很合适。应用源代码未公开，PromptQuorum 也未做过测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[AI:GO 产品页](https://go.backend.ai/en/), 2027年1月1日查阅.",
          "[AI:GO 手册常见问题](https://go.backend.ai/en/manual/reference/faq/), 2027年1月1日查阅.",
          "[发布仓库与 README](https://github.com/lablup/backend.ai-go-releases), 2027年1月1日查阅.",
          "[Lablup 关于 AI:GO 2.0 的新闻稿](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), 2027年1月1日查阅.",
          "[Lablup 隐私政策](https://www.backend.ai/privacy-policy), 2027年1月1日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[LM Studio 评测介绍](/zh/power-local-llm/lm-studio-review)",
          "[Jan 评测介绍](/zh/power-local-llm/jan-review)",
          "[最佳本地 AI 聊天应用](/zh/power-local-llm/best-local-ai-chat-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-ar.webp",
    "title": "مراجعة AI:GO: وزّع النماذج الكبيرة على أجهزة Mac لديك",
    "seoTitle": "مراجعة AI:GO: اجمع أجهزتك لتشغيل النماذج المحلية",
    "intro": "AI:GO تطبيق مكتبي مجاني من Lablup، وهي شركة كورية للبنية التحتية للذكاء الاصطناعي، يشغّل النماذج على حاسوبك ويربط عدة أجهزة في شبكة واحدة. الإصدار المستقر الحالي هو 2.0.4 الصادر في 1 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المطوّر](https://go.backend.ai/en/) ودليله ومستودع الإصدارات؛ ولم يثبّت PromptQuorum التطبيق ولم يشغّله.",
    "metaDescription": "يشغّل AI:GO نماذج GGUF وMLX على Mac وWindows وLinux، ويجمع أجهزة شبكتك، ويضيف وكلاء للملفات. مجاني ودون حساب، والنماذج السحابية اختيارية.",
    "twitterDescription": "يشغّل AI:GO نماذج GGUF وMLX على Mac وWindows وLinux، ويجمع أجهزة شبكتك، ويضيف وكلاء للملفات. مجاني ودون حساب، والنماذج السحابية اختيارية.",
    "audience": "من يستخدم النماذج المحلية على حاسوب أو أكثر ويريد الدردشة والمستندات والوكلاء في تطبيق واحد.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة AI:GO",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح AI:GO لعدة حواسيب في شبكتك مشاركة قائمة واحدة من النماذج المحلية، وتقسيم نموذج MLX كبير على أجهزة Mac بمعالجات Apple Silicon.** وتقول Lablup إنه مجاني ولا يحتاج إلى حساب.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم AI:GO أكثر من حاسوب؟",
        "answer": "نعم. يذكر المطوّر أن الحواسيب المكتبية والخوادم دون شاشة تتصل من الإعدادات في قسم Nodes وتحمّل النماذج لبعضها عند الحاجة.",
        "bullets": [
          "تقسيم النموذج الواحد موصوف لأجهزة Mac بمعالجات Apple Silicon ونماذج MLX.",
          "تُكتشف الأجهزة على الشبكة المحلية أو تُقرن بمفتاح لمرة واحدة.",
          "النماذج السحابية اختيارية وترسل طلبك إلى مزوّدها."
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
        "label": "قبل تثبيت AI:GO",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل AI:GO",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "مقالات ذات صلة",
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
            "text": "AI:GO تطبيق ذكاء اصطناعي محلي مجاني يضم الدردشة وفهرسة المستندات ووكلاء المجلدات ومشاركة النماذج بين الأجهزة."
          },
          {
            "type": "plain-terms",
            "text": "يشغّل الذكاء الاصطناعي على أجهزتك، ويمكن لحاسوب قوي أن يعير نموذجه لحاسوب محمول أضعف."
          }
        ],
        "items": [
          "المطوّر: Lablup Inc.، سيول، كوريا الجنوبية.",
          "الإصدار المستقر 2.0.4، وصدرت نسخ تجريبية من 2.1 حتى 31 ديسمبر 2026.",
          "الأنظمة: macOS 15 فأحدث على Apple Silicon وWindows 10 و11 وLinux.",
          "السعر: مجاني، وتبيع Lablup أيضاً إصدار Enterprise."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum تطبيق AI:GO ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AI:GO",
        "content": "**تحقّق من عتادك، وما يغادر الحاسوب، وأيّ شيفرة مصدرية منشورة.**",
        "items": [
          "يذكر الدليل 8 GB من RAM حداً أدنى للنماذج الصغيرة من 4B إلى 7B بصيغة Q4، ويوصي بـ16 GB أو أكثر، ويطلب 20 GB على الأقل من المساحة الحرة.",
          "أجهزة Mac بمعالجات Intel غير مدعومة.",
          "تُوزَّع الإصدارات بترخيص Apache 2.0، لكن [ملف README في المستودع](https://github.com/lablup/backend.ai-go-releases) يذكر أن الشيفرة المصدرية لـAI:GO غير منشورة.",
          "بحسب الدليل قد يعرض Windows تحذير SmartScreen وقد يُبلّغ مضاد الفيروسات عن محرك الاستدلال المرفق."
        ],
        "note": "قُرئ في 1 يناير 2027؛ لم يثبّت PromptQuorum تطبيق AI:GO ولم يختبره."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "ماذا يفعل AI:GO",
        "content": [
          "**يجمع AI:GO تنزيل النماذج والدردشة والوكلاء في نافذة واحدة.** تذكر [صفحة المطوّر](https://go.backend.ai/en/) المحركات llama.cpp وmlxcel وstable-diffusion.cpp وwhisper.cpp وvLLM وSGLang.",
          "ويمكنه إعادة استخدام مجلدات نماذج Ollama وLM Studio وHugging Face دون نسخ الملفات."
        ],
        "items": [
          "**المستندات:** يفهرس Data Hub ملفات PDF وDOCX وEPUB وMarkdown وصفحات الويب على القرص.",
          "**الوكلاء:** يقرأ Cowork ملفات المجلد الذي ترفقه ويعدّلها؛ ووفق الدليل تحتاج الكتابة والحذف وتنفيذ الأوامر إلى موافقتك ما لم تمنح صلاحية أوسع.",
          "**للتطبيقات الأخرى:** بوابة محلية متوافقة مع OpenAI وAnthropic وMCP وACP.",
          "**أيضاً:** الترجمة وتوليد الصور والإملاء الصوتي والقراءة بصوت."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**روابط المثبّتات في صفحة المنتج، والملفات على GitHub Releases.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "[ملف DMG لـApple Silicon](https://go.backend.ai/en/) أو `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "مثبّت لنظامي Windows 10 و11 بمعمارية 64 بت"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "AppImage لمعماريتي x64 وARM64، إضافة إلى deb وrpm وخادم لسطر الأوامر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "تذكر صفحة المنتج أن حزمة سطح المكتب على Linux تتطلب glibc 2.39 أو أحدث."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**التطبيق والنماذج المحلية بلا مقابل، ولا تدفع إلا لمزوّدي السحابة الذين تضيفهم.**"
        ],
        "items": [
          "تقول Lablup إنه لا حاجة إلى حساب أو تسجيل.",
          "يضيف AI:GO Enterprise سياسات موقّعة للمؤسسة وتصدير سجلات التدقيق والتسليم دون إنترنت؛ اسأل Lablup عن الشروط.",
          "لكل نموذج تنزّله ترخيصه الخاص."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يقول المطوّر إن المحادثات والمستندات لا تغادر حاسوبك عند استخدام نموذج محلي.**"
        ],
        "items": [
          "إذا اخترت نموذجاً من OpenAI أو Anthropic أو Gemini ذهب الطلب والسياق المرفق إلى ذلك المزوّد.",
          "تنزيل النماذج والبحث في الويب وخدمات البريد أو التقويم المتصلة والتحقق من التحديثات تستخدم الشبكة.",
          "السياسة المرتبطة هي السياسة العامة لـLablup وتخص خدماتها ذات الحسابات؛ اقرأها إن استخدمت إحداها."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المنازل أو الفرق الصغيرة التي لديها جهاز قوي وعدة حواسيب محمولة.**",
          "**مستخدمو عدة أجهزة Mac بمعالجات Apple Silicon ممن يريدون تشغيل نموذج MLX أكبر.**",
          "**لا يناسب مالكي Mac بمعالج Intel، ولا من يشترط نشر شيفرة التطبيق المصدرية.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**هذه العناصر في الدليل تشغّل النماذج المحلية على سطح المكتب أو تستخدمها أيضاً.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "تنزيل النماذج وتشغيلها مع خادم محلي"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "دردشة مفتوحة المصدر بنماذج محلية أو سحابية"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "macOS, Windows, Linux, Web",
            "المهمة الرئيسية": "الدردشة مع مستنداتك"
          },
          {
            "التطبيق": "AI:GO",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "نماذج ووكلاء ومشاركة بين الأجهزة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AI:GO هو نفسه Backend.AI:GO؟",
            "a": "نعم. تقول Lablup إنه أُطلق باسم Backend.AI:GO ثم اعتُمد اسم AI:GO مع الإصدار 2.0."
          },
          {
            "q": "أي نموذج يقترحه المطوّر للأجهزة المتواضعة؟",
            "a": "يقترح الدليل Qwen3-4B أو Gemma 4-4B عند محدودية الموارد."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يذكر الدليل أنك بعد تنزيل نموذج محلي تستطيع الدردشة والعمل دون اتصال تماماً."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب AI:GO من يريد تطبيقاً مجانياً واحداً للدردشة والمستندات والوكلاء محلياً ويملك أكثر من جهاز قادر. شيفرة التطبيق غير منشورة، ولم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج AI:GO](https://go.backend.ai/en/), قُرئ في 1 يناير 2027.",
          "[الأسئلة الشائعة في دليل AI:GO](https://go.backend.ai/en/manual/reference/faq/), قُرئ في 1 يناير 2027.",
          "[مستودع الإصدارات وملف README](https://github.com/lablup/backend.ai-go-releases), قُرئ في 1 يناير 2027.",
          "[بيان Lablup عن AI:GO 2.0](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), قُرئ في 1 يناير 2027.",
          "[سياسة الخصوصية لدى Lablup](https://www.backend.ai/privacy-policy), قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review)",
          "[مراجعة Jan](/ar/power-local-llm/jan-review)",
          "[أفضل تطبيقات الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-chat-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://go.backend.ai/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/ai-go-review-hero-ko.webp",
    "title": "AI:GO 리뷰: 큰 모델을 여러 Mac에 나눠 실행",
    "seoTitle": "AI:GO 리뷰: 여러 PC를 묶어 로컬 모델 실행하기",
    "intro": "AI:GO는 한국의 AI 인프라 기업 Lablup(래블업)이 무료로 제공하는 데스크톱 앱입니다. 내 컴퓨터에서 모델을 실행하고 같은 네트워크의 여러 대를 연결합니다. 현재 안정 버전은 2026년 12월 1일에 나온 2.0.4입니다. 이 글은 [개발사 사이트](https://go.backend.ai/en/), 매뉴얼, 배포 저장소를 바탕으로 하며 PromptQuorum은 AI:GO를 설치하거나 실행하지 않았습니다.",
    "metaDescription": "AI:GO는 Mac·Windows·Linux에서 GGUF와 MLX 모델을 실행하고 LAN의 여러 PC를 묶는 무료 앱입니다. 계정이 필요 없고 클라우드는 선택 사항입니다.",
    "twitterDescription": "AI:GO는 Mac·Windows·Linux에서 GGUF와 MLX 모델을 실행하고 LAN의 여러 PC를 묶는 무료 앱입니다. 계정이 필요 없고 클라우드는 선택 사항입니다.",
    "audience": "한 대 이상의 컴퓨터에서 로컬 모델을 쓰며 채팅, 문서, 에이전트를 한 앱에 모으고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AI:GO 리뷰",
    "targetKeywords": [
      "ai:go",
      "ai:go review",
      "backend.ai go",
      "lablup ai go",
      "local llm desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI:GO는 네트워크의 여러 컴퓨터가 하나의 로컬 모델 목록을 함께 쓰게 하며, 큰 MLX 모델을 Apple Silicon Mac 여러 대에 나눠 올릴 수 있습니다.** Lablup에 따르면 무료이며 계정이 필요 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AI:GO는 컴퓨터를 여러 대 쓸 수 있습니까?",
        "answer": "그렇습니다. 개발사에 따르면 설정의 Nodes에서 데스크톱과 화면 없는 서버를 연결하면 필요할 때 서로를 위해 모델을 불러옵니다.",
        "bullets": [
          "한 모델을 나누는 기능은 Apple Silicon Mac과 MLX 모델에 대해 설명되어 있습니다.",
          "장치는 LAN에서 자동으로 찾거나 일회용 키로 페어링합니다.",
          "클라우드 모델은 선택 사항이며 고르면 입력 내용이 해당 업체로 전송됩니다."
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
        "label": "AI:GO 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "AI:GO의 기능",
        "anchor": "what-is-ai-go"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
        "label": "함께 읽기",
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
            "text": "AI:GO는 채팅, 문서 색인, 폴더 에이전트, 여러 PC 간 모델 공유를 갖춘 무료 로컬 AI 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 기기에서 AI를 돌리고, 성능 좋은 PC의 모델을 약한 노트북에서 빌려 쓸 수 있습니다."
          }
        ],
        "items": [
          "개발사: Lablup Inc., 대한민국 서울.",
          "안정 버전은 2.0.4이며 2.1 시험판은 2026년 12월 31일까지 공개되었습니다.",
          "지원: Apple Silicon의 macOS 15 이상, Windows 10·11, Linux.",
          "가격: 무료이며 Enterprise 판도 따로 판매합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 1일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 AI:GO을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AI:GO 설치 전 확인 사항",
        "content": "**하드웨어, 컴퓨터 밖으로 나가는 정보, 공개된 소스 코드 범위를 확인하십시오.**",
        "items": [
          "매뉴얼은 최소 RAM 8GB(4B~7B Q4 소형 모델용), 16GB 이상 권장, 여유 디스크 20GB 이상을 안내합니다.",
          "Intel Mac은 지원하지 않습니다.",
          "배포판은 Apache 2.0으로 제공되지만 [저장소 README](https://github.com/lablup/backend.ai-go-releases)는 AI:GO 소스 코드를 공개하지 않는다고 밝힙니다.",
          "매뉴얼에 따르면 Windows SmartScreen 경고가 뜨거나 백신이 내장 추론 엔진을 탐지할 수 있습니다."
        ],
        "note": "2027년 1월 1일 확인. PromptQuorum은 AI:GO을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-ai-go",
        "title": "AI:GO의 기능",
        "content": [
          "**AI:GO는 모델 내려받기, 채팅, 에이전트를 한 창에 모았습니다.** [개발사 페이지](https://go.backend.ai/en/)는 llama.cpp, mlxcel, stable-diffusion.cpp, whisper.cpp, vLLM, SGLang을 엔진으로 꼽습니다.",
          "Ollama, LM Studio, Hugging Face의 기존 모델 폴더를 파일 복사 없이 그대로 씁니다."
        ],
        "items": [
          "**문서:** Data Hub가 PDF, DOCX, EPUB, Markdown, 웹 페이지를 디스크에서 색인합니다.",
          "**에이전트:** Cowork는 첨부한 폴더의 파일을 읽고 고칩니다. 매뉴얼에 따르면 쓰기, 삭제, 명령 실행은 더 넓은 권한을 주지 않는 한 승인이 필요합니다.",
          "**다른 앱용:** OpenAI, Anthropic, MCP, ACP 호환 로컬 게이트웨이.",
          "**기타:** 번역, 이미지 생성, 음성 입력, 읽어 주기."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**설치 파일은 제품 페이지에 연결되어 있으며 GitHub Releases에서 배포합니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "macOS",
            "받는 곳": "[Apple Silicon용 DMG](https://go.backend.ai/en/) 또는 `brew install --cask lablup/tap/backend-ai-go`"
          },
          {
            "방법": "Windows",
            "받는 곳": "64비트 Windows 10·11용 설치 프로그램"
          },
          {
            "방법": "Linux",
            "받는 곳": "x64·ARM64용 AppImage, deb·rpm·명령줄 서버도 제공"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[go.backend.ai](https://go.backend.ai/en/)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[backend.ai/privacy-policy](https://www.backend.ai/privacy-policy)"
          }
        ],
        "note": "제품 페이지에 따르면 Linux 데스크톱 패키지에는 glibc 2.39 이상이 필요합니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**앱과 로컬 모델은 무료이며, 직접 추가한 클라우드 서비스만 비용이 듭니다.**"
        ],
        "items": [
          "Lablup에 따르면 계정이나 가입이 필요 없습니다.",
          "AI:GO Enterprise는 서명된 조직 정책, 감사 기록 내보내기, 폐쇄망 공급을 더합니다. 조건은 Lablup에 문의하십시오.",
          "내려받는 모델마다 별도의 라이선스가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**로컬 모델을 쓰면 대화와 문서가 컴퓨터를 벗어나지 않는다고 개발사는 설명합니다.**"
        ],
        "items": [
          "OpenAI, Anthropic, Gemini 모델을 고르면 해당 요청과 첨부 내용이 그 업체로 전송됩니다.",
          "모델 내려받기, 웹 검색, 연결한 메일·캘린더 서비스, 업데이트 확인은 네트워크를 사용합니다.",
          "링크된 개인정보 처리방침은 Lablup의 일반 방침으로 계정 기반 서비스를 다룹니다. 해당 서비스를 쓴다면 읽어 보십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**성능 좋은 한 대와 노트북 여러 대가 있는 가정이나 소규모 팀.**",
          "**Apple Silicon Mac이 여러 대이고 더 큰 MLX 모델을 돌리고 싶은 분.**",
          "**Intel Mac 사용자나 앱 소스 코드 공개가 필수인 경우에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리의 다음 앱들도 데스크톱에서 로컬 모델을 실행하거나 활용합니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "모델 내려받기·실행과 로컬 서버"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "로컬·클라우드 모델을 쓰는 오픈소스 채팅"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "macOS, Windows, Linux, Web",
            "주요 용도": "내 문서와 대화"
          },
          {
            "앱": "AI:GO",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "모델, 에이전트, 여러 PC 공유"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AI:GO와 Backend.AI:GO는 같은 앱입니까?",
            "a": "그렇습니다. Lablup은 Backend.AI:GO로 출시한 뒤 2.0 버전에서 AI:GO로 이름을 정했다고 설명합니다."
          },
          {
            "q": "사양이 낮은 PC에는 어떤 모델을 권합니까?",
            "a": "매뉴얼은 자원이 적을 때 Qwen3-4B 또는 Gemma 4-4B를 제안합니다."
          },
          {
            "q": "인터넷 없이 쓸 수 있습니까?",
            "a": "매뉴얼에 따르면 로컬 모델을 받은 뒤에는 완전히 오프라인으로 쓸 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "AI:GO는 로컬 채팅, 문서, 에이전트를 무료 앱 하나로 해결하려 하고 쓸 만한 컴퓨터가 여러 대인 분에게 맞습니다. 앱 소스 코드는 공개되어 있지 않으며 PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AI:GO 제품 페이지](https://go.backend.ai/en/), 2027년 1월 1일 확인.",
          "[AI:GO 매뉴얼 FAQ](https://go.backend.ai/en/manual/reference/faq/), 2027년 1월 1일 확인.",
          "[배포 저장소와 README](https://github.com/lablup/backend.ai-go-releases), 2027년 1월 1일 확인.",
          "[AI:GO 2.0 관련 Lablup 보도자료](https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2), 2027년 1월 1일 확인.",
          "[Lablup 개인정보 처리방침](https://www.backend.ai/privacy-policy), 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review)",
          "[Jan 리뷰](/ko/power-local-llm/jan-review)",
          "[최고의 로컬 AI 채팅 앱](/ko/power-local-llm/best-local-ai-chat-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
