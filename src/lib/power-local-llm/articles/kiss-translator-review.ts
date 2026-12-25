// KISS Translator Review
// Slug: kiss-translator-review
// Companion to: immersive-translate-review, linguister-review, libretranslate-review
// Sources (all read 2026-12-25, no hands-on testing): kiss-translator.rayjar.com (one-page site), README.en.md and PRIVACY.md
// (updated 2026-12-13) on branch dev, release v2.2.10 assets, GitHub issue 710. Free software: no prices to localise.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://kiss-translator.rayjar.com",
    "nugget": {
      "angle": "full extension needed for local AI",
      "fact": "The English README says Local AI, file translation and provider plugins are currently available in the Chrome/Edge and Firefox extension builds, not in userscripts, and that the -lite ZIP builds omit the on-device model runtime.",
      "sourceUrl": "https://github.com/fishjar/kiss-translator/blob/dev/README.en.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: Local AI Needs the Full Extension",
    "seoTitle": "KISS Translator: Local AI Needs the Full Extension",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) is a free, GPL-3.0 bilingual translation extension and userscript for web pages, selected text, subtitles and files. Version 2.2.10 (19 December 2026) includes optional on-device models. This review is based on the project's site, English README, privacy policy and releases, read on 25 December 2026; PromptQuorum has not installed or tested KISS Translator.",
    "metaDescription": "KISS Translator 2.2.10: free bilingual translation extension with local AI. Which builds run models on your device and where your text goes otherwise.",
    "twitterDescription": "KISS Translator offers on-device translation models, but not in userscripts or the Lite build. What to install.",
    "audience": "People who read foreign-language pages, PDFs or videos and want to know whether translation can stay on their computer.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "KISS Translator review",
    "targetKeywords": [
      "kiss translator review",
      "kiss translator local ai",
      "kiss translator ollama",
      "kiss translator userscript",
      "kiss translator privacy",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator shows the translation next to the original and can use models running in your browser.** **For local AI you need the full Chrome, Edge or Firefox extension, not the userscript or Lite build.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does KISS Translator translate offline?",
        "answer": "It can, once you have downloaded a local model in the full extension, per the [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md); online services still send your text to their provider.",
        "bullets": [
          "Install the full extension, not a -lite file.",
          "Download a model in the Model Center and assign it to a task.",
          "Check which service is assigned before translating private text."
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
        "label": "Before You Install KISS Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is KISS Translator?",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator is an open-source browser extension that places translations beside the original text on web pages, subtitles and documents."
          },
          {
            "type": "plain-terms",
            "text": "You pick a translation service, and the extension adds a second language to what you read. The service can be an online one, your own server or a model on your computer."
          }
        ],
        "items": [
          "Version 2.2.10 was released on 19 December 2026; the latest commit on the development branch is from 24 December 2026.",
          "Local models need WebGPU or WASM and a download, per the [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md).",
          "Online services such as Google, DeepL or OpenAI receive the text you translate.",
          "No telemetry to the developer, according to the privacy policy dated 13 December 2026.",
          "License GPL-3.0, free of charge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the KISS Translator website, README, privacy policy and releases read on 25 December 2026. PromptQuorum has not installed or tested the extension."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install KISS Translator",
        "content": "**Check which build you install and which translation service is active.**",
        "items": [
          "Not on the front page: the [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) says new features including Local AI and file translation are only in the extension builds, and store versions may arrive later than the development branch.",
          "Files ending in -lite.zip leave out the on-device model runtime.",
          "Safari is not supported yet; on iOS the project points to a userscript, which lacks the local features.",
          "Performance: an [open user report](https://github.com/fishjar/kiss-translator/issues/710) describes heavy lag when translating YouTube subtitles.",
          "What this page adds: the build differences, the data flow and alternatives in one place."
        ],
        "note": "Read on 25 December 2026; store releases and features change, so check the README again."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "What Is KISS Translator?",
        "content": [
          "**KISS Translator covers bilingual page translation, selection and hover lookup, input-field translation, image and screenshot translation and YouTube subtitles.** It also opens TXT, Markdown, PDF, EPUB and image files.",
          "Services are configured by you: built-in adapters for traditional and AI services, an OpenAI-compatible Ollama adapter, provider plugins and on-device models."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install KISS Translator from your browser's add-on store.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "How to get it": "[Chrome Web Store](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "Option": "Edge",
            "How to get it": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "Option": "Firefox",
            "How to get it": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "Option": "Website",
            "How to get it": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "A Thunderbird package and manual ZIP files are on GitHub releases. Userscript versions run through Tampermonkey or Violentmonkey with fewer features. The project is free; online services you connect may charge under their own terms."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These items come from the README; none was tested here.**"
        ],
        "items": [
          "**Bilingual page translation** with translation-only mode and site rules.",
          "**Local AI** for text, images, speech recognition and text-to-speech after model download.",
          "**File translation** of TXT, Markdown, PDF, EPUB and images; PDF export does not restore the original layout.",
          "**YouTube bilingual subtitles** with sentence merging and speech transcription.",
          "**Sync** across devices through your own storage, off by default and protected by a passphrase."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [privacy policy](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md), the developer collects no browsing history or telemetry and runs no tracking servers.** Local AI runs on the device without sending your content out.",
          "With an online service, the text, image or audio goes from your browser to that provider, including when automatic page translation is on. API keys are kept in browser storage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project's statements. PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Readers of foreign-language sites and videos** who want original and translation side by side.",
          "**Ollama users** who want their own model behind page translation.",
          "**People who like fine control** over services and rules and accept some setup."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "**Setup.** You add and test a service yourself; Ollama needs browser access enabled.",
          "**Hardware.** Local models depend on your computer's memory and graphics support.",
          "**No Safari extension.** It is listed as planned.",
          "**Side project.** The README says there is no strict timeline; the site is a single page mainly in Chinese."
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
            "Platforms": "Mac, Windows, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Commercial extension with mobile apps"
          },
          {
            "App": "[Linguist](/power-local-llm/linguister-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / open source",
            "Key difference": "Free extension with a built-in offline translator"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted, web",
            "Price / license": "Free software, paid hosted API / AGPL-3.0",
            "Key difference": "A translation server you run yourself"
          }
        ],
        "note": "Compare current terms on each page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is KISS Translator free?",
            "a": "Yes, under GPL-3.0. Cloud services you connect may bill you separately."
          },
          {
            "q": "Can I use it with Ollama?",
            "a": "Yes, through the OpenAI-compatible endpoint; the README says Ollama must allow browser requests."
          },
          {
            "q": "Is there a Safari version?",
            "a": "Not as an extension. The project lists a userscript for iOS Safari with fewer features."
          },
          {
            "q": "Who is behind it?",
            "a": "It is published on GitHub by the user fishjar; the pages we read name no company or country."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "KISS Translator is a capable, free translator for people who are willing to configure it. The point to get right is the build: only the full extension offers local AI, and an online service still receives your text. Check the assigned service before translating anything confidential."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — official site",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — features and installation",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — release files",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — updated 13 December 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — open performance report"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — commercial bilingual translator",
          "[Linguist Review](/power-local-llm/linguister-review) — offline browser translator",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — self-hosted translation server",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "KISS Translator: Local AI Needs the Full Extension",
      "description": "KISS Translator 2.2.10: free bilingual translation extension with local AI. Which builds run models on your device and where your text goes otherwise.",
      "url": "https://www.promptquorum.com/power-local-llm/kiss-translator-review",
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
        "audienceType": "People who read web pages, documents and subtitles in other languages"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "KISS Translator"
        },
        {
          "@type": "Thing",
          "name": "Translation"
        },
        {
          "@type": "Thing",
          "name": "Browser extension"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kiss-translator-review"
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
          "name": "KISS Translator Review",
          "item": "https://www.promptquorum.com/power-local-llm/kiss-translator-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: Lokale KI braucht die volle Erweiterung",
    "seoTitle": "KISS Translator: Lokale KI nur in der Vollversion",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) ist eine kostenlose Erweiterung und ein Userscript unter GPL-3.0 für zweisprachige Übersetzung von Webseiten, markiertem Text, Untertiteln und Dateien. Version 2.2.10 (19. Dezember 2026) enthält optionale Modelle auf dem Gerät. Grundlage sind Website, englische README, Datenschutzerklärung und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat KISS Translator nicht installiert oder getestet.",
    "metaDescription": "KISS Translator 2.2.10: kostenlose Erweiterung für zweisprachige Übersetzung mit lokaler KI. Welche Builds Modelle lokal ausführen und wohin Text geht.",
    "twitterDescription": "KISS Translator bietet Modelle auf dem Gerät, aber nicht im Userscript oder im Lite-Build. Was Sie installieren sollten.",
    "audience": "Für alle, die fremdsprachige Seiten, PDFs oder Videos lesen und wissen wollen, ob die Übersetzung auf dem Rechner bleiben kann.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "KISS Translator Test",
    "targetKeywords": [
      "kiss translator test",
      "kiss translator lokale ki",
      "kiss translator ollama",
      "kiss translator userscript",
      "kiss translator datenschutz",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator zeigt die Übersetzung neben dem Original und kann Modelle im Browser nutzen.** **Für lokale KI brauchen Sie die volle Erweiterung für Chrome, Edge oder Firefox, nicht das Userscript oder den Lite-Build.**",
    "quickAnswerTop": {
      "de": {
        "question": "Übersetzt KISS Translator offline?",
        "answer": "Laut [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) ja, nachdem Sie in der vollen Erweiterung ein lokales Modell geladen haben; Online-Dienste erhalten Ihren Text weiterhin.",
        "bullets": [
          "Installieren Sie die volle Erweiterung, keine -lite-Datei.",
          "Laden Sie im Model Center ein Modell und weisen Sie es einer Aufgabe zu.",
          "Prüfen Sie vor privaten Texten, welcher Dienst zugewiesen ist."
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
        "label": "Bevor Sie KISS Translator installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist KISS Translator?",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator ist eine Open-Source-Browsererweiterung, die Übersetzungen neben den Originaltext auf Webseiten, in Untertiteln und Dokumenten setzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen einen Übersetzungsdienst, und die Erweiterung ergänzt eine zweite Sprache. Der Dienst kann online sein, ein eigener Server oder ein Modell auf Ihrem Rechner."
          }
        ],
        "items": [
          "Version 2.2.10 erschien am 19. Dezember 2026; der letzte Commit im Entwicklungszweig ist vom 24. Dezember 2026.",
          "Lokale Modelle brauchen laut [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) WebGPU oder WASM und einen Download.",
          "Online-Dienste wie Google, DeepL oder OpenAI erhalten den zu übersetzenden Text.",
          "Laut Datenschutzerklärung vom 13. Dezember 2026 keine Telemetrie an den Entwickler.",
          "Lizenz GPL-3.0, kostenlos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Website, README, Datenschutzerklärung und Releases von KISS Translator, gelesen am 25. Dezember 2026. PromptQuorum hat die Erweiterung nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie KISS Translator installieren",
        "content": "**Prüfen Sie, welchen Build Sie installieren und welcher Übersetzungsdienst aktiv ist.**",
        "items": [
          "Nicht auf der Startseite: Laut [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) gibt es neue Funktionen wie lokale KI und Dateiübersetzung nur in den Erweiterungs-Builds, und die Store-Versionen können dem Entwicklungszweig hinterherhinken.",
          "Dateien mit der Endung -lite.zip enthalten die Modell-Laufzeit für das Gerät nicht.",
          "Safari wird noch nicht unterstützt; für iOS verweist das Projekt auf ein Userscript ohne die lokalen Funktionen.",
          "Tempo: Ein [offener Nutzerbericht](https://github.com/fishjar/kiss-translator/issues/710) beschreibt starkes Ruckeln beim Übersetzen von YouTube-Untertiteln.",
          "Was diese Seite ergänzt: Unterschiede der Builds, Datenfluss und Alternativen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; Store-Versionen und Funktionen ändern sich, prüfen Sie die README erneut."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "Was ist KISS Translator?",
        "content": [
          "**KISS Translator deckt zweisprachige Seitenübersetzung, Nachschlagen per Markierung oder Maus, Eingabefelder, Bilder, Bildschirmausschnitte und YouTube-Untertitel ab.** Außerdem öffnet er TXT-, Markdown-, PDF-, EPUB- und Bilddateien.",
          "Die Dienste richten Sie selbst ein: integrierte Adapter für klassische und KI-Dienste, ein OpenAI-kompatibler Ollama-Adapter, Anbieter-Plugins und Modelle auf dem Gerät."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**KISS Translator installieren Sie aus dem Add-on-Store Ihres Browsers.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "So erhalten Sie es": "[Chrome Web Store](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "Option": "Edge",
            "So erhalten Sie es": "[Edge-Add-ons](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "Option": "Firefox",
            "So erhalten Sie es": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Ein Thunderbird-Paket und ZIP-Dateien zur manuellen Installation liegen bei den GitHub-Releases. Die Userscript-Variante läuft über Tampermonkey oder Violentmonkey mit weniger Funktionen. Das Projekt ist kostenlos; angebundene Online-Dienste können nach eigenen Bedingungen abrechnen."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Die Punkte stammen aus der README; keiner wurde hier getestet.**"
        ],
        "items": [
          "**Zweisprachige Seitenübersetzung** mit reinem Übersetzungsmodus und Seitenregeln.",
          "**Lokale KI** für Text, Bilder, Spracherkennung und Sprachausgabe nach dem Modell-Download.",
          "**Dateiübersetzung** von TXT, Markdown, PDF, EPUB und Bildern; der PDF-Export stellt das Original-Layout nicht wieder her.",
          "**Zweisprachige YouTube-Untertitel** mit Satzzusammenführung und Spracherkennung.",
          "**Synchronisierung** über eigenen Speicher, standardmäßig aus und per Passphrase geschützt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) erhebt der Entwickler weder Verlauf noch Telemetrie und betreibt keine Tracking-Server.** Lokale KI läuft auf dem Gerät, ohne Inhalte zu versenden.",
          "Bei einem Online-Dienst gehen Text, Bild oder Audio aus Ihrem Browser an diesen Anbieter, auch bei automatischer Seitenübersetzung. API-Schlüssel liegen im Browserspeicher."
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
          "**Leser fremdsprachiger Seiten und Videos**, die Original und Übersetzung nebeneinander wollen.",
          "**Ollama-Nutzer**, die ihr eigenes Modell hinter die Seitenübersetzung setzen möchten.",
          "**Wer Dienste und Regeln fein steuern** will und etwas Einrichtung in Kauf nimmt."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Einrichtung.** Einen Dienst fügen und testen Sie selbst; Ollama muss Browserzugriffe erlauben.",
          "**Hardware.** Lokale Modelle hängen von Arbeitsspeicher und Grafikunterstützung ab.",
          "**Keine Safari-Erweiterung.** Sie steht als geplant in der Liste.",
          "**Nebenprojekt.** Laut README gibt es keinen festen Zeitplan; die Website ist eine einzelne, überwiegend chinesische Seite."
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
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Plattformen": "Mac, Windows, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Kommerzielle Erweiterung mit Mobil-Apps"
          },
          {
            "App": "[Linguist](/de/power-local-llm/linguister-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Open Source",
            "Wichtigster Unterschied": "Kostenlose Erweiterung mit integriertem Offline-Übersetzer"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Mac, Windows, Linux, self-hosted, web",
            "Preis / Lizenz": "Software kostenlos, gehostete API kostenpflichtig / AGPL-3.0",
            "Wichtigster Unterschied": "Ein Übersetzungsserver zum Selbstbetreiben"
          }
        ],
        "note": "Vergleichen Sie die aktuellen Bedingungen auf den jeweiligen Seiten; keine davon wurde direkt verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist KISS Translator kostenlos?",
            "a": "Ja, unter GPL-3.0. Angebundene Cloud-Dienste rechnen gegebenenfalls separat ab."
          },
          {
            "q": "Funktioniert er mit Ollama?",
            "a": "Ja, über den OpenAI-kompatiblen Endpunkt; laut README muss Ollama Anfragen aus dem Browser zulassen."
          },
          {
            "q": "Gibt es eine Safari-Version?",
            "a": "Nicht als Erweiterung. Für iOS Safari nennt das Projekt ein Userscript mit weniger Funktionen."
          },
          {
            "q": "Wer steckt dahinter?",
            "a": "Veröffentlicht wird er auf GitHub von der Person fishjar; die gelesenen Seiten nennen weder Firma noch Land."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "KISS Translator ist ein leistungsfähiger, kostenloser Übersetzer für alle, die ihn einrichten möchten. Entscheidend ist der Build: Lokale KI bietet nur die volle Erweiterung, und ein Online-Dienst erhält Ihren Text weiterhin. Prüfen Sie den zugewiesenen Dienst, bevor Sie Vertrauliches übersetzen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — offizielle Website",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — Funktionen und Installation",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — Release-Dateien",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — aktualisiert am 13. Dezember 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — offener Bericht zur Leistung"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Immersive Translate Review](/de/power-local-llm/immersive-translate-review) — kommerzieller zweisprachiger Übersetzer",
          "[Linguist Review](/de/power-local-llm/linguister-review) — Offline-Übersetzer im Browser",
          "[LibreTranslate Review](/de/power-local-llm/libretranslate-review) — selbst gehosteter Übersetzungsserver",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator : l’IA locale exige l’extension complète",
    "seoTitle": "KISS Translator : IA locale avec l’extension complète",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) est une extension et un userscript gratuits sous GPL-3.0 qui traduisent en version bilingue pages web, sélections, sous-titres et fichiers. La version 2.2.10 (19 décembre 2026) propose des modèles facultatifs sur l’appareil. Cet avis repose sur le site, le README anglais, la politique de confidentialité et les versions, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé KISS Translator.",
    "metaDescription": "KISS Translator 2.2.10 : extension de traduction bilingue gratuite avec IA locale. Quelles versions exécutent les modèles chez vous et où va le texte.",
    "twitterDescription": "KISS Translator propose des modèles sur l’appareil, mais pas en userscript ni en version Lite. Que faut-il installer ?",
    "audience": "Pour ceux qui lisent des pages, PDF ou vidéos en langue étrangère et veulent savoir si la traduction peut rester sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis KISS Translator",
    "targetKeywords": [
      "avis kiss translator",
      "kiss translator IA locale",
      "kiss translator ollama",
      "kiss translator userscript",
      "kiss translator confidentialité",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator affiche la traduction à côté de l’original et peut utiliser des modèles dans votre navigateur.** **Pour l’IA locale, il faut l’extension complète Chrome, Edge ou Firefox, pas le userscript ni la version Lite.**",
    "quickAnswerTop": {
      "fr": {
        "question": "KISS Translator traduit-il hors ligne ?",
        "answer": "Oui, après téléchargement d’un modèle local dans l’extension complète, selon le [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) ; les services en ligne reçoivent toujours votre texte.",
        "bullets": [
          "Installez l’extension complète, pas un fichier -lite.",
          "Téléchargez un modèle dans le Model Center et attribuez-le à une tâche.",
          "Vérifiez le service attribué avant de traduire un texte privé."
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
        "label": "Avant d’installer KISS Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que KISS Translator ?",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator est une extension open source qui place la traduction à côté du texte d’origine sur les pages web, les sous-titres et les documents."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un service de traduction et l’extension ajoute une seconde langue. Ce service peut être en ligne, votre propre serveur ou un modèle sur votre ordinateur."
          }
        ],
        "items": [
          "La version 2.2.10 date du 19 décembre 2026 ; le dernier commit de la branche de développement date du 24 décembre 2026.",
          "Les modèles locaux exigent WebGPU ou WASM et un téléchargement, selon le [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md).",
          "Les services en ligne comme Google, DeepL ou OpenAI reçoivent le texte traduit.",
          "Aucune télémétrie vers le développeur, selon la politique de confidentialité du 13 décembre 2026.",
          "Licence GPL-3.0, gratuit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le README, la politique de confidentialité et les versions de KISS Translator, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé l’extension."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer KISS Translator",
        "content": "**Vérifiez quelle version vous installez et quel service de traduction est actif.**",
        "items": [
          "Absent de la page d’accueil : selon le [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md), l’IA locale et la traduction de fichiers n’existent que dans les extensions, et les versions des boutiques peuvent arriver après la branche de développement.",
          "Les fichiers terminant par -lite.zip n’incluent pas le moteur des modèles sur l’appareil.",
          "Safari n’est pas encore pris en charge ; sur iOS, le projet propose un userscript sans les fonctions locales.",
          "Performances : un [signalement ouvert](https://github.com/fishjar/kiss-translator/issues/710) décrit de fortes saccades lors de la traduction de sous-titres YouTube.",
          "Ce que cette page apporte : les différences entre versions, le flux des données et les alternatives au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; les versions des boutiques évoluent, relisez le README."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "Qu’est-ce que KISS Translator ?",
        "content": [
          "**KISS Translator gère la traduction bilingue de pages, la consultation par sélection ou survol, les champs de saisie, les images, les captures et les sous-titres YouTube.** Il ouvre aussi des fichiers TXT, Markdown, PDF, EPUB et images.",
          "Vous configurez les services : connecteurs intégrés pour services classiques et IA, connecteur Ollama compatible OpenAI, extensions de fournisseurs et modèles sur l’appareil."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le télécharger",
        "content": [
          "**Installez KISS Translator depuis la boutique d’extensions de votre navigateur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "Comment l’obtenir": "[Chrome Web Store](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "Option": "Edge",
            "Comment l’obtenir": "[Modules Edge](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "Option": "Firefox",
            "Comment l’obtenir": "[Modules Firefox](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "Option": "Site officiel",
            "Comment l’obtenir": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Un paquet Thunderbird et des archives ZIP sont proposés dans les versions GitHub. La version userscript fonctionne avec Tampermonkey ou Violentmonkey, avec moins de fonctions. Le projet est gratuit ; les services en ligne connectés peuvent facturer selon leurs propres conditions."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Traduction bilingue des pages**, mode traduction seule et règles par site.",
          "**IA locale** pour le texte, les images, la reconnaissance vocale et la synthèse, après téléchargement des modèles.",
          "**Traduction de fichiers** TXT, Markdown, PDF, EPUB et images ; l’export PDF ne restaure pas la mise en page d’origine.",
          "**Sous-titres YouTube bilingues** avec regroupement des phrases et transcription.",
          "**Synchronisation** via votre propre stockage, désactivée par défaut et protégée par une phrase secrète."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**D’après la [politique de confidentialité](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md), le développeur ne collecte ni historique ni télémétrie et n’exploite aucun serveur de suivi.** L’IA locale s’exécute sur l’appareil sans envoyer vos contenus.",
          "Avec un service en ligne, texte, image ou audio partent de votre navigateur vers ce fournisseur, y compris en traduction automatique. Les clés d’API restent dans le stockage du navigateur."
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
          "**Les lecteurs de sites et vidéos étrangers** qui veulent original et traduction côte à côte.",
          "**Les utilisateurs d’Ollama** qui veulent leur propre modèle derrière la traduction.",
          "**Ceux qui aiment régler** services et règles et acceptent un peu de configuration."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "**Configuration.** Vous ajoutez et testez un service vous-même ; Ollama doit autoriser le navigateur.",
          "**Matériel.** Les modèles locaux dépendent de la mémoire et du graphisme de votre ordinateur.",
          "**Pas d’extension Safari.** Elle est annoncée comme prévue.",
          "**Projet annexe.** Le README indique l’absence de calendrier strict ; le site tient sur une page, surtout en chinois."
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
            "Plateformes": "Mac, Windows, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Extension commerciale avec applications mobiles"
          },
          {
            "Application": "[Linguist](/fr/power-local-llm/linguister-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / open source",
            "Différence principale": "Extension gratuite avec traducteur hors ligne intégré"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Mac, Windows, Linux, self-hosted, web",
            "Prix / licence": "Logiciel gratuit, API hébergée payante / AGPL-3.0",
            "Différence principale": "Un serveur de traduction à héberger vous-même"
          }
        ],
        "note": "Comparez les conditions actuelles sur chaque page ; aucun de ces outils n’a été comparé côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "KISS Translator est-il gratuit ?",
            "a": "Oui, sous GPL-3.0. Les services en ligne connectés peuvent facturer séparément."
          },
          {
            "q": "Fonctionne-t-il avec Ollama ?",
            "a": "Oui, via le point d’accès compatible OpenAI ; selon le README, Ollama doit accepter les requêtes du navigateur."
          },
          {
            "q": "Existe-t-il une version Safari ?",
            "a": "Pas sous forme d’extension. Le projet propose un userscript pour iOS Safari, avec moins de fonctions."
          },
          {
            "q": "Qui est derrière ?",
            "a": "Il est publié sur GitHub par l’utilisateur fishjar ; les pages consultées ne citent ni entreprise ni pays."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "KISS Translator est un traducteur gratuit et puissant pour qui accepte de le configurer. Le point clé est la version : seule l’extension complète propose l’IA locale, et un service en ligne reçoit toujours votre texte. Vérifiez le service attribué avant de traduire un contenu confidentiel."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — site officiel",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — fonctions et installation",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — fichiers de la version",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — mise à jour le 13 décembre 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — signalement ouvert sur les performances"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Immersive Translate Review](/fr/power-local-llm/immersive-translate-review) — traducteur bilingue commercial",
          "[Linguist Review](/fr/power-local-llm/linguister-review) — traducteur hors ligne dans le navigateur",
          "[LibreTranslate Review](/fr/power-local-llm/libretranslate-review) — serveur de traduction auto-hébergé",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: la IA local exige la extensión completa",
    "seoTitle": "KISS Translator: IA local con la extensión completa",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) es una extensión y un userscript gratuitos con licencia GPL-3.0 que traducen en formato bilingüe páginas web, texto seleccionado, subtítulos y archivos. La versión 2.2.10 (19 de diciembre de 2026) incluye modelos opcionales en el dispositivo. Este análisis se basa en la web, el README en inglés, la política de privacidad y las versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado KISS Translator.",
    "metaDescription": "KISS Translator 2.2.10: extensión de traducción bilingüe gratis con IA local. Qué compilaciones ejecutan modelos en tu equipo y a dónde va el texto.",
    "twitterDescription": "KISS Translator ofrece modelos en el equipo, pero no en el userscript ni en la versión Lite. Qué instalar.",
    "audience": "Para quien lee páginas, PDF o vídeos en otros idiomas y quiere saber si la traducción puede quedarse en su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis KISS Translator",
    "targetKeywords": [
      "kiss translator análisis",
      "kiss translator IA local",
      "kiss translator ollama",
      "kiss translator userscript",
      "kiss translator privacidad",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator muestra la traducción junto al original y puede usar modelos en tu navegador.** **Para la IA local necesitas la extensión completa de Chrome, Edge o Firefox, no el userscript ni la versión Lite.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿KISS Translator traduce sin conexión?",
        "answer": "Sí, tras descargar un modelo local en la extensión completa, según el [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md); los servicios en línea siguen recibiendo tu texto.",
        "bullets": [
          "Instala la extensión completa, no un archivo -lite.",
          "Descarga un modelo en el Model Center y asígnalo a una tarea.",
          "Comprueba qué servicio está asignado antes de traducir textos privados."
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
        "label": "Antes de instalar KISS Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es KISS Translator?",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator es una extensión de código abierto que coloca la traducción junto al texto original en páginas web, subtítulos y documentos."
          },
          {
            "type": "plain-terms",
            "text": "Eliges un servicio de traducción y la extensión añade un segundo idioma. El servicio puede ser en línea, tu propio servidor o un modelo en tu equipo."
          }
        ],
        "items": [
          "La versión 2.2.10 salió el 19 de diciembre de 2026; el último commit de la rama de desarrollo es del 24 de diciembre de 2026.",
          "Los modelos locales necesitan WebGPU o WASM y una descarga, según el [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md).",
          "Servicios en línea como Google, DeepL u OpenAI reciben el texto que traduces.",
          "Sin telemetría hacia el desarrollador, según la política de privacidad del 13 de diciembre de 2026.",
          "Licencia GPL-3.0, gratis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el README, la política de privacidad y las versiones de KISS Translator leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado la extensión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar KISS Translator",
        "content": "**Comprueba qué compilación instalas y qué servicio de traducción está activo.**",
        "items": [
          "No está en la portada: según el [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md), la IA local y la traducción de archivos solo están en las extensiones, y las versiones de las tiendas pueden llegar después de la rama de desarrollo.",
          "Los archivos terminados en -lite.zip no incluyen el motor de modelos en el dispositivo.",
          "Safari aún no es compatible; en iOS el proyecto remite a un userscript sin las funciones locales.",
          "Rendimiento: un [informe de usuario abierto](https://github.com/fishjar/kiss-translator/issues/710) describe mucha lentitud al traducir subtítulos de YouTube.",
          "Qué añade esta página: diferencias entre compilaciones, flujo de datos y alternativas en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; las tiendas y funciones cambian, así que revisa el README."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "¿Qué es KISS Translator?",
        "content": [
          "**KISS Translator ofrece traducción bilingüe de páginas, consulta por selección o al pasar el ratón, campos de texto, imágenes, capturas y subtítulos de YouTube.** También abre archivos TXT, Markdown, PDF, EPUB e imágenes.",
          "Los servicios los configuras tú: conectores para servicios clásicos y de IA, un conector de Ollama compatible con OpenAI, complementos de proveedores y modelos en el dispositivo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Instala KISS Translator desde la tienda de complementos de tu navegador.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Chrome",
            "Cómo conseguirlo": "[Chrome Web Store](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "Opción": "Edge",
            "Cómo conseguirlo": "[Complementos de Edge](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "Opción": "Firefox",
            "Cómo conseguirlo": "[Complementos de Firefox](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "Opción": "Web oficial",
            "Cómo conseguirlo": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Hay un paquete para Thunderbird y archivos ZIP en las versiones de GitHub. La variante userscript funciona con Tampermonkey o Violentmonkey y tiene menos funciones. El proyecto es gratuito; los servicios en línea que conectes pueden cobrar según sus condiciones."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos salen del README; ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Traducción bilingüe de páginas** con modo solo traducción y reglas por sitio.",
          "**IA local** para texto, imágenes, reconocimiento y síntesis de voz tras descargar modelos.",
          "**Traducción de archivos** TXT, Markdown, PDF, EPUB e imágenes; la exportación a PDF no recupera el diseño original.",
          "**Subtítulos bilingües de YouTube** con unión de frases y transcripción.",
          "**Sincronización** con tu propio almacenamiento, desactivada por defecto y protegida con frase de paso."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md), el desarrollador no recoge historial ni telemetría ni tiene servidores de seguimiento.** La IA local se ejecuta en el dispositivo sin enviar tu contenido.",
          "Con un servicio en línea, el texto, la imagen o el audio salen de tu navegador hacia ese proveedor, también con la traducción automática. Las claves API se guardan en el navegador."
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
          "**Lectores de webs y vídeos en otros idiomas** que quieren original y traducción juntos.",
          "**Usuarios de Ollama** que quieren su propio modelo detrás de la traducción.",
          "**Quien disfruta ajustando** servicios y reglas y acepta configurar algo."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Configuración.** Añades y pruebas un servicio tú mismo; Ollama debe permitir el acceso del navegador.",
          "**Equipo.** Los modelos locales dependen de la memoria y la gráfica de tu ordenador.",
          "**Sin extensión para Safari.** Figura como prevista.",
          "**Proyecto secundario.** El README dice que no hay calendario fijo; la web es una sola página, casi toda en chino."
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
            "Aplicación": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Plataformas": "Mac, Windows, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Extensión comercial con apps móviles"
          },
          {
            "Aplicación": "[Linguist](/es/power-local-llm/linguister-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / código abierto",
            "Diferencia principal": "Extensión gratuita con traductor sin conexión"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted, web",
            "Precio / licencia": "Software gratis, API alojada de pago / AGPL-3.0",
            "Diferencia principal": "Un servidor de traducción que alojas tú"
          }
        ],
        "note": "Compara las condiciones actuales en cada página; no se han probado una junto a otra."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿KISS Translator es gratis?",
            "a": "Sí, con licencia GPL-3.0. Los servicios en la nube que conectes pueden cobrar aparte."
          },
          {
            "q": "¿Funciona con Ollama?",
            "a": "Sí, mediante el acceso compatible con OpenAI; según el README, Ollama debe permitir las peticiones del navegador."
          },
          {
            "q": "¿Hay versión para Safari?",
            "a": "No como extensión. El proyecto ofrece un userscript para Safari en iOS, con menos funciones."
          },
          {
            "q": "¿Quién está detrás?",
            "a": "Lo publica en GitHub el usuario fishjar; las páginas leídas no citan empresa ni país."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "KISS Translator es un traductor gratuito y capaz para quien acepta configurarlo. Lo decisivo es la compilación: solo la extensión completa ofrece IA local, y un servicio en línea sigue recibiendo tu texto. Revisa el servicio asignado antes de traducir algo confidencial."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — web oficial",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — funciones e instalación",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — archivos de la versión",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — actualizada el 13 de diciembre de 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — informe abierto sobre rendimiento"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Immersive Translate Review](/es/power-local-llm/immersive-translate-review) — traductor bilingüe comercial",
          "[Linguist Review](/es/power-local-llm/linguister-review) — traductor sin conexión en el navegador",
          "[LibreTranslate Review](/es/power-local-llm/libretranslate-review) — servidor de traducción autoalojado",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: a IA local exige a extensão completa",
    "seoTitle": "KISS Translator: IA local só com a extensão completa",
    "intro": "O [KISS Translator](https://kiss-translator.rayjar.com) é uma extensão e um userscript gratuitos sob GPL-3.0 que fazem tradução bilíngue de páginas, texto selecionado, legendas e arquivos. A versão 2.2.10 (19 de dezembro de 2026) traz modelos opcionais no aparelho. Esta análise se baseia no site, no README em inglês, na política de privacidade e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o KISS Translator.",
    "metaDescription": "KISS Translator 2.2.10: extensão grátis de tradução bilíngue com IA local. Quais versões rodam modelos no seu computador e para onde vai o texto.",
    "twitterDescription": "O KISS Translator tem modelos no aparelho, mas não no userscript nem na versão Lite. O que instalar.",
    "audience": "Para quem lê páginas, PDFs ou vídeos em outros idiomas e quer saber se a tradução pode ficar no computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise KISS Translator",
    "targetKeywords": [
      "kiss translator análise",
      "kiss translator IA local",
      "kiss translator ollama",
      "kiss translator userscript",
      "kiss translator privacidade",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**O KISS Translator mostra a tradução ao lado do original e pode usar modelos no navegador.** **Para IA local, é preciso a extensão completa do Chrome, Edge ou Firefox, não o userscript nem a versão Lite.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O KISS Translator traduz offline?",
        "answer": "Sim, depois de baixar um modelo local na extensão completa, segundo o [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md); serviços online continuam recebendo seu texto.",
        "bullets": [
          "Instale a extensão completa, não um arquivo -lite.",
          "Baixe um modelo no Model Center e atribua-o a uma tarefa.",
          "Confira o serviço atribuído antes de traduzir textos privados."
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
        "label": "Antes de instalar o KISS Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o KISS Translator?",
        "anchor": "what-is-kiss-translator"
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
            "text": "O KISS Translator é uma extensão de código aberto que coloca a tradução ao lado do texto original em páginas, legendas e documentos."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um serviço de tradução e a extensão acrescenta um segundo idioma. O serviço pode ser online, seu próprio servidor ou um modelo no computador."
          }
        ],
        "items": [
          "A versão 2.2.10 saiu em 19 de dezembro de 2026; o commit mais recente do ramo de desenvolvimento é de 24 de dezembro de 2026.",
          "Modelos locais exigem WebGPU ou WASM e um download, segundo o [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md).",
          "Serviços online como Google, DeepL ou OpenAI recebem o texto traduzido.",
          "Sem telemetria para o desenvolvedor, segundo a política de privacidade de 13 de dezembro de 2026.",
          "Licença GPL-3.0, gratuito."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no README, na política de privacidade e nas versões do KISS Translator, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou a extensão."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o KISS Translator",
        "content": "**Confira qual versão você instala e qual serviço de tradução está ativo.**",
        "items": [
          "Não está na página inicial: segundo o [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md), a IA local e a tradução de arquivos só existem nas extensões, e as versões das lojas podem chegar depois do ramo de desenvolvimento.",
          "Arquivos terminados em -lite.zip não incluem o motor de modelos no aparelho.",
          "O Safari ainda não é aceito; no iOS o projeto indica um userscript sem os recursos locais.",
          "Desempenho: um [relato em aberto](https://github.com/fishjar/kiss-translator/issues/710) descreve muita lentidão ao traduzir legendas do YouTube.",
          "O que esta página acrescenta: diferenças entre versões, fluxo de dados e alternativas num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; lojas e recursos mudam, então confira o README."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "O que é o KISS Translator?",
        "content": [
          "**O KISS Translator faz tradução bilíngue de páginas, consulta por seleção ou ao passar o mouse, campos de texto, imagens, capturas e legendas do YouTube.** Também abre arquivos TXT, Markdown, PDF, EPUB e imagens.",
          "Os serviços são configurados por você: conectores para serviços clássicos e de IA, um conector Ollama compatível com OpenAI, plugins de provedores e modelos no aparelho."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale o KISS Translator pela loja de extensões do navegador.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Chrome",
            "Como obter": "[Chrome Web Store](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "Opção": "Edge",
            "Como obter": "[Complementos do Edge](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "Opção": "Firefox",
            "Como obter": "[Complementos do Firefox](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Há um pacote para Thunderbird e arquivos ZIP nas versões do GitHub. A variante userscript roda no Tampermonkey ou Violentmonkey, com menos recursos. O projeto é gratuito; serviços online conectados podem cobrar conforme os próprios termos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens vêm do README; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Tradução bilíngue de páginas**, modo só tradução e regras por site.",
          "**IA local** para texto, imagens, reconhecimento e síntese de voz após baixar os modelos.",
          "**Tradução de arquivos** TXT, Markdown, PDF, EPUB e imagens; a exportação em PDF não recupera o layout original.",
          "**Legendas bilíngues no YouTube** com junção de frases e transcrição.",
          "**Sincronização** pelo seu armazenamento, desligada por padrão e protegida por frase secreta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md), o desenvolvedor não coleta histórico nem telemetria e não mantém servidores de rastreamento.** A IA local roda no aparelho sem enviar seu conteúdo.",
          "Com um serviço online, texto, imagem ou áudio saem do navegador para esse provedor, inclusive na tradução automática. As chaves de API ficam no navegador."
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
          "**Leitores de sites e vídeos em outros idiomas** que querem original e tradução juntos.",
          "**Usuários de Ollama** que querem o próprio modelo por trás da tradução.",
          "**Quem gosta de ajustar** serviços e regras e aceita configurar um pouco."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Configuração.** Você adiciona e testa um serviço; o Ollama precisa permitir o acesso do navegador.",
          "**Equipamento.** Modelos locais dependem da memória e da placa de vídeo do computador.",
          "**Sem extensão para Safari.** Ela aparece como planejada.",
          "**Projeto paralelo.** O README diz que não há prazo fixo; o site é uma única página, quase toda em chinês."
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
            "Aplicativo": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Plataformas": "Mac, Windows, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Extensão comercial com apps móveis"
          },
          {
            "Aplicativo": "[Linguist](/pt/power-local-llm/linguister-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / código aberto",
            "Principal diferença": "Extensão gratuita com tradutor offline embutido"
          },
          {
            "Aplicativo": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted, web",
            "Preço / licença": "Software gratuito, API hospedada paga / AGPL-3.0",
            "Principal diferença": "Um servidor de tradução que você mesmo hospeda"
          }
        ],
        "note": "Compare as condições atuais em cada página; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O KISS Translator é gratuito?",
            "a": "Sim, sob GPL-3.0. Serviços na nuvem conectados podem cobrar à parte."
          },
          {
            "q": "Funciona com Ollama?",
            "a": "Sim, pelo acesso compatível com OpenAI; segundo o README, o Ollama precisa aceitar pedidos do navegador."
          },
          {
            "q": "Existe versão para Safari?",
            "a": "Não como extensão. O projeto oferece um userscript para o Safari no iOS, com menos recursos."
          },
          {
            "q": "Quem está por trás?",
            "a": "É publicado no GitHub pelo usuário fishjar; as páginas lidas não citam empresa nem país."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O KISS Translator é um tradutor gratuito e capaz para quem aceita configurá-lo. O ponto decisivo é a versão: só a extensão completa oferece IA local, e um serviço online continua recebendo seu texto. Confira o serviço atribuído antes de traduzir algo confidencial."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — site oficial",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — recursos e instalação",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — arquivos da versão",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — atualizada em 13 de dezembro de 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — relato em aberto sobre desempenho"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Immersive Translate Review](/pt/power-local-llm/immersive-translate-review) — tradutor bilíngue comercial",
          "[Linguist Review](/pt/power-local-llm/linguister-review) — tradutor offline no navegador",
          "[LibreTranslate Review](/pt/power-local-llm/libretranslate-review) — servidor de tradução auto-hospedado",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator：ローカルAIには完全版拡張機能が必要",
    "seoTitle": "KISS Translator｜ローカルAIは完全版が必要",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com)は、Webページ、選択テキスト、字幕、ファイルを対訳表示する無料の拡張機能／ユーザースクリプト（GPL-3.0）です。2.2.10（2026年12月19日）は端末内モデルにも対応します。公式サイト、英語版README、プライバシーポリシー、リリースを2026年12月25日に確認しました。PromptQuorumはKISS Translatorをインストールもテストもしていません。",
    "metaDescription": "KISS Translator 2.2.10はローカルAI対応の無料対訳翻訳拡張機能。端末内でモデルを動かせる版と、テキストの送り先を整理しました。",
    "twitterDescription": "KISS Translatorの端末内モデルは、ユーザースクリプト版とLite版では使えません。",
    "audience": "外国語のページやPDF、動画を読み、翻訳を手元のパソコンで完結できるか知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "KISS Translator レビュー",
    "targetKeywords": [
      "kiss translator レビュー",
      "kiss translator ローカルAI",
      "kiss translator ollama",
      "kiss translator ユーザースクリプト",
      "kiss translator プライバシー",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translatorは原文の横に訳文を表示し、ブラウザ内のモデルも使えます。** **ローカルAIには、Chrome、Edge、Firefoxの完全版拡張機能が必要です。ユーザースクリプトやLite版では使えません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "KISS Translatorはオフラインで翻訳できますか？",
        "answer": "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)によると、完全版でローカルモデルをダウンロードすれば可能です。オンラインサービスを使う場合はテキストが送信されます。",
        "bullets": [
          "-liteではなく完全版を入れる。",
          "Model Centerでモデルを取得し、用途に割り当てる。",
          "私的な文章を訳す前に、割り当てたサービスを確認する。"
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
        "label": "KISS Translatorをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "KISS Translatorとは",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translatorは、Webページ、字幕、文書で原文の横に訳文を表示するオープンソースの拡張機能です。"
          },
          {
            "type": "plain-terms",
            "text": "翻訳サービスを選ぶと二つ目の言語が追加されます。サービスはオンライン、自分のサーバー、端末内のモデルから選べます。"
          }
        ],
        "items": [
          "2.2.10は2026年12月19日公開。開発ブランチの最新コミットは2026年12月24日です。",
          "ローカルモデルにはWebGPUかWASMとダウンロードが必要（[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)）。",
          "Google、DeepL、OpenAIなどのオンラインサービスには訳す文が送られます。",
          "2026年12月13日付のポリシーによると、開発者へのテレメトリはありません。",
          "ライセンスはGPL-3.0で無料です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "KISS Translatorの公式サイト、README、プライバシーポリシー、リリースを2026年12月25日に確認した内容です。インストールやテストはしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "KISS Translatorをインストールする前に",
        "content": "**どの版を入れるか、どの翻訳サービスが有効かを確認しましょう。**",
        "items": [
          "トップページにない点：[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)によると、ローカルAIやファイル翻訳は拡張機能版のみで、ストア版は開発ブランチより遅れる場合があります。",
          "-lite.zipで終わる配布物には端末内モデルの実行環境がありません。",
          "Safariは未対応です。iOSではユーザースクリプトが案内されますが、ローカル機能はありません。",
          "動作：YouTube字幕の翻訳で非常に重くなるという[未解決の報告](https://github.com/fishjar/kiss-translator/issues/710)があります。",
          "本ページの役割：版の違い、データの流れ、代替ソフトをまとめています。"
        ],
        "note": "2026年12月25日確認。ストア版や機能は変わるためREADMEを再確認してください。"
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "KISS Translatorとは",
        "content": [
          "**KISS Translatorはページの対訳表示、選択やマウスオーバーでの検索、入力欄、画像やスクリーンショット、YouTube字幕の翻訳に対応します。** TXT、Markdown、PDF、EPUB、画像ファイルも開けます。",
          "サービスは自分で設定します。従来型やAIサービス向けの内蔵接続、OpenAI互換のOllama接続、プロバイダープラグイン、端末内モデルがあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**KISS Translatorはブラウザの拡張機能ストアから入れます。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Chrome",
            "入手先・内容": "[Chromeウェブストア](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "項目": "Edge",
            "入手先・内容": "[Edgeアドオン](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "項目": "Firefox",
            "入手先・内容": "[Firefoxアドオン](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Thunderbird用パッケージと手動導入用ZIPはGitHubのリリースにあります。ユーザースクリプト版はTampermonkeyやViolentmonkeyで動き、機能は少なめです。本体は無料ですが、接続するオンラインサービスは各社の条件で課金される場合があります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEに基づくもので、当サイトでは未検証です。**"
        ],
        "items": [
          "**ページの対訳表示。** 訳文のみ表示やサイト別ルールも。",
          "**ローカルAI。** モデル取得後、テキスト、画像、音声認識、音声合成。",
          "**ファイル翻訳。** TXT、Markdown、PDF、EPUB、画像。PDF出力は元のレイアウトを復元しません。",
          "**YouTubeの対訳字幕。** 文の結合と音声の文字起こし。",
          "**同期。** 自分の保存先を使い、初期状態はオフでパスフレーズで保護。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)によると、開発者は閲覧履歴やテレメトリを収集せず、追跡用サーバーもありません。** ローカルAIは内容を外に送らず端末内で実行します。",
          "オンラインサービスを使うと、テキストや画像、音声がブラウザからその事業者へ送られます（自動翻訳時も同様）。APIキーはブラウザに保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクトの説明です。通信内容は検査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**外国語のサイトや動画を読み**、原文と訳文を並べて見たい方。",
          "**Ollamaの利用者**で、自分のモデルで翻訳したい方。",
          "**サービスやルールを細かく調整したく**、設定の手間を受け入れられる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "**設定。** サービスは自分で追加して確認します。Ollamaはブラウザからのアクセス許可が必要です。",
          "**ハードウェア。** ローカルモデルはメモリやGPU対応に左右されます。",
          "**Safari拡張なし。** 予定として記載されています。",
          "**個人の副業プロジェクト。** READMEに明確な期限はありません。公式サイトは中国語中心の1ページです。"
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
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "Mac, Windows, iOS, Android",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "モバイルアプリもある商用拡張"
          },
          {
            "アプリ": "[Linguist](/ja/power-local-llm/linguister-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／オープンソース",
            "主な違い": "オフライン翻訳を内蔵した無料拡張"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "Mac, Windows, Linux, self-hosted, web",
            "価格／ライセンス": "ソフトは無料、ホスト版APIは有料／AGPL-3.0",
            "主な違い": "自分で運用する翻訳サーバー"
          }
        ],
        "note": "最新の条件は各ページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "KISS Translatorは無料ですか？",
            "a": "はい、GPL-3.0です。接続するクラウドサービスは別に課金される場合があります。"
          },
          {
            "q": "日本語の説明はありますか？",
            "a": "日本語版README（README.ja.md）があります。画面の日本語の完成度は確認していません。"
          },
          {
            "q": "Ollamaで使えますか？",
            "a": "OpenAI互換の接続先で使えます。READMEはOllama側でブラウザからの要求を許可するよう案内しています。"
          },
          {
            "q": "Safari版はありますか？",
            "a": "拡張機能はありません。iOSのSafari向けに機能の少ないユーザースクリプトが案内されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総合評価",
        "content": "KISS Translatorは、設定を厭わない人には高機能で無料の翻訳ツールです。大事なのは版の選択で、ローカルAIは完全版拡張機能のみ、オンラインサービスを使えば文章は送信されます。機密の内容を訳す前に割り当て先を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — 公式サイト",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — 機能と導入方法",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — 配布ファイル",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — 2026年12月13日更新",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — 性能に関する未解決の報告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immersive Translate Review](/ja/power-local-llm/immersive-translate-review) — 商用の対訳翻訳ツール",
          "[Linguist Review](/ja/power-local-llm/linguister-review) — ブラウザ内のオフライン翻訳",
          "[LibreTranslate Review](/ja/power-local-llm/libretranslate-review) — 自前で運用する翻訳サーバー",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator：本地 AI 需要完整版扩展",
    "seoTitle": "KISS Translator：本地 AI 需要安装完整版扩展",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) 是 GPL-3.0 的免费双语对照翻译扩展与油猴脚本，可翻译网页、划选文字、字幕和文件。2.2.10（2026 年 12 月 19 日）支持可选的端侧模型。本文依据官网、英文 README、隐私政策和发布版本（2026 年 12 月 25 日查阅）；PromptQuorum 未安装或测试过 KISS Translator。",
    "metaDescription": "KISS Translator 2.2.10 是支持本地 AI 的免费双语翻译扩展。本文说明哪些版本能在本机运行模型，以及其他情况下文本会发往何处。",
    "twitterDescription": "KISS Translator 的端侧模型在油猴脚本和 Lite 版本中不可用。",
    "audience": "适合阅读外语网页、PDF 或视频，并想知道翻译能否留在本机的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "KISS Translator 评测",
    "targetKeywords": [
      "kiss translator 评测",
      "kiss translator 本地AI",
      "kiss translator ollama",
      "kiss translator 油猴脚本",
      "kiss translator 隐私",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator 在原文旁显示译文，也能调用浏览器内的模型。** **使用本地 AI 需要 Chrome、Edge 或 Firefox 的完整版扩展，油猴脚本和 Lite 版不行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "KISS Translator 能离线翻译吗？",
        "answer": "据 [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)，在完整版扩展中下载本地模型后可以；使用在线服务时文本仍会发给服务商。",
        "bullets": [
          "安装完整版扩展，不要选 -lite 文件。",
          "在 Model Center 下载模型并分配给任务。",
          "翻译私密内容前检查当前分配的服务。"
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
        "label": "安装 KISS Translator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "KISS Translator 是什么？",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator 是开源浏览器扩展，在网页、字幕和文档中把译文放在原文旁边。"
          },
          {
            "type": "plain-terms",
            "text": "你选择翻译服务，扩展加上第二种语言。服务可以是在线的、自建服务器，或本机上的模型。"
          }
        ],
        "items": [
          "2.2.10 于 2026 年 12 月 19 日发布；开发分支最新提交为 2026 年 12 月 24 日。",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) 称本地模型需要 WebGPU 或 WASM 以及下载。",
          "Google、DeepL、OpenAI 等在线服务会收到待译文本。",
          "2026 年 12 月 13 日的隐私政策称不向开发者发送遥测。",
          "GPL-3.0 许可证，免费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 KISS Translator 官网、README、隐私政策和发布版本（2026 年 12 月 25 日查阅）。PromptQuorum 未安装或测试该扩展。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 KISS Translator 之前",
        "content": "**请确认你安装的是哪个版本、启用了哪个翻译服务。**",
        "items": [
          "首页没有写：[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) 称本地 AI 和文件翻译仅限扩展版本，商店版本可能晚于开发分支。",
          "以 -lite.zip 结尾的文件不含端侧模型运行环境。",
          "尚不支持 Safari；iOS 上项目提供的是不含本地功能的油猴脚本。",
          "性能：一条[未关闭的用户报告](https://github.com/fishjar/kiss-translator/issues/710)称翻译 YouTube 字幕时电脑非常卡顿。",
          "本页补充：版本差异、数据流向和替代方案集中呈现。"
        ],
        "note": "查阅日期 2026 年 12 月 25 日；商店版本和功能会变化，请再看 README。"
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "KISS Translator 是什么？",
        "content": [
          "**KISS Translator 支持网页双语翻译、划词与悬停查询、输入框翻译、图片与截图翻译以及 YouTube 字幕。** 还能打开 TXT、Markdown、PDF、EPUB 和图片文件。",
          "服务由你自己配置：内置传统和 AI 服务接口、兼容 OpenAI 的 Ollama 接口、服务插件和端侧模型。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**请从浏览器的扩展商店安装 KISS Translator。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Chrome",
            "获取方式": "[Chrome 应用商店](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "项目": "Edge",
            "获取方式": "[Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "项目": "Firefox",
            "获取方式": "[Firefox 附加组件](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "项目": "官方网站",
            "获取方式": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "项目": "源代码",
            "获取方式": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "GitHub 发布页提供 Thunderbird 安装包和手动安装用 ZIP。油猴脚本版通过 Tampermonkey 或 Violentmonkey 运行，功能较少。项目本身免费，接入的在线服务可能按其条款收费。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README，本站均未测试。**"
        ],
        "items": [
          "**网页双语翻译**，支持仅译文模式和站点规则。",
          "**本地 AI**：下载模型后处理文本、图片、语音识别和语音合成。",
          "**文件翻译**：TXT、Markdown、PDF、EPUB 和图片；PDF 导出不还原原版式。",
          "**YouTube 双语字幕**：合并断句并支持语音转写。",
          "**同步**：使用你自己的存储，默认关闭，需密码短语保护。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[隐私政策](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)，开发者不收集浏览记录或遥测，也不运行追踪服务器。** 本地 AI 在设备上运行，不外发内容。",
          "使用在线服务时，文本、图片或音频会从浏览器发给该服务商，自动翻译网页时也一样。API 密钥保存在浏览器中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**阅读外语网站和视频**、想原文译文对照的人。",
          "**Ollama 用户**，希望用自己的模型做网页翻译。",
          "**喜欢细调服务和规则**、接受一些配置工作的人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未确认事项",
        "items": [
          "**配置。** 需自行添加并测试服务；Ollama 要允许浏览器访问。",
          "**硬件。** 本地模型受内存和图形支持限制。",
          "**没有 Safari 扩展。** 项目将其列为计划中。",
          "**业余项目。** README 称没有固定时间表；官网是一页以中文为主的页面。"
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
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "平台": "Mac, Windows, iOS, Android",
            "价格／许可证": "免费增值 / 闭源",
            "主要区别": "带手机应用的商业扩展"
          },
          {
            "应用": "[Linguist](/zh/power-local-llm/linguister-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / 开源",
            "主要区别": "内置离线翻译器的免费扩展"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "Mac, Windows, Linux, self-hosted, web",
            "价格／许可证": "软件免费，托管 API 收费 / AGPL-3.0",
            "主要区别": "自己部署的翻译服务器"
          }
        ],
        "note": "请到各页面核对当前条款；这些工具未做过并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "KISS Translator 免费吗？",
            "a": "是的，GPL-3.0。接入的云服务可能另行收费。"
          },
          {
            "q": "能配合 Ollama 使用吗？",
            "a": "可以，通过兼容 OpenAI 的接口；README 提示需让 Ollama 接受来自浏览器的请求。"
          },
          {
            "q": "有 Safari 版吗？",
            "a": "没有扩展版。项目为 iOS Safari 提供功能较少的油猴脚本。"
          },
          {
            "q": "开发者是谁？",
            "a": "由 GitHub 用户 fishjar 发布；查阅的页面没有写公司或国家。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对愿意动手配置的人来说，KISS Translator 是功能丰富的免费翻译工具。关键是选对版本：只有完整版扩展提供本地 AI，使用在线服务时文本仍会外发。翻译机密内容前请先确认所分配的服务。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — 官网",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — 功能与安装",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — 发布文件",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — 2026 年 12 月 13 日更新",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — 未关闭的性能报告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immersive Translate Review](/zh/power-local-llm/immersive-translate-review) — 商业双语翻译扩展",
          "[Linguist Review](/zh/power-local-llm/linguister-review) — 浏览器内离线翻译",
          "[LibreTranslate Review](/zh/power-local-llm/libretranslate-review) — 自托管翻译服务器",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: الذكاء المحلي يتطلب الإضافة الكاملة",
    "seoTitle": "KISS Translator: الذكاء المحلي يتطلب الإضافة الكاملة",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com) إضافة متصفح وسكربت مجانيان برخصة GPL-3.0 لترجمة ثنائية اللغة لصفحات الويب والنص المحدد والترجمات المرئية والملفات. يدعم الإصدار 2.2.10 (19 ديسمبر 2026) نماذج اختيارية على الجهاز. تستند المراجعة إلى الموقع وملف README الإنجليزي وسياسة الخصوصية والإصدارات، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق KISS Translator ولم تختبره.",
    "metaDescription": "KISS Translator 2.2.10 إضافة ترجمة ثنائية مجانية بذكاء محلي: أي النسخ تشغّل النماذج على جهازك وأين يذهب النص في غيرها.",
    "twitterDescription": "نماذج KISS Translator على الجهاز غير متاحة في السكربت ولا في نسخة Lite.",
    "audience": "لمن يقرأ صفحات أو ملفات PDF أو فيديوهات بلغة أخرى ويريد معرفة ما إذا كانت الترجمة تبقى على حاسوبه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة KISS Translator",
    "targetKeywords": [
      "مراجعة kiss translator",
      "kiss translator ذكاء محلي",
      "kiss translator ollama",
      "سكربت kiss translator",
      "خصوصية kiss translator",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**يعرض KISS Translator الترجمة بجانب الأصل ويمكنه استخدام نماذج داخل المتصفح.** **للذكاء المحلي تحتاج الإضافة الكاملة لـ Chrome أو Edge أو Firefox، لا السكربت ولا نسخة Lite.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم KISS Translator دون اتصال؟",
        "answer": "نعم بعد تنزيل نموذج محلي في الإضافة الكاملة حسب [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)، أما الخدمات عبر الإنترنت فتتلقى نصك.",
        "bullets": [
          "ثبّت الإضافة الكاملة لا ملف -lite.",
          "نزّل نموذجاً من Model Center وعيّنه لمهمة.",
          "تحقّق من الخدمة المعيّنة قبل ترجمة نصوص خاصة."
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
        "label": "قبل تثبيت KISS Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو KISS Translator؟",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator إضافة متصفح مفتوحة المصدر تضع الترجمة بجانب النص الأصلي في الصفحات والترجمات المرئية والمستندات."
          },
          {
            "type": "plain-terms",
            "text": "تختار خدمة ترجمة فتضيف الإضافة لغة ثانية. قد تكون الخدمة عبر الإنترنت أو خادمك الخاص أو نموذجاً على حاسوبك."
          }
        ],
        "items": [
          "صدر الإصدار 2.2.10 في 19 ديسمبر 2026، وآخر إيداع في فرع التطوير بتاريخ 24 ديسمبر 2026.",
          "تحتاج النماذج المحلية إلى WebGPU أو WASM وإلى تنزيل حسب [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md).",
          "تتلقى الخدمات مثل Google أو DeepL أو OpenAI النص المترجم.",
          "لا قياس عن بُعد يُرسل للمطوّر حسب سياسة الخصوصية المؤرخة 13 ديسمبر 2026.",
          "الرخصة GPL-3.0 وهو مجاني."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "اعتماداً على موقع KISS Translator وملف README وسياسة الخصوصية والإصدارات كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum الإضافة ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت KISS Translator",
        "content": "**تحقّق من النسخة التي تثبّتها وخدمة الترجمة المفعّلة.**",
        "items": [
          "ليس في الصفحة الأولى: يقول [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) إن الذكاء المحلي وترجمة الملفات متاحان في الإضافات فقط، وقد تتأخر نسخ المتاجر عن فرع التطوير.",
          "الملفات المنتهية بـ -lite.zip لا تتضمن محرك النماذج على الجهاز.",
          "لا يدعم Safari بعد، ويقترح المشروع على iOS سكربتاً بلا الميزات المحلية.",
          "الأداء: [بلاغ مستخدم لا يزال مفتوحاً](https://github.com/fishjar/kiss-translator/issues/710) يصف بطئاً شديداً عند ترجمة ترجمات YouTube.",
          "ما تضيفه هذه الصفحة: فروق النسخ ومسار البيانات والبدائل في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، وتتغير نسخ المتاجر والميزات فراجع README."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "ما هو KISS Translator؟",
        "content": [
          "**يغطي KISS Translator ترجمة الصفحات بلغتين والبحث بالتحديد أو بمرور المؤشر وحقول الإدخال والصور ولقطات الشاشة وترجمات YouTube.** ويفتح ملفات TXT وMarkdown وPDF وEPUB والصور.",
          "أنت من يضبط الخدمات: موصلات مدمجة للخدمات التقليدية وخدمات الذكاء، وموصل Ollama المتوافق مع OpenAI، وإضافات المزوّدين، ونماذج على الجهاز."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**ثبّت KISS Translator من متجر إضافات متصفحك.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Chrome",
            "طريقة الحصول": "[متجر Chrome](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "الخيار": "Edge",
            "طريقة الحصول": "[إضافات Edge](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "الخيار": "Firefox",
            "طريقة الحصول": "[إضافات Firefox](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "تتوفر حزمة Thunderbird وملفات ZIP في إصدارات GitHub، وتعمل نسخة السكربت عبر Tampermonkey أو Violentmonkey بميزات أقل. المشروع مجاني، وقد تفرض الخدمات المتصلة رسوماً وفق شروطها."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه البنود من ملف README ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**ترجمة الصفحات بلغتين** مع وضع الترجمة فقط وقواعد لكل موقع.",
          "**ذكاء محلي** للنص والصور والتعرف على الكلام ونطقه بعد تنزيل النماذج.",
          "**ترجمة الملفات** TXT وMarkdown وPDF وEPUB والصور، ولا يستعيد تصدير PDF التنسيق الأصلي.",
          "**ترجمات YouTube بلغتين** مع دمج الجمل والتفريغ الصوتي.",
          "**المزامنة** عبر تخزينك الخاص، معطلة افتراضياً ومحمية بعبارة مرور."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة الخصوصية](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) إن المطوّر لا يجمع سجل التصفح ولا القياس عن بُعد ولا يشغّل خوادم تتبّع.** ويعمل الذكاء المحلي على الجهاز دون إرسال محتواك.",
          "مع خدمة عبر الإنترنت يذهب النص أو الصورة أو الصوت من متصفحك إلى المزوّد، بما في ذلك أثناء الترجمة التلقائية، وتُحفظ مفاتيح API في المتصفح."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**قرّاء المواقع والفيديوهات الأجنبية** الذين يريدون الأصل والترجمة معاً.",
          "**مستخدمو Ollama** الراغبون في نموذجهم خلف الترجمة.",
          "**من يحب ضبط الخدمات والقواعد** ويقبل بعض الإعداد."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**الإعداد.** تضيف الخدمة وتختبرها بنفسك، ويجب أن يسمح Ollama بوصول المتصفح.",
          "**العتاد.** تعتمد النماذج المحلية على ذاكرة الحاسوب ودعم الرسوميات.",
          "**لا إضافة لـ Safari.** وهي مذكورة ضمن الخطط.",
          "**مشروع جانبي.** يقول README إنه بلا جدول زمني صارم، والموقع صفحة واحدة معظمها بالصينية."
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
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "المنصات": "Mac, Windows, iOS, Android",
            "السعر / الترخيص": "مجاني مع اشتراك / مغلق المصدر",
            "الفرق الرئيسي": "إضافة تجارية مع تطبيقات للهاتف"
          },
          {
            "التطبيق": "[Linguist](/ar/power-local-llm/linguister-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / مفتوح المصدر",
            "الفرق الرئيسي": "إضافة مجانية بمترجم مدمج دون اتصال"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "Mac, Windows, Linux, self-hosted, web",
            "السعر / الترخيص": "البرنامج مجاني والواجهة المستضافة مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "خادم ترجمة تديره بنفسك"
          }
        ],
        "note": "قارن الشروط الحالية في كل صفحة؛ لم تُختبر هذه الأدوات جنباً إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل KISS Translator مجاني؟",
            "a": "نعم برخصة GPL-3.0، وقد تُحاسبك الخدمات السحابية المتصلة على حدة."
          },
          {
            "q": "هل يعمل مع Ollama؟",
            "a": "نعم عبر الواجهة المتوافقة مع OpenAI، ويوصي README بالسماح لطلبات المتصفح في Ollama."
          },
          {
            "q": "هل توجد نسخة Safari؟",
            "a": "لا توجد إضافة، ويقدّم المشروع سكربتاً لـ Safari على iOS بميزات أقل."
          },
          {
            "q": "من يقف خلفه؟",
            "a": "ينشره على GitHub المستخدم fishjar، ولا تذكر الصفحات المقروءة شركة ولا بلداً."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "KISS Translator مترجم مجاني قوي لمن يقبل إعداده. المهم هو النسخة: الإضافة الكاملة وحدها تقدّم الذكاء المحلي، والخدمة عبر الإنترنت تتلقى نصك. راجع الخدمة المعيّنة قبل ترجمة أي محتوى سري."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — الموقع الرسمي",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — الميزات والتثبيت",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — ملفات الإصدار",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — محدّثة في 13 ديسمبر 2026",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — بلاغ أداء مفتوح"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Immersive Translate Review](/ar/power-local-llm/immersive-translate-review) — مترجم تجاري ثنائي اللغة",
          "[Linguist Review](/ar/power-local-llm/linguister-review) — مترجم دون اتصال في المتصفح",
          "[LibreTranslate Review](/ar/power-local-llm/libretranslate-review) — خادم ترجمة ذاتي الاستضافة",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "KISS Translator: 로컬 AI는 전체 확장이 필요합니다",
    "seoTitle": "KISS Translator 리뷰: 로컬 AI는 전체 확장 필요",
    "intro": "[KISS Translator](https://kiss-translator.rayjar.com)는 웹페이지, 선택한 텍스트, 자막, 파일을 원문과 함께 번역해 보여 주는 무료 확장 프로그램이자 유저 스크립트(GPL-3.0)입니다. 2.2.10(2026년 12월 19일)은 선택형 기기 내 모델을 지원합니다. 2026년 12월 25일에 공식 사이트, 영문 README, 개인정보처리방침, 릴리스를 읽고 작성했으며 PromptQuorum은 KISS Translator를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "KISS Translator 2.2.10은 로컬 AI를 지원하는 무료 이중 언어 번역 확장입니다. 어떤 빌드가 기기에서 모델을 돌리는지 정리했습니다.",
    "twitterDescription": "KISS Translator의 기기 내 모델은 유저 스크립트와 Lite 빌드에서는 쓸 수 없습니다.",
    "audience": "외국어 페이지, PDF, 동영상을 읽으며 번역을 내 컴퓨터에 둘 수 있는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "KISS Translator 리뷰",
    "targetKeywords": [
      "kiss translator 리뷰",
      "kiss translator 로컬 AI",
      "kiss translator ollama",
      "kiss translator 유저 스크립트",
      "kiss translator 개인정보",
      "kiss translator safari"
    ],
    "current_models_mentioned": [
      "HY-MT",
      "Qwen",
      "Whisper",
      "SenseVoice"
    ],
    "current_hardware_mentioned": [
      "WebGPU capable PC",
      "CPU via WASM"
    ],
    "leadAnswerBlock": "**KISS Translator는 원문 옆에 번역을 보여 주며 브라우저 안의 모델도 쓸 수 있습니다.** **로컬 AI를 쓰려면 Chrome, Edge, Firefox의 전체 확장이 필요하며 유저 스크립트나 Lite 빌드는 안 됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "KISS Translator는 오프라인으로 번역합니까?",
        "answer": "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)에 따르면 전체 확장에서 로컬 모델을 내려받으면 가능합니다. 온라인 서비스를 쓰면 텍스트가 전송됩니다.",
        "bullets": [
          "-lite 파일이 아닌 전체 확장을 설치하십시오.",
          "Model Center에서 모델을 받아 작업에 지정하십시오.",
          "비공개 문서를 번역하기 전에 지정된 서비스를 확인하십시오."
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
        "label": "KISS Translator 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "KISS Translator란 무엇입니까?",
        "anchor": "what-is-kiss-translator"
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
            "text": "KISS Translator는 웹페이지, 자막, 문서에서 원문 옆에 번역을 넣는 오픈 소스 브라우저 확장입니다."
          },
          {
            "type": "plain-terms",
            "text": "번역 서비스를 고르면 두 번째 언어가 추가됩니다. 서비스는 온라인, 자체 서버, 내 컴퓨터의 모델 중에서 고를 수 있습니다."
          }
        ],
        "items": [
          "2.2.10은 2026년 12월 19일에 출시되었고, 개발 브랜치의 최근 커밋은 2026년 12월 24일입니다.",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)에 따르면 로컬 모델에는 WebGPU 또는 WASM과 다운로드가 필요합니다.",
          "Google, DeepL, OpenAI 같은 온라인 서비스는 번역할 텍스트를 받습니다.",
          "2026년 12월 13일자 개인정보처리방침은 개발자에게 보내는 텔레메트리가 없다고 밝힙니다.",
          "GPL-3.0 라이선스이며 무료입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 KISS Translator 웹사이트, README, 개인정보처리방침, 릴리스를 근거로 합니다. PromptQuorum은 확장을 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "KISS Translator 설치 전에 확인할 것",
        "content": "**어떤 빌드를 설치하는지, 어떤 번역 서비스가 켜져 있는지 확인하십시오.**",
        "items": [
          "첫 화면에 없는 점: [README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md)에 따르면 로컬 AI와 파일 번역은 확장 빌드에만 있고, 스토어 버전은 개발 브랜치보다 늦을 수 있습니다.",
          "-lite.zip으로 끝나는 파일에는 기기 내 모델 실행 환경이 없습니다.",
          "Safari는 아직 지원하지 않습니다. iOS에는 로컬 기능이 없는 유저 스크립트가 안내됩니다.",
          "성능: YouTube 자막 번역 시 심하게 느려진다는 [열려 있는 사용자 보고](https://github.com/fishjar/kiss-translator/issues/710)가 있습니다.",
          "이 페이지가 더하는 것: 빌드 차이, 데이터 흐름, 대안을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. 스토어 버전과 기능은 바뀌므로 README를 다시 보십시오."
      },
      "overview": {
        "id": "what-is-kiss-translator",
        "title": "KISS Translator란 무엇입니까?",
        "content": [
          "**KISS Translator는 페이지 이중 언어 번역, 선택·마우스오버 검색, 입력창, 이미지와 화면 캡처, YouTube 자막 번역을 지원합니다.** TXT, Markdown, PDF, EPUB, 이미지 파일도 엽니다.",
          "서비스는 직접 설정합니다. 기존·AI 서비스용 내장 연결, OpenAI 호환 Ollama 연결, 공급자 플러그인, 기기 내 모델이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**KISS Translator는 브라우저의 확장 프로그램 스토어에서 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Chrome",
            "받는 방법": "[Chrome 웹 스토어](https://chrome.google.com/webstore/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof)"
          },
          {
            "항목": "Edge",
            "받는 방법": "[Edge 추가 기능](https://microsoftedge.microsoft.com/addons/detail/%E7%AE%80%E7%BA%A6%E7%BF%BB%E8%AF%91/jemckldkclkinpjighnoilpbldbdmmlh)"
          },
          {
            "항목": "Firefox",
            "받는 방법": "[Firefox 부가 기능](https://addons.mozilla.org/firefox/addon/kiss-translator/)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[fishjar/kiss-translator](https://github.com/fishjar/kiss-translator)"
          }
        ],
        "note": "Thunderbird 패키지와 수동 설치용 ZIP은 GitHub 릴리스에 있습니다. 유저 스크립트 버전은 Tampermonkey나 Violentmonkey로 실행하며 기능이 적습니다. 프로젝트는 무료이지만 연결한 온라인 서비스는 각자의 조건으로 요금을 받을 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**다음 항목은 README에 근거하며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**페이지 이중 언어 번역.** 번역만 보기와 사이트별 규칙.",
          "**로컬 AI.** 모델을 받은 뒤 텍스트, 이미지, 음성 인식, 음성 합성.",
          "**파일 번역.** TXT, Markdown, PDF, EPUB, 이미지. PDF 내보내기는 원래 레이아웃을 복원하지 않습니다.",
          "**YouTube 이중 자막.** 문장 병합과 음성 받아쓰기.",
          "**동기화.** 내 저장소를 사용하며 기본값은 꺼짐이고 암호 구문으로 보호합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보처리방침](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md)에 따르면 개발자는 방문 기록이나 텔레메트리를 수집하지 않고 추적 서버도 운영하지 않습니다.** 로컬 AI는 콘텐츠를 내보내지 않고 기기에서 실행됩니다.",
          "온라인 서비스를 쓰면 텍스트, 이미지, 오디오가 브라우저에서 해당 업체로 전송됩니다(자동 번역 포함). API 키는 브라우저에 저장됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**외국어 사이트와 동영상을 보며** 원문과 번역을 함께 보고 싶은 분.",
          "**Ollama 사용자**로 자신의 모델로 번역하려는 분.",
          "**서비스와 규칙을 세밀하게 조정하고** 설정을 감수할 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**설정.** 서비스를 직접 추가해 시험해야 하며 Ollama는 브라우저 접근을 허용해야 합니다.",
          "**하드웨어.** 로컬 모델은 메모리와 그래픽 지원에 좌우됩니다.",
          "**Safari 확장 없음.** 계획 항목으로만 표시됩니다.",
          "**부업 프로젝트.** README에는 엄격한 일정이 없으며, 웹사이트는 주로 중국어인 한 페이지입니다."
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
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "지원 환경": "Mac, Windows, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "핵심 차이": "모바일 앱까지 갖춘 상용 확장"
          },
          {
            "앱": "[Linguist](/ko/power-local-llm/linguister-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 오픈 소스",
            "핵심 차이": "오프라인 번역기를 내장한 무료 확장"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "지원 환경": "Mac, Windows, Linux, self-hosted, web",
            "가격 / 라이선스": "소프트웨어 무료, 호스팅 API 유료 / AGPL-3.0",
            "핵심 차이": "직접 운영하는 번역 서버"
          }
        ],
        "note": "최신 조건은 각 페이지에서 비교하십시오. 나란히 시험한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "KISS Translator는 무료입니까?",
            "a": "네, GPL-3.0입니다. 연결한 클라우드 서비스는 별도로 과금할 수 있습니다."
          },
          {
            "q": "한국어 설명이 있습니까?",
            "a": "한국어 README(README.ko.md)가 있습니다. 화면 번역의 완성도는 확인하지 않았습니다."
          },
          {
            "q": "Ollama와 함께 쓸 수 있습니까?",
            "a": "OpenAI 호환 주소로 가능합니다. README는 Ollama가 브라우저 요청을 허용해야 한다고 안내합니다."
          },
          {
            "q": "Safari 버전이 있습니까?",
            "a": "확장은 없습니다. iOS Safari용으로 기능이 적은 유저 스크립트가 안내됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "KISS Translator는 설정을 마다하지 않는 사용자에게 기능이 풍부한 무료 번역 도구입니다. 핵심은 빌드 선택입니다. 로컬 AI는 전체 확장에만 있고, 온라인 서비스를 쓰면 텍스트가 전송됩니다. 기밀 내용을 번역하기 전에 지정된 서비스를 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[kiss-translator.rayjar.com](https://kiss-translator.rayjar.com) — 공식 사이트",
          "[README](https://github.com/fishjar/kiss-translator/blob/dev/README.en.md) — 기능과 설치",
          "[KISS Translator 2.2.10](https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10) — 릴리스 파일",
          "[PRIVACY.md](https://github.com/fishjar/kiss-translator/blob/dev/PRIVACY.md) — 2026년 12월 13일 업데이트",
          "[Issue #710](https://github.com/fishjar/kiss-translator/issues/710) — 성능 관련 열린 보고"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Immersive Translate Review](/ko/power-local-llm/immersive-translate-review) — 상용 이중 언어 번역기",
          "[Linguist Review](/ko/power-local-llm/linguister-review) — 브라우저 내 오프라인 번역",
          "[LibreTranslate Review](/ko/power-local-llm/libretranslate-review) — 자체 호스팅 번역 서버",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
