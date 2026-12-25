// CowAgent Review: permission modes are not an OS sandbox
// Slug: cowagent-review
// Companion to: nanobot-review, zeroclaw-review, qwenpaw-review
// Sources (all read 2026-12-25, no hands-on testing): cowagent.ai (home, download, cloud), docs.cowagent.ai pages, the zhayujie/CowAgent
// README, SECURITY.md, config.py, config-template.json, run.sh, docker-compose.yml, release 2.3.1, the repository security advisory and the
// CowAgent Cloud privacy policy. Website ownership: repository homepage field and README link to cowagent.ai. Project formerly chatgpt-on-wechat.
// No plan prices are quoted, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://cowagent.ai",
    nugget: {"angle": "permission modes are not an OS sandbox", "fact": "The security policy says read-only, workspace-write and full-access are argument-level checks, not an OS sandbox, and the optional sandbox is off by default.", "sourceUrl": "https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent Review: Its Write Limits Are Not a Sandbox",
    seoTitle: "CowAgent's Permission Modes Are Not an OS Sandbox",
    intro: "CowAgent, formerly named chatgpt-on-wechat, is an MIT-licensed personal AI agent for computers, phones and servers. This review reflects its website, documentation, security policy and source files, plus release 2.3.1, as checked on 25 December 2026.",
    metaDescription: "CowAgent's read-only and workspace-write modes are command checks, not an OS sandbox. How to turn the sandbox on, set up Ollama and pick an alternative.",
    twitterDescription: "CowAgent's read-only and workspace-write modes are command checks, not an OS sandbox. How to turn the sandbox on, set up Ollama and pick an alternative.",
    audience: "People who want an agent that works with their files, apps and chat accounts and need to know how far its limits go before installing it.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CowAgent review",
    targetKeywords: [
      "cowagent review",
      "cowagent ollama",
      "cowagent desktop",
      "cowagent sandbox",
      "chatgpt-on-wechat",
      "self-hosted ai agent local llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent (version 2.3.1, released 16 December 2026) is a free, open-source agent that runs commands, edits files and operates apps for you.** **Its security policy says the permission modes are checks on arguments, not an operating-system sandbox, and the real sandbox is off by default.**",
    quickAnswerTop: {
      "en": {
        "question": "Can CowAgent use a local model?",
        "answer": "Yes, through a custom provider: the documentation gives the default endpoints for Ollama, vLLM and LocalAI. The configuration template starts with a cloud model, so a local one is something you set up yourself.",
        "bullets": [
          "Desktop installers cover macOS and Windows.",
          "The mobile app for iOS and Android is a public beta.",
          "A one-line script or Docker serves Linux and servers.",
          "CowAgent Cloud is a separate paid hosted service."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is CowAgent?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "What Leaves Your Device",
        "anchor": "privacy"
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent is an open-source AI agent with long-term memory that you run on your own devices and reach from a web console or chat apps."
          },
          {
            "type": "plain-terms",
            "text": "You give it a task, it plans the steps and uses tools on your computer, and it keeps notes about you and your work in local files."
          }
        ],
        "items": [
          "Maintenance: the last commit read is dated 25 December 2026, so no stale-project warning applies.",
          "Licence: MIT.",
          "Name: older guides may call the project chatgpt-on-wechat.",
          "Channels include Telegram, Slack, Discord, WeChat, Feishu, DingTalk and QQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or tested CowAgent. Statements about behaviour come from the project's documentation and source files."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install CowAgent",
        "content": "**Decide how much of your computer the agent may change, then check that the setting matches.**",
        "items": [
          "Not on the first screen: the [security policy](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) says that in workspace-write mode without the sandbox, a program started from the shell can write elsewhere. Turn on agent_security.sandbox; per the [architecture guide](https://docs.cowagent.ai/intro/architecture) it works on macOS and Linux, covers shell commands only and is not available on Windows.",
          "Defaults differ by install: desktop and mobile clients, the setup script and the compose file start in workspace-write. A configuration without that key runs in full-access, per [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "Web console: with no password it listens on this computer only; setting one opens it to the network, per the [web channel guide](https://docs.cowagent.ai/channels/web).",
          "Past security issue: a [2025 advisory](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) reported unauthorised code execution through a tool plugin, patched in version 1.7.0.",
          "Alternatives: [nanobot](/power-local-llm/nanobot-review), [ZeroClaw](/power-local-llm/zeroclaw-review) or [QwenPaw](/power-local-llm/qwenpaw-review); the table below says when each fits."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "What Is CowAgent?",
        "content": [
          "**CowAgent is an agent program that plans tasks, calls tools and skills, and replies through a web console, desktop or mobile app, or a chat channel.** It can run several agents with their own roles and memory.",
          "Memory and knowledge are kept as local files with version history, and the [sync guide](https://docs.cowagent.ai/memory/sync) describes sharing them between devices through one main device or a private Git repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Desktop users can download an installer; server users run the script or Docker.**"
        ],
        "columns": [
          "Option",
          "Where"
        ],
        "rows": [
          {
            "Option": "Desktop app",
            "Where": "macOS, Windows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "Option": "Mobile app",
            "Where": "Public beta, iOS and Android: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "Option": "Server or source",
            "Where": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "Option": "Hosted",
            "Where": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "Option": "Website",
            "Where": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "Option": "Privacy policy",
            "Where": "No policy for the self-run app was found; the cloud service has its own."
          },
          {
            "Option": "Source code",
            "Where": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "The website lists TestFlight for iOS and an APK for Android."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below are the project’s descriptions and were not tested here.**"
        ],
        "items": [
          "**Tasks and approvals.** Tasks run in the background or on a schedule, with approval points you define.",
          "**Computer use.** On macOS and Windows the agent can read app windows and click and type; the [computer tool guide](https://docs.cowagent.ai/tools/computer) says it asks before hard-to-undo actions unless you requested them.",
          "**Memory.** Conversation context, daily notes and long-term memory, plus a Markdown knowledge base.",
          "**Tools and voice.** File, terminal and browser tools, MCP support, installable skills, and speech recognition and output through chosen providers.",
          "**Models.** Many cloud providers, plus OpenAI-compatible endpoints through the [custom provider](https://docs.cowagent.ai/models/custom) setting."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "What Leaves Your Device",
        "content": [
          "**Files and memory are stored locally, but prompts go to whichever model provider you configure.** With Ollama on the same machine the model work stays there; chat channels still carry the messages you send through them.",
          "CowAgent Cloud is different: your instance and its data run on the operator’s servers under the [cloud privacy policy](https://cloud.cowagent.ai/privacy), which names Minimal Future Tech Limited and Hong Kong law."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Licence",
          "When it fits better"
        ],
        "rows": [
          {
            "App": "[nanobot](/power-local-llm/nanobot-review)",
            "Platforms": "Windows, macOS, Linux",
            "Licence": "MIT",
            "When it fits better": "You want a smaller agent with memory and MCP"
          },
          {
            "App": "[ZeroClaw](/power-local-llm/zeroclaw-review)",
            "Platforms": "Windows, macOS, Linux, Raspberry Pi",
            "Licence": "MIT or Apache-2.0",
            "When it fits better": "You want sandboxes and approvals in a Rust binary"
          },
          {
            "App": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Platforms": "Windows, macOS, Linux",
            "Licence": "Apache-2.0",
            "When it fits better": "You want a built-in local model runtime"
          }
        ],
        "note": "Based on the PromptQuorum directory entries for each app; none was tested against CowAgent."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can CowAgent run on a phone without a computer?",
            "a": "Yes. The mobile guide says the agent can run on the phone itself, but without a command line or browser."
          },
          {
            "q": "Does CowAgent’s device sync copy my API keys?",
            "a": "No. The sync guide says conversations, tasks, model settings and credentials are not synced."
          },
          {
            "q": "Which Python version does the setup script need?",
            "a": "The quick-start guide lists Python 3.7 to 3.13; the desktop client needs no separate Python install."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CowAgent suits people who want one agent across desktop, phone and chat apps and will set its limits deliberately. The main reservation is that the permission modes are not a hard boundary by themselves, especially on Windows where the optional sandbox is not available. Run it in a trusted environment, as the README advises, or in a container or separate machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[CowAgent website](https://cowagent.ai) — official site, checked 25 December 2026.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md) and [release 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[Security policy](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) and [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[Documentation](https://docs.cowagent.ai/intro/index) — models, computer tool, mobile app, sync and architecture."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[nanobot Review](/power-local-llm/nanobot-review) — a compact self-hosted agent.",
          "[ZeroClaw Review](/power-local-llm/zeroclaw-review) — an agent runtime with sandboxes and approvals.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model server CowAgent can connect to.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "CowAgent Review: Its Write Limits Are Not a Sandbox",
      "description": "CowAgent's read-only and workspace-write modes are command checks, not an OS sandbox. How to turn the sandbox on, set up Ollama and pick an alternative.",
      "url": "https://www.promptquorum.com/power-local-llm/cowagent-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "CowAgent",
          "operatingSystem": "macOS, Windows, Linux, iOS, Android",
          "softwareVersion": "2.3.1",
          "url": "https://cowagent.ai"
        },
        {
          "@type": "Thing",
          "name": "Personal AI agent"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cowagent-review"
      }
    },
    breadcrumbSchema: {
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
          "name": "CowAgent Review",
          "item": "https://www.promptquorum.com/power-local-llm/cowagent-review"
        }
      ]
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent Rezension: Schreibgrenzen sind keine Sandbox",
    seoTitle: "CowAgent: Rechtestufen ersetzen keine System-Sandbox",
    intro: "CowAgent, früher chatgpt-on-wechat, ist ein persönlicher KI-Agent unter MIT-Lizenz für Computer, Smartphones und Server. Diese Rezension stützt sich auf Website, Dokumentation, Sicherheitsrichtlinie, Quelldateien und Version 2.3.1, geprüft am 25. Dezember 2026.",
    metaDescription: "Bei CowAgent sind die Stufen read-only und workspace-write Befehlsprüfungen, keine Sandbox. So aktivieren Sie sie, binden Ollama ein und vergleichen.",
    twitterDescription: "Bei CowAgent sind die Stufen read-only und workspace-write Befehlsprüfungen, keine Sandbox. So aktivieren Sie sie, binden Ollama ein und vergleichen.",
    audience: "Für alle, die einen Agenten auf ihre Dateien, Apps und Chat-Konten lassen wollen und vorher wissen müssen, wie weit seine Grenzen reichen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CowAgent Rezension",
    targetKeywords: [
      "cowagent rezension",
      "cowagent ollama",
      "cowagent desktop",
      "cowagent sandbox",
      "chatgpt-on-wechat",
      "selbst gehosteter ki agent lokale ki"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent (Version 2.3.1 vom 16. Dezember 2026) ist ein kostenloser Open-Source-Agent, der für Sie Befehle ausführt, Dateien bearbeitet und Apps bedient.** **Laut Sicherheitsrichtlinie sind die Rechtestufen Prüfungen der Argumente, keine Sandbox des Betriebssystems, und die echte Sandbox ist ab Werk aus.**",
    quickAnswerTop: {
      "de": {
        "question": "Kann CowAgent ein lokales Modell nutzen?",
        "answer": "Ja, über einen benutzerdefinierten Anbieter: Die Dokumentation nennt die Standard-Endpunkte für Ollama, vLLM und LocalAI. Die Konfigurationsvorlage startet mit einem Cloud-Modell, ein lokales richten Sie also selbst ein.",
        "bullets": [
          "Desktop-Installer gibt es für macOS und Windows.",
          "Die Mobil-App für iOS und Android ist eine öffentliche Beta.",
          "Für Linux und Server gibt es ein Ein-Zeilen-Skript oder Docker.",
          "CowAgent Cloud ist ein eigener, kostenpflichtiger Hosting-Dienst."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist CowAgent?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Was Ihr Gerät verlässt",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent ist ein Open-Source-KI-Agent mit Langzeitgedächtnis, den Sie auf eigenen Geräten betreiben und über Web-Konsole oder Chat-Apps erreichen."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eine Aufgabe, er plant die Schritte, nutzt Werkzeuge auf Ihrem Rechner und hält Notizen über Sie und Ihre Arbeit in lokalen Dateien."
          }
        ],
        "items": [
          "Pflege: Der letzte gelesene Commit ist vom 25. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Lizenz: MIT.",
          "Name: Ältere Anleitungen nennen das Projekt chatgpt-on-wechat.",
          "Zu den Kanälen gehören Telegram, Slack, Discord, WeChat, Feishu, DingTalk und QQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat CowAgent weder installiert noch getestet. Angaben zum Verhalten stammen aus Dokumentation und Quelldateien des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von CowAgent",
        "content": "**Legen Sie fest, wie viel der Agent an Ihrem Rechner ändern darf, und prüfen Sie, ob die Einstellung dazu passt.**",
        "items": [
          "Nicht auf den ersten Blick: Laut [Sicherheitsrichtlinie](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) kann im Modus workspace-write ohne Sandbox ein aus der Shell gestartetes Programm auch anderswo schreiben. Aktivieren Sie agent_security.sandbox; laut [Architektur-Anleitung](https://docs.cowagent.ai/intro/architecture) wirkt sie unter macOS und Linux, nur für Shell-Befehle und nicht unter Windows.",
          "Voreinstellungen je nach Installation: Desktop- und Mobil-Clients, das Setup-Skript und die Compose-Datei starten mit workspace-write. Eine Konfiguration ohne diesen Schlüssel läuft laut [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py) mit full-access.",
          "Web-Konsole: Ohne Passwort lauscht sie nur auf diesem Rechner; mit Passwort wird sie laut [Anleitung zum Web-Kanal](https://docs.cowagent.ai/channels/web) im Netzwerk erreichbar.",
          "Frühere Sicherheitslücke: Eine [Meldung von 2025](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) beschrieb unbefugte Codeausführung über ein Tool-Plugin, behoben in Version 1.7.0.",
          "Alternativen: [nanobot](/de/power-local-llm/nanobot-review), [ZeroClaw](/de/power-local-llm/zeroclaw-review) oder [QwenPaw](/de/power-local-llm/qwenpaw-review); die Tabelle unten nennt, wann welche passt."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "Was ist CowAgent?",
        "content": [
          "**CowAgent ist ein Agentenprogramm, das Aufgaben plant, Werkzeuge und Skills aufruft und über Web-Konsole, Desktop- oder Mobil-App oder einen Chat-Kanal antwortet.** Mehrere Agenten mit eigener Rolle und eigenem Gedächtnis sind möglich.",
          "Gedächtnis und Wissen liegen als lokale Dateien mit Versionsverlauf vor; die [Sync-Anleitung](https://docs.cowagent.ai/memory/sync) beschreibt den Abgleich zwischen Geräten über ein Hauptgerät oder ein privates Git-Repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Am Desktop laden Sie einen Installer, auf Servern nutzen Sie Skript oder Docker.**"
        ],
        "columns": [
          "Variante",
          "Wo"
        ],
        "rows": [
          {
            "Variante": "Desktop-App",
            "Wo": "macOS, Windows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "Variante": "Mobil-App",
            "Wo": "Öffentliche Beta, iOS und Android: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "Variante": "Server oder Quellcode",
            "Wo": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "Variante": "Gehostet",
            "Wo": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "Variante": "Website",
            "Wo": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "Wo": "Für die selbst betriebene App keine gefunden; der Cloud-Dienst hat eine eigene."
          },
          {
            "Variante": "Quellcode",
            "Wo": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "Die Website nennt TestFlight für iOS und eine APK für Android."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte sind Angaben des Projekts und wurden hier nicht getestet.**"
        ],
        "items": [
          "**Aufgaben und Freigaben.** Aufgaben laufen im Hintergrund oder nach Zeitplan, mit von Ihnen festgelegten Freigabepunkten.",
          "**Computersteuerung.** Unter macOS und Windows liest der Agent App-Fenster, klickt und tippt; laut [Anleitung zum Computer-Werkzeug](https://docs.cowagent.ai/tools/computer) fragt er vor schwer umkehrbaren Aktionen, sofern Sie diese nicht verlangt haben.",
          "**Gedächtnis.** Gesprächskontext, Tagesnotizen und Langzeitgedächtnis, dazu eine Wissensbasis in Markdown.",
          "**Werkzeuge und Sprache.** Datei-, Terminal- und Browser-Werkzeuge, MCP-Unterstützung, installierbare Skills sowie Spracherkennung und -ausgabe über wählbare Anbieter.",
          "**Modelle.** Viele Cloud-Anbieter, dazu OpenAI-kompatible Endpunkte über den [benutzerdefinierten Anbieter](https://docs.cowagent.ai/models/custom)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Was Ihr Gerät verlässt",
        "content": [
          "**Dateien und Gedächtnis liegen lokal, Prompts gehen aber an den eingestellten Modellanbieter.** Mit Ollama auf demselben Rechner bleibt die Modellarbeit dort; Chat-Kanäle übertragen weiterhin die darüber gesendeten Nachrichten.",
          "Bei CowAgent Cloud ist das anders: Instanz und Daten laufen auf Servern des Betreibers; dessen [Datenschutzerklärung für die Cloud](https://cloud.cowagent.ai/privacy) nennt Minimal Future Tech Limited und das Recht Hongkongs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Passt besser, wenn"
        ],
        "rows": [
          {
            "App": "[nanobot](/de/power-local-llm/nanobot-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie einen kleineren Agenten mit MCP wollen"
          },
          {
            "App": "[ZeroClaw](/de/power-local-llm/zeroclaw-review)",
            "Plattformen": "Windows, macOS, Linux, Raspberry Pi",
            "Lizenz": "MIT oder Apache-2.0",
            "Passt besser, wenn": "Sie Sandboxes und Freigaben in Rust wollen"
          },
          {
            "App": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "Apache-2.0",
            "Passt besser, wenn": "Sie eine eingebaute lokale Laufzeit wollen"
          }
        ],
        "note": "Grundlage sind die Einträge im PromptQuorum-Verzeichnis; keine App wurde gegen CowAgent getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft CowAgent auf dem Handy ohne Computer?",
            "a": "Ja. Laut Mobil-Anleitung kann der Agent auf dem Telefon selbst laufen, allerdings ohne Kommandozeile und Browser."
          },
          {
            "q": "Kopiert die Gerätesynchronisation meine API-Schlüssel?",
            "a": "Nein. Laut Sync-Anleitung werden Unterhaltungen, Aufgaben, Modelleinstellungen und Zugangsdaten nicht synchronisiert."
          },
          {
            "q": "Welche Python-Version braucht das Setup-Skript?",
            "a": "Die Schnellstart-Anleitung nennt Python 3.7 bis 3.13; der Desktop-Client braucht keine eigene Python-Installation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "CowAgent passt zu Menschen, die einen Agenten für Desktop, Telefon und Chat-Apps wollen und seine Grenzen bewusst setzen. Der wichtigste Vorbehalt: Die Rechtestufen sind für sich keine harte Grenze, besonders unter Windows, wo die optionale Sandbox nicht verfügbar ist. Betreiben Sie ihn, wie die README rät, nur in vertrauenswürdiger Umgebung, oder in einem Container oder auf einem separaten Rechner."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[CowAgent-Website](https://cowagent.ai) — offizielle Seite, geprüft am 25. Dezember 2026.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md) und [Version 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[Sicherheitsrichtlinie](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) und [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[Dokumentation](https://docs.cowagent.ai/intro/index) — Modelle, Computer-Werkzeug, Mobil-App, Sync und Architektur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[nanobot im Überblick](/de/power-local-llm/nanobot-review) — ein kompakter selbst gehosteter Agent.",
          "[ZeroClaw im Überblick](/de/power-local-llm/zeroclaw-review) — eine Agenten-Laufzeit mit Sandboxes und Freigaben.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — ein lokaler Modellserver, den CowAgent nutzen kann.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent : ses limites d’écriture ne sont pas un bac à sable",
    seoTitle: "CowAgent : les permissions ne valent pas un bac à sable",
    intro: "CowAgent, autrefois nommé chatgpt-on-wechat, est un agent d’IA personnel sous licence MIT pour ordinateurs, téléphones et serveurs. Cet avis s’appuie sur son site, sa documentation, sa politique de sécurité, ses fichiers source et la version 2.3.1, consultés le 25 décembre 2026.",
    metaDescription: "Les modes read-only et workspace-write de CowAgent sont des contrôles de commandes, pas un bac à sable. Comment l’activer, relier Ollama et comparer.",
    twitterDescription: "Les modes read-only et workspace-write de CowAgent sont des contrôles de commandes, pas un bac à sable. Comment l’activer, relier Ollama et comparer.",
    audience: "Pour ceux qui veulent confier fichiers, applications et comptes de messagerie à un agent et doivent savoir jusqu’où vont ses limites.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis CowAgent",
    targetKeywords: [
      "avis cowagent",
      "cowagent ollama",
      "cowagent bureau",
      "cowagent bac à sable",
      "chatgpt-on-wechat",
      "agent ia auto-hébergé ia locale"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent (version 2.3.1 du 16 décembre 2026) est un agent gratuit et open source qui exécute des commandes, modifie des fichiers et pilote des applications à votre place.** **Selon sa politique de sécurité, les modes de permission vérifient les arguments sans constituer un bac à sable du système, lequel est désactivé par défaut.**",
    quickAnswerTop: {
      "fr": {
        "question": "CowAgent peut-il utiliser un modèle local ?",
        "answer": "Oui, via un fournisseur personnalisé : la documentation donne les points d’accès par défaut d’Ollama, vLLM et LocalAI. Le modèle de configuration démarre avec un modèle cloud, c’est donc à vous de brancher un modèle local.",
        "bullets": [
          "Installateurs de bureau pour macOS et Windows.",
          "L’application mobile iOS et Android est en bêta publique.",
          "Un script d’une ligne ou Docker pour Linux et les serveurs.",
          "CowAgent Cloud est un service hébergé payant distinct."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que CowAgent ?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Ce qui quitte votre appareil",
        "anchor": "privacy"
      },
      {
        "label": "Concurrents et alternatives",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent est un agent d’IA open source doté d’une mémoire à long terme, que vous faites tourner chez vous et joignez via une console web ou une messagerie."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui confiez une tâche, il planifie les étapes, utilise des outils sur votre ordinateur et garde des notes dans des fichiers locaux."
          }
        ],
        "items": [
          "Maintenance : le dernier commit lu date du 25 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Licence : MIT.",
          "Nom : d’anciens guides parlent de chatgpt-on-wechat.",
          "Les canaux incluent Telegram, Slack, Discord, WeChat, Feishu, DingTalk et QQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni testé CowAgent. Les descriptions de comportement viennent de la documentation et des fichiers du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer CowAgent",
        "content": "**Décidez ce que l’agent peut modifier sur votre ordinateur, puis vérifiez que le réglage correspond.**",
        "items": [
          "Peu visible au départ : selon la [politique de sécurité](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md), en mode workspace-write sans bac à sable, un programme lancé depuis le shell peut écrire ailleurs. Activez agent_security.sandbox ; d’après le [guide d’architecture](https://docs.cowagent.ai/intro/architecture), il fonctionne sous macOS et Linux, ne couvre que les commandes shell et n’est pas disponible sous Windows.",
          "Le réglage initial dépend de l’installation : clients de bureau et mobiles, script d’installation et fichier compose démarrent en workspace-write. Une configuration sans cette clé tourne en full-access, selon [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "Console web : sans mot de passe, elle n’écoute que sur cet ordinateur ; en définir un l’ouvre au réseau, selon le [guide du canal web](https://docs.cowagent.ai/channels/web).",
          "Faille passée : un [avis de 2025](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) signalait une exécution de code non autorisée via une extension d’outil, corrigée en version 1.7.0.",
          "Alternatives : [nanobot](/fr/power-local-llm/nanobot-review), [ZeroClaw](/fr/power-local-llm/zeroclaw-review) ou [QwenPaw](/fr/power-local-llm/qwenpaw-review) ; le tableau ci-dessous indique quand choisir chacune."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "Qu’est-ce que CowAgent ?",
        "content": [
          "**CowAgent est un programme agent qui planifie des tâches, appelle des outils et des compétences, et répond via une console web, une application de bureau ou mobile, ou une messagerie.** Il peut faire travailler plusieurs agents ayant chacun leur rôle et leur mémoire.",
          "La mémoire et les connaissances sont des fichiers locaux avec historique ; le [guide de synchronisation](https://docs.cowagent.ai/memory/sync) décrit le partage entre appareils via un appareil principal ou un dépôt Git privé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Sur ordinateur de bureau, téléchargez un installateur ; sur serveur, utilisez le script ou Docker.**"
        ],
        "columns": [
          "Option",
          "Où"
        ],
        "rows": [
          {
            "Option": "Application de bureau",
            "Où": "macOS, Windows : [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "Option": "Application mobile",
            "Où": "Bêta publique, iOS et Android : [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "Option": "Serveur ou sources",
            "Où": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "Option": "Hébergé",
            "Où": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "Option": "Site web",
            "Où": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "Option": "Confidentialité",
            "Où": "Aucune politique trouvée pour l’application auto-hébergée ; le service cloud a la sienne."
          },
          {
            "Option": "Code source",
            "Où": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "Le site indique TestFlight pour iOS et un APK pour Android."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments suivants sont les descriptions du projet, non testées ici.**"
        ],
        "items": [
          "**Tâches et validations.** Les tâches tournent en arrière-plan ou selon un calendrier, avec des points de validation que vous fixez.",
          "**Pilotage de l’ordinateur.** Sous macOS et Windows, l’agent lit les fenêtres, clique et saisit ; le [guide de l’outil](https://docs.cowagent.ai/tools/computer) précise qu’il demande avant une action difficile à annuler, sauf si vous l’avez demandée.",
          "**Mémoire.** Contexte de conversation, notes quotidiennes et mémoire à long terme, plus une base de connaissances en Markdown.",
          "**Outils et voix.** Outils fichiers, terminal et navigateur, prise en charge de MCP, compétences installables, reconnaissance et synthèse vocale via des fournisseurs au choix.",
          "**Modèles.** De nombreux fournisseurs cloud, et des points d’accès compatibles OpenAI via le [fournisseur personnalisé](https://docs.cowagent.ai/models/custom)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Ce qui quitte votre appareil",
        "content": [
          "**Fichiers et mémoire restent en local, mais les prompts partent chez le fournisseur de modèle configuré.** Avec Ollama sur la même machine, le travail du modèle reste sur place ; les messageries transportent toujours les messages qui passent par elles.",
          "CowAgent Cloud est différent : l’instance et ses données tournent sur les serveurs de l’opérateur, dont la [politique de confidentialité du cloud](https://cloud.cowagent.ai/privacy) nomme Minimal Future Tech Limited et le droit de Hong Kong."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Préférable si"
        ],
        "rows": [
          {
            "Application": "[nanobot](/fr/power-local-llm/nanobot-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "MIT",
            "Préférable si": "Vous voulez un agent plus petit avec MCP"
          },
          {
            "Application": "[ZeroClaw](/fr/power-local-llm/zeroclaw-review)",
            "Plateformes": "Windows, macOS, Linux, Raspberry Pi",
            "Licence": "MIT ou Apache-2.0",
            "Préférable si": "Vous voulez bacs à sable et validations en Rust"
          },
          {
            "Application": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "Apache-2.0",
            "Préférable si": "Vous voulez un moteur local intégré"
          }
        ],
        "note": "D’après les fiches de l’annuaire PromptQuorum ; aucune n’a été testée face à CowAgent."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "CowAgent fonctionne-t-il sur un téléphone sans ordinateur ?",
            "a": "Oui. Le guide mobile indique que l’agent peut tourner sur le téléphone, mais sans ligne de commande ni navigateur."
          },
          {
            "q": "La synchronisation copie-t-elle mes clés API ?",
            "a": "Non. Le guide précise que conversations, tâches, réglages de modèles et identifiants ne sont pas synchronisés."
          },
          {
            "q": "Quelle version de Python le script d’installation exige-t-il ?",
            "a": "Le guide de démarrage indique Python 3.7 à 3.13 ; le client de bureau ne demande aucune installation séparée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CowAgent convient à qui veut un même agent sur ordinateur, téléphone et messageries et réglera ses limites avec soin. La principale réserve : les modes de permission ne forment pas à eux seuls une barrière stricte, en particulier sous Windows où le bac à sable optionnel n’est pas disponible. Utilisez-le dans un environnement de confiance, comme le conseille le README, ou dans un conteneur ou sur une machine à part."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de CowAgent](https://cowagent.ai) — site officiel, consulté le 25 décembre 2026.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md) et [version 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[Politique de sécurité](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) et [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[Documentation](https://docs.cowagent.ai/intro/index) — modèles, pilotage de l’ordinateur, application mobile, synchronisation et architecture."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur nanobot](/fr/power-local-llm/nanobot-review) — un agent auto-hébergé compact.",
          "[Avis sur ZeroClaw](/fr/power-local-llm/zeroclaw-review) — un moteur d’agents avec bacs à sable et validations.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un serveur de modèles local que CowAgent peut utiliser.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent: sus límites de escritura no son un sandbox",
    seoTitle: "CowAgent: sus modos de permiso no son un sandbox real",
    intro: "CowAgent, antes llamado chatgpt-on-wechat, es un agente personal de IA con licencia MIT para ordenadores, teléfonos y servidores. Esta reseña se basa en su web, documentación, política de seguridad, archivos fuente y la versión 2.3.1, revisados el 25 de diciembre de 2026.",
    metaDescription: "En CowAgent, read-only y workspace-write revisan los comandos, pero no aíslan el sistema. Cómo activar el sandbox, conectar Ollama y qué comparar.",
    twitterDescription: "En CowAgent, read-only y workspace-write revisan los comandos, pero no aíslan el sistema. Cómo activar el sandbox, conectar Ollama y qué comparar.",
    audience: "Para quien quiere dar a un agente acceso a archivos, apps y cuentas de chat y necesita saber hasta dónde llegan sus límites.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de CowAgent",
    targetKeywords: [
      "cowagent reseña",
      "cowagent ollama",
      "cowagent escritorio",
      "cowagent sandbox",
      "chatgpt-on-wechat",
      "agente de ia autoalojado ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent (versión 2.3.1, del 16 de diciembre de 2026) es un agente gratuito de código abierto que ejecuta comandos, edita archivos y maneja apps por ti.** **Su política de seguridad dice que los modos de permiso revisan argumentos y no son un sandbox del sistema, y el sandbox real viene desactivado.**",
    quickAnswerTop: {
      "es": {
        "question": "¿Puede CowAgent usar un modelo local?",
        "answer": "Sí, con un proveedor personalizado: la documentación indica los endpoints por defecto de Ollama, vLLM y LocalAI. La plantilla de configuración arranca con un modelo en la nube, así que el local lo configuras tú.",
        "bullets": [
          "Instaladores de escritorio para macOS y Windows.",
          "La app móvil para iOS y Android es una beta pública.",
          "Script de una línea o Docker para Linux y servidores.",
          "CowAgent Cloud es un servicio alojado de pago aparte."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es CowAgent?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Qué sale de tu dispositivo",
        "anchor": "privacy"
      },
      {
        "label": "Competidores y alternativas",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent es un agente de IA de código abierto con memoria a largo plazo que ejecutas en tus dispositivos y usas desde una consola web o apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Le encargas una tarea, planifica los pasos, usa herramientas en tu equipo y guarda notas sobre ti y tu trabajo en archivos locales."
          }
        ],
        "items": [
          "Mantenimiento: el último commit leído es del 25 de diciembre de 2026, así que no se aplica aviso de proyecto abandonado.",
          "Licencia: MIT.",
          "Nombre: las guías antiguas lo llaman chatgpt-on-wechat.",
          "Entre los canales están Telegram, Slack, Discord, WeChat, Feishu, DingTalk y QQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni probado CowAgent. Lo que se dice sobre su funcionamiento procede de la documentación y los archivos del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar CowAgent",
        "content": "**Decide cuánto puede cambiar el agente en tu equipo y comprueba que el ajuste coincide.**",
        "items": [
          "No se ve a primera vista: según la [política de seguridad](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md), en modo workspace-write sin sandbox, un programa lanzado desde la terminal puede escribir en otros sitios. Activa agent_security.sandbox; según la [guía de arquitectura](https://docs.cowagent.ai/intro/architecture), funciona en macOS y Linux, solo cubre comandos de terminal y no está disponible en Windows.",
          "El valor inicial depende de la instalación: los clientes de escritorio y móvil, el script y el archivo compose arrancan en workspace-write. Una configuración sin esa clave funciona en full-access, según [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "Consola web: sin contraseña solo escucha en este equipo; al ponerla se abre a la red, según la [guía del canal web](https://docs.cowagent.ai/channels/web).",
          "Fallo anterior: un [aviso de 2025](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) describió ejecución de código no autorizada mediante un plugin de herramienta, corregida en la versión 1.7.0.",
          "Alternativas: [nanobot](/es/power-local-llm/nanobot-review), [ZeroClaw](/es/power-local-llm/zeroclaw-review) o [QwenPaw](/es/power-local-llm/qwenpaw-review); la tabla de abajo indica cuándo encaja cada una."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "¿Qué es CowAgent?",
        "content": [
          "**CowAgent es un programa agente que planifica tareas, llama herramientas y habilidades, y responde desde una consola web, una app de escritorio o móvil, o un canal de chat.** Puede tener varios agentes con su propio papel y memoria.",
          "La memoria y el conocimiento son archivos locales con historial de versiones; la [guía de sincronización](https://docs.cowagent.ai/memory/sync) describe cómo compartirlos entre dispositivos con un equipo principal o un repositorio Git privado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**En escritorio se descarga un instalador; en servidores se usa el script o Docker.**"
        ],
        "columns": [
          "Opción",
          "Dónde"
        ],
        "rows": [
          {
            "Opción": "App de escritorio",
            "Dónde": "macOS, Windows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "Opción": "App móvil",
            "Dónde": "Beta pública, iOS y Android: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "Opción": "Servidor o código",
            "Dónde": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "Opción": "Alojado",
            "Dónde": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "Opción": "Sitio web",
            "Dónde": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "Opción": "Privacidad",
            "Dónde": "No se encontró política para la app autoalojada; el servicio en la nube tiene la suya."
          },
          {
            "Opción": "Código fuente",
            "Dónde": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "La web indica TestFlight para iOS y un APK para Android."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Los puntos siguientes son descripciones del proyecto y no se han probado aquí.**"
        ],
        "items": [
          "**Tareas y aprobaciones.** Las tareas se ejecutan en segundo plano o según un horario, con puntos de aprobación que tú defines.",
          "**Control del ordenador.** En macOS y Windows el agente lee ventanas, hace clic y escribe; la [guía de la herramienta](https://docs.cowagent.ai/tools/computer) dice que pregunta antes de acciones difíciles de deshacer, salvo que las hayas pedido.",
          "**Memoria.** Contexto de la conversación, notas diarias y memoria a largo plazo, además de una base de conocimiento en Markdown.",
          "**Herramientas y voz.** Herramientas de archivos, terminal y navegador, compatibilidad con MCP, habilidades instalables y reconocimiento y síntesis de voz con el proveedor elegido.",
          "**Modelos.** Muchos proveedores en la nube y endpoints compatibles con OpenAI mediante el [proveedor personalizado](https://docs.cowagent.ai/models/custom)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Qué sale de tu dispositivo",
        "content": [
          "**Los archivos y la memoria se guardan en local, pero los prompts van al proveedor de modelo que configures.** Con Ollama en el mismo equipo, el trabajo del modelo se queda allí; los canales de chat siguen transportando los mensajes que envías por ellos.",
          "CowAgent Cloud es distinto: la instancia y sus datos se ejecutan en servidores del operador, cuya [política de privacidad de la nube](https://cloud.cowagent.ai/privacy) nombra a Minimal Future Tech Limited y el derecho de Hong Kong."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Encaja mejor si"
        ],
        "rows": [
          {
            "App": "[nanobot](/es/power-local-llm/nanobot-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "MIT",
            "Encaja mejor si": "Quieres un agente más pequeño con MCP"
          },
          {
            "App": "[ZeroClaw](/es/power-local-llm/zeroclaw-review)",
            "Plataformas": "Windows, macOS, Linux, Raspberry Pi",
            "Licencia": "MIT o Apache-2.0",
            "Encaja mejor si": "Quieres sandboxes y aprobaciones en Rust"
          },
          {
            "App": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "Apache-2.0",
            "Encaja mejor si": "Quieres un motor local integrado"
          }
        ],
        "note": "Según las fichas del directorio de PromptQuorum; ninguna se ha probado frente a CowAgent."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿CowAgent funciona en un teléfono sin ordenador?",
            "a": "Sí. La guía móvil dice que el agente puede ejecutarse en el propio teléfono, aunque sin terminal ni navegador."
          },
          {
            "q": "¿La sincronización copia mis claves de API?",
            "a": "No. La guía indica que no se sincronizan conversaciones, tareas, ajustes de modelos ni credenciales."
          },
          {
            "q": "¿Qué versión de Python pide el script de instalación?",
            "a": "La guía de inicio indica Python 3.7 a 3.13; el cliente de escritorio no necesita instalar Python aparte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "CowAgent encaja con quien quiere un mismo agente en el ordenador, el teléfono y las apps de chat y fijará sus límites con cuidado. La principal reserva es que los modos de permiso no son por sí solos una barrera firme, sobre todo en Windows, donde el sandbox opcional no está disponible. Úsalo en un entorno de confianza, como aconseja el README, o en un contenedor o una máquina aparte."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de CowAgent](https://cowagent.ai) — sitio oficial, consultado el 25 de diciembre de 2026.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md) y [versión 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[Política de seguridad](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) y [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[Documentación](https://docs.cowagent.ai/intro/index) — modelos, control del ordenador, app móvil, sincronización y arquitectura."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de nanobot](/es/power-local-llm/nanobot-review) — un agente autoalojado compacto.",
          "[Reseña de ZeroClaw](/es/power-local-llm/zeroclaw-review) — un motor de agentes con sandboxes y aprobaciones.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un servidor local de modelos que CowAgent puede usar.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent: os limites de escrita não são um sandbox",
    seoTitle: "CowAgent: os modos de permissão não isolam o sistema",
    intro: "O CowAgent, antes chamado chatgpt-on-wechat, é um agente pessoal de IA com licença MIT para computadores, celulares e servidores. Esta análise se baseia no site, na documentação, na política de segurança, nos arquivos-fonte e na versão 2.3.1, verificados em 25 de dezembro de 2026.",
    metaDescription: "No CowAgent, read-only e workspace-write verificam comandos, mas não isolam o sistema. Como ativar o sandbox, conectar o Ollama e o que comparar.",
    twitterDescription: "No CowAgent, read-only e workspace-write verificam comandos, mas não isolam o sistema. Como ativar o sandbox, conectar o Ollama e o que comparar.",
    audience: "Para quem quer dar a um agente acesso a arquivos, apps e contas de mensagens e precisa saber até onde vão os limites dele.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do CowAgent",
    targetKeywords: [
      "cowagent análise",
      "cowagent ollama",
      "cowagent desktop",
      "cowagent sandbox",
      "chatgpt-on-wechat",
      "agente de ia auto-hospedado ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O CowAgent (versão 2.3.1, de 16 de dezembro de 2026) é um agente gratuito e de código aberto que executa comandos, edita arquivos e opera apps por você.** **A política de segurança diz que os modos de permissão checam argumentos e não são um sandbox do sistema, e o sandbox de verdade vem desligado.**",
    quickAnswerTop: {
      "pt": {
        "question": "O CowAgent pode usar um modelo local?",
        "answer": "Sim, por um provedor personalizado: a documentação traz os endpoints padrão do Ollama, vLLM e LocalAI. O modelo de configuração começa com um modelo na nuvem, então o local você configura.",
        "bullets": [
          "Instaladores de desktop para macOS e Windows.",
          "O app para iOS e Android está em beta público.",
          "Script de uma linha ou Docker para Linux e servidores.",
          "O CowAgent Cloud é um serviço hospedado pago à parte."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o CowAgent?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "O que sai do seu aparelho",
        "anchor": "privacy"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O CowAgent é um agente de IA de código aberto com memória de longo prazo, que você roda nos próprios aparelhos e acessa por um console web ou apps de mensagens."
          },
          {
            "type": "plain-terms",
            "text": "Você passa uma tarefa, ele planeja os passos, usa ferramentas no seu computador e guarda anotações sobre você e seu trabalho em arquivos locais."
          }
        ],
        "items": [
          "Manutenção: o último commit lido é de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: MIT.",
          "Nome: guias antigos chamam o projeto de chatgpt-on-wechat.",
          "Os canais incluem Telegram, Slack, Discord, WeChat, Feishu, DingTalk e QQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou nem testou o CowAgent. As afirmações sobre o comportamento vêm da documentação e dos arquivos do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o CowAgent",
        "content": "**Decida quanto do seu computador o agente pode alterar e confira se a configuração bate com isso.**",
        "items": [
          "Não aparece de cara: segundo a [política de segurança](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md), no modo workspace-write sem sandbox, um programa iniciado pelo terminal pode gravar em outros lugares. Ative agent_security.sandbox; segundo o [guia de arquitetura](https://docs.cowagent.ai/intro/architecture), ele funciona no macOS e Linux, cobre só comandos de terminal e não está disponível no Windows.",
          "O padrão depende da instalação: clientes de desktop e celular, o script e o arquivo compose começam em workspace-write. Uma configuração sem essa chave roda em full-access, segundo o [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "Console web: sem senha, só escuta neste computador; ao definir uma, ele fica acessível na rede, segundo o [guia do canal web](https://docs.cowagent.ai/channels/web).",
          "Falha anterior: um [aviso de 2025](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) relatou execução de código não autorizada por um plugin de ferramenta, corrigida na versão 1.7.0.",
          "Alternativas: [nanobot](/pt/power-local-llm/nanobot-review), [ZeroClaw](/pt/power-local-llm/zeroclaw-review) ou [QwenPaw](/pt/power-local-llm/qwenpaw-review); a tabela abaixo mostra quando cada uma serve."
        ],
        "note": "Consultado em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "O que é o CowAgent?",
        "content": [
          "**O CowAgent é um programa agente que planeja tarefas, chama ferramentas e habilidades e responde por console web, app de desktop ou celular, ou um canal de mensagens.** Pode ter vários agentes, cada um com função e memória próprias.",
          "Memória e conhecimento são arquivos locais com histórico de versões; o [guia de sincronização](https://docs.cowagent.ai/memory/sync) descreve o compartilhamento entre aparelhos por um aparelho principal ou um repositório Git privado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**No desktop, baixe um instalador; em servidores, use o script ou Docker.**"
        ],
        "columns": [
          "Opção",
          "Onde"
        ],
        "rows": [
          {
            "Opção": "App de desktop",
            "Onde": "macOS, Windows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "Opção": "App de celular",
            "Onde": "Beta público, iOS e Android: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "Opção": "Servidor ou código",
            "Onde": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "Opção": "Hospedado",
            "Onde": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "Opção": "Site",
            "Onde": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "Opção": "Privacidade",
            "Onde": "Nenhuma política encontrada para o app auto-hospedado; o serviço em nuvem tem a sua."
          },
          {
            "Opção": "Código-fonte",
            "Onde": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "O site indica TestFlight para iOS e um APK para Android."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo são descrições do projeto e não foram testados aqui.**"
        ],
        "items": [
          "**Tarefas e aprovações.** As tarefas rodam em segundo plano ou por agendamento, com pontos de aprovação que você define.",
          "**Controle do computador.** No macOS e Windows o agente lê janelas, clica e digita; o [guia da ferramenta](https://docs.cowagent.ai/tools/computer) diz que ele pergunta antes de ações difíceis de desfazer, a menos que você as tenha pedido.",
          "**Memória.** Contexto da conversa, notas diárias e memória de longo prazo, além de uma base de conhecimento em Markdown.",
          "**Ferramentas e voz.** Ferramentas de arquivos, terminal e navegador, suporte a MCP, habilidades instaláveis e reconhecimento e síntese de fala pelo provedor escolhido.",
          "**Modelos.** Muitos provedores em nuvem e endpoints compatíveis com OpenAI pelo [provedor personalizado](https://docs.cowagent.ai/models/custom)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "O que sai do seu aparelho",
        "content": [
          "**Arquivos e memória ficam no local, mas os prompts vão para o provedor de modelo configurado.** Com o Ollama na mesma máquina, o trabalho do modelo fica ali; os canais de mensagens continuam transportando o que você envia por eles.",
          "O CowAgent Cloud é diferente: a instância e os dados rodam em servidores do operador, cuja [política de privacidade da nuvem](https://cloud.cowagent.ai/privacy) cita a Minimal Future Tech Limited e a lei de Hong Kong."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Serve melhor se"
        ],
        "rows": [
          {
            "App": "[nanobot](/pt/power-local-llm/nanobot-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "MIT",
            "Serve melhor se": "Você quer um agente menor com MCP"
          },
          {
            "App": "[ZeroClaw](/pt/power-local-llm/zeroclaw-review)",
            "Plataformas": "Windows, macOS, Linux, Raspberry Pi",
            "Licença": "MIT ou Apache-2.0",
            "Serve melhor se": "Você quer sandboxes e aprovações em Rust"
          },
          {
            "App": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "Apache-2.0",
            "Serve melhor se": "Você quer um motor local embutido"
          }
        ],
        "note": "Com base nas fichas do diretório do PromptQuorum; nenhuma foi testada contra o CowAgent."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O CowAgent roda no celular sem computador?",
            "a": "Sim. O guia mobile diz que o agente pode rodar no próprio aparelho, mas sem linha de comando nem navegador."
          },
          {
            "q": "A sincronização copia minhas chaves de API?",
            "a": "Não. O guia informa que conversas, tarefas, configurações de modelos e credenciais não são sincronizadas."
          },
          {
            "q": "Que versão do Python o script de instalação exige?",
            "a": "O guia de início rápido lista Python 3.7 a 3.13; o cliente de desktop não precisa de instalação separada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O CowAgent serve para quem quer o mesmo agente no computador, no celular e nos apps de mensagens e vai definir os limites com cuidado. A principal ressalva é que os modos de permissão sozinhos não formam uma barreira firme, sobretudo no Windows, onde o sandbox opcional não está disponível. Use em um ambiente confiável, como orienta o README, ou em um contêiner ou máquina separada."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do CowAgent](https://cowagent.ai) — site oficial, consultado em 25 de dezembro de 2026.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md) e [versão 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[Política de segurança](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) e [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[Documentação](https://docs.cowagent.ai/intro/index) — modelos, controle do computador, app mobile, sincronização e arquitetura."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do nanobot](/pt/power-local-llm/nanobot-review) — um agente auto-hospedado compacto.",
          "[Análise do ZeroClaw](/pt/power-local-llm/zeroclaw-review) — um motor de agentes com sandboxes e aprovações.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um servidor local de modelos que o CowAgent pode usar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgentの書き込み制限はサンドボックスではありません",
    seoTitle: "CowAgentの権限モードはOSサンドボックスではない",
    intro: "CowAgent（旧名chatgpt-on-wechat）は、パソコン、スマートフォン、サーバーで動くMITライセンスの個人向けAIエージェントです。このレビューは、2026年12月25日に確認した公式サイト、ドキュメント、セキュリティ方針、ソース、バージョン2.3.1に基づきます。",
    metaDescription: "CowAgentのread-onlyとworkspace-writeはコマンドの検査で、OSの隔離ではありません。サンドボックスの有効化、Ollama接続、代替候補を解説します。",
    twitterDescription: "CowAgentのread-onlyとworkspace-writeはコマンドの検査で、OSの隔離ではありません。サンドボックスの有効化、Ollama接続、代替候補を解説します。",
    audience: "ファイルやアプリ、チャットのアカウントをエージェントに任せたい人で、制限がどこまで効くのかを導入前に知りたい人向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CowAgent レビュー",
    targetKeywords: [
      "cowagent レビュー",
      "cowagent ollama",
      "cowagent デスクトップ",
      "cowagent サンドボックス",
      "chatgpt-on-wechat",
      "セルフホスト AIエージェント ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent（2026年12月16日公開のバージョン2.3.1）は、コマンド実行、ファイル編集、アプリ操作を代行する無料のオープンソースエージェントです。** **セキュリティ方針によれば、権限モードは引数の検査であってOSのサンドボックスではなく、本来のサンドボックスは初期状態で無効です。**",
    quickAnswerTop: {
      "ja": {
        "question": "CowAgentはローカルモデルを使えますか？",
        "answer": "使えます。カスタムプロバイダーを設定します。ドキュメントにはOllama、vLLM、LocalAIの標準エンドポイントが載っています。設定テンプレートの初期値はクラウドのモデルなので、ローカルは自分で設定します。",
        "bullets": [
          "macOSとWindows向けのデスクトップ版があります。",
          "iOSとAndroidのモバイル版は公開ベータです。",
          "Linuxやサーバーには1行スクリプトかDockerを使います。",
          "CowAgent Cloudは別建ての有料ホスティングです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "CowAgentを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "CowAgentとは",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "機器の外に出るもの",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgentは長期記憶を持つオープンソースのAIエージェントで、自分の機器で動かし、Webコンソールやチャットアプリから使います。"
          },
          {
            "type": "plain-terms",
            "text": "用件を伝えると手順を考えてパソコン上の道具を使い、あなたや作業に関するメモをローカルのファイルに残します。"
          }
        ],
        "items": [
          "メンテナンス：確認した最新コミットは2026年12月25日付で、更新停止の警告は該当しません。",
          "ライセンス：MIT。",
          "名称：古い解説ではchatgpt-on-wechatと呼ばれています。",
          "対応チャンネルはTelegram、Slack、Discord、WeChat、Feishu、DingTalk、QQなどです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはCowAgentをインストールも検証もしていません。動作に関する記述はプロジェクトのドキュメントとソースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CowAgentを導入する前に",
        "content": "**エージェントがパソコン上で何を変更してよいかを決め、設定がそれに合っているか確認してください。**",
        "items": [
          "すぐには目に入らない点：[セキュリティ方針](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)によると、サンドボックスなしのworkspace-writeでは、シェルから起動したプログラムが別の場所に書き込めます。agent_security.sandboxを有効にしてください。[アーキテクチャ解説](https://docs.cowagent.ai/ja/intro/architecture)では、macOSとLinuxで動き、対象はシェルコマンドのみで、Windowsでは利用できません。",
          "初期値は導入方法で異なります。デスクトップ版とモバイル版、セットアップスクリプト、composeファイルはworkspace-writeで始まります。[config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py)によれば、このキーがない設定はfull-accessで動きます。",
          "Webコンソール：[Webチャンネルの解説](https://docs.cowagent.ai/ja/channels/web)によると、パスワードなしではこのPCからのみ接続でき、設定するとネットワークに公開されます。",
          "過去の脆弱性：[2025年の勧告](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx)はツールプラグイン経由の不正なコード実行を報告し、バージョン1.7.0で修正されました。",
          "代替：[nanobot](/ja/power-local-llm/nanobot-review)、[ZeroClaw](/ja/power-local-llm/zeroclaw-review)、[QwenPaw](/ja/power-local-llm/qwenpaw-review)。下の表でそれぞれが合う場面を示します。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "CowAgentとは",
        "content": [
          "**CowAgentはタスクを計画し、ツールやスキルを呼び出して、Webコンソール、デスクトップ版やモバイル版、チャットアプリで応答するエージェントです。** 役割と記憶を分けた複数のエージェントも使えます。",
          "記憶と知識はバージョン履歴を持つローカルファイルで、[同期の解説](https://docs.cowagent.ai/ja/memory/sync)では、親機または非公開のGitリポジトリを介した機器間の共有が説明されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**デスクトップではインストーラー、サーバーではスクリプトかDockerを使います。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "デスクトップ版",
            "入手先": "macOS、Windows： [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "方法": "モバイル版",
            "入手先": "公開ベータ、iOSとAndroid： [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "方法": "サーバー・ソース",
            "入手先": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/ja/guide/quick-start)"
          },
          {
            "方法": "ホスティング",
            "入手先": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "方法": "プライバシー",
            "入手先": "自前で動かすアプリ向けの方針は見つからず、クラウドサービスには独自の方針があります。"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "公式サイトは、iOSはTestFlight、AndroidはAPKと案内しています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はプロジェクト側の説明で、当サイトでは検証していません。**"
        ],
        "items": [
          "**タスクと承認。** バックグラウンドや定時で実行でき、承認が必要な段階を指定できます。",
          "**コンピュータ操作。** macOSとWindowsでは画面を読み、クリックや入力をします。[ツールの解説](https://docs.cowagent.ai/ja/tools/computer)によれば、依頼していない取り消しにくい操作の前には確認します。",
          "**記憶。** 会話の文脈、日ごとのメモ、長期記憶に加え、Markdownの知識ベースがあります。",
          "**ツールと音声。** ファイル・端末・ブラウザの道具、MCP対応、追加できるスキル、選んだプロバイダーによる音声認識と読み上げに対応します。",
          "**モデル。** 多くのクラウド事業者に加え、[カスタムプロバイダー](https://docs.cowagent.ai/ja/models/custom)でOpenAI互換の接続先を使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "機器の外に出るもの",
        "content": [
          "**ファイルと記憶はローカルに保存されますが、プロンプトは設定したモデル提供元に送られます。** 同じPCのOllamaを使えばモデルの処理はそのPC内で完結し、チャットサービス経由のメッセージはそのサービスを通ります。",
          "CowAgent Cloudは別です。インスタンスとデータは運営側のサーバーで動き、[クラウドのプライバシーポリシー](https://cloud.cowagent.ai/privacy)はMinimal Future Tech Limitedと香港法を明記しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "向いている場面"
        ],
        "rows": [
          {
            "アプリ": "[nanobot](/ja/power-local-llm/nanobot-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "MIT",
            "向いている場面": "MCP対応の小さなエージェントが欲しい"
          },
          {
            "アプリ": "[ZeroClaw](/ja/power-local-llm/zeroclaw-review)",
            "対応環境": "Windows、macOS、Linux、Raspberry Pi",
            "ライセンス": "MITまたはApache-2.0",
            "向いている場面": "Rust製で隔離と承認が欲しい"
          },
          {
            "アプリ": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "Apache-2.0",
            "向いている場面": "ローカル実行環境の内蔵が欲しい"
          }
        ],
        "note": "PromptQuorumの一覧の掲載内容に基づくもので、CowAgentとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "パソコンなしでスマートフォンだけで動きますか？",
            "a": "動きます。モバイル版の解説では端末単体で実行できますが、コマンドラインとブラウザは使えません。"
          },
          {
            "q": "機器間の同期でAPIキーもコピーされますか？",
            "a": "されません。会話、タスク、モデル設定、認証情報は同期の対象外とされています。"
          },
          {
            "q": "セットアップスクリプトに必要なPythonは？",
            "a": "クイックスタートにはPython 3.7〜3.13とあります。デスクトップ版は別途の導入が不要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "CowAgentは、パソコン・スマートフォン・チャットで同じエージェントを使いたく、制限を意識して設定できる人に向きます。最大の注意点は、権限モードだけでは堅い境界にならないことで、任意のサンドボックスが使えないWindowsでは特に当てはまります。READMEの勧めどおり信頼できる環境で使うか、コンテナや別のマシンで動かしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[CowAgent公式サイト](https://cowagent.ai) — 2026年12月25日確認。",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/docs/ja/README.md)と[バージョン2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1)。",
          "[セキュリティ方針](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)と[config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py)。",
          "[ドキュメント](https://docs.cowagent.ai/ja/intro/index) — モデル、コンピュータ操作、モバイル版、同期、アーキテクチャ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[nanobotレビュー](/ja/power-local-llm/nanobot-review) — 小型のセルフホストエージェント。",
          "[ZeroClawレビュー](/ja/power-local-llm/zeroclaw-review) — 隔離と承認を備えたエージェント実行環境。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — CowAgentが接続できるローカルのモデルサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent 评测：写入限制并不是系统沙箱",
    seoTitle: "CowAgent 权限模式不等于系统沙箱：装前须知",
    intro: "CowAgent（原名 chatgpt-on-wechat）是采用 MIT 许可证的个人 AI 智能体，可运行在电脑、手机和服务器上。本评测依据 2026年12月25日查阅的官网、文档、安全政策、源文件和 2.3.1 版本。",
    metaDescription: "CowAgent 的 read-only 与 workspace-write 只是命令检查，并非操作系统隔离。本页说明如何启用沙箱、接入本地 Ollama 模型，以及有哪些同类工具可选。",
    twitterDescription: "CowAgent 的 read-only 与 workspace-write 只是命令检查，并非操作系统隔离。本页说明如何启用沙箱、接入本地 Ollama 模型，以及有哪些同类工具可选。",
    audience: "想把文件、应用和聊天账号交给智能体处理，并需要在安装前弄清它的限制到底有多严的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CowAgent 评测",
    targetKeywords: [
      "cowagent 评测",
      "cowagent ollama",
      "cowagent 桌面版",
      "cowagent 沙箱",
      "chatgpt-on-wechat",
      "自托管 AI 智能体 本地AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent（2026年12月16日发布的 2.3.1 版）是免费开源智能体，能替你执行命令、修改文件和操作应用。** **安全政策写明：权限模式只检查参数，并非操作系统沙箱，而真正的沙箱默认关闭。**",
    quickAnswerTop: {
      "zh": {
        "question": "CowAgent 能使用本地模型吗？",
        "answer": "可以，通过自定义提供商接入：文档给出了 Ollama、vLLM 和 LocalAI 的默认接口地址。配置模板默认使用云端模型，本地模型需要自己设置。",
        "bullets": [
          "提供 macOS 和 Windows 桌面安装包。",
          "iOS 和 Android 移动应用处于公开测试阶段。",
          "Linux 与服务器可用一行脚本或 Docker。",
          "CowAgent Cloud 是另行收费的托管服务。"
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 CowAgent 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "CowAgent 是什么？",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "哪些内容会离开设备",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent 是带长期记忆的开源 AI 智能体，运行在你自己的设备上，可通过网页控制台或聊天应用使用。"
          },
          {
            "type": "plain-terms",
            "text": "交给它一个任务，它会规划步骤、调用电脑上的工具，并把关于你和工作的笔记保存在本地文件里。"
          }
        ],
        "items": [
          "维护情况：查到的最新提交日期为 2026年12月25日，因此不适用停更提醒。",
          "许可证：MIT。",
          "名称：较早的教程称它为 chatgpt-on-wechat。",
          "支持的渠道包括 Telegram、Slack、Discord、微信、飞书、钉钉和 QQ。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测试过 CowAgent。关于其行为的描述来自项目文档和源文件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 CowAgent 之前",
        "content": "**先决定智能体可以改动电脑上的哪些内容，再确认设置是否与之相符。**",
        "items": [
          "不易一眼看到的一点：[安全政策](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)指出，在未开沙箱的 workspace-write 模式下，从命令行启动的程序可以写到别处。请开启 agent_security.sandbox；按[架构说明](https://docs.cowagent.ai/zh/intro/architecture)，它适用于 macOS 和 Linux，只覆盖命令行命令，不支持 Windows。",
          "默认值因安装方式而异：桌面与移动客户端、安装脚本和 compose 文件以 workspace-write 启动；按 [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py)，缺少该项的配置以 full-access 运行。",
          "网页控制台：按[网页渠道说明](https://docs.cowagent.ai/zh/channels/web)，未设密码时只监听本机，设置密码后会向网络开放。",
          "历史漏洞：一则 [2025 年的安全公告](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx)报告了经工具插件的未授权代码执行，已在 1.7.0 版修复。",
          "替代方案：[nanobot](/zh/power-local-llm/nanobot-review)、[ZeroClaw](/zh/power-local-llm/zeroclaw-review) 或 [QwenPaw](/zh/power-local-llm/qwenpaw-review)，下表说明各自适合的场景。"
        ],
        "note": "2026年12月25日查阅。"
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "CowAgent 是什么？",
        "content": [
          "**CowAgent 是一个智能体程序：规划任务、调用工具和技能，并通过网页控制台、桌面或手机应用、聊天渠道回复。** 可以组建多个各有角色和记忆的智能体。",
          "记忆和知识以带版本历史的本地文件保存；[同步说明](https://docs.cowagent.ai/zh/memory/sync)介绍了如何经由主设备或私有 Git 仓库在设备间共享。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**桌面用户下载安装包，服务器用户用脚本或 Docker。**"
        ],
        "columns": [
          "方式",
          "地址"
        ],
        "rows": [
          {
            "方式": "桌面版",
            "地址": "macOS、Windows： [cowagent.ai/zh/download/](https://cowagent.ai/zh/download/)"
          },
          {
            "方式": "手机应用",
            "地址": "公开测试版，iOS 与 Android： [cowagent.ai/zh/download/](https://cowagent.ai/zh/download/#mobile)"
          },
          {
            "方式": "服务器或源码",
            "地址": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/zh/guide/quick-start)"
          },
          {
            "方式": "托管服务",
            "地址": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "方式": "官网",
            "地址": "[cowagent.ai](https://cowagent.ai/zh/)"
          },
          {
            "方式": "隐私政策",
            "地址": "未找到针对自行运行版本的政策；云服务另有隐私政策。"
          },
          {
            "方式": "源代码",
            "地址": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "官网说明 iOS 通过 TestFlight 安装，Android 使用 APK。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为项目方的描述，本站未做测试。**"
        ],
        "items": [
          "**任务与审批。** 任务可在后台或按计划执行，并可指定需要你确认的环节。",
          "**电脑操作。** 在 macOS 和 Windows 上读取应用窗口并点击、输入；[工具说明](https://docs.cowagent.ai/zh/tools/computer)称，除非你明确要求，难以撤销的操作会先询问。",
          "**记忆。** 会话上下文、每日记录和长期记忆，另有 Markdown 知识库。",
          "**工具与语音。** 文件、终端和浏览器工具，支持 MCP 和可安装技能，语音识别与合成由所选提供商完成。",
          "**模型。** 支持多家云端提供商，也可通过[自定义提供商](https://docs.cowagent.ai/zh/models/custom)接入 OpenAI 兼容接口。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "哪些内容会离开设备",
        "content": [
          "**文件和记忆存放在本地，但提示词会发给你配置的模型提供商。** 使用同一台电脑上的 Ollama 时，模型运算留在本机；经聊天渠道发送的消息仍会通过该平台。",
          "CowAgent Cloud 则不同：实例和数据运行在运营方服务器上，[云服务隐私政策](https://cloud.cowagent.ai/privacy)写明运营方为 Minimal Future Tech Limited，适用香港法律。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "更适合的情况"
        ],
        "rows": [
          {
            "应用": "[nanobot](/zh/power-local-llm/nanobot-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "MIT",
            "更适合的情况": "需要支持 MCP 的小型智能体"
          },
          {
            "应用": "[ZeroClaw](/zh/power-local-llm/zeroclaw-review)",
            "平台": "Windows、macOS、Linux、树莓派",
            "许可证": "MIT 或 Apache-2.0",
            "更适合的情况": "需要 Rust 实现的沙箱与审批"
          },
          {
            "应用": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "Apache-2.0",
            "更适合的情况": "需要内置本地模型运行环境"
          }
        ],
        "note": "依据 PromptQuorum 目录中各应用的条目，未与 CowAgent 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有电脑，只用手机能运行吗？",
            "a": "可以。移动端说明称智能体可直接在手机上运行，但没有命令行和浏览器。"
          },
          {
            "q": "设备同步会复制我的 API 密钥吗？",
            "a": "不会。同步说明称对话、任务、模型设置和凭据都不同步。"
          },
          {
            "q": "安装脚本需要哪个版本的 Python？",
            "a": "快速开始文档列出 Python 3.7 至 3.13；桌面客户端无需另装 Python。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "CowAgent 适合想在电脑、手机和聊天应用上使用同一个智能体、并愿意认真设置限制的人。主要顾虑是：权限模式本身并非牢固的边界，在没有可选沙箱的 Windows 上尤其如此。请按 README 的建议只在可信环境中使用，或放进容器、单独的机器里运行。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[CowAgent 官网](https://cowagent.ai/zh/) — 2026年12月25日查阅。",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/docs/zh/README.md) 与 [2.3.1 版本](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1)。",
          "[安全政策](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)和 [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py)。",
          "[文档](https://docs.cowagent.ai/zh/intro/index) — 模型、电脑操作、手机应用、同步与架构。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[nanobot 评测](/zh/power-local-llm/nanobot-review) — 小巧的自托管智能体。",
          "[ZeroClaw 评测](/zh/power-local-llm/zeroclaw-review) — 带沙箱和审批的智能体运行环境。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — CowAgent 可连接的本地模型服务。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent: حدود الكتابة فيه ليست بيئة معزولة",
    seoTitle: "CowAgent: أوضاع الصلاحيات ليست عزلًا على مستوى النظام",
    intro: "CowAgent، المعروف سابقًا باسم chatgpt-on-wechat، وكيل ذكاء اصطناعي شخصي برخصة MIT يعمل على الحواسيب والهواتف والخوادم. تستند هذه المراجعة إلى موقعه ووثائقه وسياسته الأمنية وملفاته المصدرية والإصدار 2.3.1، كما فُحصت في 25 ديسمبر 2026.",
    metaDescription: "وضعا read-only وworkspace-write في CowAgent فحص للأوامر لا عزل لنظام التشغيل. تعرّف على تفعيل البيئة المعزولة وربط Ollama والبدائل.",
    twitterDescription: "وضعا read-only وworkspace-write في CowAgent فحص للأوامر لا عزل لنظام التشغيل. تعرّف على تفعيل البيئة المعزولة وربط Ollama والبدائل.",
    audience: "لمن يريد منح وكيل صلاحية على ملفاته وتطبيقاته وحسابات محادثاته ويحتاج إلى معرفة مدى حدوده قبل تثبيته.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة CowAgent",
    targetKeywords: [
      "مراجعة cowagent",
      "cowagent ollama",
      "cowagent سطح المكتب",
      "cowagent بيئة معزولة",
      "chatgpt-on-wechat",
      "وكيل ذكاء اصطناعي محلي ذاتي الاستضافة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent (الإصدار 2.3.1 الصادر في 16 ديسمبر 2026) وكيل مجاني مفتوح المصدر ينفذ الأوامر ويعدّل الملفات ويشغّل التطبيقات نيابة عنك.** **تقول سياسته الأمنية إن أوضاع الصلاحيات فحص للوسائط لا بيئة معزولة على مستوى النظام، وإن العزل الحقيقي معطل افتراضيًا.**",
    quickAnswerTop: {
      "ar": {
        "question": "هل يستطيع CowAgent استخدام نموذج محلي؟",
        "answer": "نعم، عبر مزوّد مخصص؛ تذكر الوثائق العناوين الافتراضية لـ Ollama وvLLM وLocalAI. يبدأ قالب الإعداد بنموذج سحابي، لذا عليك إعداد النموذج المحلي بنفسك.",
        "bullets": [
          "تتوفر مثبّتات سطح المكتب لنظامي macOS وWindows.",
          "تطبيق الهاتف لنظامي iOS وAndroid في مرحلة تجريبية عامة.",
          "سكربت بسطر واحد أو Docker لنظام Linux والخوادم.",
          "CowAgent Cloud خدمة استضافة مدفوعة منفصلة."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت CowAgent",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو CowAgent؟",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "ما الذي يغادر جهازك",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent وكيل ذكاء اصطناعي مفتوح المصدر بذاكرة طويلة المدى، تشغّله على أجهزتك وتصل إليه من لوحة ويب أو تطبيقات المحادثة."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه مهمة فيخطط للخطوات ويستخدم أدوات حاسوبك، ويحفظ ملاحظات عنك وعن عملك في ملفات محلية."
          }
        ],
        "items": [
          "الصيانة: آخر commit قرأناه بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "الترخيص: MIT.",
          "الاسم: قد تسميه الشروح القديمة chatgpt-on-wechat.",
          "تشمل القنوات Telegram وSlack وDiscord وWeChat وFeishu وDingTalk وQQ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum أداة CowAgent ولم يختبرها. ما يرد عن سلوكها مأخوذ من وثائق المشروع وملفاته المصدرية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت CowAgent",
        "content": "**قرّر ما يُسمح للوكيل بتغييره في حاسوبك، ثم تأكد من أن الإعداد يطابق قرارك.**",
        "items": [
          "ما لا يظهر أولًا: تقول [السياسة الأمنية](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) إن برنامجًا يُشغَّل من الطرفية في وضع workspace-write دون بيئة معزولة قد يكتب في أماكن أخرى. فعّل agent_security.sandbox؛ ووفق [دليل البنية](https://docs.cowagent.ai/intro/architecture) يعمل على macOS وLinux ويغطي أوامر الطرفية فقط وهو غير متاح على Windows.",
          "الإعداد الأولي يختلف بحسب طريقة التثبيت: عملاء سطح المكتب والهاتف وسكربت الإعداد وملف compose تبدأ بوضع workspace-write، أما الإعداد الخالي من هذا المفتاح فيعمل بوضع full-access وفق [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "لوحة الويب: دون كلمة مرور لا تستمع إلا على هذا الحاسوب، وتعيين كلمة مرور يفتحها على الشبكة، وفق [دليل قناة الويب](https://docs.cowagent.ai/channels/web).",
          "ثغرة سابقة: أفاد [تنبيه من عام 2025](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx) بتنفيذ شيفرة دون إذن عبر إضافة أدوات، وأُصلحت في الإصدار 1.7.0.",
          "البدائل: [nanobot](/ar/power-local-llm/nanobot-review) أو [ZeroClaw](/ar/power-local-llm/zeroclaw-review) أو [QwenPaw](/ar/power-local-llm/qwenpaw-review)، ويبيّن الجدول أدناه متى يناسب كل منها."
        ],
        "note": "قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "ما هو CowAgent؟",
        "content": [
          "**CowAgent برنامج وكيل يخطط للمهام ويستدعي الأدوات والمهارات ويرد عبر لوحة ويب أو تطبيق سطح مكتب أو هاتف أو قناة محادثة.** ويمكنه تشغيل عدة وكلاء لكل منهم دوره وذاكرته.",
          "الذاكرة والمعرفة ملفات محلية لها سجل إصدارات، ويشرح [دليل المزامنة](https://docs.cowagent.ai/memory/sync) مشاركتها بين الأجهزة عبر جهاز رئيسي أو مستودع Git خاص."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**على سطح المكتب نزّل مثبّتًا، وعلى الخوادم استخدم السكربت أو Docker.**"
        ],
        "columns": [
          "الخيار",
          "المكان"
        ],
        "rows": [
          {
            "الخيار": "تطبيق سطح المكتب",
            "المكان": "macOS وWindows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "الخيار": "تطبيق الهاتف",
            "المكان": "تجريبي عام، iOS وAndroid: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "الخيار": "خادم أو من المصدر",
            "المكان": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "الخيار": "مستضاف",
            "المكان": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "الخيار": "الموقع",
            "المكان": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "المكان": "لم نجد سياسة للتطبيق الذي تشغّله بنفسك؛ وللخدمة السحابية سياستها الخاصة."
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "المكان": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "يذكر الموقع TestFlight لنظام iOS وملف APK لنظام Android."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**البنود التالية وصف المشروع نفسه ولم نختبرها.**"
        ],
        "items": [
          "**المهام والموافقات.** تعمل المهام في الخلفية أو وفق جدول، مع نقاط موافقة تحددها أنت.",
          "**التحكم بالحاسوب.** على macOS وWindows يقرأ الوكيل النوافذ وينقر ويكتب؛ ويقول [دليل الأداة](https://docs.cowagent.ai/tools/computer) إنه يسأل قبل الإجراءات التي يصعب التراجع عنها ما لم تكن قد طلبتها.",
          "**الذاكرة.** سياق المحادثة وملاحظات يومية وذاكرة طويلة المدى، إضافة إلى قاعدة معرفة بصيغة Markdown.",
          "**الأدوات والصوت.** أدوات للملفات والطرفية والمتصفح، ودعم MCP، ومهارات قابلة للتثبيت، والتعرف على الكلام وتوليده عبر مزوّدين تختارهم.",
          "**النماذج.** مزوّدون سحابيون كثيرون، ونقاط وصول متوافقة مع OpenAI عبر [المزوّد المخصص](https://docs.cowagent.ai/models/custom)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ما الذي يغادر جهازك",
        "content": [
          "**تُحفظ الملفات والذاكرة محليًا، لكن المطالبات تذهب إلى مزوّد النموذج الذي تضبطه.** مع Ollama على الجهاز نفسه يبقى عمل النموذج فيه، وتظل قنوات المحادثة تنقل ما ترسله عبرها.",
          "أما CowAgent Cloud فمختلف: تعمل النسخة وبياناتها على خوادم المشغّل، وتذكر [سياسة خصوصية الخدمة السحابية](https://cloud.cowagent.ai/privacy) شركة Minimal Future Tech Limited وقانون هونغ كونغ."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "أنسب عندما"
        ],
        "rows": [
          {
            "التطبيق": "[nanobot](/ar/power-local-llm/nanobot-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "MIT",
            "أنسب عندما": "تريد وكيلًا أصغر يدعم MCP"
          },
          {
            "التطبيق": "[ZeroClaw](/ar/power-local-llm/zeroclaw-review)",
            "المنصات": "Windows وmacOS وLinux وRaspberry Pi",
            "الترخيص": "MIT أو Apache-2.0",
            "أنسب عندما": "تريد عزلًا وموافقات في برنامج Rust"
          },
          {
            "التطبيق": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "Apache-2.0",
            "أنسب عندما": "تريد محرك تشغيل محليًا مدمجًا"
          }
        ],
        "note": "استنادًا إلى مداخل دليل PromptQuorum؛ لم يُختبر أي منها مقابل CowAgent."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل CowAgent على الهاتف دون حاسوب؟",
            "a": "نعم. يقول دليل الهاتف إن الوكيل يعمل على الهاتف نفسه، لكن دون سطر أوامر أو متصفح."
          },
          {
            "q": "هل تنسخ المزامنة بين الأجهزة مفاتيح API؟",
            "a": "لا. يذكر دليل المزامنة أن المحادثات والمهام وإعدادات النماذج وبيانات الاعتماد لا تُزامن."
          },
          {
            "q": "ما إصدار Python الذي يحتاجه سكربت الإعداد؟",
            "a": "يذكر دليل البدء السريع Python من 3.7 إلى 3.13؛ ولا يحتاج عميل سطح المكتب إلى تثبيت منفصل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب CowAgent من يريد وكيلًا واحدًا على الحاسوب والهاتف وتطبيقات المحادثة ويضبط حدوده بوعي. وأبرز تحفظ أن أوضاع الصلاحيات وحدها ليست حاجزًا صلبًا، خصوصًا على Windows حيث لا تتوفر البيئة المعزولة الاختيارية. استخدمه في بيئة موثوقة كما ينصح ملف README، أو داخل حاوية أو على جهاز منفصل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع CowAgent](https://cowagent.ai) — الموقع الرسمي، فُحص في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/zhayujie/CowAgent/blob/master/README.md) و[الإصدار 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[السياسة الأمنية](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md) و[config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[الوثائق](https://docs.cowagent.ai/intro/index) — النماذج والتحكم بالحاسوب وتطبيق الهاتف والمزامنة والبنية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة nanobot](/ar/power-local-llm/nanobot-review) — وكيل صغير ذاتي الاستضافة.",
          "[مراجعة ZeroClaw](/ar/power-local-llm/zeroclaw-review) — بيئة تشغيل وكلاء مع عزل وموافقات.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم نماذج محلي يمكن لـ CowAgent الاتصال به.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "CowAgent 리뷰: 쓰기 제한은 샌드박스가 아닙니다",
    seoTitle: "CowAgent 권한 모드는 OS 샌드박스가 아닙니다",
    intro: "CowAgent(이전 이름 chatgpt-on-wechat)는 컴퓨터, 휴대전화, 서버에서 동작하는 MIT 라이선스의 개인용 AI 에이전트입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 보안 정책, 소스 파일, 2.3.1 버전을 바탕으로 합니다.",
    metaDescription: "CowAgent의 read-only와 workspace-write는 명령 검사일 뿐 OS 격리가 아닙니다. 샌드박스 켜는 법, Ollama 연결, 비교할 대안을 정리했습니다.",
    twitterDescription: "CowAgent의 read-only와 workspace-write는 명령 검사일 뿐 OS 격리가 아닙니다. 샌드박스 켜는 법, Ollama 연결, 비교할 대안을 정리했습니다.",
    audience: "파일, 앱, 메신저 계정을 에이전트에 맡기려는 사용자로, 설치 전에 제한이 어디까지 유효한지 알아야 하는 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CowAgent 리뷰",
    targetKeywords: [
      "cowagent 리뷰",
      "cowagent ollama",
      "cowagent 데스크톱",
      "cowagent 샌드박스",
      "chatgpt-on-wechat",
      "셀프호스팅 AI 에이전트 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CowAgent(2026년 12월 16일 출시된 2.3.1 버전)는 명령 실행, 파일 편집, 앱 조작을 대신하는 무료 오픈소스 에이전트입니다.** **보안 정책에 따르면 권한 모드는 인자를 검사할 뿐 운영체제 샌드박스가 아니며, 실제 샌드박스는 기본으로 꺼져 있습니다.**",
    quickAnswerTop: {
      "ko": {
        "question": "CowAgent에서 로컬 모델을 쓸 수 있습니까?",
        "answer": "사용자 지정 제공자로 쓸 수 있습니다. 문서에는 Ollama, vLLM, LocalAI의 기본 주소가 나와 있습니다. 설정 템플릿은 클라우드 모델로 시작하므로 로컬 모델은 직접 설정해야 합니다.",
        "bullets": [
          "macOS와 Windows용 데스크톱 설치 파일이 있습니다.",
          "iOS와 Android 모바일 앱은 공개 베타입니다.",
          "Linux와 서버는 한 줄 스크립트나 Docker를 씁니다.",
          "CowAgent Cloud는 별도의 유료 호스팅 서비스입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "CowAgent 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "CowAgent는 무엇입니까?",
        "anchor": "what-is-cowagent"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "기기 밖으로 나가는 것",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CowAgent는 장기 기억을 갖춘 오픈소스 AI 에이전트로, 내 기기에서 실행하고 웹 콘솔이나 메신저로 사용합니다."
          },
          {
            "type": "plain-terms",
            "text": "작업을 맡기면 단계를 계획해 컴퓨터의 도구를 사용하고, 사용자와 작업에 관한 메모를 로컬 파일에 남깁니다."
          }
        ],
        "items": [
          "유지 관리: 확인한 최신 커밋 날짜가 2026년 12월 25일이어서 방치 경고 대상이 아닙니다.",
          "라이선스: MIT.",
          "이름: 예전 안내 글은 chatgpt-on-wechat이라고 부릅니다.",
          "지원 채널에는 Telegram, Slack, Discord, WeChat, Feishu, DingTalk, QQ가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 CowAgent를 설치하거나 시험하지 않았습니다. 동작에 관한 설명은 프로젝트 문서와 소스 파일에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CowAgent 설치 전 확인",
        "content": "**에이전트가 컴퓨터에서 무엇을 바꿀 수 있게 할지 정하고, 설정이 그에 맞는지 확인하십시오.**",
        "items": [
          "처음에 잘 보이지 않는 점: [보안 정책](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)에 따르면 샌드박스 없는 workspace-write 모드에서는 셸에서 실행한 프로그램이 다른 곳에 쓸 수 있습니다. agent_security.sandbox를 켜십시오. [아키텍처 안내](https://docs.cowagent.ai/intro/architecture)에 따르면 macOS와 Linux에서 작동하고 셸 명령만 다루며 Windows에서는 사용할 수 없습니다.",
          "초기값은 설치 방식마다 다릅니다. 데스크톱·모바일 클라이언트, 설치 스크립트, compose 파일은 workspace-write로 시작합니다. [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py)에 따르면 이 키가 없는 설정은 full-access로 동작합니다.",
          "웹 콘솔: [웹 채널 안내](https://docs.cowagent.ai/channels/web)에 따르면 비밀번호가 없으면 이 컴퓨터에서만 접속되고, 설정하면 네트워크에 열립니다.",
          "과거 보안 문제: [2025년 권고문](https://github.com/zhayujie/CowAgent/security/advisories/GHSA-qwjc-xv6c-mqfx)은 도구 플러그인을 통한 무단 코드 실행을 알렸으며 1.7.0 버전에서 수정되었습니다.",
          "대안: [nanobot](/ko/power-local-llm/nanobot-review), [ZeroClaw](/ko/power-local-llm/zeroclaw-review), [QwenPaw](/ko/power-local-llm/qwenpaw-review)이며, 아래 표에 각각 어울리는 상황이 있습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-cowagent",
        "title": "CowAgent는 무엇입니까?",
        "content": [
          "**CowAgent는 작업을 계획하고 도구와 스킬을 호출해 웹 콘솔, 데스크톱·모바일 앱, 메신저 채널로 답하는 에이전트 프로그램입니다.** 역할과 기억이 따로인 여러 에이전트를 둘 수 있습니다.",
          "기억과 지식은 버전 기록이 있는 로컬 파일이며, [동기화 안내](https://docs.cowagent.ai/memory/sync)는 주 기기나 비공개 Git 저장소를 통한 기기 간 공유를 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**데스크톱에서는 설치 파일을 받고, 서버에서는 스크립트나 Docker를 사용합니다.**"
        ],
        "columns": [
          "방식",
          "위치"
        ],
        "rows": [
          {
            "방식": "데스크톱 앱",
            "위치": "macOS, Windows: [cowagent.ai/download/](https://cowagent.ai/download/)"
          },
          {
            "방식": "모바일 앱",
            "위치": "공개 베타, iOS·Android: [cowagent.ai/download/](https://cowagent.ai/download/#mobile)"
          },
          {
            "방식": "서버 또는 소스",
            "위치": "[run.sh / run.ps1 / Docker](https://docs.cowagent.ai/guide/quick-start)"
          },
          {
            "방식": "호스팅",
            "위치": "[CowAgent Cloud](https://cowagent.ai/en/cloud/)"
          },
          {
            "방식": "웹사이트",
            "위치": "[cowagent.ai](https://cowagent.ai)"
          },
          {
            "방식": "개인정보 처리",
            "위치": "직접 운영하는 앱의 정책은 찾지 못했으며 클라우드 서비스에는 별도 정책이 있습니다."
          },
          {
            "방식": "소스 코드",
            "위치": "[github.com/zhayujie/CowAgent](https://github.com/zhayujie/CowAgent)"
          }
        ],
        "note": "공식 사이트는 iOS는 TestFlight, Android는 APK로 안내합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 항목은 프로젝트의 설명이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**작업과 승인.** 작업은 백그라운드나 일정에 따라 실행되며 승인 지점을 직접 정할 수 있습니다.",
          "**컴퓨터 조작.** macOS와 Windows에서 앱 창을 읽고 클릭·입력합니다. [도구 안내](https://docs.cowagent.ai/tools/computer)에 따르면 요청하지 않은 되돌리기 어려운 작업은 먼저 묻습니다.",
          "**기억.** 대화 맥락, 일일 기록, 장기 기억과 Markdown 지식 베이스가 있습니다.",
          "**도구와 음성.** 파일·터미널·브라우저 도구, MCP 지원, 설치형 스킬, 선택한 제공자를 통한 음성 인식과 출력을 지원합니다.",
          "**모델.** 여러 클라우드 제공자와 [사용자 지정 제공자](https://docs.cowagent.ai/models/custom)를 통한 OpenAI 호환 주소를 지원합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "기기 밖으로 나가는 것",
        "content": [
          "**파일과 기억은 로컬에 저장되지만 프롬프트는 설정한 모델 제공자에게 전달됩니다.** 같은 컴퓨터의 Ollama를 쓰면 모델 처리는 그 안에 남고, 메신저 채널로 보낸 메시지는 해당 플랫폼을 거칩니다.",
          "CowAgent Cloud는 다릅니다. 인스턴스와 데이터가 운영사 서버에서 동작하며, [클라우드 개인정보처리방침](https://cloud.cowagent.ai/privacy)은 Minimal Future Tech Limited와 홍콩 법을 명시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "더 어울리는 경우"
        ],
        "rows": [
          {
            "앱": "[nanobot](/ko/power-local-llm/nanobot-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "더 어울리는 경우": "MCP를 지원하는 작은 에이전트가 필요할 때"
          },
          {
            "앱": "[ZeroClaw](/ko/power-local-llm/zeroclaw-review)",
            "플랫폼": "Windows, macOS, Linux, Raspberry Pi",
            "라이선스": "MIT 또는 Apache-2.0",
            "더 어울리는 경우": "Rust 기반 샌드박스와 승인이 필요할 때"
          },
          {
            "앱": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "Apache-2.0",
            "더 어울리는 경우": "내장 로컬 실행 환경이 필요할 때"
          }
        ],
        "note": "PromptQuorum 디렉터리 항목을 바탕으로 했으며 CowAgent와의 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "컴퓨터 없이 휴대전화만으로 실행됩니까?",
            "a": "됩니다. 모바일 안내에 따르면 휴대전화에서 직접 실행되지만 명령줄과 브라우저는 없습니다."
          },
          {
            "q": "기기 동기화가 API 키도 복사합니까?",
            "a": "아닙니다. 대화, 작업, 모델 설정, 인증 정보는 동기화하지 않는다고 안내합니다."
          },
          {
            "q": "설치 스크립트에는 어떤 Python 버전이 필요합니까?",
            "a": "빠른 시작 문서에는 Python 3.7~3.13으로 나와 있으며, 데스크톱 클라이언트는 별도 설치가 필요 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "CowAgent는 컴퓨터, 휴대전화, 메신저에서 하나의 에이전트를 쓰면서 제한을 신중히 설정할 사용자에게 맞습니다. 가장 큰 주의점은 권한 모드만으로는 확실한 경계가 되지 않는다는 점이며, 선택형 샌드박스를 쓸 수 없는 Windows에서는 특히 그렇습니다. README의 권고대로 신뢰할 수 있는 환경에서 쓰거나 컨테이너나 별도 장비에서 실행하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[CowAgent 공식 사이트](https://cowagent.ai) — 2026년 12월 25일 확인.",
          "[README](https://github.com/zhayujie/CowAgent/blob/master/README.md)와 [2.3.1 버전](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1).",
          "[보안 정책](https://github.com/zhayujie/CowAgent/blob/master/SECURITY.md)과 [config.py](https://github.com/zhayujie/CowAgent/blob/master/config.py).",
          "[문서](https://docs.cowagent.ai/intro/index) — 모델, 컴퓨터 조작, 모바일 앱, 동기화, 아키텍처."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[nanobot 리뷰](/ko/power-local-llm/nanobot-review) — 작은 셀프호스팅 에이전트.",
          "[ZeroClaw 리뷰](/ko/power-local-llm/zeroclaw-review) — 샌드박스와 승인을 갖춘 에이전트 런타임.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — CowAgent가 연결할 수 있는 로컬 모델 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
  },
}
