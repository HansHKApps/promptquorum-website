// Tandem Browser Review: a desktop browser that AI agents operate over MCP or HTTP (Robin Waslander)
// Slug: tandem-browser-review
// Companion to: browseros-review, nanobrowser-review, browser-mcp-review
// Sources (read 2026-12-25, no hands-on testing): tandembrowser.org, github.com/hydro13/tandem-browser (README, CHANGELOG, SECURITY,
// docs/platform-support.md, source at tag v1.11.7 and main, releases, issues). Fact file: docs/name-search-facts/tandem-browser.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://tandembrowser.org",
    "nugget": {
      "angle": "download trails security fixes",
      "fact": "The latest downloadable release, v1.11.7, was published before the two entries the project’s changelog marks as security fixes (v1.11.8 preview routes without authentication, v1.11.9 /status exposing the active tab); both are in the source only.",
      "sourceUrl": "https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser Download Trails Its Security Fixes",
    "seoTitle": "Tandem Browser Download Trails Its Security Fixes",
    "intro": "Tandem Browser is an open-source desktop browser that AI agents can operate while you use it, built by Robin Waslander. This review is based on the [official website](https://tandembrowser.org), the [source repository](https://github.com/hydro13/tandem-browser) and its release page, read on 25 December 2026; the last code update we saw is dated 10 December 2026. PromptQuorum has not installed or tested Tandem Browser.",
    "metaDescription": "Tandem Browser lets AI agents work in your logged-in sessions. Its download, 1.11.7, predates two security fixes in the source. Check before installing.",
    "twitterDescription": "Tandem Browser review: agents share your tabs and logins. The ready-made download is older than two security fixes in the source.",
    "audience": "People who want an AI agent to work in their own browser sessions and need to know what that agent, and their network, can reach.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser review",
    "targetKeywords": [
      "tandem browser review",
      "tandem browser",
      "tandem browser download",
      "is tandem browser safe",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser github"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser is a free desktop browser that lets AI agents work in the same tabs and logins as you.** **Its ready-made download, version 1.11.7, was, when we checked on 25 December 2026, older than two security fixes found only in the source code, so read the install notes first.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Tandem Browser work with a local model?",
        "answer": "Yes, according to the maker. Tandem includes no model; you connect an agent program through MCP (Model Context Protocol) or HTTP, and the project names local Ollama and LM Studio models among the options.",
        "bullets": [
          "The README we read has no setup steps specific to Ollama or LM Studio.",
          "Ready-made builds exist for Apple Silicon Macs and Windows 11 x64.",
          "Free under the MIT licence."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Tandem Browser",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Tandem Browser?",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "What the Project Says It Does",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Tandem Browser Alternatives",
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
            "text": "Tandem Browser is an MIT-licensed desktop browser with a built-in interface for AI agents."
          },
          {
            "type": "plain-terms",
            "text": "You browse as usual, and a connected agent can read pages, click and type in the same browser, then hand back to you when it needs a person."
          }
        ],
        "items": [
          "Status: the README calls it a public developer preview.",
          "Maintenance: the newest code changes are dated 10 December 2026, so no stale-project warning applies.",
          "Models: none included; page content goes wherever your agent’s model runs.",
          "Platforms: macOS on Apple Silicon and Windows 11 x64; Linux from source, best effort.",
          "Maker: Robin Waslander, whose GitHub profile gives Belgium as location."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project’s website, repository and release files. PromptQuorum has not run Tandem Browser or inspected its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Tandem Browser",
        "content": "**Check which version you are getting: the newest download is older than the newest source code.**",
        "items": [
          "What the download lacks: the [changelog](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) lists two security fixes after 1.11.7. Version 1.11.8 adds a login token to page-preview routes that anyone who could reach the API port could use; 1.11.9 stops a status address from showing the active tab’s URL and title without a token.",
          "Who could reach it: per the source code, the agent interface listens on all network interfaces by default, so other devices on your local network or tailnet are the concern.",
          "What you can do: build the current source (Node.js 22 or later), or wait for a newer download and keep 1.11.7 off shared or untrusted networks.",
          "Be careful: the Windows builds are unsigned, and the [README](https://github.com/hydro13/tandem-browser) says not to expose the API port to the public internet.",
          "Alternatives: [BrowserOS](/power-local-llm/browseros-review) has its own chat for local models; [Nanobrowser](/power-local-llm/nanobrowser-review) adds an agent to the browser you already have.",
          "What this page adds: the version gap between download and source, checked against both."
        ],
        "note": "Read on 25 December 2026. A newer release may have closed the gap since; compare its number with the changelog."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "What Is Tandem Browser?",
        "content": [
          "**Tandem Browser is an Electron-based desktop browser in which a person and one or more AI agents share the same session.** The agent works with the page structure and network log instead of relying on screenshots, according to the project.",
          "The maker says he first built it for OpenClaw agents and then opened it to any agent that speaks MCP or HTTP. The repository is MIT-licensed, and the security policy describes it as maintained by one person."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Tandem Browser is downloaded from the GitHub Releases page; we found no app store listing.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "How to get it": "[Release 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, about 255 MB"
          },
          {
            "Option": "Windows 11 x64",
            "How to get it": "[Release 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), installer or portable .exe"
          },
          {
            "Option": "Linux",
            "How to get it": "Build from [source](https://github.com/hydro13/tandem-browser)"
          },
          {
            "Option": "Website",
            "How to get it": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "No page found on the website"
          },
          {
            "Option": "Price",
            "How to get it": "Free; optional sponsorship"
          }
        ],
        "note": "The project says the Mac build is signed and notarised by Apple. The Windows release notes warn of an “unknown publisher” or SmartScreen message."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The project states operating system requirements but no memory requirement.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Mac",
            "What the sources say": "Apple Silicon (M1 or later); Intel Macs are not built or tested"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 11 x64"
          },
          {
            "Item": "Linux",
            "What the sources say": "Best effort, not a release blocker"
          },
          {
            "Item": "Source build",
            "What the sources say": "Node.js 22 or later"
          },
          {
            "Item": "Memory",
            "What the sources say": "Not stated"
          }
        ],
        "note": "Platform tiers come from the [platform support table](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). A local model needs its own memory on top of the browser."
      },
      "features": {
        "id": "key-features",
        "title": "What the Project Says It Does",
        "content": [
          "**These points are the maker’s descriptions; we have not verified them in use.**"
        ],
        "items": [
          "**Agent access.** 257 MCP tools and more than 350 HTTP endpoints, for navigation, forms, tabs, DevTools and the network log.",
          "**Shared workspaces.** Agents get their own workspace, with tab locks and explicit handoffs to you.",
          "**Remote agents.** A second machine can connect over a private Tailscale network with a token.",
          "**Security layers.** Eight layers, including blocklists, outbound checks and prompt injection defence; the security policy credits an external audit that covered several parts.",
          "**Daily browsing.** Chrome import, extensions, a local password vault and sidebar apps for messengers and mail."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**A connected agent can see and act on the sites you are signed in to.** The README itself names bank portals and internal admin tools as examples, so decide which accounts you open in this browser.",
          "Tandem runs on your computer and the maker says there is no Tandem backend and no telemetry. That does not make the whole setup local: with a cloud agent such as Claude, GPT or Gemini, the page content it reads goes to that provider.",
          "The v1.11.7 release notes say Tandem hides from websites that an AI drives the browser. Check the terms of any site before you let an agent work there."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We found no privacy policy or imprint on tandembrowser.org. Two of the blocklist feeds (URLhaus and ThreatFox) load only with your own free abuse.ch key."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tandem Browser Alternatives",
        "columns": [
          "Tool",
          "How it runs",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[BrowserOS](/power-local-llm/browseros-review)",
            "How it runs": "Its own browser",
            "Key difference": "Built-in chat that can use Ollama or LM Studio"
          },
          {
            "Tool": "[Nanobrowser](/power-local-llm/nanobrowser-review)",
            "How it runs": "Browser extension",
            "Key difference": "Brings its own agent; local or cloud models"
          },
          {
            "Tool": "[Browser MCP](/power-local-llm/browser-mcp-review)",
            "How it runs": "Extension and MCP server",
            "Key difference": "Lets your AI app use your existing Chrome"
          }
        ],
        "note": "Details come from each tool’s review; we have not tested them against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which version should I download?",
            "a": "When we checked, the newest release was 1.11.7. A download numbered 1.11.9 or higher should include both fixes named above; confirm that in its release notes."
          },
          {
            "q": "Is Linux supported?",
            "a": "Only on a best-effort basis from source. A user report from March 2026 about session inheritance failing on Linux was still open when we checked."
          },
          {
            "q": "Do I need Tailscale?",
            "a": "No. It is only needed when the agent runs on a different machine from the browser."
          },
          {
            "q": "How do I report a security problem?",
            "a": "Use GitHub’s private vulnerability reporting, linked in the project’s [security policy](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Tandem Browser suits people who run an AI agent and want it to work beside them in one real browser, and who accept a developer preview. On a shared network we would not run the 1.11.7 download as it is, and anyone who wants a ready chat window with a local model will find BrowserOS or Nanobrowser closer to that."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Tandem Browser website](https://tandembrowser.org), read 25 December 2026.",
          "[GitHub repository](https://github.com/hydro13/tandem-browser): README, source code, platform support table and issues.",
          "[Changelog](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) and [releases](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[Security policy](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[GitHub profile of the maintainer](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[BrowserOS Review](/power-local-llm/browseros-review): an AI browser with local model support.",
          "[Nanobrowser Review](/power-local-llm/nanobrowser-review): an agent extension for your browser.",
          "[Browser MCP Review](/power-local-llm/browser-mcp-review): connect an AI app to your own Chrome.",
          "[Local LLM Software Directory](/directory): the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Tandem Browser Download Trails Its Security Fixes",
      "description": "Tandem Browser lets AI agents work in your logged-in sessions. Its download, 1.11.7, predates two security fixes in the source. Check before installing.",
      "url": "https://www.promptquorum.com/power-local-llm/tandem-browser-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Users of AI agents who want an agent to work in a shared desktop browser"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Tandem Browser",
          "url": "https://tandembrowser.org",
          "softwareVersion": "1.11.7",
          "operatingSystem": "macOS, Windows, Linux",
          "applicationCategory": "BrowserApplication",
          "license": "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tandem-browser-review"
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
          "name": "Tandem Browser Review",
          "item": "https://www.promptquorum.com/power-local-llm/tandem-browser-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser: Download ohne die neuesten Fixes",
    "seoTitle": "Tandem Browser: Download ohne die neuesten Fixes",
    "intro": "Tandem Browser ist ein quelloffener Desktop-Browser von Robin Waslander, den KI-Agenten bedienen können, während Sie ihn selbst nutzen. Grundlage dieses Überblicks sind die [offizielle Website](https://tandembrowser.org), das [Quellcode-Repository](https://github.com/hydro13/tandem-browser) und dessen Release-Seite, gelesen am 25. Dezember 2026; die letzte Code-Änderung, die wir gesehen haben, stammt vom 10. Dezember 2026. PromptQuorum hat Tandem Browser weder installiert noch getestet.",
    "metaDescription": "Tandem Browser lässt KI-Agenten in Ihren angemeldeten Sitzungen arbeiten. Dem Download 1.11.7 fehlen zwei Sicherheitsfixes. Vor der Installation prüfen.",
    "twitterDescription": "Tandem Browser: Agenten teilen Ihre Tabs und Anmeldungen. Der fertige Download ist älter als zwei Sicherheitsfixes im Quellcode.",
    "audience": "Alle, die einen KI-Agenten in ihren eigenen Browser-Sitzungen arbeiten lassen wollen und wissen müssen, was der Agent und ihr Netzwerk erreichen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser Überblick",
    "targetKeywords": [
      "tandem browser",
      "tandem browser download",
      "tandem browser test",
      "ist tandem browser sicher",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser lokale ki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser ist ein kostenloser Desktop-Browser, in dem KI-Agenten mit denselben Tabs und Anmeldungen arbeiten wie Sie.** **Der fertige Download, Version 1.11.7, war bei unserer Prüfung am 25. Dezember 2026 älter als zwei Sicherheitsfixes, die nur im Quellcode standen. Lesen Sie daher zuerst die Hinweise zur Installation.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Tandem Browser mit einem lokalen Modell?",
        "answer": "Laut Entwickler ja. Tandem bringt kein Modell mit; Sie verbinden ein Agentenprogramm über MCP (Model Context Protocol) oder HTTP, und das Projekt nennt lokale Modelle über Ollama und LM Studio als Möglichkeiten.",
        "bullets": [
          "Die gelesene README enthält keine eigenen Einrichtungsschritte für Ollama oder LM Studio.",
          "Fertige Builds gibt es für Apple-Silicon-Macs und Windows 11 x64.",
          "Kostenlos unter der MIT-Lizenz."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Tandem Browser installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Tandem Browser?",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Was das Projekt verspricht",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen zu Tandem Browser",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Tandem Browser ist ein Desktop-Browser unter MIT-Lizenz mit eingebauter Schnittstelle für KI-Agenten."
          },
          {
            "type": "plain-terms",
            "text": "Sie surfen wie gewohnt, und ein verbundener Agent kann im selben Browser Seiten lesen, klicken und tippen und gibt an Sie zurück, wenn er einen Menschen braucht."
          }
        ],
        "items": [
          "Status: Die README nennt es eine öffentliche Entwicklervorschau.",
          "Pflege: Die neuesten Code-Änderungen sind vom 10. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Modelle: keines enthalten; Seiteninhalte gehen dorthin, wo das Modell Ihres Agenten läuft.",
          "Plattformen: macOS mit Apple Silicon und Windows 11 x64; Linux aus dem Quellcode, ohne Zusage.",
          "Entwickler: Robin Waslander; sein GitHub-Profil nennt Belgien als Standort."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Überblick stützt sich auf Website, Repository und Release-Dateien des Projekts. PromptQuorum hat Tandem Browser nicht ausgeführt und seinen Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Tandem Browser installieren",
        "content": "**Prüfen Sie, welche Version Sie bekommen: Der neueste Download ist älter als der neueste Quellcode.**",
        "items": [
          "Was dem Download fehlt: Das [Änderungsprotokoll](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) führt nach 1.11.7 zwei Sicherheitsfixes auf. Version 1.11.8 verlangt ein Token für die Vorschau-Adressen, die zuvor jeder nutzen konnte, der den API-Port erreichte; 1.11.9 verhindert, dass eine Statusadresse ohne Token URL und Titel des aktiven Tabs anzeigt.",
          "Wer ihn erreichen kann: Laut Quellcode lauscht die Agenten-Schnittstelle standardmäßig auf allen Netzwerkschnittstellen; es geht also um andere Geräte in Ihrem lokalen Netz oder Tailnet.",
          "Was Sie tun können: den aktuellen Quellcode selbst bauen (Node.js 22 oder neuer) oder auf einen neueren Download warten und 1.11.7 nicht in geteilten oder fremden Netzen verwenden.",
          "Vorsicht: Die Windows-Builds sind nicht signiert, und laut [README](https://github.com/hydro13/tandem-browser) darf der API-Port nicht ins öffentliche Internet freigegeben werden.",
          "Alternativen: [BrowserOS](/de/power-local-llm/browseros-review) hat einen eigenen Chat für lokale Modelle; [Nanobrowser](/de/power-local-llm/nanobrowser-review) ergänzt Ihren vorhandenen Browser um einen Agenten.",
          "Was diese Seite ergänzt: den Versionsabstand zwischen Download und Quellcode, an beiden geprüft."
        ],
        "note": "Gelesen am 25. Dezember 2026. Ein neueres Release kann die Lücke inzwischen geschlossen haben; vergleichen Sie seine Nummer mit dem Änderungsprotokoll."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "Was ist Tandem Browser?",
        "content": [
          "**Tandem Browser ist ein Desktop-Browser auf Electron-Basis, in dem ein Mensch und ein oder mehrere KI-Agenten dieselbe Sitzung teilen.** Laut Projekt arbeitet der Agent mit Seitenstruktur und Netzwerkprotokoll, statt auf Screenshots angewiesen zu sein.",
          "Nach Angaben des Entwicklers entstand der Browser zunächst für OpenClaw-Agenten und wurde dann für jeden Agenten geöffnet, der MCP oder HTTP spricht. Das Repository steht unter MIT-Lizenz; die Sicherheitsrichtlinie beschreibt es als Ein-Personen-Projekt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Tandem Browser wird von der Release-Seite auf GitHub geladen; einen Eintrag in einem App-Store haben wir nicht gefunden.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Bezug": "[Release 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, ca. 255 MB"
          },
          {
            "Option": "Windows 11 x64",
            "Bezug": "[Release 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), Installer oder Portable-.exe"
          },
          {
            "Option": "Linux",
            "Bezug": "Aus dem [Quellcode](https://github.com/hydro13/tandem-browser) bauen"
          },
          {
            "Option": "Website",
            "Bezug": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Keine Seite auf der Website gefunden"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos; freiwilliges Sponsoring"
          }
        ],
        "note": "Laut Projekt ist der Mac-Build signiert und von Apple notarisiert. Die Release-Hinweise warnen unter Windows vor einer Meldung zu unbekanntem Herausgeber oder von SmartScreen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Das Projekt nennt Anforderungen an das Betriebssystem, aber keine an den Arbeitsspeicher.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Angaben der Quellen": "Apple Silicon (M1 oder neuer); Intel-Macs werden weder gebaut noch getestet"
          },
          {
            "Punkt": "Windows",
            "Angaben der Quellen": "Windows 11 x64"
          },
          {
            "Punkt": "Linux",
            "Angaben der Quellen": "Ohne Zusage, blockiert keine Releases"
          },
          {
            "Punkt": "Bau aus Quellcode",
            "Angaben der Quellen": "Node.js 22 oder neuer"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Angaben der Quellen": "Nicht angegeben"
          }
        ],
        "note": "Die Plattformstufen stammen aus der [Tabelle zur Plattformunterstützung](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). Ein lokales Modell braucht zusätzlich eigenen Speicher."
      },
      "features": {
        "id": "key-features",
        "title": "Was das Projekt verspricht",
        "content": [
          "**Diese Punkte sind Beschreibungen des Entwicklers; wir haben sie nicht im Betrieb überprüft.**"
        ],
        "items": [
          "**Zugriff für Agenten.** 257 MCP-Werkzeuge und mehr als 350 HTTP-Endpunkte für Navigation, Formulare, Tabs, DevTools und Netzwerkprotokoll.",
          "**Geteilte Arbeitsbereiche.** Agenten erhalten einen eigenen Arbeitsbereich mit Tab-Sperren und ausdrücklicher Übergabe an Sie.",
          "**Entfernte Agenten.** Ein zweiter Rechner kann sich mit Token über ein privates Tailscale-Netz verbinden.",
          "**Schutzschichten.** Acht Schichten, darunter Sperrlisten, Prüfung ausgehender Daten und Abwehr von Prompt Injection; die Sicherheitsrichtlinie nennt ein externes Audit, das mehrere Teile abdeckte.",
          "**Alltägliches Surfen.** Chrome-Import, Erweiterungen, lokaler Passworttresor und Seitenleisten-Apps für Messenger und E-Mail."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ein verbundener Agent kann die Seiten sehen und bedienen, bei denen Sie angemeldet sind.** Die README nennt selbst Bankportale und interne Verwaltungswerkzeuge als Beispiele; überlegen Sie daher, welche Konten Sie in diesem Browser öffnen.",
          "Tandem läuft auf Ihrem Rechner, und laut Entwickler gibt es weder ein Tandem-Backend noch Telemetrie. Damit ist aber nicht der gesamte Aufbau lokal: Bei einem Cloud-Agenten wie Claude, GPT oder Gemini gehen die gelesenen Seiteninhalte an diesen Anbieter.",
          "Laut den Release-Hinweisen zu 1.11.7 verbirgt Tandem vor Websites, dass eine KI den Browser steuert. Prüfen Sie die Nutzungsbedingungen einer Seite, bevor Sie dort einen Agenten arbeiten lassen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf tandembrowser.org haben wir weder eine Datenschutzerklärung noch ein Impressum gefunden. Zwei der Sperrlisten (URLhaus und ThreatFox) werden nur mit Ihrem eigenen kostenlosen abuse.ch-Schlüssel geladen."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen zu Tandem Browser",
        "columns": [
          "Werkzeug",
          "Betriebsart",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[BrowserOS](/de/power-local-llm/browseros-review)",
            "Betriebsart": "Eigener Browser",
            "Wesentlicher Unterschied": "Eingebauter Chat mit Ollama oder LM Studio"
          },
          {
            "Werkzeug": "[Nanobrowser](/de/power-local-llm/nanobrowser-review)",
            "Betriebsart": "Browser-Erweiterung",
            "Wesentlicher Unterschied": "Eigener Agent; lokale oder Cloud-Modelle"
          },
          {
            "Werkzeug": "[Browser MCP](/de/power-local-llm/browser-mcp-review)",
            "Betriebsart": "Erweiterung und MCP-Server",
            "Wesentlicher Unterschied": "Ihre KI-App nutzt Ihr vorhandenes Chrome"
          }
        ],
        "note": "Die Angaben stammen aus den jeweiligen Überblicken; gegeneinander getestet haben wir die Werkzeuge nicht."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Version soll ich herunterladen?",
            "a": "Bei unserer Prüfung war 1.11.7 das neueste Release. Ein Download ab Version 1.11.9 sollte beide oben genannten Fixes enthalten; prüfen Sie das in den Release-Hinweisen."
          },
          {
            "q": "Wird Linux unterstützt?",
            "a": "Nur ohne Zusage und aus dem Quellcode. Ein Nutzerbericht vom März 2026 über eine fehlschlagende Sitzungsübernahme unter Linux war bei unserer Prüfung noch offen."
          },
          {
            "q": "Brauche ich Tailscale?",
            "a": "Nein. Es ist nur nötig, wenn der Agent auf einem anderen Rechner läuft als der Browser."
          },
          {
            "q": "Wie melde ich ein Sicherheitsproblem?",
            "a": "Über die private Schwachstellenmeldung von GitHub, verlinkt in der [Sicherheitsrichtlinie](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md) des Projekts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Tandem Browser passt zu Menschen, die einen KI-Agenten betreiben, ihn in einem echten Browser neben sich arbeiten lassen wollen und eine Entwicklervorschau akzeptieren. In geteilten Netzen würden wir den Download 1.11.7 so nicht laufen lassen. Wer ein fertiges Chatfenster mit lokalem Modell sucht, ist mit BrowserOS oder Nanobrowser näher am Ziel."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Tandem Browser](https://tandembrowser.org), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/hydro13/tandem-browser): README, Quellcode, Plattformtabelle und Issues.",
          "[Änderungsprotokoll](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) und [Releases](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[Sicherheitsrichtlinie](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[GitHub-Profil des Entwicklers](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[BrowserOS im Überblick](/de/power-local-llm/browseros-review): ein KI-Browser mit lokalen Modellen.",
          "[Nanobrowser im Überblick](/de/power-local-llm/nanobrowser-review): eine Agenten-Erweiterung für Ihren Browser.",
          "[Browser MCP im Überblick](/de/power-local-llm/browser-mcp-review): eine KI-App mit dem eigenen Chrome verbinden.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog für lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser : des correctifs absents du fichier",
    "seoTitle": "Tandem Browser : des correctifs absents du fichier",
    "intro": "Tandem Browser est un navigateur de bureau open source de Robin Waslander que des agents IA peuvent piloter pendant que vous l’utilisez. Cette présentation s’appuie sur le [site officiel](https://tandembrowser.org), le [dépôt du code](https://github.com/hydro13/tandem-browser) et sa page des versions, lus le 25 décembre 2026 ; la dernière modification du code que nous avons vue date du 10 décembre 2026. PromptQuorum n’a ni installé ni testé Tandem Browser.",
    "metaDescription": "Tandem Browser laisse des agents IA agir dans vos sessions connectées. Il manque à la version 1.11.7 deux correctifs de sécurité. À vérifier avant tout.",
    "twitterDescription": "Tandem Browser : les agents partagent vos onglets et vos connexions. Le téléchargement est antérieur à deux correctifs de sécurité du code source.",
    "audience": "Les personnes qui veulent qu’un agent IA travaille dans leurs propres sessions de navigation et doivent savoir ce que cet agent, et leur réseau, peuvent atteindre.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser avis",
    "targetKeywords": [
      "tandem browser",
      "tandem browser télécharger",
      "tandem browser avis",
      "tandem browser est-il sûr",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser est un navigateur de bureau gratuit où des agents IA travaillent dans les mêmes onglets et les mêmes connexions que vous.** **Le fichier prêt à installer, la version 1.11.7, était, lors de notre vérification du 25 décembre 2026, antérieur à deux correctifs de sécurité présents dans le seul code source : lisez d’abord les notes d’installation.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Tandem Browser fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, selon son développeur. Tandem ne contient aucun modèle : vous connectez un programme agent par MCP (Model Context Protocol) ou HTTP, et le projet cite les modèles locaux via Ollama et LM Studio parmi les options.",
        "bullets": [
          "Le README lu ne donne pas d’étapes propres à Ollama ou LM Studio.",
          "Des versions prêtes existent pour les Mac Apple Silicon et Windows 11 x64.",
          "Gratuit, sous licence MIT."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Tandem Browser",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Tandem Browser ?",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "Où le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Ce que le projet annonce",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives à Tandem Browser",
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
            "text": "Tandem Browser est un navigateur de bureau sous licence MIT doté d’une interface pour les agents IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous naviguez comme d’habitude ; un agent connecté peut lire les pages, cliquer et saisir du texte dans ce même navigateur, puis vous rend la main quand il a besoin d’une personne."
          }
        ],
        "items": [
          "Statut : le README parle d’une préversion publique destinée aux développeurs.",
          "Suivi : les dernières modifications du code datent du 10 décembre 2026, aucun avertissement d’abandon ne s’applique.",
          "Modèles : aucun n’est fourni ; le contenu des pages va là où tourne le modèle de votre agent.",
          "Plateformes : macOS sur Apple Silicon et Windows 11 x64 ; Linux depuis le code source, sans garantie.",
          "Auteur : Robin Waslander, dont le profil GitHub indique la Belgique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation repose sur le site, le dépôt et les fichiers publiés du projet. PromptQuorum n’a pas exécuté Tandem Browser ni inspecté son trafic réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Tandem Browser",
        "content": "**Vérifiez la version que vous obtenez : le dernier téléchargement est plus ancien que le dernier code source.**",
        "items": [
          "Ce qui manque au fichier : le [journal des modifications](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) signale deux correctifs de sécurité après la 1.11.7. La 1.11.8 exige un jeton sur les adresses d’aperçu, jusque-là utilisables par quiconque atteignait le port de l’API ; la 1.11.9 empêche une adresse d’état d’afficher sans jeton l’URL et le titre de l’onglet actif.",
          "Qui pourrait l’atteindre : d’après le code source, l’interface des agents écoute par défaut sur toutes les interfaces réseau ; sont donc concernés les autres appareils de votre réseau local ou de votre tailnet.",
          "Que faire : compiler le code actuel (Node.js 22 ou plus récent), ou attendre un nouveau téléchargement et ne pas utiliser la 1.11.7 sur un réseau partagé ou inconnu.",
          "Prudence : les versions Windows ne sont pas signées, et le [README](https://github.com/hydro13/tandem-browser) demande de ne pas exposer le port de l’API à l’internet public.",
          "Alternatives : [BrowserOS](/fr/power-local-llm/browseros-review) possède son propre chat pour modèles locaux ; [Nanobrowser](/fr/power-local-llm/nanobrowser-review) ajoute un agent à votre navigateur actuel.",
          "Ce que cette page apporte : l’écart de version entre le téléchargement et le code, vérifié des deux côtés."
        ],
        "note": "Lu le 25 décembre 2026. Une version plus récente a pu combler l’écart depuis ; comparez son numéro avec le journal des modifications."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "Qu’est-ce que Tandem Browser ?",
        "content": [
          "**Tandem Browser est un navigateur de bureau fondé sur Electron dans lequel une personne et un ou plusieurs agents IA partagent la même session.** Selon le projet, l’agent travaille avec la structure des pages et le journal réseau au lieu de dépendre de captures d’écran.",
          "Le développeur dit l’avoir d’abord conçu pour les agents OpenClaw, puis ouvert à tout agent compatible MCP ou HTTP. Le dépôt est sous licence MIT et la politique de sécurité le décrit comme maintenu par une seule personne."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**Tandem Browser se télécharge depuis la page des versions sur GitHub ; nous n’avons trouvé aucune fiche sur un magasin d’applications.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Comment l’obtenir": "[Version 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, env. 255 Mo"
          },
          {
            "Option": "Windows 11 x64",
            "Comment l’obtenir": "[Version 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), installeur ou .exe portable"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "Compiler le [code source](https://github.com/hydro13/tandem-browser)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "Aucune page trouvée sur le site"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; parrainage facultatif"
          }
        ],
        "note": "Le projet indique que la version Mac est signée et notariée par Apple. Sous Windows, les notes de version préviennent d’un message « éditeur inconnu » ou SmartScreen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le projet précise les systèmes requis, mais aucune quantité de mémoire.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple Silicon (M1 ou plus) ; Mac Intel ni compilés ni testés"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 11 x64"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "Sans garantie, ne bloque pas une version"
          },
          {
            "Élément": "Compilation",
            "Ce que disent les sources": "Node.js 22 ou plus récent"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "Non précisée"
          }
        ],
        "note": "Les niveaux de prise en charge viennent du [tableau des plateformes](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). Un modèle local demande sa propre mémoire en plus."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que le projet annonce",
        "content": [
          "**Ces points sont les descriptions du développeur ; nous ne les avons pas vérifiés à l’usage.**"
        ],
        "items": [
          "**Accès des agents.** 257 outils MCP et plus de 350 points d’accès HTTP pour la navigation, les formulaires, les onglets, les DevTools et le journal réseau.",
          "**Espaces partagés.** Chaque agent dispose de son espace, avec verrouillage d’onglets et passage de relais explicite.",
          "**Agents distants.** Une seconde machine peut se connecter par un réseau privé Tailscale avec un jeton.",
          "**Couches de sécurité.** Huit couches, dont listes de blocage, contrôle des données sortantes et défense contre l’injection de prompt ; la politique de sécurité mentionne un audit externe portant sur plusieurs parties.",
          "**Navigation courante.** Import depuis Chrome, extensions, coffre local de mots de passe et applications latérales de messagerie."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Un agent connecté peut voir et utiliser les sites sur lesquels vous êtes identifié.** Le README cite lui-même les portails bancaires et les outils d’administration internes : choisissez donc les comptes que vous ouvrez dans ce navigateur.",
          "Tandem s’exécute sur votre ordinateur et, selon le développeur, n’a ni serveur Tandem ni télémétrie. L’ensemble n’est pas local pour autant : avec un agent cloud comme Claude, GPT ou Gemini, le contenu des pages lues part chez ce fournisseur.",
          "Les notes de la version 1.11.7 indiquent que Tandem masque aux sites qu’une IA pilote le navigateur. Vérifiez les conditions d’un site avant d’y faire travailler un agent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n’avons trouvé ni politique de confidentialité ni mentions légales sur tandembrowser.org. Deux des listes de blocage (URLhaus et ThreatFox) ne se chargent qu’avec votre propre clé abuse.ch gratuite."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives à Tandem Browser",
        "columns": [
          "Outil",
          "Mode de fonctionnement",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[BrowserOS](/fr/power-local-llm/browseros-review)",
            "Mode de fonctionnement": "Navigateur à part entière",
            "Différence principale": "Chat intégré avec Ollama ou LM Studio"
          },
          {
            "Outil": "[Nanobrowser](/fr/power-local-llm/nanobrowser-review)",
            "Mode de fonctionnement": "Extension",
            "Différence principale": "Son propre agent ; modèles locaux ou cloud"
          },
          {
            "Outil": "[Browser MCP](/fr/power-local-llm/browser-mcp-review)",
            "Mode de fonctionnement": "Extension et serveur MCP",
            "Différence principale": "Votre application IA utilise votre Chrome"
          }
        ],
        "note": "Les informations viennent de la présentation de chaque outil ; nous ne les avons pas comparés par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelle version télécharger ?",
            "a": "Lors de notre vérification, la plus récente était la 1.11.7. Un téléchargement numéroté 1.11.9 ou plus devrait contenir les deux correctifs cités ; confirmez-le dans ses notes de version."
          },
          {
            "q": "Linux est-il pris en charge ?",
            "a": "Seulement sans garantie et depuis le code source. Un signalement d’utilisateur de mars 2026 sur l’héritage de session défaillant sous Linux était encore ouvert."
          },
          {
            "q": "Tailscale est-il nécessaire ?",
            "a": "Non. Il ne sert que si l’agent tourne sur une autre machine que le navigateur."
          },
          {
            "q": "Comment signaler une faille ?",
            "a": "Par le signalement privé de GitHub, indiqué dans la [politique de sécurité](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md) du projet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Tandem Browser convient à qui exploite un agent IA, veut le voir travailler à ses côtés dans un vrai navigateur et accepte une préversion. Sur un réseau partagé, nous n’utiliserions pas le téléchargement 1.11.7 tel quel. Pour une fenêtre de chat prête avec un modèle local, BrowserOS ou Nanobrowser s’en approchent davantage."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Tandem Browser](https://tandembrowser.org), lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/hydro13/tandem-browser) : README, code source, tableau des plateformes et tickets.",
          "[Journal des modifications](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) et [versions](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[Politique de sécurité](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[Profil GitHub du mainteneur](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[BrowserOS : présentation](/fr/power-local-llm/browseros-review) : un navigateur IA avec modèles locaux.",
          "[Nanobrowser : présentation](/fr/power-local-llm/nanobrowser-review) : une extension agent pour votre navigateur.",
          "[Browser MCP : présentation](/fr/power-local-llm/browser-mcp-review) : relier une application IA à votre Chrome.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser: la descarga llega sin los parches",
    "seoTitle": "Tandem Browser: la descarga llega sin los parches",
    "intro": "Tandem Browser es un navegador de escritorio de código abierto, creado por Robin Waslander, que agentes de IA pueden manejar mientras tú lo usas. Esta reseña se basa en el [sitio oficial](https://tandembrowser.org), el [repositorio del código](https://github.com/hydro13/tandem-browser) y su página de versiones, leídos el 25 de diciembre de 2026; el último cambio de código que vimos es del 10 de diciembre de 2026. PromptQuorum no ha instalado ni probado Tandem Browser.",
    "metaDescription": "Tandem Browser deja que agentes de IA actúen en tus sesiones abiertas. A la descarga 1.11.7 le faltan dos parches de seguridad. Revísalo antes.",
    "twitterDescription": "Tandem Browser: los agentes comparten tus pestañas y sesiones. La descarga es anterior a dos parches de seguridad del código fuente.",
    "audience": "Quienes quieren que un agente de IA trabaje en sus propias sesiones del navegador y necesitan saber qué pueden alcanzar ese agente y su red.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Tandem Browser",
    "targetKeywords": [
      "tandem browser",
      "tandem browser descargar",
      "tandem browser opiniones",
      "es seguro tandem browser",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser es un navegador de escritorio gratuito en el que agentes de IA trabajan con las mismas pestañas y sesiones que tú.** **La descarga lista para instalar, la versión 1.11.7, era, cuando lo comprobamos el 25 de diciembre de 2026, anterior a dos parches de seguridad que solo estaban en el código fuente, así que lee antes las notas de instalación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Tandem Browser con un modelo local?",
        "answer": "Sí, según su desarrollador. Tandem no incluye ningún modelo: conectas un programa agente por MCP (Model Context Protocol) o HTTP, y el proyecto cita entre las opciones los modelos locales de Ollama y LM Studio.",
        "bullets": [
          "El README que leímos no trae pasos específicos para Ollama ni LM Studio.",
          "Hay versiones listas para Mac con Apple Silicon y Windows 11 x64.",
          "Gratis, con licencia MIT."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Tandem Browser",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Tandem Browser?",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Lo que anuncia el proyecto",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas a Tandem Browser",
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
            "text": "Tandem Browser es un navegador de escritorio con licencia MIT que incluye una interfaz para agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Navegas como siempre y un agente conectado puede leer páginas, hacer clic y escribir en el mismo navegador, y te devuelve el control cuando necesita a una persona."
          }
        ],
        "items": [
          "Estado: el README lo llama una versión preliminar pública para desarrolladores.",
          "Mantenimiento: los últimos cambios de código son del 10 de diciembre de 2026, así que no corresponde un aviso de proyecto abandonado.",
          "Modelos: no incluye ninguno; el contenido de las páginas va adonde se ejecute el modelo de tu agente.",
          "Plataformas: macOS con Apple Silicon y Windows 11 x64; Linux desde el código, sin garantías.",
          "Autor: Robin Waslander, cuyo perfil de GitHub indica Bélgica."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se apoya en el sitio, el repositorio y los archivos publicados del proyecto. PromptQuorum no ha ejecutado Tandem Browser ni ha inspeccionado su tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Tandem Browser",
        "content": "**Comprueba qué versión recibes: la última descarga es más antigua que el último código fuente.**",
        "items": [
          "Lo que le falta a la descarga: el [registro de cambios](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) recoge dos parches de seguridad posteriores a la 1.11.7. La 1.11.8 exige un token en las direcciones de vista previa, que antes podía usar cualquiera que llegara al puerto de la API; la 1.11.9 impide que una dirección de estado muestre sin token la URL y el título de la pestaña activa.",
          "Quién podría llegar: según el código fuente, la interfaz para agentes escucha por defecto en todas las interfaces de red, así que importan los demás dispositivos de tu red local o tailnet.",
          "Qué puedes hacer: compilar el código actual (Node.js 22 o posterior) o esperar una descarga más nueva y no usar la 1.11.7 en redes compartidas o desconocidas.",
          "Cuidado: las versiones para Windows no están firmadas, y el [README](https://github.com/hydro13/tandem-browser) pide no exponer el puerto de la API a internet.",
          "Alternativas: [BrowserOS](/es/power-local-llm/browseros-review) tiene su propio chat para modelos locales; [Nanobrowser](/es/power-local-llm/nanobrowser-review) añade un agente al navegador que ya usas.",
          "Qué aporta esta página: la diferencia de versión entre la descarga y el código, comprobada en ambos."
        ],
        "note": "Leído el 25 de diciembre de 2026. Una versión posterior puede haber cerrado la diferencia; compara su número con el registro de cambios."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "¿Qué es Tandem Browser?",
        "content": [
          "**Tandem Browser es un navegador de escritorio basado en Electron en el que una persona y uno o varios agentes de IA comparten la misma sesión.** Según el proyecto, el agente trabaja con la estructura de la página y el registro de red en lugar de depender de capturas de pantalla.",
          "El desarrollador cuenta que primero lo creó para agentes OpenClaw y luego lo abrió a cualquier agente compatible con MCP o HTTP. El repositorio tiene licencia MIT y la política de seguridad lo describe como mantenido por una sola persona."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Tandem Browser se descarga de la página de versiones de GitHub; no encontramos ficha en ninguna tienda de aplicaciones.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[Versión 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, unos 255 MB"
          },
          {
            "Opción": "Windows 11 x64",
            "Cómo conseguirlo": "[Versión 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), instalador o .exe portátil"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "Compilar desde el [código](https://github.com/hydro13/tandem-browser)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "No hay página en el sitio"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis; patrocinio opcional"
          }
        ],
        "note": "El proyecto indica que la versión para Mac está firmada y notarizada por Apple. En Windows, las notas de la versión avisan de un mensaje de editor desconocido o de SmartScreen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El proyecto indica los sistemas necesarios, pero no una cantidad de memoria.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Lo que dicen las fuentes": "Apple Silicon (M1 o posterior); Intel no se compila ni se prueba"
          },
          {
            "Elemento": "Windows",
            "Lo que dicen las fuentes": "Windows 11 x64"
          },
          {
            "Elemento": "Linux",
            "Lo que dicen las fuentes": "Sin garantías; no frena una versión"
          },
          {
            "Elemento": "Compilación",
            "Lo que dicen las fuentes": "Node.js 22 o posterior"
          },
          {
            "Elemento": "Memoria",
            "Lo que dicen las fuentes": "No se indica"
          }
        ],
        "note": "Los niveles de soporte salen de la [tabla de plataformas](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). Un modelo local necesita además su propia memoria."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que anuncia el proyecto",
        "content": [
          "**Estos puntos son descripciones del desarrollador; no los hemos verificado en uso.**"
        ],
        "items": [
          "**Acceso para agentes.** 257 herramientas MCP y más de 350 puntos de acceso HTTP para navegación, formularios, pestañas, DevTools y registro de red.",
          "**Espacios compartidos.** Cada agente tiene su espacio de trabajo, con bloqueo de pestañas y entrega explícita del control.",
          "**Agentes remotos.** Un segundo equipo puede conectarse por una red privada Tailscale con un token.",
          "**Capas de seguridad.** Ocho capas, entre ellas listas de bloqueo, control de datos salientes y defensa contra la inyección de prompts; la política de seguridad menciona una auditoría externa que abarcó varias partes.",
          "**Navegación diaria.** Importación desde Chrome, extensiones, almacén local de contraseñas y apps laterales de mensajería y correo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Un agente conectado puede ver y usar los sitios en los que has iniciado sesión.** El propio README pone como ejemplos portales bancarios y herramientas internas de administración, así que decide qué cuentas abres en este navegador.",
          "Tandem se ejecuta en tu equipo y, según el desarrollador, no tiene servidor propio ni telemetría. Eso no hace local todo el montaje: con un agente en la nube como Claude, GPT o Gemini, el contenido de las páginas que lee llega a ese proveedor.",
          "Las notas de la versión 1.11.7 dicen que Tandem oculta a los sitios que una IA maneja el navegador. Revisa las condiciones de un sitio antes de dejar que un agente trabaje allí."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No encontramos política de privacidad ni aviso legal en tandembrowser.org. Dos de las listas de bloqueo (URLhaus y ThreatFox) solo se cargan con tu propia clave gratuita de abuse.ch."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas a Tandem Browser",
        "columns": [
          "Herramienta",
          "Cómo funciona",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[BrowserOS](/es/power-local-llm/browseros-review)",
            "Cómo funciona": "Navegador propio",
            "Diferencia principal": "Chat integrado con Ollama o LM Studio"
          },
          {
            "Herramienta": "[Nanobrowser](/es/power-local-llm/nanobrowser-review)",
            "Cómo funciona": "Extensión",
            "Diferencia principal": "Agente propio; modelos locales o en la nube"
          },
          {
            "Herramienta": "[Browser MCP](/es/power-local-llm/browser-mcp-review)",
            "Cómo funciona": "Extensión y servidor MCP",
            "Diferencia principal": "Tu app de IA usa tu Chrome actual"
          }
        ],
        "note": "Los datos proceden de la reseña de cada herramienta; no las hemos probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué versión debo descargar?",
            "a": "Cuando lo comprobamos, la más reciente era la 1.11.7. Una descarga con número 1.11.9 o superior debería incluir los dos parches citados; confírmalo en sus notas."
          },
          {
            "q": "¿Es compatible con Linux?",
            "a": "Solo sin garantías y desde el código. Un informe de un usuario de marzo de 2026 sobre un fallo al heredar sesiones en Linux seguía abierto."
          },
          {
            "q": "¿Necesito Tailscale?",
            "a": "No. Solo hace falta si el agente se ejecuta en un equipo distinto del navegador."
          },
          {
            "q": "¿Cómo aviso de un problema de seguridad?",
            "a": "Con el aviso privado de vulnerabilidades de GitHub, enlazado en la [política de seguridad](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md) del proyecto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Tandem Browser encaja con quien usa un agente de IA, quiere que trabaje a su lado en un navegador real y acepta una versión preliminar. En una red compartida, no usaríamos la descarga 1.11.7 tal cual. Quien busque una ventana de chat lista con un modelo local estará más cerca con BrowserOS o Nanobrowser."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Tandem Browser](https://tandembrowser.org), leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/hydro13/tandem-browser): README, código fuente, tabla de plataformas e incidencias.",
          "[Registro de cambios](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) y [versiones](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[Política de seguridad](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[Perfil de GitHub del responsable](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de BrowserOS](/es/power-local-llm/browseros-review): un navegador con IA y modelos locales.",
          "[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review): una extensión agente para tu navegador.",
          "[Reseña de Browser MCP](/es/power-local-llm/browser-mcp-review): conecta una app de IA a tu Chrome.",
          "[Directorio de software para LLM locales](/es/directory): el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser: o download vem sem duas correções",
    "seoTitle": "Tandem Browser: o download vem sem duas correções",
    "intro": "O Tandem Browser é um navegador de desktop de código aberto, criado por Robin Waslander, que agentes de IA podem operar enquanto você o usa. Esta análise se baseia no [site oficial](https://tandembrowser.org), no [repositório do código](https://github.com/hydro13/tandem-browser) e na página de versões, lidos em 25 de dezembro de 2026; a última alteração de código que vimos é de 10 de dezembro de 2026. A PromptQuorum não instalou nem testou o Tandem Browser.",
    "metaDescription": "O Tandem Browser deixa agentes de IA agirem nas suas sessões logadas. Faltam ao download 1.11.7 duas correções de segurança. Confira antes de instalar.",
    "twitterDescription": "Tandem Browser: os agentes compartilham suas abas e logins. O download é anterior a duas correções de segurança do código-fonte.",
    "audience": "Quem quer que um agente de IA trabalhe nas próprias sessões do navegador e precisa saber o que esse agente, e a rede, conseguem alcançar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Tandem Browser",
    "targetKeywords": [
      "tandem browser",
      "tandem browser download",
      "tandem browser análise",
      "tandem browser é seguro",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Tandem Browser é um navegador de desktop gratuito em que agentes de IA trabalham nas mesmas abas e logins que você.** **O download pronto, a versão 1.11.7, era, quando conferimos em 25 de dezembro de 2026, anterior a duas correções de segurança que só estavam no código-fonte; leia antes as notas de instalação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Tandem Browser funciona com um modelo local?",
        "answer": "Sim, segundo o desenvolvedor. O Tandem não traz nenhum modelo: você conecta um programa agente por MCP (Model Context Protocol) ou HTTP, e o projeto cita entre as opções os modelos locais do Ollama e do LM Studio.",
        "bullets": [
          "O README que lemos não traz passos específicos para Ollama ou LM Studio.",
          "Há versões prontas para Mac com Apple Silicon e Windows 11 x64.",
          "Gratuito, sob licença MIT."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Tandem Browser",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Tandem Browser?",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "O que o projeto promete",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas ao Tandem Browser",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Tandem Browser é um navegador de desktop sob licença MIT com uma interface própria para agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Você navega como sempre, e um agente conectado pode ler páginas, clicar e digitar no mesmo navegador, devolvendo o controle quando precisa de uma pessoa."
          }
        ],
        "items": [
          "Situação: o README o chama de prévia pública para desenvolvedores.",
          "Manutenção: as alterações de código mais recentes são de 10 de dezembro de 2026, então não cabe aviso de projeto parado.",
          "Modelos: nenhum incluído; o conteúdo das páginas vai para onde roda o modelo do seu agente.",
          "Plataformas: macOS com Apple Silicon e Windows 11 x64; Linux a partir do código, sem garantia.",
          "Autor: Robin Waslander, cujo perfil no GitHub indica a Bélgica."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se apoia no site, no repositório e nos arquivos publicados do projeto. A PromptQuorum não executou o Tandem Browser nem inspecionou seu tráfego de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Tandem Browser",
        "content": "**Confira qual versão você vai receber: o download mais novo é mais antigo que o código-fonte mais novo.**",
        "items": [
          "O que falta no download: o [registro de alterações](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) lista duas correções de segurança depois da 1.11.7. A 1.11.8 passa a exigir um token nos endereços de pré-visualização, que antes qualquer um que alcançasse a porta da API podia usar; a 1.11.9 impede que um endereço de status mostre sem token a URL e o título da aba ativa.",
          "Quem poderia alcançar: segundo o código-fonte, a interface para agentes escuta por padrão em todas as interfaces de rede, então contam os outros aparelhos da sua rede local ou tailnet.",
          "O que fazer: compilar o código atual (Node.js 22 ou mais recente) ou esperar um download novo e não usar a 1.11.7 em redes compartilhadas ou desconhecidas.",
          "Atenção: as versões para Windows não são assinadas, e o [README](https://github.com/hydro13/tandem-browser) pede para não expor a porta da API à internet.",
          "Alternativas: o [BrowserOS](/pt/power-local-llm/browseros-review) tem chat próprio para modelos locais; o [Nanobrowser](/pt/power-local-llm/nanobrowser-review) acrescenta um agente ao navegador que você já usa.",
          "O que esta página acrescenta: a diferença de versão entre o download e o código, conferida nos dois."
        ],
        "note": "Lido em 25 de dezembro de 2026. Uma versão mais nova pode ter fechado a diferença; compare o número dela com o registro de alterações."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "O que é o Tandem Browser?",
        "content": [
          "**O Tandem Browser é um navegador de desktop baseado em Electron em que uma pessoa e um ou mais agentes de IA compartilham a mesma sessão.** Segundo o projeto, o agente trabalha com a estrutura da página e o registro de rede em vez de depender de capturas de tela.",
          "O desenvolvedor conta que o criou primeiro para agentes OpenClaw e depois o abriu a qualquer agente que fale MCP ou HTTP. O repositório tem licença MIT, e a política de segurança o descreve como mantido por uma única pessoa."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Tandem Browser é baixado da página de versões no GitHub; não encontramos página em nenhuma loja de aplicativos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac (Apple Silicon)",
            "Como obter": "[Versão 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, cerca de 255 MB"
          },
          {
            "Opção": "Windows 11 x64",
            "Como obter": "[Versão 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), instalador ou .exe portátil"
          },
          {
            "Opção": "Linux",
            "Como obter": "Compilar a partir do [código](https://github.com/hydro13/tandem-browser)"
          },
          {
            "Opção": "Site",
            "Como obter": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Nenhuma página encontrada no site"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; patrocínio opcional"
          }
        ],
        "note": "O projeto informa que a versão para Mac é assinada e autenticada pela Apple. No Windows, as notas da versão avisam de uma mensagem de editor desconhecido ou do SmartScreen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O projeto informa os sistemas exigidos, mas nenhuma quantidade de memória.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Mac",
            "O que dizem as fontes": "Apple Silicon (M1 ou mais novo); Intel não é compilado nem testado"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "Windows 11 x64"
          },
          {
            "Item": "Linux",
            "O que dizem as fontes": "Sem garantia; não trava uma versão"
          },
          {
            "Item": "Compilação",
            "O que dizem as fontes": "Node.js 22 ou mais recente"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "Não informada"
          }
        ],
        "note": "Os níveis de suporte vêm da [tabela de plataformas](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). Um modelo local precisa ainda de memória própria."
      },
      "features": {
        "id": "key-features",
        "title": "O que o projeto promete",
        "content": [
          "**Estes pontos são descrições do desenvolvedor; não os verificamos em uso.**"
        ],
        "items": [
          "**Acesso dos agentes.** 257 ferramentas MCP e mais de 350 endpoints HTTP para navegação, formulários, abas, DevTools e registro de rede.",
          "**Espaços compartilhados.** Cada agente tem seu espaço de trabalho, com bloqueio de abas e passagem explícita do controle.",
          "**Agentes remotos.** Uma segunda máquina pode se conectar por uma rede privada Tailscale com um token.",
          "**Camadas de segurança.** Oito camadas, com listas de bloqueio, checagem de dados enviados e defesa contra injeção de prompt; a política de segurança menciona uma auditoria externa que cobriu várias partes.",
          "**Navegação do dia a dia.** Importação do Chrome, extensões, cofre local de senhas e apps laterais de mensagens e e-mail."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Um agente conectado pode ver e usar os sites em que você está logado.** O próprio README cita portais de banco e ferramentas internas de administração como exemplos, então decida quais contas abrir neste navegador.",
          "O Tandem roda no seu computador e, segundo o desenvolvedor, não tem servidor próprio nem telemetria. Isso não torna local o conjunto todo: com um agente na nuvem como Claude, GPT ou Gemini, o conteúdo das páginas lidas vai para esse provedor.",
          "As notas da versão 1.11.7 dizem que o Tandem esconde dos sites que uma IA está conduzindo o navegador. Confira os termos de um site antes de deixar um agente trabalhar nele."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não encontramos política de privacidade nem informações legais em tandembrowser.org. Duas das listas de bloqueio (URLhaus e ThreatFox) só carregam com a sua própria chave gratuita da abuse.ch."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas ao Tandem Browser",
        "columns": [
          "Ferramenta",
          "Como funciona",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[BrowserOS](/pt/power-local-llm/browseros-review)",
            "Como funciona": "Navegador próprio",
            "Principal diferença": "Chat embutido com Ollama ou LM Studio"
          },
          {
            "Ferramenta": "[Nanobrowser](/pt/power-local-llm/nanobrowser-review)",
            "Como funciona": "Extensão",
            "Principal diferença": "Agente próprio; modelos locais ou na nuvem"
          },
          {
            "Ferramenta": "[Browser MCP](/pt/power-local-llm/browser-mcp-review)",
            "Como funciona": "Extensão e servidor MCP",
            "Principal diferença": "Seu app de IA usa o seu Chrome atual"
          }
        ],
        "note": "As informações vêm da análise de cada ferramenta; não as testamos umas contra as outras."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual versão devo baixar?",
            "a": "Quando conferimos, a mais nova era a 1.11.7. Um download com número 1.11.9 ou maior deve trazer as duas correções citadas; confirme nas notas da versão."
          },
          {
            "q": "O Linux é suportado?",
            "a": "Só sem garantia e a partir do código. Um relato de usuário de março de 2026 sobre falha na herança de sessão no Linux continuava aberto."
          },
          {
            "q": "Preciso do Tailscale?",
            "a": "Não. Ele só é necessário quando o agente roda em uma máquina diferente do navegador."
          },
          {
            "q": "Como relato um problema de segurança?",
            "a": "Pelo relato privado de vulnerabilidades do GitHub, indicado na [política de segurança](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md) do projeto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Tandem Browser serve a quem usa um agente de IA, quer que ele trabalhe ao seu lado em um navegador de verdade e aceita uma prévia. Em rede compartilhada, não usaríamos o download 1.11.7 como está. Quem procura uma janela de chat pronta com modelo local chega mais perto disso com BrowserOS ou Nanobrowser."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Tandem Browser](https://tandembrowser.org), lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/hydro13/tandem-browser): README, código-fonte, tabela de plataformas e issues.",
          "[Registro de alterações](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) e [versões](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[Política de segurança](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[Perfil do mantenedor no GitHub](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do BrowserOS](/pt/power-local-llm/browseros-review): um navegador com IA e modelos locais.",
          "[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review): uma extensão agente para o seu navegador.",
          "[Análise do Browser MCP](/pt/power-local-llm/browser-mcp-review): conecte um app de IA ao seu Chrome.",
          "[Diretório de software para LLM local](/pt/directory): o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser：配布版に未反映の安全修正",
    "seoTitle": "Tandem Browser：配布版に未反映の安全修正",
    "intro": "Tandem Browserは、Robin Waslander氏が開発するオープンソースのデスクトップブラウザです。利用者が使っている同じ画面をAIエージェントが操作できます。本記事は[公式サイト](https://tandembrowser.org)、[ソースコードのリポジトリ](https://github.com/hydro13/tandem-browser)、リリースページを2026年12月25日に確認してまとめました。確認できた最新のコード変更は2026年12月10日です。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Tandem BrowserはAIエージェントがログイン中の画面を操作できるブラウザ。配布中の1.11.7には安全修正2件が未反映です。導入前に確認してください。",
    "twitterDescription": "Tandem Browser：エージェントはタブとログインを共有します。配布版はソース上の安全修正2件より古いものです。",
    "audience": "自分のブラウザのログイン状態でAIエージェントを動かしたい方向け。エージェントやネットワークから何に届くかを確認できます。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser レビュー",
    "targetKeywords": [
      "tandem browser",
      "tandem browser ダウンロード",
      "tandem browser レビュー",
      "tandem browser 安全性",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browserは、AIエージェントが利用者と同じタブとログイン状態で作業する無料のデスクトップブラウザです。** **配布版の1.11.7は、2026年12月25日の確認時点でソースコードにしかない安全修正2件より古いため、先に導入時の注意をご覧ください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Tandem Browserはローカルモデルで使えますか？",
        "answer": "開発者によると使えます。モデルは同梱されておらず、MCP（Model Context Protocol）かHTTPでエージェントを接続します。選択肢としてOllamaやLM Studioのローカルモデルが挙げられています。",
        "bullets": [
          "確認したREADMEに、OllamaやLM Studio専用の設定手順はありません。",
          "配布版はApple Silicon搭載MacとWindows 11 x64向けです。",
          "MITライセンスで無料です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Tandem Browserをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Tandem Browserとは",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "プロジェクトが示す機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "Tandem Browserの代替ツール",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Tandem Browserは、AIエージェント向けの接続口を備えたMITライセンスのデスクトップブラウザです。"
          },
          {
            "type": "plain-terms",
            "text": "普段どおりに閲覧でき、接続したエージェントが同じブラウザでページを読み、クリックや入力を行います。人の判断が必要になると利用者に戻します。"
          }
        ],
        "items": [
          "状態：READMEは公開の開発者向けプレビューとしています。",
          "保守：最新のコード変更は2026年12月10日で、放置プロジェクトの警告は該当しません。",
          "モデル：同梱なし。ページ内容はエージェントのモデルが動く場所に送られます。",
          "対応環境：Apple SiliconのmacOSとWindows 11 x64。Linuxはソースから、保証はありません。",
          "開発者：Robin Waslander氏。GitHubプロフィールの所在地はベルギーです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事はプロジェクトのサイト、リポジトリ、配布ファイルに基づきます。PromptQuorumは実行も通信内容の調査もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Tandem Browserをインストールする前に",
        "content": "**入手する版を確認してください。最新の配布版は、最新のソースコードより古い状態です。**",
        "items": [
          "配布版に無いもの：[変更履歴](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)には1.11.7より後の安全修正が2件あります。1.11.8は、APIポートに届く人なら誰でも使えたプレビュー用アドレスにトークンを必須にしました。1.11.9は、ステータス用アドレスがトークンなしで表示中タブのURLとタイトルを返さないようにしました。",
          "誰が届くか：ソースコード上、エージェント接続口は初期設定で全ネットワークインターフェースを待ち受けます。同じLANやtailnetの他の機器が対象です。",
          "対処：現在のソースを自分でビルドする（Node.js 22以降）か、新しい配布版を待ち、共有ネットワークや知らないネットワークでは1.11.7を使わないでください。",
          "注意：Windows版は署名がありません。[README](https://github.com/hydro13/tandem-browser)はAPIポートをインターネットに公開しないよう求めています。",
          "代替：[BrowserOS](/ja/power-local-llm/browseros-review)はローカルモデル対応の独自チャットがあります。[Nanobrowser](/ja/power-local-llm/nanobrowser-review)は今のブラウザにエージェントを追加します。",
          "このページの追加情報：配布版とソースの版の差を両方で確認しました。"
        ],
        "note": "2026年12月25日時点の確認です。その後の新版で差が解消している可能性があるため、版番号を変更履歴と照らし合わせてください。"
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "Tandem Browserとは",
        "content": [
          "**Tandem BrowserはElectronベースのデスクトップブラウザで、人と1つ以上のAIエージェントが同じセッションを共有します。** プロジェクトによると、エージェントはスクリーンショット頼みではなく、ページ構造と通信ログを使って操作します。",
          "開発者は、当初OpenClawのエージェント向けに作り、その後MCPかHTTPに対応するエージェント全般に開放したと説明しています。リポジトリはMITライセンスで、セキュリティ方針には1人で保守していると記されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Tandem BrowserはGitHubのリリースページから入手します。アプリストアでの配布は確認できませんでした。**"
        ],
        "columns": [
          "区分",
          "入手方法"
        ],
        "rows": [
          {
            "区分": "Mac（Apple Silicon）",
            "入手方法": "[リリース1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)、.dmg、約255 MB"
          },
          {
            "区分": "Windows 11 x64",
            "入手方法": "[リリース1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)、インストーラーかポータブル版.exe"
          },
          {
            "区分": "Linux",
            "入手方法": "[ソース](https://github.com/hydro13/tandem-browser)からビルド"
          },
          {
            "区分": "公式サイト",
            "入手方法": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "区分": "プライバシー方針",
            "入手方法": "サイトにページは見つかりません"
          },
          {
            "区分": "価格",
            "入手方法": "無料。任意のスポンサー支援あり"
          }
        ],
        "note": "プロジェクトによると、Mac版はAppleの署名と公証を受けています。Windowsでは「不明な発行元」やSmartScreenの警告が出る可能性があるとリリースノートにあります。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**OSの要件は示されていますが、必要メモリの記載はありません。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "Mac",
            "出典の記載": "Apple Silicon（M1以降）。Intel Macはビルドもテストもなし"
          },
          {
            "項目": "Windows",
            "出典の記載": "Windows 11 x64"
          },
          {
            "項目": "Linux",
            "出典の記載": "ベストエフォート。リリースの条件外"
          },
          {
            "項目": "ソースからのビルド",
            "出典の記載": "Node.js 22以降"
          },
          {
            "項目": "メモリ",
            "出典の記載": "記載なし"
          }
        ],
        "note": "対応レベルは[プラットフォーム対応表](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md)によります。ローカルモデルには別途メモリが必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが示す機能",
        "content": [
          "**以下は開発者の説明です。実際の動作は確認していません。**"
        ],
        "items": [
          "**エージェント向け機能。** ページ移動、フォーム、タブ、DevTools、通信ログ向けに257のMCPツールと350以上のHTTPエンドポイント。",
          "**共有ワークスペース。** エージェント専用の作業領域、タブのロック、利用者への明示的な引き継ぎ。",
          "**遠隔エージェント。** 別のマシンが、プライベートなTailscaleネットワーク経由でトークンを使って接続できます。",
          "**防御層。** 遮断リスト、送信データの確認、プロンプトインジェクション対策など8層。セキュリティ方針には、複数の部分を対象とした外部監査が記されています。",
          "**日常の閲覧。** Chromeからの取り込み、拡張機能、ローカルのパスワード保管、メッセージやメールのサイドバーアプリ。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**接続したエージェントは、ログイン中のサイトを閲覧し操作できます。** README自体が銀行のポータルや社内管理ツールを例に挙げているため、このブラウザで開くアカウントは選んでください。",
          "Tandemは手元のPCで動き、開発者はTandem側のサーバーもテレメトリもないとしています。ただし構成全体がローカルになるわけではありません。Claude、GPT、Geminiなどのクラウド型エージェントを使うと、読んだページ内容はその事業者に送られます。",
          "1.11.7のリリースノートには、AIがブラウザを操作していることをサイト側から隠すと書かれています。エージェントを使う前に各サイトの利用規約を確認してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "tandembrowser.orgにはプライバシー方針も運営者情報も見つかりませんでした。遮断リストのうちURLhausとThreatFoxは、自分で取得する無料のabuse.chキーがある場合のみ読み込まれます。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tandem Browserの代替ツール",
        "columns": [
          "ツール",
          "形態",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[BrowserOS](/ja/power-local-llm/browseros-review)",
            "形態": "独立したブラウザ",
            "主な違い": "OllamaやLM Studioに対応する内蔵チャット"
          },
          {
            "ツール": "[Nanobrowser](/ja/power-local-llm/nanobrowser-review)",
            "形態": "拡張機能",
            "主な違い": "独自エージェント。ローカルもクラウドも可"
          },
          {
            "ツール": "[Browser MCP](/ja/power-local-llm/browser-mcp-review)",
            "形態": "拡張機能とMCPサーバー",
            "主な違い": "AIアプリが今のChromeを利用"
          }
        ],
        "note": "各ツールの紹介記事に基づきます。相互の比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どの版をダウンロードすべきですか？",
            "a": "確認時点の最新リリースは1.11.7でした。1.11.9以上の配布版であれば上記2件を含むはずですが、リリースノートで確かめてください。"
          },
          {
            "q": "Linuxに対応していますか？",
            "a": "ソースからのベストエフォートのみです。Linuxでセッション引き継ぎに失敗するという2026年3月の利用者報告は、確認時点で未解決でした。"
          },
          {
            "q": "Tailscaleは必要ですか？",
            "a": "不要です。エージェントがブラウザと別のマシンで動く場合にだけ使います。"
          },
          {
            "q": "脆弱性はどう報告しますか？",
            "a": "プロジェクトの[セキュリティ方針](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)にあるGitHubの非公開報告機能を使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Tandem Browserは、AIエージェントを使っていて、実際のブラウザで並んで作業させたい人、開発者向けプレビューを受け入れられる人に向いています。共有ネットワークでは、私たちなら配布版1.11.7をそのまま使いません。ローカルモデルですぐ使えるチャット画面が目的なら、BrowserOSやNanobrowserの方が近い選択です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Tandem Browser公式サイト](https://tandembrowser.org)、2026年12月25日確認。",
          "[GitHubリポジトリ](https://github.com/hydro13/tandem-browser)：README、ソースコード、対応表、Issue。",
          "[変更履歴](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)と[リリース](https://github.com/hydro13/tandem-browser/releases/latest)。",
          "[セキュリティ方針](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)。",
          "[メンテナーのGitHubプロフィール](https://github.com/hydro13)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[BrowserOSレビュー](/ja/power-local-llm/browseros-review)：ローカルモデル対応のAIブラウザ。",
          "[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review)：ブラウザ用のエージェント拡張機能。",
          "[Browser MCPレビュー](/ja/power-local-llm/browser-mcp-review)：AIアプリを自分のChromeに接続。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser：安装包缺少两项最新安全修复",
    "seoTitle": "Tandem Browser：安装包缺少两项最新安全修复",
    "intro": "Tandem Browser是Robin Waslander开发的开源桌面浏览器，AI智能体可以在你使用的同时操作它。本文依据2026年12月25日读取的[官方网站](https://tandembrowser.org)、[源代码仓库](https://github.com/hydro13/tandem-browser)及发布页面；我们看到的最近一次代码更新是2026年12月10日。PromptQuorum没有安装或测试过Tandem Browser。",
    "metaDescription": "Tandem Browser让AI智能体在你已登录的会话中操作。现成安装包1.11.7缺少源代码中的两项安全修复，且代理接口默认监听所有网络接口，安装前请先核对。",
    "twitterDescription": "Tandem Browser：智能体共享你的标签页和登录状态。现成安装包早于源代码中的两项安全修复。",
    "audience": "想让AI智能体在自己的浏览器会话中工作，并需要了解智能体和网络能访问到什么的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser 评测",
    "targetKeywords": [
      "tandem browser",
      "tandem browser 下载",
      "tandem browser 评测",
      "tandem browser 安全吗",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser 本地AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser是一款免费桌面浏览器，AI智能体与你使用相同的标签页和登录状态。** **现成安装包1.11.7在我们2026年12月25日核对时，早于两项只存在于源代码中的安全修复，安装前请先看注意事项。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Tandem Browser能配合本地模型使用吗？",
        "answer": "开发者表示可以。它不附带任何模型，需要你通过MCP（Model Context Protocol）或HTTP连接智能体程序；项目列出的选项中包括Ollama和LM Studio的本地模型。",
        "bullets": [
          "我们读到的README没有专门针对Ollama或LM Studio的设置步骤。",
          "现成版本支持Apple Silicon芯片的Mac和Windows 11 x64。",
          "采用MIT许可证，免费。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装Tandem Browser之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是Tandem Browser？",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "项目声称的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "Tandem Browser替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Tandem Browser是一款采用MIT许可证、内置AI智能体接口的桌面浏览器。"
          },
          {
            "type": "plain-terms",
            "text": "你照常浏览，连接的智能体可以在同一浏览器中读取页面、点击和输入，需要人工判断时再交还给你。"
          }
        ],
        "items": [
          "状态：README称其为面向开发者的公开预览版。",
          "维护：最新代码改动为2026年12月10日，因此无需标注停更警告。",
          "模型：不附带；页面内容会发往你的智能体所用模型的运行位置。",
          "平台：Apple Silicon的macOS和Windows 11 x64；Linux需从源码构建，不作保证。",
          "开发者：Robin Waslander，其GitHub资料所在地为比利时。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据项目网站、仓库和发布文件。PromptQuorum没有运行过该浏览器，也未检查其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Tandem Browser之前",
        "content": "**请确认你拿到的版本：最新安装包比最新源代码旧。**",
        "items": [
          "安装包缺少什么：[更新日志](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)显示1.11.7之后有两项安全修复。1.11.8为预览地址加上令牌验证，此前任何能访问API端口的人都可使用；1.11.9阻止状态地址在没有令牌时返回当前标签页的网址和标题。",
          "谁能访问到：按源代码，智能体接口默认监听所有网络接口，因此需要留意同一局域网或tailnet中的其他设备。",
          "可以怎么做：自行构建当前源码（Node.js 22或更高），或等待更新的安装包，并且不要在共享或陌生网络中使用1.11.7。",
          "请注意：Windows版本未签名，[README](https://github.com/hydro13/tandem-browser)要求不要把API端口暴露到公网。",
          "替代方案：[BrowserOS](/zh/power-local-llm/browseros-review)自带支持本地模型的聊天功能；[Nanobrowser](/zh/power-local-llm/nanobrowser-review)为现有浏览器添加智能体。",
          "本页补充的内容：安装包与源代码之间的版本差距，两边都已核对。"
        ],
        "note": "读取于2026年12月25日。此后的新版本可能已补齐差距，请将其版本号与更新日志对照。"
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "什么是Tandem Browser？",
        "content": [
          "**Tandem Browser是基于Electron的桌面浏览器，一个人和一个或多个AI智能体共享同一会话。** 项目称，智能体依靠页面结构和网络日志工作，而不是依赖截图。",
          "开发者表示最初是为OpenClaw智能体开发，后来向任何支持MCP或HTTP的智能体开放。仓库采用MIT许可证，安全政策说明该项目由一人维护。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Tandem Browser从GitHub发布页面下载；我们没有发现应用商店版本。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[版本1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)，.dmg，约255 MB"
          },
          {
            "选项": "Windows 11 x64",
            "获取方式": "[版本1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)，安装版或便携版.exe"
          },
          {
            "选项": "Linux",
            "获取方式": "从[源码](https://github.com/hydro13/tandem-browser)构建"
          },
          {
            "选项": "官网",
            "获取方式": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "网站上未找到相关页面"
          },
          {
            "选项": "价格",
            "获取方式": "免费；可自愿赞助"
          }
        ],
        "note": "项目称Mac版本已签名并经Apple公证。发布说明提醒，Windows上可能出现“未知发布者”或SmartScreen提示。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**项目列出了操作系统要求，但没有给出内存要求。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Mac",
            "来源说明": "Apple Silicon（M1及以上）；不构建也不测试Intel版"
          },
          {
            "项目": "Windows",
            "来源说明": "Windows 11 x64"
          },
          {
            "项目": "Linux",
            "来源说明": "尽力支持，不作为发布门槛"
          },
          {
            "项目": "源码构建",
            "来源说明": "Node.js 22或更高"
          },
          {
            "项目": "内存",
            "来源说明": "未说明"
          }
        ],
        "note": "支持等级来自[平台支持表](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md)。本地模型还需要单独的内存。"
      },
      "features": {
        "id": "key-features",
        "title": "项目声称的功能",
        "content": [
          "**以下是开发者的描述，我们未经实际使用验证。**"
        ],
        "items": [
          "**智能体访问。** 257个MCP工具和350多个HTTP接口，覆盖导航、表单、标签页、DevTools和网络日志。",
          "**共享工作区。** 智能体有自己的工作区，带标签页锁定和明确的交接。",
          "**远程智能体。** 另一台机器可凭令牌通过私有Tailscale网络连接。",
          "**安全层。** 共八层，包括拦截列表、外发数据检查和提示注入防护；安全政策提到一次覆盖多个部分的外部审计。",
          "**日常浏览。** Chrome数据导入、扩展、本地密码库以及即时通讯和邮件侧边栏应用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**连接的智能体能够看到并操作你已登录的网站。** README本身就以银行门户和内部管理工具为例，因此请考虑在此浏览器中打开哪些账户。",
          "Tandem在你的电脑上运行，开发者称没有Tandem后端，也没有遥测。但整套配置并不因此全部在本地：使用Claude、GPT或Gemini等云端智能体时，它读取的页面内容会发给相应服务商。",
          "1.11.7的发布说明称，Tandem会向网站隐藏由AI操控浏览器这一事实。让智能体在某网站工作前，请先查看该网站的条款。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们在tandembrowser.org上没有找到隐私政策或运营者信息页面。拦截列表中的URLhaus和ThreatFox仅在你提供自己的免费abuse.ch密钥时加载。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tandem Browser替代方案",
        "columns": [
          "工具",
          "运行方式",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[BrowserOS](/zh/power-local-llm/browseros-review)",
            "运行方式": "独立浏览器",
            "主要区别": "内置聊天，可用Ollama或LM Studio"
          },
          {
            "工具": "[Nanobrowser](/zh/power-local-llm/nanobrowser-review)",
            "运行方式": "浏览器扩展",
            "主要区别": "自带智能体，本地或云端模型"
          },
          {
            "工具": "[Browser MCP](/zh/power-local-llm/browser-mcp-review)",
            "运行方式": "扩展加MCP服务器",
            "主要区别": "让AI应用使用你现有的Chrome"
          }
        ],
        "note": "信息来自各工具的评测文章，我们没有做过相互对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "应该下载哪个版本？",
            "a": "核对时最新发布版是1.11.7。版本号为1.11.9或更高的安装包应包含上述两项修复，请在发布说明中确认。"
          },
          {
            "q": "支持Linux吗？",
            "a": "仅从源码尽力支持。一条2026年3月关于Linux上会话继承失败的用户报告，在核对时仍未关闭。"
          },
          {
            "q": "必须用Tailscale吗？",
            "a": "不必。只有当智能体和浏览器不在同一台机器上时才需要。"
          },
          {
            "q": "如何报告安全问题？",
            "a": "使用项目[安全政策](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)中链接的GitHub私密漏洞报告。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Tandem Browser适合已经在用AI智能体、希望它在真实浏览器中与自己并肩工作，并能接受开发者预览版的用户。在共享网络中，我们不会直接使用1.11.7安装包。如果只想要一个开箱即用的本地模型聊天窗口，BrowserOS或Nanobrowser更接近需求。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Tandem Browser官网](https://tandembrowser.org)，2026年12月25日读取。",
          "[GitHub仓库](https://github.com/hydro13/tandem-browser)：README、源代码、平台支持表和问题列表。",
          "[更新日志](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)和[发布页面](https://github.com/hydro13/tandem-browser/releases/latest)。",
          "[安全政策](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)。",
          "[维护者的GitHub主页](https://github.com/hydro13)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[BrowserOS评测](/zh/power-local-llm/browseros-review)：支持本地模型的AI浏览器。",
          "[Nanobrowser评测](/zh/power-local-llm/nanobrowser-review)：浏览器智能体扩展。",
          "[Browser MCP评测](/zh/power-local-llm/browser-mcp-review)：把AI应用连接到自己的Chrome。",
          "[本地LLM软件目录](/zh/directory)：本地AI工具汇总。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser: ملف التنزيل بلا أحدث إصلاحات الأمان",
    "seoTitle": "Tandem Browser: ملف التنزيل بلا أحدث إصلاحات الأمان",
    "intro": "Tandem Browser متصفح مكتبي مفتوح المصدر طوّره Robin Waslander، ويمكن لوكلاء الذكاء الاصطناعي تشغيله أثناء استخدامك له. تستند هذه المراجعة إلى [الموقع الرسمي](https://tandembrowser.org) و[مستودع الشيفرة](https://github.com/hydro13/tandem-browser) وصفحة الإصدارات، وقد قرأناها في 25 ديسمبر 2026؛ وآخر تعديل رأيناه على الشيفرة بتاريخ 10 ديسمبر 2026. لم تثبّت PromptQuorum المتصفح ولم تختبره.",
    "metaDescription": "يتيح Tandem Browser لوكلاء الذكاء الاصطناعي العمل في جلساتك المسجلة. ملف 1.11.7 ينقصه إصلاحان أمنيان موجودان في الشيفرة. تحقّق قبل التثبيت.",
    "twitterDescription": "Tandem Browser: الوكلاء يشاركونك الألسنة وتسجيلات الدخول، وملف التنزيل أقدم من إصلاحين أمنيين في الشيفرة.",
    "audience": "من يريد أن يعمل وكيل ذكاء اصطناعي داخل جلسات متصفحه ويحتاج إلى معرفة ما يمكن للوكيل ولشبكته الوصول إليه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Tandem Browser",
    "targetKeywords": [
      "tandem browser",
      "تحميل tandem browser",
      "مراجعة tandem browser",
      "هل tandem browser آمن",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser متصفح مكتبي مجاني يعمل فيه وكلاء الذكاء الاصطناعي بالألسنة وتسجيلات الدخول نفسها التي تستخدمها.** **الملف الجاهز للتنزيل، الإصدار 1.11.7، كان عند تحققنا في 25 ديسمبر 2026 أقدم من إصلاحين أمنيين لا يوجدان إلا في الشيفرة المصدرية، فاقرأ ملاحظات التثبيت أولاً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Tandem Browser مع نموذج محلي؟",
        "answer": "نعم بحسب المطوّر. لا يأتي المتصفح بأي نموذج؛ بل تربط برنامج وكيل عبر MCP (Model Context Protocol) أو HTTP، ويذكر المشروع النماذج المحلية عبر Ollama وLM Studio ضمن الخيارات.",
        "bullets": [
          "لا يتضمن ملف README الذي قرأناه خطوات إعداد خاصة بـ Ollama أو LM Studio.",
          "توجد نسخ جاهزة لأجهزة Mac بمعالجات Apple Silicon ولنظام Windows 11 x64.",
          "مجاني بموجب رخصة MIT."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Tandem Browser",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Tandem Browser؟",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "ما يقوله المشروع عن وظائفه",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "بدائل Tandem Browser",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Tandem Browser متصفح مكتبي برخصة MIT يتضمن واجهة مخصصة لوكلاء الذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تتصفح كالمعتاد، ويستطيع الوكيل المتصل قراءة الصفحات والنقر والكتابة في المتصفح نفسه، ثم يعيد الأمر إليك حين يحتاج إلى إنسان."
          }
        ],
        "items": [
          "الحالة: يصفه ملف README بأنه نسخة معاينة عامة للمطورين.",
          "الصيانة: أحدث تعديلات الشيفرة بتاريخ 10 ديسمبر 2026، فلا ينطبق تحذير المشاريع المتوقفة.",
          "النماذج: لا يتضمن أي نموذج؛ يذهب محتوى الصفحات إلى حيث يعمل نموذج وكيلك.",
          "المنصات: macOS على Apple Silicon وWindows 11 x64؛ وLinux من الشيفرة دون ضمان.",
          "المطوّر: Robin Waslander، ويذكر ملفه على GitHub بلجيكا موقعاً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على موقع المشروع ومستودعه وملفات إصداراته. لم تشغّل PromptQuorum المتصفح ولم تفحص حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Tandem Browser",
        "content": "**تحقّق من الإصدار الذي ستحصل عليه: أحدث ملف للتنزيل أقدم من أحدث شيفرة مصدرية.**",
        "items": [
          "ما ينقص الملف: يذكر [سجل التغييرات](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) إصلاحين أمنيين بعد 1.11.7. يشترط الإصدار 1.11.8 رمزاً للوصول إلى عناوين المعاينة التي كان بإمكان أي من يصل إلى منفذ API استخدامها؛ ويمنع 1.11.9 عنوان الحالة من إظهار رابط اللسان النشط وعنوانه دون رمز.",
          "من قد يصل إليه: بحسب الشيفرة، تستمع واجهة الوكلاء افتراضياً على جميع واجهات الشبكة، فالمعنيّ هو الأجهزة الأخرى على شبكتك المحلية أو على tailnet.",
          "ما يمكنك فعله: ابنِ الشيفرة الحالية بنفسك (Node.js 22 أو أحدث)، أو انتظر ملفاً أحدث ولا تستخدم 1.11.7 على شبكات مشتركة أو غير موثوقة.",
          "انتبه: نسخ Windows غير موقّعة، ويطلب ملف [README](https://github.com/hydro13/tandem-browser) عدم كشف منفذ API للإنترنت العام.",
          "بدائل: لدى [BrowserOS](/ar/power-local-llm/browseros-review) دردشة خاصة للنماذج المحلية؛ ويضيف [Nanobrowser](/ar/power-local-llm/nanobrowser-review) وكيلاً إلى متصفحك الحالي.",
          "ما تضيفه هذه الصفحة: الفارق بين إصدار الملف وإصدار الشيفرة، وقد تحققنا من الطرفين."
        ],
        "note": "قرئت المصادر في 25 ديسمبر 2026. قد يكون إصدار أحدث قد سدّ الفارق بعدها، فقارن رقمه بسجل التغييرات."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "ما هو Tandem Browser؟",
        "content": [
          "**Tandem Browser متصفح مكتبي مبني على Electron يتشارك فيه شخص ووكيل أو أكثر من وكلاء الذكاء الاصطناعي الجلسة نفسها.** وبحسب المشروع، يعمل الوكيل اعتماداً على بنية الصفحة وسجل الشبكة لا على لقطات الشاشة وحدها.",
          "يقول المطوّر إنه بناه أولاً لوكلاء OpenClaw ثم فتحه لأي وكيل يدعم MCP أو HTTP. المستودع برخصة MIT، وتصفه سياسة الأمان بأنه مشروع يصونه شخص واحد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل Tandem Browser من صفحة الإصدارات على GitHub، ولم نجد له صفحة في أي متجر تطبيقات.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول عليه": "[الإصدار 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)، ملف .dmg، نحو 255 MB"
          },
          {
            "الخيار": "Windows 11 x64",
            "طريقة الحصول عليه": "[الإصدار 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7)، مثبّت أو .exe محمول"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "البناء من [الشيفرة](https://github.com/hydro13/tandem-browser)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم نجد صفحة على الموقع"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني؛ والرعاية اختيارية"
          }
        ],
        "note": "يقول المشروع إن نسخة Mac موقّعة وموثّقة من Apple. وتحذّر ملاحظات الإصدار من رسالة ناشر غير معروف أو تنبيه SmartScreen على Windows."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحدد المشروع أنظمة التشغيل المطلوبة، لكنه لا يذكر حداً للذاكرة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon (M1 أو أحدث)؛ ولا تُبنى نسخ Intel ولا تُختبر"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 11 x64"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "دعم قدر المستطاع ولا يوقف الإصدار"
          },
          {
            "البند": "البناء من الشيفرة",
            "ما تقوله المصادر": "Node.js 22 أو أحدث"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "غير مذكورة"
          }
        ],
        "note": "مستويات الدعم مأخوذة من [جدول دعم المنصات](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md). ويحتاج النموذج المحلي إلى ذاكرة إضافية خاصة به."
      },
      "features": {
        "id": "key-features",
        "title": "ما يقوله المشروع عن وظائفه",
        "content": [
          "**هذه النقاط أوصاف المطوّر، ولم نتحقق منها بالاستخدام.**"
        ],
        "items": [
          "**وصول الوكلاء.** 257 أداة MCP وأكثر من 350 نقطة وصول HTTP للتنقل والنماذج والألسنة وأدوات المطورين وسجل الشبكة.",
          "**مساحات عمل مشتركة.** للوكيل مساحة عمل خاصة، مع قفل للألسنة وتسليم صريح إليك.",
          "**وكلاء عن بُعد.** يمكن لجهاز ثانٍ الاتصال برمز عبر شبكة Tailscale خاصة.",
          "**طبقات الحماية.** ثماني طبقات منها قوائم الحظر وفحص البيانات الصادرة والدفاع ضد حقن الأوامر؛ وتذكر سياسة الأمان تدقيقاً خارجياً شمل عدة أجزاء.",
          "**التصفح اليومي.** استيراد من Chrome، وإضافات، وخزنة كلمات مرور محلية، وتطبيقات جانبية للمراسلة والبريد."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يستطيع الوكيل المتصل رؤية المواقع التي سجّلت الدخول إليها والتصرف فيها.** ويذكر ملف README نفسه بوابات البنوك وأدوات الإدارة الداخلية أمثلةً، فاختر بعناية الحسابات التي تفتحها في هذا المتصفح.",
          "يعمل Tandem على حاسوبك، ويقول المطوّر إنه بلا خادم خاص به وبلا قياس استخدام. لكن ذلك لا يجعل المنظومة كلها محلية: مع وكيل سحابي مثل Claude أو GPT أو Gemini يذهب محتوى الصفحات المقروءة إلى ذلك المزوّد.",
          "تقول ملاحظات الإصدار 1.11.7 إن Tandem يخفي عن المواقع أن ذكاءً اصطناعياً يقود المتصفح. راجع شروط أي موقع قبل أن تدع وكيلاً يعمل فيه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجد سياسة خصوصية ولا بيانات ناشر على tandembrowser.org. ولا تُحمَّل قائمتا الحظر URLhaus وThreatFox إلا بمفتاح abuse.ch المجاني الخاص بك."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "بدائل Tandem Browser",
        "columns": [
          "الأداة",
          "طريقة العمل",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[BrowserOS](/ar/power-local-llm/browseros-review)",
            "طريقة العمل": "متصفح مستقل",
            "الفرق الأساسي": "دردشة مدمجة مع Ollama أو LM Studio"
          },
          {
            "الأداة": "[Nanobrowser](/ar/power-local-llm/nanobrowser-review)",
            "طريقة العمل": "إضافة للمتصفح",
            "الفرق الأساسي": "وكيلها الخاص؛ نماذج محلية أو سحابية"
          },
          {
            "الأداة": "[Browser MCP](/ar/power-local-llm/browser-mcp-review)",
            "طريقة العمل": "إضافة وخادم MCP",
            "الفرق الأساسي": "تطبيقك يستخدم متصفح Chrome الحالي"
          }
        ],
        "note": "المعلومات من مراجعة كل أداة، ولم نختبرها مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "أي إصدار أنزّل؟",
            "a": "عند تحققنا كان أحدث إصدار 1.11.7. وينبغي أن يتضمن ملف برقم 1.11.9 أو أعلى الإصلاحين المذكورين، فتأكد من ذلك في ملاحظاته."
          },
          {
            "q": "هل يدعم Linux؟",
            "a": "قدر المستطاع ومن الشيفرة فقط. وكان بلاغ مستخدم من مارس 2026 عن فشل وراثة الجلسة على Linux لا يزال مفتوحاً."
          },
          {
            "q": "هل أحتاج إلى Tailscale؟",
            "a": "لا. لا يلزم إلا حين يعمل الوكيل على جهاز غير جهاز المتصفح."
          },
          {
            "q": "كيف أبلّغ عن ثغرة أمنية؟",
            "a": "عبر الإبلاغ الخاص عن الثغرات في GitHub، ورابطه في [سياسة الأمان](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md) للمشروع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Tandem Browser من يشغّل وكيل ذكاء اصطناعي ويريده أن يعمل إلى جانبه في متصفح حقيقي ويقبل بنسخة معاينة. وعلى الشبكات المشتركة ما كنا لنشغّل ملف 1.11.7 كما هو. أما من يريد نافذة دردشة جاهزة بنموذج محلي فأقرب إليه BrowserOS أو Nanobrowser."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Tandem Browser](https://tandembrowser.org)، قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/hydro13/tandem-browser): ملف README والشيفرة وجدول المنصات والبلاغات.",
          "[سجل التغييرات](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md) و[الإصدارات](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[سياسة الأمان](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[ملف المطوّر على GitHub](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة BrowserOS](/ar/power-local-llm/browseros-review): متصفح ذكاء اصطناعي يدعم النماذج المحلية.",
          "[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review): إضافة وكيل لمتصفحك.",
          "[مراجعة Browser MCP](/ar/power-local-llm/browser-mcp-review): ربط تطبيق ذكاء اصطناعي بمتصفح Chrome لديك.",
          "[دليل برمجيات LLM المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Tandem Browser: 설치 파일에 빠진 최신 보안 수정",
    "seoTitle": "Tandem Browser: 설치 파일에 빠진 최신 보안 수정",
    "intro": "Tandem Browser는 Robin Waslander가 개발한 오픈소스 데스크톱 브라우저로, 사용자가 쓰는 동안 AI 에이전트가 함께 조작할 수 있습니다. 이 글은 2026년 12월 25일에 읽은 [공식 웹사이트](https://tandembrowser.org), [소스 코드 저장소](https://github.com/hydro13/tandem-browser), 릴리스 페이지를 바탕으로 합니다. 확인한 가장 최근 코드 변경은 2026년 12월 10일입니다. PromptQuorum은 Tandem Browser를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Tandem Browser는 AI 에이전트가 로그인된 세션에서 작업하는 브라우저입니다. 배포 중인 1.11.7에는 보안 수정 두 건이 빠져 있으니 설치 전에 확인하십시오.",
    "twitterDescription": "Tandem Browser: 에이전트가 탭과 로그인을 공유합니다. 배포 파일은 소스의 보안 수정 두 건보다 오래되었습니다.",
    "audience": "자신의 브라우저 세션에서 AI 에이전트를 사용하려 하며, 에이전트와 네트워크가 어디까지 접근할 수 있는지 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Tandem Browser 리뷰",
    "targetKeywords": [
      "tandem browser",
      "tandem browser 다운로드",
      "tandem browser 리뷰",
      "tandem browser 안전성",
      "tandem browser ollama",
      "tandem browser mcp",
      "tandem browser 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Tandem Browser는 AI 에이전트가 사용자와 같은 탭과 로그인 상태에서 작업하는 무료 데스크톱 브라우저입니다.** **배포 파일인 1.11.7은 2026년 12월 25일 확인 당시 소스 코드에만 있는 보안 수정 두 건보다 오래되었으므로 설치 안내를 먼저 읽으십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Tandem Browser를 로컬 모델과 함께 쓸 수 있습니까?",
        "answer": "개발자에 따르면 가능합니다. 모델은 포함되어 있지 않으며 MCP(Model Context Protocol) 또는 HTTP로 에이전트 프로그램을 연결합니다. 프로젝트는 선택지로 Ollama와 LM Studio의 로컬 모델을 언급합니다.",
        "bullets": [
          "읽은 README에는 Ollama나 LM Studio 전용 설정 절차가 없습니다.",
          "배포 버전은 Apple Silicon Mac과 Windows 11 x64용입니다.",
          "MIT 라이선스이며 무료입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Tandem Browser 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Tandem Browser란",
        "anchor": "what-is-tandem-browser"
      },
      {
        "label": "내려받기",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "프로젝트가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "Tandem Browser 대안",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Tandem Browser는 AI 에이전트용 인터페이스를 갖춘 MIT 라이선스 데스크톱 브라우저입니다."
          },
          {
            "type": "plain-terms",
            "text": "평소처럼 탐색하면 연결된 에이전트가 같은 브라우저에서 페이지를 읽고 클릭하고 입력하며, 사람의 판단이 필요하면 다시 넘깁니다."
          }
        ],
        "items": [
          "상태: README는 공개 개발자 프리뷰라고 밝힙니다.",
          "유지 관리: 최신 코드 변경이 2026년 12월 10일이므로 방치 프로젝트 경고는 해당하지 않습니다.",
          "모델: 포함되지 않으며, 페이지 내용은 에이전트의 모델이 실행되는 곳으로 전달됩니다.",
          "플랫폼: Apple Silicon macOS와 Windows 11 x64. Linux는 소스 빌드이며 보장하지 않습니다.",
          "개발자: Robin Waslander. GitHub 프로필에는 위치가 벨기에로 적혀 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 프로젝트의 웹사이트, 저장소, 배포 파일에 근거합니다. PromptQuorum은 브라우저를 실행하거나 네트워크 통신을 분석하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Tandem Browser 설치 전에",
        "content": "**받게 되는 버전을 확인하십시오. 최신 설치 파일은 최신 소스 코드보다 오래되었습니다.**",
        "items": [
          "설치 파일에 없는 것: [변경 기록](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)에는 1.11.7 이후의 보안 수정 두 건이 있습니다. 1.11.8은 API 포트에 접근할 수 있으면 누구나 쓸 수 있던 미리보기 주소에 토큰을 요구하고, 1.11.9는 상태 주소가 토큰 없이 활성 탭의 URL과 제목을 보여 주지 않도록 막습니다.",
          "접근 가능한 대상: 소스 코드상 에이전트 인터페이스는 기본적으로 모든 네트워크 인터페이스에서 수신하므로, 같은 로컬 네트워크나 tailnet의 다른 기기가 문제가 됩니다.",
          "대처 방법: 현재 소스를 직접 빌드(Node.js 22 이상)하거나 새 설치 파일을 기다리고, 공용이거나 낯선 네트워크에서는 1.11.7을 사용하지 마십시오.",
          "주의: Windows 빌드는 서명되어 있지 않으며, [README](https://github.com/hydro13/tandem-browser)는 API 포트를 공용 인터넷에 노출하지 말라고 안내합니다.",
          "대안: [BrowserOS](/ko/power-local-llm/browseros-review)는 로컬 모델용 자체 채팅이 있고, [Nanobrowser](/ko/power-local-llm/nanobrowser-review)는 쓰던 브라우저에 에이전트를 더합니다.",
          "이 페이지가 더하는 정보: 설치 파일과 소스의 버전 차이를 양쪽에서 확인했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 이후 새 릴리스가 차이를 없앴을 수 있으니 버전 번호를 변경 기록과 비교하십시오."
      },
      "overview": {
        "id": "what-is-tandem-browser",
        "title": "Tandem Browser란",
        "content": [
          "**Tandem Browser는 Electron 기반 데스크톱 브라우저로, 사람과 하나 이상의 AI 에이전트가 같은 세션을 공유합니다.** 프로젝트에 따르면 에이전트는 스크린샷에 의존하지 않고 페이지 구조와 네트워크 기록을 활용합니다.",
          "개발자는 처음에 OpenClaw 에이전트용으로 만든 뒤 MCP나 HTTP를 지원하는 모든 에이전트에 개방했다고 설명합니다. 저장소는 MIT 라이선스이며, 보안 정책에는 한 사람이 관리한다고 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**Tandem Browser는 GitHub 릴리스 페이지에서 내려받습니다. 앱 스토어 등록은 찾지 못했습니다.**"
        ],
        "columns": [
          "선택",
          "받는 방법"
        ],
        "rows": [
          {
            "선택": "Mac (Apple Silicon)",
            "받는 방법": "[릴리스 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), .dmg, 약 255 MB"
          },
          {
            "선택": "Windows 11 x64",
            "받는 방법": "[릴리스 1.11.7](https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7), 설치형 또는 포터블 .exe"
          },
          {
            "선택": "Linux",
            "받는 방법": "[소스](https://github.com/hydro13/tandem-browser)에서 빌드"
          },
          {
            "선택": "웹사이트",
            "받는 방법": "[tandembrowser.org](https://tandembrowser.org)"
          },
          {
            "선택": "개인정보 처리방침",
            "받는 방법": "웹사이트에서 페이지를 찾지 못함"
          },
          {
            "선택": "가격",
            "받는 방법": "무료, 후원은 선택"
          }
        ],
        "note": "프로젝트에 따르면 Mac 빌드는 Apple의 서명과 공증을 받았습니다. 릴리스 노트는 Windows에서 알 수 없는 게시자 또는 SmartScreen 경고가 나타날 수 있다고 안내합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**운영체제 요구 사항은 명시되어 있지만 메모리 요구 사항은 없습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Mac",
            "출처의 설명": "Apple Silicon(M1 이상). Intel Mac은 빌드와 테스트 대상이 아님"
          },
          {
            "항목": "Windows",
            "출처의 설명": "Windows 11 x64"
          },
          {
            "항목": "Linux",
            "출처의 설명": "가능한 범위의 지원, 릴리스 조건 아님"
          },
          {
            "항목": "소스 빌드",
            "출처의 설명": "Node.js 22 이상"
          },
          {
            "항목": "메모리",
            "출처의 설명": "명시 없음"
          }
        ],
        "note": "지원 등급은 [플랫폼 지원 표](https://github.com/hydro13/tandem-browser/blob/main/docs/platform-support.md)에 따릅니다. 로컬 모델에는 별도의 메모리가 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**다음은 개발자의 설명이며, 실제 사용으로 확인하지 않았습니다.**"
        ],
        "items": [
          "**에이전트 접근.** 탐색, 양식, 탭, DevTools, 네트워크 기록을 위한 MCP 도구 257개와 HTTP 엔드포인트 350개 이상.",
          "**공유 작업 공간.** 에이전트 전용 작업 공간, 탭 잠금, 사용자에게 명시적으로 넘기는 절차.",
          "**원격 에이전트.** 다른 컴퓨터가 비공개 Tailscale 네트워크에서 토큰으로 연결할 수 있습니다.",
          "**보안 계층.** 차단 목록, 외부 전송 검사, 프롬프트 인젝션 방어 등 여덟 계층. 보안 정책에는 여러 부분을 다룬 외부 감사가 언급되어 있습니다.",
          "**일상 탐색.** Chrome 가져오기, 확장 프로그램, 로컬 비밀번호 보관함, 메신저와 메일 사이드바 앱."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**연결된 에이전트는 로그인한 사이트를 보고 조작할 수 있습니다.** README가 직접 은행 포털과 사내 관리 도구를 예로 들고 있으니, 이 브라우저에서 열 계정을 신중히 정하십시오.",
          "Tandem은 사용자의 컴퓨터에서 실행되며, 개발자는 Tandem 서버도 원격 측정도 없다고 밝힙니다. 그렇다고 전체 구성이 로컬인 것은 아닙니다. Claude, GPT, Gemini 같은 클라우드 에이전트를 쓰면 읽은 페이지 내용이 해당 업체로 전달됩니다.",
          "1.11.7 릴리스 노트는 AI가 브라우저를 조작한다는 사실을 웹사이트에 숨긴다고 설명합니다. 에이전트를 사용하기 전에 해당 사이트의 약관을 확인하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "tandembrowser.org에서는 개인정보 처리방침과 운영자 정보 페이지를 찾지 못했습니다. 차단 목록 중 URLhaus와 ThreatFox는 본인의 무료 abuse.ch 키가 있어야 불러옵니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Tandem Browser 대안",
        "columns": [
          "도구",
          "실행 방식",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[BrowserOS](/ko/power-local-llm/browseros-review)",
            "실행 방식": "독립 브라우저",
            "주요 차이": "Ollama·LM Studio를 쓰는 내장 채팅"
          },
          {
            "도구": "[Nanobrowser](/ko/power-local-llm/nanobrowser-review)",
            "실행 방식": "확장 프로그램",
            "주요 차이": "자체 에이전트, 로컬 또는 클라우드 모델"
          },
          {
            "도구": "[Browser MCP](/ko/power-local-llm/browser-mcp-review)",
            "실행 방식": "확장과 MCP 서버",
            "주요 차이": "AI 앱이 쓰던 Chrome을 사용"
          }
        ],
        "note": "각 도구의 리뷰에 근거하며, 서로 비교 테스트하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 버전을 받아야 합니까?",
            "a": "확인 당시 최신 릴리스는 1.11.7이었습니다. 1.11.9 이상의 설치 파일에는 위 두 수정이 포함되어야 하므로 릴리스 노트에서 확인하십시오."
          },
          {
            "q": "Linux를 지원합니까?",
            "a": "소스 빌드로 가능한 범위에서만 지원합니다. Linux에서 세션 상속이 실패한다는 2026년 3월의 사용자 보고는 확인 당시 열려 있었습니다."
          },
          {
            "q": "Tailscale이 필요합니까?",
            "a": "아닙니다. 에이전트가 브라우저와 다른 컴퓨터에서 실행될 때만 필요합니다."
          },
          {
            "q": "보안 문제는 어떻게 신고합니까?",
            "a": "프로젝트 [보안 정책](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md)에 연결된 GitHub 비공개 취약점 신고를 이용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Tandem Browser는 AI 에이전트를 쓰면서 실제 브라우저에서 함께 작업시키고 싶고, 개발자 프리뷰를 감수할 수 있는 사용자에게 맞습니다. 공용 네트워크라면 저희는 1.11.7 설치 파일을 그대로 사용하지 않겠습니다. 로컬 모델로 바로 쓰는 채팅 창을 원한다면 BrowserOS나 Nanobrowser가 더 가깝습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Tandem Browser 웹사이트](https://tandembrowser.org), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/hydro13/tandem-browser): README, 소스 코드, 플랫폼 표, 이슈.",
          "[변경 기록](https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md)과 [릴리스](https://github.com/hydro13/tandem-browser/releases/latest).",
          "[보안 정책](https://github.com/hydro13/tandem-browser/blob/main/SECURITY.md).",
          "[관리자의 GitHub 프로필](https://github.com/hydro13)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[BrowserOS 리뷰](/ko/power-local-llm/browseros-review): 로컬 모델을 지원하는 AI 브라우저.",
          "[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review): 브라우저용 에이전트 확장.",
          "[Browser MCP 리뷰](/ko/power-local-llm/browser-mcp-review): AI 앱을 내 Chrome에 연결.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록."
        ]
      }
    }
  },
}
