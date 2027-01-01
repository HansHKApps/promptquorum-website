// 5ire Review: free desktop AI assistant and MCP client with a local knowledge base, cloud providers and Ollama
// Slug: 5ire-review
// Facts read 2026-12-22 from github.com/nanbingxyz/5ire (README, LICENSE, INSTALLATION.md, releases 0.15.2-0.15.4, API, commits), 5ire.app (home, privacy-policy, terms-of-service). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-10; latest tagged release 0.15.4 is from 2026-03-18, stated in the text). HQ flag unset (privacy policy and terms name no company address or country).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-en.webp",
    title: "5ire Review: Free MCP Client With a Local Knowledge Base",
    seoTitle: "5ire Review: Free MCP Client With a Local Knowledge Base",
    intro: "5ire is a free desktop AI assistant and MCP client for macOS, Windows and Linux. It connects to cloud providers and Ollama, runs tools through MCP servers and keeps a local knowledge base. This review covers setup, local features, the licence and privacy statements.",
    metaDescription: "5ire review: a free desktop MCP client for macOS, Windows and Linux with a local bge-m3 knowledge base for your documents, cloud providers and Ollama.",
    twitterDescription: "5ire review: free desktop MCP client that keeps a local knowledge base of your documents and works with cloud providers or Ollama.",
    audience: "People who want a free desktop chat client that can run MCP tools and search their own documents, and who want to read the licence and privacy terms before installing.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "5ire review",
      "5ire mcp client",
      "desktop ai assistant mcp",
      "5ire ollama",
      "5ire knowledge base"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire is a free desktop MCP client that builds a knowledge base from your Word, Excel, PowerPoint, PDF, text and CSV files and stores the vectors on your computer, according to its README.** It works with cloud providers and Ollama on macOS, Windows and Linux. Its licence is a modified Apache 2.0 with additional terms for commercial use.",
    quickAnswerTop: {
      en: {
        question: "Does 5ire keep my chats on my own computer?",
        answer: "According to its privacy policy, yes: API keys, chat histories, prompts, bookmarks, knowledge bases and usage statistics stay on the device. Message content still goes to whichever provider you connect, and the policy names Axiom and Sentry for anonymous error and usage reports, with an opt-out.",
        bullets: [
          "Free; modified Apache 2.0 with additional terms for commercial use.",
          "macOS, Windows and Linux; tools need Python, Node.js and uv.",
          "Latest release: 0.15.4, published on 18 March 2026; last commit on 29 December 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get 5ire",
        anchor: "get-it"
      },
      {
        label: "How to Set Up 5ire",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-5ire"
      },
      {
        label: "AI and Limits",
        anchor: "ai-and-limits"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire is a free, source-available desktop AI assistant and MCP client with a local knowledge base and Ollama support."
          },
          {
            type: "plain-terms",
            text: "You add a provider or Ollama, chat, and optionally attach MCP servers so the model can call tools such as file access. Documents you add to the knowledge base are embedded with a local model and stored on your machine."
          }
        ],
        items: [
          "Licence: Apache 2.0 with additional conditions; a commercial licence is needed for some uses, such as serving more than 10 users with a modified version.",
          "Providers: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama and others.",
          "Local knowledge base: bge-m3 embeddings; docx, xlsx, pptx, pdf, txt and csv files.",
          "Privacy policy: data stays on the device, with anonymous error and usage reports through Axiom and Sentry.",
          "Latest release: 0.15.4, published on 18 March 2026; last commit on 29 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested 5ire. This review rests on the repository, issue tracker, website and privacy policy."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get 5ire",
        content: [
          "**Download 5ire from the website or the GitHub release page.** The 0.15.4 release lists macOS disk images for Apple Silicon and Intel, a Windows installer and a Linux AppImage."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[5ire.app](https://5ire.app)"
          },
          {
            Item: "Downloads",
            Link: "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            Item: "Source code",
            Link: "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            Item: "Installation guide",
            Link: "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            Item: "Licence file",
            Link: "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            Item: "Privacy policy",
            Link: "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        note: "Using MCP tools requires Python, Node.js and uv to be installed first; the installation guide explains each step."
      },
      setup: {
        id: "setup",
        title: "How to Set Up 5ire",
        numberedItems: [
          "Download 5ire from [5ire.app](https://5ire.app) or the [releases page](https://github.com/nanbingxyz/5ire/releases/latest). On macOS the website also offers Homebrew: `brew tap brewforge/extras`, then `brew install --cask 5ire`.",
          "To use tools, install Python, Node.js and uv as the installation guide describes.",
          "Add a model provider: a cloud service with your own API key, or Ollama.",
          "Add the MCP servers you want the model to use.",
          "Add documents to the knowledge base."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "5ire"
        ],
        rows: [
          {
            Attribute: "Version",
            "5ire": "0.15.4"
          },
          {
            Attribute: "Released",
            "5ire": "18 March 2026"
          },
          {
            Attribute: "Last commit on main",
            "5ire": "29 December 2026"
          },
          {
            Attribute: "Licence",
            "5ire": "Apache 2.0, modified"
          },
          {
            Attribute: "Platform",
            "5ire": "macOS, Windows, Linux"
          },
          {
            Attribute: "Price",
            "5ire": "Free; donations optional"
          },
          {
            Attribute: "Built with",
            "5ire": "Electron"
          }
        ]
      },
      whatIs: {
        id: "what-is-5ire",
        title: "What 5ire Does",
        content: [
          "**5ire combines a multi-provider chat client with MCP tool support and a local knowledge base.** The README describes it as a cross-platform desktop AI assistant and MCP client.",
          "Other features listed are usage analytics for API spending, a prompts library with variables, conversation bookmarks and keyword search across all chats.",
          "The project also runs a community directory of MCP servers, MCPSvr, and a one-click server installation guide for websites."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI and Limits",
        content: [
          "**5ire can run part of its work locally, but most chat models come from the provider you connect.**"
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Chat models",
            "What the project says": "Cloud providers or Ollama",
            Limit: "Added as a model provider"
          },
          {
            Item: "Knowledge base",
            "What the project says": "bge-m3 embeddings, vectors stored locally",
            Limit: "Listed file types only"
          },
          {
            Item: "MCP tools",
            "What the project says": "Run through MCP servers you add",
            Limit: "Needs Python, Node.js, uv"
          },
          {
            Item: "Licence",
            "What the project says": "Apache 2.0 with additional terms",
            Limit: "Commercial licence for some uses"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Ask your documents.** Add docx, xlsx, pptx, pdf, txt or csv files and ask questions about them.",
          "**Use tools.** With MCP servers the model can, for example, access the file system or query a database.",
          "**Reuse prompts.** Save prompts with variables in the prompt library.",
          "**Watch API spending.** The usage analytics track your API use and cost.",
          "**Find old answers.** Bookmark conversations and search across all chats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Tools do not start.** Python, Node.js and uv must be installed first. On Windows the guide says to tick “Add Python to PATH”.",
          "**Assuming the release has the newest fixes.** 0.15.4 predates the security-hardening commit of 29 December 2026.",
          "**gpt-oss with MCP shows nothing.** A user reported this with gpt-oss:20b through Ollama ([issue #356](https://github.com/nanbingxyz/5ire/issues/356), user report).",
          "**Cyrillic text renders wrongly.** A user reported that the font does not support Cyrillic characters ([issue #329](https://github.com/nanbingxyz/5ire/issues/329), user report)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The privacy policy says data stays on your device, and it names two services for anonymous reports.**"
        ],
        items: [
          "The policy says API keys, chat histories, prompt libraries, bookmarks, knowledge bases and usage statistics are kept on the device.",
          "It names Axiom and Sentry for anonymised error reports and minimal operating metrics, and says users can opt out by blocking those requests.",
          "Backups run only when started, and settings are encrypted before upload, according to the policy.",
          "Registering an account stores an email address and a hashed password on cloud servers, according to the policy.",
          "A commit of 29 December 2026 titled “Harden desktop rendering against critical security advisories” is on the main branch; the latest tagged release, 0.15.4, predates it ([commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire vs. Alternatives",
        content: [
          "These desktop chat clients are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "5ire",
            "Pick it when": "You want a free MCP client with a local knowledge base",
            Price: "Free; modified Apache 2.0"
          },
          {
            Tool: "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want a desktop chat client with MCP support and open licence",
            Price: "Free; Apache-2.0"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want document chat with built-in workspaces",
            Price: "Free; MIT"
          },
          {
            Tool: "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want a client that can also run models itself",
            Price: "Free; Apache 2.0 variant"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is 5ire free?",
            a: "Yes. The website and README describe it as free, and donations are optional. Cloud providers bill separately when you use your own API key."
          },
          {
            q: "What licence does 5ire use?",
            a: "A modified version of Apache 2.0. The Community Edition is free to use, modify and distribute under conditions, and a commercial licence is required for some uses, such as distributing modified code to enterprise clients with more than 10 users."
          },
          {
            q: "Does 5ire support Ollama?",
            a: "Yes, the website lists Ollama among its providers and recent commits touch Ollama tool-call handling."
          },
          {
            q: "Is the knowledge base local?",
            a: "The README says 5ire uses bge-m3 as a local embedding model and stores document vectors locally. Chat answers still come from the model provider you select."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "5ire suits people who want a free desktop client with MCP tools and a local knowledge base, and who accept licence terms that restrict some commercial use.",
          "The reservations: the licence is not a standard open-source licence, and the latest tagged release dates from March 2026, before a December 2026 security-hardening commit on the main branch."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README and licence files.",
          "[Releases](https://github.com/nanbingxyz/5ire/releases) — Release history and assets.",
          "[Website](https://5ire.app) — Features, platforms and providers.",
          "[Privacy policy](https://5ire.app/privacy-policy) — Data handling statements.",
          "[Terms](https://5ire.app/terms-of-service) — Terms of use.",
          "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Installation steps.",
          "[Commit of 29 December 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — security-hardening commit on the main branch."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Chat & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps and assistants side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://5ire.app/",
    nugget: {
      angle: "a free MCP client with a local document knowledge base",
      fact: "The README says 5ire parses docx, xlsx, pptx, pdf, txt and csv files with the local bge-m3 embedding model and stores the vectors for local RAG.",
      sourceUrl: "https://github.com/nanbingxyz/5ire",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-de.webp",
    title: "5ire Review: MCP-Client mit lokaler Wissensbasis, gratis",
    seoTitle: "5ire Review: MCP-Client mit lokaler Wissensbasis, gratis",
    intro: "5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client für macOS, Windows und Linux. Er verbindet sich mit Cloud-Anbietern und Ollama, führt Werkzeuge über MCP-Server aus und pflegt eine lokale Wissensbasis. Diese Rezension behandelt Einrichtung, lokale Funktionen, Lizenz und Datenschutzaussagen.",
    metaDescription: "5ire Review: kostenloser Desktop-MCP-Client für macOS, Windows und Linux mit lokaler bge-m3-Wissensbasis für Dokumente, Cloud-Anbietern und Ollama.",
    twitterDescription: "5ire Review: kostenloser Desktop-MCP-Client mit lokaler Wissensbasis für Ihre Dokumente, mit Cloud-Anbietern oder Ollama.",
    audience: "Menschen, die einen kostenlosen Desktop-Chat-Client mit MCP-Werkzeugen und Suche in eigenen Dokumenten wollen und vor der Installation Lizenz und Datenschutzbedingungen lesen möchten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "5ire test",
      "5ire mcp client",
      "desktop ki assistent mcp",
      "5ire ollama",
      "5ire wissensbasis"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire ist ein kostenloser Desktop-MCP-Client, der laut README aus Ihren Word-, Excel-, PowerPoint-, PDF-, Text- und CSV-Dateien eine Wissensbasis aufbaut und die Vektoren auf Ihrem Rechner speichert.** Er arbeitet unter macOS, Windows und Linux mit Cloud-Anbietern und Ollama. Seine Lizenz ist eine modifizierte Apache 2.0 mit Zusatzbedingungen für die kommerzielle Nutzung.",
    quickAnswerTop: {
      de: {
        question: "Bleiben meine Chats bei 5ire auf meinem eigenen Rechner?",
        answer: "Laut Datenschutzerklärung ja: API-Schlüssel, Chatverläufe, Prompts, Lesezeichen, Wissensbasen und Nutzungsstatistiken bleiben auf dem Gerät. Nachrichteninhalte gehen trotzdem an den Anbieter, den Sie verbinden, und die Erklärung nennt Axiom und Sentry für anonyme Fehler- und Nutzungsberichte, mit Abmeldemöglichkeit.",
        bullets: [
          "Kostenlos; modifizierte Apache 2.0 mit Zusatzbedingungen für kommerzielle Nutzung.",
          "macOS, Windows und Linux; Werkzeuge brauchen Python, Node.js und uv.",
          "Neueste Version: 0.15.4, veröffentlicht am 18. März 2026; letzter Commit am 29. Dezember 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "5ire holen",
        anchor: "get-it"
      },
      {
        label: "5ire einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-5ire"
      },
      {
        label: "KI und Grenzen",
        anchor: "ai-and-limits"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire ist ein kostenloser Desktop-KI-Assistent und MCP-Client mit einsehbarem Quellcode, lokaler Wissensbasis und Ollama-Unterstützung."
          },
          {
            type: "plain-terms",
            text: "Sie fügen einen Anbieter oder Ollama hinzu, chatten und binden auf Wunsch MCP-Server an, damit das Modell Werkzeuge wie Dateizugriff aufrufen kann. Dokumente der Wissensbasis werden mit einem lokalen Modell eingebettet und auf Ihrem Rechner gespeichert."
          }
        ],
        items: [
          "Lizenz: Apache 2.0 mit Zusatzbedingungen; für manche Nutzungen ist eine kommerzielle Lizenz nötig, etwa beim Betrieb einer modifizierten Version für mehr als 10 Nutzer.",
          "Anbieter: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama und weitere.",
          "Lokale Wissensbasis: bge-m3-Embeddings; Dateien in docx, xlsx, pptx, pdf, txt und csv.",
          "Datenschutzerklärung: Daten bleiben auf dem Gerät, mit anonymen Fehler- und Nutzungsberichten über Axiom und Sentry.",
          "Neueste Version: 0.15.4, veröffentlicht am 18. März 2026; letzter Commit am 29. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat 5ire nicht selbst getestet. Diese Rezension stützt sich auf Repository, Issue-Tracker, Website und Datenschutzerklärung."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "5ire bekommen",
        content: [
          "**Laden Sie 5ire von der Website oder der GitHub-Release-Seite herunter.** Das Release 0.15.4 enthält macOS-Images für Apple Silicon und Intel, einen Windows-Installer und ein Linux-AppImage."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[5ire.app](https://5ire.app)"
          },
          {
            Angebot: "Downloads",
            Link: "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            Angebot: "Quellcode",
            Link: "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            Angebot: "Lizenzdatei",
            Link: "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        note: "Für MCP-Werkzeuge müssen vorab Python, Node.js und uv installiert sein; die Installationsanleitung erklärt jeden Schritt."
      },
      setup: {
        id: "setup",
        title: "5ire einrichten",
        numberedItems: [
          "Laden Sie 5ire von [5ire.app](https://5ire.app) oder der [Release-Seite](https://github.com/nanbingxyz/5ire/releases/latest). Für macOS nennt die Website auch Homebrew: `brew tap brewforge/extras`, dann `brew install --cask 5ire`.",
          "Für Werkzeuge installieren Sie Python, Node.js und uv wie in der Installationsanleitung beschrieben.",
          "Fügen Sie einen Modellanbieter hinzu: einen Cloud-Dienst mit eigenem API-Schlüssel oder Ollama.",
          "Fügen Sie die MCP-Server hinzu, die das Modell nutzen soll.",
          "Legen Sie Dokumente in der Wissensbasis ab."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "5ire"
        ],
        rows: [
          {
            Merkmal: "Version",
            "5ire": "0.15.4"
          },
          {
            Merkmal: "Veröffentlicht",
            "5ire": "18. März 2026"
          },
          {
            Merkmal: "Letzter Commit auf main",
            "5ire": "29. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            "5ire": "Apache 2.0, modifiziert"
          },
          {
            Merkmal: "Plattform",
            "5ire": "macOS, Windows, Linux"
          },
          {
            Merkmal: "Preis",
            "5ire": "Gratis; Spenden optional"
          },
          {
            Merkmal: "Gebaut mit",
            "5ire": "Electron"
          }
        ]
      },
      whatIs: {
        id: "what-is-5ire",
        title: "Was 5ire kann",
        content: [
          "**5ire verbindet einen Chat-Client für mehrere Anbieter mit MCP-Werkzeugen und einer lokalen Wissensbasis.** Die README beschreibt es als plattformübergreifenden Desktop-KI-Assistenten und MCP-Client.",
          "Weitere genannte Funktionen sind eine Nutzungsstatistik für API-Kosten, eine Prompt-Bibliothek mit Variablen, Lesezeichen für Unterhaltungen und eine Stichwortsuche über alle Chats.",
          "Das Projekt betreibt außerdem ein Community-Verzeichnis für MCP-Server, MCPSvr, und eine Anleitung zur Ein-Klick-Installation von Servern für Websites."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI und Grenzen",
        content: [
          "**5ire kann einen Teil der Arbeit lokal erledigen, doch die meisten Chat-Modelle stammen vom verbundenen Anbieter.**"
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Chat-Modelle",
            "Laut Projekt": "Cloud-Anbieter oder Ollama",
            Grenze: "Wird als Modellanbieter hinzugefügt"
          },
          {
            Punkt: "Wissensbasis",
            "Laut Projekt": "bge-m3-Embeddings, Vektoren lokal gespeichert",
            Grenze: "Nur gelistete Dateitypen"
          },
          {
            Punkt: "MCP-Werkzeuge",
            "Laut Projekt": "Laufen über MCP-Server, die Sie hinzufügen",
            Grenze: "Braucht Python, Node.js, uv"
          },
          {
            Punkt: "Lizenz",
            "Laut Projekt": "Apache 2.0 mit Zusatzbedingungen",
            Grenze: "Kommerzielle Lizenz für manche Nutzungen"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Dokumente befragen.** docx-, xlsx-, pptx-, pdf-, txt- oder csv-Dateien hinzufügen und Fragen dazu stellen.",
          "**Werkzeuge nutzen.** Mit MCP-Servern kann das Modell etwa auf das Dateisystem zugreifen oder eine Datenbank abfragen.",
          "**Prompts wiederverwenden.** Prompts mit Variablen in der Prompt-Bibliothek speichern.",
          "**API-Kosten im Blick.** Die Nutzungsauswertung erfasst API-Verbrauch und Kosten.",
          "**Antworten wiederfinden.** Gespräche mit Lesezeichen versehen und alle Chats durchsuchen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Werkzeuge starten nicht.** Python, Node.js und uv müssen vorher installiert sein. Unter Windows soll laut Anleitung „Add Python to PATH“ angehakt werden.",
          "**Das Release für aktuell halten.** 0.15.4 ist älter als der Sicherheits-Commit vom 29. Dezember 2026.",
          "**gpt-oss mit MCP zeigt nichts.** Ein Nutzer meldete das mit gpt-oss:20b über Ollama ([Issue #356](https://github.com/nanbingxyz/5ire/issues/356), Nutzerbericht).",
          "**Kyrillische Schrift falsch dargestellt.** Ein Nutzer meldete, dass die Schriftart keine kyrillischen Zeichen unterstützt ([Issue #329](https://github.com/nanbingxyz/5ire/issues/329), Nutzerbericht)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Die Datenschutzerklärung sagt, dass Daten auf Ihrem Gerät bleiben, und nennt zwei Dienste für anonyme Berichte.**"
        ],
        items: [
          "Laut Erklärung liegen API-Schlüssel, Chatverläufe, Prompt-Bibliotheken, Lesezeichen, Wissensbasen und Nutzungsstatistiken auf dem Gerät.",
          "Sie nennt Axiom und Sentry für anonymisierte Fehlerberichte und minimale Betriebsmetriken und sagt, Nutzer könnten widersprechen, indem sie diese Anfragen blockieren.",
          "Backups laufen laut Erklärung nur auf Anstoß, und Einstellungen werden vor dem Hochladen verschlüsselt.",
          "Bei der Registrierung eines Kontos werden laut Erklärung E-Mail-Adresse und ein Passwort-Hash auf Cloud-Servern gespeichert.",
          "Auf dem Hauptzweig liegt ein Commit vom 29. Dezember 2026 mit dem Titel „Harden desktop rendering against critical security advisories“; das neueste getaggte Release 0.15.4 ist älter ([Commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire im Vergleich",
        content: [
          "Diese Desktop-Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "5ire",
            "Wählen, wenn": "Sie wollen einen kostenlosen MCP-Client mit lokaler Wissensbasis",
            Preis: "Gratis; modifizierte Apache 2.0"
          },
          {
            Tool: "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Chat-Client mit MCP-Unterstützung und offener Lizenz",
            Preis: "Gratis; Apache-2.0"
          },
          {
            Tool: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Wählen, wenn": "Sie wollen Dokumenten-Chat mit eingebauten Workspaces",
            Preis: "Gratis; MIT"
          },
          {
            Tool: "[Jan](/de/power-local-llm/jan-review)",
            "Wählen, wenn": "Sie wollen einen Client, der Modelle auch selbst ausführt",
            Preis: "Gratis; Apache-2.0-Variante"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist 5ire kostenlos?",
            a: "Ja. Website und README nennen es kostenlos, Spenden sind optional. Cloud-Anbieter rechnen separat ab, wenn Sie einen eigenen API-Schlüssel nutzen."
          },
          {
            q: "Welche Lizenz hat 5ire?",
            a: "Eine modifizierte Version der Apache 2.0. Die Community Edition darf unter Bedingungen kostenlos genutzt, verändert und verteilt werden; für manche Nutzungen ist eine kommerzielle Lizenz nötig, etwa bei der Verteilung veränderten Codes an Unternehmenskunden mit mehr als 10 Nutzern."
          },
          {
            q: "Unterstützt 5ire Ollama?",
            a: "Ja, die Website nennt Ollama unter den Anbietern, und aktuelle Commits betreffen die Verarbeitung von Tool-Aufrufen bei Ollama."
          },
          {
            q: "Ist die Wissensbasis lokal?",
            a: "Laut README nutzt 5ire bge-m3 als lokales Embedding-Modell und speichert Dokumentvektoren lokal. Chat-Antworten kommen weiterhin vom gewählten Modellanbieter."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "5ire eignet sich für Menschen, die einen kostenlosen Desktop-Client mit MCP-Werkzeugen und lokaler Wissensbasis wollen und Lizenzbedingungen akzeptieren, die manche kommerzielle Nutzung einschränken.",
          "Die Vorbehalte: Die Lizenz ist keine Standard-Open-Source-Lizenz, und das letzte getaggte Release stammt vom März 2026, also vor einem Sicherheits-Commit vom Dezember 2026 auf dem Hauptzweig."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README und Lizenzdateien.",
          "[Releases](https://github.com/nanbingxyz/5ire/releases) — Release-Verlauf und Dateien.",
          "[Website](https://5ire.app) — Funktionen, Plattformen und Anbieter.",
          "[Datenschutzerklärung](https://5ire.app/privacy-policy) — Aussagen zur Datenverarbeitung.",
          "[Nutzungsbedingungen](https://5ire.app/terms-of-service) — Nutzungsbedingungen.",
          "[Installationsanleitung](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Installationsschritte.",
          "[Commit vom 29. Dezember 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — Sicherheits-Commit auf dem Hauptzweig."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Chat-Apps und Assistenten für lokale KI im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-es.webp",
    title: "5ire reseña: cliente MCP gratis con documentos en local",
    seoTitle: "5ire reseña: cliente MCP gratis con documentos en local",
    intro: "5ire es un asistente de IA de escritorio y cliente MCP gratuito para macOS, Windows y Linux. Se conecta a proveedores en la nube y a Ollama, ejecuta herramientas mediante servidores MCP y mantiene una base de conocimiento local. Esta reseña cubre la instalación, las funciones locales, la licencia y las declaraciones de privacidad.",
    metaDescription: "Reseña de 5ire: cliente MCP de escritorio gratis para macOS, Windows y Linux con base de conocimiento local bge-m3, proveedores en la nube y Ollama.",
    twitterDescription: "Reseña de 5ire: cliente MCP de escritorio gratis con base de conocimiento local para tus documentos, con proveedores en la nube u Ollama.",
    audience: "Personas que quieren un cliente de chat de escritorio gratuito que ejecute herramientas MCP y busque en sus propios documentos, y que quieren leer la licencia y las condiciones de privacidad antes de instalar.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "reseña 5ire",
      "5ire cliente mcp",
      "asistente de ia de escritorio mcp",
      "5ire ollama",
      "5ire base de conocimiento"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire es un cliente MCP de escritorio gratuito que, según su README, crea una base de conocimiento con tus archivos Word, Excel, PowerPoint, PDF, de texto y CSV y guarda los vectores en tu equipo.** Funciona en macOS, Windows y Linux con proveedores en la nube y Ollama. Su licencia es una Apache 2.0 modificada con condiciones adicionales para el uso comercial.",
    quickAnswerTop: {
      es: {
        question: "¿5ire guarda mis chats en mi propio ordenador?",
        answer: "Según su política de privacidad, sí: las claves de API, los historiales de chat, los prompts, los marcadores, las bases de conocimiento y las estadísticas de uso se quedan en el dispositivo. El contenido de los mensajes sigue yendo al proveedor que conectes, y la política nombra a Axiom y Sentry para informes anónimos de errores y uso, con opción de rechazo.",
        bullets: [
          "Gratis; Apache 2.0 modificada con condiciones adicionales para uso comercial.",
          "macOS, Windows y Linux; las herramientas necesitan Python, Node.js y uv.",
          "Última versión: 0.15.4, publicada el 18 de marzo de 2026; último commit el 29 de diciembre de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener 5ire",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar 5ire",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-5ire"
      },
      {
        label: "IA y límites",
        anchor: "ai-and-limits"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire es un asistente de IA de escritorio y cliente MCP gratuito, con código disponible, base de conocimiento local y soporte de Ollama."
          },
          {
            type: "plain-terms",
            text: "Añades un proveedor o Ollama, chateas y, si quieres, conectas servidores MCP para que el modelo llame a herramientas como el acceso a archivos. Los documentos de la base de conocimiento se vectorizan con un modelo local y se guardan en tu equipo."
          }
        ],
        items: [
          "Licencia: Apache 2.0 con condiciones adicionales; algunos usos requieren una licencia comercial, como servir a más de 10 usuarios con una versión modificada.",
          "Proveedores: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama y otros.",
          "Base de conocimiento local: embeddings bge-m3; archivos docx, xlsx, pptx, pdf, txt y csv.",
          "Política de privacidad: los datos se quedan en el dispositivo, con informes anónimos de errores y uso mediante Axiom y Sentry.",
          "Última versión: 0.15.4, publicada el 18 de marzo de 2026; último commit el 29 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado 5ire en la práctica. Esta reseña se basa en el repositorio, el registro de incidencias, la web y la política de privacidad."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir 5ire",
        content: [
          "**Descarga 5ire desde el sitio web o la página de versiones de GitHub.** La versión 0.15.4 incluye imágenes de disco de macOS para Apple Silicon e Intel, un instalador de Windows y un AppImage de Linux."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[5ire.app](https://5ire.app)"
          },
          {
            Elemento: "Descargas",
            Enlace: "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            Elemento: "Archivo de licencia",
            Enlace: "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        note: "Para usar herramientas MCP hay que instalar antes Python, Node.js y uv; la guía de instalación explica cada paso."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar 5ire",
        numberedItems: [
          "Descarga 5ire desde [5ire.app](https://5ire.app) o la [página de versiones](https://github.com/nanbingxyz/5ire/releases/latest). Para macOS, la web ofrece también Homebrew: `brew tap brewforge/extras` y luego `brew install --cask 5ire`.",
          "Para usar herramientas, instala Python, Node.js y uv como indica la guía de instalación.",
          "Añade un proveedor de modelos: un servicio en la nube con tu clave de API, u Ollama.",
          "Añade los servidores MCP que quieras que use el modelo.",
          "Añade documentos a la base de conocimiento."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "5ire"
        ],
        rows: [
          {
            Atributo: "Versión",
            "5ire": "0.15.4"
          },
          {
            Atributo: "Publicada",
            "5ire": "18 de marzo de 2026"
          },
          {
            Atributo: "Último commit en main",
            "5ire": "29 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            "5ire": "Apache 2.0, modificada"
          },
          {
            Atributo: "Plataforma",
            "5ire": "macOS, Windows, Linux"
          },
          {
            Atributo: "Precio",
            "5ire": "Gratis; donaciones opcionales"
          },
          {
            Atributo: "Creado con",
            "5ire": "Electron"
          }
        ]
      },
      whatIs: {
        id: "what-is-5ire",
        title: "Qué hace 5ire",
        content: [
          "**5ire combina un cliente de chat multiproveedor con herramientas MCP y una base de conocimiento local.** El README lo describe como un asistente de IA de escritorio multiplataforma y cliente MCP.",
          "Otras funciones que cita son estadísticas de uso para el gasto en API, una biblioteca de prompts con variables, marcadores de conversaciones y búsqueda por palabras clave en todos los chats.",
          "El proyecto también mantiene un directorio comunitario de servidores MCP, MCPSvr, y una guía de instalación con un clic para sitios web."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA y límites",
        content: [
          "**5ire puede hacer parte del trabajo en local, pero la mayoría de los modelos de chat vienen del proveedor que conectes.**"
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos de chat",
            "Según el proyecto": "Proveedores en la nube u Ollama",
            "Límite": "Se añade como proveedor de modelos"
          },
          {
            Elemento: "Base de conocimiento",
            "Según el proyecto": "Embeddings bge-m3, vectores guardados en local",
            "Límite": "Solo los tipos de archivo listados"
          },
          {
            Elemento: "Herramientas MCP",
            "Según el proyecto": "Se ejecutan mediante servidores MCP que añades",
            "Límite": "Requiere Python, Node.js, uv"
          },
          {
            Elemento: "Licencia",
            "Según el proyecto": "Apache 2.0 con condiciones adicionales",
            "Límite": "Licencia comercial para algunos usos"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Preguntar a tus documentos.** Añade archivos docx, xlsx, pptx, pdf, txt o csv y haz preguntas sobre ellos.",
          "**Usar herramientas.** Con servidores MCP el modelo puede, por ejemplo, acceder al sistema de archivos o consultar una base de datos.",
          "**Reutilizar prompts.** Guarda prompts con variables en la biblioteca.",
          "**Vigilar el gasto de API.** Las estadísticas de uso registran consumo y coste.",
          "**Encontrar respuestas.** Marca conversaciones y busca en todos los chats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Las herramientas no arrancan.** Antes hay que instalar Python, Node.js y uv. En Windows, la guía pide marcar «Add Python to PATH».",
          "**Dar por hecho que la versión publicada está al día.** La 0.15.4 es anterior al commit de seguridad del 29 de diciembre de 2026.",
          "**gpt-oss con MCP no muestra nada.** Un usuario lo notificó con gpt-oss:20b mediante Ollama ([incidencia n.º 356](https://github.com/nanbingxyz/5ire/issues/356), informe de usuario).",
          "**Texto cirílico mal mostrado.** Un usuario informó de que la fuente no admite caracteres cirílicos ([incidencia n.º 329](https://github.com/nanbingxyz/5ire/issues/329), informe de usuario)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**La política de privacidad dice que los datos se quedan en tu dispositivo y nombra dos servicios para informes anónimos.**"
        ],
        items: [
          "La política dice que las claves de API, los historiales de chat, las bibliotecas de prompts, los marcadores, las bases de conocimiento y las estadísticas de uso se guardan en el dispositivo.",
          "Nombra a Axiom y Sentry para informes de errores anonimizados y métricas mínimas de funcionamiento, y dice que los usuarios pueden rechazarlos bloqueando esas peticiones.",
          "Las copias de seguridad solo se ejecutan cuando las inicias y los ajustes se cifran antes de subirlos, según la política.",
          "Al registrar una cuenta se guardan en servidores en la nube un correo electrónico y una contraseña con hash, según la política.",
          "La rama principal incluye un commit del 29 de diciembre de 2026 titulado «Harden desktop rendering against critical security advisories»; la última versión etiquetada, 0.15.4, es anterior ([commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire frente a alternativas",
        content: [
          "Estos clientes de chat de escritorio también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "5ire",
            "Elígela cuando": "Quieres un cliente MCP gratuito con base de conocimiento local",
            Precio: "Gratis; Apache 2.0 modificada"
          },
          {
            Herramienta: "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela cuando": "Quieres un cliente de chat de escritorio con MCP y licencia abierta",
            Precio: "Gratis; Apache-2.0"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela cuando": "Quieres chat con documentos y espacios de trabajo integrados",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[Jan](/es/power-local-llm/jan-review)",
            "Elígela cuando": "Quieres un cliente que también ejecute modelos por sí mismo",
            Precio: "Gratis; variante de Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿5ire es gratis?",
            a: "Sí. El sitio web y el README lo describen como gratuito y las donaciones son opcionales. Los proveedores en la nube facturan aparte si usas tu propia clave de API."
          },
          {
            q: "¿Qué licencia usa 5ire?",
            a: "Una versión modificada de Apache 2.0. La Community Edition se puede usar, modificar y distribuir gratis bajo condiciones, y se exige una licencia comercial para algunos usos, como distribuir código modificado a clientes empresariales con más de 10 usuarios."
          },
          {
            q: "¿5ire admite Ollama?",
            a: "Sí, el sitio web lista Ollama entre sus proveedores y los commits recientes tocan el manejo de llamadas a herramientas de Ollama."
          },
          {
            q: "¿La base de conocimiento es local?",
            a: "Según el README, 5ire usa bge-m3 como modelo de embeddings local y guarda los vectores de los documentos en local. Las respuestas del chat siguen viniendo del proveedor de modelos que elijas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "5ire encaja con quien quiere un cliente de escritorio gratuito con herramientas MCP y base de conocimiento local, y acepta condiciones de licencia que restringen algunos usos comerciales.",
          "Las reservas: la licencia no es una licencia de código abierto estándar y la última versión etiquetada es de marzo de 2026, anterior a un commit de refuerzo de seguridad de diciembre de 2026 en la rama principal."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README y archivos de licencia.",
          "[Versiones](https://github.com/nanbingxyz/5ire/releases) — Historial de versiones y archivos.",
          "[Sitio web](https://5ire.app) — Funciones, plataformas y proveedores.",
          "[Política de privacidad](https://5ire.app/privacy-policy) — Declaraciones sobre el tratamiento de datos.",
          "[Términos](https://5ire.app/terms-of-service) — Términos de uso.",
          "[Guía de instalación](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Pasos de instalación.",
          "[Commit del 29 de diciembre de 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — commit de refuerzo de seguridad en la rama principal."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Apps de chat y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-fr.webp",
    title: "5ire avis : client MCP gratuit avec documents en local",
    seoTitle: "5ire avis : client MCP gratuit avec documents en local",
    intro: "5ire est un assistant IA de bureau et client MCP gratuit pour macOS, Windows et Linux. Il se connecte à des fournisseurs cloud et à Ollama, exécute des outils via des serveurs MCP et tient une base de connaissances locale. Cet avis couvre l’installation, les fonctions locales, la licence et les déclarations de confidentialité.",
    metaDescription: "Avis 5ire : client MCP de bureau gratuit pour macOS, Windows et Linux, avec base de connaissances locale bge-m3, fournisseurs cloud et Ollama.",
    twitterDescription: "Avis 5ire : client MCP de bureau gratuit avec une base de connaissances locale pour vos documents, avec des fournisseurs cloud ou Ollama.",
    audience: "Les personnes qui veulent un client de chat de bureau gratuit capable d’exécuter des outils MCP et de chercher dans leurs propres documents, et qui souhaitent lire la licence et les conditions de confidentialité avant d’installer.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "test 5ire",
      "5ire client mcp",
      "assistant ia de bureau mcp",
      "5ire ollama",
      "5ire base de connaissances"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire est un client MCP de bureau gratuit qui, selon son README, construit une base de connaissances à partir de vos fichiers Word, Excel, PowerPoint, PDF, texte et CSV et stocke les vecteurs sur votre ordinateur.** Il fonctionne sous macOS, Windows et Linux avec des fournisseurs cloud et Ollama. Sa licence est une Apache 2.0 modifiée avec des conditions supplémentaires pour l’usage commercial.",
    quickAnswerTop: {
      fr: {
        question: "5ire garde-t-il mes conversations sur mon propre ordinateur ?",
        answer: "Selon sa politique de confidentialité, oui : clés API, historiques de conversation, prompts, favoris, bases de connaissances et statistiques d’usage restent sur l’appareil. Le contenu des messages part tout de même vers le fournisseur que vous connectez, et la politique cite Axiom et Sentry pour des rapports anonymes d’erreurs et d’usage, avec possibilité de refus.",
        bullets: [
          "Gratuit ; Apache 2.0 modifiée avec conditions supplémentaires pour l’usage commercial.",
          "macOS, Windows et Linux ; les outils exigent Python, Node.js et uv.",
          "Dernière version : 0.15.4, publiée le 18 mars 2026 ; dernier commit le 29 décembre 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir 5ire",
        anchor: "get-it"
      },
      {
        label: "Installer 5ire pas à pas",
        anchor: "setup"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-5ire"
      },
      {
        label: "IA et limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire est un assistant IA de bureau et client MCP gratuit, au code source disponible, avec base de connaissances locale et prise en charge d’Ollama."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez un fournisseur ou Ollama, discutez et, si vous le souhaitez, branchez des serveurs MCP pour que le modèle appelle des outils comme l’accès aux fichiers. Les documents de la base de connaissances sont vectorisés avec un modèle local et stockés sur votre machine."
          }
        ],
        items: [
          "Licence : Apache 2.0 avec conditions supplémentaires ; une licence commerciale est requise pour certains usages, par exemple servir plus de 10 utilisateurs avec une version modifiée.",
          "Fournisseurs : OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama et d’autres.",
          "Base de connaissances locale : embeddings bge-m3 ; fichiers docx, xlsx, pptx, pdf, txt et csv.",
          "Politique de confidentialité : les données restent sur l’appareil, avec des rapports anonymes d’erreurs et d’usage via Axiom et Sentry.",
          "Dernière version : 0.15.4, publiée le 18 mars 2026 ; dernier commit le 29 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé 5ire en pratique. Cet avis s’appuie sur le dépôt, le suivi des tickets, le site web et la politique de confidentialité."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir 5ire",
        content: [
          "**Téléchargez 5ire depuis le site web ou la page des versions GitHub.** La version 0.15.4 propose des images disque macOS pour Apple Silicon et Intel, un installeur Windows et un AppImage Linux."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[5ire.app](https://5ire.app)"
          },
          {
            "Élément": "Téléchargements",
            Lien: "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            "Élément": "Code source",
            Lien: "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            "Élément": "Fichier de licence",
            Lien: "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        note: "L’usage des outils MCP exige d’installer d’abord Python, Node.js et uv ; le guide d’installation détaille chaque étape."
      },
      setup: {
        id: "setup",
        title: "Installer 5ire pas à pas",
        numberedItems: [
          "Téléchargez 5ire sur [5ire.app](https://5ire.app) ou la [page des versions](https://github.com/nanbingxyz/5ire/releases/latest). Pour macOS, le site propose aussi Homebrew : `brew tap brewforge/extras`, puis `brew install --cask 5ire`.",
          "Pour les outils, installez Python, Node.js et uv comme l’indique le guide d’installation.",
          "Ajoutez un fournisseur de modèles : un service cloud avec votre clé API, ou Ollama.",
          "Ajoutez les serveurs MCP que le modèle doit utiliser.",
          "Ajoutez des documents à la base de connaissances."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "5ire"
        ],
        rows: [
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
            "5ire": "29 décembre 2026"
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
      whatIs: {
        id: "what-is-5ire",
        title: "Ce que fait 5ire",
        content: [
          "**5ire associe un client de chat multifournisseur, des outils MCP et une base de connaissances locale.** Le README le décrit comme un assistant IA de bureau multiplateforme et client MCP.",
          "Les autres fonctions citées sont des statistiques d’usage pour suivre les dépenses d’API, une bibliothèque de prompts avec variables, des favoris pour les conversations et une recherche par mots-clés dans tous les chats.",
          "Le projet tient aussi un annuaire communautaire de serveurs MCP, MCPSvr, et un guide d’installation en un clic pour les sites web."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA et limites",
        content: [
          "**5ire peut faire une partie du travail en local, mais la plupart des modèles de chat viennent du fournisseur que vous connectez.**"
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles de chat",
            "Selon le projet": "Fournisseurs cloud ou Ollama",
            Limite: "Ajouté comme fournisseur de modèles"
          },
          {
            "Élément": "Base de connaissances",
            "Selon le projet": "Embeddings bge-m3, vecteurs stockés en local",
            Limite: "Types de fichiers listés uniquement"
          },
          {
            "Élément": "Outils MCP",
            "Selon le projet": "Exécutés via les serveurs MCP que vous ajoutez",
            Limite: "Exige Python, Node.js, uv"
          },
          {
            "Élément": "Licence",
            "Selon le projet": "Apache 2.0 avec conditions supplémentaires",
            Limite: "Licence commerciale pour certains usages"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Interroger vos documents.** Ajoutez des fichiers docx, xlsx, pptx, pdf, txt ou csv et posez des questions.",
          "**Utiliser des outils.** Avec des serveurs MCP, le modèle peut par exemple accéder au système de fichiers ou interroger une base de données.",
          "**Réutiliser des prompts.** Enregistrez des prompts à variables dans la bibliothèque.",
          "**Suivre les dépenses d’API.** Les statistiques d’usage suivent consommation et coût.",
          "**Retrouver une réponse.** Mettez des conversations en favoris et cherchez dans tous les chats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Les outils ne démarrent pas.** Python, Node.js et uv doivent être installés d’abord. Sous Windows, le guide demande de cocher « Add Python to PATH ».",
          "**Croire que la version publiée est à jour.** La 0.15.4 précède le commit de sécurité du 29 décembre 2026.",
          "**gpt-oss avec MCP n’affiche rien.** Un utilisateur l’a signalé avec gpt-oss:20b via Ollama ([ticket n° 356](https://github.com/nanbingxyz/5ire/issues/356), signalement d’utilisateur).",
          "**Texte cyrillique mal affiché.** Un utilisateur signale que la police ne gère pas les caractères cyrilliques ([ticket n° 329](https://github.com/nanbingxyz/5ire/issues/329), signalement d’utilisateur)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**La politique de confidentialité indique que les données restent sur votre appareil et cite deux services pour des rapports anonymes.**"
        ],
        items: [
          "La politique indique que clés API, historiques de conversation, bibliothèques de prompts, favoris, bases de connaissances et statistiques d’usage sont conservés sur l’appareil.",
          "Elle cite Axiom et Sentry pour des rapports d’erreurs anonymisés et des métriques de fonctionnement minimales, et précise que les utilisateurs peuvent s’y opposer en bloquant ces requêtes.",
          "Les sauvegardes ne se lancent que sur demande et les réglages sont chiffrés avant l’envoi, selon la politique.",
          "La création d’un compte enregistre une adresse e-mail et un mot de passe haché sur des serveurs cloud, selon la politique.",
          "La branche principale contient un commit du 29 décembre 2026 intitulé « Harden desktop rendering against critical security advisories » ; la dernière version étiquetée, 0.15.4, lui est antérieure ([commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire face aux alternatives",
        content: [
          "Ces clients de chat de bureau figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "5ire",
            "À choisir si": "Vous voulez un client MCP gratuit avec base de connaissances locale",
            Prix: "Gratuit ; Apache 2.0 modifiée"
          },
          {
            Outil: "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de chat de bureau compatible MCP, sous licence ouverte",
            Prix: "Gratuit ; Apache-2.0"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez discuter avec vos documents via des espaces de travail intégrés",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez un client qui exécute aussi des modèles lui-même",
            Prix: "Gratuit ; variante d’Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "5ire est-il gratuit ?",
            a: "Oui. Le site et le README le disent gratuit, et les dons sont facultatifs. Les fournisseurs cloud facturent à part si vous utilisez votre propre clé API."
          },
          {
            q: "Quelle licence utilise 5ire ?",
            a: "Une version modifiée d’Apache 2.0. La Community Edition peut être utilisée, modifiée et distribuée gratuitement sous conditions, et une licence commerciale est requise pour certains usages, comme distribuer du code modifié à des clients entreprise de plus de 10 utilisateurs."
          },
          {
            q: "5ire prend-il en charge Ollama ?",
            a: "Oui, le site liste Ollama parmi ses fournisseurs et des commits récents touchent la gestion des appels d’outils d’Ollama."
          },
          {
            q: "La base de connaissances est-elle locale ?",
            a: "Selon le README, 5ire utilise bge-m3 comme modèle d’embeddings local et stocke les vecteurs des documents en local. Les réponses du chat viennent toujours du fournisseur de modèles choisi."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "5ire convient à ceux qui veulent un client de bureau gratuit avec outils MCP et base de connaissances locale, et acceptent des conditions de licence qui restreignent certains usages commerciaux.",
          "Les réserves : la licence n’est pas une licence open source standard, et la dernière version étiquetée date de mars 2026, avant un commit de durcissement de sécurité de décembre 2026 sur la branche principale."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README et fichiers de licence.",
          "[Versions](https://github.com/nanbingxyz/5ire/releases) — Historique des versions et fichiers.",
          "[Site web](https://5ire.app) — Fonctionnalités, plateformes et fournisseurs.",
          "[Politique de confidentialité](https://5ire.app/privacy-policy) — Déclarations sur le traitement des données.",
          "[Conditions](https://5ire.app/terms-of-service) — Conditions d’utilisation.",
          "[Guide d’installation](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Étapes d’installation.",
          "[Commit du 29 décembre 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — commit de durcissement de sécurité sur la branche principale."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Applis de chat et assistants d’IA locale : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat et assistants côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-ja.webp",
    title: "5ireレビュー：ローカル知識ベース付き無料MCPクライアント",
    seoTitle: "5ireレビュー：ローカル知識ベース付き無料MCPクライアント",
    intro: "5ireはmacOS、Windows、Linux向けの無料のデスクトップAIアシスタント兼MCPクライアントです。クラウドのプロバイダーとOllamaに接続し、MCPサーバー経由でツールを実行し、ローカルの知識ベースを持ちます。このレビューでは導入手順、ローカル機能、ライセンス、プライバシーに関する記述を扱います。",
    metaDescription: "5ireはmacOS、Windows、Linux向けの無料デスクトップMCPクライアントです。bge-m3による文書のローカル知識ベースを持ち、クラウドのプロバイダーやOllamaに対応します。",
    twitterDescription: "5ireレビュー：文書をローカル知識ベースにできる無料のデスクトップMCPクライアント。クラウドやOllamaに対応します。",
    audience: "MCPツールを実行でき、自分の文書も検索できる無料のデスクトップチャットクライアントを探していて、インストール前にライセンスとプライバシーの条件を確認したい人。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "5ire レビュー",
      "5ire mcpクライアント",
      "デスクトップ aiアシスタント mcp",
      "5ire ollama",
      "5ire 知識ベース"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ireは無料のデスクトップMCPクライアントで、READMEによればWord、Excel、PowerPoint、PDF、テキスト、CSVのファイルから知識ベースを作り、ベクトルを自分のパソコンに保存します。** macOS、Windows、LinuxでクラウドのプロバイダーやOllamaと使えます。ライセンスは商用利用に追加条件が付いた改変Apache 2.0です。",
    quickAnswerTop: {
      ja: {
        question: "5ireはチャットを自分のパソコンに保存しますか？",
        answer: "プライバシーポリシーによると、はい。APIキー、チャット履歴、プロンプト、ブックマーク、知識ベース、利用統計は端末内に保存されます。メッセージの内容は接続したプロバイダーに送られ、ポリシーは匿名のエラー・利用レポートにAxiomとSentryを使うと記しており、拒否もできます。",
        bullets: [
          "無料。商用利用に追加条件がある改変Apache 2.0。",
          "macOS、Windows、Linux。ツールにはPython、Node.js、uvが必要。",
          "最新リリースは0.15.4（2026年3月18日公開）、最終コミットは2026年12月29日です。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "5ireの入手",
        anchor: "get-it"
      },
      {
        label: "5ireの導入手順",
        anchor: "setup"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-5ire"
      },
      {
        label: "AIと制約",
        anchor: "ai-and-limits"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ireは無料でソースが公開されているデスクトップAIアシスタント兼MCPクライアントで、ローカルの知識ベースとOllamaに対応します。"
          },
          {
            type: "plain-terms",
            text: "プロバイダーまたはOllamaを追加してチャットし、必要ならMCPサーバーをつなぐと、モデルがファイルアクセスなどのツールを呼び出せます。知識ベースに入れた文書はローカルのモデルでベクトル化され、手元のマシンに保存されます。"
          }
        ],
        items: [
          "ライセンス：追加条件付きのApache 2.0。改変版を10人超に提供する場合など、一部の用途には商用ライセンスが必要。",
          "プロバイダー：OpenAI、Azure、Anthropic、Google、Mistral、Doubao、Grok、DeepSeek、Ollamaなど。",
          "ローカル知識ベース：bge-m3埋め込み。docx、xlsx、pptx、pdf、txt、csvに対応。",
          "プライバシーポリシー：データは端末内に保存。匿名のエラー・利用レポートはAxiomとSentry経由。",
          "最新リリースは0.15.4（2026年3月18日公開）、最終コミットは2026年12月29日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumは5ireを実機で試していません。本レビューはリポジトリ、Issue一覧、公式サイト、プライバシーポリシーに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "5ireを入手する",
        content: [
          "**5ireは公式サイトまたはGitHubのリリースページからダウンロードできます。** 0.15.4のリリースには、Apple SiliconとIntel向けのmacOSディスクイメージ、Windowsインストーラー、LinuxのAppImageがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "MCPツールを使うには、先にPython、Node.js、uvのインストールが必要です。手順はインストールガイドにあります。"
      },
      setup: {
        id: "setup",
        title: "5ireの導入手順",
        numberedItems: [
          "[5ire.app](https://5ire.app)か[リリースページ](https://github.com/nanbingxyz/5ire/releases/latest)から入手します。macOSはHomebrewも案内されています。`brew tap brewforge/extras`の後に`brew install --cask 5ire`です。",
          "ツールを使う場合は、導入ガイドに従ってPython、Node.js、uvを入れます。",
          "モデル提供元を追加します。自分のAPIキーを使うクラウドサービスか、Ollamaです。",
          "モデルに使わせるMCPサーバーを追加します。",
          "知識ベースに文書を追加します。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "5ire"
        ],
        rows: [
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
            "5ire": "2026年12月29日"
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
      whatIs: {
        id: "what-is-5ire",
        title: "5ireでできること",
        content: [
          "**5ireは、複数プロバイダー対応のチャットクライアントに、MCPツールとローカルの知識ベースを組み合わせたものです。** READMEはクロスプラットフォームのデスクトップAIアシスタント兼MCPクライアントと説明しています。",
          "ほかにAPI利用料の集計、変数付きのプロンプトライブラリ、会話のブックマーク、全チャットのキーワード検索が挙げられています。",
          "プロジェクトはMCPサーバーのコミュニティディレクトリMCPSvrと、Webサイト向けのワンクリックサーバーインストール手順も運営しています。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIと制約",
        content: [
          "**5ireは一部の処理をローカルで行えますが、チャットモデルの多くは接続したプロバイダーから提供されます。**"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        rows: [
          {
            "項目": "チャットモデル",
            "プロジェクトの説明": "クラウドのプロバイダーまたはOllama",
            "制約": "モデル提供元として追加します"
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
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**文書に質問する。** docx、xlsx、pptx、pdf、txt、csvを追加して内容を尋ねます。",
          "**ツールを使う。** MCPサーバーを使えば、たとえばファイル操作やデータベース参照ができます。",
          "**プロンプトを再利用する。** 変数付きのプロンプトをライブラリに保存します。",
          "**API費用を確認する。** 利用分析で使用量と費用を追えます。",
          "**過去の回答を探す。** 会話をブックマークし、全チャットを検索します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**ツールが起動しない。** 先にPython、Node.js、uvが必要です。Windowsではガイドが「Add Python to PATH」にチェックするよう指示しています。",
          "**リリース版が最新の修正を含むと思う。** 0.15.4は2026年12月29日のセキュリティ強化コミットより前です。",
          "**gpt-ossとMCPで何も表示されない。** Ollama経由のgpt-oss:20bで起きたという利用者の報告があります（[Issue #356](https://github.com/nanbingxyz/5ire/issues/356)、ユーザー報告）。",
          "**キリル文字が正しく表示されない。** フォントがキリル文字に対応しないという利用者の報告があります（[Issue #329](https://github.com/nanbingxyz/5ire/issues/329)、ユーザー報告）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**プライバシーポリシーは、データは端末内に保存されると述べ、匿名レポート用に2つのサービスを挙げています。**"
        ],
        items: [
          "ポリシーによると、APIキー、チャット履歴、プロンプトライブラリ、ブックマーク、知識ベース、利用統計は端末内に保存されます。",
          "匿名化したエラーレポートと最小限の動作指標にAxiomとSentryを使うと記され、これらのリクエストをブロックすれば拒否できるとしています。",
          "ポリシーによると、バックアップは開始したときだけ実行され、設定はアップロード前に暗号化されます。",
          "ポリシーによると、アカウント登録ではメールアドレスとハッシュ化したパスワードがクラウドサーバーに保存されます。",
          "メインブランチには2026年12月29日の「Harden desktop rendering against critical security advisories」というコミットがあります。最新のタグ付きリリース0.15.4はそれより前のものです（[コミット](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ireと他のツールの比較",
        content: [
          "次のデスクトップチャットクライアントもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "5ireは無料ですか？",
            a: "はい。公式サイトとREADMEは無料としており、寄付は任意です。自分のAPIキーを使う場合、クラウドのプロバイダーには別途課金されます。"
          },
          {
            q: "5ireのライセンスは？",
            a: "改変版のApache 2.0です。Community Editionは条件付きで無料で使用・改変・配布でき、改変コードを10人超の企業顧客へ配布する場合など、一部の用途には商用ライセンスが必要です。"
          },
          {
            q: "5ireはOllamaに対応していますか？",
            a: "はい。"
          },
          {
            q: "知識ベースはローカルですか？",
            a: "READMEによると、5ireはローカルの埋め込みモデルとしてbge-m3を使い、文書のベクトルをローカルに保存します。チャットの回答は選んだモデルのプロバイダーから返ります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "5ireは、MCPツールとローカルの知識ベースを備えた無料のデスクトップクライアントがほしく、一部の商用利用を制限するライセンス条件を受け入れられる人に向いています。",
          "注意点は、標準的なオープンソースライセンスではないこと、最新のタグ付きリリースが2026年3月で、メインブランチの2026年12月のセキュリティ強化コミットより前であることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — READMEとライセンスファイル。",
          "[リリース](https://github.com/nanbingxyz/5ire/releases) — リリース履歴と配布ファイル。",
          "[公式サイト](https://5ire.app) — 機能、対応環境、対応プロバイダー。",
          "[プライバシーポリシー](https://5ire.app/privacy-policy) — データの扱いに関する記述。",
          "[利用規約](https://5ire.app/terms-of-service) — 利用規約。",
          "[インストール手順](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — インストール手順。",
          "[2026年12月29日のコミット](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — メインブランチのセキュリティ強化コミット。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIのチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-zh.webp",
    title: "5ire 评测：带本地知识库的免费 MCP 客户端",
    seoTitle: "5ire 评测：带本地知识库的免费 MCP 客户端",
    intro: "5ire 是适用于 macOS、Windows 和 Linux 的免费桌面 AI 助手和 MCP 客户端。它可连接云端服务商和 Ollama，通过 MCP 服务器运行工具，并带有本地知识库。本评测涵盖安装、本地功能、许可和隐私说明。",
    metaDescription: "5ire 是适用于 macOS、Windows 和 Linux 的免费桌面 MCP 客户端，带 bge-m3 本地知识库管理你的文档，支持云端服务商和 Ollama。本评测介绍安装与用法。",
    twitterDescription: "5ire 评测：可把文档做成本地知识库的免费桌面 MCP 客户端，支持云端服务商和 Ollama。",
    audience: "想要一个能运行 MCP 工具并检索自己文档的免费桌面聊天客户端，且希望在安装前先看清许可和隐私条款的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "5ire 评测",
      "5ire mcp 客户端",
      "桌面 ai 助手 mcp",
      "5ire ollama",
      "5ire 知识库"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire 是免费的桌面 MCP 客户端，据其 README，可用 Word、Excel、PowerPoint、PDF、文本和 CSV 文件建立知识库，并把向量存在你的电脑上。** 它在 macOS、Windows 和 Linux 上支持云端服务商和 Ollama。许可证是对商业使用附加条件的修改版 Apache 2.0。",
    quickAnswerTop: {
      zh: {
        question: "5ire 会把我的聊天保存在自己的电脑上吗？",
        answer: "据其隐私政策，是的：API 密钥、聊天记录、提示词、书签、知识库和使用统计都保存在设备上。消息内容仍会发送给你所连接的服务商，政策还提到用 Axiom 和 Sentry 生成匿名的错误与使用报告，可以拒绝。",
        bullets: [
          "免费；修改版 Apache 2.0，商业使用有附加条件。",
          "macOS、Windows 和 Linux；工具需要 Python、Node.js 和 uv。",
          "最新版本为 0.15.4，发布于 2026年3月18日；最近一次提交为 2026年12月29日。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 5ire",
        anchor: "get-it"
      },
      {
        label: "如何安装 5ire",
        anchor: "setup"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-5ire"
      },
      {
        label: "AI 与限制",
        anchor: "ai-and-limits"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire 是免费、源码公开的桌面 AI 助手和 MCP 客户端，带本地知识库并支持 Ollama。"
          },
          {
            type: "plain-terms",
            text: "添加服务商或 Ollama 后即可聊天，也可接入 MCP 服务器，让模型调用文件访问等工具。加入知识库的文档会用本地模型做向量化，并保存在你的电脑上。"
          }
        ],
        items: [
          "许可：附加条件的 Apache 2.0；某些用途需要商业许可，例如用修改版为超过 10 名用户提供服务。",
          "服务商：OpenAI、Azure、Anthropic、Google、Mistral、豆包、Grok、DeepSeek、Ollama 等。",
          "本地知识库：bge-m3 嵌入；支持 docx、xlsx、pptx、pdf、txt 和 csv 文件。",
          "隐私政策：数据保存在设备上，匿名错误与使用报告通过 Axiom 和 Sentry 发送。",
          "最新版本为 0.15.4，发布于 2026年3月18日；最近一次提交为 2026年12月29日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 5ire 做实际测试。本评测依据代码仓库、问题列表、官网和隐私政策。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 5ire",
        content: [
          "**可从官网或 GitHub 发布页下载 5ire。** 0.15.4 版提供适用于 Apple Silicon 和 Intel 的 macOS 磁盘映像、Windows 安装程序和 Linux AppImage。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "使用 MCP 工具前需先安装 Python、Node.js 和 uv；安装指南逐步说明。"
      },
      setup: {
        id: "setup",
        title: "如何安装 5ire",
        numberedItems: [
          "从 [5ire.app](https://5ire.app) 或[发布页面](https://github.com/nanbingxyz/5ire/releases/latest)下载。macOS 上官网还提供 Homebrew：先 `brew tap brewforge/extras`，再 `brew install --cask 5ire`。",
          "要使用工具，请按安装指南安装 Python、Node.js 和 uv。",
          "添加模型提供商：使用自己 API 密钥的云端服务，或 Ollama。",
          "添加希望模型使用的 MCP 服务器。",
          "向知识库添加文档。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "5ire"
        ],
        rows: [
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
            "5ire": "2026年12月29日"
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
      whatIs: {
        id: "what-is-5ire",
        title: "5ire 能做什么",
        content: [
          "**5ire 把多服务商聊天客户端、MCP 工具支持和本地知识库结合在一起。** README 将其描述为跨平台的桌面 AI 助手和 MCP 客户端。",
          "列出的其他功能包括统计 API 花费的使用分析、带变量的提示词库、对话书签，以及跨所有聊天的关键词搜索。",
          "项目还运营 MCP 服务器社区目录 MCPSvr，并提供面向网站的一键安装服务器指南。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 与限制",
        content: [
          "**5ire 可以在本地完成一部分工作，但大多数聊天模型来自你连接的服务商。**"
        ],
        columns: [
          "项目",
          "项目方说明",
          "限制"
        ],
        rows: [
          {
            "项目": "聊天模型",
            "项目方说明": "云端服务商或 Ollama",
            "限制": "作为模型提供商添加"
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
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**向文档提问。** 添加 docx、xlsx、pptx、pdf、txt 或 csv 文件后提问。",
          "**使用工具。** 借助 MCP 服务器，模型可以访问文件系统或查询数据库等。",
          "**复用提示词。** 把带变量的提示词存入提示词库。",
          "**关注 API 花费。** 使用分析记录用量和费用。",
          "**查找旧回答。** 收藏对话，并在所有聊天中按关键词搜索。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**工具无法启动。** 需先安装 Python、Node.js 和 uv。指南提示 Windows 上要勾选“Add Python to PATH”。",
          "**以为发布版包含最新修复。** 0.15.4 早于 2026年12月29日的安全加固提交。",
          "**gpt-oss 搭配 MCP 没有任何显示。** 有用户在通过 Ollama 使用 gpt-oss:20b 时反馈此问题（[Issue #356](https://github.com/nanbingxyz/5ire/issues/356)，用户反馈）。",
          "**西里尔字母显示异常。** 有用户反馈字体不支持西里尔字符（[Issue #329](https://github.com/nanbingxyz/5ire/issues/329)，用户反馈）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**隐私政策称数据保存在你的设备上，并提到两个用于匿名报告的服务。**"
        ],
        items: [
          "政策称，API 密钥、聊天记录、提示词库、书签、知识库和使用统计保存在设备上。",
          "政策提到用 Axiom 和 Sentry 收集匿名化的错误报告和最少的运行指标，并称用户可通过屏蔽这些请求来拒绝。",
          "据政策，备份只在你启动时运行，设置在上传前加密。",
          "据政策，注册账户会在云服务器上保存电子邮件地址和哈希后的密码。",
          "主分支上有一条 2026年12月29日的提交“Harden desktop rendering against critical security advisories”；最新的带标签版本 0.15.4 早于该提交（[提交](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire 与其他工具对比",
        content: [
          "下列桌面聊天客户端也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "5ire 免费吗？",
            a: "是。官网和 README 都称其免费，捐赠自愿。使用自己的 API 密钥时，云端服务商另行收费。"
          },
          {
            q: "5ire 采用什么许可？",
            a: "修改版 Apache 2.0。社区版在满足条件时可免费使用、修改和分发；某些用途需要商业许可，例如向超过 10 名用户的企业客户分发修改后的代码。"
          },
          {
            q: "5ire 支持 Ollama 吗？",
            a: "支持，官网把 Ollama 列在服务商中，近期提交也涉及 Ollama 的工具调用处理。"
          },
          {
            q: "知识库是本地的吗？",
            a: "据 README，5ire 使用 bge-m3 作为本地嵌入模型，并把文档向量存在本地。聊天回答仍来自你选择的模型服务商。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "5ire 适合想要带 MCP 工具和本地知识库的免费桌面客户端、并能接受限制部分商业使用的许可条款的用户。",
          "保留意见：许可证不是标准的开源许可；最新的带标签版本为 2026 年 3 月，早于主分支上 2026 年 12 月的安全加固提交。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README 与许可证文件。",
          "[发布版本](https://github.com/nanbingxyz/5ire/releases) — 发布历史与安装包。",
          "[官网](https://5ire.app) — 功能、平台与服务商。",
          "[隐私政策](https://5ire.app/privacy-policy) — 数据处理说明。",
          "[服务条款](https://5ire.app/terms-of-service) — 使用条款。",
          "[安装指南](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — 安装步骤。",
          "[2026年12月29日的提交](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — 主分支上的安全加固提交。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 聊天与助手工具对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用与助手并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-pt.webp",
    title: "5ire análise: cliente MCP grátis com documentos locais",
    seoTitle: "5ire análise: cliente MCP grátis com documentos locais",
    intro: "O 5ire é um assistente de IA de desktop e cliente MCP gratuito para macOS, Windows e Linux. Conecta-se a provedores na nuvem e ao Ollama, executa ferramentas por servidores MCP e mantém uma base de conhecimento local. Esta análise trata da instalação, dos recursos locais, da licença e das declarações de privacidade.",
    metaDescription: "Análise do 5ire: cliente MCP de desktop grátis para macOS, Windows e Linux com base de conhecimento local bge-m3, provedores na nuvem e Ollama.",
    twitterDescription: "Análise do 5ire: cliente MCP de desktop grátis com base de conhecimento local para seus documentos, com provedores na nuvem ou Ollama.",
    audience: "Pessoas que querem um cliente de chat de desktop gratuito que execute ferramentas MCP e pesquise seus próprios documentos, e que querem ler a licença e os termos de privacidade antes de instalar.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "análise 5ire",
      "5ire cliente mcp",
      "assistente de ia de desktop mcp",
      "5ire ollama",
      "5ire base de conhecimento"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O 5ire é um cliente MCP de desktop gratuito que, segundo o README, cria uma base de conhecimento com seus arquivos Word, Excel, PowerPoint, PDF, de texto e CSV e guarda os vetores no seu computador.** Funciona no macOS, Windows e Linux com provedores na nuvem e Ollama. Sua licença é uma Apache 2.0 modificada com condições adicionais para uso comercial.",
    quickAnswerTop: {
      pt: {
        question: "O 5ire guarda meus chats no meu próprio computador?",
        answer: "Segundo a política de privacidade, sim: chaves de API, históricos de chat, prompts, favoritos, bases de conhecimento e estatísticas de uso ficam no dispositivo. O conteúdo das mensagens ainda vai ao provedor que você conectar, e a política cita Axiom e Sentry para relatórios anônimos de erros e uso, com opção de recusa.",
        bullets: [
          "Grátis; Apache 2.0 modificada com condições adicionais para uso comercial.",
          "macOS, Windows e Linux; as ferramentas exigem Python, Node.js e uv.",
          "Versão mais recente: 0.15.4, publicada em 18 de março de 2026; último commit em 29 de dezembro de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o 5ire",
        anchor: "get-it"
      },
      {
        label: "Como instalar o 5ire",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-5ire"
      },
      {
        label: "IA e limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O 5ire é um assistente de IA de desktop e cliente MCP gratuito, com código disponível, base de conhecimento local e suporte ao Ollama."
          },
          {
            type: "plain-terms",
            text: "Você adiciona um provedor ou o Ollama, conversa e, se quiser, conecta servidores MCP para o modelo chamar ferramentas como acesso a arquivos. Os documentos da base de conhecimento são vetorizados por um modelo local e guardados no seu computador."
          }
        ],
        items: [
          "Licença: Apache 2.0 com condições adicionais; alguns usos exigem licença comercial, como atender mais de 10 usuários com uma versão modificada.",
          "Provedores: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama e outros.",
          "Base de conhecimento local: embeddings bge-m3; arquivos docx, xlsx, pptx, pdf, txt e csv.",
          "Política de privacidade: os dados ficam no dispositivo, com relatórios anônimos de erros e uso via Axiom e Sentry.",
          "Versão mais recente: 0.15.4, publicada em 18 de março de 2026; último commit em 29 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o 5ire na prática. Esta análise se baseia no repositório, no registro de problemas, no site e na política de privacidade."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o 5ire",
        content: [
          "**Baixe o 5ire pelo site ou pela página de versões do GitHub.** A versão 0.15.4 inclui imagens de disco do macOS para Apple Silicon e Intel, um instalador do Windows e um AppImage do Linux."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[5ire.app](https://5ire.app)"
          },
          {
            Item: "Downloads",
            Link: "[5ire releases](https://github.com/nanbingxyz/5ire/releases/latest)"
          },
          {
            Item: "Código-fonte",
            Link: "[5ire on GitHub](https://github.com/nanbingxyz/5ire)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Installation guide](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md)"
          },
          {
            Item: "Arquivo de licença",
            Link: "[LICENSE](https://github.com/nanbingxyz/5ire/blob/main/LICENSE)"
          },
          {
            Item: "Política de privacidade",
            Link: "[5ire privacy policy](https://5ire.app/privacy-policy)"
          }
        ],
        note: "Para usar ferramentas MCP é preciso instalar antes Python, Node.js e uv; o guia de instalação explica cada etapa."
      },
      setup: {
        id: "setup",
        title: "Como instalar o 5ire",
        numberedItems: [
          "Baixe o 5ire em [5ire.app](https://5ire.app) ou na [página de versões](https://github.com/nanbingxyz/5ire/releases/latest). Para macOS, o site também oferece Homebrew: `brew tap brewforge/extras` e depois `brew install --cask 5ire`.",
          "Para usar ferramentas, instale Python, Node.js e uv conforme o guia de instalação.",
          "Adicione um provedor de modelos: um serviço na nuvem com sua chave de API, ou o Ollama.",
          "Adicione os servidores MCP que o modelo deve usar.",
          "Coloque documentos na base de conhecimento."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "5ire"
        ],
        rows: [
          {
            Atributo: "Versão",
            "5ire": "0.15.4"
          },
          {
            Atributo: "Publicada em",
            "5ire": "18 de março de 2026"
          },
          {
            Atributo: "Último commit na main",
            "5ire": "29 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            "5ire": "Apache 2.0, modificada"
          },
          {
            Atributo: "Plataforma",
            "5ire": "macOS, Windows, Linux"
          },
          {
            Atributo: "Preço",
            "5ire": "Grátis; doações opcionais"
          },
          {
            Atributo: "Feito com",
            "5ire": "Electron"
          }
        ]
      },
      whatIs: {
        id: "what-is-5ire",
        title: "O que o 5ire faz",
        content: [
          "**O 5ire combina um cliente de chat multiprovedor com ferramentas MCP e uma base de conhecimento local.** O README o descreve como um assistente de IA de desktop multiplataforma e cliente MCP.",
          "Outros recursos citados são estatísticas de uso para acompanhar o gasto com APIs, uma biblioteca de prompts com variáveis, favoritos de conversas e busca por palavras-chave em todos os chats.",
          "O projeto também mantém um diretório comunitário de servidores MCP, o MCPSvr, e um guia de instalação com um clique para sites."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA e limites",
        content: [
          "**O 5ire pode fazer parte do trabalho localmente, mas a maioria dos modelos de chat vem do provedor que você conectar.**"
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos de chat",
            "Segundo o projeto": "Provedores na nuvem ou Ollama",
            Limite: "Adicionado como provedor de modelos"
          },
          {
            Item: "Base de conhecimento",
            "Segundo o projeto": "Embeddings bge-m3, vetores guardados localmente",
            Limite: "Apenas os tipos de arquivo listados"
          },
          {
            Item: "Ferramentas MCP",
            "Segundo o projeto": "Executadas por servidores MCP que você adiciona",
            Limite: "Exige Python, Node.js, uv"
          },
          {
            Item: "Licença",
            "Segundo o projeto": "Apache 2.0 com condições adicionais",
            Limite: "Licença comercial para alguns usos"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Perguntar aos documentos.** Adicione arquivos docx, xlsx, pptx, pdf, txt ou csv e faça perguntas sobre eles.",
          "**Usar ferramentas.** Com servidores MCP o modelo pode, por exemplo, acessar o sistema de arquivos ou consultar um banco de dados.",
          "**Reaproveitar prompts.** Salve prompts com variáveis na biblioteca.",
          "**Acompanhar o gasto de API.** As estatísticas de uso registram consumo e custo.",
          "**Achar respostas antigas.** Marque conversas como favoritas e pesquise em todos os chats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**As ferramentas não iniciam.** Antes é preciso instalar Python, Node.js e uv. No Windows, o guia pede para marcar “Add Python to PATH”.",
          "**Supor que a versão publicada está atualizada.** A 0.15.4 é anterior ao commit de segurança de 29 de dezembro de 2026.",
          "**gpt-oss com MCP não mostra nada.** Um usuário relatou isso com gpt-oss:20b via Ollama ([issue #356](https://github.com/nanbingxyz/5ire/issues/356), relato de usuário).",
          "**Texto cirílico exibido errado.** Um usuário relatou que a fonte não suporta caracteres cirílicos ([issue #329](https://github.com/nanbingxyz/5ire/issues/329), relato de usuário)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**A política de privacidade diz que os dados ficam no seu dispositivo e cita dois serviços para relatórios anônimos.**"
        ],
        items: [
          "A política diz que chaves de API, históricos de chat, bibliotecas de prompts, favoritos, bases de conhecimento e estatísticas de uso ficam no dispositivo.",
          "Ela cita Axiom e Sentry para relatórios de erros anonimizados e métricas mínimas de funcionamento, e diz que os usuários podem recusar bloqueando essas requisições.",
          "Os backups só rodam quando você os inicia e as configurações são criptografadas antes do envio, segundo a política.",
          "Ao registrar uma conta, e-mail e senha com hash são guardados em servidores na nuvem, segundo a política.",
          "O ramo principal tem um commit de 29 de dezembro de 2026 com o título “Harden desktop rendering against critical security advisories”; a última versão marcada, 0.15.4, é anterior a ele ([commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire x alternativas",
        content: [
          "Estes clientes de chat de desktop também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "5ire",
            "Escolha quando": "Você quer um cliente MCP gratuito com base de conhecimento local",
            "Preço": "Grátis; Apache 2.0 modificada"
          },
          {
            Ferramenta: "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha quando": "Você quer um cliente de chat de desktop com MCP e licença aberta",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Você quer chat com documentos e workspaces integrados",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha quando": "Você quer um cliente que também execute modelos por conta própria",
            "Preço": "Grátis; variante da Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O 5ire é grátis?",
            a: "Sim. O site e o README o descrevem como gratuito, e as doações são opcionais. Provedores na nuvem cobram à parte se você usar sua própria chave de API."
          },
          {
            q: "Qual licença o 5ire usa?",
            a: "Uma versão modificada da Apache 2.0. A Community Edition pode ser usada, modificada e distribuída gratuitamente sob condições, e uma licença comercial é exigida para alguns usos, como distribuir código modificado a clientes corporativos com mais de 10 usuários."
          },
          {
            q: "O 5ire suporta o Ollama?",
            a: "Sim, o site lista o Ollama entre os provedores e commits recentes tratam das chamadas de ferramentas do Ollama."
          },
          {
            q: "A base de conhecimento é local?",
            a: "Segundo o README, o 5ire usa o bge-m3 como modelo de embeddings local e guarda os vetores dos documentos localmente. As respostas do chat ainda vêm do provedor de modelos escolhido."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O 5ire serve a quem quer um cliente de desktop gratuito com ferramentas MCP e base de conhecimento local e aceita termos de licença que restringem alguns usos comerciais.",
          "As ressalvas: a licença não é uma licença de código aberto padrão, e a última versão marcada é de março de 2026, anterior a um commit de reforço de segurança de dezembro de 2026 no ramo principal."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README e arquivos de licença.",
          "[Versões](https://github.com/nanbingxyz/5ire/releases) — Histórico de versões e arquivos.",
          "[Site](https://5ire.app) — Recursos, plataformas e provedores.",
          "[Política de privacidade](https://5ire.app/privacy-policy) — Declarações sobre tratamento de dados.",
          "[Termos](https://5ire.app/terms-of-service) — Termos de uso.",
          "[Guia de instalação](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — Etapas de instalação.",
          "[Commit de 29 de dezembro de 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — commit de reforço de segurança no ramo principal."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Apps de chat e assistentes de IA local, comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-ar.webp",
    title: "مراجعة 5ire: عميل MCP مجاني مع قاعدة معرفة محلية",
    seoTitle: "مراجعة 5ire: عميل MCP مجاني مع قاعدة معرفة محلية",
    intro: "5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب على macOS وWindows وLinux. يتصل بمزودين سحابيين وبـ Ollama، ويشغّل الأدوات عبر خوادم MCP، ويحتفظ بقاعدة معرفة محلية. تغطي هذه المراجعة التثبيت والميزات المحلية والترخيص وبيانات الخصوصية.",
    metaDescription: "مراجعة 5ire: عميل MCP مجاني لسطح المكتب على macOS وWindows وLinux مع قاعدة معرفة محلية bge-m3 لمستنداتك، ومع مزودين سحابيين وOllama.",
    twitterDescription: "مراجعة 5ire: عميل MCP مجاني لسطح المكتب مع قاعدة معرفة محلية لمستنداتك، يعمل مع مزودين سحابيين أو Ollama.",
    audience: "من يريدون عميل دردشة مجانيًا لسطح المكتب يشغّل أدوات MCP ويبحث في مستنداتهم، ويريدون قراءة الترخيص وشروط الخصوصية قبل التثبيت.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "مراجعة 5ire",
      "5ire عميل mcp",
      "مساعد ذكاء اصطناعي لسطح المكتب mcp",
      "5ire ollama",
      "5ire قاعدة معرفة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire عميل MCP مجاني لسطح المكتب يبني، بحسب README، قاعدة معرفة من ملفات Word وExcel وPowerPoint وPDF والنصوص وCSV ويخزّن المتجهات على حاسوبك.** يعمل على macOS وWindows وLinux مع مزودين سحابيين وOllama. وترخيصه Apache 2.0 معدّل بشروط إضافية للاستخدام التجاري.",
    quickAnswerTop: {
      ar: {
        question: "هل يحتفظ 5ire بمحادثاتي على جهازي؟",
        answer: "وفق سياسة الخصوصية، نعم: مفاتيح API وسجلات المحادثات والمطالبات والإشارات المرجعية وقواعد المعرفة وإحصاءات الاستخدام تبقى على الجهاز. أما محتوى الرسائل فيذهب إلى المزود الذي تربطه، وتذكر السياسة Axiom وSentry لتقارير مجهولة للأخطاء والاستخدام مع إمكانية الرفض.",
        bullets: [
          "مجاني؛ Apache 2.0 معدّل بشروط إضافية للاستخدام التجاري.",
          "macOS وWindows وLinux؛ تحتاج الأدوات إلى Python وNode.js وuv.",
          "أحدث إصدار 0.15.4 نُشر في 18 مارس 2026؛ وآخر commit في 29 ديسمبر 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على 5ire",
        anchor: "get-it"
      },
      {
        label: "خطوات تثبيت 5ire",
        anchor: "setup"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-5ire"
      },
      {
        label: "الذكاء الاصطناعي والحدود",
        anchor: "ai-and-limits"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب بشيفرة متاحة، مع قاعدة معرفة محلية ودعم Ollama."
          },
          {
            type: "plain-terms",
            text: "تضيف مزودًا أو Ollama وتبدأ الدردشة، ويمكنك ربط خوادم MCP ليستدعي النموذج أدوات مثل الوصول إلى الملفات. تُحوَّل مستندات قاعدة المعرفة إلى متجهات بنموذج محلي وتُخزَّن على جهازك."
          }
        ],
        items: [
          "الترخيص: Apache 2.0 بشروط إضافية؛ بعض الاستخدامات تتطلب ترخيصًا تجاريًا، مثل خدمة أكثر من 10 مستخدمين بنسخة معدّلة.",
          "المزودون: OpenAI وAzure وAnthropic وGoogle وMistral وDoubao وGrok وDeepSeek وOllama وغيرهم.",
          "قاعدة المعرفة المحلية: تضمينات bge-m3؛ ملفات docx وxlsx وpptx وpdf وtxt وcsv.",
          "سياسة الخصوصية: تبقى البيانات على الجهاز، مع تقارير مجهولة للأخطاء والاستخدام عبر Axiom وSentry.",
          "أحدث إصدار 0.15.4 نُشر في 18 مارس 2026؛ وآخر commit في 29 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق 5ire عمليًا. تستند هذه المراجعة إلى المستودع وقائمة المشكلات والموقع وسياسة الخصوصية."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على 5ire",
        content: [
          "**نزّل 5ire من الموقع أو من صفحة الإصدارات على GitHub.** يتضمن الإصدار 0.15.4 صور أقراص macOS لمعالجات Apple Silicon وIntel ومثبّت Windows وملف AppImage للينكس."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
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
        note: "يتطلب استخدام أدوات MCP تثبيت Python وNode.js وuv أولًا؛ ويشرح دليل التثبيت كل خطوة."
      },
      setup: {
        id: "setup",
        title: "خطوات تثبيت 5ire",
        numberedItems: [
          "نزّل 5ire من [5ire.app](https://5ire.app) أو من [صفحة الإصدارات](https://github.com/nanbingxyz/5ire/releases/latest). ولنظام macOS يعرض الموقع أيضًا Homebrew: `brew tap brewforge/extras` ثم `brew install --cask 5ire`.",
          "لاستخدام الأدوات ثبّت Python وNode.js وuv كما يوضح دليل التثبيت.",
          "أضف مزوّد نماذج: خدمة سحابية بمفتاح API خاص بك، أو Ollama.",
          "أضف خوادم MCP التي تريد أن يستخدمها النموذج.",
          "أضف المستندات إلى قاعدة المعرفة."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "5ire"
        ],
        rows: [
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
            "5ire": "29 ديسمبر 2026"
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
      whatIs: {
        id: "what-is-5ire",
        title: "ما الذي يفعله 5ire",
        content: [
          "**يجمع 5ire بين عميل دردشة متعدد المزودين ودعم أدوات MCP وقاعدة معرفة محلية.** يصفه README بأنه مساعد ذكاء اصطناعي لسطح المكتب متعدد المنصات وعميل MCP.",
          "ومن الميزات الأخرى المذكورة تحليلات الاستخدام لتتبع إنفاق API ومكتبة مطالبات بمتغيرات وإشارات مرجعية للمحادثات وبحث بالكلمات المفتاحية في كل المحادثات.",
          "ويدير المشروع أيضًا دليلًا مجتمعيًا لخوادم MCP باسم MCPSvr ودليلًا للتثبيت بنقرة واحدة للمواقع."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "الذكاء الاصطناعي والحدود",
        content: [
          "**يستطيع 5ire إنجاز جزء من العمل محليًا، لكن معظم نماذج الدردشة تأتي من المزود الذي تربطه.**"
        ],
        columns: [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المشروع": "مزودون سحابيون أو Ollama",
            "الحد": "يُضاف كمزوّد نماذج"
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
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**اسأل مستنداتك.** أضف ملفات docx أو xlsx أو pptx أو pdf أو txt أو csv واطرح أسئلة عنها.",
          "**استخدم الأدوات.** عبر خوادم MCP يمكن للنموذج مثلًا الوصول إلى نظام الملفات أو الاستعلام من قاعدة بيانات.",
          "**أعد استخدام المطالبات.** احفظ مطالبات بمتغيرات في المكتبة.",
          "**راقب إنفاق API.** تتبّع تحليلات الاستخدام الاستهلاك والتكلفة.",
          "**اعثر على إجابات سابقة.** احفظ المحادثات بإشارات مرجعية وابحث في كل الدردشات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الأدوات لا تعمل.** يجب تثبيت Python وNode.js وuv أولًا. وعلى Windows يطلب الدليل تفعيل «Add Python to PATH».",
          "**افتراض أن الإصدار المنشور يضم أحدث الإصلاحات.** الإصدار 0.15.4 أقدم من commit تعزيز الأمان بتاريخ 29 ديسمبر 2026.",
          "**gpt-oss مع MCP لا يعرض شيئًا.** أبلغ أحد المستخدمين بذلك مع gpt-oss:20b عبر Ollama ([المشكلة #356](https://github.com/nanbingxyz/5ire/issues/356)، بلاغ مستخدم).",
          "**عرض خاطئ للنص السيريلي.** أبلغ أحد المستخدمين أن الخط لا يدعم الحروف السيريلية ([المشكلة #329](https://github.com/nanbingxyz/5ire/issues/329)، بلاغ مستخدم)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**تقول سياسة الخصوصية إن البيانات تبقى على جهازك، وتذكر خدمتين للتقارير المجهولة.**"
        ],
        items: [
          "تقول السياسة إن مفاتيح API وسجلات المحادثات ومكتبات المطالبات والإشارات المرجعية وقواعد المعرفة وإحصاءات الاستخدام تُحفظ على الجهاز.",
          "تذكر Axiom وSentry لتقارير أخطاء مجهولة الهوية ومقاييس تشغيل دنيا، وتقول إن للمستخدمين الرفض بحظر هذه الطلبات.",
          "لا تعمل النسخ الاحتياطية إلا عند بدئها، وتُشفَّر الإعدادات قبل الرفع، وفق السياسة.",
          "عند تسجيل حساب يُخزَّن بريد إلكتروني وكلمة مرور مجزّأة على خوادم سحابية، وفق السياسة.",
          "يحتوي الفرع الرئيسي على commit بتاريخ 29 ديسمبر 2026 بعنوان «Harden desktop rendering against critical security advisories»؛ وأحدث إصدار موسوم 0.15.4 أقدم منه ([commit](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire مقابل البدائل",
        content: [
          "عملاء الدردشة التاليون لسطح المكتب موجودون أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل 5ire مجاني؟",
            a: "نعم. يصفه الموقع وREADME بأنه مجاني والتبرع اختياري. ويحاسب المزودون السحابيون بشكل منفصل إذا استخدمت مفتاح API الخاص بك."
          },
          {
            q: "ما الترخيص الذي يستخدمه 5ire؟",
            a: "نسخة معدّلة من Apache 2.0. يمكن استخدام Community Edition وتعديلها وتوزيعها مجانًا بشروط، ويلزم ترخيص تجاري لبعض الاستخدامات، مثل توزيع شيفرة معدّلة على عملاء مؤسسات بأكثر من 10 مستخدمين."
          },
          {
            q: "هل يدعم 5ire نموذج Ollama؟",
            a: "نعم، يدرج الموقع Ollama بين المزودين، وتتناول commits حديثة معالجة استدعاءات الأدوات في Ollama."
          },
          {
            q: "هل قاعدة المعرفة محلية؟",
            a: "وفق README يستخدم 5ire نموذج bge-m3 للتضمين محليًا ويخزّن متجهات المستندات محليًا. وتظل إجابات الدردشة قادمة من مزود النماذج الذي تختاره."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب 5ire من يريدون عميل سطح مكتب مجانيًا مع أدوات MCP وقاعدة معرفة محلية ويقبلون شروط ترخيص تقيّد بعض الاستخدامات التجارية.",
          "التحفظات: الترخيص ليس ترخيصًا مفتوح المصدر قياسيًا، وآخر إصدار موسوم يعود إلى مارس 2026، أي قبل commit لتعزيز الأمان في ديسمبر 2026 على الفرع الرئيسي."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/nanbingxyz/5ire/releases) — سجل الإصدارات والملفات.",
          "[الموقع](https://5ire.app) — الميزات والمنصات والمزودون.",
          "[سياسة الخصوصية](https://5ire.app/privacy-policy) — بيانات معالجة البيانات.",
          "[الشروط](https://5ire.app/terms-of-service) — شروط الاستخدام.",
          "[دليل التثبيت](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — خطوات التثبيت.",
          "[commit بتاريخ 29 ديسمبر 2026](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — commit لتعزيز الأمان على الفرع الرئيسي."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة تطبيقات الدردشة والمساعدين بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/5ire-review-hero-ko.webp",
    title: "5ire 리뷰: 로컬 지식 베이스를 갖춘 무료 MCP 클라이언트",
    seoTitle: "5ire 리뷰: 로컬 지식 베이스를 갖춘 무료 MCP 클라이언트",
    intro: "5ire는 macOS, Windows, Linux용 무료 데스크톱 AI 어시스턴트이자 MCP 클라이언트입니다. 클라우드 제공업체와 Ollama에 연결하고, MCP 서버로 도구를 실행하며, 로컬 지식 베이스를 갖추고 있습니다. 이 리뷰는 설치, 로컬 기능, 라이선스, 개인정보 관련 설명을 다룹니다.",
    metaDescription: "5ire는 macOS, Windows, Linux용 무료 데스크톱 MCP 클라이언트입니다. 문서를 위한 bge-m3 로컬 지식 베이스를 갖추고 클라우드 제공업체와 Ollama를 지원합니다.",
    twitterDescription: "5ire 리뷰: 문서를 로컬 지식 베이스로 만드는 무료 데스크톱 MCP 클라이언트. 클라우드 제공업체나 Ollama와 함께 씁니다.",
    audience: "MCP 도구를 실행하고 자신의 문서를 검색할 수 있는 무료 데스크톱 채팅 클라이언트를 원하며, 설치 전에 라이선스와 개인정보 조건을 확인하고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "5ire review",
    targetKeywords: [
      "5ire 리뷰",
      "5ire mcp 클라이언트",
      "데스크톱 ai 어시스턴트 mcp",
      "5ire ollama",
      "5ire 지식 베이스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**5ire는 무료 데스크톱 MCP 클라이언트로, README에 따르면 Word, Excel, PowerPoint, PDF, 텍스트, CSV 파일로 지식 베이스를 만들고 벡터를 내 컴퓨터에 저장합니다.** macOS, Windows, Linux에서 클라우드 제공업체나 Ollama와 함께 씁니다. 라이선스는 상업적 사용에 추가 조건이 붙은 수정 Apache 2.0입니다.",
    quickAnswerTop: {
      ko: {
        question: "5ire는 채팅을 내 컴퓨터에 보관하나요?",
        answer: "개인정보 처리방침에 따르면 그렇습니다. API 키, 채팅 기록, 프롬프트, 북마크, 지식 베이스, 사용 통계는 기기에 남습니다. 다만 메시지 내용은 연결한 제공업체로 전송되며, 방침은 익명 오류·사용 보고에 Axiom과 Sentry를 쓰고 거부할 수 있다고 밝힙니다.",
        bullets: [
          "무료이며 상업적 사용에 추가 조건이 있는 수정 Apache 2.0.",
          "macOS, Windows, Linux. 도구에는 Python, Node.js, uv가 필요합니다.",
          "최신 릴리스는 0.15.4(2026년 3월 18일 공개)이며 마지막 커밋은 2026년 12월 29일입니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "5ire 받기",
        anchor: "get-it"
      },
      {
        label: "5ire 설치 방법",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-5ire"
      },
      {
        label: "AI와 한계",
        anchor: "ai-and-limits"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "5ire는 소스가 공개된 무료 데스크톱 AI 어시스턴트 겸 MCP 클라이언트로, 로컬 지식 베이스와 Ollama를 지원합니다."
          },
          {
            type: "plain-terms",
            text: "제공업체나 Ollama를 추가해 채팅하고, 원하면 MCP 서버를 연결해 모델이 파일 접근 같은 도구를 호출하게 할 수 있습니다. 지식 베이스에 넣은 문서는 로컬 모델로 임베딩되어 내 컴퓨터에 저장됩니다."
          }
        ],
        items: [
          "라이선스: 추가 조건이 있는 Apache 2.0. 수정본으로 10명을 넘는 사용자를 지원하는 등 일부 용도에는 상용 라이선스가 필요합니다.",
          "제공업체: OpenAI, Azure, Anthropic, Google, Mistral, Doubao, Grok, DeepSeek, Ollama 등.",
          "로컬 지식 베이스: bge-m3 임베딩, docx, xlsx, pptx, pdf, txt, csv 파일.",
          "개인정보 처리방침: 데이터는 기기에 남으며 익명 오류·사용 보고는 Axiom과 Sentry를 통해 전송됩니다.",
          "최신 릴리스는 0.15.4(2026년 3월 18일 공개)이며 마지막 커밋은 2026년 12월 29일입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 5ire를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 이슈 목록, 웹사이트, 개인정보 처리방침을 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "5ire 받기",
        content: [
          "**5ire는 웹사이트나 GitHub 릴리스 페이지에서 내려받을 수 있습니다.** 0.15.4 릴리스에는 Apple Silicon과 Intel용 macOS 디스크 이미지, Windows 설치 프로그램, Linux AppImage가 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "MCP 도구를 쓰려면 먼저 Python, Node.js, uv를 설치해야 하며 설치 안내에 단계가 나와 있습니다."
      },
      setup: {
        id: "setup",
        title: "5ire 설치 방법",
        numberedItems: [
          "[5ire.app](https://5ire.app)이나 [릴리스 페이지](https://github.com/nanbingxyz/5ire/releases/latest)에서 내려받습니다. macOS는 Homebrew도 안내합니다. `brew tap brewforge/extras` 후 `brew install --cask 5ire`입니다.",
          "도구를 쓰려면 설치 안내대로 Python, Node.js, uv를 설치합니다.",
          "모델 제공업체를 추가합니다. 본인 API 키를 쓰는 클라우드 서비스나 Ollama입니다.",
          "모델이 사용할 MCP 서버를 추가합니다.",
          "지식 베이스에 문서를 추가합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "5ire"
        ],
        rows: [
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
            "5ire": "2026년 12월 29일"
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
      whatIs: {
        id: "what-is-5ire",
        title: "5ire가 하는 일",
        content: [
          "**5ire는 여러 제공업체를 지원하는 채팅 클라이언트에 MCP 도구와 로컬 지식 베이스를 결합했습니다.** README는 이를 크로스 플랫폼 데스크톱 AI 어시스턴트 겸 MCP 클라이언트라고 설명합니다.",
          "그 밖의 기능으로 API 지출을 추적하는 사용 분석, 변수를 지원하는 프롬프트 라이브러리, 대화 북마크, 모든 채팅에 대한 키워드 검색이 소개됩니다.",
          "프로젝트는 MCP 서버 커뮤니티 디렉터리 MCPSvr와 웹사이트용 원클릭 서버 설치 안내도 운영합니다."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI와 한계",
        content: [
          "**5ire는 일부 작업을 로컬에서 처리할 수 있지만 대부분의 채팅 모델은 연결한 제공업체에서 옵니다.**"
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "채팅 모델",
            "프로젝트 설명": "클라우드 제공업체 또는 Ollama",
            "한계": "모델 제공업체로 추가"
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
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**문서에 질문하기.** docx, xlsx, pptx, pdf, txt, csv 파일을 추가하고 질문합니다.",
          "**도구 사용.** MCP 서버를 통해 예를 들어 파일 시스템에 접근하거나 데이터베이스를 조회할 수 있습니다.",
          "**프롬프트 재사용.** 변수가 있는 프롬프트를 라이브러리에 저장합니다.",
          "**API 비용 확인.** 사용 분석에서 사용량과 비용을 추적합니다.",
          "**이전 답변 찾기.** 대화를 북마크하고 모든 채팅을 검색합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**도구가 실행되지 않음.** Python, Node.js, uv를 먼저 설치해야 합니다. Windows에서는 \"Add Python to PATH\"를 선택하라고 안내합니다.",
          "**릴리스에 최신 수정이 있다고 여기기.** 0.15.4는 2026년 12월 29일 보안 강화 커밋보다 앞선 버전입니다.",
          "**gpt-oss와 MCP에서 아무것도 표시되지 않음.** Ollama의 gpt-oss:20b에서 발생했다는 사용자 보고가 있습니다([이슈 #356](https://github.com/nanbingxyz/5ire/issues/356), 사용자 보고).",
          "**키릴 문자가 잘못 표시됨.** 글꼴이 키릴 문자를 지원하지 않는다는 사용자 보고가 있습니다([이슈 #329](https://github.com/nanbingxyz/5ire/issues/329), 사용자 보고)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**개인정보 처리방침은 데이터가 기기에 남는다고 밝히고 익명 보고용 서비스 두 곳을 언급합니다.**"
        ],
        items: [
          "방침에 따르면 API 키, 채팅 기록, 프롬프트 라이브러리, 북마크, 지식 베이스, 사용 통계는 기기에 보관됩니다.",
          "익명화된 오류 보고와 최소한의 운영 지표에 Axiom과 Sentry를 쓰며, 해당 요청을 차단해 거부할 수 있다고 밝힙니다.",
          "방침에 따르면 백업은 사용자가 시작할 때만 실행되고 설정은 업로드 전에 암호화됩니다.",
          "방침에 따르면 계정을 등록하면 이메일 주소와 해시된 비밀번호가 클라우드 서버에 저장됩니다.",
          "메인 브랜치에는 2026년 12월 29일자 \"Harden desktop rendering against critical security advisories\" 커밋이 있습니다. 태그가 붙은 최신 릴리스 0.15.4는 이보다 앞선 버전입니다([커밋](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "5ire와 대안 비교",
        content: [
          "다음 데스크톱 채팅 클라이언트도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "5ire는 무료인가요?",
            a: "네. 웹사이트와 README는 무료라고 밝히며 후원은 선택입니다. 본인 API 키를 쓰면 클라우드 제공업체가 별도로 청구합니다."
          },
          {
            q: "5ire의 라이선스는 무엇인가요?",
            a: "수정된 Apache 2.0입니다. Community Edition은 조건에 따라 무료로 사용·수정·배포할 수 있고, 10명을 넘는 기업 고객에게 수정 코드를 배포하는 경우처럼 일부 용도에는 상용 라이선스가 필요합니다."
          },
          {
            q: "5ire는 Ollama를 지원하나요?",
            a: "네."
          },
          {
            q: "지식 베이스는 로컬인가요?",
            a: "README에 따르면 5ire는 bge-m3를 로컬 임베딩 모델로 쓰고 문서 벡터를 로컬에 저장합니다. 채팅 답변은 선택한 모델 제공업체에서 옵니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "5ire는 MCP 도구와 로컬 지식 베이스를 갖춘 무료 데스크톱 클라이언트를 원하고, 일부 상업적 사용을 제한하는 라이선스 조건을 받아들일 수 있는 사용자에게 맞습니다.",
          "유의할 점은 표준 오픈소스 라이선스가 아니며, 태그가 붙은 최신 릴리스가 2026년 3월로 메인 브랜치의 2026년 12월 보안 강화 커밋보다 앞선다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/nanbingxyz/5ire) — README와 라이선스 파일.",
          "[릴리스](https://github.com/nanbingxyz/5ire/releases) — 릴리스 기록과 배포 파일.",
          "[웹사이트](https://5ire.app) — 기능, 플랫폼, 제공업체.",
          "[개인정보 처리방침](https://5ire.app/privacy-policy) — 데이터 처리 관련 설명.",
          "[이용약관](https://5ire.app/terms-of-service) — 이용약관.",
          "[설치 안내](https://github.com/nanbingxyz/5ire/blob/main/INSTALLATION.md) — 설치 단계.",
          "[2026년 12월 29일 커밋](https://github.com/nanbingxyz/5ire/commit/c125eff50e009e3e4eef0c41e6c2d38c5b5c83f3) — 메인 브랜치의 보안 강화 커밋."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 채팅·어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱과 어시스턴트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
