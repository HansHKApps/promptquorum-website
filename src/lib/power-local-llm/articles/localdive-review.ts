// localdive Review: open-source voice computer-use agent with local models (Mac, Windows, Linux)
// Slug: localdive-review
// Facts read 2026-12-22 from github.com/EschatiaLabs/localdive (README incl. Privacy, Safety and FAQ, docs/models.md, docs/safety.md, docs/install.md, ROADMAP.md, SECURITY.md, pyproject.toml, GitHub API, releases v0.2.5 to v0.2.1, commits), npm registry, localdive.info and eschatialabs.com. Not hands-on tested, no network capture. README superlatives and the Skydive comparison are not repeated.
// Stale-project warning is OFF (release v0.2.5 on 2026-12-19, newest commit 2026-12-22). HQ flag TR: eschatialabs.com footer "Based in Türkiye" (no privacy policy, terms or imprint page found). Repository created 2026-12-15, so the review says plainly that the project is very new.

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
    "heroImage": "/images/localdive-review-hero-en.webp",
    "title": "localdive Review: Open-Source Voice Computer-Use Agent with Local Models for Mac, Windows and Linux",
    "seoTitle": "localdive Review: Local Voice Computer-Use Agent, Apache-2.0",
    "intro": "localdive is a free, Apache-2.0 open-source assistant from Eschatia Labs that listens, looks at your screen, points and clicks, using models that run on your own computer through Ollama. It lives in the tray or menu bar on macOS, Windows and Linux (X11) and also works as an MCP server for other agents. According to the project there is no telemetry and no account, and with local endpoints screenshots, audio and prompts stay on your machine. This review covers models, privacy, safety controls and limits.",
    "metaDescription": "localdive is a free Apache-2.0 voice computer-use agent: local models listen, see the screen, point and click on Mac, Windows and Linux. Models, privacy, safety and limits checked.",
    "twitterDescription": "localdive review: free open-source voice agent that clicks and types with local models, no telemetry according to the project. Sources checked, not hands-on tested.",
    "audience": "Developers and power users on macOS, Windows or Linux (X11) who want a voice or MCP-driven computer-use agent with local models and need the hardware, privacy, safety and licence facts.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "localdive review",
      "localdive computer use agent",
      "local computer use ai",
      "voice control computer local ai",
      "localdive mcp server"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive is a free, Apache-2.0 open-source computer-use agent from Eschatia Labs: local models listen to your voice or typed request, read the screen and point at, click or type into controls on macOS, Windows or Linux (X11); according to the project, with local endpoints screenshots, audio and prompts stay on your computer and the app has no telemetry or account.** The default profiles need Ollama and Python 3.11 or newer, and the repository was created on 15 December 2026, so the project is very new. This review rests on the repository, its documentation and the maker website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does localdive run its AI models locally?",
        "answer": "Yes by default, according to the project. The shipped profiles pull Qwen models for planning and a Deixis model for finding controls through Ollama on the same machine, and speech uses local sherpa-onnx models. You can point it at a remote OpenAI-compatible endpoint, which changes the privacy boundary.",
        "bullets": [
          "Free and Apache-2.0; no account; model weights and voice assets have their own licences.",
          "The smallest profile is listed for a CPU with 8 GB of RAM; the balanced profile for 16 GB.",
          "Latest release read: v0.2.5, published on 19 December 2026."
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
        "label": "Get localdive",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-localdive"
      },
      {
        "label": "Editions and AI",
        "anchor": "models-and-hardware"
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
            "text": "localdive is a free open-source assistant for macOS, Windows and Linux that uses local models to listen, look at the screen and click, type or point on your behalf."
          },
          {
            "type": "plain-terms",
            "text": "You start it once from the command line and speak or type a request. A local model picks each action from the screen and the accessibility tree; according to the project, risky actions need your confirmation and Escape pressed twice stops a task."
          }
        ],
        "items": [
          "Free Apache-2.0 open-source agent from Eschatia Labs for macOS, Windows and Linux (X11 sessions; Wayland has limits), installed with npm, Homebrew, Scoop, uv or pipx.",
          "The default profiles use local models through Ollama (tiny for 8 GB of RAM, balanced for 16 GB, max for a 24 GB GPU or Apple silicon with 32 GB); voice is optional.",
          "According to the project it has no telemetry and no account, and with local endpoints screenshots, audio and prompts stay on your computer; a remote endpoint or a hosted MCP client changes that.",
          "It controls your mouse, keyboard, screen and microphone: according to the project, risky actions need confirmation and dry run previews actions; the repository was created on 15 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get localdive",
        "content": [
          "**Install localdive with npm, Homebrew or Scoop, then run its setup command.** The README lists npx or npm for any OS with Node.js 18 or newer, Homebrew for macOS and Linux, Scoop for Windows, and uv or pipx from source. The default profiles also need Python 3.11 or newer and Ollama running on the same machine."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[localdive.info](https://localdive.info)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "The README says the project is free and Apache-2.0 licensed, and that model weights and voice assets have their own licences listed in its model registry. No paid plan is mentioned."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "localdive"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "localdive": "0.2.5"
          },
          {
            "Attribute": "Released",
            "localdive": "19 December 2026"
          },
          {
            "Attribute": "Last updated",
            "localdive": "Last commit 22 December 2026"
          },
          {
            "Attribute": "Licence",
            "localdive": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "localdive": "macOS, Windows, Linux (X11)"
          },
          {
            "Attribute": "Price",
            "localdive": "Free"
          },
          {
            "Attribute": "Maker",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "What localdive Does",
        "content": [
          "**localdive is a tray or menu bar assistant that listens, answers and works your computer in two modes: Do and Show me.** Do clicks, types, scrolls, drags, opens apps and presses keys; Show me points at the right control and explains the next step without clicking.",
          "According to the README it also runs as an MCP server, so Claude, Cursor, Codex, Hermes Agent and other MCP clients can use its screen, input and voice tools, and it has a Hermes Agent plugin. Voice is optional: you can type instead."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "Models and Hardware",
        "content": [
          "**localdive combines up to four local parts: optional voice, a model that finds controls, a decision model that picks each action and an optional language model for replies.** The README says the decision model scores a short list of labelled actions in one pass; localdive acts above a confidence threshold and asks you below it.",
          "PromptQuorum did not install localdive or run these models with it."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Tiny profile",
            "What the project says": "CPU, 8 GB RAM; Qwen3.5 2B plus Deixis 0.8B"
          },
          {
            "Item": "Balanced profile",
            "What the project says": "16 GB RAM; Qwen3.5 4B plus Deixis 4B"
          },
          {
            "Item": "Max profile",
            "What the project says": "24 GB GPU or Apple silicon with 32 GB RAM; Qwen3.5 27B"
          },
          {
            "Item": "Voice (optional)",
            "What the project says": "sherpa-onnx with Moonshine to listen, Kokoro or Piper to speak"
          },
          {
            "Item": "Other models",
            "What the project says": "Any OpenAI-compatible server; a custom decider must return first-token logprobs"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, localdive has no telemetry and no account, and with local endpoints screenshots, audio and prompts stay on your computer.** The network is used for installation and first model downloads; a remote model endpoint, the apps it opens and a hosted MCP client keep their own network behaviour."
        ],
        "items": [
          "The microphone stays open while voice is on and unmuted; you can mute it from the tray, use push-to-talk or turn listening off, and the project says audio is processed by a local speech model.",
          "Screen text can carry prompt injection: the project says it marks screen text as untrusted and checks actions in a safety policy outside the model, but that hostile text can still mislead the model.",
          "According to the project, risky actions such as sending, deleting, paying, installing, typing in a terminal or entering passwords need confirmation unless you use the yolo or allow-risky overrides; dry run previews actions and Escape pressed twice stops a task.",
          "Actions are logged as JSON lines on your machine; the project warns that the log can contain private text, so review it before sharing a bug report.",
          "Limits stated by the project: Linux works on X11 sessions (Wayland has input and capture limits), and controlling an elevated Windows app needs localdive to run elevated too.",
          "PromptQuorum did not inspect network traffic or test these safety controls."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive vs. Alternatives",
        "content": [
          "These computer-use tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "localdive",
            "Pick it when": "You want a local, voice-first computer-use agent for the desktop with an MCP server",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Browser Use](/power-local-llm/browser-use-review)",
            "Pick it when": "You want a Python library or CLI that drives a browser",
            "Price": "Freemium; MIT"
          },
          {
            "Tool": "[Everywhere](/power-local-llm/everywhere-review)",
            "Pick it when": "You want a desktop agent that reads your active window when summoned",
            "Price": "Free; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is localdive free?",
            "a": "Yes, according to the README: it is Apache-2.0 licensed with no subscription or account. Your hardware and power still apply, and model weights and voice assets have their own licences."
          },
          {
            "q": "What computer do I need?",
            "a": "According to the project, the tiny profile is for a CPU with 8 GB of RAM, the balanced profile for 16 GB and the max profile for a 24 GB GPU or Apple silicon with 32 GB. It needs Python 3.11 or newer and Ollama on the same machine, and the project notes that without a GPU you should expect to wait."
          },
          {
            "q": "Does localdive listen all the time?",
            "a": "The README says the microphone stays open while voice is on and unmuted, so you can speak without a hotkey. You can mute it from the tray, switch to push-to-talk or turn listening off, and with local endpoints audio is processed by a local speech model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "localdive suits developers and power users on macOS, Windows or Linux (X11) who want to try a voice or MCP-driven computer-use agent with local models, free and without an account, and who are comfortable installing Ollama and a Python tool.",
          "The reservations: the repository was created on 15 December 2026, the roadmap lists verifying the overlay, voice and hotkeys together on all three systems as upcoming work, it controls your mouse, keyboard and microphone, Linux needs X11, the project's own model tests show that small models differ widely at finding controls, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub repository and README](https://github.com/EschatiaLabs/localdive) — install, modes, privacy, FAQ and licence.",
          "[Models guide](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — profiles, hardware guide and tested models.",
          "[Safety guide](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — confirmation policy, dry run, stop controls and action log.",
          "[Eschatia Labs](https://eschatialabs.com) — maker website, based in Türkiye.",
          "[Releases](https://github.com/EschatiaLabs/localdive/releases) — version history."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Browser Use review](/power-local-llm/browser-use-review) — a library for browser agents.",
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
    "heroImage": "/images/localdive-review-hero-de.webp",
    "title": "localdive im Test: Open-Source-Sprachagent mit lokalen Modellen für Mac, Windows und Linux",
    "seoTitle": "localdive im Test: Lokaler Sprachagent für den Computer, Apache-2.0",
    "intro": "localdive ist ein kostenloser Open-Source-Assistent von Eschatia Labs unter der Apache-2.0-Lizenz, der zuhört, auf Ihren Bildschirm schaut, zeigt und klickt – mit Modellen, die über Ollama auf Ihrem eigenen Rechner laufen. Er sitzt in der Taskleiste oder Menüleiste von macOS, Windows und Linux (X11) und arbeitet auch als MCP-Server für andere Agenten. Laut Projekt gibt es keine Telemetrie und kein Konto, und mit lokalen Endpunkten bleiben Screenshots, Audio und Prompts auf Ihrem Rechner. Der Test behandelt Modelle, Datenschutz, Sicherheitsfunktionen und Grenzen.",
    "metaDescription": "localdive ist ein kostenloser Apache-2.0-Sprachagent für den Computer: Lokale Modelle hören zu, sehen den Bildschirm, zeigen und klicken auf Mac, Windows und Linux. Modelle, Datenschutz, Sicherheit und Grenzen geprüft.",
    "twitterDescription": "localdive im Test: kostenloser Open-Source-Sprachagent, der mit lokalen Modellen klickt und tippt, laut Projekt ohne Telemetrie. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler und Power-User unter macOS, Windows oder Linux (X11), die einen sprach- oder MCP-gesteuerten Computer-Agenten mit lokalen Modellen wollen und Fakten zu Hardware, Datenschutz, Sicherheit und Lizenz brauchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "localdive test",
      "localdive computer-agent",
      "lokale computer-use ki",
      "computer per sprache steuern lokale ki",
      "localdive mcp-server"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive ist ein kostenloser Open-Source-Computer-Agent von Eschatia Labs unter Apache-2.0: Lokale Modelle hören Ihre Stimme oder Ihre getippte Anfrage, lesen den Bildschirm und zeigen auf Bedienelemente, klicken oder tippen unter macOS, Windows oder Linux (X11); laut Projekt bleiben mit lokalen Endpunkten Screenshots, Audio und Prompts auf Ihrem Rechner, und die App hat weder Telemetrie noch Konto.** Die Standardprofile brauchen Ollama und Python 3.11 oder neuer, und das Repository wurde am 15. Dezember 2026 angelegt – das Projekt ist also sehr neu. Der Test beruht auf Repository, Dokumentation und Website des Herstellers, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt localdive seine KI-Modelle lokal aus?",
        "answer": "Standardmäßig ja, laut Projekt. Die mitgelieferten Profile laden über Ollama auf demselben Rechner Qwen-Modelle zum Planen und ein Deixis-Modell zum Finden von Bedienelementen; die Sprache nutzt lokale sherpa-onnx-Modelle. Sie können einen entfernten OpenAI-kompatiblen Endpunkt eintragen, was die Datenschutzgrenze verschiebt.",
        "bullets": [
          "Kostenlos und Apache-2.0; kein Konto; Modellgewichte und Sprachdateien haben eigene Lizenzen.",
          "Das kleinste Profil ist für eine CPU mit 8 GB RAM angegeben, das ausgewogene Profil für 16 GB.",
          "Zuletzt gelesenes Release: v0.2.5 vom 19. Dezember 2026."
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
        "label": "localdive holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-localdive"
      },
      {
        "label": "Editionen und KI",
        "anchor": "models-and-hardware"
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
            "text": "localdive ist ein kostenloser Open-Source-Assistent für macOS, Windows und Linux, der mit lokalen Modellen zuhört, den Bildschirm ansieht und für Sie klickt, tippt oder zeigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten ihn einmal über die Kommandozeile und sprechen oder tippen eine Anfrage. Ein lokales Modell wählt jede Aktion anhand von Bildschirm und Bedienungshilfen-Baum; laut Projekt brauchen riskante Aktionen Ihre Bestätigung, und zweimal Escape stoppt eine Aufgabe."
          }
        ],
        "items": [
          "Kostenloser Open-Source-Agent von Eschatia Labs unter Apache-2.0 für macOS, Windows und Linux (X11-Sitzungen; Wayland hat Einschränkungen), installierbar mit npm, Homebrew, Scoop, uv oder pipx.",
          "Die Standardprofile nutzen lokale Modelle über Ollama (tiny für 8 GB RAM, balanced für 16 GB, max für eine 24-GB-GPU oder Apple Silicon mit 32 GB); Sprache ist optional.",
          "Laut Projekt gibt es keine Telemetrie und kein Konto, und mit lokalen Endpunkten bleiben Screenshots, Audio und Prompts auf Ihrem Rechner; ein entfernter Endpunkt oder ein gehosteter MCP-Client ändert das.",
          "Er steuert Maus, Tastatur, Bildschirm und Mikrofon: Laut Projekt brauchen riskante Aktionen eine Bestätigung und ein Probelauf zeigt Aktionen vorab; das Repository wurde am 15. Dezember 2026 angelegt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "localdive bekommen",
        "content": [
          "**Installieren Sie localdive mit npm, Homebrew oder Scoop und führen Sie dann den Setup-Befehl aus.** Die README nennt npx oder npm für jedes System mit Node.js 18 oder neuer, Homebrew für macOS und Linux, Scoop für Windows sowie uv oder pipx aus dem Quellcode. Die Standardprofile brauchen außerdem Python 3.11 oder neuer und Ollama auf demselben Rechner."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[localdive.info](https://localdive.info)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "Laut README ist das Projekt kostenlos und unter Apache-2.0 lizenziert; Modellgewichte und Sprachdateien haben eigene Lizenzen, die im Modellregister stehen. Ein kostenpflichtiger Tarif wird nicht erwähnt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "localdive"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "localdive": "0.2.5"
          },
          {
            "Merkmal": "Veröffentlicht",
            "localdive": "19. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "localdive": "Letzter Commit 22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "localdive": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "localdive": "macOS, Windows, Linux (X11)"
          },
          {
            "Merkmal": "Preis",
            "localdive": "Kostenlos"
          },
          {
            "Merkmal": "Entwickler",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "Was localdive kann",
        "content": [
          "**localdive ist ein Assistent in Tray oder Menüleiste, der zuhört, antwortet und Ihren Computer bedient, in zwei Modi: Do und Show me.** Do klickt, tippt, scrollt, zieht, öffnet Apps und drückt Tasten; Show me zeigt auf das richtige Bedienelement und erklärt den nächsten Schritt, ohne zu klicken.",
          "Laut README läuft er auch als MCP-Server, sodass Claude, Cursor, Codex, Hermes Agent und andere MCP-Clients seine Bildschirm-, Eingabe- und Sprachwerkzeuge nutzen können; dazu gibt es ein Hermes-Agent-Plugin. Sprache ist optional: Sie können auch tippen."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "Modelle und Hardware",
        "content": [
          "**localdive kombiniert bis zu vier lokale Bausteine: optionale Sprache, ein Modell zum Finden von Bedienelementen, ein Entscheidungsmodell für jede Aktion und ein optionales Sprachmodell für Antworten.** Laut README bewertet das Entscheidungsmodell eine kurze Liste benannter Aktionen in einem Durchgang; über einer Vertrauensschwelle handelt localdive, darunter fragt es Sie.",
          "PromptQuorum hat localdive nicht installiert und keines dieser Modelle damit betrieben."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Profil tiny",
            "Laut Projekt": "CPU, 8 GB RAM; Qwen3.5 2B plus Deixis 0.8B"
          },
          {
            "Punkt": "Profil balanced",
            "Laut Projekt": "16 GB RAM; Qwen3.5 4B plus Deixis 4B"
          },
          {
            "Punkt": "Profil max",
            "Laut Projekt": "24-GB-GPU oder Apple Silicon mit 32 GB RAM; Qwen3.5 27B"
          },
          {
            "Punkt": "Sprache (optional)",
            "Laut Projekt": "sherpa-onnx mit Moonshine zum Zuhören, Kokoro oder Piper zum Sprechen"
          },
          {
            "Punkt": "Andere Modelle",
            "Laut Projekt": "Jeder OpenAI-kompatible Server; ein eigener Decider muss Logprobs des ersten Tokens liefern"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt hat localdive keine Telemetrie und kein Konto, und mit lokalen Endpunkten bleiben Screenshots, Audio und Prompts auf Ihrem Rechner.** Das Netz wird für die Installation und die ersten Modell-Downloads genutzt; ein entfernter Modell-Endpunkt, die geöffneten Apps und ein gehosteter MCP-Client haben ihr eigenes Netzwerkverhalten."
        ],
        "items": [
          "Das Mikrofon bleibt offen, solange Sprache an und nicht stummgeschaltet ist; Sie können es über das Tray stummschalten, Push-to-talk nutzen oder das Zuhören ausschalten, und laut Projekt verarbeitet ein lokales Sprachmodell das Audio.",
          "Bildschirmtext kann Prompt Injection enthalten: Laut Projekt wird er als nicht vertrauenswürdig markiert und eine Sicherheitsrichtlinie außerhalb des Modells prüft Aktionen, doch feindlicher Text kann das Modell weiterhin in die Irre führen.",
          "Laut Projekt brauchen riskante Aktionen wie Senden, Löschen, Bezahlen, Installieren, Tippen in einem Terminal oder Passworteingaben eine Bestätigung, außer Sie nutzen die Overrides yolo oder allow-risky; ein Probelauf zeigt Aktionen vorab, und zweimal Escape stoppt eine Aufgabe.",
          "Aktionen werden als JSON-Zeilen auf Ihrem Rechner protokolliert; laut Projekt kann das Protokoll private Texte enthalten, prüfen Sie es also vor dem Teilen eines Fehlerberichts.",
          "Vom Projekt genannte Grenzen: Linux funktioniert in X11-Sitzungen (Wayland hat Einschränkungen bei Eingabe und Aufnahme), und für eine App mit erhöhten Rechten unter Windows muss localdive ebenfalls mit erhöhten Rechten laufen.",
          "PromptQuorum hat den Netzwerkverkehr nicht untersucht und diese Sicherheitsfunktionen nicht getestet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive im Vergleich",
        "content": [
          "Diese Computer-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "localdive",
            "Wählen, wenn": "Sie wollen einen lokalen, sprachorientierten Computer-Agenten für den Desktop mit MCP-Server",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Browser Use](/de/power-local-llm/browser-use-review)",
            "Wählen, wenn": "Sie wollen eine Python-Bibliothek oder CLI, die einen Browser steuert",
            "Preis": "Freemium; MIT"
          },
          {
            "Tool": "[Everywhere](/de/power-local-llm/everywhere-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Agenten, der beim Aufruf Ihr aktives Fenster liest",
            "Preis": "Kostenlos; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist localdive kostenlos?",
            "a": "Ja, laut README: Es steht unter Apache-2.0, ohne Abo und ohne Konto. Hardware und Strom kosten weiterhin, und Modellgewichte und Sprachdateien haben eigene Lizenzen."
          },
          {
            "q": "Welchen Rechner brauche ich?",
            "a": "Laut Projekt ist das Profil tiny für eine CPU mit 8 GB RAM gedacht, balanced für 16 GB und max für eine 24-GB-GPU oder Apple Silicon mit 32 GB. Nötig sind Python 3.11 oder neuer und Ollama auf demselben Rechner; ohne GPU sollten Sie laut Projekt mit Wartezeiten rechnen."
          },
          {
            "q": "Hört localdive ständig zu?",
            "a": "Laut README bleibt das Mikrofon offen, solange Sprache an und nicht stummgeschaltet ist, sodass Sie ohne Tastenkürzel sprechen können. Sie können es über das Tray stummschalten, auf Push-to-talk wechseln oder das Zuhören ausschalten; mit lokalen Endpunkten verarbeitet ein lokales Sprachmodell das Audio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "localdive eignet sich für Entwickler und Power-User unter macOS, Windows oder Linux (X11), die einen sprach- oder MCP-gesteuerten Computer-Agenten mit lokalen Modellen ausprobieren wollen, kostenlos und ohne Konto, und die Ollama und ein Python-Werkzeug installieren können.",
          "Die Vorbehalte: Das Repository wurde am 15. Dezember 2026 angelegt, laut Roadmap steht die gemeinsame Prüfung von Overlay, Sprache und Tastenkürzeln auf allen drei Systemen noch aus, es steuert Maus, Tastatur und Mikrofon, Linux braucht X11, die eigenen Modelltests des Projekts zeigen große Unterschiede zwischen kleinen Modellen beim Finden von Bedienelementen, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-Repository und README](https://github.com/EschatiaLabs/localdive) — Installation, Modi, Datenschutz, FAQ und Lizenz.",
          "[Modellanleitung](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — Profile, Hardware-Empfehlung und getestete Modelle.",
          "[Sicherheitsanleitung](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — Bestätigungsrichtlinie, Probelauf, Stopp-Funktionen und Aktionsprotokoll.",
          "[Eschatia Labs](https://eschatialabs.com) — Website des Herstellers, Sitz in der Türkei.",
          "[Releases](https://github.com/EschatiaLabs/localdive/releases) — Versionsverlauf."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Browser Use im Test](/de/power-local-llm/browser-use-review) — eine Bibliothek für Browser-Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    "heroImage": "/images/localdive-review-hero-es.webp",
    "title": "Reseña de localdive: agente de voz de código abierto con modelos locales para Mac, Windows y Linux",
    "seoTitle": "Reseña de localdive: agente de voz local para el equipo, Apache-2.0",
    "intro": "localdive es un asistente de código abierto gratuito de Eschatia Labs con licencia Apache-2.0 que escucha, mira tu pantalla, señala y hace clic con modelos que se ejecutan en tu propio equipo mediante Ollama. Vive en la bandeja o la barra de menús de macOS, Windows y Linux (X11) y también funciona como servidor MCP para otros agentes. Según el proyecto no hay telemetría ni cuenta, y con puntos de acceso locales las capturas de pantalla, el audio y los prompts se quedan en tu equipo. Esta reseña cubre modelos, privacidad, controles de seguridad y límites.",
    "metaDescription": "localdive es un agente de voz gratuito con licencia Apache-2.0: modelos locales escuchan, ven la pantalla, señalan y hacen clic en Mac, Windows y Linux. Modelos, privacidad, seguridad y límites revisados.",
    "twitterDescription": "Reseña de localdive: agente de voz gratuito de código abierto que hace clic y escribe con modelos locales, sin telemetría según el proyecto. Fuentes revisadas, sin prueba práctica.",
    "audience": "Desarrolladores y usuarios avanzados de macOS, Windows o Linux (X11) que quieren un agente de uso del equipo controlado por voz o MCP con modelos locales y necesitan datos de hardware, privacidad, seguridad y licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "reseña localdive",
      "localdive agente de uso del equipo",
      "ia local computer use",
      "controlar el equipo por voz ia local",
      "localdive servidor mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive es un agente de uso del equipo de código abierto, gratuito y con licencia Apache-2.0, de Eschatia Labs: modelos locales escuchan tu voz o tu petición escrita, leen la pantalla y señalan, hacen clic o escriben en controles de macOS, Windows o Linux (X11); según el proyecto, con puntos de acceso locales las capturas, el audio y los prompts se quedan en tu equipo y la app no tiene telemetría ni cuenta.** Los perfiles por defecto necesitan Ollama y Python 3.11 o posterior, y el repositorio se creó el 15 de diciembre de 2026, así que el proyecto es muy nuevo. Esta reseña se basa en el repositorio, su documentación y el sitio del fabricante, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿localdive ejecuta sus modelos de IA en local?",
        "answer": "Sí por defecto, según el proyecto. Los perfiles incluidos descargan con Ollama, en la misma máquina, modelos Qwen para planificar y un modelo Deixis para encontrar controles, y la voz usa modelos locales de sherpa-onnx. Puedes apuntar a un punto de acceso remoto compatible con OpenAI, lo que cambia el límite de privacidad.",
        "bullets": [
          "Gratis y Apache-2.0; sin cuenta; los pesos de modelos y los recursos de voz tienen licencias propias.",
          "El perfil más pequeño se indica para una CPU con 8 GB de RAM; el equilibrado, para 16 GB.",
          "Última versión leída: v0.2.5, publicada el 19 de diciembre de 2026."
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
        "label": "Obtener localdive",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-localdive"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "models-and-hardware"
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
            "text": "localdive es un asistente de código abierto gratuito para macOS, Windows y Linux que usa modelos locales para escuchar, mirar la pantalla y hacer clic, escribir o señalar por ti."
          },
          {
            "type": "plain-terms",
            "text": "Lo inicias una vez desde la línea de comandos y hablas o escribes una petición. Un modelo local elige cada acción a partir de la pantalla y el árbol de accesibilidad; según el proyecto, las acciones de riesgo requieren tu confirmación y pulsar Escape dos veces detiene una tarea."
          }
        ],
        "items": [
          "Agente de código abierto gratuito con licencia Apache-2.0 de Eschatia Labs para macOS, Windows y Linux (sesiones X11; Wayland tiene limitaciones), que se instala con npm, Homebrew, Scoop, uv o pipx.",
          "Los perfiles por defecto usan modelos locales mediante Ollama (tiny para 8 GB de RAM, balanced para 16 GB, max para una GPU de 24 GB o Apple silicon con 32 GB); la voz es opcional.",
          "Según el proyecto no tiene telemetría ni cuenta, y con puntos de acceso locales las capturas, el audio y los prompts se quedan en tu equipo; un punto de acceso remoto o un cliente MCP alojado lo cambia.",
          "Controla tu ratón, teclado, pantalla y micrófono: según el proyecto, las acciones de riesgo requieren confirmación y la ejecución en seco muestra las acciones de antemano; el repositorio se creó el 15 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir localdive",
        "content": [
          "**Instala localdive con npm, Homebrew o Scoop y luego ejecuta su comando de configuración.** El README indica npx o npm para cualquier sistema con Node.js 18 o posterior, Homebrew para macOS y Linux, Scoop para Windows y uv o pipx desde el código fuente. Los perfiles por defecto necesitan además Python 3.11 o posterior y Ollama en la misma máquina."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[localdive.info](https://localdive.info)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "El README indica que el proyecto es gratuito y con licencia Apache-2.0, y que los pesos de los modelos y los recursos de voz tienen licencias propias, listadas en su registro de modelos. No se menciona ningún plan de pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "localdive"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "localdive": "0.2.5"
          },
          {
            "Atributo": "Publicada",
            "localdive": "19 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "localdive": "Último commit el 22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "localdive": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "localdive": "macOS, Windows, Linux (X11)"
          },
          {
            "Atributo": "Precio",
            "localdive": "Gratis"
          },
          {
            "Atributo": "Autor",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "Qué hace localdive",
        "content": [
          "**localdive es un asistente de la bandeja o la barra de menús que escucha, responde y maneja tu equipo en dos modos: Do y Show me.** Do hace clic, escribe, se desplaza, arrastra, abre apps y pulsa teclas; Show me señala el control correcto y explica el siguiente paso sin hacer clic.",
          "Según el README también funciona como servidor MCP, de modo que Claude, Cursor, Codex, Hermes Agent y otros clientes MCP pueden usar sus herramientas de pantalla, entrada y voz, y tiene un plugin para Hermes Agent. La voz es opcional: puedes escribir."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "Modelos y hardware",
        "content": [
          "**localdive combina hasta cuatro piezas locales: voz opcional, un modelo que encuentra controles, un modelo de decisión que elige cada acción y un modelo de lenguaje opcional para las respuestas.** Según el README, el modelo de decisión puntúa una lista corta de acciones etiquetadas en una sola pasada; localdive actúa por encima de un umbral de confianza y te pregunta por debajo.",
          "PromptQuorum no instaló localdive ni ejecutó estos modelos con él."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Perfil tiny",
            "Qué dice el proyecto": "CPU, 8 GB de RAM; Qwen3.5 2B más Deixis 0.8B"
          },
          {
            "Elemento": "Perfil balanced",
            "Qué dice el proyecto": "16 GB de RAM; Qwen3.5 4B más Deixis 4B"
          },
          {
            "Elemento": "Perfil max",
            "Qué dice el proyecto": "GPU de 24 GB o Apple silicon con 32 GB de RAM; Qwen3.5 27B"
          },
          {
            "Elemento": "Voz (opcional)",
            "Qué dice el proyecto": "sherpa-onnx con Moonshine para escuchar, Kokoro o Piper para hablar"
          },
          {
            "Elemento": "Otros modelos",
            "Qué dice el proyecto": "Cualquier servidor compatible con OpenAI; un decisor propio debe devolver logprobs del primer token"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, localdive no tiene telemetría ni cuenta, y con puntos de acceso locales las capturas, el audio y los prompts se quedan en tu equipo.** La red se usa para la instalación y las primeras descargas de modelos; un punto de acceso de modelo remoto, las apps que abre y un cliente MCP alojado tienen su propio comportamiento de red."
        ],
        "items": [
          "El micrófono permanece abierto mientras la voz está activada y sin silenciar; puedes silenciarlo desde la bandeja, usar pulsar para hablar o desactivar la escucha, y el proyecto dice que un modelo de voz local procesa el audio.",
          "El texto de la pantalla puede contener inyección de prompts: el proyecto dice que lo marca como no fiable y que una política de seguridad fuera del modelo comprueba las acciones, pero que un texto hostil aún puede engañar al modelo.",
          "Según el proyecto, las acciones de riesgo, como enviar, borrar, pagar, instalar, escribir en un terminal o introducir contraseñas, requieren confirmación salvo que uses las anulaciones yolo o allow-risky; la ejecución en seco muestra las acciones de antemano y pulsar Escape dos veces detiene una tarea.",
          "Las acciones se registran como líneas JSON en tu equipo; el proyecto advierte de que el registro puede contener texto privado, así que revísalo antes de compartir un informe de error.",
          "Límites indicados por el proyecto: Linux funciona en sesiones X11 (Wayland tiene límites de entrada y captura), y para controlar una app con privilegios elevados en Windows, localdive también debe ejecutarse con privilegios elevados.",
          "PromptQuorum no inspeccionó el tráfico de red ni probó estos controles de seguridad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive frente a las alternativas",
        "content": [
          "Estas herramientas de uso del equipo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "localdive",
            "Elígela cuando": "Quieres un agente local de uso del equipo, centrado en la voz, para el escritorio y con servidor MCP",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Browser Use](/es/power-local-llm/browser-use-review)",
            "Elígela cuando": "Quieres una biblioteca de Python o CLI que controle un navegador",
            "Precio": "Freemium; MIT"
          },
          {
            "Herramienta": "[Everywhere](/es/power-local-llm/everywhere-review)",
            "Elígela cuando": "Quieres un agente de escritorio que lee tu ventana activa al invocarlo",
            "Precio": "Gratis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿localdive es gratis?",
            "a": "Sí, según el README: tiene licencia Apache-2.0, sin suscripción ni cuenta. Tu hardware y la electricidad siguen contando, y los pesos de modelos y los recursos de voz tienen licencias propias."
          },
          {
            "q": "¿Qué equipo necesito?",
            "a": "Según el proyecto, el perfil tiny es para una CPU con 8 GB de RAM, el balanced para 16 GB y el max para una GPU de 24 GB o Apple silicon con 32 GB. Necesita Python 3.11 o posterior y Ollama en la misma máquina, y el proyecto advierte de que sin GPU conviene esperar tiempos largos."
          },
          {
            "q": "¿localdive escucha todo el tiempo?",
            "a": "El README dice que el micrófono permanece abierto mientras la voz está activada y sin silenciar, para que puedas hablar sin atajo de teclado. Puedes silenciarlo desde la bandeja, pasar a pulsar para hablar o desactivar la escucha; con puntos de acceso locales, un modelo de voz local procesa el audio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "localdive encaja con desarrolladores y usuarios avanzados de macOS, Windows o Linux (X11) que quieren probar un agente de uso del equipo controlado por voz o MCP con modelos locales, gratis y sin cuenta, y que se sienten cómodos instalando Ollama y una herramienta de Python.",
          "Las reservas: el repositorio se creó el 15 de diciembre de 2026, la hoja de ruta incluye como trabajo futuro verificar a la vez la superposición, la voz y los atajos en los tres sistemas, controla tu ratón, teclado y micrófono, Linux necesita X11, las propias pruebas de modelos del proyecto muestran grandes diferencias entre modelos pequeños al encontrar controles y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de GitHub y README](https://github.com/EschatiaLabs/localdive) — instalación, modos, privacidad, preguntas frecuentes y licencia.",
          "[Guía de modelos](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — perfiles, guía de hardware y modelos probados.",
          "[Guía de seguridad](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — política de confirmación, ejecución en seco, controles de parada y registro de acciones.",
          "[Eschatia Labs](https://eschatialabs.com) — sitio del fabricante, con sede en Turquía.",
          "[Versiones](https://github.com/EschatiaLabs/localdive/releases) — historial de versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Browser Use](/es/power-local-llm/browser-use-review) — una biblioteca para agentes de navegador.",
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
    "heroImage": "/images/localdive-review-hero-fr.webp",
    "title": "Test de localdive : agent vocal open source avec modèles locaux pour Mac, Windows et Linux",
    "seoTitle": "Test de localdive : agent vocal local pour l’ordinateur, Apache-2.0",
    "intro": "localdive est un assistant open source gratuit d’Eschatia Labs, sous licence Apache-2.0, qui écoute, regarde votre écran, pointe et clique avec des modèles exécutés sur votre propre ordinateur via Ollama. Il se place dans la barre d’état ou la barre des menus de macOS, Windows et Linux (X11) et fonctionne aussi comme serveur MCP pour d’autres agents. Selon le projet, il n’y a ni télémétrie ni compte, et avec des points d’accès locaux, captures d’écran, audio et prompts restent sur votre machine. Ce test couvre les modèles, la confidentialité, les contrôles de sécurité et les limites.",
    "metaDescription": "localdive est un agent vocal gratuit sous licence Apache-2.0 : des modèles locaux écoutent, voient l’écran, pointent et cliquent sur Mac, Windows et Linux. Modèles, confidentialité, sécurité et limites vérifiés.",
    "twitterDescription": "Test de localdive : agent vocal open source gratuit qui clique et tape avec des modèles locaux, sans télémétrie selon le projet. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs et utilisateurs avancés de macOS, Windows ou Linux (X11) qui veulent un agent de pilotage de l’ordinateur par la voix ou MCP avec des modèles locaux et ont besoin des faits sur le matériel, la confidentialité, la sécurité et la licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "test localdive",
      "localdive agent computer use",
      "ia locale computer use",
      "piloter son ordinateur à la voix ia locale",
      "localdive serveur mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive est un agent de pilotage de l’ordinateur open source, gratuit et sous licence Apache-2.0, d’Eschatia Labs : des modèles locaux écoutent votre voix ou votre demande saisie, lisent l’écran et pointent, cliquent ou tapent dans des contrôles sous macOS, Windows ou Linux (X11) ; selon le projet, avec des points d’accès locaux, captures d’écran, audio et prompts restent sur votre ordinateur et l’appli n’a ni télémétrie ni compte.** Les profils par défaut exigent Ollama et Python 3.11 ou plus récent, et le dépôt a été créé le 15 décembre 2026 : le projet est donc très récent. Ce test repose sur le dépôt, sa documentation et le site du fabricant, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "localdive exécute-t-il ses modèles d’IA en local ?",
        "answer": "Oui par défaut, selon le projet. Les profils fournis téléchargent via Ollama, sur la même machine, des modèles Qwen pour planifier et un modèle Deixis pour trouver les contrôles, et la voix utilise des modèles locaux sherpa-onnx. Vous pouvez viser un point d’accès distant compatible OpenAI, ce qui déplace la frontière de confidentialité.",
        "bullets": [
          "Gratuit et Apache-2.0 ; pas de compte ; les poids des modèles et les ressources vocales ont leurs propres licences.",
          "Le plus petit profil est indiqué pour un processeur avec 8 Go de RAM ; le profil équilibré pour 16 Go.",
          "Dernière version lue : v0.2.5, publiée le 19 décembre 2026."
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
        "label": "Obtenir localdive",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-localdive"
      },
      {
        "label": "Éditions et IA",
        "anchor": "models-and-hardware"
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
            "text": "localdive est un assistant open source gratuit pour macOS, Windows et Linux qui utilise des modèles locaux pour écouter, regarder l’écran et cliquer, taper ou pointer à votre place."
          },
          {
            "type": "plain-terms",
            "text": "Vous le lancez une fois en ligne de commande et vous parlez ou tapez une demande. Un modèle local choisit chaque action à partir de l’écran et de l’arbre d’accessibilité ; selon le projet, les actions risquées demandent votre confirmation, et deux appuis sur Échap arrêtent une tâche."
          }
        ],
        "items": [
          "Agent open source gratuit sous licence Apache-2.0 d’Eschatia Labs pour macOS, Windows et Linux (sessions X11 ; Wayland a des limites), installé avec npm, Homebrew, Scoop, uv ou pipx.",
          "Les profils par défaut utilisent des modèles locaux via Ollama (tiny pour 8 Go de RAM, balanced pour 16 Go, max pour un GPU de 24 Go ou Apple silicon avec 32 Go) ; la voix est optionnelle.",
          "Selon le projet, il n’y a ni télémétrie ni compte, et avec des points d’accès locaux, captures d’écran, audio et prompts restent sur votre ordinateur ; un point d’accès distant ou un client MCP hébergé change cela.",
          "Il pilote votre souris, clavier, écran et micro : selon le projet, les actions risquées demandent confirmation et un essai à blanc prévisualise les actions ; le dépôt a été créé le 15 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir localdive",
        "content": [
          "**Installez localdive avec npm, Homebrew ou Scoop, puis lancez sa commande de configuration.** Le README indique npx ou npm pour tout système avec Node.js 18 ou plus récent, Homebrew pour macOS et Linux, Scoop pour Windows, et uv ou pipx depuis les sources. Les profils par défaut exigent aussi Python 3.11 ou plus récent et Ollama sur la même machine."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[localdive.info](https://localdive.info)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "Le README indique que le projet est gratuit et sous licence Apache-2.0, et que les poids des modèles et les ressources vocales ont leurs propres licences, listées dans son registre de modèles. Aucune offre payante n’est mentionnée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "localdive"
        ],
        "rows": [
          {
            "Critère": "Version",
            "localdive": "0.2.5"
          },
          {
            "Critère": "Publiée le",
            "localdive": "19 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "localdive": "Dernier commit le 22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "localdive": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "localdive": "macOS, Windows, Linux (X11)"
          },
          {
            "Critère": "Prix",
            "localdive": "Gratuit"
          },
          {
            "Critère": "Auteur",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "Ce que fait localdive",
        "content": [
          "**localdive est un assistant de la barre d’état ou de la barre des menus qui écoute, répond et utilise votre ordinateur selon deux modes : Do et Show me.** Do clique, tape, fait défiler, glisse, ouvre des applis et appuie sur des touches ; Show me pointe le bon contrôle et explique l’étape suivante sans cliquer.",
          "Selon le README, il fonctionne aussi comme serveur MCP, si bien que Claude, Cursor, Codex, Hermes Agent et d’autres clients MCP peuvent utiliser ses outils d’écran, de saisie et de voix, et il dispose d’un plugin pour Hermes Agent. La voix est optionnelle : vous pouvez taper."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "Modèles et matériel",
        "content": [
          "**localdive combine jusqu’à quatre éléments locaux : une voix optionnelle, un modèle qui trouve les contrôles, un modèle de décision qui choisit chaque action et un modèle de langage optionnel pour les réponses.** Selon le README, le modèle de décision note une courte liste d’actions étiquetées en une seule passe ; localdive agit au-dessus d’un seuil de confiance et vous demande en dessous.",
          "PromptQuorum n’a pas installé localdive ni fait tourner ces modèles avec."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Profil tiny",
            "Selon le projet": "Processeur, 8 Go de RAM ; Qwen3.5 2B plus Deixis 0.8B"
          },
          {
            "Élément": "Profil balanced",
            "Selon le projet": "16 Go de RAM ; Qwen3.5 4B plus Deixis 4B"
          },
          {
            "Élément": "Profil max",
            "Selon le projet": "GPU de 24 Go ou Apple silicon avec 32 Go de RAM ; Qwen3.5 27B"
          },
          {
            "Élément": "Voix (optionnelle)",
            "Selon le projet": "sherpa-onnx avec Moonshine pour écouter, Kokoro ou Piper pour parler"
          },
          {
            "Élément": "Autres modèles",
            "Selon le projet": "Tout serveur compatible OpenAI ; un décideur personnalisé doit renvoyer les logprobs du premier jeton"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, localdive n’a ni télémétrie ni compte, et avec des points d’accès locaux, captures d’écran, audio et prompts restent sur votre ordinateur.** Le réseau sert à l’installation et aux premiers téléchargements de modèles ; un point d’accès de modèle distant, les applis qu’il ouvre et un client MCP hébergé ont leur propre comportement réseau."
        ],
        "items": [
          "Le micro reste ouvert tant que la voix est activée et non coupée ; vous pouvez le couper depuis la barre d’état, utiliser l’appui pour parler ou désactiver l’écoute, et selon le projet un modèle vocal local traite l’audio.",
          "Le texte à l’écran peut contenir une injection de prompt : selon le projet, il est marqué comme non fiable et une politique de sécurité extérieure au modèle contrôle les actions, mais un texte hostile peut encore induire le modèle en erreur.",
          "Selon le projet, les actions risquées, comme envoyer, supprimer, payer, installer, taper dans un terminal ou saisir des mots de passe, demandent confirmation sauf si vous utilisez les options yolo ou allow-risky ; l’essai à blanc prévisualise les actions et deux appuis sur Échap arrêtent une tâche.",
          "Les actions sont journalisées en lignes JSON sur votre machine ; le projet avertit que le journal peut contenir du texte privé, relisez-le donc avant de partager un rapport de bogue.",
          "Limites indiquées par le projet : Linux fonctionne en session X11 (Wayland a des limites de saisie et de capture), et pour piloter une appli élevée sous Windows, localdive doit aussi s’exécuter avec des droits élevés.",
          "PromptQuorum n’a pas inspecté le trafic réseau ni testé ces contrôles de sécurité."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive face aux alternatives",
        "content": [
          "Ces outils de pilotage de l’ordinateur figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "localdive",
            "À choisir si": "Vous voulez un agent local de pilotage de l’ordinateur, axé voix, pour le bureau, avec serveur MCP",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Browser Use](/fr/power-local-llm/browser-use-review)",
            "À choisir si": "Vous voulez une bibliothèque Python ou une CLI qui pilote un navigateur",
            "Prix": "Freemium ; MIT"
          },
          {
            "Outil": "[Everywhere](/fr/power-local-llm/everywhere-review)",
            "À choisir si": "Vous voulez un agent de bureau qui lit votre fenêtre active quand on l’appelle",
            "Prix": "Gratuit ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "localdive est-il gratuit ?",
            "a": "Oui, selon le README : il est sous licence Apache-2.0, sans abonnement ni compte. Votre matériel et l’électricité restent à votre charge, et les poids des modèles et les ressources vocales ont leurs propres licences."
          },
          {
            "q": "De quel ordinateur ai-je besoin ?",
            "a": "Selon le projet, le profil tiny vise un processeur avec 8 Go de RAM, le balanced 16 Go et le max un GPU de 24 Go ou Apple silicon avec 32 Go. Il faut Python 3.11 ou plus récent et Ollama sur la même machine, et le projet précise que sans GPU il faut s’attendre à attendre."
          },
          {
            "q": "localdive écoute-t-il en permanence ?",
            "a": "Le README indique que le micro reste ouvert tant que la voix est activée et non coupée, afin de parler sans raccourci clavier. Vous pouvez le couper depuis la barre d’état, passer à l’appui pour parler ou désactiver l’écoute ; avec des points d’accès locaux, un modèle vocal local traite l’audio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "localdive convient aux développeurs et utilisateurs avancés de macOS, Windows ou Linux (X11) qui veulent essayer un agent de pilotage de l’ordinateur par la voix ou MCP avec des modèles locaux, gratuitement et sans compte, et qui savent installer Ollama et un outil Python.",
          "Les réserves : le dépôt a été créé le 15 décembre 2026, la feuille de route place la vérification conjointe de la surcouche, de la voix et des raccourcis sur les trois systèmes parmi les travaux à venir, il pilote votre souris, clavier et micro, Linux exige X11, les propres tests de modèles du projet montrent de grands écarts entre petits modèles pour trouver les contrôles, et il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt GitHub et README](https://github.com/EschatiaLabs/localdive) — installation, modes, confidentialité, FAQ et licence.",
          "[Guide des modèles](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — profils, guide matériel et modèles testés.",
          "[Guide de sécurité](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — politique de confirmation, essai à blanc, commandes d’arrêt et journal des actions.",
          "[Eschatia Labs](https://eschatialabs.com) — site du fabricant, basé en Turquie.",
          "[Versions](https://github.com/EschatiaLabs/localdive/releases) — historique des versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Browser Use](/fr/power-local-llm/browser-use-review) — une bibliothèque pour agents de navigateur.",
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
    "heroImage": "/images/localdive-review-hero-ja.webp",
    "title": "localdiveレビュー：ローカルモデルで動くMac・Windows・Linux向けオープンソースの音声操作エージェント",
    "seoTitle": "localdiveレビュー：ローカル音声PC操作エージェント、Apache-2.0",
    "intro": "localdiveは、Eschatia Labsが提供する無料のApache-2.0のオープンソースアシスタントで、Ollama経由で自分のコンピューター上で動くモデルを使い、音声を聞き、画面を見て、指し示し、クリックします。macOS、Windows、Linux（X11）のトレイまたはメニューバーに常駐し、他のエージェント向けのMCPサーバーとしても動作します。プロジェクトによると、テレメトリもアカウントもなく、ローカルのエンドポイントを使えばスクリーンショット、音声、プロンプトは端末の外に出ません。このレビューでは、モデル、プライバシー、安全機能、制約を確認します。",
    "metaDescription": "localdiveは無料のApache-2.0の音声PC操作エージェント。ローカルモデルが音声を聞き、画面を見て、Mac・Windows・Linuxで指し示しクリックします。モデル、プライバシー、安全性、制約を確認。",
    "twitterDescription": "localdiveレビュー：ローカルモデルでクリックや入力を行う無料のオープンソース音声エージェント。プロジェクトによるとテレメトリなし。出典を確認済み、実機テストは未実施。",
    "audience": "macOS、Windows、Linux（X11）で、ローカルモデルを使う音声またはMCP駆動のPC操作エージェントを試したく、ハードウェア、プライバシー、安全性、ライセンスの事実を知りたい開発者とパワーユーザー。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "localdive レビュー",
      "localdive コンピューター操作エージェント",
      "ローカルAI computer use",
      "音声でPC操作 ローカルAI",
      "localdive mcpサーバー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdiveは、Eschatia Labsが提供する無料のApache-2.0のオープンソースPC操作エージェントで、ローカルモデルが音声または入力した依頼を受け取り、画面を読み取って、macOS、Windows、Linux（X11）上のコントロールを指し示し、クリックし、入力します。プロジェクトによると、ローカルのエンドポイントを使えばスクリーンショット、音声、プロンプトは端末の外に出ず、アプリにテレメトリもアカウントもありません。** 既定のプロファイルにはOllamaとPython 3.11以降が必要で、リポジトリは2026年12月15日に作成されたばかりの、非常に新しいプロジェクトです。このレビューはリポジトリ、そのドキュメント、開発元のサイトに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "localdiveはAIモデルをローカルで動かしますか？",
        "answer": "既定ではそうです（プロジェクトによる）。付属プロファイルは、同じマシン上のOllama経由で、計画用のQwenモデルとコントロール検出用のDeixisモデルを取得し、音声にはローカルのsherpa-onnxモデルを使います。リモートのOpenAI互換エンドポイントを指定することもでき、その場合はプライバシーの境界が変わります。",
        "bullets": [
          "無料のApache-2.0で、アカウント不要。モデルの重みと音声アセットには各自のライセンスがあります。",
          "最小のプロファイルはCPUとRAM 8 GB向け、バランス型は16 GB向けと記載されています。",
          "確認した最新リリース：v0.2.5（2026年12月19日公開）。"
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
        "label": "localdiveの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-localdive"
      },
      {
        "label": "エディションとAI",
        "anchor": "models-and-hardware"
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
            "text": "localdiveは、ローカルモデルで音声を聞き、画面を見て、代わりにクリック、入力、指し示しを行う、macOS、Windows、Linux向けの無料のオープンソースアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "コマンドラインから一度起動し、話すか入力して依頼します。ローカルモデルが画面とアクセシビリティツリーから各操作を選びます。プロジェクトによると、リスクのある操作には確認が必要で、Escapeを2回押すとタスクを止められます。"
          }
        ],
        "items": [
          "Eschatia Labsの無料のApache-2.0のオープンソースエージェント。macOS、Windows、Linux（X11セッション、Waylandには制約あり）に対応し、npm、Homebrew、Scoop、uv、pipxでインストールします。",
          "既定のプロファイルはOllama経由のローカルモデルを使います（RAM 8 GB向けtiny、16 GB向けbalanced、24 GB GPUまたはメモリ32 GBのApple silicon向けmax）。音声は任意です。",
          "プロジェクトによると、テレメトリもアカウントもなく、ローカルのエンドポイントならスクリーンショット、音声、プロンプトは端末の外に出ません。リモートのエンドポイントやホスト型のMCPクライアントを使うと状況が変わります。",
          "マウス、キーボード、画面、マイクを操作します。プロジェクトによると、リスクのある操作には確認が必要で、ドライランで操作を事前に確認できます。リポジトリは2026年12月15日に作成されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "localdiveを入手する",
        "content": [
          "**localdiveはnpm、Homebrew、Scoopでインストールし、その後セットアップコマンドを実行します。** READMEには、Node.js 18以降のあらゆるOS向けのnpxまたはnpm、macOSとLinux向けのHomebrew、Windows向けのScoop、ソースからのuvまたはpipxが記載されています。既定のプロファイルには、Python 3.11以降と、同じマシンで動作するOllamaも必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[localdive.info](https://localdive.info)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "READMEによると、プロジェクトは無料でApache-2.0ライセンスであり、モデルの重みと音声アセットにはそれぞれのライセンスがあり、モデルレジストリに記載されています。有料プランの記載はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "localdive"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "localdive": "0.2.5"
          },
          {
            "項目": "公開日",
            "localdive": "2026年12月19日"
          },
          {
            "項目": "最終更新",
            "localdive": "最終コミット 2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "localdive": "Apache-2.0"
          },
          {
            "項目": "プラットフォーム",
            "localdive": "macOS、Windows、Linux（X11）"
          },
          {
            "項目": "価格",
            "localdive": "無料"
          },
          {
            "項目": "作者",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "localdiveでできること",
        "content": [
          "**localdiveは、トレイまたはメニューバーに常駐して、聞き、答え、コンピューターを操作するアシスタントで、DoとShow meの2つのモードがあります。** Doはクリック、入力、スクロール、ドラッグ、アプリの起動、キー操作を行い、Show meはクリックせずに正しいコントロールを指し示して次の手順を説明します。",
          "READMEによると、MCPサーバーとしても動作し、Claude、Cursor、Codex、Hermes Agentなどのクライアントが画面、入力、音声のツールを使えます。Hermes Agent用プラグインもあります。音声は任意で、入力でも使えます。"
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "モデルとハードウェア",
        "content": [
          "**localdiveは、任意の音声、コントロールを見つけるモデル、各操作を選ぶ判断モデル、返答用の任意の言語モデルという最大4つのローカル部品を組み合わせます。** READMEによると、判断モデルはラベル付きの短い操作リストを1回の処理で採点し、信頼度のしきい値以上なら実行し、下回れば確認を求めます。",
          "PromptQuorumはlocaldiveをインストールしておらず、これらのモデルを動かしてもいません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "tinyプロファイル",
            "プロジェクトの説明": "CPU、RAM 8 GB、Qwen3.5 2BとDeixis 0.8B"
          },
          {
            "項目": "balancedプロファイル",
            "プロジェクトの説明": "RAM 16 GB、Qwen3.5 4BとDeixis 4B"
          },
          {
            "項目": "maxプロファイル",
            "プロジェクトの説明": "24 GB GPU、またはメモリ32 GBのApple silicon、Qwen3.5 27B"
          },
          {
            "項目": "音声（任意）",
            "プロジェクトの説明": "聞き取りはsherpa-onnxのMoonshine、読み上げはKokoroまたはPiper"
          },
          {
            "項目": "その他のモデル",
            "プロジェクトの説明": "任意のOpenAI互換サーバー。独自の判断モデルは最初のトークンのlogprobsを返す必要があります"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトによると、localdiveにはテレメトリもアカウントもなく、ローカルのエンドポイントならスクリーンショット、音声、プロンプトは端末の外に出ません。** ネットワークはインストールと最初のモデルのダウンロードで使われ、リモートのモデルエンドポイント、起動するアプリ、ホスト型のMCPクライアントは、それぞれ独自のネットワーク動作をします。"
        ],
        "items": [
          "音声がオンでミュートされていない間、マイクは開いたままです。トレイからミュートしたり、プッシュトゥトークにしたり、聞き取りをオフにでき、プロジェクトによると音声はローカルの音声モデルで処理されます。",
          "画面上のテキストにはプロンプトインジェクションが含まれる可能性があります。プロジェクトは、画面テキストを信頼できないものとして扱い、モデルの外側の安全ポリシーで操作を確認するとしていますが、悪意のあるテキストがモデルを惑わす可能性は残るとしています。",
          "プロジェクトによると、送信、削除、支払い、インストール、ターミナルへの入力、パスワード入力などのリスクのある操作には、yoloやallow-riskyのオーバーライドを使わない限り確認が必要です。ドライランで操作を事前に確認でき、Escapeを2回押すとタスクが止まります。",
          "操作はJSON Lines形式でお使いのマシンに記録されます。プロジェクトは、ログに個人的なテキストが含まれる場合があるため、バグ報告で共有する前に確認するよう注意しています。",
          "プロジェクトが示す制約：LinuxはX11セッションで動作し（Waylandでは入力とキャプチャに制約があります）、Windowsで管理者権限のアプリを操作するには、localdiveも管理者権限で実行する必要があります。",
          "PromptQuorumはネットワーク通信を検査しておらず、これらの安全機能も試していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdiveと他のツールの比較",
        "content": [
          "次のコンピューター操作ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "localdive",
            "こんなときに": "MCPサーバー付きで、音声中心のローカルなデスクトップ操作エージェントがほしいとき",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "こんなときに": "ブラウザを操作するPythonライブラリまたはCLIがほしいとき",
            "価格": "フリーミアム、MIT"
          },
          {
            "ツール": "[Everywhere](/ja/power-local-llm/everywhere-review)",
            "こんなときに": "呼び出したときにアクティブなウィンドウを読み取るデスクトップエージェントがほしいとき",
            "価格": "無料、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "localdiveは無料ですか？",
            "a": "はい、READMEによるとApache-2.0ライセンスで、サブスクリプションもアカウントも不要です。ハードウェアと電気代は別にかかり、モデルの重みと音声アセットには各自のライセンスがあります。"
          },
          {
            "q": "どんなコンピューターが必要ですか？",
            "a": "プロジェクトによると、tinyはCPUとRAM 8 GB向け、balancedは16 GB向け、maxは24 GB GPUまたはメモリ32 GBのApple silicon向けです。同じマシンにPython 3.11以降とOllamaが必要で、GPUがない場合は待ち時間が長くなることを見込むようプロジェクトは述べています。"
          },
          {
            "q": "localdiveは常に聞いていますか？",
            "a": "READMEによると、音声がオンでミュートされていない間はマイクが開いたままで、ホットキーなしで話せます。トレイからミュートしたり、プッシュトゥトークに切り替えたり、聞き取りをオフにしたりでき、ローカルのエンドポイントならローカルの音声モデルが音声を処理します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "localdiveは、macOS、Windows、Linux（X11）で、ローカルモデルを使う音声またはMCP駆動のPC操作エージェントを、無料かつアカウントなしで試したく、OllamaとPythonツールのインストールに抵抗がない開発者やパワーユーザーに向いています。",
          "留意点：リポジトリは2026年12月15日に作成されたばかりであること、ロードマップでは3つのOSでオーバーレイ、音声、ホットキーをまとめて検証することが今後の作業として挙げられていること、マウス、キーボード、マイクを操作すること、LinuxにはX11が必要なこと、プロジェクト自身のモデルテストでは小さなモデルによってコントロール検出の成績が大きく異なること、そして実機テストを行っていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubリポジトリとREADME](https://github.com/EschatiaLabs/localdive) — インストール、モード、プライバシー、FAQ、ライセンス。",
          "[モデルガイド](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — プロファイル、ハードウェアの目安、テスト済みモデル。",
          "[安全ガイド](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — 確認ポリシー、ドライラン、停止操作、操作ログ。",
          "[Eschatia Labs](https://eschatialabs.com) — 開発元のサイト（トルコ拠点）。",
          "[リリース](https://github.com/EschatiaLabs/localdive/releases) — バージョン履歴。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Browser Useレビュー](/ja/power-local-llm/browser-use-review) — ブラウザエージェント用ライブラリ。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/localdive-review-hero-zh.webp",
    "title": "localdive 评测：搭载本地模型的开源语音电脑操作智能体，支持 Mac、Windows 和 Linux",
    "seoTitle": "localdive 评测：本地语音电脑操作智能体，Apache-2.0",
    "intro": "localdive 是 Eschatia Labs 推出的免费 Apache-2.0 开源助手，通过 Ollama 使用在你自己电脑上运行的模型，来听你说话、查看屏幕、指示并点击。它常驻 macOS、Windows 和 Linux（X11）的托盘或菜单栏，也可作为 MCP 服务器供其他智能体使用。据项目介绍，它没有遥测也无需账号，使用本地端点时，截图、音频和提示词都留在你的电脑上。本文评测涵盖模型、隐私、安全控制和限制。",
    "metaDescription": "localdive 是免费的 Apache-2.0 语音电脑操作智能体：本地模型听你说话、查看屏幕，在 Mac、Windows 和 Linux 上指示并点击。已核查模型、隐私、安全和限制。",
    "twitterDescription": "localdive 评测：免费开源语音智能体，用本地模型点击和输入，据项目介绍无遥测。来源已核查，未做实际测试。",
    "audience": "使用 macOS、Windows 或 Linux（X11），想试用搭载本地模型的语音或 MCP 驱动电脑操作智能体，并需要了解硬件、隐私、安全和许可证事实的开发者与高级用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "localdive 评测",
      "localdive 电脑操作智能体",
      "本地 AI computer use",
      "语音控制电脑 本地 AI",
      "localdive mcp 服务器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive 是 Eschatia Labs 推出的免费 Apache-2.0 开源电脑操作智能体：本地模型接收你的语音或键入的请求，读取屏幕，并在 macOS、Windows 或 Linux（X11）上指示、点击或在控件中输入；据项目介绍，使用本地端点时，截图、音频和提示词都留在你的电脑上，应用没有遥测也无需账号。** 默认配置需要 Ollama 和 Python 3.11 或更高版本，仓库创建于 2026 年 12 月 15 日，项目非常新。本文基于仓库、其文档和开发方网站，并非实际测试所得。",
    "quickAnswerTop": {
      "zh": {
        "question": "localdive 在本地运行 AI 模型吗？",
        "answer": "默认是的（据项目介绍）。随附配置通过同一台电脑上的 Ollama 拉取用于规划的 Qwen 模型和用于定位控件的 Deixis 模型，语音使用本地 sherpa-onnx 模型。你也可以指向远程的 OpenAI 兼容端点，这会改变隐私边界。",
        "bullets": [
          "免费，Apache-2.0，无需账号；模型权重和语音资源有各自的许可证。",
          "最小配置针对 CPU 和 8 GB 内存，均衡配置针对 16 GB。",
          "已读取的最新版本：v0.2.5，发布于 2026年12月19日。"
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
        "label": "获取 localdive",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-localdive"
      },
      {
        "label": "版本与 AI",
        "anchor": "models-and-hardware"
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
            "text": "localdive 是面向 macOS、Windows 和 Linux 的免费开源助手，使用本地模型听你说话、查看屏幕，并代你点击、输入或指示。"
          },
          {
            "type": "plain-terms",
            "text": "你只需在命令行启动一次，然后说话或键入请求。本地模型根据屏幕和无障碍树选择每个动作；根据项目说明，有风险的动作需要你确认，连按两次 Esc 可停止任务。"
          }
        ],
        "items": [
          "Eschatia Labs 推出的免费 Apache-2.0 开源智能体，支持 macOS、Windows 和 Linux（X11 会话，Wayland 有限制），可用 npm、Homebrew、Scoop、uv 或 pipx 安装。",
          "默认配置通过 Ollama 使用本地模型（tiny 对应 8 GB 内存，balanced 对应 16 GB，max 对应 24 GB 显卡或 32 GB 内存的 Apple silicon）；语音为可选。",
          "据项目介绍，它没有遥测也无需账号，使用本地端点时截图、音频和提示词都留在你的电脑上；使用远程端点或托管的 MCP 客户端则会改变这一点。",
          "它会控制你的鼠标、键盘、屏幕和麦克风：据项目介绍，有风险的动作需要确认，试运行可预览动作；仓库创建于 2026 年 12 月 15 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 localdive",
        "content": [
          "**用 npm、Homebrew 或 Scoop 安装 localdive，然后运行其设置命令。** README 列出：任何装有 Node.js 18 或更高版本的系统可用 npx 或 npm，macOS 和 Linux 可用 Homebrew，Windows 可用 Scoop，也可从源码用 uv 或 pipx 安装。默认配置还需要 Python 3.11 或更高版本，以及同一台电脑上运行的 Ollama。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[localdive.info](https://localdive.info)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "README 称该项目免费并采用 Apache-2.0 许可证，模型权重和语音资源有各自的许可证，列在其模型注册表中。未提及付费方案。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "localdive"
        ],
        "rows": [
          {
            "项目": "版本",
            "localdive": "0.2.5"
          },
          {
            "项目": "发布日期",
            "localdive": "2026年12月19日"
          },
          {
            "项目": "最近更新",
            "localdive": "最近一次提交 2026年12月22日"
          },
          {
            "项目": "许可证",
            "localdive": "Apache-2.0"
          },
          {
            "项目": "平台",
            "localdive": "macOS、Windows、Linux（X11）"
          },
          {
            "项目": "价格",
            "localdive": "免费"
          },
          {
            "项目": "作者",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "localdive 的功能",
        "content": [
          "**localdive 是常驻托盘或菜单栏的助手，会倾听、回答并操作你的电脑，有 Do 和 Show me 两种模式。** Do 会点击、输入、滚动、拖动、打开应用和按键；Show me 只指示正确的控件并说明下一步，不会点击。",
          "据 README，它也可作为 MCP 服务器运行，Claude、Cursor、Codex、Hermes Agent 等 MCP 客户端可以使用它的屏幕、输入和语音工具，并且提供 Hermes Agent 插件。语音为可选，也可以键入。"
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "模型与硬件",
        "content": [
          "**localdive 最多组合四个本地部分：可选的语音、定位控件的模型、挑选每个动作的决策模型，以及用于回复的可选语言模型。** 据 README，决策模型一次性为一小批带标签的动作打分；置信度达到阈值时 localdive 才会执行，低于阈值就询问你。",
          "PromptQuorum 没有安装 localdive，也没有用它运行这些模型。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "tiny 配置",
            "项目的说法": "CPU，8 GB 内存；Qwen3.5 2B 加 Deixis 0.8B"
          },
          {
            "项目": "balanced 配置",
            "项目的说法": "16 GB 内存；Qwen3.5 4B 加 Deixis 4B"
          },
          {
            "项目": "max 配置",
            "项目的说法": "24 GB 显卡，或 32 GB 内存的 Apple silicon；Qwen3.5 27B"
          },
          {
            "项目": "语音（可选）",
            "项目的说法": "用 sherpa-onnx 搭配 Moonshine 听，用 Kokoro 或 Piper 说"
          },
          {
            "项目": "其他模型",
            "项目的说法": "任意 OpenAI 兼容服务器；自定义决策模型必须返回首个 token 的 logprobs"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，localdive 没有遥测也无需账号，使用本地端点时截图、音频和提示词都留在你的电脑上。** 网络用于安装和首次下载模型；远程模型端点、它打开的应用以及托管的 MCP 客户端各有自己的网络行为。"
        ],
        "items": [
          "语音开启且未静音时麦克风保持打开；你可以从托盘静音、改用按键说话或关闭监听，据项目介绍音频由本地语音模型处理。",
          "屏幕文字可能带有提示词注入：项目称会把屏幕文字标记为不可信，并由模型之外的安全策略检查动作，但恶意文字仍可能误导模型。",
          "据项目介绍，发送、删除、付款、安装、在终端输入或输入密码等有风险的动作需要确认，除非你使用 yolo 或 allow-risky 覆盖选项；试运行可预览动作，连按两次 Esc 可停止任务。",
          "动作以 JSON 行格式记录在你的电脑上；项目提醒日志可能含有私人文字，分享错误报告前请先检查。",
          "项目说明的限制：Linux 在 X11 会话中可用（Wayland 的输入和捕获有限制），要控制 Windows 上以管理员权限运行的应用，localdive 也必须以管理员权限运行。",
          "PromptQuorum 没有检查网络流量，也没有测试这些安全控制。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive 与其他工具对比",
        "content": [
          "以下电脑操作工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "localdive",
            "适合选它的情况": "想要带 MCP 服务器、以语音为主的本地桌面电脑操作智能体",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "适合选它的情况": "想要操控浏览器的 Python 库或命令行工具",
            "价格": "免费增值；MIT"
          },
          {
            "工具": "[Everywhere](/zh/power-local-llm/everywhere-review)",
            "适合选它的情况": "想要唤出时读取当前活动窗口的桌面智能体",
            "价格": "免费；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "localdive 免费吗？",
            "a": "是的，据 README：采用 Apache-2.0 许可证，无需订阅或账号。硬件和电费仍需自理，模型权重和语音资源有各自的许可证。"
          },
          {
            "q": "需要什么样的电脑？",
            "a": "据项目介绍，tiny 配置针对 CPU 和 8 GB 内存，balanced 针对 16 GB，max 针对 24 GB 显卡或 32 GB 内存的 Apple silicon。需要在同一台电脑上安装 Python 3.11 或更高版本和 Ollama，项目还提示没有显卡时需要有等待较久的心理准备。"
          },
          {
            "q": "localdive 会一直在听吗？",
            "a": "README 称，语音开启且未静音时麦克风保持打开，这样无需快捷键就能说话。你可以从托盘静音、切换为按键说话或关闭监听；使用本地端点时，由本地语音模型处理音频。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "localdive 适合使用 macOS、Windows 或 Linux（X11），想免费且无需账号地试用搭载本地模型的语音或 MCP 驱动电脑操作智能体，并且能自行安装 Ollama 和 Python 工具的开发者与高级用户。",
          "需要留意：仓库创建于 2026 年 12 月 15 日；路线图把在三个系统上一并验证悬浮界面、语音和快捷键列为后续工作；它会控制你的鼠标、键盘和麦克风；Linux 需要 X11；项目自己的模型测试显示，小模型在定位控件上的表现差异很大；另外本文没有做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 仓库和 README](https://github.com/EschatiaLabs/localdive) — 安装、模式、隐私、常见问题和许可证。",
          "[模型指南](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — 配置档、硬件建议和已测试模型。",
          "[安全指南](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — 确认策略、试运行、停止方式和动作日志。",
          "[Eschatia Labs](https://eschatialabs.com) — 开发方网站，位于土耳其。",
          "[发布版本](https://github.com/EschatiaLabs/localdive/releases) — 版本历史。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Browser Use 评测](/zh/power-local-llm/browser-use-review) — 浏览器智能体库。",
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
    "heroImage": "/images/localdive-review-hero-pt.webp",
    "title": "Análise do localdive: agente de voz open source com modelos locais para Mac, Windows e Linux",
    "seoTitle": "Análise do localdive: agente de voz local para o computador, Apache-2.0",
    "intro": "O localdive é um assistente open source gratuito da Eschatia Labs, com licença Apache-2.0, que ouve, olha para a sua tela, aponta e clica usando modelos que rodam no seu próprio computador por meio do Ollama. Ele fica na bandeja ou na barra de menus do macOS, Windows e Linux (X11) e também funciona como servidor MCP para outros agentes. Segundo o projeto, não há telemetria nem conta, e com endpoints locais capturas de tela, áudio e prompts ficam na sua máquina. Esta análise cobre modelos, privacidade, controles de segurança e limites.",
    "metaDescription": "O localdive é um agente de voz gratuito com licença Apache-2.0: modelos locais ouvem, veem a tela, apontam e clicam no Mac, Windows e Linux. Modelos, privacidade, segurança e limites verificados.",
    "twitterDescription": "Análise do localdive: agente de voz open source gratuito que clica e digita com modelos locais, sem telemetria segundo o projeto. Fontes verificadas, sem teste prático.",
    "audience": "Desenvolvedores e usuários avançados de macOS, Windows ou Linux (X11) que querem um agente de uso do computador por voz ou MCP com modelos locais e precisam dos fatos sobre hardware, privacidade, segurança e licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "análise localdive",
      "localdive agente computer use",
      "ia local computer use",
      "controlar o computador por voz ia local",
      "localdive servidor mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O localdive é um agente de uso do computador open source, gratuito e com licença Apache-2.0, da Eschatia Labs: modelos locais ouvem sua voz ou seu pedido digitado, leem a tela e apontam, clicam ou digitam em controles no macOS, Windows ou Linux (X11); segundo o projeto, com endpoints locais capturas de tela, áudio e prompts ficam no seu computador e o app não tem telemetria nem conta.** Os perfis padrão exigem Ollama e Python 3.11 ou mais recente, e o repositório foi criado em 15 de dezembro de 2026, então o projeto é muito novo. Esta análise se baseia no repositório, na documentação e no site do fabricante, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O localdive executa seus modelos de IA localmente?",
        "answer": "Sim, por padrão, segundo o projeto. Os perfis incluídos baixam, pelo Ollama na mesma máquina, modelos Qwen para planejar e um modelo Deixis para encontrar controles, e a voz usa modelos locais do sherpa-onnx. Você pode apontar para um endpoint remoto compatível com OpenAI, o que muda o limite de privacidade.",
        "bullets": [
          "Gratuito e Apache-2.0; sem conta; pesos de modelos e recursos de voz têm licenças próprias.",
          "O menor perfil é indicado para uma CPU com 8 GB de RAM; o equilibrado, para 16 GB.",
          "Última versão lida: v0.2.5, publicada em 19 de dezembro de 2026."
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
        "label": "Obter o localdive",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-localdive"
      },
      {
        "label": "Edições e IA",
        "anchor": "models-and-hardware"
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
            "text": "O localdive é um assistente open source gratuito para macOS, Windows e Linux que usa modelos locais para ouvir, olhar a tela e clicar, digitar ou apontar por você."
          },
          {
            "type": "plain-terms",
            "text": "Você o inicia uma vez pela linha de comando e fala ou digita um pedido. Um modelo local escolhe cada ação a partir da tela e da árvore de acessibilidade; segundo o projeto, ações de risco exigem sua confirmação, e pressionar Esc duas vezes interrompe uma tarefa."
          }
        ],
        "items": [
          "Agente open source gratuito, com licença Apache-2.0, da Eschatia Labs para macOS, Windows e Linux (sessões X11; o Wayland tem limitações), instalado com npm, Homebrew, Scoop, uv ou pipx.",
          "Os perfis padrão usam modelos locais pelo Ollama (tiny para 8 GB de RAM, balanced para 16 GB, max para uma GPU de 24 GB ou Apple silicon com 32 GB); a voz é opcional.",
          "Segundo o projeto, não há telemetria nem conta, e com endpoints locais capturas de tela, áudio e prompts ficam no seu computador; um endpoint remoto ou um cliente MCP hospedado muda isso.",
          "Ele controla seu mouse, teclado, tela e microfone: segundo o projeto, ações de risco exigem confirmação e a execução simulada mostra as ações antes; o repositório foi criado em 15 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o localdive",
        "content": [
          "**Instale o localdive com npm, Homebrew ou Scoop e depois execute o comando de configuração.** O README lista npx ou npm para qualquer sistema com Node.js 18 ou mais recente, Homebrew para macOS e Linux, Scoop para Windows e uv ou pipx a partir do código-fonte. Os perfis padrão também exigem Python 3.11 ou mais recente e o Ollama na mesma máquina."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[localdive.info](https://localdive.info)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "O README diz que o projeto é gratuito e tem licença Apache-2.0, e que os pesos dos modelos e os recursos de voz têm licenças próprias, listadas no registro de modelos. Nenhum plano pago é mencionado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "localdive"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "localdive": "0.2.5"
          },
          {
            "Atributo": "Publicada em",
            "localdive": "19 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "localdive": "Último commit em 22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "localdive": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "localdive": "macOS, Windows, Linux (X11)"
          },
          {
            "Atributo": "Preço",
            "localdive": "Grátis"
          },
          {
            "Atributo": "Autor",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "O que o localdive faz",
        "content": [
          "**O localdive é um assistente da bandeja ou da barra de menus que ouve, responde e opera o seu computador em dois modos: Do e Show me.** O Do clica, digita, rola, arrasta, abre apps e pressiona teclas; o Show me aponta o controle certo e explica o próximo passo sem clicar.",
          "Segundo o README, ele também roda como servidor MCP, então Claude, Cursor, Codex, Hermes Agent e outros clientes MCP podem usar suas ferramentas de tela, entrada e voz, e há um plugin para o Hermes Agent. A voz é opcional: você pode digitar."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "Modelos e hardware",
        "content": [
          "**O localdive combina até quatro partes locais: voz opcional, um modelo que encontra controles, um modelo de decisão que escolhe cada ação e um modelo de linguagem opcional para as respostas.** Segundo o README, o modelo de decisão pontua uma lista curta de ações rotuladas em uma única passagem; o localdive age acima de um limite de confiança e pergunta a você abaixo dele.",
          "A PromptQuorum não instalou o localdive nem executou esses modelos com ele."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Perfil tiny",
            "O que o projeto diz": "CPU, 8 GB de RAM; Qwen3.5 2B mais Deixis 0.8B"
          },
          {
            "Item": "Perfil balanced",
            "O que o projeto diz": "16 GB de RAM; Qwen3.5 4B mais Deixis 4B"
          },
          {
            "Item": "Perfil max",
            "O que o projeto diz": "GPU de 24 GB ou Apple silicon com 32 GB de RAM; Qwen3.5 27B"
          },
          {
            "Item": "Voz (opcional)",
            "O que o projeto diz": "sherpa-onnx com Moonshine para ouvir, Kokoro ou Piper para falar"
          },
          {
            "Item": "Outros modelos",
            "O que o projeto diz": "Qualquer servidor compatível com OpenAI; um decisor próprio deve retornar os logprobs do primeiro token"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, o localdive não tem telemetria nem conta, e com endpoints locais capturas de tela, áudio e prompts ficam no seu computador.** A rede é usada para a instalação e os primeiros downloads de modelos; um endpoint de modelo remoto, os apps que ele abre e um cliente MCP hospedado têm seu próprio comportamento de rede."
        ],
        "items": [
          "O microfone fica aberto enquanto a voz está ativada e sem silenciar; você pode silenciá-lo pela bandeja, usar apertar para falar ou desativar a escuta, e o projeto diz que um modelo de voz local processa o áudio.",
          "O texto da tela pode conter injeção de prompt: o projeto diz que o marca como não confiável e que uma política de segurança fora do modelo verifica as ações, mas que um texto hostil ainda pode enganar o modelo.",
          "Segundo o projeto, ações de risco, como enviar, apagar, pagar, instalar, digitar em um terminal ou inserir senhas, exigem confirmação, a menos que você use as opções yolo ou allow-risky; a execução simulada mostra as ações antes e pressionar Esc duas vezes interrompe uma tarefa.",
          "As ações são registradas como linhas JSON na sua máquina; o projeto alerta que o registro pode conter texto privado, então revise-o antes de compartilhar um relatório de erro.",
          "Limites informados pelo projeto: o Linux funciona em sessões X11 (o Wayland tem limites de entrada e captura), e para controlar um app com privilégios elevados no Windows o localdive também precisa rodar com privilégios elevados.",
          "A PromptQuorum não inspecionou o tráfego de rede nem testou esses controles de segurança."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive frente às alternativas",
        "content": [
          "Estas ferramentas de uso do computador também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "localdive",
            "Escolha quando": "Você quer um agente local de uso do computador, centrado na voz, para o desktop e com servidor MCP",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Browser Use](/pt/power-local-llm/browser-use-review)",
            "Escolha quando": "Você quer uma biblioteca Python ou CLI que controla um navegador",
            "Preço": "Freemium; MIT"
          },
          {
            "Ferramenta": "[Everywhere](/pt/power-local-llm/everywhere-review)",
            "Escolha quando": "Você quer um agente de desktop que lê a janela ativa quando é chamado",
            "Preço": "Grátis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O localdive é gratuito?",
            "a": "Sim, segundo o README: tem licença Apache-2.0, sem assinatura nem conta. Seu hardware e a energia continuam sendo seus, e os pesos dos modelos e os recursos de voz têm licenças próprias."
          },
          {
            "q": "De que computador eu preciso?",
            "a": "Segundo o projeto, o perfil tiny é para uma CPU com 8 GB de RAM, o balanced para 16 GB e o max para uma GPU de 24 GB ou Apple silicon com 32 GB. É preciso ter Python 3.11 ou mais recente e o Ollama na mesma máquina, e o projeto observa que, sem GPU, é preciso esperar um tempo maior."
          },
          {
            "q": "O localdive escuta o tempo todo?",
            "a": "O README diz que o microfone fica aberto enquanto a voz está ativada e sem silenciar, para você falar sem atalho de teclado. Você pode silenciá-lo pela bandeja, mudar para apertar para falar ou desativar a escuta; com endpoints locais, um modelo de voz local processa o áudio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O localdive serve para desenvolvedores e usuários avançados de macOS, Windows ou Linux (X11) que querem experimentar um agente de uso do computador por voz ou MCP com modelos locais, de graça e sem conta, e que se sentem à vontade para instalar o Ollama e uma ferramenta Python.",
          "As ressalvas: o repositório foi criado em 15 de dezembro de 2026, o roteiro lista como trabalho futuro verificar juntos a sobreposição, a voz e os atalhos nos três sistemas, ele controla seu mouse, teclado e microfone, o Linux exige X11, os próprios testes de modelos do projeto mostram grandes diferenças entre modelos pequenos ao encontrar controles, e ele não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do GitHub e README](https://github.com/EschatiaLabs/localdive) — instalação, modos, privacidade, perguntas frequentes e licença.",
          "[Guia de modelos](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — perfis, guia de hardware e modelos testados.",
          "[Guia de segurança](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — política de confirmação, execução simulada, controles de parada e registro de ações.",
          "[Eschatia Labs](https://eschatialabs.com) — site do fabricante, sediado na Turquia.",
          "[Versões](https://github.com/EschatiaLabs/localdive/releases) — histórico de versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Browser Use](/pt/power-local-llm/browser-use-review) — uma biblioteca para agentes de navegador.",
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
    "heroImage": "/images/localdive-review-hero-ar.webp",
    "title": "مراجعة localdive: وكيل صوتي مفتوح المصدر بنماذج محلية لأنظمة Mac وWindows وLinux",
    "seoTitle": "مراجعة localdive: وكيل صوتي محلي للحاسوب، Apache-2.0",
    "intro": "localdive مساعد مفتوح المصدر ومجاني من Eschatia Labs برخصة Apache-2.0، يستمع ويرى شاشتك ويشير وينقر باستخدام نماذج تعمل على حاسوبك نفسه عبر Ollama. يقيم في شريط النظام أو شريط القوائم في macOS وWindows وLinux (X11)، ويعمل أيضًا خادم MCP لوكلاء آخرين. وبحسب المشروع لا يوجد قياس عن بُعد ولا حساب، ومع النقاط المحلية تبقى لقطات الشاشة والصوت والموجّهات على جهازك. تغطي المراجعة النماذج والخصوصية وضوابط الأمان والقيود.",
    "metaDescription": "localdive وكيل صوتي مجاني برخصة Apache-2.0: نماذج محلية تستمع وترى الشاشة وتشير وتنقر على Mac وWindows وLinux. راجعنا النماذج والخصوصية والأمان والقيود.",
    "twitterDescription": "مراجعة localdive: وكيل صوتي مفتوح المصدر ومجاني ينقر ويكتب بنماذج محلية، بلا قياس عن بُعد بحسب المشروع. المصادر مراجَعة ولم يُختبر عمليًا.",
    "audience": "المطورون والمستخدمون المتقدمون على macOS أو Windows أو Linux (X11) الذين يريدون وكيلًا لتشغيل الحاسوب بالصوت أو عبر MCP بنماذج محلية ويحتاجون إلى حقائق العتاد والخصوصية والأمان والترخيص.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "مراجعة localdive",
      "localdive وكيل تشغيل الحاسوب",
      "ذكاء اصطناعي محلي computer use",
      "التحكم بالحاسوب بالصوت ذكاء اصطناعي محلي",
      "localdive خادم mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive وكيل مفتوح المصدر ومجاني برخصة Apache-2.0 من Eschatia Labs لتشغيل الحاسوب: تستمع نماذج محلية إلى صوتك أو طلبك المكتوب وتقرأ الشاشة وتشير إلى عناصر التحكم أو تنقر عليها أو تكتب فيها على macOS أو Windows أو Linux (X11)؛ وبحسب المشروع تبقى مع النقاط المحلية لقطات الشاشة والصوت والموجّهات على حاسوبك، ولا يوجد في التطبيق قياس عن بُعد ولا حساب.** تتطلب الإعدادات الافتراضية Ollama وPython 3.11 أو أحدث، وأُنشئ المستودع في 15 ديسمبر 2026، فالمشروع جديد جدًا. تستند المراجعة إلى المستودع ووثائقه وموقع الجهة المطورة، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل localdive نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "نعم افتراضيًا، بحسب المشروع. تسحب الإعدادات المرفقة عبر Ollama على الجهاز نفسه نماذج Qwen للتخطيط ونموذج Deixis لإيجاد عناصر التحكم، ويستخدم الصوت نماذج sherpa-onnx محلية. يمكنك توجيهه إلى نقطة بعيدة متوافقة مع OpenAI، وهذا يغيّر حدود الخصوصية.",
        "bullets": [
          "مجاني وApache-2.0 وبلا حساب؛ ولأوزان النماذج وموارد الصوت تراخيصها الخاصة.",
          "أصغر إعداد مخصص لمعالج مع 8 جيجابايت من الذاكرة، والمتوازن لـ16 جيجابايت.",
          "آخر إصدار قُرئ: v0.2.5 نُشر في 19 ديسمبر 2026."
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
        "label": "الحصول على localdive",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-localdive"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "models-and-hardware"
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
            "text": "localdive مساعد مفتوح المصدر ومجاني لأنظمة macOS وWindows وLinux يستخدم نماذج محلية للاستماع ورؤية الشاشة والنقر أو الكتابة أو الإشارة نيابةً عنك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله مرة واحدة من سطر الأوامر ثم تتحدث أو تكتب طلبك. يختار نموذج محلي كل إجراء من الشاشة وشجرة إمكانية الوصول؛ ووفق المشروع، الإجراءات الخطرة تحتاج إلى تأكيدك، وضغط Esc مرتين يوقف المهمة."
          }
        ],
        "items": [
          "وكيل مفتوح المصدر ومجاني برخصة Apache-2.0 من Eschatia Labs لأنظمة macOS وWindows وLinux (جلسات X11؛ ولـWayland قيود)، يُثبَّت عبر npm أو Homebrew أو Scoop أو uv أو pipx.",
          "تستخدم الإعدادات الافتراضية نماذج محلية عبر Ollama (tiny لذاكرة 8 جيجابايت، وbalanced لـ16 جيجابايت، وmax لمعالج رسوميات 24 جيجابايت أو Apple silicon بذاكرة 32 جيجابايت)؛ والصوت اختياري.",
          "وبحسب المشروع لا يوجد قياس عن بُعد ولا حساب، ومع النقاط المحلية تبقى لقطات الشاشة والصوت والموجّهات على حاسوبك؛ ونقطة بعيدة أو عميل MCP مستضاف يغيّران ذلك.",
          "يتحكم في الفأرة ولوحة المفاتيح والشاشة والميكروفون: وفق المشروع، الإجراءات الخطرة تحتاج إلى تأكيد والتشغيل التجريبي يعرض الإجراءات مسبقًا؛ وأُنشئ المستودع في 15 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على localdive",
        "content": [
          "**ثبّت localdive عبر npm أو Homebrew أو Scoop ثم شغّل أمر الإعداد الخاص به.** يذكر README الأمر npx أو npm لأي نظام فيه Node.js 18 أو أحدث، وHomebrew لنظامي macOS وLinux، وScoop لنظام Windows، وuv أو pipx من الشيفرة المصدرية. وتتطلب الإعدادات الافتراضية أيضًا Python 3.11 أو أحدث وتشغيل Ollama على الجهاز نفسه."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[localdive.info](https://localdive.info)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "يذكر README أن المشروع مجاني وبرخصة Apache-2.0، وأن لأوزان النماذج وموارد الصوت تراخيصها الخاصة المدرجة في سجل النماذج. ولا تُذكر أي خطة مدفوعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "localdive"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "localdive": "0.2.5"
          },
          {
            "البند": "تاريخ النشر",
            "localdive": "19 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "localdive": "آخر إيداع 22 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "localdive": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "localdive": "macOS وWindows وLinux (X11)"
          },
          {
            "البند": "السعر",
            "localdive": "مجاني"
          },
          {
            "البند": "المطوّر",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "ماذا يفعل localdive",
        "content": [
          "**localdive مساعد في شريط النظام أو شريط القوائم يستمع ويجيب ويشغّل حاسوبك في وضعين: Do وShow me.** يقوم Do بالنقر والكتابة والتمرير والسحب وفتح التطبيقات وضغط المفاتيح؛ أما Show me فيشير إلى عنصر التحكم الصحيح ويشرح الخطوة التالية دون نقر.",
          "وبحسب README يعمل أيضًا خادم MCP، فيمكن لـClaude وCursor وCodex وHermes Agent وعملاء MCP الآخرين استخدام أدوات الشاشة والإدخال والصوت فيه، وله إضافة لـHermes Agent. الصوت اختياري ويمكنك الكتابة بدلًا منه."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "النماذج والعتاد",
        "content": [
          "**يجمع localdive حتى أربعة أجزاء محلية: صوت اختياري، ونموذجًا يجد عناصر التحكم، ونموذج قرار يختار كل إجراء، ونموذج لغة اختياريًا للردود.** وبحسب README يقيّم نموذج القرار قائمة قصيرة من الإجراءات المسمّاة في تمريرة واحدة؛ ينفّذ localdive عندما تتجاوز الثقة حدًّا معينًا، ويسألك عندما تقلّ عنه.",
          "لم تثبّت PromptQuorum تطبيق localdive ولم تشغّل هذه النماذج به."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "إعداد tiny",
            "ما يقوله المشروع": "معالج مركزي، ذاكرة 8 جيجابايت؛ Qwen3.5 2B مع Deixis 0.8B"
          },
          {
            "البند": "إعداد balanced",
            "ما يقوله المشروع": "ذاكرة 16 جيجابايت؛ Qwen3.5 4B مع Deixis 4B"
          },
          {
            "البند": "إعداد max",
            "ما يقوله المشروع": "معالج رسوميات 24 جيجابايت أو Apple silicon بذاكرة 32 جيجابايت؛ Qwen3.5 27B"
          },
          {
            "البند": "الصوت (اختياري)",
            "ما يقوله المشروع": "sherpa-onnx مع Moonshine للاستماع، وKokoro أو Piper للتحدث"
          },
          {
            "البند": "نماذج أخرى",
            "ما يقوله المشروع": "أي خادم متوافق مع OpenAI؛ ويجب أن يعيد نموذج القرار المخصص logprobs للرمز الأول"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع لا يوجد في localdive قياس عن بُعد ولا حساب، ومع النقاط المحلية تبقى لقطات الشاشة والصوت والموجّهات على حاسوبك.** تُستخدم الشبكة للتثبيت وتنزيلات النماذج الأولى؛ أما نقطة النموذج البعيدة والتطبيقات التي يفتحها وعميل MCP المستضاف فلكلٍّ منها سلوكه الشبكي الخاص."
        ],
        "items": [
          "يبقى الميكروفون مفتوحًا ما دام الصوت مفعّلًا وغير مكتوم؛ يمكنك كتمه من شريط النظام أو استخدام الضغط للتحدث أو إيقاف الاستماع، وبحسب المشروع يعالج نموذج صوت محلي الصوت.",
          "قد يحمل نص الشاشة حقن موجّهات: يقول المشروع إنه يعلّم نص الشاشة بأنه غير موثوق وإن سياسة أمان خارج النموذج تتحقق من الإجراءات، لكن النص العدائي قد يضلّل النموذج مع ذلك.",
          "وفق المشروع، الإجراءات الخطرة مثل الإرسال والحذف والدفع والتثبيت والكتابة في الطرفية وإدخال كلمات المرور تحتاج إلى تأكيد ما لم تستخدم خياري yolo أو allow-risky؛ والتشغيل التجريبي يعرض الإجراءات مسبقًا، وضغط Esc مرتين يوقف المهمة.",
          "تُسجَّل الإجراءات بصيغة أسطر JSON على جهازك؛ ويحذّر المشروع من أن السجل قد يحتوي على نص خاص، فراجعه قبل مشاركة تقرير خطأ.",
          "قيود يذكرها المشروع: يعمل Linux في جلسات X11 (ولـWayland قيود في الإدخال والالتقاط)، ولكي يتحكم localdive في تطبيق مرفوع الصلاحيات على Windows يجب أن يعمل هو أيضًا بصلاحيات مرتفعة.",
          "لم تفحص PromptQuorum حركة الشبكة ولم تختبر ضوابط الأمان هذه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive مقابل البدائل",
        "content": [
          "أدوات تشغيل الحاسوب هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "localdive",
            "اختَرها عندما": "تريد وكيلًا محليًا لتشغيل سطح المكتب يعتمد على الصوت وفيه خادم MCP",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "اختَرها عندما": "تريد مكتبة Python أو أداة سطر أوامر تتحكم في متصفح",
            "السعر": "مجاني جزئيًا؛ MIT"
          },
          {
            "الأداة": "[Everywhere](/ar/power-local-llm/everywhere-review)",
            "اختَرها عندما": "تريد وكيل سطح مكتب يقرأ النافذة النشطة عند استدعائه",
            "السعر": "مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل localdive مجاني؟",
            "a": "نعم بحسب README: برخصة Apache-2.0 دون اشتراك أو حساب. ويبقى عتادك وكهرباؤك على نفقتك، ولأوزان النماذج وموارد الصوت تراخيصها الخاصة."
          },
          {
            "q": "ما الحاسوب الذي أحتاجه؟",
            "a": "بحسب المشروع، إعداد tiny لمعالج مع ذاكرة 8 جيجابايت، وbalanced لـ16 جيجابايت، وmax لمعالج رسوميات 24 جيجابايت أو Apple silicon بذاكرة 32 جيجابايت. يلزم Python 3.11 أو أحدث وOllama على الجهاز نفسه، وينبّه المشروع إلى توقّع انتظار أطول دون معالج رسوميات."
          },
          {
            "q": "هل يستمع localdive طوال الوقت؟",
            "a": "يذكر README أن الميكروفون يبقى مفتوحًا ما دام الصوت مفعّلًا وغير مكتوم، لتتحدث دون اختصار لوحة مفاتيح. يمكنك كتمه من شريط النظام أو التحويل إلى الضغط للتحدث أو إيقاف الاستماع؛ ومع النقاط المحلية يعالج نموذج صوت محلي الصوت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب localdive المطورين والمستخدمين المتقدمين على macOS أو Windows أو Linux (X11) الذين يريدون تجربة وكيل تشغيل الحاسوب بالصوت أو عبر MCP بنماذج محلية، مجانًا ودون حساب، ولا يجدون صعوبة في تثبيت Ollama وأداة Python.",
          "التحفظات: أُنشئ المستودع في 15 ديسمبر 2026، وتدرج خارطة الطريق التحقق من الواجهة العائمة والصوت والاختصارات معًا على الأنظمة الثلاثة ضمن العمل القادم، وهو يتحكم في الفأرة ولوحة المفاتيح والميكروفون، ويحتاج Linux إلى X11، وتُظهر اختبارات النماذج الخاصة بالمشروع تفاوتًا كبيرًا بين النماذج الصغيرة في إيجاد عناصر التحكم، ولم يُختبر عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع GitHub وREADME](https://github.com/EschatiaLabs/localdive) — التثبيت والأوضاع والخصوصية والأسئلة الشائعة والترخيص.",
          "[دليل النماذج](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — الإعدادات ودليل العتاد والنماذج المختبَرة.",
          "[دليل الأمان](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — سياسة التأكيد والتشغيل التجريبي وضوابط الإيقاف وسجل الإجراءات.",
          "[Eschatia Labs](https://eschatialabs.com) — موقع الجهة المطورة ومقرها تركيا.",
          "[الإصدارات](https://github.com/EschatiaLabs/localdive/releases) — سجل الإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Browser Use](/ar/power-local-llm/browser-use-review) — مكتبة لوكلاء المتصفح.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى."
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
    "heroImage": "/images/localdive-review-hero-ko.webp",
    "title": "localdive 리뷰: Mac, Windows, Linux용 로컬 모델 기반 오픈소스 음성 컴퓨터 제어 에이전트",
    "seoTitle": "localdive 리뷰: 로컬 음성 컴퓨터 제어 에이전트, Apache-2.0",
    "intro": "localdive는 Eschatia Labs가 만든 무료 Apache-2.0 오픈소스 어시스턴트로, Ollama를 통해 내 컴퓨터에서 실행되는 모델로 음성을 듣고 화면을 보며 가리키고 클릭합니다. macOS, Windows, Linux(X11)의 트레이 또는 메뉴 막대에 상주하며 다른 에이전트를 위한 MCP 서버로도 동작합니다. 프로젝트에 따르면 텔레메트리와 계정이 없고, 로컬 엔드포인트를 쓰면 스크린샷, 오디오, 프롬프트가 내 컴퓨터 밖으로 나가지 않습니다. 이 리뷰에서는 모델, 프라이버시, 안전 장치, 제약을 다룹니다.",
    "metaDescription": "localdive는 무료 Apache-2.0 음성 컴퓨터 제어 에이전트입니다. 로컬 모델이 음성을 듣고 화면을 보며 Mac, Windows, Linux에서 가리키고 클릭합니다. 모델, 프라이버시, 안전, 제약을 확인했습니다.",
    "twitterDescription": "localdive 리뷰: 로컬 모델로 클릭하고 입력하는 무료 오픈소스 음성 에이전트, 프로젝트에 따르면 텔레메트리 없음. 출처 확인 완료, 직접 테스트하지 않음.",
    "audience": "macOS, Windows, Linux(X11)에서 로컬 모델 기반의 음성 또는 MCP 구동 컴퓨터 제어 에이전트를 써 보고 싶고 하드웨어, 프라이버시, 안전, 라이선스 정보가 필요한 개발자와 파워 유저.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "localdive review",
    "targetKeywords": [
      "localdive 리뷰",
      "localdive 컴퓨터 제어 에이전트",
      "로컬 AI computer use",
      "음성으로 컴퓨터 제어 로컬 AI",
      "localdive mcp 서버"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**localdive는 Eschatia Labs가 만든 무료 Apache-2.0 오픈소스 컴퓨터 제어 에이전트입니다. 로컬 모델이 음성이나 입력한 요청을 받아 화면을 읽고, macOS, Windows, Linux(X11)에서 컨트롤을 가리키거나 클릭하거나 입력합니다. 프로젝트에 따르면 로컬 엔드포인트를 쓰면 스크린샷, 오디오, 프롬프트가 내 컴퓨터 밖으로 나가지 않으며 앱에는 텔레메트리도 계정도 없습니다.** 기본 프로필에는 Ollama와 Python 3.11 이상이 필요하고, 저장소는 2026년 12월 15일에 만들어진 아주 새로운 프로젝트입니다. 이 리뷰는 저장소, 문서, 개발사 웹사이트를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "localdive는 AI 모델을 로컬에서 실행합니까?",
        "answer": "기본적으로는 그렇습니다(프로젝트에 따름). 포함된 프로필은 같은 컴퓨터의 Ollama로 계획용 Qwen 모델과 컨트롤 탐지용 Deixis 모델을 받고, 음성에는 로컬 sherpa-onnx 모델을 씁니다. 원격 OpenAI 호환 엔드포인트를 지정할 수도 있으며, 이 경우 프라이버시 경계가 달라집니다.",
        "bullets": [
          "무료 Apache-2.0이며 계정이 필요 없습니다. 모델 가중치와 음성 자산에는 각자의 라이선스가 있습니다.",
          "가장 작은 프로필은 CPU와 RAM 8 GB용, 균형 프로필은 16 GB용으로 안내됩니다.",
          "확인한 최신 릴리스: v0.2.5(2026년 12월 19일 공개)."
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
        "label": "localdive 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-localdive"
      },
      {
        "label": "에디션과 AI",
        "anchor": "models-and-hardware"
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
            "text": "localdive는 로컬 모델로 음성을 듣고 화면을 보며 대신 클릭, 입력, 가리키기를 해 주는 macOS, Windows, Linux용 무료 오픈소스 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "명령줄에서 한 번 실행한 뒤 말하거나 입력해 요청합니다. 로컬 모델이 화면과 접근성 트리를 보고 각 동작을 고르며, 프로젝트에 따르면 위험한 동작은 확인을 거치고, Esc를 두 번 누르면 작업이 멈춥니다."
          }
        ],
        "items": [
          "Eschatia Labs의 무료 Apache-2.0 오픈소스 에이전트로 macOS, Windows, Linux(X11 세션, Wayland는 제약 있음)에서 쓰며 npm, Homebrew, Scoop, uv, pipx로 설치합니다.",
          "기본 프로필은 Ollama를 통한 로컬 모델을 씁니다(RAM 8 GB용 tiny, 16 GB용 balanced, 24 GB GPU 또는 32 GB 메모리의 Apple silicon용 max). 음성은 선택 사항입니다.",
          "프로젝트에 따르면 텔레메트리와 계정이 없고 로컬 엔드포인트에서는 스크린샷, 오디오, 프롬프트가 내 컴퓨터 밖으로 나가지 않습니다. 원격 엔드포인트나 호스팅된 MCP 클라이언트를 쓰면 달라집니다.",
          "마우스, 키보드, 화면, 마이크를 제어합니다. 프로젝트에 따르면 위험한 동작은 확인이 필요하고 드라이 런으로 동작을 미리 볼 수 있으며, 저장소는 2026년 12월 15일에 만들어졌습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "localdive 받기",
        "content": [
          "**localdive는 npm, Homebrew, Scoop으로 설치한 뒤 설정 명령을 실행합니다.** README에는 Node.js 18 이상이 있는 모든 OS용 npx 또는 npm, macOS와 Linux용 Homebrew, Windows용 Scoop, 소스에서 설치하는 uv 또는 pipx가 나와 있습니다. 기본 프로필에는 Python 3.11 이상과 같은 컴퓨터에서 실행 중인 Ollama도 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[localdive.info](https://localdive.info)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/EschatiaLabs/localdive/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/EschatiaLabs/localdive/tree/main/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/EschatiaLabs/localdive)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/EschatiaLabs/localdive/releases)"
          }
        ],
        "note": "README에 따르면 프로젝트는 무료이며 Apache-2.0 라이선스이고, 모델 가중치와 음성 자산에는 각자의 라이선스가 있어 모델 레지스트리에 나와 있습니다. 유료 플랜은 언급되어 있지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "localdive"
        ],
        "rows": [
          {
            "항목": "버전",
            "localdive": "0.2.5"
          },
          {
            "항목": "공개일",
            "localdive": "2026년 12월 19일"
          },
          {
            "항목": "최근 업데이트",
            "localdive": "마지막 커밋 2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "localdive": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "localdive": "macOS, Windows, Linux(X11)"
          },
          {
            "항목": "가격",
            "localdive": "무료"
          },
          {
            "항목": "개발자",
            "localdive": "Eschatia Labs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-localdive",
        "title": "localdive가 하는 일",
        "content": [
          "**localdive는 트레이 또는 메뉴 막대에 상주하며 듣고, 답하고, 컴퓨터를 조작하는 어시스턴트로, Do와 Show me 두 가지 모드가 있습니다.** Do는 클릭, 입력, 스크롤, 드래그, 앱 실행, 키 입력을 하고, Show me는 클릭하지 않고 올바른 컨트롤을 가리키며 다음 단계를 설명합니다.",
          "README에 따르면 MCP 서버로도 동작하므로 Claude, Cursor, Codex, Hermes Agent 등의 MCP 클라이언트가 화면, 입력, 음성 도구를 쓸 수 있고, Hermes Agent용 플러그인도 있습니다. 음성은 선택 사항이며 입력으로 대신할 수 있습니다."
        ]
      },
      "details": {
        "id": "models-and-hardware",
        "title": "모델과 하드웨어",
        "content": [
          "**localdive는 선택적 음성, 컨트롤을 찾는 모델, 각 동작을 고르는 결정 모델, 응답용 선택적 언어 모델의 최대 네 가지 로컬 부품을 조합합니다.** README에 따르면 결정 모델은 라벨이 붙은 짧은 동작 목록을 한 번에 채점하며, 신뢰도가 기준 이상이면 localdive가 실행하고 미만이면 사용자에게 묻습니다.",
          "PromptQuorum은 localdive를 설치하지 않았고 이 모델들을 실행해 보지도 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "tiny 프로필",
            "프로젝트의 설명": "CPU, RAM 8 GB, Qwen3.5 2B와 Deixis 0.8B"
          },
          {
            "항목": "balanced 프로필",
            "프로젝트의 설명": "RAM 16 GB, Qwen3.5 4B와 Deixis 4B"
          },
          {
            "항목": "max 프로필",
            "프로젝트의 설명": "24 GB GPU 또는 메모리 32 GB의 Apple silicon, Qwen3.5 27B"
          },
          {
            "항목": "음성(선택)",
            "프로젝트의 설명": "듣기는 sherpa-onnx의 Moonshine, 말하기는 Kokoro 또는 Piper"
          },
          {
            "항목": "기타 모델",
            "프로젝트의 설명": "모든 OpenAI 호환 서버. 직접 지정한 결정 모델은 첫 토큰의 logprobs를 반환해야 합니다"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 localdive에는 텔레메트리와 계정이 없고, 로컬 엔드포인트에서는 스크린샷, 오디오, 프롬프트가 내 컴퓨터 밖으로 나가지 않습니다.** 네트워크는 설치와 처음 모델을 내려받을 때 쓰이며, 원격 모델 엔드포인트, localdive가 여는 앱, 호스팅된 MCP 클라이언트는 각자의 네트워크 동작이 있습니다."
        ],
        "items": [
          "음성이 켜져 있고 음소거되지 않은 동안 마이크가 열려 있습니다. 트레이에서 음소거하거나 푸시투토크를 쓰거나 듣기를 끌 수 있으며, 프로젝트에 따르면 오디오는 로컬 음성 모델이 처리합니다.",
          "화면의 텍스트에는 프롬프트 인젝션이 담길 수 있습니다. 프로젝트는 화면 텍스트를 신뢰할 수 없는 것으로 표시하고 모델 밖의 안전 정책이 동작을 검사한다고 하지만, 악의적인 텍스트가 모델을 오도할 수 있다고도 밝힙니다.",
          "프로젝트에 따르면 전송, 삭제, 결제, 설치, 터미널 입력, 비밀번호 입력 같은 위험한 동작은 yolo나 allow-risky 재정의를 쓰지 않는 한 확인이 필요합니다. 드라이 런으로 동작을 미리 볼 수 있고 Esc를 두 번 누르면 작업이 멈춥니다.",
          "동작은 내 컴퓨터에 JSON Lines로 기록됩니다. 프로젝트는 로그에 개인 텍스트가 들어갈 수 있으니 버그 리포트로 공유하기 전에 확인하라고 경고합니다.",
          "프로젝트가 밝힌 제약: Linux는 X11 세션에서 동작하며(Wayland는 입력과 캡처에 제약이 있음), Windows에서 관리자 권한 앱을 제어하려면 localdive도 관리자 권한으로 실행해야 합니다.",
          "PromptQuorum은 네트워크 트래픽을 검사하지 않았고 이 안전 장치들을 테스트하지도 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "localdive와 대안 비교",
        "content": [
          "다음 컴퓨터 제어 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "localdive",
            "이럴 때 선택": "MCP 서버가 있는, 음성 중심의 로컬 데스크톱 컴퓨터 제어 에이전트를 원할 때",
            "가격": "무료; Apache-2.0"
          },
          {
            "도구": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "이럴 때 선택": "브라우저를 조작하는 Python 라이브러리나 CLI를 원할 때",
            "가격": "프리미엄; MIT"
          },
          {
            "도구": "[Everywhere](/ko/power-local-llm/everywhere-review)",
            "이럴 때 선택": "호출할 때 활성 창을 읽는 데스크톱 에이전트를 원할 때",
            "가격": "무료; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "localdive는 무료입니까?",
            "a": "네, README에 따르면 Apache-2.0 라이선스이며 구독도 계정도 없습니다. 하드웨어와 전기료는 여전히 들고, 모델 가중치와 음성 자산에는 각자의 라이선스가 있습니다."
          },
          {
            "q": "어떤 컴퓨터가 필요합니까?",
            "a": "프로젝트에 따르면 tiny 프로필은 CPU와 RAM 8 GB용, balanced는 16 GB용, max는 24 GB GPU 또는 32 GB 메모리의 Apple silicon용입니다. 같은 컴퓨터에 Python 3.11 이상과 Ollama가 필요하며, GPU가 없으면 오래 기다려야 한다고 프로젝트는 안내합니다."
          },
          {
            "q": "localdive는 항상 듣고 있습니까?",
            "a": "README에 따르면 음성이 켜져 있고 음소거되지 않은 동안 마이크가 열려 있어 단축키 없이 말할 수 있습니다. 트레이에서 음소거하거나 푸시투토크로 바꾸거나 듣기를 끌 수 있으며, 로컬 엔드포인트에서는 로컬 음성 모델이 오디오를 처리합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "localdive는 macOS, Windows, Linux(X11)에서 로컬 모델 기반의 음성 또는 MCP 구동 컴퓨터 제어 에이전트를 무료로, 계정 없이 써 보고 싶고 Ollama와 Python 도구를 설치하는 데 부담이 없는 개발자와 파워 유저에게 맞습니다.",
          "유의할 점: 저장소가 2026년 12월 15일에 만들어졌고, 로드맵은 세 OS에서 오버레이, 음성, 단축키를 함께 검증하는 일을 앞으로의 작업으로 꼽고 있으며, 마우스, 키보드, 마이크를 제어하고, Linux에는 X11이 필요하며, 프로젝트 자체의 모델 테스트에서도 작은 모델마다 컨트롤 탐지 성능 차이가 크게 나타나고, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub 저장소와 README](https://github.com/EschatiaLabs/localdive) — 설치, 모드, 프라이버시, FAQ, 라이선스.",
          "[모델 가이드](https://github.com/EschatiaLabs/localdive/blob/main/docs/models.md) — 프로필, 하드웨어 가이드, 테스트된 모델.",
          "[안전 가이드](https://github.com/EschatiaLabs/localdive/blob/main/docs/safety.md) — 확인 정책, 드라이 런, 중지 방법, 동작 로그.",
          "[Eschatia Labs](https://eschatialabs.com) — 개발사 웹사이트, 튀르키예 소재.",
          "[릴리스](https://github.com/EschatiaLabs/localdive/releases) — 버전 이력."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Browser Use 리뷰](/ko/power-local-llm/browser-use-review) — 브라우저 에이전트용 라이브러리.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
