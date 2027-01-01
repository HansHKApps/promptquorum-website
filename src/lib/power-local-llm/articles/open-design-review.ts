// OpenDesign Review
// Slug: open-design-review
// Companion to: bolt-diy-review, dyad-review, presenton-review
// Sources (read 2026-12-25, no hands-on testing): open-design.ai (home, download, pricing, privacy, about), github.com/nexu-io/open-design (README, PRIVACY.md, releases, open issues, apps/daemon/src/connectionTest.ts).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://open-design.ai",
    "nugget": {
      "angle": "free design app that runs on your coding agent or a local Ollama model",
      "fact": "The project lists bring-your-own-key presets for Ollama, LM Studio, vLLM and OpenAI-compatible endpoints, and can drive a coding agent already on your computer.",
      "sourceUrl": "https://github.com/nexu-io/open-design",
      "readDate": "2027-01-01"
    },
    "title": "OpenDesign Review: Free Design Agent App, Works With Ollama",
    "seoTitle": "OpenDesign Review: Free Design App That Works With Ollama",
    "intro": "OpenDesign is a free, Apache-2.0 desktop workspace from [Powerformer, Inc.](https://open-design.ai/about/) in which a coding agent or a model you connect builds prototypes, slides and other design files. The stable version is 0.27.4, released on 9 December 2026.",
    "metaDescription": "OpenDesign is worth a try: a free, open-source design app for Mac and Windows that uses your coding agent or a local model through Ollama.",
    "twitterDescription": "OpenDesign is worth a try: a free, open-source design app for Mac and Windows that uses your coding agent or a local model through Ollama.",
    "audience": "Designers and developers who want to know what OpenDesign needs, what it sends out and how it works with a local model.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign review",
    "targetKeywords": [
      "opendesign review",
      "open design ai agent",
      "opendesign ollama",
      "opendesign telemetry",
      "opendesign linux",
      "local ai design tool"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign is a free, open-source design app that works with the coding agent you already have, or with a local model through Ollama, LM Studio or vLLM.** You write a brief and get prototypes, slides and other design files on macOS or Windows.",
    "quickAnswerTop": {
      "en": {
        "question": "Can OpenDesign work with a local model?",
        "answer": "According to the project, yes: its bring-your-own-key mode has presets for Ollama, LM Studio, vLLM and other OpenAI-compatible endpoints, and no OpenDesign account is required for it.",
        "bullets": [
          "Alternatively it drives a coding agent already installed on your computer.",
          "A hosted model service, OpenDesign Cloud, is the paid third route.",
          "Addresses on your local network are blocked unless you allow the host."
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
        "label": "Before You Install OpenDesign",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenDesign?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "Using a Local Model",
        "anchor": "local-models"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenDesign turns a brief into prototypes, decks, images and motion files inside a desktop app, using an AI agent or model that you choose."
          },
          {
            "type": "plain-terms",
            "text": "You describe a screen or a slide deck, an AI writes it as real files, and you edit the result in the app."
          }
        ],
        "items": [
          "Licence and price: Apache-2.0 code, a free desktop app and optional paid hosted plans.",
          "Installers: macOS (Apple Silicon and Intel) and Windows x64; no ready-made Linux build.",
          "Maintenance: version 0.27.4 dates from 9 December 2026, the repository had commits up to 25 December 2026, and a 1.0 beta appeared as a pre-release that day.",
          "Outputs: prototypes, slides, images and motion graphics; exports include HTML, PDF and PPTX.",
          "Maker: Powerformer, Inc.; no company country is stated on the pages read."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked OpenDesign."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenDesign",
        "content": "**Decide about telemetry first and check which of the three model routes you will use.**",
        "items": [
          "What a quick install does not show: per [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md), product analytics and quality traces are on by default; the first-run banner offers Share or Don’t share.",
          "Known limit: the README says a plain API run without file tools returns one complete block of code instead of writing project files.",
          "Be careful: the [release notes](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) say the Windows installer is not signed, while the macOS builds are signed and notarized.",
          "Alternatives: [bolt.diy](/power-local-llm/bolt-diy-review) and [Dyad](/power-local-llm/dyad-review) for building web apps, [Presenton](/power-local-llm/presenton-review) if you only need slide decks.",
          "What this page adds: the privacy file and the website policy read side by side."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is OpenDesign?",
        "content": [
          "**OpenDesign is a workspace where you write a brief, pick a design system, and an agent produces a working HTML prototype, deck or media file that you can preview and edit.** The site also advertises team sharing with comments.",
          "The README lists adapters for coding agents such as Claude Code, Codex, Cursor and OpenCode, and more than 150 design systems."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**The desktop app is a free download; the source is on GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[DMG for Apple Silicon or Intel](https://open-design.ai/download/), signed and notarized per the release notes"
          },
          {
            "Option": "Windows",
            "How to get it": "Installer .exe for x64 from the same page, not signed"
          },
          {
            "Option": "Linux",
            "How to get it": "No prebuilt app; [run from source](https://github.com/nexu-io/open-design) (Node 24, pnpm) or use Docker Compose"
          },
          {
            "Option": "Price",
            "How to get it": "Free with your own agent or API key; hosted plans from $10 a month after an $8 first month ([pricing](https://open-design.ai/pricing/))"
          },
          {
            "Option": "Website",
            "How to get it": "[open-design.ai](https://open-design.ai)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "Your agent subscription or model provider bills its own usage."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenDesign",
        "content": [
          "**The desktop app needs no Node or repository clone.**"
        ],
        "numberedItems": [
          "Download the app for your Mac chip or Windows from the [download page](https://open-design.ai/download/).",
          "On first launch, choose Share or Don’t share for optional analytics.",
          "Let the app detect a coding agent on your computer, or enter a base URL, API key and model for your own provider.",
          "Pick a design system, write a brief and preview the result.",
          "Export as HTML, PDF, PPTX, ZIP or MP4, depending on the file type."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "content": [
          "**The [download page](https://open-design.ai/download/) lists macOS 11 Big Sur or newer (Apple Silicon and Intel) and Windows 10 or 11 (x64).**"
        ],
        "items": [
          "**Local model:** RAM and GPU needs come from the model you load, not from the app.",
          "**Linux:** no prebuilt app; run from source or with Docker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Using a Local Model",
        "content": [
          "**The [README](https://github.com/nexu-io/open-design) lists presets for Ollama, LM Studio, vLLM and any OpenAI-compatible endpoint in the bring-your-own-key mode.** Choose the preset, enter the base URL and model name, and test with a short brief."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These come from the README and the website.**"
        ],
        "items": [
          "**Three model routes.** A local coding agent, your own API key, or OpenDesign Cloud.",
          "**Editing after generation.** Move and resize elements and change text, colour and spacing without regenerating.",
          "**Design systems and skills.** Built-in libraries, or a system created from a website, repository or Figma file.",
          "**MCP server.** Other agents can read files from your local OpenDesign projects.",
          "**Export.** HTML, PDF, PPTX, ZIP and Markdown for decks; MP4 for motion graphics."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Prototype:** a single-page web or mobile screen you can edit after generation.",
          "**Slides:** a deck with speaker notes, exported to PPTX or PDF.",
          "**From your own agent:** the MCP server lets another agent read files from your local projects."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [website privacy policy](https://open-design.ai/privacy/), dated 2 September 2026, says projects, prompts and your own API keys stay on your device and go straight to the model providers you set up.** It also says OpenDesign does not collect your local design content.",
          "The repository’s [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) describes two telemetry classes. Optional analytics include masked session replay, and with both sharing controls on, truncated and scrubbed prompts, answers and tool input and output; the services named are PostHog and Langfuse. Crash and reliability diagnostics stay active in builds that have a telemetry destination, even when analytics are off."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The two documents describe this differently. Choose Don’t share on first run, or change it under Settings → Privacy, if your briefs are confidential."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Ollama on another machine is blocked.** Private network addresses need OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**Expecting project files from a plain API run.** Without file tools the README says you get one block of code.",
          "**Assuming analytics are off.** They start switched on; choose on first run.",
          "**Windows Smart App Control** can block updates and bundled agent files ([user report](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** failures are reported in an open issue ([user report](https://github.com/nexu-io/open-design/issues/9392))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Designers and developers with a coding agent already installed** who want a visual workspace around it.",
          "**People who run Ollama or LM Studio** and accept that results depend on the model they load.",
          "**Teams on macOS or Windows**; Linux users should expect a source build."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[bolt.diy](/power-local-llm/bolt-diy-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT (WebContainers has separate terms)",
            "Key difference": "Builds web apps from prompts, with cloud or local models"
          },
          {
            "App": "[Dyad](/power-local-llm/dyad-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Freemium / Apache-2.0 with a fair-source part",
            "Key difference": "Desktop app builder that keeps projects as ordinary files"
          },
          {
            "App": "[Presenton](/power-local-llm/presenton-review)",
            "Platforms": "macOS, Windows, Linux, web",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Focused on presentations exported as PPTX or PDF"
          }
        ],
        "note": "Check each project’s current terms before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenDesign free for commercial work?",
            "a": "The code is under Apache-2.0 and the free plan covers local agents and your own key. The website terms govern the hosted services, and your model provider has its own terms."
          },
          {
            "q": "Do I need an account?",
            "a": "Not for the local agent or your own API key. OpenDesign Cloud needs an account."
          },
          {
            "q": "Can it reach Ollama on another computer in my network?",
            "a": "By default the app blocks private network addresses; the README describes an OD_ALLOWED_INTERNAL_HOSTS setting to permit a named host."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenDesign is an actively developed, free way to put a design interface around an agent or a local model on Mac or Windows. Read the telemetry choice before the first brief, expect no ready-made Linux app, and try your own model on a small brief first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenDesign website](https://open-design.ai) — product, download and pricing pages, read 25 December 2026.",
          "[Privacy policy](https://open-design.ai/privacy/) — dated 2 September 2026.",
          "[README](https://github.com/nexu-io/open-design) and [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — model routes, limits and telemetry.",
          "[Release 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — assets and signing status, 9 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[bolt.diy Review](/power-local-llm/bolt-diy-review) — an open-source prompt-to-app builder.",
          "[Dyad Review](/power-local-llm/dyad-review) — a desktop app builder for local or cloud models.",
          "[Presenton Review](/power-local-llm/presenton-review) — a presentation generator you can self-host.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenDesign Review: Free Design Agent App, Works With Ollama",
      "description": "OpenDesign is worth a try: a free, open-source design app for Mac and Windows that uses your coding agent or a local model through Ollama.",
      "url": "https://www.promptquorum.com/power-local-llm/open-design-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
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
          "name": "OpenDesign",
          "applicationCategory": "DesignApplication",
          "operatingSystem": "macOS, Windows, Linux (from source)",
          "softwareVersion": "0.27.4",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "url": "https://open-design.ai"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/open-design-review"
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
          "name": "OpenDesign Review: Free Design Agent App, Works With Ollama",
          "item": "https://www.promptquorum.com/power-local-llm/open-design-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign Review: Gratis-Design-Agent, läuft mit Ollama",
    "seoTitle": "OpenDesign Review: Gratis-Design-App mit Ollama",
    "intro": "OpenDesign ist ein kostenloser Desktop-Arbeitsplatz unter Apache-2.0 von [Powerformer, Inc.](https://open-design.ai/about/), in dem ein Coding-Agent oder ein von Ihnen verbundenes Modell Prototypen, Folien und andere Designdateien erstellt. Die stabile Version ist 0.27.4 vom 9. Dezember 2026.",
    "metaDescription": "OpenDesign lohnt einen Versuch: kostenlose Open-Source-Design-App für Mac und Windows mit Ihrem Coding-Agenten oder lokalem Modell per Ollama.",
    "twitterDescription": "OpenDesign lohnt einen Versuch: kostenlose Open-Source-Design-App für Mac und Windows mit Ihrem Coding-Agenten oder lokalem Modell per Ollama.",
    "audience": "Designer und Entwickler, die wissen möchten, was OpenDesign braucht, was es sendet und wie es mit einem lokalen Modell arbeitet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign test",
    "targetKeywords": [
      "opendesign test",
      "opendesign ki agent",
      "opendesign ollama",
      "opendesign telemetrie",
      "opendesign linux",
      "lokale ki design tool"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign ist eine kostenlose Open-Source-Design-App, die mit Ihrem vorhandenen Coding-Agenten arbeitet oder mit einem lokalen Modell über Ollama, LM Studio oder vLLM.** Sie schreiben ein Briefing und erhalten Prototypen, Folien und andere Designdateien unter macOS oder Windows.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann OpenDesign mit einem lokalen Modell arbeiten?",
        "answer": "Laut Projekt ja: Der Modus mit eigenem API-Schlüssel hat Voreinstellungen für Ollama, LM Studio, vLLM und andere OpenAI-kompatible Endpunkte und braucht kein OpenDesign-Konto.",
        "bullets": [
          "Alternativ steuert die App einen bereits installierten Coding-Agenten.",
          "Der gehostete Modelldienst OpenDesign Cloud ist der dritte, kostenpflichtige Weg.",
          "Adressen im lokalen Netzwerk sind gesperrt, solange Sie den Host nicht freigeben."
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
        "label": "Bevor Sie OpenDesign installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenDesign?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "OpenDesign einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Mit einem lokalen Modell arbeiten",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenDesign macht aus einem Briefing Prototypen, Präsentationen, Bilder und Animationen in einer Desktop-App, mit einem KI-Agenten oder Modell Ihrer Wahl."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben eine Ansicht oder einen Foliensatz, eine KI legt ihn als echte Dateien an, und Sie bearbeiten das Ergebnis in der App."
          }
        ],
        "items": [
          "Lizenz und Preis: Code unter Apache-2.0, kostenlose Desktop-App und optionale bezahlte Cloud-Tarife.",
          "Installer: macOS (Apple Silicon und Intel) und Windows x64; keine fertige Linux-Version.",
          "Pflege: Version 0.27.4 stammt vom 9. Dezember 2026, im Repository gab es Commits bis zum 25. Dezember 2026, und an diesem Tag erschien eine 1.0-Beta als Vorabversion.",
          "Ausgaben: Prototypen, Folien, Bilder und Motion-Grafiken; Export unter anderem als HTML, PDF und PPTX.",
          "Hersteller: Powerformer, Inc.; auf den gelesenen Seiten steht kein Firmensitz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stand der offiziellen Website und des Repositorys am 25. Dezember 2026. PromptQuorum hat OpenDesign weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenDesign installieren",
        "content": "**Entscheiden Sie zuerst über die Telemetrie und klären Sie, welchen der drei Modellwege Sie nutzen.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) sind Produktanalysen und Qualitäts-Traces standardmäßig an; beim ersten Start bietet ein Hinweis „Share“ oder „Don’t share“ an.",
          "Bekannte Grenze: Laut README liefert ein reiner API-Lauf ohne Dateiwerkzeuge einen einzigen Codeblock, statt Projektdateien zu schreiben.",
          "Vorsicht: Laut den [Release Notes](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) ist der Windows-Installer nicht signiert, während die macOS-Versionen signiert und notarisiert sind.",
          "Alternativen: [bolt.diy](/de/power-local-llm/bolt-diy-review) und [Dyad](/de/power-local-llm/dyad-review) für Web-Apps, [Presenton](/de/power-local-llm/presenton-review), wenn Sie nur Präsentationen brauchen.",
          "Was diese Seite ergänzt: Datenschutzdatei und Website-Erklärung im direkten Vergleich."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist OpenDesign?",
        "content": [
          "**OpenDesign ist ein Arbeitsplatz, in dem Sie ein Briefing schreiben, ein Designsystem wählen und ein Agent einen lauffähigen HTML-Prototyp, Foliensatz oder eine Mediendatei erzeugt, die Sie ansehen und bearbeiten können.** Die Website bewirbt außerdem Teamfreigaben mit Kommentaren.",
          "Das README nennt Adapter für Coding-Agenten wie Claude Code, Codex, Cursor und OpenCode sowie mehr als 150 Designsysteme."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Die Desktop-App ist kostenlos; der Quellcode liegt auf GitHub.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Bezug": "[DMG für Apple Silicon oder Intel](https://open-design.ai/download/), laut Release Notes signiert und notarisiert"
          },
          {
            "Option": "Windows",
            "Bezug": ".exe-Installer für x64 auf derselben Seite, nicht signiert"
          },
          {
            "Option": "Linux",
            "Bezug": "Keine fertige App; [aus dem Quellcode starten](https://github.com/nexu-io/open-design) (Node 24, pnpm) oder Docker Compose nutzen"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos mit eigenem Agenten oder API-Schlüssel; Cloud-Tarife ab 10 $ pro Monat nach 8 $ im ersten Monat ([Preise](https://open-design.ai/pricing/))"
          },
          {
            "Option": "Website",
            "Bezug": "[open-design.ai](https://open-design.ai)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "Ihr Agenten-Abo oder Modellanbieter rechnet seine Nutzung selbst ab. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "OpenDesign einrichten",
        "content": [
          "**Die Desktop-App braucht weder Node noch ein geklontes Repository.**"
        ],
        "numberedItems": [
          "App für Ihren Mac-Chip oder Windows von der [Download-Seite](https://open-design.ai/download/) laden.",
          "Beim ersten Start für optionale Analysen „Share“ oder „Don’t share“ wählen.",
          "Die App einen Coding-Agenten auf Ihrem Rechner erkennen lassen oder Basis-URL, API-Schlüssel und Modell Ihres Anbieters eintragen.",
          "Designsystem wählen, Briefing schreiben, Vorschau prüfen.",
          "Je nach Dateityp als HTML, PDF, PPTX, ZIP oder MP4 exportieren."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardwareanforderungen",
        "content": [
          "**Die [Download-Seite](https://open-design.ai/download/) nennt macOS 11 Big Sur oder neuer (Apple Silicon und Intel) sowie Windows 10 oder 11 (x64).**"
        ],
        "items": [
          "**Lokales Modell:** RAM- und GPU-Bedarf bestimmt das geladene Modell, nicht die App.",
          "**Linux:** keine fertige App; aus dem Quellcode oder mit Docker betreiben."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Mit einem lokalen Modell arbeiten",
        "content": [
          "**Laut [README](https://github.com/nexu-io/open-design) gibt es im Modus mit eigenem Schlüssel Voreinstellungen für Ollama, LM Studio, vLLM und jeden OpenAI-kompatiblen Endpunkt.** Voreinstellung wählen, Basis-URL und Modellname eintragen und mit kurzem Briefing prüfen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Angaben stammen aus README und Website.**"
        ],
        "items": [
          "**Drei Modellwege.** Ein lokaler Coding-Agent, Ihr eigener API-Schlüssel oder OpenDesign Cloud.",
          "**Bearbeiten nach der Erzeugung.** Elemente verschieben und skalieren, Text, Farbe und Abstände ändern, ohne neu zu generieren.",
          "**Designsysteme und Skills.** Mitgelieferte Bibliotheken oder ein System aus Website, Repository oder Figma-Datei.",
          "**MCP-Server.** Andere Agenten können Dateien aus Ihren lokalen OpenDesign-Projekten lesen.",
          "**Export.** HTML, PDF, PPTX, ZIP und Markdown für Folien; MP4 für Motion-Grafiken."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Prototyp:** eine einseitige Web- oder Mobilansicht, nach dem Erzeugen bearbeitbar.",
          "**Folien:** ein Deck mit Sprechernotizen, als PPTX oder PDF exportiert.",
          "**Aus dem eigenen Agenten:** Der MCP-Server lässt andere Agenten Dateien lokaler Projekte lesen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung der Website](https://open-design.ai/privacy/) vom 2. September 2026 bleiben Projekte, Prompts und eigene API-Schlüssel auf Ihrem Gerät und gehen direkt an die von Ihnen eingerichteten Modellanbieter.** Außerdem sammle OpenDesign Ihre lokalen Designinhalte nicht.",
          "Die [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) im Repository beschreibt zwei Telemetrie-Klassen. Zu den optionalen Analysen gehören maskierte Sitzungsaufzeichnungen und, wenn beide Freigaben aktiv sind, gekürzte und bereinigte Prompts, Antworten sowie Werkzeug-Ein- und -Ausgaben; genannt werden PostHog und Langfuse. Absturz- und Zuverlässigkeitsdiagnosen bleiben in Builds mit Telemetrieziel aktiv, auch wenn die Analysen aus sind."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die beiden Dokumente stellen das unterschiedlich dar. Bei vertraulichen Briefings wählen Sie beim ersten Start „Don’t share“ oder ändern Sie es unter Settings → Privacy."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama auf einem anderen Rechner wird blockiert.** Private Netzadressen brauchen OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**Projektdateien von einem reinen API-Lauf erwarten.** Ohne Dateiwerkzeuge liefert er laut README nur einen Codeblock.",
          "**Analysen für ausgeschaltet halten.** Sie sind anfangs an; wählen Sie beim ersten Start.",
          "**Windows Smart App Control** kann Updates und mitgelieferte Agenten blockieren ([Nutzerbericht](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** macht laut offenem Issue Probleme ([Nutzerbericht](https://github.com/nexu-io/open-design/issues/9392))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Designer und Entwickler mit bereits installiertem Coding-Agenten**, die eine visuelle Oberfläche darum möchten.",
          "**Wer Ollama oder LM Studio betreibt** und akzeptiert, dass die Ergebnisse vom geladenen Modell abhängen.",
          "**Teams unter macOS oder Windows**; unter Linux ist mit einem Build aus dem Quellcode zu rechnen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[bolt.diy](/de/power-local-llm/bolt-diy-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT (WebContainers mit eigenen Bedingungen)",
            "Wichtigster Unterschied": "Erzeugt Web-Apps aus Prompts, mit Cloud- oder lokalen Modellen"
          },
          {
            "App": "[Dyad](/de/power-local-llm/dyad-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0 mit Fair-Source-Teil",
            "Wichtigster Unterschied": "Desktop-App-Builder, der Projekte als normale Dateien ablegt"
          },
          {
            "App": "[Presenton](/de/power-local-llm/presenton-review)",
            "Plattformen": "macOS, Windows, Linux, Web",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Auf Präsentationen mit PPTX- oder PDF-Export spezialisiert"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die aktuellen Bedingungen jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Darf ich OpenDesign kommerziell kostenlos nutzen?",
            "a": "Der Code steht unter Apache-2.0, und der kostenlose Tarif umfasst lokale Agenten und eigene Schlüssel. Für die gehosteten Dienste gelten die Website-Bedingungen, für Ihren Modellanbieter dessen eigene."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Für den lokalen Agenten oder den eigenen API-Schlüssel nicht. OpenDesign Cloud verlangt ein Konto."
          },
          {
            "q": "Erreicht die App Ollama auf einem anderen Rechner im Netzwerk?",
            "a": "Private Netzwerkadressen sind standardmäßig gesperrt; das README beschreibt die Einstellung OD_ALLOWED_INTERNAL_HOSTS, um einen benannten Host zu erlauben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenDesign ist ein aktiv entwickelter, kostenloser Weg, auf Mac oder Windows eine Designoberfläche um einen Agenten oder ein lokales Modell zu legen. Treffen Sie die Telemetrie-Entscheidung vor dem ersten Briefing, rechnen Sie nicht mit einer fertigen Linux-App und erproben Sie Ihr Modell an einem kleinen Auftrag."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenDesign-Website](https://open-design.ai) — Produkt-, Download- und Preisseite, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://open-design.ai/privacy/) — vom 2. September 2026.",
          "[README](https://github.com/nexu-io/open-design) und [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — Modellwege, Grenzen und Telemetrie.",
          "[Release 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — Dateien und Signaturstatus, 9. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[bolt.diy im Check](/de/power-local-llm/bolt-diy-review) — ein quelloffener Prompt-zu-App-Builder.",
          "[Dyad im Check](/de/power-local-llm/dyad-review) — ein Desktop-App-Builder für lokale oder Cloud-Modelle.",
          "[Presenton im Check](/de/power-local-llm/presenton-review) — ein selbst hostbarer Präsentationsgenerator.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign Review : agent de design gratuit avec Ollama",
    "seoTitle": "OpenDesign Review : design gratuit avec Ollama",
    "intro": "OpenDesign est un espace de travail de bureau gratuit, sous Apache-2.0, édité par [Powerformer, Inc.](https://open-design.ai/about/), dans lequel un agent de code ou un modèle que vous connectez produit prototypes, diapositives et autres fichiers de design. La version stable est la 0.27.4, publiée le 9 décembre 2026.",
    "metaDescription": "OpenDesign vaut l’essai : application de design open source et gratuite pour Mac et Windows, avec votre agent de code ou un modèle local Ollama.",
    "twitterDescription": "OpenDesign vaut l’essai : application de design open source et gratuite pour Mac et Windows, avec votre agent de code ou un modèle local Ollama.",
    "audience": "Designers et développeurs qui veulent savoir ce qu’exige OpenDesign, ce qu’il envoie et comment il fonctionne avec un modèle local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis opendesign",
    "targetKeywords": [
      "avis opendesign",
      "opendesign agent ia",
      "opendesign ollama",
      "opendesign télémétrie",
      "opendesign linux",
      "outil de design ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign est une application de design libre et gratuite qui fonctionne avec l’agent de code que vous avez déjà, ou avec un modèle local via Ollama, LM Studio ou vLLM.** Vous rédigez une consigne et obtenez prototypes, diapositives et autres fichiers sous macOS ou Windows.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenDesign fonctionne-t-il avec un modèle local ?",
        "answer": "Oui selon le projet : le mode avec votre propre clé propose des préréglages pour Ollama, LM Studio, vLLM et d’autres points d’accès compatibles OpenAI, sans compte OpenDesign.",
        "bullets": [
          "Il peut aussi piloter un agent de code déjà installé sur votre machine.",
          "Le service de modèles hébergé OpenDesign Cloud est la troisième voie, payante.",
          "Les adresses de votre réseau local sont bloquées tant que vous n’autorisez pas l’hôte."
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
        "label": "Avant d’installer OpenDesign",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenDesign ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware"
      },
      {
        "label": "Utiliser un modèle local",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenDesign transforme une consigne en prototypes, présentations, images et animations dans une application de bureau, avec l’agent ou le modèle de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez un écran ou un jeu de diapositives, une IA l’écrit sous forme de vrais fichiers et vous retouchez le résultat dans l’application."
          }
        ],
        "items": [
          "Licence et prix : code sous Apache-2.0, application de bureau gratuite et offres hébergées payantes en option.",
          "Installateurs : macOS (Apple Silicon et Intel) et Windows x64 ; aucune version Linux prête à l’emploi.",
          "Maintenance : la 0.27.4 date du 9 décembre 2026, le dépôt comptait des commits jusqu’au 25 décembre 2026 et une bêta 1.0 est parue ce jour-là en préversion.",
          "Sorties : prototypes, diapositives, images et animations ; export notamment en HTML, PDF et PPTX.",
          "Éditeur : Powerformer, Inc. ; les pages lues n’indiquent aucun pays."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site officiel et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré OpenDesign."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenDesign",
        "content": "**Réglez d’abord la télémétrie et choisissez laquelle des trois voies vers un modèle vous utiliserez.**",
        "items": [
          "Ce qu’une installation rapide ne montre pas : selon [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md), les analyses d’usage et les traces de qualité sont activées par défaut ; au premier lancement, un bandeau propose « Share » ou « Don’t share ».",
          "Limite connue : selon le README, une exécution par API sans outils de fichiers renvoie un seul bloc de code au lieu d’écrire les fichiers du projet.",
          "Prudence : d’après les [notes de version](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4), l’installateur Windows n’est pas signé, alors que les versions macOS sont signées et notariées.",
          "Alternatives : [bolt.diy](/fr/power-local-llm/bolt-diy-review) et [Dyad](/fr/power-local-llm/dyad-review) pour créer des applications web, [Presenton](/fr/power-local-llm/presenton-review) si vous ne voulez que des diapositives.",
          "Ce que cette page apporte : le fichier de confidentialité et la politique du site lus côte à côte."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que OpenDesign ?",
        "content": [
          "**OpenDesign est un espace où vous rédigez une consigne, choisissez un design system, puis un agent produit un prototype HTML fonctionnel, une présentation ou un média que vous prévisualisez et modifiez.** Le site met aussi en avant le partage en équipe avec commentaires.",
          "Le README cite des adaptateurs pour des agents tels que Claude Code, Codex, Cursor et OpenCode, ainsi que plus de 150 design systems."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Où l’obtenir",
        "content": [
          "**L’application de bureau est gratuite ; le code source est sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[DMG pour Apple Silicon ou Intel](https://open-design.ai/download/), signé et notarié selon les notes de version"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur .exe x64 sur la même page, non signé"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "Pas d’application prête ; [exécution depuis les sources](https://github.com/nexu-io/open-design) (Node 24, pnpm) ou Docker Compose"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit avec votre agent ou votre clé ; offres hébergées à partir de 10 $ par mois après 8 $ le premier mois ([tarifs](https://open-design.ai/pricing/))"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[open-design.ai](https://open-design.ai)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "Votre abonnement d’agent ou votre fournisseur de modèle facture son propre usage. Prix en dollars US ; les prix en France peuvent varier."
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenDesign",
        "content": [
          "**L’application de bureau ne demande ni Node ni clonage de dépôt.**"
        ],
        "numberedItems": [
          "Téléchargez l’application pour votre puce Mac ou Windows sur la [page de téléchargement](https://open-design.ai/download/).",
          "Au premier lancement, choisissez « Share » ou « Don’t share » pour les analyses optionnelles.",
          "Laissez l’application détecter un agent de code, ou saisissez URL de base, clé d’API et modèle de votre fournisseur.",
          "Choisissez un système de design, rédigez la consigne et prévisualisez.",
          "Exportez en HTML, PDF, PPTX, ZIP ou MP4 selon le type de fichier."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle",
        "content": [
          "**La [page de téléchargement](https://open-design.ai/download/) indique macOS 11 Big Sur ou plus récent (Apple Silicon et Intel) et Windows 10 ou 11 (x64).**"
        ],
        "items": [
          "**Modèle local :** la RAM et le GPU nécessaires dépendent du modèle chargé, pas de l’application.",
          "**Linux :** pas d’application prête ; lancez depuis les sources ou avec Docker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Utiliser un modèle local",
        "content": [
          "**Le [README](https://github.com/nexu-io/open-design) cite, dans le mode avec votre clé, des préréglages pour Ollama, LM Studio, vLLM et tout point d’accès compatible OpenAI.** Choisissez le préréglage, saisissez l’URL de base et le modèle, puis testez avec une courte consigne."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces éléments viennent du README et du site.**"
        ],
        "items": [
          "**Trois voies vers un modèle.** Un agent de code local, votre propre clé d’API ou OpenDesign Cloud.",
          "**Retouche après génération.** Déplacer et redimensionner les éléments, modifier texte, couleurs et espacements sans régénérer.",
          "**Design systems et skills.** Bibliothèques intégrées, ou système créé à partir d’un site, d’un dépôt ou d’un fichier Figma.",
          "**Serveur MCP.** D’autres agents peuvent lire les fichiers de vos projets OpenDesign locaux.",
          "**Export.** HTML, PDF, PPTX, ZIP et Markdown pour les diapositives ; MP4 pour les animations."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Prototype :** un écran web ou mobile d’une page, modifiable après génération.",
          "**Diapositives :** un jeu avec notes d’orateur, exporté en PPTX ou PDF.",
          "**Depuis votre agent :** le serveur MCP permet à un autre agent de lire vos projets locaux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [politique de confidentialité du site](https://open-design.ai/privacy/), datée du 2 septembre 2026, indique que les projets, les prompts et vos clés d’API restent sur votre appareil et partent directement vers les fournisseurs que vous configurez.** Elle précise aussi qu’OpenDesign ne collecte pas vos contenus de design locaux.",
          "Le fichier [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) du dépôt décrit deux catégories de télémétrie. Les analyses facultatives comprennent une relecture de session masquée et, si les deux partages sont actifs, des prompts, réponses et entrées ou sorties d’outils tronqués et nettoyés ; PostHog et Langfuse sont cités. Les diagnostics de plantage et de fiabilité restent actifs dans les versions dotées d’une destination de télémétrie, même analyses coupées."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les deux documents ne présentent pas les choses de la même façon. Si vos consignes sont confidentielles, choisissez « Don’t share » au premier lancement ou modifiez le réglage dans Settings → Privacy."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ollama sur une autre machine est bloqué.** Les adresses privées exigent OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**Attendre des fichiers de projet d’un simple appel API.** Sans outils de fichiers, le README annonce un seul bloc de code.",
          "**Croire les analyses désactivées.** Elles sont actives au départ ; choisissez au premier lancement.",
          "**Smart App Control de Windows** peut bloquer mises à jour et agents intégrés ([signalement](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** pose des problèmes selon un ticket ouvert ([signalement](https://github.com/nexu-io/open-design/issues/9392))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Designers et développeurs ayant déjà un agent de code** et souhaitant une interface visuelle autour.",
          "**Utilisateurs d’Ollama ou de LM Studio** qui acceptent que le résultat dépende du modèle chargé.",
          "**Équipes sous macOS ou Windows** ; sous Linux, prévoyez une compilation depuis les sources."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[bolt.diy](/fr/power-local-llm/bolt-diy-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT (WebContainers sous conditions distinctes)",
            "Différence principale": "Crée des applications web à partir de prompts, modèles cloud ou locaux"
          },
          {
            "Application": "[Dyad](/fr/power-local-llm/dyad-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Freemium / Apache-2.0 avec une partie fair-source",
            "Différence principale": "Constructeur d’applications de bureau qui garde les projets en fichiers ordinaires"
          },
          {
            "Application": "[Presenton](/fr/power-local-llm/presenton-review)",
            "Plateformes": "macOS, Windows, Linux, web",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence principale": "Centré sur les présentations exportées en PPTX ou PDF"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenDesign est-il gratuit pour un usage commercial ?",
            "a": "Le code est sous Apache-2.0 et l’offre gratuite couvre les agents locaux et votre propre clé. Les conditions du site régissent les services hébergés, et votre fournisseur de modèle a les siennes."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "Pas pour l’agent local ni pour votre propre clé. OpenDesign Cloud exige un compte."
          },
          {
            "q": "L’application atteint-elle Ollama sur un autre ordinateur du réseau ?",
            "a": "Les adresses de réseau privé sont bloquées par défaut ; le README décrit le réglage OD_ALLOWED_INTERNAL_HOSTS pour autoriser un hôte précis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenDesign est une solution gratuite et activement développée pour placer une interface de design autour d’un agent ou d’un modèle local sur Mac ou Windows. Tranchez la question de la télémétrie avant la première consigne, ne comptez pas sur une application Linux prête et essayez votre modèle sur une petite consigne."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’OpenDesign](https://open-design.ai) — pages produit, téléchargement et tarifs, lues le 25 décembre 2026.",
          "[Politique de confidentialité](https://open-design.ai/privacy/) — datée du 2 septembre 2026.",
          "[README](https://github.com/nexu-io/open-design) et [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — voies vers un modèle, limites et télémétrie.",
          "[Version 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — fichiers et état de signature, 9 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis bolt.diy](/fr/power-local-llm/bolt-diy-review) — un créateur d’applications open source à partir de prompts.",
          "[Avis Dyad](/fr/power-local-llm/dyad-review) — un créateur d’applications de bureau pour modèles locaux ou cloud.",
          "[Avis Presenton](/fr/power-local-llm/presenton-review) — un générateur de présentations auto-hébergeable.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign Review: agente de diseño gratis con Ollama",
    "seoTitle": "OpenDesign Review: diseño gratis con Ollama",
    "intro": "OpenDesign es un espacio de trabajo de escritorio gratuito, con licencia Apache-2.0, de [Powerformer, Inc.](https://open-design.ai/about/), en el que un agente de código o un modelo que conectes crea prototipos, diapositivas y otros archivos de diseño. La versión estable es la 0.27.4, publicada el 9 de diciembre de 2026.",
    "metaDescription": "OpenDesign merece una prueba: app de diseño gratis y de código abierto para Mac y Windows que usa tu agente de código o un modelo local Ollama.",
    "twitterDescription": "OpenDesign merece una prueba: app de diseño gratis y de código abierto para Mac y Windows que usa tu agente de código o un modelo local Ollama.",
    "audience": "Diseñadores y desarrolladores que quieren saber qué necesita OpenDesign, qué envía y cómo funciona con un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña opendesign",
    "targetKeywords": [
      "reseña opendesign",
      "opendesign agente ia",
      "opendesign ollama",
      "opendesign telemetría",
      "opendesign linux",
      "herramienta de diseño ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign es una app de diseño gratuita y de código abierto que funciona con el agente de código que ya tienes, o con un modelo local mediante Ollama, LM Studio o vLLM.** Escribes un encargo y obtienes prototipos, diapositivas y otros archivos en macOS o Windows.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona OpenDesign con un modelo local?",
        "answer": "Según el proyecto, sí: el modo con tu propia clave trae ajustes para Ollama, LM Studio, vLLM y otros puntos de acceso compatibles con OpenAI, sin necesidad de cuenta de OpenDesign.",
        "bullets": [
          "También puede manejar un agente de código ya instalado en tu equipo.",
          "El servicio de modelos alojado, OpenDesign Cloud, es la tercera vía y es de pago.",
          "Las direcciones de tu red local están bloqueadas si no autorizas el host."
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
        "label": "Antes de instalar OpenDesign",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenDesign?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Usar un modelo local",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenDesign convierte una petición en prototipos, presentaciones, imágenes y animaciones dentro de una app de escritorio, con el agente o modelo que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Describes una pantalla o unas diapositivas, una IA las escribe como archivos reales y tú retocas el resultado en la app."
          }
        ],
        "items": [
          "Licencia y precio: código Apache-2.0, app de escritorio gratuita y planes alojados de pago opcionales.",
          "Instaladores: macOS (Apple Silicon e Intel) y Windows x64; no hay versión de Linux lista para usar.",
          "Mantenimiento: la 0.27.4 es del 9 de diciembre de 2026, el repositorio tenía commits hasta el 25 de diciembre de 2026 y ese día apareció una beta 1.0 como versión preliminar.",
          "Resultados: prototipos, diapositivas, imágenes y gráficos animados; exporta a HTML, PDF y PPTX, entre otros.",
          "Fabricante: Powerformer, Inc.; las páginas leídas no indican país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio oficial y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido OpenDesign."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenDesign",
        "content": "**Decide primero sobre la telemetría y comprueba cuál de las tres vías hacia un modelo vas a usar.**",
        "items": [
          "Lo que no muestra una instalación rápida: según [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md), la analítica de producto y las trazas de calidad vienen activadas; en el primer arranque un aviso ofrece «Share» o «Don’t share».",
          "Límite conocido: el README indica que una ejecución por API sin herramientas de archivos devuelve un único bloque de código en lugar de escribir los archivos del proyecto.",
          "Precaución: según las [notas de la versión](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4), el instalador de Windows no está firmado, mientras que las versiones de macOS están firmadas y notarizadas.",
          "Alternativas: [bolt.diy](/es/power-local-llm/bolt-diy-review) y [Dyad](/es/power-local-llm/dyad-review) para crear apps web, [Presenton](/es/power-local-llm/presenton-review) si solo necesitas diapositivas.",
          "Lo que aporta esta página: el archivo de privacidad y la política del sitio leídos en paralelo."
        ],
        "note": "Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es OpenDesign?",
        "content": [
          "**OpenDesign es un espacio donde escribes una petición, eliges un sistema de diseño y un agente produce un prototipo HTML que funciona, una presentación o un archivo multimedia que puedes previsualizar y editar.** El sitio también anuncia compartición en equipo con comentarios.",
          "El README enumera adaptadores para agentes como Claude Code, Codex, Cursor y OpenCode, y más de 150 sistemas de diseño."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo obtenerlo",
        "content": [
          "**La app de escritorio es gratuita; el código está en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[DMG para Apple Silicon o Intel](https://open-design.ai/download/), firmado y notarizado según las notas"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Instalador .exe x64 en la misma página, sin firmar"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "Sin app precompilada; [ejecútalo desde el código](https://github.com/nexu-io/open-design) (Node 24, pnpm) o con Docker Compose"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis con tu agente o tu clave; planes alojados desde 10 $ al mes tras 8 $ el primer mes ([precios](https://open-design.ai/pricing/))"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[open-design.ai](https://open-design.ai)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "Tu suscripción de agente o tu proveedor de modelos cobra su propio uso. Los precios en tu país pueden variar según impuestos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar OpenDesign",
        "content": [
          "**La app de escritorio no necesita Node ni clonar el repositorio.**"
        ],
        "numberedItems": [
          "Descarga la app para tu chip Mac o Windows desde la [página de descarga](https://open-design.ai/download/).",
          "En el primer arranque, elige «Share» o «Don’t share» para la analítica opcional.",
          "Deja que la app detecte un agente de código o introduce URL base, clave de API y modelo de tu proveedor.",
          "Elige un sistema de diseño, escribe el encargo y revisa la vista previa.",
          "Exporta como HTML, PDF, PPTX, ZIP o MP4 según el tipo de archivo."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**La [página de descarga](https://open-design.ai/download/) indica macOS 11 Big Sur o posterior (Apple Silicon e Intel) y Windows 10 u 11 (x64).**"
        ],
        "items": [
          "**Modelo local:** la RAM y la GPU las exige el modelo que cargues, no la app.",
          "**Linux:** no hay app precompilada; ejecútala desde el código o con Docker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Usar un modelo local",
        "content": [
          "**El [README](https://github.com/nexu-io/open-design) cita, en el modo con tu propia clave, ajustes para Ollama, LM Studio, vLLM y cualquier endpoint compatible con OpenAI.** Elige el ajuste, introduce URL base y modelo y prueba con un encargo corto."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Proceden del README y del sitio.**"
        ],
        "items": [
          "**Tres vías hacia un modelo.** Un agente de código local, tu propia clave de API u OpenDesign Cloud.",
          "**Edición tras generar.** Mover y redimensionar elementos y cambiar texto, color y espaciado sin regenerar.",
          "**Sistemas de diseño y skills.** Bibliotecas incluidas, o un sistema creado desde un sitio web, un repositorio o un archivo de Figma.",
          "**Servidor MCP.** Otros agentes pueden leer archivos de tus proyectos locales de OpenDesign.",
          "**Exportación.** HTML, PDF, PPTX, ZIP y Markdown para diapositivas; MP4 para animaciones."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Prototipo:** una pantalla web o móvil de una página, editable tras generarla.",
          "**Diapositivas:** una presentación con notas del orador, exportada a PPTX o PDF.",
          "**Desde tu agente:** el servidor MCP deja que otro agente lea tus proyectos locales."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [política de privacidad del sitio](https://open-design.ai/privacy/), fechada el 2 de septiembre de 2026, dice que proyectos, prompts y tus claves de API permanecen en tu dispositivo y van directamente a los proveedores que configures.** También afirma que OpenDesign no recoge tu contenido de diseño local.",
          "El [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) del repositorio describe dos clases de telemetría. La analítica opcional incluye reproducción de sesión enmascarada y, con los dos permisos activos, prompts, respuestas y entradas y salidas de herramientas recortados y depurados; se citan PostHog y Langfuse. Los diagnósticos de fallos y fiabilidad siguen activos en las compilaciones con destino de telemetría, aunque la analítica esté apagada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Los dos documentos lo presentan de forma distinta. Si tus encargos son confidenciales, elige «Don’t share» al arrancar o cámbialo en Settings → Privacy."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Ollama en otro equipo queda bloqueado.** Las direcciones privadas necesitan OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**Esperar archivos de proyecto de una simple llamada API.** Sin herramientas de archivos, el README dice que recibes un solo bloque de código.",
          "**Dar por apagada la analítica.** Viene activada; elige en el primer arranque.",
          "**Smart App Control de Windows** puede bloquear actualizaciones y agentes incluidos ([informe](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** da fallos según una incidencia abierta ([informe](https://github.com/nexu-io/open-design/issues/9392))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Diseñadores y desarrolladores que ya tienen un agente de código** y quieren una interfaz visual alrededor.",
          "**Quienes usan Ollama o LM Studio** y aceptan que el resultado dependa del modelo cargado.",
          "**Equipos en macOS o Windows**; en Linux hay que contar con compilar desde el código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[bolt.diy](/es/power-local-llm/bolt-diy-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT (WebContainers con condiciones aparte)",
            "Diferencia principal": "Crea apps web a partir de prompts, con modelos en la nube o locales"
          },
          {
            "Aplicación": "[Dyad](/es/power-local-llm/dyad-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Freemium / Apache-2.0 con una parte fair-source",
            "Diferencia principal": "Creador de apps de escritorio que guarda los proyectos como archivos normales"
          },
          {
            "Aplicación": "[Presenton](/es/power-local-llm/presenton-review)",
            "Plataformas": "macOS, Windows, Linux, web",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Centrado en presentaciones exportadas a PPTX o PDF"
          }
        ],
        "note": "Revisa las condiciones actuales de cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar OpenDesign gratis en trabajos comerciales?",
            "a": "El código es Apache-2.0 y el plan gratuito cubre agentes locales y tu propia clave. Las condiciones del sitio rigen los servicios alojados, y tu proveedor de modelos tiene las suyas."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "No para el agente local ni para tu propia clave. OpenDesign Cloud sí exige cuenta."
          },
          {
            "q": "¿Puede conectar con Ollama en otro equipo de mi red?",
            "a": "Las direcciones de red privada están bloqueadas por defecto; el README describe el ajuste OD_ALLOWED_INTERNAL_HOSTS para permitir un host concreto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenDesign es una forma gratuita y en desarrollo activo de poner una interfaz de diseño alrededor de un agente o un modelo local en Mac o Windows. Decide sobre la telemetría antes del primer encargo, no esperes una app de Linux lista y prueba tu modelo con un encargo pequeño."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de OpenDesign](https://open-design.ai) — páginas de producto, descarga y precios, leídas el 25 de diciembre de 2026.",
          "[Política de privacidad](https://open-design.ai/privacy/) — del 2 de septiembre de 2026.",
          "[README](https://github.com/nexu-io/open-design) y [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — vías hacia un modelo, límites y telemetría.",
          "[Versión 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — archivos y firma, 9 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de bolt.diy](/es/power-local-llm/bolt-diy-review) — un creador de apps de código abierto a partir de prompts.",
          "[Reseña de Dyad](/es/power-local-llm/dyad-review) — un creador de apps de escritorio para modelos locales o en la nube.",
          "[Reseña de Presenton](/es/power-local-llm/presenton-review) — un generador de presentaciones que puedes alojar tú.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign Review: agente de design grátis com Ollama",
    "seoTitle": "OpenDesign Review: design grátis com Ollama",
    "intro": "O OpenDesign é um ambiente de trabalho para desktop gratuito, sob Apache-2.0, da [Powerformer, Inc.](https://open-design.ai/about/), no qual um agente de código ou um modelo que você conecta cria protótipos, slides e outros arquivos de design. A versão estável é a 0.27.4, lançada em 9 de dezembro de 2026.",
    "metaDescription": "O OpenDesign vale o teste: app de design grátis e open source para Mac e Windows que usa seu agente de código ou um modelo local via Ollama.",
    "twitterDescription": "O OpenDesign vale o teste: app de design grátis e open source para Mac e Windows que usa seu agente de código ou um modelo local via Ollama.",
    "audience": "Designers e desenvolvedores que querem saber o que o OpenDesign exige, o que envia e como funciona com um modelo local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign análise",
    "targetKeywords": [
      "opendesign análise",
      "opendesign agente de ia",
      "opendesign ollama",
      "opendesign telemetria",
      "opendesign linux",
      "ferramenta de design ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenDesign é um app de design gratuito e open source que funciona com o agente de código que você já tem, ou com um modelo local via Ollama, LM Studio ou vLLM.** Você escreve um briefing e recebe protótipos, slides e outros arquivos no macOS ou Windows.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenDesign funciona com um modelo local?",
        "answer": "Segundo o projeto, sim: o modo com sua própria chave tem predefinições para Ollama, LM Studio, vLLM e outros endpoints compatíveis com OpenAI, sem precisar de conta OpenDesign.",
        "bullets": [
          "Ele também pode controlar um agente de código já instalado no seu computador.",
          "O serviço hospedado de modelos, OpenDesign Cloud, é o terceiro caminho e é pago.",
          "Endereços da sua rede local ficam bloqueados se você não liberar o host."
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
        "label": "Antes de instalar o OpenDesign",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenDesign?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Usar um modelo local",
        "anchor": "local-models"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O OpenDesign transforma um briefing em protótipos, apresentações, imagens e animações dentro de um app de desktop, com o agente ou modelo que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve uma tela ou um conjunto de slides, uma IA escreve tudo como arquivos reais e você ajusta o resultado no app."
          }
        ],
        "items": [
          "Licença e preço: código Apache-2.0, app de desktop gratuito e planos hospedados pagos opcionais.",
          "Instaladores: macOS (Apple Silicon e Intel) e Windows x64; não há versão pronta para Linux.",
          "Manutenção: a 0.27.4 é de 9 de dezembro de 2026, o repositório tinha commits até 25 de dezembro de 2026 e uma beta 1.0 saiu nesse dia como pré-lançamento.",
          "Saídas: protótipos, slides, imagens e motion graphics; exporta para HTML, PDF e PPTX, entre outros.",
          "Fabricante: Powerformer, Inc.; as páginas lidas não informam país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site oficial e no repositório, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o OpenDesign."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenDesign",
        "content": "**Decida primeiro sobre a telemetria e veja qual dos três caminhos até um modelo você vai usar.**",
        "items": [
          "O que uma instalação rápida não mostra: segundo o [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md), a análise de produto e os rastros de qualidade vêm ativados; na primeira execução um aviso oferece “Share” ou “Don’t share”.",
          "Limite conhecido: o README diz que uma execução por API sem ferramentas de arquivo devolve um único bloco de código em vez de gravar os arquivos do projeto.",
          "Atenção: conforme as [notas da versão](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4), o instalador do Windows não é assinado, enquanto as versões de macOS são assinadas e autenticadas pela Apple.",
          "Alternativas: [bolt.diy](/pt/power-local-llm/bolt-diy-review) e [Dyad](/pt/power-local-llm/dyad-review) para criar apps web, [Presenton](/pt/power-local-llm/presenton-review) se você só precisa de slides.",
          "O que esta página acrescenta: o arquivo de privacidade e a política do site lidos lado a lado."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o OpenDesign?",
        "content": [
          "**O OpenDesign é um ambiente em que você escreve um briefing, escolhe um design system e um agente produz um protótipo HTML funcional, uma apresentação ou um arquivo de mídia que dá para visualizar e editar.** O site também divulga compartilhamento em equipe com comentários.",
          "O README lista adaptadores para agentes como Claude Code, Codex, Cursor e OpenCode, além de mais de 150 design systems."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O app de desktop é gratuito; o código está no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[DMG para Apple Silicon ou Intel](https://open-design.ai/download/), assinado e autenticado segundo as notas"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador .exe x64 na mesma página, sem assinatura"
          },
          {
            "Opção": "Linux",
            "Como obter": "Sem app pronto; [rode a partir do código](https://github.com/nexu-io/open-design) (Node 24, pnpm) ou com Docker Compose"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis com seu agente ou sua chave; planos hospedados a partir de US$ 10 por mês após US$ 8 no primeiro mês ([preços](https://open-design.ai/pricing/))"
          },
          {
            "Opção": "Site",
            "Como obter": "[open-design.ai](https://open-design.ai)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "A assinatura do agente ou o provedor de modelos cobra o próprio uso. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o OpenDesign",
        "content": [
          "**O app de desktop não exige Node nem clonar o repositório.**"
        ],
        "numberedItems": [
          "Baixe o app para o chip do seu Mac ou para Windows na [página de download](https://open-design.ai/download/).",
          "Na primeira execução, escolha “Share” ou “Don’t share” para a análise opcional.",
          "Deixe o app detectar um agente de código ou informe URL base, chave de API e modelo do seu provedor.",
          "Escolha um sistema de design, escreva o briefing e veja a prévia.",
          "Exporte como HTML, PDF, PPTX, ZIP ou MP4 conforme o tipo de arquivo."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**A [página de download](https://open-design.ai/download/) indica macOS 11 Big Sur ou mais novo (Apple Silicon e Intel) e Windows 10 ou 11 (x64).**"
        ],
        "items": [
          "**Modelo local:** a RAM e a GPU dependem do modelo carregado, não do app.",
          "**Linux:** não há app pronto; rode pelo código-fonte ou com Docker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Usar um modelo local",
        "content": [
          "**O [README](https://github.com/nexu-io/open-design) cita, no modo com sua própria chave, predefinições para Ollama, LM Studio, vLLM e qualquer endpoint compatível com OpenAI.** Escolha a predefinição, informe a URL base e o modelo e teste com um briefing curto."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Vêm do README e do site.**"
        ],
        "items": [
          "**Três caminhos até um modelo.** Um agente de código local, sua chave de API ou o OpenDesign Cloud.",
          "**Edição depois de gerar.** Mover e redimensionar elementos e mudar texto, cor e espaçamento sem gerar de novo.",
          "**Design systems e skills.** Bibliotecas incluídas ou um sistema criado a partir de um site, repositório ou arquivo do Figma.",
          "**Servidor MCP.** Outros agentes podem ler arquivos dos seus projetos locais do OpenDesign.",
          "**Exportação.** HTML, PDF, PPTX, ZIP e Markdown para slides; MP4 para animações."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Protótipo:** uma tela web ou móvel de uma página, editável depois de gerada.",
          "**Slides:** uma apresentação com notas do apresentador, exportada em PPTX ou PDF.",
          "**Do seu agente:** o servidor MCP permite que outro agente leia projetos locais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [política de privacidade do site](https://open-design.ai/privacy/), de 2 de setembro de 2026, diz que projetos, prompts e suas chaves de API ficam no seu dispositivo e seguem direto para os provedores que você configurar.** Também afirma que o OpenDesign não coleta seu conteúdo de design local.",
          "O [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) do repositório descreve duas classes de telemetria. A análise opcional inclui replay de sessão mascarado e, com os dois compartilhamentos ligados, prompts, respostas e entradas e saídas de ferramentas truncados e higienizados; são citados PostHog e Langfuse. Diagnósticos de falhas e confiabilidade continuam ativos em builds com destino de telemetria, mesmo com a análise desligada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Os dois documentos descrevem isso de formas diferentes. Se os briefings forem confidenciais, escolha “Don’t share” na primeira execução ou altere em Settings → Privacy."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Ollama em outra máquina é bloqueado.** Endereços privados exigem OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**Esperar arquivos de projeto de uma chamada simples de API.** Sem ferramentas de arquivo, o README diz que vem um único bloco de código.",
          "**Achar que a análise está desligada.** Ela começa ligada; escolha na primeira execução.",
          "**O Smart App Control do Windows** pode bloquear atualizações e agentes incluídos ([relato](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** falha segundo uma issue aberta ([relato](https://github.com/nexu-io/open-design/issues/9392))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Designers e desenvolvedores que já têm um agente de código** e querem uma interface visual em volta dele.",
          "**Quem roda Ollama ou LM Studio** e aceita que o resultado dependa do modelo carregado.",
          "**Equipes em macOS ou Windows**; no Linux, conte com compilar a partir do código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[bolt.diy](/pt/power-local-llm/bolt-diy-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT (WebContainers com termos próprios)",
            "Principal diferença": "Cria apps web a partir de prompts, com modelos na nuvem ou locais"
          },
          {
            "Aplicativo": "[Dyad](/pt/power-local-llm/dyad-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Freemium / Apache-2.0 com parte fair-source",
            "Principal diferença": "Construtor de apps de desktop que mantém os projetos como arquivos comuns"
          },
          {
            "Aplicativo": "[Presenton](/pt/power-local-llm/presenton-review)",
            "Plataformas": "macOS, Windows, Linux, web",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Focado em apresentações exportadas em PPTX ou PDF"
          }
        ],
        "note": "Confira os termos atuais de cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o OpenDesign de graça em trabalhos comerciais?",
            "a": "O código é Apache-2.0 e o plano gratuito cobre agentes locais e sua própria chave. Os termos do site regem os serviços hospedados, e seu provedor de modelos tem os dele."
          },
          {
            "q": "Preciso de conta?",
            "a": "Não para o agente local nem para a sua chave. O OpenDesign Cloud exige conta."
          },
          {
            "q": "Ele alcança o Ollama em outro computador da rede?",
            "a": "Por padrão, endereços de rede privada são bloqueados; o README descreve a opção OD_ALLOWED_INTERNAL_HOSTS para liberar um host específico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenDesign é um jeito gratuito e em desenvolvimento ativo de colocar uma interface de design em volta de um agente ou modelo local no Mac ou no Windows. Resolva a telemetria antes do primeiro briefing, não espere um app pronto para Linux e teste seu modelo com um briefing pequeno."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OpenDesign](https://open-design.ai) — páginas de produto, download e preços, lidas em 25 de dezembro de 2026.",
          "[Política de privacidade](https://open-design.ai/privacy/) — de 2 de setembro de 2026.",
          "[README](https://github.com/nexu-io/open-design) e [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — caminhos até um modelo, limites e telemetria.",
          "[Versão 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — arquivos e assinatura, 9 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do bolt.diy](/pt/power-local-llm/bolt-diy-review) — um construtor de apps de código aberto a partir de prompts.",
          "[Análise do Dyad](/pt/power-local-llm/dyad-review) — um construtor de apps de desktop para modelos locais ou em nuvem.",
          "[Análise do Presenton](/pt/power-local-llm/presenton-review) — um gerador de apresentações que você pode hospedar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesignレビュー：Ollamaで使える無料デザインアプリ",
    "seoTitle": "OpenDesignレビュー：Ollama対応の無料デザイン",
    "intro": "OpenDesignは[Powerformer, Inc.](https://open-design.ai/about/)が提供する、Apache-2.0の無料デスクトップ環境です。コーディングエージェントや接続したモデルが、プロトタイプやスライドなどのデザインファイルを作ります。安定版は2026年12月9日公開の0.27.4です。",
    "metaDescription": "OpenDesignは試す価値あり。MacとWindows向けの無料オープンソースのデザインアプリで、手元のコーディングエージェントやOllamaのモデルで使えます。",
    "twitterDescription": "OpenDesignは試す価値あり。MacとWindows向けの無料オープンソースのデザインアプリで、手元のコーディングエージェントやOllamaのモデルで使えます。",
    "audience": "OpenDesignに必要なもの、外部に送られる情報、ローカルモデルでの使い方を知りたいデザイナーと開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign レビュー",
    "targetKeywords": [
      "opendesign レビュー",
      "opendesign ollama",
      "opendesign テレメトリ",
      "opendesign linux",
      "ローカルai デザインツール"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesignは無料のオープンソースデザインアプリで、すでに使っているコーディングエージェント、またはOllama、LM Studio、vLLMのローカルモデルで動かせます。** macOSやWindowsで指示を書くと、プロトタイプやスライドなどが作られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenDesignはローカルモデルで使えますか？",
        "answer": "公式によると使えます。自分のAPIキーを使うモードにOllama、LM Studio、vLLMなどOpenAI互換エンドポイントの設定があり、OpenDesignのアカウントは不要です。",
        "bullets": [
          "パソコンに入っているコーディングエージェントを使う方法もあります。",
          "有料のホスト型モデルサービスOpenDesign Cloudが3つ目の方法です。",
          "LAN内のアドレスは、ホストを許可しない限り遮断されます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenDesignをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenDesignとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "OpenDesignの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware"
      },
      {
        "label": "ローカルモデルで使う",
        "anchor": "local-models"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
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
        "label": "情報源",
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
            "text": "OpenDesignは指示文をもとに、プロトタイプ、スライド、画像、モーションをデスクトップアプリ内で作る環境で、使うエージェントやモデルは自分で選びます。"
          },
          {
            "type": "plain-terms",
            "text": "画面やスライドを言葉で説明するとAIが実ファイルとして作り、アプリ上で手直しできます。"
          }
        ],
        "items": [
          "ライセンスと料金：コードはApache-2.0、デスクトップアプリは無料で、有料のホスト型プランは任意です。",
          "インストーラー：macOS（Apple Siliconとintel）とWindows x64向け。Linux向けの配布版はありません。",
          "保守状況：0.27.4は2026年12月9日公開。リポジトリには2026年12月25日までコミットがあり、同日に1.0のベータがプレリリースされました。",
          "出力：プロトタイプ、スライド、画像、モーション。HTML、PDF、PPTXなどに書き出せます。",
          "開発元：Powerformer, Inc.。確認したページに所在国の記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式サイトとリポジトリに基づきます。PromptQuorumはインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenDesignをインストールする前に",
        "content": "**先にテレメトリの扱いを決め、3つのモデル接続方法のどれを使うか確認しましょう。**",
        "items": [
          "簡単な導入では見えない点：[PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md)によると製品分析と品質トレースは初期状態で有効で、初回起動時の表示で「Share」か「Don’t share」を選べます。",
          "既知の制限：READMEによると、ファイルツールのないAPI実行ではプロジェクトファイルを書かず、コード全体を1つのブロックで返します。",
          "注意点：[リリースノート](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4)によると、macOS版は署名と公証済みですが、Windows版インストーラーは未署名です。",
          "代替：Webアプリ作成なら[bolt.diy](/ja/power-local-llm/bolt-diy-review)や[Dyad](/ja/power-local-llm/dyad-review)、スライドだけなら[Presenton](/ja/power-local-llm/presenton-review)。",
          "このページの付加価値：プライバシー文書とサイトのポリシーを並べて確認しています。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is",
        "title": "OpenDesignとは",
        "content": [
          "**OpenDesignは指示文を書いてデザインシステムを選ぶと、エージェントが動くHTMLプロトタイプやスライド、メディアを作り、その場で確認と編集ができる環境です。** サイトはコメント付きのチーム共有も案内しています。",
          "READMEにはClaude Code、Codex、Cursor、OpenCodeなどのアダプターと、150を超えるデザインシステムが挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**デスクトップアプリは無料で、ソースはGitHubにあります。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手先": "[Apple Silicon・Intel向けDMG](https://open-design.ai/download/)。リリースノートによると署名・公証済み"
          },
          {
            "項目": "Windows",
            "入手先": "同じページのx64向け.exeインストーラー（未署名）"
          },
          {
            "項目": "Linux",
            "入手先": "配布版なし。[ソースから実行](https://github.com/nexu-io/open-design)（Node 24、pnpm）するかDocker Composeを利用"
          },
          {
            "項目": "料金",
            "入手先": "自分のエージェントやAPIキーなら無料。ホスト型は初月8ドル、以降は月10ドルから（[料金](https://open-design.ai/pricing/)）"
          },
          {
            "項目": "公式サイト",
            "入手先": "[open-design.ai](https://open-design.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "エージェントの契約やモデル提供元の利用料は別途かかります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenDesignの導入手順",
        "content": [
          "**デスクトップアプリはNodeもリポジトリの取得も不要です。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://open-design.ai/download/)からMacのチップまたはWindows向けのアプリを入手します。",
          "初回起動で任意の分析を「Share」か「Don’t share」で選びます。",
          "手元のコーディングエージェントを検出させるか、提供元のベースURL、APIキー、モデルを入力します。",
          "デザインシステムを選び、指示を書いてプレビューします。",
          "ファイルの種類に応じてHTML、PDF、PPTX、ZIP、MP4で書き出します。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェア要件",
        "content": [
          "**[ダウンロードページ](https://open-design.ai/download/)はmacOS 11 Big Sur以降（Apple SiliconとIntel）と、Windows 10か11（x64）を挙げています。**"
        ],
        "items": [
          "**ローカルモデル：**必要なRAMやGPUはアプリではなく読み込むモデルで決まります。",
          "**Linux：**配布版はなく、ソースかDockerで動かします。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルで使う",
        "content": [
          "**[README](https://github.com/nexu-io/open-design)は、自分のキーを使うモードにOllama、LM Studio、vLLM、OpenAI互換エンドポイントの設定があるとしています。** 設定を選び、ベースURLとモデル名を入れ、短い指示で確かめます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEと公式サイトの記載です。**"
        ],
        "items": [
          "**3つのモデル接続方法。** ローカルのコーディングエージェント、自分のAPIキー、OpenDesign Cloud。",
          "**生成後の編集。** 再生成せずに要素の移動やサイズ変更、文字・色・余白の調整ができます。",
          "**デザインシステムとスキル。** 内蔵ライブラリのほか、Webサイト、リポジトリ、Figmaファイルから作成できます。",
          "**MCPサーバー。** ほかのエージェントがローカルのプロジェクトファイルを読めます。",
          "**書き出し。** スライドはHTML、PDF、PPTX、ZIP、Markdown、モーションはMP4。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**プロトタイプ：**1ページのWebやスマホ画面。生成後も編集できます。",
          "**スライド：**発表者ノート付きの資料をPPTXやPDFで書き出します。",
          "**別のエージェントから：**MCPサーバー経由でローカルのプロジェクトファイルを読めます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年9月2日付の[サイトのプライバシーポリシー](https://open-design.ai/privacy/)は、プロジェクト、プロンプト、自分のAPIキーは端末に残り、設定した提供元へ直接送られるとしています。** ローカルのデザイン内容は収集しないとも述べています。",
          "リポジトリの[PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md)は2種類のテレメトリを説明しています。任意の分析にはマスクされたセッション記録が含まれ、2つの共有設定がオンなら、短縮・除去処理をしたプロンプト、回答、ツールの入出力も送られ得ます。送信先としてPostHogとLangfuseが挙げられています。クラッシュや信頼性の診断は、送信先が設定されたビルドでは分析をオフにしても有効です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2つの文書は説明の仕方が異なります。指示文が機密なら、初回に「Don’t share」を選ぶか、Settings → Privacyで変更してください。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**別のPCのOllamaは遮断される。**プライベートアドレスにはOD_ALLOWED_INTERNAL_HOSTSが必要です（[README](https://github.com/nexu-io/open-design)）。",
          "**API実行でプロジェクトファイルを期待する。**ファイルツールがない場合、コードが1ブロックで返るとREADMEは説明しています。",
          "**分析はオフだと思い込む。**初期状態は有効です。初回に選んでください。",
          "**WindowsのSmart App Control**が更新や同梱エージェントを止めることがあります（[利用者の報告](https://github.com/nexu-io/open-design/issues/8640)）。",
          "**OpenCode 2**の不具合が未解決の[利用者の報告](https://github.com/nexu-io/open-design/issues/9392)にあります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コーディングエージェントを導入済みで**、画面で扱える作業環境がほしいデザイナーや開発者。",
          "**OllamaやLM Studioを使っていて**、結果が読み込むモデル次第だと理解している人。",
          "**macOSかWindowsのチーム。** Linuxではソースからのビルドが必要になります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[bolt.diy](/ja/power-local-llm/bolt-diy-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格・ライセンス": "無料 / MIT（WebContainersは別条件）",
            "主な違い": "指示文からWebアプリを作成。クラウドもローカルも対応"
          },
          {
            "アプリ": "[Dyad](/ja/power-local-llm/dyad-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格・ライセンス": "フリーミアム / Apache-2.0（一部fair-source）",
            "主な違い": "プロジェクトを通常のファイルで残すデスクトップアプリ作成ツール"
          },
          {
            "アプリ": "[Presenton](/ja/power-local-llm/presenton-review)",
            "対応環境": "macOS、Windows、Linux、Web",
            "価格・ライセンス": "フリーミアム / Apache-2.0",
            "主な違い": "PPTX・PDF書き出しのプレゼン作成に特化"
          }
        ],
        "note": "選ぶ前に各プロジェクトの最新の条件を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "商用の仕事にも無料で使えますか？",
            "a": "コードはApache-2.0で、無料プランはローカルエージェントと自分のAPIキーに対応します。ホスト型サービスにはサイトの規約、モデルには提供元の規約が適用されます。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "ローカルエージェントや自分のAPIキーを使う場合は不要です。OpenDesign Cloudには必要です。"
          },
          {
            "q": "LAN内の別のパソコンのOllamaに接続できますか？",
            "a": "プライベートネットワークのアドレスは初期状態で遮断されます。READMEには特定のホストを許可するOD_ALLOWED_INTERNAL_HOSTSの設定があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenDesignは、Mac・Windowsでエージェントやローカルモデルにデザイン用の画面を与える、開発が活発な無料の選択肢です。最初の指示を出す前にテレメトリを設定し、Linuxの配布版はない前提で、小さな指示から自分のモデルで試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[OpenDesign公式サイト](https://open-design.ai) — 製品、ダウンロード、料金の各ページ（2026年12月25日確認）。",
          "[プライバシーポリシー](https://open-design.ai/privacy/) — 2026年9月2日付。",
          "[README](https://github.com/nexu-io/open-design)と[PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — 接続方法、制限、テレメトリ。",
          "[リリース0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — 配布ファイルと署名状況（2026年12月9日）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[bolt.diyレビュー](/ja/power-local-llm/bolt-diy-review) — 指示文からアプリを作るオープンソースツール。",
          "[Dyadレビュー](/ja/power-local-llm/dyad-review) — ローカルもクラウドも使えるデスクトップのアプリ作成ツール。",
          "[Presentonレビュー](/ja/power-local-llm/presenton-review) — 自分で運用できるプレゼン生成ツール。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign 评测：支持 Ollama 的免费设计应用",
    "seoTitle": "OpenDesign 评测：支持 Ollama 的免费设计工具",
    "intro": "OpenDesign 是 [Powerformer, Inc.](https://open-design.ai/about/) 推出的免费桌面工作区（Apache-2.0），由编程智能体或你接入的模型生成原型、幻灯片等设计文件。稳定版为 2026年12月9日发布的 0.27.4。",
    "metaDescription": "OpenDesign 值得一试：Mac 和 Windows 上的免费开源设计应用，可用现有编程智能体或 Ollama 本地模型。",
    "twitterDescription": "OpenDesign 值得一试：Mac 和 Windows 上的免费开源设计应用，可用现有编程智能体或 Ollama 本地模型。",
    "audience": "想了解 OpenDesign 需要什么、会发送什么、如何搭配本地模型的设计师和开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign 评测",
    "targetKeywords": [
      "opendesign 评测",
      "opendesign ollama",
      "opendesign 遥测",
      "opendesign linux",
      "本地 ai 设计工具"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign 是免费的开源设计应用，可以使用你已有的编程智能体，或通过 Ollama、LM Studio、vLLM 使用本地模型。** 在 macOS 或 Windows 上写下需求，即可得到原型、幻灯片等设计文件。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenDesign 能用本地模型吗？",
        "answer": "项目方表示可以：自带密钥模式提供 Ollama、LM Studio、vLLM 及其他 OpenAI 兼容端点的预设，无需 OpenDesign 账号。",
        "bullets": [
          "也可以调用电脑上已安装的编程智能体。",
          "付费的托管模型服务 OpenDesign Cloud 是第三种方式。",
          "局域网地址默认被拦截，需手动放行主机。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 OpenDesign 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenDesign 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "使用本地模型",
        "anchor": "local-models"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "同类产品与替代方案",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenDesign 在桌面应用中把需求描述变成原型、演示文稿、图片和动效，使用哪个智能体或模型由你决定。"
          },
          {
            "type": "plain-terms",
            "text": "你描述一个界面或一套幻灯片，AI 以真实文件生成，你再在应用里修改。"
          }
        ],
        "items": [
          "许可与价格：代码采用 Apache-2.0，桌面应用免费，托管套餐为可选付费项。",
          "安装包：支持 macOS（Apple Silicon 和 Intel）与 Windows x64；没有现成的 Linux 版本。",
          "维护情况：0.27.4 发布于2026年12月9日，仓库提交持续到2026年12月25日，当天还以预发布形式出现了 1.0 测试版。",
          "输出：原型、幻灯片、图片和动效，可导出 HTML、PDF、PPTX 等。",
          "开发方：Powerformer, Inc.；所读页面未注明所在国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据2026年12月25日查阅的官网与仓库。PromptQuorum 未安装、运行或测量过 OpenDesign。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenDesign 之前",
        "content": "**先决定是否分享遥测数据，再确认三种接入模型的方式中要用哪一种。**",
        "items": [
          "快速安装看不到的事：[PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) 称产品分析和质量追踪默认开启，首次启动时的提示可选“Share”或“Don’t share”。",
          "已知限制：README 指出，不带文件工具的纯 API 运行只返回一整段代码，不会写入项目文件。",
          "需注意：[发布说明](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4)显示 macOS 版本已签名并公证，Windows 安装程序未签名。",
          "替代方案：做网页应用可看 [bolt.diy](/zh/power-local-llm/bolt-diy-review) 和 [Dyad](/zh/power-local-llm/dyad-review)，只需幻灯片可看 [Presenton](/zh/power-local-llm/presenton-review)。",
          "本页补充：把隐私文件与官网政策放在一起对照。"
        ],
        "note": "查阅日期：2026年12月25日。"
      },
      "overview": {
        "id": "what-is",
        "title": "OpenDesign 是什么？",
        "content": [
          "**OpenDesign 是一个工作区：你写下需求、选择设计系统，智能体生成可运行的 HTML 原型、演示稿或媒体文件，供你预览和编辑。** 官网还宣传带评论的团队分享功能。",
          "README 列出了 Claude Code、Codex、Cursor、OpenCode 等编程智能体的适配器，以及150多套设计系统。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**桌面应用免费下载，源代码在 GitHub。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": "[Apple Silicon 或 Intel 版 DMG](https://open-design.ai/download/)，发布说明称已签名并公证"
          },
          {
            "项目": "Windows",
            "获取方式": "同一页面的 x64 .exe 安装程序，未签名"
          },
          {
            "项目": "Linux",
            "获取方式": "无预编译应用；[从源码运行](https://github.com/nexu-io/open-design)（Node 24、pnpm）或使用 Docker Compose"
          },
          {
            "项目": "价格",
            "获取方式": "使用自己的智能体或密钥免费；托管套餐首月 8 美元，之后每月 10 美元起（[价格页](https://open-design.ai/pricing/)）"
          },
          {
            "项目": "官网",
            "获取方式": "[open-design.ai](https://open-design.ai)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "智能体订阅或模型服务商的用量费用另计。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 OpenDesign",
        "content": [
          "**桌面应用无需 Node，也无需克隆仓库。**"
        ],
        "numberedItems": [
          "从[下载页面](https://open-design.ai/download/)下载适合你的 Mac 芯片或 Windows 的应用。",
          "首次启动时，对可选分析数据选择“Share”或“Don’t share”。",
          "让应用检测电脑上的编程智能体，或填写提供方的基础 URL、API 密钥和模型。",
          "选择设计系统，写下需求并预览结果。",
          "按文件类型导出为 HTML、PDF、PPTX、ZIP 或 MP4。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "content": [
          "**[下载页面](https://open-design.ai/download/)列出 macOS 11 Big Sur 及以上（Apple 芯片和 Intel）以及 Windows 10 或 11（x64）。**"
        ],
        "items": [
          "**本地模型：**内存和显卡需求取决于加载的模型，而非应用本身。",
          "**Linux：**没有预编译应用，需从源码运行或用 Docker。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "使用本地模型",
        "content": [
          "**[README](https://github.com/nexu-io/open-design)称，自带密钥模式提供 Ollama、LM Studio、vLLM 及任意 OpenAI 兼容接口的预设。** 选择预设，填写基础 URL 和模型名，用简短需求测试。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下内容来自 README 和官网。**"
        ],
        "items": [
          "**三种模型接入方式。** 本地编程智能体、自带 API 密钥或 OpenDesign Cloud。",
          "**生成后可编辑。** 无需重新生成即可移动、缩放元素，修改文字、颜色和间距。",
          "**设计系统与技能。** 使用内置库，或从网站、仓库、Figma 文件创建。",
          "**MCP 服务器。** 其他智能体可读取本地 OpenDesign 项目文件。",
          "**导出。** 幻灯片支持 HTML、PDF、PPTX、ZIP、Markdown，动效支持 MP4。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**原型：**单页网页或手机界面，生成后仍可编辑。",
          "**幻灯片：**带演讲备注的演示稿，导出为 PPTX 或 PDF。",
          "**通过其他智能体：**MCP 服务器让其读取本地项目文件。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**日期为2026年9月2日的[官网隐私政策](https://open-design.ai/privacy/)称，项目、提示词和你自己的 API 密钥保留在设备上，直接发送给你配置的模型服务商。** 同时称不收集本地设计内容。",
          "仓库中的 [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) 描述了两类遥测。可选分析包含经过遮蔽的会话回放；两项分享开关都开启时，还包含经截断和清理的提示词、回答以及工具输入输出，接收方提到 PostHog 和 Langfuse。在配置了遥测目的地的版本中，即使关闭分析，崩溃与可靠性诊断仍然开启。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "两份文件的表述不同。如果需求内容涉密，请在首次启动时选择“Don’t share”，或在 Settings → Privacy 中修改。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**另一台电脑上的 Ollama 被拦截。**私有网络地址需设置 OD_ALLOWED_INTERNAL_HOSTS（[README](https://github.com/nexu-io/open-design)）。",
          "**以为纯 API 调用会生成项目文件。**README 称没有文件工具时只返回一个代码块。",
          "**以为分析数据默认关闭。**默认开启，请在首次启动时选择。",
          "**Windows 智能应用控制**可能拦截更新和内置智能体（[用户报告](https://github.com/nexu-io/open-design/issues/8640)）。",
          "**OpenCode 2** 的问题见一条未关闭的[用户报告](https://github.com/nexu-io/open-design/issues/9392)。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**已经装有编程智能体**、想要可视化操作界面的设计师和开发者。",
          "**使用 Ollama 或 LM Studio**、接受效果取决于所加载模型的用户。",
          "**使用 macOS 或 Windows 的团队**；Linux 用户需要从源码构建。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[bolt.diy](/zh/power-local-llm/bolt-diy-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT（WebContainers 另有条款）",
            "主要区别": "根据提示词生成网页应用，支持云端或本地模型"
          },
          {
            "应用": "[Dyad](/zh/power-local-llm/dyad-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可证": "免费增值 / Apache-2.0（含 fair-source 部分）",
            "主要区别": "项目以普通文件保存的桌面应用生成工具"
          },
          {
            "应用": "[Presenton](/zh/power-local-llm/presenton-review)",
            "平台": "macOS、Windows、Linux、网页",
            "价格 / 许可证": "免费增值 / Apache-2.0",
            "主要区别": "专注于导出 PPTX 或 PDF 的演示文稿"
          }
        ],
        "note": "选择前请查看各项目的最新条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "商业项目可以免费使用吗？",
            "a": "代码采用 Apache-2.0，免费方案涵盖本地智能体和自带密钥。托管服务适用官网条款，模型服务商另有自己的条款。"
          },
          {
            "q": "需要注册账号吗？",
            "a": "使用本地智能体或自带密钥不需要，OpenDesign Cloud 需要账号。"
          },
          {
            "q": "能连接局域网内另一台电脑上的 Ollama 吗？",
            "a": "默认拦截内网地址；README 说明可用 OD_ALLOWED_INTERNAL_HOSTS 设置放行指定主机。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenDesign 开发活跃且免费，能在 Mac 或 Windows 上为智能体或本地模型配上设计界面。请在第一次输入需求前处理好遥测设置，不要指望现成的 Linux 版，并先用一个小需求试试自己的模型。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[OpenDesign 官网](https://open-design.ai) — 产品、下载和价格页面，查阅于2026年12月25日。",
          "[隐私政策](https://open-design.ai/privacy/) — 日期为2026年9月2日。",
          "[README](https://github.com/nexu-io/open-design) 与 [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — 接入方式、限制与遥测。",
          "[0.27.4 版本](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — 安装文件与签名状态，2026年12月9日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[bolt.diy 评测](/zh/power-local-llm/bolt-diy-review) — 开源的提示词生成应用工具。",
          "[Dyad 评测](/zh/power-local-llm/dyad-review) — 支持本地或云端模型的桌面应用生成工具。",
          "[Presenton 评测](/zh/power-local-llm/presenton-review) — 可自行托管的演示文稿生成器。",
          "[本地 AI 软件目录](/zh/directory) — 收录本地 AI 工具的完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة OpenDesign: تطبيق تصميم مجاني يعمل مع Ollama",
    "seoTitle": "مراجعة OpenDesign: تصميم مجاني مع Ollama",
    "intro": "OpenDesign بيئة عمل مكتبية مجانية بترخيص Apache-2.0 من [Powerformer, Inc.](https://open-design.ai/about/)، ينشئ فيها وكيل برمجة أو نموذج تربطه بنفسك نماذج أولية وشرائح وملفات تصميم أخرى. الإصدار المستقر 0.27.4 صدر في 9 ديسمبر 2026.",
    "metaDescription": "يستحق OpenDesign التجربة: تطبيق تصميم مجاني مفتوح المصدر لـ Mac وWindows يستخدم وكيل البرمجة لديك أو نموذجاً محلياً عبر Ollama.",
    "twitterDescription": "يستحق OpenDesign التجربة: تطبيق تصميم مجاني مفتوح المصدر لـ Mac وWindows يستخدم وكيل البرمجة لديك أو نموذجاً محلياً عبر Ollama.",
    "audience": "المصممون والمطورون الذين يريدون معرفة متطلبات OpenDesign وما يرسله وكيف يعمل مع نموذج محلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة opendesign",
    "targetKeywords": [
      "مراجعة opendesign",
      "opendesign ollama",
      "القياس عن بعد opendesign",
      "opendesign linux",
      "أداة تصميم بالذكاء الاصطناعي المحلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign تطبيق تصميم مجاني مفتوح المصدر يعمل مع وكيل البرمجة الذي لديك، أو مع نموذج محلي عبر Ollama أو LM Studio أو vLLM.** تكتب وصفاً فتحصل على نماذج أولية وشرائح وملفات تصميم على macOS أو Windows.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenDesign مع نموذج محلي؟",
        "answer": "نعم بحسب المشروع: وضع استخدام مفتاحك الخاص يوفّر إعدادات جاهزة لـ Ollama وLM Studio وvLLM ونقاط النهاية المتوافقة مع OpenAI، دون الحاجة إلى حساب OpenDesign.",
        "bullets": [
          "يمكنه أيضاً تشغيل وكيل برمجة مثبّت مسبقاً على جهازك.",
          "خدمة النماذج المستضافة OpenDesign Cloud هي الطريق الثالث وهي مدفوعة.",
          "عناوين الشبكة المحلية محظورة ما لم تسمح بالمضيف."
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
        "label": "قبل تثبيت OpenDesign",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenDesign؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد OpenDesign",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "استخدام نموذج محلي",
        "anchor": "local-models"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يحوّل OpenDesign وصفك إلى نماذج أولية وعروض وصور ورسوم متحركة داخل تطبيق مكتبي، بالوكيل أو النموذج الذي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تصف شاشة أو مجموعة شرائح، فيكتبها الذكاء الاصطناعي ملفات حقيقية، ثم تعدّل النتيجة داخل التطبيق."
          }
        ],
        "items": [
          "الترخيص والسعر: الشيفرة بترخيص Apache-2.0، والتطبيق المكتبي مجاني، والخطط المستضافة المدفوعة اختيارية.",
          "المثبّتات: macOS (بمعالجات Apple Silicon وIntel) وWindows x64، ولا توجد نسخة Linux جاهزة.",
          "الصيانة: الإصدار 0.27.4 مؤرخ في 9 ديسمبر 2026، واستمرت الإيداعات في المستودع حتى 25 ديسمبر 2026، وظهرت في ذلك اليوم نسخة 1.0 تجريبية كإصدار مسبق.",
          "المخرجات: نماذج أولية وشرائح وصور ورسوم متحركة، مع التصدير إلى HTML وPDF وPPTX وغيرها.",
          "المطوّر: Powerformer, Inc.، ولا تذكر الصفحات المقروءة بلد الشركة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع الرسمي والمستودع كما قُرئا في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقِسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenDesign",
        "content": "**قرّر أولاً بشأن القياس عن بُعد، وحدّد أي طرق الوصول الثلاثة إلى النموذج ستستخدم.**",
        "items": [
          "ما لا يظهر في التثبيت السريع: بحسب [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) فإن تحليلات المنتج وتتبّع الجودة مفعّلة افتراضياً، ويعرض إشعار التشغيل الأول خياري «Share» أو «Don’t share».",
          "قيد معروف: يذكر README أن التشغيل عبر API دون أدوات ملفات يعيد كتلة شيفرة واحدة بدلاً من كتابة ملفات المشروع.",
          "انتبه: تفيد [ملاحظات الإصدار](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) بأن مثبّت Windows غير موقّع، بينما نسخ macOS موقّعة وموثّقة.",
          "البدائل: [bolt.diy](/ar/power-local-llm/bolt-diy-review) و[Dyad](/ar/power-local-llm/dyad-review) لبناء تطبيقات الويب، و[Presenton](/ar/power-local-llm/presenton-review) إن كنت تحتاج الشرائح فقط.",
          "ما تضيفه هذه الصفحة: مقارنة ملف الخصوصية بسياسة الموقع جنباً إلى جنب."
        ],
        "note": "قُرئ في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو OpenDesign؟",
        "content": [
          "**OpenDesign بيئة تكتب فيها وصفاً وتختار نظام تصميم، فينتج وكيلٌ نموذج HTML يعمل أو عرضاً أو ملف وسائط يمكنك معاينته وتعديله.** ويعلن الموقع أيضاً عن مشاركة الفريق مع التعليقات.",
          "يذكر README موائمات لوكلاء مثل Claude Code وCodex وCursor وOpenCode، وأكثر من 150 نظام تصميم."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**التطبيق المكتبي مجاني، والشيفرة المصدرية على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[ملف DMG لمعالجات Apple Silicon أو Intel](https://open-design.ai/download/)، موقّع وموثّق بحسب ملاحظات الإصدار"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت ‎.exe لمعمارية x64 من الصفحة نفسها، غير موقّع"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "لا يوجد تطبيق جاهز؛ [التشغيل من المصدر](https://github.com/nexu-io/open-design) (Node 24 وpnpm) أو عبر Docker Compose"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني مع وكيلك أو مفتاحك؛ الخطط المستضافة من $10 شهرياً بعد $8 للشهر الأول ([الأسعار](https://open-design.ai/pricing/))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[open-design.ai](https://open-design.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "يُحاسب اشتراك الوكيل أو مزوّد النموذج على استخدامه بشكل منفصل."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد OpenDesign",
        "content": [
          "**تطبيق سطح المكتب لا يحتاج Node ولا استنساخ المستودع.**"
        ],
        "numberedItems": [
          "نزّل التطبيق المناسب لمعالج Mac أو لـ Windows من [صفحة التنزيل](https://open-design.ai/download/).",
          "عند أول تشغيل اختر «Share» أو «Don’t share» للتحليلات الاختيارية.",
          "دع التطبيق يكتشف وكيل برمجة، أو أدخل العنوان الأساسي ومفتاح API والنموذج لمزوّدك.",
          "اختر نظام تصميم واكتب الوصف وعاين النتيجة.",
          "صدّر إلى HTML أو PDF أو PPTX أو ZIP أو MP4 حسب نوع الملف."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "content": [
          "**تذكر [صفحة التنزيل](https://open-design.ai/download/) macOS 11 Big Sur أو أحدث (Apple Silicon وIntel) وWindows 10 أو 11 (x64).**"
        ],
        "items": [
          "**النموذج المحلي:** حاجة الذاكرة ومعالج الرسوميات يحددها النموذج لا التطبيق.",
          "**Linux:** لا يوجد تطبيق جاهز؛ شغّله من المصدر أو بـ Docker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "استخدام نموذج محلي",
        "content": [
          "**يذكر [README](https://github.com/nexu-io/open-design) إعدادات جاهزة في وضع مفتاحك الخاص لـ Ollama وLM Studio وvLLM وأي نقطة وصول متوافقة مع OpenAI.** اختر الإعداد وأدخل العنوان الأساسي واسم النموذج وجرّب بوصف قصير."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه من README والموقع.**"
        ],
        "items": [
          "**ثلاث طرق إلى النموذج.** وكيل برمجة محلي، أو مفتاح API خاص بك، أو OpenDesign Cloud.",
          "**تعديل بعد التوليد.** تحريك العناصر وتغيير حجمها وتعديل النص واللون والتباعد دون إعادة التوليد.",
          "**أنظمة التصميم والمهارات.** مكتبات مدمجة، أو نظام يُنشأ من موقع أو مستودع أو ملف Figma.",
          "**خادم MCP.** يمكن لوكلاء آخرين قراءة ملفات مشاريع OpenDesign المحلية.",
          "**التصدير.** HTML وPDF وPPTX وZIP وMarkdown للشرائح، وMP4 للرسوم المتحركة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**نموذج أولي:** شاشة ويب أو هاتف من صفحة واحدة قابلة للتعديل بعد التوليد.",
          "**شرائح:** عرض مع ملاحظات المتحدث يُصدَّر PPTX أو PDF.",
          "**من وكيلك:** خادم MCP يتيح لوكيل آخر قراءة ملفات مشاريعك المحلية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة الخصوصية في الموقع](https://open-design.ai/privacy/) المؤرخة في 2 سبتمبر 2026 إن المشاريع والتعليمات ومفاتيح API الخاصة بك تبقى على جهازك وتُرسل مباشرة إلى المزوّدين الذين تضبطهم.** وتذكر أيضاً أن OpenDesign لا يجمع محتوى التصميم المحلي.",
          "يصف ملف [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) في المستودع فئتين من القياس عن بُعد. تشمل التحليلات الاختيارية إعادة تشغيل مقنّعة للجلسة، وعند تفعيل خياري المشاركة معاً، تعليمات وإجابات ومدخلات ومخرجات أدوات مقتطعة ومنقّحة، ويُذكر PostHog وLangfuse. وتبقى تشخيصات الأعطال والموثوقية فعّالة في النسخ المزوّدة بوجهة قياس حتى مع إيقاف التحليلات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يعرض المستندان الأمر بصيغتين مختلفتين. إن كانت أوصافك سرية فاختر «Don’t share» عند أول تشغيل أو غيّر الإعداد من Settings → Privacy."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**Ollama على جهاز آخر محجوب.** العناوين الخاصة تحتاج OD_ALLOWED_INTERNAL_HOSTS ([README](https://github.com/nexu-io/open-design)).",
          "**انتظار ملفات مشروع من نداء API فقط.** يذكر README أنك تحصل دون أدوات ملفات على كتلة شيفرة واحدة.",
          "**افتراض أن التحليلات متوقفة.** تكون مفعّلة في البداية، فاختر عند أول تشغيل.",
          "**Smart App Control في Windows** قد يحجب التحديثات والوكلاء المرفقين ([بلاغ](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** يفشل وفق [بلاغ مفتوح](https://github.com/nexu-io/open-design/issues/9392)."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصممون والمطورون الذين لديهم وكيل برمجة مثبّت** ويريدون واجهة مرئية حوله.",
          "**مستخدمو Ollama أو LM Studio** الذين يقبلون أن النتيجة تتوقف على النموذج المحمّل.",
          "**الفرق على macOS أو Windows**؛ أما على Linux فتوقّع البناء من المصدر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[bolt.diy](/ar/power-local-llm/bolt-diy-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT (لـ WebContainers شروط مستقلة)",
            "الفرق الأساسي": "يبني تطبيقات ويب من التعليمات بنماذج سحابية أو محلية"
          },
          {
            "التطبيق": "[Dyad](/ar/power-local-llm/dyad-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Apache-2.0 مع جزء fair-source",
            "الفرق الأساسي": "منشئ تطبيقات مكتبي يحفظ المشاريع ملفات عادية"
          },
          {
            "التطبيق": "[Presenton](/ar/power-local-llm/presenton-review)",
            "المنصات": "macOS وWindows وLinux والويب",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Apache-2.0",
            "الفرق الأساسي": "متخصص في العروض المصدّرة إلى PPTX أو PDF"
          }
        ],
        "note": "تحقّق من الشروط الحالية لكل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن استخدام OpenDesign مجاناً في عمل تجاري؟",
            "a": "الشيفرة بترخيص Apache-2.0، والخطة المجانية تشمل الوكلاء المحليين ومفتاحك الخاص. تحكم شروط الموقع الخدمات المستضافة، ولمزوّد نموذجك شروطه."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "لا عند استخدام الوكيل المحلي أو مفتاحك الخاص. أما OpenDesign Cloud فيتطلب حساباً."
          },
          {
            "q": "هل يصل إلى Ollama على حاسوب آخر في الشبكة؟",
            "a": "عناوين الشبكة الخاصة محظورة افتراضياً؛ ويصف README إعداد OD_ALLOWED_INTERNAL_HOSTS للسماح بمضيف محدد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "OpenDesign خيار مجاني نشط التطوير لوضع واجهة تصميم حول وكيل أو نموذج محلي على Mac أو Windows. احسم أمر القياس عن بُعد قبل أول وصف، ولا تنتظر تطبيق Linux جاهزاً، وجرّب نموذجك بوصف صغير أولاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OpenDesign](https://open-design.ai) — صفحات المنتج والتنزيل والأسعار، قُرئت في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://open-design.ai/privacy/) — مؤرخة في 2 سبتمبر 2026.",
          "[README](https://github.com/nexu-io/open-design) و[PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — طرق الوصول إلى النموذج والقيود والقياس عن بُعد.",
          "[الإصدار 0.27.4](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — الملفات وحالة التوقيع، 9 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة bolt.diy](/ar/power-local-llm/bolt-diy-review) — أداة مفتوحة المصدر لبناء التطبيقات من التعليمات.",
          "[مراجعة Dyad](/ar/power-local-llm/dyad-review) — منشئ تطبيقات مكتبي لنماذج محلية أو سحابية.",
          "[مراجعة Presenton](/ar/power-local-llm/presenton-review) — مولّد عروض تقديمية يمكنك استضافته.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenDesign 리뷰: Ollama로 쓰는 무료 디자인 앱",
    "seoTitle": "OpenDesign 리뷰: Ollama 지원 무료 디자인 앱",
    "intro": "OpenDesign은 [Powerformer, Inc.](https://open-design.ai/about/)가 만든 Apache-2.0 무료 데스크톱 작업 환경으로, 코딩 에이전트나 사용자가 연결한 모델이 프로토타입, 슬라이드 등 디자인 파일을 만듭니다. 안정 버전은 2026년 12월 9일 공개된 0.27.4입니다.",
    "metaDescription": "OpenDesign은 써볼 만합니다. Mac과 Windows용 무료 오픈소스 디자인 앱으로 가진 코딩 에이전트나 Ollama 로컬 모델을 씁니다.",
    "twitterDescription": "OpenDesign은 써볼 만합니다. Mac과 Windows용 무료 오픈소스 디자인 앱으로 가진 코딩 에이전트나 Ollama 로컬 모델을 씁니다.",
    "audience": "OpenDesign에 필요한 것, 전송되는 정보, 로컬 모델 사용법을 알고 싶은 디자이너와 개발자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opendesign 리뷰",
    "targetKeywords": [
      "opendesign 리뷰",
      "opendesign ollama",
      "opendesign 텔레메트리",
      "opendesign linux",
      "로컬 ai 디자인 도구"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenDesign은 이미 쓰는 코딩 에이전트나 Ollama, LM Studio, vLLM의 로컬 모델로 동작하는 무료 오픈소스 디자인 앱입니다.** macOS나 Windows에서 요청을 쓰면 프로토타입, 슬라이드 등의 디자인 파일을 만듭니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenDesign은 로컬 모델로 쓸 수 있습니까?",
        "answer": "프로젝트 설명에 따르면 가능합니다. 자체 키 모드에 Ollama, LM Studio, vLLM 등 OpenAI 호환 엔드포인트 설정이 있으며 OpenDesign 계정이 필요 없습니다.",
        "bullets": [
          "컴퓨터에 이미 설치된 코딩 에이전트를 사용할 수도 있습니다.",
          "유료 호스팅 모델 서비스 OpenDesign Cloud가 세 번째 방법입니다.",
          "로컬 네트워크 주소는 호스트를 허용하지 않으면 차단됩니다."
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
        "label": "OpenDesign 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenDesign란 무엇인가",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "OpenDesign 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "로컬 모델 사용",
        "anchor": "local-models"
      },
      {
        "label": "자료에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenDesign은 요청 설명을 프로토타입, 발표 자료, 이미지, 모션으로 바꾸는 데스크톱 앱이며, 사용할 에이전트나 모델은 직접 고릅니다."
          },
          {
            "type": "plain-terms",
            "text": "화면이나 슬라이드를 설명하면 AI가 실제 파일로 만들고, 앱에서 결과를 다듬습니다."
          }
        ],
        "items": [
          "라이선스와 가격: 코드는 Apache-2.0, 데스크톱 앱은 무료이며 유료 호스팅 요금제는 선택 사항입니다.",
          "설치 파일: macOS(Apple Silicon·Intel)와 Windows x64를 제공하며, 바로 쓸 수 있는 Linux 버전은 없습니다.",
          "유지 관리: 0.27.4는 2026년 12월 9일 버전이고, 저장소 커밋은 2026년 12월 25일까지 이어졌으며 같은 날 1.0 베타가 사전 릴리스로 나왔습니다.",
          "출력물: 프로토타입, 슬라이드, 이미지, 모션 그래픽이며 HTML, PDF, PPTX 등으로 내보냅니다.",
          "개발사: Powerformer, Inc.이며, 확인한 페이지에는 소재 국가가 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 공식 사이트와 저장소 기준입니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenDesign 설치 전에 확인할 것",
        "content": "**먼저 텔레메트리 공유 여부를 정하고, 세 가지 모델 연결 방식 중 무엇을 쓸지 확인하십시오.**",
        "items": [
          "빠른 설치에서 보이지 않는 점: [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md)에 따르면 제품 분석과 품질 추적은 기본으로 켜져 있고, 첫 실행 안내에서 “Share” 또는 “Don’t share”를 고릅니다.",
          "알려진 제한: README에 따르면 파일 도구 없이 API로 실행하면 프로젝트 파일을 쓰지 않고 코드 한 덩어리를 반환합니다.",
          "주의: [릴리스 노트](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4)에 따르면 macOS 빌드는 서명과 공증을 거쳤지만 Windows 설치 파일은 서명되지 않았습니다.",
          "대안: 웹 앱 제작은 [bolt.diy](/ko/power-local-llm/bolt-diy-review)와 [Dyad](/ko/power-local-llm/dyad-review), 슬라이드만 필요하면 [Presenton](/ko/power-local-llm/presenton-review).",
          "이 페이지가 더하는 것: 개인정보 문서와 사이트 정책을 나란히 비교했습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is",
        "title": "OpenDesign란 무엇인가",
        "content": [
          "**OpenDesign은 요청을 쓰고 디자인 시스템을 고르면 에이전트가 작동하는 HTML 프로토타입, 발표 자료, 미디어 파일을 만들고 바로 미리 보며 편집하는 작업 환경입니다.** 사이트는 댓글이 가능한 팀 공유도 안내합니다.",
          "README에는 Claude Code, Codex, Cursor, OpenCode 등 코딩 에이전트 어댑터와 150개가 넘는 디자인 시스템이 나와 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**데스크톱 앱은 무료이며 소스 코드는 GitHub에 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 곳": "[Apple Silicon·Intel용 DMG](https://open-design.ai/download/), 릴리스 노트상 서명 및 공증 완료"
          },
          {
            "항목": "Windows",
            "받는 곳": "같은 페이지의 x64 .exe 설치 파일, 서명 없음"
          },
          {
            "항목": "Linux",
            "받는 곳": "빌드된 앱 없음. [소스에서 실행](https://github.com/nexu-io/open-design)(Node 24, pnpm)하거나 Docker Compose 사용"
          },
          {
            "항목": "가격",
            "받는 곳": "자체 에이전트나 키를 쓰면 무료. 호스팅 요금제는 첫 달 8달러, 이후 월 10달러부터([가격](https://open-design.ai/pricing/))"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[open-design.ai](https://open-design.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳": "[open-design.ai/privacy](https://open-design.ai/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[nexu-io/open-design](https://github.com/nexu-io/open-design)"
          }
        ],
        "note": "에이전트 구독이나 모델 제공업체 사용료는 별도입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "OpenDesign 설정 방법",
        "content": [
          "**데스크톱 앱은 Node나 저장소 복제가 필요 없습니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://open-design.ai/download/)에서 Mac 칩이나 Windows에 맞는 앱을 받습니다.",
          "첫 실행 때 선택 분석을 “Share” 또는 “Don’t share”로 정합니다.",
          "컴퓨터의 코딩 에이전트를 감지하게 하거나 제공업체의 기본 URL, API 키, 모델을 입력합니다.",
          "디자인 시스템을 고르고 요청을 쓴 뒤 미리 봅니다.",
          "파일 종류에 따라 HTML, PDF, PPTX, ZIP, MP4로 내보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "content": [
          "**[다운로드 페이지](https://open-design.ai/download/)는 macOS 11 Big Sur 이상(Apple Silicon, Intel)과 Windows 10 또는 11(x64)을 안내합니다.**"
        ],
        "items": [
          "**로컬 모델:** RAM과 GPU 요구량은 앱이 아니라 불러오는 모델이 정합니다.",
          "**Linux:** 미리 빌드된 앱이 없어 소스나 Docker로 실행합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 사용",
        "content": [
          "**[README](https://github.com/nexu-io/open-design)는 직접 키를 쓰는 방식에 Ollama, LM Studio, vLLM, OpenAI 호환 엔드포인트 사전 설정이 있다고 밝힙니다.** 설정을 고르고 기본 URL과 모델 이름을 넣어 짧은 요청으로 확인합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 내용은 README와 사이트에 나온 것입니다.**"
        ],
        "items": [
          "**세 가지 모델 연결.** 로컬 코딩 에이전트, 자체 API 키, OpenDesign Cloud.",
          "**생성 후 편집.** 다시 생성하지 않고 요소를 옮기고 크기를 바꾸며 글자, 색, 간격을 조정합니다.",
          "**디자인 시스템과 스킬.** 내장 라이브러리를 쓰거나 웹사이트, 저장소, Figma 파일에서 만듭니다.",
          "**MCP 서버.** 다른 에이전트가 로컬 OpenDesign 프로젝트 파일을 읽을 수 있습니다.",
          "**내보내기.** 슬라이드는 HTML, PDF, PPTX, ZIP, Markdown, 모션은 MP4."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**프로토타입:** 한 페이지 웹·모바일 화면을 만들고 이후에 편집합니다.",
          "**슬라이드:** 발표자 노트가 있는 자료를 PPTX나 PDF로 내보냅니다.",
          "**다른 에이전트에서:** MCP 서버로 로컬 프로젝트 파일을 읽게 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 9월 2일자 [사이트 개인정보 처리방침](https://open-design.ai/privacy/)은 프로젝트, 프롬프트, 자체 API 키가 기기에 남고 설정한 모델 제공업체로 직접 전송된다고 밝힙니다.** 로컬 디자인 콘텐츠는 수집하지 않는다고도 합니다.",
          "저장소의 [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md)는 두 종류의 텔레메트리를 설명합니다. 선택 분석에는 가려진 세션 리플레이가 포함되고, 두 공유 설정이 모두 켜지면 잘리고 정제된 프롬프트, 답변, 도구 입출력도 포함되며 PostHog와 Langfuse가 언급됩니다. 텔레메트리 목적지가 설정된 빌드에서는 분석을 꺼도 충돌·안정성 진단이 계속 작동합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "두 문서의 설명 방식이 서로 다릅니다. 요청 내용이 기밀이라면 첫 실행 때 “Don’t share”를 선택하거나 Settings → Privacy에서 바꾸십시오."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**다른 컴퓨터의 Ollama가 차단됨.** 사설망 주소는 OD_ALLOWED_INTERNAL_HOSTS가 필요합니다([README](https://github.com/nexu-io/open-design)).",
          "**API 실행만으로 프로젝트 파일을 기대함.** README에 따르면 파일 도구가 없으면 코드 블록 하나만 옵니다.",
          "**분석이 꺼져 있다고 생각함.** 처음에는 켜져 있으니 첫 실행 때 고르세요.",
          "**Windows 스마트 앱 컨트롤**이 업데이트와 내장 에이전트를 막을 수 있습니다([사용자 보고](https://github.com/nexu-io/open-design/issues/8640)).",
          "**OpenCode 2** 문제는 열린 [사용자 보고](https://github.com/nexu-io/open-design/issues/9392)에 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**코딩 에이전트가 이미 설치되어 있고** 시각적 작업 화면을 원하는 디자이너와 개발자.",
          "**Ollama나 LM Studio를 쓰며** 결과가 불러온 모델에 달려 있음을 받아들이는 사용자.",
          "**macOS나 Windows를 쓰는 팀.** Linux는 소스 빌드를 예상해야 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[bolt.diy](/ko/power-local-llm/bolt-diy-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT(WebContainers는 별도 약관)",
            "주요 차이": "프롬프트로 웹 앱을 만들며 클라우드와 로컬 모델 지원"
          },
          {
            "앱": "[Dyad](/ko/power-local-llm/dyad-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / Apache-2.0(일부 fair-source)",
            "주요 차이": "프로젝트를 일반 파일로 보관하는 데스크톱 앱 제작 도구"
          },
          {
            "앱": "[Presenton](/ko/power-local-llm/presenton-review)",
            "플랫폼": "macOS, Windows, Linux, 웹",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "주요 차이": "PPTX·PDF로 내보내는 발표 자료에 특화"
          }
        ],
        "note": "선택 전에 각 프로젝트의 최신 조건을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "상업 작업에도 무료로 쓸 수 있습니까?",
            "a": "코드는 Apache-2.0이고 무료 요금제는 로컬 에이전트와 자체 키를 지원합니다. 호스팅 서비스에는 사이트 약관이, 모델에는 제공업체 약관이 적용됩니다."
          },
          {
            "q": "계정이 필요합니까?",
            "a": "로컬 에이전트나 자체 키를 쓸 때는 필요 없습니다. OpenDesign Cloud는 계정이 필요합니다."
          },
          {
            "q": "네트워크의 다른 컴퓨터에 있는 Ollama에 연결할 수 있습니까?",
            "a": "사설 네트워크 주소는 기본으로 차단됩니다. README에는 지정한 호스트를 허용하는 OD_ALLOWED_INTERNAL_HOSTS 설정이 설명되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "OpenDesign은 Mac이나 Windows에서 에이전트나 로컬 모델에 디자인 화면을 붙여 주는, 활발히 개발 중인 무료 도구입니다. 첫 요청 전에 텔레메트리를 정하고, 바로 쓸 Linux 앱은 없다고 생각하며, 작은 요청으로 먼저 모델을 써 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenDesign 사이트](https://open-design.ai) — 제품, 다운로드, 가격 페이지, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://open-design.ai/privacy/) — 2026년 9월 2일자.",
          "[README](https://github.com/nexu-io/open-design)와 [PRIVACY.md](https://github.com/nexu-io/open-design/blob/main/PRIVACY.md) — 연결 방식, 제한, 텔레메트리.",
          "[0.27.4 릴리스](https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4) — 배포 파일과 서명 상태, 2026년 12월 9일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[bolt.diy 리뷰](/ko/power-local-llm/bolt-diy-review) — 프롬프트로 앱을 만드는 오픈 소스 도구.",
          "[Dyad 리뷰](/ko/power-local-llm/dyad-review) — 로컬·클라우드 모델용 데스크톱 앱 제작 도구.",
          "[Presenton 리뷰](/ko/power-local-llm/presenton-review) — 직접 호스팅할 수 있는 발표 자료 생성기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
