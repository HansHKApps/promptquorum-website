// Rembrandt Review: free GPL photo editor (RAW developer and library) with on-device AI
// Slug: rembrandt-review
// Sources (all read 2026-12-25, no hands-on testing): rembrandteditor.dev (home, /download.html, /pricing.html, /privacy.html, /terms.html),
// github.com/thesnarkitecht/rembrandt (README, PRIVACY.md, SECURITY.md, NOTICE.md, commits, release v0.3.37, GitHub API). No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://rembrandteditor.dev",
    "nugget": {
      "angle": "unsigned installers and a young editing engine",
      "fact": "The installers are not yet code-signed, and the README says the editing engine is still changing, so the same edit can look slightly different after an update.",
      "sourceUrl": "https://github.com/thesnarkitecht/rembrandt#download",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Rembrandt Review: Free Photo Editor With On-Device AI",
    "seoTitle": "Rembrandt Photo Editor: Unsigned Installers, Young Engine",
    "intro": "Rembrandt is a free, GPL-3.0 photo editor and library for macOS, Windows and Linux with AI tools that its maker says run on your own computer. Latest release: version 0.3.37 on 21 December 2026, which is also the date of the last code change. This review reports the official website and repository; PromptQuorum has not installed or tested Rembrandt.",
    "metaDescription": "Rembrandt is a free GPL photo editor whose installers are not yet code-signed. Also check its changing engine, unfinished legal pages and on-device AI.",
    "twitterDescription": "Rembrandt is a free GPL photo editor whose installers are not yet code-signed. Also check its changing engine, unfinished legal pages and on-device AI.",
    "audience": "Photographers who want to know what to check before installing Rembrandt: signing, maturity, legal pages, hardware and what stays on the device.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt photo editor",
    "targetKeywords": [
      "rembrandt photo editor",
      "rembrandt editor review",
      "rembrandteditor",
      "free lightroom alternative open source",
      "raw editor on-device ai",
      "rembrandt raw developer"
    ],
    "leadAnswerBlock": "**Rembrandt is a free RAW photo editor for macOS, Windows and Linux whose installers are not yet code-signed.** The README also says its editing engine is still changing, so check important exports after an update.",
    "quickAnswerTop": {
      "en": {
        "question": "What should you check before installing Rembrandt?",
        "answer": "Expect an operating-system warning on first launch, because the builds are unsigned, and expect the rendering of edits to change between versions. Originals are not modified, according to the README.",
        "bullets": [
          "Free under GPL-3.0, with no account.",
          "AI masks, denoise and upscaling run on the device, per the maker.",
          "Edits are stored as XMP sidecar files.",
          "Phone apps and cloud sync are not available."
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
        "label": "Before You Install Rembrandt",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Rembrandt?",
        "anchor": "what-is-rembrandt"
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
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "not-verified"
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
            "text": "Rembrandt is a free, open-source photo editor that develops RAW files and runs its AI tools on your own computer, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "You open a folder of photos, adjust them with sliders or typed requests, and the originals stay as they are while the edits go into small side files."
          }
        ],
        "items": [
          "Version 0.3.37, released 21 December 2026.",
          "Licence: GPL-3.0-or-later, with no paid desktop tier.",
          "Installers for macOS, Windows and Linux; none is code-signed yet.",
          "The privacy and terms pages on the website are still unfilled drafts; the repository has a separate app privacy file.",
          "Young project: the editing engine may change between versions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Everything here comes from the Rembrandt website and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Rembrandt",
        "content": "**The downloads are not code-signed, so macOS and Windows warn you on first launch.**",
        "items": [
          "Signing: the [security notes](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) say signing is being set up for Windows; on macOS the README tells you to use Open Anyway.",
          "Maturity: the README says edits can look slightly different after an update.",
          "Legal pages: the website privacy and terms pages still show placeholders such as a bracketed company name and say they are a draft for a cloud service that does not exist yet.",
          "Phone apps: the website still lists them as coming soon, but a commit of 21 December 2026 removed the mobile app.",
          "Alternatives: [ON1 Photo RAW](/power-local-llm/on1-photo-raw-review), [Luminar Neo](/power-local-llm/luminar-neo-review) or [ACDSee Photo Studio](/power-local-llm/acdsee-photo-studio-ultimate-review), all paid."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Rembrandt."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "What Is Rembrandt?",
        "content": [
          "**Rembrandt is a non-destructive RAW developer and photo library in the same family as Lightroom Classic.** It has no layers or painting tools, so the README does not present it as a Photoshop or GIMP replacement.",
          "It is published by the GitHub account thesnarkitecht. No company name or address was found on the website or in the repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download Rembrandt from [rembrandteditor.dev](https://rembrandteditor.dev) or from the releases page on GitHub; it costs nothing on a computer.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Details": "[DMG for Apple silicon or Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest); macOS 12 or later"
          },
          {
            "Option": "Windows",
            "Details": "[EXE or MSI installer](https://github.com/thesnarkitecht/rembrandt/releases/latest); Windows 10 or 11, 64-bit, x64 or Arm64"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage, deb or rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest); x86_64 or Arm64"
          },
          {
            "Option": "Website",
            "Details": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[App privacy file](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md); the [website privacy page](https://rembrandteditor.dev/privacy.html) is an unfilled draft"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "A one-line install script for macOS and Linux and a self-hosted server are also documented in the README. Release files come with SHA-256 checksums."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**The app needs a graphics system with WebGL 2; no RAM or graphics memory minimum is published.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "macOS 12 or later, Windows 10 or 11 (64-bit), or Linux"
          },
          {
            "Item": "Graphics",
            "What the sources say": "WebGL 2 (OpenGL 3.3 class hardware)"
          },
          {
            "Item": "RAM and VRAM",
            "What the sources say": "No minimum stated"
          },
          {
            "Item": "Downloads",
            "What the sources say": "Smart search fetches a 155 MB model once when you turn it on"
          },
          {
            "Item": "Internet",
            "What the sources say": "Editing works offline; the app checks GitHub for updates"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are described in the README; none has been tested here.**"
        ],
        "items": [
          "**RAW development** for more than 1,000 camera models through LibRaw, plus JPEG, PNG, WebP and TIFF export.",
          "**AI masks** for people, subject, background, objects and depth.",
          "**Retouching:** remove objects, heal spots, denoise, refocus and 2x or 4x super resolution.",
          "**Editing in words:** typed or spoken requests such as \"shadows +25\", handled with a small on-device language model for everyday phrasing.",
          "**Library:** ratings, albums, search and Lightroom Classic catalog import.",
          "**Edits** are saved as XMP sidecar files that other editors can read."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [app privacy file](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md), Rembrandt collects no data, has no account or analytics, and processes photos on the device.** The same file names the network traffic: the update check against GitHub and any AI model you download.",
          "If you connect Google Photos, Google Drive, Dropbox, OneDrive or Lightroom, the app talks to that service directly. The setup document says these connections need developer keys, and a service without keys shows as coming soon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic or audited the code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and image quality.** No independent benchmark was found, and PromptQuorum ran none.",
          "**Offline behaviour.** The list of network connections in the app was not checked here.",
          "**Web editor.** The website offers an open-in-browser button, while its pricing page ties the hosted editor to cloud sync, which is not available.",
          "**Legal operator.** No company, address or filled-in terms were found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[ON1 Photo RAW](/power-local-llm/on1-photo-raw-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid, one-time purchase / closed source",
            "Key difference": "Commercial RAW editor and organiser with its own AI tools"
          },
          {
            "App": "[Luminar Neo](/power-local-llm/luminar-neo-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid plans / closed source",
            "Key difference": "Photo editor built around AI tools"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Platforms": "Windows",
            "Price / license": "Paid licence, trial / closed source",
            "Key difference": "Photo manager and RAW editor; generative tools use the cloud"
          }
        ],
        "note": "Check current prices and licences on each maker's page; none of these was compared with Rembrandt in a test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Rembrandt import a Lightroom catalog?",
            "a": "Yes, the README says it imports Lightroom Classic catalogs with edits, keywords and collections, and reports anything it cannot bring over."
          },
          {
            "q": "Can AI be switched off?",
            "a": "The README says you can turn AI off altogether, after which its tools disappear and no model is downloaded or run."
          },
          {
            "q": "Is there a hosted cloud version?",
            "a": "No. The maker says there is no Rembrandt Cloud or sync service yet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Rembrandt offers a lot for a free, open-source editor, and its edits stay in an open format. Against that, it is a young project with unsigned installers, a changing engine and website legal pages that are not finished. It suits photographers who keep their originals safe and accept those limits; anyone who needs a signed build or a named legal provider should wait."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — product claims, download page and pricing, read 25 December 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — features, requirements and limits, read 25 December 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — what the desktop apps send over the network.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — signing status, checksums and updater.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — release assets and date, 21 December 2026.",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — last changes, including the removal of the mobile app.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — unfilled draft, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ON1 Photo RAW Review](/power-local-llm/on1-photo-raw-review) — a paid RAW editor with AI tools",
          "[Luminar Neo Review](/power-local-llm/luminar-neo-review) — an AI-focused photo editor",
          "[Upscayl Review](/power-local-llm/upscayl-review) — free desktop AI upscaling",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Rembrandt Review: Free Photo Editor With On-Device AI",
      "description": "Rembrandt is a free GPL photo editor whose installers are not yet code-signed. Also check its changing engine, unfinished legal pages and on-device AI.",
      "url": "https://www.promptquorum.com/power-local-llm/rembrandt-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Rembrandt",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.3.37",
          "url": "https://rembrandteditor.dev",
          "applicationCategory": "MultimediaApplication"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rembrandt-review"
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
          "name": "Rembrandt Review: Free Photo Editor With On-Device AI",
          "item": "https://www.promptquorum.com/power-local-llm/rembrandt-review"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt im Test: Kostenloser Fotoeditor mit lokaler KI",
    "seoTitle": "Rembrandt Fotoeditor: unsignierte Installer, junge Engine",
    "intro": "Rembrandt ist ein kostenloser Fotoeditor mit Bibliothek unter GPL-3.0 für macOS, Windows und Linux, dessen KI-Werkzeuge laut Entwickler auf dem eigenen Rechner laufen. Neueste Version: 0.3.37 vom 21. Dezember 2026, zugleich das Datum der letzten Codeänderung. Dieser Test gibt die offizielle Website und das Repository wieder; PromptQuorum hat Rembrandt nicht installiert oder getestet.",
    "metaDescription": "Rembrandt ist ein kostenloser GPL-Fotoeditor, dessen Installer noch nicht code-signiert sind. Prüfen Sie auch die junge Engine und offene Rechtsseiten.",
    "twitterDescription": "Rembrandt ist ein kostenloser GPL-Fotoeditor, dessen Installer noch nicht code-signiert sind. Prüfen Sie auch die junge Engine und offene Rechtsseiten.",
    "audience": "Fotografierende, die vor der Installation wissen möchten, wie es um Signatur, Reife, Rechtsseiten, Hardware und lokale Verarbeitung steht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt fotoeditor",
    "targetKeywords": [
      "rembrandt fotoeditor",
      "rembrandt editor test",
      "rembrandteditor",
      "kostenlose lightroom alternative open source",
      "raw editor mit lokaler ki",
      "rembrandt raw entwickler"
    ],
    "leadAnswerBlock": "**Rembrandt ist ein kostenloser RAW-Fotoeditor für macOS, Windows und Linux, dessen Installer noch nicht code-signiert sind.** Laut README ändert sich die Bearbeitungs-Engine noch; prüfen Sie wichtige Exporte nach einem Update.",
    "quickAnswerTop": {
      "de": {
        "question": "Was sollte man vor der Installation von Rembrandt prüfen?",
        "answer": "Rechnen Sie beim ersten Start mit einer Warnung des Betriebssystems, weil die Builds unsigniert sind, und damit, dass sich die Darstellung von Bearbeitungen zwischen Versionen ändert. Die Originale werden laut README nicht verändert.",
        "bullets": [
          "Kostenlos unter GPL-3.0, ohne Konto.",
          "KI-Masken, Entrauschen und Hochskalieren laufen laut Entwickler auf dem Gerät.",
          "Bearbeitungen liegen in XMP-Begleitdateien.",
          "Handy-Apps und Cloud-Sync sind nicht verfügbar."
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
        "label": "Bevor Sie Rembrandt installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Rembrandt?",
        "anchor": "what-is-rembrandt"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "not-verified"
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
            "text": "Rembrandt ist ein kostenloser Open-Source-Fotoeditor, der RAW-Dateien entwickelt und seine KI-Werkzeuge laut Entwickler auf dem eigenen Rechner ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen einen Fotoordner, ändern Bilder mit Reglern oder per Texteingabe, und die Originale bleiben unverändert, während die Bearbeitungen in kleinen Zusatzdateien landen."
          }
        ],
        "items": [
          "Version 0.3.37, veröffentlicht am 21. Dezember 2026.",
          "Lizenz: GPL-3.0-or-later, ohne bezahlte Desktop-Stufe.",
          "Installer für macOS, Windows und Linux; noch keiner ist code-signiert.",
          "Datenschutz- und Nutzungsseiten der Website sind noch unausgefüllte Entwürfe; im Repository gibt es eine eigene Datenschutzdatei zu den Apps.",
          "Junges Projekt: Die Engine kann sich zwischen Versionen ändern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Alle Angaben stammen von Website und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Rembrandt installieren",
        "content": "**Die Downloads sind nicht code-signiert, daher warnen macOS und Windows beim ersten Start.**",
        "items": [
          "Signatur: Laut den [Sicherheitshinweisen](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) wird die Signierung für Windows gerade eingerichtet; unter macOS verweist das README auf „Open Anyway“.",
          "Reife: Laut README können Bearbeitungen nach einem Update leicht anders aussehen.",
          "Rechtsseiten: Datenschutz- und Nutzungsseite der Website zeigen noch Platzhalter wie einen Firmennamen in eckigen Klammern und bezeichnen sich als Entwurf für einen Cloud-Dienst, den es noch nicht gibt.",
          "Handy-Apps: Die Website führt sie noch als demnächst verfügbar, ein Commit vom 21. Dezember 2026 hat die mobile App jedoch entfernt.",
          "Alternativen: [ON1 Photo RAW](/de/power-local-llm/on1-photo-raw-review), [Luminar Neo](/de/power-local-llm/luminar-neo-review) oder [ACDSee Photo Studio](/de/power-local-llm/acdsee-photo-studio-ultimate-review), alle kostenpflichtig."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Rembrandt nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "Was ist Rembrandt?",
        "content": [
          "**Rembrandt ist ein nicht-destruktiver RAW-Entwickler mit Fotobibliothek aus derselben Familie wie Lightroom Classic.** Es gibt weder Ebenen noch Malwerkzeuge; das README stellt es daher nicht als Ersatz für Photoshop oder GIMP dar.",
          "Veröffentlicht wird es vom GitHub-Konto thesnarkitecht. Weder auf der Website noch im Repository fanden wir einen Firmennamen oder eine Anschrift."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie Rembrandt von [rembrandteditor.dev](https://rembrandteditor.dev) oder von der Release-Seite auf GitHub; auf dem Computer kostet es nichts.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Details": "[DMG für Apple Silicon oder Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest); macOS 12 oder neuer"
          },
          {
            "Option": "Windows",
            "Details": "[EXE- oder MSI-Installer](https://github.com/thesnarkitecht/rembrandt/releases/latest); Windows 10 oder 11, 64 Bit, x64 oder Arm64"
          },
          {
            "Option": "Linux",
            "Details": "[AppImage, deb oder rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest); x86_64 oder Arm64"
          },
          {
            "Option": "Website",
            "Details": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "Option": "Datenschutz",
            "Details": "[Datenschutzdatei der Apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md); die [Datenschutzseite der Website](https://rembrandteditor.dev/privacy.html) ist ein unausgefüllter Entwurf"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "Im README sind außerdem ein einzeiliges Installationsskript für macOS und Linux und ein selbst gehosteter Server beschrieben. Zu den Release-Dateien gibt es SHA-256-Prüfsummen."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Die App braucht eine Grafik mit WebGL 2; ein Mindestwert für RAM oder Grafikspeicher ist nicht veröffentlicht.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Laut Quellen": "macOS 12 oder neuer, Windows 10 oder 11 (64 Bit) oder Linux"
          },
          {
            "Punkt": "Grafik",
            "Laut Quellen": "WebGL 2 (Hardware der OpenGL-3.3-Klasse)"
          },
          {
            "Punkt": "RAM und VRAM",
            "Laut Quellen": "Kein Mindestwert genannt"
          },
          {
            "Punkt": "Downloads",
            "Laut Quellen": "Die intelligente Suche lädt beim Aktivieren einmalig ein 155-MB-Modell"
          },
          {
            "Punkt": "Internet",
            "Laut Quellen": "Bearbeiten geht offline; die App fragt bei GitHub nach Updates"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt das README; hier wurde keine getestet.**"
        ],
        "items": [
          "**RAW-Entwicklung** für mehr als 1.000 Kameramodelle über LibRaw, Export als JPEG, PNG, WebP und TIFF.",
          "**KI-Masken** für Personen, Motiv, Hintergrund, Objekte und Tiefe.",
          "**Retusche:** Objekte entfernen, Flecken heilen, entrauschen, nachschärfen und Super Resolution mit 2x oder 4x.",
          "**Bearbeiten in Worten:** getippte oder gesprochene Befehle wie „shadows +25“; für Alltagsformulierungen läuft ein kleines Sprachmodell auf dem Gerät.",
          "**Bibliothek:** Bewertungen, Alben, Suche und Import von Lightroom-Classic-Katalogen.",
          "**Bearbeitungen** werden als XMP-Begleitdateien gespeichert, die andere Editoren lesen können."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut der [Datenschutzdatei der Apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) erhebt Rembrandt keine Daten, hat weder Konto noch Analyse und verarbeitet Fotos auf dem Gerät.** Dieselbe Datei nennt den Netzverkehr: die Update-Abfrage bei GitHub und jedes KI-Modell, das Sie herunterladen.",
          "Wenn Sie Google Fotos, Google Drive, Dropbox, OneDrive oder Lightroom verbinden, spricht die App direkt mit diesem Dienst. Laut Einrichtungsdokument braucht das Entwicklerschlüssel; ein Dienst ohne Schlüssel erscheint als „Coming soon“."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers. PromptQuorum hat weder den Netzverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Bildqualität.** Wir fanden keinen unabhängigen Benchmark und haben selbst keinen durchgeführt.",
          "**Offline-Verhalten.** Die in der App geführte Verbindungsliste haben wir nicht geprüft.",
          "**Web-Editor.** Die Website bietet einen Knopf zum Öffnen im Browser, ihre Preisseite bindet den gehosteten Editor aber an den nicht verfügbaren Cloud-Sync.",
          "**Rechtlicher Anbieter.** Weder Firma noch Anschrift noch ausgefüllte Nutzungsbedingungen wurden gefunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[ON1 Photo RAW](/de/power-local-llm/on1-photo-raw-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Einmalkauf / Closed Source",
            "Wichtigster Unterschied": "Kommerzieller RAW-Editor mit Bildverwaltung und eigenen KI-Werkzeugen"
          },
          {
            "App": "[Luminar Neo](/de/power-local-llm/luminar-neo-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtige Pläne / Closed Source",
            "Wichtigster Unterschied": "Fotoeditor mit Schwerpunkt auf KI-Werkzeugen"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/de/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Kaufllizenz, Testversion / Closed Source",
            "Wichtigster Unterschied": "Bildverwaltung und RAW-Editor; generative Werkzeuge nutzen die Cloud"
          }
        ],
        "note": "Aktuelle Preise und Lizenzen stehen auf den Herstellerseiten; keines dieser Programme wurde im Test mit Rembrandt verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann Rembrandt einen Lightroom-Katalog importieren?",
            "a": "Ja, laut README übernimmt es Lightroom-Classic-Kataloge mit Bearbeitungen, Stichwörtern und Sammlungen und meldet, was sich nicht übertragen lässt."
          },
          {
            "q": "Lässt sich die KI abschalten?",
            "a": "Laut README kann man sie vollständig deaktivieren; dann verschwinden die Werkzeuge und kein Modell wird geladen oder ausgeführt."
          },
          {
            "q": "Gibt es eine gehostete Cloud-Version?",
            "a": "Nein. Laut Entwickler gibt es noch keine Rembrandt Cloud und keinen Sync-Dienst."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Für einen kostenlosen Open-Source-Editor bietet Rembrandt viel, und die Bearbeitungen bleiben in einem offenen Format. Dem stehen ein junges Projekt, unsignierte Installer, eine sich ändernde Engine und unfertige Rechtsseiten gegenüber. Es passt zu Fotografierenden, die ihre Originale sichern und diese Grenzen akzeptieren; wer einen signierten Build oder einen benannten Anbieter braucht, sollte warten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — Produktangaben, Download- und Preisseite, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — Funktionen, Voraussetzungen und Grenzen, gelesen am 25. Dezember 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — was die Desktop-Apps über das Netz senden.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — Signaturstand, Prüfsummen und Updater.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — Release-Dateien und Datum, 21. Dezember 2026.",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — letzte Änderungen, darunter die Entfernung der mobilen App.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — unausgefüllter Entwurf, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ON1 Photo RAW im Test](/de/power-local-llm/on1-photo-raw-review) — kostenpflichtiger RAW-Editor mit KI-Werkzeugen",
          "[Luminar Neo im Test](/de/power-local-llm/luminar-neo-review) — Fotoeditor mit KI-Schwerpunkt",
          "[Upscayl im Test](/de/power-local-llm/upscayl-review) — kostenloses KI-Upscaling für den Desktop",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt : test de l’éditeur photo gratuit à IA locale",
    "seoTitle": "Rembrandt : installateurs non signés, moteur encore jeune",
    "intro": "Rembrandt est un éditeur et une photothèque gratuits sous GPL-3.0 pour macOS, Windows et Linux, dont les outils d’IA tournent selon son auteur sur votre ordinateur. Dernière version : 0.3.37 du 21 décembre 2026, date aussi du dernier changement de code. Ce test restitue le site officiel et le dépôt ; PromptQuorum n’a ni installé ni testé Rembrandt.",
    "metaDescription": "Rembrandt est un éditeur photo GPL gratuit dont les installateurs ne sont pas encore signés. Vérifiez aussi le moteur évolutif et les pages légales.",
    "twitterDescription": "Rembrandt est un éditeur photo GPL gratuit dont les installateurs ne sont pas encore signés. Vérifiez aussi le moteur évolutif et les pages légales.",
    "audience": "Les photographes qui veulent vérifier, avant d’installer Rembrandt, la signature, la maturité, les pages légales, le matériel et le traitement local.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt éditeur photo",
    "targetKeywords": [
      "rembrandt éditeur photo",
      "avis rembrandt editor",
      "rembrandteditor",
      "alternative lightroom gratuite open source",
      "éditeur raw ia locale",
      "rembrandt développement raw"
    ],
    "leadAnswerBlock": "**Rembrandt est un éditeur RAW gratuit pour macOS, Windows et Linux dont les installateurs ne sont pas encore signés.** Selon le README, le moteur de retouche évolue encore : vérifiez vos exports importants après une mise à jour.",
    "quickAnswerTop": {
      "fr": {
        "question": "Que vérifier avant d’installer Rembrandt ?",
        "answer": "Attendez-vous à un avertissement du système au premier lancement, car les versions ne sont pas signées, et à un rendu des retouches qui peut changer d’une version à l’autre. Les originaux ne sont pas modifiés, d’après le README.",
        "bullets": [
          "Gratuit sous GPL-3.0, sans compte.",
          "Masques, réduction du bruit et agrandissement par IA sur l’appareil, selon l’auteur.",
          "Retouches stockées dans des fichiers annexes XMP.",
          "Ni applications mobiles ni synchronisation cloud disponibles."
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
        "label": "Avant d’installer Rembrandt",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Rembrandt ?",
        "anchor": "what-is-rembrandt"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "not-verified"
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
            "text": "Rembrandt est un éditeur photo libre et gratuit qui développe les fichiers RAW et exécute ses outils d’IA sur votre ordinateur, selon son auteur."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un dossier de photos, les ajustez avec des curseurs ou des demandes écrites, et les originaux restent intacts tandis que les retouches vont dans de petits fichiers annexes."
          }
        ],
        "items": [
          "Version 0.3.37, publiée le 21 décembre 2026.",
          "Licence GPL-3.0-or-later, sans formule payante sur ordinateur.",
          "Installateurs pour macOS, Windows et Linux, aucun encore signé.",
          "Les pages confidentialité et conditions du site sont des brouillons non remplis ; le dépôt contient un fichier de confidentialité distinct pour les applications.",
          "Projet jeune : le moteur peut changer entre les versions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tout provient du site et du dépôt de Rembrandt, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’application."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Rembrandt",
        "content": "**Les téléchargements ne sont pas signés : macOS et Windows affichent donc un avertissement au premier lancement.**",
        "items": [
          "Signature : les [notes de sécurité](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) indiquent que la signature est en cours de mise en place pour Windows ; sur macOS, le README renvoie à « Open Anyway ».",
          "Maturité : le README précise que les retouches peuvent paraître légèrement différentes après une mise à jour.",
          "Pages légales : la confidentialité et les conditions du site affichent encore des emplacements réservés, comme un nom de société entre crochets, et se disent un brouillon pour un service cloud qui n’existe pas encore.",
          "Mobile : le site annonce toujours des applications à venir, mais un commit du 21 décembre 2026 a retiré l’application mobile.",
          "Alternatives : [ON1 Photo RAW](/fr/power-local-llm/on1-photo-raw-review), [Luminar Neo](/fr/power-local-llm/luminar-neo-review) ou [ACDSee Photo Studio](/fr/power-local-llm/acdsee-photo-studio-ultimate-review), toutes payantes."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Rembrandt."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "Qu’est-ce que Rembrandt ?",
        "content": [
          "**Rembrandt est un développeur RAW non destructif avec photothèque, de la même famille que Lightroom Classic.** Sans calques ni outils de peinture, le README ne le présente pas comme un remplaçant de Photoshop ou de GIMP.",
          "Il est publié par le compte GitHub thesnarkitecht. Aucun nom de société ni adresse n’a été trouvé sur le site ou dans le dépôt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez Rembrandt depuis [rembrandteditor.dev](https://rembrandteditor.dev) ou la page des versions sur GitHub ; il est gratuit sur ordinateur.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Détails": "[DMG pour Apple Silicon ou Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest) ; macOS 12 ou plus récent"
          },
          {
            "Option": "Windows",
            "Détails": "[installateur EXE ou MSI](https://github.com/thesnarkitecht/rembrandt/releases/latest) ; Windows 10 ou 11, 64 bits, x64 ou Arm64"
          },
          {
            "Option": "Linux",
            "Détails": "[AppImage, deb ou rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest) ; x86_64 ou Arm64"
          },
          {
            "Option": "Site web",
            "Détails": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[Fichier de confidentialité des applications](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) ; la [page du site](https://rembrandteditor.dev/privacy.html) est un brouillon non rempli"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "Le README documente aussi un script d’installation en une ligne pour macOS et Linux ainsi qu’un serveur auto-hébergé. Les fichiers publiés sont accompagnés de sommes SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**Il faut un système graphique compatible WebGL 2 ; aucun minimum de RAM ou de mémoire vidéo n’est publié.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Selon les sources": "macOS 12 ou plus récent, Windows 10 ou 11 (64 bits) ou Linux"
          },
          {
            "Élément": "Graphisme",
            "Selon les sources": "WebGL 2 (matériel de classe OpenGL 3.3)"
          },
          {
            "Élément": "RAM et VRAM",
            "Selon les sources": "Aucun minimum indiqué"
          },
          {
            "Élément": "Téléchargements",
            "Selon les sources": "La recherche intelligente récupère une fois un modèle de 155 Mo à son activation"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "La retouche fonctionne hors ligne ; l’application cherche les mises à jour sur GitHub"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites dans le README ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Développement RAW** pour plus de 1 000 modèles d’appareils via LibRaw, export JPEG, PNG, WebP et TIFF.",
          "**Masques IA** : personnes, sujet, arrière-plan, objets et profondeur.",
          "**Retouche :** suppression d’objets, correction de taches, réduction du bruit, remise au point et super-résolution 2x ou 4x.",
          "**Retouche en langage courant :** demandes écrites ou dictées comme « shadows +25 », avec un petit modèle de langage local pour les formulations usuelles.",
          "**Photothèque :** notes, albums, recherche et import de catalogues Lightroom Classic.",
          "**Retouches** enregistrées en fichiers XMP lisibles par d’autres éditeurs."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le [fichier de confidentialité des applications](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md), Rembrandt ne collecte aucune donnée, n’a ni compte ni analyse d’usage et traite les photos sur l’appareil.** Le même fichier cite le trafic réseau : la recherche de mise à jour sur GitHub et les modèles d’IA que vous téléchargez.",
          "Si vous reliez Google Photos, Google Drive, Dropbox, OneDrive ou Lightroom, l’application dialogue directement avec ce service. Selon le document de configuration, il faut des clés développeur ; un service sans clé s’affiche comme « Coming soon »."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’auteur. PromptQuorum n’a pas inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité d’image.** Aucun benchmark indépendant trouvé, et PromptQuorum n’en a réalisé aucun.",
          "**Fonctionnement hors ligne.** La liste des connexions affichée par l’application n’a pas été vérifiée.",
          "**Éditeur web.** Le site propose un bouton d’ouverture dans le navigateur, mais sa page tarifs lie l’éditeur hébergé à la synchronisation cloud, indisponible.",
          "**Exploitant légal.** Ni société, ni adresse, ni conditions complétées n’ont été trouvées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[ON1 Photo RAW](/fr/power-local-llm/on1-photo-raw-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Achat unique / source fermée",
            "Différence principale": "Éditeur RAW et gestionnaire commercial avec ses propres outils IA"
          },
          {
            "Application": "[Luminar Neo](/fr/power-local-llm/luminar-neo-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Formules payantes / source fermée",
            "Différence principale": "Éditeur photo centré sur les outils IA"
          },
          {
            "Application": "[ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Licence payante, essai / source fermée",
            "Différence principale": "Gestionnaire de photos et éditeur RAW ; les outils génératifs passent par le cloud"
          }
        ],
        "note": "Vérifiez prix et licences sur les pages des éditeurs ; aucun de ces logiciels n’a été comparé à Rembrandt par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Rembrandt importe-t-il un catalogue Lightroom ?",
            "a": "Oui, d’après le README : les catalogues Lightroom Classic avec retouches, mots-clés et collections, avec un rapport de ce qui ne peut pas être repris."
          },
          {
            "q": "Peut-on désactiver l’IA ?",
            "a": "Selon le README, on peut la couper entièrement : ses outils disparaissent et aucun modèle n’est téléchargé ni exécuté."
          },
          {
            "q": "Existe-t-il une version hébergée dans le cloud ?",
            "a": "Non. D’après l’auteur, il n’y a pas encore de Rembrandt Cloud ni de synchronisation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Pour un éditeur libre et gratuit, Rembrandt propose beaucoup, et vos retouches restent dans un format ouvert. En face : un projet jeune, des installateurs non signés, un moteur qui change et des pages légales inachevées. Il convient à ceux qui préservent leurs originaux et acceptent ces limites ; si vous avez besoin d’une version signée ou d’un prestataire identifié, attendez."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — présentation, téléchargement et tarifs, consultés le 25 décembre 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — fonctions, configuration et limites, consultées le 25 décembre 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — ce que les applications de bureau envoient sur le réseau.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — état de la signature, sommes de contrôle et mise à jour.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — fichiers et date de la version, 21 décembre 2026.",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — derniers changements, dont le retrait de l’application mobile.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — brouillon non rempli, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’ON1 Photo RAW](/fr/power-local-llm/on1-photo-raw-review) — éditeur RAW payant avec outils IA",
          "[Test de Luminar Neo](/fr/power-local-llm/luminar-neo-review) — éditeur photo axé sur l’IA",
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — agrandissement IA gratuit sur ordinateur",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt: análisis del editor de fotos gratis con IA local",
    "seoTitle": "Editor Rembrandt: instaladores sin firmar y motor joven",
    "intro": "Rembrandt es un editor y biblioteca de fotos gratuito con licencia GPL-3.0 para macOS, Windows y Linux cuyas herramientas de IA, según su autor, funcionan en tu propio equipo. Última versión: 0.3.37 del 21 de diciembre de 2026, también fecha del último cambio de código. Este análisis recoge la web oficial y el repositorio; PromptQuorum no ha instalado ni probado Rembrandt.",
    "metaDescription": "Rembrandt es un editor de fotos GPL gratuito cuyos instaladores aún no están firmados. Revisa también su motor cambiante y sus páginas legales.",
    "twitterDescription": "Rembrandt es un editor de fotos GPL gratuito cuyos instaladores aún no están firmados. Revisa también su motor cambiante y sus páginas legales.",
    "audience": "Fotógrafos que quieren revisar, antes de instalar Rembrandt, la firma, la madurez, las páginas legales, el hardware y qué se queda en el equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt editor de fotos",
    "targetKeywords": [
      "rembrandt editor de fotos",
      "rembrandt editor análisis",
      "rembrandteditor",
      "alternativa gratis a lightroom código abierto",
      "editor raw con ia local",
      "rembrandt revelado raw"
    ],
    "leadAnswerBlock": "**Rembrandt es un editor RAW gratuito para macOS, Windows y Linux cuyos instaladores todavía no están firmados.** Según el README, el motor de edición aún cambia, así que revisa las exportaciones importantes tras actualizar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué debes revisar antes de instalar Rembrandt?",
        "answer": "Espera un aviso del sistema en el primer arranque, porque las compilaciones no están firmadas, y que el aspecto de las ediciones pueda cambiar entre versiones. Según el README, los originales no se modifican.",
        "bullets": [
          "Gratis bajo GPL-3.0, sin cuenta.",
          "Máscaras, reducción de ruido y ampliación con IA en el equipo, según el autor.",
          "Las ediciones se guardan en archivos XMP auxiliares.",
          "No hay apps móviles ni sincronización en la nube."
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
        "label": "Antes de instalar Rembrandt",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Rembrandt?",
        "anchor": "what-is-rembrandt"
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
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "not-verified"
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
            "text": "Rembrandt es un editor de fotos gratuito y de código abierto que revela archivos RAW y ejecuta sus herramientas de IA en tu equipo, según su autor."
          },
          {
            "type": "plain-terms",
            "text": "Abres una carpeta de fotos, las ajustas con controles o escribiendo lo que quieres, y los originales quedan intactos mientras las ediciones van a pequeños archivos auxiliares."
          }
        ],
        "items": [
          "Versión 0.3.37, publicada el 21 de diciembre de 2026.",
          "Licencia GPL-3.0-or-later, sin plan de pago en escritorio.",
          "Instaladores para macOS, Windows y Linux; ninguno firmado aún.",
          "Las páginas de privacidad y condiciones de la web son borradores sin rellenar; el repositorio tiene un archivo de privacidad aparte para las apps.",
          "Proyecto joven: el motor puede cambiar entre versiones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Todo procede de la web y el repositorio de Rembrandt, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la aplicación."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Rembrandt",
        "content": "**Las descargas no están firmadas, por lo que macOS y Windows avisan en el primer arranque.**",
        "items": [
          "Firma: las [notas de seguridad](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) dicen que la firma para Windows se está preparando; en macOS el README remite a «Open Anyway».",
          "Madurez: el README advierte que las ediciones pueden verse algo distintas tras actualizar.",
          "Páginas legales: la privacidad y las condiciones de la web aún muestran huecos, como un nombre de empresa entre corchetes, y se declaran borrador de un servicio en la nube que todavía no existe.",
          "Móvil: la web sigue anunciando apps próximas, pero un commit del 21 de diciembre de 2026 eliminó la app móvil.",
          "Alternativas: [ON1 Photo RAW](/es/power-local-llm/on1-photo-raw-review), [Luminar Neo](/es/power-local-llm/luminar-neo-review) o [ACDSee Photo Studio](/es/power-local-llm/acdsee-photo-studio-ultimate-review), todas de pago."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Rembrandt."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "¿Qué es Rembrandt?",
        "content": [
          "**Rembrandt es un revelador RAW no destructivo con biblioteca de fotos, de la misma familia que Lightroom Classic.** No tiene capas ni pintura, así que el README no lo presenta como sustituto de Photoshop o GIMP.",
          "Lo publica la cuenta de GitHub thesnarkitecht. No se encontró nombre de empresa ni dirección en la web ni en el repositorio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga Rembrandt desde [rembrandteditor.dev](https://rembrandteditor.dev) o desde la página de versiones en GitHub; en el ordenador es gratis.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Detalles": "[DMG para Apple Silicon o Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest); macOS 12 o posterior"
          },
          {
            "Opción": "Windows",
            "Detalles": "[instalador EXE o MSI](https://github.com/thesnarkitecht/rembrandt/releases/latest); Windows 10 u 11 de 64 bits, x64 o Arm64"
          },
          {
            "Opción": "Linux",
            "Detalles": "[AppImage, deb o rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest); x86_64 o Arm64"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Archivo de privacidad de las apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md); la [página de la web](https://rembrandteditor.dev/privacy.html) es un borrador sin rellenar"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio en GitHub](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "El README documenta además un script de instalación de una línea para macOS y Linux y un servidor autoalojado. Los archivos publicados incluyen sumas SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**La app necesita gráficos compatibles con WebGL 2; no se publica un mínimo de RAM ni de memoria de vídeo.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema operativo",
            "Lo que dicen las fuentes": "macOS 12 o posterior, Windows 10 u 11 (64 bits) o Linux"
          },
          {
            "Elemento": "Gráficos",
            "Lo que dicen las fuentes": "WebGL 2 (hardware de clase OpenGL 3.3)"
          },
          {
            "Elemento": "RAM y VRAM",
            "Lo que dicen las fuentes": "No se indica mínimo"
          },
          {
            "Elemento": "Descargas",
            "Lo que dicen las fuentes": "La búsqueda inteligente baja una vez un modelo de 155 MB al activarla"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Se edita sin conexión; la app consulta actualizaciones en GitHub"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El README describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Revelado RAW** de más de 1.000 modelos de cámara con LibRaw y exportación a JPEG, PNG, WebP y TIFF.",
          "**Máscaras con IA** de personas, sujeto, fondo, objetos y profundidad.",
          "**Retoque:** eliminar objetos, corregir manchas, reducir ruido, reenfocar y superresolución 2x o 4x.",
          "**Editar con palabras:** órdenes escritas o habladas como «shadows +25», con un pequeño modelo de lenguaje local para frases cotidianas.",
          "**Biblioteca:** valoraciones, álbumes, búsqueda e importación de catálogos de Lightroom Classic.",
          "**Ediciones** guardadas como XMP que otros editores pueden leer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el [archivo de privacidad de las apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md), Rembrandt no recoge datos, no tiene cuenta ni analítica y procesa las fotos en el equipo.** El mismo archivo señala el tráfico de red: la consulta de actualizaciones en GitHub y los modelos de IA que descargues.",
          "Si conectas Google Fotos, Google Drive, Dropbox, OneDrive o Lightroom, la app habla directamente con ese servicio. El documento de configuración dice que hacen falta claves de desarrollador; un servicio sin clave aparece como «Coming soon»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad de imagen.** No se encontró ningún benchmark independiente y PromptQuorum no hizo ninguno.",
          "**Funcionamiento sin conexión.** No se revisó la lista de conexiones que muestra la app.",
          "**Editor web.** La web ofrece un botón para abrirlo en el navegador, pero su página de precios vincula el editor alojado a la sincronización en la nube, no disponible.",
          "**Responsable legal.** No se hallaron empresa, dirección ni condiciones completas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[ON1 Photo RAW](/es/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Compra única / código cerrado",
            "Diferencia clave": "Editor RAW y organizador comercial con sus propias herramientas de IA"
          },
          {
            "App": "[Luminar Neo](/es/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Planes de pago / código cerrado",
            "Diferencia clave": "Editor de fotos centrado en herramientas de IA"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Licencia de pago, prueba / código cerrado",
            "Diferencia clave": "Gestor de fotos y editor RAW; las herramientas generativas usan la nube"
          }
        ],
        "note": "Comprueba precios y licencias en la página de cada fabricante; ninguno se comparó con Rembrandt en una prueba."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Rembrandt importa un catálogo de Lightroom?",
            "a": "Sí; según el README importa catálogos de Lightroom Classic con ediciones, palabras clave y colecciones, e informa de lo que no puede traer."
          },
          {
            "q": "¿Se puede desactivar la IA?",
            "a": "Según el README se puede apagar por completo: sus herramientas desaparecen y no se descarga ni ejecuta ningún modelo."
          },
          {
            "q": "¿Hay una versión alojada en la nube?",
            "a": "No. Según el autor todavía no existe Rembrandt Cloud ni un servicio de sincronización."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Para ser un editor gratuito y de código abierto, Rembrandt ofrece mucho y deja tus ediciones en un formato abierto. En contra: un proyecto joven, instaladores sin firmar, un motor que cambia y páginas legales sin terminar. Encaja con quien conserva sus originales y acepta esos límites; si necesitas una compilación firmada o un proveedor identificado, espera."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — descripción, descargas y precios, consultados el 25 de diciembre de 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — funciones, requisitos y límites, consultados el 25 de diciembre de 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — qué envían las apps de escritorio por la red.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — estado de la firma, sumas de control y actualizador.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — archivos y fecha de la versión, 21 de diciembre de 2026.",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — últimos cambios, incluida la retirada de la app móvil.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — borrador sin rellenar, consultado el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de ON1 Photo RAW](/es/power-local-llm/on1-photo-raw-review) — editor RAW de pago con herramientas de IA",
          "[Análisis de Luminar Neo](/es/power-local-llm/luminar-neo-review) — editor de fotos centrado en IA",
          "[Análisis de Upscayl](/es/power-local-llm/upscayl-review) — ampliación con IA gratuita en escritorio",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt: análise do editor de fotos grátis com IA local",
    "seoTitle": "Editor Rembrandt: instaladores sem assinatura e motor novo",
    "intro": "O Rembrandt é um editor e biblioteca de fotos gratuito sob GPL-3.0 para macOS, Windows e Linux, com ferramentas de IA que, segundo o autor, rodam no seu próprio computador. Versão mais recente: 0.3.37, de 21 de dezembro de 2026, data também da última mudança no código. Esta análise relata o site oficial e o repositório; a PromptQuorum não instalou nem testou o Rembrandt.",
    "metaDescription": "O Rembrandt é um editor de fotos GPL gratuito cujos instaladores ainda não são assinados. Veja também o motor em mudança e as páginas legais.",
    "twitterDescription": "O Rembrandt é um editor de fotos GPL gratuito cujos instaladores ainda não são assinados. Veja também o motor em mudança e as páginas legais.",
    "audience": "Fotógrafos que querem checar, antes de instalar o Rembrandt, assinatura, maturidade, páginas legais, hardware e o que fica no computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt editor de fotos",
    "targetKeywords": [
      "rembrandt editor de fotos",
      "rembrandt editor análise",
      "rembrandteditor",
      "alternativa grátis ao lightroom código aberto",
      "editor raw com ia local",
      "rembrandt revelação raw"
    ],
    "leadAnswerBlock": "**O Rembrandt é um editor RAW gratuito para macOS, Windows e Linux cujos instaladores ainda não são assinados.** Segundo o README, o motor de edição ainda muda, então confira exportações importantes após atualizar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que verificar antes de instalar o Rembrandt?",
        "answer": "Espere um aviso do sistema na primeira abertura, já que as versões não são assinadas, e que a aparência das edições possa mudar entre versões. Segundo o README, os originais não são alterados.",
        "bullets": [
          "Gratuito sob GPL-3.0, sem conta.",
          "Máscaras, redução de ruído e ampliação por IA no próprio aparelho, segundo o autor.",
          "Edições salvas em arquivos XMP auxiliares.",
          "Sem apps de celular nem sincronização em nuvem."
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
        "label": "Antes de instalar o Rembrandt",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Rembrandt?",
        "anchor": "what-is-rembrandt"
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
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "not-verified"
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
            "text": "O Rembrandt é um editor de fotos gratuito e de código aberto que revela arquivos RAW e roda suas ferramentas de IA no seu computador, segundo o autor."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma pasta de fotos, ajusta com controles ou pedidos digitados, e os originais ficam intactos enquanto as edições vão para pequenos arquivos auxiliares."
          }
        ],
        "items": [
          "Versão 0.3.37, lançada em 21 de dezembro de 2026.",
          "Licença GPL-3.0-or-later, sem plano pago no desktop.",
          "Instaladores para macOS, Windows e Linux; nenhum assinado ainda.",
          "As páginas de privacidade e termos do site são rascunhos não preenchidos; o repositório tem um arquivo de privacidade próprio para os apps.",
          "Projeto novo: o motor pode mudar entre versões."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tudo vem do site e do repositório do Rembrandt, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o aplicativo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Rembrandt",
        "content": "**Os downloads não são assinados, por isso o macOS e o Windows avisam na primeira abertura.**",
        "items": [
          "Assinatura: as [notas de segurança](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) dizem que a assinatura para Windows está sendo configurada; no macOS o README indica «Open Anyway».",
          "Maturidade: o README avisa que as edições podem ficar um pouco diferentes após uma atualização.",
          "Páginas legais: a privacidade e os termos do site ainda mostram campos vazios, como um nome de empresa entre colchetes, e se apresentam como rascunho de um serviço em nuvem que ainda não existe.",
          "Celular: o site ainda anuncia apps em breve, mas um commit de 21 de dezembro de 2026 removeu o app móvel.",
          "Alternativas: [ON1 Photo RAW](/pt/power-local-llm/on1-photo-raw-review), [Luminar Neo](/pt/power-local-llm/luminar-neo-review) ou [ACDSee Photo Studio](/pt/power-local-llm/acdsee-photo-studio-ultimate-review), todas pagas."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Rembrandt."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "O que é o Rembrandt?",
        "content": [
          "**O Rembrandt é um revelador RAW não destrutivo com biblioteca de fotos, da mesma família do Lightroom Classic.** Não tem camadas nem pintura, por isso o README não o apresenta como substituto do Photoshop ou do GIMP.",
          "É publicado pela conta do GitHub thesnarkitecht. Não encontramos nome de empresa nem endereço no site ou no repositório."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o Rembrandt em [rembrandteditor.dev](https://rembrandteditor.dev) ou na página de versões do GitHub; no computador ele é gratuito.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Detalhes": "[DMG para Apple Silicon ou Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest); macOS 12 ou mais recente"
          },
          {
            "Opção": "Windows",
            "Detalhes": "[instalador EXE ou MSI](https://github.com/thesnarkitecht/rembrandt/releases/latest); Windows 10 ou 11 de 64 bits, x64 ou Arm64"
          },
          {
            "Opção": "Linux",
            "Detalhes": "[AppImage, deb ou rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest); x86_64 ou Arm64"
          },
          {
            "Opção": "Site",
            "Detalhes": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Arquivo de privacidade dos apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md); a [página do site](https://rembrandteditor.dev/privacy.html) é um rascunho não preenchido"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "O README também documenta um script de instalação em uma linha para macOS e Linux e um servidor auto-hospedado. Os arquivos publicados têm somas SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**O app precisa de vídeo com WebGL 2; não há mínimo publicado de RAM ou memória de vídeo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "O que dizem as fontes": "macOS 12 ou mais recente, Windows 10 ou 11 (64 bits) ou Linux"
          },
          {
            "Item": "Vídeo",
            "O que dizem as fontes": "WebGL 2 (hardware da classe OpenGL 3.3)"
          },
          {
            "Item": "RAM e VRAM",
            "O que dizem as fontes": "Sem mínimo informado"
          },
          {
            "Item": "Downloads",
            "O que dizem as fontes": "A busca inteligente baixa uma vez um modelo de 155 MB ao ser ativada"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "A edição funciona offline; o app consulta atualizações no GitHub"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes recursos estão descritos no README; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Revelação RAW** para mais de 1.000 modelos de câmera via LibRaw, com exportação em JPEG, PNG, WebP e TIFF.",
          "**Máscaras com IA** de pessoas, assunto, fundo, objetos e profundidade.",
          "**Retoque:** remover objetos, corrigir manchas, reduzir ruído, refocar e super-resolução 2x ou 4x.",
          "**Edição por palavras:** pedidos digitados ou falados como «shadows +25», com um pequeno modelo de linguagem local para frases do dia a dia.",
          "**Biblioteca:** avaliações, álbuns, busca e importação de catálogos do Lightroom Classic.",
          "**Edições** salvas como XMP que outros editores conseguem ler."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o [arquivo de privacidade dos apps](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md), o Rembrandt não coleta dados, não tem conta nem analytics e processa as fotos no aparelho.** O mesmo arquivo cita o tráfego de rede: a consulta de atualização no GitHub e os modelos de IA que você baixar.",
          "Se você conectar Google Fotos, Google Drive, Dropbox, OneDrive ou Lightroom, o app fala direto com o serviço. O documento de configuração diz que são necessárias chaves de desenvolvedor; um serviço sem chave aparece como «Coming soon»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade de imagem.** Não encontramos benchmark independente e não fizemos nenhum.",
          "**Funcionamento offline.** A lista de conexões exibida no app não foi conferida.",
          "**Editor web.** O site oferece um botão para abrir no navegador, mas a página de preços vincula o editor hospedado à sincronização em nuvem, indisponível.",
          "**Responsável legal.** Não encontramos empresa, endereço nem termos preenchidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[ON1 Photo RAW](/pt/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Compra única / código fechado",
            "Principal diferença": "Editor RAW e organizador comercial com ferramentas de IA próprias"
          },
          {
            "App": "[Luminar Neo](/pt/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Planos pagos / código fechado",
            "Principal diferença": "Editor de fotos focado em ferramentas de IA"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Licença paga, teste / código fechado",
            "Principal diferença": "Gerenciador de fotos e editor RAW; as ferramentas generativas usam a nuvem"
          }
        ],
        "note": "Confira preços e licenças na página de cada fabricante; nenhum foi comparado ao Rembrandt em teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Rembrandt importa um catálogo do Lightroom?",
            "a": "Sim; segundo o README ele importa catálogos do Lightroom Classic com edições, palavras-chave e coleções e informa o que não foi possível trazer."
          },
          {
            "q": "Dá para desligar a IA?",
            "a": "Segundo o README, é possível desativá-la por completo: as ferramentas somem e nenhum modelo é baixado ou executado."
          },
          {
            "q": "Existe versão hospedada na nuvem?",
            "a": "Não. Segundo o autor, ainda não há Rembrandt Cloud nem sincronização."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Para um editor gratuito e de código aberto, o Rembrandt entrega bastante e mantém suas edições em formato aberto. Pesam contra o projeto ser novo, os instaladores sem assinatura, o motor em mudança e as páginas legais inacabadas. Serve a quem preserva os originais e aceita esses limites; quem precisa de versão assinada ou de um fornecedor identificado deve esperar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — descrição, downloads e preços, consultados em 25 de dezembro de 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — recursos, requisitos e limites, consultados em 25 de dezembro de 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — o que os apps de desktop enviam pela rede.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — situação da assinatura, somas de verificação e atualizador.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — arquivos e data da versão, 21 de dezembro de 2026.",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — últimas mudanças, incluindo a remoção do app móvel.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — rascunho não preenchido, consultado em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do ON1 Photo RAW](/pt/power-local-llm/on1-photo-raw-review) — editor RAW pago com ferramentas de IA",
          "[Análise do Luminar Neo](/pt/power-local-llm/luminar-neo-review) — editor de fotos focado em IA",
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — ampliação com IA grátis no desktop",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandtレビュー：ローカルAI搭載の無料フォトエディタ",
    "seoTitle": "Rembrandt：未署名の配布版と開発中の編集エンジン",
    "intro": "Rembrandtは、macOS・Windows・Linux向けのGPL-3.0ライセンスの無料フォトエディタ兼ライブラリです。開発者によると、AI機能は自分のPC上で動きます。最新版は2026年12月21日公開の0.3.37で、コードの最終変更も同日です。本レビューは公式サイトとリポジトリの内容をまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Rembrandtは無料のGPL写真編集アプリですが、インストーラーは未署名です。開発中のエンジンや未完成の法務ページ、端末内で動くAIも確認しましょう。",
    "twitterDescription": "Rembrandtは無料のGPL写真編集アプリですが、インストーラーは未署名です。開発中のエンジンや未完成の法務ページ、端末内で動くAIも確認しましょう。",
    "audience": "Rembrandtを入れる前に、署名、成熟度、法務ページ、必要な環境、端末に残るデータを確認したい写真ユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt 写真編集",
    "targetKeywords": [
      "rembrandt 写真編集",
      "rembrandt レビュー",
      "rembrandteditor",
      "lightroom 代替 無料 オープンソース",
      "raw現像 ローカルai",
      "rembrandt raw現像"
    ],
    "leadAnswerBlock": "**RembrandtはmacOS・Windows・Linux向けの無料RAW写真エディタですが、インストーラーはまだコード署名されていません。** READMEによると編集エンジンは変更途中のため、更新後は大事な書き出しを確認してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Rembrandtをインストールする前に何を確認すべきですか？",
        "answer": "未署名のため初回起動でOSの警告が出ること、バージョン間で編集結果の見え方が変わる可能性があることを想定してください。READMEによると元の写真は変更されません。",
        "bullets": [
          "GPL-3.0で無料、アカウント不要。",
          "開発者によるとAIマスクやノイズ除去、拡大は端末内で実行。",
          "編集内容はXMPサイドカーに保存。",
          "スマホ版とクラウド同期は使えません。"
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
        "label": "Rembrandtをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Rembrandtとは",
        "anchor": "what-is-rembrandt"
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
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "not-verified"
      },
      {
        "label": "競合と代替手段",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "Rembrandtは、RAW現像を行い、開発者によるとAI機能を自分のPCで動かす無料のオープンソース写真編集アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "写真フォルダーを開き、スライダーや文章で指示して調整します。元の写真はそのままで、編集内容は小さな別ファイルに保存されます。"
          }
        ],
        "items": [
          "バージョン0.3.37、2026年12月21日公開。",
          "ライセンスはGPL-3.0-or-later。PC版に有料プランはありません。",
          "macOS・Windows・Linux向けの配布版はいずれも未署名。",
          "サイトのプライバシーと利用規約は未記入の下書きで、アプリ向けの別のプライバシーファイルがリポジトリにあります。",
          "新しいプロジェクトのため、エンジンが版ごとに変わる可能性があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容は2026年12月25日に確認した公式サイトとリポジトリに基づきます。PromptQuorumはインストール・実行・計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Rembrandtをインストールする前に",
        "content": "**配布版はコード署名されていないため、macOSとWindowsは初回起動で警告を出します。**",
        "items": [
          "署名：[セキュリティの説明](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md)ではWindows向けの署名を準備中とされ、macOSではREADMEが「Open Anyway」を案内しています。",
          "成熟度：READMEは、更新後に編集結果が少し違って見える場合があるとしています。",
          "法務ページ：サイトのプライバシーと利用規約には角括弧の会社名などの空欄が残り、まだ存在しないクラウド向けの下書きだと書かれています。",
          "スマホ版：サイトは近日公開としていますが、2026年12月21日のコミットでモバイル版は削除されました。",
          "代替候補：有料の[ON1 Photo RAW](/ja/power-local-llm/on1-photo-raw-review)、[Luminar Neo](/ja/power-local-llm/luminar-neo-review)、[ACDSee Photo Studio](/ja/power-local-llm/acdsee-photo-studio-ultimate-review)。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはRembrandtをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "Rembrandtとは",
        "content": [
          "**Rembrandtは、Lightroom Classicと同じ系統の非破壊RAW現像ソフト兼写真ライブラリです。** レイヤーや描画機能はなく、READMEもPhotoshopやGIMPの代わりとはしていません。",
          "GitHubアカウントthesnarkitechtが公開しています。サイトにもリポジトリにも会社名や所在地は見つかりませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[rembrandteditor.dev](https://rembrandteditor.dev)かGitHubのリリースページからダウンロードできます。PC版は無料です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "[Apple Silicon／Intel向けDMG](https://github.com/thesnarkitecht/rembrandt/releases/latest)、macOS 12以降"
          },
          {
            "項目": "Windows",
            "内容": "[EXE／MSIインストーラー](https://github.com/thesnarkitecht/rembrandt/releases/latest)、Windows 10／11の64ビット、x64／Arm64"
          },
          {
            "項目": "Linux",
            "内容": "[AppImage／deb／rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest)、x86_64／Arm64"
          },
          {
            "項目": "公式サイト",
            "内容": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "項目": "プライバシー",
            "内容": "[アプリのプライバシーファイル](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)。[サイト側のページ](https://rembrandteditor.dev/privacy.html)は未記入の下書き"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "READMEにはmacOS・Linux向けの1行インストールスクリプトとセルフホスト版サーバーの説明もあります。配布ファイルにはSHA-256が添付されています。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**WebGL 2に対応したグラフィックが必要で、RAMやVRAMの最小値は公開されていません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "情報源の記載": "macOS 12以降、Windows 10／11（64ビット）、Linux"
          },
          {
            "項目": "グラフィック",
            "情報源の記載": "WebGL 2（OpenGL 3.3相当）"
          },
          {
            "項目": "RAMとVRAM",
            "情報源の記載": "最小値の記載なし"
          },
          {
            "項目": "追加ダウンロード",
            "情報源の記載": "スマート検索は有効化時に155 MBのモデルを一度取得"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "編集はオフラインで可能。更新確認はGitHubに接続"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEの記載で、当サイトでは試していません。**"
        ],
        "items": [
          "**RAW現像**：LibRawで1,000機種超に対応し、JPEG・PNG・WebP・TIFFで書き出し。",
          "**AIマスク**：人物、被写体、背景、物体、深度。",
          "**レタッチ**：物体の除去、ゴミ取り、ノイズ除去、ピント補正、2倍・4倍の超解像。",
          "**言葉で編集**：「shadows +25」などの入力や音声に対応し、日常的な表現には端末内の小さな言語モデルを使用。",
          "**ライブラリ**：評価、アルバム、検索、Lightroom Classicカタログの取り込み。",
          "**編集内容**は他のソフトでも読めるXMPに保存。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[アプリのプライバシーファイル](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)によると、Rembrandtはデータを収集せず、アカウントも解析もなく、写真は端末内で処理されます。** 同ファイルは通信として、GitHubへの更新確認と、ダウンロードするAIモデルを挙げています。",
          "Google フォト、Google ドライブ、Dropbox、OneDrive、Lightroomを接続すると、アプリはそのサービスと直接通信します。設定文書では開発者キーが必要とされ、キーのないサービスは「Coming soon」と表示されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "確認できなかったこと",
        "items": [
          "**速度と画質。** 独立したベンチマークは見つからず、当サイトでも測定していません。",
          "**オフライン動作。** アプリが表示する接続一覧は確認していません。",
          "**Web版。** サイトにはブラウザで開くボタンがありますが、料金ページではホスト版をクラウド同期（未提供）に結び付けています。",
          "**運営者。** 会社名、所在地、記入済みの利用規約は見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替手段",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ON1 Photo RAW](/ja/power-local-llm/on1-photo-raw-review)",
            "対応環境": "Mac, Windows",
            "価格・ライセンス": "買い切り／非公開ソース",
            "主な違い": "独自のAI機能を持つ市販のRAW現像・管理ソフト"
          },
          {
            "アプリ": "[Luminar Neo](/ja/power-local-llm/luminar-neo-review)",
            "対応環境": "Mac, Windows",
            "価格・ライセンス": "有料プラン／非公開ソース",
            "主な違い": "AI機能を軸にした写真編集ソフト"
          },
          {
            "アプリ": "[ACDSee Photo Studio Ultimate](/ja/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "対応環境": "Windows",
            "価格・ライセンス": "有料ライセンス・試用版あり／非公開ソース",
            "主な違い": "写真管理とRAW現像。生成系機能はクラウドを使用"
          }
        ],
        "note": "価格とライセンスは各社ページで確認してください。Rembrandtとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Lightroomのカタログは取り込めますか？",
            "a": "READMEによると、Lightroom Classicの編集、キーワード、コレクションを取り込み、移せないものは報告します。"
          },
          {
            "q": "AIは無効にできますか？",
            "a": "READMEによると完全にオフにでき、AIツールは消え、モデルのダウンロードや実行も行われません。"
          },
          {
            "q": "クラウド版はありますか？",
            "a": "ありません。開発者によるとRembrandt Cloudや同期サービスはまだ存在しません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "無料のオープンソース編集ソフトとしては機能が豊富で、編集内容も開かれた形式で残ります。一方で、新しいプロジェクト、未署名の配布版、変化するエンジン、未完成の法務ページという弱点があります。元データを保管し、これらを受け入れられる人に向いています。署名済みの版や運営者の明示が必要なら待つのが無難です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — 製品説明、ダウンロード、料金。2026年12月25日確認。",
          "[README](https://github.com/thesnarkitecht/rembrandt) — 機能、要件、制限。2026年12月25日確認。",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — PC版アプリがネットワークに送る内容。",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — 署名状況、チェックサム、アップデーター。",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — 配布ファイルと公開日（2026年12月21日）。",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — 直近の変更（モバイル版の削除を含む）。",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — 未記入の下書き。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ON1 Photo RAWレビュー](/ja/power-local-llm/on1-photo-raw-review) — AI機能を持つ有料RAW現像ソフト",
          "[Luminar Neoレビュー](/ja/power-local-llm/luminar-neo-review) — AI重視の写真編集ソフト",
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — 無料のデスクトップAI拡大ツール",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt 评测：内置本地 AI 的免费照片编辑器",
    "seoTitle": "Rembrandt 修图软件：安装包未签名，引擎仍在变化",
    "intro": "Rembrandt 是面向 macOS、Windows 和 Linux 的 GPL-3.0 免费照片编辑器与图库，作者称其 AI 工具在你自己的电脑上运行。最新版本 0.3.37 发布于 2026 年 12 月 21 日，代码最后改动也在同一天。本评测依据官网和代码仓库整理；PromptQuorum 未安装或测试 Rembrandt。",
    "metaDescription": "Rembrandt 是免费的 GPL 照片编辑器，安装包尚未代码签名。安装前还应了解编辑引擎仍在变化、官网法律页面未填写完整，以及哪些 AI 在本机运行。",
    "twitterDescription": "Rembrandt 是免费的 GPL 照片编辑器，安装包尚未代码签名。安装前还应了解编辑引擎仍在变化、官网法律页面未填写完整，以及哪些 AI 在本机运行。",
    "audience": "想在安装 Rembrandt 前了解签名、成熟度、法律页面、硬件要求和数据去向的摄影用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt 修图软件",
    "targetKeywords": [
      "rembrandt 修图软件",
      "rembrandt 评测",
      "rembrandteditor",
      "免费开源 lightroom 替代",
      "本地ai raw编辑器",
      "rembrandt raw 处理"
    ],
    "leadAnswerBlock": "**Rembrandt 是适用于 macOS、Windows 和 Linux 的免费 RAW 照片编辑器，但安装包尚未代码签名。** README 称编辑引擎仍在变化，升级后请检查重要的导出结果。",
    "quickAnswerTop": {
      "zh": {
        "question": "安装 Rembrandt 前应检查什么？",
        "answer": "由于构建未签名，首次启动会出现系统警告；不同版本间编辑效果也可能变化。据 README，原始照片不会被修改。",
        "bullets": [
          "GPL-3.0 免费，无需账户。",
          "作者称 AI 蒙版、降噪和放大在设备上运行。",
          "编辑内容保存在 XMP 附属文件中。",
          "手机版和云同步均不可用。"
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
        "label": "安装 Rembrandt 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Rembrandt 是什么？",
        "anchor": "what-is-rembrandt"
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
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "not-verified"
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
            "text": "Rembrandt 是一款免费开源照片编辑器，可处理 RAW 文件，作者称其 AI 工具在本机运行。"
          },
          {
            "type": "plain-terms",
            "text": "打开照片文件夹，用滑块或文字指令调整，原图保持不变，编辑记录写入小的附属文件。"
          }
        ],
        "items": [
          "版本 0.3.37，2026 年 12 月 21 日发布。",
          "许可证 GPL-3.0-or-later，电脑版没有付费档。",
          "提供 macOS、Windows、Linux 安装包，均未代码签名。",
          "官网的隐私和条款页面仍是未填写的草稿；仓库中另有针对应用的隐私文件。",
          "项目较新：引擎可能随版本变化。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自 2026 年 12 月 25 日查阅的官网与仓库。PromptQuorum 未安装、运行或测速。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Rembrandt 之前",
        "content": "**下载文件未代码签名，因此 macOS 和 Windows 首次启动时会发出警告。**",
        "items": [
          "签名：[安全说明](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md)称 Windows 签名正在筹备；在 macOS 上，README 让用户使用“Open Anyway”。",
          "成熟度：README 提示升级后同一编辑效果可能略有不同。",
          "法律页面：官网隐私与条款页面仍有占位内容（如方括号中的公司名称），并称其是针对尚不存在的云服务的草稿。",
          "手机版：官网仍写即将推出，但 2026 年 12 月 21 日的提交已删除移动应用。",
          "替代方案：付费的 [ON1 Photo RAW](/zh/power-local-llm/on1-photo-raw-review)、[Luminar Neo](/zh/power-local-llm/luminar-neo-review) 或 [ACDSee Photo Studio](/zh/power-local-llm/acdsee-photo-studio-ultimate-review)。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 Rembrandt。"
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "Rembrandt 是什么？",
        "content": [
          "**Rembrandt 是非破坏性 RAW 处理与照片图库软件，与 Lightroom Classic 属同一类型。** 它没有图层和绘画功能，README 也未将其称为 Photoshop 或 GIMP 的替代品。",
          "由 GitHub 账户 thesnarkitecht 发布。官网和仓库中均未找到公司名称或地址。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从 [rembrandteditor.dev](https://rembrandteditor.dev) 或 GitHub 发布页下载，电脑版免费。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "macOS",
            "详情": "[Apple Silicon 或 Intel 版 DMG](https://github.com/thesnarkitecht/rembrandt/releases/latest)；macOS 12 及以上"
          },
          {
            "项目": "Windows",
            "详情": "[EXE 或 MSI 安装包](https://github.com/thesnarkitecht/rembrandt/releases/latest)；Windows 10／11 64 位，x64 或 Arm64"
          },
          {
            "项目": "Linux",
            "详情": "[AppImage、deb 或 rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest)；x86_64 或 Arm64"
          },
          {
            "项目": "官网",
            "详情": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "项目": "隐私政策",
            "详情": "[应用隐私文件](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)；[官网页面](https://rembrandteditor.dev/privacy.html)为未填写草稿"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub 仓库](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "README 还介绍了适用于 macOS 和 Linux 的一行安装脚本以及自托管服务器。发布文件附带 SHA-256 校验值。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**需要支持 WebGL 2 的图形环境；未公布内存或显存下限。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源说明": "macOS 12 及以上、Windows 10／11（64 位）或 Linux"
          },
          {
            "项目": "图形",
            "来源说明": "WebGL 2（OpenGL 3.3 级别硬件）"
          },
          {
            "项目": "内存与显存",
            "来源说明": "未注明下限"
          },
          {
            "项目": "额外下载",
            "来源说明": "开启智能搜索时一次性下载 155 MB 模型"
          },
          {
            "项目": "网络",
            "来源说明": "离线即可编辑；应用会向 GitHub 检查更新"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下功能来自 README，本站均未测试。**"
        ],
        "items": [
          "**RAW 处理**：借助 LibRaw 支持 1,000 多款相机，可导出 JPEG、PNG、WebP、TIFF。",
          "**AI 蒙版**：人物、主体、背景、物体与景深。",
          "**修饰**：移除物体、修复斑点、降噪、重新对焦，以及 2 倍或 4 倍超分辨率。",
          "**文字编辑**：输入或说出“shadows +25”等指令；日常表达由本机小型语言模型理解。",
          "**图库**：评级、相册、搜索和 Lightroom Classic 目录导入。",
          "**编辑记录**以其他软件可读取的 XMP 保存。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[应用隐私文件](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)，Rembrandt 不收集数据，没有账户和分析统计，照片在设备上处理。** 该文件列出的联网行为包括向 GitHub 检查更新，以及你下载的 AI 模型。",
          "如果连接 Google 相册、Google 云端硬盘、Dropbox、OneDrive 或 Lightroom，应用会直接与该服务通信。配置文档称需要开发者密钥，没有密钥的服务显示为“Coming soon”。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是作者的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与画质。** 未找到独立基准测试，本站也未测试。",
          "**离线表现。** 未核对应用内显示的连接清单。",
          "**网页版。** 官网有“在浏览器中打开”按钮，但价格页将托管编辑器与尚未推出的云同步绑定。",
          "**法律主体。** 未找到公司、地址或填写完整的条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ON1 Photo RAW](/zh/power-local-llm/on1-photo-raw-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "一次性购买／闭源",
            "主要区别": "带自有 AI 工具的商业 RAW 编辑与管理软件"
          },
          {
            "应用": "[Luminar Neo](/zh/power-local-llm/luminar-neo-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费方案／闭源",
            "主要区别": "以 AI 工具为核心的照片编辑器"
          },
          {
            "应用": "[ACDSee Photo Studio Ultimate](/zh/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "平台": "Windows",
            "价格／许可证": "付费授权、可试用／闭源",
            "主要区别": "照片管理与 RAW 编辑；生成类工具使用云端"
          }
        ],
        "note": "价格与许可请以各厂商页面为准；本站未将其与 Rembrandt 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能导入 Lightroom 目录吗？",
            "a": "据 README，可导入 Lightroom Classic 的编辑、关键词和收藏夹，并报告无法迁移的内容。"
          },
          {
            "q": "可以关闭 AI 吗？",
            "a": "README 称可完全关闭，相关工具消失，也不会下载或运行模型。"
          },
          {
            "q": "有云端托管版吗？",
            "a": "没有。作者称目前还没有 Rembrandt Cloud 或同步服务。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "作为免费开源编辑器，Rembrandt 功能丰富，编辑记录保留为开放格式。不足之处是项目较新、安装包未签名、引擎仍在变化、法律页面未完成。适合能保管好原图并接受这些限制的用户；如果需要签名版本或明确的运营方，建议再等等。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — 产品介绍、下载与价格，2026年12月25日查阅。",
          "[README](https://github.com/thesnarkitecht/rembrandt) — 功能、要求与限制，2026年12月25日查阅。",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — 桌面应用的联网内容。",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — 签名状态、校验值与更新程序。",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — 发布文件与日期（2026年12月21日）。",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — 最近改动，包括删除移动应用。",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — 未填写的草稿，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ON1 Photo RAW 评测](/zh/power-local-llm/on1-photo-raw-review) — 带 AI 工具的付费 RAW 编辑器",
          "[Luminar Neo 评测](/zh/power-local-llm/luminar-neo-review) — 以 AI 为重点的照片编辑器",
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 免费桌面 AI 放大工具",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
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
    "theme": "Image & Video Generation",
    "title": "مراجعة Rembrandt: محرر صور مجاني بذكاء اصطناعي محلي",
    "seoTitle": "محرر Rembrandt: مثبّتات غير موقّعة ومحرك لا يزال يتغير",
    "intro": "Rembrandt محرر ومكتبة صور مجاني برخصة GPL-3.0 لأنظمة macOS وWindows وLinux، ويقول مطوره إن أدوات الذكاء الاصطناعي فيه تعمل على حاسوبك. أحدث إصدار 0.3.37 بتاريخ 21 ديسمبر 2026، وهو أيضًا تاريخ آخر تغيير في الكود. تنقل هذه المراجعة الموقع الرسمي والمستودع؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "Rembrandt محرر صور مجاني برخصة GPL، ومثبّتاته غير موقّعة رقميًا بعد. تحقّق أيضًا من تغيّر المحرك والصفحات القانونية غير المكتملة.",
    "twitterDescription": "Rembrandt محرر صور مجاني برخصة GPL، ومثبّتاته غير موقّعة رقميًا بعد. تحقّق أيضًا من تغيّر المحرك والصفحات القانونية غير المكتملة.",
    "audience": "المصورون الذين يريدون التحقق قبل التثبيت من التوقيع ونضج المشروع والصفحات القانونية والعتاد وما يبقى على الجهاز.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "محرر صور Rembrandt",
    "targetKeywords": [
      "محرر صور Rembrandt",
      "مراجعة rembrandt editor",
      "rembrandteditor",
      "بديل lightroom مجاني مفتوح المصدر",
      "محرر raw بذكاء اصطناعي محلي",
      "تحميض raw"
    ],
    "leadAnswerBlock": "**Rembrandt محرر صور RAW مجاني لأنظمة macOS وWindows وLinux، ومثبّتاته غير موقّعة رقميًا بعد.** ويذكر ملف README أن محرك التحرير لا يزال يتغير، فتحقّق من صادراتك المهمة بعد أي تحديث.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجب فحصه قبل تثبيت Rembrandt؟",
        "answer": "توقّع تحذيرًا من نظام التشغيل عند أول تشغيل لأن النسخ غير موقّعة، وتوقّع تغيّر مظهر التعديلات بين الإصدارات. ولا تُعدَّل الصور الأصلية بحسب README.",
        "bullets": [
          "مجاني برخصة GPL-3.0 دون حساب.",
          "أقنعة الذكاء الاصطناعي وإزالة الضجيج والتكبير على الجهاز بحسب المطور.",
          "تُحفظ التعديلات في ملفات XMP جانبية.",
          "لا تتوفر تطبيقات هاتف ولا مزامنة سحابية."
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
        "label": "قبل تثبيت Rembrandt",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Rembrandt؟",
        "anchor": "what-is-rembrandt"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "not-verified"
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
            "text": "Rembrandt محرر صور مجاني مفتوح المصدر يحمّض ملفات RAW ويشغّل أدوات الذكاء الاصطناعي على حاسوبك بحسب مطوره."
          },
          {
            "type": "plain-terms",
            "text": "تفتح مجلد صور وتعدّلها بالمنزلقات أو بطلبات مكتوبة، وتبقى الأصول كما هي بينما تُكتب التعديلات في ملفات صغيرة جانبية."
          }
        ],
        "items": [
          "الإصدار 0.3.37، صدر في 21 ديسمبر 2026.",
          "الترخيص GPL-3.0-or-later دون خطة مدفوعة على الحاسوب.",
          "مثبّتات لـ macOS وWindows وLinux، وكلها غير موقّعة.",
          "صفحتا الخصوصية والشروط في الموقع مسودتان غير مكتملتين، وفي المستودع ملف خصوصية منفصل للتطبيقات.",
          "مشروع حديث: قد يتغير المحرك بين الإصدارات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "كل ما هنا مأخوذ من الموقع والمستودع في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقس أداءه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Rembrandt",
        "content": "**الملفات غير موقّعة رقميًا، لذا يحذّر macOS وWindows عند أول تشغيل.**",
        "items": [
          "التوقيع: تذكر [ملاحظات الأمان](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) أن التوقيع لـ Windows قيد الإعداد، وعلى macOS يشير README إلى خيار «Open Anyway».",
          "النضج: ينبّه README إلى أن التعديلات قد تبدو مختلفة قليلًا بعد التحديث.",
          "الصفحات القانونية: لا تزال صفحتا الخصوصية والشروط تحويان خانات فارغة مثل اسم شركة بين قوسين، وتصفان نفسيهما بأنهما مسودة لخدمة سحابية غير موجودة بعد.",
          "الهاتف: لا يزال الموقع يعلن تطبيقات قريبًا، لكن commit بتاريخ 21 ديسمبر 2026 أزال تطبيق الهاتف.",
          "البدائل: [ON1 Photo RAW](/ar/power-local-llm/on1-photo-raw-review) أو [Luminar Neo](/ar/power-local-llm/luminar-neo-review) أو [ACDSee Photo Studio](/ar/power-local-llm/acdsee-photo-studio-ultimate-review)، وكلها مدفوعة."
        ],
        "note": "اطّلعنا في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت Rembrandt أو اختباره."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "ما هو Rembrandt؟",
        "content": [
          "**Rembrandt أداة تحميض RAW غير إتلافية مع مكتبة صور، من عائلة Lightroom Classic نفسها.** لا طبقات فيه ولا رسم، ولذلك لا يقدّمه README بديلًا عن Photoshop أو GIMP.",
          "ينشره حساب GitHub المسمى thesnarkitecht. لم نجد اسم شركة أو عنوانًا في الموقع أو المستودع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**حمّل Rembrandt من [rembrandteditor.dev](https://rembrandteditor.dev) أو من صفحة الإصدارات على GitHub، وهو مجاني على الحاسوب.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "التفاصيل": "[ملف DMG لـ Apple Silicon أو Intel](https://github.com/thesnarkitecht/rembrandt/releases/latest)؛ macOS 12 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "[مثبّت EXE أو MSI](https://github.com/thesnarkitecht/rembrandt/releases/latest)؛ Windows 10 أو 11 بإصدار 64 بت، x64 أو Arm64"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "[AppImage أو deb أو rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest)؛ x86_64 أو Arm64"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[ملف خصوصية التطبيقات](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)؛ [صفحة الموقع](https://rembrandteditor.dev/privacy.html) مسودة غير مكتملة"
          },
          {
            "الخيار": "الكود المصدري",
            "التفاصيل": "[مستودع GitHub](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "يوثّق README أيضًا سكربت تثبيت بسطر واحد لـ macOS وLinux وخادمًا ذاتي الاستضافة. وتُرفق بالملفات قيم SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**يحتاج التطبيق إلى رسوميات تدعم WebGL 2، ولا يوجد حد أدنى منشور للذاكرة أو ذاكرة الرسوميات.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "macOS 12 أو أحدث، أو Windows 10 أو 11 (64 بت)، أو Linux"
          },
          {
            "البند": "الرسوميات",
            "ما تقوله المصادر": "WebGL 2 (عتاد من فئة OpenGL 3.3)"
          },
          {
            "البند": "RAM وVRAM",
            "ما تقوله المصادر": "لا حد أدنى مذكور"
          },
          {
            "البند": "تنزيلات",
            "ما تقوله المصادر": "البحث الذكي ينزّل مرة واحدة نموذجًا بحجم 155 MB عند تفعيله"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "يعمل التحرير دون اتصال، ويتحقق التطبيق من التحديثات عبر GitHub"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "content": [
          "**هذه الميزات موصوفة في README ولم نختبر أيًّا منها.**"
        ],
        "items": [
          "**تحميض RAW** لأكثر من 1,000 طراز كاميرا عبر LibRaw، مع التصدير إلى JPEG وPNG وWebP وTIFF.",
          "**أقنعة بالذكاء الاصطناعي** للأشخاص والموضوع والخلفية والأجسام والعمق.",
          "**تنقيح:** إزالة الأجسام وإصلاح البقع وإزالة الضجيج وإعادة التركيز والتكبير الفائق 2x أو 4x.",
          "**التحرير بالكلمات:** طلبات مكتوبة أو منطوقة مثل «shadows +25»، مع نموذج لغوي صغير على الجهاز للعبارات اليومية.",
          "**المكتبة:** تقييمات وألبومات وبحث واستيراد كتالوجات Lightroom Classic.",
          "**التعديلات** تُحفظ بصيغة XMP يمكن لبرامج أخرى قراءتها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [ملف خصوصية التطبيقات](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) لا يجمع Rembrandt بيانات، ولا حساب فيه ولا تحليلات، وتُعالَج الصور على الجهاز.** ويذكر الملف نفسه حركة الشبكة: التحقق من التحديثات عبر GitHub ونماذج الذكاء الاصطناعي التي تنزّلها.",
          "إذا ربطت Google Photos أو Google Drive أو Dropbox أو OneDrive أو Lightroom، يتصل التطبيق بالخدمة مباشرة. ويقول مستند الإعداد إن ذلك يحتاج مفاتيح مطوّر، وتظهر الخدمة بلا مفتاح بعبارة «Coming soon»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المطور. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الكود."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة وجودة الصورة.** لم نجد اختبارًا مستقلًا ولم نُجرِ أي قياس.",
          "**العمل دون اتصال.** لم نتحقق من قائمة الاتصالات التي يعرضها التطبيق.",
          "**محرر الويب.** يعرض الموقع زر الفتح في المتصفح، بينما تربط صفحة الأسعار المحرر المستضاف بالمزامنة السحابية غير المتاحة.",
          "**الجهة القانونية.** لم نجد شركة أو عنوانًا أو شروطًا مكتملة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[ON1 Photo RAW](/ar/power-local-llm/on1-photo-raw-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "شراء لمرة واحدة / مغلق المصدر",
            "الفرق الأساسي": "محرر ومنظّم RAW تجاري بأدوات ذكاء اصطناعي خاصة به"
          },
          {
            "التطبيق": "[Luminar Neo](/ar/power-local-llm/luminar-neo-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "خطط مدفوعة / مغلق المصدر",
            "الفرق الأساسي": "محرر صور قائم على أدوات الذكاء الاصطناعي"
          },
          {
            "التطبيق": "[ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "ترخيص مدفوع مع تجربة / مغلق المصدر",
            "الفرق الأساسي": "مدير صور ومحرر RAW، وأدواته التوليدية سحابية"
          }
        ],
        "note": "تحقّق من الأسعار والتراخيص في صفحات الشركات؛ لم يُقارن أي منها بـ Rembrandt باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستورد Rembrandt كتالوج Lightroom؟",
            "a": "نعم بحسب README: يستورد كتالوجات Lightroom Classic مع التعديلات والكلمات المفتاحية والمجموعات ويبلّغ عمّا تعذّر نقله."
          },
          {
            "q": "هل يمكن إيقاف الذكاء الاصطناعي؟",
            "a": "بحسب README يمكن إيقافه تمامًا، فتختفي أدواته ولا يُنزَّل أي نموذج أو يُشغَّل."
          },
          {
            "q": "هل توجد نسخة سحابية؟",
            "a": "لا. يقول المطور إن Rembrandt Cloud وخدمة المزامنة غير موجودين بعد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Rembrandt الكثير بوصفه محررًا مجانيًا مفتوح المصدر، وتبقى تعديلاتك بصيغة مفتوحة. في المقابل هو مشروع حديث بمثبّتات غير موقّعة ومحرك يتغير وصفحات قانونية غير مكتملة. يناسب من يحتفظ بأصوله ويقبل هذه القيود، أما من يحتاج نسخة موقّعة أو مزوّدًا معروفًا فالأفضل أن ينتظر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — وصف المنتج وصفحتا التنزيل والأسعار، اطّلعنا في 25 ديسمبر 2026.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — الميزات والمتطلبات والقيود، اطّلعنا في 25 ديسمبر 2026.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — ما ترسله تطبيقات الحاسوب عبر الشبكة.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — حالة التوقيع وقيم التحقق والمحدّث.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — ملفات الإصدار وتاريخه (21 ديسمبر 2026).",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — آخر التغييرات، ومنها إزالة تطبيق الهاتف.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — مسودة غير مكتملة، اطّلعنا في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ON1 Photo RAW](/ar/power-local-llm/on1-photo-raw-review) — محرر RAW مدفوع بأدوات ذكاء اصطناعي",
          "[مراجعة Luminar Neo](/ar/power-local-llm/luminar-neo-review) — محرر صور يركز على الذكاء الاصطناعي",
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — تكبير صور مجاني بالذكاء الاصطناعي على الحاسوب",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "theme": "Image & Video Generation",
    "title": "Rembrandt 리뷰: 로컬 AI를 갖춘 무료 사진 편집기",
    "seoTitle": "Rembrandt 사진 편집기: 서명 없는 설치 파일과 새 엔진",
    "intro": "Rembrandt는 macOS, Windows, Linux용 GPL-3.0 무료 사진 편집기 겸 라이브러리이며, 개발자에 따르면 AI 도구는 사용자 컴퓨터에서 실행됩니다. 최신 버전은 2026년 12월 21일의 0.3.37이며 마지막 코드 변경일도 같은 날입니다. 이 리뷰는 공식 웹사이트와 저장소를 정리한 것으로, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Rembrandt는 무료 GPL 사진 편집기이지만 설치 파일에 아직 코드 서명이 없습니다. 바뀌는 편집 엔진과 미완성 법적 고지, 기기에서 실행되는 AI도 확인하세요.",
    "twitterDescription": "Rembrandt는 무료 GPL 사진 편집기이지만 설치 파일에 아직 코드 서명이 없습니다. 바뀌는 편집 엔진과 미완성 법적 고지, 기기에서 실행되는 AI도 확인하세요.",
    "audience": "설치 전에 서명, 성숙도, 법적 고지, 하드웨어, 기기에 남는 데이터를 확인하려는 사진 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rembrandt 사진 편집기",
    "targetKeywords": [
      "rembrandt 사진 편집기",
      "rembrandt 리뷰",
      "rembrandteditor",
      "무료 오픈소스 라이트룸 대안",
      "로컬 ai raw 편집기",
      "rembrandt raw 현상"
    ],
    "leadAnswerBlock": "**Rembrandt는 macOS, Windows, Linux용 무료 RAW 사진 편집기이지만 설치 파일에는 아직 코드 서명이 없습니다.** README는 편집 엔진이 계속 바뀌고 있다고 하므로 업데이트 후 중요한 내보내기 결과를 확인하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "Rembrandt를 설치하기 전에 무엇을 확인해야 합니까?",
        "answer": "서명이 없어 첫 실행 때 운영체제 경고가 나타나며, 버전에 따라 편집 결과가 달라 보일 수 있습니다. README에 따르면 원본 사진은 수정되지 않습니다.",
        "bullets": [
          "GPL-3.0 무료, 계정 불필요.",
          "개발자에 따르면 AI 마스크, 노이즈 제거, 확대가 기기에서 실행됩니다.",
          "편집 내용은 XMP 보조 파일에 저장됩니다.",
          "휴대전화 앱과 클라우드 동기화는 없습니다."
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
        "label": "Rembrandt 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Rembrandt란?",
        "anchor": "what-is-rembrandt"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 점",
        "anchor": "not-verified"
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
            "text": "Rembrandt는 RAW 파일을 현상하고 개발자에 따르면 AI 도구를 사용자 컴퓨터에서 실행하는 무료 오픈소스 사진 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진 폴더를 열고 슬라이더나 문장 요청으로 보정하면, 원본은 그대로 두고 편집 내용만 작은 보조 파일에 기록됩니다."
          }
        ],
        "items": [
          "버전 0.3.37, 2026년 12월 21일 출시.",
          "라이선스 GPL-3.0-or-later, 데스크톱 유료 요금제는 없습니다.",
          "macOS, Windows, Linux 설치 파일은 모두 코드 서명이 없습니다.",
          "웹사이트의 개인정보 및 약관 페이지는 빈칸이 남은 초안이며, 저장소에는 앱용 개인정보 파일이 따로 있습니다.",
          "신생 프로젝트라 버전마다 엔진이 바뀔 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "모든 내용은 2026년 12월 25일에 확인한 웹사이트와 저장소를 따릅니다. PromptQuorum은 앱을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Rembrandt 설치 전에",
        "content": "**설치 파일에 코드 서명이 없어 macOS와 Windows가 첫 실행 때 경고합니다.**",
        "items": [
          "서명: [보안 안내](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md)는 Windows 서명을 준비 중이라고 하며, macOS에서는 README가 “Open Anyway”를 안내합니다.",
          "성숙도: README는 업데이트 후 편집 결과가 조금 다르게 보일 수 있다고 알립니다.",
          "법적 고지: 웹사이트의 개인정보 및 약관 페이지에는 대괄호 회사명 같은 빈칸이 남아 있고, 아직 없는 클라우드 서비스를 위한 초안이라고 밝힙니다.",
          "휴대전화: 웹사이트는 곧 출시라고 하지만 2026년 12월 21일 커밋에서 모바일 앱이 삭제되었습니다.",
          "대안: 유료인 [ON1 Photo RAW](/ko/power-local-llm/on1-photo-raw-review), [Luminar Neo](/ko/power-local-llm/luminar-neo-review), [ACDSee Photo Studio](/ko/power-local-llm/acdsee-photo-studio-ultimate-review)."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Rembrandt를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-rembrandt",
        "title": "Rembrandt란?",
        "content": [
          "**Rembrandt는 Lightroom Classic과 같은 계열의 비파괴 RAW 현상 프로그램 겸 사진 라이브러리입니다.** 레이어나 그리기 기능이 없어 README는 Photoshop이나 GIMP의 대체품으로 소개하지 않습니다.",
          "GitHub 계정 thesnarkitecht가 공개합니다. 웹사이트와 저장소에서 회사명이나 주소는 찾지 못했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[rembrandteditor.dev](https://rembrandteditor.dev) 또는 GitHub 릴리스 페이지에서 내려받으며, 컴퓨터용은 무료입니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "[Apple Silicon 또는 Intel용 DMG](https://github.com/thesnarkitecht/rembrandt/releases/latest); macOS 12 이상"
          },
          {
            "항목": "Windows",
            "내용": "[EXE 또는 MSI 설치 파일](https://github.com/thesnarkitecht/rembrandt/releases/latest); Windows 10 또는 11 64비트, x64 또는 Arm64"
          },
          {
            "항목": "Linux",
            "내용": "[AppImage, deb 또는 rpm](https://github.com/thesnarkitecht/rembrandt/releases/latest); x86_64 또는 Arm64"
          },
          {
            "항목": "웹사이트",
            "내용": "[rembrandteditor.dev](https://rembrandteditor.dev)"
          },
          {
            "항목": "개인정보",
            "내용": "[앱 개인정보 파일](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md); [웹사이트 페이지](https://rembrandteditor.dev/privacy.html)는 빈칸이 남은 초안"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/thesnarkitecht/rembrandt)"
          }
        ],
        "note": "README에는 macOS와 Linux용 한 줄 설치 스크립트와 자체 호스팅 서버도 설명되어 있습니다. 배포 파일에는 SHA-256 값이 제공됩니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**WebGL 2를 지원하는 그래픽이 필요하며, RAM이나 VRAM 최소값은 공개되지 않았습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "출처의 설명": "macOS 12 이상, Windows 10 또는 11(64비트), Linux"
          },
          {
            "항목": "그래픽",
            "출처의 설명": "WebGL 2(OpenGL 3.3급 하드웨어)"
          },
          {
            "항목": "RAM과 VRAM",
            "출처의 설명": "최소값 표기 없음"
          },
          {
            "항목": "추가 내려받기",
            "출처의 설명": "스마트 검색을 켜면 155 MB 모델을 한 번 받습니다"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "편집은 오프라인 가능, 업데이트 확인은 GitHub에 접속"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**README에 설명된 기능이며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**RAW 현상**: LibRaw로 1,000종이 넘는 카메라를 지원하고 JPEG, PNG, WebP, TIFF로 내보냅니다.",
          "**AI 마스크**: 인물, 피사체, 배경, 객체, 깊이.",
          "**보정**: 객체 제거, 잡티 복원, 노이즈 제거, 초점 복원, 2배·4배 초해상도.",
          "**말로 편집**: “shadows +25” 같은 입력이나 음성 요청을 받으며 일상 표현은 기기 내 소형 언어 모델이 처리합니다.",
          "**라이브러리**: 별점, 앨범, 검색, Lightroom Classic 카탈로그 가져오기.",
          "**편집 내용**은 다른 편집기도 읽는 XMP로 저장됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[앱 개인정보 파일](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md)에 따르면 Rembrandt는 데이터를 수집하지 않고 계정이나 분석 도구가 없으며 사진은 기기에서 처리됩니다.** 같은 파일이 밝힌 통신은 GitHub 업데이트 확인과 사용자가 내려받는 AI 모델입니다.",
          "Google 포토, Google 드라이브, Dropbox, OneDrive, Lightroom을 연결하면 앱이 해당 서비스와 직접 통신합니다. 설정 문서에 따르면 개발자 키가 필요하며, 키가 없는 서비스는 “Coming soon”으로 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 통신 내용을 점검하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "확인하지 못한 점",
        "items": [
          "**속도와 화질.** 독립 벤치마크를 찾지 못했고 직접 측정하지도 않았습니다.",
          "**오프라인 동작.** 앱이 보여 주는 연결 목록을 확인하지 않았습니다.",
          "**웹 편집기.** 웹사이트에는 브라우저에서 열기 버튼이 있지만 요금 페이지는 호스팅 편집기를 아직 없는 클라우드 동기화에 묶어 둡니다.",
          "**법적 운영자.** 회사, 주소, 작성 완료된 약관을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[ON1 Photo RAW](/ko/power-local-llm/on1-photo-raw-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "일회 구매 / 비공개 소스",
            "주요 차이": "자체 AI 도구를 갖춘 상용 RAW 편집·관리 프로그램"
          },
          {
            "앱": "[Luminar Neo](/ko/power-local-llm/luminar-neo-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 요금제 / 비공개 소스",
            "주요 차이": "AI 도구 중심의 사진 편집기"
          },
          {
            "앱": "[ACDSee Photo Studio Ultimate](/ko/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "유료 라이선스, 체험판 / 비공개 소스",
            "주요 차이": "사진 관리와 RAW 편집; 생성형 도구는 클라우드 사용"
          }
        ],
        "note": "가격과 라이선스는 각 제조사 페이지에서 확인하십시오. Rembrandt와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lightroom 카탈로그를 가져올 수 있습니까?",
            "a": "README에 따르면 Lightroom Classic의 편집, 키워드, 컬렉션을 가져오며 옮기지 못한 항목을 알려 줍니다."
          },
          {
            "q": "AI를 끌 수 있습니까?",
            "a": "README에 따르면 완전히 끌 수 있으며, 그러면 도구가 사라지고 모델을 받거나 실행하지 않습니다."
          },
          {
            "q": "클라우드 버전이 있습니까?",
            "a": "없습니다. 개발자에 따르면 Rembrandt Cloud나 동기화 서비스는 아직 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "무료 오픈소스 편집기치고 기능이 많고 편집 내용이 개방형 형식으로 남습니다. 반면 신생 프로젝트이고 설치 파일에 서명이 없으며 엔진이 바뀌는 중이고 법적 고지가 미완성입니다. 원본을 따로 보관하고 이런 한계를 받아들일 수 있는 사용자에게 맞으며, 서명된 빌드나 명확한 제공자가 필요하면 기다리는 편이 좋습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Rembrandt website](https://rembrandteditor.dev) — 제품 설명, 내려받기와 요금, 2026년 12월 25일 확인.",
          "[README](https://github.com/thesnarkitecht/rembrandt) — 기능, 요구 사항, 제한, 2026년 12월 25일 확인.",
          "[PRIVACY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/PRIVACY.md) — 데스크톱 앱이 네트워크로 보내는 내용.",
          "[SECURITY.md](https://github.com/thesnarkitecht/rembrandt/blob/main/SECURITY.md) — 서명 상태, 체크섬, 업데이터.",
          "[Release v0.3.37](https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37) — 배포 파일과 날짜(2026년 12월 21일).",
          "[Commit history](https://github.com/thesnarkitecht/rembrandt/commits/main) — 모바일 앱 삭제를 포함한 최근 변경.",
          "[Website privacy page](https://rembrandteditor.dev/privacy.html) — 빈칸이 남은 초안, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ON1 Photo RAW 리뷰](/ko/power-local-llm/on1-photo-raw-review) — AI 도구를 갖춘 유료 RAW 편집기",
          "[Luminar Neo 리뷰](/ko/power-local-llm/luminar-neo-review) — AI 중심 사진 편집기",
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 무료 데스크톱 AI 업스케일링",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
