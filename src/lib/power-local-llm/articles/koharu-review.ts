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
      "angle": "crash reports with screenshots, no off switch",
      "fact": "The maintainer states that official builds send crash and error reports that include a window screenshot, logs and a machine ID, with no consent prompt or toggle.",
      "sourceUrl": "https://github.com/koharu-rs/koharu/issues/1961",
      "readDate": "2026-12-25"
    },
    "title": "Koharu: Crash Screenshots Have No Off Switch, Dev Says",
    "seoTitle": "Koharu: Crash Screenshots Have No Off Switch, Dev Says",
    "intro": "Koharu is an open-source desktop manga translator that detects, reads, erases and re-letters comic text with models on your own GPU. This review rests on the official site, hardware and provider pages, privacy page, GitHub repository, source code and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Koharu translates manga with local AI on your GPU, but its maintainer says official builds send crash reports with window screenshots, with no toggle.",
    "twitterDescription": "Koharu translates manga with local AI on your GPU, but its maintainer says official builds send crash reports with window screenshots, with no toggle.",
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
    "leadAnswerBlock": "**Koharu translates manga pages with local AI models on your own GPU.** **Its maintainer says official builds also send error reports that include a screenshot of the window, with no switch to turn this off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Koharu keep everything on my computer?",
        "answer": "Not in the official builds. Translation can run locally, but the maintainer states that crash and error reports, including a window screenshot, are sent automatically.",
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
          "Maintenance: version 0.128.0 was published on 23 December 2026 and the code changed on 25 December 2026, so no stale-project warning applies.",
          "Licence: MIT or Apache-2.0, per the repository.",
          "Platforms: Windows x64, macOS 26 or later on Apple silicon, and Linux on x86-64 or ARM64.",
          "Reporting: the maintainer says official builds send crash reports with screenshots and offer no opt-out."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official pages, repository and a maintainer comment dated 9 December 2026, checked on 25 December 2026. PromptQuorum did not run Koharu or inspect its network traffic."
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
        "note": "Scope differs widely; none of these was tested against Koharu."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
      "headline": "Koharu: Crash Screenshots Have No Off Switch, Dev Says",
      "description": "Koharu translates manga with local AI on your GPU, but its maintainer says official builds send crash reports with window screenshots, with no toggle.",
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
      "author": authorPerson(),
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
    "title": "Koharu: Absturz-Screenshots ohne Schalter, so Entwickler",
    "seoTitle": "Koharu: Absturz-Screenshots ohne Schalter, so Entwickler",
    "intro": "Koharu ist ein quelloffener Manga-Übersetzer für den Desktop, der Comictext mit Modellen auf der eigenen GPU erkennt, liest, entfernt und neu setzt. Diese Rezension stützt sich auf die offizielle Seite, die Hardware- und Anbieterseiten, die Datenschutzseite, das GitHub-Repository, den Quellcode und den Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Koharu übersetzt Manga mit lokaler KI auf der GPU, doch laut Maintainer senden offizielle Builds Absturzberichte mit Fenster-Screenshot ohne Schalter.",
    "twitterDescription": "Koharu übersetzt Manga mit lokaler KI auf der GPU, doch laut Maintainer senden offizielle Builds Absturzberichte mit Fenster-Screenshot ohne Schalter.",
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
    "leadAnswerBlock": "**Koharu übersetzt Mangaseiten mit lokalen KI-Modellen auf der eigenen GPU.** **Laut Maintainer senden offizielle Builds außerdem Fehlerberichte mit Screenshot des Fensters, ohne Möglichkeit zum Abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt bei Koharu alles auf meinem Rechner?",
        "answer": "Bei offiziellen Builds nicht. Die Übersetzung kann lokal laufen, doch laut Maintainer werden Absturz- und Fehlerberichte samt Fenster-Screenshot automatisch gesendet.",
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
          "Pflege: Version 0.128.0 erschien am 23. Dezember 2026, der Code wurde am 25. Dezember 2026 geändert; kein Warnhinweis nötig.",
          "Lizenz: MIT oder Apache-2.0 laut Repository.",
          "Plattformen: Windows x64, macOS 26 oder neuer auf Apple Silicon sowie Linux auf x86-64 oder ARM64.",
          "Berichte: Laut Maintainer senden offizielle Builds Absturzberichte mit Screenshots ohne Widerspruchsmöglichkeit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die offiziellen Seiten, das Repository und ein Maintainer-Kommentar vom 9. Dezember 2026, geprüft am 25. Dezember 2026. PromptQuorum hat Koharu nicht ausgeführt und den Netzwerkverkehr nicht untersucht."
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
        "note": "Der Umfang unterscheidet sich stark; keine dieser Apps wurde gegen Koharu getestet."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu : captures sans désactivation, selon son auteur",
    "seoTitle": "Koharu : captures sans désactivation, selon son auteur",
    "intro": "Koharu est un traducteur de mangas de bureau open source qui détecte, lit, efface et relettre le texte avec des modèles exécutés sur votre GPU. Cette fiche s’appuie sur le site officiel, les pages matériel et fournisseurs, la page de confidentialité, le dépôt GitHub, le code source et le suivi des tickets, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Koharu traduit les mangas avec une IA locale sur GPU, mais son mainteneur indique que les versions officielles envoient des captures lors des erreurs.",
    "twitterDescription": "Koharu traduit les mangas avec une IA locale sur GPU, mais son mainteneur indique que les versions officielles envoient des captures lors des erreurs.",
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
    "leadAnswerBlock": "**Koharu traduit des pages de manga avec des modèles d’IA locaux sur votre GPU.** **Son mainteneur indique que les versions officielles envoient aussi des rapports d’erreur avec une capture de la fenêtre, sans moyen de le désactiver.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Tout reste-t-il sur mon ordinateur avec Koharu ?",
        "answer": "Pas avec les versions officielles. La traduction peut être locale, mais selon le mainteneur les rapports de plantage et d’erreur, avec capture de fenêtre, partent automatiquement.",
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
          "Suivi : version 0.128.0 publiée le 23 décembre 2026, code modifié le 25 décembre 2026, aucun avertissement requis.",
          "Licence : MIT ou Apache-2.0 selon le dépôt.",
          "Plateformes : Windows x64, macOS 26 ou plus sur Apple silicon, Linux x86-64 ou ARM64.",
          "Rapports : selon le mainteneur, les versions officielles envoient des plantages avec captures, sans refus possible."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur les pages officielles, le dépôt et un commentaire du mainteneur daté du 9 décembre 2026, vérifiés le 25 décembre 2026. PromptQuorum n’a pas exécuté Koharu ni analysé son trafic réseau."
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
        "note": "Les périmètres diffèrent beaucoup ; aucune n’a été testée face à Koharu."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu: capturas de error sin apagado, según su autor",
    "seoTitle": "Koharu: capturas de error sin apagado, según su autor",
    "intro": "Koharu es un traductor de manga de escritorio y código abierto que detecta, lee, borra y vuelve a rotular el texto con modelos en tu propia GPU. Esta reseña se basa en el sitio oficial, las páginas de hardware y proveedores, la página de privacidad, el repositorio de GitHub, el código fuente y las incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Koharu traduce manga con IA local en tu GPU, pero su mantenedor indica que las versiones oficiales envían informes de error con captura de ventana.",
    "twitterDescription": "Koharu traduce manga con IA local en tu GPU, pero su mantenedor indica que las versiones oficiales envían informes de error con captura de ventana.",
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
    "leadAnswerBlock": "**Koharu traduce páginas de manga con modelos de IA locales en tu GPU.** **Su mantenedor indica que las versiones oficiales además envían informes de error con una captura de la ventana, sin forma de desactivarlo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se queda todo en mi ordenador con Koharu?",
        "answer": "No en las versiones oficiales. La traducción puede ser local, pero según el mantenedor los informes de fallos y errores, con captura de ventana, se envían automáticamente.",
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
          "Mantenimiento: la versión 0.128.0 se publicó el 23 de diciembre de 2026 y el código cambió el 25 de diciembre de 2026, sin aviso de proyecto parado.",
          "Licencia: MIT o Apache-2.0 según el repositorio.",
          "Plataformas: Windows x64, macOS 26 o posterior en Apple silicon y Linux x86-64 o ARM64.",
          "Informes: según el mantenedor, las versiones oficiales envían fallos con capturas y no permiten rechazarlo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en las páginas oficiales, el repositorio y un comentario del mantenedor del 9 de diciembre de 2026, revisados el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Koharu ni inspeccionado su tráfico de red."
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
        "note": "El alcance difiere mucho; ninguna se probó frente a Koharu."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu envia capturas em erros sem opção, diz o autor",
    "seoTitle": "Koharu envia capturas em erros sem opção, diz o autor",
    "intro": "O Koharu é um tradutor de mangá para desktop e de código aberto que detecta, lê, apaga e reescreve o texto com modelos na sua própria GPU. Esta análise se baseia no site oficial, nas páginas de hardware e provedores, na página de privacidade, no repositório do GitHub, no código-fonte e nos chamados, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O Koharu traduz mangá com IA local na GPU, mas o mantenedor diz que as versões oficiais enviam relatórios de erro com captura da janela, sem opção.",
    "twitterDescription": "O Koharu traduz mangá com IA local na GPU, mas o mantenedor diz que as versões oficiais enviam relatórios de erro com captura da janela, sem opção.",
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
    "leadAnswerBlock": "**O Koharu traduz páginas de mangá com modelos de IA locais na sua GPU.** **O mantenedor diz que as versões oficiais também enviam relatórios de erro com uma captura da janela, sem como desligar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Com o Koharu, tudo fica no meu computador?",
        "answer": "Não nas versões oficiais. A tradução pode ser local, mas segundo o mantenedor os relatórios de falha e erro, com captura da janela, são enviados automaticamente.",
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
          "Manutenção: a versão 0.128.0 saiu em 23 de dezembro de 2026 e o código mudou em 25 de dezembro de 2026, sem aviso de projeto parado.",
          "Licença: MIT ou Apache-2.0, segundo o repositório.",
          "Plataformas: Windows x64, macOS 26 ou superior em Apple silicon e Linux x86-64 ou ARM64.",
          "Relatórios: segundo o mantenedor, as versões oficiais enviam falhas com capturas e não permitem recusar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nas páginas oficiais, no repositório e em um comentário do mantenedor de 9 de dezembro de 2026, conferidos em 25 de dezembro de 2026. A PromptQuorum não executou o Koharu nem inspecionou o tráfego de rede."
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
        "note": "O escopo varia muito; nenhum foi testado contra o Koharu."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharuは画面画像を送信、停止設定なしと開発者",
    "seoTitle": "Koharuは画面画像を送信、停止設定なしと開発者",
    "intro": "Koharuは、漫画の文字の検出、読み取り、消去、写植を自分のGPU上のモデルで行うオープンソースのデスクトップ翻訳ソフトです。本レビューは公式サイト、ハードウェアと提供元のページ、プライバシーページ、GitHubリポジトリ、ソースコード、Issueを2026年12月25日に閲覧した内容に基づきます。PromptQuorumは導入も動作確認もしていません。",
    "metaDescription": "Koharuは漫画をGPU上のローカルAIで翻訳しますが、開発者によると公式版は画面の画像を含むエラー報告を自動送信し、無効にする設定はありません。",
    "twitterDescription": "Koharuは漫画をGPU上のローカルAIで翻訳しますが、開発者によると公式版は画面の画像を含むエラー報告を自動送信し、無効にする設定はありません。",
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
    "leadAnswerBlock": "**Koharuは、自分のGPU上のローカルAIモデルで漫画のページを翻訳します。** **開発者によると、公式版はウィンドウの画面画像を含むエラー報告も送信し、停止する方法はありません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Koharuはすべて自分のPC内で処理しますか？",
        "answer": "公式版ではそうではありません。翻訳はローカルで実行できますが、開発者によるとクラッシュやエラーの報告は画面画像とともに自動送信されます。",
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
          "更新状況：バージョン0.128.0は2026年12月23日公開、コードは2026年12月25日にも更新され、停滞の警告は不要です。",
          "ライセンス：リポジトリによるとMITまたはApache-2.0。",
          "対応環境：Windows x64、Apple silicon上のmacOS 26以降、x86-64またはARM64のLinux。",
          "報告：開発者によると、公式版は画面画像付きのクラッシュ報告を送り、拒否できません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式ページ、リポジトリ、2026年12月9日付の開発者コメントに基づき、2026年12月25日に確認しました。PromptQuorumは実行も通信の調査もしていません。"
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
        "note": "用途は大きく異なります。いずれもKoharuとの比較テストはしていません。"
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu漫画翻译：维护者称出错时上传截图且无法关闭",
    "seoTitle": "Koharu漫画翻译：维护者称出错时上传截图且无法关闭",
    "intro": "Koharu 是一款开源桌面漫画翻译软件，用本机 GPU 上的模型完成文字检测、识别、擦除和嵌字。本评测依据官网、硬件与服务商页面、隐私页面、GitHub 仓库、源代码和问题追踪（2026年12月25日阅读）；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "Koharu 用 GPU 上的本地 AI 翻译漫画，但维护者表示官方版本会自动发送包含窗口截图的崩溃和错误报告，且不提供关闭开关，安装前请务必了解清楚。",
    "twitterDescription": "Koharu 用 GPU 上的本地 AI 翻译漫画，但维护者表示官方版本会自动发送包含窗口截图的崩溃和错误报告，且不提供关闭开关，安装前请务必了解清楚。",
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
    "leadAnswerBlock": "**Koharu 用本机 GPU 上的本地 AI 模型翻译漫画页面。** **维护者表示，官方版本还会发送包含窗口截图的错误报告，且无法关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Koharu 会把所有内容留在我的电脑上吗？",
        "answer": "官方版本不会。翻译可以在本机完成，但维护者称崩溃和错误报告（含窗口截图）会自动发送。",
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
          "维护情况：0.128.0 版发布于2026年12月23日，代码在2026年12月25日仍有改动，无需停更提示。",
          "许可证：仓库标明 MIT 或 Apache-2.0。",
          "平台：Windows x64、Apple 芯片上的 macOS 26 及以上、x86-64 或 ARM64 的 Linux。",
          "上报：维护者称官方版本发送带截图的崩溃报告，且不能拒绝。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官方页面、仓库以及维护者2026年12月9日的评论，于2026年12月25日核对。PromptQuorum 没有运行 Koharu，也未检查其网络流量。"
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
        "note": "各自用途差别很大；均未与 Koharu 做过对比测试。"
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu يرسل لقطات الأخطاء بلا خيار إيقاف، وفق مشرفه",
    "seoTitle": "Koharu يرسل لقطات الأخطاء بلا خيار إيقاف، وفق مشرفه",
    "intro": "Koharu برنامج مكتبي مفتوح المصدر لترجمة المانغا يكتشف النص ويقرؤه ويمحوه ويعيد كتابته بنماذج تعمل على معالج الرسوميات لديك. تستند هذه المراجعة إلى الموقع الرسمي وصفحتي العتاد والمزوّدين وصفحة الخصوصية ومستودع GitHub والشفرة المصدرية وسجل البلاغات، المقروءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "يترجم Koharu المانغا بذكاء اصطناعي محلي، لكن مشرفه يقول إن النسخ الرسمية ترسل تقارير أخطاء مع لقطة للنافذة دون خيار لإيقافها.",
    "twitterDescription": "يترجم Koharu المانغا بذكاء اصطناعي محلي، لكن مشرفه يقول إن النسخ الرسمية ترسل تقارير أخطاء مع لقطة للنافذة دون خيار لإيقافها.",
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
    "leadAnswerBlock": "**يترجم Koharu صفحات المانغا بنماذج ذكاء اصطناعي محلية على معالج الرسوميات لديك.** **ويقول مشرفه إن النسخ الرسمية ترسل أيضًا تقارير أخطاء تتضمن لقطة للنافذة دون طريقة لإيقاف ذلك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبقى كل شيء على حاسوبي مع Koharu؟",
        "answer": "ليس في النسخ الرسمية. يمكن أن تجري الترجمة محليًا، لكن وفق المشرف تُرسل تقارير الأعطال والأخطاء مع لقطة النافذة تلقائيًا.",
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
          "الصيانة: صدر الإصدار 0.128.0 في 23 ديسمبر 2026 وتغيّرت الشفرة في 25 ديسمبر 2026، فلا حاجة إلى تحذير توقف.",
          "الترخيص: MIT أو Apache-2.0 وفق المستودع.",
          "المنصات: Windows x64 وmacOS 26 أو أحدث على Apple silicon وLinux بمعمارية x86-64 أو ARM64.",
          "التقارير: وفق المشرف ترسل النسخ الرسمية تقارير أعطال مع لقطات دون إمكانية الرفض."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الصفحات الرسمية والمستودع وتعليق للمشرف بتاريخ 9 ديسمبر 2026، روجعت في 25 ديسمبر 2026. لم تشغّل PromptQuorum برنامج Koharu ولم تفحص حركة شبكته."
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
        "note": "يختلف النطاق كثيرًا؛ ولم يُختبر أي منها مقابل Koharu."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
    "title": "Koharu, 오류 시 화면 전송·끄기 불가 (개발자 설명)",
    "seoTitle": "Koharu, 오류 시 화면 전송·끄기 불가 (개발자 설명)",
    "intro": "Koharu는 내 GPU의 모델로 만화 글자를 감지, 인식, 삭제, 재식자하는 오픈소스 데스크톱 만화 번역기입니다. 이 리뷰는 공식 사이트, 하드웨어·제공업체 페이지, 개인정보 페이지, GitHub 저장소, 소스 코드, 이슈를 2026년 12월 25일에 확인한 내용을 근거로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Koharu는 GPU의 로컬 AI로 만화를 번역하지만, 관리자에 따르면 공식 빌드는 창 스크린샷이 담긴 오류 보고를 자동 전송하며 끄는 설정이 없습니다.",
    "twitterDescription": "Koharu는 GPU의 로컬 AI로 만화를 번역하지만, 관리자에 따르면 공식 빌드는 창 스크린샷이 담긴 오류 보고를 자동 전송하며 끄는 설정이 없습니다.",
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
    "leadAnswerBlock": "**Koharu는 내 GPU의 로컬 AI 모델로 만화 페이지를 번역합니다.** **관리자에 따르면 공식 빌드는 창 스크린샷이 포함된 오류 보고도 전송하며 끄는 방법이 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Koharu는 모든 것을 내 컴퓨터에만 둡니까?",
        "answer": "공식 빌드는 그렇지 않습니다. 번역은 로컬에서 할 수 있지만 관리자에 따르면 충돌·오류 보고가 창 스크린샷과 함께 자동 전송됩니다.",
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
          "유지 관리: 0.128.0 버전이 2026년 12월 23일에 나왔고 코드는 2026년 12월 25일에도 바뀌어 중단 경고가 필요 없습니다.",
          "라이선스: 저장소 기준 MIT 또는 Apache-2.0.",
          "플랫폼: Windows x64, Apple silicon의 macOS 26 이상, x86-64 또는 ARM64 Linux.",
          "보고: 관리자에 따르면 공식 빌드는 스크린샷이 담긴 충돌 보고를 보내며 거부할 수 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 페이지, 저장소, 2026년 12월 9일자 관리자 댓글을 근거로 2026년 12월 25일에 확인했습니다. PromptQuorum은 Koharu를 실행하거나 네트워크 통신을 검사하지 않았습니다."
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
        "note": "범위가 크게 다르며, 어느 것도 Koharu와 비교 시험하지 않았습니다."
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
          "[sentry.rs (0.128.0)](https://github.com/koharu-rs/koharu/blob/0.128.0/crates/koharu/src/sentry.rs)"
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
