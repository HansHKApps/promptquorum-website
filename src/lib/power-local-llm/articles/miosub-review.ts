// MioSub Review: open-source AI subtitle editor built on the Gemini API (formerly Gemini-Subtitle-Pro)
// Slug: miosub-review
// Facts read 2026-12-22 from github.com/corvo007/MioSub (README, LICENSE, package.json, releases, commit history, analyticsService.ts) and miosub.app docs (faq, technology, whisper, alignment, vocal separation). Not hands-on tested, no network capture.
// Stale-project warning is ON (last release v3.1.9 on 2026-07-18; later commits are README-only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-en.webp",
    "title": "MioSub Review: AI Subtitle Editor Built on Gemini",
    "seoTitle": "MioSub Review: Gemini-Based AI Subtitle Editor App",
    "intro": "MioSub (formerly Gemini-Subtitle-Pro) is an open-source desktop subtitle editor that transcribes, translates and burns in subtitles. This review covers the pipeline, downloads, cloud use, privacy and an upstream warning.",
    "metaDescription": "MioSub is an AGPL-3.0 desktop subtitle editor that translates with the Gemini API; Whisper can run locally. Pipeline, privacy and an update warning.",
    "twitterDescription": "MioSub review: open-source AI subtitle editor that needs a Gemini API key; local Whisper optional; no update since July. Sources checked, not tested.",
    "audience": "People who want an AI subtitle editor for video translation and accept that translation runs through a cloud API key they supply.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "miosub review",
      "gemini subtitle pro",
      "ai subtitle editor",
      "gemini subtitle translation",
      "whisper subtitle editor open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub is an open-source desktop subtitle editor that downloads or imports video, transcribes it, translates it with Google Gemini and burns in subtitles.** The project has had no update since 18 July 2026, so it may be unmaintained: check before relying on it. Translation needs a Gemini API key, while Whisper speech recognition can run locally. This review rests on the repository and docs, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does MioSub run locally?",
        "answer": "Only in part. Speech recognition can run locally with whisper.cpp, but translation and polishing use the Gemini API with a key you supply. The docs name no local language model.",
        "bullets": [
          "AGPL-3.0, free; you pay Google or OpenAI for API use.",
          "Installers for Windows, macOS and Linux.",
          "Latest release 3.1.9 on 18 July 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get MioSub",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-miosub"
      },
      {
        "label": "Pipeline and AI",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub is a subtitle editor that automates transcription, Gemini translation and burn-in."
          },
          {
            "type": "plain-terms",
            "text": "You paste a video link or import a file, MioSub transcribes it, builds a glossary, translates in long chunks with Gemini, aligns the timing and lets you edit and export the subtitles."
          }
        ],
        "items": [
          "The last release is 3.1.9 from 18 July 2026; later commits only touch the README, so a stale warning applies.",
          "Translation and glossary work need a Gemini API key; no local language model is documented.",
          "Speech recognition can be local whisper.cpp or OpenAI cloud Whisper.",
          "The code initialises Sentry, Amplitude and Mixpanel; no privacy policy was found.",
          "The project was renamed from Gemini-Subtitle-Pro; some README links still use the old name."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get MioSub",
        "content": [
          "**Download the installer for your system from GitHub Releases.** The site links to the install guide and the documentation."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[miosub.app](https://miosub.app)"
          },
          {
            "Item": "Releases",
            "Link": "[MioSub releases](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[corvo007/MioSub on GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://miosub.app/en/docs/guide)"
          },
          {
            "Item": "Local Whisper setup",
            "Link": "[Local Whisper guide](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "Files in release 3.1.9: MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg and MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage and MioSub-linux-arm64.AppImage. The README lists Windows 10/11 64-bit, macOS 12 or later and Linux, plus 4 GB or more of free memory and a network connection. No privacy policy page was found on the site or in the repository."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "MioSub"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "MioSub": "3.1.9 (released 18 July 2026)"
          },
          {
            "Attribute": "Last updated",
            "MioSub": "18 July 2026 (later commits only change the README)"
          },
          {
            "Attribute": "Licence",
            "MioSub": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "MioSub": "Windows 10/11 x64, macOS 12+ (Intel and Apple Silicon), Linux x64 and arm64"
          },
          {
            "Attribute": "AI",
            "MioSub": "Gemini API for translation; Whisper local or OpenAI cloud"
          },
          {
            "Attribute": "Price",
            "MioSub": "Free; API usage is billed by Google or OpenAI"
          },
          {
            "Attribute": "Maker",
            "MioSub": "Individual GitHub account corvo007; the site names no company or country"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "What MioSub Does",
        "content": [
          "**MioSub aims to turn a video link into finished bilingual subtitles with little manual work.** The docs describe six steps: download with yt-dlp, audio extraction, Whisper transcription, Gemini translation and polish, alignment, and hardcoding with FFmpeg.",
          "The editor shows a live preview, speaker labels, search and replace, and imports and exports SRT and ASS files. Version 3.0 added a built-in CTC forced aligner for millisecond timing and support for audio-only files.",
          "According to the README, a 30-minute video takes about 8 minutes. PromptQuorum did not measure this."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "Pipeline and AI: What Runs Where",
        "content": [
          "**The language work depends on a cloud API key; only parts of the audio work are local.** The table summarises the README and docs."
        ],
        "columns": [
          "Step",
          "What the project says"
        ],
        "rows": [
          {
            "Step": "Transcription",
            "What the project says": "Local whisper.cpp (CPU core included, model files downloaded by you) or OpenAI cloud Whisper"
          },
          {
            "Step": "Glossary and speakers",
            "What the project says": "Extracted and inferred by an LLM, which the docs tie to Gemini"
          },
          {
            "Step": "Translation",
            "What the project says": "Gemini 2.5 or 3 Flash, or 3 Pro, with a key you supply; custom endpoint allowed"
          },
          {
            "Step": "Alignment",
            "What the project says": "Local CTC aligner model, downloaded on first use"
          },
          {
            "Step": "Vocal separation",
            "What the project says": "Optional local .gguf model for noisy audio"
          },
          {
            "Step": "Burn-in",
            "What the project says": "FFmpeg, hard or soft subtitles"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**No privacy policy was found, and the source code includes product analytics and error reporting.** PromptQuorum did not run the app or inspect its traffic."
        ],
        "items": [
          "package.json lists Sentry, Amplitude and Mixpanel. The file electron/services/analyticsService.ts starts Amplitude and Mixpanel when keys are set in the build and attaches a generated user ID plus operating system, device model, language and time zone. No opt-out setting was found in the code searched.",
          "The docs do not say what is sent to Gemini. The source tracks audio-input tokens for the glossary, speaker, refinement and translation steps, so audio may be uploaded to Google.",
          "Translation quality and cost depend on your Gemini plan; the FAQ lists quota and rate-limit errors and the option of a third-party API proxy.",
          "No update since 18 July 2026. Later commits only changed the README, so it may be unmaintained.",
          "Neither the site nor the repository names a company, address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub vs. Alternatives",
        "content": [
          "These subtitle tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "MioSub",
            "Pick it when": "You accept Gemini for translation and want glossary-aware subtitles",
            "Price": "Free, AGPL-3.0"
          },
          {
            "Tool": "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            "Pick it when": "You want many engine channels, including local ones",
            "Price": "Free, GPL-3.0"
          },
          {
            "Tool": "[VideoLingo](/power-local-llm/videolingo-review)",
            "Pick it when": "You want a browser interface and a local HTTP API",
            "Price": "Free, Apache-2.0"
          },
          {
            "Tool": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You want a subtitle editor with local Whisper recognition",
            "Price": "Free, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is MioSub free?",
            "a": "The code is AGPL-3.0 and the app costs nothing, but translation needs a Gemini API key and cloud Whisper needs an OpenAI key, both billed by those providers."
          },
          {
            "q": "Can I translate with a local model?",
            "a": "The docs and README describe only Gemini for translation, with a custom endpoint setting. A local model is not documented, and PromptQuorum did not test one."
          },
          {
            "q": "Is MioSub still maintained?",
            "a": "The latest release is 3.1.9 from 18 July 2026. Later commits only changed the README, so check the repository before relying on it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MioSub fits people who want glossary-aware AI subtitles and accept a Gemini API key for the language work, with Whisper optionally local.",
          "The reservations: no update since 18 July 2026, so it may be unmaintained, no privacy policy, analytics and error reporting in the code, and no local language model. It was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/corvo007/MioSub) — features, requirements and licence.",
          "[Releases](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — version 3.1.9 and installers.",
          "[MioSub website](https://miosub.app) — overview.",
          "[Documentation](https://miosub.app/en/docs/guide) — guides, FAQ and technology.",
          "[Local Whisper guide](https://miosub.app/en/docs/guide/whisper) — offline transcription setup."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[pyVideoTrans Review](/power-local-llm/pyvideotrans-review) — a video translation pipeline with many engines.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-de.webp",
    "title": "MioSub im Test: KI-Untertitel-Editor auf Gemini-Basis",
    "seoTitle": "MioSub im Test: KI-Untertitel-Editor mit Gemini-API",
    "intro": "MioSub (früher Gemini-Subtitle-Pro) ist ein quelloffener Desktop-Untertitel-Editor, der transkribiert, übersetzt und Untertitel einbrennt. Der Test behandelt Pipeline, Downloads, Cloud-Nutzung, Datenschutz und eine Warnung zum Projektstand.",
    "metaDescription": "MioSub ist ein Untertitel-Editor (AGPL-3.0), der über die Gemini-API übersetzt; Whisper kann lokal laufen. Pipeline, Datenschutz, fehlende Updates.",
    "twitterDescription": "MioSub im Test: quelloffener KI-Untertitel-Editor mit Gemini-API-Schlüssel, Whisper optional lokal, seit Juli kein Update. Quellen geprüft, nicht getestet.",
    "audience": "Menschen, die einen KI-Untertitel-Editor für Videoübersetzung suchen und akzeptieren, dass die Übersetzung über einen selbst eingerichteten Cloud-API-Schlüssel läuft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "miosub test",
      "gemini subtitle pro",
      "ki untertitel editor",
      "gemini untertitel übersetzung",
      "whisper untertitel editor open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub ist ein quelloffener Desktop-Untertitel-Editor, der Videos lädt oder importiert, transkribiert, mit Google Gemini übersetzt und Untertitel einbrennt.** Das Projekt hat seit dem 18. Juli 2026 kein Update erhalten und wird möglicherweise nicht mehr gepflegt: Prüfen Sie das, bevor Sie sich darauf verlassen. Die Übersetzung braucht einen Gemini-API-Schlüssel, die Spracherkennung mit Whisper kann lokal laufen. Der Test stützt sich auf Repository und Dokumentation, nicht auf eigene Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft MioSub lokal?",
        "answer": "Nur zum Teil. Die Spracherkennung kann lokal mit whisper.cpp laufen, Übersetzung und Feinschliff nutzen aber die Gemini-API mit einem Schlüssel, den Sie selbst stellen. Die Dokumentation nennt kein lokales Sprachmodell.",
        "bullets": [
          "AGPL-3.0, kostenlos; die API-Nutzung zahlen Sie an Google oder OpenAI.",
          "Installer für Windows, macOS und Linux.",
          "Letzte Version 3.1.9 vom 18. Juli 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "MioSub holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-miosub"
      },
      {
        "label": "Pipeline und KI",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub ist ein Untertitel-Editor, der Transkription, Gemini-Übersetzung und Einbrennen automatisiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Videolink ein oder importieren eine Datei, MioSub transkribiert, erstellt ein Glossar, übersetzt mit Gemini in langen Abschnitten, richtet die Zeiten aus und lässt Sie die Untertitel bearbeiten und exportieren."
          }
        ],
        "items": [
          "Die letzte Version ist 3.1.9 vom 18. Juli 2026; spätere Commits betreffen nur die README, daher gilt eine Veraltet-Warnung.",
          "Übersetzung und Glossar brauchen einen Gemini-API-Schlüssel; ein lokales Sprachmodell ist nicht dokumentiert.",
          "Die Spracherkennung läuft mit lokalem whisper.cpp oder mit OpenAI-Cloud-Whisper.",
          "Der Code startet Sentry, Amplitude und Mixpanel; eine Datenschutzerklärung wurde nicht gefunden.",
          "Das Projekt hieß früher Gemini-Subtitle-Pro; einige README-Links nutzen noch den alten Namen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MioSub herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases herunter.** Die Website verweist auf die Installationsanleitung und die Dokumentation."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[miosub.app](https://miosub.app)"
          },
          {
            "Angebot": "Releases",
            "Link": "[MioSub-Releases](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[corvo007/MioSub auf GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://miosub.app/en/docs/guide)"
          },
          {
            "Angebot": "Lokales Whisper einrichten",
            "Link": "[Anleitung für lokales Whisper](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "Dateien in Version 3.1.9: MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg und MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage und MioSub-linux-arm64.AppImage. Die README nennt Windows 10/11 64 Bit, macOS 12 oder neuer und Linux sowie mindestens 4 GB freien Arbeitsspeicher und eine Netzwerkverbindung. Eine Datenschutzerklärung wurde weder auf der Website noch im Repository gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "MioSub"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "MioSub": "3.1.9 (veröffentlicht am 18. Juli 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "MioSub": "18. Juli 2026 (spätere Commits ändern nur die README)"
          },
          {
            "Merkmal": "Lizenz",
            "MioSub": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "MioSub": "Windows 10/11 x64, macOS 12+ (Intel und Apple Silicon), Linux x64 und arm64"
          },
          {
            "Merkmal": "KI",
            "MioSub": "Gemini-API für die Übersetzung; Whisper lokal oder OpenAI-Cloud"
          },
          {
            "Merkmal": "Preis",
            "MioSub": "Kostenlos; API-Nutzung rechnet Google oder OpenAI ab"
          },
          {
            "Merkmal": "Hersteller",
            "MioSub": "Einzelnes GitHub-Konto corvo007; die Website nennt weder Firma noch Land"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "Was MioSub leistet",
        "content": [
          "**MioSub will aus einem Videolink mit wenig Handarbeit fertige zweisprachige Untertitel machen.** Die Dokumentation beschreibt sechs Schritte: Download mit yt-dlp, Audio-Extraktion, Whisper-Transkription, Gemini-Übersetzung und -Feinschliff, Ausrichtung und Einbrennen mit FFmpeg.",
          "Der Editor bietet eine Live-Vorschau, Sprecherkennzeichnung, Suchen und Ersetzen sowie Import und Export von SRT und ASS. Version 3.0 brachte einen eingebauten CTC-Aligner für Zeitmarken im Millisekundenbereich und Unterstützung für reine Audiodateien.",
          "Laut README dauert ein 30-Minuten-Video etwa 8 Minuten. PromptQuorum hat das nicht gemessen."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "Pipeline und KI: Was läuft wo",
        "content": [
          "**Die Sprachverarbeitung hängt an einem Cloud-API-Schlüssel; nur Teile der Audioarbeit laufen lokal.** Die Tabelle fasst README und Dokumentation zusammen."
        ],
        "columns": [
          "Schritt",
          "Angabe des Projekts"
        ],
        "rows": [
          {
            "Schritt": "Transkription",
            "Angabe des Projekts": "Lokales whisper.cpp (CPU-Kern enthalten, Modelldateien laden Sie selbst) oder OpenAI-Cloud-Whisper"
          },
          {
            "Schritt": "Glossar und Sprecher",
            "Angabe des Projekts": "Von einem LLM extrahiert und abgeleitet, laut Dokumentation Gemini"
          },
          {
            "Schritt": "Übersetzung",
            "Angabe des Projekts": "Gemini 2.5 oder 3 Flash bzw. 3 Pro mit eigenem Schlüssel; eigener Endpunkt möglich"
          },
          {
            "Schritt": "Ausrichtung",
            "Angabe des Projekts": "Lokales CTC-Aligner-Modell, beim ersten Start geladen"
          },
          {
            "Schritt": "Stimmtrennung",
            "Angabe des Projekts": "Optionales lokales .gguf-Modell für verrauschtes Audio"
          },
          {
            "Schritt": "Einbrennen",
            "Angabe des Projekts": "FFmpeg, feste oder weiche Untertitel"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Eine Datenschutzerklärung wurde nicht gefunden, und der Quellcode enthält Produktanalyse und Fehlerberichte.** PromptQuorum hat die App nicht ausgeführt und ihren Datenverkehr nicht geprüft."
        ],
        "items": [
          "In package.json stehen Sentry, Amplitude und Mixpanel. Die Datei electron/services/analyticsService.ts startet Amplitude und Mixpanel, wenn im Build Schlüssel gesetzt sind, und hängt eine erzeugte Nutzer-ID sowie Betriebssystem, Gerätemodell, Sprache und Zeitzone an. Im durchsuchten Code fand sich keine Opt-out-Einstellung.",
          "Die Dokumentation sagt nicht, was an Gemini gesendet wird. Der Quellcode zählt Audio-Eingabe-Token für Glossar, Sprecher, Feinschliff und Übersetzung, daher kann Audio an Google hochgeladen werden.",
          "Qualität und Kosten der Übersetzung hängen von Ihrem Gemini-Tarif ab; die FAQ nennt Quota- und Ratenlimit-Fehler sowie die Möglichkeit eines Drittanbieter-API-Proxys.",
          "Kein Update seit dem 18. Juli 2026. Spätere Commits änderten nur die README, daher wird das Projekt möglicherweise nicht mehr gepflegt.",
          "Weder Website noch Repository nennen Firma, Adresse oder Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub im Vergleich",
        "content": [
          "Diese Untertitel-Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "MioSub",
            "Wählen, wenn": "Sie Gemini für die Übersetzung akzeptieren und Untertitel mit Glossar wollen",
            "Preis": "Kostenlos, AGPL-3.0"
          },
          {
            "Werkzeug": "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            "Wählen, wenn": "Sie viele Engine-Kanäle wollen, auch lokale",
            "Preis": "Kostenlos, GPL-3.0"
          },
          {
            "Werkzeug": "[VideoLingo](/de/power-local-llm/videolingo-review)",
            "Wählen, wenn": "Sie eine Browser-Oberfläche und eine lokale HTTP-API wollen",
            "Preis": "Kostenlos, Apache-2.0"
          },
          {
            "Werkzeug": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Wählen, wenn": "Sie einen Untertitel-Editor mit lokaler Whisper-Erkennung wollen",
            "Preis": "Kostenlos, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist MioSub kostenlos?",
            "a": "Der Code steht unter AGPL-3.0 und die App kostet nichts, aber die Übersetzung braucht einen Gemini-API-Schlüssel und Cloud-Whisper einen OpenAI-Schlüssel; beides rechnen die Anbieter ab."
          },
          {
            "q": "Kann ich mit einem lokalen Modell übersetzen?",
            "a": "Dokumentation und README beschreiben für die Übersetzung nur Gemini, mit einer Einstellung für einen eigenen Endpunkt. Ein lokales Modell ist nicht dokumentiert, und PromptQuorum hat keines getestet."
          },
          {
            "q": "Wird MioSub noch gepflegt?",
            "a": "Die letzte Version ist 3.1.9 vom 18. Juli 2026. Spätere Commits änderten nur die README; prüfen Sie das Repository, bevor Sie sich darauf verlassen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "MioSub passt zu Menschen, die KI-Untertitel mit Glossar wollen und für die Sprachverarbeitung einen Gemini-API-Schlüssel akzeptieren, mit optional lokalem Whisper.",
          "Die Vorbehalte: kein Update seit dem 18. Juli 2026, daher möglicherweise nicht mehr gepflegt, keine Datenschutzerklärung, Analyse und Fehlerberichte im Code und kein lokales Sprachmodell. Nicht selbst getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/corvo007/MioSub) — Funktionen, Anforderungen und Lizenz.",
          "[Releases](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — Version 3.1.9 und Installer.",
          "[MioSub-Website](https://miosub.app) — Überblick.",
          "[Dokumentation](https://miosub.app/en/docs/guide) — Anleitungen, FAQ und Technik.",
          "[Anleitung für lokales Whisper](https://miosub.app/en/docs/guide/whisper) — Offline-Transkription einrichten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[pyVideoTrans im Test](/de/power-local-llm/pyvideotrans-review) — eine Videoübersetzungs-Pipeline mit vielen Engines.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-es.webp",
    "title": "MioSub: reseña de un editor de subtítulos con IA y Gemini",
    "seoTitle": "Reseña de MioSub: editor de subtítulos con IA y Gemini",
    "intro": "MioSub (antes Gemini-Subtitle-Pro) es un editor de subtítulos de escritorio de código abierto que transcribe, traduce e incrusta subtítulos. La reseña cubre el flujo, las descargas, el uso de la nube, la privacidad y un aviso de proyecto sin actualizar.",
    "metaDescription": "MioSub es un editor de subtítulos (AGPL-3.0) que traduce con la API de Gemini; Whisper puede ser local. Flujo, privacidad y falta de actualizaciones.",
    "twitterDescription": "Reseña de MioSub: editor de subtítulos con IA de código abierto, con clave de API de Gemini y Whisper local opcional; sin novedades desde julio. Sin pruebas propias.",
    "audience": "Personas que quieren un editor de subtítulos con IA para traducir vídeo y aceptan que la traducción pase por una clave de API en la nube que ellas mismas aportan.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "reseña miosub",
      "gemini subtitle pro",
      "editor de subtítulos con ia",
      "traducción de subtítulos con gemini",
      "editor de subtítulos whisper código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub es un editor de subtítulos de escritorio y de código abierto que descarga o importa vídeo, lo transcribe, lo traduce con Google Gemini e incrusta los subtítulos.** El proyecto no recibe actualizaciones desde el 18 de julio de 2026, así que puede estar abandonado: compruébalo antes de depender de él. La traducción necesita una clave de API de Gemini, mientras que el reconocimiento de voz con Whisper puede ejecutarse en local. Esta reseña se basa en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿MioSub funciona en local?",
        "answer": "Solo en parte. El reconocimiento de voz puede ejecutarse en local con whisper.cpp, pero la traducción y el pulido usan la API de Gemini con una clave que aportas tú. La documentación no nombra ningún modelo de lenguaje local.",
        "bullets": [
          "AGPL-3.0, gratis; pagas a Google u OpenAI por el uso de la API.",
          "Instaladores para Windows, macOS y Linux.",
          "Última versión 3.1.9 del 18 de julio de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener MioSub",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-miosub"
      },
      {
        "label": "Flujo e IA",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub es un editor de subtítulos que automatiza la transcripción, la traducción con Gemini y la incrustación."
          },
          {
            "type": "plain-terms",
            "text": "Pegas el enlace de un vídeo o importas un archivo, MioSub lo transcribe, crea un glosario, traduce con Gemini en bloques largos, alinea los tiempos y te deja editar y exportar los subtítulos."
          }
        ],
        "items": [
          "La última versión es la 3.1.9 del 18 de julio de 2026; los commits posteriores solo tocan el README, por eso se aplica un aviso de proyecto sin actualizar.",
          "La traducción y el glosario necesitan una clave de API de Gemini; no hay ningún modelo de lenguaje local documentado.",
          "El reconocimiento de voz puede ser whisper.cpp local o Whisper en la nube de OpenAI.",
          "El código inicia Sentry, Amplitude y Mixpanel; no se encontró política de privacidad.",
          "El proyecto se llamaba Gemini-Subtitle-Pro; algunos enlaces del README aún usan el nombre antiguo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener MioSub",
        "content": [
          "**Descarga el instalador para tu sistema desde GitHub Releases.** El sitio enlaza con la guía de instalación y la documentación."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[miosub.app](https://miosub.app)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de MioSub](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[corvo007/MioSub en GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://miosub.app/en/docs/guide)"
          },
          {
            "Elemento": "Configurar Whisper local",
            "Enlace": "[Guía de Whisper local](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "Archivos de la versión 3.1.9: MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg y MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage y MioSub-linux-arm64.AppImage. El README indica Windows 10/11 de 64 bits, macOS 12 o posterior y Linux, además de 4 GB o más de memoria libre y conexión de red. No se encontró ninguna página de política de privacidad en el sitio ni en el repositorio."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "MioSub"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "MioSub": "3.1.9 (publicada el 18 de julio de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "MioSub": "18 de julio de 2026 (los commits posteriores solo cambian el README)"
          },
          {
            "Atributo": "Licencia",
            "MioSub": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "MioSub": "Windows 10/11 x64, macOS 12+ (Intel y Apple Silicon), Linux x64 y arm64"
          },
          {
            "Atributo": "IA",
            "MioSub": "API de Gemini para traducir; Whisper local o en la nube de OpenAI"
          },
          {
            "Atributo": "Precio",
            "MioSub": "Gratis; el uso de la API lo cobra Google u OpenAI"
          },
          {
            "Atributo": "Autor",
            "MioSub": "Cuenta individual de GitHub corvo007; el sitio no nombra empresa ni país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "Qué hace MioSub",
        "content": [
          "**MioSub quiere convertir el enlace de un vídeo en subtítulos bilingües terminados con poco trabajo manual.** La documentación describe seis pasos: descarga con yt-dlp, extracción de audio, transcripción con Whisper, traducción y pulido con Gemini, alineación e incrustación con FFmpeg.",
          "El editor ofrece vista previa en vivo, etiquetas de hablante, buscar y reemplazar, e importa y exporta SRT y ASS. La versión 3.0 añadió un alineador CTC integrado con precisión de milisegundos y compatibilidad con archivos solo de audio.",
          "Según el README, un vídeo de 30 minutos tarda unos 8 minutos. PromptQuorum no lo midió."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "Flujo e IA: qué se ejecuta dónde",
        "content": [
          "**El trabajo con el idioma depende de una clave de API en la nube; solo una parte del trabajo con el audio es local.** La tabla resume el README y la documentación."
        ],
        "columns": [
          "Paso",
          "Lo que dice el proyecto"
        ],
        "rows": [
          {
            "Paso": "Transcripción",
            "Lo que dice el proyecto": "whisper.cpp local (núcleo para CPU incluido, los modelos los descargas tú) o Whisper en la nube de OpenAI"
          },
          {
            "Paso": "Glosario y hablantes",
            "Lo que dice el proyecto": "Extraídos e inferidos por un LLM que la documentación vincula con Gemini"
          },
          {
            "Paso": "Traducción",
            "Lo que dice el proyecto": "Gemini 2.5 o 3 Flash, o 3 Pro, con una clave tuya; se admite un punto de acceso propio"
          },
          {
            "Paso": "Alineación",
            "Lo que dice el proyecto": "Modelo local de alineación CTC, descargado al primer uso"
          },
          {
            "Paso": "Separación de voz",
            "Lo que dice el proyecto": "Modelo local .gguf opcional para audio con ruido"
          },
          {
            "Paso": "Incrustación",
            "Lo que dice el proyecto": "FFmpeg, subtítulos fijos o suaves"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**No se encontró política de privacidad y el código fuente incluye analítica de producto e informes de errores.** PromptQuorum no ejecutó la app ni inspeccionó su tráfico."
        ],
        "items": [
          "package.json enumera Sentry, Amplitude y Mixpanel. El archivo electron/services/analyticsService.ts inicia Amplitude y Mixpanel cuando la compilación incluye claves y adjunta un ID de usuario generado más el sistema operativo, el modelo del dispositivo, el idioma y la zona horaria. En el código revisado no se halló ningún ajuste para desactivarlo.",
          "La documentación no dice qué se envía a Gemini. El código cuenta tokens de entrada de audio para los pasos de glosario, hablantes, refinado y traducción, por lo que el audio podría subirse a Google.",
          "La calidad y el coste de la traducción dependen de tu plan de Gemini; las FAQ mencionan errores de cuota y de límite de peticiones y la opción de un proxy de API de terceros.",
          "Sin actualizaciones desde el 18 de julio de 2026. Los commits posteriores solo cambiaron el README, así que puede estar abandonado.",
          "Ni el sitio ni el repositorio nombran empresa, dirección o país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub frente a las alternativas",
        "content": [
          "Estas herramientas de subtítulos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "MioSub",
            "Elígela si": "Aceptas Gemini para traducir y quieres subtítulos con glosario",
            "Precio": "Gratis, AGPL-3.0"
          },
          {
            "Herramienta": "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            "Elígela si": "Quieres muchos canales de motores, también locales",
            "Precio": "Gratis, GPL-3.0"
          },
          {
            "Herramienta": "[VideoLingo](/es/power-local-llm/videolingo-review)",
            "Elígela si": "Quieres una interfaz en el navegador y una API HTTP local",
            "Precio": "Gratis, Apache-2.0"
          },
          {
            "Herramienta": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela si": "Quieres un editor de subtítulos con reconocimiento local de Whisper",
            "Precio": "Gratis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿MioSub es gratis?",
            "a": "El código es AGPL-3.0 y la app no cuesta nada, pero la traducción necesita una clave de API de Gemini y Whisper en la nube una de OpenAI; ambas las cobran esos proveedores."
          },
          {
            "q": "¿Puedo traducir con un modelo local?",
            "a": "La documentación y el README describen solo Gemini para traducir, con un ajuste de punto de acceso propio. No hay un modelo local documentado y PromptQuorum no probó ninguno."
          },
          {
            "q": "¿MioSub sigue con mantenimiento?",
            "a": "La última versión es la 3.1.9 del 18 de julio de 2026. Los commits posteriores solo cambiaron el README; revisa el repositorio antes de depender de él."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "MioSub encaja con quien quiere subtítulos con IA y glosario y acepta una clave de API de Gemini para el trabajo con el idioma, con Whisper opcionalmente local.",
          "Las reservas: sin actualizaciones desde el 18 de julio de 2026, por lo que puede estar abandonado, sin política de privacidad, con analítica e informes de errores en el código y sin modelo de lenguaje local. No se probó de forma práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/corvo007/MioSub) — funciones, requisitos y licencia.",
          "[Versiones](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — versión 3.1.9 e instaladores.",
          "[Sitio de MioSub](https://miosub.app) — resumen.",
          "[Documentación](https://miosub.app/en/docs/guide) — guías, FAQ y tecnología.",
          "[Guía de Whisper local](https://miosub.app/en/docs/guide/whisper) — transcripción sin conexión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — un flujo de traducción de vídeo con muchos motores.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-fr.webp",
    "title": "MioSub : test d’un éditeur de sous-titres IA basé sur Gemini",
    "seoTitle": "Test de MioSub : éditeur de sous-titres IA avec Gemini",
    "intro": "MioSub (ex-Gemini-Subtitle-Pro) est un éditeur de sous-titres de bureau open source qui transcrit, traduit et incruste les sous-titres. Le test couvre la chaîne, les téléchargements, l’usage du cloud, la confidentialité et un avertissement d’inactivité.",
    "metaDescription": "MioSub est un éditeur de sous-titres (AGPL-3.0) qui traduit via l’API Gemini ; Whisper peut être local. Chaîne, confidentialité, inactivité.",
    "twitterDescription": "Test de MioSub : éditeur de sous-titres IA open source avec clé d’API Gemini et Whisper local en option ; aucune mise à jour depuis juillet. Non testé.",
    "audience": "Personnes qui veulent un éditeur de sous-titres IA pour traduire des vidéos et acceptent que la traduction passe par une clé d’API cloud qu’elles fournissent.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "test miosub",
      "gemini subtitle pro",
      "éditeur de sous-titres ia",
      "traduction de sous-titres gemini",
      "éditeur de sous-titres whisper open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub est un éditeur de sous-titres de bureau open source qui télécharge ou importe une vidéo, la transcrit, la traduit avec Google Gemini et incruste les sous-titres.** Le projet n’a reçu aucune mise à jour depuis le 18 juillet 2026 et peut donc être abandonné : vérifiez avant de vous y fier. La traduction exige une clé d’API Gemini, tandis que la reconnaissance vocale avec Whisper peut tourner en local. Ce test s’appuie sur le dépôt et la documentation, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "MioSub fonctionne-t-il en local ?",
        "answer": "Seulement en partie. La reconnaissance vocale peut tourner en local avec whisper.cpp, mais la traduction et le polissage passent par l’API Gemini avec une clé que vous fournissez. La documentation ne nomme aucun modèle de langage local.",
        "bullets": [
          "AGPL-3.0, gratuit ; vous payez Google ou OpenAI pour l’usage de l’API.",
          "Installateurs pour Windows, macOS et Linux.",
          "Dernière version 3.1.9 du 18 juillet 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir MioSub",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "what-is-miosub"
      },
      {
        "label": "Chaîne et IA",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub est un éditeur de sous-titres qui automatise la transcription, la traduction Gemini et l’incrustation."
          },
          {
            "type": "plain-terms",
            "text": "Vous collez le lien d’une vidéo ou importez un fichier, MioSub la transcrit, crée un glossaire, traduit avec Gemini par longs segments, aligne les temps et vous laisse modifier et exporter les sous-titres."
          }
        ],
        "items": [
          "La dernière version est la 3.1.9 du 18 juillet 2026 ; les commits suivants ne touchent que le README, d’où un avertissement d’inactivité.",
          "La traduction et le glossaire exigent une clé d’API Gemini ; aucun modèle de langage local n’est documenté.",
          "La reconnaissance vocale peut être whisper.cpp local ou Whisper cloud d’OpenAI.",
          "Le code initialise Sentry, Amplitude et Mixpanel ; aucune politique de confidentialité n’a été trouvée.",
          "Le projet s’appelait Gemini-Subtitle-Pro ; certains liens du README utilisent encore l’ancien nom."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir MioSub",
        "content": [
          "**Téléchargez l’installateur de votre système depuis GitHub Releases.** Le site renvoie au guide d’installation et à la documentation."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[miosub.app](https://miosub.app)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions de MioSub](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[corvo007/MioSub sur GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://miosub.app/en/docs/guide)"
          },
          {
            "Élément": "Configurer Whisper en local",
            "Lien": "[Guide de Whisper local](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "Fichiers de la version 3.1.9 : MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg et MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage et MioSub-linux-arm64.AppImage. Le README indique Windows 10/11 64 bits, macOS 12 ou plus récent et Linux, avec au moins 4 Go de mémoire libre et une connexion réseau. Aucune page de politique de confidentialité n’a été trouvée sur le site ni dans le dépôt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "MioSub"
        ],
        "rows": [
          {
            "Critère": "Version",
            "MioSub": "3.1.9 (publiée le 18 juillet 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "MioSub": "18 juillet 2026 (les commits suivants ne modifient que le README)"
          },
          {
            "Critère": "Licence",
            "MioSub": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "MioSub": "Windows 10/11 x64, macOS 12+ (Intel et Apple Silicon), Linux x64 et arm64"
          },
          {
            "Critère": "IA",
            "MioSub": "API Gemini pour la traduction ; Whisper local ou cloud OpenAI"
          },
          {
            "Critère": "Prix",
            "MioSub": "Gratuit ; l’usage de l’API est facturé par Google ou OpenAI"
          },
          {
            "Critère": "Auteur",
            "MioSub": "Compte GitHub individuel corvo007 ; le site ne nomme ni société ni pays"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "Ce que fait MioSub",
        "content": [
          "**MioSub veut transformer le lien d’une vidéo en sous-titres bilingues terminés avec peu de travail manuel.** La documentation décrit six étapes : téléchargement avec yt-dlp, extraction audio, transcription Whisper, traduction et polissage Gemini, alignement et incrustation avec FFmpeg.",
          "L’éditeur propose un aperçu en direct, des étiquettes de locuteurs, la recherche et le remplacement, et importe et exporte des fichiers SRT et ASS. La version 3.0 a ajouté un aligneur CTC intégré au niveau de la milliseconde et la prise en charge des fichiers audio seuls.",
          "Selon le README, une vidéo de 30 minutes demande environ 8 minutes. PromptQuorum ne l’a pas mesuré."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "Chaîne et IA : ce qui tourne où",
        "content": [
          "**Le travail sur la langue dépend d’une clé d’API cloud ; seule une partie du travail audio est locale.** Le tableau résume le README et la documentation."
        ],
        "columns": [
          "Étape",
          "Ce que dit le projet"
        ],
        "rows": [
          {
            "Étape": "Transcription",
            "Ce que dit le projet": "whisper.cpp local (noyau CPU inclus, modèles à télécharger vous-même) ou Whisper cloud d’OpenAI"
          },
          {
            "Étape": "Glossaire et locuteurs",
            "Ce que dit le projet": "Extraits et déduits par un LLM que la documentation associe à Gemini"
          },
          {
            "Étape": "Traduction",
            "Ce que dit le projet": "Gemini 2.5 ou 3 Flash, ou 3 Pro, avec votre clé ; point d’accès personnalisé possible"
          },
          {
            "Étape": "Alignement",
            "Ce que dit le projet": "Modèle d’alignement CTC local, téléchargé au premier usage"
          },
          {
            "Étape": "Séparation vocale",
            "Ce que dit le projet": "Modèle local .gguf facultatif pour l’audio bruité"
          },
          {
            "Étape": "Incrustation",
            "Ce que dit le projet": "FFmpeg, sous-titres incrustés ou séparés"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Aucune politique de confidentialité n’a été trouvée, et le code source inclut de l’analyse produit et des rapports d’erreurs.** PromptQuorum n’a pas exécuté l’appli ni inspecté son trafic."
        ],
        "items": [
          "package.json liste Sentry, Amplitude et Mixpanel. Le fichier electron/services/analyticsService.ts démarre Amplitude et Mixpanel lorsque des clés sont définies dans le build et joint un identifiant utilisateur généré ainsi que le système, le modèle d’appareil, la langue et le fuseau horaire. Aucun réglage de désactivation n’a été trouvé dans le code examiné.",
          "La documentation ne dit pas ce qui est envoyé à Gemini. Le code compte des jetons d’entrée audio pour les étapes de glossaire, de locuteurs, de raffinement et de traduction ; l’audio peut donc être envoyé à Google.",
          "La qualité et le coût de la traduction dépendent de votre offre Gemini ; la FAQ mentionne des erreurs de quota et de limite de requêtes et la possibilité d’un proxy d’API tiers.",
          "Aucune mise à jour depuis le 18 juillet 2026. Les commits suivants n’ont modifié que le README, le projet peut donc être abandonné.",
          "Ni le site ni le dépôt ne nomment de société, d’adresse ou de pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub face aux alternatives",
        "content": [
          "Ces outils de sous-titrage figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "MioSub",
            "À choisir si": "Vous acceptez Gemini pour traduire et voulez des sous-titres avec glossaire",
            "Prix": "Gratuit, AGPL-3.0"
          },
          {
            "Outil": "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            "À choisir si": "Vous voulez de nombreux canaux de moteurs, dont locaux",
            "Prix": "Gratuit, GPL-3.0"
          },
          {
            "Outil": "[VideoLingo](/fr/power-local-llm/videolingo-review)",
            "À choisir si": "Vous voulez une interface dans le navigateur et une API HTTP locale",
            "Prix": "Gratuit, Apache-2.0"
          },
          {
            "Outil": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez un éditeur de sous-titres avec reconnaissance Whisper locale",
            "Prix": "Gratuit, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "MioSub est-il gratuit ?",
            "a": "Le code est sous AGPL-3.0 et l’appli ne coûte rien, mais la traduction exige une clé d’API Gemini et Whisper cloud une clé OpenAI ; ces fournisseurs les facturent."
          },
          {
            "q": "Puis-je traduire avec un modèle local ?",
            "a": "La documentation et le README ne décrivent que Gemini pour la traduction, avec un réglage de point d’accès personnalisé. Aucun modèle local n’est documenté et PromptQuorum n’en a pas testé."
          },
          {
            "q": "MioSub est-il toujours maintenu ?",
            "a": "La dernière version est la 3.1.9 du 18 juillet 2026. Les commits suivants n’ont modifié que le README ; vérifiez le dépôt avant de vous y fier."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "MioSub convient à qui veut des sous-titres IA avec glossaire et accepte une clé d’API Gemini pour le travail sur la langue, avec Whisper éventuellement local.",
          "Les réserves : aucune mise à jour depuis le 18 juillet 2026, donc projet peut-être abandonné, pas de politique de confidentialité, analyse et rapports d’erreurs dans le code, et aucun modèle de langage local. Non testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/corvo007/MioSub) — fonctions, prérequis et licence.",
          "[Versions](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — version 3.1.9 et installateurs.",
          "[Site de MioSub](https://miosub.app) — présentation.",
          "[Documentation](https://miosub.app/en/docs/guide) — guides, FAQ et technique.",
          "[Guide de Whisper local](https://miosub.app/en/docs/guide/whisper) — transcription hors ligne."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — une chaîne de traduction vidéo avec de nombreux moteurs.",
          "[Annuaire des applis d’IA local](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-ja.webp",
    "title": "MioSubレビュー：Geminiを使うAI字幕エディター",
    "seoTitle": "MioSubレビュー：Gemini連携のAI字幕エディター",
    "intro": "MioSub（旧Gemini-Subtitle-Pro）は、文字起こし、翻訳、字幕の焼き込みを行うオープンソースのデスクトップ字幕エディターです。処理の流れ、ダウンロード、クラウド利用、プライバシー、更新停止の警告を解説します。",
    "metaDescription": "MioSubはGemini APIで翻訳するAGPL-3.0の字幕エディター。Whisperはローカルでも動作します。処理の流れ、プライバシー、更新が止まっている点を解説。",
    "twitterDescription": "MioSubレビュー：Gemini APIキーが必要なオープンソースのAI字幕エディター。Whisperはローカルも可。7月以降更新なし。情報源を確認、実機検証は未実施。",
    "audience": "動画翻訳用のAI字幕エディターを探していて、翻訳が自分で用意するクラウドAPIキー経由で行われることを受け入れられる方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "miosub レビュー",
      "gemini subtitle pro",
      "ai 字幕 エディター",
      "gemini 字幕 翻訳",
      "whisper 字幕 エディター オープンソース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSubは、動画をダウンロードまたは取り込み、文字起こしし、Google Geminiで翻訳して字幕を焼き込むオープンソースのデスクトップ字幕エディターです。** プロジェクトは2026年7月18日以降更新されておらず、メンテナンスが止まっている可能性があります。利用前に確認してください。翻訳にはGemini APIキーが必要で、Whisperによる音声認識はローカルで動かせます。このレビューはリポジトリとドキュメントに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "MioSubはローカルで動きますか？",
        "answer": "一部のみです。音声認識はwhisper.cppでローカル実行できますが、翻訳と推敲は自分で用意したキーでGemini APIを使います。ドキュメントにローカルの言語モデルの記載はありません。",
        "bullets": [
          "AGPL-3.0で無料。API利用料はGoogleまたはOpenAIに支払います。",
          "Windows、macOS、Linux用のインストーラーがあります。",
          "最新リリースは2026年7月18日の3.1.9です。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "MioSubの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-miosub"
      },
      {
        "label": "処理の流れとAI",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSubは、文字起こし、Gemini翻訳、焼き込みを自動化する字幕エディターです。"
          },
          {
            "type": "plain-terms",
            "text": "動画のリンクを貼るかファイルを取り込むと、文字起こし、用語集の作成、Geminiによる長い区間での翻訳、タイミング調整が行われ、字幕を編集して書き出せます。"
          }
        ],
        "items": [
          "最新は2026年7月18日の3.1.9で、その後のコミットはREADMEのみのため、更新停止の警告が付きます。",
          "翻訳と用語集にはGemini APIキーが必要で、ローカルの言語モデルは文書化されていません。",
          "音声認識はローカルのwhisper.cppまたはOpenAIのクラウドWhisperです。",
          "コードはSentry、Amplitude、Mixpanelを初期化します。プライバシーポリシーは見つかりませんでした。",
          "旧名はGemini-Subtitle-Proで、READMEの一部リンクは旧名のままです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MioSubを入手する",
        "content": [
          "**GitHub Releasesから、お使いのOS用のインストーラーをダウンロードします。** サイトにはインストールガイドとドキュメントへのリンクがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[miosub.app](https://miosub.app)"
          },
          {
            "項目": "リリース",
            "リンク": "[MioSubのリリース](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのcorvo007/MioSub](https://github.com/corvo007/MioSub)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://miosub.app/en/docs/guide)"
          },
          {
            "項目": "ローカルWhisperの設定",
            "リンク": "[ローカルWhisperガイド](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "バージョン3.1.9のファイル：MioSub-win-x64-setup.exe、MioSub-mac-arm64.dmg と MioSub-mac-x64.dmg、MioSub-linux-x86_64.AppImage と MioSub-linux-arm64.AppImage。READMEはWindows 10/11（64ビット）、macOS 12以降、Linuxに加え、4GB以上の空きメモリとネットワーク接続を挙げています。サイトにもリポジトリにもプライバシーポリシーのページは見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "MioSub"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "MioSub": "3.1.9（2026年7月18日リリース）"
          },
          {
            "項目": "最終更新",
            "MioSub": "2026年7月18日（以降のコミットはREADMEのみ）"
          },
          {
            "項目": "ライセンス",
            "MioSub": "AGPL-3.0"
          },
          {
            "項目": "対応OS",
            "MioSub": "Windows 10/11 x64、macOS 12以上（IntelとApple Silicon）、Linux x64とarm64"
          },
          {
            "項目": "AI",
            "MioSub": "翻訳はGemini API、Whisperはローカルまたは OpenAIクラウド"
          },
          {
            "項目": "料金",
            "MioSub": "無料。API利用料はGoogleまたはOpenAIが課金"
          },
          {
            "項目": "開発元",
            "MioSub": "個人のGitHubアカウントcorvo007。サイトに会社名も国も記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "MioSubでできること",
        "content": [
          "**MioSubは、動画のリンクから手作業を減らして二言語字幕を仕上げることを目指しています。** ドキュメントは6つの工程を示しています：yt-dlpでのダウンロード、音声抽出、Whisperでの文字起こし、Geminiでの翻訳と推敲、タイミング調整、FFmpegでの焼き込み。",
          "エディターにはリアルタイムのプレビュー、話者ラベル、検索と置換があり、SRTとASSを読み書きできます。バージョン3.0では、ミリ秒単位の内蔵CTCアライナーと音声のみのファイルへの対応が加わりました。",
          "READMEによると、30分の動画は約8分で処理できます。PromptQuorumは計測していません。"
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "処理の流れとAI：どこで何が動くか",
        "content": [
          "**言語処理はクラウドのAPIキーに依存し、音声処理の一部だけがローカルです。** 表はREADMEとドキュメントの記載をまとめたものです。"
        ],
        "columns": [
          "工程",
          "プロジェクトの記載"
        ],
        "rows": [
          {
            "工程": "文字起こし",
            "プロジェクトの記載": "ローカルのwhisper.cpp（CPU用コア同梱、モデルは自分でダウンロード）またはOpenAIのクラウドWhisper"
          },
          {
            "工程": "用語集と話者",
            "プロジェクトの記載": "LLMが抽出・推定し、ドキュメントではGeminiと関連付けられています"
          },
          {
            "工程": "翻訳",
            "プロジェクトの記載": "Gemini 2.5または3 Flash、3 Pro。自分のキーを使い、カスタムエンドポイントも可"
          },
          {
            "工程": "タイミング調整",
            "プロジェクトの記載": "ローカルのCTCアライナーモデル。初回使用時にダウンロード"
          },
          {
            "工程": "ボーカル分離",
            "プロジェクトの記載": "雑音の多い音声向けの任意のローカル.ggufモデル"
          },
          {
            "工程": "焼き込み",
            "プロジェクトの記載": "FFmpeg。ハード字幕とソフト字幕"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーは見つからず、ソースコードには利用分析とエラー報告が含まれています。** PromptQuorumはアプリを実行しておらず、通信も検査していません。"
        ],
        "items": [
          "package.jsonにはSentry、Amplitude、Mixpanelが記載されています。electron/services/analyticsService.tsは、ビルドにキーが設定されているとAmplitudeとMixpanelを起動し、生成したユーザーIDに加えて、OS、デバイスモデル、言語、タイムゾーンを付けます。調べた範囲のコードに、無効にする設定は見つかりませんでした。",
          "ドキュメントには、Geminiに何が送られるかの記載がありません。ソースコードは用語集、話者、推敲、翻訳の各工程で音声入力トークンを数えているため、音声がGoogleにアップロードされる可能性があります。",
          "翻訳の品質と費用はGeminiのプランによります。FAQにはクォータやレート制限のエラー、サードパーティのAPIプロキシを使う方法が載っています。",
          "2026年7月18日以降更新がありません。その後のコミットはREADMEだけなので、メンテナンスが止まっている可能性があります。",
          "サイトにもリポジトリにも、会社名、住所、国の記載はありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSubと代替ツールの比較",
        "content": [
          "次の字幕ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "MioSub",
            "選ぶ場面": "翻訳にGeminiを使うことを受け入れ、用語集つきの字幕が欲しい",
            "料金": "無料、AGPL-3.0"
          },
          {
            "ツール": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "選ぶ場面": "ローカルを含む多様なエンジンを選びたい",
            "料金": "無料、GPL-3.0"
          },
          {
            "ツール": "[VideoLingo](/ja/power-local-llm/videolingo-review)",
            "選ぶ場面": "ブラウザ画面とローカルのHTTP APIが欲しい",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "選ぶ場面": "ローカルのWhisper認識を備えた字幕エディターが欲しい",
            "料金": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "MioSubは無料ですか？",
            "a": "コードはAGPL-3.0でアプリは無料ですが、翻訳にはGemini APIキー、クラウドWhisperにはOpenAIのキーが必要で、どちらも各社が課金します。"
          },
          {
            "q": "ローカルのモデルで翻訳できますか？",
            "a": "ドキュメントとREADMEが翻訳用として挙げるのはGeminiのみで、カスタムエンドポイントの設定があります。ローカルモデルは文書化されておらず、PromptQuorumも試していません。"
          },
          {
            "q": "MioSubはまだメンテナンスされていますか？",
            "a": "最新リリースは2026年7月18日の3.1.9です。その後のコミットはREADMEのみなので、利用前にリポジトリを確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "MioSubは、用語集つきのAI字幕が欲しく、言語処理にGemini APIキーを使うことを受け入れ、Whisperを必要に応じてローカルで動かす方に向いています。",
          "注意点：2026年7月18日以降更新がなくメンテナンスが止まっている可能性があること、プライバシーポリシーがないこと、コードに分析とエラー報告が含まれること、ローカルの言語モデルがないこと。実機検証は行っていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/corvo007/MioSub) — 機能、要件、ライセンス。",
          "[リリース](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — バージョン3.1.9とインストーラー。",
          "[MioSub公式サイト](https://miosub.app) — 概要。",
          "[ドキュメント](https://miosub.app/en/docs/guide) — ガイド、FAQ、技術解説。",
          "[ローカルWhisperガイド](https://miosub.app/en/docs/guide/whisper) — オフライン文字起こしの設定。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[pyVideoTransレビュー](/ja/power-local-llm/pyvideotrans-review) — 多くのエンジンを使える動画翻訳ツール。",
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-zh.webp",
    "title": "MioSub 评测：基于 Gemini 的 AI 字幕编辑器",
    "seoTitle": "MioSub 评测：基于 Gemini 的 AI 字幕编辑器与更新警告",
    "intro": "MioSub（原 Gemini-Subtitle-Pro）是一款开源桌面字幕编辑器，可转写、翻译并烧录字幕。本文介绍处理流程、下载方式、云端使用、隐私，以及项目长期未更新的警告。",
    "metaDescription": "MioSub 是通过 Gemini API 翻译的 AGPL-3.0 字幕编辑器，Whisper 可在本地运行。介绍处理流程、隐私问题和自 7 月起未更新的警告。",
    "twitterDescription": "MioSub 评测：需要 Gemini API 密钥的开源 AI 字幕编辑器，Whisper 可选本地运行，7 月后无更新。已核对资料，未做实际测试。",
    "audience": "想用 AI 字幕编辑器做视频翻译，并接受翻译需通过自己提供的云端 API 密钥完成的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "miosub 评测",
      "gemini subtitle pro",
      "ai 字幕编辑器",
      "gemini 字幕翻译",
      "whisper 字幕编辑器 开源"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub 是一款开源桌面字幕编辑器，可下载或导入视频、转写、用 Google Gemini 翻译并烧录字幕。** 项目自 2026 年 7 月 18 日起没有更新，可能已无人维护，使用前请先核实。翻译需要 Gemini API 密钥，而 Whisper 语音识别可以在本地运行。本文依据代码仓库和文档，没有做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "MioSub 能在本地运行吗？",
        "answer": "只有一部分。语音识别可用 whisper.cpp 在本地运行，但翻译和润色要用你自己提供的密钥调用 Gemini API。文档没有提到任何本地语言模型。",
        "bullets": [
          "AGPL-3.0，免费；API 费用付给 Google 或 OpenAI。",
          "提供 Windows、macOS 和 Linux 安装包。",
          "最新版本为 2026 年 7 月 18 日的 3.1.9。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 MioSub",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-miosub"
      },
      {
        "label": "流程与 AI",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub 是一个自动完成转写、Gemini 翻译和字幕烧录的字幕编辑器。"
          },
          {
            "type": "plain-terms",
            "text": "粘贴视频链接或导入文件后，MioSub 会转写、生成术语表、用 Gemini 分长段翻译、对齐时间轴，然后你可以编辑并导出字幕。"
          }
        ],
        "items": [
          "最新版本是 2026 年 7 月 18 日的 3.1.9，之后的提交只改了 README，因此适用未更新警告。",
          "翻译和术语表需要 Gemini API 密钥，文档中没有本地语言模型。",
          "语音识别可用本地 whisper.cpp，或 OpenAI 云端 Whisper。",
          "代码会初始化 Sentry、Amplitude 和 Mixpanel，未找到隐私政策。",
          "项目原名 Gemini-Subtitle-Pro，README 里仍有部分链接使用旧名称。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 MioSub",
        "content": [
          "**从 GitHub Releases 下载适合你系统的安装包。** 官网提供安装指南和文档的链接。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[miosub.app](https://miosub.app)"
          },
          {
            "项目": "发布页",
            "链接": "[MioSub 发布页](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 corvo007/MioSub](https://github.com/corvo007/MioSub)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://miosub.app/en/docs/guide)"
          },
          {
            "项目": "配置本地 Whisper",
            "链接": "[本地 Whisper 指南](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "3.1.9 版文件：MioSub-win-x64-setup.exe、MioSub-mac-arm64.dmg 和 MioSub-mac-x64.dmg、MioSub-linux-x86_64.AppImage 和 MioSub-linux-arm64.AppImage。README 列出 Windows 10/11 64 位、macOS 12 及以上和 Linux，另需 4 GB 以上可用内存和网络连接。官网和代码仓库中都没有找到隐私政策页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "MioSub"
        ],
        "rows": [
          {
            "项目": "版本",
            "MioSub": "3.1.9（2026 年 7 月 18 日发布）"
          },
          {
            "项目": "最近更新",
            "MioSub": "2026 年 7 月 18 日（之后的提交仅修改 README）"
          },
          {
            "项目": "许可证",
            "MioSub": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "MioSub": "Windows 10/11 x64、macOS 12+（Intel 和 Apple 芯片）、Linux x64 和 arm64"
          },
          {
            "项目": "AI",
            "MioSub": "翻译用 Gemini API；Whisper 本地或 OpenAI 云端"
          },
          {
            "项目": "价格",
            "MioSub": "免费；API 费用由 Google 或 OpenAI 收取"
          },
          {
            "项目": "作者",
            "MioSub": "个人 GitHub 账号 corvo007；官网未提及公司或国家"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "MioSub 能做什么",
        "content": [
          "**MioSub 想让一个视频链接用很少的人工操作变成完成的双语字幕。** 文档描述了六个步骤：用 yt-dlp 下载、提取音频、Whisper 转写、Gemini 翻译与润色、对齐时间轴，以及用 FFmpeg 烧录。",
          "编辑器提供实时预览、说话人标签、搜索替换，可导入导出 SRT 和 ASS。3.0 版新增毫秒级的内置 CTC 对齐器，并支持纯音频文件。",
          "据 README，30 分钟的视频约需 8 分钟。PromptQuorum 没有测量过。"
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "流程与 AI：什么在哪里运行",
        "content": [
          "**语言处理依赖云端 API 密钥，只有一部分音频处理在本地。** 下表汇总了 README 和文档的说法。"
        ],
        "columns": [
          "步骤",
          "项目的说法"
        ],
        "rows": [
          {
            "步骤": "转写",
            "项目的说法": "本地 whisper.cpp（含 CPU 核心，模型需自行下载）或 OpenAI 云端 Whisper"
          },
          {
            "步骤": "术语表与说话人",
            "项目的说法": "由大模型提取和推断，文档将其与 Gemini 关联"
          },
          {
            "步骤": "翻译",
            "项目的说法": "Gemini 2.5 或 3 Flash、3 Pro，使用你自己的密钥；允许自定义接口"
          },
          {
            "步骤": "时间轴对齐",
            "项目的说法": "本地 CTC 对齐模型，首次使用时下载"
          },
          {
            "步骤": "人声分离",
            "项目的说法": "可选的本地 .gguf 模型，用于嘈杂音频"
          },
          {
            "步骤": "烧录",
            "项目的说法": "FFmpeg，硬字幕或软字幕"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**未找到隐私政策，而且源代码包含产品分析和错误上报。** PromptQuorum 没有运行该应用，也没有检查其网络流量。"
        ],
        "items": [
          "package.json 列出了 Sentry、Amplitude 和 Mixpanel。electron/services/analyticsService.ts 在构建中设置了密钥时会启动 Amplitude 和 Mixpanel，并附带生成的用户 ID 以及操作系统、设备型号、语言和时区。在检索过的代码中没有找到关闭选项。",
          "文档没有说明会向 Gemini 发送什么内容。源代码对术语表、说话人、精修和翻译各步骤统计音频输入 token，因此音频可能会上传到 Google。",
          "翻译质量和费用取决于你的 Gemini 套餐；FAQ 列出了配额和限流错误，以及使用第三方 API 代理的选项。",
          "2026 年 7 月 18 日之后没有更新。之后的提交只改了 README，因此项目可能已无人维护。",
          "官网和代码仓库都没有提及公司、地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub 与替代方案对比",
        "content": [
          "以下字幕工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "MioSub",
            "适合的情况": "接受用 Gemini 翻译，并想要带术语表的字幕",
            "价格": "免费，AGPL-3.0"
          },
          {
            "工具": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "适合的情况": "想要包含本地引擎在内的多种引擎渠道",
            "价格": "免费，GPL-3.0"
          },
          {
            "工具": "[VideoLingo](/zh/power-local-llm/videolingo-review)",
            "适合的情况": "想要浏览器界面和本地 HTTP API",
            "价格": "免费，Apache-2.0"
          },
          {
            "工具": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "适合的情况": "想要带本地 Whisper 识别的字幕编辑器",
            "价格": "免费，MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "MioSub 免费吗？",
            "a": "代码采用 AGPL-3.0，应用本身免费，但翻译需要 Gemini API 密钥，云端 Whisper 需要 OpenAI 密钥，费用均由这些服务商收取。"
          },
          {
            "q": "能用本地模型翻译吗？",
            "a": "文档和 README 只把 Gemini 作为翻译方案，并提供自定义接口设置。没有记载本地模型，PromptQuorum 也没有测试过。"
          },
          {
            "q": "MioSub 还在维护吗？",
            "a": "最新版本是 2026 年 7 月 18 日的 3.1.9。之后的提交只改了 README，使用前请先查看代码仓库。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "MioSub 适合想要带术语表的 AI 字幕、接受用 Gemini API 密钥处理语言任务，并可选择本地 Whisper 的用户。",
          "需要注意：2026 年 7 月 18 日之后没有更新，可能已无人维护；没有隐私政策；代码中有分析和错误上报；没有本地语言模型。本文未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/corvo007/MioSub) — 功能、要求和许可证。",
          "[发布页](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — 3.1.9 版本和安装包。",
          "[MioSub 官网](https://miosub.app) — 概览。",
          "[文档](https://miosub.app/en/docs/guide) — 指南、FAQ 和技术说明。",
          "[本地 Whisper 指南](https://miosub.app/en/docs/guide/whisper) — 离线转写设置。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[pyVideoTrans 评测](/zh/power-local-llm/pyvideotrans-review) — 支持多种引擎的视频翻译流程。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-pt.webp",
    "title": "MioSub: análise de um editor de legendas com IA e Gemini",
    "seoTitle": "Análise do MioSub: editor de legendas com IA e Gemini",
    "intro": "O MioSub (antes Gemini-Subtitle-Pro) é um editor de legendas desktop de código aberto que transcreve, traduz e grava legendas no vídeo. A análise cobre o fluxo, os downloads, o uso da nuvem, a privacidade e um aviso de projeto sem atualização.",
    "metaDescription": "O MioSub é um editor de legendas (AGPL-3.0) que traduz pela API do Gemini; o Whisper pode ser local. Fluxo, privacidade e falta de atualizações.",
    "twitterDescription": "Análise do MioSub: editor de legendas com IA de código aberto, com chave de API do Gemini e Whisper local opcional; sem atualização desde julho. Sem teste prático.",
    "audience": "Quem quer um editor de legendas com IA para traduzir vídeos e aceita que a tradução passe por uma chave de API na nuvem fornecida por você.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "análise miosub",
      "gemini subtitle pro",
      "editor de legendas com ia",
      "tradução de legendas com gemini",
      "editor de legendas whisper código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O MioSub é um editor de legendas desktop de código aberto que baixa ou importa um vídeo, transcreve, traduz com o Google Gemini e grava as legendas.** O projeto não recebe atualização desde 18 de julho de 2026 e pode estar abandonado: confira antes de depender dele. A tradução exige uma chave de API do Gemini, enquanto o reconhecimento de fala com Whisper pode rodar localmente. Esta análise se baseia no repositório e na documentação, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O MioSub roda localmente?",
        "answer": "Só em parte. O reconhecimento de fala pode rodar localmente com whisper.cpp, mas a tradução e o refinamento usam a API do Gemini com uma chave que você fornece. A documentação não cita nenhum modelo de linguagem local.",
        "bullets": [
          "AGPL-3.0, grátis; você paga ao Google ou à OpenAI pelo uso da API.",
          "Instaladores para Windows, macOS e Linux.",
          "Última versão 3.1.9, de 18 de julho de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o MioSub",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-miosub"
      },
      {
        "label": "Fluxo e IA",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O MioSub é um editor de legendas que automatiza a transcrição, a tradução com Gemini e a gravação no vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você cola o link de um vídeo ou importa um arquivo, o MioSub transcreve, cria um glossário, traduz com o Gemini em trechos longos, alinha os tempos e deixa você editar e exportar as legendas."
          }
        ],
        "items": [
          "A última versão é a 3.1.9, de 18 de julho de 2026; os commits seguintes só mexem no README, por isso vale um aviso de projeto sem atualização.",
          "Tradução e glossário exigem uma chave de API do Gemini; nenhum modelo de linguagem local está documentado.",
          "O reconhecimento de fala pode ser whisper.cpp local ou o Whisper na nuvem da OpenAI.",
          "O código inicia Sentry, Amplitude e Mixpanel; não foi encontrada política de privacidade.",
          "O projeto se chamava Gemini-Subtitle-Pro; alguns links do README ainda usam o nome antigo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o MioSub",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases.** O site aponta para o guia de instalação e a documentação."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[miosub.app](https://miosub.app)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do MioSub](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[corvo007/MioSub no GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://miosub.app/en/docs/guide)"
          },
          {
            "Item": "Configurar o Whisper local",
            "Link": "[Guia do Whisper local](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "Arquivos da versão 3.1.9: MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg e MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage e MioSub-linux-arm64.AppImage. O README lista Windows 10/11 de 64 bits, macOS 12 ou mais recente e Linux, além de 4 GB ou mais de memória livre e conexão de rede. Nenhuma página de política de privacidade foi encontrada no site nem no repositório."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "MioSub"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "MioSub": "3.1.9 (lançada em 18 de julho de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "MioSub": "18 de julho de 2026 (os commits seguintes só alteram o README)"
          },
          {
            "Atributo": "Licença",
            "MioSub": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "MioSub": "Windows 10/11 x64, macOS 12+ (Intel e Apple Silicon), Linux x64 e arm64"
          },
          {
            "Atributo": "IA",
            "MioSub": "API do Gemini para traduzir; Whisper local ou na nuvem da OpenAI"
          },
          {
            "Atributo": "Preço",
            "MioSub": "Grátis; o uso da API é cobrado pelo Google ou pela OpenAI"
          },
          {
            "Atributo": "Autor",
            "MioSub": "Conta individual do GitHub corvo007; o site não cita empresa nem país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "O que o MioSub faz",
        "content": [
          "**O MioSub quer transformar o link de um vídeo em legendas bilíngues prontas com pouco trabalho manual.** A documentação descreve seis etapas: download com yt-dlp, extração de áudio, transcrição com Whisper, tradução e refinamento com Gemini, alinhamento e gravação com FFmpeg.",
          "O editor tem pré-visualização ao vivo, rótulos de falantes, busca e substituição, e importa e exporta SRT e ASS. A versão 3.0 trouxe um alinhador CTC embutido com precisão de milissegundos e suporte a arquivos só de áudio.",
          "Segundo o README, um vídeo de 30 minutos leva cerca de 8 minutos. O PromptQuorum não mediu isso."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "Fluxo e IA: o que roda onde",
        "content": [
          "**O trabalho com o idioma depende de uma chave de API na nuvem; só parte do trabalho com o áudio é local.** A tabela resume o README e a documentação."
        ],
        "columns": [
          "Etapa",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Etapa": "Transcrição",
            "O que o projeto diz": "whisper.cpp local (núcleo para CPU incluído, modelos baixados por você) ou Whisper na nuvem da OpenAI"
          },
          {
            "Etapa": "Glossário e falantes",
            "O que o projeto diz": "Extraídos e inferidos por um LLM que a documentação associa ao Gemini"
          },
          {
            "Etapa": "Tradução",
            "O que o projeto diz": "Gemini 2.5 ou 3 Flash, ou 3 Pro, com uma chave sua; endpoint próprio permitido"
          },
          {
            "Etapa": "Alinhamento",
            "O que o projeto diz": "Modelo local de alinhamento CTC, baixado no primeiro uso"
          },
          {
            "Etapa": "Separação de voz",
            "O que o projeto diz": "Modelo local .gguf opcional para áudio com ruído"
          },
          {
            "Etapa": "Gravação no vídeo",
            "O que o projeto diz": "FFmpeg, legendas fixas ou separadas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Não foi encontrada política de privacidade, e o código-fonte inclui análise de produto e relatórios de erros.** O PromptQuorum não executou o app nem inspecionou seu tráfego."
        ],
        "items": [
          "O package.json lista Sentry, Amplitude e Mixpanel. O arquivo electron/services/analyticsService.ts inicia Amplitude e Mixpanel quando há chaves no build e anexa um ID de usuário gerado mais o sistema operacional, o modelo do dispositivo, o idioma e o fuso horário. No código pesquisado não apareceu nenhuma opção para desativar.",
          "A documentação não diz o que é enviado ao Gemini. O código conta tokens de entrada de áudio nas etapas de glossário, falantes, refinamento e tradução, então o áudio pode ser enviado ao Google.",
          "A qualidade e o custo da tradução dependem do seu plano do Gemini; o FAQ cita erros de cota e de limite de requisições e a opção de um proxy de API de terceiros.",
          "Sem atualização desde 18 de julho de 2026. Os commits seguintes só mudaram o README, então o projeto pode estar abandonado.",
          "Nem o site nem o repositório citam empresa, endereço ou país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub e as alternativas",
        "content": [
          "Estas ferramentas de legendas também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "MioSub",
            "Escolha quando": "Você aceita o Gemini para traduzir e quer legendas com glossário",
            "Preço": "Grátis, AGPL-3.0"
          },
          {
            "Ferramenta": "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            "Escolha quando": "Você quer muitos canais de mecanismos, inclusive locais",
            "Preço": "Grátis, GPL-3.0"
          },
          {
            "Ferramenta": "[VideoLingo](/pt/power-local-llm/videolingo-review)",
            "Escolha quando": "Você quer uma interface no navegador e uma API HTTP local",
            "Preço": "Grátis, Apache-2.0"
          },
          {
            "Ferramenta": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha quando": "Você quer um editor de legendas com reconhecimento Whisper local",
            "Preço": "Grátis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O MioSub é gratuito?",
            "a": "O código é AGPL-3.0 e o app não custa nada, mas a tradução exige uma chave de API do Gemini e o Whisper na nuvem uma da OpenAI; ambos são cobrados por esses provedores."
          },
          {
            "q": "Posso traduzir com um modelo local?",
            "a": "A documentação e o README descrevem só o Gemini para traduzir, com uma configuração de endpoint próprio. Nenhum modelo local está documentado e o PromptQuorum não testou nenhum."
          },
          {
            "q": "O MioSub ainda é mantido?",
            "a": "A última versão é a 3.1.9, de 18 de julho de 2026. Os commits seguintes só mudaram o README; confira o repositório antes de depender dele."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O MioSub serve para quem quer legendas com IA e glossário e aceita uma chave de API do Gemini para o trabalho com o idioma, com Whisper opcionalmente local.",
          "As ressalvas: sem atualização desde 18 de julho de 2026, então pode estar abandonado, sem política de privacidade, com análise e relatórios de erros no código e sem modelo de linguagem local. Não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/corvo007/MioSub) — recursos, requisitos e licença.",
          "[Versões](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — versão 3.1.9 e instaladores.",
          "[Site do MioSub](https://miosub.app) — visão geral.",
          "[Documentação](https://miosub.app/en/docs/guide) — guias, FAQ e tecnologia.",
          "[Guia do Whisper local](https://miosub.app/en/docs/guide/whisper) — transcrição offline."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — um fluxo de tradução de vídeo com vários mecanismos.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-ar.webp",
    "title": "مراجعة MioSub: محرر ترجمات نصية بالذكاء الاصطناعي عبر Gemini",
    "seoTitle": "مراجعة MioSub: محرر ترجمات نصية بالذكاء الاصطناعي",
    "intro": "MioSub (سابقًا Gemini-Subtitle-Pro) محرر ترجمات نصية مفتوح المصدر لسطح المكتب ينسخ الصوت ويترجم ويدمج الترجمات. تتناول المراجعة المسار والتنزيلات والاستخدام السحابي والخصوصية وتحذيرًا من توقف التحديثات.",
    "metaDescription": "MioSub محرر ترجمات نصية برخصة AGPL-3.0 يترجم عبر واجهة Gemini، ويمكن تشغيل Whisper محليًا. المسار والتنزيلات والخصوصية وتحذير توقف التحديثات.",
    "twitterDescription": "مراجعة MioSub: محرر ترجمات نصية مفتوح المصدر يحتاج مفتاح Gemini وWhisper المحلي اختياري، ولا تحديث منذ يوليو. راجعنا المصادر دون تجربة.",
    "audience": "من يريدون محرر ترجمات نصية بالذكاء الاصطناعي لترجمة الفيديو ويقبلون أن تتم الترجمة عبر مفتاح API سحابي يوفرونه بأنفسهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "مراجعة miosub",
      "gemini subtitle pro",
      "محرر ترجمات بالذكاء الاصطناعي",
      "ترجمة ترجمات gemini",
      "محرر ترجمات whisper مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub محرر ترجمات نصية مفتوح المصدر لسطح المكتب ينزّل الفيديو أو يستورده وينسخه صوتيًا ويترجمه عبر Google Gemini ويدمج الترجمات.** لم يتلقَّ المشروع أي تحديث منذ 18 يوليو 2026، وقد يكون غير مُصان: تحقق قبل الاعتماد عليه. تحتاج الترجمة إلى مفتاح Gemini API، بينما يمكن تشغيل التعرف على الكلام بـWhisper محليًا. تستند هذه المراجعة إلى المستودع والوثائق، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل MioSub محليًا؟",
        "answer": "جزئيًا فقط. يمكن تشغيل التعرف على الكلام محليًا بـwhisper.cpp، لكن الترجمة والصقل تستخدمان واجهة Gemini بمفتاح توفره بنفسك. لا تذكر الوثائق أي نموذج لغوي محلي.",
        "bullets": [
          "رخصة AGPL-3.0 ومجاني؛ تدفع لـGoogle أو OpenAI مقابل استخدام الواجهة.",
          "مثبّتات لأنظمة Windows وmacOS وLinux.",
          "آخر إصدار 3.1.9 بتاريخ 18 يوليو 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على MioSub",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-miosub"
      },
      {
        "label": "المسار والذكاء الاصطناعي",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub محرر ترجمات نصية يؤتمت النسخ الصوتي والترجمة عبر Gemini والدمج في الفيديو."
          },
          {
            "type": "plain-terms",
            "text": "تلصق رابط فيديو أو تستورد ملفًا فينسخه MioSub ويبني مسردًا للمصطلحات ويترجم عبر Gemini على مقاطع طويلة ويضبط التوقيت، ثم تحرر الترجمات وتصدّرها."
          }
        ],
        "items": [
          "آخر إصدار هو 3.1.9 بتاريخ 18 يوليو 2026، والالتزامات اللاحقة تمس README فقط، لذا ينطبق تحذير توقف التحديثات.",
          "الترجمة والمسرد يحتاجان مفتاح Gemini API، ولا يوثَّق أي نموذج لغوي محلي.",
          "التعرف على الكلام إما whisper.cpp محليًا أو Whisper السحابي من OpenAI.",
          "يهيّئ الشيفرة Sentry وAmplitude وMixpanel، ولم نجد سياسة خصوصية.",
          "كان اسم المشروع Gemini-Subtitle-Pro، وما زالت بعض روابط README تستخدم الاسم القديم."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على MioSub",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من GitHub Releases.** يشير الموقع إلى دليل التثبيت والوثائق."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[miosub.app](https://miosub.app)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات MioSub](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[corvo007/MioSub على GitHub](https://github.com/corvo007/MioSub)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://miosub.app/en/docs/guide)"
          },
          {
            "البند": "إعداد Whisper المحلي",
            "الرابط": "[دليل Whisper المحلي](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "ملفات الإصدار 3.1.9: MioSub-win-x64-setup.exe وMioSub-mac-arm64.dmg وMioSub-mac-x64.dmg وMioSub-linux-x86_64.AppImage وMioSub-linux-arm64.AppImage. يذكر README نظام Windows 10/11 بـ64 بت وmacOS 12 أو أحدث وLinux، مع 4 غيغابايت أو أكثر من الذاكرة الحرة واتصال بالشبكة. لم نجد صفحة سياسة خصوصية في الموقع ولا في المستودع."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "MioSub"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "MioSub": "3.1.9 (صدر في 18 يوليو 2026)"
          },
          {
            "البند": "آخر تحديث",
            "MioSub": "18 يوليو 2026 (الالتزامات اللاحقة تغيّر README فقط)"
          },
          {
            "البند": "الترخيص",
            "MioSub": "AGPL-3.0"
          },
          {
            "البند": "المنصات",
            "MioSub": "Windows 10/11 x64 وmacOS 12+ (Intel وApple Silicon) وLinux x64 وarm64"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "MioSub": "واجهة Gemini للترجمة؛ Whisper محلي أو سحابي من OpenAI"
          },
          {
            "البند": "السعر",
            "MioSub": "مجاني؛ تحاسب Google أو OpenAI على استخدام الواجهة"
          },
          {
            "البند": "المطوّر",
            "MioSub": "حساب فردي على GitHub باسم corvo007؛ لا يذكر الموقع شركة أو دولة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "ما الذي يفعله MioSub",
        "content": [
          "**يسعى MioSub إلى تحويل رابط فيديو إلى ترجمات ثنائية اللغة جاهزة بجهد يدوي قليل.** تصف الوثائق ست خطوات: التنزيل بـyt-dlp واستخراج الصوت والنسخ بـWhisper والترجمة والصقل عبر Gemini وضبط التوقيت والدمج بـFFmpeg.",
          "يوفر المحرر معاينة مباشرة وتسميات للمتحدثين والبحث والاستبدال، ويستورد ويصدّر ملفات SRT وASS. أضاف الإصدار 3.0 محاذيًا مدمجًا من نوع CTC بدقة الميلي ثانية ودعمًا للملفات الصوتية فقط.",
          "بحسب README، يستغرق فيديو مدته 30 دقيقة نحو 8 دقائق. لم تقس PromptQuorum ذلك."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "المسار والذكاء الاصطناعي: ما يعمل وأين",
        "content": [
          "**يعتمد العمل اللغوي على مفتاح API سحابي، ولا يعمل محليًا إلا جزء من معالجة الصوت.** يلخص الجدول README والوثائق."
        ],
        "columns": [
          "الخطوة",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الخطوة": "النسخ الصوتي",
            "ما يقوله المشروع": "whisper.cpp محلي (نواة المعالج مرفقة وتنزّل النماذج بنفسك) أو Whisper السحابي من OpenAI"
          },
          {
            "الخطوة": "المسرد والمتحدثون",
            "ما يقوله المشروع": "يستخلصهما نموذج لغوي ويستنتجهما، وتربطه الوثائق بـGemini"
          },
          {
            "الخطوة": "الترجمة",
            "ما يقوله المشروع": "Gemini 2.5 أو 3 Flash أو 3 Pro بمفتاحك؛ ويُسمح بنقطة وصول مخصصة"
          },
          {
            "الخطوة": "ضبط التوقيت",
            "ما يقوله المشروع": "نموذج محاذاة CTC محلي ينزَّل عند أول استخدام"
          },
          {
            "الخطوة": "فصل الصوت",
            "ما يقوله المشروع": "نموذج محلي اختياري بصيغة .gguf للصوت المشوش"
          },
          {
            "الخطوة": "الدمج في الفيديو",
            "ما يقوله المشروع": "FFmpeg، ترجمات مدمجة أو منفصلة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**لم نجد سياسة خصوصية، ويتضمن الكود المصدري تحليلات للمنتج وتقارير أخطاء.** لم تشغّل PromptQuorum التطبيق ولم تفحص حركة الشبكة."
        ],
        "items": [
          "يسرد package.json كلًّا من Sentry وAmplitude وMixpanel. يشغّل الملف electron/services/analyticsService.ts كلًّا من Amplitude وMixpanel عند ضبط مفاتيح في البناء، ويرفق معرّف مستخدم مولَّدًا مع نظام التشغيل وطراز الجهاز واللغة والمنطقة الزمنية. لم نجد في الكود الذي بحثنا فيه إعدادًا لإيقاف ذلك.",
          "لا تذكر الوثائق ما يُرسَل إلى Gemini. يحسب الكود رموز إدخال الصوت لخطوات المسرد والمتحدثين والصقل والترجمة، لذا قد يُرفع الصوت إلى Google.",
          "تعتمد جودة الترجمة وتكلفتها على خطة Gemini لديك؛ وتذكر الأسئلة الشائعة أخطاء الحصة والحد من الطلبات وإمكانية استخدام وسيط API من جهة ثالثة.",
          "لا تحديث منذ 18 يوليو 2026. غيّرت الالتزامات اللاحقة README فقط، لذا قد يكون المشروع غير مُصان.",
          "لا يذكر الموقع ولا المستودع شركة أو عنوانًا أو دولة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub مقابل البدائل",
        "content": [
          "هذه أدوات الترجمات النصية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "MioSub",
            "اخترها عندما": "تقبل Gemini للترجمة وتريد ترجمات مع مسرد مصطلحات",
            "السعر": "مجاني، AGPL-3.0"
          },
          {
            "الأداة": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "اخترها عندما": "تريد قنوات محركات كثيرة منها المحلي",
            "السعر": "مجاني، GPL-3.0"
          },
          {
            "الأداة": "[VideoLingo](/ar/power-local-llm/videolingo-review)",
            "اخترها عندما": "تريد واجهة في المتصفح وواجهة HTTP محلية",
            "السعر": "مجاني، Apache-2.0"
          },
          {
            "الأداة": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "اخترها عندما": "تريد محرر ترجمات مع تعرف Whisper المحلي",
            "السعر": "مجاني، MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل MioSub مجاني؟",
            "a": "الشيفرة برخصة AGPL-3.0 والتطبيق بلا مقابل، لكن الترجمة تحتاج مفتاح Gemini API وWhisper السحابي يحتاج مفتاح OpenAI، ويحاسب المزودان عليهما."
          },
          {
            "q": "هل أستطيع الترجمة بنموذج محلي؟",
            "a": "تصف الوثائق وREADME Gemini وحده للترجمة، مع إعداد نقطة وصول مخصصة. لا يوثَّق أي نموذج محلي ولم تجرّب PromptQuorum أيًّا منها."
          },
          {
            "q": "هل ما زال MioSub مُصانًا؟",
            "a": "آخر إصدار هو 3.1.9 بتاريخ 18 يوليو 2026. غيّرت الالتزامات اللاحقة README فقط، فتحقق من المستودع قبل الاعتماد عليه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب MioSub من يريد ترجمات بالذكاء الاصطناعي مع مسرد مصطلحات ويقبل مفتاح Gemini API للعمل اللغوي، مع Whisper محلي اختياريًا.",
          "التحفظات: لا تحديث منذ 18 يوليو 2026 وقد يكون غير مُصان، ولا سياسة خصوصية، وتحليلات وتقارير أخطاء في الكود، ولا نموذج لغوي محلي. لم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/corvo007/MioSub) — الميزات والمتطلبات والترخيص.",
          "[الإصدارات](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — الإصدار 3.1.9 والمثبّتات.",
          "[موقع MioSub](https://miosub.app) — نظرة عامة.",
          "[التوثيق](https://miosub.app/en/docs/guide) — الأدلة والأسئلة الشائعة والتقنية.",
          "[دليل Whisper المحلي](https://miosub.app/en/docs/guide/whisper) — إعداد النسخ دون اتصال."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — مسار ترجمة فيديو بمحركات كثيرة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/miosub-review-hero-ko.webp",
    "title": "MioSub 리뷰: Gemini 기반 AI 자막 편집기",
    "seoTitle": "MioSub 리뷰: Gemini 기반 AI 자막 편집기 경고",
    "intro": "MioSub(구 Gemini-Subtitle-Pro)는 음성 인식, 번역, 자막 입히기를 처리하는 오픈소스 데스크톱 자막 편집기입니다. 처리 흐름, 다운로드, 클라우드 사용, 개인정보, 업데이트 중단 경고를 살펴봅니다.",
    "metaDescription": "MioSub는 Gemini API로 번역하는 AGPL-3.0 자막 편집기로 Whisper는 로컬에서 실행할 수 있습니다. 처리 흐름, 개인정보, 7월 이후 업데이트 없음 경고를 다룹니다.",
    "twitterDescription": "MioSub 리뷰: Gemini API 키가 필요한 오픈소스 AI 자막 편집기. Whisper는 로컬 선택 가능, 7월 이후 업데이트 없음. 자료만 확인했으며 테스트하지 않았습니다.",
    "audience": "영상 번역용 AI 자막 편집기를 찾고, 번역이 직접 마련한 클라우드 API 키로 처리된다는 점을 받아들이는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "miosub review",
    "targetKeywords": [
      "miosub 리뷰",
      "gemini subtitle pro",
      "ai 자막 편집기",
      "gemini 자막 번역",
      "whisper 자막 편집기 오픈소스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MioSub는 영상을 내려받거나 불러와 음성 인식을 하고, Google Gemini로 번역한 뒤 자막을 입히는 오픈소스 데스크톱 자막 편집기입니다.** 프로젝트는 2026년 7월 18일 이후 업데이트가 없어 유지보수가 중단되었을 수 있으니 사용 전에 확인하십시오. 번역에는 Gemini API 키가 필요하며 Whisper 음성 인식은 로컬에서 실행할 수 있습니다. 이 리뷰는 저장소와 문서를 근거로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "MioSub는 로컬로 실행되나요?",
        "answer": "일부만 그렇습니다. 음성 인식은 whisper.cpp로 로컬 실행할 수 있지만 번역과 다듬기는 직접 마련한 키로 Gemini API를 사용합니다. 문서에는 로컬 언어 모델이 나와 있지 않습니다.",
        "bullets": [
          "AGPL-3.0, 무료이며 API 사용료는 Google 또는 OpenAI에 냅니다.",
          "Windows, macOS, Linux용 설치 파일이 있습니다.",
          "최신 릴리스는 2026년 7월 18일의 3.1.9입니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "MioSub 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-miosub"
      },
      {
        "label": "처리 흐름과 AI",
        "anchor": "pipeline-and-ai"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MioSub는 음성 인식, Gemini 번역, 자막 입히기를 자동화하는 자막 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상 링크를 붙이거나 파일을 불러오면 MioSub가 음성 인식, 용어집 작성, Gemini의 긴 구간 번역, 타이밍 정렬을 처리하고 자막을 편집해 내보낼 수 있습니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 7월 18일의 3.1.9이며 이후 커밋은 README만 바꿔 업데이트 중단 경고가 적용됩니다.",
          "번역과 용어집에는 Gemini API 키가 필요하며 로컬 언어 모델은 문서화되어 있지 않습니다.",
          "음성 인식은 로컬 whisper.cpp 또는 OpenAI 클라우드 Whisper입니다.",
          "코드는 Sentry, Amplitude, Mixpanel을 초기화하며 개인정보 처리방침은 찾지 못했습니다.",
          "프로젝트의 이전 이름은 Gemini-Subtitle-Pro이며 README 일부 링크는 아직 옛 이름을 씁니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "MioSub 받기",
        "content": [
          "**GitHub Releases에서 내 운영체제용 설치 파일을 내려받습니다.** 사이트에 설치 가이드와 문서 링크가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[miosub.app](https://miosub.app)"
          },
          {
            "항목": "릴리스",
            "링크": "[MioSub 릴리스](https://github.com/corvo007/MioSub/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 corvo007/MioSub](https://github.com/corvo007/MioSub)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://miosub.app/en/docs/guide)"
          },
          {
            "항목": "로컬 Whisper 설정",
            "링크": "[로컬 Whisper 가이드](https://miosub.app/en/docs/guide/whisper)"
          }
        ],
        "note": "3.1.9 릴리스 파일: MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg 및 MioSub-mac-x64.dmg, MioSub-linux-x86_64.AppImage 및 MioSub-linux-arm64.AppImage. README는 Windows 10/11 64비트, macOS 12 이상, Linux와 함께 4GB 이상의 여유 메모리와 네트워크 연결을 요구한다고 안내합니다. 사이트와 저장소 어디에서도 개인정보 처리방침 페이지를 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "MioSub"
        ],
        "rows": [
          {
            "항목": "버전",
            "MioSub": "3.1.9(2026년 7월 18일 릴리스)"
          },
          {
            "항목": "마지막 업데이트",
            "MioSub": "2026년 7월 18일(이후 커밋은 README만 변경)"
          },
          {
            "항목": "라이선스",
            "MioSub": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "MioSub": "Windows 10/11 x64, macOS 12+(Intel 및 Apple Silicon), Linux x64 및 arm64"
          },
          {
            "항목": "AI",
            "MioSub": "번역은 Gemini API, Whisper는 로컬 또는 OpenAI 클라우드"
          },
          {
            "항목": "가격",
            "MioSub": "무료. API 사용료는 Google 또는 OpenAI가 청구"
          },
          {
            "항목": "개발자",
            "MioSub": "개인 GitHub 계정 corvo007. 사이트에 회사와 국가는 언급되지 않음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-miosub",
        "title": "MioSub가 하는 일",
        "content": [
          "**MioSub는 영상 링크 하나를 적은 수작업으로 완성된 이중 언어 자막으로 바꾸는 것을 목표로 합니다.** 문서는 여섯 단계를 설명합니다: yt-dlp로 다운로드, 오디오 추출, Whisper 음성 인식, Gemini 번역과 다듬기, 정렬, FFmpeg로 자막 입히기.",
          "편집기는 실시간 미리보기, 화자 라벨, 찾기와 바꾸기를 제공하고 SRT와 ASS를 가져오고 내보냅니다. 3.0 버전에서는 밀리초 단위의 내장 CTC 정렬기와 오디오 전용 파일 지원이 추가되었습니다.",
          "README에 따르면 30분 영상 처리에 약 8분이 걸립니다. PromptQuorum은 이를 측정하지 않았습니다."
        ]
      },
      "details": {
        "id": "pipeline-and-ai",
        "title": "처리 흐름과 AI: 무엇이 어디서 실행되는가",
        "content": [
          "**언어 처리는 클라우드 API 키에 의존하고 오디오 처리의 일부만 로컬입니다.** 표는 README와 문서의 설명을 정리한 것입니다."
        ],
        "columns": [
          "단계",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "단계": "음성 인식",
            "프로젝트의 설명": "로컬 whisper.cpp(CPU 코어 포함, 모델은 직접 내려받음) 또는 OpenAI 클라우드 Whisper"
          },
          {
            "단계": "용어집과 화자",
            "프로젝트의 설명": "LLM이 추출하고 추정하며 문서는 이를 Gemini와 연결"
          },
          {
            "단계": "번역",
            "프로젝트의 설명": "Gemini 2.5 또는 3 Flash, 3 Pro. 직접 마련한 키 사용, 사용자 지정 엔드포인트 허용"
          },
          {
            "단계": "정렬",
            "프로젝트의 설명": "로컬 CTC 정렬 모델, 처음 사용할 때 다운로드"
          },
          {
            "단계": "보컬 분리",
            "프로젝트의 설명": "잡음이 많은 오디오용 선택적 로컬 .gguf 모델"
          },
          {
            "단계": "자막 입히기",
            "프로젝트의 설명": "FFmpeg, 하드 자막과 소프트 자막"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침을 찾지 못했고 소스 코드에는 제품 분석과 오류 보고가 들어 있습니다.** PromptQuorum은 앱을 실행하거나 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "package.json에는 Sentry, Amplitude, Mixpanel이 나열되어 있습니다. electron/services/analyticsService.ts는 빌드에 키가 설정된 경우 Amplitude와 Mixpanel을 시작하며 생성된 사용자 ID와 운영체제, 기기 모델, 언어, 시간대를 함께 보냅니다. 검색한 코드에서는 끄는 설정을 찾지 못했습니다.",
          "문서에는 Gemini로 무엇이 전송되는지 나와 있지 않습니다. 소스 코드는 용어집, 화자, 다듬기, 번역 단계마다 오디오 입력 토큰을 집계하므로 오디오가 Google에 업로드될 수 있습니다.",
          "번역 품질과 비용은 사용하는 Gemini 요금제에 달려 있으며 FAQ에는 할당량 및 요청 제한 오류와 서드파티 API 프록시 사용 옵션이 나옵니다.",
          "2026년 7월 18일 이후 업데이트가 없습니다. 이후 커밋은 README만 바꿨으므로 유지보수가 중단되었을 수 있습니다.",
          "사이트와 저장소 어디에도 회사, 주소, 국가가 나와 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "MioSub와 대안 비교",
        "content": [
          "다음 자막 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "MioSub",
            "이럴 때 선택": "번역에 Gemini를 쓰는 것을 받아들이고 용어집이 있는 자막을 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "이럴 때 선택": "로컬을 포함한 다양한 엔진 채널이 필요할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[VideoLingo](/ko/power-local-llm/videolingo-review)",
            "이럴 때 선택": "브라우저 인터페이스와 로컬 HTTP API가 필요할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "이럴 때 선택": "로컬 Whisper 인식을 갖춘 자막 편집기가 필요할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "MioSub는 무료인가요?",
            "a": "코드는 AGPL-3.0이고 앱 자체는 무료지만, 번역에는 Gemini API 키, 클라우드 Whisper에는 OpenAI 키가 필요하며 두 곳 모두 해당 제공업체가 청구합니다."
          },
          {
            "q": "로컬 모델로 번역할 수 있나요?",
            "a": "문서와 README는 번역용으로 Gemini만 설명하며 사용자 지정 엔드포인트 설정이 있습니다. 로컬 모델은 문서화되어 있지 않고 PromptQuorum도 시험하지 않았습니다."
          },
          {
            "q": "MioSub는 아직 유지보수되고 있나요?",
            "a": "최신 릴리스는 2026년 7월 18일의 3.1.9입니다. 이후 커밋은 README만 바꿨으므로 사용하기 전에 저장소를 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "MioSub는 용어집이 있는 AI 자막을 원하고 언어 처리에 Gemini API 키를 쓰는 것을 받아들이며 Whisper는 필요하면 로컬로 돌리려는 분에게 맞습니다.",
          "유의할 점: 2026년 7월 18일 이후 업데이트가 없어 유지보수가 중단되었을 수 있고, 개인정보 처리방침이 없으며, 코드에 분석과 오류 보고가 있고, 로컬 언어 모델이 없습니다. 직접 테스트하지는 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/corvo007/MioSub) — 기능, 요구 사항, 라이선스.",
          "[릴리스](https://github.com/corvo007/MioSub/releases/tag/v3.1.9) — 3.1.9 버전과 설치 파일.",
          "[MioSub 웹사이트](https://miosub.app) — 개요.",
          "[문서](https://miosub.app/en/docs/guide) — 가이드, FAQ, 기술 설명.",
          "[로컬 Whisper 가이드](https://miosub.app/en/docs/guide/whisper) — 오프라인 음성 인식 설정."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[pyVideoTrans 리뷰](/ko/power-local-llm/pyvideotrans-review) — 여러 엔진을 쓰는 영상 번역 파이프라인.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
