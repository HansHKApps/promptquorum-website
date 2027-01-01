// Selene Review: desktop AI agent app (MIT) with Ollama and cloud providers; README says no longer maintained
// Slug: selene-review
// Facts read 2026-12-24 from selene.engineer (home), github.com/ogkai11/selene (README, LICENSE, releases 0.3.4/0.3.5, RELEASE_NOTES_v0.3.5.md, API, commits). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-11-13, latest release 0.3.5 on 2026-04-25, both stated in the text); the maker's own "no longer maintained" note (README, 2026-11-13) is shown as a warning callout and upstreamStatus 'unmaintained' on the tile. HQ flag unset (no privacy policy, terms or imprint found).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-en.webp",
    title: "Selene Review: Desktop AI Agent App With Ollama Support and MIT Licence",
    seoTitle: "Selene Review: Desktop AI Agent App, MIT Licence",
    intro: "Selene is an open-source desktop app for macOS and Windows that, according to its maker, runs AI agents on your machine, with Ollama and cloud providers as model sources. This review covers the licence, the local and cloud options and the maker's note that the project is no longer maintained.",
    metaDescription: "Selene is an MIT-licensed desktop AI agent app for macOS and Windows. Its README offers local or cloud choices for chat, embeddings, voice and images.",
    twitterDescription: "Selene is an MIT-licensed desktop AI agent app for macOS and Windows. Its README offers local or cloud choices for chat, embeddings, voice and images.",
    audience: "People who want to check the licence, the model options and the maintenance status of an open-source desktop agent app before installing it, and who accept that its maker says it is no longer maintained.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "selene review",
      "selene ai agent",
      "selene desktop app",
      "selene ollama",
      "selene open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene is an MIT-licensed desktop AI agent app for macOS and Windows that, according to its maker, lets you choose between local and cloud options for chat, embeddings, voice and images.** It supports Ollama and several cloud providers. The README states that the project is no longer maintained.",
    quickAnswerTop: {
      en: {
        question: "Does Selene run AI on my own computer?",
        answer: "According to its README, partly and by choice: chat, embeddings, voice and images each offer a local or a cloud option, and the maker says it can run fully offline. The README lists Ollama and vLLM for local chat models; a cloud provider receives your messages if you pick one. The README also says the project is no longer maintained.",
        bullets: [
          "MIT licence; the website lists no price, and cloud providers bill separately with your own key.",
          "macOS (Apple Silicon and Intel) and Windows; installers are attached to release 0.3.4.",
          "Latest release: 0.3.5, published on 25 April 2026; last commit on the main branch on 13 November 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Selene",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-selene"
      },
      {
        label: "AI and Limits",
        anchor: "ai-and-limits"
      },
      {
        label: "How to Use It",
        anchor: "usage"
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
            text: "Selene is an MIT-licensed open-source desktop AI agent app that, according to its maker, can run with local models through Ollama or with cloud providers, and its README says it is no longer maintained."
          },
          {
            type: "plain-terms",
            text: "You install a desktop app, add a model provider or Ollama, and chat or let agents work on code, browser tasks and scheduled jobs. The maker says agents can also be connected to WhatsApp, Telegram, Slack and Discord. In its README of 13 November 2026 the maker says the project is no longer maintained unless someone else wants to update it."
          }
        ],
        items: [
          "Licence: MIT, per the repository's LICENSE file; the website lists no price, and cloud providers bill separately.",
          "Local and cloud: according to the README, chat, embeddings, voice and images each offer a local or a cloud option; Ollama and vLLM are listed for local models.",
          "Modes: Selene Dev (git, diffs, pull requests, built-in browser) and Selene Fun (voice, 3D avatar, memory); the website lists Selene Work as coming soon.",
          "Maintenance: the README says Selene is no longer maintained unless anyone wants to update it, and that the maker now uses other tools.",
          "Latest release: 0.3.5 (25 April 2026, no installers attached); installers are on 0.3.4 (16 April 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "The maker's README (13 November 2026) says Selene is no longer maintained unless someone else wants to update it. The last commit on the main branch is from 13 November 2026 and the latest release, 0.3.5, from 25 April 2026. Check that the app still works with your providers and your system before relying on it."
          },
          {
            type: "note",
            text: "PromptQuorum has not tested Selene hands-on; this review is based on published sources."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Selene",
        content: [
          "**Download Selene from the website or the GitHub releases page.** The 0.3.4 release lists a disk image for Apple Silicon, a disk image for Intel Macs and a Windows installer; the newer 0.3.5 release has no files attached."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[selene.engineer](https://selene.engineer)"
          },
          {
            Item: "Downloads",
            Link: "[Selene releases](https://github.com/ogkai11/selene/releases)"
          },
          {
            Item: "Source code",
            Link: "[Selene on GitHub](https://github.com/ogkai11/selene)"
          },
          {
            Item: "Licence file",
            Link: "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            Item: "Release notes 0.3.5",
            Link: "[Release notes 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "The website's download buttons point to release 0.3.4 under the former repository name tercumantanumut/selene, which GitHub redirects to ogkai11/selene. The README calls the macOS and Windows installers signed; PromptQuorum did not check the signatures."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Selene"
        ],
        rows: [
          {
            Attribute: "Version",
            Selene: "0.3.5 (latest release)"
          },
          {
            Attribute: "Installers",
            Selene: "Attached to 0.3.4 (16 April 2026)"
          },
          {
            Attribute: "Released",
            Selene: "25 April 2026"
          },
          {
            Attribute: "Last commit on main",
            Selene: "13 November 2026"
          },
          {
            Attribute: "Licence",
            Selene: "MIT"
          },
          {
            Attribute: "Platform",
            Selene: "macOS, Windows"
          },
          {
            Attribute: "Price",
            Selene: "None listed on the website"
          },
          {
            Attribute: "Built with",
            Selene: "Electron"
          },
          {
            Attribute: "Maintenance",
            Selene: "README: no longer maintained"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "What Selene Does",
        content: [
          "**Selene is an agent-first desktop app that, according to its README, combines chat, coding, browser control, image generation and messaging channels.** The maker describes it as running AI on your machine, with a choice between local and cloud for each part.",
          "The listed modes are Selene Dev (git staging, diffs and pull requests, an agent-controlled Chromium browser), Selene Fun (voice input, a 3D avatar with lip-sync, scheduled assistants and memory you approve) and a Design Workspace for generating UI components. The website lists a team mode, Selene Work, as coming soon.",
          "The README names WhatsApp, Telegram, Slack and Discord as channels where agents can be connected, and lists MCP support, skills, plugins, hooks and scheduled tasks."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI and Limits",
        content: [
          "**According to its README, Selene can use local models, but chat answers come from whichever provider or model server you connect.**"
        ],
        columns: [
          "Item",
          "What the maker says",
          "Limit"
        ],
        rows: [
          {
            Item: "Chat models",
            "What the maker says": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            Limit: "Cloud providers receive your messages"
          },
          {
            Item: "Model servers",
            "What the maker says": "Ollama: any local model; vLLM: self-hosted",
            Limit: "You run the server yourself"
          },
          {
            Item: "Embeddings",
            "What the maker says": "ONNX Runtime and LanceDB, stored locally",
            Limit: "Maker claim"
          },
          {
            Item: "Voice and images",
            "What the maker says": "A cloud or a local option for each",
            Limit: "Chosen in the settings"
          },
          {
            Item: "Channels",
            "What the maker says": "WhatsApp, Telegram, Slack, Discord",
            Limit: "Third-party accounts involved"
          },
          {
            Item: "Maintenance",
            "What the maker says": "No longer maintained, per README",
            Limit: "No updates promised"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        content: [
          "**Connect an agent to a chat app, then message it from your phone.** The README lists these setups."
        ],
        items: [
          "WhatsApp: scan a QR code; messages, voice notes and attachments.",
          "Telegram: paste a bot token; voice bubbles and buttons.",
          "Slack: Socket Mode; files and threads.",
          "Discord: paste a bot token; threads and buttons.",
          "The scheduler delivers cron, interval or one-time tasks to a connected channel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Search results look wrong after a change of embeddings: reindex from Settings, per the README.",
          "An MCP server fails with ENOENT: reinstall from the latest disk image or installer, per the README.",
          "The 0.3.5 release has no files attached: download the installer from 0.3.4."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The README says your data stays on your device, but it also describes cloud options, and PromptQuorum found no privacy policy.**"
        ],
        items: [
          "The README says: \"Your data stays on your device.\" It also says each part of the app lets you pick between local and cloud, so what leaves the device depends on your settings.",
          "Cloud providers you connect, such as Anthropic, OpenAI or OpenRouter, receive the messages you send them; the same applies to cloud voice and image options.",
          "Connecting WhatsApp, Telegram, Slack or Discord gives the app access to the conversations of those accounts; check each service's terms before connecting a personal or work account. This is not legal advice.",
          "No privacy policy, terms, imprint or company name was found on the website or in the README.",
          "The maker says it no longer maintains the project, so PromptQuorum cannot say whether security fixes will follow."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene vs. Alternatives",
        content: [
          "These desktop chat clients are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Licence"
        ],
        rows: [
          {
            Tool: "Selene",
            "Pick it when": "You want an MIT-licensed agent app, unmaintained per README",
            Licence: "MIT"
          },
          {
            Tool: "[5ire](/power-local-llm/5ire-review)",
            "Pick it when": "You want a desktop MCP client with a knowledge base",
            Licence: "Apache 2.0, modified"
          },
          {
            Tool: "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want a desktop chat client with MCP support",
            Licence: "Apache 2.0"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want document chat with built-in workspaces",
            Licence: "MIT"
          },
          {
            Tool: "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want a client that can also run models itself",
            Licence: "Apache 2.0 variant"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "What does Selene cost?",
            a: "The website lists no price, and the repository is MIT-licensed, so the maker publishes the source code openly. Cloud providers bill separately when you use your own API key."
          },
          {
            q: "Is Selene still maintained?",
            a: "According to its README, no: it says Selene is no longer maintained unless anyone wants to update it. The last commit on the main branch is from 13 November 2026, and the latest release, 0.3.5, is from 25 April 2026."
          },
          {
            q: "Can Selene run with local models?",
            a: "The README lists Ollama (any local model) and vLLM (self-hosted inference) and says Selene can run fully offline when you pick the local options."
          },
          {
            q: "Which platforms does Selene support?",
            a: "macOS (Apple Silicon and Intel) and Windows; the 0.3.4 release attaches two disk images and a Windows installer. No Linux, iPhone or Android build was found."
          },
          {
            q: "Who makes Selene?",
            a: "The LICENSE file names tercumantanumut, and GitHub shows the repository under the account ogkai11, to which the former name redirects. No company, address or country is stated on the website or in the repository."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Selene suits people who want to read the source of an MIT-licensed desktop agent app with Ollama support and messaging-channel connectors, and who accept the maker's note that it is no longer maintained.",
          "The reservations: the maker says it is no longer maintained, no privacy policy, terms or company name was found, and the newest release has no installers attached."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README and licence file.",
          "[Releases](https://github.com/ogkai11/selene/releases) — Release history and assets.",
          "[Release notes 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — Changes in the latest release.",
          "[Website](https://selene.engineer) — Features, platforms and integrations.",
          "[Commit history](https://github.com/ogkai11/selene/commits/main) — Date of the maintenance note in the README."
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
    nugget: {
      angle: "local or cloud choice for chat, embeddings, voice and images",
      fact: "According to the README, chat, embeddings, voice and images each offer a local or a cloud option.",
      sourceUrl: "https://github.com/ogkai11/selene",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-de.webp",
    title: "Selene Rezension: Desktop-KI-Agenten-App mit Ollama-Unterstützung unter MIT-Lizenz",
    seoTitle: "Selene Rezension: Desktop-KI-Agenten unter MIT-Lizenz",
    intro: "Selene ist eine Open-Source-Desktop-App für macOS und Windows, die laut ihrem Entwickler KI-Agenten auf Ihrem Rechner ausführt, mit Ollama und Cloud-Anbietern als Modellquellen. Die Rezension behandelt Lizenz, lokale und Cloud-Optionen sowie den Hinweis des Entwicklers, dass das Projekt nicht mehr gepflegt wird.",
    metaDescription: "Selene: Desktop-KI-Agenten-App für macOS und Windows unter MIT-Lizenz. Laut README je lokal oder Cloud für Chat, Embeddings, Sprache und Bilder.",
    twitterDescription: "Selene: Desktop-KI-Agenten-App für macOS und Windows unter MIT-Lizenz. Laut README je lokal oder Cloud für Chat, Embeddings, Sprache und Bilder.",
    audience: "Menschen, die vor der Installation Lizenz, Modelloptionen und Pflegestatus einer Open-Source-Desktop-Agenten-App prüfen möchten und akzeptieren, dass der Entwickler sie nach eigener Angabe nicht mehr pflegt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "selene test",
      "selene ki agent",
      "selene desktop app",
      "selene ollama",
      "selene open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene ist eine Desktop-KI-Agenten-App für macOS und Windows unter MIT-Lizenz, die laut ihrem Entwickler die Wahl zwischen lokaler und Cloud-Variante für Chat, Embeddings, Sprache und Bilder bietet.** Sie unterstützt Ollama und mehrere Cloud-Anbieter. Laut README wird das Projekt nicht mehr gepflegt.",
    quickAnswerTop: {
      de: {
        question: "Führt Selene KI auf meinem eigenen Rechner aus?",
        answer: "Laut README teilweise und nach Wahl: Chat, Embeddings, Sprache und Bilder bieten jeweils eine lokale oder eine Cloud-Option, und nach Angabe des Entwicklers kann Selene vollständig offline laufen. Für lokale Chat-Modelle nennt das README Ollama und vLLM; ein Cloud-Anbieter erhält Ihre Nachrichten, wenn Sie ihn wählen. Das README sagt außerdem, dass das Projekt nicht mehr gepflegt wird.",
        bullets: [
          "MIT-Lizenz; die Website nennt keinen Preis, und Cloud-Anbieter rechnen mit Ihrem eigenen Schlüssel separat ab.",
          "macOS (Apple Silicon und Intel) und Windows; Installationsdateien hängen am Release 0.3.4.",
          "Neuestes Release: 0.3.5 vom 25. April 2026; letzter Commit auf dem Hauptzweig am 13. November 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Selene holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-selene"
      },
      {
        label: "KI und Grenzen",
        anchor: "ai-and-limits"
      },
      {
        label: "So nutzen Sie es",
        anchor: "usage"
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
            text: "Selene ist eine Open-Source-Desktop-KI-Agenten-App unter MIT-Lizenz, die laut ihrem Entwickler mit lokalen Modellen über Ollama oder mit Cloud-Anbietern laufen kann; laut README wird sie nicht mehr gepflegt."
          },
          {
            type: "plain-terms",
            text: "Sie installieren eine Desktop-App, fügen einen Modellanbieter oder Ollama hinzu und chatten oder lassen Agenten an Code, Browseraufgaben und geplanten Jobs arbeiten. Nach Angabe des Entwicklers lassen sich Agenten auch mit WhatsApp, Telegram, Slack und Discord verbinden. Im README vom 13. November 2026 schreibt der Entwickler, das Projekt werde nicht mehr gepflegt, außer jemand anderes wolle es weiterführen."
          }
        ],
        items: [
          "Lizenz: MIT laut LICENSE-Datei des Repositorys; die Website nennt keinen Preis, und Cloud-Anbieter rechnen separat ab.",
          "Lokal und Cloud: Laut README bieten Chat, Embeddings, Sprache und Bilder jeweils eine lokale oder eine Cloud-Option; für lokale Modelle sind Ollama und vLLM genannt.",
          "Modi: Selene Dev (Git, Diffs, Pull Requests, integrierter Browser) und Selene Fun (Sprache, 3D-Avatar, Gedächtnis); die Website nennt Selene Work als „bald verfügbar“.",
          "Pflege: Laut README wird Selene nicht mehr gepflegt, außer jemand will es aktualisieren; der Entwickler nutzt nach eigener Angabe jetzt andere Werkzeuge.",
          "Neuestes Release: 0.3.5 (25. April 2026, ohne Installationsdateien); die Installer hängen an 0.3.4 (16. April 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "Das README des Entwicklers (13. November 2026) sagt, Selene werde nicht mehr gepflegt, außer jemand anderes wolle es aktualisieren. Der letzte Commit auf dem Hauptzweig stammt vom 13. November 2026, das neueste Release 0.3.5 vom 25. April 2026. Prüfen Sie, ob die App mit Ihren Anbietern und Ihrem System noch funktioniert, bevor Sie sich darauf verlassen."
          },
          {
            type: "note",
            text: "PromptQuorum hat Selene nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Selene bekommen",
        content: [
          "**Laden Sie Selene von der Website oder der GitHub-Release-Seite herunter.** Das Release 0.3.4 listet ein Disk-Image für Apple Silicon, eines für Intel-Macs und einen Windows-Installer; am neueren Release 0.3.5 hängen keine Dateien."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[selene.engineer](https://selene.engineer)"
          },
          {
            Angebot: "Downloads",
            Link: "[Selene-Releases](https://github.com/ogkai11/selene/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Selene auf GitHub](https://github.com/ogkai11/selene)"
          },
          {
            Angebot: "Lizenzdatei",
            Link: "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            Angebot: "Release-Notizen 0.3.5",
            Link: "[Release-Notizen 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "Die Download-Schaltflächen der Website verweisen auf das Release 0.3.4 unter dem früheren Repository-Namen tercumantanumut/selene, den GitHub auf ogkai11/selene umleitet. Das README nennt die macOS- und Windows-Installer signiert; PromptQuorum hat die Signaturen nicht geprüft."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Selene"
        ],
        rows: [
          {
            Merkmal: "Version",
            Selene: "0.3.5 (neuestes Release)"
          },
          {
            Merkmal: "Installer",
            Selene: "An 0.3.4 angehängt (16. April 2026)"
          },
          {
            Merkmal: "Veröffentlicht",
            Selene: "25. April 2026"
          },
          {
            Merkmal: "Letzter Commit auf main",
            Selene: "13. November 2026"
          },
          {
            Merkmal: "Lizenz",
            Selene: "MIT"
          },
          {
            Merkmal: "Plattform",
            Selene: "macOS, Windows"
          },
          {
            Merkmal: "Preis",
            Selene: "Auf der Website keiner genannt"
          },
          {
            Merkmal: "Gebaut mit",
            Selene: "Electron"
          },
          {
            Merkmal: "Pflege",
            Selene: "README: nicht mehr gepflegt"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Was Selene kann",
        content: [
          "**Selene ist eine Agent-zuerst-Desktop-App, die laut README Chat, Programmieren, Browsersteuerung, Bilderzeugung und Messaging-Kanäle verbindet.** Der Entwickler beschreibt sie als KI auf Ihrem Rechner, mit der Wahl zwischen lokal und Cloud für jeden Teil.",
          "Genannte Modi sind Selene Dev (Git-Staging, Diffs und Pull Requests, ein vom Agenten gesteuerter Chromium-Browser), Selene Fun (Spracheingabe, 3D-Avatar mit Lippensynchronisation, geplante Assistenten und von Ihnen bestätigtes Gedächtnis) und ein Design Workspace zum Erzeugen von UI-Komponenten. Die Website nennt einen Teammodus, Selene Work, als „bald verfügbar“.",
          "Das README nennt WhatsApp, Telegram, Slack und Discord als Kanäle, mit denen sich Agenten verbinden lassen, und listet MCP-Unterstützung, Skills, Plugins, Hooks und geplante Aufgaben."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI und Grenzen",
        content: [
          "**Laut README kann Selene lokale Modelle nutzen, doch die Chat-Antworten kommen vom Anbieter oder Modellserver, den Sie verbinden.**"
        ],
        columns: [
          "Punkt",
          "Laut Entwickler",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Chat-Modelle",
            "Laut Entwickler": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            Grenze: "Cloud-Anbieter erhalten Ihre Nachrichten"
          },
          {
            Punkt: "Modellserver",
            "Laut Entwickler": "Ollama: jedes lokale Modell; vLLM: selbst gehostet",
            Grenze: "Server betreiben Sie selbst"
          },
          {
            Punkt: "Embeddings",
            "Laut Entwickler": "ONNX Runtime und LanceDB, lokal gespeichert",
            Grenze: "Angabe des Entwicklers"
          },
          {
            Punkt: "Sprache und Bilder",
            "Laut Entwickler": "Je eine Cloud- oder lokale Option",
            Grenze: "Wahl in den Einstellungen"
          },
          {
            Punkt: "Kanäle",
            "Laut Entwickler": "WhatsApp, Telegram, Slack, Discord",
            Grenze: "Konten von Drittanbietern beteiligt"
          },
          {
            Punkt: "Pflege",
            "Laut Entwickler": "Laut README nicht mehr gepflegt",
            Grenze: "Keine Updates zugesagt"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        content: [
          "**Verbinden Sie einen Agenten mit einer Chat-App und schreiben Sie ihm vom Handy.** Das README nennt folgende Wege."
        ],
        items: [
          "WhatsApp: QR-Code scannen; Nachrichten, Sprachnachrichten und Anhänge.",
          "Telegram: Bot-Token einfügen; Sprachblasen und Schaltflächen.",
          "Slack: Socket Mode; Dateien und Threads.",
          "Discord: Bot-Token einfügen; Threads und Schaltflächen.",
          "Der Planer liefert Cron-, Intervall- oder Einmalaufgaben an einen verbundenen Kanal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Nach einem Embedding-Wechsel passen die Treffer nicht: laut README in den Einstellungen neu indexieren.",
          "Ein MCP-Server scheitert mit ENOENT: laut README aus dem neuesten DMG oder Installer neu installieren.",
          "Am Release 0.3.5 hängen keine Dateien: Installer von 0.3.4 laden."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut README bleiben Ihre Daten auf Ihrem Gerät, doch es beschreibt auch Cloud-Optionen, und PromptQuorum fand keine Datenschutzerklärung.**"
        ],
        items: [
          "Das README sagt: „Your data stays on your device.“ Es sagt auch, jeder Teil der App lasse die Wahl zwischen lokal und Cloud; was das Gerät verlässt, hängt also von Ihren Einstellungen ab.",
          "Cloud-Anbieter, die Sie verbinden, etwa Anthropic, OpenAI oder OpenRouter, erhalten die Nachrichten, die Sie ihnen senden; dasselbe gilt für Cloud-Optionen bei Sprache und Bildern.",
          "Wenn Sie WhatsApp, Telegram, Slack oder Discord verbinden, erhält die App Zugriff auf die Unterhaltungen dieser Konten; prüfen Sie vorher die Bedingungen des jeweiligen Dienstes. Das ist keine Rechtsberatung.",
          "Weder auf der Website noch im README finden sich Datenschutzerklärung, Nutzungsbedingungen, Impressum oder Firmenname.",
          "Der Entwickler sagt, er pflege das Projekt nicht mehr; PromptQuorum kann daher nicht sagen, ob Sicherheitskorrekturen folgen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene im Vergleich",
        content: [
          "Diese Desktop-Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Lizenz"
        ],
        rows: [
          {
            Tool: "Selene",
            "Wählen, wenn": "MIT-Agenten-App, laut README nicht gepflegt",
            Lizenz: "MIT"
          },
          {
            Tool: "[5ire](/de/power-local-llm/5ire-review)",
            "Wählen, wenn": "Desktop-MCP-Client mit Wissensbasis",
            Lizenz: "Apache 2.0, modifiziert"
          },
          {
            Tool: "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen, wenn": "Desktop-Chat-Client mit MCP-Unterstützung",
            Lizenz: "Apache 2.0"
          },
          {
            Tool: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Wählen, wenn": "Dokumenten-Chat mit eingebauten Workspaces",
            Lizenz: "MIT"
          },
          {
            Tool: "[Jan](/de/power-local-llm/jan-review)",
            "Wählen, wenn": "Client, der Modelle auch selbst ausführt",
            Lizenz: "Apache 2.0 (Variante)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Was kostet Selene?",
            a: "Die Website nennt keinen Preis, und das Repository steht unter der MIT-Lizenz; der Entwickler veröffentlicht den Quellcode also offen. Cloud-Anbieter rechnen separat ab, wenn Sie Ihren eigenen API-Schlüssel nutzen."
          },
          {
            q: "Wird Selene noch gepflegt?",
            a: "Laut README nicht: Dort steht, Selene werde nicht mehr gepflegt, außer jemand wolle es aktualisieren. Der letzte Commit auf dem Hauptzweig stammt vom 13. November 2026, das neueste Release 0.3.5 vom 25. April 2026."
          },
          {
            q: "Läuft Selene mit lokalen Modellen?",
            a: "Das README nennt Ollama (jedes lokale Modell) und vLLM (selbst gehostete Inferenz) und sagt, Selene könne vollständig offline laufen, wenn Sie die lokalen Optionen wählen."
          },
          {
            q: "Welche Plattformen unterstützt Selene?",
            a: "macOS (Apple Silicon und Intel) und Windows; am Release 0.3.4 hängen zwei Disk-Images und ein Windows-Installer. Eine Linux-, iPhone- oder Android-Version wurde nicht gefunden."
          },
          {
            q: "Wer steht hinter Selene?",
            a: "Die LICENSE-Datei nennt tercumantanumut, und GitHub führt das Repository unter dem Konto ogkai11, auf das der frühere Name weiterleitet. Website und Repository nennen weder Firma noch Adresse noch Land."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Selene passt zu Menschen, die den Quellcode einer Desktop-Agenten-App unter MIT-Lizenz mit Ollama-Unterstützung und Messaging-Anbindung lesen möchten und den Hinweis des Entwicklers akzeptieren, dass sie nicht mehr gepflegt wird.",
          "Die Vorbehalte: Der Entwickler sagt, sie werde nicht mehr gepflegt, es wurden weder Datenschutzerklärung, Nutzungsbedingungen noch Firmenname gefunden, und am neuesten Release hängen keine Installer."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README und Lizenzdatei.",
          "[Releases](https://github.com/ogkai11/selene/releases) — Release-Verlauf und Dateien.",
          "[Release-Notizen 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — Änderungen im neuesten Release.",
          "[Website](https://selene.engineer) — Funktionen, Plattformen und Integrationen.",
          "[Commit-Verlauf](https://github.com/ogkai11/selene/commits/main) — Datum des Pflegehinweises im README."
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-es.webp",
    title: "Reseña de Selene: app de agentes de IA de escritorio con Ollama y licencia MIT",
    seoTitle: "Reseña de Selene: app de agentes de IA, licencia MIT",
    intro: "Selene es una app de escritorio de código abierto para macOS y Windows que, según su autor, ejecuta agentes de IA en tu equipo, con Ollama y proveedores en la nube como fuentes de modelos. Esta reseña cubre la licencia, las opciones locales y en la nube y la nota del autor de que el proyecto ya no se mantiene.",
    metaDescription: "Selene: app de agentes de IA para macOS y Windows con licencia MIT. Según su README, local o nube para chat, embeddings, voz e imágenes.",
    twitterDescription: "Selene: app de agentes de IA para macOS y Windows con licencia MIT. Según su README, local o nube para chat, embeddings, voz e imágenes.",
    audience: "Personas que quieren revisar la licencia, las opciones de modelos y el estado de mantenimiento de una app de agentes de escritorio de código abierto antes de instalarla, y que aceptan que su autor dice que ya no se mantiene.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "reseña selene",
      "selene agente ia",
      "selene app de escritorio",
      "selene ollama",
      "selene código abierto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene es una app de agentes de IA de escritorio con licencia MIT para macOS y Windows que, según su autor, permite elegir entre opciones locales y en la nube para el chat, los embeddings, la voz y las imágenes.** Admite Ollama y varios proveedores en la nube. El README indica que el proyecto ya no se mantiene.",
    quickAnswerTop: {
      es: {
        question: "¿Selene ejecuta la IA en mi propio equipo?",
        answer: "Según su README, en parte y a tu elección: el chat, los embeddings, la voz y las imágenes ofrecen cada uno una opción local o en la nube, y el autor dice que puede funcionar totalmente sin conexión. Para los modelos de chat locales, el README cita Ollama y vLLM; un proveedor en la nube recibe tus mensajes si lo eliges. El README también dice que el proyecto ya no se mantiene.",
        bullets: [
          "Licencia MIT; el sitio web no indica precio y los proveedores en la nube facturan aparte con tu propia clave.",
          "macOS (Apple Silicon e Intel) y Windows; los instaladores están en la versión 0.3.4.",
          "Última versión: 0.3.5, publicada el 25 de abril de 2026; último commit en la rama principal el 13 de noviembre de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Selene",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-selene"
      },
      {
        label: "IA y límites",
        anchor: "ai-and-limits"
      },
      {
        label: "Cómo se usa",
        anchor: "usage"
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
            text: "Selene es una app de agentes de IA de escritorio de código abierto con licencia MIT que, según su autor, puede funcionar con modelos locales mediante Ollama o con proveedores en la nube; su README dice que ya no se mantiene."
          },
          {
            type: "plain-terms",
            text: "Instalas una app de escritorio, añades un proveedor de modelos u Ollama, y chateas o dejas que los agentes trabajen en código, tareas de navegador y trabajos programados. El autor dice que los agentes también se pueden conectar a WhatsApp, Telegram, Slack y Discord. En su README del 13 de noviembre de 2026, el autor dice que el proyecto ya no se mantiene salvo que otra persona quiera actualizarlo."
          }
        ],
        items: [
          "Licencia: MIT, según el archivo LICENSE del repositorio; el sitio web no indica precio y los proveedores en la nube facturan aparte.",
          "Local y nube: según el README, el chat, los embeddings, la voz y las imágenes ofrecen cada uno una opción local o en la nube; para modelos locales se citan Ollama y vLLM.",
          "Modos: Selene Dev (git, diffs, pull requests, navegador integrado) y Selene Fun (voz, avatar 3D, memoria); el sitio web indica Selene Work como próximamente.",
          "Mantenimiento: el README dice que Selene ya no se mantiene salvo que alguien quiera actualizarlo, y que el autor usa ahora otras herramientas.",
          "Última versión: 0.3.5 (25 de abril de 2026, sin instaladores adjuntos); los instaladores están en la 0.3.4 (16 de abril de 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "El README del autor (13 de noviembre de 2026) dice que Selene ya no se mantiene salvo que otra persona quiera actualizarla. El último commit en la rama principal es del 13 de noviembre de 2026 y la última versión, la 0.3.5, del 25 de abril de 2026. Comprueba que la app siga funcionando con tus proveedores y tu sistema antes de depender de ella."
          },
          {
            type: "note",
            text: "PromptQuorum no ha probado Selene en la práctica; esta reseña se basa en fuentes publicadas."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Selene",
        content: [
          "**Descarga Selene desde el sitio web o la página de versiones de GitHub.** La versión 0.3.4 incluye una imagen de disco para Apple Silicon, otra para Mac Intel y un instalador de Windows; la versión más reciente, la 0.3.5, no tiene archivos adjuntos."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[selene.engineer](https://selene.engineer)"
          },
          {
            Elemento: "Descargas",
            Enlace: "[Versiones de Selene](https://github.com/ogkai11/selene/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Selene en GitHub](https://github.com/ogkai11/selene)"
          },
          {
            Elemento: "Archivo de licencia",
            Enlace: "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            Elemento: "Notas de la versión 0.3.5",
            Enlace: "[Notas de la versión 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "Los botones de descarga del sitio web apuntan a la versión 0.3.4 con el antiguo nombre de repositorio tercumantanumut/selene, que GitHub redirige a ogkai11/selene. El README califica de firmados los instaladores de macOS y Windows; PromptQuorum no comprobó las firmas."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Selene"
        ],
        rows: [
          {
            Atributo: "Versión",
            Selene: "0.3.5 (última versión)"
          },
          {
            Atributo: "Instaladores",
            Selene: "Adjuntos a la 0.3.4 (16 de abril de 2026)"
          },
          {
            Atributo: "Publicada",
            Selene: "25 de abril de 2026"
          },
          {
            Atributo: "Último commit en main",
            Selene: "13 de noviembre de 2026"
          },
          {
            Atributo: "Licencia",
            Selene: "MIT"
          },
          {
            Atributo: "Plataforma",
            Selene: "macOS, Windows"
          },
          {
            Atributo: "Precio",
            Selene: "No indicado en el sitio web"
          },
          {
            Atributo: "Creado con",
            Selene: "Electron"
          },
          {
            Atributo: "Mantenimiento",
            Selene: "README: ya no se mantiene"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Qué hace Selene",
        content: [
          "**Selene es una app de escritorio centrada en agentes que, según su README, combina chat, programación, control del navegador, generación de imágenes y canales de mensajería.** El autor la describe como IA que se ejecuta en tu equipo, con la opción de elegir entre local y nube para cada parte.",
          "Los modos indicados son Selene Dev (git, diffs y pull requests, un navegador Chromium controlado por el agente), Selene Fun (entrada de voz, avatar 3D con sincronización labial, asistentes programados y memoria que tú apruebas) y un Design Workspace para generar componentes de interfaz. El sitio web indica un modo de equipo, Selene Work, como próximamente.",
          "El README cita WhatsApp, Telegram, Slack y Discord como canales a los que se pueden conectar los agentes, y menciona compatibilidad con MCP, skills, plugins, hooks y tareas programadas."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA y límites",
        content: [
          "**Según el README, Selene puede usar modelos locales, pero las respuestas del chat vienen del proveedor o servidor de modelos que conectes.**"
        ],
        columns: [
          "Elemento",
          "Según el autor",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos de chat",
            "Según el autor": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            "Límite": "Los proveedores en la nube reciben tus mensajes"
          },
          {
            Elemento: "Servidores de modelos",
            "Según el autor": "Ollama: cualquier modelo local; vLLM: autoalojado",
            "Límite": "El servidor lo gestionas tú"
          },
          {
            Elemento: "Embeddings",
            "Según el autor": "ONNX Runtime y LanceDB, guardados en local",
            "Límite": "Afirmación del autor"
          },
          {
            Elemento: "Voz e imágenes",
            "Según el autor": "Una opción en la nube o local para cada una",
            "Límite": "Se elige en los ajustes"
          },
          {
            Elemento: "Canales",
            "Según el autor": "WhatsApp, Telegram, Slack, Discord",
            "Límite": "Intervienen cuentas de terceros"
          },
          {
            Elemento: "Mantenimiento",
            "Según el autor": "Ya no se mantiene, según el README",
            "Límite": "No se prometen actualizaciones"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        content: [
          "**Conecta un agente a una app de chat y escríbele desde el móvil.** El README indica estas configuraciones."
        ],
        items: [
          "WhatsApp: escanea un código QR; mensajes, notas de voz y adjuntos.",
          "Telegram: pega un token de bot; globos de voz y botones.",
          "Slack: Socket Mode; archivos e hilos.",
          "Discord: pega un token de bot; hilos y botones.",
          "El programador envía tareas cron, periódicas o únicas a un canal conectado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Resultados raros tras cambiar de embeddings: reindexa desde los ajustes, según el README.",
          "Un servidor MCP falla con ENOENT: reinstala desde la última imagen de disco o instalador, según el README.",
          "La versión 0.3.5 no tiene archivos adjuntos: descarga el instalador de la 0.3.4."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El README dice que tus datos se quedan en tu dispositivo, pero también describe opciones en la nube, y PromptQuorum no encontró una política de privacidad.**"
        ],
        items: [
          "El README dice: «Your data stays on your device.» También dice que cada parte de la app permite elegir entre local y nube, así que lo que sale del dispositivo depende de tus ajustes.",
          "Los proveedores en la nube que conectes, como Anthropic, OpenAI u OpenRouter, reciben los mensajes que les envíes; lo mismo vale para las opciones de voz e imágenes en la nube.",
          "Conectar WhatsApp, Telegram, Slack o Discord da a la app acceso a las conversaciones de esas cuentas; revisa los términos de cada servicio antes de conectar una cuenta personal o de trabajo. Esto no es asesoramiento jurídico.",
          "Ni el sitio web ni el README muestran política de privacidad, términos, aviso legal ni nombre de empresa.",
          "El autor dice que ya no mantiene el proyecto, así que PromptQuorum no puede decir si llegarán correcciones de seguridad."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene frente a alternativas",
        content: [
          "Estos clientes de chat de escritorio también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Licencia"
        ],
        rows: [
          {
            Herramienta: "Selene",
            "Elígela cuando": "App de agentes MIT, sin mantenimiento según el README",
            Licencia: "MIT"
          },
          {
            Herramienta: "[5ire](/es/power-local-llm/5ire-review)",
            "Elígela cuando": "Cliente MCP de escritorio con base de conocimiento",
            Licencia: "Apache 2.0 modificada"
          },
          {
            Herramienta: "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela cuando": "Cliente de chat de escritorio con MCP",
            Licencia: "Apache 2.0"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela cuando": "Chat con documentos y espacios de trabajo",
            Licencia: "MIT"
          },
          {
            Herramienta: "[Jan](/es/power-local-llm/jan-review)",
            "Elígela cuando": "Cliente que también ejecuta modelos por sí mismo",
            Licencia: "Apache 2.0 (variante)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cuánto cuesta Selene?",
            a: "El sitio web no indica precio y el repositorio tiene licencia MIT, así que el autor publica el código fuente de forma abierta. Los proveedores en la nube facturan aparte si usas tu propia clave de API."
          },
          {
            q: "¿Se sigue manteniendo Selene?",
            a: "Según su README, no: dice que Selene ya no se mantiene salvo que alguien quiera actualizarla. El último commit en la rama principal es del 13 de noviembre de 2026 y la última versión, la 0.3.5, del 25 de abril de 2026."
          },
          {
            q: "¿Puede Selene funcionar con modelos locales?",
            a: "El README cita Ollama (cualquier modelo local) y vLLM (inferencia autoalojada) y dice que Selene puede funcionar totalmente sin conexión si eliges las opciones locales."
          },
          {
            q: "¿Qué plataformas admite Selene?",
            a: "macOS (Apple Silicon e Intel) y Windows; la versión 0.3.4 incluye dos imágenes de disco y un instalador de Windows. No se encontró versión para Linux, iPhone ni Android."
          },
          {
            q: "¿Quién hace Selene?",
            a: "El archivo LICENSE nombra a tercumantanumut y GitHub muestra el repositorio en la cuenta ogkai11, a la que redirige el nombre anterior. Ni el sitio ni el repositorio indican empresa, dirección o país."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Selene encaja con quienes quieren leer el código de una app de agentes de escritorio con licencia MIT, compatible con Ollama y con conectores de mensajería, y aceptan la nota del autor de que ya no se mantiene.",
          "Las reservas: el autor dice que ya no se mantiene, no se encontró política de privacidad, términos ni nombre de empresa, y la versión más reciente no tiene instaladores adjuntos."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README y archivo de licencia.",
          "[Versiones](https://github.com/ogkai11/selene/releases) — Historial de versiones y archivos.",
          "[Notas de la versión 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — Cambios de la última versión.",
          "[Sitio web](https://selene.engineer) — Funciones, plataformas e integraciones.",
          "[Historial de commits](https://github.com/ogkai11/selene/commits/main) — Fecha de la nota de mantenimiento del README."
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-fr.webp",
    title: "Avis sur Selene : application d’agents IA de bureau avec Ollama et licence MIT",
    seoTitle: "Avis sur Selene : agents IA de bureau, licence MIT",
    intro: "Selene est une application de bureau open source pour macOS et Windows qui, selon son auteur, exécute des agents IA sur votre machine, avec Ollama et des fournisseurs cloud comme sources de modèles. Cet article couvre la licence, les options locales et cloud, et la note de l’auteur indiquant que le projet n’est plus maintenu.",
    metaDescription: "Selene : appli d’agents IA pour macOS et Windows sous licence MIT. Selon le README, local ou cloud au choix pour chat, embeddings, voix et images.",
    twitterDescription: "Selene : appli d’agents IA pour macOS et Windows sous licence MIT. Selon le README, local ou cloud au choix pour chat, embeddings, voix et images.",
    audience: "Personnes qui veulent vérifier la licence, les options de modèles et l’état de maintenance d’une application d’agents de bureau open source avant de l’installer, et qui acceptent que son auteur la dise non maintenue.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "test selene",
      "selene agent ia",
      "selene application de bureau",
      "selene ollama",
      "selene open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene est une application d’agents IA de bureau sous licence MIT pour macOS et Windows qui, selon son auteur, laisse choisir entre options locales et cloud pour le chat, les embeddings, la voix et les images.** Elle prend en charge Ollama et plusieurs fournisseurs cloud. Le README indique que le projet n’est plus maintenu.",
    quickAnswerTop: {
      fr: {
        question: "Selene exécute-t-elle l’IA sur mon propre ordinateur ?",
        answer: "Selon son README, en partie et au choix : le chat, les embeddings, la voix et les images proposent chacun une option locale ou cloud, et l’auteur dit qu’elle peut fonctionner entièrement hors ligne. Pour les modèles de chat locaux, le README cite Ollama et vLLM ; un fournisseur cloud reçoit vos messages si vous le choisissez. Le README indique aussi que le projet n’est plus maintenu.",
        bullets: [
          "Licence MIT ; le site n’indique aucun prix et les fournisseurs cloud facturent à part avec votre propre clé.",
          "macOS (Apple Silicon et Intel) et Windows ; les installateurs sont joints à la version 0.3.4.",
          "Dernière version : 0.3.5, publiée le 25 avril 2026 ; dernier commit sur la branche principale le 13 novembre 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Selene",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-selene"
      },
      {
        label: "IA et limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Comment l’utiliser",
        anchor: "usage"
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
            text: "Selene est une application d’agents IA de bureau open source sous licence MIT qui, selon son auteur, peut fonctionner avec des modèles locaux via Ollama ou avec des fournisseurs cloud ; son README indique qu’elle n’est plus maintenue."
          },
          {
            type: "plain-terms",
            text: "Vous installez une application de bureau, ajoutez un fournisseur de modèles ou Ollama, puis discutez ou laissez des agents travailler sur du code, des tâches de navigateur et des tâches planifiées. L’auteur dit que les agents peuvent aussi être reliés à WhatsApp, Telegram, Slack et Discord. Dans son README du 13 novembre 2026, l’auteur indique que le projet n’est plus maintenu, sauf si quelqu’un d’autre veut le reprendre."
          }
        ],
        items: [
          "Licence : MIT, d’après le fichier LICENSE du dépôt ; le site n’indique aucun prix et les fournisseurs cloud facturent à part.",
          "Local et cloud : selon le README, le chat, les embeddings, la voix et les images proposent chacun une option locale ou cloud ; Ollama et vLLM sont cités pour les modèles locaux.",
          "Modes : Selene Dev (git, diffs, pull requests, navigateur intégré) et Selene Fun (voix, avatar 3D, mémoire) ; le site annonce Selene Work comme bientôt disponible.",
          "Maintenance : le README dit que Selene n’est plus maintenue sauf si quelqu’un veut la mettre à jour, et que l’auteur utilise désormais d’autres outils.",
          "Dernière version : 0.3.5 (25 avril 2026, sans installateurs joints) ; les installateurs sont sur la 0.3.4 (16 avril 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "Le README de l’auteur (13 novembre 2026) dit que Selene n’est plus maintenue, sauf si quelqu’un d’autre veut la mettre à jour. Le dernier commit sur la branche principale date du 13 novembre 2026 et la dernière version, la 0.3.5, du 25 avril 2026. Vérifiez que l’application fonctionne encore avec vos fournisseurs et votre système avant de vous y fier."
          },
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Selene en pratique ; cet article repose sur des sources publiées."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Selene",
        content: [
          "**Téléchargez Selene depuis le site web ou la page des versions GitHub.** La version 0.3.4 propose une image disque pour Apple Silicon, une pour les Mac Intel et un installateur Windows ; la version 0.3.5, plus récente, n’a aucun fichier joint."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[selene.engineer](https://selene.engineer)"
          },
          {
            "Élément": "Téléchargements",
            Lien: "[Versions de Selene](https://github.com/ogkai11/selene/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Selene sur GitHub](https://github.com/ogkai11/selene)"
          },
          {
            "Élément": "Fichier de licence",
            Lien: "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            "Élément": "Notes de version 0.3.5",
            Lien: "[Notes de version 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "Les boutons de téléchargement du site pointent vers la version 0.3.4 sous l’ancien nom de dépôt tercumantanumut/selene, que GitHub redirige vers ogkai11/selene. Le README qualifie de signés les installateurs macOS et Windows ; PromptQuorum n’a pas vérifié les signatures."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Selene"
        ],
        rows: [
          {
            "Critère": "Version",
            Selene: "0.3.5 (dernière version)"
          },
          {
            "Critère": "Installateurs",
            Selene: "Joints à la 0.3.4 (16 avril 2026)"
          },
          {
            "Critère": "Publiée le",
            Selene: "25 avril 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            Selene: "13 novembre 2026"
          },
          {
            "Critère": "Licence",
            Selene: "MIT"
          },
          {
            "Critère": "Plateforme",
            Selene: "macOS, Windows"
          },
          {
            "Critère": "Prix",
            Selene: "Aucun indiqué sur le site"
          },
          {
            "Critère": "Conçu avec",
            Selene: "Electron"
          },
          {
            "Critère": "Maintenance",
            Selene: "README : plus maintenue"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Ce que fait Selene",
        content: [
          "**Selene est une application de bureau centrée sur les agents qui, selon son README, réunit chat, programmation, pilotage du navigateur, génération d’images et canaux de messagerie.** L’auteur la décrit comme de l’IA exécutée sur votre machine, avec un choix entre local et cloud pour chaque partie.",
          "Les modes cités sont Selene Dev (indexation git, diffs et pull requests, un navigateur Chromium piloté par l’agent), Selene Fun (entrée vocale, avatar 3D avec synchronisation labiale, assistants planifiés et mémoire que vous validez) et un Design Workspace pour générer des composants d’interface. Le site annonce un mode d’équipe, Selene Work, comme bientôt disponible.",
          "Le README cite WhatsApp, Telegram, Slack et Discord comme canaux auxquels relier les agents, et mentionne la prise en charge de MCP, des skills, des plugins, des hooks et des tâches planifiées."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA et limites",
        content: [
          "**Selon le README, Selene peut utiliser des modèles locaux, mais les réponses du chat viennent du fournisseur ou du serveur de modèles que vous connectez.**"
        ],
        columns: [
          "Élément",
          "Selon l’auteur",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles de chat",
            "Selon l’auteur": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            Limite: "Les fournisseurs cloud reçoivent vos messages"
          },
          {
            "Élément": "Serveurs de modèles",
            "Selon l’auteur": "Ollama : tout modèle local ; vLLM : auto-hébergé",
            Limite: "Vous exploitez le serveur"
          },
          {
            "Élément": "Embeddings",
            "Selon l’auteur": "ONNX Runtime et LanceDB, stockés en local",
            Limite: "Déclaration de l’auteur"
          },
          {
            "Élément": "Voix et images",
            "Selon l’auteur": "Une option cloud ou locale pour chacune",
            Limite: "Choix dans les réglages"
          },
          {
            "Élément": "Canaux",
            "Selon l’auteur": "WhatsApp, Telegram, Slack, Discord",
            Limite: "Comptes de tiers concernés"
          },
          {
            "Élément": "Maintenance",
            "Selon l’auteur": "Plus maintenue, selon le README",
            Limite: "Aucune mise à jour promise"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        content: [
          "**Reliez un agent à une appli de messagerie puis écrivez-lui depuis votre téléphone.** Le README indique ces réglages."
        ],
        items: [
          "WhatsApp : scannez un QR code ; messages, notes vocales et pièces jointes.",
          "Telegram : collez un jeton de bot ; bulles vocales et boutons.",
          "Slack : Socket Mode ; fichiers et fils.",
          "Discord : collez un jeton de bot ; fils et boutons.",
          "Le planificateur envoie des tâches cron, périodiques ou uniques vers un canal connecté."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Résultats incohérents après un changement d’embeddings : réindexez depuis les réglages, d’après le README.",
          "Un serveur MCP échoue avec ENOENT : réinstallez depuis la dernière image disque ou le dernier installateur, d’après le README.",
          "La version 0.3.5 n’a aucun fichier joint : prenez l’installateur de la 0.3.4."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Le README dit que vos données restent sur votre appareil, mais il décrit aussi des options cloud, et PromptQuorum n’a trouvé aucune politique de confidentialité.**"
        ],
        items: [
          "Le README dit : « Your data stays on your device. » Il dit aussi que chaque partie de l’application laisse choisir entre local et cloud ; ce qui quitte l’appareil dépend donc de vos réglages.",
          "Les fournisseurs cloud que vous connectez, comme Anthropic, OpenAI ou OpenRouter, reçoivent les messages que vous leur envoyez ; il en va de même pour les options cloud de voix et d’images.",
          "Relier WhatsApp, Telegram, Slack ou Discord donne à l’application accès aux conversations de ces comptes ; lisez les conditions de chaque service avant de relier un compte personnel ou professionnel. Ceci n’est pas un conseil juridique.",
          "Ni le site ni le README ne présentent de politique de confidentialité, de conditions, de mentions légales ni de nom de société.",
          "L’auteur dit ne plus maintenir le projet ; PromptQuorum ne peut donc pas dire si des correctifs de sécurité suivront."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene face aux alternatives",
        content: [
          "Ces clients de chat de bureau figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Licence"
        ],
        rows: [
          {
            Outil: "Selene",
            "À choisir si": "Appli d’agents MIT, non maintenue selon le README",
            Licence: "MIT"
          },
          {
            Outil: "[5ire](/fr/power-local-llm/5ire-review)",
            "À choisir si": "Client MCP de bureau avec base de connaissances",
            Licence: "Apache 2.0 modifiée"
          },
          {
            Outil: "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Client de chat de bureau avec MCP",
            Licence: "Apache 2.0"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Chat avec documents et espaces de travail",
            Licence: "MIT"
          },
          {
            Outil: "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Client qui exécute aussi les modèles lui-même",
            Licence: "Apache 2.0 (variante)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Combien coûte Selene ?",
            a: "Le site n’indique aucun prix et le dépôt est sous licence MIT ; l’auteur publie donc le code source en accès libre. Les fournisseurs cloud facturent à part si vous utilisez votre propre clé d’API."
          },
          {
            q: "Selene est-elle encore maintenue ?",
            a: "Selon son README, non : il dit que Selene n’est plus maintenue sauf si quelqu’un veut la mettre à jour. Le dernier commit sur la branche principale date du 13 novembre 2026 et la dernière version, la 0.3.5, du 25 avril 2026."
          },
          {
            q: "Selene peut-elle fonctionner avec des modèles locaux ?",
            a: "Le README cite Ollama (tout modèle local) et vLLM (inférence auto-hébergée) et dit que Selene peut fonctionner entièrement hors ligne si vous choisissez les options locales."
          },
          {
            q: "Quelles plateformes Selene prend-elle en charge ?",
            a: "macOS (Apple Silicon et Intel) et Windows ; la version 0.3.4 joint deux images disque et un installateur Windows. Aucune version Linux, iPhone ou Android n’a été trouvée."
          },
          {
            q: "Qui est derrière Selene ?",
            a: "Le fichier LICENSE nomme tercumantanumut et GitHub affiche le dépôt sous le compte ogkai11, vers lequel l’ancien nom redirige. Ni le site ni le dépôt n’indiquent de société, d’adresse ou de pays."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Selene convient aux personnes qui veulent lire le code source d’une application d’agents de bureau sous licence MIT, compatible Ollama et dotée de connecteurs de messagerie, et qui acceptent la note de l’auteur indiquant qu’elle n’est plus maintenue.",
          "Les réserves : l’auteur dit qu’elle n’est plus maintenue, aucune politique de confidentialité, condition ni nom de société n’a été trouvé, et la version la plus récente n’a pas d’installateurs joints."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README et fichier de licence.",
          "[Versions](https://github.com/ogkai11/selene/releases) — Historique des versions et fichiers.",
          "[Notes de version 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — Changements de la dernière version.",
          "[Site web](https://selene.engineer) — Fonctionnalités, plateformes et intégrations.",
          "[Historique des commits](https://github.com/ogkai11/selene/commits/main) — Date de la note de maintenance du README."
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-ja.webp",
    title: "Selene レビュー：Ollama対応、MITライセンスのデスクトップAIエージェントアプリ",
    seoTitle: "Seleneレビュー：デスクトップAIエージェント、MIT",
    intro: "Seleneは、開発者によるとAIエージェントをお使いのマシン上で動かす、macOSとWindows向けのオープンソースのデスクトップアプリです。モデルの入手先はOllamaとクラウドのプロバイダーです。このレビューでは、ライセンス、ローカルとクラウドの選択肢、そして開発者が記したメンテナンス終了の注記を扱います。",
    metaDescription: "SeleneはmacOS・Windows対応のMITライセンスのデスクトップAIエージェントアプリ。READMEによるとチャット、埋め込み、音声、画像はローカルかクラウドを選べます。",
    twitterDescription: "SeleneはmacOS・Windows対応のMITライセンスのデスクトップAIエージェントアプリ。READMEによるとチャット、埋め込み、音声、画像はローカルかクラウドを選べます。",
    audience: "インストール前に、オープンソースのデスクトップエージェントアプリのライセンス、モデルの選択肢、メンテナンス状況を確認したい方。開発者自身がメンテナンスを終了したと述べている点を理解している方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "selene レビュー",
      "selene aiエージェント",
      "selene デスクトップアプリ",
      "selene ollama",
      "selene オープンソース"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SeleneはmacOSとWindows向けのMITライセンスのデスクトップAIエージェントアプリで、開発者によると、チャット・埋め込み・音声・画像のそれぞれでローカルとクラウドを選べます。** Ollamaと複数のクラウドプロバイダーに対応しています。READMEには、プロジェクトのメンテナンスが終了していると書かれています。",
    quickAnswerTop: {
      ja: {
        question: "Seleneはお使いのパソコン上でAIを動かしますか？",
        answer: "READMEによると、一部は、選択次第で可能です。チャット・埋め込み・音声・画像のそれぞれにローカルとクラウドの選択肢があり、開発者は完全オフラインでも動作できるとしています。READMEはローカルのチャットモデル用にOllamaとvLLMを挙げており、クラウドのプロバイダーを選ぶとメッセージがそこへ送られます。READMEにはメンテナンス終了とも書かれています。",
        bullets: [
          "MITライセンス。公式サイトに料金の記載はなく、クラウドのプロバイダーは自分のキーで別途課金されます。",
          "macOS（Apple SiliconとIntel）とWindows。インストーラーはリリース0.3.4に添付されています。",
          "最新リリースは0.3.5（2026年4月25日公開）で、mainブランチの最終コミットは2026年11月13日です。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Seleneの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-selene"
      },
      {
        label: "AIと制約",
        anchor: "ai-and-limits"
      },
      {
        label: "使い方",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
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
            text: "SeleneはMITライセンスのオープンソースのデスクトップAIエージェントアプリで、開発者によるとOllama経由のローカルモデルでもクラウドのプロバイダーでも動作しますが、READMEではメンテナンスが終了しているとされています。"
          },
          {
            type: "plain-terms",
            text: "デスクトップアプリをインストールし、モデルのプロバイダーかOllamaを追加して、チャットをしたり、コード、ブラウザ操作、定期ジョブをエージェントに任せたりします。開発者によると、エージェントはWhatsApp、Telegram、Slack、Discordにも接続できます。2026年11月13日付のREADMEで、開発者は、他の人が更新を引き継がない限りプロジェクトのメンテナンスは行わないと述べています。"
          }
        ],
        items: [
          "ライセンス：リポジトリのLICENSEファイルによるとMIT。公式サイトに料金の記載はなく、クラウドのプロバイダーは別途課金されます。",
          "ローカルとクラウド：READMEによると、チャット・埋め込み・音声・画像のそれぞれにローカルとクラウドの選択肢があり、ローカルモデルにはOllamaとvLLMが挙げられています。",
          "モード：Selene Dev（git、差分、プルリクエスト、内蔵ブラウザ）とSelene Fun（音声、3Dアバター、メモリ）。公式サイトはSelene Workを近日公開としています。",
          "メンテナンス：READMEによると、誰かが更新を引き継がない限りSeleneのメンテナンスは行われず、開発者は現在ほかのツールを使っています。",
          "最新リリース：0.3.5（2026年4月25日、インストーラー添付なし）。インストーラーは0.3.4（2026年4月16日）にあります。"
        ],
        callouts: [
          {
            type: "warning",
            text: "開発者のREADME（2026年11月13日）には、他の人が更新を引き継がない限りSeleneのメンテナンスは行われないと書かれています。mainブランチの最終コミットは2026年11月13日、最新リリースの0.3.5は2026年4月25日のものです。頼る前に、お使いのプロバイダーとシステムで今も動くかを確認してください。"
          },
          {
            type: "note",
            text: "PromptQuorumはSeleneを実機で検証していません。このレビューは公開情報に基づいています。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Seleneを入手する",
        content: [
          "**Seleneは公式サイトまたはGitHubのリリースページから入手できます。** リリース0.3.4にはApple Silicon用とIntel Mac用のディスクイメージ、Windows用インストーラーがありますが、新しい0.3.5には添付ファイルがありません。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[selene.engineer](https://selene.engineer)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Seleneのリリース](https://github.com/ogkai11/selene/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのSelene](https://github.com/ogkai11/selene)"
          },
          {
            "項目": "ライセンスファイル",
            "リンク": "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            "項目": "0.3.5のリリースノート",
            "リンク": "[0.3.5のリリースノート](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "公式サイトのダウンロードボタンは、旧リポジトリ名tercumantanumut/seleneのリリース0.3.4を指しており、GitHubがogkai11/seleneへ転送します。READMEはmacOSとWindowsのインストーラーを署名済みとしていますが、PromptQuorumは署名を確認していません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Selene"
        ],
        rows: [
          {
            "項目": "バージョン",
            Selene: "0.3.5（最新リリース）"
          },
          {
            "項目": "インストーラー",
            Selene: "0.3.4に添付（2026年4月16日）"
          },
          {
            "項目": "公開日",
            Selene: "2026年4月25日"
          },
          {
            "項目": "mainの最終コミット",
            Selene: "2026年11月13日"
          },
          {
            "項目": "ライセンス",
            Selene: "MIT"
          },
          {
            "項目": "対応環境",
            Selene: "macOS、Windows"
          },
          {
            "項目": "料金",
            Selene: "公式サイトに記載なし"
          },
          {
            "項目": "開発基盤",
            Selene: "Electron"
          },
          {
            "項目": "メンテナンス",
            Selene: "README：メンテナンス終了"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Seleneでできること",
        content: [
          "**Seleneはエージェントを中心に据えたデスクトップアプリで、READMEによるとチャット、コーディング、ブラウザ操作、画像生成、メッセージングチャネルをまとめています。** 開発者は、各部分でローカルとクラウドを選べる、お使いのマシン上で動くAIだと説明しています。",
          "挙げられているモードは、Selene Dev（gitのステージング、差分とプルリクエスト、エージェントが操作するChromiumブラウザ）、Selene Fun（音声入力、リップシンク付き3Dアバター、定期実行のアシスタント、承認したものだけ残るメモリ）、UIコンポーネントを生成するDesign Workspaceです。公式サイトはチーム向けのSelene Workを近日公開としています。",
          "READMEは、エージェントを接続できるチャネルとしてWhatsApp、Telegram、Slack、Discordを挙げ、MCP対応、スキル、プラグイン、フック、定期タスクを一覧にしています。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIと制約",
        content: [
          "**READMEによると、Seleneはローカルモデルを使えますが、チャットの応答は接続したプロバイダーやモデルサーバーから返ります。**"
        ],
        columns: [
          "項目",
          "開発者の説明",
          "制約"
        ],
        rows: [
          {
            "項目": "チャットモデル",
            "開発者の説明": "Anthropic、OpenAI、OpenRouter、Ollama、vLLM",
            "制約": "クラウドにメッセージが送られる"
          },
          {
            "項目": "モデルサーバー",
            "開発者の説明": "Ollama：任意のローカルモデル。vLLM：自前運用",
            "制約": "サーバーは自分で運用"
          },
          {
            "項目": "埋め込み",
            "開発者の説明": "ONNX RuntimeとLanceDB、ローカル保存",
            "制約": "開発者の説明"
          },
          {
            "項目": "音声と画像",
            "開発者の説明": "それぞれクラウドかローカルを選択",
            "制約": "設定で選ぶ"
          },
          {
            "項目": "チャネル",
            "開発者の説明": "WhatsApp、Telegram、Slack、Discord",
            "制約": "第三者のアカウントが関わる"
          },
          {
            "項目": "メンテナンス",
            "開発者の説明": "READMEによると終了",
            "制約": "更新の約束なし"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        content: [
          "**エージェントをチャットアプリにつなぎ、スマートフォンからメッセージを送ります。** READMEには次の接続方法があります。"
        ],
        items: [
          "WhatsApp：QRコードをスキャン。メッセージ、ボイスメモ、添付に対応。",
          "Telegram：ボットトークンを貼り付け。音声バブルとボタンに対応。",
          "Slack：Socket Mode。ファイルとスレッドに対応。",
          "Discord：ボットトークンを貼り付け。スレッドとボタンに対応。",
          "スケジューラーはcron、一定間隔、1回限りのタスクを接続先へ届けます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "埋め込みを変えたあと検索がおかしい：READMEによると、設定から再インデックスします。",
          "MCPサーバーがENOENTで失敗する：READMEによると、最新のディスクイメージかインストーラーで再インストールします。",
          "リリース0.3.5にはファイルがありません。インストーラーは0.3.4から入手します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**READMEはデータがお使いの端末にとどまると述べていますが、クラウドの選択肢も記しており、PromptQuorumはプライバシーポリシーを見つけられませんでした。**"
        ],
        items: [
          "READMEには「Your data stays on your device.」とあります。同時に、アプリの各部分でローカルとクラウドを選べるとも書かれているため、端末の外へ出るものは設定次第です。",
          "接続したクラウドのプロバイダー（Anthropic、OpenAI、OpenRouterなど）には、送ったメッセージが届きます。クラウドの音声・画像の選択肢も同様です。",
          "WhatsApp、Telegram、Slack、Discordを接続すると、アプリがそれらのアカウントの会話にアクセスします。個人用や仕事用のアカウントを接続する前に、各サービスの規約を確認してください。これは法的助言ではありません。",
          "公式サイトとREADMEには、プライバシーポリシー、規約、運営者情報、会社名が見当たりません。",
          "開発者はプロジェクトのメンテナンスをやめたと述べているため、セキュリティ修正が出るかどうかはPromptQuorumには分かりません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Seleneと他のツールの比較",
        content: [
          "次のデスクトップ向けチャットクライアントもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "ライセンス"
        ],
        rows: [
          {
            "ツール": "Selene",
            "こんなときに": "MITのエージェントアプリ。READMEでは保守終了",
            "ライセンス": "MIT"
          },
          {
            "ツール": "[5ire](/ja/power-local-llm/5ire-review)",
            "こんなときに": "知識ベース付きのデスクトップMCPクライアント",
            "ライセンス": "改変Apache 2.0"
          },
          {
            "ツール": "[DeepChat](/ja/power-local-llm/deepchat-review)",
            "こんなときに": "MCP対応のデスクトップチャットクライアント",
            "ライセンス": "Apache 2.0"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "こんなときに": "ワークスペース付きのドキュメントチャット",
            "ライセンス": "MIT"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "こんなときに": "モデルを自分でも実行できるクライアント",
            "ライセンス": "Apache 2.0（派生）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Seleneの料金は？",
            a: "公式サイトに料金の記載はなく、リポジトリはMITライセンスなので、開発者はソースコードを公開しています。自分のAPIキーを使う場合、クラウドのプロバイダーは別途課金されます。"
          },
          {
            q: "Seleneは今もメンテナンスされていますか？",
            a: "READMEによると、いいえ。誰かが更新を引き継がない限りSeleneのメンテナンスは行われないと書かれています。mainブランチの最終コミットは2026年11月13日、最新リリースの0.3.5は2026年4月25日です。"
          },
          {
            q: "Seleneはローカルモデルで動きますか？",
            a: "READMEはOllama（任意のローカルモデル）とvLLM（自前運用の推論）を挙げ、ローカルの選択肢を選べば完全オフラインで動作できるとしています。"
          },
          {
            q: "Seleneはどのプラットフォームに対応していますか？",
            a: "macOS（Apple SiliconとIntel）とWindowsです。リリース0.3.4には2つのディスクイメージとWindows用インストーラーが添付されています。Linux、iPhone、Android向けのビルドは見つかりませんでした。"
          },
          {
            q: "Seleneは誰が作っていますか？",
            a: "LICENSEファイルにはtercumantanumutとあり、GitHubではリポジトリがogkai11アカウントにあります（旧名からは転送されます）。公式サイトにもリポジトリにも会社名、住所、国の記載はありません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Seleneは、Ollama対応とメッセージング連携を備えたMITライセンスのデスクトップエージェントアプリのソースを読みたい方で、開発者がメンテナンス終了と記している点を受け入れられる方に向いています。",
          "留意点：開発者がメンテナンス終了と述べていること、プライバシーポリシー・規約・会社名が見つからないこと、最新リリースにインストーラーが添付されていないことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — READMEとライセンスファイル。",
          "[リリース](https://github.com/ogkai11/selene/releases) — リリース履歴と配布ファイル。",
          "[0.3.5のリリースノート](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — 最新リリースの変更点。",
          "[公式サイト](https://selene.engineer) — 機能、対応環境、連携先。",
          "[コミット履歴](https://github.com/ogkai11/selene/commits/main) — READMEのメンテナンスに関する注記の日付。"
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-zh.webp",
    title: "Selene 评测：支持 Ollama、采用 MIT 许可的桌面 AI 智能体应用",
    seoTitle: "Selene 评测：桌面 AI 智能体应用，MIT 许可",
    intro: "Selene 是适用于 macOS 和 Windows 的开源桌面应用，据其作者介绍，它在你的设备上运行 AI 智能体，模型来源包括 Ollama 和云端服务商。本评测涵盖许可证、本地与云端选项，以及作者关于项目不再维护的说明。",
    metaDescription: "Selene 是 MIT 许可的 macOS、Windows 桌面 AI 智能体应用。据 README，聊天、嵌入、语音和图像均可选本地或云端。",
    twitterDescription: "Selene 是 MIT 许可的 macOS、Windows 桌面 AI 智能体应用。据 README，聊天、嵌入、语音和图像均可选本地或云端。",
    audience: "想在安装前了解一款开源桌面智能体应用的许可证、模型选项和维护状态，并接受其作者称已不再维护的读者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "selene 评测",
      "selene ai 智能体",
      "selene 桌面应用",
      "selene ollama",
      "selene 开源"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene 是适用于 macOS 和 Windows 的 MIT 许可桌面 AI 智能体应用，据其作者介绍，聊天、嵌入、语音和图像都可在本地与云端之间选择。** 它支持 Ollama 和多家云端服务商。README 称该项目已不再维护。",
    quickAnswerTop: {
      zh: {
        question: "Selene 会在我自己的电脑上运行 AI 吗？",
        answer: "据其 README，部分如此，且可自行选择：聊天、嵌入、语音和图像各有本地或云端选项，作者称可完全离线运行。README 为本地聊天模型列出了 Ollama 和 vLLM；若选择云端服务商，它会收到你的消息。README 还称该项目已不再维护。",
        bullets: [
          "MIT 许可；官网未列出价格，云端服务商需用你自己的密钥另行计费。",
          "macOS（Apple Silicon 和 Intel）与 Windows；安装包附在 0.3.4 版本上。",
          "最新版本：0.3.5，发布于 2026年4月25日；main 分支最近一次提交为 2026年11月13日。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Selene",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-selene"
      },
      {
        label: "AI 与限制",
        anchor: "ai-and-limits"
      },
      {
        label: "使用示例",
        anchor: "usage"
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
            text: "Selene 是 MIT 许可的开源桌面 AI 智能体应用，据其作者介绍可通过 Ollama 使用本地模型，也可使用云端服务商；其 README 称已不再维护。"
          },
          {
            type: "plain-terms",
            text: "你安装桌面应用，添加模型服务商或 Ollama，然后聊天，或让智能体处理代码、浏览器任务和定时任务。作者称智能体还可连接 WhatsApp、Telegram、Slack 和 Discord。在 2026年11月13日的 README 中，作者表示除非有人愿意接手更新，否则项目不再维护。"
          }
        ],
        items: [
          "许可：据仓库的 LICENSE 文件为 MIT；官网未列出价格，云端服务商另行计费。",
          "本地与云端：据 README，聊天、嵌入、语音和图像各有本地或云端选项；本地模型列出了 Ollama 和 vLLM。",
          "模式：Selene Dev（git、差异对比、拉取请求、内置浏览器）和 Selene Fun（语音、3D 头像、记忆）；官网将 Selene Work 列为即将推出。",
          "维护：README 称除非有人愿意更新，否则 Selene 不再维护，作者现在使用其他工具。",
          "最新版本：0.3.5（2026年4月25日，未附安装包）；安装包在 0.3.4（2026年4月16日）上。"
        ],
        callouts: [
          {
            type: "warning",
            text: "作者的 README（2026年11月13日）称，除非有人愿意接手更新，否则 Selene 不再维护。main 分支最近一次提交为 2026年11月13日，最新版本 0.3.5 发布于 2026年4月25日。依赖它之前，请确认应用在你的服务商和系统上仍能正常工作。"
          },
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Selene，本评测基于公开资料。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Selene",
        content: [
          "**可从官网或 GitHub 发布页下载 Selene。** 0.3.4 版本提供 Apple Silicon 磁盘映像、Intel Mac 磁盘映像和 Windows 安装程序；较新的 0.3.5 版本未附带任何文件。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[selene.engineer](https://selene.engineer)"
          },
          {
            "项目": "下载",
            "链接": "[Selene 发布页](https://github.com/ogkai11/selene/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Selene](https://github.com/ogkai11/selene)"
          },
          {
            "项目": "许可证文件",
            "链接": "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            "项目": "0.3.5 发布说明",
            "链接": "[0.3.5 发布说明](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "官网的下载按钮指向旧仓库名 tercumantanumut/selene 下的 0.3.4 版本，GitHub 会将其重定向到 ogkai11/selene。README 称 macOS 和 Windows 安装包已签名；PromptQuorum 未核验签名。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Selene"
        ],
        rows: [
          {
            "项目": "版本",
            Selene: "0.3.5（最新版本）"
          },
          {
            "项目": "安装包",
            Selene: "附在 0.3.4 上（2026年4月16日）"
          },
          {
            "项目": "发布日期",
            Selene: "2026年4月25日"
          },
          {
            "项目": "main 最近提交",
            Selene: "2026年11月13日"
          },
          {
            "项目": "许可",
            Selene: "MIT"
          },
          {
            "项目": "平台",
            Selene: "macOS、Windows"
          },
          {
            "项目": "价格",
            Selene: "官网未列出"
          },
          {
            "项目": "技术栈",
            Selene: "Electron"
          },
          {
            "项目": "维护",
            Selene: "README：不再维护"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Selene 能做什么",
        content: [
          "**Selene 是以智能体为核心的桌面应用，据其 README，它集成了聊天、编程、浏览器控制、图像生成和消息渠道。** 作者称它在你的设备上运行 AI，每个部分都可在本地与云端之间选择。",
          "列出的模式有 Selene Dev（git 暂存、差异对比和拉取请求、由智能体控制的 Chromium 浏览器）、Selene Fun（语音输入、带口型同步的 3D 头像、定时助手和经你批准的记忆）以及用于生成界面组件的 Design Workspace。官网将团队模式 Selene Work 列为即将推出。",
          "README 列出 WhatsApp、Telegram、Slack 和 Discord 作为可连接智能体的渠道，并列有 MCP 支持、技能、插件、钩子和定时任务。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 与限制",
        content: [
          "**据 README，Selene 可以使用本地模型，但聊天回答来自你所连接的服务商或模型服务器。**"
        ],
        columns: [
          "项目",
          "作者说明",
          "限制"
        ],
        rows: [
          {
            "项目": "聊天模型",
            "作者说明": "Anthropic、OpenAI、OpenRouter、Ollama、vLLM",
            "限制": "云端服务商会收到你的消息"
          },
          {
            "项目": "模型服务器",
            "作者说明": "Ollama：任意本地模型；vLLM：自托管",
            "限制": "服务器需自行运行"
          },
          {
            "项目": "嵌入",
            "作者说明": "ONNX Runtime 与 LanceDB，本地存储",
            "限制": "作者说法"
          },
          {
            "项目": "语音与图像",
            "作者说明": "各有云端或本地选项",
            "限制": "在设置中选择"
          },
          {
            "项目": "渠道",
            "作者说明": "WhatsApp、Telegram、Slack、Discord",
            "限制": "涉及第三方账号"
          },
          {
            "项目": "维护",
            "作者说明": "据 README 不再维护",
            "限制": "不承诺更新"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**把智能体接入聊天应用，然后用手机给它发消息。** README 列出了以下设置方式。"
        ],
        items: [
          "WhatsApp：扫描二维码；支持消息、语音和附件。",
          "Telegram：粘贴机器人令牌；支持语音气泡和按钮。",
          "Slack：Socket Mode；支持文件和话题串。",
          "Discord：粘贴机器人令牌；支持话题串和按钮。",
          "定时器可把 cron、间隔或一次性任务发送到已连接的渠道。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "更换嵌入后检索结果异常：按 README，在设置中重新索引。",
          "MCP 服务器报 ENOENT：按 README，用最新的磁盘镜像或安装包重新安装。",
          "0.3.5 版本没有附件：请从 0.3.4 下载安装包。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**README 称你的数据保留在你的设备上，但同时也描述了云端选项，且 PromptQuorum 未找到隐私政策。**"
        ],
        items: [
          "README 写道：“Your data stays on your device.”它同时称应用的每个部分都可在本地与云端之间选择，因此哪些数据离开设备取决于你的设置。",
          "你连接的云端服务商（如 Anthropic、OpenAI 或 OpenRouter）会收到你发给它们的消息；云端语音和图像选项同理。",
          "连接 WhatsApp、Telegram、Slack 或 Discord 后，应用可访问这些账号的对话；连接个人或工作账号前，请先查看各服务的条款。这不构成法律意见。",
          "官网和 README 中都没有隐私政策、条款、版本说明页或公司名称。",
          "作者称不再维护该项目，因此 PromptQuorum 无法说明是否会有安全修复。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene 与其他工具对比",
        content: [
          "以下桌面聊天客户端也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "许可"
        ],
        rows: [
          {
            "工具": "Selene",
            "适合选它的情况": "MIT 智能体应用，README 称不再维护",
            "许可": "MIT"
          },
          {
            "工具": "[5ire](/zh/power-local-llm/5ire-review)",
            "适合选它的情况": "带知识库的桌面 MCP 客户端",
            "许可": "修改版 Apache 2.0"
          },
          {
            "工具": "[DeepChat](/zh/power-local-llm/deepchat-review)",
            "适合选它的情况": "支持 MCP 的桌面聊天客户端",
            "许可": "Apache 2.0"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合选它的情况": "带工作区的文档聊天",
            "许可": "MIT"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合选它的情况": "也能自行运行模型的客户端",
            "许可": "Apache 2.0（变体）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Selene 的价格是多少？",
            a: "官网未列出价格，仓库采用 MIT 许可，作者公开了源代码。若使用你自己的 API 密钥，云端服务商另行计费。"
          },
          {
            q: "Selene 还在维护吗？",
            a: "据其 README，没有：它称除非有人愿意更新，否则 Selene 不再维护。main 分支最近一次提交为 2026年11月13日，最新版本 0.3.5 发布于 2026年4月25日。"
          },
          {
            q: "Selene 能用本地模型运行吗？",
            a: "README 列出 Ollama（任意本地模型）和 vLLM（自托管推理），并称选择本地选项时 Selene 可完全离线运行。"
          },
          {
            q: "Selene 支持哪些平台？",
            a: "macOS（Apple Silicon 和 Intel）与 Windows；0.3.4 版本附有两个磁盘映像和一个 Windows 安装程序。未找到 Linux、iPhone 或 Android 版本。"
          },
          {
            q: "谁在开发 Selene？",
            a: "LICENSE 文件署名为 tercumantanumut，GitHub 上仓库位于 ogkai11 账号下，旧名称会重定向。官网和仓库均未注明公司、地址或国家。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Selene 适合想阅读一款 MIT 许可、支持 Ollama 并带消息渠道连接的桌面智能体应用源码，且接受作者称其已不再维护的读者。",
          "保留意见：作者称已不再维护；未找到隐私政策、条款或公司名称；最新版本未附安装包。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README 与许可证文件。",
          "[发布版本](https://github.com/ogkai11/selene/releases) — 发布历史与安装包。",
          "[0.3.5 发布说明](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — 最新版本的变更。",
          "[官网](https://selene.engineer) — 功能、平台与集成。",
          "[提交历史](https://github.com/ogkai11/selene/commits/main) — README 中维护说明的日期。"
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-pt.webp",
    title: "Análise do Selene: app de agentes de IA de desktop com Ollama e licença MIT",
    seoTitle: "Análise do Selene: agentes de IA no desktop, MIT",
    intro: "O Selene é um app de desktop de código aberto para macOS e Windows que, segundo seu autor, executa agentes de IA no seu computador, com Ollama e provedores na nuvem como fontes de modelos. Esta análise cobre a licença, as opções locais e na nuvem e a nota do autor de que o projeto não é mais mantido.",
    metaDescription: "Selene: app de agentes de IA para macOS e Windows com licença MIT. Segundo o README, local ou nuvem para chat, embeddings, voz e imagens.",
    twitterDescription: "Selene: app de agentes de IA para macOS e Windows com licença MIT. Segundo o README, local ou nuvem para chat, embeddings, voz e imagens.",
    audience: "Pessoas que querem conferir a licença, as opções de modelos e o estado de manutenção de um app de agentes de desktop de código aberto antes de instalá-lo, e que aceitam que o autor diz que ele não é mais mantido.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "análise selene",
      "selene agente de ia",
      "selene app de desktop",
      "selene ollama",
      "selene código aberto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Selene é um app de agentes de IA de desktop com licença MIT para macOS e Windows que, segundo seu autor, permite escolher entre opções locais e na nuvem para chat, embeddings, voz e imagens.** Ele é compatível com Ollama e vários provedores na nuvem. O README afirma que o projeto não é mais mantido.",
    quickAnswerTop: {
      pt: {
        question: "O Selene executa a IA no meu próprio computador?",
        answer: "Segundo o README, em parte e por escolha: chat, embeddings, voz e imagens oferecem cada um uma opção local ou na nuvem, e o autor diz que ele pode funcionar totalmente offline. Para modelos de chat locais, o README cita Ollama e vLLM; um provedor na nuvem recebe suas mensagens se você o escolher. O README também diz que o projeto não é mais mantido.",
        bullets: [
          "Licença MIT; o site não lista preço e os provedores na nuvem cobram à parte com a sua própria chave.",
          "macOS (Apple Silicon e Intel) e Windows; os instaladores estão anexados à versão 0.3.4.",
          "Versão mais recente: 0.3.5, publicada em 25 de abril de 2026; último commit na branch principal em 13 de novembro de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Selene",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-selene"
      },
      {
        label: "IA e limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Como usar",
        anchor: "usage"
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
            text: "O Selene é um app de agentes de IA de desktop de código aberto com licença MIT que, segundo seu autor, pode funcionar com modelos locais via Ollama ou com provedores na nuvem; o README diz que ele não é mais mantido."
          },
          {
            type: "plain-terms",
            text: "Você instala um app de desktop, adiciona um provedor de modelos ou o Ollama e conversa, ou deixa os agentes trabalharem em código, tarefas de navegador e trabalhos agendados. O autor diz que os agentes também podem ser conectados a WhatsApp, Telegram, Slack e Discord. No README de 13 de novembro de 2026, o autor diz que o projeto não é mais mantido, a menos que alguém queira atualizá-lo."
          }
        ],
        items: [
          "Licença: MIT, segundo o arquivo LICENSE do repositório; o site não lista preço e os provedores na nuvem cobram à parte.",
          "Local e nuvem: segundo o README, chat, embeddings, voz e imagens oferecem cada um uma opção local ou na nuvem; Ollama e vLLM são citados para modelos locais.",
          "Modos: Selene Dev (git, diffs, pull requests, navegador integrado) e Selene Fun (voz, avatar 3D, memória); o site lista o Selene Work como em breve.",
          "Manutenção: o README diz que o Selene não é mais mantido a menos que alguém queira atualizá-lo, e que o autor agora usa outras ferramentas.",
          "Versão mais recente: 0.3.5 (25 de abril de 2026, sem instaladores anexados); os instaladores estão na 0.3.4 (16 de abril de 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "O README do autor (13 de novembro de 2026) diz que o Selene não é mais mantido, a menos que alguém queira atualizá-lo. O último commit na branch principal é de 13 de novembro de 2026 e a versão mais recente, a 0.3.5, de 25 de abril de 2026. Verifique se o app ainda funciona com os seus provedores e o seu sistema antes de depender dele."
          },
          {
            type: "note",
            text: "A PromptQuorum não testou o Selene na prática; esta análise se baseia em fontes publicadas."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Selene",
        content: [
          "**Baixe o Selene pelo site ou pela página de versões do GitHub.** A versão 0.3.4 traz uma imagem de disco para Apple Silicon, outra para Macs Intel e um instalador do Windows; a versão 0.3.5, mais nova, não tem arquivos anexados."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[selene.engineer](https://selene.engineer)"
          },
          {
            Item: "Downloads",
            Link: "[Versões do Selene](https://github.com/ogkai11/selene/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Selene no GitHub](https://github.com/ogkai11/selene)"
          },
          {
            Item: "Arquivo de licença",
            Link: "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            Item: "Notas da versão 0.3.5",
            Link: "[Notas da versão 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "Os botões de download do site apontam para a versão 0.3.4 sob o antigo nome de repositório tercumantanumut/selene, que o GitHub redireciona para ogkai11/selene. O README chama os instaladores de macOS e Windows de assinados; a PromptQuorum não verificou as assinaturas."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Selene"
        ],
        rows: [
          {
            Atributo: "Versão",
            Selene: "0.3.5 (versão mais recente)"
          },
          {
            Atributo: "Instaladores",
            Selene: "Anexados à 0.3.4 (16 de abril de 2026)"
          },
          {
            Atributo: "Publicada em",
            Selene: "25 de abril de 2026"
          },
          {
            Atributo: "Último commit na main",
            Selene: "13 de novembro de 2026"
          },
          {
            Atributo: "Licença",
            Selene: "MIT"
          },
          {
            Atributo: "Plataforma",
            Selene: "macOS, Windows"
          },
          {
            Atributo: "Preço",
            Selene: "Não listado no site"
          },
          {
            Atributo: "Feito com",
            Selene: "Electron"
          },
          {
            Atributo: "Manutenção",
            Selene: "README: não é mais mantido"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "O que o Selene faz",
        content: [
          "**O Selene é um app de desktop centrado em agentes que, segundo o README, reúne chat, programação, controle do navegador, geração de imagens e canais de mensagens.** O autor o descreve como IA que roda no seu computador, com escolha entre local e nuvem para cada parte.",
          "Os modos listados são Selene Dev (staging de git, diffs e pull requests, um navegador Chromium controlado pelo agente), Selene Fun (entrada de voz, avatar 3D com sincronização labial, assistentes agendados e memória que você aprova) e um Design Workspace para gerar componentes de interface. O site lista um modo de equipe, o Selene Work, como em breve.",
          "O README cita WhatsApp, Telegram, Slack e Discord como canais aos quais os agentes podem ser conectados, e lista suporte a MCP, skills, plugins, hooks e tarefas agendadas."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA e limites",
        content: [
          "**Segundo o README, o Selene pode usar modelos locais, mas as respostas do chat vêm do provedor ou servidor de modelos que você conectar.**"
        ],
        columns: [
          "Item",
          "Segundo o autor",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos de chat",
            "Segundo o autor": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            Limite: "Provedores na nuvem recebem suas mensagens"
          },
          {
            Item: "Servidores de modelos",
            "Segundo o autor": "Ollama: qualquer modelo local; vLLM: auto-hospedado",
            Limite: "Você mesmo opera o servidor"
          },
          {
            Item: "Embeddings",
            "Segundo o autor": "ONNX Runtime e LanceDB, armazenados localmente",
            Limite: "Afirmação do autor"
          },
          {
            Item: "Voz e imagens",
            "Segundo o autor": "Uma opção na nuvem ou local para cada",
            Limite: "Escolhida nas configurações"
          },
          {
            Item: "Canais",
            "Segundo o autor": "WhatsApp, Telegram, Slack, Discord",
            Limite: "Contas de terceiros envolvidas"
          },
          {
            Item: "Manutenção",
            "Segundo o autor": "Não é mais mantido, segundo o README",
            Limite: "Sem promessa de atualizações"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        content: [
          "**Conecte um agente a um app de mensagens e escreva para ele pelo celular.** O README indica estas configurações."
        ],
        items: [
          "WhatsApp: leia um QR code; mensagens, áudios e anexos.",
          "Telegram: cole um token de bot; bolhas de voz e botões.",
          "Slack: Socket Mode; arquivos e threads.",
          "Discord: cole um token de bot; threads e botões.",
          "O agendador entrega tarefas cron, por intervalo ou únicas a um canal conectado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Resultados estranhos após trocar de embeddings: reindexe nas configurações, segundo o README.",
          "Um servidor MCP falha com ENOENT: reinstale a partir da imagem de disco ou do instalador mais recente, segundo o README.",
          "A versão 0.3.5 não tem arquivos anexados: baixe o instalador da 0.3.4."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O README diz que seus dados ficam no seu dispositivo, mas também descreve opções na nuvem, e a PromptQuorum não encontrou política de privacidade.**"
        ],
        items: [
          "O README diz: “Your data stays on your device.” Também diz que cada parte do app permite escolher entre local e nuvem, então o que sai do dispositivo depende das suas configurações.",
          "Os provedores na nuvem que você conectar, como Anthropic, OpenAI ou OpenRouter, recebem as mensagens que você enviar; o mesmo vale para as opções de voz e imagens na nuvem.",
          "Conectar WhatsApp, Telegram, Slack ou Discord dá ao app acesso às conversas dessas contas; confira os termos de cada serviço antes de conectar uma conta pessoal ou de trabalho. Isto não é aconselhamento jurídico.",
          "Nem o site nem o README trazem política de privacidade, termos, dados legais ou nome de empresa.",
          "O autor diz que não mantém mais o projeto, então a PromptQuorum não pode dizer se haverá correções de segurança."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene x alternativas",
        content: [
          "Estes clientes de chat de desktop também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Licença"
        ],
        rows: [
          {
            Ferramenta: "Selene",
            "Escolha quando": "App de agentes MIT, sem manutenção segundo o README",
            "Licença": "MIT"
          },
          {
            Ferramenta: "[5ire](/pt/power-local-llm/5ire-review)",
            "Escolha quando": "Cliente MCP de desktop com base de conhecimento",
            "Licença": "Apache 2.0 modificada"
          },
          {
            Ferramenta: "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha quando": "Cliente de chat de desktop com MCP",
            "Licença": "Apache 2.0"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Chat com documentos e workspaces",
            "Licença": "MIT"
          },
          {
            Ferramenta: "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha quando": "Cliente que também executa modelos por conta própria",
            "Licença": "Apache 2.0 (variante)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Quanto custa o Selene?",
            a: "O site não lista preço e o repositório tem licença MIT, então o autor publica o código-fonte abertamente. Os provedores na nuvem cobram à parte se você usar a sua própria chave de API."
          },
          {
            q: "O Selene ainda é mantido?",
            a: "Segundo o README, não: ele diz que o Selene não é mais mantido a menos que alguém queira atualizá-lo. O último commit na branch principal é de 13 de novembro de 2026 e a versão mais recente, a 0.3.5, de 25 de abril de 2026."
          },
          {
            q: "O Selene funciona com modelos locais?",
            a: "O README cita Ollama (qualquer modelo local) e vLLM (inferência auto-hospedada) e diz que o Selene pode funcionar totalmente offline se você escolher as opções locais."
          },
          {
            q: "Quais plataformas o Selene suporta?",
            a: "macOS (Apple Silicon e Intel) e Windows; a versão 0.3.4 traz duas imagens de disco e um instalador do Windows. Não foi encontrada versão para Linux, iPhone ou Android."
          },
          {
            q: "Quem faz o Selene?",
            a: "O arquivo LICENSE cita tercumantanumut, e o GitHub mostra o repositório na conta ogkai11, para a qual o nome antigo redireciona. Nem o site nem o repositório informam empresa, endereço ou país."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Selene serve para quem quer ler o código de um app de agentes de desktop com licença MIT, compatível com Ollama e com conectores de mensagens, e aceita a nota do autor de que ele não é mais mantido.",
          "As ressalvas: o autor diz que não é mais mantido, não foram encontrados política de privacidade, termos nem nome de empresa, e a versão mais recente não tem instaladores anexados."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README e arquivo de licença.",
          "[Versões](https://github.com/ogkai11/selene/releases) — Histórico de versões e arquivos.",
          "[Notas da versão 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — Mudanças na versão mais recente.",
          "[Site](https://selene.engineer) — Recursos, plataformas e integrações.",
          "[Histórico de commits](https://github.com/ogkai11/selene/commits/main) — Data da nota de manutenção no README."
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-ar.webp",
    title: "مراجعة Selene: تطبيق وكلاء ذكاء اصطناعي لسطح المكتب يدعم Ollama بترخيص MIT",
    seoTitle: "مراجعة Selene: وكلاء ذكاء اصطناعي لسطح المكتب، MIT",
    intro: "Selene تطبيق مفتوح المصدر لسطح المكتب على macOS وWindows يشغّل، بحسب مطوّره، وكلاء ذكاء اصطناعي على جهازك، ومصادر النماذج فيه هي Ollama ومزوّدون سحابيون. تتناول هذه المراجعة الترخيص والخيارات المحلية والسحابية وملاحظة المطوّر بأن المشروع لم تعد تتم صيانته.",
    metaDescription: "Selene تطبيق وكلاء ذكاء اصطناعي لسطح المكتب برخصة MIT على macOS وWindows. بحسب README يمكن اختيار المحلي أو السحابي للدردشة والصوت والصور.",
    twitterDescription: "Selene تطبيق وكلاء ذكاء اصطناعي لسطح المكتب برخصة MIT على macOS وWindows. بحسب README يمكن اختيار المحلي أو السحابي للدردشة والصوت والصور.",
    audience: "من يريد التحقق من الترخيص وخيارات النماذج وحالة الصيانة في تطبيق وكلاء مفتوح المصدر لسطح المكتب قبل تثبيته، ويقبل أن مطوّره يقول إنه لم تعد تتم صيانته.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "مراجعة selene",
      "selene وكيل ذكاء اصطناعي",
      "selene تطبيق سطح المكتب",
      "selene ollama",
      "selene مفتوح المصدر"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene تطبيق وكلاء ذكاء اصطناعي لسطح المكتب بترخيص MIT لنظامي macOS وWindows، ويتيح بحسب مطوّره الاختيار بين الخيار المحلي والسحابي في الدردشة والتضمينات والصوت والصور.** يدعم Ollama وعدة مزوّدين سحابيين. ويذكر README أن المشروع لم تعد تتم صيانته.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل Selene الذكاء الاصطناعي على جهازي؟",
        answer: "بحسب README، جزئيًا وبحسب اختيارك: للدردشة والتضمينات والصوت والصور خيار محلي أو سحابي لكل منها، ويقول المطوّر إنه يمكن تشغيله دون اتصال بالكامل. يذكر README كلًا من Ollama وvLLM لنماذج الدردشة المحلية؛ ويتلقى المزوّد السحابي رسائلك إذا اخترته. ويذكر README أيضًا أن المشروع لم تعد تتم صيانته.",
        bullets: [
          "ترخيص MIT؛ لا يذكر الموقع سعرًا، ويحاسب المزوّدون السحابيون بشكل منفصل بمفتاحك الخاص.",
          "macOS (Apple Silicon وIntel) وWindows؛ ملفات التثبيت مرفقة بالإصدار 0.3.4.",
          "أحدث إصدار: 0.3.5، نُشر في 25 أبريل 2026؛ وآخر commit على الفرع الرئيسي في 13 نوفمبر 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Selene",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-selene"
      },
      {
        label: "الذكاء الاصطناعي والحدود",
        anchor: "ai-and-limits"
      },
      {
        label: "طريقة الاستخدام",
        anchor: "usage"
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
            text: "Selene تطبيق وكلاء ذكاء اصطناعي مفتوح المصدر لسطح المكتب بترخيص MIT، يمكنه بحسب مطوّره العمل مع نماذج محلية عبر Ollama أو مع مزوّدين سحابيين، ويذكر README أنه لم تعد تتم صيانته."
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيق سطح المكتب وتضيف مزوّد نماذج أو Ollama، ثم تدردش أو تترك الوكلاء يعملون على الشيفرة ومهام المتصفح والمهام المجدولة. ويقول المطوّر إنه يمكن ربط الوكلاء بـ WhatsApp وTelegram وSlack وDiscord. وفي README المؤرخ 13 نوفمبر 2026 يذكر المطوّر أن المشروع لم تعد تتم صيانته ما لم يرغب أحد في تحديثه."
          }
        ],
        items: [
          "الترخيص: MIT بحسب ملف LICENSE في المستودع؛ لا يذكر الموقع سعرًا، ويحاسب المزوّدون السحابيون بشكل منفصل.",
          "محلي وسحابي: بحسب README، للدردشة والتضمينات والصوت والصور خيار محلي أو سحابي لكل منها؛ ويُذكر Ollama وvLLM للنماذج المحلية.",
          "الأوضاع: Selene Dev (git والفروقات وطلبات الدمج ومتصفح مدمج) وSelene Fun (الصوت وصورة رمزية ثلاثية الأبعاد وذاكرة)؛ ويدرج الموقع Selene Work بوصفه قريبًا.",
          "الصيانة: يذكر README أن Selene لم تعد تتم صيانته ما لم يرغب أحد في تحديثه، وأن المطوّر يستخدم الآن أدوات أخرى.",
          "أحدث إصدار: 0.3.5 (25 أبريل 2026، دون ملفات تثبيت مرفقة)؛ وملفات التثبيت مرفقة بالإصدار 0.3.4 (16 أبريل 2026)."
        ],
        callouts: [
          {
            type: "warning",
            text: "يذكر README الخاص بالمطوّر (13 نوفمبر 2026) أن Selene لم تعد تتم صيانته ما لم يرغب أحد آخر في تحديثه. آخر commit على الفرع الرئيسي بتاريخ 13 نوفمبر 2026، وآخر إصدار 0.3.5 بتاريخ 25 أبريل 2026. تحقق من أن التطبيق ما زال يعمل مع مزوّديك ونظامك قبل الاعتماد عليه."
          },
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Selene عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Selene",
        content: [
          "**نزّل Selene من الموقع أو من صفحة إصدارات GitHub.** يضم الإصدار 0.3.4 صورة قرص لـ Apple Silicon وأخرى لأجهزة Mac بمعالج Intel ومثبّت Windows؛ أما الإصدار الأحدث 0.3.5 فلا ملفات مرفقة به."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[selene.engineer](https://selene.engineer)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[إصدارات Selene](https://github.com/ogkai11/selene/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Selene على GitHub](https://github.com/ogkai11/selene)"
          },
          {
            "البند": "ملف الترخيص",
            "الرابط": "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            "البند": "ملاحظات الإصدار 0.3.5",
            "الرابط": "[ملاحظات الإصدار 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "تشير أزرار التنزيل في الموقع إلى الإصدار 0.3.4 تحت اسم المستودع السابق tercumantanumut/selene، وتعيد GitHub توجيهه إلى ogkai11/selene. يصف README مثبّتات macOS وWindows بأنها موقّعة؛ ولم تتحقق PromptQuorum من التوقيعات."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Selene"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Selene: "0.3.5 (أحدث إصدار)"
          },
          {
            "البند": "ملفات التثبيت",
            Selene: "مرفقة بالإصدار 0.3.4 (16 أبريل 2026)"
          },
          {
            "البند": "تاريخ النشر",
            Selene: "25 أبريل 2026"
          },
          {
            "البند": "آخر commit على main",
            Selene: "13 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            Selene: "MIT"
          },
          {
            "البند": "المنصات",
            Selene: "macOS وWindows"
          },
          {
            "البند": "السعر",
            Selene: "غير مذكور في الموقع"
          },
          {
            "البند": "مبني بـ",
            Selene: "Electron"
          },
          {
            "البند": "الصيانة",
            Selene: "README: لم تعد تتم صيانته"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "ما الذي يفعله Selene",
        content: [
          "**Selene تطبيق لسطح المكتب قائم على الوكلاء، ويجمع بحسب README بين الدردشة والبرمجة والتحكم بالمتصفح وتوليد الصور وقنوات المراسلة.** ويصفه المطوّر بأنه ذكاء اصطناعي يعمل على جهازك مع الاختيار بين المحلي والسحابي لكل جزء.",
          "الأوضاع المذكورة هي Selene Dev (تجهيز git والفروقات وطلبات الدمج ومتصفح Chromium يتحكم به الوكيل) وSelene Fun (إدخال صوتي وصورة رمزية ثلاثية الأبعاد بمزامنة الشفاه ومساعدون مجدولون وذاكرة توافق عليها) وDesign Workspace لتوليد مكوّنات الواجهة. ويدرج الموقع وضع الفرق Selene Work بوصفه قريبًا.",
          "يذكر README أن WhatsApp وTelegram وSlack وDiscord قنوات يمكن ربط الوكلاء بها، ويدرج دعم MCP والمهارات والإضافات وhooks والمهام المجدولة."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "الذكاء الاصطناعي والحدود",
        content: [
          "**بحسب README، يمكن لـ Selene استخدام نماذج محلية، لكن إجابات الدردشة تأتي من المزوّد أو خادم النماذج الذي تربطه.**"
        ],
        columns: [
          "البند",
          "ما يذكره المطوّر",
          "الحد"
        ],
        rows: [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المطوّر": "Anthropic وOpenAI وOpenRouter وOllama وvLLM",
            "الحد": "المزوّدون السحابيون يتلقون رسائلك"
          },
          {
            "البند": "خوادم النماذج",
            "ما يذكره المطوّر": "Ollama: أي نموذج محلي؛ vLLM: استضافة ذاتية",
            "الحد": "تشغّل الخادم بنفسك"
          },
          {
            "البند": "التضمينات",
            "ما يذكره المطوّر": "ONNX Runtime وLanceDB، تخزين محلي",
            "الحد": "ادعاء المطوّر"
          },
          {
            "البند": "الصوت والصور",
            "ما يذكره المطوّر": "خيار سحابي أو محلي لكل منهما",
            "الحد": "يُختار في الإعدادات"
          },
          {
            "البند": "القنوات",
            "ما يذكره المطوّر": "WhatsApp وTelegram وSlack وDiscord",
            "الحد": "حسابات جهات خارجية معنية"
          },
          {
            "البند": "الصيانة",
            "ما يذكره المطوّر": "لم تعد تتم صيانته بحسب README",
            "الحد": "لا وعود بالتحديثات"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        content: [
          "**اربط وكيلًا بتطبيق دردشة ثم راسله من هاتفك.** يذكر README طرق الإعداد التالية."
        ],
        items: [
          "WhatsApp: امسح رمز QR؛ رسائل وملاحظات صوتية ومرفقات.",
          "Telegram: الصق رمز البوت؛ فقاعات صوتية وأزرار.",
          "Slack: وضع Socket Mode؛ ملفات وسلاسل ردود.",
          "Discord: الصق رمز البوت؛ سلاسل ردود وأزرار.",
          "يرسل المجدول مهام cron أو الدورية أو لمرة واحدة إلى قناة متصلة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "نتائج غير سليمة بعد تغيير التضمينات: أعد الفهرسة من الإعدادات بحسب README.",
          "خادم MCP يفشل بخطأ ENOENT: أعد التثبيت من أحدث صورة قرص أو مثبّت بحسب README.",
          "الإصدار 0.3.5 بلا ملفات مرفقة: نزّل المثبّت من 0.3.4."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يذكر README أن بياناتك تبقى على جهازك، لكنه يصف أيضًا خيارات سحابية، ولم تجد PromptQuorum سياسة خصوصية.**"
        ],
        items: [
          "يقول README: «Your data stays on your device.» ويقول أيضًا إن كل جزء من التطبيق يتيح الاختيار بين المحلي والسحابي، لذا فما يغادر الجهاز يتوقف على إعداداتك.",
          "المزوّدون السحابيون الذين تربطهم، مثل Anthropic أو OpenAI أو OpenRouter، يتلقون الرسائل التي ترسلها إليهم؛ والأمر نفسه ينطبق على خيارات الصوت والصور السحابية.",
          "ربط WhatsApp أو Telegram أو Slack أو Discord يمنح التطبيق وصولًا إلى محادثات تلك الحسابات؛ راجع شروط كل خدمة قبل ربط حساب شخصي أو حساب عمل. وهذا ليس استشارة قانونية.",
          "لا يوجد في الموقع ولا في README سياسة خصوصية أو شروط أو بيانات نشر أو اسم شركة.",
          "يقول المطوّر إنه لم يعد يصون المشروع، ولذلك لا تستطيع PromptQuorum القول هل ستصدر إصلاحات أمنية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene مقابل البدائل",
        content: [
          "عملاء الدردشة التاليون لسطح المكتب موجودون أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "الترخيص"
        ],
        rows: [
          {
            "الأداة": "Selene",
            "اختَرها عندما": "تطبيق وكلاء MIT، متوقف الصيانة بحسب README",
            "الترخيص": "MIT"
          },
          {
            "الأداة": "[5ire](/ar/power-local-llm/5ire-review)",
            "اختَرها عندما": "عميل MCP لسطح المكتب مع قاعدة معرفة",
            "الترخيص": "Apache 2.0 معدّل"
          },
          {
            "الأداة": "[DeepChat](/ar/power-local-llm/deepchat-review)",
            "اختَرها عندما": "عميل دردشة لسطح المكتب يدعم MCP",
            "الترخيص": "Apache 2.0"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختَرها عندما": "دردشة مع المستندات ومساحات عمل",
            "الترخيص": "MIT"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اختَرها عندما": "عميل يشغّل النماذج بنفسه أيضًا",
            "الترخيص": "Apache 2.0 (نسخة معدّلة)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "كم يكلّف Selene؟",
            a: "لا يذكر الموقع سعرًا، والمستودع بترخيص MIT، أي أن المطوّر ينشر الشيفرة المصدرية علنًا. ويحاسب المزوّدون السحابيون بشكل منفصل إذا استخدمت مفتاح API الخاص بك."
          },
          {
            q: "هل ما زالت صيانة Selene مستمرة؟",
            a: "بحسب README، لا: يذكر أن Selene لم تعد تتم صيانته ما لم يرغب أحد في تحديثه. آخر commit على الفرع الرئيسي بتاريخ 13 نوفمبر 2026، وآخر إصدار 0.3.5 بتاريخ 25 أبريل 2026."
          },
          {
            q: "هل يعمل Selene مع نماذج محلية؟",
            a: "يذكر README كلًا من Ollama (أي نموذج محلي) وvLLM (استدلال بالاستضافة الذاتية) ويقول إن Selene يمكنه العمل دون اتصال بالكامل إذا اخترت الخيارات المحلية."
          },
          {
            q: "ما المنصات التي يدعمها Selene؟",
            a: "macOS (Apple Silicon وIntel) وWindows؛ ويضم الإصدار 0.3.4 صورتي قرص ومثبّت Windows. لم يُعثر على نسخة لـ Linux أو iPhone أو Android."
          },
          {
            q: "من يقف وراء Selene؟",
            a: "يذكر ملف LICENSE الاسم tercumantanumut، ويعرض GitHub المستودع ضمن الحساب ogkai11 الذي يُعاد التوجيه إليه من الاسم السابق. لا يذكر الموقع ولا المستودع شركة أو عنوانًا أو بلدًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Selene من يريد قراءة شيفرة تطبيق وكلاء مفتوح المصدر لسطح المكتب بترخيص MIT، يدعم Ollama ويتصل بقنوات المراسلة، ويقبل ملاحظة المطوّر بأنه لم تعد تتم صيانته.",
          "التحفظات: يقول المطوّر إنه لم تعد تتم صيانته، ولم يُعثر على سياسة خصوصية أو شروط أو اسم شركة، وأحدث إصدار بلا ملفات تثبيت مرفقة."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README وملف الترخيص.",
          "[الإصدارات](https://github.com/ogkai11/selene/releases) — سجل الإصدارات والملفات.",
          "[ملاحظات الإصدار 0.3.5](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — تغييرات أحدث إصدار.",
          "[الموقع](https://selene.engineer) — الميزات والمنصات والتكاملات.",
          "[سجل الـ commits](https://github.com/ogkai11/selene/commits/main) — تاريخ ملاحظة الصيانة في README."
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
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/selene-review-hero-ko.webp",
    title: "Selene 리뷰: Ollama를 지원하는 MIT 라이선스 데스크톱 AI 에이전트 앱",
    seoTitle: "Selene 리뷰: 데스크톱 AI 에이전트 앱, MIT",
    intro: "Selene은 개발자에 따르면 사용자의 기기에서 AI 에이전트를 실행하는 macOS·Windows용 오픈소스 데스크톱 앱이며, 모델은 Ollama와 클라우드 제공업체에서 가져옵니다. 이 리뷰는 라이선스, 로컬과 클라우드 선택지, 그리고 프로젝트가 더 이상 유지보수되지 않는다는 개발자의 안내를 다룹니다.",
    metaDescription: "Selene은 macOS·Windows용 MIT 라이선스 데스크톱 AI 에이전트 앱입니다. README에 따르면 채팅, 임베딩, 음성, 이미지를 로컬이나 클라우드로 고릅니다.",
    twitterDescription: "Selene은 macOS·Windows용 MIT 라이선스 데스크톱 AI 에이전트 앱입니다. README에 따르면 채팅, 임베딩, 음성, 이미지를 로컬이나 클라우드로 고릅니다.",
    audience: "설치 전에 오픈소스 데스크톱 에이전트 앱의 라이선스, 모델 선택지, 유지보수 상태를 확인하고 싶고, 개발자가 유지보수를 중단했다고 밝힌 점을 받아들이는 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "selene review",
    targetKeywords: [
      "selene 리뷰",
      "selene ai 에이전트",
      "selene 데스크톱 앱",
      "selene ollama",
      "selene 오픈소스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selene은 macOS·Windows용 MIT 라이선스 데스크톱 AI 에이전트 앱으로, 개발자에 따르면 채팅, 임베딩, 음성, 이미지마다 로컬과 클라우드 중 선택할 수 있습니다.** Ollama와 여러 클라우드 제공업체를 지원합니다. README에는 프로젝트가 더 이상 유지보수되지 않는다고 적혀 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Selene은 내 컴퓨터에서 AI를 실행하나요?",
        answer: "README에 따르면 일부는 그렇고 선택에 달려 있습니다. 채팅, 임베딩, 음성, 이미지에 각각 로컬 또는 클라우드 옵션이 있으며, 개발자는 완전한 오프라인 실행도 가능하다고 합니다. README는 로컬 채팅 모델용으로 Ollama와 vLLM을 나열하며, 클라우드 제공업체를 고르면 그곳이 메시지를 받습니다. README는 프로젝트가 더 이상 유지보수되지 않는다고도 밝힙니다.",
        bullets: [
          "MIT 라이선스. 웹사이트에 가격 표기는 없으며, 클라우드 제공업체는 본인의 키로 별도 과금됩니다.",
          "macOS(Apple Silicon·Intel)와 Windows. 설치 파일은 릴리스 0.3.4에 첨부되어 있습니다.",
          "최신 릴리스는 0.3.5(2026년 4월 25일 공개)이며, main 브랜치의 마지막 커밋은 2026년 11월 13일입니다."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Selene 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-selene"
      },
      {
        label: "AI와 한계",
        anchor: "ai-and-limits"
      },
      {
        label: "사용 예",
        anchor: "usage"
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
            text: "Selene은 MIT 라이선스 오픈소스 데스크톱 AI 에이전트 앱으로, 개발자에 따르면 Ollama를 통한 로컬 모델이나 클라우드 제공업체와 함께 쓸 수 있지만, README에는 더 이상 유지보수되지 않는다고 적혀 있습니다."
          },
          {
            type: "plain-terms",
            text: "데스크톱 앱을 설치하고 모델 제공업체나 Ollama를 추가한 뒤, 채팅하거나 에이전트에게 코드, 브라우저 작업, 예약 작업을 맡깁니다. 개발자에 따르면 에이전트를 WhatsApp, Telegram, Slack, Discord에 연결할 수도 있습니다. 2026년 11월 13일자 README에서 개발자는 다른 사람이 업데이트를 맡지 않는 한 프로젝트를 유지보수하지 않는다고 밝혔습니다."
          }
        ],
        items: [
          "라이선스: 저장소의 LICENSE 파일 기준 MIT. 웹사이트에 가격 표기는 없고 클라우드 제공업체는 별도 과금됩니다.",
          "로컬과 클라우드: README에 따르면 채팅, 임베딩, 음성, 이미지에 각각 로컬 또는 클라우드 옵션이 있으며, 로컬 모델용으로 Ollama와 vLLM이 나열됩니다.",
          "모드: Selene Dev(git, diff, 풀 리퀘스트, 내장 브라우저)와 Selene Fun(음성, 3D 아바타, 메모리). 웹사이트는 Selene Work를 곧 제공 예정으로 표기합니다.",
          "유지보수: README에 따르면 누군가 업데이트를 맡지 않는 한 Selene은 더 이상 유지보수되지 않으며, 개발자는 이제 다른 도구를 사용합니다.",
          "최신 릴리스: 0.3.5(2026년 4월 25일, 설치 파일 첨부 없음). 설치 파일은 0.3.4(2026년 4월 16일)에 있습니다."
        ],
        callouts: [
          {
            type: "warning",
            text: "개발자의 README(2026년 11월 13일)에는 다른 사람이 업데이트를 맡지 않는 한 Selene은 더 이상 유지보수되지 않는다고 적혀 있습니다. main 브랜치의 마지막 커밋은 2026년 11월 13일이고 최신 릴리스 0.3.5는 2026년 4월 25일입니다. 의존하기 전에 앱이 사용 중인 제공업체와 시스템에서 여전히 동작하는지 확인하세요."
          },
          {
            type: "note",
            text: "PromptQuorum은 Selene을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Selene 받기",
        content: [
          "**Selene은 웹사이트나 GitHub 릴리스 페이지에서 받을 수 있습니다.** 릴리스 0.3.4에는 Apple Silicon용과 Intel Mac용 디스크 이미지, Windows 설치 파일이 있으며, 더 새로운 0.3.5에는 첨부 파일이 없습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[selene.engineer](https://selene.engineer)"
          },
          {
            "항목": "다운로드",
            "링크": "[Selene 릴리스](https://github.com/ogkai11/selene/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Selene](https://github.com/ogkai11/selene)"
          },
          {
            "항목": "라이선스 파일",
            "링크": "[LICENSE](https://github.com/ogkai11/selene/blob/main/LICENSE)"
          },
          {
            "항목": "0.3.5 릴리스 노트",
            "링크": "[0.3.5 릴리스 노트](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md)"
          }
        ],
        note: "웹사이트의 다운로드 버튼은 이전 저장소 이름 tercumantanumut/selene의 릴리스 0.3.4를 가리키며, GitHub가 이를 ogkai11/selene으로 리디렉션합니다. README는 macOS와 Windows 설치 파일이 서명되어 있다고 하지만, PromptQuorum은 서명을 확인하지 않았습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Selene"
        ],
        rows: [
          {
            "항목": "버전",
            Selene: "0.3.5(최신 릴리스)"
          },
          {
            "항목": "설치 파일",
            Selene: "0.3.4에 첨부(2026년 4월 16일)"
          },
          {
            "항목": "공개일",
            Selene: "2026년 4월 25일"
          },
          {
            "항목": "main 마지막 커밋",
            Selene: "2026년 11월 13일"
          },
          {
            "항목": "라이선스",
            Selene: "MIT"
          },
          {
            "항목": "플랫폼",
            Selene: "macOS, Windows"
          },
          {
            "항목": "가격",
            Selene: "웹사이트에 표기 없음"
          },
          {
            "항목": "개발 기술",
            Selene: "Electron"
          },
          {
            "항목": "유지보수",
            Selene: "README: 유지보수 종료"
          }
        ]
      },
      whatIs: {
        id: "what-is-selene",
        title: "Selene이 하는 일",
        content: [
          "**Selene은 에이전트 중심의 데스크톱 앱으로, README에 따르면 채팅, 코딩, 브라우저 제어, 이미지 생성, 메시징 채널을 한데 묶습니다.** 개발자는 각 부분에서 로컬과 클라우드를 고를 수 있는, 사용자의 기기에서 실행되는 AI라고 설명합니다.",
          "나열된 모드는 Selene Dev(git 스테이징, diff와 풀 리퀘스트, 에이전트가 조작하는 Chromium 브라우저), Selene Fun(음성 입력, 립싱크 3D 아바타, 예약 어시스턴트, 사용자가 승인한 메모리), 그리고 UI 컴포넌트를 생성하는 Design Workspace입니다. 웹사이트는 팀용 모드인 Selene Work를 곧 제공 예정으로 표기합니다.",
          "README는 에이전트를 연결할 수 있는 채널로 WhatsApp, Telegram, Slack, Discord를 들고, MCP 지원, 스킬, 플러그인, 훅, 예약 작업을 나열합니다."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI와 한계",
        content: [
          "**README에 따르면 Selene은 로컬 모델을 쓸 수 있지만, 채팅 답변은 연결한 제공업체나 모델 서버에서 옵니다.**"
        ],
        columns: [
          "항목",
          "개발자 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "채팅 모델",
            "개발자 설명": "Anthropic, OpenAI, OpenRouter, Ollama, vLLM",
            "한계": "클라우드 제공업체가 메시지를 받음"
          },
          {
            "항목": "모델 서버",
            "개발자 설명": "Ollama: 모든 로컬 모델, vLLM: 자체 호스팅",
            "한계": "서버는 직접 운영"
          },
          {
            "항목": "임베딩",
            "개발자 설명": "ONNX Runtime과 LanceDB, 로컬 저장",
            "한계": "개발자 설명"
          },
          {
            "항목": "음성·이미지",
            "개발자 설명": "각각 클라우드 또는 로컬 옵션",
            "한계": "설정에서 선택"
          },
          {
            "항목": "채널",
            "개발자 설명": "WhatsApp, Telegram, Slack, Discord",
            "한계": "제3자 계정이 관여함"
          },
          {
            "항목": "유지보수",
            "개발자 설명": "README 기준 유지보수 종료",
            "한계": "업데이트 약속 없음"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: [
          "**에이전트를 채팅 앱에 연결한 뒤 휴대폰에서 메시지를 보냅니다.** README에 나온 연결 방법은 다음과 같습니다."
        ],
        items: [
          "WhatsApp: QR 코드를 스캔합니다. 메시지, 음성 메모, 첨부 파일을 지원합니다.",
          "Telegram: 봇 토큰을 붙여 넣습니다. 음성 말풍선과 버튼을 지원합니다.",
          "Slack: Socket Mode. 파일과 스레드를 지원합니다.",
          "Discord: 봇 토큰을 붙여 넣습니다. 스레드와 버튼을 지원합니다.",
          "스케줄러는 cron, 주기, 1회 작업을 연결된 채널로 전달합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "임베딩을 바꾼 뒤 검색이 이상하면 README에 따라 설정에서 다시 색인합니다.",
          "MCP 서버가 ENOENT로 실패하면 README에 따라 최신 디스크 이미지나 설치 파일로 다시 설치합니다.",
          "릴리스 0.3.5에는 파일이 없으므로 0.3.4에서 설치 파일을 받습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**README는 데이터가 사용자의 기기에 남는다고 하지만 클라우드 옵션도 설명하며, PromptQuorum은 개인정보 처리방침을 찾지 못했습니다.**"
        ],
        items: [
          "README에는 “Your data stays on your device.”라고 적혀 있습니다. 또한 앱의 각 부분에서 로컬과 클라우드를 고를 수 있다고 하므로, 기기 밖으로 나가는 데이터는 설정에 따라 달라집니다.",
          "연결한 클라우드 제공업체(Anthropic, OpenAI, OpenRouter 등)는 사용자가 보낸 메시지를 받습니다. 클라우드 음성·이미지 옵션도 마찬가지입니다.",
          "WhatsApp, Telegram, Slack, Discord를 연결하면 앱이 해당 계정의 대화에 접근합니다. 개인 또는 업무 계정을 연결하기 전에 각 서비스의 약관을 확인하세요. 이는 법률 자문이 아닙니다.",
          "웹사이트와 README에는 개인정보 처리방침, 약관, 운영자 정보, 회사 이름이 없습니다.",
          "개발자가 프로젝트를 더 이상 유지보수하지 않는다고 밝혔으므로, 보안 수정이 나올지는 PromptQuorum이 알 수 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Selene과 대안 비교",
        content: [
          "다음 데스크톱 채팅 클라이언트도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "라이선스"
        ],
        rows: [
          {
            "도구": "Selene",
            "이럴 때 선택": "MIT 에이전트 앱, README상 유지보수 종료",
            "라이선스": "MIT"
          },
          {
            "도구": "[5ire](/ko/power-local-llm/5ire-review)",
            "이럴 때 선택": "지식 베이스를 갖춘 데스크톱 MCP 클라이언트",
            "라이선스": "수정 Apache 2.0"
          },
          {
            "도구": "[DeepChat](/ko/power-local-llm/deepchat-review)",
            "이럴 때 선택": "MCP를 지원하는 데스크톱 채팅 클라이언트",
            "라이선스": "Apache 2.0"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "워크스페이스가 있는 문서 채팅",
            "라이선스": "MIT"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델을 직접 실행하기도 하는 클라이언트",
            "라이선스": "Apache 2.0(변형)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Selene의 가격은 얼마인가요?",
            a: "웹사이트에 가격 표기는 없고 저장소는 MIT 라이선스이므로, 개발자가 소스 코드를 공개하고 있습니다. 본인의 API 키를 쓰면 클라우드 제공업체는 별도 과금됩니다."
          },
          {
            q: "Selene은 아직 유지보수되나요?",
            a: "README에 따르면 아닙니다. 누군가 업데이트를 맡지 않는 한 Selene은 더 이상 유지보수되지 않는다고 적혀 있습니다. main 브랜치의 마지막 커밋은 2026년 11월 13일, 최신 릴리스 0.3.5는 2026년 4월 25일입니다."
          },
          {
            q: "Selene은 로컬 모델로 실행할 수 있나요?",
            a: "README는 Ollama(모든 로컬 모델)와 vLLM(자체 호스팅 추론)을 나열하며, 로컬 옵션을 고르면 완전한 오프라인 실행이 가능하다고 합니다."
          },
          {
            q: "Selene은 어떤 플랫폼을 지원하나요?",
            a: "macOS(Apple Silicon·Intel)와 Windows이며, 릴리스 0.3.4에 디스크 이미지 두 개와 Windows 설치 파일이 첨부되어 있습니다. Linux, iPhone, Android용 빌드는 찾지 못했습니다."
          },
          {
            q: "Selene은 누가 만드나요?",
            a: "LICENSE 파일에는 tercumantanumut가 적혀 있고, GitHub에서는 저장소가 ogkai11 계정에 있으며 이전 이름은 이곳으로 연결됩니다. 웹사이트와 저장소에는 회사, 주소, 국가 표기가 없습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Selene은 Ollama를 지원하고 메시징 연동을 갖춘 MIT 라이선스 데스크톱 에이전트 앱의 소스를 읽어 보고 싶고, 개발자가 유지보수를 중단했다고 밝힌 점을 받아들이는 사용자에게 맞습니다.",
          "유보할 점: 개발자가 유지보수를 중단했다고 밝혔고, 개인정보 처리방침, 약관, 회사 이름을 찾지 못했으며, 최신 릴리스에 설치 파일이 첨부되어 있지 않습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/ogkai11/selene) — README와 라이선스 파일.",
          "[릴리스](https://github.com/ogkai11/selene/releases) — 릴리스 기록과 배포 파일.",
          "[0.3.5 릴리스 노트](https://github.com/ogkai11/selene/blob/main/RELEASE_NOTES_v0.3.5.md) — 최신 릴리스의 변경 사항.",
          "[웹사이트](https://selene.engineer) — 기능, 플랫폼, 연동.",
          "[커밋 기록](https://github.com/ogkai11/selene/commits/main) — README 유지보수 안내의 날짜."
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
