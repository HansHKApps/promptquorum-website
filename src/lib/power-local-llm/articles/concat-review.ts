// Concat Review (free open-source video editor). Slug: concat-review
// Companion to: openchatcut-review, fablecut-review, short-video-factory-review
// Sources (all read 2026-12-25, no hands-on testing): concatapp.com (home, guides/install, system-requirements, auto-captions, privacy, terms),
// github.com/jub0t/Concat (README, LICENSING.md, CODE_SIGNING.md, release v0.2.14). Fact file: docs/name-search-facts/concat.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://concatapp.com",
    "nugget": {
      "angle": "free editor with captions made on your own machine",
      "fact": "The auto-captions guide says clips are transcribed on your machine and nothing leaves it.",
      "sourceUrl": "https://concatapp.com/guides/auto-captions",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Concat Review: Free Video Editor With Local Captions",
    "seoTitle": "Concat Review: Free Video Editor With Local Captions",
    "intro": "[Concat](https://concatapp.com) is a free, open-source video editor for Windows, macOS, Linux and Android, with captions and voice tools that its maker says run on your device. Version 0.2.15 of 27 December 2026 adds editing by transcript. This review rests on the website, guides, releases and repository.",
    "metaDescription": "Concat review: free AGPL video editor with auto-captions made on your own computer, no account or watermark. Downloads, safety, setup and hardware.",
    "twitterDescription": "Concat review: free AGPL video editor with auto-captions made on your own computer, no account or watermark. Downloads, safety, setup and hardware.",
    "audience": "Creators who want a free editor with captions and voiceover on their own device and want to know the install hurdles first.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat review",
    "targetKeywords": [
      "concat review",
      "concat video editor",
      "concatapp",
      "free capcut alternative",
      "offline video editor",
      "local auto captions",
      "concat download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat captions your videos on your own machine: the [auto-captions guide](https://concatapp.com/guides/auto-captions) says nothing leaves your computer while it transcribes.** The editor is free and open source, and the maker says it has no watermark and needs no account.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Concat worth trying?",
        "answer": "Auto-captions run on your own computer, per the [maker’s guide](https://concatapp.com/guides/auto-captions), and since version 0.2.15 you can cut a video by deleting words in its transcript. There is no watermark and no account.",
        "bullets": [
          "Windows x64, macOS 12 or later, Linux and Android.",
          "4 GB of RAM at minimum; no graphics card required.",
          "All optional models together take about 3.4 GB.",
          "Free under AGPL-3.0-or-later."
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
        "label": "Before You Install Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Concat?",
        "anchor": "what-is-concat"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Concat",
        "anchor": "setup"
      },
      {
        "label": "Concat Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Concat is a free multi-track video editor with built-in local captions and voice tools."
          },
          {
            "type": "plain-terms",
            "text": "It is a desktop and Android app where you drop in footage, cut it, add captions or a voiceover and export without a watermark."
          }
        ],
        "items": [
          "Current release: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 27 December 2026.",
          "Free under AGPL-3.0-or-later, with no paid tier for using the app.",
          "Captions, text-to-speech and background removal run on the device, per the maker’s guides.",
          "Publisher: the repository names Jareer Abdullah; the privacy policy says Concat is based in the United States."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published material only. PromptQuorum has not run Concat, so caption accuracy, export quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Concat",
        "content": "**Download from the official site or GitHub and expect a first-launch warning on Windows and Mac.**",
        "items": [
          "**Windows:** the [install guide](https://concatapp.com/guides/install) says Concat is not yet registered with Microsoft, so choose More info, then Run anyway. With Smart App Control on, Windows may block the program entirely.",
          "**Mac:** if macOS blocks it, use Open Anyway under Privacy & Security. The guide gives an `xattr` command for the “damaged” message; run it only on a download from the official sources.",
          "**iPhone and iPad:** there is no current version.",
          "**Checksums:** releases include a SHA256SUMS file, so compare your download before opening it."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "What Is Concat?",
        "content": [
          "**Concat is a timeline editor with keyframes, effects, titles, speed ramps and export up to 4K.** It aims at short videos, tutorials, screen recordings and podcast clips.",
          "A built-in MCP server lets AI agents edit with it, and a JSON-RPC API serves scripts. The website also hosts a sharing hub with its own accounts; the editor needs none."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download from the website or from GitHub Releases, which the project names as the only official sources.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[concatapp.com](https://concatapp.com)"
          },
          {
            "Option": "Windows x64",
            "How to get it": "Setup `.exe` or `.msi`; no ARM build"
          },
          {
            "Option": "macOS 12 or later",
            "How to get it": "Disk image for Apple silicon or Intel"
          },
          {
            "Option": "Linux x86_64 and ARM64",
            "How to get it": "AppImage, deb, rpm or Arch package"
          },
          {
            "Option": "Android 8.0 or later",
            "How to get it": "ARM64 APK"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[concatapp.com/privacy](https://concatapp.com/privacy) (covers the website hub, not the editor)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "The [install guide](https://concatapp.com/guides/install) says the Android app is newer than the desktop one and has had less testing."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Concat",
        "content": [
          "**The order follows the [install](https://concatapp.com/guides/install) and [first-edit](https://concatapp.com/guides/first-edit) guides.**"
        ],
        "numberedItems": [
          "Download the file for your system from concatapp.com or GitHub Releases.",
          "Install it and pass the first-launch warning as described above.",
          "Click New project, then choose name, folder, frame shape, size and frame rate.",
          "Click Import or drag your footage onto the Library, then double-click a clip to put it on the timeline.",
          "For captions, open Settings, then Transcriber, download a model, select the clip and click Generate Captions.",
          "Export as H.264, HEVC or AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Concat Hardware Requirements",
        "content": [
          "**The figures come from the [system requirements](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**Minimum:** 64-bit Intel or AMD on Windows, macOS 12 or later, Android 8 or later; 4 GB of RAM and 500 MB of disk space.",
          "**For smooth editing:** 16 GB of RAM (especially for 4K) and 6 processor cores or more; macOS 13.4 or later.",
          "**Graphics card:** not needed; Linux builds cover Intel, AMD and ARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Models are downloaded on first use; none is bundled in the installer, per the [model guide](https://concatapp.com/guides/offline-models).**"
        ],
        "columns": [
          "Topic",
          "Detail"
        ],
        "rows": [
          {
            "Topic": "Auto-captions",
            "Detail": "Tiny 78 MB, Base 148 MB or Small 488 MB, each English-only or multilingual"
          },
          {
            "Topic": "Studio voice and voice cloning",
            "Detail": "About 1.1 GB, desktop"
          },
          {
            "Topic": "Background removal",
            "Detail": "15 MB for people, 179 MB for objects, 40 MB smart brush"
          },
          {
            "Topic": "Enhance",
            "Detail": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Captioned short.** Create a 9:16 project, cut the clip, generate captions and pick a style card.",
          "**Cut by text.** On the Transcript page, select words, pauses or filler words and remove them from the video.",
          "**Let an agent edit.** The built-in MCP server (`concat --mcp`) lets AI agents drive the editor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Concat closes at once or the window looks scrambled.** The [quick fixes](https://concatapp.com/guides/report-a-problem) say to start “Concat (safe graphics)” on Windows and update the graphics driver.",
          "**Generate Captions asks for a model.** Download one under Settings, Transcriber.",
          "**Looking for a Windows ARM or iPhone build.** The requirements page lists no current version.",
          "**Choosing the largest caption model on a small machine.** The model guide says the larger ones want 16 GB of RAM."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These are the features the README and release notes describe.**"
        ],
        "items": [
          "**Auto-captions.** Made on your machine, with styled word-by-word captions.",
          "**Voice.** Voice isolation and local text-to-speech; voice cloning from a few seconds of a recording on desktop.",
          "**Picture.** Background removal, chroma key, masks, stabilising and restoration up to 2K.",
          "**Timeline.** Multiple tracks and timelines, keyframes and H.264, HEVC or AV1 export."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says your footage stays on your device and that editing works offline.** Its [model guide](https://concatapp.com/guides/offline-models) says nothing uploads: models download once from Settings and then work without the network."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project’s statement. Clone only voices you have permission to copy."
          }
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
            "App": "[OpenChatCut](/power-local-llm/openchatcut-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free open-source edition / paid Pro",
            "Key difference": "Editor built around an agent that edits by chat or MCP"
          },
          {
            "App": "[FableCut](/power-local-llm/fablecut-review)",
            "Platforms": "Browser with a local Node server",
            "Price / license": "Free / MIT",
            "Key difference": "Lightweight timeline that AI agents drive through one project file"
          },
          {
            "App": "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Turns a prompt and your clips into short videos rather than hand editing"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Concat safe to use?",
            "a": "Its code is public under AGPL-3.0-or-later and releases come with a SHA256SUMS file. Because the app is not yet registered with Microsoft or Apple, both systems warn at first launch; download only from concatapp.com or the project’s GitHub page."
          },
          {
            "q": "Is Concat free for commercial videos?",
            "a": "The licensing page says the videos you make are yours under every licence."
          },
          {
            "q": "Can I build a closed product on Concat’s code?",
            "a": "A free licence covers that below the yearly earnings limit named on the licensing page, with a “Powered By Concat” credit; above it a commercial licence applies."
          },
          {
            "q": "Does Concat need a graphics card?",
            "a": "No. The system requirements say the CPU can draw the window and preview."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Concat is a good free choice if you want captions and voice tools that run locally inside a normal timeline editor. Download it from the official sources, verify the checksum and expect a first-launch warning. If your computer is managed or has Smart App Control on, or you edit on an iPhone, pick something else."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[concatapp.com](https://concatapp.com) — product page, read 25 December 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — platforms, unsigned builds and requirements",
          "[GitHub README](https://github.com/jub0t/Concat#readme), [model guide](https://concatapp.com/guides/offline-models), [auto-captions guide](https://concatapp.com/guides/auto-captions) — features and network behaviour",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — licences and publisher country",
          "[Releases](https://github.com/jub0t/Concat/releases) — version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenChatCut Review](/power-local-llm/openchatcut-review) — an agent-driven editor.",
          "[FableCut Review](/power-local-llm/fablecut-review) — a browser editor for AI agents.",
          "[Short Video Factory Review](/power-local-llm/short-video-factory-review) — automated short videos.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Concat Review: Free Video Editor With Local Captions",
      "description": "Concat review: free AGPL video editor with auto-captions made on your own computer, no account or watermark. Downloads, safety, setup and hardware.",
      "url": "https://www.promptquorum.com/power-local-llm/concat-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "Concat"
        },
        {
          "@type": "Thing",
          "name": "Video editor"
        },
        {
          "@type": "Thing",
          "name": "Auto captions"
        },
        {
          "@type": "Thing",
          "name": "Text to speech"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/concat-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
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
          "name": "Concat Review",
          "item": "https://www.promptquorum.com/power-local-llm/concat-review"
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
    "title": "Concat-Rezension: Videoeditor mit lokalen Untertiteln",
    "seoTitle": "Concat-Rezension: Videoeditor mit lokalen Untertiteln",
    "intro": "[Concat](https://concatapp.com) ist ein kostenloser Open-Source-Videoeditor für Windows, macOS, Linux und Android mit Untertitel- und Sprachfunktionen, die laut Entwickler auf Ihrem Gerät laufen. Version 0.2.15 vom 27. Dezember 2026 bringt das Schneiden per Transkript. Diese Rezension stützt sich auf Website, Anleitungen, Releases und Repository.",
    "metaDescription": "Concat-Rezension: kostenloser AGPL-Videoeditor mit Untertiteln direkt auf Ihrem Rechner, ohne Konto und Wasserzeichen. Download, Sicherheit, Hardware.",
    "twitterDescription": "Concat-Rezension: kostenloser AGPL-Videoeditor mit Untertiteln direkt auf Ihrem Rechner, ohne Konto und Wasserzeichen. Download, Sicherheit, Hardware.",
    "audience": "Creator, die einen kostenlosen Editor mit Untertiteln und Voiceover auf dem eigenen Gerät suchen und die Hürden bei der Installation kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat test",
    "targetKeywords": [
      "concat test",
      "concat videoeditor",
      "concatapp",
      "kostenlose capcut alternative",
      "videoeditor offline",
      "lokale untertitel",
      "concat download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat untertitelt Ihre Videos auf dem eigenen Rechner: Laut [Anleitung zu den Auto-Untertiteln](https://concatapp.com/guides/auto-captions) verlässt beim Transkribieren nichts Ihren Computer.** Der Editor ist kostenlos und quelloffen, und laut Entwickler gibt es weder Wasserzeichen noch Kontozwang.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich ein Blick auf Concat?",
        "answer": "Die Auto-Untertitel laufen laut [Anleitung des Entwicklers](https://concatapp.com/guides/auto-captions) auf Ihrem Rechner, und seit Version 0.2.15 schneiden Sie ein Video, indem Sie Wörter im Transkript löschen. Es gibt kein Wasserzeichen und kein Konto.",
        "bullets": [
          "Windows x64, macOS 12 oder neuer, Linux und Android.",
          "Mindestens 4 GB RAM; keine Grafikkarte nötig.",
          "Alle optionalen Modelle belegen zusammen etwa 3,4 GB.",
          "Kostenlos unter AGPL-3.0-or-later."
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
        "label": "Vor der Installation von Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Concat?",
        "anchor": "what-is-concat"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Concat einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen für Concat",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
            "text": "Concat ist ein kostenloser Mehrspur-Videoeditor mit eingebauten lokalen Untertitel- und Sprachfunktionen."
          },
          {
            "type": "plain-terms",
            "text": "In der App für Desktop und Android legen Sie Material ab, schneiden, ergänzen Untertitel oder Voiceover und exportieren ohne Wasserzeichen."
          }
        ],
        "items": [
          "Aktuelle Version: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 27. Dezember 2026.",
          "Kostenlos unter AGPL-3.0-or-later, ohne Bezahlstufe für die Nutzung der App.",
          "Untertitel, Sprachausgabe und Hintergrundentfernung laufen laut Anleitungen auf dem Gerät.",
          "Herausgeber: Das Repository nennt Jareer Abdullah; laut Datenschutzerklärung sitzt Concat in den USA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht nur auf veröffentlichten Angaben. PromptQuorum hat Concat nicht ausgeführt; Untertitelgenauigkeit, Exportqualität und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Concat",
        "content": "**Laden Sie von der offiziellen Website oder von GitHub und rechnen Sie unter Windows und macOS mit einer Warnung beim ersten Start.**",
        "items": [
          "**Windows:** Laut [Installationsanleitung](https://concatapp.com/guides/install) ist Concat noch nicht bei Microsoft registriert; wählen Sie „Weitere Informationen“ und „Trotzdem ausführen“. Mit aktiver Smart App Control kann Windows das Programm ganz blockieren.",
          "**Mac:** Blockiert macOS die App, nutzen Sie „Dennoch öffnen“ unter Datenschutz & Sicherheit. Für die Meldung „beschädigt“ nennt die Anleitung einen `xattr`-Befehl; führen Sie ihn nur für Downloads aus offiziellen Quellen aus.",
          "**iPhone und iPad:** Es gibt keine aktuelle Version.",
          "**Prüfsummen:** Jedes Release enthält eine SHA256SUMS-Datei; vergleichen Sie den Download vor dem Öffnen."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "Was ist Concat?",
        "content": [
          "**Concat ist ein Timeline-Editor mit Keyframes, Effekten, Titeln, Geschwindigkeitsrampen und Export bis 4K.** Er richtet sich an Kurzvideos, Tutorials, Bildschirmaufnahmen und Podcast-Ausschnitte.",
          "Ein eingebauter MCP-Server lässt KI-Agenten damit schneiden, eine JSON-RPC-API dient Skripten. Die Website betreibt außerdem eine Plattform zum Teilen mit eigenen Konten; der Editor braucht keines."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Laden Sie von der Website oder aus den GitHub-Releases, die das Projekt als einzige offizielle Quellen nennt.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[concatapp.com](https://concatapp.com)"
          },
          {
            "Option": "Windows x64",
            "So erhalten Sie es": "Setup `.exe` oder `.msi`; kein ARM-Build"
          },
          {
            "Option": "macOS 12 oder neuer",
            "So erhalten Sie es": "Disk-Image für Apple Silicon oder Intel"
          },
          {
            "Option": "Linux x86_64 und ARM64",
            "So erhalten Sie es": "AppImage, deb, rpm oder Arch-Paket"
          },
          {
            "Option": "Android 8.0 oder neuer",
            "So erhalten Sie es": "ARM64-APK"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[concatapp.com/privacy](https://concatapp.com/privacy) (gilt für die Website-Plattform, nicht für den Editor)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "Laut [Installationsanleitung](https://concatapp.com/guides/install) ist die Android-App neuer als die Desktop-Version und weniger erprobt."
      },
      "setup": {
        "id": "setup",
        "title": "Concat einrichten",
        "content": [
          "**Die Reihenfolge folgt der [Installations-](https://concatapp.com/guides/install) und der [Erste-Schritte-Anleitung](https://concatapp.com/guides/first-edit).**"
        ],
        "numberedItems": [
          "Laden Sie die Datei für Ihr System von concatapp.com oder aus den GitHub-Releases.",
          "Installieren Sie sie und bestätigen Sie die Warnung beim ersten Start wie oben beschrieben.",
          "Klicken Sie auf New project und wählen Sie Name, Ordner, Bildformat, Größe und Bildrate.",
          "Klicken Sie auf Import oder ziehen Sie Material in die Library; ein Doppelklick legt den Clip auf die Timeline.",
          "Für Untertitel öffnen Sie Settings und Transcriber, laden ein Modell, wählen den Clip und klicken auf Generate Captions.",
          "Exportieren Sie als H.264, HEVC oder AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen für Concat",
        "content": [
          "**Die Angaben stammen aus den [Systemanforderungen](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**Minimum:** 64-Bit-Prozessor von Intel oder AMD unter Windows, macOS 12 oder neuer, Android 8 oder neuer; 4 GB RAM und 500 MB Speicherplatz.",
          "**Für flüssiges Arbeiten:** 16 GB RAM (vor allem für 4K) und mindestens 6 Prozessorkerne; macOS 13.4 oder neuer.",
          "**Grafikkarte:** nicht erforderlich; unter Linux gibt es Builds für Intel, AMD und ARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Modelle werden bei der ersten Nutzung geladen und sind laut [Modellanleitung](https://concatapp.com/guides/offline-models) nicht im Installer enthalten.**"
        ],
        "columns": [
          "Punkt",
          "Angabe"
        ],
        "rows": [
          {
            "Punkt": "Auto-Untertitel",
            "Angabe": "Tiny 78 MB, Base 148 MB oder Small 488 MB, jeweils nur Englisch oder mehrsprachig"
          },
          {
            "Punkt": "Studio-Stimme und Stimmklonen",
            "Angabe": "Etwa 1,1 GB, Desktop"
          },
          {
            "Punkt": "Hintergrundentfernung",
            "Angabe": "15 MB für Personen, 179 MB für Objekte, 40 MB für den Pinsel"
          },
          {
            "Punkt": "Enhance",
            "Angabe": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Kurzvideo mit Untertiteln.** 9:16-Projekt anlegen, Clip schneiden, Untertitel erzeugen und eine Stilvorlage wählen.",
          "**Per Text schneiden.** Auf der Transcript-Seite Wörter, Pausen oder Füllwörter markieren und aus dem Video entfernen.",
          "**Einen Agenten schneiden lassen.** Der eingebaute MCP-Server (`concat --mcp`) lässt KI-Agenten den Editor steuern."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Concat schließt sofort oder das Fenster sieht zerstückelt aus.** Die [Soforthilfen](https://concatapp.com/guides/report-a-problem) raten unter Windows zu „Concat (safe graphics)“ und zu einem aktuellen Grafiktreiber.",
          "**Generate Captions verlangt ein Modell.** Laden Sie eines unter Settings, Transcriber.",
          "**Nach einer Version für Windows auf ARM oder für das iPhone suchen.** Die Anforderungsseite nennt keine aktuelle.",
          "**Das größte Untertitelmodell auf schwacher Hardware wählen.** Laut Modellanleitung brauchen die größeren 16 GB RAM."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen nennen README und Release-Notizen.**"
        ],
        "items": [
          "**Automatische Untertitel.** Auf Ihrem Rechner erzeugt, mit gestalteten Wort-für-Wort-Untertiteln.",
          "**Stimme.** Stimmisolierung und lokale Sprachausgabe; auf dem Desktop Stimmklonen aus wenigen Sekunden Aufnahme.",
          "**Bild.** Hintergrundentfernung, Chroma-Key, Masken, Stabilisierung und Restaurierung bis 2K.",
          "**Timeline.** Mehrere Spuren und Timelines, Keyframes, Export in H.264, HEVC oder AV1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt bleibt Ihr Material auf dem Gerät, und der Schnitt funktioniert offline.** Die [Modellanleitung](https://concatapp.com/guides/offline-models) sagt, dass nichts hochgeladen wird: Modelle werden einmal in den Einstellungen geladen und arbeiten dann ohne Netz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies ist die Aussage des Projekts. Klonen Sie nur Stimmen, für die Sie eine Erlaubnis haben."
          }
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlose Open-Source-Ausgabe / Pro kostenpflichtig",
            "Hauptunterschied": "Editor rund um einen Agenten, der per Chat oder MCP schneidet"
          },
          {
            "App": "[FableCut](/de/power-local-llm/fablecut-review)",
            "Plattformen": "Browser mit lokalem Node-Server",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Schlanke Timeline, die KI-Agenten über eine Projektdatei steuern"
          },
          {
            "App": "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Erzeugt aus Prompt und Clips Kurzvideos statt Handschnitt"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Concat sicher?",
            "a": "Der Code ist unter AGPL-3.0-or-later öffentlich, und die Releases enthalten eine SHA256SUMS-Datei. Da die App noch nicht bei Microsoft oder Apple registriert ist, warnen beide Systeme beim ersten Start; laden Sie nur von concatapp.com oder der GitHub-Seite des Projekts."
          },
          {
            "q": "Darf ich die Videos kommerziell nutzen?",
            "a": "Laut Lizenzseite gehören Ihnen die erstellten Videos unter jeder Lizenz."
          },
          {
            "q": "Kann ich ein geschlossenes Produkt auf dem Code aufbauen?",
            "a": "Unterhalb der auf der Lizenzseite genannten Jahreseinnahmen deckt das eine kostenlose Lizenz mit dem Hinweis „Powered By Concat“ ab, darüber gilt eine kommerzielle."
          },
          {
            "q": "Braucht Concat eine Grafikkarte?",
            "a": "Nein. Laut Systemanforderungen kann die CPU Fenster und Vorschau zeichnen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Concat ist eine gute kostenlose Wahl, wenn Sie lokal laufende Untertitel- und Sprachfunktionen in einem normalen Timeline-Editor möchten. Laden Sie aus den offiziellen Quellen, prüfen Sie die Prüfsumme und rechnen Sie mit einer Warnung beim ersten Start. Auf verwalteten Rechnern, mit Smart App Control oder auf dem iPhone passt ein anderes Programm besser."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[concatapp.com](https://concatapp.com) — Produktseite, gelesen am 25. Dezember 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — Plattformen, unsignierte Builds und Anforderungen",
          "[GitHub-README](https://github.com/jub0t/Concat#readme), [Modellanleitung](https://concatapp.com/guides/offline-models), [Untertitel-Anleitung](https://concatapp.com/guides/auto-captions) — Funktionen und Netzwerkverhalten",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — Lizenzen und Sitz des Anbieters",
          "[Releases](https://github.com/jub0t/Concat/releases) — Version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[OpenChatCut Review](/de/power-local-llm/openchatcut-review) — agentengesteuerter Editor.",
          "[FableCut Review](/de/power-local-llm/fablecut-review) — Browser-Editor für KI-Agenten.",
          "[Short Video Factory Review](/de/power-local-llm/short-video-factory-review) — automatisierte Kurzvideos.",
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
    "title": "Avis Concat : éditeur vidéo aux sous-titres locaux",
    "seoTitle": "Avis Concat : éditeur vidéo aux sous-titres locaux",
    "intro": "[Concat](https://concatapp.com) est un éditeur vidéo gratuit et open source pour Windows, macOS, Linux et Android, avec des fonctions de sous-titres et de voix qui s’exécutent sur votre appareil selon son développeur. La version 0.2.15 du 27 décembre 2026 ajoute le montage par transcription. Cet avis repose sur le site, les guides, les versions publiées et le dépôt.",
    "metaDescription": "Avis sur Concat : éditeur vidéo AGPL gratuit avec sous-titres créés sur votre ordinateur, sans compte ni filigrane. Téléchargement, sécurité, matériel.",
    "twitterDescription": "Avis sur Concat : éditeur vidéo AGPL gratuit avec sous-titres créés sur votre ordinateur, sans compte ni filigrane. Téléchargement, sécurité, matériel.",
    "audience": "Les créateurs qui veulent un éditeur gratuit avec sous-titres et voix off sur leur appareil et connaître d’abord les obstacles à l’installation.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat avis",
    "targetKeywords": [
      "concat avis",
      "concat éditeur vidéo",
      "concatapp",
      "alternative gratuite à capcut",
      "montage vidéo hors ligne",
      "sous-titres automatiques en local",
      "télécharger concat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat sous-titre vos vidéos sur votre propre machine : selon le [guide des sous-titres automatiques](https://concatapp.com/guides/auto-captions), rien ne quitte votre ordinateur pendant la transcription.** L’éditeur est gratuit et open source et, selon le développeur, sans filigrane ni compte.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Concat ?",
        "answer": "Les sous-titres automatiques sont produits sur votre ordinateur, selon le [guide du développeur](https://concatapp.com/guides/auto-captions), et depuis la version 0.2.15 vous coupez une vidéo en supprimant des mots de sa transcription. Ni filigrane ni compte.",
        "bullets": [
          "Windows x64, macOS 12 ou plus, Linux et Android.",
          "4 Go de RAM au minimum ; aucune carte graphique requise.",
          "Tous les modèles facultatifs occupent environ 3,4 Go.",
          "Gratuit sous AGPL-3.0-or-later."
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
        "label": "Avant d’installer Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Concat ?",
        "anchor": "what-is-concat"
      },
      {
        "label": "Téléchargement et installation",
        "anchor": "get-it"
      },
      {
        "label": "Configurer Concat",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle pour Concat",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Concat est un éditeur vidéo multipiste gratuit avec sous-titres et outils vocaux locaux intégrés."
          },
          {
            "type": "plain-terms",
            "text": "Dans cette application de bureau et Android, vous déposez vos rushs, coupez, ajoutez sous-titres ou voix off et exportez sans filigrane."
          }
        ],
        "items": [
          "Version actuelle : [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 27 décembre 2026.",
          "Gratuit sous AGPL-3.0-or-later, sans formule payante pour utiliser l’application.",
          "Sous-titres, synthèse vocale et détourage s’exécutent sur l’appareil, selon les guides.",
          "Éditeur : le dépôt nomme Jareer Abdullah ; la politique de confidentialité situe Concat aux États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des documents publiés. PromptQuorum n’a pas exécuté Concat : précision des sous-titres, qualité d’export et vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Concat",
        "content": "**Téléchargez depuis le site officiel ou GitHub et attendez-vous à un avertissement au premier lancement sous Windows et Mac.**",
        "items": [
          "**Windows :** selon le [guide d’installation](https://concatapp.com/guides/install), Concat n’est pas encore enregistré auprès de Microsoft ; choisissez Informations complémentaires puis Exécuter quand même. Avec Smart App Control, Windows peut bloquer le programme.",
          "**Mac :** si macOS le bloque, utilisez Ouvrir quand même dans Confidentialité et sécurité. Pour le message « endommagé », le guide donne une commande `xattr` ; réservez-la aux téléchargements des sources officielles.",
          "**iPhone et iPad :** il n’existe pas de version actuelle.",
          "**Sommes de contrôle :** chaque version fournit un fichier SHA256SUMS ; comparez avant d’ouvrir."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "Qu’est-ce que Concat ?",
        "content": [
          "**Concat est un éditeur à timeline avec images clés, effets, titres, rampes de vitesse et export jusqu’en 4K.** Il vise les vidéos courtes, les tutoriels, les captures d’écran et les extraits de podcast.",
          "Un serveur MCP intégré permet à des agents IA de monter avec lui, et une API JSON-RPC sert aux scripts. Le site héberge aussi un espace de partage avec comptes ; l’éditeur n’en demande aucun."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement et installation",
        "content": [
          "**Téléchargez depuis le site ou les versions GitHub, seules sources officielles selon le projet.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[concatapp.com](https://concatapp.com)"
          },
          {
            "Option": "Windows x64",
            "Comment l’obtenir": "Installateur `.exe` ou `.msi` ; pas de version ARM"
          },
          {
            "Option": "macOS 12 ou plus",
            "Comment l’obtenir": "Image disque Apple silicon ou Intel"
          },
          {
            "Option": "Linux x86_64 et ARM64",
            "Comment l’obtenir": "AppImage, deb, rpm ou paquet Arch"
          },
          {
            "Option": "Android 8.0 ou plus",
            "Comment l’obtenir": "APK ARM64"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[concatapp.com/privacy](https://concatapp.com/privacy) (couvre l’espace en ligne, pas l’éditeur)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "Le [guide d’installation](https://concatapp.com/guides/install) indique que l’application Android est plus récente que la version de bureau et moins éprouvée."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer Concat",
        "content": [
          "**L’ordre suit les guides d’[installation](https://concatapp.com/guides/install) et de [premier montage](https://concatapp.com/guides/first-edit).**"
        ],
        "numberedItems": [
          "Téléchargez le fichier de votre système sur concatapp.com ou GitHub Releases.",
          "Installez-le et passez l’avertissement du premier lancement comme indiqué ci-dessus.",
          "Cliquez sur New project et choisissez nom, dossier, format, taille et fréquence d’images.",
          "Cliquez sur Import ou glissez vos rushes dans la Library ; un double-clic place le clip sur la timeline.",
          "Pour les sous-titres, ouvrez Settings puis Transcriber, téléchargez un modèle, sélectionnez le clip et cliquez sur Generate Captions.",
          "Exportez en H.264, HEVC ou AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle pour Concat",
        "content": [
          "**Les chiffres viennent de la [configuration requise](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**Minimum :** processeur Intel ou AMD 64 bits sous Windows, macOS 12 ou plus, Android 8 ou plus ; 4 Go de RAM et 500 Mo d’espace disque.",
          "**Pour un montage fluide :** 16 Go de RAM (surtout en 4K) et 6 cœurs ou plus ; macOS 13.4 ou plus.",
          "**Carte graphique :** inutile ; sous Linux, des versions existent pour Intel, AMD et ARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les modèles se téléchargent à la première utilisation et ne sont pas dans l’installateur, selon le [guide des modèles](https://concatapp.com/guides/offline-models).**"
        ],
        "columns": [
          "Point",
          "Détail"
        ],
        "rows": [
          {
            "Point": "Sous-titres automatiques",
            "Détail": "Tiny 78 Mo, Base 148 Mo ou Small 488 Mo, anglais seul ou multilingue"
          },
          {
            "Point": "Voix studio et clonage",
            "Détail": "Environ 1,1 Go, sur ordinateur"
          },
          {
            "Point": "Suppression d’arrière-plan",
            "Détail": "15 Mo pour les personnes, 179 Mo pour les objets, 40 Mo pour le pinceau"
          },
          {
            "Point": "Enhance",
            "Détail": "5 Mo"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Vidéo courte sous-titrée.** Créez un projet 9:16, coupez le clip, générez les sous-titres et choisissez un style.",
          "**Monter par le texte.** Sur la page Transcript, sélectionnez mots, silences ou hésitations et retirez-les de la vidéo.",
          "**Laisser un agent monter.** Le serveur MCP intégré (`concat --mcp`) permet à des agents IA de piloter l’éditeur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Concat se ferme aussitôt ou la fenêtre est brouillée.** Les [solutions rapides](https://concatapp.com/guides/report-a-problem) conseillent « Concat (safe graphics) » sous Windows et la mise à jour du pilote graphique.",
          "**Generate Captions réclame un modèle.** Téléchargez-le dans Settings, Transcriber.",
          "**Chercher une version Windows ARM ou iPhone.** La page de configuration n’en propose pas d’actuelle.",
          "**Choisir le plus gros modèle de sous-titres sur une petite machine.** Le guide indique que les plus grands demandent 16 Go de RAM."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctionnalités",
        "content": [
          "**Voici les fonctions décrites par le README et les notes de version.**"
        ],
        "items": [
          "**Sous-titres automatiques.** Générés sur votre machine, avec affichage stylé mot à mot.",
          "**Voix.** Isolation vocale et synthèse locale ; clonage à partir de quelques secondes d’enregistrement sur ordinateur.",
          "**Image.** Suppression d’arrière-plan, incrustation, masques, stabilisation et restauration jusqu’à 2K.",
          "**Timeline.** Plusieurs pistes et timelines, images clés, export H.264, HEVC ou AV1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le projet indique que vos images restent sur votre appareil et que le montage fonctionne hors ligne.** Son [guide des modèles](https://concatapp.com/guides/offline-models) précise que rien n’est envoyé : les modèles se téléchargent une fois depuis les réglages puis fonctionnent sans réseau."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "C’est la déclaration du projet. Ne clonez que des voix pour lesquelles vous avez une autorisation."
          }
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
            "Application": "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Édition open source gratuite / Pro payant",
            "Différence principale": "Éditeur conçu autour d’un agent qui monte par chat ou MCP"
          },
          {
            "Application": "[FableCut](/fr/power-local-llm/fablecut-review)",
            "Plateformes": "Navigateur avec serveur Node local",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Timeline légère pilotée par des agents IA via un fichier de projet"
          },
          {
            "Application": "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Transforme une consigne et vos clips en vidéos courtes, sans montage manuel"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Concat est-il sûr ?",
            "a": "Son code est public sous AGPL-3.0-or-later et les versions fournissent un fichier SHA256SUMS. L’application n’étant pas encore enregistrée auprès de Microsoft ni d’Apple, les deux systèmes avertissent au premier lancement ; téléchargez-la uniquement depuis concatapp.com ou la page GitHub du projet."
          },
          {
            "q": "Puis-je utiliser mes vidéos à des fins commerciales ?",
            "a": "La page des licences indique que les vidéos produites vous appartiennent sous toutes les licences."
          },
          {
            "q": "Puis-je bâtir un produit fermé sur son code ?",
            "a": "Une licence gratuite couvre cela sous le plafond de revenus annuels indiqué sur la page des licences, avec la mention « Powered By Concat » ; au-delà, une licence commerciale s’applique."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Non. La configuration requise indique que le processeur peut dessiner la fenêtre et l’aperçu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Concat est un bon choix gratuit si vous voulez des sous-titres et des voix en local dans un éditeur à timeline classique. Téléchargez-le depuis les sources officielles, vérifiez la somme de contrôle et attendez-vous à un avertissement au premier lancement. Sur un poste administré, avec Smart App Control ou sur iPhone, choisissez autre chose."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[concatapp.com](https://concatapp.com) — page produit, consultée le 25 décembre 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — plateformes, versions non signées et configuration",
          "[README GitHub](https://github.com/jub0t/Concat#readme), [guide des modèles](https://concatapp.com/guides/offline-models), [guide des sous-titres](https://concatapp.com/guides/auto-captions) — fonctions et usage du réseau",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — licences et pays de l’éditeur",
          "[Releases](https://github.com/jub0t/Concat/releases) — version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenChatCut Review](/fr/power-local-llm/openchatcut-review) — éditeur piloté par un agent.",
          "[FableCut Review](/fr/power-local-llm/fablecut-review) — éditeur dans le navigateur pour agents IA.",
          "[Short Video Factory Review](/fr/power-local-llm/short-video-factory-review) — vidéos courtes automatisées.",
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
    "title": "Reseña de Concat: editor de vídeo con subtítulos locales",
    "seoTitle": "Reseña de Concat: editor de vídeo con subtítulos locales",
    "intro": "[Concat](https://concatapp.com) es un editor de vídeo gratuito y de código abierto para Windows, macOS, Linux y Android, con funciones de subtítulos y voz que, según su desarrollador, se ejecutan en tu dispositivo. La versión 0.2.15, del 27 de diciembre de 2026, añade la edición por transcripción. Esta reseña se basa en la web, las guías, las versiones publicadas y el repositorio.",
    "metaDescription": "Reseña de Concat: editor de vídeo AGPL gratuito con subtítulos creados en tu ordenador, sin cuenta ni marca de agua. Descarga, seguridad y requisitos.",
    "twitterDescription": "Reseña de Concat: editor de vídeo AGPL gratuito con subtítulos creados en tu ordenador, sin cuenta ni marca de agua. Descarga, seguridad y requisitos.",
    "audience": "Creadores que quieren un editor gratuito con subtítulos y voz en off en su equipo y conocer antes los obstáculos de la instalación.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat opiniones",
    "targetKeywords": [
      "concat opiniones",
      "concat editor de vídeo",
      "concatapp",
      "alternativa gratis a capcut",
      "editor de vídeo sin conexión",
      "subtítulos automáticos locales",
      "descargar concat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat subtitula tus vídeos en tu propio equipo: según la [guía de subtítulos automáticos](https://concatapp.com/guides/auto-captions), nada sale de tu ordenador mientras transcribe.** El editor es gratuito y de código abierto y, según el desarrollador, no pone marca de agua ni exige cuenta.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar Concat?",
        "answer": "Los subtítulos automáticos se generan en tu equipo, según la [guía del desarrollador](https://concatapp.com/guides/auto-captions), y desde la versión 0.2.15 puedes cortar un vídeo borrando palabras de su transcripción. No hay marca de agua ni cuenta.",
        "bullets": [
          "Windows x64, macOS 12 o posterior, Linux y Android.",
          "4 GB de RAM como mínimo; no hace falta tarjeta gráfica.",
          "Todos los modelos opcionales ocupan unos 3,4 GB.",
          "Gratis bajo AGPL-3.0-or-later."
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
        "label": "Antes de instalar Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Concat?",
        "anchor": "what-is-concat"
      },
      {
        "label": "Descarga e instalación",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Concat",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware de Concat",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Concat es un editor de vídeo multipista gratuito con subtítulos y voz locales integrados."
          },
          {
            "type": "plain-terms",
            "text": "Es una app de escritorio y Android en la que sueltas el material, cortas, añades subtítulos o locución y exportas sin marca de agua."
          }
        ],
        "items": [
          "Versión actual: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 27 de diciembre de 2026.",
          "Gratis bajo AGPL-3.0-or-later, sin plan de pago para usar la app.",
          "Subtítulos, voz sintética y eliminación de fondo se ejecutan en el dispositivo, según las guías.",
          "Editor: el repositorio nombra a Jareer Abdullah; la política de privacidad sitúa a Concat en Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en material publicado. PromptQuorum no ha ejecutado Concat: no evalúa la precisión de los subtítulos, la calidad de exportación ni la velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Concat",
        "content": "**Descárgalo de la web oficial o de GitHub y cuenta con un aviso en el primer arranque en Windows y Mac.**",
        "items": [
          "**Windows:** según la [guía de instalación](https://concatapp.com/guides/install), Concat aún no está registrado en Microsoft; elige Más información y Ejecutar de todas formas. Con Smart App Control activado, Windows puede bloquear el programa.",
          "**Mac:** si macOS lo bloquea, usa Abrir igualmente en Privacidad y seguridad. Para el mensaje de app “dañada” la guía ofrece un comando `xattr`; úsalo solo con descargas de fuentes oficiales.",
          "**iPhone y iPad:** no hay versión actual.",
          "**Sumas de verificación:** cada versión incluye un archivo SHA256SUMS; compara tu descarga antes de abrirla."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "¿Qué es Concat?",
        "content": [
          "**Concat es un editor con línea de tiempo, fotogramas clave, efectos, títulos, rampas de velocidad y exportación hasta 4K.** Apunta a vídeos cortos, tutoriales, grabaciones de pantalla y fragmentos de pódcast.",
          "Un servidor MCP integrado permite que agentes de IA editen con él y una API JSON-RPC sirve a scripts. La web aloja además un espacio para compartir con cuentas propias; el editor no pide ninguna."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga e instalación",
        "content": [
          "**Descarga desde la web o desde GitHub Releases, las únicas fuentes oficiales según el proyecto.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[concatapp.com](https://concatapp.com)"
          },
          {
            "Opción": "Windows x64",
            "Cómo obtenerlo": "Instalador `.exe` o `.msi`; sin versión ARM"
          },
          {
            "Opción": "macOS 12 o posterior",
            "Cómo obtenerlo": "Imagen de disco para Apple silicon o Intel"
          },
          {
            "Opción": "Linux x86_64 y ARM64",
            "Cómo obtenerlo": "AppImage, deb, rpm o paquete de Arch"
          },
          {
            "Opción": "Android 8.0 o posterior",
            "Cómo obtenerlo": "APK ARM64"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[concatapp.com/privacy](https://concatapp.com/privacy) (cubre la web, no el editor)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "La [guía de instalación](https://concatapp.com/guides/install) dice que la app de Android es más reciente que la de escritorio y está menos probada."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Concat",
        "content": [
          "**El orden sigue las guías de [instalación](https://concatapp.com/guides/install) y de [primera edición](https://concatapp.com/guides/first-edit).**"
        ],
        "numberedItems": [
          "Descarga el archivo para tu sistema desde concatapp.com o desde GitHub Releases.",
          "Instálalo y supera el aviso del primer arranque como se explica arriba.",
          "Pulsa New project y elige nombre, carpeta, formato, tamaño y fotogramas por segundo.",
          "Pulsa Import o arrastra tu material a la Library; con doble clic el clip pasa a la línea de tiempo.",
          "Para subtítulos, abre Settings y Transcriber, descarga un modelo, selecciona el clip y pulsa Generate Captions.",
          "Exporta en H.264, HEVC o AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware de Concat",
        "content": [
          "**Los datos proceden de los [requisitos del sistema](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**Mínimo:** procesador Intel o AMD de 64 bits en Windows, macOS 12 o posterior, Android 8 o posterior; 4 GB de RAM y 500 MB de disco.",
          "**Para editar con fluidez:** 16 GB de RAM (sobre todo en 4K) y 6 núcleos o más; macOS 13.4 o posterior.",
          "**Tarjeta gráfica:** no es necesaria; en Linux hay versiones para Intel, AMD y ARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Los modelos se descargan al usarlos por primera vez y no vienen en el instalador, según la [guía de modelos](https://concatapp.com/guides/offline-models).**"
        ],
        "columns": [
          "Aspecto",
          "Detalle"
        ],
        "rows": [
          {
            "Aspecto": "Subtítulos automáticos",
            "Detalle": "Tiny 78 MB, Base 148 MB o Small 488 MB, en inglés o multilingüe"
          },
          {
            "Aspecto": "Voz de estudio y clonación",
            "Detalle": "Unos 1,1 GB, en escritorio"
          },
          {
            "Aspecto": "Eliminar el fondo",
            "Detalle": "15 MB para personas, 179 MB para objetos, 40 MB el pincel"
          },
          {
            "Aspecto": "Enhance",
            "Detalle": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Vídeo corto con subtítulos.** Crea un proyecto 9:16, corta el clip, genera los subtítulos y elige un estilo.",
          "**Cortar por texto.** En la página Transcript selecciona palabras, pausas o muletillas y quítalas del vídeo.",
          "**Que edite un agente.** El servidor MCP integrado (`concat --mcp`) permite que agentes de IA manejen el editor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Concat se cierra enseguida o la ventana se ve mal.** Las [soluciones rápidas](https://concatapp.com/guides/report-a-problem) indican abrir “Concat (safe graphics)” en Windows y actualizar el controlador gráfico.",
          "**Generate Captions pide un modelo.** Descárgalo en Settings, Transcriber.",
          "**Buscar una versión para Windows ARM o iPhone.** La página de requisitos no ofrece ninguna actual.",
          "**Elegir el modelo de subtítulos más grande en un equipo modesto.** La guía dice que los mayores piden 16 GB de RAM."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas son las funciones que describen el README y las notas de versión.**"
        ],
        "items": [
          "**Subtítulos automáticos.** Creados en tu equipo, con estilos palabra por palabra.",
          "**Voz.** Aislamiento de voz y texto a voz local; en escritorio, clonación a partir de unos segundos de grabación.",
          "**Imagen.** Eliminación de fondo, croma, máscaras, estabilización y restauración hasta 2K.",
          "**Línea de tiempo.** Varias pistas y líneas, fotogramas clave y exportación en H.264, HEVC o AV1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El proyecto afirma que tu material no sale del dispositivo y que la edición funciona sin conexión.** Su [guía de modelos](https://concatapp.com/guides/offline-models) dice que no se sube nada: los modelos se descargan una vez desde los ajustes y luego funcionan sin red."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la declaración del proyecto. Clona solo voces para las que tengas permiso."
          }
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
            "Aplicación": "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Edición abierta gratis / Pro de pago",
            "Diferencia principal": "Editor construido en torno a un agente que edita por chat o MCP"
          },
          {
            "Aplicación": "[FableCut](/es/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador con servidor Node local",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Línea de tiempo ligera que agentes de IA manejan con un archivo de proyecto"
          },
          {
            "Aplicación": "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Convierte una indicación y tus clips en vídeos cortos sin montaje manual"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro usar Concat?",
            "a": "Su código es público bajo AGPL-3.0-or-later y las versiones incluyen un archivo SHA256SUMS. Como la app aún no está registrada en Microsoft ni en Apple, ambos sistemas avisan en el primer arranque; descárgala solo de concatapp.com o de la página de GitHub del proyecto."
          },
          {
            "q": "¿Puedo usar mis vídeos comercialmente?",
            "a": "La página de licencias dice que los vídeos que creas son tuyos con cualquier licencia."
          },
          {
            "q": "¿Puedo crear un producto cerrado sobre su código?",
            "a": "Una licencia gratuita lo cubre por debajo del límite de ingresos anuales que fija la página de licencias, con la mención «Powered By Concat»; por encima rige una comercial."
          },
          {
            "q": "¿Necesita tarjeta gráfica?",
            "a": "No. Los requisitos indican que la CPU puede dibujar la ventana y la vista previa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Concat es una buena opción gratuita si quieres subtítulos y voz en local dentro de un editor de línea de tiempo normal. Descárgalo de las fuentes oficiales, comprueba la suma y cuenta con un aviso al abrirlo por primera vez. Si tu equipo está administrado, usa Smart App Control o editas en un iPhone, elige otro."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[concatapp.com](https://concatapp.com) — página del producto, leída el 25 de diciembre de 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — plataformas, versiones sin firmar y requisitos",
          "[README de GitHub](https://github.com/jub0t/Concat#readme), [guía de modelos](https://concatapp.com/guides/offline-models), [guía de subtítulos](https://concatapp.com/guides/auto-captions) — funciones y uso de red",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — licencias y país del editor",
          "[Releases](https://github.com/jub0t/Concat/releases) — versión"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenChatCut Review](/es/power-local-llm/openchatcut-review) — editor manejado por un agente.",
          "[FableCut Review](/es/power-local-llm/fablecut-review) — editor en navegador para agentes.",
          "[Short Video Factory Review](/es/power-local-llm/short-video-factory-review) — vídeos cortos automatizados.",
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
    "title": "Análise do Concat: editor de vídeo com legendas locais",
    "seoTitle": "Análise do Concat: editor de vídeo com legendas locais",
    "intro": "O [Concat](https://concatapp.com) é um editor de vídeo grátis e de código aberto para Windows, macOS, Linux e Android, com recursos de legenda e voz que, segundo o desenvolvedor, rodam no seu aparelho. A versão 0.2.15, de 27 de dezembro de 2026, acrescenta a edição pela transcrição. Esta análise se baseia no site, nos guias, nas versões publicadas e no repositório.",
    "metaDescription": "Análise do Concat: editor de vídeo AGPL grátis com legendas criadas no seu computador, sem conta nem marca d’água. Download, segurança e requisitos.",
    "twitterDescription": "Análise do Concat: editor de vídeo AGPL grátis com legendas criadas no seu computador, sem conta nem marca d’água. Download, segurança e requisitos.",
    "audience": "Criadores que querem um editor gratuito com legendas e narração no próprio aparelho e conhecer antes os obstáculos da instalação.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat análise",
    "targetKeywords": [
      "concat análise",
      "concat editor de vídeo",
      "concatapp",
      "alternativa gratuita ao capcut",
      "editor de vídeo offline",
      "legendas automáticas locais",
      "baixar concat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**O Concat legenda seus vídeos no próprio computador: segundo o [guia de legendas automáticas](https://concatapp.com/guides/auto-captions), nada sai da máquina durante a transcrição.** O editor é grátis e de código aberto e, segundo o desenvolvedor, não tem marca d’água nem exige conta.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o Concat?",
        "answer": "As legendas automáticas são geradas no seu computador, segundo o [guia do desenvolvedor](https://concatapp.com/guides/auto-captions), e desde a versão 0.2.15 você corta o vídeo apagando palavras da transcrição. Sem marca d’água e sem conta.",
        "bullets": [
          "Windows x64, macOS 12 ou superior, Linux e Android.",
          "No mínimo 4 GB de RAM; não exige placa de vídeo.",
          "Todos os modelos opcionais ocupam cerca de 3,4 GB.",
          "Grátis sob AGPL-3.0-or-later."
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
        "label": "Antes de instalar o Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Concat?",
        "anchor": "what-is-concat"
      },
      {
        "label": "Download e instalação",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Concat",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware do Concat",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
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
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Leituras relacionadas",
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
            "text": "O Concat é um editor de vídeo multipista gratuito com legendas e voz locais integradas."
          },
          {
            "type": "plain-terms",
            "text": "É um app para desktop e Android em que você solta o material, corta, adiciona legendas ou narração e exporta sem marca d’água."
          }
        ],
        "items": [
          "Versão atual: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 27 de dezembro de 2026.",
          "Grátis sob AGPL-3.0-or-later, sem plano pago para usar o app.",
          "Legendas, voz sintética e remoção de fundo rodam no aparelho, segundo os guias.",
          "Responsável: o repositório cita Jareer Abdullah; a política de privacidade situa o Concat nos Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em material publicado. A PromptQuorum não executou o Concat, por isso não avalia a precisão das legendas, a exportação nem a velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Concat",
        "content": "**Baixe do site oficial ou do GitHub e espere um aviso na primeira abertura no Windows e no Mac.**",
        "items": [
          "**Windows:** segundo o [guia de instalação](https://concatapp.com/guides/install), o Concat ainda não está registrado na Microsoft; escolha Mais informações e Executar assim mesmo. Com o Smart App Control ativo, o Windows pode bloquear o programa.",
          "**Mac:** se o macOS bloquear, use Abrir Mesmo Assim em Privacidade e Segurança. Para a mensagem de app “danificado”, o guia traz um comando `xattr`; use só em downloads das fontes oficiais.",
          "**iPhone e iPad:** não há versão atual.",
          "**Somas de verificação:** as versões trazem um arquivo SHA256SUMS; compare o download antes de abrir."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "O que é o Concat?",
        "content": [
          "**O Concat é um editor com linha do tempo, keyframes, efeitos, títulos, rampas de velocidade e exportação em até 4K.** Mira vídeos curtos, tutoriais, gravações de tela e trechos de podcast.",
          "Um servidor MCP embutido permite que agentes de IA editem com ele, e uma API JSON-RPC atende scripts. O site ainda mantém um espaço de compartilhamento com contas próprias; o editor não pede nenhuma."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download e instalação",
        "content": [
          "**Baixe pelo site ou pelo GitHub Releases, as únicas fontes oficiais segundo o projeto.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[concatapp.com](https://concatapp.com)"
          },
          {
            "Opção": "Windows x64",
            "Como obter": "Instalador `.exe` ou `.msi`; sem versão ARM"
          },
          {
            "Opção": "macOS 12 ou posterior",
            "Como obter": "Imagem de disco para Apple silicon ou Intel"
          },
          {
            "Opção": "Linux x86_64 e ARM64",
            "Como obter": "AppImage, deb, rpm ou pacote Arch"
          },
          {
            "Opção": "Android 8.0 ou posterior",
            "Como obter": "APK ARM64"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[concatapp.com/privacy](https://concatapp.com/privacy) (cobre o site, não o editor)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "O [guia de instalação](https://concatapp.com/guides/install) diz que o app para Android é mais novo que o de computador e foi menos testado."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Concat",
        "content": [
          "**A ordem segue os guias de [instalação](https://concatapp.com/guides/install) e de [primeira edição](https://concatapp.com/guides/first-edit).**"
        ],
        "numberedItems": [
          "Baixe o arquivo do seu sistema em concatapp.com ou no GitHub Releases.",
          "Instale e passe pelo aviso da primeira abertura como descrito acima.",
          "Clique em New project e escolha nome, pasta, formato, tamanho e taxa de quadros.",
          "Clique em Import ou arraste o material para a Library; um duplo clique coloca o clipe na linha do tempo.",
          "Para legendas, abra Settings e Transcriber, baixe um modelo, selecione o clipe e clique em Generate Captions.",
          "Exporte em H.264, HEVC ou AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware do Concat",
        "content": [
          "**Os números vêm dos [requisitos de sistema](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**Mínimo:** processador Intel ou AMD de 64 bits no Windows, macOS 12 ou superior, Android 8 ou superior; 4 GB de RAM e 500 MB de disco.",
          "**Para editar com fluidez:** 16 GB de RAM (principalmente em 4K) e 6 núcleos ou mais; macOS 13.4 ou superior.",
          "**Placa de vídeo:** não é necessária; no Linux há versões para Intel, AMD e ARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Os modelos são baixados no primeiro uso e não vêm no instalador, segundo o [guia de modelos](https://concatapp.com/guides/offline-models).**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Legendas automáticas",
            "Detalhe": "Tiny 78 MB, Base 148 MB ou Small 488 MB, só inglês ou multilíngue"
          },
          {
            "Item": "Voz de estúdio e clonagem",
            "Detalhe": "Cerca de 1,1 GB, no computador"
          },
          {
            "Item": "Remoção de fundo",
            "Detalhe": "15 MB para pessoas, 179 MB para objetos, 40 MB o pincel"
          },
          {
            "Item": "Enhance",
            "Detalhe": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Vídeo curto legendado.** Crie um projeto 9:16, corte o clipe, gere as legendas e escolha um estilo.",
          "**Cortar pelo texto.** Na página Transcript, selecione palavras, pausas ou vícios de fala e remova-os do vídeo.",
          "**Deixar um agente editar.** O servidor MCP embutido (`concat --mcp`) permite que agentes de IA controlem o editor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**O Concat fecha logo ou a janela aparece embaralhada.** As [soluções rápidas](https://concatapp.com/guides/report-a-problem) mandam abrir “Concat (safe graphics)” no Windows e atualizar o driver de vídeo.",
          "**Generate Captions pede um modelo.** Baixe um em Settings, Transcriber.",
          "**Procurar versão para Windows ARM ou iPhone.** A página de requisitos não traz nenhuma atual.",
          "**Escolher o maior modelo de legendas em máquina modesta.** O guia diz que os maiores pedem 16 GB de RAM."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estes são os recursos descritos no README e nas notas de versão.**"
        ],
        "items": [
          "**Legendas automáticas.** Geradas no seu computador, com estilos palavra por palavra.",
          "**Voz.** Isolamento de voz e texto para fala local; no desktop, clonagem a partir de poucos segundos de gravação.",
          "**Imagem.** Remoção de fundo, chroma key, máscaras, estabilização e restauração até 2K.",
          "**Linha do tempo.** Várias faixas e timelines, keyframes e exportação em H.264, HEVC ou AV1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O projeto afirma que o material fica no aparelho e que a edição funciona offline.** O [guia de modelos](https://concatapp.com/guides/offline-models) diz que nada é enviado: os modelos são baixados uma vez nas configurações e depois funcionam sem rede."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Essa é a declaração do projeto. Clone apenas vozes que você tem permissão para copiar."
          }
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
            "Aplicativo": "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Edição aberta grátis / Pro paga",
            "Principal diferença": "Editor construído em torno de um agente que edita por chat ou MCP"
          },
          {
            "Aplicativo": "[FableCut](/pt/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador com servidor Node local",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Linha do tempo leve que agentes de IA controlam por um arquivo de projeto"
          },
          {
            "Aplicativo": "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Transforma um prompt e seus clipes em vídeos curtos, sem montagem manual"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Concat é seguro?",
            "a": "O código é público sob AGPL-3.0-or-later e as versões trazem um arquivo SHA256SUMS. Como o app ainda não está registrado na Microsoft nem na Apple, os dois sistemas avisam na primeira abertura; baixe somente de concatapp.com ou da página do projeto no GitHub."
          },
          {
            "q": "Posso usar meus vídeos comercialmente?",
            "a": "A página de licenças diz que os vídeos que você cria são seus em qualquer licença."
          },
          {
            "q": "Posso criar um produto fechado sobre o código?",
            "a": "Uma licença gratuita cobre isso abaixo do limite de receita anual indicado na página de licenças, com o crédito “Powered By Concat”; acima disso vale a comercial."
          },
          {
            "q": "Precisa de placa de vídeo?",
            "a": "Não. Os requisitos dizem que a CPU consegue desenhar a janela e a prévia."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Concat é uma boa opção grátis se você quer legendas e voz locais dentro de um editor de linha do tempo comum. Baixe das fontes oficiais, confira a soma e espere um aviso na primeira abertura. Em computador gerenciado, com Smart App Control ou no iPhone, escolha outro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[concatapp.com](https://concatapp.com) — página do produto, lida em 25 de dezembro de 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — plataformas, versões sem assinatura e requisitos",
          "[README no GitHub](https://github.com/jub0t/Concat#readme), [guia de modelos](https://concatapp.com/guides/offline-models), [guia de legendas](https://concatapp.com/guides/auto-captions) — recursos e uso de rede",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — licenças e país do responsável",
          "[Releases](https://github.com/jub0t/Concat/releases) — versão"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[OpenChatCut Review](/pt/power-local-llm/openchatcut-review) — editor controlado por agente.",
          "[FableCut Review](/pt/power-local-llm/fablecut-review) — editor no navegador para agentes.",
          "[Short Video Factory Review](/pt/power-local-llm/short-video-factory-review) — vídeos curtos automatizados.",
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
    "title": "Concatレビュー：字幕をローカル生成する動画編集",
    "seoTitle": "Concatレビュー：字幕をローカル生成する動画編集",
    "intro": "[Concat](https://concatapp.com)はWindows、macOS、Linux、Android向けの無料でオープンソースの動画編集ソフトで、開発者によると字幕と音声の機能は端末上で動きます。2026年12月27日の0.2.15では文字起こしからの編集が加わりました。本レビューは公式サイト、ガイド、リリース、リポジトリに基づきます。",
    "metaDescription": "Concatレビュー：字幕を自分のパソコンで生成する無料（AGPL）の動画編集ソフト。アカウントも透かしも不要。入手先、安全性、設定手順、要件を紹介。",
    "twitterDescription": "Concatレビュー：字幕を自分のパソコンで生成する無料（AGPL）の動画編集ソフト。アカウントも透かしも不要。入手先、安全性、設定手順、要件を紹介。",
    "audience": "端末上で字幕やナレーションが作れる無料の編集ソフトを探していて、導入時の注意点を先に知りたい制作者の方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat レビュー",
    "targetKeywords": [
      "concat レビュー",
      "concat 動画編集",
      "concatapp",
      "capcut 代替 無料",
      "オフライン 動画編集",
      "ローカル 自動字幕",
      "concat ダウンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concatは自分のパソコン上で動画に字幕を付けられます。[自動字幕の案内](https://concatapp.com/guides/auto-captions)によると、文字起こし中に何も外部へ送られません。** 無料でオープンソースの編集ソフトで、開発者によると透かしもアカウントもありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Concatを試す価値はどこにありますか？",
        "answer": "[開発者の案内](https://concatapp.com/guides/auto-captions)によると自動字幕はパソコン内で生成されます。0.2.15からは文字起こしの単語を削除して動画をカットできます。透かしもアカウントもありません。",
        "bullets": [
          "Windows x64、macOS 12以降、Linux、Android。",
          "RAMは最低4 GB、グラフィックカードは不要。",
          "任意のモデルをすべて入れると約3.4 GBです。",
          "AGPL-3.0-or-laterで無料です。"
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
        "label": "Concatを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Concatとは",
        "anchor": "what-is-concat"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Concatの設定手順",
        "anchor": "setup"
      },
      {
        "label": "Concatの動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "Concatはローカルの字幕・音声機能を備えた無料のマルチトラック動画編集ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "デスクトップとAndroidのアプリで、素材を読み込んでカットし、字幕やナレーションを付けて透かしなしで書き出せます。"
          }
        ],
        "items": [
          "最新版：[0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15)（2026年12月27日）。",
          "AGPL-3.0-or-laterで無料。アプリ利用に有料プランはありません。",
          "字幕、音声合成、背景除去は端末内で動くと各ガイドは説明しています。",
          "公開者：リポジトリはJareer Abdullah氏を挙げ、プライバシーポリシーはConcatの所在地を米国としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づきます。PromptQuorumはConcatを実行していないため、字幕の精度、書き出し品質、速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Concatを導入する前に",
        "content": "**公式サイトかGitHubから入手してください。WindowsとMacでは初回起動時に警告が出ます。**",
        "items": [
          "**Windows：**[インストール案内](https://concatapp.com/guides/install)によるとConcatはまだMicrosoftに登録されていません。「詳細情報」から「実行」を選びます。Smart App Controlが有効だと完全にブロックされる場合があります。",
          "**Mac：**ブロックされたら「プライバシーとセキュリティ」の「このまま開く」を使います。「壊れている」と表示される場合の`xattr`コマンドも案内にありますが、公式の配布元のファイルにだけ使ってください。",
          "**iPhone・iPad：**現行版はありません。",
          "**チェックサム：**各リリースにSHA256SUMSがあります。開く前に照合してください。"
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "Concatとは",
        "content": [
          "**Concatはキーフレーム、エフェクト、テロップ、速度カーブ、4K書き出しに対応するタイムライン型の編集ソフトです。**ショート動画、解説、画面録画、ポッドキャストの切り抜きを想定しています。",
          "内蔵のMCPサーバーでAIエージェントが編集でき、スクリプト用のJSON-RPC APIもあります。公式サイトにはアカウント制の共有ハブもありますが、編集ソフト自体には不要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**プロジェクトが公式とする入手先は、公式サイトとGitHub Releasesだけです。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[concatapp.com](https://concatapp.com)"
          },
          {
            "項目": "Windows x64",
            "入手方法": "`.exe`または`.msi`、ARM版なし"
          },
          {
            "項目": "macOS 12以降",
            "入手方法": "Apple siliconまたはIntel向けディスクイメージ"
          },
          {
            "項目": "Linux x86_64・ARM64",
            "入手方法": "AppImage、deb、rpm、Archパッケージ"
          },
          {
            "項目": "Android 8.0以降",
            "入手方法": "ARM64版APK"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[concatapp.com/privacy](https://concatapp.com/privacy)（対象はサイトのハブで編集ソフトではありません）"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "[インストール案内](https://concatapp.com/guides/install)によると、Android版はデスクトップ版より新しく、検証が少ないとされています。"
      },
      "setup": {
        "id": "setup",
        "title": "Concatの設定手順",
        "content": [
          "**順番は[インストール](https://concatapp.com/guides/install)と[最初の編集](https://concatapp.com/guides/first-edit)の案内に沿っています。**"
        ],
        "numberedItems": [
          "concatapp.comかGitHub Releasesから自分のOS向けのファイルを入手します。",
          "インストールし、上記の方法で初回起動の警告を通過します。",
          "New projectを押し、名前、保存先、画面比率、サイズ、フレームレートを選びます。",
          "Importを押すかLibraryへ素材をドラッグし、ダブルクリックでタイムラインに置きます。",
          "字幕はSettingsのTranscriberでモデルを入れ、クリップを選んでGenerate Captionsを押します。",
          "H.264、HEVC、AV1で書き出します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Concatの動作要件",
        "content": [
          "**数値は[動作要件](https://concatapp.com/guides/system-requirements)によります。**"
        ],
        "items": [
          "**最低：**Windowsは64ビットのIntelかAMD、macOS 12以降、Android 8以降。RAM 4 GB、空き容量500 MB。",
          "**快適な編集：**RAM 16 GB（特に4K）、6コア以上、macOS 13.4以降。",
          "**グラフィックカード：**不要。Linux版はIntel、AMD、ARMに対応します。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**[モデルの案内](https://concatapp.com/guides/offline-models)によると、モデルは初回利用時にダウンロードし、インストーラーには含まれません。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "自動字幕",
            "内容": "Tiny 78 MB、Base 148 MB、Small 488 MB（英語専用と多言語版）"
          },
          {
            "項目": "スタジオ音声と声の複製",
            "内容": "約1.1 GB（デスクトップ）"
          },
          {
            "項目": "背景除去",
            "内容": "人物15 MB、物体179 MB、ブラシ40 MB"
          },
          {
            "項目": "Enhance",
            "内容": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**字幕付きショート動画。**9:16のプロジェクトを作り、カットして字幕を生成し、スタイルを選びます。",
          "**テキストで編集。**Transcriptページで単語、間、言いよどみを選んで動画から削除します。",
          "**エージェントに任せる。**内蔵MCPサーバー（`concat --mcp`）でAIエージェントが操作できます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**すぐ終了する、画面が乱れる。**[簡単な対処法](https://concatapp.com/guides/report-a-problem)は、Windowsで「Concat (safe graphics)」を起動し、グラフィックドライバーを更新するよう案内しています。",
          "**Generate Captionsでモデルを求められる。**SettingsのTranscriberでダウンロードします。",
          "**Windows on ARMやiPhone版を探す。**要件ページに現行版はありません。",
          "**非力なPCで最大の字幕モデルを選ぶ。**案内では大きいモデルは16 GBのRAMが必要とされています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**READMEとリリースノートが説明する機能です。**"
        ],
        "items": [
          "**自動字幕。**端末上で生成し、単語ごとに動く字幕スタイルを選べます。",
          "**音声。**ボーカル分離とローカル読み上げ。デスクトップでは数秒の録音から声を複製できます。",
          "**映像。**背景除去、クロマキー、マスク、手ぶれ補正、2Kまでの修復。",
          "**タイムライン。**複数トラックと複数タイムライン、キーフレーム、H.264・HEVC・AV1書き出し。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトは、素材は端末内にとどまり、編集はオフラインで動くと述べています。**[モデルの案内](https://concatapp.com/guides/offline-models)によると何もアップロードされず、モデルは設定から一度ダウンロードすればネットワークなしで動きます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明です。声の複製は許可を得た声だけに使ってください。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応プラットフォーム": "Windows、Mac、Linux",
            "価格・ライセンス": "オープン版は無料 / Proは有料",
            "主な違い": "チャットやMCPで編集するエージェント中心の編集ソフト"
          },
          {
            "アプリ": "[FableCut](/ja/power-local-llm/fablecut-review)",
            "対応プラットフォーム": "ローカルNodeサーバーとブラウザ",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "AIエージェントが1つのプロジェクトファイルで操作する軽量タイムライン"
          },
          {
            "アプリ": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "手作業の編集ではなく指示と素材からショート動画を生成"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Concatは安全ですか？",
            "a": "コードはAGPL-3.0-or-laterで公開され、リリースにはSHA256SUMSが付きます。MicrosoftとAppleにまだ登録されていないため、初回起動時に両OSが警告します。concatapp.comかプロジェクトのGitHubからのみ入手してください。"
          },
          {
            "q": "作った動画を商用利用できますか？",
            "a": "ライセンスのページは、どのライセンスでも制作した動画は利用者のものとしています。"
          },
          {
            "q": "コードを使って非公開の製品を作れますか？",
            "a": "年間収益がライセンスのページに記載の上限未満なら無料ライセンス（「Powered By Concat」の表記が必要）、超える場合は商用ライセンスです。"
          },
          {
            "q": "グラフィックカードは必要ですか？",
            "a": "不要です。動作要件では画面とプレビューをCPUで描画できるとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "通常のタイムライン編集で、字幕や音声機能をローカルで使いたいならConcatは良い無料の選択肢です。公式の配布元から入手し、チェックサムを確認してください。初回起動時の警告は想定しておきます。管理されたPC、Smart App Control有効のPC、iPhoneでの編集には別のソフトが向いています。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[concatapp.com](https://concatapp.com) — 製品ページ（2026年12月25日閲覧）",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — 対応環境、未署名の配布版、動作要件",
          "[GitHubのREADME](https://github.com/jub0t/Concat#readme)、[モデルの案内](https://concatapp.com/guides/offline-models)、[字幕の案内](https://concatapp.com/guides/auto-captions) — 機能とネットワーク動作",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — ライセンスと提供者の所在国",
          "[Releases](https://github.com/jub0t/Concat/releases) — バージョン"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenChatCut Review](/ja/power-local-llm/openchatcut-review) — エージェントで操作する編集ソフト。",
          "[FableCut Review](/ja/power-local-llm/fablecut-review) — AIエージェント向けのブラウザ編集ソフト。",
          "[Short Video Factory Review](/ja/power-local-llm/short-video-factory-review) — ショート動画の自動生成。",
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
    "title": "Concat 评测：本地生成字幕的免费剪辑软件",
    "seoTitle": "Concat 评测：本地生成字幕的免费剪辑软件",
    "intro": "[Concat](https://concatapp.com) 是一款适用于 Windows、macOS、Linux 和 Android 的免费开源视频编辑器，开发者称其字幕和语音功能在设备上运行。2026年12月27日发布的 0.2.15 版新增按文字稿剪辑。本评测依据官网、指南、发布记录和代码仓库。",
    "metaDescription": "Concat 评测：在自己电脑上生成字幕的免费（AGPL）视频剪辑软件，无需账号，无水印。本文介绍下载渠道、安全性、安装步骤和硬件要求。",
    "twitterDescription": "Concat 评测：在自己电脑上生成字幕的免费（AGPL）视频剪辑软件，无需账号，无水印。本文介绍下载渠道、安全性、安装步骤和硬件要求。",
    "audience": "想在自己设备上免费制作字幕和配音、并希望先了解安装障碍的内容创作者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat 评测",
    "targetKeywords": [
      "concat 评测",
      "concat 视频剪辑",
      "concatapp",
      "剪映替代 免费",
      "离线视频剪辑",
      "本地自动字幕",
      "concat 下载"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat 可以在你自己的电脑上给视频加字幕：据[自动字幕指南](https://concatapp.com/guides/auto-captions)，转写过程中任何内容都不会离开电脑。** 这款编辑器免费开源，开发者称没有水印，也无需账号。",
    "quickAnswerTop": {
      "zh": {
        "question": "Concat 值得一试的理由是什么？",
        "answer": "据[开发者指南](https://concatapp.com/guides/auto-captions)，自动字幕在你的电脑上生成；自 0.2.15 版起，删除文字稿中的词语即可剪掉对应画面。没有水印，也不需要账号。",
        "bullets": [
          "支持 Windows x64、macOS 12 及以上、Linux 和 Android。",
          "最低 4 GB 内存，无需独立显卡。",
          "全部可选模型合计约 3.4 GB。",
          "按 AGPL-3.0-or-later 免费使用。"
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
        "label": "安装 Concat 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Concat 是什么",
        "anchor": "what-is-concat"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Concat",
        "anchor": "setup"
      },
      {
        "label": "Concat 硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "label": "信息来源",
        "anchor": "sources"
      },
      {
        "label": "延伸阅读",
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
            "text": "Concat 是一款内置本地字幕和语音工具的免费多轨视频剪辑软件。"
          },
          {
            "type": "plain-terms",
            "text": "它有桌面版和 Android 版：拖入素材、剪切、加字幕或配音，然后无水印导出。"
          }
        ],
        "items": [
          "当前版本：[0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15)，2026年12月27日。",
          "按 AGPL-3.0-or-later 免费，使用应用没有付费档。",
          "据各指南，字幕、语音合成和背景移除都在设备上运行。",
          "发布者：代码仓库列出 Jareer Abdullah；隐私政策称 Concat 位于美国。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据公开资料。PromptQuorum 没有运行过 Concat，因此不评价字幕准确度、导出画质或速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Concat 之前",
        "content": "**请从官网或 GitHub 下载；Windows 和 Mac 首次启动时会出现警告。**",
        "items": [
          "**Windows：**据[安装指南](https://concatapp.com/guides/install)，Concat 尚未在微软注册，请点“更多信息”再点“仍要运行”。若开启了 Smart App Control，Windows 可能直接阻止。",
          "**Mac：**若被 macOS 拦截，请在“隐私与安全性”中点“仍要打开”。对于“已损坏”提示，指南给出了 `xattr` 命令；仅用于官方渠道下载的文件。",
          "**iPhone 和 iPad：**目前没有可用版本。",
          "**校验和：**每个版本附带 SHA256SUMS 文件，打开前请先核对。"
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "Concat 是什么",
        "content": [
          "**Concat 是时间线剪辑软件，支持关键帧、特效、标题、变速曲线和最高 4K 导出。**适合短视频、教程、录屏和播客片段。",
          "内置 MCP 服务器可让 AI 智能体用它剪辑，另有供脚本使用的 JSON-RPC API。官网还有一个需要账号的分享社区，但剪辑软件本身不需要。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**项目表示，官方来源只有官网和 GitHub Releases。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[concatapp.com](https://concatapp.com)"
          },
          {
            "项目": "Windows x64",
            "获取方式": "`.exe` 安装程序或 `.msi`，无 ARM 版"
          },
          {
            "项目": "macOS 12 及以上",
            "获取方式": "Apple 芯片或 Intel 磁盘映像"
          },
          {
            "项目": "Linux x86_64 与 ARM64",
            "获取方式": "AppImage、deb、rpm 或 Arch 软件包"
          },
          {
            "项目": "Android 8.0 及以上",
            "获取方式": "ARM64 APK"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[concatapp.com/privacy](https://concatapp.com/privacy)（适用于网站社区，不是剪辑软件）"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "[安装指南](https://concatapp.com/guides/install)称 Android 版比桌面版新，经过的测试较少。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Concat",
        "content": [
          "**顺序依照[安装指南](https://concatapp.com/guides/install)和[首次剪辑指南](https://concatapp.com/guides/first-edit)。**"
        ],
        "numberedItems": [
          "从 concatapp.com 或 GitHub Releases 下载对应系统的文件。",
          "安装，并按上文方法通过首次启动警告。",
          "点击 New project，选择名称、文件夹、画面比例、尺寸和帧率。",
          "点击 Import 或把素材拖入 Library，双击片段即可放上时间线。",
          "加字幕：在 Settings 的 Transcriber 下载模型，选中片段后点击 Generate Captions。",
          "以 H.264、HEVC 或 AV1 导出。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Concat 硬件要求",
        "content": [
          "**数据来自[系统要求](https://concatapp.com/guides/system-requirements)。**"
        ],
        "items": [
          "**最低要求：**Windows 需 64 位 Intel 或 AMD 处理器，macOS 12 及以上，Android 8 及以上；4 GB 内存、500 MB 磁盘空间。",
          "**流畅剪辑：**16 GB 内存（尤其 4K）、6 核及以上，macOS 13.4 及以上。",
          "**显卡：**不需要；Linux 版支持 Intel、AMD 和 ARM。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据[模型指南](https://concatapp.com/guides/offline-models)，模型在首次使用时下载，安装包不内置。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "自动字幕",
            "说明": "Tiny 78 MB、Base 148 MB 或 Small 488 MB，分英语版和多语言版"
          },
          {
            "项目": "棚录语音和声音克隆",
            "说明": "约 1.1 GB，桌面端"
          },
          {
            "项目": "背景移除",
            "说明": "人物 15 MB，物体 179 MB，画笔 40 MB"
          },
          {
            "项目": "Enhance",
            "说明": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**带字幕的短视频。**新建 9:16 项目，剪辑后生成字幕并选择样式。",
          "**按文字剪辑。**在 Transcript 页面选中词语、停顿或口头语，从视频中删除。",
          "**让智能体来剪。**内置 MCP 服务器（`concat --mcp`）可让 AI 智能体操作编辑器。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**启动即退出或窗口显示异常。**[快速修复](https://concatapp.com/guides/report-a-problem)建议在 Windows 上启动“Concat (safe graphics)”并更新显卡驱动。",
          "**Generate Captions 要求先下载模型。**到 Settings 的 Transcriber 下载。",
          "**寻找 Windows ARM 或 iPhone 版本。**系统要求页没有现行版本。",
          "**在低配电脑上选最大的字幕模型。**模型指南称较大的模型需要 16 GB 内存。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下是 README 和版本说明介绍的功能。**"
        ],
        "items": [
          "**自动字幕。**在本机生成，支持逐词呈现的字幕样式。",
          "**语音。**人声分离和本地文字转语音；桌面版可用几秒录音克隆声音。",
          "**画面。**去背景、色度键、蒙版、防抖和最高 2K 的画质修复。",
          "**时间线。**多轨道与多时间线、关键帧，导出 H.264、HEVC 或 AV1。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称素材保留在你的设备上，剪辑可离线进行。**其[模型指南](https://concatapp.com/guides/offline-models)表示不会上传任何内容：模型在设置中下载一次后即可离线使用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说法。声音克隆只应用于你获得许可的声音。"
          }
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
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "开源版免费 / Pro 付费",
            "主要区别": "以智能体为核心，可用对话或 MCP 剪辑"
          },
          {
            "应用": "[FableCut](/zh/power-local-llm/fablecut-review)",
            "平台": "本地 Node 服务器加浏览器",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "轻量时间线，AI 智能体通过一个项目文件操控"
          },
          {
            "应用": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "根据提示词和素材生成短视频，而非手动剪辑"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Concat 安全吗？",
            "a": "代码按 AGPL-3.0-or-later 公开，发布版附带 SHA256SUMS 文件。由于应用尚未在微软和苹果注册，两个系统首次启动时都会警告；请只从 concatapp.com 或项目的 GitHub 页面下载。"
          },
          {
            "q": "做出的视频能商用吗？",
            "a": "许可说明页称，在任何许可下你制作的视频都归你所有。"
          },
          {
            "q": "能基于其代码做闭源产品吗？",
            "a": "年收入低于许可说明页所列上限时可用免费许可（需标注“Powered By Concat”），超过则需商业许可。"
          },
          {
            "q": "需要显卡吗？",
            "a": "不需要。系统要求写明 CPU 即可绘制界面和预览。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在常规时间线编辑器里使用本地字幕和语音功能，Concat 是不错的免费选择。请从官方渠道下载、核对校验和，并做好首次启动出现警告的准备。受管理的电脑、开启 Smart App Control 的电脑或在 iPhone 上剪辑，请选其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "信息来源",
        "items": [
          "[concatapp.com](https://concatapp.com) — 产品页，2026 年 12 月 25 日读取",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — 平台、未签名安装包与系统要求",
          "[GitHub README](https://github.com/jub0t/Concat#readme)、[模型指南](https://concatapp.com/guides/offline-models)、[字幕指南](https://concatapp.com/guides/auto-captions) — 功能与网络行为",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — 许可与提供方所在国",
          "[Releases](https://github.com/jub0t/Concat/releases) — 版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenChatCut Review](/zh/power-local-llm/openchatcut-review) — 智能体驱动的剪辑软件。",
          "[FableCut Review](/zh/power-local-llm/fablecut-review) — 面向 AI 智能体的浏览器剪辑器。",
          "[Short Video Factory Review](/zh/power-local-llm/short-video-factory-review) — 自动生成短视频。",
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
    "title": "مراجعة Concat: محرر فيديو بترجمة نصية محلية",
    "seoTitle": "مراجعة Concat: محرر فيديو بترجمة نصية محلية",
    "intro": "[Concat](https://concatapp.com) محرر فيديو مجاني مفتوح المصدر لأنظمة Windows وmacOS وLinux وAndroid، مع أدوات للترجمة النصية والصوت تعمل على جهازك وفق مطوّره. يضيف الإصدار 0.2.15 بتاريخ 27 ديسمبر 2026 المونتاج عبر النص المفرّغ. تستند هذه المراجعة إلى الموقع والأدلة والإصدارات والمستودع.",
    "metaDescription": "مراجعة Concat: محرر فيديو مجاني بترخيص AGPL ينشئ الترجمة النصية على حاسوبك، دون حساب أو علامة مائية. التنزيل والأمان والإعداد والمتطلبات.",
    "twitterDescription": "مراجعة Concat: محرر فيديو مجاني بترخيص AGPL ينشئ الترجمة النصية على حاسوبك، دون حساب أو علامة مائية. التنزيل والأمان والإعداد والمتطلبات.",
    "audience": "صانعو المحتوى الذين يريدون محررًا مجانيًا بترجمة وتعليق صوتي على أجهزتهم ويريدون معرفة عقبات التثبيت أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة concat",
    "targetKeywords": [
      "مراجعة concat",
      "محرر فيديو concat",
      "concatapp",
      "بديل مجاني لـ capcut",
      "مونتاج فيديو دون إنترنت",
      "ترجمة تلقائية محلية",
      "تنزيل concat"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**يضيف Concat الترجمة النصية إلى مقاطعك على جهازك: وفق [دليل الترجمة التلقائية](https://concatapp.com/guides/auto-captions) لا يغادر أي شيء حاسوبك أثناء التفريغ.** المحرر مجاني ومفتوح المصدر، ويقول المطوّر إنه بلا علامة مائية ولا يتطلب حسابًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل Concat جديرًا بالتجربة؟",
        "answer": "تُنشأ الترجمة التلقائية على حاسوبك وفق [دليل المطوّر](https://concatapp.com/guides/auto-captions)، ومنذ الإصدار 0.2.15 يمكنك قص الفيديو بحذف كلمات من نصه المفرّغ. بلا علامة مائية ولا حساب.",
        "bullets": [
          "Windows x64 وmacOS 12 أو أحدث وLinux وAndroid.",
          "4 غيغابايت ذاكرة على الأقل دون حاجة إلى بطاقة رسوميات.",
          "كل النماذج الاختيارية تشغل نحو 3.4 غيغابايت.",
          "مجاني بترخيص AGPL-3.0-or-later."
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
        "label": "قبل تثبيت Concat",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Concat؟",
        "anchor": "what-is-concat"
      },
      {
        "label": "التنزيل والتثبيت",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد Concat",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد لتشغيل Concat",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Concat محرر فيديو مجاني متعدد المسارات مع أدوات ترجمة وصوت محلية مدمجة."
          },
          {
            "type": "plain-terms",
            "text": "تطبيق لسطح المكتب وAndroid تضيف إليه المقاطع فتقصّها وتضيف ترجمة أو تعليقًا صوتيًا ثم تصدّر دون علامة مائية."
          }
        ],
        "items": [
          "الإصدار الحالي: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15)، 27 ديسمبر 2026.",
          "مجاني بترخيص AGPL-3.0-or-later دون باقة مدفوعة لاستخدام التطبيق.",
          "الترجمة النصية وتحويل النص إلى كلام وإزالة الخلفية تعمل على الجهاز وفق الأدلة.",
          "الناشر: يذكر المستودع Jareer Abdullah، وتقول سياسة الخصوصية إن مقر Concat في الولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند هذا إلى مواد منشورة فقط. لم يشغّل PromptQuorum محرر Concat، لذا لا يقيّم دقة الترجمة ولا جودة التصدير ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Concat",
        "content": "**نزّله من الموقع الرسمي أو GitHub وتوقّع تحذيرًا عند التشغيل الأول على Windows وMac.**",
        "items": [
          "**Windows:** وفق [دليل التثبيت](https://concatapp.com/guides/install) لم يُسجَّل Concat لدى Microsoft بعد؛ اختر «مزيد من المعلومات» ثم «التشغيل على أي حال». مع تفعيل Smart App Control قد يحظر Windows البرنامج كليًا.",
          "**Mac:** إن حظره macOS فاستخدم «فتح على أي حال» في الخصوصية والأمن. ولرسالة «تالف» يعطي الدليل أمر `xattr`؛ استعمله فقط مع ملفات من المصادر الرسمية.",
          "**iPhone وiPad:** لا يوجد إصدار حالي.",
          "**المجاميع الاختبارية:** تتضمن الإصدارات ملف SHA256SUMS، فقارن تنزيلك قبل فتحه."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "ما هو Concat؟",
        "content": [
          "**Concat محرر بخط زمني يدعم الإطارات المفتاحية والمؤثرات والعناوين وتغيير السرعة والتصدير حتى 4K.** يستهدف الفيديوهات القصيرة والشروحات وتسجيلات الشاشة ومقاطع البودكاست.",
          "يتيح خادم MCP مدمج لوكلاء الذكاء الاصطناعي التحرير به، وتخدم واجهة JSON-RPC النصوص البرمجية. ويستضيف الموقع مساحة مشاركة بحسابات خاصة، أما المحرر فلا يحتاج إلى حساب."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل والتثبيت",
        "content": [
          "**نزّل من الموقع أو من GitHub Releases، وهما المصدران الرسميان الوحيدان بحسب المشروع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[concatapp.com](https://concatapp.com)"
          },
          {
            "الخيار": "Windows x64",
            "طريقة الحصول عليه": "مثبّت `.exe` أو `.msi` ولا نسخة ARM"
          },
          {
            "الخيار": "macOS 12 فأحدث",
            "طريقة الحصول عليه": "صورة قرص لمعالجات Apple silicon أو Intel"
          },
          {
            "الخيار": "Linux x86_64 وARM64",
            "طريقة الحصول عليه": "AppImage أو deb أو rpm أو حزمة Arch"
          },
          {
            "الخيار": "Android 8.0 فأحدث",
            "طريقة الحصول عليه": "ملف APK لمعالجات ARM64"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[concatapp.com/privacy](https://concatapp.com/privacy) (تخص مساحة الموقع لا المحرر)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "يقول [دليل التثبيت](https://concatapp.com/guides/install) إن تطبيق Android أحدث من نسخة الحاسوب وخضع لاختبار أقل."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Concat",
        "content": [
          "**الترتيب مأخوذ من دليلي [التثبيت](https://concatapp.com/guides/install) و[المونتاج الأول](https://concatapp.com/guides/first-edit).**"
        ],
        "numberedItems": [
          "نزّل ملف نظامك من concatapp.com أو من GitHub Releases.",
          "ثبّته وتجاوز تحذير التشغيل الأول كما ورد أعلاه.",
          "انقر New project واختر الاسم والمجلد وشكل الإطار والحجم ومعدل الإطارات.",
          "انقر Import أو اسحب مقاطعك إلى Library، والنقر المزدوج يضع المقطع على الخط الزمني.",
          "للترجمة النصية افتح Settings ثم Transcriber ونزّل نموذجًا وحدّد المقطع وانقر Generate Captions.",
          "صدّر بصيغة H.264 أو HEVC أو AV1."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد لتشغيل Concat",
        "content": [
          "**الأرقام مأخوذة من [متطلبات النظام](https://concatapp.com/guides/system-requirements).**"
        ],
        "items": [
          "**الحد الأدنى:** معالج Intel أو AMD بمعمارية 64 بت على Windows، وmacOS 12 أو أحدث، وAndroid 8 أو أحدث؛ و4 غيغابايت ذاكرة و500 ميغابايت تخزين.",
          "**لعمل سلس:** 16 غيغابايت ذاكرة (خصوصًا لدقة 4K) و6 أنوية أو أكثر، وmacOS 13.4 أو أحدث.",
          "**بطاقة الرسوميات:** غير ضرورية، وتدعم نسخ Linux معالجات Intel وAMD وARM."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تُنزَّل النماذج عند أول استخدام ولا تأتي ضمن المثبّت وفق [دليل النماذج](https://concatapp.com/guides/offline-models).**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الترجمة التلقائية",
            "التفاصيل": "Tiny بحجم 78 ميغابايت أو Base 148 أو Small 488، بالإنجليزية أو متعددة اللغات"
          },
          {
            "البند": "صوت الاستوديو واستنساخ الصوت",
            "التفاصيل": "نحو 1.1 غيغابايت على الحاسوب"
          },
          {
            "البند": "إزالة الخلفية",
            "التفاصيل": "15 ميغابايت للأشخاص و179 للأشياء و40 للفرشاة"
          },
          {
            "البند": "Enhance",
            "التفاصيل": "5 ميغابايت"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**مقطع قصير بترجمة.** أنشئ مشروعًا بنسبة 9:16 وقص المقطع وأنشئ الترجمة واختر نمطًا.",
          "**المونتاج بالنص.** في صفحة Transcript حدّد كلمات أو وقفات أو حشوًا واحذفها من الفيديو.",
          "**دع وكيلًا يحرر.** يتيح خادم MCP المدمج (`concat --mcp`) لوكلاء الذكاء الاصطناعي التحكم بالمحرر."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**يُغلق Concat فورًا أو تظهر النافذة مشوّهة.** توصي [الحلول السريعة](https://concatapp.com/guides/report-a-problem) بتشغيل «Concat (safe graphics)» على Windows وتحديث تعريف الرسوميات.",
          "**يطلب Generate Captions نموذجًا.** نزّله من Settings ثم Transcriber.",
          "**البحث عن نسخة لـ Windows ARM أو iPhone.** لا تذكر صفحة المتطلبات إصدارًا حاليًا.",
          "**اختيار أكبر نموذج ترجمة على جهاز متواضع.** يقول الدليل إن النماذج الأكبر تحتاج 16 غيغابايت ذاكرة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه هي الميزات التي يصفها ملف README وملاحظات الإصدار.**"
        ],
        "items": [
          "**ترجمة تلقائية.** تُنشأ على جهازك مع أنماط تظهر كلمة بكلمة.",
          "**الصوت.** عزل الصوت وتحويل النص إلى كلام محليًا، ونسخ الأصوات من ثوانٍ مسجلة على سطح المكتب.",
          "**الصورة.** إزالة الخلفية ومفتاح الكروما والأقنعة والتثبيت والترميم حتى 2K.",
          "**الخط الزمني.** مسارات وخطوط زمنية متعددة وإطارات مفتاحية وتصدير H.264 أو HEVC أو AV1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المشروع إن مقاطعك تبقى على جهازك وإن المونتاج يعمل دون اتصال.** ويذكر [دليل النماذج](https://concatapp.com/guides/offline-models) أنه لا يُرفع شيء: تُنزَّل النماذج مرة من الإعدادات ثم تعمل بلا شبكة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا ما يقوله المشروع. لا تستنسخ إلا أصواتًا لديك إذن بنسخها."
          }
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
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "نسخة مفتوحة مجانية / Pro مدفوعة",
            "الفرق الرئيسي": "محرر يتمحور حول وكيل يحرر بالمحادثة أو MCP"
          },
          {
            "التطبيق": "[FableCut](/ar/power-local-llm/fablecut-review)",
            "المنصات": "متصفح مع خادم Node محلي",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "خط زمني خفيف يتحكم فيه الوكلاء عبر ملف مشروع واحد"
          },
          {
            "التطبيق": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "يحوّل الطلب ومقاطعك إلى فيديوهات قصيرة بدل المونتاج اليدوي"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Concat آمن؟",
            "a": "شيفرته منشورة بترخيص AGPL-3.0-or-later، وتأتي الإصدارات بملف SHA256SUMS. ولأنه غير مسجّل بعد لدى Microsoft وApple يحذّر النظامان عند أول تشغيل؛ فلا تنزّله إلا من concatapp.com أو صفحة المشروع على GitHub."
          },
          {
            "q": "هل يمكنني استخدام فيديوهاتي تجاريًا؟",
            "a": "تقول صفحة التراخيص إن الفيديوهات التي تنشئها ملكك تحت أي رخصة."
          },
          {
            "q": "هل يمكن بناء منتج مغلق على شيفرته؟",
            "a": "تغطي ذلك رخصة مجانية ما دام الدخل السنوي أقل من الحد المذكور في صفحة التراخيص مع إظهار عبارة “Powered By Concat”، وفوقه تلزم رخصة تجارية."
          },
          {
            "q": "هل يحتاج إلى كرت شاشة؟",
            "a": "لا. تذكر المتطلبات أن المعالج المركزي يستطيع رسم النافذة والمعاينة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Concat خيار مجاني جيد إن أردت ترجمة نصية وأدوات صوت محلية داخل محرر بخط زمني معتاد. نزّله من المصادر الرسمية وتحقق من المجموع الاختباري وتوقّع تحذيرًا عند أول تشغيل. أما مع حاسوب مُدار أو Smart App Control أو المونتاج على iPhone فاختر أداة أخرى."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[concatapp.com](https://concatapp.com) — صفحة المنتج، قُرئت في 25 ديسمبر 2026",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — المنصات والنسخ غير الموقّعة والمتطلبات",
          "[ملف README على GitHub](https://github.com/jub0t/Concat#readme) و[دليل النماذج](https://concatapp.com/guides/offline-models) و[دليل الترجمة](https://concatapp.com/guides/auto-captions) — الميزات وسلوك الشبكة",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — التراخيص وبلد الناشر",
          "[Releases](https://github.com/jub0t/Concat/releases) — الإصدار"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OpenChatCut Review](/ar/power-local-llm/openchatcut-review) — محرر يقوده وكيل.",
          "[FableCut Review](/ar/power-local-llm/fablecut-review) — محرر في المتصفح لوكلاء الذكاء الاصطناعي.",
          "[Short Video Factory Review](/ar/power-local-llm/short-video-factory-review) — فيديوهات قصيرة آلية.",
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
    "title": "Concat 리뷰: 자막을 내 PC에서 만드는 영상 편집기",
    "seoTitle": "Concat 리뷰: 자막을 내 PC에서 만드는 영상 편집기",
    "intro": "[Concat](https://concatapp.com)은 Windows, macOS, Linux, Android용 무료 오픈소스 영상 편집기로, 개발자에 따르면 자막과 음성 기능이 기기에서 실행됩니다. 2026년 12월 27일의 0.2.15 버전에는 대본 기반 편집이 추가되었습니다. 이 리뷰는 웹사이트, 안내 문서, 릴리스, 저장소를 바탕으로 합니다.",
    "metaDescription": "Concat 리뷰: 자막을 내 컴퓨터에서 만드는 무료(AGPL) 영상 편집기. 계정과 워터마크가 없습니다. 다운로드, 안전성, 설정 방법, 하드웨어 요구 사항.",
    "twitterDescription": "Concat 리뷰: 자막을 내 컴퓨터에서 만드는 무료(AGPL) 영상 편집기. 계정과 워터마크가 없습니다. 다운로드, 안전성, 설정 방법, 하드웨어 요구 사항.",
    "audience": "자기 기기에서 자막과 내레이션을 넣을 수 있는 무료 편집기를 찾고, 설치 장벽을 먼저 알고 싶은 제작자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "concat 리뷰",
    "targetKeywords": [
      "concat 리뷰",
      "concat 영상 편집기",
      "concatapp",
      "capcut 무료 대안",
      "오프라인 영상 편집",
      "로컬 자동 자막",
      "concat 다운로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**Concat은 내 컴퓨터에서 영상에 자막을 붙입니다. [자동 자막 안내](https://concatapp.com/guides/auto-captions)에 따르면 전사하는 동안 아무것도 컴퓨터 밖으로 나가지 않습니다.** 무료 오픈소스 편집기이며 개발자에 따르면 워터마크도 계정도 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Concat을 써 볼 만한 이유는 무엇인가요?",
        "answer": "[개발자 안내](https://concatapp.com/guides/auto-captions)에 따르면 자동 자막은 내 컴퓨터에서 만들어지며, 0.2.15부터는 대본에서 단어를 지워 영상을 자를 수 있습니다. 워터마크와 계정이 없습니다.",
        "bullets": [
          "Windows x64, macOS 12 이상, Linux, Android.",
          "최소 RAM 4 GB, 그래픽 카드는 필요 없습니다.",
          "선택 모델을 모두 설치하면 약 3.4 GB입니다.",
          "AGPL-3.0-or-later로 무료입니다."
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
        "label": "Concat 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Concat이란",
        "anchor": "what-is-concat"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "Concat 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "Concat 하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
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
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Concat은 로컬 자막·음성 도구를 갖춘 무료 멀티트랙 영상 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "데스크톱과 Android 앱에서 영상을 넣어 자르고 자막이나 내레이션을 더한 뒤 워터마크 없이 내보냅니다."
          }
        ],
        "items": [
          "현재 버전: [0.2.15](https://github.com/jub0t/Concat/releases/tag/v0.2.15), 2026년 12월 27일.",
          "AGPL-3.0-or-later로 무료이며 앱 사용에 유료 요금제가 없습니다.",
          "안내 문서에 따르면 자막, 음성 합성, 배경 제거는 기기에서 실행됩니다.",
          "배포자: 저장소에는 Jareer Abdullah가 적혀 있고, 개인정보 처리방침은 Concat의 소재지를 미국으로 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료만 바탕으로 했습니다. PromptQuorum은 Concat을 실행하지 않았으므로 자막 정확도, 내보내기 품질, 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Concat 설치 전에",
        "content": "**공식 사이트나 GitHub에서 받으세요. Windows와 Mac에서는 첫 실행 때 경고가 나옵니다.**",
        "items": [
          "**Windows:** [설치 안내](https://concatapp.com/guides/install)에 따르면 Concat은 아직 Microsoft에 등록되지 않았습니다. ‘추가 정보’를 누른 뒤 ‘실행’을 선택합니다. Smart App Control이 켜져 있으면 완전히 차단될 수 있습니다.",
          "**Mac:** macOS가 막으면 ‘개인정보 보호 및 보안’에서 ‘그래도 열기’를 사용합니다. ‘손상됨’ 메시지에는 안내의 `xattr` 명령이 있으며, 공식 배포처에서 받은 파일에만 사용하세요.",
          "**iPhone·iPad:** 현재 버전이 없습니다.",
          "**체크섬:** 릴리스에 SHA256SUMS 파일이 있으니 열기 전에 비교하세요."
        ]
      },
      "overview": {
        "id": "what-is-concat",
        "title": "Concat이란",
        "content": [
          "**Concat은 키프레임, 효과, 자막 타이틀, 속도 램프, 최대 4K 내보내기를 갖춘 타임라인 편집기입니다.** 숏폼, 튜토리얼, 화면 녹화, 팟캐스트 클립을 겨냥합니다.",
          "내장 MCP 서버로 AI 에이전트가 편집할 수 있고 스크립트용 JSON-RPC API가 있습니다. 사이트에는 계정이 필요한 공유 허브도 있지만 편집기에는 필요하지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 및 설치",
        "content": [
          "**프로젝트는 공식 사이트와 GitHub Releases만 공식 배포처라고 안내합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[concatapp.com](https://concatapp.com)"
          },
          {
            "항목": "Windows x64",
            "받는 방법": "`.exe` 설치 파일 또는 `.msi`, ARM 빌드 없음"
          },
          {
            "항목": "macOS 12 이상",
            "받는 방법": "Apple silicon 또는 Intel용 디스크 이미지"
          },
          {
            "항목": "Linux x86_64·ARM64",
            "받는 방법": "AppImage, deb, rpm 또는 Arch 패키지"
          },
          {
            "항목": "Android 8.0 이상",
            "받는 방법": "ARM64 APK"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[concatapp.com/privacy](https://concatapp.com/privacy) (편집기가 아닌 사이트 허브에 적용)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/jub0t/Concat)"
          }
        ],
        "note": "[설치 안내](https://concatapp.com/guides/install)에 따르면 Android 앱은 데스크톱 버전보다 새것이며 검증이 덜 되었습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Concat 설정 방법",
        "content": [
          "**순서는 [설치](https://concatapp.com/guides/install) 및 [첫 편집](https://concatapp.com/guides/first-edit) 안내를 따릅니다.**"
        ],
        "numberedItems": [
          "concatapp.com 또는 GitHub Releases에서 내 시스템용 파일을 받습니다.",
          "설치하고 위 방법으로 첫 실행 경고를 넘깁니다.",
          "New project를 눌러 이름, 폴더, 화면 비율, 크기, 프레임 속도를 정합니다.",
          "Import를 누르거나 자료를 Library로 끌어다 놓고, 두 번 클릭해 타임라인에 올립니다.",
          "자막은 Settings의 Transcriber에서 모델을 받고 클립을 선택한 뒤 Generate Captions를 누릅니다.",
          "H.264, HEVC, AV1로 내보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Concat 하드웨어 요구 사항",
        "content": [
          "**수치는 [시스템 요구 사항](https://concatapp.com/guides/system-requirements) 기준입니다.**"
        ],
        "items": [
          "**최소:** Windows는 64비트 Intel 또는 AMD, macOS 12 이상, Android 8 이상. RAM 4 GB, 저장 공간 500 MB.",
          "**원활한 편집:** RAM 16 GB(특히 4K), 6코어 이상, macOS 13.4 이상.",
          "**그래픽 카드:** 필요 없습니다. Linux 빌드는 Intel, AMD, ARM을 지원합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**[모델 안내](https://concatapp.com/guides/offline-models)에 따르면 모델은 처음 쓸 때 내려받으며 설치 파일에는 들어 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "자동 자막",
            "내용": "Tiny 78 MB, Base 148 MB, Small 488 MB(영어 전용 또는 다국어)"
          },
          {
            "항목": "스튜디오 음성·음성 복제",
            "내용": "약 1.1 GB, 데스크톱"
          },
          {
            "항목": "배경 제거",
            "내용": "인물 15 MB, 사물 179 MB, 브러시 40 MB"
          },
          {
            "항목": "Enhance",
            "내용": "5 MB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**자막 있는 쇼츠.** 9:16 프로젝트를 만들고 자른 뒤 자막을 생성해 스타일을 고릅니다.",
          "**글로 편집.** Transcript 페이지에서 단어, 쉼, 군말을 선택해 영상에서 지웁니다.",
          "**에이전트에게 맡기기.** 내장 MCP 서버(`concat --mcp`)로 AI 에이전트가 편집기를 조작합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**바로 종료되거나 창이 깨져 보임.** [빠른 해결법](https://concatapp.com/guides/report-a-problem)은 Windows에서 ‘Concat (safe graphics)’를 실행하고 그래픽 드라이버를 업데이트하라고 안내합니다.",
          "**Generate Captions가 모델을 요구함.** Settings의 Transcriber에서 받습니다.",
          "**Windows ARM이나 iPhone 버전 찾기.** 요구 사항 페이지에는 현재 버전이 없습니다.",
          "**사양이 낮은 PC에서 가장 큰 자막 모델 선택.** 안내에 따르면 큰 모델은 RAM 16 GB가 필요합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**README와 릴리스 노트가 설명하는 기능입니다.**"
        ],
        "items": [
          "**자동 자막.** 기기에서 생성하며 단어 단위 스타일 자막을 지원합니다.",
          "**음성.** 보컬 분리와 로컬 음성 합성. 데스크톱에서는 몇 초 녹음으로 목소리를 복제합니다.",
          "**화면.** 배경 제거, 크로마 키, 마스크, 손떨림 보정, 최대 2K 복원.",
          "**타임라인.** 다중 트랙과 타임라인, 키프레임, H.264·HEVC·AV1 내보내기."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 영상 자료가 기기에 남고 편집이 오프라인에서 된다고 설명합니다.** [모델 안내](https://concatapp.com/guides/offline-models)에 따르면 업로드되는 것은 없으며, 모델은 설정에서 한 번 받으면 네트워크 없이 작동합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트 측 설명입니다. 음성 복제는 허락받은 목소리에만 사용하세요."
          }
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
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "오픈소스판 무료 / Pro 유료",
            "주요 차이": "채팅이나 MCP로 편집하는 에이전트 중심 편집기"
          },
          {
            "앱": "[FableCut](/ko/power-local-llm/fablecut-review)",
            "플랫폼": "로컬 Node 서버와 브라우저",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "AI 에이전트가 프로젝트 파일 하나로 조작하는 가벼운 타임라인"
          },
          {
            "앱": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "직접 편집 대신 지시와 클립으로 숏폼 생성"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Concat은 안전한가요?",
            "a": "코드는 AGPL-3.0-or-later로 공개되어 있고 릴리스에는 SHA256SUMS 파일이 있습니다. 아직 Microsoft와 Apple에 등록되지 않아 첫 실행 때 두 운영체제 모두 경고합니다. concatapp.com이나 프로젝트의 GitHub 페이지에서만 받으세요."
          },
          {
            "q": "만든 영상을 상업적으로 써도 됩니까?",
            "a": "라이선스 안내는 어떤 라이선스에서든 제작한 영상은 사용자 소유라고 밝힙니다."
          },
          {
            "q": "코드로 비공개 제품을 만들 수 있습니까?",
            "a": "연 수익이 라이선스 안내에 적힌 한도 미만이면 무료 라이선스로 가능하되 “Powered By Concat” 표기가 필요하며, 넘으면 상용 라이선스가 필요합니다."
          },
          {
            "q": "그래픽 카드가 필요합니까?",
            "a": "아닙니다. 요구 사양은 CPU로 화면과 미리보기를 그릴 수 있다고 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "일반적인 타임라인 편집기에서 자막과 음성 기능을 로컬로 쓰고 싶다면 Concat은 좋은 무료 선택입니다. 공식 배포처에서 받고 체크섬을 확인하며 첫 실행 경고를 예상하세요. 관리되는 PC, Smart App Control이 켜진 PC, iPhone 편집에는 다른 도구가 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[concatapp.com](https://concatapp.com) — 제품 페이지, 2026년 12월 25일 확인",
          "[Install guide](https://concatapp.com/guides/install), [system requirements](https://concatapp.com/guides/system-requirements) — 플랫폼, 서명 없는 빌드, 요구 사양",
          "[GitHub README](https://github.com/jub0t/Concat#readme), [모델 안내](https://concatapp.com/guides/offline-models), [자막 안내](https://concatapp.com/guides/auto-captions) — 기능과 네트워크 동작",
          "[Licensing](https://github.com/jub0t/Concat/blob/main/LICENSING.md), [privacy](https://concatapp.com/privacy) — 라이선스와 제공자 국가",
          "[Releases](https://github.com/jub0t/Concat/releases) — 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenChatCut Review](/ko/power-local-llm/openchatcut-review) — 에이전트로 조작하는 편집기.",
          "[FableCut Review](/ko/power-local-llm/fablecut-review) — AI 에이전트용 브라우저 편집기.",
          "[Short Video Factory Review](/ko/power-local-llm/short-video-factory-review) — 자동 숏폼 제작.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
