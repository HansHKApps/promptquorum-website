// PictoPy review
// Slug: pictopy-review
// Companion to: immich-review, photoprism-review, digikam-review, tonfotos-review
// Sources (all read 2026-12-25, no hands-on testing): pictopy.aossie.org (home, privacy, terms, support), AOSSIE-Org/PictoPy
// (README, docs/overview/features.md, docs/overview/sharing-albums.md, model_registry.py, releases v1.2.0 and v1.3.0-beta, open issues,
// commits on the default branch dev). README Windows/Linux download links returned HTTP 404 on 2026-12-25.
// Last upstream update: 2026-12-18 (latest substantive commits on dev; later commits are documentation only). Not stale.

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
    theme: "Image & Video Generation",
    title: "PictoPy Review: Offline Photo Gallery With Face Search",
    seoTitle: "PictoPy Review: Offline Photo Gallery With Face Search",
    intro: "[PictoPy](https://pictopy.aossie.org) is a free, open-source photo gallery for Windows, macOS and Linux from AOSSIE, an Australian not-for-profit. It tags objects and groups faces with AI models running on your computer.",
    metaDescription: "PictoPy sorts photos on your own computer: face groups, object tags, plain-word search and search by a face from a photo. Free, GPL-3.0.",
    twitterDescription: "PictoPy is a free desktop gallery that finds people by face, even from a webcam shot, with models running on your computer.",
    audience: "People who want to sort a personal photo library with AI on their own computer without a cloud account.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy review",
    targetKeywords: [
      "pictopy review",
      "pictopy",
      "pictopy aossie",
      "offline photo gallery ai",
      "local face recognition photo app",
      "open source google photos alternative desktop"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PictoPy's strength: it finds people in your own photo folders by face, several at once or from a photo or webcam shot, with the models running on your computer.** It is a free GPL-3.0 desktop gallery for Windows, macOS and Linux, and the project also lists object tags, optional plain-word search and memories by date and place.",
    originalSource: "https://pictopy.aossie.org",
    nugget: {
      angle: "find people by a face from a photo or webcam",
      fact: "The feature documentation says photos can be searched by recognized faces, one or several people at once, or a face from a photo or webcam, with face recognition on device.",
      sourceUrl: "https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md",
      readDate: "2027-01-01"
    },
    quickAnswerTop: {
      en: {
        question: "Does PictoPy keep photos on your computer?",
        answer: "Yes for tagging and search, according to the project: analysis runs on your device, including face search from a photo or webcam. Photos of an album you choose to share in the 1.3.0 beta are sent to whoever opens your link, through a third-party relay if you choose internet mode.",
        bullets: [
          "Free under GPL-3.0.",
          "Windows, macOS (Apple Silicon build) and Linux (.deb).",
          "Face, object and optional plain-word search on the device.",
          "The website shows 1.2.0; GitHub lists 1.3.0-beta as latest."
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
        label: "Before You Install PictoPy",
        anchor: "before-you-install"
      },
      {
        label: "What Is PictoPy?",
        anchor: "what-is-pictopy"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Getting Started With PictoPy",
        anchor: "getting-started"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Features",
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "PictoPy is a free desktop gallery that uses AI models on your own computer to group faces, tag objects and search your photos."
          },
          {
            type: "plain-terms",
            text: "You point it at your photo folders and it sorts them by people and content, according to the project without uploading them."
          }
        ],
        items: [
          "Maintenance: the latest substantive changes on the development branch date from December 18, 2026; the newest release, 1.3.0-beta, is from October 23, 2026.",
          "Stable release: 1.2.0 from July 16, 2026 is the version the website names.",
          "Sharing: only the 1.3.0 beta has it; internet mode uses the relay service localhost.run.",
          "Maker: AOSSIE, which describes itself as an Australian not-for-profit."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested PictoPy. This review draws on the website, repository, releases and documentation, read on 1 January 2027; privacy policy and terms on 25 December 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install PictoPy",
        content: "**Decide which version you want before you download, and read the sharing guide if you plan to send albums to others.**",
        items: [
          "Security: an [issue open since July 2026](https://github.com/AOSSIE-Org/PictoPy/issues/1360) reports that the local server accepts requests from any web origin without a login, so a web page you have open could read or delete library data while PictoPy runs. On 1 January 2027 the code of 1.2.0, 1.3.0-beta and the development branch still allowed all origins.",
          "Two versions: the website names 1.2.0, while the [releases page](https://github.com/AOSSIE-Org/PictoPy/releases) lists 1.3.0-beta as the latest release.",
          "Downloads: on 1 January 2027 the Windows and Linux buttons in the README returned “not found”; use the [releases page](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Be careful: per the [sharing guide](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md), internet mode lets the relay read photos in transit, and network mode uses unencrypted HTTP.",
          "Extra downloads: the AI models are fetched from GitHub, and the optional semantic search adds about 1.5 GB.",
          "Alternatives: [Immich](/power-local-llm/immich-review) for phone backup, [digiKam](/power-local-llm/digikam-review) for a mature desktop catalogue."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "What Is PictoPy?",
        content: [
          "**PictoPy is a desktop app that manages a photo and video library and analyses it locally.** It is built with Tauri, React, Rust and Python and published by AOSSIE under GPL-3.0 at [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy).",
          "The project lists YOLOv11 for object detection, FaceNet for face recognition and, optionally, SigLIP2 for searching by description. It also builds “memories” from dates and locations."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**PictoPy is downloaded from the project’s GitHub releases; the website links the same files and no app store is used.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Windows",
            "How to get it": "Setup .exe, about 109 MB in 1.3.0-beta: [releases](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            Option: "macOS",
            "How to get it": "Packed app (.app.tar.gz) for Apple Silicon, about 176 MB"
          },
          {
            Option: "Linux",
            "How to get it": ".deb package, about 503 MB"
          },
          {
            Option: "Price",
            "How to get it": "Free, GPL-3.0"
          },
          {
            Option: "Website",
            "How to get it": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "File sizes are those of the 1.3.0-beta release assets on 1 January 2027. Version 1.2.0 remains available on the releases page."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With PictoPy",
        content: "**Install it, add your photo folders and let it analyse them.**",
        numberedItems: [
          "Download the file for your system from the [releases page](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Install it: the setup .exe on Windows, the .deb on Linux, or unpack the .app.tar.gz on a Mac with Apple Silicon.",
          "Add your photo folders and wait for the analysis; the AI models are downloaded from GitHub.",
          "Optional: enable semantic search (about 1.5 GB) to search by description.",
          "Optional: turn on people in videos under Settings → Video Tagging, then use Scan videos."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The project states supported operating systems but no minimum memory or graphics card.**"
        ],
        columns: [
          "Item",
          "What the project says"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the project says": "Windows, macOS, Linux"
          },
          {
            Item: "Memory and GPU",
            "What the project says": "No minimum stated"
          },
          {
            Item: "Extra download",
            "What the project says": "About 1.5 GB for semantic search, if enabled"
          },
          {
            Item: "Internet",
            "What the project says": "Needed to fetch the app and models"
          }
        ],
        note: "Large libraries take longer to analyse; the project gives no figures."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The functions below are listed on the project’s own pages and repository.**"
        ],
        items: [
          "**Face groups.** Faces are clustered on the device, and you can search for one or several people.",
          "**Object tags and search.** Photos are tagged by detected objects; optional semantic search accepts a description.",
          "**Videos.** Video tagging exists, and finding people in videos is off by default.",
          "**Memories.** Photos are grouped by date and place.",
          "**Metadata export.** Optionally writes tags, faces and albums into PNG files; off by default."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Examples from the [feature documentation](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "Search for one person or several people at once.",
          "Find a person by giving a face from a photo or the webcam.",
          "Type “beach sunset” or “two people hugging” with semantic search enabled.",
          "Open Memories to see photos from the same date in earlier years, or a place-based trip.",
          "Share an album on your Wi-Fi with a password, in the 1.3.0 beta ([sharing guide](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the documentation and from user reports.**",
        items: [
          "Expecting a shared link to keep working after closing PictoPy: shares end with the app.",
          "Using guest Wi-Fi for a network share: such networks often block device-to-device traffic.",
          "Expecting metadata export for JPEG or HEIC: it writes PNG files only, and reading it back is not built yet.",
          "User report: [metadata export changes the file modification date](https://github.com/AOSSIE-Org/PictoPy/issues/1788); keep a backup first.",
          "User reports: the model manager can stay stuck after a failed download, live sync can stop on an unreadable folder, and plural search words can return nothing."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The project says analysis happens on your machine and library data is stored locally in SQLite.** The website’s [privacy policy](https://pictopy.aossie.org/en/privacy) covers the website only and points to the repository for the app.",
          "Sharing is the path out. In the 1.3.0 beta you can publish an album on your network, or over the internet through localhost.run. The guide says PictoPy switches the password on for internet mode, shares stop when the app closes, and the relay can see the photos.",
          "An open GitHub issue also concerns the local server on your own computer; see the security point above."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Desktop users** who want face and object search without a cloud account.",
          "**Open-source users** who want to inspect or change the code.",
          "**Testers** comfortable with a beta, if they want album sharing."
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
            App: "[Immich](/power-local-llm/immich-review)",
            Platforms: "Server in Docker, iOS and Android apps",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Self-hosted server with phone backup"
          },
          {
            App: "[PhotoPrism](/power-local-llm/photoprism-review)",
            Platforms: "Server in Docker, browser",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Self-hosted library with paid memberships"
          },
          {
            App: "[digiKam](/power-local-llm/digikam-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / GPL-2.0-or-later",
            "Key difference": "Long-established photo manager with editing tools"
          },
          {
            App: "[Tonfotos](/power-local-llm/tonfotos-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Freemium / closed source",
            "Key difference": "Archive manager with family trees and duplicate removal"
          }
        ],
        note: "Compare the current price, licence and platforms on each app’s own page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is PictoPy free?",
            a: "Yes. The project describes it as free and open source under GPL-3.0, with no subscription."
          },
          {
            q: "Does PictoPy work offline?",
            a: "The project says tagging and search run without a connection once the app and models are downloaded. Internet sharing needs a connection."
          },
          {
            q: "Is there a phone app?",
            a: "No. PictoPy is a desktop app; shared albums open in a browser."
          },
          {
            q: "Which version should I install?",
            a: "1.2.0 is the release the website names. 1.3.0-beta is newer and adds sharing, but it is labelled a beta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PictoPy suits desktop users who want free face and object search on their own computer and can live with a young project. Check which version you install, treat internet sharing as sending photos through a third party, and read the open security issue before running it alongside a web browser."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Official website](https://pictopy.aossie.org/en) — read January 1, 2027",
          "[Project README](https://github.com/AOSSIE-Org/PictoPy) — read January 1, 2027",
          "[Releases page](https://github.com/AOSSIE-Org/PictoPy/releases) — read January 1, 2027",
          "[Feature documentation](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — read January 1, 2027",
          "[Album sharing documentation](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — read January 1, 2027",
          "[Privacy policy](https://pictopy.aossie.org/en/privacy) — read December 25, 2026",
          "[Terms of use](https://pictopy.aossie.org/en/terms) — read December 25, 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Immich Review](/power-local-llm/immich-review) — self-hosted photo backup with phone apps.",
          "[PhotoPrism Review](/power-local-llm/photoprism-review) — self-hosted library for your own server.",
          "[digiKam Review](/power-local-llm/digikam-review) — desktop photo manager with local AI tagging.",
          "[Tonfotos Review](/power-local-llm/tonfotos-review) — desktop archive with face recognition.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PictoPy Review: Offline Photo Gallery With Face Search",
      description: "PictoPy sorts photos on your own computer: face groups, object tags, plain-word search and search by a face from a photo. Free, GPL-3.0.",
      url: "https://www.promptquorum.com/power-local-llm/pictopy-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People who want to sort a personal photo library with AI on their own computer without a cloud account."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pictopy-review"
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
          name: "PictoPy Review",
          item: "https://www.promptquorum.com/power-local-llm/pictopy-review"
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
    title: "PictoPy Review: Offline-Fotogalerie mit Gesichtssuche",
    seoTitle: "PictoPy Review: Offline-Fotogalerie mit Gesichtssuche",
    intro: "[PictoPy](https://pictopy.aossie.org) ist eine kostenlose Open-Source-Fotogalerie für Windows, macOS und Linux von AOSSIE, einer australischen gemeinnützigen Organisation. Sie verschlagwortet Objekte und gruppiert Gesichter mit KI-Modellen, die auf Ihrem Rechner laufen.",
    metaDescription: "PictoPy sortiert Fotos auf Ihrem Rechner: Gesichtergruppen, Objekt-Tags, Suche in Worten und Personensuche per Gesicht aus einem Foto. Kostenlos, GPL-3.0.",
    twitterDescription: "PictoPy ist eine kostenlose Desktop-Galerie, die Personen per Gesicht findet, auch aus einer Webcam-Aufnahme, mit Modellen auf Ihrem Rechner.",
    audience: "Menschen, die eine private Fotosammlung ohne Cloud-Konto mit KI auf dem eigenen Rechner sortieren möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy review",
    targetKeywords: [
      "pictopy review",
      "pictopy",
      "pictopy aossie",
      "offline fotogalerie ki",
      "lokale gesichtserkennung fotos",
      "open source google fotos alternative desktop"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Die Stärke von PictoPy: Die App findet Personen in Ihren Fotoordnern am Gesicht, mehrere zugleich oder anhand eines Fotos oder einer Webcam-Aufnahme, mit Modellen auf Ihrem Rechner.** Sie ist eine kostenlose Desktop-Galerie unter GPL-3.0 für Windows, macOS und Linux; dazu nennt das Projekt Objekt-Tags, optionale Suche in Worten und Erinnerungen nach Datum und Ort.",
    quickAnswerTop: {
      de: {
        question: "Bleiben Fotos bei PictoPy auf Ihrem Rechner?",
        answer: "Bei Verschlagwortung und Suche ja, laut Projekt: Die Analyse läuft auf Ihrem Gerät, auch die Gesichtssuche per Foto oder Webcam. Fotos eines Albums, das Sie in der Beta 1.3.0 teilen, gehen an alle, die Ihren Link öffnen, im Internetmodus über das Relay eines Dritten.",
        bullets: [
          "Kostenlos unter GPL-3.0.",
          "Windows, macOS (Build für Apple Silicon) und Linux (.deb).",
          "Gesichts-, Objekt- und optionale Wortsuche auf dem Gerät.",
          "Die Website zeigt 1.2.0; GitHub führt 1.3.0-beta als neuestes Release."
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
        label: "Bevor Sie PictoPy installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist PictoPy?",
        anchor: "what-is-pictopy"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit PictoPy",
        anchor: "getting-started"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Funktionen",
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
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
            text: "PictoPy ist eine kostenlose Desktop-Galerie, die mit KI-Modellen auf Ihrem Rechner Gesichter gruppiert, Objekte verschlagwortet und Fotos durchsucht."
          },
          {
            type: "plain-terms",
            text: "Sie zeigen auf Ihre Fotoordner, und die App sortiert sie nach Personen und Inhalt, laut Projekt ohne Upload."
          }
        ],
        items: [
          "Pflege: Die letzten inhaltlichen Änderungen im Entwicklungszweig stammen vom 18. Dezember 2026; das neueste Release 1.3.0-beta erschien am 23. Oktober 2026.",
          "Stabile Version: 1.2.0 vom 16. Juli 2026 nennt die Website.",
          "Teilen: Nur die Beta 1.3.0 hat diese Funktion; der Internetmodus nutzt den Relay-Dienst localhost.run.",
          "Anbieter: AOSSIE, nach eigenen Angaben eine australische gemeinnützige Organisation."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat PictoPy nicht selbst getestet. Grundlage sind Website, Repository, Releases und Dokumentation, gelesen am 1. Januar 2027; Datenschutzerklärung und Nutzungsbedingungen am 25. Dezember 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie PictoPy installieren",
        content: "**Entscheiden Sie vor dem Download über die Version und lesen Sie die Anleitung zum Teilen, wenn Sie Alben weitergeben wollen.**",
        items: [
          "Sicherheit: Eine [seit Juli 2026 offene Meldung](https://github.com/AOSSIE-Org/PictoPy/issues/1360) berichtet, dass der lokale Server Anfragen von beliebigen Web-Ursprüngen ohne Anmeldung annimmt, sodass eine geöffnete Webseite bei laufendem PictoPy Bibliotheksdaten lesen oder löschen könnte. Am 1. Januar 2027 ließ der Code von 1.2.0, 1.3.0-beta und des Entwicklungszweigs weiterhin alle Ursprünge zu.",
          "Zwei Versionen: Die Website nennt 1.2.0, die [Releases-Seite](https://github.com/AOSSIE-Org/PictoPy/releases) führt 1.3.0-beta als neuestes Release.",
          "Downloads: Am 1. Januar 2027 führten die Windows- und Linux-Buttons im README ins Leere; nutzen Sie die [Releases-Seite](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Vorsicht: Laut [Anleitung zum Teilen](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) kann das Relay im Internetmodus die Fotos mitlesen; der Netzwerkmodus nutzt unverschlüsseltes HTTP.",
          "Zusätzliche Downloads: Die KI-Modelle werden von GitHub geladen; die optionale semantische Suche braucht rund 1,5 GB.",
          "Alternativen: [Immich](/de/power-local-llm/immich-review) für Handy-Backups, [digiKam](/de/power-local-llm/digikam-review) als ausgereifter Desktop-Katalog."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "Was ist PictoPy?",
        content: [
          "**PictoPy ist eine Desktop-App, die eine Foto- und Videosammlung verwaltet und lokal analysiert.** Sie basiert auf Tauri, React, Rust und Python und wird von AOSSIE unter GPL-3.0 unter [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy) veröffentlicht.",
          "Das Projekt nennt YOLOv11 für die Objekterkennung, FaceNet für Gesichter und optional SigLIP2 für die Suche per Beschreibung. Zudem bildet die App „Erinnerungen“ aus Datum und Ort."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**PictoPy wird von den GitHub-Releases des Projekts geladen; die Website verlinkt dieselben Dateien, ein App-Store wird nicht genutzt.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Windows",
            Bezug: "Setup-.exe, in 1.3.0-beta rund 109 MB: [Releases](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            Option: "macOS",
            Bezug: "Gepackte App (.app.tar.gz) für Apple Silicon, rund 176 MB"
          },
          {
            Option: "Linux",
            Bezug: ".deb-Paket, rund 503 MB"
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos, GPL-3.0"
          },
          {
            Option: "Website",
            Bezug: "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "Die Dateigrößen gelten für die Dateien von 1.3.0-beta am 1. Januar 2027. Version 1.2.0 bleibt auf der Releases-Seite verfügbar."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit PictoPy",
        content: "**Installieren, Fotoordner hinzufügen und analysieren lassen.**",
        numberedItems: [
          "Laden Sie die Datei für Ihr System von der [Releases-Seite](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Installieren: Setup-.exe unter Windows, .deb unter Linux oder das .app.tar.gz auf einem Mac mit Apple Silicon entpacken.",
          "Fotoordner hinzufügen und die Analyse abwarten; die KI-Modelle werden von GitHub geladen.",
          "Optional: semantische Suche (rund 1,5 GB) aktivieren, um per Beschreibung zu suchen.",
          "Optional: Personen in Videos unter Settings → Video Tagging einschalten und dann Scan videos nutzen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Das Projekt nennt die Betriebssysteme, aber keine Mindestanforderungen an Speicher oder Grafikkarte.**"
        ],
        columns: [
          "Punkt",
          "Angaben des Projekts"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben des Projekts": "Windows, macOS, Linux"
          },
          {
            Punkt: "Speicher und GPU",
            "Angaben des Projekts": "Kein Minimum angegeben"
          },
          {
            Punkt: "Zusatzdownload",
            "Angaben des Projekts": "Rund 1,5 GB für die semantische Suche, falls aktiviert"
          },
          {
            Punkt: "Internet",
            "Angaben des Projekts": "Für App und Modelle erforderlich"
          }
        ],
        note: "Große Sammlungen brauchen länger; Zahlen nennt das Projekt nicht."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die folgenden Funktionen nennen die Projektseiten und das Repository.**"
        ],
        items: [
          "**Gesichtergruppen.** Gesichter werden auf dem Gerät gruppiert; Sie können nach einer oder mehreren Personen suchen.",
          "**Objekte und Suche.** Fotos werden nach erkannten Objekten verschlagwortet; die optionale semantische Suche versteht Beschreibungen.",
          "**Videos.** Videos lassen sich verschlagworten; die Personensuche in Videos ist standardmäßig aus.",
          "**Erinnerungen.** Fotos werden nach Datum und Ort gruppiert.",
          "**Metadatenexport.** Schreibt auf Wunsch Tags, Gesichter und Alben in PNG-Dateien; standardmäßig aus."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Beispiele aus der [Funktionsdokumentation](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "Nach einer oder mehreren Personen gleichzeitig suchen.",
          "Eine Person anhand eines Gesichts aus Foto oder Webcam finden.",
          "Bei aktivierter semantischer Suche „beach sunset“ oder „two people hugging“ eingeben.",
          "Unter Erinnerungen Fotos vom selben Datum früherer Jahre oder eine Reise nach Ort ansehen.",
          "Ein Album in der Beta 1.3.0 mit Passwort im eigenen WLAN teilen ([Anleitung zum Teilen](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Punkte aus der Dokumentation und aus Nutzermeldungen.**",
        items: [
          "Erwarten, dass ein Freigabelink nach dem Beenden von PictoPy noch funktioniert: Freigaben enden mit der App.",
          "Für die Netzwerkfreigabe ein Gäste-WLAN nutzen: Solche Netze blockieren oft den Verkehr zwischen Geräten.",
          "Metadatenexport für JPEG oder HEIC erwarten: Geschrieben werden nur PNG-Dateien, das Zurücklesen ist noch nicht gebaut.",
          "Nutzermeldung: [Der Metadatenexport ändert das Änderungsdatum der Datei](https://github.com/AOSSIE-Org/PictoPy/issues/1788); legen Sie vorher eine Sicherung an.",
          "Nutzermeldungen: Der Modell-Manager kann nach fehlgeschlagenem Download hängen, die Live-Synchronisierung kann bei einem nicht lesbaren Ordner stoppen, und Suchwörter im Plural können ohne Treffer bleiben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Projekt findet die Analyse auf Ihrem Rechner statt, die Daten liegen lokal in SQLite.** Die [Datenschutzerklärung](https://pictopy.aossie.org/en/privacy) der Website gilt nur für die Website und verweist für die App auf das Repository.",
          "Nach außen führt das Teilen. In der Beta 1.3.0 können Sie ein Album im eigenen Netz oder über localhost.run im Internet freigeben. Laut Anleitung ist im Internetmodus das Passwort voreingestellt, Freigaben enden beim Schließen der App, und das Relay kann die Fotos sehen.",
          "Eine offene GitHub-Meldung betrifft außerdem den lokalen Server auf Ihrem Rechner; siehe den Sicherheitspunkt oben."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Desktop-Nutzer**, die Gesichts- und Objektsuche ohne Cloud-Konto wollen.",
          "**Open-Source-Nutzer**, die den Code prüfen oder ändern möchten.",
          "**Tester**, die mit einer Beta leben können, wenn sie Alben teilen wollen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Immich](/de/power-local-llm/immich-review)",
            Plattformen: "Server in Docker, Apps für iOS und Android",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Selbst gehosteter Server mit Handy-Backup"
          },
          {
            App: "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            Plattformen: "Server in Docker, Browser",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Selbst gehostete Bibliothek mit Bezahlstufen"
          },
          {
            App: "[digiKam](/de/power-local-llm/digikam-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-2.0-or-later",
            "Wichtigster Unterschied": "Etablierter Fotomanager mit Bearbeitung"
          },
          {
            App: "[Tonfotos](/de/power-local-llm/tonfotos-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Archivverwaltung mit Stammbäumen und Duplikatsuche"
          }
        ],
        note: "Prüfen Sie vor der Wahl Preis, Lizenz und Plattformen auf der Seite der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist PictoPy kostenlos?",
            a: "Ja. Das Projekt beschreibt es als kostenlos und quelloffen unter GPL-3.0, ohne Abo."
          },
          {
            q: "Funktioniert PictoPy offline?",
            a: "Laut Projekt laufen Erkennung und Suche nach dem Laden von App und Modellen ohne Verbindung. Das Teilen übers Internet braucht eine Verbindung."
          },
          {
            q: "Gibt es eine Handy-App?",
            a: "Nein. PictoPy ist eine Desktop-App; geteilte Alben öffnen sich im Browser."
          },
          {
            q: "Welche Version sollte ich installieren?",
            a: "1.2.0 ist die von der Website genannte Version. 1.3.0-beta ist neuer und kann teilen, ist aber als Beta gekennzeichnet."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "PictoPy passt zu Desktop-Nutzern, die kostenlose Gesichts- und Objektsuche auf dem eigenen Rechner wollen und mit einem jungen Projekt leben können. Prüfen Sie, welche Version Sie installieren, betrachten Sie das Teilen übers Internet als Weitergabe über einen Dritten und lesen Sie die offene Sicherheitsmeldung, bevor Sie die App neben einem Browser laufen lassen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Offizielle Website](https://pictopy.aossie.org/en) — gelesen am 1. Januar 2027",
          "[README des Projekts](https://github.com/AOSSIE-Org/PictoPy) — gelesen am 1. Januar 2027",
          "[Releases-Seite](https://github.com/AOSSIE-Org/PictoPy/releases) — gelesen am 1. Januar 2027",
          "[Funktionsdokumentation](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — gelesen am 1. Januar 2027",
          "[Dokumentation zur Albumfreigabe](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — gelesen am 1. Januar 2027",
          "[Datenschutzerklärung](https://pictopy.aossie.org/en/privacy) — gelesen am 25. Dezember 2026",
          "[Nutzungsbedingungen](https://pictopy.aossie.org/en/terms) — gelesen am 25. Dezember 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Immich Review](/de/power-local-llm/immich-review) — selbst gehostetes Foto-Backup mit Handy-Apps.",
          "[PhotoPrism Review](/de/power-local-llm/photoprism-review) — selbst gehostete Bibliothek für den eigenen Server.",
          "[digiKam Review](/de/power-local-llm/digikam-review) — Desktop-Fotomanager mit lokaler KI.",
          "[Tonfotos Review](/de/power-local-llm/tonfotos-review) — Desktop-Archiv mit Gesichtserkennung.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PictoPy Review: Offline-Fotogalerie mit Gesichtssuche",
      description: "PictoPy sortiert Fotos auf Ihrem Rechner: Gesichtergruppen, Objekt-Tags, Suche in Worten und Personensuche per Gesicht aus einem Foto. Kostenlos, GPL-3.0.",
      url: "https://www.promptquorum.com/de/power-local-llm/pictopy-review",
      inLanguage: "de",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Menschen, die eine private Fotosammlung ohne Cloud-Konto mit KI auf dem eigenen Rechner sortieren möchten."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Startseite",
          item: "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PictoPy Review",
          item: "https://www.promptquorum.com/de/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "Avis PictoPy : galerie hors ligne et visages",
    seoTitle: "Avis PictoPy : galerie hors ligne et visages",
    intro: "[PictoPy](https://pictopy.aossie.org) est une galerie photo gratuite et open source pour Windows, macOS et Linux, proposée par AOSSIE, un organisme australien à but non lucratif. Elle étiquette les objets et regroupe les visages avec des modèles d'IA qui tournent sur votre ordinateur.",
    metaDescription: "PictoPy trie vos photos sur votre ordinateur : groupes de visages, étiquettes d'objets, recherche en mots et à partir d'un visage. Gratuit, GPL-3.0.",
    twitterDescription: "PictoPy est une galerie de bureau gratuite qui retrouve les personnes par leur visage, même via la webcam, avec des modèles sur votre ordinateur.",
    audience: "Personnes qui veulent trier leurs photos avec l’IA sur leur propre ordinateur, sans compte cloud.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy avis",
    targetKeywords: [
      "pictopy avis",
      "pictopy",
      "pictopy aossie",
      "galerie photo hors ligne ia",
      "reconnaissance faciale locale photos",
      "alternative open source google photos ordinateur"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**L'atout de PictoPy : retrouver des personnes dans vos dossiers par leur visage, plusieurs à la fois ou à partir d'une photo ou d'une prise webcam, avec des modèles exécutés sur votre ordinateur.** C'est une galerie de bureau gratuite sous GPL-3.0 pour Windows, macOS et Linux ; le projet cite aussi les étiquettes d'objets, la recherche en mots en option et les souvenirs par date et lieu.",
    quickAnswerTop: {
      fr: {
        question: "PictoPy garde-t-il les photos sur votre ordinateur ?",
        answer: "Pour l'étiquetage et la recherche, oui, selon le projet : l'analyse se fait sur votre appareil, y compris la recherche par un visage issu d'une photo ou de la webcam. Les photos d'un album que vous partagez dans la bêta 1.3.0 sont envoyées à qui ouvre votre lien, via un relais tiers en mode internet.",
        bullets: [
          "Gratuit sous GPL-3.0.",
          "Windows, macOS (version Apple Silicon) et Linux (.deb).",
          "Recherche de visages, d'objets et, en option, en mots sur l'appareil.",
          "Le site affiche 1.2.0 ; GitHub indique 1.3.0-beta comme dernière."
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
        label: "Avant d’installer PictoPy",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que PictoPy ?",
        anchor: "what-is-pictopy"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec PictoPy",
        anchor: "getting-started"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d'usage",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui s’adresse l’application",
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
        title: "En bref",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PictoPy est une galerie de bureau gratuite qui utilise des modèles d’IA sur votre ordinateur pour regrouper les visages, étiqueter les objets et chercher vos photos."
          },
          {
            type: "plain-terms",
            text: "Vous lui indiquez vos dossiers et il les classe par personnes et par contenu, sans envoi en ligne selon le projet."
          }
        ],
        items: [
          "Maintenance : les derniers changements de fond sur la branche de développement datent du 18 décembre 2026 ; la version la plus récente, 1.3.0-beta, du 23 octobre 2026.",
          "Version stable : la 1.2.0 du 16 juillet 2026 est celle que nomme le site.",
          "Partage : seule la bêta 1.3.0 le propose ; le mode internet utilise le relais localhost.run.",
          "Éditeur : AOSSIE, qui se présente comme une association australienne à but non lucratif."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas testé PictoPy. Cet avis s'appuie sur le site, le dépôt, les versions et la documentation, lus le 1 janvier 2027 ; la politique de confidentialité et les conditions, le 25 décembre 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer PictoPy",
        content: "**Choisissez la version avant de télécharger et lisez le guide de partage si vous comptez envoyer des albums.**",
        items: [
          "Sécurité : un [ticket ouvert depuis juillet 2026](https://github.com/AOSSIE-Org/PictoPy/issues/1360) signale que le serveur local accepte des requêtes de toute origine web sans connexion, si bien qu'une page ouverte pourrait lire ou supprimer des données de la bibliothèque pendant que PictoPy fonctionne. Le 1 janvier 2027, le code de 1.2.0, 1.3.0-beta et de la branche de développement autorisait toujours toutes les origines.",
          "Deux versions : le site nomme la 1.2.0, la [page des versions](https://github.com/AOSSIE-Org/PictoPy/releases) présente la 1.3.0-beta comme la dernière.",
          "Téléchargements : le 1 janvier 2027, les boutons Windows et Linux du README renvoyaient « introuvable » ; utilisez la [page des versions](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Prudence : selon le [guide de partage](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md), le relais du mode internet peut lire les photos au passage, et le mode réseau utilise du HTTP non chiffré.",
          "Téléchargements en plus : les modèles d’IA viennent de GitHub ; la recherche sémantique facultative ajoute environ 1,5 Go.",
          "Alternatives : [Immich](/fr/power-local-llm/immich-review) pour la sauvegarde du téléphone, [digiKam](/fr/power-local-llm/digikam-review) pour un catalogue de bureau éprouvé."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "Qu’est-ce que PictoPy ?",
        content: [
          "**PictoPy est une application de bureau qui gère une photothèque et une vidéothèque et les analyse en local.** Construite avec Tauri, React, Rust et Python, elle est publiée par AOSSIE sous GPL-3.0 sur [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy).",
          "Le projet cite YOLOv11 pour les objets, FaceNet pour les visages et, en option, SigLIP2 pour la recherche par description. Il compose aussi des « souvenirs » à partir des dates et des lieux."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**PictoPy se télécharge depuis les versions GitHub du projet ; le site renvoie vers les mêmes fichiers et aucune boutique d’applications n’est utilisée.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Windows",
            "Comment l’obtenir": "Installateur .exe, environ 109 Mo en 1.3.0-beta : [versions](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            Option: "macOS",
            "Comment l’obtenir": "Application compressée (.app.tar.gz) pour Apple Silicon, environ 176 Mo"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "Paquet .deb, environ 503 Mo"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit, GPL-3.0"
          },
          {
            Option: "Site",
            "Comment l’obtenir": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "Les tailles sont celles des fichiers de la 1.3.0-beta au 1 janvier 2027. La version 1.2.0 reste disponible sur la page des versions."
      },
      setup: {
        id: "getting-started",
        title: "Bien démarrer avec PictoPy",
        content: "**Installez, ajoutez vos dossiers de photos et laissez l'analyse se faire.**",
        numberedItems: [
          "Téléchargez le fichier de votre système depuis la [page des versions](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Installez : le .exe sous Windows, le .deb sous Linux, ou décompressez le .app.tar.gz sur un Mac Apple Silicon.",
          "Ajoutez vos dossiers et attendez l'analyse ; les modèles d'IA sont téléchargés depuis GitHub.",
          "En option : activez la recherche sémantique (environ 1,5 Go) pour chercher par description.",
          "En option : activez les personnes dans les vidéos via Settings → Video Tagging, puis Scan videos."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Le projet indique les systèmes pris en charge, mais aucun minimum de mémoire ou de carte graphique.**"
        ],
        columns: [
          "Élément",
          "Ce que dit le projet"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que dit le projet": "Windows, macOS, Linux"
          },
          {
            "Élément": "Mémoire et GPU",
            "Ce que dit le projet": "Aucun minimum indiqué"
          },
          {
            "Élément": "Téléchargement en plus",
            "Ce que dit le projet": "Environ 1,5 Go pour la recherche sémantique, si activée"
          },
          {
            "Élément": "Internet",
            "Ce que dit le projet": "Nécessaire pour l’application et les modèles"
          }
        ],
        note: "Les grandes photothèques prennent plus de temps à analyser ; aucun chiffre n’est donné."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les fonctions ci-dessous figurent sur les pages et le dépôt du projet.**"
        ],
        items: [
          "**Groupes de visages.** Les visages sont regroupés sur l’appareil et vous pouvez chercher une ou plusieurs personnes.",
          "**Objets et recherche.** Les photos sont étiquetées par objets détectés ; la recherche sémantique facultative accepte une description.",
          "**Vidéos.** Les vidéos peuvent être étiquetées ; la recherche de personnes dans les vidéos est désactivée par défaut.",
          "**Souvenirs.** Les photos sont regroupées par date et lieu.",
          "**Export de métadonnées.** Écrit au choix les étiquettes, visages et albums dans les PNG ; désactivé par défaut."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'usage",
        content: "**Exemples tirés de la [documentation des fonctions](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "Chercher une personne ou plusieurs à la fois.",
          "Retrouver quelqu'un à partir d'un visage d'une photo ou de la webcam.",
          "Avec la recherche sémantique, saisir « beach sunset » ou « two people hugging ».",
          "Ouvrir les souvenirs : photos de la même date des années passées ou voyage par lieu.",
          "Partager un album sur votre Wi-Fi avec mot de passe, dans la bêta 1.3.0 ([guide de partage](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points tirés de la documentation et de signalements d'utilisateurs.**",
        items: [
          "Attendre qu'un lien partagé fonctionne après la fermeture de PictoPy : le partage s'arrête avec l'application.",
          "Utiliser un Wi-Fi invité pour un partage réseau : il bloque souvent les échanges entre appareils.",
          "Attendre un export de métadonnées en JPEG ou HEIC : seuls les PNG sont écrits, et la relecture n'est pas encore codée.",
          "Signalement d'utilisateur : [l'export de métadonnées modifie la date du fichier](https://github.com/AOSSIE-Org/PictoPy/issues/1788) ; sauvegardez d'abord.",
          "Signalements : le gestionnaire de modèles peut rester bloqué après un téléchargement raté, la synchronisation en direct peut s'arrêter sur un dossier illisible, et les mots au pluriel peuvent ne rien renvoyer."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le projet indique que l’analyse a lieu sur votre machine et que les données sont stockées localement dans SQLite.** La [politique de confidentialité](https://pictopy.aossie.org/en/privacy) du site ne couvre que le site et renvoie au dépôt pour l’application.",
          "La sortie, c’est le partage. Dans la bêta 1.3.0, vous pouvez publier un album sur votre réseau, ou sur internet via localhost.run. Le guide précise que le mot de passe est activé par défaut en mode internet, que les partages s’arrêtent à la fermeture et que le relais peut voir les photos.",
          "Un ticket GitHub ouvert concerne aussi le serveur local de votre ordinateur ; voir le point sécurité plus haut."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’application",
        items: [
          "**Les utilisateurs de bureau** qui veulent chercher visages et objets sans compte cloud.",
          "**Les adeptes de l’open source** qui veulent examiner ou modifier le code.",
          "**Les testeurs** à l’aise avec une bêta, s’ils veulent partager des albums."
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
            Application: "[Immich](/fr/power-local-llm/immich-review)",
            Plateformes: "Serveur Docker, applications iOS et Android",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Serveur auto-hébergé avec sauvegarde du téléphone"
          },
          {
            Application: "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            Plateformes: "Serveur Docker, navigateur",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Photothèque auto-hébergée avec offres payantes"
          },
          {
            Application: "[digiKam](/fr/power-local-llm/digikam-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-2.0-or-later",
            "Différence principale": "Gestionnaire ancien avec outils de retouche"
          },
          {
            Application: "[Tonfotos](/fr/power-local-llm/tonfotos-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Archives avec arbres généalogiques et doublons"
          }
        ],
        note: "Comparez le prix, la licence et les plateformes sur la page de chaque application avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PictoPy est-il gratuit ?",
            a: "Oui. Le projet le présente comme gratuit et open source sous GPL-3.0, sans abonnement."
          },
          {
            q: "PictoPy fonctionne-t-il hors ligne ?",
            a: "Selon le projet, l’indexation et la recherche marchent sans connexion une fois l’application et les modèles téléchargés. Le partage par internet exige une connexion."
          },
          {
            q: "Existe-t-il une application mobile ?",
            a: "Non. PictoPy est une application de bureau ; les albums partagés s’ouvrent dans un navigateur."
          },
          {
            q: "Quelle version installer ?",
            a: "La 1.2.0 est celle que nomme le site. La 1.3.0-beta est plus récente et ajoute le partage, mais elle est étiquetée bêta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PictoPy convient aux utilisateurs de bureau qui veulent une recherche gratuite de visages et d'objets sur leur ordinateur et acceptent un projet jeune. Vérifiez la version installée, considérez que le partage par Internet passe par un tiers et lisez le ticket de sécurité ouvert avant de l'utiliser avec un navigateur."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site officiel](https://pictopy.aossie.org/en) — consulté le 1 janvier 2027",
          "[README du projet](https://github.com/AOSSIE-Org/PictoPy) — consulté le 1 janvier 2027",
          "[Page des versions](https://github.com/AOSSIE-Org/PictoPy/releases) — consulté le 1 janvier 2027",
          "[Documentation des fonctions](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — consulté le 1 janvier 2027",
          "[Documentation sur le partage d’albums](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — consulté le 1 janvier 2027",
          "[Politique de confidentialité](https://pictopy.aossie.org/en/privacy) — consulté le 25 décembre 2026",
          "[Conditions d’utilisation](https://pictopy.aossie.org/en/terms) — consulté le 25 décembre 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de Immich](/fr/power-local-llm/immich-review) — sauvegarde photo auto-hébergée avec applications mobiles.",
          "[Test de PhotoPrism](/fr/power-local-llm/photoprism-review) — photothèque auto-hébergée pour votre serveur.",
          "[Test de digiKam](/fr/power-local-llm/digikam-review) — gestionnaire de bureau avec IA locale.",
          "[Test de Tonfotos](/fr/power-local-llm/tonfotos-review) — archives de bureau avec reconnaissance faciale.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Avis PictoPy : galerie hors ligne et visages",
      description: "PictoPy trie vos photos sur votre ordinateur : groupes de visages, étiquettes d'objets, recherche en mots et à partir d'un visage. Gratuit, GPL-3.0.",
      url: "https://www.promptquorum.com/fr/power-local-llm/pictopy-review",
      inLanguage: "fr",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Personnes qui veulent trier leurs photos avec l’IA sur leur propre ordinateur, sans compte cloud."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Test de PictoPy",
          item: "https://www.promptquorum.com/fr/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "PictoPyレビュー：顔で探せるオフライン写真管理",
    seoTitle: "PictoPyレビュー：顔で探せるオフライン写真管理",
    intro: "[PictoPy](https://pictopy.aossie.org)は、オーストラリアの非営利団体AOSSIEによる、Windows、macOS、Linux向けの無料オープンソース写真ギャラリーです。手元のパソコンで動くAIモデルで物体にタグを付け、顔をまとめます。",
    metaDescription: "PictoPyは手元のパソコンで写真を整理します。顔のグループ化、物体タグ、言葉での検索、別の写真の顔を使った人物検索に対応。GPL-3.0で無料です。",
    twitterDescription: "PictoPyは、ウェブカメラの顔からでも人物を探せる無料のデスクトップ写真ギャラリー。モデルは手元で動きます。",
    audience: "クラウドのアカウントを使わず、手元のパソコンのAIで写真を整理したい人。",
    readTime: "6分で読めます",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy レビュー",
    targetKeywords: [
      "pictopy レビュー",
      "pictopy",
      "pictopy aossie",
      "オフライン 写真管理 ai",
      "ローカル 顔認識 写真アプリ",
      "googleフォト 代替 オープンソース"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PictoPyの強みは、写真フォルダ内の人物を顔で探せることです。複数人をまとめて、また写真やウェブカメラの顔からも検索でき、モデルは手元のパソコンで動きます。** Windows、macOS、Linux向けのGPL-3.0の無料デスクトップギャラリーで、物体タグ、任意の言葉での検索、日付と場所の思い出機能も挙げられています。",
    quickAnswerTop: {
      ja: {
        question: "PictoPyは写真を手元に保ちますか。",
        answer: "プロジェクトによると、タグ付けと検索については、はい。写真やウェブカメラの顔を使う検索も含め、解析は端末上で行われます。1.3.0ベータで共有を選んだアルバムの写真は、リンクを開いた相手に送られ、インターネットモードでは第三者の中継サービスを経由します。",
        bullets: [
          "GPL-3.0で無料。",
          "Windows、macOS（Apple Silicon版）、Linux（.deb）。",
          "顔、物体、任意の言葉による検索を端末上で実行。",
          "公式サイトは1.2.0、GitHubの最新表示は1.3.0-beta。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "PictoPyをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "PictoPyとは",
        anchor: "what-is-pictopy"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "PictoPyの始め方",
        anchor: "getting-started"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合・代替アプリ",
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
        label: "情報源",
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
            text: "PictoPyは、手元のパソコンのAIモデルで顔をまとめ、物体をタグ付けし、写真を検索できる無料のデスクトップギャラリーです。"
          },
          {
            type: "plain-terms",
            text: "写真フォルダーを指定すると人物や内容で整理され、プロジェクトによればアップロードはされません。"
          }
        ],
        items: [
          "保守状況：開発ブランチの実質的な最新変更は2026年12月18日、最新リリース1.3.0-betaは2026年10月23日です。",
          "安定版：公式サイトが挙げるのは2026年7月16日の1.2.0です。",
          "共有：機能があるのは1.3.0ベータのみで、インターネットモードは中継サービスlocalhost.runを使います。",
          "提供元：AOSSIE（オーストラリアの非営利団体と自称）。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはPictoPyを実機で試していません。本レビューは公式サイト、リポジトリ、リリース、ドキュメント（2027年1月1日確認）に基づきます。プライバシーポリシーと利用規約は2026年12月25日に確認しました。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PictoPyをインストールする前に",
        content: "**ダウンロード前にバージョンを決め、アルバムを人に送る場合は共有ガイドを読んでください。**",
        items: [
          "セキュリティ：[2026年7月から未解決の課題](https://github.com/AOSSIE-Org/PictoPy/issues/1360)は、ローカルサーバーがログインなしで任意のWebオリジンからの要求を受け付けるため、PictoPyの起動中は開いているWebページがライブラリのデータを読み取りや削除できる可能性があると報告しています。2027年1月1日時点で、1.2.0、1.3.0-beta、開発ブランチのコードはすべてのオリジンを許可したままでした。",
          "バージョンが2つ：公式サイトは1.2.0、[リリースページ](https://github.com/AOSSIE-Org/PictoPy/releases)は1.3.0-betaを最新としています。",
          "ダウンロード：2027年1月1日時点で、READMEのWindows版とLinux版のボタンは「見つかりません」になりました。[リリースページ](https://github.com/AOSSIE-Org/PictoPy/releases)を使ってください。",
          "注意：[共有ガイド](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md)によれば、インターネットモードでは中継が通過する写真を読めます。ネットワークモードは暗号化されないHTTPです。",
          "追加ダウンロード：AIモデルはGitHubから取得し、任意の意味検索には約1.5GBが必要です。",
          "代替：スマホのバックアップなら[Immich](/ja/power-local-llm/immich-review)、実績あるデスクトップ管理なら[digiKam](/ja/power-local-llm/digikam-review)。"
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "PictoPyとは",
        content: [
          "**PictoPyは写真と動画のライブラリを管理し、端末内で解析するデスクトップアプリです。** Tauri、React、Rust、Pythonで作られ、AOSSIEがGPL-3.0で[AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy)に公開しています。",
          "物体検出にYOLOv11、顔認識にFaceNet、任意で説明文による検索にSigLIP2を使うと記載されています。日付と場所から「思い出」も作ります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**PictoPyはプロジェクトのGitHubリリースから入手します。公式サイトも同じファイルにリンクし、アプリストアは使いません。**"
        ],
        columns: [
          "項目",
          "入手先・内容"
        ],
        rows: [
          {
            "項目": "Windows",
            "入手先・内容": "セットアップ.exe（1.3.0-betaで約109MB）：[リリース](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "項目": "macOS",
            "入手先・内容": "Apple Silicon向けの圧縮アプリ（.app.tar.gz）、約176MB"
          },
          {
            "項目": "Linux",
            "入手先・内容": ".debパッケージ、約503MB"
          },
          {
            "項目": "価格",
            "入手先・内容": "無料、GPL-3.0"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "ファイルサイズは2027年1月1日時点の1.3.0-betaのものです。1.2.0もリリースページから入手できます。"
      },
      setup: {
        id: "getting-started",
        title: "PictoPyの始め方",
        content: "**インストールし、写真フォルダを追加して解析させます。**",
        numberedItems: [
          "[リリースページ](https://github.com/AOSSIE-Org/PictoPy/releases)からお使いのOS向けファイルを入手します。",
          "Windowsは.exe、Linuxは.debでインストールし、Apple SiliconのMacは.app.tar.gzを展開します。",
          "写真フォルダを追加して解析を待ちます。AIモデルはGitHubからダウンロードされます。",
          "任意：意味検索（約1.5 GB）を有効にすると、説明文で検索できます。",
          "任意：Settings → Video Taggingで動画内の人物を有効にし、Scan videosを実行します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**対応OSは示されていますが、必要メモリやグラフィックボードの下限は記載されていません。**"
        ],
        columns: [
          "項目",
          "プロジェクトの記載"
        ],
        rows: [
          {
            "項目": "OS",
            "プロジェクトの記載": "Windows、macOS、Linux"
          },
          {
            "項目": "メモリとGPU",
            "プロジェクトの記載": "下限の記載なし"
          },
          {
            "項目": "追加ダウンロード",
            "プロジェクトの記載": "意味検索を有効にする場合は約1.5GB"
          },
          {
            "項目": "インターネット",
            "プロジェクトの記載": "アプリとモデルの取得に必要"
          }
        ],
        note: "大きなライブラリほど解析に時間がかかりますが、数値は示されていません。"
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**次の機能はプロジェクトのページとリポジトリに掲載されています。**"
        ],
        items: [
          "**顔のグループ化。** 端末内で顔をまとめ、1人または複数人で検索できます。",
          "**物体タグと検索。** 検出した物体でタグ付けし、任意の意味検索では説明文で探せます。",
          "**動画。** 動画のタグ付けに対応し、動画内の人物検索は初期状態でオフです。",
          "**思い出。** 日付と場所で写真をまとめます。",
          "**メタデータ書き出し。** タグ・顔・アルバムをPNGに保存できます（初期状態はオフ）。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: "**[機能ドキュメント](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md)の例です。**",
        items: [
          "一人または複数人をまとめて検索する。",
          "写真やウェブカメラの顔から人物を探す。",
          "意味検索を有効にして「beach sunset」や「two people hugging」と入力する。",
          "思い出機能で、過去の同じ日の写真や場所ごとの旅行を見る。",
          "1.3.0ベータで、パスワード付きのアルバムを自宅のWi-Fiで共有する（[共有ガイド](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md)）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: "**ドキュメントと利用者の報告にある点です。**",
        items: [
          "PictoPyを閉じた後も共有リンクが使えると思う。共有はアプリとともに終了します。",
          "ゲスト用Wi-Fiでネットワーク共有する。端末間の通信が遮断されることがよくあります。",
          "JPEGやHEICにもメタデータを書き出せると思う。書き込むのはPNGのみで、読み戻し機能は未実装です。",
          "利用者の報告：[メタデータ書き出しでファイルの更新日時が変わる](https://github.com/AOSSIE-Org/PictoPy/issues/1788)。先にバックアップしてください。",
          "利用者の報告：ダウンロード失敗後にモデルマネージャーが止まったままになる、読み取れないフォルダがあるとライブ同期が停止する、複数形の検索語で結果が出ないことがあります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロジェクトによれば解析はお使いの端末で行われ、データはSQLiteにローカル保存されます。** 公式サイトの[プライバシーポリシー](https://pictopy.aossie.org/en/privacy)はサイトのみが対象で、アプリについてはリポジトリを案内しています。",
          "外へ出る経路は共有です。1.3.0ベータでは、同じネットワーク内、またはlocalhost.run経由でインターネットにアルバムを公開できます。ガイドによれば、インターネットモードではパスワードが初期設定で有効になり、アプリを閉じると共有は終了し、中継は写真を見ることができます。",
          "手元のパソコンのローカルサーバーについても未解決の課題があります。上のセキュリティの項目をご覧ください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**クラウドなし**で顔や物体を検索したいパソコン利用者。",
          "**オープンソース**を重視し、コードを確認・改変したい人。",
          "アルバム共有を使いたく、**ベータ版**でも構わない人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合・代替アプリ",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Immich](/ja/power-local-llm/immich-review)",
            "対応環境": "Dockerのサーバー、iOS・Androidアプリ",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "スマホのバックアップができる自前サーバー型"
          },
          {
            "アプリ": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "対応環境": "Dockerのサーバー、ブラウザー",
            "価格／ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "有料プランもある自前ホスト型"
          },
          {
            "アプリ": "[digiKam](/ja/power-local-llm/digikam-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／GPL-2.0-or-later",
            "主な違い": "編集機能を持つ実績ある写真管理"
          },
          {
            "アプリ": "[Tonfotos](/ja/power-local-llm/tonfotos-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "フリーミアム／非公開ソース",
            "主な違い": "家系図と重複削除を備えた保管ソフト"
          }
        ],
        note: "選ぶ前に、各アプリのページで現在の価格、ライセンス、対応環境を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PictoPyは無料ですか",
            a: "はい。プロジェクトはGPL-3.0の無料オープンソースで、サブスクリプションはないと説明しています。"
          },
          {
            q: "オフラインで使えますか",
            a: "プロジェクトによれば、アプリとモデルの取得後はタグ付けと検索が接続なしで動きます。インターネット共有には接続が必要です。"
          },
          {
            q: "スマホアプリはありますか",
            a: "ありません。PictoPyはデスクトップアプリで、共有アルバムはブラウザーで開きます。"
          },
          {
            q: "どのバージョンを入れるべきですか",
            a: "公式サイトが挙げるのは1.2.0です。1.3.0-betaは新しく共有に対応しますが、ベータ版です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "PictoPyは、手元のパソコンで顔と物体を無料で検索したく、若いプロジェクトを受け入れられる人に向きます。インストールする版を確認し、インターネット共有は第三者を経由すると考え、ブラウザーと併用する前に未解決のセキュリティ課題を読んでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[公式サイト](https://pictopy.aossie.org/en) — 2027年1月1日に確認",
          "[プロジェクトのREADME](https://github.com/AOSSIE-Org/PictoPy) — 2027年1月1日に確認",
          "[リリースページ](https://github.com/AOSSIE-Org/PictoPy/releases) — 2027年1月1日に確認",
          "[機能のドキュメント](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — 2027年1月1日に確認",
          "[アルバム共有のドキュメント](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — 2027年1月1日に確認",
          "[プライバシーポリシー](https://pictopy.aossie.org/en/privacy) — 2026年12月25日に確認",
          "[利用規約](https://pictopy.aossie.org/en/terms) — 2026年12月25日に確認"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Immichレビュー](/ja/power-local-llm/immich-review) — スマホアプリ付きの自前ホスト型写真バックアップ。",
          "[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review) — 自分のサーバーで動かす写真ライブラリ。",
          "[digiKamレビュー](/ja/power-local-llm/digikam-review) — ローカルAIを備えたデスクトップ写真管理。",
          "[Tonfotosレビュー](/ja/power-local-llm/tonfotos-review) — 顔認識を備えたデスクトップ保管ソフト。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PictoPyレビュー：顔で探せるオフライン写真管理",
      description: "PictoPyは手元のパソコンで写真を整理します。顔のグループ化、物体タグ、言葉での検索、別の写真の顔を使った人物検索に対応。GPL-3.0で無料です。",
      url: "https://www.promptquorum.com/ja/power-local-llm/pictopy-review",
      inLanguage: "ja",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "クラウドのアカウントを使わず、手元のパソコンのAIで写真を整理したい人。"
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "ホーム",
          item: "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PictoPyレビュー",
          item: "https://www.promptquorum.com/ja/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "PictoPy评测解读：可按人脸查找的离线相册",
    seoTitle: "PictoPy评测解读：可按人脸查找的离线相册",
    intro: "[PictoPy](https://pictopy.aossie.org) 是澳大利亚非营利组织 AOSSIE 开发的免费开源相册，支持 Windows、macOS 和 Linux。它用在本机运行的 AI 模型为物体打标签、按人脸分组。",
    metaDescription: "PictoPy 在自己的电脑上整理照片：人脸分组、物体标签、文字搜索，还能用另一张照片里的脸找人。GPL-3.0 免费开源，支持三大桌面系统。",
    twitterDescription: "PictoPy 是免费的桌面相册，用本机模型按人脸找人，甚至可用摄像头拍下的脸搜索。",
    audience: "希望不注册云账户、用自己电脑上的本地AI整理照片的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy 评测",
    targetKeywords: [
      "pictopy 评测",
      "pictopy",
      "pictopy aossie",
      "离线照片管理 ai",
      "本地人脸识别相册",
      "开源 google 相册替代 桌面版"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PictoPy 的强项：按人脸在你的照片文件夹里找人，可一次查多人，也可用照片或摄像头中的脸搜索，模型在你的电脑上运行。** 它是面向 Windows、macOS 和 Linux 的 GPL-3.0 免费桌面相册；项目还列出物体标签、可选的文字搜索以及按日期和地点的回忆功能。",
    quickAnswerTop: {
      zh: {
        question: "PictoPy 会把照片留在本机吗？",
        answer: "据项目说明，打标签和搜索时照片留在本机：分析在你的设备上进行，包括用照片或摄像头中的脸搜索。你在 1.3.0 测试版中选择分享的相册，照片会发送给打开链接的人，互联网模式下经由第三方中继。",
        bullets: [
          "GPL-3.0 免费。",
          "支持 Windows、macOS（Apple 芯片版）和 Linux（.deb）。",
          "人脸、物体及可选的文字搜索均在本机进行。",
          "官网显示 1.2.0；GitHub 最新版本为 1.3.0-beta。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 PictoPy 之前",
        anchor: "before-you-install"
      },
      {
        label: "PictoPy 是什么？",
        anchor: "what-is-pictopy"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "PictoPy 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "功能",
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合哪些用户",
        anchor: "who-should-use"
      },
      {
        label: "同类与替代工具",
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
        label: "相关阅读",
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
            text: "PictoPy 是一款免费桌面相册，用本机的 AI 模型归类人脸、标记物体并搜索照片。"
          },
          {
            type: "plain-terms",
            text: "指定照片文件夹后，它按人物和内容整理，项目方称不会上传。"
          }
        ],
        items: [
          "维护状态：开发分支最近的实质性改动日期为 2026年12月18日；最新版本 1.3.0-beta 发布于 2026年10月23日。",
          "稳定版：官网列出的是 2026年7月16日 发布的 1.2.0。",
          "分享：只有 1.3.0 测试版具备；互联网模式使用中继服务 localhost.run。",
          "发布方：AOSSIE，自称为澳大利亚非营利组织。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 PictoPy 做过上手体验。本文基于官网、代码仓库、发布页和文档，查阅于 2027年1月1日；隐私政策和使用条款查阅于 2026年12月25日。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 PictoPy 之前",
        content: "**下载前先选定版本；如果打算把相册发给别人，请先阅读分享指南。**",
        items: [
          "安全：一个[自 2026 年 7 月起未关闭的问题](https://github.com/AOSSIE-Org/PictoPy/issues/1360)报告称，本地服务器在无登录验证的情况下接受任意网页来源的请求，因此在 PictoPy 运行时，你打开的网页可能读取或删除照片库数据。2027年1月1日，1.2.0、1.3.0-beta 和开发分支的代码仍允许所有来源。",
          "两个版本：官网写的是 1.2.0，而[版本发布页](https://github.com/AOSSIE-Org/PictoPy/releases)把 1.3.0-beta 列为最新。",
          "下载：2027年1月1日时，README 中的 Windows 和 Linux 按钮返回“未找到”；请使用[发布页](https://github.com/AOSSIE-Org/PictoPy/releases)。",
          "注意：按[分享指南](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md)的说法，互联网模式下中继可以读取经过的照片，局域网模式使用未加密的 HTTP。",
          "额外下载：AI 模型从 GitHub 获取；可选的语义搜索约需 1.5 GB。",
          "替代方案：需要手机备份可看 [Immich](/zh/power-local-llm/immich-review)，想要成熟的桌面管理工具可看 [digiKam](/zh/power-local-llm/digikam-review)。"
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "PictoPy 是什么？",
        content: [
          "**PictoPy 是一款管理照片和视频库并在本机分析的桌面应用。** 它用 Tauri、React、Rust 和 Python 构建，由 AOSSIE 以 GPL-3.0 发布在 [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy)。",
          "项目列出用 YOLOv11 检测物体、FaceNet 识别人脸，并可选用 SigLIP2 按描述搜索；还会根据日期和地点生成“回忆”。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**PictoPy 从项目的 GitHub 版本发布页下载；官网链接到同样的文件，不通过应用商店。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "Windows",
            "获取方式": "安装程序 .exe，1.3.0-beta 约 109 MB：[版本发布页](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "选项": "macOS",
            "获取方式": "Apple Silicon 压缩应用包（.app.tar.gz），约 176 MB"
          },
          {
            "选项": "Linux",
            "获取方式": ".deb 安装包，约 503 MB"
          },
          {
            "选项": "价格",
            "获取方式": "免费，GPL-3.0"
          },
          {
            "选项": "官网",
            "获取方式": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "文件大小为 2027年1月1日 时 1.3.0-beta 发布文件的大小。1.2.0 仍可在发布页下载。"
      },
      setup: {
        id: "getting-started",
        title: "PictoPy 上手步骤",
        content: "**安装、添加照片文件夹，然后让它分析。**",
        numberedItems: [
          "从[发布页](https://github.com/AOSSIE-Org/PictoPy/releases)下载适合你系统的文件。",
          "安装：Windows 用 .exe，Linux 用 .deb，Apple 芯片的 Mac 解压 .app.tar.gz。",
          "添加照片文件夹并等待分析；AI 模型从 GitHub 下载。",
          "可选：启用语义搜索（约 1.5 GB），用描述来搜索。",
          "可选：在 Settings → Video Tagging 中开启视频人物识别，再运行 Scan videos。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**项目说明了支持的操作系统，但没有给出内存或显卡的最低要求。**"
        ],
        columns: [
          "项目",
          "项目说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "项目说明": "Windows、macOS、Linux"
          },
          {
            "项目": "内存与显卡",
            "项目说明": "未说明最低要求"
          },
          {
            "项目": "额外下载",
            "项目说明": "启用语义搜索时约 1.5 GB"
          },
          {
            "项目": "网络",
            "项目说明": "下载应用和模型时需要"
          }
        ],
        note: "照片越多分析越久，项目未给出数据。"
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能列于项目页面和代码仓库。**"
        ],
        items: [
          "**人脸分组。** 在本机聚类人脸，可按一人或多人搜索。",
          "**物体标签与搜索。** 按检测到的物体打标签；可选语义搜索支持用描述查找。",
          "**视频。** 支持视频打标签，视频中找人默认关闭。",
          "**回忆。** 按日期和地点归组照片。",
          "**元数据导出。** 可把标签、人脸和相册写入 PNG 文件，默认关闭。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**来自[功能文档](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md)的例子。**",
        items: [
          "一次搜索一人或多人。",
          "用照片或摄像头中的脸找到某个人。",
          "启用语义搜索后输入“beach sunset”或“two people hugging”。",
          "打开回忆功能，查看往年同一天的照片或按地点整理的旅行。",
          "在 1.3.0 测试版中，设置密码后在家中 Wi-Fi 分享相册（[分享指南](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md)）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**来自文档和用户反馈的几点。**",
        items: [
          "以为关闭 PictoPy 后分享链接仍可用：分享随应用关闭而结束。",
          "用访客 Wi-Fi 做局域网分享：这类网络常阻止设备间通信。",
          "期待向 JPEG 或 HEIC 导出元数据：目前只写入 PNG，读回功能尚未实现。",
          "用户反馈：[元数据导出会改变文件修改时间](https://github.com/AOSSIE-Org/PictoPy/issues/1788)，请先备份。",
          "用户反馈：下载失败后模型管理器可能一直卡住，遇到无法读取的文件夹时实时同步可能停止，复数搜索词可能无结果。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**项目称分析在你的设备上进行，数据以 SQLite 存在本地。** 官网的[隐私政策](https://pictopy.aossie.org/en/privacy)只涵盖网站，应用部分指向代码仓库。",
          "数据外出的途径是分享。1.3.0 测试版可在局域网发布相册，或通过 localhost.run 发布到互联网。指南称互联网模式默认开启密码，关闭应用即结束分享，中继可以看到照片。",
          "GitHub 上另有一个未关闭的问题涉及本机的本地服务器，见上面的安全提示。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些用户",
        items: [
          "希望**不用云账户**就能搜索人脸和物体的桌面用户。",
          "看重**开源**、想查看或修改代码的人。",
          "愿意使用**测试版**、又需要分享相册的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代工具",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "Docker 服务器，iOS 与 Android 应用",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "支持手机备份的自托管服务器"
          },
          {
            "应用": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "平台": "Docker 服务器，浏览器访问",
            "价格／许可证": "免费增值 / AGPL-3.0",
            "主要区别": "带付费会员的自托管图库"
          },
          {
            "应用": "[digiKam](/zh/power-local-llm/digikam-review)",
            "平台": "Windows、macOS、Linux",
            "价格／许可证": "免费 / GPL-2.0-or-later",
            "主要区别": "带编辑工具的老牌照片管理器"
          },
          {
            "应用": "[Tonfotos](/zh/power-local-llm/tonfotos-review)",
            "平台": "Windows、macOS、Linux",
            "价格／许可证": "免费增值 / 闭源",
            "主要区别": "带家谱和去重功能的归档软件"
          }
        ],
        note: "选择前请在各应用页面核对当前价格、许可证和支持平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "PictoPy 免费吗？",
            a: "是的。项目称它是 GPL-3.0 下的免费开源软件，没有订阅。"
          },
          {
            q: "PictoPy 能离线使用吗？",
            a: "项目称下载好应用和模型后，打标签和搜索无需联网；互联网分享需要联网。"
          },
          {
            q: "有手机应用吗？",
            a: "没有。PictoPy 是桌面应用，分享的相册在浏览器中打开。"
          },
          {
            q: "应该安装哪个版本？",
            a: "官网列出的是 1.2.0。1.3.0-beta 更新并支持分享，但标注为测试版。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "PictoPy 适合想在自己电脑上免费按人脸和物体搜索、并能接受项目尚年轻的桌面用户。请确认安装的版本，把互联网分享视为经由第三方传输，并在与浏览器同时使用前阅读未关闭的安全问题。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[官方网站](https://pictopy.aossie.org/en) — 阅读于2027年1月1日",
          "[项目 README](https://github.com/AOSSIE-Org/PictoPy) — 阅读于2027年1月1日",
          "[版本发布页](https://github.com/AOSSIE-Org/PictoPy/releases) — 阅读于2027年1月1日",
          "[功能文档](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — 阅读于2027年1月1日",
          "[相册共享文档](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — 阅读于2027年1月1日",
          "[隐私政策](https://pictopy.aossie.org/en/privacy) — 阅读于2026年12月25日",
          "[使用条款](https://pictopy.aossie.org/en/terms) — 阅读于2026年12月25日"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Immich 评测](/zh/power-local-llm/immich-review) — 带手机应用的自托管照片备份。",
          "[PhotoPrism 评测](/zh/power-local-llm/photoprism-review) — 运行在自己服务器上的图库。",
          "[digiKam 评测](/zh/power-local-llm/digikam-review) — 带本地AI的桌面照片管理器。",
          "[Tonfotos 评测](/zh/power-local-llm/tonfotos-review) — 带人脸识别的桌面归档软件。",
          "[本地AI软件目录](/zh/directory) — 完整的本地AI工具目录"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PictoPy评测解读：可按人脸查找的离线相册",
      description: "PictoPy 在自己的电脑上整理照片：人脸分组、物体标签、文字搜索，还能用另一张照片里的脸找人。GPL-3.0 免费开源，支持三大桌面系统。",
      url: "https://www.promptquorum.com/zh/power-local-llm/pictopy-review",
      inLanguage: "zh",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "希望不注册云账户、用自己电脑上的本地AI整理照片的用户。"
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "首页",
          item: "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PictoPy 评测",
          item: "https://www.promptquorum.com/zh/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "Reseña de PictoPy: galería sin conexión con rostros",
    seoTitle: "Reseña de PictoPy: galería sin conexión con rostros",
    intro: "[PictoPy](https://pictopy.aossie.org) es una galería de fotos gratuita y de código abierto para Windows, macOS y Linux creada por AOSSIE, una entidad australiana sin ánimo de lucro. Etiqueta objetos y agrupa caras con modelos de IA que se ejecutan en tu ordenador.",
    metaDescription: "PictoPy ordena fotos en tu ordenador: grupos de caras, etiquetas de objetos, búsqueda con palabras y por un rostro de otra foto. Gratis, con GPL-3.0.",
    twitterDescription: "PictoPy es una galería de escritorio gratuita que encuentra personas por su cara, incluso desde la webcam, con modelos en tu ordenador.",
    audience: "Personas que quieren ordenar sus fotos con IA en su propio ordenador, sin cuenta en la nube.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy análisis",
    targetKeywords: [
      "pictopy análisis",
      "pictopy",
      "pictopy aossie",
      "galería de fotos sin conexión ia",
      "reconocimiento facial local fotos",
      "alternativa open source a google fotos escritorio"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El punto fuerte de PictoPy: encuentra personas en tus carpetas por la cara, varias a la vez o a partir de una foto o una captura de la webcam, con los modelos en tu ordenador.** Es una galería de escritorio gratuita con GPL-3.0 para Windows, macOS y Linux; el proyecto añade etiquetas de objetos, búsqueda opcional con palabras y recuerdos por fecha y lugar.",
    quickAnswerTop: {
      es: {
        question: "¿PictoPy mantiene las fotos en tu ordenador?",
        answer: "En el etiquetado y la búsqueda, sí, según el proyecto: el análisis se hace en tu equipo, incluida la búsqueda por un rostro de foto o webcam. Las fotos de un álbum que decidas compartir en la beta 1.3.0 se envían a quien abra tu enlace, en el modo internet a través de un relé de terceros.",
        bullets: [
          "Gratis con licencia GPL-3.0.",
          "Windows, macOS (versión para Apple Silicon) y Linux (.deb).",
          "Búsqueda de caras, objetos y, opcionalmente, con palabras en el equipo.",
          "La web muestra 1.2.0; GitHub da 1.3.0-beta como la última."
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
        label: "Antes de instalar PictoPy",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es PictoPy?",
        anchor: "what-is-pictopy"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con PictoPy",
        anchor: "getting-started"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
        title: "Resumen",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PictoPy es una galería de escritorio gratuita que usa modelos de IA en tu ordenador para agrupar caras, etiquetar objetos y buscar fotos."
          },
          {
            type: "plain-terms",
            text: "Le indicas tus carpetas y las ordena por personas y contenido, según el proyecto sin subirlas a internet."
          }
        ],
        items: [
          "Mantenimiento: los últimos cambios de fondo en la rama de desarrollo son del 18 de diciembre de 2026; la versión más reciente, 1.3.0-beta, del 23 de octubre de 2026.",
          "Versión estable: la 1.2.0 del 16 de julio de 2026 es la que nombra la web.",
          "Compartir: solo lo tiene la beta 1.3.0; el modo internet usa el relé localhost.run.",
          "Autor: AOSSIE, que se describe como una organización australiana sin ánimo de lucro."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado PictoPy. La reseña se basa en la web, el repositorio, las versiones y la documentación, leídos el 1 de enero de 2027; la privacidad y los términos, el 25 de diciembre de 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar PictoPy",
        content: "**Decide qué versión quieres antes de descargar y lee la guía de compartir si vas a enviar álbumes.**",
        items: [
          "Seguridad: una [incidencia abierta desde julio de 2026](https://github.com/AOSSIE-Org/PictoPy/issues/1360) informa de que el servidor local acepta peticiones de cualquier origen web sin inicio de sesión, por lo que una página abierta podría leer o borrar datos de la biblioteca mientras PictoPy funciona. El 1 de enero de 2027 el código de 1.2.0, 1.3.0-beta y la rama de desarrollo seguía permitiendo todos los orígenes.",
          "Dos versiones: la web nombra la 1.2.0; la [página de versiones](https://github.com/AOSSIE-Org/PictoPy/releases) marca la 1.3.0-beta como la última.",
          "Descargas: el 1 de enero de 2027 los botones de Windows y Linux del README daban “no encontrado”; usa la [página de versiones](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Cuidado: según la [guía de compartir](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md), el relé del modo internet puede leer las fotos al pasar, y el modo de red usa HTTP sin cifrar.",
          "Descargas extra: los modelos de IA se bajan de GitHub; la búsqueda semántica opcional añade unos 1,5 GB.",
          "Alternativas: [Immich](/es/power-local-llm/immich-review) para copias del móvil, [digiKam](/es/power-local-llm/digikam-review) como catálogo de escritorio consolidado."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "¿Qué es PictoPy?",
        content: [
          "**PictoPy es una app de escritorio que gestiona una biblioteca de fotos y vídeos y la analiza en local.** Está hecha con Tauri, React, Rust y Python y AOSSIE la publica con GPL-3.0 en [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy).",
          "El proyecto cita YOLOv11 para objetos, FaceNet para caras y, opcionalmente, SigLIP2 para buscar por descripción. También crea «recuerdos» a partir de fechas y lugares."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**PictoPy se descarga de las versiones de GitHub del proyecto; la web enlaza los mismos archivos y no usa ninguna tienda de apps.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerla"
        ],
        rows: [
          {
            "Opción": "Windows",
            "Cómo obtenerla": "Instalador .exe, unos 109 MB en 1.3.0-beta: [versiones](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerla": "App comprimida (.app.tar.gz) para Apple Silicon, unos 176 MB"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerla": "Paquete .deb, unos 503 MB"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerla": "Gratis, GPL-3.0"
          },
          {
            "Opción": "Web",
            "Cómo obtenerla": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "Los tamaños son los de los archivos de 1.3.0-beta el 1 de enero de 2027. La versión 1.2.0 sigue disponible en la página de versiones."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con PictoPy",
        content: "**Instálalo, añade tus carpetas de fotos y deja que las analice.**",
        numberedItems: [
          "Descarga el archivo para tu sistema desde la [página de versiones](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Instálalo: el .exe en Windows, el .deb en Linux o descomprime el .app.tar.gz en un Mac con Apple Silicon.",
          "Añade tus carpetas y espera al análisis; los modelos de IA se descargan de GitHub.",
          "Opcional: activa la búsqueda semántica (unos 1,5 GB) para buscar por descripción.",
          "Opcional: activa las personas en vídeos en Settings → Video Tagging y usa Scan videos."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**El proyecto indica los sistemas compatibles, pero ningún mínimo de memoria o tarjeta gráfica.**"
        ],
        columns: [
          "Elemento",
          "Lo que dice el proyecto"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dice el proyecto": "Windows, macOS, Linux"
          },
          {
            Elemento: "Memoria y GPU",
            "Lo que dice el proyecto": "No se indica mínimo"
          },
          {
            Elemento: "Descarga extra",
            "Lo que dice el proyecto": "Unos 1,5 GB para la búsqueda semántica, si se activa"
          },
          {
            Elemento: "Internet",
            "Lo que dice el proyecto": "Necesaria para descargar la app y los modelos"
          }
        ],
        note: "Las bibliotecas grandes tardan más en analizarse; no se dan cifras."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Las funciones siguientes aparecen en las páginas y el repositorio del proyecto.**"
        ],
        items: [
          "**Grupos de caras.** Las caras se agrupan en el dispositivo y puedes buscar una o varias personas.",
          "**Objetos y búsqueda.** Las fotos se etiquetan por objetos detectados; la búsqueda semántica opcional admite una descripción.",
          "**Vídeos.** Se pueden etiquetar vídeos; buscar personas en ellos está desactivado por defecto.",
          "**Recuerdos.** Las fotos se agrupan por fecha y lugar.",
          "**Exportación de metadatos.** Opcionalmente escribe etiquetas, caras y álbumes en archivos PNG; desactivada por defecto."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Ejemplos de la [documentación de funciones](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "Busca a una persona o a varias a la vez.",
          "Encuentra a alguien con un rostro de una foto o de la webcam.",
          "Con la búsqueda semántica activada, escribe “beach sunset” o “two people hugging”.",
          "Abre Recuerdos para ver fotos de la misma fecha de otros años o un viaje por lugar.",
          "Comparte un álbum en tu wifi con contraseña, en la beta 1.3.0 ([guía de uso compartido](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: "**Puntos de la documentación y de avisos de usuarios.**",
        items: [
          "Esperar que un enlace compartido siga activo tras cerrar PictoPy: termina con la app.",
          "Usar una wifi de invitados para compartir en red: suelen bloquear el tráfico entre dispositivos.",
          "Esperar exportar metadatos en JPEG o HEIC: solo escribe PNG, y volver a leerlos aún no está hecho.",
          "Aviso de un usuario: [la exportación de metadatos cambia la fecha de modificación](https://github.com/AOSSIE-Org/PictoPy/issues/1788); haz antes una copia.",
          "Avisos de usuarios: el gestor de modelos puede quedarse bloqueado tras una descarga fallida, la sincronización en vivo puede detenerse ante una carpeta ilegible y las palabras en plural pueden no dar resultados."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El proyecto afirma que el análisis ocurre en tu equipo y que los datos se guardan localmente en SQLite.** La [política de privacidad](https://pictopy.aossie.org/en/privacy) de la web solo cubre la web y remite al repositorio para la app.",
          "La salida al exterior es compartir. En la beta 1.3.0 puedes publicar un álbum en tu red o en internet mediante localhost.run. La guía dice que la contraseña se activa por defecto en modo internet, que lo compartido termina al cerrar la app y que el relé puede ver las fotos.",
          "Además, una incidencia abierta en GitHub afecta al servidor local de tu equipo; consulta el punto de seguridad anterior."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de escritorio** que quieren buscar caras y objetos sin cuenta en la nube.",
          "**Quienes prefieren código abierto** y quieren revisarlo o modificarlo.",
          "**Probadores** cómodos con una beta, si quieren compartir álbumes."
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
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Immich](/es/power-local-llm/immich-review)",
            Plataformas: "Servidor en Docker, apps para iOS y Android",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Servidor autoalojado con copia del móvil"
          },
          {
            App: "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            Plataformas: "Servidor en Docker, navegador",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Biblioteca autoalojada con planes de pago"
          },
          {
            App: "[digiKam](/es/power-local-llm/digikam-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-2.0-or-later",
            "Diferencia principal": "Gestor veterano con edición"
          },
          {
            App: "[Tonfotos](/es/power-local-llm/tonfotos-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Archivo con árboles genealógicos y duplicados"
          }
        ],
        note: "Compara el precio, la licencia y las plataformas en la página de cada app antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿PictoPy es gratis?",
            a: "Sí. El proyecto lo describe como gratuito y de código abierto con GPL-3.0, sin suscripción."
          },
          {
            q: "¿PictoPy funciona sin conexión?",
            a: "Según el proyecto, etiquetar y buscar funciona sin conexión una vez descargados la app y los modelos. Compartir por internet requiere conexión."
          },
          {
            q: "¿Hay app para el móvil?",
            a: "No. PictoPy es de escritorio; los álbumes compartidos se abren en un navegador."
          },
          {
            q: "¿Qué versión instalo?",
            a: "La 1.2.0 es la que nombra la web. La 1.3.0-beta es más nueva y permite compartir, pero está marcada como beta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "PictoPy encaja con quien quiera búsqueda gratuita de caras y objetos en su propio ordenador y acepte un proyecto joven. Comprueba qué versión instalas, considera que compartir por internet pasa las fotos por un tercero y lee la incidencia de seguridad abierta antes de usarlo junto a un navegador."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web oficial](https://pictopy.aossie.org/en) — consultado el 1 de enero de 2027",
          "[README del proyecto](https://github.com/AOSSIE-Org/PictoPy) — consultado el 1 de enero de 2027",
          "[Página de versiones](https://github.com/AOSSIE-Org/PictoPy/releases) — consultado el 1 de enero de 2027",
          "[Documentación de funciones](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — consultado el 1 de enero de 2027",
          "[Documentación para compartir álbumes](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — consultado el 1 de enero de 2027",
          "[Política de privacidad](https://pictopy.aossie.org/en/privacy) — consultado el 25 de diciembre de 2026",
          "[Términos de uso](https://pictopy.aossie.org/en/terms) — consultado el 25 de diciembre de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Immich](/es/power-local-llm/immich-review) — copia de fotos autoalojada con apps móviles.",
          "[Análisis de PhotoPrism](/es/power-local-llm/photoprism-review) — biblioteca autoalojada para tu servidor.",
          "[Análisis de digiKam](/es/power-local-llm/digikam-review) — gestor de escritorio con IA local.",
          "[Análisis de Tonfotos](/es/power-local-llm/tonfotos-review) — archivo de escritorio con reconocimiento facial.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Reseña de PictoPy: galería sin conexión con rostros",
      description: "PictoPy ordena fotos en tu ordenador: grupos de caras, etiquetas de objetos, búsqueda con palabras y por un rostro de otra foto. Gratis, con GPL-3.0.",
      url: "https://www.promptquorum.com/es/power-local-llm/pictopy-review",
      inLanguage: "es",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Personas que quieren ordenar sus fotos con IA en su propio ordenador, sin cuenta en la nube."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Análisis de PictoPy",
          item: "https://www.promptquorum.com/es/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "Análise do PictoPy: galeria offline com busca facial",
    seoTitle: "Análise do PictoPy: galeria offline com busca facial",
    intro: "O [PictoPy](https://pictopy.aossie.org) é uma galeria de fotos gratuita e de código aberto para Windows, macOS e Linux, da AOSSIE, uma entidade australiana sem fins lucrativos. Ele marca objetos e agrupa rostos com modelos de IA que rodam no seu computador.",
    metaDescription: "O PictoPy organiza fotos no seu computador: grupos de rostos, marcação de objetos, busca por palavras e por um rosto de outra foto. Grátis, GPL-3.0.",
    twitterDescription: "O PictoPy é uma galeria de desktop grátis que encontra pessoas pelo rosto, até por uma captura da webcam, com modelos no seu computador.",
    audience: "Pessoas que querem organizar fotos com IA no próprio computador, sem conta na nuvem.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy análise",
    targetKeywords: [
      "pictopy análise",
      "pictopy",
      "pictopy aossie",
      "galeria de fotos offline ia",
      "reconhecimento facial local fotos",
      "alternativa open source ao google fotos no pc"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O ponto forte do PictoPy: encontrar pessoas nas suas pastas pelo rosto, várias de uma vez ou a partir de uma foto ou captura da webcam, com os modelos no seu computador.** É uma galeria de desktop grátis sob GPL-3.0 para Windows, macOS e Linux; o projeto cita ainda marcação de objetos, busca opcional por palavras e memórias por data e lugar.",
    quickAnswerTop: {
      pt: {
        question: "O PictoPy mantém as fotos no seu computador?",
        answer: "Na marcação e na busca, sim, segundo o projeto: a análise roda no seu aparelho, inclusive a busca por um rosto de foto ou webcam. As fotos de um álbum que você decidir compartilhar na beta 1.3.0 são enviadas a quem abrir o link, no modo internet por um relay de terceiros.",
        bullets: [
          "Grátis sob GPL-3.0.",
          "Windows, macOS (versão para Apple Silicon) e Linux (.deb).",
          "Busca de rostos, objetos e, se quiser, por palavras no aparelho.",
          "O site mostra 1.2.0; o GitHub lista 1.3.0-beta como a mais recente."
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
        label: "Antes de instalar o PictoPy",
        anchor: "before-you-install"
      },
      {
        label: "O que é o PictoPy?",
        anchor: "what-is-pictopy"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o PictoPy",
        anchor: "getting-started"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Recursos",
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
            text: "O PictoPy é uma galeria gratuita para desktop que usa modelos de IA no seu computador para agrupar rostos, marcar objetos e buscar fotos."
          },
          {
            type: "plain-terms",
            text: "Você aponta as pastas e ele organiza por pessoas e conteúdo, sem enviar para a internet, segundo o projeto."
          }
        ],
        items: [
          "Manutenção: as últimas mudanças de conteúdo no ramo de desenvolvimento são de 18 de dezembro de 2026; a versão mais nova, 1.3.0-beta, é de 23 de outubro de 2026.",
          "Versão estável: a 1.2.0, de 16 de julho de 2026, é a que o site cita.",
          "Compartilhamento: só a beta 1.3.0 tem; o modo internet usa o relay localhost.run.",
          "Responsável: AOSSIE, que se descreve como organização australiana sem fins lucrativos."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o PictoPy. Esta análise se baseia no site, no repositório, nas versões e na documentação, lidos em 1º de janeiro de 2027; privacidade e termos em 25 de dezembro de 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o PictoPy",
        content: "**Escolha a versão antes de baixar e leia o guia de compartilhamento se for enviar álbuns.**",
        items: [
          "Segurança: uma [issue aberta desde julho de 2026](https://github.com/AOSSIE-Org/PictoPy/issues/1360) relata que o servidor local aceita requisições de qualquer origem web sem login, de modo que uma página aberta poderia ler ou apagar dados da biblioteca com o PictoPy em execução. Em 1º de janeiro de 2027, o código da 1.2.0, da 1.3.0-beta e do ramo de desenvolvimento ainda permitia todas as origens.",
          "Duas versões: o site cita a 1.2.0; a [página de versões](https://github.com/AOSSIE-Org/PictoPy/releases) marca a 1.3.0-beta como a mais recente.",
          "Downloads: em 1º de janeiro de 2027, os botões de Windows e Linux do README retornavam “não encontrado”; use a [página de versões](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Cuidado: segundo o [guia de compartilhamento](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md), o relay do modo internet pode ler as fotos no caminho, e o modo de rede usa HTTP sem criptografia.",
          "Downloads extras: os modelos de IA vêm do GitHub; a busca semântica opcional soma cerca de 1,5 GB.",
          "Alternativas: [Immich](/pt/power-local-llm/immich-review) para backup do celular, [digiKam](/pt/power-local-llm/digikam-review) como catálogo de desktop consolidado."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "O que é o PictoPy?",
        content: [
          "**O PictoPy é um app de desktop que gerencia fotos e vídeos e os analisa localmente.** Feito com Tauri, React, Rust e Python, é publicado pela AOSSIE sob GPL-3.0 em [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy).",
          "O projeto cita YOLOv11 para objetos, FaceNet para rostos e, opcionalmente, SigLIP2 para busca por descrição. Também monta “memórias” a partir de datas e lugares."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O PictoPy é baixado das versões do projeto no GitHub; o site aponta para os mesmos arquivos e nenhuma loja de apps é usada.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Windows",
            "Como obter": "Instalador .exe, cerca de 109 MB na 1.3.0-beta: [versões](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "Opção": "macOS",
            "Como obter": "App compactado (.app.tar.gz) para Apple Silicon, cerca de 176 MB"
          },
          {
            "Opção": "Linux",
            "Como obter": "Pacote .deb, cerca de 503 MB"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, GPL-3.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "Os tamanhos são os dos arquivos da 1.3.0-beta em 1º de janeiro de 2027. A versão 1.2.0 continua na página de versões."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o PictoPy",
        content: "**Instale, adicione suas pastas de fotos e deixe a análise rodar.**",
        numberedItems: [
          "Baixe o arquivo do seu sistema na [página de versões](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "Instale: o .exe no Windows, o .deb no Linux ou descompacte o .app.tar.gz em um Mac com Apple Silicon.",
          "Adicione as pastas e espere a análise; os modelos de IA são baixados do GitHub.",
          "Opcional: ative a busca semântica (cerca de 1,5 GB) para buscar por descrição.",
          "Opcional: ative pessoas em vídeos em Settings → Video Tagging e use Scan videos."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O projeto informa os sistemas suportados, mas nenhum mínimo de memória ou placa de vídeo.**"
        ],
        columns: [
          "Item",
          "O que diz o projeto"
        ],
        rows: [
          {
            Item: "Sistema",
            "O que diz o projeto": "Windows, macOS, Linux"
          },
          {
            Item: "Memória e GPU",
            "O que diz o projeto": "Sem mínimo informado"
          },
          {
            Item: "Download extra",
            "O que diz o projeto": "Cerca de 1,5 GB para a busca semântica, se ativada"
          },
          {
            Item: "Internet",
            "O que diz o projeto": "Necessária para baixar o app e os modelos"
          }
        ],
        note: "Bibliotecas grandes levam mais tempo para analisar; não há números."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Os recursos abaixo constam nas páginas e no repositório do projeto.**"
        ],
        items: [
          "**Grupos de rostos.** Os rostos são agrupados no aparelho e dá para buscar uma ou várias pessoas.",
          "**Objetos e busca.** As fotos recebem marcas pelos objetos detectados; a busca semântica opcional aceita uma descrição.",
          "**Vídeos.** Há marcação de vídeos; achar pessoas neles vem desativado.",
          "**Memórias.** Fotos agrupadas por data e lugar.",
          "**Exportação de metadados.** Opcionalmente grava marcas, rostos e álbuns em PNG; desativada por padrão."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Exemplos da [documentação de recursos](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "Busque uma pessoa ou várias de uma vez.",
          "Encontre alguém usando um rosto de uma foto ou da webcam.",
          "Com a busca semântica ativa, digite “beach sunset” ou “two people hugging”.",
          "Abra Memórias para ver fotos da mesma data em anos anteriores ou uma viagem por lugar.",
          "Compartilhe um álbum no seu Wi-Fi com senha, na beta 1.3.0 ([guia de compartilhamento](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos da documentação e de relatos de usuários.**",
        items: [
          "Esperar que o link compartilhado funcione depois de fechar o PictoPy: o compartilhamento termina com o app.",
          "Usar Wi-Fi de visitantes para compartilhar na rede: ele costuma bloquear o tráfego entre aparelhos.",
          "Esperar exportar metadados em JPEG ou HEIC: só arquivos PNG são gravados, e a leitura de volta ainda não existe.",
          "Relato de usuário: [a exportação de metadados muda a data de modificação](https://github.com/AOSSIE-Org/PictoPy/issues/1788); faça backup antes.",
          "Relatos de usuários: o gerenciador de modelos pode travar após um download com falha, a sincronização ao vivo pode parar em uma pasta ilegível, e palavras no plural podem não retornar nada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o projeto, a análise acontece na sua máquina e os dados ficam localmente em SQLite.** A [política de privacidade](https://pictopy.aossie.org/en/privacy) do site cobre só o site e remete ao repositório para o app.",
          "A saída é o compartilhamento. Na beta 1.3.0 você publica um álbum na sua rede ou na internet via localhost.run. O guia diz que a senha vem ligada no modo internet, que o compartilhamento termina ao fechar o app e que o relay pode ver as fotos.",
          "Há ainda uma issue aberta no GitHub sobre o servidor local do seu computador; veja o ponto de segurança acima."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Quem usa desktop** e quer buscar rostos e objetos sem conta na nuvem.",
          "**Quem prefere código aberto** para revisar ou alterar.",
          "**Testadores** à vontade com uma beta, se quiserem compartilhar álbuns."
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
            App: "[Immich](/pt/power-local-llm/immich-review)",
            Plataformas: "Servidor em Docker, apps iOS e Android",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Servidor próprio com backup do celular"
          },
          {
            App: "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            Plataformas: "Servidor em Docker, navegador",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Biblioteca hospedada por você com planos pagos"
          },
          {
            App: "[digiKam](/pt/power-local-llm/digikam-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Gratuito / GPL-2.0-or-later",
            "Principal diferença": "Gerenciador veterano com edição"
          },
          {
            App: "[Tonfotos](/pt/power-local-llm/tonfotos-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Acervo com árvores genealógicas e duplicatas"
          }
        ],
        note: "Compare preço, licença e plataformas na página de cada app antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PictoPy é gratuito?",
            a: "Sim. O projeto o descreve como gratuito e de código aberto sob GPL-3.0, sem assinatura."
          },
          {
            q: "O PictoPy funciona offline?",
            a: "Segundo o projeto, marcar e buscar funciona sem conexão depois de baixados o app e os modelos. Compartilhar pela internet exige conexão."
          },
          {
            q: "Existe app para celular?",
            a: "Não. O PictoPy é de desktop; álbuns compartilhados abrem no navegador."
          },
          {
            q: "Qual versão instalar?",
            a: "A 1.2.0 é a citada no site. A 1.3.0-beta é mais nova e permite compartilhar, mas está marcada como beta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O PictoPy serve para quem quer busca gratuita de rostos e objetos no próprio computador e aceita um projeto jovem. Confira qual versão instala, considere que o compartilhamento pela internet passa as fotos por terceiros e leia a issue de segurança aberta antes de usá-lo junto com um navegador."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site oficial](https://pictopy.aossie.org/en) — consultado em 1º de janeiro de 2027",
          "[README do projeto](https://github.com/AOSSIE-Org/PictoPy) — consultado em 1º de janeiro de 2027",
          "[Página de versões](https://github.com/AOSSIE-Org/PictoPy/releases) — consultado em 1º de janeiro de 2027",
          "[Documentação de recursos](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — consultado em 1º de janeiro de 2027",
          "[Documentação de compartilhamento de álbuns](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — consultado em 1º de janeiro de 2027",
          "[Política de privacidade](https://pictopy.aossie.org/en/privacy) — consultado em 25 de dezembro de 2026",
          "[Termos de uso](https://pictopy.aossie.org/en/terms) — consultado em 25 de dezembro de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Immich](/pt/power-local-llm/immich-review) — backup de fotos autohospedado com apps móveis.",
          "[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — biblioteca autohospedada no seu servidor.",
          "[Análise do digiKam](/pt/power-local-llm/digikam-review) — gerenciador de desktop com IA local.",
          "[Análise do Tonfotos](/pt/power-local-llm/tonfotos-review) — acervo de desktop com reconhecimento facial.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Análise do PictoPy: galeria offline com busca facial",
      description: "O PictoPy organiza fotos no seu computador: grupos de rostos, marcação de objetos, busca por palavras e por um rosto de outra foto. Grátis, GPL-3.0.",
      url: "https://www.promptquorum.com/pt/power-local-llm/pictopy-review",
      inLanguage: "pt-BR",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Pessoas que querem organizar fotos com IA no próprio computador, sem conta na nuvem."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Análise do PictoPy",
          item: "https://www.promptquorum.com/pt/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "مراجعة PictoPy: معرض صور دون اتصال وبحث بالوجه",
    seoTitle: "مراجعة PictoPy: معرض صور دون اتصال وبحث بالوجه",
    intro: "[PictoPy](https://pictopy.aossie.org) معرض صور مجاني مفتوح المصدر لأنظمة Windows وmacOS وLinux من AOSSIE، وهي جهة أسترالية غير ربحية. يوسم الأشياء ويجمع الوجوه بنماذج ذكاء اصطناعي تعمل على حاسوبك.",
    metaDescription: "ينظم PictoPy الصور على حاسوبك: تجميع الوجوه ووسم الأشياء والبحث بالكلمات وبالبحث عن شخص من وجه في صورة أخرى. مجاني برخصة GPL-3.0.",
    twitterDescription: "PictoPy معرض مكتبي مجاني يعثر على الأشخاص من وجوههم، حتى من لقطة كاميرا الويب، بنماذج تعمل على حاسوبك.",
    audience: "من يريدون ترتيب صورهم بالذكاء الاصطناعي المحلي على حواسيبهم دون حساب سحابي.",
    readTime: "6 دقائق قراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة pictopy",
    targetKeywords: [
      "مراجعة pictopy",
      "pictopy",
      "pictopy aossie",
      "معرض صور دون اتصال بالذكاء الاصطناعي المحلي",
      "التعرف على الوجوه محليا",
      "بديل مفتوح المصدر لصور جوجل على الحاسوب"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**قوة PictoPy: يعثر على الأشخاص في مجلدات صورك من وجوههم، عدة أشخاص معًا أو انطلاقًا من صورة أو لقطة كاميرا ويب، بنماذج تعمل على حاسوبك.** وهو معرض مكتبي مجاني برخصة GPL-3.0 لأنظمة Windows وmacOS وLinux، ويذكر المشروع أيضًا وسم الأشياء وبحثًا اختياريًا بالكلمات وذكريات حسب التاريخ والمكان.",
    quickAnswerTop: {
      ar: {
        question: "هل تبقى الصور على حاسوبك مع PictoPy؟",
        answer: "نعم في الوسم والبحث، بحسب المشروع: يجري التحليل على جهازك، بما فيه البحث بوجه من صورة أو كاميرا ويب. أما صور ألبوم تختار مشاركته في النسخة التجريبية 1.3.0 فتُرسل إلى من يفتح رابطك، وعبر خدمة ترحيل تابعة لطرف ثالث في وضع الإنترنت.",
        bullets: [
          "مجاني برخصة GPL-3.0.",
          "Windows وmacOS (إصدار Apple Silicon) وLinux (.deb).",
          "البحث بالوجوه والأشياء، واختياريًا بالكلمات، على الجهاز.",
          "يعرض الموقع 1.2.0؛ ويعرض GitHub الإصدار 1.3.0-beta بوصفه الأحدث."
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
        label: "قبل تثبيت PictoPy",
        anchor: "before-you-install"
      },
      {
        label: "ما هو PictoPy؟",
        anchor: "what-is-pictopy"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "البدء مع PictoPy",
        anchor: "getting-started"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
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
        label: "لمن يناسب التطبيق",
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
        title: "الخلاصة",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PictoPy معرض مكتبي مجاني يستخدم نماذج ذكاء اصطناعي على حاسوبك لتجميع الوجوه ووسم الأشياء والبحث في الصور."
          },
          {
            type: "plain-terms",
            text: "تحدد مجلدات صورك فيرتبها حسب الأشخاص والمحتوى دون رفعها بحسب المشروع."
          }
        ],
        items: [
          "الصيانة: آخر تغييرات جوهرية في فرع التطوير بتاريخ 18 ديسمبر 2026، وأحدث إصدار 1.3.0-beta صدر في 23 أكتوبر 2026.",
          "الإصدار المستقر: 1.2.0 الصادر في 16 يوليو 2026 هو الذي يذكره الموقع.",
          "المشاركة: متاحة في النسخة التجريبية 1.3.0 فقط، ويستخدم وضع الإنترنت خدمة الوسيط localhost.run.",
          "الناشر: AOSSIE التي تعرّف نفسها منظمة أسترالية غير ربحية."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum برنامج PictoPy عمليًا. تستند المراجعة إلى الموقع والمستودع والإصدارات والوثائق المقروءة في 1 يناير 2027؛ وسياسة الخصوصية والشروط في 25 ديسمبر 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت PictoPy",
        content: "**اختر الإصدار قبل التنزيل، واقرأ دليل المشاركة إن كنت سترسل ألبومات إلى آخرين.**",
        items: [
          "الأمان: تفيد [مشكلة مفتوحة منذ يوليو 2026](https://github.com/AOSSIE-Org/PictoPy/issues/1360) بأن الخادم المحلي يقبل طلبات من أي مصدر ويب دون تسجيل دخول، فقد تتمكن صفحة ويب مفتوحة من قراءة بيانات المكتبة أو حذفها أثناء تشغيل PictoPy. وفي 1 يناير 2027 كانت شيفرة 1.2.0 و1.3.0-beta وفرع التطوير لا تزال تسمح بكل المصادر.",
          "إصداران: يذكر الموقع 1.2.0، بينما تعرض [صفحة الإصدارات](https://github.com/AOSSIE-Org/PictoPy/releases) الإصدار 1.3.0-beta على أنه الأحدث.",
          "التنزيل: في 1 يناير 2027 كان زرا Windows وLinux في ملف README يعيدان «غير موجود»؛ استخدم [صفحة الإصدارات](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "تنبيه: بحسب [دليل المشاركة](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) يستطيع الوسيط في وضع الإنترنت قراءة الصور أثناء مرورها، ويستخدم وضع الشبكة المحلية HTTP غير مشفر.",
          "تنزيلات إضافية: تُجلب النماذج من GitHub، ويضيف البحث الدلالي الاختياري نحو 1.5 GB.",
          "البدائل: [Immich](/ar/power-local-llm/immich-review) للنسخ الاحتياطي من الهاتف، و[digiKam](/ar/power-local-llm/digikam-review) مديرًا مكتبيًا راسخًا."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "ما هو PictoPy؟",
        content: [
          "**PictoPy تطبيق مكتبي يدير مكتبة صور وفيديو ويحللها محليًا.** بُني بتقنيات Tauri وReact وRust وPython، وتنشره AOSSIE برخصة GPL-3.0 في [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy).",
          "يذكر المشروع YOLOv11 لكشف الأشياء وFaceNet للوجوه، وSigLIP2 اختياريًا للبحث بالوصف، كما ينشئ «ذكريات» من التواريخ والأماكن."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُنزَّل PictoPy من إصدارات المشروع على GitHub، ويربط الموقع بالملفات نفسها دون متجر تطبيقات.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول"
        ],
        rows: [
          {
            "الخيار": "Windows",
            "كيفية الحصول": "ملف تثبيت .exe بنحو 109 MB في 1.3.0-beta: [الإصدارات](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "الخيار": "macOS",
            "كيفية الحصول": "تطبيق مضغوط (.app.tar.gz) لأجهزة Apple Silicon بنحو 176 MB"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول": "حزمة .deb بنحو 503 MB"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول": "مجاني، GPL-3.0"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "أحجام الملفات هي أحجام ملفات الإصدار 1.3.0-beta في 1 يناير 2027. ويبقى الإصدار 1.2.0 متاحًا في صفحة الإصدارات."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع PictoPy",
        content: "**ثبّته وأضف مجلدات صورك ودعه يحللها.**",
        numberedItems: [
          "نزّل ملف نظامك من [صفحة الإصدارات](https://github.com/AOSSIE-Org/PictoPy/releases).",
          "ثبّته: ملف ‎.exe على Windows، وملف ‎.deb على Linux، أو فك ضغط ‎.app.tar.gz على Mac بمعالج Apple Silicon.",
          "أضف مجلدات صورك وانتظر التحليل؛ تُنزَّل نماذج الذكاء الاصطناعي من GitHub.",
          "اختياري: فعّل البحث الدلالي (نحو 1.5 GB) للبحث بالوصف.",
          "اختياري: فعّل الأشخاص في الفيديو من Settings → Video Tagging ثم استخدم Scan videos."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يذكر المشروع أنظمة التشغيل المدعومة دون حد أدنى للذاكرة أو بطاقة الرسوميات.**"
        ],
        columns: [
          "البند",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما يقوله المشروع": "Windows وmacOS وLinux"
          },
          {
            "البند": "الذاكرة وبطاقة الرسوميات",
            "ما يقوله المشروع": "لا حد أدنى مذكور"
          },
          {
            "البند": "تنزيل إضافي",
            "ما يقوله المشروع": "نحو 1.5 GB للبحث الدلالي عند تفعيله"
          },
          {
            "البند": "الإنترنت",
            "ما يقوله المشروع": "لازم لتنزيل التطبيق والنماذج"
          }
        ],
        note: "المكتبات الكبيرة تستغرق وقتًا أطول، ولا يقدم المشروع أرقامًا."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**المزايا التالية مذكورة في صفحات المشروع ومستودعه.**"
        ],
        items: [
          "**مجموعات الوجوه.** تُجمع الوجوه على الجهاز ويمكن البحث عن شخص أو أكثر.",
          "**وسوم الأشياء والبحث.** توسم الصور بالأشياء المكتشفة، ويقبل البحث الدلالي الاختياري وصفًا.",
          "**الفيديو.** يدعم وسم الفيديو، والبحث عن الأشخاص فيه معطل افتراضيًا.",
          "**الذكريات.** تُجمع الصور حسب التاريخ والمكان.",
          "**تصدير البيانات الوصفية.** يكتب اختياريًا الوسوم والوجوه والألبومات داخل ملفات PNG، وهو معطل افتراضيًا."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        content: "**أمثلة من [وثائق المزايا](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md).**",
        items: [
          "ابحث عن شخص واحد أو عدة أشخاص معًا.",
          "اعثر على شخص باستخدام وجه من صورة أو من كاميرا الويب.",
          "مع تفعيل البحث الدلالي اكتب «beach sunset» أو «two people hugging».",
          "افتح الذكريات لرؤية صور التاريخ نفسه من أعوام سابقة أو رحلة حسب المكان.",
          "شارك ألبومًا على شبكة Wi-Fi بكلمة مرور، في النسخة التجريبية 1.3.0 ([دليل المشاركة](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من الوثائق ومن بلاغات المستخدمين.**",
        items: [
          "توقع بقاء رابط المشاركة بعد إغلاق PictoPy: تنتهي المشاركة بإغلاق التطبيق.",
          "استخدام شبكة Wi-Fi للضيوف للمشاركة: غالبًا ما تمنع الاتصال بين الأجهزة.",
          "توقع تصدير البيانات الوصفية إلى JPEG أو HEIC: لا تُكتب إلا ملفات PNG، وقراءتها مجددًا لم تُبنَ بعد.",
          "بلاغ مستخدم: [تصدير البيانات الوصفية يغيّر تاريخ تعديل الملف](https://github.com/AOSSIE-Org/PictoPy/issues/1788)؛ خذ نسخة احتياطية أولًا.",
          "بلاغات مستخدمين: قد يبقى مدير النماذج عالقًا بعد فشل التنزيل، وقد تتوقف المزامنة الحية عند مجلد تتعذر قراءته، وقد لا تعيد الكلمات بصيغة الجمع نتائج."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول المشروع إن التحليل يجري على جهازك وإن البيانات تُخزن محليًا في SQLite.** تغطي [سياسة الخصوصية](https://pictopy.aossie.org/en/privacy) الموقع فقط وتحيل إلى المستودع بشأن التطبيق.",
          "طريق الخروج هو المشاركة. في النسخة التجريبية 1.3.0 يمكنك نشر ألبوم على شبكتك أو على الإنترنت عبر localhost.run. ويقول الدليل إن كلمة المرور مفعلة افتراضيًا في وضع الإنترنت، وإن المشاركة تنتهي بإغلاق التطبيق، وإن الوسيط يستطيع رؤية الصور.",
          "وهناك مشكلة مفتوحة على GitHub تخص الخادم المحلي على حاسوبك؛ انظر نقطة الأمان أعلاه."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب التطبيق",
        items: [
          "**مستخدمو الحاسوب** الذين يريدون البحث بالوجوه والأشياء دون حساب سحابي.",
          "**محبو المصدر المفتوح** الراغبون في فحص الشيفرة أو تعديلها.",
          "**من يقبل نسخة تجريبية** إن أراد مشاركة الألبومات."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "خادم عبر Docker وتطبيقات iOS وAndroid",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "خادم ذاتي مع نسخ احتياطي من الهاتف"
          },
          {
            "التطبيق": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "المنصات": "خادم عبر Docker ومتصفح",
            "السعر / الرخصة": "مجاني جزئيًا / AGPL-3.0",
            "الفرق الأبرز": "مكتبة مستضافة ذاتيًا مع باقات مدفوعة"
          },
          {
            "التطبيق": "[digiKam](/ar/power-local-llm/digikam-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / GPL-2.0-or-later",
            "الفرق الأبرز": "مدير صور راسخ مع أدوات تحرير"
          },
          {
            "التطبيق": "[Tonfotos](/ar/power-local-llm/tonfotos-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الأبرز": "أرشيف مع شجرة العائلة وإزالة التكرار"
          }
        ],
        note: "قارن السعر والرخصة والمنصات في صفحة كل تطبيق قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل PictoPy مجاني؟",
            a: "نعم. يصفه المشروع بأنه مجاني ومفتوح المصدر برخصة GPL-3.0 دون اشتراك."
          },
          {
            q: "هل يعمل دون اتصال؟",
            a: "بحسب المشروع يعمل التصنيف والبحث دون اتصال بعد تنزيل التطبيق والنماذج، أما المشاركة عبر الإنترنت فتحتاج إلى اتصال."
          },
          {
            q: "هل يوجد تطبيق للهاتف؟",
            a: "لا. PictoPy تطبيق مكتبي، وتُفتح الألبومات المشتركة في المتصفح."
          },
          {
            q: "أي إصدار أثبّت؟",
            a: "الإصدار 1.2.0 هو المذكور في الموقع. أما 1.3.0-beta فأحدث ويدعم المشاركة لكنه موسوم بأنه تجريبي."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يناسب PictoPy من يريد بحثًا مجانيًا بالوجوه والأشياء على حاسوبه ويقبل مشروعًا حديث العهد. تحقق من الإصدار الذي تثبّته، واعتبر المشاركة عبر الإنترنت تمريرًا للصور عبر طرف ثالث، واقرأ مشكلة الأمان المفتوحة قبل استخدامه مع متصفح."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع الرسمي](https://pictopy.aossie.org/en) — قُرئ في 1 يناير 2027",
          "[ملف README للمشروع](https://github.com/AOSSIE-Org/PictoPy) — قُرئ في 1 يناير 2027",
          "[صفحة الإصدارات](https://github.com/AOSSIE-Org/PictoPy/releases) — قُرئ في 1 يناير 2027",
          "[توثيق الميزات](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — قُرئ في 1 يناير 2027",
          "[توثيق مشاركة الألبومات](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — قُرئ في 1 يناير 2027",
          "[سياسة الخصوصية](https://pictopy.aossie.org/en/privacy) — قُرئ في 25 ديسمبر 2026",
          "[شروط الاستخدام](https://pictopy.aossie.org/en/terms) — قُرئ في 25 ديسمبر 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — نسخ احتياطي للصور على خادمك مع تطبيقات للهاتف.",
          "[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور على خادمك الخاص.",
          "[مراجعة digiKam](/ar/power-local-llm/digikam-review) — مدير صور مكتبي بذكاء اصطناعي محلي.",
          "[مراجعة Tonfotos](/ar/power-local-llm/tonfotos-review) — أرشيف مكتبي مع التعرف على الوجوه.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "مراجعة PictoPy: معرض صور دون اتصال وبحث بالوجه",
      description: "ينظم PictoPy الصور على حاسوبك: تجميع الوجوه ووسم الأشياء والبحث بالكلمات وبالبحث عن شخص من وجه في صورة أخرى. مجاني برخصة GPL-3.0.",
      url: "https://www.promptquorum.com/ar/power-local-llm/pictopy-review",
      inLanguage: "ar",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "من يريدون ترتيب صورهم بالذكاء الاصطناعي المحلي على حواسيبهم دون حساب سحابي."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الرئيسية",
          item: "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "مراجعة PictoPy",
          item: "https://www.promptquorum.com/ar/power-local-llm/pictopy-review"
        }
      ]
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "PictoPy 리뷰: 얼굴로 찾는 오프라인 사진 갤러리",
    seoTitle: "PictoPy 리뷰: 얼굴로 찾는 오프라인 사진 갤러리",
    intro: "[PictoPy](https://pictopy.aossie.org)는 호주 비영리 단체 AOSSIE가 만든 Windows, macOS, Linux용 무료 오픈소스 사진 갤러리입니다. 내 컴퓨터에서 실행되는 AI 모델로 사물에 태그를 달고 얼굴을 묶습니다.",
    metaDescription: "PictoPy는 내 컴퓨터에서 사진을 정리합니다. 얼굴 묶기, 사물 태그, 단어 검색, 다른 사진의 얼굴로 사람 찾기를 지원하며 GPL-3.0 무료입니다.",
    twitterDescription: "PictoPy는 웹캠 얼굴로도 사람을 찾는 무료 데스크톱 갤러리입니다. 모델은 내 컴퓨터에서 실행됩니다.",
    audience: "클라우드 계정 없이 내 컴퓨터의 로컬 AI로 사진을 정리하려는 사용자.",
    readTime: "읽는 시간 6분",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pictopy 리뷰",
    targetKeywords: [
      "pictopy 리뷰",
      "pictopy",
      "pictopy aossie",
      "오프라인 사진 관리 ai",
      "로컬 얼굴 인식 사진 앱",
      "구글 포토 대체 오픈소스 데스크톱"
    ],
    current_models_mentioned: [
      "YOLOv11",
      "FaceNet",
      "SigLIP2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PictoPy의 강점은 사진 폴더에서 얼굴로 사람을 찾는 것입니다. 여러 명을 한 번에, 또는 사진이나 웹캠의 얼굴로 검색하며 모델은 내 컴퓨터에서 실행됩니다.** Windows, macOS, Linux용 GPL-3.0 무료 데스크톱 갤러리이며, 사물 태그, 선택형 단어 검색, 날짜와 장소별 추억 기능도 소개합니다.",
    quickAnswerTop: {
      ko: {
        question: "PictoPy는 사진을 내 컴퓨터에 보관합니까?",
        answer: "프로젝트에 따르면 태그와 검색은 그렇습니다. 사진이나 웹캠 얼굴 검색을 포함해 분석은 기기에서 이루어집니다. 1.3.0 베타에서 공유하기로 한 앨범의 사진은 링크를 여는 사람에게 전송되며, 인터넷 모드에서는 제3자 릴레이를 거칩니다.",
        bullets: [
          "GPL-3.0 무료.",
          "Windows, macOS(Apple Silicon 빌드), Linux(.deb).",
          "얼굴, 사물, 선택형 단어 검색을 기기에서 수행.",
          "웹사이트는 1.2.0, GitHub 최신 표시는 1.3.0-beta."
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
        label: "PictoPy을 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "PictoPy은 무엇인가요?",
        anchor: "what-is-pictopy"
      },
      {
        label: "다운로드 방법",
        anchor: "get-it"
      },
      {
        label: "PictoPy 시작하기",
        anchor: "getting-started"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "이런 분에게 맞습니다",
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
        title: "요약",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PictoPy는 내 컴퓨터의 AI 모델로 얼굴을 묶고 사물에 태그를 달며 사진을 검색하는 무료 데스크톱 갤러리입니다."
          },
          {
            type: "plain-terms",
            text: "사진 폴더를 지정하면 인물과 내용별로 정리하며, 프로젝트에 따르면 업로드하지 않습니다."
          }
        ],
        items: [
          "유지보수: 개발 브랜치의 최근 실질 변경일은 2026년 12월 18일이며, 최신 릴리스 1.3.0-beta는 2026년 10월 23일에 나왔습니다.",
          "안정 버전: 웹사이트가 안내하는 버전은 2026년 7월 16일의 1.2.0입니다.",
          "공유: 1.3.0 베타에만 있으며, 인터넷 모드는 중계 서비스 localhost.run을 사용합니다.",
          "제작: 스스로를 호주 비영리 단체라고 소개하는 AOSSIE."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 PictoPy를 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 저장소, 릴리스, 문서(2027년 1월 1일 확인)를 바탕으로 합니다. 개인정보 처리방침과 약관은 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PictoPy을 설치하기 전에",
        content: "**다운로드 전에 버전을 정하고, 앨범을 다른 사람에게 보낼 계획이라면 공유 안내를 읽으십시오.**",
        items: [
          "보안: [2026년 7월부터 열려 있는 이슈](https://github.com/AOSSIE-Org/PictoPy/issues/1360)는 로컬 서버가 로그인 없이 모든 웹 출처의 요청을 받기 때문에, PictoPy 실행 중에 열어 둔 웹페이지가 라이브러리 데이터를 읽거나 삭제할 수 있다고 보고합니다. 2027년 1월 1일 기준 1.2.0, 1.3.0-beta, 개발 브랜치 코드는 여전히 모든 출처를 허용합니다.",
          "버전이 둘입니다. 웹사이트는 1.2.0을, [릴리스 페이지](https://github.com/AOSSIE-Org/PictoPy/releases)는 1.3.0-beta를 최신으로 표시합니다.",
          "다운로드: 2027년 1월 1일 기준 README의 Windows와 Linux 버튼은 “찾을 수 없음”이 나옵니다. [릴리스 페이지](https://github.com/AOSSIE-Org/PictoPy/releases)를 이용하십시오.",
          "주의: [공유 안내](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md)에 따르면 인터넷 모드에서는 중계 서버가 지나가는 사진을 읽을 수 있고, 네트워크 모드는 암호화되지 않은 HTTP를 씁니다.",
          "추가 다운로드: AI 모델은 GitHub에서 받고, 선택형 의미 검색에는 약 1.5GB가 필요합니다.",
          "대안: 휴대폰 백업은 [Immich](/ko/power-local-llm/immich-review), 검증된 데스크톱 관리자는 [digiKam](/ko/power-local-llm/digikam-review)."
        ]
      },
      overview: {
        id: "what-is-pictopy",
        title: "PictoPy은 무엇인가요?",
        content: [
          "**PictoPy는 사진·동영상 라이브러리를 관리하고 기기에서 분석하는 데스크톱 앱입니다.** Tauri, React, Rust, Python으로 만들었고 AOSSIE가 GPL-3.0으로 [AOSSIE-Org/PictoPy](https://github.com/AOSSIE-Org/PictoPy)에 공개합니다.",
          "프로젝트는 사물 감지에 YOLOv11, 얼굴 인식에 FaceNet, 선택적으로 설명 검색에 SigLIP2를 쓴다고 밝힙니다. 날짜와 장소로 “추억”도 만듭니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드 방법",
        content: [
          "**PictoPy는 프로젝트의 GitHub 릴리스에서 받습니다. 웹사이트도 같은 파일로 연결하며 앱 스토어는 사용하지 않습니다.**"
        ],
        columns: [
          "옵션",
          "받는 방법"
        ],
        rows: [
          {
            "옵션": "Windows",
            "받는 방법": "설치 파일 .exe, 1.3.0-beta 기준 약 109MB: [릴리스](https://github.com/AOSSIE-Org/PictoPy/releases)"
          },
          {
            "옵션": "macOS",
            "받는 방법": "Apple Silicon용 압축 앱(.app.tar.gz), 약 176MB"
          },
          {
            "옵션": "Linux",
            "받는 방법": ".deb 패키지, 약 503MB"
          },
          {
            "옵션": "가격",
            "받는 방법": "무료, GPL-3.0"
          },
          {
            "옵션": "웹사이트",
            "받는 방법": "[pictopy.aossie.org](https://pictopy.aossie.org)"
          }
        ],
        note: "파일 크기는 2027년 1월 1일 기준 1.3.0-beta 릴리스 파일의 크기입니다. 1.2.0도 릴리스 페이지에서 받을 수 있습니다."
      },
      setup: {
        id: "getting-started",
        title: "PictoPy 시작하기",
        content: "**설치하고 사진 폴더를 추가한 뒤 분석을 맡깁니다.**",
        numberedItems: [
          "[릴리스 페이지](https://github.com/AOSSIE-Org/PictoPy/releases)에서 운영체제에 맞는 파일을 받습니다.",
          "Windows는 .exe, Linux는 .deb로 설치하고, Apple Silicon Mac은 .app.tar.gz의 압축을 풉니다.",
          "사진 폴더를 추가하고 분석을 기다립니다. AI 모델은 GitHub에서 내려받습니다.",
          "선택: 의미 검색(약 1.5 GB)을 켜면 설명으로 검색할 수 있습니다.",
          "선택: Settings → Video Tagging에서 영상 속 인물을 켜고 Scan videos를 실행합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**지원 운영체제는 안내하지만 메모리나 그래픽 카드의 최소 사양은 밝히지 않습니다.**"
        ],
        columns: [
          "항목",
          "프로젝트의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "프로젝트의 설명": "Windows, macOS, Linux"
          },
          {
            "항목": "메모리와 GPU",
            "프로젝트의 설명": "최소 사양 미기재"
          },
          {
            "항목": "추가 다운로드",
            "프로젝트의 설명": "의미 검색을 켜면 약 1.5GB"
          },
          {
            "항목": "인터넷",
            "프로젝트의 설명": "앱과 모델을 받을 때 필요"
          }
        ],
        note: "라이브러리가 클수록 분석이 오래 걸리지만 수치는 제공되지 않습니다."
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**다음 기능은 프로젝트 페이지와 저장소에 나와 있습니다.**"
        ],
        items: [
          "**얼굴 그룹.** 기기에서 얼굴을 묶고 한 명 또는 여러 명으로 검색합니다.",
          "**사물 태그와 검색.** 감지한 사물로 태그를 달며, 선택형 의미 검색은 설명으로 찾습니다.",
          "**동영상.** 동영상 태그를 지원하며, 동영상 속 인물 찾기는 기본으로 꺼져 있습니다.",
          "**추억.** 날짜와 장소로 사진을 묶습니다.",
          "**메타데이터 내보내기.** 태그, 얼굴, 앨범을 PNG에 기록할 수 있으며 기본은 꺼짐입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**[기능 문서](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md)의 예입니다.**",
        items: [
          "한 명 또는 여러 명을 한 번에 검색합니다.",
          "사진이나 웹캠의 얼굴로 사람을 찾습니다.",
          "의미 검색을 켜고 “beach sunset”이나 “two people hugging”을 입력합니다.",
          "추억 기능으로 지난 해 같은 날짜의 사진이나 장소별 여행을 봅니다.",
          "1.3.0 베타에서 비밀번호를 걸고 Wi-Fi로 앨범을 공유합니다([공유 안내](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: "**문서와 사용자 보고에서 나온 점입니다.**",
        items: [
          "PictoPy를 닫은 뒤에도 공유 링크가 작동한다고 여기는 것. 공유는 앱과 함께 끝납니다.",
          "게스트 Wi-Fi로 네트워크 공유를 하는 것. 기기 간 통신을 막는 경우가 많습니다.",
          "JPEG나 HEIC에도 메타데이터를 내보낼 수 있다고 여기는 것. PNG만 기록하며 다시 읽는 기능은 아직 없습니다.",
          "사용자 보고: [메타데이터 내보내기가 파일 수정 날짜를 바꿉니다](https://github.com/AOSSIE-Org/PictoPy/issues/1788). 먼저 백업하십시오.",
          "사용자 보고: 다운로드 실패 후 모델 관리자가 멈춰 있거나, 읽을 수 없는 폴더가 있으면 실시간 동기화가 중단되거나, 복수형 검색어는 결과가 없을 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프로젝트에 따르면 분석은 내 기기에서 이뤄지고 데이터는 SQLite에 로컬 저장됩니다.** 웹사이트의 [개인정보처리방침](https://pictopy.aossie.org/en/privacy)은 웹사이트만 다루며 앱은 저장소를 안내합니다.",
          "데이터가 나가는 경로는 공유입니다. 1.3.0 베타에서는 내 네트워크 또는 localhost.run을 통한 인터넷에 앨범을 공개할 수 있습니다. 안내에 따르면 인터넷 모드는 비밀번호가 기본으로 켜지고, 앱을 닫으면 공유가 끝나며, 중계 서버는 사진을 볼 수 있습니다.",
          "내 컴퓨터의 로컬 서버에 관한 열린 GitHub 이슈도 있습니다. 위의 보안 항목을 참고하십시오."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분에게 맞습니다",
        items: [
          "**클라우드 계정 없이** 얼굴과 사물을 검색하려는 데스크톱 사용자.",
          "코드를 확인하거나 바꾸고 싶은 **오픈소스** 선호자.",
          "앨범 공유가 필요하고 **베타**도 괜찮은 사용자."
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
            "앱": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "Docker 서버, iOS·Android 앱",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "휴대폰 백업이 되는 자체 호스팅 서버"
          },
          {
            "앱": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "플랫폼": "Docker 서버, 브라우저",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "유료 멤버십이 있는 자체 호스팅 라이브러리"
          },
          {
            "앱": "[digiKam](/ko/power-local-llm/digikam-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-2.0-or-later",
            "주요 차이": "편집 도구를 갖춘 오래된 사진 관리자"
          },
          {
            "앱": "[Tonfotos](/ko/power-local-llm/tonfotos-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "가계도와 중복 제거를 갖춘 보관 프로그램"
          }
        ],
        note: "선택하기 전에 각 앱 페이지에서 현재 가격, 라이선스, 지원 플랫폼을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "PictoPy는 무료입니까?",
            a: "예. 프로젝트는 GPL-3.0의 무료 오픈소스이며 구독이 없다고 설명합니다."
          },
          {
            q: "오프라인에서 작동합니까?",
            a: "프로젝트에 따르면 앱과 모델을 받은 뒤에는 태그와 검색이 연결 없이 작동합니다. 인터넷 공유에는 연결이 필요합니다."
          },
          {
            q: "휴대폰 앱이 있습니까?",
            a: "없습니다. 데스크톱 앱이며 공유 앨범은 브라우저에서 열립니다."
          },
          {
            q: "어느 버전을 설치해야 합니까?",
            a: "웹사이트가 안내하는 것은 1.2.0입니다. 1.3.0-beta는 더 새롭고 공유를 지원하지만 베타로 표시되어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "PictoPy는 내 컴퓨터에서 얼굴과 사물을 무료로 검색하고 싶고 아직 젊은 프로젝트를 감수할 수 있는 데스크톱 사용자에게 맞습니다. 설치하는 버전을 확인하고, 인터넷 공유는 제3자를 거친다고 여기며, 브라우저와 함께 쓰기 전에 열린 보안 이슈를 읽으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[공식 웹사이트](https://pictopy.aossie.org/en) — 2027년 1월 1일에 확인",
          "[프로젝트 README](https://github.com/AOSSIE-Org/PictoPy) — 2027년 1월 1일에 확인",
          "[릴리스 페이지](https://github.com/AOSSIE-Org/PictoPy/releases) — 2027년 1월 1일에 확인",
          "[기능 문서](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/features.md) — 2027년 1월 1일에 확인",
          "[앨범 공유 문서](https://github.com/AOSSIE-Org/PictoPy/blob/dev/docs/overview/sharing-albums.md) — 2027년 1월 1일에 확인",
          "[개인정보처리방침](https://pictopy.aossie.org/en/privacy) — 2026년 12월 25일에 확인",
          "[이용약관](https://pictopy.aossie.org/en/terms) — 2026년 12월 25일에 확인"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Immich 리뷰](/ko/power-local-llm/immich-review) — 휴대폰 앱이 있는 자체 호스팅 사진 백업.",
          "[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review) — 내 서버에서 쓰는 사진 라이브러리.",
          "[digiKam 리뷰](/ko/power-local-llm/digikam-review) — 로컬 AI를 갖춘 데스크톱 사진 관리자.",
          "[Tonfotos 리뷰](/ko/power-local-llm/tonfotos-review) — 얼굴 인식 기능이 있는 데스크톱 보관 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "PictoPy 리뷰: 얼굴로 찾는 오프라인 사진 갤러리",
      description: "PictoPy는 내 컴퓨터에서 사진을 정리합니다. 얼굴 묶기, 사물 태그, 단어 검색, 다른 사진의 얼굴로 사람 찾기를 지원하며 GPL-3.0 무료입니다.",
      url: "https://www.promptquorum.com/ko/power-local-llm/pictopy-review",
      inLanguage: "ko",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "클라우드 계정 없이 내 컴퓨터의 로컬 AI로 사진을 정리하려는 사용자."
      },
      about: [
        {
          "@type": "Thing",
          name: "PictoPy"
        },
        {
          "@type": "Thing",
          name: "AOSSIE"
        },
        {
          "@type": "Thing",
          name: "Local AI photo gallery"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/pictopy-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "홈",
          item: "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PictoPy 리뷰",
          item: "https://www.promptquorum.com/ko/power-local-llm/pictopy-review"
        }
      ]
    }
  }
}
