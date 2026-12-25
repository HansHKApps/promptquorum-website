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
  en: {
    "originalSource": "https://www.darktable.org",
    "nugget": {
      "angle": "connecting an AI agent",
      "fact": "An open issue (9 December 2026) reports that the export tool of the new MCP server writes to any output path the caller supplies and replaces existing files, even in read-only mode; the 5.8.0 source uses the path as given.",
      "sourceUrl": "https://github.com/darktable-org/darktable/issues/23433",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable Review: Read This Before Connecting an AI Agent",
    "seoTitle": "darktable Review: Read Before Connecting an AI Agent",
    "intro": "[darktable](https://www.darktable.org) is a free, GPL-3.0 photo workflow application and RAW developer for Mac, Windows and Linux. Version 5.8.0 (21 December 2026) has opt-in AI tools that run on your computer and a new server that lets an AI agent drive the editor. This review is based on the project's own site, manual, source and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested darktable.",
    "metaDescription": "darktable 5.8.0: free RAW editor with opt-in local AI and a new MCP server for agents. Read about an open file-overwrite report before you connect one.",
    "twitterDescription": "darktable 5.8.0 adds an MCP server for AI agents. An open report says its export tool can replace existing files. What to check first.",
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
    "leadAnswerBlock": "**darktable is a free RAW editor and photo organiser whose AI features are switched off until you enable them.** **If you want an AI agent to control it, read the open export report below first.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is it safe to connect an AI agent to darktable?",
        "answer": "Be careful: an [open report](https://github.com/darktable-org/darktable/issues/23433) says the new server's export tool can write over existing files, including when started with the read-only flag.",
        "bullets": [
          "Keep backups of originals and sidecar files.",
          "Let the agent work on a separate copy of your library.",
          "Check which folders the account running it can write to."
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
        "label": "Before You Install darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "darktable is a free, open-source application that organises RAW photos and develops them without changing the original file."
          },
          {
            "type": "plain-terms",
            "text": "You sort and edit camera RAW files on your own computer, and you can switch on AI helpers for masks, noise removal and upscaling."
          }
        ],
        "items": [
          "Version 5.8.0 was released on 21 December 2026; the latest commit on the main branch is from 24 December 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install darktable",
        "content": "**Check the agent access, the platform limits and the upgrade step before you install.**",
        "items": [
          "Not said up front: the [report on the export tool](https://github.com/darktable-org/darktable/issues/23433), opened on 9 December 2026, was still open when we checked, and the 5.8.0 source passes a supplied output path through unchanged.",
          "Known gap: the project's release notes for the 5.8 maintenance branch say the macOS bundle lacked the darktable-mcp program.",
          "Be careful: per the [FAQ](https://www.darktable.org/about/faq/), Windows builds are not signed with a trusted certificate, and the [install page](https://www.darktable.org/install/) describes macOS security warnings.",
          "Upgrading: the release notes say a library and configuration from 5.8 can no longer be used with 5.6 or earlier, so back up first.",
          "What this page adds: the agent risk, platform limits and alternatives in one place."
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
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These items come from the release notes and the manual; none was tested here.**"
        ],
        "items": [
          "**AI object masks.** Click a subject and a model such as SAM 2.1 or SegNext builds the mask.",
          "**Neural restore.** Denoise RGB or RAW files and upscale images, with batch processing.",
          "**MCP server.** Per the [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), it defaults to a throwaway in-memory library unless you point it at your own, and has a read-only flag for library changes.",
          "**New in 5.8.0.** Film simulation, saturation curve and contrast and texture modules, printing on Windows and HDR display support on macOS and Wayland.",
          "**Hardware acceleration.** OpenCL for editing; for AI, the [GPU page](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) says Windows uses DirectML, macOS CoreML and Linux runs on the CPU unless you install a GPU runtime."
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
            "text": "These statements are the project's own. PromptQuorum has not inspected network traffic."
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
          "**AI quality and speed.** The manual says results vary and that denoise and upscale are much slower on the CPU; we measured neither.",
          "**Fix status.** We found no change to the export path handling in the main branch or the 5.8 maintenance branch.",
          "**Documentation.** The release notes say the manual is not yet complete for 5.8."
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
        "note": "Compare current terms on each page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Mac and signing answers"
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
      "@type": "TechArticle","author":authorRef(),
      "headline": "darktable Review: Read This Before Connecting an AI Agent",
      "description": "darktable 5.8.0: free RAW editor with opt-in local AI and a new MCP server for agents. Read about an open file-overwrite report before you connect one.",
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable im Check: Vor der Anbindung eines KI-Agenten lesen",
    "seoTitle": "darktable Test-Check: Erst lesen, dann KI anbinden",
    "intro": "[darktable](https://www.darktable.org) ist eine kostenlose Foto-Workflow-Anwendung und RAW-Entwickler unter GPL-3.0 für Mac, Windows und Linux. Version 5.8.0 (21. Dezember 2026) bringt zuschaltbare KI-Werkzeuge, die auf Ihrem Rechner laufen, und einen neuen Server, über den ein KI-Agent den Editor steuern kann. Grundlage sind Website, Handbuch, Quellcode und Fehlerverfolgung des Projekts, gelesen am 25. Dezember 2026; PromptQuorum hat darktable nicht installiert oder getestet.",
    "metaDescription": "darktable 5.8.0: kostenloser RAW-Editor mit zuschaltbarer lokaler KI und neuem MCP-Server. Lesen Sie vor dem Anbinden den offenen Überschreib-Bericht.",
    "twitterDescription": "darktable 5.8.0 bringt einen MCP-Server für KI-Agenten. Laut offenem Bericht kann dessen Export Dateien ersetzen. Das sollten Sie prüfen.",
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
    "leadAnswerBlock": "**darktable ist ein kostenloser RAW-Editor und Fotoverwalter, dessen KI-Funktionen ausgeschaltet sind, bis Sie sie aktivieren.** **Wenn ein KI-Agent es steuern soll, lesen Sie zuerst den offenen Exportbericht.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist es sicher, einen KI-Agenten an darktable anzubinden?",
        "answer": "Vorsicht: Laut einem [offenen Bericht](https://github.com/darktable-org/darktable/issues/23433) kann das Export-Werkzeug des neuen Servers vorhandene Dateien überschreiben, auch beim Start mit dem Nur-Lese-Schalter.",
        "bullets": [
          "Sichern Sie Originale und Begleitdateien.",
          "Lassen Sie den Agenten auf einer Kopie der Bibliothek arbeiten.",
          "Prüfen Sie, in welche Ordner das ausführende Konto schreiben darf."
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
        "label": "Bevor Sie darktable installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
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
            "text": "darktable ist eine kostenlose Open-Source-Anwendung, die RAW-Fotos verwaltet und entwickelt, ohne die Originaldatei zu verändern."
          },
          {
            "type": "plain-terms",
            "text": "Sie sortieren und bearbeiten Kamera-RAW-Dateien auf dem eigenen Rechner und können KI-Helfer für Masken, Entrauschen und Hochskalieren zuschalten."
          }
        ],
        "items": [
          "Version 5.8.0 erschien am 21. Dezember 2026; der letzte Commit im Hauptzweig stammt vom 24. Dezember 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie darktable installieren",
        "content": "**Prüfen Sie vor der Installation den Agentenzugriff, die Plattformgrenzen und den Umstiegsschritt.**",
        "items": [
          "Was nicht vorn steht: Der [Bericht zum Export-Werkzeug](https://github.com/darktable-org/darktable/issues/23433) vom 9. Dezember 2026 war bei unserer Prüfung noch offen, und der Quellcode von 5.8.0 übernimmt einen vorgegebenen Ausgabepfad unverändert.",
          "Bekannte Lücke: Laut den Versionshinweisen des 5.8-Wartungszweigs fehlte im macOS-Paket das Programm darktable-mcp.",
          "Vorsicht: Laut [FAQ](https://www.darktable.org/about/faq/) sind die Windows-Builds nicht mit einem vertrauenswürdigen Zertifikat signiert, und die [Installationsseite](https://www.darktable.org/install/) beschreibt Sicherheitswarnungen unter macOS.",
          "Umstieg: Laut Versionshinweisen lassen sich Bibliothek und Einstellungen nach 5.8 nicht mehr mit 5.6 oder älter nutzen, also vorher sichern.",
          "Was diese Seite ergänzt: Agentenrisiko, Plattformgrenzen und Alternativen an einer Stelle."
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
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Die Punkte stammen aus Versionshinweisen und Handbuch; keiner wurde hier getestet.**"
        ],
        "items": [
          "**KI-Objektmasken.** Ein Klick auf ein Motiv, und ein Modell wie SAM 2.1 oder SegNext erstellt die Maske.",
          "**Neural Restore.** RGB- oder RAW-Dateien entrauschen und Bilder hochskalieren, auch im Stapel.",
          "**MCP-Server.** Laut [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) nutzt er standardmäßig eine flüchtige Bibliothek im Arbeitsspeicher, solange Sie ihm keine eigene nennen, und hat einen Nur-Lese-Schalter für Änderungen an der Bibliothek.",
          "**Neu in 5.8.0.** Filmsimulation, Sättigungskurve, Modul für Kontrast und Textur, Drucken unter Windows und HDR-Anzeige unter macOS und Wayland.",
          "**Beschleunigung.** OpenCL für die Bearbeitung; für die KI nutzt Windows laut [GPU-Seite](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) DirectML, macOS CoreML, Linux ohne zusätzliche GPU-Laufzeit nur die CPU."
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
            "text": "Das sind Angaben des Projekts. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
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
          "**Qualität und Tempo der KI.** Laut Handbuch schwanken die Ergebnisse, und Entrauschen und Hochskalieren sind auf der CPU deutlich langsamer; wir haben nichts gemessen.",
          "**Stand der Korrektur.** Weder im Hauptzweig noch im 5.8-Wartungszweig haben wir eine Änderung am Umgang mit dem Exportpfad gefunden.",
          "**Dokumentation.** Laut Versionshinweisen ist das Handbuch für 5.8 noch nicht vollständig."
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
        "note": "Vergleichen Sie die aktuellen Bedingungen auf den jeweiligen Seiten; keine davon wurde direkt verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Antworten zu Intel-Macs und Signatur"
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable : à lire avant de connecter un agent IA",
    "seoTitle": "Avis darktable : à lire avant d’y brancher un agent IA",
    "intro": "[darktable](https://www.darktable.org) est une application gratuite de flux photo et de développement RAW sous GPL-3.0, pour Mac, Windows et Linux. La version 5.8.0 (21 décembre 2026) propose des outils d’IA activables, exécutés sur votre ordinateur, et un nouveau serveur qui permet à un agent IA de piloter l’éditeur. Cet avis repose sur le site, le manuel, le code et le suivi des problèmes du projet, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé darktable.",
    "metaDescription": "darktable 5.8.0 : éditeur RAW gratuit, IA locale activable et nouveau serveur MCP pour agents. Lisez le signalement d’écrasement de fichiers avant.",
    "twitterDescription": "darktable 5.8.0 ajoute un serveur MCP pour agents IA. Un signalement ouvert indique que son export peut remplacer des fichiers.",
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
    "leadAnswerBlock": "**darktable est un éditeur RAW et un gestionnaire de photos gratuit dont les fonctions d’IA restent désactivées tant que vous ne les activez pas.** **Si un agent IA doit le piloter, lisez d’abord le signalement sur l’export.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on connecter un agent IA à darktable sans risque ?",
        "answer": "Prudence : un [signalement ouvert](https://github.com/darktable-org/darktable/issues/23433) indique que l’outil d’export du nouveau serveur peut écraser des fichiers existants, même lancé avec l’option de lecture seule.",
        "bullets": [
          "Sauvegardez les originaux et les fichiers annexes.",
          "Faites travailler l’agent sur une copie de la photothèque.",
          "Vérifiez dans quels dossiers le compte utilisé peut écrire."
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
        "label": "Avant d’installer darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que darktable ?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Où le télécharger",
        "anchor": "get-it"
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
            "text": "darktable est une application libre et gratuite qui classe les photos RAW et les développe sans modifier le fichier d’origine."
          },
          {
            "type": "plain-terms",
            "text": "Vous triez et retouchez des fichiers RAW sur votre propre ordinateur et pouvez activer des aides IA pour les masques, le débruitage et l’agrandissement."
          }
        ],
        "items": [
          "La version 5.8.0 date du 21 décembre 2026 ; le dernier commit de la branche principale date du 24 décembre 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer darktable",
        "content": "**Avant d’installer, vérifiez l’accès des agents, les limites par plateforme et le changement de version.**",
        "items": [
          "Ce qui n’est pas mis en avant : le [signalement sur l’export](https://github.com/darktable-org/darktable/issues/23433) du 9 décembre 2026 était encore ouvert lors de notre vérification, et le code de la 5.8.0 reprend tel quel le chemin de sortie fourni.",
          "Manque connu : selon les notes de la branche de maintenance 5.8, le paquet macOS ne contenait pas le programme darktable-mcp.",
          "Prudence : selon la [FAQ](https://www.darktable.org/about/faq/), les versions Windows ne sont pas signées avec un certificat de confiance, et la [page d’installation](https://www.darktable.org/install/) décrit des alertes de sécurité sous macOS.",
          "Mise à niveau : d’après les notes de version, la photothèque et la configuration passées en 5.8 ne sont plus utilisables avec la 5.6 ou antérieure ; sauvegardez avant.",
          "Ce que cette page apporte : le risque lié aux agents, les limites par plateforme et les alternatives au même endroit."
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
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent des notes de version et du manuel ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Masques d’objets par IA.** Un clic sur un sujet et un modèle comme SAM 2.1 ou SegNext crée le masque.",
          "**Restauration neuronale.** Débruitage RVB ou RAW et agrandissement, avec traitement par lots.",
          "**Serveur MCP.** Selon le [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), il utilise par défaut une photothèque temporaire en mémoire tant que vous ne lui indiquez pas la vôtre, et dispose d’une option de lecture seule pour les modifications de la photothèque.",
          "**Nouveautés 5.8.0.** Simulation argentique, courbe de saturation, module contraste et texture, impression sous Windows et affichage HDR sous macOS et Wayland.",
          "**Accélération.** OpenCL pour la retouche ; pour l’IA, selon la [page GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), Windows utilise DirectML, macOS CoreML, et Linux le seul processeur sans environnement GPU ajouté."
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
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a pas analysé le trafic réseau."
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
          "**Qualité et vitesse de l’IA.** Le manuel indique que les résultats varient et que débruitage et agrandissement sont bien plus lents sur processeur ; nous n’avons rien mesuré.",
          "**État du correctif.** Nous n’avons trouvé aucun changement dans la gestion du chemin d’export, ni sur la branche principale ni sur la branche 5.8.",
          "**Documentation.** Les notes de version signalent un manuel encore incomplet pour la 5.8."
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
        "note": "Comparez les conditions actuelles sur chaque page ; aucun de ces outils n’a été comparé côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — réponses sur les Mac Intel et la signature"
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable: léelo antes de conectar un agente de IA",
    "seoTitle": "Análisis de darktable: antes de conectar un agente IA",
    "intro": "[darktable](https://www.darktable.org) es una aplicación gratuita de flujo fotográfico y revelado RAW con licencia GPL-3.0 para Mac, Windows y Linux. La versión 5.8.0 (21 de diciembre de 2026) incluye herramientas de IA opcionales que se ejecutan en tu equipo y un servidor nuevo con el que un agente de IA puede manejar el editor. Este análisis se basa en la web, el manual, el código y el registro de incidencias del proyecto, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado darktable.",
    "metaDescription": "darktable 5.8.0: editor RAW gratis con IA local opcional y nuevo servidor MCP para agentes. Lee antes el aviso abierto de sobrescritura de archivos.",
    "twitterDescription": "darktable 5.8.0 añade un servidor MCP para agentes de IA. Un aviso abierto dice que su exportación puede reemplazar archivos.",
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
    "leadAnswerBlock": "**darktable es un editor RAW y organizador de fotos gratuito cuyas funciones de IA vienen apagadas hasta que las activas.** **Si quieres que lo maneje un agente de IA, lee primero el aviso sobre la exportación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es seguro conectar un agente de IA a darktable?",
        "answer": "Con cuidado: un [aviso abierto](https://github.com/darktable-org/darktable/issues/23433) indica que la herramienta de exportación del nuevo servidor puede escribir encima de archivos existentes, incluso arrancado en modo de solo lectura.",
        "bullets": [
          "Haz copia de los originales y los archivos sidecar.",
          "Deja que el agente trabaje sobre una copia de la biblioteca.",
          "Comprueba en qué carpetas puede escribir la cuenta que lo ejecuta."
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
        "label": "Antes de instalar darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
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
            "text": "darktable es una aplicación libre y gratuita que organiza fotos RAW y las revela sin modificar el archivo original."
          },
          {
            "type": "plain-terms",
            "text": "Ordenas y editas archivos RAW en tu propio equipo y puedes activar ayudas de IA para máscaras, ruido y ampliación."
          }
        ],
        "items": [
          "La versión 5.8.0 salió el 21 de diciembre de 2026; el último commit de la rama principal es del 24 de diciembre de 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar darktable",
        "content": "**Antes de instalar, revisa el acceso de agentes, los límites por plataforma y el cambio de versión.**",
        "items": [
          "Lo que no se destaca: el [aviso sobre la exportación](https://github.com/darktable-org/darktable/issues/23433), abierto el 9 de diciembre de 2026, seguía abierto al revisarlo, y el código de la 5.8.0 usa sin cambios la ruta de salida que recibe.",
          "Carencia conocida: según las notas de la rama de mantenimiento 5.8, el paquete de macOS no incluía el programa darktable-mcp.",
          "Atención: según las [preguntas frecuentes](https://www.darktable.org/about/faq/), las versiones de Windows no van firmadas con un certificado de confianza, y la [página de instalación](https://www.darktable.org/install/) describe avisos de seguridad en macOS.",
          "Actualización: según las notas, la biblioteca y la configuración pasadas a 5.8 ya no sirven en la 5.6 o anteriores; haz copia antes.",
          "Qué añade esta página: el riesgo de los agentes, los límites por plataforma y las alternativas en un solo sitio."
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
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos salen de las notas de versión y del manual; ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Máscaras de objetos con IA.** Haces clic en un sujeto y un modelo como SAM 2.1 o SegNext crea la máscara.",
          "**Restauración neuronal.** Reduce ruido en archivos RGB o RAW y amplía imágenes, también por lotes.",
          "**Servidor MCP.** Según el [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), usa por defecto una biblioteca temporal en memoria mientras no le indiques la tuya, y tiene un modo de solo lectura para cambios en la biblioteca.",
          "**Novedades de la 5.8.0.** Simulación de película, curva de saturación, módulo de contraste y textura, impresión en Windows y HDR en macOS y Wayland.",
          "**Aceleración.** OpenCL para editar; para la IA, según la [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), Windows usa DirectML, macOS CoreML y Linux solo la CPU salvo que instales un entorno para GPU."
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
            "text": "Son declaraciones del proyecto. PromptQuorum no ha analizado el tráfico de red."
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
          "**Calidad y velocidad de la IA.** El manual dice que los resultados varían y que ruido y ampliación van mucho más lentos en CPU; no hemos medido nada.",
          "**Estado de la corrección.** No encontramos cambios en el tratamiento de la ruta de exportación ni en la rama principal ni en la 5.8.",
          "**Documentación.** Las notas indican que el manual aún no está completo para la 5.8."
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
        "note": "Compara las condiciones actuales en cada página; no se han probado una junto a otra."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — respuestas sobre Mac Intel y firma"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable: leia antes de conectar um agente de IA",
    "seoTitle": "Análise do darktable: antes de conectar um agente IA",
    "intro": "O [darktable](https://www.darktable.org) é um aplicativo gratuito de fluxo fotográfico e revelação RAW sob GPL-3.0 para Mac, Windows e Linux. A versão 5.8.0 (21 de dezembro de 2026) traz ferramentas de IA opcionais que rodam no seu computador e um servidor novo que permite a um agente de IA controlar o editor. Esta análise se baseia no site, no manual, no código e no rastreador de problemas do projeto, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o darktable.",
    "metaDescription": "darktable 5.8.0: editor RAW gratuito com IA local opcional e novo servidor MCP para agentes. Leia antes o aviso aberto sobre sobrescrita de arquivos.",
    "twitterDescription": "O darktable 5.8.0 ganha um servidor MCP para agentes de IA. Um aviso aberto diz que a exportação pode substituir arquivos.",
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
    "leadAnswerBlock": "**O darktable é um editor RAW e organizador de fotos gratuito cujos recursos de IA ficam desligados até você ativá-los.** **Se um agente de IA vai controlá-lo, leia primeiro o aviso sobre a exportação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "É seguro conectar um agente de IA ao darktable?",
        "answer": "Com cautela: um [aviso aberto](https://github.com/darktable-org/darktable/issues/23433) diz que a ferramenta de exportação do novo servidor pode gravar por cima de arquivos existentes, mesmo iniciada em modo somente leitura.",
        "bullets": [
          "Faça backup dos originais e dos arquivos sidecar.",
          "Deixe o agente trabalhar numa cópia da biblioteca.",
          "Confira em quais pastas a conta que o executa pode gravar."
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
        "label": "Antes de instalar o darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o darktable?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
            "text": "O darktable é um aplicativo livre e gratuito que organiza fotos RAW e as revela sem alterar o arquivo original."
          },
          {
            "type": "plain-terms",
            "text": "Você separa e edita arquivos RAW no próprio computador e pode ligar ajudas de IA para máscaras, ruído e ampliação."
          }
        ],
        "items": [
          "A versão 5.8.0 saiu em 21 de dezembro de 2026; o commit mais recente do ramo principal é de 24 de dezembro de 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o darktable",
        "content": "**Antes de instalar, confira o acesso de agentes, os limites por plataforma e a troca de versão.**",
        "items": [
          "O que não aparece em destaque: o [aviso sobre a exportação](https://github.com/darktable-org/darktable/issues/23433), aberto em 9 de dezembro de 2026, continuava aberto na nossa verificação, e o código da 5.8.0 usa sem alterações o caminho de saída recebido.",
          "Falha conhecida: segundo as notas do ramo de manutenção 5.8, o pacote do macOS não trazia o programa darktable-mcp.",
          "Atenção: segundo o [FAQ](https://www.darktable.org/about/faq/), as versões para Windows não são assinadas com certificado confiável, e a [página de instalação](https://www.darktable.org/install/) descreve alertas de segurança no macOS.",
          "Atualização: pelas notas de versão, biblioteca e configuração levadas à 5.8 deixam de funcionar na 5.6 ou anterior; faça backup antes.",
          "O que esta página acrescenta: o risco dos agentes, os limites por plataforma e as alternativas num só lugar."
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
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens vêm das notas de versão e do manual; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Máscaras de objetos por IA.** Clique num assunto e um modelo como SAM 2.1 ou SegNext cria a máscara.",
          "**Restauração neural.** Remove ruído de arquivos RGB ou RAW e amplia imagens, também em lote.",
          "**Servidor MCP.** Pelo [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md), ele usa por padrão uma biblioteca temporária na memória até você indicar a sua, e tem um modo somente leitura para mudanças na biblioteca.",
          "**Novidades da 5.8.0.** Simulação de filme, curva de saturação, módulo de contraste e textura, impressão no Windows e HDR no macOS e no Wayland.",
          "**Aceleração.** OpenCL na edição; na IA, segundo a [página de GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/), o Windows usa DirectML, o macOS CoreML e o Linux apenas a CPU, a menos que você instale um runtime de GPU."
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
            "text": "São declarações do projeto. A PromptQuorum não analisou o tráfego de rede."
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
          "**Qualidade e velocidade da IA.** O manual diz que os resultados variam e que ruído e ampliação são bem mais lentos na CPU; não medimos nada.",
          "**Situação da correção.** Não achamos mudança no tratamento do caminho de exportação nem no ramo principal nem no ramo 5.8.",
          "**Documentação.** As notas avisam que o manual ainda não está completo para a 5.8."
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
        "note": "Compare as condições atuais em cada página; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — respostas sobre Mac Intel e assinatura"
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktableレビュー：AIエージェントを接続する前に",
    "seoTitle": "darktable：AIエージェント接続前に読むレビュー",
    "intro": "[darktable](https://www.darktable.org)は、Mac・Windows・Linux向けの無料の写真ワークフロー兼RAW現像ソフト（GPL-3.0）です。バージョン5.8.0（2026年12月21日）には、手元のパソコンで動く任意のAI機能と、AIエージェントがエディターを操作できる新しいサーバーがあります。本レビューは公式サイト、マニュアル、ソースコード、課題管理を2026年12月25日に確認した内容に基づきます。PromptQuorumはdarktableをインストールもテストもしていません。",
    "metaDescription": "darktable 5.8.0は任意のローカルAIとMCPサーバーを備える無料RAW現像ソフト。接続前にファイル上書きの未解決報告を確認してください。",
    "twitterDescription": "darktable 5.8.0にAIエージェント向けMCPサーバー。書き出し機能で既存ファイルが置き換わるという未解決の報告があります。",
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
    "leadAnswerBlock": "**darktableは無料のRAW現像・写真管理ソフトで、AI機能は自分で有効にするまでオフです。** **AIエージェントに操作させる場合は、先に書き出し機能の未解決報告を読んでください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "darktableにAIエージェントを接続しても安全ですか？",
        "answer": "注意が必要です。[未解決の報告](https://github.com/darktable-org/darktable/issues/23433)によると、新サーバーの書き出し機能は、読み取り専用で起動しても既存ファイルを上書きできます。",
        "bullets": [
          "元画像とサイドカーファイルをバックアップする。",
          "エージェントにはライブラリのコピーで作業させる。",
          "実行するアカウントが書き込めるフォルダーを確認する。"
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
        "label": "darktableをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "darktableとは",
        "anchor": "what-is-darktable"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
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
            "text": "darktableは、元ファイルを変更せずにRAW写真を整理・現像する無料のオープンソースソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "カメラのRAWファイルを自分のパソコンで整理・編集し、マスク作成やノイズ除去、拡大のAI機能を必要に応じて使えます。"
          }
        ],
        "items": [
          "5.8.0は2026年12月21日公開。メインブランチの最新コミットは2026年12月24日です。",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "darktableをインストールする前に",
        "content": "**インストール前に、エージェントのアクセス範囲、対応環境の制限、バージョン移行を確認しましょう。**",
        "items": [
          "目立たない点：2026年12月9日の[書き出し機能の報告](https://github.com/darktable-org/darktable/issues/23433)は確認時点で未解決で、5.8.0のソースは指定された出力先をそのまま使います。",
          "既知の不足：5.8保守ブランチのリリースノートによると、macOS版にはdarktable-mcpが含まれていませんでした。",
          "注意点：[FAQ](https://www.darktable.org/about/faq/)によるとWindows版は信頼された証明書で署名されておらず、[インストールページ](https://www.darktable.org/install/)にはmacOSのセキュリティ警告の説明があります。",
          "移行：リリースノートによると、5.8に移したライブラリと設定は5.6以前では使えなくなります。先にバックアップしてください。",
          "本ページの役割：エージェントのリスク、対応環境の制限、代替ソフトを一か所にまとめています。"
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
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はリリースノートとマニュアルに基づくもので、当サイトでは未検証です。**"
        ],
        "items": [
          "**AIオブジェクトマスク。** 被写体をクリックすると、SAM 2.1やSegNextなどのモデルがマスクを作ります。",
          "**ニューラル復元。** RGBやRAWのノイズ除去と拡大を一括処理できます。",
          "**MCPサーバー。** [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)によると、ライブラリを指定しない限りメモリ上の一時ライブラリを使い、ライブラリ変更を止める読み取り専用オプションがあります。",
          "**5.8.0の新機能。** フィルムシミュレーション、彩度カーブ、コントラストと質感のモジュール、Windowsでの印刷、macOSとWaylandでのHDR表示。",
          "**高速化。** 編集はOpenCL。AIは[GPUのページ](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)によると、WindowsはDirectML、macOSはCoreMLを使い、Linuxは追加ランタイムがなければCPU処理です。"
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
            "text": "これらはプロジェクトの説明です。PromptQuorumは通信内容を検査していません。"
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
          "**AIの品質と速度。** マニュアルによると結果にはばらつきがあり、ノイズ除去と拡大はCPUでは大幅に遅くなります。当サイトは計測していません。",
          "**修正状況。** メインブランチと5.8保守ブランチのいずれにも、出力先の扱いの変更は見つかりませんでした。",
          "**ドキュメント。** リリースノートによると、5.8向けのマニュアルはまだ未完成です。"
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
        "note": "最新の条件は各ページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Macと署名の回答"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable 评测：接入 AI 智能体前请先看",
    "seoTitle": "darktable 评测：接入 AI 智能体之前请先看这里",
    "intro": "[darktable](https://www.darktable.org) 是一款免费的照片工作流与 RAW 冲印软件（GPL-3.0），支持 Mac、Windows 和 Linux。5.8.0 版（2026 年 12 月 21 日）提供可选的、在本机运行的 AI 工具，并新增了让 AI 智能体操控编辑器的服务器。本文依据该项目的官网、手册、源代码和问题跟踪器（2026 年 12 月 25 日查阅）；PromptQuorum 未安装或测试过 darktable。",
    "metaDescription": "darktable 5.8.0 是免费 RAW 编辑器，带可选的本地 AI 和面向智能体的 MCP 服务器。接入前请先了解一条尚未解决的文件覆盖报告，并做好备份。",
    "twitterDescription": "darktable 5.8.0 新增面向 AI 智能体的 MCP 服务器。一条未解决的报告称其导出功能可能替换现有文件。",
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
    "leadAnswerBlock": "**darktable 是免费的 RAW 编辑与照片管理软件，AI 功能在你手动启用前是关闭的。** **如果要让 AI 智能体控制它，请先阅读关于导出功能的未解决报告。**",
    "quickAnswerTop": {
      "zh": {
        "question": "把 AI 智能体接到 darktable 安全吗？",
        "answer": "需谨慎：一条[未解决的报告](https://github.com/darktable-org/darktable/issues/23433)称，新服务器的导出工具即使以只读参数启动，也能覆盖现有文件。",
        "bullets": [
          "备份原片和附属文件。",
          "让智能体在照片库副本上工作。",
          "检查运行它的账户可以写入哪些文件夹。"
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
        "label": "安装 darktable 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "darktable 是什么？",
        "anchor": "what-is-darktable"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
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
            "text": "darktable 是免费开源软件，可管理并冲印 RAW 照片，且不改动原始文件。"
          },
          {
            "type": "plain-terms",
            "text": "你在自己的电脑上整理、编辑相机 RAW 文件，需要时可开启蒙版、降噪和放大的 AI 辅助。"
          }
        ],
        "items": [
          "5.8.0 于 2026 年 12 月 21 日发布；主分支最新提交为 2026 年 12 月 24 日。",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 darktable 之前",
        "content": "**安装前请确认智能体的访问范围、各平台限制和版本升级影响。**",
        "items": [
          "官网未突出的事项：2026 年 12 月 9 日提交的[导出工具报告](https://github.com/darktable-org/darktable/issues/23433)在查阅时仍未关闭，5.8.0 源代码会原样使用传入的输出路径。",
          "已知缺失：5.8 维护分支的发布说明称，macOS 安装包中缺少 darktable-mcp 程序。",
          "注意：[常见问题](https://www.darktable.org/about/faq/)称 Windows 版本没有用受信任证书签名，[安装页面](https://www.darktable.org/install/)也说明了 macOS 的安全警告。",
          "升级：发布说明称，升级到 5.8 后的库和配置无法再用于 5.6 或更早版本，请先备份。",
          "本页补充：智能体风险、平台限制和替代方案集中呈现。"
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
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自发布说明和手册，本站均未测试。**"
        ],
        "items": [
          "**AI 对象蒙版。** 点击主体，SAM 2.1 或 SegNext 等模型生成蒙版。",
          "**神经网络修复。** 对 RGB 或 RAW 文件降噪并放大图片，支持批量处理。",
          "**MCP 服务器。** 据 [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)，除非指定你自己的库，否则默认使用内存中的临时库，并提供限制库修改的只读参数。",
          "**5.8.0 新增。** 胶片模拟、饱和度曲线、对比与纹理模块、Windows 打印，以及 macOS 和 Wayland 的 HDR 显示。",
          "**硬件加速。** 编辑使用 OpenCL；AI 方面，[GPU 页面](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)称 Windows 用 DirectML、macOS 用 CoreML，Linux 若不另装 GPU 运行库则用 CPU。"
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
            "text": "以上为项目自身的说明。PromptQuorum 未检查网络流量。"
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
          "**AI 质量与速度。** 手册称结果因图而异，降噪和放大在 CPU 上慢很多；本站未做测量。",
          "**修复状态。** 主分支和 5.8 维护分支中都未发现对导出路径处理的改动。",
          "**文档。** 发布说明称 5.8 的手册尚不完整。"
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
        "note": "请到各页面核对当前条款；这些工具未做过并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — 关于 Intel Mac 和签名的回答"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable: اقرأ قبل توصيل وكيل ذكاء اصطناعي",
    "seoTitle": "مراجعة darktable: اقرأها قبل توصيل أي وكيل ذكي به",
    "intro": "[darktable](https://www.darktable.org) تطبيق مجاني لتنظيم الصور ومعالجة ملفات RAW برخصة GPL-3.0 لأنظمة Mac وWindows وLinux. يضيف الإصدار 5.8.0 (21 ديسمبر 2026) أدوات ذكاء اصطناعي اختيارية تعمل على جهازك، وخادماً جديداً يتيح لوكيل ذكي التحكم بالمحرر. تستند هذه المراجعة إلى موقع المشروع ودليله وشيفرته وسجل مشكلاته، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق darktable ولم تختبره.",
    "metaDescription": "darktable 5.8.0 محرر RAW مجاني بذكاء محلي اختياري وخادم MCP جديد للوكلاء. اقرأ البلاغ المفتوح عن استبدال الملفات قبل توصيل أي وكيل.",
    "twitterDescription": "يضيف darktable 5.8.0 خادم MCP للوكلاء الأذكياء. بلاغ مفتوح يقول إن أداة التصدير قد تستبدل ملفات موجودة.",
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
    "leadAnswerBlock": "**darktable محرر RAW ومنظّم صور مجاني، وميزات الذكاء فيه مطفأة حتى تفعّلها بنفسك.** **إن أردت أن يتحكم به وكيل ذكي فاقرأ أولاً البلاغ المفتوح عن التصدير.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل من الآمن توصيل وكيل ذكي بتطبيق darktable؟",
        "answer": "بحذر: يذكر [بلاغ مفتوح](https://github.com/darktable-org/darktable/issues/23433) أن أداة التصدير في الخادم الجديد تستطيع الكتابة فوق ملفات موجودة حتى عند تشغيله بخيار القراءة فقط.",
        "bullets": [
          "احتفظ بنسخ من الصور الأصلية والملفات المرافقة.",
          "دع الوكيل يعمل على نسخة من المكتبة.",
          "راجع المجلدات التي يستطيع الحساب المشغِّل الكتابة فيها."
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
        "label": "قبل تثبيت darktable",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو darktable؟",
        "anchor": "what-is-darktable"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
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
            "text": "darktable تطبيق مجاني مفتوح المصدر ينظّم صور RAW ويعالجها دون تغيير الملف الأصلي."
          },
          {
            "type": "plain-terms",
            "text": "ترتّب ملفات الكاميرا الخام وتعدّلها على حاسوبك، ويمكنك تشغيل أدوات ذكية للأقنعة وإزالة التشويش والتكبير."
          }
        ],
        "items": [
          "صدر الإصدار 5.8.0 في 21 ديسمبر 2026، وآخر إيداع في الفرع الرئيسي بتاريخ 24 ديسمبر 2026.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت darktable",
        "content": "**راجع صلاحيات الوكيل وقيود المنصات وأثر الترقية قبل التثبيت.**",
        "items": [
          "ما لا يظهر في الواجهة: [بلاغ أداة التصدير](https://github.com/darktable-org/darktable/issues/23433) المفتوح في 9 ديسمبر 2026 كان لا يزال مفتوحاً عند التحقق، وتستخدم شيفرة 5.8.0 مسار الإخراج المعطى كما هو.",
          "نقص معروف: تذكر ملاحظات فرع الصيانة 5.8 أن حزمة macOS خلت من برنامج darktable-mcp.",
          "انتبه: تقول [الأسئلة الشائعة](https://www.darktable.org/about/faq/) إن إصدارات Windows غير موقّعة بشهادة موثوقة، وتشرح [صفحة التثبيت](https://www.darktable.org/install/) تحذيرات الأمان في macOS.",
          "الترقية: تذكر ملاحظات الإصدار أن المكتبة والإعدادات بعد 5.8 لا تعود صالحة مع 5.6 وما قبله، فخذ نسخة احتياطية أولاً.",
          "ما تضيفه هذه الصفحة: خطر الوكيل وقيود المنصات والبدائل في مكان واحد."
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
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه البنود مأخوذة من ملاحظات الإصدار والدليل ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**أقنعة العناصر بالذكاء.** انقر على العنصر فيبني نموذج مثل SAM 2.1 أو SegNext القناع.",
          "**الترميم العصبي.** إزالة التشويش من ملفات RGB أو RAW وتكبير الصور مع معالجة دفعية.",
          "**خادم MCP.** حسب [ملف README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md) يستخدم مكتبة مؤقتة في الذاكرة ما لم تحدد مكتبتك، وله خيار قراءة فقط يمنع تغيير المكتبة.",
          "**الجديد في 5.8.0.** محاكاة الفيلم ومنحنى الإشباع ووحدة التباين والملمس والطباعة على Windows وعرض HDR على macOS وWayland.",
          "**التسريع.** يستخدم التعديل OpenCL، وللذكاء يقول [دليل GPU](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/) إن Windows يعتمد DirectML وmacOS يعتمد CoreML وLinux يعمل على المعالج ما لم تثبّت بيئة GPU."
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
            "text": "هذه تصريحات المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة."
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
          "**جودة الذكاء وسرعته.** يذكر الدليل أن النتائج تتفاوت وأن إزالة التشويش والتكبير أبطأ كثيراً على المعالج، ولم نقس أياً منهما.",
          "**حالة الإصلاح.** لم نجد تغييراً في معالجة مسار التصدير لا في الفرع الرئيسي ولا في فرع 5.8.",
          "**التوثيق.** تذكر ملاحظات الإصدار أن الدليل لم يكتمل بعد للإصدار 5.8."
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
        "note": "قارن الشروط الحالية في كل صفحة؛ لم تُختبر هذه الأدوات جنباً إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — إجابات Intel Mac والتوقيع"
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "darktable 리뷰: AI 에이전트를 연결하기 전에",
    "seoTitle": "darktable 리뷰: AI 에이전트 연결 전에 확인할 것",
    "intro": "[darktable](https://www.darktable.org)은 Mac, Windows, Linux용 무료 사진 워크플로 및 RAW 현상 프로그램(GPL-3.0)입니다. 5.8.0 버전(2026년 12월 21일)에는 내 컴퓨터에서 동작하는 선택형 AI 도구와, AI 에이전트가 편집기를 조작할 수 있는 새 서버가 들어 있습니다. 이 리뷰는 프로젝트의 웹사이트, 매뉴얼, 소스 코드, 이슈 목록을 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 darktable을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "darktable 5.8.0은 선택형 로컬 AI와 MCP 서버를 갖춘 무료 RAW 편집기입니다. 에이전트 연결 전에 파일 덮어쓰기 미해결 보고를 확인하세요.",
    "twitterDescription": "darktable 5.8.0에 AI 에이전트용 MCP 서버가 추가됐습니다. 내보내기가 기존 파일을 바꿀 수 있다는 미해결 보고가 있습니다.",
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
    "leadAnswerBlock": "**darktable은 무료 RAW 편집기 겸 사진 관리 프로그램이며, AI 기능은 직접 켜기 전까지 꺼져 있습니다.** **AI 에이전트에게 맡기려면 먼저 내보내기 관련 미해결 보고를 읽으십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "darktable에 AI 에이전트를 연결해도 안전합니까?",
        "answer": "주의가 필요합니다. [미해결 보고](https://github.com/darktable-org/darktable/issues/23433)에 따르면 새 서버의 내보내기 도구는 읽기 전용으로 실행해도 기존 파일을 덮어쓸 수 있습니다.",
        "bullets": [
          "원본과 사이드카 파일을 백업하십시오.",
          "에이전트는 라이브러리 사본에서 작업하게 하십시오.",
          "실행 계정이 쓸 수 있는 폴더를 확인하십시오."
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
        "label": "darktable 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "darktable란 무엇입니까?",
        "anchor": "what-is-darktable"
      },
      {
        "label": "내려받기",
        "anchor": "get-it"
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
            "text": "darktable은 원본 파일을 바꾸지 않고 RAW 사진을 정리·현상하는 무료 오픈 소스 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "카메라 RAW 파일을 내 컴퓨터에서 정리하고 편집하며, 필요하면 마스크·노이즈 제거·확대 AI를 켤 수 있습니다."
          }
        ],
        "items": [
          "5.8.0은 2026년 12월 21일에 출시되었고, 기본 브랜치의 최근 커밋은 2026년 12월 24일입니다.",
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
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "darktable 설치 전에 확인할 것",
        "content": "**설치 전에 에이전트 접근 범위, 플랫폼 제한, 버전 업그레이드 영향을 확인하십시오.**",
        "items": [
          "앞에 드러나지 않는 점: 2026년 12월 9일에 올라온 [내보내기 도구 보고](https://github.com/darktable-org/darktable/issues/23433)는 확인 시점에 열려 있었고, 5.8.0 소스는 전달받은 출력 경로를 그대로 사용합니다.",
          "알려진 누락: 5.8 유지보수 브랜치의 릴리스 노트에 따르면 macOS 패키지에 darktable-mcp 프로그램이 빠져 있었습니다.",
          "주의: [FAQ](https://www.darktable.org/about/faq/)에 따르면 Windows 빌드는 신뢰된 인증서로 서명되어 있지 않고, [설치 페이지](https://www.darktable.org/install/)에는 macOS 보안 경고 안내가 있습니다.",
          "업그레이드: 릴리스 노트에 따르면 5.8로 옮긴 라이브러리와 설정은 5.6 이하에서 쓸 수 없으므로 먼저 백업하십시오.",
          "이 페이지가 더하는 것: 에이전트 위험, 플랫폼 제한, 대안을 한곳에 정리했습니다."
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
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**다음 항목은 릴리스 노트와 매뉴얼에 근거하며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**AI 객체 마스크.** 피사체를 클릭하면 SAM 2.1이나 SegNext 같은 모델이 마스크를 만듭니다.",
          "**신경망 복원.** RGB 또는 RAW 파일의 노이즈를 제거하고 확대하며 일괄 처리도 됩니다.",
          "**MCP 서버.** [README](https://github.com/darktable-org/darktable/blob/release-5.8.0/src/mcp/README.md)에 따르면 내 라이브러리를 지정하지 않으면 메모리의 임시 라이브러리를 쓰고, 라이브러리 변경을 막는 읽기 전용 옵션이 있습니다.",
          "**5.8.0의 새 기능.** 필름 시뮬레이션, 채도 곡선, 대비·질감 모듈, Windows 인쇄, macOS와 Wayland의 HDR 표시.",
          "**가속.** 편집은 OpenCL을 쓰고, AI는 [GPU 안내](https://docs.darktable.org/usermanual/development/en/special-topics/ai/gpu-acceleration/)에 따르면 Windows는 DirectML, macOS는 CoreML, Linux는 GPU 런타임을 설치하지 않으면 CPU로 동작합니다."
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
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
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
          "**AI 품질과 속도.** 매뉴얼은 결과가 사진마다 다르고 노이즈 제거와 확대는 CPU에서 훨씬 느리다고 설명합니다. 저희는 측정하지 않았습니다.",
          "**수정 상태.** 기본 브랜치와 5.8 브랜치 모두에서 내보내기 경로 처리 변경을 찾지 못했습니다.",
          "**문서.** 릴리스 노트에 따르면 5.8용 매뉴얼은 아직 완성되지 않았습니다."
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
        "note": "최신 조건은 각 페이지에서 비교하십시오. 나란히 시험한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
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
          "[darktable FAQ](https://www.darktable.org/about/faq/) — Intel Mac과 서명에 관한 답변"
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
  },
}
