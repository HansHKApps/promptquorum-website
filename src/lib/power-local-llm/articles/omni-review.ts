// Omni Review
// Slug: omni-review
// Sources read 2026-12-25, no hands-on testing: https://hanxiao.io/omni/ , https://hanxiao.io/omni/help/ , https://github.com/hanxiao/omni-macos , https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3
// Re-read 2027-01-01: project page, help page, README, releases (v0.26.1), open issues.
// Facts and notes: docs/name-search-facts/omni.md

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
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://hanxiao.io/omni/",
    nugget: {
      angle: "search files of every kind by meaning on the Mac",
      fact: "The README says a query in natural language ranks documents, code, photos, audio and video in one list, using models that run on the Mac.",
      sourceUrl: "https://github.com/hanxiao/omni-macos",
      readDate: "2027-01-01"
    },
    title: "Omni for Mac Review: Search Files by Meaning On-Device",
    seoTitle: "Omni for Mac Review: Search Files by Meaning On-Device",
    intro: "[Omni](https://hanxiao.io/omni/) is a free, open-source Mac app that finds files by what is in them: documents, code, photos, recordings and videos. This review is based on the official site, its help page and the [GitHub repository](https://github.com/hanxiao/omni-macos).",
    metaDescription: "Omni is a free Mac app that finds documents, photos, recordings and videos by what is in them, with models that run on your Mac. Setup and requirements.",
    twitterDescription: "Omni is a free Mac app that finds documents, photos, recordings and videos by what is in them, with models that run on your Mac. Setup and requirements.",
    audience: "Mac owners who want to search their own files by meaning and need to know the requirements, downloads and license terms first.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni Review",
    targetKeywords: [
      "omni mac search",
      "omni macos review",
      "search mac by meaning",
      "omni-macos",
      "local file search mac",
      "jina omni embeddings mac",
      "spotlight alternative local ai"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni finds documents, code, photos, recordings and videos on your Mac by what is in them, using models that run on the Mac.** It is free, and agents can search the same index through a command line or MCP. The app code is Apache 2.0; the model weights are CC BY-NC 4.0, which covers non-commercial use.",
    quickAnswerTop: {
      en: {
        question: "Can you use Omni at work?",
        answer: "The app yes, says the help page: Apache 2.0 allows any use. The downloaded models are CC BY-NC 4.0 for non-commercial use only, so ask Jina AI for a commercial model licence.",
        bullets: [
          "Finds files by meaning across documents, photos, audio and video.",
          "Apple silicon (M1 or later) with macOS 14 or later.",
          "First launch downloads a search model of 0.4 GB or 1.3 GB.",
          "No account and no analytics, according to the project."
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
        label: "Before You Install Omni",
        anchor: "before-you-install"
      },
      {
        label: "What Is Omni?",
        anchor: "what-is-omni"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Omni",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "Omni is a native macOS app that indexes your folders and Photos library and finds files from a description in any language, according to the project."
          },
          {
            type: "plain-terms",
            text: "You describe what you are looking for, and Omni points to the page, line, slide or moment where it appears."
          }
        ],
        items: [
          "Maintenance: version v0.26.1 came out on 31 December 2026.",
          "Platform: Apple silicon Macs only.",
          "License: app code Apache 2.0; model weights CC BY-NC 4.0, for non-commercial use.",
          "Agents: command line, MCP and HTTP access to the same index.",
          "Price: free."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project site, help page, README and releases, read on 1 January 2027. PromptQuorum has not installed or tested Omni."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Omni",
        content: "**Three things to check: the model license, the download size and what you let Omni record.**",
        items: [
          "License: the non-commercial model weights matter if you plan to use Omni for paid work; for commercial use of the models, the project points to Jina AI.",
          "Downloads: the search model (0.4 GB or 1.3 GB, plus 0.8 GB for sound once a folder holds audio or video) is required; the OCR model (4.5 GB) and decision model (16.1 GB, needs 32 GB of memory) are optional.",
          "History: screenshot and clipboard history are opt-in and keep 30 days by default; search history, including agents’ searches, is kept for a month unless you change it.",
          "Agents: per the project, what a cloud agent reads through Omni goes to that agent’s own service.",
          "Alternatives: [DigUp](/power-local-llm/digup-review) also runs on Windows and Linux; [QMD](/power-local-llm/qmd-review) is for notes and documents on the command line."
        ],
        note: "Read on 1 January 2027 from the project’s own pages."
      },
      overview: {
        id: "what-is-omni",
        title: "What Is Omni?",
        content: [
          "**Omni indexes files on your Mac and ranks them by how close they are to what you typed.** The developer publishes it on [GitHub](https://github.com/hanxiao/omni-macos) under Han Xiao’s account and links a NeurIPS 2026 workshop paper about it.",
          "Text results name the page, line, slide or spreadsheet cells that matched, and opening a result jumps to that place."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Omni is a free download from the project site or through Homebrew.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "DMG",
            "How to get it": "[Download for Mac](https://hanxiao.io/omni/) or from [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            Option: "Homebrew",
            "How to get it": "`brew install omni`"
          },
          {
            Option: "Website",
            "How to get it": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            Option: "Privacy",
            "How to get it": "No separate policy page found; the site lists what uses the network"
          }
        ],
        note: "The project says the disk image is signed and notarized and that the app updates itself."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Omni",
        content: [
          "**The steps follow the README and the [help page](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "Install with brew install omni, or drag Omni from the disk image to Applications.",
          "Open Omni and let it download the search model.",
          "Add the folders or Photos albums you want indexed.",
          "For the omni command after a disk-image install, use Settings > Serving > Install.",
          "For Claude Code, run claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**Omni needs an Apple silicon Mac.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Mac",
            "What the sources say": "Apple silicon, M1 or later"
          },
          {
            Item: "macOS",
            "What the sources say": "14 or later"
          },
          {
            Item: "Search model",
            "What the sources say": "Nano 0.4 GB or Small 1.3 GB on first launch; 0.8 GB more for sound"
          },
          {
            Item: "Optional models",
            "What the sources say": "OCR 4.5 GB; decision 16.1 GB with 32 GB of memory or more"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**File kinds.** Text, code, PDF, Office and iWork files, images, audio and video, plus the Apple Photos library.",
          "**Search by file.** Drop an image or document on the search field to find similar material.",
          "**OCR.** Scanned pages can be turned into Markdown on the device.",
          "**Linked Macs.** Two Macs can be paired with a code so one search covers both."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Describe what you want in the search field; results name the page, line, slide or moment.",
          "Drop an image or document on the search field to find similar files.",
          "Narrow results with filters such as type:image, ext:pdf or date:month.",
          "From a terminal: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Command not found after a DMG install.** The omni command is not on the PATH until you link it in Settings > Serving.",
          "**Calling the HTTP API on a new install.** It is off until you turn on Serve Omni over HTTP.",
          "**Recording password managers.** If you enable screenshot history, add password managers to the excluded apps.",
          "**High CPU during Photos indexing.** An open [user report](https://github.com/hanxiao/omni-macos/issues/35) describes the macOS suggestd process running hot."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the project, embedding, OCR, indexing and search run on the Mac, and the index is stored in `~/Library/Application Support/Omni`.** The network is used for model downloads, an update check, Linked Macs and, only if you turn it on, sharing benchmark results."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Benchmark figures.** The speed numbers on the project site are the maker’s own.",
          "**Model licence.** Whether your use counts as commercial is a question for the licence terms or a lawyer.",
          "**Apple silicon only.** No Intel support is listed."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Mac users with many mixed files** who want to search photos, recordings and documents in one place.",
          "**Agent users** who want a local search tool behind MCP or a command line.",
          "**Private, non-commercial use**, given the model license."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[DigUp](/power-local-llm/digup-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "File search by description, also on Windows and Linux"
          },
          {
            App: "[Pixafind](/power-local-llm/pixafind-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Freemium / closed source",
            "Key difference": "Closed-source search app with a free and paid tier"
          },
          {
            App: "[QMD](/power-local-llm/qmd-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line search for Markdown and documents with an MCP server"
          }
        ],
        note: "Check the current price, license and platforms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Omni replace Spotlight?",
            a: "The project describes them as working side by side: Spotlight for names and exact words, Omni for meaning."
          },
          {
            q: "Does Omni run on Intel Macs?",
            a: "No Intel support is listed; the requirement is Apple silicon."
          },
          {
            q: "How do I remove Omni?",
            a: "Quit it, move the app to the Trash and delete `~/Library/Application Support/Omni`, which holds models, index and caches."
          },
          {
            q: "Can an assistant use the index?",
            a: "Yes, through the `omni` command, MCP or a local HTTP API that you enable in Settings."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Omni is an actively released, free option for searching a Mac by meaning without sending the index to a service, according to its maker. It suits Apple silicon owners who can spare at least 0.4 GB for a search model. The point to settle before relying on it is the non-commercial model license; for Windows or Linux, look at the alternatives above."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Official website: hanxiao.io/omni](https://hanxiao.io/omni/) — read 1 January 2027.",
          "[Documentation: Omni Help](https://hanxiao.io/omni/help/) — read 1 January 2027.",
          "[README and documentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — read 1 January 2027.",
          "[Release page: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[DigUp: Review](/power-local-llm/digup-review)",
          "[Pixafind: Review](/power-local-llm/pixafind-review)",
          "[QMD: Review](/power-local-llm/qmd-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Omni for Mac Review: Search Files by Meaning On-Device",
      description: "Omni is a free Mac app that finds documents, photos, recordings and videos by what is in them, with models that run on your Mac. Setup and requirements.",
      url: "https://www.promptquorum.com/power-local-llm/omni-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Mac owners looking for on-device search of their own files"
      },
      about: [
        {
          "@type": "Thing",
          name: "Omni"
        },
        {
          "@type": "Thing",
          name: "Local file search"
        },
        {
          "@type": "Thing",
          name: "macOS"
        },
        {
          "@type": "Thing",
          name: "Apple Silicon"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/omni-review"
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
          name: "Omni Review",
          item: "https://www.promptquorum.com/power-local-llm/omni-review"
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
    theme: "Productivity & Knowledge Tools",
    title: "Omni für Mac im Check: Dateien nach Bedeutung suchen",
    seoTitle: "Omni für Mac im Check: Dateien nach Bedeutung suchen",
    intro: "[Omni](https://hanxiao.io/omni/) ist eine kostenlose, quelloffene Mac-App, die Dateien anhand ihres Inhalts findet: Dokumente, Code, Fotos, Aufnahmen und Videos. Diese Rezension stützt sich auf die offizielle Website, die Hilfeseite und das [GitHub-Repository](https://github.com/hanxiao/omni-macos).",
    metaDescription: "Omni ist eine kostenlose Mac-App, die Dokumente, Fotos, Aufnahmen und Videos nach Inhalt findet, mit Modellen auf dem Mac. Einrichtung und Bedarf.",
    twitterDescription: "Omni ist eine kostenlose Mac-App, die Dokumente, Fotos, Aufnahmen und Videos nach Inhalt findet, mit Modellen auf dem Mac. Einrichtung und Bedarf.",
    audience: "Mac-Nutzer, die ihre Dateien nach Bedeutung durchsuchen wollen und vorher Anforderungen, Downloads und Lizenz kennen möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni Rezension",
    targetKeywords: [
      "omni mac suche",
      "omni macos rezension",
      "mac nach bedeutung durchsuchen",
      "omni-macos",
      "lokale dateisuche mac",
      "spotlight alternative lokale ki"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni findet Dokumente, Code, Fotos, Aufnahmen und Videos auf Ihrem Mac anhand ihres Inhalts, mit Modellen, die auf dem Mac laufen.** Die App ist kostenlos, und Agenten durchsuchen denselben Index über die Befehlszeile oder MCP. Der App-Code steht unter Apache 2.0, die Modellgewichte unter CC BY-NC 4.0, also für nicht kommerzielle Nutzung.",
    quickAnswerTop: {
      de: {
        question: "Darf man Omni beruflich nutzen?",
        answer: "Die App ja, laut Hilfeseite erlaubt Apache 2.0 jede Nutzung. Die heruntergeladenen Modelle stehen unter CC BY-NC 4.0 nur für nicht kommerzielle Nutzung; für eine kommerzielle Modelllizenz fragen Sie Jina AI.",
        bullets: [
          "Findet Dateien nach Bedeutung in Dokumenten, Fotos, Audio und Video.",
          "Apple Silicon (M1 oder neuer) mit macOS 14 oder neuer.",
          "Beim ersten Start wird ein Suchmodell mit 0,4 GB oder 1,3 GB geladen.",
          "Laut Projekt ohne Konto und ohne Analyse."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Omni installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Omni?",
        anchor: "what-is-omni"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Omni ein",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Grenzen, die man kennen sollte",
        anchor: "who-should-not-use"
      },
      {
        label: "Für wen es geeignet ist",
        anchor: "who-should-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omni ist eine native macOS-App, die Ordner und die Fotos-Mediathek indexiert und Dateien anhand einer Beschreibung findet, laut Projekt in beliebiger Sprache."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben, was Sie suchen, und Omni zeigt Seite, Zeile, Folie oder Zeitpunkt, an dem es vorkommt."
          }
        ],
        items: [
          "Wartung: Version v0.26.1 erschien am 31. Dezember 2026.",
          "Plattform: nur Macs mit Apple Silicon.",
          "Lizenz: App-Code unter Apache 2.0; Modellgewichte unter CC BY-NC 4.0 für nicht kommerzielle Nutzung.",
          "Agenten: Zugriff auf denselben Index über Kommandozeile, MCP und HTTP.",
          "Preis: kostenlos."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Projektseite, Hilfeseite, README und Releases, gelesen am 1. Januar 2027. PromptQuorum hat Omni weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Omni installieren",
        content: "**Drei Punkte vorab: Modelllizenz, Downloadgröße und was Omni aufzeichnen darf.**",
        items: [
          "Lizenz: Die nicht kommerziellen Modellgewichte zählen, wenn Sie Omni für bezahlte Arbeit nutzen wollen; für die kommerzielle Nutzung der Modelle verweist das Projekt an Jina AI.",
          "Downloads: Das Suchmodell (0,4 GB oder 1,3 GB, dazu 0,8 GB für Ton, sobald ein Ordner Audio oder Video enthält) ist nötig; OCR-Modell (4,5 GB) und Entscheidungsmodell (16,1 GB, braucht 32 GB Arbeitsspeicher) sind optional.",
          "Verlauf: Screenshot- und Zwischenablageverlauf sind Opt-in und werden standardmäßig 30 Tage gehalten; der Suchverlauf samt Agentensuchen bleibt einen Monat, sofern Sie das nicht ändern.",
          "Agenten: Was ein Cloud-Agent über Omni liest, geht laut Projekt an dessen eigenen Dienst.",
          "Alternativen: [DigUp](/de/power-local-llm/digup-review) läuft auch unter Windows und Linux; [QMD](/de/power-local-llm/qmd-review) durchsucht Notizen und Dokumente auf der Kommandozeile."
        ],
        note: "Gelesen am 1. Januar 2027 auf den Seiten des Projekts."
      },
      overview: {
        id: "what-is-omni",
        title: "Was ist Omni?",
        content: [
          "**Omni indexiert Dateien auf Ihrem Mac und sortiert sie nach der Nähe zu Ihrer Eingabe.** Veröffentlicht wird die App auf [GitHub](https://github.com/hanxiao/omni-macos) unter dem Konto von Han Xiao, der ein NeurIPS-2026-Workshop-Paper dazu verlinkt.",
          "Texttreffer nennen die passende Seite, Zeile, Folie oder Tabellenzellen, und beim Öffnen springt die App dorthin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Omni gibt es kostenlos auf der Projektseite oder über Homebrew.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "DMG",
            "So bekommen Sie es": "[Download für Mac](https://hanxiao.io/omni/) oder über die [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            Option: "Homebrew",
            "So bekommen Sie es": "`brew install omni`"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            Option: "Datenschutz",
            "So bekommen Sie es": "Keine eigene Richtlinie gefunden; die Seite listet die Netzwerkzugriffe auf"
          }
        ],
        note: "Laut Projekt ist das Disk-Image signiert und notarisiert, und die App aktualisiert sich selbst."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Omni ein",
        content: [
          "**Die Schritte folgen der README und der [Hilfeseite](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "Installieren Sie mit brew install omni oder ziehen Sie Omni aus dem Disk-Image in den Programme-Ordner.",
          "Öffnen Sie Omni und lassen Sie das Suchmodell laden.",
          "Fügen Sie die Ordner oder Fotoalben hinzu, die indexiert werden sollen.",
          "Für den Befehl omni nach einer DMG-Installation nutzen Sie Settings > Serving > Install.",
          "Für Claude Code: claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        itemHeadings: true,
        content: [
          "**Omni benötigt einen Mac mit Apple Silicon.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Mac",
            "Angaben der Quellen": "Apple Silicon, M1 oder neuer"
          },
          {
            Punkt: "macOS",
            "Angaben der Quellen": "14 oder neuer"
          },
          {
            Punkt: "Suchmodell",
            "Angaben der Quellen": "Nano 0,4 GB oder Small 1,3 GB beim ersten Start; 0,8 GB zusätzlich für Ton"
          },
          {
            Punkt: "Optionale Modelle",
            "Angaben der Quellen": "OCR 4,5 GB; Entscheidungsmodell 16,1 GB ab 32 GB Arbeitsspeicher"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        items: [
          "**Dateitypen.** Text, Code, PDF, Office- und iWork-Dateien, Bilder, Audio und Video sowie die Fotos-Mediathek.",
          "**Suche per Datei.** Ein Bild oder Dokument ins Suchfeld ziehen, um Ähnliches zu finden.",
          "**OCR.** Gescannte Seiten werden auf dem Gerät in Markdown umgewandelt.",
          "**Verknüpfte Macs.** Zwei Macs lassen sich per Code koppeln, sodass eine Suche beide abdeckt."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Beschreiben Sie im Suchfeld, was Sie suchen; Treffer nennen Seite, Zeile, Folie oder Zeitpunkt.",
          "Ziehen Sie ein Bild oder Dokument ins Suchfeld, um ähnliche Dateien zu finden.",
          "Grenzen Sie mit Filtern wie type:image, ext:pdf oder date:month ein.",
          "Im Terminal: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Befehl nach DMG-Installation nicht gefunden.** omni liegt erst im PATH, wenn Sie den Befehl unter Settings > Serving verlinken.",
          "**Die HTTP-API bei neuer Installation ansprechen.** Sie ist aus, bis Sie Serve Omni over HTTP einschalten.",
          "**Passwortmanager mit aufzeichnen.** Wenn Sie den Screenshot-Verlauf aktivieren, schließen Sie Passwortmanager aus.",
          "**Hohe CPU-Last beim Indexieren von Fotos.** Ein offener [Nutzerbericht](https://github.com/hanxiao/omni-macos/issues/35) beschreibt einen stark belasteten macOS-Prozess suggestd."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Projekt laufen Einbettung, OCR, Indexierung und Suche auf dem Mac, der Index liegt unter `~/Library/Application Support/Omni`.** Das Netz wird für Modell-Downloads, die Update-Prüfung, Linked Macs und, nur wenn Sie es aktivieren, das Teilen von Benchmark-Ergebnissen genutzt."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die man kennen sollte",
        items: [
          "**Benchmark-Werte.** Die Geschwindigkeitsangaben der Projektseite stammen vom Hersteller.",
          "**Modelllizenz.** Ob Ihre Nutzung als kommerziell gilt, klären die Lizenzbedingungen oder ein Anwalt.",
          "**Nur Apple Silicon.** Eine Intel-Unterstützung ist nicht genannt."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es geeignet ist",
        items: [
          "**Mac-Nutzer mit vielen gemischten Dateien**, die Fotos, Aufnahmen und Dokumente an einem Ort durchsuchen wollen.",
          "**Agenten-Nutzer**, die eine lokale Suche hinter MCP oder der Kommandozeile brauchen.",
          "**Private, nicht-kommerzielle Nutzung** angesichts der Modelllizenz."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[DigUp](/de/power-local-llm/digup-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Dateisuche per Beschreibung, auch für Windows und Linux"
          },
          {
            App: "[Pixafind](/de/power-local-llm/pixafind-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Proprietäre Such-App mit kostenloser und bezahlter Stufe"
          },
          {
            App: "[QMD](/de/power-local-llm/qmd-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kommandozeilensuche für Markdown und Dokumente mit MCP-Server"
          }
        ],
        note: "Prüfen Sie Preis, Lizenz und Plattformen auf den Seiten der jeweiligen Apps."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ersetzt Omni Spotlight?",
            a: "Das Projekt beschreibt beide als Ergänzung: Spotlight für Namen und exakte Wörter, Omni für die Bedeutung."
          },
          {
            q: "Läuft Omni auf Intel-Macs?",
            a: "Intel-Unterstützung wird nicht genannt; vorausgesetzt wird Apple Silicon."
          },
          {
            q: "Wie entferne ich Omni?",
            a: "App beenden, in den Papierkorb legen und `~/Library/Application Support/Omni` löschen; dort liegen Modelle, Index und Caches."
          },
          {
            q: "Kann ein Assistent den Index nutzen?",
            a: "Ja, über den Befehl `omni`, MCP oder eine lokale HTTP-API, die Sie in den Einstellungen aktivieren."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Omni ist eine aktiv gepflegte, kostenlose Möglichkeit, den Mac nach Bedeutung zu durchsuchen, ohne den Index laut Hersteller an einen Dienst zu senden. Sie passt zu Apple-Silicon-Besitzern, die mindestens 0,4 GB für ein Suchmodell übrig haben. Vor dem Einsatz sollte die nicht-kommerzielle Modelllizenz geklärt sein; für Windows oder Linux lohnen die Alternativen oben."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Offizielle Website: hanxiao.io/omni](https://hanxiao.io/omni/) — gelesen am 1. Januar 2027.",
          "[Dokumentation: Omni Help](https://hanxiao.io/omni/help/) — gelesen am 1. Januar 2027.",
          "[README und Dokumentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — gelesen am 1. Januar 2027.",
          "[Release-Seite: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[DigUp: Rezension](/de/power-local-llm/digup-review)",
          "[Pixafind: Rezension](/de/power-local-llm/pixafind-review)",
          "[QMD: Rezension](/de/power-local-llm/qmd-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Productivity & Knowledge Tools",
    title: "Avis Omni pour Mac : chercher vos fichiers par le sens",
    seoTitle: "Avis Omni pour Mac : chercher vos fichiers par le sens",
    intro: "[Omni](https://hanxiao.io/omni/) est une application Mac gratuite et open source qui retrouve les fichiers d’après leur contenu : documents, code, photos, enregistrements et vidéos. Cet avis repose sur le site officiel, sa page d’aide et le [dépôt GitHub](https://github.com/hanxiao/omni-macos).",
    metaDescription: "Omni est une app Mac gratuite qui retrouve documents, photos, enregistrements et vidéos par leur contenu, avec des modèles exécutés sur le Mac.",
    twitterDescription: "Omni est une app Mac gratuite qui retrouve documents, photos, enregistrements et vidéos par leur contenu, avec des modèles exécutés sur le Mac.",
    audience: "Les utilisateurs de Mac qui veulent chercher leurs fichiers par le sens et connaître d’abord les prérequis, les téléchargements et la licence.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni présentation",
    targetKeywords: [
      "omni recherche mac",
      "omni macos avis",
      "rechercher sur mac par le sens",
      "omni-macos",
      "recherche de fichiers locale mac",
      "alternative spotlight ia locale"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni retrouve documents, code, photos, enregistrements et vidéos sur votre Mac d’après leur contenu, avec des modèles exécutés sur le Mac.** L’application est gratuite et les agents peuvent interroger le même index en ligne de commande ou via MCP. Le code est sous Apache 2.0 ; les poids des modèles sont sous CC BY-NC 4.0, pour un usage non commercial.",
    quickAnswerTop: {
      fr: {
        question: "Peut-on utiliser Omni au travail ?",
        answer: "L’application oui : selon la page d’aide, Apache 2.0 autorise tout usage. Les modèles téléchargés sont sous CC BY-NC 4.0, usage non commercial seulement ; demandez à Jina AI une licence commerciale des modèles.",
        bullets: [
          "Retrouve les fichiers par le sens dans documents, photos, audio et vidéo.",
          "Apple silicon (M1 ou plus) avec macOS 14 ou plus.",
          "Au premier lancement, téléchargement d’un modèle de recherche de 0,4 Go ou 1,3 Go.",
          "Sans compte ni statistiques, selon le projet."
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
        label: "Avant d’installer Omni",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Omni ?",
        anchor: "what-is-omni"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Omni",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
      },
      {
        label: "À qui il convient",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omni est une application macOS native qui indexe vos dossiers et votre photothèque et retrouve un fichier à partir d’une description, dans toute langue selon le projet."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez ce que vous cherchez, et Omni indique la page, la ligne, la diapositive ou l’instant concerné."
          }
        ],
        items: [
          "Suivi : la version v0.26.1 est parue le 31 décembre 2026.",
          "Plateforme : Mac Apple Silicon uniquement.",
          "Licence : code sous Apache 2.0 ; poids des modèles sous CC BY-NC 4.0, pour un usage non commercial.",
          "Agents : accès au même index en ligne de commande, MCP et HTTP.",
          "Prix : gratuit."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site du projet, la page d’aide, le README et les versions publiées, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Omni."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Omni",
        content: "**Trois points à vérifier : la licence des modèles, la taille des téléchargements et ce qu’Omni peut enregistrer.**",
        items: [
          "Licence : les poids non commerciaux comptent si vous comptez utiliser Omni pour un travail rémunéré ; pour un usage commercial des modèles, le projet renvoie vers Jina AI.",
          "Téléchargements : le modèle de recherche (0,4 Go ou 1,3 Go, plus 0,8 Go pour le son dès qu’un dossier contient de l’audio ou de la vidéo) est requis ; le modèle OCR (4,5 Go) et le modèle de décision (16,1 Go, 32 Go de mémoire) sont facultatifs.",
          "Historique : les historiques de captures d’écran et de presse-papiers sont à activer et conservés 30 jours par défaut ; l’historique des recherches, agents compris, est gardé un mois sauf réglage contraire.",
          "Agents : selon le projet, ce qu’un agent cloud lit via Omni part vers son propre service.",
          "Alternatives : [DigUp](/fr/power-local-llm/digup-review) existe aussi sous Windows et Linux ; [QMD](/fr/power-local-llm/qmd-review) vise les notes et documents en ligne de commande."
        ],
        note: "Lu le 1er janvier 2027 sur les pages du projet."
      },
      overview: {
        id: "what-is-omni",
        title: "Qu’est-ce que Omni ?",
        content: [
          "**Omni indexe les fichiers de votre Mac et les classe selon leur proximité avec votre requête.** L’application est publiée sur [GitHub](https://github.com/hanxiao/omni-macos) sous le compte de Han Xiao, qui renvoie vers un article d’atelier NeurIPS 2026.",
          "Les résultats textuels indiquent la page, la ligne, la diapositive ou les cellules concernées, et l’ouverture y conduit directement."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Omni se télécharge gratuitement sur le site du projet ou via Homebrew.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "DMG",
            "Comment l’obtenir": "[Télécharger pour Mac](https://hanxiao.io/omni/) ou depuis les [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            Option: "Homebrew",
            "Comment l’obtenir": "`brew install omni`"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "Aucune page de politique distincte trouvée ; le site détaille les accès réseau"
          }
        ],
        note: "Selon le projet, l’image disque est signée et notariée et l’application se met à jour seule."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Omni",
        content: [
          "**Les étapes suivent le README et la [page d’aide](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "Installez avec brew install omni, ou glissez Omni de l’image disque vers Applications.",
          "Ouvrez Omni et laissez-le télécharger le modèle de recherche.",
          "Ajoutez les dossiers ou albums Photos à indexer.",
          "Pour la commande omni après une installation par image disque, utilisez Settings > Serving > Install.",
          "Pour Claude Code : claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Omni exige un Mac Apple Silicon.**"
        ],
        columns: [
          "Élément",
          "Ce qu’indiquent les sources"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Ce qu’indiquent les sources": "Apple Silicon, M1 ou plus récent"
          },
          {
            "Élément": "macOS",
            "Ce qu’indiquent les sources": "14 ou plus récent"
          },
          {
            "Élément": "Modèle de recherche",
            "Ce qu’indiquent les sources": "Nano 0,4 Go ou Small 1,3 Go au premier lancement ; 0,8 Go de plus pour le son"
          },
          {
            "Élément": "Modèles facultatifs",
            "Ce qu’indiquent les sources": "OCR 4,5 Go ; décision 16,1 Go avec au moins 32 Go de mémoire"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Types de fichiers.** Texte, code, PDF, fichiers Office et iWork, images, audio, vidéo et photothèque Apple.",
          "**Recherche par fichier.** Déposez une image ou un document dans le champ pour trouver des contenus proches.",
          "**OCR.** Les pages numérisées peuvent devenir du Markdown sur l’appareil.",
          "**Macs liés.** Deux Mac s’appairent avec un code et une seule recherche couvre les deux."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Décrivez ce que vous cherchez ; les résultats indiquent page, ligne, diapositive ou instant.",
          "Déposez une image ou un document dans le champ pour trouver des fichiers similaires.",
          "Affinez avec des filtres comme type:image, ext:pdf ou date:month.",
          "Au terminal : omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Commande introuvable après installation par DMG.** omni n’est pas dans le PATH tant que vous ne l’avez pas liée dans Settings > Serving.",
          "**Appeler l’API HTTP sur une installation neuve.** Elle est coupée tant que Serve Omni over HTTP n’est pas activé.",
          "**Enregistrer un gestionnaire de mots de passe.** Avec l’historique de captures, ajoutez-le aux applications exclues.",
          "**Processeur très sollicité pendant l’indexation des photos.** Un [signalement d’utilisateur](https://github.com/hanxiao/omni-macos/issues/35) encore ouvert vise le processus macOS suggestd."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le projet, l’indexation, l’OCR et la recherche s’exécutent sur le Mac et l’index est stocké dans `~/Library/Application Support/Omni`.** Le réseau sert au téléchargement des modèles, à la vérification des mises à jour, aux Linked Macs et, seulement si vous l’activez, au partage de résultats de benchmark."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Chiffres de performance.** Les vitesses publiées sur le site du projet sont celles de l’éditeur.",
          "**Licence des modèles.** Savoir si votre usage est commercial relève des termes de licence ou d’un juriste.",
          "**Apple silicon uniquement.** Aucune prise en charge d’Intel n’est indiquée."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Utilisateurs de Mac aux fichiers variés** qui veulent tout chercher au même endroit.",
          "**Utilisateurs d’agents** qui veulent une recherche locale derrière MCP ou la ligne de commande.",
          "**Usage privé et non commercial**, compte tenu de la licence."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[DigUp](/fr/power-local-llm/digup-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Recherche de fichiers par description, aussi sous Windows et Linux"
          },
          {
            Application: "[Pixafind](/fr/power-local-llm/pixafind-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Application propriétaire avec offre gratuite et payante"
          },
          {
            Application: "[QMD](/fr/power-local-llm/qmd-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Recherche en ligne de commande pour Markdown et documents, avec serveur MCP"
          }
        ],
        note: "Vérifiez prix, licence et plateformes sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Omni remplace-t-il Spotlight ?",
            a: "Le projet les présente comme complémentaires : Spotlight pour les noms et les mots exacts, Omni pour le sens."
          },
          {
            q: "Omni fonctionne-t-il sur les Mac Intel ?",
            a: "Aucune prise en charge Intel n’est indiquée ; Apple Silicon est requis."
          },
          {
            q: "Comment supprimer Omni ?",
            a: "Quittez-le, placez l’application à la corbeille et supprimez `~/Library/Application Support/Omni`, qui contient modèles, index et caches."
          },
          {
            q: "Un assistant peut-il utiliser l’index ?",
            a: "Oui, par la commande `omni`, MCP ou une API HTTP locale activée dans les réglages."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Omni est une solution gratuite et activement publiée pour chercher sur un Mac par le sens, sans envoyer l’index à un service d’après son auteur. Elle convient aux Mac Apple Silicon disposant d’au moins 0,4 Go pour un modèle de recherche. Le point à trancher avant de s’y fier est la licence non commerciale des modèles ; sous Windows ou Linux, voyez les alternatives ci-dessus."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site officiel: hanxiao.io/omni](https://hanxiao.io/omni/) — consulté le 1er janvier 2027.",
          "[Documentation: Omni Help](https://hanxiao.io/omni/help/) — consulté le 1er janvier 2027.",
          "[README et documentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consulté le 1er janvier 2027.",
          "[Page des versions: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — consulté le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[DigUp: présentation](/fr/power-local-llm/digup-review)",
          "[Pixafind: présentation](/fr/power-local-llm/pixafind-review)",
          "[QMD: présentation](/fr/power-local-llm/qmd-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Omni para Mac: buscar archivos por significado",
    seoTitle: "Reseña de Omni para Mac: buscar archivos por significado",
    intro: "[Omni](https://hanxiao.io/omni/) es una app gratuita y de código abierto para Mac que encuentra archivos por su contenido: documentos, código, fotos, grabaciones y vídeos. Esta reseña se basa en la web oficial, su página de ayuda y el [repositorio de GitHub](https://github.com/hanxiao/omni-macos).",
    metaDescription: "Omni es una app gratuita para Mac que encuentra documentos, fotos, grabaciones y vídeos por su contenido, con modelos que se ejecutan en tu Mac.",
    twitterDescription: "Omni es una app gratuita para Mac que encuentra documentos, fotos, grabaciones y vídeos por su contenido, con modelos que se ejecutan en tu Mac.",
    audience: "Usuarios de Mac que quieren buscar sus archivos por significado y conocer antes los requisitos, las descargas y la licencia.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni análisis",
    targetKeywords: [
      "omni buscador mac",
      "omni macos análisis",
      "buscar en mac por significado",
      "omni-macos",
      "búsqueda local de archivos mac",
      "alternativa a spotlight ia local"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni encuentra documentos, código, fotos, grabaciones y vídeos en tu Mac por su contenido, con modelos que se ejecutan en el propio Mac.** La app es gratuita y los agentes pueden buscar en el mismo índice por línea de comandos o MCP. El código es Apache 2.0; los pesos de los modelos son CC BY-NC 4.0, para uso no comercial.",
    quickAnswerTop: {
      es: {
        question: "¿Puedes usar Omni en el trabajo?",
        answer: "La app sí: según la ayuda, Apache 2.0 permite cualquier uso. Los modelos descargados son CC BY-NC 4.0, solo para uso no comercial; pide a Jina AI una licencia comercial de los modelos.",
        bullets: [
          "Encuentra archivos por significado en documentos, fotos, audio y vídeo.",
          "Apple silicon (M1 o posterior) con macOS 14 o posterior.",
          "En el primer arranque descarga un modelo de búsqueda de 0,4 GB o 1,3 GB.",
          "Sin cuenta ni analítica, según el proyecto."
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
        label: "Antes de instalar Omni",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Omni?",
        anchor: "what-is-omni"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Omni",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Límites que conviene conocer",
        anchor: "who-should-not-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omni es una aplicación nativa de macOS que indexa tus carpetas y tu fototeca y encuentra archivos a partir de una descripción, en cualquier idioma según el proyecto."
          },
          {
            type: "plain-terms",
            text: "Describes lo que buscas y Omni señala la página, la línea, la diapositiva o el momento donde aparece."
          }
        ],
        items: [
          "Mantenimiento: la versión v0.26.1 salió el 31 de diciembre de 2026.",
          "Plataforma: solo Mac con Apple Silicon.",
          "Licencia: código Apache 2.0; pesos de los modelos CC BY-NC 4.0, para uso no comercial.",
          "Agentes: acceso al mismo índice por línea de comandos, MCP y HTTP.",
          "Precio: gratis."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web del proyecto, la ayuda, el README y las versiones publicadas, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Omni."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Omni",
        content: "**Tres cosas que revisar: la licencia de los modelos, el tamaño de las descargas y lo que permites que Omni registre.**",
        items: [
          "Licencia: los pesos no comerciales importan si vas a usar Omni en un trabajo remunerado; para el uso comercial de los modelos, el proyecto remite a Jina AI.",
          "Descargas: el modelo de búsqueda (0,4 GB o 1,3 GB, más 0,8 GB para sonido cuando una carpeta tenga audio o vídeo) es obligatorio; el modelo OCR (4,5 GB) y el de decisión (16,1 GB, requiere 32 GB de memoria) son opcionales.",
          "Historial: el historial de capturas y del portapapeles es opcional y se guarda 30 días por defecto; el historial de búsquedas, incluidas las de agentes, se conserva un mes salvo que lo cambies.",
          "Agentes: según el proyecto, lo que un agente en la nube lee a través de Omni va a su propio servicio.",
          "Alternativas: [DigUp](/es/power-local-llm/digup-review) también funciona en Windows y Linux; [QMD](/es/power-local-llm/qmd-review) sirve para notas y documentos en la terminal."
        ],
        note: "Leído el 1 de enero de 2027 en las páginas del proyecto."
      },
      overview: {
        id: "what-is-omni",
        title: "¿Qué es Omni?",
        content: [
          "**Omni indexa los archivos de tu Mac y los ordena según su cercanía a lo que escribes.** Se publica en [GitHub](https://github.com/hanxiao/omni-macos) en la cuenta de Han Xiao, que enlaza un artículo de un taller de NeurIPS 2026.",
          "Los resultados de texto indican la página, línea, diapositiva o celdas que coinciden, y al abrirlos te llevan allí."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Omni se descarga gratis desde el sitio del proyecto o con Homebrew.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "DMG",
            "Cómo obtenerlo": "[Descargar para Mac](https://hanxiao.io/omni/) o desde [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            "Opción": "Homebrew",
            "Cómo obtenerlo": "`brew install omni`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "No hallamos una política aparte; el sitio enumera los usos de la red"
          }
        ],
        note: "Según el proyecto, la imagen de disco está firmada y notarizada y la aplicación se actualiza sola."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Omni",
        content: [
          "**Los pasos siguen el README y la [página de ayuda](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "Instala con brew install omni o arrastra Omni desde la imagen de disco a Aplicaciones.",
          "Abre Omni y deja que descargue el modelo de búsqueda.",
          "Añade las carpetas o álbumes de Fotos que quieras indexar.",
          "Para el comando omni tras instalar desde DMG, usa Settings > Serving > Install.",
          "Para Claude Code: claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**Omni necesita un Mac con Apple Silicon.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Mac",
            "Lo que dicen las fuentes": "Apple Silicon, M1 o posterior"
          },
          {
            Elemento: "macOS",
            "Lo que dicen las fuentes": "14 o posterior"
          },
          {
            Elemento: "Modelo de búsqueda",
            "Lo que dicen las fuentes": "Nano 0,4 GB o Small 1,3 GB en el primer arranque; 0,8 GB más para sonido"
          },
          {
            Elemento: "Modelos opcionales",
            "Lo que dicen las fuentes": "OCR 4.5 GB; decisión 16.1 GB con 32 GB de memoria o más"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Tipos de archivo.** Texto, código, PDF, archivos de Office e iWork, imágenes, audio, vídeo y la fototeca de Apple.",
          "**Buscar con un archivo.** Arrastra una imagen o un documento al campo para hallar material parecido.",
          "**OCR.** Las páginas escaneadas pueden convertirse en Markdown en el equipo.",
          "**Macs enlazados.** Dos Mac se emparejan con un código y una búsqueda cubre ambos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Describe lo que buscas; los resultados indican página, línea, diapositiva o momento.",
          "Suelta una imagen o un documento en el campo para hallar archivos similares.",
          "Acota con filtros como type:image, ext:pdf o date:month.",
          "En el terminal: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Comando no encontrado tras instalar desde DMG.** omni no está en el PATH hasta que lo enlaces en Settings > Serving.",
          "**Llamar a la API HTTP en una instalación nueva.** Está apagada hasta que actives Serve Omni over HTTP.",
          "**Grabar el gestor de contraseñas.** Si activas el historial de capturas, añádelo a las apps excluidas.",
          "**CPU alta al indexar fotos.** Un [informe de usuario](https://github.com/hanxiao/omni-macos/issues/35) abierto describe el proceso suggestd de macOS muy activo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el proyecto, los embeddings, el OCR, la indexación y la búsqueda se ejecutan en el Mac, y el índice se guarda en `~/Library/Application Support/Omni`.** La red se usa para descargar modelos, comprobar actualizaciones, Linked Macs y, solo si lo activas, compartir resultados de benchmark."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Cifras de rendimiento.** Las velocidades de la web del proyecto son del propio autor.",
          "**Licencia de los modelos.** Si tu uso es comercial lo determinan los términos de la licencia o un abogado.",
          "**Solo Apple silicon.** No se indica compatibilidad con Intel."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Mac con muchos archivos variados** que quieren buscar fotos, grabaciones y documentos en un solo lugar.",
          "**Usuarios de agentes** que quieren una búsqueda local detrás de MCP o la terminal.",
          "**Uso privado y no comercial**, dada la licencia."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[DigUp](/es/power-local-llm/digup-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Búsqueda de archivos por descripción, también en Windows y Linux"
          },
          {
            "Aplicación": "[Pixafind](/es/power-local-llm/pixafind-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Aplicación propietaria con nivel gratuito y de pago"
          },
          {
            "Aplicación": "[QMD](/es/power-local-llm/qmd-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Búsqueda en terminal para Markdown y documentos con servidor MCP"
          }
        ],
        note: "Consulta precio, licencia y plataformas en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Omni sustituye a Spotlight?",
            a: "El proyecto los presenta como complementarios: Spotlight para nombres y palabras exactas, Omni para el significado."
          },
          {
            q: "¿Funciona en Mac con Intel?",
            a: "No se indica soporte para Intel; se requiere Apple Silicon."
          },
          {
            q: "¿Cómo desinstalo Omni?",
            a: "Ciérralo, mueve la aplicación a la papelera y borra `~/Library/Application Support/Omni`, donde están modelos, índice y cachés."
          },
          {
            q: "¿Puede un asistente usar el índice?",
            a: "Sí, con el comando `omni`, MCP o una API HTTP local que activas en Ajustes."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Omni es una opción gratuita y con versiones recientes para buscar en un Mac por significado sin enviar el índice a un servicio, según su autor. Encaja con quienes tienen Apple Silicon y al menos 0,4 GB libres para un modelo de búsqueda. Antes de depender de él, resuelve la licencia no comercial de los modelos; para Windows o Linux, mira las alternativas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web oficial: hanxiao.io/omni](https://hanxiao.io/omni/) — consultado el 1 de enero de 2027.",
          "[Documentación: Omni Help](https://hanxiao.io/omni/help/) — consultado el 1 de enero de 2027.",
          "[README y documentación: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consultado el 1 de enero de 2027.",
          "[Página de versiones: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[DigUp: análisis](/es/power-local-llm/digup-review)",
          "[Pixafind: análisis](/es/power-local-llm/pixafind-review)",
          "[QMD: análisis](/es/power-local-llm/qmd-review)",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Omni para Mac: buscar arquivos por significado",
    seoTitle: "Análise do Omni para Mac: buscar arquivos por significado",
    intro: "O [Omni](https://hanxiao.io/omni/) é um app gratuito e de código aberto para Mac que encontra arquivos pelo conteúdo: documentos, código, fotos, gravações e vídeos. Esta análise se baseia no site oficial, na página de ajuda e no [repositório do GitHub](https://github.com/hanxiao/omni-macos).",
    metaDescription: "O Omni é um app grátis para Mac que acha documentos, fotos, gravações e vídeos pelo conteúdo, com modelos que rodam no próprio Mac. Veja os requisitos.",
    twitterDescription: "O Omni é um app grátis para Mac que acha documentos, fotos, gravações e vídeos pelo conteúdo, com modelos que rodam no próprio Mac. Veja os requisitos.",
    audience: "Usuários de Mac que querem buscar arquivos pelo significado e saber antes os requisitos, os downloads e a licença.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni análise",
    targetKeywords: [
      "omni busca mac",
      "omni macos análise",
      "buscar no mac por significado",
      "omni-macos",
      "busca local de arquivos mac",
      "alternativa ao spotlight ia local"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**O Omni encontra documentos, código, fotos, gravações e vídeos no seu Mac pelo conteúdo, com modelos que rodam no próprio Mac.** O app é gratuito, e agentes podem buscar no mesmo índice pela linha de comando ou MCP. O código é Apache 2.0; os pesos dos modelos são CC BY-NC 4.0, para uso não comercial.",
    quickAnswerTop: {
      pt: {
        question: "Dá para usar o Omni no trabalho?",
        answer: "O app sim: segundo a ajuda, a Apache 2.0 permite qualquer uso. Os modelos baixados são CC BY-NC 4.0, apenas para uso não comercial; peça à Jina AI uma licença comercial dos modelos.",
        bullets: [
          "Acha arquivos pelo significado em documentos, fotos, áudio e vídeo.",
          "Apple silicon (M1 ou mais novo) com macOS 14 ou mais novo.",
          "Na primeira abertura, baixa um modelo de busca de 0,4 GB ou 1,3 GB.",
          "Sem conta nem análise de uso, segundo o projeto."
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
        label: "Antes de instalar o Omni",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Omni?",
        anchor: "what-is-omni"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Omni",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Limites para conhecer",
        anchor: "who-should-not-use"
      },
      {
        label: "Para quem serve",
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
        label: "Leia também",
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
            text: "O Omni é um aplicativo nativo do macOS que indexa pastas e a fototeca e encontra arquivos a partir de uma descrição, em qualquer idioma segundo o projeto."
          },
          {
            type: "plain-terms",
            text: "Você descreve o que procura e o Omni aponta a página, a linha, o slide ou o momento em que aparece."
          }
        ],
        items: [
          "Manutenção: a versão v0.26.1 saiu em 31 de dezembro de 2026.",
          "Plataforma: apenas Macs com Apple Silicon.",
          "Licença: código Apache 2.0; pesos dos modelos CC BY-NC 4.0, para uso não comercial.",
          "Agentes: acesso ao mesmo índice por linha de comando, MCP e HTTP.",
          "Preço: gratuito."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site do projeto, na ajuda, no README e nas versões publicadas, lidos em 1 de janeiro de 2027. O PromptQuorum não instalou nem testou o Omni."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Omni",
        content: "**Três pontos para conferir: a licença dos modelos, o tamanho dos downloads e o que você deixa o Omni registrar.**",
        items: [
          "Licença: os pesos não comerciais importam se você pretende usar o Omni em trabalho pago; para uso comercial dos modelos, o projeto indica a Jina AI.",
          "Downloads: o modelo de busca (0,4 GB ou 1,3 GB, mais 0,8 GB para som quando uma pasta tiver áudio ou vídeo) é obrigatório; o modelo de OCR (4,5 GB) e o de decisão (16,1 GB, exige 32 GB de memória) são opcionais.",
          "Histórico: o histórico de capturas de tela e da área de transferência é opcional e fica 30 dias por padrão; o histórico de buscas, incluindo as de agentes, é mantido por um mês, a menos que você altere.",
          "Agentes: segundo o projeto, o que um agente na nuvem lê pelo Omni vai para o serviço dele.",
          "Alternativas: o [DigUp](/pt/power-local-llm/digup-review) também roda em Windows e Linux; o [QMD](/pt/power-local-llm/qmd-review) atende notas e documentos no terminal."
        ],
        note: "Lido em 1 de janeiro de 2027 nas páginas do projeto."
      },
      overview: {
        id: "what-is-omni",
        title: "O que é o Omni?",
        content: [
          "**O Omni indexa os arquivos do Mac e os ordena pela proximidade com o que você digitou.** Ele é publicado no [GitHub](https://github.com/hanxiao/omni-macos) na conta de Han Xiao, que indica um artigo de workshop do NeurIPS 2026.",
          "Resultados de texto mostram a página, linha, slide ou células correspondentes, e abrir o resultado leva até lá."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Omni é baixado de graça no site do projeto ou pelo Homebrew.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "DMG",
            "Como obter": "[Baixar para Mac](https://hanxiao.io/omni/) ou pelas [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew install omni`"
          },
          {
            "Opção": "Site",
            "Como obter": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Não achamos uma política separada; o site lista os usos da rede"
          }
        ],
        note: "Segundo o projeto, a imagem de disco é assinada e autenticada pela Apple, e o app se atualiza sozinho."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Omni",
        content: [
          "**Os passos seguem o README e a [página de ajuda](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "Instale com brew install omni ou arraste o Omni da imagem de disco para Aplicativos.",
          "Abra o Omni e deixe baixar o modelo de busca.",
          "Adicione as pastas ou álbuns do Fotos que deseja indexar.",
          "Para o comando omni após instalar pelo DMG, use Settings > Serving > Install.",
          "Para o Claude Code: claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**O Omni exige um Mac com Apple Silicon.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon, M1 ou mais novo"
          },
          {
            Item: "macOS",
            "O que dizem as fontes": "14 ou mais novo"
          },
          {
            Item: "Modelo de busca",
            "O que dizem as fontes": "Nano 0,4 GB ou Small 1,3 GB na primeira abertura; mais 0,8 GB para som"
          },
          {
            Item: "Modelos opcionais",
            "O que dizem as fontes": "OCR 4.5 GB; decisão 16.1 GB com 32 GB de memória ou mais"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Tipos de arquivo.** Texto, código, PDF, arquivos do Office e iWork, imagens, áudio, vídeo e a fototeca da Apple.",
          "**Busca por arquivo.** Solte uma imagem ou documento no campo para achar material parecido.",
          "**OCR.** Páginas digitalizadas podem virar Markdown no próprio aparelho.",
          "**Macs vinculados.** Dois Macs são pareados com um código e uma busca cobre os dois."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Descreva o que procura; os resultados indicam página, linha, slide ou momento.",
          "Solte uma imagem ou documento no campo para achar arquivos parecidos.",
          "Refine com filtros como type:image, ext:pdf ou date:month.",
          "No terminal: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Comando não encontrado após instalar pelo DMG.** omni não está no PATH até você ligar o comando em Settings > Serving.",
          "**Chamar a API HTTP em instalação nova.** Ela fica desligada até ativar Serve Omni over HTTP.",
          "**Gravar o gerenciador de senhas.** Se ativar o histórico de capturas, coloque-o nos apps excluídos.",
          "**CPU alta ao indexar fotos.** Um [relato de usuário](https://github.com/hanxiao/omni-macos/issues/35) em aberto descreve o processo suggestd do macOS muito ativo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o projeto, embeddings, OCR, indexação e busca rodam no Mac, e o índice fica em `~/Library/Application Support/Omni`.** A rede é usada para baixar modelos, checar atualizações, Linked Macs e, só se você ativar, compartilhar resultados de benchmark."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Números de desempenho.** As velocidades do site do projeto são do próprio autor.",
          "**Licença dos modelos.** Se o seu uso é comercial, quem responde são os termos da licença ou um advogado.",
          "**Só Apple silicon.** Não há suporte a Intel listado."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Quem usa Mac com muitos arquivos variados** e quer buscar fotos, gravações e documentos num só lugar.",
          "**Usuários de agentes** que querem uma busca local atrás de MCP ou do terminal.",
          "**Uso pessoal e não comercial**, dada a licença."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[DigUp](/pt/power-local-llm/digup-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Busca de arquivos por descrição, também em Windows e Linux"
          },
          {
            Aplicativo: "[Pixafind](/pt/power-local-llm/pixafind-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Aplicativo proprietário com plano grátis e pago"
          },
          {
            Aplicativo: "[QMD](/pt/power-local-llm/qmd-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Busca no terminal para Markdown e documentos com servidor MCP"
          }
        ],
        note: "Confira preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Omni substitui o Spotlight?",
            a: "O projeto os descreve como complementares: Spotlight para nomes e palavras exatas, Omni para o significado."
          },
          {
            q: "Roda em Mac com Intel?",
            a: "Não há suporte a Intel indicado; é preciso Apple Silicon."
          },
          {
            q: "Como remover o Omni?",
            a: "Feche, mova o app para o Lixo e apague `~/Library/Application Support/Omni`, onde ficam modelos, índice e caches."
          },
          {
            q: "Um assistente pode usar o índice?",
            a: "Sim, pelo comando `omni`, por MCP ou por uma API HTTP local ativada nos Ajustes."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Omni é uma opção gratuita e com lançamentos recentes para buscar no Mac pelo significado sem enviar o índice a um serviço, segundo o autor. Serve a quem tem Apple Silicon e pelo menos 0,4 GB livres para um modelo de busca. Antes de depender dele, resolva a licença não comercial dos modelos; em Windows ou Linux, veja as alternativas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site oficial: hanxiao.io/omni](https://hanxiao.io/omni/) — consultado em 1 de janeiro de 2027.",
          "[Documentação: Omni Help](https://hanxiao.io/omni/help/) — consultado em 1 de janeiro de 2027.",
          "[README e documentação: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consultado em 1 de janeiro de 2027.",
          "[Página de versões: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — consultado em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[DigUp: análise](/pt/power-local-llm/digup-review)",
          "[Pixafind: análise](/pt/power-local-llm/pixafind-review)",
          "[QMD: análise](/pt/power-local-llm/qmd-review)",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Omni for Macレビュー：意味で探すファイル検索",
    seoTitle: "Omni for Macレビュー：意味で探すファイル検索",
    intro: "[Omni](https://hanxiao.io/omni/)は、中身からファイルを探す無料のオープンソースMacアプリです。文書、コード、写真、録音、動画が対象です。本レビューは公式サイト、ヘルプ、[GitHubリポジトリ](https://github.com/hanxiao/omni-macos)に基づきます。",
    metaDescription: "Omniは、文書・写真・録音・動画を内容で探せる無料のMacアプリです。モデルはMac上で動作し、エージェントからも同じ索引を検索できます。必要な環境と設定を紹介します。",
    twitterDescription: "Omniは、文書・写真・録音・動画を内容で探せる無料のMacアプリです。モデルはMac上で動作し、エージェントからも同じ索引を検索できます。必要な環境と設定を紹介します。",
    audience: "自分のファイルを意味で検索したいMacユーザーで、要件、ダウンロード、ライセンスを先に知りたい人。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni レビュー",
    targetKeywords: [
      "omni mac 検索",
      "omni macos レビュー",
      "mac 意味検索",
      "omni-macos",
      "ローカル ファイル検索 mac",
      "spotlight 代替 ローカルai"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omniは、Mac内の文書、コード、写真、録音、動画を中身から探します。モデルはMac上で動きます。** 無料で、エージェントはコマンドラインやMCPから同じ索引を検索できます。アプリのコードはApache 2.0、モデルの重みは非商用向けのCC BY-NC 4.0です。",
    quickAnswerTop: {
      ja: {
        question: "仕事でOmniを使えますか？",
        answer: "アプリは可能です。ヘルプによるとApache 2.0はどんな利用も認めます。ダウンロードするモデルは非商用限定のCC BY-NC 4.0なので、商用モデルのライセンスはJina AIに相談します。",
        bullets: [
          "文書・写真・音声・動画を意味で探せます。",
          "Apple silicon（M1以降）とmacOS 14以降が必要です。",
          "初回起動時に0.4 GBか1.3 GBの検索モデルを取得します。",
          "プロジェクトによるとアカウントも解析もありません。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "かんたんな回答",
        anchor: "quick-answer"
      },
      {
        label: "Omniを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Omniとは",
        anchor: "what-is-omni"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Omniのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omniは、フォルダと写真ライブラリを索引化し、説明文からファイルを探せるmacOSネイティブアプリです。開発元によると言語は問いません。"
          },
          {
            type: "plain-terms",
            text: "探したい内容を説明すると、該当するページ、行、スライド、時点を示します。"
          }
        ],
        items: [
          "保守状況：バージョンv0.26.1は2026年12月31日に公開されました。",
          "対応：Apple SiliconのMacのみ。",
          "ライセンス：アプリのコードはApache 2.0、モデルの重みは非商用向けのCC BY-NC 4.0です。",
          "エージェント：コマンドライン、MCP、HTTPで同じ索引を使えます。",
          "価格：無料。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認した公式サイト、ヘルプ、README、リリースに基づきます。PromptQuorumはOmniを導入もテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Omniを入れる前に",
        content: "**事前に確認したいのは、モデルのライセンス、ダウンロード容量、記録を許可する範囲の3点です。**",
        items: [
          "ライセンス：有償の仕事で使う場合は、非商用のモデル重みに注意が必要です。モデルの商用利用について、プロジェクトはJina AIを案内しています。",
          "ダウンロード：検索モデル（0.4 GBまたは1.3 GB。音声や動画を含むフォルダーがあると追加で0.8 GB）は必須です。OCRモデル（4.5 GB）と判定モデル（16.1 GB、メモリ32 GBが必要）は任意です。",
          "履歴：画面の記録とクリップボード履歴は有効にした場合のみで、標準では30日保存されます。エージェントの検索を含む検索履歴は、変更しない限り1か月残ります。",
          "エージェント：クラウドのエージェントがOmni経由で読んだ内容は、そのサービスに送られるとされています。",
          "代替：[DigUp](/ja/power-local-llm/digup-review)はWindowsとLinuxにも対応し、[QMD](/ja/power-local-llm/qmd-review)はコマンドラインでメモや文書を検索します。"
        ],
        note: "2027年1月1日にプロジェクトのページで確認しました。"
      },
      overview: {
        id: "what-is-omni",
        title: "Omniとは",
        content: [
          "**OmniはMac内のファイルを索引化し、入力内容に近い順に並べます。** [GitHub](https://github.com/hanxiao/omni-macos)ではHan Xiao氏のアカウントで公開され、NeurIPS 2026ワークショップの論文が案内されています。",
          "テキストの検索結果にはページ、行、スライド、セル範囲が示され、開くとその場所に移動します。日本語の説明でも検索できると案内されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Omniはプロジェクトのサイトか Homebrew から無料で入手できます。**"
        ],
        columns: [
          "項目",
          "入手先・方法"
        ],
        rows: [
          {
            "項目": "DMG",
            "入手先・方法": "[Mac版をダウンロード](https://hanxiao.io/omni/)または[Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            "項目": "Homebrew",
            "入手先・方法": "`brew install omni`"
          },
          {
            "項目": "公式サイト",
            "入手先・方法": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "項目": "プライバシー",
            "入手先・方法": "独立したポリシーは見当たらず、サイトに通信内容の一覧があります"
          }
        ],
        note: "プロジェクトによると、ディスクイメージは署名・公証済みで、アプリは自動更新します。"
      },
      setup: {
        id: "setup",
        title: "Omniのセットアップ手順",
        content: [
          "**手順はREADMEと[ヘルプ](https://hanxiao.io/omni/help/)に沿っています。**"
        ],
        numberedItems: [
          "brew install omniを実行するか、ディスクイメージからアプリケーションフォルダーへドラッグします。",
          "Omniを起動して検索モデルを取得させます。",
          "索引を作るフォルダーや写真アルバムを追加します。",
          "DMGで入れた場合、omniコマンドはSettings > Serving > Installで有効にします。",
          "Claude Codeでは claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp を実行します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        itemHeadings: true,
        content: [
          "**OmniにはApple SiliconのMacが必要です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Mac",
            "情報源の記載": "Apple Silicon（M1以降）"
          },
          {
            "項目": "macOS",
            "情報源の記載": "14以降"
          },
          {
            "項目": "検索モデル",
            "情報源の記載": "初回起動時にNano 0.4 GBかSmall 1.3 GB。音声用に追加で0.8 GB"
          },
          {
            "項目": "任意のモデル",
            "情報源の記載": "OCR 4.5 GB、判定16.1 GB（メモリ32 GB以上）"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**対応ファイル。** テキスト、コード、PDF、OfficeとiWork、画像、音声、動画、写真ライブラリ。",
          "**ファイルで検索。** 画像や文書を検索欄にドロップすると似たものを探せます。",
          "**OCR。** スキャンしたページを端末内でMarkdownに変換できます。",
          "**Mac連携。** 2台のMacをコードでペアリングし、1回の検索で両方を対象にできます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "検索欄に探したい内容を書くと、結果にページ、行、スライド、時刻が示されます。",
          "画像や文書を検索欄にドロップして似たファイルを探します。",
          "type:image、ext:pdf、date:monthなどで絞り込みます。",
          "ターミナルでは omni search \"invoice from february\" --top-k 5。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**DMGで入れた後にコマンドが見つからない。** Settings > Servingでリンクするまでomniは PATHにありません。",
          "**新規インストールでHTTP APIを呼ぶ。** Serve Omni over HTTPを有効にするまで停止しています。",
          "**パスワード管理アプリも記録してしまう。** 画面記録を有効にするなら除外アプリに追加します。",
          "**写真の索引作成中にCPU負荷が高い。** 未解決の[ユーザー報告](https://github.com/hanxiao/omni-macos/issues/35)では、macOSのsuggestdプロセスが高負荷になるとされています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロジェクトによると、埋め込み、OCR、索引作成、検索はMac上で実行され、索引は`~/Library/Application Support/Omni`に保存されます。** 通信はモデルの取得、更新確認、Linked Macs、そして有効にした場合のみのベンチマーク結果の共有に使われます。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**性能の数値。** 公式サイトの速度は開発者自身の測定値です。",
          "**モデルのライセンス。** 利用が商用にあたるかは、ライセンス条項や専門家に確認してください。",
          "**Apple siliconのみ。** Intel対応は記載されていません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**形式の違うファイルが多いMacユーザー**で、写真、録音、文書をまとめて探したい人。",
          "**エージェント利用者**で、MCPやコマンドラインから使えるローカル検索がほしい人。",
          "ライセンスを踏まえると、**個人の非商用利用**に向きます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[DigUp](/ja/power-local-llm/digup-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "説明文でのファイル検索。WindowsとLinuxにも対応"
          },
          {
            "アプリ": "[Pixafind](/ja/power-local-llm/pixafind-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格 / ライセンス": "一部無料 / 非公開ソース",
            "主な違い": "無料と有料のプランがあるクローズドソースの検索アプリ"
          },
          {
            "アプリ": "[QMD](/ja/power-local-llm/qmd-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "Markdownや文書向けのコマンドライン検索。MCPサーバー付き"
          }
        ],
        note: "価格、ライセンス、対応環境は各アプリのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Spotlightの代わりになりますか？",
            a: "プロジェクトは併用を想定しています。名前や完全一致はSpotlight、意味の検索はOmniです。"
          },
          {
            q: "Intel Macで動きますか？",
            a: "Intel対応の記載はなく、Apple Siliconが必要です。"
          },
          {
            q: "削除方法は？",
            a: "アプリを終了してゴミ箱に入れ、モデル・索引・キャッシュがある`~/Library/Application Support/Omni`を削除します。"
          },
          {
            q: "アシスタントから索引を使えますか？",
            a: "`omni`コマンド、MCP、設定で有効にするローカルHTTP APIから使えます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Omniは、開発者の説明では索引をサービスに送らずにMacを意味で検索できる、更新が続いている無料アプリです。検索モデル用に0.4 GB以上の空きがあるApple Siliconユーザーに向きます。使う前に非商用のモデルライセンスを確認してください。WindowsやLinuxなら上記の代替を検討してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[公式サイト: hanxiao.io/omni](https://hanxiao.io/omni/) — 2027年1月1日確認.",
          "[ドキュメント: Omni Help](https://hanxiao.io/omni/help/) — 2027年1月1日確認.",
          "[READMEとドキュメント: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2027年1月1日確認.",
          "[リリースページ: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — 2027年1月1日確認."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[DigUp: レビュー](/ja/power-local-llm/digup-review)",
          "[Pixafind: レビュー](/ja/power-local-llm/pixafind-review)",
          "[QMD: レビュー](/ja/power-local-llm/qmd-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    theme: "Productivity & Knowledge Tools",
    title: "Omni for Mac 评测：按语义搜索本机文件",
    seoTitle: "Omni for Mac 评测：按语义搜索本机文件",
    intro: "[Omni](https://hanxiao.io/omni/) 是一款免费开源的 Mac 应用，按内容查找文件：文档、代码、照片、录音和视频。本评测依据官网、帮助页和 [GitHub 仓库](https://github.com/hanxiao/omni-macos)。",
    metaDescription: "Omni 是一款免费的 Mac 应用，可按内容查找文档、照片、录音和视频，模型在 Mac 本机运行，代理也能搜索同一索引。附设置步骤与系统要求。",
    twitterDescription: "Omni 是一款免费的 Mac 应用，可按内容查找文档、照片、录音和视频，模型在 Mac 本机运行，代理也能搜索同一索引。附设置步骤与系统要求。",
    audience: "想按含义搜索自己文件、并希望先了解要求、下载量和许可条款的 Mac 用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni 评测",
    targetKeywords: [
      "omni mac 搜索",
      "omni macos 评测",
      "mac 语义搜索",
      "omni-macos",
      "本地文件搜索 mac",
      "spotlight 替代 本地ai"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni 按内容查找 Mac 上的文档、代码、照片、录音和视频，所用模型在本机运行。** 它是免费的，代理可以通过命令行或 MCP 搜索同一索引。应用代码采用 Apache 2.0，模型权重采用 CC BY-NC 4.0，仅限非商业使用。",
    quickAnswerTop: {
      zh: {
        question: "工作中可以使用 Omni 吗？",
        answer: "应用本身可以：帮助页称 Apache 2.0 允许任何用途。下载的模型采用 CC BY-NC 4.0，仅限非商业使用，商业使用模型请向 Jina AI 申请许可。",
        bullets: [
          "按语义查找文档、照片、音频和视频。",
          "需要 Apple 芯片（M1 及以上）和 macOS 14 及以上。",
          "首次启动下载 0.4 GB 或 1.3 GB 的搜索模型。",
          "据项目介绍，无账号、无分析统计。"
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
        label: "安装 Omni 之前",
        anchor: "before-you-install"
      },
      {
        label: "Omni 是什么？",
        anchor: "what-is-omni"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Omni",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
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
        label: "延伸阅读",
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
            text: "Omni 是原生 macOS 应用，为文件夹和照片图库建立索引，可用描述查找文件；项目称不限语言。"
          },
          {
            type: "plain-terms",
            text: "描述你要找的内容，Omni 会指出它所在的页、行、幻灯片或时间点。"
          }
        ],
        items: [
          "维护情况：v0.26.1 版于 2026年12月31日发布。",
          "平台：仅支持 Apple Silicon Mac。",
          "许可证：应用代码 Apache 2.0；模型权重 CC BY-NC 4.0，仅限非商业使用。",
          "智能体：可通过命令行、MCP 和 HTTP 使用同一索引。",
          "价格：免费。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日阅读的项目官网、帮助页、README 和发布记录。PromptQuorum 未安装也未测试 Omni。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Omni 之前",
        content: "**安装前请确认三点：模型许可、下载体积，以及允许 Omni 记录什么。**",
        items: [
          "许可证：如果打算用于有偿工作，非商业的模型权重会有影响；模型的商业使用，项目指向 Jina AI。",
          "下载：搜索模型（0.4 GB 或 1.3 GB；文件夹中有音频或视频时另加 0.8 GB）是必需的；OCR 模型（4.5 GB）和决策模型（16.1 GB，需要 32 GB 内存）可选。",
          "历史记录：截屏历史和剪贴板历史需主动开启，默认保留 30 天；搜索历史（含代理的搜索）默认保留一个月，可自行修改。",
          "智能体：项目称云端智能体通过 Omni 读取的内容会进入其自身服务。",
          "替代方案：[DigUp](/zh/power-local-llm/digup-review) 也支持 Windows 和 Linux；[QMD](/zh/power-local-llm/qmd-review) 用命令行搜索笔记和文档。"
        ],
        note: "以上内容于 2027年1月1日读自项目页面。"
      },
      overview: {
        id: "what-is-omni",
        title: "Omni 是什么？",
        content: [
          "**Omni 为 Mac 上的文件建立索引，并按与输入内容的接近程度排序。** 项目在 [GitHub](https://github.com/hanxiao/omni-macos) 上以 Han Xiao 的账户发布，并附有 NeurIPS 2026 研讨会论文链接。",
          "文本结果会标出匹配的页、行、幻灯片或单元格，打开即可跳转。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Omni 可从项目网站或 Homebrew 免费获取。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "DMG",
            "获取方法": "[下载 Mac 版](https://hanxiao.io/omni/)，或从 [Releases](https://github.com/hanxiao/omni-macos/releases) 下载"
          },
          {
            "项目": "Homebrew",
            "获取方法": "`brew install omni`"
          },
          {
            "项目": "官网",
            "获取方法": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "项目": "隐私",
            "获取方法": "未找到单独的隐私政策页面；网站列出了联网用途"
          }
        ],
        note: "项目称磁盘映像已签名并公证，应用可自动更新。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Omni",
        content: [
          "**步骤依照 README 和[帮助页](https://hanxiao.io/omni/help/)。**"
        ],
        numberedItems: [
          "运行 brew install omni，或把磁盘映像中的 Omni 拖到“应用程序”。",
          "打开 Omni，让它下载搜索模型。",
          "添加要索引的文件夹或照片相簿。",
          "用 DMG 安装后，通过 Settings > Serving > Install 启用 omni 命令。",
          "Claude Code 可运行 claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        itemHeadings: true,
        content: [
          "**Omni 需要 Apple Silicon Mac。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "Mac",
            "资料说明": "Apple Silicon，M1 及以上"
          },
          {
            "项目": "macOS",
            "资料说明": "14 或更高版本"
          },
          {
            "项目": "搜索模型",
            "资料说明": "首次启动下载 Nano 0.4 GB 或 Small 1.3 GB；声音部分另加 0.8 GB"
          },
          {
            "项目": "可选模型",
            "资料说明": "OCR 4.5 GB；决策模型 16.1 GB（需 32 GB 或更多内存）"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**文件类型。** 文本、代码、PDF、Office 与 iWork 文件、图片、音频、视频以及 Apple 照片图库。",
          "**以文件搜索。** 将图片或文档拖入搜索框即可查找相似内容。",
          "**OCR。** 扫描页面可在本机转换为 Markdown。",
          "**互联 Mac。** 两台 Mac 用代码配对后，一次搜索覆盖两台。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "在搜索框描述你要找的内容，结果会给出页码、行号、幻灯片或时间点。",
          "把图片或文档拖进搜索框查找相似文件。",
          "用 type:image、ext:pdf、date:month 等过滤条件缩小范围。",
          "终端中：omni search \"invoice from february\" --top-k 5。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**DMG 安装后找不到命令。** 在 Settings > Serving 链接之前，omni 不在 PATH 中。",
          "**新装后直接调用 HTTP API。** 开启 Serve Omni over HTTP 之前它处于关闭状态。",
          "**把密码管理器也录进去。** 开启截屏历史时，请把它加入排除应用。",
          "**索引照片时 CPU 占用高。** 一份未关闭的[用户报告](https://github.com/hanxiao/omni-macos/issues/35)称 macOS 的 suggestd 进程负载很高。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据项目介绍，嵌入、OCR、索引和搜索都在 Mac 上运行，索引保存在 `~/Library/Application Support/Omni`。** 网络用于下载模型、检查更新、Linked Macs，以及仅在你开启后分享基准测试结果。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**性能数字。** 官网的速度数据是开发者自己测得的。",
          "**模型许可证。** 你的用途是否属于商业使用，应以许可条款或律师意见为准。",
          "**仅支持 Apple 芯片。** 未列出 Intel 支持。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**文件类型繁杂的 Mac 用户**，希望在一处搜索照片、录音和文档。",
          "**使用智能体的用户**，需要通过 MCP 或命令行调用本地搜索。",
          "考虑到许可，适合**个人非商业用途**。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[DigUp](/zh/power-local-llm/digup-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "按描述查找文件，也支持 Windows 和 Linux"
          },
          {
            "应用": "[Pixafind](/zh/power-local-llm/pixafind-review)",
            "平台": "Windows, Mac, Linux",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "闭源搜索应用，分免费和付费版"
          },
          {
            "应用": "[QMD](/zh/power-local-llm/qmd-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "面向 Markdown 和文档的命令行搜索，带 MCP 服务器"
          }
        ],
        note: "请在各应用自己的页面核对价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Omni 能取代 Spotlight 吗？",
            a: "项目认为两者可并用：文件名和精确词用 Spotlight，按含义查找用 Omni。"
          },
          {
            q: "支持 Intel Mac 吗？",
            a: "未列出 Intel 支持，需要 Apple Silicon。"
          },
          {
            q: "如何卸载？",
            a: "退出应用，移到废纸篓，再删除存放模型、索引和缓存的 `~/Library/Application Support/Omni`。"
          },
          {
            q: "助手能使用索引吗？",
            a: "可以，通过 `omni` 命令、MCP 或在设置中开启的本地 HTTP API。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "按开发者的说法，Omni 是一款持续发布、免费、无需把索引发给任何服务即可按含义搜索 Mac 的应用。适合能为搜索模型腾出至少 0.4 GB 空间的 Apple Silicon 用户。依赖它之前请先弄清模型的非商业许可；Windows 或 Linux 用户可看上面的替代方案。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[官方网站: hanxiao.io/omni](https://hanxiao.io/omni/) — 2027年1月1日读取.",
          "[文档: Omni Help](https://hanxiao.io/omni/help/) — 2027年1月1日读取.",
          "[README 与文档: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2027年1月1日读取.",
          "[发布页面: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — 2027年1月1日读取."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[DigUp: 评测](/zh/power-local-llm/digup-review)",
          "[Pixafind: 评测](/zh/power-local-llm/pixafind-review)",
          "[QMD: 评测](/zh/power-local-llm/qmd-review)",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Omni على Mac: ابحث في ملفاتك حسب المعنى",
    seoTitle: "مراجعة Omni على Mac: ابحث في ملفاتك حسب المعنى",
    intro: "[Omni](https://hanxiao.io/omni/) تطبيق Mac مجاني مفتوح المصدر يجد الملفات حسب محتواها: المستندات والشيفرة والصور والتسجيلات والفيديو. تستند هذه المراجعة إلى الموقع الرسمي وصفحة المساعدة و[مستودع GitHub](https://github.com/hanxiao/omni-macos).",
    metaDescription: "Omni تطبيق Mac مجاني يجد المستندات والصور والتسجيلات والفيديو حسب محتواها بنماذج تعمل على جهازك، ويمكن للوكلاء البحث في الفهرس نفسه.",
    twitterDescription: "Omni تطبيق Mac مجاني يجد المستندات والصور والتسجيلات والفيديو حسب محتواها بنماذج تعمل على جهازك، ويمكن للوكلاء البحث في الفهرس نفسه.",
    audience: "مستخدمو Mac الذين يريدون البحث في ملفاتهم حسب المعنى ومعرفة المتطلبات والتنزيلات والترخيص أولًا.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni مراجعة",
    targetKeywords: [
      "omni بحث mac",
      "مراجعة omni macos",
      "البحث في mac حسب المعنى",
      "omni-macos",
      "بحث محلي في الملفات mac",
      "بديل spotlight ذكاء اصطناعي محلي"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**يعثر Omni على المستندات والشيفرة والصور والتسجيلات والفيديو في جهاز Mac حسب محتواها، بنماذج تعمل على الجهاز نفسه.** وهو مجاني، ويمكن للوكلاء البحث في الفهرس ذاته عبر سطر الأوامر أو MCP. شيفرة التطبيق برخصة Apache 2.0، أما أوزان النماذج فبرخصة CC BY-NC 4.0 للاستخدام غير التجاري.",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن استخدام Omni في العمل؟",
        answer: "التطبيق نعم: تذكر صفحة المساعدة أن Apache 2.0 تتيح أي استخدام. أما النماذج المنزَّلة فبرخصة CC BY-NC 4.0 للاستخدام غير التجاري فقط، فاطلب من Jina AI ترخيصًا تجاريًا للنماذج.",
        bullets: [
          "يجد الملفات حسب المعنى في المستندات والصور والصوت والفيديو.",
          "يتطلب Apple silicon (M1 أو أحدث) وmacOS 14 أو أحدث.",
          "عند أول تشغيل ينزّل نموذج بحث بحجم 0.4 GB أو 1.3 GB.",
          "دون حساب أو تحليلات بحسب المشروع."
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
        label: "قبل تثبيت Omni",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Omni؟",
        anchor: "what-is-omni"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Omni",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "who-should-not-use"
      },
      {
        label: "لمن يصلح",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omni تطبيق macOS أصلي يفهرس مجلداتك ومكتبة الصور ويعثر على الملفات من وصف، بأي لغة بحسب المشروع."
          },
          {
            type: "plain-terms",
            text: "تصف ما تبحث عنه فيشير Omni إلى الصفحة أو السطر أو الشريحة أو اللحظة التي يظهر فيها."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار v0.26.1 في 31 ديسمبر 2026.",
          "المنصة: أجهزة Mac بمعالج Apple Silicon فقط.",
          "الرخصة: شيفرة التطبيق Apache 2.0، وأوزان النماذج CC BY-NC 4.0 للاستخدام غير التجاري.",
          "الوكلاء: وصول إلى الفهرس نفسه عبر سطر الأوامر وMCP وHTTP.",
          "السعر: مجاني."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى موقع المشروع وصفحة المساعدة وملف README والإصدارات كما قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum أداة Omni ولم يختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Omni",
        content: "**ثلاثة أمور قبل التثبيت: ترخيص النماذج، وحجم التنزيل، وما تسمح لـ Omni بتسجيله.**",
        items: [
          "الرخصة: تهم أوزان النماذج غير التجارية إن أردت استخدام Omni في عمل مأجور، وللاستخدام التجاري للنماذج يحيل المشروع إلى Jina AI.",
          "التنزيلات: نموذج البحث (0.4 GB أو 1.3 GB، مع 0.8 GB للصوت عند وجود ملفات صوت أو فيديو في مجلد) مطلوب، ونموذج OCR (4.5 GB) ونموذج القرار (16.1 GB ويحتاج 32 GB من الذاكرة) اختياريان.",
          "السجل: سجل لقطات الشاشة والحافظة يُفعَّل باختيارك ويُحفظ 30 يومًا افتراضيًا، أما سجل البحث ومنه بحث الوكلاء فيبقى شهرًا ما لم تغيّره.",
          "الوكلاء: وفق المشروع، ما يقرؤه وكيل سحابي عبر Omni يذهب إلى خدمته الخاصة.",
          "البدائل: [DigUp](/ar/power-local-llm/digup-review) يعمل أيضًا على Windows وLinux، و[QMD](/ar/power-local-llm/qmd-review) للملاحظات والمستندات من سطر الأوامر."
        ],
        note: "قُرئت في 1 يناير 2027 من صفحات المشروع."
      },
      overview: {
        id: "what-is-omni",
        title: "ما هو Omni؟",
        content: [
          "**يفهرس Omni ملفات جهازك ويرتبها حسب قربها مما كتبت.** يُنشر على [GitHub](https://github.com/hanxiao/omni-macos) ضمن حساب Han Xiao الذي يشير إلى ورقة بحثية في ورشة NeurIPS 2026.",
          "تذكر نتائج النصوص الصفحة أو السطر أو الشريحة أو خلايا الجدول المطابقة، وفتح النتيجة ينقلك إليها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يمكن تنزيل Omni مجانًا من موقع المشروع أو عبر Homebrew.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "DMG",
            "طريقة الحصول": "[تنزيل لأجهزة Mac](https://hanxiao.io/omni/) أو من [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "`brew install omni`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "لم نجد صفحة سياسة مستقلة؛ يعرض الموقع ما يستخدم الشبكة"
          }
        ],
        note: "يقول المشروع إن ملف التثبيت موقّع ومعتمد من Apple وإن التطبيق يحدّث نفسه."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Omni",
        content: [
          "**تتبع الخطوات ملف README و[صفحة المساعدة](https://hanxiao.io/omni/help/).**"
        ],
        numberedItems: [
          "ثبّت بالأمر brew install omni أو اسحب Omni من صورة القرص إلى مجلد التطبيقات.",
          "افتح Omni ودعه ينزّل نموذج البحث.",
          "أضف المجلدات أو ألبومات الصور التي تريد فهرستها.",
          "لتفعيل أمر omni بعد التثبيت من DMG استخدم Settings > Serving > Install.",
          "في Claude Code نفّذ claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**يحتاج Omni إلى جهاز Mac بمعالج Apple Silicon.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الجهاز",
            "ما تقوله المصادر": "Apple Silicon بمعالج M1 أو أحدث"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "14 أو أحدث"
          },
          {
            "البند": "نموذج البحث",
            "ما تقوله المصادر": "Nano بحجم 0.4 GB أو Small بحجم 1.3 GB عند أول تشغيل، و0.8 GB إضافية للصوت"
          },
          {
            "البند": "نماذج اختيارية",
            "ما تقوله المصادر": "OCR بحجم 4.5 GB؛ القرار 16.1 GB مع 32 GB ذاكرة أو أكثر"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**أنواع الملفات.** النصوص والشيفرة وPDF وملفات Office وiWork والصور والصوت والفيديو ومكتبة صور Apple.",
          "**البحث بملف.** أسقط صورة أو مستندًا في حقل البحث للعثور على ما يشبهه.",
          "**OCR.** تُحوَّل الصفحات الممسوحة ضوئيًا إلى Markdown على الجهاز.",
          "**ربط أجهزة Mac.** يُقرن جهازان برمز فيغطي بحث واحد كليهما."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "صف ما تبحث عنه، فتذكر النتائج الصفحة أو السطر أو الشريحة أو اللحظة.",
          "اسحب صورة أو مستندًا إلى حقل البحث للعثور على ملفات مشابهة.",
          "ضيّق النتائج بمرشحات مثل type:image أو ext:pdf أو date:month.",
          "في الطرفية: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الأمر غير موجود بعد التثبيت من DMG.** لا يكون omni في PATH حتى تربطه من Settings > Serving.",
          "**استدعاء واجهة HTTP في تثبيت جديد.** تبقى متوقفة حتى تفعّل Serve Omni over HTTP.",
          "**تسجيل مدير كلمات المرور.** إذا فعّلت سجل اللقطات فأضفه إلى التطبيقات المستثناة.",
          "**ارتفاع استهلاك المعالج أثناء فهرسة الصور.** يصف [بلاغ مستخدم](https://github.com/hanxiao/omni-macos/issues/35) مفتوح انشغال عملية suggestd في macOS."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب المشروع تعمل التضمينات وOCR والفهرسة والبحث على جهاز Mac، ويُخزَّن الفهرس في `~/Library/Application Support/Omni`.** وتُستخدم الشبكة لتنزيل النماذج والتحقق من التحديثات وميزة Linked Macs، ولمشاركة نتائج الأداء فقط إن فعّلتها."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**أرقام الأداء.** سرعات موقع المشروع هي قياسات المطوّر نفسه.",
          "**رخصة النماذج.** تحديد ما إذا كان استخدامك تجاريًا يرجع إلى شروط الرخصة أو إلى محامٍ.",
          "**Apple silicon فقط.** لا يُذكر دعم لمعالجات Intel."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يصلح",
        items: [
          "**مستخدمو Mac ذوو الملفات المتنوعة** الراغبون في بحث موحّد.",
          "**مستخدمو الوكلاء** الذين يريدون بحثًا محليًا عبر MCP أو سطر الأوامر.",
          "**الاستخدام الشخصي غير التجاري** نظرًا للترخيص."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[DigUp](/ar/power-local-llm/digup-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "بحث في الملفات بالوصف، ويعمل على Windows وLinux أيضًا"
          },
          {
            "التطبيق": "[Pixafind](/ar/power-local-llm/pixafind-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الأساسي": "تطبيق بحث مغلق المصدر بخطة مجانية وأخرى مدفوعة"
          },
          {
            "التطبيق": "[QMD](/ar/power-local-llm/qmd-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "بحث من سطر الأوامر في Markdown والمستندات مع خادم MCP"
          }
        ],
        note: "تحقق من السعر والرخصة والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يحل Omni محل Spotlight؟",
            a: "يصفهما المشروع بأنهما متكاملان: Spotlight للأسماء والكلمات الدقيقة، وOmni للمعنى."
          },
          {
            q: "هل يعمل على أجهزة Intel؟",
            a: "لا يُذكر دعم Intel؛ المطلوب Apple Silicon."
          },
          {
            q: "كيف أزيل Omni؟",
            a: "أغلقه وانقل التطبيق إلى سلة المهملات واحذف `~/Library/Application Support/Omni` الذي يضم النماذج والفهرس والذاكرة المؤقتة."
          },
          {
            q: "هل يستطيع مساعد استخدام الفهرس؟",
            a: "نعم، عبر الأمر `omni` أو MCP أو واجهة HTTP محلية تفعّلها من الإعدادات."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "Omni خيار مجاني يصدر بانتظام للبحث في Mac حسب المعنى دون إرسال الفهرس إلى خدمة، بحسب مطوّره. يناسب أصحاب Apple Silicon ممن لديهم 0.4 GB على الأقل لنموذج البحث. قبل الاعتماد عليه احسم مسألة ترخيص النماذج غير التجاري؛ ولمستخدمي Windows أو Linux البدائل أعلاه."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع الرسمي: hanxiao.io/omni](https://hanxiao.io/omni/) — قُرئ في 1 يناير 2027.",
          "[التوثيق: Omni Help](https://hanxiao.io/omni/help/) — قُرئ في 1 يناير 2027.",
          "[ملف README والتوثيق: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — قُرئ في 1 يناير 2027.",
          "[صفحة الإصدارات: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[DigUp: مراجعة](/ar/power-local-llm/digup-review)",
          "[Pixafind: مراجعة](/ar/power-local-llm/pixafind-review)",
          "[QMD: مراجعة](/ar/power-local-llm/qmd-review)",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Productivity & Knowledge Tools",
    title: "Omni for Mac 리뷰: 의미로 찾는 파일 검색",
    seoTitle: "Omni for Mac 리뷰: 의미로 찾는 파일 검색",
    intro: "[Omni](https://hanxiao.io/omni/)는 내용으로 파일을 찾는 무료 오픈 소스 Mac 앱으로 문서, 코드, 사진, 녹음, 동영상을 다룹니다. 이 리뷰는 공식 사이트, 도움말, [GitHub 저장소](https://github.com/hanxiao/omni-macos)를 바탕으로 합니다.",
    metaDescription: "Omni는 문서, 사진, 녹음, 동영상을 내용으로 찾는 무료 Mac 앱입니다. 모델은 Mac에서 실행되며 에이전트도 같은 색인을 검색합니다. 설정과 요구 사항을 안내합니다.",
    twitterDescription: "Omni는 문서, 사진, 녹음, 동영상을 내용으로 찾는 무료 Mac 앱입니다. 모델은 Mac에서 실행되며 에이전트도 같은 색인을 검색합니다. 설정과 요구 사항을 안내합니다.",
    audience: "자신의 파일을 의미로 검색하려 하며 요구 사항, 다운로드, 라이선스를 먼저 알고 싶은 Mac 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Omni 리뷰",
    targetKeywords: [
      "omni mac 검색",
      "omni macos 리뷰",
      "mac 의미 검색",
      "omni-macos",
      "로컬 파일 검색 mac",
      "spotlight 대안 로컬 ai"
    ],
    current_models_mentioned: [
      "jina-embeddings-v5.1-omni-nano",
      "jina-ocr-v1",
      "jina-decision-v1"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Neural Engine"
    ],
    leadAnswerBlock: "**Omni는 Mac의 문서, 코드, 사진, 녹음, 동영상을 내용으로 찾아 주며 모델은 Mac에서 실행됩니다.** 무료이며 에이전트는 명령줄이나 MCP로 같은 색인을 검색할 수 있습니다. 앱 코드는 Apache 2.0, 모델 가중치는 비상업용 CC BY-NC 4.0입니다.",
    quickAnswerTop: {
      ko: {
        question: "업무에 Omni를 써도 됩니까?",
        answer: "앱은 가능합니다. 도움말에 따르면 Apache 2.0은 모든 용도를 허용합니다. 내려받는 모델은 비상업용 CC BY-NC 4.0이므로 모델의 상업 라이선스는 Jina AI에 문의하세요.",
        bullets: [
          "문서, 사진, 오디오, 동영상을 의미로 검색합니다.",
          "Apple 실리콘(M1 이상)과 macOS 14 이상이 필요합니다.",
          "첫 실행 때 0.4 GB 또는 1.3 GB 검색 모델을 내려받습니다.",
          "프로젝트에 따르면 계정과 분석 수집이 없습니다."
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
        label: "Omni 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Omni란 무엇입니까",
        anchor: "what-is-omni"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Omni 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "알아 둘 제한",
        anchor: "who-should-not-use"
      },
      {
        label: "적합한 사용자",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Omni는 폴더와 사진 보관함을 색인하고 설명으로 파일을 찾는 macOS 네이티브 앱입니다. 프로젝트에 따르면 언어를 가리지 않습니다."
          },
          {
            type: "plain-terms",
            text: "찾는 내용을 설명하면 해당 페이지, 줄, 슬라이드, 시점을 알려 줍니다."
          }
        ],
        items: [
          "유지 관리: v0.26.1 버전이 2026년 12월 31일에 나왔습니다.",
          "플랫폼: Apple Silicon Mac만 지원합니다.",
          "라이선스: 앱 코드는 Apache 2.0, 모델 가중치는 비상업용 CC BY-NC 4.0입니다.",
          "에이전트: 명령줄, MCP, HTTP로 같은 색인을 사용합니다.",
          "가격: 무료입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 프로젝트 사이트, 도움말, README, 릴리스를 바탕으로 합니다. PromptQuorum은 Omni를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Omni 설치 전에 확인할 점",
        content: "**설치 전에 모델 라이선스, 다운로드 용량, 기록을 허용할 범위를 확인하십시오.**",
        items: [
          "라이선스: 유료 업무에 쓰려면 비상업용 모델 가중치가 중요합니다. 모델의 상업적 사용에 대해 프로젝트는 Jina AI를 안내합니다.",
          "다운로드: 검색 모델(0.4 GB 또는 1.3 GB, 폴더에 오디오나 동영상이 있으면 0.8 GB 추가)은 필수이고, OCR 모델(4.5 GB)과 판단 모델(16.1 GB, 메모리 32 GB 필요)은 선택입니다.",
          "기록: 화면 캡처 기록과 클립보드 기록은 직접 켜야 하며 기본 30일 보관됩니다. 에이전트 검색을 포함한 검색 기록은 바꾸지 않으면 한 달 동안 남습니다.",
          "에이전트: 클라우드 에이전트가 Omni로 읽은 내용은 해당 서비스로 전달된다고 안내합니다.",
          "대안: [DigUp](/ko/power-local-llm/digup-review)은 Windows와 Linux도 지원하고, [QMD](/ko/power-local-llm/qmd-review)는 명령줄에서 노트와 문서를 검색합니다."
        ],
        note: "2027년 1월 1일에 프로젝트 페이지에서 확인했습니다."
      },
      overview: {
        id: "what-is-omni",
        title: "Omni란 무엇입니까",
        content: [
          "**Omni는 Mac의 파일을 색인하고 입력한 내용에 가까운 순서로 보여 줍니다.** [GitHub](https://github.com/hanxiao/omni-macos)에서 Han Xiao 계정으로 공개되며 NeurIPS 2026 워크숍 논문이 연결되어 있습니다.",
          "텍스트 결과에는 해당 페이지, 줄, 슬라이드, 셀 범위가 표시되고 열면 그 위치로 이동합니다. 어떤 언어로도 설명할 수 있다고 안내하므로 한국어 검색어도 시험해 볼 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Omni는 프로젝트 사이트나 Homebrew에서 무료로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "DMG",
            "받는 방법": "[Mac용 다운로드](https://hanxiao.io/omni/) 또는 [Releases](https://github.com/hanxiao/omni-macos/releases)"
          },
          {
            "항목": "Homebrew",
            "받는 방법": "`brew install omni`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[hanxiao.io/omni](https://hanxiao.io/omni/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "별도 정책 페이지는 찾지 못했고 사이트가 네트워크 사용처를 나열합니다"
          }
        ],
        note: "프로젝트에 따르면 디스크 이미지는 서명·공증되었고 앱은 자동 업데이트됩니다."
      },
      setup: {
        id: "setup",
        title: "Omni 설정 방법",
        content: [
          "**단계는 README와 [도움말](https://hanxiao.io/omni/help/)을 따릅니다.**"
        ],
        numberedItems: [
          "brew install omni로 설치하거나 디스크 이미지에서 응용 프로그램 폴더로 끌어다 놓습니다.",
          "Omni를 열고 검색 모델을 내려받게 합니다.",
          "색인할 폴더나 사진 앨범을 추가합니다.",
          "DMG로 설치한 경우 Settings > Serving > Install로 omni 명령을 켭니다.",
          "Claude Code에서는 claude mcp add --scope user omni -- /Applications/Omni.app/Contents/Helpers/omni mcp를 실행합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**Omni에는 Apple Silicon Mac이 필요합니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "자료의 설명": "Apple Silicon(M1 이상)"
          },
          {
            "항목": "macOS",
            "자료의 설명": "14 이상"
          },
          {
            "항목": "검색 모델",
            "자료의 설명": "첫 실행 때 Nano 0.4 GB 또는 Small 1.3 GB, 소리용 0.8 GB 추가"
          },
          {
            "항목": "선택 모델",
            "자료의 설명": "OCR 4.5 GB, 판정 16.1 GB(메모리 32 GB 이상)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**파일 형식.** 텍스트, 코드, PDF, Office와 iWork 파일, 이미지, 오디오, 동영상, Apple 사진 보관함.",
          "**파일로 검색.** 이미지나 문서를 검색창에 끌어 놓으면 비슷한 자료를 찾습니다.",
          "**OCR.** 스캔한 페이지를 기기에서 Markdown으로 바꿉니다.",
          "**Mac 연결.** 두 대를 코드로 연결하면 한 번의 검색이 양쪽을 다룹니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "검색창에 찾는 내용을 설명하면 페이지, 줄, 슬라이드, 시점이 표시됩니다.",
          "이미지나 문서를 검색창에 끌어 놓아 비슷한 파일을 찾습니다.",
          "type:image, ext:pdf, date:month 같은 필터로 좁힙니다.",
          "터미널: omni search \"invoice from february\" --top-k 5."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**DMG 설치 후 명령을 찾을 수 없음.** Settings > Serving에서 연결하기 전에는 omni가 PATH에 없습니다.",
          "**새 설치에서 HTTP API 호출.** Serve Omni over HTTP를 켜기 전에는 꺼져 있습니다.",
          "**암호 관리자까지 기록.** 화면 기록을 켜면 제외 앱에 추가하세요.",
          "**사진 색인 중 CPU 사용량 증가.** 열려 있는 [사용자 보고](https://github.com/hanxiao/omni-macos/issues/35)에 따르면 macOS suggestd 프로세스가 많이 동작합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프로젝트에 따르면 임베딩, OCR, 색인, 검색은 Mac에서 실행되며 색인은 `~/Library/Application Support/Omni`에 저장됩니다.** 네트워크는 모델 다운로드, 업데이트 확인, Linked Macs, 그리고 직접 켠 경우의 벤치마크 결과 공유에만 쓰입니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한",
        items: [
          "**성능 수치.** 프로젝트 사이트의 속도는 개발자가 측정한 값입니다.",
          "**모델 라이선스.** 사용이 상업적인지는 라이선스 조항이나 법률 전문가에게 확인하세요.",
          "**Apple 실리콘 전용.** Intel 지원은 안내되어 있지 않습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**형식이 다양한 파일이 많은 Mac 사용자**로 한곳에서 검색하려는 분.",
          "**에이전트 사용자**로 MCP나 명령줄로 쓰는 로컬 검색이 필요한 분.",
          "라이선스를 고려하면 **개인 비상업 용도**에 맞습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[DigUp](/ko/power-local-llm/digup-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "설명으로 파일 검색, Windows와 Linux도 지원"
          },
          {
            "앱": "[Pixafind](/ko/power-local-llm/pixafind-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "부분 무료 / 비공개 소스",
            "주요 차이": "무료·유료 등급이 있는 비공개 소스 검색 앱"
          },
          {
            "앱": "[QMD](/ko/power-local-llm/qmd-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "MCP 서버를 갖춘 Markdown·문서용 명령줄 검색"
          }
        ],
        note: "가격, 라이선스, 지원 플랫폼은 각 앱 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Omni가 Spotlight를 대체합니까?",
            a: "프로젝트는 함께 쓰는 것으로 설명합니다. 이름과 정확한 단어는 Spotlight, 의미 검색은 Omni입니다."
          },
          {
            q: "Intel Mac에서 실행됩니까?",
            a: "Intel 지원은 명시되지 않았고 Apple Silicon이 필요합니다."
          },
          {
            q: "어떻게 삭제합니까?",
            a: "앱을 종료해 휴지통에 넣고 모델·색인·캐시가 있는 `~/Library/Application Support/Omni`를 삭제합니다."
          },
          {
            q: "어시스턴트가 색인을 쓸 수 있습니까?",
            a: "`omni` 명령, MCP, 설정에서 켜는 로컬 HTTP API로 가능합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Omni는 개발자 설명에 따르면 색인을 서비스로 보내지 않고 Mac을 의미로 검색하는, 꾸준히 배포되는 무료 앱입니다. 검색 모델에 최소 0.4 GB를 쓸 수 있는 Apple Silicon 사용자에게 맞습니다. 의존하기 전에 비상업 모델 라이선스를 확인하고, Windows나 Linux라면 위 대안을 살펴보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[공식 웹사이트: hanxiao.io/omni](https://hanxiao.io/omni/) — 2027년 1월 1일 확인.",
          "[문서: Omni Help](https://hanxiao.io/omni/help/) — 2027년 1월 1일 확인.",
          "[README와 문서: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2027년 1월 1일 확인.",
          "[릴리스 페이지: v0.26.1](https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1) — 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[DigUp: 리뷰](/ko/power-local-llm/digup-review)",
          "[Pixafind: 리뷰](/ko/power-local-llm/pixafind-review)",
          "[QMD: 리뷰](/ko/power-local-llm/qmd-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
