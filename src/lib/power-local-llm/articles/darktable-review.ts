// darktable Review
// Slug: darktable-review
// Companion to: rapidraw-review, digikam-review, on1-photo-raw-review, upscayl-review
// Sources (all read 2026-12-25, no hands-on testing): darktable.org (home, about, install, FAQ, contact), the 5.8.0 release notes,
// docs.darktable.org (AI overview, GPU acceleration, performance), src/mcp/README.md and dt_bridge.c at release-5.8.0,
// the darktable-5.8.x RELEASE_NOTES.md and GitHub issue 23433. Free software: no prices to localise.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://www.darktable.org",
    "nugget": {
      "angle": "private local AI in a free RAW editor",
      "fact": "darktable 5.8.0 runs AI masks, denoise and upscaling on your own computer with no cloud component or telemetry, according to its manual.",
      "sourceUrl": "https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable Review: Free RAW Editor With Private Local AI",
    "seoTitle": "darktable Review: Free RAW Editor With Private Local AI",
    "intro": "[darktable](https://www.darktable.org) is a free, GPL-3.0 photo workflow application and RAW developer for Mac, Windows and Linux. Version 5.8.0 (21 December 2026) has opt-in AI tools that run on your computer and a new server that lets an AI agent drive the editor. This review is based on the project's own site, manual, source and issue tracker, read on 25 December 2026.",
    "metaDescription": "darktable 5.8.0 is a free, open-source RAW editor with opt-in AI that runs on your computer. Safety, setup, GPU support and the new MCP server.",
    "twitterDescription": "darktable 5.8.0: free RAW editor with opt-in AI masks, denoise and upscaling on your own computer. Safety, setup and MCP server.",
    "audience": "Photographers considering darktable, especially those who want to use its local AI tools or connect an AI agent to their photo library.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "darktable review",
    "targetKeywords": [
      "darktable review",
      "darktable AI features",
      "darktable MCP server",
      "darktable 5.8",
      "darktable Lightroom alternative",
      "darktable AI denoise"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable gives you AI masks, noise removal and upscaling in a free RAW editor, running on your own computer with no cloud component or telemetry, according to its manual.** The AI tools are off until you enable them. If you let an AI agent control darktable, work on copies and see the open export report below.",
    "quickAnswerTop": {
      "en": {
        "question": "Is darktable safe to download and use?",
        "answer": "darktable is GPL-3.0 open-source software downloaded from the project's [install page](https://www.darktable.org/install/), and the manual says its AI runs locally with no cloud inference or analytics. The project says its Windows builds are not signed with a trusted certificate, so Windows may warn you. Back up your library before upgrading.",
        "bullets": [
          "Download from the official install page or your distribution.",
          "Back up your library and sidecar files before moving to 5.8.",
          "For AI agents, use a copy of your photos: an [export report](https://github.com/darktable-org/darktable/issues/23433) is open."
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
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Setup",
        "anchor": "setup"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "AI Models",
        "anchor": "local-models"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "who-should-not-use"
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
            "text": "darktable is a free, open-source application that organises RAW photos and develops them without changing the original file."
          },
          {
            "type": "plain-terms",
            "text": "You sort and edit camera RAW files on your own computer, and you can switch on AI helpers for masks, noise removal and upscaling."
          }
        ],
        "items": [
          "Version 5.8.0 was released on 21 December 2026; the latest commit on the main branch read is from 31 December 2026.",
          "AI tools are opt-in and, per the [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), have no cloud component or telemetry.",
          "The 5.8.0 release adds darktable-mcp, which lets an AI agent develop images over the Model Context Protocol.",
          "Official builds: Windows installers, Apple Silicon disk image and Linux AppImages.",
          "License GPL-3.0, free of charge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the darktable website, manual, source code and issue tracker read on 25 December 2026. PromptQuorum has not installed, run or benchmarked darktable."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**darktable is a free download from the project's install page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Installer for x64 or ARM64](https://www.darktable.org/install/)"
          },
          {
            "Option": "Mac",
            "How to get it": "[Disk image for Apple Silicon](https://www.darktable.org/install/), macOS 13.5 or later"
          },
          {
            "Option": "Linux",
            "How to get it": "[AppImage for x86_64 or aarch64](https://www.darktable.org/install/), or your distribution's package"
          },
          {
            "Option": "Website",
            "How to get it": "[darktable.org](https://www.darktable.org)"
          },
          {
            "Option": "Source code",
            "How to get it": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "The FAQ says there is no current official build for Intel Macs; the last one was 5.6.1. Distribution packages may ship without the AI features, while the official builds include them. No separate privacy policy page was found on the website."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install darktable",
        "content": "**Check the agent access, the platform limits and the upgrade step before you install.**",
        "items": [
          "Connecting an AI agent: the [report on the export tool](https://github.com/darktable-org/darktable/issues/23433), opened on 9 December 2026, says it can replace existing files. It was still open on 1 January 2027, with a [fix in an open pull request](https://github.com/darktable-org/darktable/pull/23647).",
          "Known gap: the project's release notes for the 5.8 maintenance branch say the macOS bundle lacked the darktable-mcp program.",
          "Be careful: per the [FAQ](https://www.darktable.org/about/faq/), Windows builds are not signed with a trusted certificate, and the [install page](https://www.darktable.org/install/) describes macOS security warnings.",
          "Upgrading: the release notes say a library and configuration from 5.8 can no longer be used with 5.6 or earlier, so back up first."
        ],
        "note": "Read on 25 December 2026. Issues and release notes change; check them again before you install."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "What Is darktable?",
        "content": [
          "**darktable combines a digital \"lighttable\" for sorting photos with a \"darkroom\" for developing RAW files.** Edits are non-destructive, which the project says means the original image is never modified. It also supports tethered shooting.",
          "The AI part uses small task-specific models for object masks, RGB and RAW noise removal and 2x or 4x upscaling. The project states that it does not generate new picture content. Models are downloaded when you ask for them in the preferences, and the [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) says images are not sent off the device."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up darktable",
        "content": [
          "**Download from the install page, import a folder, then switch AI on if you want it.**"
        ],
        "numberedItems": [
          "Download the installer, disk image or AppImage from the [install page](https://www.darktable.org/install/).",
          "Upgrading from 5.6 or earlier: back up your library and configuration first.",
          "Start darktable and import a folder with the import module in the lighttable.",
          "Open a photo in the darkroom to develop it.",
          "To use AI, enable it in the preferences; it is off in a fresh install.",
          "Download the recommended models with the download default button."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These items come from the release notes and the manual.**"
        ],
        "items": [
          "**AI object masks.** Click a subject and a model such as SAM 2.1 or SegNext builds the mask.",
          "**Neural restore.** Denoise RGB or RAW files and upscale images, with batch processing.",
          "**MCP server.** Per the [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), it defaults to a throwaway in-memory library unless you point it at your own, and has a read-only flag for library changes.",
          "**New in 5.8.0.** Film simulation, saturation curve and contrast and texture modules, printing on Windows and HDR display support on macOS and Wayland.",
          "**Hardware acceleration.** OpenCL for editing; for AI, the [GPU page](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) says Windows uses DirectML, macOS CoreML and Linux runs on the CPU unless you install a GPU runtime."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local AI Models and Hardware",
        "content": [
          "**The AI runs on your CPU or GPU with small task models, per the manual.**"
        ],
        "columns": [
          "Task",
          "What it does",
          "Documented note"
        ],
        "rows": [
          {
            "Task": "Object mask",
            "What it does": "Click a subject to build a mask",
            "Documented note": "Models such as SAM 2.1, SegNext"
          },
          {
            "Task": "Denoise",
            "What it does": "Removes noise from RGB images",
            "Documented note": "Alternative to classic denoise"
          },
          {
            "Task": "RAW denoise",
            "What it does": "Denoise and demosaic in one pass",
            "Documented note": "Saves a LinearRaw DNG"
          },
          {
            "Task": "Upscale",
            "What it does": "2x or 4x super-resolution",
            "Documented note": "For small or cropped images"
          }
        ],
        "note": "Acceleration per the [GPU page](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/): Windows uses DirectML, macOS CoreML, and Linux uses the CPU unless you install a GPU runtime. No RAM minimum is stated."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Mask a subject.** Click it with the AI object mask and edit only that area.",
          "**Clean up a high-ISO RAW file.** Run RAW denoise; the result is saved as a new DNG and imported.",
          "**Enlarge a crop.** Upscale a small or cropped image 2x or 4x in neural restore.",
          "**Let an agent preview edits.** darktable-mcp defaults to a throwaway in-memory library, per its README."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the manual, AI runs only when you trigger it, on your own CPU or GPU, with no cloud inference and no analytics.** darktable does contact the model repository to look for newer versions of installed models; you can turn that automatic check off.",
          "An MCP server is different: the agent you connect may be a cloud service, and what the server returns, such as previews and metadata, can then reach that service. That depends on the agent, not on darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These statements are the project's own."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Photographers who want a free, local RAW workflow** and are willing to learn a module-based editor.",
          "**People who want AI denoise or masking** without uploading images.",
          "**Tinkerers** who want to script or automate developing and can isolate an agent from their originals."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "**Learning curve and compatibility.** The FAQ says darktable is not a direct replacement for Lightroom and that editing results cannot be carried over from other programs.",
          "**AI quality and speed.** The manual says results vary and that denoise and upscale are much slower on the CPU.",
          "**Fix status.** The export report was open on 1 January 2027; a [pull request](https://github.com/darktable-org/darktable/pull/23647) that says it fixes it had not been merged.",
          "**Documentation.** The release notes say the manual is not yet complete for 5.8."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Upgrading without a backup.** A library from 5.8 can no longer be used with 5.6 or earlier.",
          "**Missing AI tab.** Third-party packages may be built without AI; use an official build.",
          "**Slow AI on Linux.** The bundled runtime is CPU-only until you install a GPU runtime.",
          "**Expecting Lightroom edits to carry over.** The FAQ says edits from other programs cannot be imported properly.",
          "**Renaming files outside darktable.** The FAQ says to remove them from the library first, then re-import.",
          "**Pointing an agent at your only copies.** The export report above is open; use copies."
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
            "App": "[RapidRAW](/power-local-llm/rapidraw-review)",
            "Platforms": "Mac, Windows, Linux, Android",
            "Price / license": "Free core, paid cloud / AGPL-3.0",
            "Key difference": "A newer RAW editor with built-in AI masks"
          },
          {
            "App": "[digiKam](/power-local-llm/digikam-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-2.0-or-later",
            "Key difference": "Stronger focus on organising large photo collections"
          },
          {
            "App": "[ON1 Photo RAW](/power-local-llm/on1-photo-raw-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Commercial editor with vendor support"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Upscaling only, not a RAW workflow"
          }
        ],
        "note": "Compare current terms on each page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is darktable safe to download and install?",
            "a": "It is open-source software under GPL-3.0, offered on the project's install page, and the manual says its AI sends nothing about your images off the device. The Windows builds are not signed with a trusted certificate and macOS may show a security warning, per the project's FAQ and install page."
          },
          {
            "q": "Is darktable really free?",
            "a": "Yes. It is released under the GPL version 3 and the project offers no paid plan on the pages we read."
          },
          {
            "q": "Does it need a graphics card?",
            "a": "No card is required by the pages we read; a GPU speeds up processing, and the manual strongly recommends a GPU runtime if you use AI denoise or upscaling often."
          },
          {
            "q": "Can I turn the agent server off?",
            "a": "It is a separate program that an AI tool has to start; nothing on the pages we read says the desktop application runs it by itself."
          },
          {
            "q": "Does darktable work offline?",
            "a": "The editor works on local files. AI models have to be downloaded once before those tools can be used."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "darktable is an actively developed, free RAW workflow with a clearly documented, opt-in local AI design. Its weak spot right now is the young agent server: with an open report about overwriting files, we would only connect it to copies until a fix is confirmed. Photographers who do not need agents can treat that as a side issue, but should back up before moving to 5.8."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[darktable.org](https://www.darktable.org) — project site, read 25 December 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — downloads and macOS notes",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — release notes",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — AI features",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — server options",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — open report",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Mac and signing answers",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — AI GPU acceleration",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — AI preferences",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — open fix pull request"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[RapidRAW Review](/power-local-llm/rapidraw-review) — the closest free alternative",
          "[digiKam Review](/power-local-llm/digikam-review) — photo management and tagging",
          "[Upscayl Review](/power-local-llm/upscayl-review) — image upscaling",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "darktable Review: Free RAW Editor With Private Local AI",
      "description": "darktable 5.8.0 is a free, open-source RAW editor with opt-in AI that runs on your computer. Safety, setup, GPU support and the new MCP server.",
      "url": "https://www.promptquorum.com/power-local-llm/darktable-review",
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
        "audienceType": "Photographers evaluating a free RAW editor"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "darktable"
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
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/darktable-review"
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
          "name": "darktable Review",
          "item": "https://www.promptquorum.com/power-local-llm/darktable-review"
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
    "title": "darktable im Check: kostenloser RAW-Editor mit lokaler KI",
    "seoTitle": "darktable im Check: kostenloser RAW-Editor mit lokaler KI",
    "intro": "[darktable](https://www.darktable.org) ist eine kostenlose Foto-Workflow-Anwendung und RAW-Entwickler unter GPL-3.0 für Mac, Windows und Linux. Version 5.8.0 (21. Dezember 2026) bringt zuschaltbare KI-Werkzeuge, die auf Ihrem Rechner laufen, und einen neuen Server, über den ein KI-Agent den Editor steuern kann. Grundlage sind Website, Handbuch, Quellcode und Fehlerverfolgung des Projekts, gelesen am 25. Dezember 2026.",
    "metaDescription": "darktable 5.8.0 ist ein kostenloser Open-Source-RAW-Editor mit zuschaltbarer KI auf Ihrem Rechner. Sicherheit, Einrichtung, GPU und der MCP-Server.",
    "twitterDescription": "darktable 5.8.0: kostenloser RAW-Editor mit KI-Masken, Entrauschen und Hochskalieren auf dem eigenen Rechner. Sicherheit und Einrichtung.",
    "audience": "Für Fotografinnen und Fotografen, die darktable erwägen, besonders wenn sie die lokalen KI-Werkzeuge nutzen oder einen KI-Agenten an ihre Fotobibliothek anbinden wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "darktable Test",
    "targetKeywords": [
      "darktable test",
      "darktable ki funktionen",
      "darktable mcp server",
      "darktable 5.8",
      "darktable lightroom alternative",
      "darktable entrauschen ki"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable bietet KI-Masken, Rauschentfernung und Hochskalieren in einem kostenlosen RAW-Editor, der laut Handbuch alles auf Ihrem Rechner ausführt, ohne Cloud und ohne Telemetrie.** Die KI-Werkzeuge sind aus, bis Sie sie aktivieren. Wenn ein KI-Agent darktable steuern soll, arbeiten Sie mit Kopien und lesen Sie den offenen Exportbericht unten.",
    "quickAnswerTop": {
      "de": {
        "question": "Ist darktable sicher zum Herunterladen und Nutzen?",
        "answer": "darktable ist Open-Source-Software unter GPL-3.0 von der [Installationsseite](https://www.darktable.org/install/) des Projekts, und laut Handbuch läuft die KI lokal, ohne Cloud-Inferenz und ohne Analyse. Die Windows-Builds sind laut Projekt nicht mit einem vertrauenswürdigen Zertifikat signiert, Windows kann also warnen. Sichern Sie vor einem Upgrade Ihre Bibliothek.",
        "bullets": [
          "Laden Sie von der offiziellen Installationsseite oder Ihrer Distribution.",
          "Sichern Sie Bibliothek und Begleitdateien vor dem Wechsel auf 5.8.",
          "Für KI-Agenten eine Kopie Ihrer Fotos nutzen: Ein [Exportbericht](https://github.com/darktable-org/darktable/issues/23433) ist offen."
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
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Bevor Sie darktable installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "KI-Modelle",
        "anchor": "local-models"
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
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "darktable ist eine kostenlose Open-Source-Anwendung, die RAW-Fotos verwaltet und entwickelt, ohne die Originaldatei zu verändern."
          },
          {
            "type": "plain-terms",
            "text": "Sie sortieren und bearbeiten Kamera-RAW-Dateien auf dem eigenen Rechner und können KI-Helfer für Masken, Entrauschen und Hochskalieren zuschalten."
          }
        ],
        "items": [
          "Version 5.8.0 erschien am 21. Dezember 2026; der zuletzt gelesene Commit im Hauptzweig stammt vom 31. Dezember 2026.",
          "Die KI ist zuschaltbar und hat laut [Handbuch](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) weder Cloud-Anteil noch Telemetrie.",
          "Neu in 5.8.0 ist darktable-mcp, mit dem ein KI-Agent über das Model Context Protocol Bilder entwickeln kann.",
          "Offizielle Builds: Windows-Installer, Disk-Image für Apple Silicon und AppImages für Linux.",
          "Lizenz GPL-3.0, kostenlos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Website, Handbuch, Quellcode und Issue-Tracker von darktable, gelesen am 25. Dezember 2026. PromptQuorum hat darktable nicht installiert, ausgeführt oder vermessen."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**darktable laden Sie kostenlos von der Installationsseite des Projekts.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[Installer für x64 oder ARM64](https://www.darktable.org/install/)"
          },
          {
            "Option": "Mac",
            "So erhalten Sie es": "[Disk-Image für Apple Silicon](https://www.darktable.org/install/), ab macOS 13.5"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[AppImage für x86_64 oder aarch64](https://www.darktable.org/install/) oder das Paket Ihrer Distribution"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[darktable.org](https://www.darktable.org)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "Laut FAQ gibt es derzeit keinen offiziellen Build für Intel-Macs; der letzte war 5.6.1. Distributionspakete können ohne KI-Funktionen ausgeliefert werden, die offiziellen Builds enthalten sie. Eine eigene Datenschutzseite haben wir auf der Website nicht gefunden."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie darktable installieren",
        "content": "**Prüfen Sie vor der Installation den Agentenzugriff, die Plattformgrenzen und den Umstiegsschritt.**",
        "items": [
          "KI-Agent anbinden: Der [Bericht zum Export-Werkzeug](https://github.com/darktable-org/darktable/issues/23433) vom 9. Dezember 2026 sagt, es könne vorhandene Dateien ersetzen. Am 1. Januar 2027 war er noch offen, mit einer [Korrektur in einem offenen Pull Request](https://github.com/darktable-org/darktable/pull/23647).",
          "Bekannte Lücke: Laut den Versionshinweisen des 5.8-Wartungszweigs fehlte im macOS-Paket das Programm darktable-mcp.",
          "Vorsicht: Laut [FAQ](https://www.darktable.org/about/faq/) sind die Windows-Builds nicht mit einem vertrauenswürdigen Zertifikat signiert, und die [Installationsseite](https://www.darktable.org/install/) beschreibt Sicherheitswarnungen unter macOS.",
          "Umstieg: Laut Versionshinweisen lassen sich Bibliothek und Einstellungen nach 5.8 nicht mehr mit 5.6 oder älter nutzen, also vorher sichern."
        ],
        "note": "Gelesen am 25. Dezember 2026. Issues und Versionshinweise ändern sich; prüfen Sie sie vor der Installation erneut."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "Was ist darktable?",
        "content": [
          "**darktable verbindet einen digitalen Leuchttisch zum Sortieren mit einer Dunkelkammer zum Entwickeln von RAW-Dateien.** Die Bearbeitung ist nicht destruktiv; laut Projekt wird das Original nie verändert. Auch Tethering wird unterstützt.",
          "Der KI-Teil nutzt kleine Spezialmodelle für Objektmasken, Entrauschen von RGB- und RAW-Daten und 2- oder 4-faches Hochskalieren. Laut Projekt erzeugt er keine neuen Bildinhalte. Modelle werden geladen, wenn Sie das in den Einstellungen anfordern; laut [Handbuch](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) verlassen die Bilder das Gerät nicht."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "darktable einrichten",
        "content": [
          "**Von der Installationsseite laden, Ordner importieren und bei Bedarf die KI einschalten.**"
        ],
        "numberedItems": [
          "Installer, Disk-Image oder AppImage von der [Installationsseite](https://www.darktable.org/install/) laden.",
          "Beim Upgrade von 5.6 oder älter zuerst Bibliothek und Konfiguration sichern.",
          "darktable starten und im Leuchttisch mit dem Importmodul einen Ordner laden.",
          "Ein Foto in der Dunkelkammer öffnen und entwickeln.",
          "Für KI diese in den Einstellungen aktivieren; in einer Neuinstallation ist sie aus.",
          "Empfohlene Modelle mit der Schaltfläche download default laden."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Die Punkte stammen aus Versionshinweisen und Handbuch.**"
        ],
        "items": [
          "**KI-Objektmasken.** Ein Klick auf ein Motiv, und ein Modell wie SAM 2.1 oder SegNext erstellt die Maske.",
          "**Neural Restore.** RGB- oder RAW-Dateien entrauschen und Bilder hochskalieren, auch im Stapel.",
          "**MCP-Server.** Laut [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) nutzt er standardmäßig eine flüchtige Bibliothek im Arbeitsspeicher, solange Sie ihm keine eigene nennen, und hat einen Nur-Lese-Schalter für Änderungen an der Bibliothek.",
          "**Neu in 5.8.0.** Filmsimulation, Sättigungskurve, Modul für Kontrast und Textur, Drucken unter Windows und HDR-Anzeige unter macOS und Wayland.",
          "**Beschleunigung.** OpenCL für die Bearbeitung; für die KI nutzt Windows laut [GPU-Seite](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) DirectML, macOS CoreML, Linux ohne zusätzliche GPU-Laufzeit nur die CPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale KI-Modelle und Hardware",
        "content": [
          "**Die KI läuft laut Handbuch mit kleinen Aufgabenmodellen auf CPU oder GPU.**"
        ],
        "columns": [
          "Aufgabe",
          "Was sie tut",
          "Dokumentierter Hinweis"
        ],
        "rows": [
          {
            "Aufgabe": "Objektmaske",
            "Was sie tut": "Motiv anklicken, Maske entsteht",
            "Dokumentierter Hinweis": "Modelle wie SAM 2.1, SegNext"
          },
          {
            "Aufgabe": "Entrauschen",
            "Was sie tut": "Rauschen aus RGB-Bildern",
            "Dokumentierter Hinweis": "Alternative zum klassischen Filter"
          },
          {
            "Aufgabe": "RAW-Entrauschen",
            "Was sie tut": "Entrauschen und Demosaic in einem",
            "Dokumentierter Hinweis": "Speichert LinearRaw-DNG"
          },
          {
            "Aufgabe": "Hochskalieren",
            "Was sie tut": "2x oder 4x Auflösung",
            "Dokumentierter Hinweis": "Für kleine oder beschnittene Bilder"
          }
        ],
        "note": "Beschleunigung laut [GPU-Seite](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/): Windows nutzt DirectML, macOS CoreML, Linux die CPU, bis Sie eine GPU-Laufzeit installieren. Ein RAM-Minimum ist nicht angegeben."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Motiv maskieren.** Mit der KI-Objektmaske anklicken und nur diesen Bereich bearbeiten.",
          "**Verrauschte RAW-Datei bereinigen.** RAW-Entrauschen ausführen; das Ergebnis wird als neue DNG gespeichert und importiert.",
          "**Ausschnitt vergrößern.** Kleine oder beschnittene Bilder in neural restore 2x oder 4x hochskalieren.",
          "**Agenten Bearbeitungen vorschauen lassen.** darktable-mcp nutzt laut README standardmäßig eine temporäre Bibliothek im Speicher."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Handbuch läuft die KI nur auf Ihren Befehl, auf eigener CPU oder GPU, ohne Cloud-Inferenz und ohne Analyse.** darktable fragt allerdings beim Modell-Repository nach neueren Versionen installierter Modelle; diese automatische Prüfung können Sie abschalten.",
          "Beim MCP-Server ist es anders: Der angebundene Agent kann ein Cloud-Dienst sein, und was der Server liefert, etwa Vorschauen und Metadaten, kann dann dorthin gelangen. Das hängt vom Agenten ab, nicht von darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Fotografen, die einen kostenlosen lokalen RAW-Workflow wollen** und einen modulbasierten Editor lernen möchten.",
          "**Alle, die KI-Entrauschen oder Masken** ohne Bild-Upload nutzen wollen.",
          "**Tüftler**, die das Entwickeln automatisieren und einen Agenten von den Originalen trennen können."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Einarbeitung und Kompatibilität.** Laut FAQ ist darktable kein direkter Lightroom-Ersatz, und Bearbeitungen aus anderen Programmen lassen sich nicht übernehmen.",
          "**Qualität und Tempo der KI.** Laut Handbuch schwanken die Ergebnisse, und Entrauschen und Hochskalieren sind auf der CPU deutlich langsamer.",
          "**Stand der Korrektur.** Der Exportbericht war am 1. Januar 2027 offen; ein [Pull Request](https://github.com/darktable-org/darktable/pull/23647), der ihn beheben soll, war nicht übernommen.",
          "**Dokumentation.** Laut Versionshinweisen ist das Handbuch für 5.8 noch nicht vollständig."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Upgrade ohne Sicherung.** Eine Bibliothek aus 5.8 lässt sich nicht mehr mit 5.6 oder älter nutzen.",
          "**Fehlender KI-Tab.** Pakete Dritter sind teils ohne KI gebaut; nutzen Sie einen offiziellen Build.",
          "**Langsame KI unter Linux.** Die mitgelieferte Laufzeit nutzt nur die CPU, bis eine GPU-Laufzeit installiert ist.",
          "**Lightroom-Bearbeitungen erwarten.** Laut FAQ lassen sich Bearbeitungen anderer Programme nicht sauber übernehmen.",
          "**Dateien außerhalb umbenennen.** Laut FAQ zuerst aus der Bibliothek entfernen und dann neu importieren.",
          "**Agenten auf die einzigen Originale lassen.** Der Exportbericht oben ist offen; nutzen Sie Kopien."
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
            "App": "[RapidRAW](/de/power-local-llm/rapidraw-review)",
            "Plattformen": "Mac, Windows, Linux, Android",
            "Preis / Lizenz": "Kostenloser Kern, Cloud kostenpflichtig / AGPL-3.0",
            "Wichtigster Unterschied": "Jüngerer RAW-Editor mit integrierten KI-Masken"
          },
          {
            "App": "[digiKam](/de/power-local-llm/digikam-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-2.0-or-later",
            "Wichtigster Unterschied": "Stärkerer Fokus auf große Fotosammlungen"
          },
          {
            "App": "[ON1 Photo RAW](/de/power-local-llm/on1-photo-raw-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "Kommerzieller Editor mit Herstellersupport"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Nur Hochskalieren, kein RAW-Workflow"
          }
        ],
        "note": "Vergleichen Sie die aktuellen Bedingungen auf den jeweiligen Seiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist darktable sicher herunterzuladen und zu installieren?",
            "a": "Es ist Open-Source-Software unter GPL-3.0 von der Installationsseite des Projekts, und laut Handbuch sendet die KI nichts über Ihre Bilder vom Gerät weg. Die Windows-Builds sind nicht mit einem vertrauenswürdigen Zertifikat signiert, und macOS kann laut FAQ und Installationsseite eine Sicherheitswarnung zeigen."
          },
          {
            "q": "Ist darktable wirklich kostenlos?",
            "a": "Ja. Es steht unter der GPL Version 3, und auf den gelesenen Seiten bietet das Projekt keinen Bezahltarif an."
          },
          {
            "q": "Braucht man eine Grafikkarte?",
            "a": "Die gelesenen Seiten verlangen keine; eine GPU beschleunigt die Verarbeitung, und für häufiges KI-Entrauschen oder Hochskalieren empfiehlt das Handbuch dringend eine GPU-Laufzeit."
          },
          {
            "q": "Lässt sich der Agentenserver abschalten?",
            "a": "Er ist ein eigenes Programm, das ein KI-Werkzeug starten muss; nirgends steht, dass die Desktop-Anwendung ihn selbst ausführt."
          },
          {
            "q": "Funktioniert darktable offline?",
            "a": "Der Editor arbeitet mit lokalen Dateien. Die KI-Modelle müssen vor der Nutzung einmal heruntergeladen werden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "darktable ist ein aktiv entwickelter, kostenloser RAW-Workflow mit klar dokumentierter, zuschaltbarer lokaler KI. Schwachpunkt ist derzeit der junge Agentenserver: Solange der Bericht über überschriebene Dateien offen ist, würden wir ihn nur an Kopien anbinden. Wer keine Agenten braucht, ist davon kaum betroffen, sollte vor dem Umstieg auf 5.8 aber sichern."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[darktable.org](https://www.darktable.org) — Projektseite, gelesen am 25. Dezember 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — Downloads und macOS-Hinweise",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — Versionshinweise",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — KI-Funktionen",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — Serveroptionen",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — offener Bericht",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Antworten zu Intel-Macs und Signatur",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — KI-GPU-Beschleunigung",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — KI-Einstellungen",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — offener Korrektur-Pull-Request"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[RapidRAW Review](/de/power-local-llm/rapidraw-review) — die nächstliegende kostenlose Alternative",
          "[digiKam Review](/de/power-local-llm/digikam-review) — Fotoverwaltung und Verschlagwortung",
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
    "title": "darktable avis : éditeur RAW gratuit avec IA locale",
    "seoTitle": "darktable avis : éditeur RAW gratuit avec IA locale",
    "intro": "[darktable](https://www.darktable.org) est une application gratuite de flux photo et de développement RAW sous GPL-3.0, pour Mac, Windows et Linux. La version 5.8.0 (21 décembre 2026) propose des outils d’IA activables, exécutés sur votre ordinateur, et un nouveau serveur qui permet à un agent IA de piloter l’éditeur. Cet avis repose sur le site, le manuel, le code et le suivi des problèmes du projet, consultés le 25 décembre 2026.",
    "metaDescription": "darktable 5.8.0 est un éditeur RAW libre et gratuit avec une IA activable qui tourne sur votre ordinateur. Sécurité, installation, GPU et serveur MCP.",
    "twitterDescription": "darktable 5.8.0 : éditeur RAW gratuit avec masques, débruitage et agrandissement par IA sur votre ordinateur. Sécurité et installation.",
    "audience": "Pour les photographes qui envisagent darktable, surtout s’ils veulent utiliser ses outils d’IA locale ou connecter un agent IA à leur photothèque.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis darktable",
    "targetKeywords": [
      "avis darktable",
      "darktable IA",
      "serveur MCP darktable",
      "darktable 5.8",
      "alternative Lightroom gratuite",
      "débruitage IA darktable"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable offre des masques, un débruitage et un agrandissement par IA dans un éditeur RAW gratuit qui, selon son manuel, tourne sur votre ordinateur, sans cloud ni télémétrie.** Les outils d’IA restent désactivés tant que vous ne les activez pas. Si un agent IA doit piloter darktable, travaillez sur des copies et voyez le signalement sur l’export ci-dessous.",
    "quickAnswerTop": {
      "fr": {
        "question": "darktable est-il sûr à télécharger et à utiliser ?",
        "answer": "darktable est un logiciel libre sous GPL-3.0, téléchargé depuis la [page d’installation](https://www.darktable.org/install/) du projet, et le manuel indique que son IA tourne en local, sans inférence cloud ni analyse. Selon le projet, les versions Windows ne sont pas signées par un certificat de confiance, Windows peut donc avertir. Sauvegardez votre bibliothèque avant une mise à jour.",
        "bullets": [
          "Téléchargez depuis la page officielle ou votre distribution.",
          "Sauvegardez bibliothèque et fichiers annexes avant la 5.8.",
          "Avec un agent IA, utilisez une copie des photos : un [signalement](https://github.com/darktable-org/darktable/issues/23433) sur l’export est ouvert."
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
        "label": "Où le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que darktable ?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Installation",
        "anchor": "setup"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Modèles IA",
        "anchor": "local-models"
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
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "who-should-not-use"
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
            "text": "darktable est une application libre et gratuite qui classe les photos RAW et les développe sans modifier le fichier d’origine."
          },
          {
            "type": "plain-terms",
            "text": "Vous triez et retouchez des fichiers RAW sur votre propre ordinateur et pouvez activer des aides IA pour les masques, le débruitage et l’agrandissement."
          }
        ],
        "items": [
          "La version 5.8.0 date du 21 décembre 2026 ; le dernier commit lu sur la branche principale date du 31 décembre 2026.",
          "Les outils d’IA sont optionnels et, selon le [manuel](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), sans composant cloud ni télémétrie.",
          "La version 5.8.0 ajoute darktable-mcp, qui permet à un agent IA de développer des images via le Model Context Protocol.",
          "Versions officielles : installateurs Windows, image disque Apple Silicon et AppImages Linux.",
          "Licence GPL-3.0, gratuit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le manuel, le code et le suivi des problèmes de darktable, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré darktable."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**darktable se télécharge gratuitement depuis la page d’installation du projet.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur x64 ou ARM64](https://www.darktable.org/install/)"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Image disque pour Apple Silicon](https://www.darktable.org/install/), macOS 13.5 ou plus récent"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage x86_64 ou aarch64](https://www.darktable.org/install/) ou le paquet de votre distribution"
          },
          {
            "Option": "Site officiel",
            "Comment l’obtenir": "[darktable.org](https://www.darktable.org)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "La FAQ indique qu’il n’existe plus de version officielle pour les Mac Intel ; la dernière était la 5.6.1. Les paquets des distributions peuvent être livrés sans l’IA, alors que les versions officielles l’incluent. Nous n’avons pas trouvé de page de confidentialité sur le site."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer darktable",
        "content": "**Avant d’installer, vérifiez l’accès des agents, les limites par plateforme et le changement de version.**",
        "items": [
          "Connecter un agent IA : le [signalement sur l’export](https://github.com/darktable-org/darktable/issues/23433) du 9 décembre 2026 indique qu’il peut remplacer des fichiers existants. Il était encore ouvert le 1er janvier 2027, avec un [correctif dans une pull request ouverte](https://github.com/darktable-org/darktable/pull/23647).",
          "Manque connu : selon les notes de la branche de maintenance 5.8, le paquet macOS ne contenait pas le programme darktable-mcp.",
          "Prudence : selon la [FAQ](https://www.darktable.org/about/faq/), les versions Windows ne sont pas signées avec un certificat de confiance, et la [page d’installation](https://www.darktable.org/install/) décrit des alertes de sécurité sous macOS.",
          "Mise à niveau : d’après les notes de version, la photothèque et la configuration passées en 5.8 ne sont plus utilisables avec la 5.6 ou antérieure ; sauvegardez avant."
        ],
        "note": "Consulté le 25 décembre 2026. Les signalements et les notes évoluent ; revérifiez avant d’installer."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "Qu’est-ce que darktable ?",
        "content": [
          "**darktable réunit une table lumineuse pour trier les photos et une chambre noire pour développer les fichiers RAW.** La retouche est non destructive : selon le projet, l’original n’est jamais modifié. La prise de vue connectée est aussi prise en charge.",
          "La partie IA s’appuie sur de petits modèles spécialisés pour les masques d’objets, le débruitage RVB et RAW et l’agrandissement 2x ou 4x. Le projet indique qu’elle ne génère pas de nouveau contenu. Les modèles sont téléchargés quand vous le demandez dans les préférences, et selon le [manuel](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) les images ne quittent pas l’appareil."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer darktable",
        "content": [
          "**Téléchargez depuis la page d’installation, importez un dossier, puis activez l’IA si vous le souhaitez.**"
        ],
        "numberedItems": [
          "Téléchargez l’installeur, l’image disque ou l’AppImage depuis la [page d’installation](https://www.darktable.org/install/).",
          "Depuis la 5.6 ou antérieure : sauvegardez d’abord bibliothèque et configuration.",
          "Lancez darktable et importez un dossier avec le module d’importation de la table lumineuse.",
          "Ouvrez une photo dans la chambre noire pour la développer.",
          "Pour l’IA, activez-la dans les préférences ; elle est désactivée à l’installation.",
          "Téléchargez les modèles recommandés avec le bouton download default."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent des notes de version et du manuel.**"
        ],
        "items": [
          "**Masques d’objets par IA.** Un clic sur un sujet et un modèle comme SAM 2.1 ou SegNext crée le masque.",
          "**Restauration neuronale.** Débruitage RVB ou RAW et agrandissement, avec traitement par lots.",
          "**Serveur MCP.** Selon le [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), il utilise par défaut une photothèque temporaire en mémoire tant que vous ne lui indiquez pas la vôtre, et dispose d’une option de lecture seule pour les modifications de la photothèque.",
          "**Nouveautés 5.8.0.** Simulation argentique, courbe de saturation, module contraste et texture, impression sous Windows et affichage HDR sous macOS et Wayland.",
          "**Accélération.** OpenCL pour la retouche ; pour l’IA, selon la [page GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), Windows utilise DirectML, macOS CoreML, et Linux le seul processeur sans environnement GPU ajouté."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles IA locaux et matériel",
        "content": [
          "**L’IA tourne sur processeur ou carte graphique avec de petits modèles dédiés, selon le manuel.**"
        ],
        "columns": [
          "Tâche",
          "Ce qu’elle fait",
          "Note documentée"
        ],
        "rows": [
          {
            "Tâche": "Masque d’objet",
            "Ce qu’elle fait": "Cliquer sur un sujet crée un masque",
            "Note documentée": "Modèles comme SAM 2.1, SegNext"
          },
          {
            "Tâche": "Débruitage",
            "Ce qu’elle fait": "Enlève le bruit d’images RGB",
            "Note documentée": "Alternative au filtre classique"
          },
          {
            "Tâche": "Débruitage RAW",
            "Ce qu’elle fait": "Débruitage et dématriçage en un passage",
            "Note documentée": "Enregistre un DNG LinearRaw"
          },
          {
            "Tâche": "Agrandissement",
            "Ce qu’elle fait": "Super-résolution 2x ou 4x",
            "Note documentée": "Pour images petites ou recadrées"
          }
        ],
        "note": "Accélération selon la [page GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) : Windows utilise DirectML, macOS CoreML et Linux le processeur tant qu’aucun runtime GPU n’est installé. Aucune RAM minimale n’est indiquée."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Masquer un sujet.** Cliquez avec le masque d’objet IA et retouchez cette zone seule.",
          "**Nettoyer un RAW à haute sensibilité.** Lancez le débruitage RAW ; le résultat est enregistré en DNG puis importé.",
          "**Agrandir un recadrage.** Agrandissez 2x ou 4x dans neural restore.",
          "**Laisser un agent prévisualiser.** Selon son README, darktable-mcp utilise par défaut une bibliothèque temporaire en mémoire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**D’après le manuel, l’IA ne s’exécute que sur votre demande, sur votre processeur ou votre carte graphique, sans inférence cloud ni statistiques.** darktable interroge toutefois le dépôt de modèles pour repérer des mises à jour ; cette vérification automatique peut être désactivée.",
          "Avec le serveur MCP, c’est différent : l’agent connecté peut être un service en ligne, et ce que le serveur renvoie, comme des aperçus et des métadonnées, peut alors lui parvenir. Cela dépend de l’agent, pas de darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les photographes qui veulent un flux RAW gratuit et local** et acceptent d’apprendre un éditeur à modules.",
          "**Ceux qui veulent débruiter ou masquer par IA** sans envoyer leurs images.",
          "**Les bricoleurs** qui automatisent le développement et savent isoler un agent de leurs originaux."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "**Prise en main et compatibilité.** La FAQ précise que darktable n’est pas un remplacement direct de Lightroom et que les retouches d’autres logiciels ne sont pas reprises.",
          "**Qualité et vitesse de l’IA.** Le manuel indique que les résultats varient et que débruitage et agrandissement sont bien plus lents sur processeur.",
          "**État du correctif.** Le signalement était ouvert le 1er janvier 2027 ; une [pull request](https://github.com/darktable-org/darktable/pull/23647) censée le corriger n’était pas fusionnée.",
          "**Documentation.** Les notes de version signalent un manuel encore incomplet pour la 5.8."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mettre à jour sans sauvegarde.** Une bibliothèque 5.8 n’est plus utilisable avec la 5.6 ou antérieure.",
          "**Onglet IA absent.** Des paquets tiers sont compilés sans IA ; prenez une version officielle.",
          "**IA lente sous Linux.** Le runtime fourni n’utilise que le processeur sans runtime GPU.",
          "**Attendre les retouches Lightroom.** Selon la FAQ, les retouches d’autres logiciels ne s’importent pas correctement.",
          "**Renommer les fichiers hors de darktable.** La FAQ conseille de les retirer d’abord de la bibliothèque puis de les réimporter.",
          "**Confier les seuls originaux à un agent.** Le signalement sur l’export est ouvert ; utilisez des copies."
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
            "Application": "[RapidRAW](/fr/power-local-llm/rapidraw-review)",
            "Plateformes": "Mac, Windows, Linux, Android",
            "Prix / licence": "Cœur gratuit, cloud payant / AGPL-3.0",
            "Différence principale": "Éditeur RAW plus récent avec masques IA intégrés"
          },
          {
            "Application": "[digiKam](/fr/power-local-llm/digikam-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-2.0-or-later",
            "Différence principale": "Davantage tourné vers les grandes collections"
          },
          {
            "Application": "[ON1 Photo RAW](/fr/power-local-llm/on1-photo-raw-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Éditeur commercial avec assistance"
          },
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandissement seul, pas de flux RAW"
          }
        ],
        "note": "Comparez les conditions actuelles sur chaque page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "darktable est-il sûr à télécharger et installer ?",
            "a": "C’est un logiciel libre sous GPL-3.0, proposé sur la page d’installation du projet, et le manuel indique que son IA n’envoie rien de vos images hors de l’appareil. Les versions Windows ne sont pas signées par un certificat de confiance et macOS peut afficher un avertissement, selon la FAQ et la page d’installation."
          },
          {
            "q": "darktable est-il vraiment gratuit ?",
            "a": "Oui. Il est publié sous GPL version 3 et les pages consultées ne proposent aucune offre payante."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Les pages consultées n’en exigent pas ; un GPU accélère le traitement, et le manuel recommande vivement un environnement GPU pour un usage fréquent du débruitage ou de l’agrandissement."
          },
          {
            "q": "Peut-on désactiver le serveur pour agents ?",
            "a": "C’est un programme séparé qu’un outil d’IA doit lancer ; rien n’indique que l’application de bureau le démarre d’elle-même."
          },
          {
            "q": "darktable fonctionne-t-il hors ligne ?",
            "a": "L’éditeur travaille sur des fichiers locaux. Les modèles d’IA doivent être téléchargés une fois avant usage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "darktable est un flux RAW gratuit, activement développé, avec une IA locale optionnelle clairement documentée. Son point faible actuel est le jeune serveur pour agents : tant que le signalement d’écrasement reste ouvert, nous ne le brancherions que sur des copies. Sans agent, le sujet pèse peu, mais sauvegardez avant de passer à la 5.8."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[darktable.org](https://www.darktable.org) — site du projet, consulté le 25 décembre 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — téléchargements et notes macOS",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — notes de version",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — fonctions d’IA",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — options du serveur",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — signalement ouvert",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — réponses sur les Mac Intel et la signature",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — accélération GPU de l’IA",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — préférences IA",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — pull request de correctif ouverte"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[RapidRAW Review](/fr/power-local-llm/rapidraw-review) — l’alternative gratuite la plus proche",
          "[digiKam Review](/fr/power-local-llm/digikam-review) — gestion et mots-clés de photos",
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
    "title": "darktable reseña: editor RAW gratis con IA local",
    "seoTitle": "darktable reseña: editor RAW gratis con IA local",
    "intro": "[darktable](https://www.darktable.org) es una aplicación gratuita de flujo fotográfico y revelado RAW con licencia GPL-3.0 para Mac, Windows y Linux. La versión 5.8.0 (21 de diciembre de 2026) incluye herramientas de IA opcionales que se ejecutan en tu equipo y un servidor nuevo con el que un agente de IA puede manejar el editor. Este análisis se basa en la web, el manual, el código y el registro de incidencias del proyecto, leídos el 25 de diciembre de 2026.",
    "metaDescription": "darktable 5.8.0 es un editor RAW gratis y de código abierto con IA opcional que se ejecuta en tu equipo. Seguridad, instalación, GPU y servidor MCP.",
    "twitterDescription": "darktable 5.8.0: editor RAW gratis con máscaras, reducción de ruido y ampliación con IA en tu equipo. Seguridad e instalación.",
    "audience": "Para fotógrafos que valoran darktable, sobre todo si quieren usar sus herramientas de IA local o conectar un agente de IA a su biblioteca.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis darktable",
    "targetKeywords": [
      "darktable análisis",
      "darktable inteligencia artificial",
      "servidor MCP darktable",
      "darktable 5.8",
      "alternativa gratuita a Lightroom",
      "reducción de ruido IA darktable"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable ofrece máscaras, reducción de ruido y ampliación con IA en un editor RAW gratuito que, según su manual, funciona en tu equipo sin nube ni telemetría.** Las funciones de IA están apagadas hasta que las activas. Si un agente de IA va a manejar darktable, trabaja con copias y revisa el aviso sobre la exportación más abajo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es seguro descargar y usar darktable?",
        "answer": "darktable es software libre con licencia GPL-3.0 que se descarga de la [página de instalación](https://www.darktable.org/install/) del proyecto, y el manual dice que su IA funciona en local, sin inferencia en la nube ni analítica. Según el proyecto, las versiones de Windows no están firmadas con un certificado de confianza, así que Windows puede avisar. Haz copia de la biblioteca antes de actualizar.",
        "bullets": [
          "Descarga desde la página oficial o tu distribución.",
          "Copia la biblioteca y los archivos auxiliares antes de pasar a 5.8.",
          "Con agentes de IA usa una copia de tus fotos: hay un [aviso](https://github.com/darktable-org/darktable/issues/23433) abierto sobre la exportación."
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
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Instalación",
        "anchor": "setup"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Modelos de IA",
        "anchor": "local-models"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Errores comunes",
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
            "text": "darktable es una aplicación libre y gratuita que organiza fotos RAW y las revela sin modificar el archivo original."
          },
          {
            "type": "plain-terms",
            "text": "Ordenas y editas archivos RAW en tu propio equipo y puedes activar ayudas de IA para máscaras, ruido y ampliación."
          }
        ],
        "items": [
          "La versión 5.8.0 salió el 21 de diciembre de 2026; el último commit leído de la rama principal es del 31 de diciembre de 2026.",
          "La IA es opcional y, según el [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), no tiene componente en la nube ni telemetría.",
          "La 5.8.0 añade darktable-mcp, que permite a un agente de IA revelar imágenes mediante Model Context Protocol.",
          "Versiones oficiales: instaladores para Windows, imagen de disco para Apple Silicon y AppImage para Linux.",
          "Licencia GPL-3.0, gratis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el manual, el código y las incidencias de darktable leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido darktable."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**darktable se descarga gratis desde la página de instalación del proyecto.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador x64 o ARM64](https://www.darktable.org/install/)"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Imagen de disco para Apple Silicon](https://www.darktable.org/install/), macOS 13.5 o posterior"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage x86_64 o aarch64](https://www.darktable.org/install/) o el paquete de tu distribución"
          },
          {
            "Opción": "Web oficial",
            "Cómo conseguirlo": "[darktable.org](https://www.darktable.org)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "Las preguntas frecuentes indican que ya no hay versión oficial para Mac con Intel; la última fue la 5.6.1. Los paquetes de las distribuciones pueden venir sin IA, mientras que las versiones oficiales la incluyen. No encontramos una página de privacidad en la web."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar darktable",
        "content": "**Antes de instalar, revisa el acceso de agentes, los límites por plataforma y el cambio de versión.**",
        "items": [
          "Conectar un agente de IA: el [aviso sobre la exportación](https://github.com/darktable-org/darktable/issues/23433), abierto el 9 de diciembre de 2026, dice que puede reemplazar archivos existentes. Seguía abierto el 1 de enero de 2027, con una [corrección en un pull request abierto](https://github.com/darktable-org/darktable/pull/23647).",
          "Carencia conocida: según las notas de la rama de mantenimiento 5.8, el paquete de macOS no incluía el programa darktable-mcp.",
          "Atención: según las [preguntas frecuentes](https://www.darktable.org/about/faq/), las versiones de Windows no van firmadas con un certificado de confianza, y la [página de instalación](https://www.darktable.org/install/) describe avisos de seguridad en macOS.",
          "Actualización: según las notas, la biblioteca y la configuración pasadas a 5.8 ya no sirven en la 5.6 o anteriores; haz copia antes."
        ],
        "note": "Leído el 25 de diciembre de 2026. Las incidencias y las notas cambian; revísalas antes de instalar."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "¿Qué es darktable?",
        "content": [
          "**darktable une una mesa de luz para clasificar fotos y un cuarto oscuro para revelar archivos RAW.** La edición no es destructiva: según el proyecto, el original nunca se modifica. También admite disparo remoto conectado.",
          "La IA usa modelos pequeños y específicos para máscaras de objetos, reducción de ruido RGB y RAW y ampliación 2x o 4x. El proyecto indica que no genera contenido nuevo. Los modelos se descargan cuando lo pides en las preferencias y, según el [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), las imágenes no salen del equipo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar darktable",
        "content": [
          "**Descarga desde la página de instalación, importa una carpeta y activa la IA si la quieres.**"
        ],
        "numberedItems": [
          "Descarga el instalador, la imagen de disco o el AppImage desde la [página de instalación](https://www.darktable.org/install/).",
          "Si vienes de la 5.6 o anterior, copia antes la biblioteca y la configuración.",
          "Abre darktable e importa una carpeta con el módulo de importación de la mesa de luz.",
          "Abre una foto en el cuarto oscuro para revelarla.",
          "Para la IA, actívala en las preferencias; en una instalación nueva está apagada.",
          "Descarga los modelos recomendados con el botón download default."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos salen de las notas de versión y del manual.**"
        ],
        "items": [
          "**Máscaras de objetos con IA.** Haces clic en un sujeto y un modelo como SAM 2.1 o SegNext crea la máscara.",
          "**Restauración neuronal.** Reduce ruido en archivos RGB o RAW y amplía imágenes, también por lotes.",
          "**Servidor MCP.** Según el [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), usa por defecto una biblioteca temporal en memoria mientras no le indiques la tuya, y tiene un modo de solo lectura para cambios en la biblioteca.",
          "**Novedades de la 5.8.0.** Simulación de película, curva de saturación, módulo de contraste y textura, impresión en Windows y HDR en macOS y Wayland.",
          "**Aceleración.** OpenCL para editar; para la IA, según la [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), Windows usa DirectML, macOS CoreML y Linux solo la CPU salvo que instales un entorno para GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locales y hardware",
        "content": [
          "**Según el manual, la IA funciona con pequeños modelos por tarea en la CPU o la GPU.**"
        ],
        "columns": [
          "Tarea",
          "Qué hace",
          "Nota documentada"
        ],
        "rows": [
          {
            "Tarea": "Máscara de objeto",
            "Qué hace": "Clic en un sujeto crea la máscara",
            "Nota documentada": "Modelos como SAM 2.1, SegNext"
          },
          {
            "Tarea": "Reducción de ruido",
            "Qué hace": "Quita ruido en imágenes RGB",
            "Nota documentada": "Alternativa al filtro clásico"
          },
          {
            "Tarea": "Ruido en RAW",
            "Qué hace": "Ruido y demosaico en un paso",
            "Nota documentada": "Guarda un DNG LinearRaw"
          },
          {
            "Tarea": "Ampliación",
            "Qué hace": "Superresolución 2x o 4x",
            "Nota documentada": "Para imágenes pequeñas o recortadas"
          }
        ],
        "note": "Aceleración según la [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/): Windows usa DirectML, macOS CoreML y Linux la CPU salvo que instales un runtime de GPU. No se indica un mínimo de RAM."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Enmascarar un sujeto.** Haz clic con la máscara de objeto con IA y edita solo esa zona.",
          "**Limpiar un RAW con ISO alto.** Ejecuta la reducción de ruido RAW; el resultado se guarda como DNG y se importa.",
          "**Ampliar un recorte.** Amplía 2x o 4x en neural restore.",
          "**Dejar que un agente previsualice.** Según su README, darktable-mcp usa por defecto una biblioteca temporal en memoria."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el manual, la IA solo actúa cuando la lanzas, en tu CPU o GPU, sin inferencia en la nube ni analítica.** darktable sí consulta el repositorio de modelos en busca de versiones nuevas; esa comprobación automática se puede desactivar.",
          "Con el servidor MCP es distinto: el agente que conectes puede ser un servicio en la nube, y lo que el servidor devuelve, como vistas previas y metadatos, puede llegar a él. Depende del agente, no de darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos que quieren un flujo RAW gratuito y local** y están dispuestos a aprender un editor por módulos.",
          "**Quienes quieren reducir ruido o enmascarar con IA** sin subir imágenes.",
          "**Usuarios avanzados** que automatizan el revelado y saben aislar un agente de sus originales."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Curva de aprendizaje y compatibilidad.** Las preguntas frecuentes dicen que darktable no sustituye directamente a Lightroom y que las ediciones de otros programas no se trasladan.",
          "**Calidad y velocidad de la IA.** El manual dice que los resultados varían y que ruido y ampliación van mucho más lentos en CPU.",
          "**Estado de la corrección.** El aviso seguía abierto el 1 de enero de 2027; un [pull request](https://github.com/darktable-org/darktable/pull/23647) que dice corregirlo no se había fusionado.",
          "**Documentación.** Las notas indican que el manual aún no está completo para la 5.8."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Actualizar sin copia.** Una biblioteca de 5.8 ya no sirve en 5.6 o anteriores.",
          "**Falta la pestaña de IA.** Algunos paquetes de terceros vienen sin IA; usa una versión oficial.",
          "**IA lenta en Linux.** El runtime incluido solo usa CPU hasta instalar uno de GPU.",
          "**Esperar las ediciones de Lightroom.** Según las preguntas frecuentes, las ediciones de otros programas no se importan bien.",
          "**Renombrar archivos fuera de darktable.** Las preguntas frecuentes indican quitarlos antes de la biblioteca y reimportarlos.",
          "**Dar a un agente tus únicos originales.** El aviso sobre la exportación está abierto; usa copias."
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
            "Aplicación": "[RapidRAW](/es/power-local-llm/rapidraw-review)",
            "Plataformas": "Mac, Windows, Linux, Android",
            "Precio / licencia": "Núcleo gratis, nube de pago / AGPL-3.0",
            "Diferencia principal": "Editor RAW más nuevo con máscaras de IA integradas"
          },
          {
            "Aplicación": "[digiKam](/es/power-local-llm/digikam-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-2.0-or-later",
            "Diferencia principal": "Más centrado en grandes colecciones"
          },
          {
            "Aplicación": "[ON1 Photo RAW](/es/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Editor comercial con soporte del fabricante"
          },
          {
            "Aplicación": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Solo ampliación, sin flujo RAW"
          }
        ],
        "note": "Compara las condiciones actuales en cada página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro descargar e instalar darktable?",
            "a": "Es software libre con licencia GPL-3.0, ofrecido en la página de instalación del proyecto, y el manual dice que su IA no envía nada de tus imágenes fuera del dispositivo. Las versiones de Windows no están firmadas con un certificado de confianza y macOS puede mostrar un aviso de seguridad, según las preguntas frecuentes y la página de instalación."
          },
          {
            "q": "¿darktable es realmente gratis?",
            "a": "Sí. Se publica bajo la GPL versión 3 y las páginas consultadas no ofrecen ningún plan de pago."
          },
          {
            "q": "¿Hace falta tarjeta gráfica?",
            "a": "Las páginas consultadas no la exigen; una GPU acelera el proceso y el manual recomienda mucho un entorno para GPU si usas a menudo la reducción de ruido o la ampliación."
          },
          {
            "q": "¿Se puede desactivar el servidor para agentes?",
            "a": "Es un programa aparte que una herramienta de IA tiene que iniciar; nada indica que la aplicación de escritorio lo arranque sola."
          },
          {
            "q": "¿Funciona darktable sin conexión?",
            "a": "El editor trabaja con archivos locales. Los modelos de IA deben descargarse una vez antes de usarlos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "darktable es un flujo RAW gratuito, con desarrollo activo y una IA local opcional bien documentada. Su punto débil ahora es el joven servidor para agentes: mientras el aviso de sobrescritura siga abierto, solo lo conectaríamos a copias. Si no usas agentes apenas te afecta, pero haz copia antes de pasar a la 5.8."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[darktable.org](https://www.darktable.org) — web del proyecto, leída el 25 de diciembre de 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — descargas y notas de macOS",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — notas de versión",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — funciones de IA",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — opciones del servidor",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — aviso abierto",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — respuestas sobre Mac Intel y firma",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — aceleración por GPU de la IA",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — preferencias de IA",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — pull request de corrección abierta"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[RapidRAW Review](/es/power-local-llm/rapidraw-review) — la alternativa gratuita más cercana",
          "[digiKam Review](/es/power-local-llm/digikam-review) — gestión y etiquetado de fotos",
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
    "title": "darktable análise: editor RAW grátis com IA local",
    "seoTitle": "darktable análise: editor RAW grátis com IA local",
    "intro": "O [darktable](https://www.darktable.org) é um aplicativo gratuito de fluxo fotográfico e revelação RAW sob GPL-3.0 para Mac, Windows e Linux. A versão 5.8.0 (21 de dezembro de 2026) traz ferramentas de IA opcionais que rodam no seu computador e um servidor novo que permite a um agente de IA controlar o editor. Esta análise se baseia no site, no manual, no código e no rastreador de problemas do projeto, lidos em 25 de dezembro de 2026.",
    "metaDescription": "O darktable 5.8.0 é um editor RAW gratuito e de código aberto com IA opcional no seu computador. Segurança, instalação, GPU e o servidor MCP.",
    "twitterDescription": "darktable 5.8.0: editor RAW gratuito com máscaras, redução de ruído e ampliação por IA no seu computador. Segurança e instalação.",
    "audience": "Para fotógrafos que avaliam o darktable, principalmente se querem usar as ferramentas de IA local ou conectar um agente de IA à biblioteca.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise darktable",
    "targetKeywords": [
      "darktable análise",
      "darktable inteligência artificial",
      "servidor MCP darktable",
      "darktable 5.8",
      "alternativa gratuita ao Lightroom",
      "redução de ruído IA darktable"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**O darktable oferece máscaras, redução de ruído e ampliação por IA em um editor RAW gratuito que, segundo o manual, roda no seu computador sem nuvem nem telemetria.** Os recursos de IA ficam desligados até você ativá-los. Se um agente de IA vai controlar o darktable, trabalhe com cópias e veja o aviso sobre a exportação abaixo.",
    "quickAnswerTop": {
      "pt": {
        "question": "É seguro baixar e usar o darktable?",
        "answer": "O darktable é software livre sob GPL-3.0, baixado da [página de instalação](https://www.darktable.org/install/) do projeto, e o manual diz que a IA roda localmente, sem inferência na nuvem nem análise de uso. Segundo o projeto, as versões para Windows não são assinadas com certificado confiável, então o Windows pode alertar. Faça backup da biblioteca antes de atualizar.",
        "bullets": [
          "Baixe da página oficial ou da sua distribuição.",
          "Faça backup da biblioteca e dos arquivos auxiliares antes da 5.8.",
          "Com agentes de IA, use uma cópia das fotos: há um [aviso](https://github.com/darktable-org/darktable/issues/23433) aberto sobre a exportação."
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
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar o darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Instalação",
        "anchor": "setup"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Modelos de IA",
        "anchor": "local-models"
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
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "who-should-not-use"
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
            "text": "O darktable é um aplicativo livre e gratuito que organiza fotos RAW e as revela sem alterar o arquivo original."
          },
          {
            "type": "plain-terms",
            "text": "Você separa e edita arquivos RAW no próprio computador e pode ligar ajudas de IA para máscaras, ruído e ampliação."
          }
        ],
        "items": [
          "A versão 5.8.0 saiu em 21 de dezembro de 2026; o commit mais recente lido no ramo principal é de 31 de dezembro de 2026.",
          "A IA é opcional e, segundo o [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), não tem componente em nuvem nem telemetria.",
          "A 5.8.0 traz o darktable-mcp, que permite a um agente de IA revelar imagens pelo Model Context Protocol.",
          "Versões oficiais: instaladores para Windows, imagem de disco para Apple Silicon e AppImage para Linux.",
          "Licença GPL-3.0, gratuito."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no manual, no código e nos problemas registrados do darktable, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o darktable."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O darktable é baixado de graça na página de instalação do projeto.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador x64 ou ARM64](https://www.darktable.org/install/)"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Imagem de disco para Apple Silicon](https://www.darktable.org/install/), macOS 13.5 ou mais novo"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage x86_64 ou aarch64](https://www.darktable.org/install/) ou o pacote da sua distribuição"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[darktable.org](https://www.darktable.org)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "O FAQ informa que não há versão oficial atual para Mac com Intel; a última foi a 5.6.1. Pacotes de distribuições podem vir sem IA, enquanto as versões oficiais a incluem. Não encontramos página de privacidade no site."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o darktable",
        "content": "**Antes de instalar, confira o acesso de agentes, os limites por plataforma e a troca de versão.**",
        "items": [
          "Conectar um agente de IA: o [aviso sobre a exportação](https://github.com/darktable-org/darktable/issues/23433), aberto em 9 de dezembro de 2026, diz que ele pode substituir arquivos existentes. Continuava aberto em 1º de janeiro de 2027, com uma [correção em um pull request aberto](https://github.com/darktable-org/darktable/pull/23647).",
          "Falha conhecida: segundo as notas do ramo de manutenção 5.8, o pacote do macOS não trazia o programa darktable-mcp.",
          "Atenção: segundo o [FAQ](https://www.darktable.org/about/faq/), as versões para Windows não são assinadas com certificado confiável, e a [página de instalação](https://www.darktable.org/install/) descreve alertas de segurança no macOS.",
          "Atualização: pelas notas de versão, biblioteca e configuração levadas à 5.8 deixam de funcionar na 5.6 ou anterior; faça backup antes."
        ],
        "note": "Lido em 25 de dezembro de 2026. Problemas e notas mudam; confira de novo antes de instalar."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "O que é o darktable?",
        "content": [
          "**O darktable junta uma mesa de luz para organizar fotos e uma câmara escura para revelar arquivos RAW.** A edição é não destrutiva: segundo o projeto, o original nunca é alterado. Também há suporte a captura conectada à câmera.",
          "A IA usa modelos pequenos e específicos para máscaras de objetos, redução de ruído em RGB e RAW e ampliação 2x ou 4x. O projeto afirma que ela não gera conteúdo novo. Os modelos são baixados quando você pede nas preferências e, segundo o [manual](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/), as imagens não saem do aparelho."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o darktable",
        "content": [
          "**Baixe na página de instalação, importe uma pasta e ative a IA se quiser.**"
        ],
        "numberedItems": [
          "Baixe o instalador, a imagem de disco ou o AppImage na [página de instalação](https://www.darktable.org/install/).",
          "Vindo da 5.6 ou anterior, faça antes backup da biblioteca e da configuração.",
          "Abra o darktable e importe uma pasta com o módulo de importação da mesa de luz.",
          "Abra uma foto na sala escura para revelá-la.",
          "Para a IA, ative-a nas preferências; numa instalação nova ela vem desligada.",
          "Baixe os modelos recomendados com o botão download default."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens vêm das notas de versão e do manual.**"
        ],
        "items": [
          "**Máscaras de objetos por IA.** Clique num assunto e um modelo como SAM 2.1 ou SegNext cria a máscara.",
          "**Restauração neural.** Remove ruído de arquivos RGB ou RAW e amplia imagens, também em lote.",
          "**Servidor MCP.** Pelo [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), ele usa por padrão uma biblioteca temporária na memória até você indicar a sua, e tem um modo somente leitura para mudanças na biblioteca.",
          "**Novidades da 5.8.0.** Simulação de filme, curva de saturação, módulo de contraste e textura, impressão no Windows e HDR no macOS e no Wayland.",
          "**Aceleração.** OpenCL na edição; na IA, segundo a [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), o Windows usa DirectML, o macOS CoreML e o Linux apenas a CPU, a menos que você instale um runtime de GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locais e hardware",
        "content": [
          "**Segundo o manual, a IA usa pequenos modelos por tarefa na CPU ou na GPU.**"
        ],
        "columns": [
          "Tarefa",
          "O que faz",
          "Nota documentada"
        ],
        "rows": [
          {
            "Tarefa": "Máscara de objeto",
            "O que faz": "Um clique no assunto cria a máscara",
            "Nota documentada": "Modelos como SAM 2.1, SegNext"
          },
          {
            "Tarefa": "Redução de ruído",
            "O que faz": "Remove ruído de imagens RGB",
            "Nota documentada": "Alternativa ao filtro clássico"
          },
          {
            "Tarefa": "Ruído em RAW",
            "O que faz": "Ruído e demosaico em uma passagem",
            "Nota documentada": "Salva um DNG LinearRaw"
          },
          {
            "Tarefa": "Ampliação",
            "O que faz": "Super-resolução 2x ou 4x",
            "Nota documentada": "Para imagens pequenas ou cortadas"
          }
        ],
        "note": "Aceleração segundo a [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/): o Windows usa DirectML, o macOS CoreML e o Linux a CPU, a menos que você instale um runtime de GPU. Não há mínimo de RAM informado."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Mascarar um assunto.** Clique com a máscara de objeto por IA e edite só essa área.",
          "**Limpar um RAW com ISO alto.** Rode a redução de ruído RAW; o resultado é salvo em DNG e importado.",
          "**Ampliar um recorte.** Amplie 2x ou 4x no neural restore.",
          "**Deixar um agente pré-visualizar.** Segundo o README, o darktable-mcp usa por padrão uma biblioteca temporária na memória."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o manual, a IA só roda quando você manda, na sua CPU ou GPU, sem inferência em nuvem nem analytics.** O darktable consulta, porém, o repositório de modelos para achar versões novas; essa verificação automática pode ser desligada.",
          "Com o servidor MCP é diferente: o agente conectado pode ser um serviço em nuvem, e o que o servidor devolve, como prévias e metadados, pode chegar até ele. Isso depende do agente, não do darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Fotógrafos que querem um fluxo RAW gratuito e local** e topam aprender um editor por módulos.",
          "**Quem quer tirar ruído ou mascarar com IA** sem enviar imagens.",
          "**Usuários avançados** que automatizam a revelação e sabem isolar um agente dos originais."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Aprendizado e compatibilidade.** O FAQ diz que o darktable não substitui diretamente o Lightroom e que edições de outros programas não são aproveitadas.",
          "**Qualidade e velocidade da IA.** O manual diz que os resultados variam e que ruído e ampliação são bem mais lentos na CPU.",
          "**Situação da correção.** O aviso continuava aberto em 1º de janeiro de 2027; um [pull request](https://github.com/darktable-org/darktable/pull/23647) que diz corrigi-lo não tinha sido incorporado.",
          "**Documentação.** As notas avisam que o manual ainda não está completo para a 5.8."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Atualizar sem backup.** Uma biblioteca da 5.8 não funciona mais na 5.6 ou anterior.",
          "**Aba de IA ausente.** Alguns pacotes de terceiros vêm sem IA; use uma versão oficial.",
          "**IA lenta no Linux.** O runtime incluído usa só a CPU até instalar um de GPU.",
          "**Esperar as edições do Lightroom.** Segundo o FAQ, edições de outros programas não são importadas corretamente.",
          "**Renomear arquivos fora do darktable.** O FAQ manda removê-los antes da biblioteca e reimportar.",
          "**Dar ao agente seus únicos originais.** O aviso sobre a exportação está aberto; use cópias."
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
            "Aplicativo": "[RapidRAW](/pt/power-local-llm/rapidraw-review)",
            "Plataformas": "Mac, Windows, Linux, Android",
            "Preço / licença": "Núcleo gratuito, nuvem paga / AGPL-3.0",
            "Principal diferença": "Editor RAW mais novo com máscaras de IA embutidas"
          },
          {
            "Aplicativo": "[digiKam](/pt/power-local-llm/digikam-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-2.0-or-later",
            "Principal diferença": "Mais voltado a grandes coleções"
          },
          {
            "Aplicativo": "[ON1 Photo RAW](/pt/power-local-llm/on1-photo-raw-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Editor comercial com suporte do fabricante"
          },
          {
            "Aplicativo": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Só ampliação, sem fluxo RAW"
          }
        ],
        "note": "Compare as condições atuais em cada página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É seguro baixar e instalar o darktable?",
            "a": "É software livre sob GPL-3.0, oferecido na página de instalação do projeto, e o manual diz que a IA não envia nada das suas imagens para fora do aparelho. As versões para Windows não são assinadas com certificado confiável e o macOS pode mostrar um aviso de segurança, segundo o FAQ e a página de instalação."
          },
          {
            "q": "O darktable é mesmo gratuito?",
            "a": "Sim. Ele é publicado sob a GPL versão 3, e as páginas consultadas não oferecem plano pago."
          },
          {
            "q": "Precisa de placa de vídeo?",
            "a": "As páginas consultadas não exigem; uma GPU acelera o processamento, e o manual recomenda fortemente um runtime de GPU para quem usa muito redução de ruído ou ampliação."
          },
          {
            "q": "Dá para desativar o servidor de agentes?",
            "a": "Ele é um programa à parte que uma ferramenta de IA precisa iniciar; nada indica que o aplicativo de mesa o execute sozinho."
          },
          {
            "q": "O darktable funciona offline?",
            "a": "O editor trabalha com arquivos locais. Os modelos de IA precisam ser baixados uma vez antes do uso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O darktable é um fluxo RAW gratuito, em desenvolvimento ativo, com IA local opcional bem documentada. O ponto fraco no momento é o jovem servidor para agentes: enquanto o aviso de sobrescrita estiver aberto, só o conectaríamos a cópias. Quem não usa agentes quase não é afetado, mas deve fazer backup antes de migrar para a 5.8."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[darktable.org](https://www.darktable.org) — site do projeto, lido em 25 de dezembro de 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — downloads e notas do macOS",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — notas de versão",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — recursos de IA",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — opções do servidor",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — aviso aberto",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — respostas sobre Mac Intel e assinatura",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — aceleração de IA por GPU",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — preferências de IA",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — pull request de correção aberto"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[RapidRAW Review](/pt/power-local-llm/rapidraw-review) — a alternativa gratuita mais próxima",
          "[digiKam Review](/pt/power-local-llm/digikam-review) — gestão e marcação de fotos",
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
    "title": "darktableレビュー：無料のローカルAI現像",
    "seoTitle": "darktableレビュー：無料のローカルAI現像",
    "intro": "[darktable](https://www.darktable.org)は、Mac・Windows・Linux向けの無料の写真ワークフロー兼RAW現像ソフト（GPL-3.0）です。バージョン5.8.0（2026年12月21日）には、手元のパソコンで動く任意のAI機能と、AIエージェントがエディターを操作できる新しいサーバーがあります。本レビューは公式サイト、マニュアル、ソースコード、課題管理を2026年12月25日に確認した内容に基づきます。",
    "metaDescription": "darktable 5.8.0は、手元で動く任意のAI機能を備えた無料のオープンソースRAW現像ソフトです。安全性、導入手順、GPU対応、MCPサーバーを解説します。",
    "twitterDescription": "darktable 5.8.0：AIマスク、ノイズ除去、拡大を手元のPCで行える無料RAW現像ソフト。安全性と導入手順。",
    "audience": "darktableを検討している写真愛好家向け。特にローカルAI機能を使う方や、写真ライブラリにAIエージェントを接続したい方に。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "darktable レビュー",
    "targetKeywords": [
      "darktable レビュー",
      "darktable AI機能",
      "darktable MCPサーバー",
      "darktable 5.8",
      "Lightroom 代替 無料",
      "darktable ノイズ除去 AI"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktableは、AIマスク、ノイズ除去、拡大を備えた無料のRAW現像ソフトで、マニュアルによるとすべて手元のパソコンで動き、クラウドもテレメトリーもありません。** AI機能は有効にするまでオフです。AIエージェントに操作させる場合はコピーで作業し、下の書き出しに関する未解決報告を確認してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "darktableはダウンロードして使っても安全ですか？",
        "answer": "darktableはGPL-3.0のオープンソースソフトで、公式の[インストールページ](https://www.darktable.org/install/)から入手できます。マニュアルによるとAIはローカルで動き、クラウド推論も分析もありません。プロジェクトによるとWindows版は信頼された証明書で署名されていないため、警告が出ることがあります。更新前にライブラリをバックアップしてください。",
        "bullets": [
          "公式ページか利用中のディストリビューションから入手します。",
          "5.8に移る前にライブラリと付属ファイルをバックアップします。",
          "AIエージェントには写真のコピーを使います。書き出しの[報告](https://github.com/darktable-org/darktable/issues/23433)は未解決です。"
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
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "darktableをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "darktableとは",
        "anchor": "what-is-darktable"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "AIモデル",
        "anchor": "local-models"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "who-should-not-use"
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
            "text": "darktableは、元ファイルを変更せずにRAW写真を整理・現像する無料のオープンソースソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "カメラのRAWファイルを自分のパソコンで整理・編集し、マスク作成やノイズ除去、拡大のAI機能を必要に応じて使えます。"
          }
        ],
        "items": [
          "5.8.0は2026年12月21日公開。確認したメインブランチの最新コミットは2026年12月31日です。",
          "AI機能は任意で、[マニュアル](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)によるとクラウド処理もテレメトリもありません。",
          "5.8.0で、AIエージェントがModel Context Protocol経由で現像できるdarktable-mcpが加わりました。",
          "公式版はWindowsインストーラー、Apple Silicon用ディスクイメージ、Linux用AppImageです。",
          "ライセンスはGPL-3.0で、無料です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "darktableの公式サイト、マニュアル、ソースコード、課題一覧を2026年12月25日に確認した内容です。PromptQuorumはインストール、実行、計測をしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**darktableは公式のインストールページから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先・内容": "[x64またはARM64用インストーラー](https://www.darktable.org/install/)"
          },
          {
            "項目": "Mac",
            "入手先・内容": "[Apple Silicon用ディスクイメージ](https://www.darktable.org/install/)、macOS 13.5以降"
          },
          {
            "項目": "Linux",
            "入手先・内容": "[x86_64またはaarch64のAppImage](https://www.darktable.org/install/)、または各ディストリビューションのパッケージ"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[darktable.org](https://www.darktable.org)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "FAQによると、Intel Mac向けの公式版は現在なく、最後は5.6.1でした。ディストリビューション版はAI機能なしの場合がありますが、公式版には含まれます。サイトにプライバシーポリシーのページは見つかりませんでした。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "darktableをインストールする前に",
        "content": "**インストール前に、エージェントのアクセス範囲、対応環境の制限、バージョン移行を確認しましょう。**",
        "items": [
          "AIエージェントの接続：2026年12月9日の[書き出し機能の報告](https://github.com/darktable-org/darktable/issues/23433)は、既存ファイルを置き換える可能性があるとしています。2027年1月1日時点で未解決ですが、[修正は未マージのプルリクエスト](https://github.com/darktable-org/darktable/pull/23647)にあります。",
          "既知の不足：5.8保守ブランチのリリースノートによると、macOS版にはdarktable-mcpが含まれていませんでした。",
          "注意点：[FAQ](https://www.darktable.org/about/faq/)によるとWindows版は信頼された証明書で署名されておらず、[インストールページ](https://www.darktable.org/install/)にはmacOSのセキュリティ警告の説明があります。",
          "移行：リリースノートによると、5.8に移したライブラリと設定は5.6以前では使えなくなります。先にバックアップしてください。"
        ],
        "note": "2026年12月25日確認。課題やノートは変わるため、インストール前に再確認してください。"
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "darktableとは",
        "content": [
          "**darktableは、写真を仕分ける「ライトテーブル」とRAWを現像する「暗室」を組み合わせたソフトです。** 編集は非破壊で、プロジェクトによると元画像は変更されません。テザー撮影にも対応します。",
          "AI部分は、オブジェクトマスク、RGBとRAWのノイズ除去、2倍・4倍の拡大に小型の専用モデルを使います。新しい絵柄は生成しないとされています。モデルは設定画面で指示したときにダウンロードされ、[マニュアル](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)によると画像は端末の外に送られません。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "darktableの導入手順",
        "content": [
          "**インストールページから入手し、フォルダーを読み込み、必要ならAIを有効にします。**"
        ],
        "numberedItems": [
          "[インストールページ](https://www.darktable.org/install/)からインストーラー、ディスクイメージ、AppImageを入手します。",
          "5.6以前から更新する場合は、先にライブラリと設定をバックアップします。",
          "darktableを起動し、ライトテーブルのインポートモジュールでフォルダーを読み込みます。",
          "暗室で写真を開いて現像します。",
          "AIを使うには設定で有効にします。新規インストールではオフです。",
          "download defaultボタンで推奨モデルを取得します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はリリースノートとマニュアルに基づきます。**"
        ],
        "items": [
          "**AIオブジェクトマスク。** 被写体をクリックすると、SAM 2.1やSegNextなどのモデルがマスクを作ります。",
          "**ニューラル復元。** RGBやRAWのノイズ除去と拡大を一括処理できます。",
          "**MCPサーバー。** [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)によると、ライブラリを指定しない限りメモリ上の一時ライブラリを使い、ライブラリ変更を止める読み取り専用オプションがあります。",
          "**5.8.0の新機能。** フィルムシミュレーション、彩度カーブ、コントラストと質感のモジュール、Windowsでの印刷、macOSとWaylandでのHDR表示。",
          "**高速化。** 編集はOpenCL。AIは[GPUのページ](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)によると、WindowsはDirectML、macOSはCoreMLを使い、Linuxは追加ランタイムがなければCPU処理です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルAIモデルとハードウェア",
        "content": [
          "**マニュアルによると、AIは用途ごとの小型モデルがCPUまたはGPUで動きます。**"
        ],
        "columns": [
          "タスク",
          "内容",
          "記載の補足"
        ],
        "rows": [
          {
            "タスク": "オブジェクトマスク",
            "内容": "被写体をクリックしてマスク作成",
            "記載の補足": "SAM 2.1やSegNextなど"
          },
          {
            "タスク": "ノイズ除去",
            "内容": "RGB画像のノイズを除去",
            "記載の補足": "従来の除去の代替"
          },
          {
            "タスク": "RAWノイズ除去",
            "内容": "除去とデモザイクを一度に処理",
            "記載の補足": "LinearRaw DNGで保存"
          },
          {
            "タスク": "アップスケール",
            "内容": "2倍または4倍の超解像",
            "記載の補足": "小さい画像や切り抜き向け"
          }
        ],
        "note": "[GPUのページ](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)によると、WindowsはDirectML、macOSはCoreMLを使い、LinuxはGPU用ランタイムを入れない限りCPUです。必要RAMの記載はありません。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**被写体をマスクする。** AIオブジェクトマスクでクリックし、その範囲だけを編集します。",
          "**高感度RAWを整える。** RAWノイズ除去を実行すると、DNGとして保存され読み込まれます。",
          "**切り抜きを拡大する。** neural restoreで2倍または4倍に拡大します。",
          "**エージェントに確認させる。** READMEによると、darktable-mcpは既定でメモリ上の一時ライブラリを使います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**マニュアルによると、AIは操作したときだけ自分のCPUやGPUで動き、クラウド推論も利用状況の収集もありません。** ただし導入済みモデルの新版はリポジトリに問い合わせて確認します。この自動確認はオフにできます。",
          "MCPサーバーは事情が異なります。接続するエージェントがクラウドサービスの場合、プレビューやメタデータなどサーバーの返す内容がそのサービスに届くことがあります。これはエージェント側の仕組み次第です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクトの説明です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**無料でローカル完結のRAWワークフローが欲しく**、モジュール式の操作を学ぶ意欲のある方。",
          "**画像をアップロードせずにAIでノイズ除去やマスク**をしたい方。",
          "**現像を自動化したい方**で、エージェントを元画像から分離できる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "**習熟と互換性。** FAQによると、darktableはLightroomのそのままの置き換えではなく、他ソフトの編集内容は引き継げません。",
          "**AIの品質と速度。** マニュアルによると結果にはばらつきがあり、ノイズ除去と拡大はCPUでは大幅に遅くなります。",
          "**修正状況。** 書き出しの報告は2027年1月1日時点で未解決で、修正するとされる[プルリクエスト](https://github.com/darktable-org/darktable/pull/23647)は未マージでした。",
          "**ドキュメント。** リリースノートによると、5.8向けのマニュアルはまだ未完成です。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**バックアップせずに更新する。** 5.8のライブラリは5.6以前では使えなくなります。",
          "**AIタブがない。** 第三者のパッケージはAIなしの場合があります。公式版を使います。",
          "**LinuxでAIが遅い。** 同梱ランタイムはGPU用を入れるまでCPUのみです。",
          "**Lightroomの編集を期待する。** FAQによると他ソフトの編集は正しく読み込めません。",
          "**darktableの外でファイル名を変える。** FAQは先にライブラリから削除して再読み込みするよう案内しています。",
          "**唯一の原本をエージェントに渡す。** 書き出しの報告は未解決です。コピーを使ってください。"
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
            "アプリ": "[RapidRAW](/ja/power-local-llm/rapidraw-review)",
            "対応環境": "Mac, Windows, Linux, Android",
            "価格／ライセンス": "本体無料・クラウド有料／AGPL-3.0",
            "主な違い": "AIマスク内蔵の新しいRAWエディター"
          },
          {
            "アプリ": "[digiKam](/ja/power-local-llm/digikam-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／GPL-2.0-or-later",
            "主な違い": "大量の写真整理により重点"
          },
          {
            "アプリ": "[ON1 Photo RAW](/ja/power-local-llm/on1-photo-raw-review)",
            "対応環境": "Mac, Windows",
            "価格／ライセンス": "有料／プロプライエタリ",
            "主な違い": "メーカーサポートのある商用ソフト"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "拡大専用でRAWワークフローはない"
          }
        ],
        "note": "最新の条件は各ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "darktableはダウンロードやインストールをしても安全ですか？",
            "a": "GPL-3.0のオープンソースソフトで、公式のインストールページで配布されています。マニュアルによるとAIが画像の情報を端末の外に送ることはありません。FAQとインストールページによると、Windows版は信頼された証明書で署名されておらず、macOSではセキュリティ警告が出ることがあります。"
          },
          {
            "q": "darktableは本当に無料ですか？",
            "a": "はい。GPL version 3で公開されており、確認したページに有料プランはありません。"
          },
          {
            "q": "グラフィックボードは必要ですか？",
            "a": "確認したページに必須の記載はありません。GPUがあれば高速になり、AIのノイズ除去や拡大をよく使うならGPUランタイムが強く推奨されています。"
          },
          {
            "q": "日本語で使えますか？",
            "a": "公式の翻訳者一覧に日本語があり、リポジトリにも日本語の翻訳ファイル（ja.po）があります。翻訳の網羅度は確認していません。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "編集はローカルのファイルに対して行います。AIモデルは使う前に一度ダウンロードが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総合評価",
        "content": "darktableは開発が活発な無料のRAWワークフローで、任意のローカルAIの仕組みも明確に説明されています。現時点の弱点は始まったばかりのエージェント用サーバーです。上書きの報告が未解決のうちは、コピーにだけ接続するのが賢明でしょう。エージェントを使わないなら影響は小さいものの、5.8への移行前にはバックアップを取ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[darktable.org](https://www.darktable.org) — 公式サイト（2026年12月25日確認）",
          "[darktable.org/install](https://www.darktable.org/install/) — ダウンロードとmacOSの注意",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — リリースノート",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — AI機能",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — サーバーのオプション",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — 未解決の報告",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Macと署名の回答",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — AIのGPUアクセラレーション",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — AI設定",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — 未マージの修正プルリクエスト"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[RapidRAW Review](/ja/power-local-llm/rapidraw-review) — 最も近い無料の代替",
          "[digiKam Review](/ja/power-local-llm/digikam-review) — 写真管理とタグ付け",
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
    "title": "darktable评测：带本地AI的免费RAW修图软件",
    "seoTitle": "darktable评测：带本地AI的免费RAW修图软件",
    "intro": "[darktable](https://www.darktable.org) 是一款免费的照片工作流与 RAW 冲印软件（GPL-3.0），支持 Mac、Windows 和 Linux。5.8.0 版（2026 年 12 月 21 日）提供可选的、在本机运行的 AI 工具，并新增了让 AI 智能体操控编辑器的服务器。本文依据该项目的官网、手册、源代码和问题跟踪器（2026 年 12 月 25 日查阅）。",
    "metaDescription": "darktable 5.8.0 是免费开源的 RAW 编辑器，带有在本机运行的可选 AI 功能。本文介绍安全性、安装步骤、GPU 支持和 MCP 服务器。",
    "twitterDescription": "darktable 5.8.0：免费 RAW 编辑器，在本机完成 AI 蒙版、降噪与放大。安全性与安装。",
    "audience": "适合正在考虑 darktable 的摄影者，尤其是想使用本地 AI 工具或把 AI 智能体接到照片库的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "darktable 评测",
    "targetKeywords": [
      "darktable 评测",
      "darktable AI 功能",
      "darktable MCP 服务器",
      "darktable 5.8",
      "免费 Lightroom 替代",
      "darktable AI 降噪"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable 在免费的 RAW 编辑器里提供 AI 蒙版、降噪和放大，手册称全部在你的电脑上运行，没有云端，也没有遥测。** AI 功能在启用前是关闭的。如果让 AI 智能体控制 darktable，请使用副本，并查看下文尚未解决的导出报告。",
    "quickAnswerTop": {
      "zh": {
        "question": "darktable 下载和使用安全吗？",
        "answer": "darktable 是 GPL-3.0 开源软件，从项目的[安装页面](https://www.darktable.org/install/)下载；手册称其 AI 在本地运行，没有云端推理，也不做分析统计。项目说明 Windows 版本未用受信任的证书签名，因此 Windows 可能弹出警告。升级前请备份图库。",
        "bullets": [
          "从官方页面或你的发行版下载。",
          "升级到 5.8 前备份图库和附属文件。",
          "给 AI 智能体使用照片副本：一条导出[报告](https://github.com/darktable-org/darktable/issues/23433)尚未关闭。"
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
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装 darktable 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "darktable 是什么？",
        "anchor": "what-is-darktable"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "AI 模型",
        "anchor": "local-models"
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
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未确认事项",
        "anchor": "who-should-not-use"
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
            "text": "darktable 是免费开源软件，可管理并冲印 RAW 照片，且不改动原始文件。"
          },
          {
            "type": "plain-terms",
            "text": "你在自己的电脑上整理、编辑相机 RAW 文件，需要时可开启蒙版、降噪和放大的 AI 辅助。"
          }
        ],
        "items": [
          "5.8.0 于 2026 年 12 月 21 日发布；查阅到的主分支最新提交为 2026 年 12 月 31 日。",
          "AI 工具为可选项，[手册](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)称没有云端组件和遥测。",
          "5.8.0 新增 darktable-mcp，AI 智能体可通过 Model Context Protocol 冲印图片。",
          "官方版本：Windows 安装程序、Apple Silicon 磁盘映像和 Linux AppImage。",
          "GPL-3.0 许可证，免费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 darktable 官网、手册、源代码和问题列表（2026 年 12 月 25 日查阅）。PromptQuorum 未安装、运行或跑分。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**darktable 可从项目安装页面免费下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[x64 或 ARM64 安装程序](https://www.darktable.org/install/)"
          },
          {
            "项目": "Mac",
            "获取方式": "[Apple Silicon 磁盘映像](https://www.darktable.org/install/)，需 macOS 13.5 或更高"
          },
          {
            "项目": "Linux",
            "获取方式": "[x86_64 或 aarch64 AppImage](https://www.darktable.org/install/)，或发行版软件包"
          },
          {
            "项目": "官方网站",
            "获取方式": "[darktable.org](https://www.darktable.org)"
          },
          {
            "项目": "源代码",
            "获取方式": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "常见问题称目前没有面向 Intel Mac 的官方版本，最后一版是 5.6.1。发行版软件包可能不含 AI 功能，官方版本则包含。官网上未找到单独的隐私政策页面。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 darktable 之前",
        "content": "**安装前请确认智能体的访问范围、各平台限制和版本升级影响。**",
        "items": [
          "接入 AI 智能体：2026 年 12 月 9 日的[导出工具报告](https://github.com/darktable-org/darktable/issues/23433)称它可能替换现有文件。截至 2027 年 1 月 1 日仍未关闭，[修复位于尚未合并的拉取请求](https://github.com/darktable-org/darktable/pull/23647)中。",
          "已知缺失：5.8 维护分支的发布说明称，macOS 安装包中缺少 darktable-mcp 程序。",
          "注意：[常见问题](https://www.darktable.org/about/faq/)称 Windows 版本没有用受信任证书签名，[安装页面](https://www.darktable.org/install/)也说明了 macOS 的安全警告。",
          "升级：发布说明称，升级到 5.8 后的库和配置无法再用于 5.6 或更早版本，请先备份。"
        ],
        "note": "查阅日期 2026 年 12 月 25 日。问题状态和说明会变化，安装前请再确认。"
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "darktable 是什么？",
        "content": [
          "**darktable 把整理照片的“看片台”和冲印 RAW 的“暗房”结合在一起。** 编辑是非破坏性的，项目称原图从不被修改，也支持联机拍摄。",
          "AI 部分使用针对特定任务的小型模型，用于对象蒙版、RGB 与 RAW 降噪以及 2 倍或 4 倍放大。项目声明它不生成新的画面内容。模型在你于偏好设置中请求时下载，[手册](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)称图片不会离开设备。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 darktable",
        "content": [
          "**从安装页面下载，导入文件夹，需要时再启用 AI。**"
        ],
        "numberedItems": [
          "从[安装页面](https://www.darktable.org/install/)下载安装程序、磁盘映像或 AppImage。",
          "从 5.6 或更早版本升级时，先备份图库和配置。",
          "启动 darktable，在光桌中用导入模块导入文件夹。",
          "在暗房中打开照片进行处理。",
          "要使用 AI，请在首选项中启用；全新安装默认关闭。",
          "用 download default 按钮下载推荐模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自发布说明和手册。**"
        ],
        "items": [
          "**AI 对象蒙版。** 点击主体，SAM 2.1 或 SegNext 等模型生成蒙版。",
          "**神经网络修复。** 对 RGB 或 RAW 文件降噪并放大图片，支持批量处理。",
          "**MCP 服务器。** 据 [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)，除非指定你自己的库，否则默认使用内存中的临时库，并提供限制库修改的只读参数。",
          "**5.8.0 新增。** 胶片模拟、饱和度曲线、对比与纹理模块、Windows 打印，以及 macOS 和 Wayland 的 HDR 显示。",
          "**硬件加速。** 编辑使用 OpenCL；AI 方面，[GPU 页面](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)称 Windows 用 DirectML、macOS 用 CoreML，Linux 若不另装 GPU 运行库则用 CPU。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地 AI 模型与硬件",
        "content": [
          "**手册称 AI 用各任务的小型模型在 CPU 或 GPU 上运行。**"
        ],
        "columns": [
          "任务",
          "作用",
          "文档说明"
        ],
        "rows": [
          {
            "任务": "对象蒙版",
            "作用": "点击主体生成蒙版",
            "文档说明": "SAM 2.1、SegNext 等模型"
          },
          {
            "任务": "降噪",
            "作用": "去除 RGB 图像噪点",
            "文档说明": "可替代传统降噪"
          },
          {
            "任务": "RAW 降噪",
            "作用": "一次完成降噪与去马赛克",
            "文档说明": "保存为 LinearRaw DNG"
          },
          {
            "任务": "放大",
            "作用": "2 倍或 4 倍超分辨率",
            "文档说明": "适合小图或裁剪图"
          }
        ],
        "note": "据 [GPU 页面](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)：Windows 用 DirectML，macOS 用 CoreML，Linux 在安装 GPU 运行库前使用 CPU。未给出内存下限。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**给主体做蒙版。** 用 AI 对象蒙版点击主体，只编辑该区域。",
          "**清理高感光 RAW。** 运行 RAW 降噪，结果保存为新的 DNG 并导入。",
          "**放大裁剪图。** 在 neural restore 中放大 2 倍或 4 倍。",
          "**让智能体预览修改。** README 称 darktable-mcp 默认使用内存中的临时图库。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据手册，AI 只在你触发时运行在本机 CPU 或 GPU 上，没有云端推理，也不做分析统计。** 不过 darktable 会向模型仓库查询已装模型的新版本，该自动检查可以关闭。",
          "MCP 服务器则不同：所接的智能体可能是云服务，服务器返回的内容（如预览和元数据）可能因此传到该服务。这取决于智能体，而非 darktable。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目自身的说明。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**想要免费、本地的 RAW 工作流**并愿意学习模块化编辑器的摄影者。",
          "**想用 AI 降噪或蒙版**而不上传图片的人。",
          "**喜欢自动化冲印**且能把智能体与原片隔离的进阶用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未确认事项",
        "items": [
          "**上手与兼容。** 常见问题称 darktable 并非 Lightroom 的直接替代品，其他软件的编辑结果无法沿用。",
          "**AI 质量与速度。** 手册称结果因图而异，降噪和放大在 CPU 上慢很多。",
          "**修复状态。** 截至 2027 年 1 月 1 日导出报告仍未关闭；声称修复它的[拉取请求](https://github.com/darktable-org/darktable/pull/23647)尚未合并。",
          "**文档。** 发布说明称 5.8 的手册尚不完整。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**不备份就升级。** 5.8 的图库无法再用于 5.6 或更早版本。",
          "**没有 AI 选项页。** 第三方打包版本可能不含 AI，请用官方版本。",
          "**Linux 上 AI 很慢。** 自带运行库在安装 GPU 版之前只用 CPU。",
          "**指望沿用 Lightroom 的修改。** FAQ 称其他软件的编辑无法正确导入。",
          "**在 darktable 外改文件名。** FAQ 建议先从图库移除再重新导入。",
          "**把唯一原片交给智能体。** 导出报告尚未关闭，请用副本。"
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
            "应用": "[RapidRAW](/zh/power-local-llm/rapidraw-review)",
            "平台": "Mac, Windows, Linux, Android",
            "价格／许可证": "核心免费、云服务收费 / AGPL-3.0",
            "主要区别": "较新的 RAW 编辑器，内置 AI 蒙版"
          },
          {
            "应用": "[digiKam](/zh/power-local-llm/digikam-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / GPL-2.0-or-later",
            "主要区别": "更侧重大型照片库管理"
          },
          {
            "应用": "[ON1 Photo RAW](/zh/power-local-llm/on1-photo-raw-review)",
            "平台": "Mac, Windows",
            "价格／许可证": "付费 / 闭源",
            "主要区别": "有厂商支持的商业软件"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "仅做放大，没有 RAW 工作流"
          }
        ],
        "note": "请到各页面核对当前条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "下载和安装 darktable 安全吗？",
            "a": "它是 GPL-3.0 开源软件，在项目安装页面提供；手册称其 AI 不会把有关你图像的任何内容发送到设备之外。据 FAQ 和安装页面，Windows 版本未用受信任证书签名，macOS 可能显示安全警告。"
          },
          {
            "q": "darktable 真的免费吗？",
            "a": "是的。它以 GPL 第 3 版发布，查阅过的页面没有付费方案。"
          },
          {
            "q": "必须要独立显卡吗？",
            "a": "查阅的页面没有这样要求；GPU 能加快处理，若经常使用 AI 降噪或放大，手册强烈建议安装 GPU 运行库。"
          },
          {
            "q": "智能体服务器能关掉吗？",
            "a": "它是独立程序，需要由 AI 工具启动；没有资料显示桌面应用会自行运行它。"
          },
          {
            "q": "darktable 能离线使用吗？",
            "a": "编辑器处理本地文件。AI 模型在使用前需下载一次。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "darktable 是持续活跃开发的免费 RAW 工作流，可选的本地 AI 设计有清晰文档。目前的薄弱点是刚推出的智能体服务器：在覆盖文件的报告关闭前，我们只会让它接触副本。不用智能体的人影响不大，但升级到 5.8 前请先备份。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[darktable.org](https://www.darktable.org) — 项目官网，2026 年 12 月 25 日查阅",
          "[darktable.org/install](https://www.darktable.org/install/) — 下载与 macOS 说明",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — 发布说明",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — AI 功能",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — 服务器选项",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — 未解决的报告",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — 关于 Intel Mac 和签名的回答",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — AI 的 GPU 加速",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — AI 首选项",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — 尚未合并的修复拉取请求"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[RapidRAW Review](/zh/power-local-llm/rapidraw-review) — 最接近的免费替代品",
          "[digiKam Review](/zh/power-local-llm/digikam-review) — 照片管理与标签",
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
    "title": "مراجعة darktable: محرر RAW مجاني بذكاء محلي",
    "seoTitle": "مراجعة darktable: محرر RAW مجاني بذكاء محلي",
    "intro": "[darktable](https://www.darktable.org) تطبيق مجاني لتنظيم الصور ومعالجة ملفات RAW برخصة GPL-3.0 لأنظمة Mac وWindows وLinux. يضيف الإصدار 5.8.0 (21 ديسمبر 2026) أدوات ذكاء اصطناعي اختيارية تعمل على جهازك، وخادماً جديداً يتيح لوكيل ذكي التحكم بالمحرر. تستند هذه المراجعة إلى موقع المشروع ودليله وشيفرته وسجل مشكلاته، وقد قُرئت في 25 ديسمبر 2026.",
    "metaDescription": "darktable 5.8.0 محرر RAW مجاني ومفتوح المصدر بذكاء اصطناعي اختياري يعمل على جهازك. الأمان والتثبيت ودعم المعالج الرسومي وخادم MCP.",
    "twitterDescription": "darktable 5.8.0: محرر RAW مجاني بأقنعة وإزالة تشويش وتكبير بالذكاء على جهازك. الأمان والتثبيت.",
    "audience": "للمصورين الذين يفكرون في darktable، وخصوصاً من يريد استخدام أدوات الذكاء المحلي أو توصيل وكيل ذكي بمكتبة صوره.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة darktable",
    "targetKeywords": [
      "مراجعة darktable",
      "ميزات الذكاء في darktable",
      "خادم MCP لـ darktable",
      "darktable 5.8",
      "بديل مجاني لـ Lightroom",
      "إزالة التشويش darktable"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**يقدم darktable أقنعة وإزالة تشويش وتكبيراً بالذكاء الاصطناعي في محرر RAW مجاني يعمل، بحسب دليله، على جهازك بلا سحابة وبلا قياس عن بُعد.** أدوات الذكاء مطفأة حتى تفعّلها. وإن أردت أن يتحكم وكيل ذكي بالبرنامج فاعمل على نسخ واطّلع على بلاغ التصدير المفتوح أدناه.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل darktable آمن للتنزيل والاستخدام؟",
        "answer": "darktable برنامج مفتوح المصدر برخصة GPL-3.0 يُنزّل من [صفحة التثبيت](https://www.darktable.org/install/) الرسمية، ويقول الدليل إن الذكاء يعمل محلياً بلا استدلال سحابي وبلا تحليلات. ويقول المشروع إن إصدارات Windows غير موقّعة بشهادة موثوقة، فقد يظهر تحذير. انسخ مكتبتك احتياطياً قبل الترقية.",
        "bullets": [
          "نزّل من الصفحة الرسمية أو من توزيعتك.",
          "انسخ المكتبة والملفات المرافقة قبل الانتقال إلى 5.8.",
          "مع وكيل ذكي استخدم نسخة من صورك: [بلاغ التصدير](https://github.com/darktable-org/darktable/issues/23433) ما زال مفتوحاً."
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
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "قبل تثبيت darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو darktable؟",
        "anchor": "what-is-darktable"
      },
      {
        "label": "التثبيت",
        "anchor": "setup"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
      },
      {
        "label": "نماذج الذكاء",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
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
            "text": "darktable تطبيق مجاني مفتوح المصدر ينظّم صور RAW ويعالجها دون تغيير الملف الأصلي."
          },
          {
            "type": "plain-terms",
            "text": "ترتّب ملفات الكاميرا الخام وتعدّلها على حاسوبك، ويمكنك تشغيل أدوات ذكية للأقنعة وإزالة التشويش والتكبير."
          }
        ],
        "items": [
          "صدر الإصدار 5.8.0 في 21 ديسمبر 2026، وآخر إيداع مقروء في الفرع الرئيسي بتاريخ 31 ديسمبر 2026.",
          "أدوات الذكاء اختيارية، ويقول [الدليل](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) إنها بلا مكوّن سحابي ولا قياس عن بُعد.",
          "يضيف 5.8.0 برنامج darktable-mcp الذي يتيح لوكيل ذكي معالجة الصور عبر Model Context Protocol.",
          "الإصدارات الرسمية: مثبّتات Windows وصورة قرص لـ Apple Silicon وملفات AppImage لنظام Linux.",
          "الرخصة GPL-3.0 والتطبيق مجاني."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "اعتماداً على موقع darktable ودليله وشيفرته وسجل مشكلاته كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يمكن تنزيل darktable مجاناً من صفحة التثبيت الخاصة بالمشروع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت x64 أو ARM64](https://www.darktable.org/install/)"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[صورة قرص لـ Apple Silicon](https://www.darktable.org/install/)، macOS 13.5 أو أحدث"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[AppImage لمعمارية x86_64 أو aarch64](https://www.darktable.org/install/) أو حزمة توزيعتك"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[darktable.org](https://www.darktable.org)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "تذكر الأسئلة الشائعة أنه لا يوجد حالياً إصدار رسمي لأجهزة Mac بمعالج Intel وأن آخرها 5.6.1. قد تأتي حزم التوزيعات دون ميزات الذكاء، بينما تشملها الإصدارات الرسمية. ولم نجد صفحة خصوصية مستقلة في الموقع."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت darktable",
        "content": "**راجع صلاحيات الوكيل وقيود المنصات وأثر الترقية قبل التثبيت.**",
        "items": [
          "توصيل وكيل ذكي: يقول [بلاغ أداة التصدير](https://github.com/darktable-org/darktable/issues/23433) المفتوح في 9 ديسمبر 2026 إنها قد تستبدل ملفات موجودة. وكان مفتوحاً في 1 يناير 2027، مع [إصلاح في طلب دمج لم يُدمج بعد](https://github.com/darktable-org/darktable/pull/23647).",
          "نقص معروف: تذكر ملاحظات فرع الصيانة 5.8 أن حزمة macOS خلت من برنامج darktable-mcp.",
          "انتبه: تقول [الأسئلة الشائعة](https://www.darktable.org/about/faq/) إن إصدارات Windows غير موقّعة بشهادة موثوقة، وتشرح [صفحة التثبيت](https://www.darktable.org/install/) تحذيرات الأمان في macOS.",
          "الترقية: تذكر ملاحظات الإصدار أن المكتبة والإعدادات بعد 5.8 لا تعود صالحة مع 5.6 وما قبله، فخذ نسخة احتياطية أولاً."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. البلاغات والملاحظات تتغير، فراجعها قبل التثبيت."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "ما هو darktable؟",
        "content": [
          "**يجمع darktable بين «طاولة ضوئية» لفرز الصور و«غرفة مظلمة» لمعالجة ملفات RAW.** التعديل غير متلف، ويقول المشروع إن الأصل لا يُغيَّر أبداً، كما يدعم التصوير المتصل بالكاميرا.",
          "يستخدم جانب الذكاء نماذج صغيرة متخصصة لأقنعة العناصر وإزالة التشويش من RGB وRAW والتكبير 2x أو 4x. ويصرّح المشروع بأنه لا يولّد محتوى جديداً. تُنزَّل النماذج حين تطلبها من الإعدادات، ويقول [الدليل](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) إن الصور لا تغادر الجهاز."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت darktable",
        "content": [
          "**نزّل من صفحة التثبيت واستورد مجلداً ثم فعّل الذكاء إن أردت.**"
        ],
        "numberedItems": [
          "نزّل المثبّت أو صورة القرص أو AppImage من [صفحة التثبيت](https://www.darktable.org/install/).",
          "عند الترقية من 5.6 أو أقدم انسخ المكتبة والإعدادات أولاً.",
          "شغّل darktable واستورد مجلداً بوحدة الاستيراد في طاولة الضوء.",
          "افتح صورة في الغرفة المظلمة لمعالجتها.",
          "لاستخدام الذكاء فعّله من التفضيلات فهو مطفأ في التثبيت الجديد.",
          "نزّل النماذج المقترحة بزر download default."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه البنود مأخوذة من ملاحظات الإصدار والدليل.**"
        ],
        "items": [
          "**أقنعة العناصر بالذكاء.** انقر على العنصر فيبني نموذج مثل SAM 2.1 أو SegNext القناع.",
          "**الترميم العصبي.** إزالة التشويش من ملفات RGB أو RAW وتكبير الصور مع معالجة دفعية.",
          "**خادم MCP.** حسب [ملف README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) يستخدم مكتبة مؤقتة في الذاكرة ما لم تحدد مكتبتك، وله خيار قراءة فقط يمنع تغيير المكتبة.",
          "**الجديد في 5.8.0.** محاكاة الفيلم ومنحنى الإشباع ووحدة التباين والملمس والطباعة على Windows وعرض HDR على macOS وWayland.",
          "**التسريع.** يستخدم التعديل OpenCL، وللذكاء يقول [دليل GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) إن Windows يعتمد DirectML وmacOS يعتمد CoreML وLinux يعمل على المعالج ما لم تثبّت بيئة GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "نماذج الذكاء المحلية والعتاد",
        "content": [
          "**بحسب الدليل يعمل الذكاء بنماذج صغيرة لكل مهمة على المعالج أو المعالج الرسومي.**"
        ],
        "columns": [
          "المهمة",
          "ما تفعله",
          "ملاحظة موثقة"
        ],
        "rows": [
          {
            "المهمة": "قناع العنصر",
            "ما تفعله": "النقر على العنصر ينشئ قناعاً",
            "ملاحظة موثقة": "نماذج مثل SAM 2.1 وSegNext"
          },
          {
            "المهمة": "إزالة التشويش",
            "ما تفعله": "تزيل التشويش من صور RGB",
            "ملاحظة موثقة": "بديل للفلتر التقليدي"
          },
          {
            "المهمة": "تشويش RAW",
            "ما تفعله": "إزالة التشويش وإعادة التلوين معاً",
            "ملاحظة موثقة": "تحفظ DNG بصيغة LinearRaw"
          },
          {
            "المهمة": "التكبير",
            "ما تفعله": "دقة فائقة 2x أو 4x",
            "ملاحظة موثقة": "للصور الصغيرة أو المقصوصة"
          }
        ],
        "note": "بحسب [صفحة المعالج الرسومي](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) يستخدم Windows تقنية DirectML ويستخدم macOS تقنية CoreML ويعمل Linux على المعالج ما لم تثبّت مكتبة للمعالج الرسومي. ولا يُذكر حد أدنى للذاكرة."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تحديد عنصر بقناع.** انقر عليه بقناع العنصر بالذكاء وعدّل تلك المنطقة وحدها.",
          "**تنظيف ملف RAW بحساسية عالية.** شغّل إزالة تشويش RAW فيُحفظ الناتج ملف DNG ويُستورد.",
          "**تكبير قص.** كبّر 2x أو 4x في neural restore.",
          "**معاينة التعديلات عبر وكيل.** بحسب README يستخدم darktable-mcp افتراضياً مكتبة مؤقتة في الذاكرة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**حسب الدليل لا يعمل الذكاء إلا بأمرك وعلى معالجك أو بطاقتك، دون استدلال سحابي أو تحليلات.** لكن darktable يسأل مستودع النماذج عن إصدارات أحدث للنماذج المثبتة، ويمكنك إيقاف هذا الفحص التلقائي.",
          "أما خادم MCP فمختلف: قد يكون الوكيل المتصل خدمة سحابية، وعندها قد تصل إليها مخرجات الخادم مثل المعاينات والبيانات الوصفية. يعتمد ذلك على الوكيل لا على darktable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع نفسه."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون الراغبون في سير عمل RAW مجاني ومحلي** والمستعدون لتعلّم محرر قائم على الوحدات.",
          "**من يريد إزالة التشويش أو بناء الأقنعة بالذكاء** دون رفع الصور.",
          "**المتقدمون** الذين يؤتمتون المعالجة ويستطيعون عزل الوكيل عن الأصول."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**التعلّم والتوافق.** تقول الأسئلة الشائعة إن darktable ليس بديلاً مباشراً لـ Lightroom وإن تعديلات البرامج الأخرى لا تُنقل.",
          "**جودة الذكاء وسرعته.** يذكر الدليل أن النتائج تتفاوت وأن إزالة التشويش والتكبير أبطأ كثيراً على المعالج.",
          "**حالة الإصلاح.** كان بلاغ التصدير مفتوحاً في 1 يناير 2027، و[طلب الدمج](https://github.com/darktable-org/darktable/pull/23647) الذي يقول إنه يصلحه لم يُدمج.",
          "**التوثيق.** تذكر ملاحظات الإصدار أن الدليل لم يكتمل بعد للإصدار 5.8."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الترقية بلا نسخة احتياطية.** مكتبة 5.8 لا تعمل بعد مع 5.6 أو أقدم.",
          "**غياب تبويب الذكاء.** قد تُبنى حزم طرف ثالث دون ذكاء، فاستخدم إصداراً رسمياً.",
          "**بطء الذكاء في Linux.** المكتبة المرفقة تستخدم المعالج فقط حتى تثبّت نسخة للمعالج الرسومي.",
          "**انتظار تعديلات Lightroom.** بحسب الأسئلة الشائعة لا تُستورد تعديلات البرامج الأخرى بشكل سليم.",
          "**إعادة تسمية الملفات خارج البرنامج.** تنصح الأسئلة الشائعة بإزالتها من المكتبة أولاً ثم إعادة استيرادها.",
          "**تسليم النسخ الوحيدة لوكيل.** بلاغ التصدير ما زال مفتوحاً، فاستخدم نسخاً."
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
            "التطبيق": "[RapidRAW](/ar/power-local-llm/rapidraw-review)",
            "المنصات": "Mac, Windows, Linux, Android",
            "السعر / الترخيص": "الأساس مجاني والسحابة مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "محرر RAW أحدث بأقنعة ذكية مدمجة"
          },
          {
            "التطبيق": "[digiKam](/ar/power-local-llm/digikam-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-2.0-or-later",
            "الفرق الرئيسي": "تركيز أكبر على المجموعات الكبيرة"
          },
          {
            "التطبيق": "[ON1 Photo RAW](/ar/power-local-llm/on1-photo-raw-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "محرر تجاري بدعم من الشركة"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "للتكبير فقط دون سير عمل RAW"
          }
        ],
        "note": "قارن الشروط الحالية في كل صفحة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تنزيل darktable وتثبيته آمن؟",
            "a": "إنه برنامج مفتوح المصدر برخصة GPL-3.0 متاح في صفحة التثبيت الرسمية، ويقول الدليل إن الذكاء فيه لا يرسل شيئاً من صورك خارج الجهاز. وبحسب الأسئلة الشائعة وصفحة التثبيت فإصدارات Windows غير موقّعة بشهادة موثوقة وقد يظهر macOS تحذيراً أمنياً."
          },
          {
            "q": "هل darktable مجاني فعلاً؟",
            "a": "نعم، فهو منشور برخصة GPL الإصدار 3 ولا تعرض الصفحات التي قرأناها أي خطة مدفوعة."
          },
          {
            "q": "هل يلزم بطاقة رسوميات؟",
            "a": "لا تشترطها الصفحات التي قرأناها، لكنها تسرّع المعالجة، ويوصي الدليل بشدة ببيئة GPU لمن يكثر من إزالة التشويش أو التكبير."
          },
          {
            "q": "هل يمكن إيقاف خادم الوكلاء؟",
            "a": "هو برنامج منفصل يجب أن تشغّله أداة ذكاء، ولا شيء يشير إلى أن تطبيق سطح المكتب يشغّله من تلقاء نفسه."
          },
          {
            "q": "هل يعمل darktable دون إنترنت؟",
            "a": "يعمل المحرر على ملفات محلية، ويجب تنزيل نماذج الذكاء مرة واحدة قبل استخدامها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "darktable سير عمل RAW مجاني يتطور بنشاط، وتصميم الذكاء المحلي الاختياري فيه موثّق بوضوح. نقطة ضعفه حالياً هي خادم الوكلاء الجديد: ما دام بلاغ استبدال الملفات مفتوحاً فلن نوصله إلا بنسخ. من لا يحتاج الوكلاء لا يتأثر كثيراً، لكن خذ نسخة احتياطية قبل الانتقال إلى 5.8."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[darktable.org](https://www.darktable.org) — موقع المشروع، قُرئ في 25 ديسمبر 2026",
          "[darktable.org/install](https://www.darktable.org/install/) — التنزيلات وملاحظات macOS",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — ملاحظات الإصدار",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — ميزات الذكاء",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — خيارات الخادم",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — البلاغ المفتوح",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — إجابات Intel Mac والتوقيع",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — تسريع الذكاء بالمعالج الرسومي",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — تفضيلات الذكاء",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — طلب دمج الإصلاح المفتوح"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[RapidRAW Review](/ar/power-local-llm/rapidraw-review) — أقرب بديل مجاني",
          "[digiKam Review](/ar/power-local-llm/digikam-review) — إدارة الصور ووسمها",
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
    "title": "darktable 리뷰: 로컬 AI 무료 RAW 편집",
    "seoTitle": "darktable 리뷰: 로컬 AI 무료 RAW 편집",
    "intro": "[darktable](https://www.darktable.org)은 Mac, Windows, Linux용 무료 사진 워크플로 및 RAW 현상 프로그램(GPL-3.0)입니다. 5.8.0 버전(2026년 12월 21일)에는 내 컴퓨터에서 동작하는 선택형 AI 도구와, AI 에이전트가 편집기를 조작할 수 있는 새 서버가 들어 있습니다. 이 리뷰는 프로젝트의 웹사이트, 매뉴얼, 소스 코드, 이슈 목록을 2026년 12월 25일에 읽고 작성했습니다.",
    "metaDescription": "darktable 5.8.0은 내 컴퓨터에서 동작하는 선택형 AI를 갖춘 무료 오픈소스 RAW 편집기입니다. 안전성, 설치, GPU 지원, MCP 서버를 정리합니다.",
    "twitterDescription": "darktable 5.8.0: AI 마스크, 노이즈 제거, 확대를 내 컴퓨터에서 처리하는 무료 RAW 편집기. 안전성과 설치.",
    "audience": "darktable을 검토하는 사진가, 특히 로컬 AI 도구를 쓰거나 사진 라이브러리에 AI 에이전트를 연결하려는 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "darktable 리뷰",
    "targetKeywords": [
      "darktable 리뷰",
      "darktable AI 기능",
      "darktable MCP 서버",
      "darktable 5.8",
      "무료 Lightroom 대안",
      "darktable AI 노이즈 제거"
    ],
    "current_models_mentioned": [
      "SAM 2.1",
      "SegNext",
      "NAFNet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**darktable은 AI 마스크, 노이즈 제거, 확대를 갖춘 무료 RAW 편집기로, 매뉴얼에 따르면 클라우드와 원격 측정 없이 내 컴퓨터에서 동작합니다.** AI 기능은 켜기 전까지 꺼져 있습니다. AI 에이전트에게 darktable을 맡긴다면 사본으로 작업하고 아래의 미해결 내보내기 보고를 확인하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "darktable은 내려받아 써도 안전합니까?",
        "answer": "darktable은 GPL-3.0 오픈소스 소프트웨어이며 프로젝트의 [설치 페이지](https://www.darktable.org/install/)에서 내려받습니다. 매뉴얼에 따르면 AI는 로컬에서 동작하고 클라우드 추론이나 사용 분석이 없습니다. 프로젝트에 따르면 Windows 빌드는 신뢰할 수 있는 인증서로 서명되지 않아 경고가 뜰 수 있습니다. 업그레이드 전에 라이브러리를 백업하십시오.",
        "bullets": [
          "공식 페이지나 사용 중인 배포판에서 내려받습니다.",
          "5.8로 옮기기 전에 라이브러리와 보조 파일을 백업합니다.",
          "AI 에이전트에는 사진 사본을 사용합니다. 내보내기 [보고](https://github.com/darktable-org/darktable/issues/23433)가 아직 열려 있습니다."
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
        "label": "내려받기",
        "anchor": "get-it"
      },
      {
        "label": "darktable 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "darktable란 무엇입니까?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "설치 방법",
        "anchor": "setup"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "AI 모델",
        "anchor": "local-models"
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
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "darktable은 원본 파일을 바꾸지 않고 RAW 사진을 정리·현상하는 무료 오픈 소스 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "카메라 RAW 파일을 내 컴퓨터에서 정리하고 편집하며, 필요하면 마스크·노이즈 제거·확대 AI를 켤 수 있습니다."
          }
        ],
        "items": [
          "5.8.0은 2026년 12월 21일에 출시되었고, 확인한 기본 브랜치의 최근 커밋은 2026년 12월 31일입니다.",
          "AI 도구는 선택 사항이며 [매뉴얼](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)에 따르면 클라우드 구성 요소와 원격 측정이 없습니다.",
          "5.8.0에는 AI 에이전트가 Model Context Protocol로 현상할 수 있는 darktable-mcp가 추가되었습니다.",
          "공식 빌드는 Windows 설치 프로그램, Apple Silicon 디스크 이미지, Linux AppImage입니다.",
          "라이선스는 GPL-3.0이며 무료입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 darktable 웹사이트, 매뉴얼, 소스 코드, 이슈를 근거로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**darktable은 프로젝트의 설치 페이지에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[x64 또는 ARM64 설치 프로그램](https://www.darktable.org/install/)"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Apple Silicon용 디스크 이미지](https://www.darktable.org/install/), macOS 13.5 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "[x86_64 또는 aarch64 AppImage](https://www.darktable.org/install/) 또는 배포판 패키지"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[darktable.org](https://www.darktable.org)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[darktable-org/darktable](https://github.com/darktable-org/darktable)"
          }
        ],
        "note": "FAQ에 따르면 현재 Intel Mac용 공식 빌드는 없으며 마지막은 5.6.1입니다. 배포판 패키지는 AI 기능이 빠질 수 있지만 공식 빌드에는 포함됩니다. 웹사이트에서 별도의 개인정보처리방침 페이지는 찾지 못했습니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "darktable 설치 전에 확인할 것",
        "content": "**설치 전에 에이전트 접근 범위, 플랫폼 제한, 버전 업그레이드 영향을 확인하십시오.**",
        "items": [
          "AI 에이전트 연결: 2026년 12월 9일의 [내보내기 도구 보고](https://github.com/darktable-org/darktable/issues/23433)는 기존 파일을 덮어쓸 수 있다고 합니다. 2027년 1월 1일에도 열려 있었고, [수정은 아직 병합되지 않은 풀 리퀘스트](https://github.com/darktable-org/darktable/pull/23647)에 있습니다.",
          "알려진 누락: 5.8 유지보수 브랜치의 릴리스 노트에 따르면 macOS 패키지에 darktable-mcp 프로그램이 빠져 있었습니다.",
          "주의: [FAQ](https://www.darktable.org/about/faq/)에 따르면 Windows 빌드는 신뢰된 인증서로 서명되어 있지 않고, [설치 페이지](https://www.darktable.org/install/)에는 macOS 보안 경고 안내가 있습니다.",
          "업그레이드: 릴리스 노트에 따르면 5.8로 옮긴 라이브러리와 설정은 5.6 이하에서 쓸 수 없으므로 먼저 백업하십시오."
        ],
        "note": "2026년 12월 25일 확인. 이슈와 노트는 바뀔 수 있으니 설치 전에 다시 확인하십시오."
      },
      "overview": {
        "id": "what-is-darktable",
        "title": "darktable란 무엇입니까?",
        "content": [
          "**darktable은 사진을 분류하는 라이트테이블과 RAW를 현상하는 암실을 합친 프로그램입니다.** 편집은 비파괴 방식이며 프로젝트는 원본을 수정하지 않는다고 설명합니다. 테더링 촬영도 지원합니다.",
          "AI 부분은 객체 마스크, RGB·RAW 노이즈 제거, 2배·4배 확대에 작은 전용 모델을 씁니다. 새 화면 내용을 생성하지 않는다고 밝히고 있습니다. 모델은 환경설정에서 요청할 때 내려받으며 [매뉴얼](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/)에 따르면 사진은 기기 밖으로 나가지 않습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "darktable 설치 방법",
        "content": [
          "**설치 페이지에서 내려받아 폴더를 가져오고, 필요하면 AI를 켭니다.**"
        ],
        "numberedItems": [
          "[설치 페이지](https://www.darktable.org/install/)에서 설치 프로그램, 디스크 이미지 또는 AppImage를 내려받습니다.",
          "5.6 이하에서 업그레이드한다면 라이브러리와 설정을 먼저 백업합니다.",
          "darktable을 실행해 라이트테이블의 가져오기 모듈로 폴더를 불러옵니다.",
          "암실에서 사진을 열어 현상합니다.",
          "AI를 쓰려면 환경설정에서 켭니다. 새로 설치하면 꺼져 있습니다.",
          "download default 버튼으로 권장 모델을 내려받습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**다음 항목은 릴리스 노트와 매뉴얼에 근거합니다.**"
        ],
        "items": [
          "**AI 객체 마스크.** 피사체를 클릭하면 SAM 2.1이나 SegNext 같은 모델이 마스크를 만듭니다.",
          "**신경망 복원.** RGB 또는 RAW 파일의 노이즈를 제거하고 확대하며 일괄 처리도 됩니다.",
          "**MCP 서버.** [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)에 따르면 내 라이브러리를 지정하지 않으면 메모리의 임시 라이브러리를 쓰고, 라이브러리 변경을 막는 읽기 전용 옵션이 있습니다.",
          "**5.8.0의 새 기능.** 필름 시뮬레이션, 채도 곡선, 대비·질감 모듈, Windows 인쇄, macOS와 Wayland의 HDR 표시.",
          "**가속.** 편집은 OpenCL을 쓰고, AI는 [GPU 안내](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)에 따르면 Windows는 DirectML, macOS는 CoreML, Linux는 GPU 런타임을 설치하지 않으면 CPU로 동작합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 AI 모델과 하드웨어",
        "content": [
          "**매뉴얼에 따르면 AI는 작업별 소형 모델로 CPU나 GPU에서 동작합니다.**"
        ],
        "columns": [
          "작업",
          "기능",
          "문서상 참고"
        ],
        "rows": [
          {
            "작업": "객체 마스크",
            "기능": "피사체를 클릭해 마스크 생성",
            "문서상 참고": "SAM 2.1, SegNext 등"
          },
          {
            "작업": "노이즈 제거",
            "기능": "RGB 이미지 노이즈 제거",
            "문서상 참고": "기존 방식의 대안"
          },
          {
            "작업": "RAW 노이즈 제거",
            "기능": "제거와 디모자이크를 한 번에",
            "문서상 참고": "LinearRaw DNG로 저장"
          },
          {
            "작업": "업스케일",
            "기능": "2배 또는 4배 초해상도",
            "문서상 참고": "작거나 잘라낸 이미지용"
          }
        ],
        "note": "[GPU 페이지](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)에 따르면 Windows는 DirectML, macOS는 CoreML을 쓰고 Linux는 GPU 런타임을 설치하지 않으면 CPU를 씁니다. RAM 최소치는 적혀 있지 않습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**피사체 마스크.** AI 객체 마스크로 클릭해 그 부분만 편집합니다.",
          "**고감도 RAW 정리.** RAW 노이즈 제거를 실행하면 결과가 DNG로 저장되어 가져와집니다.",
          "**크롭 확대.** neural restore에서 2배 또는 4배로 확대합니다.",
          "**에이전트로 미리보기.** README에 따르면 darktable-mcp는 기본적으로 메모리의 임시 라이브러리를 사용합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**매뉴얼에 따르면 AI는 사용자가 실행할 때만 내 CPU나 GPU에서 동작하며 클라우드 추론과 분석이 없습니다.** 다만 설치된 모델의 새 버전을 확인하려고 모델 저장소에 접속하며, 이 자동 확인은 끌 수 있습니다.",
          "MCP 서버는 다릅니다. 연결한 에이전트가 클라우드 서비스라면 미리보기나 메타데이터처럼 서버가 돌려주는 내용이 그 서비스로 전달될 수 있습니다. 이는 darktable이 아니라 에이전트에 달려 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**무료 로컬 RAW 워크플로를 원하고** 모듈 방식 편집기를 배울 의향이 있는 사진가.",
          "**사진을 올리지 않고 AI 노이즈 제거나 마스크**를 쓰려는 분.",
          "**현상을 자동화하고** 에이전트를 원본과 분리할 수 있는 고급 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**학습과 호환성.** FAQ에 따르면 darktable은 Lightroom의 직접 대체품이 아니며 다른 프로그램의 편집 내용은 옮겨지지 않습니다.",
          "**AI 품질과 속도.** 매뉴얼은 결과가 사진마다 다르고 노이즈 제거와 확대는 CPU에서 훨씬 느리다고 설명합니다.",
          "**수정 상태.** 내보내기 보고는 2027년 1월 1일에 열려 있었고, 이를 고친다는 [풀 리퀘스트](https://github.com/darktable-org/darktable/pull/23647)는 병합되지 않았습니다.",
          "**문서.** 릴리스 노트에 따르면 5.8용 매뉴얼은 아직 완성되지 않았습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**백업 없이 업그레이드.** 5.8 라이브러리는 5.6 이하에서 더 이상 쓸 수 없습니다.",
          "**AI 탭이 없음.** 타사 패키지는 AI 없이 빌드될 수 있으니 공식 빌드를 쓰십시오.",
          "**Linux에서 느린 AI.** 동봉 런타임은 GPU 버전을 설치하기 전까지 CPU만 씁니다.",
          "**Lightroom 편집값 기대.** FAQ에 따르면 다른 프로그램의 편집은 제대로 가져올 수 없습니다.",
          "**darktable 밖에서 파일 이름 변경.** FAQ는 먼저 라이브러리에서 제거한 뒤 다시 가져오라고 안내합니다.",
          "**유일한 원본을 에이전트에게 맡기기.** 내보내기 보고가 열려 있으니 사본을 쓰십시오."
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
            "앱": "[RapidRAW](/ko/power-local-llm/rapidraw-review)",
            "지원 환경": "Mac, Windows, Linux, Android",
            "가격 / 라이선스": "핵심 무료, 클라우드 유료 / AGPL-3.0",
            "핵심 차이": "AI 마스크를 내장한 최신 RAW 편집기"
          },
          {
            "앱": "[digiKam](/ko/power-local-llm/digikam-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-2.0-or-later",
            "핵심 차이": "대량 사진 정리에 더 초점"
          },
          {
            "앱": "[ON1 Photo RAW](/ko/power-local-llm/on1-photo-raw-review)",
            "지원 환경": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "핵심 차이": "제조사 지원이 있는 상용 편집기"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "확대 전용이며 RAW 워크플로는 없음"
          }
        ],
        "note": "최신 조건은 각 페이지에서 비교하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "darktable은 내려받아 설치해도 안전합니까?",
            "a": "GPL-3.0 오픈소스 소프트웨어이며 프로젝트 설치 페이지에서 배포합니다. 매뉴얼에 따르면 AI는 이미지 관련 정보를 기기 밖으로 보내지 않습니다. FAQ와 설치 페이지에 따르면 Windows 빌드는 신뢰할 수 있는 인증서로 서명되지 않았고 macOS에서는 보안 경고가 뜰 수 있습니다."
          },
          {
            "q": "darktable은 정말 무료입니까?",
            "a": "네. GPL 버전 3으로 배포되며 읽은 페이지에는 유료 요금제가 없습니다."
          },
          {
            "q": "그래픽 카드가 꼭 필요합니까?",
            "a": "읽은 페이지에서는 필수로 요구하지 않습니다. GPU가 있으면 빨라지며, AI 노이즈 제거나 확대를 자주 쓴다면 GPU 런타임을 강력히 권장합니다."
          },
          {
            "q": "한국어로 쓸 수 있습니까?",
            "a": "저장소에 한국어 번역 파일(ko_KR.po)이 있습니다. 번역이 얼마나 완성되었는지는 확인하지 않았습니다."
          },
          {
            "q": "오프라인에서 동작합니까?",
            "a": "편집기는 로컬 파일을 다룹니다. AI 모델은 사용 전에 한 번 내려받아야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "darktable은 활발히 개발되는 무료 RAW 워크플로이며 선택형 로컬 AI 구조가 분명하게 문서화되어 있습니다. 현재 약점은 막 나온 에이전트 서버입니다. 덮어쓰기 보고가 열려 있는 동안에는 사본에만 연결하겠습니다. 에이전트를 쓰지 않으면 영향은 작지만 5.8로 옮기기 전에는 백업하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[darktable.org](https://www.darktable.org) — 프로젝트 웹사이트, 2026년 12월 25일 확인",
          "[darktable.org/install](https://www.darktable.org/install/) — 다운로드와 macOS 안내",
          "[darktable 5.8.0](https://github.com/darktable-org/darktable/releases/tag/release-5.8.0) — 릴리스 노트",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/overview/) — AI 기능",
          "[darktable-mcp README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) — 서버 옵션",
          "[Issue #23433](https://github.com/darktable-org/darktable/issues/23433) — 미해결 보고",
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Mac과 서명에 관한 답변",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) — AI GPU 가속",
          "[docs.darktable.org](https://docs.darktable.org/usermanual/development/en/preferences-settings/ai/) — AI 환경설정",
          "[Pull request #23647](https://github.com/darktable-org/darktable/pull/23647) — 열려 있는 수정 풀 리퀘스트"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[RapidRAW Review](/ko/power-local-llm/rapidraw-review) — 가장 가까운 무료 대안",
          "[digiKam Review](/ko/power-local-llm/digikam-review) — 사진 관리와 태그",
          "[Upscayl Review](/ko/power-local-llm/upscayl-review) — 이미지 확대",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
