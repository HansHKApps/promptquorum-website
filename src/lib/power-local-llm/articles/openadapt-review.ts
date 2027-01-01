// OpenAdapt Review: record a GUI workflow once, replay it as a checked program (OpenAdaptAI/OpenAdapt, MIT)
// Slug: openadapt-review
// Companion to: browser-use-review, open-interpreter-review, local-operator-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/OpenAdaptAI/OpenAdapt README, CODE_SIGNING_POLICY.md, releases API;
// docs.openadapt.ai (first workflow, desktop, limits, data handling, security); openadapt.ai download, pricing, privacy-policy, terms;
// Hugging Face model card openadapt-veto-4b-r6. Fact file: docs/name-search-facts/openadapt.md.
// Cloud prices are vendor-billed US-dollar SaaS plans: canonical fallback note kept in de/fr/es/ja/pt/ko.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    originalSource: "https://openadapt.ai/",
    nugget: {
      angle: "record a GUI task once and replay it with record checks",
      fact: "The README says OpenAdapt records a task once, compiles it into a program and replays it with record checks, with no model calls in a healthy run.",
      sourceUrl: "https://github.com/OpenAdaptAI/OpenAdapt#readme",
      readDate: "2027-01-01"
    },
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/openadapt-review-hero-en.webp",
    title: "OpenAdapt Review: Record a GUI Task Once, Replay It",
    seoTitle: "OpenAdapt Review: Record a GUI Task Once, Replay It",
    intro: "OpenAdapt is an open-source tool that records a task in a browser or desktop application once, turns it into a program and replays it with checks. This review covers setup, requirements, models, privacy and price.",
    metaDescription: "OpenAdapt records a GUI task once and replays it with record checks, on Windows and Mac desktops. Setup, models and privacy notes.",
    twitterDescription: "OpenAdapt records a GUI task once and replays it with record checks, on Windows and Mac desktops. Setup, models and privacy notes.",
    audience: "Teams and developers who repeat the same data entry in web or desktop applications and want to know what OpenAdapt checks before it saves.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenAdapt review",
    targetKeywords: [
      "openadapt review",
      "openadapt ai",
      "openadapt github",
      "openadapt desktop",
      "record and replay automation",
      "computer use agent local",
      "openadapt pricing"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt is a free, MIT-licensed tool that compiles a demonstrated browser or desktop task into a program it can replay without model calls.** It checks which record is open before an important click and stops when a check fails, according to the project.",
    quickAnswerTop: {
      en: {
        question: "Does OpenAdapt need an AI model to replay a task?",
        answer: "No, not for a normal run: the project says healthy replay makes no generative-model calls, and model help for repairs is off unless you turn it on.",
        bullets: [
          "The engine is MIT licensed; the hosted cloud is paid.",
          "Desktop app 0.45.1 (31 December 2026) installers are labelled candidates.",
          "A replay performs real actions, including saves."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "What Is OpenAdapt?",
        anchor: "what-is-openadapt"
      },
      {
        label: "Before You Install OpenAdapt",
        anchor: "before-you-install"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up OpenAdapt",
        anchor: "setup"
      },
      {
        label: "Features the Project Lists",
        anchor: "features"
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
        label: "Data, Privacy and Limits",
        anchor: "data-and-limits"
      },
      {
        label: "What OpenAdapt Costs",
        anchor: "pricing"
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
            text: "OpenAdapt records a task once and replays it as a checked program on your own computer."
          },
          {
            type: "plain-terms",
            text: "You show it the steps one time. Later it repeats them, checks that the right record is on screen and stops when a check fails."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested OpenAdapt. This review rests on the repository, documentation and website."
          }
        ],
        items: [
          "Latest releases: command-line package 1.28.0 (8 December 2026) and [desktop app 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31 December 2026).",
          "MIT license; free to run locally.",
          "Records in a browser and in Windows, macOS, Linux, RDP and Citrix applications.",
          "The Windows desktop installers carry no publisher signature and the macOS ones no Apple notarization; compare the SHA-256 value with the release’s checksum file before you open one.",
          "Built by MLDSAI Inc. in Toronto, Canada."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "What Is OpenAdapt?",
        content: [
          "**OpenAdapt is a computer-use tool: you demonstrate a task, it compiles the recording into a program and runs that program with checks before and after saves.** It can also wrap agents such as Claude Code, Codex or Browser Use, according to the [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).",
          "It can use local AI: the maker publishes an optional 4B verifier model, [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6), under Apache-2.0, and states it needs 3.15 GB of GPU memory. A local or remote model endpoint can also be configured; a remote one receives what is sent to it, including screen content.",
          "Version numbers differ by part: the command-line package is 1.28.0 (8 December 2026) and the desktop app 0.45.1 (31 December 2026). The project says its current version differs from the older releases before 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenAdapt",
        content: "**OpenAdapt clicks, types and saves in your real applications, so start on a test copy.**",
        items: [
          "Easy to miss: the [install guide](https://docs.openadapt.ai/how-to/desktop/) lists the Windows installers with no publisher signature and the macOS ones as ad hoc signed without Apple notarization. Compare the SHA-256 value with the SHA256SUMS file of the same release before you open one.",
          "Be careful: the [README](https://github.com/OpenAdaptAI/OpenAdapt#readme) says a flow replay performs every recorded action, including real saves, without asking for approval.",
          "Know the limit: a VERIFIED result covers only the [record checks you configured](https://docs.openadapt.ai/explanation/limits/); in one program for the medical records system OpenEMR, the project says 4 to 7 of 12 clicks had a right-record check.",
          "Alternatives: [Browser Use](/power-local-llm/browser-use-review) if a model should drive the browser at run time, [Open Interpreter](/power-local-llm/open-interpreter-review) for a terminal coding agent, [Local Operator](/power-local-llm/local-operator-review) for a general desktop agent."
        ],
        note: "Read on 1 January 2027."
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**There are two routes: a command-line package, or desktop installers for Windows, macOS and Linux.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Command line",
            "How to get it": "Commands below"
          },
          {
            Option: "Desktop installers",
            "How to get it": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            Option: "Chrome extension",
            "How to get it": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            Option: "Website",
            "How to get it": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "The download page calls the desktop files candidates. On Linux they carry a GitHub attestation. The documented quickstart command uses Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**You need Python for the command line, or one of the desktop installers.**"
        ],
        items: [
          "Command line: Python 3.11 or newer, per [PyPI](https://pypi.org/project/openadapt/); the documented commands use 3.12.",
          "Desktop app: Windows x64, macOS on Apple silicon or Intel, or Linux x64.",
          "Optional local verifier model: 3.15 GB of GPU memory, per its model card.",
          "Replay itself needs no model; no other hardware minimum is stated."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up OpenAdapt",
        content: [
          "**Start with a task that changes nothing, on a test copy.** The steps follow the [first workflow tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "Install with `python -m pip install --upgrade openadapt`, then run `openadapt doctor --backend web`.",
          "Record: `openadapt flow record --url https://staging.your-app.example --out rec`, do the task, close the browser.",
          "Compile: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "Inspect: `openadapt flow visualize bundle --out graph.html` and `openadapt flow lint bundle`.",
          "Replay: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run`, then read `run/REPORT.md`.",
          "For desktop apps on macOS, turn on Screen Recording, Accessibility and Input Monitoring, then reopen OpenAdapt."
        ]
      },
      features: {
        id: "features",
        title: "Features the Project Lists",
        content: "**The project lists these features.**",
        items: [
          "**Record and compile.** One demonstration becomes a program whose steps you can inspect.",
          "**Record checks.** It checks which record is open before an important click and reads the result back.",
          "**Halts.** An uncertain save pauses for a person to review and approve.",
          "**Receipts.** A report records how each save was checked; it is signed only if you set up a key.",
          "**Agent access.** Compiled workflows can be served to MCP clients."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Commands from the [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` runs the bundled demo without an account or API key.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` gives Claude Code the sandbox workflow as an MCP server.",
          "`openadapt verify receipt.json` checks a saved receipt.",
          "`openadapt diff --demo` compares recorded runs."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These follow from the tutorial, install guide and limits page.**"
        ],
        items: [
          "Expecting `VERIFIED` from a plain replay: expect `COMPLETED_UNVERIFIED` without record checks.",
          "Starting with a task that saves: a replay performs the recorded actions without asking.",
          "Not reopening the app on macOS after granting Screen Recording.",
          "Recording a Windows app that runs as administrator without running OpenAdapt the same way: the window records blank.",
          "Keeping an old qualification after the target application changes.",
          "Sharing `REPORT.md` without review: it can contain identifiers."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "Data, Privacy and Limits",
        itemHeadings: true,
        content: [
          "**Recordings and run reports stay on your computer by default, but they can contain personal data.**",
          "The [data handling page](https://docs.openadapt.ai/security/data-handling/) says recordings and reports hold record identifiers on purpose. Masking needs an extra package and a setting, so encrypt the disk and review a report before you share it.",
          "The [privacy notice](https://openadapt.ai/privacy-policy) names MLDSAI Inc. as the operator. The website itself uses analytics tools. The maker describes HIPAA and SOC 2 work as still in progress, and its [terms](https://openadapt.ai/terms-of-service) keep regulated data out of self-serve hosted plans."
        ],
        columns: [
          "Question",
          "What the project says"
        ],
        rows: [
          {
            Question: "Model calls on replay",
            "What the project says": "None in a healthy run"
          },
          {
            Question: "Network use",
            "What the project says": "The app and checks can still use it"
          },
          {
            Question: "Masking",
            "What the project says": "Optional; needs setup"
          },
          {
            Question: "New app version",
            "What the project says": "Needs a new qualification"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "What OpenAdapt Costs",
        content: "**The local engine is free; the hosted cloud is a paid service.** The [pricing page](https://openadapt.ai/pricing) lists 100 free cloud runs a month, self-serve from $0.05 per run, a $79 per month Builder plan, a $499 per month dedicated runner and managed production from $2,000 per month. The [pricing page](https://openadapt.ai/pricing) also lists Desktop Pro at $149 a month, or $129 a month billed annually, with a 14-day trial."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Browser Use](/power-local-llm/browser-use-review)",
            Platforms: "Mac, Windows, Linux, Web",
            License: "MIT",
            "Key difference": "A model drives the browser"
          },
          {
            App: "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Apache 2.0",
            "Key difference": "Terminal coding agent"
          },
          {
            App: "[Local Operator](/power-local-llm/local-operator-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Key difference": "General agent, desktop and CLI"
          }
        ],
        note: "Check each project’s own pages for current licences and platforms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does OpenAdapt send my screen to the cloud?",
            a: "Not by default, according to the project: local runs stay on your machine. Connecting an agent, a remote model or the hosted cloud changes what leaves it."
          },
          {
            q: "Why does Windows warn about the installer?",
            a: "The files have no publisher signature yet. The [code signing policy](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) describes a plan to sign future Windows releases; it does not cover macOS."
          },
          {
            q: "Can I use OpenAdapt commercially?",
            a: "The engine is under the [MIT license](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE), which permits commercial use if the notice stays with the code. The hosted cloud has its own terms."
          },
          {
            q: "Who makes OpenAdapt?",
            a: "MLDSAI Inc. in Toronto, Canada, with open-source contributors."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenAdapt is an actively developed, open-source option for repeating the same data entry with checks instead of asking a model each time. It suits people willing to test on a staging copy and to verify downloads by hand; if you need signed installers or a ready-made chat agent, look elsewhere for now."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OpenAdapt README](https://github.com/OpenAdaptAI/OpenAdapt#readme): features, commands and replay warning, read 1 January 2027.",
          "[Install the desktop app](https://docs.openadapt.ai/how-to/desktop/): signing status of each installer.",
          "[Release v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): published 8 December 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[Limits](https://docs.openadapt.ai/explanation/limits/): what a result proves.",
          "[Pricing](https://openadapt.ai/pricing) and [privacy notice](https://openadapt.ai/privacy-policy), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Browser Use Review](/power-local-llm/browser-use-review): a library for browser agents.",
          "[Open Interpreter Review](/power-local-llm/open-interpreter-review): a coding agent in the terminal.",
          "[Local Operator Review](/power-local-llm/local-operator-review): a desktop agent.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "OpenAdapt Review: Record a GUI Task Once, Replay It",
      description: "OpenAdapt records a GUI task once and replays it with record checks, on Windows and Mac desktops. Setup, models and privacy notes.",
      url: "https://www.promptquorum.com/power-local-llm/openadapt-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Teams and developers who automate repeated data entry in browser and desktop applications"
      },
      about: [
        {
          "@type": "Thing",
          name: "OpenAdapt"
        },
        {
          "@type": "Thing",
          name: "Computer-use agents"
        },
        {
          "@type": "Thing",
          name: "Workflow automation"
        },
        {
          "@type": "Thing",
          name: "MLDSAI Inc."
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openadapt-review"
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
          name: "OpenAdapt Review",
          item: "https://www.promptquorum.com/power-local-llm/openadapt-review"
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
    heroImage: "/images/openadapt-review-hero-de.webp",
    title: "OpenAdapt Review: GUI-Aufgaben abspielen",
    seoTitle: "OpenAdapt Review: GUI-Aufgaben abspielen",
    intro: "OpenAdapt ist ein quelloffenes Werkzeug, das eine Aufgabe im Browser oder in einer Desktop-Anwendung einmal aufzeichnet, daraus ein Programm erstellt und es mit Prüfungen wiederholt. Diese Rezension behandelt Einrichtung, Anforderungen, Modelle, Datenschutz und Preis.",
    metaDescription: "OpenAdapt nimmt eine GUI-Aufgabe einmal auf und spielt sie mit Aufzeichnungsprüfung wieder ab, auf Windows- und Mac-Desktops. Setup, Modelle, Datenschutz.",
    twitterDescription: "OpenAdapt nimmt eine GUI-Aufgabe einmal auf und spielt sie mit Aufzeichnungsprüfung wieder ab, auf Windows- und Mac-Desktops. Setup, Modelle, Datenschutz.",
    audience: "Teams und Entwickler, die dieselbe Dateneingabe in Web- oder Desktop-Anwendungen wiederholen und wissen wollen, was OpenAdapt vor dem Speichern prüft.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenAdapt Überblick",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt desktop",
      "aufgaben aufzeichnen und wiederholen",
      "computer use agent lokal",
      "openadapt preise"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt ist ein kostenloses Werkzeug unter MIT-Lizenz, das eine vorgemachte Browser- oder Desktop-Aufgabe in ein Programm übersetzt, das ohne Modellaufrufe läuft.** Laut Projekt prüft es vor einem wichtigen Klick, welcher Datensatz geöffnet ist, und stoppt, wenn eine Prüfung fehlschlägt.",
    quickAnswerTop: {
      de: {
        question: "Braucht OpenAdapt ein KI-Modell zum Wiederholen?",
        answer: "Für einen normalen Lauf nicht: Laut Projekt macht die Wiederholung ohne Störung keine Aufrufe generativer Modelle; Modellhilfe bei Reparaturen ist aus, bis Sie sie einschalten.",
        bullets: [
          "Die Engine steht unter MIT-Lizenz; die gehostete Cloud kostet Geld.",
          "Die Installer der Desktop-App 0.45.1 (31. Dezember 2026) gelten als Kandidaten.",
          "Eine Wiederholung führt echte Aktionen aus, auch Speichern."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Was ist OpenAdapt?",
        anchor: "what-is-openadapt"
      },
      {
        label: "Bevor Sie OpenAdapt installieren",
        anchor: "before-you-install"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "OpenAdapt einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen laut Projekt",
        anchor: "features"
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
        label: "Daten, Datenschutz und Grenzen",
        anchor: "data-and-limits"
      },
      {
        label: "Was OpenAdapt kostet",
        anchor: "pricing"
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
        label: "Weiterlesen",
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
            text: "OpenAdapt zeichnet eine Aufgabe einmal auf und wiederholt sie als geprüftes Programm auf Ihrem Rechner."
          },
          {
            type: "plain-terms",
            text: "Sie machen die Schritte einmal vor. Später wiederholt das Programm sie, prüft, ob der richtige Datensatz offen ist, und hält bei einer fehlgeschlagenen Prüfung an."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat OpenAdapt nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Website."
          }
        ],
        items: [
          "Neueste Versionen: Kommandozeilenpaket 1.28.0 (8. Dezember 2026) und [Desktop-App 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31. Dezember 2026).",
          "MIT-Lizenz; lokal kostenlos nutzbar.",
          "Zeichnet im Browser sowie in Windows-, macOS-, Linux-, RDP- und Citrix-Anwendungen auf.",
          "Die Windows-Installer haben keine Herausgebersignatur, die macOS-Dateien keine Apple-Beglaubigung; vergleichen Sie vor dem Öffnen den SHA-256-Wert mit der Prüfsummendatei der Version.",
          "Entwickelt von MLDSAI Inc. in Toronto, Kanada."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "Was ist OpenAdapt?",
        content: [
          "**OpenAdapt ist ein Computer-Use-Werkzeug: Sie machen eine Aufgabe vor, es übersetzt die Aufzeichnung in ein Programm und führt dieses mit Prüfungen vor und nach dem Speichern aus.** Laut [README](https://github.com/OpenAdaptAI/OpenAdapt#readme) kann es auch Agenten wie Claude Code, Codex oder Browser Use umschließen.",
          "Lokale KI ist möglich: Der Anbieter veröffentlicht ein optionales 4B-Prüfmodell, [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6), unter Apache-2.0 und gibt 3,15 GB Grafikspeicher an. Auch ein lokaler oder entfernter Modell-Endpunkt lässt sich einstellen; ein entfernter erhält, was an ihn gesendet wird, einschließlich Bildschirminhalten.",
          "Die Teile haben eigene Versionsnummern: Das Kommandozeilenpaket ist bei 1.28.0 (8. Dezember 2026), die Desktop-App bei 0.45.1 (31. Dezember 2026). Laut Projekt unterscheidet sich die heutige Fassung von den älteren Versionen vor 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie OpenAdapt installieren",
        content: "**OpenAdapt klickt, tippt und speichert in Ihren echten Anwendungen. Beginnen Sie deshalb mit einer Testkopie.**",
        items: [
          "Leicht zu übersehen: Die [Installationsanleitung](https://docs.openadapt.ai/how-to/desktop/) führt die Windows-Installer ohne Herausgebersignatur und die macOS-Dateien nur ad hoc signiert, ohne Apple-Beglaubigung. Vergleichen Sie vor dem Öffnen den SHA-256-Wert mit der Datei SHA256SUMS derselben Version.",
          "Vorsicht: Laut [README](https://github.com/OpenAdaptAI/OpenAdapt#readme) führt ein „flow replay“ jede aufgezeichnete Aktion aus, auch echtes Speichern, ohne um Freigabe zu bitten.",
          "Die Grenze: Das Ergebnis VERIFIED deckt nur die [eingerichteten Datensatzprüfungen](https://docs.openadapt.ai/explanation/limits/) ab; in einem Programm für das Patientenaktensystem OpenEMR hatten laut Projekt nur 4 bis 7 von 12 Klicks eine Prüfung des richtigen Datensatzes.",
          "Alternativen: [Browser Use](/de/power-local-llm/browser-use-review), wenn ein Modell den Browser zur Laufzeit steuern soll, [Open Interpreter](/de/power-local-llm/open-interpreter-review) als Coding-Agent im Terminal, [Local Operator](/de/power-local-llm/local-operator-review) als allgemeiner Desktop-Agent."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        itemHeadings: true,
        content: [
          "**Es gibt zwei Wege: ein Kommandozeilenpaket oder Desktop-Installer für Windows, macOS und Linux.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Kommandozeile",
            "So bekommen Sie es": "Befehle unten"
          },
          {
            Option: "Desktop-Installer",
            "So bekommen Sie es": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            Option: "Chrome-Erweiterung",
            "So bekommen Sie es": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "Die Download-Seite nennt die Desktop-Dateien Kandidaten. Unter Linux haben sie eine GitHub-Attestierung. Der dokumentierte Schnellstart-Befehl nutzt Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        content: [
          "**Sie brauchen Python für die Kommandozeile oder einen der Desktop-Installer.**"
        ],
        items: [
          "Kommandozeile: Python 3.11 oder neuer laut [PyPI](https://pypi.org/project/openadapt/); die Dokumentation nutzt 3.12.",
          "Desktop-App: Windows x64, macOS auf Apple Silicon oder Intel oder Linux x64.",
          "Optionales lokales Prüfmodell: 3,15 GB Grafikspeicher laut Modellkarte.",
          "Die Wiederholung selbst braucht kein Modell; weitere Mindesthardware ist nicht angegeben."
        ]
      },
      setup: {
        id: "setup",
        title: "OpenAdapt einrichten",
        content: [
          "**Beginnen Sie mit einer Aufgabe, die nichts ändert, in einer Testkopie.** Die Schritte folgen dem [Tutorial zum ersten Workflow](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "Installieren Sie mit `python -m pip install --upgrade openadapt` und führen Sie `openadapt doctor --backend web` aus.",
          "Aufzeichnen: `openadapt flow record --url https://staging.your-app.example --out rec`, Aufgabe erledigen, Browser schließen.",
          "Übersetzen: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "Prüfen: `openadapt flow visualize bundle --out graph.html` und `openadapt flow lint bundle`.",
          "Wiederholen: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run`, dann `run/REPORT.md` lesen.",
          "Für Desktop-Apps unter macOS Bildschirmaufnahme, Bedienungshilfen und Eingabeüberwachung erlauben und OpenAdapt neu öffnen."
        ]
      },
      features: {
        id: "features",
        title: "Funktionen laut Projekt",
        content: "**Diese Funktionen nennt das Projekt.**",
        items: [
          "**Aufzeichnen und übersetzen.** Aus einer Vorführung wird ein Programm, dessen Schritte Sie ansehen können.",
          "**Datensatzprüfungen.** Vor einem wichtigen Klick wird der offene Datensatz geprüft und das Ergebnis zurückgelesen.",
          "**Anhalten.** Bei unsicherem Speichern wartet das Programm auf Prüfung und Freigabe.",
          "**Belege.** Ein Bericht hält fest, wie jedes Speichern geprüft wurde; signiert nur, wenn Sie einen Schlüssel einrichten.",
          "**Agentenzugriff.** Fertige Abläufe lassen sich MCP-Clients anbieten."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Befehle aus dem [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` startet die mitgelieferte Demo ohne Konto und API-Schlüssel.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` gibt Claude Code den Sandbox-Workflow als MCP-Server.",
          "`openadapt verify receipt.json` prüft einen gespeicherten Beleg.",
          "`openadapt diff --demo` vergleicht aufgezeichnete Läufe."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Sie ergeben sich aus Tutorial, Installationsanleitung und Grenzen-Seite.**"
        ],
        items: [
          "`VERIFIED` von einer einfachen Wiederholung erwarten: Ohne Datensatzprüfungen kommt `COMPLETED_UNVERIFIED`.",
          "Mit einer speichernden Aufgabe beginnen: Die Wiederholung führt die Aktionen ohne Rückfrage aus.",
          "Die App unter macOS nach der Freigabe der Bildschirmaufnahme nicht neu öffnen.",
          "Eine als Administrator laufende Windows-App aufzeichnen, ohne OpenAdapt ebenso zu starten: Das Fenster bleibt leer.",
          "Eine alte Qualifizierung behalten, obwohl sich die Zielanwendung geändert hat.",
          "`REPORT.md` ungeprüft teilen: Es kann Kennungen enthalten."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "Daten, Datenschutz und Grenzen",
        itemHeadings: true,
        content: [
          "**Aufzeichnungen und Berichte bleiben ab Werk auf Ihrem Rechner, können aber personenbezogene Daten enthalten.**",
          "Laut [Seite zur Datenverarbeitung](https://docs.openadapt.ai/security/data-handling/) enthalten Aufzeichnungen und Berichte absichtlich Kennungen der Datensätze. Das Maskieren braucht ein Zusatzpaket und eine Einstellung; verschlüsseln Sie den Datenträger und prüfen Sie Berichte vor dem Teilen.",
          "Die [Datenschutzerklärung](https://openadapt.ai/privacy-policy) nennt MLDSAI Inc. als Betreiberin. Die Website selbst nutzt Analysedienste. HIPAA- und SOC-2-Arbeiten beschreibt der Anbieter als noch laufend, und seine [Nutzungsbedingungen](https://openadapt.ai/terms-of-service) schließen regulierte Daten aus den selbst buchbaren Cloud-Tarifen aus."
        ],
        columns: [
          "Frage",
          "Laut Projekt"
        ],
        rows: [
          {
            Frage: "Modellaufrufe beim Lauf",
            "Laut Projekt": "Keine im störungsfreien Lauf"
          },
          {
            Frage: "Netzwerk",
            "Laut Projekt": "App und Prüfungen dürfen es nutzen"
          },
          {
            Frage: "Maskierung",
            "Laut Projekt": "Optional; muss eingerichtet werden"
          },
          {
            Frage: "Neue App-Version",
            "Laut Projekt": "Neue Qualifizierung nötig"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Was OpenAdapt kostet",
        content: "**Die lokale Engine ist kostenlos, die gehostete Cloud ein bezahlter Dienst.** Die [Preisseite](https://openadapt.ai/pricing) nennt 100 freie Cloud-Läufe im Monat, Selbstbuchung ab 0,05 $ pro Lauf, einen Builder-Tarif für 79 $ im Monat, einen eigenen Runner für 499 $ im Monat und betreute Produktion ab 2.000 $ im Monat. Preise in US-Dollar; die Preise in Deutschland können abweichen. Die [Preisseite](https://openadapt.ai/pricing) nennt außerdem Desktop Pro für 149 $ im Monat oder 129 $ im Monat bei jährlicher Abrechnung, mit 14 Tagen Testzeit."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Browser Use](/de/power-local-llm/browser-use-review)",
            Plattformen: "Mac, Windows, Linux, Web",
            Lizenz: "MIT",
            Hauptunterschied: "Ein Modell steuert den Browser"
          },
          {
            App: "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Apache 2.0",
            Hauptunterschied: "Coding-Agent im Terminal"
          },
          {
            App: "[Local Operator](/de/power-local-llm/local-operator-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Agent als Desktop-App und CLI"
          }
        ],
        note: "Aktuelle Lizenzen und Plattformen auf den Seiten der Projekte prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Schickt OpenAdapt meinen Bildschirm in die Cloud?",
            a: "Laut Projekt nicht ab Werk: Lokale Läufe bleiben auf Ihrem Rechner. Ein angebundener Agent, ein entferntes Modell oder die gehostete Cloud ändern, was den Rechner verlässt."
          },
          {
            q: "Warum warnt Windows beim Installer?",
            a: "Die Dateien haben noch keine Herausgebersignatur. Die [Richtlinie zur Codesignatur](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) beschreibt, wie künftige Windows-Versionen signiert werden sollen; macOS deckt sie nicht ab."
          },
          {
            q: "Darf ich OpenAdapt kommerziell nutzen?",
            a: "Die Engine steht unter der [MIT-Lizenz](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE), die kommerzielle Nutzung erlaubt, wenn der Lizenzhinweis beim Code bleibt. Für die Cloud gelten eigene Bedingungen."
          },
          {
            q: "Wer entwickelt OpenAdapt?",
            a: "MLDSAI Inc. in Toronto, Kanada, zusammen mit Open-Source-Mitwirkenden."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenAdapt ist ein aktiv entwickeltes, quelloffenes Werkzeug, um dieselbe Dateneingabe mit Prüfungen zu wiederholen, statt jedes Mal ein Modell zu fragen. Es passt, wenn Sie auf einer Testkopie erproben und Downloads selbst prüfen; wer signierte Installer oder einen fertigen Chat-Agenten braucht, sollte derzeit anderswo suchen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[OpenAdapt-README](https://github.com/OpenAdaptAI/OpenAdapt#readme): Funktionen, Befehle und Hinweis zur Wiederholung, gelesen am 1. Januar 2027.",
          "[Desktop-App installieren](https://docs.openadapt.ai/how-to/desktop/): Signaturstatus je Installer.",
          "[Release v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): veröffentlicht am 8. Dezember 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[Grenzen](https://docs.openadapt.ai/explanation/limits/): was ein Ergebnis belegt.",
          "[Preise](https://openadapt.ai/pricing) und [Datenschutzerklärung](https://openadapt.ai/privacy-policy), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Browser Use](/de/power-local-llm/browser-use-review): eine Bibliothek für Browser-Agenten.",
          "[Open Interpreter](/de/power-local-llm/open-interpreter-review): ein Coding-Agent im Terminal.",
          "[Local Operator](/de/power-local-llm/local-operator-review): ein Desktop-Agent.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Tools."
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
    heroImage: "/images/openadapt-review-hero-es.webp",
    title: "Reseña de OpenAdapt: graba una tarea una vez y repítela",
    seoTitle: "Reseña de OpenAdapt: graba una tarea una vez y repítela",
    intro: "OpenAdapt es una herramienta de código abierto que graba una vez una tarea en el navegador o en una aplicación de escritorio, la convierte en un programa y la repite con comprobaciones. Esta reseña cubre configuración, requisitos, modelos, privacidad y precio.",
    metaDescription: "OpenAdapt graba una tarea de interfaz una vez y la reproduce con comprobaciones del registro, en escritorios Windows y Mac.",
    twitterDescription: "OpenAdapt graba una tarea de interfaz una vez y la reproduce con comprobaciones del registro, en escritorios Windows y Mac.",
    audience: "Equipos y desarrolladores que repiten la misma entrada de datos en aplicaciones web o de escritorio y quieren saber qué comprueba OpenAdapt antes de guardar.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de OpenAdapt",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt escritorio",
      "grabar y repetir tareas",
      "agente de uso del ordenador local",
      "openadapt precios"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt es una herramienta gratuita con licencia MIT que convierte una tarea demostrada en el navegador o el escritorio en un programa que se repite sin llamadas a modelos.** Según el proyecto, comprueba qué registro está abierto antes de un clic importante y se detiene si falla una comprobación.",
    quickAnswerTop: {
      es: {
        question: "¿Necesita OpenAdapt un modelo de IA para repetir una tarea?",
        answer: "No en una ejecución normal: según el proyecto, la repetición sin incidencias no llama a modelos generativos, y la ayuda de un modelo para reparar está desactivada hasta que la actives.",
        bullets: [
          "El motor tiene licencia MIT; la nube alojada es de pago.",
          "Los instaladores de la app de escritorio 0.45.1 (31 de diciembre de 2026) se etiquetan como candidatos.",
          "Repetir ejecuta acciones reales, incluido guardar."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "¿Qué es OpenAdapt?",
        anchor: "what-is-openadapt"
      },
      {
        label: "Antes de instalar OpenAdapt",
        anchor: "before-you-install"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo configurar OpenAdapt",
        anchor: "setup"
      },
      {
        label: "Funciones que enumera el proyecto",
        anchor: "features"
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
        label: "Datos, privacidad y límites",
        anchor: "data-and-limits"
      },
      {
        label: "Cuánto cuesta OpenAdapt",
        anchor: "pricing"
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
        title: "Resumen",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenAdapt graba una tarea una vez y la repite como programa con comprobaciones en tu equipo."
          },
          {
            type: "plain-terms",
            text: "Le muestras los pasos una vez. Después los repite, comprueba que en pantalla está el registro correcto y se detiene si una comprobación falla."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado OpenAdapt en la práctica. Esta reseña se basa en el repositorio, la documentación y la web."
          }
        ],
        items: [
          "Últimas versiones: paquete de línea de comandos 1.28.0 (8 de diciembre de 2026) y [app de escritorio 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31 de diciembre de 2026).",
          "Licencia MIT; gratis en local.",
          "Graba en el navegador y en aplicaciones de Windows, macOS, Linux, RDP y Citrix.",
          "Los instaladores de Windows no tienen firma de editor y los de macOS no están notarizados por Apple: antes de abrir uno, compara su SHA-256 con el archivo de sumas de la versión.",
          "Creado por MLDSAI Inc. en Toronto, Canadá."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "¿Qué es OpenAdapt?",
        content: [
          "**OpenAdapt es una herramienta de uso del ordenador: demuestras una tarea, convierte la grabación en un programa y lo ejecuta con comprobaciones antes y después de guardar.** Según el [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), también puede envolver agentes como Claude Code, Codex o Browser Use.",
          "Puede usar IA local: el desarrollador publica un modelo verificador opcional de 4B, [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6), con licencia Apache-2.0, y afirma que requiere 3,15 GB de memoria de GPU. También se puede configurar un punto de acceso de modelo local o remoto; uno remoto recibe lo que se le envía, incluido el contenido de pantalla.",
          "Cada parte tiene su número de versión: el paquete de línea de comandos es la 1.28.0 (8 de diciembre de 2026) y la app de escritorio la 0.45.1 (31 de diciembre de 2026). El proyecto señala que la versión actual difiere de las anteriores a la 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenAdapt",
        content: "**OpenAdapt hace clic, escribe y guarda en tus aplicaciones reales, así que empieza con una copia de pruebas.**",
        items: [
          "Fácil de pasar por alto: la [guía de instalación](https://docs.openadapt.ai/how-to/desktop/) indica que los instaladores de Windows no tienen firma de editor y que los de macOS solo llevan firma ad hoc, sin notarización de Apple. Compara el valor SHA-256 con el archivo SHA256SUMS de la misma versión antes de abrirlos.",
          "Cuidado: según el [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), «flow replay» ejecuta todas las acciones grabadas, incluidos guardados reales, sin pedir aprobación.",
          "El límite: un resultado VERIFIED solo cubre las [comprobaciones de registro que hayas configurado](https://docs.openadapt.ai/explanation/limits/); en un programa para el sistema de historias clínicas OpenEMR, según el proyecto, solo de 4 a 7 de 12 clics comprobaban el registro correcto.",
          "Alternativas: [Browser Use](/es/power-local-llm/browser-use-review) si quieres que un modelo maneje el navegador en cada ejecución, [Open Interpreter](/es/power-local-llm/open-interpreter-review) como agente de programación en terminal, [Local Operator](/es/power-local-llm/local-operator-review) como agente de escritorio general."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        itemHeadings: true,
        content: [
          "**Hay dos vías: un paquete de línea de comandos o instaladores de escritorio para Windows, macOS y Linux.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "Comandos abajo"
          },
          {
            "Opción": "Instaladores",
            "Cómo conseguirlo": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "Opción": "Extensión de Chrome",
            "Cómo conseguirlo": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "La página de descargas llama candidatos a los archivos de escritorio. En Linux llevan una atestación de GitHub. El comando de inicio rápido documentado usa Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Necesitas Python para la línea de comandos o uno de los instaladores de escritorio.**"
        ],
        items: [
          "Línea de comandos: Python 3.11 o superior según [PyPI](https://pypi.org/project/openadapt/); la documentación usa 3.12.",
          "App de escritorio: Windows x64, macOS en Apple silicon o Intel, o Linux x64.",
          "Modelo verificador local opcional: 3,15 GB de memoria de GPU según su ficha.",
          "La repetición no necesita modelo; no se indica otro hardware mínimo."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar OpenAdapt",
        content: [
          "**Empieza con una tarea que no cambie nada, en una copia de pruebas.** Los pasos siguen el [tutorial del primer flujo](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "Instala con `python -m pip install --upgrade openadapt` y ejecuta `openadapt doctor --backend web`.",
          "Graba: `openadapt flow record --url https://staging.your-app.example --out rec`, haz la tarea y cierra el navegador.",
          "Compila: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "Revisa: `openadapt flow visualize bundle --out graph.html` y `openadapt flow lint bundle`.",
          "Repite: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run` y lee `run/REPORT.md`.",
          "Para apps de escritorio en macOS, activa Grabación de pantalla, Accesibilidad y Monitorización de entrada y vuelve a abrir OpenAdapt."
        ]
      },
      features: {
        id: "features",
        title: "Funciones que enumera el proyecto",
        content: "**El proyecto enumera estas funciones.**",
        items: [
          "**Grabar y compilar.** Una demostración se convierte en un programa cuyos pasos puedes revisar.",
          "**Comprobación de registros.** Verifica qué registro está abierto antes de un clic importante y lee el resultado.",
          "**Paradas.** Un guardado dudoso queda en espera de revisión y aprobación.",
          "**Recibos.** Un informe recoge cómo se comprobó cada guardado; solo se firma si configuras una clave.",
          "**Acceso para agentes.** Los flujos compilados se pueden ofrecer a clientes MCP."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Comandos del [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` ejecuta la demo incluida sin cuenta ni clave API.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` da a Claude Code el flujo de pruebas como servidor MCP.",
          "`openadapt verify receipt.json` comprueba un recibo guardado.",
          "`openadapt diff --demo` compara ejecuciones grabadas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Se desprenden del tutorial, la guía de instalación y la página de límites.**"
        ],
        items: [
          "Esperar `VERIFIED` de una repetición simple: sin comprobaciones de registro sale `COMPLETED_UNVERIFIED`.",
          "Empezar con una tarea que guarda: la repetición ejecuta las acciones sin preguntar.",
          "No volver a abrir la app en macOS tras permitir la grabación de pantalla.",
          "Grabar una app de Windows que se ejecuta como administrador sin abrir OpenAdapt igual: la ventana sale en blanco.",
          "Mantener una cualificación antigua después de cambiar la aplicación destino.",
          "Compartir `REPORT.md` sin revisarlo: puede contener identificadores."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "Datos, privacidad y límites",
        itemHeadings: true,
        content: [
          "**Las grabaciones e informes se quedan en tu equipo por defecto, pero pueden contener datos personales.**",
          "La [página de tratamiento de datos](https://docs.openadapt.ai/security/data-handling/) indica que grabaciones e informes guardan a propósito identificadores de registros. El enmascarado requiere un paquete extra y un ajuste; cifra el disco y revisa cada informe antes de compartirlo.",
          "El [aviso de privacidad](https://openadapt.ai/privacy-policy) nombra a MLDSAI Inc. como operadora. El propio sitio web usa herramientas de analítica. El desarrollador describe HIPAA y SOC 2 como trabajos en curso, y sus [condiciones](https://openadapt.ai/terms-of-service) excluyen los datos regulados de los planes en la nube de autoservicio."
        ],
        columns: [
          "Cuestión",
          "Según el proyecto"
        ],
        rows: [
          {
            "Cuestión": "Llamadas a modelos",
            "Según el proyecto": "Ninguna en una ejecución normal"
          },
          {
            "Cuestión": "Red",
            "Según el proyecto": "La app y las pruebas pueden usarla"
          },
          {
            "Cuestión": "Enmascarado",
            "Según el proyecto": "Opcional; hay que configurarlo"
          },
          {
            "Cuestión": "Nueva versión de app",
            "Según el proyecto": "Exige nueva cualificación"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Cuánto cuesta OpenAdapt",
        content: "**El motor local es gratuito; la nube alojada es un servicio de pago.** La [página de precios](https://openadapt.ai/pricing) indica 100 ejecuciones gratis al mes en la nube, autoservicio desde 0,05 $ por ejecución, un plan Builder de 79 $ al mes, un ejecutor dedicado de 499 $ al mes y producción gestionada desde 2.000 $ al mes. Los precios en tu país pueden variar según impuestos locales. La [página de precios](https://openadapt.ai/pricing) también indica Desktop Pro por 149 $ al mes, o 129 $ al mes con pago anual, con 14 días de prueba."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Browser Use](/es/power-local-llm/browser-use-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            Licencia: "MIT",
            "Diferencia clave": "Un modelo maneja el navegador"
          },
          {
            App: "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Apache 2.0",
            "Diferencia clave": "Agente de código en terminal"
          },
          {
            App: "[Local Operator](/es/power-local-llm/local-operator-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Agente de escritorio y CLI"
          }
        ],
        note: "Comprueba licencias y plataformas actuales en las páginas de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿OpenAdapt envía mi pantalla a la nube?",
            a: "No por defecto, según el proyecto: las ejecuciones locales se quedan en tu equipo. Conectar un agente, un modelo remoto o la nube alojada cambia lo que sale de él."
          },
          {
            q: "¿Por qué Windows advierte sobre el instalador?",
            a: "Los archivos aún no tienen firma de editor. La [política de firma de código](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) describe cómo se firmarán futuras versiones para Windows; no cubre macOS."
          },
          {
            q: "¿Puedo usar OpenAdapt con fines comerciales?",
            a: "El motor tiene [licencia MIT](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE), que permite el uso comercial si el aviso de licencia acompaña al código. La nube tiene sus propias condiciones."
          },
          {
            q: "¿Quién desarrolla OpenAdapt?",
            a: "MLDSAI Inc., de Toronto (Canadá), con colaboradores de código abierto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenAdapt es una opción de código abierto y en desarrollo activo para repetir la misma entrada de datos con comprobaciones en lugar de consultar un modelo cada vez. Encaja si vas a probar en una copia de pruebas y verificar las descargas a mano; si necesitas instaladores firmados o un agente de chat listo para usar, por ahora busca otra cosa."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README de OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt#readme): funciones, comandos y aviso sobre la repetición, consultado el 1 de enero de 2027.",
          "[Instalar la app de escritorio](https://docs.openadapt.ai/how-to/desktop/): firma de cada instalador.",
          "[Versión v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): publicada el 8 de diciembre de 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[Límites](https://docs.openadapt.ai/explanation/limits/): qué demuestra un resultado.",
          "[Precios](https://openadapt.ai/pricing) y [aviso de privacidad](https://openadapt.ai/privacy-policy), consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Browser Use](/es/power-local-llm/browser-use-review): biblioteca para agentes de navegador.",
          "[Open Interpreter](/es/power-local-llm/open-interpreter-review): agente de programación en terminal.",
          "[Local Operator](/es/power-local-llm/local-operator-review): agente de escritorio.",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    heroImage: "/images/openadapt-review-hero-fr.webp",
    title: "Avis OpenAdapt : enregistrez une tâche, puis rejouez-la",
    seoTitle: "Avis OpenAdapt : enregistrez une tâche, puis rejouez-la",
    intro: "OpenAdapt est un outil open source qui enregistre une fois une tâche dans un navigateur ou une application de bureau, la transforme en programme et la rejoue avec des contrôles. Cet avis couvre l’installation, les prérequis, les modèles, la confidentialité et le prix.",
    metaDescription: "OpenAdapt enregistre une tâche d’interface une fois et la rejoue avec des contrôles d’enregistrement, sur bureaux Windows et Mac.",
    twitterDescription: "OpenAdapt enregistre une tâche d’interface une fois et la rejoue avec des contrôles d’enregistrement, sur bureaux Windows et Mac.",
    audience: "Équipes et développeurs qui répètent la même saisie dans des applications web ou de bureau et veulent savoir ce qu’OpenAdapt vérifie avant d’enregistrer.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis OpenAdapt",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt bureau",
      "enregistrer et rejouer des tâches",
      "agent informatique local",
      "openadapt tarifs"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt est un outil gratuit sous licence MIT qui compile une tâche montrée dans un navigateur ou sur le bureau en un programme rejoué sans appel à un modèle.** Selon le projet, il vérifie quel dossier est ouvert avant un clic important et s’arrête si un contrôle échoue.",
    quickAnswerTop: {
      fr: {
        question: "Faut-il un modèle d’IA pour rejouer une tâche avec OpenAdapt ?",
        answer: "Pas pour une exécution normale : selon le projet, une relecture sans incident n’appelle aucun modèle génératif, et l’aide d’un modèle pour réparer reste désactivée tant que vous ne l’activez pas.",
        bullets: [
          "Le moteur est sous licence MIT ; le cloud hébergé est payant.",
          "Les installateurs de l’application de bureau 0.45.1 (31 décembre 2026) sont qualifiés de versions candidates.",
          "Une relecture exécute de vraies actions, enregistrements compris."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Qu’est-ce qu’OpenAdapt ?",
        anchor: "what-is-openadapt"
      },
      {
        label: "Avant d’installer OpenAdapt",
        anchor: "before-you-install"
      },
      {
        label: "Où le trouver",
        anchor: "get-it"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Installer et configurer OpenAdapt",
        anchor: "setup"
      },
      {
        label: "Fonctions annoncées",
        anchor: "features"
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
        label: "Données, confidentialité et limites",
        anchor: "data-and-limits"
      },
      {
        label: "Combien coûte OpenAdapt",
        anchor: "pricing"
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
        title: "En bref",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenAdapt enregistre une tâche une fois et la rejoue sur votre ordinateur sous forme de programme contrôlé."
          },
          {
            type: "plain-terms",
            text: "Vous montrez les étapes une fois. Ensuite, il les répète, vérifie que la bonne fiche est à l’écran et s’arrête si un contrôle échoue."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé OpenAdapt en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation et le site."
          }
        ],
        items: [
          "Dernières versions : paquet en ligne de commande 1.28.0 (8 décembre 2026) et [application de bureau 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31 décembre 2026).",
          "Licence MIT ; gratuit en local.",
          "Enregistre dans le navigateur et dans des applications Windows, macOS, Linux, RDP et Citrix.",
          "Les installateurs Windows n’ont pas de signature d’éditeur et ceux de macOS pas de notarisation Apple : avant d’en ouvrir un, comparez son empreinte SHA-256 au fichier de sommes de contrôle de la version.",
          "Développé par MLDSAI Inc. à Toronto, au Canada."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "Qu’est-ce qu’OpenAdapt ?",
        content: [
          "**OpenAdapt est un outil de pilotage d’ordinateur : vous montrez une tâche, il compile l’enregistrement en programme et l’exécute avec des contrôles avant et après chaque enregistrement de données.** Selon le [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), il peut aussi encadrer des agents comme Claude Code, Codex ou Browser Use.",
          "Il peut utiliser une IA locale : l’éditeur publie un modèle vérificateur 4B facultatif, [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6), sous Apache-2.0, et indique 3,15 Go de mémoire graphique. Un point d’accès de modèle local ou distant peut aussi être configuré ; un modèle distant reçoit ce qui lui est envoyé, contenu d’écran compris.",
          "Chaque composant a son numéro : le paquet en ligne de commande est en 1.28.0 (8 décembre 2026), l’application de bureau en 0.45.1 (31 décembre 2026). Le projet précise que la version actuelle diffère des versions antérieures à la 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OpenAdapt",
        content: "**OpenAdapt clique, saisit et enregistre dans vos vraies applications : commencez sur une copie de test.**",
        items: [
          "Facile à manquer : le [guide d’installation](https://docs.openadapt.ai/how-to/desktop/) indique que les installateurs Windows n’ont pas de signature d’éditeur et que les fichiers macOS sont signés ad hoc, sans notarisation Apple. Comparez l’empreinte SHA-256 au fichier SHA256SUMS de la même version avant de les ouvrir.",
          "Prudence : selon le [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), « flow replay » exécute toutes les actions enregistrées, y compris de vrais enregistrements, sans demander d’accord.",
          "La limite : un résultat VERIFIED ne couvre que les [contrôles de fiche que vous avez configurés](https://docs.openadapt.ai/explanation/limits/) ; dans un programme pour le dossier médical OpenEMR, le projet indique que 4 à 7 clics sur 12 contrôlaient la bonne fiche.",
          "Alternatives : [Browser Use](/fr/power-local-llm/browser-use-review) si un modèle doit piloter le navigateur à chaque exécution, [Open Interpreter](/fr/power-local-llm/open-interpreter-review) comme agent de code en terminal, [Local Operator](/fr/power-local-llm/local-operator-review) comme agent de bureau généraliste."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      getIt: {
        id: "get-it",
        title: "Où le trouver",
        itemHeadings: true,
        content: [
          "**Deux voies : un paquet en ligne de commande, ou des installateurs de bureau pour Windows, macOS et Linux.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Ligne de commande",
            "Comment l’obtenir": "Commandes ci-dessous"
          },
          {
            Option: "Installateurs",
            "Comment l’obtenir": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            Option: "Extension Chrome",
            "Comment l’obtenir": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "La page de téléchargement qualifie les fichiers de bureau de candidats. Sous Linux, ils portent une attestation GitHub. La commande de démarrage documentée utilise Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "Prérequis",
        content: [
          "**Il faut Python pour la ligne de commande, ou l’un des installateurs de bureau.**"
        ],
        items: [
          "Ligne de commande : Python 3.11 ou plus selon [PyPI](https://pypi.org/project/openadapt/) ; la documentation utilise la 3.12.",
          "Application de bureau : Windows x64, macOS sur Apple silicon ou Intel, ou Linux x64.",
          "Modèle de vérification local facultatif : 3,15 Go de mémoire GPU selon sa fiche.",
          "La relecture elle-même n’a pas besoin de modèle ; aucun autre minimum matériel n’est indiqué."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer OpenAdapt",
        content: [
          "**Commencez par une tâche qui ne modifie rien, sur une copie de test.** Les étapes suivent le [tutoriel du premier workflow](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "Installez avec `python -m pip install --upgrade openadapt`, puis lancez `openadapt doctor --backend web`.",
          "Enregistrez : `openadapt flow record --url https://staging.your-app.example --out rec`, faites la tâche, fermez le navigateur.",
          "Compilez : `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "Inspectez : `openadapt flow visualize bundle --out graph.html` et `openadapt flow lint bundle`.",
          "Rejouez : `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run`, puis lisez `run/REPORT.md`.",
          "Pour les applis de bureau sous macOS, activez Enregistrement de l’écran, Accessibilité et Surveillance des saisies, puis rouvrez OpenAdapt."
        ]
      },
      features: {
        id: "features",
        title: "Fonctions annoncées",
        content: "**Le projet annonce ces fonctions.**",
        items: [
          "**Enregistrer et compiler.** Une démonstration devient un programme dont vous pouvez examiner les étapes.",
          "**Contrôle des fiches.** La fiche ouverte est vérifiée avant un clic important et le résultat est relu.",
          "**Arrêts.** Un enregistrement douteux attend la relecture et l’accord d’une personne.",
          "**Reçus.** Un rapport indique comment chaque enregistrement a été vérifié ; il n’est signé que si vous créez une clé.",
          "**Accès pour agents.** Les flux compilés peuvent être proposés à des clients MCP."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Commandes du [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` lance la démo fournie sans compte ni clé d’API.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` donne à Claude Code le workflow bac à sable en serveur MCP.",
          "`openadapt verify receipt.json` vérifie un reçu enregistré.",
          "`openadapt diff --demo` compare des exécutions enregistrées."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Elles découlent du tutoriel, du guide d’installation et de la page des limites.**"
        ],
        items: [
          "Attendre `VERIFIED` d’une simple relecture : sans contrôles de dossier, le résultat est `COMPLETED_UNVERIFIED`.",
          "Commencer par une tâche qui enregistre : la relecture exécute les actions sans demander.",
          "Ne pas rouvrir l’appli sous macOS après avoir autorisé l’enregistrement de l’écran.",
          "Enregistrer une appli Windows lancée en administrateur sans lancer OpenAdapt de même : la fenêtre reste vide.",
          "Garder une ancienne qualification après un changement de l’application cible.",
          "Partager `REPORT.md` sans relecture : il peut contenir des identifiants."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "Données, confidentialité et limites",
        itemHeadings: true,
        content: [
          "**Les enregistrements et rapports restent par défaut sur votre ordinateur, mais peuvent contenir des données personnelles.**",
          "La [page sur le traitement des données](https://docs.openadapt.ai/security/data-handling/) indique qu’ils conservent volontairement les identifiants des fiches. Le masquage demande un paquet supplémentaire et un réglage ; chiffrez le disque et relisez chaque rapport avant de le partager.",
          "La [notice de confidentialité](https://openadapt.ai/privacy-policy) désigne MLDSAI Inc. comme exploitant. Le site web utilise lui-même des outils d’analyse. L’éditeur décrit HIPAA et SOC 2 comme des démarches en cours, et ses [conditions](https://openadapt.ai/terms-of-service) excluent les données réglementées des offres cloud en libre-service."
        ],
        columns: [
          "Question",
          "Selon le projet"
        ],
        rows: [
          {
            Question: "Appels à un modèle",
            "Selon le projet": "Aucun en exécution normale"
          },
          {
            Question: "Réseau",
            "Selon le projet": "L’appli et les contrôles l’utilisent"
          },
          {
            Question: "Masquage",
            "Selon le projet": "Facultatif ; à configurer"
          },
          {
            Question: "Nouvelle version d’appli",
            "Selon le projet": "Nouvelle qualification requise"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Combien coûte OpenAdapt",
        content: "**Le moteur local est gratuit ; le cloud hébergé est un service payant.** La [page des tarifs](https://openadapt.ai/pricing) affiche 100 exécutions cloud gratuites par mois, le libre-service dès 0,05 $ par exécution, une offre Builder à 79 $ par mois, un exécuteur dédié à 499 $ par mois et une production gérée dès 2 000 $ par mois. Prix en dollars US ; les prix en France peuvent varier. La [page des tarifs](https://openadapt.ai/pricing) indique aussi Desktop Pro à 149 $ par mois, ou 129 $ par mois en annuel, avec 14 jours d’essai."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Appli",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        rows: [
          {
            Appli: "[Browser Use](/fr/power-local-llm/browser-use-review)",
            Plateformes: "Mac, Windows, Linux, Web",
            Licence: "MIT",
            "Différence clé": "Un modèle pilote le navigateur"
          },
          {
            Appli: "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Apache 2.0",
            "Différence clé": "Agent de code en terminal"
          },
          {
            Appli: "[Local Operator](/fr/power-local-llm/local-operator-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "Différence clé": "Agent de bureau et CLI"
          }
        ],
        note: "Vérifiez les licences et plateformes actuelles sur les pages de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "OpenAdapt envoie-t-il mon écran dans le cloud ?",
            a: "Pas par défaut, selon le projet : les exécutions locales restent sur votre machine. Relier un agent, un modèle distant ou le cloud hébergé change ce qui en sort."
          },
          {
            q: "Pourquoi Windows affiche-t-il une alerte ?",
            a: "Les fichiers n’ont pas encore de signature d’éditeur. La [politique de signature de code](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) décrit la signature prévue des futures versions Windows ; elle ne couvre pas macOS."
          },
          {
            q: "Puis-je utiliser OpenAdapt à titre commercial ?",
            a: "Le moteur est sous [licence MIT](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE), qui autorise l’usage commercial si la mention de licence accompagne le code. Le cloud a ses propres conditions."
          },
          {
            q: "Qui développe OpenAdapt ?",
            a: "MLDSAI Inc., à Toronto (Canada), avec des contributeurs open source."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenAdapt est une option open source, activement développée, pour répéter la même saisie avec des contrôles au lieu d’interroger un modèle à chaque fois. Elle convient si vous essayez d’abord sur une copie de test et vérifiez vous-même les téléchargements ; si vous voulez des installateurs signés ou un agent conversationnel prêt à l’emploi, cherchez ailleurs pour l’instant."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README d’OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt#readme) : fonctions, commandes et avertissement sur la relecture, consulté le 1er janvier 2027.",
          "[Installer l’application de bureau](https://docs.openadapt.ai/how-to/desktop/) : signature de chaque installateur.",
          "[Version v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0) : publiée le 8 décembre 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[Limites](https://docs.openadapt.ai/explanation/limits/) : ce que prouve un résultat.",
          "[Tarifs](https://openadapt.ai/pricing) et [confidentialité](https://openadapt.ai/privacy-policy), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Browser Use](/fr/power-local-llm/browser-use-review) : une bibliothèque d’agents de navigateur.",
          "[Open Interpreter](/fr/power-local-llm/open-interpreter-review) : un agent de code en terminal.",
          "[Local Operator](/fr/power-local-llm/local-operator-review) : un agent de bureau.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    heroImage: "/images/openadapt-review-hero-ja.webp",
    title: "OpenAdaptレビュー：GUI操作を1回記録して再生",
    seoTitle: "OpenAdaptレビュー：GUI操作を1回記録して再生",
    intro: "OpenAdaptは、ブラウザやデスクトップアプリの作業を一度記録し、プログラムに変換して確認付きで再実行するオープンソースのツールです。このレビューでは導入、必要環境、モデル、プライバシー、料金を扱います。",
    metaDescription: "OpenAdaptはGUI操作を一度記録し、記録のチェック付きで再生します。WindowsとMacのデスクトップ向け。セットアップ、モデル、プライバシーを解説します。",
    twitterDescription: "OpenAdaptはGUI操作を一度記録し、記録のチェック付きで再生します。WindowsとMacのデスクトップ向け。セットアップ、モデル、プライバシーを解説します。",
    audience: "ウェブやデスクトップのアプリで同じ入力作業を繰り返し、OpenAdaptが保存前に何を確認するのか知りたいチームと開発者。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenAdapt 解説",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt デスクトップ",
      "操作の記録と再実行",
      "ローカル コンピューター操作エージェント",
      "openadapt 料金"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdaptは、実演したブラウザやデスクトップの作業をプログラムに変換し、モデル呼び出しなしで再実行できるMITライセンスの無料ツールです。**プロジェクトによると、重要なクリックの前に開いているレコードを確認し、確認に失敗すると停止します。",
    quickAnswerTop: {
      ja: {
        question: "再実行にAIモデルは必要ですか？",
        answer: "通常の実行では不要です。プロジェクトによると、問題のない再実行では生成モデルを呼び出さず、修復時のモデル支援は有効にしない限りオフです。",
        bullets: [
          "エンジンはMITライセンスで、ホスト型クラウドは有料です。",
          "デスクトップ版0.45.1（2026年12月31日）のインストーラーは候補版とされています。",
          "再実行は保存を含む実際の操作を行います。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "要点",
        anchor: "quick-answer"
      },
      {
        label: "OpenAdaptとは",
        anchor: "what-is-openadapt"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "OpenAdaptの導入手順",
        anchor: "setup"
      },
      {
        label: "プロジェクトが挙げる機能",
        anchor: "features"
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
        label: "データ、プライバシー、限界",
        anchor: "data-and-limits"
      },
      {
        label: "OpenAdaptの料金",
        anchor: "pricing"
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
        title: "まとめ",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenAdaptは作業を一度記録し、確認付きのプログラムとして手元のPCで再実行します。"
          },
          {
            type: "plain-terms",
            text: "手順を一度見せると、次からはそれを繰り返し、正しいレコードが開いているかを確かめ、確認に失敗すると停止します。"
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはOpenAdaptを実機で試していません。本レビューはリポジトリ、公式文書、公式サイトに基づきます。"
          }
        ],
        items: [
          "最新リリース：コマンドライン版1.28.0（2026年12月8日）、[デスクトップ版0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1)（2026年12月31日）。",
          "MITライセンスで、ローカル実行は無料です。",
          "ブラウザ、Windows、macOS、Linux、RDP、Citrixの操作を記録できます。",
          "Windows版インストーラーには発行元の署名がなく、macOS版はAppleの公証を受けていません。開く前にSHA-256の値をリリースのチェックサムと照合してください。",
          "カナダ・トロントのMLDSAI Inc.が開発しています。"
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "OpenAdaptとは",
        content: [
          "**OpenAdaptはコンピューター操作ツールです。作業を実演すると記録をプログラムに変換し、保存の前後で確認しながら実行します。** [README](https://github.com/OpenAdaptAI/OpenAdapt#readme)によると、Claude Code、Codex、Browser Useなどのエージェントを包んで使うこともできます。",
          "ローカルAIも使えます。開発元は任意で使える4Bの検証モデル[OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6)をApache-2.0で公開し、必要なGPUメモリは3.15GBとしています。ローカルまたはリモートのモデル接続先も設定できますが、リモートには画面内容を含む送信データが渡ります。",
          "部品ごとに版番号が異なります。コマンドライン版は1.28.0（2026年12月8日）、デスクトップ版は0.45.1（2026年12月31日）です。現行版は1.0より前の旧版とは異なる、とプロジェクトは説明しています。",
          "本記事で読んだ公式ドキュメントは英語です。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        content: "**OpenAdaptは実際のアプリでクリック、入力、保存を行います。まずはテスト用の環境で始めてください。**",
        items: [
          "見落としやすい点：[インストール手順](https://docs.openadapt.ai/how-to/desktop/)では、Windows版は発行元署名なし、macOS版はアドホック署名のみでAppleの公証なしと記載されています。開く前に、SHA-256の値を同じリリースのSHA256SUMSと照合してください。",
          "注意：[README](https://github.com/OpenAdaptAI/OpenAdapt#readme)によると、「flow replay」は承認を求めず、実際の保存を含むすべての記録操作を実行します。",
          "限界：VERIFIEDという結果が保証するのは[設定したレコード確認](https://docs.openadapt.ai/explanation/limits/)の範囲だけです。医療記録システムOpenEMR向けのある例では、12回のクリックのうち正しいレコードを確認していたのは4～7回とされています。",
          "代替候補：実行のたびにモデルがブラウザを操作するなら[Browser Use](/ja/power-local-llm/browser-use-review)、ターミナルのコーディングエージェントなら[Open Interpreter](/ja/power-local-llm/open-interpreter-review)、汎用のデスクトップエージェントなら[Local Operator](/ja/power-local-llm/local-operator-review)。"
        ],
        note: "2027年1月1日に確認。"
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**入手方法は2つ。コマンドラインのパッケージか、Windows・macOS・Linux向けのデスクトップ版インストーラーです。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "コマンドライン",
            "入手先": "下記のコマンド"
          },
          {
            "方法": "インストーラー",
            "入手先": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "方法": "Chrome拡張機能",
            "入手先": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "ダウンロードページはデスクトップ版を候補版と呼んでいます。Linux版にはGitHubの証明が付きます。公式のクイックスタートのコマンドはPython 3.12を使います。",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**コマンドラインにはPython、そうでなければデスクトップ版インストーラーを使います。**"
        ],
        items: [
          "コマンドライン：[PyPI](https://pypi.org/project/openadapt/)によるとPython 3.11以降。公式の手順は3.12を使います。",
          "デスクトップ版：Windows x64、Apple siliconかIntelのmacOS、Linux x64。",
          "任意のローカル検証モデル：モデルカードによるとGPUメモリ3.15GB。",
          "再実行自体はモデルを必要とせず、ほかの最低ハードウェアは示されていません。"
        ]
      },
      setup: {
        id: "setup",
        title: "OpenAdaptの導入手順",
        content: [
          "**何も変更しない作業を、テスト環境で始めます。** 手順は[最初のワークフローのチュートリアル](https://docs.openadapt.ai/tutorials/first-workflow/)に沿っています。"
        ],
        numberedItems: [
          "`python -m pip install --upgrade openadapt` で導入し、`openadapt doctor --backend web` を実行します。",
          "記録：`openadapt flow record --url https://staging.your-app.example --out rec` を実行し、作業してブラウザを閉じます。",
          "コンパイル：`openadapt flow compile rec --out bundle --name my-first-workflow`。",
          "確認：`openadapt flow visualize bundle --out graph.html` と `openadapt flow lint bundle`。",
          "再実行：`openadapt flow replay bundle --url https://staging.your-app.example --run-dir run` の後、`run/REPORT.md` を読みます。",
          "macOSのデスクトップアプリでは、画面収録、アクセシビリティ、入力監視を許可してOpenAdaptを開き直します。"
        ]
      },
      features: {
        id: "features",
        title: "プロジェクトが挙げる機能",
        content: "**プロジェクトが挙げる機能です。**",
        items: [
          "**記録と変換。** 一度の実演が、手順を確認できるプログラムになります。",
          "**レコード確認。** 重要なクリックの前に開いているレコードを確かめ、結果を読み返します。",
          "**停止。** 不確かな保存は、人が確認して承認するまで待ちます。",
          "**レシート。** 各保存の確認方法をレポートに記録します。署名は鍵を設定した場合のみです。",
          "**エージェント連携。** 変換した作業をMCPクライアントに提供できます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**[README](https://github.com/OpenAdaptAI/OpenAdapt#readme)のコマンドです。**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` はアカウントやAPIキーなしで付属デモを実行します。",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` でサンドボックス作業をMCPサーバーとしてClaude Codeに追加します。",
          "`openadapt verify receipt.json` は保存した証明書を確認します。",
          "`openadapt diff --demo` は記録した実行を比較します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**チュートリアル、導入手順、制限事項のページから分かる点です。**"
        ],
        items: [
          "単純な再実行で `VERIFIED` を期待する：レコード確認がなければ `COMPLETED_UNVERIFIED` になります。",
          "保存を伴う作業から始める：再実行は確認なしで操作します。",
          "macOSで画面収録を許可した後、アプリを開き直さない。",
          "管理者として動くWindowsアプリを、OpenAdaptを同じ権限にせず記録する：画面が空になります。",
          "対象アプリが変わったのに古い検証結果を使い続ける。",
          "`REPORT.md` を確認せず共有する：識別子を含むことがあります。"
        ]
      },
      security: {
        id: "data-and-limits",
        title: "データ、プライバシー、限界",
        itemHeadings: true,
        content: [
          "**記録と実行レポートは初期状態で手元のPCに残りますが、個人情報を含む可能性があります。**",
          "[データ取り扱いページ](https://docs.openadapt.ai/security/data-handling/)によると、記録とレポートはレコードの識別情報を意図的に保持します。マスキングには追加パッケージと設定が必要です。ディスクを暗号化し、共有前にレポートを確認してください。",
          "[プライバシー通知](https://openadapt.ai/privacy-policy)は運営者をMLDSAI Inc.としています。公式サイト自体は解析ツールを使用します。HIPAAとSOC 2は対応を進めている段階とされ、[利用規約](https://openadapt.ai/terms-of-service)では自己申込型クラウドに規制対象データを入れないよう定めています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明"
        ],
        rows: [
          {
            "項目": "再実行時のモデル呼び出し",
            "プロジェクトの説明": "正常な実行ではなし"
          },
          {
            "項目": "ネットワーク",
            "プロジェクトの説明": "対象アプリや確認処理は使う場合あり"
          },
          {
            "項目": "マスキング",
            "プロジェクトの説明": "任意で、設定が必要"
          },
          {
            "項目": "アプリ更新時",
            "プロジェクトの説明": "再度の適格性確認が必要"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "OpenAdaptの料金",
        content: "**ローカルのエンジンは無料で、ホスト型クラウドは有料サービスです。** [料金ページ](https://openadapt.ai/pricing)では、クラウド実行が月100回まで無料、従量は1回0.05ドルから、Builderが月79ドル、専用ランナーが月499ドル、運用支援付き本番環境が月2,000ドルからです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。[料金ページ](https://openadapt.ai/pricing)には月149ドル（年払いは月129ドル）のDesktop Proもあり、14日間の試用があります。"
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "対応環境": "Mac, Windows, Linux, Web",
            "ライセンス": "MIT",
            "主な違い": "モデルがブラウザを操作"
          },
          {
            "アプリ": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス": "Apache 2.0",
            "主な違い": "ターミナルのコード用エージェント"
          },
          {
            "アプリ": "[Local Operator](/ja/power-local-llm/local-operator-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "デスクトップとCLIの汎用型"
          }
        ],
        note: "最新のライセンスと対応環境は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "画面の内容はクラウドに送られますか？",
            a: "プロジェクトによると初期状態では送られず、ローカル実行は手元に留まります。エージェント、リモートモデル、ホスト型クラウドを接続すると外部に出るデータが変わります。"
          },
          {
            q: "Windowsで警告が出るのはなぜですか？",
            a: "ファイルにまだ発行元署名がないためです。[コード署名ポリシー](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md)は今後のWindows版に署名する方針を説明していますが、macOSは対象外です。"
          },
          {
            q: "商用利用できますか？",
            a: "エンジンは[MITライセンス](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE)で、ライセンス表示をコードに残せば商用利用できます。クラウドには別の規約があります。"
          },
          {
            q: "開発元はどこですか？",
            a: "カナダ・トロントのMLDSAI Inc.と、オープンソースの貢献者です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "OpenAdaptは、毎回モデルに尋ねる代わりに、確認を挟みながら同じ入力作業を繰り返すための、開発が活発なオープンソースの選択肢です。テスト環境で試し、ダウンロードを自分で照合できる人に向きます。署名済みインストーラーやすぐ使えるチャット型エージェントが必要なら、現時点では他を検討してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[OpenAdaptのREADME](https://github.com/OpenAdaptAI/OpenAdapt#readme)：機能、コマンド、再実行の注意（2027年1月1日確認）。",
          "[デスクトップ版の導入](https://docs.openadapt.ai/how-to/desktop/)：各インストーラーの署名状況。",
          "[リリースv1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0)：2026年12月8日公開。",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[制限事項](https://docs.openadapt.ai/explanation/limits/)：結果が示す範囲。",
          "[料金](https://openadapt.ai/pricing)と[プライバシー通知](https://openadapt.ai/privacy-policy)（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Browser Use](/ja/power-local-llm/browser-use-review)：ブラウザエージェント用ライブラリ。",
          "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)：ターミナルのコーディングエージェント。",
          "[Local Operator](/ja/power-local-llm/local-operator-review)：デスクトップエージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    heroImage: "/images/openadapt-review-hero-pt.webp",
    title: "Análise do OpenAdapt: grave uma tarefa e repita",
    seoTitle: "Análise do OpenAdapt: grave uma tarefa e repita",
    intro: "O OpenAdapt é uma ferramenta de código aberto que grava uma vez uma tarefa no navegador ou em um aplicativo de desktop, transforma a gravação em um programa e a repete com verificações. Esta análise cobre configuração, requisitos, modelos, privacidade e preço.",
    metaDescription: "OpenAdapt grava uma tarefa de interface uma vez e a repete com verificações do registro, em desktops Windows e Mac. Configuração, modelos e privacidade.",
    twitterDescription: "OpenAdapt grava uma tarefa de interface uma vez e a repete com verificações do registro, em desktops Windows e Mac. Configuração, modelos e privacidade.",
    audience: "Equipes e desenvolvedores que repetem a mesma entrada de dados em aplicativos web ou de desktop e querem saber o que o OpenAdapt confere antes de salvar.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do OpenAdapt",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt desktop",
      "gravar e repetir tarefas",
      "agente de uso do computador local",
      "openadapt preços"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O OpenAdapt é uma ferramenta gratuita sob licença MIT que converte uma tarefa demonstrada no navegador ou no desktop em um programa repetido sem chamadas a modelos.** Segundo o projeto, ele confere qual registro está aberto antes de um clique importante e para quando uma checagem falha.",
    quickAnswerTop: {
      pt: {
        question: "O OpenAdapt precisa de um modelo de IA para repetir uma tarefa?",
        answer: "Não em uma execução normal: segundo o projeto, a repetição sem incidentes não chama modelos generativos, e a ajuda de um modelo em reparos fica desligada até você ativar.",
        bullets: [
          "O motor tem licença MIT; a nuvem hospedada é paga.",
          "Os instaladores do app de desktop 0.45.1 (31 de dezembro de 2026) são marcados como candidatos.",
          "Repetir executa ações reais, inclusive salvar."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "O que é o OpenAdapt?",
        anchor: "what-is-openadapt"
      },
      {
        label: "Antes de instalar o OpenAdapt",
        anchor: "before-you-install"
      },
      {
        label: "Onde baixar",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como configurar o OpenAdapt",
        anchor: "setup"
      },
      {
        label: "Recursos listados pelo projeto",
        anchor: "features"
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
        label: "Dados, privacidade e limites",
        anchor: "data-and-limits"
      },
      {
        label: "Quanto custa o OpenAdapt",
        anchor: "pricing"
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
        title: "Resumo",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O OpenAdapt grava uma tarefa uma vez e a repete no seu computador como um programa com verificações."
          },
          {
            type: "plain-terms",
            text: "Você mostra os passos uma vez. Depois ele os repete, confere se o registro certo está na tela e para quando uma verificação falha."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o OpenAdapt na prática. Esta análise se baseia no repositório, na documentação e no site."
          }
        ],
        items: [
          "Versões mais recentes: pacote de linha de comando 1.28.0 (8 de dezembro de 2026) e [app de desktop 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31 de dezembro de 2026).",
          "Licença MIT; gratuito para rodar localmente.",
          "Grava no navegador e em aplicativos Windows, macOS, Linux, RDP e Citrix.",
          "Os instaladores para Windows não têm assinatura do editor e os de macOS não têm notarização da Apple: antes de abrir um, compare o SHA-256 com o arquivo de somas da versão.",
          "Feito pela MLDSAI Inc., em Toronto, Canadá."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "O que é o OpenAdapt?",
        content: [
          "**O OpenAdapt é uma ferramenta de uso do computador: você demonstra uma tarefa, ele converte a gravação em um programa e o executa com verificações antes e depois de salvar.** Segundo o [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), também pode envolver agentes como Claude Code, Codex ou Browser Use.",
          "Ele pode usar IA local: o desenvolvedor publica um modelo verificador opcional de 4B, [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6), sob Apache-2.0, e informa 3,15 GB de memória de GPU. Também dá para configurar um endpoint de modelo local ou remoto; um remoto recebe o que for enviado a ele, inclusive conteúdo da tela.",
          "Cada parte tem sua numeração: o pacote de linha de comando está na 1.28.0 (8 de dezembro de 2026) e o aplicativo de desktop na 0.45.1 (31 de dezembro de 2026). O projeto diz que a versão atual difere das anteriores à 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenAdapt",
        content: "**O OpenAdapt clica, digita e salva nos seus aplicativos reais, então comece com uma cópia de teste.**",
        items: [
          "Fácil de passar despercebido: o [guia de instalação](https://docs.openadapt.ai/how-to/desktop/) informa que os instaladores para Windows não têm assinatura de editor e que os de macOS têm só assinatura ad hoc, sem notarização da Apple. Compare o valor SHA-256 com o arquivo SHA256SUMS da mesma versão antes de abrir.",
          "Cuidado: segundo o [README](https://github.com/OpenAdaptAI/OpenAdapt#readme), o “flow replay” executa todas as ações gravadas, inclusive salvamentos reais, sem pedir aprovação.",
          "O limite: um resultado VERIFIED cobre apenas as [verificações de registro que você configurou](https://docs.openadapt.ai/explanation/limits/); em um programa para o prontuário OpenEMR, o projeto informa que só de 4 a 7 de 12 cliques conferiam o registro certo.",
          "Alternativas: [Browser Use](/pt/power-local-llm/browser-use-review) se um modelo deve controlar o navegador a cada execução, [Open Interpreter](/pt/power-local-llm/open-interpreter-review) como agente de código no terminal, [Local Operator](/pt/power-local-llm/local-operator-review) como agente de desktop geral."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        itemHeadings: true,
        content: [
          "**Há dois caminhos: um pacote de linha de comando ou instaladores de desktop para Windows, macOS e Linux.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Linha de comando",
            "Como obter": "Comandos abaixo"
          },
          {
            "Opção": "Instaladores",
            "Como obter": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "Opção": "Extensão do Chrome",
            "Como obter": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "Opção": "Site",
            "Como obter": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "A página de download chama os arquivos de desktop de candidatos. No Linux eles têm atestado do GitHub. O comando de início rápido documentado usa Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Você precisa de Python para a linha de comando ou de um dos instaladores de desktop.**"
        ],
        items: [
          "Linha de comando: Python 3.11 ou mais novo, segundo o [PyPI](https://pypi.org/project/openadapt/); a documentação usa 3.12.",
          "App de desktop: Windows x64, macOS em Apple silicon ou Intel, ou Linux x64.",
          "Modelo verificador local opcional: 3,15 GB de memória de GPU, segundo a ficha do modelo.",
          "A repetição em si não precisa de modelo; não há outro hardware mínimo informado."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o OpenAdapt",
        content: [
          "**Comece com uma tarefa que não altera nada, em uma cópia de teste.** Os passos seguem o [tutorial do primeiro fluxo](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "Instale com `python -m pip install --upgrade openadapt` e rode `openadapt doctor --backend web`.",
          "Grave: `openadapt flow record --url https://staging.your-app.example --out rec`, faça a tarefa e feche o navegador.",
          "Compile: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "Inspecione: `openadapt flow visualize bundle --out graph.html` e `openadapt flow lint bundle`.",
          "Repita: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run` e leia `run/REPORT.md`.",
          "Para apps de desktop no macOS, ative Gravação de Tela, Acessibilidade e Monitoramento de Entrada e reabra o OpenAdapt."
        ]
      },
      features: {
        id: "features",
        title: "Recursos listados pelo projeto",
        content: "**O projeto lista estes recursos.**",
        items: [
          "**Gravar e compilar.** Uma demonstração vira um programa cujos passos você pode conferir.",
          "**Verificação de registros.** Confere qual registro está aberto antes de um clique importante e lê o resultado.",
          "**Paradas.** Um salvamento duvidoso fica à espera de revisão e aprovação.",
          "**Recibos.** Um relatório mostra como cada salvamento foi conferido; só é assinado se você criar uma chave.",
          "**Acesso por agentes.** Fluxos compilados podem ser oferecidos a clientes MCP."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Comandos do [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` roda a demo incluída sem conta nem chave de API.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` dá ao Claude Code o fluxo de sandbox como servidor MCP.",
          "`openadapt verify receipt.json` confere um recibo salvo.",
          "`openadapt diff --demo` compara execuções gravadas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Decorrem do tutorial, do guia de instalação e da página de limites.**"
        ],
        items: [
          "Esperar `VERIFIED` de uma repetição simples: sem checagens de registro sai `COMPLETED_UNVERIFIED`.",
          "Começar com uma tarefa que salva: a repetição executa as ações sem perguntar.",
          "Não reabrir o app no macOS depois de permitir a gravação de tela.",
          "Gravar um app do Windows que roda como administrador sem abrir o OpenAdapt do mesmo modo: a janela sai em branco.",
          "Manter uma qualificação antiga depois que o aplicativo de destino muda.",
          "Compartilhar o `REPORT.md` sem revisar: ele pode conter identificadores."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "Dados, privacidade e limites",
        itemHeadings: true,
        content: [
          "**Gravações e relatórios ficam no seu computador por padrão, mas podem conter dados pessoais.**",
          "A [página de tratamento de dados](https://docs.openadapt.ai/security/data-handling/) diz que gravações e relatórios guardam de propósito os identificadores dos registros. O mascaramento exige um pacote extra e um ajuste; criptografe o disco e revise cada relatório antes de compartilhar.",
          "O [aviso de privacidade](https://openadapt.ai/privacy-policy) nomeia a MLDSAI Inc. como operadora. O próprio site usa ferramentas de análise. O desenvolvedor descreve HIPAA e SOC 2 como trabalhos em andamento, e os [termos](https://openadapt.ai/terms-of-service) excluem dados regulados dos planos de nuvem de autosserviço."
        ],
        columns: [
          "Pergunta",
          "Segundo o projeto"
        ],
        rows: [
          {
            Pergunta: "Chamadas a modelos",
            "Segundo o projeto": "Nenhuma em execução normal"
          },
          {
            Pergunta: "Rede",
            "Segundo o projeto": "O app e as checagens podem usar"
          },
          {
            Pergunta: "Mascaramento",
            "Segundo o projeto": "Opcional; precisa configurar"
          },
          {
            Pergunta: "Nova versão do app",
            "Segundo o projeto": "Exige nova qualificação"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Quanto custa o OpenAdapt",
        content: "**O motor local é gratuito; a nuvem hospedada é um serviço pago.** A [página de preços](https://openadapt.ai/pricing) lista 100 execuções grátis por mês na nuvem, autosserviço a partir de US$ 0,05 por execução, um plano Builder de US$ 79 por mês, um executor dedicado de US$ 499 por mês e produção gerenciada a partir de US$ 2.000 por mês. Os preços no Brasil podem variar bastante devido a impostos de importação. A [página de preços](https://openadapt.ai/pricing) também lista o Desktop Pro por US$ 149 ao mês, ou US$ 129 ao mês no plano anual, com 14 dias de teste."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Browser Use](/pt/power-local-llm/browser-use-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            "Licença": "MIT",
            "Diferença principal": "Um modelo controla o navegador"
          },
          {
            App: "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Apache 2.0",
            "Diferença principal": "Agente de código no terminal"
          },
          {
            App: "[Local Operator](/pt/power-local-llm/local-operator-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Diferença principal": "Agente de desktop e CLI"
          }
        ],
        note: "Confira licenças e plataformas atuais nas páginas de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O OpenAdapt envia minha tela para a nuvem?",
            a: "Não por padrão, segundo o projeto: execuções locais ficam na sua máquina. Conectar um agente, um modelo remoto ou a nuvem hospedada muda o que sai dela."
          },
          {
            q: "Por que o Windows alerta sobre o instalador?",
            a: "Os arquivos ainda não têm assinatura de editor. A [política de assinatura de código](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) descreve como versões futuras para Windows serão assinadas; ela não cobre o macOS."
          },
          {
            q: "Posso usar o OpenAdapt comercialmente?",
            a: "O motor tem [licença MIT](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE), que permite uso comercial se o aviso de licença acompanhar o código. A nuvem tem termos próprios."
          },
          {
            q: "Quem desenvolve o OpenAdapt?",
            a: "A MLDSAI Inc., de Toronto (Canadá), com colaboradores de código aberto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenAdapt é uma opção de código aberto e em desenvolvimento ativo para repetir a mesma entrada de dados com verificações, em vez de consultar um modelo toda vez. Serve para quem vai testar em uma cópia e conferir os downloads manualmente; se você precisa de instaladores assinados ou de um agente de chat pronto, procure outra opção por enquanto."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README do OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt#readme): recursos, comandos e aviso sobre a repetição, lido em 1º de janeiro de 2027.",
          "[Instalar o app de desktop](https://docs.openadapt.ai/how-to/desktop/): assinatura de cada instalador.",
          "[Versão v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): publicada em 8 de dezembro de 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[Limites](https://docs.openadapt.ai/explanation/limits/): o que um resultado comprova.",
          "[Preços](https://openadapt.ai/pricing) e [aviso de privacidade](https://openadapt.ai/privacy-policy), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Browser Use](/pt/power-local-llm/browser-use-review): biblioteca para agentes de navegador.",
          "[Open Interpreter](/pt/power-local-llm/open-interpreter-review): agente de código no terminal.",
          "[Local Operator](/pt/power-local-llm/local-operator-review): agente de desktop.",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    heroImage: "/images/openadapt-review-hero-ar.webp",
    title: "مراجعة OpenAdapt: سجّل مهمة واجهة وأعد تشغيلها",
    seoTitle: "مراجعة OpenAdapt: سجّل مهمة واجهة وأعد تشغيلها",
    intro: "‏OpenAdapt أداة مفتوحة المصدر تسجّل مهمة في المتصفح أو في تطبيق مكتبي مرة واحدة، ثم تحوّلها إلى برنامج وتعيد تنفيذها مع عمليات تحقق. تغطي هذه المراجعة الإعداد والمتطلبات والنماذج والخصوصية والسعر.",
    metaDescription: "يسجّل OpenAdapt مهمة واجهة رسومية مرة واحدة ويعيد تشغيلها مع فحوص للتسجيل، على سطح مكتب ويندوز وماك. الإعداد والنماذج والخصوصية.",
    twitterDescription: "يسجّل OpenAdapt مهمة واجهة رسومية مرة واحدة ويعيد تشغيلها مع فحوص للتسجيل، على سطح مكتب ويندوز وماك. الإعداد والنماذج والخصوصية.",
    audience: "الفرق والمطورون الذين يكررون إدخال البيانات نفسه في تطبيقات الويب أو سطح المكتب ويريدون معرفة ما تتحقق منه OpenAdapt قبل الحفظ.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة OpenAdapt",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt سطح المكتب",
      "تسجيل المهام وإعادتها",
      "وكيل تشغيل الحاسوب محلي",
      "أسعار openadapt"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**‏OpenAdapt أداة مجانية برخصة MIT تحوّل مهمة تعرضها في المتصفح أو على سطح المكتب إلى برنامج يُعاد تنفيذه دون استدعاء نماذج.** وبحسب المشروع يتحقق من السجل المفتوح قبل أي نقرة مهمة ويتوقف عند فشل التحقق.",
    quickAnswerTop: {
      ar: {
        question: "هل تحتاج OpenAdapt إلى نموذج ذكاء اصطناعي لإعادة المهمة؟",
        answer: "لا في التشغيل العادي: يقول المشروع إن الإعادة السليمة لا تستدعي نماذج توليدية، ومساعدة النموذج في الإصلاح متوقفة ما لم تفعّلها.",
        bullets: [
          "المحرك برخصة MIT، والسحابة المستضافة مدفوعة.",
          "مثبّتات تطبيق سطح المكتب 0.45.1 (31 ديسمبر 2026) موصوفة بأنها نسخ مرشحة.",
          "الإعادة تنفّذ إجراءات حقيقية، ومنها الحفظ."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "ما هي OpenAdapt؟",
        anchor: "what-is-openadapt"
      },
      {
        label: "قبل تثبيت OpenAdapt",
        anchor: "before-you-install"
      },
      {
        label: "طرق الحصول",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد OpenAdapt",
        anchor: "setup"
      },
      {
        label: "الميزات التي يذكرها المشروع",
        anchor: "features"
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
        label: "البيانات والخصوصية والحدود",
        anchor: "data-and-limits"
      },
      {
        label: "تكلفة OpenAdapt",
        anchor: "pricing"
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
        title: "الخلاصة",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "تسجّل OpenAdapt المهمة مرة واحدة وتعيدها على حاسوبك كبرنامج يتحقق من خطواته."
          },
          {
            type: "plain-terms",
            text: "تعرض الخطوات مرة، ثم تكررها الأداة وتتأكد من أن السجل الصحيح ظاهر على الشاشة وتتوقف إذا فشل التحقق."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة OpenAdapt عملياً. تستند هذه المراجعة إلى المستودع والتوثيق والموقع."
          }
        ],
        items: [
          "أحدث الإصدارات: حزمة سطر الأوامر 1.28.0 (8 ديسمبر 2026) و[تطبيق سطح المكتب 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1) (31 ديسمبر 2026).",
          "رخصة MIT، والتشغيل المحلي مجاني.",
          "تسجّل في المتصفح وفي تطبيقات ويندوز وماك ولينكس وRDP وCitrix.",
          "مثبّتات Windows بلا توقيع ناشر، ومثبّتات macOS غير موثّقة من Apple؛ قارن قيمة SHA-256 بملف المجاميع الخاص بالإصدار قبل فتح أي منها.",
          "تطوّرها شركة MLDSAI Inc. في تورنتو بكندا."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "ما هي OpenAdapt؟",
        content: [
          "**‏OpenAdapt أداة لتشغيل الحاسوب: تعرض مهمة فتحوّل التسجيل إلى برنامج وتنفّذه مع عمليات تحقق قبل الحفظ وبعده.** وبحسب [README](https://github.com/OpenAdaptAI/OpenAdapt#readme) يمكنها أيضًا تغليف وكلاء مثل Claude Code وCodex وBrowser Use.",
          "يمكنها استخدام ذكاء اصطناعي محلي: ينشر المطوّر نموذج تحقق اختياريًا بحجم 4B هو [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6) برخصة Apache-2.0 ويذكر أنه يحتاج إلى 3.15 غيغابايت من ذاكرة المعالج الرسومي. ويمكن ضبط نقطة وصول لنموذج محلي أو بعيد؛ والنموذج البعيد يستقبل ما يُرسل إليه، ومنه محتوى الشاشة.",
          "لكل جزء رقم إصدار خاص: حزمة سطر الأوامر 1.28.0 (8 ديسمبر 2026) وتطبيق سطح المكتب 0.45.1 (31 ديسمبر 2026). ويشير المشروع إلى أن الإصدار الحالي يختلف عن الإصدارات السابقة للإصدار 1.0."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenAdapt",
        content: "**تنقر OpenAdapt وتكتب وتحفظ في تطبيقاتك الحقيقية، لذا ابدأ بنسخة تجريبية.**",
        items: [
          "ما يسهل إغفاله: يذكر [دليل التثبيت](https://docs.openadapt.ai/how-to/desktop/) أن مثبّتات ويندوز بلا توقيع ناشر وأن ملفات ماك موقّعة توقيعًا مؤقتًا (ad hoc) دون توثيق من Apple. قارن قيمة SHA-256 بملف SHA256SUMS للإصدار نفسه قبل فتحها.",
          "انتبه: وفق [README](https://github.com/OpenAdaptAI/OpenAdapt#readme) ينفّذ الأمر «flow replay» كل إجراء مسجّل، ومنه الحفظ الحقيقي، دون طلب موافقة.",
          "حدود التحقق: نتيجة VERIFIED تغطي فقط [عمليات التحقق من السجلات التي ضبطتها](https://docs.openadapt.ai/explanation/limits/)؛ ويقول المشروع إن برنامجًا لنظام السجلات الطبية OpenEMR تحقق من السجل الصحيح في 4 إلى 7 نقرات من أصل 12.",
          "البدائل: [Browser Use](/ar/power-local-llm/browser-use-review) إذا أردت أن يقود نموذج المتصفح في كل تشغيل، و[Open Interpreter](/ar/power-local-llm/open-interpreter-review) كوكيل برمجة في الطرفية، و[Local Operator](/ar/power-local-llm/local-operator-review) كوكيل عام لسطح المكتب."
        ],
        note: "تمت القراءة في 1 يناير 2027."
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول",
        itemHeadings: true,
        content: [
          "**هناك طريقان: حزمة لسطر الأوامر، أو مثبّتات سطح مكتب لويندوز وماك ولينكس.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "سطر الأوامر",
            "كيف تحصل عليه": "الأوامر أدناه"
          },
          {
            "الخيار": "المثبّتات",
            "كيف تحصل عليه": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "الخيار": "إضافة Chrome",
            "كيف تحصل عليه": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "الخيار": "الخصوصية",
            "كيف تحصل عليه": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "تصف صفحة التنزيل ملفات سطح المكتب بأنها نسخ مرشحة. وتحمل نسخ لينكس شهادة من GitHub. ويستخدم أمر البدء السريع الموثّق إصدار Python 3.12.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**تحتاج إلى Python لسطر الأوامر أو أحد مثبّتات سطح المكتب.**"
        ],
        items: [
          "سطر الأوامر: Python 3.11 أو أحدث بحسب [PyPI](https://pypi.org/project/openadapt/)؛ وتستخدم التعليمات الرسمية 3.12.",
          "تطبيق سطح المكتب: Windows x64 أو macOS على Apple silicon أو Intel أو Linux x64.",
          "نموذج التحقق المحلي الاختياري: 3.15 غيغابايت من ذاكرة GPU بحسب بطاقته.",
          "إعادة التنفيذ نفسها لا تحتاج نموذجاً؛ ولا يُذكر حد أدنى آخر للعتاد."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد OpenAdapt",
        content: [
          "**ابدأ بمهمة لا تغيّر شيئاً على نسخة اختبار.** تتبع الخطوات [درس أول سير عمل](https://docs.openadapt.ai/tutorials/first-workflow/)."
        ],
        numberedItems: [
          "ثبّت بالأمر `python -m pip install --upgrade openadapt` ثم نفّذ `openadapt doctor --backend web`.",
          "التسجيل: `openadapt flow record --url https://staging.your-app.example --out rec` ثم أنجز المهمة وأغلق المتصفح.",
          "التحويل إلى برنامج: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "الفحص: `openadapt flow visualize bundle --out graph.html` و`openadapt flow lint bundle`.",
          "الإعادة: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run` ثم اقرأ `run/REPORT.md`.",
          "لتطبيقات سطح المكتب على macOS فعّل تسجيل الشاشة وإمكانية الوصول ومراقبة الإدخال ثم أعد فتح OpenAdapt."
        ]
      },
      features: {
        id: "features",
        title: "الميزات التي يذكرها المشروع",
        content: "**يذكر المشروع هذه الميزات.**",
        items: [
          "**التسجيل والتحويل.** يصبح العرض الواحد برنامجًا يمكنك فحص خطواته.",
          "**التحقق من السجلات.** يتأكد من السجل المفتوح قبل نقرة مهمة ويعيد قراءة النتيجة.",
          "**التوقف.** ينتظر الحفظ غير المؤكد مراجعة شخص وموافقته.",
          "**الإيصالات.** يسجّل تقرير كيفية التحقق من كل حفظ، ولا يُوقّع إلا إذا أعددت مفتاحًا.",
          "**وصول الوكلاء.** يمكن تقديم المهام المحوّلة إلى عملاء MCP."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**أوامر من [README](https://github.com/OpenAdaptAI/OpenAdapt#readme).**"
        ],
        items: [
          "يشغّل `uvx --python 3.12 openadapt@latest quickstart` العرض المرفق دون حساب أو مفتاح API.",
          "يضيف `claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` سير العمل التجريبي إلى Claude Code كخادم MCP.",
          "يتحقق `openadapt verify receipt.json` من إيصال محفوظ.",
          "يقارن `openadapt diff --demo` عمليات التشغيل المسجلة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**تستخلص من الدرس ودليل التثبيت وصفحة الحدود.**"
        ],
        items: [
          "توقّع `VERIFIED` من إعادة عادية: دون فحوص السجل تكون النتيجة `COMPLETED_UNVERIFIED`.",
          "البدء بمهمة تحفظ بيانات: الإعادة تنفّذ الإجراءات دون سؤال.",
          "عدم إعادة فتح التطبيق على macOS بعد منح إذن تسجيل الشاشة.",
          "تسجيل تطبيق Windows يعمل كمسؤول دون تشغيل OpenAdapt بالطريقة نفسها: تظهر النافذة فارغة.",
          "الإبقاء على تأهيل قديم بعد تغيّر التطبيق المستهدف.",
          "مشاركة `REPORT.md` دون مراجعة: قد يحتوي على معرّفات."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "البيانات والخصوصية والحدود",
        itemHeadings: true,
        content: [
          "**تبقى التسجيلات والتقارير على حاسوبك افتراضيًا، لكنها قد تحتوي على بيانات شخصية.**",
          "تذكر [صفحة معالجة البيانات](https://docs.openadapt.ai/security/data-handling/) أن التسجيلات والتقارير تحتفظ عمدًا بمعرّفات السجلات. ويحتاج الإخفاء إلى حزمة إضافية وإعداد؛ فشفّر القرص وراجع التقرير قبل مشاركته.",
          "يذكر [إشعار الخصوصية](https://openadapt.ai/privacy-policy) أن MLDSAI Inc. هي المشغّلة. ويستخدم الموقع نفسه أدوات تحليل. ويصف المطوّر أعمال HIPAA وSOC 2 بأنها ما زالت جارية، وتستبعد [شروطه](https://openadapt.ai/terms-of-service) البيانات الخاضعة للتنظيم من الخطط السحابية ذاتية الاشتراك."
        ],
        columns: [
          "السؤال",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "السؤال": "استدعاء النماذج",
            "ما يقوله المشروع": "لا يحدث في التشغيل السليم"
          },
          {
            "السؤال": "الشبكة",
            "ما يقوله المشروع": "قد يستخدمها التطبيق والتحقق"
          },
          {
            "السؤال": "الإخفاء",
            "ما يقوله المشروع": "اختياري ويحتاج إلى إعداد"
          },
          {
            "السؤال": "إصدار جديد للتطبيق",
            "ما يقوله المشروع": "يتطلب تأهيلًا جديدًا"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "تكلفة OpenAdapt",
        content: "**المحرك المحلي مجاني، والسحابة المستضافة خدمة مدفوعة.** تذكر [صفحة الأسعار](https://openadapt.ai/pricing) 100 تشغيل سحابي مجاني شهريًا، وخدمة ذاتية تبدأ من 0.05 دولار للتشغيل، وخطة Builder بـ79 دولارًا شهريًا، ومشغّلًا مخصصًا بـ499 دولارًا شهريًا، وإنتاجًا مُدارًا يبدأ من 2000 دولار شهريًا. وتعرض [صفحة الأسعار](https://openadapt.ai/pricing) أيضاً خطة Desktop Pro بسعر 149 دولاراً شهرياً، أو 129 دولاراً شهرياً عند الدفع السنوي، مع تجربة 14 يوماً."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "المنصات": "Mac, Windows, Linux, Web",
            "الرخصة": "MIT",
            "الفرق الأساسي": "نموذج يقود المتصفح"
          },
          {
            "التطبيق": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "المنصات": "Mac, Windows, Linux",
            "الرخصة": "Apache 2.0",
            "الفرق الأساسي": "وكيل برمجة في الطرفية"
          },
          {
            "التطبيق": "[Local Operator](/ar/power-local-llm/local-operator-review)",
            "المنصات": "Mac, Windows, Linux",
            "الرخصة": "MIT",
            "الفرق الأساسي": "وكيل عام لسطح المكتب والطرفية"
          }
        ],
        note: "تحقق من الرخص والمنصات الحالية في صفحات كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل ترسل OpenAdapt شاشتي إلى السحابة؟",
            a: "ليس افتراضيًا بحسب المشروع: يبقى التشغيل المحلي على جهازك. ويتغير ما يغادره عند ربط وكيل أو نموذج بعيد أو السحابة المستضافة."
          },
          {
            q: "لماذا يحذّرني ويندوز من المثبّت؟",
            a: "لأن الملفات لا تحمل توقيع ناشر بعد. تشرح [سياسة توقيع الشيفرة](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md) خطة توقيع إصدارات ويندوز القادمة، ولا تشمل ماك."
          },
          {
            q: "هل يمكن استخدام OpenAdapt تجاريًا؟",
            a: "المحرك برخصة [MIT](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE) التي تسمح بالاستخدام التجاري إذا بقي إشعار الرخصة مع الشيفرة. وللسحابة شروطها الخاصة."
          },
          {
            q: "من يطوّر OpenAdapt؟",
            a: "شركة MLDSAI Inc. في تورنتو بكندا مع مساهمين من المصدر المفتوح."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "‏OpenAdapt خيار مفتوح المصدر يجري تطويره بنشاط لتكرار إدخال البيانات نفسه مع التحقق بدلًا من سؤال نموذج في كل مرة. يناسب من يجرّب على نسخة اختبارية ويتحقق من التنزيلات بنفسه؛ أما إن كنت تحتاج إلى مثبّتات موقّعة أو وكيل محادثة جاهز فابحث عن غيره حاليًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README الخاص بـOpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt#readme): الميزات والأوامر وتنبيه الإعادة، قُرئ في 1 يناير 2027.",
          "[تثبيت تطبيق سطح المكتب](https://docs.openadapt.ai/how-to/desktop/): حالة توقيع كل مثبّت.",
          "[الإصدار v1.28.0](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): نُشر في 8 ديسمبر 2026.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[الحدود](https://docs.openadapt.ai/explanation/limits/): ما تثبته النتيجة.",
          "[الأسعار](https://openadapt.ai/pricing) و[إشعار الخصوصية](https://openadapt.ai/privacy-policy)، قُرئا في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Browser Use](/ar/power-local-llm/browser-use-review): مكتبة لوكلاء المتصفح.",
          "[Open Interpreter](/ar/power-local-llm/open-interpreter-review): وكيل برمجة في الطرفية.",
          "[Local Operator](/ar/power-local-llm/local-operator-review): وكيل لسطح المكتب.",
          "[دليل برمجيات النماذج المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/openadapt-review-hero-zh.webp",
    title: "OpenAdapt 评测：录制一次 GUI 操作，反复回放",
    seoTitle: "OpenAdapt 评测：录制一次 GUI 操作，反复回放",
    intro: "OpenAdapt 是一款开源工具：在浏览器或桌面应用中录制一次任务，转换成程序，再带校验地重复执行。本评测介绍安装、要求、模型、隐私和价格。",
    metaDescription: "OpenAdapt 只需录制一次图形界面操作，即可带录制校验地回放，适用于 Windows 和 Mac 桌面。介绍设置、模型与隐私说明。",
    twitterDescription: "OpenAdapt 只需录制一次图形界面操作，即可带录制校验地回放，适用于 Windows 和 Mac 桌面。介绍设置、模型与隐私说明。",
    audience: "在网页或桌面应用中反复做同样数据录入、想知道 OpenAdapt 保存前会检查什么的团队和开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenAdapt 评测",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt 桌面版",
      "录制与重放自动化",
      "本地电脑操作代理",
      "openadapt 价格"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt 是采用 MIT 许可证的免费工具，可把演示过的浏览器或桌面任务编译成无需调用模型即可重放的程序。**项目称，它会在重要点击前确认当前打开的记录，检查失败时停止。",
    quickAnswerTop: {
      zh: {
        question: "重放任务需要 AI 模型吗？",
        answer: "正常运行时不需要：项目称，无异常的重放不会调用生成式模型，修复时的模型辅助默认关闭。",
        bullets: [
          "引擎采用 MIT 许可证，托管云服务收费。",
          "桌面应用 0.45.1（2026年12月31日）的安装包标注为候选版本。",
          "重放会执行真实操作，包括保存。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "OpenAdapt 是什么",
        anchor: "what-is-openadapt"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "如何安装并设置 OpenAdapt",
        anchor: "setup"
      },
      {
        label: "项目列出的功能",
        anchor: "features"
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
        label: "数据、隐私与局限",
        anchor: "data-and-limits"
      },
      {
        label: "OpenAdapt 的费用",
        anchor: "pricing"
      },
      {
        label: "竞品与替代工具",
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
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "要点总结",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenAdapt 录制一次任务，并在你的电脑上以带校验的程序重复执行。"
          },
          {
            type: "plain-terms",
            text: "你演示一遍步骤，之后它照着重复，确认屏幕上是正确的记录，校验失败就停下。"
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 OpenAdapt 进行实测。本评测依据代码仓库、官方文档和网站。"
          }
        ],
        items: [
          "最新版本：命令行包 1.28.0（2026年12月8日），[桌面应用 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1)（2026年12月31日）。",
          "MIT 许可证，本地运行免费。",
          "可在浏览器以及 Windows、macOS、Linux、RDP、Citrix 应用中录制。",
          "Windows 安装包没有发布者签名，macOS 安装包未经 Apple 公证；打开前请将其 SHA-256 值与该版本的校验文件核对。",
          "由加拿大多伦多的 MLDSAI Inc. 开发。"
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "OpenAdapt 是什么",
        content: [
          "**OpenAdapt 是一款电脑操作工具：你演示一项任务，它把录制内容编译成程序，并在保存前后进行校验。** 据 [README](https://github.com/OpenAdaptAI/OpenAdapt#readme)，它还能包装 Claude Code、Codex、Browser Use 等代理。",
          "它可以使用本地 AI：开发者以 Apache-2.0 发布了可选的 4B 校验模型 [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6)，并称需要 3.15 GB 显存。也可配置本地或远程模型接口；远程接口会收到发送给它的内容，包括屏幕画面。",
          "各组件版本号不同：命令行包为 1.28.0（2026年12月8日），桌面应用为 0.45.1（2026年12月31日）。项目说明当前版本与 1.0 之前的旧版不同。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        content: "**OpenAdapt 会在你的真实应用中点击、输入和保存，请先在测试环境中使用。**",
        items: [
          "容易忽略的一点：[安装指南](https://docs.openadapt.ai/how-to/desktop/)列明 Windows 安装包没有发布者签名，macOS 文件仅作临时（ad hoc）签名、未经 Apple 公证。打开前请把 SHA-256 值与同一版本的 SHA256SUMS 文件核对。",
          "注意：[README](https://github.com/OpenAdaptAI/OpenAdapt#readme) 称，“flow replay”会执行录制的全部操作（包括真实保存），且不征求批准。",
          "局限：VERIFIED 结果只覆盖你[配置的记录校验](https://docs.openadapt.ai/explanation/limits/)；项目称，在一个用于病历系统 OpenEMR 的程序中，12 次点击里只有 4 至 7 次校验了记录是否正确。",
          "替代选择：希望每次运行都由模型操控浏览器，可看 [Browser Use](/zh/power-local-llm/browser-use-review)；需要终端编程代理，可看 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)；需要通用桌面代理，可看 [Local Operator](/zh/power-local-llm/local-operator-review)。"
        ],
        note: "查阅日期：2027年1月1日。"
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        itemHeadings: true,
        content: [
          "**有两条途径：命令行安装包，或适用于 Windows、macOS 和 Linux 的桌面安装程序。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "命令行",
            "获取途径": "见下方命令"
          },
          {
            "方式": "桌面安装包",
            "获取途径": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "方式": "Chrome 扩展",
            "获取途径": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "方式": "官网",
            "获取途径": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "下载页面把桌面文件称为候选版。Linux 版附有 GitHub 证明。文档中的快速上手命令使用 Python 3.12。",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        content: [
          "**命令行需要 Python，或使用桌面安装包。**"
        ],
        items: [
          "命令行：据 [PyPI](https://pypi.org/project/openadapt/) 需要 Python 3.11 或更高；官方步骤使用 3.12。",
          "桌面应用：Windows x64、Apple silicon 或 Intel 的 macOS、Linux x64。",
          "可选的本地校验模型：据其模型卡需 3.15 GB 显存。",
          "回放本身不需要模型；未说明其他硬件最低要求。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何安装并设置 OpenAdapt",
        content: [
          "**先用不改动任何内容的任务，在测试环境中开始。** 步骤依据[首个工作流教程](https://docs.openadapt.ai/tutorials/first-workflow/)。"
        ],
        numberedItems: [
          "运行 `python -m pip install --upgrade openadapt` 安装，再运行 `openadapt doctor --backend web`。",
          "录制：运行 `openadapt flow record --url https://staging.your-app.example --out rec`，完成任务后关闭浏览器。",
          "编译：`openadapt flow compile rec --out bundle --name my-first-workflow`。",
          "检查：`openadapt flow visualize bundle --out graph.html` 和 `openadapt flow lint bundle`。",
          "回放：`openadapt flow replay bundle --url https://staging.your-app.example --run-dir run`，然后阅读 `run/REPORT.md`。",
          "macOS 桌面应用需开启屏幕录制、辅助功能和输入监控，然后重新打开 OpenAdapt。"
        ]
      },
      features: {
        id: "features",
        title: "项目列出的功能",
        content: "**以下是项目列出的功能。**",
        items: [
          "**录制与编译。** 一次演示变成可查看步骤的程序。",
          "**记录校验。** 重要点击前确认打开的是哪条记录，并回读结果。",
          "**暂停。** 不确定的保存会等待人工复核和批准。",
          "**回执。** 报告记录每次保存的校验方式；只有配置密钥后才会签名。",
          "**代理接入。** 编译好的流程可提供给 MCP 客户端。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**命令来自 [README](https://github.com/OpenAdaptAI/OpenAdapt#readme)。**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart` 无需账户或 API 密钥即可运行内置演示。",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve` 将沙盒工作流作为 MCP 服务器提供给 Claude Code。",
          "`openadapt verify receipt.json` 校验保存的回执。",
          "`openadapt diff --demo` 比较录制的运行结果。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下问题来自教程、安装指南和限制说明页。**"
        ],
        items: [
          "指望普通回放得到 `VERIFIED`：没有记录检查时结果是 `COMPLETED_UNVERIFIED`。",
          "从会保存数据的任务开始：回放会不经询问执行操作。",
          "在 macOS 授予屏幕录制权限后没有重新打开应用。",
          "录制以管理员身份运行的 Windows 应用，却未以同样方式运行 OpenAdapt：窗口录制为空白。",
          "目标应用已变化仍沿用旧的验证结果。",
          "未经检查就分享 `REPORT.md`：其中可能含有标识信息。"
        ]
      },
      security: {
        id: "data-and-limits",
        title: "数据、隐私与局限",
        itemHeadings: true,
        content: [
          "**录制内容和运行报告默认保存在你的电脑上，但可能包含个人数据。**",
          "[数据处理页面](https://docs.openadapt.ai/security/data-handling/)说明，录制和报告会有意保留记录标识。脱敏需要额外的软件包和设置；请加密磁盘，分享前检查报告。",
          "[隐私声明](https://openadapt.ai/privacy-policy)列明运营方为 MLDSAI Inc.。官网本身使用分析工具。开发者称 HIPAA 与 SOC 2 工作仍在进行中，其[条款](https://openadapt.ai/terms-of-service)禁止在自助云套餐中处理受监管数据。"
        ],
        columns: [
          "问题",
          "项目的说法"
        ],
        rows: [
          {
            "问题": "重放时的模型调用",
            "项目的说法": "正常运行时没有"
          },
          {
            "问题": "网络使用",
            "项目的说法": "目标应用和校验仍可能联网"
          },
          {
            "问题": "脱敏",
            "项目的说法": "可选，需要设置"
          },
          {
            "问题": "应用升级后",
            "项目的说法": "需要重新认定"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "OpenAdapt 的费用",
        content: "**本地引擎免费，托管云是付费服务。** [价格页面](https://openadapt.ai/pricing)列出：云端每月 100 次免费运行，自助按次每次 0.05 美元起，Builder 套餐每月 79 美元，专用运行器每月 499 美元，托管生产环境每月 2,000 美元起。[价格页](https://openadapt.ai/pricing)还列出 Desktop Pro：每月 149 美元，按年付费每月 129 美元，可试用 14 天。"
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代工具",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "平台": "Mac, Windows, Linux, Web",
            "许可证": "MIT",
            "主要区别": "由模型操控浏览器"
          },
          {
            "应用": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "Apache 2.0",
            "主要区别": "终端编程代理"
          },
          {
            "应用": "[Local Operator](/zh/power-local-llm/local-operator-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "通用代理，桌面版和命令行"
          }
        ],
        note: "当前许可证和平台请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "OpenAdapt 会把我的屏幕发到云端吗？",
            a: "项目称默认不会，本地运行留在本机。接入代理、远程模型或托管云后，外发内容会随之改变。"
          },
          {
            q: "为什么 Windows 会对安装包发出警告？",
            a: "这些文件还没有发布者签名。[代码签名政策](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md)说明了今后为 Windows 版本签名的计划，但不涵盖 macOS。"
          },
          {
            q: "可以商用吗？",
            a: "引擎采用 [MIT 许可证](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE)，只要随代码保留许可声明即可商用。云服务另有条款。"
          },
          {
            q: "OpenAdapt 由谁开发？",
            a: "加拿大多伦多的 MLDSAI Inc. 与开源贡献者。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "OpenAdapt 是一个开发活跃的开源选择：用带校验的程序重复同样的数据录入，而不是每次都询问模型。适合愿意先在测试环境试用、并自行核对下载文件的人；如果需要签名安装包或开箱即用的聊天代理，目前应另寻他选。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[OpenAdapt README](https://github.com/OpenAdaptAI/OpenAdapt#readme)：功能、命令和重放提示，2027年1月1日查阅。",
          "[安装桌面应用](https://docs.openadapt.ai/how-to/desktop/)：各安装包的签名状况。",
          "[v1.28.0 版本](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0)：2026 年 12 月 8 日发布。",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[局限说明](https://docs.openadapt.ai/explanation/limits/)：结果能证明什么。",
          "[价格](https://openadapt.ai/pricing)与[隐私声明](https://openadapt.ai/privacy-policy)，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Browser Use](/zh/power-local-llm/browser-use-review)：浏览器代理开发库。",
          "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)：终端编程代理。",
          "[Local Operator](/zh/power-local-llm/local-operator-review)：桌面代理。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    heroImage: "/images/openadapt-review-hero-ko.webp",
    title: "OpenAdapt 리뷰: GUI 작업을 한 번 녹화해 재생",
    seoTitle: "OpenAdapt 리뷰: GUI 작업을 한 번 녹화해 재생",
    intro: "OpenAdapt는 브라우저나 데스크톱 앱의 작업을 한 번 녹화해 프로그램으로 바꾸고 확인 절차를 거치며 다시 실행하는 오픈 소스 도구입니다. 이 리뷰는 설치, 요구 사항, 모델, 개인정보, 가격을 다룹니다.",
    metaDescription: "OpenAdapt는 GUI 작업을 한 번 녹화하고 기록 검증과 함께 재생합니다. Windows·Mac 데스크톱용. 설정, 모델, 개인정보를 다룹니다.",
    twitterDescription: "OpenAdapt는 GUI 작업을 한 번 녹화하고 기록 검증과 함께 재생합니다. Windows·Mac 데스크톱용. 설정, 모델, 개인정보를 다룹니다.",
    audience: "웹이나 데스크톱 앱에서 같은 데이터 입력을 반복하며 OpenAdapt가 저장 전에 무엇을 확인하는지 알고 싶은 팀과 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "OpenAdapt 리뷰",
    targetKeywords: [
      "openadapt",
      "openadapt ai",
      "openadapt github",
      "openadapt 데스크톱",
      "작업 녹화 재실행 자동화",
      "로컬 컴퓨터 사용 에이전트",
      "openadapt 요금"
    ],
    current_models_mentioned: [
      "OpenAdapt-Veto-4B-r6"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenAdapt는 시연한 브라우저·데스크톱 작업을 모델 호출 없이 다시 실행하는 프로그램으로 바꾸는 MIT 라이선스의 무료 도구입니다.** 프로젝트에 따르면 중요한 클릭 전에 어떤 레코드가 열려 있는지 확인하고, 확인에 실패하면 멈춥니다.",
    quickAnswerTop: {
      ko: {
        question: "작업을 다시 실행할 때 AI 모델이 필요한가요?",
        answer: "일반 실행에는 필요 없습니다. 프로젝트에 따르면 정상적인 재실행은 생성 모델을 호출하지 않으며, 복구 시 모델 지원은 켜기 전까지 꺼져 있습니다.",
        bullets: [
          "엔진은 MIT 라이선스이고 호스팅 클라우드는 유료입니다.",
          "데스크톱 앱 0.45.1(2026년 12월 31일) 설치 파일은 후보판으로 표시됩니다.",
          "재실행은 저장을 포함한 실제 동작을 수행합니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "OpenAdapt란?",
        anchor: "what-is-openadapt"
      },
      {
        label: "설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "OpenAdapt 설치 및 설정 방법",
        anchor: "setup"
      },
      {
        label: "프로젝트가 밝힌 기능",
        anchor: "features"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터, 개인정보, 한계",
        anchor: "data-and-limits"
      },
      {
        label: "OpenAdapt 비용",
        anchor: "pricing"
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
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "요약",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OpenAdapt는 작업을 한 번 녹화해 확인 절차가 있는 프로그램으로 내 컴퓨터에서 다시 실행합니다."
          },
          {
            type: "plain-terms",
            text: "단계를 한 번 보여 주면 이후에는 그대로 반복하면서 올바른 레코드가 화면에 있는지 확인하고, 확인에 실패하면 멈춥니다."
          }
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 OpenAdapt를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 공식 문서, 웹사이트를 바탕으로 합니다."
          }
        ],
        items: [
          "최신 릴리스: 명령줄 패키지 1.28.0(2026년 12월 8일), [데스크톱 앱 0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1)(2026년 12월 31일).",
          "MIT 라이선스이며 로컬 실행은 무료입니다.",
          "브라우저와 Windows, macOS, Linux, RDP, Citrix 앱에서 녹화합니다.",
          "Windows 설치 파일에는 게시자 서명이 없고 macOS 설치 파일은 Apple 공증을 받지 않았습니다. 열기 전에 SHA-256 값을 릴리스의 체크섬 파일과 비교하십시오.",
          "캐나다 토론토의 MLDSAI Inc.가 개발합니다."
        ]
      },
      overview: {
        id: "what-is-openadapt",
        title: "OpenAdapt란?",
        content: [
          "**OpenAdapt는 컴퓨터 조작 도구입니다. 작업을 시연하면 녹화를 프로그램으로 바꾸고 저장 전후에 확인하며 실행합니다.** [README](https://github.com/OpenAdaptAI/OpenAdapt#readme)에 따르면 Claude Code, Codex, Browser Use 같은 에이전트를 감싸서 쓸 수도 있습니다.",
          "로컬 AI도 사용할 수 있습니다. 개발사는 선택형 4B 검증 모델 [OpenAdapt-Veto-4B-r6](https://huggingface.co/OpenAdapt/openadapt-veto-4b-r6)를 Apache-2.0으로 공개했고 GPU 메모리 3.15GB가 필요하다고 밝혔습니다. 로컬 또는 원격 모델 엔드포인트도 설정할 수 있으며, 원격 모델에는 화면 내용을 포함해 보낸 데이터가 전달됩니다.",
          "구성 요소마다 버전이 다릅니다. 명령줄 패키지는 1.28.0(2026년 12월 8일), 데스크톱 앱은 0.45.1(2026년 12월 31일)입니다. 프로젝트는 현재 버전이 1.0 이전의 옛 버전과 다르다고 설명합니다.",
          "이 글에서 읽은 공식 문서는 영어입니다."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치하기 전에",
        content: "**OpenAdapt는 실제 앱에서 클릭하고 입력하고 저장하므로 테스트용 환경에서 시작하세요.**",
        items: [
          "놓치기 쉬운 점: [설치 안내](https://docs.openadapt.ai/how-to/desktop/)에는 Windows 설치 파일에 게시자 서명이 없고, macOS 파일은 임시(ad hoc) 서명만 되어 Apple 공증이 없다고 적혀 있습니다. 열기 전에 SHA-256 값을 같은 릴리스의 SHA256SUMS 파일과 비교하세요.",
          "주의: [README](https://github.com/OpenAdaptAI/OpenAdapt#readme)에 따르면 \"flow replay\"는 승인 요청 없이 실제 저장을 포함한 모든 녹화 동작을 수행합니다.",
          "한계: VERIFIED 결과는 [직접 설정한 레코드 확인](https://docs.openadapt.ai/explanation/limits/) 범위만 보장합니다. 프로젝트에 따르면 의무기록 시스템 OpenEMR용 한 프로그램에서는 클릭 12회 중 4~7회만 올바른 레코드를 확인했습니다.",
          "대안: 실행할 때마다 모델이 브라우저를 조작하길 원하면 [Browser Use](/ko/power-local-llm/browser-use-review), 터미널 코딩 에이전트는 [Open Interpreter](/ko/power-local-llm/open-interpreter-review), 범용 데스크톱 에이전트는 [Local Operator](/ko/power-local-llm/local-operator-review)."
        ],
        note: "2027년 1월 1일 확인."
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        itemHeadings: true,
        content: [
          "**명령줄 패키지와 Windows·macOS·Linux용 데스크톱 설치 파일, 두 가지 방법이 있습니다.**"
        ],
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "명령줄",
            "받는 곳": "아래 명령"
          },
          {
            "방법": "설치 파일",
            "받는 곳": "[openadapt.ai/download](https://openadapt.ai/download)"
          },
          {
            "방법": "Chrome 확장",
            "받는 곳": "[Chrome Web Store](https://chromewebstore.google.com/detail/openadapt-co-pilot/bcpliibliddclnibacbjbmbpgffkjefd)"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[openadapt.ai](https://openadapt.ai/)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[github.com/OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt)"
          },
          {
            "방법": "개인정보 처리",
            "받는 곳": "[openadapt.ai/privacy-policy](https://openadapt.ai/privacy-policy)"
          }
        ],
        note: "다운로드 페이지는 데스크톱 파일을 후보판이라고 부릅니다. Linux 파일에는 GitHub 증명이 붙어 있습니다. 문서의 빠른 시작 명령은 Python 3.12를 사용합니다.",
        codeBlock: "# Try it on the bundled demo app (no account or API key)\nuvx --python 3.12 openadapt@latest quickstart\n\n# Or install the command-line tool\npip install openadapt\n\n# macOS with Homebrew\nbrew install openadaptai/tap/openadapt",
        codeLanguage: "bash"
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        content: [
          "**명령줄에는 Python이 필요하며, 아니면 데스크톱 설치 파일을 씁니다.**"
        ],
        items: [
          "명령줄: [PyPI](https://pypi.org/project/openadapt/)에 따르면 Python 3.11 이상. 공식 절차는 3.12를 사용합니다.",
          "데스크톱 앱: Windows x64, Apple silicon 또는 Intel의 macOS, Linux x64.",
          "선택적 로컬 검증 모델: 모델 카드에 따르면 GPU 메모리 3.15GB.",
          "재실행 자체에는 모델이 필요 없으며, 다른 최소 하드웨어는 명시되어 있지 않습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "OpenAdapt 설치 및 설정 방법",
        content: [
          "**아무것도 바꾸지 않는 작업을 테스트 환경에서 시작합니다.** 단계는 [첫 워크플로 튜토리얼](https://docs.openadapt.ai/tutorials/first-workflow/)을 따릅니다."
        ],
        numberedItems: [
          "`python -m pip install --upgrade openadapt`로 설치한 뒤 `openadapt doctor --backend web`을 실행합니다.",
          "녹화: `openadapt flow record --url https://staging.your-app.example --out rec`를 실행해 작업한 뒤 브라우저를 닫습니다.",
          "컴파일: `openadapt flow compile rec --out bundle --name my-first-workflow`.",
          "검토: `openadapt flow visualize bundle --out graph.html`과 `openadapt flow lint bundle`.",
          "재실행: `openadapt flow replay bundle --url https://staging.your-app.example --run-dir run` 후 `run/REPORT.md`를 읽습니다.",
          "macOS 데스크톱 앱은 화면 기록, 손쉬운 사용, 입력 모니터링을 허용하고 OpenAdapt를 다시 엽니다."
        ]
      },
      features: {
        id: "features",
        title: "프로젝트가 밝힌 기능",
        content: "**프로젝트가 제시하는 기능입니다.**",
        items: [
          "**녹화와 변환.** 한 번의 시연이 단계를 살펴볼 수 있는 프로그램이 됩니다.",
          "**레코드 확인.** 중요한 클릭 전에 열려 있는 레코드를 확인하고 결과를 다시 읽습니다.",
          "**일시 정지.** 불확실한 저장은 사람의 검토와 승인을 기다립니다.",
          "**영수증.** 저장마다 어떻게 확인했는지 보고서에 남기며, 키를 설정한 경우에만 서명합니다.",
          "**에이전트 연결.** 변환한 작업을 MCP 클라이언트에 제공할 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**[README](https://github.com/OpenAdaptAI/OpenAdapt#readme)의 명령입니다.**"
        ],
        items: [
          "`uvx --python 3.12 openadapt@latest quickstart`는 계정이나 API 키 없이 내장 데모를 실행합니다.",
          "`claude mcp add openadapt -- uvx --python 3.12 openadapt@latest agent serve`는 샌드박스 워크플로를 MCP 서버로 Claude Code에 추가합니다.",
          "`openadapt verify receipt.json`은 저장한 영수증을 확인합니다.",
          "`openadapt diff --demo`는 녹화한 실행을 비교합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**튜토리얼, 설치 안내, 한계 문서에서 확인되는 항목입니다.**"
        ],
        items: [
          "단순 재실행에서 `VERIFIED`를 기대하기: 레코드 확인이 없으면 `COMPLETED_UNVERIFIED`입니다.",
          "저장하는 작업부터 시작하기: 재실행은 묻지 않고 동작을 수행합니다.",
          "macOS에서 화면 기록 허용 후 앱을 다시 열지 않기.",
          "관리자 권한 Windows 앱을 OpenAdapt를 같은 권한으로 실행하지 않고 녹화하기: 창이 비어 기록됩니다.",
          "대상 애플리케이션이 바뀌었는데 이전 검증을 그대로 쓰기.",
          "`REPORT.md`를 검토 없이 공유하기: 식별자가 들어 있을 수 있습니다."
        ]
      },
      security: {
        id: "data-and-limits",
        title: "데이터, 개인정보, 한계",
        itemHeadings: true,
        content: [
          "**녹화와 실행 보고서는 기본적으로 내 컴퓨터에 남지만 개인정보가 들어 있을 수 있습니다.**",
          "[데이터 처리 페이지](https://docs.openadapt.ai/security/data-handling/)에 따르면 녹화와 보고서는 레코드 식별자를 의도적으로 보관합니다. 마스킹에는 추가 패키지와 설정이 필요하므로 디스크를 암호화하고 공유 전에 보고서를 검토하세요.",
          "[개인정보 고지](https://openadapt.ai/privacy-policy)는 운영자를 MLDSAI Inc.로 밝힙니다. 웹사이트 자체는 분석 도구를 사용합니다. 개발사는 HIPAA와 SOC 2 작업이 진행 중이라고 설명하며, [약관](https://openadapt.ai/terms-of-service)은 셀프서비스 클라우드 요금제에서 규제 대상 데이터를 제외합니다."
        ],
        columns: [
          "항목",
          "프로젝트의 설명"
        ],
        rows: [
          {
            "항목": "재실행 중 모델 호출",
            "프로젝트의 설명": "정상 실행에서는 없음"
          },
          {
            "항목": "네트워크 사용",
            "프로젝트의 설명": "대상 앱과 확인은 사용할 수 있음"
          },
          {
            "항목": "마스킹",
            "프로젝트의 설명": "선택 사항, 설정 필요"
          },
          {
            "항목": "앱 새 버전",
            "프로젝트의 설명": "다시 적격성 확인 필요"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "OpenAdapt 비용",
        content: "**로컬 엔진은 무료이고 호스팅 클라우드는 유료 서비스입니다.** [요금 페이지](https://openadapt.ai/pricing)에는 월 100회 무료 클라우드 실행, 실행당 0.05달러부터의 셀프서비스, 월 79달러 Builder 요금제, 월 499달러 전용 러너, 월 2,000달러부터의 관리형 운영 환경이 나와 있습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. [가격 페이지](https://openadapt.ai/pricing)에는 월 149달러(연간 결제 시 월 129달러)의 Desktop Pro도 있으며 14일 체험이 가능합니다."
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "라이선스": "MIT",
            "주요 차이": "모델이 브라우저를 조작"
          },
          {
            "앱": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache 2.0",
            "주요 차이": "터미널 코딩 에이전트"
          },
          {
            "앱": "[Local Operator](/ko/power-local-llm/local-operator-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "데스크톱·CLI 범용 에이전트"
          }
        ],
        note: "현재 라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OpenAdapt가 내 화면을 클라우드로 보내나요?",
            a: "프로젝트에 따르면 기본적으로는 아닙니다. 로컬 실행은 내 컴퓨터에 남습니다. 에이전트, 원격 모델, 호스팅 클라우드를 연결하면 밖으로 나가는 데이터가 달라집니다."
          },
          {
            q: "Windows가 설치 파일을 경고하는 이유는?",
            a: "파일에 아직 게시자 서명이 없기 때문입니다. [코드 서명 정책](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/CODE_SIGNING_POLICY.md)은 향후 Windows 릴리스에 서명할 계획을 설명하며 macOS는 다루지 않습니다."
          },
          {
            q: "상업적으로 사용할 수 있나요?",
            a: "엔진은 [MIT 라이선스](https://github.com/OpenAdaptAI/OpenAdapt/blob/main/LICENSE)이며 라이선스 고지를 코드와 함께 유지하면 상업적 이용이 가능합니다. 클라우드에는 별도 약관이 있습니다."
          },
          {
            q: "누가 만드나요?",
            a: "캐나다 토론토의 MLDSAI Inc.와 오픈 소스 기여자들입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "OpenAdapt는 매번 모델에 묻는 대신 확인 절차를 거치며 같은 데이터 입력을 반복하는, 활발히 개발 중인 오픈 소스 선택지입니다. 테스트 환경에서 먼저 시험하고 다운로드를 직접 확인할 수 있는 사람에게 맞습니다. 서명된 설치 파일이나 바로 쓰는 채팅형 에이전트가 필요하다면 지금은 다른 도구를 살펴보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OpenAdapt README](https://github.com/OpenAdaptAI/OpenAdapt#readme): 기능, 명령, 재실행 주의 사항, 2027년 1월 1일 확인.",
          "[데스크톱 앱 설치](https://docs.openadapt.ai/how-to/desktop/): 설치 파일별 서명 상태.",
          "[v1.28.0 릴리스](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0): 2026년 12월 8일 공개.",
          "[Release openadapt-desktop-v0.45.1](https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1), [PyPI](https://pypi.org/project/openadapt/), [tutorial](https://docs.openadapt.ai/tutorials/first-workflow/)",
          "[한계](https://docs.openadapt.ai/explanation/limits/): 결과가 증명하는 범위.",
          "[요금](https://openadapt.ai/pricing)과 [개인정보 고지](https://openadapt.ai/privacy-policy), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Browser Use](/ko/power-local-llm/browser-use-review): 브라우저 에이전트 라이브러리.",
          "[Open Interpreter](/ko/power-local-llm/open-interpreter-review): 터미널 코딩 에이전트.",
          "[Local Operator](/ko/power-local-llm/local-operator-review): 데스크톱 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
