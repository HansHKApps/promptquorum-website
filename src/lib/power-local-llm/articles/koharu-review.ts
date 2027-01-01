// Koharu review, added 2026-12-25. Facts and sources: docs/name-search-facts/koharu.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://koharu.rs",
    "nugget": {
      "angle": "whole manga translation pipeline on your own GPU with layered PSD export",
      "fact": "Koharu runs detection, OCR, inpainting, translation and typesetting with local models (Index-Translate 9B via llama.cpp by default) and exports layered PSD, CBZ and PDF.",
      "sourceUrl": "https://koharu.rs/models/providers",
      "readDate": "2027-01-01"
    },
    "title": "Koharu Review: Translate and Letter Manga on Your Own GPU",
    "seoTitle": "Koharu Review: Translate and Letter Manga on Your Own GPU",
    "intro": "Koharu is an open-source desktop manga translator that detects, reads, erases and re-letters comic text with models on your own GPU. This review rests on the official site and documentation, privacy page, GitHub repository, source code and issue tracker.",
    "metaDescription": "Koharu review: free open-source manga translator that runs OCR, cleanup, translation and lettering on your own GPU. Setup, hardware, models, privacy.",
    "twitterDescription": "One free app reads, cleans, translates and letters manga pages with local AI on your own GPU, with layered PSD export.",
    "audience": "Manga readers and translators with a supported GPU who want local page translation and need to know what the official builds report back.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "koharu review",
    "targetKeywords": [
      "koharu review",
      "koharu manga translator",
      "koharu privacy",
      "local manga translator",
      "koharu hardware requirements"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu translates and letters manga pages with local AI models on your own GPU: it finds the speech bubbles, reads the text, removes it and writes the translation in, with layered PSD export.** It is free and open source. Its maintainer says official builds also send error reports that include a screenshot of the window, with no switch to turn this off.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Koharu translate manga with a local model?",
        "answer": "Yes. By default it uses a local Index-Translate 9B model through llama.cpp, and text detection, OCR and cleanup also run on your machine. Per the maintainer, official builds do send crash and error reports, including a window screenshot.",
        "bullets": [
          "The maintainer says there will be no consent prompt or toggle.",
          "The maintainer says a build from source without the reporting key sends nothing.",
          "A supported GPU is required; there is no CPU-only mode."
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
        "label": "What Is Koharu?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Set Up Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-model-support"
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
            "text": "Koharu is a manga translation app that runs detection, OCR, cleanup, translation and typesetting on your computer, with optional hosted model providers."
          },
          {
            "type": "plain-terms",
            "text": "Open a page, and the app finds the speech bubbles, reads them, translates them and writes the new text in."
          }
        ],
        "items": [
          "Main reason to try it: one app covers detection, OCR, cleanup, translation and lettering on your own GPU, and exports layered PSD, CBZ or PDF.",
          "Maintenance: version 0.128.0 was published on 23 December 2026 and the code changed on 31 December 2026, so no stale-project warning applies.",
          "Licence: MIT or Apache-2.0, per the repository.",
          "Platforms: Windows x64, macOS 26 or later on Apple silicon, and Linux on x86-64 or ARM64.",
          "Models: local Index-Translate 9B by default; Ollama, LM Studio and hosted providers are optional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 1 January 2027, and a maintainer comment dated 9 December 2026. PromptQuorum has not hands-on tested Koharu."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Crash and error reports.** In [issue #1961](https://github.com/koharu-rs/koharu/issues/1961) the maintainer writes that official builds send them with a window screenshot, logs, traces and a machine ID, and that there will be no toggle.",
          "**What the code configures.** At version 0.128.0 the source enables personal data in Sentry reports and session replay without masking text or media; we did not observe the traffic.",
          "**Hardware.** NVIDIA Turing or newer with a recent driver, AMD via ROCm, Apple silicon or Vulkan; even opening a project needs the GPU.",
          "**Downloads.** The first run fetches runtimes, model weights and fonts from GitHub, PyPI, AMD and Hugging Face.",
          "**Rights.** The built-in gallery reads commercial manga sites; the documentation says each site’s terms apply."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "What Is Koharu?",
        "content": [
          "**Koharu is a Rust desktop app for translating manga, with text detection, OCR for Japanese, Chinese, Korean and English, inpainting, translation and typesetting.** It exports images, PSD, CBZ and PDF and includes an MCP server for agents.",
          "Translation can use a local GGUF model through llama.cpp, Ollama, LM Studio or an OpenAI-compatible server. Hosted APIs and several account sign-ins are also offered; a hosted provider receives the page text, and the page image when the vision option is on."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "Option": "macOS",
            "How to get it": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "Option": "Linux",
            "How to get it": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "Option": "Price",
            "How to get it": "Free and open source"
          },
          {
            "Option": "Website",
            "How to get it": "[koharu.rs](https://koharu.rs)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "The Linux AppImage needs GTK 4. A supported GPU is required on every platform."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Set Up Koharu",
        "content": "**From download to first exported page in six steps** ([install](https://koharu.rs/installation), [quickstart](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "Install from [GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), or with `winget install --id mayocream.koharu` on Windows and `brew install --cask koharu` on macOS.",
          "Check your GPU and driver against the [hardware page](https://koharu.rs/hardware).",
          "Create a project, then import pages with **File → Import Pages**.",
          "Choose a model and a target language in the processing selector.",
          "Keep all four stages selected and click **Run**; the first run downloads runtimes and models.",
          "Review the text, adjust fonts, and export with **File → Export Project**."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": "**Koharu needs a supported GPU; there is no CPU-only mode** ([hardware](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: Turing class or newer with an R580-series or newer driver.",
          "AMD: ROCm 10.2 on x86-64 Windows and Linux, depending on the exact card and driver.",
          "Apple silicon Macs use Metal; macOS 26 or later.",
          "Vulkan also works; detection, OCR and LaMa then run on the processor, which is slower.",
          "Models stay loaded, so memory use adds up; a model that does not fit fails with a message naming the free memory."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Local Model Support",
        "content": "**Local translation runs inside the app through llama.cpp, with Index-Translate 9B as the default** ([providers](https://koharu.rs/models/providers)). Other listed local families include Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4 and Qwen. Ollama, LM Studio or one OpenAI-compatible server can be connected with a base URL. Each local model downloads from Hugging Face the first time it runs."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": "**Typical tasks from the documentation.**",
        "items": [
          "Translate one page, correct the OCR and wording, and export a layered PSD for further lettering.",
          "Set a scope and rerun only the stages that need work across a chapter.",
          "Paint over missed source lettering with **Remove** to inpaint that area.",
          "Let an AI agent work on a project through the MCP server."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": "**From the [troubleshooting guide](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "Out of memory: choose a smaller model or lighter models for the other stages.",
          "A compatible server that fails: end the base URL where `/v1` does, and turn **Vision** off for text-only models.",
          "A first run that stalls: GitHub, PyPI, AMD and Hugging Face must be reachable.",
          "Sharing a log without redacting file names, page text and credentials."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maintainer states that official builds report crashes and errors to Sentry and that this is deliberate.** The comment of 9 December 2026 lists a window screenshot, logs, traces and a machine ID, so a report can show the manga page or file name on screen.",
          "The privacy page mentions Sentry, IP addresses, URLs, file paths and identifiers; it does not mention screenshots. If this matters, do not open sensitive material in an official build."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Manga translators and readers** with a supported GPU who accept automatic error reporting.",
          "**Developers** who can build from source to leave the reporting out.",
          "**Not for CPU-only computers or private documents.**"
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
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Platforms": "Chrome, Edge, Firefox, iOS, Android",
            "Price / license": "Freemium",
            "Key difference": "Browser and mobile extension for web pages and documents rather than a manga workstation"
          },
          {
            "App": "[Translate Books with LLMs](/power-local-llm/translate-books-with-llms-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Translates whole books and subtitle files with a local model, without image lettering"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Linux, Docker, Windows, macOS",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Self-hosted machine translation API for plain text"
          }
        ],
        "note": "Scope differs widely between these tools."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I turn the crash reports off?",
            "a": "The maintainer says no for official builds; a source build without the Sentry key sends nothing, according to the maintainer."
          },
          {
            "q": "Which translation model does it use?",
            "a": "By default a local Index-Translate 9B model through llama.cpp; other local and hosted providers can be chosen."
          },
          {
            "q": "Does it run without a graphics card?",
            "a": "No. The hardware page says there is no CPU-only mode."
          },
          {
            "q": "Is Koharu safe to use?",
            "a": "Weigh one point first: per the maintainer, official builds send crash and error reports with a window screenshot and offer no toggle, so do not open sensitive material in them. The source is public, and a build from source without the reporting key sends nothing, according to the maintainer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Koharu offers a complete local manga pipeline for people with a supported GPU. The reporting behaviour is the main reason for caution: by the maintainer’s own account official builds send screenshots on errors without a way to decline. Check the issue for any change before installing."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[Privacy policy](https://koharu.rs/privacy)",
          "[GitHub repository](https://github.com/koharu-rs/koharu)",
          "[Release 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review)",
          "[Translate Books with LLMs Review](/power-local-llm/translate-books-with-llms-review)",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Koharu Review: Translate and Letter Manga on Your Own GPU",
      "description": "Koharu review: free open-source manga translator that runs OCR, cleanup, translation and lettering on your own GPU. Setup, hardware, models, privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/koharu-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Koharu"
        },
        {
          "@type": "Thing",
          "name": "Local manga translation software"
        }
      ],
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
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/koharu-review"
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
          "name": "Koharu Review",
          "item": "https://www.promptquorum.com/power-local-llm/koharu-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Koharu Review: Manga auf der eigenen GPU übersetzen",
    "seoTitle": "Koharu Review: Manga auf der eigenen GPU übersetzen",
    "intro": "Koharu ist ein quelloffener Manga-Übersetzer für den Desktop, der Comictext mit Modellen auf der eigenen GPU erkennt, liest, entfernt und neu setzt. Diese Rezension stützt sich auf offizielle Seite und Dokumentation, Datenschutzseite, GitHub-Repository, Quellcode und Issue-Tracker.",
    "metaDescription": "Koharu Review: freier Open-Source-Manga-Übersetzer mit OCR, Bereinigung, Übersetzung und Lettering auf der eigenen GPU. Einrichtung, Hardware, Datenschutz.",
    "twitterDescription": "Eine kostenlose App liest, säubert, übersetzt und lettert Mangaseiten mit lokaler KI auf Ihrer GPU, mit PSD-Export mit Ebenen.",
    "audience": "Manga-Leser und Übersetzer mit unterstützter GPU, die lokal übersetzen wollen und wissen müssen, was die offiziellen Builds zurückmelden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "koharu rezension",
    "targetKeywords": [
      "koharu rezension",
      "koharu manga übersetzer",
      "koharu datenschutz",
      "lokaler manga übersetzer",
      "koharu systemanforderungen"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu übersetzt und lettert Mangaseiten mit lokalen KI-Modellen auf der eigenen GPU: Die App findet die Sprechblasen, liest den Text, entfernt ihn und setzt die Übersetzung ein, mit PSD-Export mit Ebenen.** Sie ist kostenlos und quelloffen. Laut Maintainer senden offizielle Builds außerdem Fehlerberichte mit Screenshot des Fensters, ohne Möglichkeit zum Abschalten.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Koharu Manga mit einem lokalen Modell übersetzen?",
        "answer": "Ja. Standardmäßig nutzt die App ein lokales Index-Translate-9B-Modell über llama.cpp; auch Texterkennung, OCR und Bereinigung laufen auf Ihrem Rechner. Laut Maintainer senden offizielle Builds allerdings Absturz- und Fehlerberichte mit Screenshot des Fensters.",
        "bullets": [
          "Laut Maintainer wird es weder Einwilligungsabfrage noch Schalter geben.",
          "Ein selbst gebauter Build ohne Berichtsschlüssel sendet laut Maintainer nichts.",
          "Eine unterstützte GPU ist Pflicht; einen reinen CPU-Modus gibt es nicht."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Koharu?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Koharu einrichten",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-model-support"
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
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "Koharu ist eine Manga-Übersetzungs-App, die Erkennung, OCR, Bereinigung, Übersetzung und Lettering auf dem Rechner ausführt, mit optionalen Cloud-Anbietern."
          },
          {
            "type": "plain-terms",
            "text": "Seite öffnen: Die App findet die Sprechblasen, liest sie, übersetzt und setzt den neuen Text ein."
          }
        ],
        "items": [
          "Der wichtigste Grund für einen Versuch: Eine App übernimmt Erkennung, OCR, Bereinigung, Übersetzung und Lettering auf der eigenen GPU und exportiert PSD mit Ebenen, CBZ oder PDF.",
          "Pflege: Version 0.128.0 erschien am 23. Dezember 2026, der Code wurde am 31. Dezember 2026 geändert; keine Warnung vor einem verwaisten Projekt.",
          "Lizenz: MIT oder Apache-2.0, laut Repository.",
          "Plattformen: Windows x64, macOS 26 oder neuer auf Apple Silicon sowie Linux auf x86-64 oder ARM64.",
          "Modelle: standardmäßig lokal Index-Translate 9B; Ollama, LM Studio und gehostete Anbieter optional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 1. Januar 2027, und einem Kommentar des Maintainers vom 9. Dezember 2026. PromptQuorum hat Koharu nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Absturz- und Fehlerberichte.** In [Issue #1961](https://github.com/koharu-rs/koharu/issues/1961) schreibt der Maintainer, offizielle Builds sendeten sie mit Fenster-Screenshot, Logs, Traces und Geräte-ID; einen Schalter werde es nicht geben.",
          "**Was der Code einstellt.** In Version 0.128.0 aktiviert der Quellcode personenbezogene Daten in Sentry-Berichten und Session-Replay ohne Maskierung von Text und Medien; den Datenverkehr haben wir nicht beobachtet.",
          "**Hardware.** NVIDIA Turing oder neuer mit aktuellem Treiber, AMD über ROCm, Apple Silicon oder Vulkan; schon zum Öffnen eines Projekts ist die GPU nötig.",
          "**Downloads.** Beim ersten Start werden Laufzeiten, Modellgewichte und Schriften von GitHub, PyPI, AMD und Hugging Face geladen.",
          "**Rechte.** Die eingebaute Galerie liest kommerzielle Manga-Seiten; laut Dokumentation gelten die Bedingungen der jeweiligen Seite."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "Was ist Koharu?",
        "content": [
          "**Koharu ist eine in Rust geschriebene Desktop-App zum Übersetzen von Manga mit Texterkennung, OCR für Japanisch, Chinesisch, Koreanisch und Englisch, Inpainting, Übersetzung und Lettering.** Sie exportiert Bilder, PSD, CBZ und PDF und bringt einen MCP-Server für Agenten mit.",
          "Übersetzt wird wahlweise mit einem lokalen GGUF-Modell über llama.cpp, mit Ollama, LM Studio oder einem OpenAI-kompatiblen Server. Auch Cloud-APIs und Konto-Anmeldungen werden angeboten; ein Cloud-Anbieter erhält den Seitentext und bei aktivierter Vision-Option das Seitenbild."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "Option": "macOS",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos und quelloffen"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[koharu.rs](https://koharu.rs)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "Das Linux-AppImage benötigt GTK 4. Auf jeder Plattform ist eine unterstützte GPU nötig."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Koharu einrichten",
        "content": "**Vom Download bis zur ersten exportierten Seite in sechs Schritten** ([Installation](https://koharu.rs/installation), [Schnellstart](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "Über [GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest) installieren, oder unter Windows mit `winget install --id mayocream.koharu` und unter macOS mit `brew install --cask koharu`.",
          "GPU und Treiber mit der [Hardware-Seite](https://koharu.rs/hardware) abgleichen.",
          "Ein Projekt anlegen und Seiten über **File → Import Pages** importieren.",
          "In der Verarbeitungsauswahl Modell und Zielsprache wählen.",
          "Alle vier Stufen ausgewählt lassen und **Run** klicken; beim ersten Lauf werden Laufzeiten und Modelle geladen.",
          "Text prüfen, Schriften anpassen und über **File → Export Project** exportieren."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": "**Koharu braucht eine unterstützte GPU; einen reinen CPU-Modus gibt es nicht** ([Hardware](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: Turing-Klasse oder neuer mit Treiber der R580-Reihe oder neuer.",
          "AMD: ROCm 10.2 unter x86-64 Windows und Linux, abhängig von Karte und Treiber.",
          "Macs mit Apple Silicon nutzen Metal; macOS 26 oder neuer.",
          "Vulkan funktioniert ebenfalls; Erkennung, OCR und LaMa laufen dann langsamer auf dem Prozessor.",
          "Modelle bleiben geladen, der Speicherbedarf summiert sich; passt ein Modell nicht, nennt die Fehlermeldung den freien Speicher."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Unterstützung lokaler Modelle",
        "content": "**Die lokale Übersetzung läuft in der App über llama.cpp, Standard ist Index-Translate 9B** ([Anbieter](https://koharu.rs/models/providers)). Weitere lokale Familien sind unter anderem Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4 und Qwen. Ollama, LM Studio oder ein OpenAI-kompatibler Server lassen sich über eine Basis-URL anbinden. Jedes lokale Modell wird beim ersten Start von Hugging Face geladen."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": "**Typische Aufgaben aus der Dokumentation.**",
        "items": [
          "Eine Seite übersetzen, OCR und Wortlaut korrigieren und als PSD mit Ebenen zum Weiterlettern exportieren.",
          "Einen Bereich festlegen und im ganzen Kapitel nur die nötigen Stufen neu ausführen.",
          "Übersehene Originalschrift mit **Remove** übermalen, um die Stelle zu retuschieren.",
          "Einen KI-Agenten über den MCP-Server am Projekt arbeiten lassen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": "**Aus der [Anleitung zur Fehlersuche](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "Zu wenig Speicher: ein kleineres Modell oder leichtere Modelle für die anderen Stufen wählen.",
          "Ein kompatibler Server scheitert: Die Basis-URL muss bei `/v1` enden, und **Vision** bei reinen Textmodellen ausschalten.",
          "Der erste Lauf hängt: GitHub, PyPI, AMD und Hugging Face müssen erreichbar sein.",
          "Ein Log teilen, ohne Dateinamen, Seitentext und Zugangsdaten zu schwärzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Maintainer melden offizielle Builds Abstürze und Fehler an Sentry, und das ist beabsichtigt.** Der Kommentar vom 9. Dezember 2026 nennt Fenster-Screenshot, Logs, Traces und Geräte-ID; ein Bericht kann also die Mangaseite oder den Dateinamen auf dem Bildschirm zeigen.",
          "Die Datenschutzseite nennt Sentry, IP-Adressen, URLs, Dateipfade und Kennungen, Screenshots jedoch nicht. Wer das nicht will, öffnet in offiziellen Builds nichts Sensibles."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Manga-Übersetzer und -Leser** mit unterstützter GPU, die automatische Fehlerberichte akzeptieren.",
          "**Entwickler**, die aus dem Quellcode ohne Berichtsfunktion bauen können.",
          "**Nicht für reine CPU-Rechner oder private Dokumente.**"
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Plattformen": "Chrome, Edge, Firefox, iOS, Android",
            "Preis / Lizenz": "Freemium",
            "Wichtigster Unterschied": "Browser- und Mobil-Erweiterung für Webseiten und Dokumente statt Manga-Werkbank"
          },
          {
            "App": "[Translate Books with LLMs](/de/power-local-llm/translate-books-with-llms-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Übersetzt ganze Bücher und Untertitel mit lokalem Modell, ohne Bild-Lettering"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Linux, Docker, Windows, macOS",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Selbst gehostete Übersetzungs-API für reinen Text"
          }
        ],
        "note": "Der Funktionsumfang dieser Werkzeuge unterscheidet sich stark."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich die Absturzberichte abschalten?",
            "a": "Laut Maintainer bei offiziellen Builds nicht; ein Selbstbau ohne Sentry-Schlüssel sendet nach Angaben des Maintainers nichts."
          },
          {
            "q": "Welches Übersetzungsmodell nutzt die App?",
            "a": "Standardmäßig ein lokales Index-Translate-9B-Modell über llama.cpp; andere lokale und Cloud-Anbieter sind wählbar."
          },
          {
            "q": "Läuft sie ohne Grafikkarte?",
            "a": "Nein. Laut Hardware-Seite gibt es keinen reinen CPU-Modus."
          },
          {
            "q": "Ist Koharu sicher?",
            "a": "Wägen Sie zuerst einen Punkt ab: Laut Maintainer senden offizielle Builds Absturz- und Fehlerberichte mit Fenster-Screenshot ohne Schalter; öffnen Sie darin kein vertrauliches Material. Der Quellcode ist öffentlich, und ein selbst gebautes Programm ohne den Meldeschlüssel sendet laut Maintainer nichts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Koharu bietet Menschen mit unterstützter GPU eine vollständige lokale Manga-Pipeline. Das Berichtsverhalten ist der wichtigste Grund zur Vorsicht: Nach Angaben des Maintainers senden offizielle Builds bei Fehlern Screenshots, ohne dass man ablehnen kann. Prüfen Sie vor der Installation, ob sich daran etwas geändert hat."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Seite](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[Datenschutzerklärung](https://koharu.rs/privacy)",
          "[GitHub-Repository](https://github.com/koharu-rs/koharu)",
          "[Release 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Immersive Translate-Rezension](/de/power-local-llm/immersive-translate-review)",
          "[Translate Books with LLMs-Rezension](/de/power-local-llm/translate-books-with-llms-review)",
          "[LibreTranslate-Rezension](/de/power-local-llm/libretranslate-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Koharu : avis, traduire des mangas sur votre propre GPU",
    "seoTitle": "Koharu : avis, traduire des mangas sur votre propre GPU",
    "intro": "Koharu est un traducteur de mangas open source pour ordinateur qui détecte, lit, efface et relettre le texte avec des modèles sur votre GPU. Cet avis repose sur le site et la documentation officiels, la page de confidentialité, le dépôt GitHub, le code source et le suivi des tickets.",
    "metaDescription": "Avis Koharu : traducteur de mangas libre qui assure OCR, nettoyage, traduction et lettrage sur votre GPU. Installation, matériel, modèles et vie privée.",
    "twitterDescription": "Une application gratuite lit, nettoie, traduit et lettre les planches avec une IA locale sur votre GPU, avec export PSD à calques.",
    "audience": "Lecteurs et traducteurs de mangas équipés d’un GPU compatible qui veulent traduire en local et savoir ce que les versions officielles remontent.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "koharu avis",
    "targetKeywords": [
      "koharu avis",
      "koharu traducteur manga",
      "koharu confidentialité",
      "traducteur de manga local",
      "koharu configuration requise"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu traduit et lettre des planches de manga avec des modèles d’IA locaux sur votre GPU : il repère les bulles, lit le texte, l’efface et inscrit la traduction, avec export PSD à calques.** Il est gratuit et open source. Selon le mainteneur, les versions officielles envoient aussi des rapports d’erreur avec une capture de la fenêtre, sans option pour l’arrêter.",
    "quickAnswerTop": {
      "fr": {
        "question": "Koharu peut-il traduire des mangas avec un modèle local ?",
        "answer": "Oui. Par défaut, il utilise un modèle local Index-Translate 9B via llama.cpp, et la détection, l’OCR et le nettoyage tournent aussi sur votre machine. Selon le mainteneur, les versions officielles envoient toutefois des rapports de plantage avec capture de la fenêtre.",
        "bullets": [
          "Selon le mainteneur, il n’y aura ni demande de consentement ni interrupteur.",
          "Une version compilée sans la clé de rapport n’envoie rien, d’après le mainteneur.",
          "Un GPU compatible est obligatoire ; aucun mode processeur seul."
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
        "label": "Qu’est-ce que Koharu ?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-model-support"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’application",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "Koharu est une application de traduction de mangas qui exécute détection, OCR, nettoyage, traduction et lettrage sur l’ordinateur, avec des fournisseurs en ligne facultatifs."
          },
          {
            "type": "plain-terms",
            "text": "On ouvre une page : l’application trouve les bulles, les lit, les traduit et écrit le nouveau texte."
          }
        ],
        "items": [
          "La principale raison de l’essayer : une seule application assure détection, OCR, nettoyage, traduction et lettrage sur votre GPU, et exporte en PSD à calques, CBZ ou PDF.",
          "Suivi : la version 0.128.0 est sortie le 23 décembre 2026 et le code a changé le 31 décembre 2026 ; pas d’avertissement de projet délaissé.",
          "Licence : MIT ou Apache-2.0, selon le dépôt.",
          "Plateformes : Windows x64, macOS 26 ou plus récent sur Apple silicon, et Linux en x86-64 ou ARM64.",
          "Modèles : Index-Translate 9B en local par défaut ; Ollama, LM Studio et services hébergés en option."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées ci-dessous, consultées le 1er janvier 2027, et sur un commentaire du mainteneur du 9 décembre 2026. PromptQuorum n’a pas testé Koharu en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Rapports de plantage et d’erreur.** Dans le [ticket #1961](https://github.com/koharu-rs/koharu/issues/1961), le mainteneur écrit que les versions officielles les envoient avec capture de fenêtre, journaux, traces et identifiant machine, sans interrupteur prévu.",
          "**Ce que configure le code.** En version 0.128.0, le code active les données personnelles dans les rapports Sentry et la relecture de session sans masquage du texte ni des médias ; nous n’avons pas observé le trafic.",
          "**Matériel.** NVIDIA Turing ou plus récent avec pilote à jour, AMD via ROCm, Apple silicon ou Vulkan ; le GPU est requis même pour ouvrir un projet.",
          "**Téléchargements.** Au premier lancement, environnements, poids de modèles et polices viennent de GitHub, PyPI, AMD et Hugging Face.",
          "**Droits.** La galerie intégrée lit des sites de mangas commerciaux ; la documentation précise que leurs conditions s’appliquent."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "Qu’est-ce que Koharu ?",
        "content": [
          "**Koharu est une application de bureau en Rust pour traduire des mangas : détection de texte, OCR japonais, chinois, coréen et anglais, inpainting, traduction et lettrage.** Elle exporte en images, PSD, CBZ et PDF et inclut un serveur MCP pour les agents.",
          "La traduction passe par un modèle GGUF local via llama.cpp, par Ollama, LM Studio ou un serveur compatible OpenAI. Des API en ligne et des connexions par compte existent aussi ; un fournisseur en ligne reçoit le texte de la page, et l’image si l’option vision est activée."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez l’installateur de votre système depuis GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit et open source"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[koharu.rs](https://koharu.rs)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "L’AppImage Linux nécessite GTK 4. Un GPU compatible est requis partout."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Installer Koharu",
        "content": "**Du téléchargement à la première planche exportée en six étapes** ([installation](https://koharu.rs/installation), [démarrage](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "Installez depuis les [versions GitHub](https://github.com/koharu-rs/koharu/releases/latest), ou avec `winget install --id mayocream.koharu` sous Windows et `brew install --cask koharu` sous macOS.",
          "Comparez votre GPU et son pilote à la [page matériel](https://koharu.rs/hardware).",
          "Créez un projet puis importez les pages via **File → Import Pages**.",
          "Choisissez un modèle et une langue cible dans le sélecteur de traitement.",
          "Laissez les quatre étapes cochées et cliquez sur **Run** ; le premier lancement télécharge moteurs et modèles.",
          "Relisez le texte, ajustez les polices et exportez via **File → Export Project**."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": "**Koharu exige un GPU pris en charge ; il n’y a pas de mode processeur seul** ([matériel](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA : génération Turing ou plus récente avec un pilote série R580 ou plus récent.",
          "AMD : ROCm 10.2 sous Windows et Linux x86-64, selon la carte et le pilote.",
          "Les Mac Apple silicon utilisent Metal ; macOS 26 ou plus récent.",
          "Vulkan fonctionne aussi ; détection, OCR et LaMa tournent alors sur le processeur, plus lentement.",
          "Les modèles restent chargés, la mémoire s’additionne ; un modèle trop gros échoue en indiquant la mémoire libre."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Prise en charge des modèles locaux",
        "content": "**La traduction locale tourne dans l’application via llama.cpp, avec Index-Translate 9B par défaut** ([fournisseurs](https://koharu.rs/models/providers)). Parmi les autres familles locales figurent Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4 et Qwen. Ollama, LM Studio ou un serveur compatible OpenAI se connectent par une URL de base. Chaque modèle local est téléchargé depuis Hugging Face au premier lancement."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": "**Tâches courantes d’après la documentation.**",
        "items": [
          "Traduire une planche, corriger l’OCR et le texte, puis exporter un PSD à calques pour poursuivre le lettrage.",
          "Définir une portée et relancer uniquement les étapes nécessaires sur un chapitre.",
          "Peindre un lettrage oublié avec **Remove** pour reconstituer la zone.",
          "Laisser un agent IA travailler sur un projet via le serveur MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": "**D’après le [guide de dépannage](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "Mémoire insuffisante : choisissez un modèle plus petit ou des modèles plus légers pour les autres étapes.",
          "Serveur compatible en échec : l’URL de base doit s’arrêter à `/v1`, et **Vision** doit être désactivé pour un modèle texte.",
          "Premier lancement bloqué : GitHub, PyPI, AMD et Hugging Face doivent être accessibles.",
          "Partager un journal sans masquer noms de fichiers, texte des planches et identifiants."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le mainteneur indique que les versions officielles signalent plantages et erreurs à Sentry, et que c’est voulu.** Le commentaire du 9 décembre 2026 cite capture de fenêtre, journaux, traces et identifiant machine : un rapport peut donc montrer la page ou le nom de fichier affiché.",
          "La page de confidentialité mentionne Sentry, adresses IP, URL, chemins de fichiers et identifiants, mais pas les captures. Si cela vous gêne, n’ouvrez rien de sensible dans une version officielle."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’application",
        "items": [
          "**Les traducteurs et lecteurs de mangas** avec GPU compatible qui acceptent le signalement automatique.",
          "**Les développeurs** capables de compiler sans la fonction de rapport.",
          "**Pas pour les PC sans GPU ni les documents privés.**"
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
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Plateformes": "Chrome, Edge, Firefox, iOS, Android",
            "Prix / licence": "Freemium",
            "Différence principale": "Extension navigateur et mobile pour pages web et documents, pas un atelier manga"
          },
          {
            "Application": "[Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Traduit livres entiers et sous-titres avec un modèle local, sans lettrage d’images"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Linux, Docker, Windows, macOS",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "API de traduction auto-hébergée pour du texte brut"
          }
        ],
        "note": "La portée de ces outils diffère beaucoup."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on désactiver les rapports ?",
            "a": "Pas sur les versions officielles selon le mainteneur ; une compilation sans clé Sentry n’envoie rien, d’après le mainteneur."
          },
          {
            "q": "Quel modèle de traduction utilise-t-il ?",
            "a": "Par défaut un modèle local Index-Translate 9B via llama.cpp ; d’autres fournisseurs locaux ou en ligne sont au choix."
          },
          {
            "q": "Fonctionne-t-il sans carte graphique ?",
            "a": "Non. La page matériel indique qu’il n’existe pas de mode processeur seul."
          },
          {
            "q": "Koharu est-il sûr ?",
            "a": "Pesez d’abord un point : selon le mainteneur, les versions officielles envoient des rapports de plantage avec capture de la fenêtre, sans réglage pour l’arrêter ; n’y ouvrez rien de confidentiel. Le code est public, et une compilation sans la clé de rapport n’envoie rien, selon le mainteneur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Koharu propose une chaîne manga locale complète à qui dispose d’un GPU compatible. Le signalement est la principale raison de prudence : de l’aveu du mainteneur, les versions officielles envoient des captures en cas d’erreur sans possibilité de refus. Vérifiez le ticket avant d’installer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[Politique de confidentialité](https://koharu.rs/privacy)",
          "[Dépôt GitHub](https://github.com/koharu-rs/koharu)",
          "[Version 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Fiche Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
          "[Fiche Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review)",
          "[Fiche LibreTranslate](/fr/power-local-llm/libretranslate-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Análisis de Koharu: traduce manga en tu propia GPU",
    "seoTitle": "Análisis de Koharu: traduce manga en tu propia GPU",
    "intro": "Koharu es un traductor de manga de escritorio y de código abierto que detecta, lee, borra y vuelve a rotular el texto con modelos en tu GPU. Este análisis se basa en la web y la documentación oficiales, la página de privacidad, el repositorio de GitHub, el código fuente y las incidencias.",
    "metaDescription": "Análisis de Koharu: traductor de manga gratuito y de código abierto con OCR, limpieza, traducción y rotulación en tu GPU. Instalación y privacidad.",
    "twitterDescription": "Una app gratuita lee, limpia, traduce y rotula páginas de manga con IA local en tu GPU, con exportación PSD por capas.",
    "audience": "Lectores y traductores de manga con GPU compatible que quieren traducir en local y saber qué envían las versiones oficiales.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "koharu reseña",
    "targetKeywords": [
      "koharu reseña",
      "koharu traductor de manga",
      "koharu privacidad",
      "traductor de manga local",
      "koharu requisitos"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu traduce y rotula páginas de manga con modelos de IA locales en tu GPU: localiza los bocadillos, lee el texto, lo borra y escribe la traducción, con exportación PSD por capas.** Es gratuito y de código abierto. Según el mantenedor, las versiones oficiales también envían informes de errores con una captura de la ventana, sin opción para desactivarlo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Koharu traducir manga con un modelo local?",
        "answer": "Sí. Por defecto usa un modelo local Index-Translate 9B mediante llama.cpp, y la detección, el OCR y la limpieza también se ejecutan en tu equipo. Según el mantenedor, las versiones oficiales sí envían informes de fallos con captura de la ventana.",
        "bullets": [
          "Según el mantenedor, no habrá aviso de consentimiento ni interruptor.",
          "Una compilación sin la clave de informes no envía nada, según el mantenedor.",
          "Se requiere una GPU compatible; no hay modo solo CPU."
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
        "label": "¿Qué es Koharu?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Instalar Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte para modelos locales",
        "anchor": "local-model-support"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Koharu es una app de traducción de manga que ejecuta detección, OCR, limpieza, traducción y rotulado en tu equipo, con proveedores en la nube opcionales."
          },
          {
            "type": "plain-terms",
            "text": "Abres una página y la app encuentra los bocadillos, los lee, los traduce y escribe el texto nuevo."
          }
        ],
        "items": [
          "La razón principal para probarlo: una sola app cubre detección, OCR, limpieza, traducción y rotulación en tu GPU, y exporta PSD por capas, CBZ o PDF.",
          "Mantenimiento: la versión 0.128.0 salió el 23 de diciembre de 2026 y el código cambió el 31 de diciembre de 2026, así que no se aplica aviso de proyecto parado.",
          "Licencia: MIT o Apache-2.0, según el repositorio.",
          "Plataformas: Windows x64, macOS 26 o posterior en Apple silicon y Linux en x86-64 o ARM64.",
          "Modelos: Index-Translate 9B local por defecto; Ollama, LM Studio y proveedores alojados son opcionales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes citadas abajo, consultadas el 1 de enero de 2027, y en un comentario del mantenedor del 9 de diciembre de 2026. PromptQuorum no ha probado Koharu en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Informes de fallos y errores.** En la [incidencia #1961](https://github.com/koharu-rs/koharu/issues/1961), el mantenedor escribe que las versiones oficiales los envían con captura de ventana, registros, trazas e identificador de máquina, y que no habrá interruptor.",
          "**Qué configura el código.** En la versión 0.128.0, el código activa datos personales en los informes de Sentry y la reproducción de sesión sin enmascarar texto ni medios; no observamos el tráfico.",
          "**Hardware.** NVIDIA Turing o posterior con controlador reciente, AMD con ROCm, Apple silicon o Vulkan; incluso abrir un proyecto necesita la GPU.",
          "**Descargas.** El primer arranque baja entornos, pesos de modelos y fuentes de GitHub, PyPI, AMD y Hugging Face.",
          "**Derechos.** La galería integrada lee sitios comerciales de manga; la documentación dice que se aplican sus condiciones."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "¿Qué es Koharu?",
        "content": [
          "**Koharu es una app de escritorio en Rust para traducir manga: detección de texto, OCR en japonés, chino, coreano e inglés, inpainting, traducción y rotulado.** Exporta imágenes, PSD, CBZ y PDF e incluye un servidor MCP para agentes.",
          "La traducción puede usar un modelo GGUF local con llama.cpp, Ollama, LM Studio o un servidor compatible con OpenAI. También ofrece APIs en la nube e inicios de sesión con cuenta; un proveedor en la nube recibe el texto de la página, y la imagen si la visión está activada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Descarga el instalador para tu sistema desde GitHub Releases.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis y de código abierto"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[koharu.rs](https://koharu.rs)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "El AppImage de Linux necesita GTK 4. En todas las plataformas hace falta una GPU compatible."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar Koharu",
        "content": "**De la descarga a la primera página exportada en seis pasos** ([instalación](https://koharu.rs/installation), [inicio rápido](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "Instala desde las [versiones de GitHub](https://github.com/koharu-rs/koharu/releases/latest), o con `winget install --id mayocream.koharu` en Windows y `brew install --cask koharu` en macOS.",
          "Compara tu GPU y controlador con la [página de hardware](https://koharu.rs/hardware).",
          "Crea un proyecto e importa páginas con **File → Import Pages**.",
          "Elige un modelo y un idioma de destino en el selector de procesamiento.",
          "Deja marcadas las cuatro etapas y pulsa **Run**; la primera ejecución descarga motores y modelos.",
          "Revisa el texto, ajusta las fuentes y exporta con **File → Export Project**."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**Koharu necesita una GPU compatible; no hay modo solo CPU** ([hardware](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: clase Turing o posterior con controlador de la serie R580 o posterior.",
          "AMD: ROCm 10.2 en Windows y Linux x86-64, según la tarjeta y el controlador.",
          "Los Mac con Apple silicon usan Metal; macOS 26 o posterior.",
          "Vulkan también funciona; detección, OCR y LaMa se ejecutan entonces en el procesador, más despacio.",
          "Los modelos permanecen cargados, así que la memoria se acumula; si uno no cabe, el error indica la memoria libre."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Soporte para modelos locales",
        "content": "**La traducción local se ejecuta dentro de la app con llama.cpp, con Index-Translate 9B por defecto** ([proveedores](https://koharu.rs/models/providers)). Entre otras familias locales figuran Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4 y Qwen. Ollama, LM Studio o un servidor compatible con OpenAI se conectan con una URL base. Cada modelo local se descarga de Hugging Face la primera vez."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": "**Tareas habituales según la documentación.**",
        "items": [
          "Traducir una página, corregir OCR y texto y exportar un PSD por capas para seguir rotulando.",
          "Definir un alcance y repetir solo las etapas necesarias en un capítulo.",
          "Pintar rotulación olvidada con **Remove** para reconstruir la zona.",
          "Dejar que un agente de IA trabaje en un proyecto mediante el servidor MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": "**De la [guía de solución de problemas](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "Falta de memoria: elige un modelo menor o modelos más ligeros en las otras etapas.",
          "Servidor compatible que falla: la URL base debe terminar en `/v1`, y desactiva **Vision** en modelos solo de texto.",
          "Primera ejecución atascada: GitHub, PyPI, AMD y Hugging Face deben ser accesibles.",
          "Compartir un registro sin ocultar nombres de archivo, texto de las páginas y credenciales."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El mantenedor afirma que las versiones oficiales notifican fallos y errores a Sentry y que es intencionado.** El comentario del 9 de diciembre de 2026 cita captura de ventana, registros, trazas e identificador de máquina, así que un informe puede mostrar la página o el nombre del archivo en pantalla.",
          "La página de privacidad menciona Sentry, direcciones IP, URL, rutas de archivo e identificadores, pero no capturas. Si te importa, no abras material sensible en una versión oficial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Traductores y lectores de manga** con GPU compatible que acepten el envío automático de errores.",
          "**Desarrolladores** que puedan compilar sin la función de informes.",
          "**No es para equipos sin GPU ni documentos privados.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Plataformas": "Chrome, Edge, Firefox, iOS, Android",
            "Precio / licencia": "Freemium",
            "Diferencia clave": "Extensión de navegador y móvil para webs y documentos, no una estación de manga"
          },
          {
            "App": "[Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Traduce libros enteros y subtítulos con un modelo local, sin rotular imágenes"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Linux, Docker, Windows, macOS",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "API de traducción autoalojada para texto plano"
          }
        ],
        "note": "El alcance de estas herramientas difiere mucho."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo desactivar los informes?",
            "a": "En las versiones oficiales no, según el mantenedor; una compilación sin clave de Sentry no envía nada, según el mantenedor."
          },
          {
            "q": "¿Qué modelo de traducción usa?",
            "a": "Por defecto un modelo local Index-Translate 9B con llama.cpp; se pueden elegir otros proveedores locales o en la nube."
          },
          {
            "q": "¿Funciona sin tarjeta gráfica?",
            "a": "No. La página de hardware dice que no hay modo solo CPU."
          },
          {
            "q": "¿Es seguro usar Koharu?",
            "a": "Valora primero un punto: según el mantenedor, las versiones oficiales envían informes de fallos con captura de la ventana y sin ajuste para desactivarlo, así que no abras material sensible en ellas. El código es público y una compilación propia sin la clave de envío no manda nada, según el mantenedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Koharu ofrece una cadena local completa de manga a quien tenga una GPU compatible. El envío de informes es el principal motivo de cautela: según el propio mantenedor, las versiones oficiales mandan capturas cuando hay errores y no se puede rechazar. Revisa la incidencia antes de instalar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[Política de privacidad](https://koharu.rs/privacy)",
          "[Repositorio de GitHub](https://github.com/koharu-rs/koharu)",
          "[Versión 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immersive Translate](/es/power-local-llm/immersive-translate-review)",
          "[Reseña de Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review)",
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review)",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Avaliação do Koharu: traduza mangá na sua própria GPU",
    "seoTitle": "Avaliação do Koharu: traduza mangá na sua própria GPU",
    "intro": "O Koharu é um tradutor de mangá de desktop e de código aberto que detecta, lê, apaga e reescreve o texto com modelos na sua GPU. Esta análise se baseia no site e na documentação oficiais, na página de privacidade, no repositório do GitHub, no código-fonte e nas issues.",
    "metaDescription": "Avaliação do Koharu: tradutor de mangá gratuito e de código aberto com OCR, limpeza, tradução e letreiramento na sua GPU. Instalação e privacidade.",
    "twitterDescription": "Um app gratuito lê, limpa, traduz e letreira páginas de mangá com IA local na sua GPU, com exportação em PSD com camadas.",
    "audience": "Leitores e tradutores de mangá com GPU compatível que querem traduzir localmente e saber o que as versões oficiais enviam.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "koharu análise",
    "targetKeywords": [
      "koharu análise",
      "koharu tradutor de mangá",
      "koharu privacidade",
      "tradutor de mangá local",
      "koharu requisitos"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**O Koharu traduz e letreira páginas de mangá com modelos de IA locais na sua GPU: encontra os balões, lê o texto, apaga e escreve a tradução, com exportação em PSD com camadas.** É gratuito e de código aberto. Segundo o mantenedor, as versões oficiais também enviam relatórios de erro com captura da janela, sem opção para desligar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Koharu traduz mangá com um modelo local?",
        "answer": "Sim. Por padrão ele usa um modelo local Index-Translate 9B via llama.cpp, e detecção, OCR e limpeza também rodam na sua máquina. Segundo o mantenedor, as versões oficiais enviam, porém, relatórios de falha com captura da janela.",
        "bullets": [
          "Segundo o mantenedor, não haverá pedido de consentimento nem chave para desligar.",
          "Uma compilação sem a chave de relatórios não envia nada, diz o mantenedor.",
          "É preciso uma GPU compatível; não há modo só com CPU."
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
        "label": "O que é o Koharu?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Instalar o Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-model-support"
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
            "text": "O Koharu é um app de tradução de mangá que faz detecção, OCR, limpeza, tradução e letreiramento no seu computador, com provedores na nuvem opcionais."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma página e o app encontra os balões, lê, traduz e escreve o novo texto."
          }
        ],
        "items": [
          "O principal motivo para testar: um único app faz detecção, OCR, limpeza, tradução e letreiramento na sua GPU e exporta PSD com camadas, CBZ ou PDF.",
          "Manutenção: a versão 0.128.0 saiu em 23 de dezembro de 2026 e o código mudou em 31 de dezembro de 2026, então não há alerta de projeto abandonado.",
          "Licença: MIT ou Apache-2.0, segundo o repositório.",
          "Plataformas: Windows x64, macOS 26 ou posterior em Apple silicon e Linux em x86-64 ou ARM64.",
          "Modelos: Index-Translate 9B local por padrão; Ollama, LM Studio e provedores hospedados são opcionais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 1º de janeiro de 2027, e em um comentário do mantenedor de 9 de dezembro de 2026. A PromptQuorum não testou o Koharu na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Relatórios de falha e erro.** No [chamado #1961](https://github.com/koharu-rs/koharu/issues/1961), o mantenedor escreve que as versões oficiais os enviam com captura da janela, logs, traces e ID da máquina, e que não haverá chave para desligar.",
          "**O que o código configura.** Na versão 0.128.0, o código ativa dados pessoais nos relatórios do Sentry e a repetição de sessão sem mascarar texto nem mídia; não observamos o tráfego.",
          "**Hardware.** NVIDIA Turing ou mais nova com driver recente, AMD via ROCm, Apple silicon ou Vulkan; até abrir um projeto exige a GPU.",
          "**Downloads.** A primeira execução baixa ambientes, pesos de modelos e fontes do GitHub, PyPI, AMD e Hugging Face.",
          "**Direitos.** A galeria embutida lê sites comerciais de mangá; a documentação diz que valem os termos de cada site."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "O que é o Koharu?",
        "content": [
          "**O Koharu é um app de desktop em Rust para traduzir mangá: detecção de texto, OCR em japonês, chinês, coreano e inglês, inpainting, tradução e letreiramento.** Exporta imagens, PSD, CBZ e PDF e inclui um servidor MCP para agentes.",
          "A tradução pode usar um modelo GGUF local com llama.cpp, Ollama, LM Studio ou um servidor compatível com OpenAI. Há também APIs na nuvem e logins por conta; um provedor na nuvem recebe o texto da página e a imagem quando a visão está ativada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "Opção": "macOS",
            "Como obter": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "Opção": "Linux",
            "Como obter": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis e de código aberto"
          },
          {
            "Opção": "Site",
            "Como obter": "[koharu.rs](https://koharu.rs)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "O AppImage do Linux precisa do GTK 4. Em todas as plataformas é necessária uma GPU compatível."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar o Koharu",
        "content": "**Do download à primeira página exportada em seis passos** ([instalação](https://koharu.rs/installation), [início rápido](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "Instale pelas [versões do GitHub](https://github.com/koharu-rs/koharu/releases/latest), ou com `winget install --id mayocream.koharu` no Windows e `brew install --cask koharu` no macOS.",
          "Compare sua GPU e o driver com a [página de hardware](https://koharu.rs/hardware).",
          "Crie um projeto e importe páginas em **File → Import Pages**.",
          "Escolha um modelo e um idioma de destino no seletor de processamento.",
          "Deixe as quatro etapas marcadas e clique em **Run**; a primeira execução baixa os motores e modelos.",
          "Revise o texto, ajuste as fontes e exporte em **File → Export Project**."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**O Koharu precisa de uma GPU compatível; não há modo só CPU** ([hardware](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: classe Turing ou mais nova com driver da série R580 ou posterior.",
          "AMD: ROCm 10.2 no Windows e Linux x86-64, conforme a placa e o driver.",
          "Macs com Apple silicon usam Metal; macOS 26 ou posterior.",
          "Vulkan também funciona; detecção, OCR e LaMa rodam então no processador, mais devagar.",
          "Os modelos ficam carregados, então a memória se acumula; se um não couber, o erro informa a memória livre."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Suporte a modelos locais",
        "content": "**A tradução local roda dentro do app via llama.cpp, com Index-Translate 9B como padrão** ([provedores](https://koharu.rs/models/providers)). Entre outras famílias locais estão Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4 e Qwen. Ollama, LM Studio ou um servidor compatível com OpenAI se conectam por uma URL base. Cada modelo local é baixado do Hugging Face na primeira vez."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": "**Tarefas comuns segundo a documentação.**",
        "items": [
          "Traduzir uma página, corrigir OCR e texto e exportar um PSD com camadas para continuar o letreiramento.",
          "Definir um escopo e repetir só as etapas necessárias em um capítulo.",
          "Pintar letras esquecidas com **Remove** para reconstruir a área.",
          "Deixar um agente de IA trabalhar em um projeto pelo servidor MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": "**Do [guia de solução de problemas](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "Falta de memória: escolha um modelo menor ou modelos mais leves nas outras etapas.",
          "Servidor compatível falhando: a URL base deve terminar em `/v1`, e desligue **Vision** em modelos só de texto.",
          "Primeira execução travada: GitHub, PyPI, AMD e Hugging Face precisam estar acessíveis.",
          "Compartilhar um log sem ocultar nomes de arquivo, texto das páginas e credenciais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O mantenedor afirma que as versões oficiais reportam falhas e erros ao Sentry e que isso é intencional.** O comentário de 9 de dezembro de 2026 cita captura da janela, logs, traces e ID da máquina, então um relatório pode mostrar a página ou o nome do arquivo na tela.",
          "A página de privacidade menciona Sentry, endereços IP, URLs, caminhos de arquivo e identificadores, mas não capturas. Se isso importa, não abra material sensível em uma versão oficial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Tradutores e leitores de mangá** com GPU compatível que aceitem o envio automático de erros.",
          "**Desenvolvedores** que possam compilar sem a função de relatórios.",
          "**Não serve para PCs sem GPU nem documentos privados.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Plataformas": "Chrome, Edge, Firefox, iOS, Android",
            "Preço / licença": "Freemium",
            "Principal diferença": "Extensão de navegador e celular para sites e documentos, não uma estação de mangá"
          },
          {
            "App": "[Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Traduz livros inteiros e legendas com modelo local, sem letreirar imagens"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Linux, Docker, Windows, macOS",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "API de tradução auto-hospedada para texto puro"
          }
        ],
        "note": "O escopo dessas ferramentas varia muito."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso desligar os relatórios?",
            "a": "Nas versões oficiais não, segundo o mantenedor; uma compilação sem a chave do Sentry não envia nada, segundo o mantenedor."
          },
          {
            "q": "Qual modelo de tradução ele usa?",
            "a": "Por padrão um modelo local Index-Translate 9B com llama.cpp; dá para escolher outros provedores locais ou na nuvem."
          },
          {
            "q": "Roda sem placa de vídeo?",
            "a": "Não. A página de hardware diz que não há modo só com CPU."
          },
          {
            "q": "É seguro usar o Koharu?",
            "a": "Pese primeiro um ponto: segundo o mantenedor, as versões oficiais enviam relatórios de falha com captura da janela e sem opção de desligar, então não abra material sensível nelas. O código é público, e uma compilação própria sem a chave de envio não manda nada, segundo o mantenedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Koharu oferece um fluxo local completo de mangá para quem tem GPU compatível. O envio de relatórios é o principal motivo de cautela: pelo próprio mantenedor, as versões oficiais mandam capturas em erros e não há como recusar. Confira o chamado antes de instalar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[Política de privacidade](https://koharu.rs/privacy)",
          "[Repositório no GitHub](https://github.com/koharu-rs/koharu)",
          "[Versão 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
          "[Análise do Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review)",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review)",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Koharuレビュー：自分のGPUで漫画を翻訳",
    "seoTitle": "Koharuレビュー：自分のGPUで漫画を翻訳",
    "intro": "Koharuは、漫画の文字の検出、読み取り、消去、写植を自分のGPU上のモデルで行うオープンソースのデスクトップ翻訳ソフトです。本レビューは公式サイトとドキュメント、プライバシーページ、GitHubリポジトリ、ソースコード、Issueに基づきます。",
    "metaDescription": "Koharuレビュー。OCR、文字消し、翻訳、写植を自分のGPU上で行う無料のオープンソース漫画翻訳ソフトです。導入手順、必要なハードウェア、モデル、プライバシーを解説します。",
    "twitterDescription": "1つの無料アプリが漫画ページの読み取り、文字消し、翻訳、写植を自分のGPUのローカルAIで行い、レイヤー付きPSDで書き出せます。",
    "audience": "対応GPUを持ち、漫画をローカルで翻訳したい読者や翻訳者で、公式版が何を送信するかを知りたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Koharu レビュー",
    "targetKeywords": [
      "Koharu レビュー",
      "Koharu 漫画翻訳",
      "Koharu プライバシー",
      "ローカル 漫画翻訳ソフト",
      "Koharu 動作環境"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharuは自分のGPU上のローカルAIモデルで漫画ページを翻訳して写植します。吹き出しを見つけ、文字を読み取り、消して訳文を入れ、レイヤー付きPSDで書き出せます。** 無料のオープンソースです。開発者によると、公式版はウィンドウの画面画像を含むエラー報告も送信し、停止する方法はありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Koharuはローカルモデルで漫画を翻訳できますか。",
        "answer": "できます。既定ではllama.cpp経由のローカルモデルIndex-Translate 9Bを使い、文字検出、OCR、文字消しも自分のマシンで動きます。ただし開発者によると、公式版は画面画像を含むクラッシュ報告を送信します。",
        "bullets": [
          "開発者は、同意確認も停止スイッチも設けないとしています。",
          "報告用キーなしでソースからビルドすれば何も送らないと述べています。",
          "対応GPUが必須で、CPUのみのモードはありません。"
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
        "label": "Koharuとは",
        "anchor": "what-is-koharu"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Koharuの導入手順",
        "anchor": "setup-steps"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-model-support"
      },
      {
        "label": "使い方の例",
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
        "label": "競合と代替アプリ",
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
            "text": "Koharuは、検出、OCR、文字消し、翻訳、写植をPC上で実行する漫画翻訳アプリで、クラウドの提供元も任意で使えます。"
          },
          {
            "type": "plain-terms",
            "text": "ページを開くと、吹き出しを見つけて読み取り、翻訳して新しい文字を書き込みます。"
          }
        ],
        "items": [
          "試す主な理由：検出、OCR、文字消し、翻訳、写植を1つのアプリが自分のGPUで行い、レイヤー付きPSD、CBZ、PDFで書き出せます。",
          "保守状況：バージョン0.128.0は2026年12月23日公開、コードは2026年12月31日に変更されており、放置の警告は対象外です。",
          "ライセンス：リポジトリによるとMITまたはApache-2.0。",
          "対応：Windows x64、Apple siliconのmacOS 26以降、x86-64またはARM64のLinux。",
          "モデル：既定はローカルのIndex-Translate 9B。Ollama、LM Studio、ホスト型は任意です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の出典（2027年1月1日確認）と2026年12月9日の開発者コメントに基づきます。PromptQuorumはKoharuの実機検証をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**クラッシュとエラーの報告。** [Issue #1961](https://github.com/koharu-rs/koharu/issues/1961)で開発者は、公式版が画面画像、ログ、トレース、端末IDを含めて送り、停止設定は設けないと書いています。",
          "**コード上の設定。** 0.128.0のソースは、Sentry報告の個人データ送信と、文字や画像を隠さないセッション再生を有効にしています。通信そのものは確認していません。",
          "**ハードウェア。** 新しいドライバーを入れたNVIDIA Turing以降、ROCm対応のAMD、Apple silicon、またはVulkanが必要で、プロジェクトを開くだけでもGPUが要ります。",
          "**ダウンロード。** 初回起動時に、実行環境、モデルの重み、フォントをGitHub、PyPI、AMD、Hugging Faceから取得します。",
          "**権利。** 内蔵ギャラリーは商用の漫画サイトを読み込みます。ドキュメントは各サイトの規約が適用されるとしています。"
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "Koharuとは",
        "content": [
          "**KoharuはRust製の漫画翻訳デスクトップアプリで、文字検出、日本語・中国語・韓国語・英語のOCR、インペイント、翻訳、写植を備えます。** 画像、PSD、CBZ、PDFを書き出せ、エージェント向けのMCPサーバーもあります。",
          "翻訳にはllama.cpp経由のローカルGGUFモデル、Ollama、LM Studio、OpenAI互換サーバーを使えます。クラウドAPIやアカウント連携もあり、クラウド提供元にはページの文字が、画像認識をオンにするとページ画像も送られます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**お使いのOS向けのインストーラーをGitHub Releasesから入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "項目": "macOS",
            "入手方法": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "項目": "Linux",
            "入手方法": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "項目": "価格",
            "入手方法": "無料・オープンソース"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[koharu.rs](https://koharu.rs)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "LinuxのAppImageにはGTK 4が必要です。どのOSでも対応GPUが必要です。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "Koharuの導入手順",
        "content": "**ダウンロードから最初のページの書き出しまで6つの手順です**（[インストール](https://koharu.rs/installation)、[クイックスタート](https://koharu.rs/quickstart)）。",
        "numberedItems": [
          "[GitHubのリリース](https://github.com/koharu-rs/koharu/releases/latest)から入れるか、Windowsは `winget install --id mayocream.koharu`、macOSは `brew install --cask koharu` を使います。",
          "GPUとドライバーを[ハードウェアのページ](https://koharu.rs/hardware)で確認します。",
          "プロジェクトを作り、**File → Import Pages** でページを読み込みます。",
          "処理の選択欄でモデルと翻訳先の言語を選びます。",
          "4つの工程を選んだまま **Run** を押します。初回はランタイムとモデルをダウンロードします。",
          "本文を確認して書体を調整し、**File → Export Project** で書き出します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": "**Koharuには対応GPUが必要で、CPUのみのモードはありません**（[ハードウェア](https://koharu.rs/hardware)）。",
        "items": [
          "NVIDIA：Turing世代以降で、R580系以降のドライバー。",
          "AMD：x86-64のWindowsとLinuxでROCm 10.2。カードとドライバーによります。",
          "Apple siliconのMacはMetalを使用。macOS 26以降。",
          "Vulkanでも動きますが、検出、OCR、LaMaはCPUで動くため遅くなります。",
          "モデルは読み込んだままになるためメモリは積み上がり、収まらない場合は空きメモリを示すエラーになります。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "ローカルモデル対応",
        "content": "**ローカル翻訳はアプリ内のllama.cppで動き、既定はIndex-Translate 9Bです**（[提供元](https://koharu.rs/models/providers)）。ほかにHy-MT3、PLaMo 3 Translate、Sakura、Gemma 4、Qwenなどがあります。Ollama、LM Studio、OpenAI互換サーバーはベースURLで接続できます。各モデルは初回実行時にHugging Faceから取得します。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "content": "**ドキュメントにある代表的な使い方です。**",
        "items": [
          "1ページを翻訳し、OCRと訳文を直して、続きの写植用にレイヤー付きPSDで書き出す。",
          "範囲を指定し、章全体で必要な工程だけを再実行する。",
          "消し残した原文は **Remove** で塗って修復する。",
          "MCPサーバー経由でAIエージェントにプロジェクトを作業させる。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": "**[トラブルシューティング](https://koharu.rs/reference/troubleshooting)に基づきます。**",
        "items": [
          "メモリ不足：小さいモデルか、他の工程に軽いモデルを選びます。",
          "互換サーバーが失敗する：ベースURLは `/v1` までにし、テキスト専用モデルでは **Vision** をオフにします。",
          "初回実行が止まる：GitHub、PyPI、AMD、Hugging Faceに接続できる必要があります。",
          "ファイル名、ページの文章、認証情報を伏せずにログを共有する。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者は、公式版がクラッシュとエラーをSentryへ報告するのは意図した仕様だと述べています。** 2026年12月9日のコメントには画面画像、ログ、トレース、端末IDが挙げられており、報告に表示中の漫画ページやファイル名が写る可能性があります。",
          "プライバシーページはSentry、IPアドレス、URL、ファイルパス、識別子に触れていますが、画面画像には触れていません。気になる場合は、公式版で機密性のあるものを開かないでください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**対応GPUを持つ漫画の翻訳者や読者**で、エラーの自動報告を受け入れられる人。",
          "**報告機能を外してソースからビルドできる**開発者。",
          "**CPUのみのPCや非公開文書には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応OS": "Chrome, Edge, Firefox, iOS, Android",
            "価格／ライセンス": "Freemium",
            "主な違い": "漫画制作向けではなく、Webページや文書向けのブラウザー・スマホ拡張"
          },
          {
            "アプリ": "[Translate Books with LLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "本や字幕ファイル全体をローカルモデルで翻訳し、画像への写植はしません"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応OS": "Linux, Docker, Windows, macOS",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "テキスト向けの自己ホスト型翻訳API"
          }
        ],
        "note": "これらのツールは対象範囲が大きく異なります。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "クラッシュ報告は停止できますか？",
            "a": "開発者によると公式版ではできません。Sentryのキーなしで自分でビルドすれば送信されないとしています。"
          },
          {
            "q": "どの翻訳モデルを使いますか？",
            "a": "標準はllama.cpp経由のローカルなIndex-Translate 9Bで、他のローカルやクラウドの提供元も選べます。"
          },
          {
            "q": "グラフィックボードなしで動きますか？",
            "a": "いいえ。ハードウェアページにはCPUのみのモードはないとあります。"
          },
          {
            "q": "Koharuは安全ですか。",
            "a": "まず1点を確認してください。開発者によると、公式版は画面画像を含むクラッシュ報告を送信し、停止設定はありません。機密の内容は開かないでください。ソースは公開されており、開発者によると報告用のキーなしで自分でビルドすれば何も送信されません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Koharuは、対応GPUがあれば漫画翻訳の全工程をローカルで行える構成です。注意すべき最大の点は報告の仕組みで、開発者自身の説明では公式版はエラー時に画面画像を送り、拒否できません。導入前にIssueで変更の有無を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[プライバシーポリシー](https://koharu.rs/privacy)",
          "[GitHubリポジトリ](https://github.com/koharu-rs/koharu)",
          "[リリース 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review)",
          "[Translate Books with LLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review)",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Koharu 评测：在自己的 GPU 上翻译漫画",
    "seoTitle": "Koharu 评测：在自己的 GPU 上翻译漫画",
    "intro": "Koharu 是一款开源桌面漫画翻译软件，用你 GPU 上的模型检测、读取、擦除并重新嵌入漫画文字。本评测依据官方网站与文档、隐私页面、GitHub 仓库、源代码和问题追踪。",
    "metaDescription": "Koharu 评测：一款免费开源的漫画翻译软件，在你自己的 GPU 上完成文字识别、去字、翻译和嵌字。本文介绍安装步骤、硬件要求、本地模型、常见错误以及隐私与错误报告。",
    "twitterDescription": "一款免费应用用你 GPU 上的本地 AI 完成漫画页面的识别、去字、翻译和嵌字，并可导出分层 PSD。",
    "audience": "拥有受支持显卡、想在本机翻译漫画，并需要了解官方版本会回传哪些信息的读者和译者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Koharu 评测",
    "targetKeywords": [
      "Koharu 评测",
      "Koharu 漫画翻译",
      "Koharu 隐私",
      "本地漫画翻译软件",
      "Koharu 硬件要求"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu 用你自己 GPU 上的本地 AI 模型翻译漫画并嵌字：找出对话框、读取文字、去除原文并写入译文，还能导出分层 PSD。** 它免费且开源。据维护者称，官方版本还会发送包含窗口截图的错误报告，且没有关闭开关。",
    "quickAnswerTop": {
      "zh": {
        "question": "Koharu 能用本地模型翻译漫画吗？",
        "answer": "可以。默认通过 llama.cpp 使用本地 Index-Translate 9B 模型，文字检测、OCR 和去字也在你的机器上运行。不过维护者称官方版本会发送带窗口截图的崩溃与错误报告。",
        "bullets": [
          "维护者表示不会提供同意提示或开关。",
          "维护者称用源码编译且不带上报密钥则不发送任何内容。",
          "必须有受支持的 GPU，没有纯 CPU 模式。"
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
        "label": "Koharu 是什么？",
        "anchor": "what-is-koharu"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装 Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-model-support"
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
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "同类应用与替代方案",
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
            "text": "Koharu 是一款漫画翻译应用，在本机完成检测、OCR、去字、翻译和嵌字，也可选用云端服务商。"
          },
          {
            "type": "plain-terms",
            "text": "打开一页，应用找到对话框、读出文字、翻译并写上新文字。"
          }
        ],
        "items": [
          "值得一试的主要理由：一个应用在你的 GPU 上完成检测、OCR、去字、翻译和嵌字，并可导出分层 PSD、CBZ 或 PDF。",
          "维护情况：0.128.0 版本于 2026年12月23日发布，代码在 2026年12月31日有改动，因此不适用“项目停更”提醒。",
          "许可证：据仓库为 MIT 或 Apache-2.0。",
          "平台：Windows x64、Apple 芯片上的 macOS 26 及以上、x86-64 或 ARM64 的 Linux。",
          "模型：默认本地 Index-Translate 9B；Ollama、LM Studio 和托管服务可选。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源（查阅于 2027年1月1日）以及维护者 2026年12月9日的评论。PromptQuorum 未对 Koharu 做过实机测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**崩溃和错误报告。** 维护者在 [Issue #1961](https://github.com/koharu-rs/koharu/issues/1961) 中写道，官方版本会连同窗口截图、日志、追踪数据和机器 ID 一起发送，并且不会提供开关。",
          "**代码中的配置。** 0.128.0 版源码在 Sentry 报告中启用个人数据，并开启不遮盖文字和媒体的会话回放；本文没有观测实际流量。",
          "**硬件。** 需要装有新驱动的 NVIDIA Turing 及以上、支持 ROCm 的 AMD、Apple 芯片或 Vulkan；即使只打开项目也需要 GPU。",
          "**下载。** 首次运行会从 GitHub、PyPI、AMD 和 Hugging Face 下载运行库、模型权重和字体。",
          "**版权。** 内置图库读取商业漫画网站；文档指出各网站条款适用。"
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "Koharu 是什么？",
        "content": [
          "**Koharu 是用 Rust 编写的漫画翻译桌面应用，包含文字检测、日中韩英 OCR、图像修复、翻译和嵌字。** 可导出图片、PSD、CBZ 和 PDF，并为智能代理提供 MCP 服务器。",
          "翻译可用 llama.cpp 运行本地 GGUF 模型，也可用 Ollama、LM Studio 或 OpenAI 兼容服务器。另有云端 API 和账号登录方式；云端服务商会收到页面文字，开启视觉选项时还会收到页面图片。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub Releases 下载适合你系统的安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "项目": "macOS",
            "获取方式": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "项目": "Linux",
            "获取方式": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "项目": "价格",
            "获取方式": "免费开源"
          },
          {
            "项目": "官网",
            "获取方式": "[koharu.rs](https://koharu.rs)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "Linux 的 AppImage 需要 GTK 4。所有平台都需要受支持的 GPU。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "安装 Koharu",
        "content": "**从下载到导出第一页共六步**（[安装](https://koharu.rs/installation)、[快速入门](https://koharu.rs/quickstart)）。",
        "numberedItems": [
          "从 [GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest) 安装，Windows 也可用 `winget install --id mayocream.koharu`，macOS 可用 `brew install --cask koharu`。",
          "对照[硬件页面](https://koharu.rs/hardware)检查显卡和驱动。",
          "新建项目，通过 **File → Import Pages** 导入页面。",
          "在处理选择器中选定模型和目标语言。",
          "保持四个阶段全部勾选，点击 **Run**；首次运行会下载运行库和模型。",
          "校对文字、调整字体，再用 **File → Export Project** 导出。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": "**Koharu 需要受支持的 GPU，没有纯 CPU 模式**（[硬件](https://koharu.rs/hardware)）。",
        "items": [
          "NVIDIA：Turing 架构或更新，驱动为 R580 系列或更新。",
          "AMD：x86-64 Windows 和 Linux 上的 ROCm 10.2，取决于具体显卡和驱动。",
          "Apple 芯片 Mac 使用 Metal；需 macOS 26 及以上。",
          "Vulkan 也可用，但检测、OCR 和 LaMa 会在 CPU 上运行，速度较慢。",
          "模型会一直保持加载，内存占用叠加；放不下时报错会显示剩余内存。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "本地模型支持",
        "content": "**本地翻译在应用内通过 llama.cpp 运行，默认模型是 Index-Translate 9B**（[提供方](https://koharu.rs/models/providers)）。其他本地系列包括 Hy-MT3、PLaMo 3 Translate、Sakura、Gemma 4 和 Qwen。Ollama、LM Studio 或 OpenAI 兼容服务器可通过基础 URL 连接。每个本地模型首次运行时从 Hugging Face 下载。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": "**文档中的常见用法。**",
        "items": [
          "翻译一页，修正 OCR 和措辞，导出分层 PSD 继续嵌字。",
          "设定范围，在整章中只重跑需要的阶段。",
          "用 **Remove** 涂掉漏掉的原文以修复该区域。",
          "通过 MCP 服务器让 AI 智能体处理项目。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": "**来自[故障排查指南](https://koharu.rs/reference/troubleshooting)。**",
        "items": [
          "内存不足：换更小的模型，或让其他阶段使用更轻的模型。",
          "兼容服务器失败：基础 URL 应到 `/v1` 为止，纯文本模型请关闭 **Vision**。",
          "首次运行卡住：需能访问 GitHub、PyPI、AMD 和 Hugging Face。",
          "分享日志前没有遮盖文件名、页面文字和凭据。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**维护者称官方版本向 Sentry 上报崩溃和错误，并且是有意为之。** 2026年12月9日的评论列出窗口截图、日志、追踪数据和机器 ID，因此报告可能包含屏幕上的漫画页面或文件名。",
          "隐私页面提到 Sentry、IP 地址、网址、文件路径和标识符，但未提到截图。若在意此事，请不要在官方版本中打开敏感内容。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**有受支持显卡的漫画译者和读者**，且能接受自动错误上报。",
          "**能从源码编译、去掉上报功能的**开发者。",
          "**不适合纯 CPU 电脑或私密文档。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类应用与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "平台": "Chrome, Edge, Firefox, iOS, Android",
            "价格／许可证": "Freemium",
            "主要区别": "面向网页和文档的浏览器与手机扩展，而非漫画工作台"
          },
          {
            "应用": "[Translate Books with LLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "用本地模型翻译整本书和字幕文件，不做图片嵌字"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "Linux, Docker, Windows, macOS",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "自托管的纯文本翻译 API"
          }
        ],
        "note": "这些工具的适用范围差别很大。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能关闭崩溃报告吗？",
            "a": "维护者称官方版本不能；维护者说不带 Sentry 密钥自行编译则不会发送。"
          },
          {
            "q": "默认用什么翻译模型？",
            "a": "默认通过 llama.cpp 运行本地 Index-Translate 9B 模型，也可选其他本地或云端服务。"
          },
          {
            "q": "没有显卡能运行吗？",
            "a": "不能。硬件页面称没有纯 CPU 模式。"
          },
          {
            "q": "使用 Koharu 安全吗？",
            "a": "请先权衡一点：据维护者称，官方版本会发送带窗口截图的崩溃与错误报告且没有开关，请勿在其中打开敏感内容。源代码公开；据维护者称，自行编译且不带上报密钥的版本不会发送任何内容。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对有受支持 GPU 的人，Koharu 提供了完整的本地漫画翻译流程。需要谨慎的主要原因是上报行为：按维护者自己的说法，官方版本在出错时发送截图且无法拒绝。安装前请查看该 Issue 是否有变化。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[隐私政策](https://koharu.rs/privacy)",
          "[GitHub 仓库](https://github.com/koharu-rs/koharu)",
          "[0.128.0 版本发布](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immersive Translate 评测](/zh/power-local-llm/immersive-translate-review)",
          "[Translate Books with LLMs 评测](/zh/power-local-llm/translate-books-with-llms-review)",
          "[LibreTranslate 评测](/zh/power-local-llm/libretranslate-review)",
          "[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Koharu: ترجمة المانغا على معالج رسوماتك",
    "seoTitle": "مراجعة Koharu: ترجمة المانغا على معالج رسوماتك",
    "intro": "Koharu مترجم مانغا لسطح المكتب مفتوح المصدر يكتشف النص ويقرؤه ويمحوه ويعيد كتابته بنماذج على معالج رسوماتك. تستند هذه المراجعة إلى الموقع والتوثيق الرسميين وصفحة الخصوصية ومستودع GitHub والشيفرة المصدرية وسجل المشكلات.",
    "metaDescription": "مراجعة Koharu: مترجم مانغا مجاني مفتوح المصدر يقوم بالتعرف على النص وتنظيفه وترجمته وكتابته على معالج رسوماتك. التثبيت والعتاد والخصوصية.",
    "twitterDescription": "تطبيق مجاني يقرأ صفحات المانغا وينظفها ويترجمها ويكتب الترجمة بذكاء اصطناعي محلي على معالج رسوماتك، مع تصدير PSD بطبقات.",
    "audience": "قرّاء المانغا ومترجموها ممن لديهم معالج رسوميات مدعوم ويريدون الترجمة محليًا ومعرفة ما ترسله النسخ الرسمية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة koharu",
    "targetKeywords": [
      "مراجعة koharu",
      "koharu ترجمة المانغا",
      "خصوصية koharu",
      "مترجم مانغا محلي",
      "متطلبات koharu"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**يترجم Koharu صفحات المانغا ويكتبها بنماذج ذكاء اصطناعي محلية على معالج رسوماتك: يحدد فقاعات الكلام ويقرأ النص ويزيله ويكتب الترجمة، مع تصدير PSD بطبقات.** وهو مجاني ومفتوح المصدر. وبحسب مشرفه ترسل النسخ الرسمية أيضًا تقارير أخطاء تتضمن لقطة للنافذة، دون خيار لإيقافها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Koharu ترجمة المانغا بنموذج محلي؟",
        "answer": "نعم. يستخدم افتراضيًا النموذج المحلي Index-Translate 9B عبر llama.cpp، ويعمل اكتشاف النص وOCR والتنظيف على جهازك أيضًا. غير أن المشرف يقول إن النسخ الرسمية ترسل تقارير أعطال مع لقطة للنافذة.",
        "bullets": [
          "يقول المشرف إنه لن يكون هناك طلب موافقة ولا مفتاح إيقاف.",
          "ويقول إن البناء من المصدر دون مفتاح التقارير لا يرسل شيئًا.",
          "يلزم معالج رسوميات مدعوم، ولا يوجد وضع للمعالج المركزي وحده."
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
        "label": "ما هو Koharu؟",
        "anchor": "what-is-koharu"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Koharu",
        "anchor": "setup-steps"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-model-support"
      },
      {
        "label": "أمثلة للاستخدام",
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
            "text": "Koharu تطبيق لترجمة المانغا ينفّذ الكشف وOCR والتنظيف والترجمة والخط على حاسوبك، مع مزوّدين سحابيين اختياريين."
          },
          {
            "type": "plain-terms",
            "text": "تفتح صفحة فيجد التطبيق فقاعات الكلام ويقرؤها ويترجمها ويكتب النص الجديد."
          }
        ],
        "items": [
          "السبب الأبرز لتجربته: تطبيق واحد يقوم بالاكتشاف وOCR والتنظيف والترجمة والكتابة على معالج رسوماتك، ويصدّر PSD بطبقات أو CBZ أو PDF.",
          "الصيانة: صدر الإصدار 0.128.0 في 23 ديسمبر 2026 وتغيرت الشيفرة في 31 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "الرخصة: MIT أو Apache-2.0 بحسب المستودع.",
          "المنصات: Windows x64 وmacOS 26 أو أحدث على Apple silicon وLinux على x86-64 أو ARM64.",
          "النماذج: Index-Translate 9B المحلي افتراضيًا، وOllama وLM Studio والخدمات المستضافة اختيارية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المدرجة أدناه، وقد قُرئت في 1 يناير 2027، وإلى تعليق للمشرف بتاريخ 9 ديسمبر 2026. لم تختبر PromptQuorum أداة Koharu عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تقارير الأعطال والأخطاء.** في [البلاغ #1961](https://github.com/koharu-rs/koharu/issues/1961) يكتب المشرف أن النسخ الرسمية ترسلها مع لقطة للنافذة وسجلات وتتبعات ومعرّف الجهاز، وأنه لن يضيف مفتاح إيقاف.",
          "**ما تضبطه الشفرة.** في الإصدار 0.128.0 تفعّل الشفرة البيانات الشخصية في تقارير Sentry وإعادة تشغيل الجلسة دون إخفاء النص أو الوسائط؛ ولم نراقب حركة البيانات.",
          "**العتاد.** NVIDIA من جيل Turing أو أحدث بتعريف حديث، أو AMD عبر ROCm، أو Apple silicon، أو Vulkan؛ وحتى فتح المشروع يتطلب معالج الرسوميات.",
          "**التنزيلات.** عند أول تشغيل تُجلب بيئات التشغيل وأوزان النماذج والخطوط من GitHub وPyPI وAMD وHugging Face.",
          "**الحقوق.** يقرأ المعرض المدمج مواقع مانغا تجارية، ويذكر التوثيق أن شروط كل موقع تنطبق."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "ما هو Koharu؟",
        "content": [
          "**Koharu تطبيق مكتبي بلغة Rust لترجمة المانغا يشمل كشف النص وOCR لليابانية والصينية والكورية والإنجليزية وملء الخلفية والترجمة والخط.** يصدّر صورًا وPSD وCBZ وPDF ويتضمن خادم MCP للوكلاء.",
          "يمكن الترجمة بنموذج GGUF محلي عبر llama.cpp أو Ollama أو LM Studio أو خادم متوافق مع OpenAI. وتتوفر واجهات سحابية وتسجيل دخول بالحسابات؛ ويتلقى المزوّد السحابي نص الصفحة، وصورتها عند تفعيل خيار الرؤية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من GitHub Releases.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني ومفتوح المصدر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[koharu.rs](https://koharu.rs)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "يتطلب ملف AppImage في Linux مكتبة GTK 4، ويلزم معالج رسوميات مدعوم على كل المنصات."
      },
      "setup": {
        "id": "setup-steps",
        "title": "إعداد Koharu",
        "content": "**من التنزيل إلى تصدير أول صفحة في ست خطوات** ([التثبيت](https://koharu.rs/installation)، [البدء السريع](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "ثبّت من [إصدارات GitHub](https://github.com/koharu-rs/koharu/releases/latest)، أو بالأمر `winget install --id mayocream.koharu` على Windows و`brew install --cask koharu` على macOS.",
          "قارن معالج رسوماتك وتعريفه بـ[صفحة العتاد](https://koharu.rs/hardware).",
          "أنشئ مشروعًا واستورد الصفحات من **File → Import Pages**.",
          "اختر نموذجًا ولغة الهدف من محدد المعالجة.",
          "أبقِ المراحل الأربع محددة واضغط **Run**؛ يُنزّل التشغيل الأول المكتبات والنماذج.",
          "راجع النص واضبط الخطوط وصدّر عبر **File → Export Project**."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": "**يحتاج Koharu إلى معالج رسوميات مدعوم، ولا يوجد وضع للمعالج المركزي وحده** ([العتاد](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: جيل Turing أو أحدث مع تعريف من سلسلة R580 أو أحدث.",
          "AMD: ‏ROCm 10.2 على Windows وLinux بمعمارية x86-64 بحسب البطاقة والتعريف.",
          "تستخدم أجهزة Mac بمعالج Apple silicon تقنية Metal؛ وتتطلب macOS 26 أو أحدث.",
          "يعمل Vulkan أيضًا، لكن الاكتشاف وOCR وLaMa تعمل حينها على المعالج المركزي ببطء أكبر.",
          "تبقى النماذج محمّلة فتتراكم الذاكرة؛ وإن لم يتسع نموذج يظهر خطأ يذكر الذاكرة المتاحة."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "دعم النماذج المحلية",
        "content": "**تعمل الترجمة المحلية داخل التطبيق عبر llama.cpp، والافتراضي Index-Translate 9B** ([المزوّدون](https://koharu.rs/models/providers)). ومن العائلات المحلية الأخرى Hy-MT3 وPLaMo 3 Translate وSakura وGemma 4 وQwen. يمكن ربط Ollama أو LM Studio أو خادم متوافق مع OpenAI بعنوان أساسي. ويُنزَّل كل نموذج محلي من Hugging Face عند أول تشغيل."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة للاستخدام",
        "content": "**مهام شائعة من التوثيق.**",
        "items": [
          "ترجمة صفحة وتصحيح OCR والصياغة ثم تصدير PSD بطبقات لمتابعة الكتابة.",
          "تحديد نطاق وإعادة تشغيل المراحل اللازمة فقط في فصل كامل.",
          "طلاء النص الأصلي الفائت بأداة **Remove** لإصلاح المنطقة.",
          "ترك وكيل ذكاء اصطناعي يعمل على مشروع عبر خادم MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": "**من [دليل استكشاف الأخطاء](https://koharu.rs/reference/troubleshooting).**",
        "items": [
          "نفاد الذاكرة: اختر نموذجًا أصغر أو نماذج أخف للمراحل الأخرى.",
          "فشل خادم متوافق: يجب أن ينتهي العنوان الأساسي عند `/v1`، وأوقف **Vision** للنماذج النصية.",
          "توقف التشغيل الأول: يجب الوصول إلى GitHub وPyPI وAMD وHugging Face.",
          "مشاركة السجل دون إخفاء أسماء الملفات ونص الصفحات وبيانات الدخول."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المشرف إن النسخ الرسمية تبلّغ Sentry بالأعطال والأخطاء وإن ذلك مقصود.** يذكر تعليقه بتاريخ 9 ديسمبر 2026 لقطة النافذة والسجلات والتتبعات ومعرّف الجهاز، فقد يُظهر التقرير صفحة المانغا أو اسم الملف على الشاشة.",
          "تذكر صفحة الخصوصية Sentry وعناوين IP والروابط ومسارات الملفات والمعرّفات، لكنها لا تذكر اللقطات. إن كان ذلك يهمك فلا تفتح مواد حساسة في نسخة رسمية."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مترجمو المانغا وقرّاؤها** ممن لديهم معالج رسوميات مدعوم ويقبلون الإبلاغ التلقائي.",
          "**المطوّرون** القادرون على البناء من المصدر دون ميزة التقارير.",
          "**لا يناسب الحواسيب دون معالج رسوميات ولا الوثائق الخاصة.**"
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "المنصات": "Chrome, Edge, Firefox, iOS, Android",
            "السعر / الترخيص": "Freemium",
            "الفرق الأساسي": "إضافة للمتصفح والهاتف لصفحات الويب والمستندات وليست محطة عمل للمانغا"
          },
          {
            "التطبيق": "[Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "يترجم كتبًا كاملة وملفات ترجمة بنموذج محلي دون كتابة على الصور"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "Linux, Docker, Windows, macOS",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "واجهة ترجمة آلية مستضافة ذاتيًا للنصوص العادية"
          }
        ],
        "note": "يختلف نطاق هذه الأدوات كثيرًا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن إيقاف تقارير الأعطال؟",
            "a": "وفق المشرف لا في النسخ الرسمية، ويقول إن البناء دون مفتاح Sentry لا يرسل شيئًا."
          },
          {
            "q": "ما نموذج الترجمة المستخدم؟",
            "a": "افتراضيًا نموذج Index-Translate 9B محلي عبر llama.cpp، ويمكن اختيار مزوّدين محليين أو سحابيين آخرين."
          },
          {
            "q": "هل يعمل دون بطاقة رسوميات؟",
            "a": "لا. تقول صفحة العتاد إنه لا يوجد وضع للمعالج المركزي وحده."
          },
          {
            "q": "هل استخدام Koharu آمن؟",
            "a": "ابدأ بنقطة واحدة: بحسب المشرف ترسل النسخ الرسمية تقارير أعطال مع لقطة للنافذة دون إعداد لإيقافها، فلا تفتح فيها موادّ حساسة. الشيفرة علنية، وبحسب المشرف لا ترسل النسخة المبنية من المصدر دون مفتاح الإبلاغ أي شيء."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Koharu مسارًا محليًا كاملًا للمانغا لمن لديه معالج رسوميات مدعوم. وأهم سبب للحذر هو الإبلاغ: بحسب المشرف نفسه ترسل النسخ الرسمية لقطات عند الأخطاء دون إمكانية الرفض. راجع البلاغ بحثًا عن أي تغيير قبل التثبيت."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[سياسة الخصوصية](https://koharu.rs/privacy)",
          "[مستودع GitHub](https://github.com/koharu-rs/koharu)",
          "[الإصدار 0.128.0](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
          "[مراجعة Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review)",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review)",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Koharu 리뷰: 내 GPU에서 만화 번역하기",
    "seoTitle": "Koharu 리뷰: 내 GPU에서 만화 번역하기",
    "intro": "Koharu는 내 GPU의 모델로 만화 글자를 감지하고 읽고 지우고 다시 식자하는 오픈 소스 데스크톱 번역기입니다. 이 리뷰는 공식 사이트와 문서, 개인정보 페이지, GitHub 저장소, 소스 코드, 이슈를 바탕으로 합니다.",
    "metaDescription": "Koharu 리뷰: 글자 인식, 지우기, 번역, 식자를 내 GPU에서 처리하는 무료 오픈 소스 만화 번역기입니다. 설치, 하드웨어, 로컬 모델, 개인정보를 정리했습니다.",
    "twitterDescription": "무료 앱 하나가 내 GPU의 로컬 AI로 만화 페이지를 읽고 지우고 번역해 식자하며, 레이어 PSD로 내보냅니다.",
    "audience": "지원 GPU가 있고 만화를 로컬에서 번역하려 하며 공식 빌드가 무엇을 전송하는지 알아야 하는 독자와 번역자에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Koharu 리뷰",
    "targetKeywords": [
      "Koharu 리뷰",
      "Koharu 만화 번역",
      "Koharu 개인정보",
      "로컬 만화 번역기",
      "Koharu 요구 사양"
    ],
    "current_models_mentioned": [
      "Index-Translate 9B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA Turing or newer",
      "Apple silicon",
      "AMD ROCm"
    ],
    "leadAnswerBlock": "**Koharu는 내 GPU의 로컬 AI 모델로 만화 페이지를 번역하고 식자합니다. 말풍선을 찾아 글자를 읽고 지운 뒤 번역문을 넣으며, 레이어 PSD로 내보낼 수 있습니다.** 무료 오픈 소스입니다. 관리자에 따르면 공식 빌드는 창 스크린샷이 포함된 오류 보고도 전송하며 끄는 설정이 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Koharu는 로컬 모델로 만화를 번역할 수 있습니까?",
        "answer": "가능합니다. 기본적으로 llama.cpp를 통해 로컬 Index-Translate 9B 모델을 사용하며, 글자 감지, OCR, 지우기도 내 컴퓨터에서 실행됩니다. 다만 관리자에 따르면 공식 빌드는 창 스크린샷이 담긴 충돌 보고를 전송합니다.",
        "bullets": [
          "관리자는 동의 창이나 끄기 스위치를 두지 않겠다고 밝혔습니다.",
          "보고용 키 없이 소스에서 빌드하면 아무것도 보내지 않는다고 합니다.",
          "지원 GPU가 필수이며 CPU 전용 모드는 없습니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Koharu란?",
        "anchor": "what-is-koharu"
      },
      {
        "label": "다운로드 방법",
        "anchor": "get-it"
      },
      {
        "label": "Koharu 설정",
        "anchor": "setup-steps"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-model-support"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Koharu는 감지, OCR, 지우기, 번역, 식자를 컴퓨터에서 실행하는 만화 번역 앱이며 클라우드 제공업체는 선택 사항입니다."
          },
          {
            "type": "plain-terms",
            "text": "페이지를 열면 말풍선을 찾아 읽고 번역해 새 글자를 써 넣습니다."
          }
        ],
        "items": [
          "써 볼 주된 이유: 앱 하나가 감지, OCR, 지우기, 번역, 식자를 내 GPU에서 처리하고 레이어 PSD, CBZ, PDF로 내보냅니다.",
          "유지보수: 0.128.0 버전은 2026년 12월 23일 출시, 코드는 2026년 12월 31일에 변경되어 방치 경고 대상이 아닙니다.",
          "라이선스: 저장소에 따르면 MIT 또는 Apache-2.0.",
          "지원: Windows x64, Apple silicon의 macOS 26 이상, x86-64 또는 ARM64 Linux.",
          "모델: 기본은 로컬 Index-Translate 9B이며 Ollama, LM Studio, 호스팅 제공업체는 선택 사항입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2027년 1월 1일 확인)와 2026년 12월 9일 관리자 댓글을 바탕으로 합니다. PromptQuorum은 Koharu를 직접 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**충돌·오류 보고.** [이슈 #1961](https://github.com/koharu-rs/koharu/issues/1961)에서 관리자는 공식 빌드가 창 스크린샷, 로그, 트레이스, 기기 ID를 함께 보내며 끄기 설정은 만들지 않겠다고 적었습니다.",
          "**코드 설정.** 0.128.0 소스는 Sentry 보고에 개인 데이터를 포함하고, 글자와 미디어를 가리지 않는 세션 리플레이를 켭니다. 실제 통신은 관찰하지 않았습니다.",
          "**하드웨어.** 최신 드라이버의 NVIDIA Turing 이상, ROCm을 쓰는 AMD, Apple silicon 또는 Vulkan이 필요하며 프로젝트를 여는 데도 GPU가 필요합니다.",
          "**다운로드.** 첫 실행 때 런타임, 모델 가중치, 글꼴을 GitHub, PyPI, AMD, Hugging Face에서 받습니다.",
          "**권리.** 내장 갤러리는 상업 만화 사이트를 읽으며 문서는 각 사이트 약관이 적용된다고 밝힙니다."
        ]
      },
      "overview": {
        "id": "what-is-koharu",
        "title": "Koharu란?",
        "content": [
          "**Koharu는 Rust로 만든 만화 번역 데스크톱 앱으로 글자 감지, 일본어·중국어·한국어·영어 OCR, 인페인팅, 번역, 식자를 갖췄습니다.** 이미지, PSD, CBZ, PDF로 내보내며 에이전트용 MCP 서버가 있습니다.",
          "번역에는 llama.cpp의 로컬 GGUF 모델, Ollama, LM Studio, OpenAI 호환 서버를 쓸 수 있습니다. 클라우드 API와 계정 로그인도 있으며, 클라우드 제공업체는 페이지 글자를, 비전 옵션을 켜면 페이지 이미지도 받습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 방법",
        "content": [
          "**GitHub Releases에서 운영체제에 맞는 설치 파일을 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `winget install --id mayocream.koharu`"
          },
          {
            "항목": "macOS",
            "받는 방법": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), `brew install --cask koharu`"
          },
          {
            "항목": "Linux",
            "받는 방법": "[GitHub Releases](https://github.com/koharu-rs/koharu/releases/latest), .deb / .rpm / .AppImage"
          },
          {
            "항목": "가격",
            "받는 방법": "무료 오픈소스"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[koharu.rs](https://koharu.rs)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[koharu.rs/privacy](https://koharu.rs/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/koharu-rs/koharu](https://github.com/koharu-rs/koharu)"
          }
        ],
        "note": "Linux AppImage는 GTK 4가 필요합니다. 모든 플랫폼에서 지원 GPU가 필요합니다."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Koharu 설정",
        "content": "**내려받기부터 첫 페이지 내보내기까지 여섯 단계입니다**([설치](https://koharu.rs/installation), [빠른 시작](https://koharu.rs/quickstart)).",
        "numberedItems": [
          "[GitHub 릴리스](https://github.com/koharu-rs/koharu/releases/latest)에서 설치하거나, Windows는 `winget install --id mayocream.koharu`, macOS는 `brew install --cask koharu`를 씁니다.",
          "GPU와 드라이버를 [하드웨어 페이지](https://koharu.rs/hardware)에서 확인합니다.",
          "프로젝트를 만들고 **File → Import Pages**로 페이지를 가져옵니다.",
          "처리 선택기에서 모델과 대상 언어를 고릅니다.",
          "네 단계를 모두 선택한 채 **Run**을 누릅니다. 첫 실행 때 런타임과 모델을 내려받습니다.",
          "글을 검토하고 글꼴을 조정한 뒤 **File → Export Project**로 내보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": "**Koharu에는 지원 GPU가 필요하며 CPU 전용 모드는 없습니다**([하드웨어](https://koharu.rs/hardware)).",
        "items": [
          "NVIDIA: Turing 세대 이상, R580 계열 이상의 드라이버.",
          "AMD: x86-64 Windows와 Linux의 ROCm 10.2, 카드와 드라이버에 따라 다릅니다.",
          "Apple silicon Mac은 Metal을 사용하며 macOS 26 이상입니다.",
          "Vulkan도 되지만 감지, OCR, LaMa는 CPU에서 실행되어 더 느립니다.",
          "모델은 계속 올라가 있어 메모리가 누적되며, 들어가지 않으면 남은 메모리를 알려 주는 오류가 납니다."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "로컬 모델 지원",
        "content": "**로컬 번역은 앱 안에서 llama.cpp로 실행되며 기본 모델은 Index-Translate 9B입니다**([제공업체](https://koharu.rs/models/providers)). 그 밖에 Hy-MT3, PLaMo 3 Translate, Sakura, Gemma 4, Qwen 등이 있습니다. Ollama, LM Studio 또는 OpenAI 호환 서버는 기본 URL로 연결합니다. 각 로컬 모델은 처음 실행할 때 Hugging Face에서 내려받습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": "**문서에 나오는 대표적인 작업입니다.**",
        "items": [
          "한 페이지를 번역해 OCR과 문장을 고치고 레이어 PSD로 내보내 식자를 이어 갑니다.",
          "범위를 정해 챕터 전체에서 필요한 단계만 다시 실행합니다.",
          "놓친 원문은 **Remove**로 칠해 그 부분을 복원합니다.",
          "MCP 서버로 AI 에이전트가 프로젝트를 작업하게 합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": "**[문제 해결 안내서](https://koharu.rs/reference/troubleshooting)에서 가져왔습니다.**",
        "items": [
          "메모리 부족: 더 작은 모델이나 다른 단계에 가벼운 모델을 고릅니다.",
          "호환 서버 실패: 기본 URL은 `/v1`까지로 하고 텍스트 전용 모델은 **Vision**을 끕니다.",
          "첫 실행이 멈춤: GitHub, PyPI, AMD, Hugging Face에 접속할 수 있어야 합니다.",
          "파일 이름, 페이지 글, 인증 정보를 가리지 않고 로그를 공유합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**관리자는 공식 빌드가 충돌과 오류를 Sentry로 보고하며 의도된 동작이라고 밝혔습니다.** 2026년 12월 9일 댓글은 창 스크린샷, 로그, 트레이스, 기기 ID를 언급하므로 보고에 화면의 만화 페이지나 파일 이름이 담길 수 있습니다.",
          "개인정보 페이지는 Sentry, IP 주소, URL, 파일 경로, 식별자를 언급하지만 스크린샷은 언급하지 않습니다. 신경 쓰인다면 공식 빌드에서 민감한 자료를 열지 마십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**지원 GPU가 있는 만화 번역자와 독자** 중 자동 오류 보고를 받아들일 수 있는 사람.",
          "**보고 기능 없이 소스에서 빌드할 수 있는** 개발자.",
          "**CPU 전용 PC나 비공개 문서에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "플랫폼": "Chrome, Edge, Firefox, iOS, Android",
            "가격 / 라이선스": "Freemium",
            "주요 차이": "만화 작업용이 아닌 웹페이지·문서용 브라우저 및 모바일 확장"
          },
          {
            "앱": "[Translate Books with LLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로컬 모델로 책 전체와 자막 파일을 번역하며 이미지 식자는 없음"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "Linux, Docker, Windows, macOS",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "일반 텍스트용 자체 호스팅 번역 API"
          }
        ],
        "note": "이 도구들은 다루는 범위가 크게 다릅니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "충돌 보고를 끌 수 있습니까?",
            "a": "관리자에 따르면 공식 빌드는 불가능하며, Sentry 키 없이 빌드하면 전송되지 않는다고 합니다."
          },
          {
            "q": "어떤 번역 모델을 씁니까?",
            "a": "기본은 llama.cpp의 로컬 Index-Translate 9B이며 다른 로컬·클라우드 제공업체도 고를 수 있습니다."
          },
          {
            "q": "그래픽 카드 없이 실행됩니까?",
            "a": "아니요. 하드웨어 페이지는 CPU 전용 모드가 없다고 밝힙니다."
          },
          {
            "q": "Koharu는 안전합니까?",
            "a": "먼저 한 가지를 따져 보십시오. 관리자에 따르면 공식 빌드는 창 스크린샷이 담긴 충돌 보고를 전송하며 끄는 설정이 없으므로 민감한 자료는 열지 마십시오. 소스는 공개되어 있고, 관리자에 따르면 보고용 키 없이 직접 빌드한 프로그램은 아무것도 보내지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Koharu는 지원 GPU가 있다면 만화 번역 전 과정을 로컬에서 할 수 있습니다. 주의할 가장 큰 이유는 보고 방식으로, 관리자 설명대로라면 공식 빌드는 오류 시 스크린샷을 보내며 거부할 수 없습니다. 설치 전에 해당 이슈에서 변경 여부를 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://koharu.rs)",
          "[Hardware](https://koharu.rs/hardware)",
          "[Models and providers](https://koharu.rs/models/providers)",
          "[개인정보처리방침](https://koharu.rs/privacy)",
          "[GitHub 저장소](https://github.com/koharu-rs/koharu)",
          "[0.128.0 릴리스](https://github.com/koharu-rs/koharu/releases/tag/0.128.0)",
          "[GitHub issue #1961](https://github.com/koharu-rs/koharu/issues/1961)",
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)",
          "[Installation](https://koharu.rs/installation)",
          "[Quickstart](https://koharu.rs/quickstart)",
          "[Troubleshooting](https://koharu.rs/reference/troubleshooting)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review)",
          "[Translate Books with LLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review)",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
