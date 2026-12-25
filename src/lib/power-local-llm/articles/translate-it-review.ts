// Translate It Review: Apache-2.0 translation browser extension; default provider online, Ollama via custom endpoint
// Slug: translate-it-review
// Sources (all read 2026-12-25, no hands-on testing): translate-it.app/en (home, downloads, quick start, privacy 2026-09-30),
// github.com/Translate-It-App/Translate-It (LICENSE Apache-2.0, README, API_GUIDE, config.js, Privacy.md; v1.33.0 2026-12-20; last commit 2026-12-23).
// HQ: no country on any primary page -> no flag. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It Review: Its Default Translator Is a Cloud One",
    "seoTitle": "Translate It Review: Its Default Translator Is a Cloud One",
    "intro": "Translate It is a free, Apache-2.0 browser extension that translates selected text, whole pages, PDFs, subtitles and text inside images, with its own [official website](https://translate-it.app/en/). It can be pointed at a self-hosted model such as Ollama. This review is based on the website, the privacy policy and the source repository, read on 25 December 2026; PromptQuorum has not installed or tested Translate It.",
    "metaDescription": "Translate It review: free browser translation extension. The default provider is online; local use needs Ollama or Chrome’s built-in translator.",
    "twitterDescription": "Translate It review: free translation extension. The default provider is online; local options need setup.",
    "audience": "Browser users who want one translation extension and need to know whether their text goes to a cloud service.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://translate-it.app",
    "nugget": {
      "angle": "Default provider",
      "fact": "The source configuration sets Microsoft Edge Translator, an online service, as the default translation provider, while the website quick start names Google Translate.",
      "sourceUrl": "https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "Translate It review",
    "targetKeywords": [
      "Translate It review",
      "translate it extension",
      "translate it ollama",
      "translate it chrome extension",
      "translate it firefox",
      "translate it privacy",
      "local translation browser extension"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It is a free translation extension that can use a self-hosted model such as Ollama.** **Out of the box, its source code selects an online translator, so local use has to be chosen in the settings.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Translate It a local translator?",
        "answer": "Only if you set it up that way. The default provider in the source code is Microsoft Edge Translator; local routes are a custom Ollama endpoint or the translator built into Chrome.",
        "bullets": [
          "Desktop Chromium browsers and Firefox, including Firefox for Android.",
          "Free, Apache-2.0; online providers may need their own API key.",
          "Version 1.33.0; latest repository change 23 December 2026."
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
        "label": "Before You Install Translate It",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Translate It?",
        "anchor": "what-is"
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
        "label": "What We Could Not Verify",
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
            "text": "Translate It is an open-source browser extension that translates text, pages, PDFs, subtitles and images through a provider you choose."
          },
          {
            "type": "plain-terms",
            "text": "You select text and see the translation. Unless you change the provider, the text is sent to an online service."
          }
        ],
        "items": [
          "Maintenance: version 1.33.0 was released on 20 December 2026 and the repository changed again on 23 December 2026.",
          "Default provider in the source code: Microsoft Edge Translator, see the [configuration file](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "Local routes: an OpenAI-compatible server such as Ollama, or Chrome’s built-in Translator API (Chrome 138 or later).",
          "Live Dubbing of tab audio uses Gemini or OpenAI and works in Chrome only."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, privacy policy and source repository, read on 25 December 2026. Translation quality and network traffic were not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Translate It",
        "content": "**Open the settings and pick your provider before you translate anything private.**",
        "items": [
          "Not said up front: the [source configuration](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) sets Microsoft Edge Translator as the default, while the [quick start guide](https://translate-it.app/en/docs/quick-start/) (dated 5 November 2025) says Google Translate is used by default. Both are online services.",
          "Local is not the same as \"WebAI-to-API\": that listed option is a local program that forwards to the Gemini web service, so text still leaves your computer.",
          "Permissions: the extension asks for access to all websites and to local files, which a page translator and PDF viewer use.",
          "Screen capture OCR runs with Tesseract in the browser; language files are downloaded from tessdata.projectnaptha.com.",
          "Alternatives: [LibreTranslate](/power-local-llm/libretranslate-review) if you want your own translation server, or [Argos Translate](/power-local-llm/argos-translate-review) for an offline library."
        ],
        "note": "Points come from the project’s pages and code; none was tested by PromptQuorum. Open reports include mixed-language detection problems, see the [issue list](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Translate It?",
        "content": [
          "**Translate It is a browser extension that keeps translation inside the page.** It offers selection, element, whole-page and hover translation, a popup and side panel, a dictionary and history.",
          "It also includes a PDF viewer, a subtitle file translator, in-field translation with Ctrl+/ and capture of text from images."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The extension is free from the browser stores or the project releases.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Chrome and Chromium browsers",
            "Details": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "Item": "Firefox",
            "Details": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "Item": "Manual install",
            "Details": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "Item": "Website",
            "Details": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "Item": "Source code",
            "Details": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "Version reviewed: 1.33.0. The website lists popular desktop browsers and Firefox for Android."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Each feature below is described by the project; none was tested.**"
        ],
        "items": [
          "**Selection and page translation.** Selected text, page elements or the whole page.",
          "**Custom endpoint.** The [API guide](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) names Ollama as an example of a self-hosted model; you enter the address and model name.",
          "**Ten or more providers.** Traditional, AI and local or offline options.",
          "**PDF and SRT.** A PDF viewer with bilingual views and a subtitle translator that keeps timing.",
          "**Screen capture OCR.** Text from images and videos is recognized and translated."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**There is no Translate It translation server.** According to the privacy policy, content goes directly to the provider or endpoint you select, and API keys are kept in the browser’s extension storage.",
          "The [privacy policy](https://translate-it.app/en/privacy/), last updated 30 September 2026, says the project does not collect translation history. A provider you use applies its own terms, and Live Dubbing sends captured tab audio to the chosen provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Translation quality.** No provider was tested.",
          "**Offline use.** No fully offline run was verified.",
          "**Local model speed.** Depends on your hardware and model; nothing was measured.",
          "**Store versions.** The browser store listings were not compared with the GitHub release."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Runs on": "Browsers, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Bilingual page, PDF and subtitle translation"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Runs on": "Self-hosted server",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Your own server with web page and API"
          },
          {
            "App": "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline translation library"
          }
        ],
        "note": "Check current platforms and prices on each page; none was tested against Translate It."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Translate It free?",
            "a": "Yes. The extension is open source and free; paid providers bill their own API use."
          },
          {
            "q": "Does it work with Ollama?",
            "a": "The API guide names Ollama for the custom OpenAI-compatible option. You run Ollama and pull a model yourself."
          },
          {
            "q": "Which browsers are supported?",
            "a": "Chromium browsers and Firefox, including Firefox for Android per the website. Live Dubbing is Chrome only."
          },
          {
            "q": "Are my API keys sent to the developer?",
            "a": "The privacy policy says keys stay in the browser’s storage and there is no central database."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Translate It suits people who want one extension for pages, PDFs, subtitles and images and are willing to choose a provider. For text that must stay on your computer, set up Ollama or the Chrome built-in translator first; the default is online."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Translate It website](https://translate-it.app/en/) and [downloads](https://translate-it.app/en/downloads/) — checked 25 December 2026.",
          "[Privacy policy](https://translate-it.app/en/privacy/) — last updated 30 September 2026, checked 25 December 2026.",
          "[Quick start guide](https://translate-it.app/en/docs/quick-start/) — dated 5 November 2025, checked 25 December 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — license, README and configuration, checked 25 December 2026.",
          "[API guide](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — custom and local providers, checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual translation in the browser.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a translation server you host.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — an offline translation library.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It Test: Voreingestellt ist ein Cloud-Dienst",
    "seoTitle": "Translate It Test: Voreingestellt ist ein Cloud-Dienst",
    "intro": "Translate It ist eine kostenlose Browser-Erweiterung unter Apache-2.0-Lizenz, die markierten Text, ganze Seiten, PDFs, Untertitel und Text in Bildern übersetzt, mit eigener [offizieller Website](https://translate-it.app/en/). Sie lässt sich auf ein selbst betriebenes Modell wie Ollama richten. Grundlage sind Website, Datenschutzerklärung und Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat Translate It nicht installiert oder getestet.",
    "metaDescription": "Translate It im Check: kostenlose Übersetzungs-Erweiterung. Voreingestellt ist ein Online-Dienst; lokal geht es mit Ollama oder Chromes Übersetzer.",
    "twitterDescription": "Translate It: kostenlose Übersetzungs-Erweiterung. Voreingestellt ist ein Online-Dienst; lokal braucht Einrichtung.",
    "audience": "Browser-Nutzer, die eine Übersetzungs-Erweiterung suchen und wissen wollen, ob ihr Text an einen Cloud-Dienst geht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Translate It Test",
    "targetKeywords": [
      "Translate It Test",
      "translate it erweiterung",
      "translate it ollama",
      "translate it chrome erweiterung",
      "translate it firefox",
      "translate it datenschutz",
      "lokale übersetzung browser erweiterung"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It ist eine kostenlose Übersetzungs-Erweiterung, die ein selbst betriebenes Modell wie Ollama nutzen kann.** **Ab Werk wählt der Quellcode jedoch einen Online-Übersetzer; lokale Nutzung muss man in den Einstellungen wählen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist Translate It ein lokaler Übersetzer?",
        "answer": "Nur, wenn Sie es so einrichten. Voreingestellt ist laut Quellcode der Microsoft Edge Translator; lokal gehen ein eigener Ollama-Endpunkt oder der in Chrome eingebaute Übersetzer.",
        "bullets": [
          "Chromium-Browser und Firefox, auch Firefox für Android.",
          "Kostenlos, Apache-2.0; Online-Anbieter verlangen teils eigene API-Schlüssel.",
          "Version 1.33.0; letzte Änderung im Repository am 23. Dezember 2026."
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
        "label": "Bevor Sie Translate It installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Translate It?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht prüfen konnten",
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
            "text": "Translate It ist eine quelloffene Browser-Erweiterung, die Text, Seiten, PDFs, Untertitel und Bilder über einen gewählten Anbieter übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie markieren Text und sehen die Übersetzung. Ohne Wechsel des Anbieters geht der Text an einen Online-Dienst."
          }
        ],
        "items": [
          "Pflege: Version 1.33.0 erschien am 20. Dezember 2026, das Repository wurde am 23. Dezember 2026 erneut geändert.",
          "Voreingestellter Anbieter im Quellcode: Microsoft Edge Translator, siehe [Konfigurationsdatei](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "Lokale Wege: ein OpenAI-kompatibler Server wie Ollama oder Chromes eingebaute Translator-API (ab Chrome 138).",
          "Die Live-Synchronisation von Tab-Ton nutzt Gemini oder OpenAI und läuft nur in Chrome."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzerklärung und Quellcode, gelesen am 25. Dezember 2026. Übersetzungsqualität und Netzwerkverkehr wurden nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Translate It installieren",
        "content": "**Öffnen Sie die Einstellungen und wählen Sie den Anbieter, bevor Sie Privates übersetzen.**",
        "items": [
          "Nicht gleich sichtbar: Die [Quellkonfiguration](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) setzt den Microsoft Edge Translator als Standard, der [Schnellstart](https://translate-it.app/en/docs/quick-start/) (vom 5. November 2025) nennt Google Translate. Beides sind Online-Dienste.",
          "„WebAI-to-API“ ist nicht lokal: Diese Option ist ein lokales Programm, das an den Gemini-Webdienst weiterleitet; der Text verlässt also den Rechner.",
          "Berechtigungen: Die Erweiterung verlangt Zugriff auf alle Websites und lokale Dateien, was Seitenübersetzung und PDF-Ansicht nutzen.",
          "Die OCR für Bildschirmausschnitte läuft mit Tesseract im Browser; Sprachdateien werden von tessdata.projectnaptha.com geladen.",
          "Alternativen: [LibreTranslate](/de/power-local-llm/libretranslate-review) für einen eigenen Übersetzungsserver oder [Argos Translate](/de/power-local-llm/argos-translate-review) als Offline-Bibliothek."
        ],
        "note": "Alle Punkte stammen aus Seiten und Code des Projekts; PromptQuorum hat keinen getestet. Offene Meldungen betreffen u. a. die Erkennung gemischter Sprachen, siehe [Issue-Liste](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Translate It?",
        "content": [
          "**Translate It ist eine Browser-Erweiterung, die das Übersetzen in der Seite hält.** Sie bietet Markierungs-, Element-, Ganzseiten- und Hover-Übersetzung, Popup und Seitenleiste, Wörterbuch und Verlauf.",
          "Dazu kommen eine PDF-Ansicht, ein Untertitel-Übersetzer, Übersetzen im Eingabefeld mit Strg+/ und das Erfassen von Text aus Bildern."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Erweiterung ist in den Browser-Stores oder in den Projekt-Releases kostenlos.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Chrome und Chromium-Browser",
            "Angaben": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "Punkt": "Firefox",
            "Angaben": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "Punkt": "Manuelle Installation",
            "Angaben": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "Geprüfte Version: 1.33.0. Die Website nennt gängige Desktop-Browser und Firefox für Android."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Jede Funktion unten beschreibt das Projekt; keine wurde getestet.**"
        ],
        "items": [
          "**Markierungs- und Seitenübersetzung.** Markierter Text, Seitenelemente oder die ganze Seite.",
          "**Eigener Endpunkt.** Die [API-Anleitung](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) nennt Ollama als Beispiel für ein selbst betriebenes Modell; Sie geben Adresse und Modellnamen ein.",
          "**Über zehn Anbieter.** Klassische, KI- und lokale bzw. Offline-Optionen.",
          "**PDF und SRT.** PDF-Ansicht mit zweisprachiger Darstellung und Untertitel-Übersetzer mit erhaltenem Timing.",
          "**Bildschirm-OCR.** Text aus Bildern und Videos wird erkannt und übersetzt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Es gibt keinen Übersetzungsserver von Translate It.** Laut Datenschutzerklärung gehen Inhalte direkt an den gewählten Anbieter oder Endpunkt, API-Schlüssel liegen im Erweiterungsspeicher des Browsers.",
          "Die [Datenschutzerklärung](https://translate-it.app/en/privacy/) (Stand 30. September 2026) gibt an, keinen Übersetzungsverlauf zu erheben. Für genutzte Anbieter gelten deren Bedingungen; die Live-Synchronisation sendet erfassten Tab-Ton an den gewählten Anbieter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Übersetzungsqualität.** Kein Anbieter wurde getestet.",
          "**Offline-Nutzung.** Ein vollständiger Offline-Betrieb wurde nicht geprüft.",
          "**Tempo lokaler Modelle.** Hängt von Hardware und Modell ab; nichts wurde gemessen.",
          "**Store-Versionen.** Die Store-Einträge wurden nicht mit dem GitHub-Release verglichen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Läuft auf": "Browser, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wesentlicher Unterschied": "Zweisprachige Seiten, PDFs, Untertitel"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Läuft auf": "Selbst gehosteter Server",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wesentlicher Unterschied": "Eigener Server mit Webseite und API"
          },
          {
            "App": "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Offline-Übersetzungsbibliothek"
          }
        ],
        "note": "Prüfen Sie Plattformen und Preise auf der jeweiligen Seite; keine wurde gegen Translate It getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Translate It kostenlos?",
            "a": "Ja. Die Erweiterung ist quelloffen und kostenlos; kostenpflichtige Anbieter rechnen ihre API selbst ab."
          },
          {
            "q": "Funktioniert es mit Ollama?",
            "a": "Die API-Anleitung nennt Ollama für die eigene OpenAI-kompatible Option. Ollama betreiben und Modell laden müssen Sie selbst."
          },
          {
            "q": "Welche Browser werden unterstützt?",
            "a": "Chromium-Browser und Firefox, laut Website auch Firefox für Android. Die Live-Synchronisation gibt es nur in Chrome."
          },
          {
            "q": "Gehen meine API-Schlüssel an den Entwickler?",
            "a": "Laut Datenschutzerklärung bleiben Schlüssel im Browserspeicher, eine zentrale Datenbank gibt es nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Translate It passt zu allen, die eine Erweiterung für Seiten, PDFs, Untertitel und Bilder wollen und den Anbieter selbst wählen. Soll Text auf dem Rechner bleiben, richten Sie zuerst Ollama oder den Chrome-Übersetzer ein; voreingestellt ist online."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Translate-It-Website](https://translate-it.app/en/) und [Downloads](https://translate-it.app/en/downloads/) — geprüft am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://translate-it.app/en/privacy/) — Stand 30. September 2026, geprüft am 25. Dezember 2026.",
          "[Schnellstart](https://translate-it.app/en/docs/quick-start/) — vom 5. November 2025, geprüft am 25. Dezember 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — Lizenz, README und Konfiguration, geprüft am 25. Dezember 2026.",
          "[API-Anleitung](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — eigene und lokale Anbieter, geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Übersetzungs-Apps im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Übersetzungswerkzeuge nebeneinander.",
          "[Immersive Translate im Check](/de/power-local-llm/immersive-translate-review) — zweisprachig übersetzen im Browser.",
          "[LibreTranslate im Check](/de/power-local-llm/libretranslate-review) — eigener Übersetzungsserver.",
          "[Argos Translate im Check](/de/power-local-llm/argos-translate-review) — Offline-Übersetzungsbibliothek.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Avis Translate It : le service par défaut est en ligne",
    "seoTitle": "Avis Translate It : le service par défaut est en ligne",
    "intro": "Translate It est une extension de navigateur gratuite sous licence Apache-2.0 qui traduit texte sélectionné, pages entières, PDF, sous-titres et texte dans les images, avec son propre [site officiel](https://translate-it.app/en/). Elle peut pointer vers un modèle auto-hébergé comme Ollama. Cet avis repose sur le site, la politique de confidentialité et le code source, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Translate It.",
    "metaDescription": "Avis Translate It : extension de traduction gratuite. Le service par défaut est en ligne ; en local, il faut Ollama ou le traducteur de Chrome.",
    "twitterDescription": "Translate It : extension de traduction gratuite. Le service par défaut est en ligne ; le local demande une configuration.",
    "audience": "Utilisateurs d'un navigateur qui veulent savoir si leur texte part vers un service cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Translate It",
    "targetKeywords": [
      "avis Translate It",
      "extension translate it",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "translate it confidentialité",
      "extension de traduction locale"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It est une extension de traduction gratuite qui peut utiliser un modèle auto-hébergé comme Ollama.** **Par défaut, son code source choisit un traducteur en ligne : l'usage local se sélectionne dans les réglages.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Translate It est-il un traducteur local ?",
        "answer": "Seulement si vous le configurez ainsi. Le fournisseur par défaut dans le code est Microsoft Edge Translator ; en local, un point d'accès Ollama ou le traducteur intégré à Chrome.",
        "bullets": [
          "Navigateurs Chromium et Firefox, dont Firefox pour Android.",
          "Gratuit, Apache-2.0 ; certains fournisseurs en ligne exigent leur clé API.",
          "Version 1.33.0 ; dernière modification du dépôt le 23 décembre 2026."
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
        "label": "Avant d'installer Translate It",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Translate It ?",
        "anchor": "what-is"
      },
      {
        "label": "Téléchargement",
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
        "label": "Ce que nous n'avons pas pu vérifier",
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
            "text": "Translate It est une extension open source qui traduit texte, pages, PDF, sous-titres et images via le fournisseur de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous sélectionnez du texte et voyez la traduction. Sans changer de fournisseur, le texte part vers un service en ligne."
          }
        ],
        "items": [
          "Maintenance : la version 1.33.0 date du 20 décembre 2026 et le dépôt a encore changé le 23 décembre 2026.",
          "Fournisseur par défaut dans le code : Microsoft Edge Translator, voir le [fichier de configuration](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "Voies locales : un serveur compatible OpenAI comme Ollama ou l’API Translator intégrée à Chrome (138 ou plus).",
          "Le doublage en direct du son d’un onglet passe par Gemini ou OpenAI et ne fonctionne que dans Chrome."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la politique de confidentialité et le code source, lus le 25 décembre 2026. La qualité de traduction et le trafic réseau n’ont pas été testés."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Translate It",
        "content": "**Ouvrez les réglages et choisissez le fournisseur avant de traduire un contenu privé.**",
        "items": [
          "Non annoncé d'emblée : la [configuration du code](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) fixe Microsoft Edge Translator par défaut, tandis que le [guide de démarrage](https://translate-it.app/en/docs/quick-start/) (du 5 novembre 2025) cite Google Traduction. Les deux sont des services en ligne.",
          "« WebAI-to-API » n'est pas local : cette option est un programme local qui relaie vers le service web Gemini, le texte quitte donc l'ordinateur.",
          "Autorisations : l'extension demande l'accès à tous les sites et aux fichiers locaux, utilisé par la traduction de pages et la visionneuse PDF.",
          "L'OCR de capture fonctionne avec Tesseract dans le navigateur ; les fichiers de langue sont téléchargés depuis tessdata.projectnaptha.com.",
          "Alternatives : [LibreTranslate](/fr/power-local-llm/libretranslate-review) pour votre propre serveur, ou [Argos Translate](/fr/power-local-llm/argos-translate-review) comme bibliothèque hors ligne."
        ],
        "note": "Ces points viennent des pages et du code du projet ; PromptQuorum n'en a testé aucun. Des signalements ouverts concernent la détection de textes multilingues, voir la [liste des issues](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que Translate It ?",
        "content": [
          "**Translate It est une extension qui garde la traduction dans la page.** Sélection, élément, page entière et survol, fenêtre et panneau latéral, dictionnaire et historique.",
          "Elle inclut une visionneuse PDF, un traducteur de sous-titres, la traduction dans les champs avec Ctrl+/ et la capture de texte d'images."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**L’extension est gratuite dans les boutiques de navigateurs ou les versions du projet.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Chrome et navigateurs Chromium",
            "Détails": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "Élément": "Firefox",
            "Détails": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "Élément": "Installation manuelle",
            "Détails": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "Élément": "Site web",
            "Détails": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "Version examinée : 1.33.0. Le site cite les navigateurs de bureau courants et Firefox pour Android."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque fonction est décrite par le projet ; aucune n’a été testée.**"
        ],
        "items": [
          "**Traduction de sélection et de page.** Texte, éléments ou page entière.",
          "**Point d'accès personnalisé.** Le [guide API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) cite Ollama comme exemple de modèle auto-hébergé ; vous saisissez l'adresse et le modèle.",
          "**Plus de dix fournisseurs.** Traditionnels, IA et options locales ou hors ligne.",
          "**PDF et SRT.** Visionneuse PDF bilingue et traducteur de sous-titres qui conserve le minutage.",
          "**OCR de capture.** Le texte d’images et de vidéos est reconnu puis traduit."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Il n'existe pas de serveur de traduction Translate It.** Selon la politique de confidentialité, le contenu va directement au fournisseur choisi et les clés API restent dans le stockage de l'extension.",
          "La [politique de confidentialité](https://translate-it.app/en/privacy/), mise à jour le 30 septembre 2026, indique ne pas collecter l'historique de traduction. Chaque fournisseur applique ses conditions, et le doublage en direct envoie le son capté à celui que vous choisissez."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a pas examiné le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n'avons pas pu vérifier",
        "items": [
          "**Qualité de traduction.** Aucun fournisseur n’a été testé.",
          "**Hors ligne.** Aucun fonctionnement entièrement hors ligne n’a été vérifié.",
          "**Vitesse des modèles locaux.** Elle dépend du matériel et du modèle ; rien n’a été mesuré.",
          "**Versions des boutiques.** Elles n’ont pas été comparées à la version GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Fonctionne sur": "Navigateurs, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Pages, PDF et sous-titres bilingues"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Fonctionne sur": "Serveur auto-hébergé",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Votre serveur avec page web et API"
          },
          {
            "Application": "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque de traduction hors ligne"
          }
        ],
        "note": "Vérifiez plateformes et prix sur chaque page ; aucun n’a été comparé par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Translate It est-il gratuit ?",
            "a": "Oui. L'extension est open source et gratuite ; les fournisseurs payants facturent leur API."
          },
          {
            "q": "Fonctionne-t-il avec Ollama ?",
            "a": "Le guide API cite Ollama pour l'option compatible OpenAI. Vous lancez Ollama et téléchargez un modèle vous-même."
          },
          {
            "q": "Quels navigateurs ?",
            "a": "Navigateurs Chromium et Firefox, dont Firefox pour Android selon le site. Le doublage est réservé à Chrome."
          },
          {
            "q": "Mes clés API vont-elles au développeur ?",
            "a": "D'après la politique, les clés restent dans le navigateur et il n'y a pas de base centrale."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Translate It convient à qui veut une seule extension pour pages, PDF, sous-titres et images et accepte de choisir un fournisseur. Si le texte doit rester sur l'ordinateur, configurez d'abord Ollama ou le traducteur de Chrome : le réglage par défaut est en ligne."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site Translate It](https://translate-it.app/en/) et [téléchargements](https://translate-it.app/en/downloads/) — consultés le 25 décembre 2026.",
          "[Politique de confidentialité](https://translate-it.app/en/privacy/) — mise à jour du 30 septembre 2026, consultée le 25 décembre 2026.",
          "[Guide de démarrage](https://translate-it.app/en/docs/quick-start/) — du 5 novembre 2025, consulté le 25 décembre 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — licence, README et configuration, consultés le 25 décembre 2026.",
          "[Guide API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — fournisseurs personnalisés et locaux, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Applications de traduction locale comparées](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
          "[Avis Immersive Translate](/fr/power-local-llm/immersive-translate-review) — traduction bilingue dans le navigateur.",
          "[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — un serveur que vous hébergez.",
          "[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — bibliothèque de traduction hors ligne.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It: el traductor predeterminado está en la nube",
    "seoTitle": "Translate It: el traductor predeterminado está en la nube",
    "intro": "Translate It es una extensión de navegador gratuita con licencia Apache-2.0 que traduce texto seleccionado, páginas enteras, PDF, subtítulos y texto en imágenes, con [sitio web oficial](https://translate-it.app/en/) propio. Se puede apuntar a un modelo autoalojado como Ollama. Este análisis se basa en el sitio, la política de privacidad y el código fuente, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Translate It.",
    "metaDescription": "Análisis de Translate It: extensión de traducción gratis. El proveedor por defecto es en línea; en local hace falta Ollama o el traductor de Chrome.",
    "twitterDescription": "Translate It: extensión de traducción gratuita. Por defecto usa un servicio en línea; lo local requiere configuración.",
    "audience": "Usuarios de navegador que quieren una sola extensión de traducción y saber si su texto va a la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis Translate It",
    "targetKeywords": [
      "análisis Translate It",
      "extensión translate it",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "translate it privacidad",
      "extensión de traducción local"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It es una extensión de traducción gratuita que puede usar un modelo autoalojado como Ollama.** **De fábrica, su código fuente elige un traductor en línea, así que el uso local se activa en los ajustes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Translate It es un traductor local?",
        "answer": "Solo si lo configuras así. El proveedor predeterminado en el código es Microsoft Edge Translator; en local sirven un punto de acceso Ollama o el traductor integrado de Chrome.",
        "bullets": [
          "Navegadores Chromium y Firefox, incluido Firefox para Android.",
          "Gratis, Apache-2.0; algunos proveedores en línea exigen su clave API.",
          "Versión 1.33.0; último cambio en el repositorio el 23 de diciembre de 2026."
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
        "label": "Antes de instalar Translate It",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Translate It?",
        "anchor": "what-is"
      },
      {
        "label": "Descarga",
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
        "label": "Lo que no pudimos verificar",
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
            "text": "Translate It es una extensión de código abierto que traduce texto, páginas, PDF, subtítulos e imágenes con el proveedor que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Seleccionas un texto y ves la traducción. Si no cambias de proveedor, el texto va a un servicio en línea."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.33.0 se publicó el 20 de diciembre de 2026 y el repositorio cambió de nuevo el 23 de diciembre de 2026.",
          "Proveedor por defecto en el código: Microsoft Edge Translator, véase el [archivo de configuración](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "Vías locales: un servidor compatible con OpenAI como Ollama o la API Translator integrada en Chrome (138 o superior).",
          "El doblaje en vivo del audio de una pestaña usa Gemini u OpenAI y solo funciona en Chrome."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la política de privacidad y el código fuente, leídos el 25 de diciembre de 2026. No se probaron la calidad ni el tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Translate It",
        "content": "**Abre los ajustes y elige el proveedor antes de traducir algo privado.**",
        "items": [
          "Lo que no se dice de entrada: la [configuración del código](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) fija Microsoft Edge Translator como predeterminado, mientras la [guía de inicio](https://translate-it.app/en/docs/quick-start/) (del 5 de noviembre de 2025) cita Google Translate. Ambos son servicios en línea.",
          "«WebAI-to-API» no es local: es un programa local que reenvía al servicio web de Gemini, así que el texto sale del equipo.",
          "Permisos: la extensión pide acceso a todos los sitios y a archivos locales, que usan la traducción de páginas y el visor de PDF.",
          "El OCR de capturas usa Tesseract en el navegador; los archivos de idioma se descargan de tessdata.projectnaptha.com.",
          "Alternativas: [LibreTranslate](/es/power-local-llm/libretranslate-review) si quieres tu propio servidor, o [Argos Translate](/es/power-local-llm/argos-translate-review) como biblioteca sin conexión."
        ],
        "note": "Los puntos salen de las páginas y el código del proyecto; PromptQuorum no probó ninguno. Hay incidencias abiertas sobre la detección de textos mixtos, véase la [lista](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Translate It?",
        "content": [
          "**Translate It es una extensión que mantiene la traducción dentro de la página.** Traduce selecciones, elementos, páginas enteras y al pasar el cursor, con ventana, panel lateral, diccionario e historial.",
          "Incluye un visor de PDF, un traductor de subtítulos, traducción en campos con Ctrl+/ y captura de texto de imágenes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**La extensión es gratuita en las tiendas de navegadores o en las versiones del proyecto.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Chrome y navegadores Chromium",
            "Detalles": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "Elemento": "Firefox",
            "Detalles": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "Elemento": "Instalación manual",
            "Detalles": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "Versión analizada: 1.33.0. El sitio cita los navegadores de escritorio habituales y Firefox para Android."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada función la describe el proyecto; ninguna se ha probado.**"
        ],
        "items": [
          "**Traducción de selección y de página.** Texto, elementos o la página completa.",
          "**Punto de acceso propio.** La [guía de API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) nombra Ollama como ejemplo de modelo autoalojado; introduces dirección y modelo.",
          "**Más de diez proveedores.** Tradicionales, de IA y opciones locales o sin conexión.",
          "**PDF y SRT.** Visor de PDF bilingüe y traductor de subtítulos que conserva los tiempos.",
          "**OCR de captura.** Reconoce y traduce texto de imágenes y vídeos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**No existe un servidor de traducción de Translate It.** Según la política de privacidad, el contenido va directo al proveedor elegido y las claves API se guardan en el almacenamiento de la extensión.",
          "La [política de privacidad](https://translate-it.app/en/privacy/), actualizada el 30 de septiembre de 2026, dice no recopilar el historial de traducción. Cada proveedor aplica sus condiciones y el doblaje en vivo envía el audio capturado al que elijas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no inspeccionó el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de traducción.** No se probó ningún proveedor.",
          "**Uso sin conexión.** No se verificó un funcionamiento totalmente sin conexión.",
          "**Velocidad de modelos locales.** Depende del equipo y del modelo; no se midió nada.",
          "**Versiones de las tiendas.** No se compararon con la versión de GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Funciona en": "Navegadores, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Páginas, PDF y subtítulos bilingües"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Funciona en": "Servidor propio",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Tu servidor con web y API"
          },
          {
            "Aplicación": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Biblioteca de traducción sin conexión"
          }
        ],
        "note": "Comprueba plataformas y precios en cada análisis; ninguno se probó frente a Translate It."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Translate It es gratis?",
            "a": "Sí. La extensión es de código abierto y gratuita; los proveedores de pago cobran su API."
          },
          {
            "q": "¿Funciona con Ollama?",
            "a": "La guía de API nombra Ollama para la opción compatible con OpenAI. Tú ejecutas Ollama y descargas un modelo."
          },
          {
            "q": "¿Qué navegadores admite?",
            "a": "Chromium y Firefox, incluido Firefox para Android según el sitio. El doblaje es solo de Chrome."
          },
          {
            "q": "¿Mis claves API llegan al desarrollador?",
            "a": "Según la política, las claves quedan en el navegador y no hay base de datos central."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Translate It encaja con quien quiere una sola extensión para páginas, PDF, subtítulos e imágenes y está dispuesto a elegir proveedor. Si el texto debe quedarse en tu equipo, configura primero Ollama o el traductor de Chrome: por defecto es en línea."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Translate It](https://translate-it.app/en/) y [descargas](https://translate-it.app/en/downloads/) — consultados el 25 de diciembre de 2026.",
          "[Política de privacidad](https://translate-it.app/en/privacy/) — actualizada el 30 de septiembre de 2026, consultada el 25 de diciembre de 2026.",
          "[Guía de inicio](https://translate-it.app/en/docs/quick-start/) — del 5 de noviembre de 2025, consultada el 25 de diciembre de 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — licencia, README y configuración, consultados el 25 de diciembre de 2026.",
          "[Guía de API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — proveedores propios y locales, consultada el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de apps de traducción local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
          "[Análisis de Immersive Translate](/es/power-local-llm/immersive-translate-review) — traducción bilingüe en el navegador.",
          "[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — un servidor que tú alojas.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — biblioteca de traducción sin conexión.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It: o tradutor padrão é um serviço na nuvem",
    "seoTitle": "Translate It: o tradutor padrão é um serviço na nuvem",
    "intro": "O Translate It é uma extensão de navegador gratuita, sob licença Apache-2.0, que traduz texto selecionado, páginas inteiras, PDFs, legendas e texto em imagens, com [site oficial](https://translate-it.app/en/) próprio. Ela pode apontar para um modelo auto-hospedado como o Ollama. Esta análise se baseia no site, na política de privacidade e no código-fonte, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Translate It.",
    "metaDescription": "Análise do Translate It: extensão de tradução grátis. O provedor padrão é on-line; para uso local é preciso o Ollama ou o tradutor do Chrome.",
    "twitterDescription": "Translate It: extensão de tradução gratuita. O padrão é um serviço on-line; o uso local exige configuração.",
    "audience": "Usuários de navegador que querem uma extensão de tradução e saber se o texto vai para a nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Translate It",
    "targetKeywords": [
      "análise Translate It",
      "extensão translate it",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "translate it privacidade",
      "extensão de tradução local"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**O Translate It é uma extensão de tradução gratuita que pode usar um modelo auto-hospedado como o Ollama.** **De fábrica, o código-fonte escolhe um tradutor on-line; o uso local precisa ser selecionado nas configurações.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Translate It é um tradutor local?",
        "answer": "Só se você o configurar assim. O provedor padrão no código é o Microsoft Edge Translator; para uso local há um endpoint Ollama ou o tradutor embutido no Chrome.",
        "bullets": [
          "Navegadores Chromium e Firefox, incluindo Firefox para Android.",
          "Grátis, Apache-2.0; alguns provedores on-line exigem chave de API própria.",
          "Versão 1.33.0; última alteração no repositório em 23 de dezembro de 2026."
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
        "label": "Antes de instalar o Translate It",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Translate It?",
        "anchor": "what-is"
      },
      {
        "label": "Download",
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
        "label": "O que não conseguimos verificar",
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
        "label": "Veredicto",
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
            "text": "O Translate It é uma extensão de código aberto que traduz texto, páginas, PDFs, legendas e imagens pelo provedor que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você seleciona um texto e vê a tradução. Sem trocar de provedor, o texto vai para um serviço on-line."
          }
        ],
        "items": [
          "Manutenção: a versão 1.33.0 saiu em 20 de dezembro de 2026 e o repositório mudou de novo em 23 de dezembro de 2026.",
          "Provedor padrão no código: Microsoft Edge Translator, veja o [arquivo de configuração](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "Caminhos locais: um servidor compatível com OpenAI como o Ollama ou a API Translator embutida no Chrome (138 ou mais).",
          "A dublagem ao vivo do áudio de uma aba usa Gemini ou OpenAI e só funciona no Chrome."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na política de privacidade e no código-fonte, lidos em 25 de dezembro de 2026. Qualidade e tráfego de rede não foram testados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Translate It",
        "content": "**Abra as configurações e escolha o provedor antes de traduzir algo privado.**",
        "items": [
          "O que não aparece de cara: a [configuração do código](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) define o Microsoft Edge Translator como padrão, enquanto o [guia rápido](https://translate-it.app/en/docs/quick-start/) (de 5 de novembro de 2025) cita o Google Tradutor. Os dois são serviços on-line.",
          "O “WebAI-to-API” não é local: é um programa local que repassa ao serviço web do Gemini, então o texto sai do computador.",
          "Permissões: a extensão pede acesso a todos os sites e a arquivos locais, usados pela tradução de páginas e pelo leitor de PDF.",
          "O OCR de capturas usa o Tesseract no navegador; os arquivos de idioma são baixados de tessdata.projectnaptha.com.",
          "Alternativas: [LibreTranslate](/pt/power-local-llm/libretranslate-review) se quiser seu próprio servidor, ou [Argos Translate](/pt/power-local-llm/argos-translate-review) como biblioteca offline."
        ],
        "note": "Os pontos vêm das páginas e do código do projeto; o PromptQuorum não testou nenhum. Há relatos abertos sobre detecção de textos mistos; veja a [lista](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Translate It?",
        "content": [
          "**O Translate It é uma extensão que mantém a tradução dentro da página.** Traduz seleções, elementos, páginas inteiras e ao passar o mouse, com janela, painel lateral, dicionário e histórico.",
          "Inclui leitor de PDF, tradutor de legendas, tradução em campos com Ctrl+/ e captura de texto de imagens."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**A extensão é gratuita nas lojas dos navegadores ou nas versões do projeto.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Chrome e navegadores Chromium",
            "Detalhes": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "Item": "Firefox",
            "Detalhes": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "Item": "Instalação manual",
            "Detalhes": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "Item": "Site",
            "Detalhes": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "Versão analisada: 1.33.0. O site cita os navegadores de desktop comuns e o Firefox para Android."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada recurso é descrito pelo projeto; nenhum foi testado.**"
        ],
        "items": [
          "**Tradução de seleção e de página.** Texto, elementos ou a página toda.",
          "**Endpoint próprio.** O [guia de API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) cita o Ollama como exemplo de modelo auto-hospedado; você informa endereço e modelo.",
          "**Mais de dez provedores.** Tradicionais, de IA e opções locais ou offline.",
          "**PDF e SRT.** Leitor de PDF bilíngue e tradutor de legendas que mantém o tempo.",
          "**OCR de captura.** Reconhece e traduz texto de imagens e vídeos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Não existe servidor de tradução do Translate It.** Segundo a política de privacidade, o conteúdo vai direto ao provedor escolhido e as chaves de API ficam no armazenamento da extensão.",
          "A [política de privacidade](https://translate-it.app/en/privacy/), atualizada em 30 de setembro de 2026, diz não coletar o histórico de tradução. Cada provedor aplica os próprios termos, e a dublagem ao vivo envia o áudio capturado ao provedor escolhido."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da tradução.** Nenhum provedor foi testado.",
          "**Uso offline.** Não se verificou um funcionamento totalmente offline.",
          "**Velocidade de modelos locais.** Depende do hardware e do modelo; nada foi medido.",
          "**Versões das lojas.** Não foram comparadas com a versão do GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicativo",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Roda em": "Navegadores, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Páginas, PDFs e legendas bilíngues"
          },
          {
            "Aplicativo": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Roda em": "Servidor próprio",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Seu servidor com web e API"
          },
          {
            "Aplicativo": "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca de tradução offline"
          }
        ],
        "note": "Confira plataformas e preços em cada análise; nenhum foi testado contra o Translate It."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Translate It é gratuito?",
            "a": "Sim. A extensão é de código aberto e gratuita; provedores pagos cobram a própria API."
          },
          {
            "q": "Funciona com o Ollama?",
            "a": "O guia de API cita o Ollama na opção compatível com OpenAI. Você roda o Ollama e baixa um modelo."
          },
          {
            "q": "Quais navegadores?",
            "a": "Chromium e Firefox, incluindo Firefox para Android segundo o site. A dublagem é só no Chrome."
          },
          {
            "q": "Minhas chaves de API vão para o desenvolvedor?",
            "a": "Segundo a política, as chaves ficam no navegador e não há banco de dados central."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Translate It serve a quem quer uma única extensão para páginas, PDFs, legendas e imagens e está disposto a escolher o provedor. Se o texto precisa ficar no computador, configure antes o Ollama ou o tradutor do Chrome: o padrão é on-line."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Translate It](https://translate-it.app/en/) e [downloads](https://translate-it.app/en/downloads/) — consultados em 25 de dezembro de 2026.",
          "[Política de privacidade](https://translate-it.app/en/privacy/) — atualizada em 30 de setembro de 2026, consultada em 25 de dezembro de 2026.",
          "[Guia rápido](https://translate-it.app/en/docs/quick-start/) — de 5 de novembro de 2025, consultado em 25 de dezembro de 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — licença, README e configuração, consultados em 25 de dezembro de 2026.",
          "[Guia de API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — provedores próprios e locais, consultado em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Apps de tradução local comparados](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — tradução bilíngue no navegador.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — um servidor que você hospeda.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — biblioteca de tradução offline.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate Itレビュー：初期設定はクラウド翻訳",
    "seoTitle": "Translate Itレビュー：初期設定はクラウド翻訳",
    "intro": "Translate Itは、選択した文章、ページ全体、PDF、字幕、画像内の文字を翻訳するApache-2.0ライセンスの無料ブラウザー拡張機能で、独自の[公式サイト](https://translate-it.app/en/)があります。Ollamaのような自分で運用するモデルも指定できます。この記事は2026年12月25日に読んだ公式サイト、プライバシーポリシー、ソースコードに基づきます。PromptQuorumはTranslate Itをインストールもテストもしていません。",
    "metaDescription": "Translate Itレビュー：無料の翻訳拡張機能。初期設定の翻訳先はオンラインサービスで、ローカル利用にはOllamaかChrome内蔵の翻訳が必要です。",
    "twitterDescription": "Translate Itは無料の翻訳拡張機能。初期設定はオンラインサービスで、ローカル利用には設定が必要です。",
    "audience": "1つの翻訳拡張機能を使い、文章がクラウドに送られるか知りたいブラウザー利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Translate It レビュー",
    "targetKeywords": [
      "Translate It レビュー",
      "translate it 拡張機能",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "translate it プライバシー",
      "ローカル翻訳 拡張機能"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate Itは、Ollamaのような自分で運用するモデルも使える無料の翻訳拡張機能です。** **ただしソースコードの初期設定はオンライン翻訳なので、ローカル利用は設定で選ぶ必要があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Translate Itはローカル翻訳ツールですか？",
        "answer": "そのように設定した場合のみです。ソースコードの初期の翻訳先はMicrosoft Edge Translatorで、ローカルにはOllamaの接続先かChrome内蔵の翻訳を使います。",
        "bullets": [
          "Chromium系ブラウザーとFirefox（Android版を含む）。",
          "無料、Apache-2.0。オンライン事業者はAPIキーが必要な場合があります。",
          "バージョン1.33.0、リポジトリの最新変更は2026年12月23日。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Translate Itを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Translate Itとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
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
            "text": "Translate Itは、選んだ翻訳サービスで文章、ページ、PDF、字幕、画像を翻訳するオープンソースの拡張機能です。"
          },
          {
            "type": "plain-terms",
            "text": "文章を選ぶと訳が表示されます。翻訳サービスを変えなければ、文章はオンラインサービスに送られます。"
          }
        ],
        "items": [
          "更新状況：バージョン1.33.0は2026年12月20日公開で、12月23日にもリポジトリが更新されています。",
          "ソースコードの初期の翻訳先はMicrosoft Edge Translatorです（[設定ファイル](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js)）。",
          "ローカルの方法：Ollamaなどの OpenAI互換サーバー、またはChrome内蔵のTranslator API（Chrome 138以降）。",
          "タブ音声のリアルタイム吹き替えはGeminiかOpenAIを使い、Chromeのみです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、プライバシーポリシー、ソースコードを2026年12月25日に確認した内容です。翻訳品質と通信は試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Translate Itを入れる前に",
        "content": "**個人的な内容を訳す前に、設定で翻訳サービスを選んでください。**",
        "items": [
          "最初は目立たない点：[ソースコードの設定](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js)ではMicrosoft Edge Translatorが初期値ですが、[クイックスタート](https://translate-it.app/en/docs/quick-start/)（2025年11月5日付）はGoogle翻訳としています。いずれもオンラインサービスです。",
          "「WebAI-to-API」はローカルではありません。PC上のプログラムがGeminiのウェブサービスに転送するため、文章は外に出ます。",
          "権限：拡張機能はすべてのサイトとローカルファイルへのアクセスを求めます。ページ翻訳とPDFビューアーで使います。",
          "画面キャプチャーのOCRはブラウザー内のTesseractで動き、言語ファイルはtessdata.projectnaptha.comから取得します。",
          "代替：自分の翻訳サーバーなら[LibreTranslate](/ja/power-local-llm/libretranslate-review)、オフラインのライブラリなら[Argos Translate](/ja/power-local-llm/argos-translate-review)。"
        ],
        "note": "いずれもプロジェクトのページとコードに基づくもので、試していません。複数言語が混ざる文の判定に関する報告が未解決です（[Issue一覧](https://github.com/Translate-It-App/Translate-It/issues)）。"
      },
      "overview": {
        "id": "what-is",
        "title": "Translate Itとは",
        "content": [
          "**Translate Itは、翻訳をページ内で完結させる拡張機能です。** 選択、要素、ページ全体、マウスオーバーの翻訳、ポップアップとサイドパネル、辞書、履歴があります。",
          "PDFビューアー、字幕ファイル翻訳、Ctrl+/での入力欄翻訳、画像の文字取り込みも備えます。[日本語のREADME](https://github.com/Translate-It-App/Translate-It/blob/main/docs/README_JAPANESE.md)と日本語の画面もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**拡張機能はブラウザーのストアかプロジェクトのリリースから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ChromeなどChromium系",
            "内容": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "項目": "Firefox",
            "内容": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "項目": "手動インストール",
            "内容": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "項目": "公式サイト",
            "内容": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "確認した版は1.33.0です。サイトは主要なデスクトップブラウザーとAndroid版Firefoxを挙げています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクトの説明にある機能で、いずれも試していません。**"
        ],
        "items": [
          "**選択とページの翻訳。** 選んだ文章、ページの要素、ページ全体。",
          "**独自の接続先。** [APIの案内](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md)は自分で運用するモデルの例にOllamaを挙げています。アドレスとモデル名を入力します。",
          "**10以上の翻訳サービス。** 従来型、AI、ローカルやオフラインの選択肢。",
          "**PDFとSRT。** 対訳表示のPDFビューアーと、時間情報を保つ字幕翻訳。",
          "**画面OCR。** 画像や動画の文字を認識して翻訳します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Translate It独自の翻訳サーバーはありません。** ポリシーによると、内容は選んだサービスに直接送られ、APIキーはブラウザーの拡張機能ストレージに保存されます。",
          "[プライバシーポリシー](https://translate-it.app/en/privacy/)（2026年9月30日更新）は、翻訳履歴を収集しないとしています。利用する事業者には各社の条件が適用され、吹き替えでは取得した音声が選んだ事業者に送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**翻訳品質。** どのサービスも試していません。",
          "**オフライン利用。** 完全なオフライン動作は確認していません。",
          "**ローカルモデルの速度。** 環境とモデル次第で、測定していません。",
          "**ストア版。** ストアの版とGitHubのリリースは比較していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザー、iOS、Android",
            "価格・ライセンス": "フリーミアム / 非公開ソース",
            "主な違い": "ページ、PDF、字幕の対訳"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "自分で運用するサーバー",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "ウェブページとAPI付きの自前サーバー"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "オフライン翻訳ライブラリ"
          }
        ],
        "note": "対応環境と価格は各ページで確認してください。比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Translate Itは無料ですか？",
            "a": "はい。拡張機能は無料のオープンソースです。有料の事業者はAPI利用料を各自請求します。"
          },
          {
            "q": "Ollamaで使えますか？",
            "a": "APIの案内がOpenAI互換の独自設定の例にOllamaを挙げています。起動とモデル取得は自分で行います。"
          },
          {
            "q": "対応ブラウザーは？",
            "a": "Chromium系とFirefoxで、サイトによればAndroid版Firefoxも対象です。吹き替えはChromeのみです。"
          },
          {
            "q": "APIキーは開発者に送られますか？",
            "a": "ポリシーによると、キーはブラウザー内に残り、中央のデータベースはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Translate Itは、ページ、PDF、字幕、画像をまとめて扱える拡張機能を求め、翻訳サービスを自分で選ぶ人に向きます。文章をPC内に留めたい場合は、先にOllamaかChrome内蔵の翻訳を設定してください。初期設定はオンラインです。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Translate It公式サイト](https://translate-it.app/en/)と[ダウンロード](https://translate-it.app/en/downloads/) — 2026年12月25日確認。",
          "[プライバシーポリシー](https://translate-it.app/en/privacy/) — 2026年9月30日更新、2026年12月25日確認。",
          "[クイックスタート](https://translate-it.app/en/docs/quick-start/) — 2025年11月5日付、2026年12月25日確認。",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — ライセンス、README、設定。2026年12月25日確認。",
          "[APIの案内](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — 独自・ローカルの接続先。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル翻訳アプリの比較](/ja/power-local-llm/local-ai-translation-apps-compared) — 翻訳ツールを並べて比較。",
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザーでの対訳翻訳。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — 自分で運用する翻訳サーバー。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オフライン翻訳ライブラリ。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It评测：默认使用云端翻译服务",
    "seoTitle": "Translate It评测：默认使用云端翻译服务",
    "intro": "Translate It是一款Apache-2.0许可的免费浏览器扩展，可翻译划词、整页、PDF、字幕和图片中的文字，拥有自己的[官方网站](https://translate-it.app/en/)，也可以指向Ollama等自行部署的模型。本文依据2026年12月25日阅读的官网、隐私政策和源代码撰写；PromptQuorum未安装也未测试Translate It。",
    "metaDescription": "Translate It评测：免费浏览器翻译扩展。默认翻译服务是在线的；如需本地使用，需要配置Ollama或启用Chrome内置翻译，处理敏感内容前请先检查设置。",
    "twitterDescription": "Translate It：免费翻译扩展，默认走在线服务，本地使用需要设置。",
    "audience": "想用一个扩展完成翻译、并想知道文字是否发往云端的浏览器用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Translate It评测",
    "targetKeywords": [
      "Translate It评测",
      "translate it扩展",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "translate it隐私",
      "本地翻译浏览器扩展"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It是免费翻译扩展，可以使用Ollama等自行部署的模型。** **但源代码的默认设置是在线翻译服务，本地使用需要在设置里选择。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Translate It是本地翻译工具吗？",
        "answer": "只有按此设置时才是。源代码中的默认服务是Microsoft Edge Translator；本地方式为自定义的Ollama接口或Chrome内置翻译。",
        "bullets": [
          "支持Chromium浏览器和Firefox，含安卓版Firefox。",
          "免费，Apache-2.0；部分在线服务需要自己的API密钥。",
          "版本1.33.0；仓库最近改动为2026年12月23日。"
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
        "label": "安装 Translate It 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Translate It 是什么？",
        "anchor": "what-is"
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
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类工具与替代方案",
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
            "text": "Translate It是开源浏览器扩展，可用您选择的服务翻译文字、网页、PDF、字幕和图片。"
          },
          {
            "type": "plain-terms",
            "text": "选中文字即可看到译文。如果不更换服务，文字会发送到在线服务。"
          }
        ],
        "items": [
          "维护情况：1.33.0版于2026年12月20日发布，仓库在12月23日又有改动。",
          "源代码中的默认服务：Microsoft Edge Translator，见[配置文件](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js)。",
          "本地方式：Ollama等OpenAI兼容服务器，或Chrome内置的Translator API（138及以上）。",
          "标签页音频实时配音使用Gemini或OpenAI，仅限Chrome。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、隐私政策和源代码，阅读日期2026年12月25日。翻译质量和网络流量未经测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Translate It 之前",
        "content": "**翻译私密内容前，请打开设置选好翻译服务。**",
        "items": [
          "容易忽略：[源代码配置](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js)将Microsoft Edge Translator设为默认，而[快速入门](https://translate-it.app/en/docs/quick-start/)（日期为2025年11月5日）称默认使用Google翻译。两者都是在线服务。",
          "“WebAI-to-API”并非本地处理：它是本机程序，把内容转给Gemini网页服务，文字仍会离开电脑。",
          "权限：扩展要求访问所有网站和本地文件，用于网页翻译和PDF查看器。",
          "截图OCR使用浏览器内的Tesseract；语言文件从tessdata.projectnaptha.com下载。",
          "替代方案：想要自己的翻译服务器可用[LibreTranslate](/zh/power-local-llm/libretranslate-review)，离线库可用[Argos Translate](/zh/power-local-llm/argos-translate-review)。"
        ],
        "note": "以上来自项目页面和代码，均未测试。关于混合语言检测的问题仍有未关闭的报告，见[Issue列表](https://github.com/Translate-It-App/Translate-It/issues)。"
      },
      "overview": {
        "id": "what-is",
        "title": "Translate It 是什么？",
        "content": [
          "**Translate It是让翻译留在网页内完成的扩展。** 提供划词、元素、整页和悬停翻译，弹窗与侧边栏、词典和历史记录。",
          "还包含PDF查看器、字幕翻译、Ctrl+/输入框翻译和图片文字提取。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**扩展可从浏览器商店或项目发布页免费获取。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Chrome及Chromium浏览器",
            "说明": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "项目": "Firefox",
            "说明": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "项目": "手动安装",
            "说明": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "项目": "官网",
            "说明": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "项目": "源代码",
            "说明": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "本文对应版本1.33.0。官网列出常见桌面浏览器和安卓版Firefox。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下功能来自项目说明，均未测试。**"
        ],
        "items": [
          "**划词与网页翻译。** 选中文字、页面元素或整页。",
          "**自定义接口。** [API指南](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md)以Ollama为自部署模型示例；填写地址和模型名即可。",
          "**十多种服务。** 传统、AI以及本地或离线选项。",
          "**PDF与SRT。** 双语PDF查看器和保留时间轴的字幕翻译。",
          "**截图OCR。** 识别并翻译图片和视频中的文字。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Translate It没有自己的翻译服务器。** 隐私政策称内容直接发往所选服务，API密钥保存在浏览器扩展存储中。",
          "[隐私政策](https://translate-it.app/en/privacy/)（2026年9月30日更新）称不收集翻译历史。所用服务商适用各自条款，实时配音会把采集的标签页音频发给所选服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum未检查网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**翻译质量。** 未测试任何服务。",
          "**离线使用。** 未验证完全离线运行。",
          "**本地模型速度。** 取决于硬件和模型，未做测量。",
          "**商店版本。** 未与GitHub发布版比对。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "运行平台": "浏览器、iOS、Android",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "网页、PDF、字幕双语翻译"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "运行平台": "自部署服务器",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "自己的服务器，含网页和API"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "离线翻译库"
          }
        ],
        "note": "平台与价格请查看各评测；未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Translate It免费吗？",
            "a": "是的，扩展开源免费；付费服务商按其API收费。"
          },
          {
            "q": "能配合Ollama吗？",
            "a": "API指南在OpenAI兼容自定义选项中以Ollama为例。Ollama和模型需自行运行和下载。"
          },
          {
            "q": "支持哪些浏览器？",
            "a": "Chromium系和Firefox，官网称含安卓版Firefox。实时配音仅限Chrome。"
          },
          {
            "q": "API密钥会发给开发者吗？",
            "a": "隐私政策称密钥保存在浏览器中，没有中心数据库。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Translate It适合想用一个扩展处理网页、PDF、字幕和图片并愿意自行选择服务的人。若文字必须留在电脑上，请先设置Ollama或Chrome内置翻译；默认是在线服务。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Translate It官网](https://translate-it.app/en/)和[下载页](https://translate-it.app/en/downloads/) — 2026年12月25日查阅。",
          "[隐私政策](https://translate-it.app/en/privacy/) — 2026年9月30日更新，2026年12月25日查阅。",
          "[快速入门](https://translate-it.app/en/docs/quick-start/) — 2025年11月5日，2026年12月25日查阅。",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — 许可证、README与配置，2026年12月25日查阅。",
          "[API指南](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — 自定义与本地服务，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared) — 并排比较翻译工具。",
          "[Immersive Translate评测](/zh/power-local-llm/immersive-translate-review) — 浏览器内双语翻译。",
          "[LibreTranslate评测](/zh/power-local-llm/libretranslate-review) — 自己部署的翻译服务器。",
          "[Argos Translate评测](/zh/power-local-llm/argos-translate-review) — 离线翻译库。",
          "[本地LLM软件目录](/zh/directory) — 完整的本地AI工具目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Translate It: المترجم الافتراضي خدمة سحابية",
    "seoTitle": "مراجعة Translate It: المترجم الافتراضي خدمة سحابية",
    "intro": "Translate It إضافة متصفح مجانية برخصة Apache-2.0 تترجم النص المحدد والصفحات كاملة وملفات PDF والترجمات النصية والنص داخل الصور، ولها [موقع رسمي](https://translate-it.app/en/) خاص. ويمكن توجيهها إلى نموذج مستضاف ذاتيًا مثل Ollama. تستند هذه المراجعة إلى الموقع وسياسة الخصوصية والشيفرة المصدرية، وقُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum إضافة Translate It ولم يختبرها.",
    "metaDescription": "مراجعة Translate It: إضافة ترجمة مجانية. المزود الافتراضي عبر الإنترنت، وللاستخدام المحلي تحتاج إلى Ollama أو مترجم Chrome المدمج.",
    "twitterDescription": "Translate It: إضافة ترجمة مجانية. الإعداد الافتراضي خدمة عبر الإنترنت، والاستخدام المحلي يحتاج إعدادًا.",
    "audience": "مستخدمو المتصفح الذين يريدون إضافة ترجمة واحدة ومعرفة إن كان نصهم يذهب إلى السحابة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Translate It",
    "targetKeywords": [
      "مراجعة Translate It",
      "إضافة translate it",
      "translate it ollama",
      "translate it chrome",
      "translate it firefox",
      "خصوصية translate it",
      "إضافة ترجمة محلية"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It إضافة ترجمة مجانية يمكنها استخدام نموذج مستضاف ذاتيًا مثل Ollama.** **لكن الإعداد الافتراضي في شيفرتها مترجم عبر الإنترنت، لذا يجب اختيار الاستخدام المحلي من الإعدادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Translate It مترجم محلي؟",
        "answer": "فقط إذا ضبطته كذلك. المزود الافتراضي في الشيفرة هو Microsoft Edge Translator؛ والمساران المحليان هما عنوان Ollama مخصص أو المترجم المدمج في Chrome.",
        "bullets": [
          "متصفحات Chromium وFirefox، ومنها Firefox لنظام Android.",
          "مجانية برخصة Apache-2.0؛ وقد تتطلب بعض الخدمات مفتاح API خاصًا بها.",
          "الإصدار 1.33.0، وآخر تغيير في المستودع في 23 ديسمبر 2026."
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
        "label": "قبل تثبيت Translate It",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Translate It؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
            "text": "Translate It إضافة متصفح مفتوحة المصدر تترجم النص والصفحات وPDF والترجمات والصور عبر المزود الذي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تحدد نصًا فتظهر ترجمته. وإن لم تغيّر المزود يُرسل النص إلى خدمة عبر الإنترنت."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.33.0 في 20 ديسمبر 2026 وتغير المستودع مجددًا في 23 ديسمبر 2026.",
          "المزود الافتراضي في الشيفرة: Microsoft Edge Translator، انظر [ملف الإعدادات](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js).",
          "المسارات المحلية: خادم متوافق مع OpenAI مثل Ollama، أو واجهة Translator المدمجة في Chrome (138 أو أحدث).",
          "الدبلجة المباشرة لصوت علامة التبويب تستخدم Gemini أو OpenAI وتعمل في Chrome فقط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند هذا إلى الموقع وسياسة الخصوصية والشيفرة المصدرية، وقُرئت في 25 ديسمبر 2026. لم تُختبر جودة الترجمة ولا حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Translate It",
        "content": "**افتح الإعدادات واختر المزود قبل ترجمة أي محتوى خاص.**",
        "items": [
          "ما لا يظهر أولًا: تحدد [إعدادات الشيفرة](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) المترجم Microsoft Edge Translator افتراضيًا، بينما يذكر [دليل البدء](https://translate-it.app/en/docs/quick-start/) (بتاريخ 5 نوفمبر 2025) ترجمة Google. وكلتاهما خدمة عبر الإنترنت.",
          "«WebAI-to-API» ليس محليًا: فهو برنامج على جهازك يمرّر إلى خدمة Gemini على الويب، فيغادر النص الحاسوب.",
          "الأذونات: تطلب الإضافة الوصول إلى جميع المواقع والملفات المحلية، وتستخدمها ترجمة الصفحات وعارض PDF.",
          "يعمل التعرف على نص اللقطات بمحرك Tesseract داخل المتصفح، وتُنزَّل ملفات اللغة من tessdata.projectnaptha.com.",
          "البدائل: [LibreTranslate](/ar/power-local-llm/libretranslate-review) إن أردت خادمك الخاص، أو [Argos Translate](/ar/power-local-llm/argos-translate-review) كمكتبة دون اتصال."
        ],
        "note": "النقاط من صفحات المشروع وشيفرته، ولم يُختبر أي منها. وهناك بلاغات مفتوحة عن كشف النصوص متعددة اللغات، انظر [قائمة المشكلات](https://github.com/Translate-It-App/Translate-It/issues)."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Translate It؟",
        "content": [
          "**Translate It إضافة تُبقي الترجمة داخل الصفحة.** تترجم التحديد والعناصر والصفحة كاملة وعند تمرير المؤشر، مع نافذة منبثقة ولوحة جانبية وقاموس وسجل.",
          "وتضم عارض PDF ومترجم ملفات الترجمة والترجمة داخل الحقول بـ Ctrl+/ والتقاط النص من الصور."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الإضافة مجانية من متاجر المتصفحات أو من إصدارات المشروع.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Chrome ومتصفحات Chromium",
            "التفاصيل": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "البند": "Firefox",
            "التفاصيل": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "البند": "تثبيت يدوي",
            "التفاصيل": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "الإصدار المراجَع 1.33.0. يذكر الموقع متصفحات سطح المكتب الشائعة وFirefox لنظام Android."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**كل ميزة أدناه يصفها المشروع، ولم تُختبر أي منها.**"
        ],
        "items": [
          "**ترجمة التحديد والصفحة.** النص المحدد أو عناصر الصفحة أو الصفحة كاملة.",
          "**عنوان مخصص.** يذكر [دليل API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) أداة Ollama مثالًا على نموذج مستضاف ذاتيًا؛ تُدخل العنوان واسم النموذج.",
          "**أكثر من عشرة مزودين.** خيارات تقليدية وذكاء اصطناعي ومحلية أو دون اتصال.",
          "**PDF وSRT.** عارض PDF ثنائي اللغة ومترجم ترجمات يحافظ على التوقيت.",
          "**OCR للقطات.** يتعرف على نص الصور والفيديو ويترجمه."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**لا يوجد خادم ترجمة خاص بـ Translate It.** تقول سياسة الخصوصية إن المحتوى يذهب مباشرة إلى المزود المختار وإن مفاتيح API تُحفظ في تخزين الإضافة.",
          "تقول [سياسة الخصوصية](https://translate-it.app/en/privacy/)، المحدّثة في 30 سبتمبر 2026، إنها لا تجمع سجل الترجمة. ويطبق كل مزود شروطه، وترسل الدبلجة المباشرة الصوت الملتقط إلى المزود المختار."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الترجمة.** لم يُختبر أي مزود.",
          "**العمل دون اتصال.** لم يُتحقق من تشغيل دون اتصال بالكامل.",
          "**سرعة النماذج المحلية.** تعتمد على العتاد والنموذج، ولم يُقس شيء.",
          "**نسخ المتاجر.** لم تُقارن بإصدار GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "يعمل على": "المتصفحات، iOS، Android",
            "السعر / الترخيص": "مجاني مع مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "صفحات وPDF وترجمات ثنائية اللغة"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "يعمل على": "خادم ذاتي الاستضافة",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "خادمك مع صفحة ويب وAPI"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة ترجمة دون اتصال"
          }
        ],
        "note": "تحقق من المنصات والأسعار في كل صفحة؛ ولم تُختبر أي منها مقابل Translate It."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل Translate It مجانية؟",
            "a": "نعم. الإضافة مفتوحة المصدر ومجانية، ويتقاضى المزودون المدفوعون رسوم API."
          },
          {
            "q": "هل تعمل مع Ollama؟",
            "a": "يذكر دليل API أداة Ollama لخيار متوافق مع OpenAI. عليك تشغيلها وتنزيل نموذج."
          },
          {
            "q": "ما المتصفحات المدعومة؟",
            "a": "متصفحات Chromium وFirefox، ومنها Firefox لنظام Android بحسب الموقع. الدبلجة في Chrome فقط."
          },
          {
            "q": "هل تصل مفاتيح API إلى المطور؟",
            "a": "تقول السياسة إن المفاتيح تبقى في المتصفح ولا توجد قاعدة بيانات مركزية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "تناسب Translate It من يريد إضافة واحدة للصفحات وPDF والترجمات والصور ويقبل اختيار المزود. وإن وجب بقاء النص على حاسوبك فاضبط Ollama أو مترجم Chrome أولًا؛ فالافتراضي عبر الإنترنت."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Translate It](https://translate-it.app/en/) و[صفحة التنزيل](https://translate-it.app/en/downloads/) — روجعا في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://translate-it.app/en/privacy/) — آخر تحديث 30 سبتمبر 2026، روجعت في 25 ديسمبر 2026.",
          "[دليل البدء](https://translate-it.app/en/docs/quick-start/) — بتاريخ 5 نوفمبر 2025، روجع في 25 ديسمبر 2026.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — الرخصة وREADME والإعدادات، روجعت في 25 ديسمبر 2026.",
          "[دليل API](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — المزودون المخصصون والمحليون، روجع في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة تطبيقات الترجمة المحلية](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — ترجمة ثنائية اللغة في المتصفح.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة تستضيفه.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Translate It 리뷰: 기본 번역기는 클라우드 서비스",
    "seoTitle": "Translate It 리뷰: 기본 번역기는 클라우드 서비스",
    "intro": "Translate It은 선택한 글, 전체 페이지, PDF, 자막, 이미지 속 글자를 번역하는 Apache-2.0 라이선스의 무료 브라우저 확장 프로그램이며 자체 [공식 웹사이트](https://translate-it.app/en/)가 있습니다. Ollama처럼 직접 운영하는 모델을 지정할 수도 있습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 개인정보 처리방침, 소스 코드를 바탕으로 합니다. PromptQuorum은 Translate It을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Translate It 리뷰: 무료 번역 확장 프로그램입니다. 기본 번역 제공자는 온라인 서비스이며 로컬 사용에는 Ollama나 Chrome 내장 번역이 필요합니다.",
    "twitterDescription": "Translate It은 무료 번역 확장 프로그램으로 기본은 온라인 서비스이며 로컬 사용에는 설정이 필요합니다.",
    "audience": "번역 확장 하나를 쓰면서 글이 클라우드로 전송되는지 알고 싶은 브라우저 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Translate It 리뷰",
    "targetKeywords": [
      "Translate It 리뷰",
      "translate it 확장 프로그램",
      "translate it ollama",
      "translate it 크롬",
      "translate it 파이어폭스",
      "translate it 개인정보",
      "로컬 번역 확장 프로그램"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "Desktop browser"
    ],
    "leadAnswerBlock": "**Translate It은 Ollama처럼 직접 운영하는 모델도 쓸 수 있는 무료 번역 확장 프로그램입니다.** **다만 소스 코드의 기본값은 온라인 번역기이므로 로컬 사용은 설정에서 골라야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Translate It은 로컬 번역기입니까?",
        "answer": "그렇게 설정한 경우에만 그렇습니다. 소스 코드의 기본 제공자는 Microsoft Edge Translator이며 로컬 경로는 Ollama 주소 지정이나 Chrome 내장 번역기입니다.",
        "bullets": [
          "Chromium 계열 브라우저와 Firefox(Android용 포함).",
          "무료, Apache-2.0. 온라인 제공자는 API 키가 필요할 수 있습니다.",
          "버전 1.33.0, 저장소의 최근 변경은 2026년 12월 23일."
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
        "label": "Translate It 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Translate It란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에서 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 것",
        "anchor": "who-should-not-use"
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
            "text": "Translate It은 선택한 제공자로 글, 페이지, PDF, 자막, 이미지를 번역하는 오픈소스 확장 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "글을 선택하면 번역이 나타납니다. 제공자를 바꾸지 않으면 글은 온라인 서비스로 전송됩니다."
          }
        ],
        "items": [
          "유지 관리: 1.33.0 버전은 2026년 12월 20일에 공개되었고 23일에도 저장소가 변경되었습니다.",
          "소스 코드의 기본 제공자: Microsoft Edge Translator([설정 파일](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js) 참조).",
          "로컬 경로: Ollama 같은 OpenAI 호환 서버 또는 Chrome 내장 Translator API(Chrome 138 이상).",
          "탭 음성 실시간 더빙은 Gemini나 OpenAI를 쓰며 Chrome에서만 됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 처리방침, 소스 코드를 2026년 12월 25일에 확인했습니다. 번역 품질과 네트워크 통신은 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Translate It 설치 전에",
        "content": "**사적인 내용을 번역하기 전에 설정에서 제공자를 고르십시오.**",
        "items": [
          "처음에는 드러나지 않는 점: [소스 코드 설정](https://github.com/Translate-It-App/Translate-It/blob/main/src/shared/config/config.js)의 기본값은 Microsoft Edge Translator인데, [빠른 시작 안내](https://translate-it.app/en/docs/quick-start/)(2025년 11월 5일자)는 Google 번역이라고 합니다. 둘 다 온라인 서비스입니다.",
          "\"WebAI-to-API\"는 로컬이 아닙니다. PC의 프로그램이 Gemini 웹 서비스로 전달하므로 글은 컴퓨터를 벗어납니다.",
          "권한: 확장 프로그램은 모든 웹사이트와 로컬 파일 접근을 요청하며 페이지 번역과 PDF 뷰어에 사용합니다.",
          "화면 캡처 OCR은 브라우저의 Tesseract로 작동하며 언어 파일은 tessdata.projectnaptha.com에서 내려받습니다.",
          "대안: 직접 번역 서버를 원하면 [LibreTranslate](/ko/power-local-llm/libretranslate-review), 오프라인 라이브러리는 [Argos Translate](/ko/power-local-llm/argos-translate-review)입니다."
        ],
        "note": "모든 항목은 프로젝트 페이지와 코드에서 가져왔으며 테스트하지 않았습니다. 여러 언어가 섞인 글의 감지 문제 보고가 열려 있습니다([이슈 목록](https://github.com/Translate-It-App/Translate-It/issues))."
      },
      "overview": {
        "id": "what-is",
        "title": "Translate It란?",
        "content": [
          "**Translate It은 번역을 페이지 안에서 끝내는 확장 프로그램입니다.** 선택, 요소, 전체 페이지, 마우스 오버 번역과 팝업·사이드 패널, 사전, 기록을 제공합니다.",
          "PDF 뷰어, 자막 번역, Ctrl+/ 입력란 번역, 이미지 글자 캡처도 있습니다. 한국어 화면 파일이 저장소에 포함되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**확장 프로그램은 브라우저 스토어나 프로젝트 릴리스에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Chrome·Chromium 브라우저",
            "내용": "[Chrome Web Store](https://chromewebstore.google.com/detail/translate-it/jfkpmcnebiamnbbkpmmldomjijiahmbd)"
          },
          {
            "항목": "Firefox",
            "내용": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/translate-it)"
          },
          {
            "항목": "수동 설치",
            "내용": "[GitHub releases](https://github.com/Translate-It-App/Translate-It/releases)"
          },
          {
            "항목": "웹사이트",
            "내용": "[translate-it.app](https://translate-it.app/en/)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[translate-it.app/en/privacy](https://translate-it.app/en/privacy/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It)"
          }
        ],
        "note": "확인한 버전은 1.33.0입니다. 웹사이트는 주요 데스크톱 브라우저와 Android용 Firefox를 안내합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에서 확인되는 기능",
        "content": [
          "**아래 기능은 프로젝트의 설명이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**선택·페이지 번역.** 선택한 글, 페이지 요소, 전체 페이지.",
          "**사용자 주소.** [API 안내](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md)는 직접 운영하는 모델의 예로 Ollama를 듭니다. 주소와 모델 이름을 입력합니다.",
          "**10개 이상의 제공자.** 전통 방식, AI, 로컬·오프라인 선택지.",
          "**PDF와 SRT.** 대역 보기 PDF 뷰어와 타이밍을 유지하는 자막 번역.",
          "**화면 OCR.** 이미지와 영상의 글자를 인식해 번역합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Translate It 자체 번역 서버는 없습니다.** 처리방침에 따르면 내용은 선택한 제공자에게 바로 전달되고 API 키는 확장 프로그램 저장소에 보관됩니다.",
          "[개인정보 처리방침](https://translate-it.app/en/privacy/)(2026년 9월 30일 개정)은 번역 기록을 수집하지 않는다고 합니다. 이용하는 제공자에게는 각자의 약관이 적용되고, 실시간 더빙은 캡처한 탭 음성을 선택한 제공자에게 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 통신을 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 것",
        "items": [
          "**번역 품질.** 어떤 제공자도 테스트하지 않았습니다.",
          "**오프라인 사용.** 완전한 오프라인 동작은 확인하지 않았습니다.",
          "**로컬 모델 속도.** 하드웨어와 모델에 달려 있으며 측정하지 않았습니다.",
          "**스토어 버전.** 스토어 버전과 GitHub 릴리스는 비교하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "실행 환경": "브라우저, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "페이지·PDF·자막 대역 번역"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "실행 환경": "직접 운영하는 서버",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "웹 페이지와 API가 있는 자체 서버"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오프라인 번역 라이브러리"
          }
        ],
        "note": "실행 환경과 가격은 각 리뷰에서 확인하십시오. Translate It과 비교 테스트는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Translate It은 무료입니까?",
            "a": "예. 확장 프로그램은 오픈소스이며 무료입니다. 유료 제공자는 API 이용료를 따로 받습니다."
          },
          {
            "q": "Ollama와 함께 쓸 수 있습니까?",
            "a": "API 안내가 OpenAI 호환 사용자 설정의 예로 Ollama를 듭니다. Ollama 실행과 모델 다운로드는 직접 해야 합니다."
          },
          {
            "q": "지원 브라우저는?",
            "a": "Chromium 계열과 Firefox이며 웹사이트에 따르면 Android용 Firefox도 됩니다. 더빙은 Chrome 전용입니다."
          },
          {
            "q": "API 키가 개발자에게 갑니까?",
            "a": "처리방침에 따르면 키는 브라우저에 남고 중앙 데이터베이스는 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Translate It은 페이지, PDF, 자막, 이미지를 확장 하나로 처리하고 제공자를 직접 고를 수 있는 사용자에게 맞습니다. 글이 컴퓨터에 남아야 한다면 먼저 Ollama나 Chrome 내장 번역기를 설정하십시오. 기본값은 온라인입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Translate It 웹사이트](https://translate-it.app/en/)와 [다운로드](https://translate-it.app/en/downloads/) — 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://translate-it.app/en/privacy/) — 2026년 9월 30일 개정, 2026년 12월 25일 확인.",
          "[빠른 시작 안내](https://translate-it.app/en/docs/quick-start/) — 2025년 11월 5일자, 2026년 12월 25일 확인.",
          "[Translate-It-App/Translate-It](https://github.com/Translate-It-App/Translate-It) — 라이선스, README, 설정. 2026년 12월 25일 확인.",
          "[API 안내](https://github.com/Translate-It-App/Translate-It/blob/main/docs/guides/API_GUIDE.md) — 사용자·로컬 제공자. 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교합니다.",
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저 대역 번역.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 직접 운영하는 번역 서버.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
