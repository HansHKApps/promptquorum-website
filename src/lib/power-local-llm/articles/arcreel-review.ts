// ArcReel Review: open-source AI video workspace (arc-reel.com, github.com/ArcReel/ArcReel)
// Slug: arcreel-review
// Companion to: comfyui-review, moneyprinterturbo-review, short-video-factory-review
// Sources (read 2026-12-25, no hands-on testing): arc-reel.com/en + /en/privacy, GitHub README, releases, NOTICE, SECURITY.md,
// docs sources in the repo (getting-started, deployment, providers, comfyui, faq), GitHub API. No impressum found, no HQ flag.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://arc-reel.com/en/",
    nugget: {
      angle: "an agent takes a story to an edited short video",
      fact: "ArcReel lets an AI agent orchestrate scripting, assets, storyboarding and editing, and the creator can review, edit or regenerate any stage.",
      sourceUrl: "https://github.com/ArcReel/ArcReel",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "ArcReel Review: AI Agent Turns Stories Into Short Videos",
    seoTitle: "ArcReel Review: AI Agent Turns Stories Into Short Videos",
    intro: "ArcReel is an open-source workspace that turns a novel, a script, product material or an idea into short videos with the help of an AI agent. The app runs on your own computer or server, and its standard setup sends the generation work to outside model services.",
    metaDescription: "ArcReel review: an AI agent takes a novel, script or product photos to an edited short video, and you redo any stage. Setup, ComfyUI, costs and hardware.",
    twitterDescription: "ArcReel review: an AI agent takes a novel, script or product photos to an edited short video, and you redo any stage. Setup, ComfyUI, costs and hardware.",
    audience: "Creators who want to know what ArcReel runs on their own machine, what it sends to outside model services and what that can cost.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ArcReel review",
    targetKeywords: [
      "arcreel review",
      "arcreel",
      "arcreel desktop",
      "arcreel comfyui",
      "ai video agent open source",
      "novel to video ai",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel is an open-source AI video workspace where an agent takes a novel, script or product photos to an edited short video, and you can review and redo every stage.** **By default the text, image, video and voice models are remote services that can bill you; a local graphics card is used only if you connect a local model service.**",
    quickAnswerTop: {
      en: {
        question: "Does ArcReel generate video on your own computer?",
        answer: "Not by default. The project stores your work locally, while its guide says the standard workflow calls remote model APIs. An agent still takes your story to an edited short video, stage by stage.",
        bullets: [
          "Desktop beta for Apple Silicon Macs and 64-bit Windows.",
          "ComfyUI workflows can serve as image or video endpoints.",
          "Anonymous diagnostics are switched on until you turn them off."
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
        label: "Before You Install ArcReel",
        anchor: "before-you-install"
      },
      {
        label: "What Is ArcReel?",
        anchor: "what-is-arcreel"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "ArcReel is an open-source studio in which an AI agent plans a short video and you review each stage before the final cut."
          },
          {
            type: "plain-terms",
            text: "You give it a story or product pictures, it drafts the script and shots, and outside AI services usually draw the pictures and video."
          }
        ],
        items: [
          "Latest release: 1.2.0, dated 29 December 2026; the repository had commits on 1 January 2027.",
          "The maker lists three kinds of project: narration, drama and advertising.",
          "An agent can handle script, assets, storyboard and editing, and each stage can be edited or redone.",
          "Finished work exports as MP4 or as a draft for the mainland China edition of Jianying.",
          "Local generation is possible through a ComfyUI service that you set up yourself."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project’s own pages, read on 1 January 2027. PromptQuorum has not installed or tested ArcReel."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install ArcReel",
        content: "**Four things to settle before you install: model costs, the unsigned Windows installer, diagnostics and network exposure.**",
        items: [
          "Cost: the [getting-started guide](https://docs.arc-reel.com/en/guide/getting-started) says text, image, video and narration calls can incur charges. ArcReel shows an estimate before you submit and keeps usage records.",
          "Windows: according to the guide, the installer is currently unsigned, so SmartScreen may warn you. The macOS app is signed and notarized.",
          "Diagnostics: the [privacy policy](https://arc-reel.com/en/privacy/) says desktop and self-hosted installs send anonymous usage and error reports by default. Setting `DO_NOT_TRACK=1` disables them, per the [deployment guide](https://docs.arc-reel.com/en/ops/deployment).",
          "Network: the same guide says the default Docker Compose file publishes port 1241 on all network interfaces. The project says direct exposure to the internet is not supported.",
          "Alternatives: [ComfyUI](/power-local-llm/comfyui-review) if you want to build the generation pipeline on your own GPU yourself."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "What Is ArcReel?",
        content: [
          "**ArcReel is a web-style studio, packaged as a desktop app or a Docker service, that carries a video project from source text to final cut.** You keep character, look, scene, prop and product references and reuse them across shots, compare several takes and restore earlier versions.",
          "The embedded agent can run on an API provider, a custom local command-line agent, or an optional sign-in with a Claude Code, Codex or Antigravity subscription; check your provider’s terms before using a subscription this way. Outside clients can also connect through the `/mcp` endpoint."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The desktop installers are on the project site and on GitHub Releases; Docker covers Linux, Intel Macs and servers.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "macOS",
            Details: "`.dmg` for Apple Silicon only, beta: [download](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Windows",
            Details: "x64 setup `.exe`, beta: [download](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Docker",
            Details: "[Compose files and steps](https://docs.arc-reel.com/en/guide/getting-started), at least 2 GB free memory"
          },
          {
            Option: "Price",
            Details: "Free software; model calls billed by your providers"
          },
          {
            Option: "Website",
            Details: "[arc-reel.com](https://arc-reel.com)"
          },
          {
            Option: "Privacy policy",
            Details: "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            Option: "Source code",
            Details: "[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 with added attribution terms"
          }
        ],
        note: "The latest release is [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0), dated 29 December 2026, with a SHA256SUMS file to check installers. The [NOTICE file](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) adds attribution duties for modified versions, and the maker offers a separate commercial licence."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: "**From install to first clip takes five steps (getting-started guide).**",
        numberedItems: [
          "Install the desktop app, or for Docker run `git clone https://github.com/ArcReel/ArcReel.git`, then `cp .env.example .env` in `ArcReel/deploy` and `docker compose up -d`.",
          "For Docker, open `http://localhost:1241` and sign in as `admin` with the password in `.env`.",
          "Under Settings → Providers & Models, add an API key and pick default models.",
          "Under Settings → Agent → My Agents, check the creative agent; the desktop app bundles the Pi harness.",
          "Create a project, generate one storyboard frame and one video, and check the cost estimate before batching."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**Cloud model APIs need no local GPU, per the guide.**",
        items: [
          "Desktop beta: macOS on Apple Silicon (arm64, not Intel) or 64-bit Windows; no Docker needed.",
          "Docker: Linux, macOS or Windows (WSL2 or Docker Desktop), at least 2 GB free memory recommended.",
          "Downloads: about 321 MB for the macOS `.dmg` and 312 MB for the Windows `.exe` in 1.2.0.",
          "Network access to your providers and disk space for media and backups.",
          "With ComfyUI, your hardware has to carry the models in your workflow."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Local generation goes through ComfyUI, which you run yourself.**",
        items: [
          "ArcReel talks to ComfyUI over HTTP, on the same machine or another one.",
          "Import a workflow that already runs, as **Export (API)** JSON, and bind the prompt and output nodes.",
          "Custom providers accept a base URL with OpenAI, Anthropic or Gemini compatible model discovery."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: "**The studio covers script, assets, storyboard and editing.**",
        items: [
          "**Two ways to make shots.** Storyboard-to-video or reference-to-video, with voiceover generated alongside.",
          "**Timeline editor.** Arrange multi-track cuts inside the studio before export.",
          "**Approval levels.** The embedded agent’s permissions are configurable; external MCP hosts apply their own.",
          "**ComfyUI as a local engine.** You import an API-format workflow that already runs in [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) and map its nodes. Your hardware then has to carry the models that workflow uses.",
          "**Other endpoints.** Custom providers take a base URL, so a service you run yourself can be added if it speaks a supported protocol.",
          "**Candidate scoring.** Since 1.2.0, a decision model you configure can score takes and mark one as the automatic pick; a manual choice takes priority.",
          "**Phone layout.** The 1.2.0 release notes describe a browser layout for narrow screens.",
          "**Export.** MP4 or a Jianying draft; the project says CapCut compatibility is yet to be verified."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Three kinds of project cover the usual jobs.**",
        items: [
          "Upload a novel or screenplay as `.txt`, `.md`, `.docx`, `.epub` or `.pdf` and split it into episodes.",
          "Start an ad from product material; ad projects have one episode.",
          "Start from a one-line idea, which needs a configured agent.",
          "Drive it from an outside client through the `/mcp` endpoint."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points the FAQ and guides warn about.**",
        items: [
          "Importing ComfyUI’s canvas **Export** file: only **Export (API)** works.",
          "Pasting a relay key into a built-in vendor card; use a custom provider.",
          "Trusting “Test connection”: it makes no paid generation call, so generation can still fail.",
          "Changing `AUTH_PASSWORD` and only restarting; recreate with `docker compose up -d --force-recreate`.",
          "Picking the wrong content or generation mode: both are locked after creation."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "Creators who want an agent to draft a multi-shot video but approve the steps themselves.",
          "People already paying for image and video APIs who want one place to manage references and takes.",
          "ComfyUI users who want script and storyboard tooling around their own workflows."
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
            App: "[ComfyUI](/power-local-llm/comfyui-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / GPL 3.0",
            "Key difference": "A node editor that runs the models itself; no script or agent layer is its focus"
          },
          {
            App: "[MoneyPrinterTurbo](/power-local-llm/moneyprinterturbo-review)",
            Platforms: "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free / MIT",
            "Key difference": "Turns a topic into a narrated short clip with less manual control"
          },
          {
            App: "[AI Short Video Factory](/power-local-llm/short-video-factory-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Builds shorts from your own video clips plus script and voice-over"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I use ArcReel without any paid service?",
            a: "Only if every step you need has a local or free provider. The documentation shows ComfyUI for images and video, but does not promise a fully offline pipeline."
          },
          {
            q: "Where does the desktop app keep projects?",
            a: "In `~/Library/Application Support/ArcReel/data` on macOS and `%LOCALAPPDATA%\\ArcReel\\data` on Windows, according to the guide."
          },
          {
            q: "Can a team share one instance?",
            a: "The security policy says instances shared by users who do not trust each other are unsupported, because there is no per-user access control."
          },
          {
            q: "What happens to my prompts and media?",
            a: "The privacy policy says project files and keys stay on your device or configured storage, and that model requests go straight to the providers you choose."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ArcReel suits creators who want a structured, reviewable path from story to short video and accept that the heavy generation usually happens at a paid provider. It is a young desktop beta with an unsigned Windows build. For work that must stay on your own hardware, plan on building the ComfyUI side first and check every provider setting."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — product page, read 25 December 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, releases, NOTICE and security policy, read 25 December 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — install and cost notes",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, ports and environment variables",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — local workflow connection",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — data handling and diagnostics"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ComfyUI](/power-local-llm/comfyui-review) — run image and video models on your own GPU.",
          "[MoneyPrinterTurbo](/power-local-llm/moneyprinterturbo-review) — automated narrated short videos.",
          "[AI Short Video Factory](/power-local-llm/short-video-factory-review) — shorts assembled from your own clips.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "ArcReel Review: AI Agent Turns Stories Into Short Videos",
      description: "ArcReel review: an AI agent takes a novel, script or product photos to an edited short video, and you redo any stage. Setup, ComfyUI, costs and hardware.",
      url: "https://www.promptquorum.com/power-local-llm/arcreel-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Creators evaluating a self-run AI video workspace"
      },
      about: [
        {
          "@type": "Thing",
          name: "ArcReel"
        },
        {
          "@type": "Thing",
          name: "AI video creation"
        },
        {
          "@type": "Thing",
          name: "ComfyUI"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/arcreel-review"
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
          name: "ArcReel Review",
          item: "https://www.promptquorum.com/power-local-llm/arcreel-review"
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
    theme: "Image & Video Generation",
    title: "ArcReel Review: KI-Agent macht aus Stoffen Kurzvideos",
    seoTitle: "ArcReel Review: KI-Agent macht aus Stoffen Kurzvideos",
    intro: "ArcReel ist ein quelloffener Arbeitsbereich, der mit Hilfe eines KI-Agenten aus einem Roman, einem Drehbuch, Produktmaterial oder einer Idee kurze Videos macht. Die Anwendung läuft auf Ihrem eigenen Rechner oder Server, das Standard-Setup schickt die Erzeugung an externe Modelldienste.",
    metaDescription: "ArcReel Review: Ein KI-Agent führt Roman, Skript oder Produktfotos zum geschnittenen Kurzvideo, jede Stufe bleibt änderbar. Setup, ComfyUI und Kosten.",
    twitterDescription: "ArcReel Review: Ein KI-Agent führt Roman, Skript oder Produktfotos zum geschnittenen Kurzvideo, jede Stufe bleibt änderbar. Setup, ComfyUI und Kosten.",
    audience: "Kreative, die wissen wollen, was ArcReel auf dem eigenen Rechner ausführt, was an externe Modelldienste geht und was das kosten kann.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ArcReel Review",
    targetKeywords: [
      "arcreel review",
      "arcreel",
      "arcreel desktop",
      "arcreel comfyui",
      "ki video agent open source",
      "roman zu video ki",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel ist eine quelloffene KI-Videowerkstatt: Ein Agent führt Roman, Drehbuch oder Produktfotos zum geschnittenen Kurzvideo, und Sie können jede Stufe prüfen und neu erzeugen.** **Standardmäßig sind die Text-, Bild-, Video- und Sprachmodelle externe Dienste, die abrechnen können; eine eigene Grafikkarte zählt erst, wenn Sie einen lokalen Modelldienst anbinden.**",
    quickAnswerTop: {
      de: {
        question: "Erzeugt ArcReel Videos auf dem eigenen Rechner?",
        answer: "Nicht in der Voreinstellung. Das Projekt speichert Ihre Arbeit lokal, der Standardablauf ruft laut Anleitung aber externe Modell-APIs auf. Ein Agent führt Ihre Geschichte trotzdem Stufe für Stufe zum geschnittenen Kurzvideo.",
        bullets: [
          "Desktop-Beta für Macs mit Apple Silicon und 64-Bit-Windows.",
          "ComfyUI-Workflows können als Bild- oder Video-Endpunkt dienen.",
          "Anonyme Diagnosedaten sind aktiv, bis Sie sie abschalten."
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
        label: "Bevor Sie ArcReel installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist ArcReel?",
        anchor: "what-is-arcreel"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Einrichtung in Schritten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen es geeignet ist",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen und Konkurrenten",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
            text: "ArcReel ist ein quelloffenes Studio, in dem ein KI-Agent ein kurzes Video plant und Sie jede Stufe vor dem Schnitt prüfen."
          },
          {
            type: "plain-terms",
            text: "Sie liefern eine Geschichte oder Produktbilder, ArcReel entwirft Text und Einstellungen, und meist erzeugen externe KI-Dienste die Bilder und Videos."
          }
        ],
        items: [
          "Neueste Version: 1.2.0 vom 29. Dezember 2026; im Repository gab es am 1. Januar 2027 Commits.",
          "Der Anbieter nennt drei Projektarten: Erzählvideo, Drama und Werbung.",
          "Ein Agent kann Drehbuch, Material, Storyboard und Schnitt übernehmen; jede Stufe lässt sich ändern oder neu erzeugen.",
          "Ergebnisse werden als MP4 oder als Entwurf für die festlandchinesische Ausgabe von Jianying exportiert.",
          "Lokale Erzeugung geht über einen ComfyUI-Dienst, den Sie selbst einrichten."
        ],
        callouts: [
          {
            type: "note",
            text: "Stand der Projektseiten am 1. Januar 2027. PromptQuorum hat ArcReel weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie ArcReel installieren",
        content: "**Vier Punkte vor der Installation: Modellkosten, der unsignierte Windows-Installer, Diagnosedaten und die Netzwerkfreigabe.**",
        items: [
          "Kosten: Laut [Einstiegsanleitung](https://docs.arc-reel.com/en/guide/getting-started) können Aufrufe für Text, Bild, Video und Vertonung Gebühren verursachen. Vor dem Absenden zeigt ArcReel eine Schätzung und führt Nutzungsprotokolle.",
          "Windows: Laut Anleitung ist der Installer derzeit nicht signiert, SmartScreen kann also warnen. Die macOS-App ist signiert und notarisiert.",
          "Diagnose: Laut [Datenschutzerklärung](https://arc-reel.com/en/privacy/) senden Desktop- und selbst gehostete Installationen standardmäßig anonyme Nutzungs- und Fehlerberichte. `DO_NOT_TRACK=1` schaltet sie laut [Betriebsanleitung](https://docs.arc-reel.com/en/ops/deployment) ab.",
          "Netzwerk: Dieselbe Anleitung sagt, dass die Standard-Compose-Datei Port 1241 auf allen Netzwerkschnittstellen öffnet. Direkter Betrieb im Internet wird laut Projekt nicht unterstützt.",
          "Alternative: [ComfyUI](/de/power-local-llm/comfyui-review), wenn Sie die Erzeugung auf der eigenen GPU selbst aufbauen wollen."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "Was ist ArcReel?",
        content: [
          "**ArcReel ist ein browserartiges Studio, verpackt als Desktop-App oder Docker-Dienst, das ein Videoprojekt vom Ausgangstext bis zum fertigen Schnitt führt.** Referenzen zu Figuren, Looks, Szenen, Requisiten und Produkten lassen sich über Einstellungen hinweg wiederverwenden, Varianten vergleichen und ältere Stände zurückholen.",
          "Der eingebaute Agent kann über einen API-Anbieter, ein eigenes lokales Kommandozeilenprogramm oder optional über die Anmeldung mit einem Claude-Code-, Codex- oder Antigravity-Abo laufen; prüfen Sie vorher die Bedingungen Ihres Anbieters. Externe Clients verbinden sich über den Endpunkt `/mcp`."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die Desktop-Installer gibt es auf der Projektseite und bei GitHub Releases; Docker deckt Linux, Intel-Macs und Server ab.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "macOS",
            Details: "`.dmg` nur für Apple Silicon, Beta: [Download](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Windows",
            Details: "Setup-`.exe` (x64), Beta: [Download](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Docker",
            Details: "[Compose-Dateien und Schritte](https://docs.arc-reel.com/en/guide/getting-started), mindestens 2 GB freier Speicher"
          },
          {
            Option: "Preis",
            Details: "Software kostenlos; Modellaufrufe rechnet Ihr Anbieter ab"
          },
          {
            Option: "Website",
            Details: "[arc-reel.com](https://arc-reel.com)"
          },
          {
            Option: "Datenschutz",
            Details: "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            Option: "Quellcode",
            Details: "[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 mit Zusatzklauseln zur Namensnennung"
          }
        ],
        note: "Neueste Version ist [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0) vom 29. Dezember 2026, mit SHA256SUMS-Datei zur Prüfung der Installer. Die [NOTICE-Datei](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) ergänzt Nennungspflichten für veränderte Versionen; der Anbieter vergibt auch eine gesonderte kommerzielle Lizenz."
      },
      setup: {
        id: "setup",
        title: "Einrichtung in Schritten",
        content: "**Von der Installation zum ersten Clip sind es fünf Schritte (Anleitung „Getting started“).**",
        numberedItems: [
          "Desktop-App installieren, oder für Docker `git clone https://github.com/ArcReel/ArcReel.git` ausführen, dann in `ArcReel/deploy` `cp .env.example .env` und `docker compose up -d`.",
          "Bei Docker `http://localhost:1241` öffnen und als `admin` mit dem Passwort aus `.env` anmelden.",
          "Unter Settings → Providers & Models einen API-Schlüssel eintragen und Standardmodelle wählen.",
          "Unter Settings → Agent → My Agents den Kreativ-Agenten prüfen; die Desktop-App bringt den Pi-Harness mit.",
          "Projekt anlegen, ein Storyboard-Bild und ein Video erzeugen und vor dem Stapellauf die Kostenschätzung prüfen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        content: "**Für Cloud-Modell-APIs ist laut Anleitung keine eigene GPU nötig.**",
        items: [
          "Desktop-Beta: macOS mit Apple Silicon (arm64, nicht Intel) oder 64-Bit-Windows; ohne Docker.",
          "Docker: Linux, macOS oder Windows (WSL2 oder Docker Desktop), mindestens 2 GB freier Arbeitsspeicher empfohlen.",
          "Download: rund 321 MB für das macOS-`.dmg` und 312 MB für die Windows-`.exe` in 1.2.0.",
          "Netzzugang zu den Anbietern und Speicherplatz für Medien und Sicherungen.",
          "Mit ComfyUI muss Ihre Hardware die Modelle Ihres Workflows tragen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Lokal erzeugt wird über ComfyUI, das Sie selbst betreiben.**",
        items: [
          "ArcReel spricht ComfyUI per HTTP an, auf demselben oder einem anderen Rechner.",
          "Einen lauffähigen Workflow als **Export (API)**-JSON importieren und Prompt- und Ausgabeknoten zuordnen.",
          "Eigene Anbieter nehmen eine Basis-URL mit OpenAI-, Anthropic- oder Gemini-kompatibler Modellerkennung."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: "**Das Studio deckt Skript, Material, Storyboard und Schnitt ab.**",
        items: [
          "**Zwei Wege zur Einstellung.** Vom Storyboard zum Video oder von Referenzen zum Video, mit passender Vertonung.",
          "**Zeitleisten-Editor.** Mehrspuriger Schnitt im Studio vor dem Export.",
          "**Freigabestufen.** Die Rechte des eingebauten Agenten sind einstellbar; externe MCP-Hosts regeln das selbst.",
          "**ComfyUI als lokale Engine.** Sie importieren einen Workflow im API-Format, der bereits in [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) läuft, und ordnen seine Knoten zu. Ihre Hardware muss dann die verwendeten Modelle tragen.",
          "**Weitere Endpunkte.** Eigene Anbieter erhalten eine Basis-URL; so lässt sich auch ein selbst betriebener Dienst mit unterstütztem Protokoll eintragen.",
          "**Bewertung von Varianten.** Seit 1.2.0 kann ein von Ihnen eingerichtetes Entscheidungsmodell Takes bewerten und eine automatische Wahl markieren; Ihre manuelle Wahl hat Vorrang.",
          "**Handy-Ansicht.** Die Versionshinweise zu 1.2.0 beschreiben eine Browser-Ansicht für schmale Bildschirme.",
          "**Export.** MP4 oder Jianying-Entwurf; laut Projekt ist die CapCut-Kompatibilität noch nicht bestätigt."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Drei Projektarten decken die üblichen Aufgaben ab.**",
        items: [
          "Roman oder Drehbuch als `.txt`, `.md`, `.docx`, `.epub` oder `.pdf` hochladen und in Folgen teilen.",
          "Werbespot aus Produktmaterial starten; Werbeprojekte haben eine Folge.",
          "Mit einer Ein-Satz-Idee beginnen; dafür braucht es einen eingerichteten Agenten.",
          "Von externen Clients über den `/mcp`-Endpunkt steuern."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Davor warnen FAQ und Anleitungen.**",
        items: [
          "Die Canvas-Datei **Export** aus ComfyUI importieren: Nur **Export (API)** funktioniert.",
          "Einen Relay-Schlüssel in eine fest eingebaute Anbieterkarte kopieren; dafür gibt es eigene Anbieter.",
          "Sich auf „Test connection“ verlassen: Es löst keine kostenpflichtige Erzeugung aus, sie kann trotzdem scheitern.",
          "`AUTH_PASSWORD` ändern und nur neu starten; mit `docker compose up -d --force-recreate` neu erstellen.",
          "Falschen Inhalts- oder Erzeugungsmodus wählen: Beide sind nach dem Anlegen fest."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es geeignet ist",
        items: [
          "Kreative, die einen Agenten Videos mit vielen Einstellungen entwerfen lassen und die Schritte selbst freigeben.",
          "Wer bereits für Bild- und Video-APIs zahlt und Referenzen und Varianten an einem Ort verwalten will.",
          "ComfyUI-Nutzer, die Drehbuch- und Storyboard-Werkzeuge um eigene Workflows herum suchen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen und Konkurrenten",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[ComfyUI](/de/power-local-llm/comfyui-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL 3.0",
            "Wichtigster Unterschied": "Knoteneditor, der die Modelle selbst ausführt; Drehbuch und Agent stehen nicht im Mittelpunkt"
          },
          {
            App: "[MoneyPrinterTurbo](/de/power-local-llm/moneyprinterturbo-review)",
            Plattformen: "Mac, Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Macht aus einem Thema ein vertontes Kurzvideo mit weniger Handarbeit"
          },
          {
            App: "[AI Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Baut Kurzvideos aus eigenen Clips mit Skript und Sprecher"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Geht ArcReel ganz ohne Bezahldienst?",
            a: "Nur wenn jeder benötigte Schritt einen lokalen oder kostenlosen Anbieter hat. Die Dokumentation zeigt ComfyUI für Bild und Video, verspricht aber keinen vollständig lokalen Ablauf."
          },
          {
            q: "Wo speichert die Desktop-App Projekte?",
            a: "Laut Anleitung in `~/Library/Application Support/ArcReel/data` (macOS) und `%LOCALAPPDATA%\\ArcReel\\data` (Windows)."
          },
          {
            q: "Kann ein Team eine Instanz teilen?",
            a: "Laut Sicherheitsrichtlinie werden Instanzen für Nutzer, die einander nicht vertrauen, nicht unterstützt, weil es keine Rechtetrennung je Nutzer gibt."
          },
          {
            q: "Was passiert mit Prompts und Medien?",
            a: "Laut Datenschutzerklärung bleiben Projektdateien und Schlüssel auf Ihrem Gerät oder im eingestellten Speicher; Modellanfragen gehen direkt an die gewählten Anbieter."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "ArcReel passt zu Kreativen, die einen gegliederten, prüfbaren Weg von der Geschichte zum Kurzvideo wollen und akzeptieren, dass die rechenintensive Erzeugung meist bei einem Bezahlanbieter läuft. Die Desktop-App ist eine junge Beta, der Windows-Build unsigniert. Wer auf eigener Hardware bleiben muss, sollte zuerst die ComfyUI-Seite aufbauen und jede Anbietereinstellung prüfen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — Produktseite, gelesen am 25. Dezember 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, Releases, NOTICE und Sicherheitsrichtlinie, gelesen am 25. Dezember 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — Installation und Kostenhinweise",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, Ports und Umgebungsvariablen",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — Anbindung lokaler Workflows",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — Datenverarbeitung und Diagnose"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[ComfyUI](/de/power-local-llm/comfyui-review) — Bild- und Videomodelle auf der eigenen GPU ausführen.",
          "[MoneyPrinterTurbo](/de/power-local-llm/moneyprinterturbo-review) — automatisch vertonte Kurzvideos.",
          "[AI Short Video Factory](/de/power-local-llm/short-video-factory-review) — Kurzvideos aus eigenen Clips.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI."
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
    theme: "Image & Video Generation",
    title: "ArcReel Reseña: un agente de IA crea vídeos cortos",
    seoTitle: "ArcReel Reseña: un agente de IA crea vídeos cortos",
    intro: "ArcReel es un espacio de trabajo de código abierto que, con ayuda de un agente de IA, convierte una novela, un guion, material de producto o una idea en vídeos cortos. La aplicación se ejecuta en tu equipo o servidor, y la configuración estándar envía la generación a servicios externos.",
    metaDescription: "Reseña de ArcReel: un agente de IA lleva novela, guion o fotos de producto hasta un vídeo corto montado y puedes rehacer cada fase. Instalación y costes.",
    twitterDescription: "Reseña de ArcReel: un agente de IA lleva novela, guion o fotos de producto hasta un vídeo corto montado y puedes rehacer cada fase. Instalación y costes.",
    audience: "Creadores que quieren saber qué ejecuta ArcReel en su equipo, qué envía a servicios externos y cuánto puede costar.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña ArcReel",
    targetKeywords: [
      "arcreel",
      "arcreel reseña",
      "arcreel escritorio",
      "arcreel comfyui",
      "agente de video ia open source",
      "novela a video ia",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel es un estudio de vídeo con IA de código abierto: un agente lleva una novela, un guion o fotos de producto hasta un vídeo corto montado, y puedes revisar y rehacer cada fase.** **Por defecto, los modelos de texto, imagen, vídeo y voz son servicios remotos que pueden cobrarte; tu tarjeta gráfica solo cuenta si conectas un servicio de modelos local.**",
    quickAnswerTop: {
      es: {
        question: "¿ArcReel genera los vídeos en tu propio equipo?",
        answer: "No de forma predeterminada. El proyecto guarda tu trabajo en local, pero su guía dice que el flujo estándar llama a APIs de modelos remotas. Aun así, un agente lleva tu historia hasta un vídeo corto montado, fase a fase.",
        bullets: [
          "Aplicación de escritorio en beta para Mac con Apple Silicon y Windows de 64 bits.",
          "Los flujos de ComfyUI pueden actuar como endpoint de imagen o vídeo.",
          "El diagnóstico anónimo está activado hasta que lo desactives."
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
        label: "Antes de instalar ArcReel",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es ArcReel?",
        anchor: "what-is-arcreel"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "ArcReel es un estudio de código abierto donde un agente de IA planifica un vídeo corto y tú revisas cada fase antes del montaje."
          },
          {
            type: "plain-terms",
            text: "Le das una historia o fotos de producto, redacta el guion y los planos, y normalmente servicios de IA externos crean las imágenes y el vídeo."
          }
        ],
        items: [
          "Última versión: 1.2.0, del 29 de diciembre de 2026; el repositorio tuvo commits el 1 de enero de 2027.",
          "El proyecto enumera tres tipos: narración, ficción dramatizada y publicidad.",
          "Un agente puede encargarse de guion, recursos, storyboard y montaje; cada fase se puede editar o repetir.",
          "El resultado se exporta como MP4 o como borrador para la edición de China continental de Jianying.",
          "La generación local es posible mediante un servicio ComfyUI que configuras tú."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en las páginas del proyecto leídas el 1 de enero de 2027. PromptQuorum no ha instalado ni probado ArcReel."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar ArcReel",
        content: "**Cuatro puntos antes de instalar: coste de los modelos, instalador de Windows sin firmar, diagnóstico y exposición en red.**",
        items: [
          "Coste: la [guía de inicio](https://docs.arc-reel.com/en/guide/getting-started) indica que las llamadas de texto, imagen, vídeo y narración pueden generar cargos. ArcReel muestra una estimación antes de enviar y guarda registros de uso.",
          "Windows: según la guía, el instalador aún no está firmado, así que SmartScreen puede avisar. La app de macOS está firmada y notarizada.",
          "Diagnóstico: la [política de privacidad](https://arc-reel.com/en/privacy/) dice que las instalaciones de escritorio y autoalojadas envían por defecto informes anónimos de uso y errores. `DO_NOT_TRACK=1` los desactiva, según la [guía de despliegue](https://docs.arc-reel.com/en/ops/deployment).",
          "Red: la misma guía explica que el Compose por defecto publica el puerto 1241 en todas las interfaces. El proyecto no admite exponerlo directamente a internet.",
          "Alternativa: [ComfyUI](/es/power-local-llm/comfyui-review) si quieres construir tú la generación en tu propia GPU."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "¿Qué es ArcReel?",
        content: [
          "**ArcReel es un estudio con interfaz web, empaquetado como aplicación de escritorio o servicio Docker, que lleva un proyecto de vídeo desde el texto de partida hasta el montaje final.** Guarda referencias de personajes, estilismo, escenas, objetos y productos para reutilizarlas entre planos, comparar tomas y recuperar versiones anteriores.",
          "El agente integrado puede funcionar con un proveedor de API, un agente local de línea de comandos o, de forma opcional, con el inicio de sesión de una suscripción a Claude Code, Codex o Antigravity; revisa antes las condiciones de tu proveedor. También admite clientes externos por el endpoint `/mcp`."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Los instaladores de escritorio están en la web del proyecto y en GitHub Releases; Docker cubre Linux, Mac con Intel y servidores.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "macOS",
            Detalles: "`.dmg` solo para Apple Silicon, beta: [descargar](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "Opción": "Windows",
            Detalles: "Instalador `.exe` x64, beta: [descargar](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "Opción": "Docker",
            Detalles: "[Archivos Compose y pasos](https://docs.arc-reel.com/en/guide/getting-started), al menos 2 GB de memoria libre"
          },
          {
            "Opción": "Precio",
            Detalles: "Software gratuito; los proveedores cobran los modelos"
          },
          {
            "Opción": "Web",
            Detalles: "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 con cláusulas de atribución"
          }
        ],
        note: "La versión más reciente es la [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0), del 29 de diciembre de 2026, con un archivo SHA256SUMS para comprobar los instaladores. El [archivo NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) añade deberes de atribución para versiones modificadas y el autor ofrece una licencia comercial aparte."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: "**De la instalación al primer clip hay cinco pasos (guía de inicio).**",
        numberedItems: [
          "Instala la aplicación de escritorio o, con Docker, ejecuta `git clone https://github.com/ArcReel/ArcReel.git`, luego `cp .env.example .env` en `ArcReel/deploy` y `docker compose up -d`.",
          "Con Docker, abre `http://localhost:1241` y entra como `admin` con la contraseña de `.env`.",
          "En Settings → Providers & Models añade una clave de API y elige los modelos por defecto.",
          "En Settings → Agent → My Agents revisa el agente creativo; la aplicación de escritorio incluye el arnés Pi.",
          "Crea un proyecto, genera un fotograma de storyboard y un vídeo, y mira la estimación de coste antes de lanzar lotes."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**Según la guía, las API de modelos en la nube no necesitan GPU local.**",
        items: [
          "Beta de escritorio: macOS en Apple Silicon (arm64, no Intel) o Windows de 64 bits; sin Docker.",
          "Docker: Linux, macOS o Windows (WSL2 o Docker Desktop), se recomiendan al menos 2 GB de memoria libre.",
          "Descargas: unos 321 MB el `.dmg` de macOS y 312 MB el `.exe` de Windows en la 1.2.0.",
          "Acceso de red a los proveedores y disco para medios y copias de seguridad.",
          "Con ComfyUI, tu hardware debe cargar los modelos del flujo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**La generación local pasa por ComfyUI, que ejecutas tú.**",
        items: [
          "ArcReel habla con ComfyUI por HTTP, en el mismo equipo o en otro.",
          "Importa un flujo que ya funcione como JSON **Export (API)** y enlaza los nodos de prompt y salida.",
          "Los proveedores personalizados admiten una URL base con detección de modelos compatible con OpenAI, Anthropic o Gemini."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: "**El estudio cubre guion, recursos, storyboard y montaje.**",
        items: [
          "**Dos formas de crear planos.** De storyboard a vídeo o de referencias a vídeo, con voz en off.",
          "**Editor de línea de tiempo.** Montaje multipista dentro del estudio antes de exportar.",
          "**Niveles de aprobación.** Los permisos del agente integrado son configurables; los hosts MCP externos aplican los suyos.",
          "**ComfyUI como motor local.** Importas un flujo en formato API que ya funcione en [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) y asignas sus nodos. Tu hardware tendrá que soportar los modelos que use.",
          "**Otros endpoints.** Los proveedores personalizados admiten una URL base, así que puedes añadir un servicio propio si usa un protocolo compatible.",
          "**Puntuación de variantes.** Desde la 1.2.0, un modelo de decisión que configures puede puntuar las tomas y marcar una elección automática; tu elección manual tiene prioridad.",
          "**Vista para móvil.** Las notas de la 1.2.0 describen un diseño de navegador para pantallas estrechas.",
          "**Exportación.** MP4 o borrador de Jianying; según el proyecto, la compatibilidad con CapCut está por verificar."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Tres tipos de proyecto cubren lo habitual.**",
        items: [
          "Sube una novela o guion en `.txt`, `.md`, `.docx`, `.epub` o `.pdf` y divídelo en episodios.",
          "Crea un anuncio a partir de material de producto; tiene un solo episodio.",
          "Empieza con una idea de una línea, con un agente configurado.",
          "Manéjalo desde un cliente externo por el endpoint `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Avisos de las preguntas frecuentes y las guías.**",
        items: [
          "Importar el archivo **Export** del lienzo de ComfyUI: solo sirve **Export (API)**.",
          "Pegar la clave de un intermediario en una tarjeta de proveedor integrada; crea un proveedor personalizado.",
          "Fiarse de “Test connection”: no hace una generación de pago, así que esta aún puede fallar.",
          "Cambiar `AUTH_PASSWORD` y solo reiniciar; recrea con `docker compose up -d --force-recreate`.",
          "Elegir mal el modo de contenido o de generación: ambos quedan fijos al crear."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "Creadores que quieren que un agente proponga vídeos de varios planos y aprobar ellos los pasos.",
          "Quien ya paga APIs de imagen y vídeo y quiere gestionar referencias y tomas en un solo sitio.",
          "Usuarios de ComfyUI que buscan guion y storyboard alrededor de sus propios flujos."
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
            App: "[ComfyUI](/es/power-local-llm/comfyui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL 3.0",
            "Diferencia clave": "Editor de nodos que ejecuta él los modelos; el guion y el agente no son su foco"
          },
          {
            App: "[MoneyPrinterTurbo](/es/power-local-llm/moneyprinterturbo-review)",
            Plataformas: "Mac, Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Convierte un tema en un corto narrado con menos control manual"
          },
          {
            App: "[AI Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Monta cortos con tus propios clips, guion y locución"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo usar ArcReel sin ningún servicio de pago?",
            a: "Solo si cada paso que necesitas tiene un proveedor local o gratuito. La documentación muestra ComfyUI para imagen y vídeo, pero no promete un flujo totalmente sin conexión."
          },
          {
            q: "¿Dónde guarda los proyectos la app de escritorio?",
            a: "Según la guía, en `~/Library/Application Support/ArcReel/data` en macOS y en `%LOCALAPPDATA%\\ArcReel\\data` en Windows."
          },
          {
            q: "¿Puede un equipo compartir una instancia?",
            a: "La política de seguridad dice que no se admiten instancias compartidas por usuarios que no confían entre sí, porque no hay control de acceso por usuario."
          },
          {
            q: "¿Qué pasa con mis prompts y archivos?",
            a: "La política de privacidad afirma que archivos y claves permanecen en tu dispositivo o almacenamiento configurado y que las peticiones van directas a los proveedores que elijas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "ArcReel encaja con creadores que quieren un camino ordenado y revisable desde la historia hasta el corto y aceptan que la generación pesada suele ocurrir en un proveedor de pago. El escritorio es una beta reciente y la versión de Windows no está firmada. Si el trabajo debe quedarse en tu hardware, monta primero la parte de ComfyUI y revisa cada ajuste de proveedor."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — página del producto, leída el 25 de diciembre de 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versiones, NOTICE y política de seguridad, leídos el 25 de diciembre de 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — instalación y costes",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, puertos y variables de entorno",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — conexión de flujos locales",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — tratamiento de datos y diagnóstico"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[ComfyUI](/es/power-local-llm/comfyui-review) — ejecutar modelos de imagen y vídeo en tu GPU.",
          "[MoneyPrinterTurbo](/es/power-local-llm/moneyprinterturbo-review) — vídeos cortos narrados automáticos.",
          "[AI Short Video Factory](/es/power-local-llm/short-video-factory-review) — cortos montados con tus clips.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Image & Video Generation",
    title: "ArcReel Avis : un agent IA crée vos courtes vidéos",
    seoTitle: "ArcReel Avis : un agent IA crée vos courtes vidéos",
    intro: "ArcReel est un atelier open source qui, avec l’aide d’un agent d’IA, transforme un roman, un scénario, des visuels produit ou une idée en courtes vidéos. L’application tourne sur votre ordinateur ou votre serveur, et la configuration standard confie la génération à des services externes.",
    metaDescription: "Avis ArcReel : un agent IA mène roman, script ou photos produit jusqu’à la courte vidéo montée, chaque étape reste modifiable. Installation et coûts.",
    twitterDescription: "Avis ArcReel : un agent IA mène roman, script ou photos produit jusqu’à la courte vidéo montée, chaque étape reste modifiable. Installation et coûts.",
    audience: "Créateurs qui veulent savoir ce qu’ArcReel exécute chez eux, ce qui part vers des services externes et ce que cela peut coûter.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis ArcReel",
    targetKeywords: [
      "arcreel",
      "avis arcreel",
      "arcreel bureau",
      "arcreel comfyui",
      "agent vidéo ia open source",
      "roman en vidéo ia",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel est un atelier vidéo IA open source : un agent mène un roman, un scénario ou des photos produit jusqu’à une courte vidéo montée, et vous pouvez revoir et refaire chaque étape.** **Par défaut, les modèles de texte, d’image, de vidéo et de voix sont des services distants qui peuvent facturer ; votre carte graphique n’intervient que si vous reliez un service de modèles local.**",
    quickAnswerTop: {
      fr: {
        question: "ArcReel génère-t-il les vidéos sur votre machine ?",
        answer: "Pas par défaut. Le projet conserve votre travail en local, mais son guide indique que le flux standard appelle des API de modèles distantes. Un agent mène tout de même votre histoire jusqu’à la courte vidéo montée, étape par étape.",
        bullets: [
          "Application de bureau en bêta pour Mac Apple Silicon et Windows 64 bits.",
          "Des workflows ComfyUI peuvent servir d’endpoint image ou vidéo.",
          "Les diagnostics anonymes sont actifs tant que vous ne les coupez pas."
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
        label: "Avant d’installer ArcReel",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que ArcReel ?",
        anchor: "what-is-arcreel"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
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
            text: "ArcReel est un studio open source où un agent d’IA prépare une courte vidéo et où vous validez chaque étape avant le montage."
          },
          {
            type: "plain-terms",
            text: "Vous fournissez une histoire ou des photos produit, il rédige le script et les plans, et des services d’IA externes créent en général images et vidéos."
          }
        ],
        items: [
          "Dernière version : 1.2.0, du 29 décembre 2026 ; le dépôt a reçu des commits le 1 janvier 2027.",
          "Le projet cite trois types : narration, fiction dramatique et publicité.",
          "Un agent peut gérer script, ressources, storyboard et montage ; chaque étape reste modifiable.",
          "Le résultat s’exporte en MP4 ou en brouillon pour l’édition de Chine continentale de Jianying.",
          "La génération locale passe par un service ComfyUI que vous installez vous-même."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après les pages du projet lues le 1 janvier 2027. PromptQuorum n’a ni installé ni testé ArcReel."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer ArcReel",
        content: "**Quatre points avant d’installer : coût des modèles, installateur Windows non signé, diagnostics et exposition réseau.**",
        items: [
          "Coût : selon le [guide de démarrage](https://docs.arc-reel.com/en/guide/getting-started), les appels texte, image, vidéo et narration peuvent être facturés. ArcReel affiche une estimation avant envoi et garde un historique d’usage.",
          "Windows : d’après le guide, l’installateur n’est pas signé pour l’instant, SmartScreen peut donc avertir. L’application macOS est signée et notariée.",
          "Diagnostics : la [politique de confidentialité](https://arc-reel.com/en/privacy/) indique que les installations de bureau et auto-hébergées envoient par défaut des rapports anonymes d’usage et d’erreurs. `DO_NOT_TRACK=1` les coupe, selon le [guide de déploiement](https://docs.arc-reel.com/en/ops/deployment).",
          "Réseau : le même guide précise que le Compose par défaut ouvre le port 1241 sur toutes les interfaces. Le projet ne prend pas en charge une exposition directe sur Internet.",
          "Alternative : [ComfyUI](/fr/power-local-llm/comfyui-review) si vous voulez construire vous-même la génération sur votre GPU."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "Qu’est-ce que ArcReel ?",
        content: [
          "**ArcReel est un studio à interface web, livré en application de bureau ou service Docker, qui mène un projet vidéo du texte source au montage final.** Il conserve les références de personnages, de tenues, de décors, d’accessoires et de produits pour les réutiliser d’un plan à l’autre, comparer des prises et revenir en arrière.",
          "L’agent intégré peut s’appuyer sur un fournisseur d’API, un agent local en ligne de commande ou, en option, la connexion d’un abonnement Claude Code, Codex ou Antigravity ; vérifiez d’abord les conditions de votre fournisseur. Des clients externes se connectent via l’endpoint `/mcp`."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Les installateurs sont sur le site du projet et sur GitHub Releases ; Docker couvre Linux, les Mac Intel et les serveurs.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "macOS",
            "Détails": "`.dmg` Apple Silicon uniquement, bêta : [télécharger](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Windows",
            "Détails": "Installateur `.exe` x64, bêta : [télécharger](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            Option: "Docker",
            "Détails": "[Fichiers Compose et étapes](https://docs.arc-reel.com/en/guide/getting-started), au moins 2 Go de mémoire libre"
          },
          {
            Option: "Prix",
            "Détails": "Logiciel gratuit ; modèles facturés par vos fournisseurs"
          },
          {
            Option: "Site web",
            "Détails": "[arc-reel.com](https://arc-reel.com)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            Option: "Code source",
            "Détails": "[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 avec clauses d’attribution"
          }
        ],
        note: "La dernière version est la [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0), du 29 décembre 2026, avec un fichier SHA256SUMS pour vérifier les installateurs. Le [fichier NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) ajoute des obligations d’attribution pour les versions modifiées ; l’auteur propose aussi une licence commerciale."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: "**De l’installation au premier clip, cinq étapes (guide de démarrage).**",
        numberedItems: [
          "Installez l’application de bureau, ou avec Docker lancez `git clone https://github.com/ArcReel/ArcReel.git`, puis `cp .env.example .env` dans `ArcReel/deploy` et `docker compose up -d`.",
          "Avec Docker, ouvrez `http://localhost:1241` et connectez-vous en `admin` avec le mot de passe du fichier `.env`.",
          "Dans Settings → Providers & Models, ajoutez une clé d’API et choisissez les modèles par défaut.",
          "Dans Settings → Agent → My Agents, vérifiez l’agent créatif ; l’application de bureau embarque le harnais Pi.",
          "Créez un projet, générez une image de storyboard et une vidéo, et lisez l’estimation de coût avant de lancer un lot."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: "**Selon le guide, les API de modèles cloud ne demandent aucun GPU local.**",
        items: [
          "Bêta de bureau : macOS Apple Silicon (arm64, pas Intel) ou Windows 64 bits ; sans Docker.",
          "Docker : Linux, macOS ou Windows (WSL2 ou Docker Desktop), au moins 2 Go de mémoire libre conseillés.",
          "Téléchargement : environ 321 Mo pour le `.dmg` macOS et 312 Mo pour le `.exe` Windows en 1.2.0.",
          "Accès réseau aux fournisseurs et espace disque pour les médias et les sauvegardes.",
          "Avec ComfyUI, votre matériel doit porter les modèles du workflow."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**La génération locale passe par ComfyUI, que vous faites tourner.**",
        items: [
          "ArcReel parle à ComfyUI en HTTP, sur la même machine ou une autre.",
          "Importez un workflow qui fonctionne en JSON **Export (API)** et reliez les nœuds de prompt et de sortie.",
          "Les fournisseurs personnalisés acceptent une URL de base avec découverte de modèles compatible OpenAI, Anthropic ou Gemini."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: "**Le studio couvre script, ressources, storyboard et montage.**",
        items: [
          "**Deux façons de produire un plan.** Du storyboard à la vidéo ou des références à la vidéo, avec voix off.",
          "**Éditeur de timeline.** Montage multipiste dans le studio avant export.",
          "**Niveaux de validation.** Les permissions de l’agent intégré se règlent ; les hôtes MCP externes appliquent les leurs.",
          "**ComfyUI comme moteur local.** Vous importez un workflow au format API qui fonctionne déjà dans [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) et associez ses nœuds. Votre matériel doit alors supporter ses modèles.",
          "**Autres endpoints.** Un fournisseur personnalisé accepte une URL de base : un service que vous hébergez peut être ajouté s’il parle un protocole pris en charge.",
          "**Notation des variantes.** Depuis la 1.2.0, un modèle de décision que vous configurez peut noter les prises et marquer un choix automatique ; votre choix manuel prime.",
          "**Affichage mobile.** Les notes de la 1.2.0 décrivent une mise en page navigateur pour écrans étroits.",
          "**Export.** MP4 ou brouillon Jianying ; selon le projet, la compatibilité CapCut reste à vérifier."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Trois types de projet couvrent les usages courants.**",
        items: [
          "Téléversez un roman ou un scénario en `.txt`, `.md`, `.docx`, `.epub` ou `.pdf` et découpez-le en épisodes.",
          "Lancez une publicité à partir de visuels produit ; elle compte un seul épisode.",
          "Partez d’une idée en une ligne, avec un agent configuré.",
          "Pilotez-le depuis un client externe via le point d’accès `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points signalés par la FAQ et les guides.**",
        items: [
          "Importer le fichier **Export** du canevas ComfyUI : seul **Export (API)** fonctionne.",
          "Coller une clé de relais dans une carte de fournisseur intégrée ; créez un fournisseur personnalisé.",
          "Se fier à « Test connection » : aucun appel payant n’est fait, la génération peut encore échouer.",
          "Changer `AUTH_PASSWORD` et seulement redémarrer ; recréez avec `docker compose up -d --force-recreate`.",
          "Se tromper de mode de contenu ou de génération : les deux sont figés après la création."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "Créateurs qui veulent qu’un agent propose une vidéo à plusieurs plans tout en validant eux-mêmes les étapes.",
          "Ceux qui paient déjà des API image et vidéo et veulent gérer références et prises au même endroit.",
          "Utilisateurs de ComfyUI cherchant script et storyboard autour de leurs workflows."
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
          "Différence principale"
        ],
        rows: [
          {
            Application: "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL 3.0",
            "Différence principale": "Éditeur nodal qui exécute lui-même les modèles ; script et agent ne sont pas son objet"
          },
          {
            Application: "[MoneyPrinterTurbo](/fr/power-local-llm/moneyprinterturbo-review)",
            Plateformes: "Mac, Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transforme un sujet en court narré avec moins de contrôle manuel"
          },
          {
            Application: "[AI Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Monte des shorts à partir de vos clips, script et voix"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Peut-on utiliser ArcReel sans service payant ?",
            a: "Seulement si chaque étape nécessaire dispose d’un fournisseur local ou gratuit. La documentation montre ComfyUI pour l’image et la vidéo, sans promettre une chaîne entièrement hors ligne."
          },
          {
            q: "Où l’application de bureau range-t-elle les projets ?",
            a: "Selon le guide, dans `~/Library/Application Support/ArcReel/data` sur macOS et `%LOCALAPPDATA%\\ArcReel\\data` sur Windows."
          },
          {
            q: "Une équipe peut-elle partager une instance ?",
            a: "La politique de sécurité indique que le partage entre utilisateurs qui ne se font pas confiance n’est pas pris en charge, faute de contrôle d’accès par utilisateur."
          },
          {
            q: "Que deviennent mes prompts et médias ?",
            a: "La politique de confidentialité affirme que fichiers et clés restent sur votre appareil ou stockage configuré et que les requêtes partent directement chez les fournisseurs choisis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ArcReel convient aux créateurs qui veulent un chemin structuré et vérifiable de l’histoire à la courte vidéo et acceptent que la génération lourde se fasse le plus souvent chez un fournisseur payant. La version de bureau est une bêta récente et le build Windows n’est pas signé. Pour rester sur votre matériel, préparez d’abord la partie ComfyUI et vérifiez chaque réglage de fournisseur."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — page produit, lue le 25 décembre 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versions, NOTICE et politique de sécurité, lus le 25 décembre 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — installation et coûts",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, ports et variables d’environnement",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — connexion des workflows locaux",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — traitement des données et diagnostics"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[ComfyUI](/fr/power-local-llm/comfyui-review) — exécuter des modèles image et vidéo sur votre GPU.",
          "[MoneyPrinterTurbo](/fr/power-local-llm/moneyprinterturbo-review) — courtes vidéos narrées automatiques.",
          "[AI Short Video Factory](/fr/power-local-llm/short-video-factory-review) — shorts montés à partir de vos clips.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Image & Video Generation",
    title: "ArcReelレビュー：AIエージェントで短編動画制作",
    seoTitle: "ArcReelレビュー：AIエージェントで短編動画制作",
    intro: "ArcReelは、小説、脚本、商品素材、アイデアをもとにAIエージェントの支援で短い動画を作る、オープンソースの作業環境です。アプリは自分のPCやサーバーで動き、標準設定では生成処理を外部のモデルサービスに送ります。",
    metaDescription: "ArcReelレビュー。小説、脚本、商品写真からAIエージェントが編集済みの短い動画まで進め、各段階は作り直せます。導入手順、ComfyUI、費用を解説。",
    twitterDescription: "ArcReelレビュー。小説、脚本、商品写真からAIエージェントが編集済みの短い動画まで進め、各段階は作り直せます。導入手順、ComfyUI、費用を解説。",
    audience: "ArcReelが手元で何を実行し、何を外部に送り、費用がどうなり得るかを知りたい制作者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ArcReel レビュー",
    targetKeywords: [
      "arcreel レビュー",
      "arcreel",
      "arcreel デスクトップ",
      "arcreel comfyui",
      "ai 動画 エージェント オープンソース",
      "小説 動画化 ai",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReelはオープンソースのAI動画制作環境で、エージェントが小説、脚本、商品写真を編集済みの短い動画まで進め、各段階を確認して作り直せます。** **標準では文章・画像・動画・音声の各モデルは課金され得る外部サービスで、自分のGPUが使われるのはローカルのモデルサービスを接続した場合だけです。**",
    quickAnswerTop: {
      ja: {
        question: "ArcReelは自分のPCで動画を生成しますか？",
        answer: "標準設定ではしません。作業データは手元に保存されますが、ガイドによれば通常の流れは外部のモデルAPIを呼び出します。それでもエージェントが物語を編集済みの短い動画まで段階的に進めます。",
        bullets: [
          "デスクトップ版（ベータ）はApple SiliconのMacと64ビットWindows向けです。",
          "ComfyUIのワークフローを画像・動画のエンドポイントにできます。",
          "匿名の診断送信は、止めるまで有効です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "ArcReelをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "ArcReelとは",
        anchor: "what-is-arcreel"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替ツール",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ArcReelは、AIエージェントが短編動画を組み立て、仕上げ前に各段階を自分で確認するオープンソースのスタジオです。"
          },
          {
            type: "plain-terms",
            text: "物語や商品写真を渡すと台本とカット案を作り、画像や動画の生成は通常、外部のAIサービスが担います。"
          }
        ],
        items: [
          "最新版は1.2.0（2026年12月29日付）で、リポジトリには2027年1月1日にもコミットがあります。",
          "公式にはナレーション、ドラマ、広告の3種類に対応するとされています。",
          "台本、素材、絵コンテ、編集をエージェントに任せられ、各段階は修正や作り直しができます。",
          "完成品はMP4、または中国本土版の剪映（Jianying）向け下書きとして書き出せます。",
          "自分で用意したComfyUIサービス経由ならローカル生成も可能です。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したプロジェクトの公開情報に基づきます。PromptQuorumはArcReelをインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "ArcReelをインストールする前に",
        content: "**導入前に確認したいのは、モデル費用、未署名のWindowsインストーラー、診断送信、ネットワーク公開の4点です。**",
        items: [
          "費用：[入門ガイド](https://docs.arc-reel.com/en/guide/getting-started)によると、文章・画像・動画・ナレーションの呼び出しには料金が発生する場合があります。送信前に見積もりが表示され、利用履歴も残ります。",
          "Windows：ガイドによればインストーラーは現在未署名のため、SmartScreenの警告が出ることがあります。macOS版は署名と公証済みです。",
          "診断：[プライバシーポリシー](https://arc-reel.com/en/privacy/)によると、デスクトップ版と自己ホスト版は匿名の利用・エラー情報を標準で送信します。[運用ガイド](https://docs.arc-reel.com/en/ops/deployment)では`DO_NOT_TRACK=1`で停止できます。",
          "ネットワーク：同じガイドによれば、標準のDocker Composeはポート1241を全インターフェースに公開します。インターネットへの直接公開は非対応とされています。",
          "代替案：生成の流れを自分のGPUで組みたいなら[ComfyUI](/ja/power-local-llm/comfyui-review)があります。"
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "ArcReelとは",
        content: [
          "**ArcReelは、デスクトップアプリまたはDockerサービスとして提供されるWeb風のスタジオで、元の文章から完成した編集までを一つの企画で進めます。** 人物、衣装、場面、小道具、商品の参照画像をカット間で再利用し、複数の候補を比べ、以前の版に戻せます。",
          "内蔵エージェントはAPIプロバイダー、ローカルのコマンドライン型エージェント、または任意でClaude Code、Codex、Antigravityの契約アカウントのログインで動かせます。契約アカウントを使う前に提供元の規約を確認してください。外部クライアントは`/mcp`から接続できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**デスクトップ版はプロジェクトのサイトとGitHub Releasesで配布されています。LinuxやIntel Mac、サーバーではDockerを使います。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS",
            "内容": "Apple Silicon専用`.dmg`（ベータ）：[ダウンロード](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "項目": "Windows",
            "内容": "x64の`.exe`（ベータ）：[ダウンロード](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "項目": "Docker",
            "内容": "[Composeファイルと手順](https://docs.arc-reel.com/en/guide/getting-started)、空きメモリ2GB以上"
          },
          {
            "項目": "価格",
            "内容": "ソフトは無料。モデル利用料は各提供元が請求"
          },
          {
            "項目": "公式サイト",
            "内容": "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/ArcReel/ArcReel)、帰属表示の追加条件付きAGPL-3.0"
          }
        ],
        note: "最新版は[1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0)（2026年12月29日付）で、インストーラー確認用のSHA256SUMSが付きます。[NOTICEファイル](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)は改変版に表示義務を追加しており、別途の商用ライセンスも用意されています。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: "**導入から最初のクリップまで5手順です（公式の入門ガイド）。**",
        numberedItems: [
          "デスクトップ版を入れるか、Dockerなら`git clone https://github.com/ArcReel/ArcReel.git`の後、`ArcReel/deploy`で`cp .env.example .env`と`docker compose up -d`を実行します。",
          "Dockerは`http://localhost:1241`を開き、`.env`のパスワードで`admin`としてログインします。",
          "Settings → Providers & Models でAPIキーを追加し、既定のモデルを選びます。",
          "Settings → Agent → My Agents で制作エージェントを確認します。デスクトップ版はPiハーネスを同梱します。",
          "プロジェクトを作り、絵コンテ1枚と動画1本を生成し、一括実行の前に費用見積もりを確認します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: "**ガイドによると、クラウドのモデルAPIにはローカルGPUは不要です。**",
        items: [
          "デスクトップ版（ベータ）はApple SiliconのmacOS（arm64、Intel不可）か64ビットWindows。Docker不要です。",
          "DockerはLinux、macOS、Windows（WSL2かDocker Desktop）で、空きメモリ2GB以上が推奨です。",
          "1.2.0のダウンロードは、macOSの`.dmg`が約321MB、Windowsの`.exe`が約312MBです。",
          "プロバイダーへのネットワーク接続と、素材やバックアップ用の空き容量が必要です。",
          "ComfyUIを使う場合は、ワークフローのモデルを動かせるハードウェアが必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**ローカル生成は自分で動かすComfyUI経由です。**",
        items: [
          "ComfyUIとはHTTPで通信し、同じPCでも別のPCでも使えます。",
          "動作済みのワークフローを**Export (API)**のJSONで読み込み、プロンプトと出力ノードを割り当てます。",
          "カスタムプロバイダーは、OpenAI、Anthropic、Gemini互換のモデル検出に対応するベースURLを指定できます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: "**台本、素材、絵コンテ、編集までを扱います。**",
        items: [
          "**2通りのカット生成。** 絵コンテから動画、または参照画像から動画を作り、ナレーションも付けられます。",
          "**タイムライン編集。** 書き出し前にスタジオ内でマルチトラック編集ができます。",
          "**承認レベル。** 内蔵エージェントの権限は設定でき、外部のMCPホストは各自の仕組みに従います。",
          "**ローカルエンジンとしてのComfyUI。** [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui)で動作済みのAPI形式ワークフローを読み込み、ノードを割り当てます。そのモデルを動かせる機器が必要です。",
          "**その他の接続先。** 独自プロバイダーにはベースURLを指定でき、対応プロトコルなら自前のサービスも追加できます。",
          "**候補の採点。** 1.2.0から、設定した判定モデルがテイクを採点して自動の推奨を示せます。手動の選択が優先されます。",
          "**スマホ表示。** 1.2.0のリリースノートは、狭い画面向けのブラウザ表示を説明しています。",
          "**書き出し。** MP4または剪映の下書き。CapCutとの互換性は未検証とプロジェクトは述べています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**主な用途は3種類のプロジェクトで扱います。**",
        items: [
          "小説や脚本を`.txt`、`.md`、`.docx`、`.epub`、`.pdf`で読み込み、話に分割します。",
          "商品素材から広告を作ります。広告は1話構成です。",
          "1行のアイデアから始めます（エージェントの設定が必要）。",
          "外部クライアントから`/mcp`エンドポイントで操作します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**公式FAQやガイドが注意している点です。**",
        items: [
          "ComfyUIの**Export**（画面配置）を読み込む。使えるのは**Export (API)**だけです。",
          "中継サービスのキーを内蔵の提供元カードに入れる。カスタムプロバイダーを使います。",
          "「Test connection」の成功を過信する。有料の生成はしないため、本番で失敗することがあります。",
          "`AUTH_PASSWORD`を変えて再起動だけする。`docker compose up -d --force-recreate`で作り直します。",
          "内容や生成の方式を誤る。どちらも作成後は変更できません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "エージェントに複数カットの動画案を作らせ、工程は自分で承認したい制作者。",
          "画像・動画APIをすでに有料利用し、参照素材と候補を一か所で管理したい人。",
          "自分のワークフローに台本や絵コンテの道具を加えたいComfyUI利用者。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / GPL 3.0",
            "主な違い": "モデルを自ら実行するノードエディター。台本やエージェントは主眼ではありません"
          },
          {
            "アプリ": "[MoneyPrinterTurbo](/ja/power-local-llm/moneyprinterturbo-review)",
            "対応環境": "Mac、Windows、Linux、自己ホスト",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "テーマからナレーション付き短編を作り、手作業の調整は少なめ"
          },
          {
            "アプリ": "[AI Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "手持ちの動画素材に台本と音声を加えて短編を作成"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "有料サービスなしで使えますか？",
            a: "必要な工程すべてにローカルか無料の提供元がある場合に限られます。ドキュメントは画像と動画でのComfyUI利用を示しますが、完全オフラインの構成は保証していません。"
          },
          {
            q: "デスクトップ版の保存先はどこですか？",
            a: "ガイドによると、macOSは`~/Library/Application Support/ArcReel/data`、Windowsは`%LOCALAPPDATA%\\ArcReel\\data`です。"
          },
          {
            q: "チームで1つの環境を共有できますか？",
            a: "セキュリティ方針では、互いに信頼できない利用者の共有は非対応です。利用者ごとのアクセス制御がないためです。"
          },
          {
            q: "プロンプトや素材はどう扱われますか？",
            a: "プライバシーポリシーでは、プロジェクトのファイルとキーは端末や指定した保存先に残り、モデルへの要求は選んだ提供元へ直接送られるとしています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "ArcReelは、物語から短編動画までを確認しながら進めたい制作者に向き、重い生成は有料の提供元で行うのが通常だと理解できる人に適しています。デスクトップ版は新しいベータで、Windows版は未署名です。手元の機器で完結させたい場合は、まずComfyUI側を整え、提供元の設定を一つずつ確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — 製品ページ（2026年12月25日確認）",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README、リリース、NOTICE、セキュリティ方針（2026年12月25日確認）",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 導入と費用の説明",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker、ポート、環境変数",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — ローカルワークフローの接続",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — データの扱いと診断"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ComfyUI](/ja/power-local-llm/comfyui-review) — 画像・動画モデルを自分のGPUで実行。",
          "[MoneyPrinterTurbo](/ja/power-local-llm/moneyprinterturbo-review) — ナレーション付き短編の自動生成。",
          "[AI Short Video Factory](/ja/power-local-llm/short-video-factory-review) — 手持ちの素材から短編を作成。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    theme: "Image & Video Generation",
    title: "ArcReel Análise: agente de IA cria vídeos curtos",
    seoTitle: "ArcReel Análise: agente de IA cria vídeos curtos",
    intro: "O ArcReel é um espaço de trabalho de código aberto que, com ajuda de um agente de IA, transforma um romance, um roteiro, material de produto ou uma ideia em vídeos curtos. O aplicativo roda no seu computador ou servidor, e a configuração padrão envia a geração para serviços externos.",
    metaDescription: "Análise do ArcReel: um agente de IA leva romance, roteiro ou fotos de produto até o vídeo curto editado, e você refaz cada etapa. Instalação e custos.",
    twitterDescription: "Análise do ArcReel: um agente de IA leva romance, roteiro ou fotos de produto até o vídeo curto editado, e você refaz cada etapa. Instalação e custos.",
    audience: "Criadores que querem saber o que o ArcReel executa na própria máquina, o que envia para serviços externos e quanto isso pode custar.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise ArcReel",
    targetKeywords: [
      "arcreel",
      "arcreel análise",
      "arcreel desktop",
      "arcreel comfyui",
      "agente de vídeo ia open source",
      "romance para vídeo ia",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**O ArcReel é um estúdio de vídeo com IA de código aberto: um agente leva um romance, um roteiro ou fotos de produto até um vídeo curto editado, e você pode revisar e refazer cada etapa.** **Por padrão, os modelos de texto, imagem, vídeo e voz são serviços remotos que podem cobrar; sua placa de vídeo só entra em cena se você conectar um serviço de modelos local.**",
    quickAnswerTop: {
      pt: {
        question: "O ArcReel gera vídeos no seu próprio computador?",
        answer: "Não por padrão. O projeto guarda seu trabalho localmente, mas o guia diz que o fluxo padrão chama APIs de modelos remotas. Ainda assim, um agente leva sua história até o vídeo curto editado, etapa por etapa.",
        bullets: [
          "App de desktop em beta para Macs com Apple Silicon e Windows de 64 bits.",
          "Fluxos do ComfyUI podem servir como endpoint de imagem ou vídeo.",
          "Os diagnósticos anônimos ficam ligados até você desativar."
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
        label: "Antes de instalar o ArcReel",
        anchor: "before-you-install"
      },
      {
        label: "O que é o ArcReel?",
        anchor: "what-is-arcreel"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configuração passo a passo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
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
        label: "Leitura relacionada",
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
            text: "O ArcReel é um estúdio de código aberto em que um agente de IA planeja um vídeo curto e você revisa cada etapa antes da edição final."
          },
          {
            type: "plain-terms",
            text: "Você entrega uma história ou fotos de produto, ele redige o roteiro e os planos, e em geral serviços de IA externos criam imagens e vídeo."
          }
        ],
        items: [
          "Versão mais recente: 1.2.0, de 29 de dezembro de 2026; o repositório recebeu commits em 1 de janeiro de 2027.",
          "O projeto cita três tipos: narração, dramaturgia e publicidade.",
          "Um agente pode cuidar de roteiro, materiais, storyboard e edição; cada etapa pode ser ajustada ou refeita.",
          "O resultado sai em MP4 ou como rascunho para a edição da China continental do Jianying.",
          "A geração local é possível por um serviço ComfyUI configurado por você."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base nas páginas do projeto lidas em 1 de janeiro de 2027. A PromptQuorum não instalou nem testou o ArcReel."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o ArcReel",
        content: "**Quatro pontos antes de instalar: custo dos modelos, instalador do Windows sem assinatura, diagnósticos e exposição na rede.**",
        items: [
          "Custo: o [guia inicial](https://docs.arc-reel.com/en/guide/getting-started) diz que chamadas de texto, imagem, vídeo e narração podem gerar cobranças. O ArcReel mostra uma estimativa antes do envio e registra o uso.",
          "Windows: segundo o guia, o instalador ainda não é assinado, então o SmartScreen pode alertar. O app para macOS é assinado e notarizado.",
          "Diagnósticos: a [política de privacidade](https://arc-reel.com/en/privacy/) informa que instalações desktop e auto-hospedadas enviam por padrão relatórios anônimos de uso e erros. `DO_NOT_TRACK=1` desativa, conforme o [guia de implantação](https://docs.arc-reel.com/en/ops/deployment).",
          "Rede: o mesmo guia diz que o Compose padrão publica a porta 1241 em todas as interfaces. O projeto não dá suporte a exposição direta na internet.",
          "Alternativa: [ComfyUI](/pt/power-local-llm/comfyui-review), se você quiser montar a geração na sua própria GPU."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "O que é o ArcReel?",
        content: [
          "**O ArcReel é um estúdio com interface web, entregue como app de desktop ou serviço Docker, que leva um projeto de vídeo do texto de origem ao corte final.** Ele guarda referências de personagens, visuais, cenários, objetos e produtos para reaproveitar entre planos, comparar tomadas e voltar a versões anteriores.",
          "O agente embutido pode usar um provedor de API, um agente local de linha de comando ou, opcionalmente, o login de uma assinatura do Claude Code, Codex ou Antigravity; confira antes os termos do seu provedor. Clientes externos se conectam pelo endpoint `/mcp`."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Os instaladores de desktop estão no site do projeto e no GitHub Releases; o Docker atende Linux, Macs Intel e servidores.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "macOS",
            Detalhes: "`.dmg` só para Apple Silicon, beta: [baixar](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "Opção": "Windows",
            Detalhes: "Instalador `.exe` x64, beta: [baixar](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "Opção": "Docker",
            Detalhes: "[Arquivos Compose e passos](https://docs.arc-reel.com/en/guide/getting-started), pelo menos 2 GB de memória livre"
          },
          {
            "Opção": "Preço",
            Detalhes: "Software gratuito; os provedores cobram os modelos"
          },
          {
            "Opção": "Site",
            Detalhes: "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 com termos de atribuição"
          }
        ],
        note: "A versão mais recente é a [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0), de 29 de dezembro de 2026, com arquivo SHA256SUMS para conferir os instaladores. O [arquivo NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) acrescenta obrigações de atribuição para versões modificadas, e o autor oferece licença comercial à parte."
      },
      setup: {
        id: "setup",
        title: "Configuração passo a passo",
        content: "**Da instalação ao primeiro clipe são cinco passos (guia de início).**",
        numberedItems: [
          "Instale o aplicativo de mesa ou, no Docker, rode `git clone https://github.com/ArcReel/ArcReel.git`, depois `cp .env.example .env` em `ArcReel/deploy` e `docker compose up -d`.",
          "No Docker, abra `http://localhost:1241` e entre como `admin` com a senha do `.env`.",
          "Em Settings → Providers & Models, adicione uma chave de API e escolha os modelos padrão.",
          "Em Settings → Agent → My Agents, confira o agente criativo; o aplicativo de mesa já traz o harness Pi.",
          "Crie um projeto, gere um quadro de storyboard e um vídeo e veja a estimativa de custo antes de rodar em lote."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**Segundo o guia, APIs de modelos na nuvem dispensam GPU local.**",
        items: [
          "Beta de mesa: macOS em Apple Silicon (arm64, não Intel) ou Windows de 64 bits; sem Docker.",
          "Docker: Linux, macOS ou Windows (WSL2 ou Docker Desktop), recomendados ao menos 2 GB de memória livre.",
          "Downloads: cerca de 321 MB o `.dmg` do macOS e 312 MB o `.exe` do Windows na 1.2.0.",
          "Acesso de rede aos provedores e espaço em disco para mídia e cópias de segurança.",
          "Com o ComfyUI, seu hardware precisa rodar os modelos do fluxo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**A geração local passa pelo ComfyUI, que você executa.**",
        items: [
          "O ArcReel conversa com o ComfyUI por HTTP, na mesma máquina ou em outra.",
          "Importe um fluxo que já funciona como JSON **Export (API)** e ligue os nós de prompt e saída.",
          "Provedores personalizados aceitam uma URL base com descoberta de modelos compatível com OpenAI, Anthropic ou Gemini."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: "**O estúdio cobre roteiro, materiais, storyboard e edição.**",
        items: [
          "**Duas formas de gerar planos.** Do storyboard para vídeo ou de referências para vídeo, com narração.",
          "**Editor de linha do tempo.** Edição multipista no próprio estúdio antes de exportar.",
          "**Níveis de aprovação.** As permissões do agente embutido são ajustáveis; hosts MCP externos aplicam as deles.",
          "**ComfyUI como motor local.** Você importa um fluxo em formato API que já funcione no [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) e mapeia os nós. Seu hardware precisa dar conta dos modelos usados.",
          "**Outros endpoints.** Provedores personalizados aceitam uma URL base, então um serviço próprio pode ser incluído se falar um protocolo suportado.",
          "**Nota das variações.** Desde a 1.2.0, um modelo de decisão configurado por você pode pontuar as tomadas e marcar uma escolha automática; sua escolha manual tem prioridade.",
          "**Tela de celular.** As notas da 1.2.0 descrevem um layout de navegador para telas estreitas.",
          "**Exportação.** MP4 ou rascunho do Jianying; segundo o projeto, a compatibilidade com o CapCut ainda não foi verificada."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Três tipos de projeto cobrem o comum.**",
        items: [
          "Envie um romance ou roteiro em `.txt`, `.md`, `.docx`, `.epub` ou `.pdf` e divida em episódios.",
          "Crie um anúncio a partir de material de produto; ele tem um só episódio.",
          "Comece com uma ideia de uma linha, com um agente configurado.",
          "Comande de um cliente externo pelo endpoint `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Alertas do FAQ e dos guias.**",
        items: [
          "Importar o arquivo **Export** da tela do ComfyUI: só **Export (API)** funciona.",
          "Colar a chave de um intermediário em um cartão de provedor embutido; crie um provedor personalizado.",
          "Confiar no “Test connection”: ele não faz geração paga, que ainda pode falhar.",
          "Mudar `AUTH_PASSWORD` e só reiniciar; recrie com `docker compose up -d --force-recreate`.",
          "Escolher o modo de conteúdo ou geração errado: ambos ficam fixos após criar."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "Criadores que querem um agente rascunhando vídeos com vários planos, mas aprovando as etapas.",
          "Quem já paga APIs de imagem e vídeo e quer gerir referências e tomadas num só lugar.",
          "Usuários de ComfyUI que buscam roteiro e storyboard em torno dos próprios fluxos."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL 3.0",
            "Principal diferença": "Editor de nós que executa os modelos; roteiro e agente não são o foco"
          },
          {
            App: "[MoneyPrinterTurbo](/pt/power-local-llm/moneyprinterturbo-review)",
            Plataformas: "Mac, Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transforma um tema em curta narrado com menos controle manual"
          },
          {
            App: "[AI Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Monta vídeos curtos com seus clipes, roteiro e locução"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Dá para usar o ArcReel sem serviço pago?",
            a: "Só se cada etapa necessária tiver um provedor local ou gratuito. A documentação mostra o ComfyUI para imagem e vídeo, sem prometer um fluxo totalmente offline."
          },
          {
            q: "Onde o app de desktop guarda os projetos?",
            a: "Segundo o guia, em `~/Library/Application Support/ArcReel/data` no macOS e `%LOCALAPPDATA%\\ArcReel\\data` no Windows."
          },
          {
            q: "Uma equipe pode compartilhar uma instância?",
            a: "A política de segurança diz que instâncias compartilhadas por usuários que não confiam entre si não são suportadas, pois não há controle de acesso por usuário."
          },
          {
            q: "O que acontece com meus prompts e arquivos?",
            a: "A política de privacidade afirma que arquivos e chaves ficam no seu dispositivo ou armazenamento configurado e que os pedidos vão direto aos provedores escolhidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O ArcReel serve a criadores que querem um caminho organizado e revisável da história ao vídeo curto e aceitam que a geração pesada costuma acontecer em um provedor pago. O desktop é um beta recente e a versão do Windows não é assinada. Se o trabalho precisa ficar no seu hardware, monte primeiro o lado ComfyUI e confira cada ajuste de provedor."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — página do produto, lida em 25 de dezembro de 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versões, NOTICE e política de segurança, lidos em 25 de dezembro de 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — instalação e custos",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, portas e variáveis de ambiente",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — conexão de fluxos locais",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — tratamento de dados e diagnósticos"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[ComfyUI](/pt/power-local-llm/comfyui-review) — rode modelos de imagem e vídeo na sua GPU.",
          "[MoneyPrinterTurbo](/pt/power-local-llm/moneyprinterturbo-review) — vídeos curtos narrados automáticos.",
          "[AI Short Video Factory](/pt/power-local-llm/short-video-factory-review) — vídeos montados com seus clipes.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Image & Video Generation",
    title: "مراجعة ArcReel: وكيل ذكي يصنع فيديو قصيرًا",
    seoTitle: "مراجعة ArcReel: وكيل ذكي يصنع فيديو قصيرًا",
    intro: "ArcReel مساحة عمل مفتوحة المصدر تحوّل رواية أو سيناريو أو مواد منتج أو فكرة إلى مقاطع فيديو قصيرة بمساعدة وكيل ذكاء اصطناعي. يعمل التطبيق على حاسوبك أو خادمك، ويرسل الإعداد القياسي التوليد إلى خدمات نماذج خارجية.",
    metaDescription: "مراجعة ArcReel: وكيل ذكاء اصطناعي ينقل رواية أو سيناريو أو صور منتج إلى فيديو قصير جاهز، وتعيد أي مرحلة تشاء. خطوات الإعداد ودعم ComfyUI والتكاليف.",
    twitterDescription: "مراجعة ArcReel: وكيل ذكاء اصطناعي ينقل رواية أو سيناريو أو صور منتج إلى فيديو قصير جاهز، وتعيد أي مرحلة تشاء. خطوات الإعداد ودعم ComfyUI والتكاليف.",
    audience: "صنّاع محتوى يريدون معرفة ما يشغّله ArcReel على أجهزتهم وما يرسله إلى خدمات خارجية وكلفة ذلك.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة ArcReel",
    targetKeywords: [
      "arcreel",
      "مراجعة arcreel",
      "arcreel لسطح المكتب",
      "arcreel comfyui",
      "وكيل فيديو ذكاء اصطناعي مفتوح المصدر",
      "تحويل الرواية إلى فيديو",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel استوديو فيديو مفتوح المصدر بالذكاء الاصطناعي: ينقل وكيلٌ رواية أو سيناريو أو صور منتج إلى فيديو قصير ممنتج، ويمكنك مراجعة كل مرحلة وإعادتها.** **افتراضيًا تكون نماذج النص والصورة والفيديو والصوت خدمات بعيدة قد تُحاسبك؛ ولا تعمل بطاقتك الرسومية إلا إذا ربطت خدمة نماذج محلية.**",
    quickAnswerTop: {
      ar: {
        question: "هل يولّد ArcReel الفيديو على حاسوبك؟",
        answer: "ليس افتراضيًا. يحفظ المشروع عملك محليًا، لكن دليله يقول إن المسار القياسي يستدعي واجهات نماذج بعيدة. ومع ذلك ينقل وكيلٌ قصتك إلى فيديو قصير ممنتج مرحلة بمرحلة.",
        bullets: [
          "تطبيق سطح مكتب تجريبي لأجهزة Mac بمعالج Apple Silicon وWindows 64 بت.",
          "يمكن استخدام مسارات ComfyUI نقطة اتصال للصور أو الفيديو.",
          "التشخيص المجهول مفعّل إلى أن توقفه."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت ArcReel",
        anchor: "before-you-install"
      },
      {
        label: "ما هو ArcReel؟",
        anchor: "what-is-arcreel"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
        label: "الحكم",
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
            text: "ArcReel استوديو مفتوح المصدر يخطط فيه وكيل ذكاء اصطناعي لفيديو قصير وتراجع أنت كل مرحلة قبل المونتاج النهائي."
          },
          {
            type: "plain-terms",
            text: "تقدّم قصة أو صور منتج، فيكتب النص واللقطات، وغالبًا ما تنتج خدمات ذكاء اصطناعي خارجية الصور والفيديو."
          }
        ],
        items: [
          "أحدث إصدار 1.2.0 بتاريخ 29 ديسمبر 2026، وشهد المستودع تعديلات في 1 يناير 2027.",
          "يذكر المشروع ثلاثة أنواع: السرد والدراما والإعلان.",
          "يستطيع الوكيل إدارة النص والمواد ولوحة القصة والمونتاج، ويمكن تعديل كل مرحلة أو إعادتها.",
          "يُصدَّر الناتج بصيغة MP4 أو مسودة لنسخة Jianying الخاصة بالبر الرئيسي الصيني.",
          "التوليد المحلي ممكن عبر خدمة ComfyUI تُعدّها بنفسك."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى صفحات المشروع المقروءة في 1 يناير 2027. لم تثبّت PromptQuorum أداة ArcReel ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت ArcReel",
        content: "**أربعة أمور قبل التثبيت: كلفة النماذج، ومثبّت Windows غير الموقّع، وبيانات التشخيص، والانكشاف على الشبكة.**",
        items: [
          "الكلفة: يذكر [دليل البدء](https://docs.arc-reel.com/en/guide/getting-started) أن استدعاءات النص والصورة والفيديو والتعليق الصوتي قد تترتب عليها رسوم. يعرض ArcReel تقديرًا قبل الإرسال ويحتفظ بسجل الاستخدام.",
          "Windows: وفق الدليل، المثبّت غير موقّع حاليًا، فقد يظهر تحذير SmartScreen. أما تطبيق macOS فموقّع وموثّق.",
          "التشخيص: تقول [سياسة الخصوصية](https://arc-reel.com/en/privacy/) إن نسخ سطح المكتب والمستضافة ذاتيًا ترسل افتراضيًا تقارير مجهولة عن الاستخدام والأخطاء. ويوقفها `DO_NOT_TRACK=1` بحسب [دليل النشر](https://docs.arc-reel.com/en/ops/deployment).",
          "الشبكة: يذكر الدليل نفسه أن ملف Compose الافتراضي ينشر المنفذ 1241 على جميع الواجهات. ولا يدعم المشروع تعريضه للإنترنت مباشرة.",
          "بديل: [ComfyUI](/ar/power-local-llm/comfyui-review) إن أردت بناء التوليد على بطاقتك الرسومية بنفسك."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "ما هو ArcReel؟",
        content: [
          "**ArcReel استوديو بواجهة ويب يأتي تطبيقًا لسطح المكتب أو خدمة Docker، ويقود مشروع الفيديو من النص الأصلي إلى المونتاج النهائي.** يحفظ مراجع الشخصيات والمظهر والمشاهد والأدوات والمنتجات لإعادة استخدامها بين اللقطات، ومقارنة المحاولات واستعادة النسخ السابقة.",
          "يمكن للوكيل المدمج العمل عبر مزوّد API أو وكيل سطر أوامر محلي، أو اختياريًا بتسجيل دخول اشتراك Claude Code أو Codex أو Antigravity؛ راجع شروط مزوّدك قبل ذلك. ويمكن لعملاء خارجيين الاتصال عبر `/mcp`."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**مثبّتات سطح المكتب على موقع المشروع وصفحة GitHub Releases، ويغطي Docker أنظمة Linux وأجهزة Mac بمعالج Intel والخوادم.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "التفاصيل": "ملف `.dmg` لأجهزة Apple Silicon فقط، تجريبي: [تنزيل](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "مثبّت `.exe` بمعمارية x64، تجريبي: [تنزيل](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "الخيار": "Docker",
            "التفاصيل": "[ملفات Compose والخطوات](https://docs.arc-reel.com/en/guide/getting-started)، ذاكرة متاحة 2 GB على الأقل"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "البرنامج مجاني، ومزوّدوك يحاسبون على النماذج"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/ArcReel/ArcReel)، رخصة AGPL-3.0 مع شروط إضافية لنسب العمل"
          }
        ],
        note: "أحدث إصدار هو [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0) بتاريخ 29 ديسمبر 2026، ومعه ملف SHA256SUMS للتحقق من المثبّتات. يضيف [ملف NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) التزامات نسب على النسخ المعدّلة، ويعرض المطوّر رخصة تجارية منفصلة."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: "**من التثبيت إلى أول مقطع خمس خطوات (دليل البدء).**",
        numberedItems: [
          "ثبّت تطبيق سطح المكتب، أو مع Docker شغّل `git clone https://github.com/ArcReel/ArcReel.git` ثم `cp .env.example .env` و`docker compose up -d` داخل `ArcReel/deploy`.",
          "مع Docker افتح `http://localhost:1241` وسجّل الدخول باسم `admin` وكلمة المرور الموجودة في `.env`.",
          "في Settings → Providers & Models أضف مفتاح API واختر النماذج الافتراضية.",
          "في Settings → Agent → My Agents تحقّق من وكيل الإبداع؛ ويأتي تطبيق سطح المكتب مع Pi Harness.",
          "أنشئ مشروعًا وولّد صورة من لوحة القصة وفيديو واحدًا، وراجع تقدير التكلفة قبل التشغيل الدفعي."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**بحسب الدليل لا تتطلب واجهات النماذج السحابية بطاقة رسومية محلية.**",
        items: [
          "نسخة سطح المكتب التجريبية: macOS بمعالجات Apple Silicon (arm64 لا Intel) أو Windows 64 بت، دون Docker.",
          "Docker: على Linux أو macOS أو Windows (عبر WSL2 أو Docker Desktop)، ويُنصح بـ2 GB من الذاكرة الحرة على الأقل.",
          "التنزيل في 1.2.0: نحو 321 MB لملف `.dmg` على macOS و312 MB لملف `.exe` على Windows.",
          "اتصال بالمزوّدين ومساحة على القرص للوسائط والنسخ الاحتياطية.",
          "مع ComfyUI يجب أن يتحمل عتادك نماذج سير العمل."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**التوليد المحلي يمر عبر ComfyUI الذي تشغّله بنفسك.**",
        items: [
          "يتصل ArcReel بـ ComfyUI عبر HTTP، على الجهاز نفسه أو على جهاز آخر.",
          "استورد سير عمل يعمل مسبقًا بصيغة JSON من **Export (API)** واربط عقدتي التعليمات والناتج.",
          "يقبل المزوّد المخصص عنوانًا أساسيًا مع اكتشاف نماذج متوافق مع OpenAI أو Anthropic أو Gemini."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: "**يغطي الاستوديو النص والمواد ولوحة القصة والمونتاج.**",
        items: [
          "**طريقتان لإنتاج اللقطات.** من لوحة القصة إلى الفيديو أو من المراجع إلى الفيديو، مع تعليق صوتي.",
          "**محرر خط زمني.** مونتاج متعدد المسارات داخل الاستوديو قبل التصدير.",
          "**مستويات الموافقة.** صلاحيات الوكيل المدمج قابلة للضبط، ومضيفو MCP الخارجيون يطبّقون قواعدهم.",
          "**ComfyUI محركًا محليًا.** تستورد مسارًا بصيغة API يعمل أصلًا في [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) وتربط عقده، وعلى عتادك حينئذ تحمّل نماذجه.",
          "**نقاط اتصال أخرى.** يقبل المزوّد المخصّص عنوانًا أساسيًا، فيمكن إضافة خدمة تشغّلها بنفسك إن دعمت بروتوكولًا متوافقًا.",
          "**تقييم النسخ.** منذ 1.2.0 يستطيع نموذج قرار تضبطه أن يقيّم اللقطات ويعلّم اختيارًا تلقائيًا، ويبقى اختيارك اليدوي مقدَّمًا.",
          "**واجهة الهاتف.** تصف ملاحظات الإصدار 1.2.0 تخطيطًا في المتصفح للشاشات الضيقة.",
          "**التصدير.** ملف MP4 أو مسودة Jianying، ويقول المشروع إن التوافق مع CapCut لم يُتحقق منه بعد."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**ثلاثة أنواع من المشاريع تغطي الاستخدام المعتاد.**",
        items: [
          "ارفع رواية أو سيناريو بصيغة `.txt` أو `.md` أو `.docx` أو `.epub` أو `.pdf` وقسّمه إلى حلقات.",
          "أنشئ إعلانًا من مواد المنتج، ولمشروع الإعلان حلقة واحدة.",
          "ابدأ بفكرة من سطر واحد، ويلزم وكيل مضبوط.",
          "تحكّم به من عميل خارجي عبر نقطة `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**تنبيهات من الأسئلة الشائعة والأدلة.**",
        items: [
          "استيراد ملف **Export** الخاص بتخطيط ComfyUI؛ الصالح هو **Export (API)** فقط.",
          "لصق مفتاح خدمة وسيطة في بطاقة مزوّد مدمجة؛ استخدم مزوّدًا مخصصًا.",
          "الاعتماد على نجاح \"Test connection\": فهو لا يجري توليدًا مدفوعًا، وقد يفشل التوليد لاحقًا.",
          "تغيير `AUTH_PASSWORD` ثم إعادة التشغيل فقط؛ أعد الإنشاء بالأمر `docker compose up -d --force-recreate`.",
          "اختيار وضع محتوى أو توليد خاطئ، وكلاهما يثبت بعد الإنشاء."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "صنّاع محتوى يريدون وكيلًا يقترح فيديو متعدد اللقطات مع موافقتهم على الخطوات.",
          "من يدفعون أصلًا مقابل واجهات الصور والفيديو ويريدون إدارة المراجع والمحاولات في مكان واحد.",
          "مستخدمو ComfyUI الباحثون عن أدوات النص ولوحة القصة حول مساراتهم."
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
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / GPL 3.0",
            "الفرق الأساسي": "محرر عقد يشغّل النماذج بنفسه، وليس النص والوكيل محور اهتمامه"
          },
          {
            "التطبيق": "[MoneyPrinterTurbo](/ar/power-local-llm/moneyprinterturbo-review)",
            "المنصات": "Mac وWindows وLinux واستضافة ذاتية",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يحوّل موضوعًا إلى مقطع قصير مع تعليق وتحكم يدوي أقل"
          },
          {
            "التطبيق": "[AI Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "يركّب مقاطع قصيرة من لقطاتك مع نص وتعليق صوتي"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن استخدام ArcReel دون أي خدمة مدفوعة؟",
            a: "فقط إن توفر لكل خطوة تحتاجها مزوّد محلي أو مجاني. يعرض التوثيق ComfyUI للصور والفيديو، لكنه لا يعد بمسار يعمل دون اتصال بالكامل."
          },
          {
            q: "أين يحفظ تطبيق سطح المكتب المشاريع؟",
            a: "بحسب الدليل في `~/Library/Application Support/ArcReel/data` على macOS وفي `%LOCALAPPDATA%\\ArcReel\\data` على Windows."
          },
          {
            q: "هل يمكن لفريق مشاركة نسخة واحدة؟",
            a: "تقول سياسة الأمان إن مشاركة مستخدمين لا يثق بعضهم ببعض غير مدعومة، لغياب التحكم في الوصول لكل مستخدم."
          },
          {
            q: "ماذا يحدث لمطالباتي ووسائطي؟",
            a: "تقول سياسة الخصوصية إن ملفات المشروع والمفاتيح تبقى على جهازك أو التخزين الذي تضبطه، وإن الطلبات تذهب مباشرة إلى المزوّدين الذين تختارهم."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يناسب ArcReel من يريد مسارًا منظمًا قابلًا للمراجعة من القصة إلى الفيديو القصير ويقبل أن التوليد الثقيل يجري غالبًا لدى مزوّد مدفوع. تطبيق سطح المكتب نسخة تجريبية حديثة، ونسخة Windows غير موقّعة. إن وجب أن يبقى العمل على عتادك فجهّز جانب ComfyUI أولًا وراجع إعداد كل مزوّد."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — صفحة المنتج، قُرئت في 25 ديسمبر 2026",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README والإصدارات وNOTICE وسياسة الأمان، قُرئت في 25 ديسمبر 2026",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — ملاحظات التثبيت والكلفة",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker والمنافذ ومتغيرات البيئة",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — ربط المسارات المحلية",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — معالجة البيانات والتشخيص"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[ComfyUI](/ar/power-local-llm/comfyui-review) — تشغيل نماذج الصور والفيديو على بطاقتك.",
          "[MoneyPrinterTurbo](/ar/power-local-llm/moneyprinterturbo-review) — مقاطع قصيرة معلّقة آليًا.",
          "[AI Short Video Factory](/ar/power-local-llm/short-video-factory-review) — مقاطع قصيرة من لقطاتك.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Image & Video Generation",
    title: "ArcReel 评测：AI 智能体把故事做成短视频",
    seoTitle: "ArcReel 评测：AI 智能体把故事做成短视频",
    intro: "ArcReel 是一款开源创作工作台，借助 AI 智能体把小说、剧本、商品素材或一个想法做成短视频。程序运行在你自己的电脑或服务器上，标准配置把生成任务交给外部模型服务。",
    metaDescription: "ArcReel 评测：AI 智能体把小说、剧本或商品照片做成剪辑好的短视频，每个阶段都能查看和重做。本文介绍安装步骤、ComfyUI 本地生成、费用与硬件要求。",
    twitterDescription: "ArcReel 评测：AI 智能体把小说、剧本或商品照片做成剪辑好的短视频，每个阶段都能查看和重做。本文介绍安装步骤、ComfyUI 本地生成、费用与硬件要求。",
    audience: "想了解 ArcReel 在本机运行什么、向外部服务发送什么以及可能花费多少的创作者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ArcReel 评测",
    targetKeywords: [
      "arcreel 评测",
      "arcreel",
      "arcreel 桌面版",
      "arcreel comfyui",
      "开源 ai 视频智能体",
      "小说转视频 ai",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel 是开源的 AI 视频工作台：智能体把小说、剧本或商品照片做成剪辑好的短视频，每个阶段你都能查看和重做。** **默认情况下，文本、图像、视频和配音模型都是可能收费的远程服务；只有接入本地模型服务时才会用到你自己的显卡。**",
    quickAnswerTop: {
      zh: {
        question: "ArcReel 会在你自己的电脑上生成视频吗？",
        answer: "默认不会。项目文件保存在本地，但官方指南称标准流程调用远程模型接口。智能体仍会分阶段把你的故事做成剪辑好的短视频。",
        bullets: [
          "桌面版（测试版）支持 Apple Silicon Mac 和 64 位 Windows。",
          "ComfyUI 工作流可作为图像或视频调用端点。",
          "匿名诊断默认开启，需自行关闭。"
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
        label: "安装 ArcReel 之前",
        anchor: "before-you-install"
      },
      {
        label: "ArcReel 是什么？",
        anchor: "what-is-arcreel"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "竞品与替代方案",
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
            text: "ArcReel 是一个开源工作室：AI 智能体规划短视频，你在成片前逐阶段审核。"
          },
          {
            type: "plain-terms",
            text: "你提供故事或商品图，它写脚本和分镜，画面和视频通常由外部 AI 服务生成。"
          }
        ],
        items: [
          "最新版本为 2026 年 12 月 29 日的 1.2.0；代码仓库在 2027 年 1 月 1 日仍有提交。",
          "官方列出三类项目：旁白解说、剧情和广告。",
          "智能体可处理脚本、素材、分镜和剪辑，每个阶段都能修改或重做。",
          "成品可导出 MP4，或中国大陆版剪映草稿。",
          "通过自行搭建的 ComfyUI 服务可以实现本地生成。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的项目公开页面。PromptQuorum 未安装也未测试 ArcReel。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 ArcReel 之前",
        content: "**安装前要弄清四件事：模型费用、未签名的 Windows 安装包、诊断数据和网络暴露。**",
        items: [
          "费用：[入门指南](https://docs.arc-reel.com/en/guide/getting-started)称文本、图像、视频和配音调用可能产生费用。提交前会显示预估，并保留用量记录。",
          "Windows：指南称安装包目前未签名，SmartScreen 可能提示警告。macOS 版已签名并经过公证。",
          "诊断：[隐私政策](https://arc-reel.com/en/privacy/)称桌面版和自部署版默认发送匿名使用与错误报告。按[部署文档](https://docs.arc-reel.com/en/ops/deployment)设置 `DO_NOT_TRACK=1` 可关闭。",
          "网络：同一文档说明默认 Compose 会在所有网络接口开放 1241 端口。项目不支持直接暴露到互联网。",
          "替代方案：如果想自己在本机显卡上搭建生成流程，可看 [ComfyUI](/zh/power-local-llm/comfyui-review)。"
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "ArcReel 是什么？",
        content: [
          "**ArcReel 是网页式工作室，打包为桌面应用或 Docker 服务，把一个视频项目从原文带到成片。** 人物、造型、场景、道具和商品参考可跨镜头复用，可对比多个候选并回到旧版本。",
          "内置智能体可使用 API 供应商、本地命令行智能体，或可选地用 Claude Code、Codex、Antigravity 订阅账号登录；使用订阅前请先核对供应商条款。外部客户端可通过 `/mcp` 接入。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**桌面安装包在项目网站和 GitHub Releases 提供；Linux、Intel Mac 和服务器使用 Docker。**"
        ],
        columns: [
          "项目",
          "详情"
        ],
        rows: [
          {
            "项目": "macOS",
            "详情": "仅限 Apple Silicon 的 `.dmg`（测试版）：[下载](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "项目": "Windows",
            "详情": "x64 `.exe` 安装包（测试版）：[下载](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "项目": "Docker",
            "详情": "[Compose 文件与步骤](https://docs.arc-reel.com/en/guide/getting-started)，可用内存至少 2 GB"
          },
          {
            "项目": "价格",
            "详情": "软件免费，模型调用由供应商收费"
          },
          {
            "项目": "官网",
            "详情": "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "项目": "隐私政策",
            "详情": "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub](https://github.com/ArcReel/ArcReel)，AGPL-3.0 并附加署名条款"
          }
        ],
        note: "最新版本是 [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0)，日期为 2026 年 12 月 29 日，附带用于校验安装包的 SHA256SUMS 文件。[NOTICE 文件](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)对修改版增加了署名义务，作者另提供商业许可。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: "**从安装到第一段视频分五步（官方入门指南）。**",
        numberedItems: [
          "安装桌面版；用 Docker 则先执行 `git clone https://github.com/ArcReel/ArcReel.git`，再在 `ArcReel/deploy` 中执行 `cp .env.example .env` 和 `docker compose up -d`。",
          "Docker 方式打开 `http://localhost:1241`，以 `admin` 和 `.env` 中的密码登录。",
          "在 Settings → Providers & Models 中添加 API 密钥并选择默认模型。",
          "在 Settings → Agent → My Agents 中检查创作智能体；桌面版自带 Pi Harness。",
          "新建项目，先生成一张分镜图和一段视频，批量前查看费用估算。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**指南称使用云端模型接口不需要本地 GPU。**",
        items: [
          "桌面测试版：Apple Silicon 的 macOS（arm64，不支持 Intel）或 64 位 Windows，无需 Docker。",
          "Docker：Linux、macOS 或 Windows（WSL2 或 Docker Desktop），建议至少 2 GB 可用内存。",
          "1.2.0 下载大小：macOS `.dmg` 约 321 MB，Windows `.exe` 约 312 MB。",
          "需要能访问模型服务商，并为素材和备份预留磁盘空间。",
          "使用 ComfyUI 时，你的硬件要能运行工作流中的模型。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**本地生成通过你自己运行的 ComfyUI 完成。**",
        items: [
          "ArcReel 通过 HTTP 连接 ComfyUI，本机或另一台机器均可。",
          "把已能运行的工作流以 **Export (API)** JSON 导入，并绑定提示词和输出节点。",
          "自定义供应商可填写基础 URL，支持 OpenAI、Anthropic 或 Gemini 兼容的模型发现。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: "**工作台覆盖脚本、素材、分镜和剪辑。**",
        items: [
          "**两种镜头生成方式。** 分镜转视频或参考素材转视频，并可生成旁白。",
          "**时间线剪辑。** 导出前可在工作室内做多轨剪辑。",
          "**审批级别。** 内置智能体权限可配置；外部 MCP 宿主按自身规则处理。",
          "**用 ComfyUI 作本地引擎。** 导入在 [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) 中已能运行的 API 格式工作流并绑定节点，硬件需能承载其中的模型。",
          "**其他端点。** 自定义供应商可填写基础地址，只要协议受支持，自建服务也能接入。",
          "**候选评分。** 1.2.0 起，你配置的决策模型可以给多个版本打分并标出自动优选，手动选择优先。",
          "**手机布局。** 1.2.0 版本说明介绍了适配窄屏的浏览器布局。",
          "**导出。** MP4 或剪映草稿；项目称 CapCut 兼容性尚未验证。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**三类项目覆盖常见需求。**",
        items: [
          "上传 `.txt`、`.md`、`.docx`、`.epub` 或 `.pdf` 格式的小说或剧本并分集。",
          "用商品素材做广告，广告项目只有一集。",
          "从一句话想法开始（需要已配置的智能体）。",
          "通过 `/mcp` 端点由外部客户端调用。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**官方 FAQ 和指南提醒的问题。**",
        items: [
          "导入 ComfyUI 画布的 **Export** 文件；只有 **Export (API)** 可用。",
          "把中转服务密钥填进内置厂商卡片；应使用自定义供应商。",
          "只看“Test connection”成功：它不发起付费生成，实际生成仍可能失败。",
          "改了 `AUTH_PASSWORD` 却只重启；应运行 `docker compose up -d --force-recreate`。",
          "选错内容模式或生成模式：两者创建后都无法更改。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "希望智能体起草多镜头视频、但由自己逐步审批的创作者。",
          "已在付费使用图像和视频接口、想集中管理参考素材与候选的人。",
          "想在自己工作流外围补上脚本和分镜工具的 ComfyUI 用户。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / GPL 3.0",
            "主要区别": "节点编辑器，自己运行模型；脚本和智能体不是重点"
          },
          {
            "应用": "[MoneyPrinterTurbo](/zh/power-local-llm/moneyprinterturbo-review)",
            "平台": "Mac、Windows、Linux、自部署",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "从主题生成带旁白的短片，人工控制较少"
          },
          {
            "应用": "[AI Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "用自己的视频素材配脚本和配音做短片"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能完全不用付费服务吗？",
            a: "只有当所需每一步都有本地或免费供应商时才行。文档展示了用 ComfyUI 生成图像和视频，但没有承诺全流程离线。"
          },
          {
            q: "桌面版把项目存在哪里？",
            a: "指南称 macOS 在 `~/Library/Application Support/ArcReel/data`，Windows 在 `%LOCALAPPDATA%\\ArcReel\\data`。"
          },
          {
            q: "团队可以共用一个实例吗？",
            a: "安全政策称不支持互不信任的用户共用，因为没有按用户划分的访问控制。"
          },
          {
            q: "提示词和素材如何处理？",
            a: "隐私政策称项目文件和密钥留在你的设备或配置的存储中，模型请求直接发给你选择的供应商。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "ArcReel 适合想要一条可审核的“故事到短视频”路径、并接受繁重生成通常由付费供应商完成的创作者。桌面版是较新的测试版，Windows 版未签名。若内容必须留在自己的硬件上，请先搭好 ComfyUI 部分，并逐一检查供应商设置。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — 产品页面，2026年12月25日读取",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README、发布记录、NOTICE 与安全政策，2026年12月25日读取",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 安装与费用说明",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker、端口与环境变量",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — 本地工作流接入",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — 数据处理与诊断"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[ComfyUI](/zh/power-local-llm/comfyui-review) — 在自己的显卡上运行图像和视频模型。",
          "[MoneyPrinterTurbo](/zh/power-local-llm/moneyprinterturbo-review) — 自动生成带旁白的短视频。",
          "[AI Short Video Factory](/zh/power-local-llm/short-video-factory-review) — 用自己的素材拼成短片。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    theme: "Image & Video Generation",
    title: "ArcReel 리뷰: AI 에이전트가 만드는 숏폼 영상",
    seoTitle: "ArcReel 리뷰: AI 에이전트가 만드는 숏폼 영상",
    intro: "ArcReel은 AI 에이전트의 도움으로 소설, 대본, 상품 소재나 아이디어를 짧은 영상으로 만드는 오픈소스 작업 공간입니다. 앱은 내 컴퓨터나 서버에서 실행되며, 표준 설정은 생성 작업을 외부 모델 서비스에 맡깁니다.",
    metaDescription: "ArcReel 리뷰: AI 에이전트가 소설, 대본, 상품 사진을 편집된 짧은 영상까지 만들고 각 단계를 다시 만들 수 있습니다. 설치 단계, ComfyUI, 비용과 사양을 정리했습니다.",
    twitterDescription: "ArcReel 리뷰: AI 에이전트가 소설, 대본, 상품 사진을 편집된 짧은 영상까지 만들고 각 단계를 다시 만들 수 있습니다. 설치 단계, ComfyUI, 비용과 사양을 정리했습니다.",
    audience: "ArcReel이 내 컴퓨터에서 무엇을 실행하고 외부에 무엇을 보내며 비용이 얼마나 들 수 있는지 알고 싶은 창작자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ArcReel 리뷰",
    targetKeywords: [
      "arcreel 리뷰",
      "arcreel",
      "arcreel 데스크톱",
      "arcreel comfyui",
      "오픈소스 ai 영상 에이전트",
      "소설 영상 변환 ai",
      "arcreel docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "GPU"
    ],
    leadAnswerBlock: "**ArcReel은 오픈소스 AI 영상 작업 공간으로, 에이전트가 소설, 대본, 상품 사진을 편집된 짧은 영상까지 만들며 각 단계를 검토하고 다시 만들 수 있습니다.** **기본적으로 텍스트·이미지·영상·음성 모델은 요금이 청구될 수 있는 원격 서비스이며, 로컬 모델 서비스를 연결해야 내 그래픽카드가 쓰입니다.**",
    quickAnswerTop: {
      ko: {
        question: "ArcReel은 내 컴퓨터에서 영상을 생성합니까?",
        answer: "기본 설정에서는 그렇지 않습니다. 작업 파일은 로컬에 저장되지만 안내서에 따르면 표준 흐름은 원격 모델 API를 호출합니다. 그래도 에이전트가 이야기를 편집된 짧은 영상까지 단계별로 만듭니다.",
        bullets: [
          "데스크톱 베타는 Apple Silicon Mac과 64비트 Windows를 지원합니다.",
          "ComfyUI 워크플로를 이미지·영상 엔드포인트로 쓸 수 있습니다.",
          "익명 진단 전송은 끄기 전까지 켜져 있습니다."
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
        label: "ArcReel 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "ArcReel란?",
        anchor: "what-is-arcreel"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설정 단계",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 도구와 대안",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ArcReel은 AI 에이전트가 짧은 영상을 기획하고 최종 편집 전에 사용자가 각 단계를 검토하는 오픈소스 스튜디오입니다."
          },
          {
            type: "plain-terms",
            text: "이야기나 상품 사진을 주면 대본과 장면을 짜고, 이미지와 영상은 보통 외부 AI 서비스가 만듭니다."
          }
        ],
        items: [
          "최신 버전은 2026년 12월 29일의 1.2.0이며, 저장소에는 2027년 1월 1일에도 커밋이 있습니다.",
          "프로젝트는 내레이션, 드라마, 광고 세 가지 유형을 안내합니다.",
          "에이전트가 대본, 소재, 스토리보드, 편집을 맡을 수 있고 각 단계를 수정하거나 다시 만들 수 있습니다.",
          "결과물은 MP4 또는 중국 본토판 Jianying 초안으로 내보냅니다.",
          "직접 구축한 ComfyUI 서비스를 통하면 로컬 생성이 가능합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 프로젝트 공개 자료 기준입니다. PromptQuorum은 ArcReel을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "ArcReel 설치 전에 확인할 것",
        content: "**설치 전에 모델 비용, 서명되지 않은 Windows 설치 파일, 진단 데이터, 네트워크 노출 네 가지를 확인하십시오.**",
        items: [
          "비용: [시작 안내서](https://docs.arc-reel.com/en/guide/getting-started)에 따르면 텍스트, 이미지, 영상, 내레이션 호출에는 요금이 발생할 수 있습니다. 제출 전에 예상 비용을 보여 주고 사용 기록을 남깁니다.",
          "Windows: 안내서에 따르면 설치 파일은 아직 서명되지 않아 SmartScreen 경고가 나타날 수 있습니다. macOS 앱은 서명과 공증을 거쳤습니다.",
          "진단: [개인정보처리방침](https://arc-reel.com/en/privacy/)은 데스크톱과 자체 호스팅 설치가 기본적으로 익명 사용·오류 보고를 보낸다고 밝힙니다. [배포 안내서](https://docs.arc-reel.com/en/ops/deployment)에 따르면 `DO_NOT_TRACK=1`로 끌 수 있습니다.",
          "네트워크: 같은 안내서에 따르면 기본 Compose 파일은 1241 포트를 모든 인터페이스에 엽니다. 인터넷에 직접 노출하는 구성은 지원하지 않습니다.",
          "대안: 내 GPU에서 생성 과정을 직접 구성하려면 [ComfyUI](/ko/power-local-llm/comfyui-review)가 있습니다."
        ]
      },
      overview: {
        id: "what-is-arcreel",
        title: "ArcReel란?",
        content: [
          "**ArcReel은 데스크톱 앱이나 Docker 서비스로 제공되는 웹 방식 스튜디오로, 원문에서 최종 편집까지 영상 프로젝트를 이끕니다.** 인물, 의상, 장면, 소품, 상품 참조를 장면마다 재사용하고 여러 후보를 비교하며 이전 버전으로 되돌릴 수 있습니다.",
          "내장 에이전트는 API 제공업체, 로컬 명령줄 에이전트, 또는 선택적으로 Claude Code·Codex·Antigravity 구독 계정 로그인으로 구동합니다. 구독을 이렇게 쓰기 전에 제공업체 약관을 확인하십시오. 외부 클라이언트는 `/mcp`로 연결합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**데스크톱 설치 파일은 프로젝트 사이트와 GitHub Releases에 있으며, Linux·Intel Mac·서버는 Docker를 사용합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS",
            "내용": "Apple Silicon 전용 `.dmg` 베타: [다운로드](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "항목": "Windows",
            "내용": "x64 설치 `.exe` 베타: [다운로드](https://github.com/ArcReel/ArcReel/releases/latest)"
          },
          {
            "항목": "Docker",
            "내용": "[Compose 파일과 절차](https://docs.arc-reel.com/en/guide/getting-started), 여유 메모리 2 GB 이상"
          },
          {
            "항목": "가격",
            "내용": "소프트웨어는 무료, 모델 호출은 제공업체가 청구"
          },
          {
            "항목": "웹사이트",
            "내용": "[arc-reel.com](https://arc-reel.com)"
          },
          {
            "항목": "개인정보",
            "내용": "[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/ArcReel/ArcReel), 저작자 표시 조건이 추가된 AGPL-3.0"
          }
        ],
        note: "최신 버전은 2026년 12월 29일 자 [1.2.0](https://github.com/ArcReel/ArcReel/releases/tag/v1.2.0)이며, 설치 파일 확인용 SHA256SUMS가 함께 제공됩니다. [NOTICE 파일](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)은 수정 버전에 표시 의무를 더하며, 별도의 상업용 라이선스도 제공합니다."
      },
      setup: {
        id: "setup",
        title: "설정 단계",
        content: "**설치부터 첫 클립까지 다섯 단계입니다(공식 시작 안내).**",
        numberedItems: [
          "데스크톱 앱을 설치하거나, Docker라면 `git clone https://github.com/ArcReel/ArcReel.git` 후 `ArcReel/deploy`에서 `cp .env.example .env`와 `docker compose up -d`를 실행합니다.",
          "Docker는 `http://localhost:1241`을 열고 `.env`의 비밀번호로 `admin` 계정에 로그인합니다.",
          "Settings → Providers & Models에서 API 키를 추가하고 기본 모델을 고릅니다.",
          "Settings → Agent → My Agents에서 창작 에이전트를 확인합니다. 데스크톱 앱에는 Pi Harness가 포함됩니다.",
          "프로젝트를 만들고 스토리보드 한 장과 영상 하나를 생성한 뒤, 일괄 실행 전에 비용 추정치를 확인합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**안내에 따르면 클라우드 모델 API에는 로컬 GPU가 필요 없습니다.**",
        items: [
          "데스크톱 베타: Apple Silicon macOS(arm64, Intel 불가) 또는 64비트 Windows. Docker 불필요.",
          "Docker: Linux, macOS, Windows(WSL2 또는 Docker Desktop), 여유 메모리 2GB 이상 권장.",
          "1.2.0 다운로드 크기: macOS `.dmg` 약 321MB, Windows `.exe` 약 312MB.",
          "모델 제공사에 접속할 네트워크와 미디어·백업용 디스크 공간.",
          "ComfyUI를 쓰면 워크플로의 모델을 돌릴 하드웨어가 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**로컬 생성은 직접 실행하는 ComfyUI를 거칩니다.**",
        items: [
          "ArcReel은 HTTP로 ComfyUI에 연결하며, 같은 컴퓨터나 다른 컴퓨터 모두 가능합니다.",
          "작동하는 워크플로를 **Export (API)** JSON으로 가져와 프롬프트와 출력 노드를 연결합니다.",
          "사용자 지정 제공사는 OpenAI, Anthropic, Gemini 호환 모델 검색을 지원하는 기본 URL을 받습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: "**대본, 소재, 스토리보드, 편집까지 다룹니다.**",
        items: [
          "**두 가지 장면 생성 방식.** 스토리보드에서 영상 또는 참조에서 영상으로 만들고 내레이션을 붙입니다.",
          "**타임라인 편집기.** 내보내기 전에 스튜디오에서 멀티트랙 편집을 합니다.",
          "**승인 단계.** 내장 에이전트 권한은 설정할 수 있고 외부 MCP 호스트는 자체 방식을 따릅니다.",
          "**로컬 엔진으로서의 ComfyUI.** [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui)에서 이미 동작하는 API 형식 워크플로를 가져와 노드를 연결합니다. 해당 모델을 감당할 하드웨어가 필요합니다.",
          "**기타 엔드포인트.** 사용자 정의 제공업체에 기본 URL을 넣을 수 있어, 지원 프로토콜이면 직접 운영하는 서비스도 추가됩니다.",
          "**후보 채점.** 1.2.0부터 직접 설정한 판단 모델이 여러 버전을 채점해 자동 추천을 표시할 수 있으며, 수동 선택이 우선합니다.",
          "**모바일 화면.** 1.2.0 릴리스 노트는 좁은 화면용 브라우저 배치를 설명합니다.",
          "**내보내기.** MP4 또는 Jianying 초안. 프로젝트는 CapCut 호환성은 아직 확인되지 않았다고 밝힙니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**세 가지 프로젝트 유형이 주요 용도를 다룹니다.**",
        items: [
          "소설이나 대본을 `.txt`, `.md`, `.docx`, `.epub`, `.pdf`로 올려 회차를 나눕니다.",
          "상품 소재로 광고를 만듭니다. 광고 프로젝트는 1회 분량입니다.",
          "한 줄 아이디어로 시작합니다(에이전트 설정 필요).",
          "`/mcp` 엔드포인트로 외부 클라이언트에서 조작합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**FAQ와 안내 문서가 주의하는 점입니다.**",
        items: [
          "ComfyUI 화면 배치용 **Export** 파일을 가져오는 것. **Export (API)**만 됩니다.",
          "중계 서비스 키를 내장 제공사 카드에 넣는 것. 사용자 지정 제공사를 쓰십시오.",
          "\"Test connection\" 성공만 믿는 것. 유료 생성 호출을 하지 않아 실제 생성은 실패할 수 있습니다.",
          "`AUTH_PASSWORD`를 바꾸고 재시작만 하는 것. `docker compose up -d --force-recreate`로 다시 만드십시오.",
          "콘텐츠 방식이나 생성 방식을 잘못 고르는 것. 둘 다 생성 후에는 바꿀 수 없습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "에이전트에게 여러 장면의 영상 초안을 맡기되 단계는 직접 승인하려는 창작자.",
          "이미지·영상 API를 이미 유료로 쓰며 참조와 후보를 한곳에서 관리하려는 사람.",
          "자신의 워크플로에 대본과 스토리보드 도구를 더하려는 ComfyUI 사용자."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL 3.0",
            "주요 차이": "모델을 직접 실행하는 노드 편집기로, 대본과 에이전트가 중심은 아닙니다"
          },
          {
            "앱": "[MoneyPrinterTurbo](/ko/power-local-llm/moneyprinterturbo-review)",
            "플랫폼": "Mac, Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "주제를 내레이션 쇼츠로 바꾸며 수동 조정이 적습니다"
          },
          {
            "앱": "[AI Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "내 영상 클립에 대본과 음성을 더해 쇼츠를 만듭니다"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "유료 서비스 없이 쓸 수 있습니까?",
            a: "필요한 모든 단계에 로컬 또는 무료 제공업체가 있을 때만 가능합니다. 문서는 이미지와 영상에 ComfyUI를 쓰는 방법을 보여 주지만 완전 오프라인 흐름을 약속하지는 않습니다."
          },
          {
            q: "데스크톱 앱은 프로젝트를 어디에 저장합니까?",
            a: "안내서에 따르면 macOS는 `~/Library/Application Support/ArcReel/data`, Windows는 `%LOCALAPPDATA%\\ArcReel\\data`입니다."
          },
          {
            q: "팀이 하나의 인스턴스를 공유할 수 있습니까?",
            a: "보안 정책에 따르면 사용자별 접근 제어가 없어 서로 신뢰하지 않는 사용자 간 공유는 지원하지 않습니다."
          },
          {
            q: "프롬프트와 미디어는 어떻게 처리됩니까?",
            a: "개인정보처리방침은 프로젝트 파일과 키가 기기나 설정한 저장소에 남고 모델 요청은 선택한 제공업체로 직접 간다고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "ArcReel은 이야기에서 짧은 영상까지 검토 가능한 단계를 원하고, 무거운 생성이 대개 유료 제공업체에서 이뤄진다는 점을 받아들이는 창작자에게 맞습니다. 데스크톱 앱은 최근의 베타이며 Windows 빌드는 서명되지 않았습니다. 작업이 내 하드웨어에 남아야 한다면 ComfyUI 쪽을 먼저 갖추고 제공업체 설정을 하나씩 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[arc-reel.com](https://arc-reel.com/en/) — 제품 페이지, 2026년 12월 25일 확인",
          "[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, 릴리스, NOTICE, 보안 정책, 2026년 12월 25일 확인",
          "[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 설치와 비용 안내",
          "[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, 포트, 환경 변수",
          "[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — 로컬 워크플로 연결",
          "[Privacy Policy](https://arc-reel.com/en/privacy/) — 데이터 처리와 진단"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[ComfyUI](/ko/power-local-llm/comfyui-review) — 내 GPU에서 이미지·영상 모델 실행.",
          "[MoneyPrinterTurbo](/ko/power-local-llm/moneyprinterturbo-review) — 내레이션 쇼츠 자동 제작.",
          "[AI Short Video Factory](/ko/power-local-llm/short-video-factory-review) — 내 클립으로 만드는 쇼츠.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
