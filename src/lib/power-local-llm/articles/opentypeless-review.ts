// OpenTypeless review
// Slug: opentypeless-review
// Facts read 2026-12-25 from opentypeless.com (home, pricing, privacy, terms, about, download, docs; robots.txt bars only /api/, not requested),
// github.com/tover0314-w/opentypeless (README, LICENSE, source, release v1.1.101, issues 125 and 171). Not hands-on tested. No founder badge.
// Paid plans are billed in USD on the maker page; non-EN blocks carry the canonical fallback note.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.opentypeless.com/en',
    nugget: { angle: 'no speech model is built in', fact: 'No speech model ships inside the app: the README lists local speech as Whisper-compatible transcription endpoints the user runs, such as Speaches, plus Apple Speech as system speech on macOS.', sourceUrl: 'https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints', readDate: '2026-12-25' },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review: No Speech Model Is Built In",
    seoTitle: "OpenTypeless Review: No Speech Model Is Built In",
    intro: "OpenTypeless is an open-source voice typing app for desktop that types what you say into other programs. This review covers what it takes to run it on your own hardware, where audio and text go, what it costs and how it compares.",
    metaDescription: "OpenTypeless review: open-source AI voice typing for desktop. No speech model is built in and the free cloud trial is 15 minutes. Price and data.",
    twitterDescription: "OpenTypeless review: bring your own local server, your own key or the paid cloud. Sources checked, not hands-on tested.",
    audience: "People who want open-source voice typing and are willing to set up their own speech and text model servers.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "open source voice typing",
      "typeless alternative",
      "local dictation app"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless is an MIT-licensed voice typing app for macOS, Windows and Linux that works with cloud providers or your own local servers.** No speech model is built in: local recognition means Apple Speech on a Mac or a Whisper-compatible server you run yourself. This review rests on the maker’s pages and repository, not on hands-on testing.",
    quickAnswerTop: {
      "en": {
        "question": "Can OpenTypeless process speech offline?",
        "answer": "Yes, with your own speech server such as Speaches, or Apple Speech on a Mac that supports on-device recognition. Text polishing then needs a local model server such as Ollama. The app does not ship a speech model.",
        "bullets": [
          "Desktop app is free and MIT licensed.",
          "Cloud trial: 15 minutes of speech, once; Pro is $4.99 a month.",
          "Release 1.1.101 is dated December 20, 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install OpenTypeless",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What OpenTypeless Does",
        "anchor": "what-is"
      },
      {
        "label": "Where Your Audio and Text Go",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless vs. Alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless turns speech into typed text in other programs, using a speech and a text model that you choose."
          },
          {
            "type": "plain-terms",
            "text": "Press a shortcut, speak, and the text is inserted where you are working. An optional AI step tidies it up."
          }
        ],
        "items": [
          "Open source under the MIT license.",
          "Desktop builds for macOS, Windows and Linux.",
          "On Windows and Linux, local use needs your own speech server.",
          "The free managed cloud trial is 15 minutes, one time.",
          "Windows installers carry no publisher signature.",
          "An open issue reports that AI polish can drop negations."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenTypeless",
        "content": [
          "**Get the installer from the download page or GitHub Releases.** The latest release has DMG, EXE, MSI, AppImage, DEB and RPM files."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[opentypeless.com](https://www.opentypeless.com/en)"
          },
          {
            "Item": "Download",
            "Link": "[opentypeless.com/en/download](https://www.opentypeless.com/en/download)"
          },
          {
            "Item": "Pricing",
            "Link": "[opentypeless.com/en/pricing](https://www.opentypeless.com/en/pricing)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[opentypeless.com/en/privacy](https://www.opentypeless.com/en/privacy)"
          },
          {
            "Item": "License",
            "Link": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "The desktop app is free. The maker lists Pro at $4.99 a month and a one-time Lifetime plan at $89.99 for its managed cloud. Checked December 25, 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenTypeless",
        "content": "**Decide first where speech recognition should run, because the app itself does not include a model.**",
        "items": [
          "What the front page does not lead with: outside macOS, local speech means a [Whisper-compatible endpoint](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints) that you start and supply with models. On a Mac, Apple Speech is the other route.",
          "Known limit: an open [issue](https://github.com/tover0314-w/opentypeless/issues/125) says the polish step can drop negations; the maintainer added a prompt-level mitigation and does not guarantee meaning is kept.",
          "Be careful: the [release notes](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101) say Windows installers have no Authenticode signature, so Windows may warn about an unknown publisher.",
          "Alternatives: [Handy](/power-local-llm/handy-review), [OpenWhispr](/power-local-llm/openwhispr-review) or [Amical](/power-local-llm/amical-review).",
          "What this page adds: the local setup, data flow, price and limits in one place."
        ],
        "note": "Read on December 25, 2026; PromptQuorum has not installed or tested OpenTypeless."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenTypeless"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenTypeless": "1.1.101, December 20, 2026"
          },
          {
            "Attribute": "License",
            "OpenTypeless": "MIT"
          },
          {
            "Attribute": "Platform",
            "OpenTypeless": "macOS 12+, Windows 10+ (x64), Linux (x86_64, ARM64)"
          },
          {
            "Attribute": "Runs",
            "OpenTypeless": "Your local server, your own API key, or managed cloud"
          },
          {
            "Attribute": "Languages",
            "OpenTypeless": "99, per the maker; depends on the speech model"
          },
          {
            "Attribute": "CPU-only use",
            "OpenTypeless": "Depends on the speech server you run"
          },
          {
            "Attribute": "Price",
            "OpenTypeless": "Free; Pro $4.99/month; Lifetime $89.99"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What OpenTypeless Does",
        "content": [
          "**OpenTypeless records after a shortcut and inserts the result into the program you are using.** If automatic typing fails, the text stays in the clipboard.",
          "It can translate what you say, rewrite selected text by voice and answer a single spoken question in a small floating card.",
          "A local dictionary with correction rules handles names and terms, and writing styles can differ per application.",
          "On Linux under Wayland, typing into other programs needs a helper tool such as wtype or kwtype, according to the README."
        ]
      },
      "details": {
        "id": "details",
        "title": "Where Your Audio and Text Go",
        "content": [
          "**The route you configure decides who receives your audio and text.** The points below come from the privacy policy and README; PromptQuorum did not inspect network traffic."
        ],
        "columns": [
          "Setup",
          "What happens (maker)"
        ],
        "rows": [
          {
            "Setup": "Local servers",
            "What happens (maker)": "Requests go to the address you set, for example localhost"
          },
          {
            "Setup": "Own API key",
            "What happens (maker)": "Requests go directly to the provider you configure"
          },
          {
            "Setup": "Managed cloud",
            "What happens (maker)": "Processing runs through opentypeless.com"
          },
          {
            "Setup": "History",
            "What happens (maker)": "Stored on your computer when enabled"
          },
          {
            "Setup": "Apple Speech (macOS)",
            "What happens (maker)": "System recognition; the code requires on-device mode where the Mac supports it"
          },
          {
            "Setup": "API keys",
            "What happens (maker)": "System credential vault where available, with a local fallback"
          },
          {
            "Setup": "Diagnostics",
            "What happens (maker)": "Signed-in cloud users only, can be turned off; no audio or text"
          }
        ],
        "items": [
          "Local servers and your own keys need no OpenTypeless account.",
          "The local setup example is Speaches with a faster-whisper large-v3 model, plus Ollama for text.",
          "Check rules on recording and confidential data before dictating; this is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless vs. Alternatives",
        "content": [
          "These dictation apps are also in the directory. Prices follow each app’s own listing."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "OpenTypeless",
            "Pick it when": "You want to pick the speech and text models yourself",
            "Price": "Freemium"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want on-device recognition without running a server",
            "Price": "Free"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Pick it when": "You want local models managed inside the app",
            "Price": "Freemium"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Pick it when": "You want local dictation on Mac or Windows with optional cloud",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenTypeless free?",
            "a": "The desktop app is free and MIT licensed. The managed cloud has a one-time trial and paid plans. Providers you connect by key bill you directly."
          },
          {
            "q": "Which local servers does it work with?",
            "a": "Speech: Whisper-compatible transcription endpoints, with a Speaches preset. Text: Ollama and compatible local endpoints."
          },
          {
            "q": "Does it run on Linux?",
            "a": "Yes, as AppImage, DEB and RPM for x86_64 and ARM64. PromptQuorum has not tested them."
          },
          {
            "q": "Who makes OpenTypeless?",
            "a": "An independent developer who publishes on GitHub as tover0314. The legal pages name no company or country."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenTypeless gives you a free desktop app with a free choice of speech and text providers, including local ones.",
          "The price of that freedom is setup: offline use takes local servers, or Apple Speech for recognition on a Mac, and the managed cloud trial is short. PromptQuorum has not tested accuracy.",
          "Choose it if you already run a local model server or plan to; otherwise look at an app with a built-in model."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenTypeless home page](https://www.opentypeless.com/en)",
          "[Pricing page](https://www.opentypeless.com/en/pricing)",
          "[Privacy policy](https://www.opentypeless.com/en/privacy)",
          "[Terms of service](https://www.opentypeless.com/en/terms)",
          "[About page](https://www.opentypeless.com/en/about)",
          "[Documentation](https://www.opentypeless.com/en/docs)",
          "[GitHub README](https://github.com/tover0314-w/opentypeless)",
          "[License file](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[Release 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Issue 125: polish step and negations](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Audio AI Compared](/power-local-llm/local-llm-voice-audio-compared)",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review: Ohne eingebautes Sprachmodell",
    seoTitle: "OpenTypeless Review: Ohne eingebautes Sprachmodell",
    intro: "OpenTypeless ist eine quelloffene Diktier-App für den Desktop, die Gesprochenes in andere Programme schreibt. Dieser Beitrag zeigt, was der Betrieb auf eigener Hardware verlangt, wohin Audio und Text gehen, was die App kostet und wie sie sich vergleicht.",
    metaDescription: "OpenTypeless Review: quelloffenes KI-Diktat für den Desktop. Kein Sprachmodell eingebaut, der Cloud-Test umfasst 15 Minuten. Preise und Daten.",
    twitterDescription: "OpenTypeless Review: eigener lokaler Server, eigener Schlüssel oder bezahlte Cloud. Quellen geprüft, nicht selbst getestet.",
    audience: "Alle, die quelloffene Spracheingabe wollen und bereit sind, eigene Sprach- und Textmodell-Server einzurichten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "open source spracheingabe",
      "typeless alternative",
      "lokale diktier app"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless ist eine Diktier-App unter MIT-Lizenz für macOS, Windows und Linux, die mit Cloud-Anbietern oder eigenen lokalen Servern arbeitet.** Ein Sprachmodell ist nicht eingebaut: Lokale Erkennung heißt Apple Speech am Mac oder ein eigener Whisper-kompatibler Server. Grundlage sind Herstellerseiten und Repository, keine eigene Erprobung.",
    quickAnswerTop: {
      "de": {
        "question": "Kann OpenTypeless Sprache offline verarbeiten?",
        "answer": "Ja, mit eigenem Sprachserver wie Speaches oder mit Apple Speech auf einem Mac, der Erkennung auf dem Gerät unterstützt. Die Textglättung braucht dann einen lokalen Modellserver wie Ollama. Die App bringt kein Sprachmodell mit.",
        "bullets": [
          "Die Desktop-App ist kostenlos und MIT-lizenziert.",
          "Cloud-Test: einmalig 15 Minuten Sprache; Pro kostet laut Hersteller 4,99 US-Dollar im Monat.",
          "Version 1.1.101 stammt vom 20. Dezember 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenTypeless herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Bevor Sie OpenTypeless installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was OpenTypeless macht",
        "anchor": "what-is"
      },
      {
        "label": "Wohin Audio und Text gehen",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless und Alternativen",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless wandelt Sprache in Text in anderen Programmen um, mit einem Sprach- und einem Textmodell Ihrer Wahl."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken ein Tastenkürzel, sprechen, und der Text erscheint dort, wo Sie arbeiten. Ein optionaler KI-Schritt glättet ihn."
          }
        ],
        "items": [
          "Quelloffen unter MIT-Lizenz.",
          "Desktop-Versionen für macOS, Windows und Linux.",
          "Unter Windows und Linux braucht der lokale Betrieb einen eigenen Sprachserver.",
          "Der kostenlose Cloud-Test umfasst einmalig 15 Minuten.",
          "Die Windows-Installer haben keine Herausgebersignatur.",
          "Laut einem offenen Issue kann die KI-Glättung Verneinungen verlieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenTypeless herunterladen",
        "content": [
          "**Laden Sie den Installer von der Download-Seite oder aus den GitHub Releases.** Die neueste Version bietet DMG-, EXE-, MSI-, AppImage-, DEB- und RPM-Dateien."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[opentypeless.com](https://www.opentypeless.com/de)"
          },
          {
            "Punkt": "Download",
            "Link": "[opentypeless.com/de/download](https://www.opentypeless.com/de/download)"
          },
          {
            "Punkt": "Preise",
            "Link": "[opentypeless.com/de/pricing](https://www.opentypeless.com/de/pricing)"
          },
          {
            "Punkt": "GitHub Releases",
            "Link": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "Punkt": "Quellcode",
            "Link": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Link": "[opentypeless.com/de/privacy](https://www.opentypeless.com/de/privacy)"
          },
          {
            "Punkt": "Lizenz",
            "Link": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "Die Desktop-App ist kostenlos. Für die verwaltete Cloud nennt der Hersteller Pro zu 4,99 US-Dollar im Monat und einen Lifetime-Tarif zu einmalig 89,99 US-Dollar. Stand: 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenTypeless installieren",
        "content": "**Klären Sie zuerst, wo die Spracherkennung laufen soll, denn die App enthält selbst kein Modell.**",
        "items": [
          "Was die Startseite nicht voranstellt: Außerhalb von macOS bedeutet lokale Spracherkennung einen [Whisper-kompatiblen Endpunkt](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints), den Sie selbst starten und mit Modellen versorgen. Am Mac ist Apple Speech der zweite Weg.",
          "Bekannte Grenze: Laut einem offenen [Issue](https://github.com/tover0314-w/opentypeless/issues/125) kann die Textglättung Verneinungen verlieren; der Maintainer hat die Prompts nachgeschärft und garantiert nicht, dass der Sinn erhalten bleibt.",
          "Vorsicht: Laut den [Versionshinweisen](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101) haben die Windows-Installer keine Authenticode-Signatur, Windows kann also vor einem unbekannten Herausgeber warnen.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review), [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [Amical](/de/power-local-llm/amical-review).",
          "Was dieser Beitrag ergänzt: lokale Einrichtung, Datenfluss, Preis und Grenzen an einem Ort."
        ],
        "note": "Stand: 25. Dezember 2026; PromptQuorum hat OpenTypeless weder installiert noch getestet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenTypeless"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenTypeless": "1.1.101, 20. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OpenTypeless": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "OpenTypeless": "macOS 12+, Windows 10+ (x64), Linux (x86_64, ARM64)"
          },
          {
            "Merkmal": "Ausführung",
            "OpenTypeless": "Eigener lokaler Server, eigener API-Schlüssel oder verwaltete Cloud"
          },
          {
            "Merkmal": "Sprachen",
            "OpenTypeless": "99 laut Hersteller; abhängig vom Sprachmodell"
          },
          {
            "Merkmal": "Betrieb nur mit CPU",
            "OpenTypeless": "Hängt von Ihrem Sprachserver ab"
          },
          {
            "Merkmal": "Preis",
            "OpenTypeless": "Kostenlos; Pro 4,99 US-Dollar/Monat; Lifetime 89,99 US-Dollar"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was OpenTypeless macht",
        "content": [
          "**OpenTypeless nimmt nach einem Tastenkürzel auf und fügt das Ergebnis in das aktive Programm ein.** Klappt das automatische Tippen nicht, bleibt der Text in der Zwischenablage.",
          "Die App kann Gesprochenes übersetzen, markierten Text per Sprache umschreiben und eine einzelne gesprochene Frage in einer kleinen Karte beantworten.",
          "Ein lokales Wörterbuch mit Korrekturregeln kümmert sich um Namen und Fachbegriffe; Schreibstile können je Programm abweichen.",
          "Unter Linux mit Wayland braucht das Einfügen in andere Programme laut README ein Hilfswerkzeug wie wtype oder kwtype."
        ]
      },
      "details": {
        "id": "details",
        "title": "Wohin Audio und Text gehen",
        "content": [
          "**Der eingestellte Weg entscheidet, wer Audio und Text erhält.** Die Angaben stammen aus Datenschutzerklärung und README; PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "columns": [
          "Einrichtung",
          "Was geschieht (Hersteller)"
        ],
        "rows": [
          {
            "Einrichtung": "Lokale Server",
            "Was geschieht (Hersteller)": "Anfragen gehen an die eingestellte Adresse, etwa localhost"
          },
          {
            "Einrichtung": "Eigener API-Schlüssel",
            "Was geschieht (Hersteller)": "Anfragen gehen direkt an den gewählten Anbieter"
          },
          {
            "Einrichtung": "Verwaltete Cloud",
            "Was geschieht (Hersteller)": "Die Verarbeitung läuft über opentypeless.com"
          },
          {
            "Einrichtung": "Verlauf",
            "Was geschieht (Hersteller)": "Bei Aktivierung auf Ihrem Rechner gespeichert"
          },
          {
            "Einrichtung": "Apple Speech (macOS)",
            "Was geschieht (Hersteller)": "Systemerkennung; der Code verlangt die Erkennung auf dem Gerät, wenn der Mac sie unterstützt"
          },
          {
            "Einrichtung": "API-Schlüssel",
            "Was geschieht (Hersteller)": "Im Schlüsselspeicher des Systems, ersatzweise lokal"
          },
          {
            "Einrichtung": "Diagnosedaten",
            "Was geschieht (Hersteller)": "Nur angemeldete Cloud-Nutzer, abschaltbar; kein Audio und kein Text"
          }
        ],
        "items": [
          "Für lokale Server und eigene Schlüssel ist kein OpenTypeless-Konto nötig.",
          "Als lokales Beispiel nennt das README Speaches mit einem faster-whisper-large-v3-Modell und Ollama für Text.",
          "Prüfen Sie vor dem Diktieren die Regeln zu Aufnahmen und vertraulichen Daten; dies ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless und Alternativen",
        "content": [
          "Diese Diktier-Apps stehen ebenfalls im Verzeichnis. Die Preisangaben folgen den jeweiligen Einträgen."
        ],
        "columns": [
          "App",
          "Die richtige Wahl, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "OpenTypeless",
            "Die richtige Wahl, wenn": "Sie Sprach- und Textmodell selbst wählen möchten",
            "Preis": "Freemium"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Die richtige Wahl, wenn": "Sie Erkennung auf dem Gerät ohne eigenen Server möchten",
            "Preis": "Kostenlos"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Die richtige Wahl, wenn": "Sie lokale Modelle direkt in der App verwalten möchten",
            "Preis": "Freemium"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Die richtige Wahl, wenn": "Sie lokales Diktat auf Mac oder Windows mit optionaler Cloud möchten",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist OpenTypeless kostenlos?",
            "a": "Die Desktop-App ist kostenlos und MIT-lizenziert. Die verwaltete Cloud hat einen einmaligen Test und bezahlte Tarife. Anbieter, die Sie per Schlüssel anbinden, rechnen direkt mit Ihnen ab."
          },
          {
            "q": "Mit welchen lokalen Servern funktioniert die App?",
            "a": "Sprache: Whisper-kompatible Transkriptions-Endpunkte mit Speaches-Voreinstellung. Text: Ollama und kompatible lokale Endpunkte."
          },
          {
            "q": "Läuft die App unter Linux?",
            "a": "Ja, als AppImage, DEB und RPM für x86_64 und ARM64. PromptQuorum hat diese nicht getestet."
          },
          {
            "q": "Wer entwickelt OpenTypeless?",
            "a": "Ein unabhängiger Entwickler, der auf GitHub als tover0314 veröffentlicht. Die Rechtstexte nennen weder Firma noch Land."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenTypeless bietet eine kostenlose Desktop-App mit freier Wahl der Sprach- und Textanbieter, auch lokaler.",
          "Der Preis dafür ist die Einrichtung: Offline brauchen Sie lokale Server oder am Mac Apple Speech für die Erkennung, und der Cloud-Test ist kurz. PromptQuorum hat die Genauigkeit nicht geprüft.",
          "Wählen Sie die App, wenn Sie bereits einen lokalen Modellserver betreiben oder das planen; sonst lohnt eine App mit eingebautem Modell."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenTypeless Startseite](https://www.opentypeless.com/de)",
          "[Preisseite](https://www.opentypeless.com/de/pricing)",
          "[Datenschutzerklärung](https://www.opentypeless.com/de/privacy)",
          "[Nutzungsbedingungen](https://www.opentypeless.com/de/terms)",
          "[Über das Projekt](https://www.opentypeless.com/de/about)",
          "[Dokumentation](https://www.opentypeless.com/de/docs)",
          "[README auf GitHub](https://github.com/tover0314-w/opentypeless)",
          "[Lizenzdatei](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[Version 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Issue 125: Textglättung und Verneinungen](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale Sprach- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review : aucun modèle vocal intégré",
    seoTitle: "OpenTypeless Review : aucun modèle vocal intégré",
    intro: "OpenTypeless est une application de dictée open source pour ordinateur qui saisit vos paroles dans d’autres logiciels. Cet article explique ce qu’il faut pour l’exécuter sur votre matériel, où vont l’audio et le texte, ce qu’elle coûte et comment elle se compare.",
    metaDescription: "OpenTypeless Review : dictée IA open source sur ordinateur. Aucun modèle vocal intégré ; essai cloud de 15 minutes. Prix, données et limites.",
    twitterDescription: "OpenTypeless Review : votre serveur local, votre clé ou le cloud payant. Sources vérifiées, sans test pratique.",
    audience: "Les personnes qui veulent une saisie vocale open source et acceptent de configurer leurs propres serveurs de modèles.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "saisie vocale open source",
      "alternative à typeless",
      "dictée locale"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless est une application de dictée sous licence MIT pour macOS, Windows et Linux, qui fonctionne avec des fournisseurs cloud ou vos propres serveurs locaux.** Aucun modèle vocal n’est intégré : en local, c’est Apple Speech sur Mac ou un serveur compatible Whisper que vous lancez. Cet article s’appuie sur les pages de l’éditeur et le dépôt, sans test pratique.",
    quickAnswerTop: {
      "fr": {
        "question": "OpenTypeless peut-il traiter la voix hors ligne ?",
        "answer": "Oui, avec votre propre serveur vocal comme Speaches, ou Apple Speech sur un Mac qui gère la reconnaissance sur l’appareil. La mise au propre demande alors un serveur de modèles local comme Ollama. L’application ne fournit pas de modèle vocal.",
        "bullets": [
          "Application de bureau gratuite sous licence MIT.",
          "Essai cloud : 15 minutes de parole, une seule fois ; Pro à 4,99 dollars américains par mois.",
          "La version 1.1.101 date du 20 décembre 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer OpenTypeless",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait OpenTypeless",
        "anchor": "what-is"
      },
      {
        "label": "Où vont votre audio et votre texte",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless et ses alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless transforme la parole en texte dans d’autres logiciels, avec un modèle vocal et un modèle de texte de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci, vous parlez, et le texte s’insère là où vous travaillez. Une étape IA facultative le met au propre."
          }
        ],
        "items": [
          "Code ouvert sous licence MIT.",
          "Versions de bureau pour macOS, Windows et Linux.",
          "Sous Windows et Linux, l’usage local demande votre propre serveur vocal.",
          "L’essai gratuit du cloud se limite à 15 minutes, une fois.",
          "Les installateurs Windows n’ont pas de signature d’éditeur.",
          "Un ticket ouvert signale que la mise au propre peut supprimer des négations."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OpenTypeless",
        "content": [
          "**Récupérez l’installateur sur la page de téléchargement ou dans les GitHub Releases.** La dernière version propose des fichiers DMG, EXE, MSI, AppImage, DEB et RPM."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[opentypeless.com](https://www.opentypeless.com/fr)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[opentypeless.com/fr/download](https://www.opentypeless.com/fr/download)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[opentypeless.com/fr/pricing](https://www.opentypeless.com/fr/pricing)"
          },
          {
            "Élément": "GitHub Releases",
            "Lien": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[opentypeless.com/fr/privacy](https://www.opentypeless.com/fr/privacy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "L’application de bureau est gratuite. Pour son cloud géré, l’éditeur indique Pro à 4,99 dollars par mois et une formule à vie à 89,99 dollars en un paiement. Vérifié le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenTypeless",
        "content": "**Décidez d’abord où doit tourner la reconnaissance vocale, car l’application n’embarque aucun modèle.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : hors macOS, la reconnaissance locale suppose un [point d’accès compatible Whisper](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints) que vous lancez et alimentez en modèles. Sur Mac, Apple Speech est l’autre voie.",
          "Limite connue : un [ticket](https://github.com/tover0314-w/opentypeless/issues/125) ouvert indique que la mise au propre peut supprimer des négations ; le mainteneur a renforcé les consignes sans garantir que le sens soit conservé.",
          "À surveiller : selon les [notes de version](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101), les installateurs Windows n’ont pas de signature Authenticode ; Windows peut signaler un éditeur inconnu.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [Amical](/fr/power-local-llm/amical-review).",
          "Ce que cette page ajoute : installation locale, parcours des données, prix et limites au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OpenTypeless."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "OpenTypeless"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OpenTypeless": "1.1.101, 20 décembre 2026"
          },
          {
            "Critère": "Licence",
            "OpenTypeless": "MIT"
          },
          {
            "Critère": "Plateforme",
            "OpenTypeless": "macOS 12+, Windows 10+ (x64), Linux (x86_64, ARM64)"
          },
          {
            "Critère": "Exécution",
            "OpenTypeless": "Serveur local, clé API personnelle ou cloud géré"
          },
          {
            "Critère": "Langues",
            "OpenTypeless": "99 selon l’éditeur ; dépend du modèle vocal"
          },
          {
            "Critère": "Usage sur CPU seul",
            "OpenTypeless": "Dépend du serveur vocal que vous lancez"
          },
          {
            "Critère": "Prix",
            "OpenTypeless": "Gratuit ; Pro 4,99 dollars/mois ; à vie 89,99 dollars"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait OpenTypeless",
        "content": [
          "**OpenTypeless enregistre après un raccourci et insère le résultat dans le logiciel actif.** Si la saisie automatique échoue, le texte reste dans le presse-papiers.",
          "L’application peut traduire vos paroles, réécrire à la voix un texte sélectionné et répondre à une question orale unique dans une petite fenêtre.",
          "Un dictionnaire local avec règles de correction gère les noms et les termes ; le style d’écriture peut varier selon l’application.",
          "Sous Linux avec Wayland, la saisie dans d’autres logiciels demande selon le README un outil comme wtype ou kwtype."
        ]
      },
      "details": {
        "id": "details",
        "title": "Où vont votre audio et votre texte",
        "content": [
          "**Le circuit configuré détermine qui reçoit l’audio et le texte.** Les informations viennent de la politique de confidentialité et du README ; PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Configuration",
          "Ce qui se passe (éditeur)"
        ],
        "rows": [
          {
            "Configuration": "Serveurs locaux",
            "Ce qui se passe (éditeur)": "Les requêtes vont à l’adresse indiquée, par exemple localhost"
          },
          {
            "Configuration": "Clé API personnelle",
            "Ce qui se passe (éditeur)": "Les requêtes vont directement au fournisseur choisi"
          },
          {
            "Configuration": "Cloud géré",
            "Ce qui se passe (éditeur)": "Le traitement passe par opentypeless.com"
          },
          {
            "Configuration": "Historique",
            "Ce qui se passe (éditeur)": "Stocké sur votre ordinateur s’il est activé"
          },
          {
            "Configuration": "Apple Speech (macOS)",
            "Ce qui se passe (éditeur)": "Reconnaissance du système ; le code impose le mode sur l’appareil si le Mac le permet"
          },
          {
            "Configuration": "Clés API",
            "Ce qui se passe (éditeur)": "Coffre d’identifiants du système, avec repli local"
          },
          {
            "Configuration": "Diagnostics",
            "Ce qui se passe (éditeur)": "Utilisateurs connectés au cloud seulement, désactivables ; ni audio ni texte"
          }
        ],
        "items": [
          "Les serveurs locaux et vos propres clés ne demandent pas de compte OpenTypeless.",
          "L’exemple local du README utilise Speaches avec un modèle faster-whisper large-v3, et Ollama pour le texte.",
          "Vérifiez les règles sur l’enregistrement et les données confidentielles avant de dicter ; ceci n’est pas un avis juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless et ses alternatives",
        "content": [
          "Ces applications de dictée figurent aussi dans l’annuaire. Les prix suivent la fiche de chacune."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "OpenTypeless",
            "À choisir si": "Vous voulez choisir vous-même les modèles vocal et de texte",
            "Prix": "Freemium"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une reconnaissance sur l’appareil sans serveur à gérer",
            "Prix": "Gratuit"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "À choisir si": "Vous voulez gérer les modèles locaux dans l’application",
            "Prix": "Freemium"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "À choisir si": "Vous voulez dicter en local sur Mac ou Windows avec cloud facultatif",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenTypeless est-il gratuit ?",
            "a": "L’application de bureau est gratuite et sous licence MIT. Le cloud géré offre un essai unique et des formules payantes. Les fournisseurs reliés par clé vous facturent directement."
          },
          {
            "q": "Avec quels serveurs locaux fonctionne-t-il ?",
            "a": "Voix : points d’accès de transcription compatibles Whisper, avec un préréglage Speaches. Texte : Ollama et points d’accès locaux compatibles."
          },
          {
            "q": "Fonctionne-t-il sous Linux ?",
            "a": "Oui, en AppImage, DEB et RPM pour x86_64 et ARM64. PromptQuorum ne les a pas testés."
          },
          {
            "q": "Qui développe OpenTypeless ?",
            "a": "Un développeur indépendant qui publie sur GitHub sous le nom tover0314. Les pages légales ne nomment ni société ni pays."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenTypeless offre une application de bureau gratuite avec libre choix des fournisseurs vocaux et de texte, y compris locaux.",
          "La contrepartie est la configuration : hors ligne, il faut des serveurs locaux, ou Apple Speech pour la reconnaissance sur Mac, et l’essai cloud est court. PromptQuorum n’a pas testé la précision.",
          "Choisissez-le si vous exploitez déjà un serveur de modèles local ou comptez le faire ; sinon, regardez une application avec modèle intégré."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil OpenTypeless](https://www.opentypeless.com/fr)",
          "[Page des tarifs](https://www.opentypeless.com/fr/pricing)",
          "[Politique de confidentialité](https://www.opentypeless.com/fr/privacy)",
          "[Conditions d’utilisation](https://www.opentypeless.com/fr/terms)",
          "[Page À propos](https://www.opentypeless.com/fr/about)",
          "[Documentation](https://www.opentypeless.com/fr/docs)",
          "[README sur GitHub](https://github.com/tover0314-w/opentypeless)",
          "[Fichier de licence](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[Version 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Ticket 125 : mise au propre et négations](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif IA vocale et audio en local](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review: sin modelo de voz incorporado",
    seoTitle: "OpenTypeless Review: sin modelo de voz incorporado",
    intro: "OpenTypeless es una app de dictado de código abierto para escritorio que escribe lo que dices en otros programas. Este análisis explica qué hace falta para ejecutarla en tu equipo, adónde van el audio y el texto, cuánto cuesta y cómo se compara.",
    metaDescription: "OpenTypeless Review: dictado con IA de código abierto para escritorio. No trae modelo de voz; prueba en la nube de 15 minutos. Precio y datos.",
    twitterDescription: "OpenTypeless Review: tu servidor local, tu clave o la nube de pago. Fuentes revisadas, sin prueba práctica.",
    audience: "Quienes quieren escritura por voz de código abierto y están dispuestos a montar sus propios servidores de modelos.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "dictado código abierto",
      "alternativa a typeless",
      "app de dictado local"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless es una app de dictado con licencia MIT para macOS, Windows y Linux que funciona con proveedores en la nube o con tus propios servidores locales.** No incluye modelo de voz: en local se usa Apple Speech en Mac o un servidor compatible con Whisper que ejecutas tú. Este análisis se basa en las páginas del autor y el repositorio, sin prueba práctica.",
    quickAnswerTop: {
      "es": {
        "question": "¿Puede OpenTypeless procesar la voz sin conexión?",
        "answer": "Sí, con tu propio servidor de voz como Speaches, o con Apple Speech en un Mac que admita reconocimiento en el dispositivo. Para pulir el texto hace falta entonces un servidor local como Ollama. La app no trae modelo de voz.",
        "bullets": [
          "La app de escritorio es gratuita y tiene licencia MIT.",
          "Prueba en la nube: 15 minutos de voz, una sola vez; Pro cuesta 4,99 dólares al mes.",
          "La versión 1.1.101 es del 20 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar OpenTypeless",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace OpenTypeless",
        "anchor": "what-is"
      },
      {
        "label": "Adónde van tu audio y tu texto",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless frente a las alternativas",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless convierte la voz en texto dentro de otros programas, con el modelo de voz y el de texto que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo, hablas y el texto aparece donde estás trabajando. Un paso opcional con IA lo ordena."
          }
        ],
        "items": [
          "Código abierto con licencia MIT.",
          "Versiones de escritorio para macOS, Windows y Linux.",
          "En Windows y Linux, el uso local requiere tu propio servidor de voz.",
          "La prueba gratuita en la nube es de 15 minutos, una vez.",
          "Los instaladores de Windows no llevan firma de editor.",
          "Una incidencia abierta indica que el pulido puede borrar negaciones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar OpenTypeless",
        "content": [
          "**Descarga el instalador desde la página de descargas o GitHub Releases.** La última versión ofrece archivos DMG, EXE, MSI, AppImage, DEB y RPM."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[opentypeless.com](https://www.opentypeless.com/es)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[opentypeless.com/es/download](https://www.opentypeless.com/es/download)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[opentypeless.com/es/pricing](https://www.opentypeless.com/es/pricing)"
          },
          {
            "Elemento": "GitHub Releases",
            "Enlace": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[opentypeless.com/es/privacy](https://www.opentypeless.com/es/privacy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "La app de escritorio es gratuita. Para su nube gestionada, el autor indica Pro a 4,99 dólares al mes y un plan de por vida por un pago de 89,99 dólares. Revisado el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenTypeless",
        "content": "**Decide primero dónde se hará el reconocimiento de voz, porque la app no incluye ningún modelo.**",
        "items": [
          "Lo que la portada no destaca: fuera de macOS, la voz en local exige un [punto de acceso compatible con Whisper](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints) que tú inicias y dotas de modelos. En Mac, Apple Speech es la otra vía.",
          "Límite conocido: una [incidencia](https://github.com/tover0314-w/opentypeless/issues/125) abierta señala que el pulido puede borrar negaciones; el mantenedor reforzó las instrucciones sin garantizar que se conserve el sentido.",
          "Cuidado: según las [notas de la versión](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101), los instaladores de Windows no tienen firma Authenticode, por lo que Windows puede avisar de un editor desconocido.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), [OpenWhispr](/es/power-local-llm/openwhispr-review) o [Amical](/es/power-local-llm/amical-review).",
          "Lo que añade esta página: instalación local, recorrido de los datos, precio y límites en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenTypeless."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OpenTypeless"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "OpenTypeless": "1.1.101, 20 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "OpenTypeless": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "OpenTypeless": "macOS 12+, Windows 10+ (x64), Linux (x86_64, ARM64)"
          },
          {
            "Atributo": "Ejecución",
            "OpenTypeless": "Servidor local, clave API propia o nube gestionada"
          },
          {
            "Atributo": "Idiomas",
            "OpenTypeless": "99 según el autor; depende del modelo de voz"
          },
          {
            "Atributo": "Uso solo con CPU",
            "OpenTypeless": "Depende del servidor de voz que ejecutes"
          },
          {
            "Atributo": "Precio",
            "OpenTypeless": "Gratis; Pro 4,99 dólares/mes; de por vida 89,99 dólares"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace OpenTypeless",
        "content": [
          "**OpenTypeless graba tras un atajo e inserta el resultado en el programa activo.** Si la escritura automática falla, el texto queda en el portapapeles.",
          "La app puede traducir lo que dices, reescribir por voz un texto seleccionado y responder una sola pregunta hablada en una pequeña ventana.",
          "Un diccionario local con reglas de corrección se ocupa de nombres y términos; el estilo de redacción puede variar según la aplicación.",
          "En Linux con Wayland, escribir en otros programas requiere según el README una herramienta auxiliar como wtype o kwtype."
        ]
      },
      "details": {
        "id": "details",
        "title": "Adónde van tu audio y tu texto",
        "content": [
          "**La ruta que configures decide quién recibe tu audio y tu texto.** Los datos proceden de la política de privacidad y el README; PromptQuorum no ha inspeccionado el tráfico de red."
        ],
        "columns": [
          "Configuración",
          "Qué ocurre (según el autor)"
        ],
        "rows": [
          {
            "Configuración": "Servidores locales",
            "Qué ocurre (según el autor)": "Las peticiones van a la dirección indicada, por ejemplo localhost"
          },
          {
            "Configuración": "Clave API propia",
            "Qué ocurre (según el autor)": "Las peticiones van directamente al proveedor elegido"
          },
          {
            "Configuración": "Nube gestionada",
            "Qué ocurre (según el autor)": "El proceso pasa por opentypeless.com"
          },
          {
            "Configuración": "Historial",
            "Qué ocurre (según el autor)": "Guardado en tu equipo si está activado"
          },
          {
            "Configuración": "Apple Speech (macOS)",
            "Qué ocurre (según el autor)": "Reconocimiento del sistema; el código exige el modo en el dispositivo si el Mac lo admite"
          },
          {
            "Configuración": "Claves API",
            "Qué ocurre (según el autor)": "Almacén de credenciales del sistema, con alternativa local"
          },
          {
            "Configuración": "Diagnósticos",
            "Qué ocurre (según el autor)": "Solo usuarios de la nube con sesión, desactivables; sin audio ni texto"
          }
        ],
        "items": [
          "Los servidores locales y tus propias claves no requieren cuenta de OpenTypeless.",
          "El ejemplo local del README usa Speaches con un modelo faster-whisper large-v3, y Ollama para el texto.",
          "Revisa las normas sobre grabación y datos confidenciales antes de dictar; esto no es asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless frente a las alternativas",
        "content": [
          "Estas apps de dictado también están en el directorio. Los precios siguen la ficha de cada una."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "OpenTypeless",
            "Elígela si": "Quieres elegir tú los modelos de voz y de texto",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres reconocimiento en el dispositivo sin montar un servidor",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Elígela si": "Quieres gestionar modelos locales dentro de la app",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Amical](/es/power-local-llm/amical-review)",
            "Elígela si": "Quieres dictado local en Mac o Windows con nube opcional",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenTypeless es gratis?",
            "a": "La app de escritorio es gratuita y tiene licencia MIT. La nube gestionada ofrece una prueba única y planes de pago. Los proveedores que conectes con clave te cobran directamente."
          },
          {
            "q": "¿Con qué servidores locales funciona?",
            "a": "Voz: puntos de acceso de transcripción compatibles con Whisper, con un ajuste para Speaches. Texto: Ollama y puntos de acceso locales compatibles."
          },
          {
            "q": "¿Funciona en Linux?",
            "a": "Sí, como AppImage, DEB y RPM para x86_64 y ARM64. PromptQuorum no los ha probado."
          },
          {
            "q": "¿Quién desarrolla OpenTypeless?",
            "a": "Un desarrollador independiente que publica en GitHub como tover0314. Las páginas legales no nombran empresa ni país."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenTypeless ofrece una app de escritorio gratuita con libertad para elegir proveedores de voz y texto, también locales.",
          "El coste es la configuración: sin conexión necesitas servidores locales, o Apple Speech para el reconocimiento en Mac, y la prueba en la nube es corta. PromptQuorum no ha probado la precisión.",
          "Elígela si ya tienes un servidor local de modelos o piensas montarlo; si no, mira una app con modelo incluido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página principal de OpenTypeless](https://www.opentypeless.com/es)",
          "[Página de precios](https://www.opentypeless.com/es/pricing)",
          "[Política de privacidad](https://www.opentypeless.com/es/privacy)",
          "[Términos del servicio](https://www.opentypeless.com/es/terms)",
          "[Página Acerca de](https://www.opentypeless.com/es/about)",
          "[Documentación](https://www.opentypeless.com/es/docs)",
          "[README en GitHub](https://github.com/tover0314-w/opentypeless)",
          "[Archivo de licencia](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[Versión 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Incidencia 125: pulido y negaciones](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de IA local de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review: sem modelo de voz incorporado",
    seoTitle: "OpenTypeless Review: sem modelo de voz incorporado",
    intro: "O OpenTypeless é um app de ditado de código aberto para desktop que digita o que você fala em outros programas. Esta análise mostra o que é preciso para rodá-lo no seu computador, para onde vão áudio e texto, quanto custa e como se compara.",
    metaDescription: "OpenTypeless Review: ditado com IA de código aberto para desktop. Não há modelo de voz embutido; teste na nuvem de 15 minutos. Preço e dados.",
    twitterDescription: "OpenTypeless Review: servidor local seu, chave própria ou nuvem paga. Fontes conferidas, sem teste prático.",
    audience: "Quem quer digitação por voz de código aberto e aceita configurar os próprios servidores de modelos.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "ditado código aberto",
      "alternativa ao typeless",
      "app de ditado local"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O OpenTypeless é um app de ditado com licença MIT para macOS, Windows e Linux que funciona com provedores na nuvem ou com seus próprios servidores locais.** Não há modelo de voz embutido: o reconhecimento local usa o Apple Speech no Mac ou um servidor compatível com Whisper que você roda. Esta análise se baseia nas páginas do autor e no repositório, sem teste prático.",
    quickAnswerTop: {
      "pt": {
        "question": "O OpenTypeless processa voz offline?",
        "answer": "Sim, com um servidor de voz próprio como o Speaches, ou com o Apple Speech em um Mac que faça reconhecimento no aparelho. Para lapidar o texto, use então um servidor local como o Ollama. O app não traz modelo de voz.",
        "bullets": [
          "O app de desktop é grátis e tem licença MIT.",
          "Teste na nuvem: 15 minutos de fala, uma única vez; o Pro custa 4,99 dólares por mês.",
          "A versão 1.1.101 é de 20 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar o OpenTypeless",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o OpenTypeless faz",
        "anchor": "what-is"
      },
      {
        "label": "Para onde vão seu áudio e seu texto",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless e as alternativas",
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O OpenTypeless transforma fala em texto dentro de outros programas, com o modelo de voz e o de texto que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho, fala, e o texto aparece onde está trabalhando. Uma etapa opcional com IA organiza o resultado."
          }
        ],
        "items": [
          "Código aberto com licença MIT.",
          "Versões para macOS, Windows e Linux.",
          "No Windows e no Linux, o uso local exige seu próprio servidor de voz.",
          "O teste grátis na nuvem tem 15 minutos, uma vez.",
          "Os instaladores para Windows não têm assinatura de editor.",
          "Uma issue aberta relata que o ajuste por IA pode apagar negações."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o OpenTypeless",
        "content": [
          "**Baixe o instalador na página de download ou no GitHub Releases.** A versão mais recente traz arquivos DMG, EXE, MSI, AppImage, DEB e RPM."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[opentypeless.com](https://www.opentypeless.com/pt)"
          },
          {
            "Item": "Download",
            "Link": "[opentypeless.com/pt/download](https://www.opentypeless.com/pt/download)"
          },
          {
            "Item": "Preços",
            "Link": "[opentypeless.com/pt/pricing](https://www.opentypeless.com/pt/pricing)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[opentypeless.com/pt/privacy](https://www.opentypeless.com/pt/privacy)"
          },
          {
            "Item": "Licença",
            "Link": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "O app de desktop é grátis. Para a nuvem gerenciada, o autor lista o Pro a 4,99 dólares por mês e um plano vitalício em pagamento único de 89,99 dólares. Conferido em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenTypeless",
        "content": "**Decida primeiro onde o reconhecimento de voz vai rodar, pois o app não inclui modelo.**",
        "items": [
          "O que a página inicial não destaca: fora do macOS, voz local significa um [endpoint compatível com Whisper](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints) que você inicia e abastece com modelos. No Mac, o Apple Speech é o outro caminho.",
          "Limite conhecido: uma [issue](https://github.com/tover0314-w/opentypeless/issues/125) aberta diz que o ajuste por IA pode apagar negações; o mantenedor reforçou as instruções sem garantir que o sentido se mantenha.",
          "Atenção: segundo as [notas da versão](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101), os instaladores para Windows não têm assinatura Authenticode, e o Windows pode avisar sobre editor desconhecido.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review) ou [Amical](/pt/power-local-llm/amical-review).",
          "O que esta página acrescenta: instalação local, caminho dos dados, preço e limites em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o OpenTypeless."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OpenTypeless"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenTypeless": "1.1.101, 20 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "OpenTypeless": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "OpenTypeless": "macOS 12+, Windows 10+ (x64), Linux (x86_64, ARM64)"
          },
          {
            "Atributo": "Execução",
            "OpenTypeless": "Servidor local, chave de API própria ou nuvem gerenciada"
          },
          {
            "Atributo": "Idiomas",
            "OpenTypeless": "99 segundo o autor; depende do modelo de voz"
          },
          {
            "Atributo": "Uso só com CPU",
            "OpenTypeless": "Depende do servidor de voz que você rodar"
          },
          {
            "Atributo": "Preço",
            "OpenTypeless": "Grátis; Pro 4,99 dólares/mês; vitalício 89,99 dólares"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o OpenTypeless faz",
        "content": [
          "**O OpenTypeless grava após um atalho e insere o resultado no programa ativo.** Se a digitação automática falhar, o texto fica na área de transferência.",
          "O app pode traduzir o que você fala, reescrever por voz um texto selecionado e responder uma única pergunta falada em um pequeno cartão.",
          "Um dicionário local com regras de correção cuida de nomes e termos; o estilo de escrita pode variar por aplicativo.",
          "No Linux com Wayland, digitar em outros programas exige, segundo o README, uma ferramenta auxiliar como wtype ou kwtype."
        ]
      },
      "details": {
        "id": "details",
        "title": "Para onde vão seu áudio e seu texto",
        "content": [
          "**O caminho que você configura define quem recebe o áudio e o texto.** As informações vêm da política de privacidade e do README; o PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Configuração",
          "O que acontece (segundo o autor)"
        ],
        "rows": [
          {
            "Configuração": "Servidores locais",
            "O que acontece (segundo o autor)": "As requisições vão para o endereço definido, como localhost"
          },
          {
            "Configuração": "Chave de API própria",
            "O que acontece (segundo o autor)": "As requisições vão direto ao provedor escolhido"
          },
          {
            "Configuração": "Nuvem gerenciada",
            "O que acontece (segundo o autor)": "O processamento passa por opentypeless.com"
          },
          {
            "Configuração": "Histórico",
            "O que acontece (segundo o autor)": "Guardado no seu computador quando ativado"
          },
          {
            "Configuração": "Apple Speech (macOS)",
            "O que acontece (segundo o autor)": "Reconhecimento do sistema; o código exige o modo no aparelho quando o Mac permite"
          },
          {
            "Configuração": "Chaves de API",
            "O que acontece (segundo o autor)": "Cofre de credenciais do sistema, com alternativa local"
          },
          {
            "Configuração": "Diagnósticos",
            "O que acontece (segundo o autor)": "Só usuários logados na nuvem, podem ser desligados; sem áudio nem texto"
          }
        ],
        "items": [
          "Servidores locais e chaves próprias não exigem conta OpenTypeless.",
          "O exemplo local do README usa o Speaches com um modelo faster-whisper large-v3 e o Ollama para texto.",
          "Confira as regras sobre gravação e dados confidenciais antes de ditar; isto não é orientação jurídica."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless e as alternativas",
        "content": [
          "Estes apps de ditado também estão no diretório. Os preços seguem a ficha de cada um."
        ],
        "columns": [
          "Aplicativo",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "OpenTypeless",
            "Escolha quando": "Você quer escolher os modelos de voz e de texto",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer reconhecimento no aparelho sem montar servidor",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Escolha quando": "Você quer gerenciar modelos locais dentro do app",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Amical](/pt/power-local-llm/amical-review)",
            "Escolha quando": "Você quer ditado local no Mac ou Windows com nuvem opcional",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenTypeless é grátis?",
            "a": "O app de desktop é grátis e tem licença MIT. A nuvem gerenciada tem um teste único e planos pagos. Provedores conectados por chave cobram de você diretamente."
          },
          {
            "q": "Com quais servidores locais ele funciona?",
            "a": "Voz: endpoints de transcrição compatíveis com Whisper, com predefinição para Speaches. Texto: Ollama e endpoints locais compatíveis."
          },
          {
            "q": "Funciona no Linux?",
            "a": "Sim, como AppImage, DEB e RPM para x86_64 e ARM64. O PromptQuorum não os testou."
          },
          {
            "q": "Quem desenvolve o OpenTypeless?",
            "a": "Um desenvolvedor independente que publica no GitHub como tover0314. As páginas legais não citam empresa nem país."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenTypeless oferece um app de desktop grátis com liberdade de escolher provedores de voz e texto, inclusive locais.",
          "O preço disso é a configuração: offline você precisa de servidores locais, ou do Apple Speech para o reconhecimento no Mac, e o teste na nuvem é curto. O PromptQuorum não testou a precisão.",
          "Escolha-o se você já roda um servidor local de modelos ou pretende rodar; caso contrário, procure um app com modelo embutido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do OpenTypeless](https://www.opentypeless.com/pt)",
          "[Página de preços](https://www.opentypeless.com/pt/pricing)",
          "[Política de privacidade](https://www.opentypeless.com/pt/privacy)",
          "[Termos de serviço](https://www.opentypeless.com/pt/terms)",
          "[Página Sobre](https://www.opentypeless.com/pt/about)",
          "[Documentação](https://www.opentypeless.com/pt/docs)",
          "[README no GitHub](https://github.com/tover0314-w/opentypeless)",
          "[Arquivo de licença](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[Versão 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Issue 125: ajuste por IA e negações](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Comparativo de IA local para voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review：音声モデルは内蔵なし",
    seoTitle: "OpenTypeless Review：音声モデルは内蔵なし",
    intro: "OpenTypelessは、話した内容を他のアプリに入力するオープンソースのデスクトップ向け音声入力アプリです。自分の環境で動かすための条件、音声とテキストの送り先、料金、他アプリとの違いをまとめます。",
    metaDescription: "OpenTypeless Review。デスクトップ向けのオープンソースAI音声入力です。音声認識モデルは内蔵されておらず、クラウドの無料お試しは15分。料金とデータの扱いを確認します。",
    twitterDescription: "OpenTypeless Review。自前のローカルサーバー、自分のAPIキー、有料クラウドから選択。資料確認のみで実機検証はしていません。",
    audience: "オープンソースの音声入力を使いたく、音声認識と文章整形のサーバーを自分で用意できる方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless レビュー",
    targetKeywords: [
      "opentypeless レビュー",
      "opentypeless",
      "音声入力 オープンソース",
      "typeless 代替",
      "ローカル音声入力"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypelessはMITライセンスのmacOS・Windows・Linux向け音声入力アプリで、クラウド事業者でも自前のローカルサーバーでも使えます。** 音声認識モデルは内蔵されておらず、ローカル認識はMacのApple Speechか、自分で動かすWhisper互換サーバーを使います。本記事は公式ページとリポジトリに基づくもので、実機検証はしていません。",
    quickAnswerTop: {
      "ja": {
        "question": "OpenTypelessは音声をオフラインで処理できますか？",
        "answer": "はい。Speachesなどの音声サーバーを自分で動かすか、端末内認識に対応したMacでApple Speechを使います。文章整形にはOllamaなどのローカルモデルサーバーが必要です。アプリに音声モデルは含まれません。",
        "bullets": [
          "デスクトップアプリは無料でMITライセンスです。",
          "クラウドのお試しは音声15分が1回限りで、Proは月4.99米ドルです。",
          "バージョン1.1.101は2026年12月20日公開です。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenTypelessの入手先",
        "anchor": "get-it"
      },
      {
        "label": "OpenTypelessをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ひと目でわかる概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenTypelessでできること",
        "anchor": "what-is"
      },
      {
        "label": "音声とテキストの送り先",
        "anchor": "details"
      },
      {
        "label": "OpenTypelessと代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypelessは、選んだ音声認識モデルと文章モデルを使い、話した内容を他のアプリにテキスト入力します。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、作業中の場所に文字が入ります。任意のAI処理で文章を整えます。"
          }
        ],
        "items": [
          "MITライセンスのオープンソースです。",
          "macOS、Windows、Linux向けのデスクトップ版があります。",
          "WindowsとLinuxでは、ローカル利用に自前の音声サーバーが必要です。",
          "無料のクラウドお試しは15分が1回限りです。",
          "Windowsのインストーラーには発行元署名がありません。",
          "AI整形で否定表現が落ちうるという未解決の報告があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenTypelessの入手先",
        "content": [
          "**ダウンロードページかGitHub Releasesからインストーラーを入手します。** 最新版にはDMG、EXE、MSI、AppImage、DEB、RPMがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[opentypeless.com](https://www.opentypeless.com/ja)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[opentypeless.com/ja/download](https://www.opentypeless.com/ja/download)"
          },
          {
            "項目": "料金",
            "リンク": "[opentypeless.com/ja/pricing](https://www.opentypeless.com/ja/pricing)"
          },
          {
            "項目": "GitHub Releases",
            "リンク": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[opentypeless.com/ja/privacy](https://www.opentypeless.com/ja/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "デスクトップアプリは無料です。開発者はマネージドクラウドについて、Proを月4.99米ドル、買い切りのLifetimeを89.99米ドルと掲載しています。2026年12月25日確認。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenTypelessをインストールする前に",
        "content": "**アプリにはモデルが含まれないため、まず音声認識をどこで動かすかを決めてください。**",
        "items": [
          "トップページで前面に出ていない点は、macOS以外のローカル認識には自分で起動してモデルを入れる[Whisper互換エンドポイント](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints)が必要なことです。MacではApple Speechという選択肢もあります。",
          "既知の制限として、整形処理で否定表現が落ちうるという未解決の[Issue](https://github.com/tover0314-w/opentypeless/issues/125)があります。開発者はプロンプトを強化しましたが、意味が保たれる保証はしていません。",
          "注意点として、[リリースノート](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)によるとWindows版インストーラーにはAuthenticode署名がなく、発行元不明の警告が出ることがあります。",
          "代替候補は[Handy](/ja/power-local-llm/handy-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[Amical](/ja/power-local-llm/amical-review)です。",
          "本記事では、ローカル構成、データの流れ、料金、制限をまとめて確認できます。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはOpenTypelessをインストールも検証もしていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "ひと目でわかる概要",
        "columns": [
          "項目",
          "OpenTypeless"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "OpenTypeless": "1.1.101（2026年12月20日）"
          },
          {
            "項目": "ライセンス",
            "OpenTypeless": "MIT"
          },
          {
            "項目": "対応OS",
            "OpenTypeless": "macOS 12以降、Windows 10以降（x64）、Linux（x86_64、ARM64）"
          },
          {
            "項目": "実行場所",
            "OpenTypeless": "自前のローカルサーバー、自分のAPIキー、またはマネージドクラウド"
          },
          {
            "項目": "対応言語",
            "OpenTypeless": "開発者によると99言語。音声モデルに依存"
          },
          {
            "項目": "CPUのみでの利用",
            "OpenTypeless": "動かす音声サーバー次第"
          },
          {
            "項目": "料金",
            "OpenTypeless": "無料／Pro 月4.99米ドル／Lifetime 89.99米ドル"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenTypelessでできること",
        "content": [
          "**OpenTypelessはショートカット後に録音し、使用中のアプリに結果を入力します。** 自動入力に失敗した場合、テキストはクリップボードに残ります。",
          "話した内容の翻訳、選択テキストの音声での書き換え、1回限りの音声質問への回答を小さなカードで表示する機能があります。",
          "修正ルール付きのローカル辞書で固有名詞や用語を扱え、アプリごとに文体を変えられます。",
          "READMEによると、LinuxのWaylandでは他アプリへの入力にwtypeやkwtypeなどの補助ツールが必要です。公式サイトには[日本語ページ](https://www.opentypeless.com/ja)があります。"
        ]
      },
      "details": {
        "id": "details",
        "title": "音声とテキストの送り先",
        "content": [
          "**どの経路を設定するかで、音声とテキストの受け取り先が決まります。** 以下はプライバシーポリシーとREADMEに基づく内容で、PromptQuorumは通信内容を調査していません。"
        ],
        "columns": [
          "構成",
          "処理内容（開発者の説明）"
        ],
        "rows": [
          {
            "構成": "ローカルサーバー",
            "処理内容（開発者の説明）": "localhostなど指定したアドレスに送信"
          },
          {
            "構成": "自分のAPIキー",
            "処理内容（開発者の説明）": "指定した事業者に直接送信"
          },
          {
            "構成": "マネージドクラウド",
            "処理内容（開発者の説明）": "opentypeless.comを経由して処理"
          },
          {
            "構成": "履歴",
            "処理内容（開発者の説明）": "有効にした場合はパソコン内に保存"
          },
          {
            "構成": "Apple Speech（macOS）",
            "処理内容（開発者の説明）": "システムの音声認識。Macが対応していれば端末内処理を指定するコード"
          },
          {
            "構成": "APIキー",
            "処理内容（開発者の説明）": "OSの資格情報ストアに保存し、使えない場合はローカルに代替"
          },
          {
            "構成": "診断データ",
            "処理内容（開発者の説明）": "クラウドにサインインした利用者のみ。無効化でき、音声や本文は含まない"
          }
        ],
        "items": [
          "ローカルサーバーや自分のAPIキーを使う場合、OpenTypelessのアカウントは不要です。",
          "READMEのローカル構成例は、faster-whisper large-v3を使うSpeachesと、テキスト用のOllamaです。",
          "口述の前に録音や機密情報に関する規則を確認してください。本記事は法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypelessと代替ツール",
        "content": [
          "次の音声入力アプリもディレクトリに掲載しています。料金区分は各掲載情報に準じます。"
        ],
        "columns": [
          "アプリ",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "OpenTypeless",
            "選ぶ場面": "音声モデルと文章モデルを自分で選びたい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "サーバーを立てずに端末内認識を使いたい",
            "料金": "無料"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "選ぶ場面": "ローカルモデルをアプリ内で管理したい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "選ぶ場面": "MacかWindowsでローカル入力し、任意でクラウドも使いたい",
            "料金": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenTypelessは無料ですか？",
            "a": "デスクトップアプリは無料でMITライセンスです。マネージドクラウドには1回限りのお試しと有料プランがあります。APIキーで接続する事業者の料金は直接支払います。"
          },
          {
            "q": "どのローカルサーバーに対応していますか？",
            "a": "音声はWhisper互換の文字起こしエンドポイントで、Speachesのプリセットがあります。テキストはOllamaと互換ローカルエンドポイントです。"
          },
          {
            "q": "Linuxで使えますか？",
            "a": "はい。x86_64とARM64向けのAppImage、DEB、RPMがあります。PromptQuorumは検証していません。"
          },
          {
            "q": "誰が開発していますか？",
            "a": "GitHubでtover0314として公開している個人開発者です。法的ページに会社名や国の記載はありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "OpenTypelessは、ローカルを含め音声と文章の提供元を自由に選べる無料のデスクトップアプリです。",
          "その代わり設定の手間がかかります。オフラインにはローカルサーバー（Macの音声認識はApple Speechも可）が必要で、クラウドのお試しは短時間です。認識精度は検証していません。",
          "ローカルモデルサーバーをすでに運用しているか、運用予定の方に向いています。そうでなければモデル内蔵アプリを検討してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenTypeless公式ページ](https://www.opentypeless.com/ja)",
          "[料金ページ](https://www.opentypeless.com/ja/pricing)",
          "[プライバシーポリシー](https://www.opentypeless.com/ja/privacy)",
          "[利用規約](https://www.opentypeless.com/ja/terms)",
          "[開発者紹介ページ](https://www.opentypeless.com/ja/about)",
          "[ドキュメント](https://www.opentypeless.com/ja/docs)",
          "[GitHubのREADME](https://github.com/tover0314-w/opentypeless)",
          "[ライセンスファイル](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[リリース1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[Issue 125：整形処理と否定表現](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声・オーディオAI比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリディレクトリ](/ja/directory)"
        ]
      }
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review：应用不内置语音模型",
    seoTitle: "OpenTypeless Review：应用不内置语音模型",
    intro: "OpenTypeless 是一款开源桌面语音输入应用，可把你说的话输入到其他程序中。本文介绍在自己硬件上运行需要什么、音频和文字发往哪里、价格以及与同类应用的区别。",
    metaDescription: "OpenTypeless Review：开源桌面 AI 语音输入。应用不内置语音模型，云端免费试用仅 15 分钟一次。本文说明价格、数据去向和已知限制，资料核对，未实机试用。",
    twitterDescription: "OpenTypeless Review：可选自建本地服务器、自带 API 密钥或付费云端。仅核对资料，未实机试用。",
    audience: "想用开源语音输入，并愿意自行搭建语音和文本模型服务器的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless review",
    targetKeywords: [
      "opentypeless review",
      "opentypeless",
      "开源语音输入",
      "typeless 替代",
      "本地听写应用"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless 是一款采用 MIT 许可证的语音输入应用，支持 macOS、Windows 和 Linux，可连接云端服务商或你自己的本地服务器。** 应用不内置语音模型：本地识别要么使用 Mac 上的 Apple Speech，要么自行运行兼容 Whisper 的服务器。本文依据开发者页面和代码仓库，未经实机试用。",
    quickAnswerTop: {
      "zh": {
        "question": "OpenTypeless 能离线处理语音吗？",
        "answer": "可以：自行运行 Speaches 等语音服务器，或在支持设备端识别的 Mac 上使用 Apple Speech。文本润色则需要 Ollama 之类的本地模型服务器。应用本身不带语音模型。",
        "bullets": [
          "桌面应用免费，采用 MIT 许可证。",
          "云端试用为一次性 15 分钟语音；Pro 每月 4.99 美元。",
          "1.1.101 版发布于 2026 年 12 月 20 日。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "安装 OpenTypeless 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenTypeless 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "音频和文字发往哪里",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless 与替代工具",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless 用你选择的语音模型和文本模型，把语音变成其他程序里的文字。"
          },
          {
            "type": "plain-terms",
            "text": "按下快捷键说话，文字就出现在你正在编辑的位置。可选的 AI 步骤会帮你整理。"
          }
        ],
        "items": [
          "采用 MIT 许可证开源。",
          "提供 macOS、Windows 和 Linux 桌面版。",
          "在 Windows 和 Linux 上，本地使用需要自建语音服务器。",
          "免费云端试用仅一次，共 15 分钟。",
          "Windows 安装包没有发行者签名。",
          "有一个未关闭的问题称 AI 润色可能丢掉否定词。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenTypeless",
        "content": [
          "**从下载页面或 GitHub Releases 获取安装包。** 最新版本提供 DMG、EXE、MSI、AppImage、DEB 和 RPM 文件。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[opentypeless.com](https://www.opentypeless.com/zh)"
          },
          {
            "项目": "下载",
            "链接": "[opentypeless.com/zh/download](https://www.opentypeless.com/zh/download)"
          },
          {
            "项目": "价格",
            "链接": "[opentypeless.com/zh/pricing](https://www.opentypeless.com/zh/pricing)"
          },
          {
            "项目": "GitHub Releases",
            "链接": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "项目": "隐私政策",
            "链接": "[opentypeless.com/zh/privacy](https://www.opentypeless.com/zh/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "桌面应用免费。开发者列出的托管云端价格为：Pro 每月 4.99 美元，终身版一次性 89.99 美元。核对日期为 2026 年 12 月 25 日。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenTypeless 之前",
        "content": "**应用不含模型，请先决定语音识别在哪里运行。**",
        "items": [
          "首页没有突出说明的一点：在 macOS 以外，本地识别需要一个由你启动并装好模型的[兼容 Whisper 的端点](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints)。Mac 上还可以使用 Apple Speech。",
          "已知限制：一个未关闭的[问题](https://github.com/tover0314-w/opentypeless/issues/125)称润色步骤可能丢掉否定词；维护者加强了提示词，但不保证语义不变。",
          "请注意：[版本说明](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)称 Windows 安装包没有 Authenticode 签名，系统可能提示发行者未知。",
          "替代选择：[Handy](/zh/power-local-llm/handy-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review) 或 [Amical](/zh/power-local-llm/amical-review)。",
          "本页集中说明本地配置、数据流向、价格和限制。"
        ],
        "note": "资料读取于 2026 年 12 月 25 日；PromptQuorum 未安装或试用 OpenTypeless。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "OpenTypeless"
        ],
        "rows": [
          {
            "属性": "版本",
            "OpenTypeless": "1.1.101（2026 年 12 月 20 日）"
          },
          {
            "属性": "许可证",
            "OpenTypeless": "MIT"
          },
          {
            "属性": "平台",
            "OpenTypeless": "macOS 12 及以上、Windows 10 及以上（x64）、Linux（x86_64、ARM64）"
          },
          {
            "属性": "运行方式",
            "OpenTypeless": "自建本地服务器、自带 API 密钥或托管云端"
          },
          {
            "属性": "语言",
            "OpenTypeless": "开发者称 99 种；取决于语音模型"
          },
          {
            "属性": "仅用 CPU 运行",
            "OpenTypeless": "取决于你运行的语音服务器"
          },
          {
            "属性": "价格",
            "OpenTypeless": "免费；Pro 每月 4.99 美元；终身版 89.99 美元"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenTypeless 能做什么",
        "content": [
          "**OpenTypeless 在按下快捷键后录音，并把结果输入到当前程序。** 如果自动输入失败，文字会保留在剪贴板。",
          "它可以翻译你说的话、用语音改写选中的文字，并在小卡片中回答一次性语音提问。",
          "带纠错规则的本地词典用于处理人名和术语，写作风格可按应用区分。",
          "README 称在 Linux 的 Wayland 环境下，向其他程序输入需要 wtype 或 kwtype 之类的辅助工具。"
        ]
      },
      "details": {
        "id": "details",
        "title": "音频和文字发往哪里",
        "content": [
          "**你配置的路径决定谁接收音频和文字。** 以下内容来自隐私政策和 README；PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "配置方式",
          "处理方式（开发者说明）"
        ],
        "rows": [
          {
            "配置方式": "本地服务器",
            "处理方式（开发者说明）": "请求发往你设置的地址，例如 localhost"
          },
          {
            "配置方式": "自带 API 密钥",
            "处理方式（开发者说明）": "请求直接发给所选服务商"
          },
          {
            "配置方式": "托管云端",
            "处理方式（开发者说明）": "经由 opentypeless.com 处理"
          },
          {
            "配置方式": "历史记录",
            "处理方式（开发者说明）": "启用后保存在你的电脑上"
          },
          {
            "配置方式": "Apple Speech（macOS）",
            "处理方式（开发者说明）": "系统语音识别；代码在 Mac 支持时要求设备端处理"
          },
          {
            "配置方式": "API 密钥",
            "处理方式（开发者说明）": "优先存入系统凭据库，不可用时本地保存"
          },
          {
            "配置方式": "诊断数据",
            "处理方式（开发者说明）": "仅限登录云端的用户，可关闭；不含音频和文字"
          }
        ],
        "items": [
          "使用本地服务器或自带密钥无需 OpenTypeless 账户。",
          "README 给出的本地示例是运行 faster-whisper large-v3 模型的 Speaches，文本部分用 Ollama。",
          "口述前请确认有关录音和保密数据的规定；本文不构成法律建议。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless 与替代工具",
        "content": [
          "以下听写应用也收录在目录中，价格类型以各自条目为准。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "OpenTypeless",
            "适合的情况": "想自行挑选语音模型和文本模型",
            "价格": "免费增值"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想在设备上识别且不搭建服务器",
            "价格": "免费"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "适合的情况": "想在应用内管理本地模型",
            "价格": "免费增值"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "适合的情况": "想在 Mac 或 Windows 上本地听写并可选用云端",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenTypeless 免费吗？",
            "a": "桌面应用免费并采用 MIT 许可证。托管云端提供一次性试用和付费方案。用密钥连接的服务商会直接向你收费。"
          },
          {
            "q": "支持哪些本地服务器？",
            "a": "语音：兼容 Whisper 的转写端点，内置 Speaches 预设。文本：Ollama 及兼容的本地端点。"
          },
          {
            "q": "能在 Linux 上运行吗？",
            "a": "可以，提供 x86_64 和 ARM64 的 AppImage、DEB 和 RPM。PromptQuorum 未试用。"
          },
          {
            "q": "开发者是谁？",
            "a": "一位在 GitHub 上以 tover0314 发布项目的独立开发者。法律页面未注明公司或国家。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenTypeless 是一款免费的桌面应用，语音和文本服务商可自由选择，也可使用本地服务。",
          "代价是需要配置：离线需要本地服务器（Mac 上的语音识别也可用 Apple Speech），云端试用时间很短。PromptQuorum 未核实识别准确度。",
          "如果你已经或打算运行本地模型服务器，可以选它；否则可考虑内置模型的应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenTypeless 官网首页](https://www.opentypeless.com/zh)",
          "[价格页面](https://www.opentypeless.com/zh/pricing)",
          "[隐私政策](https://www.opentypeless.com/zh/privacy)",
          "[服务条款](https://www.opentypeless.com/zh/terms)",
          "[关于页面](https://www.opentypeless.com/zh/about)",
          "[文档](https://www.opentypeless.com/zh/docs)",
          "[GitHub README](https://github.com/tover0314-w/opentypeless)",
          "[许可证文件](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[1.1.101 版本](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[问题 125：润色步骤与否定词](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "مراجعة OpenTypeless: لا يتضمن نموذجًا صوتيًا مدمجًا",
    seoTitle: "مراجعة OpenTypeless: لا يتضمن نموذجًا صوتيًا مدمجًا",
    intro: "OpenTypeless تطبيق إملاء صوتي مفتوح المصدر للحاسوب يكتب ما تقوله داخل البرامج الأخرى. تبيّن هذه المراجعة ما يلزم لتشغيله على جهازك، وأين يذهب الصوت والنص، وتكلفته ومقارنته بغيره.",
    metaDescription: "مراجعة OpenTypeless: إملاء بالذكاء الاصطناعي مفتوح المصدر. لا يوجد نموذج صوتي مدمج، وتجربة السحابة 15 دقيقة. السعر والبيانات.",
    twitterDescription: "مراجعة OpenTypeless: خادم محلي خاص بك أو مفتاحك أو السحابة المدفوعة. راجعنا المصادر دون تجربة عملية.",
    audience: "من يريدون إملاءً صوتيًا مفتوح المصدر ومستعدون لإعداد خوادم نماذج الصوت والنص بأنفسهم.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة opentypeless",
    targetKeywords: [
      "مراجعة opentypeless",
      "opentypeless",
      "إملاء صوتي مفتوح المصدر",
      "بديل typeless",
      "تطبيق إملاء محلي"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless تطبيق إملاء برخصة MIT لأنظمة macOS وWindows وLinux، يعمل مع مزودين سحابيين أو مع خوادمك المحلية.** لا يتضمن نموذجًا صوتيًا، فالتعرف المحلي يكون عبر Apple Speech على Mac أو خادم متوافق مع Whisper تشغّله بنفسك. تستند المراجعة إلى صفحات المطوّر والمستودع دون تجربة عملية.",
    quickAnswerTop: {
      "ar": {
        "question": "هل يعالج OpenTypeless الصوت دون إنترنت؟",
        "answer": "نعم، بخادم صوت خاص بك مثل Speaches، أو عبر Apple Speech على جهاز Mac يدعم التعرف على الجهاز. ويحتاج تنقيح النص حينئذ إلى خادم نماذج محلي مثل Ollama. التطبيق لا يأتي بنموذج صوتي.",
        "bullets": [
          "تطبيق الحاسوب مجاني وبرخصة MIT.",
          "تجربة السحابة 15 دقيقة من الكلام مرة واحدة، وخطة Pro بسعر 4.99 دولارًا شهريًا.",
          "الإصدار 1.1.101 مؤرخ في 20 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على OpenTypeless",
        "anchor": "get-it"
      },
      {
        "label": "قبل تثبيت OpenTypeless",
        "anchor": "before-you-install"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله OpenTypeless",
        "anchor": "what-is"
      },
      {
        "label": "أين يذهب صوتك ونصك",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless مقارنةً بالبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم النهائي",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يحوّل OpenTypeless الكلام إلى نص داخل البرامج الأخرى باستخدام نموذج صوت ونموذج نص تختارهما."
          },
          {
            "type": "plain-terms",
            "text": "اضغط اختصارًا وتحدّث فيظهر النص حيث تعمل. وتوجد خطوة اختيارية بالذكاء الاصطناعي لترتيبه."
          }
        ],
        "items": [
          "مفتوح المصدر برخصة MIT.",
          "إصدارات للحاسوب على macOS وWindows وLinux.",
          "على Windows وLinux يتطلب الاستخدام المحلي خادم صوت خاصًا بك.",
          "التجربة السحابية المجانية 15 دقيقة لمرة واحدة.",
          "مثبّتات Windows لا تحمل توقيع ناشر.",
          "توجد مشكلة مفتوحة تفيد بأن التنقيح قد يحذف أدوات النفي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OpenTypeless",
        "content": [
          "**احصل على المثبّت من صفحة التنزيل أو من GitHub Releases.** يتضمن أحدث إصدار ملفات DMG وEXE وMSI وAppImage وDEB وRPM."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[opentypeless.com](https://www.opentypeless.com/ar)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[opentypeless.com/ar/download](https://www.opentypeless.com/ar/download)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[opentypeless.com/ar/pricing](https://www.opentypeless.com/ar/pricing)"
          },
          {
            "العنصر": "GitHub Releases",
            "الرابط": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[opentypeless.com/ar/privacy](https://www.opentypeless.com/ar/privacy)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "تطبيق الحاسوب مجاني. ويذكر المطوّر للسحابة المُدارة خطة Pro بسعر 4.99 دولارًا شهريًا وخطة مدى الحياة بدفعة واحدة قدرها 89.99 دولارًا. روجعت في 25 ديسمبر 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenTypeless",
        "content": "**حدّد أولًا أين سيعمل التعرف على الكلام، فالتطبيق لا يتضمن نموذجًا.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: خارج macOS، التعرف المحلي يعني [واجهة متوافقة مع Whisper](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints) تشغّلها أنت وتزوّدها بالنماذج. وعلى Mac يوجد Apple Speech طريقًا آخر.",
          "قيد معروف: تفيد [مشكلة](https://github.com/tover0314-w/opentypeless/issues/125) مفتوحة بأن خطوة التنقيح قد تحذف النفي، وقد شدّد المطوّر التعليمات دون ضمان الحفاظ على المعنى.",
          "انتبه: تذكر [ملاحظات الإصدار](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101) أن مثبّتات Windows بلا توقيع Authenticode، فقد يحذّرك النظام من ناشر غير معروف.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [Amical](/ar/power-local-llm/amical-review).",
          "ما تضيفه هذه الصفحة: الإعداد المحلي ومسار البيانات والسعر والقيود في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026، ولم يقم PromptQuorum بتثبيت OpenTypeless أو تجربته."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "OpenTypeless"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "OpenTypeless": "1.1.101، 20 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "OpenTypeless": "MIT"
          },
          {
            "الخاصية": "المنصة",
            "OpenTypeless": "macOS 12 فأحدث، وWindows 10 فأحدث (x64)، وLinux (x86_64 وARM64)"
          },
          {
            "الخاصية": "مكان التشغيل",
            "OpenTypeless": "خادم محلي خاص بك أو مفتاح API خاص أو سحابة مُدارة"
          },
          {
            "الخاصية": "اللغات",
            "OpenTypeless": "99 لغة بحسب المطوّر، وتتوقف على النموذج الصوتي"
          },
          {
            "الخاصية": "التشغيل على المعالج فقط",
            "OpenTypeless": "يتوقف على خادم الصوت الذي تشغّله"
          },
          {
            "الخاصية": "السعر",
            "OpenTypeless": "مجاني؛ Pro بسعر 4.99 دولارًا شهريًا؛ مدى الحياة 89.99 دولارًا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله OpenTypeless",
        "content": [
          "**يسجّل OpenTypeless بعد الضغط على اختصار ويُدرج النتيجة في البرنامج النشط.** وإذا تعذرت الكتابة التلقائية يبقى النص في الحافظة.",
          "يمكنه ترجمة ما تقوله، وإعادة صياغة نص محدد بالصوت، والإجابة عن سؤال منطوق واحد في بطاقة صغيرة.",
          "يتولى قاموس محلي بقواعد تصحيح الأسماء والمصطلحات، ويمكن أن يختلف أسلوب الكتابة بحسب التطبيق.",
          "بحسب ملف README، تتطلب الكتابة في البرامج الأخرى على Linux مع Wayland أداة مساعدة مثل wtype أو kwtype."
        ]
      },
      "details": {
        "id": "details",
        "title": "أين يذهب صوتك ونصك",
        "content": [
          "**المسار الذي تضبطه يحدد من يستلم الصوت والنص.** المعلومات مأخوذة من سياسة الخصوصية وملف README، ولم يفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الإعداد",
          "ما يحدث (بحسب المطوّر)"
        ],
        "rows": [
          {
            "الإعداد": "خوادم محلية",
            "ما يحدث (بحسب المطوّر)": "تُرسل الطلبات إلى العنوان المحدد مثل localhost"
          },
          {
            "الإعداد": "مفتاح API خاص",
            "ما يحدث (بحسب المطوّر)": "تُرسل الطلبات مباشرة إلى المزود المختار"
          },
          {
            "الإعداد": "سحابة مُدارة",
            "ما يحدث (بحسب المطوّر)": "تمر المعالجة عبر opentypeless.com"
          },
          {
            "الإعداد": "السجل",
            "ما يحدث (بحسب المطوّر)": "يُحفظ على حاسوبك عند تفعيله"
          },
          {
            "الإعداد": "Apple Speech (macOS)",
            "ما يحدث (بحسب المطوّر)": "تعرّف النظام، ويشترط الكود المعالجة على الجهاز إذا كان Mac يدعمها"
          },
          {
            "الإعداد": "مفاتيح API",
            "ما يحدث (بحسب المطوّر)": "مخزن بيانات الاعتماد في النظام مع بديل محلي"
          },
          {
            "الإعداد": "بيانات التشخيص",
            "ما يحدث (بحسب المطوّر)": "لمستخدمي السحابة المسجلين فقط ويمكن إيقافها، دون صوت أو نص"
          }
        ],
        "items": [
          "لا تحتاج الخوادم المحلية ومفاتيحك الخاصة إلى حساب OpenTypeless.",
          "المثال المحلي في README هو Speaches مع نموذج faster-whisper large-v3 وOllama للنص.",
          "راجع قواعد التسجيل والبيانات السرية قبل الإملاء، وهذه ليست مشورة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless مقارنةً بالبدائل",
        "content": [
          "تطبيقات الإملاء التالية مدرجة أيضًا في الدليل، والأسعار وفق بطاقة كل تطبيق."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "OpenTypeless",
            "اختره عندما": "تريد اختيار نموذجي الصوت والنص بنفسك",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "اختره عندما": "تريد التعرف على الجهاز دون تشغيل خادم",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "اختره عندما": "تريد إدارة النماذج المحلية داخل التطبيق",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "اختره عندما": "تريد إملاءً محليًا على Mac أو Windows مع سحابة اختيارية",
            "السعر": "مجاني مع خطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenTypeless مجاني؟",
            "a": "تطبيق الحاسوب مجاني وبرخصة MIT. وللسحابة المُدارة تجربة لمرة واحدة وخطط مدفوعة. أما المزودون الذين تربطهم بمفتاحك فيحاسبونك مباشرة."
          },
          {
            "q": "ما الخوادم المحلية التي يعمل معها؟",
            "a": "للصوت: واجهات تفريغ متوافقة مع Whisper مع إعداد مسبق لـ Speaches. وللنص: Ollama وواجهات محلية متوافقة."
          },
          {
            "q": "هل يعمل على Linux؟",
            "a": "نعم، بصيغ AppImage وDEB وRPM لمعماريتي x86_64 وARM64، ولم يجرّبها PromptQuorum."
          },
          {
            "q": "من يطوّر OpenTypeless؟",
            "a": "مطوّر مستقل ينشر على GitHub باسم tover0314، ولا تذكر الصفحات القانونية شركة أو بلدًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم النهائي",
        "content": [
          "يقدّم OpenTypeless تطبيق حاسوب مجانيًا مع حرية اختيار مزودي الصوت والنص، ومنهم المحليون.",
          "والمقابل هو الإعداد: العمل دون إنترنت يحتاج إلى خوادم محلية، أو Apple Speech للتعرف على Mac، وتجربة السحابة قصيرة. ولم يختبر PromptQuorum الدقة.",
          "اختره إن كنت تشغّل خادم نماذج محليًا أو تنوي ذلك، وإلا فابحث عن تطبيق بنموذج مدمج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ OpenTypeless](https://www.opentypeless.com/ar)",
          "[صفحة الأسعار](https://www.opentypeless.com/ar/pricing)",
          "[سياسة الخصوصية](https://www.opentypeless.com/ar/privacy)",
          "[شروط الخدمة](https://www.opentypeless.com/ar/terms)",
          "[صفحة التعريف](https://www.opentypeless.com/ar/about)",
          "[التوثيق](https://www.opentypeless.com/ar/docs)",
          "[ملف README على GitHub](https://github.com/tover0314-w/opentypeless)",
          "[ملف الرخصة](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[الإصدار 1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[المشكلة 125: التنقيح وأدوات النفي](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الذكاء الاصطناعي الصوتية المحلية](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory)"
        ]
      }
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "OpenTypeless Review: 내장 음성 모델은 없음",
    seoTitle: "OpenTypeless Review: 내장 음성 모델은 없음",
    intro: "OpenTypeless는 말한 내용을 다른 프로그램에 입력해 주는 오픈소스 데스크톱 음성 입력 앱입니다. 내 하드웨어에서 실행하기 위한 조건, 음성과 텍스트가 전송되는 곳, 가격, 다른 앱과의 차이를 정리합니다.",
    metaDescription: "OpenTypeless Review: 오픈소스 데스크톱 AI 음성 입력 앱입니다. 내장 음성 모델은 없으며 클라우드 체험은 15분입니다. 가격과 데이터를 확인합니다.",
    twitterDescription: "OpenTypeless Review: 자체 로컬 서버, 본인 API 키, 유료 클라우드 중 선택. 자료만 확인했으며 직접 테스트하지 않았습니다.",
    audience: "오픈소스 음성 입력을 원하며 음성·텍스트 모델 서버를 직접 구성할 수 있는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opentypeless 리뷰",
    targetKeywords: [
      "opentypeless 리뷰",
      "opentypeless",
      "오픈소스 음성 입력",
      "typeless 대안",
      "로컬 받아쓰기 앱"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenTypeless는 MIT 라이선스의 macOS, Windows, Linux용 음성 입력 앱으로 클라우드 업체나 자체 로컬 서버와 함께 동작합니다.** 음성 모델은 내장되어 있지 않아, 로컬 인식은 Mac의 Apple Speech나 직접 실행하는 Whisper 호환 서버를 사용합니다. 이 글은 개발자 페이지와 저장소에 근거하며 직접 테스트하지 않았습니다.",
    quickAnswerTop: {
      "ko": {
        "question": "OpenTypeless는 음성을 오프라인으로 처리합니까?",
        "answer": "네. Speaches 같은 음성 서버를 직접 실행하거나 기기 내 인식을 지원하는 Mac에서 Apple Speech를 쓰면 됩니다. 문장 다듬기에는 Ollama 같은 로컬 모델 서버가 필요합니다. 앱에는 음성 모델이 포함되어 있지 않습니다.",
        "bullets": [
          "데스크톱 앱은 무료이며 MIT 라이선스입니다.",
          "클라우드 체험은 음성 15분 1회이며 Pro는 월 4.99달러입니다.",
          "1.1.101 버전은 2026년 12월 20일에 나왔습니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenTypeless 받기",
        "anchor": "get-it"
      },
      {
        "label": "OpenTypeless 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenTypeless의 기능",
        "anchor": "what-is"
      },
      {
        "label": "음성과 텍스트가 전송되는 곳",
        "anchor": "details"
      },
      {
        "label": "OpenTypeless와 대안 비교",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenTypeless는 선택한 음성 모델과 텍스트 모델로 말을 다른 프로그램의 글자로 바꿉니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 작업 중인 위치에 글이 입력됩니다. 선택 사항인 AI 단계가 문장을 정리합니다."
          }
        ],
        "items": [
          "MIT 라이선스의 오픈소스입니다.",
          "macOS, Windows, Linux용 데스크톱 버전이 있습니다.",
          "Windows와 Linux에서는 로컬 사용에 자체 음성 서버가 필요합니다.",
          "무료 클라우드 체험은 15분 1회입니다.",
          "Windows 설치 파일에는 게시자 서명이 없습니다.",
          "AI 다듬기가 부정 표현을 누락할 수 있다는 미해결 이슈가 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenTypeless 받기",
        "content": [
          "**다운로드 페이지나 GitHub Releases에서 설치 파일을 받습니다.** 최신 버전에는 DMG, EXE, MSI, AppImage, DEB, RPM 파일이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[opentypeless.com](https://www.opentypeless.com/ko)"
          },
          {
            "항목": "다운로드",
            "링크": "[opentypeless.com/ko/download](https://www.opentypeless.com/ko/download)"
          },
          {
            "항목": "가격",
            "링크": "[opentypeless.com/ko/pricing](https://www.opentypeless.com/ko/pricing)"
          },
          {
            "항목": "GitHub Releases",
            "링크": "[v1.1.101](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/tover0314-w/opentypeless](https://github.com/tover0314-w/opentypeless)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[opentypeless.com/ko/privacy](https://www.opentypeless.com/ko/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[MIT](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)"
          }
        ],
        "note": "데스크톱 앱은 무료입니다. 개발자는 관리형 클라우드에 대해 Pro 월 4.99달러, 평생 요금제 1회 89.99달러를 안내합니다. 2026년 12월 25일 확인. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenTypeless 설치 전에",
        "content": "**앱에는 모델이 없으므로 음성 인식을 어디서 실행할지 먼저 정하십시오.**",
        "items": [
          "첫 화면에서 앞세우지 않는 점: macOS 외에서 로컬 인식에는 직접 실행하고 모델을 갖춘 [Whisper 호환 엔드포인트](https://github.com/tover0314-w/opentypeless#supported-providers-and-custom-endpoints)가 필요합니다. Mac에서는 Apple Speech도 선택할 수 있습니다.",
          "알려진 한계: 다듬기 단계에서 부정 표현이 빠질 수 있다는 미해결 [이슈](https://github.com/tover0314-w/opentypeless/issues/125)가 있습니다. 개발자는 프롬프트를 보강했지만 의미 보존을 보장하지 않습니다. 한국어 문장 부호가 전각으로 바뀐다는 [보고](https://github.com/tover0314-w/opentypeless/issues/171)도 열려 있습니다.",
          "주의: [릴리스 노트](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)에 따르면 Windows 설치 파일에는 Authenticode 서명이 없어 알 수 없는 게시자 경고가 뜰 수 있습니다.",
          "대안: [Handy](/ko/power-local-llm/handy-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [Amical](/ko/power-local-llm/amical-review).",
          "이 글의 추가 정보: 로컬 구성, 데이터 흐름, 가격, 한계를 한곳에서 확인합니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 OpenTypeless를 설치하거나 테스트하지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "OpenTypeless"
        ],
        "rows": [
          {
            "속성": "버전",
            "OpenTypeless": "1.1.101, 2026년 12월 20일"
          },
          {
            "속성": "라이선스",
            "OpenTypeless": "MIT"
          },
          {
            "속성": "플랫폼",
            "OpenTypeless": "macOS 12 이상, Windows 10 이상(x64), Linux(x86_64, ARM64)"
          },
          {
            "속성": "실행 위치",
            "OpenTypeless": "자체 로컬 서버, 본인 API 키 또는 관리형 클라우드"
          },
          {
            "속성": "지원 언어",
            "OpenTypeless": "개발자 기준 99개, 음성 모델에 따라 다름"
          },
          {
            "속성": "CPU 전용 사용",
            "OpenTypeless": "실행하는 음성 서버에 따라 다름"
          },
          {
            "속성": "가격",
            "OpenTypeless": "무료, Pro 월 4.99달러, 평생 89.99달러"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenTypeless의 기능",
        "content": [
          "**OpenTypeless는 단축키를 누르면 녹음하고 결과를 사용 중인 프로그램에 입력합니다.** 자동 입력에 실패하면 텍스트는 클립보드에 남습니다.",
          "말한 내용을 번역하고, 선택한 글을 음성으로 고치고, 한 번의 음성 질문에 작은 카드로 답하는 기능이 있습니다.",
          "교정 규칙이 있는 로컬 사전이 이름과 용어를 처리하며, 앱마다 글쓰기 스타일을 다르게 할 수 있습니다.",
          "README에 따르면 Linux의 Wayland에서는 다른 프로그램에 입력하려면 wtype이나 kwtype 같은 보조 도구가 필요합니다."
        ]
      },
      "details": {
        "id": "details",
        "title": "음성과 텍스트가 전송되는 곳",
        "content": [
          "**설정한 경로에 따라 음성과 텍스트를 받는 곳이 정해집니다.** 아래 내용은 개인정보 처리방침과 README에 근거하며, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "columns": [
          "구성",
          "처리 방식(개발자 설명)"
        ],
        "rows": [
          {
            "구성": "로컬 서버",
            "처리 방식(개발자 설명)": "localhost 등 설정한 주소로 요청 전송"
          },
          {
            "구성": "본인 API 키",
            "처리 방식(개발자 설명)": "선택한 업체로 직접 전송"
          },
          {
            "구성": "관리형 클라우드",
            "처리 방식(개발자 설명)": "opentypeless.com을 거쳐 처리"
          },
          {
            "구성": "기록",
            "처리 방식(개발자 설명)": "사용하면 내 컴퓨터에 저장"
          },
          {
            "구성": "Apple Speech(macOS)",
            "처리 방식(개발자 설명)": "시스템 음성 인식. Mac이 지원하면 기기 내 처리를 요구하는 코드"
          },
          {
            "구성": "API 키",
            "처리 방식(개발자 설명)": "시스템 자격 증명 저장소 사용, 불가 시 로컬 저장"
          },
          {
            "구성": "진단 데이터",
            "처리 방식(개발자 설명)": "클라우드 로그인 사용자만, 끌 수 있으며 음성·텍스트는 제외"
          }
        ],
        "items": [
          "로컬 서버와 본인 키를 쓸 때는 OpenTypeless 계정이 필요 없습니다.",
          "README의 로컬 예시는 faster-whisper large-v3 모델을 쓰는 Speaches와 텍스트용 Ollama입니다.",
          "받아쓰기 전에 녹음과 기밀 데이터 규정을 확인하십시오. 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenTypeless와 대안 비교",
        "content": [
          "다음 받아쓰기 앱도 디렉터리에 있습니다. 가격 구분은 각 항목을 따릅니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "OpenTypeless",
            "이럴 때 선택": "음성 모델과 텍스트 모델을 직접 고르고 싶을 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "서버 없이 기기 내 인식을 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "이럴 때 선택": "앱 안에서 로컬 모델을 관리하고 싶을 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "이럴 때 선택": "Mac이나 Windows에서 로컬 받아쓰기와 선택적 클라우드를 원할 때",
            "가격": "부분 유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenTypeless는 무료입니까?",
            "a": "데스크톱 앱은 무료이며 MIT 라이선스입니다. 관리형 클라우드는 1회 체험과 유료 요금제가 있습니다. 키로 연결한 업체의 요금은 직접 부담합니다."
          },
          {
            "q": "어떤 로컬 서버를 지원합니까?",
            "a": "음성은 Speaches 프리셋을 포함한 Whisper 호환 전사 엔드포인트, 텍스트는 Ollama와 호환 로컬 엔드포인트입니다."
          },
          {
            "q": "Linux에서 실행됩니까?",
            "a": "네, x86_64와 ARM64용 AppImage, DEB, RPM이 있습니다. PromptQuorum은 테스트하지 않았습니다."
          },
          {
            "q": "개발자는 누구입니까?",
            "a": "GitHub에서 tover0314라는 이름으로 공개하는 개인 개발자입니다. 법률 페이지에는 회사나 국가가 적혀 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "OpenTypeless는 로컬을 포함해 음성·텍스트 업체를 자유롭게 고를 수 있는 무료 데스크톱 앱입니다.",
          "대신 설정이 필요합니다. 오프라인에는 로컬 서버(Mac의 음성 인식은 Apple Speech도 가능)가 필요하고 클라우드 체험은 짧습니다. 정확도는 테스트하지 않았습니다.",
          "로컬 모델 서버를 운영 중이거나 운영할 계획이라면 선택할 만하고, 아니라면 모델이 내장된 앱을 살펴보십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenTypeless 홈페이지](https://www.opentypeless.com/ko)",
          "[가격 페이지](https://www.opentypeless.com/ko/pricing)",
          "[개인정보 처리방침](https://www.opentypeless.com/ko/privacy)",
          "[서비스 약관](https://www.opentypeless.com/ko/terms)",
          "[소개 페이지](https://www.opentypeless.com/ko/about)",
          "[문서](https://www.opentypeless.com/ko/docs)",
          "[GitHub README](https://github.com/tover0314-w/opentypeless)",
          "[라이선스 파일](https://github.com/tover0314-w/opentypeless/blob/main/LICENSE)",
          "[1.1.101 릴리스](https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101)",
          "[이슈 125: 다듬기와 부정 표현](https://github.com/tover0314-w/opentypeless/issues/125)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    },
  },
}
