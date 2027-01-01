// RapidRAW Review
// Slug: rapidraw-review
// Companion to: darktable-review, on1-photo-raw-review, luminar-neo-review, upscayl-review
// Sources (all read 2026-12-25, no hands-on testing): getrapidraw.com (home, download, cloud, docs: installation, settings, masks,
// inpaint; privacy-policy effective 2026-09-20; terms effective 2026-10-06), the CyberTimon/RapidRAW README, the v1.7.4 release
// notes and asset list, and GitHub issue 521. The only price is the vendor-billed RapidRAW Cloud plan in US dollars.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://getrapidraw.com",
    "nugget": {
      "angle": "Local AI masks",
      "fact": "The README lists AI masking, denoise, RapidRes 2x super resolution and object removal as built-in local features of the free editor.",
      "sourceUrl": "https://github.com/CyberTimon/RapidRAW",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "RapidRAW Review: Free RAW Editor With Local AI Masks",
    "seoTitle": "RapidRAW Review: Free RAW Editor With Local AI Masks",
    "intro": "[RapidRAW](https://getrapidraw.com) is a free, AGPL-3.0 RAW photo editor by Timon Käch for Windows, macOS, Linux and Android. The current release is 1.7.5 (27 December 2026). This review draws on the official site, documentation, privacy policy and repository.",
    "metaDescription": "RapidRAW review: a free, open-source RAW editor with AI masks, denoise and object removal on your own computer. Setup, hardware and warnings.",
    "twitterDescription": "RapidRAW review: free RAW editing with AI masks and denoise that run on your own computer.",
    "audience": "Photographers who want to know whether to install RapidRAW and which of its AI features stay on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidRAW review",
    "targetKeywords": [
      "rapidraw review",
      "is rapidraw safe",
      "rapidraw ai masks",
      "rapidraw cloud price",
      "rapidraw lightroom alternative",
      "rapidraw system requirements"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW is a free RAW editor whose AI masks, denoise and object removal run on your own computer.** Your original files stay unchanged, and catalogs from Lightroom Classic, Capture One, darktable and digiKam can be imported. Per the [installation guide](https://getrapidraw.com/docs/getting-started/installation), the Windows and macOS builds are not yet signed or notarized, so expect a warning on first start.",
    "quickAnswerTop": {
      "en": {
        "question": "Does RapidRAW’s AI run on your own computer?",
        "answer": "Yes. The README lists AI masking, denoise, 2x super resolution and object removal as built in and local. Only the optional Cloud subscription processes generative edits on remote servers.",
        "bullets": [
          "Download only from getrapidraw.com or the GitHub releases page.",
          "On Windows, SmartScreen needs \"More info\" and \"Run anyway\".",
          "On macOS, use \"Open Anyway\" under Privacy and Security."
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
        "label": "Before You Install RapidRAW",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is RapidRAW?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local AI Models",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "who-should-not-use"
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
            "text": "RapidRAW is an open-source, GPU-accelerated RAW editor and photo library that keeps your original files unchanged."
          },
          {
            "type": "plain-terms",
            "text": "You add your photo folders, edit RAW files with sliders and AI-built masks, and export, all on your own machine unless you turn on the paid cloud tool."
          }
        ],
        "items": [
          "Version 1.7.5 was released on 27 December 2026.",
          "AI masks, tagging, denoise and basic object removal run locally; models download from Hugging Face on first use, per the [privacy policy](https://getrapidraw.com/privacy-policy).",
          "An optional Cloud subscription at $14 a month runs generative removal on remote servers.",
          "Recommended memory is 16 GB or more; a dedicated GPU is recommended.",
          "License AGPL-3.0; the developer is based in Switzerland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the RapidRAW website, documentation, privacy policy and repository."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install RapidRAW",
        "content": "**Check the signing status, the network use and your RAM before you install.**",
        "items": [
          "The desktop builds are not yet signed (Windows) or notarized (macOS), and the [installation guide](https://getrapidraw.com/docs/getting-started/installation) walks through the Windows and macOS warnings.",
          "Network use: the app asks GitHub for new versions at start (can be turned off) and downloads AI models on first use.",
          "Be careful: an [open user report](https://github.com/CyberTimon/RapidRAW/issues/521) from December 2025 describes very slow editing and crashes on computers with 8 GB of RAM.",
          "Camera tethering needs a separate build and works on macOS and Linux, not Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "What Is RapidRAW?",
        "content": [
          "**RapidRAW is a photo editor and library built in Rust, with processing on the GPU.** Edits are saved in small sidecar files next to each photo. It reads catalogs from Lightroom Classic, Capture One, darktable and digiKam without writing into them.",
          "Version 1.7.4 added a full photo library with smart albums, keywords, search and duplicate finding. Recent releases also added video editing."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**RapidRAW is free to download from the official site.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Installer for x64 or ARM64](https://getrapidraw.com/download), Windows 10 or 11"
          },
          {
            "Option": "Mac",
            "How to get it": "[Disk image for Apple Silicon or Intel](https://getrapidraw.com/download), macOS 14 or later on Apple Silicon, 13 or later on Intel"
          },
          {
            "Option": "Linux",
            "How to get it": "[AppImage, deb or rpm](https://getrapidraw.com/download); Flathub and AUR packages are also listed"
          },
          {
            "Option": "Android",
            "How to get it": "[APK](https://getrapidraw.com/download), Android 7.0 or newer on 64-bit ARM; no Play Store listing"
          },
          {
            "Option": "Website",
            "How to get it": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "The editor, its local AI and self-hosting are free. The only paid part found is the optional Cloud subscription, billed in US dollars at $14 per month."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up RapidRAW",
        "content": [
          "**These steps follow the [installation guide](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "Download the installer for your system from getrapidraw.com.",
          "On Windows choose More info, then Run anyway; on macOS choose Open Anyway under Privacy and Security.",
          "On Linux install the Flatpak from Flathub, or use the deb, rpm or AppImage.",
          "Add a photo folder and open a RAW file.",
          "Run an AI mask once so the model downloads."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Memory:** 16 GB or more recommended.",
          "**GPU:** dedicated GPU recommended; integrated graphics work, cards from before about 2015 may struggle.",
          "**Windows:** 10 or 11, x64 or ARM64.",
          "**macOS:** 14 or newer on Apple Silicon, 13 or newer on Intel.",
          "**Linux:** Ubuntu 22.04 or similar with working Vulkan drivers."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local AI Models",
        "items": [
          "**Masking:** SAM, BiRefNet and Depth Anything V2, per the README.",
          "**Restoration:** AI denoise and RapidRes 2x super resolution.",
          "**Object removal:** the local Object mode downloads a 2.7 GB model.",
          "**Your own server:** generative edits can go to a local ComfyUI through RapidRAW-AI-Connector, which needs your own GPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These items come from the README and documentation.**"
        ],
        "items": [
          "**AI masks.** Select subjects, skies, faces or typed objects; the [masks guide](https://getrapidraw.com/docs/other-panels/masks) says they are calculated on your computer.",
          "**AI denoise and 2x upscaling.** Runs locally on RAW files.",
          "**Object removal.** Version [1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) offers Fast, Object (local, 2.7 GB model) and Generative (Cloud or your own AI Connector) modes.",
          "**Library.** Albums, smart albums, keywords, automatic tags from a local model and catalog import.",
          "**Automation.** A command-line export tool, plus a connection to your own ComfyUI server for generative edits."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Portraits:** select faces or skin with an AI mask and adjust only that area.",
          "**Night shots:** apply AI denoise to the RAW file.",
          "**Switching from Lightroom:** import the catalog; RapidRAW reads it and does not write to it.",
          "**Batches:** export with the command-line tool."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Crash when opening an image.** The README says to pick a specific processing backend instead of Auto, or set RAW decoding to CPU.",
          "**Blank window on Linux Wayland.** Enable Linux Compatibility Mode.",
          "**Old edits looking different after an update.** In 1.7.5, Match Camera is on by default for unedited RAW files.",
          "**Tethering on Windows.** It works on macOS and Linux only."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the privacy policy (effective 20 September 2026), the desktop app sends the developer no photos, edits or usage statistics.** It contacts GitHub for update checks and community presets, and Hugging Face for model downloads.",
          "If you use RapidRAW Cloud, a crop around the masked area and the mask are uploaded and processed by outside AI providers; the policy says the full RAW file is not sent. An AI-free switch in the settings turns the AI tools off."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Photographers who want a free, fast RAW editor** with AI masks that stay on their computer.",
          "**Lightroom users trying a move**, since the catalog import leaves the old catalog untouched.",
          "**Those who accept a young, fast-changing app** and can handle an unsigned installer."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "**Unsigned builds.** Some work computers block unsigned installers entirely.",
          "**Memory and GPU.** The documentation recommends 16 GB or more; very old GPUs may struggle.",
          "**Platform gaps.** Android lacks video editing and Cloud sign-in, and tethering is not available on Windows."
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
            "App": "[darktable](/power-local-llm/darktable-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Mature open-source RAW workflow with its own agent server"
          },
          {
            "App": "[ON1 Photo RAW](/power-local-llm/on1-photo-raw-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Commercial editor with vendor support"
          },
          {
            "App": "[Luminar Neo](/power-local-llm/luminar-neo-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Commercial AI-focused editor"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Upscaling only"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is RapidRAW free?",
            "a": "Yes for the editor and its built-in AI. Only the optional Cloud service costs money."
          },
          {
            "q": "Does the AI need the internet?",
            "a": "Once a model has been downloaded, the privacy policy says the features run offline."
          },
          {
            "q": "Can I use it for client work?",
            "a": "The code is under AGPL-3.0; that license governs copying and changing the software, so read it if you plan to modify or redistribute it. Check your own rules on unsigned software first."
          },
          {
            "q": "Which cameras are supported?",
            "a": "RAW decoding relies on the dnglab library, and the [official site](https://getrapidraw.com) has a camera list; check your model there."
          },
          {
            "q": "Can I automate RapidRAW, for example with MCP?",
            "a": "The [README](https://github.com/CyberTimon/RapidRAW) describes a headless command-line batch export and lists no MCP server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RapidRAW offers a lot for free: a RAW editor, a library and local AI masks from an actively releasing developer. The main caution is practical, not about the feature list: unsigned or un-notarized desktop builds, frequent changes and higher memory needs. Try it on copies next to your current editor before moving a whole archive."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — official site",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — installation, settings and masks pages",
          "[README](https://github.com/CyberTimon/RapidRAW) — features and AI setup",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — release notes and files",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — effective 20 September 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — effective 6 October 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — user report on 8 GB computers",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[darktable Review](/power-local-llm/darktable-review) — open-source RAW workflow",
          "[Luminar Neo Review](/power-local-llm/luminar-neo-review) — commercial AI photo editor",
          "[Upscayl Review](/power-local-llm/upscayl-review) — image upscaling",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "RapidRAW Review: Free RAW Editor With Local AI Masks",
      "description": "RapidRAW review: a free, open-source RAW editor with AI masks, denoise and object removal on your own computer. Setup, hardware and warnings.",
      "url": "https://www.promptquorum.com/power-local-llm/rapidraw-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Photographers evaluating a RAW editor with local AI tools"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "RapidRAW"
        },
        {
          "@type": "Thing",
          "name": "RAW photo editing"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        },
        {
          "@type": "Thing",
          "name": "Image editing software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rapidraw-review"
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
          "name": "RapidRAW Review",
          "item": "https://www.promptquorum.com/power-local-llm/rapidraw-review"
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
    "title": "RapidRAW Review: Kostenloser RAW-Editor mit lokaler KI",
    "seoTitle": "RapidRAW Review: Kostenloser RAW-Editor mit lokaler KI",
    "intro": "[RapidRAW](https://getrapidraw.com) ist ein kostenloser RAW-Editor unter AGPL-3.0 von Timon Käch für Windows, macOS, Linux und Android. Aktuell ist Version 1.7.5 (27. Dezember 2026). Diese Rezension stützt sich auf Website, Dokumentation, Datenschutzerklärung und Repository.",
    "metaDescription": "RapidRAW-Review: kostenloser Open-Source-RAW-Editor mit KI-Masken, Entrauschen und Objektentfernung auf dem eigenen Rechner. Einrichtung und Hardware.",
    "twitterDescription": "RapidRAW: kostenlose RAW-Bearbeitung mit KI-Masken und Entrauschen auf dem eigenen Rechner.",
    "audience": "Für alle, die wissen wollen, ob sie RapidRAW installieren sollten und welche KI-Funktionen auf dem eigenen Rechner bleiben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidRAW Test",
    "targetKeywords": [
      "rapidraw test",
      "ist rapidraw sicher",
      "rapidraw ki masken",
      "rapidraw cloud preis",
      "rapidraw lightroom alternative",
      "rapidraw systemanforderungen"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW ist ein kostenloser RAW-Editor, dessen KI-Masken, Entrauschen und Objektentfernung auf Ihrem Rechner laufen.** Originaldateien bleiben unverändert, und Kataloge aus Lightroom Classic, Capture One, darktable und digiKam lassen sich importieren. Laut [Installationsanleitung](https://getrapidraw.com/docs/getting-started/installation) sind die Windows- und macOS-Builds noch nicht signiert bzw. notarisiert; beim ersten Start erscheint also eine Warnung.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von RapidRAW auf dem eigenen Rechner?",
        "answer": "Ja. Laut README sind KI-Masken, Entrauschen, 2-fache Superauflösung und Objektentfernung eingebaut und lokal. Nur das optionale Cloud-Abo verarbeitet generative Bearbeitungen auf fremden Servern.",
        "bullets": [
          "Nur von getrapidraw.com oder den GitHub Releases herunterladen.",
          "Unter Windows in SmartScreen auf „Weitere Informationen“ und „Trotzdem ausführen“ klicken.",
          "Unter macOS unter Datenschutz & Sicherheit „Dennoch öffnen“ wählen."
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
        "label": "Bevor Sie RapidRAW installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist RapidRAW?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "RapidRAW einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale KI-Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "RapidRAW ist ein quelloffener, GPU-beschleunigter RAW-Editor mit Fotobibliothek, der die Originaldateien unverändert lässt."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen Fotoordner hinzu, bearbeiten RAW-Dateien mit Reglern und KI-Masken und exportieren, alles auf dem eigenen Gerät, solange Sie das bezahlte Cloud-Werkzeug nicht nutzen."
          }
        ],
        "items": [
          "Version 1.7.5 erschien am 27. Dezember 2026.",
          "KI-Masken, Verschlagwortung, Entrauschen und einfache Objektentfernung laufen lokal; Modelle werden laut [Datenschutzerklärung](https://getrapidraw.com/privacy-policy) beim ersten Gebrauch von Hugging Face geladen.",
          "Ein optionales Cloud-Abo für $14 im Monat führt generatives Entfernen auf entfernten Servern aus.",
          "Empfohlen sind mindestens 16 GB Arbeitsspeicher und eine eigene Grafikkarte.",
          "Lizenz AGPL-3.0; der Entwickler sitzt in der Schweiz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf Website, Dokumentation, Datenschutzerklärung und Repository von RapidRAW."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie RapidRAW installieren",
        "content": "**Prüfen Sie vor der Installation den Signaturstatus, die Netzwerkzugriffe und Ihren Arbeitsspeicher.**",
        "items": [
          "Die Desktop-Builds sind unter Windows noch nicht signiert und unter macOS nicht notarisiert; die [Installationsanleitung](https://getrapidraw.com/docs/getting-started/installation) erklärt die Warnungen unter Windows und macOS.",
          "Netzwerk: Beim Start fragt die App bei GitHub nach neuen Versionen (abschaltbar) und lädt KI-Modelle beim ersten Gebrauch.",
          "Vorsicht: Ein [offener Nutzerbericht](https://github.com/CyberTimon/RapidRAW/issues/521) von Dezember 2025 schildert sehr langsames Arbeiten und Abstürze auf Rechnern mit 8 GB RAM.",
          "Kamera-Tethering braucht einen eigenen Build und läuft unter macOS und Linux, nicht unter Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "Was ist RapidRAW?",
        "content": [
          "**RapidRAW ist ein in Rust gebauter Fotoeditor mit Bibliothek, der auf der GPU rechnet.** Bearbeitungen liegen in kleinen Begleitdateien neben jedem Foto. Kataloge aus Lightroom Classic, Capture One, darktable und digiKam liest er ein, ohne in sie zu schreiben.",
          "Version 1.7.4 brachte eine vollständige Fotobibliothek mit intelligenten Alben, Stichwörtern, Suche und Dublettenfund. Frühere Versionen haben auch Videobearbeitung ergänzt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**RapidRAW ist auf der offiziellen Website kostenlos erhältlich.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Installer für x64 oder ARM64](https://getrapidraw.com/download), Windows 10 oder 11"
          },
          {
            "Option": "Mac",
            "So erhalten Sie es": "[Disk-Image für Apple Silicon oder Intel](https://getrapidraw.com/download), macOS 14 oder neuer auf Apple Silicon, 13 oder neuer auf Intel"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[AppImage, deb oder rpm](https://getrapidraw.com/download); Pakete bei Flathub und im AUR sind ebenfalls genannt"
          },
          {
            "Option": "Android",
            "So erhalten Sie es": "[APK](https://getrapidraw.com/download), ab Android 7.0 auf 64-Bit-ARM; kein Play-Store-Eintrag"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "Editor, lokale KI und Selbsthosting sind kostenlos. Bezahlt ist nur das optionale Cloud-Abo, abgerechnet in US-Dollar mit $14 pro Monat. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "RapidRAW einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "Installationsdatei für Ihr System von getrapidraw.com laden.",
          "Unter Windows „Weitere Informationen“ und „Trotzdem ausführen“, unter macOS „Dennoch öffnen“ wählen.",
          "Unter Linux das Flatpak von Flathub installieren oder deb, rpm bzw. AppImage nutzen.",
          "Einen Fotoordner hinzufügen und eine RAW-Datei öffnen.",
          "Einmal eine KI-Maske ausführen, damit das Modell geladen wird."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Arbeitsspeicher:** 16 GB oder mehr empfohlen.",
          "**GPU:** dedizierte Grafikkarte empfohlen; integrierte Grafik geht, Karten von vor etwa 2015 können Probleme machen.",
          "**Windows:** 10 oder 11, x64 oder ARM64.",
          "**macOS:** 14 oder neuer auf Apple Silicon, 13 oder neuer auf Intel.",
          "**Linux:** Ubuntu 22.04 oder ähnlich mit funktionierenden Vulkan-Treibern."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale KI-Modelle",
        "items": [
          "**Masken:** laut README SAM, BiRefNet und Depth Anything V2.",
          "**Restaurierung:** KI-Entrauschen und RapidRes mit 2-facher Auflösung.",
          "**Objektentfernung:** der lokale Object-Modus lädt ein Modell mit 2,7 GB.",
          "**Eigener Server:** generative Bearbeitungen können über RapidRAW-AI-Connector an ein lokales ComfyUI gehen; dafür braucht es eine eigene GPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Diese Punkte stammen aus README und Dokumentation.**"
        ],
        "items": [
          "**KI-Masken.** Motive, Himmel, Gesichter oder eingetippte Objekte auswählen; laut [Maskenleitfaden](https://getrapidraw.com/docs/other-panels/masks) werden sie auf Ihrem Rechner berechnet.",
          "**KI-Entrauschen und 2-faches Hochskalieren.** Läuft lokal auf RAW-Dateien.",
          "**Objektentfernung.** [Version 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) bietet die Modi Fast, Object (lokal, Modell mit 2,7 GB) und Generative (Cloud oder eigener AI Connector).",
          "**Bibliothek.** Alben, intelligente Alben, Stichwörter, automatische Tags aus einem lokalen Modell und Katalogimport.",
          "**Automatisierung.** Ein Export-Werkzeug für die Kommandozeile und die Anbindung an einen eigenen ComfyUI-Server für generative Bearbeitung."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Porträts:** Gesichter oder Haut per KI-Maske wählen und nur diesen Bereich anpassen.",
          "**Nachtaufnahmen:** KI-Entrauschen auf die RAW-Datei anwenden.",
          "**Umstieg von Lightroom:** Katalog importieren; RapidRAW liest ihn und schreibt nicht hinein.",
          "**Stapel:** mit dem Kommandozeilenwerkzeug exportieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Absturz beim Öffnen eines Bildes.** Laut README statt Auto ein festes Backend wählen oder RAW-Dekodierung auf CPU stellen.",
          "**Leeres Fenster unter Linux Wayland.** Linux Compatibility Mode aktivieren.",
          "**Anderes Aussehen nach dem Update.** In 1.7.5 ist Match Camera für unbearbeitete RAW-Dateien standardmäßig an.",
          "**Tethering unter Windows.** Das geht nur auf macOS und Linux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung (gültig ab 20. September 2026) sendet die Desktop-App dem Entwickler weder Fotos noch Bearbeitungen oder Nutzungsstatistiken.** Sie kontaktiert GitHub für Updateprüfung und Community-Presets und Hugging Face für Modell-Downloads.",
          "Bei RapidRAW Cloud werden ein Ausschnitt um den maskierten Bereich und die Maske hochgeladen und von externen KI-Anbietern verarbeitet; laut Erklärung wird die vollständige RAW-Datei nicht gesendet. Ein Schalter für KI-freien Betrieb deaktiviert die KI-Werkzeuge."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Fotografen, die einen kostenlosen, schnellen RAW-Editor** mit lokal bleibenden KI-Masken suchen.",
          "**Lightroom-Nutzer, die einen Wechsel erproben**, denn der Katalogimport lässt den alten Katalog unberührt.",
          "**Wer eine junge, sich schnell ändernde App akzeptiert** und mit einem unsignierten Installer umgehen kann."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Unsignierte Builds.** Manche Firmenrechner blockieren unsignierte Installer vollständig.",
          "**Speicher und GPU.** Die Dokumentation empfiehlt mindestens 16 GB; sehr alte Grafikkarten können Probleme haben.",
          "**Plattformlücken.** Android fehlen Videobearbeitung und Cloud-Anmeldung, Tethering gibt es unter Windows nicht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[darktable](/de/power-local-llm/darktable-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Ausgereifter Open-Source-RAW-Workflow mit eigenem Agentenserver"
          },
          {
            "App": "[ON1 Photo RAW](/de/power-local-llm/on1-photo-raw-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "Kommerzieller Editor mit Herstellersupport"
          },
          {
            "App": "[Luminar Neo](/de/power-local-llm/luminar-neo-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "Kommerzieller, auf KI ausgerichteter Editor"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Nur Hochskalieren"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist RapidRAW kostenlos?",
            "a": "Ja, der Editor und die integrierte KI. Nur der optionale Cloud-Dienst kostet Geld."
          },
          {
            "q": "Braucht die KI Internet?",
            "a": "Nach dem Herunterladen eines Modells laufen die Funktionen laut Datenschutzerklärung offline."
          },
          {
            "q": "Kann ich es für Kundenaufträge nutzen?",
            "a": "Der Code steht unter AGPL-3.0; die Lizenz regelt Kopieren und Ändern der Software, lesen Sie sie vor Änderungen oder Weitergabe. Prüfen Sie außerdem Ihre Regeln zu unsignierter Software."
          },
          {
            "q": "Welche Kameras werden unterstützt?",
            "a": "Die RAW-Dekodierung nutzt die Bibliothek dnglab; die [offizielle Website](https://getrapidraw.com) führt eine Kameraliste."
          },
          {
            "q": "Lässt sich RapidRAW automatisieren, etwa per MCP?",
            "a": "Das [README](https://github.com/CyberTimon/RapidRAW) beschreibt einen Stapelexport per Kommandozeile ohne Oberfläche und nennt keinen MCP-Server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RapidRAW bietet kostenlos viel: RAW-Editor, Bibliothek und lokale KI-Masken von einem Entwickler, der häufig neue Versionen veröffentlicht. Die wichtigste Vorsicht ist praktischer Art: unsignierte Builds, häufige Änderungen und höherer Speicherbedarf. Testen Sie es mit Kopien neben Ihrem bisherigen Editor, bevor Sie ein Archiv umziehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — offizielle Website",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — Seiten zu Installation, Einstellungen und Masken",
          "[README](https://github.com/CyberTimon/RapidRAW) — Funktionen und KI-Aufbau",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — Versionshinweise und Dateien",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — gültig ab 20. September 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — gültig ab 6. Oktober 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — Nutzerbericht zu 8-GB-Rechnern",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[darktable Review](/de/power-local-llm/darktable-review) — Open-Source-RAW-Workflow",
          "[Luminar Neo Review](/de/power-local-llm/luminar-neo-review) — kommerzieller KI-Fotoeditor",
          "[Upscayl Review](/de/power-local-llm/upscayl-review) — Bilder hochskalieren",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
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
    "title": "RapidRAW Review : avis sur l'éditeur RAW à IA locale",
    "seoTitle": "RapidRAW Review : avis sur l'éditeur RAW à IA locale",
    "intro": "[RapidRAW](https://getrapidraw.com) est un éditeur RAW gratuit sous AGPL-3.0, de Timon Käch, pour Windows, macOS, Linux et Android. La version actuelle est la 1.7.5 (27 décembre 2026). Cet avis s'appuie sur le site officiel, la documentation, la politique de confidentialité et le dépôt.",
    "metaDescription": "Avis RapidRAW : éditeur RAW gratuit et open source avec masques IA, débruitage et suppression d'objets sur votre ordinateur. Installation et matériel.",
    "twitterDescription": "RapidRAW : retouche RAW gratuite avec masques IA et débruitage sur votre propre ordinateur.",
    "audience": "Pour les photographes qui se demandent s’ils doivent installer RapidRAW et quelles fonctions d’IA restent sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis RapidRAW",
    "targetKeywords": [
      "avis rapidraw",
      "rapidraw est-il sûr",
      "rapidraw masques IA",
      "prix rapidraw cloud",
      "rapidraw alternative lightroom",
      "configuration requise rapidraw"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW est un éditeur RAW gratuit dont les masques IA, le débruitage et la suppression d'objets tournent sur votre ordinateur.** Les fichiers d'origine restent intacts, et les catalogues Lightroom Classic, Capture One, darktable et digiKam peuvent être importés. Selon le [guide d'installation](https://getrapidraw.com/docs/getting-started/installation), les versions Windows et macOS ne sont pas encore signées ni notarisées : attendez-vous à un avertissement au premier lancement.",
    "quickAnswerTop": {
      "fr": {
        "question": "L'IA de RapidRAW tourne-t-elle sur votre ordinateur ?",
        "answer": "Oui. Le README indique que masques IA, débruitage, super-résolution 2x et suppression d'objets sont intégrés et locaux. Seul l'abonnement Cloud facultatif traite des retouches génératives sur des serveurs distants.",
        "bullets": [
          "Téléchargez uniquement depuis getrapidraw.com ou les GitHub Releases.",
          "Sous Windows, dans SmartScreen : « Informations complémentaires » puis « Exécuter quand même ».",
          "Sous macOS : « Ouvrir quand même » dans Confidentialité et sécurité."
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
        "label": "Avant d’installer RapidRAW",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que RapidRAW ?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "Où le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Comment installer RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles d'IA locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d'utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "who-should-not-use"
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
            "text": "RapidRAW est un éditeur RAW et une photothèque open source, accélérés par le GPU, qui laissent les originaux intacts."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez vos dossiers de photos, retouchez les RAW avec des curseurs et des masques IA, puis exportez, le tout sur votre machine tant que vous n’activez pas l’outil cloud payant."
          }
        ],
        "items": [
          "La version 1.7.5 est sortie le 27 décembre 2026.",
          "Masques, étiquetage, débruitage et suppression simple s’exécutent en local ; selon la [politique de confidentialité](https://getrapidraw.com/privacy-policy), les modèles viennent de Hugging Face à la première utilisation.",
          "Un abonnement Cloud facultatif à $14 par mois effectue la suppression générative sur des serveurs distants.",
          "Mémoire recommandée : 16 Go ou plus, avec de préférence une carte graphique dédiée.",
          "Licence AGPL-3.0 ; le développeur est basé en Suisse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur le site, la documentation, la politique de confidentialité et le dépôt de RapidRAW."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer RapidRAW",
        "content": "**Avant d’installer, vérifiez la signature, l’usage du réseau et votre mémoire vive.**",
        "items": [
          "Les versions de bureau ne sont pas encore signées (Windows) ni notariées (macOS) ; le [guide d’installation](https://getrapidraw.com/docs/getting-started/installation) décrit les alertes Windows et macOS.",
          "Réseau : au démarrage, l’application interroge GitHub sur les nouvelles versions (désactivable) et télécharge les modèles d’IA à la première utilisation.",
          "Prudence : un [signalement d’utilisateur encore ouvert](https://github.com/CyberTimon/RapidRAW/issues/521) de décembre 2025 décrit des lenteurs et des plantages sur des ordinateurs à 8 Go de RAM.",
          "La prise de vue connectée demande une version spéciale et fonctionne sous macOS et Linux, pas sous Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "Qu’est-ce que RapidRAW ?",
        "content": [
          "**RapidRAW est un éditeur photo et une photothèque écrits en Rust, qui calculent sur le GPU.** Les retouches sont enregistrées dans de petits fichiers à côté de chaque photo. Il lit les catalogues de Lightroom Classic, Capture One, darktable et digiKam sans écrire dedans.",
          "La version 1.7.4 a ajouté une photothèque complète avec albums intelligents, mots-clés, recherche et détection des doublons. Des versions récentes ont aussi ajouté le montage vidéo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**RapidRAW se télécharge gratuitement sur le site officiel.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur x64 ou ARM64](https://getrapidraw.com/download), Windows 10 ou 11"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Image disque Apple Silicon ou Intel](https://getrapidraw.com/download), macOS 14 ou plus sur Apple Silicon, 13 ou plus sur Intel"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage, deb ou rpm](https://getrapidraw.com/download) ; des paquets Flathub et AUR sont aussi mentionnés"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "[APK](https://getrapidraw.com/download), Android 7.0 ou plus sur ARM 64 bits ; absent du Play Store"
          },
          {
            "Option": "Site officiel",
            "Comment l’obtenir": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "L’éditeur, son IA locale et l’auto-hébergement sont gratuits. Seul l’abonnement Cloud facultatif est payant, facturé en dollars à $14 par mois. Prix en dollars US ; les prix en France peuvent varier."
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer RapidRAW",
        "content": [
          "**Ces étapes suivent le [guide d'installation](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "Téléchargez l'installateur pour votre système sur getrapidraw.com.",
          "Sous Windows, « Informations complémentaires » puis « Exécuter quand même » ; sous macOS, « Ouvrir quand même ».",
          "Sous Linux, installez le Flatpak depuis Flathub, ou utilisez deb, rpm ou AppImage.",
          "Ajoutez un dossier de photos et ouvrez un fichier RAW.",
          "Lancez une fois un masque IA pour télécharger le modèle."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Mémoire :** 16 Go ou plus recommandés.",
          "**GPU :** carte dédiée recommandée ; la puce intégrée fonctionne, les cartes d'avant 2015 environ peuvent peiner.",
          "**Windows :** 10 ou 11, x64 ou ARM64.",
          "**macOS :** 14 ou plus sur Apple Silicon, 13 ou plus sur Intel.",
          "**Linux :** Ubuntu 22.04 ou proche avec des pilotes Vulkan fonctionnels."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles d'IA locaux",
        "items": [
          "**Masques :** SAM, BiRefNet et Depth Anything V2, selon le README.",
          "**Restauration :** débruitage IA et super-résolution 2x RapidRes.",
          "**Suppression d'objets :** le mode local Object télécharge un modèle de 2,7 Go.",
          "**Votre serveur :** les retouches génératives peuvent passer par un ComfyUI local via RapidRAW-AI-Connector, avec votre propre GPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et de la documentation.**"
        ],
        "items": [
          "**Masques IA.** Sélection de sujets, ciels, visages ou objets saisis au clavier ; le [guide des masques](https://getrapidraw.com/docs/other-panels/masks) indique qu’ils sont calculés sur votre ordinateur.",
          "**Débruitage IA et agrandissement 2x.** Exécutés en local sur les fichiers RAW.",
          "**Suppression d'objets.** La [version 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) propose les modes Fast, Object (local, modèle de 2,7 Go) et Generative (Cloud ou votre propre AI Connector).",
          "**Photothèque.** Albums, albums intelligents, mots-clés, étiquettes automatiques par un modèle local et import de catalogues.",
          "**Automatisation.** Un outil d’export en ligne de commande et la connexion à votre propre serveur ComfyUI pour les retouches génératives."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Portraits :** sélectionnez visages ou peau avec un masque IA et ne réglez que cette zone.",
          "**Photos de nuit :** appliquez le débruitage IA au RAW.",
          "**Depuis Lightroom :** importez le catalogue ; RapidRAW le lit sans y écrire.",
          "**Lots :** exportez avec l'outil en ligne de commande."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Plantage à l'ouverture d'une image.** Selon le README, choisissez un moteur précis au lieu d'Auto, ou décodez le RAW sur CPU.",
          "**Fenêtre vide sous Linux Wayland.** Activez Linux Compatibility Mode.",
          "**Rendu différent après mise à jour.** En 1.7.5, Match Camera est activé par défaut pour les RAW non retouchés.",
          "**Prise de vue connectée sous Windows.** Elle ne fonctionne que sur macOS et Linux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité (en vigueur le 20 septembre 2026), l’application de bureau n’envoie au développeur ni photos, ni retouches, ni statistiques d’usage.** Elle contacte GitHub pour les mises à jour et les préréglages, et Hugging Face pour les modèles.",
          "Avec RapidRAW Cloud, un recadrage autour de la zone masquée et le masque sont envoyés et traités par des fournisseurs d’IA externes ; le fichier RAW complet n’est pas transmis, d’après la politique. Un réglage sans IA désactive les outils d’IA."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les photographes qui veulent un éditeur RAW gratuit et rapide** avec des masques IA qui restent sur leur machine.",
          "**Les utilisateurs de Lightroom qui envisagent de changer**, puisque l’import laisse l’ancien catalogue intact.",
          "**Ceux qui acceptent un logiciel jeune et changeant** et un installateur non signé."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "**Versions non signées.** Certains postes professionnels bloquent totalement les installateurs non signés.",
          "**Mémoire et GPU.** La documentation recommande 16 Go ou plus ; les cartes très anciennes peuvent peiner.",
          "**Manques par plateforme.** Android n’a ni montage vidéo ni connexion au Cloud, et la prise de vue connectée manque sous Windows."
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
            "Application": "[darktable](/fr/power-local-llm/darktable-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Flux RAW open source mûr, avec son serveur pour agents"
          },
          {
            "Application": "[ON1 Photo RAW](/fr/power-local-llm/on1-photo-raw-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Éditeur commercial avec assistance"
          },
          {
            "Application": "[Luminar Neo](/fr/power-local-llm/luminar-neo-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Éditeur commercial axé sur l’IA"
          },
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandissement seul"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "RapidRAW est-il gratuit ?",
            "a": "Oui pour l’éditeur et son IA intégrée. Seul le service Cloud facultatif est payant."
          },
          {
            "q": "L’IA a-t-elle besoin d’Internet ?",
            "a": "Une fois le modèle téléchargé, la politique de confidentialité indique que les fonctions marchent hors ligne."
          },
          {
            "q": "Puis-je l’utiliser pour des travaux clients ?",
            "a": "Le code est sous AGPL-3.0 ; la licence régit la copie et la modification du logiciel, lisez-la avant de le modifier ou de le redistribuer. Vérifiez aussi vos règles sur les logiciels non signés."
          },
          {
            "q": "Quels appareils sont pris en charge ?",
            "a": "Le décodage RAW s’appuie sur la bibliothèque dnglab ; le [site officiel](https://getrapidraw.com) publie une liste d’appareils."
          },
          {
            "q": "Peut-on automatiser RapidRAW, par exemple avec MCP ?",
            "a": "Le [README](https://github.com/CyberTimon/RapidRAW) décrit un export par lot en ligne de commande sans interface et ne mentionne aucun serveur MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RapidRAW offre beaucoup gratuitement : éditeur RAW, photothèque et masques IA locaux, avec un développeur qui publie souvent. La réserve principale est pratique : versions non signées, changements fréquents et besoin de mémoire élevé. Essayez-le sur des copies à côté de votre éditeur actuel avant de déplacer toutes vos archives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — site officiel",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — pages installation, réglages et masques",
          "[README](https://github.com/CyberTimon/RapidRAW) — fonctions et architecture IA",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — notes de version et fichiers",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — en vigueur le 20 septembre 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — en vigueur le 6 octobre 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — signalement sur les machines à 8 Go",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[darktable Review](/fr/power-local-llm/darktable-review) — flux RAW open source",
          "[Luminar Neo Review](/fr/power-local-llm/luminar-neo-review) — éditeur photo IA commercial",
          "[Upscayl Review](/fr/power-local-llm/upscayl-review) — agrandissement d’images",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "title": "RapidRAW Review: editor RAW gratis con IA local",
    "seoTitle": "RapidRAW Review: editor RAW gratis con IA local",
    "intro": "[RapidRAW](https://getrapidraw.com) es un editor RAW gratuito con licencia AGPL-3.0, de Timon Käch, para Windows, macOS, Linux y Android. La versión actual es la 1.7.5 (27 de diciembre de 2026). Esta reseña se basa en el sitio oficial, la documentación, la política de privacidad y el repositorio.",
    "metaDescription": "Reseña de RapidRAW: editor RAW gratuito y de código abierto con máscaras de IA, reducción de ruido y borrado de objetos en tu equipo. Instalación.",
    "twitterDescription": "RapidRAW: edición RAW gratis con máscaras de IA y reducción de ruido en tu propio equipo.",
    "audience": "Para fotógrafos que quieren saber si instalar RapidRAW y qué funciones de IA se quedan en su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis RapidRAW",
    "targetKeywords": [
      "rapidraw análisis",
      "es seguro rapidraw",
      "rapidraw máscaras IA",
      "precio rapidraw cloud",
      "rapidraw alternativa a lightroom",
      "requisitos rapidraw"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW es un editor RAW gratuito cuyas máscaras de IA, reducción de ruido y borrado de objetos se ejecutan en tu equipo.** Los archivos originales no cambian y se pueden importar catálogos de Lightroom Classic, Capture One, darktable y digiKam. Según la [guía de instalación](https://getrapidraw.com/docs/getting-started/installation), las versiones de Windows y macOS aún no están firmadas ni notarizadas: espera un aviso en el primer arranque.",
    "quickAnswerTop": {
      "es": {
        "question": "¿La IA de RapidRAW funciona en tu propio equipo?",
        "answer": "Sí. El README indica que las máscaras de IA, la reducción de ruido, la superresolución 2x y el borrado de objetos están integrados y son locales. Solo la suscripción Cloud opcional procesa ediciones generativas en servidores remotos.",
        "bullets": [
          "Descarga solo desde getrapidraw.com o GitHub Releases.",
          "En Windows, en SmartScreen: «Más información» y «Ejecutar de todas formas».",
          "En macOS: «Abrir igualmente» en Privacidad y seguridad."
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
        "label": "Antes de instalar RapidRAW",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es RapidRAW?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de IA locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "who-should-not-use"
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
            "text": "RapidRAW es un editor RAW y biblioteca de fotos de código abierto, acelerado por GPU, que no modifica los originales."
          },
          {
            "type": "plain-terms",
            "text": "Añades tus carpetas, editas archivos RAW con controles y máscaras de IA y exportas, todo en tu equipo mientras no actives la herramienta de pago en la nube."
          }
        ],
        "items": [
          "La versión 1.7.5 se publicó el 27 de diciembre de 2026.",
          "Máscaras, etiquetado, ruido y borrado básico funcionan en local; según la [política de privacidad](https://getrapidraw.com/privacy-policy), los modelos se bajan de Hugging Face la primera vez.",
          "Una suscripción Cloud opcional de $14 al mes hace el borrado generativo en servidores remotos.",
          "Se recomiendan 16 GB de memoria o más y una GPU dedicada.",
          "Licencia AGPL-3.0; el desarrollador está en Suiza."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en el sitio, la documentación, la política de privacidad y el repositorio de RapidRAW."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar RapidRAW",
        "content": "**Antes de instalar, revisa la firma, el uso de red y tu memoria RAM.**",
        "items": [
          "Las compilaciones de escritorio aún no van firmadas (Windows) ni notarizadas (macOS); la [guía de instalación](https://getrapidraw.com/docs/getting-started/installation) explica los avisos de Windows y macOS.",
          "Red: al arrancar, la app pregunta a GitHub por versiones nuevas (se puede desactivar) y descarga los modelos de IA la primera vez que se usan.",
          "Cuidado: un [informe de usuario abierto](https://github.com/CyberTimon/RapidRAW/issues/521) de diciembre de 2025 describe mucha lentitud y cierres en equipos con 8 GB de RAM.",
          "El disparo conectado requiere una compilación aparte y funciona en macOS y Linux, no en Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "¿Qué es RapidRAW?",
        "content": [
          "**RapidRAW es un editor y biblioteca de fotos escrito en Rust que procesa en la GPU.** Las ediciones se guardan en pequeños archivos junto a cada foto. Lee catálogos de Lightroom Classic, Capture One, darktable y digiKam sin escribir en ellos.",
          "La versión 1.7.4 añadió una biblioteca completa con álbumes inteligentes, palabras clave, búsqueda y detección de duplicados. Versiones recientes también sumaron edición de vídeo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**RapidRAW se descarga gratis desde la web oficial.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador x64 o ARM64](https://getrapidraw.com/download), Windows 10 u 11"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Imagen de disco para Apple Silicon o Intel](https://getrapidraw.com/download), macOS 14 o posterior en Apple Silicon, 13 o posterior en Intel"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage, deb o rpm](https://getrapidraw.com/download); también se citan paquetes en Flathub y AUR"
          },
          {
            "Opción": "Android",
            "Cómo conseguirlo": "[APK](https://getrapidraw.com/download), Android 7.0 o superior en ARM de 64 bits; no está en Play Store"
          },
          {
            "Opción": "Web oficial",
            "Cómo conseguirlo": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "El editor, su IA local y el autoalojamiento son gratis. Solo se paga la suscripción Cloud opcional, facturada en dólares a $14 al mes. Los precios en tu país pueden variar según impuestos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar RapidRAW",
        "content": [
          "**Los pasos siguen la [guía de instalación](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema desde getrapidraw.com.",
          "En Windows, «Más información» y «Ejecutar de todas formas»; en macOS, «Abrir igualmente».",
          "En Linux instala el Flatpak de Flathub o usa deb, rpm o AppImage.",
          "Añade una carpeta de fotos y abre un RAW.",
          "Ejecuta una máscara de IA para que se descargue el modelo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memoria:** se recomiendan 16 GB o más.",
          "**GPU:** se recomienda una dedicada; la integrada funciona y las anteriores a 2015 pueden fallar.",
          "**Windows:** 10 u 11, x64 o ARM64.",
          "**macOS:** 14 o posterior en Apple Silicon, 13 o posterior en Intel.",
          "**Linux:** Ubuntu 22.04 o similar con controladores Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locales",
        "items": [
          "**Máscaras:** SAM, BiRefNet y Depth Anything V2, según el README.",
          "**Restauración:** reducción de ruido con IA y superresolución 2x RapidRes.",
          "**Borrado de objetos:** el modo local Object descarga un modelo de 2,7 GB.",
          "**Tu servidor:** las ediciones generativas pueden ir a un ComfyUI local con RapidRAW-AI-Connector y tu propia GPU."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos proceden del README y la documentación.**"
        ],
        "items": [
          "**Máscaras de IA.** Selecciona sujetos, cielos, caras u objetos escritos; la [guía de máscaras](https://getrapidraw.com/docs/other-panels/masks) dice que se calculan en tu equipo.",
          "**Reducción de ruido y ampliación 2x con IA.** En local sobre archivos RAW.",
          "**Borrado de objetos.** La [versión 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) ofrece los modos Fast, Object (local, modelo de 2,7 GB) y Generative (Cloud o tu propio AI Connector).",
          "**Biblioteca.** Álbumes, álbumes inteligentes, palabras clave, etiquetas automáticas con un modelo local e importación de catálogos.",
          "**Automatización.** Una herramienta de exportación por línea de comandos y conexión con tu propio servidor ComfyUI para ediciones generativas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Retratos:** selecciona caras o piel con una máscara de IA y ajusta solo esa zona.",
          "**Fotos nocturnas:** aplica la reducción de ruido con IA al RAW.",
          "**Desde Lightroom:** importa el catálogo; RapidRAW lo lee sin escribir en él.",
          "**Lotes:** exporta con la herramienta de línea de comandos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Cierre al abrir una imagen.** Según el README, elige un motor concreto en vez de Auto o decodifica el RAW en la CPU.",
          "**Ventana en blanco en Linux Wayland.** Activa Linux Compatibility Mode.",
          "**Aspecto distinto tras actualizar.** En 1.7.5, Match Camera viene activado para los RAW sin editar.",
          "**Captura conectada en Windows.** Solo funciona en macOS y Linux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad (vigente desde el 20 de septiembre de 2026), la app de escritorio no envía al desarrollador fotos, ediciones ni estadísticas de uso.** Contacta con GitHub para actualizaciones y preajustes, y con Hugging Face para los modelos.",
          "Con RapidRAW Cloud se suben un recorte alrededor de la zona enmascarada y la máscara, procesados por proveedores de IA externos; según la política no se envía el RAW completo. Un ajuste sin IA desactiva las herramientas de IA."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos que quieren un editor RAW gratis y rápido** con máscaras de IA que no salen del equipo.",
          "**Usuarios de Lightroom que prueban un cambio**, porque la importación no toca el catálogo antiguo.",
          "**Quien acepta una app joven y cambiante** y un instalador sin firma."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Sin firma.** Algunos equipos de trabajo bloquean por completo los instaladores sin firmar.",
          "**Memoria y GPU.** La documentación recomienda 16 GB o más; las GPU muy antiguas pueden sufrir.",
          "**Carencias por plataforma.** Android no tiene edición de vídeo ni acceso a Cloud, y en Windows no hay disparo conectado."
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
            "Aplicación": "[darktable](/es/power-local-llm/darktable-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Flujo RAW abierto y veterano, con su servidor para agentes"
          },
          {
            "Aplicación": "[ON1 Photo RAW](/es/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Editor comercial con soporte del fabricante"
          },
          {
            "Aplicación": "[Luminar Neo](/es/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Editor comercial centrado en IA"
          },
          {
            "Aplicación": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Solo ampliación"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿RapidRAW es gratis?",
            "a": "Sí, el editor y su IA integrada. Solo cuesta dinero el servicio Cloud opcional."
          },
          {
            "q": "¿La IA necesita internet?",
            "a": "Una vez descargado el modelo, la política de privacidad indica que las funciones trabajan sin conexión."
          },
          {
            "q": "¿Puedo usarlo en encargos de clientes?",
            "a": "El código es AGPL-3.0; la licencia regula copiar y modificar el software, léela si vas a cambiarlo o redistribuirlo. Revisa además tus normas sobre software sin firma."
          },
          {
            "q": "¿Qué cámaras admite?",
            "a": "El revelado RAW usa la biblioteca dnglab y la [web oficial](https://getrapidraw.com) tiene una lista de cámaras."
          },
          {
            "q": "¿Se puede automatizar RapidRAW, por ejemplo con MCP?",
            "a": "El [README](https://github.com/CyberTimon/RapidRAW) describe una exportación por lotes desde la línea de comandos sin interfaz y no menciona ningún servidor MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RapidRAW da mucho gratis: editor RAW, biblioteca y máscaras de IA locales, con un desarrollador que publica a menudo. La principal precaución es práctica: sin firma, cambios frecuentes y más necesidad de memoria. Pruébalo con copias junto a tu editor actual antes de mover todo el archivo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — web oficial",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — páginas de instalación, ajustes y máscaras",
          "[README](https://github.com/CyberTimon/RapidRAW) — funciones y diseño de la IA",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — notas de versión y archivos",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — vigente desde el 20 de septiembre de 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — vigente desde el 6 de octubre de 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — informe sobre equipos de 8 GB",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[darktable Review](/es/power-local-llm/darktable-review) — flujo RAW de código abierto",
          "[Luminar Neo Review](/es/power-local-llm/luminar-neo-review) — editor de fotos con IA comercial",
          "[Upscayl Review](/es/power-local-llm/upscayl-review) — ampliación de imágenes",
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
    "title": "RapidRAW Review: editor RAW grátis com IA local",
    "seoTitle": "RapidRAW Review: editor RAW grátis com IA local",
    "intro": "O [RapidRAW](https://getrapidraw.com) é um editor RAW gratuito sob AGPL-3.0, de Timon Käch, para Windows, macOS, Linux e Android. A versão atual é a 1.7.5 (27 de dezembro de 2026). Esta análise se baseia no site oficial, na documentação, na política de privacidade e no repositório.",
    "metaDescription": "Análise do RapidRAW: editor RAW gratuito e de código aberto com máscaras de IA, redução de ruído e remoção de objetos no seu computador. Instalação.",
    "twitterDescription": "RapidRAW: edição RAW grátis com máscaras de IA e redução de ruído no seu computador.",
    "audience": "Para fotógrafos que querem saber se devem instalar o RapidRAW e quais recursos de IA ficam no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise RapidRAW",
    "targetKeywords": [
      "rapidraw análise",
      "rapidraw é seguro",
      "rapidraw máscaras IA",
      "preço rapidraw cloud",
      "rapidraw alternativa ao lightroom",
      "requisitos rapidraw"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**O RapidRAW é um editor RAW gratuito cujas máscaras de IA, redução de ruído e remoção de objetos rodam no seu computador.** Os arquivos originais não mudam, e catálogos do Lightroom Classic, Capture One, darktable e digiKam podem ser importados. Segundo o [guia de instalação](https://getrapidraw.com/docs/getting-started/installation), as versões de Windows e macOS ainda não são assinadas nem notarizadas: espere um aviso na primeira abertura.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do RapidRAW roda no seu próprio computador?",
        "answer": "Sim. O README informa que máscaras de IA, redução de ruído, super-resolução 2x e remoção de objetos são integradas e locais. Só a assinatura Cloud opcional processa edições generativas em servidores remotos.",
        "bullets": [
          "Baixe apenas de getrapidraw.com ou do GitHub Releases.",
          "No Windows, no SmartScreen: \"Mais informações\" e \"Executar assim mesmo\".",
          "No macOS: \"Abrir Mesmo Assim\" em Privacidade e Segurança."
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
        "label": "Antes de instalar o RapidRAW",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o RapidRAW?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de IA locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "who-should-not-use"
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
            "text": "O RapidRAW é um editor RAW e biblioteca de fotos de código aberto, acelerado por GPU, que não altera os originais."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona pastas, edita arquivos RAW com controles e máscaras de IA e exporta, tudo no seu computador enquanto não usar a ferramenta paga na nuvem."
          }
        ],
        "items": [
          "A versão 1.7.5 saiu em 27 de dezembro de 2026.",
          "Máscaras, marcação, ruído e remoção básica rodam localmente; segundo a [política de privacidade](https://getrapidraw.com/privacy-policy), os modelos vêm do Hugging Face no primeiro uso.",
          "Uma assinatura Cloud opcional de $14 por mês faz remoção generativa em servidores remotos.",
          "Recomendam-se 16 GB de memória ou mais e uma placa de vídeo dedicada.",
          "Licença AGPL-3.0; o desenvolvedor fica na Suíça."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no site, na documentação, na política de privacidade e no repositório do RapidRAW."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o RapidRAW",
        "content": "**Antes de instalar, verifique a assinatura, o uso de rede e a sua memória RAM.**",
        "items": [
          "As versões de desktop ainda não são assinadas (Windows) nem notarizadas (macOS); o [guia de instalação](https://getrapidraw.com/docs/getting-started/installation) explica os alertas do Windows e do macOS.",
          "Rede: na abertura, o app pergunta ao GitHub por versões novas (dá para desligar) e baixa os modelos de IA no primeiro uso.",
          "Atenção: um [relato de usuário em aberto](https://github.com/CyberTimon/RapidRAW/issues/521), de dezembro de 2025, descreve muita lentidão e travamentos em computadores com 8 GB de RAM.",
          "A captura conectada à câmera exige uma versão própria e funciona no macOS e no Linux, não no Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "O que é o RapidRAW?",
        "content": [
          "**O RapidRAW é um editor e biblioteca de fotos escrito em Rust que processa na GPU.** As edições ficam em pequenos arquivos ao lado de cada foto. Ele lê catálogos do Lightroom Classic, Capture One, darktable e digiKam sem gravar neles.",
          "A versão 1.7.4 trouxe uma biblioteca completa com álbuns inteligentes, palavras-chave, busca e detecção de duplicatas. Versões recentes também adicionaram edição de vídeo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O RapidRAW é baixado de graça no site oficial.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador x64 ou ARM64](https://getrapidraw.com/download), Windows 10 ou 11"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Imagem de disco para Apple Silicon ou Intel](https://getrapidraw.com/download), macOS 14 ou posterior em Apple Silicon, 13 ou posterior em Intel"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage, deb ou rpm](https://getrapidraw.com/download); também há menção a pacotes no Flathub e no AUR"
          },
          {
            "Opção": "Android",
            "Como obter": "[APK](https://getrapidraw.com/download), Android 7.0 ou mais novo em ARM de 64 bits; sem Play Store"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "O editor, a IA local e a hospedagem própria são gratuitos. Só a assinatura Cloud opcional é paga, cobrada em dólares a $14 por mês. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o RapidRAW",
        "content": [
          "**Os passos seguem o [guia de instalação](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema em getrapidraw.com.",
          "No Windows, \"Mais informações\" e \"Executar assim mesmo\"; no macOS, \"Abrir Mesmo Assim\".",
          "No Linux, instale o Flatpak do Flathub ou use deb, rpm ou AppImage.",
          "Adicione uma pasta de fotos e abra um RAW.",
          "Execute uma máscara de IA para baixar o modelo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Memória:** 16 GB ou mais recomendados.",
          "**GPU:** placa dedicada recomendada; a integrada funciona e placas anteriores a 2015 podem falhar.",
          "**Windows:** 10 ou 11, x64 ou ARM64.",
          "**macOS:** 14 ou posterior em Apple Silicon, 13 ou posterior em Intel.",
          "**Linux:** Ubuntu 22.04 ou similar com drivers Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locais",
        "items": [
          "**Máscaras:** SAM, BiRefNet e Depth Anything V2, segundo o README.",
          "**Restauração:** redução de ruído com IA e super-resolução 2x RapidRes.",
          "**Remoção de objetos:** o modo local Object baixa um modelo de 2,7 GB.",
          "**Seu servidor:** edições generativas podem ir para um ComfyUI local via RapidRAW-AI-Connector, com GPU própria."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes itens vêm do README e da documentação.**"
        ],
        "items": [
          "**Máscaras de IA.** Selecione assuntos, céus, rostos ou objetos digitados; o [guia de máscaras](https://getrapidraw.com/docs/other-panels/masks) diz que são calculadas no seu computador.",
          "**Redução de ruído e ampliação 2x por IA.** Rodam localmente em arquivos RAW.",
          "**Remoção de objetos.** A [versão 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) oferece os modos Fast, Object (local, modelo de 2,7 GB) e Generative (Cloud ou seu próprio AI Connector).",
          "**Biblioteca.** Álbuns, álbuns inteligentes, palavras-chave, marcação automática por um modelo local e importação de catálogos.",
          "**Automação.** Uma ferramenta de exportação por linha de comando e conexão com seu próprio servidor ComfyUI para edições generativas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Retratos:** selecione rostos ou pele com uma máscara de IA e ajuste só essa área.",
          "**Fotos noturnas:** aplique a redução de ruído com IA ao RAW.",
          "**Vindo do Lightroom:** importe o catálogo; o RapidRAW lê sem gravar nele.",
          "**Lotes:** exporte com a ferramenta de linha de comando."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Travamento ao abrir uma imagem.** Segundo o README, escolha um backend específico em vez de Auto ou decodifique o RAW na CPU.",
          "**Janela em branco no Linux Wayland.** Ative o Linux Compatibility Mode.",
          "**Visual diferente após atualizar.** Na 1.7.5, o Match Camera vem ligado para RAWs não editados.",
          "**Tethering no Windows.** Funciona só no macOS e no Linux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade (em vigor desde 20 de setembro de 2026), o app de desktop não envia ao desenvolvedor fotos, edições nem estatísticas de uso.** Ele acessa o GitHub para atualizações e predefinições e o Hugging Face para os modelos.",
          "No RapidRAW Cloud, um recorte ao redor da área mascarada e a máscara são enviados e processados por provedores de IA externos; pela política, o RAW completo não é enviado. Um ajuste sem IA desliga as ferramentas de IA."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Fotógrafos que querem um editor RAW gratuito e rápido** com máscaras de IA que ficam no computador.",
          "**Usuários de Lightroom testando a mudança**, já que a importação não mexe no catálogo antigo.",
          "**Quem aceita um app novo e que muda rápido** e um instalador sem assinatura."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Sem assinatura.** Alguns computadores corporativos bloqueiam totalmente instaladores não assinados.",
          "**Memória e GPU.** A documentação recomenda 16 GB ou mais; placas muito antigas podem sofrer.",
          "**Lacunas por plataforma.** O Android não tem edição de vídeo nem login no Cloud, e no Windows não há captura conectada."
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
            "Aplicativo": "[darktable](/pt/power-local-llm/darktable-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Fluxo RAW aberto e maduro, com servidor próprio para agentes"
          },
          {
            "Aplicativo": "[ON1 Photo RAW](/pt/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Editor comercial com suporte do fabricante"
          },
          {
            "Aplicativo": "[Luminar Neo](/pt/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Editor comercial focado em IA"
          },
          {
            "Aplicativo": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Só ampliação"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O RapidRAW é gratuito?",
            "a": "Sim, o editor e a IA embutida. Só o serviço Cloud opcional custa dinheiro."
          },
          {
            "q": "A IA precisa de internet?",
            "a": "Depois de baixado o modelo, a política de privacidade diz que os recursos funcionam offline."
          },
          {
            "q": "Posso usar em trabalhos para clientes?",
            "a": "O código é AGPL-3.0; a licença rege a cópia e a alteração do software, então leia-a antes de modificar ou redistribuir. Confira também suas regras sobre software sem assinatura."
          },
          {
            "q": "Quais câmeras são aceitas?",
            "a": "A decodificação RAW usa a biblioteca dnglab, e o [site oficial](https://getrapidraw.com) tem uma lista de câmeras."
          },
          {
            "q": "Dá para automatizar o RapidRAW, por exemplo com MCP?",
            "a": "O [README](https://github.com/CyberTimon/RapidRAW) descreve uma exportação em lote por linha de comando, sem interface, e não cita servidor MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O RapidRAW entrega muito de graça: editor RAW, biblioteca e máscaras de IA locais, com um desenvolvedor que publica com frequência. A principal cautela é prática: sem assinatura, mudanças frequentes e mais exigência de memória. Teste com cópias ao lado do seu editor atual antes de mover o acervo inteiro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — site oficial",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — páginas de instalação, ajustes e máscaras",
          "[README](https://github.com/CyberTimon/RapidRAW) — recursos e desenho da IA",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — notas da versão e arquivos",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — em vigor desde 20 de setembro de 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — em vigor desde 6 de outubro de 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — relato sobre máquinas de 8 GB",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[darktable Review](/pt/power-local-llm/darktable-review) — fluxo RAW de código aberto",
          "[Luminar Neo Review](/pt/power-local-llm/luminar-neo-review) — editor de fotos com IA comercial",
          "[Upscayl Review](/pt/power-local-llm/upscayl-review) — ampliação de imagens",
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
    "title": "RapidRAW レビュー：ローカルAI搭載の無料RAW現像",
    "seoTitle": "RapidRAW レビュー：ローカルAI搭載の無料RAW現像",
    "intro": "[RapidRAW](https://getrapidraw.com)はTimon Käch氏による、AGPL-3.0の無料RAW現像ソフトで、Windows・macOS・Linux・Androidに対応します。最新版は1.7.5（2026年12月27日）です。本レビューは公式サイト、ドキュメント、プライバシーポリシー、リポジトリに基づきます。",
    "metaDescription": "RapidRAWのレビュー。AIマスク、ノイズ除去、不要物除去を自分のPCで実行する無料オープンソースのRAW現像ソフト。導入手順と必要な機材。",
    "twitterDescription": "RapidRAW：AIマスクとノイズ除去が自分のPCで動く無料のRAW現像。",
    "audience": "RapidRAWを入れるべきか、どのAI機能が自分の端末内で完結するのかを知りたい写真愛好家向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidRAW レビュー",
    "targetKeywords": [
      "rapidraw レビュー",
      "rapidraw 安全性",
      "rapidraw AIマスク",
      "rapidraw cloud 料金",
      "rapidraw lightroom 代替",
      "rapidraw 動作環境"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAWはAIマスク、ノイズ除去、不要物除去が自分のPCで動く無料のRAW現像ソフトです。** 元ファイルは変更されず、Lightroom Classic、Capture One、darktable、digiKamのカタログも読み込めます。[インストールガイド](https://getrapidraw.com/docs/getting-started/installation)によれば、Windows版は未署名、macOS版は未公証のため初回起動時に警告が出ます。",
    "quickAnswerTop": {
      "ja": {
        "question": "RapidRAWのAIは自分のPCで動く？",
        "answer": "はい。READMEはAIマスク、ノイズ除去、2倍の超解像、不要物除去を内蔵のローカル機能としています。生成系の編集をサーバーで処理するのは任意のCloud契約だけです。",
        "bullets": [
          "getrapidraw.comかGitHub Releasesからのみ入手する。",
          "Windowsは SmartScreenで「詳細情報」→「実行」。",
          "macOSは「プライバシーとセキュリティ」で「このまま開く」。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "RapidRAWをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidRAWとは",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "RapidRAWの導入方法",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルAIモデル",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "who-should-not-use"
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
        "label": "総合評価",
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
            "text": "RapidRAWは、元画像を変更しないGPU対応のオープンソースRAWエディター兼写真ライブラリです。"
          },
          {
            "type": "plain-terms",
            "text": "写真フォルダーを追加し、スライダーやAIマスクでRAWを調整して書き出せます。有料のクラウド機能を使わない限り、処理は自分の端末内です。"
          }
        ],
        "items": [
          "バージョン1.7.5は2026年12月27日公開です。",
          "マスク、タグ付け、ノイズ除去、簡単な除去はローカル処理。[プライバシーポリシー](https://getrapidraw.com/privacy-policy)によるとモデルは初回使用時にHugging Faceから取得します。",
          "任意の月額$14のCloudは、生成AIによる除去をリモートサーバーで行います。",
          "メモリは16GB以上、専用GPUが推奨されています。",
          "ライセンスはAGPL-3.0。開発者はスイス在住です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはRapidRAWの公式サイト、ドキュメント、プライバシーポリシー、リポジトリに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RapidRAWをインストールする前に",
        "content": "**インストール前に、署名の有無、通信内容、搭載メモリを確認しましょう。**",
        "items": [
          "デスクトップ版はWindowsで未署名、macOSで未公証で、[インストールガイド](https://getrapidraw.com/docs/getting-started/installation)にWindowsとmacOSの警告への対処が書かれています。",
          "通信：起動時にGitHubで新版を確認し（オフ可能）、AIモデルは初回使用時にダウンロードします。",
          "注意点：2025年12月の[未解決のユーザー報告](https://github.com/CyberTimon/RapidRAW/issues/521)は、8GB RAMの機器で非常に遅く、落ちることがあると述べています。",
          "テザー撮影は専用ビルドが必要で、macOSとLinux向けです。Windowsは非対応です。"
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "RapidRAWとは",
        "content": [
          "**RapidRAWはRustで作られた、GPUで処理する写真エディター兼ライブラリです。** 編集内容は各写真の横の小さな設定ファイルに保存されます。Lightroom Classic、Capture One、darktable、digiKamのカタログを、書き込まずに読み込めます。",
          "1.7.4ではスマートアルバム、キーワード、検索、重複検出を備えた写真ライブラリが追加されました。最近の版では動画編集も加わっています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**RapidRAWは公式サイトから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先・内容": "[x64またはARM64用インストーラー](https://getrapidraw.com/download)、Windows 10／11"
          },
          {
            "項目": "Mac",
            "入手先・内容": "[Apple Silicon／Intel向けディスクイメージ](https://getrapidraw.com/download)、Apple SiliconはmacOS 14以降、Intelは13以降"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[AppImage・deb・rpm](https://getrapidraw.com/download)。FlathubとAURのパッケージも案内されています"
          },
          {
            "項目": "Android",
            "入手先・内容": "[APK](https://getrapidraw.com/download)、64ビットARMのAndroid 7.0以降。Playストアには未掲載"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "エディター本体、ローカルAI、自前サーバー利用は無料です。有料は任意のCloud契約（米ドル建てで月$14）のみです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "RapidRAWの導入方法",
        "content": [
          "**[インストールガイド](https://getrapidraw.com/docs/getting-started/installation)に沿った手順です。**"
        ],
        "numberedItems": [
          "getrapidraw.comから自分のOS向けを入手する。",
          "Windowsは「詳細情報」→「実行」、macOSは「このまま開く」。",
          "LinuxはFlathubのFlatpak、またはdeb・rpm・AppImageを使う。",
          "写真フォルダーを追加してRAWを開く。",
          "AIマスクを一度実行してモデルを取得する。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**メモリ：** 16GB以上を推奨。",
          "**GPU：** 専用GPUを推奨。内蔵でも動きますが2015年頃より前のものは不安定な場合があります。",
          "**Windows：** 10か11（x64／ARM64）。",
          "**macOS：** Apple Siliconは14以降、Intelは13以降。",
          "**Linux：** Ubuntu 22.04相当とVulkanドライバー。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルAIモデル",
        "items": [
          "**マスク：** READMEによればSAM、BiRefNet、Depth Anything V2。",
          "**修復：** AIノイズ除去と2倍超解像のRapidRes。",
          "**不要物除去：** ローカルのObjectモードは2.7GBのモデルを取得します。",
          "**自前サーバー：** 生成編集はRapidRAW-AI-Connector経由でローカルのComfyUIに送れます（GPUが必要）。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEとドキュメントに基づきます。**"
        ],
        "items": [
          "**AIマスク。** 被写体、空、顔、入力した物体名で選択できます。[マスクの説明](https://getrapidraw.com/docs/other-panels/masks)によると計算は端末内で行います。",
          "**AIノイズ除去と2倍拡大。** RAWファイルをローカルで処理します。",
          "**不要物除去。** [1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)ではFast、Object（ローカル、2.7GBのモデル）、Generative（Cloudまたは自前のAI Connector）の3モードがあります。",
          "**ライブラリ。** アルバム、スマートアルバム、キーワード、ローカルモデルによる自動タグ、カタログ取り込み。",
          "**自動化。** コマンドラインの書き出しツールと、自分のComfyUIサーバーとの連携で生成的な編集ができます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**人物写真：** AIマスクで顔や肌を選び、その部分だけ調整。",
          "**夜景：** RAWにAIノイズ除去をかける。",
          "**Lightroomから：** カタログを読み込む。書き込みはされません。",
          "**一括処理：** コマンドラインツールで書き出す。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**画像を開くと落ちる。** READMEは処理バックエンドをAutoから指定に変えるか、RAWデコードをCPUにするよう案内しています。",
          "**Linux Waylandで画面が空白。** Linux Compatibility Modeを有効にします。",
          "**更新後に見た目が変わる。** 1.7.5では未編集RAWでMatch Cameraが既定でオンです。",
          "**Windowsでのテザー撮影。** macOSとLinuxのみ対応です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシー（2026年9月20日発効）によると、デスクトップ版は写真、編集内容、利用統計を開発者に送りません。** 更新確認とプリセットでGitHub、モデル取得でHugging Faceに接続します。",
          "RapidRAW Cloudを使う場合は、マスク周辺の切り抜きとマスクが送信され、外部のAI事業者が処理します。RAW全体は送らないとされています。AIを使わない設定に切り替えることもできます。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**無料で軽快なRAWエディターが欲しく**、AIマスクを端末内で使いたい方。",
          "**Lightroomからの移行を試したい方**。取り込みは元のカタログを変更しません。",
          "**若く変化の速いソフトと未署名の配布**を受け入れられる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "**未署名の配布。** 会社のパソコンでは未署名のインストーラーが完全に禁止されることがあります。",
          "**メモリとGPU。** 16GB以上が推奨され、かなり古いGPUでは苦しい場合があります。",
          "**対応差。** Android版は動画編集とCloudログインがなく、Windowsはテザー撮影に非対応です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[darktable](/ja/power-local-llm/darktable-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "実績あるオープンソースのRAW現像。エージェント用サーバーもある"
          },
          {
            "アプリ": "[ON1 Photo RAW](/ja/power-local-llm/on1-photo-raw-review)",
            "対応環境": "Mac, Windows",
            "価格／ライセンス": "有料／プロプライエタリ",
            "主な違い": "サポートのある商用ソフト"
          },
          {
            "アプリ": "[Luminar Neo](/ja/power-local-llm/luminar-neo-review)",
            "対応環境": "Mac, Windows",
            "価格／ライセンス": "有料／プロプライエタリ",
            "主な違い": "AI重視の商用ソフト"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "拡大専用"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "RapidRAWは無料ですか？",
            "a": "エディターと内蔵AIは無料です。任意のCloudサービスだけが有料です。"
          },
          {
            "q": "AIにインターネットは必要ですか？",
            "a": "モデルを一度ダウンロードすれば、オフラインで動くとプライバシーポリシーは説明しています。"
          },
          {
            "q": "日本語に対応していますか？",
            "a": "READMEの対応言語一覧に日本語が含まれます。翻訳の網羅度は確認していません。"
          },
          {
            "q": "対応カメラは？",
            "a": "RAWの読み込みはdnglabライブラリを使います。[公式サイト](https://getrapidraw.com)のカメラ一覧で確認してください。"
          },
          {
            "q": "RapidRAWはMCPなどで自動化できる？",
            "a": "[README](https://github.com/CyberTimon/RapidRAW)は画面なしのコマンドライン一括書き出しを説明しており、MCPサーバーの記載はありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総合評価",
        "content": "RapidRAWは、RAWエディター、ライブラリ、ローカルAIマスクを無料で提供し、開発者は頻繁に更新しています。注意すべきは実用面で、未署名の配布、変化の速さ、メモリ要件です。写真資産全体を移す前に、今のソフトと並べてコピーで試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — 公式サイト",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — インストール・設定・マスクの説明",
          "[README](https://github.com/CyberTimon/RapidRAW) — 機能とAI構成",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — リリースノートと配布ファイル",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — 2026年9月20日発効",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — 2026年10月6日発効",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — 8GB機に関するユーザー報告",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[darktable Review](/ja/power-local-llm/darktable-review) — オープンソースのRAW現像",
          "[Luminar Neo Review](/ja/power-local-llm/luminar-neo-review) — 商用のAI写真編集",
          "[Upscayl Review](/ja/power-local-llm/upscayl-review) — 画像の拡大",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "title": "RapidRAW 评测：本地 AI 的免费 RAW 修图软件",
    "seoTitle": "RapidRAW 评测：本地 AI 的免费 RAW 修图软件",
    "intro": "[RapidRAW](https://getrapidraw.com) 是 Timon Käch 开发的免费 RAW 编辑器（AGPL-3.0），支持 Windows、macOS、Linux 和 Android。当前版本为 1.7.5（2026 年 12 月 27 日）。本评测依据官网、文档、隐私政策和代码仓库。",
    "metaDescription": "RapidRAW 评测：免费开源的 RAW 编辑器，AI 蒙版、降噪和物体移除都在本机运行。含安装步骤、硬件要求和注意事项。",
    "twitterDescription": "RapidRAW：AI 蒙版和降噪在本机运行的免费 RAW 编辑器。",
    "audience": "适合想知道是否应安装 RapidRAW、哪些 AI 功能留在本机的摄影者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidRAW 评测",
    "targetKeywords": [
      "rapidraw 评测",
      "rapidraw 安全吗",
      "rapidraw AI 蒙版",
      "rapidraw cloud 价格",
      "rapidraw lightroom 替代",
      "rapidraw 系统要求"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW 是一款免费 RAW 编辑器，AI 蒙版、降噪和物体移除都在你自己的电脑上运行。** 原始文件保持不变，可导入 Lightroom Classic、Capture One、darktable 和 digiKam 的目录。据[安装指南](https://getrapidraw.com/docs/getting-started/installation)，Windows 版尚未签名、macOS 版尚未公证，首次启动会出现警告。",
    "quickAnswerTop": {
      "zh": {
        "question": "RapidRAW 的 AI 在本机运行吗？",
        "answer": "是的。README 列出 AI 蒙版、降噪、2 倍超分辨率和物体移除均为内置本地功能。只有可选的 Cloud 订阅在远程服务器上处理生成式编辑。",
        "bullets": [
          "只从 getrapidraw.com 或 GitHub Releases 下载。",
          "Windows 上在 SmartScreen 中点“更多信息”再点“仍要运行”。",
          "macOS 上在“隐私与安全性”中点“仍要打开”。"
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
        "label": "安装 RapidRAW 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidRAW 是什么？",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地 AI 模型",
        "anchor": "local-models"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未确认事项",
        "anchor": "who-should-not-use"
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
            "text": "RapidRAW 是开源、GPU 加速的 RAW 编辑器和照片库，不改动原始文件。"
          },
          {
            "type": "plain-terms",
            "text": "添加照片文件夹，用滑块和 AI 蒙版调整 RAW 再导出；只要不使用付费云功能，全部在本机完成。"
          }
        ],
        "items": [
          "1.7.5 版发布于 2026 年 12 月 27 日。",
          "蒙版、打标签、降噪和基础移除在本地运行；[隐私政策](https://getrapidraw.com/privacy-policy)称模型在首次使用时从 Hugging Face 下载。",
          "可选的每月 $14 Cloud 订阅在远程服务器上做生成式移除。",
          "建议内存 16 GB 以上，最好有独立显卡。",
          "AGPL-3.0 许可证；开发者位于瑞士。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实机测试：本评测依据 RapidRAW 官网、文档、隐私政策和代码仓库。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 RapidRAW 之前",
        "content": "**安装前请确认签名状态、联网行为和内存容量。**",
        "items": [
          "桌面安装包在 Windows 上尚未签名、在 macOS 上未公证，[安装指南](https://getrapidraw.com/docs/getting-started/installation)说明了如何处理 Windows 和 macOS 的警告。",
          "联网：启动时向 GitHub 查询新版本（可关闭），AI 模型在首次使用时下载。",
          "注意：一条 2025 年 12 月的[未关闭用户报告](https://github.com/CyberTimon/RapidRAW/issues/521)称，8 GB 内存电脑上非常卡顿并会崩溃。",
          "联机拍摄需要单独版本，支持 macOS 和 Linux，不支持 Windows。"
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "RapidRAW 是什么？",
        "content": [
          "**RapidRAW 是用 Rust 编写、在 GPU 上处理的照片编辑器与照片库。** 编辑内容保存在照片旁的小型附属文件中。它可读取 Lightroom Classic、Capture One、darktable 和 digiKam 的目录而不写入。",
          "1.7.4 加入了完整照片库，含智能相册、关键词、搜索和查重。近期版本还加入了视频编辑。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**RapidRAW 可从官网免费下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[x64 或 ARM64 安装程序](https://getrapidraw.com/download)，Windows 10 或 11"
          },
          {
            "项目": "Mac",
            "获取方式": "[Apple 芯片或 Intel 的磁盘映像](https://getrapidraw.com/download)，Apple 芯片需 macOS 14 及以上，Intel 需 13 及以上"
          },
          {
            "项目": "Linux",
            "获取方式": "[AppImage、deb 或 rpm](https://getrapidraw.com/download)；另列有 Flathub 与 AUR 软件包"
          },
          {
            "项目": "Android",
            "获取方式": "[APK](https://getrapidraw.com/download)，64 位 ARM、Android 7.0 以上；未上架 Play 商店"
          },
          {
            "项目": "官方网站",
            "获取方式": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "编辑器、本地 AI 和自托管均免费，唯一收费项是可选的 Cloud 订阅，以美元计价，每月 $14。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 RapidRAW",
        "content": [
          "**步骤依据[安装指南](https://getrapidraw.com/docs/getting-started/installation)。**"
        ],
        "numberedItems": [
          "从 getrapidraw.com 下载适合系统的安装包。",
          "Windows 点“更多信息”再“仍要运行”；macOS 点“仍要打开”。",
          "Linux 从 Flathub 安装 Flatpak，或使用 deb、rpm、AppImage。",
          "添加照片文件夹并打开 RAW 文件。",
          "运行一次 AI 蒙版以下载模型。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**内存：** 建议 16 GB 及以上。",
          "**显卡：** 建议独立显卡；核显可用，2015 年前的显卡可能吃力。",
          "**Windows：** 10 或 11（x64 或 ARM64）。",
          "**macOS：** Apple 芯片需 14 及以上，Intel 需 13 及以上。",
          "**Linux：** Ubuntu 22.04 或类似系统并装好 Vulkan 驱动。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地 AI 模型",
        "items": [
          "**蒙版：** 据 README 为 SAM、BiRefNet 和 Depth Anything V2。",
          "**修复：** AI 降噪和 2 倍超分 RapidRes。",
          "**物体移除：** 本地 Object 模式需下载 2.7 GB 模型。",
          "**自建服务器：** 生成式编辑可经 RapidRAW-AI-Connector 发到本地 ComfyUI，需要自己的显卡。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README 和文档。**"
        ],
        "items": [
          "**AI 蒙版。** 可选主体、天空、人脸或输入的物体名；[蒙版指南](https://getrapidraw.com/docs/other-panels/masks)称在本机计算。",
          "**AI 降噪与 2 倍放大。** 在本地处理 RAW 文件。",
          "**物体移除。** [1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) 提供 Fast、Object（本地，2.7 GB 模型）和 Generative（Cloud 或自建 AI Connector）三种模式。",
          "**照片库。** 相册、智能相册、关键词、本地模型自动标签和目录导入。",
          "**自动化。** 命令行导出工具，并可连接你自己的 ComfyUI 服务器做生成式编辑。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**人像：** 用 AI 蒙版选中人脸或皮肤，只调整该区域。",
          "**夜景：** 对 RAW 应用 AI 降噪。",
          "**从 Lightroom 迁移：** 导入目录，RapidRAW 只读不写。",
          "**批量：** 用命令行工具导出。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**打开图片时崩溃。** README 建议把处理后端从 Auto 改为指定项，或用 CPU 解码 RAW。",
          "**Linux Wayland 下空白窗口。** 开启 Linux Compatibility Mode。",
          "**更新后画面不同。** 1.7.5 对未编辑的 RAW 默认开启 Match Camera。",
          "**Windows 联机拍摄。** 仅 macOS 和 Linux 支持。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策（2026 年 9 月 20 日生效），桌面应用不向开发者发送照片、编辑内容或使用统计。** 它访问 GitHub 做更新检查和预设，访问 Hugging Face 下载模型。",
          "使用 RapidRAW Cloud 时，会上传蒙版区域周围的裁剪图和蒙版，由外部 AI 服务商处理；政策称不发送完整 RAW 文件。设置中的无 AI 开关可关闭 AI 工具。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**想要免费、快速 RAW 编辑器**且希望 AI 蒙版留在本机的摄影者。",
          "**尝试从 Lightroom 迁移的用户**，导入不会改动旧目录。",
          "**能接受新且变化快的软件**以及未签名安装包的人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未确认事项",
        "items": [
          "**未签名。** 一些办公电脑会完全拦截未签名安装程序。",
          "**内存与 GPU。** 文档建议 16 GB 以上，很老的显卡可能吃力。",
          "**平台差异。** Android 没有视频编辑和 Cloud 登录，Windows 不支持联机拍摄。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[darktable](/zh/power-local-llm/darktable-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "成熟的开源 RAW 流程，带智能体服务器"
          },
          {
            "应用": "[ON1 Photo RAW](/zh/power-local-llm/on1-photo-raw-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费 / 闭源",
            "主要区别": "有厂商支持的商业软件"
          },
          {
            "应用": "[Luminar Neo](/zh/power-local-llm/luminar-neo-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费 / 闭源",
            "主要区别": "以 AI 为重点的商业软件"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "仅做放大"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "RapidRAW 免费吗？",
            "a": "编辑器和内置 AI 免费，只有可选的 Cloud 服务收费。"
          },
          {
            "q": "AI 需要联网吗？",
            "a": "隐私政策称，模型下载一次后功能可离线运行。"
          },
          {
            "q": "可以用于客户项目吗？",
            "a": "代码采用 AGPL-3.0；该许可证约束软件的复制和修改，如要改动或再分发请先阅读，并确认所在单位对未签名软件的规定。"
          },
          {
            "q": "支持哪些相机？",
            "a": "RAW 解码依赖 dnglab 库，[官网](https://getrapidraw.com)提供相机列表。"
          },
          {
            "q": "RapidRAW 能自动化吗，比如用 MCP？",
            "a": "[README](https://github.com/CyberTimon/RapidRAW) 介绍了无界面的命令行批量导出，未列出 MCP 服务器。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RapidRAW 免费提供很多内容：RAW 编辑器、照片库和本地 AI 蒙版，开发者更新频繁。主要顾虑在实际使用层面：未签名、变化快、内存需求较高。整库迁移之前，请先用副本与现有软件并行试用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — 官网",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — 安装、设置与蒙版页面",
          "[README](https://github.com/CyberTimon/RapidRAW) — 功能与 AI 架构",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — 发布说明与文件",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — 2026 年 9 月 20 日生效",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — 2026 年 10 月 6 日生效",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — 关于 8 GB 电脑的用户报告",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[darktable Review](/zh/power-local-llm/darktable-review) — 开源 RAW 流程",
          "[Luminar Neo Review](/zh/power-local-llm/luminar-neo-review) — 商业 AI 修图软件",
          "[Upscayl Review](/zh/power-local-llm/upscayl-review) — 图片放大",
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
    "title": "RapidRAW مراجعة: محرر RAW مجاني بذكاء محلي",
    "seoTitle": "RapidRAW مراجعة: محرر RAW مجاني بذكاء محلي",
    "intro": "[RapidRAW](https://getrapidraw.com) محرر صور RAW مجاني برخصة AGPL-3.0 من Timon Käch لأنظمة Windows وmacOS وLinux وAndroid. الإصدار الحالي 1.7.5 (27 ديسمبر 2026). تستند هذه المراجعة إلى الموقع الرسمي والتوثيق وسياسة الخصوصية والمستودع.",
    "metaDescription": "مراجعة RapidRAW: محرر RAW مجاني مفتوح المصدر بأقنعة ذكية وإزالة تشويش وإزالة عناصر على حاسوبك. التثبيت ومتطلبات العتاد والتنبيهات.",
    "twitterDescription": "RapidRAW: تحرير RAW مجاني بأقنعة ذكية وإزالة تشويش على حاسوبك.",
    "audience": "للمصورين الذين يريدون معرفة ما إذا كان تثبيت RapidRAW مناسباً وأي ميزات الذكاء تبقى على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة RapidRAW",
    "targetKeywords": [
      "مراجعة rapidraw",
      "هل rapidraw آمن",
      "أقنعة الذكاء rapidraw",
      "سعر rapidraw cloud",
      "بديل lightroom",
      "متطلبات rapidraw"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW محرر RAW مجاني تعمل أقنعته الذكية وإزالة التشويش وإزالة العناصر على حاسوبك.** تبقى الملفات الأصلية دون تغيير ويمكن استيراد فهارس Lightroom Classic وCapture One وdarktable وdigiKam. وفق [دليل التثبيت](https://getrapidraw.com/docs/getting-started/installation) لم تُوقَّع نسخة Windows ولم توثَّق نسخة macOS لدى Apple بعد، فتوقّع تحذيراً عند أول تشغيل.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل ذكاء RapidRAW على حاسوبك؟",
        "answer": "نعم. يذكر ملف README أن الأقنعة الذكية وإزالة التشويش ومضاعفة الدقة وإزالة العناصر مدمجة ومحلية. وحده اشتراك Cloud الاختياري يعالج التعديلات التوليدية على خوادم بعيدة.",
        "bullets": [
          "نزّل من getrapidraw.com أو GitHub Releases فقط.",
          "على Windows اختر «معلومات إضافية» ثم «تشغيل على أي حال» في SmartScreen.",
          "على macOS اختر «فتح على أي حال» من الخصوصية والأمان."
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
        "label": "قبل تثبيت RapidRAW",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو RapidRAW؟",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت RapidRAW",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "نماذج الذكاء الاصطناعي المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "القيود والنقاط المفتوحة",
        "anchor": "who-should-not-use"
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
            "text": "RapidRAW محرر RAW ومكتبة صور مفتوح المصدر يستفيد من البطاقة الرسومية ولا يغيّر الملفات الأصلية."
          },
          {
            "type": "plain-terms",
            "text": "تضيف مجلدات صورك وتعدّل ملفات RAW بالمنزلقات والأقنعة الذكية ثم تصدّرها، وكل ذلك على جهازك ما لم تستخدم الأداة السحابية المدفوعة."
          }
        ],
        "items": [
          "صدر الإصدار 1.7.5 في 27 ديسمبر 2026.",
          "الأقنعة والوسم وإزالة التشويش والحذف البسيط تعمل محلياً، وتُنزَّل النماذج من Hugging Face عند أول استخدام حسب [سياسة الخصوصية](https://getrapidraw.com/privacy-policy).",
          "اشتراك Cloud اختياري بسعر $14 شهرياً ينفّذ الحذف التوليدي على خوادم بعيدة.",
          "يُنصح بذاكرة 16 GB أو أكثر وببطاقة رسوميات منفصلة.",
          "الرخصة AGPL-3.0 والمطوّر مقيم في سويسرا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُختبر عملياً: تستند هذه المراجعة إلى موقع RapidRAW وتوثيقه وسياسة خصوصيته ومستودعه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت RapidRAW",
        "content": "**تحقّق من التوقيع واستخدام الشبكة وحجم الذاكرة قبل التثبيت.**",
        "items": [
          "نسخ سطح المكتب غير موقّعة على Windows وغير موثّقة على macOS بعد، ويشرح [دليل التثبيت](https://getrapidraw.com/docs/getting-started/installation) تحذيرات Windows وmacOS.",
          "الشبكة: يسأل التطبيق GitHub عن إصدارات جديدة عند التشغيل (ويمكن إيقاف ذلك) وينزّل نماذج الذكاء عند أول استخدام.",
          "انتبه: [بلاغ مستخدم لا يزال مفتوحاً](https://github.com/CyberTimon/RapidRAW/issues/521) من ديسمبر 2025 يصف بطئاً شديداً وانهيارات على أجهزة بذاكرة 8 GB.",
          "التصوير المتصل بالكاميرا يحتاج إصداراً خاصاً ويعمل على macOS وLinux لا Windows."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "ما هو RapidRAW؟",
        "content": [
          "**RapidRAW محرر ومكتبة صور مكتوب بلغة Rust ويعالج على البطاقة الرسومية.** تُحفظ التعديلات في ملفات صغيرة بجانب كل صورة، ويقرأ فهارس Lightroom Classic وCapture One وdarktable وdigiKam دون الكتابة فيها.",
          "أضاف الإصدار 1.7.4 مكتبة صور كاملة بألبومات ذكية وكلمات مفتاحية وبحث وكشف للمكررات، وأضافت إصدارات حديثة تحرير الفيديو أيضاً."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل RapidRAW مجاناً من الموقع الرسمي.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت x64 أو ARM64](https://getrapidraw.com/download)، Windows 10 أو 11"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[صورة قرص لمعالجات Apple أو Intel](https://getrapidraw.com/download)، ‏macOS 14 أو أحدث على Apple و13 أو أحدث على Intel"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[AppImage أو deb أو rpm](https://getrapidraw.com/download)، وتُذكر أيضاً حزم Flathub وAUR"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "[APK](https://getrapidraw.com/download)، Android 7.0 أو أحدث على ARM 64-بت، وغير مدرج في Play"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "المحرر والذكاء المحلي والاستضافة الذاتية مجانية، والمدفوع فقط اشتراك Cloud الاختياري بالدولار الأمريكي بقيمة $14 شهرياً."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت RapidRAW",
        "content": [
          "**تتبع الخطوات [دليل التثبيت](https://getrapidraw.com/docs/getting-started/installation).**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من getrapidraw.com.",
          "على Windows «معلومات إضافية» ثم «تشغيل على أي حال»، وعلى macOS «فتح على أي حال».",
          "على Linux ثبّت Flatpak من Flathub أو استخدم deb أو rpm أو AppImage.",
          "أضف مجلد صور وافتح ملف RAW.",
          "شغّل قناعاً ذكياً مرة ليُنزَّل النموذج."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الذاكرة:** يُنصح بـ16 غيغابايت أو أكثر.",
          "**بطاقة الرسومات:** يُنصح ببطاقة مستقلة، وتعمل المدمجة، وقد تتعثر ما قبل 2015.",
          "**Windows:** ‏10 أو 11 (x64 أو ARM64).",
          "**macOS:** ‏14 أو أحدث على Apple و13 أو أحدث على Intel.",
          "**Linux:** ‏Ubuntu 22.04 أو مشابه مع تعريفات Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "نماذج الذكاء الاصطناعي المحلية",
        "items": [
          "**الأقنعة:** ‏SAM وBiRefNet وDepth Anything V2 وفق README.",
          "**الترميم:** إزالة تشويش ذكية ومضاعفة الدقة عبر RapidRes.",
          "**إزالة العناصر:** يُنزّل وضع Object المحلي نموذجاً بحجم 2.7 غيغابايت.",
          "**خادمك:** يمكن إرسال التعديلات التوليدية إلى ComfyUI محلي عبر RapidRAW-AI-Connector ببطاقتك."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه البنود من ملف README والتوثيق.**"
        ],
        "items": [
          "**أقنعة ذكية.** اختر العناصر أو السماء أو الوجوه أو شيئاً تكتب اسمه، ويقول [دليل الأقنعة](https://getrapidraw.com/docs/other-panels/masks) إنها تُحسب على حاسوبك.",
          "**إزالة تشويش وتكبير 2x بالذكاء.** تعمل محلياً على ملفات RAW.",
          "**إزالة العناصر.** يقدّم [الإصدار 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5) أوضاع Fast وObject (محلي بنموذج 2.7 غيغابايت) وGenerative (سحابة Cloud أو AI Connector خاص بك).",
          "**المكتبة.** ألبومات وألبومات ذكية وكلمات مفتاحية ووسوم تلقائية بنموذج محلي واستيراد الفهارس.",
          "**الأتمتة.** أداة تصدير من سطر الأوامر، واتصال بخادم ComfyUI خاص بك للتعديلات التوليدية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**صور شخصية:** حدد الوجوه أو البشرة بقناع ذكي وعدّل تلك المنطقة فقط.",
          "**صور ليلية:** طبّق إزالة التشويش الذكية على ملف RAW.",
          "**من Lightroom:** استورد الفهرس؛ يقرؤه RapidRAW دون الكتابة فيه.",
          "**دفعات:** صدّر بأداة سطر الأوامر."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**انهيار عند فتح صورة.** يقترح README اختيار محرك معالجة محدد بدل Auto أو فك RAW بالمعالج.",
          "**نافذة فارغة على Linux Wayland.** فعّل Linux Compatibility Mode.",
          "**اختلاف المظهر بعد التحديث.** في 1.7.5 يكون Match Camera مفعّلاً للملفات غير المعدّلة.",
          "**التصوير المتصل على Windows.** يعمل على macOS وLinux فقط."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية (السارية من 20 سبتمبر 2026) إن تطبيق سطح المكتب لا يرسل إلى المطوّر صوراً ولا تعديلات ولا إحصاءات استخدام.** ويتصل بـ GitHub لفحص التحديثات والإعدادات المسبقة، وبـ Hugging Face لتنزيل النماذج.",
          "عند استخدام RapidRAW Cloud يُرفع جزء مقتطع حول المنطقة المقنّعة مع القناع ويعالجه مزوّدو ذكاء خارجيون، ولا يُرسل ملف RAW كاملاً حسب السياسة. ويوقف خيار «دون ذكاء» أدوات الذكاء."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون الباحثون عن محرر RAW مجاني وسريع** بأقنعة ذكية تبقى على أجهزتهم.",
          "**مستخدمو Lightroom الذين يجرّبون الانتقال**، فالاستيراد لا يمس الفهرس القديم.",
          "**من يقبل تطبيقاً حديثاً سريع التغيّر** ومثبّتاً غير موقّع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**إصدارات غير موقّعة.** بعض حواسيب العمل تمنع المثبّتات غير الموقّعة كلياً.",
          "**الذاكرة والبطاقة.** يوصي التوثيق بـ 16 GB أو أكثر، وقد تعاني البطاقات القديمة جداً.",
          "**فروق المنصات.** نسخة Android بلا تحرير فيديو ولا تسجيل دخول Cloud، ولا تصوير متصل على Windows."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[darktable](/ar/power-local-llm/darktable-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "سير عمل RAW مفتوح وناضج بخادم للوكلاء"
          },
          {
            "التطبيق": "[ON1 Photo RAW](/ar/power-local-llm/on1-photo-raw-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "محرر تجاري بدعم من الشركة"
          },
          {
            "التطبيق": "[Luminar Neo](/ar/power-local-llm/luminar-neo-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "محرر تجاري يركّز على الذكاء"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "للتكبير فقط"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل RapidRAW مجاني؟",
            "a": "نعم للمحرر وذكائه المدمج، والمدفوع فقط خدمة Cloud الاختيارية."
          },
          {
            "q": "هل يحتاج الذكاء إلى الإنترنت؟",
            "a": "بعد تنزيل النموذج تقول سياسة الخصوصية إن الميزات تعمل دون اتصال."
          },
          {
            "q": "هل أستخدمه في أعمال العملاء؟",
            "a": "الشيفرة برخصة AGPL-3.0 التي تنظّم نسخ البرنامج وتعديله، فاقرأها قبل التعديل أو إعادة التوزيع، وراجع أيضاً قواعدكم بشأن البرامج غير الموقّعة."
          },
          {
            "q": "ما الكاميرات المدعومة؟",
            "a": "يعتمد فك RAW على مكتبة dnglab، وفي [الموقع الرسمي](https://getrapidraw.com) قائمة بالكاميرات."
          },
          {
            "q": "هل يمكن أتمتة RapidRAW مثلاً عبر MCP؟",
            "a": "يصف [ملف README](https://github.com/CyberTimon/RapidRAW) تصديراً دفعياً من سطر الأوامر دون واجهة، ولا يذكر خادم MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم RapidRAW الكثير مجاناً: محرر RAW ومكتبة وأقنعة ذكية محلية، ومطوّر يصدر نسخاً كثيرة. التحفّظ الأساسي عملي: إصدارات غير موقّعة وتغيّر متكرر وحاجة أعلى للذاكرة. جرّبه على نسخ إلى جانب محررك الحالي قبل نقل الأرشيف كله."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — الموقع الرسمي",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — صفحات التثبيت والإعدادات والأقنعة",
          "[README](https://github.com/CyberTimon/RapidRAW) — الميزات وتصميم الذكاء",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — ملاحظات الإصدار والملفات",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — سارية من 20 سبتمبر 2026",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — سارية من 6 أكتوبر 2026",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — بلاغ عن أجهزة 8 GB",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[darktable Review](/ar/power-local-llm/darktable-review) — سير عمل RAW مفتوح المصدر",
          "[Luminar Neo Review](/ar/power-local-llm/luminar-neo-review) — محرر صور تجاري بالذكاء",
          "[Upscayl Review](/ar/power-local-llm/upscayl-review) — تكبير الصور",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "title": "RapidRAW 리뷰: 로컬 AI를 갖춘 무료 RAW 편집기",
    "seoTitle": "RapidRAW 리뷰: 로컬 AI를 갖춘 무료 RAW 편집기",
    "intro": "[RapidRAW](https://getrapidraw.com)는 Timon Käch가 만든 AGPL-3.0 무료 RAW 편집기로 Windows, macOS, Linux, Android를 지원합니다. 현재 버전은 1.7.5(2026년 12월 27일)입니다. 이 리뷰는 공식 사이트, 문서, 개인정보 처리방침, 저장소를 바탕으로 합니다.",
    "metaDescription": "RapidRAW 리뷰: AI 마스크, 노이즈 제거, 객체 제거가 내 컴퓨터에서 도는 무료 오픈소스 RAW 편집기. 설치 순서와 하드웨어.",
    "twitterDescription": "RapidRAW: AI 마스크와 노이즈 제거가 내 컴퓨터에서 도는 무료 RAW 편집기.",
    "audience": "RapidRAW를 설치해도 되는지, 어떤 AI 기능이 내 컴퓨터 안에서 끝나는지 알고 싶은 사진가를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidRAW 리뷰",
    "targetKeywords": [
      "rapidraw 리뷰",
      "rapidraw 안전",
      "rapidraw AI 마스크",
      "rapidraw cloud 가격",
      "rapidraw 라이트룸 대안",
      "rapidraw 시스템 요구사항"
    ],
    "current_models_mentioned": [
      "SAM",
      "BiRefNet",
      "Depth Anything V2",
      "LaMa"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**RapidRAW는 AI 마스크, 노이즈 제거, 객체 제거가 내 컴퓨터에서 실행되는 무료 RAW 편집기입니다.** 원본 파일은 바뀌지 않으며 Lightroom Classic, Capture One, darktable, digiKam 카탈로그를 가져올 수 있습니다. [설치 안내](https://getrapidraw.com/docs/getting-started/installation)에 따르면 Windows 빌드는 아직 서명되지 않았고 macOS 빌드는 공증 전이라 첫 실행 때 경고가 뜹니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "RapidRAW의 AI는 내 컴퓨터에서 도나요?",
        "answer": "네. README는 AI 마스크, 노이즈 제거, 2배 초해상도, 객체 제거를 내장 로컬 기능으로 소개합니다. 생성형 편집을 원격 서버에서 처리하는 것은 선택형 Cloud 구독뿐입니다.",
        "bullets": [
          "getrapidraw.com이나 GitHub Releases에서만 받으세요.",
          "Windows SmartScreen에서는 \"추가 정보\" 후 \"실행\"을 누릅니다.",
          "macOS는 개인정보 보호 및 보안에서 \"그래도 열기\"를 선택합니다."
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
        "label": "RapidRAW 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidRAW란 무엇입니까?",
        "anchor": "what-is-rapidraw"
      },
      {
        "label": "내려받기",
        "anchor": "get-it"
      },
      {
        "label": "RapidRAW 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 AI 모델",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
        "label": "함께 읽기",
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
            "text": "RapidRAW는 원본을 바꾸지 않는, GPU 가속 오픈 소스 RAW 편집기 겸 사진 라이브러리입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진 폴더를 추가하고 슬라이더와 AI 마스크로 RAW를 보정해 내보냅니다. 유료 클라우드 도구를 쓰지 않는 한 모두 내 컴퓨터에서 처리됩니다."
          }
        ],
        "items": [
          "1.7.5는 2026년 12월 27일에 출시됐습니다.",
          "마스크, 태그, 노이즈 제거, 기본 제거는 로컬에서 실행되며 [개인정보처리방침](https://getrapidraw.com/privacy-policy)에 따르면 모델은 처음 쓸 때 Hugging Face에서 받습니다.",
          "선택형 Cloud 구독(월 $14)은 생성형 제거를 원격 서버에서 처리합니다.",
          "메모리 16 GB 이상과 전용 그래픽 카드를 권장합니다.",
          "라이선스는 AGPL-3.0이며 개발자는 스위스에 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보고 쓴 글이 아닙니다. RapidRAW 웹사이트, 문서, 개인정보 처리방침, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RapidRAW 설치 전에 확인할 것",
        "content": "**설치 전에 서명 상태, 네트워크 사용, 메모리 용량을 확인하십시오.**",
        "items": [
          "데스크톱 빌드는 Windows 서명과 macOS 공증이 아직 없으며 [설치 안내](https://getrapidraw.com/docs/getting-started/installation)에 Windows와 macOS 경고 대처법이 있습니다.",
          "네트워크: 시작할 때 GitHub에서 새 버전을 확인하고(끌 수 있음), AI 모델은 처음 사용할 때 내려받습니다.",
          "주의: 2025년 12월에 올라와 아직 열려 있는 [사용자 보고](https://github.com/CyberTimon/RapidRAW/issues/521)는 RAM 8 GB 컴퓨터에서 매우 느리고 종료된다고 설명합니다.",
          "테더링 촬영은 별도 빌드가 필요하며 macOS와 Linux용이고 Windows는 지원하지 않습니다."
        ]
      },
      "overview": {
        "id": "what-is-rapidraw",
        "title": "RapidRAW란 무엇입니까?",
        "content": [
          "**RapidRAW는 Rust로 만든, GPU에서 처리하는 사진 편집기 겸 라이브러리입니다.** 편집 내용은 사진 옆의 작은 보조 파일에 저장됩니다. Lightroom Classic, Capture One, darktable, digiKam 카탈로그를 기록 없이 읽어 옵니다.",
          "1.7.4에는 스마트 앨범, 키워드, 검색, 중복 찾기를 갖춘 사진 라이브러리가 추가되었습니다. 최근 버전에는 동영상 편집도 들어왔습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**RapidRAW는 공식 사이트에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[x64 또는 ARM64 설치 프로그램](https://getrapidraw.com/download), Windows 10 또는 11"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Apple 실리콘 또는 Intel용 디스크 이미지](https://getrapidraw.com/download), Apple 실리콘은 macOS 14 이상, Intel은 13 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "[AppImage, deb, rpm](https://getrapidraw.com/download). Flathub와 AUR 패키지도 안내됩니다"
          },
          {
            "항목": "Android",
            "받는 방법": "[APK](https://getrapidraw.com/download), 64비트 ARM의 Android 7.0 이상. Play 스토어에는 없습니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[getrapidraw.com](https://getrapidraw.com)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[getrapidraw.com/privacy-policy](https://getrapidraw.com/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[CyberTimon/RapidRAW](https://github.com/CyberTimon/RapidRAW)"
          }
        ],
        "note": "편집기, 로컬 AI, 자체 호스팅은 무료입니다. 유료는 선택형 Cloud 구독(월 $14, 미국 달러 청구)뿐입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "RapidRAW 설치 방법",
        "content": [
          "**[설치 안내](https://getrapidraw.com/docs/getting-started/installation)를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "getrapidraw.com에서 운영체제에 맞는 설치 파일을 받습니다.",
          "Windows는 \"추가 정보\" 후 \"실행\", macOS는 \"그래도 열기\".",
          "Linux는 Flathub의 Flatpak 또는 deb, rpm, AppImage를 씁니다.",
          "사진 폴더를 추가하고 RAW 파일을 엽니다.",
          "AI 마스크를 한 번 실행해 모델을 받습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**메모리:** 16GB 이상 권장.",
          "**GPU:** 외장 GPU 권장. 내장도 동작하며 2015년 이전 GPU는 불안정할 수 있습니다.",
          "**Windows:** 10 또는 11(x64, ARM64).",
          "**macOS:** Apple 실리콘 14 이상, Intel 13 이상.",
          "**Linux:** Ubuntu 22.04급과 Vulkan 드라이버."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 AI 모델",
        "items": [
          "**마스크:** README에 따르면 SAM, BiRefNet, Depth Anything V2.",
          "**복원:** AI 노이즈 제거와 2배 초해상도 RapidRes.",
          "**객체 제거:** 로컬 Object 모드는 2.7GB 모델을 받습니다.",
          "**자체 서버:** 생성형 편집은 RapidRAW-AI-Connector로 로컬 ComfyUI에 보낼 수 있으며 GPU가 필요합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**다음 항목은 README와 문서에서 가져왔습니다.**"
        ],
        "items": [
          "**AI 마스크.** 피사체, 하늘, 얼굴, 입력한 물체 이름으로 선택합니다. [마스크 안내](https://getrapidraw.com/docs/other-panels/masks)에 따르면 계산은 내 컴퓨터에서 합니다.",
          "**AI 노이즈 제거와 2배 확대.** RAW 파일을 로컬에서 처리합니다.",
          "**객체 제거.** [1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)는 Fast, Object(로컬, 2.7GB 모델), Generative(Cloud 또는 자체 AI Connector) 모드를 제공합니다.",
          "**라이브러리.** 앨범, 스마트 앨범, 키워드, 로컬 모델 자동 태그, 카탈로그 가져오기.",
          "**자동화.** 명령줄 내보내기 도구와 자체 ComfyUI 서버 연결로 생성형 편집을 할 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**인물:** AI 마스크로 얼굴이나 피부를 선택해 그 부분만 조정.",
          "**야경:** RAW에 AI 노이즈 제거 적용.",
          "**Lightroom에서 이전:** 카탈로그를 가져옵니다. 원본 카탈로그에는 쓰지 않습니다.",
          "**일괄:** 명령줄 도구로 내보내기."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**이미지를 열면 종료.** README는 처리 백엔드를 Auto 대신 특정 항목으로 바꾸거나 RAW 디코딩을 CPU로 두라고 안내합니다.",
          "**Linux Wayland에서 빈 창.** Linux Compatibility Mode를 켭니다.",
          "**업데이트 후 색감 변화.** 1.7.5에서는 편집하지 않은 RAW에 Match Camera가 기본으로 켜집니다.",
          "**Windows 테더링.** macOS와 Linux에서만 됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보처리방침(2026년 9월 20일 시행)에 따르면 데스크톱 앱은 개발자에게 사진, 편집 내용, 사용 통계를 보내지 않습니다.** 업데이트 확인과 프리셋에는 GitHub, 모델 다운로드에는 Hugging Face에 접속합니다.",
          "RapidRAW Cloud를 쓰면 마스크 영역 주변의 잘라낸 이미지와 마스크가 업로드되어 외부 AI 업체가 처리합니다. 방침은 RAW 전체 파일은 보내지 않는다고 밝힙니다. AI 없음 설정으로 AI 도구를 끌 수 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**무료이며 빠른 RAW 편집기를 원하고** AI 마스크를 내 컴퓨터에 두고 싶은 사진가.",
          "**Lightroom에서 옮겨 보려는 분**. 가져오기는 기존 카탈로그를 건드리지 않습니다.",
          "**새롭고 빠르게 바뀌는 앱**과 서명 없는 설치 파일을 감수할 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**서명 없음.** 일부 업무용 컴퓨터는 서명 없는 설치 프로그램을 완전히 차단합니다.",
          "**메모리와 GPU.** 문서는 16 GB 이상을 권장하며 아주 오래된 그래픽 카드는 버거울 수 있습니다.",
          "**플랫폼 차이.** Android는 동영상 편집과 Cloud 로그인이 없고 Windows는 테더링이 안 됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[darktable](/ko/power-local-llm/darktable-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "검증된 오픈 소스 RAW 워크플로, 에이전트 서버 제공"
          },
          {
            "앱": "[ON1 Photo RAW](/ko/power-local-llm/on1-photo-raw-review)",
            "지원 환경": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "핵심 차이": "제조사 지원이 있는 상용 편집기"
          },
          {
            "앱": "[Luminar Neo](/ko/power-local-llm/luminar-neo-review)",
            "지원 환경": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "핵심 차이": "AI 중심의 상용 편집기"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "확대 전용"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "RapidRAW는 무료입니까?",
            "a": "편집기와 내장 AI는 무료이며 선택형 Cloud 서비스만 유료입니다."
          },
          {
            "q": "AI에 인터넷이 필요합니까?",
            "a": "모델을 한 번 받으면 오프라인에서 동작한다고 개인정보처리방침에 나와 있습니다."
          },
          {
            "q": "한국어를 지원합니까?",
            "a": "README의 지원 언어 목록에 한국어가 있습니다. 번역 완성도는 확인하지 않았습니다."
          },
          {
            "q": "어떤 카메라를 지원합니까?",
            "a": "RAW 해석은 dnglab 라이브러리를 사용하며 [공식 사이트](https://getrapidraw.com)의 카메라 목록에서 확인하십시오."
          },
          {
            "q": "RapidRAW를 MCP 등으로 자동화할 수 있나요?",
            "a": "[README](https://github.com/CyberTimon/RapidRAW)는 화면 없는 명령줄 일괄 내보내기를 설명하며 MCP 서버는 나열하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "RapidRAW는 RAW 편집기, 라이브러리, 로컬 AI 마스크를 무료로 제공하고 개발자가 자주 업데이트합니다. 주의점은 실용적인 부분입니다. 서명 없는 빌드, 잦은 변화, 높은 메모리 요구량입니다. 보관 사진 전체를 옮기기 전에 사본으로 기존 편집기와 함께 써 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[getrapidraw.com](https://getrapidraw.com) — 공식 사이트",
          "[getrapidraw.com/docs](https://getrapidraw.com/docs/getting-started/installation) — 설치·설정·마스크 문서",
          "[README](https://github.com/CyberTimon/RapidRAW) — 기능과 AI 구성",
          "[RapidRAW 1.7.4](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.4) — 릴리스 노트와 파일",
          "[Privacy policy](https://getrapidraw.com/privacy-policy) — 2026년 9월 20일 시행",
          "[Terms of service](https://getrapidraw.com/terms-of-service) — 2026년 10월 6일 시행",
          "[Issue #521](https://github.com/CyberTimon/RapidRAW/issues/521) — 8 GB 컴퓨터에 관한 사용자 보고",
          "[Release 1.7.5](https://github.com/CyberTimon/RapidRAW/releases/tag/v1.7.5)",
          "[Installation guide](https://getrapidraw.com/docs/getting-started/installation)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[darktable Review](/ko/power-local-llm/darktable-review) — 오픈 소스 RAW 워크플로",
          "[Luminar Neo Review](/ko/power-local-llm/luminar-neo-review) — 상용 AI 사진 편집기",
          "[Upscayl Review](/ko/power-local-llm/upscayl-review) — 이미지 확대",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
