// Peekaboo Review: macOS screen capture and UI automation CLI, app and MCP server (OpenClaw)
// Slug: peekaboo-review
// Sources (all read 2026-12-25, no hands-on testing): peekaboo.sh (home, install, permissions, platform-support, providers, configuration, MCP,
// quickstart), github.com/openclaw/Peekaboo (README, LICENSE, docs/commands/agent.md, docs/providers/ollama.md, docs/security.md, releases, issues).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://peekaboo.sh",
    nugget: {
      angle: "AI agents see and click Mac apps, also with local models",
      fact: "Per the project, Peekaboo lets scripts and AI agents see and operate Mac apps, often in the background, and lists Ollama and LM Studio as on-device model providers.",
      sourceUrl: "https://peekaboo.sh/providers.html",
      readDate: "2027-01-01"
    },
    title: "Peekaboo Review: Let AI Agents See and Click Mac Apps",
    seoTitle: "Peekaboo Review: Let AI Agents See and Click Mac Apps",
    intro: "Peekaboo is an MIT-licensed macOS command line tool, menu-bar app and MCP server that captures the screen, reads the accessibility tree and clicks and types for you. Version 4.11.1 was released on 23 December 2026 and the code was last updated on 25 December 2026.",
    metaDescription: "Peekaboo is a free macOS tool that lets scripts and AI agents see and operate apps, as a CLI, menu-bar app or MCP server. Works with Ollama.",
    twitterDescription: "Peekaboo is a free macOS tool that lets scripts and AI agents see and operate apps, as a CLI, menu-bar app or MCP server. Works with Ollama.",
    audience: "Mac users and developers who want an AI agent or script to operate desktop apps.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Peekaboo review",
    targetKeywords: [
      "Peekaboo review",
      "Peekaboo macOS automation",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo lets scripts and AI agents see and click Mac apps, often without bringing them to the front, and can run on a local Ollama or LM Studio model, per the project.** **Capture and clicks run on your Mac; the built-in agent needs a model, and new setups select hosted ones.**",
    quickAnswerTop: {
      en: {
        question: "Can Peekaboo run with local AI only?",
        answer: "Yes, per the project: pick a tool-capable Ollama or LM Studio model and the agent can work in Mac apps, often in the background. With Ollama, disable its cloud features for strictly on-device inference.",
        bullets: [
          "Requires macOS 15 or later.",
          "Needs Screen Recording and Accessibility permission.",
          "Works as a CLI, a menu-bar app and an MCP server."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Peekaboo",
        anchor: "before-you-install"
      },
      {
        label: "What Is Peekaboo?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Peekaboo",
        anchor: "setup-guide"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Features in the Sources",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo is a macOS automation tool that numbers on-screen elements so a script or agent can click and type them."
          },
          {
            type: "plain-terms",
            text: "It looks at an app window, finds the buttons and fields, and uses them when you or your agent ask."
          }
        ],
        items: [
          "Platform: macOS 15 or later only; rewrites for Windows and Linux are separate community projects.",
          "Licence: MIT; releases are signed by the OpenClaw Foundation developer ID.",
          "Local models: Ollama and LM Studio are listed providers.",
          "Risk: it can control your desktop, so review what you allow."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Peekaboo. This review rests on the project’s website, documentation and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Peekaboo",
        content: "**Check the model setting and the permissions before the first agent run.**",
        items: [
          "**Model setting:** new generated configurations select GPT-5.6 and Opus 5, per the [provider docs](https://peekaboo.sh/providers.html); name an Ollama model to stay on device.",
          "**Reported problem:** an [open issue](https://github.com/openclaw/Peekaboo/issues/1332) says Launch at Login can leave the app without a menu bar icon.",
          "**What the agent reads:** agent runs read the front window, running apps and a clipboard preview by default ([agent docs](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); `--no-desktop-context` skips this.",
          "**Reach of the agent:** the [security docs](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) say the interface limits are not a sandbox, so a trusted prompt can still operate terminal or scripting apps through their windows."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "What Is Peekaboo?",
        content: [
          "**Peekaboo works through observe-then-act commands: capture a window, choose a numbered element, click or type.** The same tools are available to a built-in agent and to MCP clients such as Codex, Claude Code and Cursor.",
          "The code is maintained under the OpenClaw organization on GitHub; the site names @steipete as author."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the app as a signed DMG or install the command line with Homebrew or npm.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac",
            "How to get it": "Signed DMG from the [latest release](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 or later"
          },
          {
            Option: "Command line",
            "How to get it": "`brew install openclaw/tap/peekaboo`"
          },
          {
            Option: "Server install",
            "How to get it": "`npx -y @steipete/peekaboo` for MCP, Node.js 22 or later"
          },
          {
            Option: "Website",
            "How to get it": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            Option: "Price",
            "How to get it": "Free; hosted model providers bill separately"
          },
          {
            Option: "Version",
            "How to get it": "4.11.1 (23 December 2026)"
          }
        ],
        note: "The app does not put the command on your PATH; install the CLI separately if you need it. Homebrew core’s source-built formula lacks release signing, so the docs recommend the openclaw tap or npm."
      },
      setup: {
        id: "setup-guide",
        title: "How to Set Up Peekaboo",
        content: [
          "**The order follows the README and the Ollama guide.**"
        ],
        numberedItems: [
          "Install the command line with `brew install openclaw/tap/peekaboo`, or download the signed DMG for the menu-bar app.",
          "Run `peekaboo permissions status`, then grant Screen Recording and Accessibility.",
          "Try one capture, for example `peekaboo see --app Finder --json`.",
          "For local AI, run `ollama serve` and pull a model that supports tool calling.",
          "Start the agent with `peekaboo agent --model ollama/<model> \"your task\"`.",
          "Optional: connect an MCP client with `npx -y @steipete/peekaboo` (Node.js 22 or later)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware and System Requirements",
        content: [
          "**A Mac with macOS 15 or later is the requirement the project states for the app and command line.**"
        ],
        items: [
          "**Permissions:** Screen Recording and Accessibility; Event Synthesizing is optional, for background keyboard input.",
          "**MCP package:** Node.js 22 or later.",
          "**Local model:** memory and disk depend on the model you pull; the project gives no fixed minimum."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**Ollama and LM Studio are listed providers, so the agent can run without a hosted API key.**"
        ],
        items: [
          "**Ollama:** model IDs look like `ollama/<model>`; the server defaults to `http://localhost:11434`, and no key is needed.",
          "**LM Studio:** local models with tool calling at `http://localhost:1234/v1`.",
          "**Vision:** `peekaboo see --analyze` needs a model that can read images, which is separate from tool calling.",
          "**Stay on device:** Ollama cloud-model tags can be offloaded unless you set `OLLAMA_NO_CLOUD=1`, per the [provider docs](https://peekaboo.sh/providers.html)."
        ]
      },
      features: {
        id: "key-features",
        title: "Features in the Sources",
        content: [
          "**The features below are described in the project docs.**"
        ],
        items: [
          "Window, screen and menu-bar capture with annotated element maps.",
          "Click, type, scroll, drag, menus and dialogs, often in the background.",
          "A natural-language agent with resumable sessions.",
          "An MCP server over stdio, or opt-in local HTTP with a bearer token.",
          "Allow and deny lists for individual tools."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**Examples from the project’s README and docs.**"
        ],
        items: [
          "**Look at a window:** `peekaboo see --app Calculator --annotate` numbers the elements.",
          "**Click one:** `peekaboo click --on elem_17` clicks it in the background.",
          "**Type into a browser:** `peekaboo type \"text\" --app Safari --window-id <id>`.",
          "**Give the agent a task:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With a local Ollama model, prompts and screenshots sent to the model are processed on the Mac.** The docs warn that Ollama cloud-model tags can be offloaded by the local daemon unless cloud features are disabled.",
          "With a hosted provider, that provider receives the requests. New agent sessions are background-only unless you pass --allow-foreground, and the docs say the agent does not get a shell tool."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Reusing element numbers.** The README says numbers can change after a click, so look again first.",
          "**A model without tool support.** The agent needs tool calling; check with `ollama show <model>`.",
          "**Adding `/v1` to the Ollama address.** The Ollama guide says to set the server base only.",
          "**Expecting `peekaboo` from the app alone.** Install the command line separately.",
          "**Granting permissions to the wrong host.** With a Bridge host, grant them to the host that `peekaboo permissions status` reports."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Browser Use](/power-local-llm/browser-use-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Drives a web browser rather than whole macOS apps."
          },
          {
            App: "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Runs code and controls the computer from a chat."
          },
          {
            App: "[localdive](/power-local-llm/localdive-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Cross-platform assistant that looks at the screen and acts with Ollama."
          },
          {
            App: "[OpenAdapt](/power-local-llm/openadapt-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Records a task once and replays it as a checked program."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does it work on Windows or Linux?",
            a: "Not this project. The README links community rewrites called PeekabooWin and PeekabooX."
          },
          {
            q: "Do I need an API key?",
            a: "Not for capture and automation commands, and Ollama needs no key. Hosted providers need their own credentials."
          },
          {
            q: "Which local model works?",
            a: "The agent needs a tool-calling model, so check that the model supports tools. Image analysis needs a vision model."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Peekaboo is an active, free option for Mac users who want agents to operate desktop apps and are ready to manage permissions. Set a local tool-capable model before using it on sensitive screens, and start with background-only runs."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Peekaboo](https://peekaboo.sh) — official website",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, license and commit history",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — releases, version and dates",
          "[Providers](https://peekaboo.sh/providers.html) — AI providers and local mode",
          "[Permissions](https://peekaboo.sh/permissions.html) — permissions and system requirements",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — local model setup and requirements",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — agent and tool safety limits"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Browser Use](/power-local-llm/browser-use-review)",
          "[Open Interpreter](/power-local-llm/open-interpreter-review)",
          "[localdive](/power-local-llm/localdive-review)",
          "[OpenAdapt](/power-local-llm/openadapt-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Peekaboo Review: Let AI Agents See and Click Mac Apps",
      description: "Peekaboo is a free macOS tool that lets scripts and AI agents see and operate apps, as a CLI, menu-bar app or MCP server. Works with Ollama.",
      url: "https://www.promptquorum.com/power-local-llm/peekaboo-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "Thing",
          name: "Peekaboo"
        },
        {
          "@type": "Thing",
          name: "macOS automation"
        },
        {
          "@type": "Thing",
          name: "MCP server"
        },
        {
          "@type": "Thing",
          name: "Local AI agent"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/peekaboo-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Peekaboo Review",
          item: "https://www.promptquorum.com/power-local-llm/peekaboo-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo Review: KI-Agenten sehen und bedienen Mac-Apps",
    seoTitle: "Peekaboo Review: KI-Agenten sehen und bedienen Mac-Apps",
    intro: "Peekaboo ist ein macOS-Werkzeug unter MIT-Lizenz: Kommandozeile, Menüleisten-App und MCP-Server. Es nimmt den Bildschirm auf, liest den Accessibility-Baum und klickt und tippt für Sie. Version 4.11.1 erschien am 23. Dezember 2026, der Code wurde zuletzt am 25. Dezember 2026 aktualisiert.",
    metaDescription: "Peekaboo ist ein kostenloses macOS-Tool, mit dem Skripte und KI-Agenten Apps sehen und bedienen, als CLI, Menüleisten-App oder MCP-Server mit Ollama.",
    twitterDescription: "Peekaboo ist ein kostenloses macOS-Tool, mit dem Skripte und KI-Agenten Apps sehen und bedienen, als CLI, Menüleisten-App oder MCP-Server.",
    audience: "Mac-Nutzer und Entwickler, die einen KI-Agenten oder Skripte Desktop-Apps bedienen lassen wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Peekaboo Test",
    targetKeywords: [
      "Peekaboo Test",
      "Peekaboo macOS Automatisierung",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo lässt Skripte und KI-Agenten Mac-Apps sehen und bedienen, oft ohne sie in den Vordergrund zu holen, und läuft laut Projekt auch mit einem lokalen Ollama- oder LM-Studio-Modell.** **Aufnahme und Klicks laufen auf Ihrem Mac; der eingebaute Agent braucht ein Modell, und neue Setups wählen gehostete.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Peekaboo ausschließlich mit lokaler KI?",
        answer: "Laut Projekt ja: Wählen Sie ein werkzeugfähiges Ollama- oder LM-Studio-Modell, und der Agent arbeitet in Mac-Apps, oft im Hintergrund. Bei Ollama sollten Sie die Cloud-Funktionen abschalten, damit die Inferenz strikt auf dem Gerät bleibt.",
        bullets: [
          "Erfordert macOS 15 oder neuer.",
          "Braucht die Rechte Bildschirmaufnahme und Bedienungshilfen.",
          "Nutzbar als CLI, Menüleisten-App und MCP-Server."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Peekaboo installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Peekaboo?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Peekaboo einrichten",
        anchor: "setup-guide"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung für lokale Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Funktionen laut Quellen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo ist ein Automatisierungswerkzeug für macOS, das Bildschirmelemente nummeriert, damit Skript oder Agent sie anklicken und beschriften können."
          },
          {
            type: "plain-terms",
            text: "Es betrachtet ein App-Fenster, findet Schaltflächen und Felder und bedient sie, wenn Sie oder Ihr Agent es verlangen."
          }
        ],
        items: [
          "Plattform: nur macOS ab 15; Neufassungen für Windows und Linux sind eigene Community-Projekte.",
          "Lizenz: MIT; Releases sind mit der Developer-ID der OpenClaw Foundation signiert.",
          "Lokale Modelle: Ollama und LM Studio gehören zu den Anbietern.",
          "Risiko: Es kann Ihren Desktop steuern, prüfen Sie also die Freigaben."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Peekaboo nicht selbst ausprobiert. Diese Rezension beruht auf Website, Dokumentation und Repository des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Peekaboo installieren",
        content: "**Prüfen Sie Modelleinstellung und Rechte vor dem ersten Agentenlauf.**",
        items: [
          "**Modelleinstellung:** Neu erzeugte Konfigurationen wählen laut [Anbieter-Doku](https://peekaboo.sh/providers.html) GPT-5.6 und Opus 5; nennen Sie ein Ollama-Modell, um lokal zu bleiben.",
          "**Gemeldetes Problem:** Laut einem [offenen Issue](https://github.com/openclaw/Peekaboo/issues/1332) kann „Beim Anmelden starten“ die App ohne Menüleisten-Symbol zurücklassen.",
          "**Was der Agent liest:** Agentenläufe lesen standardmäßig das vordere Fenster, laufende Apps und eine Vorschau der Zwischenablage ([Agent-Doku](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); `--no-desktop-context` überspringt das.",
          "**Reichweite des Agenten:** Laut [Sicherheits-Doku](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) sind die Oberflächengrenzen keine Sandbox; ein vertrauenswürdiger Prompt kann Terminal- oder Skript-Apps weiterhin über ihre Fenster bedienen."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "Was ist Peekaboo?",
        content: [
          "**Peekaboo arbeitet nach dem Muster Beobachten und Handeln: Fenster aufnehmen, ein nummeriertes Element wählen, klicken oder tippen.** Dieselben Werkzeuge stehen einem eingebauten Agenten und MCP-Clients wie Codex, Claude Code und Cursor zur Verfügung.",
          "Der Code wird in der GitHub-Organisation OpenClaw gepflegt; die Website nennt @steipete als Autor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die App gibt es als signiertes DMG, die Kommandozeile über Homebrew oder npm.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Mac",
            "So bekommen Sie es": "Signiertes DMG aus dem [neuesten Release](https://github.com/openclaw/Peekaboo/releases/latest), ab macOS 15"
          },
          {
            Option: "Kommandozeile",
            "So bekommen Sie es": "`brew install openclaw/tap/peekaboo`"
          },
          {
            Option: "Server-Installation",
            "So bekommen Sie es": "`npx -y @steipete/peekaboo` für MCP, ab Node.js 22"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            Option: "Preis",
            "So bekommen Sie es": "Kostenlos; gehostete Modellanbieter rechnen separat ab"
          },
          {
            Option: "Version",
            "So bekommen Sie es": "4.11.1 (23. Dezember 2026)"
          }
        ],
        note: "Die App legt den Befehl nicht in den PATH; die CLI wird bei Bedarf separat installiert. Der aus Quellcode gebauten Formel in Homebrew core fehlt die Release-Signatur, daher empfiehlt die Doku den openclaw-Tap oder npm."
      },
      setup: {
        id: "setup-guide",
        title: "Peekaboo einrichten",
        content: [
          "**Die Reihenfolge folgt der README und der Ollama-Anleitung.**"
        ],
        numberedItems: [
          "CLI mit `brew install openclaw/tap/peekaboo` installieren oder das signierte DMG für die Menüleisten-App laden.",
          "`peekaboo permissions status` ausführen, dann Bildschirmaufnahme und Bedienungshilfen erlauben.",
          "Eine Aufnahme testen, etwa `peekaboo see --app Finder --json`.",
          "Für lokale KI `ollama serve` starten und ein Modell mit Tool Calling laden.",
          "Agent starten: `peekaboo agent --model ollama/<modell> \"Ihre Aufgabe\"`.",
          "Optional: einen MCP-Client mit `npx -y @steipete/peekaboo` anbinden (ab Node.js 22)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware- und Systemanforderungen",
        content: [
          "**Für App und Kommandozeile nennt das Projekt einen Mac mit macOS 15 oder neuer.**"
        ],
        items: [
          "**Rechte:** Bildschirmaufnahme und Bedienungshilfen; Event Synthesizing ist optional für Tastatureingaben im Hintergrund.",
          "**MCP-Paket:** Node.js 22 oder neuer.",
          "**Lokales Modell:** Speicherbedarf hängt vom Modell ab; ein festes Minimum nennt das Projekt nicht."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung für lokale Modelle",
        content: [
          "**Ollama und LM Studio gehören zu den Anbietern, der Agent kommt also ohne gehosteten API-Schlüssel aus.**"
        ],
        items: [
          "**Ollama:** Modell-IDs haben die Form `ollama/<modell>`; Standardadresse ist `http://localhost:11434`, ein Schlüssel ist nicht nötig.",
          "**LM Studio:** lokale Modelle mit Tool Calling unter `http://localhost:1234/v1`.",
          "**Bildverstehen:** `peekaboo see --analyze` braucht ein Modell, das Bilder lesen kann; das ist vom Tool Calling getrennt.",
          "**Lokal bleiben:** Ollama-Cloud-Tags können laut [Anbieter-Doku](https://peekaboo.sh/providers.html) ausgelagert werden, solange nicht `OLLAMA_NO_CLOUD=1` gesetzt ist."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Quellen",
        content: [
          "**Die folgenden Funktionen stammen aus der Projektdokumentation.**"
        ],
        items: [
          "Aufnahme von Fenstern, Bildschirm und Menüleiste mit annotierten Elementkarten.",
          "Klicken, Tippen, Scrollen, Ziehen, Menüs und Dialoge, oft im Hintergrund.",
          "Ein Agent in natürlicher Sprache mit fortsetzbaren Sitzungen.",
          "Ein MCP-Server über stdio oder optional über lokales HTTP mit Bearer-Token.",
          "Erlaubnis- und Sperrlisten für einzelne Werkzeuge."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Beispiele aus README und Dokumentation des Projekts.**"
        ],
        items: [
          "**Fenster ansehen:** `peekaboo see --app Calculator --annotate` nummeriert die Elemente.",
          "**Eines anklicken:** `peekaboo click --on elem_17` klickt im Hintergrund.",
          "**In den Browser tippen:** `peekaboo type \"Text\" --app Safari --window-id <id>`.",
          "**Dem Agenten eine Aufgabe geben:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit einem lokalen Ollama-Modell werden die an das Modell gesendeten Prompts und Screenshots auf dem Mac verarbeitet.** Die Doku warnt, dass Ollama-Cloud-Tags über den lokalen Dienst ausgelagert werden können, solange die Cloud-Funktionen aktiv sind.",
          "Bei einem gehosteten Anbieter erhält dieser die Anfragen. Neue Agentensitzungen arbeiten nur im Hintergrund, sofern Sie nicht --allow-foreground angeben, und laut Doku bekommt der Agent kein Shell-Werkzeug."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Elementnummern wiederverwenden.** Laut README können sie sich nach einem Klick ändern, also neu erfassen.",
          "**Modell ohne Tool Calling.** Der Agent braucht es; prüfen mit `ollama show <modell>`.",
          "**`/v1` an die Ollama-Adresse anhängen.** Laut Ollama-Anleitung nur die Server-Basis setzen.",
          "**`peekaboo` nur von der App erwarten.** Die Kommandozeile wird separat installiert.",
          "**Rechte dem falschen Host geben.** Bei einem Bridge-Host dem Host, den `peekaboo permissions status` meldet."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[Browser Use](/de/power-local-llm/browser-use-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Steuert einen Webbrowser statt ganzer macOS-Apps."
          },
          {
            App: "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            Unterschied: "Führt Code aus und bedient den Computer aus einem Chat heraus."
          },
          {
            App: "[localdive](/de/power-local-llm/localdive-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            Unterschied: "Plattformübergreifender Assistent, der den Bildschirm betrachtet und mit Ollama handelt."
          },
          {
            App: "[OpenAdapt](/de/power-local-llm/openadapt-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Zeichnet eine Aufgabe einmal auf und spielt sie als geprüftes Programm ab."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft es unter Windows oder Linux?",
            a: "Nicht dieses Projekt. Die README verlinkt die Community-Neufassungen PeekabooWin und PeekabooX."
          },
          {
            q: "Brauche ich einen API-Schlüssel?",
            a: "Für Aufnahme- und Steuerbefehle nicht, und Ollama braucht keinen. Gehostete Anbieter verlangen eigene Zugangsdaten."
          },
          {
            q: "Welches lokale Modell passt?",
            a: "Der Agent braucht ein Modell mit Tool Calling; prüfen Sie diese Unterstützung. Für Bildanalyse ist ein Vision-Modell nötig."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Peekaboo ist eine aktive, kostenlose Option für Mac-Nutzer, die Agenten Desktop-Apps bedienen lassen wollen und die Rechte verwalten. Stellen Sie vor sensiblen Bildschirmen ein lokales, werkzeugfähiges Modell ein und beginnen Sie im Hintergrundmodus."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Peekaboo](https://peekaboo.sh) — offizielle Website",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, Lizenz und Commit-Verlauf",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — Releases, Version und Daten",
          "[Providers](https://peekaboo.sh/providers.html) — KI-Anbieter und lokaler Modus",
          "[Permissions](https://peekaboo.sh/permissions.html) — Berechtigungen und Systemanforderungen",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — Einrichtung lokaler Modelle und Anforderungen",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — Grenzen für Agent und Werkzeuge"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Browser Use](/de/power-local-llm/browser-use-review)",
          "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
          "[localdive](/de/power-local-llm/localdive-review)",
          "[OpenAdapt](/de/power-local-llm/openadapt-review)",
          "[Verzeichnis für Software für lokale KI](/de/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo Avis : des agents IA pilotent les apps Mac",
    seoTitle: "Peekaboo Avis : des agents IA pilotent les apps Mac",
    intro: "Peekaboo est un outil macOS sous licence MIT : ligne de commande, application de barre des menus et serveur MCP. Il capture l’écran, lit l’arbre d’accessibilité, clique et saisit à votre place. La version 4.11.1 date du 23 décembre 2026 et le code a été mis à jour le 25 décembre 2026.",
    metaDescription: "Peekaboo est un outil macOS gratuit qui permet aux scripts et agents IA de voir et piloter les apps, en CLI, barre des menus ou serveur MCP.",
    twitterDescription: "Peekaboo est un outil macOS gratuit qui permet aux scripts et agents IA de voir et piloter les apps, en CLI, barre des menus ou serveur MCP.",
    audience: "Utilisateurs de Mac et développeurs qui veulent qu’un agent d’IA ou un script manipule des applications de bureau.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Peekaboo",
    targetKeywords: [
      "avis Peekaboo",
      "Peekaboo automatisation macOS",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo permet aux scripts et agents d’IA de voir et piloter les apps Mac, souvent sans les mettre au premier plan, et peut fonctionner avec un modèle local Ollama ou LM Studio, selon le projet.** **Capture et clics s’exécutent sur votre Mac ; l’agent intégré exige un modèle et les nouveaux réglages en choisissent d’hébergés.**",
    quickAnswerTop: {
      fr: {
        question: "Peekaboo peut-il fonctionner uniquement avec une IA locale ?",
        answer: "Oui selon le projet : choisissez un modèle Ollama ou LM Studio compatible outils et l’agent agit dans les apps Mac, souvent en arrière-plan. Avec Ollama, désactivez ses fonctions cloud pour une inférence strictement locale.",
        bullets: [
          "Nécessite macOS 15 ou plus récent.",
          "Demande les autorisations Enregistrement de l’écran et Accessibilité.",
          "S’utilise en CLI, en app de barre des menus et en serveur MCP."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Peekaboo",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Peekaboo ?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "Se procurer l’application",
        anchor: "get-it"
      },
      {
        label: "Installer Peekaboo",
        anchor: "setup-guide"
      },
      {
        label: "Configuration requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-model-support"
      },
      {
        label: "Fonctions décrites par les sources",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo est un outil d’automatisation macOS qui numérote les éléments à l’écran pour qu’un script ou un agent les actionne."
          },
          {
            type: "plain-terms",
            text: "Il regarde une fenêtre, repère boutons et champs, puis les utilise quand vous ou votre agent le demandez."
          }
        ],
        items: [
          "Plateforme : macOS 15 ou plus uniquement ; les versions Windows et Linux sont des projets communautaires distincts.",
          "Licence : MIT ; les versions sont signées avec l’identifiant développeur de l’OpenClaw Foundation.",
          "Modèles locaux : Ollama et LM Studio figurent parmi les fournisseurs.",
          "Risque : il peut piloter votre bureau, vérifiez donc les autorisations."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé Peekaboo. Cet article repose sur le site, la documentation et le dépôt du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Peekaboo",
        content: "**Vérifiez le modèle configuré et les autorisations avant le premier lancement de l’agent.**",
        items: [
          "**Réglage du modèle :** selon la [documentation des fournisseurs](https://peekaboo.sh/providers.html), les nouvelles configurations choisissent GPT-5.6 et Opus 5 ; indiquez un modèle Ollama pour rester en local.",
          "**Problème signalé :** un [ticket ouvert](https://github.com/openclaw/Peekaboo/issues/1332) indique que le lancement à l’ouverture de session peut laisser l’app sans icône de menu.",
          "**Ce que lit l’agent :** par défaut il lit la fenêtre active, les apps ouvertes et un aperçu du presse-papiers ([documentation](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)) ; `--no-desktop-context` évite cela.",
          "**Portée de l’agent :** la [documentation de sécurité](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) précise que les limites d’interface ne sont pas un bac à sable ; une instruction de confiance peut encore piloter un terminal ou des apps de script via leurs fenêtres."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "Qu’est-ce que Peekaboo ?",
        content: [
          "**Peekaboo suit le principe observer puis agir : capturer une fenêtre, choisir un élément numéroté, cliquer ou saisir.** Les mêmes outils servent à un agent intégré et aux clients MCP comme Codex, Claude Code et Cursor.",
          "Le code est maintenu dans l’organisation OpenClaw sur GitHub ; le site nomme @steipete comme auteur."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se procurer l’application",
        content: [
          "**Téléchargez l’app en DMG signé ou installez la ligne de commande avec Homebrew ou npm.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Mac",
            "Comment l’obtenir": "DMG signé depuis la [dernière version](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 ou plus"
          },
          {
            Option: "Ligne de commande",
            "Comment l’obtenir": "`brew install openclaw/tap/peekaboo`"
          },
          {
            Option: "Installation serveur",
            "Comment l’obtenir": "`npx -y @steipete/peekaboo` pour MCP, Node.js 22 ou plus"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs hébergés facturent à part"
          },
          {
            Option: "Version",
            "Comment l’obtenir": "4.11.1 (23 décembre 2026)"
          }
        ],
        note: "L’app n’ajoute pas la commande au PATH ; installez la CLI à part si besoin. La formule Homebrew core compilée depuis les sources n’a pas la signature de version, d’où la recommandation du tap openclaw ou de npm."
      },
      setup: {
        id: "setup-guide",
        title: "Installer Peekaboo",
        content: [
          "**L’ordre suit le README et le guide Ollama.**"
        ],
        numberedItems: [
          "Installez la ligne de commande avec `brew install openclaw/tap/peekaboo`, ou téléchargez le DMG signé pour l’app de barre des menus.",
          "Lancez `peekaboo permissions status`, puis autorisez Enregistrement de l’écran et Accessibilité.",
          "Essayez une capture, par exemple `peekaboo see --app Finder --json`.",
          "Pour l’IA locale, lancez `ollama serve` et téléchargez un modèle avec appel d’outils.",
          "Démarrez l’agent : `peekaboo agent --model ollama/<modèle> \"votre tâche\"`.",
          "Facultatif : reliez un client MCP avec `npx -y @steipete/peekaboo` (Node.js 22 ou plus récent)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration requise",
        content: [
          "**Le projet demande un Mac sous macOS 15 ou plus récent pour l’app et la ligne de commande.**"
        ],
        items: [
          "**Autorisations :** Enregistrement de l’écran et Accessibilité ; Event Synthesizing est facultatif, pour la saisie en arrière-plan.",
          "**Paquet MCP :** Node.js 22 ou plus récent.",
          "**Modèle local :** mémoire et disque dépendent du modèle ; le projet ne fixe aucun minimum."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Modèles locaux pris en charge",
        content: [
          "**Ollama et LM Studio figurent parmi les fournisseurs, l’agent peut donc se passer de clé d’API hébergée.**"
        ],
        items: [
          "**Ollama :** identifiants de la forme `ollama/<modèle>` ; adresse par défaut `http://localhost:11434`, sans clé.",
          "**LM Studio :** modèles locaux avec appel d’outils sur `http://localhost:1234/v1`.",
          "**Vision :** `peekaboo see --analyze` demande un modèle capable de lire des images, distinct de l’appel d’outils.",
          "**Rester en local :** les tags cloud d’Ollama peuvent être délégués tant que `OLLAMA_NO_CLOUD=1` n’est pas défini, selon la [documentation](https://peekaboo.sh/providers.html)."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions décrites par les sources",
        content: [
          "**Les fonctions ci-dessous viennent de la documentation du projet.**"
        ],
        items: [
          "Capture de fenêtres, d’écran et de barre des menus avec cartes d’éléments annotées.",
          "Clic, saisie, défilement, glisser, menus et dialogues, souvent en arrière-plan.",
          "Un agent en langage naturel avec sessions reprenables.",
          "Un serveur MCP en stdio, ou en HTTP local facultatif avec jeton.",
          "Listes d’autorisation et d’interdiction par outil."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Exemples tirés du README et de la documentation.**"
        ],
        items: [
          "**Observer une fenêtre :** `peekaboo see --app Calculator --annotate` numérote les éléments.",
          "**Cliquer :** `peekaboo click --on elem_17` clique en arrière-plan.",
          "**Saisir dans le navigateur :** `peekaboo type \"texte\" --app Safari --window-id <id>`.",
          "**Confier une tâche :** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Avec un modèle Ollama local, les prompts et captures envoyés au modèle sont traités sur le Mac.** La documentation prévient que les étiquettes cloud d’Ollama peuvent être déportées par le service local tant que le cloud reste activé.",
          "Avec un fournisseur hébergé, c’est lui qui reçoit les requêtes. Les nouvelles sessions restent en arrière-plan sauf avec --allow-foreground, et la documentation indique que l’agent n’a pas d’outil shell."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Réutiliser les numéros d’éléments.** Le README indique qu’ils peuvent changer après un clic ; capturez à nouveau.",
          "**Modèle sans appel d’outils.** L’agent en a besoin ; vérifiez avec `ollama show <modèle>`.",
          "**Ajouter `/v1` à l’adresse Ollama.** Le guide demande seulement la base du serveur.",
          "**Attendre la commande `peekaboo` avec l’app seule.** Installez la ligne de commande à part.",
          "**Autoriser le mauvais hôte.** Avec un hôte Bridge, autorisez celui qu’indique `peekaboo permissions status`."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Browser Use](/fr/power-local-llm/browser-use-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Pilote un navigateur web plutôt que des apps macOS entières."
          },
          {
            Application: "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "Exécute du code et contrôle l’ordinateur depuis une discussion."
          },
          {
            Application: "[localdive](/fr/power-local-llm/localdive-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "Assistant multiplateforme qui regarde l’écran et agit avec Ollama."
          },
          {
            Application: "[OpenAdapt](/fr/power-local-llm/openadapt-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Enregistre une tâche puis la rejoue en programme vérifié."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Fonctionne-t-il sous Windows ou Linux ?",
            a: "Pas ce projet. Le README renvoie vers les réécritures communautaires PeekabooWin et PeekabooX."
          },
          {
            q: "Faut-il une clé d’API ?",
            a: "Pas pour les commandes de capture et d’automatisation, et Ollama n’en demande pas. Les fournisseurs hébergés exigent leurs identifiants."
          },
          {
            q: "Quel modèle local convient ?",
            a: "L’agent a besoin d’un modèle gérant les appels d’outils ; vérifiez ce point. L’analyse d’image demande un modèle de vision."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Peekaboo est une option gratuite et active pour les utilisateurs de Mac qui veulent confier des apps de bureau à un agent et gérer les autorisations. Réglez un modèle local compatible outils avant tout écran sensible et commencez en arrière-plan."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Peekaboo](https://peekaboo.sh) — site officiel",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, licence et historique des commits",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — versions publiées et dates",
          "[Providers](https://peekaboo.sh/providers.html) — fournisseurs d’IA et mode local",
          "[Permissions](https://peekaboo.sh/permissions.html) — autorisations et configuration requise",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — configuration des modèles locaux et prérequis",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — limites de sécurité de l’agent et des outils"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Browser Use](/fr/power-local-llm/browser-use-review)",
          "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
          "[localdive](/fr/power-local-llm/localdive-review)",
          "[OpenAdapt](/fr/power-local-llm/openadapt-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo Reseña: agentes de IA que manejan apps del Mac",
    seoTitle: "Peekaboo Reseña: agentes de IA que manejan apps del Mac",
    intro: "Peekaboo es una herramienta de macOS con licencia MIT: línea de comandos, app de barra de menús y servidor MCP. Captura la pantalla, lee el árbol de accesibilidad y hace clic y escribe por ti. La versión 4.11.1 salió el 23 de diciembre de 2026 y el código se actualizó el 25 de diciembre de 2026.",
    metaDescription: "Peekaboo es una herramienta gratuita de macOS que permite a scripts y agentes de IA ver y manejar apps, como CLI, app de barra de menús o servidor MCP.",
    twitterDescription: "Peekaboo es una herramienta gratuita de macOS que permite a scripts y agentes de IA ver y manejar apps, como CLI, app de barra de menús o servidor MCP.",
    audience: "Usuarios de Mac y desarrolladores que quieren que un agente de IA o un script maneje apps de escritorio.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Peekaboo",
    targetKeywords: [
      "reseña de Peekaboo",
      "Peekaboo automatización macOS",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo permite que scripts y agentes de IA vean y manejen apps de Mac, a menudo sin traerlas al frente, y según el proyecto puede funcionar con un modelo local de Ollama o LM Studio.** **La captura y los clics se ejecutan en tu Mac; el agente integrado necesita un modelo y las configuraciones nuevas eligen modelos alojados.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Peekaboo funcionar solo con IA local?",
        answer: "Sí, según el proyecto: elige un modelo de Ollama o LM Studio con herramientas y el agente trabaja en apps del Mac, a menudo en segundo plano. Con Ollama, desactiva sus funciones en la nube para que la inferencia quede en el equipo.",
        bullets: [
          "Requiere macOS 15 o posterior.",
          "Necesita permisos de grabación de pantalla y accesibilidad.",
          "Funciona como CLI, app de barra de menús y servidor MCP."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Peekaboo",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Peekaboo?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Peekaboo",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo es una herramienta de automatización para macOS que numera los elementos en pantalla para que un script o agente los pulse o escriba."
          },
          {
            type: "plain-terms",
            text: "Mira la ventana de una app, encuentra botones y campos y los usa cuando tú o tu agente lo pedís."
          }
        ],
        items: [
          "Plataforma: solo macOS 15 o posterior; las versiones para Windows y Linux son proyectos comunitarios aparte.",
          "Licencia: MIT; las versiones se firman con el identificador de desarrollador de OpenClaw Foundation.",
          "Modelos locales: Ollama y LM Studio figuran entre los proveedores.",
          "Riesgo: puede controlar tu escritorio, así que revisa lo que permites."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Peekaboo. Esta reseña se basa en la web, la documentación y el repositorio del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Peekaboo",
        content: "**Revisa el modelo configurado y los permisos antes de la primera ejecución del agente.**",
        items: [
          "**Ajuste del modelo:** según la [documentación de proveedores](https://peekaboo.sh/providers.html), las configuraciones nuevas eligen GPT-5.6 y Opus 5; indica un modelo de Ollama para quedarte en local.",
          "**Problema notificado:** una [incidencia abierta](https://github.com/openclaw/Peekaboo/issues/1332) dice que el inicio al entrar en la sesión puede dejar la app sin icono en la barra.",
          "**Qué lee el agente:** por defecto lee la ventana activa, las apps abiertas y una vista previa del portapapeles ([documentación](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); `--no-desktop-context` lo omite.",
          "**Alcance del agente:** la [documentación de seguridad](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) indica que los límites de interfaz no son un entorno aislado; una instrucción de confianza aún puede manejar apps de terminal o de scripts mediante sus ventanas."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "¿Qué es Peekaboo?",
        content: [
          "**Peekaboo sigue el patrón observar y actuar: capturar una ventana, elegir un elemento numerado, hacer clic o escribir.** Las mismas herramientas están disponibles para un agente integrado y para clientes MCP como Codex, Claude Code y Cursor.",
          "El código se mantiene en la organización OpenClaw de GitHub; el sitio nombra a @steipete como autor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga la app como DMG firmado o instala la línea de comandos con Homebrew o npm.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "DMG firmado de la [última versión](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 o posterior"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "Opción": "Instalación de servidor",
            "Cómo conseguirlo": "`npx -y @steipete/peekaboo` para MCP, Node.js 22 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis; los proveedores en la nube cobran aparte"
          },
          {
            "Opción": "Versión",
            "Cómo conseguirlo": "4.11.1 (23 de diciembre de 2026)"
          }
        ],
        note: "La app no añade el comando al PATH; instala la CLI aparte si la necesitas. La fórmula de Homebrew core compilada desde el código no lleva la firma de versión, por eso la documentación recomienda el tap de openclaw o npm."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo configurar Peekaboo",
        content: [
          "**El orden sigue el README y la guía de Ollama.**"
        ],
        numberedItems: [
          "Instala la línea de comandos con `brew install openclaw/tap/peekaboo` o descarga el DMG firmado de la app de barra de menús.",
          "Ejecuta `peekaboo permissions status` y concede Grabación de pantalla y Accesibilidad.",
          "Prueba una captura, por ejemplo `peekaboo see --app Finder --json`.",
          "Para IA local, inicia `ollama serve` y descarga un modelo con herramientas.",
          "Arranca el agente: `peekaboo agent --model ollama/<modelo> \"tu tarea\"`.",
          "Opcional: conecta un cliente MCP con `npx -y @steipete/peekaboo` (Node.js 22 o posterior)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware y sistema",
        content: [
          "**El proyecto pide un Mac con macOS 15 o posterior para la app y la línea de comandos.**"
        ],
        items: [
          "**Permisos:** Grabación de pantalla y Accesibilidad; Event Synthesizing es opcional, para escribir en segundo plano.",
          "**Paquete MCP:** Node.js 22 o posterior.",
          "**Modelo local:** la memoria y el disco dependen del modelo; el proyecto no fija un mínimo."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Ollama y LM Studio están entre los proveedores, así que el agente puede funcionar sin clave de API alojada.**"
        ],
        items: [
          "**Ollama:** los modelos se indican como `ollama/<modelo>`; la dirección por defecto es `http://localhost:11434` y no hace falta clave.",
          "**LM Studio:** modelos locales con herramientas en `http://localhost:1234/v1`.",
          "**Visión:** `peekaboo see --analyze` necesita un modelo que lea imágenes, aparte de las herramientas.",
          "**Quedarse en local:** las etiquetas en la nube de Ollama pueden derivarse fuera salvo que fijes `OLLAMA_NO_CLOUD=1`, según la [documentación](https://peekaboo.sh/providers.html)."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones según las fuentes",
        content: [
          "**Las funciones siguientes aparecen en la documentación del proyecto.**"
        ],
        items: [
          "Captura de ventanas, pantalla y barra de menús con mapas de elementos anotados.",
          "Clic, escritura, desplazamiento, arrastre, menús y diálogos, a menudo en segundo plano.",
          "Un agente en lenguaje natural con sesiones reanudables.",
          "Servidor MCP por stdio, o HTTP local opcional con token.",
          "Listas de permitidos y bloqueados por herramienta."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Ejemplos del README y la documentación del proyecto.**"
        ],
        items: [
          "**Mirar una ventana:** `peekaboo see --app Calculator --annotate` numera los elementos.",
          "**Hacer clic:** `peekaboo click --on elem_17` hace clic en segundo plano.",
          "**Escribir en el navegador:** `peekaboo type \"texto\" --app Safari --window-id <id>`.",
          "**Dar una tarea al agente:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con un modelo local de Ollama, los prompts y capturas enviados al modelo se procesan en el Mac.** La documentación advierte que las etiquetas en la nube de Ollama pueden derivarse desde el servicio local si la nube sigue activa.",
          "Con un proveedor alojado, este recibe las peticiones. Las sesiones nuevas son solo en segundo plano salvo que uses --allow-foreground, y según la documentación el agente no tiene herramienta de shell."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Reutilizar números de elemento.** El README avisa de que pueden cambiar tras un clic; vuelve a mirar.",
          "**Modelo sin herramientas.** El agente las necesita; compruébalo con `ollama show <modelo>`.",
          "**Añadir `/v1` a la dirección de Ollama.** La guía pide solo la base del servidor.",
          "**Esperar el comando `peekaboo` solo con la app.** Instala la línea de comandos aparte.",
          "**Dar permisos al equipo equivocado.** Con un host Bridge, dáselos al que indique `peekaboo permissions status`."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Browser Use](/es/power-local-llm/browser-use-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Controla un navegador web en lugar de apps completas de macOS."
          },
          {
            App: "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Ejecuta código y controla el equipo desde un chat."
          },
          {
            App: "[localdive](/es/power-local-llm/localdive-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Asistente multiplataforma que mira la pantalla y actúa con Ollama."
          },
          {
            App: "[OpenAdapt](/es/power-local-llm/openadapt-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Graba una tarea y la reproduce como programa verificado."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona en Windows o Linux?",
            a: "Este proyecto no. El README enlaza las reescrituras comunitarias PeekabooWin y PeekabooX."
          },
          {
            q: "¿Necesito una clave de API?",
            a: "No para los comandos de captura y automatización, y Ollama no la pide. Los proveedores alojados requieren sus credenciales."
          },
          {
            q: "¿Qué modelo local sirve?",
            a: "El agente necesita un modelo con llamadas a herramientas; compruébalo. El análisis de imágenes requiere un modelo de visión."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Peekaboo es una opción gratuita y activa para usuarios de Mac que quieren que un agente maneje apps de escritorio y están dispuestos a gestionar permisos. Elige un modelo local con herramientas antes de pantallas sensibles y empieza en segundo plano."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Peekaboo](https://peekaboo.sh) — sitio oficial",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, licencia e historial de commits",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — versiones y fechas",
          "[Providers](https://peekaboo.sh/providers.html) — proveedores de IA y modo local",
          "[Permissions](https://peekaboo.sh/permissions.html) — permisos y requisitos",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — modelos locales y requisitos",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — límites de seguridad del agente"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Browser Use](/es/power-local-llm/browser-use-review)",
          "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
          "[localdive](/es/power-local-llm/localdive-review)",
          "[OpenAdapt](/es/power-local-llm/openadapt-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo Análise: agentes de IA que controlam apps do Mac",
    seoTitle: "Peekaboo Análise: agentes de IA que controlam apps do Mac",
    intro: "Peekaboo é uma ferramenta de macOS sob licença MIT: linha de comando, app de barra de menus e servidor MCP. Ela captura a tela, lê a árvore de acessibilidade, clica e digita por você. A versão 4.11.1 saiu em 23 de dezembro de 2026 e o código foi atualizado em 25 de dezembro de 2026.",
    metaDescription: "Peekaboo é uma ferramenta gratuita do macOS que deixa scripts e agentes de IA verem e operarem apps, como CLI, app da barra de menus ou servidor MCP.",
    twitterDescription: "Peekaboo é uma ferramenta gratuita do macOS que deixa scripts e agentes de IA verem e operarem apps, como CLI, app da barra de menus ou servidor MCP.",
    audience: "Usuários de Mac e desenvolvedores que querem que um agente de IA ou script opere apps de desktop.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Peekaboo",
    targetKeywords: [
      "análise do Peekaboo",
      "Peekaboo automação macOS",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**O Peekaboo permite que scripts e agentes de IA vejam e operem apps do Mac, muitas vezes sem trazê-los para frente, e segundo o projeto pode rodar com um modelo local do Ollama ou LM Studio.** **Captura e cliques rodam no seu Mac; o agente embutido precisa de um modelo, e configurações novas escolhem modelos hospedados.**",
    quickAnswerTop: {
      pt: {
        question: "O Peekaboo funciona só com IA local?",
        answer: "Sim, segundo o projeto: escolha um modelo do Ollama ou LM Studio com suporte a ferramentas e o agente trabalha nos apps do Mac, muitas vezes em segundo plano. Com o Ollama, desative os recursos em nuvem para manter a inferência no aparelho.",
        bullets: [
          "Exige macOS 15 ou superior.",
          "Precisa das permissões de Gravação de Tela e Acessibilidade.",
          "Funciona como CLI, app de barra de menus e servidor MCP."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Peekaboo",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Peekaboo?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Peekaboo",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Recursos segundo as fontes",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Peekaboo é uma ferramenta de automação do macOS que numera elementos na tela para um script ou agente clicar e digitar neles."
          },
          {
            type: "plain-terms",
            text: "Ele olha a janela de um app, encontra botões e campos e os usa quando você ou seu agente pedem."
          }
        ],
        items: [
          "Plataforma: apenas macOS 15 ou superior; as versões para Windows e Linux são projetos comunitários separados.",
          "Licença: MIT; as versões são assinadas com o ID de desenvolvedor da OpenClaw Foundation.",
          "Modelos locais: Ollama e LM Studio estão entre os provedores.",
          "Risco: ele pode controlar sua área de trabalho, então revise o que permite."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Peekaboo na prática. Esta análise se baseia no site, na documentação e no repositório do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Peekaboo",
        content: "**Confira o modelo configurado e as permissões antes da primeira execução do agente.**",
        items: [
          "**Ajuste do modelo:** segundo a [documentação de provedores](https://peekaboo.sh/providers.html), configurações novas escolhem GPT-5.6 e Opus 5; indique um modelo do Ollama para ficar local.",
          "**Problema relatado:** uma [issue aberta](https://github.com/openclaw/Peekaboo/issues/1332) diz que o início no login pode deixar o app sem ícone na barra de menus.",
          "**O que o agente lê:** por padrão ele lê a janela ativa, os apps abertos e uma prévia da área de transferência ([documentação](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); `--no-desktop-context` evita isso.",
          "**Alcance do agente:** a [documentação de segurança](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) diz que os limites de interface não são um sandbox; um comando confiável ainda pode operar apps de terminal ou de script pelas janelas."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "O que é o Peekaboo?",
        content: [
          "**O Peekaboo segue o padrão observar e agir: capturar uma janela, escolher um elemento numerado, clicar ou digitar.** As mesmas ferramentas servem a um agente embutido e a clientes MCP como Codex, Claude Code e Cursor.",
          "O código é mantido na organização OpenClaw no GitHub; o site cita @steipete como autor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe o app como DMG assinado ou instale a linha de comando com Homebrew ou npm.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac",
            "Como obter": "DMG assinado da [versão mais recente](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 ou superior"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "Opção": "Instalação de servidor",
            "Como obter": "`npx -y @steipete/peekaboo` para MCP, Node.js 22 ou superior"
          },
          {
            "Opção": "Site",
            "Como obter": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; provedores em nuvem cobram à parte"
          },
          {
            "Opção": "Versão",
            "Como obter": "4.11.1 (23 de dezembro de 2026)"
          }
        ],
        note: "O app não coloca o comando no PATH; instale a CLI separadamente se precisar. A fórmula do Homebrew core compilada do código não tem a assinatura de versão, por isso a documentação recomenda o tap openclaw ou o npm."
      },
      setup: {
        id: "setup-guide",
        title: "Como configurar o Peekaboo",
        content: [
          "**A ordem segue o README e o guia do Ollama.**"
        ],
        numberedItems: [
          "Instale a linha de comando com `brew install openclaw/tap/peekaboo` ou baixe o DMG assinado do app de barra de menus.",
          "Execute `peekaboo permissions status` e libere Gravação de Tela e Acessibilidade.",
          "Teste uma captura, por exemplo `peekaboo see --app Finder --json`.",
          "Para IA local, inicie `ollama serve` e baixe um modelo com suporte a ferramentas.",
          "Inicie o agente: `peekaboo agent --model ollama/<modelo> \"sua tarefa\"`.",
          "Opcional: conecte um cliente MCP com `npx -y @steipete/peekaboo` (Node.js 22 ou mais novo)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware e sistema",
        content: [
          "**O projeto exige um Mac com macOS 15 ou mais novo para o app e a linha de comando.**"
        ],
        items: [
          "**Permissões:** Gravação de Tela e Acessibilidade; Event Synthesizing é opcional, para digitar em segundo plano.",
          "**Pacote MCP:** Node.js 22 ou mais novo.",
          "**Modelo local:** memória e disco dependem do modelo; o projeto não define um mínimo."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**Ollama e LM Studio estão entre os provedores, então o agente pode rodar sem chave de API hospedada.**"
        ],
        items: [
          "**Ollama:** os modelos aparecem como `ollama/<modelo>`; o endereço padrão é `http://localhost:11434`, sem chave.",
          "**LM Studio:** modelos locais com ferramentas em `http://localhost:1234/v1`.",
          "**Visão:** `peekaboo see --analyze` precisa de um modelo que leia imagens, o que é separado de ferramentas.",
          "**Ficar local:** as tags em nuvem do Ollama podem ser repassadas se `OLLAMA_NO_CLOUD=1` não estiver definido, segundo a [documentação](https://peekaboo.sh/providers.html)."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos segundo as fontes",
        content: [
          "**Os recursos abaixo estão na documentação do projeto.**"
        ],
        items: [
          "Captura de janelas, tela e barra de menus com mapas de elementos anotados.",
          "Clicar, digitar, rolar, arrastar, menus e diálogos, muitas vezes em segundo plano.",
          "Um agente em linguagem natural com sessões retomáveis.",
          "Servidor MCP por stdio, ou HTTP local opcional com token.",
          "Listas de permissão e bloqueio por ferramenta."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Exemplos do README e da documentação do projeto.**"
        ],
        items: [
          "**Ver uma janela:** `peekaboo see --app Calculator --annotate` numera os elementos.",
          "**Clicar:** `peekaboo click --on elem_17` clica em segundo plano.",
          "**Digitar no navegador:** `peekaboo type \"texto\" --app Safari --window-id <id>`.",
          "**Passar uma tarefa:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com um modelo local do Ollama, os prompts e capturas enviados ao modelo são processados no Mac.** A documentação alerta que as tags de nuvem do Ollama podem ser encaminhadas pelo serviço local enquanto a nuvem estiver ativa.",
          "Com um provedor hospedado, é ele que recebe os pedidos. Novas sessões ficam só em segundo plano, a menos que você use --allow-foreground, e a documentação diz que o agente não recebe ferramenta de shell."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Reaproveitar números de elementos.** O README avisa que podem mudar após um clique; olhe de novo.",
          "**Modelo sem ferramentas.** O agente precisa delas; confira com `ollama show <modelo>`.",
          "**Acrescentar `/v1` ao endereço do Ollama.** O guia pede apenas a base do servidor.",
          "**Esperar o comando `peekaboo` só com o app.** Instale a linha de comando à parte.",
          "**Dar permissão ao host errado.** Com um host Bridge, conceda ao que `peekaboo permissions status` indicar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Browser Use](/pt/power-local-llm/browser-use-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Controla um navegador web em vez de apps inteiros do macOS."
          },
          {
            App: "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "Executa código e controla o computador a partir de um chat."
          },
          {
            App: "[localdive](/pt/power-local-llm/localdive-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "Assistente multiplataforma que olha a tela e age com o Ollama."
          },
          {
            App: "[OpenAdapt](/pt/power-local-llm/openadapt-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Grava uma tarefa e a repete como programa verificado."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Funciona no Windows ou Linux?",
            a: "Este projeto não. O README aponta para as reescritas comunitárias PeekabooWin e PeekabooX."
          },
          {
            q: "Preciso de chave de API?",
            a: "Não para os comandos de captura e automação, e o Ollama não pede. Provedores hospedados exigem as próprias credenciais."
          },
          {
            q: "Qual modelo local serve?",
            a: "O agente precisa de um modelo com chamada de ferramentas; verifique isso. A análise de imagem pede um modelo de visão."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Peekaboo é uma opção gratuita e ativa para usuários de Mac que querem um agente operando apps de desktop e estão dispostos a gerenciar permissões. Configure um modelo local com ferramentas antes de telas sensíveis e comece em segundo plano."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Peekaboo](https://peekaboo.sh) — site oficial",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, licença e histórico de commits",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — versões e datas",
          "[Providers](https://peekaboo.sh/providers.html) — provedores de IA e modo local",
          "[Permissions](https://peekaboo.sh/permissions.html) — permissões e requisitos",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — modelos locais e requisitos",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — limites de segurança do agente"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Browser Use](/pt/power-local-llm/browser-use-review)",
          "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
          "[localdive](/pt/power-local-llm/localdive-review)",
          "[OpenAdapt](/pt/power-local-llm/openadapt-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo レビュー：AIがMacアプリを見て操作",
    seoTitle: "Peekaboo レビュー：AIがMacアプリを見て操作",
    intro: "PeekabooはMITライセンスのmacOSツールで、コマンドライン、メニューバーアプリ、MCPサーバーがあります。画面を取得し、アクセシビリティツリーを読み、クリックや入力を代行します。バージョン4.11.1は2026年12月23日公開、コードの最終更新は2026年12月25日です。",
    metaDescription: "Peekabooは、スクリプトやAIエージェントがMacアプリを見て操作できる無料ツールです。CLI、メニューバーアプリ、MCPサーバーとして使え、Ollamaにも対応します。",
    twitterDescription: "Peekabooは、スクリプトやAIエージェントがMacアプリを見て操作できる無料ツールです。CLI、メニューバーアプリ、MCPサーバーとして使え、Ollamaにも対応します。",
    audience: "AIエージェントやスクリプトにデスクトップアプリを操作させたいMacユーザーと開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Peekaboo レビュー",
    targetKeywords: [
      "Peekaboo レビュー",
      "Peekaboo macOS 自動化",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekabooは、スクリプトやAIエージェントがMacアプリを見て操作できるツールで、多くは前面に出さずに実行し、開発側によるとOllamaやLM Studioのローカルモデルでも動きます。** **画面取得とクリックはMac上で行います。内蔵エージェントにはモデルが必要で、新規設定ではクラウド型が選ばれます。**",
    quickAnswerTop: {
      ja: {
        question: "PeekabooはローカルAIだけで使えますか？",
        answer: "開発側によると可能です。ツール呼び出しに対応するOllamaかLM Studioのモデルを指定すれば、エージェントがMacアプリを多くはバックグラウンドで操作します。Ollamaでは端末内推論に限るためにクラウド機能を無効にします。",
        bullets: [
          "macOS 15以降が必要です。",
          "画面収録とアクセシビリティの許可が必要です。",
          "CLI、メニューバーアプリ、MCPサーバーとして使えます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "結論",
        anchor: "quick-answer"
      },
      {
        label: "Peekabooを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Peekabooとは",
        anchor: "what-is-peekaboo"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Peekabooの設定手順",
        anchor: "setup-guide"
      },
      {
        label: "ハードウェアと動作要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "公式資料にある機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekabooは画面上の要素に番号を付け、スクリプトやエージェントがクリックや入力をできるmacOS自動化ツールです。"
          },
          {
            type: "plain-terms",
            text: "アプリの画面を見てボタンや入力欄を見つけ、指示に応じて操作します。"
          }
        ],
        items: [
          "対応：macOS 15以降のみ。Windows・Linux版は別のコミュニティ製です。",
          "ライセンス：MIT。リリースはOpenClaw Foundationの開発者IDで署名。",
          "ローカルモデル：OllamaとLM Studioが利用できます。",
          "注意点：デスクトップを操作できるため、許可の範囲を確認してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはPeekabooを実機で検証していません。本記事は公式サイト、ドキュメント、リポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Peekabooを入れる前に",
        content: "**最初のエージェント実行の前に、モデル設定と権限を確認してください。**",
        items: [
          "**モデル設定：** [プロバイダー文書](https://peekaboo.sh/providers.html)によると、新しく生成される設定はGPT-5.6とOpus 5を選びます。端末内にとどめるにはOllamaのモデルを指定します。",
          "**報告されている問題：** [未解決のIssue](https://github.com/openclaw/Peekaboo/issues/1332)では、ログイン時起動でメニューバーアイコンが出ない場合があるとされています。",
          "**エージェントが読む情報：** 標準で前面ウィンドウ、起動中のアプリ、クリップボードのプレビューを読みます（[文書](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)）。`--no-desktop-context`で省けます。",
          "**操作が及ぶ範囲：** [セキュリティ文書](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md)によると、画面操作の制限はサンドボックスではありません。信頼されたプロンプトは、ウィンドウ経由でターミナルやスクリプト系アプリを操作できます。"
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "Peekabooとは",
        content: [
          "**Peekabooは「観察してから操作」する流れで、ウィンドウを取得し、番号の付いた要素を選んでクリックや入力をします。** 同じツールは内蔵エージェントと、Codex、Claude Code、CursorなどのMCPクライアントから使えます。",
          "コードはGitHubのOpenClaw組織で管理され、サイトは作者を@steipeteとしています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**アプリは署名済みDMG、コマンドラインはHomebrewかnpmで導入します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Mac",
            "入手方法": "[最新リリース](https://github.com/openclaw/Peekaboo/releases/latest)の署名済みDMG。macOS 15以降"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "項目": "サーバー導入",
            "入手方法": "MCPは`npx -y @steipete/peekaboo`。Node.js 22以降"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "項目": "価格",
            "入手方法": "無料。クラウドのモデル料金は別途"
          },
          {
            "項目": "バージョン",
            "入手方法": "4.11.1（2026年12月23日）"
          }
        ],
        note: "アプリはコマンドをPATHに追加しないため、必要ならCLIを別途入れます。Homebrew coreのソースビルド版はリリース署名がないため、文書はopenclawのtapかnpmを勧めています。"
      },
      setup: {
        id: "setup-guide",
        title: "Peekabooの設定手順",
        content: [
          "**READMEとOllamaの手順に沿った順序です。**"
        ],
        numberedItems: [
          "`brew install openclaw/tap/peekaboo`でコマンドラインを入れるか、署名済みDMGでメニューバーアプリを入れます。",
          "`peekaboo permissions status`を実行し、画面収録とアクセシビリティを許可します。",
          "`peekaboo see --app Finder --json`などで取得を試します。",
          "ローカルAIは`ollama serve`を起動し、ツール呼び出し対応モデルを取得します。",
          "`peekaboo agent --model ollama/<モデル> \"依頼内容\"`でエージェントを起動します。",
          "任意で`npx -y @steipete/peekaboo`（Node.js 22以降）でMCPクライアントをつなぎます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェアと動作要件",
        content: [
          "**アプリとコマンドラインはmacOS 15以降のMacが必要とされています。**"
        ],
        items: [
          "**権限：** 画面収録とアクセシビリティ。Event Synthesizingは任意で、バックグラウンドのキー入力に使います。",
          "**MCPパッケージ：** Node.js 22以降。",
          "**ローカルモデル：** 必要なメモリと容量はモデル次第で、固定の最低値は示されていません。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**OllamaとLM Studioが対応プロバイダーに含まれ、クラウドのAPIキーなしでエージェントを動かせます。**"
        ],
        items: [
          "**Ollama：** モデルは`ollama/<モデル>`で指定し、既定の接続先は`http://localhost:11434`でキーは不要です。",
          "**LM Studio：** `http://localhost:1234/v1`のツール呼び出し対応ローカルモデル。",
          "**画像認識：** `peekaboo see --analyze`には画像を読めるモデルが必要で、ツール呼び出しとは別です。",
          "**端末内にとどめる：** [文書](https://peekaboo.sh/providers.html)によると、`OLLAMA_NO_CLOUD=1`を設定しないとOllamaのクラウドタグは外部に送られる場合があります。"
        ]
      },
      features: {
        id: "key-features",
        title: "公式資料にある機能",
        content: [
          "**以下はプロジェクト文書の記載です。**"
        ],
        items: [
          "ウィンドウ、画面、メニューバーを注釈付きの要素マップで取得。",
          "クリック、入力、スクロール、ドラッグ、メニューやダイアログを多くは裏で操作。",
          "再開できるセッションを持つ自然言語エージェント。",
          "stdioのMCPサーバー、または任意でトークン付きローカルHTTP。",
          "ツールごとの許可・拒否リスト。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**READMEと公式文書の例です。**"
        ],
        items: [
          "**ウィンドウを見る：** `peekaboo see --app Calculator --annotate`で要素に番号を付けます。",
          "**クリックする：** `peekaboo click --on elem_17`はバックグラウンドでクリックします。",
          "**ブラウザーに入力：** `peekaboo type \"テキスト\" --app Safari --window-id <id>`。",
          "**タスクを任せる：** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ローカルのOllamaモデルなら、モデルに送るプロンプトとスクリーンショットはMac上で処理されます。** クラウド機能が有効なままだと、Ollamaのクラウドタグは常駐サービス経由で外部処理される場合があると文書は注意しています。",
          "クラウドの提供元を使うと、リクエストはそこへ送られます。新しいセッションは--allow-foregroundを付けない限りバックグラウンド限定で、エージェントにシェルツールは与えられないとされています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**要素番号の使い回し。** READMEはクリック後に番号が変わる場合があるとしているので、取り直します。",
          "**ツール非対応モデル。** エージェントには必須です。`ollama show <モデル>`で確認します。",
          "**Ollamaの接続先に`/v1`を付ける。** 手順ではサーバーの基本URLだけを指定します。",
          "**アプリだけで`peekaboo`コマンドを期待する。** コマンドラインは別に入れます。",
          "**権限を別のホストに与える。** Bridgeホストを使う場合は`peekaboo permissions status`が示すホストに許可します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "macOS全体ではなくWebブラウザを操作します。"
          },
          {
            "アプリ": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "チャットからコードを実行してPCを操作します。"
          },
          {
            "アプリ": "[localdive](/ja/power-local-llm/localdive-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "画面を見てOllamaで操作するクロスプラットフォームの助手です。"
          },
          {
            "アプリ": "[OpenAdapt](/ja/power-local-llm/openadapt-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "作業を一度記録し、検証付きプログラムとして再生します。"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "WindowsやLinuxで動きますか？",
            a: "このプロジェクトは動きません。READMEはコミュニティ製のPeekabooWinとPeekabooXを紹介しています。"
          },
          {
            q: "APIキーは必要ですか？",
            a: "画面取得や操作のコマンドには不要で、Ollamaもキーは不要です。クラウドの提供元には認証情報が必要です。"
          },
          {
            q: "どのローカルモデルが使えますか？",
            a: "エージェントにはツール呼び出し対応モデルが必要です。画像解析にはビジョンモデルが必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "権限を管理できるMacユーザーにとって、Peekabooはエージェントにデスクトップアプリを操作させる活発で無料の選択肢です。機密画面で使う前にツール対応のローカルモデルを指定し、バックグラウンド実行から始めてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Peekaboo](https://peekaboo.sh) — 公式サイト",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README、ライセンス、コミット履歴",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — リリース、バージョン、日付",
          "[Providers](https://peekaboo.sh/providers.html) — AIプロバイダーとローカル利用",
          "[Permissions](https://peekaboo.sh/permissions.html) — 権限と動作要件",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — ローカルモデルの設定と要件",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — エージェントとツールの安全上の制限"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Browser Use](/ja/power-local-llm/browser-use-review)",
          "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
          "[localdive](/ja/power-local-llm/localdive-review)",
          "[OpenAdapt](/ja/power-local-llm/openadapt-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo 评测：让 AI 代理操作 Mac 应用",
    seoTitle: "Peekaboo 评测：让 AI 代理操作 Mac 应用",
    intro: "Peekaboo 是采用 MIT 许可的 macOS 工具，包含命令行、菜单栏应用和 MCP 服务器，可截取屏幕、读取辅助功能树，并代你点击和输入。4.11.1 版发布于2026年12月23日，代码最近更新于2026年12月25日。",
    metaDescription: "Peekaboo 是免费的 macOS 工具，让脚本和 AI 代理看见并操作应用，提供 CLI、菜单栏应用和 MCP 服务器形式，可配合 Ollama 使用。",
    twitterDescription: "Peekaboo 是免费的 macOS 工具，让脚本和 AI 代理看见并操作应用，提供 CLI、菜单栏应用和 MCP 服务器形式，可配合 Ollama 使用。",
    audience: "希望让 AI 代理或脚本操作桌面应用的 Mac 用户和开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Peekaboo 评测",
    targetKeywords: [
      "Peekaboo 评测",
      "Peekaboo macOS 自动化",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo 让脚本和 AI 代理查看并操作 Mac 应用,很多时候无需调到前台;据项目介绍,也可使用本地的 Ollama 或 LM Studio 模型。** **截图和点击在你的 Mac 上完成;内置代理需要模型,新配置默认选云端模型。**",
    quickAnswerTop: {
      zh: {
        question: "Peekaboo 能只用本地 AI 吗？",
        answer: "据项目介绍可以:选择支持工具调用的 Ollama 或 LM Studio 模型,代理即可操作 Mac 应用,很多时候在后台完成。使用 Ollama 时请关闭其云功能,以确保推理只在本机进行。",
        bullets: [
          "需要 macOS 15 或更高版本。",
          "需要屏幕录制和辅助功能权限。",
          "可作为命令行、菜单栏应用和 MCP 服务器使用。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Peekaboo 之前",
        anchor: "before-you-install"
      },
      {
        label: "Peekaboo 是什么",
        anchor: "what-is-peekaboo"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Peekaboo 设置步骤",
        anchor: "setup-guide"
      },
      {
        label: "硬件与系统要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "资料中列出的功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类与替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo 是 macOS 自动化工具，为屏幕元素编号，让脚本或代理点击和输入。"
          },
          {
            type: "plain-terms",
            text: "它查看应用窗口，找到按钮和输入框，按你或代理的要求进行操作。"
          }
        ],
        items: [
          "平台：仅支持 macOS 15 及以上；Windows、Linux 版本是独立的社区项目。",
          "许可：MIT；发布版本以 OpenClaw Foundation 的开发者 ID 签名。",
          "本地模型：Ollama 和 LM Studio 在支持的提供商之列。",
          "风险：它可以控制你的桌面，请核对所授权限。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Peekaboo 做上手测试。本文依据项目官网、文档和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Peekaboo 之前",
        content: "**首次运行代理前，请检查模型设置和权限。**",
        items: [
          "**模型设置:** [提供商文档](https://peekaboo.sh/providers.html)称新生成的配置会选择 GPT-5.6 和 Opus 5;要留在本机需指定 Ollama 模型。",
          "**已报告的问题:** 一个[未解决的 issue](https://github.com/openclaw/Peekaboo/issues/1332) 称开机自启动可能导致应用没有菜单栏图标。",
          "**代理会读取什么:** 默认读取前台窗口、正在运行的应用和剪贴板预览([文档](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)),可用 `--no-desktop-context` 关闭。",
          "**代理的操作范围:** [安全文档](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md)指出界面层面的限制并非沙箱,受信任的指令仍可通过窗口操作终端或脚本类应用。"
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "Peekaboo 是什么",
        content: [
          "**Peekaboo 采用先观察后操作的方式：截取窗口、选择带编号的元素，再点击或输入。** 同一套工具既供内置代理使用，也供 Codex、Claude Code、Cursor 等 MCP 客户端使用。",
          "代码在 GitHub 的 OpenClaw 组织下维护，官网署名作者为 @steipete。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**应用以签名 DMG 下载，命令行可用 Homebrew 或 npm 安装。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "Mac",
            "获取方式": "从[最新发布页](https://github.com/openclaw/Peekaboo/releases/latest)下载签名 DMG，需 macOS 15 或更高"
          },
          {
            "选项": "命令行",
            "获取方式": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "选项": "服务器安装",
            "获取方式": "MCP 用 `npx -y @steipete/peekaboo`，需 Node.js 22 或更高"
          },
          {
            "选项": "官网",
            "获取方式": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "选项": "价格",
            "获取方式": "免费；云端模型另行计费"
          },
          {
            "选项": "版本",
            "获取方式": "4.11.1（2026年12月23日）"
          }
        ],
        note: "应用不会把命令加入 PATH，需要时请单独安装命令行。Homebrew core 的源码编译版本没有发布签名，因此文档建议使用 openclaw tap 或 npm。"
      },
      setup: {
        id: "setup-guide",
        title: "Peekaboo 设置步骤",
        content: [
          "**顺序依据 README 和 Ollama 指南。**"
        ],
        numberedItems: [
          "用 `brew install openclaw/tap/peekaboo` 安装命令行,或下载签名 DMG 安装菜单栏应用。",
          "运行 `peekaboo permissions status`,然后授予屏幕录制和辅助功能权限。",
          "试一次截取,例如 `peekaboo see --app Finder --json`。",
          "本地 AI:运行 `ollama serve` 并下载支持工具调用的模型。",
          "启动代理:`peekaboo agent --model ollama/<模型> \"你的任务\"`。",
          "可选:用 `npx -y @steipete/peekaboo`(需 Node.js 22 及以上)连接 MCP 客户端。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件与系统要求",
        content: [
          "**项目要求应用和命令行运行在 macOS 15 或更高版本的 Mac 上。**"
        ],
        items: [
          "**权限:** 屏幕录制和辅助功能;Event Synthesizing 为可选,用于后台键盘输入。",
          "**MCP 包:** 需 Node.js 22 及以上。",
          "**本地模型:** 内存和磁盘取决于所下载的模型,项目未给出固定下限。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**Ollama 和 LM Studio 在支持的提供商之列,代理无需云端 API 密钥即可运行。**"
        ],
        items: [
          "**Ollama:** 模型写作 `ollama/<模型>`,默认地址 `http://localhost:11434`,无需密钥。",
          "**LM Studio:** `http://localhost:1234/v1` 上支持工具调用的本地模型。",
          "**视觉:** `peekaboo see --analyze` 需要能读图的模型,这与工具调用是两项能力。",
          "**只留在本机:** 据[文档](https://peekaboo.sh/providers.html),若未设置 `OLLAMA_NO_CLOUD=1`,Ollama 的云端标签可能被转发到外部。"
        ]
      },
      features: {
        id: "key-features",
        title: "资料中列出的功能",
        content: [
          "**以下功能来自项目文档。**"
        ],
        items: [
          "截取窗口、屏幕和菜单栏，并生成带标注的元素图。",
          "点击、输入、滚动、拖拽、菜单与对话框操作，常可在后台进行。",
          "支持可续会话的自然语言代理。",
          "通过 stdio 提供 MCP 服务器，也可选启用带令牌的本地 HTTP。",
          "按工具设置允许和禁止列表。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**示例来自项目 README 和文档。**"
        ],
        items: [
          "**查看窗口:** `peekaboo see --app Calculator --annotate` 给界面元素编号。",
          "**点击:** `peekaboo click --on elem_17` 在后台点击。",
          "**在浏览器输入:** `peekaboo type \"文本\" --app Safari --window-id <id>`。",
          "**交给代理:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**使用本地 Ollama 模型时，发送给模型的提示和截图在 Mac 上处理。** 文档提醒，云端功能未关闭时，Ollama 的云模型标签可能经本地服务转到云端。",
          "使用托管提供商时，请求会发给该提供商。除非传入 --allow-foreground，新代理会话只在后台运行；文档称代理不提供 shell 工具。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**重复使用元素编号。** README 提示点击后编号可能变化,应重新查看。",
          "**模型不支持工具调用。** 代理必须用到,可用 `ollama show <模型>` 确认。",
          "**在 Ollama 地址后加 `/v1`。** 指南要求只填服务器基础地址。",
          "**以为装了应用就有 `peekaboo` 命令。** 命令行需另行安装。",
          "**把权限给错宿主。** 使用 Bridge 宿主时,应授权给 `peekaboo permissions status` 显示的宿主。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "控制的是网页浏览器，而不是整个 macOS 应用。"
          },
          {
            "应用": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "在对话中运行代码并控制电脑。"
          },
          {
            "应用": "[localdive](/zh/power-local-llm/localdive-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "跨平台助手，用 Ollama 观察屏幕并操作。"
          },
          {
            "应用": "[OpenAdapt](/zh/power-local-llm/openadapt-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "录制一次任务，再作为经过校验的程序回放。"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "支持 Windows 或 Linux 吗？",
            a: "本项目不支持。README 链接了社区重写版 PeekabooWin 和 PeekabooX。"
          },
          {
            q: "需要 API 密钥吗？",
            a: "截图和自动化命令不需要，Ollama 也不需要密钥；托管提供商需要自己的凭据。"
          },
          {
            q: "哪些本地模型可用？",
            a: "代理需要支持工具调用的模型，请先确认；图像分析需要视觉模型。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "对愿意管理权限的 Mac 用户，Peekaboo 是让代理操作桌面应用的活跃免费选择。在处理敏感画面前请指定支持工具的本地模型，并从后台模式开始。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Peekaboo](https://peekaboo.sh) — 官方网站",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README、许可证和提交记录",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — 发布版本与日期",
          "[Providers](https://peekaboo.sh/providers.html) — AI 提供商与本地模式",
          "[Permissions](https://peekaboo.sh/permissions.html) — 权限与系统要求",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — 本地模型设置与要求",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — 代理与工具的安全限制"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Browser Use](/zh/power-local-llm/browser-use-review)",
          "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
          "[localdive](/zh/power-local-llm/localdive-review)",
          "[OpenAdapt](/zh/power-local-llm/openadapt-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Peekaboo: وكلاء ذكاء يشغّلون تطبيقات Mac",
    seoTitle: "مراجعة Peekaboo: وكلاء ذكاء يشغّلون تطبيقات Mac",
    intro: "Peekaboo أداة لنظام macOS برخصة MIT: سطر أوامر وتطبيق في شريط القوائم وخادم MCP. تلتقط الشاشة وتقرأ شجرة إمكانية الوصول وتنقر وتكتب نيابة عنك. صدر الإصدار 4.11.1 في 23 ديسمبر 2026 وآخر تحديث للشيفرة في 25 ديسمبر 2026.",
    metaDescription: "Peekaboo أداة macOS مجانية تتيح للنصوص البرمجية ووكلاء الذكاء الاصطناعي رؤية التطبيقات وتشغيلها، عبر CLI أو تطبيق شريط القوائم أو خادم MCP، مع Ollama.",
    twitterDescription: "Peekaboo أداة macOS مجانية تتيح للنصوص البرمجية ووكلاء الذكاء الاصطناعي رؤية التطبيقات وتشغيلها، عبر CLI أو تطبيق شريط القوائم أو خادم MCP، مع Ollama.",
    audience: "مستخدمو Mac والمطورون الذين يريدون لوكيل ذكاء اصطناعي أو سكربت تشغيل تطبيقات سطح المكتب.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Peekaboo",
    targetKeywords: [
      "مراجعة Peekaboo",
      "Peekaboo أتمتة macOS",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**يتيح Peekaboo للسكربتات ووكلاء الذكاء الاصطناعي رؤية تطبيقات Mac وتشغيلها، غالبًا دون إحضارها إلى الواجهة، ويمكنه وفق المشروع العمل بنموذج محلي من Ollama أو LM Studio.** **يجري الالتقاط والنقر على جهازك؛ والوكيل المدمج يحتاج إلى نموذج والإعدادات الجديدة تختار نماذج مستضافة.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Peekaboo بذكاء اصطناعي محلي فقط؟",
        answer: "نعم وفق المشروع: اختر نموذجًا من Ollama أو LM Studio يدعم الأدوات فيعمل الوكيل داخل تطبيقات Mac، غالبًا في الخلفية. ومع Ollama عطّل ميزاته السحابية ليبقى الاستدلال على الجهاز.",
        bullets: [
          "يتطلب macOS 15 أو أحدث.",
          "يحتاج إذني تسجيل الشاشة وإمكانية الوصول.",
          "يعمل كسطر أوامر وتطبيق شريط قوائم وخادم MCP."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Peekaboo",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Peekaboo؟",
        anchor: "what-is-peekaboo"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Peekaboo",
        anchor: "setup-guide"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "الميزات الواردة في المصادر",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo أداة أتمتة لنظام macOS ترقّم عناصر الشاشة ليتمكن سكربت أو وكيل من النقر والكتابة فيها."
          },
          {
            type: "plain-terms",
            text: "ينظر إلى نافذة التطبيق ويجد الأزرار والحقول ثم يستخدمها عندما تطلب أنت أو وكيلك."
          }
        ],
        items: [
          "المنصة: macOS 15 أو أحدث فقط؛ نسخ Windows وLinux مشاريع مجتمعية منفصلة.",
          "الترخيص: MIT؛ والإصدارات موقّعة بمعرّف مطوّر OpenClaw Foundation.",
          "النماذج المحلية: Ollama وLM Studio ضمن المزوّدين المدعومين.",
          "الخطر: يستطيع التحكم بسطح مكتبك فراجع ما تسمح به."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum أداة Peekaboo عمليًا. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Peekaboo",
        content: "**راجع إعداد النموذج والأذونات قبل أول تشغيل للوكيل.**",
        items: [
          "**إعداد النموذج:** وفق [توثيق المزوّدين](https://peekaboo.sh/providers.html) تختار الإعدادات المُنشأة حديثًا GPT-5.6 وOpus 5؛ حدّد نموذج Ollama لتبقى محليًا.",
          "**مشكلة مُبلّغ عنها:** تقول [مشكلة مفتوحة](https://github.com/openclaw/Peekaboo/issues/1332) إن التشغيل عند تسجيل الدخول قد يترك التطبيق بلا أيقونة في شريط القوائم.",
          "**ما يقرؤه الوكيل:** يقرأ افتراضيًا النافذة الأمامية والتطبيقات العاملة ومعاينة الحافظة ([التوثيق](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md))؛ ويتجاوز ذلك الخيار `--no-desktop-context`.",
          "**مدى وصول الوكيل:** يوضح [توثيق الأمان](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) أن قيود الواجهة ليست بيئة معزولة، فيمكن لأمر موثوق أن يشغّل تطبيقات الطرفية أو السكربتات عبر نوافذها."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "ما هو Peekaboo؟",
        content: [
          "**يعمل Peekaboo بنمط المراقبة ثم التنفيذ: التقاط نافذة واختيار عنصر مرقّم ثم النقر أو الكتابة.** الأدوات نفسها متاحة لوكيل مدمج ولعملاء MCP مثل Codex وClaude Code وCursor.",
          "تُصان الشيفرة ضمن منظمة OpenClaw على GitHub، ويذكر الموقع @steipete مؤلفًا."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**نزّل التطبيق كملف DMG موقّع أو ثبّت سطر الأوامر عبر Homebrew أو npm.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Mac",
            "طريقة الحصول": "ملف DMG موقّع من [أحدث إصدار](https://github.com/openclaw/Peekaboo/releases/latest)، macOS 15 أو أحدث"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "الخيار": "تثبيت الخادم",
            "طريقة الحصول": "`npx -y @steipete/peekaboo` لخادم MCP، مع Node.js 22 أو أحدث"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني؛ ويحاسب مزوّدو النماذج السحابية بشكل منفصل"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "4.11.1 (23 ديسمبر 2026)"
          }
        ],
        note: "لا يضيف التطبيق الأمر إلى PATH فثبّت سطر الأوامر على حدة إن احتجته. صيغة Homebrew core المبنية من المصدر تفتقر إلى توقيع الإصدار، لذا يوصي التوثيق بمستودع openclaw أو npm."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إعداد Peekaboo",
        content: [
          "**يتبع الترتيب ملف README ودليل Ollama.**"
        ],
        numberedItems: [
          "ثبّت سطر الأوامر بالأمر `brew install openclaw/tap/peekaboo` أو نزّل ملف DMG الموقّع لتطبيق شريط القوائم.",
          "شغّل `peekaboo permissions status` ثم امنح إذني تسجيل الشاشة وإمكانية الوصول.",
          "جرّب التقاطًا مثل `peekaboo see --app Finder --json`.",
          "للذكاء المحلي شغّل `ollama serve` ونزّل نموذجًا يدعم استدعاء الأدوات.",
          "ابدأ الوكيل: `peekaboo agent --model ollama/<model> \"مهمتك\"`.",
          "اختياري: اربط عميل MCP بالأمر `npx -y @steipete/peekaboo` (يتطلب Node.js 22 أو أحدث)."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد والنظام",
        content: [
          "**يشترط المشروع جهاز Mac بنظام macOS 15 أو أحدث للتطبيق وسطر الأوامر.**"
        ],
        items: [
          "**الأذونات:** تسجيل الشاشة وإمكانية الوصول؛ وإذن Event Synthesizing اختياري لإدخال لوحة المفاتيح في الخلفية.",
          "**حزمة MCP:** Node.js 22 أو أحدث.",
          "**النموذج المحلي:** تعتمد الذاكرة والمساحة على النموذج، ولا يحدد المشروع حدًا أدنى ثابتًا."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**Ollama وLM Studio من المزوّدين المدرجين، لذا يمكن للوكيل العمل دون مفتاح API مستضاف.**"
        ],
        items: [
          "**Ollama:** تُكتب النماذج بصيغة `ollama/<model>`، والعنوان الافتراضي `http://localhost:11434` دون مفتاح.",
          "**LM Studio:** نماذج محلية تدعم الأدوات على `http://localhost:1234/v1`.",
          "**الرؤية:** يحتاج `peekaboo see --analyze` إلى نموذج يقرأ الصور، وهي قدرة منفصلة عن استدعاء الأدوات.",
          "**البقاء على الجهاز:** وفق [التوثيق](https://peekaboo.sh/providers.html) قد تُحال وسوم Ollama السحابية إلى الخارج ما لم تضبط `OLLAMA_NO_CLOUD=1`."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الواردة في المصادر",
        content: [
          "**الميزات التالية واردة في توثيق المشروع.**"
        ],
        items: [
          "التقاط النوافذ والشاشة وشريط القوائم مع خرائط عناصر موسومة.",
          "النقر والكتابة والتمرير والسحب والقوائم والحوارات، غالبًا في الخلفية.",
          "وكيل باللغة الطبيعية بجلسات قابلة للاستئناف.",
          "خادم MCP عبر stdio أو HTTP محلي اختياري برمز وصول.",
          "قوائم سماح ومنع لكل أداة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**أمثلة من README ووثائق المشروع.**"
        ],
        items: [
          "**النظر إلى نافذة:** يرقّم `peekaboo see --app Calculator --annotate` العناصر.",
          "**النقر:** ينقر `peekaboo click --on elem_17` في الخلفية.",
          "**الكتابة في المتصفح:** `peekaboo type \"نص\" --app Safari --window-id <id>`.",
          "**تكليف الوكيل:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**مع نموذج Ollama محلي تُعالَج الموجّهات ولقطات الشاشة المرسلة إلى النموذج على Mac.** ويحذّر التوثيق من أن وسوم Ollama السحابية قد تُحوَّل عبر الخدمة المحلية ما دامت السحابة مفعّلة.",
          "مع مزوّد مستضاف يستلم هو الطلبات. والجلسات الجديدة تعمل في الخلفية فقط ما لم تمرّر --allow-foreground، ووفق التوثيق لا يحصل الوكيل على أداة shell."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إعادة استخدام أرقام العناصر.** يذكر README أنها قد تتغير بعد النقر، فالتقط من جديد.",
          "**نموذج لا يدعم الأدوات.** يحتاجها الوكيل؛ تحقّق بالأمر `ollama show <model>`.",
          "**إضافة `/v1` إلى عنوان Ollama.** يطلب الدليل العنوان الأساسي للخادم فقط.",
          "**توقع أمر `peekaboo` من التطبيق وحده.** ثبّت سطر الأوامر منفصلًا.",
          "**منح الأذونات للمضيف الخطأ.** مع مضيف Bridge امنحها للمضيف الذي يعرضه `peekaboo permissions status`."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Freemium / MIT",
            "الفرق الأساسي": "يقود متصفح ويب لا تطبيقات macOS كاملة."
          },
          {
            "التطبيق": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "ينفّذ الشيفرة ويتحكم بالحاسوب من محادثة."
          },
          {
            "التطبيق": "[localdive](/ar/power-local-llm/localdive-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "مساعد متعدد المنصات ينظر إلى الشاشة وينفّذ مع Ollama."
          },
          {
            "التطبيق": "[OpenAdapt](/ar/power-local-llm/openadapt-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Freemium / MIT",
            "الفرق الأساسي": "يسجّل مهمة مرة ثم يعيد تشغيلها كبرنامج مُتحقَّق منه."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل على Windows أو Linux؟",
            a: "ليس هذا المشروع. يشير ملف README إلى نسخ مجتمعية باسم PeekabooWin وPeekabooX."
          },
          {
            q: "هل أحتاج مفتاح API؟",
            a: "ليس لأوامر الالتقاط والأتمتة، ولا يحتاجه Ollama. أما المزوّدون المستضافون فيطلبون بيانات اعتمادهم."
          },
          {
            q: "أي نموذج محلي يصلح؟",
            a: "يحتاج الوكيل نموذجًا يدعم استدعاء الأدوات فتحقق من ذلك. ويتطلب تحليل الصور نموذج رؤية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Peekaboo خيار مجاني ونشط لمستخدمي Mac الذين يريدون وكيلًا يشغّل تطبيقات سطح المكتب ومستعدين لإدارة الأذونات. اضبط نموذجًا محليًا يدعم الأدوات قبل الشاشات الحساسة وابدأ بالوضع الخلفي."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Peekaboo](https://peekaboo.sh) — الموقع الرسمي",
          "[GitHub](https://github.com/openclaw/Peekaboo) — ملف README والترخيص وسجل الإيداعات",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — الإصدارات وتواريخها",
          "[Providers](https://peekaboo.sh/providers.html) — مزوّدو الذكاء الاصطناعي والوضع المحلي",
          "[Permissions](https://peekaboo.sh/permissions.html) — الأذونات ومتطلبات النظام",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — إعداد النماذج المحلية ومتطلباتها",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — قيود أمان الوكيل والأدوات"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Browser Use](/ar/power-local-llm/browser-use-review)",
          "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
          "[localdive](/ar/power-local-llm/localdive-review)",
          "[OpenAdapt](/ar/power-local-llm/openadapt-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Peekaboo 리뷰: AI 에이전트가 Mac 앱 조작",
    seoTitle: "Peekaboo 리뷰: AI 에이전트가 Mac 앱 조작",
    intro: "Peekaboo는 MIT 라이선스의 macOS 도구로 명령줄, 메뉴 막대 앱, MCP 서버를 제공합니다. 화면을 캡처하고 접근성 트리를 읽어 대신 클릭하고 입력합니다. 4.11.1 버전은 2026년 12월 23일에 나왔고 코드는 2026년 12월 25일에 마지막으로 갱신되었습니다.",
    metaDescription: "Peekaboo는 스크립트와 AI 에이전트가 Mac 앱을 보고 조작하게 해 주는 무료 macOS 도구입니다. CLI, 메뉴 막대 앱, MCP 서버로 쓰며 Ollama와 함께 쓸 수 있습니다.",
    twitterDescription: "Peekaboo는 스크립트와 AI 에이전트가 Mac 앱을 보고 조작하게 해 주는 무료 macOS 도구입니다. CLI, 메뉴 막대 앱, MCP 서버로 쓰며 Ollama와 함께 쓸 수 있습니다.",
    audience: "AI 에이전트나 스크립트로 데스크톱 앱을 조작하려는 Mac 사용자와 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Peekaboo 리뷰",
    targetKeywords: [
      "Peekaboo 리뷰",
      "Peekaboo macOS 자동화",
      "Peekaboo Ollama",
      "Peekaboo MCP"
    ],
    current_models_mentioned: [
      "llama3.1"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Peekaboo는 스크립트와 AI 에이전트가 Mac 앱을 보고 조작하게 하며, 앱을 앞으로 꺼내지 않는 경우가 많고, 프로젝트에 따르면 Ollama나 LM Studio의 로컬 모델로도 동작합니다.** **캡처와 클릭은 Mac에서 실행되지만 내장 에이전트에는 모델이 필요하고 새 설정은 호스팅 모델을 고릅니다.**",
    quickAnswerTop: {
      ko: {
        question: "Peekaboo를 로컬 AI만으로 쓸 수 있습니까?",
        answer: "프로젝트에 따르면 가능합니다. 도구 호출을 지원하는 Ollama나 LM Studio 모델을 지정하면 에이전트가 Mac 앱에서 주로 백그라운드로 작업합니다. Ollama는 기기 내 추론만 하려면 클라우드 기능을 끄십시오.",
        bullets: [
          "macOS 15 이상이 필요합니다.",
          "화면 기록과 손쉬운 사용 권한이 필요합니다.",
          "CLI, 메뉴 막대 앱, MCP 서버로 사용합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Peekaboo 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Peekaboo란?",
        anchor: "what-is-peekaboo"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Peekaboo 설정 방법",
        anchor: "setup-guide"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "공식 자료에 나온 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Peekaboo는 화면 요소에 번호를 붙여 스크립트나 에이전트가 클릭하고 입력하게 하는 macOS 자동화 도구입니다."
          },
          {
            type: "plain-terms",
            text: "앱 창을 보고 버튼과 입력란을 찾아 사용자나 에이전트의 요청대로 조작합니다."
          }
        ],
        items: [
          "플랫폼: macOS 15 이상만 지원하며 Windows·Linux판은 별도의 커뮤니티 프로젝트입니다.",
          "라이선스: MIT이며 릴리스는 OpenClaw Foundation 개발자 ID로 서명됩니다.",
          "로컬 모델: Ollama와 LM Studio가 지원 제공자에 포함됩니다.",
          "위험: 데스크톱을 제어할 수 있으므로 허용 범위를 확인하십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Peekaboo를 직접 시험하지 않았습니다. 이 리뷰는 프로젝트 웹사이트, 문서, 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Peekaboo 설치 전 확인",
        content: "**에이전트를 처음 실행하기 전에 모델 설정과 권한을 확인하십시오.**",
        items: [
          "**모델 설정:** [제공자 문서](https://peekaboo.sh/providers.html)에 따르면 새로 생성되는 설정은 GPT-5.6과 Opus 5를 선택합니다. 기기 내에 두려면 Ollama 모델을 지정하십시오.",
          "**보고된 문제:** [열린 이슈](https://github.com/openclaw/Peekaboo/issues/1332)에는 로그인 시 실행 후 메뉴 막대 아이콘이 없는 상태가 될 수 있다고 적혀 있습니다.",
          "**에이전트가 읽는 정보:** 기본적으로 앞 창, 실행 중인 앱, 클립보드 미리보기를 읽습니다([문서](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)). `--no-desktop-context`로 건너뜁니다.",
          "**에이전트의 범위:** [보안 문서](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md)는 화면 조작 제한이 샌드박스가 아니라고 설명합니다. 신뢰한 지시는 창을 통해 터미널이나 스크립트 앱을 조작할 수 있습니다."
        ]
      },
      overview: {
        id: "what-is-peekaboo",
        title: "Peekaboo란?",
        content: [
          "**Peekaboo는 관찰 후 실행 방식으로, 창을 캡처하고 번호가 붙은 요소를 골라 클릭하거나 입력합니다.** 같은 도구를 내장 에이전트와 Codex, Claude Code, Cursor 같은 MCP 클라이언트가 씁니다.",
          "코드는 GitHub의 OpenClaw 조직에서 관리되며 사이트는 작성자를 @steipete로 표기합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**앱은 서명된 DMG로 받고, 명령줄은 Homebrew나 npm으로 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Mac",
            "받는 방법": "[최신 릴리스](https://github.com/openclaw/Peekaboo/releases/latest)의 서명된 DMG, macOS 15 이상"
          },
          {
            "항목": "명령줄",
            "받는 방법": "`brew install openclaw/tap/peekaboo`"
          },
          {
            "항목": "서버 설치",
            "받는 방법": "MCP는 `npx -y @steipete/peekaboo`, Node.js 22 이상"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[peekaboo.sh](https://peekaboo.sh)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료. 클라우드 모델 요금은 별도"
          },
          {
            "항목": "버전",
            "받는 방법": "4.11.1 (2026년 12월 23일)"
          }
        ],
        note: "앱은 명령을 PATH에 추가하지 않으므로 필요하면 CLI를 따로 설치합니다. Homebrew core의 소스 빌드 공식에는 릴리스 서명이 없어 문서는 openclaw tap이나 npm을 권합니다."
      },
      setup: {
        id: "setup-guide",
        title: "Peekaboo 설정 방법",
        content: [
          "**README와 Ollama 안내의 순서를 따릅니다.**"
        ],
        numberedItems: [
          "`brew install openclaw/tap/peekaboo`로 명령줄을 설치하거나 서명된 DMG로 메뉴 막대 앱을 설치합니다.",
          "`peekaboo permissions status`를 실행한 뒤 화면 기록과 손쉬운 사용 권한을 허용합니다.",
          "`peekaboo see --app Finder --json`처럼 한 번 캡처해 봅니다.",
          "로컬 AI는 `ollama serve`를 실행하고 도구 호출을 지원하는 모델을 받습니다.",
          "`peekaboo agent --model ollama/<모델> \"작업 내용\"`으로 에이전트를 시작합니다.",
          "선택: `npx -y @steipete/peekaboo`(Node.js 22 이상)로 MCP 클라이언트를 연결합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 및 시스템 요구 사항",
        content: [
          "**앱과 명령줄에는 macOS 15 이상 Mac이 필요하다고 프로젝트가 밝힙니다.**"
        ],
        items: [
          "**권한:** 화면 기록과 손쉬운 사용. Event Synthesizing은 백그라운드 키 입력용 선택 권한입니다.",
          "**MCP 패키지:** Node.js 22 이상.",
          "**로컬 모델:** 메모리와 저장 공간은 모델에 따라 다르며 고정된 최소값은 없습니다."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**Ollama와 LM Studio가 지원 제공자에 포함되어 호스팅 API 키 없이 에이전트를 실행할 수 있습니다.**"
        ],
        items: [
          "**Ollama:** 모델은 `ollama/<모델>`로 지정하며 기본 주소는 `http://localhost:11434`이고 키는 필요 없습니다.",
          "**LM Studio:** `http://localhost:1234/v1`의 도구 호출 지원 로컬 모델.",
          "**비전:** `peekaboo see --analyze`에는 이미지를 읽는 모델이 필요하며 도구 호출과는 별개입니다.",
          "**기기 내 유지:** [문서](https://peekaboo.sh/providers.html)에 따르면 `OLLAMA_NO_CLOUD=1`을 설정하지 않으면 Ollama 클라우드 태그가 외부로 전달될 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "공식 자료에 나온 기능",
        content: [
          "**아래 기능은 프로젝트 문서의 설명입니다.**"
        ],
        items: [
          "창, 화면, 메뉴 막대를 주석 달린 요소 지도와 함께 캡처.",
          "클릭, 입력, 스크롤, 드래그, 메뉴와 대화상자를 주로 백그라운드에서 조작.",
          "이어서 실행할 수 있는 자연어 에이전트.",
          "stdio MCP 서버, 선택적으로 토큰이 있는 로컬 HTTP.",
          "도구별 허용·차단 목록."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**프로젝트 README와 문서의 예입니다.**"
        ],
        items: [
          "**창 보기:** `peekaboo see --app Calculator --annotate`가 요소에 번호를 붙입니다.",
          "**클릭:** `peekaboo click --on elem_17`이 백그라운드에서 클릭합니다.",
          "**브라우저에 입력:** `peekaboo type \"텍스트\" --app Safari --window-id <id>`.",
          "**작업 맡기기:** `peekaboo agent --model ollama/llama3.1:8b \"Open System Settings\"`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**로컬 Ollama 모델을 쓰면 모델에 보내는 프롬프트와 스크린샷이 Mac에서 처리됩니다.** 클라우드 기능을 끄지 않으면 Ollama 클라우드 태그가 로컬 데몬을 거쳐 외부에서 처리될 수 있다고 문서가 경고합니다.",
          "호스팅 제공자를 쓰면 해당 제공자가 요청을 받습니다. --allow-foreground를 주지 않으면 새 세션은 백그라운드 전용이며 문서에 따르면 에이전트는 셸 도구를 받지 않습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**요소 번호 재사용.** README는 클릭 후 번호가 바뀔 수 있다고 하므로 다시 확인합니다.",
          "**도구 호출을 지원하지 않는 모델.** 에이전트에 필요합니다. `ollama show <모델>`로 확인합니다.",
          "**Ollama 주소에 `/v1` 붙이기.** 안내는 서버 기본 주소만 지정합니다.",
          "**앱만 설치하고 `peekaboo` 명령 기대하기.** 명령줄은 따로 설치합니다.",
          "**다른 호스트에 권한 주기.** Bridge 호스트를 쓰면 `peekaboo permissions status`가 알려주는 호스트에 허용합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "macOS 앱 전체가 아니라 웹 브라우저를 조작합니다."
          },
          {
            "앱": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "채팅에서 코드를 실행해 컴퓨터를 제어합니다."
          },
          {
            "앱": "[localdive](/ko/power-local-llm/localdive-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "화면을 보고 Ollama로 동작하는 크로스 플랫폼 도우미입니다."
          },
          {
            "앱": "[OpenAdapt](/ko/power-local-llm/openadapt-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "작업을 한 번 기록해 검증된 프로그램으로 재생합니다."
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Windows나 Linux에서 됩니까?",
            a: "이 프로젝트는 아닙니다. README는 커뮤니티 재작성판 PeekabooWin과 PeekabooX를 안내합니다."
          },
          {
            q: "API 키가 필요합니까?",
            a: "캡처와 자동화 명령에는 필요 없고 Ollama도 키가 없습니다. 호스팅 제공자는 자체 인증 정보가 필요합니다."
          },
          {
            q: "어떤 로컬 모델이 됩니까?",
            a: "에이전트에는 도구 호출을 지원하는 모델이 필요하며, 이미지 분석에는 비전 모델이 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "권한을 관리할 수 있는 Mac 사용자에게 Peekaboo는 에이전트가 데스크톱 앱을 조작하게 하는 활발한 무료 선택지입니다. 민감한 화면에서 쓰기 전에 도구를 지원하는 로컬 모델을 지정하고 백그라운드 모드로 시작하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Peekaboo](https://peekaboo.sh) — 공식 웹사이트",
          "[GitHub](https://github.com/openclaw/Peekaboo) — README, 라이선스, 커밋 기록",
          "[Releases](https://github.com/openclaw/Peekaboo/releases) — 릴리스, 버전, 날짜",
          "[Providers](https://peekaboo.sh/providers.html) — AI 제공자와 로컬 모드",
          "[Permissions](https://peekaboo.sh/permissions.html) — 권한과 시스템 요구 사항",
          "[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — 로컬 모델 설정과 요구 사양",
          "[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — 에이전트와 도구의 안전 제한"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Browser Use](/ko/power-local-llm/browser-use-review)",
          "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
          "[localdive](/ko/power-local-llm/localdive-review)",
          "[OpenAdapt](/ko/power-local-llm/openadapt-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
