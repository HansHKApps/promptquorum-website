// OpenLess Review: open-source voice input for desktop and mobile
// Slug: openless-review
// Sources read 2026-12-25 (no hands-on testing): openless.top/en/ and /en/docs/ (installation, setup, project), github.com/Open-Less/openless (README,
// USAGE.md, release notes v2.0.4-tauri and v2.0.5-Beta.2-tauri, Casks, issues #1600 and #1704). No privacy policy or impressum page found. No pictures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://openless.top",
    "nugget": {
      "angle": "unsigned builds and broad defaults",
      "fact": "The 2.0.4 release notes state that the macOS build is ad-hoc signed and not notarized, the Windows installer is unsigned, and new installs turn on cursor context and keeping raw recordings by default.",
      "sourceUrl": "https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri",
      "readDate": "2026-12-25"
    },
    "title": "OpenLess Review: No Notarization and Broad Defaults",
    "seoTitle": "OpenLess Review: No Notarization and Broad Defaults",
    "intro": "OpenLess is a free, open-source voice input app: hold a hotkey, talk, release, and cleaned-up text appears at your cursor. The [official site](https://openless.top/en/) leads with speed. The [2.0.4 release notes](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) add what to know first: the macOS build is not notarized by Apple, the Windows installer is unsigned, and new installs switch on several context and storage features. This review was written from those sources, read on 25 December 2026; PromptQuorum has not installed or tested OpenLess.",
    "metaDescription": "OpenLess review: free voice typing for Mac, Windows and more. Mac build not notarized, Windows installer unsigned. Check the default settings.",
    "twitterDescription": "OpenLess review: not notarized on Mac, unsigned on Windows, and several features on by default. What the release notes say before you install.",
    "audience": "People who want to dictate long prompts or messages and need to know how the app is signed, what it stores by default and whether it can work locally.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLess review",
    "targetKeywords": [
      "openless review",
      "openless app",
      "openless voice input",
      "open source wispr flow alternative",
      "openless local asr",
      "openless download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess is a free AGPL voice input app for macOS, Windows, Linux, Android, iOS and HarmonyOS.** **It can use local speech engines, but the Mac build is not notarized, the Windows installer is unsigned and its default choices deserve a look in settings.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can OpenLess run without sending audio to the cloud?",
        "answer": "Yes, per the user guide: download a local speech model on macOS or Windows, enable the local provider and move it to the top of the list. Text polishing needs a separate model, which can be a cloud API or a compatible local server.",
        "bullets": [
          "The app is free; cloud providers bill you under their own terms.",
          "Stable version 2.0.4 was published on 2 December 2026.",
          "Installers for Mac and Windows, packages for Linux and Android."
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
        "label": "What Is OpenLess?",
        "anchor": "what-is-openless"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "OpenLess is a free app that turns held-hotkey speech into polished text in whatever field you are typing in."
          },
          {
            "type": "plain-terms",
            "text": "You choose the speech and language models, local or cloud, and you should review what it records and reads before daily use."
          }
        ],
        "items": [
          "Version: stable 2.0.4 (2 December 2026); the repository had commits on 21 December 2026.",
          "Signing: macOS ad-hoc signed and not notarized; Windows installer unsigned.",
          "Defaults for new installs: cursor context, learning from your edits and keeping raw recordings are on.",
          "Privacy claim: the maker says it collects no user data and relays nothing through its own server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, the repository, its user guide and release notes. PromptQuorum has not installed or tested OpenLess."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenLess",
        "content": "**Read the signing note and check the privacy settings before your first dictation.**",
        "items": [
          "Not on the front page: the [release notes](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) tell Mac users to run a terminal command if Gatekeeper calls the app damaged.",
          "Known problem: a [user report](https://github.com/Open-Less/openless/issues/1600) says pasting fails on Windows after dictation in 2.0.3 and 2.0.4; it was open when read.",
          "Be careful: the release notes list cursor context as on by default for new installs, while the [user guide](https://github.com/Open-Less/openless/blob/beta/USAGE.md) calls it opt-in and off by default. Check your own setting.",
          "Alternatives: [Handy](/power-local-llm/handy-review) for a narrower local tool, [Amical](/power-local-llm/amical-review) for Whisper dictation on Mac and Windows.",
          "What this page adds: signing status, default settings and the local route in one place."
        ],
        "note": "Read on 25 December 2026. User reports are not verified by PromptQuorum."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "What Is OpenLess?",
        "content": [
          "**OpenLess is a dictation layer: you speak, a speech engine transcribes, and an optional language model rewrites the result before it is inserted.** It can also transcribe and tidy in one step with an audio-capable model.",
          "The code is published under AGPL-3.0 at [Open-Less/openless](https://github.com/Open-Less/openless). Ready stable installers cover macOS, Windows and Android; the [installation guide](https://openless.top/en/docs/installation/) lists extra steps for iOS, HarmonyOS and Linux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download from the [2.0.4 release page](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "How to get it": ".dmg for Apple silicon or Intel"
          },
          {
            "Option": "Windows 10+",
            "How to get it": ".exe or .msi (64-bit)"
          },
          {
            "Option": "Android 8+",
            "How to get it": ".apk"
          },
          {
            "Option": "Linux",
            "How to get it": ".deb or .rpm (x86_64)"
          },
          {
            "Option": "iOS / HarmonyOS",
            "How to get it": "Unsigned packages that you sign yourself"
          },
          {
            "Option": "Website",
            "How to get it": "[openless.top](https://openless.top/en/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "A 2.0.5 beta was published on 17 December 2026; this page describes the stable 2.0.4."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**The maker describes these features in the [README](https://github.com/Open-Less/openless#readme); none was tested here.**"
        ],
        "items": [
          "**Style packs.** Rewriting styles that can switch automatically by app.",
          "**Continuous dictation.** Start the next clip while the last one is processed.",
          "**Provider choice.** Many cloud speech services and local engines; local models on macOS are labelled experimental.",
          "**Dictionary.** Your own names and terms, plus correction rules."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where your voice goes depends on the providers you enable.** With your own API keys, requests go from your device to that provider; with a local engine first in the list, recognition stays on the device. Keys are stored in the operating system credential store, and encrypted cloud sync is optional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The statement that OpenLess collects no user data is the maker's. No separate privacy policy page was found on the site, and PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who dictate long prompts** and want them restructured.",
          "**Users willing to set up providers**, including API keys or a local model.",
          "**Those comfortable installing builds without Apple notarization or a Windows signature.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed.** The maker says post-processing can take as little as 0.3 seconds; this was not measured.",
          "**Data collection.** The no-collection statement was not audited.",
          "**Linux quality.** An [open report](https://github.com/Open-Less/openless/issues/1704) from December 2026 calls the Linux build nearly unusable.",
          "**Company.** No registered company or country was found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Local Whisper or Parakeet models, pastes into any app"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Free tier + paid cloud / MIT",
            "Key difference": "Local Whisper dictation with optional cloud features"
          },
          {
            "App": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid, one-time / AGPL-3.0",
            "Key difference": "Local models by default, cloud options are opt-in"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against OpenLess."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenLess free?",
            "a": "The app and its source code are free. If you connect a cloud speech or language service, that provider charges under its own terms."
          },
          {
            "q": "Why does macOS say the app is damaged?",
            "a": "The release notes attribute this to the build being ad-hoc signed and not notarized, and give a command that removes the quarantine flag. Run it only if you trust the download."
          },
          {
            "q": "Does the hotkey differ by system?",
            "a": "Yes. The user guide lists right Option as the macOS default and right Control on Windows; Linux uses fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenLess offers unusual provider freedom for a free dictation tool, and a route that keeps recognition on your device. The price of that is setup work, unsigned or non-notarized builds and defaults you should review. If you want a smaller local-only app, compare Handy first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenLess website](https://openless.top/en/)",
          "[Release 2.0.4 and notes](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[User guide](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Issue 1600: Windows paste report](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy](/power-local-llm/handy-review) — local dictation with open models.",
          "[Amical](/power-local-llm/amical-review) — dictation for Mac and Windows.",
          "[VoiceTypr](/power-local-llm/voicetypr-review) — one-time-price dictation with local models.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenLess Review: No Notarization and Broad Defaults",
      "description": "OpenLess review: free voice typing for Mac, Windows and more. Mac build not notarized, Windows installer unsigned. Check the default settings.",
      "url": "https://www.promptquorum.com/power-local-llm/openless-review",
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
          "name": "OpenLess"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Voice typing"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openless-review"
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
          "name": "OpenLess Review",
          "item": "https://www.promptquorum.com/power-local-llm/openless-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenLess Review: Mac-App ohne Notarisierung von Apple",
    "seoTitle": "OpenLess Review: Mac-App ohne Notarisierung von Apple",
    "intro": "OpenLess ist eine kostenlose Open-Source-App zur Spracheingabe: Taste halten, sprechen, loslassen, und bereinigter Text erscheint an der Cursorposition. Die [offizielle Website](https://openless.top/en/) stellt das Tempo in den Vordergrund. Die [Release Notes zu 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) ergänzen, was man vorher wissen sollte: Der macOS-Build ist nicht von Apple notarisiert, der Windows-Installer ist unsigniert, und Neuinstallationen aktivieren mehrere Kontext- und Speicherfunktionen. Grundlage sind diese Quellen, gelesen am 25. Dezember 2026; PromptQuorum hat OpenLess weder installiert noch getestet.",
    "metaDescription": "OpenLess Review: kostenlose Spracheingabe für Mac, Windows und mehr. Mac-Build nicht notarisiert, Windows-Installer unsigniert. Vorher prüfen.",
    "twitterDescription": "OpenLess Review: auf dem Mac nicht notarisiert, unter Windows unsigniert, mehrere Funktionen ab Werk aktiv. Was vor der Installation zählt.",
    "audience": "Alle, die lange Prompts oder Nachrichten diktieren und wissen müssen, wie die App signiert ist, was sie standardmäßig speichert und ob sie lokal arbeiten kann.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLess Review",
    "targetKeywords": [
      "openless review",
      "openless app",
      "openless spracheingabe",
      "open source wispr flow alternative",
      "openless lokale spracherkennung",
      "openless download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess ist eine kostenlose AGPL-App zur Spracheingabe für macOS, Windows, Linux, Android, iOS und HarmonyOS.** **Sie kann lokale Spracherkennung nutzen, doch der Mac-Build ist nicht notarisiert, der Windows-Installer unsigniert, und die Voreinstellungen verdienen einen Blick.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft OpenLess, ohne Audio in die Cloud zu senden?",
        "answer": "Ja, laut Benutzerhandbuch: unter macOS oder Windows ein lokales Sprachmodell laden, den lokalen Anbieter aktivieren und an die erste Stelle ziehen. Die Textglättung braucht ein eigenes Modell, als Cloud-API oder kompatiblen lokalen Server.",
        "bullets": [
          "Die App ist kostenlos; Cloud-Anbieter rechnen nach eigenen Bedingungen ab.",
          "Die stabile Version 2.0.4 erschien am 2. Dezember 2026.",
          "Installer für Mac und Windows, Pakete für Linux und Android."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenLess?",
        "anchor": "what-is-openless"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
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
        "label": "Für wen es passt",
        "anchor": "who-should-use"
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
            "text": "OpenLess ist eine kostenlose App, die bei gehaltener Taste Gesprochenes als geglätteten Text in das aktive Feld schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sprach- und Textmodelle wählen Sie selbst, lokal oder in der Cloud; prüfen Sie vorher, was die App aufzeichnet und liest."
          }
        ],
        "items": [
          "Version: stabil 2.0.4 (2. Dezember 2026); im Repository gab es am 21. Dezember 2026 Commits.",
          "Signatur: macOS nur ad-hoc signiert und nicht notarisiert; Windows-Installer unsigniert.",
          "Voreinstellung bei Neuinstallation: Cursor-Kontext, Lernen aus Korrekturen und Aufbewahren der Rohaufnahmen sind an.",
          "Datenschutzaussage: Laut Hersteller werden keine Nutzerdaten erhoben und nichts über eigene Server geleitet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository, Handbuch und Release Notes. PromptQuorum hat OpenLess nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenLess installieren",
        "content": "**Lesen Sie den Signaturhinweis und prüfen Sie die Datenschutzeinstellungen vor dem ersten Diktat.**",
        "items": [
          "Nicht auf der Startseite: Die [Release Notes](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) raten Mac-Nutzern zu einem Terminalbefehl, falls Gatekeeper die App als beschädigt meldet.",
          "Bekanntes Problem: Laut einer [Nutzermeldung](https://github.com/Open-Less/openless/issues/1600) scheitert unter Windows in 2.0.3 und 2.0.4 das Einfügen nach dem Diktat; beim Lesen offen.",
          "Vorsicht: Die Release Notes nennen den Cursor-Kontext bei Neuinstallationen als eingeschaltet, das [Handbuch](https://github.com/Open-Less/openless/blob/beta/USAGE.md) als freiwillig und aus. Prüfen Sie Ihre Einstellung.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review) als schlankes lokales Werkzeug, [Amical](/de/power-local-llm/amical-review) für Whisper-Diktat auf Mac und Windows.",
          "Was diese Seite ergänzt: Signaturstatus, Voreinstellungen und den lokalen Weg an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026. Nutzermeldungen hat PromptQuorum nicht überprüft."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "Was ist OpenLess?",
        "content": [
          "**OpenLess ist eine Diktierschicht: Sie sprechen, eine Spracherkennung transkribiert, und ein optionales Sprachmodell überarbeitet den Text vor dem Einfügen.** Mit einem audiofähigen Modell geht beides in einem Schritt.",
          "Der Code steht unter AGPL-3.0 bei [Open-Less/openless](https://github.com/Open-Less/openless). Fertige stabile Installer gibt es für macOS, Windows und Android; die [Installationsanleitung](https://openless.top/en/docs/installation/) nennt Zusatzschritte für iOS, HarmonyOS und Linux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Download auf der [Release-Seite 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "So bekommen Sie es": ".dmg für Apple Silicon oder Intel"
          },
          {
            "Option": "Windows 10+",
            "So bekommen Sie es": ".exe oder .msi (64 Bit)"
          },
          {
            "Option": "Android 8+",
            "So bekommen Sie es": ".apk"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": ".deb oder .rpm (x86_64)"
          },
          {
            "Option": "iOS / HarmonyOS",
            "So bekommen Sie es": "Unsignierte Pakete zum Selbstsignieren"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[openless.top](https://openless.top/en/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "Am 17. Dezember 2026 erschien eine Beta 2.0.5; diese Seite beschreibt die stabile 2.0.4."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen beschreibt der Hersteller in der [README](https://github.com/Open-Less/openless#readme); getestet wurde keine.**"
        ],
        "items": [
          "**Stilpakete.** Umschreibstile, die je nach App automatisch wechseln können.",
          "**Fortlaufendes Diktat.** Die nächste Aufnahme beginnt, während die letzte verarbeitet wird.",
          "**Anbieterwahl.** Viele Cloud-Dienste und lokale Engines; lokale Modelle unter macOS sind als experimentell gekennzeichnet.",
          "**Wörterbuch.** Eigene Namen und Begriffe sowie Korrekturregeln."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Ihre Stimme geht, hängt von den aktivierten Anbietern ab.** Mit eigenen API-Schlüsseln gehen Anfragen vom Gerät an diesen Anbieter; steht eine lokale Engine an erster Stelle, bleibt die Erkennung auf dem Gerät. Schlüssel liegen im Anmeldeinformationsspeicher des Systems, die verschlüsselte Cloud-Synchronisierung ist optional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dass OpenLess keine Nutzerdaten erhebt, ist eine Angabe des Herstellers. Eine eigene Datenschutzerklärung wurde auf der Website nicht gefunden, und PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Wer lange Prompts diktiert** und sie strukturiert haben möchte.",
          "**Wer Anbieter selbst einrichten will**, mit API-Schlüsseln oder lokalem Modell.",
          "**Wer mit unsignierter Software** aus einem öffentlichen Repository umgehen kann."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Tempo.** Der Hersteller nennt für die Nachbearbeitung Werte ab 0,3 Sekunden; nicht gemessen.",
          "**Datenerhebung.** Die Null-Erhebungs-Aussage wurde nicht geprüft.",
          "**Linux-Qualität.** Eine [offene Meldung](https://github.com/Open-Less/openless/issues/1704) vom Dezember 2026 nennt den Linux-Build fast unbrauchbar.",
          "**Unternehmen.** Weder Firma noch Land wurden gefunden."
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
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokale Whisper- oder Parakeet-Modelle, fügt in jede App ein"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Gratis-Stufe + Cloud-Abo / MIT",
            "Wichtigster Unterschied": "Lokales Whisper-Diktat mit optionalen Cloud-Funktionen"
          },
          {
            "App": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Einmalzahlung / AGPL-3.0",
            "Wichtigster Unterschied": "Standardmäßig lokale Modelle, Cloud nur auf Wunsch"
          }
        ],
        "note": "Prüfen Sie Plattformen, Preis und Lizenz auf den Projektseiten. Keine der Apps wurde gegen OpenLess getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenLess kostenlos?",
            "a": "App und Quellcode sind kostenlos. Verbinden Sie einen Cloud-Dienst, rechnet dieser nach seinen Bedingungen ab."
          },
          {
            "q": "Warum meldet macOS, die App sei beschädigt?",
            "a": "Die Release Notes führen das auf die Ad-hoc-Signatur ohne Notarisierung zurück und nennen einen Befehl, der die Quarantäne-Markierung entfernt. Führen Sie ihn nur aus, wenn Sie dem Download trauen."
          },
          {
            "q": "Ist die Taste überall gleich?",
            "a": "Nein. Laut Handbuch ist es unter macOS die rechte Wahltaste, unter Windows die rechte Strg-Taste; Linux nutzt fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenLess bietet für ein kostenloses Diktierwerkzeug ungewöhnlich freie Anbieterwahl und einen Weg, die Erkennung auf dem Gerät zu halten. Dafür braucht es Einrichtung, Sie installieren unsignierte oder nicht notarisierte Builds und sollten die Voreinstellungen prüfen. Wer eine kleinere, rein lokale App will, vergleicht zuerst Handy."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von OpenLess](https://openless.top/en/)",
          "[Release 2.0.4 mit Hinweisen](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[Benutzerhandbuch](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Issue 1600: Meldung zum Einfügen unter Windows](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Handy](/de/power-local-llm/handy-review) — lokales Diktat mit offenen Modellen.",
          "[Amical](/de/power-local-llm/amical-review) — Diktat für Mac und Windows.",
          "[VoiceTypr](/de/power-local-llm/voicetypr-review) — Diktat zum Einmalpreis mit lokalen Modellen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Avis OpenLess : ni notarisation ni signature Windows",
    "seoTitle": "Avis OpenLess : ni notarisation ni signature Windows",
    "intro": "OpenLess est une application gratuite et open source de saisie vocale : maintenez une touche, parlez, relâchez, et un texte nettoyé apparaît au curseur. Le [site officiel](https://openless.top/en/) met en avant la vitesse. Les [notes de la version 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) ajoutent l’essentiel : la version macOS n’est pas notariée par Apple, l’installeur Windows n’est pas signé et les nouvelles installations activent plusieurs fonctions de contexte et de stockage. Cet avis s’appuie sur ces sources, lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OpenLess.",
    "metaDescription": "Avis OpenLess : saisie vocale gratuite pour Mac, Windows et plus. Version Mac non notariée, installeur Windows non signé. Vérifiez les réglages.",
    "twitterDescription": "Avis OpenLess : non notarié sur Mac, non signé sous Windows et plusieurs fonctions actives par défaut. À lire avant d’installer.",
    "audience": "Pour qui dicte de longs prompts ou messages et veut savoir comment l’application est signée, ce qu’elle stocke par défaut et si elle peut travailler en local.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OpenLess",
    "targetKeywords": [
      "avis openless",
      "application openless",
      "saisie vocale openless",
      "alternative open source à wispr flow",
      "openless reconnaissance locale",
      "télécharger openless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess est une application gratuite de saisie vocale sous AGPL pour macOS, Windows, Linux, Android, iOS et HarmonyOS.** **Elle peut utiliser des moteurs locaux, mais la version Mac n’est pas notariée, l’installeur Windows n’est pas signé et ses réglages par défaut méritent un contrôle.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenLess peut-il fonctionner sans envoyer l’audio dans le cloud ?",
        "answer": "Oui, selon le guide : téléchargez un modèle vocal local sur macOS ou Windows, activez le fournisseur local et placez-le en tête de liste. La mise en forme du texte demande un autre modèle, API cloud ou serveur local compatible.",
        "bullets": [
          "L’application est gratuite ; les fournisseurs cloud facturent selon leurs conditions.",
          "La version stable 2.0.4 a été publiée le 2 décembre 2026.",
          "Installeurs pour Mac et Windows, paquets pour Linux et Android."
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
        "label": "Qu’est-ce que OpenLess ?",
        "anchor": "what-is-openless"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "OpenLess est une application gratuite qui transforme la parole, touche maintenue, en texte soigné dans le champ actif."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez les modèles, locaux ou cloud, et il vaut mieux vérifier ce qu’elle enregistre et lit avant l’usage quotidien."
          }
        ],
        "items": [
          "Version : 2.0.4 stable (2 décembre 2026) ; le dépôt a reçu des commits le 21 décembre 2026.",
          "Signature : macOS en signature ad hoc sans notarisation ; installeur Windows non signé.",
          "Réglages d’une nouvelle installation : contexte au curseur, apprentissage des corrections et conservation des enregistrements bruts activés.",
          "Confidentialité : l’éditeur affirme ne collecter aucune donnée et ne rien relayer par ses serveurs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le dépôt, le guide et les notes de version. PromptQuorum n’a ni installé ni testé OpenLess."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenLess",
        "content": "**Lisez la mention sur la signature et vérifiez la confidentialité avant la première dictée.**",
        "items": [
          "Absent de la page d’accueil : les [notes de version](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) indiquent une commande de terminal si Gatekeeper déclare l’application endommagée.",
          "Problème connu : un [signalement](https://github.com/Open-Less/openless/issues/1600) dit que le collage après dictée échoue sous Windows en 2.0.3 et 2.0.4 ; ouvert à la lecture.",
          "Prudence : les notes annoncent le contexte au curseur activé sur les nouvelles installations, alors que le [guide](https://github.com/Open-Less/openless/blob/beta/USAGE.md) le dit facultatif et désactivé. Vérifiez votre réglage.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review) pour un outil local plus étroit, [Amical](/fr/power-local-llm/amical-review) pour la dictée Whisper sur Mac et Windows.",
          "Ce que cette page ajoute : signature, réglages par défaut et voie locale au même endroit."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a pas vérifié les signalements."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "Qu’est-ce que OpenLess ?",
        "content": [
          "**OpenLess est une couche de dictée : vous parlez, un moteur transcrit et un modèle de langue facultatif réécrit le résultat avant insertion.** Avec un modèle audio, les deux étapes n’en font qu’une.",
          "Le code est publié sous AGPL-3.0 sur [Open-Less/openless](https://github.com/Open-Less/openless). Des installeurs stables existent pour macOS, Windows et Android ; le [guide d’installation](https://openless.top/en/docs/installation/) détaille les étapes pour iOS, HarmonyOS et Linux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargement sur la [page de la version 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "Comment l’obtenir": ".dmg pour Apple silicon ou Intel"
          },
          {
            "Option": "Windows 10+",
            "Comment l’obtenir": ".exe ou .msi (64 bits)"
          },
          {
            "Option": "Android 8+",
            "Comment l’obtenir": ".apk"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": ".deb ou .rpm (x86_64)"
          },
          {
            "Option": "iOS / HarmonyOS",
            "Comment l’obtenir": "Paquets non signés à signer soi-même"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openless.top](https://openless.top/en/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "Une bêta 2.0.5 a paru le 17 décembre 2026 ; cette page décrit la 2.0.4 stable."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**L’éditeur décrit ces fonctions dans le [README](https://github.com/Open-Less/openless#readme) ; aucune n’a été testée.**"
        ],
        "items": [
          "**Packs de style.** Des styles de réécriture pouvant changer selon l’application.",
          "**Dictée en continu.** La séquence suivante démarre pendant le traitement de la précédente.",
          "**Choix du fournisseur.** Nombreux services cloud et moteurs locaux ; les modèles locaux sur macOS sont dits expérimentaux.",
          "**Dictionnaire.** Vos noms et termes, avec des règles de correction."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le trajet de votre voix dépend des fournisseurs activés.** Avec vos clés d’API, les requêtes vont de l’appareil à ce fournisseur ; si un moteur local est en tête, la reconnaissance reste sur l’appareil. Les clés sont dans le gestionnaire d’identifiants du système et la synchronisation chiffrée est facultative."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "L’absence de collecte est une déclaration de l’éditeur. Aucune page de politique de confidentialité n’a été trouvée sur le site et PromptQuorum n’a pas inspecté le trafic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Ceux qui dictent de longs prompts** et veulent les voir structurés.",
          "**Les utilisateurs prêts à configurer des fournisseurs**, clés d’API ou modèle local.",
          "**Ceux qui acceptent un logiciel non signé** issu d’un dépôt public."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse.** L’éditeur annonce un post-traitement dès 0,3 seconde ; non mesuré.",
          "**Collecte de données.** La déclaration n’a pas été auditée.",
          "**Qualité sous Linux.** Un [signalement ouvert](https://github.com/Open-Less/openless/issues/1704) de décembre 2026 juge la version Linux presque inutilisable.",
          "**Entreprise.** Ni société ni pays trouvés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Modèles Whisper ou Parakeet locaux, collage dans toute application"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Offre gratuite + cloud payant / MIT",
            "Différence principale": "Dictée Whisper locale avec options cloud"
          },
          {
            "Application": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Achat unique / AGPL-3.0",
            "Différence principale": "Modèles locaux par défaut, cloud sur activation"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence sur la page de chaque projet. Aucune n’a été comparée en test à OpenLess."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenLess est-il gratuit ?",
            "a": "L’application et son code sont gratuits. Un service cloud connecté facture selon ses conditions."
          },
          {
            "q": "Pourquoi macOS dit-il que l’application est endommagée ?",
            "a": "Les notes de version l’expliquent par la signature ad hoc sans notarisation et donnent une commande qui retire la quarantaine. Ne l’exécutez que si vous faites confiance au fichier."
          },
          {
            "q": "La touche est-elle la même partout ?",
            "a": "Non. Le guide cite Option droite sur macOS et Contrôle droit sous Windows ; Linux passe par fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Pour un outil de dictée gratuit, OpenLess laisse une liberté rare de fournisseurs et permet de garder la reconnaissance sur l’appareil. En échange : de la configuration, des versions non signées ou non notariées et des réglages à contrôler. Pour une application locale plus petite, comparez d’abord Handy."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’OpenLess](https://openless.top/en/)",
          "[Version 2.0.4 et ses notes](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[Guide d’utilisation](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Ticket 1600 : collage sous Windows](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Handy](/fr/power-local-llm/handy-review) — dictée locale avec des modèles ouverts.",
          "[Amical](/fr/power-local-llm/amical-review) — dictée pour Mac et Windows.",
          "[VoiceTypr](/fr/power-local-llm/voicetypr-review) — dictée à achat unique avec modèles locaux.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Reseña de OpenLess: Mac sin notarizar, Windows sin firma",
    "seoTitle": "Reseña de OpenLess: Mac sin notarizar, Windows sin firma",
    "intro": "OpenLess es una app gratuita y de código abierto de entrada por voz: mantienes una tecla, hablas, sueltas y aparece texto limpio en el cursor. El [sitio oficial](https://openless.top/en/) destaca la velocidad. Las [notas de la 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) añaden lo que conviene saber antes: la versión de macOS no está notarizada por Apple, el instalador de Windows no está firmado y las instalaciones nuevas activan varias funciones de contexto y almacenamiento. Esta reseña se basa en esas fuentes, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenLess.",
    "metaDescription": "Reseña de OpenLess: dictado gratuito para Mac, Windows y más. La versión de Mac no está notarizada y la de Windows no lleva firma. Revísala.",
    "twitterDescription": "Reseña de OpenLess: sin notarizar en Mac, sin firma en Windows y varias funciones activas de fábrica. Lo que conviene saber antes de instalar.",
    "audience": "Quienes dictan mensajes o prompts largos y necesitan saber cómo está firmada la app, qué guarda por defecto y si puede trabajar en local.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OpenLess",
    "targetKeywords": [
      "reseña openless",
      "app openless",
      "entrada de voz openless",
      "alternativa libre a wispr flow",
      "openless reconocimiento local",
      "descargar openless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess es una app gratuita de entrada por voz con licencia AGPL para macOS, Windows, Linux, Android, iOS y HarmonyOS.** **Puede usar motores locales, pero la versión de Mac no está notarizada, el instalador de Windows no está firmado y sus ajustes de fábrica merecen una revisión.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OpenLess funcionar sin enviar el audio a la nube?",
        "answer": "Sí, según la guía: descarga un modelo de voz local en macOS o Windows, activa el proveedor local y colócalo el primero. Pulir el texto requiere otro modelo, una API en la nube o un servidor local compatible.",
        "bullets": [
          "La app es gratis; los proveedores en la nube cobran según sus condiciones.",
          "La versión estable 2.0.4 se publicó el 2 de diciembre de 2026.",
          "Instaladores para Mac y Windows, paquetes para Linux y Android."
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
        "label": "¿Qué es OpenLess?",
        "anchor": "what-is-openless"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "OpenLess es una app gratuita que convierte lo que dices, con una tecla pulsada, en texto pulido en el campo activo."
          },
          {
            "type": "plain-terms",
            "text": "Tú eliges los modelos, locales o en la nube, y conviene revisar qué graba y qué lee antes de usarla a diario."
          }
        ],
        "items": [
          "Versión: 2.0.4 estable (2 de diciembre de 2026); el repositorio tuvo cambios el 21 de diciembre de 2026.",
          "Firma: macOS con firma ad hoc sin notarizar; instalador de Windows sin firma.",
          "Ajustes en instalaciones nuevas: contexto del cursor, aprendizaje de tus correcciones y conservación del audio original activados.",
          "Privacidad: el autor afirma que no recoge datos y que nada pasa por sus servidores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, el repositorio, la guía y las notas de versión. PromptQuorum no ha instalado ni probado OpenLess."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenLess",
        "content": "**Lee la nota sobre la firma y revisa la privacidad antes del primer dictado.**",
        "items": [
          "No aparece en la portada: las [notas de versión](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) indican un comando de terminal si Gatekeeper dice que la app está dañada.",
          "Problema conocido: un [aviso de usuario](https://github.com/Open-Less/openless/issues/1600) dice que en Windows falla el pegado tras dictar en 2.0.3 y 2.0.4; seguía abierto.",
          "Precaución: las notas dan el contexto del cursor como activado en instalaciones nuevas, pero la [guía](https://github.com/Open-Less/openless/blob/beta/USAGE.md) lo llama opcional y desactivado. Comprueba tu ajuste.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review) como herramienta local más acotada, [Amical](/es/power-local-llm/amical-review) para dictado con Whisper en Mac y Windows.",
          "Qué añade esta página: firma, ajustes de fábrica y la vía local en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026. PromptQuorum no ha verificado avisos de usuarios."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "¿Qué es OpenLess?",
        "content": [
          "**OpenLess es una capa de dictado: hablas, un motor transcribe y un modelo de lenguaje opcional reescribe el resultado antes de insertarlo.** Con un modelo que admita audio, ambos pasos se hacen en uno.",
          "El código está con AGPL-3.0 en [Open-Less/openless](https://github.com/Open-Less/openless). Hay instaladores estables para macOS, Windows y Android; la [guía de instalación](https://openless.top/en/docs/installation/) detalla pasos extra para iOS, HarmonyOS y Linux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Descarga en la [página de la versión 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS 14+",
            "Cómo conseguirlo": ".dmg para Apple silicon o Intel"
          },
          {
            "Opción": "Windows 10+",
            "Cómo conseguirlo": ".exe o .msi (64 bits)"
          },
          {
            "Opción": "Android 8+",
            "Cómo conseguirlo": ".apk"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": ".deb o .rpm (x86_64)"
          },
          {
            "Opción": "iOS / HarmonyOS",
            "Cómo conseguirlo": "Paquetes sin firma que firmas tú"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openless.top](https://openless.top/en/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "El 17 de diciembre de 2026 salió una beta 2.0.5; esta página describe la 2.0.4 estable."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**El autor describe estas funciones en el [README](https://github.com/Open-Less/openless#readme); ninguna se ha probado.**"
        ],
        "items": [
          "**Paquetes de estilo.** Estilos de reescritura que pueden cambiar según la app.",
          "**Dictado continuo.** Empiezas el siguiente fragmento mientras se procesa el anterior.",
          "**Proveedores.** Muchos servicios en la nube y motores locales; en macOS los modelos locales figuran como experimentales.",
          "**Diccionario.** Tus nombres y términos, con reglas de corrección."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Adónde va tu voz depende de los proveedores activados.** Con tus claves de API, las peticiones van del dispositivo a ese proveedor; con un motor local en primer lugar, el reconocimiento se queda en el dispositivo. Las claves se guardan en el almacén de credenciales del sistema y la sincronización cifrada es opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Que OpenLess no recoge datos es una afirmación del autor. No se encontró una página de política de privacidad en el sitio y PromptQuorum no inspeccionó el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien dicta prompts largos** y quiere que salgan estructurados.",
          "**Usuarios dispuestos a configurar proveedores**, con claves de API o un modelo local.",
          "**Quien acepta software sin firma** de un repositorio público."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad.** El autor habla de un posprocesado desde 0,3 segundos; no se midió.",
          "**Recogida de datos.** La afirmación no se auditó.",
          "**Calidad en Linux.** Un [aviso abierto](https://github.com/Open-Less/openless/issues/1704) de diciembre de 2026 dice que la versión de Linux es casi inutilizable.",
          "**Empresa.** No se encontró sociedad ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Modelos Whisper o Parakeet locales, pega en cualquier app"
          },
          {
            "App": "[Amical](/es/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Nivel gratis + nube de pago / MIT",
            "Diferencia principal": "Dictado local con Whisper y funciones opcionales en la nube"
          },
          {
            "App": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Pago único / AGPL-3.0",
            "Diferencia principal": "Modelos locales por defecto, nube solo si la activas"
          }
        ],
        "note": "Comprueba plataformas, precio y licencia en la página de cada proyecto. Ninguna se probó frente a OpenLess."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenLess es gratis?",
            "a": "La app y su código son gratuitos. Un servicio en la nube que conectes cobra según sus condiciones."
          },
          {
            "q": "¿Por qué macOS dice que la app está dañada?",
            "a": "Las notas de versión lo atribuyen a la firma ad hoc sin notarización y dan un comando que quita la cuarentena. Ejecútalo solo si confías en la descarga."
          },
          {
            "q": "¿La tecla es igual en todos los sistemas?",
            "a": "No. La guía indica la tecla Opción derecha en macOS y Control derecho en Windows; Linux usa fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenLess da una libertad de proveedores poco común en un dictado gratuito y permite dejar el reconocimiento en el dispositivo. A cambio exige configuración, compilaciones sin firma o sin notarizar y revisar los ajustes. Si buscas una app local más pequeña, compara antes Handy."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de OpenLess](https://openless.top/en/)",
          "[Versión 2.0.4 y sus notas](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[Guía de uso](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Incidencia 1600: pegado en Windows](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Handy](/es/power-local-llm/handy-review) — dictado local con modelos abiertos.",
          "[Amical](/es/power-local-llm/amical-review) — dictado para Mac y Windows.",
          "[VoiceTypr](/es/power-local-llm/voicetypr-review) — dictado de pago único con modelos locales.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Análise do OpenLess: Mac sem notarização da Apple",
    "seoTitle": "Análise do OpenLess: Mac sem notarização da Apple",
    "intro": "O OpenLess é um app gratuito e de código aberto de entrada por voz: segure uma tecla, fale, solte, e o texto limpo aparece no cursor. O [site oficial](https://openless.top/en/) destaca a velocidade. As [notas da versão 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) acrescentam o que vale saber antes: a versão para macOS não é notarizada pela Apple, o instalador do Windows não é assinado e instalações novas ativam várias funções de contexto e armazenamento. Esta análise se baseia nessas fontes, lidas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OpenLess.",
    "metaDescription": "Análise do OpenLess: ditado gratuito para Mac, Windows e outros sistemas. No Mac não há notarização e o instalador do Windows não tem assinatura.",
    "twitterDescription": "Análise do OpenLess: sem notarização no Mac, sem assinatura no Windows e várias funções ativas por padrão. O que saber antes de instalar.",
    "audience": "Para quem dita mensagens ou prompts longos e precisa saber como o app é assinado, o que ele guarda por padrão e se pode funcionar localmente.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OpenLess",
    "targetKeywords": [
      "openless análise",
      "app openless",
      "entrada de voz openless",
      "alternativa livre ao wispr flow",
      "openless reconhecimento local",
      "baixar openless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**O OpenLess é um app gratuito de entrada por voz, sob AGPL, para macOS, Windows, Linux, Android, iOS e HarmonyOS.** **Ele pode usar mecanismos locais, mas a versão do Mac não é notarizada, o instalador do Windows não é assinado e os padrões merecem uma conferida.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenLess funciona sem enviar o áudio para a nuvem?",
        "answer": "Sim, segundo o guia: baixe um modelo de voz local no macOS ou no Windows, ative o provedor local e coloque-o no topo. O acabamento do texto pede outro modelo, uma API na nuvem ou um servidor local compatível.",
        "bullets": [
          "O app é gratuito; provedores de nuvem cobram conforme seus termos.",
          "A versão estável 2.0.4 saiu em 2 de dezembro de 2026.",
          "Instaladores para Mac e Windows, pacotes para Linux e Android."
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
        "label": "O que é o OpenLess?",
        "anchor": "what-is-openless"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O OpenLess é um app gratuito que transforma a fala, com a tecla pressionada, em texto polido no campo ativo."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe os modelos, locais ou na nuvem, e vale conferir o que ele grava e lê antes do uso diário."
          }
        ],
        "items": [
          "Versão: 2.0.4 estável (2 de dezembro de 2026); o repositório teve commits em 21 de dezembro de 2026.",
          "Assinatura: macOS com assinatura ad hoc e sem notarização; instalador do Windows sem assinatura.",
          "Padrões em instalações novas: contexto do cursor, aprendizado com correções e guarda do áudio bruto ligados.",
          "Privacidade: o desenvolvedor afirma não coletar dados e não retransmitir nada por servidor próprio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório, no guia e nas notas de versão. A PromptQuorum não instalou nem testou o OpenLess."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenLess",
        "content": "**Leia o aviso sobre assinatura e confira a privacidade antes do primeiro ditado.**",
        "items": [
          "Não está na página inicial: as [notas de versão](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) indicam um comando de terminal se o Gatekeeper disser que o app está danificado.",
          "Problema conhecido: um [relato de usuário](https://github.com/Open-Less/openless/issues/1600) diz que a colagem falha no Windows após o ditado nas versões 2.0.3 e 2.0.4; estava aberto.",
          "Atenção: as notas listam o contexto do cursor como ligado em instalações novas, mas o [guia](https://github.com/Open-Less/openless/blob/beta/USAGE.md) o chama de opcional e desligado. Confira a sua configuração.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review) como ferramenta local mais enxuta, [Amical](/pt/power-local-llm/amical-review) para ditado com Whisper no Mac e no Windows.",
          "O que esta página acrescenta: assinatura, padrões e o caminho local em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. A PromptQuorum não verificou relatos de usuários."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "O que é o OpenLess?",
        "content": [
          "**O OpenLess é uma camada de ditado: você fala, um mecanismo transcreve e um modelo de linguagem opcional reescreve o resultado antes de inserir.** Com um modelo que aceita áudio, as duas etapas viram uma.",
          "O código está sob AGPL-3.0 em [Open-Less/openless](https://github.com/Open-Less/openless). Há instaladores estáveis para macOS, Windows e Android; o [guia de instalação](https://openless.top/en/docs/installation/) traz passos extras para iOS, HarmonyOS e Linux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**Baixe na [página da versão 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS 14+",
            "Como obter": ".dmg para Apple silicon ou Intel"
          },
          {
            "Opção": "Windows 10+",
            "Como obter": ".exe ou .msi (64 bits)"
          },
          {
            "Opção": "Android 8+",
            "Como obter": ".apk"
          },
          {
            "Opção": "Linux",
            "Como obter": ".deb ou .rpm (x86_64)"
          },
          {
            "Opção": "iOS / HarmonyOS",
            "Como obter": "Pacotes sem assinatura para você assinar"
          },
          {
            "Opção": "Site",
            "Como obter": "[openless.top](https://openless.top/en/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "Uma beta 2.0.5 saiu em 17 de dezembro de 2026; esta página descreve a 2.0.4 estável."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**O desenvolvedor descreve estas funções no [README](https://github.com/Open-Less/openless#readme); nenhuma foi testada.**"
        ],
        "items": [
          "**Pacotes de estilo.** Estilos de reescrita que podem mudar conforme o app.",
          "**Ditado contínuo.** O próximo trecho começa enquanto o anterior é processado.",
          "**Provedores.** Muitos serviços de nuvem e mecanismos locais; no macOS os modelos locais aparecem como experimentais.",
          "**Dicionário.** Seus nomes e termos, com regras de correção."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Para onde sua voz vai depende dos provedores ativados.** Com suas chaves de API, os pedidos vão do aparelho ao provedor; com um mecanismo local em primeiro lugar, o reconhecimento fica no aparelho. As chaves ficam no cofre de credenciais do sistema e a sincronização criptografada é opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A afirmação de que o OpenLess não coleta dados é do desenvolvedor. Não foi encontrada uma página de política de privacidade no site e a PromptQuorum não inspecionou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem dita prompts longos** e quer vê-los estruturados.",
          "**Usuários dispostos a configurar provedores**, com chaves de API ou modelo local.",
          "**Quem aceita software sem assinatura** vindo de um repositório público."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade.** O desenvolvedor fala em pós-processamento a partir de 0,3 segundo; não foi medido.",
          "**Coleta de dados.** A afirmação não foi auditada.",
          "**Qualidade no Linux.** Um [relato aberto](https://github.com/Open-Less/openless/issues/1704) de dezembro de 2026 diz que a versão Linux é quase inutilizável.",
          "**Empresa.** Não foram encontrados empresa nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Modelos Whisper ou Parakeet locais, cola em qualquer app"
          },
          {
            "App": "[Amical](/pt/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Plano grátis + nuvem paga / MIT",
            "Principal diferença": "Ditado local com Whisper e recursos opcionais na nuvem"
          },
          {
            "App": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Compra única / AGPL-3.0",
            "Principal diferença": "Modelos locais por padrão, nuvem só se ativada"
          }
        ],
        "note": "Confira plataformas, preço e licença na página de cada projeto. Nenhum foi testado contra o OpenLess."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenLess é gratuito?",
            "a": "O app e o código são gratuitos. Um serviço de nuvem que você conectar cobra conforme os próprios termos."
          },
          {
            "q": "Por que o macOS diz que o app está danificado?",
            "a": "As notas de versão atribuem isso à assinatura ad hoc sem notarização e trazem um comando que remove a quarentena. Execute só se confiar no download."
          },
          {
            "q": "A tecla é igual em todos os sistemas?",
            "a": "Não. O guia cita a tecla Option direita no macOS e Control direito no Windows; o Linux usa fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenLess oferece uma liberdade de provedores incomum em um ditado gratuito e permite manter o reconhecimento no aparelho. Em troca, pede configuração, instalação de versões sem assinatura ou notarização e revisão dos padrões. Para um app local menor, compare o Handy primeiro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OpenLess](https://openless.top/en/)",
          "[Versão 2.0.4 e notas](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[Guia de uso](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Issue 1600: colagem no Windows](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Handy](/pt/power-local-llm/handy-review) — ditado local com modelos abertos.",
          "[Amical](/pt/power-local-llm/amical-review) — ditado para Mac e Windows.",
          "[VoiceTypr](/pt/power-local-llm/voicetypr-review) — ditado em compra única com modelos locais.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenLessレビュー：未公証と初期設定に注意",
    "seoTitle": "OpenLessレビュー：未公証と初期設定に注意",
    "intro": "OpenLessは無料・オープンソースの音声入力アプリです。キーを押しながら話して離すと、整えられた文章がカーソル位置に入ります。[公式サイト](https://openless.top/en/)は速さを前面に出しています。一方、[2.0.4のリリースノート](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)には先に知るべき点があります。macOS版はAppleの公証がなく、Windowsのインストーラーは未署名で、新規インストールでは文脈取得や保存の機能がいくつか有効になります。本レビューは2026年12月25日に確認したこれらの資料に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "OpenLessレビュー：MacやWindowsなどで使える無料の音声入力アプリ。Mac版は未公証、Windows版は未署名です。導入前の注意点を整理します。",
    "twitterDescription": "OpenLessレビュー：Macは未公証、Windowsは未署名、初期状態で有効な機能もあります。インストール前に確認したい点です。",
    "audience": "長いプロンプトや文章を音声で入力したく、署名状況、初期状態の保存内容、ローカルで動くかを知りたい方向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLess レビュー",
    "targetKeywords": [
      "openless レビュー",
      "openless アプリ",
      "openless 音声入力",
      "wispr flow 代替 オープンソース",
      "openless ローカル認識",
      "openless ダウンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLessは、macOS・Windows・Linux・Android・iOS・HarmonyOS向けのAGPLの無料音声入力アプリです。** **ローカル認識も使えますが、Mac版は未公証、Windows版は未署名で、初期設定は確認が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenLessは音声をクラウドに送らずに使えますか？",
        "answer": "ユーザーガイドによると可能です。macOSかWindowsでローカル音声モデルを入手し、ローカルの提供元を有効にして一番上に移します。文章の整形には別のモデルが必要で、クラウドAPIか互換のローカルサーバーを使います。",
        "bullets": [
          "アプリは無料で、クラウド事業者は各社の条件で課金します。",
          "安定版2.0.4は2026年12月2日公開です。",
          "MacとWindowsのインストーラー、LinuxとAndroidのパッケージがあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenLessとは",
        "anchor": "what-is-openless"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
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
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
            "text": "OpenLessは、キーを押して話した内容を整えて入力欄に書き込む無料アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "音声と文章のモデルはローカルかクラウドを自分で選びます。日常利用の前に、何を記録し読み取るかを確認してください。"
          }
        ],
        "items": [
          "バージョン：安定版2.0.4（2026年12月2日）。リポジトリは2026年12月21日にも更新されています。",
          "署名：macOSはアドホック署名のみで未公証、Windowsは未署名。",
          "新規インストールの初期状態：カーソル周辺の文脈、修正からの学習、元の録音の保存が有効。",
          "プライバシー：開発者はデータを収集せず、自社サーバーも経由しないと説明しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、ガイド、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenLessをインストールする前に",
        "content": "**署名の注意を読み、最初の入力の前にプライバシー設定を確認してください。**",
        "items": [
          "トップページにない点：[リリースノート](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)は、Gatekeeperがアプリを破損と表示した場合のターミナルコマンドを案内しています。",
          "既知の問題：2.0.3と2.0.4のWindows版で、入力後の貼り付けに失敗するという[利用者の報告](https://github.com/Open-Less/openless/issues/1600)があり、確認時点で未解決でした。",
          "注意：リリースノートは新規インストールで文脈取得が有効としていますが、[ガイド](https://github.com/Open-Less/openless/blob/beta/USAGE.md)は任意で初期状態はオフと説明しています。自分の設定を確認してください。",
          "代替：シンプルなローカルツールなら[Handy](/ja/power-local-llm/handy-review)、MacとWindowsのWhisper入力なら[Amical](/ja/power-local-llm/amical-review)。",
          "このページで補う点：署名状況、初期設定、ローカルで使う方法をまとめています。"
        ],
        "note": "2026年12月25日に確認。利用者の報告は検証していません。"
      },
      "overview": {
        "id": "what-is-openless",
        "title": "OpenLessとは",
        "content": [
          "**OpenLessは音声入力の層です。話した内容を認識エンジンが書き起こし、任意の言語モデルが整えてから挿入します。** 音声対応モデルなら1段階で処理できます。",
          "コードはAGPL-3.0で[Open-Less/openless](https://github.com/Open-Less/openless)にあります。安定版はmacOS・Windows・Androidがそろい、iOS・HarmonyOS・Linuxの追加手順は[インストールガイド](https://openless.top/en/docs/installation/)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ダウンロードは[2.0.4のリリースページ](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)から。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS 14以降",
            "入手方法": "AppleシリコンまたはIntel用.dmg"
          },
          {
            "項目": "Windows 10以降",
            "入手方法": ".exeまたは.msi（64ビット）"
          },
          {
            "項目": "Android 8以降",
            "入手方法": ".apk"
          },
          {
            "項目": "Linux",
            "入手方法": ".debまたは.rpm（x86_64）"
          },
          {
            "項目": "iOS／HarmonyOS",
            "入手方法": "自分で署名する未署名パッケージ"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openless.top](https://openless.top/en/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Open-Less/openless)（AGPL-3.0）"
          }
        ],
        "note": "2026年12月17日に2.0.5ベータが出ています。本ページは安定版2.0.4を扱います。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下は開発者が[README](https://github.com/Open-Less/openless#readme)で説明する機能で、テストしていません。**"
        ],
        "items": [
          "**スタイルパック。** アプリごとに自動で切り替えられる書き換えスタイル。",
          "**連続入力。** 前の処理中に次の録音を始められます。",
          "**提供元の選択。** 多数のクラウドサービスとローカルエンジン。macOSのローカルモデルは実験的と表示されます。",
          "**辞書。** 固有名詞や用語、修正ルールを登録できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**音声の送信先は有効にした提供元で決まります。** 自分のAPIキーを使うと端末からその事業者へ送られ、ローカルエンジンが先頭なら認識は端末内で行われます。キーはOSの資格情報ストアに保存され、暗号化同期は任意です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "データを収集しないというのは開発者の説明です。サイトにプライバシーポリシーのページは見つからず、PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**長いプロンプトを話して**構造化したい方。",
          "**APIキーやローカルモデル**の設定をいとわない方。",
          "**公開リポジトリの未署名ソフト**を扱える方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度。** 開発者は後処理が最短0.3秒としていますが、測定していません。",
          "**データ収集。** 説明は監査されていません。",
          "**Linux版の品質。** 2026年12月の[未解決報告](https://github.com/Open-Less/openless/issues/1704)は、ほぼ使えないとしています。",
          "**運営会社。** 会社名や国は確認できませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisperやParakeetで任意のアプリに貼り付け"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "無料枠＋有料クラウド／MIT",
            "主な違い": "ローカルWhisper入力と任意のクラウド機能"
          },
          {
            "アプリ": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "買い切り／AGPL-3.0",
            "主な違い": "標準はローカルモデル、クラウドは任意"
          }
        ],
        "note": "対応OS・価格・ライセンスは各プロジェクトのページで確認してください。OpenLessとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenLessは無料ですか？",
            "a": "アプリとソースコードは無料です。接続したクラウドサービスは各社の条件で課金します。"
          },
          {
            "q": "macOSで破損と表示されるのはなぜですか？",
            "a": "リリースノートは、アドホック署名で未公証のためと説明し、隔離属性を外すコマンドを示しています。ダウンロード元を信頼する場合だけ実行してください。"
          },
          {
            "q": "ホットキーはどのOSでも同じですか？",
            "a": "違います。ガイドではmacOSは右Option、Windowsは右Controlが初期値で、Linuxはfcitx5を使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "無料の音声入力としては提供元の自由度が高く、認識を端末内にとどめる方法もあります。その代わり、設定の手間、未署名や未公証のビルド、初期設定の確認が必要です。小さくローカル専用のアプリを望むなら、先にHandyと比べてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenLess公式サイト](https://openless.top/en/)",
          "[リリース2.0.4とノート](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[ユーザーガイド](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[Issue 1600：Windowsの貼り付け報告](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handy](/ja/power-local-llm/handy-review) — オープンモデルによるローカル音声入力。",
          "[Amical](/ja/power-local-llm/amical-review) — MacとWindows向けの音声入力。",
          "[VoiceTypr](/ja/power-local-llm/voicetypr-review) — ローカルモデル対応の買い切り型。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenLess 评测：安装包未公证与默认设置须知",
    "seoTitle": "OpenLess 评测：安装包未公证与默认设置须知",
    "intro": "OpenLess 是一款免费开源的语音输入应用：按住快捷键说话，松开后整理好的文字出现在光标处。[官网](https://openless.top/en/)主打速度。[2.0.4 发布说明](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)则补充了安装前应知道的事：macOS 版本未经 Apple 公证，Windows 安装包未签名，新安装会默认开启多项上下文与存储功能。本文依据 2026 年 12 月 25 日读取的这些资料；PromptQuorum 未安装也未测试过 OpenLess。",
    "metaDescription": "OpenLess 评测：支持 Mac、Windows 等系统的免费语音输入。Mac 版未经公证，Windows 安装包未签名，安装前应先检查默认设置。",
    "twitterDescription": "OpenLess 评测：Mac 未公证、Windows 未签名，多项功能默认开启。安装前请先看发布说明。",
    "audience": "需要口述长提示词或消息，并想知道应用签名情况、默认保存什么以及能否本地运行的用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLess 评测",
    "targetKeywords": [
      "openless 评测",
      "openless 应用",
      "openless 语音输入",
      "wispr flow 开源替代",
      "openless 本地识别",
      "openless 下载"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess 是一款 AGPL 许可的免费语音输入应用，支持 macOS、Windows、Linux、Android、iOS 和 HarmonyOS。** **它可以使用本地识别引擎，但 Mac 版未经公证、Windows 安装包未签名，默认设置值得检查。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenLess 能不把音频发到云端吗？",
        "answer": "按用户指南可以：在 macOS 或 Windows 下载本地语音模型，启用本地提供方并拖到列表首位。文字润色需要另一个模型，可用云端 API 或兼容的本地服务器。",
        "bullets": [
          "应用免费；云服务商按各自条款收费。",
          "稳定版 2.0.4 发布于 2026 年 12 月 2 日。",
          "提供 Mac 和 Windows 安装包，以及 Linux 和 Android 软件包。"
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
        "label": "什么是 OpenLess？",
        "anchor": "what-is-openless"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "替代方案",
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
            "text": "OpenLess 是免费应用，按住快捷键说话即可把润色后的文字写入当前输入框。"
          },
          {
            "type": "plain-terms",
            "text": "语音与语言模型由你选择，本地或云端；日常使用前请检查它记录和读取哪些内容。"
          }
        ],
        "items": [
          "版本：稳定版 2.0.4（2026 年 12 月 2 日）；仓库在 2026 年 12 月 21 日仍有提交。",
          "签名：macOS 仅临时签名且未公证；Windows 安装包未签名。",
          "新安装默认值：光标上下文、从修改中学习、保留原始录音均开启。",
          "隐私说法：开发者称不收集用户数据，也不经由自家服务器中转。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、代码仓库、用户指南和发布说明。PromptQuorum 未安装也未测试过 OpenLess。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenLess 之前",
        "content": "**首次听写前请阅读签名说明并检查隐私设置。**",
        "items": [
          "首页没有突出：[发布说明](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)提示，若 Gatekeeper 称应用已损坏，需要在终端执行命令。",
          "已知问题：一份[用户报告](https://github.com/Open-Less/openless/issues/1600)称 2.0.3 和 2.0.4 在 Windows 上听写后粘贴失败；读取时仍未关闭。",
          "注意：发布说明称新安装默认开启光标上下文，而[用户指南](https://github.com/Open-Less/openless/blob/beta/USAGE.md)称它是可选项、默认关闭。请核对你自己的设置。",
          "替代方案：更单纯的本地工具看 [Handy](/zh/power-local-llm/handy-review)，Mac 和 Windows 上的 Whisper 听写看 [Amical](/zh/power-local-llm/amical-review)。",
          "本页补充：把签名状态、默认设置和本地方案放在一起。"
        ],
        "note": "读取于 2026 年 12 月 25 日。用户报告未经核实。"
      },
      "overview": {
        "id": "what-is-openless",
        "title": "什么是 OpenLess？",
        "content": [
          "**OpenLess 是一层听写工具：你说话，识别引擎转写，可选的语言模型改写后再插入。** 使用支持音频的模型时两步合一。",
          "代码以 AGPL-3.0 许可发布在 [Open-Less/openless](https://github.com/Open-Less/openless)。macOS、Windows 和 Android 有稳定安装包；iOS、HarmonyOS 和 Linux 的额外步骤见[安装指南](https://openless.top/en/docs/installation/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在 [2.0.4 发布页面](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS 14+",
            "获取方式": "Apple 芯片或 Intel 版 .dmg"
          },
          {
            "项目": "Windows 10+",
            "获取方式": ".exe 或 .msi（64 位）"
          },
          {
            "项目": "Android 8+",
            "获取方式": ".apk"
          },
          {
            "项目": "Linux",
            "获取方式": ".deb 或 .rpm（x86_64）"
          },
          {
            "项目": "iOS／HarmonyOS",
            "获取方式": "需自行签名的未签名包"
          },
          {
            "项目": "官网",
            "获取方式": "[openless.top](https://openless.top/en/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Open-Less/openless)（AGPL-3.0）"
          }
        ],
        "note": "2026 年 12 月 17 日发布了 2.0.5 测试版；本页介绍的是稳定版 2.0.4。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能由开发者在 [README](https://github.com/Open-Less/openless#readme) 中说明，均未测试。**"
        ],
        "items": [
          "**风格包。** 改写风格可按应用自动切换。",
          "**连续听写。** 上一段处理时即可开始下一段。",
          "**提供方选择。** 多种云服务与本地引擎；macOS 本地模型标注为实验性。",
          "**词典。** 自定义人名、术语和纠正规则。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**语音发往哪里取决于你启用的提供方。** 使用自己的 API 密钥时请求从设备直达该服务商；本地引擎排在首位时识别留在设备上。密钥保存在系统凭据库中，加密云同步为可选项。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "不收集用户数据是开发者的说法。网站上未找到单独的隐私政策页面，PromptQuorum 也未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**经常口述长提示词**并希望结构化的人。",
          "**愿意配置提供方**（API 密钥或本地模型）的用户。",
          "**能接受公开仓库的未签名软件**的人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度。** 开发者称后处理最快 0.3 秒；未经测量。",
          "**数据收集。** 该说法未经审计。",
          "**Linux 质量。** 2026 年 12 月的一份[未关闭报告](https://github.com/Open-Less/openless/issues/1704)称 Linux 版几乎无法使用。",
          "**运营主体。** 未找到公司或国家信息。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "本地 Whisper 或 Parakeet 模型，粘贴到任意应用"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "免费档＋付费云端／MIT",
            "主要区别": "本地 Whisper 听写，云功能可选"
          },
          {
            "应用": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "一次性付费／AGPL-3.0",
            "主要区别": "默认本地模型，云端需手动开启"
          }
        ],
        "note": "请在各项目页面核对平台、价格和许可证。未与 OpenLess 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenLess 免费吗？",
            "a": "应用和源代码免费。接入的云服务按其条款收费。"
          },
          {
            "q": "为什么 macOS 提示应用已损坏？",
            "a": "发布说明称这是因为临时签名且未公证，并给出移除隔离标记的命令。只有在信任下载来源时才执行。"
          },
          {
            "q": "各系统快捷键相同吗？",
            "a": "不同。指南称 macOS 默认是右 Option，Windows 是右 Control，Linux 使用 fcitx5。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "作为免费听写工具，OpenLess 的提供方自由度很高，也能让识别留在设备上。代价是需要配置、安装未签名或未公证的版本并检查默认值。想要更小巧的纯本地应用，可先比较 Handy。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenLess 官网](https://openless.top/en/)",
          "[2.0.4 版本及说明](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[用户指南](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[问题 1600：Windows 粘贴报告](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy](/zh/power-local-llm/handy-review) — 使用开放模型的本地听写。",
          "[Amical](/zh/power-local-llm/amical-review) — 面向 Mac 和 Windows 的听写。",
          "[VoiceTypr](/zh/power-local-llm/voicetypr-review) — 支持本地模型的一次性付费听写。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة OpenLess: بلا توثيق Apple ولا توقيع Windows",
    "seoTitle": "مراجعة OpenLess: بلا توثيق Apple ولا توقيع Windows",
    "intro": "OpenLess تطبيق إدخال صوتي مجاني مفتوح المصدر: اضغط مطولًا على مفتاح وتحدث ثم اتركه، فيظهر نص منقّح عند المؤشر. يركّز [الموقع الرسمي](https://openless.top/en/) على السرعة، بينما تضيف [ملاحظات الإصدار 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) ما ينبغي معرفته أولًا: نسخة macOS غير موثّقة من Apple، ومثبّت Windows غير موقّع، والتثبيت الجديد يفعّل عدة مزايا للسياق والتخزين. تعتمد المراجعة على هذه المصادر كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة OpenLess: إدخال صوتي مجاني لـMac وWindows وغيرهما. نسخة Mac غير موثّقة ومثبّت Windows غير موقّع. راجع الإعدادات قبل الاستخدام.",
    "twitterDescription": "مراجعة OpenLess: غير موثّق على Mac وغير موقّع على Windows، ومزايا مفعّلة افتراضيًا. اعرف ذلك قبل التثبيت.",
    "audience": "من يملي رسائل أو أوامر طويلة ويحتاج إلى معرفة حالة التوقيع وما يُحفظ افتراضيًا وهل يمكنه العمل محليًا.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenLess",
    "targetKeywords": [
      "مراجعة openless",
      "تطبيق openless",
      "الإدخال الصوتي openless",
      "بديل مفتوح المصدر لـ wispr flow",
      "التعرف المحلي openless",
      "تنزيل openless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess تطبيق إدخال صوتي مجاني برخصة AGPL لأنظمة macOS وWindows وLinux وAndroid وiOS وHarmonyOS.** **يمكنه استخدام محركات محلية، لكن نسخة Mac غير موثّقة ومثبّت Windows غير موقّع وإعداداته الافتراضية تستحق المراجعة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenLess دون إرسال الصوت إلى السحابة؟",
        "answer": "نعم وفق دليل المستخدم: نزّل نموذج صوت محليًا على macOS أو Windows وفعّل المزوّد المحلي وضعه في أعلى القائمة. أما تنقيح النص فيحتاج نموذجًا آخر، إما API سحابية أو خادمًا محليًا متوافقًا.",
        "bullets": [
          "التطبيق مجاني، والمزوّدون السحابيون يحاسبون وفق شروطهم.",
          "صدر الإصدار المستقر 2.0.4 في 2 ديسمبر 2026.",
          "مثبّتات لـMac وWindows وحزم لـLinux وAndroid."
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
        "label": "ما هو OpenLess؟",
        "anchor": "what-is-openless"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "قراءة ذات صلة",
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
            "text": "OpenLess تطبيق مجاني يحوّل كلامك أثناء الضغط على مفتاح إلى نص منقّح في الحقل النشط."
          },
          {
            "type": "plain-terms",
            "text": "أنت تختار النماذج محلية أو سحابية، ويستحسن التحقق مما يسجّله ويقرؤه قبل الاستخدام اليومي."
          }
        ],
        "items": [
          "الإصدار: المستقر 2.0.4 (2 ديسمبر 2026)، وشهد المستودع تعديلات في 21 ديسمبر 2026.",
          "التوقيع: macOS بتوقيع مؤقت دون توثيق، ومثبّت Windows غير موقّع.",
          "الافتراضي في التثبيت الجديد: سياق المؤشر والتعلّم من تعديلاتك وحفظ التسجيلات الأصلية مفعّلة.",
          "الخصوصية: يقول المطوّر إنه لا يجمع بيانات المستخدم ولا يمرر شيئًا عبر خادمه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والمستودع ودليل المستخدم وملاحظات الإصدار. لم تثبّت PromptQuorum تطبيق OpenLess ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenLess",
        "content": "**اقرأ ملاحظة التوقيع وراجع إعدادات الخصوصية قبل أول إملاء.**",
        "items": [
          "لا يظهر في الصفحة الرئيسية: تذكر [ملاحظات الإصدار](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri) أمرًا طرفيًا إذا قال Gatekeeper إن التطبيق تالف.",
          "مشكلة معروفة: يفيد [بلاغ مستخدم](https://github.com/Open-Less/openless/issues/1600) بفشل اللصق على Windows بعد الإملاء في 2.0.3 و2.0.4، وكان مفتوحًا عند القراءة.",
          "احذر: تذكر ملاحظات الإصدار أن سياق المؤشر مفعّل في التثبيت الجديد، بينما يصفه [دليل المستخدم](https://github.com/Open-Less/openless/blob/beta/USAGE.md) بأنه اختياري ومعطّل. تحقق من إعدادك.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) أداة محلية أبسط، و[Amical](/ar/power-local-llm/amical-review) للإملاء بـWhisper على Mac وWindows.",
          "ما تضيفه هذه الصفحة: حالة التوقيع والإعدادات الافتراضية والمسار المحلي في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم تتحقق PromptQuorum من بلاغات المستخدمين."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "ما هو OpenLess؟",
        "content": [
          "**OpenLess طبقة إملاء: تتحدث فيفرّغ المحرك كلامك، ويعيد نموذج لغوي اختياري صياغته قبل إدراجه.** ومع نموذج يقبل الصوت تصبح الخطوتان واحدة.",
          "الشيفرة برخصة AGPL-3.0 في [Open-Less/openless](https://github.com/Open-Less/openless). تتوفر مثبّتات مستقرة لـmacOS وWindows وAndroid، ويشرح [دليل التثبيت](https://openless.top/en/docs/installation/) خطوات إضافية لـiOS وHarmonyOS وLinux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**التنزيل من [صفحة الإصدار 2.0.4](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS 14+",
            "طريقة الحصول عليه": "ملف ‎.dmg لمعالجات Apple أو Intel"
          },
          {
            "الخيار": "Windows 10+",
            "طريقة الحصول عليه": "‎.exe أو ‎.msi (64 بت)"
          },
          {
            "الخيار": "Android 8+",
            "طريقة الحصول عليه": "‎.apk"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "‎.deb أو ‎.rpm (x86_64)"
          },
          {
            "الخيار": "iOS / HarmonyOS",
            "طريقة الحصول عليه": "حزم غير موقّعة توقّعها بنفسك"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[openless.top](https://openless.top/en/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "صدرت نسخة تجريبية 2.0.5 في 17 ديسمبر 2026، وهذه الصفحة تصف المستقر 2.0.4."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**يصف المطوّر هذه المزايا في [ملف README](https://github.com/Open-Less/openless#readme)، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**حزم الأساليب.** أساليب إعادة صياغة يمكن أن تتبدل حسب التطبيق.",
          "**إملاء متواصل.** تبدأ المقطع التالي أثناء معالجة السابق.",
          "**اختيار المزوّد.** خدمات سحابية كثيرة ومحركات محلية، والنماذج المحلية على macOS موسومة بأنها تجريبية.",
          "**القاموس.** أسماؤك ومصطلحاتك مع قواعد تصحيح."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وجهة صوتك تتوقف على المزوّدين المفعّلين.** بمفاتيح API الخاصة بك تذهب الطلبات من جهازك إلى المزوّد، وإذا كان محرك محلي أولًا يبقى التعرف على الجهاز. تُحفظ المفاتيح في مخزن بيانات الاعتماد، والمزامنة السحابية المشفرة اختيارية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "القول بأن OpenLess لا يجمع بيانات المستخدم تصريح من المطوّر. لم تُعثر على صفحة سياسة خصوصية في الموقع، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يملي أوامر طويلة** ويريدها منظمة.",
          "**المستعدون لإعداد المزوّدين** بمفاتيح API أو نموذج محلي.",
          "**من يتقبل برنامجًا غير موقّع** من مستودع عام."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة.** يذكر المطوّر معالجة لاحقة تبدأ من 0.3 ثانية، ولم تُقس.",
          "**جمع البيانات.** لم يُدقَّق التصريح.",
          "**جودة Linux.** [بلاغ مفتوح](https://github.com/Open-Less/openless/issues/1704) من ديسمبر 2026 يصف نسخة Linux بأنها شبه غير قابلة للاستخدام.",
          "**الجهة المشغّلة.** لم تُعثر على شركة أو دولة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "أبرز فرق": "نماذج Whisper أو Parakeet محلية ولصق في أي تطبيق"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "خطة مجانية وسحابة مدفوعة / MIT",
            "أبرز فرق": "إملاء محلي بـWhisper مع مزايا سحابية اختيارية"
          },
          {
            "التطبيق": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "دفعة واحدة / AGPL-3.0",
            "أبرز فرق": "نماذج محلية افتراضيًا والسحابة اختيارية"
          }
        ],
        "note": "تحقق من المنصات والسعر والترخيص في صفحة كل مشروع. لم يُختبر أي منها مقابل OpenLess."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenLess مجاني؟",
            "a": "التطبيق وشيفرته مجانيان، والخدمة السحابية التي تربطها تحاسبك وفق شروطها."
          },
          {
            "q": "لماذا يقول macOS إن التطبيق تالف؟",
            "a": "تعزو ملاحظات الإصدار ذلك إلى التوقيع المؤقت دون توثيق، وتذكر أمرًا يزيل وسم الحجر. لا تنفّذه إلا إذا وثقت بالملف."
          },
          {
            "q": "هل المفتاح نفسه في كل الأنظمة؟",
            "a": "لا. يذكر الدليل مفتاح Option الأيمن افتراضيًا على macOS وControl الأيمن على Windows، ويستخدم Linux أداة fcitx5."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يمنح OpenLess حرية مزوّدين نادرة في أداة إملاء مجانية ويتيح إبقاء التعرف على الجهاز. والمقابل إعداد وتثبيت نسخ غير موقّعة أو غير موثّقة ومراجعة الإعدادات. إن أردت تطبيقًا محليًا أصغر فقارن Handy أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OpenLess](https://openless.top/en/)",
          "[الإصدار 2.0.4 وملاحظاته](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[دليل المستخدم](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[البلاغ 1600: اللصق على Windows](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Handy](/ar/power-local-llm/handy-review) — إملاء محلي بنماذج مفتوحة.",
          "[Amical](/ar/power-local-llm/amical-review) — إملاء لأجهزة Mac وWindows.",
          "[VoiceTypr](/ar/power-local-llm/voicetypr-review) — إملاء بدفعة واحدة مع نماذج محلية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenLess 리뷰: 미공증 설치 파일과 기본 설정 주의",
    "seoTitle": "OpenLess 리뷰: 미공증 설치 파일과 기본 설정 주의",
    "intro": "OpenLess는 무료 오픈소스 음성 입력 앱입니다. 단축키를 누른 채 말하고 놓으면 정리된 텍스트가 커서 위치에 나타납니다. [공식 웹사이트](https://openless.top/en/)는 속도를 앞세웁니다. [2.0.4 릴리스 노트](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)에는 먼저 알아야 할 점이 있습니다. macOS 빌드는 Apple 공증을 받지 않았고, Windows 설치 파일은 서명되지 않았으며, 새로 설치하면 여러 문맥·저장 기능이 켜집니다. 이 리뷰는 2026년 12월 25일에 확인한 해당 자료를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OpenLess 리뷰: Mac, Windows 등에서 쓰는 무료 음성 입력 앱입니다. Mac 빌드는 미공증, Windows 설치 파일은 미서명입니다.",
    "twitterDescription": "OpenLess 리뷰: Mac 미공증, Windows 미서명, 기본으로 켜진 기능들. 설치 전에 확인할 내용입니다.",
    "audience": "긴 프롬프트나 메시지를 받아쓰며 서명 상태, 기본 저장 항목, 로컬 작동 여부를 알아야 하는 분을 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLess 리뷰",
    "targetKeywords": [
      "openless 리뷰",
      "openless 앱",
      "openless 음성 입력",
      "wispr flow 오픈소스 대안",
      "openless 로컬 인식",
      "openless 다운로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Android"
    ],
    "leadAnswerBlock": "**OpenLess는 macOS, Windows, Linux, Android, iOS, HarmonyOS용 AGPL 무료 음성 입력 앱입니다.** **로컬 인식 엔진을 쓸 수 있지만 Mac 빌드는 미공증, Windows 설치 파일은 미서명이며 기본 설정은 확인이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenLess는 음성을 클라우드로 보내지 않고 쓸 수 있습니까?",
        "answer": "사용자 가이드에 따르면 가능합니다. macOS나 Windows에서 로컬 음성 모델을 내려받고 로컬 제공자를 켠 뒤 목록 맨 위로 옮깁니다. 문장 다듬기에는 별도 모델이 필요하며 클라우드 API나 호환 로컬 서버를 씁니다.",
        "bullets": [
          "앱은 무료이고 클라우드 업체는 각자 조건에 따라 과금합니다.",
          "안정 버전 2.0.4는 2026년 12월 2일에 나왔습니다.",
          "Mac·Windows 설치 파일과 Linux·Android 패키지가 있습니다."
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
        "label": "OpenLess란?",
        "anchor": "what-is-openless"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenLess는 키를 누른 채 한 말을 다듬어 현재 입력란에 써 주는 무료 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "음성·언어 모델은 로컬이나 클라우드 중에서 직접 고르며, 매일 쓰기 전에 무엇을 기록하고 읽는지 확인해야 합니다."
          }
        ],
        "items": [
          "버전: 안정판 2.0.4(2026년 12월 2일). 저장소에는 2026년 12월 21일에도 커밋이 있었습니다.",
          "서명: macOS는 애드혹 서명만 있고 미공증, Windows 설치 파일은 미서명.",
          "새 설치의 기본값: 커서 문맥, 수정 내용 학습, 원본 녹음 보관이 켜져 있습니다.",
          "개인정보: 개발자는 사용자 데이터를 수집하지 않고 자체 서버를 거치지 않는다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 저장소, 사용자 가이드, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenLess 설치 전에 확인할 것",
        "content": "**첫 받아쓰기 전에 서명 안내를 읽고 개인정보 설정을 확인하십시오.**",
        "items": [
          "첫 화면에 없는 내용: [릴리스 노트](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)는 Gatekeeper가 앱이 손상됐다고 하면 터미널 명령을 실행하라고 안내합니다.",
          "알려진 문제: [사용자 보고](https://github.com/Open-Less/openless/issues/1600)에 따르면 Windows에서 2.0.3과 2.0.4는 받아쓰기 후 붙여넣기에 실패합니다. 확인 당시 열려 있었습니다.",
          "주의: 릴리스 노트는 새 설치에서 커서 문맥이 켜진다고 하지만 [사용자 가이드](https://github.com/Open-Less/openless/blob/beta/USAGE.md)는 선택 사항이며 꺼져 있다고 설명합니다. 직접 설정을 확인하십시오.",
          "대안: 더 단순한 로컬 도구는 [Handy](/ko/power-local-llm/handy-review), Mac·Windows의 Whisper 받아쓰기는 [Amical](/ko/power-local-llm/amical-review).",
          "이 페이지가 더하는 것: 서명 상태, 기본 설정, 로컬 사용법을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. 사용자 보고는 검증하지 않았습니다."
      },
      "overview": {
        "id": "what-is-openless",
        "title": "OpenLess란?",
        "content": [
          "**OpenLess는 받아쓰기 계층입니다. 말하면 인식 엔진이 변환하고, 선택한 언어 모델이 다듬은 뒤 삽입합니다.** 음성을 받는 모델을 쓰면 한 단계로 끝납니다.",
          "코드는 AGPL-3.0으로 [Open-Less/openless](https://github.com/Open-Less/openless)에 공개돼 있습니다. macOS, Windows, Android는 안정 설치 파일이 있고 iOS, HarmonyOS, Linux의 추가 절차는 [설치 가이드](https://openless.top/en/docs/installation/)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[2.0.4 릴리스 페이지](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)에서 내려받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS 14+",
            "받는 방법": "Apple 실리콘 또는 Intel용 .dmg"
          },
          {
            "항목": "Windows 10+",
            "받는 방법": ".exe 또는 .msi (64비트)"
          },
          {
            "항목": "Android 8+",
            "받는 방법": ".apk"
          },
          {
            "항목": "Linux",
            "받는 방법": ".deb 또는 .rpm (x86_64)"
          },
          {
            "항목": "iOS / HarmonyOS",
            "받는 방법": "직접 서명해야 하는 미서명 패키지"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[openless.top](https://openless.top/en/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Open-Less/openless) (AGPL-3.0)"
          }
        ],
        "note": "2026년 12월 17일에 2.0.5 베타가 나왔습니다. 이 페이지는 안정판 2.0.4를 다룹니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 기능은 개발자가 [README](https://github.com/Open-Less/openless#readme)에서 설명한 것으로 테스트하지 않았습니다.**"
        ],
        "items": [
          "**스타일 팩.** 앱에 따라 자동 전환되는 다시쓰기 스타일.",
          "**연속 받아쓰기.** 앞 녹음을 처리하는 동안 다음 녹음을 시작합니다.",
          "**제공자 선택.** 여러 클라우드 서비스와 로컬 엔진. macOS 로컬 모델은 실험 기능으로 표시됩니다.",
          "**사전.** 이름·용어와 교정 규칙을 등록합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**음성이 어디로 가는지는 켠 제공자에 달려 있습니다.** 자신의 API 키를 쓰면 요청이 기기에서 해당 업체로 가고, 로컬 엔진이 맨 위면 인식은 기기에서 이뤄집니다. 키는 시스템 자격 증명 저장소에 보관되며 암호화 동기화는 선택 사항입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "데이터를 수집하지 않는다는 것은 개발자의 설명입니다. 사이트에서 별도 개인정보 처리방침 페이지를 찾지 못했고, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**긴 프롬프트를 받아써** 구조화하려는 분.",
          "**API 키나 로컬 모델** 설정을 감수할 수 있는 분.",
          "**공개 저장소의 미서명 소프트웨어**를 다룰 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도.** 개발자는 후처리가 최단 0.3초라고 하지만 측정하지 않았습니다.",
          "**데이터 수집.** 해당 설명은 감사되지 않았습니다.",
          "**Linux 품질.** 2026년 12월의 [열린 보고](https://github.com/Open-Less/openless/issues/1704)는 Linux 빌드를 거의 쓸 수 없다고 합니다.",
          "**운영 주체.** 회사나 국가 정보를 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper·Parakeet 모델로 어느 앱에나 붙여넣기"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "무료 등급 + 유료 클라우드 / MIT",
            "주요 차이": "로컬 Whisper 받아쓰기와 선택형 클라우드 기능"
          },
          {
            "앱": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "일회성 구매 / AGPL-3.0",
            "주요 차이": "기본은 로컬 모델, 클라우드는 선택"
          }
        ],
        "note": "플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. OpenLess와 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenLess는 무료입니까?",
            "a": "앱과 소스 코드는 무료입니다. 연결한 클라우드 서비스는 자체 조건으로 과금합니다."
          },
          {
            "q": "macOS가 앱이 손상됐다고 하는 이유는 무엇입니까?",
            "a": "릴리스 노트는 애드혹 서명에 공증이 없기 때문이라며 격리 표시를 지우는 명령을 안내합니다. 내려받은 파일을 신뢰할 때만 실행하십시오."
          },
          {
            "q": "단축키는 운영체제마다 같습니까?",
            "a": "다릅니다. 가이드에 따르면 macOS는 오른쪽 Option, Windows는 오른쪽 Control이 기본이며 Linux는 fcitx5를 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "무료 받아쓰기 도구치고 제공자 선택이 매우 자유롭고, 인식을 기기에 두는 방법도 있습니다. 대신 설정이 필요하고 미서명·미공증 빌드를 설치하며 기본값을 점검해야 합니다. 더 작은 로컬 전용 앱을 원한다면 Handy를 먼저 비교하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenLess 웹사이트](https://openless.top/en/)",
          "[2.0.4 릴리스와 노트](https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri)",
          "[사용자 가이드](https://github.com/Open-Less/openless/blob/beta/USAGE.md)",
          "[README](https://github.com/Open-Less/openless#readme)",
          "[이슈 1600: Windows 붙여넣기 보고](https://github.com/Open-Less/openless/issues/1600)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy](/ko/power-local-llm/handy-review) — 오픈 모델을 쓰는 로컬 받아쓰기.",
          "[Amical](/ko/power-local-llm/amical-review) — Mac·Windows용 받아쓰기.",
          "[VoiceTypr](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 지원하는 일회성 구매 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
