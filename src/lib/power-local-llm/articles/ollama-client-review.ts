// Ollama Client Review (slug: ollama-client-review). Facts read 2026-12-25: ollamaclient.in (home, privacy policy; robots.txt allows all), github.com/Shishir435/ollama-client (README, releases, commits). Not hands-on tested. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://www.ollamaclient.in/",
    "nugget": {
      "angle": "the olc helper replaces setting OLLAMA_ORIGINS by hand",
      "fact": "The README says the optional olc command-line helper starts or reuses Ollama with extension access already configured, so you skip setting OLLAMA_ORIGINS by hand. olc needs Node.js 22.12 or newer and is installed with a curl or PowerShell one-liner.",
      "sourceUrl": "https://github.com/Shishir435/ollama-client",
      "readDate": "2026-12-25"
    },
    "title": "Ollama Client Review: Skip OLLAMA_ORIGINS With the olc Helper",
    "seoTitle": "Ollama Client: Skip OLLAMA_ORIGINS With the olc Helper",
    "intro": "[Ollama Client](https://www.ollamaclient.in) is a free, MIT-licensed browser extension that chats with local models from Ollama, LM Studio or llama.cpp inside Chrome, Edge, Brave or Firefox. Its README offers a command-line helper, olc, so you can skip setting the OLLAMA_ORIGINS variable by hand. This review rests on the website, the privacy policy, the repository and the releases, read on 25 December 2026; PromptQuorum has not installed or tested the extension.",
    "metaDescription": "Ollama Client is a free MIT browser extension for Ollama, LM Studio and llama.cpp. The olc helper skips OLLAMA_ORIGINS; privacy and limits checked.",
    "twitterDescription": "Ollama Client review: a free browser extension for local models. The olc helper skips OLLAMA_ORIGINS. Sources read, not tested.",
    "audience": "Ollama and LM Studio users who want a browser-based chat and need to know the setup steps, what stays on the machine and what the extension can read.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client is a free, open-source browser extension that chats with local models from Ollama, LM Studio or llama.cpp.** **Its README offers a command-line helper, olc, so you can skip setting OLLAMA_ORIGINS by hand.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Ollama Client work with local models only?",
        "answer": "No. Ollama, LM Studio and llama.cpp are built in, and you can add vLLM, LocalAI, KoboldCPP, any OpenAI-compatible server or Anthropic as custom providers. If you point it at a remote endpoint, the privacy policy says your prompts go there.",
        "bullets": [
          "MIT licence; the site lists no price and says no mandatory cloud APIs.",
          "Latest release read: 0.15.5, published on 22 December 2026.",
          "Needs Chrome, Edge or Brave 116 or newer, or Firefox 114 or newer."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Ollama Client",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Ollama Client Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Ollama Client is a browser extension that gives local model servers a chat interface in a browser tab or side panel."
          },
          {
            "type": "plain-terms",
            "text": "You install it from a browser store, point it at your local server and chat, optionally with files or the open page as context."
          }
        ],
        "items": [
          "Built-in backends: Ollama, LM Studio and llama.cpp (llama-server); custom providers include vLLM, LocalAI, KoboldCPP and Anthropic.",
          "Setup: the optional olc helper replaces setting OLLAMA_ORIGINS by hand and needs Node.js 22.12 or newer.",
          "Privacy: the policy says no first-party analytics, ad trackers or telemetry; local providers keep everything on your machine.",
          "Limits: videos without accessible captions cannot be transcribed yet, per the README."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Ollama Client",
        "content": "**Plan the Ollama setup, the pipe-to-shell helper and the endpoint you point the extension at before you start.**",
        "items": [
          "olc helper: the [README](https://github.com/Shishir435/ollama-client) says olc starts or reuses Ollama with extension access already configured, so you skip setting OLLAMA_ORIGINS by hand; it needs Node.js 22.12 or newer.",
          "Pipe to shell: the olc install line downloads a script and runs it (curl for macOS and Linux, PowerShell for Windows); the README recommends a verified install for pinned releases, so read the script first.",
          "Remote endpoints: the [privacy policy](https://www.ollamaclient.in/legal/privacy-policy/) says that if you point the extension at a remote endpoint, your prompt data is sent there; a remote search provider sees your queries.",
          "Local-only mode: the README says the workspace \"Local inference only\" mode rejects cloud-tagged models, but a local proxy can still forward requests, so use a trusted model server.",
          "Server exposure: do not expose a model server to the internet without authentication, the README warns; the olc --lan option opens Ollama to your trusted network."
        ],
        "note": "Read on 25 December 2026. A 0.16.0 release candidate was listed as a pre-release the same day; the stable release read here is 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Ollama Client",
        "content": [
          "**Install the extension from the Chrome Web Store (Chrome, Edge, Brave) or from Firefox Add-ons, then connect it to a local server.** The README names default endpoints: Ollama at localhost port 11434, LM Studio at port 1234 and llama.cpp at port 8000."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://www.ollamaclient.in)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Shishir435/ollama-client)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "The Download link opens the Chrome Web Store listing; the README also lists a Firefox Add-ons page. The privacy policy names no company or country. Hardware needs depend on the model you run."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Ollama Client"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Ollama Client": "0.15.5"
          },
          {
            "Attribute": "Last updated",
            "Ollama Client": "22 December 2026 (release 0.15.5)"
          },
          {
            "Attribute": "Licence",
            "Ollama Client": "MIT"
          },
          {
            "Attribute": "Platforms",
            "Ollama Client": "Chrome, Edge, Brave and Firefox"
          },
          {
            "Attribute": "Price",
            "Ollama Client": "Free; no price listed on the site"
          },
          {
            "Attribute": "Maker",
            "Ollama Client": "Not named (GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Ollama Client Does",
        "content": [
          "**Ollama Client is a browser extension that adds a chat interface for local model servers.** The website lists multiple provider profiles, multi-chat sessions with branch navigation stored in a local SQLite database, and prompt templates for summarising, translating and coding help.",
          "It can also upload files for retrieval (PDF, TXT, MD and DOCX), extract page content with GitHub and YouTube helpers, read text aloud, and search the web through SearXNG, Brave Search or Tavily for models that support tools."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Ollama Client is built for local servers but accepts remote endpoints too.**"
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Built-in backends",
            "What the project says": "Ollama, LM Studio, llama.cpp (llama-server)"
          },
          {
            "Item": "Custom providers",
            "What the project says": "vLLM, LocalAI, KoboldCPP, OpenAI-compatible servers, Anthropic"
          },
          {
            "Item": "Files and RAG",
            "What the project says": "PDF, TXT, MD, DOCX"
          },
          {
            "Item": "Web search (optional)",
            "What the project says": "SearXNG, Brave Search, Tavily"
          },
          {
            "Item": "Chat storage",
            "What the project says": "Local (chat history, files and embeddings stored locally)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy says the extension runs no first-party analytics, ad trackers or telemetry, and the README says local providers keep everything on your machine.** Prompts go to whichever endpoint you configure; page content and images are included in requests when you use those features. We did not inspect network traffic."
        ],
        "items": [
          "The policy lists chat prompts and responses, session metadata, optional uploads and page content, and a local diagnostic buffer as data held on the device; support bundles are created locally and never uploaded automatically.",
          "The page-reading and tab features need browser permissions; the README says video notes require page access and Firefox tab groups need an optional permission.",
          "The privacy policy gives two dates, an effective date in February 2026 and a last-updated date in December 2026, and does not explain the difference."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client vs. Alternatives",
        "content": [
          "These browser AI tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Ollama Client",
            "Pick it when": "You want a full chat client with branches, files and RAG in a browser extension",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Page Assist](/local-llms/page-assist-review)",
            "Pick it when": "You want a browser sidebar for Chrome and Firefox that chats about the open page",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[PageGrok](/power-local-llm/pagegrok-review)",
            "Pick it when": "You mainly want to summarise the page you are on in a side panel",
            "Price": "Freemium"
          },
          {
            "Tool": "[BrowserOS](/power-local-llm/browseros-review)",
            "Pick it when": "You want a whole Chromium browser with AI built in",
            "Price": "Free; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Ollama Client free?",
            "a": "The extension is open source under the MIT licence and the site lists no price. Cloud providers or search services you add may bill you separately."
          },
          {
            "q": "Does it work in Firefox?",
            "a": "Yes, per the README, which lists Firefox 114 or newer; Firefox tab groups need an optional permission, while Chrome supports them directly."
          },
          {
            "q": "Does it send my chats to the cloud?",
            "a": "The policy says no mandatory cloud APIs and no first-party telemetry; prompts go only to the endpoint you configure, so a local server keeps them on your machine. We did not check this with network tests."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Ollama Client suits Ollama, LM Studio and llama.cpp users who want a full chat client with files and branches inside the browser.",
          "Before you rely on it, read the olc script before running it, keep the endpoint local if privacy matters, and note that PromptQuorum did not test the extension."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama Client website](https://www.ollamaclient.in) — features, providers, privacy claims",
          "[Privacy policy](https://www.ollamaclient.in/legal/privacy-policy/) — data held, telemetry, remote endpoints",
          "[GitHub repository](https://github.com/Shishir435/ollama-client) — README: install, olc, limits, licence",
          "[GitHub releases](https://github.com/Shishir435/ollama-client/releases) — release 0.15.5 of 22 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Page Assist](/local-llms/page-assist-review) — browser sidebar for local models in Chrome and Firefox.",
          "[PageGrok](/power-local-llm/pagegrok-review) — page summaries in a side panel.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client Test: OLLAMA_ORIGINS mit dem olc-Helfer überspringen",
    "seoTitle": "Ollama Client: OLLAMA_ORIGINS mit dem olc-Helfer umgehen",
    "intro": "[Ollama Client](https://www.ollamaclient.in) ist eine kostenlose Browser-Erweiterung unter MIT-Lizenz, die in Chrome, Edge, Brave oder Firefox mit lokalen Modellen von Ollama, LM Studio oder llama.cpp chattet. Laut README gibt es einen Kommandozeilen-Helfer namens olc, mit dem Sie die Variable OLLAMA_ORIGINS nicht von Hand setzen müssen. Dieser Test stützt sich auf Website, Datenschutzerklärung, Repository und Releases (gelesen am 25. Dezember 2026); PromptQuorum hat die Erweiterung weder installiert noch getestet.",
    "metaDescription": "Ollama Client ist eine kostenlose MIT-Browser-Erweiterung für Ollama, LM Studio und llama.cpp. Der olc-Helfer spart OLLAMA_ORIGINS; Datenschutz geprüft.",
    "twitterDescription": "Ollama Client: kostenlose Browser-Erweiterung für lokale Modelle. Der olc-Helfer spart OLLAMA_ORIGINS. Quellen gelesen, nicht getestet.",
    "audience": "Nutzer von Ollama und LM Studio, die einen Chat im Browser wollen und wissen müssen, welche Einrichtungsschritte nötig sind, was auf dem Rechner bleibt und was die Erweiterung lesen kann.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client ist eine kostenlose Open-Source-Browser-Erweiterung, die mit lokalen Modellen von Ollama, LM Studio oder llama.cpp chattet.** **Laut README gibt es den Kommandozeilen-Helfer olc, mit dem Sie OLLAMA_ORIGINS nicht von Hand setzen müssen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Ollama Client nur mit lokalen Modellen?",
        "answer": "Nein. Ollama, LM Studio und llama.cpp sind eingebaut, und Sie können vLLM, LocalAI, KoboldCPP, jeden OpenAI-kompatiblen Server oder Anthropic als eigene Anbieter hinzufügen. Zeigen Sie auf einen entfernten Endpunkt, gehen Ihre Prompts laut Datenschutzerklärung dorthin.",
        "bullets": [
          "MIT-Lizenz; die Website nennt keinen Preis und keine zwingenden Cloud-APIs.",
          "Zuletzt gelesenes Release: 0.15.5, veröffentlicht am 22. Dezember 2026.",
          "Benötigt Chrome, Edge oder Brave ab Version 116 oder Firefox ab Version 114."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Ollama Client installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollama Client bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Ollama Client macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Ollama Client ist eine Browser-Erweiterung, die lokalen Modellservern eine Chat-Oberfläche in einem Browser-Tab oder Seitenpanel gibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie aus dem Browser-Store, verweisen sie auf Ihren lokalen Server und chatten, auf Wunsch mit Dateien oder der geöffneten Seite als Kontext."
          }
        ],
        "items": [
          "Eingebaute Backends: Ollama, LM Studio und llama.cpp (llama-server); eigene Anbieter sind u. a. vLLM, LocalAI, KoboldCPP und Anthropic.",
          "Einrichtung: Der optionale olc-Helfer ersetzt das manuelle Setzen von OLLAMA_ORIGINS und braucht Node.js 22.12 oder neuer.",
          "Datenschutz: Laut Richtlinie keine eigene Analyse, keine Werbe-Tracker und keine Telemetrie; lokale Anbieter behalten alles auf Ihrem Rechner.",
          "Grenzen: Videos ohne zugängliche Untertitel lassen sich laut README noch nicht transkribieren."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Ollama Client installieren",
        "content": "**Planen Sie vor dem Start die Ollama-Einrichtung, den Pipe-to-Shell-Helfer und den Endpunkt, auf den die Erweiterung zeigt.**",
        "items": [
          "olc-Helfer: Laut [README](https://github.com/Shishir435/ollama-client) startet olc Ollama oder verwendet es weiter, mit bereits konfiguriertem Zugriff für die Erweiterung, sodass Sie OLLAMA_ORIGINS nicht von Hand setzen; es braucht Node.js 22.12 oder neuer.",
          "Pipe in die Shell: Die olc-Installationszeile lädt ein Skript herunter und führt es aus (curl für macOS und Linux, PowerShell für Windows); das README empfiehlt für feste Versionen eine verifizierte Installation, lesen Sie das Skript also vorher.",
          "Entfernte Endpunkte: Laut [Datenschutzerklärung](https://www.ollamaclient.in/legal/privacy-policy/) werden Ihre Prompt-Daten an einen entfernten Endpunkt gesendet, auf den Sie die Erweiterung richten; ein entfernter Suchanbieter sieht Ihre Suchanfragen.",
          "Nur-lokal-Modus: Laut README lehnt der Arbeitsbereichsmodus „Local inference only“ als Cloud markierte Modelle ab, doch ein lokaler Proxy kann Anfragen weiterleiten; nutzen Sie einen vertrauenswürdigen Modellserver.",
          "Server-Freigabe: Setzen Sie einen Modellserver nicht ohne Authentifizierung dem Internet aus, warnt das README; die Option olc --lan öffnet Ollama für Ihr vertrauenswürdiges Netzwerk."
        ],
        "note": "Gelesen am 25. Dezember 2026. Am selben Tag war ein Release Candidate 0.16.0 als Vorabversion gelistet; die hier gelesene stabile Version ist 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "Ollama Client bekommen",
        "content": [
          "**Installieren Sie die Erweiterung aus dem Chrome Web Store (Chrome, Edge, Brave) oder aus Firefox Add-ons und verbinden Sie sie dann mit einem lokalen Server.** Das README nennt Standard-Endpunkte: Ollama auf localhost Port 11434, LM Studio auf Port 1234 und llama.cpp auf Port 8000."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://www.ollamaclient.in)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Shishir435/ollama-client)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "Der Download-Link öffnet den Eintrag im Chrome Web Store; das README nennt zusätzlich eine Seite bei Firefox Add-ons. Die Datenschutzerklärung nennt weder ein Unternehmen noch ein Land. Die Hardware-Anforderungen hängen vom gewählten Modell ab."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Ollama Client"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Ollama Client": "0.15.5"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Ollama Client": "22. Dezember 2026 (Release 0.15.5)"
          },
          {
            "Merkmal": "Lizenz",
            "Ollama Client": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "Ollama Client": "Chrome, Edge, Brave und Firefox"
          },
          {
            "Merkmal": "Preis",
            "Ollama Client": "Kostenlos; die Website nennt keinen Preis"
          },
          {
            "Merkmal": "Entwickler",
            "Ollama Client": "Nicht genannt (GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Ollama Client macht",
        "content": [
          "**Ollama Client ist eine Browser-Erweiterung, die lokalen Modellservern eine Chat-Oberfläche hinzufügt.** Die Website nennt mehrere Anbieterprofile, Mehrfach-Chats mit Verzweigungs-Navigation in einer lokalen SQLite-Datenbank sowie Prompt-Vorlagen zum Zusammenfassen, Übersetzen und für Code-Hilfe.",
          "Es kann außerdem Dateien für die Wissensabfrage hochladen (PDF, TXT, MD und DOCX), Seiteninhalte mit GitHub- und YouTube-Helfern extrahieren, Text vorlesen und für werkzeugfähige Modelle das Web über SearXNG, Brave Search oder Tavily durchsuchen."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Ollama Client ist für lokale Server gebaut, akzeptiert aber auch entfernte Endpunkte.**"
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Eingebaute Backends",
            "Laut Projekt": "Ollama, LM Studio, llama.cpp (llama-server)"
          },
          {
            "Angebot": "Eigene Anbieter",
            "Laut Projekt": "vLLM, LocalAI, KoboldCPP, OpenAI-kompatible Server, Anthropic"
          },
          {
            "Angebot": "Dateien und RAG",
            "Laut Projekt": "PDF, TXT, MD, DOCX"
          },
          {
            "Angebot": "Websuche (optional)",
            "Laut Projekt": "SearXNG, Brave Search, Tavily"
          },
          {
            "Angebot": "Chat-Speicherung",
            "Laut Projekt": "Lokal (Verlauf, Dateien und Embeddings lokal gespeichert)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung betreibt die Erweiterung keine eigene Analyse, keine Werbe-Tracker und keine Telemetrie, und laut README behalten lokale Anbieter alles auf Ihrem Rechner.** Prompts gehen an den von Ihnen konfigurierten Endpunkt; Seiteninhalte und Bilder werden bei Nutzung dieser Funktionen in die Anfragen aufgenommen. Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Die Richtlinie führt Chat-Prompts und -Antworten, Sitzungsmetadaten, optionale Uploads und Seiteninhalte sowie einen lokalen Diagnosepuffer als auf dem Gerät gehaltene Daten auf; Support-Pakete werden lokal erstellt und nie automatisch hochgeladen.",
          "Die Seiten- und Tab-Funktionen benötigen Browser-Berechtigungen; laut README erfordern Videonotizen Seitenzugriff und Firefox-Tabgruppen eine optionale Berechtigung.",
          "Die Datenschutzerklärung nennt zwei Daten, ein Inkrafttreten im Februar 2026 und eine letzte Aktualisierung im Dezember 2026, und erklärt den Unterschied nicht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client im Vergleich mit Alternativen",
        "content": [
          "Diese KI-Werkzeuge für den Browser stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Ollama Client",
            "Wählen, wenn": "Sie einen vollwertigen Chat-Client mit Verzweigungen, Dateien und RAG als Browser-Erweiterung wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Page Assist](/de/local-llms/page-assist-review)",
            "Wählen, wenn": "Sie eine Browser-Seitenleiste für Chrome und Firefox wollen, die über die geöffnete Seite chattet",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[PageGrok](/de/power-local-llm/pagegrok-review)",
            "Wählen, wenn": "Sie vor allem die aktuelle Seite in einem Seitenpanel zusammenfassen wollen",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[BrowserOS](/de/power-local-llm/browseros-review)",
            "Wählen, wenn": "Sie einen kompletten Chromium-Browser mit eingebauter KI wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Ollama Client kostenlos?",
            "a": "Die Erweiterung ist quelloffen unter MIT-Lizenz, und die Website nennt keinen Preis. Cloud-Anbieter oder Suchdienste, die Sie hinzufügen, können separat berechnen."
          },
          {
            "q": "Funktioniert es in Firefox?",
            "a": "Ja, laut README ab Firefox 114; Firefox-Tabgruppen brauchen eine optionale Berechtigung, Chrome unterstützt sie direkt."
          },
          {
            "q": "Sendet es meine Chats in die Cloud?",
            "a": "Laut Richtlinie gibt es keine zwingenden Cloud-APIs und keine eigene Telemetrie; Prompts gehen nur an den konfigurierten Endpunkt, ein lokaler Server hält sie also auf Ihrem Rechner. Mit Netzwerktests haben wir das nicht geprüft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Ollama Client passt zu Nutzern von Ollama, LM Studio und llama.cpp, die einen vollwertigen Chat-Client mit Dateien und Verzweigungen im Browser wollen.",
          "Lesen Sie vor dem Einsatz das olc-Skript vor der Ausführung, halten Sie den Endpunkt lokal, wenn Datenschutz zählt, und beachten Sie, dass PromptQuorum die Erweiterung nicht getestet hat."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Ollama Client](https://www.ollamaclient.in) — Funktionen, Anbieter, Datenschutzaussagen",
          "[Datenschutzerklärung](https://www.ollamaclient.in/legal/privacy-policy/) — gespeicherte Daten, Telemetrie, entfernte Endpunkte",
          "[GitHub-Repository](https://github.com/Shishir435/ollama-client) — README: Installation, olc, Grenzen, Lizenz",
          "[GitHub-Releases](https://github.com/Shishir435/ollama-client/releases) — Release 0.15.5 vom 22. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Page Assist](/de/local-llms/page-assist-review) — Browser-Seitenleiste für lokale Modelle in Chrome und Firefox.",
          "[PageGrok](/de/power-local-llm/pagegrok-review) — Seitenzusammenfassungen in einem Seitenpanel.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client: evita OLLAMA_ORIGINS con el ayudante olc",
    "seoTitle": "Ollama Client: el ayudante olc evita OLLAMA_ORIGINS",
    "intro": "[Ollama Client](https://www.ollamaclient.in) es una extensión de navegador gratuita con licencia MIT que chatea con modelos locales de Ollama, LM Studio o llama.cpp dentro de Chrome, Edge, Brave o Firefox. Su README ofrece un ayudante de línea de comandos, olc, para no tener que configurar a mano la variable OLLAMA_ORIGINS. Esta reseña se basa en el sitio web, la política de privacidad, el repositorio y las versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la extensión.",
    "metaDescription": "Ollama Client es una extensión MIT gratuita para Ollama, LM Studio y llama.cpp. El ayudante olc evita OLLAMA_ORIGINS; privacidad y límites revisados.",
    "twitterDescription": "Ollama Client: extensión de navegador gratuita para modelos locales. El ayudante olc evita OLLAMA_ORIGINS. Fuentes leídas, sin pruebas.",
    "audience": "Usuarios de Ollama y LM Studio que quieren un chat en el navegador y necesitan saber los pasos de configuración, qué se queda en el equipo y qué puede leer la extensión.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client es una extensión de navegador gratuita y de código abierto que chatea con modelos locales de Ollama, LM Studio o llama.cpp.** **Su README ofrece el ayudante de línea de comandos olc, para no configurar OLLAMA_ORIGINS a mano.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Ollama Client funciona solo con modelos locales?",
        "answer": "No. Ollama, LM Studio y llama.cpp vienen integrados, y puedes añadir vLLM, LocalAI, KoboldCPP, cualquier servidor compatible con OpenAI o Anthropic como proveedores personalizados. Si apuntas a un endpoint remoto, la política de privacidad dice que tus prompts van allí.",
        "bullets": [
          "Licencia MIT; el sitio no indica precio y dice que no hay API en la nube obligatorias.",
          "Última versión leída: 0.15.5, publicada el 22 de diciembre de 2026.",
          "Requiere Chrome, Edge o Brave 116 o superior, o Firefox 114 o superior."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Ollama Client",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Ollama Client",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Ollama Client es una extensión de navegador que da a los servidores de modelos locales una interfaz de chat en una pestaña o panel lateral."
          },
          {
            "type": "plain-terms",
            "text": "La instalas desde la tienda del navegador, la apuntas a tu servidor local y chateas, si quieres con archivos o la página abierta como contexto."
          }
        ],
        "items": [
          "Motores integrados: Ollama, LM Studio y llama.cpp (llama-server); proveedores personalizados como vLLM, LocalAI, KoboldCPP y Anthropic.",
          "Configuración: el ayudante opcional olc sustituye configurar OLLAMA_ORIGINS a mano y requiere Node.js 22.12 o superior.",
          "Privacidad: la política dice que no hay analíticas propias, rastreadores publicitarios ni telemetría; los proveedores locales lo mantienen todo en tu equipo.",
          "Límites: los vídeos sin subtítulos accesibles aún no se pueden transcribir, según el README."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Ollama Client",
        "content": "**Antes de empezar, planifica la configuración de Ollama, el ayudante que se ejecuta por tubería al shell y el endpoint al que apunta la extensión.**",
        "items": [
          "Ayudante olc: según el [README](https://github.com/Shishir435/ollama-client), olc inicia o reutiliza Ollama con el acceso de la extensión ya configurado, así que no hay que configurar OLLAMA_ORIGINS a mano; requiere Node.js 22.12 o superior.",
          "Tubería al shell: la línea de instalación de olc descarga un script y lo ejecuta (curl para macOS y Linux, PowerShell para Windows); el README recomienda una instalación verificada para versiones fijas, así que lee antes el script.",
          "Endpoints remotos: según la [política de privacidad](https://www.ollamaclient.in/legal/privacy-policy/), si apuntas la extensión a un endpoint remoto, tus datos de prompt se envían allí; un proveedor de búsqueda remoto ve tus consultas.",
          "Modo solo local: según el README, el modo de espacio de trabajo «Local inference only» rechaza los modelos marcados como nube, pero un proxy local aún puede reenviar solicitudes; usa un servidor de modelos de confianza.",
          "Exposición del servidor: el README advierte de no exponer un servidor de modelos a internet sin autenticación; la opción olc --lan abre Ollama a tu red de confianza."
        ],
        "note": "Leído el 25 de diciembre de 2026. Ese mismo día figuraba un candidato a versión 0.16.0 como preversión; la versión estable leída aquí es la 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Ollama Client",
        "content": [
          "**Instala la extensión desde Chrome Web Store (Chrome, Edge, Brave) o desde Firefox Add-ons y conéctala a un servidor local.** El README indica los endpoints por defecto: Ollama en localhost puerto 11434, LM Studio en el puerto 1234 y llama.cpp en el 8000."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://www.ollamaclient.in)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Shishir435/ollama-client)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "El enlace de descarga abre la ficha de Chrome Web Store; el README también menciona una página de Firefox Add-ons. La política de privacidad no nombra empresa ni país. Los requisitos de hardware dependen del modelo que uses."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Ollama Client"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Ollama Client": "0.15.5"
          },
          {
            "Atributo": "Última actualización",
            "Ollama Client": "22 de diciembre de 2026 (versión 0.15.5)"
          },
          {
            "Atributo": "Licencia",
            "Ollama Client": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Ollama Client": "Chrome, Edge, Brave y Firefox"
          },
          {
            "Atributo": "Precio",
            "Ollama Client": "Gratis; el sitio no indica precio"
          },
          {
            "Atributo": "Desarrollador",
            "Ollama Client": "No se nombra (GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Ollama Client",
        "content": [
          "**Ollama Client es una extensión de navegador que añade una interfaz de chat a los servidores de modelos locales.** El sitio menciona varios perfiles de proveedor, sesiones de varios chats con navegación por ramas en una base SQLite local y plantillas de prompts para resumir, traducir y ayudar con código.",
          "También puede subir archivos para recuperación (PDF, TXT, MD y DOCX), extraer el contenido de páginas con ayudantes de GitHub y YouTube, leer texto en voz alta y buscar en la web mediante SearXNG, Brave Search o Tavily con modelos que admiten herramientas."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Ollama Client está pensado para servidores locales, pero también acepta endpoints remotos.**"
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Motores integrados",
            "Según el proyecto": "Ollama, LM Studio, llama.cpp (llama-server)"
          },
          {
            "Elemento": "Proveedores personalizados",
            "Según el proyecto": "vLLM, LocalAI, KoboldCPP, servidores compatibles con OpenAI, Anthropic"
          },
          {
            "Elemento": "Archivos y RAG",
            "Según el proyecto": "PDF, TXT, MD, DOCX"
          },
          {
            "Elemento": "Búsqueda web (opcional)",
            "Según el proyecto": "SearXNG, Brave Search, Tavily"
          },
          {
            "Elemento": "Almacenamiento de chats",
            "Según el proyecto": "Local (historial, archivos y embeddings guardados en local)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, la extensión no ejecuta analíticas propias, rastreadores publicitarios ni telemetría, y según el README los proveedores locales lo mantienen todo en tu equipo.** Los prompts van al endpoint que configures; el contenido de las páginas y las imágenes se incluyen en las solicitudes cuando usas esas funciones. No inspeccionamos el tráfico de red."
        ],
        "items": [
          "La política enumera prompts y respuestas, metadatos de sesión, cargas y contenido de páginas opcionales y un búfer de diagnóstico local como datos guardados en el dispositivo; los paquetes de soporte se crean en local y nunca se suben automáticamente.",
          "Las funciones de lectura de página y de pestañas necesitan permisos del navegador; según el README, las notas de vídeo requieren acceso a la página y los grupos de pestañas de Firefox un permiso opcional.",
          "La política de privacidad da dos fechas, una de entrada en vigor en febrero de 2026 y otra de última actualización en diciembre de 2026, y no explica la diferencia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client frente a las alternativas",
        "content": [
          "Estas herramientas de IA para el navegador también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Ollama Client",
            "Elígela si": "Quieres un cliente de chat completo con ramas, archivos y RAG en una extensión",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Page Assist](/es/local-llms/page-assist-review)",
            "Elígela si": "Quieres una barra lateral para Chrome y Firefox que charle sobre la página abierta",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[PageGrok](/es/power-local-llm/pagegrok-review)",
            "Elígela si": "Quieres sobre todo resumir la página actual en un panel lateral",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[BrowserOS](/es/power-local-llm/browseros-review)",
            "Elígela si": "Quieres un navegador Chromium completo con IA integrada",
            "Precio": "Gratis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Ollama Client es gratis?",
            "a": "La extensión es de código abierto con licencia MIT y el sitio no indica precio. Los proveedores en la nube o servicios de búsqueda que añadas pueden cobrar aparte."
          },
          {
            "q": "¿Funciona en Firefox?",
            "a": "Sí, según el README, desde Firefox 114; los grupos de pestañas de Firefox necesitan un permiso opcional, mientras que Chrome los admite directamente."
          },
          {
            "q": "¿Envía mis chats a la nube?",
            "a": "Según la política, no hay API en la nube obligatorias ni telemetría propia; los prompts van solo al endpoint configurado, así que un servidor local los mantiene en tu equipo. No lo verificamos con pruebas de red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Ollama Client encaja con usuarios de Ollama, LM Studio y llama.cpp que quieren un cliente de chat completo con archivos y ramas dentro del navegador.",
          "Antes de confiar en ella, lee el script de olc antes de ejecutarlo, mantén el endpoint en local si la privacidad importa y ten en cuenta que PromptQuorum no probó la extensión."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Ollama Client](https://www.ollamaclient.in) — funciones, proveedores, declaraciones de privacidad",
          "[Política de privacidad](https://www.ollamaclient.in/legal/privacy-policy/) — datos guardados, telemetría, endpoints remotos",
          "[Repositorio de GitHub](https://github.com/Shishir435/ollama-client) — README: instalación, olc, límites, licencia",
          "[Versiones de GitHub](https://github.com/Shishir435/ollama-client/releases) — versión 0.15.5 del 22 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Page Assist](/es/local-llms/page-assist-review) — barra lateral de navegador para modelos locales en Chrome y Firefox.",
          "[PageGrok](/es/power-local-llm/pagegrok-review) — resúmenes de páginas en un panel lateral.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Avis Ollama Client : éviter OLLAMA_ORIGINS avec l’outil olc",
    "seoTitle": "Ollama Client : olc évite de régler OLLAMA_ORIGINS",
    "intro": "[Ollama Client](https://www.ollamaclient.in) est une extension de navigateur gratuite sous licence MIT qui discute avec des modèles locaux d’Ollama, LM Studio ou llama.cpp dans Chrome, Edge, Brave ou Firefox. Son README propose un outil en ligne de commande, olc, qui évite de régler la variable OLLAMA_ORIGINS à la main. Cet avis s’appuie sur le site, la politique de confidentialité, le dépôt et les versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’extension.",
    "metaDescription": "Ollama Client est une extension MIT gratuite pour Ollama, LM Studio et llama.cpp. L’outil olc évite OLLAMA_ORIGINS ; confidentialité et limites vérifiées.",
    "twitterDescription": "Ollama Client : extension de navigateur gratuite pour modèles locaux. L’outil olc évite OLLAMA_ORIGINS. Sources lues, non testé.",
    "audience": "Utilisateurs d’Ollama et de LM Studio qui veulent un chat dans le navigateur et doivent connaître les étapes de configuration, ce qui reste sur la machine et ce que l’extension peut lire.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client est une extension de navigateur gratuite et open source qui discute avec des modèles locaux d’Ollama, LM Studio ou llama.cpp.** **Son README propose l’outil en ligne de commande olc, qui évite de régler OLLAMA_ORIGINS à la main.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Ollama Client fonctionne-t-il uniquement avec des modèles locaux ?",
        "answer": "Non. Ollama, LM Studio et llama.cpp sont intégrés, et vous pouvez ajouter vLLM, LocalAI, KoboldCPP, tout serveur compatible OpenAI ou Anthropic comme fournisseurs personnalisés. Si vous visez un point d’accès distant, la politique de confidentialité précise que vos prompts y partent.",
        "bullets": [
          "Licence MIT ; le site n’indique aucun prix et dit qu’aucune API cloud n’est obligatoire.",
          "Dernière version lue : 0.15.5, publiée le 22 décembre 2026.",
          "Nécessite Chrome, Edge ou Brave 116 ou plus récent, ou Firefox 114 ou plus récent."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Ollama Client",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Ollama Client",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
        "label": "À lire aussi",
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
            "text": "Ollama Client est une extension de navigateur qui donne aux serveurs de modèles locaux une interface de chat dans un onglet ou un panneau latéral."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis la boutique du navigateur, la pointez vers votre serveur local et discutez, au besoin avec des fichiers ou la page ouverte comme contexte."
          }
        ],
        "items": [
          "Moteurs intégrés : Ollama, LM Studio et llama.cpp (llama-server) ; fournisseurs personnalisés dont vLLM, LocalAI, KoboldCPP et Anthropic.",
          "Configuration : l’outil facultatif olc remplace le réglage manuel d’OLLAMA_ORIGINS et exige Node.js 22.12 ou plus récent.",
          "Confidentialité : la politique indique ni analyses propres, ni traceurs publicitaires, ni télémétrie ; les fournisseurs locaux gardent tout sur votre machine.",
          "Limites : les vidéos sans sous-titres accessibles ne peuvent pas encore être transcrites, selon le README."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Ollama Client",
        "content": "**Avant de commencer, planifiez la configuration d’Ollama, l’outil exécuté par pipe vers le shell et le point d’accès visé par l’extension.**",
        "items": [
          "Outil olc : selon le [README](https://github.com/Shishir435/ollama-client), olc démarre ou réutilise Ollama avec l’accès de l’extension déjà configuré, ce qui évite de régler OLLAMA_ORIGINS à la main ; il exige Node.js 22.12 ou plus récent.",
          "Pipe vers le shell : la ligne d’installation d’olc télécharge un script et l’exécute (curl pour macOS et Linux, PowerShell pour Windows) ; le README recommande une installation vérifiée pour les versions figées, lisez donc le script au préalable.",
          "Points d’accès distants : selon la [politique de confidentialité](https://www.ollamaclient.in/legal/privacy-policy/), si vous visez un point d’accès distant, vos données de prompt y sont envoyées ; un fournisseur de recherche distant voit vos requêtes.",
          "Mode local seul : selon le README, le mode d’espace de travail « Local inference only » refuse les modèles marqués cloud, mais un proxy local peut encore transmettre des requêtes ; utilisez un serveur de modèles de confiance.",
          "Exposition du serveur : le README avertit de ne pas exposer un serveur de modèles à internet sans authentification ; l’option olc --lan ouvre Ollama à votre réseau de confiance."
        ],
        "note": "Lu le 25 décembre 2026. Une préversion 0.16.0 (release candidate) était listée le même jour ; la version stable lue ici est 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Ollama Client",
        "content": [
          "**Installez l’extension depuis le Chrome Web Store (Chrome, Edge, Brave) ou depuis Firefox Add-ons, puis reliez-la à un serveur local.** Le README donne les points d’accès par défaut : Ollama sur localhost port 11434, LM Studio port 1234 et llama.cpp port 8000."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://www.ollamaclient.in)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Shishir435/ollama-client)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "Le lien de téléchargement ouvre la fiche du Chrome Web Store ; le README mentionne aussi une page Firefox Add-ons. La politique de confidentialité ne nomme ni entreprise ni pays. Les besoins matériels dépendent du modèle utilisé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Ollama Client"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Ollama Client": "0.15.5"
          },
          {
            "Critère": "Dernière mise à jour",
            "Ollama Client": "22 décembre 2026 (version 0.15.5)"
          },
          {
            "Critère": "Licence",
            "Ollama Client": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Ollama Client": "Chrome, Edge, Brave et Firefox"
          },
          {
            "Critère": "Prix",
            "Ollama Client": "Gratuit ; aucun prix indiqué sur le site"
          },
          {
            "Critère": "Éditeur",
            "Ollama Client": "Non nommé (GitHub : Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Ollama Client",
        "content": [
          "**Ollama Client est une extension de navigateur qui ajoute une interface de chat aux serveurs de modèles locaux.** Le site cite plusieurs profils de fournisseurs, des sessions multi-chats avec navigation par branches dans une base SQLite locale, et des modèles de prompts pour résumer, traduire et aider au code.",
          "Elle peut aussi charger des fichiers pour la recherche documentaire (PDF, TXT, MD et DOCX), extraire le contenu des pages avec des aides GitHub et YouTube, lire du texte à voix haute et chercher sur le web via SearXNG, Brave Search ou Tavily pour les modèles qui gèrent les outils."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Ollama Client est conçu pour les serveurs locaux, mais accepte aussi des points d’accès distants.**"
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Moteurs intégrés",
            "Selon le projet": "Ollama, LM Studio, llama.cpp (llama-server)"
          },
          {
            "Élément": "Fournisseurs personnalisés",
            "Selon le projet": "vLLM, LocalAI, KoboldCPP, serveurs compatibles OpenAI, Anthropic"
          },
          {
            "Élément": "Fichiers et RAG",
            "Selon le projet": "PDF, TXT, MD, DOCX"
          },
          {
            "Élément": "Recherche web (facultative)",
            "Selon le projet": "SearXNG, Brave Search, Tavily"
          },
          {
            "Élément": "Stockage des chats",
            "Selon le projet": "Local (historique, fichiers et embeddings stockés localement)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, l’extension n’exécute ni analyses propres, ni traceurs publicitaires, ni télémétrie, et selon le README les fournisseurs locaux gardent tout sur votre machine.** Les prompts partent vers le point d’accès que vous configurez ; le contenu des pages et les images sont inclus dans les requêtes quand vous utilisez ces fonctions. Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique cite les prompts et réponses, les métadonnées de session, les envois et contenus de pages facultatifs et un tampon de diagnostic local comme données conservées sur l’appareil ; les paquets d’assistance sont créés localement et jamais envoyés automatiquement.",
          "Les fonctions de lecture de page et d’onglets exigent des autorisations du navigateur ; selon le README, les notes vidéo demandent l’accès aux pages et les groupes d’onglets Firefox une autorisation facultative.",
          "La politique de confidentialité donne deux dates, une date d’effet en février 2026 et une dernière mise à jour en décembre 2026, sans expliquer la différence."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client face aux alternatives",
        "content": [
          "Ces outils d’IA pour navigateur figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Ollama Client",
            "À choisir si": "Vous voulez un client de chat complet avec branches, fichiers et RAG dans une extension",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Page Assist](/fr/local-llms/page-assist-review)",
            "À choisir si": "Vous voulez une barre latérale pour Chrome et Firefox qui discute de la page ouverte",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[PageGrok](/fr/power-local-llm/pagegrok-review)",
            "À choisir si": "Vous voulez surtout résumer la page ouverte dans un panneau latéral",
            "Prix": "Freemium"
          },
          {
            "Outil": "[BrowserOS](/fr/power-local-llm/browseros-review)",
            "À choisir si": "Vous voulez un navigateur Chromium complet avec IA intégrée",
            "Prix": "Gratuit ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Ollama Client est-il gratuit ?",
            "a": "L’extension est open source sous licence MIT et le site n’indique aucun prix. Les fournisseurs cloud ou services de recherche que vous ajoutez peuvent facturer séparément."
          },
          {
            "q": "Fonctionne-t-il dans Firefox ?",
            "a": "Oui, selon le README, à partir de Firefox 114 ; les groupes d’onglets Firefox demandent une autorisation facultative, alors que Chrome les gère directement."
          },
          {
            "q": "Envoie-t-il mes discussions dans le cloud ?",
            "a": "Selon la politique, aucune API cloud obligatoire et aucune télémétrie propre ; les prompts ne partent que vers le point d’accès configuré, donc un serveur local les garde sur votre machine. Nous ne l’avons pas vérifié par des tests réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Ollama Client convient aux utilisateurs d’Ollama, LM Studio et llama.cpp qui veulent un client de chat complet avec fichiers et branches dans le navigateur.",
          "Avant de vous y fier, lisez le script olc avant de l’exécuter, gardez le point d’accès local si la confidentialité compte, et notez que PromptQuorum n’a pas testé l’extension."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Ollama Client](https://www.ollamaclient.in) — fonctions, fournisseurs, déclarations de confidentialité",
          "[Politique de confidentialité](https://www.ollamaclient.in/legal/privacy-policy/) — données conservées, télémétrie, points d’accès distants",
          "[Dépôt GitHub](https://github.com/Shishir435/ollama-client) — README : installation, olc, limites, licence",
          "[Versions GitHub](https://github.com/Shishir435/ollama-client/releases) — version 0.15.5 du 22 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Page Assist](/fr/local-llms/page-assist-review) — barre latérale de navigateur pour modèles locaux dans Chrome et Firefox.",
          "[PageGrok](/fr/power-local-llm/pagegrok-review) — résumés de pages dans un panneau latéral.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client レビュー：olcでOLLAMA_ORIGINSの手動設定を省略",
    "seoTitle": "Ollama Client：olcでOLLAMA_ORIGINS設定が不要に",
    "intro": "[Ollama Client](https://www.ollamaclient.in)は、Chrome、Edge、Brave、Firefox上で、Ollama、LM Studio、llama.cppのローカルモデルとチャットできる、MITライセンスの無料ブラウザ拡張機能です。READMEには、環境変数OLLAMA_ORIGINSを手動で設定せずに済むコマンドラインの補助ツールolcが紹介されています。本レビューは公式サイト、プライバシーポリシー、リポジトリ、リリースを2026年12月25日に確認した内容に基づき、PromptQuorumは拡張機能をインストールもテストもしていません。",
    "metaDescription": "Ollama・LM Studio・llama.cpp向けの無料MITブラウザ拡張Ollama Client。olcでOLLAMA_ORIGINSの手動設定が不要に。プライバシーと制限を公式資料で確認。",
    "twitterDescription": "Ollama Client：ローカルモデル用の無料ブラウザ拡張。olcでOLLAMA_ORIGINSの設定が不要に。情報源の確認のみで未テストです。",
    "audience": "ブラウザ上のチャットを使いたいOllamaやLM Studioのユーザーで、設定手順、PC内にとどまるデータ、拡張機能が読み取れる範囲を知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Clientは、Ollama、LM Studio、llama.cppのローカルモデルとチャットする、無料のオープンソースブラウザ拡張機能です。** **READMEのコマンドライン補助ツールolcを使えば、OLLAMA_ORIGINSを手動で設定せずに済みます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Ollama Clientはローカルモデル専用ですか？",
        "answer": "いいえ。Ollama、LM Studio、llama.cppは組み込み済みで、vLLM、LocalAI、KoboldCPP、OpenAI互換サーバー、Anthropicをカスタムプロバイダーとして追加できます。リモートのエンドポイントを指定すると、プライバシーポリシーによりプロンプトはそこへ送られます。",
        "bullets": [
          "MITライセンス。サイトに価格の記載はなく、クラウドAPIは必須ではないとされています。",
          "確認した最新リリース：0.15.5（2026年12月22日公開）。",
          "Chrome、Edge、Braveは116以降、Firefoxは114以降が必要です。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Ollama Clientをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollama Clientの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ollama Clientでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "Ollama Clientは、ローカルのモデルサーバーにブラウザのタブやサイドパネルでチャット画面を与える拡張機能です。"
          },
          {
            "type": "plain-terms",
            "text": "ブラウザのストアから入れてローカルサーバーを指定すれば、ファイルや開いているページを文脈に加えてチャットできます。"
          }
        ],
        "items": [
          "内蔵バックエンド：Ollama、LM Studio、llama.cpp（llama-server）。カスタムプロバイダーにはvLLM、LocalAI、KoboldCPP、Anthropicなどがあります。",
          "設定：任意のolcがOLLAMA_ORIGINSの手動設定を代替します。Node.js 22.12以降が必要です。",
          "プライバシー：ポリシーによると自社の分析、広告トラッカー、テレメトリはなく、ローカルのプロバイダーを使えば全てが自分のPC内にとどまります。",
          "制限：READMEによると、利用可能な字幕のない動画はまだ文字起こしできません。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ollama Clientをインストールする前に",
        "content": "**始める前に、Ollamaの設定、シェルへパイプして実行する補助ツール、拡張機能の接続先を確認してください。**",
        "items": [
          "olc補助ツール：[README](https://github.com/Shishir435/ollama-client)によると、olcは拡張機能からのアクセスを設定済みの状態でOllamaを起動または再利用するため、OLLAMA_ORIGINSを手動で設定する必要がありません。Node.js 22.12以降が必要です。",
          "シェルへのパイプ：olcのインストール行はスクリプトをダウンロードして実行します（macOSとLinuxはcurl、WindowsはPowerShell）。READMEは固定バージョンには検証付きのインストールを勧めているため、事前にスクリプトを読んでください。",
          "リモートのエンドポイント：[プライバシーポリシー](https://www.ollamaclient.in/legal/privacy-policy/)によると、拡張機能をリモートのエンドポイントに向けるとプロンプトのデータがそこへ送られ、リモートの検索プロバイダーは検索クエリを見ます。",
          "ローカル限定モード：READMEによると、ワークスペースの「Local inference only」モードはクラウド扱いのモデルを拒否しますが、ローカルプロキシ経由で転送される可能性があるため、信頼できるモデルサーバーを使ってください。",
          "サーバーの公開：READMEは認証なしでモデルサーバーをインターネットに公開しないよう警告しており、olc --lanオプションはOllamaを信頼できるネットワークに開放します。"
        ],
        "note": "2026年12月25日に確認。同日に0.16.0のリリース候補がプレリリースとして掲載されていましたが、ここで確認した安定版は0.15.5です。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Ollama Clientの入手方法",
        "content": [
          "**Chrome Web Store（Chrome、Edge、Brave）またはFirefox Add-onsから拡張機能をインストールし、ローカルサーバーに接続します。** READMEの既定のエンドポイントは、Ollamaがlocalhostのポート11434、LM Studioがポート1234、llama.cppがポート8000です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://www.ollamaclient.in)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Shishir435/ollama-client)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "ダウンロードのリンクはChrome Web Storeのページを開きます。READMEにはFirefox Add-onsのページも載っています。プライバシーポリシーに企業名や国名はありません。必要なハードウェアは使うモデルによります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Ollama Client"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Ollama Client": "0.15.5"
          },
          {
            "項目": "最終更新",
            "Ollama Client": "2026年12月22日（リリース0.15.5）"
          },
          {
            "項目": "ライセンス",
            "Ollama Client": "MIT"
          },
          {
            "項目": "対応環境",
            "Ollama Client": "Chrome、Edge、Brave、Firefox"
          },
          {
            "項目": "価格",
            "Ollama Client": "無料。サイトに価格の記載なし"
          },
          {
            "項目": "開発元",
            "Ollama Client": "記載なし（GitHub：Shishir435）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ollama Clientでできること",
        "content": [
          "**Ollama Clientは、ローカルのモデルサーバーにチャット画面を追加するブラウザ拡張機能です。** サイトには、複数のプロバイダープロファイル、ローカルSQLiteに保存される分岐付きのマルチチャット、要約・翻訳・コード支援用のプロンプトテンプレートが挙げられています。",
          "さらに、検索用のファイルアップロード（PDF、TXT、MD、DOCX）、GitHubやYouTube向けの補助によるページ内容の抽出、テキストの読み上げ、ツール対応モデル向けのSearXNG・Brave Search・Tavilyによるウェブ検索にも対応します。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Ollama Clientはローカルサーバー向けに作られていますが、リモートのエンドポイントも受け付けます。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "内蔵バックエンド",
            "プロジェクトの説明": "Ollama、LM Studio、llama.cpp（llama-server）"
          },
          {
            "項目": "カスタムプロバイダー",
            "プロジェクトの説明": "vLLM、LocalAI、KoboldCPP、OpenAI互換サーバー、Anthropic"
          },
          {
            "項目": "ファイルとRAG",
            "プロジェクトの説明": "PDF、TXT、MD、DOCX"
          },
          {
            "項目": "ウェブ検索（任意）",
            "プロジェクトの説明": "SearXNG、Brave Search、Tavily"
          },
          {
            "項目": "チャットの保存先",
            "プロジェクトの説明": "ローカル（履歴、ファイル、埋め込みをローカルに保存）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、拡張機能は自社の分析、広告トラッカー、テレメトリを動かさず、READMEによるとローカルのプロバイダーを使えば全てが自分のPC内にとどまります。** プロンプトは設定したエンドポイントに送られ、これらの機能を使うとページの内容や画像もリクエストに含まれます。ネットワーク通信は確認していません。"
        ],
        "items": [
          "ポリシーは、チャットのプロンプトと応答、セッションのメタデータ、任意のアップロードやページ内容、ローカルの診断バッファを端末に保持するデータとして挙げ、サポート用バンドルはローカルで作成され自動送信されることはないとしています。",
          "ページ読み取りやタブ機能にはブラウザの権限が必要で、READMEによると動画ノートにはページへのアクセス、Firefoxのタブグループには任意の権限が必要です。",
          "プライバシーポリシーには、2026年2月の発効日と2026年12月の最終更新日の2つの日付があり、その違いは説明されていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Clientと代替ツール",
        "content": [
          "次のブラウザ向けAIツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Ollama Client",
            "向いている場合": "分岐、ファイル、RAGを備えた本格的なチャットクライアントを拡張機能で使いたい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Page Assist](/ja/local-llms/page-assist-review)",
            "向いている場合": "開いているページについて話せる、ChromeとFirefox向けのサイドバーが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[PageGrok](/ja/power-local-llm/pagegrok-review)",
            "向いている場合": "主に今見ているページをサイドパネルで要約したい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[BrowserOS](/ja/power-local-llm/browseros-review)",
            "向いている場合": "AI機能を内蔵したChromiumブラウザごと使いたい",
            "価格": "無料、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Ollama Clientは無料ですか？",
            "a": "拡張機能はMITライセンスのオープンソースで、サイトに価格の記載はありません。追加したクラウド事業者や検索サービスは別途課金される場合があります。"
          },
          {
            "q": "Firefoxで使えますか？",
            "a": "はい。READMEによるとFirefox 114以降で動作します。Firefoxのタブグループには任意の権限が必要ですが、Chromeでは直接対応しています。"
          },
          {
            "q": "チャットはクラウドに送られますか？",
            "a": "ポリシーによると必須のクラウドAPIも自社のテレメトリもなく、プロンプトは設定したエンドポイントにのみ送られるため、ローカルサーバーなら自分のPC内にとどまります。ネットワークテストでは確認していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Ollama Clientは、ファイルや分岐を備えた本格的なチャットクライアントをブラウザ内で使いたいOllama、LM Studio、llama.cppのユーザーに向いています。",
          "利用前にolcのスクリプトを実行前に読み、プライバシーが重要ならエンドポイントをローカルに保ち、PromptQuorumが拡張機能をテストしていないことに留意してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ollama Client公式サイト](https://www.ollamaclient.in) — 機能、プロバイダー、プライバシーに関する記述",
          "[プライバシーポリシー](https://www.ollamaclient.in/legal/privacy-policy/) — 保持されるデータ、テレメトリ、リモートのエンドポイント",
          "[GitHubリポジトリ](https://github.com/Shishir435/ollama-client) — README：導入、olc、制限、ライセンス",
          "[GitHubのリリース](https://github.com/Shishir435/ollama-client/releases) — 2026年12月22日のリリース0.15.5"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Page Assist](/ja/local-llms/page-assist-review) — ChromeとFirefoxでローカルモデルを使うブラウザサイドバー。",
          "[PageGrok](/ja/power-local-llm/pagegrok-review) — サイドパネルでのページ要約。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client: pule o OLLAMA_ORIGINS com o auxiliar olc",
    "seoTitle": "Ollama Client: o auxiliar olc dispensa OLLAMA_ORIGINS",
    "intro": "[Ollama Client](https://www.ollamaclient.in) é uma extensão de navegador gratuita com licença MIT que conversa com modelos locais do Ollama, LM Studio ou llama.cpp dentro do Chrome, Edge, Brave ou Firefox. O README oferece um auxiliar de linha de comando, o olc, para você não precisar definir a variável OLLAMA_ORIGINS manualmente. Esta análise se baseia no site, na política de privacidade, no repositório e nas versões, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou a extensão.",
    "metaDescription": "Ollama Client é uma extensão MIT gratuita para Ollama, LM Studio e llama.cpp. O auxiliar olc dispensa OLLAMA_ORIGINS; privacidade e limites conferidos.",
    "twitterDescription": "Ollama Client: extensão de navegador gratuita para modelos locais. O auxiliar olc dispensa OLLAMA_ORIGINS. Fontes lidas, sem testes.",
    "audience": "Usuários de Ollama e LM Studio que querem um chat no navegador e precisam saber as etapas de configuração, o que fica no computador e o que a extensão pode ler.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Ollama Client é uma extensão de navegador gratuita e de código aberto que conversa com modelos locais do Ollama, LM Studio ou llama.cpp.** **O README oferece o auxiliar de linha de comando olc, para você não definir OLLAMA_ORIGINS manualmente.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Ollama Client funciona só com modelos locais?",
        "answer": "Não. Ollama, LM Studio e llama.cpp vêm integrados, e você pode adicionar vLLM, LocalAI, KoboldCPP, qualquer servidor compatível com a OpenAI ou a Anthropic como provedores personalizados. Se apontar para um endpoint remoto, a política de privacidade diz que seus prompts vão para lá.",
        "bullets": [
          "Licença MIT; o site não informa preço e diz que não há APIs em nuvem obrigatórias.",
          "Última versão lida: 0.15.5, publicada em 22 de dezembro de 2026.",
          "Requer Chrome, Edge ou Brave 116 ou mais recente, ou Firefox 114 ou mais recente."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Ollama Client",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Ollama Client faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
            "text": "O Ollama Client é uma extensão de navegador que dá aos servidores de modelos locais uma interface de chat em uma aba ou painel lateral."
          },
          {
            "type": "plain-terms",
            "text": "Você a instala pela loja do navegador, aponta para o servidor local e conversa, se quiser com arquivos ou a página aberta como contexto."
          }
        ],
        "items": [
          "Backends integrados: Ollama, LM Studio e llama.cpp (llama-server); provedores personalizados incluem vLLM, LocalAI, KoboldCPP e Anthropic.",
          "Configuração: o auxiliar opcional olc substitui a definição manual de OLLAMA_ORIGINS e exige Node.js 22.12 ou superior.",
          "Privacidade: a política diz que não há análises próprias, rastreadores de anúncios nem telemetria; provedores locais mantêm tudo no seu computador.",
          "Limites: vídeos sem legendas acessíveis ainda não podem ser transcritos, segundo o README."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Ollama Client",
        "content": "**Antes de começar, planeje a configuração do Ollama, o auxiliar executado por pipe para o shell e o endpoint para o qual a extensão aponta.**",
        "items": [
          "Auxiliar olc: segundo o [README](https://github.com/Shishir435/ollama-client), o olc inicia ou reutiliza o Ollama com o acesso da extensão já configurado, então você dispensa definir OLLAMA_ORIGINS manualmente; ele exige Node.js 22.12 ou superior.",
          "Pipe para o shell: a linha de instalação do olc baixa um script e o executa (curl para macOS e Linux, PowerShell para Windows); o README recomenda uma instalação verificada para versões fixas, então leia o script antes.",
          "Endpoints remotos: segundo a [política de privacidade](https://www.ollamaclient.in/legal/privacy-policy/), se você apontar a extensão para um endpoint remoto, os dados do prompt são enviados para lá; um provedor de busca remoto vê suas consultas.",
          "Modo somente local: segundo o README, o modo de espaço de trabalho «Local inference only» rejeita modelos marcados como nuvem, mas um proxy local ainda pode encaminhar requisições; use um servidor de modelos confiável.",
          "Exposição do servidor: o README alerta para não expor um servidor de modelos à internet sem autenticação; a opção olc --lan abre o Ollama à sua rede confiável."
        ],
        "note": "Lido em 25 de dezembro de 2026. Um candidato a versão 0.16.0 estava listado como pré-lançamento no mesmo dia; a versão estável lida aqui é a 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Ollama Client",
        "content": [
          "**Instale a extensão pela Chrome Web Store (Chrome, Edge, Brave) ou pelo Firefox Add-ons e conecte-a a um servidor local.** O README indica os endpoints padrão: Ollama em localhost porta 11434, LM Studio na porta 1234 e llama.cpp na porta 8000."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://www.ollamaclient.in)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Shishir435/ollama-client)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "O link de download abre a página da Chrome Web Store; o README também cita uma página do Firefox Add-ons. A política de privacidade não cita empresa nem país. Os requisitos de hardware dependem do modelo usado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Ollama Client"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Ollama Client": "0.15.5"
          },
          {
            "Atributo": "Última atualização",
            "Ollama Client": "22 de dezembro de 2026 (versão 0.15.5)"
          },
          {
            "Atributo": "Licença",
            "Ollama Client": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Ollama Client": "Chrome, Edge, Brave e Firefox"
          },
          {
            "Atributo": "Preço",
            "Ollama Client": "Gratuito; o site não informa preço"
          },
          {
            "Atributo": "Desenvolvedor",
            "Ollama Client": "Não citado (GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Ollama Client faz",
        "content": [
          "**O Ollama Client é uma extensão de navegador que adiciona uma interface de chat aos servidores de modelos locais.** O site lista vários perfis de provedor, sessões com vários chats e navegação por ramificações em um banco SQLite local, e modelos de prompts para resumir, traduzir e ajudar com código.",
          "Também pode enviar arquivos para recuperação (PDF, TXT, MD e DOCX), extrair o conteúdo de páginas com auxiliares do GitHub e do YouTube, ler texto em voz alta e pesquisar na web via SearXNG, Brave Search ou Tavily para modelos com suporte a ferramentas."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Ollama Client foi feito para servidores locais, mas também aceita endpoints remotos.**"
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Backends integrados",
            "Segundo o projeto": "Ollama, LM Studio, llama.cpp (llama-server)"
          },
          {
            "Item": "Provedores personalizados",
            "Segundo o projeto": "vLLM, LocalAI, KoboldCPP, servidores compatíveis com a OpenAI, Anthropic"
          },
          {
            "Item": "Arquivos e RAG",
            "Segundo o projeto": "PDF, TXT, MD, DOCX"
          },
          {
            "Item": "Pesquisa na web (opcional)",
            "Segundo o projeto": "SearXNG, Brave Search, Tavily"
          },
          {
            "Item": "Armazenamento dos chats",
            "Segundo o projeto": "Local (histórico, arquivos e embeddings guardados localmente)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, a extensão não executa análises próprias, rastreadores de anúncios nem telemetria, e segundo o README os provedores locais mantêm tudo no seu computador.** Os prompts vão para o endpoint que você configurar; o conteúdo das páginas e as imagens entram nas requisições quando você usa esses recursos. Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "A política lista prompts e respostas, metadados de sessão, envios e conteúdo de páginas opcionais e um buffer de diagnóstico local como dados mantidos no dispositivo; os pacotes de suporte são criados localmente e nunca enviados automaticamente.",
          "Os recursos de leitura de página e de abas precisam de permissões do navegador; segundo o README, as notas de vídeo exigem acesso à página e os grupos de abas do Firefox uma permissão opcional.",
          "A política de privacidade traz duas datas, uma de vigência em fevereiro de 2026 e uma de última atualização em dezembro de 2026, e não explica a diferença."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client x alternativas",
        "content": [
          "Estas ferramentas de IA para navegador também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Ollama Client",
            "Escolha quando": "Você quer um cliente de chat completo com ramificações, arquivos e RAG em uma extensão",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[Page Assist](/pt/local-llms/page-assist-review)",
            "Escolha quando": "Você quer uma barra lateral para Chrome e Firefox que converse sobre a página aberta",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[PageGrok](/pt/power-local-llm/pagegrok-review)",
            "Escolha quando": "Você quer principalmente resumir a página atual em um painel lateral",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[BrowserOS](/pt/power-local-llm/browseros-review)",
            "Escolha quando": "Você quer um navegador Chromium completo com IA integrada",
            "Preço": "Gratuito; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Ollama Client é gratuito?",
            "a": "A extensão é de código aberto com licença MIT e o site não informa preço. Provedores na nuvem ou serviços de busca que você adicionar podem cobrar à parte."
          },
          {
            "q": "Funciona no Firefox?",
            "a": "Sim, segundo o README, a partir do Firefox 114; os grupos de abas do Firefox precisam de uma permissão opcional, enquanto o Chrome os suporta diretamente."
          },
          {
            "q": "Envia meus chats para a nuvem?",
            "a": "Segundo a política, não há APIs em nuvem obrigatórias nem telemetria própria; os prompts vão apenas ao endpoint configurado, então um servidor local os mantém no seu computador. Não verificamos isso com testes de rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Ollama Client serve a usuários de Ollama, LM Studio e llama.cpp que querem um cliente de chat completo com arquivos e ramificações dentro do navegador.",
          "Antes de confiar nela, leia o script do olc antes de executá-lo, mantenha o endpoint local se a privacidade importa e lembre que o PromptQuorum não testou a extensão."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Ollama Client](https://www.ollamaclient.in) — recursos, provedores, declarações de privacidade",
          "[Política de privacidade](https://www.ollamaclient.in/legal/privacy-policy/) — dados mantidos, telemetria, endpoints remotos",
          "[Repositório do GitHub](https://github.com/Shishir435/ollama-client) — README: instalação, olc, limites, licença",
          "[Versões do GitHub](https://github.com/Shishir435/ollama-client/releases) — versão 0.15.5 de 22 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Page Assist](/pt/local-llms/page-assist-review) — barra lateral de navegador para modelos locais no Chrome e no Firefox.",
          "[PageGrok](/pt/power-local-llm/pagegrok-review) — resumos de páginas em um painel lateral.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Ollama Client: تجاوز OLLAMA_ORIGINS بأداة olc",
    "seoTitle": "Ollama Client: أداة olc تغني عن ضبط OLLAMA_ORIGINS يدويًا",
    "intro": "[Ollama Client](https://www.ollamaclient.in) إضافة متصفح مجانية بترخيص MIT تدردش مع نماذج محلية من Ollama أو LM Studio أو llama.cpp داخل Chrome أو Edge أو Brave أو Firefox. يقدّم README أداة سطر أوامر باسم olc تغنيك عن ضبط المتغير OLLAMA_ORIGINS يدويًا. تعتمد هذه المراجعة على الموقع وسياسة الخصوصية والمستودع والإصدارات التي قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum الإضافة ولم يختبرها.",
    "metaDescription": "Ollama Client إضافة متصفح مجانية MIT لـ Ollama وLM Studio وllama.cpp. أداة olc تغني عن OLLAMA_ORIGINS؛ راجعنا الخصوصية والقيود.",
    "twitterDescription": "Ollama Client: إضافة متصفح مجانية للنماذج المحلية. أداة olc تغني عن OLLAMA_ORIGINS. قرأنا المصادر ولم نختبر.",
    "audience": "مستخدمو Ollama وLM Studio الذين يريدون دردشة داخل المتصفح ويحتاجون إلى معرفة خطوات الإعداد وما يبقى على الجهاز وما تستطيع الإضافة قراءته.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client إضافة متصفح مجانية ومفتوحة المصدر تدردش مع نماذج محلية من Ollama أو LM Studio أو llama.cpp.** **يقدّم README أداة سطر الأوامر olc لتغنيك عن ضبط OLLAMA_ORIGINS يدويًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Ollama Client مع النماذج المحلية فقط؟",
        "answer": "لا. Ollama وLM Studio وllama.cpp مدمجة، ويمكنك إضافة vLLM وLocalAI وKoboldCPP وأي خادم متوافق مع OpenAI أو Anthropic كمزوّدين مخصّصين. وإذا وجّهتها إلى نقطة وصول بعيدة فتنص سياسة الخصوصية على أن أوامرك تذهب إليها.",
        "bullets": [
          "رخصة MIT؛ لا يذكر الموقع سعرًا ويقول إنه لا توجد واجهات سحابية إلزامية.",
          "آخر إصدار قُرئ: 0.15.5 نُشر في 22 ديسمبر 2026.",
          "يتطلب Chrome أو Edge أو Brave بإصدار 116 أو أحدث، أو Firefox بإصدار 114 أو أحدث."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Ollama Client",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Ollama Client",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
        "label": "الحكم",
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
            "text": "Ollama Client إضافة متصفح تمنح خوادم النماذج المحلية واجهة دردشة في علامة تبويب أو لوحة جانبية."
          },
          {
            "type": "plain-terms",
            "text": "تثبّتها من متجر المتصفح وتوجّهها إلى خادمك المحلي وتدردش، وإن شئت مع ملفات أو الصفحة المفتوحة كسياق."
          }
        ],
        "items": [
          "الواجهات المدمجة: Ollama وLM Studio وllama.cpp (llama-server)؛ ومن المزوّدين المخصّصين vLLM وLocalAI وKoboldCPP وAnthropic.",
          "الإعداد: تحلّ أداة olc الاختيارية محل ضبط OLLAMA_ORIGINS يدويًا وتتطلب Node.js 22.12 أو أحدث.",
          "الخصوصية: تذكر السياسة عدم وجود تحليلات خاصة أو متتبعات إعلانية أو قياس عن بُعد؛ ومع المزوّدين المحليين يبقى كل شيء على جهازك.",
          "القيود: وفق README لا يمكن بعدُ تفريغ مقاطع الفيديو التي لا تحتوي على ترجمات نصية متاحة."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Ollama Client",
        "content": "**قبل البدء خطّط لإعداد Ollama وللأداة المساعدة التي تُمرَّر إلى الصدفة ولنقطة الوصول التي توجّه إليها الإضافة.**",
        "items": [
          "أداة olc: وفق [README](https://github.com/Shishir435/ollama-client) تشغّل olc أداة Ollama أو تعيد استخدامها مع ضبط وصول الإضافة مسبقًا، فلا تحتاج إلى ضبط OLLAMA_ORIGINS يدويًا؛ وتتطلب Node.js 22.12 أو أحدث.",
          "التمرير إلى الصدفة: يحمّل سطر تثبيت olc سكربتًا وينفّذه (curl لماك ولينكس وPowerShell لويندوز)؛ ويوصي README بتثبيت موثّق للإصدارات المثبّتة، فاقرأ السكربت أولًا.",
          "نقاط الوصول البعيدة: وفق [سياسة الخصوصية](https://www.ollamaclient.in/legal/privacy-policy/) إذا وجّهت الإضافة إلى نقطة وصول بعيدة فإن بيانات أوامرك تُرسل إليها، ويرى مزوّد البحث البعيد استعلاماتك.",
          "وضع المحلي فقط: وفق README يرفض وضع مساحة العمل «Local inference only» النماذج الموسومة سحابية، لكن وكيلًا محليًا قد يظل يمرّر الطلبات، فاستخدم خادم نماذج موثوقًا.",
          "كشف الخادم: يحذّر README من كشف خادم النماذج على الإنترنت دون مصادقة؛ وخيار olc --lan يفتح Ollama لشبكتك الموثوقة."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. كان إصدار مرشح 0.16.0 مدرجًا كإصدار تجريبي في اليوم نفسه؛ والإصدار المستقر المقروء هنا هو 0.15.5."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Ollama Client",
        "content": [
          "**ثبّت الإضافة من متجر Chrome (لـ Chrome وEdge وBrave) أو من Firefox Add-ons ثم اربطها بخادم محلي.** يذكر README نقاط الوصول الافتراضية: Ollama على localhost المنفذ 11434 وLM Studio على المنفذ 1234 وllama.cpp على المنفذ 8000."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://www.ollamaclient.in)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "العنصر": "الشفرة المصدرية",
            "الرابط": "[الشفرة المصدرية](https://github.com/Shishir435/ollama-client)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "يفتح رابط التنزيل صفحة متجر Chrome؛ ويذكر README أيضًا صفحة في Firefox Add-ons. لا تذكر سياسة الخصوصية شركة ولا دولة. تعتمد متطلبات العتاد على النموذج الذي تشغّله."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Ollama Client"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Ollama Client": "0.15.5"
          },
          {
            "الخاصية": "آخر تحديث",
            "Ollama Client": "22 ديسمبر 2026 (الإصدار 0.15.5)"
          },
          {
            "الخاصية": "الرخصة",
            "Ollama Client": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Ollama Client": "Chrome وEdge وBrave وFirefox"
          },
          {
            "الخاصية": "السعر",
            "Ollama Client": "مجاني؛ لا يذكر الموقع سعرًا"
          },
          {
            "الخاصية": "المطوّر",
            "Ollama Client": "غير مذكور (GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Ollama Client",
        "content": [
          "**Ollama Client إضافة متصفح تضيف واجهة دردشة لخوادم النماذج المحلية.** يذكر الموقع ملفات تعريف متعددة للمزوّدين وجلسات دردشة متعددة مع تنقل بين الفروع محفوظة في قاعدة SQLite محلية وقوالب أوامر للتلخيص والترجمة ومساعدة الشفرة.",
          "ويمكنه أيضًا رفع ملفات للاسترجاع (PDF وTXT وMD وDOCX) واستخراج محتوى الصفحات بمساعدات GitHub وYouTube وقراءة النص بصوت عالٍ والبحث في الويب عبر SearXNG أو Brave Search أو Tavily للنماذج التي تدعم الأدوات."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**صُمّم Ollama Client للخوادم المحلية لكنه يقبل أيضًا نقاط وصول بعيدة.**"
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "الواجهات المدمجة",
            "ما يقوله المشروع": "Ollama وLM Studio وllama.cpp (llama-server)"
          },
          {
            "العنصر": "المزوّدون المخصّصون",
            "ما يقوله المشروع": "vLLM وLocalAI وKoboldCPP وخوادم متوافقة مع OpenAI وAnthropic"
          },
          {
            "العنصر": "الملفات وRAG",
            "ما يقوله المشروع": "PDF وTXT وMD وDOCX"
          },
          {
            "العنصر": "البحث في الويب (اختياري)",
            "ما يقوله المشروع": "SearXNG وBrave Search وTavily"
          },
          {
            "العنصر": "تخزين الدردشات",
            "ما يقوله المشروع": "محلي (السجل والملفات والتضمينات تُخزَّن محليًا)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تذكر سياسة الخصوصية أن الإضافة لا تشغّل تحليلات خاصة ولا متتبعات إعلانية ولا قياسًا عن بُعد، ويقول README إن المزوّدين المحليين يُبقون كل شيء على جهازك.** تذهب الأوامر إلى نقطة الوصول التي تضبطها؛ ويُضمَّن محتوى الصفحات والصور في الطلبات عند استخدام تلك الميزات. لم نفحص حركة الشبكة."
        ],
        "items": [
          "تدرج السياسة أوامر الدردشة وردودها وبيانات الجلسة الوصفية والملفات المرفوعة ومحتوى الصفحات الاختياري ومخزنًا تشخيصيًا محليًا ضمن البيانات المحفوظة على الجهاز؛ وتُنشأ حزم الدعم محليًا ولا تُرفع تلقائيًا.",
          "تحتاج ميزات قراءة الصفحات وعلامات التبويب إلى أذونات المتصفح؛ ووفق README تتطلب ملاحظات الفيديو الوصول إلى الصفحة وتحتاج مجموعات علامات Firefox إلى إذن اختياري.",
          "تعرض سياسة الخصوصية تاريخين: تاريخ سريان في فبراير 2026 وتاريخ آخر تحديث في ديسمبر 2026، ولا تشرح الفرق بينهما."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client مقارنةً بالبدائل",
        "content": [
          "أدوات الذكاء الاصطناعي للمتصفح التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Ollama Client",
            "اختره عندما": "تريد عميل دردشة كاملًا بفروع وملفات وRAG في إضافة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Page Assist](/ar/local-llms/page-assist-review)",
            "اختره عندما": "تريد شريطًا جانبيًا لـ Chrome وFirefox يدردش حول الصفحة المفتوحة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[PageGrok](/ar/power-local-llm/pagegrok-review)",
            "اختره عندما": "تريد أساسًا تلخيص الصفحة الحالية في لوحة جانبية",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[BrowserOS](/ar/power-local-llm/browseros-review)",
            "اختره عندما": "تريد متصفح Chromium كاملًا مع ذكاء اصطناعي مدمج",
            "السعر": "مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Ollama Client مجاني؟",
            "a": "الإضافة مفتوحة المصدر بترخيص MIT ولا يذكر الموقع سعرًا. قد يحاسبك المزوّدون السحابيون أو خدمات البحث التي تضيفها على حدة."
          },
          {
            "q": "هل يعمل في Firefox؟",
            "a": "نعم، وفق README بدءًا من Firefox 114؛ تحتاج مجموعات علامات Firefox إلى إذن اختياري بينما يدعمها Chrome مباشرة."
          },
          {
            "q": "هل يرسل دردشاتي إلى السحابة؟",
            "a": "تقول السياسة إنه لا واجهات سحابية إلزامية ولا قياس عن بُعد خاصًا؛ وتذهب الأوامر إلى نقطة الوصول التي تضبطها فقط، فيُبقيها خادم محلي على جهازك. لم نتحقق من ذلك باختبارات شبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Ollama Client مستخدمي Ollama وLM Studio وllama.cpp الذين يريدون عميل دردشة كاملًا بملفات وفروع داخل المتصفح.",
          "قبل الاعتماد عليها اقرأ سكربت olc قبل تشغيله، وأبقِ نقطة الوصول محلية إن كانت الخصوصية مهمة، وتذكّر أن PromptQuorum لم يختبر الإضافة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Ollama Client](https://www.ollamaclient.in) — الميزات والمزوّدون وتصريحات الخصوصية",
          "[سياسة الخصوصية](https://www.ollamaclient.in/legal/privacy-policy/) — البيانات المحفوظة والقياس عن بُعد ونقاط الوصول البعيدة",
          "[مستودع GitHub](https://github.com/Shishir435/ollama-client) — README: التثبيت وolc والقيود والرخصة",
          "[إصدارات GitHub](https://github.com/Shishir435/ollama-client/releases) — الإصدار 0.15.5 بتاريخ 22 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Page Assist](/ar/local-llms/page-assist-review) — شريط جانبي للمتصفح للنماذج المحلية في Chrome وFirefox.",
          "[PageGrok](/ar/power-local-llm/pagegrok-review) — ملخصات الصفحات في لوحة جانبية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client 评测：用 olc 助手省去手动设置 OLLAMA_ORIGINS",
    "seoTitle": "Ollama Client：olc 免去来源设置",
    "intro": "[Ollama Client](https://www.ollamaclient.in) 是一款免费的 MIT 许可浏览器扩展，可在 Chrome、Edge、Brave 或 Firefox 中与 Ollama、LM Studio 或 llama.cpp 的本地模型聊天。其 README 提供了命令行助手 olc，让你不必手动设置 OLLAMA_ORIGINS 变量。本评测基于官网、隐私政策、代码仓库和发布记录（2026年12月25日查阅）；PromptQuorum 没有安装或测试该扩展。",
    "metaDescription": "Ollama Client 是适用于 Ollama、LM Studio 和 llama.cpp 的免费 MIT 浏览器扩展。olc 助手可免去 OLLAMA_ORIGINS 设置；已核对隐私与限制。",
    "twitterDescription": "Ollama Client：面向本地模型的免费浏览器扩展。olc 助手免去 OLLAMA_ORIGINS 设置。已阅读来源，未做测试。",
    "audience": "想在浏览器中使用聊天、需要了解设置步骤、哪些数据留在本机以及扩展能读取什么内容的 Ollama 和 LM Studio 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client 是一款免费开源的浏览器扩展，可与 Ollama、LM Studio 或 llama.cpp 的本地模型聊天。** **其 README 提供命令行助手 olc，可免去手动设置 OLLAMA_ORIGINS。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Ollama Client 只能用本地模型吗？",
        "answer": "不是。Ollama、LM Studio 和 llama.cpp 已内置，还可把 vLLM、LocalAI、KoboldCPP、任何 OpenAI 兼容服务器或 Anthropic 添加为自定义服务商。若指向远程端点，隐私政策称你的提示词会发往该端点。",
        "bullets": [
          "MIT 许可；网站未标价，并称不强制使用云端 API。",
          "查阅到的最新版本：0.15.5，发布于 2026年12月22日。",
          "需要 Chrome、Edge 或 Brave 116 及以上，或 Firefox 114 及以上。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Ollama Client 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Ollama Client",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ollama Client 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ollama Client 是一款浏览器扩展，为本地模型服务器提供标签页或侧边栏中的聊天界面。"
          },
          {
            "type": "plain-terms",
            "text": "从浏览器商店安装，指向本地服务器即可聊天，还可把文件或当前页面作为上下文。"
          }
        ],
        "items": [
          "内置后端：Ollama、LM Studio 和 llama.cpp（llama-server）；自定义服务商包括 vLLM、LocalAI、KoboldCPP 和 Anthropic。",
          "设置：可选的 olc 助手取代手动设置 OLLAMA_ORIGINS，需要 Node.js 22.12 或更高版本。",
          "隐私：政策称没有自有分析、广告追踪器或遥测；使用本地服务商时一切留在本机。",
          "限制：据 README，没有可用字幕的视频暂时无法转录。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Ollama Client 之前",
        "content": "**开始前请规划好 Ollama 设置、通过管道交给 shell 执行的助手，以及扩展所指向的端点。**",
        "items": [
          "olc 助手：据 [README](https://github.com/Shishir435/ollama-client)，olc 会以已配置好扩展访问权限的方式启动或复用 Ollama，因此无需手动设置 OLLAMA_ORIGINS；它需要 Node.js 22.12 或更高版本。",
          "管道交给 shell：olc 的安装命令会下载脚本并执行（macOS 和 Linux 用 curl，Windows 用 PowerShell）；README 建议固定版本时采用经验证的安装方式，因此请先阅读脚本。",
          "远程端点：据[隐私政策](https://www.ollamaclient.in/legal/privacy-policy/)，若把扩展指向远程端点，你的提示词数据会发往该端点；远程搜索服务商能看到你的查询。",
          "仅本地模式：据 README，工作区的「Local inference only」模式会拒绝标记为云端的模型，但本地代理仍可能转发请求，请使用可信的模型服务器。",
          "服务器暴露：README 警告不要在无认证的情况下把模型服务器暴露到互联网；olc --lan 选项会让 Ollama 对你的可信网络开放。"
        ],
        "note": "2026年12月25日查阅。同一天列出了 0.16.0 候选版作为预发布；本文查阅的稳定版为 0.15.5。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Ollama Client",
        "content": [
          "**从 Chrome 应用商店（Chrome、Edge、Brave）或 Firefox 附加组件安装扩展，然后连接本地服务器。** README 给出的默认端点是：Ollama 为 localhost 的 11434 端口，LM Studio 为 1234 端口，llama.cpp 为 8000 端口。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://www.ollamaclient.in)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Shishir435/ollama-client)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "下载链接会打开 Chrome 应用商店页面；README 还列出了 Firefox 附加组件页面。隐私政策没有写明公司或国家。硬件需求取决于所运行的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Ollama Client"
        ],
        "rows": [
          {
            "属性": "版本",
            "Ollama Client": "0.15.5"
          },
          {
            "属性": "最后更新",
            "Ollama Client": "2026年12月22日（版本 0.15.5）"
          },
          {
            "属性": "许可证",
            "Ollama Client": "MIT"
          },
          {
            "属性": "平台",
            "Ollama Client": "Chrome、Edge、Brave 和 Firefox"
          },
          {
            "属性": "价格",
            "Ollama Client": "免费；网站未标价"
          },
          {
            "属性": "开发者",
            "Ollama Client": "未注明（GitHub：Shishir435）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ollama Client 能做什么",
        "content": [
          "**Ollama Client 是一款为本地模型服务器添加聊天界面的浏览器扩展。** 官网列出多个服务商配置、保存在本地 SQLite 数据库中的带分支导航的多会话聊天，以及用于摘要、翻译和代码辅助的提示词模板。",
          "它还可上传文件用于检索（PDF、TXT、MD 和 DOCX），借助 GitHub 和 YouTube 辅助功能提取页面内容，朗读文本，并为支持工具的模型通过 SearXNG、Brave Search 或 Tavily 搜索网页。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Ollama Client 为本地服务器而设计，但也接受远程端点。**"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "内置后端",
            "项目说明": "Ollama、LM Studio、llama.cpp（llama-server）"
          },
          {
            "项目": "自定义服务商",
            "项目说明": "vLLM、LocalAI、KoboldCPP、OpenAI 兼容服务器、Anthropic"
          },
          {
            "项目": "文件与 RAG",
            "项目说明": "PDF、TXT、MD、DOCX"
          },
          {
            "项目": "网页搜索（可选）",
            "项目说明": "SearXNG、Brave Search、Tavily"
          },
          {
            "项目": "聊天存储",
            "项目说明": "本地（历史记录、文件和嵌入向量保存在本地）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据隐私政策，该扩展不运行自有分析、广告追踪器或遥测，据 README，使用本地服务商时一切留在本机。** 提示词会发往你配置的端点；使用相关功能时，页面内容和图片会包含在请求中。我们没有检查网络流量。"
        ],
        "items": [
          "政策列出聊天提示词与回复、会话元数据、可选的上传文件和页面内容以及本地诊断缓冲区，作为保存在设备上的数据；支持包在本地生成，不会自动上传。",
          "读取页面和标签页的功能需要浏览器权限；据 README，视频笔记需要页面访问权限，Firefox 标签组需要一项可选权限。",
          "隐私政策给出两个日期：2026年2月的生效日期和 2026年12月的最后更新日期，并未解释两者的差异。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client 与替代工具",
        "content": [
          "以下浏览器 AI 工具同样收录于目录。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Ollama Client",
            "适合场景": "想要带分支、文件和 RAG 的完整聊天客户端扩展",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Page Assist](/zh/local-llms/page-assist-review)",
            "适合场景": "想要适用于 Chrome 和 Firefox、可围绕当前页面聊天的侧边栏",
            "价格": "免费；MIT"
          },
          {
            "工具": "[PageGrok](/zh/power-local-llm/pagegrok-review)",
            "适合场景": "主要想在侧边栏中总结当前页面",
            "价格": "免费增值"
          },
          {
            "工具": "[BrowserOS](/zh/power-local-llm/browseros-review)",
            "适合场景": "想要内置 AI 的完整 Chromium 浏览器",
            "价格": "免费；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Ollama Client 免费吗？",
            "a": "该扩展以 MIT 许可开源，网站未标价。你添加的云端服务商或搜索服务可能另行收费。"
          },
          {
            "q": "能在 Firefox 中使用吗？",
            "a": "可以，据 README 需要 Firefox 114 或更高版本；Firefox 标签组需要一项可选权限，而 Chrome 直接支持。"
          },
          {
            "q": "它会把我的聊天发送到云端吗？",
            "a": "政策称没有强制的云端 API，也没有自有遥测；提示词只发往你配置的端点，因此使用本地服务器时会留在本机。我们没有通过网络测试验证。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Ollama Client 适合希望在浏览器内使用带文件和分支的完整聊天客户端的 Ollama、LM Studio 和 llama.cpp 用户。",
          "使用前请先阅读 olc 脚本再运行；若重视隐私，请让端点保持在本地；并注意 PromptQuorum 没有测试该扩展。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ollama Client 官网](https://www.ollamaclient.in) — 功能、服务商、隐私说明",
          "[隐私政策](https://www.ollamaclient.in/legal/privacy-policy/) — 保存的数据、遥测、远程端点",
          "[GitHub 仓库](https://github.com/Shishir435/ollama-client) — README：安装、olc、限制、许可证",
          "[GitHub 发布](https://github.com/Shishir435/ollama-client/releases) — 2026年12月22日的 0.15.5 版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Page Assist](/zh/local-llms/page-assist-review) — Chrome 和 Firefox 中面向本地模型的浏览器侧边栏。",
          "[PageGrok](/zh/power-local-llm/pagegrok-review) — 侧边栏中的页面摘要。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Ollama Client 리뷰: olc 도우미로 OLLAMA_ORIGINS 설정 생략",
    "seoTitle": "Ollama Client: olc로 환경변수 설정 생략",
    "intro": "[Ollama Client](https://www.ollamaclient.in)는 Chrome, Edge, Brave, Firefox 안에서 Ollama, LM Studio, llama.cpp의 로컬 모델과 대화하는 MIT 라이선스의 무료 브라우저 확장 프로그램입니다. README에는 환경 변수 OLLAMA_ORIGINS를 직접 설정하지 않아도 되는 명령줄 도우미 olc가 소개되어 있습니다. 이 리뷰는 웹사이트, 개인정보 처리방침, 저장소, 릴리스를 2026년 12월 25일에 확인한 내용에 근거하며 PromptQuorum은 확장 프로그램을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Ollama Client는 Ollama·LM Studio·llama.cpp용 무료 MIT 확장입니다. olc가 OLLAMA_ORIGINS 설정을 생략해 주며 한계를 확인했습니다.",
    "twitterDescription": "Ollama Client: 로컬 모델용 무료 브라우저 확장. olc가 OLLAMA_ORIGINS 설정을 생략해 줍니다. 출처만 확인했고 테스트하지 않았습니다.",
    "audience": "브라우저에서 채팅하려는 Ollama·LM Studio 사용자로, 설정 단계와 컴퓨터에 남는 데이터, 확장이 읽을 수 있는 범위를 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ollama client review",
    "targetKeywords": [
      "ollama client review",
      "ollama browser extension",
      "ollama chrome extension",
      "ollama firefox extension",
      "ollama_origins olc",
      "local llm browser chat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Ollama Client는 Ollama, LM Studio, llama.cpp의 로컬 모델과 대화하는 무료 오픈소스 브라우저 확장입니다.** **README의 명령줄 도우미 olc를 쓰면 OLLAMA_ORIGINS를 직접 설정하지 않아도 됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Ollama Client는 로컬 모델 전용입니까?",
        "answer": "아닙니다. Ollama, LM Studio, llama.cpp는 내장되어 있고 vLLM, LocalAI, KoboldCPP, OpenAI 호환 서버, Anthropic을 사용자 지정 제공업체로 추가할 수 있습니다. 원격 엔드포인트를 지정하면 개인정보 처리방침에 따라 프롬프트가 그곳으로 전송됩니다.",
        "bullets": [
          "MIT 라이선스이며 사이트에 가격 표기는 없고 필수 클라우드 API는 없다고 합니다.",
          "확인한 최신 릴리스: 0.15.5 (2026년 12월 22일 게시).",
          "Chrome, Edge, Brave는 116 이상, Firefox는 114 이상이 필요합니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Ollama Client 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Ollama Client 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ollama Client의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
            "text": "Ollama Client는 로컬 모델 서버에 브라우저 탭이나 사이드 패널의 채팅 화면을 제공하는 확장 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "브라우저 스토어에서 설치해 로컬 서버를 지정하면 파일이나 열려 있는 페이지를 맥락으로 삼아 채팅할 수 있습니다."
          }
        ],
        "items": [
          "내장 백엔드: Ollama, LM Studio, llama.cpp(llama-server). 사용자 지정 제공업체로 vLLM, LocalAI, KoboldCPP, Anthropic 등이 있습니다.",
          "설정: 선택형 olc가 OLLAMA_ORIGINS 수동 설정을 대신하며 Node.js 22.12 이상이 필요합니다.",
          "개인정보: 정책에 따르면 자체 분석, 광고 추적기, 텔레메트리가 없으며 로컬 제공업체를 쓰면 모든 것이 내 컴퓨터에 머뭅니다.",
          "한계: README에 따르면 접근 가능한 자막이 없는 동영상은 아직 텍스트로 옮길 수 없습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Ollama Client 설치 전에",
        "content": "**시작하기 전에 Ollama 설정, 셸로 파이프하는 도우미, 확장이 가리킬 엔드포인트를 미리 확인하십시오.**",
        "items": [
          "olc 도우미: [README](https://github.com/Shishir435/ollama-client)에 따르면 olc는 확장 접근이 미리 설정된 상태로 Ollama를 시작하거나 재사용하므로 OLLAMA_ORIGINS를 직접 설정할 필요가 없으며 Node.js 22.12 이상이 필요합니다.",
          "셸로 파이프: olc 설치 명령은 스크립트를 내려받아 실행합니다(macOS·Linux는 curl, Windows는 PowerShell). README는 버전을 고정할 때 검증된 설치를 권하므로 먼저 스크립트를 읽어 보십시오.",
          "원격 엔드포인트: [개인정보 처리방침](https://www.ollamaclient.in/legal/privacy-policy/)에 따르면 확장을 원격 엔드포인트로 지정하면 프롬프트 데이터가 그곳으로 전송되며, 원격 검색 제공업체는 검색어를 볼 수 있습니다.",
          "로컬 전용 모드: README에 따르면 워크스페이스의 「Local inference only」 모드는 클라우드로 표시된 모델을 거부하지만 로컬 프록시가 요청을 전달할 수 있으므로 신뢰할 수 있는 모델 서버를 쓰십시오.",
          "서버 노출: README는 인증 없이 모델 서버를 인터넷에 노출하지 말라고 경고하며, olc --lan 옵션은 Ollama를 신뢰하는 네트워크에 개방합니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 같은 날 0.16.0 릴리스 후보가 프리릴리스로 올라와 있었으며 여기서 확인한 안정 버전은 0.15.5입니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "Ollama Client 받기",
        "content": [
          "**Chrome 웹 스토어(Chrome, Edge, Brave) 또는 Firefox 부가 기능에서 확장을 설치한 뒤 로컬 서버에 연결합니다.** README의 기본 엔드포인트는 Ollama가 localhost 포트 11434, LM Studio가 포트 1234, llama.cpp가 포트 8000입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://www.ollamaclient.in)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://chromewebstore.google.com/detail/ollama-client-chat-with-l/bfaoaaogfcgomkjfbmfepbiijmciinjl)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.ollamaclient.in/legal/privacy-policy/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Shishir435/ollama-client)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Shishir435/ollama-client/releases)"
          }
        ],
        "note": "다운로드 링크는 Chrome 웹 스토어 페이지로 연결되며 README에는 Firefox 부가 기능 페이지도 나와 있습니다. 개인정보 처리방침에는 회사나 국가가 나와 있지 않습니다. 필요한 하드웨어는 실행하는 모델에 따라 다릅니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Ollama Client"
        ],
        "rows": [
          {
            "속성": "버전",
            "Ollama Client": "0.15.5"
          },
          {
            "속성": "마지막 업데이트",
            "Ollama Client": "2026년 12월 22일 (릴리스 0.15.5)"
          },
          {
            "속성": "라이선스",
            "Ollama Client": "MIT"
          },
          {
            "속성": "플랫폼",
            "Ollama Client": "Chrome, Edge, Brave, Firefox"
          },
          {
            "속성": "가격",
            "Ollama Client": "무료. 사이트에 가격 표기 없음"
          },
          {
            "속성": "개발사",
            "Ollama Client": "명시되지 않음(GitHub: Shishir435)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ollama Client의 기능",
        "content": [
          "**Ollama Client는 로컬 모델 서버에 채팅 화면을 더해 주는 브라우저 확장입니다.** 웹사이트는 여러 제공업체 프로필, 로컬 SQLite에 저장되는 분기 탐색형 멀티 채팅, 요약·번역·코드 지원용 프롬프트 템플릿을 소개합니다.",
          "또한 검색용 파일 업로드(PDF, TXT, MD, DOCX), GitHub·YouTube 도우미를 통한 페이지 내용 추출, 텍스트 음성 읽기, 도구를 지원하는 모델용 SearXNG·Brave Search·Tavily 웹 검색을 지원합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Ollama Client는 로컬 서버용으로 만들어졌지만 원격 엔드포인트도 받습니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "내장 백엔드",
            "프로젝트 설명": "Ollama, LM Studio, llama.cpp(llama-server)"
          },
          {
            "항목": "사용자 지정 제공업체",
            "프로젝트 설명": "vLLM, LocalAI, KoboldCPP, OpenAI 호환 서버, Anthropic"
          },
          {
            "항목": "파일과 RAG",
            "프로젝트 설명": "PDF, TXT, MD, DOCX"
          },
          {
            "항목": "웹 검색(선택)",
            "프로젝트 설명": "SearXNG, Brave Search, Tavily"
          },
          {
            "항목": "채팅 저장",
            "프로젝트 설명": "로컬(대화 기록, 파일, 임베딩을 로컬에 저장)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 확장은 자체 분석, 광고 추적기, 텔레메트리를 운영하지 않으며, README에 따르면 로컬 제공업체를 쓸 때 모든 것이 내 컴퓨터에 머뭅니다.** 프롬프트는 설정한 엔드포인트로 전송되며 해당 기능을 쓰면 페이지 내용과 이미지도 요청에 포함됩니다. 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "정책은 채팅 프롬프트와 응답, 세션 메타데이터, 선택적 업로드와 페이지 내용, 로컬 진단 버퍼를 기기에 보관되는 데이터로 들며, 지원용 번들은 로컬에서 만들어지고 자동으로 업로드되지 않습니다.",
          "페이지 읽기와 탭 기능에는 브라우저 권한이 필요하며, README에 따르면 동영상 노트에는 페이지 접근, Firefox 탭 그룹에는 선택 권한이 필요합니다.",
          "개인정보 처리방침에는 2026년 2월 시행일과 2026년 12월 최종 수정일 두 날짜가 있으며 그 차이는 설명되어 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Ollama Client와 대안 비교",
        "content": [
          "다음 브라우저용 AI 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Ollama Client",
            "이럴 때 선택": "분기, 파일, RAG를 갖춘 완전한 채팅 클라이언트를 확장으로 쓰고 싶을 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[Page Assist](/ko/local-llms/page-assist-review)",
            "이럴 때 선택": "열린 페이지에 대해 대화하는 Chrome·Firefox용 사이드바가 필요할 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[PageGrok](/ko/power-local-llm/pagegrok-review)",
            "이럴 때 선택": "주로 현재 페이지를 사이드 패널에서 요약하고 싶을 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[BrowserOS](/ko/power-local-llm/browseros-review)",
            "이럴 때 선택": "AI가 내장된 Chromium 브라우저 전체를 원할 때",
            "가격": "무료; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ollama Client는 무료입니까?",
            "a": "확장은 MIT 라이선스 오픈소스이며 사이트에 가격 표기는 없습니다. 추가하는 클라우드 제공업체나 검색 서비스는 별도로 요금을 청구할 수 있습니다."
          },
          {
            "q": "Firefox에서 동작합니까?",
            "a": "네, README에 따르면 Firefox 114 이상에서 동작합니다. Firefox 탭 그룹에는 선택 권한이 필요하지만 Chrome은 직접 지원합니다."
          },
          {
            "q": "내 채팅을 클라우드로 보냅니까?",
            "a": "정책에 따르면 필수 클라우드 API와 자체 텔레메트리가 없으며 프롬프트는 설정한 엔드포인트로만 가므로 로컬 서버를 쓰면 내 컴퓨터에 머뭅니다. 네트워크 테스트로 확인하지는 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Ollama Client는 파일과 분기를 갖춘 완전한 채팅 클라이언트를 브라우저 안에서 쓰고 싶은 Ollama, LM Studio, llama.cpp 사용자에게 맞습니다.",
          "의존하기 전에 olc 스크립트를 실행 전에 읽고, 개인정보가 중요하면 엔드포인트를 로컬로 유지하며, PromptQuorum이 확장을 테스트하지 않았다는 점을 유념하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ollama Client 웹사이트](https://www.ollamaclient.in) — 기능, 제공업체, 개인정보 관련 설명",
          "[개인정보 처리방침](https://www.ollamaclient.in/legal/privacy-policy/) — 보관 데이터, 텔레메트리, 원격 엔드포인트",
          "[GitHub 저장소](https://github.com/Shishir435/ollama-client) — README: 설치, olc, 한계, 라이선스",
          "[GitHub 릴리스](https://github.com/Shishir435/ollama-client/releases) — 2026년 12월 22일자 릴리스 0.15.5"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Page Assist](/ko/local-llms/page-assist-review) — Chrome·Firefox에서 로컬 모델을 쓰는 브라우저 사이드바.",
          "[PageGrok](/ko/power-local-llm/pagegrok-review) — 사이드 패널의 페이지 요약.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
