// Witsy Review: AGPL-3.0 desktop AI assistant and MCP client; no upstream update since 2026-04-23 (stale warning ON)
// Slug: witsy-review
// Facts read 2026-12-21 from github.com/Kochava-Studios/witsy (README, CHANGELOG, LICENSE, releases, API, source), github.com/nbonamy/witsy and the Homebrew cask API.
// Not hands-on tested, no network capture. No privacy policy or imprint was found. witsyai.com redirects to the GitHub repository.
// Companion to: jan-review, cherry-studio-ai-desktop-client-2026, chatbox-review, anythingllm-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-en.webp",
    "title": "Witsy Review: MCP Tools With Ollama and Almost Any LLM",
    "seoTitle": "Witsy Review: MCP Tools With Ollama and Cloud Models",
    "intro": "⚠️ **No update since April 23, 2026: Witsy has had no push to its repository for more than six months, and its latest release (3.5.2) is from March 4, 2026. It may be unmaintained. Check the project before relying on it.** This review covers what the app does, which parts can run on your computer and how it compares.",
    "metaDescription": "Witsy is a free desktop assistant that, per its README, runs MCP servers with almost any LLM, including local Ollama models. Setup and alternatives.",
    "twitterDescription": "Witsy runs MCP servers with almost any LLM, its README says, including local Ollama models, and works inside other apps by shortcut.",
    "audience": "Desktop users who want one app for local and cloud models plus MCP tools, and who accept the risk of a project that has gone quiet.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "witsy review",
      "witsy app",
      "desktop ai assistant",
      "mcp client desktop",
      "ollama desktop client"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Witsy lets you use MCP tools with almost any language model, its README says, including free local models through Ollama.** It is an open-source desktop assistant for Windows, macOS and Linux that also works inside other applications by keyboard shortcut. ⚠️ **No update since April 23, 2026: the latest release (3.5.2) is from March 4, 2026, so Witsy may be unmaintained. Check the project before relying on it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Witsy run with local models only?",
        "answer": "Partly by design: chat can use Ollama or LM Studio, which run models on your computer. Witsy itself is not a model runtime, and several features depend on online services.",
        "bullets": [
          "AGPL-3.0 licence and no charge for the app; cloud providers bill your own API key.",
          "Installers for Windows, macOS and Linux.",
          "Quiet since spring 2026: weigh that before adopting it."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Witsy",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Witsy",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-witsy"
      },
      {
        "label": "Local or Cloud",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Maintenance",
        "anchor": "maintenance"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Witsy is a desktop app that puts many AI providers, local and cloud, behind one interface."
          },
          {
            "type": "plain-terms",
            "text": "You point it at a model, on your machine or online, and use it in a chat window or directly inside other programs."
          }
        ],
        "items": [
          "Prompt Anywhere and AI Commands work on text in other applications through keyboard shortcuts.",
          "MCP servers can be used with the models you connect.",
          "You can chat with your own documents.",
          "Voice features include dictation and read-aloud.",
          "The code now lives in the Kochava-Studios organisation on GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review is based on the repository and its source files."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Witsy",
        "content": [
          "**Download the installer for your system from the GitHub release page, or use Homebrew on macOS.** To use local models, install Ollama or LM Studio separately and select it in Witsy."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[witsyai.com](https://witsyai.com)"
          },
          {
            "Item": "Source code",
            "Link": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "Item": "macOS",
            "Link": "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "Item": "Windows",
            "Link": "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "Item": "Linux",
            "Link": "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "Item": "Homebrew (macOS)",
            "Link": "`brew install --cask witsy`"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com redirects to the GitHub repository, so there is no separate product website, and no privacy policy was found. The Homebrew cask requires macOS 12 or newer."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Witsy",
        "content": [
          "**The order follows the [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "Download the installer from the [3.5.2 release](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2), or on macOS run `brew install --cask witsy`.",
          "For local chat, install Ollama or LM Studio and download a model there.",
          "For cloud models, enter your own API key for each provider in Witsy.",
          "Try Prompt Anywhere in a text field with `Shift+Control+Space`.",
          "Select text in any app and press `Alt+Control+Space` for AI commands."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Witsy"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Witsy": "3.5.2 (March 4, 2026)"
          },
          {
            "Attribute": "Last updated",
            "Witsy": "April 23, 2026 (stale)"
          },
          {
            "Attribute": "Licence",
            "Witsy": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Runs models itself",
            "Witsy": "No; connects to providers"
          },
          {
            "Attribute": "Ollama and LM Studio",
            "Witsy": "Yes"
          },
          {
            "Attribute": "OpenAI-compatible endpoints",
            "Witsy": "Yes"
          },
          {
            "Attribute": "MCP support",
            "Witsy": "Yes"
          },
          {
            "Attribute": "Chat with your files",
            "Witsy": "Yes"
          },
          {
            "Attribute": "Voice input and output",
            "Witsy": "Yes"
          },
          {
            "Attribute": "Price",
            "Witsy": "Free; cloud APIs bill you"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Platforms:** Release 3.5.2 ships builds for macOS (Apple Silicon and Intel), Windows (x64, ARM64) and Linux (x64).",
          "**Download size:** about 300 MB to 570 MB, depending on the package.",
          "**Local models:** the README gives no RAM or GPU minimum; it depends on the model you run in Ollama or LM Studio.",
          "**Local Whisper:** needs a download of large model files."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "What Witsy Does",
        "content": [
          "**Witsy combines a chat window with system-wide shortcuts for writing and editing with a language model.** The README lists chat with vision models, a scratchpad, saved expert prompts, long-term memory, agents, and image and video generation through online providers.",
          "Document chat indexes your files into a repository that a conversation can search, with embeddings from OpenAI, Ollama or, since 3.5.2, LM Studio. A local HTTP API and a command-line client let scripts use the running app."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "What Runs Locally and What Does Not",
        "content": [
          "**Local use is possible for chat, document embeddings and dictation, but it is a choice you make in the settings.**"
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Chat",
            "Where it runs": "Your computer with Ollama or LM Studio; otherwise the chosen cloud provider"
          },
          {
            "Function": "Document embeddings",
            "Where it runs": "Ollama or LM Studio locally, or OpenAI"
          },
          {
            "Function": "Dictation",
            "Where it runs": "Local Whisper (model download) or an online speech service"
          },
          {
            "Function": "Read-aloud",
            "Where it runs": "The README lists only online voice providers"
          },
          {
            "Function": "Image and video generation",
            "Where it runs": "Mostly online providers; Stable Diffusion WebUI is listed for images"
          },
          {
            "Function": "Web search",
            "Where it runs": "Online"
          }
        ],
        "items": [
          "The source code sets the app's update check against update.electronjs.org.",
          "MCP servers, code execution and computer-use features act on your system or on outside services, so review what you enable.",
          "The HTTP API listens on localhost by default."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Write in place.** `Shift+Control+Space` opens a prompt and inserts the answer into the app you are in.",
          "**Rework selected text.** `Alt+Control+Space` runs an AI command on your selection.",
          "**Ask your files.** Create a document repository, add documents and attach it to a chat.",
          "**Script it.** The local HTTP API listens on port 8090 by default."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "Maintenance Status",
        "content": [
          "**The latest commit on the main branch is from April 9, 2026, and nothing has been released since 3.5.2.** The changelog shows a 3.6.0 marked as work in progress.",
          "The repository moved: a commit of April 8, 2026 titled \"relocation\" switched the project's links to Kochava-Studios, whose GitHub profile describes it as the research and development arm of Kochava, Inc. The repository is not archived.",
          "The old address, nbonamy/witsy, now shows a banner for a different product, Korus, described there as from the creator of Witsy. PromptQuorum found no statement there or in the current README about Witsy's future."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**No key, no cloud model.** Cloud providers need your own API key.",
          "**Documents without an embedding model.** OpenAI embeddings need a key; Ollama needs an embedding model.",
          "**Wrong API port.** If 8090 is busy, Witsy takes the next free one; the tray menu shows it.",
          "**Exposing the API.** The HTTP server is local by default; add authentication before any external access."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy vs. Alternatives",
        "content": [
          "These desktop chat apps are also listed in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Witsy",
            "Pick it when": "You want system-wide writing shortcuts and MCP, and accept the quiet project",
            "Price": "Free"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want the app to run models itself",
            "Price": "Free"
          },
          {
            "App": "[Cherry Studio](/local-llms/cherry-studio-ai-desktop-client)",
            "Pick it when": "You want another AGPL desktop client for many providers",
            "Price": "Free"
          },
          {
            "App": "[Chatbox](/local-llms/chatbox-review)",
            "Pick it when": "You want a GPL-licensed chat client",
            "Price": "Free"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "Document chat is your main job",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Witsy abandoned?",
            "a": "The project has not said so. It is inactive by date, which is why this page carries a warning."
          },
          {
            "q": "Do I need an API key?",
            "a": "Only for cloud providers and online services. The README presents Ollama as the free local route."
          },
          {
            "q": "Can I still install it?",
            "a": "The 3.5.2 release files and the Homebrew cask were both listed when this page was checked. An app that gets no updates also gets no new security fixes."
          },
          {
            "q": "What does the AGPL-3.0 licence mean for me?",
            "a": "You can use and study the code. If you modify it and offer it to others, including over a network, the licence requires you to share your source. Read the licence text for your case."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Witsy covers a wide range in one desktop app: local and cloud providers, MCP, document chat and system-wide shortcuts.",
          "The main reservation is maintenance: with no update since April 2026, fixes and support for newer models or APIs may not arrive. For a new setup, look at an actively updated alternative first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — features, providers, install and HTTP API.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — version, date and installer files.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — changes per version.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — licence text.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — update check address.",
          "[Commit history](https://github.com/Kochava-Studios/witsy/commits/main) — repository activity and relocation.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — old repository address.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — macOS package and version.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — organisation description."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — desktop, mobile and web chat apps side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "MCP tools with almost any LLM, including local Ollama models",
      "fact": "The README says Witsy lets you run MCP servers with virtually any LLM and that Ollama can run models locally for free.",
      "sourceUrl": "https://github.com/Kochava-Studios/witsy#what-is-witsy",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/Kochava-Studios/witsy"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-de.webp",
    "title": "Witsy Review: MCP-Werkzeuge mit Ollama und fast jedem LLM",
    "seoTitle": "Witsy Review: MCP-Tools mit Ollama und Cloud-Modellen",
    "intro": "⚠️ **Kein Update seit dem 23. April 2026: Im Repository von Witsy gab es seit mehr als sechs Monaten keinen Push, die neueste Version (3.5.2) stammt vom 4. März 2026. Möglicherweise wird das Projekt nicht mehr gepflegt. Prüfen Sie es, bevor Sie sich darauf verlassen.** Diese Rezension zeigt, was die App kann, welche Teile auf Ihrem Rechner laufen können und wie sie im Vergleich dasteht.",
    "metaDescription": "Witsy ist ein kostenloser Desktop-Assistent, der laut README MCP-Server mit fast jedem LLM nutzt, auch mit lokalen Ollama-Modellen.",
    "twitterDescription": "Witsy nutzt laut README MCP-Server mit fast jedem LLM, auch mit lokalen Ollama-Modellen, und arbeitet per Tastenkürzel in anderen Apps.",
    "audience": "Desktop-Nutzer, die eine App für lokale und Cloud-Modelle samt MCP-Werkzeugen wollen und das Risiko eines ruhenden Projekts akzeptieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "witsy test",
      "witsy app",
      "desktop ki assistent",
      "mcp client desktop",
      "ollama desktop client"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Witsy nutzen Sie laut README MCP-Werkzeuge mit fast jedem Sprachmodell, auch mit kostenlosen lokalen Modellen über Ollama.** Der quelloffene Desktop-Assistent für Windows, macOS und Linux arbeitet per Tastenkürzel auch in anderen Programmen. ⚠️ **Seit dem 23. April 2026 kein Update: Das neueste Release (3.5.2) stammt vom 4. März 2026, Witsy wird womöglich nicht mehr gepflegt. Prüfen Sie das Projekt, bevor Sie sich darauf verlassen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Witsy nur mit lokalen Modellen arbeiten?",
        "answer": "Teilweise: Der Chat kann Ollama oder LM Studio nutzen, die Modelle auf Ihrem Rechner ausführen. Witsy selbst führt keine Sprachmodelle aus, und mehrere Funktionen hängen von Online-Diensten ab.",
        "bullets": [
          "AGPL-3.0-Lizenz, die App kostet nichts; Cloud-Anbieter rechnen über Ihren eigenen API-Schlüssel ab.",
          "Installer für Windows, macOS und Linux.",
          "Seit dem Frühjahr 2026 still: Das sollten Sie vor dem Einsatz abwägen."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Witsy holen",
        "anchor": "get-it"
      },
      {
        "label": "Witsy einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-witsy"
      },
      {
        "label": "Lokal oder Cloud",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Pflegestand",
        "anchor": "maintenance"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "Witsy ist eine Desktop-App, die viele lokale und Cloud-KI-Anbieter in einer Oberfläche bündelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden ein Modell, auf Ihrem Rechner oder online, und nutzen es im Chatfenster oder direkt in anderen Programmen."
          }
        ],
        "items": [
          "Prompt Anywhere und AI Commands arbeiten per Tastenkürzel mit Text in anderen Anwendungen.",
          "MCP-Server lassen sich mit den angebundenen Modellen nutzen.",
          "Sie können mit eigenen Dokumenten chatten.",
          "Zu den Sprachfunktionen gehören Diktat und Vorlesen.",
          "Der Code liegt jetzt in der GitHub-Organisation Kochava-Studios."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst ausprobiert: Diese Rezension stützt sich auf das Repository und seine Quelldateien."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Witsy holen",
        "content": [
          "**Laden Sie den Installer für Ihr System von der GitHub-Release-Seite, unter macOS geht auch Homebrew.** Für lokale Modelle installieren Sie Ollama oder LM Studio separat und wählen den Anbieter in Witsy aus."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[witsyai.com](https://witsyai.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "Angebot": "macOS",
            "Link": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "Angebot": "Windows",
            "Link": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "Angebot": "Linux",
            "Link": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "Angebot": "Homebrew (macOS)",
            "Link": "`brew install --cask witsy`"
          },
          {
            "Angebot": "Versionen",
            "Link": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com leitet auf das GitHub-Repository weiter, eine eigene Produktwebsite gibt es also nicht, und eine Datenschutzerklärung wurde nicht gefunden. Das Homebrew-Paket verlangt macOS 12 oder neuer."
      },
      "setup": {
        "id": "setup",
        "title": "Witsy einrichten",
        "content": [
          "**Die Reihenfolge folgt der [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "Installer aus dem [Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) laden oder unter macOS `brew install --cask witsy` ausführen.",
          "Für lokalen Chat Ollama oder LM Studio installieren und dort ein Modell laden.",
          "Für Cloud-Modelle in Witsy je Anbieter den eigenen API-Schlüssel eintragen.",
          "Prompt Anywhere in einem Textfeld mit `Shift+Control+Space` ausprobieren.",
          "Text in einer App markieren und für KI-Befehle `Alt+Control+Space` drücken."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Witsy"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Witsy": "3.5.2 (4. März 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "Witsy": "23. April 2026 (veraltet)"
          },
          {
            "Merkmal": "Lizenz",
            "Witsy": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Führt Modelle selbst aus",
            "Witsy": "Nein; verbindet sich mit Anbietern"
          },
          {
            "Merkmal": "Ollama und LM Studio",
            "Witsy": "Ja"
          },
          {
            "Merkmal": "OpenAI-kompatible Endpunkte",
            "Witsy": "Ja"
          },
          {
            "Merkmal": "MCP-Unterstützung",
            "Witsy": "Ja"
          },
          {
            "Merkmal": "Chat mit eigenen Dateien",
            "Witsy": "Ja"
          },
          {
            "Merkmal": "Spracheingabe und -ausgabe",
            "Witsy": "Ja"
          },
          {
            "Merkmal": "Preis",
            "Witsy": "Kostenlos; Cloud-APIs kosten"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "items": [
          "**Plattformen:** Release 3.5.2 liefert Builds für macOS (Apple Silicon und Intel), Windows (x64, ARM64) und Linux (x64).",
          "**Downloadgröße:** je nach Paket etwa 300 bis 570 MB.",
          "**Lokale Modelle:** Die README nennt kein RAM- oder GPU-Minimum; es hängt vom Modell in Ollama oder LM Studio ab.",
          "**Lokales Whisper:** erfordert den Download großer Modelldateien."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Was Witsy kann",
        "content": [
          "**Witsy verbindet ein Chatfenster mit systemweiten Tastenkürzeln zum Schreiben und Bearbeiten mit einem Sprachmodell.** Die README nennt Chat mit Bildverständnis, ein Scratchpad, gespeicherte Experten-Prompts, Langzeitgedächtnis, Agenten sowie Bild- und Videoerzeugung über Online-Anbieter.",
          "Für den Dokumentenchat indexiert die App Ihre Dateien in einem Repository, das eine Unterhaltung durchsuchen kann; die Embeddings kommen von OpenAI, Ollama oder seit 3.5.2 von LM Studio. Über eine lokale HTTP-API und einen Kommandozeilen-Client können Skripte die laufende App nutzen."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Was lokal läuft und was nicht",
        "content": [
          "**Chat, Dokument-Embeddings und Diktat lassen sich lokal betreiben, das müssen Sie aber in den Einstellungen so wählen.**"
        ],
        "columns": [
          "Funktion",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Funktion": "Chat",
            "Wo sie läuft": "Auf Ihrem Rechner mit Ollama oder LM Studio; sonst beim gewählten Cloud-Anbieter"
          },
          {
            "Funktion": "Dokument-Embeddings",
            "Wo sie läuft": "Lokal mit Ollama oder LM Studio, oder über OpenAI"
          },
          {
            "Funktion": "Diktat",
            "Wo sie läuft": "Lokales Whisper (Modell-Download) oder ein Online-Sprachdienst"
          },
          {
            "Funktion": "Vorlesen",
            "Wo sie läuft": "Die README nennt nur Online-Stimmanbieter"
          },
          {
            "Funktion": "Bild- und Videoerzeugung",
            "Wo sie läuft": "Überwiegend Online-Anbieter; für Bilder ist Stable Diffusion WebUI genannt"
          },
          {
            "Funktion": "Websuche",
            "Wo sie läuft": "Online"
          }
        ],
        "items": [
          "Laut Quellcode prüft die App Updates über update.electronjs.org.",
          "MCP-Server, Codeausführung und Computer-Use greifen auf Ihr System oder externe Dienste zu; prüfen Sie, was Sie aktivieren.",
          "Die HTTP-API lauscht standardmäßig nur auf localhost."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Direkt schreiben.** `Shift+Control+Space` öffnet ein Eingabefenster und fügt die Antwort in Ihre App ein.",
          "**Markierten Text bearbeiten.** `Alt+Control+Space` startet einen KI-Befehl auf der Auswahl.",
          "**Eigene Dateien befragen.** Dokumentensammlung anlegen, Dateien hinzufügen und mit dem Chat verbinden.",
          "**Per Skript nutzen.** Die lokale HTTP-API lauscht standardmäßig auf Port 8090."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "Pflegestand",
        "content": [
          "**Der neueste Commit im Hauptzweig stammt vom 9. April 2026, und seit 3.5.2 ist keine Version erschienen.** Das Changelog führt eine 3.6.0 als in Arbeit.",
          "Das Repository ist umgezogen: Ein Commit vom 8. April 2026 mit dem Titel „relocation“ stellte die Projektlinks auf Kochava-Studios um, laut eigenem GitHub-Profil die Forschungs- und Entwicklungsabteilung von Kochava, Inc. Das Repository ist nicht archiviert.",
          "Die alte Adresse nbonamy/witsy zeigt heute ein Banner für ein anderes Produkt, Korus, dort beschrieben als vom Schöpfer von Witsy. PromptQuorum fand weder dort noch in der aktuellen README eine Aussage zur Zukunft von Witsy."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ohne Schlüssel kein Cloud-Modell.** Cloud-Anbieter brauchen Ihren API-Schlüssel.",
          "**Dokumente ohne Embedding-Modell.** OpenAI-Embeddings brauchen einen Schlüssel, Ollama ein Embedding-Modell.",
          "**Falscher API-Port.** Ist 8090 belegt, nimmt Witsy den nächsten freien; das Tray-Menü zeigt ihn.",
          "**API freigeben.** Der HTTP-Server ist standardmäßig lokal; vor externem Zugriff Authentifizierung ergänzen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy im Vergleich",
        "content": [
          "Diese Desktop-Chat-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "App",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Witsy",
            "Sinnvoll, wenn": "Sie systemweite Schreibkürzel und MCP wollen und das ruhende Projekt akzeptieren",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Sinnvoll, wenn": "die App Modelle selbst ausführen soll",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Cherry Studio](/de/local-llms/cherry-studio-ai-desktop-client)",
            "Sinnvoll, wenn": "Sie einen weiteren AGPL-Client für viele Anbieter suchen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Chatbox](/de/local-llms/chatbox-review)",
            "Sinnvoll, wenn": "Sie einen Chat-Client unter GPL wollen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "der Dokumentenchat im Mittelpunkt steht",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Witsy aufgegeben?",
            "a": "Das Projekt hat das nicht erklärt. Nach den Daten ruht es, deshalb steht hier eine Warnung."
          },
          {
            "q": "Brauche ich einen API-Schlüssel?",
            "a": "Nur für Cloud-Anbieter und Online-Dienste. Die README nennt Ollama als kostenlosen lokalen Weg."
          },
          {
            "q": "Kann man es noch installieren?",
            "a": "Die Dateien von 3.5.2 und das Homebrew-Paket waren beim Prüfen dieser Seite beide gelistet. Eine App ohne Updates erhält auch keine neuen Sicherheitskorrekturen."
          },
          {
            "q": "Was bedeutet die AGPL-3.0 für mich?",
            "a": "Sie dürfen den Code nutzen und studieren. Wenn Sie ihn ändern und anderen anbieten, auch über ein Netzwerk, verlangt die Lizenz die Offenlegung Ihres Quellcodes. Lesen Sie für Ihren Fall den Lizenztext."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Witsy deckt in einer Desktop-App viel ab: lokale und Cloud-Anbieter, MCP, Dokumentenchat und systemweite Kürzel.",
          "Der wichtigste Vorbehalt ist die Pflege: Ohne Update seit April 2026 kommen Korrekturen und Unterstützung für neuere Modelle oder APIs möglicherweise nicht mehr. Für eine neue Einrichtung sehen Sie sich zuerst eine aktiv gepflegte Alternative an."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — Funktionen, Anbieter, Installation und HTTP-API.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — Version, Datum und Installationsdateien.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — Änderungen je Version.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — Lizenztext.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — Adresse der Update-Prüfung.",
          "[Commit-Verlauf](https://github.com/Kochava-Studios/witsy/commits/main) — Aktivität und Umzug des Repositorys.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — alte Repository-Adresse.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — macOS-Paket und Version.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — Beschreibung der Organisation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Desktop-, Mobil- und Web-Chat-Apps nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-es.webp",
    "title": "Reseña de Witsy: herramientas MCP con Ollama y casi cualquier LLM",
    "seoTitle": "Reseña Witsy: herramientas MCP con Ollama y la nube",
    "intro": "⚠️ **Sin actualizaciones desde el 23 de abril de 2026: el repositorio de Witsy no ha recibido ningún envío en más de seis meses y su última versión (3.5.2) es del 4 de marzo de 2026. Puede que el proyecto ya no se mantenga. Revísalo antes de depender de él.** Este análisis explica qué hace la app, qué partes pueden ejecutarse en tu equipo y cómo se compara.",
    "metaDescription": "Witsy es un asistente de escritorio gratuito que, según su README, usa servidores MCP con casi cualquier LLM, también modelos locales de Ollama.",
    "twitterDescription": "Según su README, Witsy usa servidores MCP con casi cualquier LLM, incluidos modelos locales de Ollama, y actúa dentro de otras apps.",
    "audience": "Usuarios de escritorio que quieren una sola app para modelos locales y en la nube con herramientas MCP y aceptan el riesgo de un proyecto parado.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "análisis witsy",
      "witsy app",
      "asistente de ia de escritorio",
      "cliente mcp de escritorio",
      "cliente ollama escritorio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según su README, Witsy permite usar herramientas MCP con casi cualquier modelo de lenguaje, incluidos modelos locales gratuitos con Ollama.** Es un asistente de escritorio de código abierto para Windows, macOS y Linux que también actúa en otras aplicaciones con atajos de teclado. ⚠️ **Sin actualizaciones desde el 23 de abril de 2026: la última versión (3.5.2) es del 4 de marzo de 2026, así que Witsy puede estar sin mantenimiento. Revisa el proyecto antes de depender de él.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Witsy funcionar solo con modelos locales?",
        "answer": "En parte: el chat puede usar Ollama o LM Studio, que ejecutan los modelos en tu equipo. Witsy no ejecuta modelos de lenguaje por sí mismo y varias funciones dependen de servicios en línea.",
        "bullets": [
          "Licencia AGPL-3.0 y sin coste por la app; los proveedores en la nube cobran a tu clave de API.",
          "Instaladores para Windows, macOS y Linux.",
          "Sin movimiento desde la primavera de 2026: tenlo en cuenta antes de adoptarlo."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Witsy",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Witsy",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-witsy"
      },
      {
        "label": "Local o nube",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Mantenimiento",
        "anchor": "maintenance"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Witsy es una app de escritorio que reúne muchos proveedores de IA, locales y en la nube, en una sola interfaz."
          },
          {
            "type": "plain-terms",
            "text": "Le indicas un modelo, en tu equipo o en línea, y lo usas en una ventana de chat o directamente dentro de otros programas."
          }
        ],
        "items": [
          "Prompt Anywhere y AI Commands trabajan con texto de otras aplicaciones mediante atajos de teclado.",
          "Los servidores MCP pueden usarse con los modelos conectados.",
          "Puedes chatear con tus propios documentos.",
          "Las funciones de voz incluyen dictado y lectura en voz alta.",
          "El código está ahora en la organización Kochava-Studios de GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sin prueba práctica: esta reseña se basa en el repositorio y su código fuente."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Witsy",
        "content": [
          "**Descarga el instalador para tu sistema desde la página de la versión en GitHub o usa Homebrew en macOS.** Para usar modelos locales, instala Ollama o LM Studio por separado y selecciónalo en Witsy."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[witsyai.com](https://witsyai.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "[Versión 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[Versión 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "Elemento": "Linux",
            "Enlace": "[Versión 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "Elemento": "Homebrew (macOS)",
            "Enlace": "`brew install --cask witsy`"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com redirige al repositorio de GitHub, así que no hay una web de producto aparte, y no se encontró política de privacidad. El paquete de Homebrew requiere macOS 12 o posterior."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Witsy",
        "content": [
          "**El orden sigue el [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "Descarga el instalador de la [versión 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) o, en macOS, ejecuta `brew install --cask witsy`.",
          "Para chat local, instala Ollama o LM Studio y descarga allí un modelo.",
          "Para modelos en la nube, introduce tu clave de API de cada proveedor en Witsy.",
          "Prueba Prompt Anywhere en un campo de texto con `Shift+Control+Space`.",
          "Selecciona texto en cualquier app y pulsa `Alt+Control+Space` para los comandos de IA."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Witsy"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Witsy": "3.5.2 (4 de marzo de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Witsy": "23 de abril de 2026 (desactualizado)"
          },
          {
            "Atributo": "Licencia",
            "Witsy": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Ejecuta modelos por sí mismo",
            "Witsy": "No; se conecta a proveedores"
          },
          {
            "Atributo": "Ollama y LM Studio",
            "Witsy": "Sí"
          },
          {
            "Atributo": "Puntos de acceso compatibles con OpenAI",
            "Witsy": "Sí"
          },
          {
            "Atributo": "Compatibilidad MCP",
            "Witsy": "Sí"
          },
          {
            "Atributo": "Chat con tus archivos",
            "Witsy": "Sí"
          },
          {
            "Atributo": "Entrada y salida de voz",
            "Witsy": "Sí"
          },
          {
            "Atributo": "Precio",
            "Witsy": "Gratis; las API en la nube cobran"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Plataformas:** la versión 3.5.2 incluye compilaciones para macOS (Apple Silicon e Intel), Windows (x64, ARM64) y Linux (x64).",
          "**Tamaño de descarga:** entre unos 300 y 570 MB según el paquete.",
          "**Modelos locales:** el README no fija RAM ni GPU mínimas; depende del modelo que ejecutes en Ollama o LM Studio.",
          "**Whisper local:** requiere descargar archivos de modelo grandes."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Qué hace Witsy",
        "content": [
          "**Witsy combina una ventana de chat con atajos globales para escribir y editar con un modelo de lenguaje.** El README enumera chat con modelos de visión, un bloc de trabajo, prompts de experto guardados, memoria a largo plazo, agentes y generación de imagen y vídeo mediante proveedores en línea.",
          "El chat con documentos indexa tus archivos en un repositorio que la conversación puede consultar, con embeddings de OpenAI, Ollama o, desde la 3.5.2, LM Studio. Una API HTTP local y un cliente de línea de comandos permiten que los scripts usen la app en ejecución."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Qué se ejecuta en local y qué no",
        "content": [
          "**El chat, los embeddings de documentos y el dictado pueden funcionar en local, pero hay que elegirlo en los ajustes.**"
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Chat",
            "Dónde se ejecuta": "En tu equipo con Ollama o LM Studio; si no, en el proveedor en la nube elegido"
          },
          {
            "Función": "Embeddings de documentos",
            "Dónde se ejecuta": "En local con Ollama o LM Studio, o con OpenAI"
          },
          {
            "Función": "Dictado",
            "Dónde se ejecuta": "Whisper local (descarga del modelo) o un servicio de voz en línea"
          },
          {
            "Función": "Lectura en voz alta",
            "Dónde se ejecuta": "El README solo cita proveedores de voz en línea"
          },
          {
            "Función": "Generación de imagen y vídeo",
            "Dónde se ejecuta": "Sobre todo proveedores en línea; para imágenes figura Stable Diffusion WebUI"
          },
          {
            "Función": "Búsqueda web",
            "Dónde se ejecuta": "En línea"
          }
        ],
        "items": [
          "Según el código fuente, la app busca actualizaciones en update.electronjs.org.",
          "Los servidores MCP, la ejecución de código y el uso del ordenador actúan sobre tu sistema o sobre servicios externos: revisa lo que activas.",
          "La API HTTP escucha en localhost por defecto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Escribir donde estás.** `Shift+Control+Space` abre un cuadro e inserta la respuesta en tu app.",
          "**Reescribir una selección.** `Alt+Control+Space` ejecuta un comando de IA sobre el texto.",
          "**Preguntar a tus archivos.** Crea un repositorio de documentos, añádelos y conéctalo al chat.",
          "**Automatizar.** La API HTTP local escucha en el puerto 8090 por defecto."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "Estado de mantenimiento",
        "content": [
          "**El último commit de la rama principal es del 9 de abril de 2026 y no se ha publicado nada desde la 3.5.2.** El registro de cambios muestra una 3.6.0 marcada como en desarrollo.",
          "El repositorio se trasladó: un commit del 8 de abril de 2026 titulado «relocation» cambió los enlaces del proyecto a Kochava-Studios, que su perfil de GitHub describe como la división de investigación y desarrollo de Kochava, Inc. El repositorio no está archivado.",
          "La dirección antigua, nbonamy/witsy, muestra ahora un banner de otro producto, Korus, descrito allí como del creador de Witsy. PromptQuorum no encontró ni allí ni en el README actual ninguna declaración sobre el futuro de Witsy."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Sin clave no hay modelo en la nube.** Los proveedores exigen tu clave de API.",
          "**Documentos sin modelo de embeddings.** Los de OpenAI piden clave; Ollama necesita un modelo de embeddings.",
          "**Puerto equivocado.** Si 8090 está ocupado, Witsy usa el siguiente; el menú de la bandeja lo muestra.",
          "**Exponer la API.** El servidor HTTP es local por defecto; añade autenticación antes de abrirlo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy frente a alternativas",
        "content": [
          "Estas apps de chat de escritorio también están en el directorio."
        ],
        "columns": [
          "App",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "App": "Witsy",
            "Elígela si": "quieres atajos de escritura globales y MCP y aceptas un proyecto parado",
            "Precio": "Gratis"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "quieres que la app ejecute los modelos",
            "Precio": "Gratis"
          },
          {
            "App": "[Cherry Studio](/es/local-llms/cherry-studio-ai-desktop-client)",
            "Elígela si": "buscas otro cliente AGPL para muchos proveedores",
            "Precio": "Gratis"
          },
          {
            "App": "[Chatbox](/es/local-llms/chatbox-review)",
            "Elígela si": "quieres un cliente de chat con licencia GPL",
            "Precio": "Gratis"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "tu tarea principal es chatear con documentos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Está abandonado Witsy?",
            "a": "El proyecto no lo ha dicho. Por las fechas está inactivo, y por eso esta página lleva un aviso."
          },
          {
            "q": "¿Necesito una clave de API?",
            "a": "Solo para proveedores en la nube y servicios en línea. El README presenta Ollama como la vía local gratuita."
          },
          {
            "q": "¿Todavía se puede instalar?",
            "a": "Los archivos de la 3.5.2 y el paquete de Homebrew figuraban al revisar esta página. Una app sin actualizaciones tampoco recibe nuevas correcciones de seguridad."
          },
          {
            "q": "¿Qué implica la licencia AGPL-3.0?",
            "a": "Puedes usar y estudiar el código. Si lo modificas y lo ofreces a otros, también a través de una red, la licencia te obliga a compartir tu código fuente. Lee el texto de la licencia para tu caso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Witsy abarca mucho en una sola app de escritorio: proveedores locales y en la nube, MCP, chat con documentos y atajos globales.",
          "La principal reserva es el mantenimiento: sin actualizaciones desde abril de 2026, puede que no lleguen correcciones ni compatibilidad con modelos o API más nuevos. Para una instalación nueva, mira primero una alternativa que se actualice."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — funciones, proveedores, instalación y API HTTP.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — versión, fecha e instaladores.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — cambios por versión.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — texto de la licencia.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — dirección de la búsqueda de actualizaciones.",
          "[Historial de commits](https://github.com/Kochava-Studios/witsy/commits/main) — actividad y traslado del repositorio.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — dirección antigua del repositorio.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — paquete para macOS y versión.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — descripción de la organización."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de asistentes de chat locales](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat de escritorio, móvil y web.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-fr.webp",
    "title": "Avis Witsy : outils MCP avec Ollama et presque tout LLM",
    "seoTitle": "Avis Witsy : outils MCP avec Ollama et modèles cloud",
    "intro": "⚠️ **Aucune mise à jour depuis le 23 avril 2026 : le dépôt de Witsy n'a reçu aucun envoi depuis plus de six mois et la dernière version (3.5.2) date du 4 mars 2026. Le projet n'est peut-être plus maintenu. Vérifiez-le avant de vous y fier.** Cet avis présente les fonctions, ce qui peut tourner sur votre ordinateur et la comparaison avec d'autres apps.",
    "metaDescription": "Witsy est un assistant de bureau gratuit qui, selon son README, utilise des serveurs MCP avec presque tout LLM, y compris des modèles Ollama locaux.",
    "twitterDescription": "Selon son README, Witsy utilise des serveurs MCP avec presque tout LLM, dont des modèles Ollama locaux, et agit dans d’autres apps.",
    "audience": "Utilisateurs de bureau qui veulent une seule application pour modèles locaux et cloud avec outils MCP et acceptent le risque d'un projet à l'arrêt.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "test witsy",
      "witsy application",
      "assistant ia de bureau",
      "client mcp bureau",
      "client ollama bureau"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon son README, Witsy permet d’utiliser des outils MCP avec presque n’importe quel modèle, y compris des modèles locaux gratuits via Ollama.** Cet assistant de bureau open source pour Windows, macOS et Linux agit aussi dans d’autres applications par raccourci clavier. ⚠️ **Aucune mise à jour depuis le 23 avril 2026 : la dernière version (3.5.2) date du 4 mars 2026, Witsy n’est peut-être plus maintenu. Vérifiez le projet avant de vous y fier.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Witsy peut-il fonctionner avec des modèles locaux seulement ?",
        "answer": "En partie : le chat peut passer par Ollama ou LM Studio, qui exécutent les modèles sur votre machine. Witsy n'exécute pas lui-même de modèle de langage et plusieurs fonctions dépendent de services en ligne.",
        "bullets": [
          "Licence AGPL-3.0 et application gratuite ; les fournisseurs cloud facturent votre clé d'API.",
          "Installateurs pour Windows, macOS et Linux.",
          "Silencieux depuis le printemps 2026 : à peser avant de l'adopter."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Witsy",
        "anchor": "get-it"
      },
      {
        "label": "Installer Witsy",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-witsy"
      },
      {
        "label": "Local ou cloud",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Maintenance",
        "anchor": "maintenance"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Witsy est une application de bureau qui réunit de nombreux fournisseurs d'IA, locaux et cloud, dans une seule interface."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui indiquez un modèle, sur votre machine ou en ligne, puis vous l'utilisez dans une fenêtre de chat ou directement dans d'autres logiciels."
          }
        ],
        "items": [
          "Prompt Anywhere et AI Commands agissent sur le texte d'autres applications via des raccourcis clavier.",
          "Les serveurs MCP peuvent servir avec les modèles connectés.",
          "Vous pouvez discuter avec vos propres documents.",
          "Les fonctions vocales comprennent la dictée et la lecture à voix haute.",
          "Le code se trouve désormais dans l'organisation GitHub Kochava-Studios."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sans essai pratique : cet avis s’appuie sur le dépôt et ses fichiers sources."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Witsy",
        "content": [
          "**Téléchargez l'installateur de votre système depuis la page de la version sur GitHub, ou passez par Homebrew sur macOS.** Pour des modèles locaux, installez Ollama ou LM Studio séparément et sélectionnez-le dans Witsy."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[witsyai.com](https://witsyai.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "Élément": "macOS",
            "Lien": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "Élément": "Windows",
            "Lien": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "Élément": "Linux",
            "Lien": "[Version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "Élément": "Homebrew (macOS)",
            "Lien": "`brew install --cask witsy`"
          },
          {
            "Élément": "Versions",
            "Lien": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com redirige vers le dépôt GitHub : il n'y a donc pas de site produit distinct, et aucune politique de confidentialité n'a été trouvée. Le paquet Homebrew exige macOS 12 ou plus récent."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Witsy",
        "content": [
          "**L’ordre suit le [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "Téléchargez l’installeur de la [version 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2), ou sous macOS lancez `brew install --cask witsy`.",
          "Pour le chat local, installez Ollama ou LM Studio et téléchargez-y un modèle.",
          "Pour les modèles cloud, saisissez votre clé API par fournisseur dans Witsy.",
          "Essayez Prompt Anywhere dans un champ de texte avec `Shift+Control+Space`.",
          "Sélectionnez du texte et appuyez sur `Alt+Control+Space` pour les commandes IA."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Witsy"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Witsy": "3.5.2 (4 mars 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Witsy": "23 avril 2026 (obsolète)"
          },
          {
            "Critère": "Licence",
            "Witsy": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "Critère": "Exécute lui-même les modèles",
            "Witsy": "Non ; se connecte à des fournisseurs"
          },
          {
            "Critère": "Ollama et LM Studio",
            "Witsy": "Oui"
          },
          {
            "Critère": "Points d'accès compatibles OpenAI",
            "Witsy": "Oui"
          },
          {
            "Critère": "Prise en charge MCP",
            "Witsy": "Oui"
          },
          {
            "Critère": "Chat avec vos fichiers",
            "Witsy": "Oui"
          },
          {
            "Critère": "Entrée et sortie vocales",
            "Witsy": "Oui"
          },
          {
            "Critère": "Prix",
            "Witsy": "Gratuit ; les API cloud sont facturées"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Plateformes :** la version 3.5.2 propose des builds macOS (Apple Silicon et Intel), Windows (x64, ARM64) et Linux (x64).",
          "**Taille du téléchargement :** environ 300 à 570 Mo selon le paquet.",
          "**Modèles locaux :** le README ne fixe aucun minimum de RAM ou de GPU ; tout dépend du modèle lancé dans Ollama ou LM Studio.",
          "**Whisper local :** demande le téléchargement de gros fichiers de modèle."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Ce que fait Witsy",
        "content": [
          "**Witsy associe une fenêtre de chat à des raccourcis globaux pour écrire et retoucher avec un modèle de langage.** Le README cite le chat avec modèles de vision, un bloc de travail, des prompts d'experts enregistrés, une mémoire à long terme, des agents et la génération d'images et de vidéos via des fournisseurs en ligne.",
          "Le chat documentaire indexe vos fichiers dans un référentiel que la conversation peut interroger, avec des embeddings d'OpenAI, d'Ollama ou, depuis la 3.5.2, de LM Studio. Une API HTTP locale et un client en ligne de commande permettent aux scripts d'utiliser l'application ouverte."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ce qui reste local et ce qui ne l'est pas",
        "content": [
          "**Le chat, les embeddings de documents et la dictée peuvent fonctionner en local, à condition de le choisir dans les réglages.**"
        ],
        "columns": [
          "Fonction",
          "Où elle s'exécute"
        ],
        "rows": [
          {
            "Fonction": "Chat",
            "Où elle s'exécute": "Sur votre ordinateur avec Ollama ou LM Studio ; sinon chez le fournisseur cloud choisi"
          },
          {
            "Fonction": "Embeddings de documents",
            "Où elle s'exécute": "En local avec Ollama ou LM Studio, ou via OpenAI"
          },
          {
            "Fonction": "Dictée",
            "Où elle s'exécute": "Whisper local (modèle à télécharger) ou un service vocal en ligne"
          },
          {
            "Fonction": "Lecture à voix haute",
            "Où elle s'exécute": "Le README ne cite que des fournisseurs vocaux en ligne"
          },
          {
            "Fonction": "Génération d'images et de vidéos",
            "Où elle s'exécute": "Surtout des fournisseurs en ligne ; Stable Diffusion WebUI est cité pour les images"
          },
          {
            "Fonction": "Recherche web",
            "Où elle s'exécute": "En ligne"
          }
        ],
        "items": [
          "D'après le code source, l'application vérifie les mises à jour auprès de update.electronjs.org.",
          "Les serveurs MCP, l'exécution de code et le pilotage de l'ordinateur agissent sur votre système ou des services externes : vérifiez ce que vous activez.",
          "L'API HTTP écoute sur localhost par défaut."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Écrire sur place.** `Shift+Control+Space` ouvre une invite et insère la réponse dans l’application en cours.",
          "**Retravailler une sélection.** `Alt+Control+Space` lance une commande IA sur le texte choisi.",
          "**Interroger vos fichiers.** Créez un dépôt de documents, ajoutez-les et reliez-le à une discussion.",
          "**Automatiser.** L’API HTTP locale écoute par défaut sur le port 8090."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "État de la maintenance",
        "content": [
          "**Le dernier commit de la branche principale date du 9 avril 2026 et rien n'a été publié depuis la 3.5.2.** Le journal des modifications mentionne une 3.6.0 en cours.",
          "Le dépôt a déménagé : un commit du 8 avril 2026 intitulé « relocation » a redirigé les liens du projet vers Kochava-Studios, que son profil GitHub décrit comme la branche recherche et développement de Kochava, Inc. Le dépôt n'est pas archivé.",
          "L'ancienne adresse, nbonamy/witsy, affiche aujourd'hui une bannière pour un autre produit, Korus, présenté comme venant du créateur de Witsy. PromptQuorum n'a trouvé, ni là ni dans le README actuel, de déclaration sur l'avenir de Witsy."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Pas de clé, pas de modèle cloud.** Les fournisseurs cloud exigent votre clé API.",
          "**Documents sans modèle d’embedding.** Les embeddings OpenAI demandent une clé, Ollama un modèle d’embedding.",
          "**Mauvais port API.** Si 8090 est occupé, Witsy prend le suivant ; le menu de la barre l’affiche.",
          "**Exposer l’API.** Le serveur HTTP est local par défaut ; ajoutez une authentification avant tout accès externe."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy face aux alternatives",
        "content": [
          "Ces applications de chat de bureau figurent aussi dans l'annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Witsy",
            "À choisir si": "vous voulez des raccourcis d'écriture globaux et MCP et acceptez un projet à l'arrêt",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "l'application doit exécuter elle-même les modèles",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Cherry Studio](/fr/local-llms/cherry-studio-ai-desktop-client)",
            "À choisir si": "vous cherchez un autre client AGPL multi-fournisseurs",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Chatbox](/fr/local-llms/chatbox-review)",
            "À choisir si": "vous voulez un client de chat sous licence GPL",
            "Prix": "Gratuit"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "le chat avec des documents est votre usage principal",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Witsy est-il abandonné ?",
            "a": "Le projet ne l'a pas annoncé. Les dates montrent qu'il est inactif, d'où l'avertissement sur cette page."
          },
          {
            "q": "Faut-il une clé d'API ?",
            "a": "Seulement pour les fournisseurs cloud et les services en ligne. Le README présente Ollama comme la voie locale gratuite."
          },
          {
            "q": "Peut-on encore l'installer ?",
            "a": "Les fichiers de la 3.5.2 et le paquet Homebrew étaient référencés lors de la vérification. Une application sans mises à jour ne reçoit pas non plus de nouveaux correctifs de sécurité."
          },
          {
            "q": "Qu'implique la licence AGPL-3.0 ?",
            "a": "Vous pouvez utiliser et étudier le code. Si vous le modifiez et le proposez à d'autres, y compris via un réseau, la licence impose de partager votre code source. Lisez le texte de la licence selon votre cas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Witsy couvre beaucoup dans une seule application de bureau : fournisseurs locaux et cloud, MCP, chat documentaire et raccourcis globaux.",
          "La principale réserve est la maintenance : sans mise à jour depuis avril 2026, correctifs et prise en charge de modèles ou d'API récents risquent de ne pas venir. Pour une nouvelle installation, regardez d'abord une alternative mise à jour."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — fonctions, fournisseurs, installation et API HTTP.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — version, date et fichiers d'installation.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — changements par version.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — texte de la licence.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — adresse de vérification des mises à jour.",
          "[Historique des commits](https://github.com/Kochava-Studios/witsy/commits/main) — activité et déménagement du dépôt.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — ancienne adresse du dépôt.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — paquet macOS et version.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — description de l'organisation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des assistants de chat locaux](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de chat bureau, mobile et web.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-ja.webp",
    "title": "Witsyレビュー：Ollamaでも使えるMCPツール",
    "seoTitle": "Witsyレビュー：OllamaでもMCPを利用",
    "intro": "⚠️ **2026年4月23日以降、更新がありません。Witsyのリポジトリは6か月以上プッシュがなく、最新版（3.5.2）は2026年3月4日の公開です。メンテナンスされていない可能性があります。利用する前にプロジェクトの状況を確認してください。** このレビューでは、機能、手元のパソコンで動かせる部分、他アプリとの違いをまとめます。",
    "metaDescription": "Witsyは無料のデスクトップ助手です。READMEによると、ローカルのOllamaモデルを含むほぼすべてのLLMでMCPサーバーを使えます。",
    "twitterDescription": "READMEによると、WitsyはOllamaを含むほぼすべてのLLMでMCPを使え、ショートカットで他のアプリ内でも動きます。",
    "audience": "ローカルとクラウドのモデルやMCPツールを一つのアプリで使いたく、更新が止まっているリスクを受け入れられるデスクトップ利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "Witsy レビュー",
      "Witsy アプリ",
      "デスクトップ AIアシスタント",
      "MCPクライアント",
      "Ollama デスクトップ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**READMEによると、WitsyはOllamaの無料ローカルモデルを含むほぼすべての言語モデルでMCPツールを使えます。** Windows、macOS、Linux向けのオープンソースのデスクトップアシスタントで、ショートカットで他のアプリ内でも利用できます。 ⚠️ **2026年4月23日以降更新がありません。最新リリース3.5.2は2026年3月4日のもので、保守が止まっている可能性があります。利用前にプロジェクトを確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Witsyはローカルモデルだけで使えますか？",
        "answer": "一部は可能です。チャットには手元のパソコンでモデルを動かすOllamaやLM Studioを使えます。Witsy自体は言語モデルを実行せず、いくつかの機能はオンラインサービスに依存します。",
        "bullets": [
          "ライセンスはAGPL-3.0でアプリは無料。クラウドの料金は自分のAPIキーに請求されます。",
          "Windows、macOS、Linux向けのインストーラーがあります。",
          "2026年春から動きがないため、導入前に考慮してください。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "要点の回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Witsyの入手",
        "anchor": "get-it"
      },
      {
        "label": "Witsyの設定手順",
        "anchor": "setup"
      },
      {
        "label": "早見表",
        "anchor": "at-a-glance"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-witsy"
      },
      {
        "label": "ローカルかクラウドか",
        "anchor": "local-setup"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "メンテナンス状況",
        "anchor": "maintenance"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替アプリ",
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
            "text": "Witsyは、ローカルとクラウドの多くのAI提供元を一つの画面にまとめるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "手元かオンラインのモデルを指定し、チャット画面や他のソフトの中から直接使います。"
          }
        ],
        "items": [
          "Prompt AnywhereとAI Commandsは、ショートカットで他アプリの文章を扱います。",
          "接続したモデルでMCPサーバーを利用できます。",
          "自分の文書を対象にチャットできます。",
          "音声機能には文字起こし入力と読み上げがあります。",
          "コードは現在、GitHubのKochava-Studios組織にあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本記事はリポジトリとソースコードに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Witsyの入手",
        "content": [
          "**お使いのOS向けインストーラーをGitHubのリリースページから入手するか、macOSではHomebrewを使います。** ローカルモデルを使うには、OllamaかLM Studioを別途インストールしてWitsyで選びます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[witsyai.com](https://witsyai.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "項目": "macOS",
            "リンク": "[バージョン3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "項目": "Windows",
            "リンク": "[バージョン3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "項目": "Linux",
            "リンク": "[バージョン3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "項目": "Homebrew（macOS）",
            "リンク": "`brew install --cask witsy`"
          },
          {
            "項目": "リリース一覧",
            "リンク": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.comはGitHubリポジトリに転送されるため、独立した製品サイトはありません。プライバシーポリシーも見つかりませんでした。HomebrewのパッケージはmacOS 12以降が必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "Witsyの設定手順",
        "content": [
          "**順序は[README](https://github.com/Kochava-Studios/witsy#readme)に沿っています。**"
        ],
        "numberedItems": [
          "[リリース3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2)のインストーラーを入手します。macOSは`brew install --cask witsy`も使えます。",
          "ローカルで使うにはOllamaかLM Studioを入れ、そこでモデルを取得します。",
          "クラウドモデルは、提供元ごとに自分のAPIキーを入力します。",
          "テキスト欄で`Shift+Control+Space`を押してPrompt Anywhereを試します。",
          "アプリで文章を選び、`Alt+Control+Space`でAIコマンドを使います。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "早見表",
        "columns": [
          "項目",
          "Witsy"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Witsy": "3.5.2（2026年3月4日）"
          },
          {
            "項目": "最終更新",
            "Witsy": "2026年4月23日（更新停滞）"
          },
          {
            "項目": "ライセンス",
            "Witsy": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Witsy": "Windows、macOS、Linux"
          },
          {
            "項目": "モデルの自前実行",
            "Witsy": "なし（提供元に接続）"
          },
          {
            "項目": "OllamaとLM Studio",
            "Witsy": "対応"
          },
          {
            "項目": "OpenAI互換エンドポイント",
            "Witsy": "対応"
          },
          {
            "項目": "MCP対応",
            "Witsy": "あり"
          },
          {
            "項目": "ファイルとのチャット",
            "Witsy": "あり"
          },
          {
            "項目": "音声の入出力",
            "Witsy": "あり"
          },
          {
            "項目": "料金",
            "Witsy": "無料（クラウドAPIは有料）"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**対応環境：**3.5.2はmacOS（AppleシリコンとIntel）、Windows（x64、ARM64）、Linux（x64）向けがあります。",
          "**ダウンロード容量：**パッケージにより約300〜570MB。",
          "**ローカルモデル：**READMEにRAMやGPUの下限はなく、OllamaやLM Studioで動かすモデル次第です。",
          "**ローカルWhisper：**大きなモデルファイルの取得が必要です。"
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Witsyでできること",
        "content": [
          "**Witsyは、チャット画面に加え、言語モデルで書いたり直したりするためのシステム全体で使えるショートカットを備えています。** READMEには、画像を理解するモデルとのチャット、スクラッチパッド、保存できる専門家プロンプト、長期記憶、エージェント、オンライン提供元による画像・動画生成が挙げられています。",
          "文書チャットは、ファイルをリポジトリに索引化して会話から検索します。埋め込みはOpenAI、Ollama、3.5.2以降はLM Studioを使えます。ローカルHTTP APIとコマンドラインクライアントで、起動中のアプリをスクリプトから利用できます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルで動くものと動かないもの",
        "content": [
          "**チャット、文書の埋め込み、文字起こし入力はローカルで実行できますが、設定でそう選ぶ必要があります。**"
        ],
        "columns": [
          "機能",
          "実行場所"
        ],
        "rows": [
          {
            "機能": "チャット",
            "実行場所": "OllamaかLM Studioなら手元のパソコン。それ以外は選んだクラウド提供元"
          },
          {
            "機能": "文書の埋め込み",
            "実行場所": "OllamaかLM Studioでローカル、またはOpenAI"
          },
          {
            "機能": "文字起こし入力",
            "実行場所": "ローカルのWhisper（モデルのダウンロードが必要）かオンラインの音声サービス"
          },
          {
            "機能": "読み上げ",
            "実行場所": "READMEに載るのはオンラインの音声提供元のみ"
          },
          {
            "機能": "画像・動画生成",
            "実行場所": "主にオンライン提供元。画像にはStable Diffusion WebUIの記載あり"
          },
          {
            "機能": "ウェブ検索",
            "実行場所": "オンライン"
          }
        ],
        "items": [
          "ソースコードでは、アップデート確認先はupdate.electronjs.orgです。",
          "MCPサーバー、コード実行、コンピューター操作は、お使いのシステムや外部サービスに作用します。有効にする内容を確認してください。",
          "HTTP APIは初期設定ではlocalhostで待ち受けます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**その場で書く。**`Shift+Control+Space`で入力欄が開き、回答が使用中のアプリに入ります。",
          "**選択文を書き直す。**`Alt+Control+Space`で選択箇所にAIコマンドを実行します。",
          "**自分のファイルに質問。**文書リポジトリを作り、追加して会話に接続します。",
          "**自動化。**ローカルのHTTP APIは既定でポート8090を使います。"
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "メンテナンス状況",
        "content": [
          "**メインブランチの最新コミットは2026年4月9日で、3.5.2以降のリリースはありません。** 変更履歴には作業中とされた3.6.0が記載されています。",
          "リポジトリは移転しました。2026年4月8日の「relocation」というコミットで、プロジェクトのリンクがKochava-Studiosに切り替わりました。この組織のGitHubプロフィールには、Kochava, Inc.の研究開発部門と記載されています。リポジトリはアーカイブされていません。",
          "旧アドレスのnbonamy/witsyには現在、別の製品Korusのバナーが表示され、Witsyの作者によるものと紹介されています。そこにも現行のREADMEにも、Witsyの今後についての説明は見つかりませんでした。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**キーなしではクラウドモデルは使えません。**各社のAPIキーが必要です。",
          "**埋め込みモデルがない。**OpenAIはキー、Ollamaは埋め込みモデルが必要です。",
          "**ポートの取り違え。**8090が使用中なら次の番号になり、トレイメニューに表示されます。",
          "**APIの公開。**HTTPサーバーは既定で手元のみです。外部公開には認証を追加します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsyと代替アプリ",
        "content": [
          "次のデスクトップ向けチャットアプリもディレクトリに掲載しています。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "Witsy",
            "向いている場合": "システム全体の文章ショートカットとMCPが必要で、更新停滞を受け入れられる",
            "料金": "無料"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "向いている場合": "アプリ自体にモデルを実行させたい",
            "料金": "無料"
          },
          {
            "アプリ": "[Cherry Studio](/ja/local-llms/cherry-studio-ai-desktop-client)",
            "向いている場合": "多数の提供元に対応する別のAGPLクライアントを探している",
            "料金": "無料"
          },
          {
            "アプリ": "[Chatbox](/ja/local-llms/chatbox-review)",
            "向いている場合": "GPLライセンスのチャットクライアントが欲しい",
            "料金": "無料"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "文書とのチャットが主な用途",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Witsyは開発終了したのですか？",
            "a": "プロジェクトはそう発表していません。日付の上では活動がないため、このページに警告を掲載しています。"
          },
          {
            "q": "APIキーは必要ですか？",
            "a": "クラウド提供元やオンラインサービスを使う場合のみです。READMEはOllamaを無料のローカル手段として挙げています。"
          },
          {
            "q": "今もインストールできますか？",
            "a": "確認時点で3.5.2の配布ファイルとHomebrewのパッケージは掲載されていました。更新がないアプリには、新しいセキュリティ修正も届きません。"
          },
          {
            "q": "AGPL-3.0ライセンスはどう影響しますか？",
            "a": "コードの利用と学習は可能です。改変してネットワーク経由も含め他者に提供する場合は、ソースコードの共有が求められます。ご自身の場合はライセンス本文を確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Witsyは、ローカルとクラウドの提供元、MCP、文書チャット、システム全体のショートカットを一つのデスクトップアプリにまとめています。",
          "最大の懸念はメンテナンスです。2026年4月以降更新がないため、修正や新しいモデル・APIへの対応は期待できないかもしれません。新しく導入するなら、更新が続く代替アプリを先に検討してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — 機能、提供元、導入方法、HTTP API。",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — バージョン、日付、インストーラー。",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — バージョンごとの変更点。",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — ライセンス本文。",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — アップデート確認先。",
          "[コミット履歴](https://github.com/Kochava-Studios/witsy/commits/main) — リポジトリの活動と移転。",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — 旧リポジトリのアドレス。",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — macOS向けパッケージとバージョン。",
          "[Kochava Studios](https://github.com/Kochava-Studios) — 組織の説明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — デスクトップ、モバイル、ウェブのチャットアプリ。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-pt.webp",
    "title": "Análise do Witsy: ferramentas MCP com Ollama e quase qualquer LLM",
    "seoTitle": "Análise Witsy: ferramentas MCP com Ollama e nuvem",
    "intro": "⚠️ **Sem atualizações desde 23 de abril de 2026: o repositório do Witsy não recebe nenhum envio há mais de seis meses e a versão mais recente (3.5.2) é de 4 de março de 2026. O projeto pode não ter mais manutenção. Confira antes de depender dele.** Esta análise mostra o que o app faz, o que pode rodar no seu computador e como ele se compara.",
    "metaDescription": "O Witsy é um assistente de desktop gratuito que, segundo o README, usa servidores MCP com quase qualquer LLM, inclusive modelos locais do Ollama.",
    "twitterDescription": "Segundo o README, o Witsy usa servidores MCP com quase qualquer LLM, inclusive modelos locais do Ollama, e atua dentro de outros apps.",
    "audience": "Usuários de desktop que querem um só app para modelos locais e na nuvem com ferramentas MCP e aceitam o risco de um projeto parado.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "análise witsy",
      "witsy app",
      "assistente de ia desktop",
      "cliente mcp desktop",
      "cliente ollama desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o README, o Witsy permite usar ferramentas MCP com quase qualquer modelo de linguagem, inclusive modelos locais gratuitos com o Ollama.** É um assistente de desktop de código aberto para Windows, macOS e Linux que também atua em outros programas por atalho de teclado. ⚠️ **Sem atualizações desde 23 de abril de 2026: a versão mais recente (3.5.2) é de 4 de março de 2026, e o Witsy pode estar sem manutenção. Verifique o projeto antes de depender dele.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Witsy funciona só com modelos locais?",
        "answer": "Em parte: o chat pode usar Ollama ou LM Studio, que executam os modelos no seu computador. O próprio Witsy não executa modelos de linguagem, e vários recursos dependem de serviços online.",
        "bullets": [
          "Licença AGPL-3.0 e app sem custo; os provedores na nuvem cobram da sua chave de API.",
          "Instaladores para Windows, macOS e Linux.",
          "Parado desde abril de 2026: leve isso em conta antes de adotar."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Witsy",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Witsy",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-witsy"
      },
      {
        "label": "Local ou nuvem",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Manutenção",
        "anchor": "maintenance"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Witsy é um app de desktop que reúne muitos provedores de IA, locais e na nuvem, em uma única interface."
          },
          {
            "type": "plain-terms",
            "text": "Você indica um modelo, no seu computador ou online, e o usa em uma janela de chat ou direto dentro de outros programas."
          }
        ],
        "items": [
          "Prompt Anywhere e AI Commands atuam sobre texto em outros aplicativos por atalhos de teclado.",
          "Servidores MCP podem ser usados com os modelos conectados.",
          "É possível conversar com seus próprios documentos.",
          "Os recursos de voz incluem ditado e leitura em voz alta.",
          "O código agora fica na organização Kochava-Studios no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no repositório e no código-fonte."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Witsy",
        "content": [
          "**Baixe o instalador do seu sistema na página da versão no GitHub ou use o Homebrew no macOS.** Para modelos locais, instale o Ollama ou o LM Studio separadamente e selecione-o no Witsy."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[witsyai.com](https://witsyai.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "Item": "macOS",
            "Link": "[Versão 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "Item": "Windows",
            "Link": "[Versão 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "Item": "Linux",
            "Link": "[Versão 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "Item": "Homebrew (macOS)",
            "Link": "`brew install --cask witsy`"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com redireciona para o repositório no GitHub, então não há um site de produto separado, e nenhuma política de privacidade foi encontrada. O pacote do Homebrew exige macOS 12 ou mais recente."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Witsy",
        "content": [
          "**A ordem segue o [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "Baixe o instalador da [versão 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) ou, no macOS, execute `brew install --cask witsy`.",
          "Para chat local, instale o Ollama ou o LM Studio e baixe um modelo neles.",
          "Para modelos na nuvem, informe sua chave de API de cada provedor no Witsy.",
          "Teste o Prompt Anywhere em um campo de texto com `Shift+Control+Space`.",
          "Selecione texto em qualquer app e pressione `Alt+Control+Space` para os comandos de IA."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Witsy"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Witsy": "3.5.2 (4 de março de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Witsy": "23 de abril de 2026 (desatualizado)"
          },
          {
            "Atributo": "Licença",
            "Witsy": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Executa modelos sozinho",
            "Witsy": "Não; conecta-se a provedores"
          },
          {
            "Atributo": "Ollama e LM Studio",
            "Witsy": "Sim"
          },
          {
            "Atributo": "Endpoints compatíveis com OpenAI",
            "Witsy": "Sim"
          },
          {
            "Atributo": "Suporte a MCP",
            "Witsy": "Sim"
          },
          {
            "Atributo": "Chat com seus arquivos",
            "Witsy": "Sim"
          },
          {
            "Atributo": "Entrada e saída de voz",
            "Witsy": "Sim"
          },
          {
            "Atributo": "Preço",
            "Witsy": "Grátis; APIs na nuvem são cobradas"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Plataformas:** a versão 3.5.2 traz builds para macOS (Apple Silicon e Intel), Windows (x64, ARM64) e Linux (x64).",
          "**Tamanho do download:** de cerca de 300 a 570 MB, conforme o pacote.",
          "**Modelos locais:** o README não define RAM ou GPU mínimas; depende do modelo que você roda no Ollama ou LM Studio.",
          "**Whisper local:** exige baixar arquivos de modelo grandes."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "O que o Witsy faz",
        "content": [
          "**O Witsy junta uma janela de chat a atalhos globais para escrever e editar com um modelo de linguagem.** O README lista chat com modelos de visão, um rascunho de trabalho, prompts de especialista salvos, memória de longo prazo, agentes e geração de imagem e vídeo por provedores online.",
          "O chat com documentos indexa seus arquivos em um repositório que a conversa pode pesquisar, com embeddings da OpenAI, do Ollama ou, desde a 3.5.2, do LM Studio. Uma API HTTP local e um cliente de linha de comando permitem que scripts usem o app aberto."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "O que roda localmente e o que não",
        "content": [
          "**Chat, embeddings de documentos e ditado podem rodar localmente, mas é preciso escolher isso nas configurações.**"
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Chat",
            "Onde roda": "No seu computador com Ollama ou LM Studio; caso contrário, no provedor na nuvem escolhido"
          },
          {
            "Função": "Embeddings de documentos",
            "Onde roda": "Localmente com Ollama ou LM Studio, ou pela OpenAI"
          },
          {
            "Função": "Ditado",
            "Onde roda": "Whisper local (com download do modelo) ou serviço de voz online"
          },
          {
            "Função": "Leitura em voz alta",
            "Onde roda": "O README cita apenas provedores de voz online"
          },
          {
            "Função": "Geração de imagem e vídeo",
            "Onde roda": "Principalmente provedores online; para imagens aparece o Stable Diffusion WebUI"
          },
          {
            "Função": "Busca na web",
            "Onde roda": "Online"
          }
        ],
        "items": [
          "Pelo código-fonte, o app procura atualizações em update.electronjs.org.",
          "Servidores MCP, execução de código e uso do computador agem no seu sistema ou em serviços externos: revise o que ativar.",
          "A API HTTP escuta em localhost por padrão."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Escrever no lugar.** `Shift+Control+Space` abre um campo e insere a resposta no app atual.",
          "**Reescrever uma seleção.** `Alt+Control+Space` executa um comando de IA no texto.",
          "**Perguntar aos seus arquivos.** Crie um repositório de documentos, adicione-os e ligue-o ao chat.",
          "**Automatizar.** A API HTTP local escuta na porta 8090 por padrão."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "Situação da manutenção",
        "content": [
          "**O commit mais recente do branch principal é de 9 de abril de 2026, e nada foi lançado desde a 3.5.2.** O changelog mostra uma 3.6.0 marcada como em andamento.",
          "O repositório mudou de lugar: um commit de 8 de abril de 2026 com o título \"relocation\" trocou os links do projeto para Kochava-Studios, que o perfil no GitHub descreve como o braço de pesquisa e desenvolvimento da Kochava, Inc. O repositório não está arquivado.",
          "O endereço antigo, nbonamy/witsy, agora mostra um banner de outro produto, o Korus, descrito ali como do criador do Witsy. A PromptQuorum não encontrou, nem ali nem no README atual, declaração sobre o futuro do Witsy."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Sem chave não há modelo na nuvem.** Os provedores exigem sua chave de API.",
          "**Documentos sem modelo de embeddings.** Os da OpenAI pedem chave; o Ollama precisa de um modelo de embeddings.",
          "**Porta errada.** Se a 8090 estiver ocupada, o Witsy usa a próxima; o menu da bandeja mostra qual.",
          "**Expor a API.** O servidor HTTP é local por padrão; adicione autenticação antes de abri-lo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy e as alternativas",
        "content": [
          "Estes apps de chat para desktop também estão no diretório."
        ],
        "columns": [
          "App",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "App": "Witsy",
            "Escolha quando": "você quer atalhos globais de escrita e MCP e aceita um projeto parado",
            "Preço": "Grátis"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha quando": "quer que o app execute os modelos",
            "Preço": "Grátis"
          },
          {
            "App": "[Cherry Studio](/pt/local-llms/cherry-studio-ai-desktop-client)",
            "Escolha quando": "procura outro cliente AGPL para muitos provedores",
            "Preço": "Grátis"
          },
          {
            "App": "[Chatbox](/pt/local-llms/chatbox-review)",
            "Escolha quando": "quer um cliente de chat com licença GPL",
            "Preço": "Grátis"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "conversar com documentos é a tarefa principal",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Witsy foi abandonado?",
            "a": "O projeto não disse isso. Pelas datas, está inativo, por isso esta página traz um aviso."
          },
          {
            "q": "Preciso de chave de API?",
            "a": "Só para provedores na nuvem e serviços online. O README apresenta o Ollama como o caminho local gratuito."
          },
          {
            "q": "Ainda dá para instalar?",
            "a": "Os arquivos da 3.5.2 e o pacote do Homebrew estavam listados na verificação desta página. Um app sem atualizações também não recebe novas correções de segurança."
          },
          {
            "q": "O que a licença AGPL-3.0 significa?",
            "a": "Você pode usar e estudar o código. Se modificá-lo e oferecê-lo a outros, inclusive por rede, a licença exige que você compartilhe o seu código-fonte. Leia o texto da licença para o seu caso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Witsy reúne muita coisa em um app de desktop: provedores locais e na nuvem, MCP, chat com documentos e atalhos globais.",
          "A principal ressalva é a manutenção: sem atualizações desde abril de 2026, correções e suporte a modelos ou APIs mais novos podem não chegar. Para uma instalação nova, veja primeiro uma alternativa atualizada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — recursos, provedores, instalação e API HTTP.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — versão, data e instaladores.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — mudanças por versão.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — texto da licença.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — endereço da verificação de atualizações.",
          "[Histórico de commits](https://github.com/Kochava-Studios/witsy/commits/main) — atividade e mudança do repositório.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — endereço antigo do repositório.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — pacote para macOS e versão.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — descrição da organização."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Comparativo de assistentes de chat locais](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat para desktop, celular e web.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-ar.webp",
    "title": "مراجعة Witsy: أدوات MCP مع Ollama ومعظم النماذج",
    "seoTitle": "مراجعة Witsy: أدوات MCP مع Ollama والنماذج السحابية",
    "intro": "⚠️ **لا تحديث منذ 23 أبريل 2026: لم يستقبل مستودع Witsy أي دفعة منذ أكثر من ستة أشهر، وأحدث إصدار (3.5.2) بتاريخ 4 مارس 2026. قد يكون المشروع بلا صيانة، فتحقق منه قبل الاعتماد عليه.** تعرض هذه المراجعة وظائف التطبيق وما يمكن تشغيله منه على جهازك ومقارنته بغيره.",
    "metaDescription": "Witsy مساعد مكتبي مجاني، ويقول README إنه يشغّل خوادم MCP مع أي نموذج تقريباً، ومنها نماذج Ollama المحلية.",
    "twitterDescription": "يقول README إن Witsy يستخدم MCP مع أي نموذج تقريباً، ومنها نماذج Ollama المحلية، ويعمل داخل التطبيقات الأخرى.",
    "audience": "مستخدمو سطح المكتب الذين يريدون تطبيقًا واحدًا للنماذج المحلية والسحابية مع أدوات MCP ويقبلون مخاطرة مشروع متوقف.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "مراجعة witsy",
      "تطبيق witsy",
      "مساعد ذكاء اصطناعي لسطح المكتب",
      "عميل mcp",
      "عميل ollama لسطح المكتب"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**وفق README، يتيح Witsy استخدام أدوات MCP مع أي نموذج لغوي تقريباً، ومنها النماذج المحلية المجانية عبر Ollama.** وهو مساعد مكتبي مفتوح المصدر لأنظمة Windows وmacOS وLinux يعمل أيضاً داخل التطبيقات الأخرى باختصارات لوحة المفاتيح. ⚠️ **لا تحديث منذ 23 أبريل 2026: أحدث إصدار (3.5.2) بتاريخ 4 مارس 2026، وقد يكون Witsy بلا صيانة. تحقق من المشروع قبل الاعتماد عليه.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Witsy بالنماذج المحلية فقط؟",
        "answer": "جزئيًا: يمكن للدردشة استخدام Ollama أو LM Studio اللذين يشغّلان النماذج على جهازك. أما Witsy نفسه فلا يشغّل النماذج اللغوية، وتعتمد عدة ميزات على خدمات عبر الإنترنت.",
        "bullets": [
          "رخصة AGPL-3.0 والتطبيق مجاني؛ ومزوّدو السحابة يحاسبون مفتاح API الخاص بك.",
          "مثبّتات لأنظمة Windows وmacOS وLinux.",
          "المشروع هادئ منذ ربيع 2026: ضع ذلك في الحسبان قبل اعتماده."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Witsy",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Witsy",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الوظائف",
        "anchor": "what-is-witsy"
      },
      {
        "label": "محلي أم سحابي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "حالة الصيانة",
        "anchor": "maintenance"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Witsy تطبيق لسطح المكتب يجمع عددًا كبيرًا من مزوّدي الذكاء الاصطناعي، المحليين والسحابيين، في واجهة واحدة."
          },
          {
            "type": "plain-terms",
            "text": "تحدد له نموذجًا على جهازك أو عبر الإنترنت، ثم تستخدمه في نافذة دردشة أو داخل البرامج الأخرى مباشرة."
          }
        ],
        "items": [
          "تعمل Prompt Anywhere وAI Commands على النص في التطبيقات الأخرى عبر اختصارات لوحة المفاتيح.",
          "يمكن استخدام خوادم MCP مع النماذج المتصلة.",
          "يمكنك الدردشة مع مستنداتك.",
          "تشمل الميزات الصوتية الإملاء والقراءة بصوت عالٍ.",
          "الشيفرة موجودة الآن ضمن منظمة Kochava-Studios على GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجرّبه عملياً: تستند هذه المراجعة إلى المستودع وملفاته المصدرية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Witsy",
        "content": [
          "**نزّل مثبّت نظامك من صفحة الإصدار على GitHub، أو استخدم Homebrew على macOS.** لاستخدام النماذج المحلية ثبّت Ollama أو LM Studio بشكل منفصل واختره داخل Witsy."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[witsyai.com](https://witsyai.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "[الإصدار 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[الإصدار 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "العنصر": "Linux",
            "الرابط": "[الإصدار 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "العنصر": "Homebrew (macOS)",
            "الرابط": "`brew install --cask witsy`"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "يعيد witsyai.com التوجيه إلى مستودع GitHub، فلا يوجد موقع منفصل للمنتج، ولم نعثر على سياسة خصوصية. تتطلب حزمة Homebrew نظام macOS 12 أو أحدث."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Witsy",
        "content": [
          "**الترتيب حسب ملف [README](https://github.com/Kochava-Studios/witsy#readme).**"
        ],
        "numberedItems": [
          "نزّل المثبّت من [الإصدار 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2)، أو نفّذ على macOS الأمر `brew install --cask witsy`.",
          "للدردشة المحلية ثبّت Ollama أو LM Studio ونزّل نموذجاً.",
          "للنماذج السحابية أدخل مفتاح API الخاص بك لكل مزوّد.",
          "جرّب Prompt Anywhere في حقل نصي بالضغط على `Shift+Control+Space`.",
          "حدّد نصاً في أي تطبيق واضغط `Alt+Control+Space` لأوامر الذكاء الاصطناعي."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Witsy"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Witsy": "3.5.2 (4 مارس 2026)"
          },
          {
            "الخاصية": "آخر تحديث",
            "Witsy": "23 أبريل 2026 (قديم)"
          },
          {
            "الخاصية": "الرخصة",
            "Witsy": "AGPL-3.0"
          },
          {
            "الخاصية": "المنصة",
            "Witsy": "Windows وmacOS وLinux"
          },
          {
            "الخاصية": "يشغّل النماذج بنفسه",
            "Witsy": "لا؛ يتصل بالمزوّدين"
          },
          {
            "الخاصية": "Ollama وLM Studio",
            "Witsy": "نعم"
          },
          {
            "الخاصية": "نقاط وصول متوافقة مع OpenAI",
            "Witsy": "نعم"
          },
          {
            "الخاصية": "دعم MCP",
            "Witsy": "نعم"
          },
          {
            "الخاصية": "الدردشة مع ملفاتك",
            "Witsy": "نعم"
          },
          {
            "الخاصية": "إدخال وإخراج صوتي",
            "Witsy": "نعم"
          },
          {
            "الخاصية": "السعر",
            "Witsy": "مجاني؛ واجهات السحابة مدفوعة"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المنصات:** يوفر الإصدار 3.5.2 نسخاً لـ macOS (Apple Silicon وIntel) وWindows (x64 وARM64) وLinux (x64).",
          "**حجم التنزيل:** نحو 300 إلى 570 ميغابايت حسب الحزمة.",
          "**النماذج المحلية:** لا يحدد README حداً أدنى للذاكرة أو المعالج الرسومي، فالأمر يعتمد على النموذج.",
          "**Whisper المحلي:** يتطلب تنزيل ملفات نموذج كبيرة."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "ماذا يفعل Witsy",
        "content": [
          "**يجمع Witsy بين نافذة دردشة واختصارات على مستوى النظام للكتابة والتحرير بمساعدة نموذج لغوي.** يذكر ملف README الدردشة مع نماذج الرؤية، ومسودة عمل، ومطالبات خبراء محفوظة، وذاكرة طويلة الأمد، ووكلاء، وتوليد الصور والفيديو عبر مزوّدين على الإنترنت.",
          "تفهرس دردشة المستندات ملفاتك في مستودع تبحث فيه المحادثة، مع تضمينات من OpenAI أو Ollama، ومن LM Studio منذ 3.5.2. وتتيح واجهة HTTP محلية وعميل سطر أوامر للسكربتات استخدام التطبيق العامل."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ما يعمل محليًا وما لا يعمل",
        "content": [
          "**يمكن تشغيل الدردشة وتضمين المستندات والإملاء محليًا، لكن عليك اختيار ذلك في الإعدادات.**"
        ],
        "columns": [
          "الوظيفة",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الوظيفة": "الدردشة",
            "مكان التشغيل": "على جهازك مع Ollama أو LM Studio؛ وإلا لدى المزوّد السحابي المختار"
          },
          {
            "الوظيفة": "تضمين المستندات",
            "مكان التشغيل": "محليًا مع Ollama أو LM Studio، أو عبر OpenAI"
          },
          {
            "الوظيفة": "الإملاء",
            "مكان التشغيل": "Whisper محلي (يتطلب تنزيل النموذج) أو خدمة صوت عبر الإنترنت"
          },
          {
            "الوظيفة": "القراءة بصوت عالٍ",
            "مكان التشغيل": "لا يذكر README سوى مزوّدي أصوات عبر الإنترنت"
          },
          {
            "الوظيفة": "توليد الصور والفيديو",
            "مكان التشغيل": "غالبًا مزوّدون على الإنترنت؛ ويرد Stable Diffusion WebUI للصور"
          },
          {
            "الوظيفة": "بحث الويب",
            "مكان التشغيل": "عبر الإنترنت"
          }
        ],
        "items": [
          "تحدد الشيفرة المصدرية التحقق من التحديثات عبر update.electronjs.org.",
          "تؤثر خوادم MCP وتنفيذ الشيفرة والتحكم بالحاسوب في نظامك أو في خدمات خارجية، فراجع ما تفعّله.",
          "تستمع واجهة HTTP على localhost افتراضيًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**الكتابة في مكانك.** يفتح `Shift+Control+Space` مربع إدخال ويدرج الإجابة في تطبيقك.",
          "**إعادة صياغة التحديد.** ينفّذ `Alt+Control+Space` أمراً على النص المحدد.",
          "**اسأل ملفاتك.** أنشئ مستودع مستندات وأضفها واربطه بالمحادثة.",
          "**الأتمتة.** تستمع واجهة HTTP المحلية على المنفذ 8090 افتراضياً."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "حالة الصيانة",
        "content": [
          "**أحدث التزام في الفرع الرئيسي بتاريخ 9 أبريل 2026، ولم يصدر شيء بعد 3.5.2.** ويورد سجل التغييرات إصدار 3.6.0 موسومًا بأنه قيد العمل.",
          "انتقل المستودع: التزام بتاريخ 8 أبريل 2026 بعنوان \"relocation\" حوّل روابط المشروع إلى Kochava-Studios، التي يصفها ملفها على GitHub بأنها ذراع البحث والتطوير لشركة Kochava, Inc. والمستودع غير مؤرشف.",
          "يعرض العنوان القديم nbonamy/witsy الآن لافتة لمنتج آخر هو Korus، موصوفًا هناك بأنه من صانع Witsy. ولم تعثر PromptQuorum هناك أو في README الحالي على أي تصريح بشأن مستقبل Witsy."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لا نموذج سحابي بلا مفتاح.** المزوّدون يتطلبون مفتاح API خاصاً بك.",
          "**مستندات بلا نموذج تضمين.** تضمين OpenAI يتطلب مفتاحاً، وOllama نموذج تضمين.",
          "**منفذ خاطئ.** إن كان 8090 مشغولاً يأخذ التالي، ويظهر في قائمة شريط النظام.",
          "**كشف الواجهة.** خادم HTTP محلي افتراضياً، فأضف مصادقة قبل أي وصول خارجي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy مقارنة بالبدائل",
        "content": [
          "تطبيقات الدردشة التالية لسطح المكتب مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Witsy",
            "اختره عندما": "تريد اختصارات كتابة على مستوى النظام وMCP وتقبل توقف المشروع",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "اختره عندما": "تريد أن يشغّل التطبيق النماذج بنفسه",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Cherry Studio](/ar/local-llms/cherry-studio-ai-desktop-client)",
            "اختره عندما": "تبحث عن عميل AGPL آخر لمزوّدين كثيرين",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Chatbox](/ar/local-llms/chatbox-review)",
            "اختره عندما": "تريد عميل دردشة برخصة GPL",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختره عندما": "تكون الدردشة مع المستندات مهمتك الأساسية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تُرك Witsy؟",
            "a": "لم يعلن المشروع ذلك. لكن التواريخ تُظهر أنه غير نشط، ولهذا تحمل الصفحة تحذيرًا."
          },
          {
            "q": "هل أحتاج إلى مفتاح API؟",
            "a": "فقط للمزوّدين السحابيين والخدمات عبر الإنترنت. ويقدّم README خيار Ollama بوصفه المسار المحلي المجاني."
          },
          {
            "q": "هل ما زال بالإمكان تثبيته؟",
            "a": "كانت ملفات 3.5.2 وحزمة Homebrew مدرجة وقت التحقق. والتطبيق الذي لا يتلقى تحديثات لا يتلقى إصلاحات أمنية جديدة أيضًا."
          },
          {
            "q": "ماذا تعني رخصة AGPL-3.0 لي؟",
            "a": "يمكنك استخدام الشيفرة ودراستها. وإذا عدّلتها وقدمتها للآخرين، ولو عبر شبكة، تلزمك الرخصة بمشاركة شيفرتك المصدرية. اقرأ نص الرخصة بحسب حالتك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يغطي Witsy نطاقًا واسعًا في تطبيق واحد لسطح المكتب: مزوّدون محليون وسحابيون، وMCP، ودردشة المستندات، واختصارات على مستوى النظام.",
          "التحفظ الأساسي هو الصيانة: فمع غياب التحديثات منذ أبريل 2026 قد لا تصل الإصلاحات ولا دعم النماذج أو الواجهات الأحدث. لإعداد جديد، انظر أولًا في بديل يُحدَّث بانتظام."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — الميزات والمزوّدون والتثبيت وواجهة HTTP.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — الإصدار وتاريخه وملفات التثبيت.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — التغييرات في كل إصدار.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — نص الرخصة.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — عنوان التحقق من التحديثات.",
          "[سجل الالتزامات](https://github.com/Kochava-Studios/witsy/commits/main) — نشاط المستودع وانتقاله.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — عنوان المستودع القديم.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — حزمة macOS والإصدار.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — وصف المنظمة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة المحليين](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات دردشة لسطح المكتب والهاتف والويب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-zh.webp",
    "title": "Witsy评测：搭配Ollama使用MCP工具",
    "seoTitle": "Witsy评测：本地Ollama模型也能用MCP工具",
    "intro": "⚠️ **自2026年4月23日起没有任何更新：Witsy的代码仓库已超过六个月没有推送，最新版本（3.5.2）发布于2026年3月4日。该项目可能已无人维护，依赖它之前请先确认项目状态。** 本评测介绍它能做什么、哪些部分可在你的电脑上运行，以及与同类应用的区别。",
    "metaDescription": "Witsy是一款免费桌面助手，README称它能让几乎任何大模型（包括本地Ollama模型）使用MCP服务器。",
    "twitterDescription": "README称Witsy可让几乎任何大模型使用MCP，包括本地Ollama模型，并可用快捷键在其他应用中调用。",
    "audience": "希望用一个应用同时使用本地与云端模型和MCP工具，并能接受项目停滞风险的桌面用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "Witsy评测",
      "Witsy应用",
      "桌面AI助手",
      "MCP客户端",
      "Ollama桌面客户端"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据README，Witsy能让几乎任何语言模型使用MCP工具，包括通过Ollama运行的免费本地模型。** 这款开源桌面助手支持 Windows、macOS 和 Linux，还能用快捷键在其他应用里使用。 ⚠️ **自2026年4月23日起没有更新：最新版3.5.2发布于2026年3月4日，Witsy可能已停止维护。依赖它之前请先查看项目。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Witsy能只用本地模型吗？",
        "answer": "部分可以：聊天可使用在本机运行模型的Ollama或LM Studio。Witsy本身不运行语言模型，还有多项功能依赖在线服务。",
        "bullets": [
          "AGPL-3.0许可证，应用免费；云端服务按你自己的API密钥计费。",
          "提供Windows、macOS和Linux安装包。",
          "自2026年春季起没有动静，采用前请权衡。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取Witsy",
        "anchor": "get-it"
      },
      {
        "label": "Witsy设置步骤",
        "anchor": "setup"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "功能",
        "anchor": "what-is-witsy"
      },
      {
        "label": "本地还是云端",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "维护状况",
        "anchor": "maintenance"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "替代应用",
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
            "text": "Witsy是一款把众多本地和云端AI服务集中到一个界面的桌面应用。"
          },
          {
            "type": "plain-terms",
            "text": "指定一个本机或在线的模型，就可以在聊天窗口里或直接在其他程序中使用它。"
          }
        ],
        "items": [
          "Prompt Anywhere和AI Commands通过快捷键处理其他应用中的文字。",
          "所连接的模型可以使用MCP服务器。",
          "可以与自己的文档对话。",
          "语音功能包括听写和朗读。",
          "代码现位于GitHub的Kochava-Studios组织下。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未做实机测试：本文依据代码仓库及源文件。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取Witsy",
        "content": [
          "**从GitHub发布页下载适合你系统的安装包，macOS也可使用Homebrew。** 若要使用本地模型，请另行安装Ollama或LM Studio，并在Witsy中选择。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[witsyai.com](https://witsyai.com)"
          },
          {
            "项目": "源代码",
            "链接": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "项目": "macOS",
            "链接": "[3.5.2版本](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "项目": "Windows",
            "链接": "[3.5.2版本](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "项目": "Linux",
            "链接": "[3.5.2版本](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "项目": "Homebrew（macOS）",
            "链接": "`brew install --cask witsy`"
          },
          {
            "项目": "版本列表",
            "链接": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com会跳转到GitHub仓库，因此没有独立的产品网站，也未找到隐私政策。Homebrew软件包要求macOS 12或更高版本。"
      },
      "setup": {
        "id": "setup",
        "title": "Witsy设置步骤",
        "content": [
          "**步骤顺序依据 [README](https://github.com/Kochava-Studios/witsy#readme)。**"
        ],
        "numberedItems": [
          "从 [3.5.2 版本页](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2)下载安装包，macOS 也可运行 `brew install --cask witsy`。",
          "本地聊天需先安装 Ollama 或 LM Studio 并在其中下载模型。",
          "云端模型需在 Witsy 中为各服务商填入自己的 API 密钥。",
          "在文本框中按 `Shift+Control+Space` 试用 Prompt Anywhere。",
          "在任意应用中选中文字，按 `Alt+Control+Space` 调用 AI 命令。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Witsy"
        ],
        "rows": [
          {
            "属性": "版本",
            "Witsy": "3.5.2（2026年3月4日）"
          },
          {
            "属性": "最后更新",
            "Witsy": "2026年4月23日（长期未更新）"
          },
          {
            "属性": "许可证",
            "Witsy": "AGPL-3.0"
          },
          {
            "属性": "平台",
            "Witsy": "Windows、macOS、Linux"
          },
          {
            "属性": "自行运行模型",
            "Witsy": "否，需连接模型服务"
          },
          {
            "属性": "Ollama和LM Studio",
            "Witsy": "支持"
          },
          {
            "属性": "兼容OpenAI的接口",
            "Witsy": "支持"
          },
          {
            "属性": "MCP支持",
            "Witsy": "有"
          },
          {
            "属性": "与文件对话",
            "Witsy": "有"
          },
          {
            "属性": "语音输入和输出",
            "Witsy": "有"
          },
          {
            "属性": "价格",
            "Witsy": "免费；云端API另行计费"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**平台：**3.5.2 提供 macOS（Apple 芯片和 Intel）、Windows（x64、ARM64）和 Linux（x64）版本。",
          "**下载大小：**视安装包约 300 至 570 MB。",
          "**本地模型：**README 未给出内存或显卡下限，取决于在 Ollama 或 LM Studio 中运行的模型。",
          "**本地 Whisper：**需要下载较大的模型文件。"
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Witsy能做什么",
        "content": [
          "**Witsy把聊天窗口与系统级快捷键结合起来，让你用语言模型撰写和修改文字。** README列出了支持视觉模型的聊天、草稿板、可保存的专家提示词、长期记忆、智能体，以及通过在线服务生成图像和视频。",
          "文档对话会把你的文件建立索引供会话检索，嵌入可来自OpenAI、Ollama，自3.5.2起还可用LM Studio。本地HTTP API和命令行客户端让脚本可以调用运行中的应用。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "哪些在本地运行，哪些不在",
        "content": [
          "**聊天、文档嵌入和听写可以在本地完成，但需要在设置中主动选择。**"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "聊天",
            "运行位置": "使用Ollama或LM Studio时在本机，否则在所选云端服务"
          },
          {
            "功能": "文档嵌入",
            "运行位置": "用Ollama或LM Studio在本地，或使用OpenAI"
          },
          {
            "功能": "听写",
            "运行位置": "本地Whisper（需下载模型）或在线语音服务"
          },
          {
            "功能": "朗读",
            "运行位置": "README只列出在线语音服务"
          },
          {
            "功能": "图像和视频生成",
            "运行位置": "主要为在线服务；图像方面列有Stable Diffusion WebUI"
          },
          {
            "功能": "网页搜索",
            "运行位置": "在线"
          }
        ],
        "items": [
          "源代码显示，应用通过update.electronjs.org检查更新。",
          "MCP服务器、代码执行和电脑操控功能会作用于你的系统或外部服务，启用前请确认。",
          "HTTP API默认在localhost上监听。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**就地写作。**`Shift+Control+Space` 打开输入框，把回答插入当前应用。",
          "**改写选中文字。**`Alt+Control+Space` 对选区执行 AI 命令。",
          "**询问自己的文件。**建立文档库、添加文件并接入对话。",
          "**脚本调用。**本地 HTTP API 默认监听 8090 端口。"
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "维护状况",
        "content": [
          "**主分支最近一次提交是2026年4月9日，3.5.2之后没有发布新版本。** 更新日志中有一个标注为开发中的3.6.0。",
          "仓库已迁移：2026年4月8日一次名为“relocation”的提交把项目链接改到了Kochava-Studios，该组织的GitHub主页称其为Kochava, Inc.的研发部门。仓库未被归档。",
          "旧地址nbonamy/witsy现在展示另一款产品Korus的横幅，称其来自Witsy的创作者。PromptQuorum在那里和当前README中都没有找到关于Witsy未来的说明。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有密钥就没有云端模型。**云服务商需要你的 API 密钥。",
          "**缺少嵌入模型。**OpenAI 嵌入需要密钥，Ollama 需要嵌入模型。",
          "**端口搞错。**若 8090 被占用，会改用下一个，托盘菜单可查看。",
          "**对外暴露 API。**HTTP 服务默认仅限本机，对外开放前请加认证。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy与替代应用",
        "content": [
          "目录中还收录了以下桌面聊天应用。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "Witsy",
            "适合的情况": "需要系统级写作快捷键和MCP，并接受项目停滞",
            "价格": "免费"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "适合的情况": "希望应用自己运行模型",
            "价格": "免费"
          },
          {
            "应用": "[Cherry Studio](/zh/local-llms/cherry-studio-ai-desktop-client)",
            "适合的情况": "想找另一款支持多家服务的AGPL客户端",
            "价格": "免费"
          },
          {
            "应用": "[Chatbox](/zh/local-llms/chatbox-review)",
            "适合的情况": "想要GPL许可证的聊天客户端",
            "价格": "免费"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合的情况": "主要用途是与文档对话",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Witsy已经停止开发了吗？",
            "a": "项目方没有这样宣布。从日期看它处于不活跃状态，因此本页给出警告。"
          },
          {
            "q": "需要API密钥吗？",
            "a": "只有云端服务和在线功能需要。README把Ollama作为免费的本地方案。"
          },
          {
            "q": "现在还能安装吗？",
            "a": "核对本页时，3.5.2的发布文件和Homebrew软件包都仍在列。没有更新的应用也不会获得新的安全修复。"
          },
          {
            "q": "AGPL-3.0许可证对我意味着什么？",
            "a": "你可以使用和研究代码。如果修改后提供给他人（包括通过网络提供），许可证要求公开你的源代码。请结合自身情况阅读许可证全文。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Witsy在一个桌面应用中涵盖很广：本地和云端服务、MCP、文档对话以及系统级快捷键。",
          "主要顾虑在于维护：自2026年4月起没有更新，修复以及对新模型或API的支持可能不会到来。新装的话，建议先考虑仍在更新的替代应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — 功能、模型服务、安装和HTTP API。",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — 版本、日期和安装包。",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — 各版本变更。",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — 许可证全文。",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — 更新检查地址。",
          "[提交历史](https://github.com/Kochava-Studios/witsy/commits/main) — 仓库活动与迁移。",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — 旧仓库地址。",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — macOS软件包与版本。",
          "[Kochava Studios](https://github.com/Kochava-Studios) — 组织说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 桌面、移动和网页聊天应用。",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/witsy-review-hero-ko.webp",
    "title": "Witsy 리뷰: Ollama로도 쓰는 MCP 도구",
    "seoTitle": "Witsy 리뷰: Ollama 로컬 모델에서도 MCP 도구",
    "intro": "⚠️ **2026년 4월 23일 이후 업데이트가 없습니다. Witsy 저장소에는 6개월 넘게 푸시가 없었고, 최신 버전(3.5.2)은 2026년 3월 4일에 나왔습니다. 유지 관리가 중단되었을 수 있으니 사용하기 전에 프로젝트 상태를 확인하십시오.** 이 리뷰는 앱의 기능, 내 컴퓨터에서 실행할 수 있는 부분, 다른 앱과의 차이를 다룹니다.",
    "metaDescription": "Witsy는 무료 데스크톱 도우미로, README에 따르면 Ollama 로컬 모델을 포함한 거의 모든 LLM에서 MCP 서버를 씁니다.",
    "twitterDescription": "README에 따르면 Witsy는 Ollama를 포함한 거의 모든 LLM에서 MCP를 쓰고 단축키로 다른 앱에서도 작동합니다.",
    "audience": "로컬·클라우드 모델과 MCP 도구를 한 앱에서 쓰고 싶고, 멈춘 프로젝트의 위험을 감수할 수 있는 데스크톱 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "witsy review",
    "targetKeywords": [
      "witsy 리뷰",
      "witsy 앱",
      "데스크톱 AI 어시스턴트",
      "MCP 클라이언트",
      "ollama 데스크톱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**README에 따르면 Witsy는 Ollama의 무료 로컬 모델을 포함해 거의 모든 언어 모델에서 MCP 도구를 쓰게 해 줍니다.** Windows, macOS, Linux용 오픈소스 데스크톱 도우미로, 단축키로 다른 프로그램 안에서도 쓸 수 있습니다. ⚠️ **2026년 4월 23일 이후 업데이트가 없습니다. 최신 릴리스 3.5.2는 2026년 3월 4일 자이며 유지 관리가 중단되었을 수 있습니다. 의존하기 전에 프로젝트를 확인하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Witsy를 로컬 모델만으로 쓸 수 있습니까?",
        "answer": "부분적으로 가능합니다. 채팅에는 내 컴퓨터에서 모델을 실행하는 Ollama나 LM Studio를 쓸 수 있습니다. Witsy 자체는 언어 모델을 실행하지 않으며 여러 기능이 온라인 서비스에 의존합니다.",
        "bullets": [
          "AGPL-3.0 라이선스이며 앱은 무료입니다. 클라우드 요금은 본인의 API 키에 청구됩니다.",
          "Windows, macOS, Linux용 설치 파일이 있습니다.",
          "2026년 봄 이후 움직임이 없으므로 도입 전에 고려하십시오."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Witsy 받기",
        "anchor": "get-it"
      },
      {
        "label": "Witsy 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-witsy"
      },
      {
        "label": "로컬과 클라우드",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "유지 관리 상태",
        "anchor": "maintenance"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Witsy는 여러 로컬·클라우드 AI 제공처를 하나의 화면에 모은 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 컴퓨터나 온라인의 모델을 지정한 뒤 채팅 창이나 다른 프로그램 안에서 바로 사용합니다."
          }
        ],
        "items": [
          "Prompt Anywhere와 AI Commands는 단축키로 다른 앱의 텍스트를 처리합니다.",
          "연결한 모델에서 MCP 서버를 사용할 수 있습니다.",
          "내 문서를 대상으로 대화할 수 있습니다.",
          "음성 기능에는 받아쓰기와 읽어 주기가 있습니다.",
          "코드는 현재 GitHub의 Kochava-Studios 조직에 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 저장소와 소스 파일을 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Witsy 받기",
        "content": [
          "**GitHub 릴리스 페이지에서 운영체제에 맞는 설치 파일을 내려받거나, macOS에서는 Homebrew를 사용합니다.** 로컬 모델을 쓰려면 Ollama나 LM Studio를 따로 설치한 뒤 Witsy에서 선택합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[witsyai.com](https://witsyai.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)"
          },
          {
            "항목": "macOS",
            "링크": "[버전 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.dmg`, Apple Silicon / Intel)"
          },
          {
            "항목": "Windows",
            "링크": "[버전 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`Setup.exe`)"
          },
          {
            "항목": "Linux",
            "링크": "[버전 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) (`.deb`, `.rpm`, `.zip`)"
          },
          {
            "항목": "Homebrew(macOS)",
            "링크": "`brew install --cask witsy`"
          },
          {
            "항목": "릴리스 목록",
            "링크": "[GitHub Releases](https://github.com/Kochava-Studios/witsy/releases)"
          }
        ],
        "note": "witsyai.com은 GitHub 저장소로 연결되므로 별도의 제품 사이트가 없으며, 개인정보 처리방침은 찾지 못했습니다. Homebrew 패키지는 macOS 12 이상이 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Witsy 설정 방법",
        "content": [
          "**순서는 [README](https://github.com/Kochava-Studios/witsy#readme)를 따릅니다.**"
        ],
        "numberedItems": [
          "[3.5.2 릴리스](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2)에서 설치 파일을 받거나 macOS에서 `brew install --cask witsy`를 실행합니다.",
          "로컬 채팅은 Ollama 또는 LM Studio를 설치하고 모델을 받습니다.",
          "클라우드 모델은 제공처별 API 키를 Witsy에 입력합니다.",
          "텍스트 입력란에서 `Shift+Control+Space`로 Prompt Anywhere를 써 봅니다.",
          "아무 앱에서 글을 선택하고 `Alt+Control+Space`로 AI 명령을 실행합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Witsy"
        ],
        "rows": [
          {
            "항목": "버전",
            "Witsy": "3.5.2 (2026년 3월 4일)"
          },
          {
            "항목": "마지막 업데이트",
            "Witsy": "2026년 4월 23일 (오래됨)"
          },
          {
            "항목": "라이선스",
            "Witsy": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Witsy": "Windows, macOS, Linux"
          },
          {
            "항목": "자체 모델 실행",
            "Witsy": "아니요, 제공처에 연결"
          },
          {
            "항목": "Ollama와 LM Studio",
            "Witsy": "지원"
          },
          {
            "항목": "OpenAI 호환 엔드포인트",
            "Witsy": "지원"
          },
          {
            "항목": "MCP 지원",
            "Witsy": "있음"
          },
          {
            "항목": "파일과 대화",
            "Witsy": "있음"
          },
          {
            "항목": "음성 입력과 출력",
            "Witsy": "있음"
          },
          {
            "항목": "가격",
            "Witsy": "무료, 클라우드 API는 유료"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**플랫폼:** 3.5.2는 macOS(Apple 실리콘, Intel), Windows(x64, ARM64), Linux(x64)용을 제공합니다.",
          "**다운로드 크기:** 패키지에 따라 약 300~570MB.",
          "**로컬 모델:** README에는 RAM·GPU 최소치가 없으며, Ollama나 LM Studio에서 돌리는 모델에 달려 있습니다.",
          "**로컬 Whisper:** 큰 모델 파일을 내려받아야 합니다."
        ]
      },
      "whatIs": {
        "id": "what-is-witsy",
        "title": "Witsy가 하는 일",
        "content": [
          "**Witsy는 채팅 창과, 언어 모델로 글을 쓰고 고치는 시스템 전역 단축키를 함께 제공합니다.** README에는 비전 모델 채팅, 스크래치패드, 저장해 두는 전문가 프롬프트, 장기 기억, 에이전트, 온라인 제공처를 통한 이미지·영상 생성이 나와 있습니다.",
          "문서 채팅은 파일을 저장소로 색인해 대화에서 검색합니다. 임베딩은 OpenAI나 Ollama를 쓰며, 3.5.2부터는 LM Studio도 가능합니다. 로컬 HTTP API와 명령줄 클라이언트로 실행 중인 앱을 스크립트에서 사용할 수 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬에서 실행되는 것과 아닌 것",
        "content": [
          "**채팅, 문서 임베딩, 받아쓰기는 로컬에서 실행할 수 있지만 설정에서 직접 선택해야 합니다.**"
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "채팅",
            "실행 위치": "Ollama나 LM Studio를 쓰면 내 컴퓨터, 그 외에는 선택한 클라우드 제공처"
          },
          {
            "기능": "문서 임베딩",
            "실행 위치": "Ollama나 LM Studio로 로컬 실행, 또는 OpenAI"
          },
          {
            "기능": "받아쓰기",
            "실행 위치": "로컬 Whisper(모델 다운로드 필요) 또는 온라인 음성 서비스"
          },
          {
            "기능": "읽어 주기",
            "실행 위치": "README에는 온라인 음성 제공처만 나옵니다"
          },
          {
            "기능": "이미지·영상 생성",
            "실행 위치": "주로 온라인 제공처, 이미지에는 Stable Diffusion WebUI가 기재됨"
          },
          {
            "기능": "웹 검색",
            "실행 위치": "온라인"
          }
        ],
        "items": [
          "소스 코드상 업데이트 확인 주소는 update.electronjs.org입니다.",
          "MCP 서버, 코드 실행, 컴퓨터 조작 기능은 내 시스템이나 외부 서비스에 작용하므로 무엇을 켜는지 확인하십시오.",
          "HTTP API는 기본적으로 localhost에서 수신합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**바로 쓰기.** `Shift+Control+Space`로 입력창을 열면 답이 사용 중인 앱에 삽입됩니다.",
          "**선택 글 다듬기.** `Alt+Control+Space`로 선택한 글에 AI 명령을 실행합니다.",
          "**내 파일에 질문.** 문서 저장소를 만들고 파일을 넣어 대화에 연결합니다.",
          "**자동화.** 로컬 HTTP API는 기본 8090 포트를 씁니다."
        ]
      },
      "maintenance": {
        "id": "maintenance",
        "title": "유지 관리 상태",
        "content": [
          "**메인 브랜치의 마지막 커밋은 2026년 4월 9일이며, 3.5.2 이후 새 버전은 없습니다.** 변경 기록에는 작업 중으로 표시된 3.6.0이 있습니다.",
          "저장소는 이전되었습니다. 2026년 4월 8일 \"relocation\"이라는 커밋에서 프로젝트 링크가 Kochava-Studios로 바뀌었고, 이 조직의 GitHub 프로필은 스스로를 Kochava, Inc.의 연구개발 부문으로 설명합니다. 저장소는 보관 처리되지 않았습니다.",
          "이전 주소인 nbonamy/witsy에는 지금 다른 제품 Korus의 배너가 있으며, Witsy를 만든 사람의 제품이라고 소개합니다. 그곳과 현재 README 어디에서도 Witsy의 향후 계획에 대한 설명은 찾지 못했습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**키 없이는 클라우드 모델을 못 씁니다.** 제공처 API 키가 필요합니다.",
          "**임베딩 모델 누락.** OpenAI 임베딩은 키, Ollama는 임베딩 모델이 필요합니다.",
          "**포트 착각.** 8090이 사용 중이면 다음 포트를 쓰며 트레이 메뉴에 표시됩니다.",
          "**API 노출.** HTTP 서버는 기본적으로 로컬 전용이므로 외부 접근 전에 인증을 추가합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Witsy와 대안 비교",
        "content": [
          "다음 데스크톱 채팅 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Witsy",
            "이럴 때 선택": "시스템 전역 글쓰기 단축키와 MCP가 필요하고 멈춘 프로젝트를 감수할 때",
            "가격": "무료"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "앱이 직접 모델을 실행하길 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Cherry Studio](/ko/local-llms/cherry-studio-ai-desktop-client)",
            "이럴 때 선택": "여러 제공처를 지원하는 다른 AGPL 클라이언트를 찾을 때",
            "가격": "무료"
          },
          {
            "앱": "[Chatbox](/ko/local-llms/chatbox-review)",
            "이럴 때 선택": "GPL 라이선스 채팅 클라이언트를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "문서와 대화가 주 용도일 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Witsy는 개발이 중단되었습니까?",
            "a": "프로젝트가 그렇게 발표한 적은 없습니다. 날짜로 보면 활동이 없어 이 페이지에 경고를 표시했습니다."
          },
          {
            "q": "API 키가 필요합니까?",
            "a": "클라우드 제공처와 온라인 서비스에만 필요합니다. README는 Ollama를 무료 로컬 방법으로 소개합니다."
          },
          {
            "q": "지금도 설치할 수 있습니까?",
            "a": "확인 시점에 3.5.2 릴리스 파일과 Homebrew 패키지는 모두 게시되어 있었습니다. 업데이트가 없는 앱은 새 보안 수정도 받지 못합니다."
          },
          {
            "q": "AGPL-3.0 라이선스는 어떤 의미입니까?",
            "a": "코드를 사용하고 살펴볼 수 있습니다. 수정해서 네트워크를 통한 제공을 포함해 다른 사람에게 제공하면 소스 코드를 공개해야 합니다. 본인 상황에 맞게 라이선스 원문을 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Witsy는 로컬·클라우드 제공처, MCP, 문서 채팅, 시스템 전역 단축키를 하나의 데스크톱 앱에 담았습니다.",
          "가장 큰 우려는 유지 관리입니다. 2026년 4월 이후 업데이트가 없어 오류 수정이나 새 모델·API 지원이 이루어지지 않을 수 있습니다. 새로 설치한다면 업데이트가 이어지는 대안을 먼저 살펴보십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/Kochava-Studios/witsy#readme) — 기능, 제공처, 설치, HTTP API.",
          "[Release 3.5.2](https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2) — 버전, 날짜, 설치 파일.",
          "[CHANGELOG](https://github.com/Kochava-Studios/witsy/blob/main/CHANGELOG.md) — 버전별 변경 사항.",
          "[LICENSE](https://github.com/Kochava-Studios/witsy/blob/main/LICENSE) — 라이선스 원문.",
          "[autoupdate.ts](https://github.com/Kochava-Studios/witsy/blob/main/src/main/autoupdate.ts) — 업데이트 확인 주소.",
          "[커밋 기록](https://github.com/Kochava-Studios/witsy/commits/main) — 저장소 활동과 이전.",
          "[nbonamy/witsy](https://github.com/nbonamy/witsy) — 이전 저장소 주소.",
          "[Homebrew cask](https://formulae.brew.sh/cask/witsy) — macOS 패키지와 버전.",
          "[Kochava Studios](https://github.com/Kochava-Studios) — 조직 설명."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 데스크톱, 모바일, 웹 채팅 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
