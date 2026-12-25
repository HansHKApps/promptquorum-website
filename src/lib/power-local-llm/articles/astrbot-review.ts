// AstrBot Review: usage metrics are on by default
// Slug: astrbot-review
// Companion to: langbot-review, qwenpaw-review, nanobot-review
// Sources (all read 2026-12-25, no hands-on testing): astrbot.app, the AstrBotDevs/AstrBot README, EULA.md, docs/en pages, default.py,
// metrics.py, release v4.30.5, AstrBot-desktop README and release assets, GitHub Advisory Database. Website ownership: the repository
// homepage field, the README and FIRST_NOTICE name astrbot.app as the official website. No privacy policy or imprint page found.
// The app is free and no prices are listed, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://astrbot.app",
    nugget: {"angle": "usage metrics are on by default", "fact": "AstrBot's default config leaves usage metrics on, and metrics.py adds the computer's host name and a persistent installation ID to each upload.", "sourceUrl": "https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Local AI Agents & Tool Use",
    title: "AstrBot Review: Usage Metrics Are On by Default",
    seoTitle: "AstrBot: Usage Metrics Are On Until You Turn Them Off",
    intro: "AstrBot is an open-source platform from the AstrBot Team that connects AI models and agents to chat apps. This review reflects the project's website, documentation, licence notice and source code, plus release 4.30.5, as checked on 25 December 2026.",
    metaDescription: "AstrBot's code sends usage metrics with your computer's host name by default. How to turn that off, what local models need and which bot fits instead.",
    twitterDescription: "AstrBot's code sends usage metrics with your computer's host name by default. How to turn that off, what local models need and which bot fits instead.",
    audience: "People who want an AI bot inside their own chat apps and need to know what AstrBot sends, what it opens on the network and how it runs with a local model.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AstrBot review",
    targetKeywords: [
      "astrbot review",
      "astrbot ollama",
      "astrbot desktop",
      "astrbot docker",
      "astrbot metrics disable",
      "self-hosted chat bot local llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot (version 4.30.5, released 16 December 2026) is a free agent chatbot platform for QQ, Telegram, Slack, Discord, WeChat and other chat apps.** **Its code uploads usage metrics, including your computer's host name and an installation ID, unless you turn that off.**",
    quickAnswerTop: {
      "en": {
        "question": "Can AstrBot run with a local model?",
        "answer": "Yes. The README lists Ollama and LM Studio as self-hosted model services, and the Ollama template points to the Ollama server on your own computer. No model ships with AstrBot, and the chat platform you connect still carries your messages.",
        "bullets": [
          "Desktop installers exist for Windows, macOS and Linux.",
          "Server installs use a one-line script or Docker.",
          "The licence notice says the team offers no paid services.",
          "A knowledge base also needs an embedding model."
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
        "label": "Before You Install AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is AstrBot?",
        "anchor": "what-is-astrbot"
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
        "label": "Where Your Data Goes",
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
            "text": "AstrBot is a self-hosted bot platform that puts an AI model or agent behind the chat apps you already use."
          },
          {
            "type": "plain-terms",
            "text": "You run it on your own computer or server, pick a model, connect a chat account, and people can talk to the bot there."
          }
        ],
        "items": [
          "Maintenance: the last commit read is dated 25 December 2026, so no stale-project warning applies.",
          "Licence: AGPL-3.0, with a separate end-user notice in the repository.",
          "The agent's shell and file access is set to \"none\" in the default configuration.",
          "Source installs need Python 3.12 or newer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or tested AstrBot. Statements about behaviour come from the project's documentation and source code."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AstrBot",
        "content": "**Change two defaults, metrics and dashboard exposure, before you connect a real chat account.**",
        "items": [
          "Not said up front: the [metrics source file](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) adds host name, installation ID, operating system and versions to each upload. To stop it, switch on disable_metrics in the dashboard settings or set ASTRBOT_DISABLE_METRICS=1. The [licence notice](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md) says no conversation content or personally identifying information is collected; a host name can contain a person's name.",
          "Network: the [default configuration](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) binds the web dashboard to 0.0.0.0 on port 6185, which means all network interfaces. Change the generated first password and keep the port off the public internet.",
          "Past security issues: the GitHub Advisory Database lists several, among them a [critical remote code execution flaw](https://github.com/advisories/GHSA-4m32-cjv7-f425) fixed in 3.5.18. Run the current release.",
          "Plugins: the licence notice says the team does not audit third-party plugins, and every plugin in the marketplace counts as third-party.",
          "Alternatives: [LangBot](/power-local-llm/langbot-review), [QwenPaw](/power-local-llm/qwenpaw-review) or [nanobot](/power-local-llm/nanobot-review); the table below says when each fits."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "What Is AstrBot?",
        "content": [
          "**AstrBot is a Python application with a web dashboard that receives messages from chat platforms and answers them with a model or agent you configure.** It can be used for a personal companion, customer service or a team knowledge base, according to the README.",
          "The project is published by the AstrBot Team under the [AstrBotDevs account](https://github.com/AstrBotDevs/AstrBot). Neither the website nor the licence notice names a company or a country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Pick the desktop app for one personal computer, or a script or Docker install for a server.**"
        ],
        "columns": [
          "Option",
          "Where"
        ],
        "rows": [
          {
            "Option": "Desktop app",
            "Where": "Windows, macOS, Linux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "Option": "Script install",
            "Where": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "Option": "Docker",
            "Where": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "Option": "Website",
            "Where": "[astrbot.app](https://astrbot.app)"
          },
          {
            "Option": "Privacy policy",
            "Where": "No separate page found; section 8 of the [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "Option": "Source code",
            "Where": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "The [desktop documentation](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) says the desktop app is not recommended for long-term server operation."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below come from the project and have not been tested here.**"
        ],
        "items": [
          "**Chat platforms.** The README lists official adapters for QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE and more; WhatsApp is marked as coming soon.",
          "**Models.** OpenAI-compatible services, Anthropic, Google Gemini and others, plus Ollama and LM Studio. The [Ollama guide](https://docs.astrbot.app/en/providers/provider-ollama.html) covers the setup.",
          "**Knowledge base.** Uploaded documents are split and indexed for retrieval; the [guide](https://docs.astrbot.app/en/use/knowledge-base.html) requires an embedding model and treats reranking as optional.",
          "**Agent sandbox.** When enabled, the agent runs code in a local environment, restricted with Seatbelt on macOS or bubblewrap on Linux where available, or in a [third-party sandbox](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**Voice and plugins.** Speech-to-text and text-to-speech services can be added, and the README advertises more than 3,000 plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Data Goes",
        "content": [
          "**With Ollama or LM Studio the model runs on your own hardware, but the chat platform still sees every message sent through it.** A cloud model also receives the prompts, and a remote embedding service receives document text and search queries.",
          "If you switch the agent to the local machine runtime, its tools act in the environment that runs AstrBot. In a Docker install that is the container, not the host."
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
            "App": "[LangBot](/power-local-llm/langbot-review)",
            "Platforms": "Linux, macOS, Windows, Docker",
            "Licence": "Apache-2.0",
            "When it fits better": "You want a visual workflow canvas, marked beta"
          },
          {
            "App": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Platforms": "Windows, macOS, Linux",
            "Licence": "Apache-2.0",
            "When it fits better": "You want a built-in local model runtime"
          },
          {
            "App": "[nanobot](/power-local-llm/nanobot-review)",
            "Platforms": "Windows, macOS, Linux",
            "Licence": "MIT",
            "When it fits better": "You want a smaller personal agent"
          }
        ],
        "note": "Based on the PromptQuorum directory entries for each app; none was tested against AstrBot."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What if I forget the AstrBot dashboard password?",
            "a": "The documentation resets it with the command `astrbot password`; in Docker, run it inside the container and restart."
          },
          {
            "q": "Does AstrBot work with WhatsApp?",
            "a": "Not yet as an official adapter: the README lists WhatsApp as coming soon."
          },
          {
            "q": "Can AstrBot use Dify or Coze?",
            "a": "Yes, the README lists Dify, Coze and Alibaba Cloud Bailian applications as platforms AstrBot can connect to."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AstrBot suits people who want one self-hosted bot across many chat apps and are willing to check its settings. The reasons to hesitate are concrete: metrics that include the host name are on by default, the dashboard listens on all interfaces and the project has published security flaws before. For a single desktop assistant with no chat platform, another app is likely the simpler choice."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AstrBot website](https://astrbot.app) — official site, checked 25 December 2026.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md) and [release 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[End-user notice](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [metrics source](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) and [default configuration](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[Documentation](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — desktop app, providers, knowledge base and sandbox."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LangBot Review](/power-local-llm/langbot-review) — another platform that puts models into chat apps.",
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a personal assistant with a local runtime.",
          "[Ollama Review](/power-local-llm/ollama-review) — the local model server used above.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "AstrBot Review: Usage Metrics Are On by Default",
      "description": "AstrBot's code sends usage metrics with your computer's host name by default. How to turn that off, what local models need and which bot fits instead.",
      "url": "https://www.promptquorum.com/power-local-llm/astrbot-review",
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
          "name": "AstrBot",
          "operatingSystem": "Windows, macOS, Linux",
          "softwareVersion": "4.30.5",
          "url": "https://astrbot.app"
        },
        {
          "@type": "Thing",
          "name": "Chat-app agent bot"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/astrbot-review"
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
          "name": "AstrBot Review",
          "item": "https://www.promptquorum.com/power-local-llm/astrbot-review"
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
    title: "AstrBot Rezension: Nutzungsmetriken sind ab Werk aktiv",
    seoTitle: "AstrBot: Nutzungsmetriken laufen, bis Sie sie abschalten",
    intro: "AstrBot ist eine Open-Source-Plattform des AstrBot Team, die KI-Modelle und Agenten mit Chat-Apps verbindet. Diese Rezension stützt sich auf Website, Dokumentation, Lizenzhinweis und Quellcode des Projekts sowie Version 4.30.5, geprüft am 25. Dezember 2026.",
    metaDescription: "Der Code von AstrBot sendet ab Werk Nutzungsmetriken samt Rechnernamen. So schalten Sie das ab, das brauchen lokale Modelle, und diese Bots passen sonst.",
    twitterDescription: "Der Code von AstrBot sendet ab Werk Nutzungsmetriken samt Rechnernamen. So schalten Sie das ab, das brauchen lokale Modelle, und diese Bots passen sonst.",
    audience: "Für alle, die einen KI-Bot in ihren Chat-Apps betreiben möchten und wissen wollen, was AstrBot sendet, was es im Netzwerk öffnet und wie es mit lokaler KI läuft.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AstrBot Rezension",
    targetKeywords: [
      "astrbot rezension",
      "astrbot ollama",
      "astrbot desktop app",
      "astrbot docker",
      "astrbot metriken deaktivieren",
      "selbst gehosteter chatbot lokale ki"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot (Version 4.30.5 vom 16. Dezember 2026) ist eine kostenlose Agenten-Chatbot-Plattform für QQ, Telegram, Slack, Discord, WeChat und weitere Chat-Apps.** **Der Code lädt Nutzungsmetriken hoch, darunter den Rechnernamen und eine Installations-ID, solange Sie das nicht abschalten.**",
    quickAnswerTop: {
      "de": {
        "question": "Läuft AstrBot mit einem lokalen Modell?",
        "answer": "Ja. Die README nennt Ollama und LM Studio als selbst gehostete Modelldienste, und die Ollama-Vorlage zeigt auf den Ollama-Server auf Ihrem Rechner. AstrBot liefert kein Modell mit, und die verbundene Chat-Plattform überträgt Ihre Nachrichten weiterhin.",
        "bullets": [
          "Desktop-Installer gibt es für Windows, macOS und Linux.",
          "Für Server gibt es ein Ein-Zeilen-Skript oder Docker.",
          "Laut Lizenzhinweis bietet das Team keine kostenpflichtigen Dienste an.",
          "Eine Wissensdatenbank braucht zusätzlich ein Embedding-Modell."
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
        "label": "Vor der Installation von AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist AstrBot?",
        "anchor": "what-is-astrbot"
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
        "label": "Wohin Ihre Daten gehen",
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
            "text": "AstrBot ist eine selbst gehostete Bot-Plattform, die ein KI-Modell oder einen Agenten hinter Ihre gewohnten Chat-Apps setzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben sie auf dem eigenen Rechner oder Server, wählen ein Modell, verbinden ein Chat-Konto, und dort kann man mit dem Bot sprechen."
          }
        ],
        "items": [
          "Pflege: Der letzte gelesene Commit ist vom 25. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Lizenz: AGPL-3.0, dazu ein eigener Endnutzerhinweis im Repository.",
          "Shell- und Dateizugriff des Agenten steht in der Standardkonfiguration auf „none“.",
          "Die Installation aus dem Quellcode verlangt Python 3.12 oder neuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat AstrBot weder installiert noch getestet. Angaben zum Verhalten stammen aus Dokumentation und Quellcode des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von AstrBot",
        "content": "**Ändern Sie zwei Voreinstellungen, Metriken und Erreichbarkeit des Dashboards, bevor Sie ein echtes Chat-Konto verbinden.**",
        "items": [
          "Nicht vorneweg gesagt: Die [Metrik-Quelldatei](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) ergänzt jeden Upload um Rechnernamen, Installations-ID, Betriebssystem und Versionen. Beenden lässt sich das mit der Option disable_metrics in den Dashboard-Einstellungen oder mit ASTRBOT_DISABLE_METRICS=1. Laut [Lizenzhinweis](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md) werden weder Gesprächsinhalte noch personenidentifizierende Daten erhoben; ein Rechnername kann den Namen einer Person enthalten.",
          "Netzwerk: Die [Standardkonfiguration](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) bindet das Web-Dashboard an 0.0.0.0, Port 6185, also an alle Netzwerkschnittstellen. Ändern Sie das erzeugte erste Passwort und halten Sie den Port aus dem öffentlichen Internet heraus.",
          "Frühere Sicherheitslücken: Die GitHub Advisory Database führt mehrere auf, darunter eine [kritische Lücke zur Codeausführung aus der Ferne](https://github.com/advisories/GHSA-4m32-cjv7-f425), behoben in 3.5.18. Nutzen Sie die aktuelle Version.",
          "Plugins: Laut Lizenzhinweis prüft das Team keine Plugins von Dritten, und jedes Plugin aus dem Marktplatz gilt als Drittanbieter-Plugin.",
          "Alternativen: [LangBot](/de/power-local-llm/langbot-review), [QwenPaw](/de/power-local-llm/qwenpaw-review) oder [nanobot](/de/power-local-llm/nanobot-review); die Tabelle unten nennt, wann welche passt."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "Was ist AstrBot?",
        "content": [
          "**AstrBot ist eine Python-Anwendung mit Web-Dashboard, die Nachrichten aus Chat-Plattformen annimmt und sie mit einem von Ihnen eingestellten Modell oder Agenten beantwortet.** Laut README eignet sie sich als persönlicher Begleiter, für Kundenservice oder als Wissensdatenbank im Team.",
          "Veröffentlicht wird das Projekt vom AstrBot Team unter dem [Konto AstrBotDevs](https://github.com/AstrBotDevs/AstrBot). Weder Website noch Lizenzhinweis nennen ein Unternehmen oder ein Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Für einen einzelnen Rechner eignet sich die Desktop-App, für einen Server das Skript oder Docker.**"
        ],
        "columns": [
          "Variante",
          "Wo"
        ],
        "rows": [
          {
            "Variante": "Desktop-App",
            "Wo": "Windows, macOS, Linux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "Variante": "Skript",
            "Wo": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "Variante": "Docker",
            "Wo": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "Variante": "Website",
            "Wo": "[astrbot.app](https://astrbot.app)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "Wo": "Keine eigene Seite gefunden; Abschnitt 8 im [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "Variante": "Quellcode",
            "Wo": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "Laut [Desktop-Dokumentation](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) ist die Desktop-App nicht für den dauerhaften Serverbetrieb empfohlen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte stammen vom Projekt und wurden hier nicht getestet.**"
        ],
        "items": [
          "**Chat-Plattformen.** Die README nennt offizielle Adapter für QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE und weitere; WhatsApp ist als demnächst verfügbar markiert.",
          "**Modelle.** OpenAI-kompatible Dienste, Anthropic, Google Gemini und andere, dazu Ollama und LM Studio. Die [Ollama-Anleitung](https://docs.astrbot.app/en/providers/provider-ollama.html) beschreibt die Einrichtung.",
          "**Wissensdatenbank.** Hochgeladene Dokumente werden zerlegt und für die Suche indexiert; die [Anleitung](https://docs.astrbot.app/en/use/knowledge-base.html) verlangt ein Embedding-Modell, Reranking ist optional.",
          "**Agenten-Sandbox.** Wenn aktiviert, führt der Agent Code lokal aus, unter macOS mit Seatbelt und unter Linux mit bubblewrap eingeschränkt, sofern verfügbar, oder in einer [Sandbox eines Drittanbieters](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**Sprache und Plugins.** Dienste für Spracherkennung und Sprachausgabe lassen sich einbinden, und die README wirbt mit mehr als 3.000 Plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Wohin Ihre Daten gehen",
        "content": [
          "**Mit Ollama oder LM Studio läuft das Modell auf Ihrer Hardware, die Chat-Plattform sieht aber weiterhin jede darüber gesendete Nachricht.** Ein Cloud-Modell erhält zusätzlich die Prompts, ein entfernter Embedding-Dienst Dokumenttext und Suchanfragen.",
          "Stellen Sie den Agenten auf die lokale Laufzeit, arbeiten seine Werkzeuge in der Umgebung, in der AstrBot läuft. Bei Docker ist das der Container, nicht der Host."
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
            "App": "[LangBot](/de/power-local-llm/langbot-review)",
            "Plattformen": "Linux, macOS, Windows, Docker",
            "Lizenz": "Apache-2.0",
            "Passt besser, wenn": "Sie eine visuelle Workflow-Fläche (Beta) wollen"
          },
          {
            "App": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "Apache-2.0",
            "Passt besser, wenn": "Sie eine eingebaute lokale Laufzeit wollen"
          },
          {
            "App": "[nanobot](/de/power-local-llm/nanobot-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie einen kleineren persönlichen Agenten wollen"
          }
        ],
        "note": "Grundlage sind die Einträge im PromptQuorum-Verzeichnis; keine App wurde gegen AstrBot getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was tun, wenn ich das Dashboard-Passwort vergessen habe?",
            "a": "Die Dokumentation setzt es mit dem Befehl `astrbot password` zurück; bei Docker im Container ausführen und neu starten."
          },
          {
            "q": "Funktioniert AstrBot mit WhatsApp?",
            "a": "Noch nicht über einen offiziellen Adapter: Die README führt WhatsApp als demnächst verfügbar."
          },
          {
            "q": "Kann AstrBot Dify oder Coze nutzen?",
            "a": "Ja, die README nennt Dify, Coze und Anwendungen von Alibaba Cloud Bailian als anbindbare Plattformen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AstrBot passt zu Menschen, die einen selbst gehosteten Bot für viele Chat-Apps wollen und bereit sind, die Einstellungen zu prüfen. Die Vorbehalte sind konkret: Metriken mit Rechnernamen sind ab Werk aktiv, das Dashboard lauscht auf allen Schnittstellen, und für das Projekt wurden bereits Sicherheitslücken veröffentlicht. Wer nur einen Desktop-Assistenten ohne Chat-Plattform sucht, fährt mit einer anderen App vermutlich einfacher."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[AstrBot-Website](https://astrbot.app) — offizielle Seite, geprüft am 25. Dezember 2026.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md) und [Version 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[Endnutzerhinweis](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [Metrik-Quelltext](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) und [Standardkonfiguration](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[Dokumentation](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — Desktop-App, Anbieter, Wissensdatenbank und Sandbox."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LangBot im Überblick](/de/power-local-llm/langbot-review) — eine weitere Plattform, die Modelle in Chat-Apps bringt.",
          "[QwenPaw im Überblick](/de/power-local-llm/qwenpaw-review) — ein persönlicher Assistent mit lokaler Laufzeit.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — der oben genutzte lokale Modellserver.",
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
    title: "AstrBot : les statistiques d’usage sont actives par défaut",
    seoTitle: "AstrBot : des métriques envoyées tant qu’on ne coupe pas",
    intro: "AstrBot est une plateforme open source de l’AstrBot Team qui relie des modèles et des agents d’IA à des messageries. Cet avis s’appuie sur le site, la documentation, la notice de licence et le code source du projet, ainsi que sur la version 4.30.5, consultés le 25 décembre 2026.",
    metaDescription: "Par défaut, AstrBot envoie des métriques avec le nom de votre ordinateur. Comment le désactiver, ce qu’exige un modèle local et quel bot choisir sinon.",
    twitterDescription: "Par défaut, AstrBot envoie des métriques avec le nom de votre ordinateur. Comment le désactiver, ce qu’exige un modèle local et quel bot choisir sinon.",
    audience: "Pour ceux qui veulent un bot d’IA dans leurs messageries et doivent savoir ce qu’AstrBot envoie, ce qu’il ouvre sur le réseau et comment il fonctionne avec une IA locale.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis AstrBot",
    targetKeywords: [
      "avis astrbot",
      "astrbot ollama",
      "astrbot application bureau",
      "astrbot docker",
      "astrbot désactiver métriques",
      "chatbot auto-hébergé ia locale"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot (version 4.30.5 du 16 décembre 2026) est une plateforme gratuite de chatbot agent pour QQ, Telegram, Slack, Discord, WeChat et d’autres messageries.** **Son code envoie des métriques d’usage, dont le nom de l’ordinateur et un identifiant d’installation, tant que vous ne le désactivez pas.**",
    quickAnswerTop: {
      "fr": {
        "question": "AstrBot fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. Le README cite Ollama et LM Studio comme services de modèles auto-hébergés, et le gabarit Ollama vise le serveur Ollama de votre machine. AstrBot ne fournit aucun modèle, et la messagerie connectée transporte toujours vos messages.",
        "bullets": [
          "Des installateurs de bureau existent pour Windows, macOS et Linux.",
          "Sur serveur : un script d’une ligne ou Docker.",
          "La notice de licence indique que l’équipe ne propose aucun service payant.",
          "Une base de connaissances exige aussi un modèle d’embedding."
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
        "label": "Avant d’installer AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’AstrBot ?",
        "anchor": "what-is-astrbot"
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
        "label": "Où vont vos données",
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
            "text": "AstrBot est une plateforme de bot auto-hébergée qui place un modèle ou un agent d’IA derrière vos messageries habituelles."
          },
          {
            "type": "plain-terms",
            "text": "Vous la lancez sur votre ordinateur ou serveur, choisissez un modèle, reliez un compte de messagerie, et l’on peut y parler au bot."
          }
        ],
        "items": [
          "Maintenance : le dernier commit lu date du 25 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Licence : AGPL-3.0, avec une notice utilisateur distincte dans le dépôt.",
          "L’accès de l’agent au shell et aux fichiers est réglé sur « none » par défaut.",
          "L’installation depuis les sources demande Python 3.12 ou plus récent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni testé AstrBot. Les descriptions de comportement viennent de la documentation et du code du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AstrBot",
        "content": "**Modifiez deux réglages par défaut, les métriques et l’exposition du tableau de bord, avant de relier un vrai compte.**",
        "items": [
          "Pas annoncé d’emblée : le [fichier source des métriques](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) ajoute à chaque envoi le nom d’hôte, un identifiant d’installation, le système et les versions. Pour arrêter ces envois, activez disable_metrics dans les réglages du tableau de bord ou définissez ASTRBOT_DISABLE_METRICS=1. Selon la [notice de licence](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), ni contenu de conversation ni donnée identifiante n’est collecté ; un nom d’hôte peut contenir le nom d’une personne.",
          "Réseau : la [configuration par défaut](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) lie le tableau de bord web à 0.0.0.0, port 6185, donc à toutes les interfaces. Changez le premier mot de passe généré et n’exposez pas ce port à Internet.",
          "Failles passées : la GitHub Advisory Database en recense plusieurs, dont une [faille critique d’exécution de code à distance](https://github.com/advisories/GHSA-4m32-cjv7-f425) corrigée en 3.5.18. Utilisez la version actuelle.",
          "Extensions : selon la notice, l’équipe n’audite pas les extensions tierces, et toutes celles de la place de marché sont considérées comme tierces.",
          "Alternatives : [LangBot](/fr/power-local-llm/langbot-review), [QwenPaw](/fr/power-local-llm/qwenpaw-review) ou [nanobot](/fr/power-local-llm/nanobot-review) ; le tableau ci-dessous indique quand choisir chacune."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "Qu’est-ce qu’AstrBot ?",
        "content": [
          "**AstrBot est une application Python dotée d’un tableau de bord web, qui reçoit les messages de messageries et y répond avec le modèle ou l’agent que vous configurez.** Selon le README, elle sert de compagnon personnel, de service client ou de base de connaissances d’équipe.",
          "Le projet est publié par l’AstrBot Team sous le [compte AstrBotDevs](https://github.com/AstrBotDevs/AstrBot). Ni le site ni la notice de licence ne nomment d’entreprise ou de pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Choisissez l’application de bureau pour un ordinateur personnel, le script ou Docker pour un serveur.**"
        ],
        "columns": [
          "Option",
          "Où"
        ],
        "rows": [
          {
            "Option": "Application de bureau",
            "Où": "Windows, macOS, Linux : [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "Option": "Script",
            "Où": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "Option": "Docker",
            "Où": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "Option": "Site web",
            "Où": "[astrbot.app](https://astrbot.app)"
          },
          {
            "Option": "Confidentialité",
            "Où": "Aucune page dédiée trouvée ; section 8 de la notice [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "Option": "Code source",
            "Où": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "La [documentation de l’application de bureau](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) la déconseille pour un serveur en fonctionnement continu."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments suivants viennent du projet et n’ont pas été testés ici.**"
        ],
        "items": [
          "**Messageries.** Le README liste des adaptateurs officiels pour QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE et d’autres ; WhatsApp est annoncé comme à venir.",
          "**Modèles.** Services compatibles OpenAI, Anthropic, Google Gemini et autres, plus Ollama et LM Studio. Le [guide Ollama](https://docs.astrbot.app/en/providers/provider-ollama.html) décrit la configuration.",
          "**Base de connaissances.** Les documents envoyés sont découpés et indexés ; le [guide](https://docs.astrbot.app/en/use/knowledge-base.html) exige un modèle d’embedding, le reranking restant facultatif.",
          "**Bac à sable de l’agent.** Une fois activé, l’agent exécute du code en local, restreint par Seatbelt sous macOS ou bubblewrap sous Linux quand c’est possible, ou dans un [bac à sable tiers](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**Voix et extensions.** On peut ajouter des services de reconnaissance et de synthèse vocale, et le README annonce plus de 3 000 extensions."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Où vont vos données",
        "content": [
          "**Avec Ollama ou LM Studio, le modèle tourne sur votre matériel, mais la messagerie voit toujours chaque message qui passe par elle.** Un modèle cloud reçoit aussi les prompts, et un service d’embedding distant le texte des documents et les requêtes.",
          "Si vous passez l’agent en exécution locale, ses outils agissent dans l’environnement où tourne AstrBot. Avec Docker, il s’agit du conteneur, pas de la machine hôte."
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
            "Application": "[LangBot](/fr/power-local-llm/langbot-review)",
            "Plateformes": "Linux, macOS, Windows, Docker",
            "Licence": "Apache-2.0",
            "Préférable si": "Vous voulez un éditeur de flux visuel (bêta)"
          },
          {
            "Application": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "Apache-2.0",
            "Préférable si": "Vous voulez un moteur local intégré"
          },
          {
            "Application": "[nanobot](/fr/power-local-llm/nanobot-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "MIT",
            "Préférable si": "Vous voulez un agent personnel plus petit"
          }
        ],
        "note": "D’après les fiches de l’annuaire PromptQuorum ; aucune n’a été testée face à AstrBot."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Que faire si j’oublie le mot de passe du tableau de bord ?",
            "a": "La documentation le réinitialise avec la commande `astrbot password` ; avec Docker, lancez-la dans le conteneur puis redémarrez."
          },
          {
            "q": "AstrBot fonctionne-t-il avec WhatsApp ?",
            "a": "Pas encore avec un adaptateur officiel : le README indique que WhatsApp arrivera plus tard."
          },
          {
            "q": "AstrBot peut-il utiliser Dify ou Coze ?",
            "a": "Oui, le README cite Dify, Coze et les applications Alibaba Cloud Bailian parmi les plateformes connectables."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AstrBot convient à qui veut un seul bot auto-hébergé sur de nombreuses messageries et accepte de vérifier ses réglages. Les réserves sont concrètes : les métriques avec nom d’hôte sont actives par défaut, le tableau de bord écoute sur toutes les interfaces et des failles de sécurité ont déjà été publiées. Pour un simple assistant de bureau sans messagerie, une autre application sera sans doute plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’AstrBot](https://astrbot.app) — site officiel, consulté le 25 décembre 2026.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README_fr.md) et [version 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[Notice utilisateur](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [code des métriques](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) et [configuration par défaut](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[Documentation](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — application de bureau, fournisseurs, base de connaissances et bac à sable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur LangBot](/fr/power-local-llm/langbot-review) — une autre plateforme reliant des modèles aux messageries.",
          "[Avis sur QwenPaw](/fr/power-local-llm/qwenpaw-review) — un assistant personnel avec moteur local.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — le serveur de modèles local cité plus haut.",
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
    title: "AstrBot: las métricas de uso vienen activadas",
    seoTitle: "AstrBot: envía métricas de uso hasta que las desactivas",
    intro: "AstrBot es una plataforma de código abierto del AstrBot Team que conecta modelos y agentes de IA con apps de mensajería. Esta reseña se basa en la web, la documentación, el aviso de licencia y el código del proyecto, además de la versión 4.30.5, revisados el 25 de diciembre de 2026.",
    metaDescription: "AstrBot envía por defecto métricas de uso con el nombre de tu equipo. Cómo desactivarlo, qué pide un modelo local y qué bot elegir si no te convence.",
    twitterDescription: "AstrBot envía por defecto métricas de uso con el nombre de tu equipo. Cómo desactivarlo, qué pide un modelo local y qué bot elegir si no te convence.",
    audience: "Para quien quiere un bot de IA en sus apps de mensajería y necesita saber qué envía AstrBot, qué abre en la red y cómo funciona con IA local.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de AstrBot",
    targetKeywords: [
      "astrbot reseña",
      "astrbot ollama",
      "astrbot app de escritorio",
      "astrbot docker",
      "astrbot desactivar métricas",
      "bot de chat autoalojado ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot (versión 4.30.5, publicada el 16 de diciembre de 2026) es una plataforma gratuita de chatbot con agentes para QQ, Telegram, Slack, Discord, WeChat y otras apps.** **Su código sube métricas de uso, incluidos el nombre del equipo y un ID de instalación, salvo que lo desactives.**",
    quickAnswerTop: {
      "es": {
        "question": "¿AstrBot funciona con un modelo local?",
        "answer": "Sí. El README cita Ollama y LM Studio como servicios de modelos autoalojados, y la plantilla de Ollama apunta al servidor Ollama de tu equipo. AstrBot no incluye ningún modelo, y la app de mensajería conectada sigue transportando tus mensajes.",
        "bullets": [
          "Hay instaladores de escritorio para Windows, macOS y Linux.",
          "En servidores: un script de una línea o Docker.",
          "El aviso de licencia dice que el equipo no ofrece servicios de pago.",
          "Una base de conocimiento necesita además un modelo de embeddings."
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
        "label": "Antes de instalar AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es AstrBot?",
        "anchor": "what-is-astrbot"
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
        "label": "Adónde van tus datos",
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
            "text": "AstrBot es una plataforma de bots autoalojada que pone un modelo o agente de IA detrás de las apps de chat que ya usas."
          },
          {
            "type": "plain-terms",
            "text": "La ejecutas en tu equipo o servidor, eliges un modelo, conectas una cuenta de chat y allí se puede hablar con el bot."
          }
        ],
        "items": [
          "Mantenimiento: el último commit leído es del 25 de diciembre de 2026, así que no se aplica aviso de proyecto abandonado.",
          "Licencia: AGPL-3.0, con un aviso de usuario aparte en el repositorio.",
          "El acceso del agente a la terminal y a los archivos está en «none» por defecto.",
          "Instalar desde el código exige Python 3.12 o posterior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni probado AstrBot. Lo que se dice sobre su funcionamiento procede de la documentación y el código del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AstrBot",
        "content": "**Cambia dos ajustes de fábrica, las métricas y la exposición del panel, antes de conectar una cuenta real.**",
        "items": [
          "Lo que no se dice de entrada: el [archivo de métricas](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) añade a cada envío el nombre del equipo, un ID de instalación, el sistema operativo y las versiones. Para detenerlo, activa disable_metrics en los ajustes del panel o define ASTRBOT_DISABLE_METRICS=1. Según el [aviso de licencia](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), no se recoge contenido de conversaciones ni datos identificativos; un nombre de equipo puede contener el nombre de una persona.",
          "Red: la [configuración por defecto](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) enlaza el panel web a 0.0.0.0, puerto 6185, es decir, a todas las interfaces. Cambia la primera contraseña generada y no expongas el puerto a internet.",
          "Fallos anteriores: la GitHub Advisory Database recoge varios, entre ellos una [vulnerabilidad crítica de ejecución remota de código](https://github.com/advisories/GHSA-4m32-cjv7-f425) corregida en la 3.5.18. Usa la versión actual.",
          "Plugins: el aviso indica que el equipo no audita plugins de terceros, y todos los del mercado cuentan como de terceros.",
          "Alternativas: [LangBot](/es/power-local-llm/langbot-review), [QwenPaw](/es/power-local-llm/qwenpaw-review) o [nanobot](/es/power-local-llm/nanobot-review); la tabla de abajo indica cuándo encaja cada una."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "¿Qué es AstrBot?",
        "content": [
          "**AstrBot es una aplicación en Python con panel web que recibe mensajes de plataformas de chat y los responde con el modelo o agente que configures.** Según el README, sirve como compañero personal, atención al cliente o base de conocimiento para un equipo.",
          "El proyecto lo publica el AstrBot Team en la [cuenta AstrBotDevs](https://github.com/AstrBotDevs/AstrBot). Ni la web ni el aviso de licencia nombran una empresa o un país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Elige la app de escritorio para un equipo personal, o el script o Docker para un servidor.**"
        ],
        "columns": [
          "Opción",
          "Dónde"
        ],
        "rows": [
          {
            "Opción": "App de escritorio",
            "Dónde": "Windows, macOS, Linux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "Opción": "Script",
            "Dónde": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "Opción": "Docker",
            "Dónde": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "Opción": "Sitio web",
            "Dónde": "[astrbot.app](https://astrbot.app)"
          },
          {
            "Opción": "Privacidad",
            "Dónde": "No se encontró página propia; sección 8 del aviso [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "Opción": "Código fuente",
            "Dónde": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "La [documentación de escritorio](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) no recomienda esa app para un servidor de funcionamiento continuo."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Los puntos siguientes proceden del proyecto y no se han probado aquí.**"
        ],
        "items": [
          "**Plataformas de chat.** El README lista adaptadores oficiales para QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE y otras; WhatsApp figura como próximamente.",
          "**Modelos.** Servicios compatibles con OpenAI, Anthropic, Google Gemini y otros, además de Ollama y LM Studio. La [guía de Ollama](https://docs.astrbot.app/en/providers/provider-ollama.html) explica la configuración.",
          "**Base de conocimiento.** Los documentos subidos se trocean e indexan; la [guía](https://docs.astrbot.app/en/use/knowledge-base.html) exige un modelo de embeddings y deja el reranking como opcional.",
          "**Sandbox del agente.** Si se activa, el agente ejecuta código en local, limitado con Seatbelt en macOS o bubblewrap en Linux cuando están disponibles, o en un [sandbox de terceros](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**Voz y plugins.** Se pueden añadir servicios de reconocimiento y síntesis de voz, y el README anuncia más de 3000 plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Adónde van tus datos",
        "content": [
          "**Con Ollama o LM Studio el modelo se ejecuta en tu hardware, pero la plataforma de chat sigue viendo cada mensaje que pasa por ella.** Un modelo en la nube recibe además los prompts, y un servicio de embeddings remoto, el texto de los documentos y las búsquedas.",
          "Si pones el agente en ejecución local, sus herramientas actúan en el entorno donde corre AstrBot. Con Docker es el contenedor, no el equipo anfitrión."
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
            "App": "[LangBot](/es/power-local-llm/langbot-review)",
            "Plataformas": "Linux, macOS, Windows, Docker",
            "Licencia": "Apache-2.0",
            "Encaja mejor si": "Quieres un lienzo visual de flujos (beta)"
          },
          {
            "App": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "Apache-2.0",
            "Encaja mejor si": "Quieres un motor local integrado"
          },
          {
            "App": "[nanobot](/es/power-local-llm/nanobot-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "MIT",
            "Encaja mejor si": "Quieres un agente personal más pequeño"
          }
        ],
        "note": "Según las fichas del directorio de PromptQuorum; ninguna se ha probado frente a AstrBot."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué hago si olvido la contraseña del panel?",
            "a": "La documentación la restablece con el comando `astrbot password`; con Docker, ejecútalo dentro del contenedor y reinicia."
          },
          {
            "q": "¿AstrBot funciona con WhatsApp?",
            "a": "Todavía no con un adaptador oficial: el README lo marca como próximamente."
          },
          {
            "q": "¿Puede AstrBot usar Dify o Coze?",
            "a": "Sí, el README cita Dify, Coze y las aplicaciones de Alibaba Cloud Bailian entre las plataformas que se pueden conectar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AstrBot encaja con quien quiere un solo bot autoalojado en muchas apps de chat y está dispuesto a revisar sus ajustes. Las reservas son concretas: las métricas con el nombre del equipo vienen activadas, el panel escucha en todas las interfaces y ya se han publicado fallos de seguridad. Para un asistente de escritorio sin mensajería, probablemente otra app sea más sencilla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de AstrBot](https://astrbot.app) — sitio oficial, consultado el 25 de diciembre de 2026.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README_es.md) y [versión 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[Aviso de usuario](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [código de métricas](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) y [configuración por defecto](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[Documentación](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — app de escritorio, proveedores, base de conocimiento y sandbox."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LangBot](/es/power-local-llm/langbot-review) — otra plataforma que lleva modelos a las apps de chat.",
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un asistente personal con motor local.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el servidor local de modelos citado arriba.",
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
    title: "AstrBot: as métricas de uso vêm ativadas",
    seoTitle: "AstrBot: métricas de uso enviadas até você desativar",
    intro: "AstrBot é uma plataforma de código aberto do AstrBot Team que conecta modelos e agentes de IA a apps de mensagens. Esta análise se baseia no site, na documentação, no aviso de licença e no código do projeto, além da versão 4.30.5, verificados em 25 de dezembro de 2026.",
    metaDescription: "Por padrão, o AstrBot envia métricas de uso com o nome do seu computador. Como desativar, o que um modelo local exige e qual bot escolher no lugar.",
    twitterDescription: "Por padrão, o AstrBot envia métricas de uso com o nome do seu computador. Como desativar, o que um modelo local exige e qual bot escolher no lugar.",
    audience: "Para quem quer um bot de IA nos próprios apps de mensagens e precisa saber o que o AstrBot envia, o que abre na rede e como funciona com IA local.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do AstrBot",
    targetKeywords: [
      "astrbot análise",
      "astrbot ollama",
      "astrbot app desktop",
      "astrbot docker",
      "astrbot desativar métricas",
      "chatbot auto-hospedado ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O AstrBot (versão 4.30.5, de 16 de dezembro de 2026) é uma plataforma gratuita de chatbot com agentes para QQ, Telegram, Slack, Discord, WeChat e outros apps.** **Seu código envia métricas de uso, incluindo o nome do computador e um ID de instalação, a menos que você desative.**",
    quickAnswerTop: {
      "pt": {
        "question": "O AstrBot funciona com um modelo local?",
        "answer": "Sim. O README lista Ollama e LM Studio como serviços de modelos auto-hospedados, e o modelo de configuração do Ollama aponta para o servidor Ollama do seu computador. O AstrBot não traz nenhum modelo, e o app de mensagens conectado continua transportando suas mensagens.",
        "bullets": [
          "Há instaladores para desktop em Windows, macOS e Linux.",
          "Em servidores: um script de uma linha ou Docker.",
          "O aviso de licença diz que a equipe não oferece serviços pagos.",
          "Uma base de conhecimento também exige um modelo de embeddings."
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
        "label": "Antes de instalar o AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o AstrBot?",
        "anchor": "what-is-astrbot"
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
        "label": "Para onde vão seus dados",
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
            "text": "O AstrBot é uma plataforma de bots auto-hospedada que coloca um modelo ou agente de IA por trás dos apps de conversa que você já usa."
          },
          {
            "type": "plain-terms",
            "text": "Você o roda no seu computador ou servidor, escolhe um modelo, conecta uma conta de mensagens e as pessoas conversam com o bot ali."
          }
        ],
        "items": [
          "Manutenção: o último commit lido é de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: AGPL-3.0, com um aviso ao usuário separado no repositório.",
          "O acesso do agente ao terminal e aos arquivos vem em \"none\" na configuração padrão.",
          "A instalação a partir do código exige Python 3.12 ou mais recente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou nem testou o AstrBot. As afirmações sobre o comportamento vêm da documentação e do código do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AstrBot",
        "content": "**Mude dois padrões, as métricas e a exposição do painel, antes de conectar uma conta de verdade.**",
        "items": [
          "O que não é dito de cara: o [arquivo de métricas](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) acrescenta a cada envio o nome do computador, um ID de instalação, o sistema operacional e as versões. Para interromper, ative disable_metrics nas configurações do painel ou defina ASTRBOT_DISABLE_METRICS=1. Segundo o [aviso de licença](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), não se coleta conteúdo de conversas nem dados que identifiquem pessoas; um nome de computador pode conter o nome de alguém.",
          "Rede: a [configuração padrão](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) liga o painel web a 0.0.0.0, porta 6185, ou seja, a todas as interfaces. Troque a primeira senha gerada e não exponha a porta à internet.",
          "Falhas anteriores: a GitHub Advisory Database lista várias, entre elas uma [falha crítica de execução remota de código](https://github.com/advisories/GHSA-4m32-cjv7-f425) corrigida na 3.5.18. Use a versão atual.",
          "Plugins: o aviso diz que a equipe não audita plugins de terceiros, e todos os do marketplace contam como de terceiros.",
          "Alternativas: [LangBot](/pt/power-local-llm/langbot-review), [QwenPaw](/pt/power-local-llm/qwenpaw-review) ou [nanobot](/pt/power-local-llm/nanobot-review); a tabela abaixo mostra quando cada uma serve."
        ],
        "note": "Consultado em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "O que é o AstrBot?",
        "content": [
          "**O AstrBot é um aplicativo em Python com painel web que recebe mensagens de plataformas de conversa e responde com o modelo ou agente que você configurar.** Segundo o README, serve como companheiro pessoal, atendimento ao cliente ou base de conhecimento de equipe.",
          "O projeto é publicado pelo AstrBot Team na [conta AstrBotDevs](https://github.com/AstrBotDevs/AstrBot). Nem o site nem o aviso de licença citam uma empresa ou um país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Escolha o app de desktop para um computador pessoal, ou o script ou Docker para um servidor.**"
        ],
        "columns": [
          "Opção",
          "Onde"
        ],
        "rows": [
          {
            "Opção": "App de desktop",
            "Onde": "Windows, macOS, Linux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "Opção": "Script",
            "Onde": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "Opção": "Docker",
            "Onde": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "Opção": "Site",
            "Onde": "[astrbot.app](https://astrbot.app)"
          },
          {
            "Opção": "Privacidade",
            "Onde": "Nenhuma página própria encontrada; seção 8 do aviso [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "Opção": "Código-fonte",
            "Onde": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "A [documentação do app de desktop](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) não o recomenda para um servidor em operação contínua."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo vêm do projeto e não foram testados aqui.**"
        ],
        "items": [
          "**Plataformas de conversa.** O README lista adaptadores oficiais para QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE e outras; o WhatsApp aparece como \"em breve\".",
          "**Modelos.** Serviços compatíveis com OpenAI, Anthropic, Google Gemini e outros, além de Ollama e LM Studio. O [guia do Ollama](https://docs.astrbot.app/en/providers/provider-ollama.html) explica a configuração.",
          "**Base de conhecimento.** Documentos enviados são divididos e indexados; o [guia](https://docs.astrbot.app/en/use/knowledge-base.html) exige um modelo de embeddings e trata o reranking como opcional.",
          "**Sandbox do agente.** Quando ativado, o agente executa código localmente, restrito por Seatbelt no macOS ou bubblewrap no Linux quando disponíveis, ou em um [sandbox de terceiros](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**Voz e plugins.** É possível adicionar serviços de reconhecimento e síntese de fala, e o README anuncia mais de 3.000 plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Para onde vão seus dados",
        "content": [
          "**Com Ollama ou LM Studio o modelo roda no seu hardware, mas a plataforma de mensagens continua vendo cada mensagem que passa por ela.** Um modelo na nuvem também recebe os prompts, e um serviço remoto de embeddings recebe o texto dos documentos e as buscas.",
          "Se você colocar o agente em execução local, as ferramentas agem no ambiente em que o AstrBot roda. No Docker, é o contêiner, não a máquina hospedeira."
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
            "App": "[LangBot](/pt/power-local-llm/langbot-review)",
            "Plataformas": "Linux, macOS, Windows, Docker",
            "Licença": "Apache-2.0",
            "Serve melhor se": "Você quer um editor visual de fluxos (beta)"
          },
          {
            "App": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "Apache-2.0",
            "Serve melhor se": "Você quer um motor local embutido"
          },
          {
            "App": "[nanobot](/pt/power-local-llm/nanobot-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "MIT",
            "Serve melhor se": "Você quer um agente pessoal menor"
          }
        ],
        "note": "Com base nas fichas do diretório do PromptQuorum; nenhuma foi testada contra o AstrBot."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "E se eu esquecer a senha do painel?",
            "a": "A documentação a redefine com o comando `astrbot password`; no Docker, execute-o dentro do contêiner e reinicie."
          },
          {
            "q": "O AstrBot funciona com WhatsApp?",
            "a": "Ainda não com um adaptador oficial: o README marca o WhatsApp como \"em breve\"."
          },
          {
            "q": "O AstrBot pode usar Dify ou Coze?",
            "a": "Sim, o README cita Dify, Coze e aplicações do Alibaba Cloud Bailian entre as plataformas conectáveis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O AstrBot serve para quem quer um único bot auto-hospedado em vários apps de mensagens e aceita revisar os ajustes. As ressalvas são concretas: métricas com o nome do computador vêm ativadas, o painel escuta em todas as interfaces e falhas de segurança já foram publicadas. Para um assistente de desktop sem mensageria, outro app provavelmente será mais simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do AstrBot](https://astrbot.app) — site oficial, consultado em 25 de dezembro de 2026.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md) e [versão 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[Aviso ao usuário](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [código das métricas](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) e [configuração padrão](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[Documentação](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — app de desktop, provedores, base de conhecimento e sandbox."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do LangBot](/pt/power-local-llm/langbot-review) — outra plataforma que leva modelos a apps de mensagens.",
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um assistente pessoal com motor local.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o servidor local de modelos citado acima.",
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
    title: "AstrBotは利用統計の送信が初期状態で有効です",
    seoTitle: "AstrBotの利用統計は初期状態で送信。止め方と注意点",
    intro: "AstrBotは、AIモデルやエージェントをチャットアプリにつなぐAstrBot Teamのオープンソース基盤です。このレビューは、2026年12月25日に確認した公式サイト、ドキュメント、ライセンス告知、ソースコード、バージョン4.30.5に基づきます。",
    metaDescription: "AstrBotは初期状態でPCのホスト名を含む利用統計を送信します。止め方、ローカルモデルの条件、ダッシュボードの公開範囲、代わりに選べるボットをまとめました。",
    twitterDescription: "AstrBotは初期状態でPCのホスト名を含む利用統計を送信します。止め方、ローカルモデルの条件、ダッシュボードの公開範囲、代わりに選べるボットをまとめました。",
    audience: "チャットアプリ内でAIボットを動かしたい人で、AstrBotが何を送り、ネットワークに何を開き、ローカルAIとどう動くのかを知りたい人向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AstrBot レビュー",
    targetKeywords: [
      "astrbot レビュー",
      "astrbot ollama",
      "astrbot デスクトップ",
      "astrbot docker",
      "astrbot 統計 無効化",
      "セルフホスト チャットボット ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot（2026年12月16日公開のバージョン4.30.5）は、QQ、Telegram、Slack、Discord、WeChatなどに対応する無料のエージェント型チャットボット基盤です。** **止めない限り、PCのホスト名とインストールIDを含む利用統計がアップロードされます。**",
    quickAnswerTop: {
      "ja": {
        "question": "AstrBotはローカルモデルで使えますか？",
        "answer": "使えます。READMEはセルフホストのモデルサービスとしてOllamaとLM Studioを挙げ、Ollama用の設定テンプレートは自分のPCのOllamaサーバーを指します。モデルは同梱されず、接続するチャットアプリは引き続きメッセージを中継します。",
        "bullets": [
          "Windows、macOS、Linux向けのデスクトップ版インストーラーがあります。",
          "サーバーには1行のスクリプトかDockerを使います。",
          "ライセンス告知には、チームは有料サービスを提供しないと書かれています。",
          "ナレッジベースには埋め込みモデルも必要です。"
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
        "label": "AstrBotを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AstrBotとは",
        "anchor": "what-is-astrbot"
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
        "label": "データの行き先",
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
            "text": "AstrBotは、普段使うチャットアプリの裏側にAIモデルやエージェントを置けるセルフホスト型のボット基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "自分のPCかサーバーで動かし、モデルを選んでチャットのアカウントをつなぐと、そこでボットと会話できます。"
          }
        ],
        "items": [
          "メンテナンス：確認した最新コミットは2026年12月25日付で、更新停止の警告は該当しません。",
          "ライセンス：AGPL-3.0。リポジトリには別途、利用者向け告知があります。",
          "エージェントのシェルとファイル操作は、初期設定では「none」です。",
          "ソースからの導入にはPython 3.12以降が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはAstrBotをインストールも検証もしていません。動作に関する記述はプロジェクトのドキュメントとソースコードに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AstrBotを導入する前に",
        "content": "**実際のアカウントをつなぐ前に、利用統計とダッシュボードの公開範囲という2つの初期設定を見直してください。**",
        "items": [
          "最初には示されない点：[統計送信のソースファイル](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py)は、送信のたびにホスト名、インストールID、OS、バージョンを付加します。止めるには、ダッシュボードの設定でdisable_metricsを有効にするか、ASTRBOT_DISABLE_METRICS=1を設定します。[ライセンス告知](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)は会話内容や個人を特定できる情報は収集しないとしていますが、ホスト名には人の名前が入ることがあります。",
          "ネットワーク：[初期設定](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py)ではWebダッシュボードが0.0.0.0のポート6185、つまりすべてのネットワークインターフェースで待ち受けます。最初に生成されるパスワードを変更し、このポートをインターネットに公開しないでください。",
          "過去の脆弱性：GitHub Advisory Databaseには複数件が掲載されており、3.5.18で修正された[重大なリモートコード実行の欠陥](https://github.com/advisories/GHSA-4m32-cjv7-f425)も含まれます。最新版を使ってください。",
          "プラグイン：告知によればチームはサードパーティ製プラグインを監査せず、マーケットのプラグインはすべてサードパーティ扱いです。",
          "代替：[LangBot](/ja/power-local-llm/langbot-review)、[QwenPaw](/ja/power-local-llm/qwenpaw-review)、[nanobot](/ja/power-local-llm/nanobot-review)。下の表でそれぞれが合う場面を示します。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "AstrBotとは",
        "content": [
          "**AstrBotはWebダッシュボードを備えたPythonアプリで、チャットサービスから届くメッセージに、設定したモデルやエージェントで応答します。** READMEによれば、個人向けの相棒、カスタマー対応、チームのナレッジベースなどに使えます。",
          "公開元はAstrBot Teamで、[AstrBotDevsアカウント](https://github.com/AstrBotDevs/AstrBot)で開発されています。公式サイトにもライセンス告知にも、会社名や国名はありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**個人のPCならデスクトップ版、サーバーならスクリプトかDockerを選びます。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "デスクトップ版",
            "入手先": "Windows、macOS、Linux： [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "方法": "スクリプト",
            "入手先": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "方法": "Docker",
            "入手先": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[astrbot.app](https://astrbot.app)"
          },
          {
            "方法": "プライバシー",
            "入手先": "独立したページは見つからず、第8項は [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "[デスクトップ版のドキュメント](https://docs.astrbot.app/en/deploy/astrbot/desktop.html)は、長期のサーバー運用にはデスクトップ版を推奨していません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はプロジェクト側の記載で、当サイトでは検証していません。**"
        ],
        "items": [
          "**対応サービス。** READMEはQQ、Telegram、WeChat、WeCom、Feishu、DingTalk、Slack、Discord、LINEなどの公式アダプターを挙げています。WhatsAppは近日対応の扱いです。",
          "**モデル。** OpenAI互換サービス、Anthropic、Google GeminiなどのほかOllamaとLM Studioに対応します。設定は[Ollamaのガイド](https://docs.astrbot.app/en/providers/provider-ollama.html)にあります。",
          "**ナレッジベース。** アップロードした文書を分割して索引化します。[ガイド](https://docs.astrbot.app/en/use/knowledge-base.html)では埋め込みモデルが必須で、再ランキングは任意です。",
          "**エージェント用サンドボックス。** 有効にすると、ローカル環境（可能な場合はmacOSのSeatbeltやLinuxのbubblewrapで制限）か[外部サンドボックス](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html)でコードを実行します。",
          "**音声とプラグイン。** 音声認識と音声合成のサービスを追加でき、READMEは3,000件を超えるプラグインをうたっています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの行き先",
        "content": [
          "**OllamaやLM Studioならモデルは手元の機器で動きますが、チャットサービス側には経由するすべてのメッセージが見えます。** クラウドのモデルにはプロンプトが、外部の埋め込みサービスには文書の本文と検索語が送られます。",
          "エージェントをローカル実行にすると、ツールはAstrBotが動いている環境で働きます。Dockerの場合はホストではなくコンテナ内です。"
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
            "アプリ": "[LangBot](/ja/power-local-llm/langbot-review)",
            "対応環境": "Linux、macOS、Windows、Docker",
            "ライセンス": "Apache-2.0",
            "向いている場面": "視覚的なワークフロー画面（ベータ）が欲しい"
          },
          {
            "アプリ": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "Apache-2.0",
            "向いている場面": "ローカル実行環境を内蔵したものが欲しい"
          },
          {
            "アプリ": "[nanobot](/ja/power-local-llm/nanobot-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "MIT",
            "向いている場面": "より小さな個人用エージェントが欲しい"
          }
        ],
        "note": "PromptQuorumの一覧の掲載内容に基づくもので、AstrBotとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ダッシュボードのパスワードを忘れたら？",
            "a": "ドキュメントでは`astrbot password`コマンドで再設定します。Dockerではコンテナ内で実行して再起動します。"
          },
          {
            "q": "WhatsAppには対応していますか？",
            "a": "公式アダプターはまだありません。READMEでは近日対応とされています。"
          },
          {
            "q": "DifyやCozeと連携できますか？",
            "a": "できます。READMEはDify、Coze、Alibaba Cloud Bailianのアプリを接続先に挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "AstrBotは、多くのチャットアプリで使える自前のボットが欲しく、設定の確認をいとわない人に向きます。注意点は具体的です。ホスト名を含む統計送信が初期状態で有効で、ダッシュボードは全インターフェースで待ち受け、過去に脆弱性も公表されています。チャット連携が不要でデスクトップのアシスタントだけが欲しいなら、別のアプリのほうが手軽でしょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[AstrBot公式サイト](https://astrbot.app) — 2026年12月25日確認。",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README_ja.md)と[バージョン4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5)。",
          "[利用者向け告知](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)、[統計送信のソース](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py)、[初期設定](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py)。",
          "[ドキュメント](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — デスクトップ版、プロバイダー、ナレッジベース、サンドボックス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LangBotレビュー](/ja/power-local-llm/langbot-review) — モデルをチャットアプリにつなぐ別の基盤。",
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — ローカル実行環境を持つ個人用アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 上で触れたローカルのモデルサーバー。",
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
    title: "AstrBot 评测：使用数据上报默认开启",
    seoTitle: "AstrBot 默认上报使用数据：装前须知与关闭方法",
    intro: "AstrBot 是 AstrBot Team 的开源平台，用来把 AI 模型和智能体接入聊天应用。本评测依据 2026年12月25日查阅的官网、文档、许可声明、源代码以及 4.30.5 版本。",
    metaDescription: "AstrBot 默认上报使用数据，其中包含电脑主机名。本页说明如何关闭、使用本地模型需要什么、控制面板的监听范围，以及可以改选哪些同类机器人。",
    twitterDescription: "AstrBot 默认上报使用数据，其中包含电脑主机名。本页说明如何关闭、使用本地模型需要什么、控制面板的监听范围，以及可以改选哪些同类机器人。",
    audience: "想在自己的聊天应用里运行 AI 机器人，并需要了解 AstrBot 发送什么、在网络上开放什么、如何配合本地 AI 使用的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AstrBot 评测",
    targetKeywords: [
      "astrbot 评测",
      "astrbot ollama",
      "astrbot 桌面版",
      "astrbot docker",
      "astrbot 关闭数据上报",
      "自托管聊天机器人 本地AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot（2026年12月16日发布的 4.30.5 版）是免费的智能体聊天机器人平台，支持 QQ、Telegram、Slack、Discord、微信等聊天应用。** **只要不手动关闭，它的代码就会上报使用数据，包括电脑主机名和安装 ID。**",
    quickAnswerTop: {
      "zh": {
        "question": "AstrBot 能用本地模型吗？",
        "answer": "可以。README 把 Ollama 和 LM Studio 列为自托管模型服务，Ollama 配置模板指向本机的 Ollama 服务。AstrBot 不附带模型，所接入的聊天平台仍会传递你的消息。",
        "bullets": [
          "提供 Windows、macOS、Linux 桌面安装包。",
          "服务器上可用一行脚本或 Docker 安装。",
          "许可声明称团队不提供任何收费服务。",
          "使用知识库还需要嵌入模型。"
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
        "label": "安装 AstrBot 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "AstrBot 是什么？",
        "anchor": "what-is-astrbot"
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
        "label": "数据去向",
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
            "text": "AstrBot 是一个自托管的机器人平台，让 AI 模型或智能体在你常用的聊天应用里回复消息。"
          },
          {
            "type": "plain-terms",
            "text": "在自己的电脑或服务器上运行它，选一个模型，连上聊天账号，别人就能在那里和机器人对话。"
          }
        ],
        "items": [
          "维护情况：查到的最新提交日期为 2026年12月25日，因此不适用停更提醒。",
          "许可证：AGPL-3.0，仓库中另有一份最终用户声明。",
          "默认配置中，智能体的命令行和文件访问设为“none”。",
          "从源码安装需要 Python 3.12 或更高版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测试过 AstrBot。关于其行为的描述来自项目文档和源代码。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AstrBot 之前",
        "content": "**接入真实聊天账号前，先改两个默认项：数据上报和控制面板的开放范围。**",
        "items": [
          "开头没有说明的一点：[数据上报源文件](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py)会在每次上传时附带主机名、安装 ID、操作系统和版本号。在控制面板设置中启用 disable_metrics，或设置 ASTRBOT_DISABLE_METRICS=1，即可停止。[许可声明](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)称不收集对话内容或可识别个人身份的信息；但主机名里可能带有人名。",
          "网络：[默认配置](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py)把网页控制面板绑定到 0.0.0.0 的 6185 端口，即监听所有网络接口。请修改首次生成的密码，不要把该端口暴露到公网。",
          "历史漏洞：GitHub Advisory Database 收录了多条，其中包括在 3.5.18 修复的[严重远程代码执行漏洞](https://github.com/advisories/GHSA-4m32-cjv7-f425)。请使用当前版本。",
          "插件：声明称团队不审计第三方插件，插件市场里的插件都属于第三方插件。",
          "替代方案：[LangBot](/zh/power-local-llm/langbot-review)、[QwenPaw](/zh/power-local-llm/qwenpaw-review) 或 [nanobot](/zh/power-local-llm/nanobot-review)，下表说明各自适合的场景。"
        ],
        "note": "2026年12月25日查阅。"
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "AstrBot 是什么？",
        "content": [
          "**AstrBot 是带网页控制面板的 Python 应用，接收各聊天平台的消息，并用你配置的模型或智能体作答。** README 称它可用作个人陪伴、智能客服或团队知识库。",
          "项目由 AstrBot Team 在 [AstrBotDevs 账号](https://github.com/AstrBotDevs/AstrBot)下发布。官网和许可声明都没有写明公司或国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**个人电脑选桌面版，服务器选脚本或 Docker。**"
        ],
        "columns": [
          "方式",
          "地址"
        ],
        "rows": [
          {
            "方式": "桌面版",
            "地址": "Windows、macOS、Linux： [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "方式": "脚本安装",
            "地址": "[install.sh / install.ps1](https://docs.astrbot.app/deploy/astrbot/package.html)"
          },
          {
            "方式": "Docker",
            "地址": "[Docker](https://docs.astrbot.app/deploy/astrbot/docker.html)"
          },
          {
            "方式": "官网",
            "地址": "[astrbot.app](https://astrbot.app)"
          },
          {
            "方式": "隐私政策",
            "地址": "未找到独立页面，见第 8 节： [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "方式": "源代码",
            "地址": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "[桌面版文档](https://docs.astrbot.app/deploy/astrbot/desktop.html)不建议用桌面版做长期运行的服务器部署。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下内容来自项目方，本站未做测试。**"
        ],
        "items": [
          "**聊天平台。** README 列出 QQ、Telegram、微信、企业微信、飞书、钉钉、Slack、Discord、LINE 等官方适配器；WhatsApp 标注为即将支持。",
          "**模型。** 支持 OpenAI 兼容服务、Anthropic、Google Gemini 等，以及 Ollama 和 LM Studio。配置步骤见 [Ollama 指南](https://docs.astrbot.app/providers/provider-ollama.html)。",
          "**知识库。** 上传的文档会被分块并建立索引；[指南](https://docs.astrbot.app/use/knowledge-base.html)要求配置嵌入模型，重排序模型可选。",
          "**智能体沙箱。** 启用后，智能体可在本地环境执行代码（条件允许时用 macOS 的 Seatbelt 或 Linux 的 bubblewrap 限制），或使用[第三方沙箱](https://docs.astrbot.app/use/astrbot-agent-sandbox.html)。",
          "**语音与插件。** 可接入语音识别和语音合成服务，README 称插件超过 3000 个。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据去向",
        "content": [
          "**用 Ollama 或 LM Studio 时模型运行在你的硬件上，但聊天平台仍能看到经它传递的每一条消息。** 使用云端模型时提示词会发给该服务，使用远程嵌入服务时文档文本和检索语句会发给它。",
          "把智能体切换到本地运行后，工具作用于 AstrBot 所在的环境。用 Docker 安装时，那是容器内部而不是宿主机。"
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
            "应用": "[LangBot](/zh/power-local-llm/langbot-review)",
            "平台": "Linux、macOS、Windows、Docker",
            "许可证": "Apache-2.0",
            "更适合的情况": "需要可视化流程画布（测试版）"
          },
          {
            "应用": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "Apache-2.0",
            "更适合的情况": "需要内置本地模型运行环境"
          },
          {
            "应用": "[nanobot](/zh/power-local-llm/nanobot-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "MIT",
            "更适合的情况": "需要更小巧的个人智能体"
          }
        ],
        "note": "依据 PromptQuorum 目录中各应用的条目，未与 AstrBot 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "忘记控制面板密码怎么办？",
            "a": "文档用 `astrbot password` 命令重置；Docker 部署需在容器内执行后重启。"
          },
          {
            "q": "AstrBot 支持 WhatsApp 吗？",
            "a": "暂无官方适配器，README 标注为即将支持。"
          },
          {
            "q": "AstrBot 能接 Dify 或 Coze 吗？",
            "a": "可以，README 把 Dify、Coze 和阿里云百炼应用列为可接入的平台。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "AstrBot 适合想用一个自托管机器人覆盖多个聊天应用、并愿意检查设置的人。需要顾虑的地方很具体：带主机名的数据上报默认开启，控制面板监听所有接口，项目此前也公开过安全漏洞。如果只需要一个不接聊天平台的桌面助手，其他应用大概更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[AstrBot 官网](https://astrbot.app) — 2026年12月25日查阅。",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README_zh.md) 与 [4.30.5 版本](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5)。",
          "[最终用户声明](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)、[数据上报源码](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py)和[默认配置](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py)。",
          "[文档](https://docs.astrbot.app/deploy/astrbot/desktop.html) — 桌面版、模型提供商、知识库与沙箱。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LangBot 评测](/zh/power-local-llm/langbot-review) — 另一个把模型接入聊天应用的平台。",
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带本地运行环境的个人助手。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 上文提到的本地模型服务。",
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
    title: "AstrBot: إرسال إحصاءات الاستخدام مفعّل افتراضيًا",
    seoTitle: "AstrBot يرسل إحصاءات الاستخدام إلى أن توقفه بنفسك",
    intro: "AstrBot منصة مفتوحة المصدر من AstrBot Team تربط نماذج الذكاء الاصطناعي ووكلاءه بتطبيقات المراسلة. تستند هذه المراجعة إلى موقع المشروع ووثائقه وإشعار الترخيص والشيفرة المصدرية والإصدار 4.30.5، كما فُحصت في 25 ديسمبر 2026.",
    metaDescription: "يرسل AstrBot افتراضيًا إحصاءات استخدام تتضمن اسم حاسوبك. إليك طريقة إيقافها، ومتطلبات النموذج المحلي، وأي بوت يناسبك بدلًا منه.",
    twitterDescription: "يرسل AstrBot افتراضيًا إحصاءات استخدام تتضمن اسم حاسوبك. إليك طريقة إيقافها، ومتطلبات النموذج المحلي، وأي بوت يناسبك بدلًا منه.",
    audience: "لمن يريد بوت ذكاء اصطناعي داخل تطبيقات المراسلة ويحتاج إلى معرفة ما يرسله AstrBot وما يفتحه على الشبكة وكيف يعمل مع الذكاء الاصطناعي المحلي.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة AstrBot",
    targetKeywords: [
      "مراجعة astrbot",
      "astrbot ollama",
      "astrbot تطبيق سطح المكتب",
      "astrbot docker",
      "إيقاف إحصاءات astrbot",
      "بوت محادثة ذاتي الاستضافة ذكاء اصطناعي محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot (الإصدار 4.30.5 الصادر في 16 ديسمبر 2026) منصة مجانية لبوتات المحادثة القائمة على الوكلاء لتطبيقات QQ وTelegram وSlack وDiscord وWeChat وغيرها.** **ترفع شيفرته إحصاءات استخدام تشمل اسم الحاسوب ومعرّف التثبيت ما لم توقفها.**",
    quickAnswerTop: {
      "ar": {
        "question": "هل يعمل AstrBot مع نموذج محلي؟",
        "answer": "نعم. يذكر ملف README أداتي Ollama وLM Studio ضمن خدمات النماذج ذاتية الاستضافة، ويشير قالب Ollama إلى خادم Ollama على حاسوبك. لا يأتي AstrBot بأي نموذج، ويظل تطبيق المراسلة المتصل ينقل رسائلك.",
        "bullets": [
          "تتوفر مثبّتات سطح المكتب لأنظمة Windows وmacOS وLinux.",
          "للخوادم: سكربت بسطر واحد أو Docker.",
          "يذكر إشعار الترخيص أن الفريق لا يقدم خدمات مدفوعة.",
          "تحتاج قاعدة المعرفة أيضًا إلى نموذج تضمين."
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
        "label": "قبل تثبيت AstrBot",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو AstrBot؟",
        "anchor": "what-is-astrbot"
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
        "label": "إلى أين تذهب بياناتك",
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
            "text": "AstrBot منصة بوتات ذاتية الاستضافة تضع نموذج ذكاء اصطناعي أو وكيلًا خلف تطبيقات المحادثة التي تستخدمها."
          },
          {
            "type": "plain-terms",
            "text": "تشغّلها على حاسوبك أو خادمك، وتختار نموذجًا، وتربط حساب محادثة، فيصبح التحدث إلى البوت ممكنًا هناك."
          }
        ],
        "items": [
          "الصيانة: آخر commit قرأناه بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "الترخيص: AGPL-3.0، مع إشعار مستخدم منفصل في المستودع.",
          "وصول الوكيل إلى الطرفية والملفات مضبوط على \"none\" في الإعداد الافتراضي.",
          "يتطلب التثبيت من المصدر Python 3.12 أو أحدث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum أداة AstrBot ولم يختبرها. ما يرد عن سلوكها مأخوذ من وثائق المشروع وشيفرته المصدرية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AstrBot",
        "content": "**غيّر إعدادين افتراضيين، الإحصاءات وانكشاف لوحة التحكم، قبل ربط حساب محادثة حقيقي.**",
        "items": [
          "ما لا يُقال في البداية: يضيف [ملف الإحصاءات المصدري](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) إلى كل عملية رفع اسم المضيف ومعرّف التثبيت ونظام التشغيل وأرقام الإصدارات. ولإيقاف ذلك فعّل disable_metrics في إعدادات لوحة التحكم أو اضبط ASTRBOT_DISABLE_METRICS=1. ويذكر [إشعار الترخيص](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md) أنه لا تُجمع محتويات المحادثات ولا بيانات تحدد الهوية، لكن اسم المضيف قد يتضمن اسم شخص.",
          "الشبكة: يربط [الإعداد الافتراضي](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py) لوحة التحكم بالعنوان 0.0.0.0 على المنفذ 6185، أي بكل واجهات الشبكة. غيّر كلمة المرور الأولى المولّدة ولا تعرّض المنفذ للإنترنت.",
          "ثغرات سابقة: تسرد قاعدة GitHub Advisory Database عدة ثغرات، منها [ثغرة حرجة لتنفيذ الشيفرة عن بُعد](https://github.com/advisories/GHSA-4m32-cjv7-f425) أُصلحت في 3.5.18. استخدم الإصدار الحالي.",
          "الإضافات: يذكر الإشعار أن الفريق لا يدقق إضافات الأطراف الثالثة، وكل إضافات المتجر تُعد من أطراف ثالثة.",
          "البدائل: [LangBot](/ar/power-local-llm/langbot-review) أو [QwenPaw](/ar/power-local-llm/qwenpaw-review) أو [nanobot](/ar/power-local-llm/nanobot-review)، ويبيّن الجدول أدناه متى يناسب كل منها."
        ],
        "note": "قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "ما هو AstrBot؟",
        "content": [
          "**AstrBot تطبيق Python بلوحة تحكم على الويب يستقبل الرسائل من منصات المحادثة ويجيب عنها بالنموذج أو الوكيل الذي تضبطه.** ووفق ملف README يصلح رفيقًا شخصيًا أو لخدمة العملاء أو قاعدة معرفة للفريق.",
          "ينشر المشروع AstrBot Team ضمن [حساب AstrBotDevs](https://github.com/AstrBotDevs/AstrBot). ولا يذكر الموقع ولا إشعار الترخيص شركة أو بلدًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**اختر تطبيق سطح المكتب لحاسوب شخصي، أو السكربت أو Docker لخادم.**"
        ],
        "columns": [
          "الخيار",
          "المكان"
        ],
        "rows": [
          {
            "الخيار": "تطبيق سطح المكتب",
            "المكان": "Windows وmacOS وLinux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "الخيار": "سكربت التثبيت",
            "المكان": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "الخيار": "Docker",
            "المكان": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "الخيار": "الموقع",
            "المكان": "[astrbot.app](https://astrbot.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "المكان": "لم نجد صفحة مستقلة؛ القسم 8 من [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "المكان": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "لا توصي [وثائق تطبيق سطح المكتب](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) باستخدامه خادمًا يعمل على المدى الطويل."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**البنود التالية من المشروع نفسه ولم نختبرها.**"
        ],
        "items": [
          "**منصات المحادثة.** يسرد README محولات رسمية لـ QQ وTelegram وWeChat وWeCom وFeishu وDingTalk وSlack وDiscord وLINE وغيرها؛ أما WhatsApp فمذكور على أنه قادم.",
          "**النماذج.** خدمات متوافقة مع OpenAI وAnthropic وGoogle Gemini وغيرها، إضافة إلى Ollama وLM Studio. يشرح [دليل Ollama](https://docs.astrbot.app/en/providers/provider-ollama.html) الإعداد.",
          "**قاعدة المعرفة.** تُقسَّم المستندات المرفوعة وتُفهرس؛ ويشترط [الدليل](https://docs.astrbot.app/en/use/knowledge-base.html) نموذج تضمين ويجعل إعادة الترتيب اختيارية.",
          "**بيئة الوكيل المعزولة.** عند تفعيلها ينفذ الوكيل الشيفرة محليًا، مقيَّدًا بـ Seatbelt على macOS أو bubblewrap على Linux عند توفرهما، أو داخل [بيئة معزولة من طرف ثالث](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html).",
          "**الصوت والإضافات.** يمكن إضافة خدمات التعرف على الكلام وتحويل النص إلى كلام، ويعلن README عن أكثر من 3,000 إضافة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "إلى أين تذهب بياناتك",
        "content": [
          "**مع Ollama أو LM Studio يعمل النموذج على عتادك، لكن منصة المحادثة تظل ترى كل رسالة تمر عبرها.** ويتلقى النموذج السحابي المطالبات، وتتلقى خدمة التضمين البعيدة نص المستندات واستعلامات البحث.",
          "إذا حوّلت الوكيل إلى التشغيل المحلي فإن أدواته تعمل في البيئة التي يعمل فيها AstrBot. ومع Docker تكون هي الحاوية لا الجهاز المضيف."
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
            "التطبيق": "[LangBot](/ar/power-local-llm/langbot-review)",
            "المنصات": "Linux وmacOS وWindows وDocker",
            "الترخيص": "Apache-2.0",
            "أنسب عندما": "تريد لوحة سير عمل مرئية (تجريبية)"
          },
          {
            "التطبيق": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "Apache-2.0",
            "أنسب عندما": "تريد محرك تشغيل محليًا مدمجًا"
          },
          {
            "التطبيق": "[nanobot](/ar/power-local-llm/nanobot-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "MIT",
            "أنسب عندما": "تريد وكيلًا شخصيًا أصغر"
          }
        ],
        "note": "استنادًا إلى مداخل دليل PromptQuorum؛ لم يُختبر أي منها مقابل AstrBot."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ماذا أفعل إن نسيت كلمة مرور لوحة التحكم؟",
            "a": "تعيد الوثائق ضبطها بالأمر `astrbot password`؛ ومع Docker نفّذه داخل الحاوية ثم أعد التشغيل."
          },
          {
            "q": "هل يعمل AstrBot مع WhatsApp؟",
            "a": "ليس بعد بمحول رسمي؛ يصفه README بأنه قادم."
          },
          {
            "q": "هل يستطيع AstrBot استخدام Dify أو Coze؟",
            "a": "نعم، يذكر README تطبيقات Dify وCoze وAlibaba Cloud Bailian ضمن المنصات القابلة للربط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب AstrBot من يريد بوتًا واحدًا ذاتي الاستضافة عبر تطبيقات محادثة كثيرة ويقبل مراجعة إعداداته. والتحفظات محددة: الإحصاءات المتضمنة اسم المضيف مفعّلة افتراضيًا، ولوحة التحكم تستمع على كل الواجهات، وقد نُشرت للمشروع ثغرات أمنية سابقًا. ولمن يريد مساعدًا على سطح المكتب بلا منصة محادثة، يُرجّح أن يكون تطبيق آخر أبسط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع AstrBot](https://astrbot.app) — الموقع الرسمي، فُحص في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md) و[الإصدار 4.30.5](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[إشعار المستخدم](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md) و[شيفرة الإحصاءات](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py) و[الإعداد الافتراضي](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[الوثائق](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — تطبيق سطح المكتب ومزودو النماذج وقاعدة المعرفة والبيئة المعزولة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LangBot](/ar/power-local-llm/langbot-review) — منصة أخرى تربط النماذج بتطبيقات المحادثة.",
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي بمحرك تشغيل محلي.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم النماذج المحلي المذكور أعلاه.",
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
    title: "AstrBot 리뷰: 사용 통계 전송이 기본으로 켜져 있습니다",
    seoTitle: "AstrBot 사용 통계는 기본 전송: 설치 전 확인할 점",
    intro: "AstrBot은 AI 모델과 에이전트를 메신저 앱에 연결하는 AstrBot Team의 오픈소스 플랫폼입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 라이선스 고지, 소스 코드와 4.30.5 버전을 바탕으로 합니다.",
    metaDescription: "AstrBot은 기본 설정에서 컴퓨터 호스트 이름을 포함한 사용 통계를 보냅니다. 끄는 방법, 로컬 모델 조건, 대시보드 공개 범위, 대신 고를 봇을 정리했습니다.",
    twitterDescription: "AstrBot은 기본 설정에서 컴퓨터 호스트 이름을 포함한 사용 통계를 보냅니다. 끄는 방법, 로컬 모델 조건, 대시보드 공개 범위, 대신 고를 봇을 정리했습니다.",
    audience: "메신저 안에서 AI 봇을 운영하려는 사용자로, AstrBot이 무엇을 보내고 네트워크에 무엇을 여는지, 로컬 AI와 어떻게 작동하는지 알아야 하는 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AstrBot 리뷰",
    targetKeywords: [
      "astrbot 리뷰",
      "astrbot ollama",
      "astrbot 데스크톱",
      "astrbot docker",
      "astrbot 통계 끄기",
      "셀프호스팅 챗봇 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**AstrBot(2026년 12월 16일 출시된 4.30.5 버전)은 QQ, Telegram, Slack, Discord, WeChat 등을 지원하는 무료 에이전트 챗봇 플랫폼입니다.** **직접 끄지 않으면 컴퓨터 호스트 이름과 설치 ID를 포함한 사용 통계가 업로드됩니다.**",
    quickAnswerTop: {
      "ko": {
        "question": "AstrBot을 로컬 모델로 쓸 수 있습니까?",
        "answer": "쓸 수 있습니다. README는 셀프호스팅 모델 서비스로 Ollama와 LM Studio를 안내하며, Ollama 설정 템플릿은 내 컴퓨터의 Ollama 서버를 가리킵니다. AstrBot에는 모델이 포함되지 않고, 연결한 메신저 플랫폼은 메시지를 계속 전달합니다.",
        "bullets": [
          "Windows, macOS, Linux용 데스크톱 설치 파일이 있습니다.",
          "서버에는 한 줄 스크립트나 Docker를 사용합니다.",
          "라이선스 고지는 팀이 유료 서비스를 제공하지 않는다고 밝힙니다.",
          "지식 베이스에는 임베딩 모델도 필요합니다."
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
        "label": "AstrBot 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "AstrBot은 무엇입니까?",
        "anchor": "what-is-astrbot"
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
        "label": "데이터가 가는 곳",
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
            "text": "AstrBot은 평소 쓰는 메신저 뒤에 AI 모델이나 에이전트를 붙여 주는 셀프호스팅 봇 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 컴퓨터나 서버에서 실행하고 모델을 고른 뒤 메신저 계정을 연결하면 그곳에서 봇과 대화할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 확인한 최신 커밋 날짜가 2026년 12월 25일이어서 방치 경고 대상이 아닙니다.",
          "라이선스: AGPL-3.0이며 저장소에 별도의 최종 사용자 고지가 있습니다.",
          "에이전트의 셸·파일 접근은 기본 설정에서 \"none\"입니다.",
          "소스에서 설치하려면 Python 3.12 이상이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 AstrBot을 설치하거나 시험하지 않았습니다. 동작에 관한 설명은 프로젝트 문서와 소스 코드에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AstrBot 설치 전 확인",
        "content": "**실제 메신저 계정을 연결하기 전에 통계 전송과 대시보드 공개 범위, 두 가지 기본값을 바꾸십시오.**",
        "items": [
          "처음에 안내되지 않는 점: [통계 전송 소스 파일](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py)은 업로드할 때마다 호스트 이름, 설치 ID, 운영체제, 버전을 함께 붙입니다. 대시보드 설정에서 disable_metrics를 켜거나 ASTRBOT_DISABLE_METRICS=1을 설정하면 중단됩니다. [라이선스 고지](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)는 대화 내용이나 개인을 식별하는 정보를 수집하지 않는다고 하지만, 호스트 이름에는 사람 이름이 들어갈 수 있습니다.",
          "네트워크: [기본 설정](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py)은 웹 대시보드를 0.0.0.0의 6185 포트, 즉 모든 네트워크 인터페이스에 바인딩합니다. 처음 생성된 비밀번호를 바꾸고 이 포트를 인터넷에 공개하지 마십시오.",
          "과거 보안 문제: GitHub Advisory Database에는 여러 건이 올라 있으며, 3.5.18에서 수정된 [치명적 원격 코드 실행 결함](https://github.com/advisories/GHSA-4m32-cjv7-f425)도 있습니다. 최신 버전을 사용하십시오.",
          "플러그인: 고지에 따르면 팀은 서드파티 플러그인을 감사하지 않으며, 마켓의 플러그인은 모두 서드파티로 간주됩니다.",
          "대안: [LangBot](/ko/power-local-llm/langbot-review), [QwenPaw](/ko/power-local-llm/qwenpaw-review), [nanobot](/ko/power-local-llm/nanobot-review)이며, 아래 표에 각각 어울리는 상황이 있습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-astrbot",
        "title": "AstrBot은 무엇입니까?",
        "content": [
          "**AstrBot은 웹 대시보드를 갖춘 Python 애플리케이션으로, 메신저 플랫폼에서 온 메시지에 설정한 모델이나 에이전트로 답합니다.** README에 따르면 개인 동반자, 고객 상담, 팀 지식 베이스로 쓸 수 있습니다.",
          "프로젝트는 AstrBot Team이 [AstrBotDevs 계정](https://github.com/AstrBotDevs/AstrBot)에서 공개합니다. 공식 사이트와 라이선스 고지 어디에도 회사나 국가가 적혀 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**개인 컴퓨터에는 데스크톱 앱, 서버에는 스크립트나 Docker가 알맞습니다.**"
        ],
        "columns": [
          "방식",
          "위치"
        ],
        "rows": [
          {
            "방식": "데스크톱 앱",
            "위치": "Windows, macOS, Linux: [AstrBot-desktop](https://github.com/AstrBotDevs/AstrBot-desktop/releases/latest)"
          },
          {
            "방식": "스크립트 설치",
            "위치": "[install.sh / install.ps1](https://docs.astrbot.app/en/deploy/astrbot/package.html)"
          },
          {
            "방식": "Docker",
            "위치": "[Docker](https://docs.astrbot.app/en/deploy/astrbot/docker.html)"
          },
          {
            "방식": "웹사이트",
            "위치": "[astrbot.app](https://astrbot.app)"
          },
          {
            "방식": "개인정보 처리",
            "위치": "별도 페이지를 찾지 못했으며 제8항 참조: [EULA](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md)"
          },
          {
            "방식": "소스 코드",
            "위치": "[github.com/AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)"
          }
        ],
        "note": "[데스크톱 문서](https://docs.astrbot.app/en/deploy/astrbot/desktop.html)는 장기 서버 운영에는 데스크톱 앱을 권장하지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 항목은 프로젝트의 설명이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**메신저 플랫폼.** README는 QQ, Telegram, WeChat, WeCom, Feishu, DingTalk, Slack, Discord, LINE 등의 공식 어댑터를 안내합니다. WhatsApp은 출시 예정으로 표시되어 있습니다.",
          "**모델.** OpenAI 호환 서비스, Anthropic, Google Gemini 등과 Ollama, LM Studio를 지원합니다. 설정법은 [Ollama 가이드](https://docs.astrbot.app/en/providers/provider-ollama.html)에 있습니다.",
          "**지식 베이스.** 올린 문서를 나누어 색인합니다. [가이드](https://docs.astrbot.app/en/use/knowledge-base.html)에 따르면 임베딩 모델은 필수이고 리랭킹은 선택입니다.",
          "**에이전트 샌드박스.** 켜면 로컬 환경(가능한 경우 macOS의 Seatbelt나 Linux의 bubblewrap으로 제한) 또는 [서드파티 샌드박스](https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html)에서 코드를 실행합니다.",
          "**음성과 플러그인.** 음성 인식과 음성 합성 서비스를 추가할 수 있으며, README는 3,000개가 넘는 플러그인을 내세웁니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터가 가는 곳",
        "content": [
          "**Ollama나 LM Studio를 쓰면 모델은 내 장비에서 돌아가지만, 메신저 플랫폼은 거쳐 가는 모든 메시지를 볼 수 있습니다.** 클라우드 모델에는 프롬프트가, 원격 임베딩 서비스에는 문서 본문과 검색어가 전달됩니다.",
          "에이전트를 로컬 실행으로 바꾸면 도구는 AstrBot이 실행되는 환경에서 동작합니다. Docker 설치라면 호스트가 아니라 컨테이너입니다."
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
            "앱": "[LangBot](/ko/power-local-llm/langbot-review)",
            "플랫폼": "Linux, macOS, Windows, Docker",
            "라이선스": "Apache-2.0",
            "더 어울리는 경우": "시각적 워크플로 화면(베타)이 필요할 때"
          },
          {
            "앱": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "Apache-2.0",
            "더 어울리는 경우": "내장 로컬 실행 환경이 필요할 때"
          },
          {
            "앱": "[nanobot](/ko/power-local-llm/nanobot-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "더 어울리는 경우": "더 작은 개인 에이전트가 필요할 때"
          }
        ],
        "note": "PromptQuorum 디렉터리 항목을 바탕으로 했으며 AstrBot과의 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "대시보드 비밀번호를 잊으면 어떻게 합니까?",
            "a": "문서는 `astrbot password` 명령으로 재설정합니다. Docker에서는 컨테이너 안에서 실행한 뒤 다시 시작합니다."
          },
          {
            "q": "AstrBot은 WhatsApp을 지원합니까?",
            "a": "공식 어댑터는 아직 없으며 README에는 출시 예정으로 되어 있습니다."
          },
          {
            "q": "AstrBot에서 Dify나 Coze를 쓸 수 있습니까?",
            "a": "가능합니다. README는 Dify, Coze, Alibaba Cloud Bailian 애플리케이션을 연결 대상으로 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "AstrBot은 여러 메신저에서 쓸 셀프호스팅 봇 하나를 원하고 설정을 점검할 의지가 있는 사용자에게 맞습니다. 주의할 점은 분명합니다. 호스트 이름이 포함된 통계 전송이 기본으로 켜져 있고, 대시보드는 모든 인터페이스에서 대기하며, 과거에 보안 결함이 공개된 적이 있습니다. 메신저 연동 없이 데스크톱 어시스턴트만 필요하다면 다른 앱이 더 간단할 것입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AstrBot 공식 사이트](https://astrbot.app) — 2026년 12월 25일 확인.",
          "[README](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md)와 [4.30.5 버전](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5).",
          "[최종 사용자 고지](https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md), [통계 전송 소스](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py), [기본 설정](https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py).",
          "[문서](https://docs.astrbot.app/en/deploy/astrbot/desktop.html) — 데스크톱 앱, 모델 제공자, 지식 베이스, 샌드박스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LangBot 리뷰](/ko/power-local-llm/langbot-review) — 모델을 메신저에 연결하는 또 다른 플랫폼.",
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 로컬 실행 환경을 갖춘 개인 어시스턴트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 위에서 언급한 로컬 모델 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
  },
}
