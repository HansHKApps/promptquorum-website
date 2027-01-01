// digiKam Review (open-source photo manager, KDE)
// Slug: digikam-review
// Companion to: immich-review, photoprism-review, librephotos-review
// Sources (all read 2026-12-25, no hands-on testing): digikam.org (home, news, 9.2.0 release announcement of 29 November 2026,
// download, features), docs.digikam.org installation manual, invent.kde.org/graphics/digikam (default branch commits dated
// 2026-12-25; SPDX GPL-2.0-or-later). Free software, no prices. Community project, no HQ. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://www.digikam.org/",
    "nugget": {
      "angle": "search photos in plain words",
      "fact": "Since 9.2.0 a small language model running locally through llama.cpp turns a plain-words request into a digiKam search.",
      "sourceUrl": "https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/",
      "readDate": "2027-01-01"
    },
    "theme": "Image & Video Generation",
    "title": "digiKam Review: Search Your Photos in Plain Words",
    "seoTitle": "digiKam Review: Search Your Photos in Plain Words",
    "intro": "[digiKam](https://www.digikam.org/) is a free, open-source photo manager for Linux, Windows and macOS with optional AI tools that run on your computer. The current release is 9.2.0, announced on 29 November 2026, and the [source repository](https://invent.kde.org/graphics/digikam) shows commits dated 1 January 2027. This review is based on the project’s website, manual and repository, read on 1 January 2027.",
    "metaDescription": "digiKam is free and open source: type a request in plain words and a small model on your computer builds the photo search. Setup, hardware, safety.",
    "twitterDescription": "Free photo manager that turns a plain-words request into a photo search on your own computer.",
    "audience": "Photographers on Windows, macOS or Linux who want to organise a local library with AI face tagging and need to know the requirements first.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "digiKam review",
    "targetKeywords": [
      "digikam review",
      "digikam face recognition",
      "digikam ai",
      "digikam system requirements",
      "digikam vs immich",
      "digikam natural language search"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**digiKam lets you search your photo library in plain words: since version 9.2.0, a small language model on your own computer turns a request such as “photos from Paris rated 5 stars” into a search.** It is a free, open-source desktop photo manager for Linux, Windows and macOS that also finds faces and suggests tags.",
    "quickAnswerTop": {
      "en": {
        "question": "Can digiKam search photos with local AI?",
        "answer": "Yes. Since version 9.2.0 you type a request in plain words and a model of about 1.1 GB, running on your computer, turns it into a normal search. The manual says queries and photos are never sent anywhere; other languages use a separate translate option.",
        "bullets": [
          "Free under GPL-2.0-or-later.",
          "Installers for Windows 10 or newer, macOS 11.3 or newer and a Linux AppImage.",
          "Version 9.2.0; code changes dated 1 January 2027."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is digiKam?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Getting Started",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "AI Features and Requirements",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Where Your Photos Stay",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "digiKam is an open-source desktop photo manager with optional local AI for faces, tags, image quality and search."
          },
          {
            "type": "plain-terms",
            "text": "It keeps your pictures organised on your own computer, and can sort them by the people and things in them without uploading them."
          }
        ],
        "items": [
          "Price: free and open source.",
          "AI: face detection and recognition, auto-tags, quality labels, auto-rotate and a natural language search.",
          "Hardware: 16 GB of RAM for AI according to the manual, ideally with OpenCL.",
          "Update: 9.2.0 drops MySQL and the old Qt5 bundles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the digiKam website, 9.2.0 release announcement, manual and repository, read on 1 January 2027. digiKam is not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**MySQL users must migrate.** Version 9.2.0 drops MySQL support in favour of MariaDB, and the announcement recommends moving your database.",
          "**Older Macs.** The macOS packages now need 11.3 or newer and no Qt5 bundle is published.",
          "**Unsigned packages.** The [manual](https://docs.digikam.org/en/getting_started/installation.html) describes the Windows installer and the macOS package as not signed; the download page says files are signed with GnuPG, so verify them if that matters to you.",
          "**Back up first.** The manual advises saving the database files before a major version update.",
          "**GPU trouble was fixed, not ruled out.** The 9.2.0 notes list fixes for face recognition and Nvidia acceleration bugs."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "What Is digiKam?",
        "content": [
          "**digiKam imports photos, RAW files and videos from cameras and storage devices, stores them in albums and lets you tag, rate, search and edit them.** It keeps information in a SQLite, MariaDB or PostgreSQL database; the announcement says PostgreSQL support is still being tested for 9.3.0.",
          "Version 9.2.0 adds Natural Language Search: a small language model running locally through llama.cpp turns a request such as photos from Paris rated five stars into search rules. It also adds export and import with a self-hosted Immich server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**digiKam is a free download from the project website; no account is needed to install it.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Installer, 64-bit Windows 10 or newer](https://www.digikam.org/download/)"
          },
          {
            "Option": "macOS",
            "How to get it": "[Package for Apple Silicon or Intel](https://www.digikam.org/download/)"
          },
          {
            "Option": "Linux",
            "How to get it": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "Option": "Website",
            "How to get it": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "The download page also offers weekly pre-release snapshots for testing; use the stable release for your main library."
      },
      "setup": {
        "id": "setup",
        "title": "Getting Started",
        "content": [
          "**Install the official package, let the first-run assistant point it at your photos, then turn on the AI features you want.**"
        ],
        "numberedItems": [
          "Download the package for your system from the [official download page](https://www.digikam.org/download/).",
          "On first start, choose your photo folder and database in the [first-run assistant](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "Enable an AI feature; its model file is downloaded on demand ([feature list](https://www.digikam.org/about/features/)).",
          "Open the Search tab, type your request and press Interpret ([9.2.0 notes](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**Plan on 16 GB of RAM if you want the AI features.**"
        ],
        "items": [
          "**Memory:** at least 4 GB for ordinary photo work, 8 GB for large photos or panoramas, 16 GB for AI ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Processor:** the manual lists 8 cores for AI uses such as face workflow and auto-tags.",
          "**Graphics:** a card with OpenCL, such as an Nvidia card, is highly recommended to speed up AI, not required.",
          "**System:** 64-bit Windows 10 or newer, macOS 11.3 or newer, or Linux. An SSD is the manual’s choice for the database."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**All AI models are optional downloads that run on your own computer.**"
        ],
        "items": [
          "**Natural Language Search:** a small language model run through llama.cpp; no internet is needed once it is downloaded.",
          "**Faces, auto-tags, quality and rotation:** deep-learning models run with OpenCV and can use the graphics card.",
          "**Your own models:** these are the models digiKam offers; the pages read do not describe swapping in another one."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "AI Features and Requirements",
        "content": [
          "**According to the project:**"
        ],
        "items": [
          "**Faces.** Detection and recognition of people, plus automatic red-eye correction from eye detection.",
          "**Tags and quality.** Auto-Tags generates keywords and Aesthetic Detection assigns pick labels.",
          "**Batch use.** The maintenance tool and batch queue can run the AI steps in the background.",
          "**Processor.** The manual lists 8 cores for AI uses and recommends an OpenCL device such as an Nvidia card.",
          "**Model download.** The Natural Language Search model is about 1.1 GB, fetched once from KDE’s servers ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**Type what you are looking for; digiKam shows how it read it before you run it.** Examples from the [9.2.0 announcement](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/):"
        ],
        "items": [
          "“photos from Paris rated 5 stars”",
          "“landscape photos with red labels taken last summer”",
          "“videos longer than five minutes”",
          "The result is a normal advanced search, so you can adjust any rule. For a request in another language, tick “Translate my query to English first” ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Photos Stay",
        "content": [
          "**The feature list states that all deep learning models run only on your computer, with no cloud data.** The 9.2.0 announcement says searches and photos do not leave the machine for Natural Language Search, and that no internet is needed once the model is downloaded. Data leaves when you use export plugins, a remote database or network storage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Face tagging of other people can be restricted by local privacy law in some uses, for example work collections; this is not legal advice."
          }
        ],
        "items": [
          "Translating a non-English request is a separate option; the [developer’s report](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) names a DOnlineTranslator component for it, so treat translated text as possibly leaving your computer."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**Back up and check the notes before a major update.**"
        ],
        "items": [
          "**Updating with a MySQL database:** 9.2.0 drops MySQL; move to MariaDB first ([database manual](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**Skipping the backup:** save the database files before a major version update ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap or Flatpak without permissions:** grant camera, disk and network access, or the app will not work properly ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**macOS folders outside Photos:** allow Full Disk access if your collection lives elsewhere."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Platforms": "Self-hosted server",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Phone backup and web gallery"
          },
          {
            "Tool": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Platforms": "Self-hosted server",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Web library with paid tiers"
          },
          {
            "Tool": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Web library with local AI"
          }
        ],
        "note": "Choose digiKam for a desktop editor and catalogue; choose a server tool when phones and several people must reach the library."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is digiKam safe?",
            "a": "It is open-source software from the KDE community, its AI models run only on your computer according to the project, and download files are signed with GnuPG. The manual describes the Windows installer and macOS package as not signed for the operating system, so download only from the official page and verify the signature if that matters to you."
          },
          {
            "q": "Can digiKam work with Immich?",
            "a": "Yes. Version 9.2.0 adds a plugin to export to and import from a self-hosted Immich server."
          },
          {
            "q": "Can I search in my own language?",
            "a": "For a request in another language, tick “Translate my query to English first” ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html)). Translating a non-English request is a separate option; the [developer’s report](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) names a DOnlineTranslator component for it, so treat translated text as possibly leaving your computer."
          },
          {
            "q": "When is the next release?",
            "a": "The team plans a maintenance release for spring 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "digiKam suits people who want a free desktop catalogue and editor with AI tagging that stays on their own hardware. It is a weaker fit for machines under 16 GB if you rely on the AI tools, or if you need OS-signed installers (the manual describes them as not signed) or phone-first backup."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[digiKam website](https://www.digikam.org/)",
          "[digiKam 9.2.0 release announcement, 29 November 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[Download page](https://www.digikam.org/download/)",
          "[Feature list](https://www.digikam.org/about/features/)",
          "[Installation manual](https://docs.digikam.org/en/getting_started/installation.html)",
          "[Source repository](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immich](/power-local-llm/immich-review) — self-hosted photo server with mobile apps.",
          "[PhotoPrism](/power-local-llm/photoprism-review) — web photo library.",
          "[LibrePhotos](/power-local-llm/librephotos-review) — self-hosted library with local AI.",
          "[Local AI software directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "digiKam Review: Search Your Photos in Plain Words",
      "description": "digiKam is free and open source: type a request in plain words and a small model on your computer builds the photo search. Setup, hardware, safety.",
      "url": "https://www.promptquorum.com/power-local-llm/digikam-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Photographers on Windows, macOS or Linux who want to organise a local library with AI face tagging and need to know the requirements first."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "digiKam"
        },
        {
          "@type": "Thing",
          "name": "Photo management software"
        },
        {
          "@type": "Thing",
          "name": "KDE"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/digikam-review"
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
          "name": "digiKam Review",
          "item": "https://www.promptquorum.com/power-local-llm/digikam-review"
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
    "theme": "Image & Video Generation",
    "title": "digiKam Review: Fotos in normaler Sprache durchsuchen",
    "seoTitle": "digiKam Review: Fotos in normaler Sprache durchsuchen",
    "intro": "[digiKam](https://www.digikam.org/) ist eine kostenlose Open-Source-Fotoverwaltung für Linux, Windows und macOS mit optionalen KI-Werkzeugen, die auf Ihrem Rechner laufen. Aktuell ist Version 9.2.0, angekündigt am 29. November 2026; das [Quell-Repository](https://invent.kde.org/graphics/digikam) zeigt Commits vom 1. Januar 2027. Grundlage sind Website, Handbuch und Repository des Projekts, gelesen am 1. Januar 2027.",
    "metaDescription": "digiKam ist kostenlos und quelloffen: Anfrage in normaler Sprache tippen, ein kleines Modell auf Ihrem Rechner baut die Fotosuche. Einrichtung, Hardware.",
    "twitterDescription": "Kostenlose Fotoverwaltung, die aus normaler Sprache eine Fotosuche auf dem eigenen Rechner baut.",
    "audience": "Fotografierende unter Windows, macOS oder Linux, die eine lokale Sammlung mit KI-Gesichtserkennung ordnen und die Anforderungen kennen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "digiKam Review",
    "targetKeywords": [
      "digikam review",
      "digikam gesichtserkennung",
      "digikam ki",
      "digikam systemanforderungen",
      "digikam vs immich",
      "digikam natürliche suche"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**Mit digiKam durchsuchen Sie Ihre Fotosammlung in normaler Sprache: Seit Version 9.2.0 macht ein kleines Sprachmodell auf Ihrem Rechner aus einer Anfrage wie „Fotos aus Paris mit 5 Sternen“ eine Suche.** Die kostenlose, quelloffene Fotoverwaltung für Linux, Windows und macOS findet außerdem Gesichter und schlägt Schlagwörter vor.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann digiKam Fotos mit lokaler KI durchsuchen?",
        "answer": "Ja. Seit Version 9.2.0 tippen Sie eine Anfrage in normaler Sprache, und ein rund 1,1 GB großes Modell auf Ihrem Rechner macht daraus eine normale Suche. Laut Handbuch werden Anfragen und Fotos nirgendwohin gesendet; für andere Sprachen gibt es eine eigene Übersetzungsoption.",
        "bullets": [
          "Kostenlos unter GPL-2.0-or-later.",
          "Installer für Windows 10 oder neuer, macOS 11.3 oder neuer und ein Linux-AppImage.",
          "Version 9.2.0; Codeänderungen vom 1. Januar 2027."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist digiKam?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "Download und Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Erste Schritte",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "KI-Funktionen und Anforderungen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Wo Ihre Fotos bleiben",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Konkurrenten und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "digiKam ist eine quelloffene Desktop-Fotoverwaltung mit optionaler lokaler KI für Gesichter, Schlagwörter, Bildqualität und Suche."
          },
          {
            "type": "plain-terms",
            "text": "Es ordnet Ihre Bilder auf dem eigenen Rechner und kann sie nach Personen und Inhalten sortieren, ohne sie hochzuladen."
          }
        ],
        "items": [
          "Preis: kostenlos und quelloffen.",
          "KI: Gesichtserkennung, Auto-Tags, Qualitätsmarken, automatisches Drehen und Suche in normaler Sprache.",
          "Hardware: laut Handbuch 16 GB RAM für KI, idealerweise mit OpenCL.",
          "Update: 9.2.0 streicht MySQL und die alten Qt5-Pakete."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind digiKam-Website, Ankündigung zu 9.2.0, Handbuch und Repository, gelesen am 1. Januar 2027. PromptQuorum hat digiKam nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**MySQL-Nutzer müssen umziehen.** Version 9.2.0 streicht MySQL zugunsten von MariaDB; die Ankündigung empfiehlt, die Datenbank zu migrieren.",
          "**Ältere Macs.** Die macOS-Pakete verlangen jetzt 11.3 oder neuer, ein Qt5-Paket gibt es nicht mehr.",
          "**Unsignierte Pakete.** Das [Handbuch](https://docs.digikam.org/en/getting_started/installation.html) bezeichnet Windows-Installer und macOS-Paket als nicht signiert; laut Download-Seite sind die Dateien mit GnuPG signiert, prüfen Sie dies bei Bedarf.",
          "**Vorher sichern.** Das Handbuch rät, die Datenbankdateien vor einem großen Versionssprung zu sichern.",
          "**GPU-Probleme behoben, nicht ausgeschlossen.** Die Notizen zu 9.2.0 nennen Korrekturen bei Gesichtserkennung und Nvidia-Beschleunigung."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "Was ist digiKam?",
        "content": [
          "**digiKam importiert Fotos, RAW-Dateien und Videos von Kameras und Speichern, legt sie in Alben ab und lässt Sie sie verschlagworten, bewerten, durchsuchen und bearbeiten.** Die Daten liegen in SQLite, MariaDB oder PostgreSQL; PostgreSQL wird laut Ankündigung für 9.3.0 noch erprobt.",
          "Version 9.2.0 bringt eine Suche in natürlicher Sprache: Ein kleines Sprachmodell, lokal über llama.cpp, macht aus einer Anfrage wie Fotos aus Paris mit fünf Sternen Suchregeln. Neu sind auch Export und Import mit einem selbst gehosteten Immich-Server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**digiKam ist ein kostenloser Download von der Projektwebsite; ein Konto ist nicht nötig.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Installer, Windows ab 10 (64 Bit)](https://www.digikam.org/download/)"
          },
          {
            "Option": "macOS",
            "So erhalten Sie es": "[Paket für Apple Silicon oder Intel](https://www.digikam.org/download/)"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "Die Download-Seite bietet auch wöchentliche Vorabversionen zum Testen; für die Hauptbibliothek die stabile Version nutzen."
      },
      "setup": {
        "id": "setup",
        "title": "Erste Schritte",
        "content": [
          "**Offizielles Paket installieren, im Startassistenten die Fotos angeben, dann die gewünschten KI-Funktionen einschalten.**"
        ],
        "numberedItems": [
          "Laden Sie das Paket für Ihr System von der [offiziellen Download-Seite](https://www.digikam.org/download/).",
          "Wählen Sie beim ersten Start Fotoordner und Datenbank im [Startassistenten](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "Schalten Sie eine KI-Funktion ein; ihr Modell wird bei Bedarf geladen ([Funktionsliste](https://www.digikam.org/about/features/)).",
          "Öffnen Sie den Reiter Suche, tippen Sie Ihre Anfrage und drücken Sie Interpret ([Hinweise zu 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Für die KI-Funktionen sollten Sie 16 GB RAM einplanen.**"
        ],
        "items": [
          "**Arbeitsspeicher:** mindestens 4 GB für normale Fotoarbeit, 8 GB für große Fotos oder Panoramen, 16 GB für KI ([Handbuch](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Prozessor:** Das Handbuch nennt 8 Kerne für KI-Aufgaben wie Gesichter und Auto-Tags.",
          "**Grafik:** Eine Karte mit OpenCL, etwa von Nvidia, wird zur Beschleunigung sehr empfohlen, ist aber nicht Pflicht.",
          "**System:** 64-Bit-Windows 10 oder neuer, macOS 11.3 oder neuer oder Linux. Für die Datenbank nennt das Handbuch SSDs als beste Wahl."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Alle KI-Modelle sind optionale Downloads, die auf Ihrem Rechner laufen.**"
        ],
        "items": [
          "**Suche in normaler Sprache:** ein kleines Sprachmodell über llama.cpp; nach dem Download ist kein Internet nötig.",
          "**Gesichter, Auto-Tags, Qualität und Drehung:** Deep-Learning-Modelle mit OpenCV, auf Wunsch mit Grafikkarte.",
          "**Eigene Modelle:** Es sind die von digiKam angebotenen Modelle; die gelesenen Seiten beschreiben keinen Austausch."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "KI-Funktionen und Anforderungen",
        "content": [
          "**Laut Projekt:**"
        ],
        "items": [
          "**Gesichter.** Erkennung und Wiedererkennung von Personen sowie automatische Rote-Augen-Korrektur.",
          "**Schlagwörter und Qualität.** Auto-Tags erzeugt Stichwörter, die Ästhetik-Erkennung vergibt Auswahlmarken.",
          "**Stapelverarbeitung.** Wartungswerkzeug und Warteschlange führen die KI-Schritte im Hintergrund aus.",
          "**Prozessor.** Das Handbuch nennt 8 Kerne für KI und empfiehlt ein OpenCL-Gerät, etwa eine Nvidia-Karte.",
          "**Modell-Download.** Das Modell für die Sprachsuche ist etwa 1,1 GB groß und wird einmalig von KDE-Servern geladen ([Handbuch](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Tippen Sie, was Sie suchen; digiKam zeigt vor dem Start, wie es die Anfrage gelesen hat.** Beispiele aus der [Ankündigung zu 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/):"
        ],
        "items": [
          "„photos from Paris rated 5 stars“ (Fotos aus Paris mit 5 Sternen)",
          "„landscape photos with red labels taken last summer“ (Landschaften mit roten Markierungen vom letzten Sommer)",
          "„videos longer than five minutes“ (Videos über fünf Minuten)",
          "Heraus kommt eine normale erweiterte Suche, die Sie anpassen können. Bei einer Anfrage in anderer Sprache aktivieren Sie „Translate my query to English first“ ([Handbuch](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Wo Ihre Fotos bleiben",
        "content": [
          "**Laut Funktionsliste laufen alle Deep-Learning-Modelle nur auf Ihrem Rechner, ohne Cloud-Daten.** Die Ankündigung zu 9.2.0 sagt, bei der Sprachsuche verlassen Fotos und Anfragen das Gerät nicht, und nach dem Modell-Download sei kein Internet nötig. Daten verlassen den Rechner bei Export-Plugins, entfernter Datenbank oder Netzspeicher."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das Markieren fremder Gesichter kann je nach Nutzung datenschutzrechtlich eingeschränkt sein, etwa bei beruflichen Sammlungen; dies ist keine Rechtsberatung."
          }
        ],
        "items": [
          "Die Übersetzung nicht englischer Anfragen ist eine eigene Option; der [Entwicklerbericht](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) nennt dafür eine Komponente DOnlineTranslator. Gehen Sie davon aus, dass übersetzter Text den Rechner verlassen kann."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Vor einem großen Update sichern und die Hinweise lesen.**"
        ],
        "items": [
          "**Mit MySQL-Datenbank aktualisieren:** 9.2.0 streicht MySQL; wechseln Sie vorher zu MariaDB ([Datenbank-Handbuch](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**Ohne Sicherung aktualisieren:** Sichern Sie vor einem großen Versionssprung die Datenbankdateien ([Handbuch](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap oder Flatpak ohne Rechte:** Kamera, Datenträger und Netzwerk freigeben, sonst funktioniert die App nicht richtig ([Handbuch](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Ordner außerhalb von Fotos unter macOS:** Erlauben Sie Festplattenvollzugriff, wenn Ihre Sammlung woanders liegt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Plattformen": "Selbst gehosteter Server",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Handy-Backup und Web-Galerie"
          },
          {
            "Werkzeug": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Plattformen": "Selbst gehosteter Server",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Hauptunterschied": "Web-Bibliothek mit Bezahlstufen"
          },
          {
            "Werkzeug": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Web-Bibliothek mit lokaler KI"
          }
        ],
        "note": "digiKam für Desktop-Katalog und Bearbeitung; ein Server-Werkzeug, wenn Handys und mehrere Personen zugreifen sollen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist digiKam sicher?",
            "a": "Es ist Open-Source-Software aus der KDE-Gemeinschaft, die KI-Modelle laufen laut Projekt nur auf Ihrem Rechner, und die Downloads sind mit GnuPG signiert. Laut Handbuch sind Windows-Installer und macOS-Paket nicht für das Betriebssystem signiert: Laden Sie nur von der offiziellen Seite und prüfen Sie bei Bedarf die Signatur."
          },
          {
            "q": "Arbeitet digiKam mit Immich zusammen?",
            "a": "Ja. Version 9.2.0 bringt ein Plugin für Export und Import mit einem selbst gehosteten Immich-Server."
          },
          {
            "q": "Kann ich auf Deutsch suchen?",
            "a": "Bei einer Anfrage in anderer Sprache aktivieren Sie „Translate my query to English first“ ([Handbuch](https://docs.digikam.org/en/left_sidebar/search_view.html)). Die Übersetzung nicht englischer Anfragen ist eine eigene Option; der [Entwicklerbericht](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) nennt dafür eine Komponente DOnlineTranslator. Gehen Sie davon aus, dass übersetzter Text den Rechner verlassen kann."
          },
          {
            "q": "Wann kommt die nächste Version?",
            "a": "Das Team plant eine Wartungsversion für Frühjahr 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "digiKam passt zu allen, die einen kostenlosen Desktop-Katalog mit Editor und KI-Verschlagwortung auf eigener Hardware wollen. Weniger geeignet bei unter 16 GB RAM, wenn die KI wichtig ist, oder wenn vom Betriebssystem signierte Installer (laut Handbuch nicht signiert) oder Handy-Backup nötig sind."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von digiKam](https://www.digikam.org/)",
          "[Ankündigung digiKam 9.2.0, 29. November 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[Download-Seite](https://www.digikam.org/download/)",
          "[Funktionsliste](https://www.digikam.org/about/features/)",
          "[Installationshandbuch](https://docs.digikam.org/en/getting_started/installation.html)",
          "[Quellcode-Repository](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Immich](/de/power-local-llm/immich-review) — selbst gehosteter Fotoserver mit Mobil-Apps.",
          "[PhotoPrism](/de/power-local-llm/photoprism-review) — Web-Fotobibliothek.",
          "[LibrePhotos](/de/power-local-llm/librephotos-review) — selbst gehostete Bibliothek mit lokaler KI.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKam Review : cherchez vos photos en langage courant",
    "seoTitle": "digiKam Review : cherchez vos photos en langage courant",
    "intro": "[digiKam](https://www.digikam.org/) est un gestionnaire de photos libre et gratuit pour Linux, Windows et macOS, avec des outils d’IA facultatifs qui tournent sur votre ordinateur. La version actuelle est la 9.2.0, annoncée le 29 novembre 2026 ; le [dépôt du code](https://invent.kde.org/graphics/digikam) montre des commits du 1er janvier 2027. Cette fiche s’appuie sur le site, le manuel et le dépôt du projet, lus le 1er janvier 2027.",
    "metaDescription": "digiKam est libre et gratuit : tapez une demande en langage courant, un petit modèle sur votre ordinateur construit la recherche. Réglages et matériel.",
    "twitterDescription": "Gestionnaire de photos gratuit qui transforme une phrase en recherche sur votre ordinateur.",
    "audience": "Photographes sous Windows, macOS ou Linux qui veulent classer une photothèque locale avec l’IA et connaître la configuration requise.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis digiKam",
    "targetKeywords": [
      "digikam avis",
      "digikam reconnaissance faciale",
      "digikam ia",
      "digikam configuration requise",
      "digikam vs immich",
      "digikam recherche en langage naturel"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**Avec digiKam, vous cherchez dans votre photothèque en langage courant : depuis la version 9.2.0, un petit modèle de langue sur votre ordinateur transforme « photos de Paris notées 5 étoiles » en recherche.** Ce gestionnaire de photos libre et gratuit pour Linux, Windows et macOS reconnaît aussi les visages et propose des mots-clés.",
    "quickAnswerTop": {
      "fr": {
        "question": "digiKam peut-il chercher des photos avec une IA locale ?",
        "answer": "Oui. Depuis la version 9.2.0, vous écrivez en langage courant et un modèle d’environ 1,1 GB, exécuté sur votre ordinateur, construit une recherche ordinaire. Selon le manuel, requêtes et photos ne sont envoyées nulle part ; les autres langues passent par une option de traduction séparée.",
        "bullets": [
          "Gratuit sous GPL-2.0-or-later.",
          "Installateurs pour Windows 10 ou plus récent, macOS 11.3 ou plus récent et un AppImage Linux.",
          "Version 9.2.0 ; code modifié le 1er janvier 2027."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que digiKam ?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Bien démarrer",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions d’IA et configuration",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Où restent vos photos",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "digiKam est un gestionnaire de photos libre avec une IA locale facultative pour visages, mots-clés, qualité d’image et recherche."
          },
          {
            "type": "plain-terms",
            "text": "Il classe vos images sur votre ordinateur et peut les trier selon les personnes et les objets sans les envoyer en ligne."
          }
        ],
        "items": [
          "Prix : gratuit et libre.",
          "IA : détection et reconnaissance de visages, mots-clés automatiques, labels de qualité, rotation automatique et recherche en langage naturel.",
          "Matériel : 16 Go de RAM pour l’IA selon le manuel, idéalement avec OpenCL.",
          "Mise à jour : la 9.2.0 abandonne MySQL et les paquets Qt5."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site de digiKam, l’annonce 9.2.0, le manuel et le dépôt, lus le 1er janvier 2027. PromptQuorum n’a pas pris digiKam en main."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Les utilisateurs de MySQL doivent migrer.** La 9.2.0 abandonne MySQL au profit de MariaDB ; l’annonce recommande de migrer la base.",
          "**Anciens Mac.** Les paquets macOS exigent désormais 11.3 ou plus et aucun paquet Qt5 n’est publié.",
          "**Paquets non signés.** Le [manuel](https://docs.digikam.org/en/getting_started/installation.html) décrit l’installateur Windows et le paquet macOS comme non signés ; la page de téléchargement indique des signatures GnuPG, à vérifier si cela compte pour vous.",
          "**Sauvegardez d’abord.** Le manuel conseille de sauvegarder la base avant un changement de version majeure.",
          "**Bugs GPU corrigés, pas exclus.** Les notes de la 9.2.0 listent des correctifs de reconnaissance faciale et d’accélération Nvidia."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "Qu’est-ce que digiKam ?",
        "content": [
          "**digiKam importe photos, fichiers RAW et vidéos depuis appareils et supports, les range en albums et permet de les étiqueter, noter, rechercher et retoucher.** Les informations sont stockées dans SQLite, MariaDB ou PostgreSQL ; selon l’annonce, PostgreSQL est encore en test pour la 9.3.0.",
          "La 9.2.0 ajoute la recherche en langage naturel : un petit modèle de langue exécuté localement avec llama.cpp transforme une demande comme photos de Paris notées cinq étoiles en critères. Elle ajoute aussi l’export et l’import avec un serveur Immich auto-hébergé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**digiKam se télécharge gratuitement sur le site du projet, sans compte.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur, Windows 10 ou plus (64 bits)](https://www.digikam.org/download/)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "[Paquet Apple Silicon ou Intel](https://www.digikam.org/download/)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "La page de téléchargement propose aussi des préversions hebdomadaires de test ; pour votre photothèque principale, prenez la version stable."
      },
      "setup": {
        "id": "setup",
        "title": "Bien démarrer",
        "content": [
          "**Installez le paquet officiel, indiquez vos photos à l’assistant de démarrage, puis activez les fonctions d’IA voulues.**"
        ],
        "numberedItems": [
          "Téléchargez le paquet pour votre système sur la [page officielle](https://www.digikam.org/download/).",
          "Au premier lancement, choisissez le dossier de photos et la base dans l’[assistant](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "Activez une fonction d’IA ; son modèle est téléchargé à la demande ([liste des fonctions](https://www.digikam.org/about/features/)).",
          "Ouvrez l’onglet de recherche, tapez votre demande et appuyez sur Interpret ([notes 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Comptez 16 GB de RAM pour les fonctions d’IA.**"
        ],
        "items": [
          "**Mémoire :** au moins 4 GB pour la photo courante, 8 GB pour les grandes images ou panoramas, 16 GB pour l’IA ([manuel](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Processeur :** le manuel indique 8 cœurs pour les usages d’IA comme les visages et les mots-clés automatiques.",
          "**Graphique :** une carte compatible OpenCL, par exemple Nvidia, est fortement recommandée pour accélérer l’IA, sans être obligatoire.",
          "**Système :** Windows 10 64 bits ou plus récent, macOS 11.3 ou plus récent, ou Linux. Le manuel préfère un SSD pour la base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Tous les modèles d’IA sont des téléchargements facultatifs qui tournent sur votre ordinateur.**"
        ],
        "items": [
          "**Recherche en langage courant :** un petit modèle de langue via llama.cpp ; plus besoin d’internet après le téléchargement.",
          "**Visages, mots-clés, qualité et rotation :** des modèles d’apprentissage profond avec OpenCV, accélérables par la carte graphique.",
          "**Vos propres modèles :** ce sont les modèles proposés par digiKam ; les pages lues ne décrivent pas de remplacement."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions d’IA et configuration",
        "content": [
          "**Selon le projet :**"
        ],
        "items": [
          "**Visages.** Détection et reconnaissance des personnes, plus correction automatique des yeux rouges.",
          "**Mots-clés et qualité.** Auto-Tags génère des mots-clés, la détection esthétique attribue des labels de sélection.",
          "**Traitement par lots.** L’outil de maintenance et la file de traitement exécutent l’IA en arrière-plan.",
          "**Processeur.** Le manuel cite 8 cœurs pour l’IA et recommande un appareil OpenCL, comme une carte Nvidia.",
          "**Téléchargement du modèle.** Le modèle de recherche en langage courant pèse environ 1,1 GB, pris une fois sur les serveurs de KDE ([manuel](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Écrivez ce que vous cherchez ; digiKam montre sa lecture avant de lancer.** Exemples de l’[annonce 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/) :"
        ],
        "items": [
          "« photos from Paris rated 5 stars » (photos de Paris notées 5 étoiles)",
          "« landscape photos with red labels taken last summer » (paysages à étiquette rouge de l’été dernier)",
          "« videos longer than five minutes » (vidéos de plus de cinq minutes)",
          "Le résultat est une recherche avancée normale, modifiable. Pour une demande dans une autre langue, cochez « Translate my query to English first » ([manuel](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Où restent vos photos",
        "content": [
          "**Selon la liste des fonctions, tous les modèles s’exécutent uniquement sur votre ordinateur, sans données dans le cloud.** L’annonce de la 9.2.0 précise que, pour la recherche en langage naturel, photos et requêtes ne quittent pas la machine et qu’aucun Internet n’est requis après le téléchargement du modèle. Des données sortent avec les modules d’export, une base distante ou un stockage réseau."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Identifier les visages d’autrui peut être encadré par le droit à la vie privée selon l’usage, par exemple professionnel ; ceci n’est pas un conseil juridique."
          }
        ],
        "items": [
          "La traduction d’une demande non anglaise est une option à part ; le [rapport du développeur](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) cite un composant DOnlineTranslator : considérez que le texte traduit peut quitter votre ordinateur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**Sauvegardez et lisez les notes avant une mise à jour majeure.**"
        ],
        "items": [
          "**Mettre à jour avec une base MySQL :** la 9.2.0 abandonne MySQL ; passez d’abord à MariaDB ([manuel des bases](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**Sauter la sauvegarde :** copiez les fichiers de base avant un changement de version majeur ([manuel](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap ou Flatpak sans autorisations :** accordez l’accès à l’appareil photo, au disque et au réseau, sinon l’application fonctionne mal ([manuel](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Dossiers hors de Photos sous macOS :** autorisez l’accès complet au disque si votre collection est ailleurs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "Plateformes": "Serveur auto-hébergé",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Sauvegarde mobile et galerie web"
          },
          {
            "Outil": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "Plateformes": "Serveur auto-hébergé",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence clé": "Photothèque web avec offres payantes"
          },
          {
            "Outil": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Photothèque web avec IA locale"
          }
        ],
        "note": "Choisissez digiKam pour un catalogue et un éditeur de bureau ; un serveur si téléphones et plusieurs personnes doivent y accéder."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "digiKam est-il sûr ?",
            "a": "C’est un logiciel libre de la communauté KDE ; selon le projet, ses modèles d’IA tournent uniquement sur votre ordinateur, et les fichiers téléchargés sont signés avec GnuPG. Le manuel indique que l’installateur Windows et le paquet macOS ne sont pas signés pour le système : téléchargez depuis la page officielle et vérifiez la signature si cela compte pour vous."
          },
          {
            "q": "digiKam fonctionne-t-il avec Immich ?",
            "a": "Oui. La 9.2.0 ajoute un module d’export et d’import avec un serveur Immich auto-hébergé."
          },
          {
            "q": "Puis-je chercher en français ?",
            "a": "Pour une demande dans une autre langue, cochez « Translate my query to English first » ([manuel](https://docs.digikam.org/en/left_sidebar/search_view.html)). La traduction d’une demande non anglaise est une option à part ; le [rapport du développeur](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) cite un composant DOnlineTranslator : considérez que le texte traduit peut quitter votre ordinateur."
          },
          {
            "q": "Quand sort la prochaine version ?",
            "a": "L’équipe prévoit une version de maintenance au printemps 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "digiKam convient à qui veut un catalogue de bureau gratuit, un éditeur et l’étiquetage par IA sur son propre matériel. Moins adapté sous 16 Go de RAM si l’IA compte, ou si vous exigez des installateurs signés pour le système (le manuel les décrit comme non signés) ou une sauvegarde pensée pour le mobile."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de digiKam](https://www.digikam.org/)",
          "[Annonce digiKam 9.2.0, 29 novembre 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[Page de téléchargement](https://www.digikam.org/download/)",
          "[Liste des fonctions](https://www.digikam.org/about/features/)",
          "[Manuel d’installation](https://docs.digikam.org/en/getting_started/installation.html)",
          "[Dépôt du code source](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Immich](/fr/power-local-llm/immich-review) — serveur photo auto-hébergé avec applications mobiles.",
          "[PhotoPrism](/fr/power-local-llm/photoprism-review) — photothèque web.",
          "[LibrePhotos](/fr/power-local-llm/librephotos-review) — photothèque auto-hébergée avec IA locale.",
          "[Répertoire des logiciels d’IA locale](/fr/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKam Review: busca tus fotos con palabras normales",
    "seoTitle": "digiKam Review: busca tus fotos con palabras normales",
    "intro": "[digiKam](https://www.digikam.org/) es un gestor de fotos gratuito y de código abierto para Linux, Windows y macOS con herramientas de IA opcionales que se ejecutan en tu equipo. La versión actual es la 9.2.0, anunciada el 29 de noviembre de 2026, y el [repositorio del código](https://invent.kde.org/graphics/digikam) muestra cambios del 1 de enero de 2027. Esta reseña se basa en la web, el manual y el repositorio del proyecto, leídos el 1 de enero de 2027.",
    "metaDescription": "digiKam es gratuito y de código abierto: escribe lo que buscas y un modelo pequeño en tu equipo crea la búsqueda de fotos. Instalación y requisitos.",
    "twitterDescription": "Gestor de fotos gratuito que convierte una frase en una búsqueda en tu propio equipo.",
    "audience": "Fotógrafos en Windows, macOS o Linux que quieren organizar una fototeca local con IA y conocer antes los requisitos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de digiKam",
    "targetKeywords": [
      "digikam opiniones",
      "digikam reconocimiento facial",
      "digikam ia",
      "digikam requisitos",
      "digikam vs immich",
      "digikam búsqueda en lenguaje natural"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**Con digiKam buscas en tu fototeca con palabras normales: desde la versión 9.2.0, un pequeño modelo de lenguaje en tu equipo convierte «fotos de París con 5 estrellas» en una búsqueda.** Este gestor de fotos gratuito y de código abierto para Linux, Windows y macOS también reconoce caras y sugiere etiquetas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede digiKam buscar fotos con IA local?",
        "answer": "Sí. Desde la versión 9.2.0 escribes lo que buscas y un modelo de unos 1,1 GB, ejecutado en tu equipo, crea una búsqueda corriente. Según el manual, las consultas y las fotos no se envían a ningún sitio; otros idiomas usan una opción de traducción aparte.",
        "bullets": [
          "Gratis con licencia GPL-2.0-or-later.",
          "Instaladores para Windows 10 o posterior, macOS 11.3 o posterior y un AppImage para Linux.",
          "Versión 9.2.0; código modificado el 1 de enero de 2027."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es digiKam?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Primeros pasos",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones de IA y requisitos",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Dónde quedan tus fotos",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "digiKam es un gestor de fotos de código abierto con IA local opcional para caras, etiquetas, calidad de imagen y búsqueda."
          },
          {
            "type": "plain-terms",
            "text": "Ordena tus fotos en tu propio ordenador y puede clasificarlas por personas y contenido sin subirlas a internet."
          }
        ],
        "items": [
          "Precio: gratis y de código abierto.",
          "IA: detección y reconocimiento de caras, etiquetas automáticas, marcas de calidad, giro automático y búsqueda en lenguaje natural.",
          "Hardware: 16 GB de RAM para IA según el manual, idealmente con OpenCL.",
          "Actualización: la 9.2.0 elimina MySQL y los paquetes Qt5."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web de digiKam, el anuncio de la 9.2.0, el manual y el repositorio, leídos el 1 de enero de 2027. PromptQuorum no ha probado digiKam de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Quien use MySQL debe migrar.** La 9.2.0 deja MySQL en favor de MariaDB y el anuncio recomienda migrar la base de datos.",
          "**Mac antiguos.** Los paquetes para macOS exigen ahora 11.3 o posterior y no se publica paquete Qt5.",
          "**Paquetes sin firma.** El [manual](https://docs.digikam.org/en/getting_started/installation.html) describe el instalador de Windows y el paquete de macOS como no firmados; la página de descarga habla de firmas GnuPG, compruébalas si te importa.",
          "**Haz copia antes.** El manual aconseja guardar los archivos de la base de datos antes de cambiar de versión mayor.",
          "**Fallos de GPU corregidos, no descartados.** Las notas de la 9.2.0 citan arreglos en reconocimiento facial y aceleración Nvidia."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "¿Qué es digiKam?",
        "content": [
          "**digiKam importa fotos, archivos RAW y vídeos desde cámaras y unidades, los organiza en álbumes y permite etiquetarlos, puntuarlos, buscarlos y editarlos.** Guarda la información en SQLite, MariaDB o PostgreSQL; según el anuncio, PostgreSQL sigue en pruebas para la 9.3.0.",
          "La 9.2.0 añade búsqueda en lenguaje natural: un modelo de lenguaje pequeño que corre en local con llama.cpp convierte una petición como fotos de París con cinco estrellas en reglas de búsqueda. También permite exportar e importar con un servidor Immich propio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**digiKam se descarga gratis desde la web del proyecto, sin cuenta.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador, Windows 10 o posterior (64 bits)](https://www.digikam.org/download/)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[Paquete para Apple Silicon o Intel](https://www.digikam.org/download/)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "La página de descargas ofrece además versiones semanales de prueba; para tu fototeca principal usa la versión estable."
      },
      "setup": {
        "id": "setup",
        "title": "Primeros pasos",
        "content": [
          "**Instala el paquete oficial, indica tus fotos al asistente inicial y activa las funciones de IA que quieras.**"
        ],
        "numberedItems": [
          "Descarga el paquete para tu sistema desde la [página oficial](https://www.digikam.org/download/).",
          "En el primer arranque, elige la carpeta de fotos y la base de datos en el [asistente](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "Activa una función de IA; su modelo se descarga cuando hace falta ([lista de funciones](https://www.digikam.org/about/features/)).",
          "Abre la pestaña de búsqueda, escribe tu petición y pulsa Interpret ([notas de la 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Cuenta con 16 GB de RAM si quieres las funciones de IA.**"
        ],
        "items": [
          "**Memoria:** al menos 4 GB para fotografía normal, 8 GB para fotos grandes o panorámicas, 16 GB para IA ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Procesador:** el manual indica 8 núcleos para usos de IA como caras y etiquetas automáticas.",
          "**Gráficos:** se recomienda mucho una tarjeta con OpenCL, como las de Nvidia, para acelerar la IA, aunque no es obligatoria.",
          "**Sistema:** Windows 10 de 64 bits o posterior, macOS 11.3 o posterior, o Linux. El manual prefiere SSD para la base de datos."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Todos los modelos de IA son descargas opcionales que se ejecutan en tu equipo.**"
        ],
        "items": [
          "**Búsqueda en lenguaje normal:** un modelo de lenguaje pequeño con llama.cpp; tras descargarlo no hace falta internet.",
          "**Caras, etiquetas, calidad y giro:** modelos de aprendizaje profundo con OpenCV, con aceleración gráfica opcional.",
          "**Modelos propios:** son los que ofrece digiKam; las páginas leídas no describen cómo sustituirlos."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones de IA y requisitos",
        "content": [
          "**Según el proyecto:**"
        ],
        "items": [
          "**Caras.** Detección y reconocimiento de personas, y corrección automática de ojos rojos.",
          "**Etiquetas y calidad.** Auto-Tags genera palabras clave y la detección estética asigna marcas de selección.",
          "**Por lotes.** La herramienta de mantenimiento y la cola ejecutan la IA en segundo plano.",
          "**Procesador.** El manual cita 8 núcleos para IA y recomienda un dispositivo OpenCL, como una tarjeta Nvidia.",
          "**Descarga del modelo.** El modelo de búsqueda en lenguaje normal ocupa cerca de 1,1 GB y se descarga una vez desde los servidores de KDE ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**Escribe lo que buscas; digiKam muestra cómo lo ha entendido antes de ejecutar.** Ejemplos del [anuncio de la 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/):"
        ],
        "items": [
          "«photos from Paris rated 5 stars» (fotos de París con 5 estrellas)",
          "«landscape photos with red labels taken last summer» (paisajes con etiqueta roja del verano pasado)",
          "«videos longer than five minutes» (vídeos de más de cinco minutos)",
          "El resultado es una búsqueda avanzada normal que puedes ajustar. Para pedir en otro idioma, marca «Translate my query to English first» ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dónde quedan tus fotos",
        "content": [
          "**Según la lista de funciones, todos los modelos se ejecutan solo en tu ordenador, sin datos en la nube.** El anuncio de la 9.2.0 dice que en la búsqueda por lenguaje natural las fotos y consultas no salen del equipo y que no hace falta internet tras descargar el modelo. Sí salen datos con complementos de exportación, base de datos remota o almacenamiento en red."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Etiquetar caras de otras personas puede estar limitado por la ley de privacidad según el uso, por ejemplo laboral; esto no es asesoramiento legal."
          }
        ],
        "items": [
          "Traducir una petición que no está en inglés es una opción aparte; el [informe del desarrollador](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) menciona un componente DOnlineTranslator, así que cuenta con que el texto traducido puede salir de tu equipo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Haz copia y lee las notas antes de una actualización mayor.**"
        ],
        "items": [
          "**Actualizar con una base MySQL:** la 9.2.0 elimina MySQL; pasa antes a MariaDB ([manual de bases de datos](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**Saltarse la copia:** guarda los archivos de base de datos antes de un cambio de versión mayor ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap o Flatpak sin permisos:** concede acceso a cámara, disco y red, o la aplicación no funcionará bien ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Carpetas fuera de Fotos en macOS:** permite el acceso total al disco si tu colección está en otro sitio."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Plataformas": "Servidor propio",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Copia desde el móvil y galería web"
          },
          {
            "Herramienta": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Plataformas": "Servidor propio",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia clave": "Fototeca web con planes de pago"
          },
          {
            "Herramienta": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Fototeca web con IA local"
          }
        ],
        "note": "Elige digiKam para catálogo y editor de escritorio; un servidor si teléfonos y varias personas deben acceder."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro digiKam?",
            "a": "Es software de código abierto de la comunidad KDE; según el proyecto, sus modelos de IA se ejecutan solo en tu equipo, y los archivos de descarga van firmados con GnuPG. El manual indica que el instalador de Windows y el paquete de macOS no están firmados para el sistema: descarga solo de la página oficial y verifica la firma si te importa."
          },
          {
            "q": "¿digiKam funciona con Immich?",
            "a": "Sí. La 9.2.0 añade un complemento para exportar e importar con un servidor Immich propio."
          },
          {
            "q": "¿Puedo buscar en español?",
            "a": "Para pedir en otro idioma, marca «Translate my query to English first» ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html)). Traducir una petición que no está en inglés es una opción aparte; el [informe del desarrollador](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) menciona un componente DOnlineTranslator, así que cuenta con que el texto traducido puede salir de tu equipo."
          },
          {
            "q": "¿Cuándo llega la próxima versión?",
            "a": "El equipo prevé una versión de mantenimiento en la primavera de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "digiKam encaja si quieres un catálogo de escritorio gratuito, un editor y etiquetado con IA en tu propio hardware. Encaja peor con menos de 16 GB de RAM si dependes de la IA, o si necesitas instaladores firmados para el sistema (el manual los describe como no firmados) o copia pensada para el móvil."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de digiKam](https://www.digikam.org/)",
          "[Anuncio de digiKam 9.2.0, 29 de noviembre de 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[Página de descargas](https://www.digikam.org/download/)",
          "[Lista de funciones](https://www.digikam.org/about/features/)",
          "[Manual de instalación](https://docs.digikam.org/en/getting_started/installation.html)",
          "[Repositorio de código](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Immich](/es/power-local-llm/immich-review) — servidor de fotos propio con apps móviles.",
          "[PhotoPrism](/es/power-local-llm/photoprism-review) — fototeca web.",
          "[LibrePhotos](/es/power-local-llm/librephotos-review) — fototeca propia con IA local.",
          "[Directorio de software de IA local](/es/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKam Review: busque suas fotos com palavras comuns",
    "seoTitle": "digiKam Review: busque suas fotos com palavras comuns",
    "intro": "O [digiKam](https://www.digikam.org/) é um gerenciador de fotos grátis e de código aberto para Linux, Windows e macOS com ferramentas de IA opcionais que rodam no seu computador. A versão atual é a 9.2.0, anunciada em 29 de novembro de 2026, e o [repositório do código](https://invent.kde.org/graphics/digikam) mostra commits de 1º de janeiro de 2027. Esta análise se baseia no site, no manual e no repositório do projeto, lidos em 1º de janeiro de 2027.",
    "metaDescription": "O digiKam é grátis e de código aberto: escreva o que procura e um modelo pequeno no seu computador monta a busca de fotos. Instalação e requisitos.",
    "twitterDescription": "Gerenciador de fotos grátis que transforma uma frase em busca no seu próprio computador.",
    "audience": "Fotógrafos em Windows, macOS ou Linux que querem organizar um acervo local com IA e conhecer antes os requisitos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do digiKam",
    "targetKeywords": [
      "digikam análise",
      "digikam reconhecimento facial",
      "digikam ia",
      "digikam requisitos",
      "digikam vs immich",
      "digikam busca em linguagem natural"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**Com o digiKam você busca no acervo de fotos com palavras comuns: desde a versão 9.2.0, um pequeno modelo de linguagem no seu computador transforma “fotos de Paris com 5 estrelas” em uma busca.** Este gerenciador de fotos grátis e de código aberto para Linux, Windows e macOS também reconhece rostos e sugere marcadores.",
    "quickAnswerTop": {
      "pt": {
        "question": "O digiKam busca fotos com IA local?",
        "answer": "Sim. Desde a versão 9.2.0 você escreve o pedido e um modelo de cerca de 1,1 GB, rodando no seu computador, monta uma busca normal. Segundo o manual, consultas e fotos não são enviadas a lugar nenhum; outros idiomas usam uma opção de tradução separada.",
        "bullets": [
          "Grátis sob GPL-2.0-or-later.",
          "Instaladores para Windows 10 ou mais novo, macOS 11.3 ou mais novo e um AppImage para Linux.",
          "Versão 9.2.0; código alterado em 1º de janeiro de 2027."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o digiKam?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Primeiros passos",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos de IA e requisitos",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Onde ficam suas fotos",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
        "label": "Leia também",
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
            "text": "digiKam é um gerenciador de fotos de código aberto com IA local opcional para rostos, marcadores, qualidade de imagem e busca."
          },
          {
            "type": "plain-terms",
            "text": "Organiza suas fotos no próprio computador e pode classificá-las por pessoas e conteúdo sem enviá-las para a internet."
          }
        ],
        "items": [
          "Preço: grátis e de código aberto.",
          "IA: detecção e reconhecimento de rostos, marcadores automáticos, rótulos de qualidade, rotação automática e busca em linguagem natural.",
          "Hardware: 16 GB de RAM para IA segundo o manual, de preferência com OpenCL.",
          "Atualização: a 9.2.0 remove o MySQL e os pacotes Qt5."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site do digiKam, no anúncio da 9.2.0, no manual e no repositório, lidos em 1º de janeiro de 2027. O PromptQuorum não testou o digiKam na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Quem usa MySQL precisa migrar.** A 9.2.0 troca o MySQL pelo MariaDB e o anúncio recomenda migrar o banco de dados.",
          "**Macs antigos.** Os pacotes para macOS agora exigem 11.3 ou superior e não há pacote Qt5.",
          "**Pacotes sem assinatura.** O [manual](https://docs.digikam.org/en/getting_started/installation.html) descreve o instalador do Windows e o pacote do macOS como não assinados; a página de download fala em assinaturas GnuPG, verifique se isso importa para você.",
          "**Faça backup antes.** O manual orienta guardar os arquivos do banco antes de mudar de versão principal.",
          "**Falhas de GPU corrigidas, não descartadas.** As notas da 9.2.0 citam correções no reconhecimento facial e na aceleração Nvidia."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "O que é o digiKam?",
        "content": [
          "**digiKam importa fotos, arquivos RAW e vídeos de câmeras e unidades, organiza em álbuns e permite marcar, avaliar, buscar e editar.** As informações ficam em SQLite, MariaDB ou PostgreSQL; segundo o anúncio, o PostgreSQL ainda está em testes para a 9.3.0.",
          "A 9.2.0 traz busca em linguagem natural: um modelo de linguagem pequeno rodando localmente com llama.cpp transforma um pedido como fotos de Paris com cinco estrelas em regras de busca. Também exporta e importa com um servidor Immich próprio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O digiKam é baixado de graça no site do projeto, sem conta.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador, Windows 10 ou superior (64 bits)](https://www.digikam.org/download/)"
          },
          {
            "Opção": "macOS",
            "Como obter": "[Pacote para Apple Silicon ou Intel](https://www.digikam.org/download/)"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "Opção": "Site",
            "Como obter": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "A página de download também oferece versões semanais de teste; para o acervo principal, use a versão estável."
      },
      "setup": {
        "id": "setup",
        "title": "Primeiros passos",
        "content": [
          "**Instale o pacote oficial, aponte o assistente inicial para suas fotos e ative os recursos de IA que quiser.**"
        ],
        "numberedItems": [
          "Baixe o pacote do seu sistema na [página oficial](https://www.digikam.org/download/).",
          "Na primeira abertura, escolha a pasta de fotos e o banco de dados no [assistente](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "Ative um recurso de IA; o modelo é baixado sob demanda ([lista de recursos](https://www.digikam.org/about/features/)).",
          "Abra a aba de busca, escreva o pedido e clique em Interpret ([notas da 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Conte com 16 GB de RAM se quiser os recursos de IA.**"
        ],
        "items": [
          "**Memória:** pelo menos 4 GB para fotografia comum, 8 GB para fotos grandes ou panoramas, 16 GB para IA ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Processador:** o manual indica 8 núcleos para usos de IA como rostos e marcadores automáticos.",
          "**Vídeo:** uma placa com OpenCL, como as da Nvidia, é muito recomendada para acelerar a IA, mas não obrigatória.",
          "**Sistema:** Windows 10 de 64 bits ou mais novo, macOS 11.3 ou mais novo, ou Linux. O manual prefere SSD para o banco de dados."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Todos os modelos de IA são downloads opcionais que rodam no seu computador.**"
        ],
        "items": [
          "**Busca em linguagem comum:** um modelo de linguagem pequeno via llama.cpp; depois de baixado, dispensa internet.",
          "**Rostos, marcadores, qualidade e rotação:** modelos de aprendizado profundo com OpenCV, com aceleração de vídeo opcional.",
          "**Modelos próprios:** são os oferecidos pelo digiKam; as páginas lidas não descrevem a troca."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos de IA e requisitos",
        "content": [
          "**Segundo o projeto:**"
        ],
        "items": [
          "**Rostos.** Detecção e reconhecimento de pessoas, além de correção automática de olhos vermelhos.",
          "**Marcadores e qualidade.** O Auto-Tags gera palavras-chave e a detecção estética atribui rótulos de seleção.",
          "**Em lote.** A ferramenta de manutenção e a fila executam a IA em segundo plano.",
          "**Processador.** O manual cita 8 núcleos para IA e recomenda um dispositivo OpenCL, como uma placa de vídeo Nvidia.",
          "**Download do modelo.** O modelo da busca em linguagem comum tem cerca de 1,1 GB e é baixado uma vez dos servidores do KDE ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**Escreva o que procura; o digiKam mostra como entendeu antes de executar.** Exemplos do [anúncio da 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/):"
        ],
        "items": [
          "“photos from Paris rated 5 stars” (fotos de Paris com 5 estrelas)",
          "“landscape photos with red labels taken last summer” (paisagens com rótulo vermelho do verão passado)",
          "“videos longer than five minutes” (vídeos com mais de cinco minutos)",
          "O resultado é uma busca avançada comum, que você pode ajustar. Para pedir em outro idioma, marque “Translate my query to English first” ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Onde ficam suas fotos",
        "content": [
          "**Segundo a lista de recursos, todos os modelos rodam somente no seu computador, sem dados na nuvem.** O anúncio da 9.2.0 diz que, na busca em linguagem natural, fotos e consultas não saem da máquina e que não é preciso internet depois de baixar o modelo. Dados saem com plugins de exportação, banco remoto ou armazenamento em rede."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Marcar rostos de outras pessoas pode ser restrito pela lei de privacidade conforme o uso, por exemplo profissional; isto não é aconselhamento jurídico."
          }
        ],
        "items": [
          "Traduzir um pedido que não está em inglês é uma opção à parte; o [relatório do desenvolvedor](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) cita um componente DOnlineTranslator, então considere que o texto traduzido pode sair do seu computador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Faça backup e leia as notas antes de uma atualização grande.**"
        ],
        "items": [
          "**Atualizar com banco MySQL:** a 9.2.0 remove o MySQL; migre antes para o MariaDB ([manual do banco](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**Pular o backup:** salve os arquivos do banco antes de uma mudança de versão principal ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap ou Flatpak sem permissões:** libere câmera, disco e rede, ou o programa não funcionará direito ([manual](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Pastas fora de Fotos no macOS:** permita acesso total ao disco se o acervo estiver em outro lugar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Plataformas": "Servidor próprio",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Backup do celular e galeria web"
          },
          {
            "Ferramenta": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Plataformas": "Servidor próprio",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Diferença principal": "Acervo web com planos pagos"
          },
          {
            "Ferramenta": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Acervo web com IA local"
          }
        ],
        "note": "Escolha o digiKam para catálogo e editor no desktop; um servidor se celulares e várias pessoas precisam acessar."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O digiKam é seguro?",
            "a": "É um software de código aberto da comunidade KDE; segundo o projeto, os modelos de IA rodam somente no seu computador, e os arquivos de download são assinados com GnuPG. O manual informa que o instalador do Windows e o pacote do macOS não são assinados para o sistema: baixe apenas da página oficial e verifique a assinatura se isso importar."
          },
          {
            "q": "O digiKam funciona com o Immich?",
            "a": "Sim. A 9.2.0 adiciona um plugin para exportar e importar com um servidor Immich próprio."
          },
          {
            "q": "Posso buscar em português?",
            "a": "Para pedir em outro idioma, marque “Translate my query to English first” ([manual](https://docs.digikam.org/en/left_sidebar/search_view.html)). Traduzir um pedido que não está em inglês é uma opção à parte; o [relatório do desenvolvedor](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) cita um componente DOnlineTranslator, então considere que o texto traduzido pode sair do seu computador."
          },
          {
            "q": "Quando sai a próxima versão?",
            "a": "A equipe prevê uma versão de manutenção para a primavera de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O digiKam serve a quem quer um catálogo de desktop grátis, editor e marcação por IA no próprio hardware. Serve menos com menos de 16 GB de RAM se a IA for essencial, ou se você precisa de instaladores assinados para o sistema (o manual os descreve como não assinados) ou backup pensado para o celular."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do digiKam](https://www.digikam.org/)",
          "[Anúncio do digiKam 9.2.0, 29 de novembro de 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[Página de download](https://www.digikam.org/download/)",
          "[Lista de recursos](https://www.digikam.org/about/features/)",
          "[Manual de instalação](https://docs.digikam.org/en/getting_started/installation.html)",
          "[Repositório de código](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Immich](/pt/power-local-llm/immich-review) — servidor de fotos próprio com apps móveis.",
          "[PhotoPrism](/pt/power-local-llm/photoprism-review) — acervo de fotos web.",
          "[LibrePhotos](/pt/power-local-llm/librephotos-review) — acervo próprio com IA local.",
          "[Diretório de software de IA local](/pt/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKamレビュー：ふだんの言葉で写真を検索",
    "seoTitle": "digiKamレビュー：ふだんの言葉で写真を検索",
    "intro": "[digiKam](https://www.digikam.org/)は、Linux、Windows、macOS向けの無料のオープンソース写真管理ソフトで、PC上で動くAI機能を任意で使えます。現行版は2026年11月29日に発表された9.2.0で、[ソースリポジトリ](https://invent.kde.org/graphics/digikam)には2027年1月1日付のコミットがあります。この記事はプロジェクトのサイト、マニュアル、リポジトリを2027年1月1日に確認してまとめました。",
    "metaDescription": "digiKamは無料のオープンソース写真管理ソフトです。ふだんの言葉で入力すると、PC上の小さなモデルが写真検索を組み立てます。導入手順、必要な環境、安全性を解説。",
    "twitterDescription": "ふだんの言葉を自分のPC上で写真検索に変える、無料の写真管理ソフト。",
    "audience": "Windows・macOS・Linuxでローカルの写真をAIで整理したく、動作条件を先に知りたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "digiKam レビュー",
    "targetKeywords": [
      "digikam レビュー",
      "digikam 顔認識",
      "digikam ai",
      "digikam 動作環境",
      "digikam immich 比較",
      "digikam 自然言語検索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**digiKamは写真ライブラリをふだんの言葉で検索できます。バージョン9.2.0から、自分のPC上の小さな言語モデルが「パリで撮った星5の写真」のような依頼を検索条件に変えます。** Linux、Windows、macOS向けの無料のオープンソース写真管理ソフトで、顔認識やタグの提案もできます。",
    "quickAnswerTop": {
      "ja": {
        "question": "digiKamはローカルAIで写真を検索できますか？",
        "answer": "できます。バージョン9.2.0から、依頼を入力すると、PC上で動く約1.1 GBのモデルが通常の検索に変換します。マニュアルによると検索内容も写真もどこにも送られません。他の言語は別の翻訳オプションを使います。",
        "bullets": [
          "GPL-2.0-or-laterで無料。",
          "Windows 10以降、macOS 11.3以降のインストーラーとLinux用AppImage。",
          "バージョン9.2.0、コード更新は2027年1月1日。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "digiKamとは",
        "anchor": "what-is-digikam"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "はじめ方",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "AI機能と動作条件",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "写真はどこに残るか",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "digiKamは、顔・タグ・画質・検索に任意のローカルAIを使えるオープンソースのデスクトップ写真管理ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "写真を自分のPCで整理し、アップロードせずに人物や内容ごとに分類できます。"
          }
        ],
        "items": [
          "価格：無料のオープンソース。",
          "AI：顔検出・認識、自動タグ、品質ラベル、自動回転、自然言語検索。",
          "ハードウェア：マニュアルはAIに16GB RAMを挙げ、OpenCL対応機器を推奨。",
          "更新：9.2.0でMySQLと旧Qt5版が廃止。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "digiKamのサイト、9.2.0の発表、マニュアル、リポジトリを2027年1月1日に確認した内容です。PromptQuorumはdigiKamを実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**MySQL利用者は移行が必要です。** 9.2.0はMySQL対応をやめMariaDBに移行しました。発表はデータベースの移行を勧めています。",
          "**古いMac。** macOS版は11.3以降が必要で、Qt5版の配布はありません。",
          "**未署名の配布物。** [マニュアル](https://docs.digikam.org/en/getting_started/installation.html)はWindowsインストーラーとmacOSパッケージを未署名としています。ダウンロードページはGnuPG署名を案内しているので、必要なら検証してください。",
          "**先にバックアップ。** 大きなバージョン更新の前にデータベースの保存が勧められています。",
          "**GPUの不具合は修正済みですが、ゼロとは限りません。** 9.2.0の修正一覧に顔認識とNvidiaアクセラレーションの項目があります。"
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "digiKamとは",
        "content": [
          "**digiKamはカメラやストレージから写真、RAW、動画を取り込み、アルバムに整理して、タグ、評価、検索、編集ができます。** 情報はSQLite、MariaDB、PostgreSQLに保存します。発表によるとPostgreSQLは9.3.0に向けて検証中です。",
          "9.2.0では自然言語検索が加わりました。llama.cppで端末内の小型言語モデルが「パリで撮った星5の写真」のような依頼を検索条件に変換します。自己ホストのImmichサーバーとの書き出し・読み込みにも対応しました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**digiKamは公式サイトから無料でダウンロードでき、アカウントは不要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "[インストーラー（64ビット版Windows 10以降）](https://www.digikam.org/download/)"
          },
          {
            "項目": "macOS",
            "入手方法": "[Apple SiliconまたはIntel用パッケージ](https://www.digikam.org/download/)"
          },
          {
            "項目": "Linux",
            "入手方法": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "ダウンロードページには週次の開発版もあります。大切なライブラリには安定版を使ってください。"
      },
      "setup": {
        "id": "setup",
        "title": "はじめ方",
        "content": [
          "**公式パッケージを入れ、初回アシスタントで写真の場所を指定してから、使いたいAI機能を有効にします。**"
        ],
        "numberedItems": [
          "[公式ダウンロードページ](https://www.digikam.org/download/)から自分のOS用パッケージを入手します。",
          "初回起動時の[アシスタント](https://docs.digikam.org/en/getting_started/quick_start.html)で写真フォルダーとデータベースを選びます。",
          "AI機能を有効にします。モデルは必要なときにダウンロードされます（[機能一覧](https://www.digikam.org/about/features/)）。",
          "検索タブで依頼を入力し、Interpretを押します（[9.2.0の説明](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**AI機能を使うならRAM 16 GBを見込んでください。**"
        ],
        "items": [
          "**メモリ：** 通常の写真作業は4 GB以上、大きな写真やパノラマは8 GB、AI機能は16 GB（[マニュアル](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**CPU：** 顔の処理や自動タグなどのAI用途には8コアと記載されています。",
          "**GPU：** NvidiaなどOpenCL対応のカードはAIの高速化に強く推奨されますが、必須ではありません。",
          "**OS：** 64ビットのWindows 10以降、macOS 11.3以降、Linux。データベースにはSSDが最適とされます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**AIモデルはすべて任意のダウンロードで、自分のPC上で動きます。**"
        ],
        "items": [
          "**自然言語検索：** llama.cppで動く小さな言語モデル。取得後はインターネット不要です。",
          "**顔、自動タグ、画質判定、回転：** OpenCVで動く深層学習モデルで、GPUで高速化できます。",
          "**独自モデル：** 使えるのはdigiKamが提供するモデルで、差し替え方法は確認した文書にありません。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "AI機能と動作条件",
        "content": [
          "**プロジェクトの説明：**"
        ],
        "items": [
          "**顔。** 人物の検出と認識、目の検出による赤目の自動補正。",
          "**タグと画質。** Auto-Tagsがキーワードを生成し、美的評価が選別ラベルを付けます。",
          "**一括処理。** 保守ツールとバッチキューでAI処理を裏で実行できます。",
          "**CPU。** マニュアルはAI用途に8コアを挙げ、NvidiaカードなどOpenCL機器を推奨しています。",
          "**モデルのダウンロード。** 自然言語検索のモデルは約1.1 GBで、初回にKDEのサーバーから取得します（[マニュアル](https://docs.digikam.org/en/left_sidebar/search_view.html)）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**探したいものを入力すると、実行前にどう解釈したかを表示します。**[9.2.0の発表](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)の例："
        ],
        "items": [
          "「photos from Paris rated 5 stars」（パリで撮った星5の写真）",
          "「landscape photos with red labels taken last summer」（昨夏の赤ラベルの風景写真）",
          "「videos longer than five minutes」（5分より長い動画）",
          "結果は通常の詳細検索なので、条件を自由に直せます。",
          "日本語で依頼する場合は「Translate my query to English first」にチェックを入れます（[マニュアル](https://docs.digikam.org/en/left_sidebar/search_view.html)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "写真はどこに残るか",
        "content": [
          "**機能一覧によると、深層学習モデルはすべてお使いのPCだけで動き、クラウドにデータは送りません。** 9.2.0の発表では、自然言語検索の写真と検索内容は端末外に出ず、モデル取得後はネット不要とされています。書き出しプラグイン、遠隔データベース、ネットワーク保存を使う場合はデータが外に出ます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "他人の顔へのタグ付けは、業務利用などでは個人情報の法律で制限される場合があります。これは法的助言ではありません。"
          }
        ],
        "items": [
          "英語以外の依頼の翻訳は別のオプションです。[開発者の報告](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)はDOnlineTranslatorという部品を挙げているため、翻訳する文章はPCの外に送られる可能性があると考えてください。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**大きな更新の前にバックアップを取り、変更点を確認します。**"
        ],
        "items": [
          "**MySQLのまま更新する：** 9.2.0はMySQL対応を廃止しました。先にMariaDBへ移行します（[データベースの説明](https://docs.digikam.org/en/setup_application/database_settings.html)）。",
          "**バックアップを省く：** メジャー更新の前にデータベースファイルを保存します（[マニュアル](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**SnapやFlatpakの権限不足：** カメラ、ディスク、ネットワークの権限を与えないと正しく動きません（[マニュアル](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**macOSで写真以外のフォルダー：** コレクションが別の場所にある場合はフルディスクアクセスを許可します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "対応環境": "自己ホストサーバー",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "スマホ保存とWebギャラリー"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "対応環境": "自己ホストサーバー",
            "価格／ライセンス": "一部有料／AGPL-3.0",
            "主な違い": "有料プランもあるWebライブラリ"
          },
          {
            "ツール": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ローカルAIを持つWebライブラリ"
          }
        ],
        "note": "デスクトップで目録と編集をするならdigiKam、スマホや複数人で使うならサーバー型が向いています。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "digiKamは安全ですか？",
            "a": "KDEコミュニティのオープンソースソフトで、プロジェクトによるとAIモデルは自分のPC上だけで動き、配布ファイルはGnuPGで署名されています。マニュアルによればWindowsインストーラーとmacOSパッケージはOS向けの署名がないため、公式ページから入手し、必要なら署名を検証してください。"
          },
          {
            "q": "Immichと連携できますか？",
            "a": "はい。9.2.0で自己ホストのImmichサーバーへの書き出しと読み込みのプラグインが追加されました。"
          },
          {
            "q": "日本語で検索できますか？",
            "a": "日本語で依頼する場合は「Translate my query to English first」にチェックを入れます（[マニュアル](https://docs.digikam.org/en/left_sidebar/search_view.html)）。 英語以外の依頼の翻訳は別のオプションです。[開発者の報告](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)はDOnlineTranslatorという部品を挙げているため、翻訳する文章はPCの外に送られる可能性があると考えてください。"
          },
          {
            "q": "次のリリースは？",
            "a": "チームは2027年春にメンテナンス版を予定しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "digiKamは、無料のデスクトップ目録と編集機能、AIタグ付けを自分の機器で使いたい人に向いています。RAMが16GB未満でAIを重視する場合、OS署名付きのインストーラー（マニュアルは未署名と説明）やスマホ中心のバックアップが必要な場合は向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[digiKam公式サイト](https://www.digikam.org/)",
          "[digiKam 9.2.0発表（2026年11月29日）](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[ダウンロードページ](https://www.digikam.org/download/)",
          "[機能一覧](https://www.digikam.org/about/features/)",
          "[インストールマニュアル](https://docs.digikam.org/en/getting_started/installation.html)",
          "[ソースコードリポジトリ](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immich](/ja/power-local-llm/immich-review) — モバイルアプリ付きの自己ホスト写真サーバー。",
          "[PhotoPrism](/ja/power-local-llm/photoprism-review) — Web写真ライブラリ。",
          "[LibrePhotos](/ja/power-local-llm/librephotos-review) — ローカルAIを持つ自己ホストライブラリ。",
          "[ローカルAIソフト一覧](/ja/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKam 评测：用日常语言在本机搜索你的照片库",
    "seoTitle": "digiKam 评测：用日常语言在本机搜索你的照片库",
    "intro": "[digiKam](https://www.digikam.org/) 是面向 Linux、Windows 和 macOS 的免费开源照片管理软件，提供在本机运行的可选 AI 工具。当前版本为 2026年11月29日发布的 9.2.0，[源代码仓库](https://invent.kde.org/graphics/digikam)显示有 2027年1月1日的提交。本文依据项目网站、手册和仓库撰写，阅读日期为 2027年1月1日。",
    "metaDescription": "digiKam 是免费开源的照片管理软件：用日常语言输入需求，本机上的小型模型即可生成照片搜索条件。本文介绍安装步骤、硬件要求、本地模型、使用示例和安全性。",
    "twitterDescription": "免费照片管理软件，在你的电脑上把一句话变成照片搜索。",
    "audience": "想在 Windows、macOS 或 Linux 上用 AI 整理本地照片库、并先了解系统要求的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "digiKam 评测",
    "targetKeywords": [
      "digikam 评测",
      "digikam 人脸识别",
      "digikam ai",
      "digikam 系统要求",
      "digikam 与 immich",
      "digikam 自然语言搜索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**digiKam 可以用日常语言搜索照片库：从 9.2.0 版起，本机上的小型语言模型会把“巴黎拍摄的五星照片”这样的请求变成搜索条件。** 它是面向 Linux、Windows 和 macOS 的免费开源照片管理软件，还能识别人脸、建议标签。",
    "quickAnswerTop": {
      "zh": {
        "question": "digiKam 能用本地 AI 搜索照片吗？",
        "answer": "能。从 9.2.0 版起，你输入请求，本机上约 1.1 GB 的模型会把它变成普通搜索。手册称查询和照片不会发送到任何地方；其他语言需使用单独的翻译选项。",
        "bullets": [
          "GPL-2.0-or-later 许可，免费。",
          "提供 Windows 10 及以上、macOS 11.3 及以上安装包和 Linux AppImage。",
          "版本 9.2.0；代码更新于 2027年1月1日。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 digiKam？",
        "anchor": "what-is-digikam"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "快速上手",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "AI 功能与系统要求",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "照片留在哪里",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "digiKam 是开源桌面照片管理软件，提供可选的本地 AI，用于人脸、标签、画质评估和搜索。"
          },
          {
            "type": "plain-terms",
            "text": "它在你的电脑上整理照片，可按人物和内容分类，无需上传。"
          }
        ],
        "items": [
          "价格：免费开源。",
          "AI：人脸检测与识别、自动标签、画质标记、自动旋转和自然语言搜索。",
          "硬件：手册称 AI 需要 16 GB 内存，建议有 OpenCL 设备。",
          "更新：9.2.0 取消 MySQL 和旧的 Qt5 版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 digiKam 网站、9.2.0 发布公告、手册和仓库，阅读日期为 2027年1月1日。PromptQuorum 未上手测试 digiKam。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**MySQL 用户需迁移。** 9.2.0 改用 MariaDB 并放弃 MySQL 支持，公告建议迁移数据库。",
          "**旧款 Mac。** macOS 安装包现在要求 11.3 及以上，不再发布 Qt5 版本。",
          "**安装包未签名。** [手册](https://docs.digikam.org/en/getting_started/installation.html)称 Windows 安装程序和 macOS 包未签名；下载页称文件带 GnuPG 签名，如有需要请自行验证。",
          "**先备份。** 手册建议大版本升级前保存数据库文件。",
          "**GPU 问题已修复但未必全无。** 9.2.0 说明列出了人脸识别和 Nvidia 加速方面的修复。"
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "什么是 digiKam？",
        "content": [
          "**digiKam 从相机和存储设备导入照片、RAW 文件和视频，按相册整理，并支持标签、评分、搜索和编辑。** 信息保存在 SQLite、MariaDB 或 PostgreSQL 中；公告称 PostgreSQL 仍在为 9.3.0 测试。",
          "9.2.0 新增自然语言搜索：本机通过 llama.cpp 运行的小型语言模型把“在巴黎拍摄的五星照片”之类的请求转成搜索条件。另新增与自托管 Immich 服务器的导出和导入。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**digiKam 可从项目官网免费下载，无需账户。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[安装程序，64 位 Windows 10 及以上](https://www.digikam.org/download/)"
          },
          {
            "项目": "macOS",
            "获取方式": "[Apple Silicon 或 Intel 安装包](https://www.digikam.org/download/)"
          },
          {
            "项目": "Linux",
            "获取方式": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "项目": "官网",
            "获取方式": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "下载页还提供每周预发布测试版；重要图库请使用稳定版。"
      },
      "setup": {
        "id": "setup",
        "title": "快速上手",
        "content": [
          "**安装官方安装包，在首次运行向导中指定照片位置，再开启需要的 AI 功能。**"
        ],
        "numberedItems": [
          "从[官方下载页](https://www.digikam.org/download/)获取适合你系统的安装包。",
          "首次启动时在[向导](https://docs.digikam.org/en/getting_started/quick_start.html)中选择照片文件夹和数据库。",
          "开启某项 AI 功能，对应模型按需下载（[功能列表](https://www.digikam.org/about/features/)）。",
          "打开搜索标签，输入请求并按 Interpret（[9.2.0 说明](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**要用 AI 功能，请按 16 GB 内存准备。**"
        ],
        "items": [
          "**内存：** 普通照片处理至少 4 GB，大图或全景 8 GB，AI 功能 16 GB（[手册](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**处理器：** 手册为人脸流程、自动标签等 AI 用途列出 8 核。",
          "**显卡：** 强烈建议使用支持 OpenCL 的显卡（如 Nvidia）来加速 AI，但并非必需。",
          "**系统：** 64 位 Windows 10 及以上、macOS 11.3 及以上或 Linux。手册认为数据库放在 SSD 上最好。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**所有 AI 模型都是可选下载，在你的电脑上运行。**"
        ],
        "items": [
          "**自然语言搜索：** 通过 llama.cpp 运行的小型语言模型，下载后无需联网。",
          "**人脸、自动标签、画质和旋转：** 基于 OpenCV 的深度学习模型，可用显卡加速。",
          "**自带模型：** 使用的是 digiKam 提供的模型；已阅读的页面没有介绍如何更换。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "AI 功能与系统要求",
        "content": [
          "**据项目介绍：**"
        ],
        "items": [
          "**人脸。** 检测并识别人物，另有自动红眼修正。",
          "**标签与画质。** Auto-Tags 生成关键词，美学检测给出挑选标记。",
          "**批量处理。** 维护工具和批处理队列可在后台运行 AI。",
          "**处理器。** 手册为 AI 用途列出 8 核，并建议使用 Nvidia 显卡等 OpenCL 设备。",
          "**模型下载。** 自然语言搜索模型约 1.1 GB，首次使用时从 KDE 服务器下载（[手册](https://docs.digikam.org/en/left_sidebar/search_view.html)）。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**输入你要找的内容，digiKam 会先显示理解结果再执行。**[9.2.0 公告](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)中的示例："
        ],
        "items": [
          "“photos from Paris rated 5 stars”（巴黎拍摄的五星照片）",
          "“landscape photos with red labels taken last summer”（去年夏天带红色标签的风景照）",
          "“videos longer than five minutes”（超过五分钟的视频）",
          "结果是一个普通的高级搜索，任何条件都可以修改。",
          "用中文等其他语言提问时，请勾选“Translate my query to English first”（[手册](https://docs.digikam.org/en/left_sidebar/search_view.html)）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "照片留在哪里",
        "content": [
          "**功能列表称所有深度学习模型只在你的电脑上运行，不涉及云端数据。** 9.2.0 公告称自然语言搜索中的照片和查询不会离开本机，模型下载后无需联网。使用导出插件、远程数据库或网络存储时数据会外传。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "给他人的人脸打标签在某些用途（如工作图库）可能受隐私法限制；本文不构成法律意见。"
          }
        ],
        "items": [
          "翻译非英语请求是单独的选项；[开发者报告](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)提到使用 DOnlineTranslator 组件，因此应认为被翻译的文字可能离开你的电脑。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**大版本升级前先备份并阅读说明。**"
        ],
        "items": [
          "**带着 MySQL 数据库升级：** 9.2.0 取消了 MySQL 支持，请先迁移到 MariaDB（[数据库说明](https://docs.digikam.org/en/setup_application/database_settings.html)）。",
          "**跳过备份：** 大版本更新前先保存数据库文件（[手册](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**Snap 或 Flatpak 未授权：** 需授予相机、磁盘和网络权限，否则无法正常使用（[手册](https://docs.digikam.org/en/getting_started/installation.html)）。",
          "**macOS 上照片库以外的文件夹：** 若照片放在别处，请开启完全磁盘访问权限。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "自托管服务器",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "手机备份和网页相册"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "平台": "自托管服务器",
            "价格 / 许可": "免费增值 / AGPL-3.0",
            "主要区别": "带付费档的网页图库"
          },
          {
            "工具": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "平台": "Windows, Mac, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "带本地 AI 的网页图库"
          }
        ],
        "note": "桌面编目和编辑选 digiKam；手机和多人访问则选服务器类工具。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "digiKam 安全吗？",
            "a": "它是 KDE 社区的开源软件；据项目介绍，AI 模型只在你的电脑上运行，下载文件带有 GnuPG 签名。手册说明 Windows 安装程序和 macOS 安装包没有操作系统层面的签名，因此请只从官方页面下载，需要时核对签名。"
          },
          {
            "q": "digiKam 能配合 Immich 吗？",
            "a": "可以。9.2.0 新增与自托管 Immich 服务器导出和导入的插件。"
          },
          {
            "q": "能用中文搜索吗？",
            "a": "用中文等其他语言提问时，请勾选“Translate my query to English first”（[手册](https://docs.digikam.org/en/left_sidebar/search_view.html)）。 翻译非英语请求是单独的选项；[开发者报告](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)提到使用 DOnlineTranslator 组件，因此应认为被翻译的文字可能离开你的电脑。"
          },
          {
            "q": "下一个版本何时发布？",
            "a": "团队计划在 2027 年春季发布维护版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "digiKam 适合想在自有硬件上使用免费桌面图库、编辑器和 AI 标签功能的人。内存低于 16 GB 又依赖 AI，或需要系统签名安装包（手册称未签名）、以手机备份为主的人不太适合。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[digiKam 官网](https://www.digikam.org/)",
          "[digiKam 9.2.0 发布公告（2026年11月29日）](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[下载页面](https://www.digikam.org/download/)",
          "[功能列表](https://www.digikam.org/about/features/)",
          "[安装手册](https://docs.digikam.org/en/getting_started/installation.html)",
          "[源代码仓库](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immich](/zh/power-local-llm/immich-review) — 带移动应用的自托管照片服务器。",
          "[PhotoPrism](/zh/power-local-llm/photoprism-review) — 网页照片库。",
          "[LibrePhotos](/zh/power-local-llm/librephotos-review) — 带本地 AI 的自托管图库。",
          "[本地 AI 软件目录](/zh/directory)"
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
    "theme": "Image & Video Generation",
    "title": "مراجعة digiKam: ابحث في صورك بكلمات عادية",
    "seoTitle": "مراجعة digiKam: ابحث في صورك بكلمات عادية",
    "intro": "[digiKam](https://www.digikam.org/) مدير صور مجاني مفتوح المصدر لأنظمة Linux وWindows وmacOS مع أدوات ذكاء اصطناعي اختيارية تعمل على حاسوبك. الإصدار الحالي 9.2.0 المعلن في 29 نوفمبر 2026، ويُظهر [مستودع الشيفرة](https://invent.kde.org/graphics/digikam) تعديلات بتاريخ 1 يناير 2027. تعتمد هذه المراجعة على موقع المشروع ودليله ومستودعه، وقد قُرئت في 1 يناير 2027.",
    "metaDescription": "digiKam مجاني ومفتوح المصدر: اكتب طلبك بكلمات عادية فيبني نموذج صغير على حاسوبك بحث الصور. الإعداد ومتطلبات العتاد والنماذج المحلية والأمان.",
    "twitterDescription": "مدير صور مجاني يحوّل جملة عادية إلى بحث عن الصور على حاسوبك.",
    "audience": "المصورون على ويندوز أو macOS أو Linux الذين يريدون تنظيم مكتبة محلية بالذكاء الاصطناعي ومعرفة المتطلبات أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة digiKam",
    "targetKeywords": [
      "مراجعة digikam",
      "التعرف على الوجوه digikam",
      "ذكاء اصطناعي digikam",
      "متطلبات digikam",
      "digikam مقابل immich",
      "بحث بلغة طبيعية digikam"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**يتيح لك digiKam البحث في مكتبة صورك بكلمات عادية: منذ الإصدار 9.2.0 يحوّل نموذج لغوي صغير على حاسوبك طلبا مثل «صور من باريس بتقييم 5 نجوم» إلى بحث.** وهو مدير صور مجاني مفتوح المصدر لأنظمة Linux وWindows وmacOS يتعرف أيضا على الوجوه ويقترح الوسوم.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبحث digiKam في الصور بذكاء اصطناعي محلي؟",
        "answer": "نعم. منذ الإصدار 9.2.0 تكتب طلبك فيحوّله نموذج بحجم نحو 1.1 GB يعمل على حاسوبك إلى بحث عادي. ويقول الدليل إن الطلبات والصور لا تُرسل إلى أي مكان، وللغات الأخرى خيار ترجمة منفصل.",
        "bullets": [
          "مجاني برخصة GPL-2.0-or-later.",
          "مثبّتات لـ Windows 10 أو أحدث وmacOS 11.3 أو أحدث وAppImage لـ Linux.",
          "الإصدار 9.2.0؛ تعديلات الشيفرة بتاريخ 1 يناير 2027."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو digiKam؟",
        "anchor": "what-is-digikam"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات البدء",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ميزات الذكاء الاصطناعي ومتطلباتها",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أين تبقى صورك",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "digiKam مدير صور مفتوح المصدر مع ذكاء اصطناعي محلي اختياري للوجوه والوسوم وجودة الصورة والبحث."
          },
          {
            "type": "plain-terms",
            "text": "ينظم صورك على حاسوبك ويمكنه فرزها حسب الأشخاص والمحتوى دون رفعها."
          }
        ],
        "items": [
          "السعر: مجاني ومفتوح المصدر.",
          "الذكاء الاصطناعي: كشف الوجوه والتعرف عليها، ووسوم تلقائية، وتقييم الجودة، وتدوير تلقائي، وبحث بلغة طبيعية.",
          "العتاد: 16 جيجابايت للذكاء الاصطناعي بحسب الدليل، ويُفضّل جهاز OpenCL.",
          "التحديث: يلغي 9.2.0 دعم MySQL وحزم Qt5 القديمة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادا إلى موقع digiKam وإعلان الإصدار 9.2.0 والدليل والمستودع، وقد قُرئت في 1 يناير 2027. لم يجرّب PromptQuorum برنامج digiKam عمليا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**على مستخدمي MySQL الانتقال.** يلغي 9.2.0 دعم MySQL لصالح MariaDB ويوصي الإعلان بترحيل قاعدة البيانات.",
          "**أجهزة Mac القديمة.** تتطلب حزم macOS الآن الإصدار 11.3 فأحدث ولا تُنشر حزمة Qt5.",
          "**حزم غير موقّعة.** يصف [الدليل](https://docs.digikam.org/en/getting_started/installation.html) مثبّت ويندوز وحزمة macOS بأنهما غير موقّعين؛ وتذكر صفحة التنزيل توقيعات GnuPG، فتحقق منها إن كان ذلك مهمًا لك.",
          "**انسخ احتياطيًا أولًا.** ينصح الدليل بحفظ ملفات قاعدة البيانات قبل ترقية رئيسية.",
          "**أعطال المعالج الرسومي أُصلحت لكنها ليست مستبعدة.** تذكر ملاحظات 9.2.0 إصلاحات للتعرف على الوجوه وتسريع Nvidia."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "ما هو digiKam؟",
        "content": [
          "**يستورد digiKam الصور وملفات RAW والفيديو من الكاميرات ووسائط التخزين وينظمها في ألبومات ويتيح وسمها وتقييمها والبحث فيها وتحريرها.** تُحفظ المعلومات في SQLite أو MariaDB أو PostgreSQL، وبحسب الإعلان لا يزال PostgreSQL قيد الاختبار للإصدار 9.3.0.",
          "يضيف 9.2.0 البحث بلغة طبيعية: نموذج لغوي صغير يعمل محليًا عبر llama.cpp يحوّل طلبًا مثل صور من باريس بتقييم خمس نجوم إلى قواعد بحث. كما يضيف التصدير والاستيراد مع خادم Immich تستضيفه بنفسك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل digiKam مجانًا من موقع المشروع دون حساب.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[مثبّت لويندوز 10 فأحدث (64 بت)](https://www.digikam.org/download/)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "[حزمة لـ Apple Silicon أو Intel](https://www.digikam.org/download/)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "تتيح صفحة التنزيل أيضًا إصدارات تجريبية أسبوعية؛ استخدم الإصدار المستقر لمكتبتك الأساسية."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات البدء",
        "content": [
          "**ثبّت الحزمة الرسمية وحدد صورك في معالج التشغيل الأول ثم فعّل ميزات الذكاء الاصطناعي التي تريدها.**"
        ],
        "numberedItems": [
          "نزّل حزمة نظامك من [صفحة التنزيل الرسمية](https://www.digikam.org/download/).",
          "عند أول تشغيل اختر مجلد الصور وقاعدة البيانات في [المعالج](https://docs.digikam.org/en/getting_started/quick_start.html).",
          "فعّل ميزة ذكاء اصطناعي؛ يُنزَّل نموذجها عند الحاجة ([قائمة الميزات](https://www.digikam.org/about/features/)).",
          "افتح تبويب البحث واكتب طلبك واضغط Interpret ([ملاحظات 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**خطط لذاكرة 16 GB إن أردت ميزات الذكاء الاصطناعي.**"
        ],
        "items": [
          "**الذاكرة:** 4 GB على الأقل للعمل العادي، و8 GB للصور الكبيرة أو البانوراما، و16 GB للذكاء الاصطناعي ([الدليل](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**المعالج:** يذكر الدليل 8 أنوية لاستخدامات الذكاء الاصطناعي كمعالجة الوجوه والوسوم التلقائية.",
          "**الرسوميات:** يوصى بشدة ببطاقة تدعم OpenCL مثل بطاقات Nvidia لتسريع المعالجة، وليست شرطا.",
          "**النظام:** Windows 10 بنواة 64 بت أو أحدث، أو macOS 11.3 أو أحدث، أو Linux. ويفضّل الدليل قرص SSD لقاعدة البيانات."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**كل نماذج الذكاء الاصطناعي تنزيلات اختيارية تعمل على حاسوبك.**"
        ],
        "items": [
          "**البحث بلغة عادية:** نموذج لغوي صغير عبر llama.cpp، ولا حاجة إلى الإنترنت بعد تنزيله.",
          "**الوجوه والوسوم والجودة والتدوير:** نماذج تعلم عميق مع OpenCV ويمكن تسريعها ببطاقة الرسوميات.",
          "**نماذجك الخاصة:** المتاح هو النماذج التي يقدمها digiKam، ولا تصف الصفحات التي قرأناها استبدالها."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات الذكاء الاصطناعي ومتطلباتها",
        "content": [
          "**بحسب المشروع:**"
        ],
        "items": [
          "**الوجوه.** كشف الأشخاص والتعرف عليهم، وتصحيح تلقائي للعين الحمراء.",
          "**الوسوم والجودة.** تولّد Auto-Tags كلمات مفتاحية، ويمنح الكشف الجمالي علامات اختيار.",
          "**المعالجة الدفعية.** تنفذ أداة الصيانة وقائمة الانتظار خطوات الذكاء الاصطناعي في الخلفية.",
          "**المعالج.** يذكر الدليل 8 أنوية للذكاء الاصطناعي ويوصي بجهاز OpenCL مثل بطاقة Nvidia.",
          "**تنزيل النموذج.** يبلغ حجم نموذج البحث بلغة عادية نحو 1.1 GB ويُنزَّل مرة واحدة من خوادم KDE ([الدليل](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "content": [
          "**اكتب ما تبحث عنه فيعرض digiKam فهمه له قبل التنفيذ.** أمثلة من [إعلان 9.2.0](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/):"
        ],
        "items": [
          "«photos from Paris rated 5 stars» (صور من باريس بتقييم 5 نجوم)",
          "«landscape photos with red labels taken last summer» (مناظر طبيعية بوسم أحمر من الصيف الماضي)",
          "«videos longer than five minutes» (مقاطع أطول من خمس دقائق)",
          "النتيجة بحث متقدم عادي يمكنك تعديل أي قاعدة فيه.",
          "للطلب بالعربية أو بلغة أخرى فعّل الخيار «Translate my query to English first» ([الدليل](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "أين تبقى صورك",
        "content": [
          "**تنص قائمة الميزات على أن جميع نماذج التعلم العميق تعمل على حاسوبك فقط دون بيانات سحابية.** ويقول إعلان 9.2.0 إن صور وطلبات البحث بلغة طبيعية لا تغادر الجهاز وإنه لا حاجة للإنترنت بعد تنزيل النموذج. وتخرج البيانات عند استخدام إضافات التصدير أو قاعدة بيانات بعيدة أو تخزين شبكي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قد يقيّد قانون الخصوصية وسم وجوه الآخرين في بعض الاستخدامات، مثل المكتبات المهنية؛ هذه ليست استشارة قانونية."
          }
        ],
        "items": [
          "ترجمة الطلب غير الإنجليزي خيار منفصل، ويذكر [تقرير المطوّر](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) مكوّنا اسمه DOnlineTranslator لذلك، فاعتبر أن النص المترجم قد يغادر حاسوبك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**خذ نسخة احتياطية واقرأ الملاحظات قبل أي تحديث كبير.**"
        ],
        "items": [
          "**التحديث مع قاعدة MySQL:** أسقط الإصدار 9.2.0 دعم MySQL، فانتقل إلى MariaDB أولا ([دليل قاعدة البيانات](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**تخطي النسخ الاحتياطي:** احفظ ملفات قاعدة البيانات قبل الترقية الرئيسية ([الدليل](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**Snap أو Flatpak بلا أذونات:** امنح الوصول إلى الكاميرا والقرص والشبكة وإلا لن يعمل البرنامج جيدا ([الدليل](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**مجلدات خارج الصور في macOS:** اسمح بالوصول الكامل إلى القرص إن كانت مجموعتك في مكان آخر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "خادم تستضيفه",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "نسخ من الهاتف ومعرض ويب"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "المنصات": "خادم تستضيفه",
            "السعر / الرخصة": "مجاني جزئيًا / AGPL-3.0",
            "الفرق الرئيسي": "مكتبة ويب بخطط مدفوعة"
          },
          {
            "الأداة": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة ويب بذكاء محلي"
          }
        ],
        "note": "اختر digiKam لفهرس ومحرر على سطح المكتب، وأداة خادم إن احتاجت الهواتف وعدة أشخاص إلى الوصول."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل digiKam آمن؟",
            "a": "إنه برنامج مفتوح المصدر من مجتمع KDE، ويقول المشروع إن نماذجه تعمل على حاسوبك فقط، وملفات التنزيل موقعة بـ GnuPG. ويذكر الدليل أن مثبّت Windows وحزمة macOS غير موقعين على مستوى النظام، فنزّل من الصفحة الرسمية فقط وتحقق من التوقيع إن كان ذلك يهمك."
          },
          {
            "q": "هل يعمل digiKam مع Immich؟",
            "a": "نعم. يضيف 9.2.0 إضافة للتصدير والاستيراد مع خادم Immich تستضيفه بنفسك."
          },
          {
            "q": "هل يمكن البحث بالعربية؟",
            "a": "للطلب بالعربية أو بلغة أخرى فعّل الخيار «Translate my query to English first» ([الدليل](https://docs.digikam.org/en/left_sidebar/search_view.html)). ترجمة الطلب غير الإنجليزي خيار منفصل، ويذكر [تقرير المطوّر](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta) مكوّنا اسمه DOnlineTranslator لذلك، فاعتبر أن النص المترجم قد يغادر حاسوبك."
          },
          {
            "q": "متى الإصدار القادم؟",
            "a": "يخطط الفريق لإصدار صيانة في ربيع 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب digiKam من يريد فهرسًا مجانيًا لسطح المكتب ومحررًا ووسمًا بالذكاء الاصطناعي على عتاده الخاص. وهو أقل ملاءمة لأقل من 16 جيجابايت إن اعتمدت على الذكاء الاصطناعي، أو إن احتجت مثبّتات موقّعة لنظام التشغيل (يصفها الدليل بأنها غير موقّعة) أو نسخًا يتمحور حول الهاتف."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع digiKam](https://www.digikam.org/)",
          "[إعلان digiKam 9.2.0 في 29 نوفمبر 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[صفحة التنزيل](https://www.digikam.org/download/)",
          "[قائمة الميزات](https://www.digikam.org/about/features/)",
          "[دليل التثبيت](https://docs.digikam.org/en/getting_started/installation.html)",
          "[مستودع الشيفرة](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Immich](/ar/power-local-llm/immich-review) — خادم صور ذاتي الاستضافة بتطبيقات للهاتف.",
          "[PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور على الويب.",
          "[LibrePhotos](/ar/power-local-llm/librephotos-review) — مكتبة ذاتية الاستضافة بذكاء محلي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Image & Video Generation",
    "title": "digiKam 리뷰: 평소 쓰는 말로 사진 검색하기",
    "seoTitle": "digiKam 리뷰: 평소 쓰는 말로 사진 검색하기",
    "intro": "[digiKam](https://www.digikam.org/)은 Linux, Windows, macOS용 무료 오픈소스 사진 관리 프로그램이며, 내 컴퓨터에서 실행되는 AI 도구를 선택해 쓸 수 있습니다. 현재 버전은 2026년 11월 29일 발표된 9.2.0이고, [소스 저장소](https://invent.kde.org/graphics/digikam)에는 2027년 1월 1일 자 커밋이 있습니다. 이 리뷰는 프로젝트 웹사이트, 매뉴얼, 저장소를 2027년 1월 1일에 확인해 작성했습니다.",
    "metaDescription": "digiKam은 무료 오픈소스 사진 관리 프로그램입니다. 평소 말로 입력하면 내 컴퓨터의 작은 모델이 검색 조건을 만듭니다. 설치, 하드웨어, 안전성을 정리합니다.",
    "twitterDescription": "평소 말을 내 컴퓨터에서 사진 검색으로 바꿔 주는 무료 사진 관리 프로그램.",
    "audience": "Windows·macOS·Linux에서 로컬 사진을 AI로 정리하려 하고 요구 사양을 먼저 알고 싶은 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "digiKam 리뷰",
    "targetKeywords": [
      "digikam 리뷰",
      "digikam 얼굴 인식",
      "digikam ai",
      "digikam 시스템 요구 사항",
      "digikam immich 비교",
      "digikam 자연어 검색"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Intel",
      "AMD",
      "Apple Silicon",
      "Nvidia"
    ],
    "leadAnswerBlock": "**digiKam은 사진 보관함을 평소 쓰는 말로 검색할 수 있습니다. 9.2.0부터 내 컴퓨터의 작은 언어 모델이 \"파리에서 찍은 별 5개 사진\" 같은 요청을 검색 조건으로 바꿉니다.** Linux, Windows, macOS용 무료 오픈소스 사진 관리 프로그램으로 얼굴 인식과 태그 제안도 지원합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "digiKam은 로컬 AI로 사진을 검색할 수 있나요?",
        "answer": "가능합니다. 9.2.0부터 요청을 입력하면 내 컴퓨터에서 실행되는 약 1.1 GB 모델이 일반 검색으로 바꿉니다. 매뉴얼에 따르면 검색 내용과 사진은 어디로도 전송되지 않으며, 다른 언어는 별도 번역 옵션을 사용합니다.",
        "bullets": [
          "GPL-2.0-or-later 라이선스로 무료입니다.",
          "Windows 10 이상, macOS 11.3 이상 설치 파일과 Linux AppImage를 제공합니다.",
          "버전 9.2.0, 코드 변경일 2027년 1월 1일."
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
        "label": "설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "digiKam이란 무엇입니까?",
        "anchor": "what-is-digikam"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "시작하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "AI 기능과 요구 사양",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "사진은 어디에 남습니까",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "digiKam은 얼굴, 태그, 화질, 검색에 선택형 로컬 AI를 쓰는 오픈소스 데스크톱 사진 관리 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진을 내 컴퓨터에서 정리하고 업로드 없이 인물과 내용별로 분류할 수 있습니다."
          }
        ],
        "items": [
          "가격: 무료 오픈소스.",
          "AI: 얼굴 감지·인식, 자동 태그, 품질 라벨, 자동 회전, 자연어 검색.",
          "하드웨어: 설명서는 AI에 16GB RAM과 가급적 OpenCL 장치를 제시합니다.",
          "업데이트: 9.2.0에서 MySQL과 기존 Qt5 배포본이 중단됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "digiKam 웹사이트, 9.2.0 발표문, 매뉴얼, 저장소를 2027년 1월 1일에 확인한 것입니다. PromptQuorum은 digiKam을 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인 사항",
        "items": [
          "**MySQL 사용자는 이전해야 합니다.** 9.2.0은 MySQL 대신 MariaDB를 지원하며 발표에서 데이터베이스 이전을 권합니다.",
          "**구형 Mac.** macOS 패키지는 이제 11.3 이상이 필요하고 Qt5 배포본은 없습니다.",
          "**서명 없는 패키지.** [설명서](https://docs.digikam.org/en/getting_started/installation.html)는 Windows 설치 파일과 macOS 패키지가 서명되지 않았다고 설명합니다. 다운로드 페이지는 GnuPG 서명을 안내하므로 필요하면 검증하십시오.",
          "**먼저 백업하십시오.** 설명서는 주요 버전 업데이트 전에 데이터베이스 파일 저장을 권합니다.",
          "**GPU 문제는 수정됐지만 없다고 할 수는 없습니다.** 9.2.0 노트에 얼굴 인식과 Nvidia 가속 수정이 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-digikam",
        "title": "digiKam이란 무엇입니까?",
        "content": [
          "**digiKam은 카메라와 저장 장치에서 사진, RAW, 영상을 가져와 앨범에 정리하고 태그, 평점, 검색, 편집을 지원합니다.** 정보는 SQLite, MariaDB, PostgreSQL에 저장되며, 발표에 따르면 PostgreSQL은 9.3.0용으로 시험 중입니다.",
          "9.2.0은 자연어 검색을 추가했습니다. llama.cpp로 로컬에서 도는 소형 언어 모델이 \"별점 5점 파리 사진\" 같은 요청을 검색 조건으로 바꿉니다. 자체 호스팅 Immich 서버와의 내보내기·가져오기도 추가됐습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**digiKam은 프로젝트 웹사이트에서 계정 없이 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[설치 파일, 64비트 Windows 10 이상](https://www.digikam.org/download/)"
          },
          {
            "항목": "macOS",
            "받는 방법": "[Apple Silicon 또는 Intel 패키지](https://www.digikam.org/download/)"
          },
          {
            "항목": "Linux",
            "받는 방법": "[AppImage](https://www.digikam.org/download/), Snap / Flatpak"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[digikam.org](https://www.digikam.org/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later"
          }
        ],
        "note": "다운로드 페이지에는 주간 사전 배포본도 있습니다. 주 라이브러리에는 안정 버전을 쓰십시오."
      },
      "setup": {
        "id": "setup",
        "title": "시작하기",
        "content": [
          "**공식 설치 파일을 설치하고, 첫 실행 도우미에서 사진 위치를 지정한 뒤 원하는 AI 기능을 켭니다.**"
        ],
        "numberedItems": [
          "[공식 다운로드 페이지](https://www.digikam.org/download/)에서 내 운영체제용 파일을 받습니다.",
          "처음 실행할 때 [도우미](https://docs.digikam.org/en/getting_started/quick_start.html)에서 사진 폴더와 데이터베이스를 선택합니다.",
          "AI 기능을 켜면 필요한 모델을 내려받습니다([기능 목록](https://www.digikam.org/about/features/)).",
          "검색 탭에 요청을 입력하고 Interpret를 누릅니다([9.2.0 설명](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/))."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**AI 기능을 쓰려면 RAM 16 GB를 준비하십시오.**"
        ],
        "items": [
          "**메모리:** 일반 작업 4 GB 이상, 큰 사진이나 파노라마 8 GB, AI 기능 16 GB([매뉴얼](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**프로세서:** 얼굴 처리, 자동 태그 같은 AI 용도에는 8코어가 안내됩니다.",
          "**그래픽:** AI 가속에는 Nvidia 같은 OpenCL 지원 카드를 강력히 권장하지만 필수는 아닙니다.",
          "**운영체제:** 64비트 Windows 10 이상, macOS 11.3 이상, Linux. 데이터베이스는 SSD가 가장 좋다고 안내합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**모든 AI 모델은 선택해서 내려받으며 내 컴퓨터에서 실행됩니다.**"
        ],
        "items": [
          "**자연어 검색:** llama.cpp로 실행하는 작은 언어 모델로, 받은 뒤에는 인터넷이 필요 없습니다.",
          "**얼굴, 자동 태그, 화질, 회전:** OpenCV 기반 딥러닝 모델이며 그래픽 카드 가속이 가능합니다.",
          "**직접 고른 모델:** digiKam이 제공하는 모델을 씁니다. 확인한 문서에는 교체 방법이 없습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "AI 기능과 요구 사양",
        "content": [
          "**프로젝트의 설명:**"
        ],
        "items": [
          "**얼굴.** 인물 감지와 인식, 눈 감지를 이용한 자동 적목 보정.",
          "**태그와 품질.** Auto-Tags가 키워드를 만들고 미적 감지가 선택 라벨을 붙입니다.",
          "**일괄 처리.** 유지보수 도구와 배치 대기열이 AI 단계를 백그라운드에서 실행합니다.",
          "**프로세서.** 설명서는 AI에 8코어를 제시하고 Nvidia 카드 같은 OpenCL 장치를 권장합니다.",
          "**모델 다운로드.** 자연어 검색 모델은 약 1.1 GB이며 처음 한 번 KDE 서버에서 내려받습니다([매뉴얼](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**찾는 내용을 입력하면 실행 전에 어떻게 이해했는지 보여 줍니다.** [9.2.0 발표문](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)의 예시:"
        ],
        "items": [
          "\"photos from Paris rated 5 stars\" (파리에서 찍은 별 5개 사진)",
          "\"landscape photos with red labels taken last summer\" (지난여름 빨간 라벨 풍경 사진)",
          "\"videos longer than five minutes\" (5분보다 긴 동영상)",
          "결과는 일반 고급 검색이므로 조건을 자유롭게 고칠 수 있습니다.",
          "한국어 등 다른 언어로 요청할 때는 \"Translate my query to English first\"를 선택합니다([매뉴얼](https://docs.digikam.org/en/left_sidebar/search_view.html))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "사진은 어디에 남습니까",
        "content": [
          "**기능 목록에 따르면 모든 딥러닝 모델은 컴퓨터에서만 실행되며 클라우드 데이터를 쓰지 않습니다.** 9.2.0 발표는 자연어 검색에서 사진과 검색어가 기기를 벗어나지 않고 모델을 받은 뒤에는 인터넷이 필요 없다고 설명합니다. 내보내기 플러그인, 원격 데이터베이스, 네트워크 저장소를 쓰면 데이터가 밖으로 나갑니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "타인의 얼굴에 태그를 다는 것은 업무용 등 일부 용도에서 개인정보 보호법의 제한을 받을 수 있습니다. 이 글은 법률 자문이 아닙니다."
          }
        ],
        "items": [
          "영어가 아닌 요청의 번역은 별도 옵션입니다. [개발자 보고서](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)는 DOnlineTranslator라는 구성 요소를 언급하므로, 번역되는 문장은 컴퓨터 밖으로 전송될 수 있다고 보십시오."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "content": [
          "**큰 업데이트 전에는 백업하고 안내를 확인합니다.**"
        ],
        "items": [
          "**MySQL 데이터베이스 상태로 업데이트:** 9.2.0은 MySQL 지원을 중단했습니다. 먼저 MariaDB로 옮기십시오([데이터베이스 설명](https://docs.digikam.org/en/setup_application/database_settings.html)).",
          "**백업 생략:** 주요 버전 업데이트 전에 데이터베이스 파일을 저장합니다([매뉴얼](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**권한 없는 Snap·Flatpak:** 카메라, 디스크, 네트워크 권한을 주어야 제대로 동작합니다([매뉴얼](https://docs.digikam.org/en/getting_started/installation.html)).",
          "**macOS에서 사진 폴더 밖의 자료:** 사진이 다른 위치에 있으면 전체 디스크 접근을 허용합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "자체 호스팅 서버",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "휴대폰 백업과 웹 갤러리"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "플랫폼": "자체 호스팅 서버",
            "가격 / 라이선스": "부분 무료 / AGPL-3.0",
            "주요 차이": "유료 요금제가 있는 웹 라이브러리"
          },
          {
            "도구": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 AI가 있는 웹 라이브러리"
          }
        ],
        "note": "데스크톱 카탈로그와 편집은 digiKam, 휴대폰과 여러 사람의 접근이 필요하면 서버형 도구가 맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "digiKam은 안전한가요?",
            "a": "KDE 커뮤니티의 오픈소스 소프트웨어이며, 프로젝트에 따르면 AI 모델은 내 컴퓨터에서만 실행되고 배포 파일은 GnuPG로 서명됩니다. 매뉴얼은 Windows 설치 파일과 macOS 패키지에 운영체제용 서명이 없다고 설명하므로 공식 페이지에서만 받고 필요하면 서명을 확인하십시오."
          },
          {
            "q": "Immich와 함께 쓸 수 있습니까?",
            "a": "예. 9.2.0에서 자체 호스팅 Immich 서버와 내보내기·가져오기 플러그인이 추가됐습니다."
          },
          {
            "q": "한국어로 검색할 수 있습니까?",
            "a": "한국어 등 다른 언어로 요청할 때는 \"Translate my query to English first\"를 선택합니다([매뉴얼](https://docs.digikam.org/en/left_sidebar/search_view.html)). 영어가 아닌 요청의 번역은 별도 옵션입니다. [개발자 보고서](https://community.kde.org/GSoC/2026/StatusReports/SrirupaDatta)는 DOnlineTranslator라는 구성 요소를 언급하므로, 번역되는 문장은 컴퓨터 밖으로 전송될 수 있다고 보십시오."
          },
          {
            "q": "다음 버전은 언제입니까?",
            "a": "팀은 2027년 봄에 유지보수 버전을 계획합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "digiKam은 무료 데스크톱 카탈로그와 편집기, AI 태깅을 자신의 하드웨어에서 쓰려는 사용자에게 맞습니다. AI를 중시하는데 RAM이 16GB 미만이거나, 운영체제 서명이 된 설치본(설명서는 미서명이라고 설명)이나 휴대폰 중심 백업이 필요하면 덜 맞습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[digiKam 웹사이트](https://www.digikam.org/)",
          "[digiKam 9.2.0 발표 (2026년 11월 29일)](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)",
          "[다운로드 페이지](https://www.digikam.org/download/)",
          "[기능 목록](https://www.digikam.org/about/features/)",
          "[설치 설명서](https://docs.digikam.org/en/getting_started/installation.html)",
          "[소스 저장소](https://invent.kde.org/graphics/digikam)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immich](/ko/power-local-llm/immich-review) — 모바일 앱이 있는 자체 호스팅 사진 서버.",
          "[PhotoPrism](/ko/power-local-llm/photoprism-review) — 웹 사진 라이브러리.",
          "[LibrePhotos](/ko/power-local-llm/librephotos-review) — 로컬 AI를 갖춘 자체 호스팅 라이브러리.",
          "[로컬 AI 소프트웨어 목록](/ko/directory)"
        ]
      }
    }
  }
}
